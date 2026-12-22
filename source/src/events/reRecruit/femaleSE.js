App.Events.recFemaleSE = class recFemaleSE extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100,
		];
	}

	get eventName() {
		return "女性自我奴役";
	}

	execute(node) {
		const slave = makeSlave();
		const {he, his, him, girl, woman} = getPronouns(slave);
		let r = [];

		r.push(`一部（相当不切实际的）大片最近风靡你的生态建筑，在这里较为理想主义的年轻人中引发了一些奇怪的副作用。电影情节讲述一名年轻女子为了接近心仪对象而卖身为奴……随后在此过程中赢得了他的爱慕和自己的自由。当然，电影里行得通并不代表现实也会如此——而几名真的试图把这种计划付诸行动的年轻女性似乎并未想到这一点。大体上，自愿为奴的骤增确实让不少英俊的大学生初尝云雨，享受起自己作为奴隶主的新身份——而且没有一个人释放自己那痴情的女奴，甚至还有人将她锁链缠绕，强迫她在自己面前跪着舔舐自己的脚掌，或是在主人的鞭打下呻吟着接受一次次的强奸与羞辱，仿佛她只是件可以随意处置的物品，而非一个活生生的人。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这种情况也带来了一些商业机会，因为并不是所有男人都只用脑子想事情。其中一个人目前正在出售他的免费 ${girl}，你的助手立刻将这个机会标记出来引起你的注意。附在提议中的视频看起来相当不错，因为奴隶${girl}高兴地为 ${his} 的“心上人”裸体摆姿势，却不知道他正计划卖掉 ${him}。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `年轻的${woman}将被拍卖，不过你觉得应该能以${cashFormat(4000)}左右的价格拿下${him}……${he}很漂亮，还是个处女，但毫无性技巧这一点最终会让价格相对偏低。`, "note"));

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const contractCost = 4000;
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
			r.push(`你在拍卖会上为 ${girl} 出价并赢得 ${him}，随后在顶层公寓里等候 ${him} 和出售 ${him} 的学生。当年轻男子将 ${him} 引进来时，${he} 向你致以恰如其分的恭敬问候，随后瞪大眼睛看着四周展示的装饰与财富。然而，当 ${his} 的“情人”告知 ${woman}，${he} 现在将属于你时，泪水开始顺着 ${his} 的脸颊流下，${his} 的心几乎听得见地碎了。你对着那个男人微笑，目光越过你新得到的处女奴隶${girl} 抽泣的身影，随手按下按钮批准转账；他查看智能手机确认到账后，大步走出房间。在你的命令下，${he} 脱去衣物并接受生物识别扫描，登记 ${him} 为你的财产。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XX", {maxAge: 21, disableDisability: 1, race: "nonslave"});
			slave.origin = "$He 为了与 $he 所爱的男人在一起而奴役了 $himself，结果 $himself 随后被卖给了你。";
			slave.devotion = random(-30, -5);
			slave.trust = random(-25, -5);
			setHealth(slave, jsRandom(10, 30), undefined, undefined, 0, 0);
			slave.face = random(20, 60);
			slave.faceImplant = 0;
			slave.skill.vaginal = 0;
			slave.skill.anal = 0;
			slave.skill.oral = random(15, 40);
			slave.skill.whoring = 0;
			slave.boobs = random(2, 6) * 100;
			slave.natural.boobs = slave.boobs;
			slave.vagina = 0;
			slave.labia = random(0, 1);
			slave.clit = 0;
			slave.ovaries = 1;
			slave.preg = 0;
			slave.contraceptives = 1;
			slave.anus = 0;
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
