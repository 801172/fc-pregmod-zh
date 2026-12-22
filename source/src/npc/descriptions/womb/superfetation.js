/**
 * @param {FC.SlaveState} slave
 * @param {DescType} descType
 * @returns {string}
 */
App.Desc.superfetation = function(slave, descType) {
	/**
	 * Returns the full name of a pregnancy's father, or a fallback label.
	 * @param {number} daddyID
	 * @returns {string}
	 */
	function daddyName(daddyID) {
		if (daddyID > 0) {
			const lsd = findFather(daddyID);
			if (lsd) {
				return SlaveFullName(lsd);
			}
		} else if (daddyID in V.missingTable && V.showMissingSlaves) {
			return V.missingTable[daddyID].fullName;
		}
		return "另一个奴隶";
	}

	const r = [];
	const {his, His} = getPronouns(slave);
	const slaveWD = WombGetLittersData(slave);
	if (slave.geneticQuirks.superfetation === 2 && slaveWD.litters.length > 1 && V.pregnancyMonitoringUpgrade === 1 && descType !== DescType.MARKET) {
		r.push(`${His} 子宫包含 ${num(slaveWD.litters.length)} 分离的妊娠：`);
		for (let litCount = 0; litCount < slaveWD.litters.length; litCount++) {
			const countLitter = slaveWD.litterData[litCount].length;
			const is = "是";
			const was = "是";
			if (litCount === 0) {
				r.push(`最年长的`);
			} else if (litCount === slaveWD.litters.length - 1) {
				r.push(`以及最年幼的`);
			} else {
				r.push(`下一个`);
			}
			if (countLitter > 1) {
				r.push(`${num(countLitter)} 个，`);
			} else {
				r.push(`一个，`);
			}
			r.push(`在发育到 ${numberWithPluralOne(slaveWD.litters[litCount], "week")} 时，`);
			if (slaveWD.litterData[litCount][0].fatherID === SID.LAB) {
				r.push(`${is}来自基因实验室的`);
			} else if (slaveWD.litterData[litCount][0].age > slave.pregData.normalBirth / 8) {
				if (slaveWD.litterData[litCount][0].fatherID === SID.PC) {
					r.push(`${was}由你的精液所孕育`);
				} else if (slaveWD.litterData[litCount][0].fatherID === SID.CITIZEN) {
					r.push(`${was}由你的市民所孕育`);
				} else if (slaveWD.litterData[litCount][0].fatherID === SID.FORMERMASTER) {
					r.push(`${was}由你以前的主人所孕育`);
				} else if (slaveWD.litterData[litCount][0].fatherID === SID.ARCOWNER) {
					r.push(`${was}由另一个摩天大楼的主人所孕育`);
				} else if (slaveWD.litterData[litCount][0].fatherID === SID.CLIENT) {
					r.push(`${was}由你的客户所孕育`);
				} else if (slaveWD.litterData[litCount][0].fatherID === SID.ELITE) {
					r.push(`${was} 父亲是社会精英中的一员`);
				} else if (slaveWD.litterData[litCount][0].fatherID === SID.FUTA) {
					r.push(`${was} 由双胞胎臀部姐妹所生`);
				} else if (slaveWD.litterData[litCount][0].fatherID === SID.GENERIC) {
					r.push(`${is} 来源于无法识别的来源`);
				} else if (slaveWD.litterData[litCount][0].fatherID === slave.ID) {
					r.push(`${is} 来自 ${his} 自己的手工制品`);
				} else {
					r.push(`${was} 由 ... 所生${daddyName(slaveWD.litterData[litCount][0].fatherID)}'的种子`);
				}
			} else {
				r.push(`${is}太年轻，无法判断……的父亲`);
			}
			if (litCount === slaveWD.litters.length - 1) {
				r.push(r.pop() + `.`);
			} else if (slaveWD.litters.length > 3) {
				r.push(r.pop() + `;`);
			} else {
				r.push(r.pop() + `,`);
			}
		}
	}
	return r.join(" ");
};
