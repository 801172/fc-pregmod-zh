App.Events.recWhoreRecruit = class recWhoreRecruit extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => !!S.HeadGirl,
			() => S.HeadGirl.devotion > 50,
			() => S.HeadGirl.skill.whoring >= 100,
		];
	}

	get eventName() {
		return "Whore Recruit";
	}

	execute(node) {
		const slave = makeSlave();
		const {
			He, His,
			he, his, him, himself, girl
		} = getPronouns(slave);
		const {say: say} = getEnunciation(slave);
		const {he2, him2} = getPronouns(S.HeadGirl || {pronoun: 1}).appendSuffix("2");
		const title = (V.PC.title !== 0) ? `Sir` : `Ma'am`;
		let r = [];
		r.push(`你的首席女奴悄悄给你发来消息，说${he2}可能为你找到了一个奴隶。${S.HeadGirl.slaveName}随即把一名正在接客的${girl}领进你的办公室。${He}看起来像典型的站街妓女，而且${he}最近显然过得很艰难。${He}无需催促便解释了${himself}，${he}说起来也毫不尴尬。`);
		App.Events.addParagraph(node, r);
		r = [];

		r.push(Spoken(slave, `“${title}，我叫${slave.slaveName}。我是个站街妓女。干这行的${girl}彼此都认识，所以我很了解${S.HeadGirl.slaveName}。我在街上过得很惨，昨晚一个嫖客把我狠狠揍了一顿。我身无分文，也受够了。自由根本不值几个钱。${S.HeadGirl.slaveName}喜欢你，${he2}看起来也过得不错。所以，我能当你的奴隶吗？${title.toLowerCase()}，选我准没错。只要你能让我保持健康、安全，我很乐意作为奴隶妓女为你干活，而且我床上功夫很好。”`));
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
			r.push(`你迅速而利落地办完了法律手续和生物特征扫描。${slave.slaveName}平静地配合着，${him}显得有些如释重负。${His}的命运如今已不在${his}手中，而你的印象是，${he}对此一点也不遗憾。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`当采购代理出现要把${him}带走时，${he}面露懊悔。`);
			r.push(Spoken(slave, `"上帝他妈的，"`));
			r.push(`${he} ${say}s，没有你预想的那么生气。`);
			r.push(Spoken(slave, `"我早该知道的。${S.HeadGirl.slaveName} 把我耍得团团转。好好对待 ${him2}，${he2} 很有本事。"`));
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const pram = new GenerateNewSlavePram();
			pram.disableDisability = 1;
			pram.race = "nonslave";
			if (V.minimumSlaveAge < 14 && V.pedoMode === 0) {
				pram.minAge = random(V.minimumSlaveAge, 14);
			}
			const slave = GenerateNewSlave("XX", pram);
			slave.origin = "$He 作为奴隶被 $himself 奉献给你，以逃避自由妓女艰难的生活。";
			slave.career = "a prostitute";
			slave.devotion = random(25, 45);
			slave.trust = random(25, 45);
			setHealth(slave, jsRandom(-40, -20), undefined, undefined, undefined, 40);
			slave.anus = 2;
			slave.vagina = 2;
			slave.skill.vaginal = 35;
			slave.skill.oral = 35;
			slave.skill.anal = 35;
			slave.skill.whoring = 35;
			slave.boobs += 600;
			slave.boobsImplant = 600;
			slave.boobsImplantType = "normal";
			slave.butt++;
			slave.buttImplant = 1;
			slave.buttImplantType = "normal";
			slave.lips += 10;
			slave.lipsImplant = 10;
			slave.piercing.lips.weight = 1;
			slave.piercing.tongue.weight = 1;
			slave.piercing.ear.weight = 1;
			slave.piercing.nose.weight = 1;
			slave.piercing.eyebrow.weight = 1;
			slave.piercing.navel.weight = 1;
			slave.piercing.nipple.weight = 1;
			slave.piercing.genitals.weight = 1;
			generateSalonModifications(slave);
			slave.hStyle = "strip";
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			slave.custom.tattoo = "$He在每只眼睛下方都纹了一滴眼泪。";
			return slave;
		}
	}
};
