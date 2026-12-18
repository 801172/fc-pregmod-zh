App.Events.recBlindHomeless = class recBlindHomeless extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100,
			() => V.seePreg !== 0,
		];
	}

	get eventName() {
		return "Homeless Blind";
	}

	execute(node) {
		const slave = makeSlave();
		const {
			He,
			he, his, him, himself, girl, woman
		} = getPronouns(slave);
		const title = (V.PC.title !== 0) ? `Sir` : `Ma'am`;
		let r = [];

		r.push(`A young`);
		if (slave.physicalAge < 13) {
			r.push(girl);
		} else if (slave.physicalAge < 18) {
			r.push(`teen`);
		} else {
			r.push(woman);
		}
		r.push(
			`挣扎着走进你的顶层公寓接受采访。你接受了${his}见你的请求，因为${he}采取了一个不寻常的举动：承诺如果你承认${him}，就把${himself}卖给你。当${he}进来时，这种奇怪行为的原因就清楚了。${He}小心翼翼地摸索着${his}的路，朝你的桌子走去，在找到桌子后挺直身子，让你好好打量${his}的身体。${He}衣衫褴褛，瘦得危险，只有${his}腹部明显圆鼓鼓的。${He}颤颤巍巍地陈述${his}的理由。`,
			Spoken(slave, `“${title}，我走投无路了。我的房子被收回，我被迫流落街头。而街头可不是一个失明的${girl}该待的地方。他——他们”`),
			`${he}把手放在${his}的肚子上，`,
			Spoken(slave, `"利用了我的无助。几个月来，他们想什么时候操我就什么时候操我，作为回报，他们几乎不给我食物，还给了我这个孩子！"`),
			`${He}生气地跺了跺${his}脚，然后继续说道，`,
			Spoken(slave, `"可我想，你总该比那种生活好得多——在街头慢慢等死。"`),
			`${He}眼泪汪汪，等待着你的回应。`
		);

		App.Events.addParagraph(node, r);

		const contractCost = 1000;
		const cost = slaveCost(slave) - contractCost;
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`Enslave ${him}`, enslave));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金`));
		}
		responses.push(new App.Events.Result(`Sell ${him} immediately`, sell, `这将带来${cashFormat(cost)}`));

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		App.Events.addResponses(node, responses);

		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`${He}配合着，生物识别扫描仪一丝不苟地记录下${his}每一个细节，这些细节不属于一个人，而属于一件人类财产。${He}自愿地将${his}的生物特征签名作为${his}自愿奴役的证明。这个过程以一种明显的平淡结束：${he}现在成了你的奴隶之一。${He}给你一个微笑，知道${he}很快就会有饱饭吃。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");

			r.push(`${He}配合着，生物识别扫描仪一丝不苟地记录下${his}每一个细节，这些细节不属于一个人，而属于一件人类财产。${He}自愿地将${his}的生物特征签名作为${his}自愿奴役的证明。然而，当买家的代理人到来将${him}带走时，${he}却变得不安起来。`);
			r.push(Spoken(slave, `"他们会有食物吗？"`));
			r.push(`${he} asks plaintively. You tell ${him} yes, all ${he} can hold, ${he}'已经被一个奴隶奶场买下。 ${He}'会被养肥并被迫怀孕 ${his} pregnancy to term, since it'll enhance ${his} milk production; 而在那之后的几周内, ${he}'ll be impregnated again. And again. But ${he} 将不会流落街头了。`);

			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const pram = new GenerateNewSlavePram();
			pram.maxAge = 22;
			pram.ageOverridesPedoMode = 1;
			pram.disableDisability = 1;
			pram.race = "nonslave";
			if (V.pedoMode === 1) {
				pram.minAge = V.fertilityAge;
			} else {
				pram.minAge = 18;
			}
			const slave = GenerateNewSlave("XX", pram);
			slave.origin = "$He 将 $himself 作为奴隶献出，以逃避盲眼的 $girl 在街头面临的恐怖。";
			slave.devotion = random(20, 30);
			slave.trust = random(0, 15);
			if (slave.behavioralFlaw === "anorexic") {
				slave.behavioralFlaw = "none";
			}
			slave.boobs = 300;
			slave.butt++;
			slave.vagina = 2;
			slave.anus = 1;
			slave.skill.anal = 0;
			slave.preg = 20;
			slave.pregType = 1;
			slave.pregWeek = slave.preg;
			SetBellySize(slave);
			discoverPregnancy(slave, true);
			eyeSurgery(slave, "both", "blind");
			slave.weight = -100;
			slave.fetish = "none";
			slave.fetishKnown = 0;
			setHealth(slave, jsRandom(-60, -20), undefined, undefined, undefined, 60);
			return slave;
		}
	}
};
