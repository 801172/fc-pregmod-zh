App.Events.PSnatchAndGrab = class PSnatchAndGrab extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.mercenaries > 0
		];
	}

	execute(node) {
		let r = [];
		V.nextButton = "Continue";
		V.eventResults.snatch = 0;

		App.Events.addParagraph(node, [`${capFirstChar(V.assistant.name)} 转达了你的佣兵首领的一条隐秘消息。`]);
		App.Events.addParagraph(node, [`“${properTitle()}，我刚通过一些老朋友得知了一个……商机。有个未注册的实验室在搞非法的基因治疗，据说他们正在偷偷转移设备和实验样本，准备撤离。至少有两个机构已经盯上了他们，我就是从那里听说的。我相信我跟我的人可以截下他们的运输车队，把那些实验材料和数据据为己有。但问题是，为了这事能成，我今天就得先付一大笔贿赂，而且金额不低。现在，我可以让你成为这个行动的平等合伙人，只要现在给我${cashFormat(10000)}现金。一份股份，大概就相当于一个实验室里的‘小白鼠’身上那点可怜的报酬。你，是想加入，还是退出？”`]);
		if (V.assistant.personality === 1) {
			const {
				HeA,
				heA, hisA, himselfA
			} = getPronouns(assistant.pronouns().main).appendSuffix("A");
			r.push(`${capFirstChar(V.assistant.name)}的${V.assistant.appearance}头像出现在你桌上，紧挨着那条消息。`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`“我投赞成票。虽然那个实验室造出来的东西绝不可能有我这么有趣，”${heA}傲慢地说，并卷起一缕触手般的头发。`);
					break;
				case "shemale":
					r.push(`"我投赞成票，" ${heA} 甜言蜜语地说。"无论他们在做什么，肯定都很有趣。我很想和有趣的东西发生关系。"`);
					break;
				case "amazon":
					r.push(`“我投赞成票！”${heA}喊道。“不管他们在做什么，他们的女孩大概都很值钱。而且抢来的东西比买来的更有趣。”`);
					break;
				case "businesswoman":
					r.push(`“我投赞成票，”${heA}说。“实验室在生产有价值的东西的可能性极大。潜在利润，”${heA}停下来给${himselfA}扇风，“非常令人兴奋。”`);
					break;
				case "fairy":
				case "pregnant fairy":
					r.push(`"我投赞成票，"${heA}说，"他们可能在做一些非常酷的事！"`);
					break;
				case "goddess":
					r.push(`“我投赞成票，”${heA}说，“不管那实验室里是什么，都值得得到一些充满爱意的关注，而且……多一些变化总是受欢迎的。”`);
					break;
				case "hypergoddess":
					r.push(`“我投赞成票，”${heA}说，“不管那实验室里是什么，都值得得到一些充满爱意的关注，而且……多一些变化总是受欢迎的。”`);
					break;
				case "loli":
					r.push(`"我投赞成票，" ${heA}说。"我想看看里面有什么！"`);
					break;
				case "preggololi":
					r.push(`"我投赞成票，" ${heA}说。"我想看看里面有什么！"`);
					break;
				case "schoolgirl":
					r.push(`"我投赞成票，"${heA} 说，"我就是想看看那个实验室在干什么。说不定很酷！"`);
					break;
				case "angel":
					r.push(`"我投赞成票，"${heA} 说，"不管那实验室里是什么，都值得在你的照料下过上更好的生活。"`);
					break;
				case "cherub":
					r.push(`"我投赞成票，"${heA}说，"我真的很好奇里面会有什么。"`);
					break;
				case "incubus":
					r.push(`“我投赞成票，”${heA}说，“我迫不及待想把我的鸡巴插进去！”`);
					break;
				case "succubus":
					r.push(`"我投反对票，"${heA}说，"你们全都是我的！"`);
					break;
				case "imp":
					r.push(`"我投赞成票，"${heA} 说，"我迫不及待想挑逗折磨里面的东西了！"`);
					break;
				case "witch":
					r.push(`"我投赞成票，" ${heA} 说。"这不可能比我的一些失误更糟。"`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`${HeA}没有发表评论，但一个露出大牙的咧嘴笑容蔓延到${hisA}整个头部，透露出${hisA}对此事的想法。`);
					break;
				default:
					r.push(`“我建议答应，”${heA}说。“即使这份奖品不合你个人口味，它也很可能相当值钱。卖掉它能让你赚不少。”`);
			}
			App.Events.addParagraph(node, r);
		}

		const choices = [
			new App.Events.Result(`出资支持抢掠行动`, bankroll),
			new App.Events.Result(`礼貌拒绝`, decline)
		];
		App.Events.addResponses(node, choices);

		function bankroll() {
			cashX(-10000, "slaveTransfer");
			V.eventResults.snatch = 1;
			App.Events.queueEvent(1, new App.Events.PSnatchAndGrabResult());
			return `你没有收到任何回应。然而二十分钟后，一架雇佣兵有时会租用的联络垂直起降飞机抵达，载上一队武装男女后离开。`;
		}

		function decline() {
			return `你完全没有收到任何回应。职业人士就是这样：提议从未提出，你也从未拒绝，而且不需要也不希望进一步讨论。`;
		}
	}
};
