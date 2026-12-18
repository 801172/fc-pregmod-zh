App.Events.JESlaveDisputeSlaveDeal = class JESlaveDisputeSlaveDeal extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.justiceEvents.includes("slave deal"),
		];
	}

	get weight() {
		return V.justiceEvents.length > 2 ? 2 : 1;
	}

	execute(node) {
		let r = [];
		const index = V.justiceEvents.indexOf("slave deal");
		V.justiceEvents.splice(index, 1);
		const contractCost = 5000;
		const slave = GenerateNewSlave("XX", {
			minAge: 24, maxAge: 42, ageOverridesPedoMode: 1, disableDisability: 1
		});
		slave.origin = "$He把$himself卖为奴隶，为$his的女儿购买医疗服务。";
		slave.devotion = random(25, 30);
		slave.trust = slave.devotion - 20;
		slave.oldDevotion = slave.devotion;
		setHealth(slave, jsRandom(0, 20));
		slave.piercing.ear.weight = 1;
		slave.vagina = random(1, 2);
		slave.ovaries = 1;
		slave.counter.birthsTotal = 1;
		slave.shouldersTat = either("flowers", "tribal patterns");
		slave.stampTat = either("flowers", "tribal patterns");
		const {
			He,
			he, his, him, himself, woman
		} = getPronouns(slave);

		App.Events.drawEventArt(node, slave);
		App.UI.DOM.appendNewElement("p", node, App.Events.jeCommon());

		r.push(`一位年长的${woman}已与奴隶贩子签订了奴役合同，现在她指控对方没有履行合同条款。合同要求奴隶贩子支付${woman}女儿的医疗费用，以换取${woman}自愿被奴役。${woman}声称付款尚未完成，而奴隶贩子仍坚持奴役。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`商人声称，女儿原本被认为只有小毛病，但结果证明她患的是严重癌症。她抗议说自己会损失一大笔钱，而且如果${woman}当初诚实地告诉她${his}女儿的病情有多严重，她绝不会做这笔交易。${woman}回答说${he}并不知道。`);

		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`私下告知双方，你会把这事判给出价更慷慨的一方`, bribe,));
		choices.push(new App.Events.Result(`做出有利于年长的 ${woman} 的裁决`, older,));
		choices.push(new App.Events.Result(`做出有利于奴隶贩子的裁决`, trader,));
		choices.push(new App.Events.Result(`提出买断契约`, buy, `这将花费${cashFormat(contractCost)}，并把该奴隶给你`));
		App.Events.addResponses(node, choices);

		function bribe() {
			const frag = new DocumentFragment();
			r = [];
			r.push(`你私下告知双方，你会偏向最慷慨的一方来解决此事。你立刻收到一条附带条件的托管付款通知，取决于案件是否有利于付款方。你选择<span class="yellowgreen">较大的一方</span>，在心情愉快地返回床上之前就解决了此事。然而，第二天很明显，尽管${he}并不愚蠢到公开指控你腐败，但那位年长的${woman}利用了${his}剩余的几小时自由时间<span class="red">诽谤</span>你的司法管理。`);
			repX(-100, "event");
			cashX(random(150, 200) * 10, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function older() {
			const frag = new DocumentFragment();
			r = [];
			r.push(`你以有利于即将成为奴隶者的方式解决了争端。${He}无奈地接受了，知道${he}现在归一个几乎肯定恨${him}的女人所有，但${his}女儿的治疗有了保障。这件事迅速传开，<span class="green">俘获</span>更有浪漫情怀的市民的心。愤怒的奴隶贩子离开了城市，<span class="red">降低繁荣度。</span>`);
			V.arcologies[0].prosperity -= 5;
			repX(2500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function trader() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你站在奴隶商人的立场解决了这场争端。母亲被奴役的故事，以及女儿因待遇不当而迅速死亡的事情，在自由城市中传开， <span class="red">令人震惊</span>更多浪漫主义的市民。奴隶商人向她的同行传达了一个信息，即你不会容忍穷苦女人的傲慢行为，并且奴隶商人在你的摩天大楼中可以期待获得丰厚的回报， <span class="green">增加繁荣。</span>`);
			V.arcologies[0].prosperity += 5;
			repX(-500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function buy() {
			const frag = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			V.arcologies[0].prosperity += 5;
			repX(2500, "event");
			r.push(`你提出干脆买断契约，把奴隶收归自己名下，免除奴隶贩子在这笔交易中的责任，并负责女儿的治疗。奴隶贩子在同行中放出消息，说你无论付出多大代价都会把事情办妥，<span class="green">提高繁荣度。</span> 母亲甘愿为奴的故事迅速传开，<span class="green">俘获</span>更有浪漫情怀的市民的心。与此同时，母亲主动将${himself}交由你奴役，<span class="hotpink">非常感激</span>你救了${his}女儿的命。`);
			App.Events.addParagraph(frag, r);
			frag.append(App.UI.newSlaveIntro(slave));
			return frag;
		}
	}
};
