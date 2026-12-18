App.Events.recStarvingArtist = class recStarvingArtist extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.rep > 500
		];
	}

	get eventName() {
		return "Starving Artist";
	}

	execute(node) {
		const slave = makeSlave();
		const {He, he, his, him, woman} = getPronouns(slave);
		const {himselfA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		let r = [];

		r.push(`${capFirstChar(V.assistant.name)}提醒你，有一名恳求者来到了顶层公寓门口。源源不断的抱有希望的人出现在你门前，而${V.assistant.name}通过筛选他们，使${himselfA}变得不可或缺。少数几类总会被放行的申请者之一，是出于某种原因愿意沦为奴隶的人；站在你面前的这个古怪家伙正是这样一个${woman}。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(Spoken(slave, `“我们将一起做的事会被载入史册，”`));
		r.push(`${he}滔滔不绝地说着，在你的办公室里转着圈、踮着脚来回舞动。然而当你询问你们究竟要一起做什么时，${he}能给你的只有一大通含糊的艺术空谈。最后，你从${him}那里只能明白一件事：${he}把奴役视为创造性自我表达的终极形式。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`${He}显得颇为古怪，但并不难看。至少，${he}不太可能是个放在顶层公寓里会让人觉得无聊的奴隶。`);

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const contractCost = 1000;
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`Enslave ${him}`, enslave));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金`));
		}
		App.Events.addResponses(node, responses);

		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`${He}优雅地旋转并摆出造型，生物识别扫描仪一丝不苟地记录下${his}的每一个特征，认定其不属于一个人，而属于一件人类财产。${He}似乎有点失望，因为${he}没有机会练习${his}的书法，但仍然按下${his}的生物识别签名，以证明${his}自愿为奴的真实性。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave(null, {
				minAge: 18, maxAge: 42, disableDisability: 1, race: "nonslave"
			});
			generateSalonModifications(slave);
			slave.origin = "$He出于对$his艺术“技艺”的执着，将$himself献给你为奴。";
			slave.boobs = random(4, 6) * 50;
			slave.natural.boobs = slave.boobs;
			slave.weight = -20;
			slave.natural.height = random(160, 200);
			slave.height = Height.forAge(slave.natural.height, slave);
			slave.face = random(15, 100);
			slave.butt = random(1, 2);
			slave.lips = 0;
			slave.devotion = random(25, 45);
			slave.trust = random(25, 45);
			slave.career = "an artist";
			setHealth(slave, jsRandom(-60, -50), undefined, undefined, undefined, 0);
			slave.intelligence = random(16, 50);
			slave.skill.entertainment = 40;
			slave.intelligenceImplant = 0;
			slave.behavioralFlaw = "odd";
			slave.fetish = "humiliation";
			return slave;
		}
	}
};
