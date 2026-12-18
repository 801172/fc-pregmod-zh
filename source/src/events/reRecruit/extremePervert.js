App.Events.recExtremePervert = class recExtremePervert extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.rep > 500
		];
	}

	get eventName() {
		return "Extreme Pervert";
	}

	execute(node) {
		const slave = makeSlave();
		const {He, he, his, him, himself, woman} = getPronouns(slave);
		const {himselfA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		let r = [];

		r.push(`${capFirstChar(V.assistant.name)}提醒你，有一名恳求者来到了顶层公寓门口。源源不断的抱有希望的人出现在你门前，而${V.assistant.name}通过筛选他们，使${himselfA}变得不可或缺。少数几类总会被放行的申请者之一，是出于某种原因愿意沦为奴隶的人；站在你面前的这个古怪家伙正是这样一个${woman}。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(Spoken(slave, `"操！你本人甚至更性感，而且你身上还带着性爱的味道。"`));
		r.push(`${he}喘着粗气说道。你以训练有素的目光看出，这个疯婊子不仅把多根振动棒塞进了${his}的屁股，还塞进了${his}的乳房。察觉到你的目光，${he}扯下${his}的上衣，露出${his}那对任人操弄的乳头。${He}急忙解释说，${he}为了把自己变成性爱化身而积欠了巨额债务。现在，${he}完成这段旅程所需要的，只是一个能匹配${his}的怪癖、并给${him}源源不断提供可操对象的人。换句话说，就是你。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`${He}在结束${his}的推销后开始撸动${himself}。${He}很可能融入其中。见鬼，如果你放任${him}不管，${he}大概会把${himself}签到街机厅去。`);

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const contractCost = 1000;
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`Enslave ${him}`, enslave));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金`));
		}
		App.Events.addResponses(node, responses);

		// eslint-disable-next-line jsdoc/require-jsdoc
		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`${He} 继续疯狂地自慰，生物识别扫描仪则一丝不苟地将 ${his} 的整个存在记录为一件人类财产。${He} 似乎有点失望，因为 ${he} 不会立即获准做爱，但还是留下了 ${his} 的生物识别签名，随后要求有人狠狠干 ${his} 的两个洞，同时 ${he} 把 ${himself} 的蛋蛋深深埋进另一个人体内。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		// eslint-disable-next-line jsdoc/require-jsdoc
		function makeSlave() {
			const slave = GenerateNewSlave(null, {
				minAge: 18, maxAge: 42, disableDisability: 1, race: "nonslave"
			});
			generateSalonModifications(slave);
			slave.origin = `$He 因急于遏制 $his 无尽的性欲，把 $himself 交给你奴役。`;
			slave.boobs = random(4, 6) * 3000;
			slave.natural.boobs = slave.boobs;
			slave.nipples = "fuckable";
			slave.weight = -20;
			slave.natural.height = random(160, 200);
			slave.height = Height.forAge(slave.natural.height, slave);
			slave.face = random(15, 100);
			slave.butt = random(5, 10);
			slave.lips = 0;
			slave.devotion = random(65, 100);
			slave.trust = random(65, 100);
			slave.career = "a whore";
			setHealth(slave, jsRandom(-60, -50), undefined, undefined, undefined, 0);
			slave.intelligence = random(16, 50);
			slave.skill.entertainment = 40;
			slave.anus = 2;
			slave.vagina = 2;
			slave.dick = 3;
			slave.balls = 1;
			slave.ovaries = 1;
			slave.skill.vaginal = 100;
			slave.skill.oral = 100;
			slave.skill.anal = 100;
			slave.skill.whoring = 100;
			slave.intelligenceImplant = 0;
			slave.behavioralFlaw = "odd";
			slave.fetish = "humiliation";
			slave.energy = 100;
			slave.attrXX = 100;
			slave.attrXY = 100;
			return slave;
		}
	}
};
