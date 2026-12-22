App.UI.editSF = function() {
	const node = new DocumentFragment();

	for (let i in V.SF.Squad) {
		const v = String([i]);
		if (V.SF.Squad[i] > App.Mods.SF.upgrades.currentUnitMax(v)) {
			V.SF.Squad[i] = App.Mods.SF.upgrades.currentUnitMax(v);
		}
	}

	const max = App.Mods.SF.upgrades.max();
	const T1 = App.Mods.SF.unlocked.secondTier();
	const size = App.Mods.SF.upgrades.total();

	let options = new App.UI.OptionsGroup();

	App.UI.DOM.appendNewElement("h2", node, `升级：${size}/${max}（${(100 * size / max).toFixed(2)}%）`);

	options.addOption(`火力基地`, "Firebase", V.SF.Squad).showTextBox()
		.addComment(`当前上限 ${App.Mods.SF.upgrades.currentUnitMax('Firebase')}`);
	options.addOption(`军械库`, "Armoury", V.SF.Squad).showTextBox()
		.addComment(`当前上限 ${App.Mods.SF.upgrades.currentUnitMax('Armoury')}`);
	options.addOption(`药物`, "Drugs", V.SF.Squad).showTextBox()
		.addComment(`当前上限 ${App.Mods.SF.upgrades.currentUnitMax('Drugs')}`);

	if (V.SF.Squad.Firebase >= 2) {
		options.addOption(`无人机`, "Drones", V.SF.Squad).showTextBox()
			.addComment(`当前上限 ${App.Mods.SF.upgrades.currentUnitMax('Drones')}`);
	}

	if (App.Mods.SF.unlocked.garage()) {
		options.addCustom(App.UI.DOM.makeElement("h2", `车库`));
		options.addOption(`攻击车辆`, "AV", V.SF.Squad).showTextBox()
			.addComment(`当前上限 ${App.Mods.SF.upgrades.currentUnitMax('AV')}`);
		options.addOption(`运输车辆`, "TV", V.SF.Squad).showTextBox()
			.addComment(`当前上限 ${App.Mods.SF.upgrades.currentUnitMax('TV')}`);
		if (T1) {
			options.addOption(`歌利亚坦克原型机`, "PGT", V.SF.Squad).showTextBox()
				.addComment(`当前上限 ${App.Mods.SF.upgrades.currentUnitMax('PGT')}`);
		}
	}

	if (App.Mods.SF.unlocked.hangar()) {
		options.addCustom(App.UI.DOM.makeElement("h2", `机库`));
		options.addOption(`攻击机`, "AA", V.SF.Squad).showTextBox()
			.addComment(`当前最大值 ${App.Mods.SF.upgrades.currentUnitMax('AA')}`);
		options.addOption(`运输机`, "TA", V.SF.Squad).showTextBox()
			.addComment(`当前上限 ${App.Mods.SF.upgrades.currentUnitMax('TA')}`);
		if (T1) {
			options.addOption(`空天飞机`, "SpacePlane", V.SF.Squad).showTextBox()
				.addComment(`当前上限 ${App.Mods.SF.upgrades.currentUnitMax('SpacePlane')}`);
			options.addOption(`炮艇机`, "GunS", V.SF.Squad).showTextBox()
				.addComment(`当前上限 ${App.Mods.SF.upgrades.currentUnitMax('GunS')}`);
		}
	}

	if (App.Mods.SF.unlocked.launchBay()) {
		options.addCustom(App.UI.DOM.makeElement("h2", `发射舱`));
		options.addOption(`卫星`, "Satellite", V.SF.Squad).showTextBox()
			.addComment(`当前上限 ${App.Mods.SF.upgrades.currentUnitMax('Satellite')}`);
		if (V.terrain !== "oceanic") {
			options.addOption(`巨型机器人`, "GiantRobot", V.SF.Squad).showTextBox()
				.addComment(`当前上限 ${App.Mods.SF.upgrades.currentUnitMax('GiantRobot')}`);
			options.addOption(`巡航导弹`, "MissileSilo", V.SF.Squad).showTextBox()
				.addComment(`当前上限 ${App.Mods.SF.upgrades.currentUnitMax('MissileSilo')}`);
		}
	}

	if (App.Mods.SF.unlocked.navalYard()) {
		options.addCustom(App.UI.DOM.makeElement("h2", `海军船坞`));
		options.addOption(`航空母舰`, "AircraftCarrier", V.SF.Squad).showTextBox()
			.addComment(`当前上限 ${App.Mods.SF.upgrades.currentUnitMax('AircraftCarrier')}`);
		options.addOption(`潜艇`, "Sub", V.SF.Squad).showTextBox()
			.addComment(`当前上限 ${App.Mods.SF.upgrades.currentUnitMax('Sub')}`);
		options.addOption(`两栖运输舰`, "HAT", V.SF.Squad).showTextBox()
			.addComment(`当前上限 ${App.Mods.SF.upgrades.currentUnitMax('HAT')}`);
	}

	node.append(options.render());

	if (V.SF.FS.Tension !== -1) {
		App.Events.addParagraph(node, [
			`上校当前的紧张值：`,
			App.UI.DOM.makeTextBox(V.SF.FS.Tension, (v) => {
				V.SF.FS.Tension = v;
				App.UI.reload();
			}, true)
		]);
	}

	return node;
};
