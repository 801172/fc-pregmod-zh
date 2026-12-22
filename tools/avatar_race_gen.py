# -*- coding: utf-8 -*-
"""助手外观 → 三族衍生图生成器（确定性，无需出图模型）

原理：
  原版助手立绘是 282×602 的纯色底 PNG（RGB、无 alpha），人物覆盖率 ~7%~28%。
  因为没有 alpha，以前认为"背后翅膀做不了"。但底色是单一纯色，所以可以：
    1) 重建一张纯底色画板；
    2) 在画板上画"背景层"（翼、光环、尾根），
    3) 再用人物掩膜把原图盖回去 → 自然遮挡，等于有了 alpha。
    4) 最后在人物之上画"前景层"（角、项圈、脚环、脚镣）。
  肤色用 HSV 分解：只改 H/S（保 V=明暗），阴影层次不丢。

用法：
  python tools/avatar_race_gen.py --preview          # 出 3 张样板到 text/art_preview/
  python tools/avatar_race_gen.py --all              # 三族 × 全部外观 → source/resources/vector/avatar/
  python tools/avatar_race_gen.py --race demon --base succubus   # 单张三族之一
"""
import argparse
import os
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

SS = 4  # 超采样倍数（先放大 4 倍画，再缩回去，线条才干净）

# 人体锚点（占人物总高的比例，可按图微调）
NECK_F = 0.19   # 颈饰中线（助手头像：含光环/发梢）
ANKLE_F = 0.94  # 脚饰中线
NECK_F_FULL = 0.145   # 完整立绘（1000×1000 全身）颈饰
ANKLE_F_FULL = 0.93   # 完整立绘脚饰

HERE_BASE = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
                         "source", "resources", "vector")

# ---------------------------------------------------------------- 族配色
RACES = {
    # 真天使族：底图 hypergoddess.png；乳白微金的皮、白羽、金环
    "trueangel": {
        "label": "真天使族",
        "skin": {"hue": -2, "sat": 0.86, "val": 1.06},      # 略去红、提亮
        "wing": (250, 248, 238), "wing_edge": (214, 202, 168),
        "halo": (255, 214, 130), "halo_edge": (226, 168, 74),
        "horn": None, "tail": None,
        "neck": (232, 214, 176), "neck_edge": (198, 168, 108),
        "foot": (226, 208, 170), "foot_edge": (192, 164, 106),
        "rim": (255, 252, 240),
    },
    # 堕天使族：底图 angel.png；冷灰蓝皮、断环、暗蓝灰羽
    "fallen": {
        "label": "堕天使族",
        "skin": {"hue": 16, "sat": 0.42, "val": 0.92},
        "wing": (74, 80, 96), "wing_edge": (44, 48, 60),
        "halo": (96, 100, 112), "halo_edge": (56, 60, 70),
        "horn": (120, 116, 124), "horn_edge": (60, 58, 66),   # 断角：堕落后残存的角
        "tail": None,
        "neck": (58, 56, 64), "neck_edge": (34, 32, 40),
        "foot": (54, 52, 60), "foot_edge": (30, 28, 36),
        "rim": (128, 136, 156),
    },
    # 恶魔族：底图 succubus.png；暗红紫皮、骨色弯角、膜翼、尖尾、铁项圈/脚镣
    "demon": {
        "label": "恶魔族",
        "skin": {"hue": -18, "sat": 1.28, "val": 0.90},
        "wing": (104, 26, 44), "wing_edge": (56, 12, 24),
        "halo": None,
        "horn": (226, 210, 180), "horn_edge": (150, 130, 100),
        "tail": (120, 30, 50), "tail_edge": (56, 14, 26),
        "neck": (86, 84, 92), "neck_edge": (44, 42, 50),
        "foot": (78, 76, 84), "foot_edge": (40, 38, 46),
        "rim": (196, 120, 110),
    },
}

# 别名（老名字 angel / corrupt 底图仍可直接用）
RACE_ALIAS = {"angel": "trueangel", "true": "trueangel", "devil": "demon"}

# 每个族的默认底图（样板用）
#   真天使 → hypergoddess.png（原版"超女神"，当作真天使位阶）
#   堕天使 → angel.png（原版"天使"，当作堕天使）
#   恶魔   → succubus.png
DEFAULT_BASE = {"trueangel": "hypergoddess", "fallen": "angel", "demon": "succubus"}

# 原版 16 个有图外观
APPEARANCES = [
    "monstergirl", "shemale", "amazon", "businesswoman", "goddess",
    "schoolgirl", "angel", "cherub", "corrupt", "fairy", "pfairy",
    "imp", "incubus", "succubus", "witch", "default",
]
# 外观名 → 原版文件名
FILE_OF = {"corrupt": "corrupt", "pfairy": "pfairy", "pregnant fairy": "pfairy"}


