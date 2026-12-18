App.Events.RESSHugeNaturals = class RESSHugeNaturals extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				s => s.boobs >= 2000,
				s => s.assignment !== Job.QUARTER,
				s => s.boobsImplant === 0,
				s => s.nipples !== "tiny" && s.nipples !== "fuckable",
				s => s.devotion > 20,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let r = [];
		r.push(
			App.UI.DOM.slaveDescriptionDialog(eventSlave),
			`赤裸着来到你面前接受例行检查。你特别仔细地检查 ${his} 巨大的乳房，因为它们已经长得如此之大，必须检查是否有不美观的血管、妊娠纹等。你欣赏着 ${his} 那大而明显的乳头。由于 ${his} 的乳房如此巨大且完全没有植入物，它们相当沉重。当 ${he} 站立时，`
		);
		if (eventSlave.boobShape === "saggy" || eventSlave.boobShape === "downward-facing") {
			r.push(`${his} 的乳头朝外和向下。`);
		} else {
			r.push(`重力让它们向下低垂。`);
		}
		r.push(`当你用手检查 ${him} 时，${he}`);
		if (!canTalk(eventSlave)) {
			r.push(`呼吸稍微急促了些，看起来 ${he} 想说些什么——要是 ${he} 不是哑巴的话。`);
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

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`给${him}做一次舒服的按摩`, massage),
			(canDoAnal(eventSlave) || canDoVaginal(eventSlave) && eventSlave.belly < 100000)
				? new App.Events.Result(`使用${him}使其来回摆动`, swing, ((eventSlave.anus === 0 && canDoAnal(eventSlave)) || (eventSlave.vagina === 0 && canDoVaginal(eventSlave))) ? `此选项将夺走${his}的童贞` : null)
				: new App.Events.Result(),
			(canDoAnal(eventSlave) || canDoVaginal(eventSlave))
				? new App.Events.Result(`在公共场合展示${him}`, show, virginityWarning())
				: new App.Events.Result()
		]);

		function virginityWarning() {
			if (canDoVaginal(eventSlave) && eventSlave.vagina === 0) {
				return `此选项将夺走${his}的童贞`;
			} else if (!canDoVaginal(eventSlave) && canDoAnal(eventSlave) && eventSlave.anus === 0) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
			return null;
		}

		function massage() {
			r = [];
			r.push(`你坐在办公桌旁的沙发上，拍了拍大腿。${He}微笑着走过来，低下${himself}`);
			if (V.PC.belly >= 10000) {
				r.push(`在你旁边，依偎着你的怀孕腹部，滑动着手向下查看你的阴道，毫不犹豫。你帮助 ${him} 舒服地坐下，而不是要求 ${he} 为你服务或四肢着地，你只是坐在那里，与 ${him} 一起`);
			} else if (V.PC.dick === 0) {
				r.push(`毫不犹豫地坐进你怀里。你帮${him}舒服地坐好，而不是`);
				if (V.PC.dick === 0) {
					r.push(`grinding`);
				} else {
					r.push(`thrusting`);
				}
				r.push(`或者叫${him}骑上来，你只是坐在那里，让${him}坐在你腿上，`);
			} else {
				r.push(`onto your member`);
				if (V.PC.vagina !== -1) {
					r.push(`并滑动一只手下去查看你的阴道`);
				}
				r.push(`毫不犹豫。你帮${him}舒服地躺好，而不是`);
				if (V.PC.dick === 0) {
					r.push(`grinding`);
				} else {
					r.push(`thrusting`);
				}
				r.push(`或者叫${him}骑上来，你只是坐在那里，让${him}坐在你腿上，`);
			}
			r.push(`轻轻按摩 ${his} 硕大的乳房。当 ${he} 走动、干活和做爱时，它们会因晃动而酸痛，很快 ${he} 就因这份照顾而舒服得呻吟起来。你最终几乎只靠对 ${his} 乳头的细腻刺激就让 ${him} 达到了高潮。<span class="trust inc">${He} 对你更加信任了。</span>`);
			eventSlave.trust += 4;
			seX(eventSlave, "mammary", V.PC, "penetrative");
			if (eventSlave.lactation > 0) {
				eventSlave.lactationDuration = 2;
				eventSlave.boobs -= eventSlave.boobsMilk;
				eventSlave.boobsMilk = 0;
			} else {
				r.push(induceLactation(eventSlave, 3));
			}
			return r;
		}

		function swing() {
			r = [];
			r.push(`你让 ${him} 跪在光滑的地板上。${He} 知道这意味着后入式，于是 ${he} 顺从地弓起 ${his} 的背，翘起 ${his} 的臀部，把 ${himself} 献给你。你`);
			if (V.PC.dick === 0) {
				r.push(`don a strap-on and`);
			}
			r.push(`enter`);
			if (canDoVaginal(eventSlave)) {
				r.push(`${his} pussy`);
			} else {
				r.push(`${his} ass`);
			}
			r.push(`毫不铺垫地抓住${his}的臀部。${He}稳住${himself}，知道接下来会发生什么，但很快${he}就发现了${his}下垂乳房的一个新缺点：当你狠狠地撞击${him}时，${his}的长乳头频繁蹭到地板，令${him}疼得皱眉并猛地扭动。`);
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
				r.push(`当你切换到 ${his} 背面时，较浅的笔触会给 ${his} 乳头一些喘息的机会。`);
			}
			r.push(`你以一次特别用力的挺进收尾`);
			if (V.PC.dick === 0) {
				r.push(`以及随着高潮颤抖，`);
			} else {
				r.push(`将你的精液深深射入${his}体内`);
				if (canDoAnal(eventSlave)) {
					r.push(`屁股，向前猛顶，力道大得让${him}整个趴倒在${his}的胸口上。当你起身时，${his}狼狈的模样煞是好看，${his}的乳房被压扁在地板上，${his}被干透的屁股淫荡地松弛着。`);
				} else {
					r.push(`小穴，向前猛顶，力道大得让${him}整个趴倒在${his}的胸口上。当你起身时，${his}狼狈的模样煞是好看，${his}的乳房被压扁在地板上，${his}被干透的骚穴淫荡地张着。`);
				}
			}
			r.push(`<span class="devotion inc">${He}变得更加顺从。</span>`);
			eventSlave.devotion += 4;
			r.push(VCheck.Both(eventSlave, 1));
			return r;
		}

		function show() {
			r = [];
			r.push(`你带著${him}走到长廊上，仍然赤裸著，${his}巨大的裸露乳房吸引著人们公然注目，而${his}每一次动作都让它们随之摆动。`);
			if (eventSlave.sexualFlaw === "attention whore") {
				r.push(`这个妓女喜欢成为关注的中心，再怎么都不为过。`);
			} else if (eventSlave.fetishKnown === 1 && eventSlave.fetishStrength > 60 && eventSlave.fetish === "humiliation") {
				r.push(`这个荡妇喜欢被羞辱，当 ${his} 的乳头因兴奋而变硬时，${he} 惊慌地满脸通红。`);
			} else if (eventSlave.energy > 95) {
				r.push(`这个 nympho 女仆喜欢被展示，而且 ${he} 毫无羞耻地炫耀着 ${his} 的胸部。`);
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
				r.push(`在怀孕的肚子和 ${his} ${belly} 的肚子之间过重的分量下，你瘫倒在附近的长椅上。感激长椅的牺牲，你回去继续操 ${him}。`);
				if (eventSlave.bellyPreg >= 600000) {
					r.push(`在插入${him}的同时，感受到你们之间如此剧烈的动静，真是难以想象的淫靡。${His}的孩子们因母亲的兴奋而扭动，使${his}膨胀的身体以你无法想象的方式摩擦着你。`);
				}
			} else if (eventSlave.belly >= 100000) {
				r.push(`把${him}尽可能拉近，让你们之间夹着${his} ${belly}的肚子。你费力地撑住这巨大的重量，把${him}靠在一根栏杆上，这样你就能一边抱着${him}一边继续干${him}。`);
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
				r.push(`无能为力，只能让你把${him}举在半空中并操${him}。`);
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
			r.push(`${He}完全失去了镇定，喘着粗气，${his}胸部的巨大重量上下颠动，每一下抽插都发出清脆的拍击声，${his}硕大的乳房疼痛地相互拍打。尽管如此，或者部分正因如此，${he}开始高潮，`);
			if (eventSlave.chastityPenis === 1) {
				r.push(`被 ${his} 的贞洁笼夹住半硬状态的不适感，让 ${him} 在精液从尖端的孔中涌出时扭动不已。`);
			} else if (canAchieveErection(eventSlave)) {
				if (eventSlave.dick > 4) {
					r.push(`${his} 只怪物般的阴茎每次插入 ${him} 时都喷出一股精液。`);
				} else if (eventSlave.dick > 3) {
					r.push(`${his} 巨大的阴茎每次插入 ${him} 时都喷出一股精液。`);
				} else if (eventSlave.dick > 2) {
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
			return r;
		}
	}
};
