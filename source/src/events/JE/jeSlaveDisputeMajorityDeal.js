App.Events.JESlaveDisputeMajorityDeal = class JESlaveDisputeMajorityDeal extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.justiceEvents.includes("majority deal"),
		];
	}

	get weight() {
		return V.justiceEvents.length > 2 ? 2 : 1;
	}

	execute(node) {
		let r = [];
		const index = V.justiceEvents.indexOf("majority deal");
		V.justiceEvents.splice(index, 1);
		const contractCost = 20000;
		const slave = GenerateNewSlave(null, {minAge: V.minimumSlaveAge, maxAge: V.minimumSlaveAge, disableDisability: 1});
		slave.origin = "$He从小被当作奴隶抚养长大，因为$he被误认为拥有优良的奴隶血统。";
		slave.career = "a slave";
		slave.devotion = random(10, 15);
		slave.trust = slave.devotion;
		slave.oldDevotion = slave.devotion;
		setHealth(slave, jsRandom(80, 90), 0, 0, 0, jsRandom(10, 30));
		if (slave.dick === 0) {
			slave.vagina = 0;
			slave.ovaries = 1;
		} else if (slave.balls === 0) {
			slave.balls = 1;
		}
		slave.anus = 0;
		slave.skill.anal = 0;
		slave.skill.oral = 0;
		slave.skill.whoring = 0;
		slave.skill.vaginal = 0;
		slave.skill.penetrative = 0;
		slave.skill.entertainment = 0;

		const {
			He,
			he, him, his, girl
		} = getPronouns(slave);

		App.Events.drawEventArt(node, slave);
		App.UI.DOM.appendNewElement("p", node, App.Events.jeCommon());
		r.push(`一位知名市民指控一所奴隶学校在一名 ${girl} about to reach ${his} majority. ${He}'ll be enslaved once ${he}'岁奴隶的血统问题上欺骗了他，且他拥有对 ${him}. 他出示了许多来自该校的关于 ${his} progress; they all reference ${his} excellent bloodline. The slave's genes were sequenced recently for an unrelated treatment, and it appears ${he}'并非学校所称的那对奴隶的孩子 ${he} 他为此大为恼火，要求赔偿自己为策划……所付出的心血 ${him}.`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`学校的代表满脸歉意，但语气强硬。学校诚恳地承认自己犯了错误，但他强调他们也未曾料到会有这样的混乱。他们提出愿意以原价加上利息买回 ${him}，但却拒绝了对方提出的他们认为过分的高额赔偿。他们拿出原始的血统证明，声称这证明了他们也被欺骗了。那名奴隶与所谓的父母极为相似，只有进行极度侵入性的检查，才可能揭开这层伪装的谎言。`);

		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`私下告知双方，你会把这事判给出价更慷慨的一方`, bribe,));
		choices.push(new App.Events.Result(`裁决纠纷，支持控告者`, accuser,));
		choices.push(new App.Events.Result(`裁决纠纷，支持训练师`, trainer,));
		choices.push(new App.Events.Result(`在补偿上妥协并提出买断交易`, buy, `这将花费${cashFormat(contractCost)}，并把该奴隶给你`));
		App.Events.addResponses(node, choices);

		function bribe() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你私下告知双方，你会把这件事判给出手更大方的一方。你立刻收到两份第三方托管付款通知，条件是案件判给付款方。你选择了<span class="yellowgreen">两者中较大的那份</span>，心情愉快地作出裁决，然后回到床上继续睡觉。然而第二天事情就变得明显起来：尽管败诉方还没蠢到公开指控你贪腐，但他正到处宣称，他对你的司法管理<span class="red">很不满</span>。`);
			repX(-100, "event");
			cashX(random(150, 200)*10, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function accuser() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你站在声望较高的指控者一边解决了这场争端。他自己也涉足奴隶繁殖，原本正期待着用这名奴隶作为繁殖种畜；和许多繁殖者一样，他非常关心自己的繁殖群，公开 <span class="green">积极地</span>称赞你帮助一位无辜的繁殖者保护了他的珍贵血统。然而，由于学校让外界知道在你的弧形建筑中进行奴隶交易存在风险，因此进出你弧形建筑的奴隶交易 <span class="red">有所减少</span>。`);
			V.arcologies[0].prosperity -= 5;
			repX(2500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function trainer() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你将争议裁决为支持学校，反对那位著名的指控者。他自己也涉足奴隶繁殖，原本期待使用该奴隶作为繁殖种畜；和许多繁殖者一样，他非常关心自己的马厩，并在公共场合 <span class="red">愤怒地</span>谈论你如何剥夺了一位无辜繁殖者对那些欺诈性奴隶学校的正义。然而，学校则在业内传播了 <span class="green">好话</span>，表示与你的弧形城市进行交易的学校可以期待得到保护，免受无根据的指控。`);
			V.arcologies[0].prosperity += 5;
			repX(-500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function buy() {
			const frag = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`你提出买断这笔交易，支付给学校并亲自带走奴隶，同时在要求的赔偿上做出让步。这位市民原本期待用这名奴隶作为繁殖种畜；和许多繁殖者一样，他非常在意自己的畜群，因此对这笔合理的支付感到满意，并在公开场合 <span class="green">亲切地</span>称赞你帮助了一位无辜的繁殖者保护了他的珍贵血统。学校则在业内散发了一封 <span class="green">积极的便条</span>，表示与你的弧形城市进行交易的学校可以期待过度的索赔会被合理地减少。`);
			V.arcologies[0].prosperity += 3;
			repX(1500, "event");
			App.Events.addParagraph(frag, r);
			frag.append(App.UI.newSlaveIntro(slave));
			return frag;
		}
	}
};
