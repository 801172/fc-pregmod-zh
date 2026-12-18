# -*- coding: utf-8 -*-
# NOTE: LAY / LAY_ZH / BAK 是本地绝对路径，运行时改成你自己的源码树路径。
# LAY    = <原版树>/pregmod/src/art/vector/layers
# LAY_ZH = <中文树>/src/art/vector/layers
# BAK    = 备份目录（可选，脚本从里面读取各服装原有配色；缺失时回退到 LAY）
"""Rebuild all 'sticker' outfit layers from the real body silhouette, both trees.

Family per design decides the hem/silhouette:
  gown  - floor length, mermaid flare            knee - knee length flare
  mini  - short skirt                            pants- per-leg trousers
  tutu  - tiered short ruffle skirt
"""
import io, os, re, math, collections
from shapely.geometry import Polygon, MultiPolygon, Point, LineString, box
from shapely.ops import unary_union
import bodyfit as B
import garment as G

ORIG = B.LAY
ZH = B.LAY_ZH
TORSO_V = ['Normal', 'Hourglass', 'Chubby', 'Fat', 'Obese', 'Unnatural']
LEG_V = ['Narrow', 'Normal', 'Thick', 'Wide']

DEG = math.pi / 180.0

# design -> (family, hem_y, flare_px, torso_top, accent)
SPEC = {
    'CourtesanDress':      ('gown', 843, 26, 262, 'corset'),
    'WeddingDress':        ('gown', 858, 34, 264, 'pearls'),
    'EveningDress':        ('gown', 852, 30, 258, 'sequin'),
    'IceQueen':            ('gown', 840, 22, 250, 'icicle'),
    'EasternEuropean':     ('gown', 840, 24, 246, 'embroidery'),
    'Sundress':            ('knee', 664, 24, 262, 'flower'),
    'CocktailDress':       ('knee', 676, 30, 258, 'bow'),
    'Country':             ('knee', 650, 26, 252, 'stitch'),
    'SantaDress':          ('knee', 640, 30, 262, 'fur'),
    'Babydoll':            ('mini', 574, 22, 258, 'lace'),
    'Bimbo':               ('mini', 562, 26, 262, 'belt'),
    'Streetwear':          ('mini', 580, 18, 244, 'layers'),
    'Tropical':            ('mini', 596, 22, 258, 'flower'),
    'TurtleneckAndMiniskirt': ('mini', 584, 24, 216, 'pleats'),
    'MagicalGirlCostume':  ('mini', 606, 30, 252, 'pleats'),
    'Samba':               ('tutu', 618, 40, 262, 'feather'),
    'Tribal':              ('tutu', 612, 36, 258, 'fringe'),
    'Overalls':            ('pants', 842, 0, 268, 'pocket'),
    'OverallsAndFlannel':  ('pants', 838, 0, 236, 'pocket'),
    'Leather':             ('pants', 842, 0, 296, 'rivet'),
    'NicePony':            ('pants', 842, 0, 300, 'hoof'),
    'SluttyPony':          ('pants', 842, 0, 300, 'hoof'),
    'RevealingSchoolgirl': ('knee', 620, 26, 258, 'pleats'),
    'Valkyrie':            ('knee', 666, 30, 254, 'rivet'),
    'SluttyMagicalGirlCostume': ('mini', 592, 26, 258, 'lace'),
}

FALLBACK = ('#4A1E4A', '#341436', '#C9A227', '#E8C8D8')


def wfile(fn, text):
    for base in (ORIG, ZH):
        if os.path.isdir(base):
            io.open(os.path.join(base, fn), 'w', encoding='utf-8', newline='\n').write(text)


BAK = r'C:\Temp\art_lab\bak_before_fit'


