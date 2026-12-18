// cSpell:ignore REHGReplacement

App.Events.REHGReplacement = class REHGReplacement extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.HeadGirlID !== 0,
		];
	}

	actorPrerequisites() {
		return [[
			(s) => s.ID !== V.HeadGirlID,
			(s) => s.rules.speech !== "restrictive",
			(s) => s.trust > 75,
			(s) => s.devotion > 50,
			(s) => s.vagina > 0,
			(s) => s.intelligence + s.intelligenceImplant >= S.HeadGirl.intelligence + S.HeadGirl.intelligenceImplant,
			(s) => Math.min(s.skill.vaginal, 100) > Math.min(S.HeadGirl.skill.vaginal, 100), // skills can rarely exceed 100 temporarily during endWeek, so this is clamped to ensure accuracy
			(s) => s.assignment !== Job.QUARTER,
			(s) => s.fetish !== Fetish.MINDBROKEN,
			canSee,
			canHear,
			canWalk,
			hasAnyArms,
			canTalk,
			(s) => canDoVaginal(s) || (s.dick > 0 && s.chastityPenis === 0)
		]];
	}

	get weight() {
		return (V.rep-10000 > random(1, 10000)) ? 1 : 0;
	}

	execute(node) {
		let r = [];
		const slave = getSlave(this.actors[0]);

		App.Events.drawEventArt(node, [slave, S.HeadGirl], ["no clothing", null]);

		const {
			He, His,
			he, his, him, girl
		} = getPronouns(slave);
		const {say, title:Master} = getEnunciation(slave);
		const {
			He2,
			he2, him2, his2, himself2, wife2,
		} = getPronouns(S.HeadGirl).appendSuffix("2");
		const {say:say2} = getEnunciation(S.HeadGirl);

		r.push(
			`你的奴隶不断进出你的办公室，接受指示、检查和性服务，人流络绎不绝。你的女总管`,
			App.UI.DOM.slaveDescriptionDialog(S.HeadGirl),
			`是最常来访的人之一，因为尽管你信任${him2}，${he2}仍然是奴隶，在某些事情上行动前必须征得你的同意。`,
		);
		if (S.HeadGirl.relationship === -3) {
			r.push(`（${He2} 也是你的 ${wife2}，让 ${his2} 的探访成为愉快的消遣。）`);
		} else if (V.arcologies[0].FSEgyptianRevivalistLaw === 1) {
			r.push(`（${He2} 也是你的配偶，让 ${his2} 的探访成为愉快的消遣。）`);
		}
		r.push(
			`在${his2}的某次探访中，`,
			contextualIntro(S.HeadGirl, slave, true),
			`正好来进行${his}例行检查。${He}礼貌地坐在沙发上，像乖${girl}一样等着轮到${his}。不过${His}${App.Desc.eyesColor(slave)}很警觉，而${he}似乎非常留意你和你的女班长之间的谈话。`
		);

		r.push(
			`当${S.HeadGirl.slaveName}离开后，${he}紧张地清了清${his}喉咙。${He}鼓起${his}勇气，${say}s，`,
			Spoken(slave, `“${Master}，我觉得我比${him}更适合当女班长。”`),
			`${He} 深吸一口气，继续向前。`,
			Spoken(slave, `"我和${he2}一样聪明。而且，${Master}，我相信你已经注意到${he2}并不擅长教其他女孩阴道技巧。"`)
		);
		if (S.HeadGirl.vagina > 0) {
			r.push(Spoken(slave, `我能比${he2}做得好得多，`));
		} else if (S.HeadGirl.vagina === 0) {
			r.push(Spoken(slave, `${he2} 怎么会呢？${He2} 还是处女！我能应付，`));
		} else {
			r.push(Spoken(slave, `怎么会是${he2}？${He2}根本没有阴道！我可以处理这个情况，`));
		}

		r.push(
			Spoken(slave, `${Master}。请给我一次机会。"`),
			`${He}就这样继续了一阵，慢慢退化成重复${his}的观点，因为你没有立即给${him}正面或负面的回应，这让${him}开始担心起来。`
		);

		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`${He}'s right`, yes));
		choices.push(new App.Events.Result(`假装没听见${him}`, ignore));
		choices.push(new App.Events.Result(`让你的首席女孩按${he2}认为合适的方式处理此事`, tattle));
		App.Events.addResponses(node, choices);

		function yes() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`考虑过此事后，你同意了，并指示${V.assistant.name}，${slave.slaveName}现在是女仆长。${slave.slaveName} <span class="devotion inc">欣喜若狂，</span>并${his}双脚一蹦便站了起来，显然非常渴望开始。你告诫${him}，${he}不要让人知道你为什么决定更换女仆长，从而削弱${S.HeadGirl.slaveName}。${He}顺从地点点头。据${S.HeadGirl.slaveName}所知，这只是一次常规的女仆长更换，而${he2}是个太优秀的奴隶，不会让这件事对${him2}造成严重影响。`);
			slave.devotion += 5;
			assignJob(slave, Job.HEADGIRL); // should we be removing the old HG here?
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function ignore() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(
				`你假装没听见${him}的话，继续做自己的事。${He}很快反应过来，闭上了${his}嘴，僵硬地坐在沙发上，等着你开口。让${him}等了相当长一段时间后，你十指相抵成塔状，隔着指尖看向${him}。<span class="trust dec">${He}在你的目光下畏缩了一下，</span>却没有移开视线。你告诉${him}，作为${his}一般性告知，你更倾向于由自己来决定哪个奴隶做哪项工作，对奴隶本人就此事的意见不感兴趣。你接着指出，如果有哪个奴隶胆敢提出意见，${he}可能会让你觉得${he}认为${his}自己的判断优于你的。随后，你让${him}退下了。`,
				Spoken(slave, `"Yes ${Master}, thank you, ${Master},"`),
				`${he} ${say}，随即逃跑。`
			);
			slave.trust -= 4;
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function tattle() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你呼叫${S.HeadGirl.slaveName}，让${him2}回到你办公室来。${slave.slaveName}当然听见了，恐惧地绷紧了身体。${He}知道${he}有麻烦了，但${he}还不知道会有多严重。你让${S.HeadGirl.slaveName}在沙发上坐到${slave.slaveName}旁边，并吩咐${V.assistant.name}在墙屏上重放你办公室监控录像的最后五分钟。${slave.slaveName}的`);
			if (slave.lips > 40) {
				r.push(`pillowlike`);
			}
			r.push(`下唇开始颤抖，${he}几乎无法让${his}目光停留在那段致命的回放上——${his}试图说服你用${him}取代${S.HeadGirl.slaveName}。${S.HeadGirl.slaveName}不是傻瓜，对此并不意外，但这段回放仍令${him2}怒火中烧。随着录像继续播放，${his2}的手${hasBothArms(S.HeadGirl) ? "s" : ""}开始在${slave.slaveName}身上游走，${slave.slaveName}在${his2}的触碰下畏缩。大约放了一半时，${S.HeadGirl.slaveName}直直地看向你，残忍地捏住${slave.slaveName}的一只乳头。你用无声的点头回应了这个非语言的询问，${S.HeadGirl.slaveName}朝你短暂地笑了笑。接着，${he2}把${his2}舌头伸进${slave.slaveName}的耳朵里。那可怜的奴隶被这温暖湿润的侵入吓了一跳，但知道最好不要反抗。${He}紧紧闭上了${his}眼睛。`);

			App.Events.addParagraph(frag, r);
			r = [];

			r.push(`${S.HeadGirl.slaveName} 从沙发上跳下来，跪到${his2}的受害者面前，`);
			if (slave.belly >= 5000 || slave.weight > 95) {
				r.push(`把${his}的双腿分开，并将${himself2}埋在${his}的肚子下。`);
			} else {
				r.push(`并把${his}的双腿分开。`);
			}
			r.push(`${slave.slaveName}皱起${his}的脸，预料${his}会遭遇什么痛苦的事`);
			if (canDoVaginal(slave)) {
				r.push(`将 pussy，但${S.HeadGirl.slaveName}让${him}震惊，开始贪婪地吃掉${him}。`);
			} else {
				r.push(`阴茎，但${S.HeadGirl.slaveName}通过给${him}一个丰润的口交震惊了${him}。`);
			}
			r.push(`${slave.slaveName} 明显预料到陷阱，但 ${S.HeadGirl.slaveName} 的关注逐渐分散了 ${him} 的注意力。当 ${he} 即将达到高潮时，你的女班长突然停下并`);
			if (canDoVaginal(slave)) {
				r.push(`捏了捏${girl}的阴唇，`);
			} else {
				r.push(`拽着${girl}的阴茎向下，从头部开始，`);
			}
			r.push(
				`并不痛苦，但足以传达威胁。${slave.slaveName}被震惊得从${his}的愉悦中惊醒，低头看向${him2}。${S.HeadGirl.slaveName} ${say2}s威胁地说道，`,
				Spoken(S.HeadGirl, `“贱人，如果你高潮了，我就他妈把你毁了。”`),
				`然后，${he2}又回到给${slave.slaveName}做口交。${slave.slaveName}开始哭泣，意识到自己被彻底地fuck了。${he}`
			);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`最终，${he}达到了高潮。${S.HeadGirl.slaveName}有出色的舌头。${S.HeadGirl.slaveName}并不吝啬给予奴隶${his}的愉悦,`);
			if (canDoVaginal(slave)) {
				r.push(`用舌头从${his}的阴蒂一直舔到${his}的高潮。`);
				seX(slave, "vaginal", S.HeadGirl, "oral");
			} else {
				r.push(` industriously 吸吮 ${his} 的阴茎，直到 ${he2} 吞下了最后一滴精液。`);
				seX(slave, "penetrative", S.HeadGirl, "oral");
			}
			r.push(
				`${He2}站起身，揪住${slave.slaveName}的耳朵，${say}着，`,
				Spoken(S.HeadGirl, `"现在，贱人，你被操了。"`),
				`${slave.slaveName}的哭泣在${his}高潮时停了下来，但此刻${he}又开始惊恐地<span class="trust dec">抽泣，</span>而${he}哭得更凶了，你的班长揪着${him}的耳朵把${him}拖出了办公室。${his} ${S.HeadGirl.slaveName} <span class="trust inc">兴高采烈地朝你</span>挥手，${he2}带着${his2}受害者离开了。`
			);
			SimpleSexAct.Slaves(slave, S.HeadGirl, 5);
			S.HeadGirl.trust += 4;
			slave.trust -= 4;
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
