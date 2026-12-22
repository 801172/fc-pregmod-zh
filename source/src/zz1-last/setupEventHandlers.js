
/* 兼容旧中文档：早期翻译把 Serializable 的 className 翻成了中文，
   旧存档的 reviver 里仍写着中文类名；这里给它们补上别名。 */
(function () {
	const C = App.Arcology.Cell;
	if (!C) return;
	globalThis["公寓"] = C.Apartment;
	globalThis["顶层公寓"] = C.Penthouse;
	C["制造业"] = C.Manufacturing;
	C["市场"] = C.Market;
	C["商店"] = C.Shop;
	globalThis["应用"] = globalThis["应用"] || {};
	globalThis["应用"]["生态建筑"] = { "单元": { "基础单元": C.BaseCell, "装饰": C.Decorative, "填充": C.Filler } };
})();

/* 兼容旧中文档：早期翻译把 FS 装饰变量名翻译成“FSxxx装饰”，值为 NaN 的旧键会在每周结算后被
   NaN 检查（findNaN）误报为错误。这里在载入/翻页时清掉值为 NaN 的旧“装饰”键并同步移除对应的 NaNArray 记录。 */
(function () {
	function cleanupLegacyDecoNaN() {
		try {
			if (!V || !V.arcologies || !V.arcologies[0]) return;
			let n = 0;
			for (const k of Object.keys(V.arcologies[0])) {
				if (/装饰$/.test(k) && Number.isNaN(V.arcologies[0][k])) { delete V.arcologies[0][k]; n++; }
			}
			if (n && Array.isArray(V.NaNArray)) {
				V.NaNArray = V.NaNArray.filter(x => !/装饰$/.test(String(x).replace(/^\$\$/, "")));
			}
		} catch (e) {}
	}
	if (typeof Save !== "undefined" && Save.onLoad) Save.onLoad.add(cleanupLegacyDecoNaN);
	globalThis.cleanupLegacyDecoNaN = cleanupLegacyDecoNaN;
})();

/* subscribe to game save/load events */
Save.onLoad.add(App.EventHandlers.onLoad);
Save.onSave.add(App.EventHandlers.onSave);

/* ### Every-time listeners #### */

$(document).on(":storyready", () => {
	App.EventHandlers.storyReady();
});

$(document).on(":passageinit", () => {
	App.Utils.PassageSwitchHandler.execute();
	App.UI.Tabs.clear();
	App.Reminders.clear();
	App.UI.StoryCaption.encyclopedia = "";
	profileEvents.passageinit();
});

$(document).on(":passagestart", event => {
	// 旧存档的 JobIDMap 缓存可能缺少新版本才加入的岗位；缺键时重建，避免渲染时读 undefined.size
	if (typeof Job !== "undefined" && V.JobIDMap !== undefined && Object.values(Job).some(a => !(a in V.JobIDMap))) {
		try {
			V.JobIDMap = makeJobIdMap();
		} catch (ex) {
			console.error("无法重建 JobIDMap：", ex);
		}
	}
	try { if (typeof cleanupLegacyDecoNaN === "function") cleanupLegacyDecoNaN(); } catch (e) {}
	Object.defineProperty(State.temporary, "S", {
		get: () => S,
		enumerable: true
	});
	App?.Utils?.passageHistoryCleanup();
	App.Art.GenAI.UI.QueueOverlay.toggle(passage() !== "Options");
	profileEvents.passagestart();
});

$(document).on(":passagerender", () => {
	profileEvents.passagerender();
});

$(document).on(":passagedisplay", () => {
	profileEvents.passagedisplay();
});

$(document).on(":passageend", ev => {
	profileEvents.passageend(ev.content);
	App?.Utils?.passageHistoryAdd();
});

/* ### One-time listeners ### */

$(document).one(":passagestart", () => {
	App.EventHandlers.optionsChanged();
});
