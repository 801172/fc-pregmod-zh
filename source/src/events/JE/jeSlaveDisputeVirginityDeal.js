App.Events.JESlaveVirginityDeal = class JESlaveVirginityDeal extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.justiceEvents.includes("virginity deal"),
		];
	}

	get weight() {
		return V.justiceEvents.length > 2 ? 2 : 1;
	}

	execute(node) {
		let r = [];
		const index = V.justiceEvents.indexOf("virginity deal");
		V.justiceEvents.splice(index, 1);

		const contractCost = 10000;
		const slave = GenerateNewSlave(null, {maxAge: 22, disableDisability: 1});
		slave.origin = "在卖家夺走$his的童贞、买家不再想要$him.之后，你出钱买断了$his的出售交易。";
		slave.counter.publicUse += 10;
		slave.devotion = random(25, 30);
		slave.trust = slave.devotion - 20;
		slave.oldDevotion = slave.devotion;
		setHealth(slave, jsRandom(0, 20));
		slave.anus = 2;
		if (slave.dick === 0) {
			slave.vagina = 2;
			slave.ovaries = 1;
			if (isFertile(slave) && V.seePreg === 1) {
				knockMeUp(slave, 100, 2, -2);
			}
		}
		const {he, him} = getPronouns(slave);

		App.Events.drawEventArt(node, slave);
		App.UI.DOM.appendNewElement("p", node, App.Events.jeCommon());
		r.push(`一位富有的奴隶主，显然正遭受着严重的宿醉，正在指责一位不太显赫的市民拒绝履行他们清晨签署销售协议的条款。你已经摇头表示怀疑，获得他的许可后，你调出了安全日志。你确认了，确实如此，他们确实在这位富有的奴隶主举办的喧闹派对上出现过，长时间地在平板电脑上交谈后握手并签署了协议。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这位所谓的买家抗辩说，尽管销售条款中没有体现，但他们在交易前的谈话重点在于该奴隶的童贞。日志显示这也属实。接着，他愤怒地说，奴隶主喝得更醉了，还把奴隶带上来参加派对，怂恿其他客人轮奸 ${him}。日志也显示了这一点；该奴隶肯定不再是处女了。这位准买家说，他明白自己本应把关于童贞的部分写进书面文件，并保证直到他接手 ${him} 为止，但他请求你本着交易的精神，让他退出这份购买一名如今已被毁掉的奴隶的合同。`);

		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`私下告知双方，你会把这事判给出价更慷慨的一方`, bribe,));
		choices.push(new App.Events.Result(`做出有利于潜在买家的裁决`, buyer,));
		choices.push(new App.Events.Result(`做出有利于显赫奴隶主的裁决`, owner,));
		choices.push(new App.Events.Result(`提出买断契约`, buy, `这将花费${cashFormat(contractCost)}，并把该奴隶给你`));
		App.Events.addResponses(node, choices);

		function bribe() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你私下告知双方，你会把这件事判给更慷慨的一方。你立刻收到两份托管付款通知，条件是案件判给付款方。你选择了<span class="yellowgreen">两者中较大的那笔</span>，作出裁决，然后心情愉快地回去睡觉。然而第二天就明显看出，买家虽然还没蠢到公开指控腐败，却因花处女的价格买了一个被玷污的奴隶而怒不可遏，并在私下<span class="red">诋毁</span>你的司法公正。`);
			repX(-100, "event");
			cashX(random(150, 200) * 10, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function buyer() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`最重要的是结果的公正。你裁定买方胜诉，否则他将被迫买下自己本不打算付钱的东西。他四处宣扬你愿意不论何事、不论何人，都挺身维护正义，<span class="green">提升</span>了你的声誉。愤怒的卖方如今不但头痛欲裂，还多了一个贬值的奴隶，他告诉自己的朋友：在这里，社会地位更高的人在司法上也没有优势。他们对于在你的生态建筑里做生意变得更加谨慎，<span class="red">损害</span>了它的繁荣。`);
			V.arcologies[0].prosperity -= 5;
			repX(2500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function owner() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`A deal is a deal; buyer beware. You settle the dispute in favor of the slaveowner. He lets it be known amongst his peers that you do not let social inferiors insist on justice against their betters. Citizens of quality become more willing to consider deal-making in your arcology, <span class="green">increasing prosperity.</span> 另一方面，愤怒的买家也表明自己并非可以等闲视之的人; he maintains a <span class="red">malicious</span> 暗中散布流言，称你的司法施政存在致命的偏颇。`);
			V.arcologies[0].prosperity += 5;
			repX(-500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function buy() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你提出干脆买断契约，把奴隶收归自己。这让买家不必再买${him}，而奴隶主也拿到了钱；但很快就明显看出，他们两人真正想要的其实是一个占对方便宜的机会。两人都不甘心被剥夺一场小小的胜利，但都识趣地闭了嘴。与此同时，那个可怜的奴隶出现在顶层公寓的入口处，<span class="hotpink">满怀希望</span>，觉得${he}总算走运，落到了一个不那么受虐待的境地。`);
			App.Events.addParagraph(frag, r);
			cashX(-contractCost, "slaveTransfer", slave);
			frag.append(App.UI.newSlaveIntro(slave));
			return frag;
		}
	}
};
