# -*- coding: utf-8 -*-
"""三族「完整立绘」生成器（本地跑，确定性）

思路：
  原版奴隶立绘是 WebGL 用 resources/vector 下的分层 SVG 拼出来的，
  所有部件共用同一个 1000×1000 坐标系：
    body/white/*.svg   = 皮肤层（leg / torso / boob+areola / butt / arm / head / feet / vagina）
    body/addon/*.svg   = 附加层（乳环、阴毛等）
    outfit/*.svg       = 衣服层（torso / boob / butt / leg / arm / boot / heel / neck 饰 / gag / chastity / tail plug）
    hair/*.svg         = 头发（front / back 两层）
  所以只要把这些 SVG 内联进一张总图、按族换掉皮肤和衣物配色，再栅格化，
  就得到「参照正常奴隶衣服」的三族完整立绘。
  栅格化用本机 Chrome headless（离线、无模型、无网络请求）。

用法：
  python tools/fullbody_gen.py --preview     # 三族 × 3 套标准奴隶装 → text/art_preview/fullbody/
  python tools/fullbody_gen.py --race demon --outfit A
"""
import argparse
import os
import re
import shutil
import subprocess
import sys
import numpy as np
from PIL import Image, ImageDraw

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import avatar_race_gen as A  # 复用三族配色与翅膀/角/尾/颈饰/脚饰的画法

WORK = r"C:\fcart"
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
SIZE = 1000          # 原版坐标系就是 1000×1000
RENDER = 2           # Chrome 以 2× 渲染后缩回，边缘更干净
OVER_SS = 4          # 装饰层超采样

# ---------------------------------------------------------------- 配色
SKIN = {
    "trueangel": dict(skin=(250, 232, 226), line=(150, 118, 112)),
    "fallen":    dict(skin=(198, 204, 216), line=(96, 102, 118)),
    "demon":     dict(skin=(176, 82, 92),   line=(88, 30, 40)),
}
MAT = {
    "latex":  dict(main=(42, 42, 48),    line=(16, 16, 20)),
    "straps": dict(main=(74, 58, 44),    line=(34, 24, 18)),
    "gold":   dict(main=(198, 164, 78),  line=(120, 92, 34)),
    "steel":  dict(main=(138, 142, 150), line=(70, 72, 80)),
}
HAIR = dict(main=(58, 44, 40), line=(28, 20, 18))

# ---------------------------------------------------------------- 装配单
# 每套都是原版真实存在的部件名（= "参照正常奴隶的衣服"）
OUTFITS = {
    "A": dict(
        label="标准奴隶装",
        body=["leg normal", "feet", "torso normal", "butt 2", "boob 3", "boob 3 areola",
              "arm left mid", "arm right mid", "head", "vagina"],
        outfit=[("torso normal latex", "latex"), ("boob 3 latex", "latex"),
                ("butt 2 latex", "latex"), ("leg normal latex", "latex"),
                ("boot latex", "latex"), ("satin choker", "latex")],
        hair=("neat back", "neat front"),
    ),
    "B": dict(
        label="暴露装",
        body=["leg normal", "heel", "torso normal", "butt 2", "boob 3", "boob 3 areola",
              "arm left mid", "arm right mid", "head", "vagina"],
        outfit=[("torso normal straps", "straps"), ("boob 3 straps", "straps"),
                ("butt 2 latex", "latex"), ("heel latex", "latex"),
                ("tight steel", "steel"), ("tail plug", "latex")],
        hair=("ponytail front", "ponytail front"),
    ),
    "C": dict(
        label="重装束",
        body=["leg wide", "feet", "torso hourglass", "butt 2", "boob 5", "boob 5 areola",
              "arm left mid", "arm right mid", "head", "vagina"],
        outfit=[("torso hourglass latex", "latex"), ("boob 5 latex", "latex"),
                ("butt 2 latex", "latex"), ("leg wide latex", "latex"),
                ("boot wide latex", "latex"), ("heavy gold", "gold"),
                ("chastity base", "steel"), ("chastity female", "steel")],
        hair=("luxurious back", "luxurious front"),
    ),
    # ④ 孕装（原版怀孕奴隶的标配外观）
    "D": dict(
        label="孕装",
        body=["leg normal", "feet", "torso normal", "butt 2", "boob 3", "boob 3 areola",
              "belly preg", "preg belly 100",
              "arm left mid", "arm right mid", "head", "vagina"],
        outfit=[("torso normal latex", "latex"), ("boob 3 latex", "latex"),
                ("butt 2 latex", "latex"), ("leg normal latex", "latex"),
                ("flat latex", "latex"), ("satin choker", "latex")],
        hair=("neat back", "neat front"),
    ),
    # ⑤ 环饰装（乳环 + 饰品，走 addon 层）
    "E": dict(
        label="环饰装",
        body=["leg normal", "heel", "torso normal", "butt 2", "boob 4", "boob 4 areola",
              "arm left low", "arm right low", "head", "vagina"],
        addon=["boob 4 piercing heavy", "boob 3 piercing"],
        outfit=[("boob 4 straps", "straps"), ("butt 2 latex", "latex"),
                ("leg normal latex", "latex"), ("heel latex", "latex"),
                ("pretty jewelry", "gold")],
        hair=("tails back", "tails front"),
    ),
    # ⑥ 角斗场装（原版 rebel 手臂姿 + 束缚）
    "F": dict(
        label="角斗场装",
        body=["leg normal", "feet", "torso unnatural", "butt 2", "boob 5", "boob 5 areola",
              "arm left rebel", "arm right mid", "head", "vagina"],
        outfit=[("torso unnatural latex", "latex"), ("boob 5 latex", "latex"),
                ("butt 2 latex", "latex"), ("leg normal latex", "latex"),
                ("boot latex", "latex"), ("uncomfortable leather", "straps"),
                ("shock punishment", "steel")],
        hair=("messy back", "messy front"),
    ),
}


