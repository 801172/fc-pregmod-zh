App.Events.RESSShiftDoorframe = class RESSShiftDoorframe extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => ([Job.CONCUBINE, Job.FUCKTOY, Job.MASTERSUITE].includes(s.assignment)),
				canTalk,
				s => s.devotion > 20,
				s => s.trust >= -20,
				s => (canDoAnal(s) || canDoVaginal(s)),
				s => s.chastityPenis !== 1 || s.dick === 0,
				s => s.skill.entertainment >= 60,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		r.push(`你的性爱玩物也得像任何人一样吃饭、睡觉和照顾自己，因此不可能每时每刻都向你献身。`);
		if (S.Concubine) {
			r.push(`你的妾室，${S.Concubine.slaveName}`);
		} else if (V.HeadGirlID !== 0) {
			r.push(`你的首席女孩，${S.HeadGirl.slaveName}`);
		} else if (V.assistant.name === "your personal assistant") {
			r.push(`Your personal assistant`);
		} else {
			r.push(`你的私人助理，${capFirstChar(V.assistant.name)}`);
		}
		r.push(`为他们管理一个日程表，不断调整以防止这些妓女变得可预测。只是来到${his}班次就`);
		r.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), "."));
		App.Events.addParagraph(node, r);

		r = [];
		r.push(`You're at your desk as ${he} arrives; ${his} predecessor passes ${him} on the way out. ${eventSlave.slaveName} 在门口停顿了片刻，随后决定给你表演一番。 ${He} spreads ${his} legs until ${his}`);
		if (eventSlave.shoes === "heels") {
			r.push(`heels click against`);
		} else if (eventSlave.shoes === "extreme heels") {
			r.push(`可笑的高跟鞋敲击着`);
		} else if (eventSlave.shoes === "none") {
			r.push(`赤脚碰到`);
		} else {
			r.push(`${eventSlave.shoes}遭遇`);
		}
		r.push(`位于 ${him} 两侧的门框。${He} 伸出手，将 ${his} 手掌按在 ${his} 身体两侧的门框上，然后让它们沿门框缓慢向上滑动，逐渐伸展 ${his}`);
		const averageHeight = Height.mean(eventSlave);
		if (eventSlave.height > (averageHeight + 15)) {
			r.push(`tall`);
		} else if (eventSlave.height < (averageHeight - 15)) {
			r.push(`short`);
		}
		if (eventSlave.weight > 130) {
			r.push(`fat`);
		} else if (eventSlave.weight > 95) {
			r.push(`plump`);
		} else if (eventSlave.weight > 10) {
			r.push(`plush`);
		} else if (eventSlave.weight < -10) {
			r.push(`thin`);
		} else {
			r.push(`trim`);
		}
		if (eventSlave.belly >= 750000) {
			if (eventSlave.bellyPreg > 0) {
				r.push(`grotesquely pregnant`);
			} else {
				r.push(`grotesquely inflated`);
			}
		} else if (eventSlave.belly >= 600000) {
			if (eventSlave.bellyPreg > 0) {
				r.push(`dangerously pregnant`);
			} else {
				r.push(`dangerously distended`);
			}
		} else if (eventSlave.belly >= 450000) {
			if (eventSlave.bellyPreg > 0) {
				r.push(`immensely pregnant`);
			} else {
				r.push(`immensely distended`);
			}
		} else if (eventSlave.belly >= 150000) {
			if (eventSlave.bellyPreg > 0) {
				r.push(`massively pregnant`);
			} else {
				r.push(`massively distended`);
			}
		} else if (eventSlave.belly >= 120000) {
			if (eventSlave.bellyPreg > 0) {
				r.push(`enormously pregnant`);
			} else {
				r.push(`greatly gravid`);
			}
		} else if (eventSlave.belly >= 10000) {
			if (eventSlave.bellyPreg > 3000) {
				r.push(`heavily pregnant`);
			} else if (eventSlave.bellyImplant > 3000) {
				r.push(`very gravid`);
			} else {
				r.push(`taut`);
			}
		} else if (eventSlave.belly >= 5000) {
			if (eventSlave.bellyPreg > 3000) {
				r.push(`very pregnant`);
			} else if (eventSlave.bellyImplant > 3000) {
				r.push(`gravid`);
			} else {
				r.push(`distended`);
			}
		} else if (eventSlave.belly >= 1500) {
			if (eventSlave.bellyPreg > 0) {
				r.push(`slightly pregnant`);
			} else if (eventSlave.bellyImplant > 0) {
				r.push(`slightly distended`);
			} else {
				r.push(`bloated`);
			}
		}
		r.push(`form. ${He}'s good at this, so you let ${him} continue;`);
		if (eventSlave.clothes !== "no clothing") {
			r.push(`${his}的衣服迅速在${his}脚边堆成一堆。`);
		} else {
			r.push(`${he}已经赤身裸体了。`);
		}
		r.push(`${He}开始扭动并弯曲身体，确保让你看到${he}的`);
		if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
			r.push(`软绵绵地顺从着 ${his} ${getWrittenTitle(eventSlave)}。`);
		} else if (eventSlave.dick > 0) {
			r.push(`因即将得到而坚硬如石`);
			if ((eventSlave.toyHole === "dick" || V.policies.sexualOpenness === 1) && canPenetrate(eventSlave)) {
				r.push(`to fuck`);
			} else {
				r.push(`fucked by`);
			}
			r.push(`${his} ${getWrittenTitle(eventSlave)}.`);
		} else if (eventSlave.clit > 0) {
			r.push(`对${his} ${getWrittenTitle(eventSlave)} ${he}的阴蒂如此渴望，坚硬而突出。`);
		} else if (eventSlave.labia > 1) {
			r.push(`对${his}如此性欲高涨，${getWrittenTitle(eventSlave)}${his}垂下的花瓣肿胀且湿润。`);
		} else if (eventSlave.vagina === -1) {
			r.push(`准备好迎接 ${his} ${getWrittenTitle(eventSlave)}。`);
		} else {
			r.push(`为${his}的${getWrittenTitle(eventSlave)}而湿润。`);
		}
		App.Events.addParagraph(node, r);

		r = [];
		r.push(`最后，${he}把${himself}拉到门框的一侧，`);
		if (eventSlave.belly >= 5000) {
			r.push(`身体前倾以容纳${his}孕期的身体，并且`);
		}
		r.push(`像情人一样紧抱着它。`);
		if (eventSlave.boobs > 2000) {
			r.push(`${He} 将它夹在 ${his} 巨大的乳房之间，迫使它们分开，`);
		} else if (eventSlave.boobs > 800) {
			r.push(`${He} 淫荡地将 ${his} 的大乳房压在上面，让它们一个接一个地弹开。`);
		} else {
			r.push(`${He} 让 ${his} 的胸部贴着它上下摩擦，`);
		}
		r.push(`and licks ${his}`);
		if (eventSlave.lips > 70) {
			r.push(`ridiculous lips`);
		} else if (eventSlave.lips > 40) {
			r.push(`lewd lips`);
		} else {
			r.push(`lips`);
		}
		r.push(`直到它们湿得在${his}的嘴和框架之间拉出一缕唾液。${He}随后放弃了所有伪装，`);
		if (eventSlave.belly >= 5000) {
			r.push(`将${his}的身躯向后挪，`);
		}
		r.push(`并开始毫不掩饰地用${himself}磨蹭门框，${his}`);
		if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
			r.push(`疲软的阴茎滴下前液。`);
		} else if (eventSlave.dick > 0) {
			r.push(`勃起时沿途留下精液。`);
		} else if (eventSlave.vagina === -1) {
			r.push(`臀部紧贴着它向两侧分开，${he}让${his}的屁眼在坚硬的门框上摩擦。`);
		} else {
			r.push(`随着${he}的起伏，阴道留下湿润的痕迹。`);
		}
		r.push(`${He}的的确确把非正式说法『<i>被弧形建筑群毁掉</i>』当成了字面意思。`);
		App.Events.addParagraph(node, r);

		r = [];
		r.push(`邀请已经足够明显了，但 ${he} 仍然没有停顿，伸手向 ${his} 门框处的强奸`);
		if (eventSlave.butt > 10) {
			r.push(`拍打一下硕大的臀部，让它颤动。`);
		} else if (eventSlave.butt > 5) {
			r.push(`掂量并揉捏着硕大的臀瓣。`);
		} else if (eventSlave.butt > 2) {
			r.push(`按摩${his}丰满的臀部。`);
		} else {
			r.push(`按摩${his}匀称的臀部。`);
		}
		r.push(`${He}把离你最近的那边臀部拨开，让你清楚地看到${his}`);
		if (canDoVaginal(eventSlave)) {
			if (eventSlave.vagina >= 10) {
				r.push(`gaping birth hole`);
				if (eventSlave.belly >= 100000) {
					r.push(`而且几乎脱垂的子宫颈`);
				}
				r.push(r.pop() + `. ${He} 用 ${his} 手指绕着它的边缘抚摸，然后把 ${his} 拳头探进去，并像 ${his} ${getWrittenTitle(eventSlave)} 的听话奴隶${girl} 一样准备好 ${himself}。`);
			} else if (eventSlave.vagina > 2) {
				r.push(`淫荡、久经使用的阴户。${He} 用手指绕着它画圈，然后把 ${his} 手伸进去，并像 ${his} ${getWrittenTitle(eventSlave)} 的听话奴隶${girl} 一样将 ${himself} 大大张开。`);
			} else if (eventSlave.vagina > 1) {
				r.push(`松弛的阴户。${He}用一根手指绕着它画了一圈，然后为${his} ${getWrittenTitle(eventSlave)}像乖巧的奴隶${girl}一样把${himself}大大掰开。`);
			} else if (eventSlave.vagina > 0) {
				r.push(`紧致的阴户。${He}用一根手指绕着它画了一圈，然后为${his} ${getWrittenTitle(eventSlave)}像乖巧的奴隶${girl}一样把${himself}掰开。`);
			} else {
				r.push(`处女阴户。${He}用一根手指绕着它画了一圈，然后为${his} ${getWrittenTitle(eventSlave)}像乖巧的奴隶${girl}一样把${himself}掰开。`);
			}
		} else {
			if (eventSlave.anus > 2) {
				r.push(`lewd anal slit.`);
			} else if (eventSlave.anus > 1) {
				r.push(`loose asshole.`);
			} else {
				r.push(`tight anus.`);
			}
			r.push(`${He} 紧握它然后放松，紧握它然后放松，对 ${his} 的屁股洞眨着眼 ${his} ${getWrittenTitle(eventSlave)} ，像个好用的肛交奴隶。`);
		}
		App.Events.addParagraph(node, r);

		let choices = [];
		if (canDoVaginal(eventSlave)) {
			choices.push(new App.Events.Result(`Make love`, loveVagina, (eventSlave.vagina === 0 && canDoVaginal(eventSlave)) ? `此选项将夺走${his}的童贞` : null));
			choices.push(new App.Events.Result(`Pound that pussy`, poundVagina, (eventSlave.vagina === 0 && canDoVaginal(eventSlave)) ? `此选项将夺走${his}的童贞` : null));
		}
		if (canDoAnal(eventSlave)) {
			choices.push(new App.Events.Result(`Make butt love`, loveButt, (eventSlave.anus === 0 && canDoAnal(eventSlave)) ? `此选项将剥夺 ${his} 的肛门处女膜` : null));
			choices.push(new App.Events.Result(`Pound that ass`, poundButt, (eventSlave.anus === 0 && canDoAnal(eventSlave)) ? `此选项将剥夺 ${his} 的肛门处女膜` : null));
		}
		if (isPlayerReceptive(eventSlave) && canPenetrate(eventSlave)) {
			choices.push(new App.Events.Result(`Invite ${him} 'in'`, invitation, PCPenetrationWarning())); // TODO: This response needs to be reviewed (or gated) after PC body is implemented
		}
		App.Events.addResponses(node, choices);

		function loveResponse(genitalText, genitalCondition) {
			r = [];
			r.push(`There's a glint`);
			if (canSee(eventSlave)) {
				r.push(`在${his}眼中，正如${he}所见`);
			} else if (canHear(eventSlave)) {
				r.push(`在${his}脸上，当${he}听见`);
			} else {
				r.push(`${his}脸上，当${he}感觉到`);
			}
			r.push(`你从书桌旁站起身；`);
			if (eventSlave.height > V.PC.height + 5) {
				r.push(`${he}个子够高，可以站着${genitalText}，所以你一走近，${he}只是把${his}头转回来对着门框，并翘起${his}臀部。`);
			} else if (eventSlave.height > V.PC.height - 25) {
				r.push(`${he}个子太矮，站着${genitalText}有些勉强，所以你一靠近，${he}就一只脚踮起，另一条腿蹬上墙，借力把${his}的屁股抬到${he}能抬到的最高处。`);
			} else {
				r.push(`${he}比你矮，所以当你靠近时，${he}会踮起脚尖，让${his}的臀部刚好达到站立时${genitalText}的合适高度。`);
			}
			r.push(`不过你并没有立刻插入${him}；你`);
			if (eventSlave.butt > 5) {
				r.push(`揉捏${his}的那团臀肉，`);
			} else if (eventSlave.butt > 2) {
				r.push(`每只手各托起一边丰臀，`);
			} else {
				r.push(`托住${his}可爱的小臀部，`);
			}
			r.push(`briefly tease ${his}`);
			if (genitalCondition > 2) {
				if (genitalText === "sex") {
					r.push(`loose pussy`);
				} else {
					r.push(`gaping asshole`);
				}
			} else if (genitalCondition > 1) {
				if (genitalText === "sex") {
					r.push(`ready pussy`);
				} else {
					r.push(`ready asshole`);
				}
			} else {
				if (genitalText === "sex") {
					r.push(`fresh pussy`);
				} else {
					r.push(`inexperienced asshole`);
				}
			}
			r.push(`用一根手指，然后双手在${his}身上游走`);
			if (eventSlave.waist < -95) {
				r.push(`cartoonishly narrow`);
			} else if (eventSlave.waist < -10) {
				r.push(`wasp`);
			} else if (eventSlave.waist < 10) {
				r.push(`pretty`);
			} else {
				r.push(`thick`);
			}
			r.push(`waist and up ${his}`);
			if (eventSlave.belly >= 100000 || (eventSlave.weight <= 130 && eventSlave.belly >= 1500)) {
				r.push(belly);
				if (eventSlave.bellyPreg >= 1500) {
					r.push(`pregnant`);
				}
				r.push(`belly`);
			} else if (eventSlave.weight > 130) {
				r.push(`fat gut`);
			} else if (eventSlave.muscles > 30) {
				r.push(`ripped abs`);
			} else if (eventSlave.weight > 30) {
				r.push(`fat belly`);
			} else if (eventSlave.weight > 10) {
				r.push(`plush stomach`);
			} else if (eventSlave.weight >= -10) {
				r.push(`taut stomach`);
			} else {
				r.push(`skinny body`);
			}
			r.push(`to rest`);
			if (eventSlave.boobs > 2000) {
				r.push(`被埋在${his}巨大的乳房之下。`);
			} else if (eventSlave.boobs > 800) {
				r.push(`在 ${his} 巨大的乳房下。`);
			} else if (eventSlave.boobs > 200) {
				r.push(`在${his}乳房的曲线之下。`);
			} else {
				r.push(`贴着${his}紧实的胸膛。`);
			}
			r.push(`尽管 ${his} 镇定，${he} 对你即兴的按摩轻叹，对你的`);
			if (V.PC.belly >= 5000) {
				r.push(`pregnancy pushing`);
			} else if (V.PC.boobs >= 300) {
				r.push(`erect nipples brushing`);
			} else if (V.PC.title === 0) {
				r.push(`flat chest pressing`);
			} else {
				r.push(`muscular chest pressing`);
			}
			r.push(`抵着${his}的背，并在你的……时颤抖`);
			if (V.PC.dick === 0) {
				r.push(`strap-on`);
			} else {
				r.push(`stiff prick`);
			}
			r.push(`停在${his}双腿之间`);
			if (V.PC.vagina !== -1 && V.PC.dick !== 0) {
				r.push(r.pop() + `，你阴户的湿热在肉棒根部非常明显`);
			}
			r.push(r.pop() + `。你把${him}挑逗到极度兴奋的临界点，享受着${his}的身体，把${his} ${eventSlave.skin}的下巴扳过来亲吻${his}`);
			if (eventSlave.lips > 60) {
				r.push(`bimbo`);
			} else if (eventSlave.lips > 40) {
				r.push(`big`);
			} else if (eventSlave.lips > 20) {
				r.push(`soft`);
			}
			r.push(`嘴唇。${He}如此兴奋，当你终于穿透${him}时，${he}在一次推挤后略微达到高潮，`);
			return r;
		}

		function loveVagina() {
			r = [...loveResponse("sex", eventSlave.vagina)];
			if (eventSlave.dick > 6 && !canAchieveErection(eventSlave)) {
				r.push(`射出一串精液到地板上`);
			} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
				r.push(`释放一股精液喷在门框上。`);
			} else if (eventSlave.dick > 0) {
				r.push(`喷射精液在门框上。`);
			} else {
				r.push(`把${himself}挤在你和门框之间摩擦。`);
			}
			r.push(His);
			if (eventSlave.vagina > 2) {
				r.push(`这个旅行丰富的阴道收缩到几乎处女般的紧致`);
			} else if (eventSlave.vagina > 1) {
				r.push(`经验丰富的阴道强力收缩`);
			} else {
				r.push(`紧致的阴道无情地收缩`);
			}
			r.push(`随着高潮，引发了一声过度刺激的啜泣，你尽管${his}已经高潮，仍缓慢地操着${him}，把这声啜泣拖成一连串啜泣。你对${him}很温柔，并继续挑逗${his}的身体，使${his}的欲望再次积聚，${he}也在你高潮时第二次达到高潮。你让${him}从你和门框之间出来清洗，然后回去工作，但当${he}快速去过洗手间后出来时${he}`);
			if (eventSlave.belly >= 300000) {
				r.push(`靠在${his}${belly}的肚子上，`);
			} else {
				r.push(`跪在沙发上，`);
			}
			r.push(`用一只手分开${his}的嘴唇，`);
			if (!canTalk(eventSlave)) {
				r.push(`而且<span class="trust inc">恳切地请求</span>再多给一些。`);
			} else {
				r.push(`而<span class="trust inc">诚恳地问道，</span>`);
				r.push(Spoken(eventSlave, `"More please, ${Master}."`));
			}
			eventSlave.trust += 4;
			r.push(VCheck.Vaginal(eventSlave, 1));
			return r;
		}

		function loveButt() {
			r = [...loveResponse("anal", eventSlave.anus)];
			if (eventSlave.dick > 6 && !canAchieveErection(eventSlave)) {
				r.push(`射出一串精液到地板上`);
			} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
				r.push(`释放一股精液喷在门框上。`);
			} else if (eventSlave.dick > 0) {
				r.push(`喷射精液在门框上。`);
			} else if (eventSlave.vagina === -1) {
				r.push(`把${his}毫无特征的裆部抵着门框摩擦。`);
			} else {
				r.push(`在门框上留下些许少女爱液。`);
			}
			r.push(`${His}`);
			if (eventSlave.anus > 2) {
				r.push(`疲惫的括约肌收紧到近乎处女的紧致`);
			} else if (eventSlave.anus > 1) {
				r.push(`久经锻炼的括约肌有力地收紧`);
			} else {
				r.push(`紧致的括约肌无情地收紧`);
			}
			r.push(`随着高潮，引发了一声过度刺激的啜泣，你尽管${his}已经高潮，仍缓慢地肛交${him}，把这声啜泣拖成一连串啜泣。你对${his}的屁股很温柔，并继续挑逗${his}的身体，使${his}的欲望再次积聚，${he}也在你高潮时第二次达到高潮。你让${him}从你和门框之间出来清洗，然后回去工作，但当${he}快速去过洗手间后出来时${he}`);
			if (eventSlave.belly >= 300000) {
				r.push(`靠在${his}${belly}的肚子上，`);
			} else {
				r.push(`跪在沙发上，`);
			}
			r.push(`用一只手分开${his}的臀部，`);
			if (!canTalk(eventSlave)) {
				r.push(`而且<span class="trust inc">恳切地请求</span>再多给一些。`);
			} else {
				r.push(`而<span class="trust inc">诚恳地问道，</span>`);
				r.push(Spoken(eventSlave, `"More please, ${Master}."`));
			}
			eventSlave.trust += 4;
			r.push(VCheck.Anal(eventSlave, 1));
			return r;
		}

		function poundResponse() {
			r = [];
			r.push(`你谨慎地选择时机，一直等到`);
			if (canSee(eventSlave)) {
				r.push(`${he} 把 ${his} 的目光从你身上移开了一瞬。当 ${he} 再看回来时，你的办公椅已经空了；`);
			} else if (canHear(eventSlave)) {
				r.push(`环境噪音足够大，让你能悄悄接近 ${him}；`);
			} else {
				r.push(`你确信${he}不会注意到你；`);
			}
			r.push(`尽管${his}在性方面颇为从容，${he}还是被你……的力道惊到了`);
			if (V.PC.belly >= 5000) {
				r.push(`pregnancy`);
			} else if (V.PC.boobs >= 300) {
				r.push(`tits`);
			} else {
				r.push(`chest`);
			}
			r.push(`crashing into ${his}`);
			if (eventSlave.weight > 160) {
				r.push(`rippling`);
			} else if (eventSlave.weight > 95) {
				r.push(`soft`);
			} else if (eventSlave.muscles > 95) {
				r.push(`ripped`);
			} else if (eventSlave.muscles > 30) {
				r.push(`muscular`);
			} else if (eventSlave.muscles > 5) {
				r.push(`toned`);
			} else {
				r.push(`soft`);
			}
			r.push(`back, forcing ${his}`);
			if (eventSlave.belly >= 1500) {
				r.push(belly);
				if (eventSlave.bellyPreg >= 1500) {
					r.push(`pregnant`);
				}
				r.push(`belly`);
			}
			r.push(`靠在门框上。`);
			return r;
		}

		function poundVagina() {
			r = [...poundResponse()];
			if (eventSlave.height > V.PC.height + 5) {
				r.push(`${He}个子很高，${his}的屁股正好处在完美的高度，所以${he}尽可能放松下来，被困在门框边。`);
			} else if (eventSlave.height > V.PC.height - 25) {
				r.push(`${He}矮得即使踮起脚尖也不够，于是你把${him}逼到你和门框之间，将${his}小小的身体无助地固定在原处。`);
			} else {
				r.push(`${He}踮起脚尖扭动着，让${his}的臀部达到合适的高度，被困在你和门框之间。`);
			}
			r.push(`再迟一些就不好了，因为接下来 ${he} 感受到的是站着被阴道插入的愉悦。`);
			if (eventSlave.vagina > 2) {
				r.push(`尽管这对${him}来说并不新鲜。`);
			} else if (eventSlave.vagina > 1) {
				r.push(`veteran pussy notwithstanding.`);
			} else if (eventSlave.vagina === 0) {
				r.push(`甚至<span class="virginity loss>失去${his}童贞。</span>`);
			} else {
				r.push(`缓慢地插入 ${his}仍然紧闭的阴道。`);
			}
			r.push(`你从第一下就狠狠抽送${him}，明确表示你是在取乐，让${him}别无选择，只能紧抓门框努力承受。起初${he}被痛苦地压在门上，但${he}设法`);
			if (eventSlave.belly >= 5000) {
				r.push(`shift ${his} ${belly}`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnancy`);
				} else {
					r.push(`belly`);
				}
				r.push(`在框架旁边并`);
			}
			r.push(`阴茎 ${his} 髋部向外张开到足够角度，让 ${he} 能够回到`);
			if (eventSlave.dick > 6 && !canAchieveErection(eventSlave)) {
				r.push(`将 ${his} 巨大的阴茎在它和 ${his} 的腿之间摩擦。`);
			} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
				r.push(`用${his}那可怜的软塌阴茎蹭着它。`);
			} else if (eventSlave.dick > 0) {
				r.push(`将 ${his} 的阴茎摩擦它。`);
			} else {
				r.push(`用${his}的腹部顶着它摩擦。`);
			}
			r.push(`${He} 最终因高潮而颤抖并痉挛，`);
			if (eventSlave.dick > 0) {
				r.push(`精液顺着 ${his} 的腿流下`);
			} else {
				r.push(`${his} 双腿几乎支撑不住`);
			}
			r.push(`明显显露出${his}在${his}的阴户被你操时的快感。你自己得意地达到高潮，然后把那婊子从门框上拉下来，把${him}甩向浴室去清理${himself}。当${he}出来时，${he}走过来安静地坐在你书桌旁，<span class="devotion inc">顺从地抬头看着你。</span>`);
			eventSlave.devotion += 4;
			r.push(VCheck.Vaginal(eventSlave, 1));
			return r;
		}

		function poundButt() {
			r = [...poundResponse()];
			if (eventSlave.height > V.PC.height + 5) {
				r.push(`${He}个子很高，${his}的屁股正好处在完美的高度，所以${he}尽可能放松下来，被困在门框边。`);
			} else if (eventSlave.height < V.PC.height - 25) {
				r.push(`${He}矮得即使踮起脚尖也不够，于是你把${him}逼到你和门框之间，将${his}小小的身体无助地固定在原处。`);
			} else {
				r.push(`${He}踮起脚尖扭动着，让${his}的屁股达到合适的高度，被困在你和门框之间。`);
			}
			r.push(`再迟一些就不好了，因为接下来 ${he} 感受到的是站着被肛交的不适。`);
			if (eventSlave.anus > 2) {
				r.push(`尽管这对${him}来说并不新鲜。`);
			} else if (eventSlave.anus > 1) {
				r.push(`veteran asshole notwithstanding.`);
			} else if (eventSlave.anus === 0) {
				r.push(`因<span class="virginity loss">失去${his}处女膜而恶化。</span>`);
			} else {
				r.push(`因${his}紧致的小括约肌而加重。`);
			}
			r.push(`你从第一下就狠狠蹂躏 ${his} 的屁股，明确表示你是在取悦自己，让 ${him} 除了紧抓门框、努力熬过去之外别无他法。起初 ${he} 被痛苦地挤压在门框上，但 ${he} 设法`);
			if (eventSlave.belly >= 5000) {
				r.push(`shift ${his} ${belly}`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnancy`);
				} else {
					r.push(`belly`);
				}
				r.push(`在框架旁边并`);
			}
			r.push(`阴茎 ${his} 髋部向外张开到足够角度，让 ${he} 能够回到`);
			if (eventSlave.dick > 6 && !canAchieveErection(eventSlave)) {
				r.push(`将 ${his} 巨大的阴茎在它和 ${his} 的腿之间摩擦`);
			} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
				r.push(`用${his}那可怜的软塌阴茎蹭着它`);
			} else if (eventSlave.dick > 0) {
				r.push(`将 ${his} 的阴茎摩擦它`);
			} else if (eventSlave.vagina === -1) {
				r.push(`本能地将${his}光滑的下腹部磨蹭过去，尽管这并不太有用`);
			} else {
				r.push(`用 ${his} 的阴道摩擦它`);
			}
			r.push(`用于刺激。${His} 褪色的屁股最终在高潮中痉挛，但因为粗暴的肛交过程中痉挛得太频繁，你没有意识到这个妓女直到最后才真正地 ${his} 被虐待了`);
			if (eventSlave.dick > 0) {
				r.push(`你注意到精液顺着${his}的腿流下。`);
			} else {
				r.push(`一次余震差点让${his}双腿发软。`);
			}
			r.push(`你自己得意地达到高潮，然后把那婊子从门框上拽下来，将${him}甩向浴室去清理${himself}。当${he}出来时，${he}走过来安静地坐在你的书桌旁，抬头<span class="devotion inc">顺从地，</span>看着你，不过你确实注意到${he}偏向一侧坐着，好让${his}可怜的臀部少受点压。`);
			eventSlave.devotion += 4;
			r.push(VCheck.Anal(eventSlave, 1));
			return r;
		}

		function invitation() {
			r = [];
			r.push(`There's a glint`);
			if (canSee(eventSlave)) {
				r.push(`在${his}眼中，正如${he}所见`);
			} else if (canHear(eventSlave)) {
				r.push(`在${his}脸上，当${he}听见`);
			} else {
				r.push(`${his}脸上，当${he}感觉到`);
			}
			r.push(`你从桌旁站起身，悠闲地走过去；`);
			if (eventSlave.height > V.PC.height + 5) {
				r.push(`${he}个子够高，可以站着`);
				if (V.PC.vagina !== -1) {
					r.push(`sex,`);
				} else {
					r.push(`anal,`);
				}
				r.push(`所以当你接近 ${he} 时，他只是准备好 ${himself} 去操 ${his} 的爱人。`);
			} else if (eventSlave.height < V.PC.height - 25) {
				r.push(`${he}'s so short standing ${V.PC.vagina < 0 ? "anal" : "sex"} 确实有些勉强，所以你一走近便跪下，迎接那根即将进入你的`);
				if (V.PC.vagina !== -1) {
					r.push(`${V.PC.vagina === 0 ? "virgin " : ""}傻逼。`);
				} else {
					r.push(`${V.PC.anus === 0 ? "virgin " : ""}混蛋。`);
				}
			} else {
				r.push(`${he}比你矮，所以你靠近时，${he}踮起脚尖，把${his}的阴茎抬到正合适的高度，以便站着${V.PC.vagina < 0 ? "anal" : "sex"}。`);
			}
			r.push(`${He} 不过并没有立刻插入你；${he}`);
			if (V.PC.butt >= 5) {
				r.push(`揉捏你的那团臀肉`);
			} else if (V.PC.butt >= 4) {
				r.push(`每只手各托起一边巨大的臀肉`);
			} else if (V.PC.butt >= 3) {
				r.push(`拍了一下你的大屁股`);
			} else {
				r.push(`托住你可爱的小臀部`);
			}
			r.push(`在让你弯下腰之前，将${his} ${hasBothArms(eventSlave) ? `hands` : `hand`} to your`);
			if (V.PC.title === 0) {
				r.push(`wide hips`);
			} else {
				r.push(`masculine hips`);
			}
			r.push(`and mounting you.`);
			if (eventSlave.belly >= 100000) {
				r.push(`当 ${his} ${belly} 的重量压下来时，你哼了一声`);
				if (eventSlave.bellyPreg >= 1500) {
					r.push(`pregnant`);
				}
				r.push(`腹部搭在你的背上`);
				if (eventSlave.belly >= 300000) {
					r.push(r.pop() + `，那沉重的分量几乎要把你压倒在地`);
				}
				r.push(r.pop() + `.`);
			} else if (eventSlave.boobs >= 15000) {
				r.push(`你感到 ${his} 巨大的乳房重量撞击在你的背上，发出低吼。`);
				if (eventSlave.boobs >= 30000) {
					r.push(`然后垂落到你的身侧`);
				}
				r.push(r.pop() + `.`);
			} else if (eventSlave.weight > 160) {
				r.push(`你哼了一声，因为感觉到${his}肥大的肚子压在了你的背上。`);
			}
			/* .vagina trainwreck ahead */
			if (eventSlave.dick === 1) {
				if (V.PC.vagina !== -1) {
					if (V.PC.newVag === 1) {
						r.push(`${He}把${his}小小的阴茎滑入你的`);
						if (V.PC.vagina === 0) {
							r.push(`阴道，<span class="virginity loss">刺穿你的处女膜。</span>`);
							V.PC.vagina++;
						} else {
							r.push("vagina.");
						}
						r.push(`幸运的是，你那量身定制的阴户甚至能让最令人尴尬的阴茎也变得愉悦；尽管你希望${he}能更好地填满你。`);
					} else if (V.PC.career === "escort") {
						r.push(`你叹了口气，${his}细小的肉棒进入你被撑开的`);
						if (V.PC.vagina === 0) {
							r.push(`阴道， <span class="virginity loss"> 穿刺你的处女膜。</span>`);
							V.PC.vagina++;
						} else {
							r.push("小穴。");
						}
						r.push(`你见多识广，实在无法享受如此寒酸的献礼。`);
					} else if (V.PC.counter.birthsTotal >= 10) {
						r.push(`你叹了口气，${his}细小的肉棒进入你被使用过的`);
						if (V.PC.vagina === 0) {
							r.push(`阴道， <span class="virginity loss"> 穿刺你的处女膜。</span>`);
							V.PC.vagina++;
						} else {
							r.push("小穴。");
						}
						r.push(`分娩让你的身体撑得太松，${he}再也无法满足你了。`);
						if (canImpreg(V.PC, eventSlave)) {
							r.push(`肚子中一阵轻微的痒意提醒你，你已经可以生育了。突然间，${his}的阴茎大小似乎不再那么重要了。`);
						}
					} else if (V.PC.career === "servant") {
						r.push(`你叹了口气，${his}细小的肉棒进入你被使用过的`);
						if (V.PC.vagina === 0) {
							r.push(`阴道， <span class="virginity loss"> 穿刺你的处女膜。</span>`);
							V.PC.vagina++;
						} else {
							r.push("小穴。");
						}
						r.push(`${He}根本没法与你的老主人竞争。`);
						if (canImpreg(V.PC, eventSlave)) {
							r.push(`肚子中一阵轻微的痒意提醒你，你已经可以生育了。突然间，${his}的阴茎大小似乎不再那么重要了。`);
						}
					} else if (V.PC.counter.birthsTotal > 2) {
						r.push(`你几乎感觉不到${him}滑进你松开的`);
						if (V.PC.vagina === 0) {
							r.push(`阴道，<span class="virginity loss">刺穿你的处女膜，</span>`);
							V.PC.vagina++;
						} else {
							r.push("cunt.");
						}
						r.push(`但${he}太小了，你也不会错过多少。`);
					} else if (V.PC.career === "gang" || V.PC.career === "celebrity" || V.PC.career === "wealth") {
						r.push(`你感觉到 ${him} 滑入你的`);
						if (V.PC.vagina === 0) {
							r.push(`阴道，<span class="virginity loss">刺穿你的处女膜</span>`);
							V.PC.vagina++;
						} else {
							r.push("vagina");
						}
						r.push(`然后突然停下；你叹着气，觉得${he}小得令人不尽兴。`);
					} else {
						r.push(`当 ${he} 滑入你紧致的……时，你扭动着身体`);
						if (V.PC.vagina === 0) {
							r.push(`宝贝，<span class="virginity loss">第一次让你做爱。</span>`);
							V.PC.vagina++;
						} else {
							r.push("小穴。");
						}
						r.push(`虽然${his}的长度可能令人失望，但${he}绝不可能把你撑开。`);
					}
				} else {
					r.push(`你不得不检查${he}是否真的在你紧窄的后穴里，结果却发现${he}已经整根没入了。`);
					if (V.PC.anus === 0) {
						r.push(`你甚至都没注意到<span class="virginity loss">你的屁股已经被开苞了。</span>`);
						V.PC.anus++;
					}
					r.push(`当 ${he} 顶入你体内时，你叹了口气：今天没有前列腺刺激。`);
					if (canImpreg(V.PC, eventSlave) && V.PC.mpreg) {
						r.push(`肚子中一阵轻微的痒意提醒你，你已经可以生育了。突然间，${his}的阴茎大小似乎不再那么重要了。`);
					}
				}
			} else if (eventSlave.dick === 2) {
				if (V.PC.vagina !== -1) {
					if (V.PC.newVag === 1) {
						r.push(`${He}把${his}可爱的阴茎滑入你的`);
						if (V.PC.vagina === 0) {
							r.push(`阴道，<span class="virginity loss">夺走你的童贞。</span>`);
							V.PC.vagina++;
						} else {
							r.push("vagina.");
						}
						r.push(`幸运的是，你那定制的阴户能够将 ${his} 尴尬的献祭变得愉快；尽管你希望 ${he} 能够更好地填满你。`);
					} else if (V.PC.career === "escort") {
						r.push(`你叹了口气，${his}可爱的肉棒进入你被撑开的`);
						if (V.PC.vagina === 0) {
							r.push(`宝贝，<span class="virginity loss">第一次让你做爱。</span>`);
							V.PC.vagina++;
						} else {
							r.push("小穴。");
						}
						r.push(`你阅历太丰富，不会对这种微不足道的献礼感兴趣，不管它多么可怜可爱。`);
					} else if (V.PC.counter.birthsTotal >= 10) {
						r.push(`你叹了口气，${his}可爱的肉棒进入你被蹂躏的`);
						if (V.PC.vagina === 0) {
							r.push(`宝贝，<span class="virginity loss">第一次让你做爱。</span>`);
							V.PC.vagina++;
						} else {
							r.push("小穴。");
						}
						r.push(`分娩让你的身体撑得太松，${he}再也无法满足你了。`);
						if (canImpreg(V.PC, eventSlave)) {
							r.push(`肚子中一阵轻微的瘙痒提醒你，你正处于生育期。希望这样一个可爱的阴茎能让你怀上一个可爱的宝宝。`);
						}
					} else if (V.PC.career === "servant") {
						r.push(`你叹了口气，${his}可爱的肉棒进入你被使用过的`);
						if (V.PC.vagina === 0) {
							r.push(`宝贝，<span class="virginity loss">第一次让你做爱。</span>`);
							V.PC.vagina++;
						} else {
							r.push("小穴。");
						}
						r.push(`${He}根本没法与你的老主人竞争。`);
						if (canImpreg(V.PC, eventSlave)) {
							r.push(`你腹部一阵轻微的痒意提醒你，你正处于受孕期。你怀疑${his}的孩子是否也能比得上他的。`);
						}
					} else if (V.PC.counter.birthsTotal > 2) {
						r.push(`你几乎感觉不到${him}滑进你松开的`);
						if (V.PC.vagina === 0) {
							r.push(`阴道，<span class="virginity loss">夺走你的童贞，</span>`);
							V.PC.vagina++;
						} else {
							r.push("cunt,");
						}
						r.push(`但${he}太小了，你也不会错过多少。`);
					} else if (V.PC.career === "gang" || V.PC.career === "celebrity" || V.PC.career === "wealth") {
						r.push(`你感觉到 ${him} 滑入你的`);
						if (V.PC.vagina === 0) {
							r.push(`阴道，<span class="virginity loss">夺走你的童贞</span>`);
							V.PC.vagina++;
						} else {
							r.push("vagina");
						}
						r.push(`并为${he}小得如此不尽人意而叹息。`);
					} else {
						r.push(`当 ${he} 滑入你紧致的……时，你扭动着身体`);
						if (V.PC.vagina === 0) {
							r.push(`宝贝，<span class="virginity loss">第一次让你做爱。</span>`);
							V.PC.vagina++;
						} else {
							r.push("小穴。");
						}
						r.push(`${He} 该庆幸你这么紧。`);
					}
				} else {
					r.push(`你叹了口气，感觉到 ${him} 把 ${his} 可爱的小鸡巴滑进你紧致的`);
					if (V.PC.anus === 0) {
						r.push(`臀部，<span class="virginity loss">夺走你的肛门处女膜;</span>`);
						V.PC.anus++;
					} else {
						r.push("rear;");
					}
					r.push(`今天没有前列腺刺激。`);
					if (canImpreg(V.PC, eventSlave) && V.PC.mpreg) {
						r.push(`肚子中一阵轻微的瘙痒提醒你，你正处于生育期。希望这样一个可爱的阴茎能让你怀上一个可爱的宝宝。`);
					}
				}
			} else if (eventSlave.dick === 3) {
				if (V.PC.vagina !== -1) {
					if (V.PC.newVag === 1) {
						r.push(`你颤抖着，${he}将${his}的肉棒滑入你的`);
						if (V.PC.vagina === 0) {
							r.push(`阴道，<span class="virginity loss">初次性交</span>`);
							V.PC.vagina++;
						} else {
							r.push("vagina.");
						}
					} else if (V.PC.career === "escort") {
						r.push(`你叹了口气，${his}的肉棒滑入你被撑开的`);
						if (V.PC.vagina === 0) {
							r.push(`阴部，<span class="virginity loss">摧花折柳地与你交合.</span>`);
							V.PC.vagina++;
						} else {
							r.push("小穴。");
						}
						r.push(`如今你走南闯北，连普通的阴茎都难以满足你。`);
					} else if (V.PC.counter.birthsTotal >= 10) {
						r.push(`你叹息着，${his} 的阴茎进入你被蹂躏的`);
						if (V.PC.vagina === 0) {
							r.push(`阴部，<span class="virginity loss">摧花折柳地与你交合.</span>`);
							V.PC.vagina++;
						} else {
							r.push("小穴。");
						}
						r.push(`分娩让你的身体撑得太松，${he}再也无法满足你了。`);
						if (canImpreg(V.PC, eventSlave)) {
							r.push(`腹部的一阵轻微酥痒提醒你，你正处于受孕期。`);
						}
					} else if (V.PC.career === "servant") {
						r.push(`你叹息着，${his} 的阴茎进入你被使用过的`);
						if (V.PC.vagina === 0) {
							r.push(`阴部，<span class="virginity loss">摧花折柳地与你交合.</span>`);
							V.PC.vagina++;
						} else {
							r.push("小穴。");
						}
						r.push(`${He}根本没法与你的老主人竞争。`);
						if (canImpreg(V.PC, eventSlave)) {
							r.push(`腹部的一阵轻微酥痒提醒你，你正处于受孕期。`);
						}
					} else if (V.PC.counter.birthsTotal > 2) {
						r.push(`在生了多个孩子之后，你变得相当松弛，所以`);
						if (V.PC.vagina === 0) {
							r.push(`甚至<span class="virginity loss">为你破处，</span>`);
							V.PC.vagina++;
						}
						r.push(`${his}普通的阴茎略显平淡。`);
					} else if (V.PC.career === "gang" || V.PC.career === "celebrity" || V.PC.career === "wealth") {
						r.push(`当 ${he} 把 ${his} 的阴茎滑入你的`);
						if (V.PC.vagina === 0) {
							r.push(`阴部，<span class="virginity loss">摧花折柳地与你交合.</span>`);
							V.PC.vagina++;
						} else {
							r.push("小穴。");
						}
					} else {
						r.push(`当${he}将${his}的鸡巴滑入你紧致的`);
						if (V.PC.vagina === 0) {
							r.push(`宝贝，<span class="virginity loss">初次体验，</span>`);
							V.PC.vagina++;
						} else {
							r.push("pussy,");
						}
						r.push(`这种感觉令你因快感而颤抖。`);
					}
				} else {
					r.push(`你扭动着身体，感到${him}将${his}的阴茎滑入你紧致的`);
					if (V.PC.anus === 0) {
						r.push(`臀部，<span class="virginity loss">夺走你的肛门处女膜,</span>`);
						V.PC.anus++;
					} else {
						r.push("rear,");
					}
					r.push(`这种感觉令你因快感而颤抖。`);
					if (V.PC.dick !== 0) {
						r.push(`Your erection firmly`);
						if (V.PC.belly >= 10000) {
							r.push(`顶入你小腹的下方，`);
						} else {
							r.push(`从你身下伸出，`);
						}
						r.push(`因${his}的阴茎挑逗你的前列腺而过度刺激。`);
					}
					if (canImpreg(V.PC, eventSlave) && V.PC.mpreg) {
						r.push(`腹部的一阵轻微酥痒提醒你，你正处于受孕期。`);
					}
				}
			} else if (eventSlave.dick === 4) {
				if (V.PC.vagina !== -1) {
					if (V.PC.newVag === 1) {
						r.push(`当${he}将${his}的大鸡巴滑入你的`);
						if (V.PC.vagina === 0) {
							r.push(`阴道，<span class="virginity loss">撕裂你的处女膜。</span>`);
							V.PC.vagina++;
						} else {
							r.push("vagina.");
						}
					} else if (V.PC.career === "escort") {
						r.push(`当${his}的大鸡巴滑入你被撑开的`);
						if (V.PC.vagina === 0) {
							r.push(` pussy, <span class="virginity loss">撕裂你的处女膜。</span>`);
							V.PC.vagina++;
						} else {
							r.push("小穴。");
						}
						r.push(`${He}要是再宽一点就好了，但至少你能感觉到${him}。`);
					} else if (V.PC.counter.birthsTotal >= 10) {
						r.push(`当${his}的大鸡巴滑入你被撑开的`);
						if (V.PC.vagina === 0) {
							r.push(` pussy, <span class="virginity loss">撕裂你的处女膜。</span>`);
							V.PC.vagina++;
						} else {
							r.push("小穴。");
						}
						r.push(`${He}要是能再宽一点就好了，但至少在你的孩子们肆虐之后，你还能感觉到${him}。`);
						if (canImpreg(V.PC, eventSlave)) {
							r.push(`腹部的一阵轻微酥痒提醒你，你正处于受孕期。`);
						}
					} else if (V.PC.career === "servant") {
						r.push(`当${his}的大鸡巴滑入你被用过的`);
						if (V.PC.vagina === 0) {
							r.push(` pussy, <span class="virginity loss">撕裂你的处女膜。</span>`);
							V.PC.vagina++;
						} else {
							r.push("小穴。");
						}
						r.push(`${He}的大小正好让你想起你的主人。`);
						if (canImpreg(V.PC, eventSlave)) {
							r.push(`腹部的一阵轻微酥痒提醒你，你正处于受孕期。`);
						}
					} else if (V.PC.counter.birthsTotal > 2) {
						r.push(`你因为生过多个孩子而变得相当松弛，所以 ${his} 的大阴茎令人欢迎。`);
						if (V.PC.vagina === 0) {
							r.push(`感觉，即使在<span class="virginity loss">撕裂你的处女膜之后。</span>`);
							V.PC.vagina++;
						} else {
							r.push("feeling.");
						}
					} else if (V.PC.career === "gang" || V.PC.career === "celebrity" || V.PC.career === "wealth") {
						r.push(`你愉悦地呻吟，随着${he}把${his}的大鸡巴滑入你的`);
						if (V.PC.vagina === 0) {
							r.push(` pussy, <span class="virginity loss">撕裂你的处女膜</span>和`);
							V.PC.vagina++;
						} else {
							r.push("pussy,");
						}
						r.push(`把你撑到极限。`);
					} else {
						r.push(`你扭动着身体，${he}将${his}的大鸡巴滑进你紧窄的`);
						if (V.PC.vagina === 0) {
							r.push(`阴道，<span class="virginity loss">撕裂你的处女膜,</span>`);
							V.PC.vagina++;
						} else {
							r.push("pussy,");
						}
						r.push(`那种感觉让你因快感和些许疼痛而颤抖。${He}给你机会适应${his}的尺寸，然后再继续。`);
					}
				} else {
					r.push(`当你感觉到${him}时，你扭动着身体`);
					if (V.PC.anus === 0) {
						r.push(`<span class="virginity loss">夺走你的肛交处女膜</span>并`);
						V.PC.anus++;
					}
					r.push(`将${his}的大鸡巴滑入你紧窄的后穴，那种感觉让你因快感和些许疼痛而颤抖。${He}给你时间适应${his}的尺寸，然后才继续。`);
					if (V.PC.dick !== 0) {
						r.push(`Your erection firmly`);
						if (V.PC.belly >= 10000) {
							r.push(`顶入你小腹的下方，`);
						} else {
							r.push(`从你身下伸出，`);
						}
						r.push(`因${his}的阴茎挑逗你的前列腺而过度刺激。`);
					}
					if (canImpreg(V.PC, eventSlave) && V.PC.mpreg) {
						r.push(`腹部的一阵轻微酥痒提醒你，你正处于受孕期。`);
					}
				}
			} else if (eventSlave.dick === 5) {
				if (V.PC.vagina !== -1) {
					if (V.PC.newVag === 1) {
						r.push(`You shudder with`);
						if (V.PC.vagina === 0) {
							r.push(`痛苦而愉悦，${his}那根可观的阴茎<span class="virginity loss">撕裂你的处女膜</span>，并`);
							V.PC.vagina++;
						} else {
							r.push(`${his}那根傲人的阴茎带来的愉悦 `);
						}
						r.push(`stretches you perfectly.`);
					} else if (V.PC.career === "escort") {
						r.push(`你愉悦地颤抖，随着${his}那根令人赞叹的鸡巴滑入你被撑开的`);
						if (V.PC.vagina === 0) {
							r.push(`阴道 <span class="virginity loss"> 撕裂你的处女膜。</span>`);
							V.PC.vagina++;
						} else {
							r.push("小穴。");
						}
						r.push(`满足你需要很多，而 ${he} 没有让你失望。`);
					} else if (V.PC.counter.birthsTotal >= 10) {
						r.push(`你愉悦地颤抖，随着${his}那根令人赞叹的鸡巴滑入你被撑开的`);
						if (V.PC.vagina === 0) {
							r.push(`阴道 <span class="virginity loss"> 撕裂你的处女膜。</span>`);
							V.PC.vagina++;
						} else {
							r.push("小穴。");
						}
						r.push(`即使在你阴道的这种状态下，${he}也能完全且完美地填满你。`);
						if (canImpreg(V.PC, eventSlave)) {
							r.push(`腹部的一阵轻微酥痒提醒你，你正处于受孕期。`);
						}
					} else if (V.PC.career === "servant") {
						r.push(`你愉悦地颤抖，随着${his}那根令人赞叹的鸡巴滑入你已被使用过的`);
						if (V.PC.vagina === 0) {
							r.push(`阴道 <span class="virginity loss"> 撕裂你的处女膜。</span>`);
							V.PC.vagina++;
						} else {
							r.push("小穴。");
						}
						r.push(`${He}的比你的主人当年的还要大，而且顶得每一处都恰到好处。`);
						if (canImpreg(V.PC, eventSlave)) {
							r.push(`腹部的一阵轻微酥痒提醒你，你正处于受孕期。`);
						}
					} else if (V.PC.counter.birthsTotal > 2) {
						if (V.PC.vagina === 0) {
							r.push(`${He}<span class="virginity loss">撕裂了你的处女膜。</span>`);
							V.PC.vagina++;
						}
						r.push(`生了多个孩子后，你已经变得相当松弛，但你仍觉得 ${his} 那惊人的阴茎大得几乎令人不适。`);
					} else if (V.PC.career === "gang" || V.PC.career === "celebrity" || V.PC.career === "wealth") {
						r.push(`当${he}把${his}那根惊人的阴茎推进你的……时，你痛爽交加地尖叫起来`);
						if (V.PC.vagina === 0) {
							r.push(`阴道 <span class="virginity loss"> 撕裂你的处女膜，</span>`);
							V.PC.vagina++;
						} else {
							r.push("pussy,");
						}
						r.push(`把你撑得超出了极限。${He} 给你机会在继续之前适应 ${his} 的尺寸。`);
					} else {
						r.push(`你咬紧牙关，${he}把${his}可观的阴茎滑入你紧致的`);
						if (V.PC.vagina === 0) {
							r.push(`阴道 <span class="virginity loss"> 撕裂你的处女膜，</span>`);
							V.PC.vagina++;
						} else {
							r.push("pussy,");
						}
						r.push(`把你撑得相当开。${He}让你有机会在继续之前适应${his}的尺寸。`);
					}
				} else {
					r.push(`你咬紧牙关，感到 ${him}`);
					if (V.PC.anus === 0) {
						r.push(`<span class="virginity loss">撕裂你的处女括约肌</span>并`);
						V.PC.anus++;
					}
					r.push(`将${his}令人印象深刻的阴茎滑入你紧绷的臀部，让你感到极大的拉伸。你将手放在下腹部，感受到${his}阴茎在你体内深处的隆起。${He}给你一点时间适应${his}的尺寸，然后再继续，尽管这不会帮上什么忙。`);
					if (V.PC.dick !== 0) {
						r.push(`Your erection firmly`);
						if (V.PC.belly >= 10000) {
							r.push(`顶入你小腹的下方，`);
						} else {
							r.push(`从你身下伸出，`);
						}
						r.push(`因${his}的阴茎挑逗你的前列腺而过度刺激。`);
					}
					if (canImpreg(V.PC, eventSlave) && V.PC.mpreg) {
						r.push(`腹部的一阵轻微酥痒提醒你，你正处于受孕期。`);
					}
				}
			} else if (eventSlave.dick === 6) {
				if (V.PC.vagina !== -1) {
					if (V.PC.newVag === 1) {
						r.push(`You shudder with`);
						if (V.PC.vagina === 0) {
							r.push(`痛苦而快慰，${his}那根巨大的阴茎<span class="virginity loss">彻底摧毁你的处女膜</span>，并`);
							V.PC.vagina++;
						} else {
							r.push(`${his} 巨大阴茎带来的铺天盖地的快感 `);
						}
						r.push(`将你彻底填满。`);
					} else if (V.PC.career === "escort") {
						r.push(`你愉悦地呻吟，随着${his}巨大的鸡巴完全填满你被撑开的`);
						if (V.PC.vagina === 0) {
							r.push(`阴道 <span class="virginity loss"> 毁灭你的处女膜。</span>`);
							V.PC.vagina++;
						} else {
							r.push("小穴。");
						}
						r.push(`你隔着裆部的隆起轻轻抚摸${his}的阴茎。`);
					} else if (V.PC.counter.birthsTotal >= 10) {
						r.push(`你愉悦地呻吟，随着${his}巨大的鸡巴完全填满你被撑开的`);
						if (V.PC.vagina === 0) {
							r.push(`阴道 <span class="virginity loss"> 毁灭你的处女膜。</span>`);
							V.PC.vagina++;
						} else {
							r.push("小穴。");
						}
						r.push(`你隔着裆部的隆起轻轻抚摸${his}的阴茎。`);
						if (canImpreg(V.PC, eventSlave)) {
							r.push(`腹部的一阵轻微酥痒提醒你，你正处于受孕期。`);
						}
					} else if (V.PC.career === "servant") {
						r.push(`当 ${his} 巨大的肉棒撑开你已被使用过的`);
						if (V.PC.vagina === 0) {
							r.push(`阴道 <span class="virginity loss"> 毁灭你的处女膜。</span>`);
							V.PC.vagina++;
						} else {
							r.push("小穴。");
						}
						r.push(`${He} 远比你主人曾经的还要大。`);
						if (canImpreg(V.PC, eventSlave)) {
							r.push(`腹部的一阵轻微酥痒提醒你，你正处于受孕期。`);
						}
					} else if (V.PC.counter.birthsTotal > 2) {
						if (V.PC.vagina === 0) {
							r.push(`${He} <span class="virginity loss">痛苦地彻底摧毁了你的处女膜。</span>`);
							V.PC.vagina++;
						}
						r.push(`生了几个孩子后你可能相当松弛，但${his}的巨大阴茎大得让人不舒服。`);
					} else if (V.PC.career === "gang" || V.PC.career === "celebrity" || V.PC.career === "wealth") {
						r.push(`你咬紧牙关，${he}把${his}巨大的阴茎推进你的`);
						if (V.PC.vagina === 0) {
							r.push(`阴道， <span class="virginity loss"> 毁灭你的处女膜，</span>`);
							V.PC.vagina++;
						} else {
							r.push("pussy,");
						}
						r.push(`努力忍受被如此痛苦地过度撑开。${He} 给你机会先适应 ${his} 的尺寸再继续，不过这也不会有多大帮助。`);
					} else {
						r.push(`你尖叫起来，${he}把${his}巨大的阴茎硬塞进你过紧的`);
						if (V.PC.vagina === 0) {
							r.push(`阴道，<span class="virginity loss">摧毁你的处女膜</span>和`);
							V.PC.vagina++;
						} else {
							r.push("pussy,");
						}
						r.push(`几乎把你撑坏。${He} 考虑抽身退出，但你拍了拍下腹部的鼓起，催促 ${him} 继续。${He} 尽 ${his} 最大努力让你舒服些，不过这也帮不上多大忙。`);
					}
				} else {
					r.push(`你尖叫起来，${he}把${his}巨大的阴茎硬塞进你过紧的`);
					if (V.PC.anus === 0) {
						r.push(`后部 <span class="virginity loss"> 撑破你未经人事的括约肌 </span> 并`);
						V.PC.anus++;
					} else {
						r.push(`rear,`);
					}
					r.push(`几乎把你撑坏。${He} 考虑抽身退出，但你拍了拍下腹部的鼓起，催促 ${him} 继续。${He} 尽 ${his} 最大努力让你舒服些，不过这也帮不上多大忙。`);
					if (V.PC.dick !== 0) {
						r.push(`Your erection firmly`);
						if (V.PC.belly >= 10000) {
							r.push(`顶入你小腹的下方，`);
						} else {
							r.push(`从你身下伸出，`);
						}
						r.push(`因${his}的阴茎挑逗你的前列腺而过度刺激。`);
					}
					if (canImpreg(V.PC, eventSlave) && V.PC.mpreg) {
						r.push(`腹部的一阵轻微酥痒提醒你，你正处于受孕期。`);
					}
				}
			} else if (eventSlave.dick === 7) {
				let bigDick ="";
				if (eventSlave.dick === 7) {
					bigDick = "gigantic dick";
				} else if (eventSlave.dick === 8) {
					bigDick = "titanic dick";
				} else if (eventSlave.dick === 9) {
					bigDick = "absurd dick";
				} else if (eventSlave.dick === 10) {
					bigDick = "inhuman dick";
				} else {
					bigDick = "hypertrophied dick";
				}
				if (V.PC.vagina !== -1) {
					if (V.PC.newVag === 1) {
						r.push(`你几乎因为`);
						if (V.PC.vagina === 0) {
							r.push(`痛楚与快感交织，${his} ${bigDick} <span class="virginity loss">撕裂你的处女膜</span>，并`);
							V.PC.vagina++;
						} else {
							r.push(`当${his} ${bigDick}时的快感`);
						}
						r.push(`测试你的新阴道。`);
					} else if (V.PC.career === "escort") {
						r.push(`你愉悦地流着口水，${his} ${bigDick}完全填满了你被撑开的`);
						if (V.PC.vagina === 0) {
							r.push(`深处，<span class="virginity loss">擦破你的处女膜。</span>`);
							V.PC.vagina++;
						} else {
							r.push("depths.");
						}
						r.push(`你隔着裆部的隆起轻轻抚摸${his}的阴茎。`);
					} else if (V.PC.counter.birthsTotal >= 10) {
						r.push(`你愉悦地流着口水，${his} ${bigDick}完全填满了你被撑开的`);
						if (V.PC.vagina === 0) {
							r.push(`阴道 <span class="virginity loss"> 擦伤你的处女膜。</span>`);
							V.PC.vagina++;
						} else {
							r.push("小穴。");
						}
						r.push(`你的子宫颈愉快地亲吻着${his}阴茎的顶端，渴望更深入地认识它。`);
						if (canImpreg(V.PC, eventSlave)) {
							r.push(`你忍不住像发情的母狗一样，扭动身体对抗体内的怪物。`);
						}
					} else if (V.PC.career === "servant") {
						r.push(`你因愉悦而呻吟，当${his}${bigDick}将你使用过的阴道拉伸到极限时`);
						if (V.PC.vagina === 0) {
							r.push(`极限，<span class="virginity loss">刮破你的处女膜。</span>`);
							V.PC.vagina++;
						} else {
							r.push("极限。");
						}
						r.push(`${He}的这根鸡巴比你的主人曾经拥有的那根大得多，但一开始就很难为它找到对手。`);
						if (canImpreg(V.PC, eventSlave)) {
							r.push(`肚子中一种明显的饥饿感提醒你你已经可以生育了，你扭动着臀部，像发情的母狗一样。`);
						}
					} else if (V.PC.counter.birthsTotal > 2) {
						if (V.PC.vagina === 0) {
							r.push(`${He} <span class="virginity loss">痛苦地毁掉了你的处女膜。</span>`);
							V.PC.vagina++;
						}
						r.push(`你已经有过多个孩子，${his} ${bigDick}感觉就像反向分娩。`);
					} else if (V.PC.career === "gang" || V.PC.career === "celebrity" || V.PC.career === "wealth") {
						r.push(`你差点咬碎牙齿，因为${he}把${his} ${bigDick}推入你的`);
						if (V.PC.vagina === 0) {
							r.push(`阴道，<span class="virginity loss">摧毁你的处女膜,</span>`);
							V.PC.vagina++;
						} else {
							r.push("pussy,");
						}
						r.push(`努力承受着几乎要被撕裂的感觉。${He}给你机会适应${his}的尺寸后再继续，虽然这没什么用。`);
					} else {
						r.push(`当${he}强行将${his} ${bigDick}塞入你过紧的`);
						if (V.PC.vagina === 0) {
							r.push(`处女膜，<span class="virginity loss">撕裂你的处女膜，</span>和`);
							V.PC.vagina++;
						} else {
							r.push("pussy,");
						}
						r.push(`在抵达你的子宫颈之前就几乎要把你撑坏。${He}考虑抽回去，但${he}把你塞得如此满，你的阴道不肯放开已经含住的东西。终于适应了卡在体内的那团巨物后，你赞许地拍了拍下腹部的隆起，催促${him}继续。花了一些时间才充分湿润到能承受${him}，但这种感觉难以想象。`);
					}
				} else {
					r.push(`当${he}强行将${his} ${bigDick}塞入你过紧的`);
					if (V.PC.anus === 0) {
						r.push(`后方，<span class="virginity loss">痛苦地撑开你未经人事的括约肌</span>并`);
						V.PC.anus++;
					} else {
						r.push(`rear,`);
					}
					r.push(`威胁着要毁掉你。${He} 考虑着抽出去，但 ${he} 把你填得如此彻底，你的肛门不肯放开 ${him}。终于适应了卡在体内的巨物后，你赞许地拍了拍下腹的隆起，催促 ${him} 继续。花了一些时间才充分热起来以承受 ${him}，但那种感觉难以想象。`);
					if (V.PC.dick !== 0) {
						r.push(`Your erection firmly`);
						if (V.PC.belly >= 10000) {
							r.push(`顶入你小腹的下方，`);
						} else {
							r.push(`从你身下伸出，`);
						}
						r.push(`因${his}的阴茎挤压你的前列腺而过度刺激。`);
					}
					if (canImpreg(V.PC, eventSlave) && V.PC.mpreg) {
						r.push(`肚子中一种明显的饥饿感提醒你你已经可以生育了，你扭动着臀部，像发情的母狗一样。`);
					}
				}
			}
			r.push(`${He}温柔地 fucking 你,`);
			if (eventSlave.balls > 8) {
				r.push(`${his}过大的睾丸随着每一次抽插拍打着你的大腿，`);
			}
			r.push(`确保你尽可能地享受${his}的阴茎。你高潮了。`);
			if (V.PC.dick !== 0) {
				r.push(r.pop() + `，将自己的精液喷溅在地板上`);
			}
			r.push(`当 ${he} 射在里面时，引得发情的 ${girl} 倒吸一口气。${He} 为射在你体内而连连道歉，但在 ${he} 帮忙清理干净并扶你回到办公桌后，一切都被原谅了。工作时，你忍不住偷瞄 ${his} 重新勃起的阴茎。${He} 眨了眨眼`);
			if (!canTalk(eventSlave)) {
				r.push(`而<span class="trust inc">一有机会就恳切地请求</span>再来更多。`);
			} else {
				r.push(`而<span class="trust inc">诚恳地问道，</span>`);
				r.push(Spoken(eventSlave, `"还想再来点吗，${Master}？"`));
			}
			eventSlave.trust += 4;
			if (V.PC.vagina !== -1) {
				seX(eventSlave, "penetrative", V.PC, "vaginal");
			} else {
				seX(eventSlave, "penetrative", V.PC, "anal");
			}
			tryKnockMeUp(V.PC, 20, 2, eventSlave);
			return r;
		}
	}
};
