/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
globalThis.minorInjuryResponse = function(slave) {
	const arcology = V.arcologies[0];
	const arcologyUpgrade = V.arcologyUpgrade;
	const {he, himself, He} = getPronouns(slave);

	return responseWithTracking(trackedCategory());

	/**
	 * @returns {keyof App.Data.Records.LastWeeksCash}
	 */
	function trackedCategory() {
		switch (slave.assignment) {
			case Job.WHORE:
				return "slaveAssignmentWhore";
			case Job.MADAM:
				return "slaveAssignmentMadam";
			case Job.BROTHEL:
				return "slaveAssignmentBrothel";
			case Job.PUBLIC:
				return "slaveAssignmentPublic";
			case Job.DJ:
				return "slaveAssignmentDj";
			case Job.CLUB:
				return "slaveAssignmentClub";
			default:
				throw new Error(`已请求对意外分配的任务 ${slave.assignment} 启动轻伤响应`);
		}
	}

	/**
	 * @param {keyof App.Data.Records.LastWeeksCash} category
	 * @returns {string}
	 */
	function responseWithTracking(category) {
		let o = "";
		if (arcology.FSDegradationist > 20) {
			o += ` ${He} 继续着，因为知道在你的堕落派拱顶城中，这种行为是被接受的。`;
		} else if (arcology.FSPaternalist > 20) {
			if (arcologyUpgrade.drones === 1 && jsRandom(1, 100) > 50) {
				o += `安保无人机成功拘留了他，并迫使他支付大笔<span class="yellowgreen">赔偿金，</span>因为这里不鼓励虐待奴隶。`;
				cashX(50, category, slave);
			} else if (arcologyUpgrade.grid === 1 && jsRandom(1, 100) > 50) {
				o += `计算机系统成功拘留了他，并要求他支付大笔<span class="yellowgreen">赔偿金，</span>因为这里不鼓励虐待奴隶。`;
				cashX(50, category, slave);
			} else if (slave.skill.whoring > jsRandom(1, 100)) {
				o += ` ${slave.slaveName} 对这种事已经习以为常，并说服他支付一笔可观的 <span class="yellowgreen">补偿，</span> 因为在这里虐待奴隶是不被鼓励的。`;
				cashX(50, category, slave);
			} else if (slave.skill.combat > 30) {
				o += ` ${slave.slaveName}可以处理${himself}，而${he}成功迫使他支付大笔<span class="yellowgreen">赔偿，</span>因为这里不鼓励虐待奴隶。`;
				cashX(50, category, slave);
			}
		} else {
			if (arcologyUpgrade.drones === 1 && jsRandom(1, 100) > 50) {
				o += ` 安保无人机成功拘留了他，并迫使他支付少量 <span class="yellowgreen">赔偿金。</span>`;
				cashX(10, category, slave);
			} else if (arcologyUpgrade.grid === 1 && jsRandom(1, 100) > 50) {
				o += ` 计算机系统成功拘留了他，并要求他支付少量 <span class="yellowgreen">赔偿金。</span>`;
				cashX(10, category, slave);
			} else if (slave.skill.whoring > jsRandom(1, 100)) {
				o += ` ${slave.slaveName}习惯了这种事，并说服他支付少量<span class="yellowgreen">补偿。</span>`;
				cashX(10, category, slave);
			} else if (slave.skill.combat > 30) {
				o += ` ${slave.slaveName}可以处理${himself}，而${he}成功迫使他支付少量<span class="yellowgreen">赔偿。</span>`;
				cashX(10, category, slave);
			}
		}
		return o;
	}
};
