App.Events.recShemalePC = class recShemalePC extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.PC.dick !== 0,
			() => V.PC.boobs >= 300,
			() => ((V.rep/250) > random(1, 100)) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	get eventName() {
		return "Shemale PC";
	}

	get weight() { return 2; }

	execute(node) {
		const slave = makeSlave();
		const {He, he, his, him, himself, girl} = getPronouns(slave);
		const {himselfA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		let r = [];
		r.push(`${capFirstChar(V.assistant.name)}提醒你，一名恳求者来到了顶层公寓门口。源源不断的满怀希望者出现在你的门前，而${V.assistant.name}通过筛选他们，使${himselfA}变得无比宝贵。少数总是会被接纳的申请者类别之一，是出于某种原因愿意被奴役的人；这正是这样一位${girl}。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(Spoken(slave, `"Hi",`));
		r.push(`${he} says hesitantly. ${He}'s a pretty convincing girl; ${his} voice is the only giveaway. You tell ${him} that if ${he} 希望被考虑奴役，你需要检查 ${him} naked. To ${his} credit, ${he} 顺从地迅速脱光衣服，露出一具明显接受过大量激素治疗的身体。 ${He}'并不不健康，也不算太差，于是你要求 ${him} why ${he}'s here.`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(Spoken(slave, `“我赚的钱不太多，”`));
		r.push(`${he} 说道，而你设法没有因这荒诞之处笑出声。`);
		r.push(Spoken(slave, `"我真的想成为一个更漂亮的女孩。我——我还不太适应。但现代的手术和药物都很昂贵。我负担不起，除非我决定当妓女，否则在变老之前我都无法负担。所以我决定，如果我要这么做，那还不如在这里为你做，为你服务。你,"`));
		r.push(`${he} blushes,`);
		r.push(Spoken(slave, `"你很漂亮。我也想长得像你。"`));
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
			r.push(`你让 ${him} 走完了奴役程序。${He} 几乎有些兴奋。尽管 ${he} 知道 ${he} 已经签字把 ${himself} 交给性奴生活，但对变得更有女性气质的期待，显然对 ${him} 来说比任何恐惧都更重要。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`你让 ${him} 走完了奴役程序。直到 ${his} 的买主的代理人出现，要把 ${him} 带走时，${He} 才意识到真实情况。${He} 带着一丝微弱的希望看着你。`);
			r.push(Spoken(slave, `“你觉得他们会出钱给我做手术和买药吗？”`));
			r.push(`${he} 哀怨地问。你看出他们很可能会；${he} 已被卖给一家精品训练商，专门培养高档的阉割陪侍。${He} 听到阉割一事有些畏缩，但还是挺直 ${his} 肩膀，心甘情愿地跟着代理人走了。`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XY", {
				minAge: 13, maxAge: 20, disableDisability: 1, race: "nonslave"
			});
			generateSalonModifications(slave);
			slave.origin = "$He请求被奴役，因为$he觉得你是$his变得更漂亮的唯一希望。";
			slave.devotion = random(10, 15);
			slave.trust = random(-15, -10);
			setHealth(slave, jsRandom(0, 20), undefined, undefined, 0, 0);
			slave.voice = 1;
			slave.dick = random(1, 2);
			slave.balls = random(1, 2);
			slave.scrotum = slave.balls;
			slave.anus = 1;
			slave.attrXX = Math.max(slave.attrXX, 70);
			slave.attrXY = Math.max(slave.attrXY, 70);
			slave.skill.anal = 15;
			slave.skill.oral = 15;
			slave.boobs += 400;
			slave.boobsImplant = 400;
			slave.boobsImplantType = "normal";
			slave.butt++;
			slave.buttImplant = 1;
			slave.buttImplantType = "normal";
			slave.lips += 10;
			slave.lipsImplant = 10;
			slave.face = Math.clamp(slave.face + 20, -100, 100);
			slave.faceImplant = 15;
			slave.piercing.ear.weight = either(0, 1);
			slave.piercing.navel.weight = either(0, 1);
			slave.piercing.nose.weight = either(0, 1);
			slave.piercing.eyebrow.weight = either(0, 1);
			slave.piercing.lips.weight = either(0, 1);
			slave.piercing.genitals.weight = either(0, 1);
			slave.piercing.nipple.weight = either(0, 1);
			slave.stampTat = either("advertisements", "degradation", "flowers", "rude words", "tribal patterns", 0, 0);
			slave.anusTat = either("bleached");
			slave.pubicHStyle = "waxed";
			return slave;
		}
	}
};
