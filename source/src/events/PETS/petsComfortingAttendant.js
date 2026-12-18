App.Events.petsComfortingAttendant = class petsComfortingAttendant extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => !!S.Attendant,
			() => canTalk(S.Attendant)
		];
	}

	actorPrerequisites() {
		return [[
			s => s.assignment === Job.SPA
		]];
	}

	execute(node) {
		const subSlave = getSlave(this.actors[0]);
		const {
			He,
			he, his, him, himself
		} = getPronouns(S.Attendant);
		const {title: Master} = getEnunciation(S.Attendant);
		const {
			He2,
			he2, his2, him2
		} = getPronouns(subSlave).appendSuffix("2");

		App.Events.drawEventArt(node, [S.Attendant, subSlave]);
		let r = [];
		r.push(`你决定在水疗时小憩，梳理烦忧的乱麻。当然，你有自己的浴室，但`);
		if (V.seeDicks !== 100) {
			r.push(`female`);
		}
		r.push(
			`有人陪伴总是好的，即使你并没有主动使用水疗中心里休息的居民。温暖水池房间里的蒸汽开得很高，你几乎看不清。当你把身体浸入温水中时，你看到`,
			contextualIntro(V.PC, S.Attendant, true),
			`在你对面，靠泳池壁坐在水里。${He}正拿着`,
			contextualIntro(S.Attendant, subSlave, true),
			`在${his}的怀抱里，用一只手在${his2}的背上来回安抚地抚摸着，并在${his2}耳边低语。${subSlave.slaveName}让${his2}的头靠着自己`);
		if (S.Attendant.boobs > 2000) {
			r.push(`几乎隐藏在 ${S.Attendant.slaveName} 的巨大乳房之间，`);
		} else if (S.Attendant.boobs > 1000) {
			r.push(`在 ${S.Attendant.slaveName} 巨大的乳房之间，`);
		} else if (S.Attendant.boobs > 300) {
			r.push(`在 ${S.Attendant.slaveName} 的乳房之间，`);
		} else {
			r.push(`抵着${S.Attendant.slaveName}平坦的胸部，`);
		}
		r.push(`但这是一个不涉及性的拥抱。你听不见${S.Attendant.slaveName}在说什么，但显然是在安慰；${subSlave.slaveName}在${his2}脸上带着幸福的小微笑，${his2}则放松地闭着眼睛。`);

		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`稍后与随从会面，看看能否进一步协助奴隶${he}的帮助`, assist));
		choices.push(new App.Events.Result(`让这件事仅限于侍从与${he}所帮助的奴隶之间`, leave));

		App.Events.addResponses(node, choices);

		function assist() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`在${subSlave.slaveName}离开后，你见到了${S.Attendant.slaveName}。${He}喜欢在蒸汽中待过之后冲个凉水澡，于是你和${him}一起站到清爽的水下，环抱住${his}`);
			if (S.Attendant.weight > 10) {
				r.push(`plush`);
			} else {
				r.push(`taut`);
			}
			r.push(`用双臂环住${him2}的腰，给${him}一个拥抱，然后向${him}询问${subSlave.slaveName}的事。在${S.Attendant.slaveName}看来，${him2}其实没什么问题：${he2}只是有点难以接受人际交往中不同的期望。`,
				Spoken(S.Attendant, `“${He2}只需要一点帮助，来接受${he2}是个奴隶、而服侍你是${his2}本分这件事，${Master}，”`),
				`${he} says.`,
				Spoken(S.Attendant, `"Like I have!"`),
				`${He}在你的怀里扭动着，在你鼻子上印下一个湿漉漉的吻。${He}现在洗干净了，所以你松开${him}，${he}走向${his}的毛巾。就在${he}这样做时，你在${his}上拍了一记湿漉漉的巴掌`);
			if (S.Attendant.butt > 5) {
				r.push(`massive`);
			} else if (S.Attendant.butt > 3) {
				r.push(`big`);
			} else {
				r.push(`nice`);
			}
			r.push(`屁股，引得<span class="devotion inc">欣喜</span>地尖叫了一声。你利用这一信息来<span class="devotion inc">巧妙地解决</span> ${subSlave.slaveName}的不满。`);
			S.Attendant.devotion += 4;
			subSlave.devotion += 4;
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function leave() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(
				`你让 ${S.Attendant.slaveName} deal with ${subSlave.slaveName}'s troubles; after a short time ${he} sends ${subSlave.slaveName} 去淋浴，然后潜入水中，在水下游到你身边。 ${He} 从水中探出头来，滑稽地让一大口温热、健康的矿泉水从 ${his} 嘴里成股流出，随后咯咯笑着看向 ${himself} and smiling at you.`,
				Spoken(S.Attendant, `"${Master}，你想让我给你讲讲 ${subSlave.slaveName} 吗？"`),
				`${he}问道。你摇了摇头，告诉${him}不，你相信${him}会尽${his}最大努力治好${his}手下的人的任何病痛。${He}用一双大大的${App.Desc.eyesColor(S.Attendant)}注视了你许久，然后扔出${his}`
			);
			if (S.Attendant.weight > 10) {
				r.push(`plush`);
			} else {
				r.push(`taut`);
			}
			r.push(
				`身体倒进你的怀里。${He}抬头看着你，难以置信地问道，`,
				Spoken(S.Attendant, `"${Master}，你信任我吗？"`),
				`你点点头。${He}看起来很震惊，但还是吻了你，然后重新沉入水下。你感受到了${his}那美妙的触感`
			);
			if (S.Attendant.lips > 70) {
				r.push(`massive`);
			} else if (S.Attendant.lips > 40) {
				r.push(`pillowlike`);
			} else {
				r.push(`nice`);
			}
			r.push(`lips`);
			if (V.PC.vagina !== -1) {
				r.push(`沿着你的阴蒂一路舔舐上去，`);
			} else {
				r.push(`在你的龟头周围形成一圈密封，`);
			}
			r.push(`而且尽管${he}必须定期浮出水面呼吸，${he}给你一个非常<span class="devotion inc">爱抚</span>的口交。`);
			S.Attendant.devotion += 10;
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
