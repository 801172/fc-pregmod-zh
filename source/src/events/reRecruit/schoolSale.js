App.Events.recSchoolSale = class recSchoolSale extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100,
			() => V.cash > 20000
		];
	}

	get eventName() {
		return "School Sale";
	}

	execute(node) {
		const slave = makeSlave();
		const {He, he, his, him, himself, girl} = getPronouns(slave);
		const title = (V.PC.title !== 0) ? `Sir` : `Ma'am`;
		let r = [];
		App.UI.StoryCaption.encyclopedia = "Slave Schools";
		r.push(`一名年轻奴隶正代表${his}主人挨家挨户地兜售${himself}。很少有奴隶顺从到能被托付处理${his}自己的出售事宜，而${he}挺有意思，于是你让${him}上来。${He}站在你的书桌前等待指示。${He}穿着一条极其暴露的学生裙和一件白色衬衫，衬衫又紧又短，连${his}乳晕的上缘都露了出来。${his}衬衫上的徽章表明${him}出自自由城邦的一家合法奴隶孤儿院。你吩咐${him}讲讲${himself}的情况。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(Spoken(slave, `"我是在一家奴隶孤儿院长大并接受训练的，${title.toLowerCase()}。拥有未成年的${girl}并不合法，但当${he}年满${V.minimumSlaveAge}时，向孤儿收取抚养${him}的费用是合法的，而这些债务总是高得足以让${him}沦为奴隶。昨天是我${ordinalSuffix(slave.actualAge)}岁的生日，${(slave.actualAge === V.minimumSlaveAge) ? `所以我现在是奴隶，而且要被卖掉了` : `so I'm too old to stay at the orphanage any longer`}."`));
		App.Events.addParagraph(node, r);
		r = [];
		r.push(Spoken(slave, `"I have been trained for obedience since I came to the orphanage. At ${Math.min(14, slave.actualAge - 4)} 他们给我用了药，以确保我能发育出漂亮的T&A. On my ${ordinalSuffix(Math.min(16, slave.actualAge - 2))} birthday I got my first set of implants. Every time my boobs got used to the implants, I got sent in for a bigger set. I'm on my second set."`));
		r.push(`${He} unbuttons ${his} 衬衫，露出一对巨大的假奶子。`);
		r.push(Spoken(slave, `"I've also had my lips done."`));
		r.push(`${He} blows you a wet kiss.`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`${He} hikes up ${his} 裙子，慢慢转了一圈。`);
		r.push(Spoken(slave, `"药物也让我的屁股变大了，而且我还做过丰臀手术。 ${(slave.actualAge === V.minimumSlaveAge) ? `因为在我满……岁之前，和我做爱是不被允许的 ${V.minimumSlaveAge} and been made a slave` : `Since my owner thought it would make me more desirable`}，我是处女，我的肛门里从未进过任何东西，${title.toLowerCase()}。`));
		r.push(`${He}掰开${his}臀瓣以证明这一点。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(Spoken(slave, `"我的价码是 ${cashFormat(2500)}，${title.toLowerCase()}。"`));

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const contractCost = 2500;
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`Enslave ${him}`, enslave));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金`));
		}
		App.Events.addResponses(node, responses);

		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`${He} 对您购买 ${him} 感激不尽，而且 ${he} 是认真的。${He} 很高兴能被真正的主人买下，而从 ${his} 乳头的硬度来看，正期待着终于失去 ${his} 的童贞。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function makeSlave() {
			const pram = new GenerateNewSlavePram();
			pram.minAge = Math.max(V.minimumSlaveAge, 10);
			pram.maxAge = 16;
			pram.ageOverridesPedoMode = 1;
			pram.disableDisability = 1;
			const slave = GenerateNewSlave("XX", pram);
			slave.origin = "$He 在一所激进的奴隶学校中长大，该校从$him很小的时候起就对其使用药物和手术。";
			slave.career = "a slave";
			slave.devotion = random(25, 45);
			slave.trust = random(25, 45);
			setHealth(slave, jsRandom(50, 60), undefined, undefined, 0, 0);
			slave.weight = 0;
			slave.lips = 35;
			slave.face = 15;
			slave.butt = random(4, 5);
			slave.buttImplant = 1;
			slave.buttImplantType = "normal";
			slave.boobsImplant = 400;
			slave.boobsImplantType = "normal";
			slave.boobs = random(8, 10) * 100;
			slave.natural.boobs = slave.boobs - 500;
			slave.lipsImplant = 10;
			slave.anus = 0;
			slave.vagina = 0;
			slave.trueVirgin = 1;
			slave.skill.vaginal = 0;
			slave.skill.oral = 0;
			slave.skill.anal = 0;
			slave.hLength = 5 * random(10, 18); // 50-90cm
			slave.hStyle = "tails"; // custom hairstyle replaced with dictionary item, original dummied out for record-keeping
			// slave.hStyle = "long and in twin schoolgirl tails";
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			slave.birthWeek = 0;
			return slave;
		}
	}
};
