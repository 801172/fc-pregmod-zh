App.Events.JESlaveDisputeBreedingDeal = class JESlaveDisputeBreedingDeal extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.justiceEvents.includes("breeding deal"),
		];
	}

	get weight() {
		return V.justiceEvents.length > 2 ? 2 : 1;
	}

	execute(node) {
		let r = [];
		const index = V.justiceEvents.indexOf("breeding deal");
		V.justiceEvents.splice(index, 1);
		const contractCost = 40000;
		const slave = GenerateNewSlave("XX", {
			minAge: V.fertilityAge + 3, maxAge: 42, ageOverridesPedoMode: 1, disableDisability: 1
		});
		slave.origin = "$He 从小被培养成为母亲。";
		slave.career = "a breeder";
		slave.devotion = random(10, 25);
		slave.trust = slave.devotion;
		setHealth(slave, jsRandom(80, 90), 0, 0, 0, jsRandom(10, 30));
		slave.anus = 0;
		slave.vagina = 3;
		slave.skill.anal = 0;
		slave.skill.oral = 0;
		slave.skill.whoring = 0;
		slave.skill.vaginal = 0;
		slave.skill.penetrative = 0;
		slave.skill.entertainment = 0;
		slave.bellySag = 10;
		slave.bellySagPreg = 10;
		slave.counter.birthsTotal = 3;
		slave.pregWeek = -3;
		slave.hips = 2;
		slave.boobs = random(4, 6) * 100;
		slave.natural.boobs = slave.boobs - 100;
		if (V.seePreg === 1) {
			slave.belly = 18000;
		}
		const {he, his, girl} = getPronouns(slave);

		App.Events.drawEventArt(node, slave);
		slave.belly = 0; // remove the dummy belly after art is drawn
		App.UI.DOM.appendNewElement("p", node, App.Events.jeCommon());
		r.push(`一名小规模奴隶培育者指控一位顾客违背协议。过去九个月里，他最好的一位培育者一直在忙着孕育客户未来的奴隶，而现在`);
		if (V.seePreg === 1) {
			r.push(`${he}即将分娩，`);
		} else {
			r.push(`它诞生时,`);
		}
		r.push(`他拒绝转移资金，使整个行动陷入危险。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`父亲${(V.seePreg === 1) ? "-to-be" : ""}声称孩子不是他的，因此合同并未真正履行。尽管繁育者一再提出进行亲子鉴定，他却固执地坚持要使用自己私人、价格高昂的医生来进行检测；这高昂的费用足以让他们彻底破产，甚至连最后一分钱都付不起。`);

		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`私下告知双方，你会把这事判给出价更慷慨的一方`, bribe,));
		choices.push(new App.Events.Result(`裁决纠纷，支持控告者`, accuser,));
		choices.push(new App.Events.Result(`裁决纠纷，支持繁育者`, breeder,));
		choices.push(new App.Events.Result(`在补偿上妥协并提出买断交易`, buy, `这将花费${cashFormat(contractCost)}，并把该奴隶给你`));
		App.Events.addResponses(node, choices);

		function bribe() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你私下告知双方，你会把此事判给更慷慨的一方。你立刻收到两份托管付款通知，条件是案件朝付款人一方裁决。你选择<span class="yellowgreen">两者中较大的</span>，这毫无疑问，并在心情愉快地回到床上之前了结了此事。然而，第二天，事情变得明显：败诉方虽然愚蠢到不至于公开指控腐败，却宣称他对你的司法管理<span class="red">并不满意</span>。`);
			repX(-100, "event");
			cashX(random(150, 200) * 10, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function accuser() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你裁定这场纠纷有利于那位富有的控告者。虽然他对没能得到想要的奴隶有些失望，但他在公开场合<span class="green">正面</span>评价你如何帮助保护他的投资免遭潜在管理不善。然而，进出你生态建筑的奴隶贸易<span class="red">有所减少</span>，因为那名繁育者放出话来说，在你的生态建筑里交易有风险。`);
			V.arcologies[0].prosperity -= 5;
			repX(2500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}
		function breeder() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你裁定支持奴隶繁殖者、反对那位知名的指控者，宣布标准的亲子鉴定就足够了。`);
			if (V.seePreg === 1) {
				r.push(`仿佛掐准了时机，${girl}的羊水破了，浸湿了${his}的裤子。通话结束时，只见${his}的胯部隆起，${his}的孩子正降生在${his}的衣服里。`);
			}
			r.push(`尽管他对未来的奴隶感到满意，但他却在公开场合<span class="red">直言不讳地</span>谈论你如何如此迅速地使用廉价服务来解决索赔，而不是听取他的请求。然而，那位繁育者却在业内<span class="green">美言</span>，说与你的生态建筑交易的奴隶贩子可以指望免受无理索赔的困扰。`);
			V.arcologies[0].prosperity += 5;
			repX(-500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}
		function buy() {
			const frag = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`你提出买断这笔交易，付钱给繁育者并自己接管这名奴隶，再把孩子交给买家。那名公民得到了他想要的东西，并在公开场合<span class="green">亲切地</span>谈论你如何帮助平息了一场相当棘手的纠纷。繁育者向业内发出<span class="green">好评</span>，大意是说，与你的生态建筑打交道的奴隶贩子在需要时可以得到帮助，不过失去一位明星母亲总是令人痛心。`);
			V.arcologies[0].prosperity += 3;
			repX(300, "event");
			App.Events.addParagraph(frag, r);
			frag.append(App.UI.newSlaveIntro(slave));
			return frag;
		}
	}
};
