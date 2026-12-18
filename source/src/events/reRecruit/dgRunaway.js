App.Events.recDgRunaway = class recDgRunaway extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 0,
			() => V.mercenaries >= 5
		];
	}

	get eventName() {
		return "Dickgirl Runaway";
	}

	execute(node) {
		const slave = makeSlave();
		const {
			He,
			he, his, him, girl
		} = getPronouns(slave);
		let r = [];

		r.push(`当你早上走进办公室时，一份关于你雇佣兵成功执行任务的报告正等着你。原来他们追踪了一支残暴的帮派，该帮派在自由城市附近骚扰旅行者，并在昨晚突袭了他们的藏身之处。在过程中所有罪犯都被杀死，避免了适当的惩罚或更……有创意的用途。从突袭的视频和这些男人战斗到最后一人的狂热表现来看，这似乎是不可避免的，因此你给他们的指挥官发了一条简短的批准信息。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`战斗平息后，他们在大院里发现了一个扶她，被粗暴地蹂躏过，似乎还是那里多场轮奸的中心。扫描${his}的生物识别数据后发现，${he}其实是一名大约两个月前逃跑的奴隶——结果被团伙抓住后，陷入了更糟的境地。无数根阴茎把${his}的屁股撑得松松垮垮，${he}被粗暴地阉割了，他们还用许多穿孔饰品装饰了${him}。当你通知主人她的财产已被找回时，这个女人看到自己的货物变成这样，心烦意乱，嘟囔着曾经相当值钱的${girl}现在几乎一文不值。看来她不愿意花时间和金钱去照料这名奴隶。女奴主叹了口气，掏出智能手机，开始在一个热门奴隶交易应用上发布出售信息。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `这个年轻的扶她已经遭受了不少玩弄和虐待，让${him}对接下来可能发生在${him}身上的事恐惧得要命。${He}已经部分认命，只把自己当成一个肉洞。你可以从主人那里便宜地买下${him}，只要${cashFormat(1000)}。`, "note"));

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
			r.push(`你敲了几下键盘，把款项汇给了奴隶${girl}的主人，然后让卫兵把${him}从车站医务室带到你的顶层公寓。${He}被带到你面前站着，恐惧地发抖，盯着${his}的脚。直到你强硬地下令，${he}才抬起头足够久，以便进行生物识别扫描并登记为你的财产。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`你敲了几下键盘，把款项汇给了奴隶${girl}的主人，然后让卫兵把${him}从车站医务室带到你的顶层公寓。${He}被带到你面前站着，恐惧地发抖，盯着${his}的脚。直到你强硬地下令，${he}才抬起头足够久，以便进行生物识别扫描并登记为你的财产。看到那伙人给${him}留下的精神状态，你皱起眉头；片刻后你的卫兵把${him}带走，运往你熟知的一位奴隶经纪人的办公室，你这才松了口气。好吧，现在${he}会是别人要处理的问题了。`);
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
			slave.skill.vaginal = 0;
			slave.skill.anal = 15;
			slave.skill.oral = 15;
			slave.skill.penetrative = 15;
			slave.skill.whoring = 0;
			slave.boobs = random(2, 6) * 100;
			slave.vagina = -1;
			slave.labia = 1;
			slave.ovaries = 0;
			slave.preg = 0;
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
