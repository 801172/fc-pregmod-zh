App.Markets["空壳奴隶"] = function() {
	const el = new DocumentFragment();
	let r = [];

	if (V.huskSlaveOrdered === 0) {
		r.push(`你下达了一项新命令，让一个脑死亡奴隶被留出来供你使用。`);
	} else {
		r.push(`你查看你发布的空壳订单。`);
	}
	r.push(`您的订单要求一具具有以下特征的身体：`);

	App.UI.DOM.appendNewElement("p", el, r.join(" "));

	setupHusk();
	el.append(age());
	el.append(sex());
	el.append(nationality());
	el.append(raceSelect());
	el.append(virginity());
	App.UI.DOM.appendNewElement("h2", el, "预约");
	el.append(reserve());
	return el;

	function setupHusk() {
		if (V.huskSlave.dick === 0 && V.huskSlave.vagina === -1) {
			V.huskSlave.vagina = 0;
		}
		V.huskSlave.age = Math.clamp(V.huskSlave.age, V.minimumSlaveAge, V.retirementAge - 1);
	}
	function age() {
		const p = document.createElement("p");
		App.UI.DOM.appendNewElement("div", p, "年龄：");
		App.UI.DOM.appendNewElement(
			"div",
			p,
			App.UI.DOM.makeTextBox(
				V.huskSlave.age,
				v => {
					V.huskSlave.age = v;
					refresh();
				},
				true
			)
		);
		return p;
	}
	function sex() {
		const p = document.createElement("p");
		p.append("Sex: ");
		if (V.huskSlave.sex === 1) {
			p.append(`Female.`);
		} else if (V.huskSlave.sex === 2) {
			p.append(`Male.`);
		} else if (V.huskSlave.sex === 3) {
			p.append(`Futanari.`);
		}
		const choices = {
			Female: 1,
			Male: 2,
			Both: 3
		};
		p.append(links(choices, "sex"));
		return p;
	}

	function nationality() {
		const p = document.createElement("p");
		App.UI.DOM.appendNewElement("div", p, "国籍：");
		App.UI.DOM.appendNewElement(
			"div",
			p,
			App.UI.DOM.makeTextBox(
				V.huskSlave.nationality,
				v => {
					V.huskSlave.nationality = v;
					refresh();
				},
			)
		);
		const nationalityLinks = {};
		for (const n of App.Data.misc.baseNationalities.concat(["Stateless"])) {
			nationalityLinks[App.Data.misc.nationalityNames[n] || n] = n;
		}
		p.append(links(nationalityLinks, "nationality"));
		return p;
	}

	function raceSelect() {
		const p = document.createElement("p");
		App.UI.DOM.appendNewElement("div", p, "种族：");
		App.UI.DOM.appendNewElement(
			"div",
			p,
			App.UI.DOM.makeTextBox(
				V.huskSlave.race,
				v => {
					V.huskSlave.race = v;
					refresh();
				},
			)
		);

		const linkArray = [];
		const races = new Map(App.Data.misc.filterRacesPublic);
		races.set("不重要", "不重要");
		for (const [race, capRace] of races) {
			if (V.huskSlave.race === race) {
				linkArray.push(
					App.UI.DOM.disabledLink(
						capRace,
						["当前选择"]
					)
				);
			} else {
				linkArray.push(
					App.UI.DOM.link(
						capRace,
						() => {
							V.huskSlave.race = race;
							refresh();
						}
					)
				);
			}
		}
		App.UI.DOM.appendNewElement("div", p, App.UI.DOM.generateLinksStrip(linkArray));
		return p;
	}
	function virginity() {
		const p = document.createElement("p");
		p.append("Virginity: ");
		if (V.huskSlave.sex === 1) {
			p.append(`Female.`);
		} else if (V.huskSlave.sex === 2) {
			p.append(`Male.`);
		} else if (V.huskSlave.sex === 3) {
			p.append(`Futanari.`);
		}
		const choices = {
			"Important": 0,
			"不重要": 1,
		};
		p.append(links(choices, "virgin"));
		return p;
	}

	function reserve() {
		const p = document.createElement("p");
		App.UI.DOM.appendNewElement("div", p, `预订一具身体需预付${cashFormat(10000)}。取消订单会退款；不过，如果交付的身体被拒收，你的钱将不予退还。`);

		if (V.huskSlaveOrdered === 1) {
			p.append(
				App.UI.DOM.link(
					`撤回身体订单`,
					() => {
						V.huskSlaveOrdered = 0;
						cashX(10000, "slaveTransfer");
					},
					[],
					"Main"
				)
			);
		} else if (V.cash < 10000) {
			App.UI.DOM.appendNewElement("span", p, `你缺乏信用点，无法预订身体。`, "note");
		} else {
			p.append(
				App.UI.DOM.link(
					`发布身体订单`,
					() => {
						V.huskSlaveOrdered = 1;
						cashX(-10000, "slaveTransfer");
					},
					[],
					"Main"
				)
			);
		}

		return p;
	}

	function links(choices, global) {
		const linkArray = [];
		if (Array.isArray(choices)) {
			for (let i = 0; i < choices.length; i++) {
				makeLink(choices[i], choices[i]);
			}
		} else {
			for (const choice in choices) {
				makeLink(choice, choices[choice]);
			}
		}
		return App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray));

		function makeLink(title, value) {
			if (V.huskSlave[global] === value) {
				linkArray.push(
					App.UI.DOM.disabledLink(
						title,
						["当前选择"]
					)
				);
			} else {
				linkArray.push(
					App.UI.DOM.link(
						title,
						() => {
							V.huskSlave[global] = value;
							refresh();
						}
					)
				);
			}
		}
	}

	function refresh() {
		jQuery("#slave-markets").empty().append(App.Markets["空壳奴隶"]);
	}
};
