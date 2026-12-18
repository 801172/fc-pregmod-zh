/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.dickAccessory = function(slave) {
	const r = [];
	const {
		he, His
	} = getPronouns(slave);
	if (slave.chastityPenis === 1) {
		r.push(`${His} 的阴茎被装在一个紧身的贞操笼中，只要 ${he} 保持柔软，这个贞操笼的设计就是舒适的。`);
		if (slave.energy > 95) {
			r.push(`可怜的花痴看起来因此痛苦地受挫，一长串前液从笼子底部的孔中垂挂下来。`);
		}
		if (FutureSocieties.isActive('FSRestart')) {
			r.push(`这令社会精英阶层满意。`);
		}
	}
	return r.join(" ");
};
