App.Events.RESSNewlyDevotedSunrise = class RESSNewlyDevotedSunrise extends App.Events.BaseEvent {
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
				s => s.devotion.isBetween(50, 75),
				s => s.rules.living === "luxurious",
			]
		];
	}

	execute(node) {
		const [slave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself
		} = getPronouns(slave);
		const {title: Master, say} = getEnunciation(slave);
		const belly = bellyAdjective(slave);

		App.Events.drawEventArt(node, slave);

		let r = [];
		r.push(`早睡早起使生态建筑主人健康、富有且明智。它也让你能欣赏美丽的日出。地球的退化确实有其好处：空气中的垃圾常常把晨光染成醒目的颜色，而这就是这样一个早晨。你为这壮丽景象所吸引，走上阳台想要饱览一番，却发现`);
		r.push(contextualIntro(V.PC, slave, true));
		r.push(`已经在外头做同样的事了。${he}享受的奢华规则为${him}提供了零星的短暂休息，而${he}显然已经出来享受了`);
		if (canSee(slave)) {
			r.push(`the sight`);
		} else {
			r.push(`晨风拂面，朝阳的温暖洒在 ${his} 脸上`);
		}
		r.push(`在开始${his}的工作之前。`);
		App.Events.addParagraph(node, r);

		r = [];
		r.push(`${He}一惊，注意到你的靠近，并`);
		if (!canTalk(slave)) {
			r.push(`用一个恰如其分地混合了顺从与敬意的手势问道，${he}能否以任何方式为您效劳。`);
		} else {
			r.push(
				`asks respectfully,`,
				Spoken(slave, `"我能以任何方式服侍你吗，${Master}？"`)
			);
		}
		r.push(`你暂时摇头拒绝，只是欣赏着眼前的景色。在静静共同欣赏美丽日出几分钟后，${he}偷偷侧目看了你一眼，${his}脸上带着犹豫、询问的神情。你告诉${him}去问${his}问题，不管那是什么，然后${he}`);
		if (!canTalk(slave)) {
			r.push(`carefully uses ${his}`);
			if (hasBothArms(slave)) {
				r.push(`hands`);
			} else {
				r.push(`hand`);
			}
			r.push(`问${he}能否牵你的手。`); // ???
		} else {
			r.push(
				`${say}s,`,
				Spoken(slave, `"${Master}，我可以握你的手吗？"`)
			);
		}


		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`奴隶主不会对奴隶手把手帮扶`, no),
			new App.Events.Result(`Hold ${his} hand`, hold),
			(canDoAnal(slave))
				? 	new App.Events.Result(`把 ${him} 抵在栏杆上肛交`, buttfuck, (slave.anus === 0) ? `此选项将剥夺 ${his} 的肛门处女膜` : null)
				: new App.Events.Result(),
			(canDoVaginal(slave))
				? 	new App.Events.Result(`在栏杆上与 ${him} 交配`, fuck, (slave.vagina === 0) ? `此选项将夺走${his}的童贞` : null)
				: new App.Events.Result(),
		]);


		function no() {
			r = [];
			if (canSee(slave)) {
				r.push(`你严厉地摇了摇头。`);
			} else {
				r.push(`你什么也没说，但没有牵${his}的手。`);
			}
			r.push(`${He}既不害怕也不崩溃，只是规规矩矩地注视着你，显然在等待惩罚。惩罚没有到来时，${he}接受了${him}提出请求本身并无应受责备之处，只是答案是否定的。${He}离开阳台时，对${his}在${V.arcologies[0].name}中的地位感到安心——对${his} ${getWrittenTitle(slave)}稍微更独立了一些，却又更加习惯了他掌控的现实。${He}是个合格而忠实的奴隶，并将一直如此。`);
			return r;
		}

		function hold() {
			r = [];
			if (canSee(slave)) {
				r.push(`你点了点头，视线没有从炽热的地平线上移开。`);
			} else {
				r.push(`你牵起${his}的手，目光没有离开炽热的地平线。`);
			}
			r.push(`${His}`);
			if (slave.height >= 185) {
				r.push(`手几乎和你的一样大，`);
			} else if (slave.height >= 170) {
				r.push(`手正好握进你的手里，`);
			} else if (slave.height >= 160) {
				r.push(`小手舒适地握在你的手中，`);
			} else if (slave.height >= 150) {
				r.push(`娇小的手滑进你的手里，`);
			} else {
				r.push(`小手偎入你的手中，`);
			}
			r.push(`and`);
			if (slave.muscles > 30) {
				r.push(`${his}的握力极其强大。`);
			} else if (slave.muscles > 5) {
				r.push(`${his} 握力出奇地强。`);
			} else {
				r.push(`${his} 的握感柔软而女性化。`);
			}
			r.push(`透过${his}的手，你感觉到${him}轻轻颤抖了一下，然后放松下来。当你们两人站在那里凝视初升的太阳时，不难感受到${his}的情绪：${he}正在重新评估${he}是谁，考虑到${his} <span class="devotion inc">对你日益加深的忠诚</span>，并从温柔环住${his}的手的有力握持中汲取情感力量。`);
			slave.devotion += 4;
			return r;
		}

		function fuckResponse() {
			r = [];
			r.push(`你悄悄走到${him}身边，用双臂环住${him}，将${his}的双手覆在${his} ${belly}上。`);
			if (slave.pregKnown === 1) {
				r.push(`pregnant`);
			}
			r.push(`腹部与你的两个肚子相贴。${He} 放松地靠进你的`);
			if (V.PC.boobs >= 1400) {
				r.push(`enormous`);
				if (V.PC.boobsImplant !== 0) {
					r.push(`fake`);
				}
				r.push(`breasts`);
			} else if (V.PC.boobs >= 1200) {
				r.push(`huge`);
				if (V.PC.boobsImplant !== 0) {
					r.push(`fake`);
				}
				r.push(`breasts`);
			} else if (V.PC.boobs >= 1000) {
				r.push(`big`);
				if (V.PC.boobsImplant !== 0) {
					r.push(`firm`);
				}
				r.push(`breasts`);
			} else if (V.PC.boobs >= 800) {
				r.push(`breasts`);
			} else if (V.PC.boobs >= 650) {
				r.push(`breasts`);
			} else if (V.PC.boobs >= 500) {
				r.push(`average breasts`);
			} else if (V.PC.boobs >= 300) {
				r.push(`small breasts`);
			} else if (V.PC.title === 0) {
				r.push(`flat chest`);
			} else {
				r.push(`chest`);
			}
			r.push(`一会儿，直到${he}感受到你的`);
			if (V.PC.dick === 0) {
				r.push(`building warmth`);
			} else {
				r.push(`hardening member`);
			}
			r.push(`against`);
			if (slave.height >= 160) {
				r.push(`${his} 臀部。`);
			} else {
				r.push(`${his} 下背部。`);
			}
			r.push(`${He}自动开始上下摩擦${himself}来刺激你；一旦${he}感觉到你达到`);
			if (V.PC.dick === 0) {
				r.push(`full arousal`);
			} else {
				r.push(`rock hardness`);
				if (V.PC.vagina !== -1) {
					r.push(`and total wetness`);
				}
			}
			r.push(he);
			return r;
		}

		function buttfuck() {
			r = [...fuckResponse()];
			if (slave.height >= 170) {
				r.push(`倚在栏杆上，微微俯身，把${his}的屁眼恰好送到合适的高度。`);
			} else {
				r.push(`把${himself}抬到栏杆上，踮起脚尖，让${his}的屁眼达到最舒适的高度。`);
			}
			r.push(`${He} 轻声呻吟着，当你`);
			if (V.PC.dick === 0) {
				r.push(`戴上你可靠的振动穿戴式假阳具，然后`);
			}
			r.push(`进入${his}的臀部，但${he}让${his}的目光始终停留在火红的地平线上。${He}把${his}的双手从你手中抽出来，让${himself}靠在栏杆上稳住身体，也让你空出手来，随着缓慢抽送的节奏轻轻揉捏${his}的乳房。${He}没有高潮，但在你高潮之后，${he}在你的怀里半转过身，冲动地吻了你。${He}离开阳台，<span class="devotion inc">小小的微笑</span>挂在${his}脸上。`);
			r.push(VCheck.Anal(slave, 1));
			slave.devotion += 4;
			return r;
		}

		function fuck() {
			r = [...fuckResponse()];
			if (slave.height >= 170) {
				r.push(`靠向轨道，稍微弯腰以提供 ${his}阴道在合适高度。`);
			} else {
				r.push(`将 ${himself}向上抬到轨道上，踮起脚尖，以将 ${his}的阴道带到最舒适的高度。`);
			}
			r.push(`${He} 轻声呻吟着，当你`);
			if (V.PC.dick === 0) {
				r.push(`戴上你可靠的振动穿戴式假阳具，然后`);
			}
			r.push(`进入${his}深处，但${he}仍将${his}目光投向炽热的地平线。${He}将${his}手从你手中抽出，扶稳${himself}靠在栏杆上，让你空出手来，随着缓慢的抽送轻轻揉捏${his}乳房。${He}没有高潮，但在你高潮之后，${he}在你怀里半转过身，冲动地吻了你。${He}离开阳台，${his}脸上带着<span class="devotion inc">淡淡的微笑</span>。`);
			r.push(VCheck.Vaginal(slave, 1));
			slave.devotion += 4;
			return r;
		}
	}
};

