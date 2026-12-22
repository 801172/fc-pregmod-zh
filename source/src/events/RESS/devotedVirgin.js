App.Events.RESSDevotedVirgin = class RESSDevotedVirgin extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canWalk,
				s => s.vagina === 0,
				s => s.trust > 20,
				s => s.devotion > 50,
				s => s.rules.speech !== "restrictive"
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself
		} = getPronouns(eventSlave);
		const {say, title: Master} = getEnunciation(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave);

		let t = [];

		t.push(App.UI.DOM.slaveDescriptionDialog(eventSlave));
		t.push(`走进你的办公室，礼貌地等待着，直到你示意 ${he} 可以得到你的注意。`);
		if (canTalk(eventSlave)) {
			t.push(`${He}${say}道：“${capFirstChar(Master)}，${Spoken(eventSlave, "我想知道鸡巴插进我的处女小穴是什么感觉。")}`);
			if (canSee(eventSlave)) {
				t.push(Spoken(eventSlave, `看到其他奴隶被性交，看起来非常有趣。`));
			} else if (canHear(eventSlave)) {
				t.push(Spoken(eventSlave, `听到其他奴隶被操的声音，听起来真的很有趣。`));
			} else {
				t.push(Spoken(eventSlave, `了解到其他许多奴隶被操弄的样子，似乎让这显得非常有趣。`));
			}
			t.push(Spoken(eventSlave, `我被它如此地激发了欲望。没有使用我的阴道，我就无法成为一个合格的性奴。请接受我的处女膜，${Master}。"`));
		} else {
			t.push(`${He}指着${his}的阴道，滑稽地模仿性交，然后用手势询问${he}是否可以用${his}的阴道为你服务。`);
		}
		t.push(`${He}分开${his}的双腿${eventSlave.belly >= 10000 ? `carefully and cocks ${his} hips` : `and cocks ${his} hips suggestively`} at you.`);
		App.Events.addParagraph(node, t);
		t = [];

		App.Events.addResponses(node, [
			new App.Events.Result(`不，向 ${him} 保证 ${he} 不需要成为妓女`, reassure),
			new App.Events.Result(`确保${his}的第一次令人愉快`, enjoy),
			new App.Events.Result(`确保 ${his} 的第一次fuck把 ${him} 放在 ${his} 的位置`, rape)
		]);

		function reassure() {
			t = [];

			t.push(`你善意地解释说，你决定暂时保住${his}的童贞——只是暂时。${He}显得有些沮丧，但还是勉强笑了笑，却发觉${himself}被从${his}上掀翻。`);
			if (!hasAnyLegs(eventSlave)) {
				t.push("stumps");
			} else if (!hasBothLegs(eventSlave)) {
				t.push("foot");
			} else {
				t.push("feet");
			}
			t.push(`而${eventSlave.bellyPreg >= 5000 ? "gently" : ""}被安置在沙发上。当${he}发现${himself}正被挑逗、爱抚和按摩，而不是被直接使用时，${He}惊讶地倒吸一口气。没过多久，${he}就把${his}整个压住`);
			if (eventSlave.belly >= 5000) {
				t.push(`${eventSlave.bellyPreg >= 3000 ? "gravid" : "rounded"}`);
			}
			t.push(`身体贴着你，因快感而颤抖。当你把${PC.dick === 0 ? "clitoris" : "dick"}在${his}双腿间${his}那湿润的阴户上磨蹭，小心翼翼不插入这个顺从的奴隶时，${He}几乎无法控制地颤抖起来。${He}离开你的办公室时，感觉<span class="hotpink">确实与${his} ${getWrittenTitle(eventSlave)}非常亲近</span>，并且似乎暂时忘记了${his}未被插入的阴道。`);

			eventSlave.devotion += 4;
			return t;
		}

		function enjoy() {
			t = [];

			t.push(`你把${him}带到沙发旁，${!canDoVaginal(eventSlave) ? `unfasten ${his} chastity,` : ""} 让 ${him} 坐在你的腿上，并挑逗地玩弄 ${his}`);
			if (eventSlave.belly >= 5000) {
				t.push(`${eventSlave.bellyPreg >= 3000 ? "gravid" : "rounded"}`);
			}
			t.push(`的身体很长时间了。每隔一段时间，你用手抚摸 ${his} 的阴唇，让 ${him} 发抖并把 ${himself} 抵在你身上，但你只有在可怜的过度兴奋的奴隶`);
			if (canTalk(eventSlave)) {
				t.push(
					`begs,`,
					Spoken(eventSlave, `我受不了了，${Master}！请fuck我，求你了。求你了！`)
				);
			} else {
				t.push(`开始伸手去抓你的 ${PC.dick === 0 ? "strap-on" : "cock"}，将其拉向 ${himself}。`);
			}
			t.push(`最后，你润滑了你的手。然后你慢慢地、温柔地将一根手指邀请式地推入 ${his} 紧致的处女阴道。${He} 已经濒临高潮，而你耐心地一寸寸地将你的 ${PC.dick === 0 ? "strap-on" : "cock"} 推入 ${his} 的阴道，而没有让 ${him} 达到高潮。你开始抽插，${he} 开始发出越来越重的呻吟声和呼吸声。你继续抽插，直到 ${he} 最终开始高潮；${PC.dick === 0 ? `${his} climactic shudders` : `the walls of ${his} tightening vagina`} 也会把你送过去。${He} 被留在一片 <span class="hotpink">性满足</span> 的迷雾中，这种感觉从 ${his} <span class="lime">新开启的阴道</span> 向外扩散，而 ${he} <span class="mediumaquamarine">现在对你信任得多</span>。`);
			if ((eventSlave.fetishKnown !== 1 || eventSlave.fetish !== "pregnancy") && fetishChangeChance(eventSlave) > jsRandom(1, 100)) {
				t.push(`${He} 这周还没结束就又回来了，渴望 <span class="lightcoral"> 另一根阳具插入 ${his} 的肛门。</span>`);

				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 65;
				eventSlave.fetish = "pregnancy";
			}

			eventSlave.devotion += 3;
			eventSlave.trust += 3;
			eventSlave.vagina = 1;
			seX(eventSlave, "vaginal", PC, "penetrative");
			if (canPenetrate(PC)) {
				tryKnockMeUp(eventSlave, 15, 0, V.PC);
			}
			return t;
		}

		function rape() {
			t = [];

			t.push(`你把 ${him} 扔到沙发椅上，就在你书桌旁边；${he} 无法阻止 ${himself} 因为 ${his} 的 ${isAmputee(eventSlave) ? "stumps" : "limbs"} 摆动而失去平衡。${He} 犹豫地环顾四周；${he} 已经开始怀疑这是否是个错误。片刻之后，${he} 确认了这一点，因为 ${he} 感觉到 ${!canDoVaginal(eventSlave) ? `${his} vaginal chastity ripped off and` : ""} 润滑的 ${PC.dick === 0 ? "strap-on" : "dickhead"} 带来灼热感，强行将 ${his} 处女的阴道撑开。你的 ${his} 脸被塞进皮革垫子深处，你忽略来自 ${him} 的闷声。${He} 松弛地试图放松，以迎合 ${his} 亲爱的主人，但来自 ${his} 阴部的痛苦感觉让 ${him} 开始无法控制地扭动。${He} 抵抗着沙发，努力承受这猛烈的冲击。当你结束时，可怜的奴隶就躺在沙发上，脸上带着 ${PC.dick !== 0 ? `thin dribble of ejaculate escaping from ${his}` : ""} <span class="lime">新被侵犯的阴道，</span> 一串干涸的泪水沿着 ${his} 的脸庞两侧流下，${eventSlave.dick > 0 ? `在……顶端的一滴前液 ${his} totally flaccid dick,` : ""}，以及对<span class="gold">${his}在生活中的位置有了新的理解。</span>`);
			if ((eventSlave.fetishKnown !== 1 || eventSlave.fetish !== "submissive") && fetishChangeChance(eventSlave) > jsRandom(1, 100)) {
				t.push(`在这一周结束之前，很明显 ${he} 已经认真对待了那场强奸，现在将 ${his} 的身体视为某种 <span class="lightcoral">，供他人使用和虐待。</span>`);

				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 65;
				eventSlave.fetish = "submissive";
			}

			eventSlave.trust -= 5;
			eventSlave.vagina = 1;
			seX(eventSlave, "vaginal", PC, "penetrative");
			if (canPenetrate(PC)) {
				tryKnockMeUp(eventSlave, 15, 0, V.PC);
			}
			return t;
		}
	}
};
