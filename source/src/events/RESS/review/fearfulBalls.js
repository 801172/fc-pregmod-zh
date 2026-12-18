App.Events.RESSFearfulBalls = class RESSFearfulBalls extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seeExtreme === 1
		]; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.assignment !== Job.QUARTER,
				s => s.balls > 1,
				s => s.scrotum > 0,
				s => s.devotion <= 20,
				s => s.trust <= 20,
				s => s.rules.speech !== "restrictive",
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const hands = (hasBothArms(eventSlave)) ? `hands` : `hand`;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		const r = new SpacedTextAccumulator(node);
		r.push(
			App.UI.DOM.slaveDescriptionDialog(eventSlave),
			`在服从方面仍存在问题，尤其是${his}作为……的恰当角色`,
		);
		if (girl === "girl") {
			r.push(`female`);
		}
		r.push(`用于放置阴茎的容器。尽管它们几乎是一个过于显而易见的解释，但很难避免 ${his} 对 ${his} 性腺的保留作为 ${his} 行为问题的可能解释。它们确实有助于 ${his} 不够完美的女性荷尔蒙平衡。`);
		r.toParagraph();

		r.push(`It's time for ${his} routine inspection, and ${he}'s 赤身裸体地站在你面前。 ${He} certainly doesn't find ${his} sexually vulnerable position arousing; ${he}'s totally flaccid. The physical manifestations of ${his} 就摆在你面前，而且毫无防备。`);

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`以阉割威胁 ${him}`, threaten),
			new App.Events.Result(`用痛苦强迫服从`, pain),
			new App.Events.Result(`Geld ${him} gradually`, geld),
		]);

		function threaten() {
			const r = new SpacedTextAccumulator();
			r.push(`你打开书桌的一个抽屉，取出一把锋利无比的陶瓷刀。`);
			if (canSee(eventSlave)) {
				r.push(`你装模作样地检查了一下它的边缘，然后把它放在桌上，意味深长地看着${his}的阴囊。${He}瞪大眼睛看着这一幕`);
			} else {
				r.push(`你描述了你从桌子里拿出的东西以及它如何轻易地可以用来移除${his}的睾丸袋。${He}的阴茎略微向${his}的头部倾斜`);
			}
			r.push(`直到${he}明白了你的意思，然后瘫倒在地，几乎尿湿了${himself}。`);
			if (!canTalk(eventSlave)) {
				r.push(`${He}疯狂地利用${his} ${hands}向你承诺绝对服从，只要你能让${him}免于去势。`);
			} else {
				r.push(`${He} 含泪恳求道：“求你了，不要`);
				if (eventSlave.rudeTitle === 1) {
					r.push(PoliteRudeTitle(eventSlave));
				} else {
					r.push(Master);
				}
				r.addToLast(Spoken(eventSlave, `! Please let me keep them! Please!"`));
			}
			r.push(`你耐心地告知 ${him}，${he} 可以——暂时可以，只要 ${he} 是个乖巧的小 ${girl}。${He} 倒退着逃出房间，一边鞠躬、磕头，一边不住地感谢你，反复说着绝望的 <span class="trust dec"> 承诺会好好表现。</span>`);
			eventSlave.trust -= 5;
			r.toParagraph();
			return r.container();
		}

		function pain() {
			const r = new SpacedTextAccumulator();
			r.push(`你推着毫无反抗的${his}`);
			if (eventSlave.belly >= 5000) {
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`gravid`);
				} else {
					r.push(`swollen`);
				}
			}
			r.push(`把身体压到沙发上，抓住 ${his} 的阴囊。当 ${he} 感受到你紧紧的握力时，${he} 一阵痉挛，本能地试图挣脱，但当 ${he} 感受到警告性一捏的痛苦时，便瘫软下来。你在 ${his} 的阴囊根部套上一个紧橡胶环，让 ${him} 在沙发上痛苦地扭动。让 ${him} 扭动了一会儿后，你告诉 ${him}，只要 ${he} 让你高潮，${he} 就可以把它取下来。${He} 手忙脚乱地摸索你的`);
			if (V.PC.dick === 0) {
				r.push(`开始舔阴茎并急切地开始进行口交；过了一会儿你感到无聊，开始骑着${his}的脸。你终于达到了高潮`);
			} else {
				r.push(`鸡巴，开始拼命地为你口交`);
				if (V.PC.vagina !== -1) {
					r.push(`and eat you out`);
				}
				r.push(`你让${him}干了一会儿活，随后觉得无聊，便朝${his}的脸颊狠狠扇了几巴掌。你把精液射在${canPenetrateThroat(V.PC) ? `down ${his} throat` : `into ${his} mouth`}`);
			}
			r.push(`and then stand,`);
			if (canSee(eventSlave)) {
				r.push(`brandishing the knife.`);
			} else {
				r.push(`挥刀在空中划过。`);
			}
			if (canSee(eventSlave)) {
				r.push(`${His} 的眼睛很大`);
			} else {
				r.push(`${He} grimaces`);
			}
			r.push(`惊恐万分，但 ${he} 保持不动。${His} 的私处已经麻木到 ${he} 不得不`);
			if (canSee(eventSlave)) {
				r.push(`look down`);
			} else {
				r.push(`让${his}的手抚过${his}的阴囊`);
			}
			r.push(`你心惊胆战地确认自己割开的是橡胶，而不是${him}。${He}离开了，随着血液流回${his}的睾丸，针刺般的麻木感痛苦地重新蔓延进${him}，含泪保证<span class="trust dec">不再惹麻烦。</span>`);
			eventSlave.trust -= 5;
			seX(eventSlave, "oral", V.PC, "penetrative");
			r.toParagraph();
			return r.container();
		}

		function geld() {
			const r = new SpacedTextAccumulator();
			r.push(`你推着毫无反抗的${his}`);
			if (eventSlave.belly >= 5000) {
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`gravid`);
				} else {
					r.push(`swollen`);
				}
			}
			r.push(`将身体压在沙发上，抓住${his}的阴囊。当${he}感觉到你紧紧握住时，${he}猛地痉挛，本能地想要挣脱，但当${he}感受到警告性一捏的剧痛时，便瘫软下来。你在${his}的阴囊根部套紧一个橡胶环，让${him}在沙发上痛苦地扭动，十分不适。你给${his}的手戴上皮质连指手套，以防${him}取下橡胶环，然后指出这是一种给牲畜去势的方法。${His}含泪的哀求持续不断，直到你对此感到厌烦，把${him}赶了出去。${capFirstChar(V.assistant.name)}追踪着${his}在生态建筑里痛苦哭泣地四处走动的许多个小时，直到血流不畅最终迫使${his}前往偏远的手术室。当那一刻来临时，你让${him}连续哀求了你一个小时，求你摘除${his}的睾丸，然后你才动手——而${he}实在太渴望从疼痛中解脱，以至于${he}照做了。这段经历让${him} <span class="health dec">受了点轻伤，</span> <span class="orange">被去势，</span> <span class="flaw gain">受到严重心理创伤，</span> 并且<span class="trust dec">愿意做任何事</span>来避免再受痛苦。`);
			eventSlave.behavioralFlaw = "odd";
			eventSlave.trust -= 20;
			eventSlave.balls = 0;
			eventSlave.scrotum = 0;
			surgeryDamage(eventSlave, 10);
			r.toParagraph();
			return r.container();
		}
	}
};
