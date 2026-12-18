App.Events.RESSOrchiectomyPlease = class RESSOrchiectomyPlease extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.hormoneUpgradeMood === 0,
		]; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				s => s.assignment !== Job.QUARTER,
				s => s.balls > 0,
				s => s.hormoneBalance >= 100,
				s => s.trust >= -50,
				s => s.devotion >= -20,
				s => s.devotion <= 50,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		const r = new SpacedTextAccumulator(node);
		r.push(
			`Near the end of`,
			contextualIntro(PC, eventSlave, true)
		);
		r.addToLast(`的每周检查中，很明显${SlaveTitle(eventSlave)}正在给${himself}壮胆，好让${himself}向你开口问点什么。`);
		if (eventSlave.devotion > 20) {
			r.push(`${He} 最近一直很乖，`);
		} else {
			r.push(`${He} 顺从地通过了裸体检查，`);
		}
		r.push(`于是你免去了 ${him} 更多的折磨，命令 ${him} 去问 ${his} 那个问题。这是一道命令，但你用意在安抚 ${his} 紧张情绪的语气说出。奏效了，在两次欲言又止之后，${he} 鼓起 ${his} 勇气，礼貌地请求你切掉 ${his} 的睾丸。`);
		r.toParagraph();
		r.push(`当然，${He} 不会说得那么直白。`);
		if (!canTalk(eventSlave)) {
			r.push(`${He}小心地用手势详细解释${himself}。${He}表示接受${his}作为性奴的身份，并说${he}已经习惯了阳痿。然而${He}正饱受情绪波动之苦，并且`);
			if (canHear(eventSlave)) {
				r.push(`heard rumors`);
			} else {
				r.push(`learned`);
			}
			r.push(`从其他奴隶那里听说，这可能是因为为了让 ${his} 激素治疗在 ${his} 天然激素存在的情况下生效而必须进行的激素抑制。${He} 请求做睾丸切除术，如果这有助于稳定 ${his} 的情绪状态的话。`);
		} else {
			r.push(
				Spoken(eventSlave, `"${Master}，请问我可以做睾丸切除术吗？"`),
				`${he} ${say}，然后指了指 ${his} 疲软的阴茎。`,
				Spoken(eventSlave, `“我，呃，阳痿，而且因为我在用激素，我，呃，有点习惯那样了。不过我会突然特别难过。别的女孩有些说那是激素，还有，呃，我的激素冲突。”`),
				`${He} 挺直 ${his} 的肩膀。`,
				Spoken(eventSlave, `“我明白我是性奴隶。我接受这一点。${Master}，如果那场手术能让我不那么情绪化，请问我可以做吗？”`)
			);
		}

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`命令 ${him} 表现得 ${himself}`, order),
			new App.Events.Result(`就${his}的身体安慰${him}`, reassure),
			(canDoAnal(eventSlave))
				?	new App.Events.Result(`同意，并确保${he}不会后悔`, agree, eventSlave.anus === 0 ? `此选项将夺走${his}的童贞` : null)
				:	new App.Events.Result()
		]);

		function order() {
			eventSlave.trust -= 2;
			return `你严厉命令${him}做个好${girl}，${himself}规矩些，不管${his}那些愚蠢的情绪。你不屑于直接拒绝${his}关于生殖器改造的请求，而${he}也识趣地没有要求明确的拒绝。${He}向你作出极其顺从的承诺，要控制${his}的情绪并做个好奴隶，尽管${he}无法掩饰一丝<span class="trust dec">恐惧</span>，怕${he}会失败并受到惩罚。`;
		}

		function reassure() {
			const r = new SpacedTextAccumulator();
			r.push(`你告诉 ${him} 你不打算那样对待 ${him}. You explain that ${he} might be feeling like ${he}'如今已完全融入了性奴役的生活，但是 ${he}'s not even close; ${he}'s got a long way to go before ${he}'s perfectly devoted and trusting. The words might sound harsh, but you deliver them kindly, making the statement one of hope. ${He} 毫无失望地听着，而当你在几周后预言, ${he}'ll get used to ${his} body's chemistry and accept it. Finally, you add, ${his} current configuration is the best for ${his} 性欲。 ${He} bites ${his} 嘴唇，并大胆地瞥了你一眼，当 ${he}`);
			if (canHear(eventSlave)) {
				r.push(`hears`);
			} else {
				r.push(`understands`);
			}
			r.push(`那件事，但你决定让${him}等着，并打发${him}踏上${his}的路。${He} <span class="devotion inc">毫不掩饰地感谢你</span>，没有意识到${his}的生活已经发生了多么深刻的变化，以至于${him}会因此得到安慰。`);
			eventSlave.devotion += 4;
			r.toParagraph();
			return r.container();
		}

		function agree() {
			const r = new SpacedTextAccumulator();
			r.push(`你同意了，并把${him}直接送去手术。${He}看起来有些犹豫，仿佛事情真要发生时这个前景令人畏惧，但${he}还是顺从地照办了。你吩咐${V.assistant.name}，一旦${he}完全康复，就把${him}带回你的办公室。手术后立即使用的治疗剂加快了${his}的恢复，${he}第二天就回来了，站姿有些小心翼翼，${his}疲软的阴茎看起来有点酸痛。${He}规规矩矩地向你打招呼，当你靠回椅背时便主动走过来并`);
			if (canSee(eventSlave)) {
				r.push(`crook a finger at`);
			} else {
				r.push(`beckon`);
			}
			r.push(`${him}.`);
			if (canSee(eventSlave)) {
				r.push(`随着 ${he} 靠近，${he} 注意到`);
				if (PC.dick !== 0) {
					r.push(`you've got your`);
					if (PC.vagina !== -1) {
						r.push(`futa`);
					}
					r.push(`dick out,`);
				} else {
					r.push(`你戴着穿戴式假阳具，`);
				}
				r.push(`看起来有些不安，`);
			} else {
				r.push(`${He} 小心翼翼地走近，仍有些酸痛，`);
			}
			r.push(`但${he}顺从地坐了下来，`);
			if (PC.dick !== 0) {
				r.push(`your erection`);
			} else {
				r.push(`the phallus`);
			}
			r.push(`停在${his}双腿与臀部下方之间，抵着${his}的会阴，以及${his}阴茎根部那块光滑、刚愈合不久的皮肤——那里曾是${his}的阴囊。${He}对这种`);
			if (PC.dick !== 0) {
				r.push(`your hot cock`);
				if (PC.vagina !== -1) {
					r.push(`并位于它下方的湿润阴蒂`);
				}
			} else {
				r.push(`the hard thing`);
			}
			r.push(`紧贴在 ${his} 最私密的部位，但 ${he} 没有退缩。`);
			r.toParagraph();
			r.push(`你不紧不慢地对待 ${him}，向后靠在椅子上，让 ${he} 躺着`);
			if (PC.boobs >= 1400) {
				r.push(`against your enormous`);
				if (PC.boobsImplant !== 0) {
					r.push(`fake breasts.`);
				} else {
					r.push(`cow tits.`);
				}
			} else if (PC.boobs >= 1200) {
				r.push(`against your huge`);
				if (PC.boobsImplant !== 0) {
					r.push(`firm`);
				} else {
					r.push(`soft`);
				}
				r.push(`乳房。`);
			} else if (PC.boobs >= 1000) {
				r.push(`against your big`);
				if (PC.boobsImplant !== 0) {
					r.push(`firm`);
				}
				r.push(`乳房。`);
			} else if (PC.boobs >= 300) {
				r.push(`against your tits`);
			} else if (PC.title === 0) {
				r.push(`贴着你平坦的胸口`);
			} else {
				r.push(`on your chest`);
			}
			r.push(`并把 ${his} 的头转过来，好让你们亲热。你摆弄着 ${his}`);
			if (eventSlave.boobs > 1000) {
				r.push(`udders`);
			} else if (eventSlave.boobs > 300) {
				r.push(`boobs`);
			} else {
				r.push(`nipples`);
			}
			r.push(`持续了一会儿，开始缓慢地研磨`);
			if (PC.dick !== 0) {
				r.push(`your dick`);
				if (PC.vagina !== -1) {
					r.push(`并附着在它上面的阴蒂`);
				}
			} else {
				r.push(`the strap-on`);
			}
			r.push(`在${his}双腿之间来回移动的感觉倒吸一口气。${He}开始骑到你身上，并开始求你肏${him}。你架住${him}的腋下，把${him}拉起来，让`);
			if (PC.dick !== 0) {
				r.push(`your erection`);
			} else {
				r.push(`the dildo`);
			}
			r.push(`弹脱出来；${he}领会了暗示，将头部对准${his}`);
			if (eventSlave.anus > 2) {
				r.push(`asspussy.`);
			} else if (eventSlave.anus > 1) {
				r.push(`混蛋。`);
			} else {
				r.push(`tight pucker.`);
			}
			r.push(VCheck.Anal(eventSlave, 1));
			r.push(`${He}在你把${him}放低到它上面时因快感而颤抖，${he}感受到压力`);
			if (eventSlave.prostate > 0) {
				r.push(`against ${his} prostate.`);
			} else {
				r.push(`in ${his} 直肠。`);
			}
			r.push(`${He} 非常兴奋，以至于 ${he} 立刻达到高潮，身体因 ${his} 而颤抖。`);
			if (eventSlave.dick > 6) {
				r.push(`巨大的松软阴茎抽动着，滴着液体`);
			} else if (eventSlave.dick > 3) {
				r.push(`硕大但如今永久疲软的鸡巴滴着`);
			} else if (eventSlave.dick > 1) {
				r.push(`小跳动的婊子的鸡巴滴答`);
			} else {
				r.push(`令人震惊的小阴茎滴着精液`);
			}
			if (eventSlave.prostate > 2) {
				r.push(`an obscene`);
			} else if (eventSlave.prostate > 1) {
				r.push(`a large`);
			} else if (eventSlave.prostate === 0) {
				r.push(`a negligible`);
			} else {
				r.push(`a small`);
			}
			r.push(`你抱着${his}<span class="devotion inc">软弱顺从</span>的身体走向浴室时，${he}已经因你高超的肛交技巧而再次高潮了两次。`);
			eventSlave.devotion += 4;
			eventSlave.balls = 0;
			eventSlave.scrotum = 0;
			healthDamage(eventSlave, 1);
			r.toParagraph();
			return r.container();
		}
	}
};
