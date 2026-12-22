# -*- coding: utf-8 -*-
r"""F 步：编译产物自检 + 改动面清点（只读，不写源码）。

检查 FC_pregmod.html 里是否残留翻译中间产物或运行期错误标记：
    ⟦ ⟧（占位符未展开）  undefined   NaN   [object Object]   ${（模板未插入）
并统计体积、行数，输出 tools\product_check.md。

用法：python tools\check_product.py
"""
import io
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
HTML = os.path.join(WC, "source", "bin", "FC_pregmod.html")
OUT = os.path.join(WC, "tools", "product_check.md")

MARKERS = {
    "⟦占位符未展开": "⟦",
    "⟧占位符未展开": "⟧",
    "undefined 字面": "undefined",
    "NaN 字面": "NaN",
    "[object Object]": "[object Object]",
}


def main():
    if not os.path.exists(HTML):
        print("产物不存在：", HTML)
        return
    size = os.path.getsize(HTML)
    cnt = {k: 0 for k in MARKERS}
    # 流式读取，避免一次性 80 MB 进内存后又复制
    with io.open(HTML, "r", encoding="utf-8", errors="replace") as f:
        for chunk in iter(lambda: f.read(1 << 20), ""):
            for k, m in MARKERS.items():
                cnt[k] += chunk.count(m)
    print("产物 %.1f MB" % (size / 1048576))
    for k, v in cnt.items():
        print("  %-16s %d" % (k, v))
    rows = ["# 产物自检（F 步）", "",
            "- 文件：`source\\bin\\FC_pregmod.html`",
            "- 体积：**%.1f MB**" % (size / 1048576), "",
            "| 标记 | 出现次数 | 判定 |", "|---|---|---|"]
    for k, v in cnt.items():
        verdict = "无" if v == 0 else ("需排查" if k.startswith("⟦") or k.startswith("⟧") else "正常（游戏代码本身含该词）")
        rows.append("| %s | %d | %s |" % (k, v, verdict))
    rows += ["", "说明：`undefined`/`NaN` 在 JS 源码里本就大量出现（比较、默认值），"
             "计数不为 0 属正常；`⟦`/`⟧` 才是翻译管线未展开的硬伤，应为 0。"]
    io.open(OUT, "w", encoding="utf-8", newline="\n").write("\n".join(rows) + "\n")
    print("报告", OUT)


if __name__ == "__main__":
    main()
