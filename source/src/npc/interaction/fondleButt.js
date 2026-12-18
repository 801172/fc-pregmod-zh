/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fondleButt = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He, His,
		he, his, him,
	} = getPronouns(slave);

	const {title: Master} = getEnunciation(slave);

	r.push(`你把${him}叫过来，好让你抚摸${his}`);
	if (slave.butt < 2) {
		r.push(`flat, tight ass`);
	} else if (slave.butt <= 2) {
		r.push(`cute bottom`);
	} else if (slave.butt <= 3) {
		r.push(`round, firm rump`);
	} else if (slave.butt <= 4) {
		r.push(`curvy, enticing butt`);
	} else if (slave.butt <= 5) {
		r.push(`huge rear end`);
	} else if (slave.butt <= 6) {
		r.push(`massive, alluring rump`);
	} else if (slave.butt <= 7) {
		r.push(`enormous, hypnotic ass`);
	} else if (slave.butt <= 10) {
		r.push(`gigantic, jiggly rear`);
	} else if (slave.butt <= 14) {
		r.push(`非人的、柔软厚实的臀瓣`);
	} else if (slave.butt <= 20) {
		r.push(`像沙发一样厚实、超级抖动的臀瓣`);
	}
	r.push(`as well as ${his}`);
	if (slave.anus > 3) {
		r.push(`gaping anus.`);
	} else if (slave.anus === 3) {
		r.push(`loose anus.`);
	} else if (slave.anus === 2) {
		r.push(`well-used asshole.`);
	} else if (slave.anus === 1) {
		r.push(`tight butthole.`);
	} else if (slave.anus === 0) {
		r.push(`virgin butthole.`);
	}

	if (slave.fetish === "buttslut" && slave.devotion >= -20) {
		r.push(`${He}一想到你要触碰${his}最喜欢的身体部位就感到高兴。`);
	}

	if (slave.fetish === "masochist" && slave.fetishStrength > 60 && slave.fetishKnown === 1 && slave.anus === 0 && slave.devotion >= -20) {
		if (canWalk(slave)) {
			r.push(`${He}急切地向你走来，并摇晃着${his}的屁股，然后将${his}处女般的肛门展示在你面前，用${his}只手将${his}的屁股 cheeks 向你展开，接着转身面对你。`);
		}
		r.push(`你伸手用双手牢牢抓住${his}的臀部。${He}在你拍打${his}两瓣臀肉时倒吸一口气，你感受到${his}的形状`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`用手指抚摸你的屁股并用力挤压。${He} 因兴奋而发出呜咽声，当你打 ${his} 的屁股时。`);
		if (slave.butt < 2) {
			r.push(`flat`);
		} else if (slave.butt <= 2) {
			r.push(`cute`);
		} else if (slave.butt <= 3) {
			r.push(`firm`);
		} else if (slave.butt <= 4) {
			r.push(`generous`);
		} else if (slave.butt <= 5) {
			r.push(`massive`);
		} else if (slave.butt <= 7) {
			r.push(`enormous`);
		} else if (slave.butt <= 10) {
			r.push(`gigantic`);
		} else if (slave.butt <= 14) {
			r.push(`inhuman`);
		} else if (slave.butt <= 20) {
			r.push(`couch-like`);
		}
		r.push(`屁股。${He}渴望地注视着你的眼睛，当你继续绕着${his}的后部移动时，用手指捏着并用手掌拍打着，然后将手指尖触碰${his}的括约肌。当你的手指在${his}的处女肛门周围摩擦时，${He}发出呜咽声并微微颤抖。${He}开始扭动${his}的屁股，而你在${his}的肛门周围绕行，手指始终没有离开${him}。你继续用力挤压${his}的臀部——先是其中一个，然后是另一个，最后是两个一起挤压。${He}无法抗拒地在你的掌控下扭动着${his}的臀部，表现出兴奋之情。`);
		if (canStand(slave)) {
			r.push(`你通过${his}的臀部将${his}的身体拉得更靠近你，转身将${him}转过去，然后将${him}向下推，让${him}趴在你的桌子上。`);
		} else {
			r.push(`你向${him}走近一些，把${him}转过身，将${him}按在桌子上，让${his}面朝下，这样${his}的臀部就朝向空中对着你。`);
		}
		r.push(`${He}假装不愿意，但无法掩饰${his}明显的喜悦。你看到${his}的后背因你的粗暴玩耍而泛红，你继续用力捏着${his}的脸颊，并用有力的手掌拍打它们。${He}在你用双手沿着${his}的后部轮廓挤压时，以及在你用手指和拇指抵住${his}处女般的肛门时，发出更响亮的呻吟。最终你决定停止，${he}在你用手指轻柔地抚摸${his}后，高兴地尖叫起来。`);
		if (slave.butt < 2) {
			r.push(`flat`);
		} else if (slave.butt <= 2) {
			r.push(`cute`);
		} else if (slave.butt <= 3) {
			r.push(`firm`);
		} else if (slave.butt <= 4) {
			r.push(`generous`);
		} else if (slave.butt <= 5) {
			r.push(`massive`);
		} else if (slave.butt <= 7) {
			r.push(`enormous`);
		} else if (slave.butt <= 10) {
			r.push(`gigantic`);
		} else if (slave.butt <= 14) {
			r.push(`inhuman`);
		} else if (slave.butt <= 20) {
			r.push(`couch-like`);
		}
		r.push(`又在臀部上重重拍了几下作为额外惩戒。当${he}站起身转向你时，${His}一脸陶醉，轻轻揉着${his}臀部上的红印，并且`);
		if (canSee(slave)) {
			r.push(`looking at`);
		} else {
			r.push(`facing`);
		}
		r.push(`你饥渴地，仿佛${he}想要更多。`);
	} else if (slave.devotion > 50 && slave.anus === 0) {
		if (canStand(slave)) {
			r.push(`${He}高兴地接受你的命令，并向你展示${his}处女的肛门，用${his}只手张开${his}的臀部，然后转身面对你。`);
		}
		r.push(`你伸手绕过去抓住${his}`);
		if (slave.butt < 2) {
			r.push(`flat`);
		} else if (slave.butt <= 2) {
			r.push(`cute`);
		} else if (slave.butt <= 3) {
			r.push(`firm`);
		} else if (slave.butt <= 4) {
			r.push(`generous`);
		} else if (slave.butt <= 5) {
			r.push(`massive`);
		} else if (slave.butt <= 7) {
			r.push(`enormous`);
		} else if (slave.butt <= 10) {
			r.push(`gigantic`);
		} else if (slave.butt <= 14) {
			r.push(`inhuman`);
		} else if (slave.butt <= 20) {
			r.push(`couch-like`);
		}
		r.push(`用双手捧住臀部，然后沿着臀部抚摸，感受${his}的形状。`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`用手指抚弄臀部并轻轻捏揉。 ${He}深情地注视着你的眼睛，当你继续围绕着${his}的后部轻轻移动，用指尖轻触${his}的肛门，同时揉搓${his}的臀部。${He}在你用指尖围绕着${his}处女般的肛门轻柔地摩擦时发出叹息。${He}开始扭动${his}的臀部，而你围绕着${his}的肛门转圈，手指始终没有离开${him}。你继续温柔地挤压${his}的臀部——先是左边，然后是右边，最后是两边一起，${he}忍不住在你的掌控下诱人地扭动着${his}的臀部。`);
		if (canStand(slave)) {
			r.push(`你抓住${his}的臀部把${his}的身体拉近，让${him}转过身，然后把${him}按弯在办公桌上。`);
		} else {
			r.push(`你靠近${him}，把${him}转过身，将${him}按倒在桌子上，脸朝下，让${his}的臀部朝你高高翘起。`);
		}
		r.push(`你看着${his}的臀部，同时捏着${his}的脸颊，并用有力的手掌揉搓它们。你用眼睛和双手探索${his}后部的轮廓，然后看着${his}处女般的肛门，用手指和拇指轻轻描绘它的轮廓。最终你决定停止，${he}在你轻柔地抚摸${his}后，高兴地尖叫起来。`);
		if (slave.butt < 2) {
			r.push(`flat`);
		} else if (slave.butt <= 2) {
			r.push(`cute`);
		} else if (slave.butt <= 3) {
			r.push(`firm`);
		} else if (slave.butt <= 4) {
			r.push(`generous`);
		} else if (slave.butt <= 5) {
			r.push(`massive`);
		} else if (slave.butt <= 7) {
			r.push(`enormous`);
		} else if (slave.butt <= 10) {
			r.push(`gigantic`);
		} else if (slave.butt <= 14) {
			r.push(`inhuman`);
		} else if (slave.butt <= 20) {
			r.push(`couch-like`);
		}
		r.push(`在臀部上轻轻拍了一下。${He}转身面对你，吻着你，但`);
		if (canSee(slave)) {
			r.push(`looking at`);
		} else {
			r.push(`facing`);
		}
		r.push(`你渴望地，仿佛${he}想要更多。`);
		if (!hasAnyArms(slave) && !canTalk(slave)) {
			r.push(`${He}尽${his}所能向${his} ${App.Desc.eyesColor(slave)}表达爱意。`);
		} else if (!canTalk(slave)) {
			r.push(`${He}比划着表示${he}爱你。`);
		} else if (SlaveStatsChecker.checkForLisp(slave)) {
			r.push(Spoken(slave, `"我爱你，${Master}，"`));
			r.push(`${he} lisps happily.`);
		} else {
			r.push(Spoken(slave, `"我爱你，${Master}，"`));
			r.push(`${he} says happily.`);
		}
	} else if (slave.devotion > 20 && slave.anus === 0) {
		if (canStand(slave)) {
			r.push(`${He} 没有评论就接受了你的命令，并将 ${his} 的 virgin anus 呈现给你，然后转身面对你。`);
		}
		r.push(`你伸手绕过去抓住${his}`);
		if (slave.butt < 2) {
			r.push(`flat`);
		} else if (slave.butt <= 2) {
			r.push(`cute`);
		} else if (slave.butt <= 3) {
			r.push(`firm`);
		} else if (slave.butt <= 4) {
			r.push(`generous`);
		} else if (slave.butt <= 5) {
			r.push(`massive`);
		} else if (slave.butt <= 7) {
			r.push(`enormous`);
		} else if (slave.butt <= 10) {
			r.push(`gigantic`);
		} else if (slave.butt <= 14) {
			r.push(`inhuman`);
		} else if (slave.butt <= 20) {
			r.push(`couch-like`);
		}
		r.push(`用双手捧住臀部，然后沿着臀部抚摸，感受${his}的形状。`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`用手指抚摸并轻轻挤压。${He} 在你用手指围绕着${his}处女的肛门摩擦时发出一声惊呼。你看着${his}的脸，继续在${his}的后部和${he}的裸露皮肤上移动，${his}显然享受着这种接触。你轻轻伸手，让指尖触碰${his}的括约肌，同时继续摩擦${his}的臀部。${He}开始扭动${his}的臀部，而你在${his}的肛门周围打转，手指始终没有离开${him}。你继续温柔地挤压${his}的臀部——先是其中一侧，然后是另一侧，最后是两侧一起，${he}忍不住在你的掌控下诱人的扭动着${his}的臀部。你通过${his}的臀部将${his}的身体拉近，转身让${him}面对你，然后让${him}趴在你的桌子上。你看着${his}的臀部，挤压${his}的臀部并用有力的手掌摩擦。你用眼睛和双手探索${his}臀部的轮廓，然后看着${his}处女的肛门，用手指和拇指轻轻描绘。最终你决定停下来，${he}在你给予${his}之后惊讶地尖叫`);
		if (slave.butt < 2) {
			r.push(`flat`);
		} else if (slave.butt <= 2) {
			r.push(`cute`);
		} else if (slave.butt <= 3) {
			r.push(`firm`);
		} else if (slave.butt <= 4) {
			r.push(`generous`);
		} else if (slave.butt <= 5) {
			r.push(`massive`);
		} else if (slave.butt <= 7) {
			r.push(`enormous`);
		} else if (slave.butt <= 10) {
			r.push(`gigantic`);
		} else if (slave.butt <= 14) {
			r.push(`inhuman`);
		} else if (slave.butt <= 20) {
			r.push(`couch-like`);
		}
		r.push(`在臀部上轻轻拍了一下。你结束后让${him}站起来。${He}站起身，疑惑地看着你。尽管${he}已经接受了作为性奴隶的生活，${he}还是忍不住感到既享受又有些尴尬的矛盾心情。`);
	} else if (slave.devotion >= -20 && slave.anus === 0) {
		r.push(`${He} 服从了你无伤大雅的命令，但 ${he} 不禁感到些许不安，一想到你要摸 ${his} 的屁股就微微发抖。`);
		if (hasAnyLegs(slave)) {
			r.push(`${He} 站在你面前，而你`);
		} else {
			r.push(`你`);
		}
		r.push(`伸手环抱并抓住 ${his}`);
		if (slave.butt < 2) {
			r.push(`flat`);
		} else if (slave.butt <= 2) {
			r.push(`cute`);
		} else if (slave.butt <= 3) {
			r.push(`firm`);
		} else if (slave.butt <= 4) {
			r.push(`generous`);
		} else if (slave.butt <= 5) {
			r.push(`massive`);
		} else if (slave.butt <= 7) {
			r.push(`enormous`);
		} else if (slave.butt <= 10) {
			r.push(`gigantic`);
		} else if (slave.butt <= 14) {
			r.push(`inhuman`);
		} else if (slave.butt <= 20) {
			r.push(`couch-like`);
		}
		r.push(`臀部，然后沿着它们摩擦，感受${his}的轮廓`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`用手指抚摸并轻轻挤压。${He} 在你用手指围绕着${his}处女的肛门摩擦时发出一声惊呼。你观察着${his}的脸，继续轻轻围绕着${his}的臀部移动，手指轻轻触碰到${his}的括约肌，同时还在摩擦${his}的臀部。${He}开始扭动${his}的臀部，而你则围绕着${his}的肛门转圈，手指始终没有离开${him}。你继续温柔地挤压${his}的臀部——先是左边，然后是右边，最后是两边一起挤压，${he}忍不住在你的掌控下扭动着${his}的臀部。你通过${his}的臀部将${his}的身体拉得更靠近你，转身让${him}面对你，然后让${him}趴在你的桌子上。你看着${his}的臀部，挤压并用有力的手掌摩擦${his}的臀部。你用眼睛和双手探索着${his}臀部的轮廓，然后看着${his}处女的肛门，用手指和拇指轻轻描绘着它。最终你决定停下来，${he}在你给予${his}之后惊讶地尖叫起来`);
		if (slave.butt < 2) {
			r.push(`flat`);
		} else if (slave.butt <= 2) {
			r.push(`cute`);
		} else if (slave.butt <= 3) {
			r.push(`firm`);
		} else if (slave.butt <= 4) {
			r.push(`generous`);
		} else if (slave.butt <= 5) {
			r.push(`massive`);
		} else if (slave.butt <= 7) {
			r.push(`enormous`);
		} else if (slave.butt <= 10) {
			r.push(`gigantic`);
		} else if (slave.butt <= 14) {
			r.push(`inhuman`);
		} else if (slave.butt <= 20) {
			r.push(`couch-like`);
		}
		r.push(`在臀部上轻轻拍了一下。你告诉 ${him} 完事后站起来。${He} 站起身，疑惑地看着你，${his} 的眼睛在你的眼中寻找 ${he} 找不到的答案。`);
	} else if (slave.trust < -50 && slave.anus === 0) {
		r.push(`${He}几乎被恐惧冻结，没有抵抗你对${him}的亲吻。事实上，${he}几乎没有反应。${He}站在你面前，当你绕到后面抓住${his}时，明显僵住了。`);
		if (slave.butt < 2) {
			r.push(`flat`);
		} else if (slave.butt <= 2) {
			r.push(`cute`);
		} else if (slave.butt <= 3) {
			r.push(`firm`);
		} else if (slave.butt <= 4) {
			r.push(`generous`);
		} else if (slave.butt <= 5) {
			r.push(`massive`);
		} else if (slave.butt <= 7) {
			r.push(`enormous`);
		} else if (slave.butt <= 10) {
			r.push(`gigantic`);
		} else if (slave.butt <= 14) {
			r.push(`inhuman`);
		} else if (slave.butt <= 20) {
			r.push(`couch-like`);
		}
		r.push(`臀部，然后沿着它们摩擦，感受${his}的轮廓`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`用手指抚摸并轻轻挤压。${He} 吃惊地颤抖，当你用手指环绕着 ${his} 处女的肛门时。${He} 仍然僵住，当你继续轻轻环绕着 ${his} 的后部，伸手让指尖接触到 ${his} 的括约肌，同时还在揉搓着 ${his} 的臀部。${He} 在你环绕着 ${his} 的肛门时颤抖得更厉害了，手指始终没有与 ${him} 断开接触。你继续温柔地挤压着 ${his} 的臀部——先是其中一个，然后是另一个，最后是两个一起。${He} 满是恐惧，${he} 在你的手中仍然僵硬，即使很明显 ${him} 你不会伤害 ${him}。你通过 ${his} 颤抖的身体，用 ${his} 的臀部将 ${him} 拉近，转身，然后让 ${him} 躺在你的桌子上。你看着 ${his} 颤抖的臀部，同时挤压着 ${his} 的臀部，用你坚定的手掌来回摩擦。你用眼睛和手探索着 ${his} 臀部的轮廓，然后看着 ${his} 处女的肛门，用手指和拇指轻轻描绘着它。最终，你决定停下来。${He} 逐渐站起身，用完全无法理解的眼神看着你，但 ${he} 对你接下来要做什么感到害怕。`);
	} else if (slave.anus === 0) {
		r.push(`当你揉捏${his}的臀部时，${he}拼命抵抗。${He}`);
		if (hasAnyArms(slave)) {
			r.push(`grabs`);
			if (hasBothArms(slave)) {
				r.push(`你的手腕并拉扯你的双臂`);
			} else {
				r.push(`你的手腕并拉扯你的手臂`);
			}
		} else {
			r.push(`在你的手指下扭动`);
		}
		r.push(`但当你告诉${him}其他选择是什么时，${him}无助地停了下来。你伸手绕过去抓住${his}`);
		if (slave.butt < 2) {
			r.push(`flat`);
		} else if (slave.butt <= 2) {
			r.push(`cute`);
		} else if (slave.butt <= 3) {
			r.push(`firm`);
		} else if (slave.butt <= 4) {
			r.push(`generous`);
		} else if (slave.butt <= 5) {
			r.push(`massive`);
		} else if (slave.butt <= 7) {
			r.push(`enormous`);
		} else if (slave.butt <= 10) {
			r.push(`gigantic`);
		} else if (slave.butt <= 14) {
			r.push(`inhuman`);
		} else if (slave.butt <= 20) {
			r.push(`couch-like`);
		}
		r.push(`臀部，然后沿着它们摩擦，感受${his}的轮廓`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`用手指抚弄臀部并轻轻捏揉。 ${He} 当你用手指在周围揉弄时，她试图挣脱你的抓握 ${his} virgin anus. ${He} 当你继续四处移动时，她扭动着身体 ${his} 臀部，轻轻伸手让指尖触碰 ${his} sphincter while rubbing ${his} ass at the same time. ${He} 在你绕圈时努力保持不动 ${his} unbroken anus, not breaking contact with ${him} with your fingers. You look at ${his} face and ${he} has`);
		if (!canSee(slave)) {
			r.push(`reflexively`);
		}
		r.push(`闭上${his}的眼睛，试图不去想${his}的屁股正在经历什么。但这只会鼓励你继续。你温柔地挤压着${his}的臀部——先是其中一个，然后是另一个，最后是两个一起，而${he}在你的掌控下忍不住颤抖起来。你通过${his}的臀部将${his}的身体拉得更近，转身让${him}面对你，然后将${him}压下去，让${him}趴在你的桌子上，而${he}则试图推开你。你看着${his}的臀部，同时挤压着${his}的臀部并用你坚定的手掌摩擦。你用眼睛和双手沿着${his}的臀部轮廓缓缓移动，然后看着${his}处的处女肛门，用手指和拇指轻轻抚摸。最终，你决定停下来。${He}慢慢地站起来，看着你的眼睛，仿佛在几乎要求你给出答案。${He}看起来对接下来你要做的事情感到不安。`);
	} else if (slave.fetish === Fetish.MINDBROKEN) {
		if (canMove(slave)) {
			r.push(`你指示 ${him} 展示 ${his} 的臀部和肛门，但 ${he} 仍然一动不动、毫无反应。与一个破碎的头脑交谈是毫无意义的。`);
		}
		r.push(`你伸手绕过去抓住${his}`);
		if (slave.butt < 2) {
			r.push(`flat`);
		} else if (slave.butt <= 2) {
			r.push(`cute`);
		} else if (slave.butt <= 3) {
			r.push(`firm`);
		} else if (slave.butt <= 4) {
			r.push(`generous`);
		} else if (slave.butt <= 5) {
			r.push(`massive`);
		} else if (slave.butt <= 7) {
			r.push(`enormous`);
		} else if (slave.butt <= 10) {
			r.push(`gigantic`);
		} else if (slave.butt <= 14) {
			r.push(`inhuman`);
		} else if (slave.butt <= 20) {
			r.push(`couch-like`);
		}
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`臀部，然后沿着它们摩擦，感受${his}的轮廓`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`用手指揉捏臀部并轻轻挤压。${He} 对你的初次触碰作出反应，你的手指在 ${his} 周围揉搓`);
		if (slave.anus > 3) {
			r.push(`gaping anus,`);
		} else if (slave.anus === 3) {
			r.push(`loose anus,`);
		} else if (slave.anus === 2) {
			r.push(`well-used asshole,`);
		} else if (slave.anus === 1) {
			r.push(`tight butthole,`);
		} else if (slave.anus === 0) {
			r.push(`virgin butthole,`);
		}
		r.push(`但你明白这只是生理上的反应。你继续在${his}身后移动，轻柔地伸手，让指尖触碰${his}的括约肌，同时揉搓${his}的臀部。你绕着${his}的肛门转圈，但${he}仍然一动不动。你温柔地挤压${his}的臀部——先是左边，然后是右边，最后同时挤压两边，但${he}在你手中就像个洋娃娃。你通过${his}的臀部将${his}的身体拉近，转身${him}，然后让${him}趴在你的桌子上。你看着${his}的臀部，同时挤压${his}的臀 cheeks 并用你有力的手揉搓。你用眼睛和双手探索${his}臀部的轮廓，然后看向${his}`);
		if (slave.anus > 3) {
			r.push(`gaping`);
		} else if (slave.anus === 3) {
			r.push(`loose`);
		} else if (slave.anus === 2) {
			r.push(`well-used`);
		} else if (slave.anus === 1) {
			r.push(`tight`);
		} else if (slave.anus === 0) {
			r.push(`virgin`);
		}
		r.push(`肛门，用手指和拇指描摹着它。最终，你决定停下，但 ${he} 仍保持趴在书桌上的姿势，直到你亲自把 ${him} 扶起来。`);
	} else if (slave.devotion < -20) {
		if (!isAmputee(slave)) {
			r.push(`你命令${him}展示${his}的臀部和肛门。对你的手触摸${him}的想法感到反对，${he}试图`);
			if (hasAnyLegs(slave)) {
				r.push(`step`);
			} else {
				r.push(`move`);
			}
			r.push(`后退，但你抓住${him}，把${him}拉近自己，同时伸手绕过去抓住${his}`);
		} else {
			r.push(`${He}反对你用手抚摸${him}的想法，但身为截肢者对此无能为力。你伸手绕过去抓住${his}`);
		}
		if (slave.butt < 2) {
			r.push(`flat`);
		} else if (slave.butt <= 2) {
			r.push(`cute`);
		} else if (slave.butt <= 3) {
			r.push(`firm`);
		} else if (slave.butt <= 4) {
			r.push(`generous`);
		} else if (slave.butt <= 5) {
			r.push(`massive`);
		} else if (slave.butt <= 7) {
			r.push(`enormous`);
		} else if (slave.butt <= 10) {
			r.push(`gigantic`);
		} else if (slave.butt <= 14) {
			r.push(`inhuman`);
		} else if (slave.butt <= 20) {
			r.push(`couch-like`);
		}
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`buttocks.`);
		if (hasAnyArms(slave)) {
			r.push(`${He} 试图抓住你的手腕把它们推开，但 ${he} 坚持不了多久。`);
		}
		r.push(`你开始沿着${his}的臀瓣摩擦，感受${his}的轮廓`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`用手指抚摸臀部并轻轻揉捏。${He}试图挣脱你的掌握，而你的手指在${his}周围摩挲`);
		if (slave.anus > 3) {
			r.push(`gaping anus.`);
		} else if (slave.anus === 3) {
			r.push(`loose anus.`);
		} else if (slave.anus === 2) {
			r.push(`well-used asshole.`);
		} else if (slave.anus === 1) {
			r.push(`tight butthole.`);
		} else if (slave.anus === 0) {
			r.push(`virgin butthole.`);
		}
		r.push(`${He}在你继续绕着${his}的臀部移动，轻柔地伸手，让指尖触碰${his}的括约肌，同时揉搓${his}的臀部时扭动着。${He}努力保持不动，而你在${his}的肛门周围转圈，手指始终没有离开${him}。你看着${his}的脸，${he}的`);
		if (!canSee(slave)) {
			r.push(`reflexively`);
		}
		r.push(`闭上${his}双眼，努力不去想${his}的臀部正在经历什么。这反而更激励你继续下去。你温柔地揉捏着${his}的臀瓣——先是左边，再是右边，最后两边一起，${he}在你的掌中忍不住颤抖起来。`);
		if (hasBothLegs(slave)) {
			r.push(`你通过${his}的臀部将${his}的身体拉近，转身${him}，然后将${him}向下推，让${him}趴在你的桌子上，而${he}试图推开。`);
		} else {
			r.push(`你靠近${him}，把${him}转过身，将${him}按倒在办公桌上脸朝下，而${he}拼命扭动挣扎。`);
		}
		r.push(`你看着 ${his} 的臀部，同时用有力的双手挤压并揉搓 ${his} 的臀肉。你的目光和双手沿着 ${his} 臀部的轮廓游走，然后看向 ${his}`);
		if (slave.anus > 3) {
			r.push(`gaping`);
		} else if (slave.anus === 3) {
			r.push(`loose`);
		} else if (slave.anus === 2) {
			r.push(`well-used`);
		} else if (slave.anus === 1) {
			r.push(`tight`);
		} else if (slave.anus === 0) {
			r.push(`virgin`);
		}
		r.push(`你用手指和拇指描摹着肛门。最终，你决定停下。${He}慢慢站起来，看着你的眼睛，仿佛几乎在要求一个答案。${He}对你接下来会做什么显得忧心忡忡。`);
	} else if (slave.devotion <= 20 && slave.vagina < 0) {
		if (!isAmputee(slave)) {
			r.push(`你命令 ${him} 展示 ${his} 的肛门。 ${He} 没有评论就顺从了，站在你面前。`);
		} else {
			r.push(`${He}想到你的手在${him}身上摸索就犹豫不决，但身为截肢者对此无能为力。`);
		}
		r.push(`你伸手绕过去抓住${his}`);
		if (slave.butt < 2) {
			r.push(`flat`);
		} else if (slave.butt <= 2) {
			r.push(`cute`);
		} else if (slave.butt <= 3) {
			r.push(`firm`);
		} else if (slave.butt <= 4) {
			r.push(`generous`);
		} else if (slave.butt <= 5) {
			r.push(`massive`);
		} else if (slave.butt <= 7) {
			r.push(`enormous`);
		} else if (slave.butt <= 10) {
			r.push(`gigantic`);
		} else if (slave.butt <= 14) {
			r.push(`inhuman`);
		} else if (slave.butt <= 20) {
			r.push(`couch-like`);
		}
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`臀部。当你开始沿着${his}的臀瓣摩擦时，${His}的鸡巴不停地抽动，感受着${his}的形状`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`用手指抚弄臀部并轻轻挤压。你的手指在${his}周围摩挲`);
		if (slave.anus > 3) {
			r.push(`gaping anus.`);
		} else if (slave.anus === 3) {
			r.push(`loose anus.`);
		} else if (slave.anus === 2) {
			r.push(`well-used asshole.`);
		} else if (slave.anus === 1) {
			r.push(`tight butthole.`);
		} else if (slave.anus === 0) {
			r.push(`virgin butthole.`);
		}
		r.push(`${He} 当你继续四处移动时，她扭动着身体 ${his} 臀部，轻轻伸手让指尖触碰 ${his} sphincter while rubbing ${his} ass at the same time. ${He} 在你绕圈时努力保持不动 ${his} anus with your fingers. You look at ${his} face and ${he} has`);
		if (!canSee(slave)) {
			r.push(`reflexively`);
		}
		r.push(`闭上${his}的眼睛，努力不让自己因为触摸到${his}的屁股而兴奋起来。这反而鼓励你继续。你继续温柔地挤压着${his}的屁股——先是左边，然后是右边，最后是两边，而${he}在你的掌握中忍不住颤抖起来。`);
		if (hasBothLegs(slave)) {
			r.push(`你将${his}的身体通过${his}的臀部拉得更近，转身让${him}面对你，然后将${him}向下推，让${him}趴在你的桌面上。`);
		} else {
			r.push(`你靠近${him}，把${him}转过身，将${him}按倒在桌上，脸朝下，而${he}扭动着。`);
		}
		r.push(`你看着 ${his} 的臀部，同时用有力的双手挤压并揉搓 ${his} 的臀肉。你的目光和双手沿着 ${his} 臀部的轮廓游走，然后看向 ${his}`);
		if (slave.anus > 3) {
			r.push(`gaping`);
		} else if (slave.anus === 3) {
			r.push(`loose`);
		} else if (slave.anus === 2) {
			r.push(`well-used`);
		} else if (slave.anus === 1) {
			r.push(`tight`);
		} else if (slave.anus === 0) {
			r.push(`virgin`);
		}
		r.push(`肛门，用手指和拇指描摹着它。最终，你决定停下，${he} 疑惑地抬头看你，不确定你接下来会做什么。`);
	} else if (slave.devotion <= 50) {
		if (!isAmputee(slave)) {
			r.push(`你指示 ${him} 展示 ${his}`);
			if (V.seeRace === 1) {
				r.push(slave.race);
			}
			r.push(`肛门。${He} 犹豫了一下，但最终站在你面前，展示 ${his} 的臀部，然后展示 ${his}`);
			if (slave.anus > 3) {
				r.push(`gaping`);
			} else if (slave.anus === 3) {
				r.push(`loose`);
			} else if (slave.anus === 2) {
				r.push(`well-used`);
			} else if (slave.anus === 1) {
				r.push(`tight`);
			} else if (slave.anus === 0) {
				r.push(`virgin`);
			}
			r.push(`肛门朝向你并转身面对你。`);
		} else {
			r.push(`${He}想到你的手会抚摸${him}，有些犹豫，但作为截肢者对此无能为力。`);
		}
		r.push(`你伸手绕过去抓住${his}`);
		if (slave.butt < 2) {
			r.push(`flat`);
		} else if (slave.butt <= 2) {
			r.push(`cute`);
		} else if (slave.butt <= 3) {
			r.push(`firm`);
		} else if (slave.butt <= 4) {
			r.push(`generous`);
		} else if (slave.butt <= 5) {
			r.push(`massive`);
		} else if (slave.butt <= 7) {
			r.push(`enormous`);
		} else if (slave.butt <= 10) {
			r.push(`gigantic`);
		} else if (slave.butt <= 14) {
			r.push(`inhuman`);
		} else if (slave.butt <= 20) {
			r.push(`couch-like`);
		}
		r.push(`臀部。你开始沿着${his}的臀瓣摩擦，感受${his}的形状`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`用手指轻抚${his}的肛门并轻轻挤压。当你用手指在${his}的肛门周围摩擦时，${he}开始放松。${He}在你继续轻轻在${his}的臀部周围移动，试图用指尖触碰${his}的括约肌的同时，还同时摩擦着${his}的臀部。${He}抿着${his}的嘴唇，而你用手指在${his}的肛门周围打转。你看着${his}的脸，而${he}正用充满渴望的眼神看着你，试图但没能抑制住你轻柔触碰${his}臀部时带来的兴奋。你继续温柔地挤压${his}的臀部——先是其中一个，然后是另一个，最后是两个一起，而${he}忍不住在你的掌控下发出一声呻吟。`);
		if (hasBothLegs(slave)) {
			r.push(`你将${his}的身体通过${his}的臀部拉得更近，转身让${him}面对你，然后将${him}向下推，让${him}趴在你的桌面上。`);
		} else {
			r.push(`你靠近${him}，把${him}转过身，将${him}按倒在办公桌上脸朝下，而${he}拼命扭动挣扎。`);
		}
		r.push(`你看着${his}的臀部，同时挤压${his}的臀部并用有力的手掌摩擦。你用眼睛和手沿着${his}臀部的轮廓慢慢移动，然后看着${his}的肛门，用手指和拇指轻轻描绘它的轮廓。最终，你决定停下来，而${he}`);
		if (canSee(slave)) {
			r.push(`抬头望进你的双眼`);
		} else {
			r.push(`将${his}的头转向你`);
		}
		r.push(`渴望地，仿佛 ${he} 还想要更多。`);
	} else {
		if (!isAmputee(slave)) {
			r.push(`你指示 ${him} 展示 ${his}`);
			if (V.seeRace === 1) {
				r.push(slave.race);
			}
			r.push(`肛门。${He} 急切地站在你面前，展示 ${his} 的臀部，然后高兴地展示 ${his}。`);
			if (slave.anus > 3) {
				r.push(`gaping`);
			} else if (slave.anus === 3) {
				r.push(`loose`);
			} else if (slave.anus === 2) {
				r.push(`well-used`);
			} else if (slave.anus === 1) {
				r.push(`tight`);
			} else if (slave.anus === 0) {
				r.push(`virgin`);
			}
			r.push(`肛门朝向你，张开${his}的臀部并转身面对你。`);
		} else {
			r.push(`${He}虔诚地看着你，等待你触碰${his}的身体。`);
		}
		r.push(`你伸手绕过去抓住${his}`);
		if (slave.butt < 2) {
			r.push(`flat`);
		} else if (slave.butt <= 2) {
			r.push(`cute`);
		} else if (slave.butt <= 3) {
			r.push(`firm`);
		} else if (slave.butt <= 4) {
			r.push(`generous`);
		} else if (slave.butt <= 5) {
			r.push(`massive`);
		} else if (slave.butt <= 7) {
			r.push(`enormous`);
		} else if (slave.butt <= 10) {
			r.push(`gigantic`);
		} else if (slave.butt <= 14) {
			r.push(`inhuman`);
		} else if (slave.butt <= 20) {
			r.push(`couch-like`);
		}
		r.push(`臀部。你开始沿着${his}的臀瓣摩擦，感受${his}的形状`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`用手指轻抚并轻轻挤压。当你用手指在${his}的肛门周围揉搓时，${he}发出明显的叹息声。${He}在你继续轻轻环绕${his}的臀部，手指逐渐靠近触碰${his}的括约肌的同时，还揉搓着${his}的屁股时发出呜咽声。当你用手指环绕${his}的肛门时，${He}的身体微微颤抖。你看着${his}的脸，而${he}正渴望地回望着你，被你持续抚摸${his}的屁股而变得兴奋。你继续温柔地挤压${his}的臀部——先是其中一个，然后是另一个，最后是两个一起，${he}忍不住在你的掌控下发出一声呻吟。`);
		if (hasAnyLegs(slave)) {
			r.push(`你将${his}的身体通过${his}的臀部拉得更近，转身让${him}面对你，然后将${him}向下推，让${him}趴在你的桌面上。`);
		} else {
			r.push(`你走近${him}，把${him}转过身，将${him}按倒在桌子上，脸朝下，让${his}的臀部翘起对着你。`);
		}
		r.push(`你看着${his}的臀部，同时挤压${his}的臀部并用有力的手掌摩擦。你用眼睛和手沿着${his}臀部的轮廓慢慢移动，然后看着${his}的肛门，用手指和拇指轻轻描绘它的轮廓。最终，你决定停下来，而${he}`);
		if (canSee(slave)) {
			r.push(`抬头望进你的双眼`);
		} else {
			r.push(`将${his}的头转向你`);
		}
		r.push(`ecstatically${hasAnyLegs(slave) ? ` as ${he} stands up` : ``}, eager for more.`);
	}
	App.Events.addParagraph(node, r);
	return node;
};
