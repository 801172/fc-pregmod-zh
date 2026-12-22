# -*- coding: utf-8 -*-
import io, os, re, sys, importlib.util, datetime
sys.stdout.reconfigure(encoding="utf-8")
WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source", "src")
JS = os.path.join(WC, "source", "js")
spec = importlib.util.spec_from_file_location("keypos", os.path.join(WC, "tools", "keypos.py"))
kp = importlib.util.module_from_spec(spec); spec.loader.exec_module(kp)

rows = []  # (category, text, loc, reason)

# passage-name targets
pats = [
    ("passage 名（DomPassage）", re.compile(r'DomPassage\(\s*"([^"]*)"'), "passage 名，改动会导致 Engine.play/Story 找不到 passage"),
    ("passage 名（Engine.play）", re.compile(r'Engine\.play\("([^"]*)"'), "同上"),
    ("passage 名（nextLink）", re.compile(r'nextLink\s*=\s*"([^"]*)"'), "同上（V.nextLink 必须是真实 passage 名）"),
    ("passage 名（returnTo）", re.compile(r'returnTo\s*=\s*"([^"]*)"'), "同上"),
    ("passage 名（passageLink）", re.compile(r'passageLink\([^,]+,\s*"([^"]*)"'), "同上（第二参数是 passage 名，第一参数才是显示文字）"),
    ("passage 名（jumpTo）", re.compile(r'\.jumpTo\("([^"]*)"'), "同上"),
]
for label, rx, reason in pats:
    for root in (SRC, JS):
        for dp, dn, fn in os.walk(root):
            for f in fn:
                if not f.endswith(".js"): continue
                p = os.path.join(dp, f)
                t = io.open(p, encoding="utf-8", errors="ignore").read()
                for m in rx.finditer(t):
                    ln = t.count("\n", 0, m.start()) + 1
                    rel = os.path.relpath(p, os.path.join(WC, "source")).replace("\\", "/")
                    rows.append((label, m.group(1), "%s:%d" % (rel, ln), reason))

# addOption keys (2nd value)
rx = re.compile(r'addOption\(\s*"([^"]*)"\s*,\s*"([^"]*)"')
for root in (SRC, JS):
    for dp, dn, fn in os.walk(root):
        for f in fn:
            if not f.endswith(".js"): continue
            p = os.path.join(dp, f)
            t = io.open(p, encoding="utf-8", errors="ignore").read()
            for m in rx.finditer(t):
                ln = t.count("\n", 0, m.start()) + 1
                rel = os.path.relpath(p, os.path.join(WC, "source")).replace("\\", "/")
                rows.append(("设置项 key（addOption 第二参数）", m.group(2), "%s:%d" % (rel, ln), "设置项键名，改名会导致存档/选项读写失配"))

# className getters
rx = re.compile(r'get\s+className\s*\(\s*\)\s*\{\s*return\s*"([^"]*)"')
for root in (SRC, JS):
    for dp, dn, fn in os.walk(root):
        for f in fn:
            if not f.endswith(".js"): continue
            p = os.path.join(dp, f)
            t = io.open(p, encoding="utf-8", errors="ignore").read()
            for m in rx.finditer(t):
                ln = t.count("\n", 0, m.start()) + 1
                rel = os.path.relpath(p, os.path.join(WC, "source")).replace("\\", "/")
                rows.append(("序列化类名（get className）", m.group(1), "%s:%d" % (rel, ln), "toJSON/reviver 用它反序列化，改了读档会丢类原型"))

# Job enum values
p = os.path.join(JS, "003-data", "constants.js")
t = io.open(p, encoding="utf-8", errors="ignore").read()
i = t.find("Job = Object.freeze({")
if i >= 0:
    block = t[i:t.find("});", i)]
    for m in re.finditer(r'(\w+):\s*[\'"]([^\'"]*)[\'"]', block):
        ln = t.count("\n", 0, i + m.start()) + 1
        rows.append(("Job 枚举值", m.group(2), "js/003-data/constants.js:%d" % ln, "存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到"))

# PROTECTED list from keypos.py
prot = sorted(getattr(kp, "PROTECTED", []) or [])
seen = set()
for w in prot:
    if w in seen: continue
    seen.add(w)
    hits = []
    for root in (SRC, JS):
        for dp, dn, fn in os.walk(root):
            for f in fn:
                if not f.endswith(".js"): continue
                fp = os.path.join(dp, f)
                ft = io.open(fp, encoding="utf-8", errors="ignore").read()
                if w in ft:
                    ln = ft.count("\n", 0, ft.find(w)) + 1
                    rel = os.path.relpath(fp, os.path.join(WC, "source")).replace("\\", "/")
                    hits.append("%s:%d" % (rel, ln))
                    break
            if len(hits) >= 3: break
        if len(hits) >= 3: break
    rows.append(("受保护词（PROTECTED）", w, "; ".join(hits) if hits else "(未在源码命中)", "界面/数据键名或逻辑比较值，翻译会破坏比较或显示"))

