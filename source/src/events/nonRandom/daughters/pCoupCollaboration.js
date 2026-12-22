App.Events.PCoupCollaboration = class PCoupCollaboration extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.collaboration === 1,
			() => getTraitor().type !== "trapper"
		];
	}

	execute(node) {
		let r = [];
		const traitor = getTraitor();
		const traitorActor = traitor.actor;
		const {
			His, He,
			his, he, him
		} = getPronouns(traitorActor ? traitorActor : {pronoun: App.Data.Pronouns.Kind.neutral});

		if (traitorActor !== 0) {
			const pregWeeks = traitor.weeks;
			traitor.weeks = 0;

			WombProgress(traitorActor, pregWeeks, pregWeeks); /* In all cases should be done */
			WombUpdatePregVars(traitorActor);
			if (WombBirthReady(traitorActor, traitorActor.pregData.normalBirth) > 0) { /* normal birth case, partial birthers not supported*/
				traitorActor.preg = 0;
				traitorActor.contraceptives = 1;
				traitorActor.counter.birthsTotal += WombBirthReady(traitorActor, traitorActor.pregData.normalBirth);
				WombFlush(traitorActor);
			} else { /* still pregnant slave */
				traitorActor.preg = WombMaxPreg(traitorActor); /* most ready fetus is a base*/
				traitorActor.pregWeek = WombMaxPreg(traitorActor); /* most ready fetus is a base*/
			}
			SetBellySize(traitorActor); /* In any case it's useful to do.*/
		}

		r.push(`半夜，一种异样的黑暗将你惊醒。你那运转良好的生态建筑里所有正常灯光都熄灭了。主电源已经中断，你在黑暗中摸索着爬到视频监控前，监控靠应急备用电源运行。`);

		App.Events.addParagraph(node, r);
		r = [];

		r.push(`武装叛军正在走廊中肆无忌惮地横冲直撞。`);
		if (V.mercenaries > 0) {
			r.push(`你的雇佣兵营房已被封锁，但从内部监控中可以看到，随着毒气被泵入通风系统，其中有几个人正躺在床上或瘫倒在椅子上。`);
		}
		r.push(`安保无人机正在积极协助叛军。`);
		if (traitorActor !== 0) {
			r.push(`你可以看到`);
			if (traitorActor.bellyPreg >= 100000) {
				r.push(`惊人地怀孕的`);
			} else if (traitorActor.bellyPreg >= 15000) {
				r.push(`怀孕严重的`);
			} else if (traitorActor.bellyPreg >= 10000) {
				r.push(`非常怀孕的`);
			} else if (traitorActor.bellyPreg >= 5000) {
				r.push(`怀孕的`);
			}
			r.push(`${traitorActor.slaveName} 在其中一个直播中,`);
			if (traitor.type === "agent") {
				r.push(`试图破坏一处炸药储备。`);
			} else if (traitor.type === "horror") {
				r.push(`鼓励 ${his} 的战友`);
				if (canTalk(traitorActor)) {
					r.push(`通过喊叫`);
				}
				r.push(`来自后方的线路。`);
			} else if (traitor.type === "defiant") {
				r.push(`鼓励 ${his} 的战友`);
				if (canTalk(traitorActor)) {
					r.push(`通过喊叫`);
				}
				r.push(`and spearheading the charge${(traitorActor.bellyPreg >= 15000) ? ` as best ${he} can` : ""}.`);
			} else {
				r.push(`鼓励${his}这位战友${(canTalk(traitorActor)) ? " with yells" : ""}，当这些都失败时，便以身作则带领他们${(traitorActor.bellyPreg >= 15000) ? ` as best ${he} can` : ""}.`);
			}
		}
		r.push(`在女儿们已经控制的地区，奴隶主正在街头被就地枪决。 "${properTitle()}," ${V.assistant.name} says, "自由之女已经完全控制了所有拱城系统。留在这里。"`);

		App.Events.addParagraph(node, r);
		r = [];

		r.push(`在观看了半小时处决之后,`);
		if (traitorActor !== 0) {
			const {
				say: say
			} = getEnunciation(traitorActor);
			if (traitor.type === "agent") {
				r.push(traitorActor.slaveName);
				if (traitorActor.bellyPreg >= 10000) {
					r.push(`waddles`);
				} else {
					r.push(`steps`);
				}
				r.push(`缓缓走进你的办公室，心中恐惧着即将发生的事。你叫出${him}的名字向其问候，${he}顿时失声痛哭。当${he}向最近的那个女儿开枪时，她们向你们两人开火。你的死因与许多压迫者如出一辙——小脑动脉瘤，由9毫米帕拉贝鲁姆弹造成。`);
			} else if (traitor.type === "horror") {
				r.push(traitorActor.slaveName);
				if (traitorActor.bellyPreg >= 10000) {
					r.push(`waddles`);
				} else {
					r.push(`steps`);
				}
				r.push(`小心翼翼地走进你的办公室，不情愿再次来到这里。你叫出${him}的名字打招呼，${he}闻言恐惧地蜷缩起来${(hasAnyArms(traitorActor)) ? ` 并掉落 ${his} 武器` : ""}. 没兴趣给你机会, ${his} comrade takes the shot. Your cause of death is that of many an oppressor — an aneurysm of the cerebellum, in 9mm Parabellum.`);
			} else if (traitor.type === "defiant") {
				r.push(traitorActor.slaveName);
				if (traitorActor.bellyPreg >= 10000) {
					r.push(`waddles`);
				} else {
					r.push(`strides`);
				}
				r.push(`自信地走进你的办公室。你叫出${him}的名字向其问候，作为回应，${he}`);
				if (hasAnyArms(traitorActor)) {
					r.push(`deals`);
				} else {
					r.push(`命令 ${his} 的一名同志给予`);
				}
				r.push(`你狠狠地扇了一记耳光，把你从椅子上打翻在地。`);
				if (!canTalk(traitorActor)) {
					r.push(`${His} 对你说的最后的话不过是一个粗鲁的手势。`);
				} else if (traitorActor.slaveName !== traitorActor.birthName) {
					r.push(
						Spoken(traitorActor, `"我的名字，"`),
						`${he} ${say}s,`,
						Spoken(traitorActor, `"是${traitorActor.birthName}。在你对我做了那些事之后，我会好好享受这个的。"`)
					);
				} else {
					r.push(
						Spoken(traitorActor, `"你这个蠢货，"`),
						`${he} ${say}s.`,
						Spoken(traitorActor, `"在你对我做了那些事之后，我会好好享受这个的。"`)
					);
				}
				r.push(`你的死因与许多压迫者如出一辙 —— 小脑动脉瘤，由9毫米帕拉贝鲁姆手枪造成。`);
			} else {
				r.push(traitorActor.slaveName);
				if (traitorActor.bellyPreg >= 10000) {
					r.push(`waddles`);
				} else {
					r.push(`strides`);
				}
				r.push(`自信地走进你的办公室。你叫出${him}的名字向其问候，作为回应，${he}`);
				if (hasAnyArms(traitorActor)) {
					r.push(`deals`);
				} else {
					r.push(`命令 ${his} 的一名同志给予`);
				}
				r.push(`你狠狠地扇了一记耳光，把你从椅子上打翻在地。`);
				if (!canTalk(traitorActor)) {
					r.push(`${He} 毫不浪费时间地试图同你这种人开口。`);
				} else if (traitorActor.slaveName !== traitorActor.birthName) {
					r.push(
						Spoken(traitorActor, `"我的名字，"`),
						`${he} ${say}s,`,
						Spoken(traitorActor, `"is ${traitorActor.birthName}."`)
					);
				} else {
					r.push(
						Spoken(traitorActor, `"你这个蠢货，"`),
						`${he} ${say}s.`
					);
				}
				r.push(`你的死因与许多压迫者如出一辙 —— 小脑动脉瘤，由9毫米帕拉贝鲁姆手枪造成。`);
			}
		} else {
			r.push(`袭击的首领自信地大步走进你的办公室，狠狠地扇了你一记耳光，把你从椅子上打翻在地，然后用手枪抵住你的额头。你的死因与许多压迫者如出一辙——小脑动脉瘤，由9毫米帕拉贝鲁姆弹造成。`);
		}

		App.Events.addParagraph(node, r);
		App.UI.DOM.appendNewElement("p", node, "游戏结束", "bold");
		V.ui = "start";
	}
};
