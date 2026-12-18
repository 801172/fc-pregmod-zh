App.UI.analyzePCPregnancy = function() {
	const node = new DocumentFragment();

	if (lastPassage() === "Incubator") {
		V.storedLink = "Incubator";
	} else if (lastPassage() === "Manage Personal Affairs") {
		V.storedLink = "Manage Personal Affairs";
	}
	V.nextButton = "Continue";
	V.nextLink = V.storedLink;

	const WL = V.PC.womb.length;
	const incubatorReservations = WombReserveCount(V.PC, "incubator");
	const nurseryReservations = WombReserveCount(V.PC, "nursery");
	const freeTanks = V.incubator.capacity - tankSlaveCount();
	const freeCribs = V.nurseryCribs - infantCount();
	const reservedChildren = FetusGlobalReserveCount("incubator");
	const reservedChildrenNursery = FetusGlobalReserveCount("nursery");
	let linkArray = [];

	if (WL === 0) {
		setTimeout(() => Engine.play("Manage Personal Affairs"), Engine.minDomActionDelay);
	} else {
		App.UI.DOM.appendNewElement("p", node, `你让自己舒服地躺好，并准备接受胃部检查。`, "scene-intro");

		App.Events.addParagraph(node, [App.Desc.Player.analyzePreg()]);

		App.UI.DOM.appendNewElement("h2", node, "Furthest developed pregnancy");
		App.UI.DOM.appendNewElement("p", node, `胎儿发育周数：${V.PC.preg}`);

		let p = App.UI.DOM.appendNewElement("p", node);
		if (V.incubator.capacity > 0 || V.nurseryCribs > 0) {
			let div = App.UI.DOM.appendNewElement("div", p);
			if (V.incubator.capacity > 0) {
				if (incubatorReservations > 0) {
					linkArray.push(App.UI.DOM.link(
						`将你所有的孩子从${V.incubator.name}移除`,
						() => {
							WombChangeReserveType(V.PC, "incubator", "");
						},
						[],
						"Analyze PC Pregnancy"
					));
				}
				if (incubatorReservations < WL && (reservedChildren + WL - incubatorReservations <= freeTanks)) {
					linkArray.push(App.UI.DOM.link(
						`把你所有的孩子都留在 ${V.incubator.name}`,
						() => {
							WombChangeReserveType(V.PC, "nursery", "incubator");
							WombChangeReserveType(V.PC, "", "incubator");
						},
						[],
						"Analyze PC Pregnancy"
					));
				} else if (incubatorReservations < WL) {
					App.UI.DOM.appendNewElement("span", div, `${V.incubator.name}里没有足够的空余空间容纳你其余的孩子。`);
				}
				div.append(App.UI.DOM.generateLinksStrip(linkArray));
			}

			linkArray = [];
			div = App.UI.DOM.appendNewElement("div", p);
			if (V.nursery > 0) {
				if (nurseryReservations > 0) {
					linkArray.push(App.UI.DOM.link(
						`将你所有的孩子从${V.nurseryName}移除`,
						() => {
							WombChangeReserveType(V.PC, "nursery", "");
						},
						[],
						"Analyze Pregnancy"
					));
				}
				if (nurseryReservations < WL && (reservedChildrenNursery + WL - nurseryReservations <= freeCribs)) {
					linkArray.push(App.UI.DOM.link(
						`把你所有的孩子都留在${V.nurseryName}`,
						() => {
							WombChangeReserveType(V.PC, "incubator", "nursery");
							WombChangeReserveType(V.PC, "", "nursery");
						},
						[],
						"Analyze Pregnancy"
					));
				} else if (nurseryReservations < WL) {
					App.UI.DOM.appendNewElement("span", div, `${V.nurseryName}里没有足够的空间容纳你其余的孩子们。`);
				}
				div.append(App.UI.DOM.generateLinksStrip(linkArray));
			}
		}
		App.UI.DOM.appendNewElement("h2", node, "Deep scan");
		App.UI.DOM.appendNewElement("p", node, analyzePregnancies(V.PC, false));
		transplantAndTerminateButtons(V.PC, node, {
			terminateAllText: "终止你所有的胎儿",
			terminateText: "终止 #terminatable 个你的胎儿",
			transplantAllText: "移植你所有的胎儿",
			transplantText: "移植 #transplantable 个你的胎儿",
		});
	}
	return node;
};
