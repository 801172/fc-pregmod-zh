App.Events.PRivalryPeacekeepers = (function() {
	return execute;

	function execute() {
		const node = new DocumentFragment();
		App.Events.addParagraph(node, [`现在正是繁忙时期，${V.assistant.name} 的通话优先级功能非常宝贵。你没有时间应付所有人。不过，${V.peacekeepers.generalName} 将军在名单上排名相当靠前。“${PlayerName()}，感谢你抽出时间与我交谈，”他向你致意，“我知道你现在事务繁忙，所以我就长话短说。我的情报部门在我控制的区域内发现了一个奴隶贸易团伙，由你的竞争对手运营。”他向画面外的某人示意，一份有限的情报概览被发送给 ${V.assistant.name}。将军提供的信息刚好足够你核实该行动的所有权。它确实属于敌人。`]);

		App.Events.addParagraph(node, [`“我相信你知道，我在这里正处理一个棘手的局面。”他的目光带着审视；他不是在施舍，而是在考虑如何最好地利用自己拥有的资源。“如果我有无限的人手，我今天下午就能把这些人清理干净。但我没有。就目前情况而言，这甚至进不了我优先事项清单的前一百项。那得好几年。不过。”`]);

		App.Events.addParagraph(node, [`他凑近了些。“不过，我认为可能用不了多久，我们就必须重新评估我们的处境。”他转动摄像头，让它扫过所在办公室的窗户。外面，可以看到他的远征部队的男男女女分散在基地各处，处理构成日常军事苦工的无数任务。他们状态良好，但并非所有装备都如此：装备保养得当，却有磨损。他们看起来敏锐，却又松散，仿佛也在默默重新评估着什么。他把摄像头留在原处，让你仔细审视这一幕，你不禁想，将军到底在做什么盘算，竟然允许你看到这些。`]);

		App.Events.addParagraph(node, [`“我愿意认为自己欠你一个人情，”他最后说道。“如果你愿意，我可以把你对手的奴隶生意直接提到我优先事项清单的最顶端。我相信以你们自由城市的方式，迟早会把他们清理掉。或者，你说句话，他们今晚就会消失。”`]);

		App.Events.addResponses(node, [
			new App.Events.Result(`Say the word`, yes),
			new App.Events.Result(`拒绝`, no),
		]);
		return node;

		function yes() {
			V.eventResults.peacekeeperHelp = 1;
			V.peacekeepers.attitude = 5;
			V.rival.power += 10;
			return `你感谢他的提议，并同意了。他点点头，结束了通话，并提到他现在有一项时间紧迫的行动要处理。你没有付钱给他，也没有给他任何有价值的东西，但如果以为今晚在你推翻对手的持续斗争中取得的进展是免费的，那就太天真了。将军现在认为，你在他身上积累的影响力已经全部或几乎全部兑现。尽管如此，他对与自由城市做生意的抵触似乎明显减弱了。`;
		}

		function no() {
			V.eventResults.peacekeeperHelp = -1;
			return `你礼貌地拒绝了。他说他理解，而且看起来他明白的比说出来的更多；你参与此事是为了自己取胜，而他似乎是那种更喜欢亲手赢得胜利的人。你会像处理对手其余资产一样处理那桩奴隶生意：用钱。而将军仍会继续把你视为潜在盟友。`;
		}
	}
})();
