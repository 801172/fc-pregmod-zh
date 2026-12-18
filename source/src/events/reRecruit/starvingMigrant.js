App.Events.recStarvingMigrant = class recStarvingMigrant extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.week > 46,
			() => ((V.rep/100) > random(1, 100)) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	get eventName() {
		return "Starving Migrant";
	}

	execute(node) {
		const slave = makeSlave();
		const {He, he, his, him, girl} = getPronouns(slave);
		const title = (V.PC.title !== 0) ? `Sir` : `Ma'am`;
		let r = [];

		r.push(`你的办公桌将一条视频消息标记为有潜力。这通电话来自自由城外的公共信息亭，这通常表明电话另一端的人是一名流浪者或难民，并且已经决定选择奴役而非其他出路。情况看来正是如此；${girl}骨瘦如柴，身穿破烂的碎布衣，并痛苦地颤抖着，同时${he}`);
		if (!canTalk(slave)) {
			r.push(`以手势示意 ${his} 极度匮乏且愿意被奴役以摆脱困境，不过仅凭 ${his} 的外表就已经充分说明了 ${his} 的处境。`);
		} else {
			r.push(`explains ${his} situation.`);
			r.push(Spoken(slave, `“求你了，${title.toLowerCase()}，让我做你的奴隶吧。你让我做什么都行，我只需要食物……我拼尽了一切才来到这里。再这样过几天，我就会死的。”`));
		}
		r.push(`随着旧世界的崩塌，饥荒已变得司空见惯；你推测 ${he} 来自你的生态建筑附近一个最近遭灾的地区。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`你打量着这个潜在的奴隶。虽然骨瘦如柴、显然不健康，而且勉强能站稳，${he} 还是足够机灵，在 ${his} 的严峻境况下设法来到了你的生态建筑，而 ${his} 消瘦的脸庞会是`);
		if (slave.face > 80) {
			r.push(`drop-dead gorgeous`);
		} else if (slave.face > 50) {
			r.push(`beautiful`);
		} else {
			r.push(`rather pretty`);
		}
		r.push(`健康状况较好。康复${He}代价高昂，但可能成为宝贵资产。`);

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
			r.push(`你让人把 ${him} 放进生态建筑，并带到你的顶层公寓，${he} 疲惫地接受生物识别扫描，被登记为你的奴隶。${He} 明显松了一口气，因为 ${his} 突然幸存下来已成为现实，哪怕代价是 ${his} 的自由。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`你有 ${him} 被放进生态建筑，并被带到你的顶层公寓，然后 ${he} wearily submits to biometric scanning to be registered as your slave. When the purchasing agent arrives, you reassure ${him} that ${his} 买家是一位乐善好施的奴隶主，会好好照料 ${him}; 你忘了提他那臭名昭著的癖好：把瘦削的奴隶养胖。`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("");
			generateSalonModifications(slave);
			slave.origin = "$He为了免于饿死而乞求被奴役。";
			slave.career = "a refugee";
			slave.devotion = random(21, 40);
			slave.trust = random(-20, 20);
			setHealth(slave, random(-80, -40));
			slave.weight = -100;
			slave.muscles = random(-80, -40);
			slave.intelligence = random(0, 100);
			if (slave.behavioralFlaw === "anorexic") {
				slave.behavioralFlaw = "none";
			}
			slave.face = random(20, 100);
			slave.boobs = Math.min(slave.boobs, 300);
			slave.butt = Math.min(slave.butt, 2);
			slave.hStyle = "messy";
			slave.pubicHStyle = "bushy";
			slave.underArmHStyle = "bushy";
			return slave;
		}
	}
};
