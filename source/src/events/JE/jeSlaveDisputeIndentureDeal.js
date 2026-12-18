App.Events.JESlaveDisputeIndentureDeal = class JESlaveDisputeIndentureDeal extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.justiceEvents.includes("indenture deal"),
		];
	}

	get weight() {
		return V.justiceEvents.length > 2 ? 2 : 1;
	}

	execute(node) {
		let r = [];
		const index = V.justiceEvents.indexOf("indenture deal");
		V.justiceEvents.splice(index, 1);

		const contractCost = 7500;
		const slave = GenerateNewSlave(null, {minAge: 24, maxAge: 42, disableDisability: 1});
		setHealth(slave, jsRandom(-20, 20));
		slave.anus = 2;
		if (slave.vagina > -1) {
			slave.vagina = 2;
		}
		slave.skill.vaginal = 15;
		if (slave.dick > 0 || slave.clit >= 3) {
			slave.skill.penetrative = 15;
		}
		slave.skill.oral = 15;
		slave.skill.anal = 15;
		slave.skill.whoring = 0;
		slave.skill.entertainment = 15;
		slave.boobs += 600;
		slave.boobsImplant = 600;
		slave.boobsImplantType = "normal";
		slave.butt += 1;
		slave.buttImplant = 1;
		slave.buttImplantType = "normal";
		slave.lips += 10;
		slave.lipsImplant = 10;
		slave.piercing.lips.weight = 1;
		slave.piercing.tongue.weight = 1;
		slave.piercing.ear.weight = 1;
		slave.piercing.nose.weight = 1;
		slave.piercing.eyebrow.weight = 1;
		slave.piercing.navel.weight = 1;
		slave.piercing.nipple.weight = 1;
		slave.piercing.genitals.weight = 1;
		slave.stampTat = either("flowers", "tribal patterns");
		const {
			He,
			he, him, his, girl
		} = getPronouns(slave);

		App.Events.drawEventArt(node, slave);
		App.UI.DOM.appendNewElement("p", node, App.Events.jeCommon());
		r.push(`一个打扮风骚的${girl}出现了，嘴唇裂开、眼眶乌青，指控一名奴隶贩子欺骗了${him}。${He}给你寄来一份冗长的契约仆役合同。条款似乎没什么问题，不过契约仆役越来越少见，因为奴隶劳动通常更便宜，限制也更少。愤怒的指控者声称，贩子告诉${him}，${he}在契约仆役期间不会被要求发生性行为。这个承诺似乎没有书面记录，但${girl}愤恨地坚称确实许下过这一承诺。“而现在，”${he}几乎尖叫起来，“他逼我当婊子。我昨天被操了五次屁股。五次！”`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`商人愤慨地否认曾做出过任何此类承诺，并正确地指出，${he} 没有证据。他辩称，自己只是出于对 ${him} 的照顾才达成契约奴役协议，并且对于 ${he} 用这种忘恩负义来回报他未坚持将其奴役的宽厚感到愤怒。“我在这里的记录中看到，${he} 昨天确实被肛交了五次，”他尖刻地说道，“但那是 ${his} 的工作。”`);

		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`私下告知双方，你会把这事判给出价更慷慨的一方`, bribe,));
		choices.push(new App.Events.Result(`在契约妓女一方解决争端`, whore,));
		choices.push(new App.Events.Result(`做出有利于契约持有人的裁决`, holder,));
		choices.push(new App.Events.Result(`买断契约，将 ${his} 转为契约奴`, buyAndIndent, `这将花费 ${cashFormat(contractCost)}，并为你提供这样的仆人`));
		choices.push(new App.Events.Result(`买断契约并奴役 ${him}`, enslave, `这将花费 ${cashFormat(contractCost)}，并将该仆人变为你的奴隶`));
		App.Events.addResponses(node, choices);

		function bribe() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你私下通知双方，你会以最慷慨的一方为优先考虑。你立刻收到一条托管支付的通知，前提是案件结果对付款方有利。你选择<span class="yellowgreen">较大的那个</span>，并在心情愉快的情况下决定此事，然后回到床上睡觉。然而，第二天很明显，尽管${he}不至于愚蠢到公开指控，但那个妓女已经<span class="red">低声细语</span>告诉${his}的同伴，说你帮助商人欺骗${him}成为妓女。大多数市民并不在意，但空气中却有一丝腐败的气味。`);
			repX(-50, "event");
			cashX(random(150, 200)*10, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function whore() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你将争端判给了那名契约妓女，并在契约奴役条款中增加了一项要求：不得违背 ${his} 的意愿强迫 ${he} 发生性关系。勇敢的妓女与狡诈商人的故事被一遍又一遍地<span class="green">传述</span>，打动了那些比较容易轻信的市民。这也<span class="red">令</span>较富有、更具商业头脑的居民产生怀疑，不确定是否能指望你维护他们的利益。`);
			V.arcologies[0].prosperity -= 5;
			repX(2500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function holder() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你将争端判给了契约的持有者。契约无需任何修改，因为它本就写明了应有的条款：在规定的期限内由他掌控 ${him}。仅此而已。你处理商业纠纷时的严格态度<span class="green">打动了</span> 弧光城的一些较有商业影响力的市民，但却被那些更愚笨、更浪漫的居民<span class="red">嘘骂</span>，他们只看到一个勇敢的妓女被一个狡诈的奴隶贩子打压。`);
			V.arcologies[0].prosperity += 5;
			repX(-500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function buyAndIndent() {
			const frag = new DocumentFragment();
			let r = [];
			slave.devotion = random(10, 15);
			slave.trust = slave.devotion+4;
			slave.oldDevotion = slave.devotion;
			slave.indenture = random(52, 78);
			slave.indentureRestrictions = 2;
			slave.origin = "在$he对施虐的主人提起法律申诉后，你接管了$his的契约。";
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`你提出直接买断这份契约，从而将 ${him} 收归自己名下，双方都欣然同意。这一决定被你的弧光城中那些浪漫多情和精于算计的市民共同视为<span class="green">极其慷慨</span>。就你这位新仆人而言，${his} 盼望着你能更加体谅自己的健康，而前任持有者则只是为终于能将 ${him} 脱手而高兴。`);
			V.arcologies[0].prosperity += 3;
			repX(1500, "event");
			App.Events.addParagraph(frag, r);
			frag.append(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function enslave() {
			const frag = new DocumentFragment();
			let r = [];
			slave.origin = "$He是在你操纵$his的契约劳役交易后被奴役的。";
			slave.devotion = random(-10, -15);
			slave.trust = slave.devotion+4;
			slave.oldDevotion = slave.devotion;
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`你悄悄联系奴隶贩子，提出另一种解决争端的方法。他吃了一惊，但欣然同意，还笑着嘀咕那个“顽固的婊子”会如何被收拾。令${his}惊恐的是，${he}发现你对城中交易近乎绝对的权力竟被用来让${him}背上额外债务，而在${his}契约奴役之下，${he}根本无力偿还。接着只需十分钟就能要求还款；当${he}付不出时，便要求以${his}身体抵作奴役。你狡猾行事的传闻<span class="prosperity inc">令</span>奴隶贩子印象深刻，却<span class="red">遭到</span>更讲公平的市民喝倒彩。`);
			V.arcologies[0].prosperity += 5;
			repX(-100, "event");
			App.Events.addParagraph(frag, r);
			frag.append(App.UI.newSlaveIntro(slave));
			return frag;
		}
	}
};
