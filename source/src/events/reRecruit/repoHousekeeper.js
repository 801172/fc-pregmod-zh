App.Events.recRepoHousekeeper = class recRepoHousekeeper extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100
		];
	}

	get eventName() {
		return "回收房屋清洁工";
	}

	execute(node) {
		const slave = makeSlave();
		const {He, he, his, him, girl, woman} = getPronouns(slave);
		const {title: Master} = getEnunciation(slave);
		let r = [];

		r.push(`早上来到办公桌前，你看到助理在一家专业资产回收公司的通讯中标记了一项有趣的报价供你查看。自由城市的生活就是这样，在不断变化的本地和全球现实中总有赢家和输家……当有人陷入困境时，回收人员就开始工作。他们面无表情，冷酷无情，连一丝同情的影子都看不到，径直闯入债务人的家中，将那些无力偿还债务的人的财产一一搜刮殆尽——有时，这些被扣押的资产中，甚至包括一些极为诱人的“商品”，比如一两个被锁链束缚、赤身裸体、浑身湿透、满脸泪水的奴隶。他们的身体被鞭打至血肉模糊，皮肉翻卷，却依旧被迫跪在地上，双手被紧紧绑在身后，口中塞着浸透了汗水和泪水的布条，任人处置。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`目前公司提供的销售优惠来自一个大学兄弟会——显然，虽然你在你的摩天大楼里就读于一所相当 prestigious 的大学，但这并不意味着这些男生在金钱管理方面懂得什么。太多的聚会和随意的消费让一名资产回收官登上了他们的门，很快便带着其中的一件最近的购买品离开了——一个漂亮的女奴隶，她同时担任整个一群好色学生的管家和性奴。${He}看起来很可爱，而且似乎训练有素，不过现在似乎有点疲惫，因为前任主人${his}让${him}经历了多次多人性交。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `回收公司不会长期持有资产，他们只想尽快榨取新现金——这使得这成为个绝佳的机会，因为这位年轻的${woman}被定价得极其低廉。只需付出${cashFormat(2500)}，就能从他们手中夺走${him}，仿佛那只是件可以随手丢弃的破烂。`, "note"));

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const contractCost = 2500;
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`奴役 ${him}`, enslave));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金`));
		}
		App.Events.addResponses(node, responses);

		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`你敲了几下键盘，将款项电汇给回收公司，然后等待${his}送达。被安保人员带进你的顶层公寓后，与${him}相关的法律手续和生物特征扫描很快就顺利办妥，没有太多麻烦。在提示成功登记为你的财产的提示音响起后，${slave.slaveName}朝你走来，顺从地低下${his}头，问道：`);
			r.push(Spoken(slave, `“${Master}，我在你家里要负责的新任务是什么？我是只管打扫，还是会有……别的事情让我做？”`));
			r.push(`${his}声音中急切的颤抖告诉你，${he}想到被使用就十分兴奋，所以你告诉${him}，这一切都取决于${he}是不是个好${girl}……`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XX", {minAge: 18, maxAge: 23, disableDisability: 1});
			generateSalonModifications(slave);
			slave.origin = "$He曾是兄弟会房屋的管家和**性玩具**，后来被收债人收走并卖给了你。";
			slave.devotion = random(25, 50);
			slave.trust = random(25, 50);
			setHealth(slave, jsRandom(30, 60), undefined, undefined, 0, 10);
			slave.face = random(0, 60);
			slave.skill.vaginal = 15;
			slave.skill.anal = 15;
			slave.skill.oral = 15;
			slave.skill.entertainment = 15;
			slave.skill.whoring = 15;
			slave.boobs = random(3, 8) * 100;
			slave.natural.boobs = slave.boobs;
			slave.vagina = random(1, 2);
			slave.vaginaLube = 1;
			slave.labia = 1;
			slave.ovaries = 1;
			slave.preg = 0;
			slave.contraceptives = 1;
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			slave.hips = random(-1, 0);
			slave.butt = 0;
			slave.anus = random(1, 2);
			slave.weight = random(-50, 0);
			slave.muscles = random(0, 15);
			slave.shoulders = random(-1, 1);
			slave.intelligence = random(-50, 50);
			slave.career = "a slave";
			slave.fetish = "submissive";
			slave.behavioralQuirk = "insecure";
			slave.sexualQuirk = "caring";
			return slave;
		}
	}
};
