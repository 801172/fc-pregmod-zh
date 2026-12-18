// cSpell:ignore hurtss, RESSMilkgasm

App.Events.RESSMilkgasm = class RESSMilkgasm extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				canMove,
				s => s.devotion >= -20,
				s => (canDoAnal(s) || canDoVaginal(s)),
				s => s.lactation > 1,
				s => s.boobs > 500
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		r.push(
			`${eventSlave.slaveName}被植入了缓释泌乳药物。${His}的泌乳与正常母亲不同。这是同样的东西，但产量要高得多。为了保持舒适，`,
			contextualIntro(V.PC, eventSlave, true),
			`每隔几……就必须使用吸奶器`
		);
		if (eventSlave.assignment !== Job.MILKED) {
			r.push(`数小时，尽管 ${he} 并未被指派将产奶作为 ${his} 的主要工作。`);
		} else {
			r.push(`hours.`);
		}
		r.push(`再多一点，${he}就会痛得厉害；再少一点，就`);
		if (eventSlave.nipples === "inverted" || eventSlave.nipples === "fuckable") {
			r.push(`${his}的${milkFlavor(eventSlave)}乳汁堵在${his}的${eventSlave.nipples}乳头后面，令${him}痛苦不堪。`);
		} else {
			r.push(`${he} 一但 ${his} 的乳房受到最轻微的运动，就会开始自发地喷射乳液。`);
		}
		App.Events.addParagraph(node, r);

		r = [];
		r.push(`${He}在你工作时不断经过你的桌旁，在挤奶器和${his}其他任务之间来回走动。即使你不知道哪个是哪个，也很容易看出${he}正往哪边走。一个方向，${he}`);
		if (!canWalk(eventSlave)) {
			r.push(`crawls`);
		} else if (shoeHeelCategory(eventSlave) > 1) {
			r.push(`totters`);
		} else if (eventSlave.belly >= 10000) {
			r.push(`waddles`);
		} else {
			r.push(`walks`);
		}
		if (hasAnyArms(eventSlave)) {
			r.push(`小心翼翼地，托着${his}的乳房，用`);
			if (hasBothArms(eventSlave)) {
				r.push(`both hands`);
			} else {
				r.push(`${his} hand`);
			}
			if (eventSlave.belly >= 10000) {
				r.push(`and ${his} ${belly}`);
				if (eventSlave.belly >= 3000) {
					r.push(`pregnant`);
				} else {
					r.push(`rounded`);
				}
				r.push(`belly`);
			}
		} else {
			r.push(`小心翼翼地，尽 ${his} 所能让它们保持稳定`);
		}
		r.push(r.pop() + ",");
		if (eventSlave.nipples === "inverted") {
			r.push(`wincing`);
		} else {
			r.push(`滴出一点${milkFlavor(eventSlave)}的乳汁`);
		}
		r.push(`当${he}这样做的时候。相反地，${he}的表情明显放松，而${his}的乳房则明显下垂。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`等${he}使用吸乳器时，和${him}找点乐子`, fun, virginityWarning()),
			new App.Events.Result(`延迟${his}的挤奶，然后在公共场合与${him}发生关系`, fuck, virginityWarning()),
			(eventSlave.nipples === "inverted" || eventSlave.nipples === "partially inverted" || eventSlave.nipples === "fuckable")
				? new App.Events.Result(`延迟${his}的挤奶，并用压力折磨${him}`, torture, virginityWarning())
				: new App.Events.Result(),
		]);

		function fun() {
			r = [];
			r.push(`${eventSlave.slaveName} 脸朝下趴在一张很像按摩用的特制长凳上，`);
			if (eventSlave.belly >= 1500) {
				r.push(`不过上面有一个供${his}用的洞`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnant belly`);
				} else if (eventSlave.bellyImplant >= 3000) {
					r.push(`implant-filled belly`);
				} else {
					r.push(`装满${eventSlave.inflationType}的肚子`);
				}
				r.push(`to fit into,`);
			}
			r.push(`${his} 的乳房垂下来，好让挤奶器在 ${his} 乳头上不停工作。因此，${his} 的背部和臀部暴露在外，${he} 如释重负地哼唧呻吟。${He} 因你放在 ${his} 背上的手而一惊，但`);
			if (eventSlave.devotion > 20) {
				r.push(`quickly`);
			} else {
				r.push(`slowly`);
			}
			r.push(`放松下来。`);
			if (canDoVaginal(eventSlave)) {
				r.push(`挤奶的刺激让 ${him} 浑身湿透，${he} 在你进入 ${his} 湿淋淋的骚穴时因快感而呜咽。${He} 湿得如此厉害，${his} 丰沛的阴道分泌物让它`);
				if (canDoAnal(eventSlave)) {
					r.push(`你很容易切换`);
					if (V.PC.dick === 0) {
						r.push(`your strap-on`);
					} else {
						r.push(`your dick`);
					}
					r.push(`to the cow's butt.`);
					r.push(VCheck.Both(eventSlave, 1));
				} else {
					r.push(`显然${he}需要第二轮。`);
					r.push(VCheck.Vaginal(eventSlave, 2));
				}
			} else if (eventSlave.chastityVagina) {
				r.push(`这头奶牛的阴道被贞洁带保护着，但 ${his} 的屁股洞没有。你去操它`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`而是${he}在椅子上顶撞、磨蹭。`);
				r.push(VCheck.Anal(eventSlave, 1));
			} else {
				r.push(`荒谬的是，这头奶牛没有阴道，所以你朝${his}的屁股吐唾沫并 sodomize ${him}`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`而是${he}在椅子上顶撞、磨蹭。`);
				r.push(VCheck.Anal(eventSlave, 1));
			}
			r.push(`当 ${he} 高潮时，挤奶器检测到 ${his} 因你的操弄而达到高潮，便将 ${milkFlavor(eventSlave)}奶水导入不同的储罐。尽管你从未尝出多大差别，但外界有一种说法，认为奴隶 ${girl} 与 ${his} ${getWrittenTitle(eventSlave)} 一同达到高潮时喷出的奶水——“奶高潮”——具有特殊的催情功效。<span class="cash inc">它可以以特殊溢价出售。</span> 自然，<span class="devotion inc">${his} 对你的忠诚度也提升了。</span>`);
			cashX(100, "event", eventSlave);
			eventSlave.devotion += 4;
			return r;
		}

		function fuck() {
			r = [];
			r.push(`${eventSlave.slaveName} obeys`);
			if (eventSlave.devotion > 20) {
				r.push(`without hesitation`);
			} else {
				r.push(`hesitantly`);
			}
			r.push(`下一次 ${he} 想去挤奶器那里时，你命令 ${him} 跪在你的书桌旁。接下来的几个小时里，你无视 ${him}，${His} 的镇定受到了严峻考验。偶尔瞥一眼 ${him}，会发现 ${him} 越来越焦躁，因为 ${his} 的乳房越来越沉重，${his} 的乳头`);
			if (eventSlave.nipples !== "fuckable") {
				r.push(`get prouder.`);
			} else {
				r.push(`begin to prolapse.`);
			}
			if (eventSlave.preg > eventSlave.pregData.normalBirth / 1.33) {
				r.push(`Soon, ${his}`);
				if (eventSlave.pregType > 1) {
					r.push(`children's`);
				} else {
					r.push(`child's`);
				}
				r.push(`踢是将${milkFlavor(eventSlave)}牛奶从${his}肿胀的乳房中挤出。`);
			}
			r.push(`最终，随着${he}吸气和呼气，${his}肋骨的轻微起伏使${his}胀满的乳房产生足够晃动，以至于每次呼吸时${milkFlavor(eventSlave)}乳汁都会从${him}喷出。确信${he}已经准备好后，你`);
			if (V.PC.dick === 0) {
				r.push(`don a strap-on and`);
			}
			r.push(`领着抽泣着、滴着奶的奴隶走到公共街道上。在这里，你扶直${him}，以便站着操${him}。当${he}终于从${his}胀满的乳房带来的疼痛中高潮时，你伸手挤压它们。让${him} ${!canTalk(eventSlave) ? "silently" : ""}在痛苦与解脱中尖叫，同时${he}喷出一股股${milkFlavor(eventSlave)}乳汁。随着你继续猛干，${He}不断经历余波高潮。你把${his}的乳房献给越聚越多的人群，其中许多人走上前来品尝${his}奶油。`);
			if (!canDoVaginal(eventSlave)) {
				r.push(`你一直fuck${his}的屁股，直到他们把${him}吸空。`);
				r.push(VCheck.Anal(eventSlave, 1));
			} else {
				if (!canDoAnal(eventSlave)) {
					r.push(`你一直fuck${his}的阴道，直到他们把${him}吸空。`);
					r.push(VCheck.Vaginal(eventSlave, 1));
				} else {
					r.push(`你依次与 ${his} 的阴道和肛门交合，直到她们把 ${him} 吸干。`);
					r.push(VCheck.Both(eventSlave, 1));
				}
			}
			r.push(`<span class="devotion inc">${His}对你的顺从增加了</span>，而<span class="reputation inc">公众当然很欣赏这项服务。</span>`);
			eventSlave.devotion += 4;
			repX(500, "event", eventSlave);
			return r;
		}

		function torture() {
			r = [];
			r.push(`${eventSlave.slaveName} obeys`);
			if (eventSlave.devotion > 20) {
				r.push(`without hesitation`);
			} else {
				r.push(`hesitantly`);
			}
			r.push(`当下次${he}试图去挤奶器那里时，你命令${him}跪下。在接下来的几个小时里，当你无视${him}时，${His}的忠诚受到了严峻考验。偶尔瞥一眼${him}，会发现${him}变得越来越焦躁，因为${his}的乳房变得更沉重，而${his}内陷的乳头，若没有……的强力吸吮，便无法释放任何压力`);
			if (eventSlave.nipples !== "fuckable") {
				r.push(`乳房使其向前突出，`);
			} else {
				r.push(`milkers,`);
			}
			r.push(`变得更加温柔。最终，${he}彻底失去镇定，开始卑微地乞求你给${his}解脱。`);
			if (canSee(eventSlave)) {
				r.push(`Your cruel smile`);
			} else if (canHear(eventSlave)) {
				r.push(`Your cruel snickers`);
			} else {
				r.push(`Your cruel prodding`);
			}
			r.push(`看着跪在那里的${girl}，泪水顺着${his} ${eventSlave.skin}脸颊流下，令${him}心中充满<span class="trust dec">预料中的恐惧。</span>你叫${him}趴到${hasAnyArms(eventSlave) ? "all fours" : "the floor"}上，就像那`);
			if (eventSlave.pregKnown === 1) {
				r.push(`pregnant`);
			}
			r.push(`cow ${he} 是。`);
			if (eventSlave.belly >= 750000) {
				r.push(`${He} 是如此可怕地`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnant`);
				} else {
					r.push(`bloated`);
				}
				r.push(`以至于光是挪到上面都颇费力气 ${his} ${belly} stomach in the hope that ${he} 甚至用尽全身也能碰到地板 ${hasAnyArms(eventSlave) ? "four" : `${his}`} limbs. Even worse, ${his} efforts are absolutely agonizing to ${his} engorged breasts; when ${he} 最终确实爬上了那具躯体，也就是 ${his} middle, the sudden shift of ${his} breasts causes ${him} to shriek with pain.`);
			} else if (eventSlave.belly >= 300000) {
				r.push(`${He} 必须爬到 ${his} ${belly} 的肚子上，才能把所有 ${hasAnyArms(eventSlave) ? "four" : `${his}`}四肢着地。${his}胸部剧烈的移动令人痛苦不堪，${he}尽管${himself}，仍发出尖叫声。`);
			} else if (eventSlave.belly >= 100000) {
				r.push(`${He}缓缓照做了，${his} ${belly}肚子贴到${him}身下的地板上，但这简单的动作痛苦难耐，仿佛持续到永远，令${him}不由自主地尖叫起来，尽管${himself}。`);
			} else if (eventSlave.belly >= 10000) {
				r.push(`${He}小心翼翼地照做了，注意给${his} ${belly}肚子留出空间，但这简单的动作痛苦难耐，仿佛持续到永远，令${him}不由自主地尖叫起来，尽管${himself}。`);
			} else {
				r.push(`${He} 照做了，但单单这个动作就痛苦难忍，${he} 不顾 ${himself} 尖叫起来。`);
			}
			r.push(`You slide`);
			if (V.PC.dick !== 0) {
				r.push(`your turgid cock`);
			} else {
				r.push(`a big strap-on`);
			}
			r.push(`进入${him}并抓住${him}的${his}`);
			if (eventSlave.weight > 160) {
				r.push(`extremely well padded`);
			} else if (eventSlave.weight > 95) {
				r.push(`well padded`);
			} else if (eventSlave.weight > 30) {
				r.push(`chubby`);
			} else if (eventSlave.muscles > 30) {
				r.push(`muscular`);
			} else if (eventSlave.weight > 10) {
				r.push(`plush`);
			} else if (eventSlave.weight >= -30) {
				r.push(`trim`);
			} else {
				r.push(`skinny`);
			}
			r.push(`臀部。${He}知道接下来会发生什么，试图让${himself}做好准备，但当你开始毫不留情地猛撞${him}时，${his}胸部的晃动迫使${him}发出一声巨大的抽泣尖叫。`);
			if (canTalk(eventSlave)) {
				r.push(Spoken(eventSlave, `“求你了，${Master}！啊啊！好痛！啊——痛得好——好——啊啊！”`));
			}
			r.push(`事实上，疼痛如此剧烈，以至于${he}似乎没有注意到你对${his}下半身所做的一切，只察觉到由此在${his}上半身引起的晃动。意识到这一点，你感到有趣，`);
			if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
				r.push(`you pull your`);
				if (V.PC.dick !== 0) {
					r.push(`dick`);
				} else {
					r.push(`phallus`);
				}
				r.push(`从${him}里抽出，毫无预警地塞进${his}的肛门。`);
			} else {
				r.push(`你把两根手指插进去，紧挨着你的`);
				if (V.PC.dick !== 0) {
					r.push(`鸡巴。`);
				} else {
					r.push(`phallus.`);
				}
			}
			r.push(`${He} 只是不断地${canTalk(eventSlave) ? "screaming" : "complaining"}抱怨${his}的胸部有多疼。最终，你厌烦了${his}的吼叫，于是绕过去一拳打上`);
			if (eventSlave.nipples !== "fuckable") {
				r.push(`${his} 的乳头一个接一个地挺出。`);
			} else {
				r.push(`手指插入每个乳头。`);
			}
			r.push(`${canTalk(eventSlave) ? "shrieking" : "whining"}达到高潮，但一旦他们`);
			if (eventSlave.nipples !== "fuckable") {
				r.push(`protruded,`);
			} else {
				r.push(`opened,`);
			}
			r.push(`${milkFlavor(eventSlave)}乳汁开始从${him}喷出，形成两道不间断的水流。${He}向前瘫倒在${his}脸上，随着${his}乳房的疼痛消退，${He}如释重负地哭了起来。就在此时，${he}终于开始注意到`);
			if (canDoAnal(eventSlave)) {
				r.push(`你继续施虐时${his}后门传来的疼痛`);
				if (eventSlave.anus === 0) {
					eventSlave.anus++;
					r.push(`它，而${he}已经<span class="virginity loss">不再是处女了。</span>`);
				} else {
					r.push(`it.`);
				}
				if (canDoVaginal(eventSlave) && eventSlave.vagina === 0) {
					eventSlave.vagina++;
					r.push(`${He}最终会意识到，${his}的<span class="virginity loss">童贞被夺走</span>，而当时${he}正被${his}的乳房分散了注意力。`);
				}
				r.push(VCheck.Both(eventSlave, 1));
			} else {
				r.push(`你继续虐待时，${his}阴道的疼痛，`);
				if (eventSlave.vagina === 0) {
					eventSlave.vagina++;
					r.push(`那事，而且${he} <span class="virginity loss">不再是处女了。</span>`);
				} else {
					r.push(`it.`);
				}
				r.push(VCheck.Vaginal(eventSlave, 1));
			}
			eventSlave.trust -= 4;
			return r;
		}

		function virginityWarning(){
			if ((eventSlave.anus === 0 && canDoAnal(eventSlave)) || (eventSlave.vagina === 0 && canDoVaginal(eventSlave))) {
				return `此选项将夺走${his}的童贞`;
			}
		}
	}
};
