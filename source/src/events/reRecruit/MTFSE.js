// cSpell:ignore recMTFSE

App.Events.recMTFSE = class recMTFSE extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 0
		];
	}

	get eventName() {
		return "男转女自我奴役";
	}

	execute(node) {
		const slave = makeSlave();
		const {he, his, him, girl, woman} = getPronouns(slave);
		let r = [];

		r.push(`一部（相当不切实际的）大片最近风靡你的生态建筑，在这里较为理想主义的年轻人中引发了一些奇怪的副作用。电影情节讲述一名年轻女子为了接近心仪对象而卖身为奴……随后在此过程中赢得了他的爱慕和自己的自由。当然，电影里行得通并不代表现实也会如此——而几名真的试图把这种计划付诸行动的年轻女性似乎并未想到这一点。大体上，自愿为奴的骤增确实让不少英俊的大学生初尝云雨，享受起自己作为奴隶主的新身份——而且没有一个人释放自己那痴情的女奴，甚至还有人将她锁链缠绕，强迫她在自己面前跪着舔舐自己的脚掌，或是在主人的鞭打下呻吟着接受一次次的强奸与羞辱，仿佛她只是件可以随意处置的物品，而非一个活生生的人。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`也并不全是天生的女性，一些男人也跟风加入，还掺入了一些变性手术，要么彻底把自己变成女奴，要么希望在心仪对象迷上漂亮脸蛋和乳房后被接纳为扶她。你的助手将其中一例先前案例标记为商机，因为新奴隶主对曾经的男性并不满意——尽管 ${his} 容貌姣好且拥有处女阴道，他还是忘不了 ${he} 原本是个男人。网上“出售要约”帖子附带的视频确实显示，一位相当漂亮的年轻 ${woman} 正轻声抽泣，${he} 则被命令向潜在买家展示 ${his} 的身体。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `${girl}应该会卖得很便宜，只要${cashFormat(2000)}。听起来主人主要是想不再被${him}打扰。`, "note"));

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		App.Events.addParagraph(node, r);
		const contractCost = 2000;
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
			r.push(`你向那名学生发出购买奴隶${girl}的报价，很快就收到了他的确认。没过多久，他就出现在通往你顶层公寓的安保办公室，把奴隶送了过来，连道别都没说一声就把${him}留在了那里。抽泣着、神情沮丧的${girl}被带进你的办公室，好让你随后亲自检查${him}。按照你的命令，${he}脱去衣物并接受生物特征扫描，将${him}登记为你的财产。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XY", {maxAge: 21, disableDisability: 1, race: "nonslave"});
			slave.origin = "$He 为了与 $he 所爱的男人在一起而奴役了 $himself，结果 $himself 随后被卖给了你。";
			slave.devotion = random(-30, -5);
			slave.trust = random(-25, -5);
			setHealth(slave, jsRandom(10, 30), undefined, undefined, 0, 0);
			slave.face = random(20, 60);
			slave.faceImplant = 15;
			slave.skill.vaginal = 0;
			slave.skill.penetrative = 15;
			slave.skill.anal = 0;
			slave.skill.oral = random(15, 40);
			slave.skill.whoring = 0;
			slave.boobsImplant = random(3, 6) * 100;
			slave.boobsImplantType = "normal";
			slave.boobs = slave.boobsImplant + 150;
			slave.vagina = 0;
			slave.ovaries = 0;
			slave.preg = 0;
			slave.anus = 0;
			slave.dick = 0;
			slave.balls = 0;
			slave.weight = 0;
			slave.muscles = 20;
			slave.intelligence = random(-50, 50);
			slave.intelligenceImplant = 15;
			if (slave.physicalAge >= 12) {
				slave.teeth = "normal";
			}
			slave.career = "a student";
			slave.behavioralFlaw = "devout";
			slave.sexualFlaw = "idealistic";
			return slave;
		}
	}
};