# ---------------------------------------------------------------- 基础工具
def load_base(path):
    im = Image.open(path).convert("RGB")
    return im


def bg_color(a):
    """取四边众数作为底色。"""
    border = np.concatenate([a[0, :, :], a[-1, :, :], a[:, 0, :], a[:, -1, :]])
    vals, counts = np.unique(border.reshape(-1, 3), axis=0, return_counts=True)
    return tuple(int(v) for v in vals[counts.argmax()])


def otsu(d):
    """对"离底色距离"做 Otsu 阈值，自动适配纯底/带辉光的底。"""
    hist, edges = np.histogram(d.ravel(), bins=128, range=(0, max(int(d.max()) + 1, 2)))
    total = hist.sum()
    if total == 0:
        return 40.0
    idx = np.arange(len(hist), dtype=np.float64)
    w0 = np.cumsum(hist).astype(np.float64)
    w1 = total - w0
    s0 = np.cumsum(hist * idx)
    s_all = s0[-1]
    valid = (w0 > 0) & (w1 > 0)
    mu0 = np.zeros_like(w0)
    mu1 = np.zeros_like(w0)
    mu0[valid] = s0[valid] / w0[valid]
    mu1[valid] = (s_all - s0[valid]) / w1[valid]
    var = np.zeros_like(w0)
    var[valid] = w0[valid] * w1[valid] * (mu0[valid] - mu1[valid]) ** 2
    t = int(idx[var.argmax()])
    return float(edges[t])


def figure_alpha(a, bg, soft=None, hard=None):
    """人物掩膜：离底色越远越不透明，边缘做软过渡。阈值默认按 Otsu 自适应。"""
    d = np.abs(a.astype(np.int16) - np.array(bg, dtype=np.int16)).sum(axis=2).astype(np.float64)
    if hard is None:
        t = otsu(d)
        hard = max(t * 1.15, 24.0)
        soft = max(t * 0.45, 10.0)
    al = np.clip((d - soft) / float(hard - soft), 0, 1)
    return al.astype(np.float32)


def runs_at(mask_row, min_w=3):
    """返回该行掩膜的连续段 [(中心x, 宽)]，按宽度降序。"""
    out = []
    i = 0
    n = len(mask_row)
    while i < n:
        if mask_row[i]:
            j = i
            while j < n and mask_row[j]:
                j += 1
            if j - i >= min_w:
                out.append(((i + j - 1) / 2.0, j - i))
            i = j
        else:
            i += 1
    out.sort(key=lambda t: -t[1])
    return out


def geometry(alpha, bg):
    """按行宽度估算：头顶、脚踝、中线。

    锚点用固定人体比例（top 是含发梢/光环的最上沿，故取 0.19H 作颈线、0.94H 作脚踝）。
    这两个比例在脚本顶部可调：NECK_F / ANKLE_F。
    """
    mask = alpha > 0.5
    rows = np.where(mask.any(axis=1))[0]
    top, bot = int(rows.min()), int(rows.max())
    H = bot - top
    w = alpha.shape[1]
    ys, xs = np.where(mask)
    cx = float(xs.mean())
    neck = int(top + NECK_F * H)
    ankle = int(top + ANKLE_F * H)
    legs = runs_at(mask[ankle], min_w=4)[:2]   # 两条腿（按宽度取前二）
    neck_w = runs_at(mask[neck], min_w=4)
    neck_hw = (max(t[1] for t in neck_w) / 2.0) if neck_w else 0.085 * H
    return dict(top=top, bot=bot, h=H, w=w, neck=neck, ankle=ankle, cx=cx,
                legs=legs, neck_hw=neck_hw)


# ---------------------------------------------------------------- 肤色重映射
def recolor_figure(a, alpha, cfg):
    """只动 H/S，保住 V（明暗）。"""
    rgb = a.astype(np.float32) / 255.0
    mx = rgb.max(axis=2)
    mn = rgb.min(axis=2)
    v = mx
    s = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
    # 明度/饱和度增益
    v2 = np.clip(v * cfg["val"], 0, 1)
    s2 = np.clip(s * cfg["sat"], 0, 1)
    # 色相旋转（用 rgb2hsv 的 hue 角度）
    import colorsys
    out = np.empty_like(rgb)
    hh, ss, vv = None, None, None
    # 逐像素太慢，用向量化近似：hue 用 (max-min) 通道关系近似旋转
    mxch = np.argmax(rgb, axis=2)
    # 直接对 RGB 做色相旋转矩阵近似（保 V）
    ang = np.deg2rad(cfg["hue"] * 1.5)
    cos, sin = np.cos(ang), np.sin(ang)
    # YIQ 色相旋转
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    y = 0.299 * r + 0.587 * g + 0.114 * b
    i = 0.596 * r - 0.274 * g - 0.322 * b
    q = 0.211 * r - 0.523 * g + 0.312 * b
    i2 = i * cos - q * sin
    q2 = i * sin + q * cos
    r2 = y + 0.956 * i2 + 0.619 * q2
    g2 = y - 0.272 * i2 - 0.647 * q2
    b2 = y - 1.103 * i2 + 1.702 * q2
    out[..., 0], out[..., 1], out[..., 2] = r2, g2, b2
    # 用重算的 V/S 校正
    cur_v = out.max(axis=2)
    out = out * (v2 / np.maximum(cur_v, 1e-6))[..., None]
    out = out * 255.0
    return np.clip(out, 0, 255).astype(np.uint8)


