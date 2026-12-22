App.Events.recDesperateBirth = class recDesperateBirth extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100,
			() => V.seePreg !== 0,
			() => V.PC.skill.medicine >= 50
		];
	}

	get eventName() {
		return "绝望的诞生";
	}

	execute(node) {
		const slave = makeSlave();
		const {
			He,
			he, his, him, girl, woman,
		} = getPronouns(slave);
		let r = [];

		r.push(`当你视察完一排新的性用品商店，正返回顶层公寓时，你听到附近小巷里传来一声痛苦的呻吟。往里一看，你发现一名大腹便便的`);
		if (slave.visualAge > 17) {
			r.push(`${girl}`);
		} else if (slave.visualAge > 12) {
			r.push(`teenager`);
		} else {
			r.push(`little ${girl}`);
		}
		r.push(`坐着，双腿按 ${he} 所能张到的最大幅度分开，浸在一滩 ${his} 自己的体液中。你的医学训练立刻派上用场，你赶到正在分娩的 ${woman} 身边，却发现 ${he} 已经进入产程很久。从 ${his} 的疲惫以及逐渐干涸的羊水和血液来看，${he} 已经挣扎了相当长一段时间。原因显而易见，`);
		if (slave.visualAge <= 12) {
			r.push(`${his} 的身体还太年轻，无法生下 ${his} 的孩子，而它已经牢牢卡在 ${his} 的骨盆里。`);
		} else {
			r.push(`${his}的身体不适合分娩，那不幸的东西卡在了${his}的骨盆里。`);
		}
		r.push(`每一次用力，每一次绝望的收缩，一定都让……痛苦难忍 ${him}. Fortunately you know what to do, however, it will not come cheap. Hour after hour you work with the ${girl}, ${his} 欠你的债越积越多，直到你终于设法把那个新生儿从 ${his} battered body. ${He} smiles at ${his} baby before losing consciousness; ${he} is in really bad shape. Odds are ${his} 即使你叫人过来，孩子长大后也会成为孤儿 ${his} debt.`);

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const contractCost = 1000;
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`奴役 ${him}`, enslave));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金`));
		}
		App.Events.addResponses(node, responses);

		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`你迅速完成了法律手续和生物识别扫描，然后`);
			if (App.Entity.facilities.clinic.hasFreeSpace) {
				r.push(`匆忙把${him}送往${V.clinicName}，`);
				slave.assignment = "get treatment in the clinic";
			} else {
				r.push(`把 ${him} 放上床，`);
			}
			r.push(`希望 ${he} 能挺过去。`);
			newSlave(slave); // No intro for them
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const pram = new GenerateNewSlavePram();
			pram.minAge = V.fertilityAge;
			pram.maxAge = 22;
			pram.ageOverridesPedoMode = 1;
			pram.disableDisability = 1;
			pram.race = "nonslave";
			const slave = GenerateNewSlave("XX", pram);
			generateSalonModifications(slave);
			slave.origin = "你帮助$him顺利分娩，$him因此对你感激不尽。";
			slave.devotion = random(0, 20);
			slave.trust = random(0, 20);
			setHealth(slave, -90, undefined, undefined, undefined, 100);
			slave.weight = random(-100, -50);
			slave.hips = -1;
			slave.boobs += random(3, 6) * 100;
			slave.lactation = 1;
			slave.lactationDuration = 2;
			if (slave.actualAge < 13) {
				slave.career = App.Data.Careers.General.veryYoung.random();
			} else {
				slave.career = App.Data.Careers.General.uneducated.random();
			}
			slave.vagina = 3;
			slave.anus = 0;
			slave.accent = 0;
			slave.geneticQuirks.uterineHypersensitivity = 0;
			slave.preg = 0;
			slave.pregWeek = -4;
			slave.fertPeak = 2;
			slave.fertKnown = 1;
			slave.counter.births = 1;
			slave.counter.birthsTotal = 1;
			slave.bellySag = 5;
			slave.bellySagPreg = 5;
			slave.pubertyXX = 1;
			return slave;
		}
	}
};
