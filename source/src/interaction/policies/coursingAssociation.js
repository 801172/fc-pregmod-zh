App.UI.coursingAssociation = function() {
	const node = new DocumentFragment();

	App.Events.addParagraph(node, [`你是 ${V.arcologies[0].name} 的狩猎协会成员。狩猎是自由城市对古老运动的复兴，即用视觉猎犬狩猎野兔和野兔，但自由城市通常会对此进行修改，即用新近被奴役的人取代野兔，用受过训练的奴隶取代视觉猎犬，用强奸取代猎兔的杀害。的确，这是绅士们的运动。`]);

	const r = [];
	r.push(`负责追逐的奴隶被称为追猎奴，这个词曾用于指视觉猎犬。他们最需要速度，但也必须能够扑倒猎物；有能力且愿意当众粗暴撕扯野兔皮肉、用沾满精液的手掌抚摸其颤抖的身躯、将野兔压在身下肆意玩弄的追猎奴，可以显著提升主人的名声。`);

	if (V.LurcherID !== 0) {
		r.push(`${SlaveFullName(getSlave(V.LurcherID))} 被指派作为你的潜行者参赛。`);
	} else {
		r.push(`你尚未选择猎犬，这意味着你不会参加追逐狩猎活动。`);
	}

	r.push(App.UI.DOM.makeElement("div", `${properTitle()}，分配到此处的奴隶可以继续履行日常职责。`, "note"));
	App.Events.addParagraph(node, r);

	if (V.LurcherID !== 0) {
		App.Events.addParagraph(node, [
			App.UI.DOM.makeElement("div", "解雇你的猎犬：", "bold"),
			App.UI.SlaveList.render([V.LurcherID], new Array(),
				(slave) => App.UI.DOM.passageLink(SlaveFullName(slave), 'Coursing Association', () => removeJob(slave, Job.LURCHER)))
		]);
	}

	App.Events.addParagraph(node, [
		App.UI.DOM.makeElement("div", "选择一名奴隶充当猎犬进行追猎：", "bold"),
		App.UI.SlaveList.slaveSelectionList(
			s => V.LurcherID !== s.ID && canWalk(s) && canHold(s) && (canSee(s) || canHear(s)) && s.fuckdoll === 0 && isSlaveAvailable(s),
			(slave) => App.UI.DOM.link(SlaveFullName(slave), () => assignmentTransition(slave, Job.LURCHER, "赛跑协会"))
		)
	]);

	return node;
};
