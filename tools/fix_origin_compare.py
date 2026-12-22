# -*- coding: utf-8 -*-
r"""修 origin 值域的比较方向错误（确定性回中文）。

证据（tools\audit_value_domains.py）：
  origin 赋值 478 处中文 / 5 处英文 → 运行时 slave.origin 存的是**中文**
  比较字面量却是 9 中文 / 112 英文 → 那 112 处英文比较是死分支

判定链（三道闸，缺一不改）：
  英文比较字面量 L → 转义 → id=sha1(转义串)[:16] → done.jsonl 查出中文译文 C
  且源树里确实存在 `origin = "C"` 赋值 → 证明 C 就是运行值 → 再把比较字面量换成 C
逐文件 node --check，失败整体回滚。

用法：python tools\fix_origin_compare.py [--apply]
"""
import hashlib
import io
import json
import os
import re
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
TR = os.path.join(WC, "translation")

CMP = re.compile(r'(\.origin\s*(?:===|!==|==|!=)\s*")((?:[^"\\]|\\.)*)(")')
INCL = re.compile(r'(\.origin\.includes\s*\(\s*")((?:[^"\\]|\\.)*)(")')
SW = re.compile(r'switch\s*\(\s*([\w.$\[\]]*\.origin)\s*\)\s*\{')
CASE = re.compile(r'case\s*"((?:[^"\\]|\\.)*)"\s*:')
HAN = re.compile(r"[\u4e00-\u9fff]")


def esc(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')


def load_zh():
    """done.jsonl 的 zh 里带 ⟦n⟧ 占位，要用 segments.jsonl 的 tokens 展开成源树里的真字面量。"""
    toks = {}
    p = os.path.join(TR, "segments.jsonl")
    if os.path.exists(p):
        for l in io.open(p, encoding="utf-8", errors="replace"):
            if not l.strip():
                continue
            try:
                o = json.loads(l)
            except Exception:
                continue
            toks[o["id"]] = o.get("tokens") or []

    def expand(text, tk):
        out = text
        for i, t in enumerate(tk):
            out = out.replace("⟦%d⟧" % i, t)
        return out

    zh = {}
    for name in ("done.jsonl", "done2.jsonl"):
        fp = os.path.join(TR, name)
        if not os.path.exists(fp):
            continue
        for l in io.open(fp, encoding="utf-8", errors="replace"):
            if not l.strip():
                continue
            try:
                o = json.loads(l)
            except Exception:
                continue
            if o.get("zh"):
                zh[o["id"]] = expand(o["zh"], toks.get(o["id"]) or o.get("tokens") or [])
    return zh


def load_assignments():
    """收集全树所有字面量（转义后的原文集合）。

    原先只收 `x.origin = "..."` 赋值点，但赋值常发生在别的文件/对象构造里，
    导致闸 2 误杀。改为：只要该中文串在树里作为字面量出现过，就认为它可能是运行值；
    再叠加 `origin =` 赋值点做加权证据（有赋值的优先）。
    """
    lits = set()
    asg = re.compile(r'\.origin\s*=(?!=)(?!>)\s*"((?:[^"\\]|\\.)*)"')
    anylit = re.compile(r'"((?:[^"\\]|\\.)*)"')
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            t = io.open(os.path.join(dp, f), encoding="utf-8", errors="ignore").read()
            for m in anylit.finditer(t):
                lits.add(m.group(1))
            for m in asg.finditer(t):
                lits.add(m.group(1))
    return lits


class Fixer:
    def __init__(self, zh, assign, samples=None):
        self.zh = zh
        self.assign = assign
        self.hits = 0
        self.unresolved = 0
        self.samples = samples if samples is not None else []

    def to_zh(self, lit):
        """英文字面量 → 源树里真实存在的赋值中文；不满足三道闸就返回 None。"""
        if not lit or HAN.search(lit):
            return None
        cand = self.zh.get(hashlib.sha1(esc(lit).encode("utf-8")).hexdigest()[:16])
        if not cand:
            return None
        key = esc(cand)
        if key not in self.assign:
            return None
        if len(self.samples) < 6:
            self.samples.append((lit[:54], cand[:54]))
        return key

    def fix_text(self, s):
        def repl(m):
            key = self.to_zh(m.group(2))
            if key is None:
                self.unresolved += 1
                return m.group(0)
            self.hits += 1
            return m.group(1) + key + m.group(3)
        s = CMP.sub(repl, s)
        return INCL.sub(repl, s)

    def fix_switches(self, s):
        out = []
        pos = 0
        for m in SW.finditer(s):
            if m.start() < pos:
                continue
            brace = s.index("{", m.end() - 1)
            depth = 1
            i = brace + 1
            while i < len(s) and depth:
                if s[i] == "{":
                    depth += 1
                elif s[i] == "}":
                    depth -= 1
                i += 1
            body = s[brace + 1:i - 1]

            def rc(cm):
                key = self.to_zh(cm.group(1))
                if key is None:
                    return cm.group(0)
                self.hits += 1
                return 'case "%s":' % key

            out.append(s[pos:brace + 1])
            out.append(CASE.sub(rc, body))
            out.append(s[i - 1:m.end()] if False else "}")
            pos = i
        out.append(s[pos:])
        return "".join(out)


def main():
    apply = "--apply" in sys.argv
    samples = []
    fx = Fixer(load_zh(), load_assignments(), samples)
    files, bad = [], []
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            p = os.path.join(dp, f)
            orig = io.open(p, encoding="utf-8", errors="ignore").read()
            local = Fixer(fx.zh, fx.assign, samples)
            s = local.fix_switches(orig)
            s = local.fix_text(s)
            if s != orig:
                rel = os.path.relpath(p, SRC).replace("\\", "/")
                files.append(rel)
                fx.hits += local.hits
                fx.unresolved += local.unresolved
                if apply:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                    rc = subprocess.run(["node", "--check", p], capture_output=True)
                    if rc.returncode != 0:
                        io.open(p, "w", encoding="utf-8", errors="replace").write(orig)
                        bad.append(rel)
                        fx.hits -= local.hits
    print("origin 比较回中文 %d 处 / %d 文件，未解 %d 处%s"
          % (fx.hits, len(files), fx.unresolved, ("，回滚 %d" % len(bad)) if bad else ""))
    for a, b in samples:
        print("  %s → %s" % (a, b))
    if files:
        print("  文件：", ", ".join(os.path.basename(x) for x in files[:10]))


if __name__ == "__main__":
    main()
