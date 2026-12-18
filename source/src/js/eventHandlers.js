App.EventHandlers = function() {
	/**
	 * Repairs non-finite (NaN) numbers in the arcology bookkeeping records.
	 * Older saves can contain arcologies that were created before certain
	 * bookkeeping fields existed (e.g. FSNeoImperialist, CyberEconomic,
	 * CyberReputation), and accumulating into such an undefined field turns it
	 * into NaN, which then shows up in the "variables are NaN" warning.
	 *
	 * @param {FC.GameVariables} v
	 * @returns {number} amount of repaired values
	 */
	function sanitizeArcologies(v) {
		if (!Array.isArray(v.arcologies)) {
			return 0;
		}
		let repairs = 0;
		for (const arc of v.arcologies) {
			if (!arc || typeof arc !== "object") {
				continue;
			}
			for (const [key, value] of Object.entries(arc)) {
				if (typeof value !== "number" || Number.isFinite(value)) {
					continue;
				}
				if (key.endsWith("Decoration")) {
					arc[key] = 0;
				} else if (/(Law1|Law2|Law|SMR|Race|Research)$/.test(key)) {
					arc[key] = 0;
				} else if (key === "CyberEconomic" || key === "CyberReputation" || key === "embargo") {
					arc[key] = 1;
				} else if (key.startsWith("FS")) {
					/* future society support values are either a number or null */
					arc[key] = null;
				} else {
					arc[key] = 0;
				}
				repairs++;
			}
		}
		return repairs;
	}

	/**
	 * @param {TwineSugarCube.SaveObject} save
	 */
	function onLoad(save) {
		const v = /** @type {FC.GameVariables} */(save.state.history[0].variables);
		if (v.releaseID === 2000) {
			v.releaseID = 1100; // DO NOT REMOVE! this is correctly handled in `/src/data/patches/patch.js`
			// removing this is likely to break some old saves
		}
		if (v.releaseID > App.Version.release) {
			console.error("存档版本问题。已加载：" + v.releaseID + ", above expected:" + App.Version.release); // eslint-disable-line no-console
			throw new Error("你尝试加载的存档是由比你当前运行的版本更新的游戏版本创建的。请下载最新游戏版本。");
		}
		// updating settings only for the same releaseID, otherwise user will run
		// backwards compatibility and we update settings from there
		if (v.releaseID === App.Version.release) {
			App.UI.SlaveSummary.settingsChanged(v);
			// make sure stockpile records exist for every prosthetic, including ones added by this build
			// (saves made before those prosthetics existed lack the corresponding keys)
			if (v.prosthetics) {
				App.Data.prostheticIDs.forEach(function(id) {
					v.prosthetics[id] = v.prosthetics[id] || {};
					v.prosthetics[id].amount = v.prosthetics[id].amount || 0;
					v.prosthetics[id].research = v.prosthetics[id].research || 0;
				});
			}
		}
		// clean up NaN arcology bookkeeping carried over by an older save
		const repaired = sanitizeArcologies(v);
		if (repaired > 0) {
			v.NaNArray = []; // the list is recomputed at the end of the next week
			console.warn(`已修复${repaired}个 NaN 生态建筑数值。`); // eslint-disable-line no-console
		}
		App.Utils.PassageSwitchHandler.clear();
	}

	/**
	 * @param {TwineSugarCube.SaveObject} save
	 */
	function onSave(save) {
		try {
			// make sure all genePool records are sparse before saving
			// this saves storage space; in some cases by a crazy amount
			for (const record of Object.values(V.genePool)) {
				makeSparseGeneRecord(/** @type {FC.GenePoolRecord} */ (record));
			}
		} catch (ex) {
			console.error(ex);
		}
		if (App.Utils.isEndWeek() && V.endweekSaveWarning && Dialog.isOpen()) {
			$(document).one(':dialogclosed', () => {
				Dialog.create("Saving during End Week");
				Dialog.append("<p>在结束周期间创建的存档应<span class='warning bold'>仅</span>在<span class='bold'>相同</span>游戏版本中加载。</p><p>如果你计划升级游戏，请保存于<span class='bold'>主菜单</span>或<span class='bold'>选项</span>。</p>");
				Dialog.append("你可以在游戏选项中关闭此消息。");
				Dialog.open();
			});
		}
	}

	function storyReady() {
		App.Status.storyReady = true;
		App.UI.Theme.init();
		App.UI.Hotkeys.init();
		App.UI.GlobalTooltips.update();
		// Load player mods. Do this last
		App.Modding.internal.load();
	}

	function optionsChanged() {
		App.UI.SlaveSummary.settingsChanged();
	}

	return {
		onLoad: onLoad,
		onSave: onSave,
		storyReady: storyReady,
		optionsChanged: optionsChanged
	};
}();
