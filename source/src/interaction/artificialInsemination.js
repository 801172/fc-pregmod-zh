/**
 * @returns {DocumentFragment}
 */
App.UI.SlaveInteract.artificialInsemination = function() {
	const f = new DocumentFragment();
	const targetSlave = getSlave(V.temp.AS);
	const facilityControlledAspects = App.Utils.assignmentControlledAspects(targetSlave);

	let r;
	App.UI.DOM.appendNewElement("p", f, `${targetSlave.slaveName}已准备好受精；现在你必须选择一个目标来采集精子。`, "scene-intro");

	App.UI.DOM.appendNewElement("h2", f, "选择一名符合条件的奴隶作为精液捐赠者");

	r = [];
	let any = false;
	for (const slave of getSlaves().values()) {
		if (slave.balls > 0 && slave.pubertyXY === 1 && canBreed(targetSlave, slave)) {
			const {his} = getPronouns(slave);

			const name = App.UI.DOM.makeElement("span", SlaveFullName(slave), "has-tooltip");
			tippy(name, {
				content: App.UI.DOM.slaveDescriptionDialog(slave, "Pop-up", {noArt: true}),
				interactive: true,
			});
			r.push(App.UI.DOM.makeElement("div", name));

			r.push(App.UI.DOM.makeElement("div",
				App.Medicine.Surgery.makeLink(
					new App.Medicine.Surgery.Procedures.Insemination(targetSlave, `Use ${his} sperm.`, slave),
					exit, false, facilityControlledAspects
				)
			));

			any = true;
		}
	}
	if (r.length > 0) {
		App.Events.addNode(f, r, "div", "grid-2columns-auto");
	} else {
		App.UI.DOM.appendNewElement("p", f, "你没有任何拥有强大精子的奴隶。", "note");
	}

	if (tankSlaveCount() > 0 && App.Entity.facilities.incubator.upgrade('reproduction') === 1) {
		r = [];
		any = false;
		for (const tank of getTankSlaves().values()) {
			if (tank.balls > 0 && tank.dick > 0 && tank.incubatorSettings.reproduction === 2 && canBreed(targetSlave, tank)) {
				if (any === false) {
					App.UI.DOM.appendNewElement("h2", f, "选择一个符合条件的受孕者来提取精液");
					App.UI.DOM.appendNewElement("p", f, "孵化器设置正导致大规模体液分泌。", "scene-intro");
					any = true;
				}
				r.push(App.UI.DOM.makeElement("div",
					App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.Insemination(targetSlave, `使用${tank.slaveName}的精液。`, tank),
						exit, false, facilityControlledAspects
					)
				));
			}
		}

		if (any) {
			App.Events.addParagraph(f, r);
		} else {
			App.UI.DOM.appendNewElement("p", f, "你没有任何正在生育的奴隶在生产精子。", "note");
		}
	}

	if (V.PC.balls !== 0) {
		App.UI.DOM.appendNewElement("p", f,
			App.Medicine.Surgery.makeLink(
				new App.Medicine.Surgery.Procedures.Insemination(targetSlave, "Use your own", V.PC),
				exit, false, facilityControlledAspects
			)
		);
	} else if (V.PC.counter.storedCum > 0) {
		r = [];
		r.push(App.Medicine.Surgery.makeLink(
			new App.Medicine.Surgery.Procedures.InseminationFromStored(targetSlave, "使用你自己的一瓶", V.PC),
			exit, false, facilityControlledAspects
		));
		r.push(`<span class="detail">你储存的精子足够为${V.PC.counter.storedCum}更多${V.PC.counter.storedCum > 1 ? "slaves" : "slave"}进行人工授精.</span>`);
		App.Events.addParagraph(f, r);
	}

	function exit() {
		Engine.play("Remote Surgery");
	}

	return f;
};
