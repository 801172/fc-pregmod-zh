App.Events.recHermRunaway = class recHermRunaway extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 0,
			() => V.mercenaries >= 5,
			() => V.seePreg !== 0
		];
	}

	get eventName() {
		return "Herm Runaway";
	}

	execute(node) {
		const slave = makeSlave();
		const {
			He,
			he, his, him, girl, woman,
		} = getPronouns(slave);
		let r = [];

		r.push(`当你早上走进办公室时，一份关于你雇佣兵成功执行任务的报告正等着你。原来他们追踪了一支残暴的帮派，该帮派在自由城市附近骚扰旅行者，并在昨晚突袭了他们的藏身之处。在过程中所有罪犯都被杀死，避免了适当的惩罚或更……有创意的用途。从突袭的视频和这些男人战斗到最后一人的狂热表现来看，这似乎是不可避免的，因此你给他们的指挥官发了一条简短的批准信息。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`战斗平息后，他们在基地内发现了一个被严重使用过的 ${woman}，似乎是那里许多帮派活动的中心。对 ${his} 的生物特征数据进行扫描后发现，${he} 其实是一名两个月前逃跑的奴隶——结果发现，被帮派抓住后，他陷入了更糟糕的处境。无数男人的阴茎已经将 ${his} 的阴道和肛门撑得非常宽，`);
		if (slave.pregKnown === 1) {
			r.push(`${he} 怀上了某个已死罪犯的骨肉，`);
		}
		r.push(`${he}已被粗暴地阉割，他们还在${him}上穿了许多环。当你通知主人她的财产已被找回时，这个女人对她货物的状态感到心烦意乱，嘟囔着一个曾经相当值钱的${girl}现在几乎一文不值。看来她不愿投入时间和金钱来照料这名奴隶。女奴隶主叹了口气，掏出智能手机，开始在一个人气奴隶交易应用上发布出售信息。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `这位年轻的扶她遭受过不少使用和虐待，使得 ${him} 对可能发生在……身上的事吓得要死 ${him} next. ${He} has partially resigned to be nothing but a fuckhole. You can get ${him} 从主人那里低价买到，价格只是 ${cashFormat(1000)}.`, "note"));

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
			r.push(`只需敲几下键盘，你就把款项转给了这名奴隶${girl}'的主人，然后让卫兵把 ${him} 从空间站医务室带到你的顶层公寓。 ${He} 被带到你面前站着，恐惧得发抖，看着 ${his} feet. Only after an insistent command does ${he} 抬起头足够久，以便被生物识别扫描并登记为你的财产。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`只需敲几下键盘，你就把款项转给了这名奴隶${girl}'的主人，然后让卫兵把 ${him} 从空间站医务室带到你的顶层公寓。 ${He} 被带到你面前站着，恐惧得发抖，看着 ${his} feet. Only after an insistent command does ${he} look up long enough to be biometrically scanned and registered as your property. Frowning at the emotional state the gang left ${him} ，当你的守卫将她带 ${him} away a moment later, to be transported to the office of a slave broker you know well. Oh well, now ${he}'……就成别人的麻烦了，得由他们来收拾。`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XY", {maxAge: 24});
			slave.origin = "$He是一名逃跑的奴隶，在您的生态建筑外被一伙帮派抓住。在$he被他们粗暴使用后，您廉价买下了$him。";
			slave.devotion = random(0, 25);
			slave.trust = -20;
			generateSalonModifications(slave);
			setHealth(slave, jsRandom(-50, -30), normalRandInt(10, 3), normalRandInt(10, 3), Math.max(normalRandInt(1, 0.5), 50));
			slave.face = random(0, 20);
			slave.skill.vaginal = 15;
			slave.skill.anal = 15;
			slave.skill.oral = 15;
			slave.skill.penetrative = 15;
			slave.skill.whoring = 0;
			slave.boobs = random(3, 7) * 100;
			slave.vagina = 3;
			slave.labia = 1;
			slave.ovaries = 1;
			slave.dick = random(1, 3);
			slave.balls = 0;
			slave.weight = random(-80, 20);
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			slave.anus = 3;
			slave.intelligence = random(-50, 50);
			slave.career = "a slave";
			slave.fetish = "submissive";
			slave.behavioralFlaw = "hates men";
			slave.behavioralQuirk = "insecure";
			slave.sexualFlaw = "apathetic";
			if (slave.physicalAge >= slave.pubertyAgeXX) {
				slave.pubertyXX = 1;
				slave.preg = 7;
				slave.pregType = 1;
				slave.pregWeek = slave.preg;
				SetBellySize(slave);
				discoverPregnancy(slave);
			}
			slave.piercing.lips.weight = 1;
			slave.piercing.tongue.weight = 1;
			slave.piercing.ear.weight = 1;
			slave.piercing.nose.weight = 2;
			slave.piercing.navel.weight = 1;
			slave.piercing.nipple.weight = 2;
			slave.piercing.genitals.weight = 2;
			slave.custom.tattoo = "$He在$his的脖子上纹了一个条形码。";
			slave.attrXY = 20;
			return slave;
		}
	}
};
