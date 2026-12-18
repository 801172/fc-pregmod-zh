App.Events.recFemaleRecruit = class recFemaleRecruit extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => !!S.HeadGirl,
			() => S.HeadGirl.devotion > 50,
			() => S.HeadGirl.skill.entertainment >= 100,
		];
	}

	get eventName() {
		return "Female Recruit";
	}

	execute(node) {
		const slave = makeSlave();
		const {
			He,
			he, his, him, himself, girl,
		} = getPronouns(slave);
		const {title: Master} = getEnunciation(slave);
		const {he2, him2} = getPronouns(S.HeadGirl || {pronoun: 1}).appendSuffix("2");
		const title = (V.PC.title !== 0) ? `Sir` : `Ma'am`;
		let r = [];
		r.push(`你的首席女奴悄悄给你发来消息，说 ${he2} 可能为你找到了一个奴隶。${S.HeadGirl.slaveName} 随即把一名 ${girl} 领进你的办公室。${He} 看起来非常年轻，像个放荡的派对 ${girl}。当 ${he} 看到你时，${He} 紧张地咬着 ${his} 嘴唇，并望向 ${S.HeadGirl.slaveName} 寻求指引。${S.HeadGirl.slaveName} 向 ${him} 安慰地点了点头，于是 ${he} 解释了 ${himself}。`);
		App.Events.addParagraph(node, r);
		r = [];

		r.push(Spoken(slave, `“${title}，我叫 ${slave.slaveName}。我，呃，大概是无聊吧。我去夜店，喝醉，跟男人上床，可就是有点无聊。我以为满 ${num(slave.actualAge)} 岁时会不一样，但那已经是几个月前的事了，嗯，什么都没变。我看到了 ${S.HeadGirl.slaveName}，${he2} 那么优雅美丽，${he2} 对 ${he2} 在做的事和 ${he2} 是谁都显得那么自信，我和 ${him2} 聊了聊，${he2} 说 ${he2} 是你的首席女奴，而且……我想成为像 ${him2} 那样的人。我能做你的奴隶吗？我会表现好的，我很会吸鸡巴什么的。”`));
		r.push(`${He}对性奴役似乎有点天真，但没必要告诉${him}这件事。`);
		App.Events.addParagraph(node, r);

		const contractCost = 1000;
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
			r.push(`你迅速且顺利地办完法律手续和生物特征扫描。${slave.slaveName}紧张地在${his}的脚跟上颠来颠去。最终${he}鼓起${his}勇气问道，`);
			if (App.Data.clothes.get(S.HeadGirl.clothes).exposure <= 3) {
				r.push(Spoken(slave, `"我能像${S.HeadGirl.slaveName}一样拥有${S.HeadGirl.clothes}吗？"`));
			} else {
				r.push(Spoken(slave, `"我可以和 ${S.HeadGirl.slaveName} 一起工作吗？"`));
			}
			r.push(`你严厉地告诉${him}要称呼你为${properMaster()}，只有在得到许可时才能提问，并且脱掉衣服。${He}看向${S.HeadGirl.slaveName}，但${S.HeadGirl.slaveName}回以${his}目光，毫无怜悯，并告诉${him}照你说的做。${slave.slaveName}突然露出恐惧的神色，脱下了衣服。当你的检查沿着${his}的身体到达${his}肛门时，${he}突然紧张起来。`);
			r.push(Spoken(slave, `“我、我要做、做后面那些事吗，${Master}？”`));
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`你迅速且顺利地办完法律手续和生物特征扫描。${slave.slaveName}紧张地在${his}的脚跟上颠来颠去。最终${he}鼓起${his}勇气问道，`);
			if (App.Data.clothes.get(S.HeadGirl.clothes).exposure <= 3) {
				r.push(Spoken(slave, `"我能像${S.HeadGirl.slaveName}一样拥有${S.HeadGirl.clothes}吗？"`));
			} else {
				r.push(Spoken(slave, `"我可以和 ${S.HeadGirl.slaveName} 一起工作吗？"`));
			}
			r.push(`你的回应以一名采购代理人的形式出现，他是来带走${him}的。当他制住难以置信的${girl}时，你告诉${him}，${he}已经被一家妓院买下，所以${he}会被操大约70,000次，直到${he}年纪太大而退休，因此${he}可以确定${he}不会无聊。${He}发出一声彻底绝望的哀嚎，但很快被套在${his}头上的结实袋子截断。`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const pram = new GenerateNewSlavePram();
			pram.minAge = (V.pedoMode === 1 ? 11 : 16);
			pram.maxAge = 19;
			pram.ageOverridesPedoMode = 1;
			pram.disableDisability = 1;
			pram.race = "nonslave";
			const slave = GenerateNewSlave("XX", pram);
			slave.origin = "$He为摆脱无聊的生活，把$himself作为奴隶献给你。";
			slave.career = "a party girl";
			slave.birthWeek = random(8, 16);
			slave.devotion = random(25, 45);
			slave.trust = random(25, 45);
			setHealth(slave, jsRandom(0, 20), undefined, undefined, undefined, 0);
			slave.anus = 0;
			slave.vagina = 1;
			slave.skill.vaginal = 15;
			slave.skill.oral = 15;
			slave.skill.anal = 0;
			slave.piercing.ear.weight = 1;
			slave.piercing.nose.weight = 1;
			slave.piercing.eyebrow.weight = 1;
			slave.piercing.navel.weight = 1;
			slave.behavioralFlaw = "arrogant";
			if (["apathetic", "hates oral", "repressed"].includes(slave.sexualFlaw)) {
				slave.sexualFlaw = "none";
			}
			slave.energy = random(60, 90);
			// TODO: make sexual orientation dependent on HG appearance?
			slave.attrXX = random(60, 90);
			slave.attrXY = random(60, 90);
			generateSalonModifications(slave);
			slave.hStyle = "undercut";
			// Replaced custom hairstyle with a near-identical standard one that plays nice with images. Original custom hairstyle below.
			// slave.hStyle = "fashionable for a Free Cities girl, long, with the left half shaved";
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			return slave;
		}
	}
};
