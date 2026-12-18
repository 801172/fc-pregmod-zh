App.Events.RESSShapedAreolae = class RESSShapedAreolae extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.boobs > 1200,
				s => s.areolaeShape !== "circle",
				s => s.devotion > 50,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, woman
		} = getPronouns(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		const r = new SpacedTextAccumulator(node);
		r.push(App.UI.DOM.slaveDescriptionDialog(eventSlave));
		r.addToLast(`的乳房是真正的艺术作品。${His}`);
		if ((eventSlave.boobsImplant/eventSlave.boobs) >= .60) {
			r.push(`massive fake`);
		} else if (eventSlave.boobsImplant > 0) {
			r.push(`massive, partially unnatural`);
		} else {
			r.push(`massive, sagging natural`);
		}
		r.push(`胸部是${his}身材最显眼的部分，但真正吸引眼球的是${his}那独特的、${eventSlave.areolaeShape}形状的乳晕。${his}乳头周围的深色皮肉在其他任何${woman}身上都会是——也本应是——圆形的，而可爱的${eventSlave.areolaeShape}形状环绕在${eventSlave.slaveName}的乳头周围，这证明了你对${him}的改造有多深。${He}对你忠心耿耿，以至于${he}很喜欢炫耀${his}的特别本钱。`);

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`带着${him}在弧城里四处炫耀`, show),
			new App.Events.Result(`把那份自豪用作广告宣传`, use),

		]);

		function show() {
			const r = new SpacedTextAccumulator();
			r.push(`你给了${eventSlave.slaveName}一件常见奴隶长裙的变体。它同样华丽，但这一件确实遮住了${his}`);
			if (eventSlave.belly >= 1500) {
				r.push(belly);
				if (eventSlave.bellyPreg >= 1500) {
					r.push(`pregnancy,`);
				} else {
					r.push(`belly,`);
				}
			}
			r.push(`臀部和胯部也是如此。事实上，它覆盖了${his}`);
			if (isAmputee(eventSlave)) {
				r.push(`无肢体的躯干和头部完全暴露：除了 ${his} 面部的下部，还有 ${his} 的乳房。`);
			} else {
				if (hasAllLimbs(eventSlave)) {
					r.push(`arms, legs,`);
				} else {
					r.push(`limbs`);
				}
				r.push(`并且从${his}的鼻子向上看。唯一可见的肉体是${his}的嘴巴、${his}的下巴和${his}巨大的乳房，它们被温柔的束腰支撑并展示出来。`);
			}
			if (!hasAnyLegs(eventSlave)) {
				r.push(`你带着${him}四处走动`);
			} else {
				r.push(`你把手轻轻放在${his}的后腰上引导${him}，然后四处漫步`);
			}
			if (V.club !== 0) {
				r.push(`${V.clubName}.`);
			} else {
				r.push(`${V.arcologies[0].name} 的俱乐部。`);
			}
			r.push(`${eventSlave.slaveName}`);
			if (canSee(eventSlave)) {
				r.push(`被覆在${his}脸上的丝绸蒙住了眼睛，`);
			} else {
				r.push(`可能看不见，`);
			}
			r.push(`but ${he} can still`);
			if (canHear(eventSlave)) {
				r.push(`听到赞许的低语声`);
			} else {
				r.push(`感受到赞许的存在`);
			}
			r.push(`旁观者们盯着${his}那对带有${eventSlave.areolaeShape}形状乳晕的傲人乳房。${He}因压抑着自豪而微微颤抖。<span class="devotion inc">${His}对你的忠诚度提高了，</span>而<span class="green">你作为拥有独特资产者的名声也在增长。</span>`);
			eventSlave.devotion += 4;
			repX(500, "event", eventSlave);
			r.toParagraph();
			return r.container();
		}

		function use() {
			eventSlave.devotion += 4;
			cashX(500, "event", eventSlave);
			return `在……里有着各种各样的生意往来 ${V.arcologies[0].name}, from flesh rented or bought down to more pedestrian affairs. Advertisement never goes amiss. You place ${eventSlave.slaveName} 赤裸地站在缓慢旋转的基座上，周围环绕着透明塑料玻璃管，位于繁华大道上，地处……的下城区 ${V.arcologies[0].name}. 这些装置常被用来展示待售的奴隶或供出租的奴隶妓女; ${eventSlave.slaveName} 仅以你作为生态建筑所有者的名字来标识，因此 <span class="yellowgreen">identified with business prosperity.</span> ${He} 整日充当路人的养眼之物，在基座上缓缓旋转，同时 ${he} shows off ${his} body, giving pride of place to ${his} ${eventSlave.areolaeShape}-shaped areolae. ${He} loves all the attention, and <span class="devotion inc">${his} 对你的忠诚度提高了。</span>`;
		}
	}
};
