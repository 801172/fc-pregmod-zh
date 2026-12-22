# 批次 3（136 条）—— 直接贴给本地模型

重点：献祭四档全 L2；fac.chapel 写出大理石与金箔的材质差异；captive/corrupt 写折翼与堕化

指令：按 §1 主提示词写，只输出 JSONL。每条按自己的 level / tone / heavyTokens / lenMin / lenMax 写。
L2 必须真的写重口，L0 不许写血——降级或越级都会被 `tools/text_slot_check.py` 判不合格。
输出保存为 `batch3.jsonl` 放进 `text/inbox/`，然后：

```bash
python tools/text_slot_check.py
python tools/text_slot_merge.py --write --allow-partial
```

槽位清单见下方（每行一个 JSON，字段说明：level=0/1/2，heavyTokens=必须命中的重口词）：
