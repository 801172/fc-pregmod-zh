App.Events.recFSPhysicalIdealistTwo = class recFSPhysicalIdealistTwo extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		return V.arcologies[0].FSPhysicalIdealist > random(1, 100) ? 1 : 0;
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {maxAge: 42, disableDisability: 1});
		generateSalonModifications(slave);
		slave.origin = "$He在$he认定你的生态建筑是$him获取类固醇的最佳去处后自愿成为奴隶；$he曾允许这些类固醇定义$his的人生。";
		setHealth(slave, jsRandom(20, 40), undefined, undefined, 0, 20);
		slave.muscles = 100;
		slave.addict = 1;
		slave.devotion = random(0, 15);
		slave.trust = random(0, 15);

		const {
			He,
			his, he, him, himself, woman
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const {title: Master} = getEnunciation(slave);
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`而这一份确实罕见。这是一份私人档案，你忍住冲动，没有去检查${V.assistant.name}是不是出了故障、把求职申请归错了档。档案中描绘的肌肉发达的${woman}附上了一份简历，列出了${his}的各项体能成就，还精心挑选了一组照片：${him}穿着暴露健身服的撩人照片，以及${him}全裸对镜展示肌肉和摆姿势的照片。出于好奇，你拨打了视频电话，立刻得到了接听。看来${he}认定，奴隶生活是获取${he}继续大幅增肌所需药物和类固醇的最简单途径。不过，${He}已经策划了好几周，似乎还利用这段时间找到了一位看重追求体格理想的生态建筑所有者，然后尽可能让${himself}显得有吸引力，希望你会收下${him}。`);

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const choices = [];

		if (V.cash >= contractCost) {
			choices.push(new App.Events.Result(`奴役 ${him}`, enslave, `这将花费${cashFormat(contractCost)}`));
			choices.push(new App.Events.Result(`立即卖掉${him}`, sell, `这将带来${cashFormat(cost)}`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金。`));
		}
		App.Events.addResponses(node, choices);

		function enslave() {
			const frag = new DocumentFragment();
			r = [];
			r.push(`当${he}到达时，你再次印象深刻。${He}本人比在${his}照片里还要健壮。`);
			r.push(Spoken(slave, `"${Master},"`));
			r.push(`${he} growls,`);
			r.push(Spoken(slave, `“来这里之前，我已经竭尽全力让自己成为最魁梧、最强壮的奴隶了。可以给您展示一下吗？”`));
			r.push(`你十分好奇，点了点头。${He}俯身将一只手掌放在地上。`);
			r.push(Spoken(slave, `“嗯，${Master}，我有一个月时间。所以我尽力把身材练好了。”`));
			r.push(`${He}突然翻转，像是要开始侧手翻，却停在半空中，仅用一只撑在地板上的手就把${his}整个肌肉身躯悬离地面。${He}缓缓转身，露出夹在${his}臀瓣之间的一只大得惊人的肛塞底部。${He}知道${his}观众在看。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			const frag = new DocumentFragment();
			r = [];
			cashX(cost, "slaveTransfer");
			r.push(`当${he}到达时，你再次印象深刻。${He}本人比在${his}照片里还要健壮。`);
			r.push(Spoken(slave, `"${Master},"`));
			r.push(`${he} growls,`);
			r.push(Spoken(slave, `“来这里之前，我已经竭尽全力让自己成为最魁梧、最强壮的奴隶了。可以给您展示一下吗？”`));
			r.push(`尽管颇为好奇，采购代理的到来还是打断了任何做戏。尽管起初困惑，但${his}新主人承诺的类固醇和其他药物让${him}乖乖跟着代理离开了你的顶层公寓。`);
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
