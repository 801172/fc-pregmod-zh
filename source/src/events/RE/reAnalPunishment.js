// cSpell:ignore NOOO, OUUUT, AAIIEEHH

App.Events.REAnalPunishment = class REAnalPunishment extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.HeadGirlID !== 0,
			() => V.HGSeverity >= 0
		];
	}

	actorPrerequisites() {
		return [[
			(s) => s.devotion <= 50,
			(s) => s.anus !== 0,
			(s) => s.fetish !== Fetish.MINDBROKEN,
			canDoAnal,
			canMove,
			hasAnyArms,
			canTalk,
			canHear,
			canSee
		]];
	}

	execute(node) {
		let r = [];
		const slave = getSlave(this.actors[0]);

		const {
			He, His,
			he, his, him, himself, girl, woman
		} = getPronouns(slave);
		const belly = bellyAdjective(slave);

		const {title: Master} = getEnunciation(slave);

		const {
			He2,
			he2, his2, him2, himself2
		} = getPronouns(S.HeadGirl).appendSuffix("2");

		App.Events.drawEventArt(node, [slave, S.HeadGirl], "no clothing");

		r.push(
			`当你在顶层公寓里巡视时，你听到 ${S.HeadGirl.slaveName} 在隔壁房间用 ${he2} 训斥不听话奴隶时的那种语气说话。当你出现在门口时，你还没来得及看清情况，就`,
			App.UI.DOM.combineNodes(
				contextualIntro(S.HeadGirl, slave, true),
				`，显然是那个恶徒，把${himself}扔到你的脚边。${He}痉挛般地紧紧抱住你的一条腿，泣不成声，而${he}仰头看着你，试图挤出一个解释。两次开口都没能说成后，${he}终于开始哀求。`
			),
			Spoken(slave, `"请, ${Master},"`),
			`${he} wails miserably.`,
			Spoken(slave, `"Please don't let ${him2} rape my butt."`)
		);

		App.Events.addParagraph(node, r);
		r = [];
		r.push(`你饶有兴味地瞥了 ${S.HeadGirl.slaveName} 一眼，${S.HeadGirl.slaveName} 也对你回以微笑，同时 ${he2} 解释着奴隶的小小罪过以及 ${his2} 打算鸡奸这名罪犯的意图。${He2} 毫不掩饰 ${his2} 语气中的期待，而当你的女主管以残酷的清晰宣称 ${his2} 的意图时，${slave.slaveName} 哭得更加厉害，并以全新的力气紧紧抓住你。`);
		if (slave.boobs > 4000) {
			r.push(`求告者的胸部如此巨大，以至于 ${his} 拥抱你的腿已经完全被丰盈起伏的胸部包围了。`);
		} else if (slave.boobs > 1000) {
			r.push(`恳求者胸部的重量非常显眼，当${his}环抱你的腿时，它将它们压在了上面。`);
		}
		r.push(`你低头看着${slave.slaveName}。${He}用湿润的大${App.Desc.eyesColor(slave)}回望着你，正尽${his}最大努力，用${his}目光恳求你，并且`);
		if (slave.belly < 10000) {
			r.push(`把${his}的臀部朝你的脚边挪近`);
		} else {
			r.push(`费力遮掩${his}的臀部`);
		}
		r.push(`下意识地试图保护它免受即将到来的肛交。${He} 是真的吓坏了；${his} 浑身都在颤抖。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`${S.HeadGirl.slaveName} 完全是在 ${his2} 的职责范围内行事，而 ${slave.slaveName} 如今已经两次行为不端，试图越过你的女总管直接向你申诉。${S.HeadGirl.slaveName} 已准备好执行判决：`);
		if (canPenetrate(S.HeadGirl) && (S.HeadGirl.dick > 2)) {
			r.push(`${his2} 的阴茎完全勃起，而 ${he2} 用一只手保持其坚硬。${He2} 用它的头撞击 ${his2} 的另一只手掌，`);
		} else if (S.HeadGirl.dick > 0) {
			r.push(`自从 ${his2} 的阴茎不是施加肛门疼痛的适当工具，${he2} 准备了一个大象般的 dildo。${He2} 将它拍打在 ${his2} 的手掌上，`);
		} else {
			r.push(`${He2}准备了一个大象般的 dildo，而${he2}将其拍打在${his2}的掌心上，`);
		}
		r.push(`迫使${slave.slaveName}发出惊恐的呻吟。`);

		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`Carry on`, carryOn));
		choices.push(new App.Events.Result(`Take part`, takePart));
		choices.push(new App.Events.Result(`Take pity`, takePity));
		App.Events.addResponses(node, choices);

		function carryOn() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你无视了 ${slave.slaveName}——这可不是件容易的事，毕竟那可怜的`);
			if (slave.physicalAge > 30) {
				r.push(`${woman}`);
			} else {
				r.push(`${girl}`);
			}
			r.push(`正紧紧抱着你的腿——并告诉${S.HeadGirl.slaveName}继续。你的女总管<span class="trust inc">有些自豪地挺起胸膛，</span>，命令哭泣的奴隶露出${his}肛门。这名${(slave.physicalAge > 30) ? woman : girl}没有反抗，但${he}也没有照做。${S.HeadGirl.slaveName}把拇指狠狠戳进${slave.slaveName}的侧腰，正好在${his}肾脏上方，疼得奴隶闷哼一声，气都喘不过来。${He}不由自主地弓起${his}的背，${his}对你的抓握松开了，${S.HeadGirl.slaveName}便把${him}从你身上拖开。${He2}又戳了${him}一下，让${his2}受害者彻底喘不上气，然后抓住${him}的脚踝，把奴隶在地板上拖行，颇具滑稽效果。奴隶在地板上留下一道泪痕，${he}消失在房间深处。你继续巡视时，听到一声拖长的嚎叫，随后是有节奏的尖叫声。`);
			seX(slave, "anal", S.HeadGirl, "penetrative", 1);
			S.HeadGirl.trust += 4;

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function takePart() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你向 ${him} 解释了 ${slave.slaveName} 的双重罪行，并让 ${S.HeadGirl.slaveName} 开始动手。你的女班长命令那个哭泣的奴隶露出 ${his} 肛门。${(slave.physicalAge > 30) ? woman : girl} 没有反抗，但 ${he} 也没有顺从。${S.HeadGirl.slaveName} 把拇指猛地戳进 ${slave.slaveName} 的侧腰，正好在 ${his} 肾脏上方，疼得那奴隶闷哼一声，一口气被顶了出来。${He} 不由自主地弓起 ${his} 背，${his} 抓在你身上的手松开了，于是 ${S.HeadGirl.slaveName} 把 ${him} 从你身上拖开，告诉 ${slave.slaveName} 如果 ${he} 配合并摆好姿势，就不会那么疼。${He} 没有照做，于是 ${S.HeadGirl.slaveName}`);
			if (slave.belly < 1500) {
				r.push(`把${him}平按在地上从后面操，`);
			} else {
				r.push(`痛苦地将${him}的${belly}中部顶向${his}。`);
			}
			r.push(`可怜${girl}大声啜泣着，同时${S.HeadGirl.slaveName}`);
			if (canPenetrate(S.HeadGirl) && (S.HeadGirl.dick > 2)) {
				r.push(`用 ${his2} 的阴茎在 ${his} 的肛门里来回抽动。`);
			} else {
				r.push(`将巨大的阴茎振动器猛插进${his}的屁股里。`);
			}
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`欣赏了一会儿这番景象后，你判定奴隶的括约肌已经足够松弛，便让${S.HeadGirl.slaveName}把这婊子翻过来。<span class="devotion inc">${He2}笑着照做，</span>坐${himself2}下来，抓住一颗乳头把不情愿的奴隶拽到${his2}腿上摆好位置，痛苦的奴隶只得被迫顺从。`);
			if (canPenetrate(S.HeadGirl) && (S.HeadGirl.dick > 2)) {
				r.push(`${S.HeadGirl.slaveName}重新插入${his2}的阴茎，`);
			} else {
				r.push(`${S.HeadGirl.slaveName} 将玩偶阴茎向下移动到 ${his2} 自己的裆部，模拟自然阴茎的位置，并用其根部刺激 ${himself2}。${He2} 将其重新插入，`);
			}
			r.push(`故意错过两次，以保持体验的不愉快，尽管 ${his2} 受害者的肛门已被充分地性交过。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`${slave.slaveName}如今面朝上，而不是让${his}的脸被压在地板上，第一次注意到`);
			if (V.PC.dick !== 0) {
				r.push(`你已掏出阴茎，硬挺着。`);
			} else {
				r.push(`你穿上了你惩罚尺寸的 strapon。`);
			}
			r.push(`${His}${App.Desc.eyesColor(slave)}<span class="trust dec">惊恐地瞪大了眼</span>，你跪下来，把它的头朝${his}狠狠一撞`);
			if (slave.vagina > -1) {
				r.push(`poor pussy,`);
			} else {
				r.push(`stretched taint,`);
			}
			r.push(
				`但 ${he} 直到你将它按在 ${his} 已经扩张的肛门括约肌顶部时，才意识到 ${he} 被彻底地搞了。`,
				Spoken(slave, `"Please no, ${Master}! It won't fit! 请 ${(slave.vagina > 0) ? "put it in my pussy" : "let me suck it"} instead,"`),
				`${he} begs desperately.`,
				Spoken(slave, `"我保、保证我会做个好`),
			);
			if (girl === "girl") {
				r.push(Spoken(slave, `giiAAIIEEHH,"`));
			} else if (girl === "boy") {
				r.push(Spoken(slave, `boAAIIEEHH,"`));
			} else if (girl === "toy") {
				r.push(Spoken(slave, `toAAIIEEHH,"`));
			} else {
				r.push(Spoken(slave, `slaAAIIEEHH,"`));
			}
			r.push(
				`${he}嚎叫起来。${He}喘着气，泪水顺着${his} ${slave.skin}的脸颊流下，然后继续说道：`,
				Spoken(slave, `"啊啊！操！给我弄出来！不——不要插进来——啊啊！啊啊！啊啊！"`)
			);

			seX(slave, "anal", S.HeadGirl, "penetrative");
			seX(slave, "anal", V.PC, "penetrative");
			S.HeadGirl.devotion += 4;
			slave.trust -= 5;

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function takePity() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你告诉${S.HeadGirl.slaveName}你决定慈悲一次，就这一次。${slave.slaveName}更用力地抱住你的腿，<span class="trust inc">抽泣着${his}道谢</span>，一遍又一遍，直到你伸手下去，拍了拍${his}的头，告诉${him}一切都会好起来，才让这歇斯底里的家伙平静下来`);
			if (slave.physicalAge > 30) {
				r.push(`${woman}.`);
			} else {
				r.push(`${girl}.`);
			}
			r.push(`${S.HeadGirl.slaveName}则结结巴巴地道了歉。${He2}匆匆去忙${his2}的事了，<span class="trust dec">满心困惑</span>，而且颇为不安。${He2}本以为${he2}有权鸡奸行为不端的奴隶，但现在${he2}已不再那么确定${his2}的权利与责任了。`);
			slave.trust += 4;
			S.HeadGirl.trust -= 15;

			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
