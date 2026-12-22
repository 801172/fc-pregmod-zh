App.Events.recRepoNanny = class recRepoNanny extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100
		];
	}

	get eventName() {
		return "回收保姆";
	}

	execute(node) {
		const slave = makeSlave();
		const {he, his, him, woman} = getPronouns(slave);
		const {title: Master} = getEnunciation(slave);
		let r = [];

		r.push(`早上来到办公桌前，你看到助理在一家专业资产回收公司的通讯中标记了一项有趣的报价供你查看。自由城市的生活就是这样，在不断变化的本地和全球现实中总有赢家和输家……当有人陷入困境时，回收人员就开始工作。他们面无表情，冷酷无情，连一丝同情的影子都看不到，径直闯入债务人的家中，将那些无力偿还债务的人的财产一一搜刮殆尽——有时，这些被扣押的资产中，甚至包括一些极为诱人的“商品”，比如一两个被锁链束缚、赤身裸体、浑身湿透、满脸泪水的奴隶。他们的身体被鞭打至血肉模糊，皮肉翻卷，却依旧被迫跪在地上，双手被紧紧绑在身后，口中塞着浸透了汗水和泪水的布条，任人处置。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`公司当前的出售标的是从一位女商人的公寓里带走的——她属于弧光城较高收入阶层，最近由于自由城市领地之外发生的一些不幸事件而时运逆转。档案没有说明具体是什么——自然灾害、掠夺者、商业竞争或其他什么——但有一点可以肯定，她眼下正陷入财务困境。这一切都意味着她的奴隶保姆成了可以随意带走的对象，如今正等待转售。由于${his}女主人从未对该奴隶有过任何性方面的兴趣，这位年轻的${woman}实际上还是处女，并且习惯了只需照看孩子的相对安逸生活。而这一切在一夜之间结束，让${him}对自己的${his}未来相当恐惧……`);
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
			r.push(Spoken(slave, `“${Master}，我——呃……需要我做什么？我很会带孩子，而且……而且我会唱歌。还有，我——”`));
			r.push(`${his}声音中恐惧的颤抖告诉你，${he}非常害怕你可能为${him}安排了什么。你挥手打断奴隶惊恐的絮叨，告诉${him}，你会在想的时候决定怎么处置${him}。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XX", {minAge: 20, maxAge: 25, disableDisability: 1});
			slave.origin = "$He在被卖给您之前是一名保姆。";
			slave.devotion = random(25, 50);
			slave.trust = random(-50, -25);
			setHealth(slave, jsRandom(30, 60), undefined, undefined, 0, 20);
			slave.face = random(0, 60);
			slave.skill.vaginal = 0;
			slave.skill.anal = 0;
			slave.skill.oral = 0;
			slave.skill.entertainment = random(15, 40);
			slave.skill.whoring = 0;
			slave.boobs = random(3, 8) * 100;
			slave.natural.boobs = slave.boobs;
			slave.vagina = 0;
			slave.vaginaLube = 1;
			slave.labia = 1;
			slave.ovaries = 1;
			slave.preg = 0;
			slave.contraceptives = 1;
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			slave.hips = random(-1, 0);
			slave.butt = 0;
			slave.anus = 0;
			slave.weight = random(-80, 20);
			slave.muscles = random(0, 15);
			slave.shoulders = random(-1, 1);
			slave.intelligence = random(-50, 50);
			slave.career = "a nanny";
			slave.fetish = "submissive";
			slave.behavioralQuirk = "adores women";
			slave.sexualQuirk = "caring";
			return slave;
		}
	}
};
