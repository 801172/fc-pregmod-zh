// cSpell:ignore Lileli

App.Events.recCcsDA = class recCcsDA extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100
		];
	}

	get eventName() {
		return "CCS 天使（深色头发）";
	}

	execute(node) {
		const slave = makeSlave();
		const {
			He,
			he, his, him, himself, girl, woman,
		} = getPronouns(slave);
		let r = [];

		r.push(`在你每天的新闻下载中，作为一个小的补充信息，你看到又一个新宗教（实际上就是邪教）在自由之城中如杂草般涌现后，几乎不可避免地迎来了它的结局。即使有最有魅力的领袖，狂热的理想主义或无尽的贪婪通常都会迅速终结各种自封的教堂、寺庙和圣地。在这个案例中，邪教领袖成功地仓促逃跑了，留下了他的债权人和被欺骗的信徒。大量收债人被派出去，将"宗教场所"的内容和该男子所住的豪华公寓中的物品运走。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`Wondering what sorts of strange paraphernalia or weird sex toys the grifter might have kept himself amused with, you casually select the feed of one of the surveillance cameras that overlooks the area. And indeed, the contents of many boxes being carried out of there do have a certain perverted look to them, prompting you to zoom in — 就在这时，一个年轻漂亮、几乎一丝不挂的`);
		if (slave.actualAge >= 18) {
			r.push(`${woman}`);
		} else if (slave.actualAge >= 13) {
			r.push(`${girl}`);
		} else {
			r.push(`little ${girl}`);
		}
		r.push(`walks through the image, escorted by two repo men. Immediately directing the camera to follow ${him}, 你会看到他们扫描并记录 ${him} 就像家庭清算中的其他任何物品一样 — ${he} 一定是邪教领袖的私人奴隶。 ${He} 确实有着独特的外表，激起了你的兴趣，足以让你去奴隶市场查看 ${him} — and indeed, half an hour later ${he}'s being listed as for sale.`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这`);
		if (slave.actualAge >= 18) {
			r.push(`young ${woman}`);
		} else {
			r.push(`${girl}`);
		}
		r.push(`最恰当的描述是“天使般的”，符合西方对神话中神圣使者的典型印象。${his}有着乌黑的头发和琥珀色的眼睛，再加上乳白色的皮肤，背上纹着一对细节精美的翅膀。一整排描绘程式化性行为的图标表明${him}精通性事。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `已经有人开始为${him}出价，而且更多出价正迅速涌来。按照这类事情的惯例，你猜最终价格大约会是${cashFormat(7500)}。`, "note"));

		App.Events.addParagraph(node, r);
		const contractCost = 7500;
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
			r.push(`你在拍卖中胜出，买下了那名年轻人 ${woman} 随即直接被带到你面前。 ${He} 身穿半透明闪光长裙，被领进你的顶层公寓 — some sort of cult garb that was thrown into the sale as a bonus. It certainly looks amazing on ${him}, 但你想看看新买来的全部，于是你命令 ${him} to strip. Obediently, ${he} 将织物滑落，任其掉在地上，随后接受生物特征扫描，完成登记 ${him} as your property.`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`拍卖中胜出后，你让人立刻把年轻的 ${woman} 带到了你面前。${He} 被领进你的顶层公寓，身上穿着半透明、闪着微光的礼服——某种作为附赠品扔进拍卖的教派服装。它穿在 ${him} 身上确实美得惊人，但你想看看新买来的全部货色，于是命令 ${him} 脱掉衣服。${he} 顺从地褪下布料，任其落在地上，然后接受生物识别扫描，将 ${him} 登记为你的财产。当 ${he} 被带到你转卖 ${him} 的那家奴隶经纪人的办公室时，年轻的 ${woman} 轻轻哼了一声，仿佛在告诉 ${himself}：如果你不把 ${him} 留下来给这公寓，你的豪华顶层公寓也没那么好。`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XX", {maxAge: 22, disableDisability: 1, race: "white"});
			slave.origin = "$He曾是一个骗子邪教领袖的私人奴隶，后来他不得不抛弃$him逃走。";
			slave.devotion = random(-45, 15);
			slave.trust = random(25, 50);
			setHealth(slave, jsRandom(30, 60), undefined, undefined, 0, 0);
			slave.face = random(20, 60);
			slave.skill.vaginal = random(50, 100);
			slave.skill.anal = random(50, 100);
			slave.skill.oral = random(50, 100);
			slave.skill.whoring = random(50, 100);
			slave.skill.entertainment = 35;
			slave.boobs = random(2, 7) * 100;
			slave.natural.boobs = slave.boobs;
			slave.vagina = 2;
			slave.vaginaLube = 2;
			slave.ovaries = 1;
			slave.preg = 0;
			slave.contraceptives = 1;
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			slave.shoulders = random(-1, 1);
			slave.hips = -1;
			slave.butt = 0;
			slave.anus = 2;
			slave.weight = 0;
			slave.waist = -20;
			slave.muscles = random(10, 50);
			slave.intelligence = random(-15, 50);
			slave.career = "a dancer";
			slave.fetish = "dom";
			slave.behavioralQuirk = "sinful";
			slave.sexualFlaw = "judgemental";
			slave.custom.tattoo = "$He在$his的背上纹着一副细节精美的天使翅膀纹身。";
			slave.voice = random(2, 3);
			slave.eye.origColor = "amber";
			slave.origHColor = "black";
			slave.origSkin = "pale";
			applyGeneticColor(slave);
			slave.hLength = 40;
			slave.hStyle = "neat";
			slave.slaveName = either("Eve", "Jezebel", "Lileli", "Lilith", "Lucy", "Malicia");
			return slave;
		}
	}
};
