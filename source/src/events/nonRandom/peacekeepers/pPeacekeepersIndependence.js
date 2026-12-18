App.Events.PPeacekeepersIndependence = class PPeacekeepersIndependence extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => App.Events.effectiveWeek() > 75,
			() => V.peacekeepers.state === 2 && V.peacekeepers.strength < 50,
			() => V.rival.state <= 1 || V.rival.state > 2,
		];
	}

	execute(node) {
		let r = [];

		V.nextButton = "Continue";
		V.peacekeepers.state = 3;
		V.peacekeepers.strength = -10;


		r.push(`${V.peacekeepers.generalName}将军再次联系你，看起来比以往更加疲惫、饱受打击。不过，他眼中闪着一种奇异的光芒，仿佛已决心押下一场大赌注。而他一开口，事实证明他确实如此。“${PlayerName()}，”他说，`);
		if (V.peacekeepers.attitude > 10) {
			r.push(`"你过去一直支持我在这里的维和任务。`);
		} else {
			r.push(`"我理解你对我在这里的维和任务态度一定很复杂。`);
		}
		r.push(`“但这一切即将改变。”他挺直身子，重新摆出军人姿态。“我在这里的男女部下的支持——资金、补给、一切——都将结束，即刻生效。事实上，就是现在。我不确定该如何把所有人送回家。”他透过视频画面看着你。`);

		App.Events.addParagraph(node, r);
		App.Events.addParagraph(node, [`"如果我们回家的话。"`]);
		App.Events.addParagraph(node, [`“世界变了，”他继续说道，“或者说，它也许回到了过去的样子。我的人回到家乡后，除了退伍和失业，什么也得不到。如果算走运的话。要求善良的男人和女人——善良且全副武装的男人和女人——去做那种事，实在太过分了。更何况我们在这里已经控制了一个曾经是国家的地区。”他朝四周比划，大概是在指你看不见的地图。“我们在这里已经是政府了。这是一个饱受摧残、战火纷飞的国家，但它终究是个国家。如果我开始在这里征税，就能让我的人有饭吃，有衣穿，并享有某种他们应得的地位。”而且，他无需补充的是，${V.peacekeepers.generalName}将军将会成为一个强大的军阀。`]);
		App.Events.addParagraph(node, [`“但是，”他说，“但是。这会很困难。我不能确定我会成功。至于我，我愿意冒这个险，哪怕下地狱，只为有机会告诉国内那些政客，他们的命令可以拿去干什么。但我还有我的男人和女人们。他们会照我说的做，但如果没有一个稳妥可靠的机会，我不会要求他们去做。”他眯起眼睛。“我需要资金，而且现在就要。我无法立刻提供任何回报。但我会偿还我的债务。而且我们将成为外部威胁与自由城之间的缓冲。最后，你的人民对该地区旧世界势力的任何怨恨，都会在一夜之间烟消云散。”`]);

		const smallAid = 100000;
		const generousAid = 250000;
		const choices = [];
		if (V.cash >= smallAid) {
			choices.push(new App.Events.Result(`Provide immediate assistance`, assistance, `这将花费 ${cashFormat(smallAid)}`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏¤，无法做出任何有意义的贡献。`));
		}
		if (V.cash >= generousAid) {
			choices.push(new App.Events.Result(`Deliver generous aid`, generous, `这将花费 ${cashFormat(generousAid)}`));
		}
		choices.push(new App.Events.Result(`拒绝支持他`, decline));

		App.Events.addResponses(node, choices);

		function assistance() {
			const frag = new DocumentFragment();
			cashX(-smallAid, "peacekeepers");
			V.peacekeepers.strength = 50;
			V.peacekeepers.attitude += 5;
			V.peacekeepers.undermining = 0;
			V.fcnn.push("……问道：会有多少人效仿维和部队在……开创的先例……");
			App.Events.addParagraph(frag, [`你立即给${V.peacekeepers.generalName}将军电汇${cashFormat(smallAid)}，按自由城市的标准不算一笔巨款，但可能足以扭转局势，帮助他实现在部队从旧世界维和转向专制国家建设过程中保持队伍完整的计划。很快，他就能通过武装勒索来供养他的男女部下——这是税收的原始形式，也可以说是唯一的形式。`]);
			App.Events.addParagraph(frag, [`“多谢你，”他正式地说道。“我们很快就会控制这里。我们将拥有几乎无限供应的东西，就是人。我认为不太会有人注意到几个干杂役的奴隶被转移到自由城。我敢肯定已经有常规贸易存在；我们只是往里面添几个不受欢迎的人罢了。”他挂断电话，神情坚定。尽管他信心十足，但摆在他面前的工作可不轻松。`]);
			return frag;
		}

		function generous() {
			const frag = new DocumentFragment();
			cashX(-generousAid, "peacekeepers");
			V.peacekeepers.strength = 50;
			V.peacekeepers.attitude += 25;
			V.peacekeepers.undermining = 0;
			V.fcnn.push("……问道：会有多少人效仿维和部队在……开创的先例……");
			App.Events.addParagraph(frag, [`你立即给${V.peacekeepers.generalName} ${cashFormat(generousAid)}将军电汇一笔款项，足以让他的部队在从旧世界维和行动向专制国家建设过渡的关键时期保持团结。很快，他就能通过武装勒索养活手下的男女军人——这是最原始的征税形式，也可以说是唯一真正的征税形式。`]);
			App.Events.addParagraph(frag, [`“您真是太大方了，”他说道，语气中带着一丝如释重负。“事情会比我想象的顺利得多。而且我看得出，我们在这里立足后会有朋友和盟友。我们在这儿有不少碍眼的人要清理，而这一带与自由城之间的粗活奴隶贸易似乎是达到这个目的的好办法。”他挂断电话，神情自信。`]);
			return frag;
		}

		function decline() {
			return `你告知${V.peacekeepers.generalName}将军你不会提供援助。他没有动摇，但看上去突然苍老了许多，仿佛决定性打击的前景曾给他继续坚持下去的力量。他平淡地表达了遗憾，然后结束了通话。`;
		}
	}
};
