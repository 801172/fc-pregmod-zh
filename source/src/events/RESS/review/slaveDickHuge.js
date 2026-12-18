App.Events.RESSSlaveDickHuge = class RESSSlaveDickHuge extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.rules.release.masturbation === 1,
				s => s.dick > 4,
				hasAnyArms,
				canAchieveErection,
				s => s.belly < 10000,
				s => s.chastityPenis !== 1,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself
		} = getPronouns(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		const r = new SpacedTextAccumulator(node);
		r.push(
			`你的奴隶们使用的淋浴间通风良好，墙壁透明，因此即使从你的办公桌前也能清楚地看到里面的人。深夜工作时，你看到`,
			contextualIntro(PC, eventSlave, true),
			`弓着身子坐在其中一个淋浴间的水下，${his}背对着你。你让你的终端聚焦于${him}，随后你得到了三个不同角度的画面：${eventSlave.slaveName}正在为${himself}口交。${He}不得不使劲弯下腰`,
		);
		if (eventSlave.belly >= 5000) {
			r.push(`并以一个非常别扭的角度`);
		}
		r.push(`让${his}的顶端变得巨大`);
		if (V.seeRace === 1) {
			r.push(eventSlave.race);
		}
		r.push(`dick`);
		if (eventSlave.belly >= 5000) {
			r.push(`around ${his}`);
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`pregnant`);
			}
			r.push(`belly and`);
		}
		r.push(`塞进${his}的嘴里，但${he}显然同样享受。让${him}自慰并不违反规则；${he}只是找到了一种令人印象深刻的方式。`);
		if (eventSlave.scrotum > 0) {
			if (eventSlave.balls >= 10) {
				r.push(`当${he}在${himself}上忙活时，${he}玩弄着${his}那对非人的睾丸，按摩并爱抚它们${he}，${he}能抚弄多少就抚弄多少，并与`);
				if (hasBothArms(eventSlave)) {
					r.push(`both hands.`);
				} else {
					r.push(`${his} hand.`);
				}
			} else if (eventSlave.balls > 8) {
				r.push(`当${he}服侍${himself}时，${he}玩弄着${his}硕大的睾丸，按摩并爱抚它们，用`);
				if (hasBothArms(eventSlave)) {
					r.push(`both hands.`);
				} else {
					r.push(`${his} hand.`);
				}
			} else if (eventSlave.balls > 5) {
				r.push(`当${he}服侍${himself}时，${he}玩弄着${his}巨大的睾丸，托住它们并轻轻挤压。`);
			} else if (eventSlave.balls > 3) {
				r.push(`当 ${he} 服侍 ${himself} 时，${he} 把玩着 ${his} 硕大的睾丸，来回滚动并轻轻挤压。`);
			} else if (eventSlave.balls > 1) {
				r.push(`当${he}为${himself}工作时，${he}玩弄着${his}的蛋蛋，用`);
				if (hasBothArms(eventSlave)) {
					r.push(`one`);
				} else {
					r.push(his);
				}
				r.push(`hand.`);
			}
		}

		r.toParagraph();
		App.Events.addResponses(node, [
			(canDoAnal(eventSlave) || canDoVaginal(eventSlave))
				? new App.Events.Result(`进入淋浴间并带走 ${him}`, shower, ((eventSlave.anus === 0 && canDoAnal(eventSlave)) || (eventSlave.vagina === 0 && canDoVaginal(eventSlave))) ? `此选项将夺走${his}的童贞` : null)
				: new App.Events.Result(),
			(PC.dick !== 0)
				? new App.Events.Result(`${he}唯一应该吮吸的鸡巴是${his} ${getWrittenTitle(eventSlave)}的`, suck)
				: new App.Events.Result(),
			(eventSlave.belly < 5000) && (canDoAnal(eventSlave) || canDoVaginal(eventSlave))
				? new App.Events.Result(`看看${he}能否在你操${him}时做那事`, take, virginityWarning())
				: new App.Events.Result(),
		]);

		function virginityWarning() {
			if (canDoVaginal(eventSlave) && (eventSlave.vagina === 0)) {
				return `此选项将夺走${his}的童贞`;
			} else if (!canDoVaginal(eventSlave) && (eventSlave.anus === 0)) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}

		function shower() {
			const r = new SpacedTextAccumulator();
			r.push(`${He} 忙得不可开交，以至于 ${he} 没有`);
			if (canHear(eventSlave)) {
				r.push(`hear`);
			} else {
				r.push(`notice`);
			}
			r.push(`你，直到你抓住${him}的腋下，把${him}拖到${his}脚边。${His}那巨大的龟头从${his}嘴里弹了出来，${he}惊讶地尖叫，而你顶入${his}`);
			if (eventSlave.belly >= 5000) {
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`gravid`);
				} else {
					r.push(`rounded`);
				}
				r.push(`body`);
			}
			r.push(`靠在淋浴间墙上，把你的`);
			if (PC.dick === 0) {
				r.push(`strap-on`);
			} else {
				r.push(`dick`);
			}
			r.push(`up ${his}`);
			if (canDoVaginal(eventSlave)) {
				r.push(`cunt.`);
			} else {
				r.push(`臀部。`);
			}
			r.push(`${He} 已经非常接近高潮，而 ${his} 阴茎摩擦着温暖、湿润的墙壁带来的刺激`);
			if (eventSlave.belly >= 1500) {
				r.push(`淋浴间和${his}的肚子，`);
			} else {
				r.push(`of the shower,`);
			}
			r.push(`更不用说被……的感觉`);
			if (canDoVaginal(eventSlave)) {
				r.push(`fucked,`);
			} else {
				r.push(`buttfucked,`);
			}
			r.push(`足够让${he}迅速达到高潮。`);
			if (eventSlave.balls === 3) {
				r.push(`${His} 的巨大射精量将淋浴墙涂满了精液。`);
			}
			r.push(`你抽出来，让${him}自己完成`);
			if (PC.dick === 0) {
				r.push(`giving you oral`);
			} else {
				r.push(`sucking your dick`);
				if (PC.vagina !== -1) {
					r.push(`以及吃你的阴道`);
				}
			}
			r.addToLast(`，因为${he}起初就吮吸${himself}。<span class="devotion inc">${He}对你变得更加顺从了。</span>`);
			eventSlave.devotion += 4;
			if (canDoVaginal(eventSlave)) {
				if (eventSlave.vagina === 0) {
					r.push(`<span class="virginity loss">这在${eventSlave.slaveName}的处女阴道中破裂了。</span>`);
					eventSlave.vagina = 1;
					r.push(`<span class="devotion inc">${He} 喜欢把 ${his} 的童贞输给你。</span>`);
					eventSlave.devotion += 4;
				}
				r.push(VCheck.Vaginal(eventSlave, 1));
			} else {
				if (eventSlave.anus === 0) {
					r.push(`<span class="virginity loss">这破开了${eventSlave.slaveName}的处女后穴。</span>`);
					eventSlave.anus = 1;
					r.push(`<span class="devotion inc">${He}很享受将${his}的后庭初夜献给你。</span>`);
					eventSlave.devotion += 4;
				}
				r.push(VCheck.Anal(eventSlave, 1));
			}
			r.toParagraph();
			return r.container();
		}

		function suck() {
			const r = new SpacedTextAccumulator();
			r.push(`${He} 忙得不可开交，以至于 ${he} 没有`);
			if (canHear(eventSlave)) {
				r.push(`hear`);
			} else {
				r.push(`notice`);
			}
			r.push(`you until you seize ${his} hair and pull ${his} head back. ${His} massive dickhead pops free of ${his} mouth and ${he} squeaks in surprise. The noise is cut off by a gag as you ram yourself ${canPenetrateThroat(V.PC) ? `down ${his} throat` : `into ${his} mouth`}. ${He} plays with your`);
			if (PC.vagina !== -1) {
				r.push(`cunt`);
			} else {
				r.push(`balls`);
			}
			r.push(`在你面对着${him}进行口交并用${his}的另一只手自慰时，${He}在你闯入时非常接近，以至于${he}在你之前就射精了。当你结束时，浴室里有很多精液。`);
			if (eventSlave.balls === 3) {
				r.push(`${His}巨大的睾丸做出了尤其重大的贡献。`);
			}
			r.push(`<span class="devotion inc">${He} 对你变得更加顺从。</span>`);
			eventSlave.devotion += 4;
			seX(eventSlave, "oral", PC, "penetrative");
			r.toParagraph();
			return r.container();
		}

		function take() {
			const r = new SpacedTextAccumulator();
			r.push(`你打断了${eventSlave.slaveName}，让${him}躺到附近的床上。经过一番准备性的拉伸，期间${his}那受挫的勃起无助地晃荡着，你成功将${his}的双脚踝放到${his}脑后。在这个姿势下，${he}设法重新吮吸${his}阴茎的顶端，而你则滑入${him}。`);
			if (canDoVaginal(eventSlave)) {
				r.push(VCheck.Vaginal(eventSlave, 1));
			} else {
				r.push(VCheck.Anal(eventSlave, 1));
			}
			r.push(`So contorted, ${his}`);
			if (canDoVaginal(eventSlave)) {
				r.push(`pussy`);
			} else {
				r.push(`anus`);
			}
			r.push(`角度不合适，难以舒适地`);
			if (canDoVaginal(eventSlave)) {
				r.push(`penetration,`);
			} else {
				r.push(`sodomy,`);
			}
			r.push(`所以 ${he} 很快就呻吟着、喘息着，将 ${his} 的阴茎插入 ${him} 的身体中。`);
			r.push(`${He} finishes`);
			if (eventSlave.balls >= 3) {
				r.push(`${his} enormous ejaculation`);
			}
			r.push(`送进 ${his} 自己的嘴里，然后`);
			if (PC.dick === 0) {
				r.push(`发现${himself}直接给你口交，因为你已经把假阳具摘了下来。`);
			} else {
				r.push(`将你的精液接纳进${his}如今盈满的喉咙。`);
				if (PC.vagina !== -1) {
					r.push(`${He} 几乎还没来得及吞咽，你就把你的阴户贴在了 ${his} 的嘴上。`);
				}
			}
			r.push(`<span class="devotion inc">${His}对你的忠诚度提高了。</span>`);
			eventSlave.devotion += 4;
			r.toParagraph();
			return r.container();
		}
	}
};
