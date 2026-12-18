/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.armwear = function(slave) {
	const r = [];
	const {
		his, He
	} = getPronouns(slave);
	// TODO: check clothing descriptions for glove references
	if (hasAnyArms(slave) && !hasAnyQuadrupedArms(slave)) {
		switch (slave.armAccessory) {
			case "hand gloves":
				switch (slave.clothes) {
					case "slave rags":
						if (hasBothArms(slave)) {
							r.push(`${He} 在${his}手上戴着一副破旧的手套。`);
						} else {
							r.push(`${He}在${his}手上戴着一只破旧的手套。`);
						}
						break;
					case "a slutty magical girl costume":
						if (hasBothArms(slave)) {
							r.push(`${He}戴着一副颜色相配的手套，覆盖${his}双手直到${his}手腕。`);
						} else {
							r.push(`${He}戴着一只颜色相配的手套，覆盖${his}的手直到手腕。`);
						}
						break;
					default:
						if (hasBothArms(slave)) {
							r.push(`${He}戴着一双简单的手套，遮住${his}的双手直至${his}手腕。`);
						} else {
							r.push(`${He}戴着一只简单的手套，覆盖${his}的手直到手腕。`);
						}
				}
				break;
			case "elbow gloves":
				switch (slave.clothes) {
					case "no clothing":
					case "an apron":
					case "a thong":
					case "a skimpy loincloth":
					case "body oil":
					case "boyshorts":
					case "panties":
					case "panties and pasties":
						if (hasBothArms(slave)) {
							r.push(`${He}戴着一双长${slave.collar === "leather with cowbell" ? " cow print" : ""}手套，覆盖${his}的手臂，一直延伸到刚过${his}手肘的位置。`);
						} else {
							r.push(`${He} 戴着一只长款${slave.collar === "leather with cowbell" ? " cow print" : ""}手套，覆盖 ${his} 的手臂，长度刚过肘部。`);
						}
						break;
					case "slave rags":
						if (hasBothArms(slave)) {
							r.push(`${He}戴着一副破旧的长手套，覆盖${his}的手臂，直到刚过${his}手肘。`);
						} else {
							r.push(`${He}戴着一只破旧的长手套，包住${his}的手臂直到肘部稍上方。`);
						}
						break;
					case "a slutty magical girl costume":
						if (hasBothLegs(slave)) {
							r.push(`${He}戴着一双同色的长手套，长度刚过${his}的手肘。`);
						} else {
							r.push(`${He}戴着一只颜色相配的长手套，末端刚好超过${his}的手肘。`);
						}
						break;
					default:
						if (hasBothArms(slave)) {
							r.push(`${He}戴着一副长手套，覆盖${his}手臂，一直延伸到${his}肘部稍上方。`);
						} else {
							r.push(`${He}戴着一只长手套，覆盖${his}的手臂直到刚过肘部。`);
						}
				}
				break;
		}
	}

	return r.join(" ");
};
