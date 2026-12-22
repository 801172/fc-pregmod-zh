App.Events.recFSRestart = class recFSRestart extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSRestart > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave("XX", {
			minAge: 10, maxAge: 18, disableDisability: 1, race: "nonslave"
		});
		slave.origin = "$He认为$he很重要；$he则不重要。";
		slave.career = "a student from a private school";
		slave.intelligence = random(16, 95);
		slave.intelligenceImplant = 30;
		setHealth(slave, jsRandom(20, 40), 0, 0, 0, 0);
		slave.devotion = random(-100, -90);
		slave.trust = random(-100, -90);
		slave.vagina = 0;
		slave.trueVirgin = 1;
		slave.preg = 0;
		slave.behavioralFlaw = "arrogant";

		const {
			He,
			his, he, him
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = 1000;
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息多到你的私人助理不得不以极其残酷和无情的方式进行筛选。${HeA}只让那些真正至关重要的信息通过。始终能突破层层过滤、抵达你手中的信息之一，是那些来自社会精英潜在申请者的消息。随着这个新世界逐渐成形，这些真正有资格成为社会精英的人，变得比以往任何时候都更加稀少而珍贵。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这一个最平常，是个成绩优异、想跻身上流社会的学生。前来接受${his}评估时，${he}开始喋喋不休地讲述${his}那些平平无奇的成绩和毫无意义的成就。你审阅关于${his}家世和人脉的资料，同时假装对${his}的絮叨感兴趣。看来${he}的价值远低于${he}认为${he}应有的价值。`);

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
			r.push(`你打断${his}的絮叨，直言不讳地告诉${him}，${he}对社会毫无用处。${He}受辱般后退一步，试图反驳。你再次打断${him}，告诉${him}，${he}作为你的私人玩物要有用得多。${He}又后退一步，随即被制服，拖往自动手术室。`);
			slave.preg = -2;
			slave.ovaries = 0;
			slave.balls = 0;
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `你打断${his}的絮叨，直言不讳地告诉${him}，${he}对社会毫无用处。${He}受辱般后退一步，试图反驳。你再次打断${him}，告诉${him}，社会精英中的另一人有意把${him}收作宠物。${He}又后退一步，随即被制服，拖往${his}的新主人那里。`;
		}
	}
};
