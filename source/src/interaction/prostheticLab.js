/**
 * @returns {string}
 */

globalThis.getProstheticsStockpile = function() {
	return `<div>义肢接口：${num(V.prosthetics.interfaceP1.amount + V.prosthetics.interfaceP2.amount + V.prosthetics.interfaceP3.amount)}</div>` +
		`<div class="choices">基础：${V.prosthetics.interfaceP1.amount}</div>` +
		`<div class="choices">高级：${V.prosthetics.interfaceP2.amount}</div>` +
		`<div class="choices">四足：${V.prosthetics.interfaceP3.amount}</div>` +
		`<div>Limbs: ${num(V.prosthetics.basicL.amount + V.prosthetics.sexL.amount + V.prosthetics.beautyL.amount +
			V.prosthetics.combatL.amount + V.prosthetics.cyberneticL.amount + V.prosthetics.felidaeL.amount + V.prosthetics.canidaeL.amount + V.prosthetics.felidaeCL.amount + V.prosthetics.canidaeCL.amount +
			V.prosthetics.bovineL.amount + V.prosthetics.vulpineL.amount + V.prosthetics.equineL.amount)}</div>` +
		`<div class="choices">基础：${V.prosthetics.basicL.amount}</div>` +
		`<div class="choices">性：${V.prosthetics.sexL.amount}</div>` +
		`<div class="choices">美容：${V.prosthetics.beautyL.amount}</div>` +
		`<div class="choices">战斗：${V.prosthetics.combatL.amount}</div>` +
		`<div class="choices">义体：${V.prosthetics.cyberneticL.amount}</div>` +
		`<div class="choices">猫科：${V.prosthetics.felidaeL.amount}</div>` +
		`<div class="choices">犬类：${V.prosthetics.canidaeL.amount}</div>` +
		`<div class="choices">猫科战斗：${V.prosthetics.felidaeCL.amount}</div>` +
		`<div class="choices">犬类战斗：${V.prosthetics.canidaeCL.amount}</div>` +
		`<div class="choices">牛类：${V.prosthetics.bovineL.amount}</div>` +
		`<div class="choices">狐科：${V.prosthetics.vulpineL.amount}</div>` +
		`<div class="choices">马类：${V.prosthetics.equineL.amount}</div>` +
		`<div>植入物：${num(V.prosthetics.ocular.amount + V.prosthetics.cochlear.amount + V.prosthetics.electrolarynx.amount)}</div>` +
		`<div class="choices">眼部：${V.prosthetics.ocular.amount}</div>` +
		`<div class="choices">耳蜗：${V.prosthetics.cochlear.amount}</div>` +
		/* `<div class="choices">勃起：${V.prosthetics.erectile.amount}</div>` + */
		`<div class="choices">电子喉：${V.prosthetics.electrolarynx.amount}</div>` +
		`<div>尾部接口：${V.prosthetics.interfaceTail.amount}</div>` +
		`<div>反面：${num(V.prosthetics.modT.amount + V.prosthetics.sexT.amount + V.prosthetics.combatT.amount + V.prosthetics.combatT2.amount)}</div>` +
		`<div class="choices">模块化：${V.prosthetics.modT.amount}</div>` +
		`<div class="choices">快感：${V.prosthetics.sexT.amount}</div>` +
		`<div class="choices">战斗：${V.prosthetics.combatT.amount}</div>` +
		`<div class="choices">战斗尾，“毒刺”：${V.prosthetics.combatT2.amount}</div>` +
		`<div>后部接口：${V.prosthetics.interfaceBack.amount}</div>` +
		`<div>附属物：${num(V.prosthetics.modW.amount + V.prosthetics.flightW.amount + V.prosthetics.sexA.amount + V.prosthetics.combatW.amount + V.prosthetics.combatA1.amount + V.prosthetics.combatA2.amount)}</div>` +
		`<div class="choices">模块化翅膀：${V.prosthetics.modW.amount}</div>` +
		`<div class="choices">飞翼：${V.prosthetics.flightW.amount}</div>` +
		`<div class="choices">快感附肢：${V.prosthetics.sexA.amount}</div>` +
		`<div class="choices">战斗翼，“猎鹰”：${V.prosthetics.combatW.amount}</div>` +
		`<div class="choices">战斗附肢，“蛛形”：${V.prosthetics.combatA1.amount}</div>` +
		`<div class="choices">战斗附肢，“海妖”：${V.prosthetics.combatA2.amount}</div>`;
};
