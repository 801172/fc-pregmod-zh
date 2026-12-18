App.Events.RESSImplantInspection = class RESSImplantInspection extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				s => s.assignment !== Job.QUARTER,
				s => s.boobs > 800,
				s => s.boobsImplant / s.boobs >= 0.60,
				s => s.devotion > 20,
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

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		const r = new SpacedTextAccumulator(node);
		r.push(App.UI.DOM.slaveDescriptionDialog(eventSlave));
		r.push(`赤裸着在你面前接受例行检查时，才让其成为关注的中心。你特别仔细地检查${his}的植入物；即使是最小心的远程手术，也有可能留下难看的疤痕、妊娠纹等。${His}的乳房`);
		if (eventSlave.boobs < 1200) {
			r.push(`large,`);
		} else {
			r.push(`massive,`);
		}
		r.push(`但${his}植入物让它们尽管尺寸不小，仍显得挺翘圆润。若是完全天然的，这是不可能的事。站在你面前，${his}的乳房从${his}胸前傲然挺出，毫不下垂。当你用双手检查${him}时，${he}`);
		if (eventSlave.voice === 0) {
			r.push(`呼吸稍微急促了些，看起来 ${he} 想说些什么——要是 ${he} 不是哑巴的话。`);
		} else if (eventSlave.accent > 3) {
			r.push(`呼吸稍微急促了些，看起来 ${he} 想说些什么——如果 ${he} 知道该怎么说的话。`);
		} else if (eventSlave.accent > 2) {
			r.push(`呼吸稍微急促了一些，并用你听不懂的语言 ${say} 着什么。`);
		} else if (!canTalk(eventSlave)) {
			r.push(`呼吸略微加重，并示意感觉很舒服。`);
		} else {
			if (eventSlave.lips > 70) {
				r.push(`从${his}巨大的双唇间低语，`);
			} else if (eventSlave.piercing.lips.weight+eventSlave.piercing.tongue.weight > 2) {
				r.push(`透过${his}穿孔低声呢喃，`);
			} else {
				r.push(`murmurs,`);
			}
			r.push(Spoken(eventSlave, `"那感觉真舒服，${Master}。"`));
		}

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`给${him}做一次舒服的按摩`, massage),
			(canDoAnal(eventSlave) || canDoVaginal(eventSlave))
				? new App.Events.Result(`看看她们有没有弹性`, bounce, ((eventSlave.anus === 0 && canDoAnal(eventSlave)) || (eventSlave.vagina === 0 && canDoVaginal(eventSlave))) ? `此选项将夺走${his}的童贞` : null)
				: new App.Events.Result(),
			(canDoAnal(eventSlave) || canDoVaginal(eventSlave))
				? new App.Events.Result(`在公共场合展示${him}`, show, virginityWarning())
				: new App.Events.Result(),
		]);

		function virginityWarning() {
			if (canDoVaginal(eventSlave) && (eventSlave.vagina === 0)) {
				return `此选项将夺走${his}的童贞`;
			} else if (!canDoVaginal(eventSlave) && canDoAnal(eventSlave) && (eventSlave.anus === 0)) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}

		function massage() {
			const r = new SpacedTextAccumulator();
			r.push(`你坐在办公桌旁的沙发上，拍了拍大腿。${He}微笑着走过来，低下${himself}`);
			if (V.PC.dick === 0) {
				r.push(`into your lap`);
			} else {
				r.push(`onto your member`);
				if (V.PC.vagina !== -1) {
					r.push(`并滑动一只手下去查看你的阴道`);
				}
			}
			r.push(`毫不犹豫。你帮${him}舒服地躺好，而不是`);
			if (V.PC.dick === 0) {
				r.push(`grinding`);
			} else {
				r.push(`thrusting`);
			}
			r.push(`或者叫 ${him} 骑上来，你只是坐在那里，让 ${him} 坐在你腿上，轻轻按摩 ${his}`);
			if (eventSlave.boobs < 900) {
				r.push(`big`);
			} else {
				r.push(`huge`);
			}
			r.push(`乳房。尽管工艺精湛，植入物容易让乳房酸痛，所以${he}很快在你对其的百般抚爱中如释重负地呻吟起来。你最终几乎只靠对${his}乳头的轻柔刺激，就让${him}达到了高潮，尽管${his}的植入物让它们比平时更不敏感。<span class="trust inc">${He}对你更加信任了。</span>`);
			eventSlave.trust += 4;
			r.toParagraph();
			return r.container();
		}

		function bounce() {
			const r = new SpacedTextAccumulator();
			r.push(`你让${him}跪在光滑的地板上。${He}知道这意味着后入式，于是${he}顺从地`);
			if (eventSlave.belly >= 300000) {
				r.push(`${his}挪到${belly}的腹部上，`);
			}
			r.push(`弓起${his}的背部，抬起${his}的臀部，向你提供${himself}。你`);
			if (V.PC.dick === 0) {
				r.push(`don a strap-on and`);
			}
			r.push(`enter`);
			if (canDoVaginal(eventSlave)) {
				r.push(`${his} pussy`);
			} else {
				r.push(`${his} ass`);
			}
			r.push(`毫无预兆地抓住${his}的腰胯。${He}稳住${himself}，知道接下来会发生什么，但很快${he}发现了${his}隆胸乳房的一个新缺点：即使你狠狠撞击${him}并揉捏${his}的胸部，${his}的乳房尽管受到粗暴对待，却几乎纹丝不动。${His}那不肯屈服的乳房反而激励你更用力地操${him}，试图从${his}丰满的胸部榨出哪怕一丝晃动。`);
			if (eventSlave.dick > 0 && !(eventSlave.chastityPenis)) {
				if (canAchieveErection(eventSlave)) {
					r.push(`${His} 的阴茎也没有帮助，半硬着来回摆动，因为 ${he} 在痛苦和兴奋之间摇摆不定。`);
				} else if (eventSlave.dick > 20) {
					r.push(`${His}的阴茎也没有帮助，随着${he}在疼痛和兴奋之间摇摆，它在地板上四处晃动`);
				} else {
					r.push(`${His}的阴茎也没有帮助，软弱无力地摆动着，而${he}在痛苦和兴奋之间摇摆不定。`);
				}
			} else if (eventSlave.clit > 2) {
				r.push(`${His}巨大的阴蒂也没有帮助，随着${he}在疼痛和兴奋之间摇摆，它半硬地晃动`);
			}
			if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
				r.push(`即使切换到${his}肛门，也难以减缓你的冲刺，因此${his}乳房依旧冷漠地躺在${his}胸膛上，而她们的主人则被肛交得失去知觉。`);
			}
			r.push(`你以一次特别用力的挺进收尾`);
			if (V.PC.dick === 0) {
				r.push(`以及随着高潮颤抖，`);
			} else {
				r.push(`将你的精液深深射入${him}体内，`);
			}
			r.push(`猛冲向前，力量足以将${him}撞倒在地。当你起身时，${his}那狼狈的身影颇为惹眼，那对${his}完美圆润的乳房`);
			if (eventSlave.belly >= 300000) {
				r.push(`整齐地层层堆叠`);
			} else {
				r.push(`让${his}的身体悬离地面`);
			}
			r.push(`并且${his}被狠狠操过的屁股淫荡地放松了。<span class="devotion inc">${He}变得更加顺从。</span>`);
			eventSlave.devotion += 4;
			r.push(VCheck.Both(eventSlave, 1));
			r.toParagraph();
			return r.container();
		}

		function show() {
			const r = new SpacedTextAccumulator();
			r.push(`你带 ${him} 到甲板上，仍然赤裸着， ${his} 那些令人印象深刻的隆起乳房因其完美的圆润和挺拔吸引了无数目光。`);
			if (eventSlave.sexualFlaw === "attention whore") {
				r.push(`这个荡妇喜欢成为关注的中心，并希望在${his}的胸部上拥有更加引人注目的乳房。`);
			} else if (eventSlave.fetishKnown === 1 && eventSlave.fetishStrength > 60 && eventSlave.fetish === "humiliation") {
				r.push(`这个荡妇喜欢被羞辱，而${he}的乳头在${his}的羞辱下变得通红`);
				if (eventSlave.nipples !== "fuckable") {
					r.push(`stiffen`);
				} else {
					r.push(`swell shut`);
				}
				r.push(`尽管 ${his} 植入物使他们失去了一些敏感度，但他们仍然感到兴奋。`);
			} else if (eventSlave.energy > 95) {
				r.push(`这个 nympho 女奴喜欢被展示，而${he}毫不羞耻地炫耀着${his}植入的乳房。`);
			} else if (eventSlave.counter.anal > 100 && eventSlave.counter.oral > 100) {
				r.push(`${He}是个如此老练的性奴，${he}对众人的目光泰然处之。`);
			} else {
				r.push(`${He}脸微微泛红，但还是抬起${his}的下巴，顺从地跟着你。`);
			}
			r.push(`当你找到合适的位置时，你抓住${his}`);
			if (eventSlave.weight > 30) {
				r.push(`fat ass`);
			} else if (eventSlave.weight > 10) {
				r.push(`plush hips`);
			} else if (eventSlave.weight >= -10) {
				r.push(`trim hips`);
			} else if (eventSlave.butt > 2) {
				r.push(`big butt`);
			} else {
				r.push(`skinny ass`);
			}
			r.push(`and`);
			if (eventSlave.height >= 185) {
				r.push(`把${his}高挑的身体拉近`);
			} else if (eventSlave.height >= 160) {
				r.push(`把${him}拉得踮起脚尖`);
			} else {
				r.push(`把 ${his} 娇小的身躯推上栏杆`);
			}
			r.push(`用于站立式性行为。${He}的阴茎${his}臀部并接受你的`);
			if (V.PC.dick === 0) {
				r.push(`strap-on`);
			} else {
				r.push(`cock`);
			}
			r.push(`顺从地，抽插几下后，你伸手向下，抓住 ${him} 两侧膝后，然后`);
			if (V.PC.belly >= 5000 && eventSlave.belly >= 100000) {
				r.push(`因怀孕和……之间的过重负担而瘫倒在附近的一丛上 ${his} ${belly} stomach. Appreciating the bench's sacrifice, you return to fucking ${him}.`);
				if (eventSlave.bellyPreg >= 600000) {
					r.push(`在插入${him}的同时，感受到你们之间如此剧烈的动静，真是难以想象的淫靡。${His}的孩子们因母亲的兴奋而扭动，使${his}膨胀的身体以你无法想象的方式摩擦着你。`);
				}
			} else if (eventSlave.belly >= 100000) {
				r.push(`pull ${him} as close as you can with ${his} ${belly} belly between you. Struggling to support the immense weight, you back ${him} 靠在栏杆上，以便能继续操 ${him} while holding ${him}.`);
				if (eventSlave.bellyPreg >= 600000) {
					r.push(`在插入${him}的同时，感受到你们之间如此剧烈的动静，真是难以想象的淫靡。${His}的孩子们因母亲的兴奋而扭动，使${his}膨胀的身体以你无法想象的方式摩擦着你。`);
				}
			} else {
				r.push(`抬起${his}的双腿，使${he}被压在你的`);
				if (V.PC.belly >= 1500) {
					r.push(`pregnancy,`);
				} else if (V.PC.boobs < 300) {
					r.push(`chest,`);
				} else {
					r.push(`boobs,`);
				}
				r.push(`无助地什么也做不了，只能让你抱着 ${him} in midair and fuck ${him}.`);
			}
			if (canDoVaginal(eventSlave)) {
				if (eventSlave.vagina > 1) {
					r.push(`${His} 的屁股能承受猛烈的撞击，所以你把它交给 ${him}。`);
				} else {
					r.push(`${His} 贫穷的紧绷小阴唇几乎无法承受你施加的猛烈撞击。`);
				}
				r.push(VCheck.Vaginal(eventSlave, 1));
			} else {
				if (eventSlave.anus > 1) {
					r.push(`${His} 松弛的肛门经得起猛烈抽插，于是你把它给了 ${him}。`);
				} else {
					r.push(`${His} 可怜又紧致的屁眼几乎承受不住你施加的猛撞。`);
				}
				r.push(VCheck.Anal(eventSlave, 1));
			}
			r.push(`${He}彻底失去镇定，随着${his}隆起的胸部巨大重量压得${him}下沉，${him}气喘吁吁，几乎瘫倒在你身上。尽管如此，或者也许部分正因如此，${he}开始高潮，`);
			if (eventSlave.chastityPenis === 1) {
				r.push(`被 ${his} 的贞洁笼夹住半硬状态的不适感，让 ${him} 在精液从尖端的孔中涌出时扭动不已。`);
			} else if (canAchieveErection(eventSlave)) {
				if (eventSlave.dick > 4) {
					r.push(`${his} 只怪物般的阴茎每次插入 ${him} 时都喷出一股精液。`);
				} else if (eventSlave.dick > 3) {
					r.push(`${his} 巨大的阴茎每次插入 ${him} 时都喷出一股精液。`);
				} else if (eventSlave.dick > 1) {
					r.push(`${his}的阴茎每次插入${him}时都会喷出一股精液。`);
				} else {
					r.push(`${his} 小鸡鸡射精进入 ${him}，每次冲刺都喷出精液。`);
				}
			} else if (eventSlave.dick > 9) {
				r.push(`${his}巨大的、柔软的阴茎随着你的动作扭动，不断喷出精液。`);
			} else if (eventSlave.dick > 0) {
				r.push(`${his} 软绵绵的阴茎四处滑动，射出的精液洒得到处都是。`);
			} else if (eventSlave.belly >= 1500) {
				r.push(`${his}`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnant`);
				}
				r.push(`腹部加剧了${his}近乎完全的不适。`);
			} else if (eventSlave.weight > 95) {
				r.push(`${his} 柔软的身体随着 ${he} 的高潮摇晃。`);
			} else if (eventSlave.muscles > 5) {
				r.push(`${his}的腹肌在${he}高潮时美味地抽搐着。`);
			} else if (canDoVaginal(eventSlave)) {
				r.push(`${his} pussy tightening.`);
			} else {
				r.push(`${his} 贫穷的肛门环紧缩。`);
			}
			r.push(`在这场喧闹的表演中，围在你四周的人群<span class="reputation inc">颇为赞叹。</span>`);
			repX(1250, "event", eventSlave);
			r.push(VCheck.Both(eventSlave, 1));
			r.toParagraph();
			return r.container();
		}
	}
};
