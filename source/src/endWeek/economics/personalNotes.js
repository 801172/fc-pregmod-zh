/**
 * @returns {DocumentFragment}
 */
App.EndWeek.personalNotes = function() {
	const el = new DocumentFragment();
	let r = [];

	if (V.useTabs === 0) {
		App.UI.DOM.appendNewElement("h2", el, `个人笔记`);
	}

	if (V.seeReportPCImage) {
		App.UI.DOM.drawPCRight(el);
	}

	if (V.playerAging !== 0) {
		let birthday = `你的生日是 `;
		if (V.PC.birthWeek === 51) {
			birthday += `下周`;
			if (V.playerAging === 2) {
				birthday += `; you'll be turning ${V.PC.actualAge + 1}`;
			}
		} else {
			birthday += `在${52 - V.PC.birthWeek}周内`;
		}
		birthday += `.`;
		r.push(birthday);
	}

	App.Events.addParagraph(el, r);
	r = [];

	if (V.useTabs === 1) {
		App.UI.DOM.appendNewElement("h2", el, `外貌`);
	}

	r.push(App.Desc.Player.pNotesBoobs());
	r.push(App.Desc.Player.pNotesBelly());
	r.push(App.Desc.Player.pNotesCrotch());
	r.push(App.Desc.Player.pNotesButt());

	App.Events.addParagraph(el, r);
	r = [];

	if (V.useTabs === 1) {
		App.UI.DOM.appendNewElement("h2", el, `饮食`);
	}
	r.push(App.EndWeek.Player.diet());

	App.Events.addParagraph(el, r);
	r = [];

	if (V.useTabs === 1) {
		App.UI.DOM.appendNewElement("h2", el, `体格`);
	}

	r.push(App.EndWeek.Player.longTermEffects());
	r.push(App.EndWeek.Player.mobility());

	App.Events.addParagraph(el, r);
	r = [];

	if (V.useTabs === 1) {
		App.UI.DOM.appendNewElement("h2", el, `药物`);
	}
	r.push(App.EndWeek.Player.drugs());

	if (V.useTabs === 1) {
		App.UI.DOM.appendNewElement("h2", el, `健康`);
	}
	r.push(App.EndWeek.Player.health());

	App.Events.addParagraph(el, r);
	return el;
};