def palette(design):
    """Preserve each design's own colours: harvest from the pre-fit backup layers."""
    fills, strokes = collections.Counter(), collections.Counter()
    base_fill = None
    dark_set = {'#000', '#010101', '#1a1a1a', '#202020', '#000000', '#0a0a0a', '#333'}
    for part in ('Torso', 'Leg', 'Butt', 'Boob', 'Belly'):
        for ext in ('_Normal', '_0', ''):
            fn = 'Art_Vector_%s_Outfit_%s%s.svg' % (part, design, ext)
            p = os.path.join(BAK, fn)
            if not os.path.exists(p):
                p = os.path.join(ORIG, fn)
            if not os.path.exists(p):
                continue
            tx = io.open(p, encoding='utf-8').read()
            if base_fill is None:
                for g in B.tags(tx):
                    if 'outfit_base' in g:
                        m = re.search(r'fill:\s*(#[0-9a-fA-F]{3,6})|fill="(#[0-9a-fA-F]{3,6})"', g)
                        if m:
                            base_fill = (m.group(1) or m.group(2)).lower()
                            break
            for c in re.findall(r'fill:\s*(#[0-9a-fA-F]{3,6})|fill="(#[0-9a-fA-F]{3,6})"', tx):
                fills[(c[0] or c[1]).lower()] += 1
            for c in re.findall(r'stroke:\s*(#[0-9a-fA-F]{3,6})|stroke="(#[0-9a-fA-F]{3,6})"', tx):
                strokes[(c[0] or c[1]).lower()] += 1
    good = [c for c in fills if c not in dark_set and fills[c] >= 2]
    good.sort(key=lambda c: -fills[c])
    main = base_fill if (base_fill and base_fill not in dark_set) else (good[0] if good else FALLBACK[0])
    trims = [c for c in strokes if c not in dark_set]
    trims.sort(key=lambda c: -strokes[c])
    trim = None
    for c in trims:
        if c != main and lum(c) - lum(main) > 0.12 or (c != main and lum(main) - lum(c) > 0.12):
            trim = c
            break
    if trim is None:
        trim = darken(main, 0.38) if lum(main) > 0.5 else lighten(main, 0.45)
    dark = darken(main, 0.34)
    light = lighten(main, 0.55)
    return (main, dark, trim, light)


def hex2rgb(h):
    h = h.lstrip('#')
    if len(h) == 3:
        h = ''.join(c * 2 for c in h)
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def lum(h):
    r, g, b = hex2rgb(h)
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255.0


def darken(h, f):
    r, g, b = hex2rgb(h)
    return '#%02X%02X%02X' % (int(r * (1 - f)), int(g * (1 - f)), int(b * (1 - f)))


def lighten(h, f):
    r, g, b = hex2rgb(h)
    r = int(r + (255 - r) * f)
    g = int(g + (255 - g) * f)
    b = int(b + (255 - b) * f)
    return '#%02X%02X%02X' % (r, g, b)


# ---------- pants ----------

def legs_ribbon(v, y_from=None):
    body = B.body_poly('leg', v)
    xs = []
    y = 470
    gap = []
    while y <= 852:
        l = body.intersection(LineString([(-20, y), (580, y)]))
        parts = []
        if not l.is_empty:
            for gg in ([l] if l.geom_type == 'LineString' else list(getattr(l, 'geoms', []))):
                parts.append((gg.bounds[0], gg.bounds[2]))
        parts.sort()
        if len(parts) >= 2:
            gap.append((parts[0][1], parts[-1][0], y))
        y += 6
    if not gap:
        return None
    pts_l = [(a, yy) for a, b, yy in gap]
    pts_r = [(b, yy) for a, b, yy in gap]
    return Polygon(pts_l + pts_r[::-1]).buffer(0)


def pants_poly(v, pad=2.4, top=447, hem=842):
    body = B.body_poly('leg', v)
    g = body.buffer(pad, join_style=1)
    g = g.intersection(box(-40, top, 600, hem))
    rib = legs_ribbon(v)
    if rib is not None and not rib.is_empty:
        g = g.difference(rib.buffer(-0.4))
    return g


# ---------- skirts ----------

def skirt(v, hem, flare, pad=2.4, top=445, knee=None, wave=3.0):
    knee = knee if knee is not None else max(top + 40, hem - (90 if hem > 700 else 40))
    return G.skirt_poly(v, pad=pad, top=top, hem=hem, knee=knee, flare=flare, wave=wave)


