/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.arms = function(slave) {
	const r = [];
	const {
		his, He
	} = getPronouns(slave);

	if (hasAnyNaturalArms(slave)) {
		if (slave.weight > 190) {
			r.push(`${He}有`);
			if (hasBothNaturalArms(slave)) {
				r.push(`极其粗壮的双臂`);
			} else {
				r.push(`一条极其粗壮的臂`);
			}
			r.push(`布满松弛的脂肪`);
			if (slave.muscles > 5) {
				r.push(`滚动和`);
			} else {
				r.push(`rolls.`);
			}
		} else if (slave.weight > 160) {
			r.push(`${He}有`);
			if (hasBothNaturalArms(slave)) {
				r.push(`粗壮的双臂`);
			} else {
				r.push(`一条粗壮的臂`);
			}
			r.push(`带有下垂脂肪的`);
			if (slave.muscles > 5) {
				r.push(`褶皱和`);
			} else {
				r.push(`folds.`);
			}
		} else if (slave.weight > 130) {
			r.push(`${He}有`);
			if (hasBothNaturalArms(slave)) {
				if (slave.muscles > 5) {
					r.push(`丰满的胳膊带着`);
				} else {
					r.push(`丰满的胳膊。`);
				}
			} else {
				if (slave.muscles > 5) {
					r.push(`一条丰满的胳膊带着`);
				} else {
					r.push(`一条丰满的胳膊。`);
				}
			}
		} else if (slave.weight > 97) {
			r.push(`${He}有`);
			if (hasBothNaturalArms(slave)) {
				if (slave.muscles > 5) {
					r.push(`圆润的胳膊带着`);
				} else {
					r.push(`圆润的胳膊。`);
				}
			} else {
				if (slave.muscles > 5) {
					r.push(`一只圆润的手臂带着`);
				} else {
					r.push(`一只圆润的手臂。`);
				}
			}
		} else if (slave.muscles > 5) {
			r.push(`${He}有`);
			if (hasBothNaturalArms(slave)) {
				r.push(`普通的手臂`);
			} else {
				r.push(`一条普通的手臂`);
			}
			r.push(`有着`);
		}

		if (slave.muscles > 95) {
			if (slave.weight > 95) {
				r.push(`隐藏在${his}柔软皮肉下的巨大肌肉。`);
			} else {
				r.push(`巨大的肌肉。`);
			}
		} else if (slave.muscles > 30) {
			if (slave.weight > 95) {
				r.push(`藏在${his}柔软皮肉下的明显肌肉。`);
			} else {
				r.push(`明显的肌肉。`);
			}
		} else if (slave.muscles > 5) {
			if (slave.weight > 30) {
				r.push(`隐藏在${his}柔软皮肉下的结实肌肉。`);
			} else {
				r.push(`线条分明的肌肉。`);
			}
		} else {
			// little muscle to them.
		}
	}
	return r.join(" ");
};

