// cSpell:ignore vidcall

App.Events.recCapturedTeen = class recCapturedTeen extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100,
			() => V.terrain !== "oceanic",
		];
	}

	get eventName() {
		return "Captured Teen";
	}

	execute(node) {
		const slave = makeSlave();
		const {
			He,
			he, his, him, girl, daughter,
		} = getPronouns(slave);
		let r = [];

		r.push(`你一直忙到深夜。办公桌屏幕温暖的蓝光照亮了你的工作。突然，你的助手将一通视频来电标记为紧急。这通电话加密程度不错，但可以追溯到一个乡村地点，距离这里有数……`);
		if (V.showInches === 2) {
			r.push(`miles`);
		} else {
			r.push(`kilometers`);
		}
		r.push(`远离你的生态建筑。来电者只提到他们有很好的交易可谈。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`怀着不安，你决定接通这个电话。屏幕从你的工作界面切换到视频通话。几个身穿黑衣的武装男子正围绕着一位漂亮的年轻${girl}。${He}被堵住嘴并绑在椅子上。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这些男人解释说，他们绑架了旧世界一位富有商人的年轻的${daughter}，直接把${him}从一个封闭式社区里劫走。${girl}被抓获并卖作奴隶远非罕见，但这些人居然有胆量袭击封闭式社区，那就另当别论了。世界上仍有一些地方被视为安全之地，在那里，世界的恶化并不那么明显。表明这些地方也无法免于奴隶贩子的掠夺，会打破旧世界仅存的那点平衡，而这对自由城市来说并不总是好事。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`无论如何，${he}是个不错的捕获。不出所料，他们想尽快摆脱${him}。他们愿意为奴役${his}开出低于市场的价格。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `你可以出价 ${cashFormat(10000)} 买断 ${his} 的拍卖。`, "note"));

		App.Events.addParagraph(node, r);
		const contractCost = 10000;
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
			r.push(`你同意购买。那些人低声表示感谢，通话结束，将你与光明隔绝。几个小时后，他们抵达城外，你派出你的 VTOL 去接 ${girl}。当 ${he} 到达时，你发现 ${he} 被关在同样的束缚中。${He} 醒着，${his} 的眼神让 ${his} 对你的憎恨显而易见。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`You agree to the purchase. The men give a hushed thank you, and the call ends, cutting you off from the light. They arrive outside the city just a few hours later, and you send your VTOL to pick up the ${girl}. 当 ${he} arrives, you see that ${he} 被同样的束缚捆着。 ${He}'s awake, and ${his} eyes make ${his} hatred of you unmistakable; fortunately, that's not your problem. You have a buyer with a taste for spoiled ${girl}们——她们在虚假的安全感中长大，排着队急切地想见到他的新玩具。 ${He} struggles against ${his} bindings as his agent carries ${him} off, but quickly loses hope when ${he} 发现根本没有获得宽恕的可能。`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XX", {
				minAge: 13, maxAge: 18,
				race: "white", disableDisability: 1
			});
			generateSalonModifications(slave);
			slave.origin = "$He在突袭封闭式社区时被俘，随后很快被卖掉。";
			slave.devotion = -20;
			slave.trust = 0;
			setHealth(slave, 20, undefined, undefined, 0, 40);
			slave.face = random(20, 60);
			slave.skill.vaginal = 0;
			slave.skill.anal = 0;
			slave.skill.oral = 0;
			slave.skill.entertainment = 0;
			slave.skill.whoring = 0;
			slave.boobs = random(3, 10) * 100;
			slave.natural.boobs = slave.boobs;
			slave.vagina = 1;
			slave.vaginaLube = random(1, 2);
			slave.labia = 1;
			slave.ovaries = 1;
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			slave.hips = random(0, 2);
			slave.butt = random(1, 4);
			slave.anus = 1;
			slave.weight = random(-20, 0);
			slave.muscles = 0;
			slave.shoulders = random(-2, 0);
			slave.intelligence = random(-50, -16);
			slave.career = "出身于上层阶级家庭";
			slave.fetish = "humiliation";
			slave.behavioralFlaw = "arrogant";
			slave.voice = 3;
			slave.boobShape = "perky";
			slave.origSkin = "light";
			slave.eye.origColor = "blue";
			slave.origHColor = "blonde";
			applyGeneticColor(slave);
			slave.teeth = "normal";
			slave.prestige = 1;
			slave.prestigeDesc = "$He是旧世界一位富商臭名昭著、娇生惯养的$daughter。";
			return slave;
		}
	}
};
