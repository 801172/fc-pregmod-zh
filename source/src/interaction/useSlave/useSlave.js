/**
 * Creates a new sex scene.
 * @param {FC.SlaveState} slave
 * @returns {HTMLDivElement}
 */
App.UI.SlaveInteract.useSlave = function(slave) {
	// Declarations
	const playerState = new App.UI.SlaveInteract.CharacterState();
	const slaveState = new App.UI.SlaveInteract.CharacterState();
	setUpClothing(playerState, slaveState);

	const PC = V.PC;
	const tempSlave = new App.UI.SlaveInteract.Clone(slave)
		.assign(slaveState)
		.getSlave();

	const {he, him, his} = getPronouns(slave);

	/** @type {FC.UseSlave.Option[]} */
	const log = [];
	/** @enum {string} */
	const none = "none";

	let introShown = false;

	const div = document.createElement("div");

	div.id = 'use-slave-container';
	div.append(main());

	return div;

	// Main Loop
	function main() {
		const div = document.createElement("div");

		if (playerState.lust < 100) {
			if (introShown) {
				div.append(options());
			} else {
				div.append(intro());
			}
		} else {
			if (introShown) {
				div.append(`你的体力已耗尽。`);
			} else {
				App.UI.DOM.appendNewElement("span", div, `你最近与 ${him} 发生过性关系`, ["note"]);
			}
		}

		return div;
	}

	// Text Functions
	function intro() {
		introShown = true;

		const mainSpan = App.UI.DOM.makeElement("span", `使用 ${him} 并取得控制：`);

		if (tempSlave.devotion > 50) {
			const intro = App.UI.DOM.makeElement("div", `你把 ${tempSlave.slaveName} 拉近，告诉 ${him} 你想和他/她做爱。和 ${tempSlave.mouthAccessory === none
				? `a ${Beauty(tempSlave) > 150 && tempSlave.face > 10 ? `pretty` : `quick`} smile`
				: `as much of a smile as ${his} ${tempSlave.mouthAccessory} will allow`
			}, ${he} 明确表示你的示好并非不受欢迎。`);

			intro.append(options());
			mainSpan.append(App.UI.DOM.linkReplace(
				`与${him}做爱`,
				intro
			));

			return mainSpan;
		} else if (tempSlave.devotion > 20) {
			const intro = App.UI.DOM.makeElement("div", `你告诉 ${tempSlave.slaveName} 你想和 ${him} 发生关系。虽然 ${he} 看起来有些犹豫，但你语气中的坚定和眼神让 ${he} 明白自己别无选择，${he} 不情愿地同意了。`);

			intro.append(options());
			mainSpan.append(App.UI.DOM.linkReplace(
				`Fuck ${him}`,
				intro
			));

			return mainSpan;
		} else {
			const intro = App.UI.DOM.makeElement("div", `你告诉${tempSlave.slaveName}，你打算去fuck ${him}，不管${he}是否喜欢。${he}投向你的匕首目光几乎可以触摸到，但${he}知道${he}最终别无选择。`);

			intro.append(options());
			mainSpan.append(App.UI.DOM.linkReplace(
				`Rape ${him}`,
				intro
			));

			return mainSpan;
		}
	}

	// Generator Functions
	function options() {
		const optionsDiv = document.createElement("div");
		const options = App.UI.SlaveInteract.useSlave.options(PC, tempSlave, slave, playerState, slaveState);

		const contextual = generateOptions(options.contextual, optionsDiv);
		const face = generateOptions(options.face, optionsDiv);
		const chest = generateOptions(options.chest, optionsDiv);
		const crotch = generateOptions(options.crotch, optionsDiv);
		const general = generateOptions(options.general, optionsDiv);
		const clothing = generateOptions(options.clothing, optionsDiv);

		optionsDiv.append(contextual, face, chest, crotch, general, clothing);

		return optionsDiv;
	}

	/**
	 * @param {Array<FC.UseSlave.Option>} arr
	 * @param {HTMLDivElement} div
	 * @returns {HTMLDivElement}
	 */
	function generateOptions(arr, div) {
		const mainDiv = document.createElement("div");

		const availableOptions = arr.filter(option => option.prereq());

		mainDiv.append(generateLinks(availableOptions, div));

		return mainDiv;
	}

	/**
	 * @param {Array<FC.UseSlave.Option>} available
	 * @param {HTMLDivElement} div
	 */
	function generateLinks(available, div) {
		const links = [];

		available.forEach((e) => links.push(App.UI.DOM.link(e.link, () => {
			div.innerHTML = e.desc;
			div.append(App.UI.DOM.makeElement("div", e.reaction, ['indent', 'italics']));

			log.push(new App.UI.SlaveInteract.Option(e.link, e.desc, e.tooltip, e.prereq, e.effect, e.reaction));

			e.effect();

			if (V.debugMode) {
				console.log(
					playerState,
					slaveState,
					log,
				);
			}

			div.append(main());

			div.scrollTop = div.scrollHeight - div.clientHeight;
		}, null, '', e.tooltip)));

		return App.UI.DOM.generateLinksStrip(links);
	}

	// Helper functions

	// Adjust characters' clothing state before scene is shown
	function setUpClothing(playerState, slaveState) {
		// Assume the PC is fully clothed. Remove the bra if boobs are small/nonexistent.
		if (V.PC.boobs < 300) {
			playerState.clothing.bra = false;
		}
		// If slave boobs are small/nonexistent, default to no bra.
		if (slave.boobs < 300) {
			slaveState.clothing.bra = false;
		}
		// Adjust slave clothing state based on their outfit.
		const nakedOutfits = ["no clothing", "body oil"];
		const pantyOutfits = ["a skimpy loincloth", "a thong", "panties", "striped panties"];
		const braOutfits = ["a bra", "a sports bra", "a striped bra"];
		const pantyBraOutfits = ["a slutty outfit", "attractive lingerie", "孕妇穿的迷人内衣", "kitty lingerie", "panties and pasties", "striped underwear"];
		const noUnderwearOutfits = ["a burkini", "a comfortable bodysuit", "一件紧身的帝国式连体衣", "a cybersuit", "a fallen nuns habit", "a leotard", "a latex catsuit", "a monokini", "一件连体泳衣", "a scalemail bikini", "a slutty klan robe", "一个 slutty 的女仆装", "一个 slutty 的护士装", "一个 slutty 的小马装", "a slutty qipao", "一个 slutty 的党卫军制服", "a string bikini", "a succubus outfit", "a toga", "an apron", "chains", "clubslut netting", "harem gauze", "overalls", "overalls and flannel", "restrictive latex", "shibari ropes", "slutty business attire", "slutty jewelry", "uncomfortable straps"]; // ex. swimsuits, slutty jewelry, bodysuits
		const noBottomOutfits = ["a button-up shirt", "a sweater", "a t-shirt", "a tank-top", "a tube top", "一件超大号T恤"];
		const noTopOutfits = ["boyshorts", "cutoffs", "jeans", "leather pants", "sport shorts"];

		if (nakedOutfits.includes(slave.clothes)) {
			slaveState.clothing.top.isOff = true;
			slaveState.clothing.bottom.isOff = true;
			slaveState.clothing.bra = false;
			slaveState.clothing.underwear = false;
		} else if (pantyOutfits.includes(slave.clothes)) {
			slaveState.clothing.top.isOff = true;
			slaveState.clothing.bottom.isOff = true;
			slaveState.clothing.bra = false;
		} else if (braOutfits.includes(slave.clothes)) {
			slaveState.clothing.top.isOff = true;
			slaveState.clothing.bottom.isOff = true;
			slaveState.clothing.underwear = false;
		} else if (pantyBraOutfits.includes(slave.clothes)) {
			slaveState.clothing.top.isOff = true;
			slaveState.clothing.bottom.isOff = true;
		} else if (noUnderwearOutfits.includes(slave.clothes)) {
			slaveState.clothing.bra = false;
			slaveState.clothing.underwear = false;
		} else if (noBottomOutfits.includes(slave.clothes)) {
			slaveState.clothing.bottom.isOff = true;
			slaveState.clothing.underwear = false;
		} else if (noTopOutfits.includes(slave.clothes)) {
			slaveState.clothing.top.isOff = true;
			slaveState.clothing.bra = false;
		}
	}
};
