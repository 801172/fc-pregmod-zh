App.Events.recOverwhelmedFarmgirl = class recOverwhelmedFarmgirl extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100,
			() => V.seePreg !== 0,
			() => V.seeHyperPreg === 1,
			() => (V.debugMode > 0 && V.debugModeEventSelection > 0),
		];
	}

	get eventName() {
		return "Overwhelmed Farmgirl";
	}

	execute(node) {
		const slave = makeSlave();
		const {He, His,
			he, his, him, girl} = getPronouns(slave);
		const title = (V.PC.title !== 0) ? `Sir` : `Ma'am`;
		let r = [];

		r.push(`你的办公桌将一条视频信息标记为具有潜力。那是个相貌平平的农夫，恳求你奴役 ${him}；鉴于日益严重的干旱和危险的天气模式，这并不算稀奇。看着 ${his} 破旧衣服下高高隆起的巨大肚子，${he} 大概是快要生下五胞胎了，正拼命为孩子们寻求任何出路。你允许 ${him} 说出 ${his} 恳求。`);
		r.push(Spoken(slave, `“求求您，${title.toLowerCase()}，我在外面实在撑不下去了。我总是挨饿，挺着这个大肚子连干活都几乎干不了。我发誓，它一天比一天沉，靠干体力活根本活不下去。如果您拒绝，我真不知道该怎么办，所以求求您，可怜可怜一个穷农夫吧。”`));

		App.Events.addParagraph(node, r);
		const contractCost = 1000;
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
			r.push(`${He} 勉强摇摇摆摆走进你的顶层公寓，得到许可后便一屁股瘫倒在你的沙发上。${He} 自愿留下 ${his} 生物特征签名，作为 ${his} 自愿为奴属实的证明。${He} 看上去几乎是如释重负。`);
			r.push(Spoken(slave, `“我用童贞换了面包，看看它给我带来了什么。我真高兴你收留了我，我不知道再过几个月我该怎么撑下去，我是说看看我。”`));
			r.push(`${He}指了指${his}隆起的孕腹。‘几个月了’？你进一步试探。`);
			r.push(Spoken(slave, `“嗯？哦，是的……我才怀孕四个月……你现在明白我为什么需要这个了吧？我比我见过的任何女孩都大，而且还没到一半。你救了我的命，即使你，呃，把它们弄掉，你仍然救了我。所以谢谢你。”`));
			r.push(`你简直不敢相信自己听到的话，但一次快速超声检查证实了这一点。你和${him}震惊地盯着${his}子宫里孕育的众多孩子。粗略估算，数量竟高达一百五十个。`);
			r.push(Spoken(slave, `"……不可能……我体内不可能有那么多……"`));
			slave.geneticQuirks.fertility = 2;
			slave.geneticQuirks.hyperFertility = 2;
			slave.preg = 16;
			slave.pregType = 150;
			slave.pregWeek = slave.preg;
			SetBellySize(slave);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`${He} 勉强摇摇晃晃走进你的顶层公寓，随即请求在你的沙发上坐下。你拒绝了，因为 ${he} 显然很擅长怀孩子，${he} 将在 ${his} 剩余的奴役生涯中作为高产繁育者度过。${His} 的目光落到地板上，这至少意味着 ${he} 会有饭吃，还能生下 ${his} 个孩子。${He} 配合采集并记录了 ${his} 的生物识别数据，随后被安置在轮椅上，送往 ${his} 的新家。`);
			r.push(`几小时后，你收到购买${him}的设施发来的一条简短消息。“150。一百五十个婴儿。那就是塞进那个${girl}里的数量。${He}当时才怀孕十六周。如果${he}能挺过这一关，我们手上可能就有了一个破纪录的繁育者。觉得有必要把这事转告你，你今年可能让我们赚了不少。”`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XX", {
				minAge: 16, maxAge: 24,
				ageOverridesPedoMode: 1, disableDisability: 1
			});
			slave.origin = "$He把$himself卖为奴隶，以养活$himself和$his日益增多的孩子们。";
			slave.career = "a farm laborer";
			generateSalonModifications(slave);
			setHealth(slave, jsRandom(-35, 10), -1, -1, -1, 50);
			slave.devotion = random(35, 45);
			slave.trust = random(15, 25);
			slave.oldDevotion = slave.devotion;
			slave.face = -15;
			slave.vagina = 1;
			slave.anus = 0;
			slave.weight = random(-80, -50);
			slave.muscles = 20;
			slave.underArmHStyle = "bushy";
			slave.pubicHStyle = "bushy";
			slave.boobs = 700;
			slave.natural.boobs = 450;
			slave.boobShape = "torpedo-shaped";
			slave.nipples = "puffy";
			slave.lactation = 1;
			slave.lactationDuration = 2;
			slave.vaginaLube = 1;
			slave.butt = 3;
			slave.sexualQuirk = "caring";
			slave.bellySag = 20;
			slave.bellySagPreg = 20;
			slave.pubertyXX = 1;
			slave.waist = 5;
			if (slave.accent > 2) {
				slave.accent = 2;
			}
			slave.preg = 40;
			slave.pregType = 5;
			slave.pregWeek = slave.preg;
			slave.pregAdaptation = 750;
			slave.ovaries = 1;
			SetBellySize(slave);
			discoverPregnancy(slave, true);
			return slave;
		}
	}
};