# cashX / repX 第二参数：账目分类 key，永不翻译
_cash_key_file = os.path.join(WC, "source", "src", "interaction", "budgets", "recordTemplates.js")
_re_key = re.compile(r"this\.([A-Za-z0-9_]+) = 0;")
if os.path.exists(_cash_key_file):
    _ck = io.open(_cash_key_file, encoding="utf-8", errors="ignore").read()
    _rel = os.path.relpath(_cash_key_file, os.path.join(WC, "source")).replace(chr(92), "/")
    for _m in _re_key.finditer(_ck):
        _ln = _ck.count(chr(10), 0, _m.start()) + 1
        rows.append(("账目分类 key（cashX / repX 第二参数）", _m.group(1), "%s:%d" % (_rel, _ln),
                     "必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误"))

# 反向扫描：源码里还残留中文分类名的位置（应为 0）
_arg_rx = re.compile(r"\b(?:cashX|repX)\((?:[^,()]|\([^()]*\))+,\s*\"([^\"]*[\u4e00-\u9fff][^\"]*)\"")
for _root in (SRC, JS):
    for _dp, _dn, _fn in os.walk(_root):
        for _f in _fn:
            if not _f.endswith(".js"):
                continue
            _p = os.path.join(_dp, _f)
            _t = io.open(_p, encoding="utf-8", errors="ignore").read()
            for _m in _arg_rx.finditer(_t):
                _i = _t.count(chr(10), 0, _m.start()) + 1
                _rel = os.path.relpath(_p, os.path.join(WC, "source")).replace(chr(92), "/")
                rows.append(("账目分类 key 残留中文（待修）", _m.group(1), "%s:%d" % (_rel, _i),
                             "中文分类名不被 cashX 识别：不进周报 + 产生 Unknown place 错误，必须改回英文 key"))

# _sec_cash_keys_added
# write markdown
out = []
out.append("# Free Cities 汉化：不可翻译条目清单\n")
out.append("生成时间：%s\n" % datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"))
out.append("本文件由 `tools/gen_do_not_translate.py` 自动扫描生成，配套检查工具是 `tools/keypos.py`。\n")
out.append("## 原因分类\n")
out.append("| 类别 | 为什么不能翻 |\n| --- | --- |\n")
for a, b in [
    ("passage 名（DomPassage / passageLink / Engine.play / nextLink / returnTo / jumpTo）", "SugarCube 用名字定位 passage，翻了会报 `the passage \"…\" does not exist`"),
    ("设置项 key（addOption 第二参数 / addValue 第二参数）", "键名要跟存档、`V.sideBarOptions` 等读写匹配，改了选项失效"),
    ("序列化类名（get className）", "`toJSON` 生成的 reviver 用它反序列化，翻了读档时对象退化成普通对象（例如 `cell.renderCell is not a function`）"),
    ("Job 枚举值", "存档里 `slave.assignment` 存这些字符串，翻了 `jobForAssignment` 找不到职业"),
    ("受保护词（PROTECTED）", "常量、标识符、比较值、专有缩写，翻了会让比较失配或显示错乱"),
    ("对象键 / switch case / 存档存值", "同样参与查找或比较，属于数据而非显示文本"),
    ("style 值（pink/red/green/devotion…）", "CSS class / 评级样式，翻了样式失效"),
    ("数字、缩写、占位符（$him/$his/${...}）", "模板占位符要保持原样才能展开"),
    ("账目分类 key（cashX / repX 第二参数）", "必须命中 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一；翻了钱照扣但不进周报，还会多一条 `Unknown place …` 错误"),
]:
    out.append("| %s | %s |\n" % (a, b))

out.append("\n## 自动扫描条目（共 %d 条）\n" % len(rows))
out.append("| 类别 | 原文 | 位置 | 不能翻的原因 |\n| --- | --- | --- | --- |\n")
for cat, text, loc, reason in rows:
    t2 = text.replace("|", "\\|")
    out.append("| %s | `%s` | %s | %s |\n" % (cat, t2, loc, reason))

md = "".join(out)
target = os.path.join(WC, "tools", "DO_NOT_TRANSLATE.md")
io.open(target, "w", encoding="utf-8", newline="\n").write(md)
print("rows", len(rows), "bytes", len(md))
print("written", target)
