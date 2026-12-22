App.Events.recFSGenderFundamentalist = class recFSGenderFundamentalist extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		return V.arcologies[0].FSGenderFundamentalist > random(1, 100) ? 1 : 0;
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave("XX", {
			minAge: Math.min(16, V.fertilityAge), maxAge: 19, ageOverridesPedoMode: 1, disableDisability: 1
		});
		slave.origin = "$He 被卖给你，是为了处理掉一个意外怀孕的年轻 $woman.";
		slave.career = App.Data.Careers.General.young.random();
		generateSalonModifications(slave);
		setHealth(slave, jsRandom(-20, 20), undefined, undefined, 0, 10);
		slave.devotion = random(-45, -25);
		slave.trust = random(-45, -25);
		slave.preg = random(20, 40);
		slave.pregType = 1;
		slave.pregWeek = slave.preg;
		SetBellySize(slave);
		discoverPregnancy(slave, true);
		slave.vagina = 1;
		slave.trueVirgin = 1;
		const {
			He,
			he, his, him, daughter, girl
		} = getPronouns(slave);
		const contractCost = 1000;
		const cost = slaveCost(slave) - contractCost;
		r.push(`自由城正在发生的性与道德革命已蔓延回旧世界，并引发了不可避免的反作用。因此，世界上仍有许多地方，年轻女性亲属未婚先孕会令家庭在社会上蒙羞，而直接解决这一不幸状况的办法则不受欢迎。你收到来自这样一个地方的联系，来自一个传统主义家庭，其 ${daughter} 以这种方式让他们蒙羞，她的子宫里孕育着不属于任何合法婚姻的污秽生命，她的身体被肮脏的欲望玷污，她的名字成为家族耻辱的象征，她的存在让整个家族的尊严在血缘与道德的裂缝中崩塌。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`${him}悄无声息地消失在${V.arcologies[0].name}之中，将是一种方便又保全面子的解决方式。你们社会对奴隶怀孕的尊重，给了他们一个合理的途径来安抚自己对婴儿的良心。至于${girl}，让${him}离开才是他们关心的事。`);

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
			r.push(`${he}抵达时，${he}完全是一副迷失方向、身怀六甲的年轻流浪儿的模样。${He}显然对离开${his}那个传统主义家庭、前往更现代的社会抱有一些希望，但${he}同样清楚地听说了足够多关于自由城市的事，知道${he}很可能要通过多年的性劳役来偿还${his}在此的存在。当奴役程序终于允许${him}坐下时，${He}如释重负地叹了口气，终于能让${his}的脚歇一歇了。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `当${he}到来时，${he}完全是一副迷途又身怀六甲的年轻流浪女模样。${He}显然对离开${his}传统守旧的家、前往更现代的社会感到一丝希望，但${he}也显然对自由城市听得够多了，知道${he}很可能会通过多年的性劳役来换取${his}留在这里。一名买主的代理人出现，把${him}带走，${he}小声问是谁买下了${him}。你告诉${him}，是一个繁育者，更喜欢经证实有生育能力的货色。${He}大概能怀上20次左右，之后${he}就会被退役。`;
		}
	}
};
