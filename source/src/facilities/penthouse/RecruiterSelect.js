/**
 * Builds the Recruiter Management UI
 * @returns {DocumentFragment}
 */
App.Facilities.RecruiterSelect = function() {
	const f = document.createDocumentFragment();
	const recruiterCap = document.createDocumentFragment();
	let specializations = document.createElement("div");
	let r = [];

	App.UI.DOM.appendNewElement("h1", f, "招募者管理");
	if (S.Recruiter) {
		const {He, he, his} = getPronouns(S.Recruiter);

		// Recruiter target
		App.UI.DOM.appendNewElement("span", f, `${SlaveFullName(S.Recruiter)}正在担任你的招募员，目前${V.recruiterTarget !== "other arcologies" ? 'recruiting girls. ' : 'acting as a sexual Ambassador'}`);
		if (V.recruiterTarget === "other arcologies") {
			const externalArcology = V.arcologies.find(s => s.direction === V.arcologies[0].influenceTarget);
			if (!externalArcology) {
				App.UI.DOM.appendNewElement("span", f, `. `);
				App.UI.DOM.appendNewElement("span", f, `由于你尚未选择另一个要影响的生态建筑，你的招募者的才能正在白白浪费。选择一个影响目标来运用这些才能。`, "red");
			} else {
				App.UI.DOM.appendNewElement("span", f, ` 向 ${externalArcology.name}。 `);
			}
		}
		f.append(App.UI.DOM.link("移除招募者", () => {
			removeJob(S.Recruiter, Job.RECRUITER);
		},
		[], "Main"
		));

		App.UI.DOM.appendNewElement("p", f);
		f.append(`你的招募者将瞄准${V.recruiterTarget}，`);
		if (V.recruiterTarget === "desperate whores") {
			f.append("他们会技艺娴熟但并不健康。");
		} else if (V.recruiterTarget === "young migrants") {
			f.append("她们会年轻且缺乏经验，但身体不健康。");
		} else if (V.recruiterTarget === "recent divorcees") {
			f.append("它们会成熟的。");
		} else if (V.recruiterTarget === "expectant mothers") {
			f.append("她们会怀孕，而且很可能不健康。");
		} else if (V.recruiterTarget === "dissolute sissies") {
			f.append("他们出生时将是男性，并有一些经验。 ");
		} else if (V.recruiterTarget === "reassignment candidates") {
			f.append("他们会生为男性。 ");
		} else if (V.recruiterTarget === "other arcologies") {
			f.append("他们会任命招聘者为性爱大使。 ");
		}

		r.push(App.UI.DOM.link(`绝望的妓女`, () => {
			V.recruiterTarget = "绝望的妓女";
			App.UI.reload();
		}));
		r.push(App.UI.DOM.link("年轻移民", () => {
			V.recruiterTarget = "年轻移民";
			App.UI.reload();
		}));
		r.push(App.UI.DOM.link("近期离异者", () => {
			V.recruiterTarget = "最近离婚的人";
			App.UI.reload();
		}));

		if (V.seeDicks !== 100 && V.seePreg !== 0) {
			r.push(App.UI.DOM.link("孕妇", () => {
				V.recruiterTarget = "怀孕的妇女";
				App.UI.reload();
			}));
		}
		if (V.seeDicks !== 0) {
			r.push(App.UI.DOM.link("放荡的伪娘", () => {
				V.recruiterTarget = "堕落的娘娘腔";
				App.UI.reload();
			}));
			r.push(App.UI.DOM.link("性别重置候选人", () => {
				V.recruiterTarget = "再分配候选人";
				App.UI.reload();
			}));
		}
		if (V.arcologies.length > 1) {
			r.push(App.UI.DOM.link("其他生态建筑的文化", () => {
				V.oldRecruiterTarget = V.recruiterTarget;
				V.recruiterTarget = "其他摩天城市";
				App.UI.reload();
			}));
		}
		App.UI.DOM.appendNewElement("div", f, App.UI.DOM.generateLinksStrip(r));
		App.UI.DOM.appendNewElement("p", f);

		// Recruiter specializations
		App.UI.DOM.appendNewElement("div", specializations, `任何技能等级的招募者都可以利用优生SMR来针对特定个体。`);
		App.UI.DOM.appendNewElement("div", specializations, `更熟练的招募者还可以专门锁定特定人群，而不依赖于优生学SMR。`);
		App.UI.DOM.appendNewElement("p", specializations);

		const allowedSpecializations = getMaxRecruiterSpecializations();
		if (allowedSpecializations === 0) {
			App.UI.DOM.appendNewElement("div", specializations, `${S.Recruiter.slaveName}不够熟练，无法专精，但${he} ${policies.countEugenicsSMRs() > 0 ? 'can' : 'could'}可以利用优生SMR来引导${his}的工作。`, ["note"]);
		} else {
			App.UI.DOM.appendNewElement("div", specializations, `${S.Recruiter.slaveName} 技艺娴熟，足以运用${allowedSpecializations}的专长${allowedSpecializations > 1 ? 's' : ''}。`, ["note"]);
		}

		const eugenicsCheckbox = App.UI.DOM.makeCheckbox("recruiterEugenics");
		const eugenicsLabel = App.UI.DOM.makeElement("label", " 只针对能通过优生学SMR的个体。");
		eugenicsLabel.htmlFor = eugenicsCheckbox.id = "recruiterEugenics";
		specializations.append(eugenicsCheckbox);
		specializations.append(eugenicsLabel);

		App.UI.DOM.appendNewElement("div", specializations, ` ${He} 只会招募符合以下条件的奴隶：`);
		let checkboxes = [];
		// Only allow specializations based on recruiter skill, and display eugenics SMR selections
		const updateCheckboxes = () => {
			// Reset all checkboxes to start fresh each time
			checkboxes
				.forEach(checkbox => {
					checkbox.disabled = false;
					checkbox.checked = V.recruiterSpecializations[checkbox.name] === Number(checkbox.value);
				});

			// Disable checkboxes with eugenics SMR applied if we're using them
			if (eugenicsCheckbox.checked) { // Hasn't updated V.recruiterEugenics yet
				checkboxes
					.filter(checkbox => checkbox.dataset.smrActive)
					.forEach(checkbox => {
						checkbox.disabled = true;
						checkbox.checked = true;

						// Disable other radio buttons too
						checkboxes.forEach(checkboxB => {
							if (checkbox.name !== checkboxB.name) {
								return;
							}
							if (checkboxB === checkbox) {
								return;
							}

							checkboxB.disabled = true;
							checkboxB.checked = false;
						});
					});
			}

			// Disable and maybe uncheck inputs if recruiter isn't skilled enough
			const chosenSpecs = checkboxes.filter((checkbox) => {
				if (!checkbox.checked) {
					return false;
				}
				if (checkbox.value === "0") {
					return false;
				}
				if (eugenicsCheckbox.checked && checkbox.dataset.smrActive) { // Hasn't updated V.recruiterEugenics yet
					return false;
				}
				return checkbox.checked;
			});
			const numChosenSpecs = chosenSpecs.length;
			if (numChosenSpecs >= allowedSpecializations) {
				if (numChosenSpecs > allowedSpecializations) {
					// Too many are checked so uncheck some of them
					let checkedSoFar = 0;
					chosenSpecs.forEach((checkbox) => {
						if (checkbox.checked) {
							checkedSoFar++;
							if (checkedSoFar > allowedSpecializations) {
								checkbox.checked = false;
								checkbox.onchange();
							}
						}
					});
				}

				// Disable unavailable inputs
				checkboxes
					.filter(checkbox => {
						if (checkbox.checked) {
							// You can always un-check
							return false;
						}

						if (checkboxes.some(checkboxB => checkboxB.name === checkbox.name && checkboxB.value !== "0" && checkboxB.checked)) {
							// You can always choose another radio
							return false;
						}
						return true;
					})
					.forEach(checkbox => checkbox.disabled = true);
			}
		};
		eugenicsCheckbox.onclick = updateCheckboxes;

		/**
		 * @type {[string, [string, number, string | null][]][]}
		 */
		const availableSpecializations = [
			["beauty", [
				["Beautiful", 1, "faceSMR"]
			]],
			["height", [
				["Tall", 1, "heightSMR"],
				["Short", 2, null],
			]],
			["intelligence", [
				["Intelligent", 1, "intelligenceSMR"],
				["Unintelligent", 2, null],
			]],
		];

		// Ensure there are options for turning off radios
		for (const [spec, options] of availableSpecializations) {
			if (options.length > 1) {
				options.unshift([`Any ${spec}`, 0, null]);
			}
		}

		for (const [spec, options] of availableSpecializations) {
			const field = App.UI.DOM.appendNewElement("div", specializations, "", ["indent"]);

			for (const [label, value, smrName] of options) {
				const type = options.length > 1 ? "radio" : "checkbox";

				const checkbox = Object.assign(document.createElement("input"), {
					type: type,
					name: spec,
					value: value,
					checked: V.recruiterSpecializations[spec] === value,
					onchange: function() {
						V.recruiterSpecializations[spec] = this.checked ? value : 0;
						updateCheckboxes();
					},
					id: `招聘专员-专精-${spec}-${value}`
				});
				if (V.policies.SMR.eugenics[smrName] === 1) {
					checkbox.dataset.smrActive = 'true';
				}
				checkboxes.push(checkbox);
				field.append(checkbox);

				field.append(Object.assign(document.createElement("label"), {
					htmlFor: `招聘专员-专精-${spec}-${value}`,
					textContent: ` ${label}`,
					className: "ra-radio-label"
				}));
			}

			specializations.append(field);
		}
		App.UI.DOM.appendNewElement("div", specializations, `针对更具体的人选会增加招募所需的时间，具体取决于针对了多少个方面。`, ["note"]);

		updateCheckboxes();
		App.UI.DOM.appendNewElement("div", f, specializations);
		App.UI.DOM.appendNewElement("p", f);

		// Recruiter idle rule
		f.append("在以下情况下暂停主动招募并专注于宣传：");
		if (V.recruiterIdleRule === "number") {
			f.append(`拥有 ${V.recruiterIdleNumber} 名性奴隶`);
		} else if (V.recruiterIdleRule === "facility") {
			const idleTarget = App.Utils.recruiterFacilitySpace();
			f.append(`匹配设施扩建， `);
			if (idleTarget > 20) {
				f.append(`${idleTarget} positions.`);
			} else {
				f.append("20个位置（规则最低）。");
			}
		} else {
			f.append("始终招募");
		}

		r = [];
		r.push(App.UI.DOM.link("始终招募", () => {
			V.recruiterIdleRule = "always";
			App.UI.reload();
		}));
		r.push(App.UI.DOM.link("设施与领导层", () => {
			V.recruiterIdleRule = "facility";
			App.UI.reload();
		}));
		recruiterCap.append(App.UI.DOM.link("设定为此数量的奴隶 ", () => {
			V.recruiterIdleRule = "number";
			App.UI.reload();
		}));
		if (V.recruiterIdleRule === "number") {
			recruiterCap.append(App.UI.DOM.makeTextBox(V.recruiterIdleNumber, (v) => {
				V.recruiterIdleNumber = v;
				Engine.play(passage());
			}, true));
		}
		r.push(recruiterCap);
		App.UI.DOM.appendNewElement("div", f, App.UI.DOM.generateLinksStrip(r));
		App.UI.DOM.appendNewElement("div", f, "“设施”不包括牢房区、教室、水疗中心、诊所的培训名额（但包括那些负责人）");

		V.recruiterIdleNumber = Math.max(Math.trunc(Number(V.recruiterIdleNumber) || 20), 20);
	} else {
		f.append(`未指派招募员，请从你忠心的奴隶中任命一位。`);
	}

	f.append(App.UI.SlaveList.facilityManagerSelection(App.Entity.facilities.penthouse, "Recruiter Select"));
	return f;
};
