/* religionPassages.js —— 宗教相关 passage（封圣 / 至圣） */

new App.DomPassage("Slave Canonize",
	() => {
		V.nextButton = "返回";
		V.nextLink = "Slave Interact";
		return App.UI.SlaveInteract.canonizeSlave(getSlave(V.temp.AS));
	}
);

new App.DomPassage("Slave Apotheosis",
	() => {
		V.nextButton = "返回";
		V.nextLink = "Main";
		const slave = getSlave(V.temp.AS);
		const frag = new DocumentFragment();
		if (typeof Canonization === "undefined") {
			frag.append("宗教模块未载入。");
			return frag;
		}
		const res = Canonization.triggerApotheosis(slave, V.week);
		if (!res.ok) {
			frag.append(`至圣未能触发：${res.reason}`);
			return frag;
		}
		const pr = getPronouns(slave);
		const slot = `canon.rite.${res.type}.S3.L2.1`;
		const fallback = `整座城都看见了。${slave.slaveName}不再是你的东西，也不再是它们的东西。`;
		const text = (typeof ReligionText === "function")
			? ReligionText(slot, { name: slave.slaveName, pr: pr }, fallback)
			: fallback;

		const p = document.createElement("p");
		p.append(text);
		frag.append(p);

		const p2 = document.createElement("p");
		const hist = Canonization.ensureV().apotheosisHistory;
		p2.append(`至圣记录：${slave.slaveName}（${res.typeName}）· 第 ${V.week} 周 · 城市史册第 ${hist.length} 条。`);
		frag.append(p2);

		return frag;
	}
);

new App.DomPassage("Religion Overview",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Main";
		return App.Religion.overviewPage();
	}
);

new App.DomPassage("Celestial Realms",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Main";
		return App.Religion.realmsPage();
	}
);

new App.DomPassage("Sacred Works",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Main";
		return App.Religion.worksPage();
	}
);

new App.DomPassage("Invasions",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Main";
		return App.Religion.invasionPage();
	}
);

new App.DomPassage("Barracks",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Main";
		const frag = new DocumentFragment();
		const BAR = ["barracksHell", "barracksFallen", "barracksHeaven"];
		for (const id of BAR) {
			const built = (typeof App.Religion.builtWorks === "function")
				? App.Religion.builtWorks().some(b => b.id === id) : true;
			if (!built) { continue; }
			frag.append(App.Religion.barracksPage(id));
		}
		if (!frag.childNodes || frag.childNodes.length === 0) {
			App.UI.DOM.appendNewElement("div", frag, "还没有建好的兵营。", "note");
		}
		return frag;
	}
);

new App.DomPassage("HerChild",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Main";
		return App.Religion.angelChildPanel();
	}
);

new App.DomPassage("Feelings",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Main";
		return App.Religion.feelingsPanel();
	}
);

new App.DomPassage("Captives",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Main";
		return App.Religion.captivePanel();
	}
);

new App.DomPassage("BlackMarket",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Main";
		return App.Religion.blackMarketPage();
	}
);
