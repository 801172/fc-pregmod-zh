App.Events.RESSDevotedAnalVirgin = class RESSDevotedAnalVirgin extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canWalk,
				s => s.anus === 0,
				s => s.trust > 20,
				s => s.devotion > 50,
				s => s.rules.speech !== "restrictive"
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, His, he, his, him, himself
		} = getPronouns(eventSlave);
		const {say, title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave);

		let t = [];


		t.push(App.UI.DOM.slaveDescriptionDialog(eventSlave));
		t.push(`走进你的办公室，礼貌地等待着，直到你示意 ${he} 可以得到你的注意。`);
		if (canTalk(eventSlave)) {
			t.push(`${He} ${say}道，“${capFirstChar(Master)}，我`);
			if (canSee(eventSlave)) {
				t.push(Spoken(eventSlave, "看到那么多其他奴隶被操屁眼。我觉得看着很刺激"));
			} else if (canHear(eventSlave)) {
				t.push(Spoken(eventSlave, "听到那么多其他奴隶被操屁股。我觉得听着很刺激"));
			} else {
				t.push(Spoken(eventSlave, "我被这么多其他正在被肛交的奴隶围着。我觉得你拥有"));
			}
			t.push(Spoken(eventSlave, `让它们从后面接受插入，而我感觉自己几乎不完整，因为我没有在每个洞里接受阴茎。请接受我的处女臀吧，${Master}。"`));
		} else {
			t.push(`${He}指着${his}的屁股，滑稽地模仿肛交的动作，然后用手势询问是否可以让${he}为你提供肛交服务。`);
		}
		if (eventSlave.belly >= 10000) {
			t.push(`${He}小心地转过身并分开${his}的双腿，给${his}${belly}${eventSlave.bellyPreg >= 3000 ? "pregnant" : ""}的腹部留出空间，同时${he}弯下腰，示意性地扭动${his}的臀部。`);
		} else {
			t.push(`${He} 转过身，暗示性地扭了扭 ${his} 的臀部。`);
		}
		App.Events.addParagraph(node, t);
		t = [];

		App.Events.addResponses(node, [
			new App.Events.Result(`不，向${him}保证，${he}不需要成为肛交妓女`, reassure),
			new App.Events.Result(`确保${his}的第一次肛交是愉快的`, enjoy),
			new App.Events.Result(`确保${his}的第一次肛交让${him}认清${his}的位置`, rape)
		]);

		function reassure() {
			t = [];

			t.push(`你善意地解释说，你决定暂时保住${his}的屁股——只是暂时。${He}开始表示理解并为打扰你而道歉，却发觉${himself}被从${his}上掀翻。`);
			if (!hasAnyLegs(eventSlave)) {
				t.push("stumps");
			} else if (!hasBothLegs(eventSlave)) {
				t.push("foot");
			} else {
				t.push("feet");
			}
			t.push(`然后${eventSlave.bellyPreg >= 5000 ? "gently" : ""}被放在沙发上。${He}惊讶地倒吸一口气，因为${he}发现${himself}正被挑逗、抚摸和按摩，而不是被直接使用。转眼间，${he}正把${his}整个压住`);
			if (eventSlave.belly >= 5000) {
				t.push(`${eventSlave.bellyPreg >= 3000 ? "gravid" : "rounded"}`);
			}
			t.push(`身体贴着你，因愉悦而颤抖。`);
			if (eventSlave.vagina > 0 && canDoVaginal(eventSlave)) {
				t.push(`${His}的颤抖达到高潮，当你${PC.dick === 0 ? "scissor yourself against" : "enter"}进入${his}温暖、湿润的阴道时，它痉挛地紧贴着你的${PC.dick === 0 ? "clit" : "rock hard dick"}。`);
			} else {
				if (PC.dick === 0) {
					t.push(`你骑在${his}的脸上，`);
				} else {
					t.push(`你把你的阴茎 ${PC.vagina !== -1 ? "and as much of the upper part of your pussy as you can manage" : ""} 插入 ${his} 的大腿之间进行摩擦，`);
				}
				t.push(`对${his}的乳头给予大量关注，以确保${he}也能玩得开心。`);
			}
			t.push(`${He}离开你的办公室时，感觉<span class="hotpink">确实与${his}${getWrittenTitle(eventSlave)}非常亲近，</span>而且似乎暂时忘记了${his}还没被操过的肛门。`);
			if (eventSlave.vagina > 0 && canDoVaginal(eventSlave)) {
				t.push(VCheck.Vaginal(eventSlave, 1));
			}

			eventSlave.devotion += 4;
			return t;
		}


		function enjoy() {
			t = [];

			t.push(`你把${him}带到沙发旁，${!canDoAnal(eventSlave) ? `unfasten ${his} chastity,` : ""} 让 ${him} 坐在你的腿上，并挑逗地玩弄 ${his}`);
			if (eventSlave.belly >= 5000) {
				t.push(`${eventSlave.bellyPreg >= 3000 ? "gravid" : "rounded"}`);
			}
			t.push(`身体长时间保持这样的状态。每隔一段时间，你都会用手抚摸${his}尚未被使用的肛门，让${him}颤抖并把${himself}压向你，但你只在那个可怜的过度兴奋的奴隶`);
			if (canTalk(eventSlave)) {
				t.push(`begs,`);
				t.push(Spoken(eventSlave, `我受不了了，${Master}！请fuck我的屁股！`));
			} else {
				t.push("开始用悲惨的手势恳求你极度地乞求肛交。");
			}

			t.push(`作为奖励，你将一根稍微润滑过的手指插进${his}那紧得令人愉悦的肛门，直到第一个指节。${He}已经濒临高潮，你花了很久很久，才先伸进一根手指，再是两根，然后把你的${PC.dick === 0 ? "strap-on" : "cock"}插进${his}的屁股，而没有让${him}越过高潮。当你终于让${him}高潮时，${PC.dick === 0 ? `${his} unabashed enjoyment` : `the strength of ${his} spasming sphincter`} 也把你送了过去。${He} 被留在一片 <span class="hotpink">性满足</span> 的迷雾中，这种感觉从 ${his}<span class="lime">新扩张的肛门</span> 向外扩散，而 ${he} <span class="mediumaquamarine">现在对你信任得多</span> 了。`);
			if ((eventSlave.fetishKnown !== 1 || eventSlave.fetish !== "buttslut") && fetishChangeChance(eventSlave) > jsRandom(1, 100)) {
				t.push(`还没到周末，${he}就回来了，乞求<span class="lightcoral">再有一根阴茎插进屁股。</span>`);

				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 65;
				eventSlave.fetish = "buttslut";
			}

			eventSlave.devotion += 3;
			eventSlave.trust += 3;
			eventSlave.anus = 1;
			seX(eventSlave, "anal", PC, "penetrative");
			if (canPenetrate(PC)) {
				tryKnockMeUp(eventSlave, 15, 1, V.PC);
			}
			return t;
		}

		function rape() {
			t = [];

			t.push(`你把${him}脸朝下扔到沙发上，${eventSlave.belly >= 5000 ? `${his} rear pushed into the air by ${his} rounded belly` : ""} catching a glimpse of ${his} 愀然不悦的神情，${he} goes; ${he}'s already started to wonder whether this was a mistake. In a few moments ${he} knows it for sure as ${he} feels ${!canDoAnal(eventSlave) ? `${his} anal chastity ripped off and` : ""} 润滑的 ${PC.dick === 0 ? "strap-on" : "dickhead"} 带来灼热感，迫使 ${his} 处女肛门张开。${he} 可能发出的声音都很微弱，因为你的 ${his} 哭泣的脸被深深塞进皮革垫子中。${He} 尽量不挣扎，放松身体以迎合 ${his} 亲爱的主人，但 ${his} 的身体反抗着疼痛，${he} 开始痉挛扭动，试图钻进沙发里以躲避这猛烈的冲击。当你结束时，可怜的奴隶就躺在沙发上，脸上带着 ${PC.dick !== 0 ? `thin dribble of ejaculate escaping from ${his}` : ""} <span class="lime">新被操过的屁股眼，</span> 一串干涸的泪水沿着 ${his} 的脸两侧流下，${eventSlave.dick > 0 ? `在……顶端的一滴前液 ${his} totally flaccid dick,` : ""}，以及对<span class="gold">${his}在生活中的位置有了新的理解。</span>`);
			if ((eventSlave.fetishKnown !== 1 || eventSlave.fetish !== "submissive") && fetishChangeChance(eventSlave) > jsRandom(1, 100)) {
				t.push(`在这一周结束之前，很明显 ${he} 已经深刻地接受了被肛交虐待的事实，现在将 ${his} 的身体视为某种 <span class="lightcoral">，供他人使用和虐待。</span>`);

				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 65;
				eventSlave.fetish = "submissive";
			}

			eventSlave.trust -= 5;
			eventSlave.anus = 1;
			seX(eventSlave, "anal", PC, "penetrative");
			if (canPenetrate(PC)) {
				tryKnockMeUp(eventSlave, 15, 1, V.PC);
			}
			return t;
		}
	}
};
