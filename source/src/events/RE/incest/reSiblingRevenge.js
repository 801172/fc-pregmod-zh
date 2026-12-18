App.Events.RESiblingRevenge = class RESiblingRevenge extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seeIncest === 1
		];
	}

	actorPrerequisites() {
		return [
			[
				(s) => s.sisters > 0,
				(s) => s.origin === "$He被$his的姐姐卖为奴隶。",
				canPenetrate,
			],
			[
				(s) => s.anus === 0,
				(s) => getSlave(this.actors[0]).devotion > (s.devotion + 20),
				(s) => areSisters(getSlave(this.actors[0]), s) > 0,
			]
		];
	}

	execute(node) {
		let r = [];
		const youngerSis = getSlave(this.actors[0]);
		const olderSis = getSlave(this.actors[1]);
		const {
			He, His,
			he, him, his, himself,
		} = getPronouns(youngerSis);
		const {
			title: Master
		} = getEnunciation(youngerSis);

		const {
			his2, him2, sister2, girl2
		} = getPronouns(olderSis).appendSuffix("2");

		App.Events.drawEventArt(node, [youngerSis, olderSis], "no clothing");

		r.push(
			`${youngerSis.slaveName} 现在要接受检查，其年长的 ${sister2} 曾试图把 ${him} 卖给你。像往常一样，你在检查中不断询问 ${his} 的职责、${his} 对 ${his} 身体状况的感受以及经历。多了解自己的财产绝不是坏事。当检查到 ${youngerSis.slaveName} 的屁眼时，你问 ${he} 是否喜欢让 ${his} 年长的 ${sister2} 卖掉 ${his} 的屁股。`,
			Spoken(youngerSis, `"不, ${Master},"`),
			`${he} says.`
		);
		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`以牙还牙，公平合理`, turn));
		choices.push(new App.Events.Result(`让${him}实施${his}的复仇，但提醒${him}${his}的身份`, place));
		App.Events.addResponses(node, choices);

		function turn() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`${olderSis.slaveName}被带了进来。你捂住${him2}的嘴，将挣扎的婊子扔到沙发上，按住${him2}。然后，你命令那双眼睛睁得大大的${youngerSis.slaveName}`);
			if (canDoAnal(olderSis)) {
				r.push(`sodomize`);
			} else {
				r.push(`facefuck`);
			}
			r.push(`${his} ${sister2}。${He} 张大嘴巴盯了一会儿，但还是顺从地走了过来。${His} 的脸上混杂着一种奇怪的复仇般的急切、厌恶，甚至还有一丝情欲。${He} 把 ${himself} 猛地塞进拼命挣扎的 ${girl2} 的`);
			if (canDoAnal(olderSis)) {
				r.push(`butt`);
			} else {
				r.push(`jaw`);
			}
			r.push(`毫不留情。${His} 的阴茎是`);
			if (youngerSis.dick < 3) {
				r.push(`pathetically small,`);
			} else if (youngerSis.dick < 5) {
				r.push(`没有什么特别之处，`);
			} else if (youngerSis.dick < 7) {
				r.push(`诚然，这不可小觑，`);
			} else {
				r.push(`你奴隶们极为嫉妒的根源，`);
			}
			r.push(`但看 ${olderSis.slaveName} 的反应，这简直就像棒球棍一样。${youngerSis.slaveName} 很少能插入什么，大多只是充当口交婊子${canDoAnal(youngerSis) ? "and anal cocksleeve" : ""}，所以 ${he} 立刻就高潮了，并轮到自己把 ${olderSis.slaveName} 按住${canDoAnal(olderSis) ? `这样你就能捡别人剩下的了 ${his2} spasming butthole` : ""}.`);
			r.push(`<span class="devotion inc">${youngerSis.slaveName} 对你更加忠诚，</span> 而 ${olderSis.slaveName} <span class="trust inc">恨你</span>，并且 <span class="trust dec">更害怕你了，</span>${canDoAnal(olderSis) ? `and <span class="virginity loss">${olderSis.slaveName} has lost ${his2} anal virginity.</span>` : `.`}`);
			youngerSis.devotion += 4;

			olderSis.trust -= 5;
			olderSis.devotion -= 4;
			if (canDoAnal(olderSis)) {
				olderSis.anus = 1;
				seX(youngerSis, "penetrative", olderSis, "anal");
			} else {
				seX(youngerSis, "penetrative", olderSis, "oral");
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function place() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`${olderSis.slaveName} 被带了进来。你堵住 ${him2} 的嘴，把反抗的婊子扔到沙发上，并把 ${him2} 按在那里。然后，你专横地命令瞪大眼睛的 ${youngerSis.slaveName} 把 ${his} 的鸡巴`);
			if (canDoAnal(olderSis)) {
				r.push(`插入${his}的${sister2}，`);
			} else {
				r.push(`在${his}的${sister2}嘴里，`);
			}
			r.push(`然后把它固定在那里。${He} 张着嘴愣了一会儿，但还是顺从地走了过来。${His} 的脸上混杂着复仇般的急切、厌恶，甚至还有一丝情欲，神情十分古怪。${He} 把 ${himself} 推入拼命挣扎的 ${girl2} 的`);
			if (canDoAnal(olderSis)) {
				r.push(`butt`);
			} else {
				r.push(`jaw`);
			}
			r.push(`毫不留情。${His} 的阴茎是`);
			if (youngerSis.dick < 3) {
				r.push(`pathetically small,`);
			} else if (youngerSis.dick < 5) {
				r.push(`没有什么特别之处，`);
			} else if (youngerSis.dick < 7) {
				r.push(`诚然，这不可小觑，`);
			} else {
				r.push(`你奴隶们极为嫉妒的根源，`);
			}
			r.push(`但从${olderSis.slaveName}的反应来看，那简直就像一根棒球棍。${youngerSis.slaveName}服从您的命令，在插入${himself}后保持不动。你`);
			if (V.PC.dick === 0) {
				r.push(`don a strap-on,`);
			}
			r.push(`move around`);
			if (canDoAnal(youngerSis)) {
				r.push(`在${him}身后，开始后庭`);
			} else {
				r.push(`在${him}面前，开始用脸`);
			}
			r.push(`轮流干着 ${him}，慢慢让 ${him} 找到一种节奏，使 ${he} 能同时操人和被操。${He} 承受的比 ${he} 给予的猛烈得多，但 ${he} 经验足够丰富，所以 ${he} 很快就来了。`);
			r.push(`<span class="devotion inc">${youngerSis.slaveName} 对你更加忠诚了，</span> 而 <span class="devotion dec">${olderSis.slaveName} 变得更加叛逆，</span>${(canDoAnal(olderSis)) ? ` and <span class="virginity loss">${olderSis.slaveName} has lost ${his2} anal virginity.</span>` : `.`}`);
			youngerSis.devotion += 4;
			if (canDoAnal(youngerSis)) {
				seX(youngerSis, "anal", V.PC, "penetrative");
			} else {
				seX(youngerSis, "oral", V.PC, "penetrative");
			}

			olderSis.devotion -= 5;
			if (canDoAnal(olderSis)) {
				olderSis.anus = 1;
				seX(youngerSis, "penetrative", olderSis, "anal");
			} else {
				seX(youngerSis, "penetrative", olderSis, "oral");
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