# ---------------------------------------------------------------- SVG 处理
def read_svg(path):
    with open(path, "r", encoding="utf-8", errors="ignore") as f:
        return f.read()


def inner_of(svg):
    """取 <svg ...> 与 </svg> 之间的内容。"""
    m = re.search(r"<svg[^>]*>", svg, re.S)
    if not m:
        return ""
    return svg[m.end(): svg.rfind("</svg>")]


def classes_of(inner):
    """解析 <style> 里的 .stN{fill:#xxxxxx;} → 返回 {类名: 原色}。"""
    out = {}
    for cname, fill in re.findall(r"\.(\w+)\s*\{\s*fill:\s*(?:#|\s)#?([0-9A-Fa-f]{3,6})", inner):
        out[cname] = fill
    return out


def inline(path, idx, palette):
    """把一个部件内联成 <g>，类名加前缀避免冲突，并把填充色换成 palette。"""
    svg = read_svg(path)
    inner = inner_of(svg)
    cmap = classes_of(inner)
    pre = f"p{idx}_"
    # 1) 类名加前缀（style 定义与 class 引用都要改）
    inner = re.sub(r"\.(\w+)\s*\{", lambda m: f".{pre}{m.group(1)}{{", inner)
    inner = re.sub(r'class="(\w+)"',
                   lambda m: f'class="{pre}{m.group(1)}"' if m.group(1) in cmap else m.group(0), inner)
    # 2) 换色：暗色视为描边，其余视为主色
    def to_rgb(h):
        h = h.lstrip("#")
        if len(h) == 3:
            h = "".join(c * 2 for c in h)
        return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))

    for cname, fill in cmap.items():
        try:
            rgb = to_rgb(fill)
        except Exception:
            continue
        col = palette["line"] if sum(rgb) < 100 else palette["main"]
        newhex = "#%02X%02X%02X" % col
        inner = re.sub(rf"\.{pre}{cname}\{{\s*fill:\s*#{fill};?\s*\}}",
                       f".{pre}{cname}{{fill:{newhex};}}", inner, flags=re.I)
    return inner


def build_svg(race, key):
    cfg = OUTFITS[key]
    palette_body = dict(main=SKIN[race]["skin"], line=SKIN[race]["line"])
    palette_hair = HAIR
    parts = []
    i = 0
    # 后层头发（在身体后面）
    if cfg["hair"][0]:
        p = os.path.join(A.HERE_BASE, "hair", cfg["hair"][0] + ".svg")
        if os.path.exists(p):
            parts.append(inline(p, i, palette_hair)); i += 1
    # 皮肤层
    for b in cfg["body"]:
        p = os.path.join(A.HERE_BASE, "body", "white", b + ".svg")
        if not os.path.exists(p):
            print("  缺皮肤部件:", b); continue
        parts.append(inline(p, i, palette_body)); i += 1
    # 附加层（乳环 / 阴毛 等）
    for ad in cfg.get("addon", []):
        p = os.path.join(A.HERE_BASE, "body", "addon", ad + ".svg")
        if not os.path.exists(p):
            print("  缺附加部件:", ad); continue
        parts.append(inline(p, i, dict(main=MAT["steel"]["main"], line=MAT["steel"]["line"]))); i += 1
    # 衣服层
    for f, mat in cfg["outfit"]:
        p = os.path.join(A.HERE_BASE, "outfit", f + ".svg")
        if not os.path.exists(p):
            print("  缺衣服部件:", f); continue
        parts.append(inline(p, i, MAT[mat])); i += 1
    # 前层头发（在脸前面）
    if cfg["hair"][1]:
        p = os.path.join(A.HERE_BASE, "hair", cfg["hair"][1] + ".svg")
        if os.path.exists(p):
            parts.append(inline(p, i, palette_hair)); i += 1

    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" '
            'width="1000" height="1000">' + "".join(f"<g>{c}</g>" for c in parts) + "</svg>")


