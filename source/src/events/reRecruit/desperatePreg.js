App.Events.recDesperatePreg = class recDesperatePreg extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => !FutureSocieties.isActive('FSRestart')
		];
	}

	get eventName() {
		return "绝望的怀孕";
	}

	execute(node) {
		const slave = makeSlave();
		const {
			He,
			he, his, him, himself, woman,
		} = getPronouns(slave);
		const title = (V.PC.title !== 0) ? `Sir` : `Ma'am`;
		let r = [];
		r.push(`一名年轻的 ${woman} 来到你的顶层公寓参加面谈。你接受了 ${his} 想见你的请求，因为 ${he} 做出了不寻常的举动：承诺只要你肯接见 ${him}，就把 ${himself} 卖给你。当 ${he} 进来时，这种古怪行为的原因就清楚了。${He} 穿着破旧的衣裳，明显身体不健康，而且肚子大得惊人，怀有身孕。${he} 没有站在你的办公桌前，而是跪了下来，在 ${he} 说话时盯着地板。`);

		r.push(Spoken(slave, `“${title}，我真的快撑不住了。我知道奴隶的孩子一出生就得被扔进孤儿院，但我现在在街上，又饿又病，怕自己会流产。你能不能把我抓去当奴隶，${title.toLowerCase()}？我虽然沦落到这地步，但……我还算有点姿色，而且……我知道有些男人特别喜欢怀孕的女奴。我的屁股——你不会相信，我听说如果一个奴隶的屁股紧，价钱更高，而我那里从没被碰过，还很紧。我还开始分泌奶水了，味道有点腥，黏糊糊的，流到大腿上。我知道我最后还得把孩子扔掉，反正也没人要。我想，这就是全部了。”`));
		r.push(`${He}在${he}说话时默默哭泣，但${he}足够勇敢，能说完${his}那番简短的话。`);
		App.Events.addParagraph(node, r);

		const contractCost = 1000;
		const cost = slaveCost(slave) - contractCost;
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`奴役 ${him}`, enslave));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金`));
		}
		responses.push(new App.Events.Result(`立即卖掉${him}`, sell, `这将带来${cashFormat(cost)}`));

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		App.Events.addResponses(node, responses);

		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`${He} 配合着，生物识别扫描仪一丝不苟地记录下 ${his} 每一处细节都不属于一个人，而属于一件人类财产。 ${He} 愿意地放置 ${his} 生物特征签名，以证明……的真实性 ${his} 自愿奴役。这个过程以一种明显的反高潮结束：${he} 现在是你的奴隶之一了。${He} 看起来几乎放松，仿佛 ${he} 现在感到平静了。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`${He}配合着，生物识别扫描仪一丝不苟地记录下${his}的每一个细节，将其归为一件人类财产，而非一个人。${He}自愿留下${his}生物识别签名，以证明${his}自愿为奴属实。然而，当买家的代理人前来带走${him}时，${he}却害怕起来。`);
			r.push(Spoken(slave, `"他、他们会伤、伤害我的宝宝吗？"`));
			r.push(`${he} asks plaintively. You tell ${him} no, ${he}'已经被一个奴隶奶场买下。 ${He}'ll be permitted to carry ${his} pregnancy to term, since it'll enhance ${his} milk production; 而在那之后的几周内, ${he}'ll be impregnated again. And again.`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const pram = new GenerateNewSlavePram();
			pram.ageOverridesPedoMode = 1;
			pram.disableDisability = 1;
			pram.race = "nonslave";
			if (V.pedoMode === 1) {
				pram.minAge = V.fertilityAge;
			} else if (V.minimumSlaveAge < 18) {
				pram.minAge = Math.min(25, V.fertilityAge);
				pram.maxAge = Math.max(30, pram.minAge + 1);
			} else {
				pram.minAge = 25;
				pram.maxAge = 30;
			}
			const slave = GenerateNewSlave("XX", pram);
			generateSalonModifications(slave);
			slave.origin = "$He 因担心街头生活危及 $his 的孕期，将 $himself 卖为奴隶。";
			slave.devotion = random(0, 15);
			slave.trust = random(0, 15);
			slave.boobs += 100;
			slave.lactation = 1;
			slave.lactationDuration = 2;
			slave.butt++;
			slave.vagina = 1;
			slave.anus = 0;
			slave.skill.anal = 0;
			slave.face = normalRandInt(50, 50, 10, 95);
			slave.fetish = "none";
			slave.fetishKnown = 0;
			slave.preg = random(30, 39);
			slave.pregType = 1;
			slave.pregWeek = slave.preg;
			SetBellySize(slave);
			discoverPregnancy(slave, true);
			setHealth(slave, random(-40, -20), undefined, undefined, undefined, 50);
			return slave;
		}
	}
};
