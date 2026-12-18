App.Events.recHeldPOW = class recHeldPOW extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100,
			() => V.PC.skill.hacking >= 50,
			() => (random(0, 100) < V.PC.skill.hacking) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	get eventName() {
		return "Held POW";
	}

	execute(node) {
		const slave = makeSlave();
		const {
			He, His,
			he, his, him,
		} = getPronouns(slave);
		let r = [];

		r.push(`当你翻查战俘营数据库以寻找任何有价值的东西时，你发现了一份关于`);
		if (slave.actualAge > 17) {
			r.push(`rather attractive`);
		} else if (slave.actualAge > 12) {
			r.push(`teenage`);
		} else {
			r.push(`child`);
		}
		r.push(`一名被 ${his} 国家遗弃已久的士兵。你伪造命令，将 ${him} 转运到一处新地点，而从那里获取 ${him} 对你来说易如反掌。`);

		App.Events.addParagraph(node, r);
		r = [];
		r.push(`当${his}不可避免地抵达你的顶层公寓时，你看到`);
		if (V.seeExtreme === 1) {
			r.push(`${his} 伤口留下的痕迹、${he} 为战争而经过大幅改造，以及 ${he} 尽管拥有 ${his} 强健的身体，却仍遭到反复强奸。`);
			slave.teeth = "pointy";
			slave.muscles = random(30, 70);
			slave.height = Height.random(slave, {skew: 3, spread: .2, limitMult: [1, 4]});
			slave.chem = 1000;
			slave.attrXX = 0;
			slave.attrXY = 0;
			configureLimbs(slave, "all", 6);
		} else {
			r.push(`${his}伤口的痕迹，那${he}被绑得太久，以至于${his}的身体萎缩了，而且那${he}曾被反复强奸过。`);
		}
		if (V.seePreg === 1) {
			slave.preg = 2;
			slave.pregType = 1;
			slave.pregWeek = 2;
			SetBellySize(slave);
		}
		r.push(`${His} 的反常行为表明，${his} 的求生意志几乎已被彻底掐灭。${He} 很可能撑不了多久了，不过如果你让 ${him} 逍遥法外，${he} 是否还能活下去也值得怀疑。`);

		App.Events.addParagraph(node, r);
		const contractCost = 5000;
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
			r.push(`你迅速而利落地办完法律手续和生物识别扫描；${his} 的战斗意志早已被摧毁。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`你迅速利落地办完法律手续和生物识别扫描; ${his} will to fight has long since broken. Although you do catch a faint glimmer of joy in ${his} eyes as you tell ${him} ${he}'已被一个臭名昭著的斗技场主人买下，很可能将在 ${his} life in combat.`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XX", {
				minAge: Math.max(V.fertilityAge, 8), maxAge: 22,
				ageOverridesPedoMode: 1, disableDisability: 1
			});
			configureLimbs(slave, "all", 2);
			slave.origin = "你帮助$him从战俘营中获释，此前$him被$his国抛弃，这让$him对你感激不尽。";
			slave.devotion = random(0, 20);
			slave.trust = random(0, 20);
			setHealth(slave, -50, normalRandInt(15, 4), normalRandInt(15, 4), Math.max(normalRandInt(1, 0.5), 0), jsRandom(30, 80));
			slave.muscles = random(-80, 0);
			slave.weight = random(-80, -60);
			slave.waist = random(-40, -20);
			slave.skill.combat = 70;
			slave.boobs = random(3, 6) * 100;
			slave.natural.boobs = slave.boobs * 2;
			slave.behavioralFlaw = "odd";
			slave.behavioralQuirk = "insecure";
			slave.sexualFlaw = "self hating";
			slave.sexualQuirk = "unflinching";
			slave.fetish = "masochist";
			slave.fetishStrength = 100;
			slave.fetishKnown = 0;
			slave.vaginaLube = 0;
			slave.collar = "shock punishment";
			slave.energy = 0;
			if (slave.actualAge < 13) {
				slave.career = "a child soldier";
			} else if (random(1, 100) > 50) {
				slave.career = "a mercenary";
			} else {
				slave.career = "a soldier";
			}
			slave.vagina = 3;
			slave.anus = 2;
			return slave;
		}
	}
};
