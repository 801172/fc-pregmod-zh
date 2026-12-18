/**
 * UI for performing surgery. Refreshes without refreshing the passage.
 * @param {FC.SlaveState} slave
 * @param {()=>void} refresh
 * @param {boolean} [cheat=false]
 * @returns {HTMLElement}
 */
App.UI.surgeryPassageExtreme = function(slave, refresh, cheat = false) {
	const container = document.createElement("span");
	container.append(content());
	return container;

	function content() {
		const frag = new DocumentFragment();
		const {
			His, He,
			his, he
		} = getPronouns(slave);
		const facilityControlledAspects = App.Utils.assignmentControlledAspects(slave);

		if (V.seeExtreme === 1) {
			frag.append(fuckdoll(), chemLobotomy());
		}

		return frag;

		function fuckdoll() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];
			if (slave.fuckdoll === 0) {
				r.push(`${He} 是普通的性奴隶，而不是活体性玩具。`);
				if (slave.indentureRestrictions < 1 && (slave.breedingMark !== 1 || V.propOutcome === 0 || V.eugenicsFullControl === 1 || !FutureSocieties.isActive('FSRestart'))) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.Fuckdoll(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
			} else {
				r.push(`${He} 被包裹在一件 Fuckdoll 服装中。`);
				linkArray.push(App.Medicine.Surgery.makeLink(
					new App.Medicine.Surgery.Procedures.FuckdollExtraction(slave),
					refresh, cheat, facilityControlledAspects,
					));
			}
			App.Events.addNode(el, r, "div");
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}

		function chemLobotomy() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];
			if (slave.fetish !== Fetish.MINDBROKEN) {
				r.push(`${He} 心智健全。`);
			} else if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`${His}的心智已经消失；${he}要么被化学脑叶切除，要么因极端虐待而失去了${his}的心智。`);
			}
			if (slave.indentureRestrictions < 1 && (slave.breedingMark !== 1 || V.propOutcome === 0 || V.eugenicsFullControl === 1 || !FutureSocieties.isActive('FSRestart'))) {
				if (slave.fetish !== Fetish.MINDBROKEN) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.Mindbreak(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
			}
			App.Events.addNode(el, r, "div");
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}
	}
};
