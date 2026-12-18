App.Events.RESSAgeDifferenceYoungPC = class RESSAgeDifferenceYoungPC extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.PC.actualAge < 25,
		]; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				canWalk,
				canTalk,
				canHear,
				s => s.devotion > 20,
				s => s.trust > 20,
				s => s.actualAge > 35,
				s => (canDoAnal(s) || canDoVaginal(s)),
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself, mother, woman
		} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let r = [];
		r.push(`当又一个漫长的一周接近尾声时，`);
		r.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), ","));
		r.push(`happens to`);
		if (eventSlave.belly >= 10000) {
			r.push("waddle");
		} else {
			r.push("walk");
		}
		r.push(`past your office toward bed. There's nothing inherently abnormal about ${his} actions, but you do notice as ${he} 走过门口，脸上带着担忧和关切的神情 ${his} ${eventSlave.skin} face. When you call ${him} into your office, ${his} 脸上明显露出喜色，试图掩饰 ${his} obvious distress as ${he} comes before you. Notably, although ${he} 静静站着，耐心等待进一步的命令，你注意到 ${he}`);
		if (canSee(eventSlave)) {
			r.push(`始终无法迎上你的目光。`);
		} else {
			r.push(`让${his}失明的眼睛低垂着。`);
		}
		r.push(`当你问${him}是什么困扰着${him}时，${his}的脸明显沉了下来。`);
		App.Events.addParagraph(node, r);
		r = [];

		if (!isParentP(PC, eventSlave)) {
			r.push(Spoken(eventSlave, `"${Master}，你真年轻，"`));
			r.push(`${he} ${say}s 以示忏悔，随后羞涩地微笑，试图为${his}的坦白增添几分轻松。`);
			r.push(Spoken(eventSlave, `“只是我的年纪都够当你的${mother}了，${Master}。有点奇怪，不是吗？”`));
		} else {
			r.push(Spoken(eventSlave, `"${Master}，你真是`));
			if (PC.title === 1) {
				r.push(Spoken(eventSlave, `handsome,"`));
			} else {
				r.push(`beautiful,"`);
			}r.push(`${he} ${say}s 以示忏悔，随后羞涩地微笑，试图为${his}的坦白增添几分轻松。`);
			r.push(Spoken(eventSlave, `只是你自从那以后变得如此迷人，`));
			if (PC.mother === eventSlave.ID) {
				r.push(Spoken(eventSlave, `我生下了你，我只是无法竞争，`));
			} else {
				r.push(Spoken(eventSlave, `你母亲生下了你，我根本没法比，而且我连她的容貌都差得远，`));
			}
			r.push(Spoken(eventSlave, `${Master}。像 ${woman} 这样年纪的人，竟能拥有如此可爱的 ${Master}，是不是有点奇怪？”`));
		}

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`通过一些做爱温和地让${him}逐渐适应年龄差距`, lovemaking, virginityWarning(false)),
			new App.Events.Result(`就年龄差距残忍地折磨${him}`, torment, virginityWarning(false)),
			fertKnown(eventSlave) && isFertile(eventSlave)
				? new App.Events.Result(`给 ${him} 放半天假，与当地的兄弟会会所共度美好时光`, afternoon, virginityWarning(true))
				: new App.Events.Result(),

		]);

		function virginityWarning(knockedUp){
			if (knockedUp) {
				let t = `此选项将使 ${eventSlave.slaveName} 怀孕`;
				if (canDoVaginal(eventSlave) && (eventSlave.vagina === 0)) {
					t += ` 并夺走 ${his} 的童贞`;
				} else if (!canDoVaginal(eventSlave) && (eventSlave.anus === 0)) {
					t += `并夺走${his}的肛门处女膜`;
				}
				return t;
			} else if (canDoVaginal(eventSlave) && (eventSlave.vagina === 0)) {
				return `此选项将夺走${his}的童贞`;
			} else if (!canDoVaginal(eventSlave) && (eventSlave.anus === 0)) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}

		function lovemaking() {
			r = [];
			r.push(`当你穿过整间办公室走向 ${eventSlave.slaveName}, ${he} presents ${himself} for your sexual usage out of habit. However, you take ${him} by surprise by drawing ${him} 扑进你怀里，指尖轻抚`);
			if (eventSlave.hStyle.includes("bald") || eventSlave.bald === 1) {
				r.push(`across ${his} scalp,`);
			} else {
				r.push(`穿过${his}的${eventSlave.hColor}头发，`);
			}
			r.push(`并凝视着${his}的${App.Desc.eyesColor(eventSlave)}。`);
			if (canSee(eventSlave)) {
				r.push(`${He}与你目光相接片刻，随即少女般红了脸，仿佛忘了身为你长辈的${he}比你年长多少岁。`);
			} else {
				r.push(`${He} 尽管 ${his} 双眼失明，似乎仍能感觉到你目光的炽烈，少女般地脸红了，仿佛忘了 ${he} 比你年长多少岁。`);
			}
			r.push(`无言之中，你用一根勾动的手指抬起${his}的下巴，以一个坚定的吻从${his}唇间夺走${his}的呼吸。一旦${he}恢复${his}理智，${he}便以近乎兽性的依恋紧贴着你。片刻之后，${he}挪动身体，要跪到${his}膝盖上，显然是在回应你出乎意料的亲密时，默认回到了${his}作为性奴的角色。相反，你`);
			if (eventSlave.belly >= 300000) {
				r.push(`扶${him}到${his}脚边并引导${him}上床，协助`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`child-laden`);
				} else {
					r.push(`tremendously swollen`);
				}
				r.push(`把年长的 ${woman} 放到床单上，再轻柔地跨上 ${him}。`);
			} else { // check canLift() here!
				if (eventSlave.belly >= 5000) {
					r.push(`carefully`);
				}
				r.push(`把${him}从${his}在你身下的低处扶起来，将${him}抱到床上，让脸颊泛红的年长${woman}躺到床单上，然后轻柔地使自己位于${him}上方。`);
			}
			r.push(`你们两人一起激烈地缠绵，同时你向……低语着浪漫的安慰 ${his} ear, nip at ${his} neck,`);
			if (eventSlave.bellyPreg >= 300000) {
				r.push(`双手抚过${his}扭动的子嗣群，`);
			} else if (eventSlave.preg > eventSlave.pregData.normalBirth / 2) {
				r.push(`抚摸${his}怀孕的腹部，`);
			} else if (eventSlave.belly >= 5000) {
				r.push(`抚摸${his} ${belly}腹部的曲线，`);
			}
			r.push(`并一次次地将 ${him} 带到高潮。在 ${his} 里，你们最终一起疯狂地高潮一次，`);
			if (canDoVaginal(eventSlave)) {
				r.push(`pussy`);
			} else {
				r.push(`anus`);
			}
			r.push(`${he}`);
			if (canSee(eventSlave)) {
				r.push(`looks`);
			} else {
				r.push(`gazes sightlessly`);
			}
			r.push(`抬头看着你，眼中带着<span class="devotion inc">崇敬</span>和一丝对${his}年轻的${getWrittenTitle(eventSlave)}的新的<span class="trust inc">信任</span>。`);
			eventSlave.devotion += 4;
			eventSlave.trust += 4;
			if (canDoVaginal(eventSlave)) {
				r.push(VCheck.Vaginal(eventSlave, 1));
			} else {
				r.push(VCheck.Anal(eventSlave, 1));
			}
			return r;
		}

		function torment() {
			const frag = document.createDocumentFragment();
			r = [];
			r.push(`当你像捕食者一样逼近${eventSlave.slaveName}时，${his}的脸色发白，明显后悔${his}先前的坦率。等你让${him}弯下腰时`);
			if (eventSlave.belly >= 300000) {
				r.push(`${his} ${belly} belly`);
			} else {
				r.push(`your desk`);
			}
			r.push(`并开始打 ${his} 的屁股`);
			if (eventSlave.butt > 12) {
				r.push(`absurd ass,`);
			} else if (eventSlave.butt > 6) {
				r.push(`massive behind,`);
			} else if (eventSlave.butt > 3) {
				r.push(`bountiful bottom,`);
			} else {
				r.push(`cute ass,`);
			}
			r.push(`${he} 看起来几乎已经准备好接受你所熟知的任何标准惩罚。当你的嘴唇轻轻擦过`);
			if (eventSlave.earShape !== "none" && eventSlave.earT !== "none") {
				r.push(`one of ${his} ears,`);
			} else {
				r.push(`${his}的耳朵原先所在的位置，`);
			}
			r.push(`${he}对轻柔触碰的退缩，比对你任何严厉的惩戒性拍打都要强烈。当你开始低声说出关于${his}的性顺从以及对如此年轻的${getWrittenTitle(eventSlave)}恭顺服从的邪恶提醒时，${he}开始默默啜泣`);
			if (eventSlave.belly >= 300000) {
				if (eventSlave.boobs > 600) {
					r.push(`into ${his} 乳房。`);
				} else if (!hasAnyArms(eventSlave)) {
					r.push(`无从掩饰。`);
				} else {
					r.push(`into ${his} hands.`);
				}
			} else {
				r.push(`抵着你书桌坚硬的表面。`);
			}
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(`等到你屈尊`);
			if (V.PC.dick === 0) {
				r.push(`don a strap-on and`);
			}
			r.push(`骑在${his}的屁股上，${he}似乎因得知${his}的身体被如此残忍的${Master}所拥有、对方几乎比${his}小一半岁数而陷入木然。即便你用严厉的巴掌和尖刻的挖苦、嘲讽你们两人之间的年龄差距来伴随每一次粗暴的顶撞，${he}也只是因这`);
			if (canDoVaginal(eventSlave)) {
				r.push(`force`);
			} else {
				r.push(`anal pain`);
			}
			r.push(`你们的交合。从`);
			if (!canSee(eventSlave)) {
				r.push(`exceptionally`);
			}
			r.push(`empty look in ${his} eyes that persists past ${his} dismissal from your office, ${he} might <span class="trust dec">not feel any better</span> 关于年龄差距，但你肯定 <span class="devotion inc">fucked ${him} into compliance.</span>`);
			eventSlave.devotion += 4;
			eventSlave.trust -= 4;
			if (canDoVaginal(eventSlave)) {
				r.push(VCheck.Vaginal(eventSlave, 1));
			} else {
				r.push(VCheck.Anal(eventSlave, 1));
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function afternoon() {
			const frag = document.createDocumentFragment();
			App.Events.addParagraph(frag, [`你指示${V.assistant.name}清空${eventSlave.slaveName}的日程，并找一家愿意“招待”一位${his}岁、有经验的${woman}的本地兄弟会。或许一群精力旺盛的大学生轮流上${eventSlave.slaveName}，能让${him}习惯更年轻的性伴侣。当${eventSlave.slaveName}离开顶层公寓时，${he}被打扮成一个土气的老派${woman === "woman" ? "MILF" : "DILF"}，显然对你的年龄扮演疗法心存怀疑。`]);

			r = [];
			r.push(`${eventSlave.slaveName}赤裸着、衣衫凌乱地回到顶层公寓，全身绝对覆满了一层正在变干的浓稠精液。然而尽管${his}外表如此，${he}实际上却容光焕发、满心欢喜。看来年轻的鸡巴很合${him}的胃口，而从${his}的状态来看`);
			if (eventSlave.mpreg === 1) {
				r.push(`cum-drenched asshole`);
			} else {
				r.push(`messy pussy`);
			}
			r.push(`${his}年轻的伴侣们特别喜欢用他们强健的精液灌满${him}。`);
			eventSlave.devotion += 4;
			eventSlave.preg = 1;
			eventSlave.pregWeek = 1;
			eventSlave.pregType = setPregType(eventSlave);
			WombImpregnate(eventSlave, eventSlave.pregType, SID.GENERIC, 1);
			discoverPregnancy(eventSlave);
			if (eventSlave.mpreg === 1) {
				seX(eventSlave, "anal", "public", "penetrative", 10);
				if (eventSlave.anus === 0) {
					eventSlave.anus++;
				}
			} else {
				seX(eventSlave, "vaginal", "public", "penetrative", 10);
				if (eventSlave.vagina === 0) {
					eventSlave.vagina++;
				}
			}
			if (eventSlave.pregKnown === 1) {
				r.push(`不出所料，在那周稍后的一次例行检查中，${eventSlave.slaveName} 欣喜地发现 ${he} 在 ${his} 的兄弟会出游中受孕了。看样子，被一群好色的大学男生配种，消除了 ${his} 先前对年龄重要性的顾虑，也让 ${him} <span class="fetish gain">对受孕产生了性癖。</span> <span class="devotion inc">${He} 因为您给了 ${him} 拓宽 ${his} 性视野的途径，而对您更加顺从了</span>。`);
				eventSlave.fetish = "pregnancy";
				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 10;
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