def chrome_render(svg, out_png):
    os.makedirs(WORK, exist_ok=True)
    html = ("<html><head><meta charset='utf-8'><style>"
            "html,body{margin:0;padding:0;background:transparent}"
            "svg{display:block}</style></head><body>" + svg + "</body></html>")
    hp = os.path.join(WORK, "page.html")
    with open(hp, "w", encoding="utf-8") as f:
        f.write(html)
    cmd = [CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars",
           "--no-first-run", "--disable-extensions", "--no-default-browser-check",
           f"--user-data-dir={os.path.join(WORK, 'prof')}",
           f"--window-size={SIZE},{SIZE}",
           f"--force-device-scale-factor={RENDER}",
           "--default-background-color=00000000",
           f"--screenshot={out_png}",
           "file:///C:/fcart/page.html"]
    subprocess.run(cmd, capture_output=True, timeout=120)
    return os.path.exists(out_png)


# ---------------------------------------------------------------- 装饰层
def overlay_features(png_path, race, out_path):
    """在栅格化结果上加族特征：翼/光环（后）、角/尾/颈饰/脚饰（前）。"""
    cfg = A.RACES[race]
    rgba = Image.open(png_path).convert("RGBA")
    rgba = rgba.resize((SIZE, SIZE), Image.LANCZOS)
    base = rgba

    al = np.asarray(base)[..., 3] / 255.0
    mask = al > 0.5
    rows = np.where(mask.any(axis=1))[0]
    if len(rows) == 0:
        raise SystemExit("栅格化为空：" + png_path)
    top, bot = int(rows.min()), int(rows.max())
    H = bot - top
    ys, xs = np.where(mask)
    cx = float(xs.mean())

    def runs(row, min_w=3):
        out = []
        i = 0
        n = len(row)
        while i < n:
            if row[i]:
                j = i
                while j < n and row[j]:
                    j += 1
                if j - i >= min_w:
                    out.append(((i + j - 1) / 2.0, j - i))
                i = j
            else:
                i += 1
        out.sort(key=lambda t: -t[1])
        return out

    neck = int(top + A.NECK_F_FULL * H)
    ankle = int(top + A.ANKLE_F_FULL * H)
    legs = runs(mask[ankle])[:2]
    neck_segs = runs(mask[neck])
    geo = dict(top=top, bot=bot, h=H, w=SIZE, neck=neck, ankle=ankle, cx=cx,
               legs=legs, neck_hw=(max(t[1] for t in neck_segs) / 2.0) if neck_segs else 0.08 * H)

    # 后层
    back = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
    d = ImageDraw.Draw(back)
    if cfg.get("wing"):
        A.draw_wings(d, geo, cfg, -1)
        A.draw_wings(d, geo, cfg, +1)
    if cfg.get("halo"):
        A.draw_halo(d, geo, cfg, broken=(race == "fallen"))

    # 前层
    front = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
    d2 = ImageDraw.Draw(front)
    if cfg.get("horn"):
        A.draw_horns(d2, geo, cfg)
    if cfg.get("tail"):
        A.draw_tail(d2, geo, cfg)
    A.draw_neck(d2, geo, cfg, kind="collar")
    A.draw_anklets(d2, geo, cfg, kind="cuff")

    out = Image.alpha_composite(back, base)
    out = Image.alpha_composite(out, front)
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    out.save(out_path, optimize=True)
    return geo


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--preview", action="store_true")
    ap.add_argument("--race")
    ap.add_argument("--outfit")
    args = ap.parse_args()

    here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    prev = os.path.join(here, "text", "art_preview", "fullbody")
    race_list = [args.race] if args.race else list(A.RACES)
    out_list = [args.outfit] if args.outfit else list(OUTFITS)

    for race in race_list:
        race = A.RACE_ALIAS.get(race, race)
        for key in out_list:
            svg = build_svg(race, key)
            tmp = os.path.join(WORK, f"{race}_{key}.png")
            if not chrome_render(svg, tmp):
                print("栅格化失败:", race, key); continue
            out = os.path.join(prev, f"{race}_{key}_{OUTFITS[key]['label']}.png")
            geo = overlay_features(tmp, race, out)
            print(f"{race:9s} {key} {OUTFITS[key]['label']}: top={geo['top']} bot={geo['bot']} "
                  f"neck={geo['neck']} ankle={geo['ankle']} legs={geo['legs']} -> {os.path.basename(out)}")


if __name__ == "__main__":
    main()
