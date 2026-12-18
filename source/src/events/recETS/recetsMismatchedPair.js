App.Events.recetsMismatchedPair = class recetsMismatchedPair extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seeDicks !== 0,
			() => V.seeDicks !== 100,
			() => (S.HeadGirl && S.HeadGirl.devotion > 50),
			() => V.rep / 400 > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	get eventName() {
		return `Mismatched Pair`;
	}

	execute(node) {
		App.UI.StoryCaption.encyclopedia = "Enslaving People";
		const contractCost = 1500;
		const bro = GenerateNewSlave("XY", {
			minAge: V.minimumSlaveAge, maxAge: 21, disableDisability: 1, race: "nonslave"
		});
		bro.origin = "$He被$his的姐姐卖为奴隶。";
		bro.career = "a prostitute";
		bro.devotion = random(-15, 15);
		bro.trust = random(-15, 15);
		bro.oldDevotion = bro.devotion;
		bro.oldTrust = bro.trust;
		setHealth(bro, jsRandom(0, 20));
		bro.anus = 1;
		bro.vagina = -1;
		bro.dick = 1;
		if (bro.foreskin > 0) {
			bro.foreskin = bro.dick;
		}
		if (bro.balls > 0) {
			bro.scrotum = bro.balls;
		}
		bro.clit = 0;
		bro.balls = 1;
		bro.face = 15;
		bro.weight = 0;
		bro.skill.vaginal = 0;
		bro.skill.oral = 15;
		bro.skill.anal = 15;
		bro.skill.penetrative = 15;
		bro.boobs = 600;
		bro.boobsImplant = 400;
		bro.boobsImplantType = "normal";
		bro.butt = either(1, 2);
		bro.preg = -2;
		bro.birthWeek = 0;
		bro.sexualFlaw = "hates anal";
		bro.hStyle = "tails";
		bro.pubicHStyle = "waxed";
		bro.underArmHStyle = "waxed";
		setMissingParents(bro);
		bro.canRecruit = 0;
		bro.rivalry = 3;
		let cost = slaveCost(bro);
		cost -= 1500;

		const sis = generateRelatedSlave(bro, "older sister");
		sis.origin = "你得到了$him，连同$his的伪娘姐妹，因为$his作为老鸨缺乏经验。";
		sis.career = "a pimp";
		sis.devotion -= 50;
		sis.trust -= 10;
		sis.oldDevotion = sis.devotion;
		sis.oldTrust = sis.trust;
		sis.skill.vaginal = 0;
		sis.skill.oral = 0;
		sis.skill.anal = 0;
		sis.behavioralFlaw = "arrogant";
		sis.sexualFlaw = "hates penetration";
		sis.boobs = either(400, 500);
		sis.boobsImplant = 0;
		sis.boobsImplantType = "none";
		sis.butt = either(2, 3);
		sis.rivalry = 3;
		sis.rivalryTarget = bro.ID;
		bro.rivalryTarget = sis.ID;

		const {
			He, His,
			he, his, him, himself, sister
		} = getPronouns(bro);
		const {
			He2, His2,
			he2, him2, his2, sister2,
		} = getPronouns(sis).appendSuffix("2");
		const {
			He3,
			he3,
		} = getPronouns(S.HeadGirl).appendSuffix("3");

		const {title: Master} = getEnunciation(S.HeadGirl);

		App.Events.addParagraph(node, [
			`你的首席女奴来见你。${He3} 指给你看你桌上的一份待售奴隶信息。这条信息看上去毫无亮点——不过是个刚过 ${his} ${ordinalSuffix(bro.actualAge)} 生日的婊子，装着基础植入物，还有一根可怜的小鸡巴——直到 ${he3} 指出，发布 ${him} 出售信息的人正是 ${his} ${sister2}。${His} ${sis.actualAge - bro.actualAge > 3 ? `` : `slightly`} 年长、天生女性的 ${sister2}。从照片来看，较年幼的兄弟姐妹一直拼命试图把 ${himself} 塑造成更像 ${sister2} 的样子。`,
			Spoken(S.HeadGirl, `"桌面上还不会显示出来，但传闻说那个小婊子已经让两个人都欠了债，${Master}。你可以很便宜地抓住他们两个。"`),
			`你调出他们合住的单间公寓的视频画面。一个男人显然是客人，正坐在床上，而伪娘骑在他身上。${He} 背对着嫖客，所以 ${he} 并不掩饰 ${he} 不甘心为了钱出卖 ${his} 肛门的事实。年长的 ${sister2} 赤身裸体，但 ${he2} 更像是在充当某种皮条客，而不是帮忙做爱。${He2} 时而为嫖客摆姿势、搔首弄姿，时而趁嫖客不注意时用非语言方式训斥皱眉的伪娘。客人完事后，伪娘去厕所清理 ${himself}，而 ${his} 年长的 ${sister2} 低声告诉嫖客伪娘正在出售。嫖客嘲笑了 ${him2} 一番，然后借故离开。`
		]);

		let r = [];
		r.push(`奴役较年轻的伪娘 ${sister} 将花费 ${cashFormat(contractCost)}。或者，你可以把你的权利卖给 ${him}。计入成本，这将带来 ${cashFormat(cost - contractCost)} 的收益。作为第三种选择，花费 ${cashFormat(contractCost * 2)} 你可以将两人都奴役`);
		if (sister === sister2) {
			r.push(`${sister}s,`);
		} else {
			r.push(`siblings,`);
		}
		r.push(`但你无法先检查年长的那一个。${He2}可能非常叛逆，且性技巧生疏。`);
		App.Events.addParagraph(node, r);

		const newSlaves = [bro]; /* caller doesn'不想让亲戚牵扯进来，所以你不't get to inspect her even if you can force a sale */

		node.append(App.UI.MultipleInspect(newSlaves, true, "generic"));
		const choices = [];

		if (V.cash >= contractCost) {
			choices.push(new App.Events.Result(`奴役那个娘娘腔妓女`, enslave, `这将花费${cashFormat(contractCost)}`));
			choices.push(new App.Events.Result(`Sell ${him} immediately`, sell, `这将带来${cashFormat(cost)}`));
			if (V.cash >= (contractCost * 2)) {
				choices.push(new App.Events.Result(`Enslave both`, both, `这将花费 ${cashFormat(contractCost * 2)}`));
			}
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金。`));
		}
		App.Events.addResponses(node, choices);

		function enslave() {
			bro.mother = SID.GENERIC;
			bro.father = SID.GENERIC;
			bro.rivalry = 0;
			bro.rivalryTarget = 0;
			newSlave(bro);
			cashX(forceNeg(contractCost), "slaveTransfer", bro);
			return `这个可怜的小伪娘并不乐意成为奴隶，但 ${he}'显然很庆幸能离开 ${his} ${sister2}. 这婊子恐怕不会好过; the sale didn't clear ${him2} from debt. ${bro.slaveName} describes ${his} basic sexual experience, which includes a lot of sucking and anal whoring. Without further ado ${he} 从……手下的实际性奴役中脱身 ${his} ${sister2} to actual sexual slavery.`;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `${bro.slaveName} 毫无怨言地接受再次被转卖。 ${He}'s merely exchanged one unknown owner for another. For all ${he} knows ${his} 新买家不会像你那样虐待人。 ${He} would be less complacent if ${he} knew who ${his} buyers are; ${he}'一小时内就会被关进拱廊里。`;
		}

		function both() {
			newSlave(bro);
			newSlave(sis);
			cashX(forceNeg(contractCost), "slaveTransfer", bro);
			cashX(forceNeg(contractCost), "slaveTransfer", sis);
			const frag = new DocumentFragment();
			App.Events.addParagraph(frag, [`这个可怜的小伪娘并不乐意成为奴隶，但 ${he}'显然很庆幸能离开 ${his} ${sister2}. 这婊子恐怕不会好过; the sale didn't clear ${him2} from debt. ${bro.slaveName} describes ${his} basic sexual experience, which includes a lot of sucking and anal whoring. Without further ado ${he} 从……手下的实际性奴役中脱身 ${his} ${sister2} to actual sexual slavery.`]);
			App.Events.addParagraph(frag, [`${His} ${sister2}皮条客怒气冲冲地走进来，要求知道你为何把${him2}叫到这里。${He2}看到${his2}伪娘${sister}赤身裸体跪在你身旁，听到${him2}身后门关上并锁死的嘶咔声，才终于明白过来，但已经来不及逃跑。${He2}开始冲着你和${his2} ${sister}扯着${his2}的嗓子尖叫，直到你给${him2}塞上口塞之前，一直保持着惊人的音量。${His2} ${sister}并没有上前阻止你剥光并捆绑${his2}那挣扎的身体。事实上，当你把口塞塞好时，${he}开始发出一阵不稳定、破裂般的笑声，随后渐渐变成了抽泣。`]);
			return frag;
		}
	}
};
