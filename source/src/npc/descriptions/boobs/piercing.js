/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.areolaPiercing = function(slave) {
	const {his, He, His} = getPronouns(slave);
	const nipColor = nippleColor(slave);
	let r = [];
	if (slave.fuckdoll === 0) {
		if (slave.piercing.areola.weight > 0) {
			switch (slave.areolae) {
				case 1:
					r.push(`${His}的乳晕形成大而美丽的圆形，环绕着每个乳头的${nipColor}皮肤。`);
					r.push(`${He}的边缘有一圈钉状穿孔，增强了对比。`);
					break;
				case 2:
					r.push(`${His}的areolae异常宽大，是围绕每个乳头的${nipColor}皮肤形成的引人注目的圆形。`);
					r.push(`${He}的边缘有一圈钉状穿孔，增强了对比。`);
					break;
				case 3:
					r.push(`${His} ${nipColor}的乳晕异常宽大，几乎覆盖了每只乳房的${slave.boobShape === "saggy" ? 'bottom' : 'front'}部分`);
					r.push(`${He} 的边缘有许多 studs 穿刺，形成一个金属边框，位于 ${nipColor} 的乳头和乳房之间。`);
					break;
				case 4:
					r.push(`${His} ${nipColor}的乳晕异常巨大，几乎完全覆盖了每只乳房的${slave.boobShape === "saggy" ? 'bottom' : 'front'}部分`);
					r.push(`${He} 的边缘有许多 studs 穿刺，形成一个金属边框，位于 ${nipColor} 的乳头和乳房之间。`);
					break;
				default:
					r.push(`${He}在${his}极小的${nipColor}乳晕边缘周围呈环状戴着钉饰。`);
					r.push(`${His} ${slave.nipples} 的乳头被极小的 ${nipColor} 乳晕包围着。`);
			}
			if (slave.areolaeShape === "heart") {
				r.push(`${His}${nipColor}的乳晕是心形的，明显是手术改造。其边缘由镶有粉色宝石的钉状穿孔装饰勾勒。`);
				if (slave.boobShape === "saggy") {
					r.push(`${His}的母亲般的乳房向下垂，只露出每颗心形的弯曲顶部。`);
				}
			} else if (slave.areolaeShape === "star") {
				r.push(`${His}的${nipColor}乳晕呈星形，明显是手术改造的。其边缘由闪亮的钉状穿孔饰品勾勒出来。`);
				if (slave.boobShape === "saggy") {
					r.push(`${His}的母亲般的乳房向下垂，只露出每颗星星的尖端顶部。`);
				}
			} else if (slave.areolaeShape !== "circle") {
				r.push(`${His}${nipColor}的乳晕呈${slave.areolaeShape}形状，明显是手术改造的。其边缘由闪亮的钉状穿孔勾勒出来。`);
				if (slave.boobShape === "saggy") {
					r.push(`${His}的母亲般的乳房向下垂，只露出每个${slave.areolaeShape}的顶部。`);
				}
			}
		}
	}
	return r.join(' ');
};
