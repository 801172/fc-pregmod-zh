App.Events.RESSAgeDifferenceOldPC = class RESSAgeDifferenceOldPC extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.PC.actualAge >= 50,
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
				s => s.actualAge < 22,
				s => (canDoAnal(s) || canDoVaginal(s)),
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself, girl, daughter
		} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);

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
		r.push(`从你的办公室走向床边。${his}的举动本身并无异常，但你注意到，当${he}走过门口时，${his} ${eventSlave.skin}脸上带着担忧和关切的神情。当你把${him}叫进办公室时，${he}来到你面前，${his}脸上明显亮了起来，试图掩饰${his}显而易见的痛苦。值得注意的是，尽管${he}静静地站着，耐心等待进一步的命令，你注意到${he}`);
		if (canSee(eventSlave)) {
			r.push(`始终无法迎上你的目光。`);
		} else {
			r.push(`让${his}失明的眼睛低垂着。`);
		}
		r.push(`当你问${him}是什么困扰着${him}时，${his}的脸明显沉了下来。`);
		App.Events.addParagraph(node, r);
		r = [];

		if (eventSlave.mother !== SID.PC && eventSlave.father !== SID.PC) {
			r.push(Spoken(eventSlave, `"${Master}，你年纪真大，"`));
			r.push(`${he} ${say}s 以示忏悔，随后羞涩地微笑，试图为${his}的坦白增添几分轻松。`);
			r.push(Spoken(eventSlave, `“只是我年轻得都能当你的${daughter}了，${Master}。有点奇怪，不是吗？”`));
		} else {
			r.push(Spoken(eventSlave, `"${Master}，你年纪真大，"`));
			r.push(`${he} ${say}s 以示忏悔，随后羞涩地微笑，试图为${his}的坦白增添几分轻松。`);
			r.push(Spoken(eventSlave, `"和你相比，我什么都不是，${Master}。我觉得自己好不够格，我不想`));
			if (eventSlave.mother === SID.PC) {
				r.push(Spoken(eventSlave, `对你来说一直是浪费时间。我很抱歉让你怀着我九个月，也很抱歉我出生时把你撑大了，${Master}。有这种感觉是不是有点奇怪？”`));
			} else {
				r.push(Spoken(eventSlave, `让你失望，${Master}。有这种感觉是不是有点奇怪？"`));
			}
		}

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`通过一些做爱温和地让${him}逐渐适应年龄差距`, lovemaking, virginityWarning(false)),
			new App.Events.Result(`就年龄差距残忍地折磨${him}`, torment, virginityWarning(false)),
			fertKnown(eventSlave) && isFertile(eventSlave)
				? new App.Events.Result(`给 ${him} 放半天假，与当地的养老社区共度美好时光`, afternoon, virginityWarning(true))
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
			r.push(`当你穿过办公室走到${eventSlave.slaveName}面前时，${he}习惯性地将${himself}呈上供你性使用。然而，你让${him}措手不及，把${him}拉进怀里，指尖`);
			if (eventSlave.hStyle.includes("bald") || eventSlave.bald === 1) {
				r.push(`across ${his} scalp,`);
			} else {
				r.push(`穿过${his}的${eventSlave.hColor}头发，`);
			}
			r.push(`并凝视着${his}的${App.Desc.eyesColor(eventSlave)}。`);
			if (canSee(eventSlave)) {
				r.push(`${He}与你目光相接片刻，随即少女般红了脸，仿佛忘了${his}比你年长多少岁。`);
			} else {
				r.push(`${He} 尽管 ${his} 双眼失明，似乎仍能感觉到你目光的炽烈，少女般地脸红了，仿佛忘了你比 ${his} 年长多少岁。`);
			}
			r.push(`无需言语，你只用一根勾动的手指抬起${his}的下巴，以一个坚定的吻从${his}唇间夺走${his}的呼吸。待${he}恢复${his}神智后，${he}近乎兽性地依恋着你。片刻之后，${he}挪动身体，屈${his}双膝跪下，显然是在回应你突如其来的亲密时，默认回${his}性奴的角色。`);
			r.push(`Instead, you`);
			if (eventSlave.belly >= 300000) {
				r.push(`扶${him}到${his}脚边并引导${him}上床，协助`);
				if (eventSlave.physicalAge <= 3) {
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`充满生机，简直要撑破`);
					} else {
						r.push(`nearly circular`);
					}
					r.push(`little ${girl}`);
				} else if (eventSlave.physicalAge < 13) {
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`可怜地装得过满，快要爆开`);
					} else {
						r.push(`tremendously swollen`);
					}
					r.push(girl);
				} else if (eventSlave.physicalAge < 18) {
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`child-filled`);
					} else {
						r.push(`tremendously swollen`);
					}
					r.push(`teen`);
				} else {
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`child-laden`);
					} else {
						r.push(`tremendously swollen`);
					}
					r.push(`young lady`);
				}
				r.push(`在轻轻骑上${him}之前到床单上。`);
			} else { // check canLift() here!
				if (eventSlave.belly >= 5000) {
					r.push(`carefully`);
				}
				r.push(`把 ${him} 从 ${his} 在你身下的低位扶起来，抱着 ${him} 到床上，将那泛红的`);
				if (eventSlave.physicalAge <= 3) {
					r.push(`little ${girl}`);
				} else if (eventSlave.physicalAge < 13) {
					r.push(`${girl}`);
				} else if (eventSlave.physicalAge < 18) {
					r.push(`teen`);
				} else {
					r.push(`young lady`);
				}
				r.push(`在床单上俯下身，然后轻柔地将自己置于${him}上方。`);
			}
			r.push(`你们两人一起炽烈而亲密地做爱，同时你在${his}耳边低语浪漫的安抚，轻咬${his}的脖颈，`);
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
			r.push(`以<span class="devotion inc">爱慕</span>和新的<span class="trust inc">信任</span>仰望着你，${his}如今已${getWrittenTitle(eventSlave)}岁。`);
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
			r.push(`${he}对这温柔的触碰比对你任何严厉的惩戒打屁股都退缩得更厉害。当你开始低声提醒${his}要性服从、要顺从如此年长的${getWrittenTitle(eventSlave)}时，${he}开始轻声啜泣`);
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
			r.push(`骑上${his}的屁股，${he}在得知${his}的身体被如此残忍的一个老${Master}占有时，显得呆滞木然。即便你每一次凶狠的抽送都伴着一记重重的巴掌，以及针对你们二人年龄差距的尖刻讥讽，${he}也只是畏缩着`);
			if (canDoVaginal(eventSlave)) {
				r.push(`force`);
			} else {
				r.push(`anal pain`);
			}
			r.push(`你们的交合。从`);
			if (!canSee(eventSlave)) {
				r.push(`exceptionally`);
			}
			r.push(`${his}眼中空洞的神情在${his}被从你办公室打发走之后依然挥之不去，${he}或许<span class="trust dec">对年龄差距并没有觉得好受些</span>，但你确实已经把<span class="devotion inc">操得${him}服服帖帖了。</span>`);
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
			App.Events.addParagraph(frag, [`你指示${V.assistant.name}清空${eventSlave.slaveName}的日程，并找一家愿意“接待”一位${his}岁的${girl}的当地养老社区。也许一群德高望重的白发老人轮番上${eventSlave.slaveName}，能让${him}习惯年长的性伴侣。当${eventSlave.slaveName}离开顶层公寓时，${he}被打扮成旧世界学校${girl}的模样，显然对你的年龄扮演疗法心存怀疑。`]);

			r = [];
			r.push(`${eventSlave.slaveName}赤裸着、衣衫凌乱地回到顶层公寓，浑身裹着一层厚厚正在干涸的精液。然而，尽管${his}外表如此，${he}却几乎喜笑颜开。看来，被经验丰富的老男人们好好干一顿正合${him}心意，而且从${his}的状态来看`);
			if (eventSlave.mpreg === 1) {
				r.push(`cum-drenched asshole`);
			} else {
				r.push(`messy pussy`);
			}
			r.push(`${his} 年长的伴侣尤其喜欢用他们仍然强健的精液灌满 ${him}。`);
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
				r.push(`毫不意外，在那周晚些时候的一次例行检查中，${eventSlave.slaveName}高兴地发现${he}在${his}那次外出期间被弄怀孕了。看来，被一群好色的老男人配种，消除了${his}先前对年龄重要性的担忧，还让${him}<span class="fetish gain">对怀孕产生性癖。</span> <span class="devotion inc">${He}对你更加顺从了</span>，因为你给了${him}拓宽${his}性视野的机会。`);
				eventSlave.fetish = Fetish.PREGNANCY;
				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 10;
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
