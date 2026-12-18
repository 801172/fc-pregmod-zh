App.UI.SlaveInteract.agentAssignmentScene = function() {
	const node = new DocumentFragment();
	const slave = getSlave(V.temp.AS);
	let r = [];
	assignJob(slave, "be your agent");

	if (slave.rivalry > 0) {
		const rival = getSlave(slave.rivalryTarget);
		if (rival) {
			rival.rivalry = 0;
			rival.rivalryTarget = 0;
		} else {
			r.push(`<span class="red">错误，未找到对手。</span>`);
		}
		slave.rivalry = 0;
		slave.rivalryTarget = 0;
	}

	if (slave.relationship.isBetween(0, 4)) {
		const relation = getSlave(slave.relationshipTarget);
		if (relation) {
			relation.relationship = 0;
			relation.relationshipTarget = 0;
		} else {
			r.push(`<span class="red">错误，未找到 relationshipTarget。</span>`);
		}
		slave.relationship = 0;
		slave.relationshipTarget = 0;
	}

	const {
		He,
		he, his, him, woman
	} = getPronouns(slave);
	const {title: Master} = getEnunciation(slave);

	App.Events.drawEventArt(node, slave);

	r.push(`你命令${slave.slaveName}进办公室接受吩咐。忠诚的${SlaveTitle(slave)}事先没有得到任何警示说这有什么不寻常，而且从`);
	if (slave.energy > 95) {
		r.push(`horny glint`);
	} else {
		r.push(`散发着诱人亲近的光彩`);
	}
	r.push(`在 ${his} ${App.Desc.eyesColor(slave)} 中作为 ${he}`);
	if (canWalk(slave)) {
		r.push(`enters,`);
	} else {
		r.push(`is helped in,`);
	}
	r.push(he);
	if (slave.energy > 95) {
		r.push(`seems to be hoping`);
	} else {
		r.push(`不介意听到`);
	}
	r.push(`你叫 ${him} 来只是为了快速发泄一下。事实上，眼前这件事在 ${properMaster()} 和奴隶之间的互动光谱上，离那种行为尽可能地远。`);

	App.Events.addParagraph(node, r);
	r = [];

	App.Events.addParagraph(node, [`你提出${him}，不加任何前言，在${App.activeArcology().name}为你提供代理权。作为一个${woman}的智能体，${he}知道这种安排的基本情况，但${he}被这个提议震惊得说不出话来，因此你简要地解释了一下。让一个奴隶领导一座弧形建筑，即使是自由城市中最开明的社会，也觉得太过分了。因此，${he}将被释放，尽管要受一套私人且限制性的合同约束，这些合同允许你在需要时召回${him}，并要求${him}在你给出${him}时遵循你的指示。除此之外，${he}将成为整个弧形建筑的实际领导者。这是一种不寻常的安排，但随着越来越多的弧形建筑被统一控制，这种安排正变得越来越普遍。`]);

	r.push(`${He}对自己的聪明和自信在${his}社会中的地位作为有价值的奴隶感到确信，并知道凭借你提供的资源支持${him}，这很可能是${he}能够成功的事情。然而，${his}的感受显然有些复杂。这将是一个挑战，`);
	switch (slave.fetish) {
		case "submissive":
			r.push(`尤其是对${him}这种性顺从者来说。`);
			break;
		case "cumslut":
			r.push(`而${he}必须找到支配性的方式来满足${his}的口舌之欲。`);
			break;
		case "humiliation":
			r.push(`尤其是对${him}这种羞辱成瘾者来说。`);
			break;
		case "buttslut":
			r.push(`尽管${he}可能能够通过与他人肛交来间接体验${his}的肛交生活。`);
			break;
		case "boobs":
			r.push(`但${he}将有几乎无限数量的乳房供你评判和抚摸。`);
			break;
		case "pregnancy":
			r.push(`但让数百名奴隶怀孕的可能性令${him}兴奋。`);
			break;
		case "dom":
			r.push(`但想到能拥有比${he}可能使用的还要多的、可随${his}心意支配的奴隶，这让${him}无比兴奋。`);
			break;
		case "sadist":
			r.push(`但想到能拥有比${he}可能驯服的还要多的、可随${his}心意支配的奴隶，这让${him}无比兴奋。`);
			break;
		case "masochist":
			r.push(`尤其对于像${him}这样的受虐狂来说。`);
			break;
		default:
			r.push(`不过有个 ${he} 愿意接下。`);
	}
	r.push(`这意味着${he}见到你的机会会少得多，如此忠诚的奴隶可能会很难接受。被困惑与${his}情感的强烈压得喘不过气，${he}开始哭泣。`);
	App.Events.addParagraph(node, r);

	App.Events.addParagraph(node, [
		Spoken(slave, `"Thank you, ${Master},"`),
		`${he} 喘着气说：“我会尽力的。”`
	]);

	return node;
};
