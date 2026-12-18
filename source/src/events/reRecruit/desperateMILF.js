App.Events.recDesperateMILF = class recDesperateMILF extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100
		];
	}

	get eventName() {
		return "Desperate MILF";
	}

	execute(node) {
		const slave = makeSlave();
		const {
			He,
			he, his, him, girl, woman, loli
		} = getPronouns(slave);
		const title = (V.PC.title !== 0) ? `Sir` : `Ma'am`;
		let r = [];
		if (slave.physicalAge > 50) {
			r.push(`An old ${woman}`);
		} else if (slave.physicalAge > 30) {
			r.push(`一位中年人 ${woman}`);
		} else if (slave.physicalAge >= 18) {
			r.push(`A young ${woman}`);
		} else if (slave.physicalAge >= 13) {
			r.push(`A teenage ${girl}`);
		} else if (slave.physicalAge >= 7) {
			r.push(`一个 ${loli}`);
		} else {
			r.push(`一点点 ${girl}`);
		}
		r.push(`来到你的顶层公寓参加面试。${He} 显然身体不适。${he} 没有站在你书桌前，而是跪着，在 ${he} 说话时看着地板。`);

		r.push(Spoken(slave, `“${title}，我走投无路了。我来自由城市是为了过更好的生活，但……对我来说并不顺利。我付不起医疗费，而且我想我还太害怕，不敢去站街，虽然很快我就不得不去了。我听说你是个有名的奴隶主，而且你给奴隶提供良好的医疗……你能把我变成奴隶吗，${title.toLowerCase()}？我知道我仍然很漂亮，所以我会被当作性奴隶使用。”`));
		r.push(`${He}在${he}说话时默默哭泣，但${he}足够勇敢，能说完${his}那番简短的话。`);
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
			r.push(`${He} 配合着，生物识别扫描仪一丝不苟地记录下 ${his} 的每一处细节，将其归为一件人类财产，而非一个人。${He} 自愿留下 ${his} 的生物识别签名，以证明 ${his} 自愿为奴的真实性。整个过程以一种明显平淡的方式收场：${he} 现在是你的一名奴隶了。${He} 看起来几乎放松下来，仿佛 ${he} 如今已经平静了。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`${He} 配合着，生物识别扫描仪一丝不苟地记录下 ${his} 每一处细节都不属于一个人，而属于一件人类财产。 ${He} willingly places ${his} 生物特征签名，以证明……的真实性 ${his} voluntary enslavement. A purchasing agent appears to take ${him} away, which ${he} accepts resignedly, though ${he} does ask you who purchased ${him}. 你告诉 ${him} that ${his} ample breasts have gotten ${him} bought by a slave dairy; ${he} looks thoughtful.`);
			r.push(Spoken(slave, `“我会变成一头奶牛？”`));
			r.push(`${He}将${his}的躯干稍微转动，使${his}的乳房左右摇晃。`);
			r.push(Spoken(slave, `"嗯，这听起来<span style="italic">不太</span>糟。谢谢你。"`));
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const pram = new GenerateNewSlavePram();
			pram.minAge = V.fertilityAge + V.minimumSlaveAge;
			pram.ageOverridesPedoMode = 1;
			pram.disableDisability = 1;
			pram.race = "nonslave";
			pram.maxAge = Math.max(pram.minAge, V.retirementAge - 2);
			const slave = GenerateNewSlave("XX", pram);
			slave.origin = "$He将$himself卖为奴隶，以逃离街头生活。";
			slave.devotion = random(0, 15);
			slave.trust = random(0, 15);
			slave.boobs += 650;
			slave.butt++;
			slave.anus++;
			slave.face = 15;
			slave.fetish = "none";
			slave.fetishKnown = 0;
			setHealth(slave, jsRandom(-70, -60), normalRandInt(10, 3), normalRandInt(10, 3), Math.max(normalRandInt(1, 0.5), 0));
			return slave;
		}
	}
};
