/**
 * @file Functions for rendering lists of slave summaries for various purposes. This includes
 * lists for the penthouse/facilities, selecting a slaves, facility leaders.
 *
 * For documentation see devNotes/slaveListing.md
 */

App.UI.SlaveList = {};

/**
 * @callback slaveTextGenerator
 * @param {FC.SlaveState} slave
 * @returns {string}
 */

/**
 * @callback slaveToElement
 * @param {FC.SlaveState} slave
 * @returns {HTMLElement|DocumentFragment}
 */

/**
 * @param {number[]} IDs
 * @param {Array.<{id: number, rejects: string[]}>} rejectedSlaves
 * @param {slaveToElement} interactionLink
 * @param {slaveToElement} [postNote]
 * @returns {DocumentFragment}
 */
App.UI.SlaveList.render = function(IDs, rejectedSlaves, interactionLink, postNote) {
	const facilityPassages = new Set(
		["Main", "女仆长套房", "Spa", "Brothel", "Club", "Arcade", "Clinic", "Schoolroom", "Dairy", "Farmyard",
			"仆役宿舍", "主卧套房", "Cellblock"]);

	// required, if multiple list are displayed on the same passage
	const uuid = generateNewID();
	const passageName = passage();

	const res = document.createDocumentFragment();

	/** @type {App.Art.SlaveArtBatch} */
	let batchRenderer = null;
	if (V.seeImages === 1 && V.seeSummaryImages === 1) {
		batchRenderer = new App.Art.SlaveArtBatch(IDs, 1);
		res.appendChild(batchRenderer.writePreamble());
	}

	res.append(createQuickList(IDs, uuid));

	const fcs = App.Entity.facilities;
	const penthouse = fcs.penthouse;

	let anyFacilityExists = false;

	for (const f of Object.values(fcs)) {
		if (f !== penthouse && f.established) {
			anyFacilityExists = true;
			break;
		}
	}

	let showTransfers = false;
	if (anyFacilityExists) {
		if (facilityPassages.has(passageName)) {
			V.returnTo = passageName;
			showTransfers = true;
		}
	}

	for (const sid of IDs) {
		let slaveSummary = renderSlave(sid, interactionLink, showTransfers, postNote);
		let slaveDiv = document.createElement("div");
		slaveDiv.id = `奴隶-${sid}-${uuid}`;
		slaveDiv.classList.add("slaveSummary");
		if (V.slavePanelStyle === 2) {
			slaveDiv.classList.add("card");
		}
		slaveDiv.appendChild(slaveSummary);
		res.appendChild(slaveDiv);
	}

	for (const rs of rejectedSlaves) {
		const slave = getSlave(rs.id);
		const rejects = rs.rejects;
		const slaveName = SlaveFullName(slave);
		let slaveDiv = document.createElement("div");
		slaveDiv.id = `slave-${slave.ID}`;
		slaveDiv.style.setProperty("clear", "both");
		if (rejects.length === 1) {
			slaveDiv.innerHTML = rejects[0];
		} else {
			slaveDiv.appendChild(document.createTextNode(`${slaveName}: `));
			let ul = document.createElement("ul");
			for (const reject of rejects) {
				const li = document.createElement("li");
				li.innerHTML = reject;
				ul.appendChild(li);
			}
			slaveDiv.appendChild(ul);
		}
		res.appendChild(slaveDiv);
	}

	return res;


	/**
	 * @param {number} id
	 * @param {slaveToElement} interactionLink
	 * @param {boolean} showTransfers
	 * @param {slaveToElement} [postNote]
	 * @returns {DocumentFragment}
	 */
	function renderSlave(id, interactionLink, showTransfers, postNote) {
		let res = document.createDocumentFragment();
		if (V.slavePanelStyle === 0) {
			res.appendChild(document.createElement("br"));
		} else if (V.slavePanelStyle === 1) {
			res.appendChild(App.UI.sectionBreak());
		}
		const slave = getSlave(id);

		if (batchRenderer && (!V.seeCustomImagesOnly || (V.seeCustomImagesOnly && slave.custom.image))) {
			let imgDiv = document.createElement("div");
			imgDiv.classList.add("imageRef", "smlImg", "margin-right");
			imgDiv.appendChild(batchRenderer.render(slave));
			res.appendChild(imgDiv);
		}
		// res.push(dividerAndImage(slave));
		res.appendChild(interactionLink(slave));

		SlaveStatClamp(slave);
		slave.trust = Math.trunc(slave.trust);
		slave.devotion = Math.trunc(slave.devotion);
		slave.health.condition = Math.trunc(slave.health.condition);
		slave.health.shortDamage = Math.trunc(slave.health.shortDamage);
		slave.health.longDamage = Math.trunc(slave.health.longDamage);
		slave.health.illness = Math.trunc(slave.health.illness);
		slave.health.tired = Math.trunc(slave.health.tired);
		slave.health.health = Math.trunc(slave.health.health);
		res.appendChild(document.createTextNode(' 将 '));
		const assignment = document.createElement("span");
		if ((slave.assignment === Job.REST) && (slave.health.condition >= -20)) {
			assignment.className = "freeAssignment";
			assignment.innerText = assignmentCn(slave.assignment);
		} else if (slave.choosesOwnAssignment === 1) {
			assignment.innerText = `选择${getPronouns(slave).possessive}自己的工作`;
		} else {
			if (slave.assignment === Job.IMPORTED) {
				assignment.innerText = "被导入";
			} else {
				assignment.innerText = assignmentCn(slave.assignment);
			}
			if (slave.assignment === Job.CLASSES) {
				const role = tutorForSlave(slave);
				if (role) {
					assignment.innerText += `在成为 ${role} 时`;
				}
			}
			if (slave.sentence > 0) {
				assignment.innerText += ` 给 ${years(slave.sentence)}`;
			}
		}
		if (slave.assignment === Job.CLINIC) {
			let list = [];
			if (slave.health.condition <= 40) {
				list.push(`健康状况差`);
			}
			if (slave.health.shortDamage >= 10) {
				list.push(`injuries`);
			}
			if (slave.health.illness > 0) {
				list.push(`illness`);
			}
			if (S.Nurse) {
				if ((slave.chem > 15) && (V.clinicUpgradeFilters === 1)) {
					list.push(`有害化学物质`);
				}
				if ((V.clinicInflateBelly > 0) && (slave.bellyImplant >= 0) && (slave.bellyImplant <= (V.arcologies[0].FSTransformationFetishistResearch ? 800000 : 130000))) {
					list.push(`植入填充物`);
				}
				if ((slave.pregKnown === 1) && (V.clinicSpeedGestation > 0 || slave.pregControl === "speed up") && (slave.pregAdaptation * 1000 < slave.bellyPreg || slave.preg > slave.pregData.normalBirth / 1.33)) {
					list.push(`加速妊娠观察`);
				} else if ((slave.pregKnown === 1) && (V.clinicSpeedGestation > 0 || slave.pregControl === "speed up")) {
					list.push(`安全地加快怀孕进程`);
				} else if (slave.pregAdaptation * 1000 < slave.bellyPreg || slave.preg > slave.pregData.normalBirth / 1.33) {
					list.push(`怀孕期间的观察`);
				}
			}
			if (list.length > 0) {
				assignment.innerText += ` for ${toSentence(list)}`;
			} else {
				assignment.innerText += "，准备结账";
			}
		} else if (slave.assignment === Job.SPA) {
			let list = [];
			if (slave.fetish === Fetish.MINDBROKEN) {
				assignment.innerText += `, mindbroken`;
			} else {
				if (V.spaFix !== 2 && ((slave.sexualFlaw !== "none") || (slave.behavioralFlaw !== "none"))) {
					list.push(`克服缺陷`);
				}
				if ((slave.trust < 60) || (slave.devotion < 60)) {
					list.push(`学着接受身为奴隶的生活`);
				}
				if (slave.health.condition < 20) {
					list.push(`健康有所提升`);
				}
				if (list.length > 0) {
					assignment.innerText += `, ${toSentence(list)}`;
				} else {
					assignment.innerText += "，准备搬出去";
				}
			}
		} else if (slave.assignment === Job.SCHOOL) {
			let lessons = [];
			if (V.schoolroomRemodelBimbo === 1 && slave.intelligenceImplant > -15) {
				lessons.push("做傻乎乎的可爱女孩");
			} else if (V.schoolroomRemodelBimbo === 0 && slave.intelligenceImplant < 30) {
				lessons.push("普通教育");
			}
			if (!((slave.voice === 0) || (slave.accent <= 1) || ((V.schoolroomUpgradeLanguage === 0) && (slave.accent <= 2)))) {
				lessons.push("speech");
			}
			if (!((slave.skill.oral > 30) || ((V.schoolroomUpgradeSkills === 0) && (slave.skill.oral > 10)))) {
				lessons.push("oral");
			}
			if (!((slave.skill.whoring > 30) || ((V.schoolroomUpgradeSkills === 0) && (slave.skill.whoring > 10)))) {
				lessons.push("whoring");
			}
			if (!((slave.skill.entertainment > 30) || ((V.schoolroomUpgradeSkills === 0) && (slave.skill.entertainment > 10)))) {
				lessons.push("entertainment");
			}
			if (!((slave.skill.anal > 30) || ((V.schoolroomUpgradeSkills === 0) && (slave.skill.anal > 10)))) {
				lessons.push("anal");
			}
			if (!((slave.skill.vaginal > 30) || ((V.schoolroomUpgradeSkills === 0) && (slave.skill.vaginal > 10)) || (slave.vagina < 0))) {
				lessons.push("vaginal");
			}
			if (!((slave.skill.penetrative > 30) || ((V.schoolroomUpgradeSkills === 0) && (slave.skill.penetrative > 10)) || (penetrativeSocialUse() < 40))) {
				lessons.push("penetrative");
			}
			const role = tutorForSlave(slave);
			if (role && needsTutoring(slave)) {
				lessons.push(`做个乖巧的${role}`);
			}
			if (lessons.length > 0) {
				assignment.innerText += `, 正在练习 ${toSentence(lessons)}`;
			} else {
				assignment.innerText += "，准备期末考试";
			}
		} else if (slave.assignment === Job.SUBORDINATE) {
			if (slave.subTarget === -1) {
				assignment.innerText += "，作为你的 Stud";
			} else if (slave.subTarget !== 0) {
				const domSlave = getSlave(slave.subTarget);
				if (domSlave) {
					assignment.innerText += ", serving " + SlaveFullName(domSlave) + " exclusively";
				} else {
					slave.subTarget = 0;
				}
			}
		} else if (slave.assignment === Job.AGENT) {
			const arc = V.arcologies.find((a) => a.leaderID === slave.ID);
			if (arc) {
				assignment.innerText += `, leading `;
				if (passageName === "Neighbor Interact") {
					assignment.appendChild(App.UI.DOM.makeElement("span", arc.name, "name"));
				} else {
					assignment.appendChild(App.UI.DOM.passageLink(arc.name, "Neighbor Interact"));
				}
			}
		} else if (slave.assignment === Job.AGENTPARTNER) {
			const arc = V.arcologies.find((a) => a.leaderID === slave.relationshipTarget);
			if (arc) {
				assignment.innerText += ` in `;
				if (passageName === "Neighbor Interact") {
					assignment.appendChild(App.UI.DOM.makeElement("span", arc.name, "name"));
				} else {
					assignment.appendChild(App.UI.DOM.passageLink(arc.name, "Neighbor Interact"));
				}
			}
		}
		assignment.appendChild(document.createTextNode('.'));
		res.appendChild(assignment);
		if (V.assignmentRecords[slave.ID] && V.assignmentRecords[slave.ID] !== slave.assignment) {
			res.appendChild(document.createTextNode(` 上次被分配给 ${V.assignmentRecords[slave.ID]}。`));
		}
		res.appendChild(document.createTextNode(' '));

		if ((V.displayAssignments === 1) && (passageName === "Main") && (slave.ID !== V.HeadGirlID) && (slave.ID !== V.RecruiterID) && (slave.ID !== V.BodyguardID)) {
			res.appendChild(App.UI.jobLinks.assignmentsFragment(slave.ID, "Main", (slave, assignment) => {
				App.UI.SlaveList.ScrollPosition.record();
				assignJob(slave, assignment);
			}));
		}
		if (showTransfers) {
			res.appendChild(document.createElement("br"));
			res.appendChild(document.createTextNode('调往：'));
			res.appendChild(App.UI.jobLinks.transfersFragment(slave.ID, (slave, assignment) => {
				App.UI.SlaveList.ScrollPosition.record();
				assignJob(slave, assignment);
			}));
		}

		res.appendChild(App.UI.SlaveSummary.render(slave));

		if (postNote) {
			const pn = postNote(slave);
			if (pn) {
				let r = document.createElement("p");
				r.classList.add("si");
				r.appendChild(pn);
				res.appendChild(r);
			}
		}

		return res;
	}

	/**
	 * @param {number[]} IDs
	 * @param {string} uuid
	 * @returns {DocumentFragment}
	 */
	function createQuickList(IDs, uuid) {
		if (V.useSlaveListInPageJSNavigation < 1 || IDs.length < 2 || passageName !== "Main") {
			return new DocumentFragment();
		}

		const f = new DocumentFragment();
		let currentSort = null;

		let toggleButton;
		if (V.useSlaveListInPageJSNavigation === 1) {
			toggleButton = App.UI.DOM.appendNewElement("button", f, "快速列表", ["quick-button"]);
		}

		const indexSorting = document.createElement("div");
		f.append(indexSorting);

		const sortSpan = App.UI.DOM.makeElement("span", "无", ["bold"]);

		indexSorting.append("Sorting: ", sortSpan, " ",
			App.UI.DOM.link("按奉献度排序",
				() => sortButtons("Devotion", (a, b) => b.devotion - a.devotion, "devotion")),
			" | ",
			App.UI.DOM.link("按信任度排序", () => sortButtons("Trust", (a, b) => b.trust - a.trust, "trust"))
		);

		const indexContainer = document.createElement("div");
		indexContainer.classList.add("quick-list");
		f.append(indexContainer);
		/**
		 * @typedef {object} JumpButton
		 * @property {FC.SlaveState} slave
		 * @property {HTMLButtonElement} button
		 */
		/**
		 * @type {JumpButton[]}
		 */
		const jumpButtons = [];
		for (const id of IDs) {
			const btn = document.createElement("button");
			const slave = getSlave(id);
			btn.append(SlaveFullName(slave));
			btn.classList.add(getSlaveDevotionClass(slave), getSlaveTrustClass(slave));
			btn.onclick = () => $('html, body').animate({scrollTop: $(`#奴隶-${id}-${uuid}`).offset().top - 50}, 300);
			jumpButtons.push({slave: slave, button: btn});
			indexContainer.append(btn);
		}

		if (V.useSlaveListInPageJSNavigation === 1) {
			App.UI.DOM.elementToggle(toggleButton, [indexSorting, indexContainer]);
		}

		return f;

		/**
		 * @param {string} name
		 * @param {function(FC.SlaveState, FC.SlaveState):number} compareFn
		 * @param {string} colorClass
		 */
		function sortButtons(name, compareFn, colorClass) {
			$(sortSpan).empty().append(name);
			jumpButtons.sort((a, b) => compareFn(a.slave, b.slave));
			$(indexContainer).empty().append(jumpButtons.map(v => v.button));
			if (currentSort) {
				indexContainer.classList.remove(currentSort);
			}
			indexContainer.classList.add(colorClass);
			currentSort = colorClass;
		}
	}
};

