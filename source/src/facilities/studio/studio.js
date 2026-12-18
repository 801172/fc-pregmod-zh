
/** @returns {DocumentFragment} */
App.UI.mediaStudio = function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);

	r.push(`媒体中心是一个小房间，接入了 ${V.arcologies[0].name} 中几乎每一台摄像头。在这里，你和你的个人助理可以剪辑、制作和分发以你的奴隶日常生活为主题的色情内容。`);
	r.toNode("p", ["note"]);

	if (V.studioFeed === 0) {
		r.push(makePurchase("升级媒体中心，以便更好地管控色情内容", 15000, "capEx", {
			handler: () => { V.studioFeed = 1; },
			refresh: () => { App.UI.reload(); },
		}));
	} else {
		r.push(`已升级，可更好地控制奴隶的色情内容。`);
	}
	r.toParagraph();

	if (V.PC.career === "escort" || V.PC.career === "prostitute" || V.PC.career === "child prostitute") {
		if (V.PC.career === "escort") {
			r.push(`你仍保留着过去在行业中的人脉；若你重返该行业，他们或许愿意在宣传费用上给你一些折扣。`);
		} else {
			r.push(`过去有人找过你出演一些成人影片，如果你接受他们的提议，他们可能愿意在宣传费用上给你一些折扣。`);
		}
		if (V.PCSlutContacts !== 2) {
			r.push(`你没有向所有人袒露身体。`);
			r.push(
				App.UI.DOM.link(
					`为折扣出演色情片`,
					() => {
						V.PCSlutContacts = 2;
						App.UI.reload();
					}
				)
			);
		} else {
			if (V.PC.career === "escort") {
				r.push(`你再次主演硬核色情片。`);
			} else if (V.PC.actualAge < V.minimumSlaveAge) {
				r.push(`你正在参与可能引起他人不适的色情拍摄。`);
			} else {
				r.push(`你正在出演一些硬核色情片。`);
			}
			r.push(
				App.UI.DOM.link(
					`停止为折扣拍摄色情片`,
					() => {
						V.PCSlutContacts = 1;
						App.UI.reload();
					}
				)
			);
		}
		r.toParagraph();
	}

	const summary = {
		actors: 0,
		promoted: 0,
		totalCost: 0,
	};
	const genres = App.Porn.getAllGenres();
	/** @type {Map<string, {qualified: number, focusing: number, investment: number, highFame: number, p1: number, p3: boolean, type: string}>} */
	const byGenre = new Map([]);
	for (const genre of genres) {
		byGenre.set(genre.uiName(), {
			qualified: 0,
			focusing: 0,
			investment: 0,
			highFame: 0,
			p1: V.pornStars[genre.fameVar].p1count,
			p3: V.pornStars[genre.fameVar].p3ID !== 0,
			type: genre.type.name,
		});
	}
	for (const slave of getSlaves().values()) {
		if (slave.porn.feed) {
			summary.actors++;
			if (slave.porn.spending > 0) {
				summary.promoted++;
				summary.totalCost += slave.porn.spending;
			}
		}
		for (const genre of genres) {
			const genreStats = byGenre.get(genre.uiName());
			if (genre.valid(slave)) {
				genreStats.qualified++;
			}
			if (slave.porn.feed && slave.porn.focus === genre.focusName) {
				genreStats.focusing++;
				if (slave.porn.spending > 0) {
					genreStats.investment += slave.porn.spending;
				}
			}
			if (slave.porn.fameType === genre.fameName) {
				genreStats.highFame++;
			}
		}
	}
	r.push(`你的${num(slaveCount())}名奴隶中有${num(summary.actors)}名目前出现在色情作品中。你总共花费${cashFormatColor(summary.totalCost)}来推广其中${num(summary.promoted)}名。`);
	r.toParagraph();

	App.UI.DOM.appendNewElement("h2", t, `Genre Coverage`);

	// the returns below is valid and also attempting to disable this warning doesn't work
	/**
	 * @template {number} Num
	 * @param {Num} number
	 * @returns {`<span class="gray">-</span>` | `${Num}`}
	 */
	function grayZero(number) {
		if (number === 0) {
			return `<span class="gray">-</span>`;
		} else {
			return `${number}`;
		}
	}

	/**
	 * @param {number} index
	 * @returns {(a: HTMLTableRowElement, b: HTMLTableRowElement) => number}
	 */
	function TableComparer(index) {
		return function(a, b) {
			const TableCellValue = (row, index) => $(row).children("td").eq(index).text();
			const valA = TableCellValue(a, index);
			const valB = TableCellValue(b, index);
			const numA = parseFloat(valA);
			const numB = parseFloat(valB);
			return (isFinite(numA) && isFinite(numB)) ? numB - numA : valB.toString().localeCompare(valA);
		};
	}

	const table = App.UI.DOM.appendNewElement("table", t, ``, ["genre-stats"]);
	const thead = App.UI.DOM.appendNewElement("thead", table);
	App.UI.DOM.makeRow(thead, "Genre", "Slaves qualified", "Slaves focusing", "Investment", "Saturation", "Active pornstars", "World-famous pornstar");
	const tbody = App.UI.DOM.appendNewElement("tbody", table);
	for (const [genre, stats] of byGenre) {
		App.UI.DOM.makeRow(tbody, `<span class="genre ${stats.type}">${genre}</span>`, grayZero(stats.qualified), grayZero(stats.focusing), cashFormatColor(stats.investment), grayZero(stats.p1), grayZero(stats.highFame), stats.p3 ? `✓` : ``);
	}
	$(thead).on("click", "tr td:not(.no-sort)", function() {
		let rows = $(tbody).find("tr").toArray().sort(TableComparer($(this).index()));
		const dir = $(this).hasClass("sort-desc") ? "asc" : "desc";

		if (dir === "asc") {
			rows = rows.reverse();
		}

		for (const row of rows) {
			tbody.append(row);
		}

		$(thead).find("tr td").removeClass("sort-desc").removeClass("sort-asc");
		$(this).addClass("sort-" + dir);
	});

	App.UI.DOM.appendNewElement("h2", t, `Slaves`);

	/** @param {FC.SlaveState} slave */
	function slavePornSummary(slave) {
		const res = new DocumentFragment();

		if (V.slavePanelStyle === 0) {
			res.appendChild(document.createElement("br"));
		} else if (V.slavePanelStyle === 1) {
			res.appendChild(App.UI.sectionBreak());
		}

		if (batchRenderer && (!V.seeCustomImagesOnly || (V.seeCustomImagesOnly && slave.custom.image))) {
			const imgDiv = document.createElement("div");
			imgDiv.classList.add("imageRef", "smlImg", "margin-right");
			imgDiv.appendChild(batchRenderer.render(slave));
			res.appendChild(imgDiv);
		}

		const r = new SpacedTextAccumulator(res);
		r.push(App.UI.DOM.referenceSlaveWithPreview(slave, SlaveFullName(slave)));
		if (slave.porn.feed) {
			r.push("is making porn.");
		} else {
			r.push("is");
			r.push(App.UI.DOM.makeElement("span", "not making porn.", ["red"]));
		}
		const f2 = new DocumentFragment();
		App.UI.SlaveSummaryImpl.bits.long.pornPrestige(slave, f2); // why do these bits not just return the element?
		// because returning function handles instead of running all of them makes what the line above is doing much faster
		// don't do extra processing that you will just throw away in some cases (when it is possible to do so)
		App.UI.SlaveSummaryImpl.bits.long.face(slave, f2);
		r.push(f2);
		if (V.studioFeed && slave.porn.feed) {
			if (slave.porn.focus === "none") {
				r.push("Guided by viewers.");
			} else {
				const genre = App.Porn.getGenreByFocusName(slave.porn.focus);
				r.push("Focused on");
				r.push(App.UI.DOM.makeElement("span", `${genre.focusName}`, ["genre", genre.type.name]));
				r.push("porn.");
			}
		}
		if (slave.porn.spending > 0) {
			r.push("Spending", App.UI.DOM.cashFormat(slave.porn.spending), "on promotion.");
		}
		r.toNode("div");

		if (slave.porn.feed) {
			r.push(App.UI.DOM.link("Stop releasing porn", () => {
				slave.porn.feed = 0;
				slave.porn.spending = 0;
				slave.porn.focus = "none";
				App.UI.reload();
			}));
			if (V.studioFeed) {
				r.push("Change Focus:");
				r.push(App.Porn.genreChoiceLinks(slave, () => { App.UI.reload(); }));
			}
			r.push("Promotion:");
			if (slave.porn.spending === 0) {
				r.push(App.UI.DOM.link("Start promoting", () => {
					slave.porn.spending = 1000;
					App.UI.reload();
				}));
			} else {
				r.push(App.UI.DOM.generateLinksStrip([
					slave.porn.spending > 4000
						? App.UI.DOM.disabledLink("Increase", [`每周花费超过${cashFormat(5000)}没有效果`])
						: App.UI.DOM.link("Increase", () => {
							slave.porn.spending += 1000;
							App.UI.reload();
						}),
					App.UI.DOM.link("Decrease", () => {
						slave.porn.spending -= 1000;
						App.UI.reload();
					})
				]));
			}
		} else {
			r.push(App.UI.DOM.link("Start releasing porn", () => {
				slave.porn.feed = 1;
				App.UI.reload();
			}));
		}
		r.toNode("div");

		res.append(App.Porn.makeFameProgressChart(slave));
		res.append(App.Porn.makeViewershipChart(slave));

		return res;
	}

	// just dump them all into one giant list for now. TODO: sorting and filtering might come later?
	let batchRenderer = null;
	if ((V.seeImages === 1) && (V.seeSummaryImages === 1)) {
		batchRenderer = new App.Art.SlaveArtBatch(getSlaves().map(s => s.ID), 1);
		t.appendChild(batchRenderer.writePreamble());
	} else {
		batchRenderer = null;
	}

	for (const slave of getSlaves().values()) {
		const slaveDiv = document.createElement("div");
		slaveDiv.id = `slave-${slave.ID}`;
		slaveDiv.classList.add("slaveSummary");
		if (V.slavePanelStyle === 2) {
			slaveDiv.classList.add("card");
		}
		slaveDiv.appendChild(slavePornSummary(slave));
		t.append(slaveDiv);
	}

	return t;
};
