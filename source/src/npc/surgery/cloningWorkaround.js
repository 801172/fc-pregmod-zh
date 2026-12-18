App.UI.cloningWorkaround = function() {
	const node = new DocumentFragment();

	let eligibility = 0;
	const donatrix = V.donatrix;
	const receptrix = V.receptrix;

	let impreg = "undecided";
	if (donatrix === -1) {
		impreg = PlayerName();
	} else if (donatrix !== 0) {
		impreg = SlaveFullName(getSlave(donatrix));
	}

	let receive = "undecided";
	if (receptrix === -1) {
		receive = PlayerName();
	} else if (receptrix !== 0) {
		receive = SlaveFullName(getSlave(receptrix));
	}

	App.UI.DOM.appendNewElement("h2", node, `Genetic Source`);
	App.UI.DOM.appendNewElement("div", node, "空白卵子已备好，请选择基因来源和代孕者。", "note");
	App.UI.DOM.appendNewElement("div", node, `Chosen source: ${impreg}`);

	App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
		"Yourself",
		() => {
			V.donatrix = SID.PC;
			App.UI.reload();
		}
	));
	for (const slave of getSlaves().values()) {
		const div = App.UI.DOM.appendNewElement("div", node, App.UI.DOM.referenceSlaveWithPreview(slave, SlaveFullName(slave)));
		if (donatrix === slave.ID) {
			div.classList.add("note");
		} else {
			div.append(" ", App.UI.DOM.link(
				"Select",
				() => {
					V.donatrix = slave.ID;
					App.UI.reload();
				}
			));
		}
	}
	App.UI.DOM.appendNewElement("h2", node, `Surrogate`);
	App.UI.DOM.appendNewElement("div", node, `Chosen surrogate: ${receive}`);

	for (const slave of getSlaves().values()) {
		if (canBeReceptrix(slave)) {
			const div = App.UI.DOM.appendNewElement("div", node, App.UI.DOM.referenceSlaveWithPreview(slave, SlaveFullName(slave)));
			if (receptrix === slave.ID) {
				div.classList.add("note");
			} else {
				div.append(" ", App.UI.DOM.link(
					"Select",
					() => {
						V.receptrix = slave.ID;
						App.UI.reload();
					}
				));
				if (slave.pregType >= 4) {
					App.UI.DOM.appendNewElement("span", div, `不建议使用怀有多胞胎的奴隶`, ["note"]);
				}
			}
			eligibility = 1;
		}
	}
	if (eligibility === 0) {
		App.UI.DOM.appendNewElement("div", node, `你没有能够充当代孕者的奴隶。`, "note");
	}

	if (V.PC.vagina !== -1 && V.PC.preg >= 0 && V.PC.preg < 4 && V.PC.pregType < 8 && V.PC.physicalAge < 70) {
		if (receptrix === SID.PC) {
			App.UI.DOM.appendNewElement("div", node, `Yourself`, "note");
		} else {
			App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
				"Use your own womb",
				() => {
					V.receptrix = SID.PC;
					App.UI.reload();
				}
			));
		}
	}
	App.UI.DOM.appendNewElement("h2", node, `Implantation`);

	if (impreg !== "undecided" && receive !== "undecided") {
		App.UI.DOM.appendNewElement("div", node, `${impreg}将被克隆，而${receive}将充当孵化器。`);
		App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
			"Implant clone ovum",
			() => {
				cashX(forceNeg(V.surgeryCost * 2), "slaveSurgery");
				V.surgeryType = "clone";
			}, [], "Surrogacy",
		));
	} else if (impreg !== "undecided") {
		App.Events.addNode(node, [
			`${impreg} 将被克隆。`,
			App.UI.DOM.makeElement("span", "请选择代孕者", "note")
		]);
	} else if (receive !== "undecided") {
		App.Events.addNode(node, [
			`${receive}将充当孵化器。`,
			App.UI.DOM.makeElement("span", "请选择基因来源", "note")
		]);
	} else {
		App.UI.DOM.appendNewElement("div", node, `请选择基因来源和代孕者`, "note");
	}

	return node;
};