App.UI.SlaveList.Decoration = {};
/**
 * returns "HG", "BG", "PA", and "RC" prefixes
 * @param {FC.SlaveState} slave
 * @returns {HTMLElement}
 */
App.UI.SlaveList.Decoration.penthousePositions = function(slave) {
	const fcs = App.Entity.facilities;
	if (fcs.headGirlSuite.manager.isEmployed(slave)) {
		return App.UI.DOM.makeElement("span", '女仆长', ['lightcoral', 'strong']);
	}
	if (fcs.penthouse.manager.isEmployed(slave)) {
		return App.UI.DOM.makeElement("span", 'RC', ['lightcoral', 'strong']);
	}
	if (fcs.armory.manager.isEmployed(slave)) {
		return App.UI.DOM.makeElement("span", '背景', ['lightcoral', 'strong']);
	}
	return App.UI.SlaveList.Decoration.personalAttention(slave);
};

/**
 * returns just the "PA" prefix
 * @param {FC.SlaveState} slave
 * @returns {HTMLElement}
 */
App.UI.SlaveList.Decoration.personalAttention = function(slave) {
	if (V.personalAttention.task === PersonalAttention.TRAINING && V.personalAttention.slaves.some(s => s.ID === slave.ID)) {
		return App.UI.DOM.makeElement("span", '私人助理', ['lightcoral', 'strong']);
	}
	return null;
};

