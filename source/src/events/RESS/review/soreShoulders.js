App.Events.RESSSoreShoulders = class RESSSoreShoulders extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				s => canTalk(s, false),
				s => s.assignment !== Job.QUARTER,
				s => s.muscles > 5,
				s => s.devotion > 20,
				s => s.diet !== "slimming",
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself
		} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const arms = hasBothArms(eventSlave) ? `arms` : `arm`;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		const r = new SpacedTextAccumulator(node);
		r.push(
			App.UI.DOM.slaveDescriptionDialog(eventSlave),
			`来到你面前接受例行检查。那`,
		);
		if (eventSlave.muscles > 95) {
			r.push(`heavily muscled`);
		} else if (eventSlave.muscles > 30) {
			r.push(`ripped`);
		} else {
			r.push(`toned`);
		}
		r.push(`${SlaveTitle(eventSlave)} 看起来不错，但当 ${he} 将 ${his} ${arms} 举过 ${his} 头顶，在你的注视下转动 ${his} 赤裸的躯干时，${he} 微微蹙眉。`);
		if (canSee(eventSlave)) {
			r.push(`${His} ${App.Desc.eyesColor(eventSlave)} 向上瞥了一眼，想看看你是否注意到了，${he} 见你确实注意到了，${his} 的脸便微微沉了下来。你挑起一侧眉毛，顺从的奴隶解释道 ${himself}。`);
		} else if (canHear(eventSlave)) {
			r.push(`${His}竖起耳朵，想听出你是否注意到了。你清了清嗓子，吓了${him}一跳，并让${him}解释${himself}。`);
		} else {
			r.push(`${He}试图摆出坚忍的表情，但当你试探性地触碰${his}的一边肩膀时，${he}微微皱起脸，很快决定解释${himself}。`);
		}
		if (!canTalk(eventSlave)) {
			r.push(`${He} 用手势请求你的原谅，并解释说昨天是 ${him} 的手臂训练日，${he} 练得有点过猛了。${His} 的肩膀有些酸痛，但 ${he} 打手势表示 ${he} 没事。`);
		} else {
			r.push(
				Spoken(eventSlave, `"Sorry, ${Master},"`),
				`${he}抱歉地${say}。`,
				Spoken(eventSlave, `"我没事。昨天是我的手臂训练日，我练得有点太狠了。肩膀有点酸痛，但我还好。"`)
			);
		}

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`让${him}自己解决`, make, virginityWarning()),
			new App.Events.Result(`给 ${him} 按摩`, give),
		]);

		function virginityWarning() {
			if ((eventSlave.anus === 0 && canDoAnal(eventSlave)) || (eventSlave.vagina === 0 && canDoVaginal(eventSlave))) {
				return `此选项将夺走${his}的童贞`;
			}
		}

		function make() {
			const r = new SpacedTextAccumulator();
			r.push(`你告诉${him}准备好做倒立。${He}看上去有些困惑，但满怀期待，并急忙照做。`);
			if (eventSlave.boobs > 2000) {
				r.push(`${He}必须小心行事，因为${his}巨大的胸部会垂下来，几乎将可怜的奴隶窒息，一旦${he}被倒置。`);
			}
			if (eventSlave.belly >= 300000) {
				r.push(`${His} 的肚子胀得如此巨大，${he} 几乎需要你的帮助才能保持倒立。`);
			} else if (eventSlave.weight > 130) {
				r.push(`${His}的肚子太肥了，以至于${he}必须小心应对${he}倒立时其重量的大幅转移。`);
			}
			r.push(`你从办公桌后站起身，`);
			if (V.PC.dick === 0) {
				r.push(`don a strap-on,`);
			}
			r.push(`并站在${him}身后。你抓住${him}的脚踝，${he}局促地咯咯笑着，意识到在这个姿势下，${his}`);
			if (eventSlave.vagina > -1) {
				r.push(`身上的孔穴几乎已经展露得不能再公开了。`);
			} else {
				r.push(`屁眼几乎是以最公开的方式展示着。`);
			}
			r.push(`当你抓着 ${his} 双腿把 ${him} 抬起时，${He} 因酸痛而呻吟起来，你将 ${him} 向上拉起，直到 ${he} 完全倒立，${his} 的双膝夹在你两侧以稳住 ${him}。你小心翼翼地调整你的`);
			if (V.PC.dick === 0) {
				r.push(`phallus`);
			} else {
				r.push(`cock`);
			}
			r.push(`将其与${his}对齐`);
			if (eventSlave.vagina > -1) {
				r.push(`小穴。`);
			} else {
				r.push(`asspussy.`);
			}
			r.push(`意识到你的意图，${he} 弯曲 ${his} 的背部并翘起 ${his} 的臀部，`);
			if (eventSlave.belly >= 5000) {
				r.push(`将${his}已经鼓起的肚子进一步从${him}推出来，同时一直`);
			}
			r.push(`在${his}酸痛的肌肉伸展着支撑${him}、摆出必要的体操姿势以使${his}的洞角度恰到好处时，发出哼哼声并颤抖着。`);
			r.toParagraph();
			r.push(`在拉伸带来的痛苦与快感交织下，${him}已经过度刺激，当你进入${him}时，${he}发出一声带着抽泣的巨大喘息。你把双手移向${his}`);
			if (eventSlave.weight > 95) {
				r.push(`soft`);
			} else if (eventSlave.weight > 10) {
				r.push(`plush`);
			} else if (eventSlave.muscles > 30) {
				r.push(`well-muscled`);
			} else {
				r.push(`trim`);
			}
			r.push(`臀部，一次一侧，然后开始缓慢地将 ${his} 倒立的身躯向你拉近又推远，反复刺入 ${him}。${His} 的整个身体因快感和用力而颤抖，当 ${he} 高潮时，你必须扶住 ${him}，以免 ${him} 摔到地上`);
			if (eventSlave.belly >= 300000) {
				r.addToLast(`, 因${his}体重过重而颇为费力`);
			}
			r.addToLast(`. 你让 ${him} down onto the floor slowly`);
			if (eventSlave.vagina > -1) {
				r.addToLast(`, 但要告诉${him}，稍作休息后，${he}得重新起来，好让你处理${his}的肛门`);
			}
			r.addToLast(`。${He}呼吸急促，还在从一阵强烈的快感中平复下来，于是${he}只是<span class="devotion inc">向你飞吻。</span>`);
			eventSlave.devotion += 4;
			r.push(VCheck.Both(eventSlave, 1));
			r.toParagraph();
			return r.container();
		}

		function give() {
			const frag = document.createDocumentFragment();
			const r = new SpacedTextAccumulator(frag);
			r.push(`你翻过书桌，背靠着桌子正面盘腿坐下，`);
			if (canSee(eventSlave)) {
				r.push(`然后指向你面前的地板。`);
				if (eventSlave.attrXX > 65 && V.PC.boobs >= 300) {
					r.push(`(当你这么做时，${he}以一种近乎崇敬的目光注视着你的胸部随着动作的变化)`);
					if (V.PC.boobsImplant > 0) {
						r.addToLast(`, 尽管由于你的植入物，它们几乎不怎么动`);
					}
					r.addToLast(`.)`);
				} else if (eventSlave.attrXY > 65 && V.PC.boobs < 300) {
					r.push(`（当你这么做时，${he}带着近乎敬畏的神情欣赏着你肌肉的有力运转`);
					if (V.PC.balls >= 5) {
						r.addToLast(`。${He}当然也注意到了你那硕大睾丸的晃动`);
					}
					r.addToLast(`.)`);
				}
			} else if (canHear(eventSlave)) {
				r.push(`并在你面前大声地敲击地板。`);
			} else {
				r.push(`然后伸手轻轻把${him}拉向你。`);
			}
			r.push(`${He}急忙走过来，和你一起蹲到地上，顺从你手把手的引导，让${he}坐下，使${his}背对着你。你把双手放在${his}脖子两侧，熟练地沿着${his}脊柱向下抚摩，然后再向上探索${his}肩膀。${He}倒吸一口气，${he}意识到你打算给${him}按摩，<span class="trust inc">钦佩</span>又有些不安，你竟会为${him}做这种事。确实，奴隶主做这种事并不寻常，但这很容易被合理化为对自己财产的亲手维护。你一边这样告诉${him}，一边用手指更细致地按压${his}的肌肉，引得一阵颤抖。`);
			if (canTalk(eventSlave)) {
				r.addToLast(`.`);
			} else {
				r.push(
					`and a tiny`,
					Spoken(eventSlave, `"Yes, ${Master}."`)
				);
			}
			r.push(`${He}开始呼吸急促起来，你注意到`);
			if (eventSlave.belly >= 120000) {
				r.push(`${him}开始不适地挪动${his}的臀部。${His}${belly}的腹部挡住了${him}对面反光墙上${his}胯部的任何视线，但你能闻到隐藏胯部的圆球下开始渗出的前液。`);
			} else if (eventSlave.chastityPenis === 1) {
				r.push(`${him} 开始不安地摆动 ${his} 臀部，尽管当然你从对面的反射墙中看到 ${him} 的 ${his} 阴茎依旧如同被禁锢一般。`);
			} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
				r.push(`${him} 开始不安地摆动 ${his} 臀部，尽管当然你从对面的反射墙上看到 ${him} 的 ${his} 阴茎依然软绵绵的。`);
			} else if (eventSlave.dick > 0) {
				r.push(`${him} 开始不安地摆动 ${his} 的臀部。你在对面的镜墙上看到 ${him} 的 ${his} 阴茎几乎痛苦地坚硬起来。`);
			} else if (eventSlave.vagina === -1) {
				r.push(`${him}开始不适地扭动${his}的屁股。${He}一定真的很想要，当然，${he}知道${his}的屁股现在是${his}刺激的主要来源。`);
			} else {
				r.push(`女性兴奋的美妙香气开始弥漫在办公室，随着${he}开始不适地摆动${his}臀部。`);
			}
			eventSlave.trust += 2;

			r.toParagraph();
			App.Events.addResponses(frag, [
				new App.Events.Result(`告诉 ${him} ${he} 可以随意自慰`, masturbate),
				(eventSlave.anus > 0)
					? new App.Events.Result(`Fuck ${his} ass`, fuck)
					: new App.Events.Result(),
			]);

			return r.container();

			function masturbate() {
				const r = new SpacedTextAccumulator();
				r.push(`你向前倾身，直到嘴唇擦过${his}的一只耳朵，告诉${him}，如果${he}想要，${he}可以触碰${himself}。`);
				if (!canTalk(eventSlave)) {
					r.push(`${He}颤抖着抬起手，比划出<span class="trust inc">${his}感谢</span>的手势，而另一`);
				} else {
					r.push(`<span class="trust inc">“谢谢你</span> ${Master}！”${he}吱吱叫道，当一只手`);
				}
				r.push(`扑向${his}的胯部。${He}`);
				if (eventSlave.vagina === -1 && eventSlave.dick === 0) {
					r.push(`摩擦 ${his} 的会阴和肛门`);
				} else if (eventSlave.chastityVagina) {
					r.push(`rubs ${his} perineum`);
				} else if (eventSlave.vagina > -1) {
					r.push(`schlicks ${himself}`);
				} else if (eventSlave.chastityPenis === 1) {
					r.push(`摩擦 ${his} 的会阴和肛门`);
				} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
					r.push(`摩擦 ${his} 柔软的贱人阴蒂`);
				} else {
					r.push(`jacks off`);
				}
				r.push(`在你完成按摩时无耻地呻吟着，满足地呻吟，因为相互竞争的内啡肽来源充满了 ${him}。`);
				eventSlave.trust += 2;
				r.toParagraph();
				return r.container();
			}

			function fuck() {
				const r = new SpacedTextAccumulator();
				r.push(`你轻轻地把${his}的肩膀向前推。${He}呻吟起来，因为前倾拉伸了${his}的髋屈肌，随后当你把${his}的双腿向后拉出交叉的姿势时，${He}如释重负地深吸了一口气。完成拉伸的畅快感冲击着${him}，${he}彻底放松下来。这一姿势的改变让${him}有了${his}`);
				if (eventSlave.butt > 6) {
					r.push(`massive ass`);
				} else if (eventSlave.butt > 3) {
					r.push(`big butt`);
				} else {
					r.push(`rear`);
				}
				r.push(`正指向你，而 ${he} 知道接下来会发生什么。${His}`);
				if (eventSlave.anus > 2) {
					r.push(`松弛的屁眼完全放松，张开成一个分明在乞求被插入的洞。`);
				} else if (eventSlave.anus > 1) {
					r.push(`放松的肛门张开成一个轻微的裂口，积极地等待着被穿透。`);
				} else {
					r.push(`紧缩的肛门略微放松，${his}的玫瑰花蕾渴望被插入。`);
				}
				r.push(`你半起身跪在 ${him} 身后，`);
				if (V.PC.dick === 0) {
					r.push(`用手指滑入奴隶的屁股，并用那只手的脚后跟摩擦你的阴道`);
				} else {
					r.push(`用手引导你的阴茎进入奴隶的肛门`);
					if (V.PC.vagina !== -1) {
						r.addToLast(`, 同时也不忘稍微挑逗一下自己的阴唇`);
					}
				}
				r.addToLast(`. 当你的另一只手抓住${his}的一侧肩膀继续按摩时，${He}倒吸一口气。你很快发现，揉开${his}肌肉里的结会引发${his}全身的反射性反应，尤其是${his}的肛门括约肌。在你把${him}送入<span class="devotion inc">无意识的餍足</span>状态并让自己也高潮之后，你让${him}瘫倒在地板上，蜷缩在${his}汗湿的身体旁。`);
				eventSlave.devotion += 2;
				r.push(VCheck.Anal(eventSlave, 1));
				r.toParagraph();
				return r.container();
			}
		}
	}
};