def tutu_tiers(v, hem, flare):
    tiers = []
    for k, (h, f) in enumerate(((hem - 44, flare * 0.55), (hem - 20, flare * 0.8), (hem, flare))):
        tiers.append((skirt(v, h, f, top=445 if k == 0 else hem - 60), h))
    return tiers


# ---------- accents ----------

def acc_pearls(ring, col, n=26, r=2.0):
    out = []
    pts = list(ring.coords)
    step = max(1, len(pts) // n)
    for i in range(0, len(pts), step):
        out.append(B.circle(pts[i][0], pts[i][1], r, col))
    return ''.join(out)


def acc_dots(poly, col, n=18, r=2.2, seed=3):
    out = []
    bb = poly.bounds
    i = 0
    tries = 0
    rand = seed
    while i < n and tries < n * 40:
        tries += 1
        rand = (rand * 1103515245 + 12345) % 2147483648
        x = bb[0] + (rand / 2147483648.0) * (bb[2] - bb[0])
        rand = (rand * 1103515245 + 12345) % 2147483648
        y = bb[1] + (rand / 2147483648.0) * (bb[3] - bb[1])
        if poly.contains(Point(x, y)):
            out.append(B.circle(x, y, r, col))
            i += 1
    return ''.join(out)


def acc_zigzag(hem_y, x0, x1, col, depth=7, n=9, sw=2.0):
    pts = []
    for i in range(n + 1):
        x = x0 + (x1 - x0) * i / n
        y = hem_y - (depth if i % 2 else 0)
        pts.append((x, y))
    return G.line_path(pts, col, sw)


def acc_fringe(poly, hem_y, col, n=11, h=13, sw=1.6):
    out = []
    bb = poly.bounds
    for i in range(n):
        x = bb[0] + 6 + (bb[2] - bb[0] - 12) * i / max(1, n - 1)
        top = None
        for yy in range(int(hem_y) - 40, int(hem_y) + 4):
            if poly.contains(Point(x, yy)):
                top = yy
                break
        if top is None:
            continue
        out.append(B.line(x, top, x, min(hem_y + 3, top + h), col, sw))
    return ''.join(out)


def acc_fur(poly, hem_y, col, n=13, r=3.4):
    out = []
    bb = poly.bounds
    for i in range(n):
        x = bb[0] + 5 + (bb[2] - bb[0] - 10) * i / max(1, n - 1)
        for yy in range(int(hem_y) - 16, int(hem_y) + 2):
            if poly.contains(Point(x, yy)):
                out.append(B.circle(x, yy, r, col))
                break
    return ''.join(out)


def acc_pockets(poly, col, y=380, half=13, h=20, sw=1.6):
    bb = poly.bounds
    out = []
    for dx in (-34, 34):
        cx = (bb[0] + bb[2]) / 2 + dx
        p = Polygon([(cx - half, y), (cx + half, y), (cx + half, y + h), (cx - half, y + h)]).intersection(poly)
        if not p.is_empty:
            out.append(G.line_path(list(p.exterior.coords), col, sw))
    return ''.join(out)


def acc_rivets(ring, col, n=16, r=1.7):
    return acc_pearls(ring, col, n, r)


def acc_straps(torso_poly, col, sw=3.0):
    bb = torso_poly.bounds
    out = []
    for x in (bb[0] + 8, bb[2] - 8):
        out.append(B.line(x, bb[1] + 2, x - (6 if x < 286 else -6), bb[1] + 46, col, sw))
    return ''.join(out)


# ---------- layer builders ----------

def torso_layer(v, design, fam, hem, flare, top, accent, pal):
    main, dark, trim, light = pal
    scoop_r = 32 if top <= 240 else 44
    scoop_c = top - 10 if top <= 240 else top - 24
    outer = G.bodice(v, y0=top, y1=452, scoop=(286, scoop_c, scoop_r))
    parts = [G.poly_path(outer, main, trim, 3.2)]
    tr = G.bodice_trim(v, inset=5.5, y0=top, y1=452, scoop=(286, scoop_c, scoop_r))
    if tr is not None:
        parts.append(G.line_path(list(tr.simplify(0.8).coords), trim, 1.5, op=0.95))
    if accent in ('corset', 'lace', 'belt', 'sequin'):
        st = G.stomacher(v, half=15.0, y0=top + 38, y1=446)
        if not st.is_empty:
            parts.append(G.poly_path(st, dark, trim, 1.5))
            bb = st.bounds
            cx = (bb[0] + bb[2]) / 2
            y = bb[1] + 12
            while y + 9 < bb[3]:
                parts.append(B.line(cx - 10, y, cx + 10, y + 8, trim, 1.3))
                parts.append(B.line(cx + 10, y, cx - 10, y + 8, trim, 1.3))
                y += 13
    if accent == 'pleats':
        body = B.body_poly('torso', v)
        for k in (-22, -7, 8, 23):
            pts = []
            for yy in range(top + 12, min(450, top + 190), 9):
                s = G.inside(body, yy)
                if s:
                    pts.append(((s[0] + s[1]) / 2 + k, yy))
            if len(pts) > 2:
                parts.append(G.line_path(pts, light, 1.2, op=0.45))
    if accent == 'embroidery':
        body = B.body_poly('torso', v)
        for k in (-16, 16):
            pts = []
            for yy in range(top + 30, min(450, top + 186), 10):
                s = G.inside(body, yy)
                if s:
                    pts.append(((s[0] + s[1]) / 2 + k, yy))
            if len(pts) > 2:
                parts.append(G.line_path(pts, trim, 1.2, op=0.85))
    if accent == 'pocket':
        tp = G.bodice(v, y0=top, y1=452, scoop=(286, scoop_c, scoop_r))
        parts.append(acc_pockets(Polygon(tp), trim, y=top + 96, half=14, h=22))
        parts.append(acc_straps(Polygon(tp), trim, 3.0))
    if accent == 'rivet':
        for yy in (320, 356, 392, 428):
            s = G.inside(B.body_poly('torso', v), yy)
            if s:
                for x in (s[0] + 6, s[1] - 6):
                    parts.append(B.circle(x, yy, 1.8, trim))
    if accent == 'flower':
        body = B.body_poly('torso', v)
        for yy in (top + 70, top + 120):
            s = G.inside(body, yy)
            if s:
                cx = (s[0] + s[1]) / 2
                for a in range(5):
                    parts.append(B.ellipse(cx + 7 * math.cos(a * 72 * DEG), yy + 7 * math.sin(a * 72 * DEG),
                                           4.2, 2.0, trim, rot=a * 72))
                parts.append(B.circle(cx, yy, 2.4, light))
    if accent == 'hoof':
        bb = None
        tp = G.bodice(v, y0=top, y1=452, scoop=(286, scoop_c, scoop_r))
        parts.append(acc_straps(Polygon(tp), trim, 3.4))
    return B.svg(''.join(parts))


def leg_layer(v, design, fam, hem, flare, accent, pal):
    main, dark, trim, light = pal
    parts = []
    if fam == 'pants':
        g = pants_poly(v, hem=hem)
        if not g.is_empty:
            geoms = [g] if isinstance(g, Polygon) else list(g.geoms)
            for gg in geoms:
                parts.append(G.poly_path(gg, main, trim, 3.0))
            tr = g.buffer(-5.0)
            if not tr.is_empty:
                for gg in ([tr] if isinstance(tr, Polygon) else list(tr.geoms)):
                    parts.append(G.line_path(list(gg.exterior.simplify(0.8).coords), trim, 1.4, op=0.9))
            if accent == 'pocket':
                bb = g.bounds
                for dx in (-26, 26):
                    cx = 286 + dx
                    pk = g.intersection(box(cx - 12, 500, cx + 12, 528))
                    if not pk.is_empty:
                        for gg in ([pk] if isinstance(pk, Polygon) else list(pk.geoms)):
                            parts.append(G.line_path(list(gg.exterior.coords), trim, 1.4))
            if accent == 'rivet':
                bb = g.bounds
                for yy in range(470, min(840, int(bb[3])), 34):
                    l = g.intersection(LineString([(-20, yy), (580, yy)]))
                    if l.is_empty:
                        continue
                    for gg in ([l] if l.geom_type == 'LineString' else list(getattr(l, 'geoms', []))):
                        parts.append(B.circle(gg.bounds[0] + 5, yy, 1.6, trim))
                        parts.append(B.circle(gg.bounds[2] - 5, yy, 1.6, trim))
            if accent == 'hoof':
                for cx in (269, 303):
                    parts.append(B.ellipse(cx, hem - 22, 11, 6, dark, stroke=trim, sw=1.8))
        return B.svg(''.join(parts))
    if fam == 'tutu':
        for poly, h in tutu_tiers(v, hem, flare):
            parts.append(G.poly_path(poly, main if h == hem else dark, trim, 2.6))
            if accent == 'feather':
                parts += [acc_fringe(poly, h, trim, n=9, h=16, sw=1.8)]
            if accent == 'fringe':
                parts += [acc_fringe(poly, h, light, n=13, h=12, sw=1.5)]
        return B.svg(''.join(parts))
    # gown / knee / mini
    sk = skirt(v, hem, flare)
    parts.append(G.poly_path(sk, main, trim, 3.0))
    tr = sk.buffer(-5.5, join_style=1)
    if not tr.is_empty:
        gg = max([tr] if isinstance(tr, Polygon) else list(tr.geoms), key=lambda q: q.area)
        parts.append(G.line_path(list(gg.exterior.simplify(0.8).coords), trim, 1.4, op=0.9))
    for pts in G.fold_lines(v, knee=max(470, hem - (90 if hem > 700 else 40)), flare=flare,
                           top=445, hem=hem - 6):
        parts.append(G.line_path(pts, light, 1.3, op=0.42))
    if hem > 700:
        sl = G.slit(v, y0=hem - 165, y1=hem, width=22.0, knee=hem - 150, flare=flare)
        if not sl.is_empty:
            parts.append(G.poly_path(sl, dark, None, 0))
    band = G.hem_band(v, height=7.0, top=445, hem=hem, knee=max(470, hem - (90 if hem > 700 else 40)),
                      flare=flare)
    if not band.is_empty:
        parts.append(G.poly_path(band, trim, None, 0))
    bb = sk.bounds
    if accent == 'pearls':
        parts.append(acc_pearls(sk.exterior, light, 30, 2.2))
    if accent in ('sequin', 'flower', 'stitch', 'belt', 'pleats'):
        parts.append(acc_dots(sk, trim, 16, 2.0))
    if accent == 'icicle':
        parts.append(acc_zigzag(hem - 4, bb[0] + 8, bb[2] - 8, trim, depth=9, n=13, sw=2.0))
    if accent == 'fringe':
        parts.append(acc_fringe(sk, hem - 2, light, n=13, h=14))
    if accent == 'fur':
        parts.append(acc_fur(sk, hem + 1, light, n=15, r=3.6))
    if accent == 'lace':
        parts.append(acc_zigzag(hem - 3, bb[0] + 6, bb[2] - 6, light, depth=5, n=17, sw=1.8))
    if accent == 'embroidery':
        parts.append(acc_zigzag(hem - 10, bb[0] + 10, bb[2] - 10, trim, depth=6, n=11, sw=1.8))
        parts.append(acc_zigzag(hem - 18, bb[0] + 10, bb[2] - 10, trim, depth=6, n=11, sw=1.8))
    if accent == 'bow':
        cx = (bb[0] + bb[2]) / 2
        parts.append(B.ellipse(cx - 9, 470, 9, 5.5, trim, rot=-18))
        parts.append(B.ellipse(cx + 9, 470, 9, 5.5, trim, rot=18))
        parts.append(B.circle(cx, 470, 3.2, light))
    if accent == 'layers':
        bb2 = sk.bounds
        parts.append(B.line(bb2[0] + 4, 470, bb2[2] - 4, 470, trim, 3.2, 'butt'))
    return B.svg(''.join(parts))


def butt_layer(i, design, fam, accent, pal):
    main, dark, trim, light = pal
    rp = G.rear_poly(i)
    parts = []
    if rp.is_empty:
        return B.svg('')
    parts.append(G.poly_path(rp, main, trim, 2.6))
    rp2 = G.rear_panel(i, half=8.0)
    if not rp2.is_empty:
        parts.append(G.poly_path(rp2, dark, trim, 1.3))
    bb = rp.bounds
    cx = (bb[0] + bb[2]) / 2
    if fam in ('pants',):
        parts.append(B.line(cx, bb[1] + 6, cx, bb[3] - 6, trim, 1.6))
    else:
        y = bb[1] + 14
        while y + 8 < bb[3] - 4:
            parts.append(B.line(cx - 8, y, cx + 8, y + 7, trim, 1.2))
            parts.append(B.line(cx + 8, y, cx - 8, y + 7, trim, 1.2))
            y += 11
    if accent in ('pearls', 'sequin'):
        parts.append(acc_pearls(rp.exterior, light, 10, 1.7))
    return B.svg(''.join(parts))


def boob_layer(design, pal):
    main, dark, trim, light = pal
    t = B.read('Art_Vector_Boob_Outfit_MiniDress.svg')
    t = t.replace('/ class="outfit_base">', ' class="outfit_base">')
    t = re.sub(r'fill:#4A1E4A', 'fill:%s' % main, t)
    t = t.replace('style="fill-opacity:1;fill:#4A1E4A"',
                  'style="fill-opacity:1;fill:%s;stroke:%s;stroke-width:2.2;stroke-linejoin:round"' % (main, trim))
    t = t.replace('<path d="m250.80319', '<path class="outfit_base" d="m250.80319').replace('id="path4829"', 'id="path4829"')
    t = t.replace('style="fill-opacity:1;fill:%s"' % main,
                  'style="fill-opacity:1;fill:%s;stroke:%s;stroke-width:2.2;stroke-linejoin:round"' % (main, trim))
    return t


def belly_layer(design, pal):
    main, dark, trim, light = pal
    t = B.read('Art_Vector_Belly_Outfit_MiniDress.svg')
    t = t.replace('fill:#1a1a1a', 'fill:%s' % main)
    t = t.replace('<path d="m274.8 433.8c20.8', '<path class="outfit_base" d="m274.8 433.8c20.8').replace('id="path5851"', 'id="path5851"')
    t = t.replace('style="fill-opacity:1;fill:#1a1a1a"',
                  'style="fill-opacity:1;fill:%s;stroke:%s;stroke-width:2.0;stroke-linejoin:round"' % (main, trim))
    return t


def run():
    report = []
    for design, (fam, hem, flare, top, accent) in SPEC.items():
        pal = palette(design)
        n = 0
        for v in TORSO_V:
            wfile('Art_Vector_Torso_Outfit_%s_%s.svg' % (design, v),
                  torso_layer(v, design, fam, hem, flare, top, accent, pal))
            n += 1
        for v in LEG_V:
            wfile('Art_Vector_Leg_Outfit_%s_%s.svg' % (design, v),
                  leg_layer(v, design, fam, hem, flare, accent, pal))
            n += 1
        wfile('Art_Vector_Leg_Outfit_%s_Stump.svg' % design, B.svg(''))
        for i in range(7):
            wfile('Art_Vector_Butt_Outfit_%s_%d.svg' % (design, i), butt_layer(i, design, fam, accent, pal))
        wfile('Art_Vector_Boob_Outfit_%s.svg' % design, boob_layer(design, pal))
        wfile('Art_Vector_Belly_Outfit_%s.svg' % design, belly_layer(design, pal))
        report.append((design, fam, pal[0], pal[2], hem))
    print('%-26s %-6s main/trim  hem' % ('design', 'family'))
    for d, f, m, t, h in report:
        print('%-26s %-6s %s / %s  %d' % (d, f, m, t, h))


if __name__ == '__main__':
    run()
