# -*- coding: utf-8 -*-
"""Body-hugging garment geometry: derive every outline from the actual body silhouette."""
import math
from shapely.geometry import Polygon, box, LineString, Point
from shapely.ops import unary_union
import bodyfit as B

PX_TOP_TORSO = 262
PX_BOT_TORSO = 452
LEG_TOP = 445
LEG_HEM = 843


def inside(poly, y):
    """Left/right x of the region at scanline y."""
    l = poly.intersection(LineString([(-20, y), (580, y)]))
    if l.is_empty:
        return None
    return (l.bounds[0], l.bounds[2])


def clip_y(poly, y0, y1):
    return poly.intersection(box(-40, y0, 600, y1))


# ---------------- torso bodice ----------------

def bodice(v, pad=2.2, y0=PX_TOP_TORSO, y1=PX_BOT_TORSO, scoop=(286, 236, 44)):
    body = B.body_poly('torso', v)
    g = body.buffer(pad, join_style=1)
    g = clip_y(g, y0, y1)
    # neckline scoop carved out of the top edge
    g = g.difference(Point(scoop[0], scoop[1]).buffer(scoop[2], resolution=16))
    return g.exterior


def bodice_trim(v, pad=2.2, inset=5.0, y0=PX_TOP_TORSO, y1=PX_BOT_TORSO, scoop=(286, 236, 44)):
    body = B.body_poly('torso', v)
    g = body.buffer(pad - inset, join_style=1)
    g = clip_y(g, y0 + 2, y1 - 2)
    g = g.difference(Point(scoop[0], scoop[1]).buffer(scoop[2], resolution=16))
    return g.exterior


def stomacher(v, half=15.0, pad=2.2, y0=300, y1=PX_BOT_TORSO - 4):
    body = B.body_poly('torso', v)
    g = clip_y(body.buffer(pad), y0, y1)
    return g.intersection(box(286 - half, y0, 286 + half, y1))


# ---------------- skirt ----------------

def skirt_poly(v, pad=2.4, top=LEG_TOP, hem=LEG_HEM, knee=690, flare=26.0, wave=3.2):
    body = B.body_poly('leg', v)
    left, right = [], []
    y = top
    while y <= hem:
        s = inside(body, y)
        if s:
            f = 0.0 if y <= knee else (y - knee) / (hem - knee) * flare
            left.append((s[0] - pad - f, y))
            right.append((s[1] + pad + f, y))
        y += 4
    # hem: gentle fabric ripple instead of a cut-off straight line
    n = 18
    hempts = []
    xl = left[-1][0]
    xr = right[-1][0]
    for i in range(n + 1):
        t = i / n
        x = xl + (xr - xl) * t
        yy = hem - wave * math.sin(math.pi * (t * 3.2)) - wave * 0.35
        hempts.append((x, yy))
    pts = left + hempts + right[::-1]
    p = Polygon(pts)
    if not p.is_valid:
        p = p.buffer(0)
    return p


def skirt_trim(v, inset=5.0, **kw):
    p = skirt_poly(v, **kw)
    q = p.buffer(-inset, join_style=1)
    if q.is_empty:
        return None
    geoms = [q] if isinstance(q, Polygon) else list(q.geoms)
    return max(geoms, key=lambda g: g.area).exterior


def hem_band(v, height=7.0, **kw):
    p = skirt_poly(v, **kw)
    a = clip_y(p, LEG_HEM - height, LEG_HEM + 10)
    return a


def fold_lines(v, counts=(-46, -18, 14, 40), pad=2.4, knee=690, flare=26.0, top=LEG_TOP, hem=LEG_HEM - 8):
    """Fold curves that follow the skirt taper, from hip to hem."""
    body = B.body_poly('leg', v)
    out = []
    for k in counts:
        pts = []
        y = top + 6
        while y <= hem:
            s = inside(body, y)
            if not s:
                y += 8
                continue
            cx = (s[0] + s[1]) / 2
            halfw = (s[1] - s[0]) / 2 + pad
            f = 0.0 if y <= knee else (y - knee) / (hem - knee) * flare
            t = (y - top) / (hem - top)
            x = cx + (k / 46.0) * (halfw * 0.32 + f) + 1.6 * math.sin(t * 5.0 + k)
            pts.append((x, y))
            y += 12
        if len(pts) > 2:
            out.append(pts)
    return out


def slit(v, y0=680, y1=LEG_HEM, width=22.0, pad=2.4, knee=690, flare=26.0):
    body = B.body_poly('leg', v)
    pts = []
    y = y0
    while y <= y1:
        s = inside(body, y)
        if s:
            f = 0.0 if y <= knee else (y - knee) / (y1 - knee) * flare
            pts.append((s[0] - pad - f + width, y))
        y += 8
    right = [(p[0] - width * 1.9, p[1]) for p in pts]
    return Polygon(pts + right[::-1]).buffer(0)


# ---------------- rear ----------------

def rear_poly(i, pad=2.2, y0=404, y1=580):
    body = B.body_poly('butt', str(i))
    g = clip_y(body.buffer(pad, join_style=1), y0, y1)
    return g


def rear_panel(i, half=9.0, pad=2.2, y0=410, y1=575):
    body = B.body_poly('butt', str(i))
    cx = (body.bounds[0] + body.bounds[2]) / 2
    return clip_y(body.buffer(pad), y0, y1).intersection(box(cx - half, y0, cx + half, y1))


# ---------------- emit helpers ----------------

def poly_path(geom, fill, stroke=None, sw=0, cls='outfit_base', prec=1, extra=''):
    d = B.poly_d(geom, prec)
    if not d:
        return ''
    s = ''
    c = ' class="%s"' % cls if cls else ''
    if stroke:
        s = ' stroke="%s" stroke-width="%s" stroke-linejoin="round"' % (stroke, sw)
    return '<path class="%s" d="%s" fill="%s"%s%s/>' % (
        cls, d, fill, s, extra) if cls else '<path d="%s" fill="%s"%s%s/>' % (d, fill, s, extra)


def line_path(pts, stroke, sw=1.6, op=None, cap='round'):
    fmt = '%.1f %.1f'
    d = 'M' + ' L'.join(fmt % p for p in pts)
    o = ' stroke-opacity="%s"' % op if op is not None else ''
    return '<path d="%s" fill="none" stroke="%s" stroke-width="%s" stroke-linecap="%s"%s/>' % (
        d, stroke, sw, cap, o)
