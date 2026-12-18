// cSpell:ignore Liel

App.Events.recCcsAngel = class recCcsAngel extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100
		];
	}

	get eventName() {
		return "CCS Angel";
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
		r.push(`你好奇那个骗子可能收藏了什么样的古怪器具或怪异性玩具来自娱自乐，便随手调出俯瞰该区域的其中一台监控摄像头的画面。果然，从那里搬出的许多箱子里的东西确实透着一股变态气息，促使你放大画面——就在这时，一个漂亮、年轻、几乎赤裸的`);
		if (slave.actualAge >= 18) {
			r.push(woman);
		} else if (slave.actualAge >= 13) {
			r.push(girl);
		} else {
			r.push(`little ${girl}`);
		}
		r.push(`人走过画面，由两名回收人员押送着。你立刻让摄像头跟随${him}，看到他们像处理家产清算中的其他物品一样对${him}进行扫描并登记——${he}一定是那个邪教首领的私人奴隶。${He}确实外貌独特，激起了你的兴趣，让你到奴隶市场查找${him}——果然，半小时后，${he}就被挂牌出售了。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这`);
		if (slave.actualAge >= 18) {
			r.push(`young ${woman}`);
		} else {
			r.push(girl);
		}
		r.push(`最恰当的描述是‘天使般的’，符合西方对神话中神圣使者的刻板印象。${he}金发碧眼、肌肤乳白，在${his}背上纹了一对细节精美的翅膀。旁边两个并排樱桃的小图标也表明${him}完全是处女。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `已经有人开始为${him}出价，而且更多出价正迅速涌来。按照这类事情的惯例，你猜最终价格大约会是${cashFormat(5000)}。`, "note"));

		App.Events.addParagraph(node, r);
		const contractCost = 5000;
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
			r.push(`你在拍卖中胜出，立刻让人把年轻的${woman}带到你面前。${He}身穿半透明流光长裙，被领进你的顶层公寓——那是某种邪教服饰，作为附赠品被一并加入拍卖。这身衣服穿在${him}身上确实惊艳，但你想看清自己新到手的所有物的全貌，于是命令${him}脱掉。${he}顺从地滑下布料，任其落到地上，然后接受生物特征扫描，将${him}登记为你的财产。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`你在拍卖中胜出，立刻让人把年轻的${woman}带到你面前。${He}身穿半透明流光长裙，被领进你的顶层公寓——那是某种邪教服饰，作为附赠品被一并加入拍卖。这身衣服穿在${him}身上确实惊艳，但你想看清自己新到手的所有物的全貌，于是命令${him}脱掉。${he}顺从地滑下布料，任其落到地上，然后接受生物特征扫描，将${him}登记为你的财产。当${he}被带到你转卖${him}的那位奴隶经纪人的办公室时，年轻的${woman}叹了口气，为${he}不能作为你的所有物留在这座你称之为己有的豪华顶层公寓里而难过。`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XX", {maxAge: 24, disableDisability: 1, race: "white"});
			slave.origin = "$He曾是一个骗子邪教领袖的私人奴隶，后来他不得不抛弃$him逃走。";
			slave.devotion = random(25, 50);
			slave.trust = random(25, 50);
			setHealth(slave, jsRandom(30, 60), undefined, undefined, 0, 0);
			slave.face = random(25, 100);
			slave.skill.vaginal = 0;
			slave.skill.anal = 0;
			slave.skill.oral = 35;
			slave.skill.whoring = 0;
			slave.skill.entertainment = 35;
			slave.boobs = random(2, 7) * 100;
			slave.natural.boobs = slave.boobs;
			slave.vagina = 0;
			slave.trueVirgin = 1;
			slave.vaginaLube = 1;
			slave.ovaries = 1;
			slave.preg = 0;
			slave.contraceptives = 1;
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			slave.shoulders = random(-1, 1);
			slave.hips = -1;
			slave.butt = 0;
			slave.anus = 0;
			slave.weight = 0;
			slave.waist = -20;
			slave.muscles = random(10, 50);
			slave.intelligence = random(-15, 50);
			slave.career = "a dancer";
			slave.fetish = "submissive";
			slave.behavioralFlaw = "devout";
			slave.sexualFlaw = "idealistic";
			slave.custom.tattoo = "$He在$his的背上纹着一副细节精美的天使翅膀纹身。";
			slave.voice = 3;
			slave.eye.origColor = "blue";
			slave.origHColor = "blonde";
			slave.origSkin = "pale";
			applyGeneticColor(slave);
			slave.hLength = 40;
			slave.hStyle = "neat";
			slave.slaveName = either("Angel", "Angelica", "Gabriela", "Layla", "Liel", "Seraph");
			return slave;
		}
	}
};
