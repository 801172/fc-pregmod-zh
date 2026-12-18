App.Events.recSchoolTrap = class recSchoolTrap extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 0,
			() => V.cash > 20000
		];
	}

	get eventName() {
		return "School Trap";
	}

	execute(node) {
		const slave = makeSlave();
		const {He, he, his, him, himself, girl} = getPronouns(slave);
		const title = (V.PC.title !== 0) ? `Sir` : `Ma'am`;
		let r = [];
		App.UI.StoryCaption.encyclopedia = "Slave Schools";
		r.push(`一名年轻奴隶正逐户上门，代表 ${his} 的主人出售 ${himself}。很少有奴隶顺从到足以被托付处理 ${his} 自己的出售事宜，而 ${he} 很有趣，所以你让 ${him} 上来。${He} 站在你的书桌前等待指示。${He} 穿着一条非常暴露的学生裙和一件白色衬衫，衬衫又紧又短，连 ${his} 乳晕的上缘都露了出来。有什么东西把 ${his} 的裙子前襟微微顶起。${his} 衬衫上的徽章表明 ${him} 来自自由城市的一家合法奴隶孤儿院。你吩咐 ${him} 向你介绍 ${himself} 的情况。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(Spoken(slave, `"我是在一家奴隶孤儿院里被抚养和训练长大的, ${title.toLowerCase()}. 拥有未成年的 ${girl}，但向孤儿收取抚养费用是合法的 ${him} when ${he} reaches ${V.minimumSlaveAge}, 而这些债务总是高得足以奴役 ${him}. 我的 ${ordinalSuffix(slave.actualAge)} birthday was yesterday, ${(slave.actualAge === V.minimumSlaveAge) ? `所以我现在是奴隶，而且要被卖掉了` : `so I'm too old to stay at the orphanage any longer`}."`));
		App.Events.addParagraph(node, r);
		r = [];
		r.push(Spoken(slave, `"I have been trained for obedience since I came to the orphanage. I came as a male, but they reassigned me to female right away. At ${Math.min(14, slave.actualAge - 4)} 他们给我用了药，以确保我能发育出漂亮的T&A and look more feminine. Those drugs also stopped my penis from growing much, so it'很小，${title.toLowerCase()}。在我 ${ordinalSuffix(Math.min(16, slave.actualAge - 2))} 岁生日时，我得到了第一套植入物。每次我的胸部适应了植入物，我就会被打发去换一套更大的。我'm on my third set."`));
		r.push(`${He} unbuttons ${his} 衬衫，展示出一对假乳房。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`${He} hikes up ${his} 短裙，慢慢转了一圈，展示出小巧的、半硬的阴茎。`);
		r.push(Spoken(slave, `"药物还让我的屁股更大、胯部更宽。 ${(slave.actualAge === V.minimumSlaveAge) ? `因为在年满${V.minimumSlaveAge}并被制成奴隶之前，我被禁止与之发生性关系` : `因为我的主人认为这样会让我更受欢迎`}, 我的肛门里从未进过任何东西, ${title.toLowerCase()}."`));
		r.push(`${He} pulls ${his} buttocks apart to prove it.`);
		r.push(Spoken(slave, `"I... I would be happy to serve you like I am now ${title.toLowerCase()}, 或者你也可以送我去做手术，给我换个屄，我也会喜欢的, ${title.toLowerCase()}."`));
		App.Events.addParagraph(node, r);
		r = [];
		r.push(Spoken(slave, `"I cost ${cashFormat(2500)}, ${title.toLowerCase()}."`));

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const contractCost = 2500;
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`Enslave ${him}`, enslave));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺少奴役所需的资金 ${him}`));
		}
		App.Events.addResponses(node, responses);

		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`${He} thanks you profusely for purchasing ${him}, and ${he} means it. ${He}'s happy to have been bought by a real master, and to go by the stiffness of ${his} 小鸡巴，期待着终于能被操屁股。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XY", {
				minAge: Math.max(V.minimumSlaveAge, 10), maxAge: 16, disableDisability: 1, ageOverridesPedoMode: 1
			});
			slave.origin = "$他在一所激进的奴隶学校长大，那所学校从小就 $对他进行调教，以至于到了 $他从未经历过男性青春期。";
			slave.career = "a slave";
			slave.devotion = random(25, 45);
			slave.trust = random(25, 45);
			setHealth(slave, jsRandom(50, 60), undefined, undefined, 0, 0);
			slave.weight = 0;
			slave.face = 15;
			slave.boobs = random(5, 6) * 100;
			slave.boobsImplant = 400;
			slave.boobsImplantType = "normal";
			slave.butt = random(2, 3);
			slave.buttImplant = 1;
			slave.buttImplantType = "normal";
			slave.dick = 1;
			if (slave.foreskin > 0) {
				slave.foreskin = slave.dick;
			}
			if (slave.balls > 0) {
				slave.scrotum = slave.balls;
			}
			slave.balls = 1;
			slave.anus = 0;
			slave.clit = 0;
			slave.skill.oral = 0;
			slave.skill.anal = 0;
			slave.hLength = 5 * random(10, 18); // 50-90cm
			slave.hStyle = "tails"; // custom hairstyle replaced with dictionary item, original dummied out for record-keeping
			// slave.hStyle = "long and in twin schoolgirl tails";
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			slave.pubertyXY = 0;
			slave.pubertyAgeXY = 50;
			slave.birthWeek = 0;
			return slave;
		}
	}
};
