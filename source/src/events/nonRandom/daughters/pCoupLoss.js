// cSpell:ignore zzzt

App.Events.PCoupLoss = class PCoupLoss extends App.Events.BaseEvent {
	execute(node) {
		let r = [];

		const traitor = getTraitor();
		const traitorActor = traitor.actor;

		if (traitorActor !== 0) {
			const pregWeeks = traitor.weeks;
			traitor.weeks = 0;

			WombProgress(traitorActor, pregWeeks, pregWeeks); /* In all cases should be done */
			WombUpdatePregVars(traitorActor);
			if (WombBirthReady(traitorActor, traitorActor.pregData.normalBirth) > 0 ) { /* normal birth case, partial birthers not supported*/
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

		r.push(`半夜，一阵震动整个生态建筑的猛晃将你惊醒，伴随着远处的一声巨响。紧接着又是一声，又一声，随后是生态建筑警报系统的尖啸，最后是一阵微弱的噼啪声，逐渐变成持续不断的枪声。主电源中断，你在黑暗中摸索着爬到视频监控前，监控靠应急备用电源运行。`);

		App.Events.addParagraph(node, r);
		r = [];

		if (V.mercenaries > 0) {
			r.push(`成片的火焰正从你的雇佣兵营房喷涌而出; 看来他们是最先遭到炸弹袭击的目标之一。`);
		}
		r.push(`猛烈的枪火正成批击落安保无人机。袭击者似乎已经摸清了无人机机库的位置，并正朝着无人机出动时必须经过的出口倾泻火力。`);
		if (traitorActor !== 0 && traitor.type !== "hostage") {
			const {
				his, he,
			} = getPronouns(traitorActor ? traitorActor : {pronoun: App.Data.Pronouns.Kind.neutral});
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
			if (traitor.type === "agent" || traitor.type === "trapper") {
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
				r.push(`并率先发起冲锋${(traitorActor.bellyPreg >= 15000) ? ` as best ${he} can` : ""}.`);
			} else {
				r.push(`鼓励${his} 名同僚战士${(canTalk(traitorActor)) ? " with yells" : ""}，当这些都失败时，便以身作则带领他们${(traitorActor.bellyPreg >= 15000) ? ` as best ${he} can` : ""}.`);
			}
		}
		r.push(`在已被你的敌人控制的地区，奴隶主正在街头被就地枪决。`);
		if (V.hackerSupport === 1) {
			r.push(`"${properTitle()}," ${V.assistant.name} says, "the Daughters of Liberty are attempting a coup. They appear to have smuggled a significant quantity of arms and explosives into the arcology.`);
		} else {
			r.push(`"${properTitle()}," ${V.assistant.name} 说，"自由之女正在试图发动政变。他们似乎已经走私了大量——zzzt——" 计算机系统中没有更多信息了。`);
		}

		App.Events.addParagraph(node, r);
		r = [];

		if (traitorActor !== 0) {
			r.push(`如果这是一部电影，`);
			if (traitor.type === "agent" || traitor.type === "hostage" || traitor.type === "trapper") {
				r.push(`你会在抽泣者的怀中失血而亡 ${traitorActor.slaveName}`);
			} else {
				r.push(`${traitorActor.slaveName} 将会是杀死你的人`);
			}
			r.push(`在你的办公室里经过一番殊死搏斗后。现实并没有如此细腻的戏剧感。`);
		}
		r.push(`如果自由之女曾有任何活捉你的计划，那也已在战斗的紧急需要中化为泡影。你的顶层公寓仍处于封锁状态，迫使她们使用破门炸药才能进入。这些炸药的效果实在太好，你最后的印象是地板整个向上朝着天花板掀起。`);

		App.Events.addParagraph(node, r);
		App.UI.DOM.appendNewElement("p", node, "游戏结束", "bold");
		V.ui = "start";
	}
};
