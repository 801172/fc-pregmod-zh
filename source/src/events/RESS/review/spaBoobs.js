// cSpell:ignore faceful

App.Events.RESSSpaBoobs = class RESSSpaBoobs extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.spa > 0,
		]; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				canTalk,
				s => s.assignment !== Job.QUARTER,
				s => s.boobs > 2000,
				s => s.devotion > 20,
				s => s.trust > 20,
				s => canDoAnal(s) || canDoVaginal(s),
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, hers
		} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		const r = new SpacedTextAccumulator(node);
		r.push(
			`水疗中心蒸汽弥漫的空气和热水并不只供那些被分配在那里全职休息的奴隶使用。某天晚上，当你走进去泡掉一天的疲惫时，你看到了……的背影`,
			contextualIntro(PC, eventSlave, true)
		);
		r.addToLast(`的头靠在温水池边；${he}显然是下班后来的。`);
		if (canHear(eventSlave)) {
			r.push(`${He}没听见你进来，依然完全放松。`);
		} else {
			r.push(`${He}足够放松，能够脱离${his}耳聋通常迫使${him}处于的“高度戒备”状态。`);
		}
		r.push(`等你洗完澡`);
		if (S.Attendant) {
			r.addToLast(`, fucked the compliant ${S.Attendant.slaveName},`);
		}
		r.push(`并准备好进入水池后，${he}已经达到如此幸福放松的状态，${he}从泳池侧边的台沿把${his}的身体滑入水中，闭着${his}眼睛仰面漂浮。`);
		r.toParagraph();
		r.push(`这景象很滑稽。`);
		if (eventSlave.belly >= 5000 || eventSlave.weight > 95) {
			r.push(`Four`);
		} else {
			r.push(`Three`);
		}
		r.push(`有东西破开水面：${his} ${eventSlave.skin}的脸，`);
		if (eventSlave.belly >= 5000 || eventSlave.weight > 95) {
			r.push(`${his}`);
			if (eventSlave.belly >= 5000) {
				r.push(belly);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`gravid`);
				}
			} else {
				r.push(`fat`);
			}
			r.push(`腹部，以及两个巨大的乳房。`);
		} else {
			r.push(`以及两个巨大的乳房。`);
		}
		if (eventSlave.nipples === "huge") {
			r.push(`每个都顶着一个巨大的乳头，因放松和温泉的热度而柔软，但非常突出。`);
		}
		if (eventSlave.areolae > 1) {
			r.push(`${His} 的乳晕在每个乳头周围广泛展开。`);
		}
		if (eventSlave.boobsImplant/eventSlave.boobs >= .50) {
			r.push(`${His} 植入物使 ${his} 的胸部始终保持完全相同的形状，无论水中的电流如何变化，都暴露了它们的假性。`);
		} else if (eventSlave.boobsImplant === 0) {
			r.push(`${His} 自然的乳房随着水中的水流轻轻摆动。`);
		} else {
			r.push(`${His} 的胸部随着水中的流动轻轻摆动，比人们预期的要稍微坚硬一些。`);
		}
		if (eventSlave.belly >= 500000) {
			r.push(`真不可思议，${he} 顶着 ${his} 极度膨胀的腹部还能保持漂浮。`);
		} else if (eventSlave.weight > 95) {
			r.push(`水声拍打着${his}那松弛如岛的肚腩两侧。`);
		}
		r.push(`无论如何，${he}完全沉浸在水中的温暖与舒适之中——以及${his}胸口重负被卸下的轻松感之中`);
		if (eventSlave.belly >= 100000) {
			r.push(`and stomach`);
		}
		r.push(`for a brief moment.`);

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`靠着泳池边坐下，让${him}坐在你的腿上`, sit, (eventSlave.anus === 0) ? `此选项将剥夺 ${his} 的肛门处女膜` : null),
			new App.Events.Result(`在水下与 ${him} 交配`, fuck, virginityWarning()),
		]);

		function virginityWarning() {
			if (canDoVaginal(eventSlave) && (eventSlave.vagina === 0)) {
				return `此选项将夺走${his}的童贞`;
			} else if (!canDoVaginal(eventSlave) && (eventSlave.anus === 0)) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}

		function sit() {
			const r = new SpacedTextAccumulator();
			r.push(`你`);
			if (V.PC.dick === 0) {
				r.push(`戴上防水振动假阳具并`);
			}
			r.push(`步入水池，然后`);
			if (eventSlave.belly >= 450000) {
				r.push(`struggle to`);
			}
			r.push(`以新娘抱的方式把${him}从水中半抱起来，你的手臂托在${his}肩后和${his}膝弯后。`);
			if (canSee(eventSlave)) {
				r.push(`${His} eyes open`);
			} else {
				r.push(`${He} mumbles`);
			}
			r.push(`sleepily`);
			if (eventSlave.belly >= 1500) {
				r.push(`当${he}将一只手搭在${his} ${belly}的腹部上时，`);
			}
			r.push(`and ${he} ${say}s`);
			if (eventSlave.lips > 70) {
				r.push(`穿过${his}巨大的嘴唇，`);
			} else if (eventSlave.piercing.lips.weight+eventSlave.piercing.tongue.weight > 2) {
				r.push(`through ${his} piercings,`);
			} else {
				r.push(`quietly,`);
			}
			r.push(`“嗨，${Master}。”你靠着池边坐下，让${his}`);
			if (eventSlave.butt > 8) {
				r.push(`massive`);
			} else if (eventSlave.butt > 5) {
				r.push(`huge`);
			} else if (eventSlave.butt > 2) {
				r.push(`healthy`);
			} else {
				r.push(`trim`);
			}
			r.push(`臀部向下沉入你的腿上。${He}在你的上方扭动${himself}`);
			if (V.PC.dick === 0) {
				r.push(`phallus,`);
			} else {
				r.push(`dick,`);
			}
			r.push(`轻轻将它置于${his}的双臀之间，并向后仰起${his}的脖子亲吻你的下巴下方。${He}逐渐从${his}的发情恍惚中回过神来，越来越快地在${himself}身上来回骑乘，直到`);
			if (eventSlave.anus > 2) {
				r.push(`${his}的臀屄缝`);
			} else if (eventSlave.anus > 1) {
				r.push(`${his} 的肛门开口`);
			} else {
				r.push(`${his} 臀部的褶皱`);
			}
			r.push(`rests against your`);
			if (V.PC.dick === 0) {
				r.push(`强烈震动的穿戴式假阳具。`);
			} else {
				r.push(`肉棒。`);
			}
			r.push(`你抓住${his}的臀部，用力挺入${his}的直肠，引得${he}轻轻呜咽了一声，但${he}开始在ٔ水中轻轻起伏，被${himself}操弄着，${his}巨大的乳房上下晃动，激起一圈圈向外扩散的涟漪。${He}仍然非常放松，${his}的第一次高潮让${him}措手不及，`);
			if (eventSlave.balls > 0) {
				r.push(`${his} 的精液浮到表面；`);
				if (canSee(eventSlave)) {
					r.push(`${he}指着它咯咯笑`);
				} else {
					r.push(`${he} 感觉到它擦过${his}的皮肤，咯咯笑了`);
				}
				r.push(`before getting`);
			} else {
				r.push(`让${him}因余波而抽搐颤抖，同时${he}得到`);
			}
			r.push(`${his}双脚蹬在池沿上，更用力地骑着你。结束后你让${him}重新浮起来，但出于对${his}被操过的屁股在水下是什么感觉的好奇，你伸出手`);
			if (hasBothLegs(eventSlave)) {
				r.push(`between ${his} legs`);
			} else {
				r.push(`underneath ${him}`);
			}
			r.push(`并抚摸 ${his} 的肛门。 ${His} 温暖、放松`);
			if (eventSlave.anus > 2) {
				r.push(`asspussy`);
			} else if (eventSlave.anus > 1) {
				r.push(`backdoor`);
			} else {
				r.push(`tightness`);
			}
			r.push(`如此诱人，你把${him}推到${his}脚边，站在齐肩深的水里又上了${him}一次。等结束时，${he}已经<span class="devotion inc">性方面精疲力竭</span>，于是你把${him}抱到淋浴间。`);
			r.push(VCheck.Anal(eventSlave, 2));
			eventSlave.devotion += 4;
			r.toParagraph();
			return r.container();
		}

		function fuck() {
			const r = new SpacedTextAccumulator();
			r.push(`你把一些必需品装进泳池包，悄悄下水，抓住${him}的一只脚踝，把${him}拖向深水区。“嗨，${Master}，”当你拉着${him}穿过水面时，奴隶睡意朦胧地打招呼，${his}的乳房激起两道船首波。你迅速系好配重带时，${He}勉强发出一声受惊的尖叫`);
			if (eventSlave.belly >= 120000) {
				r.push(`above ${his}`);
			} else {
				r.push(`around ${his}`);
			}
			if (eventSlave.belly >= 1500) {
				r.push(`${belly}`);
			} else if (eventSlave.weight > 95) {
				r.push(`soft`);
			}
			r.push(`中间并放下${him}，让${him}迅速下沉，以至于`);
			if (eventSlave.butt > 5) {
				r.push(`${his}巨大厚实的臀肉${him}抵着一记疼痛的拍打，`);
			} else if (eventSlave.butt > 2) {
				r.push(`${his}健康厚实的臀肉${him}抵着一记疼痛的拍打，`);
			} else {
				r.push(`${his} 臀部挨了一记疼痛的撞击，撞在`);
			}
			r.push(`泳池底部。还没等 ${he} 惊慌，${he} 就感到你的嘴贴上了 ${his}`);
			if (eventSlave.lips > 70) {
				r.push(`dick-sucking`);
			} else if (eventSlave.lips > 20) {
				r.push(`lovely`);
			}
			r.push(`嘴唇，为${him}渡气。你有两根长而柔韧的呼吸管，正是为此设计的，但你让${hers}远离${him}，把${his}的空气吹进${him}里一小会儿，而${he} <span class="trust inc">信任</span>你，足以依靠你。当你终于把${his}呼吸管给${him}时，${he}笑了，气泡从咬嘴周围升起，然后冲动地抱住你，故意让你整张脸埋进乳房里。你把${his}配重带拉下来，收紧在${his}的脚踝上，让${he}被固定着站在池底，然后`);
			if (V.PC.vagina !== -1) {
				r.push(`张开${his}的膝盖，这样你可以在近零重力环境下将你的阴道夹在${him}身上，四肢和乳房的纠缠轻轻摇晃着，你来回摩擦着。`);
			} else {
				r.push(`将自己插入`);
				if (canDoVaginal(eventSlave)) {
					if (eventSlave.vagina > 3) {
						r.push(`迎接你的 ${his} 的阴户的张开。`);
					} else if (eventSlave.vagina > 2) {
						r.push(`对 ${his} 的松散拥抱。`);
					} else if (eventSlave.vagina > 1) {
						r.push(`迎接你的 ${his} 的阴户的怀抱。`);
					} else {
						r.push(`紧紧拥抱${his}的阴道。`);
					}
					r.push(`${He}很享受这种不寻常的交合感觉，在${his}双脚被负重固定住的情况下扭动着身体，透过${his}呼吸管发出呻吟，而你轻轻将${him}带入水下。随着每一次抽送，${His}巨大的乳房在近乎失重的环境中颤动，直到你注意到这诱人的动静，便一手握住一只。`);
					r.push(VCheck.Vaginal(eventSlave, 1));
				} else {
					if (eventSlave.anus > 2) {
						r.push(`松弛的 ${his} 后穴缝隙。`);
					} else if (eventSlave.anus > 1) {
						r.push(`迎接你的 ${his} 的肛门的收缩。`);
					} else {
						r.push(`${his}臀部紧致的褶皱。`);
					}
					r.push(`${He}夸张地表现出${his}的不适，在${his}双脚被负重固定住的情况下扭动着身体，透过${his}呼吸管发出尖叫，而你则在水下轻柔地鸡奸${him}。随着每一次抽送，${His}巨大的乳房在近乎失重的环境中颤动，直到你注意到这诱人的动静，便一手握住一只。`);
					r.push(VCheck.Anal(eventSlave, 1));
				}
			}
			r.push(`你通过呼吸管吸入的空气量不足以让你进行性爱的高潮，所以当你结束时，${he} 已经精疲力尽，${he} 几乎只能浮到泳池边缘。幸运的是，${his} 美丽的胸部提供了很好的浮力设备，所以你轻轻地引导 ${him} 到泳池的浅水区`);
			if (V.PC.dick || eventSlave.balls) {
				r.addToLast(`, 在你的身后留下一串精液`);
			}
			r.addToLast(`.`);
			eventSlave.trust += 4;
			r.toParagraph();
			return r.container();
		}
	}
};
