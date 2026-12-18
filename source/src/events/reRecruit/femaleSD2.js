App.Events.recFemaleSD2 = class recFemaleSD2 extends App.Events.BaseEvent {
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
			he, his, him, himself, woman,
		} = getPronouns(slave);
		let r = [];

		r.push(`你的办公桌标记了一份来自生态建筑安保处的报告，需要你立即关注。事实证明，一些相当自由主义的学生来自`);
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
		r.push(`一个凹陷的引擎盖和一块被砸碎的挡风玻璃之后，有人摊上大麻烦了。你的生态建筑中无处不在的摄像头监控，很容易就追踪到那块石头是被谁扔出的——一个相当肥胖的年轻 ${woman}，此人立即被捕，目前正在拘留所等待宣判。${him} 被登记收押的视频——还包括一名新兵进行的彻底脱衣搜查（因为所有警员都同意 ${he}“肯定藏了什么东西”）——确实非常有趣。${His} 的反应无价。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`鉴于一辆昂贵老爷车受损，以及${his}银行账户里少得可怜的余额，这名学生肯定要被奴役了。${he} 乃至与${him}有关的任何人都绝不可能拿出这笔钱。`);
		if (FutureSocieties.isActive('FSHedonisticDecadence')) {
			r.push(`所有这些都给了你一个机会……这辆车的车主还没见过${him}，所以你可以设想接近他，从他手里买下这位美人的债务。最好快点，如果他知道牢房里等着他的是什么，你怀疑他根本不会卖掉${him}。`);
		} else {
			r.push(`大多数奴隶主不会对这样一个臃肿的奴隶多看一眼，但你的眼睛敏锐；在所有这些脂肪之下，藏着一张相当漂亮的面孔。只要稍加努力，${he} 就可以变成一个相当有价值的资产；而且，把一个傲慢的婊子驯服成一个顺从的妓女总是很有趣的。`);
		}
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `${His} debt will cost ${cashFormat(5000)} to pay off, with the usual ${cashFormat(1000)} in registration fees afterward. Alternatively, you could buy ${him} and sell ${him}.`, "note"));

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
			r.push(`你联系了那位富有的住户，为给他带来的不便道歉，并提出由你亲自“处理”此事。他乐得省去麻烦，几乎没多想就同意了，于是你成了那个倒霉学生的债主。你来到关押${he}的守卫站，告诉年轻的${woman} ${he}，${He}马上就能出狱。${He}配合地让${his}采集并登记了生物特征读数，直到后来才意识到这并不是为了释放${his}，而是要把${him}登记为奴隶。在前往奴隶区的路上，${He}做了一个糟糕的决定，试图反抗你，但${his}那晃动的赘肉让这段反抗可悲地只持续了很短一段路，随后${He}便累得没了力气，沮丧地跟着守卫走完了余下的路。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`你联系了那位富裕的居民，为给他带来的不便道歉，并提出亲自“处理”此事。他对不用费心感到满意，几乎没多想就同意了，于是你承担了那个不幸学生的债务。你前往关押${he}的警卫站，告诉年轻的${woman}，${he}马上就能出狱。${He}配合采集并记录了${his}的生物特征读数，后来才意识到这不是为了释放${his}，而是要把${him}登记为奴隶。${He}做出了一个糟糕的决定，反抗你召来的${his}守卫——你召他来是为了把${him}带到你卖掉${him}的那个奴隶经纪人那里——结果${himself}挨了一记电击枪电击，还被羞辱性地用推车拉着走，${his}的屁股赤裸着任人围观。`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XX", {
				minAge: 13, maxAge: 27, disableDisability: 1, race: "nonslave"
			});
			slave.origin = "$He在一次学生抗议中损坏他人财物而欠了债，你买断了$his的债务。";
			slave.devotion = -100;
			slave.trust = 60;
			setHealth(slave, jsRandom(-20, 20), undefined, undefined, undefined, 10);
			slave.face = random(80, 100);
			slave.faceShape = "sensual";
			slave.skill.vaginal = 0;
			slave.skill.anal = 0;
			slave.skill.oral = random(0, 30);
			slave.skill.whoring = 0;
			slave.boobs = random(2, 4) * 100;
			slave.vagina = 0;
			slave.labia = 0;
			slave.clit = 0;
			slave.ovaries = 1;
			slave.preg = 0;
			slave.contraceptives = 1;
			slave.anus = 0;
			slave.weight = random(100, 180);
			slave.muscles = random(-20, 0);
			slave.intelligence = random(-50, 90);
			slave.intelligenceImplant = 15;
			slave.teeth = "normal";
			slave.career = "a student";
			slave.behavioralFlaw = "hates men";
			slave.sexualFlaw = "hates penetration";
			slave.hStyle = "strip";
			slave.hLength = 5;
			slave.pubicHStyle = "very bushy";
			slave.underArmHStyle = "bushy";
			slave.piercing.nose.weight = 1;
			slave.piercing.tongue.weight = 1;
			slave.piercing.ear.weight = 2;
			slave.piercing.nipple.weight = 1;
			slave.piercing.lips.weight = 1;
			slave.piercing.vagina.weight = 1;
			slave.piercing.eyebrow.weight = 1;
			slave.piercing.navel.weight = 1;
			slave.overrideHColor = 1;
			slave.hColor = either("blue", "green", "purple");
			return slave;
		}
	}
};
