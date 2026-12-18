// cSpell:ignore RESSPLimbHelp
App.Events.RESSPLimbHelp = class RESSPLimbHelp extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.devotion > 50,
				s => s.trust > 20,
				s => s.assignment !== Job.CONCUBINE,
				s => s.assignment !== Job.MASTERSUITE,
				s => (getLimbCount(s, 102) === 4) // all limbs are prosthetics, and all limbs are present
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const {heA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");

		let artDiv = document.createElement("div");
		if (V.seeImages === 1) {
			const tempClone = clone(eventSlave); // Figured it would be safest not to mess with the actual slave, and instead amputate a temporary clone
			removeLimbs(tempClone, "all");
			App.Events.drawEventArt(artDiv, tempClone, "no clothing");
			node.appendChild(artDiv);
		}

		let r = [];
		r.push(`清晨第一件事，`);
		if (eventSlave.ID === V.BodyguardID) {
			r.push(`你还没下床，就听到`);
			r.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), "'s"));
			r.push(`从 ${he} 睡觉的地方传来声音，`);
			if (V.dojo >= 1) {
				r.push(`在军械库中看守你的套间。`);
			} else {
				r.push(`在您套房中${his}自己的铺盖上。`);
			}
			r.push(`${his}的声音里带着明显哀怨的调子，你一起身朝${his}的方向看去，原因就一目了然了。${He}睡觉时不穿戴${his}的P-义肢，因为让植入${his}躯干的锚点休息一下是好的。它们被固定在${his}铺盖上方的致动器中，一旦${he}醒来，致动器就能向下摆动并将它们连接到${him}。只是今天，它们固执地停在靠近天花板的地方。`);
			if (V.assistant.personality !== 0) {
				r.push(`${V.assistant.name} 告诉你 ${heA} 的`);
			} else {
				r.push(`你的私人助理告诉你${heA}的`);
			}
			r.push(`正在排查问题，但与此同时，可怜的`);
		} else {
			r.push(`${V.assistant.name} 告诉你，有一个小问题出在`);
			r.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), ","));
			r.push(`并问你是否希望在没有你的情况下处理这件事。${He} 睡觉时会卸下 ${his} 的 P-义肢，因为让植入 ${his} 躯干的锚点休息一下是有益的。${he} 醒来时，${he} 通常会叫离得最近的奴隶帮 ${his} 装上惯用手臂，之后 ${he} 就能自己完成其余部分 ${himself}。不过，由于奴隶们的日程出现了意外变动，今天 ${he} 只能独自一人。可怜的`);
		}
		r.push(`${eventSlave.slaveName} 被留下，成为一个无助的，`);
		if (eventSlave.bellyImplant >= 100000) {
			r.push(`limbless, ${belly} womb.`);
		} else if (eventSlave.bellyFluid >= 100000) {
			r.push(`limbless, ${belly} balloon.`);
		} else if (eventSlave.bellyPreg >= 10000) {
			r.push(`无肢，严重怀孕的躯干。`);
		} else if (eventSlave.bellyImplant >= 10000) {
			r.push(`无肢，近乎球形的躯干。`);
		} else if (eventSlave.bellyFluid >= 10000) {
			r.push(`无肢，${eventSlave.inflationType}气球。`);
		} else if (eventSlave.weight >= 130) {
			r.push(`一堆无肢的肥肉。`);
		} else {
			r.push(`limbless torso.`);
		}

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`帮${him}装上${his} P-义肢`, help),
			(canDoAnal(eventSlave) || canDoVaginal(eventSlave))
				? new App.Events.Result(`在帮助${him}之前，先去操${him}`, fuck, ((eventSlave.vagina === 0 && canDoVaginal(eventSlave)) || (eventSlave.anus === 0 && canDoAnal(eventSlave))) && V.PC.dick !== 0 ? `此选项将夺走${his}的童贞` : null)
				: new App.Events.Result(),
			(canPenetrate(eventSlave) && (V.PC.vagina > 0 || V.PC.anus > 0) && isPlayerReceptive(eventSlave))
				? new App.Events.Result(`在帮助${him}之前先骑${him}`, ride, ((V.PC.vagina > 0 && getPCPreferredHole() === "vagina") ? PCPenetrationWarning("vaginal") : PCPenetrationWarning("anal")))
				: new App.Events.Result(),
		]);

		/** @returns {DocumentFragment} */
		function help() {
			// replace slave art with limbs attached
			$(artDiv).empty();
			App.Events.drawEventArt(artDiv, eventSlave);
			const frag = document.createDocumentFragment();
			r = [];
			r.push(`你决定亲自帮助${him}，而不是让奴隶来做。`);
			if (eventSlave.ID === V.BodyguardID) {
				r.push(`你把双腿甩下床，朝 ${him} 走去，`);
			} else {
				r.push(`朝睡眠区的${his}部分走去，`);
			}
			r.push(`你惊叹于`);
			if (eventSlave.belly >= 5000) {
				r.push(`round`);
			} else {
				r.push(`small`);
			}
			r.push(`${he} 没有${his}的义肢时看起来。只是个小巧的${eventSlave.skin}东西，没有那`);
			if (getLimbCount(eventSlave, 3) > 2) {
				r.push(`性感的义肢，让 ${him} 能用振动的指尖取悦任何与 ${him} 做爱的人。`);
			} else if (getLimbCount(eventSlave, 4) > 2) {
				r.push(`令人难以置信的义肢，完美得让许多人误以为是真肢。`);
			} else if (getLimbCount(eventSlave, 5) > 2) {
				r.push(`装甲假肢，使${him}成为致命的战争机器。`);
			} else if (getLimbCount(eventSlave, 6) > 2) {
				r.push(`先进的义肢，让 ${him} 能够取悦性伴侣、与敌人战斗，甚至过上正常的生活。`);
			} else {
				r.push(`让${him}能过上某种正常生活的假肢。`);
			}
			r.push(`${He} 并不害怕，充满信任`);
			if (eventSlave.ID === V.BodyguardID) {
				r.push(`由你帮助${him}，或指派一名奴隶代劳。`);
			} else {
				r.push(`${V.assistant.name}去寻求援助。`);
			}
			r.push(`当 ${he}`);
			if (canSee(eventSlave)) {
				r.push(`sees`);
			} else {
				r.push(`notices`);
			}
			r.push(`得知你打算亲自帮助${him}，${he}露出灿烂的感激笑容，连声道谢。`);
			App.Events.addParagraph(frag, r);

			r = [];
			if (eventSlave.ID === V.BodyguardID) {
				r.push(`首先，你将${his}的四肢从故障的机器中解救出来。`);
			}
			r.push(`当你拿起${his}的第一条手臂并跪下将其接到${him}身上时，${he}翻滚并抬起那侧肩膀迎向它，${his}。`);
			if (eventSlave.belly >= 5000) {
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnant`);
				} else {
					r.push(`bloated`);
				}
				r.push(`身体紧绷着扭动`);
			} else if (eventSlave.muscles > 30) {
				r.push(`强壮的身体轻松扭转`);
			} else if (eventSlave.muscles > 5) {
				r.push(`紧致的身躯灵巧地扭动着`);
			} else {
				r.push(`柔软的身体绷紧着试图扭动`);
			}
			r.push(`尽管${his}没有肢体，仍在床单上。当附件的闪亮两半`);
			if (V.showInches === 2) {
				r.push(`half an inch`);
			} else {
				r.push(`a few millimeters`);
			}
			r.push(`分开时，磁力密封接管并将它们拉至完美对齐。出于纯粹的习惯，${he} 逐一启动手臂上所有对应的肌群，测试其功能。`);
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(`一只手臂和其余三条肢体都够得着，${he}可以照料${himself}，但${he}从地面上的${his}处伸手轻轻触碰你的腿。`);
			if (getRightArmID(eventSlave) === 4 || getRightArmID(eventSlave) === 6) {
				r.push(`这只手和${his}原本的手一样柔软温暖。`);
			} else {
				r.push(`${His}手光滑而清凉。`);
			}
			if (!canTalk(eventSlave)) {
				r.push(`${He}用${his}的一只手快速比划出一个礼貌的请求。${He}请求你也把${his}其余的肢体接上。`);
			} else {
				r.push(Spoken(eventSlave, `"${Master}，你能帮我把剩下的那些也装上吗？"`));
				r.push(`${he} asks politely.`);
			}
			r.push(`当 ${he} 询问时，一丝短暂的紧张掠过 ${his} ${eventSlave.faceShape} 的脸庞，但当你点头并拿起 ${his} 的另一只手臂时，那紧张便化为 <span class="trust inc">信赖的喜悦</span>。${He} 在每条义肢装上时都会测试一番，然后站起身跪好，给了你一个拥抱，以此测试所有义肢。`);
			eventSlave.trust += 4;
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function fuck() {
			const frag = document.createDocumentFragment();
			r = [];
			r.push(`你决定和这个暂时无助的奴隶找点乐子。你`);
			if (eventSlave.ID === V.BodyguardID) {
				r.push(`get out of bed`);
			} else {
				r.push(`前往 ${he} 等待帮助的地方`);
			}
			r.push(`把${him}抱起来，${his}没有四肢的状态让这轻松得滑稽。你将${his}的躯干托在怀中，${his}的头窝在你的臂弯里，抱着${him}`);
			if (eventSlave.ID === V.BodyguardID) {
				r.push(`回到你的床边。`);
			} else {
				r.push(`回到你的套房。`);
			}
			r.push(`当 ${he}`);
			if (canSee(eventSlave)) {
				r.push(`sees`);
			} else {
				r.push(`figures out`);
			}
			r.push(`你正在做什么，${he}转过${his}的头，给了你的`);
			if (V.PC.boobs >= 300) {
				r.push(`breast on that side`);
			} else {
				r.push(`chest`);
			}
			r.push(`一个充满期待的吻。当你把${him}放到床上时，${he}`);
			if (canSee(eventSlave)) {
				r.push(`stares`);
			} else {
				r.push(`smiles`);
			}
			r.push(`邀请般地抬头看你，并让${his}的四个P-Limb锚点闪亮地扭动了一下，这个动作可能意味着任何事。${His}`);
			if (canDoVaginal(eventSlave)) {
				r.push(`pussy,`);
			} else {
				r.push(`asshole,`);
			}
			r.push(`无论如何，都被公开呈献供你使用。`);
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(`在试探性地用手指拨弄你无助的玩物之后，你`);
			if (V.PC.dick !== 0) {
				if (canDoVaginal(eventSlave)) {
					r.push(`滑入 ${him} 并开始与 ${him} 交配`);
					r.push(VCheck.Vaginal(eventSlave, 1));
				} else {
					r.push(`向上推 ${his} 臀部并开始 fucking ${him}。`);
					r.push(VCheck.Anal(eventSlave, 1));
				}
			} else {
				r.push(`跨坐在${his}脸上，骑乘${his}急切的嘴，同时双手在${his}上动作`);
				if (canDoVaginal(eventSlave)) {
					r.push(`cunt.`);
				} else {
					r.push(`hole.`);
				}
				seX(eventSlave, "oral", V.PC, "penetrative");
			}
			r.push(`${He}完全无法控制，但${he}相信你不会伤害${him}，很快就享受起${himself}。${He}似乎无法阻止${himself}试图移动并不存在的P-Limbs，每当快感高涨到让${him}忘乎所以时，${he}就会忘记自己没戴着它们。最终${he}不再试图约束${himself}，意识到你正享受${his}在身下诱人的扭动。${He}猛烈地高潮了，`);
			if (V.PC.dick !== 0) {
				if (canDoVaginal(eventSlave)) {
					r.push(`${his}的墙壁紧紧挤压着你的阴茎。`);
				} else {
					r.push(`${his} 的肛门紧贴着你的阴茎根部。`);
				}
			} else {
				r.push(`呻吟着 ${his} 放弃一切地将高潮注入你的阴道。`);
			}
			App.Events.addParagraph(frag, r);
			App.Events.addParagraph(frag, [`当你自己达到高潮后，${he}回头望向${his}的P-Limbs等待的地方，但你还没和${his}结束。你再次抱起${him}，把${him}带进淋浴间。${He}试图帮你，但${he}又一次在片刻后放弃了，让你给${him}清洗。当你冲掉${him}身上的肥皂时，${he} <span class="devotion inc">虔诚地感谢你。</span>水流顺着${his}的脸颊流下，你几乎没注意到${his}温柔的泪水。`]);
			eventSlave.devotion += 4;
			return frag;
		}

		/** @returns {DocumentFragment} */
		function ride() {
			const frag = document.createDocumentFragment();
			r = [];
			r.push(`你决定和这个暂时无助的奴隶找点乐子。你`);
			if (eventSlave.ID === V.BodyguardID) {
				r.push(`get out of bed`);
			} else {
				r.push(`前往 ${he} 等待帮助的地方`);
			}
			r.push(`跪在${him}上方，压低身体，让${his}疲软的阴茎嵌在你的${V.PC.vagina >= 0 ? "lips" : "cheeks"}之间。当${he}`);
			if (canSee(eventSlave)) {
				r.push(`sees`);
			} else {
				r.push(`figures out`);
			}
			r.push(`你在做什么，${he}`);
			if (canSee(eventSlave)) {
				r.push(`stares`);
			} else {
				r.push(`smiles`);
			}
			r.push(`渴求地抬头看着你，并向${his}的四个P-肢体锚点闪亮地扭动了一下，这个手势可能意味着任何事。无论如何，${he}已经公开勃起，准备好供你使用。`);
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(`在用更多研磨般的动作折磨你无助的玩物之后，你撑起身子，随即猛地落回，刺入你的`);
			if (V.PC.vagina > 0 && getPCPreferredHole() === "vagina") {
				r.push(`pussy`);
				seX(eventSlave, "penetrative", V.PC, "vaginal");
				tryKnockMeUp(V.PC, 20, 0, eventSlave);
			} else {
				if (V.PC.anus === 0){
					r.push(`<span class="virginity loss>紧致的处女</span>`);
					V.PC.anus++;
				}
				r.push(`asshole`);
				seX(eventSlave, "penetrative", V.PC, "anal");
				tryKnockMeUp(V.PC, 20, 1, eventSlave);
			}
			r.push(`骑在 ${his} 坚硬的肉棒上，带着 ${him} 一起驰骋。${He} 完全无法控制，但 ${he} 相信你不会伤害 ${him}，很快便享受起 ${himself}。${He} 似乎无法阻止 ${himself} 试图移动并不存在的 P 义肢，每当情欲高涨到让 ${him} 忘乎所以时，${he} 就忘了自己并没有戴着它们。最终 ${he} 不再试图约束 ${himself}，意识到你正享受着 ${his} 在身下美妙的扭动。${He} 强烈高潮，`);
			if (V.PC.vagina >= 0) {
				r.push(`将你的阴道墙壁涂成白色。`);
			} else {
				r.push(`用精液灌满你的直肠。`);
			}
			App.Events.addParagraph(frag, r);
			App.Events.addParagraph(frag, [`当你自己达到高潮后，${he} 望向 ${his} 等待着的 P 义肢，但你还没和 ${him} 结束。你再次抱起 ${him}，把 ${him} 带进淋浴间。${He} 试图帮你，但 ${he} 又一次在过了一会儿后放弃了，让你清洗 ${him}。当你冲掉 ${him} 身上的肥皂时，${he} <span class="devotion inc">虔诚地感谢你。</span> 水流顺着 ${his} 的脸流下，你几乎没注意到 ${his} 温柔的泪水。`]);
			eventSlave.devotion += 4;
			return frag;
		}
	}
};

