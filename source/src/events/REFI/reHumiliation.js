App.Events.REFIHumiliation = class REFIHumiliation extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // event slave /InterestTargetID
				s => App.Events.qualifiesForREFIeventSlave(s)
			],
			[ // and subslave /subID
				s => App.Events.qualifiesForREFIsubSlave(s, "humiliation"),
				s => ((s.anus > 0 && canDoAnal(s)) || (s.vagina > 0 && canDoVaginal(s))),
				s => s.belly < 30000
			]
		];
	}

	execute(node) {
		const [eventSlave, subSlave] = this.actors.map(a => getSlave(a));
		const {He, he, his, him, himself} = getPronouns(eventSlave);
		const {he2, his2, him2, He2} = getPronouns(subSlave).appendSuffix("2");

		App.Events.drawEventArt(node, [eventSlave, subSlave], [eventSlave.clothes, "no clothing"]);


		if (canDoVaginal(subSlave) && subSlave.vagina > 0) {
			seX(subSlave, "vaginal", V.PC, "penetrative");
			if (canPenetrate(V.PC)){
				tryKnockMeUp(subSlave, 5, 0, V.PC);
			}
		} else {
			seX(subSlave, "anal", V.PC, "penetrative");
			if (canPenetrate(V.PC)){
				tryKnockMeUp(subSlave, 5, 1, V.PC);
			}
		}

		let t = [];
		t.push(`你有`);
		t.push(contextualIntro(V.PC, subSlave, true));
		t.push(`把${subSlave.slaveName}抵在俯瞰公共中庭的阳台栏杆上。下方的路人看不到你，但他们肯定能看到${subSlave.slaveName}的上半身，以及${he2}承受你阴茎的样子。${He2}因性爱而满脸通红，也因${his2}标志性的、在有人围观时既兴奋又羞耻的混合情绪而脸红。${He2}装模作样地试图掩饰${he2}正在被干的事实，但显而易见。完事后，你把${him2}从栏杆上拉下来，好让${he2}清理干净。`);
		t.push(contextualIntro(subSlave, eventSlave, true));
		if (canSee(eventSlave)) {
			t.push(`saw`);
		} else {
			t.push(`heard`);
		}
		t.push(`这场暴露狂欢的收场，并且似乎对此很感兴趣。`);
		App.Events.addParagraph(node, t);
		t = [];

		t.push(`${eventSlave.slaveName} 在解释 ${himself} 前犹豫了一下，而 ${SlaveTitle(eventSlave)} 显然被激起了兴趣：`);
		if (eventSlave.chastityPenis === 1) {
			t.push(`${he}正有一串串前列腺液从${his}的贞操笼里漏出。`);
		} else if ((eventSlave.dick > 0) && (eventSlave.hormoneBalance >= 100)) {
			t.push(`尽管${his}充满激素的身体再也无法让${his}的阴茎硬起来，但${he}的${his}器官上仍挂着一串前液。`);
		} else if (eventSlave.dick > 0 && eventSlave.balls > 0 && eventSlave.ballType === "sterile") {
			t.push(`尽管${his}无用的睾丸已经使不出力气让${his}的阴茎再硬起来，${he}却有一串前列腺液从${his}疲软的阴茎上滴落。`);
		} else if ((eventSlave.dick > 0) && (eventSlave.balls === 0)) {
			t.push(`尽管${his}被阉割的身体再也无法让${his}的阴茎硬起来，但${he}的${his}疲软器官上仍挂着一串前液。`);
		} else if (canAchieveErection(eventSlave)) {
			if (eventSlave.dick > 4) {
				t.push(`${his} 巨大的阴茎挺立着，像一根桅杆。`);
			} else if (eventSlave.dick > 2) {
				t.push(`${he}正表现出令人印象深刻的勃起。`);
			} else if (eventSlave.dick > 0) {
				t.push(`${his} 小小的阴茎坚硬如石。`);
			}
		} else if (eventSlave.dick > 7) {
			t.push(`${he}有一串前列腺液从${his}勃起的阴茎上流下。`);
		} else if (eventSlave.dick > 0) {
			t.push(`${he}有一串前列腺液从${his}疲软的阴茎上流下。`);
		} else if (eventSlave.clit > 0) {
			t.push(`${his} 大阴蒂明显充血。`);
		} else if (eventSlave.vagina > -1) {
			if (eventSlave.nipples !== "fuckable") {
				t.push(`${his} 乳头变硬且`);
			}
			t.push(`${his}的阴唇上泛着光泽。`);
		} else if (eventSlave.balls > 0) {
			if (eventSlave.nipples !== "fuckable") {
				t.push(`${his} 乳头变硬且`);
			}
			t.push(`从${his}毫无特征的裆部流出一股明显的预精液。`);
		} else {
			if (eventSlave.nipples !== "fuckable") {
				t.push(`${his} 乳头变硬且`);
			}
			t.push(`${him}周围弥漫着明显的情欲气息。`);
		}
		t.push(`闪过一丝嫉妒`);
		if (canSee(eventSlave)) {
			t.push(`在${his}眼中，当${he}看见时`);
		} else {
			t.push(`当${he}倾听时拂过${his}的脸`);
		}
		t.push(`${subSlave.slaveName}对当众被使用的满足感。可以选择鼓励这种对羞辱的迷恋，或者暂时引导${him}远离它。`);


		App.Events.addParagraph(node, t);
		App.Events.addResponses(node, [
			new App.Events.Result(`把${him}也变成羞辱恋物癖者`, turn, virginityWarning()),
			new App.Events.Result(`暂时引导${him}远离羞辱癖好`, steer),
		]);

		function virginityWarning() {
			if (canDoVaginal(eventSlave) && eventSlave.vagina === 0 && (eventSlave.anus === 0 || !canDoAnal(eventSlave))) {
				return `此选项将夺走${his}的童贞`;
			} else if (eventSlave.anus === 0) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
			return null;
		}

		function turn() {
			t = [];

			t.push(`你带 ${eventSlave.slaveName} 到栏杆处，那里是 ${subSlave.slaveName} 刚才离开的地方。很长一段时间里，你只是玩弄 ${his} 裸露的乳房，`);
			if (canSee(eventSlave)) {
				t.push(`要求${him}直视任何盯着${him}看的下层民众的眼睛。`);
			} else {
				t.push(`确保让${him}清楚知道有多少路人正在色眯眯地盯着${him}。`);
			}
			t.push(`${He}因极度难堪而抽泣颤抖`);
			if (canSee(eventSlave)) {
				t.push(`当${he}与一个又一个人四目相对。`);
			} else {
				t.push(`当${he}听到旁观者每一次吹口哨和起哄声时。`);
			}
			t.push(`经历足够多之后，${he}的性欲被激发到如此程度，以至于${he}几乎立刻就会因剧烈的 orgasm 而抽搐`);
			if ((canDoVaginal(eventSlave) && eventSlave.vagina > 0) || (canDoAnal(eventSlave) && eventSlave.anus > 0)) {
				t.push(`在你从后面进入${him}之后。`);
			} else {
				t.push(`曾经用手抚过${his}的胯部。`);
			}
			t.push(`<span class="devotion inc">${He}变得更加顺从，</span>而<span class="fetish gain">${his}的性欲现在集中在公开羞辱上。</span>`);
			if (canDoVaginal(eventSlave) && (eventSlave.vagina > 0 || eventSlave.anus === 0)) {
				t.push(VCheck.Vaginal(eventSlave, 1));
			} else if (canDoAnal(eventSlave)) {
				t.push(VCheck.Anal(eventSlave, 1));
			}
			eventSlave.devotion += 4;
			eventSlave.fetish = "humiliation";
			eventSlave.fetishKnown = 1;
			eventSlave.fetishStrength = 65;
			return t;
		}

		function steer() {
			t = [];
			t.push(`好奴隶应该按照主人的心意兴奋起来，而不是依着自己愚蠢的倾向。在${he}来得及表达${his}对羞辱的兴趣之前，你把${eventSlave.slaveName}叫了过来，在办公室里私下操了${him}。你会留意${him}，经过这次纠正，<span class="devotion inc">${he}会变得更加顺从。</span>`);
			if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
				t.push(VCheck.Vaginal(eventSlave, 1));
			} else if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
				t.push(VCheck.Anal(eventSlave, 1));
			} else {
				t.push(SimpleSexAct.Player(eventSlave));
			}
			eventSlave.devotion += 4;
			return t;
		}
	}
};