App.UI.SlaveList.ScrollPosition = (function() {
	let lastPassage = null;
	let position = 0;

	return {
		reset: function() {
			lastPassage = null;
			position = 0;
		},

		record: function() {
			lastPassage = passage();
			position = window.pageYOffset;
		},

		restore: function() {
			$(document).one(':passageend', () => {
				if (lastPassage === passage()) {
					window.scrollTo(0, position);
				}
				this.reset();
			});
		}
	};
})();

App.UI.SlaveList.SlaveInteract = {};

/**
 * @param {FC.SlaveState} slave
 * @param {string} [text] print this text instead of slave name
 * @returns {DocumentFragment|HTMLElement}
 */
App.UI.SlaveList.SlaveInteract.stdInteract = function(slave, text) {
	const link = App.UI.DOM.passageLink(text ? text : SlaveFullName(slave), "Slave Interact", () => {
		App.UI.SlaveList.ScrollPosition.record();
		V.temp.AS = slave.ID;
	});

	if (V.favorites.includes(slave.ID)) {
		return App.UI.DOM.combineNodes(
			App.UI.DOM.makeElement("span", "\uf005", ["icons", "favorite"]),
			" ", link);
	}

	return link;
};

/**
 * @param {FC.SlaveState} slave
 * @param {slaveToElement} decoratorFunction
 * @returns {DocumentFragment|HTMLElement}
 */
