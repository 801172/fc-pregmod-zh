App.Events.recFemaleSD = class recFemaleSD extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100,
		];
	}

	get eventName() {
		return "Female Sold Debt";
	}

	execute(node) {
		const slave = makeSlave();
		const {
			He, His,
			he, his, him, woman,
		} = getPronouns(slave);
		let r = [];

		r.push(`你的办公桌提示有一份拱顶城市安全局的报告需要你立即关注。事实证明，一些相当自由派的学生来自`);
		if (slave.actualAge >= 18) {
			r.push(`a college`);
		} else if (slave.actualAge >= 14) {
			r.push(`a high school`);
		} else if (slave.actualAge >= 11) {
			r.push(`一所初中`);
		} else {
			r.push(`an elementary school`);
		}
		r.push(`在你的拱顶城市里，他们今天早些时候在距其机构往上数层的金融区领导了一场抗议。似乎是为了反对奴隶制、支持环保主义，或者你略过没读的某些其他废话。真正有趣的是抗议期间发生的事。抗议者与一些反抗议者之间变得有些失控——而且在某个时刻开始飞石头……如果不是一位显赫居民的复古跑车恰好停在同一条街上，这一切几乎不值一提。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`一个凹陷的引擎盖和一块被砸碎的挡风玻璃之后，有人摊上大麻烦了。你的生态建筑中无处不在的摄像头监控，很容易就追踪到那块石头是从谁手里扔出的——一个相当漂亮的年轻${woman}，此人立即被捕，现在正在拘留所等待宣判。${him}被登记入册的视频——还包括一次彻底的脱衣搜查（因为所有警官都同意${he}“一定藏了什么东西”）——绝对值得保存到私人文件夹里。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`考虑到一辆昂贵老爷车受到的损坏，以及${his}银行账户里微薄的余额，这名学生肯定会被奴役。${he}，甚至任何与${him}有关的人，都不可能拿出这笔钱。这一切都给你留下了一个机会……车主还没有见过${him}，所以理论上你可以去找他，从他手里买下这个美人的债务。最好快点，如果他知道牢房里等着他的是什么，你怀疑他根本不会卖掉${him}。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `偿还 ${His} 的债务将花费 ${cashFormat(5000)}，之后还需支付通常为 ${cashFormat(1000)} 的登记费。或者，你可以购买 ${him} 并出售 ${him}。`, "note"));

		App.Events.addParagraph(node, r);
		const contractCost = 6000;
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
			r.push(`联系那位富有的居民，你为给他带来的不便道歉，并提出亲自“处理”此事。他乐得省去麻烦，几乎不假思索地同意了，结果你成了那名不幸学生的债主。你前往关押${he}的警卫站，告诉年轻的${woman} ${he}马上就能出狱。${He}配合采集并记录${his}的生物识别信息，后来才意识到这不是为了让${his}获释，而是要把${him}登记为奴隶。震惊之余，${his}眼中含泪，${he}沮丧地跟着你召来的警卫，将${him}带到奴隶区。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`你联系了那位富有的居民，为给他造成的不便致歉，并提出由你亲自“处理”此事。他乐得省去麻烦，几乎不假思索便同意了，于是那名不幸学生的债务就落到了你头上。你前往关押${he}的警卫站，告诉年轻的${woman}${he}，马上就能出狱。${He}配合采集并记录了${his}生物特征读数，后来才意识到这不是为了${his}获释，而是要把${him}登记为奴隶。震惊不已，${his}眼中含着泪水，${he}沮丧地跟着你叫来的守卫，由他把${him}带到你卖掉${him}的那个奴隶经纪人那里。`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XX", {
				minAge: 13, maxAge: 21, disableDisability: 1, race: "nonslave"
			});
			generateSalonModifications(slave);
			slave.origin = "$He在一次学生抗议中损坏他人财物而欠了债，你买断了$his的债务。";
			slave.devotion = random(-25, 0);
			slave.trust = random(-20, -5);
			setHealth(slave, jsRandom(20, 40), undefined, undefined, undefined, 10);
			slave.face = random(20, 60);
			slave.skill.vaginal = random(0, 15);
			slave.skill.anal = 0;
			slave.skill.oral = random(0, 15);
			slave.skill.whoring = 0;
			slave.boobs = random(2, 6) * 100;
			slave.natural.boobs = slave.boobs;
			slave.vagina = 1;
			slave.labia = 0;
			slave.clit = 0;
			slave.ovaries = 1;
			slave.preg = 0;
			slave.contraceptives = 1;
			slave.anus = 0;
			slave.weight = 0;
			slave.muscles = 20;
			slave.intelligence = random(16, 90);
			slave.intelligenceImplant = 15;
			slave.teeth = "normal";
			slave.career = "a student";
			slave.behavioralFlaw = "liberated";
			return slave;
		}
	}
};
