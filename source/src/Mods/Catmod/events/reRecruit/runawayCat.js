App.Events.recRunawayCat = class recRunawayCat extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeCats !== 0,
			() => V.projectN.techReleased !== 0,
			() => ((V.rep/400) > random(1, 100) || V.cheatMode === 1)
		];
	}

	get eventName() {
		return "逃跑的猫";
	}

	execute(node) {
		const slave = makeSlave();
		const {He, he, his, him, girl} = getPronouns(slave);
		let r = [];

		r.push(`早上来到办公桌前，你看到助理留言说有一件“紧急”事务需要处理。你挥手调出通知，发现显然有一名逃跑的奴隶在你的顶层公寓外等了一整夜。更有甚者，${he}属于集群内一位显赫的竞争对手弧区所有者——而且${he}还是只猫${girl}。据${V.assistant.name}数字化存入通知的那封字迹潦草的信上说，${his}的前主人经常殴打${him}，既出于挫败也为了取乐，而${he}找到你，是希望在定义了${his}生存的奴役生活中求得更好的日子。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`猫${girl}的独家与新奇特性使${him}成为价值非凡的奴隶，而造出${him}的基因改造确保了你在自动概览中看到的那张猫脸格外迷人，但从另一位富有的大亨手中把${him}纳入羽翼会招来一大堆麻烦。你判断最好还是别树敌太多，于是用私人电话打给了那位对手，对方几秒钟后就接了。在你解释完情况之后，这位施虐的寡头轻笑一声，承认他甚至没注意到猫${girl}的离开，并说他愿意“仅仅”以两万信用点把${him}正式卖给你。否则，他会给你一点小钱，以感谢你把逃跑者送回家。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `另一位寡头的提议是个相当沉重的${cashFormat(20000)}，不过他的猫${girl}奴隶漂亮、年轻，而且看起来训练有素。然而${He}身上仍留着长期受虐造成的几道伤疤——无论是精神上还是肉体上——而且尽管提出了自我奴役，${his}在你身边仍显得极其胆怯惊恐。`, "note"));

		App.Events.addParagraph(node, r);
		const contractCost = 20000;
		const cost = slaveCost(slave) - contractCost;
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`奴役 ${him}`, enslave));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金`));
		}
		responses.push(new App.Events.Result(`将 ${him} 归还给 ${his} 的主人`, sell, `这将带来${cashFormat(cost)}`));

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		App.Events.addResponses(node, responses);

		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`你同意另一个寡头的提议，在你们私人线路之间快速转账后，他随意地祝贺你有了新奴隶，还开着关于“二手货”的玩笑，语气中带着轻蔑与嘲弄，仿佛你只是一个捡到便宜货的下等人，随后挂断了电话。你立刻叫外面的守卫带那只胆小、战战兢兢的新猫咪${girl}上来，亲自带到你的办公室。你迫不及待地想要好好“介绍”这位新奴隶，让她在你的后宫中明白自己的位置——她将跪着，颤抖着，被你支配，被你玩弄，直到她彻底沦为你的所有物。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`你耸耸肩，告诉另一位寡头你会把${him}送回去。这位竞争对手富豪告诉你，他会送你一份小小的“礼物”以示感谢，而你挂断电话，命令一些生态建筑守卫把那只紧张的猫${girl}带到外面去。几天后，那个虐待成性的寡头履行了承诺，你发现账户里存入了一大笔钱，大约相当于那只猫${girl}的估价。这是你赚过最容易的钱。`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave(null, {minAge: 16, maxAge: 22, race: "catgirl"});
			slave.face = random(25, 75);
			slave.origin = "$He是被一位敌对的生态建筑业主生物工程改造出来的。遭受虐待后，$he逃了出来，来找你寻求庇护。";
			slave.slaveName = App.Data.misc.catSlaveNames.random();
			slave.birthName = slave.slaveName;
			slave.weight = 10;
			slave.muscles = 0;
			slave.waist = 10;
			slave.slaveSurname = "";
			slave.birthSurname = "";
			slave.career = "an orphan";
			slave.intelligenceImplant = 0;
			slave.teeth = "fangs";
			slave.devotion = random(-25, -10);
			slave.trust = random(-25, -10);
			slave.earShape = "none";
			slave.earT = "cat";
			slave.earTColor = slave.hColor;
			slave.earTNatural = 1;
			slave.tailShape = "cat";
			slave.tailColor = slave.hColor;
			slave.eye.left.pupil = "catlike";
			slave.eye.right.pupil = "catlike";
			slave.accent = 2;
			slave.canRecruit = 0;
			App.Medicine.Modification.addScar(slave, "back", "whip");
			slave.behavioralFlaw = "odd";
			return slave;
		}
	}
};
