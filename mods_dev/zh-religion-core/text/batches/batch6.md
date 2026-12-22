# 批次 6（130 条）—— 直接贴给本地模型

重点：婚礼三式 × 五种存在（R 结婚线）：simple 简约 / orgy 纵欲 / breed 受孕 × 人类·真天使·伪天使·原生恶魔·转化恶魔。id 里写着仪式与种族。真天使婚礼不许见血不许羞辱；伪天使是表演式圣洁底下的调教；恶魔婚礼是刻在皮肤上的契约；转化恶魔还记得原来的名字

指令：按 §1 主提示词写，只输出 JSONL。每条按自己的 level / tone / heavyTokens / lenMin / lenMax 写。
L2 必须真的写重口，L0 不许写血——降级或越级都会被 `tools/text_slot_check.py` 判不合格。
输出保存为 `batch6.jsonl` 放进 `text/inbox/`，然后：

```bash
python tools/text_slot_check.py
python tools/text_slot_merge.py --write --allow-partial
```

槽位清单见下方（每行一个 JSON，字段说明：level=0/1/2，heavyTokens=必须命中的重口词）：
