App.Events.pessWorshipfulImpregnatrix = class pessWorshipfulImpregnatrix extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.week > 20,
			() => !!S.HeadGirl,
			() => canPenetrate(S.HeadGirl),
			() => S.HeadGirl.balls > 0,
			() => S.HeadGirl.devotion > 95,
			() => V.universalRulesImpregnation === "HG"
		];
	}

	execute(node) {
		const {
			He, His,
			he, his, him, himself,
		} = getPronouns(S.HeadGirl);
		const {title: Master} = getEnunciation(S.HeadGirl);
		const desc = SlaveTitle(S.HeadGirl);
		App.Events.drawEventArt(node, S.HeadGirl);

		let r = [];
		r.push(contextualIntro(V.PC, S.HeadGirl, true, false, true));
		r.push(`${his}一天结束时疲惫地走进你的办公室向你报到，像一个称职的女班长该做的那样。你此刻正忙，所以${he}安静地等着，不想打扰你。${He}看起来累了，倚靠着`);
		if (S.HeadGirl.physicalAge > 35) {
			r.push(`heavily`);
		} else {
			r.push(`lightly`);
		}
		r.push(`靠着办公室沙发的靠背${hasAnyProstheticArms(S.HeadGirl) ? `, ${his} mechanical hand hard against the leather` : ``}. Your Head Girl is a`);
		if (S.HeadGirl.fetish === "dom") {
			r.push(`very dominant ${desc},`);
		} else if (S.HeadGirl.fetish === "sadist") {
			r.push(`施虐而强势的${desc}，`);
		} else {
			r.push(`尽职的${desc}，并认真对待${his}的领导职位，`);
		}
		r.push(`但 ${he} 知道，${he} 在你面前不必假装不可战胜。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`完成任务后，你抬眼打量${him}。${He}正与${his}站在一起`);
		if (S.HeadGirl.hips > 1) {
			r.push(`broad`);
		} else if (S.HeadGirl.hips < -1) {
			r.push(`narrow`);
		} else {
			r.push(`womanly`);
		}
		r.push(`臀部微微翘起，${his}`);
		if (S.HeadGirl.muscles > 95) {
			r.push(`incredibly muscular`);
		} else if (S.HeadGirl.weight > 10) {
			r.push(`soft`);
		} else if (S.HeadGirl.muscles > 10) {
			r.push(`hard`);
		} else {
			r.push(`trim`);
		}
		r.push(`大腿微微向外分开。你立刻明白了原因：让有生育能力的奴隶受孕是 ${his} 的职责，${he} 非常认真地对待这项任务，而 ${his} 的阴茎一定非常酸痛。`);
		const exposure = App.Data.clothes.get(S.HeadGirl.clothes).exposure;
		if (exposure >= 4) {
			r.push(`${He}的裸体，很明显地显示出${his}这个可怜的软弱成员今天已经尽职了。它甚至看起来有点湿润，仿佛刚刚才与一个肥沃的奴隶的阴道交配了几分钟。`);
		} else if (exposure === 3) {
			r.push(`${His}的衣服没有遮住${his}的阴茎，很明显，${his}的软弱阴茎今天已经完成了它的职责。它甚至看起来有点湿润，仿佛几分钟前刚与一个生育力强的奴隶的阴道交配过。`);
		} else if (exposure === 2) {
			r.push(`${His}的衣服遮住了${his}的下体，但它们很紧，清楚地表明了${his}那软弱的阴茎今天已经完成了它的职责。`);
		} else {
			r.push(`${His}的衣服相当保守，所以你看不到，但很明显${his}那可怜的软垂阴茎今天已经尽了责。`);
		}
		r.push(`${He}看到你在打量${him}，便顺从地回望着你，累得做不了别的事。`);
		App.Events.addParagraph(node, r);


		App.Events.addResponses(node, [
			new App.Events.Result(`Fuck ${him}`, fuck),
			new App.Events.Result(`给${him}一些充满爱意的赞扬`, praise)
		]);

		function fuck() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你站起来，从你脸上的表情可以看出，${he}知道现在轮到${his}被操了。${He}`);
			if (S.HeadGirl.fetish === "dom") {
				r.push(`明显收敛了 ${his} 的支配欲，`);
			} else if (S.HeadGirl.fetish === "sadist") {
				r.push(`明显地任由${his}的施虐欲发作，`);
			} else {
				r.push(`softens visibly,`);
			}
			r.push(`看上去松了口气，能由别人来主导。你在${him}唇上落下一个充满欲念的吻，然后伸手向下，握住${his}的大腿，把${him}转了个身，抬起${his}的腿，让${his}的脚搭在沙发扶手上。`);
			if (V.PC.dick !== 0) {
				r.push(`You slide your dick`);
			} else {
				r.push(`${He} 伸手到 ${himself} 身下和背后，抚摸你的阴道，当你把臀部压向 ${him} 时，你滑动手指`);
			}
			r.push(`inside ${his}`);
			if (canDoVaginal(S.HeadGirl)) {
				r.push(`小穴。`);
			} else {
				r.push(`臀部。`);
			}
			r.push(`${He}因不适而呻吟，${his}过度劳累的阴茎试图再次勃起却失败了，但${He}放松了下来，因为`);
			if (V.PC.dick !== 0) {
				r.push(`cockhead`);
			} else {
				r.push(`fingertips`);
			}
			r.push(`刺激${him}体内最敏感的地方，产生一种掩盖疼痛的兴奋感。你紧紧抱着${him}，`);
			if (V.PC.dick !== 0) {
				r.push(`one`);
			} else {
				r.push(`your free`);
			}
			r.push(`arm`);
			if (S.HeadGirl.boobs > 4000) {
				r.push(`托着${his}的一只乳房`);
			} else if (S.HeadGirl.boobs > 1000) {
				r.push(`托起${his}沉重的乳房之一`);
			} else if (S.HeadGirl.boobs > 400) {
				r.push(`正在拿着${his}的胸部`);
			} else {
				r.push(`托住${his} ${S.HeadGirl.nipples}乳头之一`);
			}
			r.push(`并把 ${him} 紧贴在你的`);
			if (V.PC.boobs >= 300) {
				r.push(`bosom.`);
			} else {
				r.push(`hard chest.`);
			}
			r.push(
				`${He}在你怀中疲惫地喘息着，你占有${him}，而当${he}达到高潮时，${he}只勉强射出了一小股，落在沙发上。你心生怜悯，更加用力地操弄${him}，让自己更快地达到高潮，也让${him}瘫落在${his}自己弄出的狼藉之中。`,
				Spoken(S.HeadGirl, `"我`),
				App.UI.DOM.makeElement("span", Spoken(S.HeadGirl, "love you,"), ["devotion", "inc"]),
				Spoken(S.HeadGirl, `${Master},"`),
				`${he} 对着靠垫含糊地嘟囔。`
			);
			if (V.PC.dick !== 0) {
				r.push(`你的精液闪闪发光，开始从${his}中滴落出来`);
				if (canDoVaginal(S.HeadGirl)) {
					r.push(`well-fucked pussy.`);
				} else {
					r.push(`松弛的肛门，随着${his}的呼吸微微收紧又放松。`);
				}
			} else {
				if (canDoVaginal(S.HeadGirl)) {
					r.push(`${His} 的阴蒂沾满了 ${his} 的阴道分泌物和你的一点，当你用手交媾时，它们在你的手中传递。`);
				} else {
					r.push(`${His}松开的肛门随着${his}的呼吸微微收紧又放松。`);
				}
			}
			r.push(`${He}似乎吸收了一点你的做法，接下来几天里，${he}在你顶层公寓里操奴隶时，让${himself}突破了${his}在性耐力上的所有极限，<span class="devotion inc">你的每一个奴隶都更彻底地被你驯服了。</span>`);
			if (canDoVaginal(S.HeadGirl)) {
				seX(S.HeadGirl, "vaginal", V.PC, "penetrative");
			} else {
				seX(S.HeadGirl, "anal", V.PC, "penetrative");
			}
			S.HeadGirl.devotion += 5;
			for (const slave of getSlaves().values()) {
				if (assignmentVisible(slave)) {
					slave.devotion += 2;
				}
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function praise() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你站起身，吻了 ${him} 一下，然后在沙发上坐下，把 ${him} 拉到你的腿上。${His}`);
			if (S.HeadGirl.butt > 8) {
				r.push(`巨大的臀部沉重地压在`);
			} else if (S.HeadGirl.muscles > 30) {
				r.push(`肌肉发达的臀部紧贴着`);
			} else if (S.HeadGirl.weight > 10) {
				r.push(`丰满的臀部柔软地贴着`);
			} else if (S.HeadGirl.muscles > 10) {
				r.push(`紧实的臀部紧贴着`);
			} else if (S.HeadGirl.butt > 3) {
				r.push(`健康的臀部柔软地贴着`);
			} else {
				r.push(`可爱的小屁股紧紧贴着`);
			}
			r.push(`你紧实的大腿。${He}把${himself}贴着你轻轻扭动了一下，仿佛在温柔地提醒你${he}随时可用，却并不索求什么，然后${his}依偎过来，把${S.HeadGirl.skin}的脸埋进你的颈窝。你伸出手`);
			if (S.HeadGirl.hLength === 0) {
				r.push(`横跨${his}光秃的头部，`);
			} else if (S.HeadGirl.hLength < 10) {
				r.push(`穿过${his}的短发，`);
			} else {
				r.push(`透过${his} ${S.HeadGirl.hColor}的头发，`);
			}
			r.push(`当你的手指按摩${his}头皮时，激起一阵愉悦的颤栗。当你和你的首席女奴依偎在一起时，你称赞${his}辛勤付出，并告诉${him}，自由城邦下一代的性奴隶将很大程度上归功于${him}。当然，她们会从${his}的领导中学习，但也会拥有${his}的基因。${He}身体微微一僵，泪水开始顺着${his}脸颊滑落，你的皮肤上感到一丝湿意。${He}仰起${his}脖子，<span class="devotion inc">陶醉地吻你。</span> ${He}似乎吸收了一点你对未来的愿景，接下来几天里，${he}特别用心地确保你顶层公寓里的奴隶们<span class="trust inc">清楚自己在你所构建的新世界中的位置。</span>`);
			S.HeadGirl.devotion += 5;
			for (const slave of getSlaves().values()) {
				if (assignmentVisible(slave)) {
					slave.trust += 2;
				}
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
