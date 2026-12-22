App.Events.recFSDegradationistTwo = class recFSDegradationistTwo extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSDegradationist > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave("XX", {
			minAge: 32, maxAge: 42, ageOverridesPedoMode: 1, disableDisability: 1
		});
		slave.origin = "$He被一个匿名的奴隶驯化组织卖给了你。";
		generateSalonModifications(slave);
		slave.boobsImplant += random(3, 6)*200;
		slave.boobs += slave.boobsImplant;
		slave.boobsImplantType = "normal";
		slave.areolae = 1;
		slave.butt++;
		slave.buttImplant++;
		slave.buttImplantType = "normal";
		slave.lips += 10;
		slave.lipsImplant += 10;
		slave.face = Math.clamp(slave.face+20, -100, 100);
		slave.devotion = random(-75, -55);
		slave.trust = random(-65, -45);
		setHealth(slave, jsRandom(-40, 20), normalRandInt(10, 3), normalRandInt(10, 3), undefined, jsRandom(30, 80));
		slave.anus = 2;
		slave.vagina = 2;
		slave.weight = 0;
		slave.piercing.genitals.weight = 1;
		slave.piercing.tongue.weight = 1;
		slave.piercing.nipple.weight = 1;
		slave.piercing.nose.weight = 1;
		slave.piercing.ear.weight = 1;
		slave.pubicHStyle = "waxed";
		slave.behavioralFlaw = either("arrogant", "bitchy");

		const {
			He,
			his, he, him, woman
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = 2000;
		const cost = slaveCost(slave) - contractCost;

		r.push(`${capFirstChar(V.assistant.name)}通常不允许匿名信息传到你这里。如果有人想和你说话，他们必须用真名，露出真面目，亲自来找你。不过，${HeA}会破例转达一条信息——有人愿意将一名奴隶送给你，条件是你要支付奴役的全部费用，除此之外，别无其他。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`屏幕上没有面孔，取而代之的是一页以文字为主、仅有寥寥几张图片的朴素页面，详细列出了若干待售的潜在奴隶，不过大多数货品看起来损伤过重，不值得购买。然而，其中一个奴隶引起了你的注意——一位年长的${woman}，满身鞭痕、淤青和印记，却没有${his}同类那种死气沉沉的眼神。文件声称${he}被他们持有的时间比任何其他奴隶都长，但事实证明${he}对他们的驯服手段十分抗拒。`);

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
			r.push(`当${he}作为匿名奴隶交易的一部分抵达时——这种交易构成了拱顶城之间贸易的相当大一部分——${he}显然已经花了一些时间思考${his}的处境。${he}一看到你，${he}便深深凝视着你的眼睛，直接对你说道，`);
			r.push(Spoken(slave, `"那些混蛋向我扔了一切他们能扔的东西；你无法打败我。没人能。"`));
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			const frag = new DocumentFragment();
			r = [];
			cashX(cost, "slaveTransfer");
			r.push(`当${he}作为匿名奴隶交易的一部分抵达时——这种交易构成了拱顶城之间贸易的相当大一部分——${he}显然已经花了一些时间思考${his}的处境。${he}一看到你，${he}便深深凝视着你的眼睛，直接对你说道，`);
			r.push(Spoken(slave, `"那些混蛋向我扔了一切他们能扔的东西，你无法打败我。没人能。"`));
			r.push(`${He}被套上了袋子，罩住${his}的头，这是由在此期间赶到的买家代理人安排的。代理人显然觉得${he}会是个值得迅速制服的麻烦人物，而事实证明的确如此。不过，${He}被电击后瘫软了下来。`);
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
