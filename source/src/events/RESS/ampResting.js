App.Events.RESSAmpResting = class RESSAmpResting extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => (s.assignment === Job.REST || s.rules.rest === "mandatory"),
				isAmputee,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him
		} = getPronouns(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let r = [];
		r.push(`深夜，你正在书桌前工作，弧区系统悄悄标出了奴隶区里的重大动静。`);
		r.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), "'s"));
		r.push(`无肢躯干躺在床上，睡着了但因不适而挣扎。没有手臂和腿，床单似乎缠在了${him}身上。${He}正梦到某些性事；`);
		if (eventSlave.chastityPenis === 1) {
			r.push(`${his} 阴茎被束缚着，但分泌物已经`);
			if (eventSlave.prostate > 1) {
				r.push(`flowing`);
			} else if (eventSlave.prostate > 0 ) {
				r.push(`leaking`);
			} else {
				r.push(`barely dripping`);
			}
			r.push(`脱离贞操。`);
		} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
			r.push(`${he}无法维持勃起但${his}软弱的阴茎`);
			if (eventSlave.prostate > 1) {
				r.push(`正把${his}床单浸湿前列腺液。`);
			} else if (eventSlave.prostate > 0 ) {
				r.push(`挂着一滴前列腺液。`);
			} else {
				r.push(`分泌出一滴稀薄的前列腺液。`);
			}
		} else if (eventSlave.dick > 0) {
			const erection = eventSlave.dick > 4 ? "massive erection" : eventSlave.dick > 2 ? "erection" : "pathetic little erection";
			r.push(`${his} ${erection} 正在搭建帐篷`);
			if (eventSlave.prostate > 1) {
				r.push(`床单，因${his}过量前列腺液留下了一大块污渍`);
			} else {
				r.push(`sheet.`);
			}
		} else if (eventSlave.vagina === -1) {
			r.push(`${he} 正在摩擦床单，仿佛 ${he} 仍有生殖器。`);
			if (eventSlave.prostate > 1) {
				r.push(`生殖器，留下了一大片来自 ${his} 过量的前列腺液的污渍。`);
			} else {
				r.push(`genitals.`);
			}
		} else {
			r.push(`${his} 肉体在床单上留下了一处湿润的痕迹。`);
		}
		r.push(`在你注视下，${his} 熟睡的身体在床单下挣扎`);
		if (eventSlave.boobs >= 800) {
			r.push(r.pop() + ",");
			r.push(`${his} smothering tits`);
		}
		if (eventSlave.belly >= 10000) {
			r.push(r.pop() + ",");
			r.push(`${his} ${belly}`);
			if (eventSlave.bellyPreg >= 8000) {
				r.push(`pregnant`);
			}
			r.push(`belly`);
		}
		if (eventSlave.butt > 5) {
			r.push(r.pop() + ",");
			r.push(`${his} gigantic ass`);
		}
		r.push(`而 ${his} 没有四肢，最终让 ${him} 赤身裸体地躺在 ${his} ${eventSlave.rules.living === "spare" ? "pad" : "bed"} 上。过了片刻，${he} 开始抽搐般地发抖。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`Check on ${him}`, check),
			new App.Events.Result(`请将 ${him} warm`, warm),
			new App.Events.Result(`Leave ${him} be`, leave),
		]);

		function check() {
			r = [];
			r.push(`由于 ${he} 无肢`);
			if (eventSlave.health.illness > 0) {
				if (eventSlave.pregKnown === 1) {
					r.push(r.pop() + ",");
				} else {
					r.push(`and`);
				}
				r.push(`ill`);
			}
			if (eventSlave.pregKnown === 1) {
				r.push(`and pregnant`);
			}
			r.push(r.pop() + ",");
			r.push(`${his} 的健康比大多数奴隶都要脆弱。你去看望 ${him}，当 ${he} 仍不停发抖时，你把床单重新拉回 ${him} 身上，把 ${him} 掖好，好让 ${he} 能舒服地躺着。到了早上，${he} 不明白为什么 ${he} 这么暖和又休息得这么好，但 <span class="health inc">${his} 的健康因充足的睡眠而有所好转。</span>`);
			improveCondition(eventSlave, 10);
			return r;
		}

		function warm() {
			r = [];
			r.push(`你从背后温柔地搂着${him}，整晚与${his}同眠。`);
			if (eventSlave.bellyPreg >= 5000) {
				r.push(`pregnant`);
			} else {
				r.push(`limbless`);
			}
			r.push(`躯干被你的双臂环抱着。${He} 在 ${his} 的睡梦中依偎着你，享受着身体的温暖。当 ${he} 早上醒来时，${he} 惊讶地`);
			if (canSee(eventSlave)) {
				r.push(`see`);
			} else {
				r.push(`find`);
			}
			r.push(`是你在陪伴 ${him}，但经过片刻的困惑后，${he} 接受了这份意想不到的安慰，重新睡去。<span class="trust inc">${He} 对你更加信任了。</span>`);
			eventSlave.trust += 4;
			return r;
		}

		function leave() {
			healthDamage(eventSlave, 10);
			return `到了早上，${his}的嘴唇发紫，${he}几乎没了反应。你其他的奴隶让${him}重新恢复了活动，但<span class="health dec">${his}的健康已经受损。</span>`;
		}
	}
};


