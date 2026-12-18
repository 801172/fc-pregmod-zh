App.Events.recFSDegradationist = class recFSDegradationist extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		return V.arcologies[0].FSDegradationist > random(1, 100) ? 1 : 0;
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave("XX", {minAge: 11, maxAge: 42, disableDisability: 1});
		slave.origin = "$He被一个想让$him受苦的匿名者卖给了你。";
		generateSalonModifications(slave);
		slave.boobsImplant += random(4, 6)*200;
		slave.boobs += slave.boobsImplant;
		slave.boobsImplantType = "normal";
		if (slave.boobsImplant / slave.boobs >= 0.90) {
			slave.boobShape = "spherical";
			slave.nipples = "flat";
		} else {
			slave.boobShape = "normal";
			slave.nipples = "huge";
		}
		slave.nipples = "huge";
		slave.areolae = 1;
		slave.butt++;
		slave.buttImplant++;
		slave.buttImplantType = "normal";
		slave.lips += 10;
		slave.lipsImplant += 10;
		slave.face = Math.clamp(slave.face+20, -100, 100);
		slave.faceImplant += 40;
		slave.devotion = random(-45, -25);
		slave.trust = random(-45, -25);
		setHealth(slave, jsRandom(20, 40), undefined, undefined, 0, 40);
		slave.anus = 2;
		slave.vagina = 2;
		slave.weight = 0;
		slave.piercing.genitals.weight = 1;
		slave.piercing.tongue.weight = 1;
		slave.piercing.nipple.weight = 1;
		slave.piercing.nose.weight = 1;
		slave.piercing.ear.weight = 1;
		slave.skill.vaginal = random(50, 100);
		slave.skill.oral = random(50, 100);
		slave.skill.anal = random(50, 100);
		slave.skill.whoring = random(50, 100);
		slave.skill.entertainment = random(50, 100);
		slave.pubicHStyle = "waxed";
		slave.underArmHStyle = "waxed";
		slave.behavioralFlaw = either("anorexic", "arrogant", "bitchy");

		const {
			He,
			his, he, him
		} = getPronouns(slave);
		const {HeA, himA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		const {womanP} = getPronouns(V.PC).appendSuffix("P");
		const contractCost = 2000;
		const cost = slaveCost(slave) - contractCost;
		r.push(`${capFirstChar(V.assistant.name)}通常不允许匿名信息传到你这里。如果有人想和你说话，他们可以用自己的名义和真面目来见你。不过，${HeA}会破例转达一条向你提供奴隶的信息，只要你支付奴役费用，别无其他。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`面部和声音被一个低级的匿名化程序遮蔽，这种程序在网路较为阴暗的区域只需花费五分钟就能获得。${capFirstChar(V.assistant.name)}几乎可以瞬间破解它，但你暂时抑制了${himA}，以免惊动你的通信对象。你得到了被提议奴役对象的视频，以及一句简单的陈述："我讨厌这个该死的婊子，我想让${him}受苦。我自己做不到。你看起来像是一个合适的${womanP}来对付这个贱人。"`);

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const choices = [];

		if (V.cash >= contractCost) {
			choices.push(new App.Events.Result(`Enslave ${him}`, enslave, `这将花费${cashFormat(contractCost)}`));
			choices.push(new App.Events.Result(`Sell ${him} immediately`, sell, `这将带来${cashFormat(cost)}`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金。`));
		}
		App.Events.addResponses(node, choices);

		function enslave() {
			const frag = new DocumentFragment();
			r = [];
			r.push(`当${he}作为匿名奴隶转运的一部分到来时——这种转运构成了跨拱区贸易的很大一部分——${he}显然已经花了一些时间思考${his}的处境。${he}一看到你，${he}就脱口而出：“那个混蛋不管跟你说了什么，都不是真的。我会做你的小婊子、你的傻白甜玩物，你想要什么都可以。只要别——只要别他妈伤害我。”${He}挺起${his}的胸膛，明显是想用${his}的假胸勾引你。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `当${he}作为匿名奴隶转运的一部分到来时——这种转运构成了跨拱区贸易的很大一部分——${he}显然已经花了一些时间思考${his}的处境。${he}一看到你，${he}就脱口而出：“那个混蛋不管跟你说了什么，都不是真的。我会做你的小婊子、你的傻白甜玩物，你想要什么都可以。只要别——只要别他妈伤害我。”${He}挺起${his}的胸膛，明显是想用${his}的假胸勾引你，结果却被人在${his}头上套了个头罩，这要归功于期间赶到的买方代理人。代理人显然觉得${he}是个值得迅速制服的难缠角色，事实证明的确如此。不过，${He}被电击后瘫软了下来。`;
		}
	}
};
