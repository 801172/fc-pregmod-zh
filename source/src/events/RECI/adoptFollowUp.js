App.Events.RECIAdoptFollowUp = class RECIAdoptFollowUp extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() { // single event slave
		return [
			[
				s => s.fetish !== Fetish.MINDBROKEN,
				s => this.validSlave(s),
				s => s.devotion >= 50,
				s => s.trust >= 50,
			]
		];
	}

	validSlave(slave) {
		return V.RECheckInIDs.some((a) => (a.ID === slave.ID && a.type === "adoptFollowUp"));
	}

	get weight() { return 5; } // given the very restrictive qualifiers, give it a bit more weight.

	execute(node) {
		/** @type {Array<FC.SlaveState>} */
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {title: Master} = getEnunciation(eventSlave);
		const {He, he, His, his, him} = getPronouns(eventSlave);
		V.RECheckInIDs.deleteWith((s) => s.ID === eventSlave.ID && s.type === "adoptFollowUp");
		App.Events.drawEventArt(node, eventSlave);

		App.Events.addNode(node, [
			`当你在办公室时，${eventSlave.slaveName}意外来访。`,
			`${He}似乎有点紧张，你还没来得及问${him}${he}想要什么，`,
			`${he} 突然 ${canTalk(eventSlave) ? `blurts out`: `attempts to convey via sign language`} 一段似乎半准备、半语无伦次的演讲。`,
		], "p");

		if (canTalk(eventSlave)) {
			App.Events.addNode(node, [`"${Spoken(eventSlave,
				`Thank you for adopting me, ${Master}!
				我'我非常感激你收留了我！\n\t\t\t\t之前一切都糟透了，我几乎连食物都难以得到，我'不知道自己身在何处，也不知道该怎么办。
				You have taught me so much!
				起初我觉得做你想要的那些事既可怕又恶心，但你给了我这么好的生活！
				我不'不在乎我是不是得一直被人操，它's fun anyway!
				I love being with you ${Master}, 你让我的生活变得好多了！
				You're... you're everything to me!`
			)}"`], "p");
		} else {
			App.Events.addNode(node, [`反复感谢你收养${him}，并感谢自那以后${his}的生活有所改善，尽管起初并不顺利。`], "p");
		}

		App.Events.addResponses(node, [
			new App.Events.Result(`用温柔的性爱奖励${him}`, love, (eventSlave.anus === 0 || eventSlave.vagina === 0) ? App.UI.DOM.makeElement("span", `童贞将失去`, ["yellow"]) : ``),
			new App.Events.Result(`这个奴隶已经忘记了${his}本分`, rape, (eventSlave.anus === 0 || eventSlave.vagina === 0) ? App.UI.DOM.makeElement("span", `童贞将失去`, ["yellow"]) : ``),
		]);

		/** @returns {void} */
		function love() {
			SimpleSexAct.Player(eventSlave);
			eventSlave.devotion += 5;
			eventSlave.trust += 5;
			return App.Events.addNode(node, [
				VCheck.Simple(eventSlave),
				`你一言不发地走向${eventSlave.slaveName}，对方因你的突然出现而微微一惊。`,
				`你抓住 ${his} 的臀部，把 ${him} 拉近。`,
				`${His} 满脸通红，你能感觉到${his}的心脏在贴着你的胸口跳动。`,
				`你深深地亲吻${him}，然后把${his}按在附近的墙上，抬起${him}，让你的${V.PC.dick > 0 ? 'cock' : 'strap-on'}整根没入深处。`,
				`你<span class="trust inc">缓慢而温柔地与${him}做爱</span>，细细品味每一刻。`,
				`当你终于在她体内射精并温柔地将 ${him} 放回地面时，${he} 拥抱你并 ${canTalk(eventSlave) ? `whispers,`: `stares`}`,
				`"<span class="devotion inc">${canTalk(eventSlave) ? Spoken(eventSlave, `I love you, ${Master}.`) : `into your eyes lovingly.`}</span>"`,
			]);
		}

		/** @returns {void} */
		function rape() {
			SimpleSexAct.Player(eventSlave);
			eventSlave.devotion -= 5;
			eventSlave.trust -= 5;
			return App.Events.addNode(node, [
				VCheck.Simple(eventSlave),
				`你突然从书桌旁站起身，向${eventSlave.slaveName}解释说你并没有收养${him}……你奴役了${him}，而${he}需要学会${his}的本分，并明白其中的区别。`,
				`你抓住${him}，<span class="trust dec">粗暴地将</span> ${him}扔到附近的沙发上，然后掐住${him}的脖子，把${his}的头按进靠垫里。`,
				`你强行插入 ${him}，毫无预警，然后像 ${he} 从未被强奸过一样强奸 ${him}。`,
				`<span class="devotion dec">等你结束时，</span> ${he}已经是一团呜咽抽泣的烂泥，洞被撑得大张。`,
			]);
		}
	}
};
