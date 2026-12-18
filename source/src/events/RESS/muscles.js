App.Events.RESSMuscles = class RESSMuscles extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				canMove,
				hasAnyArms,
				s => s.muscles > 30,
				s => s.weight <= 10
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, hers, him, himself, girl
		} = getPronouns(eventSlave);

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let t = [];
		t.push(`Early one morning,`);
		t.push(contextualIntro(V.PC, eventSlave, true));
		if (!canWalk(eventSlave)) {
			t.push(`crawls`);
		} else if (shoeHeelCategory(eventSlave) > 1) {
			t.push(`totters`);
		} else if (eventSlave.belly >= 10000) {
			t.push(`waddles`);
		} else {
			t.push(`walks`);
		}
		t.push(`一丝不挂地从你的门口走过，身上随手搭着一条毛巾 ${his} shoulder. ${He}'显然是在艰苦训练后从健身房走向淋浴间; ${he}'是个十足的举铁狂人，比谁都起得早，以保护 ${his} gains. ${He} notices your gaze, so ${he} subtly flexes for your benefit. Cords of muscle ripple along ${his} massive thighs,`);
		if (eventSlave.bellyPreg >= 15000) {
			// no abs
		} else if (eventSlave.bellyPreg >= 10000) {
			t.push(`pregnancy ruined abs,`);
		} else if (eventSlave.belly >= 10000) {
			t.push(`在${his} ${bellyAdjective(eventSlave)}紧绷的腹部隐约可见昔日腹肌的痕迹，`);
		} else if (eventSlave.belly >= 1500) {
			t.push(`broadening abs,`);
		} else {
			t.push(`washboard abs,`);
		}
		t.push(`线条分明的肱二头肌和强壮的背阔肌。`);
		if (eventSlave.dick > 3) {
			t.push(`${His}硕大的阴茎完美地完成了画面。`);
		}
		App.Events.addParagraph(node, t);

		App.Events.addResponses(node, [
			new App.Events.Result(`对${his}增长给予${him}奖励`, reward, fuckNote()),
			new App.Events.Result(`借${his}的收益来一场强力肏干`, powerfuck, fuckNote()),
			(isPlayerReceptive(eventSlave) && canPenetrate(eventSlave) && eventSlave.belly < 100000)
				? new App.Events.Result(`看看${he}能否好好利用这些成果`, penetration, PCPenetrationWarning())
				: new App.Events.Result(),
			new App.Events.Result(`称赞 ${his} 的收获，并送 ${him} 踏上 ${his} 之路`, compliment),
		]);

		/** @returns {string|null} */
		function fuckNote() {
			if (V.PC.dick > 0) {
				if (canDoVaginal(eventSlave) && (eventSlave.vagina === 0)) {
					return `此选项将夺走${his}的童贞`;
				} else if (!canDoVaginal(eventSlave) && canDoAnal(eventSlave) && (eventSlave.anus === 0)) {
					return `此选项将剥夺 ${his} 的肛门处女膜`;
				}
			}
			return null;
		}

		/** @returns {string[]} */
		function reward() {
			let t = [];
			t.push(`你让${him}把${his}的毛巾铺在地板上，然后躺`);
			if (eventSlave.belly >= 5000) {
				t.push(`侧躺在上面，位于 ${his} 的一侧。你躺在 ${him} 旁边，并且`);
			} else {
				t.push(`面朝下趴在它上面。你`);
			}
			t.push(`你的双手抚过${his}汗湿的${V.seeRace === 1 ? eventSlave.race : ""}肌肉，然后给${him}做一次彻底、熟练且非常用力的按摩。当你把乳酸从${his}肌肉中揉开时，${He}呻吟着、哼哼着，慢慢把${him}揉成一滩健壮的性奴隶。就在你揉搓${him}以完成按摩时，${he}温顺地恳求你操${him}。`);
			if (!canDoVaginal(eventSlave) && !canDoAnal(eventSlave)) {
				t.push(`你告诉 ${him} that's not an option and pull ${him} into a kiss instead. It's a strange sensation, this mass of muscle lying quietly still in your arms you, whimpering with delight as you gently make out with ${him}. Your wandering hands eventually tip ${him} over the edge; ${he} hugs you tight as ${he} shakes with orgasm. Once ${he} 不再压着你后，你又重新享受起 ${his} sweaty body.`);
			} else {
				t.push(`当 ${he} 静静躺着时，`);
				if (V.PC.dick === 0) {
					t.push(`你抬起${his}的一条腿，跨坐进去，让自己的胯部贴上${hers}。这是一种奇怪的感觉：这团肌肉安静地躺在你身下，随着你轻柔地蹭磨${him}而快活地呜咽着。${He}立刻就高潮了。当${he}也高潮时，${he}用钳子般的大腿夹紧你，${V.PC.vagina !== -1 ? "pressing your pussy deliciously and" : ""}也把你带上了高潮。`);
				} else {
					t.push(`你慢慢地将阴茎插入 ${his}`);
					if (canDoVaginal(eventSlave)) {
						t.push(`阴道；${he}因按摩而非常放松，所以它很容易滑入。`);
						t.push(VCheck.Vaginal(eventSlave, 1));
						t.push(`这是一种奇怪的感觉：这团肌肉静静地躺在你身下，随着你温柔地插入而欢愉地呜咽 ${him}. ${He} comes in no time at all. When ${he} 你正好进到一半时 ${him}; ${he} wraps ${his} 双腿缠住你，把你拉进 ${his} depths. You explode into ${him} as ${he} holds you in place with ${his} vice-like thighs.`);
					} else {
						t.push(`臀部；${he}被按摩得如此放松，以至于它很容易就滑了进去。`);
						t.push(VCheck.Anal(eventSlave, 1));
						t.push(`这是一种奇怪的感觉：这团肌肉静静地躺在你身下，随着你温柔地接纳而欢愉地呜咽 ${his} 臀部。 ${He} comes in no time at all. When ${he} 你正好进到一半时 ${him}; ${his} sphincter mercilessly squeezes your head while ${his} muscular buttocks clench your shaft between them. You explode into ${him}.`);
					}
				}
				if (eventSlave.dick > 0) {
					t.push(`当 ${he} 站立时，${his} 现在变软的阴茎滴出精液。`);
				}
			}
			t.push(`<span class="devotion inc">${His}对你的爱意增加了。</span>`);
			eventSlave.devotion += 4;
			return t;
		}

		/** @returns {string[]} */
		function powerfuck() {
			let t = [];
			t.push(`是时候看看${he}那酸痛的${V.seeRace === 1 ? eventSlave.race : ""}肌肉里是否还有余力了。你把毛巾从${his}肩上推开，舔了一口${his}锁骨上美味而咸涩的汗水，然后开始行动。接下来的一个小时，你让${him}摆出一系列性爱姿势，要求${him}在困难的体位中保持平衡并支撑${himself}。${He}悬挂在天花板上，踮起一只脚尖，还倒立着做爱。${He}的体内和${he}的外表一样肌肉发达。`);
			if (V.PC.dick === 0) {
				t.push(`你反复高潮，将你的阴道分泌物与${his}的汗水混合，遍布在${his}的身体上。`);
			} else {
				if (canDoVaginal(eventSlave)) {
					t.push(VCheck.Vaginal(eventSlave, 1));
					t.push(`你反复地射精，不久之后，精液便从 ${his} 的阴道滴落下来，你继续著。`);
				} else if (canDoAnal(eventSlave)) {
					t.push(VCheck.Anal(eventSlave, 1));
					t.push(`你反复地射精，不久之后，精液便从 ${his} 的肛门滴落下来，你继续著。`);
				} else {
					t.push(`你反复射精，留下一串精液遍布在${his}汗湿的身体上。`);
				}
			}
			if (eventSlave.dick > 0) {
				t.push(`从一个位置到另一个位置，${his}的勃起不断在地板上的混乱中添加自己的体液。`);
			}
			t.push(`到最后，${he}因肌肉疲劳而颤抖，喘着气${his}感激。<span class="trust inc">${His}对${his}地位的自信心增强了。</span>`);
			eventSlave.trust += 4;
			return t;
		}

		/** @returns {string[]} */
		function penetration() {
			let t = [];
			t.push(`是时候看看${he}那酸痛的${V.seeRace === 1 ? eventSlave.race : ""}肌肉里是否还有余力了。你命令${him}站着操你${V.PC.belly >= 10000 ? ", 考虑到你怀孕的程度，这可真不容易" : ""}。尽管${he}已经筋疲力尽，${he}还是设法把你抱起，并把${himself}整根没入你的`);
			if (V.PC.vagina !== -1) {
				if (V.PC.vagina === 0){
					t.push(`处女的阴道，<span class="virginity loss">撕裂你的处女膜</span>的方式。`);
					V.PC.vagina++;
				} else {
					t.push("小穴。");
				}
			} else {
				if (V.PC.anus === 0){
					t.push(`未被触碰的肛门，<span class="virginity loss">夺取你的肛门处女膜</span>的方式。`);
					V.PC.anus++;
				} else {
					t.push("臀部。");
				}
			}
			t.push(`你感觉到${his}颤抖着试图把你撑起来，于是你允许${him}把你抵在墙上；这是难得的喘息，对`);
			if (eventSlave.belly >= 5000) {
				if (eventSlave.bellyPreg >= 3000) {
					if (eventSlave.belly >= 100000) {
						t.push("massively");
					} else if (eventSlave.belly >= 10000) {
						t.push("hugely");
					}
					t.push("pregnant");
				} else if (eventSlave.bellyFluid >= 5000) {
					t.push(`${eventSlave.inflationType}-filled`);
				} else {
					t.push(`${bellyAdjective(eventSlave)} bellied`);
				}
			}
			t.push("sweaty");
			if (eventSlave.physicalAge > 30) {
				t.push(`MILF.`);
			} else if (eventSlave.physicalAge > 17) {
				t.push(`slave${girl}.`);
			} else if (eventSlave.physicalAge > 12) {
				t.push(`teenager.`);
			} else {
				t.push(`kid.`);
			}
			t.push(`${He}强势地操着你，${his}的肌肉随着每一次抽插有力地隆起。你自己在肌肉方面也不遑多让，所以当你感到${him}因高潮而绷紧时，你用双腿缠住${him}，把${him}整根没入自己体内。这只会鼓励${him}更用力地操你，很快也把你送上高潮。${He}温柔地把你抱到沙发上，${he}从你身后滑入，进行一点事后的汤匙式依偎。这样一场酣畅淋漓的性爱之后，你当然很欣赏${his}的成果。<span class="trust inc">${His}对${his}地位的自信心增强了，</span>同时${his} <span class="devotion inc">对你的爱也增加了。</span>`);
			eventSlave.trust += 4;
			eventSlave.devotion += 4;
			if (V.PC.vagina === -1) {
				seX(eventSlave, "penetrative", V.PC, "anal");
			} else {
				seX(eventSlave, "penetrative", V.PC, "vaginal");
			}
			tryKnockMeUp(V.PC, 50, 2, eventSlave);
			return t;
		}

		/** @returns {string} */
		function compliment() {
			return `${He} 以令人印象深刻的 ${his} 腹斜肌展示完成了摆姿势。${He} 有力地走向淋浴间，${his} 线条分明的臀部勾勒出每一步。淋浴间是玻璃墙的。当 ${he} 洗澡时，你的其他几个奴隶正在醒来并开始新的一天。当 ${eventSlave.slaveName} 给 ${himself} 抹肥皂时，他们忍不住盯着看。${eventSlave.slaveName} 很享受这种关注。`;
		}
	}
};
