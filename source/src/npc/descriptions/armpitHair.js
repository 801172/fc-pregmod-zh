/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.armpitHair = function(slave) {
	const r = [];
	const {
		his, His, he, He
	} = getPronouns(slave);
	const pubertyAge = Math.min(slave.pubertyAgeXX, slave.pubertyAgeXY);
	if (slave.race === "catgirl") {
		if (slave.underArmHStyle === "bushy") {
			r.push(`${His}腋毛格外浓密杂乱。`);
		} else if (slave.underArmHStyle === "waxed" || slave.underArmHStyle === "hairless" || slave.underArmHStyle === "shaved" || slave.underArmHStyle === "bald") {
			r.push(`${His} 的腋毛修剪得整齐光滑。`);
		} else {
			r.push(`${His}${slave.skin}腋下的毛在${his}毛茸茸的身体上排列得相当整齐。`);
		}
	} else if (slave.physicalAge < pubertyAge - 2) {
		r.push(`${He}性发育太不成熟，还没有腋毛。`);
	} else if (slave.underArmHStyle === "hairless") {
		r.push(`${His} 的腋下十分光滑，天生无毛。`);
	} else if (slave.underArmHStyle === "bald") {
		r.push(`${His} 的腋下不再长毛，变得光滑无毛。`);
	} else if (slave.underArmHStyle === "waxed") {
		if (slave.assignment === Job.DAIRY && V.dairyRestraintsSetting > 1) {
			r.push(`${His}的腋毛已被去除，以防摩擦。`);
		} else {
			r.push(`${His}的腋下经过蜜蜡脱毛，光滑细腻。`);
		}
	} else if (slave.physicalAge < pubertyAge - 1) {
		r.push(`${He} 腋下有几缕${slave.underArmHColor}腋毛。`);
	} else if (slave.physicalAge < pubertyAge) {
		r.push(`${He}正处于青春期前夕，${slave.underArmHColor}腋下有一小片腋毛。`);
	} else if (slave.underArmHStyle === "shaved") {
		r.push(`${His} 腋下看起来没有毛发，但仔细一看会发现浅色的${slave.underArmHColor}胡茬。`);
	} else if (slave.underArmHStyle === "neat") {
		r.push(`${His}的腋毛修剪得很整齐`);
		if (!hasBothArms(slave)) {
			r.push(`since`);
			if (hasAnyArms(slave)) {
				r.push(`at least half`);
			} else {
				r.push(`it`);
			}
			r.push(`总是完全暴露在视线之中。`);
		} else {
			r.push(`除非${he}抬起${his}的手臂，否则不可见。`);
		}
	} else if (slave.underArmHStyle === "bushy") {
		r.push(`${His} ${slave.underArmHColor} 的腋毛被允许自由生长，`);
		if (!hasAnyArms(slave)) {
			r.push(`在${his}手臂原本所在的位置下方形成两丛浓密的毛发。`);
		} else {
			r.push(`因此可以看到它从 ${his} 下方探出来`);
			if (hasBothArms(slave)) {
				r.push(`arms`);
			} else {
				r.push(`arm`);
			}
			r.push(`at all times.`);
		}
	}

	return r.join(" ");
};