App.UI.SlaveList.SlaveInteract.decoratedInteract = function(slave, decoratorFunction) {
	const decoration = decoratorFunction ? decoratorFunction(slave) : null;
	const stdLink = App.UI.SlaveList.SlaveInteract.stdInteract(slave);
	if (decoration) {
		const fr = document.createDocumentFragment();
		fr.appendChild(decoration);
		fr.appendChild(document.createTextNode(' '));
		fr.appendChild(stdLink);
		return fr;
	}
	return stdLink;
};

/**
 * @param {string} passage
 * @returns {HTMLElement}
 */
App.UI.SlaveList.sortingLinks = function(passage) {
	const div = document.createElement("div");

	let span = App.UI.DOM.makeElement("span", "排序依据：");
	const orderMap = Array.from(App.Data.SlaveSorting.entries())
		.map(([name, key]) => {
			return {key: key, name: name};
		});
	div.append(
		span,
		App.UI.DOM.makeSelect(orderMap, V.sortSlavesBy, val => {
			V.sortSlavesBy = val;
			App.UI.reload();
		}),
	);

	span = App.UI.DOM.makeElement("span", " 排序方向：");
	const order = ["descending", "ascending"];
	span.append(App.UI.DOM.generateLinksStrip(order.map(so =>
		V.sortSlavesOrder === so ? capFirstChar(so)
			: App.UI.DOM.link(capFirstChar(so), () => {
				V.sortSlavesOrder = so;
				App.UI.reload();
			})
	)));
	div.append(span);

	return div;
};

/**
 * Standard tabs for a facility with a single job (SJ)
 * @param {App.Entity.Facilities.Facility} facility
 * @param {string} [facilityPassage]
 * @param {boolean} [showTransfersTab=false]
 * @param {{assign: string, remove: string, transfer: (string| undefined)}} [tabCaptions]
 * @param {slaveToElement} [decoratorFunction]
 * @param {slaveToElement} [postNote]
 * @returns {DocumentFragment}
 */
App.UI.SlaveList.listSJFacilitySlaves = function(facility, facilityPassage, showTransfersTab = false, tabCaptions = undefined, decoratorFunction = undefined, postNote = undefined) {
	return App.UI.SlaveList.listJFacilitySlaves(facility.desc.defaultJob, facility, facilityPassage, showTransfersTab, tabCaptions, decoratorFunction, postNote);
};

/**
 * Standard tabs for a facility with a given job (J)
 * @param {string} jobName
 * @param {App.Entity.Facilities.Facility} facility
 * @param {string} [facilityPassage]
 * @param {boolean} [showTransfersTab=false]
 * @param {{assign: string, remove: string, transfer: (string| undefined)}} [tabCaptions]
 * @param {slaveToElement} [decoratorFunction]
 * @param {slaveToElement} [postNote]
 * @returns {DocumentFragment}
 */
