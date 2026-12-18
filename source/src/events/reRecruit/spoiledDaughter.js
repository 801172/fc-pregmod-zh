App.Events.recSpoiledDaughter = class recSpoiledDaughter extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100
		];
	}

	get eventName() {
		return "Spoiled Daughter";
	}

	execute(node) {
		const slave = makeSlave();
		const {He, he, his, him, girl, daughter} = getPronouns(slave);
		let r = [];

		r.push(`你的办公桌提示有一条来自旧世界一位有影响力的商人的视频信息。令你惊讶的是，屏幕上出现的不是你以为的圆胖面孔，而是一张年轻漂亮的脸。`);
		r.push(Spoken(slave, `“我的天哪。接个电话要花多久？”`));
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`${girl}用高得离谱的泡泡糖嗓音说话，在${his}父亲豪华的办公室里气冲冲地蹦来蹦去，一边${he}大发牢骚，几乎没注意到电话另一头的你。`);
		r.push(Spoken(slave, `“爸爸说我花他的钱太多了，可要是他不把钱花在他的小${girl}身上，那他那些钱到底有什么用？”`));
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`${He} 停下脚步，第一次直视你，不过你感觉 ${he} 似乎对你豪华的周遭环境更感兴趣。`);
		r.push(Spoken(slave, `“爸爸已经把你们这些生态建筑人的事都告诉我了，所以我知道你们是什么路数。总之，只要你们把我当完美的公主一样对待，我才不在乎自由之类的东西。”`));
		App.Events.addParagraph(node, r);
		r = [];
		r.push(Spoken(slave, `“那么，你能把我变成奴隶之类的吗？”`));

		App.Events.addParagraph(node, r);
		const contractCost = 1000;
		const cost = slaveCost(slave) - contractCost;
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`Enslave ${him}`, enslave));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金`));
		}
		responses.push(new App.Events.Result(`Contact ${his} father`, father));
		responses.push(new App.Events.Result(`Sell ${him} immediately`, sell, `这将带来${cashFormat(cost)}`));

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		App.Events.addResponses(node, responses);

		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`在你同意${girl}的提议几天后，${he}带着大包小包和手提包出现在你的顶层公寓。让你松一口气的是，${he}只是撅了撅嘴，就顺利通过了法律手续和生物识别扫描。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function father() {
			const el = new DocumentFragment();
			let r = [];
			repX(1000, "event");
			r.push(`挂断电话后，你决定把${girl}那蠢得近乎自杀的计划告诉那个小鬼的父亲。这位感激的商人感谢你的好意，并承诺把${him}禁足“两周”，似乎与他${daughter}一样天真。尽管人们会八卦你这么做是出于善心，还是因为认识到他女儿作为人类财产据称价值低劣，但商人一定会<span class="green">告诉他的同伙是前者。</span>`);
			App.Events.addNode(el, r);
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`在同意${girl}的提议几天后，${he}带着大包小包的行李和手提包出现在你的顶层公寓。${slave.slaveName}穿着${his}高跟鞋欢快地蹦跳着，急切地讲述${his}对与你在${his}新生活的期待。你的回应以一名采购代理的形式出现，他是来把${him}带走的。当他制住难以置信的${girl}时，你告诉${him}，${he}已被一家妓院买下，所以${he}很快就会有的干爹比${his}的洞能容纳的还多。${He}发出一声彻底绝望的哀嚎，但很快被套在${his}头上的结实袋子截断。`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XX", {
				minAge: 12, maxAge: 18,
				disableDisability: 1
			});
			generateSalonModifications(slave);
			slave.origin = "$He为了气$his的父亲，将$himself卖为奴隶。";
			slave.devotion = 20;
			slave.trust = 0;
			setHealth(slave, 80, 0, 0, 0, jsRandom(0, 20));
			slave.face = random(15, 70);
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
			slave.hips = random(0, 2);
			slave.butt = random(1, 4);
			slave.anus = 1;
			slave.weight = random(-20, 0);
			slave.muscles = 0;
			slave.shoulders = random(-2, 0);
			slave.intelligence = random(-50, -16);
			slave.career = "出身于上层阶级家庭";
			slave.behavioralFlaw = "arrogant";
			slave.voice = 3;
			slave.teeth = "normal";
			slave.prestige = 1;
			slave.prestigeDesc = "$He是一位旧世界富商的娇纵$daughter。许多人愿意出高价利用$him来败坏$his父亲和家族的名声。";
			slave.canRecruit = 0;

			return slave;
		}
	}
};
