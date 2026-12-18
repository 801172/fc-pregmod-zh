/**
 *
 * @param {FC.SlaveState} slave
 * @returns {HTMLElement}
 */
App.Interact.fAnimalImpreg = function(slave) {
	const node = document.createElement("div");
	let r = [];
	let eligibility;
	const {him} = getPronouns(slave);

	App.UI.DOM.appendNewElement("h2", node, `选择一只符合条件的动物使 ${him} 怀孕`);

	/* FIXME: this might not work */
	for (const canine of V.animals.canine) {
		if (canBreed(slave, getAnimal(canine))) {
			App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
				`让一名${getAnimal(canine).species !== "dog" ? getAnimal(canine).species : getAnimal(canine).name}把${him}搞怀孕`,
				() => jQuery(node).empty().append(content(canine))
			));
			eligibility = true;
		}
	}
	for (const hooved of V.animals.hooved) {
		if (canBreed(slave, getAnimal(hooved))) {
			App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
				`让一个${getAnimal(hooved).species}搞大${him}的肚子`,
				() => jQuery(node).empty().append(content(hooved))
			));
			eligibility = true;
		}
	}
	for (const feline of V.animals.feline) {
		if (canBreed(slave, getAnimal(feline))) {
			App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
				`让一名${getAnimal(feline).species !== "cat" ? getAnimal(feline).species : getAnimal(feline).name}把${him}搞怀孕`,
				() => jQuery(node).empty().append(content(feline))
			));
			eligibility = true;
		}
	}
	if (!eligibility) {
		App.UI.DOM.appendNewElement("div", node, `你没有能让${him}受孕的动物`, ['note']);
	}
	App.Events.addParagraph(node, r);
	return node;

	function content(animal) {
		const el = new DocumentFragment();
		r.push(`你让一名仆从带领`);
		if (animal.species !== "dog" && animal.species !== "cat") {
			r.push(animal.species);
		} else {
			r.push(animal.name);
		}
		r.push(`拴着一条绳子，然后喂他一种特别的美食，其中掺杂了大量春药和血管扩张剂。它们的效果非常迅速，而`);
		if (animal.species !== "dog" && animal.species !== "cat") {
			r.push(`${animal.species}'s`);
		} else {
			r.push(`${animal.name}'s`);
		}
		r.push(`${animal.dickSize}的阴茎迅速挺立起来。`);

		return el;
	}
};