# ---------------------------------------------------------------- 背景层：翼 / 光环
def draw_wings(d, geo, cfg, side):
    """一侧羽翼：5 根羽片，从肩部向外扇形展开。"""
    cx, sy = geo["cx"], geo["top"] + 0.30 * geo["h"]
    span = 0.62 * geo["h"] / 2
    base_ang = -38 if side < 0 else 38
    for k in range(5):
        L = span * (1.0 - 0.13 * k)
        ang = np.deg2rad(base_ang + side * (6 + 17 * k))
        x0 = cx + side * (0.06 * geo["h"])
        y0 = sy - 0.05 * geo["h"] + 0.055 * geo["h"] * k
        x1 = x0 + L * np.cos(ang) * side * -1
        y1 = y0 + L * np.sin(ang) * 0.55
        wid = L * 0.19
        # 羽片：两点加宽度的四边形 + 尖端
        pts = [
            (x0, y0 - wid / 2), (x1, y1 - wid / 3), (x1, y1), (x1, y1 + wid / 3), (x0, y0 + wid / 2),
        ]
        pts = [(p[0] * SS, p[1] * SS) for p in pts]
        d.polygon(pts, fill=cfg["wing"], outline=cfg["wing_edge"])


def draw_halo(d, geo, cfg, broken=False):
    cx = geo["cx"]
    cy = geo["top"] - 0.012 * geo["h"]
    rx = 0.20 * geo["h"]
    ry = rx * 0.16
    box = [(cx - rx) * SS, (cy - ry) * SS, (cx + rx) * SS, (cy + ry) * SS]
    if broken:
        d.arc(box, 200, 340, fill=cfg["halo"], width=int(2.4 * SS))
        d.arc(box, 20, 155, fill=cfg["halo"], width=int(2.4 * SS))
    else:
        d.arc(box, 0, 360, fill=cfg["halo"], width=int(2.6 * SS))
        d.arc(box, 0, 360, fill=cfg["halo_edge"], width=int(1.0 * SS))


# ---------------------------------------------------------------- 前景层：角 / 尾 / 颈 / 脚
def draw_horns(d, geo, cfg):
    cx, ty = geo["cx"], geo["top"] + 0.055 * geo["h"]
    for side in (-1, 1):
        x0 = cx + side * 0.075 * geo["h"]
        tip = (x0 + side * 0.16 * geo["h"], ty - 0.20 * geo["h"])
        mid = (x0 + side * 0.11 * geo["h"], ty - 0.10 * geo["h"])
        pts = [(x0 - side * 0.035 * geo["h"], ty), mid, tip,
               (mid[0] + side * 0.018 * geo["h"], mid[1] + 0.035 * geo["h"]),
               (x0 + side * 0.02 * geo["h"], ty + 0.03 * geo["h"])]
        pts = [(p[0] * SS, p[1] * SS) for p in pts]
        d.polygon(pts, fill=cfg["horn"], outline=cfg["horn_edge"])


def draw_tail(d, geo, cfg):
    sy = geo["top"] + 0.62 * geo["h"]
    x0 = geo["cx"] + 0.30 * geo["h"]
    pts = [(x0, sy), (x0 + 0.20 * geo["h"], sy + 0.06 * geo["h"]),
           (x0 + 0.27 * geo["h"], sy - 0.10 * geo["h"]),
           (x0 + 0.22 * geo["h"], sy - 0.16 * geo["h"])]
    pts = [(p[0] * SS, p[1] * SS) for p in pts]
    d.line(pts, fill=cfg["tail"], width=int(2.6 * SS), joint="curve")
    # 尾尖箭头
    tx, ty = pts[-1]
    d.polygon([(tx, ty - 4 * SS), (tx + 7 * SS, ty - 1 * SS), (tx, ty + 3 * SS)],
              fill=cfg["tail"], outline=cfg["tail_edge"])


