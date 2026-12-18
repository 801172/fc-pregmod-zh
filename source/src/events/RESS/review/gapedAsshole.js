App.Events.RESSGapedAsshole = class RESSGapedAsshole extends App.Events.BaseEvent {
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
				s => s.assignment !== Job.QUARTER,
				s => s.anus > 3,
				s => s.devotion > 50,
				s => s.trust > 50,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself
		} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		const r = new SpacedTextAccumulator(node);
		r.push(
			`You encounter`,
			contextualIntro(PC, eventSlave, true),
			`在${his}一天开始的时候，当${he}完成${his}晨间洗漱并前往`,
		);
		if (eventSlave.clothes !== "no clothing") {
			r.push(`get dressed.`);
		} else {
			r.push(`${his}任务，因为${he}不被允许穿衣服，因此不需要着装。`);
		}
		r.push(`${He}今天似乎很开心，${his}的${eventSlave.skin}身体在热水淋浴后散发着温暖与洁净的光泽。当${he}`);
		if (canSee(eventSlave)) {
			r.push(`sees`);
		} else {
			r.push(`notices`);
		}
		r.push(`${he} 得体而热情地迎接你，微笑着看你并`);
		if (eventSlave.boobs > 3000) {
			r.push(`展示 ${his} 巨大的乳房`);
		} else if (eventSlave.lips > 70) {
			r.push(`撅起 ${his} 丰满的嘴唇`);
		} else if (eventSlave.boobs > 800) {
			r.push(`弹跳着的 ${his} 大胸部`);
		} else if (eventSlave.lips > 20) {
			r.push(`撅起 ${his} 漂亮的嘴唇`);
		} else {
			r.push(`挺出${his}胸部`);
		}
		r.push(`以一种自然而然、随时可提供性服务的姿态。突然，${he} 想起了什么，露出若有所思的神情。既然 ${he} 如此信任，${he} 便向你问起刚刚出现在 ${him} 脑海中的那个问题。`);
		r.toParagraph();
		r.push(
			`"${Master}，"${he}${say}们，`,
			Spoken(eventSlave, `“能让人把我的屁眼收紧吗？”`)
		);
		r.toParagraph();
		r.push(`${his}脸上看不出对这个问题赤裸裸的淫秽之意有任何察觉；`);
		if (eventSlave.career === "a bioreactor") {
			r.push(`${he}曾在工业化奶牛场里待过，一根马屌大小的阳具日夜猛干${his}的屁股。`);
		} else if (eventSlave.career === "a dairy cow") {
			r.push(`${he} 曾经是一头无脑的奶牛，每天被同样无脑的公牛交配。这些阴茎巨大的野兽经常会偏离目标，最终粗暴地插入 ${his} 的肛门。`);
		} else if (eventSlave.career === "a slave" || V.week-eventSlave.weekAcquired > 50) {
			r.push(`${he} 当性奴太久了，以至于 ${he} 已经完全内化了 ${his} 的屁股是性器官这一观念。`);
		} else if (eventSlave.counter.anal > 2000) {
			r.push(`${he}的屁股被${his}操了那么多次，以至于${he}认为这是与生俱来的性感之事。`);
		} else {
			r.push(`${he}对你如此忠诚，以至于${he}特意努力把${his}的屁股想象得很性感。`);
		}
		r.push(`${He} 继续用 ${his}`);
		if (eventSlave.voice === 1) {
			r.push(`deep`);
		} else if (eventSlave.voice === 2) {
			r.push(`soft`);
		} else {
			r.push(`bubblegum bimbo's`);
		}
		r.push(
			`voice, ${say}ing,`,
			Spoken(eventSlave, `"这不是 <b>坏。</b> 它很容易被插入。当我走路时，我能感觉到我的肛门裂口在那儿来回活动，这有点有趣。但就在洗澡时，我突然想到，如果我能拥有`)
		);
		switch (eventSlave.fetish) {
			case "submissive":
				r.push(Spoken(eventSlave, `在脸朝下即将被fuck时，感到一点点害怕。`));
				break;
			case "cumslut":
				r.push(Spoken(eventSlave, `能够把大量的精液储存在我的屁股里以备后用，而不是让它们直接流出来。`));
				break;
			case "buttslut":
				r.push(Spoken(eventSlave, `能再次在後面感受到更多一点的感觉。肛交仍然有趣，也绝对是我最喜欢的事，但我记得它曾经还要更棒。`));
				break;
			case "masochist":
				r.push(Spoken(eventSlave, `如果我能再次感受到肛门的疼痛。那种灼烧的感觉曾经是我最喜欢的感觉之一。`));
				break;
			default:
				r.push(Spoken(eventSlave, `能够成为一个更好的肛交爱好者。我尽了最大努力，但我现在不能再挤压得很好了。`));
		}
		r.push(`“可以吗？”${He}转过身，`);
		if (eventSlave.belly >= 5000) {
			r.push(`为${his} ${belly}分开${his}的双腿`);
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`pregnant`);
			}
			r.push(`belly while`);
		}
		r.push(`弯下腰`);
		if (eventSlave.butt > 6) {
			r.push(`并掰开 ${his} 巨大的臀部`);
		} else if (eventSlave.butt > 3) {
			r.push(`分开${his}健康的臀部`);
		}
		r.push(`露出 ${his} 张开的肛门。它确实需要外科修复`);

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`给${him}做手术`, give),
			new App.Events.Result(`Fill ${his} gape`, fill),
			(V.HeadGirlID !== 0 && eventSlave.assignment !== Job.HEADGIRL)
				? new App.Events.Result(`与你的首席女孩一起加倍享用 ${his} 的屁股`, double)
				: new App.Events.Result()
		]);

		function give() {
			const frag = document.createDocumentFragment();
			const r = new SpacedTextAccumulator(frag);
			r.push(`你安排${him}接受手术。像所有侵入性手术一样，它<span class="health dec">影响${his}的健康，</span>但<span class="lime">${he}实际上又变回了肛门处女。</span> ${He} <span class="trust inc">更信任你一些</span>，因为你答应了${his}的请求，并渴望比往${his}走廊里扔热狗更有趣的肛交。`);
			eventSlave.trust += 3;
			eventSlave.anus = 0;
			cashX(forceNeg(V.surgeryCost), "slaveSurgery", eventSlave);
			surgeryDamage(eventSlave, 10);
			if (eventSlave.skill.anal > 10) {
				eventSlave.skill.anal -= 10;
			}

			r.toParagraph();
			App.Events.addResponses(frag, [
				new App.Events.Result(`再次调教 ${him}"`, again, `此选项将剥夺 ${his} 的肛门处女膜`)
			]);
			return r.container();

			function again() {
				const r = new SpacedTextAccumulator();
				r.push(`${His}的屁股又完全属于你了。${his}新收紧的菊花一恢复得差不多，你就去手术室探望${him}，甚至没等${him}离开。你把${him}翻过身按在恢复床上，强行`);
				if (V.PC.dick !== 0) {
					r.push(`your cock`);
				} else {
					r.push(`a strap-on`);
				}
				r.push(`up ${his} butt while ${he} wriggles with eager discomfort; squealing in pretended horror. ${His} renewed anal virginity was very brief; ${his} ass is once again <span class="virginity loss">broken in for penetration.</span> 为了 ${his} part, ${he} <span class="devotion inc">thoroughly enjoyed losing ${his} anal cherry,</span> again.`);
				eventSlave.devotion += 5;
				eventSlave.anus = 1;
				seX(eventSlave, "anal", V.PC, "penetrative");
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(eventSlave, 5, 1, V.PC);
				}
				r.toParagraph();
				return r.container();
			}
		}

		function fill() {
			const frag = document.createDocumentFragment();
			const r = new SpacedTextAccumulator(frag);
			r.push(`你宣布你完全可以填满${him}，并且你会让${him}感受到，就像${he}再次是处女一样。${He}看起来既好奇又紧张。`);
			if (!canDoAnal(eventSlave)) {
				r.push(`当你移除 ${his} 的肛门贞洁带时`);
			}
			r.addToLast(`，但开始像乖巧的肛门荡妇一样跪到${his}膝前。你在${he}来得及之前拦住了${him}`);
			if (eventSlave.belly >= 300000) {
				r.push(`倚靠在${his}${belly}的肚子上`);
			} else {
				r.push(`face the ground`);
			}
			r.push(`并把${his}的屁股献给你。做这个你需要一些润滑剂，但${SlaveTitle(eventSlave)}的唾液应该就够了。当你`);
			if (V.PC.dick !== 0) {
				r.push(`aim your dick`);
			} else {
				r.push(`迅速戴上假阳具并将其对准`);
			}
			r.push(`对着${his}的脸，${he}意识到，${his}的口水将是${his}被操烂的屁股在你要做的任何事情中唯一的缓解。${He}绝望而急切地为你吹箫，尽${his}最大努力想涂满你的`);
			if (V.PC.dick === 0) {
				r.push(`weapon's`);
			}
			r.push(`用${he}能沾上的尽可能多的唾液润湿茎身。你把它从${his}的嘴里抽出，发出湿漉漉的啪的一声，${he}立刻面朝地板，翘起${his}的臀部，为你张开${his}巨大的后穴。`);
			r.toParagraph();
			r.push(`你观察了一阵它随着${he}急促呼吸而微微收缩的样子，让${him}感受到那份紧张不安，然后你猛地插入`);
			if (V.PC.dick !== 0) {
				r.push(`yourself`);
			} else {
				r.push(`the phallus`);
			}
			r.push(`插入${him}体内。${He}毫无反应地承受着，${his}被撑开的穴口只是松松地含住它。你抓住${him}的肩膀，把${his}的躯干拽起来，使其贴在你的`);
			if (V.PC.belly >= 5000) {
				r.push(`pregnancy,`);
				if (V.PC.belly >= 10000) {
					r.push(`顶端是凸出的肚脐，`);
				}
			} else if (V.PC.boobs >= 300) {
				r.push(`乳房，以它们坚硬的乳头结束，`);
			} else if (V.PC.title === 0) {
				r.push(`平坦的胸部，上方是坚硬如石的乳头，`);
			} else {
				r.push(`muscular chest,`);
			}
			r.push(`并把三根手指伸进${his}的嘴里。${He}惊讶地干呕起来，但你把手指推得更深，尽可能多地沾取能够到的唾液。然后你让${him}再次倒下。${He}知道你要做什么，当你把手指和你的`);
			if (V.PC.dick !== 0) {
				r.push(`cock,`);
			} else {
				r.push(`strap-on,`);
			}
			r.push(`${he}感到${his}的括约肌承受着粗暴侵入，剧烈地颤抖着大口喘气。你慢慢地把拇指也滑进去，将它四处推动`);
			if (V.PC.dick !== 0) {
				r.push(`your stiff prick`);
			} else {
				r.push(`the unyielding phallus`);
			}
			r.push(`直到你像自慰一样握住它。然后你开始自慰。在${his}的屁眼里。${He}开始尖叫，但设法阻止了${himself}反抗。${He}尽了${his}绝望的最大努力来承受你对${his}疲惫不堪的穴口的摧残，当你终于高潮并放开${him}时，${He}瘫倒下来。${He}尽了${his}最大努力表达某种<span class="devotion inc">顺从的感谢，</span>但几乎语无伦次，然后爬去再次淋浴，${his}淫荡的括约肌在${he}离开时抽动着。`);
			eventSlave.devotion += 5;
			r.push(VCheck.Anal(eventSlave, 1));
			r.toParagraph();
			frag.append(App.Events.eventFetish(eventSlave, "buttslut"));
			frag.append(App.Events.eventFetish(eventSlave, "masochist"));
			return r.container();
		}

		function double() {
			App.Events.refreshEventArt([eventSlave, S.HeadGirl]);
			const {He2, he2, his2} = getPronouns(S.HeadGirl).appendSuffix('2');
			const frag = document.createDocumentFragment();
			const r = new SpacedTextAccumulator();
			r.push(`你传唤${S.HeadGirl.slaveName}来帮忙填满一个松弛的洞，${he2}很快就来了，`);
			if (canPenetrate(S.HeadGirl)) {
				r.push(`预射液已经在 ${his2} 勃起的顶端可见。`);
			} else {
				r.push(`带来一根穿戴式假阳具。`);
			}
			r.push(`当 ${he2} 到达时，看到的是 ${eventSlave.slaveName} 坐在你的腿上，`);
			if (!canDoAnal(eventSlave)) {
				r.push(`anal chastity discarded,`);
			}
			r.push(`with your`);
			if (V.PC.dick !== 0) {
				r.push(`cock`);
			} else {
				r.push(`strap-on`);
			}
			r.push(`撑开 ${his} 那荒唐的肛穴，等待第二根阳具，同时你的双手挑逗着 ${his} ${eventSlave.nipples} 的乳头。看到后援已到，你向后仰，把手移到容器大腿后侧，将 ${him} 往上拉，并调整 ${his} 的髋部，为你的首席女孩在 ${eventSlave.slaveName} 的屁股里再腾出一个位置。这把 ${his} 松弛的括约肌向上拉起，在你侵入的阳具顶端上方形成一个小开口，${S.HeadGirl.slaveName} 毫不迟疑地操了进去。${He2} 吻了 ${eventSlave.slaveName}，但很快松开嘴唇，因为 ${he2} 更想越过你们共同肛交征服对象颤抖的肩膀向你眉目传情。当`);
			if (V.PC.dick !== 0) {
				if (canPenetrate(S.HeadGirl)) {
					r.push(`你们的阴茎彼此摩擦，`);
				} else {
					r.push(`你的鸡巴贴着${his2}的假阳具滑动，`);
				}
			} else {
				if (canPenetrate(S.HeadGirl)) {
					r.push(`你的假阳具贴着${his2}的鸡巴滑动，`);
				} else {
					r.push(`你们的假阳具互相贴着滑动，`);
				}
			}
			r.push(`你可靠的首席女孩低声说 <span class="devotion inc">${he2} 爱你。</span> ${eventSlave.slaveName} 发出一声含糊不清的肛部不适呻吟，大概表达着<span class="devotion inc">差不多同样的意思。</span>`);
			eventSlave.devotion += 4;
			r.push(VCheck.Anal(eventSlave, 2));
			if (canPenetrate(S.HeadGirl)) {
				tryKnockMeUp(eventSlave, 5, 1, S.HeadGirl);
			}
			S.HeadGirl.devotion += 4;
			r.toParagraph();
			frag.append(App.Events.eventFetish(eventSlave, "buttslut"));
			frag.append(App.Events.eventFetish(eventSlave, "submissive"));
			return r.container();
		}
	}
};
