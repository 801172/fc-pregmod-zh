/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.legs = function(slave) {
	const {his, He} = getPronouns(slave);

	if (hasAnyNaturalLegs(slave) && (slave.weight > 95 || slave.muscles > 5)) {
		const thighs = hasBothNaturalLegs(slave) ? "thighs" : "thigh";
		const thighMuscles = slave.muscles > 5 ? `${thighs} and ${muscleDesc()}` : thighs;
		if (slave.weight > 190) {
			if (hasBothNaturalLegs(slave)) {
				return `${He} 的双腿极其肥胖，上面是极其柔软、相当不均匀的${thighMuscles}。`;
			} else {
				return `${He}有一条极粗的腿，上面是一大团柔软、相当不平整的${thighMuscles}。`;
			}
		} else if (slave.weight > 160) {
			if (hasBothNaturalLegs(slave)) {
				return `${He}的腿非常粗，有着极其粗壮、柔软、略显不对称的${thighMuscles}。`;
			} else {
				return `${He}有一条非常肥胖的腿，上面有一大团粗厚、柔软、略显不均匀的${thighMuscles}。`;
			}
		} else if (slave.weight > 130) {
			if (hasBothNaturalLegs(slave)) {
				return `${He} 双腿肥胖，有着极其粗壮柔软的${thighMuscles}。`;
			} else {
				return `${He} 有一条胖腿，上面有着极其粗厚柔软的${thighMuscles}。`;
			}
		} else if (slave.weight > 97) {
			if (hasBothNaturalLegs(slave)) {
				return `${He} 双腿肥胖，上面有粗厚柔软的 ${thighMuscles}。`;
			} else {
				return `${He} 有一条粗壮的腿，长着厚实柔软的${thighMuscles}。`;
			}
		} else if (slave.weight > 95) {
			if (hasBothNaturalLegs(slave)) {
				return `${He}有正常的腿，带着厚实柔软的${thighMuscles}。`;
			} else {
				return `${He} 有一条正常的腿，长着厚实柔软的${thighMuscles}。`;
			}
		} else if (slave.muscles > 5) {
			if (hasBothNaturalLegs(slave)) {
				return `${He} 的腿和大腿相对正常，带着${muscleDesc()}。`;
			} else {
				return `${He} 有一条相对正常的腿和大腿，带有${muscleDesc()}。`;
			}
		}
	}

	/**
	 * Returns a short muscle description for legs/thighs based on build and weight.
	 * @returns {string}
	 */
	function muscleDesc(){
		if (slave.muscles > 95) {
			if (slave.weight > 95) {
				return `隐藏在${his}柔软赘肉下的巨大肌肉`;
			} else {
				return `huge muscles`;
			}
		} else if (slave.muscles > 30) {
			if (slave.weight > 95) {
				return `藏在${his}柔软赘肉下的明显肌肉`;
			} else {
				return `obvious muscles`;
			}
		} else if (slave.muscles > 5) {
			if (slave.weight > 30) {
				return `隐藏在${his}柔软赘肉下的结实肌肉`;
			} else {
				return `toned muscles`;
			}
		}
		return `softness`;
	}

	return ``;
};
