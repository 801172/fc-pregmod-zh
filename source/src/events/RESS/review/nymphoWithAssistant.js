App.Events.RESSNymphoWithAssistant = class RESSNymphoWithAssistant extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.assistant.personality === 1
		]; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.fetishKnown === 1,
				s => s.energy > 95,
				s => s.devotion > 20,
				s => s.rules.release.masturbation === 1
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him
		} = getPronouns(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;
		const {himA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");

		App.Events.drawEventArt(node, eventSlave);

		const r = new SpacedTextAccumulator(node);
		r.push(
			`你偶然经过顶层公寓的几个储物间之一，听到 ${V.assistant.name} 的声音在里面。奇怪的是，似乎不止一个 ${himA} 在里面。你一时兴起打开门，发现储物间里几乎每一台假阴茎机器都在进行性行为。`,
			contextualIntro(PC, eventSlave, true)
		);
		if (eventSlave.belly >= 500000) {
			r.addToLast(`, atop ${his}`);
			if (eventSlave.bellyPreg >= 5000) {
				r.push(`兴奋地扭动的一群孩子`);
			} else {
				r.push(`过度膨胀的球状腹部`);
			}
		} else {
			r.addToLast(`, on`);
			if (hasAllLimbs(eventSlave)) {
				r.push(`all fours`);
			} else {
				r.push(`the ground`);
			}
		}
		r.push(`在房间中央，四周都是机器 ${him}。${He} 有`);
		if (canDoVaginal(eventSlave)) {
			if (eventSlave.vagina > 2) {
				r.push(`两个巨大的 dildo 正在 ${his} 张开的 cunt,`);
			} else if (eventSlave.vagina > 1) {
				r.push(`一个大型 dildo 正在 working ${his} 阴道,`);
			} else if (eventSlave.vagina > 0) {
				r.push(`一个 dildo 正在 working ${his} 紧致的阴道,`);
			}
		}
		if (canDoAnal(eventSlave)) {
			if (eventSlave.anus > 2) {
				r.push(`两个巨大的 dildo 正在 fucking ${his} 巨大的 butthole,`);
			} else if (eventSlave.anus > 1) {
				r.push(`一个大型 dildo 正在 fucking ${his} 肛门,`);
			} else if (eventSlave.anus > 0) {
				r.push(`一个 dildo 正在 fucking ${his} 紧致的屁股,`);
			}
		}
		if (eventSlave.boobs > 1200) {
			r.push(`已润滑 ${his} 深陷的乳沟，以便为另一人乳交，`);
		} else if (eventSlave.boobs > 400) {
			r.push(`已润滑${his}的乳沟，为另一人乳交，`);
		}
		if (eventSlave.nipples === "fuckable") {
			r.push(`有一对在进出${his}的乳头,`);
		}
		if (hasAnyArms(eventSlave)) {
			r.push(`is performing`);
			if (!hasBothArms(eventSlave)) {
				r.push(`a frantic handjob,`);
			} else {
				r.push(`同时给两侧各打一次手枪，`);
			}
		}
		if (eventSlave.belly >= 5000) {
			r.push(`已润滑${his} ${belly}的两侧`);
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`pregnancy`);
			}
			r.addToLast(`，连同${his}的大腿内侧，营造出一种类似腹部乳交的感觉，`);
		}
		if (eventSlave.skill.oral >= 60) {
			r.push(`并且正利用 ${his} 出色的口交技巧再为两人口交。`);
		} else if (eventSlave.skill.oral > 30) {
			r.push(`and is taking a throatfuck from one more.`);
		} else {
			r.push(`并正在给最后一个做口交。`);
		}
		r.push(`当 ${he}`);
		if (canSee(eventSlave)) {
			r.push(`看到你进来了——这花了一会儿，因为 ${he} 分心了`);
		} else if (canHear(eventSlave)) {
			r.push(`听说你进来了——鉴于噪音很大，这花了些时间。`);
		} else {
			r.push(`意识到你已经进入了——考虑到${his}的状态，这需要一段时间`);
		}
		r.push(`—— ${he} 试图微笑`);
		if (hasAnyArms(eventSlave)) {
			r.push(`and wave`);
		}
		r.addToLast(`.`);
		r.toParagraph();
		r.push(`多声部个人助理的来源变得清晰了：可能是由于不可救药的${eventSlave.slaveName}的要求，你诱人的个人助理正在为每台机器发声。当这个性欲旺盛的自慰者试图微笑`);
		if (hasAnyArms(eventSlave)) {
			r.push(`and wave`);
		}
		r.addToLast(`，简直是一片此起彼伏的“回去干活，婊子”“少笑，多吸”“受着吧，贱货”等等。${V.assistant.name}又一次在你耳边轻笑。“要加入吗，${properTitle()}？我确信我们能在哪儿腾出位置。”`);

		r.toParagraph();

		const _cumSlaves = cumSlaves().filter(s => isSlaveAvailable(s) && canPenetrate(s)); // add additional filters
		App.Events.addResponses(node, [
			new App.Events.Result(`不，旁观，然后和${him}一起放松`, spectate),
			new App.Events.Result(`Tour ${his} holes`, tour, virginityWarning()),
			_cumSlaves.length >= 5
				? new App.Events.Result(`用奶牛场的榨精机替换这些机器`, replace, virginityWarning())
				: new App.Events.Result(),
		]);

		/** @returns {string|undefined} */
		function virginityWarning() {
			if (eventSlave.anus === 0 && canDoAnal(eventSlave) || eventSlave.vagina === 0 && canDoVaginal(eventSlave)) {
				return `此选项将夺走${his}的童贞`;
			}
		}

		/** @returns {ContainerT} */
		function spectate() {
			const r = new SpacedTextAccumulator();
			r.push(`你离开了一会儿，但很快带着一把椅子和一杯提神饮料回来，好坐下来欣赏这场表演。很难判断，但你相当确定${eventSlave.slaveName}因你的兴趣而受宠若惊。然而，${capFirstChar(V.assistant.name)}很长时间都不肯放开${him}，当${he}终于收回所有阴茎时，${eventSlave.slaveName}虚弱地瘫倒在汗湿的地板上。`);
			if (eventSlave.belly >= 300000) {
				r.push(`你试着把瘫软的荡妇搂进怀里，但${his} ${belly}太重了，根本抱不动，于是你只好改为扶着${him}去你的私人浴室——那里已经准备就绪，盛满了热气腾腾的水。当你帮${him}进入水中，并在${him}身旁滑入水里时，${eventSlave.slaveName}快活地呻吟起来。`);
			} else {
				r.push(`你把这名瘫软的荡妇搂进怀里，把${him}抱到你的私人浴室，那里已经准备妥当，盛满了热气腾腾的水。当你把仍依偎在你怀里的${him}放入水中时，${eventSlave.slaveName}舒服地呻吟起来。`);
			}
			r.push(`${He}用${his} ${eventSlave.skin}脸颊蹭着你的`);
			if (V.PC.boobs >= 300) {
				r.push(`breasts,`);
			} else {
				r.push(`chest,`);
			}
			r.push(`<span class="devotion inc">双眼紧闭，沉浸在极乐中。</span>`);
			eventSlave.devotion += 4;
			r.toParagraph();
			return r.container();
		}

		/** @returns {ContainerT} */
		function tour() {
			const r = new SpacedTextAccumulator();
			r.push(`礼貌的做法是指示${V.assistant.name}先收回一个假阴茎，然后再替换上`);
			if (V.PC.dick === 0) {
				r.push(`a strap-on.`);
			} else {
				r.push(`your dick.`);
			}
			r.push(`不过，你此刻并不觉得特别有礼貌。 ${eventSlave.slaveName} writhes in anguish when ${he} 感到另一根阴茎强行挤过 ${his} 嘴唇上。 ${He} 试图放松却失去控制并抽搐起来; 深喉操弄毫不留情地继续，很快 ${he} is gagging desperately. Each of ${his} 洞都依次受到同样的对待; all ${he} 所能做的回应只是在原地扭来扭去，每当 ${his} mouth isn't totally full. ${He} has become <span class="devotion inc">more submissive to you.</span>`);
			r.push(VCheck.Both(eventSlave, 1));
			eventSlave.devotion += 4;
			if (V.seeStretching === 1 && eventSlave.vagina === 1 && canDoVaginal(eventSlave)) {
				r.push(`${His} 紧致的阴道 <span class="lime">不再那么紧了。</span>`);
				eventSlave.vagina += 1;
			}
			if (V.seeStretching === 1 && eventSlave.anus === 1 && canDoAnal(eventSlave)) {
				r.push(`${His}紧翘的臀部<span class="lime">因双重肛交而变得松弛。</span>`);
				eventSlave.anus += 1;
			}
			if (eventSlave.nipples === "fuckable") {
				seX(eventSlave, "mammary", V.PC, "penetrative");
				seX(eventSlave, "mammary", "assistant", "penetrative");
			}
			const skillIncrease = 10;
			if (eventSlave.skill.anal <= 10 && canDoAnal(eventSlave)) {
				r.push(`${He}忍不住学会了如何承受粗暴的肛交。`);
				r.push(slaveSkillIncrease(`anal`, eventSlave, skillIncrease));
			}
			if (eventSlave.skill.oral <= 10) {
				r.push(`${He} 忍不住学会了深喉。`);
				r.push(slaveSkillIncrease('oral', eventSlave, skillIncrease));
			}
			r.toParagraph();
			return r.container();
		}

		/** @returns {ContainerT} */
		function replace() {
			const r = new SpacedTextAccumulator();
			r.push(`Some minutes later ${eventSlave.slaveName} 感觉到其中一根假阳具缩回，便扭动着表示抗议。 ${He}'s not long disappointed, though, as ${he} immediately feels it replaced by a turgid dick. You and ${V.assistant.name} stage-manage, and it isn't easy. Getting all the cocks into ${him} requires some creative choreography; 且不说即便是 ${his} well-used holes, it's hard just figuring out where everyone ought to stand. The cockmilked slaves are used to coming fast, and they do here, too, so there's also the necessity of switching them out periodically. Eventually you tire of the amusement and direct the Dairy bitches to clean up, which is no mean job, since ${eventSlave.slaveName} is by now lying in a pool of sweat and cum. But mostly cum. Despite the mess, everyone <span class="devotion inc">enjoys</span> themselves immensely.`);
			if (eventSlave.vagina === 0 && canDoVaginal(eventSlave)) {
				r.push(`${He}肯定<span class="virginity loss">不再是处女了。</span>`);
				eventSlave.vagina += 1;
			}
			if (eventSlave.anus === 0 && canDoAnal(eventSlave)) {
				r.push(`${His} 的处女臀部<span class="virginity loss">已经被开苞了。</span>`);
				eventSlave.anus += 1;
			}
			eventSlave.devotion += 4;
			let preg = false;
			for (const cumSlave of _cumSlaves) {
				cumSlave.devotion += 4;
				if (canDoAnal(eventSlave) && canDoVaginal(eventSlave)) {
					preg = tryKnockMeUp(eventSlave, 5, 2, cumSlave);
				} else if (canDoVaginal(eventSlave)) {
					preg = tryKnockMeUp(eventSlave, 5, 0, cumSlave);
				} else if (canDoAnal(eventSlave)) {
					preg = tryKnockMeUp(eventSlave, 5, 1, cumSlave);
				}
			}
			if (preg) {
				r.push(`<span>${He} 因为注入 ${his} ${eventSlave.mpreg === 1 ? anusDesc(eventSlave) : vaginaDesc(eventSlave)} 的所有精液而怀孕了。</span>`);
			}
			if (eventSlave.nipples === "fuckable") {
				seX(eventSlave, "mammary", V.PC, "penetrative", _cumSlaves.length);
			}
			if (canDoAnal(eventSlave)) {
				seX(eventSlave, "anal", V.PC, "penetrative", _cumSlaves.length);
			}
			if (canDoVaginal(eventSlave)) {
				seX(eventSlave, "vaginal", V.PC, "penetrative", _cumSlaves.length);
			}
			seX(eventSlave, "oral", V.PC, "penetrative", _cumSlaves.length);
			r.toParagraph();
			return r.container();
		}
	}
};
