# 批次 4（136 条）—— 直接贴给本地模型

重点：封圣五类必须写得彼此不同：真天使禁血、伪天使紫绸吸饱血、原生恶魔锁链与契约、转化恶魔还记得名字；自立路线写僭越与成神

指令：按 §1 主提示词写，只输出 JSONL。每条按自己的 level / tone / heavyTokens / lenMin / lenMax 写。
L2 必须真的写重口，L0 不许写血——降级或越级都会被 `tools/text_slot_check.py` 判不合格。
输出保存为 `batch4.jsonl` 放进 `text/inbox/`，然后：

```bash
python tools/text_slot_check.py
python tools/text_slot_merge.py --write --allow-partial
```

槽位清单见下方（每行一个 JSON，字段说明：level=0/1/2，heavyTokens=必须命中的重口词）：
