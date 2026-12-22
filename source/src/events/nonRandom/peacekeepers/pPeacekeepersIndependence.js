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
		r.push(`“但这一切即将改变。”他挺直腰杆，军姿凛然，眼神中透出一股冷酷。“我在这里的男男女女，他们的支持——资金、补给、一切——现在，立刻，就结束了。我甚至不确定该如何把他们全都送回去。”他盯着视频画面中的你，目光仿佛要将你撕裂。`);

		App.Events.addParagraph(node, r);
		App.Events.addParagraph(node, [`"如果我们回家的话。"`]);
		App.Events.addParagraph(node, [`“世界变了，”他继续说道，“或者说，它也许回到了更原始、更肮脏的过去。我的人回到家乡后，除了被退伍、被丢弃在街头，什么也得不到。如果他们还算是幸运的，至少还能活下来。你凭什么要求那些善良、正直、有血有肉的男人和女人——那些手握武器、曾经誓死捍卫荣耀的男女——去干那些肮脏、卑贱、令人作呕的活儿？我们已经在这里控制了一块曾经属于国家的土地，就在这儿。”他张开双臂，仿佛要将整个世界都纳入掌中，也许他正在指着那些你无法看见的地图。“我们已经是这里的主宰，是这里的政府。这片土地满目疮痍，遍体鳞伤，但它是真实的，是存在的。如果我开始在这里征税，我就能让我的男人和女人吃饱饭，穿上干净的衣服，过上他们应得的生活——至少，是比现在这副烂摊子好点的生活。”他嘴角泛起一抹冷笑，仿佛已经预见了那个画面。“而且，他根本不需要再多说什么，”他低声喃喃，“将军 ${V.peacekeepers.generalName} 将会是这片土地上最强大的军阀，一个手握鲜血与权力的暴君。”`]);
		App.Events.addParagraph(node, [`“但是，”他说，“但是。这会很困难。我不能确定我会成功。至于我，我愿意冒这个险，哪怕下地狱，只为有机会告诉国内那些政客，他们的命令可以拿去干什么。但我还有我的男人和女人们。他们会照我说的做，但如果没有一个稳妥可靠的机会，我不会要求他们去做。”他眯起眼睛。“我需要资金，而且现在就要。我无法立刻提供任何回报。但我会偿还我的债务。而且我们将成为外部威胁与自由城之间的缓冲。最后，你的人民对该地区旧世界势力的任何怨恨，都会在一夜之间烟消云散。”`]);

		const smallAid = 100000;
		const generousAid = 250000;
		const choices = [];
		if (V.cash >= smallAid) {
			choices.push(new App.Events.Result(`提供即时援助`, assistance, `这将花费 ${cashFormat(smallAid)}`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏¤，无法做出任何有意义的贡献。`));
		}
		if (V.cash >= generousAid) {
			choices.push(new App.Events.Result(`提供慷慨援助`, generous, `这将花费 ${cashFormat(generousAid)}`));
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
			App.Events.addParagraph(frag, [`你立即给${V.peacekeepers.generalName}将军电汇${cashFormat(smallAid)}，按自由城市的標準來說並不算一筆巨款，但可能足夠影響他的計劃，讓他能夠在部隊從舊世界的維和任務過渡到專制國家建設的過程中，維持部隊的穩定。很快，他就能透過武裝勒索來供養他的男男女女——這不僅是稅收的原始形式，甚至可以說是唯一真正的稅收方式。他的士兵們將被迫交出他們的血汗錢，身體被綁縛、頭顱低垂，顫抖著交出每一筆金錢，而他則冷眼旁觀，享受著這一切的權力與控制。`]);
			App.Events.addParagraph(frag, [`“多谢你，”他正式地说道，声音里带着一丝阴冷的笑意。“我们很快就会控制这里。我们将拥有几乎无限供应的东西——就是人。我认为，没人会注意到几个干杂役的奴隶被悄悄转移到自由城。我敢肯定，已经有常规的奴隶贸易在进行；我们只是往那条黑道上再添几个不受欢迎的、肮脏的杂种罢了。”他挂断电话，眼神中透出冷酷的决意。尽管他表面上信心十足，但摆在面前的活儿可一点都不轻松——那些奴隶的血、汗和眼泪，都得由他亲手榨出来。`]);
			return frag;
		}

		function generous() {
			const frag = new DocumentFragment();
			cashX(-generousAid, "peacekeepers");
			V.peacekeepers.strength = 50;
			V.peacekeepers.attitude += 25;
			V.peacekeepers.undermining = 0;
			V.fcnn.push("……问道：会有多少人效仿维和部队在……开创的先例……");
			App.Events.addParagraph(frag, [`你立即给${V.peacekeepers.generalName} ${cashFormat(generousAid)}将军汇去一笔巨款，足以让他在部队从旧世界的维和任务过渡到专制国家建设的关键时期维持军队的稳定。很快，他就能依靠武装抢劫来养活手下那些男女士兵——这是最原始的税收方式，也许也是唯一真正有效的征税手段。`]);
			App.Events.addParagraph(frag, [`“您真是太大方了，”他说道，语气中带着一丝如释重负。“事情会比我想象的顺利得多。而且我看得出，我们在这里立足后会有朋友和盟友。我们在这儿有不少碍眼的人要清理，而这一带与自由城之间的粗活奴隶贸易似乎是达到这个目的的好办法。”他挂断电话，神情自信。`]);
			return frag;
		}

		function decline() {
			return `你告知${V.peacekeepers.generalName}将军你不会提供援助。他没有动摇，但脸上突然爬满了皱纹，仿佛刚才那股支撑他继续坚持下去的力气瞬间抽离了他的身体，让他看起来像个垂死的老人。他用干涩的声音低声表达着遗憾，声音里带着一丝绝望和愤怒，仿佛在诅咒你的决定，然后不耐烦地挂断了电话。`;
		}
	}
};
