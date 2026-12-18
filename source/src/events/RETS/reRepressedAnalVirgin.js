App.Events.RETSAnalRepressedVirgin = class RETSAnalRepressedVirgin extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
		];
	}

	actorPrerequisites() {
		return [
			[ // event slave /domslave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canWalk,
				canTalk,
				s => s.assignment !== Job.QUARTER,
				canDoAnal,
				canHear,
				s => s.anus === 0,
				s => s.devotion >= -50,
				s => s.trust >= -50,
				s => s.sexualFlaw === "repressed",
				s => s.fetish !== "buttslut",
			],
			[ // and subslave
				s => s.fetish !== Fetish.MINDBROKEN,
				canWalk,
				canTalk,
				isSlaveAvailable,
				s => s.devotion > 50,
				s => (canDoAnal(s) && s.anus !== 0),
			]
		];
	}

	execute(node) {
		const [eventSlave, subSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, himself, girl, Girl
		} = getPronouns(eventSlave);
		const {
			he2, his2, him2, girl2, himself2
		} = getPronouns(subSlave).appendSuffix("2");
		const {say, title: master} = getEnunciation(eventSlave);
		const pDick = V.PC.dick !== 0;

		App.Events.drawEventArt(node, [eventSlave, subSlave]);

		let t = [];
		t.push(contextualIntro(V.PC, subSlave, true));
		t.push(`这周一直是个非常乖的 ${girl2}，所以当 ${his2}`);
		if (subSlave.anus > 2) {
			t.push(`loose asshole`);
		} else if (subSlave.anus > 1) {
			t.push(`big butthole`);
		} else {
			t.push(`tight anus`);
		}
		t.push(`在一次长时间的检查刚开始时引起了你的注意，你决定对${him2}仁慈一些，并用${pDick ? "your cock" : "a strap-on"}继续完成其余的检查。`);
		t.push(contextualIntro(V.PC, eventSlave, true));
		t.push(`是检查日程上的下一位，当${he}走进你的办公室时，是为了`);
		if (canSee(eventSlave)) {
			t.push(`sight of`);
			t.push(App.UI.DOM.combineNodes(contextualIntro(eventSlave, subSlave), "'s back and rear"));
		} else {
			t.push(`${subSlave.slaveName}的声音`);
		}
		t.push(`as ${he2} lazily rides ${his2} ${getWrittenTitle(subSlave)}. 你一直坐在沙发上，和那个顺从的 ${girl2} as ${he2} rides you, for a good half hour. Poor ${subSlave.slaveName} 在你开始时正憋得难受，而且 ${he2}'s climaxed already; ${he2}'s 此刻感到十分投入而放松，并且正在 ${his2} best to get you off, too. When you finally come, ${he2} moans ${his2} thanks into your mouth nonverbally, breaks your lip lock, gives you a peck on the nose, and climbs off you. As ${he2} does, ${he2} lifts ${his2} ass off your ${pDick ? "cock" : "strap-on"}, ${his2}`);
		if (subSlave.anus > 2) {
			t.push(`张开的肛门滴着${pDick ? "cum" : "lube"}，遍布在${his2}${subSlave.skin}的腿上。`);
		} else if (subSlave.anus > 1) {
			t.push(`被彻底操过的后门需要几秒钟才能从张开的状态中恢复，一些 ${pDick ? "cum" : "lube"} 沿着 ${his2} ${subSlave.skin} 的腿滴落下来。`);
		} else {
			t.push(`依然紧致的后门迅速从你身上滑开，明显沾着 ${pDick ? `cum` : `lube`}.`);
		}
		t.push(`你没有对 ${him2} 太用力 fuck，但`);
		if (pDick) {
			t.push(`you're`);
		} else {
			t.push(`your strap-ons are`);
		}
		t.push(`不小，${he2} 走路时有点小心翼翼，${he2} 朝浴室走去。${eventSlave.slaveName} 赤身裸体地站在那里接受检视，看着 ${subSlave.slaveName} 排出 ${he2}，惊得张大了嘴。${He} 显然对肛交并不熟悉。`);
		App.Events.addParagraph(node, t);
		t = [];

		t.push(`${eventSlave.slaveName} 咳嗽了一声，看上去有些怀疑，像是 ${he} 在琢磨一个问题。你让这个压抑的可怜 ${girl} 反复思考了一会儿，最终 ${he} 爆发出来，`);
		t.push(Spoken(eventSlave, `“${capFirstChar(master)}，你和${subSlave.slaveName}在做什么？”`));
		t.push(`这种荒谬的情况让你停顿了一瞬，但你机智地回答说你正在和${his2}的屁股交配。${eventSlave.slaveName}羞愧地满脸通红，但继续深入。`);
		t.push(Spoken(eventSlave, `"对不起，${master}，但我还是不明白。我以为性行为发生在阴道里。我没想过屁股——是用于那种事情的。"`));
		seX(subSlave, "anal", V.PC, "penetrative");
		if (canPenetrate(V.PC)) {
			tryKnockMeUp(subSlave, 5, 1, V.PC);
		}

		App.Events.addResponses(node, [
			new App.Events.Result(`${Girl}们的屁股是用来疼爱的`, loving, "此选项将剥夺肛交处女膜"),
			new App.Events.Result(`${Girl}们的屁股是用来猛干的`, pounding, "此选项将剥夺肛交处女膜"),
			new App.Events.Result(`${His} 的屁股留待以后享用`, later),
			new App.Events.Result(`${His}臀部今天正在出售`, sold, "此选项将剥夺肛交处女膜"),
		]);


		function loving() {
			const frag = document.createDocumentFragment();
			t = [];

			t.push(`你告诉 ${him} that ${his} butt is for lovemaking, just like ${subSlave.slaveName}'s. ${He} looks horrified. You clear ${his} schedule and sit ${him} down on the couch (${he} 小心地避开你与 ${subSlave.slaveName} embraced) 然后再继续你的一天。 ${subSlave.slaveName} 是你今天第一次检查，所以 ${eventSlave.slaveName} 一连几个小时无事可做，只能坐在那里`);
			if (canSee(eventSlave)) {
				t.push(`watch you.`);
			} else {
				t.push(`听从你的行动。`);
			}
			t.push(`${He} 是个健康的 ${girl}，${(eventSlave.preg > eventSlave.pregData.normalBirth / 2) ? `ripe with pregnancy,` : ""}，${his}的食物里掺了温和的催情剂。无聊与${his}逐渐累积的性唤起开始折磨${him}，直到${he}终于勉强挤出一句犹豫的`);
			t.push(Spoken(eventSlave, `“请、请让我fuck你，${master}。”`));
			t.push(`你瞥了${him}一眼，${he}迅速低下头，脸红了。你回去继续工作，一小时后，${he}设法表现出更自信的`);
			t.push(Spoken(eventSlave, `"请 fucking 我，${master}。"`));
			App.Events.addParagraph(frag, t);
			t = [];

			t.push(`判断 ${him} 准备好了，你告诉 ${him} 去 ${hasAnyLegs(eventSlave) ? "kneel" : "get"} 的沙发上。${He} 做到了，浑身颤抖着，既害怕又兴奋；`);
			if (eventSlave.chastityPenis === 1) {
				t.push(`${his} 的笼中阴茎并未显露，但 ${he} 的脸红且愿意。`);
			} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
				t.push(`as ${he}`);
				if (eventSlave.belly >= 100000) {
					t.push(`费力地挪动${his}孕身`);
				} else if (eventSlave.belly >= 10000) {
					t.push(`抬起${his}沉重的孕身`);
				} else if (eventSlave.belly >= 5000) {
					t.push(`轻托着 ${his} 的腹部，小心翼翼地攀爬`);
				} else {
					t.push(`clambers`);
				}
				t.push(`爬上沙发，${he}把前液滴得满皮革都是。`);
			} else if (eventSlave.dick > 0) {
				t.push(`${he}勃起得发痛。`);
			} else if (eventSlave.clit > 0) {
				t.push(`${his} 大阴蒂明显勃起。`);
			} else if (eventSlave.chastityVagina === 1) {
				t.push(`${his} 的阴道虽然被禁欲锁住，但无法掩盖其下方形成的湿润感。`);
			} else if (eventSlave.vagina === -1) {
				t.push(`并无意识地撅起 ${his} 的屁股。`);
			} else {
				t.push(`${his} 的阴唇泛红且湿润。`);
			}
			t.push(`你告诉${him}放松，然后将一根润滑过的手指推入${his}的肛门。${He}倒吸一口气，但没有反抗，把${his}的脸埋进沙发里，尽${his}最大努力让${himself}平静下来。几分钟后，你抽出手指，将你${pDick ? "cock" : "strap-on"}湿滑的顶端压向`);
			t.push(`抵住 ${his} 未经人事的菊花。${He} 尽管 ${himself}，还是惊了一下，但顺从地呼出一口气，放松 ${his} 的肛门，让你进入。${He} 因突如其来的侵入而尖叫，但你按住 ${him}，让 ${him} 逐渐适应你。几分钟后，你鼓励 ${him}`);
			if (eventSlave.chastityPenis === 1) {
				t.push(`刺激 ${his} 自己的乳头,`);
			} else if ((eventSlave.dick > 0) && !canAchieveErection(eventSlave)) {
				t.push(`与 ${his} 柔软的阴茎玩耍，`);
			} else if (eventSlave.dick > 0) {
				t.push(`jack off,`);
			} else if (eventSlave.clit > 0) {
				t.push(`rub ${his} clit,`);
			} else if (eventSlave.vagina === -1) {
				t.push(`疯狂地揉搓${his}的会阴，`);
			} else if (eventSlave.chastityVagina === 1) {
				t.push(`玩弄${his} ${eventSlave.boobs > 300 ? "boobs" : "nipples"},`);
			} else {
				t.push(`玩弄 ${his} 的阴道,`);
			}
			t.push(`而 ${he} 几乎如释重负地抽泣起来。在 ${he} 几乎忘记 ${his} 屁股里的那根阳具后，你开始逐渐操 ${him}。${He} 没过多久就高潮了，${his} 紧绷的括约肌`);
			if (pDick) {
				t.push(`美妙地紧裹着你的阴茎。 `);
			} else {
				t.push(`明显挤压着假阳具。`);
			}
			t.push(`困惑的${he}对着沙发嘟囔着，`);
			t.push(Spoken(eventSlave, `"${capFirstChar(master)}，我、我射了。我射到你的东西里了，我的屁股里。我——这让我变成一个妓女了吗？"`));
			t.push(`你向${him}保证确实如此。令人惊讶的是，${he}并没有崩溃，而是缓缓呼出一口气，挺直了${his}的肩膀，明显下定决心，如果${he}不得不的话，就<span class="devotion inc">做个荡妇</span>。${He}甚至比严格需要的多花了一点时间，给${himself} ${his} <span class="virginity loss">第一次</span> 事后灌肠。`);
			eventSlave.devotion += 5;
			eventSlave.anus += 1;
			seX(eventSlave, "anal", V.PC, "penetrative");
			if (canPenetrate(V.PC)) {
				tryKnockMeUp(eventSlave, 5, 1, V.PC);
			}
			App.Events.addParagraph(frag, t);
			return frag;
		}

		function pounding() {
			t = [];
			t.push(`你告诉${him}，${his}的屁股是你的财产，就像${subSlave.slaveName}的一样。${He}看起来<span class="trust dec">惊恐万分。</span>你继续说道，让${him}把你的财产带过来。${He}跌跌撞撞地走过来，哀求着，`);
			t.push(Spoken(eventSlave, `"P-请，fuck我，${master}，请不要对我屁股做事情。它会很痛的。`));
			if (eventSlave.preg > eventSlave.pregData.normalBirth / 2) {
				t.push(`而且我——我真的怀孕了。`);
			} else if (eventSlave.pregKnown === 1) {
				t.push(`而且我——我怀孕了。`);
			}
			t.push(t.pop() + `"`);
			t.push(`你把${him}按倒在书桌上，在${him}的臀部拍了一巴掌，警告${him}闭嘴。${He}照做了，不过当你开始揉捏${his}的屁股、朝${his}未曾被开垦过的后门探去时，${he}还是发出了一点尖细的叫声。当${he}感觉到`);
			if (pDick) {
				t.push(`your lubed cockhead`);
			} else {
				t.push(`a lubed strap-on`);
			}
			t.push(`滑入${his}的臀部之间，然后抵住${his}的肛门，${he}爆发出来，`);
			t.push(Spoken(eventSlave, `"求你了，不要，${master}！求你别碰我的——啊啊！噢！"`));
			t.push(`并突然哭了起来。你给了 ${him} 几秒钟时间适应你的体宽，然后开始从 ${his} 可爱的处女后背进行性交。尽管疼痛，`);
			if (eventSlave.vagina !== -1) {
				t.push(`刺激让${him}湿了，`);
			} else if (eventSlave.prostate !== 0) {
				t.push(`前列腺刺激让${him}变硬，`);
			} else {
				t.push(`刺激让 ${him} 流出一点液体，`);
			}
			t.push(`于是你告诉${him}，${he}显然想要它。${He}不知道该说什么来回应，所以${he}只是哭得更厉害了，一边`);
			if (canDoVaginal(eventSlave)) {
				t.push(`你绕到后面，用手捧住${his}那湿润的 cunt，充满占有欲地抚摸着。`);
			} else if (eventSlave.prostate === 0 && eventSlave.vagina === -1 && eventSlave.dick === 0) {
				t.push(`${he}尽管${his}不悦，还是开始颤抖。`);
			} else {
				t.push(`${he}尽管${his}不悦，还是开始渗出液体。`);
			}
			t.push(`${His}的屁眼紧得不可思议，你很快就高潮了，把${his}毫无反抗的屁股扔到沙发上再来一轮。${He}的<span class="flaw break">不再压抑，</span>但${he}现在<span class="flaw gain">讨厌</span>让${his} <span class="virginity loss">刚被弄松的屁股</span>被操。`);
			eventSlave.behavioralFlaw = "none";
			eventSlave.sexualFlaw = "hates anal";
			eventSlave.trust -= 5;
			eventSlave.anus += 1;
			seX(eventSlave, "anal", V.PC, "penetrative");
			if (canPenetrate(V.PC)) {
				tryKnockMeUp(eventSlave, 5, 1, V.PC);
			}
			return t;
		}

		function later() {
			t = [];

			t.push(`你让${him}坐到沙发上听。${He}照做了，小心地避开你和${subSlave.slaveName}拥抱过的地方。你解释说${subSlave.slaveName}是个经验丰富的肛交奴隶，你喜欢在那里和${him2}做爱。你指出${subSlave.slaveName}有多享受${himself2}（${eventSlave.slaveName}刻意避开`);
			if (canSee(eventSlave)) {
				t.push(`looking at`);
			} else {
				t.push(`facing`);
			}
			t.push(`沙发上的潮湿痕迹（这是证据），并告诉${him}肛交可以非常愉快。${He}`);
			if (canSee(eventSlave)) {
				t.push(`looks at`);
			} else {
				t.push(`listens to`);
			}
			t.push(`you uncomprehendingly,`);
			if (eventSlave.belly >= 5000) {
				t.push(`${his} 的手放在 ${his} 圆润的腹部上，`);
			}
			t.push(`于是你换了个策略。你告诉${him}，${his}的肛门前处女之身是有价钱的：这会让${him}成为更有价值的奴隶。${He}大概很快哪天就会被从后面干，但这不是你打算轻率去做的事。而且无论如何，${he}会被训练在事情发生时享受这种体验。${he}犹豫地${say}`);
			t.push(Spoken(eventSlave, `"我明白，${master}。<span class="trust inc">我相信你。</span>"`));
			t.push(`${He} 在接下来的检查中似乎更有信心了，检查结束后，${he} 离开时 ${his} 脸上的忧虑少了些。`);
			eventSlave.trust += 5;
			return t;
		}

		function sold() {
			t = [];
			t.push(`你告诉${him}，${his}的屁股是你的财产，就像${subSlave.slaveName}的一样。${He}看起来<span class="trust dec">惊恐万分，</span>但这与${his}的反应相比根本不算什么——当另一个奴隶前来把${him}带出去，拍卖${his}的处女肛门时。${He}被拖了出去，一边呜咽着，`);
			t.push(Spoken(eventSlave, `"求——求你了，${master}，请别卖掉我的屁眼！我什么都愿意做！求你了！"`));
			t.push(`${His} 的哀求无济于事。`);
			t.push(`${V.assistant.name} 在街边迅速拍卖着那个哭泣的奴隶${girl}, using compliance systems to force ${him} to spread ${his} 向人群展示颤抖的臀部。 <span class="cash inc">winning bidder</span> 利用公共厕所来行事; 它薄薄的墙壁远不足以掩盖 ${his} whining and sobbing as he <span class="virginity loss">takes ${his} anal virginity.</span> ${He} now <span class="flaw gain">hates anal.</span>`);
			cashX(500, "event", eventSlave);
			eventSlave.sexualFlaw = "hates anal";
			eventSlave.trust -= 5;
			eventSlave.anus += 1;
			seX(eventSlave, "anal", "public", "penetrative");
			if (eventSlave.mpreg === 1 && canGetPregnant(eventSlave) && eventSlave.eggType === "human") {
				knockMeUp(eventSlave, 5, 1, -2);
			}
			return t;
		}
	}
};
