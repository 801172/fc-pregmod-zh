App.Events.RESSGorging = class RESSGorging extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
		];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canMove,
				canTalk,
				canHear,
				canTaste,
				s => s.trust >= -95,
				s => s.devotion < 70,
				s => s.behavioralFlaw === "gluttonous",
				s => s.belly <= 1000
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, himself
		} = getPronouns(eventSlave);
		const {
			heA, hisA
		} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		const {title: Master} = getEnunciation(eventSlave);
		const home = V.arcologies[0];

		eventSlave.inflation = 1;
		eventSlave.inflationMethod = 1;
		eventSlave.inflationType = "food";
		SetBellySize(eventSlave);

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		r.push(
			`当夜幕降临${home.name}，你发现自己无法入睡，于是决定在顶层公寓里漫步，整理思绪。生态建筑总是充满生机，尤其是在夜晚，但当你靠近厨房时，一阵不寻常的吞咽声夹杂着偶尔的呻吟盖过了其他声响。不出所料，你看到了那个贪吃的`,
			contextualIntro(V.PC, eventSlave, true), `拼命喝下尽可能多的液态奴隶食物，${he}几乎要把能喝的都喝光了。你问${V.assistant.name}，${he}究竟是怎么让分配器无视系统本应追踪的单次供应量限制，一直不停地往外输送食物的。`
		);

		if (V.assistant.personality === 1) {
			r.push(`“过去一周那台喂食器一直有些问题，但合适的技术人员一直没空，”${heA}解释道，“它还能用，所以彻底禁用似乎没必要。”`);
		} else {
			r.push(`“那个喂食器过去几天一直故障，但合适的技术人员一直没空，”${heA}说道。“由于它在用餐时仍能发挥作用，关停它被视为低效。”`);
		}
		r.push(`当${V.assistant.name}继续处理${hisA}的监管事务时，你把注意力重新转向那些响亮噪音的来源——它们充斥着食堂，并在走廊里回荡。`);

		App.Events.addParagraph(node, r);
		r = [];

		if (V.cockFeeder === 1) {
			r.push(`${eventSlave.slaveName} 跪在地板上，热切地摆弄着阳具分配器。${His} ${eventSlave.lips > 50 ? "plush" : ""} 的嘴唇紧紧裹住那根杆，随着 ${he} 一边猛烈吸吮一边揉着 ${his} 日渐隆起的肚子，发出响亮的吮吸声。`);
		} else {
			r.push(`${eventSlave.slaveName} 跪在椅子上，${his} ${eventSlave.lips > 50 ? "plush" : ""} 的嘴唇紧紧裹住食物分配器的喷嘴。${He} 一边猛烈吸吮，一边揉着 ${his} 日渐隆起的肚子。`);
		}

		r.push(`${him}发出一声大声的呻吟，你把这当作靠近${him}的信号。${He}正全神贯注地往${himself}里塞东西，以至于${he}没有${canSee(eventSlave) ? `notice your presence` : `hear you approaching`} 直到你在 ${him} 周围由溢出的食物和汗水汇成的水洼上滑了一跤、被迫稳住自己，${he} 随即突然转向你，双颊因塞满食物而鼓起${eventSlave.trust < 20 ? ` and fear flashing across ${his} 脸上。` : `.`}`);

		App.Events.addParagraph(node, r);
		r = [];

		if (eventSlave.devotion < -20 && eventSlave.trust > 20) {
			if (eventSlave.trust > 95) {
				r.push(`${He}停下来冲你咧嘴一笑，怀疑你愿意停下${him}，然后继续吞下${his}胃能容纳的尽可能多的奴隶食物。`);
			} else if (eventSlave.trust > 50) {
				r.push(`${His} eyes meet yours, but ${he} doesn't cease ${his} feasting; ${he}'很舒适，还有空间容纳更多，而且很确定你不会停下 ${him}.`);
			} else {
				r.push(`${His} eyes meet yours, but ${he} doesn't cease ${his} feasting; ${he} 决心通过暴食来试探你的极限 ${himself} as much as possible before ${he} 最终难免会被从喂食器旁移开。`);
			}
		} else if (eventSlave.trust < -50) {
			r.push(`${He}试图迅速起身，恐惧笼罩着${his}的脸。然而，${his}笨重的肚子妨碍了${his}的动作，在${his}的匆忙中，${he}滑倒在奴隶食物的水洼里。${He}迅速在你面前俯伏${himself}，乞求你的原谅。`);
		} else if (eventSlave.devotion > 50) {
			r.push(Spoken(eventSlave, `“${Master}！我当时只是太${eventSlave.energy > 80 ? "horny" : "hungry"}了，我不知道自己是怎么了。我只是需要感受自己的肚子在变大……”`), ` ${he} ${eventSlave.trust > 50 ? "" : "nervously"}一边解释，一边继续挑逗${his}膨胀的身躯。${He}肯定已经在食堂待了一阵子，因为${his}说话时，${he}肿胀的肚子微微晃动。`);
		} else if (eventSlave.devotion > 20) {
			r.push(Spoken(eventSlave, `“${Master}！我不知道自己是怎么了！”`), ` ${he} ${eventSlave.trust > 50 ? "" : "nervously"}一边继续按摩${his}膨胀的身躯，一边惊呼道，等着看你会如何反应。${He}肯定已经在食堂待了一阵子，因为${his}说话时，${he}肿胀的肚子微微晃动。`);
		} else {
			r.push(`${He}试图迅速起身，恐惧笼罩着${his}的脸庞，却在${his}的重压下踉跄不稳。${his}笨重的腹部阻碍了${his}的动作，${he}只好狼狈地将${himself}撑在喂食器上，好让${himself}保持直立。`);
		}

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`强迫 ${him} 达到高潮`, orgasm),
			((canDoAnal(eventSlave) || canDoVaginal(eventSlave)) && eventSlave.devotion < -20 && eventSlave.trust > 20)
				? new App.Events.Result(`用机器串烤${him}`, fuck, fuckNote())
				: new App.Events.Result(),
			new App.Events.Result(`因${his}的贪吃惩罚${him}`, punish),
			new App.Events.Result(`无视 ${him} 并继续睡觉`, ignore)
		]);

		function fuckNote() {
			if (canDoVaginal(eventSlave) && (eventSlave.vagina === 0)) {
				return `此选项将夺走${his}的童贞`;
			} else if (!canDoVaginal(eventSlave) && canDoAnal(eventSlave) && (eventSlave.anus === 0)) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
			return null;
		}

		function orgasm() {
			r = [];
			r.push(`你从储物柜里拿起一根捆绑绳；如果${he}想看到${his}的腹部变大，那么${he}必须正确地去做。`);
			if (eventSlave.devotion < -20 && eventSlave.trust > 20) {
				r.push(`${eventSlave.slaveName}没有察觉到危险，便继续进食，只在你把${him}固定住时停下来瞪了你一眼，但随着流质食物开始流动 `);
			} else {
				r.push(`${eventSlave.slaveName}睁大眼睛看着你，你固定住${him}，恢复液态食物的回流`);
			}
			r.push(`进入 ${his} 的肠道。当 ${he} 对着喂食器呻吟时，你抚摸着逐渐鼓胀的隆起 ${V.cockFeeder === 1 ? `planted deep inside ${his} 喉咙。` : `pinned firmly to ${his} 脸上。`}`);
			if (eventSlave.boobs > 15000) {
				r.push(`${His}的巨乳在${his}的膝盖上摇晃`);
			} else if (eventSlave.boobs >= 3000) {
				r.push(`${His}的巨乳上下晃动`);
			} else if (eventSlave.boobs >= 300) {
				r.push(`${His}的乳房上下摆动`);
			} else {
				r.push(`${His} chest heaves`);
			}

			r.push(`当${he}努力用${his}的鼻子呼吸时，食物仍在不断灌入${his}的喉咙。你走进食堂时看到的${his}腹部那点微微隆起，如今向前鼓胀起来，随着一份又一份食物被泵入这个被撑大的器官，里面翻搅着、咕噜作响。当喂食系统提醒你已有近两加仑食物被强行灌入${eventSlave.slaveName}时，${his} ${canSee(eventSlave) ? "eyes roll back" : "head whips back"}朝向天花板`);
			if (eventSlave.vagina >= 0) {
				r.push(`and vaginal fluids`);
				if (eventSlave.dick > 0) {
					r.push(`and cum`);
				}
				r.push(`洒入${him}下方的混合物中。`);
			} else if (eventSlave.dick > 0) {
				r.push(`而 ${his} 的精液与地上的洒落食物混合在一起。`);
			} else {
				r.push(`当${he}在高潮中颤抖时。`);
			}

			if (eventSlave.devotion < -20 && eventSlave.trust > 20) {
				r.push(`${He}示意你继续；${his}的肚子也许已经绷得像鼓一样紧，但${he}仍然渴望更多。`);
			} else if (eventSlave.trust < -50) {
				r.push(`${He}开始猛烈挣扎，试图对抗将${him}绑在椅子上的束缚，因为${his}的胃已经达到极限；${his}塞满食物的腹部表面已经绷得发痛。`);
			} else if (eventSlave.devotion > 50) {
				if (eventSlave.trust > 50) {
					r.push(`${He}呻吟着要求更多食物来填满${himself}，还俏皮地在${his}椅子上弹跳，惹得${his}紧绷的胃发出愤怒的声响。${He}对${his} ${Master}足够信任，任由你为所欲为，即使${his}的肚子愈发鼓胀，被食物撑得紧绷。`);
				} else {
					r.push(`${He}开始呻吟，因为${his}的胃已经撑到极限；${his}塞满食物的肚子表面已经变得令人愉悦地紧绷。`);
				}
			} else if (eventSlave.devotion > 20) {
				r.push(`${He} 耐心地坐着，直到${his}的胃达到极限；${his}塞满食物的腹部表面绷得越来越紧。`);
			} else if (eventSlave.trust < 20 && eventSlave.devotion > -20) {
				r.push(`${He}呜咽着，因为${his}的胃已经撑到极限；${his}塞满食物的肚皮表面绷得生疼。`);
			} else {
				r.push(`${He} 不舒服地呻吟着，因为 ${his} 的胃已经撑到极限；${his} 塞满食物的肚子表面绷得生疼。`);
			}

			r.push(`你对${his}暴食的接纳体现在${his} <span class="trust inc">愿意信任你。</span>`);
			if ((eventSlave.devotion >= -20 && eventSlave.trust <= 20) || (eventSlave.trust >= -50)) {
				r.push(`被你照料而经历如此惊人的高潮，<span class="devotion inc">让${him}更加靠近你，</span>即使${he}第二天会有点疼痛。`);
				eventSlave.devotion += 2;
			}
			if (FutureSocieties.isActive('FSHedonisticDecadence')) {
				r.push(`${He}${canSee(eventSlave) ? "glances down at" : "runs a hand over"}着他饱胀的肚子，想象着人们会如何<span class="devotion inc">钦佩</span>你正赋予${him}的不断膨胀的身形。`);
				eventSlave.devotion += 2;
			} else if (FutureSocieties.isActive('FSSlimnessEnthusiast')) {
				r.push(`然而，${he}很快意识到${he}对${his}的身体做了什么，${his}脸上的幸福很快被<span class="devotion dec">轻蔑</span>取代，因为${he}自我辩解说，社会如今会因${his}臃肿的身形而评判${him}，这都是你的错。`);
				eventSlave.devotion -= 5;
			}
			eventSlave.trust += 5;

			eventSlave.inflation = 3;
			SetBellySize(eventSlave);
			App.Events.refreshEventArt(eventSlave);
			return r;
		}

		function fuck() {
			r = [];
			r.push(`如果${eventSlave.slaveName}想无视你，专注于塞满${his}喉咙的肉棒，那你就顺势接受${his}扭动的臀部，把${his}的后穴也填满。${His}抗议的尖叫很快化为快感的呻吟，同时`);
			if (canDoVaginal(eventSlave)) {
				if (eventSlave.vagina === 0) {
					r.push(`${his}<span class="virginity loss">处子小穴逐渐习惯了${his}${getWrittenTitle(eventSlave)}的肉棒，</span>同时一直被`);
					eventSlave.vagina++;
				} else {
					r.push(`你猛烈撞击${him}，力度足以让${him}`);
				}
			} else {
				if (eventSlave.anus === 0) {
					r.push(`${his} <span class="virginity loss">未经人事的后穴逐渐习惯了${his} ${getWrittenTitle(eventSlave)}的肉棒，</span>同时一直被养着`);
					eventSlave.anus++;
				} else {
					r.push(`你猛力抽插${his}的屁股，力道足以让${him}`);
				}
			}
			r.push(`被按在喂食器上。你伸手向下，稳住那不断鼓胀的隆起，以免${him}在${his}的身体因你的顶撞而愈发摇晃时倒下。你走进食堂时看到的${his}腹部那点微隆，此刻正向前鼓胀起来，随着一份又一份食物被泵入被撑大的器官，翻搅着、咕噜作响。当喂食系统提醒你已有将近两加仑食物被强行灌入${eventSlave.slaveName}时，你感到`);
			if (canDoVaginal(eventSlave)) {
				r.push(`${him} clench down`);
			} else {
				r.push(`${his} anus clench`);
			}
			r.push(`在昏倒之前达到高潮，倒在 ${his} 紧绷如鼓的腹部，那里积聚着食物和性液体的混合物。`);

			r.push(`${eventSlave.slaveName}醒来，挣扎着想把${himself}扶正，却被吃下的那么多食物压得沉重，结果撞倒了一把拖把。${He}抱怨${he}不得不清理的狼藉，但你让${him}明白了${his}在顶层公寓等级体系中的恰当位置，使${his}的反抗稍微减弱。`);

			if (FutureSocieties.isActive('FSHedonisticDecadence')) {
				r.push(`${He} ${canSee(eventSlave) ? "glances down at" : "runs a hand over"}自己撑得鼓胀的肚子，明白你只让${him}继续吃，是因为<span class="devotion inc">这就是你想让${him}呈现的样子。</span>`);
				eventSlave.devotion += 2;
			} else if (FutureSocieties.isActive('FSSlimnessEnthusiast')) {
				r.push(`然而，${he}很快意识到${he}对${his}的身体做了什么，而${he}对你养成的任何顺从，都迅速被<span class="devotion dec">新生的仇恨</span>取代，因为${he}合理化地认为，社会如今会因为${his}臃肿的身材而评判${him}，这都是你的错。`);
				eventSlave.devotion -= 7;
			}

			eventSlave.devotion += 5;
			if (canDoVaginal(eventSlave)) {
				r.push(VCheck.Vaginal(eventSlave, 1));
			} else {
				r.push(VCheck.Anal(eventSlave, 1));
			}
			eventSlave.inflation = 3;
			SetBellySize(eventSlave);
			App.Events.refreshEventArt(eventSlave);
			return r;
		}

		function punish() {
			r = [];
			r.push(`你不能让你的奴隶不听话、贪吃`);
			if (FutureSocieties.isActive('FSHedonisticDecadence')) {
				r.push(`猪猡，即使你的社会已经采纳了鼓励这种行为的堕落生活方式。`);
			} else if (FutureSocieties.isActive('FSSlimnessEnthusiast')) {
				r.push(`霸占，尤其是当你的奴隶在这个过程中毁掉自己的身体时。`);
			} else {
				r.push(`霸占着，现在正是解决这个问题的最佳时机。`);
			}
			r.push(`你强迫${him}为你口交，直到牙关紧闭，${his}的脸上因<span class="health dec">疲惫和不适</span>而泪流满面。`);
			if (V.PC.dick > 0 || V.PC.vagina >= 0) {
				r.push(`每次你射精进入${his}的嘴里，你都会迫使${him}把它吐出来；`);
				if (V.PC.vagina >= 0) {
					seX(eventSlave, "oral", V.PC, "vaginal", 5);
				} else {
					seX(eventSlave, "oral", V.PC, "penetrative", 5);
				}
				seX(eventSlave, "oral", V.PC, "penetrative", 5);
			} else {
				r.push(`你狠狠地 fucks ${his} 的嘴，甚至强迫 ${him} 不间断地深喉你的大 strapon，`);
				seX(eventSlave, "oral", V.PC, "penetrative", 10);
			}
			r.push(`${he} 将 <span class="devotion dec">无法从这次经历中获得任何快感。</span>`);
			if (eventSlave.diet === "fattening" || eventSlave.weight > 30) {
				r.push(`作为进一步的惩罚，你命令${V.assistant.name}去<span class="noteworthy">立即让${him}节食</span>，以结束${his}的习惯。`);
				eventSlave.diet = "restricted";
			}
			r.push(`用餐时，你注意到${eventSlave.slaveName}确保严格遵守规则，看来你的<span class="trust dec">教训</span>已经牢牢印在${him}心里。`);
			eventSlave.trust -= 5;
			eventSlave.devotion -= 2;
			healthDamage(eventSlave, 3);
			deflate(eventSlave);
			return r;
		}

		function ignore() {
			r = [];
			r.push(`You have seen enough and don't have the time, nor the energy to deal with this, so you return to bed. You manage to wake up early the next day and make some extra profits with your heightened productivity, but your good spirits are soured that evening when you see ${eventSlave.slaveName} ${canWalk(eventSlave) ? `waddle past your office door with ${his} taut, food-bloated belly leading the way` : `scrape past your office door with ${his} taut, food-bloated belly dragging along beneath ${him}`}.`);

			if (FutureSocieties.isActive('FSHedonisticDecadence')) {
				r.push(`一个<span class="devotion inc">微笑</span>照亮了${his}的脸，${he}对于<span class="trust inc">得知${he}已被允许尽情暴食${himself}，</span>并且${his}的暴食只会让${him}在你这个纵容的社会中更受欢迎而感到欣喜。${eventSlave.slaveName}对于${his}鼓胀得厉害的肚子被人欣赏感到高兴，当${he}履行${his}职责时也是如此。${He}今天过得相当不错，正前往厨房，好让明天也过得不错。`);
				if (eventSlave.devotion > 50 && canSee(eventSlave) && canWalk(eventSlave)) {
					r.push(`当${eventSlave.slaveName}走过敞开的门时，${he}发现你正欣赏${his}鼓胀的身形。摆出一个姿势，${he} ${hasBothArms(eventSlave) ? `locks ${his} 双手伸到他肚子下面，晃了晃,` : `bounces on ${his} heels,`} 朝你眨眼，同时 ${his} 装满食物的肚子里传出一阵咕噜哗啦的声响。`);
				}
				eventSlave.devotion += 2;
				eventSlave.trust += 7;
				cashX(5000, "event");
			} else if (FutureSocieties.isActive('FSSlimnessEnthusiast')) {
				r.push(`一个 <span class="devotion dec">worried</span> look crosses ${his} features as ${he} 察觉到投向 ${his} 方向的轻蔑与厌恶，既来自你，也来自目前正在服侍你的奴隶。 ${He} 飞快地窜开，急于逃离你的身旁; ${he}'s had <span class="trust dec">plenty of torment thrown ${his} way</span> today already, and so ${he} will spend the night eating away ${his} sorrows.`);
				eventSlave.devotion -= 5;
				eventSlave.trust -= 5;
			} else {
				if (eventSlave.devotion < -20) {
					r.push(`一个狡黠的笑容照亮了${his}的脸，${he}得知${he}暴食${himself}却逃脱惩罚，并且${his}的暴食暂时会<span class="trust inc">不受惩罚</span>，为此而暗自得意。${He}对${himself}哼着歌，${he}则前往厨房去给${himself}填饱肚子。`);
				} else {
					r.push(`${his}的脸上挂着笑容，${he}踏上${his}去厨房的路，<span class="trust inc">享受又一个夜晚</span>，把${himself}喂得饱饱的。`);
				}
				eventSlave.trust += 15;
			}

			eventSlave.inflation = 3;
			SetBellySize(eventSlave);
			App.Events.refreshEventArt(eventSlave);
			return r;
		}
	}
};
