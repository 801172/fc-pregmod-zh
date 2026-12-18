App.Events.petsNurseMolestation = class petsNurseMolestation extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => !!S.Nurse,
			() => (S.Nurse.energy > 95 || (S.Nurse.fetishStrength > 60 && (S.Nurse.fetish === "sadist" || S.Nurse.fetish === "dom")))
		];
	}

	actorPrerequisites() {
		return [[
			s => s.anus !== 0,
			s => s.assignment === Job.CLINIC
		]];
	}

	execute(node) {
		const subSlave = getSlave(this.actors[0]);
		let r = [];
		const {
			He, His,
			he, his, him, himself
		} = getPronouns(S.Nurse);
		const {
			He2,
			he2, his2, him2,
		} = getPronouns(subSlave).appendSuffix("2");
		const {title: Master} = getEnunciation(S.Nurse);

		App.Events.drawEventArt(node, [S.Nurse, subSlave], [null, "no clothing"]);

		r.push(
			`深夜，你决定走过诊所，亲自查看病人。你一进入这片夜间为助眠而保持昏暗的空间，就听到一声轻轻的呻吟和清晰的皮肉相碰声。你朝那个区域走去，注意到声音来自`,
			App.UI.DOM.slaveDescriptionDialog(subSlave),
			`被列为休息中。悄然出现时，你看到`,
			App.UI.DOM.slaveDescriptionDialog(S.Nurse),
			`在${his}病人的`
		);
		if (hasBothLegs(subSlave)) {
			r.push(`legs,`);
		} else {
			r.push(`hips,`);
		}
		r.push(`它们被每张病床附带的脚蹬大大撑开，以便检查奴隶的孔洞。`);
		App.Events.addParagraph(node, r);

		r = [];
		if (canPenetrate(S.Nurse)) {
			r.push(`${He} 正在兴奋地用力撞击，双手粗暴地玩弄 ${his} 病人的裸露乳房。`);
			seX(S.Nurse, "penetrative", subSlave, "mammary");
		} else {
			r.push(`${He} 正用一只手 fingerfuck ${his} 的病人，另一只手则疯狂地自慰。`);
			seX(S.Nurse, "penetrative", subSlave, "anal");
		}
		r.push(`在纵情的呻吟中，${he}显然没有意识到${he}正被人看着。${subSlave.slaveName}反常地安静。你默默查询了诊所的系统，得知${he2}正处于治疗性镇静状态。这里使用的先进疗法通常能在奴隶被轻度镇静以便让其发挥作用时更快地改善奴隶的健康。${S.Nurse.slaveName}显然决定利用几乎失去意识的${subSlave.slaveName}来满足${his}自己的欲望。`);
		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`因猥亵病人惩罚${him}`, punish));

		if (canDoVaginal(S.Nurse) || canDoAnal(S.Nurse)) {
			choices.push(new App.Events.Result(`因猥亵病人而强奸${him}`, rape));
			choices.push(new App.Events.Result(`与${him}做爱，同时让${he}猥亵病人`, sex));
		}

		App.Events.addResponses(node, choices);

		function punish() {
			S.Nurse.devotion += 4;
			if (canDoVaginal(S.Nurse)) {
				seX(S.Nurse, "vaginal", V.PC, "penetrative");
			} else if (canDoAnal(S.Nurse)) {
				seX(S.Nurse, "anal", V.PC, "penetrative");
			}
			actX(S.Nurse, "oral", 20);
			getSlaves().forEach(function(s) {
				if (s.assignment === Job.CLINIC) {
					s.trust += 2;
				}
			});
			return `第二天早上，诊所的病人们醒来，看到一个一反常态、神情低落的 ${S.Nurse.slaveName} hurrying around, doing ${his} best to see to ${his} business quietly. ${He} 做那事时有些小心翼翼，仿佛 ${he} was fucked without mercy last night, and tries not to meet anyone's eyes. Their attention is immediately drawn, however, to a sign pinned to the chest of ${his} clothing. It reads, 'The Nurse was caught molesting patients last night. ${He} has been ordered to immediately perform oral sex on anyone who asks.' Every patient instantly demands oral sex, and by the time ${he}'s 已经让最后一个完事，第一个又提出了新的请求。 ${He}'s 到一天结束时已筋疲力尽; 而病人们则 <span class="trust inc">very pleased</span> 看到那个傲慢又爱动手动脚的护士失势。`;
		}

		function rape() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你猛推${S.Nurse.slaveName}，迫使${him}发出一声惊叫，${he}向前撞进${subSlave.slaveName}的`);
			if (subSlave.boobs > 2000) {
				r.push(`helpfully pillowlike bosom,`);
			} else if (subSlave.boobs > 500) {
				r.push(`healthy tits,`);
			} else {
				r.push(`chest,`);
			}
			r.push(`然后你将骨盆猛地向上顶向${him}，把${him}抵在${his}病人身上。${subSlave.slaveName}的眼皮颤动了一下，但尽管你的侵犯，${he2}并没有醒来`);
			if (canPenetrate(S.Nurse)) {
				r.push(`把${S.Nurse.slaveName}的阴茎尽可能往${his2}的肛门里顶。`);
			} else {
				r.push(`把${S.Nurse.slaveName}的双手夹在中间，并将${his}的手指更深地推进${subSlave.slaveName}的肛门。`);
			}
			r.push(`${S.Nurse.slaveName}试图稍微挪动一下，却被告知不容分说地推回了${he}原来的位置。${He}意识到${he}只能躺着不动，承受即将落到${him}身上的事，而${he}也尽${his}最大努力放松下来。`);
			App.Events.addParagraph(frag, r);
			r = [];
			if (V.PC.dick !== 0) {
				if (canDoVaginal(S.Nurse)) {
					if (S.Nurse.vagina > 2) {
						r.push(`${His} 宽松的骚穴毫不费力地承受着你粗暴的抽插。为了传达你的意思，${he} 必须感到不适，于是你故意把 ${him} 压得更低，并以别扭的角度操弄 ${him}。你凶狠的撞击开始逼得 ${him} 发出呻吟。`);
					} else if (S.Nurse.vagina > 1) {
						r.push(`${He} 倒吸一口气，因为你强行把鸡巴塞进 ${his} 的骚穴，完全没有顾及 ${his} 的舒适。这本来就是要传达一个信号，于是你传达了信号，毫不留情地操着 ${him}。${He} 在凶狠的撞击下开始呻吟。`);
					} else {
						r.push(`${He} 呜咽着，因为你强行把鸡巴塞进 ${his} 紧致的骚穴。这本来就是要传达一个信号，于是你传达了信号，把 ${him} 当成什么都能承受的老练妓女来对待。${He} 在凶狠的撞击下开始呻吟，${his} 可怜的小穴还不习惯这种蹂躏。`);
					}
					seX(S.Nurse, "vaginal", V.PC, "penetrative");
				} else {
					if (S.Nurse.anus > 2) {
						r.push(`${His} 膨胀的肛门轻松地承受着你的粗暴插入。为了传达你的信息，${he} 必须感到不适，因此你将几根手指连同你的阴茎一起插入其中。${He} 无助地扭动着，开始发出呻吟，因为你正在强奸 ${his} 的肛门。`);
					} else if (S.Nurse.anus > 1) {
						r.push(`${He}倒吸一口气，你还没等${him}放松或准备好，就强行把肉棒捅进${his}的屁股。这本来就是要传达一个信息，于是你传达了信息，毫不留情地操${him}的后庭。在粗暴的肛交猛干下，${He}开始呻吟。`);
					} else {
						r.push(`${He}呜咽着，你强行把肉棒捅进${his}紧致的屁股。这本来就是要传达一个信息，于是你传达了信息，把${him}当成能承受一切的资深肛交娼妇来对待。在粗暴的猛干下，${He}开始尖叫，${his}可怜的小屁眼不习惯这种虐待。`);
					}
					seX(S.Nurse, "anal", V.PC, "penetrative");
				}
			} else {
				if (canDoVaginal(S.Nurse)) {
					if (S.Nurse.vagina > 2) {
						r.push(`${he}倒吸一口气，你毫不顾及${He}的舒适，把三根手指捅进${him}的屄里。这本来就是要传达一个信息，于是你传达了信息，毫不留情地用手指操${his}。在粗暴的凌辱下，${his}开始呻吟。`);
					} else if (S.Nurse.vagina > 1) {
						r.push(`为了传达你的信息，${He}需要感到不适，于是你小心地把手指捏成鸟喙状，把拳头推进${his}体内。当你的指关节挤过${him}的阴唇时，${his}尖叫起来，随后在你拳操${He}淫荡的屄时开始呻吟。`);
					} else {
						r.push(`当你强行将两根手指插入${his}紧致的屄里时，${He}呜咽起来。这本该是传达一个讯息，于是你便传达了讯息，把${him}当作能承受粗暴指奸的老练娼妓来对待。${He}在粗暴的侵犯下开始呻吟，${his}可怜的小穴还不习惯这种虐待。`);
					}
					seX(S.Nurse, "vaginal", V.PC, "penetrative");
				} else {
					if (S.Nurse.anus > 2) {
						r.push(`为了传达你的讯息，${he}必须感到不适，于是你小心地把手指并成鸟喙状，将拳头推进${his}的屁眼。${He}在你的指节挤过${his}括约肌时尖叫起来，随后在你操弄${his}淫荡的肛门时开始呻吟。`);
					} else if (S.Nurse.anus > 1) {
						r.push(`${He} 惊呼一声，你毫无顾忌地将三根手指插入 ${his} 的屁股。这是要传递一个信息，所以你毫不留情地用手指狠狠地捅着 ${his} 的屁股。${He} 开始在严厉的肛门虐待下发出呻吟。`);
					} else {
						r.push(`当你强行将两根手指插入${his}紧致的屁眼时，${He}呜咽起来。这本该是传达一个讯息，于是你便传达了讯息，把${him}当作能承受粗暴肛门指奸的老练娼妓来对待。${He}在粗暴的侵犯下开始呻吟，${his}娇嫩的小屁眼还不习惯这种虐待。`);
					}
					seX(S.Nurse, "anal", V.PC, "penetrative");
				}
			}
			r.push(`${subSlave.slaveName}被遗忘在${him}身下，即便护士的身体在${him2}上来回磨蹭也毫无知觉。${S.Nurse.slaveName}真是个淫荡的骚货，${he}等到${he}习惯了你对${him}的所作所为后，就开始有点享受${himself}了，但随后你高潮了，把${him}丢到一边，让${him}看起来落寞而蓬乱。${He}知道${he}越界了，<span class="devotion inc">私下决心</span>以后要少动手动脚一点。`);
			S.Nurse.devotion += 4;
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function sex() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你通过抚摸 ${his} 向 ${S.Nurse.slaveName} 宣告自己的到来`);
			if (subSlave.butt > 7) {
				r.push(`absurd butt.`);
			} else if (subSlave.butt > 3) {
				r.push(`generous buttocks.`);
			} else {
				r.push(`cute behind.`);
			}
			r.push(`${He} 惊跳起来，发出一声短促的惊叫，随着你继续揉捏按摩 ${his} ${S.Nurse.skin} 的臀部，这声惊叫渐渐变成了充满性期待的呻吟。${He} 又开始抽送，但很小心，轻柔得 ${he} 不必停下来让你插入`);
			if (V.PC.dick !== 0) {
				r.push(`你的坚硬阴茎进入 ${his}`);
				if (canDoVaginal(S.Nurse)) {
					r.push(`hot cunt.`);
					seX(S.Nurse, "vaginal", V.PC, "penetrative");
				} else {
					r.push(`willing anus.`);
					seX(S.Nurse, "anal", V.PC, "penetrative");
				}
				if (V.PC.vagina !== -1) {
					r.push(`然后你抓住了${his}的一只手，把它拉到${him}下面。${He}明白了，开始用手指抚摸你的阴道，而你则在fuck ${him}。`);
				}
			} else {
				r.push(`两根手指伸入${his}`);
				if (canDoVaginal(S.Nurse)) {
					r.push(`hot cunt.`);
					seX(S.Nurse, "vaginal", V.PC, "penetrative");
				} else {
					r.push(`willing anus.`);
					seX(S.Nurse, "anal", V.PC, "penetrative");
				}
				r.push(`${his}的一只手此刻已腾出，绕到你们之间，转而取悦你。它的食指和无名指滑入你的褶皱间，落在湿润通道两侧，带来美妙的触感，中指则开始探入其中。`);
			}
			r.push(`你轻咬${his}的脖子，把${his}的上半身和脖子扳过来，足以让你在${his}喘息的嘴侧落下半个吻。`);
			App.Events.addParagraph(frag, r);
			r = [];
			App.Events.addParagraph(frag, [
				`This is far too much for ${S.Nurse.slaveName}, and ${he} shakes with orgasm. ${He} isn't getting off that easily; you fuck ${him} slowly, letting ${him} ride aftershocks until ${he} bottoms out and ${his} 情欲再度开始积聚。 ${He} 从未停止轻柔地抽送进那失去知觉的 ${subSlave.slaveName}, 她受药物影响如此之深，以至于只有 ${his2} 无意识的身体反应才能提供任何迹象表明 ${he2}'s getting fucked too.`
			]);
			r.push(`当你终于结束了对 ${S.Nurse.slaveName} 的处置并退开，让 ${him} 接着退回来时，${he} 带着 <span class="trust inc">挑逗的自信</span> 看着你，沙哑地说：“${Master}，这可真是变态般舒服。即使按这里的标准来说也是。”你没有用言语回答，而是在 ${he} 转身去清理 ${his} 病人的肛门时，抬手给了 ${him} 一巴掌，拍在 ${his} ${S.Nurse.skin} 的臀部上。${He} 又一次惊讶地吱声尖叫，惊得`);
			if (V.PC.dick !== 0) {
				r.push(`${his} well-fucked`);
				if (canDoVaginal(S.Nurse)) {
					r.push(`cunt`);
				} else {
					r.push(`backdoor`);
				}
				r.push(`释放一坨精液滑下${his}的腿，当${he}工作时。`);
			} else {
				r.push(`${he} 再次撞到 ${subSlave.slaveName} 的胸部上。`);
			}
			App.Events.addParagraph(frag, r);
			App.Events.addParagraph(frag, [
				`第二天早上，${subSlave.slaveName} 注意到 ${his2} 的屁股有点酸痛，而 ${he2} 想不起任何会这样的理由。${He2} 耸了耸肩。在 ${his2} 的生活中，这并不令人意外。`
			]);
			S.Nurse.trust += 4;
			return frag;
		}
	}
};