def draw_neck(d, geo, cfg, kind="collar"):
    cy = geo["neck"]
    cx = geo["cx"]
    halfw = min(max(geo["neck_hw"] * 1.06, 0.05 * geo["h"]), 0.12 * geo["h"])
    th = 0.020 * geo["h"]
    box = [(cx - halfw) * SS, (cy - th / 2) * SS, (cx + halfw) * SS, (cy + th / 2) * SS]
    d.ellipse(box, fill=cfg["neck"], outline=cfg["neck_edge"])
    if kind == "chain":
        for i in range(5):
            bx = cx + halfw * (0.25 + 0.35 * i)
            by = cy + th * 1.5 + 2 * SS
            d.ellipse([bx * SS, by * SS, (bx + 0.03 * geo["h"]) * SS, (by + 0.035 * geo["h"]) * SS],
                      outline=cfg["neck_edge"], width=int(1.2 * SS))


def draw_anklets(d, geo, cfg, kind="cuff"):
    ay = geo["ankle"]
    legs = geo["legs"] or [(geo["cx"] - 0.075 * geo["h"], 0.05 * geo["h"]),
                           (geo["cx"] + 0.075 * geo["h"], 0.05 * geo["h"])]
    for lx, lw in legs:
        halfw = lw * 0.62
        th = 0.016 * geo["h"]
        box = [(lx - halfw) * SS, (ay - th / 2) * SS, (lx + halfw) * SS, (ay + th / 2) * SS]
        d.ellipse(box, fill=cfg["foot"], outline=cfg["foot_edge"])
        if kind == "chain":
            side = -1 if lx < geo["cx"] else 1
            d.line([(lx * SS, (ay + th) * SS), ((lx + side * 0.09 * geo["h"]) * SS, (ay + 0.05 * geo["h"]) * SS)],
                   fill=cfg["foot_edge"], width=int(1.4 * SS))


# ---------------------------------------------------------------- 主流程
def make_one(base_path, race, out_path, neck_kind="collar", foot_kind="cuff", extras=True):
    race = RACE_ALIAS.get(race, race)
    cfg = RACES[race]
    im = load_base(base_path)
    a = np.asarray(im)
    bg = bg_color(a)
    al = figure_alpha(a, bg)
    geo = geometry(al, bg)

    # 1) 背景层画板
    plate = Image.new("RGB", (im.width * SS, im.height * SS), bg)
    d = ImageDraw.Draw(plate)
    if extras and cfg.get("wing"):
        draw_wings(d, geo, cfg, -1)
        draw_wings(d, geo, cfg, +1)
        if cfg.get("halo"):
            draw_halo(d, geo, cfg, broken=(race == "fallen"))

    # 2) 肤色重映射后的人物 + 掩膜贴回
    recol = recolor_figure(a, al, cfg["skin"])
    fig = Image.fromarray(recol).resize((im.width * SS, im.height * SS), Image.LANCZOS)
    m = Image.fromarray((al * 255).astype(np.uint8)).resize((im.width * SS, im.height * SS), Image.LANCZOS)
    plate.paste(fig, (0, 0), m)

    # 3) 前景层
    d2 = ImageDraw.Draw(plate)
    if extras:
        if cfg.get("horn"):
            draw_horns(d2, geo, cfg)
        if cfg.get("tail"):
            draw_tail(d2, geo, cfg)
    draw_neck(d2, geo, cfg, kind=neck_kind)
    draw_anklets(d2, geo, cfg, kind=foot_kind)

    out = plate.resize((im.width, im.height), Image.LANCZOS)
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    out.save(out_path, optimize=True)
    return geo


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--preview", action="store_true")
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--race")
    ap.add_argument("--base")
    ap.add_argument("--out")
    args = ap.parse_args()

    here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    src = os.path.join(here, "source", "resources", "vector", "avatar")
    prev = os.path.join(here, "text", "art_preview")

    if args.race and args.base:
        race = RACE_ALIAS.get(args.race, args.race)
        out = args.out or os.path.join(prev, f"{race}_{args.base}.png")
        geo = make_one(os.path.join(src, f"{args.base}.png"), race, out)
        print("OK", out, geo)
        return

    if args.preview or not args.all:
        for race, base in DEFAULT_BASE.items():
            out = os.path.join(prev, f"{race}_{base}.png")
            geo = make_one(os.path.join(src, f"{base}.png"), race, out)
            print(f"{race:9s} base={base:12s} neck_y={geo['neck']:3d} ankle_y={geo['ankle']:3d} -> {out}")
        print("预览完成")
        return

    if args.all:
        n = 0
        for race in RACES:
            for ap_ in APPEARANCES:
                f = FILE_OF.get(ap_, ap_)
                p = os.path.join(src, f"{f}.png")
                if not os.path.exists(p):
                    print("跳过（无底图）", race, ap_)
                    continue
                out = os.path.join(src, f"{race}_{f}.png")
                make_one(p, race, out)
                n += 1
        print(f"生成 {n} 张 → {src}")


if __name__ == "__main__":
    main()
