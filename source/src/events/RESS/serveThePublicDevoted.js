App.Events.RESSServeThePublicDevoted = class RESSServeThePublicDevoted extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.assignment === Job.PUBLIC,
				s => canDoAnal(s) || canDoVaginal(s),
				s => s.devotion > 50,
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canTalk,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, himself
		} = getPronouns(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave);

		let t = [];

		t.push(App.UI.DOM.slaveDescriptionDialog(eventSlave));
		t.push(`是真正的公仆。今天早上，${he} 早起，做了 ${his} 的家务，并照顾了 ${himself}。`);
		if (canWalk(eventSlave) || (canMove(eventSlave) && eventSlave.rules.mobility === "permissive")) {
			t.push(`${He} heads out`);
		} else {
			t.push(`${He} 正被护送`);
		}
		t.push(`经过你的办公桌，朝方舟的下层走去，好把 ${himself} 免费献给 ${he} 遇到的每一个人。`);

		App.Events.addParagraph(node, t);
		t = [];
		t.push(`随着 ${he} 走近，你注意到`);
		if (eventSlave.chastityPenis === 1) {
			t.push(`前列腺液开始从${his}的贞操笼里滴出来。`);
		} else if (eventSlave.dick > 0 && canAchieveErection(eventSlave)) {
			t.push(`${his} 的阴茎非常坚硬，直直地挺出来。`);
		} else if (eventSlave.dick > 0 && eventSlave.balls > 0 && !canAchieveErection(eventSlave)) {
			t.push(`${his}的半硬阴茎正在滴着预射精液，这明确表明这是一个渴望被肛交的贱女人。`);
		} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
			t.push(`${his}的阴茎软绵绵的，正在流着预射精液，这明确表明这是一个渴望被肛交的贱女人。`);
		} else if (eventSlave.clit > 0) {
			t.push(`${his}巨大的阴蒂显然肿胀了。`);
		} else if (eventSlave.vaginaLube > 0) {
			t.push(`${his} 的阴道已经湿透了。`);
		} else {
			t.push(`${his}的脸颊泛红，${he}微微喘着气。`);
		}
		t.push(`显然，${he}迫不及待地想要`);
		if (eventSlave.fetish === Fetish.SUBMISSIVE) {
			t.push(`play the submissive.`);
		} else if (eventSlave.fetish === "humiliation") {
			t.push(`be publicly degraded.`);
		} else if (eventSlave.fetish === "masochist") {
			t.push(`be roughly handled.`);
		} else if (eventSlave.fetish === "dom") {
			t.push(`play the dom.`);
		} else if (eventSlave.fetish === "sadist") {
			t.push(`找到一个心甘情愿的受虐者。`);
		} else if (eventSlave.fetish === "pregnancy" && eventSlave.preg > eventSlave.pregData.normalBirth / 4) {
			t.push(`让${his}的孕肚被抚摸。`);
		} else if (eventSlave.fetish === "pregnancy") {
			t.push(`假装被搞大肚子。`);
		} else if (eventSlave.fetish === "boobs") {
			t.push(`让 ${his} 的乳房被抚摸。`);
		} else if (eventSlave.fetish === "cumslut") {
			t.push(`让 ${himself} 吃精液。`);
		} else if (eventSlave.fetish === "buttslut") {
			t.push(`整天被狠狠地操屁股。`);
		} else if (eventSlave.attrXX > 65) {
			t.push(`享受所有女人。`);
		} else if (eventSlave.attrXY > 65) {
			t.push(`enjoy all the men.`);
		} else {
			t.push(`be a complete slut.`);
		}
		t.push(`如果你选择 ${him}，你当然可以炫耀一下。`);

		App.Events.addParagraph(node, t);
		t = [];

		App.Events.addResponses(node, [
			(canDoAnal(eventSlave))
				? new App.Events.Result(`向公众展示${his}的身体`, share, virginityWarning())
				: new App.Events.Result(),
			new App.Events.Result(`给${him}一些事后关怀`, aftercare, virginityWarning()),
			new App.Events.Result(`谈论 ${his} 的一天`, chat),
		]);


		function virginityWarning() {
			if (canDoVaginal(eventSlave) && (eventSlave.vagina === 0)) {
				return `此选项将夺走${his}的童贞`;
			} else if (canDoAnal(eventSlave) && (eventSlave.anus === 0)) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			} else {
				return null;
			}
		}


		function share() {
			let frag = document.createDocumentFragment();
			t = [];
			if (canWalk(eventSlave) || (canMove(eventSlave) && eventSlave.rules.mobility === "permissive")) {
				t.push(`${eventSlave.slaveName}惊讶地发现你走在${him}身旁，但还是像合格的奴隶那样顺从地跟在你身后。`);
			} else if (canMove(eventSlave)) {
				t.push(`${eventSlave.slaveName}惊讶地发现你正在与${his}的助手交换位置，以支撑${his}的重量。`);
			} else { // strength/height check here!
				t.push(`你抄起${eventSlave.slaveName}${isAmputee(eventSlave) ? "limbless" : "immobile"}的身躯，将${him}抱了出去。`);
			}
			t.push(`你把${him}带到一处宜人的露天阳台，坐在长椅上，四周是${V.arcologies[0].name}食物系统的茂密绿植和流水。你把${his}的屁股往下拉，按到你的`);
			if (V.PC.dick === 0) {
				t.push(`strap-on`);
			} else {
				t.push(`rigid cock`);
			}
			t.push(`这样${he}就能把其余的一切提供给公众。`);
			if (V.PC.vagina !== -1 && V.PC.dick !== 0) {
				t.push(`他们知道不要擅自使用你阴茎下方的阴道。`);
			}
			t.push(VCheck.Anal(eventSlave, 5));

			App.Events.addParagraph(frag, t);
			t = [];

			if (canDoVaginal(eventSlave)) {
				t.push(`数小时内，市民们来来往往，大多数人选择与 ${his} 那湿润且可及的阴道发生性关系。你因这`);
				if (V.PC.dick === 0) {
					t.push(`titillating nature of`);
				} else {
					t.push(`${his}的臀部在……期间格外丰满`);
				}
				t.push(`双重插入，等你完事时，${he}的两个${his}洞都在滴着精液。`);
			} else if (eventSlave.belly >= 120000) {
				t.push(`自从`);
				if (eventSlave.bellyPreg >= 3000) {
					t.push(`${he}怀孕得如此巨大，以至于${his} ${belly}肚子挡住了${his}胯部`);
				} else {
					t.push(`${his} ${belly}的肚子如此巨大，挡住了${his}的胯部`);
				}
				t.push(`而你正把${his}的后门套在你的`);
				t.push(V.PC.dick === 0 ? "strap-on," : "cock,");
				t.push(`${his} 嘴是唯一剩下的东西。到你结束时，${He} 会给你做这么多口交，以至于 ${his} 的脸、头发、胸部和腹部都溅满了精液。`);
			} else if (eventSlave.chastityVagina) {
				t.push(`由于${he}戴着贞操带，而你正戴着${his}后门在你的`);
				t.push(V.PC.dick === 0 ? "strap-on," : "cock,");
				t.push(`${his}的嘴是唯一剩下的。等你结束时，${He}已经口交了太多次，以至于${his}的脸、头发、胸部和`);
				if (eventSlave.belly >= 5000) {
					if (eventSlave.bellyPreg >= 3000) {
						t.push(`pregnant`);
					} else {
						t.push(belly);
					}
					t.push(`belly`);
				} else {
					t.push(`even stomach`);
				}
				t.push(`上面布满了精液。`);
			} else {
				t.push(`你用尽全力将你的阴茎插入${his}的臀部，而${him}坐在你的腿上，你这样做是为了让${his}`);
				if (eventSlave.dick !== 0 && eventSlave.belly >= 5000) {
					t.push(`阴茎在${his}圆润的腹部下方向上翻动、上下拍打，`);
				} else if (eventSlave.dick !== 0) {
					t.push(`阴茎上下晃荡，`);
				} else {
					t.push(`小小的前孔开始闪烁，预示着一场混乱的小高潮即将到来，`);
				}
				t.push(`淫荡地宣传${his}在性方面的可求性。等你结束时，${He}已经口交了那么多次，以至于${his}的脸、头发、胸部和`);
				if (eventSlave.belly >= 5000) {
					if (eventSlave.bellyPreg >= 3000) {
						t.push(`pregnant`);
					} else {
						t.push(belly);
					}
					t.push(`belly`);
				} else {
					t.push(`even stomach`);
				}
				t.push(`上面布满了精液。`);
			}
			t.push(`公众必定会铭记这场奇观；<span class="green">你的声望提升了。</span>`);
			repX(500, "event", eventSlave);
			if (canDoVaginal(eventSlave)) {
				seX(eventSlave, "vaginal", "public", "penetrative", 5);
				if (eventSlave.vagina === 0) {
					t.push(`他们也已经<span class="lime">破了${eventSlave.slaveName}的处女阴道。</span>`);
					eventSlave.vagina = 1;
				}
				if (canGetPregnant(eventSlave) && eventSlave.eggType === "human") {
					t.push(knockMeUp(eventSlave, 10, 0, -2));
				}
			} else {
				seX(eventSlave, "oral", "public", "penetrative", 5);
			}
			App.Events.addParagraph(frag, t);
			t = [];
			return [frag];
		}

		function aftercare() {
			t = [];
			t.push(`${eventSlave.slaveName} 许多小时后回来了。${He} 为了 ${his} 自身安全小心地休息了几次，`);
			if (eventSlave.preg > eventSlave.pregData.normalBirth / 1.33) {
				t.push(`尤其是考虑到${his}已进入孕晚期，`);
			}
			t.push(`并定期清洁${himself}，所以没什么证据，但${he}显然累得骨头都快散了。当你在顶层公寓入口见到${him}时，${he}惊讶得`);
			t.push(canSee(eventSlave) ? "see" : "find");
			t.push(`你，但 ${he} 还是对你微微一笑。你给 ${him} 用力按摩，然后安顿 ${him} 上床睡觉。之后你转身去忙自己的事，但 ${he} 在你这样做时默默地把 ${himself} 递给你。`);
			if (canDoVaginal(eventSlave)) {
				if (eventSlave.vagina === 0) {
					t.push(`${His}处女的阴道无疑很诱人。`);
				} else if (eventSlave.vagina === 1) {
					t.push(`${His}紧致的阴道无疑很诱人。`);
				} else if (eventSlave.vagina === 2) {
					t.push(`${His}柔软的阴道无疑很诱人。`);
				} else if (eventSlave.labia > 0) {
					t.push(`${His} 丰润的花瓣确实很诱人。`);
				} else if (eventSlave.clit > 0) {
					t.push(`${His}突出的阴蒂无疑引人注目。`);
				} else if (eventSlave.vagina === -1) {
					t.push(`${His}松弛的肛门无疑很诱人。`);
				} else {
					t.push(`${His}宽大的阴道无疑很诱人。`);
				}
			} else {
				if (eventSlave.anus === 0) {
					t.push(`${His}未经人事的肛门确实很诱人。`);
				} else if (eventSlave.anus === 1) {
					t.push(`${His}紧致的肛门确实很诱人。`);
				} else if (eventSlave.anus === 2) {
					t.push(`${His} 经验丰富的肛门确实很诱人。`);
				} else {
					t.push(`${His}宽大的肛门确实很诱人。`);
				}
			}
			t.push(`${He}还疼着，于是你侧卧着从背后抱住对方`);
			if (eventSlave.belly >= 5000) {
				if (eventSlave.bellyPreg >= 3000) {
					t.push(`${his} gravid`);
				} else {
					t.push(`${his} rounded`);
				}
				t.push(`body`);
			} else {
				t.push(him);
			}
			t.push(`在床上轻柔地，慢慢地fuck ${him}入睡。`);
			if (canDoVaginal(eventSlave)) {
				t.push(VCheck.Vaginal(eventSlave, 1));
			} else {
				t.push(VCheck.Anal(eventSlave, 1));
			}
			t.push(`${He} 在${his}脸上带着安详的神情睡着了。<span class="mediumaquamarine">${His}对你的信任增加了。</span>`);
			eventSlave.trust += 4;
			return t;
		}

		function chat() {
			t = [];
			t.push(`${eventSlave.slaveName} 许多小时后才回来。${He} 显然累得筋疲力尽。当你在顶层公寓入口见到 ${him} 时，${he} 惊讶得`);
			t.push(canSee(eventSlave) ? "see" : "find");
			t.push(`你，但 ${he} 还是对你微微一笑。你把 ${him} 带回自己的办公室，${he} 显然正等着被干，所以当你递给 ${him} 一杯热饮，并与 ${him} 一起在沙发上坐下时，${he} 很惊讶。${He} 很快放松下来，和你聊起 ${his} 的一天，闲聊着所有那些干过 ${his} 的显要市民的私密事。`);
			if (eventSlave.vagina > 0 && canDoVaginal(eventSlave)) {
				t.push(`cunt`);
			} else if (eventSlave.anus > 0 && canDoAnal(eventSlave)) {
				t.push(`asshole`);
			} else {
				t.push(`mouth`);
			}
			t.push(`today.`);
			if (eventSlave.intelligence + eventSlave.intelligenceImplant > 50) {
				t.push(`${He}机智风趣，在对话中维持着${his}一方的立场，同时没有偏离${his}作为奴隶的角色。`);
			} else if (eventSlave.intelligence + eventSlave.intelligenceImplant >= -15) {
				t.push(`${He}有一些劲爆消息要分享，即使在说闲话时，${he}也谨记${his}作为奴隶的身份。`);
			} else {
				t.push(`${He} 也许是个白痴，但${his}的胡言乱语还是挺有趣的。`);
			}
			t.push(`时光飞逝，当你终于起身继续你的夜晚时，${he}甜美地感谢你倾听了${him}`);
			if (eventSlave.belly >= 10000) {
				t.push(`as you help ${his}`);
				if (eventSlave.bellyPreg >= 3000) {
					t.push(`pregnant`);
				} else {
					t.push(`heavy`);
				}
				t.push(`body off the couch`);
			}
			t.push(t.pop() + ".");
			t.push(`<span class="hotpink">${His}对你的忠诚增加了。</span>`);
			eventSlave.devotion += 4;
			return t;
		}
	}
};
