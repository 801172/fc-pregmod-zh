App.Events.RESSDevotedShortstack = class RESSDevotedShortstack extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.assignment !== Job.QUARTER,
				s => s.height < (Height.mean(s) * 0.95),
				s => s.physicalAge > 12,
				canDoAnal,
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canStand,
				s => s.trust <= 95,
				s => s.devotion > 20,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, hers, He, he, his, him, himself, woman, girl, loli
		} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);

		const PC = V.PC;
		const phallus = PC.dick === 0 ? "phallus" : "cock";

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let t = [];
		t.push(App.UI.DOM.slaveDescriptionDialog(eventSlave));
		t.push(`来到你面前接受例行检查。那`);

		if ((eventSlave.height > 130) && (eventSlave.boobs > 800)) {
			t.push(`shortstack`);
		} else if ((eventSlave.height > 130) && (eventSlave.boobs < 600)) {
			t.push(`petite`);
		} else {
			t.push(`short`);
		}
		if (eventSlave.belly >= 10000) {
			if (eventSlave.bellyPreg >= 3000) {
				t.push(`and heavily pregnant`);
			} else {
				t.push(`and ${belly} bellied`);
			}
		} else if (eventSlave.bellyPreg >= 1500) {
			t.push(`pregnant`);
		}
		if (eventSlave.physicalAge > 30) {
			t.push(`${woman}`);
		} else if (eventSlave.physicalAge > 17) {
			t.push(`${girl}`);
		} else if (eventSlave.physicalAge > 12) {
			t.push(`teen`);
		} else {
			t.push(`${loli}`);
		}
		t.push(`尽管${his}身材娇小，看起来依然不错。当${he}抬起${his}时`);
		if (hasBothArms(eventSlave)) {
			t.push(`arms`);
		} else {
			t.push("arm");
		}
		t.push(`在${his}的头顶上方接受您目光下的检查时，${his}那一头${eventSlave.hColor}色头发的头顶甚至够不到您的胸口。尽管您与${hers}身高相差悬殊，您仍注意到${his}的脸颊上泛起一抹难以掩饰的尴尬红晕。`);
		if (canSee(eventSlave)) {
			t.push(`${His} 的 ${App.Desc.eyesColor(eventSlave)} 向上抬起看向你，但 ${he} 还必须同时仰起 ${his} 的头才能迎上你的目光。`);
		} else if (canHear(eventSlave)) {
			t.push(`${His} 的耳朵听到你发出的一点细微声响而竖起，随后${he} 抬起${his} 的头，让${his} 失明的双眼迎上你的目光。`);
		} else {
			t.push(`${He}凭训练和经验知道你的身高，并利用这一点精确地抬起${his}的头，使你的目光正好与${his}的脸直接相对。`);
		}
		if (!canTalk(eventSlave)) {
			t.push(`${He}用手势请求您的原谅，尽管${he}仍泛着玫瑰色的红晕，并解释说${he}不明白您为何把${him}留在顶层公寓里，毕竟您的生态建筑中有大量高大美丽的奴隶。${He}停顿了一下，有些羞愧地挪动身子，然后打手势表示${he}认为她们的身体更适合取悦您。`);
		} else {
			t.push(`"${Master}，"${he}${say}们。`);
			t.push(Spoken(eventSlave, `“整座生态建筑里有那么多高挑美丽的奴隶，为什么您还要把像我这样矮小又相貌平平的奴隶留在顶层公寓里？”`));
			t.push(`${He} 在你的注视下有些羞愧地来回挪动，随后低声说道，`);
			t.push(Spoken(eventSlave, `"当然，他们的身体更适合取悦你。"`));
		}

		App.Events.addParagraph(node, t);
		t = [];

		App.Events.addResponses(node, [
			new App.Events.Result(`让${him}明白你为什么喜欢身边有矮个的${girl}`, like, virginityWarning()),
			new App.Events.Result(`向${him}展示矮小的${girl}们仍能服务`, can),
			new App.Events.Result(`让${him}明白矮个的${girl}更容易被虐待`, abuse, virginityWarning(true)),
			(V.arcade > 0)
				? new App.Events.Result(`在街机厅向${him}展示矮小的${girl}有多逗趣`, arcade)
				: new App.Events.Result(),
		]);

		function virginityWarning(analOnly = false) {
			if (!analOnly && canDoVaginal(eventSlave) && (eventSlave.vagina === 0)) {
				return `此选项将夺走${his}的童贞`;
			} else if (eventSlave.anus === 0) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			} else {
				return null;
			}
		}

		function like() {
			let frag = document.createDocumentFragment();
			t = [];

			t.push(`你把手臂勾到${his}自己的手臂下方，猛地向上一拉，把${him}拉离地面。${he}被${his}突然的垂直上升打了个措手不及，本能地紧紧贴住你的胸口，`);
			if (PC.boobs >= 300 || PC.title === 0) {
				if (eventSlave.boobs > 25000) {
					t.push(`${his}硕大的乳房竭力将你们隔开。`);
				} else if (eventSlave.boobs > 2000) {
					t.push(`${his} 巨大的乳房挤压着你的乳房。`);
				} else if (eventSlave.boobs > 800) {
					t.push(`${his} 的乳房重重压着你的乳房。`);
				} else {
					t.push(`${his} 的胸部紧贴着你的乳房。`);
				}
			} else {
				if (eventSlave.boobs > 25000) {
					t.push(`${his}硕大的乳房竭力将你们隔开。`);
				} else if (eventSlave.boobs > 2000) {
					t.push(`${his} 巨大的乳房在你两人之间形成了一块柔软的垫子。`);
				} else if (eventSlave.boobs > 800) {
					t.push(`${his} 的乳房温柔地贴着你坚硬的胸部。`);
				} else {
					t.push(`${his}的胸膛紧贴着你的。`);
				}
			}
			t.push(`${His}的身体完全靠你紧紧的拥抱和${his}支撑，悬在半空中。`);
			if (hasBothArms(eventSlave)) {
				t.push(`arms`);
			} else {
				t.push("arm");
			}
			t.push(`优雅地绕在你的肩上，尽管${he}那么矮小，${his}试图用${his}双腿环住你的腰，却只能尴尬地悬在空中。这个独特的姿势很快让${his}`);
			if (eventSlave.belly >= 10000) {
				t.push(`${belly} belly`);
				if (PC.dick !== 0) {
					t.push(`把你的阴茎抵在你自己的`);
					if (PC.pregKnown === 1) {
						t.push(`pregnancy.`);
					} else {
						t.push(`胃里。`);
					}
					t.push(`你利用这个机会在你们之间挺进，喘息着，呻吟着，当${his}的小身体摩擦着你的阴茎时，你迅速在你们圆润的腹部上涂满自己的精液。`);
				} else {
					t.push(`蹭着你自己的`);
					if (PC.pregKnown === 1) {
						t.push(`pregnancy.`);
					} else {
						t.push(`胃里。`);
					}
					t.push(`虽然感觉有趣，但并不十分令人满足。`);
				}
			} else {
				if (PC.dick === 0) {
					t.push(`裆部摩擦着你的裆部，于是你戴上了穿戴式假阳具。`);
				} else {
					t.push(`胯部蹭着你。`);
				}
				t.push(`你在空中轻轻操纵 ${him}，摆好 ${him} 的位置`);
				if (canDoVaginal(eventSlave)) {
					t.push(`以至于你紧贴着 ${his} 的阴部。`);
				} else {
					t.push(`以至于你紧贴在${his}的屁股上。`);
				}
				t.push(`当你抓住${his}将${him}提起时，${He}满怀期待地轻声呻吟。`);
				if (hasBothArms(eventSlave)) {
					t.push(`arms,`);
				} else {
					t.push("arm,");
				}
				t.push(`在把 ${him} 慢慢放到你的 ${phallus} 上之前，`);
				t.push(`${his}的双膝拼命抵住您的髋部，试图稳住${himself}。被您抱在半空中，${he}弓起${his}的背，狂野地挺动${his}的臀部，在半空中骑乘您，`);
				if (eventSlave.belly >= 1500) {
					t.push(`即便${he}小心地不让${his}的隆起撞上你坚硬的身体，`);
				}
				t.push(`当${his}娇小的身体摩擦着你的身体时，发出哼哼和喘息声。`);
			}
			App.Events.addParagraph(frag, t);
			t = [];

			t.push(`当你对这个姿势感到厌倦时，你让${him}转过身来，将${his}刺入`);
			if (eventSlave.butt > 12) {
				t.push(`bountiful`);
			} else if (eventSlave.butt > 7) {
				t.push(`giant`);
			} else if (eventSlave.butt > 5) {
				t.push(`huge`);
			} else if (eventSlave.butt > 3) {
				t.push(`rounded`);
			} else {
				t.push(`tight`);
			}
			t.push(`臀部，当你从后面站着猛干 ${him} 时，${his}`);
			if (eventSlave.boobs > 2000) {
				t.push(`titanic`);
			} else if (eventSlave.boobs > 800) {
				t.push(`big`);
			} else {
				t.push(`small`);
			}
			t.push(`breasts`);
			if (eventSlave.belly >= 1500) {
				t.push(`and ${belly} belly`);
			}
			t.push(`随着每一次向上深深顶入而弹跳。${His}娇小的身体因${his}巨大的快感而痉挛，当${he}高潮时，您必须把手臂绕到${his}的乳房下方，将${him}向上拉向自己，以免${his}瘫软的身体摔到地上。最终，您把${him}放回地面，饶有兴味地看着${he}蜷缩起来，因${his}的劳作而大口喘息。最终${he}稍微恢复了${his}的镇定，从${his}的恍惚中回过神来，<span class="hotpink">向您飞吻。</span>`);
			eventSlave.devotion += 4;
			if (eventSlave.belly >= 10000) {
				VCheck.Anal(eventSlave, 1);
			} else {
				VCheck.Both(eventSlave, 1, 1);
			}
			App.Events.addParagraph(frag, t);

			return frag;
		}

		function can() {
			let frag = document.createDocumentFragment();
			t = [];

			t.push(`你轻轻将手掌放在${his}的肩膀上，稍微施加一点`);
			if (PC.dick === 0) {
				t.push(`你戴上假阳具时感受到的压迫感。`);
			} else {
				t.push("pressure.");
			}
			t.push(`从你高耸于${him}之上的位置，你只需逐渐加大力气，就轻松将${him}压到${his}膝盖上。从你站立的位置，`);
			if (eventSlave.belly >= 300000) {
				t.push(`在跨坐上 ${his} ${belly} 的肚子之后，`);
			}
			t.push(`你的${phallus}悬在${his}的头顶上方，诱人地刚好超出${his}嘴唇能够到的范围。`);
			if (eventSlave.teeth === "removable") {
				t.push(`${He}迅速拔出${his}可拆卸的牙齿，放在一边，同时${he}抬头看着你的${phallus}。`);
			} else if (eventSlave.teeth === "pointy" || eventSlave.teeth === "fangs") {
				t.push(`${He}张开${his}的嘴，露出${his}锋利的尖牙，同时${he}不忘勤勉地提醒${himself}，别让${him}尖牙刮蹭到你的茎身。`);
			} else if (eventSlave.teeth === "fang") {
				t.push(`${He}张大${his}的嘴，露出一颗调皮的獠牙，让这一切更加刺激。`);
			} else if (eventSlave.teeth === "gapped") {
				t.push(`${He}张大${his}的嘴，露出${his}前牙之间的缝隙。`);
			} else if ((eventSlave.teeth === "straightening braces") || (eventSlave.teeth === "cosmetic braces")) {
				t.push(`${He}大大张开${his}的嘴，露出一口牙套，同时${he}认真地提醒${himself}不要让${him}的牙齿矫正器刮到你的阴茎。`);
			}
			t.push(`你告知${him}，像${him}这样的矮个奴隶可能得更加努力，但他们仍然能和任何身材更高的同类一样好好侍奉。${he}明白了你的意思，在你的双手仍轻轻按着${his}肩膀的情况下，把${himself}向上推到${he}所能达到的最高处，绷紧${his}的脖子，直到${he}能把你完全含入${his}等待着的嘴里，同时让${his}的双眼保持闭合，而${he}则全神贯注于${his}的任务。${He}在${his}的膝盖上轻轻前后摇晃，试图抬高一点身子，以便用${his}的嘴更好地取悦你；当你站在${him}上方时，这景象看上去颇为有趣。`);
			App.Events.addParagraph(frag, t);
			t = [];

			t.push(`最终，你把手从 ${his} 的肩膀上抬起，占有欲十足地抚过 ${his} ${eventSlave.hColor} 的头发，让 ${him} 知道 ${he} 是个很棒的小口交者。出于 ${his} 想感谢你的急切心情，${he} 最终对着你的 ${phallus} 说话，不过这些含糊的说话尝试很快又退化回顺从的呻吟。最终，你甚至让这些呻吟也安静下来，当你`);
			if (PC.balls >= 30) {
				t.push(`将你无尽的负荷泵入${his}的喉咙，稳步填满${his}的胃。${He}缓缓睁开${his}的眼睛，拥有一肚子装满精液的饱腹感`);
			} else if (PC.balls >= 14) {
				t.push(`泵送负载后，将负载向下泵入${his}喉咙，并进入${his}胃。${He}缓缓睁开${his}眼睛，被装满精液的肚子所赋予`);
			} else if (PC.balls >= 9) {
				t.push(`将你的巨量精液喷出 ${canPenetrateThroat(V.PC) ? `down ${his} throat` : `into ${his} mouth`}, 并勤奋地 ${he} 吞下一切。${He} 慢慢睁开 ${his} 眼睛，腹中充满了精液`);
			} else {
				t.push(`把你的精液射${canPenetrateThroat(V.PC) ? `down ${his} throat` : `into ${his} mouth`}, 并 ${he} 吞下一切。${He} 慢慢睁开 ${his} 眼睛，腹中充满了精液`);
			}
			t.push(`以及对<span class="mediumaquamarine">${his}作为短期奴隶身份的新认识。`);
			App.Events.addParagraph(frag, t);

			eventSlave.trust += 4;
			seX(eventSlave, "oral", PC, "penetrative");
			return frag;
		}

		function abuse() {
			t = [];

			t.push(`你告诉${him}，你觉得更矮小的奴隶更容易施虐，同时咧嘴大笑，而${his}的脸上则浮现出恐惧的表情。这表情很快变成震惊与痛苦，因为你张开手掌扇了${him}一记耳光，这一击的巨大力道让${him}踉跄不稳。几巴掌之后，你已经让${eventSlave.slaveName}`);
			if (hasAllLimbs(eventSlave)) {
				t.push(`all fours`);
			} else {
				t.push(`the floor`);
			}
			t.push(`在你用一记接一记的打屁股惩罚 ${his} 的屁股时，苦苦哀求宽恕。当你突然猛推`);
			if (PC.dick === 0) {
				t.push(`a dildo`);
			} else {
				t.push(`your cock`);
			}
			t.push(`顶进${his}的屁股，${he}因剧痛而剧烈痉挛，${he}本能地试图逃开，却被你更高大、更强壮的身躯的重量和力量压制住。在接下来的十分钟里，${he}会遭到殴打和扼颈，只要${he}对这场残暴的肛奸表现出哪怕一丝象征性的反抗。很快，泪水顺着${his}短小的身体流下，${he}因每一次过分用力地刺入${his}肛门而颤抖。下次你决定操${him}的屁股时，${he}<span class="gold">被吓得顺从</span>，因为${he}明白自己几乎无法对你进行任何身体上的反抗。`);
			eventSlave.trust -= 5;

			VCheck.Anal(eventSlave, 1);

			return t;
		}

		function arcade() {
			eventSlave.devotion += 5;
			eventSlave.trust -= 5;
			seX(eventSlave, "oral", "public", "penetrative", 55);
			healthDamage(eventSlave, 5);
			return `你告诉${eventSlave.slaveName}，像${him}这样的矮小${girl}们被关进拱廊时，真是有趣得令人愉快。你宽宏大量，让另外两个奴隶把${him}拖走，安置在拱廊里一天，好让${he}也能看到让矮小${girl}们在拱廊里接客的趣味。尽管${V.arcadeName}有适合任何身高奴隶的拱廊隔间，你却把${eventSlave.slaveName}关进了一个为高大得多的奴隶建造的隔间。虽然${his}的头和脖子毫无问题地从隔间一侧伸出，但${he}太矮了，${his}的屁股填不满另一侧的开口。结果，${he}必须用${his}的脚尖勉强勾住后侧开口，迫使${him}保持极其吃力的伸展姿势，才能让${his}的身体悬在隔间内。顾客无法操${his}的洞，但很乐意看${him}扭动身体，让${his}的身体保持平直伸展，即使粗硬的阴茎残忍地操着${his}的脸。在这场长达18小时的残酷深喉口交马拉松中的某个时刻，${his}不稳的姿势滑脱了，${his}的下半身跌进了隔间内部。直到一名侍者把${him}救出来之前，${his}的脖子被${his}的束缚装置扭成不自然的角度，而${his}身体的其余部分则悬在下面。${His}的折磨迫使${him}接受，矮小${girl}的位置就是做一个<span class="hotpink">供人消遣的拱廊肉洞，</span>尽管${he}无法<span class="gold">在这种可怕的境遇中找到幽默。</span>此外，${his}在${his}停留期间<span class="health dec">剧烈活动对${his}的健康造成了负面影响。</span>你的其他奴隶都注意到了你对那些询问自己在你的顶层公寓中地位的矮小${girl}所做的事。`;
		}
	}
};
