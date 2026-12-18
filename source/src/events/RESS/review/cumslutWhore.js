App.Events.RESSCumslutWhore = class RESSCumslutWhore extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.PC.dick !== 0,
		]; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.devotion > 20,
				s => s.fetishKnown === 1,
				s => [Job.PUBLIC, Job.WHORE, Job.GLORYHOLE].includes(s.assignment),
				s => s.fetish === "cumslut" || s.energy > 95, // Add condition !== "hates oral" ?
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, girl, hers
		} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const hands = hasBothArms(eventSlave) ? "hands" : "hand";

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		r.push(
			`Late at night,`,
			contextualIntro(V.PC, eventSlave, true),
			`回到顶层公寓的起居区。作为接客女郎的${his}一天到了尾声，尽管明显很疲惫，${he}仍带着明显的性满足微笑着。${he}时不时会露出迷醉的神情，舔舔${his}的嘴唇。${He}对精液痴迷到只要能吃上一口`
		);
		if (V.showInches === 2) {
			r.push(`mile`);
		} else {
			r.push(`kilometer`);
		}
		r.push(`肉棒真让${him}满足。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`${He} 一定还至少有一点空间`, room),
			new App.Events.Result(`在 ${his} 嘴里待了一整晚`, night),
			cumSlaves().length >= 5
				? new App.Events.Result(`让${him}可以获取奶牛场的阴茎奶`, cockmilk)
				: new App.Events.Result()
		]);

		function room() {
			r = [];
			r.push(`你把${eventSlave.slaveName}叫进来，问${he}有多满。${He}先是一脸困惑，但很快明白了你的意思。`);
			if (!canTalk(eventSlave) && (!hasAnyArms(eventSlave))) {
				r.push(`作为哑巴截肢者，${he}沟通能力很差，`);
				if (eventSlave.inflationType === "cum") {
					if (eventSlave.bellyFluid >= 10000) {
						r.push(`但 ${he} 突出着 ${his} 极其膨胀的精液腹部，并张开， ${his} 的意图显而易见。`);
					} else if (eventSlave.bellyFluid >= 5000) {
						r.push(`但${he}扭动身体，让${his}充满精液的腹部发出响亮的声音，然后张开。`);
					} else {
						r.push(`但${he}伸出${his}布满精液的腹部，张开，${his}的意图显而易见。`);
					}
				} else {
					r.push(`但${he}确实看起来很饿。`);
				}
			} else if (!canTalk(eventSlave)) {
				if (eventSlave.inflationType === "cum") {
					if (eventSlave.bellyFluid >= 10000) {
						r.push(`${He} 搓揉着 ${his} 极度膨胀的精液腹部，做出一个"从不"的手势，然后又做出一个"足够"的手势。`);
					} else if (eventSlave.bellyFluid >= 5000) {
						r.push(`${He} 淫荡地扭动着 ${his} 装满精液的腹部，做出一个"需要"的手势，然后又做出一个"更多"的手势。`);
					} else {
						r.push(`${He} 轻拍 ${his} 被精液胀满的肚子，做出一个表示“很多”的手势，然后又做出一个表示“空间”的手势。`);
					}
				} else {
					r.push(`${He} 朝 ${his} 做手势`);
					if (eventSlave.belly >= 1500) {
						r.push(belly);
					}
					r.push(`腹部，做出“饱了”的手势，然后做出“永远不”的手势。`);
				}
			} else {
				if (eventSlave.inflationType === "cum") {
					if (eventSlave.bellyFluid >= 10000) {
						r.push(
							`${He} 淫荡地抚摸着 ${his} 极度膨胀的精液腹部，`,
							Spoken(eventSlave, `"哦，${Master}，我今天已经吃了这么多精液，但如果你还给我提供更多的，我忍不住也会接受。我会找到一些空间，""`)
						);
					} else if (eventSlave.bellyFluid >= 5000) {
						r.push(
							`${He} 淫荡地摇晃着 ${his} 装满精液的腹部，`,
							Spoken(eventSlave, `“哦，${Master}，我体内已经装了那么多，可我还是觉得好空。”`)
						);
					} else {
						r.push(
							`${He}轻拍着${his}充满精液的腹部，`,
							Spoken(eventSlave, `"哦${Master}，这点小肚子不算什么，我总是有地方装更多，"`)
						);
					}
				} else {
					r.push(Spoken(eventSlave, `"哦，${Master}，我再也不会被填满了，"`));
				}
				r.push(`${he} ${say}s`);
				if (eventSlave.lips > 70) {
					r.push(`越过${his}巨大的嘴唇`);
				} else if (eventSlave.piercing.lips.weight+eventSlave.piercing.tongue.weight > 2) {
					r.push(`越过${his}满是穿孔的嘴`);
				}
				r.push(r.pop() + `.`);
			}
			r.push(`${He} 热情地跑过来并热心地为你口交。当你射精时，${he} 快速地达到高潮`);
			if (canTaste(eventSlave)) {
				r.push(`taste`);
			} else {
				r.push(`feeling`);
			}
			r.push(`东西打在${his}上的`);
			if (V.PC.balls >= 10) {
				r.push(`嘴里，即便你的精液仍在不断流入${his}`);
				if (V.PC.balls >= 30) {
					r.push(`顺着喉咙，不断撑胀着可怜的${girl}。`);
				} else {
					r.push(`gullet.`);
				}
			} else {
				r.push(`嘴。`);
			}
			if (!canTalk(eventSlave)) {
				r.push(`${He}`);
				if (!canTaste(eventSlave)) {
					r.push(`(rather ironically)`);
				}
				r.push(`表明你味道很好。`);
			} else {
				r.push(
					Spoken(eventSlave, `"${Master}，你尝起来真不错，"`),
					`${he}`
				);
				if (!canTaste(eventSlave)) {
					r.push(`(rather ironically)`);
				}
				r.push(`purrs.`);
			}
			r.push(`<span class="trust inc">${He}变得</span>更信任，相信你愿意给${him}${he}想要的东西。`);
			eventSlave.trust += 4;
			seX(eventSlave, "oral", V.PC, "penetrative");
			return r;
		}

		function night() {
			r = [];
			r.push(`你今天很忙，因此在性交奴隶方面特别疏忽。自然地，这意味着你今晚将花时间在家中四处走动，使用你的活体性器具。你命令${eventSlave.slaveName}跟随你并协助你。${He}很累，所以`);
			if (!hasAnyArms(eventSlave)) {
				r.push(`you bring`);
				if (isAmputee(eventSlave)) {
					r.push(`${his} limbless torso`);
				} else {
					r.push(`${him}`);
				}
				r.push(`作为精液的接收器。每当你要在另一个奴隶身上射精时，你会抽出并注入${his}的口中。`);
			} else {
				r.push(`你让${him}温顺地跟着，一边轻柔地自慰，一边使用其他奴隶，或者只是慵懒地看着。但每当你快要高潮时，你就换到${his}的嘴里，让${him}用${his}疲惫的${hands}吸吮并套弄几下，把你弄到高潮。`);
			}
			r.push(`当你把精疲力竭的${eventSlave.slaveName}安置到床上时，${he}已沉浸在由精液带来的快感所引发的迷蒙之中。<span class="devotion inc">${He}对你变得更加顺从了。</span>`);
			eventSlave.devotion += 4;
			seX(eventSlave, "oral", V.PC, "penetrative", 5);
			return r;
		}

		function cockmilk() {
			eventSlave.devotion += 10;
			cashX(random(500, 1000), "event", eventSlave);
			return `你告诉${him}，你有一件性玩具可以让${him}使用。这并不算太稀奇，所以${he}来到你的办公室时并没有太多期待。${He}不明白为什么你的桌上放着一个巨大的密封罐，里面装满了新鲜的精液，但当你解释说这是让${hers}在工作时玩弄的东西时，${he}开始兴奋得蹦蹦跳跳。并非所有${his}的顾客都对精液玩弄感兴趣，但相当多的人感兴趣，而${he}花在清理那些产生的美妙污秽上的时间几乎和${he}制造它们的时间一样多。<span class="cash inc">能期待${his}下一位顾客的<span class="devotion inc">妓女</span>是很有价值且</span>有利可图的</span>。`;
		}
	}
};
