App.Events.PTraitorMessage = class PTraitorMessage extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => getTraitor().actor !== 0
		];
	}

	execute(node) {
		let r = [];
		const traitor = getTraitor();
		const traitorActor = traitor.actor;
		const {
			He,
			he, him
		} = getPronouns(traitorActor ? traitorActor : {pronoun: App.Data.Pronouns.Kind.neutral});

		V.nextButton = "Continue";
		const weeks = traitor.weeks -1;
		const pregWeeks = traitor.weeks -1;
		traitor.weeks = 1;
		if (traitorActor === 0) { // never happens, just for typing
			return node;
		}

		/* ------------------ pregnancy setup start here----------------- */
		const wasPreg = (traitorActor.preg > 0) ? 1 : 0;

		WombProgress(traitorActor, pregWeeks, pregWeeks); /* In all cases should be done */
		WombUpdatePregVars(traitorActor);
		if (traitorActor.broodmother > 0) { /* Broodmother implant is assumed as removed.*/
			traitorActor.preg = 0;
			traitorActor.contraceptives = 1;
			traitorActor.counter.birthsTotal += WombBirthReady(traitorActor, 37);
			traitorActor.broodmother = 0;
			traitorActor.broodmotherFetuses = 0;
			WombFlush(traitorActor);
		} else if (WombBirthReady(traitorActor, traitorActor.pregData.normalBirth) > 0 ) { /* normal birth case, partial birthers not supported*/
			traitorActor.preg = 0;
			traitorActor.contraceptives = 1;
			traitorActor.counter.birthsTotal += WombBirthReady(traitorActor, traitorActor.pregData.normalBirth);
			WombFlush(traitorActor);
		} else { /* still pregnant slave */
			traitorActor.preg = WombMaxPreg(traitorActor); /* most ready fetus is a base*/
			traitorActor.pregWeek = WombMaxPreg(traitorActor); /* most ready fetus is a base*/
		}
		SetBellySize(traitorActor); /* In any case it's useful to do.*/

		const isPreg = (traitorActor.preg > 0) ? 1 : 0;

		/* ------------------ pregnancy setup end here-----------------
			r.push(`As no broodmother cases in code below, it's no need to setup every case of impregnation through new system. Backup mechanic will do it for normal pregnancies.`);
		*/

		if (traitorActor.fuckdoll !== 0) {
			traitorActor.fuckdoll = 0;
		}
		if (traitorActor.fetish === Fetish.MINDBROKEN) {
			traitorActor.fetish = "none";
			traitorActor.fetishStrength = 0;
		}
		if (traitorActor.hStyle === "shaved") {
			traitorActor.hStyle = "strip";
		}
		if (traitorActor.bald !== 1) {
			if (traitorActor.hLength < 150) {
				traitorActor.hLength += weeks;
			}
		}
		ageSlaveWeeks(traitorActor, weeks);

		r.push(`The month after freeing ${traitorActor.slaveName}, you receive another message from the Daughters of Liberty. This one contains a video. It shows ${traitorActor.slaveName} sitting quietly at a table${(wasPreg !== isPreg) ? ", no longer clearly pregnant" : ""}, 穿着舒适的衣服，吃着美味的一餐。`);
		if (traitor.type === "agent") {
			if (traitorActor.intelligence+traitorActor.intelligenceImplant < -50) {
				r.push(`${He} looks a little bewildered, but there'对${him}来说有明显的幸福感；${he}可能正在接受他们的教导。${He}似乎没有意识到${he}'s being recorded.`);
			} else if (wasPreg !== isPreg) {
				r.push(`${He} 看起来有些沮丧，可能是因为在离家之外分娩，但 ${he} 仍在无可挑剔地扮演着叛徒的角色。 ${He} seems aware ${he}'s正在被录制，并在最短暂的一瞬间与镜头对视。`);
			} else {
				r.push(`${He}'s 无可挑剔地扮演着叛徒的角色，明明渴望留在你身边，却强装欢颜。 ${He} seems aware ${he}'s正在被录制，并在最短暂的一瞬间与镜头对视。`);
			}
		} else if (traitor.type === "defiant") {
			r.push(`${He} looks elated to be free, it's impossible to deny. ${He} seems unaware ${he}'s being recorded.`);
		} else if (traitor.type === "broken") {
			r.push(`${He} 对这种情况显得完全无动于衷。 ${He} likely is unaware that ${he} 已不在顶层公寓。`);
		} else {
			r.push(`${He} 看起来有些茫然，但明显带着一丝欣喜 ${him}, it'无法否认。${He} 似乎并不知道 ${he}'s being recorded.`);
		}

		App.Events.addParagraph(node, r);
		r = [];

		r.push(`一个声音插了进来，平静却充满毫不掩饰的怒火: "我希望你别以为这样就能解决一切，人渣。我们还是会来找你，还有你那些蓄奴的朋友们。你用这个买到的，不过是最后也许能活着出来的机会。我们会再联系的。"`);
		App.Events.addParagraph(node, r);
	}
};
