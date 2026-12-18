App.UI.surrogacyWorkaround = function() {
	const node = new DocumentFragment();

	const donatrix = V.donatrix;
	const impregnatrix = V.impregnatrix;
	const receptrix = V.receptrix;

	let eligibility = 0;
	let eligibilityI = 0;
	let eligibility2 = 0;

	let impreg = "undecided";
	if (impregnatrix === -1) {
		impreg = PlayerName();
	} else if (impregnatrix !== 0) {
		impreg = SlaveFullName(getSlave(impregnatrix));
	}

	let receive = "undecided";
	if (receptrix === -1) {
		receive = PlayerName();
	} else if (receptrix !== 0) {
		receive = SlaveFullName(getSlave(receptrix));
	}

	App.UI.DOM.appendNewElement("p", node, `${(donatrix === -1) ? `你已经做好准备，从自己的卵巢中取出一枚卵子;` : `${getSlave(V.temp.AS).slaveName} 已做好准备，从中采集卵子 ${getPronouns(getSlave(V.temp.AS)).possessive} ovaries;`} 现在你必须选择受精的对象，以及由谁来孕育至足月。`, "scene-intro");

	if (impreg !== "undecided" || receive !== "undecided") {
		const bearers = [];
		if (impreg !== "undecided") {
			bearers.push(`${impreg} will provide the seed`);
		}
		if (receive !== "undecided") {
			bearers.push(`${receive} shall carry it`);
		}
		App.UI.DOM.appendNewElement("div", node, `${toSentence(bearers)}.`);

		if (impreg !== "undecided" && receive !== "undecided") {
			App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
				"Implant fertilized ovum",
				() => {
					cashX(forceNeg(V.surgeryCost * 2), "slaveSurgery");
					V.surgeryType = "surrogacy";
					App.UI.reload();
				}, [], "Surrogacy",
			));
		}
	}


	App.UI.DOM.appendNewElement("h2", node, `Semen donatrix: ${impreg}`);

	for (const slave of getSlaves().values()) {
		if (slave.balls > 0 && slave.pubertyXY === 1 && isSlaveAvailable(slave) && canBreed(getHuman(donatrix), slave)) {
			const div = App.UI.DOM.appendNewElement("div", node, App.UI.DOM.referenceSlaveWithPreview(slave, SlaveFullName(slave)));
			div.append(" ", App.UI.DOM.link(
				"Select",
				() => {
					V.impregnatrix = slave.ID;
					App.UI.reload();
				}
			));
			eligibility = 1;
		}
	}
	if (eligibility === 0) {
		App.UI.DOM.appendNewElement("div", node, "You have no slaves with potent sperm.");
	}

	if (tankSlaveCount() > 0 && App.Entity.facilities.incubator.upgrade('reproduction') === 1) {
		for (const tank of getTankSlaves().values()) {
			if (tank.balls > 0 && tank.dick > 0 && tank.incubatorSettings.reproduction === 2 && canBreed(getSlave(donatrix), tank)) {
				if (eligibilityI === 0) {
					App.UI.DOM.appendNewElement("h2", node, `孵化器的设置导致了大规模的体液分泌。选择一个合格的受孕者来提取精液：`);
					eligibilityI = 1;
				}
				App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
					tank.slaveName,
					() => {
						V.impregnatrix = tank.ID;
						App.UI.reload();
					}
				));
			}
		}
		if (eligibilityI === 0) {
			App.UI.DOM.appendNewElement("div", node, "你没有任何正在生育的奴隶在生产精子。");
		}
	}

	if (V.PC.balls !== 0) {
		App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
			"Use your own",
			() => {
				V.impregnatrix = SID.PC;
				App.UI.reload();
			}
		));
	} else if (V.PC.counter.storedCum > 0) {
		App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
			"使用你自己的一瓶",
			() => {
				V.impregnatrix = SID.PC;
				V.PC.counter.storedCum--;
				App.UI.reload();
			}
		));
	}

	App.UI.DOM.appendNewElement("h2", node, `Chosen surrogate: ${receive}`);

	for (const slave of getSlaves().values()) {
		if (canBeReceptrix(slave)) {
			const div = App.UI.DOM.appendNewElement("div", node, App.UI.DOM.referenceSlaveWithPreview(slave, SlaveFullName(slave)));
			div.append(" ", App.UI.DOM.link(
				"Select",
				() => {
					V.receptrix = slave.ID;
					App.UI.reload();
				}, [], "",
				(slave.pregType >= 4) ? `不建议使用怀有多胞胎的奴隶` : ``
			));
			eligibility2 = 1;
		}
	}
	if (eligibility2 === 0) {
		App.UI.DOM.appendNewElement("div", node, "你没有能够充当代孕者的奴隶。");
	}

	if (V.PC.vagina !== -1 && V.PC.preg >= 0 && V.PC.preg < 4 && V.PC.pregType < 8 && V.PC.physicalAge < 70) {
		App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
			"Use your own womb",
			() => {
				V.receptrix = SID.PC;
				App.UI.reload();
			}
		));
	}

	return node;
};