App.UI.SlaveList.listJFacilitySlaves = function(jobName, facility, facilityPassage, showTransfersTab = false, tabCaptions = undefined, decoratorFunction = undefined, postNote = undefined) {
	const job = facility.job(jobName);

	facilityPassage = facilityPassage || passage();
	tabCaptions = tabCaptions || {
		assign: '分配奴隶',
		remove: '移除奴隶',
		transfer: '从设施转移',
	};
	const frag = document.createDocumentFragment();
	if (V.sortSlavesMain) {
		frag.append(this.sortingLinks(facilityPassage));
	}

	const tabBar = new App.UI.Tabs.TabBar("SlaveListing");

	if (facility.hasFreeSpace) {
		const assignableSlaveIDs = job.desc.partTime
			? getSlaves().map(slave => slave.ID) // all slaves can work here
			: [...App.Entity.facilities.penthouse.employeesIDs()]; // only slaves from the penthouse can be transferred here
		tabBar.addTab(tabCaptions.assign, "assign", assignableTabContent(assignableSlaveIDs));
	} else {
		tabBar.addTab(tabCaptions.assign, "assign", App.UI.DOM.makeElement("strong", `${capFirstChar(facility.name)}已满，无法再容纳更多奴隶`));
	}

	const facilitySlaves = [...job.employeesIDs()];
	if (facilitySlaves.length > 0) {
		SlaveSort.IDs(facilitySlaves);
		tabBar.addTab(tabCaptions.remove, "remove", App.UI.SlaveList.render(facilitySlaves, [],
			(slave) => App.UI.SlaveList.SlaveInteract.decoratedInteract(slave, decoratorFunction),
			(slave) => {
				const frag = new DocumentFragment();
				if (postNote) {
					frag.append(postNote(slave));
				}
				frag.append(App.UI.DOM.link(`从${facility.name}取回${getPronouns(slave).object}`, () => {
					removeJob(slave, job.desc.assignment);
				}, [], facilityPassage));
				return frag;
			}
		));
	} else {
		tabBar.addTab(tabCaptions.remove, "remove", App.UI.DOM.makeElement("em", `${capFirstChar(facility.name)}目前是空的`));
	}

	if (showTransfersTab) {
		if (facility.hasFreeSpace) {
			// slaves from other facilities can be transferred here
			const transferableIDs = getSlaves().asArray().reduce((acc, slave) => {
				if (!assignmentVisible(slave) && !facility.isHosted(slave)) {
					acc.push(slave.ID);
				}
				return acc;
			}, []);
			tabBar.addTab(tabCaptions.transfer, "transfer", assignableTabContent(transferableIDs));
		} else {
			tabBar.addTab(tabCaptions.transfer, "transfer", App.UI.DOM.makeElement("strong", `${capFirstChar(facility.name)}已满，无法再容纳更多奴隶`));
		}
	}

	frag.append(tabBar.render());

	return frag;

	/**
	 * @param {number[]} slaveIDs
	 * @returns {DocumentFragment}
	 */
	function assignableTabContent(slaveIDs) {
		SlaveSort.IDs(slaveIDs);
		let rejectedSlaves = [];
		let passedSlaves = [];
		slaveIDs.forEach((id) => {
			const rejects = facility.canHostSlave(getSlave(id), jobName);
			if (rejects.length > 0) {
				rejectedSlaves.push({id: id, rejects: rejects});
			} else {
				passedSlaves.push(id);
			}
		}, []);
		return App.UI.SlaveList.render(passedSlaves, rejectedSlaves,
			(slave) => App.UI.SlaveList.SlaveInteract.decoratedInteract(slave, decoratorFunction),
			(slave) => {
				const frag = new DocumentFragment();
				if (postNote) {
					frag.append(postNote(slave));
				}
				frag.append(App.UI.DOM.link(`将 ${getPronouns(slave).object} 送往 ${facility.name}`, () => {
					assignmentTransition(slave, job.desc.assignment, facilityPassage);
				}));
				return frag;
			});
	}
};

/**
 * @param {string[]} classNames
 */
App.UI.SlaveList.makeNameDecorator = function(classNames) {
	return (slave) => {
		const r = document.createElement("span");
		for (const c of classNames) {
			r.classList.add(c);
		}
		r.textContent = SlaveFullName(slave);
		return r;
	};
};

/**
 * @returns {DocumentFragment}
 */
App.UI.SlaveList.listNGPSlaves = function() {
	const thisPassage = '新游戏加';

	const frag = document.createDocumentFragment();
	frag.append(this.sortingLinks(thisPassage));
	const tabBar = new App.UI.Tabs.TabBar("NewGamePlus");

	let imported = [];
	let nonImported = [];
	for (const slave of getSlaves().values()) {
		// @ts-ignore: handle the legacy assignment string
		if (slave.assignment === "be imported") {
			slave.assignment = Job.IMPORTED;
		}
		if (slave.assignment === Job.IMPORTED) {
			imported.push(slave.ID);
		} else {
			nonImported.push(slave.ID);
		}
	}

	if (imported.length < V.temp.slavesToImportMax) {
		SlaveSort.IDs(nonImported);
		tabBar.addTab("导入奴隶", "assign", App.UI.SlaveList.render(nonImported, [],
			App.UI.SlaveList.makeNameDecorator(["emphasizedSlave", "pink"]),
			(s) => App.UI.DOM.passageLink('添加到导入列表', thisPassage, () => assignJob(s, Job.IMPORTED))
		));
	} else {
		tabBar.addTab("导入奴隶", "assign", App.UI.DOM.makeElement('strong', `已达到奴隶引进上限`));
	}

	if (imported.length > 0) {
		SlaveSort.IDs(imported);
		tabBar.addTab("从导入中移除", "remove", App.UI.SlaveList.render(imported, [],
			App.UI.SlaveList.makeNameDecorator(["emphasizedSlave", "pink"]),
			(s) => App.UI.DOM.passageLink('从导入列表移除', thisPassage, () => removeJob(s, Job.IMPORTED))
		));
	} else {
		tabBar.addTab("从导入中移除", "remove", App.UI.DOM.makeElement('em', "不会有奴隶随你前往新游戏"));
	}

	frag.append(tabBar.render());

	return frag;
};

/**
 * Renders facility manager summary or a note with a link to select one
 * @param {App.Entity.Facilities.Facility} facility
 * @param {string} [selectionPassage] passage name for manager selection. "${Manager} Select" if omitted
 * @returns {DocumentFragment}
 */
App.UI.SlaveList.displayManager = function(facility, selectionPassage) {
	const managerCapName = capFirstChar(facility.desc.manager.position);
	selectionPassage = selectionPassage || `${managerCapName} 选择`;
	const manager = facility.manager.currentEmployee;
	if (manager) {
		return this.render([manager.ID], [],
			App.UI.SlaveList.SlaveInteract.stdInteract,
			() => App.UI.DOM.passageLink(`更改或移除 ${managerCapName}`, selectionPassage));
	} else {
		const frag = document.createDocumentFragment();
		frag.append(`你没有担任${managerCapName}的奴隶。`, App.UI.DOM.passageLink(`任命一人`, selectionPassage));
		return frag;
	}
};

/**
 * Displays standard facility page with manager and list of workers
 * @param {App.Entity.Facilities.Facility} facility
 * @param {boolean} [showTransfersPage]
 * @returns {DocumentFragment}
 */
App.UI.SlaveList.stdFacilityPage = function(facility, showTransfersPage) {
	let frag = new DocumentFragment();
	if (facility.manager) {
		frag = this.displayManager(facility);
	}
	frag.append(this.listSJFacilitySlaves(facility, passage(), showTransfersPage));
	return frag;
};

