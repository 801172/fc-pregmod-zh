/**
 *
 * @param {FC.SlaveState} relative
 * @param {FC.SlaveState} relative2
 * @returns {HTMLElement}
 */
globalThis.newSlaveIncestSex = function(relative, relative2) {
	/** @returns {string} */
	function incestAction() {
		if (V.event) {
			switch (V.event.eventName) {
				case "Identical Hermaphrodite Pair":
					return "identical hermaphrodite twincest";
				case "Identical Pair":
					return "identical sister twincest";
				case "Twin Brother Incest":
					return "brother-brother twincest";
				case "Twin Sister Incest":
					return "sister-sister twincest";
				case "Twins Mixed Incest":
					return "brother-sister twincest";
				case "Matched Pair":
					return "'sister'-sister twincest";
				default:
					return V.event.eventName.toLowerCase().replace(" ", "-").replace("-incest", " incest");
			}
		} else {
			return "";
		}
	}
	const eventName = incestAction();
	const div = document.createElement("div");
	App.Events.drawEventArt(div, [relative, relative2], "no clothing");
	const {
		he, his, sister
	} = getPronouns(relative);
	const {
		he2, his2,
	} = getPronouns(relative2).appendSuffix("2");

	/* setup identifiers */
	const one = relativeTerm(relative2, relative); // relative is relative2's blank
	const other = relativeTerm(relative, relative2); // relative2 is relative's blank

	let oneLong;
	let otherLong;
	if (one === other) {
		/* two sisters / brothers: identify by age, in the case of same age twins check their birthWeek */
		if (relative.actualAge === relative2.actualAge) {
			if (relative.birthWeek >= relative2.birthWeek) {
				oneLong = `older ${one}`;
				otherLong = `younger ${other}`;
			} else if (relative.birthWeek < relative2.birthWeek) {
				oneLong = `younger ${one}`;
				otherLong = `older ${other}`;
			}
		} else if (relative.actualAge > relative2.actualAge) {
			oneLong = `older ${one}`;
			otherLong = `younger ${other}`;
		} else if (relative.actualAge < relative2.actualAge) {
			oneLong = `younger ${one}`;
			otherLong = `older ${other}`;
		}
	} else {
		oneLong = one;
		otherLong = other;
	}

	// prepare some text passages based on options
	const actions = [];
	const secretions = [];
	const genitalsArray = [];
	if (relative.skill.oral >= 11 || relative2.skill.oral >= 11) {
		if (relative.dick === 0 || relative2.dick === 0) { // at least one vagina is present
			actions.push("阴茎甩动舌头动作");
			secretions.push("femcum");
			genitalsArray.push("licked wet cunt");
		}
		if (relative.dick !== 0 || relative2.dick !== 0) { // at least one penis is present
			actions.push("鼻尖抵着睾丸深喉");
			secretions.push("semen");
			genitalsArray.push("limp dangling cock");
		}
	} else {
		actions.push("激烈的法式舌技");
		secretions.push("saliva");
		genitalsArray.push("wet mouth");
	}
	const genitals = (genitalsArray.length === 1) ? genitalsArray[0] + "s" : genitalsArray.join(" and ");

	if (V.debugMode) {
		App.Events.addResponses(div, [
			new App.Events.Result(`Debug info`, debug)
		]);
	}

	const choices = [];
	choices.push(new App.Events.Result(`命令他们向彼此证明爱意`, demonstrate));
	// choices.push(new App.Events.Result(`让他们见识你的生态建筑里的生活能有多残酷`, cruel));
	App.Events.addResponses(div, choices);

	return div;

	/** @returns {DocumentFragment} */
	function demonstrate() {
		const frag = new DocumentFragment();
		let r = [];
		r.push(`既然你已经拥有了他们，你想看到他们彼此相爱的证据。你命令`);
		if (one === "twin") {
			r.push(`twins`);
		} else if (one === other) {
			r.push(`${sister}s`);
		} else {
			r.push(`${one} and ${other}`);
		}
		r.push(`在你面前进行相互口交。他们犹豫地在你的沙发上摆出 69 姿势。他们要么从未在陌生人面前这样做过，要么从未以这种方式发生过性关系。你提醒他们，他们现在是性奴隶。他们必须服从所有命令，包括性方面的命令，所以这算是相对温和的开始。`);

		App.Events.addParagraph(frag, r);
		r = [];
		if (one === "twin") {
			r.push(`One ${one}`);
		} else {
			r.push(`这 ${oneLong}`);
		}
		r.push(`当${he}将${his}的头按向${his} ${otherLong}的私处时，${he}显得更加大胆了。`);
		if (relative2.dick === 0) {
			r.push(`${he}小心地分开${his} ${other}的阴唇。然后${he}继续试探性地舔了几下${his} ${other}暴露的阴部。起初，${his}的努力似乎徒劳无功，但过了一会儿，${otherLong}的阴蒂充血肿胀，${his2}的汁液也开始流出。`);
		} else {
			r.push(`${he} 有些犹豫，抓住了 ${his}`);
			if (other === "twin") {
				r.push(`${other}'s`);
			} else {
				r.push(`${otherLong}'s`);
			}
			r.push(`阴茎。然后${he}把${his} ${other}疲软的阴茎放进${his}的嘴里，试探性地吸吮。起初，${his}的努力似乎徒劳无功，但过了一会儿，${otherLong}就勃起得又硬又挺。`);
		}
		r.push(`随着${other}的兴奋加剧，${he2}也变得更渴望取悦${his2} ${oneLong}。${he2}俯身含住${his2}情人的生殖器，开始模仿${his}的服侍动作。`);
		if ((relative.dick === 0) !== (relative2.dick === 0)) {
			r.push(`当然，${he2} 必须调整 ${his2} 的行动`);
			if (relative.dick === 0) {
				r.push(`从${his2}的阴茎感受到的感觉，到压在${his2}嘴唇上的阴道。`);
			} else {
				r.push(`从在${his2}阴道的感觉到${his2}嘴巴里的阴茎。`);
			}
		}
		App.Events.addParagraph(frag, r);

		App.Events.addParagraph(frag, [`你能看出他们被你注视着有多不自在，但随着他们越来越兴奋，他们放下了拘束。很快，你就在办公室里观看一些相当迷人的${eventName}场景${(actions.length) ? `, including some enthusiastic ${actions.join(" and ")}`: ``}. 最终，他们让彼此达到了令人难忘的相互高潮。他们淫荡的呻吟只被彼此的胯部闷住。精疲力竭、疲惫不堪，脸上沾满彼此的${secretions.join(" and ")}后，他们解开纠缠，舒服地躺在你的沙发上休息。`]);

		App.Events.addParagraph(frag, [`你示意他们向你展示自己。仍因高潮的余波而颤抖，他们并排站在你面前，喘息着，赤身裸体，${genitals}滴落着混合的体液。你只是点头表示认可。他们明显松了口气，而且不仅仅是在性方面。他们更加确信自己选择奴役于你是正确的，因为你看起来<span class="mediumaquamarine">值得信赖</span>且<span class="hotpink">富有同情心</span>。他们再次相拥，亲吻并舔去彼此脸上沾污的性液。`]);

		for (const rel of [relative, relative2]) {
			rel.devotion += 4;
			rel.trust += 4;
		}
		seX(relative, "oral", relative2, "oral");

		return frag;
	}

	/** @returns {DocumentFragment} */
	function cruel() {
		const frag = new DocumentFragment();
		let r = [];
		// TODO: this needs to be written
		App.Events.addParagraph(frag, r);
		relative.devotion -= 4;
		relative.trust -= 4;
		relative2.devotion -= 4;
		relative2.trust -= 4;
		seX(relative, "oral", relative2, "oral");
		return frag;
	}

	/** @returns {DocumentFragment} */
	function debug() {
		const frag = new DocumentFragment();
		App.UI.DOM.appendNewElement("h3", frag, `1st relative slave`);
		const rel1 = [
			`${one}（关系：${relative.relationship}，ID：${relative.ID}，relationshipTarget：${relative.relationshipTarget}）`,
			`Age: ${relative.physicalAge}`,
			`Pronouns: ${he} / ${his}`,
		];
		for (const string of rel1) {
			App.UI.DOM.appendNewElement("div", frag, string);
		}
		App.UI.DOM.appendNewElement("h3", frag, `2nd relative slave`);
		const rel2 = [
			`${other}（关系：${relative2.relationship}，ID：${relative2.ID}，relationshipTarget：${relative2.relationshipTarget}）`,
			`Age: ${relative2.physicalAge}`,
			`Pronouns: ${he2} / ${his2}`,
		];
		for (const string of rel2) {
			App.UI.DOM.appendNewElement("div", frag, string);
		}

		return frag;
	}
};
