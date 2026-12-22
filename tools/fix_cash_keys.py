"""把 cashX / repX 的第二参数（账目分类）里被误译成中文的 key 改回合法英文 key。

为什么必须改：`cashX` 会检查 `V.lastWeeksCashExpenses[what]` 是否存在（共 130 个合法分类），
不存在就往 `V.lastWeeksCashErrors` 推一条 `Unknown place "…" charged you -¤N`，
这笔钱照样扣，但**周报里查不到这一行**，同时周报多出一条错误记录。

用法：
  python FC_Mod_Kit/tools/fix_cash_keys.py <source_dir>            # 只报告（dry-run）
  python FC_Mod_Kit/tools/fix_cash_keys.py <source_dir> --apply    # 实际写入
"""
import re
import sys
from pathlib import Path

# 中文分类名 -> 目标英文 key（全部取自 LastWeeksCash 的 130 个合法分类）
MAP = {
    "在未登记建筑中产生收入": "servantsQuarters",
    "未登记建筑中的服务收入小插曲": "servantsQuarters",
    "未登记建筑中的服务支出小插曲": "servantsQuarters",
    "在未登记的建筑中为公众服务": "slaveAssignmentPublic",
    "短篇：未注册建筑内公共性奴隶的收入": "slaveAssignmentPublicVign",
    "短篇：未注册建筑内公共性奴隶的支出": "slaveAssignmentPublicVign",
    "在未登记建筑中的卖淫收入": "slaveAssignmentWhore",
    "未登记建筑中的卖淫收入小插曲": "slaveAssignmentWhoreVign",
    "未登记建筑中的卖淫支出小插曲": "slaveAssignmentWhoreVign",
    "在未登记建筑内从事 gloryhole 工作的收入": "slaveAssignmentGloryhole",
    "暴力战斗": "event",
    "民兵战争": "war",
    "身体纯粹主义者暴动": "event",
    "身体纯粹主义者暴乱已平息": "event",
    "项目N技术销售": "event",
}

PATTERN = re.compile(r'((?:cashX|repX)\((?:[^,()]|\([^()]*\))+,\s*")([^"]+)(")')
CJK = re.compile(r"[\u4e00-\u9fff]")


def main(root: Path, apply: bool) -> None:
    root = Path(root)
    targets = sorted(list((root / "src").rglob("*.js")) + list((root / "js").rglob("*.js")))
    total = changed = 0
    unknown = []
    for path in targets:
        text = path.read_text(encoding="utf-8", errors="surrogateescape")
        hits = [(m.start(), m.group(2)) for m in PATTERN.finditer(text) if CJK.search(m.group(2))]
        if not hits:
            continue
        new = text
        for _, cat in hits:
            total += 1
            key = MAP.get(cat)
            if key is None:
                unknown.append((str(path.relative_to(root)), cat))
                continue
            new = PATTERN.sub(lambda m: m.group(1) + key + m.group(3) if m.group(2) == cat else m.group(0), new)
            changed += 1
        if apply and new != text:
            path.write_text(new, encoding="utf-8", errors="surrogateescape")
        print(f"{'写入' if apply and new != text else '发现'} {path.relative_to(root)}: {len(hits)} 处")
    print(f"\n共发现 {total} 处中文分类名；可映射 {changed} 处；未映射 {len(unknown)} 处")
    for rel, cat in unknown:
        print(f"  未映射: {rel} -> {cat}")
    if not apply:
        print("\n（dry-run，没有写文件；确认无误后加 --apply）")


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if a != "--apply"]
    main(Path(args[0]) if args else Path("."), "--apply" in sys.argv)