App.UI.SlaveList.penthousePage = function() {
	const ph = App.Entity.facilities.penthouse;
	/** @type {slaveToElement} */
	const interactRenderer = (slave) =>
		App.UI.SlaveList.SlaveInteract.decoratedInteract(slave, App.UI.SlaveList.Decoration.penthousePositions);

	function overviewTabContent() {
		const fragment = document.createDocumentFragment();
		const A = V.arcologies[0];

		let slaveWrapper = App.UI.DOM.makeElement("div", null, ['margin-top']);
		if (V.HeadGirlID) {
			const HG = S.HeadGirl;
			slaveWrapper.append(App.UI.DOM.makeElement("span", SlaveFullName(HG), "slave-name"),
				"正担任你的女班长");
			if (A.FSEgyptianRevivalistLaw === 1) {
				slaveWrapper.append(" 和 Consort");
			}
			slaveWrapper.append(". ");
			const link = App.UI.DOM.makeElement("span", App.UI.DOM.passageLink("管理首席女奴", "Head Girl Select"), "major-link");
			link.id = "manageHG";
			slaveWrapper.append(link, " ", App.UI.DOM.makeElement("span", App.UI.Hotkeys.hotkeys("班长选择"), "hotkey"));
			slaveWrapper.append(App.UI.SlaveList.render([HG.ID], [], interactRenderer));
		} else {
			if (slaveCount() > 1) {
				slaveWrapper.append("你有 ", App.UI.DOM.makeElement("span", "不", "warning"), " 选出了一名女班长");
				if (A.FSEgyptianRevivalistLaw === 1) {
					slaveWrapper.append(" 和 Consort");
				}
				slaveWrapper.append(". ", App.UI.DOM.makeElement("span", App.UI.DOM.passageLink("选择一位", "Head Girl Select"), "major-link"),
					" ", App.UI.DOM.makeElement("span", App.UI.Hotkeys.hotkeys("班长选择"), "hotkey"));
				slaveWrapper.id = "manageHG";
				if (V.slavePanelStyle === 2) {
					slaveWrapper.classList.add("slaveSummary", "card");
				}
			} else {
				slaveWrapper.append("你的奴隶不够多，无法保有一名女总管");
				slaveWrapper.classList.add("note");
			}
		}
		fragment.append(slaveWrapper);

		slaveWrapper = document.createElement("p");
		if (V.RecruiterID) {
			const RC = S.Recruiter;
			const {he} = getPronouns(RC);
			slaveWrapper.append(App.UI.DOM.makeElement("span", SlaveFullName(RC), "slave-name"),
				" is working");
			if (V.recruiterTarget !== "other arcologies") {
				slaveWrapper.append(" 去招募女孩。 ");
			} else {
				slaveWrapper.append(" 作为性爱大使");
				if (A.influenceTarget === -1) {
					slaveWrapper.append(", but ", App.UI.DOM.makeElement("span", `${he}没有可影响的目标。 `, "warning"));
				} else {
					const targetName = V.arcologies.find(a => a.direction === A.influenceTarget).name;
					slaveWrapper.append(` to ${targetName}. `);
				}
			}
			const link = App.UI.DOM.makeElement("span", App.UI.DOM.passageLink("管理招募员", "Recruiter Select"), "major-link");
			link.id = "manageRecruiter";
			slaveWrapper.append(link, " ", App.UI.DOM.makeElement("span", App.UI.Hotkeys.hotkeys("招募者选择"), "hotkey"));
			slaveWrapper.append(App.UI.SlaveList.render([RC.ID], [], interactRenderer));
		} else {
			slaveWrapper.append("你有 ", App.UI.DOM.makeElement("span", "不", "warning"), " selected a Recruiter. ",
				App.UI.DOM.makeElement("span", App.UI.DOM.passageLink("选择一位", "Recruiter Select"), "major-link"),
				" ", App.UI.DOM.makeElement("span", App.UI.Hotkeys.hotkeys("招募者选择"), "hotkey"));
			slaveWrapper.id = "manageRecruiter";
			if (V.slavePanelStyle === 2) {
				slaveWrapper.classList.add("slaveSummary", "card");
			}
		}
		fragment.append(slaveWrapper);

		if (V.dojo) {
			slaveWrapper = document.createElement("p");
			const BG = S.Bodyguard;
			if (BG) {
				slaveWrapper.append(App.UI.DOM.makeElement("span", SlaveFullName(BG), "slave-name"),
					" 正担任你的保镖。 ");
				const link = App.UI.DOM.makeElement("span", App.UI.DOM.passageLink("管理保镖", "BG Select"), "major-link");
				link.id = "manageBG";
				slaveWrapper.append(link, " ", App.UI.DOM.makeElement("span", App.UI.Hotkeys.hotkeys("背景选择"), "hotkey"));
				slaveWrapper.append(App.UI.SlaveList.render([BG.ID], [], interactRenderer));
				slaveWrapper.append(App.MainView.useGuard());
			} else {
				slaveWrapper.append("你有 ", App.UI.DOM.makeElement("span", "不", "warning"), " selected a Bodyguard. ",
					App.UI.DOM.makeElement("span", App.UI.DOM.passageLink("选择一位", "BG Select"), "major-link"),
					" ", App.UI.DOM.makeElement("span", App.UI.Hotkeys.hotkeys("背景选择"), "hotkey"));
				slaveWrapper.id = "manageBG";
				if (V.slavePanelStyle === 2) {
					slaveWrapper.classList.add("slaveSummary", "card");
				}
			}

			fragment.append(slaveWrapper);
		}
		return fragment;
	}

	/**
	 * @param {string} job
	 * @returns {{n: number, dom: DocumentFragment}}
	 */
	function _slavesForJob(job) {
		const employeesIDs = job === 'all' ? [...ph.employeesIDs()] : [...ph.job(job).employeesIDs()];
		if (employeesIDs.length === 0) {
			return {n: 0, dom: document.createDocumentFragment()};
		}

		SlaveSort.IDs(employeesIDs);
		return {
			n: employeesIDs.length,
			dom: App.UI.SlaveList.render(employeesIDs, [], interactRenderer,
				V.fucktoyInteractionsPosition === 1 && job === "fucktoy" ? App.MainView.useFucktoy : null),
		};
	}

	/**
	 * @typedef tabDesc
	 * @property {string} tabName
	 * @property {string} caption
	 * @property {Node} content
	 */

	/**
	 * @param {string} tabName
	 * @param {string} caption
	 * @param {Node} content
	 * @returns {tabDesc}
	 */
	function makeTabDesc(tabName, caption, content) {
		return {
			tabName: tabName,
			caption: caption,
			content: content,
		};
	}

	/**
	 * Displays encyclopedia entries for occupations at the top of the tab, if enabled
	 * @param {string} jobName
	 * @returns {HTMLSpanElement}
	 */
	function encyclopediaTips(jobName) {
		const span = document.createElement("span");
		span.classList.add("note");
		if (V.showTipsFromEncy) {
			switch (jobName) {
				case "rest":
					span.append(App.Encyclopedia.Assignments.rest());
					break;
				case "chooseOwn":
					break; /* no entry written for choose own */
				case "fucktoy":
					span.append(App.Encyclopedia.Assignments.fucktoy());
					break;
				case "classes":
					span.append(App.Encyclopedia.Assignments.attendingClasses());
					break;
				case "houseServant":
					span.append(App.Encyclopedia.Assignments.servitude());
					break;
				case Job.WHORE:
					span.append(App.Encyclopedia.Assignments.whoring());
					break;
				case "publicServant":
					span.append(App.Encyclopedia.Assignments.publicService());
					break;
				case "subordinateSlave":
					span.append(App.Encyclopedia.Assignments.sexualServitude());
					break;
				case "cow":
					span.append(App.Encyclopedia.Assignments.milking());
					break;
				case "gloryhole":
					span.append(App.Encyclopedia.Assignments.gloryHole());
					break;
				case "confinement":
					span.append(App.Encyclopedia.Assignments.confinement());
					break;
				default:
					span.append(App.UI.DOM.makeElement("span", "此标签缺少提示", "error"));
					break;
			}
		}
		return span;
	}

	function penthouseTab() {
		const penthouseSlavesIDs = [...ph.employeesIDs()];
		if (S.HeadGirl) {
			penthouseSlavesIDs.push(S.HeadGirl.ID);
		}
		if (S.Recruiter) {
			penthouseSlavesIDs.push(S.Recruiter.ID);
		}
		if (S.Bodyguard) {
			penthouseSlavesIDs.push(S.Bodyguard.ID);
		}
		SlaveSort.IDs(penthouseSlavesIDs);
		return makeTabDesc("penthouse", `顶层公寓${V.useSlaveSummaryTabs > 0 ? ` (${penthouseSlavesIDs.length})` : ""}`,
			App.UI.SlaveList.render(penthouseSlavesIDs, [], interactRenderer));
	}

	function favorites() {
		// V.favorites can (usually temporarily) include slaves that aren'目前不在你的主要奴隶池中，但我们可以't show those in the favorites list
		const validFavorites = V.favorites.filter(s => !!getSlave(s));
		SlaveSort.IDs(validFavorites);
		return makeTabDesc("favorites", `收藏${V.useSlaveSummaryTabs > 0 ? ` (${validFavorites.length})` : ""}`,
			App.UI.SlaveList.render(validFavorites, [], interactRenderer));
	}

	function arcologyTab() {
		const allSlaveIDs = getSlaves().map((slave) => slave.ID);
		SlaveSort.IDs(allSlaveIDs);
		return makeTabDesc("arcology", `摩天大楼${V.useSlaveSummaryTabs > 0 ? ` (${allSlaveIDs.length})` : ""}`,
			App.UI.SlaveList.render(allSlaveIDs, [], interactRenderer));
	}

	const fragment = new DocumentFragment();

	if (V.positionMainLinks >= 0) {
		fragment.append(App.UI.DOM.makeElement("div", App.UI.View.mainLinks(), "center"));
	}

	if (V.sortSlavesMain) {
		fragment.append(App.UI.SlaveList.sortingLinks("Main"));
	}

	/** @type {tabDesc[]} */
	let tabs = [];

	// Overview tab
	if (V.useSlaveSummaryOverviewTab) {
		tabs.push(makeTabDesc("overview", "特殊角色", overviewTabContent()));
	}

	if (V.favorites.length > 0 || V.useSlaveSummaryTabs === 0) {
		tabs.push(favorites());
	}

	tabs.push(penthouseTab());

	// tabs for each assignment
	for (const jn of ph.jobsNames) {
		const slaves = _slavesForJob(jn);
		if (slaves.n > 0) {
			tabs.push(makeTabDesc(jn, `${ph.desc.jobs[jn].position}${V.useSlaveSummaryTabs > 0 ? ` (${slaves.n})` : ""}`, App.UI.DOM.combineNodes(encyclopediaTips(jn), slaves.dom)));
		} else if (V.useSlaveSummaryTabs === 0) {
			tabs.push(makeTabDesc(jn, ph.desc.jobs[jn].position, encyclopediaTips(jn)));
		}
	}

	if (V.useSlaveArcologyTab) {
		tabs.push(arcologyTab());
	}

	const tabBar = new App.UI.Tabs.TabBar("Main");
	let buttonClass = undefined;
	if (V.useSlaveSummaryTabs === 2) {
		buttonClass = "card";
	}
	let contentClass = undefined;
	if (V.useSlaveSummaryTabs === 0) {
		contentClass = "no-fade";
	} else if (V.useSlaveSummaryTabs === 2) {
		contentClass = "card";
	}
	for (const tab of tabs) {
		tabBar.addTab(tab.caption, tab.tabName, tab.content, buttonClass, contentClass);
	}
	fragment.append(tabBar.render(V.useSlaveSummaryTabs === 0));

	if (V.positionMainLinks <= 0) {
		fragment.append(App.UI.DOM.makeElement("div", App.UI.View.mainLinks(), "center"));
	}

	return fragment;
};

