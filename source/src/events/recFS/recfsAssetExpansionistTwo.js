App.Events.recFSAssetExpansionistTwo = class recFSAssetExpansionistTwo extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.seeDicks !== 100,
			() => V.arcologies[0].FSAssetExpansionist > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave("XX", {
			minAge: 28, maxAge: 44, ageOverridesPedoMode: 1, disableDisability: 1
		});
		generateSalonModifications(slave);
		slave.origin = "$He 将 $himself 献给你，以逃避在 $his 的祖国因年长未婚而遭受的奴役。";
		slave.weight = random(50, 150);
		if (slave.natural.boobs < 1200 && slave.geneticQuirks.macromastia !== 2 && slave.geneticQuirks.gigantomastia !== 2) {
			slave.natural.boobs = 50 * random(24, 60); // 1200-3000cc
		}
		if (slave.boobs < slave.natural.boobs) {
			slave.boobs = slave.natural.boobs + 50 * Math.ceil((slave.weight / 20) + random(0, 4)) // extra 150-600cc
		}
		slave.nipples = "inverted";
		slave.areolae = 3;
		slave.butt += random(2, 4);
		slave.lips = 35;
		slave.devotion = random(-15, 15);
		slave.trust = random(-15, 15);
		setHealth(slave, jsRandom(20, 40), undefined, undefined, 0, 0);
		slave.intelligence = random(0, 90);
		slave.pubicHStyle = "waxed";

		const {
			His, He,
			his, he, him, himself, woman
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`打电话的人在身体上非常不寻常，甚至看起来明显不自然。${He}有非常巨大的乳房，臀部与之相配，全身都显得柔软丰满；也许是你见过的最丰腴的母亲之一。${He}迅速向${himself}解释。`);
		r.push(Spoken(slave, `"${(V.PC.title !== 0) ? "Sir" : "Ma'am"}，我不是一个年轻的 ${woman}。我来自的地方，像我这样年纪大又未婚，意味着我很可能以某种方式被奴役。但我的胸部一直很大。好吧，其实全身都很大。我听说，作为毛绒奴隶的生活会更好。"`));
		r.push(`${He}探身凑近摄像头，露出一大片诱人的乳沟。`);
		r.push(Spoken(slave, `“我能当你毛绒绒的奴隶吗？”`));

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
			r.push(`当 ${he} arrives, it's clear ${he}'s nobody's fool. ${He} 没有任何个人物品，穿着便宜耐用的旅行衣物，因为 ${he} knows ${he}'会立刻把它们脱掉。 ${He} 不用吩咐就会做，只要奴役手续一办完。 ${His} 乳房顶端是巨大而浮肿的乳头; ${he} 注意到你在欣赏自己，露出一丝犹豫的微笑，轻轻摇摆着 ${his} 肩膀微微前后晃动，好让 ${his} flesh deliciously into motion.`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `当 ${he} arrives, it's clear ${he}'s nobody's fool. ${He} 没有任何个人物品，穿着便宜耐用的旅行衣物，因为 ${he} knows ${he}'会立刻把它们脱掉。 ${He} 不用吩咐就会做，只要奴役手续一办完。 ${His} 乳房顶端是巨大而浮肿的乳头; ${he} 注意到你在欣赏自己，露出一丝犹豫的微笑，轻轻摇摆着 ${his} 肩膀微微前后晃动，好让 ${his} flesh deliciously into motion. ${His} 当买家的代理人前来带走时，那份俏皮劲儿便消失了 ${him} away. ${He} 绝望地看着你，恳求知道是谁买下了 ${him}. 你告诉 ${him} 如实说是一位隔着一个生态建筑的富有市民买下的 ${him} as a house slave; 你忘了提及他喜欢大胸。`;
		}
	}
};
