/**
 * All of the code in this file is legacy. Changing it will likely break old saves, as the patching system still uses it.
 *
 * To create a new patch (BC) see the instructions at the top of `/src/data/patches/patch.js`.
 */

// @ts-nocheck this is legacy, all of it'在实现时是正确的地方存在缺失/错误值。对于1258版本及之前的存档数据结构，这没有问题。而1258之后的存档/新游戏不应't be running this code

/**
 * Update custom slave orders (customSlave/huskSlave).
 * @deprecated Future cleanup should be handled in `/src/data/patches/patch.js` and `/src/data/verification/zVerify.js`.
 * @param {FC.CustomSlaveOrder} customSlaveOrder
 */
App.Update.CustomSlaveOrder = function(customSlaveOrder) {
	if (!customSlaveOrder.hasOwnProperty("leg")) {
		if (jsDef(customSlaveOrder.amp) && customSlaveOrder.amp === 1) {
			customSlaveOrder.leg = {left: null, right: null};
		} else {
			customSlaveOrder.leg = {left: new App.Entity.LegState(), right: new App.Entity.LegState()};
		}
	}

	if (!customSlaveOrder.hasOwnProperty("arm")) {
		if (jsDef(customSlaveOrder.amp) && customSlaveOrder.amp === 1) {
			customSlaveOrder.arm = {left: null, right: null};
		} else {
			customSlaveOrder.arm = {left: new App.Entity.LegState(), right: new App.Entity.LegState()};
		}
	}

	App.Utils.deleteProperties(customSlaveOrder, ["amp"]);

	App.Utils.setNonexistentProperties(customSlaveOrder, {
		skill: {whore: 15, combat: 0},
		hairColor: "发色无关紧要",
		eyesColor: "眼睛颜色并不重要"

	});

	App.Utils.moveProperties(customSlaveOrder.skill, customSlaveOrder, {
		whore: "whoreSkills",
		combat: "combatSkills"
	});

	if (V.releaseID < 1059) {
		customSlaveOrder.eye = new App.Entity.EyeState();
		App.Utils.deleteProperties(customSlaveOrder, ["eyes"]);
	}
};
