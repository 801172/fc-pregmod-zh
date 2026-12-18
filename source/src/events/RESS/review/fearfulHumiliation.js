App.Events.RESSFearfulHumiliation = class RESSFearfulHumiliation extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				canTalk,
				canHear,
				s => s.fetish === "humiliation" || s.energy > 95,
				s => s.devotion <= 50,
				s => s.devotion >= -20,
				s => canDoAnal(s) || canDoVaginal(s),
				s => s.anus !== 0,
				s => s.vagina !== 0,
				s => s.fetishKnown === 1,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);

		App.Events.drawEventArt(node, eventSlave);

		App.Events.addParagraph(node, [
			`即使 ${he} 还不是一个真正忠诚的性奴隶，`,
			contextualIntro(V.PC, eventSlave, true),
			`通常服从命令。${He}在被下达任何性命令时都会羞得满脸通红，但当${he}被命令在他人面前——甚至在其他奴隶面前——服侍时，${his}对羞辱的真实感受就显露无遗。有时似乎，围观${him}被爱抚、被使用或被操的人数，会直接缩短${him}与${his}下一次脸红甚至抽泣着高潮之间的距离。`
		]);

		App.Events.addResponses(node, [
			new App.Events.Result(`公开向${him}证明${his}受辱之深`, prove),
			new App.Events.Result(`在${him}被公开使用之前，对${him}使用诱饵调包的手段`, tactic),
		]);

		function prove() {
			let r = [];
			r.push(`你拖来一个惊恐、窘迫的，`);
			if (eventSlave.belly >= 1500) {
				if (eventSlave.bellyPreg >= 0) {
					r.push(`pregnant`);
				} else {
					r.push(`swollen`);
				}
			}
			r.push(`然后让 ${eventSlave.slaveName} 一丝不挂地走进公共大厅。一小群路人围拢过来，咧嘴笑着，欣赏 ${his} 的裸体，并期待着一场表演。令 ${his} 惊讶的是，你命令 ${him} 花几分钟讲述 ${his} 的人生故事。${He} 起初犹豫，但还是服从了，直到 ${he} 接近现在时，才意识到 ${his} 的人生故事竟是如此凄惨的堕落与屈辱。${He} 颤抖着继续，简短描述 ${his} 目前的生活，哭了一点，并因情欲而颤抖。在你的一声低语命令下，${he} 结束了`);
			if (!canTalk(eventSlave)) {
				r.push(`在尴尬的姿势中，"现在我的 ${getWrittenTitle(eventSlave)} 要在公共场合fuck我这毫无价值的身体。"`); // not spoken!
			} else {
				r.push(Spoken(eventSlave, `"现在我的 ${Master} 要在公共场所操我这具毫无价值的身体。"`));
			}
			r.push(`你让${him}站在那里，${he}因羞耻与性快感交织而哭泣。`);
			if (!canDoVaginal(eventSlave)) {
				r.push(`${He}`);
				if (eventSlave.dick > 0) {
					r.push(`尽管 ${he} 已经疲软，还是射了出来`);
				} else {
					r.push(`即使 ${he} 的阴道已满，仍达到高潮`);
				}
				r.push(`with the shame,`);
				if (V.PC.dick === 0) {
					r.push(`${his} 肛门紧贴着你插入并抽动的 strapon。`);
				} else {
					r.push(`让从${his}肛门滴出的精液又多了一小道可怜兮兮的细流。`);
				}
			} else {
				if (V.PC.dick === 0) {
					r.push(`你让${him}用${his}的妓女嘴清理掉${his}的阴道分泌物，然后再把你的 strapon 取下来。`);
				} else {
					r.push(`当你从${his}紧缩的阴道中抽出时，精液顺着${his}颤抖的大腿流下。`);
				}
			}
			r.push(`<span class="devotion inc">${He} 对你更加顺从了，</span> 并且 <span class="reputation inc">你的声望提升了。</span>`);
			eventSlave.devotion += 4;
			repX(500, "event", eventSlave);
			if (canDoVaginal(eventSlave)) {
				r.push(VCheck.Vaginal(eventSlave, 1));
			} else {
				r.push(VCheck.Anal(eventSlave, 1));
			}
			return r;
		}

		function tactic() {
			let r = []; // TODO: redo art with "nicest clothing"
			r.push(`你吩咐${him}梳洗干净，并穿上${his}最好的衣服。${He}困惑地照做了，又更加不解地发现你要带${him}去一家小酒吧共度美好的夜晚。你们一起分享`);
			if (canTaste(eventSlave)) {
				r.push(`tasty`);
			} else {
				r.push(`fancy`);
			}
			r.push(`用餐，听一位年长奴隶在小舞台上演奏动听的音乐。演出结束时，你俯身向 ${eventSlave.slaveName} ${his} 下达当晚的真正命令。${He} 吓得僵住，但最终还是挪着 ${his} 的脚步走上舞台，在所有顾客面前脱光衣服，说道`);
			if (!canTalk(eventSlave)) {
				r.push(
					`in embarrassed gestures,`,
					Spoken(eventSlave, `"请使用我吧，我很便宜。"`)
				);
			} else {
				r.push(Spoken(eventSlave, `"一次一信用币，如果你愿意在舞台上操我这具毫无价值的身体。"`));
			}
			r.push(`到了夜晚结束时，${he} 几乎被酒吧里的每个人都操过了，而 ${his} 对羞辱的渴望也得到了彻底的满足。当你从心满意足的酒保那里收取 ${his} 的收入时，${he} 躺在精液与疲惫汇成的水洼中，一动不动。<span class="yellowgreen">你收取了一笔可观的费用，</span> 而且 <span class="green">你的声望提升了。</span>`);
			repX(500, "event", eventSlave);
			cashX(100, "event", eventSlave);
			if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
				seX(eventSlave, "vaginal", "public", "penetrative", 10);
				seX(eventSlave, "anal", "public", "penetrative", 10);
				if (eventSlave.eggType === "human" && canGetPregnant(eventSlave)) {
					r.push(knockMeUp(eventSlave, 25, 2, -2));
				}
			} else if (canDoVaginal(eventSlave)) {
				seX(eventSlave, "vaginal", "public", "penetrative", 20);
				if (eventSlave.eggType === "human" && canGetPregnant(eventSlave)) {
					r.push(knockMeUp(eventSlave, 50, 0, -2));
				}
			} else {
				seX(eventSlave, "anal", "public", "penetrative", 20);
				if (eventSlave.eggType === "human" && canGetPregnant(eventSlave)) {
					r.push(knockMeUp(eventSlave, 50, 1, -2));
				}
			}
			return r;
		}
	}
};
