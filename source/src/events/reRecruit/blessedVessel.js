App.Events.recBlessedVessel = class recBlessedVessel extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100,
			() => V.seePreg !== 0,
			() => V.seeHyperPreg === 1
		];
	}

	get eventName() {
		return "Blessed Vessel";
	}

	execute(node) {
		const slave = makeSlave();
		const {
			He,
			he, his, him, girl, woman
		} = getPronouns(slave);
		let r = [];

		r.push(`在你每天的新闻下载中，作为一个小的补充信息，你看到又一个新宗教（实际上就是邪教）在自由之城中如杂草般涌现后，几乎不可避免地迎来了它的结局。即使有最有魅力的领袖，狂热的理想主义或无尽的贪婪通常都会迅速终结各种自封的教堂、寺庙和圣地。在这个案例中，邪教领袖成功地仓促逃跑了，留下了他的债权人和被欺骗的信徒。大量收债人被派出去，将"宗教场所"的内容和该男子所住的豪华公寓中的物品运走。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`想知道这个骗子可能收藏了哪些古怪器具或怪异性玩具来取乐，你随意调出了俯瞰该区域的一台监控摄像头的画面。果然，从那里搬出的许多箱子里的东西确实带着某种变态气息，促使你放大画面——就在这时，一个怀胎怀得惊人、腹部大得不堪入目的身体……`);
		if (slave.actualAge >= 18) {
			r.push(`${woman}`);
		} else if (slave.actualAge >= 13) {
			r.push(`${girl}`);
		} else {
			r.push(`little ${girl}`);
		}
		r.push(`被几个收债人推着，缓缓穿过画面。你立刻让摄像头跟随${him}，看到他们像处理家庭清算中的其他物品一样对${him}进行扫描和登记——${he}一定曾是邪教领袖用于宗教仪式的奴隶。${He}引起了你的兴趣，让你去奴隶市场查看一番，以便更好地了解那个邪教的品味——果然，半小时后${he}就被挂牌出售了。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这`);
		if (slave.actualAge >= 18) {
			r.push(`young ${woman}`);
		} else if (slave.actualAge >= 13) {
			r.push(`${girl}`);
		} else {
			r.push(`child`);
		}
		r.push(`身体状况不太好，这也情有可原——毕竟已怀胎到快要撑破衣服的地步，而且对当前局势毫无察觉。 ${He} 很可能不过是一个牺牲品，充当他们主上降临世间的通道; 换句话说，不过是个借口，好把你灌满 ${girl} up with fertility drugs and fuck ${him} ridiculously pregnant before your followers while they shout praise to the heavens to every load of cum. Going by how distinctly you can see the life inside ${him} pushing against the thinning walls of ${his} abdomen, ${he}'很可能随时会生产，或者炸成一堆啼哭的婴儿，那些想廉价买下一份未来前途的人也并非没注意到这一点。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `已经有人开始为${him}出价，而且更多出价正迅速涌来。按照这类事情的惯例，你猜最终价格大约会是${cashFormat(5000)}。`, "note"));

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const contractCost = 5000;
		const cost = slaveCost(slave) - contractCost;
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`Enslave ${him}`, enslave));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金`));
		}
		responses.push(new App.Events.Result(`Sell ${him} immediately`, sell, `这将带来${cashFormat(cost)}`));
		App.Events.addResponses(node, responses);

		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`在拍卖中胜出后，你让人立刻把${girl}带到了你面前。${He}被完全赤裸地推进你的顶层公寓，让你一览${his}那洞穴般的阴道，以及它如何勉强抑制住即将倾泻到你地板上的生命洪流。思忖着这是否值得，你让${him}接受生物特征扫描，将${him}以及${his}腹中即将出生的后代登记为你的财产。`);
			newSlave(slave); // silent
			App.Events.addNode(el, r);
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`在拍卖中胜出后，你让人立刻把${girl}带到了你面前。${He}被完全赤裸地推进你的顶层公寓，让你一览${his}那洞穴般的阴道，以及它如何勉强抑制住即将倾泻到你地板上的生命洪流。思忖着这是否值得，你让${him}接受生物特征扫描，将${him}以及${his}腹中即将出生的后代登记为你的财产。采购代理人看到${him}时呻吟了一声，对于要把${him}推到买下${him}的批量繁殖者那里所需花费的力气并不热衷。`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XX", {
				minAge: V.fertilityAge,
				maxAge: (V.pedoMode === 1 ? 18 : 22),
				ageOverridesPedoMode: 1, disableDisability: 1
			});
			slave.origin = "$He是一个新宗教的圣器，被他们的主“赐福”以繁衍祂的仆人。";
			setHealth(slave, 100, 0, 0, 0, 0);
			slave.face = random(20, 90);
			slave.boobs = random(4, 7) * 300;
			slave.lactation = 1;
			slave.lactationDuration = 2;
			slave.vagina = 10;
			slave.vaginaLube = 2;
			slave.ovaries = 1;
			slave.pubertyXX = 1;
			slave.preg = 43;
			slave.pregWeek = 40;
			slave.pregType = 50;
			slave.bellySag = 100;
			slave.bellySagPreg = 100;
			SetBellySize(slave);
			discoverPregnancy(slave, true);
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			slave.weight = 90;
			slave.muscles = random(-100, -50);
			slave.career = "a breeder";
			applyMindbroken(slave, slave.intelligence);
			return slave;
		}
	}
};
