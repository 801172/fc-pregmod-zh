App.Events.pessLovingConcubine = class pessLovingConcubine extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => !!S.Concubine,
			() => canWalk(S.Concubine),
			() => canSee(S.Concubine)
		];
	}

	execute(node) {
		const {
			He, His,
			he, his, him, himself, hers
		} = getPronouns(S.Concubine);
		const {say: say, title: Master} = getEnunciation(S.Concubine);
		App.Events.drawEventArt(node, S.Concubine, "no clothing");

		const r = [];
		r.push(`作为生态建筑的主人，这真是漫长又烦人的一天。你正在给几个愚蠢的租户写一封愤怒的信函，他们似乎以为自己还在旧世界那个粪坑般的故乡，坚持要照旧行事，而且富有到让你觉得简单地把他们从最近的窗户扔出去并不明智。倒不是说你没有这个冲动。突然，你感到一阵湿润的，`);
		if (S.Concubine.lips > 70) {
			r.push(`massive`);
		} else if (S.Concubine.lips > 40) {
			r.push(`pillowlike`);
		} else {
			r.push(`girlish`);
		}
		r.push(`一双嘴唇沿着你的耳朵啃咬，还有`);
		if (S.Concubine.muscles > 95) {
			r.push(`powerful`);
		} else if (S.Concubine.muscles > 30) {
			r.push(`strong`);
		} else {
			r.push(`feminine`);
		}
		r.push(`一只手搭在你的肩膀上。它的主人`);
		if (canTalk(S.Concubine)) {
			r.push(
				`whispers`,
				Spoken(S.Concubine, `“这事可以等，${Master}。”`)
			);
		} else {
			r.push(`递给你一张手写便条："？？可以等，${getWrittenTitle(S.Concubine)}？？"`);
		}

		r.push(
			`你转过头看到你的妾室`,
			App.UI.DOM.combineNodes(App.UI.DOM.slaveDescriptionDialog(S.Concubine), "'s ")
		);

		if (S.Concubine.butt > 5) {
			r.push(`massive, nude ass`);
		} else if (S.Concubine.butt > 2) {
			r.push(`big naked butt`);
		} else {
			r.push(`nice, nude rear`);
		}
		r.push(`消失在您的套房中。`);
		if (S.Concubine.boobs > 2000) {
			r.push(`当${he}向你这边走开时，你可以清楚地看到${his}那巨大的乳房两侧，从${his}的躯干两侧突出出来。`);
		}
		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`It cannot wait`, cannot));
		choices.push(new App.Events.Result(`可以等与妃子云雨之后再处理`, can));
		if (S.Concubine.anus > 0) {
			choices.push(new App.Events.Result(`可以等到和妾室粗暴地做爱之后再说`, rough));
		}

		App.Events.addResponses(node, choices);

		function cannot() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你的职责不会等你。你继续忙活，写下一封坚定而公正的信函，<span class="reputation inc">让那些恶棍认清自己的位置</span>，又不至于引起不快。等你走进套房时，${S.Concubine.slaveName}已经睡着了，但${he}在你进门时醒来，睡眼惺忪地掀开床单让你爬进去。等你躺好后，${he}`);
			if (V.PC.boobs >= 300) {
				if (S.Concubine.boobs > 2000) {
					r.push(`紧贴着你，其中一侧${his}的乳房几乎抵着你的乳房，因为${he}的胸部太大，无法在你的手臂下${his}。`);
				} else if (S.Concubine.boobs > 1000) {
					r.push(`柔软地钻进你的手臂下， ${his} 的乳房沉重地压在你自己的胸部上。`);
				} else if (S.Concubine.boobs > 300) {
					r.push(`依偎在你臂弯下，${his}的胸部轻轻碰撞着你的。`);
				} else {
					r.push(` fits ${himself} 在你的臂下，你的乳房紧挨着 ${his} 平坦的胸部。`);
				}
			} else {
				if (S.Concubine.boobs > 2000) {
					r.push(`紧贴着你，其中一只${his}的乳房半压在你的胸口，因为${he}的${his}硕大乳房无法在你的手臂下完全容纳。`);
				} else if (S.Concubine.boobs > 1000) {
					r.push(`柔软地钻进你的手臂下， ${his} 的乳房沉重地压在你的胸部上。`);
				} else if (S.Concubine.boobs > 300) {
					r.push(`蜷缩在你的手臂下，${his} 的乳房紧贴着你的胸部。`);
				} else {
					r.push(`${himself}贴在你的臂弯下，${his}平坦的胸部让${him}完美地贴${himself}到你的躯干上。`);
				}
			}
			repX(500, "event", S.Concubine);
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function can() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`当你走进套房时，昏暗的灯光映出${S.Concubine.slaveName}正等着，${his}美丽的身体横陈在床上。当${he}`);
			if (canSee(S.Concubine)) {
				r.push(`sees`);
			} else {
				r.push(`figures out`);
			}
			r.push(`你此刻有兴致的那种做爱方式，${he}`);
			if (hasAnyArms(S.Concubine)) {
				r.push(`分开${his} ${hasBothArms(S.Concubine) ? "arms" : "arm"}`);
			} else {
				r.push(`presents ${himself}`);
			}
			r.push(`对你温柔地微笑。${He}深情地吻你，`);
			if (!canTalk(S.Concubine) && hasAnyArms(S.Concubine)) {
				r.push(`${hers}握住你的手，用一根手指在你掌心画了一颗心。`);
			} else if (canTalk(S.Concubine)) {
				r.push(
					`${say}ing,`,
					Spoken(S.Concubine, `"${capFirstChar(Master)}，我爱你。"`)
				);
			} else {
				r.push(`向你投来撩人的目光`);
			}
			if (V.PC.vagina !== -1) {
				r.push(`${He} 侧躺在 ${his} 身旁`);
				if (hasBothLegs(S.Concubine)) {
					r.push(`并为你抬起一条腿，好让你跨坐在另一条腿上，`);
				} else if (!hasAnyLegs(S.Concubine)) {
					r.push(`wiggles ${his} hips,`);
				} else {
					r.push(`示意你跨坐到 ${his} 的腿上，`);
				}
				r.push(`滑动靠近，将你的阴蒂贴在 ${his} 顺从的胯部。你摩擦着 ${him}；刺激如此强烈，以至于 ${he} 在床单上扭动，喘息着并发出呜咽声。`);
				if (V.PC.dick !== 0) {
					r.push(`你硬挺的阴茎难得闲置，在你们温暖的身体之间美妙地滑动。`);
				}
			} else {
				if (S.Concubine.vagina > 0) {
					r.push(`${His} 阴户温暖而十分湿润，使得插入变得容易; ${he} gasps and arches ${his} back, clasping you between ${his} legs${(canSee(S.Concubine)) ? ` as ${his} ${App.Desc.eyesColor(S.Concubine)} look deep into yours` : ``}.`); // TODO: clean legs
					seX(S.Concubine, "vaginal", V.PC, "penetrative");
				} else if (S.Concubine.anus > 0) {
					r.push(`${His}的臀部放松而 welcoming，而 ${he}则将 ${his}的双腿向后托起，接受 missionary anal loving${(canSee(S.Concubine)) ? ` as ${his} ${App.Desc.eyesColor(S.Concubine)} look deep into yours` : ``}.`);
					seX(S.Concubine, "anal", V.PC, "penetrative");
				} else {
					r.push(`${He}并拢${his}的大腿进行摩擦，这样${he}就能在不失去${his}童贞的情况下爱你。`);
				}
			}
			r.push(`你们彼此非常了解，并维持着一段长时间的温柔交流。当${he}感觉到你即将高潮时，${he}让${himself}与你一同达到高潮，紧紧抓住`);
			if (V.PC.dick === 0) {
				r.push(`你的臀部在${his}手中。`);
			} else {
				r.push(`you in ${his} arms.`);
			}
			r.push(`${He}迅速用${his}的嘴把你清理干净，然后走向淋浴间。当${he}出来时，你已经回去工作了，但${he}走出来，<span class="devotion inc">又亲了你一下。</span>`);
			S.Concubine.devotion += 10;
			seX(S.Concubine, "oral", V.PC, "penetrative");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function rough() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`当你进入套房时，昏暗的灯光映出${S.Concubine.slaveName}正等着你，${his}美丽的身躯横陈在床上。当${he}看到`);
			if (V.PC.dick === 0) {
				r.push(`你戴着的那根大号穿戴式假阳具，`);
			} else {
				r.push(`你此刻想要的那种性爱，`);
			}
			r.push(`${he}翻过身，把${his}的脸按进床单里。${He}`);
			if (hasAnyLegs(S.Concubine)) {
				r.push(`把${his} ${hasBothLegs(S.Concubine) ? "knees" : "knee"}拉到${himself}下面，然后`);
			}
			if (hasAnyArms(S.Concubine)) {
				r.push(`向后伸手拉`);
			} else {
				r.push(`presents`);
			}
			r.push(`${his}`);
			if (S.Concubine.butt > 5) {
				r.push(`huge`);
			} else if (S.Concubine.butt > 2) {
				r.push(`sizable`);
			} else {
				r.push(`pretty`);
			}
			r.push(`臀部掰开，放松后再夹紧${his}`);
			if (S.Concubine.anus > 2) {
				r.push(`gaping`);
			} else if (S.Concubine.anus > 1) {
				r.push(`big`);
			} else {
				r.push(`tight`);
			}
			r.push(`肛门诱人地。${He} 开始`);
			if (canTalk(S.Concubine)) {
				r.push(
					`to beg`,
					Spoken(S.Concubine, `"请从后面操我，${Master.charAt(0)}——`),
					`into the sheets,`);
			} else {
				r.push(`挑逗地用手指指向${his}的后门，`);
			}
			r.push(`但你打断了${him}，把${him}向前一推，让${he}整个人脸朝下趴在床上。${He}知道你喜欢怎样，开始扭动、挣扎、呜咽，而你粗暴地鸡奸${him}，`);
			if (V.PC.dick === 0) {
				r.push(`the strap-on`);
			} else {
				r.push(`your cock`);
			}
			r.push(`尽管角度不舒服，仍直直地撞进${his}的屁股，`);
			if (S.Concubine.butt > 5) {
				r.push(`which ${his}巨大屁股让${him}更容易通过限制你能够深入fuck ${him}的程度而无需${his}臀部张开。`);
			} else if (S.Concubine.butt > 2) {
				r.push(`由于 ${his} 的大屁股，让 ${him} 更容易进行性交，因为它限制了你插入 ${him} 的深度。`);
			} else {
				r.push(`这使得 ${his} 谦虚的屁股对 ${him} 来说更难，因为它让你能深入到 ${his} 的肛门内部。`);
			}
			r.push(`${He}继续与你扭打，有时甚至能挣脱`);
			if (V.PC.dick === 0) {
				r.push(`the strap-on,`);
			} else {
				r.push(`your dick,`);
			}
			r.push(`allowing you the`);
			if (V.PC.dick === 0) {
				r.push(`cruel delight`);
			} else {
				r.push(`delicious sensation`);
			}
			r.push(`每次都得把它推回${his}的屁股里。尽管假装如此，${his}的享受是显而易见的；`);
			if (S.Concubine.chastityPenis === 1) {
				r.push(`尽管${his}的阴茎被锁在贞操笼里，但${he}仍然热情地摩擦着你，仿佛它根本不存在一样。`);
			} else if (S.Concubine.dick > 0 && S.Concubine.hormoneBalance >= 100) {
				r.push(`尽管${his}充满激素的身体再也无法让${his}的阴茎硬起来，${he}的前液却漏得满床都是。`);
			} else if (S.Concubine.dick > 0 && S.Concubine.balls > 0 && S.Concubine.ballType === "sterile") {
				r.push(`尽管${his}无用的睾丸再也使不上劲让${his}的阴茎硬起来，${he}却把前液漏得满床都是。`);
			} else if (S.Concubine.dick > 0 && S.Concubine.balls === 0) {
				r.push(`尽管${his}被阉割的身体再也无法让${his}的阴茎硬起来，${he}的前液却流得满床都是。`);
			} else if (canAchieveErection(S.Concubine)) {
				r.push(`${he} 无法阻止 ${himself} 用 ${his} 岩硬的阴茎在床单上摩擦 ${him}。`);
			} else if (S.Concubine.dick > 7) {
				r.push(`虽然 ${his} 的巨大阴茎已经大到无法想象还能勃起，但 ${he} 却在床上流着预射液。`);
			} else if (S.Concubine.dick > 0) {
				r.push(`虽然${he}硬不起来，但${he}的前列腺液已经漏得满床都是。`);
			} else if (S.Concubine.clit > 1) {
				r.push(`${he} 无法阻止 ${himself} 用 ${his} 高耸的阴蒂在下面的床单上摩擦。${him}`);
			} else {
				r.push(`${his} 的阴道非常湿润，以至于 ${he} 在 ${him} 身下留出了一个湿漉漉的痕迹。`);
			}
			r.push(`${He} 终于达到高潮，当你继续猛烈地撞击 ${him} 一会儿后，她因过度刺激而哭泣着。`);
			if (V.PC.dick === 0) {
				r.push(`找到你自己的高潮。`);
			} else {
				r.push(`一绳接一绳地将精液射入 ${him}`);
			}
			r.push(`${He}迅速用${his}的嘴把你清理干净，然后走向淋浴间。当${he}出来时，你已经回去工作了，但${he}走出来，<span class="hotpink">亲了你一下。</span>`);
			S.Concubine.devotion += 10;
			seX(S.Concubine, "oral", V.PC, "penetrative");
			seX(S.Concubine, "anal", V.PC, "penetrative", 1);

			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
