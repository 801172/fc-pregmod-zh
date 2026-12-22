App.Events.recFSGenderFundamentalistTwo = class recFSGenderFundamentalistTwo extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSGenderFundamentalist > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave("XX", {
			minAge: 32, maxAge: 43, ageOverridesPedoMode: 1, disableDisability: 1
		});
		slave.origin = "$He曾被强奸并怀孕，然后被当作处理一个不方便怀孕的母亲的方式卖给了你。";
		setHealth(slave, jsRandom(-20, 20), undefined, undefined, 0, 10);
		slave.devotion = random(-45, -25);
		slave.trust = random(-45, -25);
		slave.preg = random(20, 40);
		slave.pregType = 1;
		slave.pregWeek = slave.preg;
		SetBellySize(slave);
		discoverPregnancy(slave, true);
		slave.vagina = 1;
		slave.counter.birthsTotal = random(1, 3);

		const {
			He,
			he, his, him, woman
		} = getPronouns(slave);
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		r.push(`正在自由城市发生的性与道德革命已经传播回了旧世界，引发了不可避免的反应。因此，世界上仍有许多地方，女性亲属因强奸而怀孕是令人羞耻的，而对这种不幸情况的直接解决方案也被视为不可接受。你收到了来自这样一个地方的通信，来自一个保守的家族，他们的母亲就是这样被玷污的，她的身体被粗暴地侵犯，她的尊严被彻底摧毁，而这一切都让整个家族蒙羞。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`让 ${him} 悄悄地被塞进 ${V.arcologies[0].name} 里，会是解决此事最方便又体面的方式。你们社会对奴隶怀孕的尊重，给了他们一个看似合理的借口，让他们在面对那个婴儿时，能够心安理得地将责任推得一干二净。至于那位母亲，他们真正关心的是如何彻底摆脱 ${him} 的存在，哪怕这意味着要让她承受撕裂、流血与屈辱，也要将她彻底从视线中抹去。`);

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
			r.push(`当${he}到来时，${he}完全是一副心烦意乱、身怀六甲的成熟${woman}的模样。${He}显然对${his}传统主义家庭把${him}卖为奴隶心存怨恨，但${he}也显然对自由城市了解得够多，知道${he}很可能只是用一种边缘化换来了另一种。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `当${he}到来时，${he}完全是一副心烦意乱、身怀六甲的成熟${woman}的模样。${He}显然对${his}传统主义家庭把${him}卖为奴隶心存怨恨，但${he}也显然对自由城市了解得够多，知道${he}很可能只是用一种边缘化换来了另一种。一名买家代理人出现，把${him}带走，${he}低声问是谁买下了${him}。你告诉${him}，是个育种者，喜欢从成熟女人身上榨取几次怀孕。${He}大概能怀上几次，然后${he}就会被安排退休。`;
		}
	}
};
