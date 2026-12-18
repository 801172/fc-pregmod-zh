# -*- coding: utf-8 -*-
# NOTE: LAY / LAY_ZH / BAK 是本地绝对路径，运行时改成你自己的源码树路径。
# LAY    = <原版树>/pregmod/src/art/vector/layers
# LAY_ZH = <中文树>/src/art/vector/layers
# BAK    = 备份目录（可选，脚本从里面读取各服装原有配色；缺失时回退到 LAY）
"""Exact SVG path sampling (svgpathtools) + body-fit geometry for FC vector layers."""
import io, os, re, math
from svgpathtools import parse_path
from shapely.geometry import Polygon, MultiPolygon, box, LineString
from shapely.ops import unary_union

LAY = r'C:\Users\疾驰往泰拉还有9小时\Desktop\FC_pregmod-4.0.0-alpha.40-orig\pregmod\src\art\vector\layers'
LAY_ZH = r'C:\FC_translate\pregmod_zh_full\src\art\vector\layers'


def read(fn, base=None):
    return io.open(os.path.join(base or LAY, fn), encoding='utf-8').read()


def tags(text):
    return re.findall(r'<path[^>]*?>', text)


def d_of(tag):
    m = re.search(r'\sd="([^"]+)"', tag)
    return m.group(1) if m else None


def cls_of(tag):
    m = re.search(r'class="([^"]+)"', tag)
    return m.group(1) if m else ''


def path_to_polys(d, steps=0):
    """Sample an SVG path into a list of [[(x,y),...],...] polylines."""
    p = parse_path(d)
    out = []
    for sub in p.continuous_subpaths():
        n = steps or max(12, int(sub.length() / 3.2))
        pts = [(pt.real, pt.imag) for pt in sub.point_array(n)] if hasattr(sub, 'point_array') else None
        if pts is None:
            per = steps or None
            pts = []
            for seg in sub:
                k = per or max(2, min(30, int(seg.length() / 4.0) + 1))
                for i in range(k):
                    z = seg.point(i / k)
                    pts.append((z.real, z.imag))
            z = sub.point(1.0)
            pts.append((z.real, z.imag))
        out.append(pts)
    return out


def polys_of_text(text):
    res = []
    for g in tags(text):
        d = d_of(g)
        if not d:
            continue
        try:
            res.extend(path_to_polys(d))
        except Exception:
            pass
    return res


def span(polys, y):
    xs = []
    for poly in polys:
        for (x1, y1), (x2, y2) in zip(poly, poly[1:]):
            if y1 == y2:
                if abs(y1 - y) < 1e-9:
                    xs.extend([x1, x2])
                continue
            if (y1 - y) * (y2 - y) <= 0:
                t = (y - y1) / (y2 - y1)
                xs.append(x1 + t * (x2 - x1))
    if not xs:
        return None
    return (min(xs), max(xs))


def bbox(polys):
    xs = [p[0] for poly in polys for p in poly]
    ys = [p[1] for poly in polys for p in poly]
    return (min(xs), max(xs), min(ys), max(ys))


def largest_poly(text, exclude=('Pussy', 'Stump', 'shadow', 'bellybutton')):
    """Biggest closed region in a layer file = the body silhouette (prefers class="skin")."""
    cands = []
    for g in tags(text):
        if any(e in g for e in exclude):
            continue
        d = d_of(g)
        if not d:
            continue
        try:
            polys = path_to_polys(d)
        except Exception:
            continue
        for pts in polys:
            if len(pts) < 8:
                continue
            poly = Polygon(pts)
            if not poly.is_valid:
                poly = poly.buffer(0)
            cands.append(('skin' in cls_of(g), poly))
    if not cands:
        return None
    skin = [p for is_skin, p in cands if is_skin]
    pool = skin or [p for _, p in cands]
    return max(pool, key=lambda p: p.area)


def body_poly(part, v, base=None):
    fn = {'torso': 'Art_Vector_Torso_%s.svg', 'leg': 'Art_Vector_Leg_%s.svg',
          'butt': 'Art_Vector_Butt_%s.svg', 'boob': 'Art_Vector_Boob_%s.svg',
          'belly': 'Art_Vector_Belly_%s.svg'}[part] % v
    return largest_poly(read(fn, base))


def body_polys(part, v, base=None):
    fn = {'torso': 'Art_Vector_Torso_%s.svg', 'leg': 'Art_Vector_Leg_%s.svg',
          'butt': 'Art_Vector_Butt_%s.svg'}[part] % v
    return path_to_polys(d_of([g for g in tags(read(fn, base)) if 'skin' in cls_of(g) and 'Pussy' not in g][0]))


# ---------- SVG emit ----------

def ring_d(ring, close=True, prec=1):
    pts = list(ring.coords)
    if close and pts[0] != pts[-1]:
        pts.append(pts[0])
    # drop points that are nearly collinear to keep files small
    keep = [pts[0]]
    for i in range(1, len(pts) - 1):
        x0, y0 = keep[-1]
        x1, y1 = pts[i]
        x2, y2 = pts[i + 1]
        if abs((x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0)) < 1.1 and \
                (x1 - x0) * (x2 - x1) + (y1 - y0) * (y2 - y1) > 0:
            continue
        keep.append((x1, y1))
    keep.append(pts[-1])
    fmt = '%%.%df' % prec
    return 'M' + ' L'.join(fmt % x + ' ' + fmt % y for x, y in keep) + (' Z' if close else '')


def poly_d(geom, prec=1):
    if geom is None or geom.is_empty:
        return ''
    from shapely.geometry import LinearRing, LineString
    if isinstance(geom, LinearRing):
        return ring_d(geom, True, prec)
    if isinstance(geom, LineString):
        return ring_d(geom, False, prec)
    parts = []
    geoms = [geom] if isinstance(geom, Polygon) else list(geom.geoms)
    for g in geoms:
        if isinstance(g, (LinearRing, LineString)):
            parts.append(ring_d(g, isinstance(g, LinearRing), prec))
            continue
        parts.append(ring_d(g.exterior, True, prec))
        for hole in g.interiors:
            parts.append(ring_d(hole, True, prec))
    return ' '.join(parts)


def svg(body):
    return '<svg viewBox="0 0 560 1e3">%s</svg>' % body


def line(x1, y1, x2, y2, col, w=2, cap='round', op=None):
    o = ' stroke-opacity="%s"' % op if op is not None else ''
    return '<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="%s" stroke-width="%s" stroke-linecap="%s"%s/>' % (
        x1, y1, x2, y2, col, w, cap, o)


def circle(cx, cy, r, fill, stroke=None, sw=0, op=None):
    s = ' stroke="%s" stroke-width="%s"' % (stroke, sw) if stroke else ''
    o = ' fill-opacity="%s"' % op if op is not None else ''
    return '<circle cx="%.1f" cy="%.1f" r="%.1f" fill="%s"%s%s/>' % (cx, cy, r, fill, s, o)


def ellipse(cx, cy, rx, ry, fill, rot=0, stroke=None, sw=0):
    s = ' stroke="%s" stroke-width="%s"' % (stroke, sw) if stroke else ''
    return '<ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" transform="rotate(%s %.1f %.1f)" fill="%s"%s/>' % (
        cx, cy, rx, ry, rot, cx, cy, fill, s)
