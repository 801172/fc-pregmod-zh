App.Events.RESSMillenary = class RESSMillenary extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				canTalk,
				s => (canDoAnal(s) || canDoVaginal(s)),
				s => s.anus > 0,
				s => s.vagina !== 0,
				s => s.rules.speech !== "restrictive",
				s => (s.counter.oral + s.counter.vaginal + s.counter.anal).isBetween(900, 1100)
			]
		];
	}

	execute(node) {
		const [slave] = this.actors.map(a => getSlave(a));
		const {
			He, His, he, his, him, himself
		} = getPronouns(slave);
		const {title: Master, say} = getEnunciation(slave);
		const belly = bellyAdjective(slave);

		App.Events.drawEventArt(node, slave);

		App.Events.addParagraph(node, [
			`Late one night,`,
			contextualIntro(V.PC, slave, true),
			`有人来看你。奇怪的是，你的其他几个奴隶正像${he}那样偷瞄${him}。${He}似乎莫名地为${himself}感到骄傲。被问及原因时，${he} ${say}s，`,
			Spoken(slave, `"这是我的一千年纪念日，${Master}。弧形建筑已经记录了我被操了${num(999)}次。"`),
			`其他奴隶显然也认为这件事意义重大。`
		]);
		App.Events.addParagraph(node, [`随着自由城市的发展与演变，奴隶文化也在变化。这似乎是顺从的性奴隶之间的一项新传统。${He} 显然期待你来主持这一仪式，而你的其他奴隶似乎也很期待。`]);

		let choices = [new App.Events.Result(`给${him} ${his}千次的性交`, fuck)];
		if (slaveCount() > 2) {
			choices.push(new App.Events.Result(`让所有人参与${his}千禧年`, everyone));
		}
		if (canDoAnal(slave) && slave.counter.anal !== 0) {
			choices.push(new App.Events.Result(`提高 ${his} 的肛交次数`, drive));
		}
		choices.push(new App.Events.Result(`Send ${him} off`, send));

		App.Events.addResponses(node, choices);

		/** @returns {string[]} */
		function fuck(){
			let r = [];
			r.push(`你决定，奴隶的第1000次fuck应该代表性地展示性奴役。所以，你`);
			if (V.PC.dick === 0) {
				r.push(`don a strap-on,`);
			}
			r.push(`push ${him} over`);
			if (slave.belly >= 300000) {
				r.push(`${belly}`);
				if (slave.bellyPreg >= 3000) {
					r.push(`pregnancy`);
				} else {
					r.push(`belly`);
				}
			} else {
				r.push(`你书桌旁沙发的扶手`);
				if (slave.belly >= 5000) {
					r.push(`so that ${his}`);
					if (slave.bellyPreg >= 3000) {
						r.push(`pregnancy`);
					} else {
						r.push(`${belly} belly`);
					}
					r.push(`hangs off its edge`);
				}
			}
			r.push(`and take ${his}`);
			if (V.seeRace === 1) {
				r.push(slave.race);
			}
			if (!canDoVaginal(slave)) {
				r.push(`ass`);
			} else {
				r.push(`pussy`);
			}
			r.push(`又猛又快地后入式。${He} 显然经验丰富，所以 ${he} 很能承受这番猛撞。没过多久，${he} 就开心地呻吟哀求着，把 ${himself} 往后推向`);
			if (V.PC.vagina !== -1) {
				r.push(`你用手插入 ${his} 自己的双腿之间，刺激你的阴道。`);
			} else {
				r.push(`you.`);
			}
			r.push(`你深深插入${him}体内。${He}感谢你，并祝你千禧年快乐。<span class="trust inc">${He}对${his}在你身边的地位已经变得更加信任</span>了。`);
			slave.trust += 10;
			if (canDoVaginal(slave)) {
				r.push(VCheck.Vaginal(slave, 1));
			} else {
				r.push(VCheck.Anal(slave, 1));
			}
			return r;
		}

		/** @returns {string[]} */
		function everyone() {
			let r = [];
			r.push(`你决定与大家一同庆祝这件喜事。你向围观的`);
			if (V.PC.dick === 0) {
				r.push(`奴隶们，而你戴上假阳具，`);
			} else {
				r.push(`slaves`);
			}
			r.push(`而她们则按照各自的性情，或热切或闷闷不乐地进来。她们鱼贯而入。思索片刻后，你把一名奴隶安置在书桌旁的沙发上，${slave.slaveName}`);
			if (hasAllLimbs(slave)) {
				r.push(`on all fours`);
			} else if (hasAnyLegs(slave)) {
				r.push(`knelt over`);
			} else {
				r.push(`propped up`);
			}
			r.push(`在 ${his} 前进行阴蒂刺激，第三个奴隶`);
			if (slave.belly >= 5000) {
				r.push(`squeezed`);
			}
			r.push(`在 ${slave.slaveName} 的情况下，轮流为 ${him} 口交，而你则在 ${slave.slaveName} 身后，以便`);
			if (canDoVaginal(slave)) {
				r.push(`take ${his}`);
				if (V.seeRace === 1) {
					r.push(`${slave.race}`);
				}
				r.push(`小穴。`);
			} else if (canDoAnal(slave)) {
				r.push(`take ${his}`);
				if (V.seeRace === 1) {
					r.push(`${slave.race}`);
				}
				r.push(`臀部。`);
			} else {
				r.push(`enjoy ${his}`);
				if (V.seeRace === 1) {
					r.push(`${slave.race}`);
				}
				r.push(`asscheeks.`);
			}
			r.push(`除了${slave.slaveName}之外，每个奴隶都在沙发上被${slave.slaveName}吸吮，然后滑到${him}身下回报。${He}以${his}的方式逐一应付你所有的奴隶，用娇唇与舌头取悦${his}`);
			if (slave.dick !== 0 && !(slave.chastityPenis)) {
				r.push(`dickhead`);
			} else if (!canDoVaginal(slave)) {
				r.push(`soft perineum`);
			} else {
				r.push(`clit`);
			}
			r.push(`and your`);
			if (V.PC.dick === 0) {
				r.push(`strap-on`);
			} else {
				r.push(`cock`);
			}
			r.push(`全程轻轻顶弄${his}的臀部。当${he}结束后，${he}疲惫地感谢你，并恳求你在下一个千禧年也为${his}这么做。<span class="devotion inc">${His}对你的爱意大幅增加。</span>`);
			slave.devotion += 10;
			seX(slave, "oral", "slaves", "penetrative", (slaveCount() * 2));
			getSlaves().forEach(function(s) { if (s.ID !== slave.ID) { s.counter.oral++; } });
			if (canDoVaginal(slave)) {
				r.push(VCheck.Vaginal(slave, 1));
			} else {
				r.push(VCheck.Anal(slave, 1));
			}
			return r;
		}

		/** @returns {string[]} */
		function drive() {
			let r = [];
			const {girlU, himU} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");
			r.push(`你煞有介事地当众询问${V.assistant.name}关于${slave.slaveName}的性经历，让所有人都能听见。${He}很快意识到`);
			if (canHear(slave)) {
				r.push(`这算是${his}服役经历的一种背诵`);
			} else {
				r.push(`${V.assistant.name}正在详述的内容`);
			}
			r.push(`为了其他奴隶的利益，${he} 站得更直了一些。${His}`);
			if (canSee(slave)) {
				r.push(`${App.Desc.eyesColor(slave)} 闪闪发光`);
			} else {
				r.push(`face beams`);
			}
			r.push(`当${V.assistant.name}结束时，带着<span class="trust inc">自豪</span>，“……而且${his}的肛门已被插入${slave.counter.anal}次。”你宣布${slave.counter.anal}远远不够，指派一名奴隶去给你搬来一把舒适的椅子，你坐下，然后把顺从的${slave.slaveName}的头拉向你的`);
			if (V.PC.dick === 0) {
				r.push(`小穴。`);
			} else {
				r.push(`肉棒。`);
			}
			r.push(`${He}热情地开始工作，周围一圈奴隶盯着看。你选择一个喜欢的${girlU}，并告诉${himU}开始工作，提高肛交次数。${slave.slaveName}继续`);
			if (V.PC.dick === 0) {
				r.push(`eating you out`);
			} else {
				r.push(`sucking your dick`);
			}
			r.push(`当被选中的${girlU}把${slave.slaveName}的臀部稍微抬起，并`);
			if (slave.butt > 18) {
				r.push(`费力地塞进${his}巨大的臀部。`);
			} else if (slave.butt > 10) {
				r.push(`挤进${his}丰满的臀瓣之间。`);
			} else if (slave.butt > 5) {
				r.push(`分开${his}丰满的臀部。`);
			} else if (slave.weight > 95) {
				r.push(`分开${his}肥硕的臀部。`);
			} else if (slave.muscles > 30) {
				r.push(`挤进${his}结实的臀部之间。`);
			} else {
				r.push(`轻轻按摩${his}的臀部。`);
			}
			r.push(`${slave.slaveName} 将一只 ${slave.skin} 手悄悄伸到 ${his} 两腿之间，`);
			if (slave.chastityPenis === 1) {
				r.push(`挑逗${his}那被贞操锁束缚的鸡巴`);
			} else if (canAchieveErection(slave)) {
				r.push(`jack off`);
			} else {
				r.push(`尽情玩弄 ${himself}，只要 ${he} 能应付得来`);
			}
			r.push(`当${his}的屁眼迎来今晚的第一次操弄。你让${him}在每个奴隶之间变换姿势，到最后${he}软绵绵地搭在你椅子的扶手上，以便${he}能疲惫地`);
			if (V.PC.vagina !== -1) {
				r.push(`nibble your pussylips`);
			} else {
				r.push(`一次一个地吸吮你的蛋蛋`);
			}
			r.push(`作为最后几个奴隶，利用${his}大大张开的屁股，把涂了润滑液的手在${his}直肠里来回滑动，一边对这种淫邪行为咯咯发笑，一边互相玩弄。当最后一个奴隶抽回手时，${slave.slaveName}爬到你腿上，把${his}脸埋了进去`);
			if (V.PC.boobs >= 1400) {
				r.push(`between your enormous`);
				if (V.PC.boobsImplant !== 0) {
					r.push(`fake`);
				}
				r.push(`breasts`);
			} else if (V.PC.boobs >= 1200) {
				r.push(`between your huge`);
				if (V.PC.boobsImplant !== 0) {
					r.push(`fake`);
				}
				r.push(`breasts`);
			} else if (V.PC.boobs >= 1000) {
				r.push(`between your big`);
				if (V.PC.boobsImplant !== 0) {
					r.push(`firm`);
				}
				r.push(`breasts`);
			} else if (V.PC.boobs >= 300) {
				r.push(`between your breasts`);
			} else if (V.PC.title === 0) {
				r.push(`进入你平坦的胸部`);
			} else {
				r.push(`进入你肌肉发达的胸部`);
			}
			r.push(`带着一声疲惫却<span class="devotion inc">放松</span>的叹息。`);
			slave.devotion += 4;
			slave.trust += 4;
			seX(slave, "oral", V.PC, "penetrative");
			seX(slave, "anal", "slaves", "penetrative", slaveCount() + 1);
			getSlaves().forEach(function(s) { if (s.ID !== slave.ID) { s.counter.penetrative++; } });
			return r;
		}

		/** @returns {string[]} */
		function send() {
			let r = [];
			r.push(`${He}伤心地离开了，你能看到其他几个奴隶在准备睡觉时安慰${him}。`);
			if (canPenetrate(slave)) {
				r.push(`为了让${him}振作起来，你的几个奴隶在睡前让${him}操了她们。`);
			} else {
				r.push(`为了让${him}振作起来，你的几个奴隶在睡前帮${him}释放了一次。`);
			}
			r.push(`这种失望<span class="devotion dec">降低了 ${his} 的忠诚度。</span>`);
			slave.devotion -= 5;
			if (canPenetrate(slave)) {
				seX(slave, "penetrative", "slaves", "anal");
			} else {
				seX(slave, "oral", "slaves", "penetrative", 2);
			}
			return r;
		}
	}
};

