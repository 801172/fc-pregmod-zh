App.UI.subordinateTargeting = function() {
	const node = new DocumentFragment();
	const slave = getSlave(V.temp.AS);
	let r = [];
	const {
		he, him, himself
	} = getPronouns(slave);

	if (slave.subTarget === slave.ID) {
		slave.subTarget = 0;
	} else if (slave.subTarget === -1) {
		if (V.universalRulesImpregnation !== "Stud" || slave.ID !== V.StudID) {
			slave.subTarget = 0;
		}
	}
	if (slave.assignment !== Job.SUBORDINATE) {
		assignJob(slave, Job.SUBORDINATE);
	}
	const st = getSlave(slave.subTarget);
	r.push(slave.slaveName);
	if (st) {
		r.push(`本周将向<span class='slave-name'>${st.slaveName}</span>屈服。`);
	} else if (slave.subTarget === -1) {
		r.push(`正担任你的种马，负责让你的奴隶保持怀孕。`);
	} else {
		r.push(`尚未分配给任何特定奴隶，因此${he}本周将不得不把${himself}提供给所有人。`);
		slave.subTarget = 0;
	}
	App.Events.addParagraph(node, r);

	if (slave.subTarget === -1) {
		App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
			`Rein ${him} in`,
			() => {
				slave.subTarget = 0;
				V.StudID = 0;
				App.UI.reload();
			}
		));
	} else {
		if (V.universalRulesImpregnation === "Stud" && V.StudID === 0) {
			App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
				"Stud",
				() => {
					slave.subTarget = -1;
					V.StudID = slave.ID;
					App.UI.reload();
				}
			));
		}
		App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
			"None",
			() => {
				slave.subTarget = 0;
				App.UI.reload();
			}
		));
		App.UI.DOM.appendNewElement("h2", node, `选择一名奴隶，供 ${him} 在性方面臣服于其：`);
		node.append(App.UI.SlaveList.slaveSelectionList(
			s => s.devotion >= -20 && s.fuckdoll === 0 && s.ID !== slave.ID &&
			(!isAmputee(slave) || !isAmputee(s)) && isSlaveAvailable(s),
			(s) => App.UI.DOM.passageLink(SlaveFullName(s), 'Subordinate Targeting', () => { slave.subTarget = s.ID; }),
		));
	}
	return node;
};
