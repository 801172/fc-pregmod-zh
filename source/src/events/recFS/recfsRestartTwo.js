App.Events.recFSRestartTwo = class recFSRestartTwo extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		return V.arcologies[0].FSRestart > random(1, 100) ? 1 : 0;
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {maxAge: 42, disableDisability: 1});
		slave.origin = "$He 觉得 $himself 很丑，希望远离你的基因库。";
		setHealth(slave, jsRandom(0, 60), undefined, undefined, 0, 0);
		slave.trust = random(25, 45);
		slave.devotion = random(25, 45);
		slave.anus = random(1, 2);
		slave.face = random(-40, 0);
		slave.boobShape = "perky";
		slave.boobs = random(2, 5)*100;
		slave.natural.boobs = slave.boobs;
		slave.weight = 5;
		slave.waist = random(-60, 0);
		if (slave.physicalAge >= 12) {
			slave.teeth = "normal";
		}

		const {
			His, He,
			his, he, him
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = 1000;
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于你的私人助理不得不采取极其残酷的手段来筛选。${HeA}只将那些真正至关重要的信息递到你面前。然而，有一类信息无论内容多么荒谬或低劣，总是能够毫无阻碍地穿越层层过滤，直达你手中——那就是那些自愿请求被奴役的卑微恳求。随着这个新世界的不断成形，这类请求已不再稀少，反而愈发频繁，仿佛无数卑微的躯体正渴望着被彻底支配与践踏。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这通电话来自一个公共信息亭，这通常表明电话那头是个流浪者，已经决定宁可当奴隶也不露宿街头。一张相当平庸的面孔迎接了你，令你颇为不悦。`);
		r.push(Spoken(slave, `“我知道自己没什么好看的，所以甚至不希望你把我当成比奴隶更重要的存在。事情既然都这样了，我觉得干脆早点结束才是最好的。”`));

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
			r.push(`当 ${he} arrives, ${he} 直接来到你的顶层公寓接受奴役。 ${His} 脸可能看着让人难受，但 ${his} body is not all bad; with a little work, ${he} can be quite the catch. When`);
			if (canHear(slave)) {
				r.push(`${he} hears`);
			} else {
				r.push(`${he}'s given`);
			}
			r.push(`听到这消息，${his} 明显振作起来；${he} 从没想到 ${he} 会这么走运。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `当 ${he} arrives, ${he} 直接来到你的顶层公寓接受奴役。 ${His} 脸可能看着让人难受，但 ${his} body is not all bad; with a little work, ${he} can be quite the catch. A purchaser's agent appears to take ${him} away, and ${he} quietly asks who's bought ${him}. A plastic surgeon, you tell ${him}, 能在粗粝中看出钻石的人。 ${He}'s speechless.`;
		}
	}
};

