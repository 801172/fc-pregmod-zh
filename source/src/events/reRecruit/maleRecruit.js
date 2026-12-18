App.Events.recMaleRecruit = class recMaleRecruit extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks > 0,
			() => !!S.HeadGirl,
			() => S.HeadGirl.devotion > 50,
			() => S.HeadGirl.dick > 0,
		];
	}

	get eventName() {
		return "Male Recruit";
	}

	execute(node) {
		const slave = makeSlave();
		const {He, His,
			he, his, him, himself} = getPronouns(slave);
		const {title: Master} = getEnunciation(slave);
		const {he2, him2} = getPronouns(S.HeadGirl || {pronoun: 1}).appendSuffix("2");
		const title = (V.PC.title !== 0) ? `Sir` : `Ma'am`;
		let r = [];
		r.push(`你的女主管悄悄给你传信，说${he2}可能为你找到了一个奴隶。${S.HeadGirl.slaveName}随即把一名雌雄莫辨的年轻人领进你的办公室。${He}打扮得像个女孩，举止也像女孩。${He}看上去非常年轻，像个放荡的派对女孩。当${he}看到你时，${He}紧张地咬着${his}嘴唇，并向${S.HeadGirl.slaveName}寻求指引。${S.HeadGirl.slaveName}安抚地朝${him}点点头，于是${he}解释了${himself}。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(Spoken(slave, `"${title}，我叫${slave.slaveName}。我……嗯，大概是觉得无聊吧。我去夜店、喝醉、跟男人上床，可就是有点无聊。我以为到了${num(slave.actualAge)}岁会不一样，但那是几个月前的事了，嗯，什么都没变。我看到了${S.HeadGirl.slaveName}，${he2}那么美，还跟我一样有鸡巴；${he2}看起来对${he2}在做的事、对自己是什么样的人都那么自信。我跟${him2}聊过，${he}说${he2}是你的女班长……我想成为${him2}那样的人。我能当你的奴隶吗？我会很乖的，我挺会吸鸡巴什么的。"`));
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
			r.push(`你严厉地命令${him}称呼你为${properMaster()}，只有在得到允许时才能提问，并且脱光衣服。${He}看向${S.HeadGirl.slaveName}，但${S.HeadGirl.slaveName}回以${his}毫无怜悯的目光，并让${him}照你说的做。${slave.slaveName}突然露出恐惧的神色，脱掉了衣服。${he}盯着地板，浑身发抖，${His}的阴茎完全软垂着。当你的检查沿着${his}的身体来到${his}的肛门时，${he}突然紧张起来。`);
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
			r.push(`你的回答以一名采购代理人的形式出现，他是来带走 ${him} 的。当他制服这个难以置信的婊子时，你告诉 ${him}，${he} 已被一家妓院买下，所以在 ${he} 年纪太大而退休之前，${he} 会被操大约 70,000 次，因此 ${he} 大可以放心 ${he} 不会无聊了。${He} 发出一声彻底的绝望哀号，很快被套在 ${his} 头上的结实袋子截断。`);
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
			const slave = GenerateNewSlave("XY", pram);
			slave.origin = "$He为摆脱无聊的生活，把$himself作为奴隶献给你。";
			slave.career = "a party girl";
			slave.birthWeek = random(8, 16);
			slave.devotion = random(25, 45);
			slave.trust = random(25, 45);
			setHealth(slave, jsRandom(0, 20), undefined, undefined, undefined, 0);
			slave.anus = 0;
			slave.skill.oral = 15;
			slave.skill.anal = 0;
			slave.piercing.ear.weight = 1;
			slave.piercing.nose.weight = 1;
			slave.piercing.eyebrow.weight = 1;
			slave.piercing.navel.weight = 1;
			slave.behavioralFlaw = "arrogant";
			generateSalonModifications(slave);
			slave.hStyle = "fashionable for a Free Cities trap, long, with the right half shaved";
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			return slave;
		}
	}
};
