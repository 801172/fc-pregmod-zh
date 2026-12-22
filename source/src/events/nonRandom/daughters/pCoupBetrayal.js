App.Events.PCoupBetrayal = class PCoupBetrayal extends App.Events.BaseEvent {
	execute(node) {
		let r = [];
		const traitor = getTraitor();
		const traitorActor = traitor.actor;
		const {He, he} = getPronouns(traitorActor ? traitorActor : {pronoun: App.Data.Pronouns.Kind.neutral});

		V.nextButton = "Continue";
		V.daughtersVictory = 1;

		const weeks = traitor.weeks -1;
		const pregWeeks = traitor.weeks -1;
		traitor.weeks = 0;

		if (traitorActor === 0) { // never happens, needed for typing
			return node;
		}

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

		if (traitorActor.bald !== 1) {
			if (traitorActor.hLength < 150) {
				traitorActor.hLength += weeks;
			}
		}
		ageSlaveWeeks(traitorActor, weeks);

		r.push(`半夜，一阵震动整个生态建筑的猛晃将你惊醒，伴随着远处传来的一声巨响。随后是生态建筑警报系统的尖啸，最后是一阵微弱的噼啪声，逐渐变成持续不断的枪声。你冲向视频监控，想看看发生了什么。自由之女不仅成功把你的生态建筑封锁起来、自己留在外面，实际上还把自己逼到了生态建筑边上。一支PMC部队的退路被切断，人数正不断被消耗。这场战斗相当短暂，尽管算不上壮观。`);

		App.Events.addParagraph(node, r);
		r = [];

		r.push(`<span class="yellow">自由之女已被彻底击溃。</span> ${V.arcologies[0].name} 在交火中受到了轻微损坏，但即使在最后的抵抗力量被清除后，你的市民们已经开始自行进行修复。对你声誉的影响是 <span class="reputation inc">极其积极的,</span> 因为你未动一根手指就赢了，而这座生态建筑'的繁荣，如果说有什么影响，反而受益了。然而，PMC拿走了最大的一份's share of the loot.`);

		cashX(-10000, "war");
		V.arcologies[0].prosperity = Math.trunc(V.arcologies[0].prosperity*0.9);
		repX(5000, "war");
		V.daughtersVictory = 3;
		addTrinket("一面印有自由之女徽记的遗留旗帜");

		App.Events.addParagraph(node, r);
		r = [];

		r.push(`当 ${traitorActor.slaveName} finally manages to return to you, ${he} explains what happened. ${He} caught wind of the military contractors working in the area and succeeded in goading the Daughters of Liberty into attacking the supposed slaver troop. Once it became clear that the untrained ex-slaves and their saviors stood no chance against a coordinated force, they beat a hasty retreat for your arcology under the assumption that the codes you gave them would allow them a fortifiable position. But alas, they found nothing more than their demise.`);
		App.Events.addParagraph(node, r);
		restoreTraitor();
	}
};
