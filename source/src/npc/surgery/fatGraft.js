/**
 * @param {FC.SlaveState} slave
 * @param {()=>void} refreshPage
 */
App.UI.SlaveInteract.fatGraft = function(slave, refreshPage) {
	let availableFat = Math.round(slave.weight / 10);
	let boobFat = 0;
	let buttFat = 0;
	let buttFatSpent = 0;
	let availableFatPreview = 0;
	let buttFatPreview = 0;

	const container = document.createElement("div");
	container.append(content());

	if (Dialog.isOpen()) {
		Dialog.close();
	}
	Dialog.create("Fat Grafting");
	Dialog.append(container);
	Dialog.open();


	function content() {
		const el = new DocumentFragment();
		let r = [];
		const {His, his} = getPronouns(slave);
		const facilityControlledAspects = App.Utils.assignmentControlledAspects(slave);
		let p;
		let linkArray = [];
		availableFatPreview = availableFat;
		buttFatPreview = 0;
		while (availableFatPreview >= buttCost(buttFat + buttFatPreview)) {
			availableFatPreview -= buttCost(buttFat + buttFatPreview);
			buttFatPreview++;
		}
		r.push(`所有多余的体脂都被采集，足够为每侧乳房增加 ${availableFat * 100}ccs 或使 ${buttFatPreview} 臀部尺寸增加到 ${his}。`);
		if (availableFat === 0) {
			r.push(`所有脂肪已标记为可用。`);
		} else {
			r.push(`总计 ${availableFat} ${(availableFat === 1) ? `unit remains` : `units remain`}.`);
		}
		App.Events.addNode(el, r, "p", "scene-intro");

		// Boobs
		p = App.UI.DOM.appendNewElement("p", el);
		App.UI.DOM.appendNewElement("div", p, `${boobFat} 单位的脂肪将被添加到 ${his} 乳房中，以获得 ${boobFat * 100}cc 的尺寸增长。`);
		if (availableFat > 0) {
			linkArray.push(
				App.UI.DOM.link(
					"Increase",
					() => {
						boobFat++;
						availableFat--;
						refresh();
					}
				)
			);
		} else {
			linkArray.push(App.UI.DOM.disabledLink(`没有可用的脂肪了。`, []));
		}
		if (boobFat > 0) {
			linkArray.push(
				App.UI.DOM.link(
					"Decrease",
					() => {
						boobFat--;
						availableFat++;
						refresh();
					}
				)
			);
		} else {
			linkArray.push(App.UI.DOM.disabledLink(`没有脂肪用于乳房标记。`, []));
		}
		App.UI.DOM.appendNewElement("div", p, App.UI.DOM.generateLinksStrip(linkArray));

		// Ass
		p = App.UI.DOM.appendNewElement("p", el);
		linkArray = [];
		App.UI.DOM.appendNewElement("div", p, `将向${his}的臀部添加${buttFatSpent}单位脂肪，尺寸增加${buttFat}。`);
		if (slave.butt + buttFat >= 20) {
			linkArray.push(App.UI.DOM.disabledLink(`${His}的臀部太大，无法再增加脂肪。`, []));
		} else if (availableFat / buttCost() >= 1) {
			linkArray.push(
				App.UI.DOM.link(
					"Increase",
					() => {
						buttFatSpent += buttCost();
						availableFat -= buttCost();
						buttFat++;
						refresh();
					}
				)
			);
		} else if (availableFat) {
			linkArray.push(App.UI.DOM.disabledLink(`剩余的脂肪不足以让${his}的臀部增大整整一个尺寸。`, []));
		} else {
			linkArray.push(App.UI.DOM.disabledLink(`没有可用的脂肪了。`, []));
		}
		if (buttFat > 0) {
			linkArray.push(
				App.UI.DOM.link(
					"Decrease",
					() => {
						buttFat--;
						buttFatSpent -= buttCost();
						availableFat += buttCost();
						refresh();
					}
				)
			);
		} else {
			linkArray.push(App.UI.DOM.disabledLink(`没有标记用于臀部的脂肪。`, []));
		}
		App.UI.DOM.appendNewElement("div", p, App.UI.DOM.generateLinksStrip(linkArray));
		App.UI.DOM.appendNewElement("p", el, App.Medicine.Surgery.makeLink(
			new App.Medicine.Surgery.Procedures.FatGraft(slave, boobFat, buttFat),
			refreshPage, false, facilityControlledAspects
		));
		return el;
	}

	// Butt sizes grow nonlinearly, which this function approximates by scaling fat cost to current size
	function buttCost(bF = buttFat) {
		return Math.ceil((slave.butt + bF) / 4);
	}

	function refresh() {
		App.UI.DOM.replace(container, content());
	}
};
