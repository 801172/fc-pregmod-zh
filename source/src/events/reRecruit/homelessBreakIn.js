App.Events.recHomelessBreakIn = class recHomelessBreakIn extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.week > 46,
			() => ((V.rep/100) > random(1, 100)) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	get eventName() {
		return "无家可归者闯入";
	}

	execute(node) {
		const slave = makeSlave();
		const {
			He, His,
			he, his, him,
		} = getPronouns(slave);
		let r = [];

		r.push(`清晨时分，你伏在桌前，翻阅着关于你所居住的生态建筑中住房状况的经济报告，忽然瞥见一条异常的通知。原来，一家颇受欢迎的餐厅的厨师们在清晨醒来后，发现后门竟被粗暴地踢开，门轴发出刺耳的摩擦声。这本不该引起任何人的注意，除非他们发现大量的食材——整排整排的肉类、新鲜的蔬菜和珍贵的调味品——被一群衣衫褴褛的流浪者彻底糟蹋，血迹斑斑的地板上还散落着撕碎的包装袋和被践踏的肉块，空气中弥漫着腐败与污秽的气味。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`大多数闯入者都足够聪明，不仅能在潜入途中避开怀疑，还能在黎明前溜走，唯一的例外是其中一个人，被发现时正躺在一堆吃了一半的豪华菜肴中间，巨大的肚子与${his}瘦削的身形形成鲜明对比。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`考虑到${his}的高级餐饮体验给这家餐馆造成的损失，而${his}名下又没有任何可观的钱财，这个人最终不出所料地沦为该产业所有者的奴隶。从你在那段糟糕的监控录像中匆匆瞥过的几张低分辨率图像来看，你敏锐的眼睛认出了隐藏在${his}生活方式所沾染的污垢之下的容貌。价格相当便宜，因为餐馆员工似乎更想惩罚对方而不是挽回损失，而店主只求摆脱这个贪嘴的贼，所以若能让人把${him}从他们手里带走，他们肯定再乐意不过。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `${His}价格只要区区${cashFormat(1000)}信用点。或者，你也可以买下${him}再卖掉${him}，赚点小钱。`, "note"));

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const contractCost = 1000;
		const cost = slaveCost(slave) - contractCost - 1000; // -1000 just for homeless peep :(
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`奴役 ${him}`, enslave));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金`));
		}
		responses.push(new App.Events.Result(`立即卖掉${him}`, sell, `这将带来${cashFormat(cost)}`));
		App.Events.addResponses(node, responses);

		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`你以远高于普通苦役奴隶行情的价格，压过了为${him}开出的几份低价竞标。这在自由城并不算太罕见，因为城中居民有着许多古怪的癖好。几个小时后，你让人把${him}带到你的顶层公寓完成手续，让${him}慢悠悠地摇着身子走进来，${his}的肚子仍因${his}的那场胡闹而圆鼓鼓地挺着。${his}脸上带着一种无奈而忐忑的神情，${he}慢慢按照扫描器的指示行动，或许是因为前一晚已经经历过一番折腾，反倒带来些许安慰。不过，在接下来的几天里，${He}将会相当难受，因为${he}会意识到，除非你另有吩咐，否则${he}会一直吃得饱胀胀的。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`你让人把${him}从拘留中释放，并带到你的顶层公寓，${he}在那里疲惫地接受生物特征扫描，登记为你的奴隶。当采购代理人到来时，你说明你已经把${him}卖给了一个正规的奴隶贩子，剩下的事由对方处理。${His}的反应没有激起什么情绪，或许只有一丝好奇，想知道如果${he}留在你身边会怎样。`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave(null, {race: "nonslave"});
			generateSalonModifications(slave);
			slave.origin = "$He把$himself吃到了负债累累，随后被卖掉了。";
			slave.career = "homeless";
			setHealth(slave, jsRandom(-30, 10));
			slave.weight = -40;
			slave.muscles = random(-40, 20);
			slave.intelligence = random(0, 100);
			slave.behavioralFlaw = "gluttonous";
			slave.face = random(20, 100);
			slave.boobs = Math.min(slave.boobs, 300);
			slave.butt = Math.min(slave.butt, 2);
			slave.hStyle = "messy";
			slave.pubicHStyle = "bushy";
			slave.underArmHStyle = "bushy";
			slave.clothes = "an oversized t-shirt and boyshorts";
			slave.inflation = 3;
			slave.inflationType = "food";
			slave.inflationMethod = 1;
			SetBellySize(slave);
			return slave;
		}
	}
};
