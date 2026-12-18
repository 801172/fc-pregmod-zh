/** Replaces <<SetFacilityDecoration>> widget
 * @returns {DocumentFragment}
 */
App.UI.facilityRedecoration = function() {
	const el = new DocumentFragment();
	const options = new App.UI.OptionsGroup();
	const arc = V.arcologies[0];

	FutureSocieties.DecorationCleanup();

	const applicableFS = FutureSocieties.activeFSes(arc).filter(name => (arc[name] > 20));
	const decorationNames = Array.from(applicableFS, FS => FutureSocieties.decorationName(FS)).filter(Boolean);

	const activeFacilities = Object.values(App.Entity.facilities).filter(f => f.isDecorated && f.established);

	// dummy variable to make sure the first option is selected by default
	const currentSelected = {value: "none"};
	let option = options.addOption(`将所有设施的装饰值设为`, "value", currentSelected)
		.addValue("(Select option)", "none")
		.addValue("Standard", "standard");
	if (decorationNames.length > 0) {
		option.addValueList(decorationNames);
		if (decorationNames.length > 1) {
			option.addValue("Distribute Evenly", "even");
		}
	}
	option.addGlobalCallback(value => {
		console.log(value);
		let totalCost = 0;
		if (value === "even") { // Cycles through the list of available FS decorations, and distributes them to facilities round robin style.
			let i = 0;
			for (const facility of activeFacilities) {
				if (facility.decoration !== decorationNames[i]) {
					totalCost += 5000;
					facility.decoration = decorationNames[i];
				}
				i++;
				if (i >= decorationNames.length) {
					i = 0;
				}
			}
		} else if (value !== "none") {
			for (const facility of activeFacilities) {
				if (value !== "standard" && value !== facility.decoration) {
					totalCost += 5000;
				}
				facility.decoration = value;
			}
		}
		if (totalCost > 0) {
			cashX(-totalCost, "capEx");
		}
	}).pulldown();

	for (const facility of activeFacilities) {
		options.addOption(`${facility.name}的装饰风格是`, "decoration", facility)
			.addValue("Standard", "standard")
			.addValueList(decorationNames)
			.addGlobalCallback(value => {
				if (value !== "standard") {
					cashX(-5000, "capEx");
				}
			})
			.pulldown();
	}
	el.append(options.render());

	return el;
};

/**
 *
 * @param {FC.FutureSociety} FS
 * @param {Array} [items]
 * @returns {HTMLElement}
 */
App.UI.FSChangeDecoration = function(FS, items = []) {
	const el = document.createElement("div");
	el.classList.add("indent");
	if (FS === "FSNull") { return el; } // FSNull doesn't have decorations
	const FSDecoration = FS + "Decoration";
	let costs;
	switch (V.arcologies[0][FSDecoration]) {
		case 20:
			costs = 2500;
			el.append(`${V.arcologies[0].name} 未经过定制化改造以支持这一目标。 `);
			if (V.arcologies[0][FS] >= 10) {
				el.append(
					makePurchase(`修改你的生态建筑的内部媒体以支持这一目标`, costs, "capEx", {
						handler: () => {
							V.arcologies[0][FSDecoration] = 40;
						},
					}),
				);
			} else {
				el.append(`你必须先推进这一目标，之后才能解锁支持它的定制化改造。 `);
			}
			break;
		case 40:
			el.append(`${V.arcologies[0].name}'的媒体正在支持这一目标。 `);
			if (V.arcologies[0][FS] >= 30) {
				costs = 10000;
				el.append(
					makePurchase(`重新装饰你的生态建筑的公共空间以支持这一目标`, costs, "capEx", {
						handler: () => {
							V.arcologies[0][FSDecoration] = 60;
						}
					}),
				);
			} else {
				el.append(`你必须先推进此目标，才能解锁支持它的进一步自定义选项。 `);
			}
			break;
		case 60:
			el.append(`${V.arcologies[0].name}'的媒体正支持这一目标，而${V.arcologies[0].name}'s 的公共空间也已装饰以支持它。 `);
			if (V.arcologies[0][FS] >= 50) {
				costs = 10000;
				el.append(
					makePurchase(`在你的方舟城的公共空间安置奴隶，以推进此目标`, costs, "capEx", {
						handler: () => {
							V.arcologies[0][FSDecoration] = 80;
						}
					}),
				);
			} else {
				el.append(`你必须先推进此目标，才能解锁支持它的进一步自定义选项。 `);
			}
			break;
		case 80:
			el.append(`${V.arcologies[0].name}'s media is supporting this goal; ${V.arcologies[0].name}'s 的公共空间已装饰以支持它，并在其中安置奴隶以同样支持它。 `);
			if (V.arcologies[0][FS] >= 70) {
				if (FS === "FSRestart") {
					costs = 75000;
					el.append(
						makePurchase(`自定义方舟城的外观以支持此目标，并完全建立社会精英阶层`, costs, "capEx", {
							handler: () => {
								V.arcologies[0][FSDecoration] = 100;
								V.upgradeMultiplierArcology = upgradeMultiplier('engineering');
								V.upgradeMultiplierMedicine = upgradeMultiplier('medicine');
								for (const item of items) {
									_.set(V, item, 1);
								}
							}
						}),
					);
				} else {
					costs = 10000;
					el.append(
						makePurchase(`定制生态建筑的外观以支持这一目标`, costs, "capEx", {
							handler: () => {
								V.arcologies[0][FSDecoration] = 100;
								for (const item of items) {
									_.set(V, item, 1);
								}
							}
						}),
					);
				}
			} else {
				el.append(`你必须先推进此目标，才能解锁支持它的进一步自定义选项。 `);
			}
			break;
		case 100:
			el.append(`${V.arcologies[0].name}'s media is supporting this goal; ${V.arcologies[0].name}'s public spaces are decorated to support it, and have slaves stationed in them to support it. The exterior of the arcology has been remodeled to support it as well; 生态建筑已完全定制以服务这一目标。 `);
	}
	return el;
};
