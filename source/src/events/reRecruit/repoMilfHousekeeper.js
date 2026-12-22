App.Events.recRepoMilfHousekeeper = class recRepoMilfHousekeeper extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100
		];
	}

	get eventName() {
		return "回收 MILF 房屋清洁工";
	}

	execute(node) {
		const slave = makeSlave();
		const {He, he, his, him, woman} = getPronouns(slave);
		const {title: Master} = getEnunciation(slave);
		let r = [];

		r.push(`早上来到办公桌前，你看到助手在本地一所大学的通讯中标记了一项有趣的提议供你查看。自由城的生活就是这样，在不断变化的本地和全球现实中总有赢家和输家，而那些赢家往往在血与汗中脱颖而出。这次不同寻常的是，这项提议似乎来自自由城中罕见的赢家之一，一个在权力与欲望的漩涡中游刃有余的人。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`目前的促销活动来自其中一个摩天大楼中最古老的大学兄弟会宿舍——据说，这个兄弟会的一个富裕校友向目前的兄弟会成员捐赠了一大笔资金。几次去奴隶市场之后，兄弟会宿舍几乎充满了新鲜、娇嫩的女奴隶。然而，所有这些新来的奴隶几乎没有给兄弟会宿舍最古老的设施留下空间——一位年长的女奴隶，她几代以来既是管家，也是供一些好色学生的泄欲工具。 ${He}很漂亮，多年来也接受了良好的训练，只是因为 ${his}几十年来作为兄弟会成员的性出口而略显疲惫，她的身体早已被无数的性交和羞辱折磨得满是淤青和血痕，阴户被反复地抽打和插入，汗水和精液浸透了她的肌肤，她只能跪在地上，用颤抖的双手捧着主人的脚，低声哀求着下一轮的折磨。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `兄弟们不想长期留着${him}，他们已经被新买的一大批货迷住了——这倒是个不错的机会，因为那位中年${woman}的定价相当低。只需${cashFormat(2500)}就能从他们手里买下${him}。`, "note"));

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const contractCost = 1000;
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
			r.push(`你敲了几下键盘，将款项电汇给兄弟会会所，然后等待${his}送达。被安保人员带进你的顶层公寓后，与${him}相关的法律手续和生物特征扫描很快就顺利办妥，没有太多麻烦。在提示成功登记为你的财产的提示音响起后，${slave.slaveName}朝你走来，顺从地低下${his}头，问道：`);
			r.push(Spoken(slave, `“${Master}，我在你家里要负责的新任务是什么？我是只管打扫，还是会有……别的事情让我做？”`));
			r.push(`${his}声音中急切的颤抖告诉你，${he}对被使用的念头感到相当兴奋，因此你告诉${him}，一切都取决于${he}是否是个好的 MILF。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XX", {
				minAge: 35, maxAge: 43,
				ageOverridesPedoMode: 1, disableDisability: 1
			});
			slave.origin = "$He 曾是兄弟会房屋的管家和性玩具，后来被更年轻的奴隶取代，并被卖给了你。";
			slave.devotion = random(25, 50);
			slave.trust = random(25, 50);
			setHealth(slave, jsRandom(30, 60), undefined, undefined, 0, 20);
			slave.face = random(0, 60);
			slave.skill.vaginal = 15;
			slave.skill.anal = 25;
			slave.skill.oral = 25;
			slave.skill.entertainment = 25;
			slave.skill.whoring = 25;
			slave.boobs = random(3, 8) * 100;
			slave.natural.boobs = slave.boobs;
			slave.vagina = random(1, 2);
			slave.vaginaLube = 1;
			slave.labia = 1;
			slave.ovaries = 1;
			slave.preg = 0;
			slave.contraceptives = 1;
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
