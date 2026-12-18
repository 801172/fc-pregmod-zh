App.Events.recBlessedVirgin = class recBlessedVirgin extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100,
			() => V.seePreg !== 0
		];
	}

	get eventName() {
		return "Blessed Virgin";
	}

	execute(node) {
		const slave = makeSlave();
		const {
			He,
			he, his, him, girl, woman,
		} = getPronouns(slave);
		let r = [];

		r.push(`在你每天的新闻下载中，作为一个小的补充信息，你看到又一个新宗教（实际上就是邪教）在自由之城中如杂草般涌现后，几乎不可避免地迎来了它的结局。即使有最有魅力的领袖，狂热的理想主义或无尽的贪婪通常都会迅速终结各种自封的教堂、寺庙和圣地。在这个案例中，邪教领袖成功地仓促逃跑了，留下了他的债权人和被欺骗的信徒。大量收债人被派出去，将"宗教场所"的内容和该男子所住的豪华公寓中的物品运走。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`想知道这个骗子可能收藏了什么奇怪的器具或怪异的性玩具来取乐，你随意调出了俯瞰该区域的一台监控摄像头的画面。果然，从那里搬出的许多箱子里的东西确实带着某种变态的意味，促使你放大了画面——就在这时，一个年轻漂亮、赤身裸体且身怀六甲`);
		if (slave.actualAge >= 18) {
			r.push(`${woman}`);
		} else if (slave.actualAge >= 13) {
			r.push(`${girl}`);
		} else {
			r.push(`little ${girl}`);
		}
		r.push(`在两名收债人的押送下缓缓摇摆着走过画面。你立刻操控摄像头跟随${him}，只见他们像处理家产清算中的其他物品一样对${him}进行扫描并登记——${he}想必曾是邪教头目的私人奴隶。${He}引起了你足够的兴趣，让你去奴隶市场看看，以便更好地了解那个邪教的品味——果然，半小时后${he}就被挂牌出售了。`);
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
		r.push(`is likely a virgin, given ${his} 对被人戳弄摆弄以供展示明显感到不适，并正试图 ${his} hardest to cover ${his} shame. Quickly reading through the details, your suspicions are confirmed; ${he} is indeed a heavily pregnant virgin. Odds are high that ${he} was treated as a "Virgin Mary" 供教团使用，而且很可能会引起任何宗教物品收藏者的注意。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `已经有人开始为${him}出价，而且更多出价正迅速涌来。按照这类事情的惯例，你猜最终价格大约会是${cashFormat(10000)}。`, "note"));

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
			r.push(`你在拍卖中胜出，让人立刻把${girl}带到你面前。${He}被人搀扶着走进你的顶层公寓，身穿一袭半透明的闪光长袍——那是作为赠品搭进拍卖的某种邪教服饰。它穿在${him}身上确实美得惊人，但你想看看你新购得的全部，于是命令${him}脱光。${he}用颤抖的手将布料滑下，任其落在地上，随后接受生物特征扫描，登记${him}为你的财产。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`你在拍卖中胜出，让人立刻把年轻的${woman}带到你面前。${He}被人搀扶着走进你的顶层公寓，身穿一袭半透明的闪光长袍——那是作为赠品搭进拍卖的某种邪教服饰。它穿在${him}身上确实美得惊人，但你想看看你新购得的全部，于是命令${him}脱光。${he}用发抖的手将布料滑下，任其落在地上，随后接受生物特征扫描，登记${him}为你的财产。当${he}被带到你转卖${him}的那家奴隶经纪人的办公室时，年轻的${woman}发出一声轻轻的抽泣，仿佛在害怕${his}的未来。`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XX", {
				minAge: V.fertilityAge,
				maxAge: (V.pedoMode === 1 ? 18 : 22),
				ageOverridesPedoMode: 1, disableDisability: 1
			});
			slave.origin = "$He曾是一个新宗教的处女名义领袖，并受到其主的“赐福”。";
			slave.devotion = random(-20, 20);
			slave.trust = random(25, 50);
			setHealth(slave, jsRandom(60, 100), 0, 0, 0, 0);
			slave.face = random(20, 90);
			slave.skill.vaginal = 0;
			slave.skill.anal = 0;
			slave.skill.oral = 0;
			slave.skill.whoring = 0;
			slave.skill.entertainment = 20;
			slave.boobs = random(4, 7) * 100;
			slave.natural.boobs = slave.boobs - 100;
			slave.lactation = 1;
			slave.lactationDuration = 2;
			slave.vagina = 0;
			slave.trueVirgin = 1;
			slave.vaginaLube = 2;
			slave.ovaries = 1;
			slave.pubertyXX = 1;
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			slave.anus = 0;
			slave.weight = 0;
			slave.waist = -20;
			slave.muscles = random(-20, 10);
			slave.intelligence = random(0, 90);
			slave.career = "a missionary";
			slave.fetish = "submissive";
			slave.fetishStrength = 100;
			slave.behavioralFlaw = "devout";
			slave.sexualFlaw = "repressed";
			slave.voice = random(2, 3);
			slave.preg = 40;
			slave.pregWeek = 40;
			slave.pregType = 1;
			SetBellySize(slave);
			discoverPregnancy(slave, true);
			return slave;
		}
	}
};
