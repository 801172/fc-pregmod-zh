// cSpell:ignore recDGSE

App.Events.recDGSE = class recDGSE extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 0
		];
	}

	get eventName() {
		return "Dick Girl Self Enslavement";
	}

	execute(node) {
		const slave = makeSlave();
		const {he, his, him, girl} = getPronouns(slave);
		let r = [];

		r.push(`一部（相当不切实际的）大片最近风靡你的生态建筑，在这里较为理想主义的年轻人中引发了一些奇怪的副作用。电影情节讲述一名年轻女子为了接近心仪对象而卖身为奴……随后在此过程中赢得了他的爱慕和自己的自由。当然，电影里行得通并不代表现实也会如此——而几名真的试图把这种计划付诸行动的年轻女性似乎并未想到这一点。大体上，自愿为奴的骤增确实让不少英俊的大学生初尝云雨，享受起自己作为奴隶主的新身份——而且没有一个人释放自己那痴情的女奴，甚至还有人将她锁链缠绕，强迫她在自己面前跪着舔舐自己的脚掌，或是在主人的鞭打下呻吟着接受一次次的强奸与羞辱，仿佛她只是件可以随意处置的物品，而非一个活生生的人。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这里也不只是自然的女性，一些男性也加入了这个潮流，甚至不惜动用变形手术，要么彻底将自己改造成女性奴隶，要么企图通过漂亮的脸蛋和丰满的乳房，让心仪的对象爱上他们，从而被接受为“小鸡妹”。其中一例被你的助理标记为一个商业机会，因为新主人对一个前男性并不满意，急于摆脱这个“小鸡妹”。附在“出售”在线帖子上的视频里，确实展示了一位外表相对漂亮的年轻“小鸡妹”，她正低声抽泣着，当 ${he} 被命令向潜在买家展示 ${his} 的身体时，她颤抖着，双腿微微分开，露出那被手术改造过的阴部，湿润的液体缓缓滑落，混着泪水滴落在地板上，仿佛在恳求买家的怜悯与怜惜。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `这个扶她应该会很便宜，只要${cashFormat(1500)}。听起来主人主要是想不再被${him}烦扰。`, "note"));

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const contractCost = 1500;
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
			r.push(`你发出购买这个扶她的报价后，很快就收到了那名学生的确认。没过多久，他就出现在通往你顶层公寓的保安办公室，送来他的奴隶，甚至没道别就把 ${him} 留在了那里。抽泣着、神情沮丧的 ${girl} 被带进你的办公室，以便你随后亲自检查 ${him}。按照你的命令，${he} 脱去衣物并接受生物识别扫描，将 ${him} 登记为你的财产。`);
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
			slave.skill.anal = 0;
			slave.skill.penetrative = 15;
			slave.skill.oral = 35;
			slave.skill.whoring = 0;
			slave.boobsImplant = random(2, 6) * 100;
			slave.boobs = 150 + slave.boobsImplant;
			slave.boobsImplantType = "normal";
			slave.vagina = -1;
			slave.ovaries = 0;
			slave.preg = 0;
			slave.contraceptives = 1;
			slave.anus = 0;
			slave.dick = random(1, 4);
			slave.balls = random(1, 4);
			slave.scrotum = slave.balls;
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