/**
 * @callback slaveFilterCallbackReasoned
 * @param {FC.SlaveState} slave
 * @returns {string[]}
 */

/**
 * @callback slaveFilterCallbackSimple
 * @param {FC.SlaveState} slave
 * @returns {boolean}
 */

App.UI.SlaveList.slaveSelectionList = function() {
	/**
	 * @property {slaveFilterCallbackReasoned|slaveFilterCallbackSimple} filter
	 * @property {slaveToElement} interactionLink
	 * @property {slaveTestCallback} [expCheck]
	 * @property {slaveToElement} [postNote]
	 */
	let options = null;

	/**
	 * @type {HTMLDivElement}
	 */
	let slaveSelectionList = null;

	$(document).on(':passageinit', () => {
		slaveSelectionList = null;
	});

	return selection;

	/**
	 * @param {slaveFilterCallbackReasoned|slaveFilterCallbackSimple} filter
	 * @param {slaveToElement} interactionLink
	 * @param {slaveTestCallback} [experienceChecker]
	 * @param {slaveToElement} [postNote]
	 * @returns {HTMLElement}
	 */
	function selection(filter, interactionLink, experienceChecker, postNote) {
		if (experienceChecker === null) {
			experienceChecker = undefined;
		}
		options = {
			filter: filter,
			interactionLink: interactionLink,
			expCheck: experienceChecker,
			postNote: postNote
		};

		const div = document.createElement("div");
		div.append(_assignmentFilter(experienceChecker !== undefined));
		slaveSelectionList = App.UI.DOM.appendNewElement("div", div, _listSlaves('all'));
		return div;
	}

	function _updateList(assignment) {
		App.UI.DOM.replace(slaveSelectionList, _listSlaves(assignment));
	}

	/**
	 * Displays assignment filter links
	 * @param {boolean} includeExperienced
	 * @returns {HTMLElement}
	 */
	function _assignmentFilter(includeExperienced) {
		let filters = {
			all: "所有"
		};
		let fNames = Object.keys(App.Entity.facilities);
		fNames.sort();
		for (const fn of fNames) {
			if (fn === "incubator") { continue; /* incubator "employees" aren't accessible slaves */ }
			/** @type {App.Entity.Facilities.Facility} */
			const f = App.Entity.facilities[fn];
			if (f.established && f.hasEmployees && f.employeesIDs().asArray().some(id => options.filter(getSlave(id)))) {
				filters[fn] = f.name;
			}
		}
		let links = [];
		for (const f in filters) {
			links.push(App.UI.DOM.link(filters[f], () => _updateList(f)));
		}
		if (includeExperienced) {
			links.push(App.UI.DOM.makeElement("span", App.UI.DOM.link('经验丰富', () => _updateList('experienced')), "lime"));
		}

		return App.UI.DOM.generateLinksStrip(links);
	}

	/**
	 * @param {string} assignmentStr
	 * @returns {DocumentFragment}
	 */
	function _listSlaves(assignmentStr) {
		/** @type {Array<number>} */
		let unfilteredIDs;
		switch (assignmentStr) {
			case 'all':
				unfilteredIDs = getSlaves().map(s => s.ID);
				break;
			case 'experienced':
				unfilteredIDs = getSlaves().asArray().reduce((acc, s) => {
					if (options.expCheck(s)) {
						acc.push(s.ID);
					}
					return acc;
				}, []);
				break;
			default:
				unfilteredIDs = [...App.Entity.facilities[assignmentStr].employeesIDs()]; // set to array
				break;
		}
		SlaveSort.IDs(unfilteredIDs);
		let passingIDs = [];
		let rejects = [];

		unfilteredIDs.forEach(id => {
			const fr = options.filter(getSlave(id));
			if (fr === true || (Array.isArray(fr) && fr.length === 0)) {
				passingIDs.push(id);
			} else {
				if (Array.isArray(fr)) {
					rejects.push({id: id, rejects: fr});
				}
			}
		});

		// clamsi fragment to create a function which combines results of two optional tests
		// done this way to test for tests presence only once
		const listPostNote = options.expCheck
			? (options.postNote
				? s => options.expCheck(s) ? App.UI.DOM.combineNodes(
					App.UI.DOM.makeElement("span", "有相关的职业经验。", "lime"),
					document.createElement("br"),
					options.postNote(s)
				) : options.postNote(s)
				: s => options.expCheck(s) ? App.UI.DOM.makeElement("span", "有相关的职业经验。", "lime") : null)
			: options.postNote
				? s => options.postNote(s)
				: () => null;

		return App.UI.SlaveList.render(passingIDs, rejects, options.interactionLink, listPostNote);
	}
}();

/**
 * @param {App.Entity.Facilities.Facility} facility
 * @param {string} passage go here after the new facility manager is selected
 * @param {slaveToElement} [note]
 * @returns {HTMLElement}
 */
App.UI.SlaveList.facilityManagerSelection = function(facility, passage, note) {
	return App.UI.SlaveList.slaveSelectionList(slave => facility.manager.canEmploy(slave),
		(slave) => App.UI.DOM.passageLink(SlaveFullName(slave), passage,
			() => {
				assignJob(slave, facility.manager.desc.assignment);
			}),
		slave => facility.manager.slaveHasExperience(slave),
		note);
};
