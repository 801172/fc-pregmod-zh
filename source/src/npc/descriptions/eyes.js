const EYE_COLOR_CN = { brown: "棕色", blue: "蓝色", green: "绿色", hazel: "淡褐色", gray: "灰色", grey: "灰色", amber: "琥珀色", black: "黑色", red: "红色", violet: "紫色", gold: "金色", silver: "银色", white: "白色", pink: "粉色", orange: "橙色", yellow: "黄色", empty: "空洞" };
function eyeColorCn(s) { return String(s).replace(/\b(light|dark|deep)\b/gi, function (m) { var k = m.toLowerCase(); return k === "light" ? "\u6d45\u8272" : (k === "dark" ? "\u6df1\u8272" : "\u6df1"); }).replace(/\b(brown|blue|green|hazel|gray|grey|amber|black|red|violet|gold|silver|white|pink|orange|yellow|empty)\b/gi, function (m) { return EYE_COLOR_CN[m.toLowerCase()] || m; }); }

/**
 * returned string fits in a sentence like this:
 * She has {return}.
 *
 * @param {FC.HumanState} slave
 * @returns {string}
 */
App.Desc.eyesType = function(slave) {
	let r = "";
	if (hasBothEyes(slave)) {
		if (getLeftEyeType(slave) !== getRightEyeType(slave)) {
			r = `一只${App.Desc.eyeTypeToString(getRightEyeType(slave))}眼和一只${App.Desc.eyeTypeToString(getLeftEyeType(slave))}眼`;
		} else {
			r = `${App.Desc.eyeTypeToString(getRightEyeType(slave))} 眼睛`;
		}
	} else if (hasAnyEyes(slave)) {
		if (hasRightEye(slave)) {
			r = `一只${App.Desc.eyeTypeToString(getRightEyeType(slave))}的眼睛`;
		} else if (hasLeftEye(slave)) {
			r = `一只${App.Desc.eyeTypeToString(getLeftEyeType(slave))}的眼睛`;
		}
	} else {
		r = "没有眼睛";
	}

	return r;
};

/**
 * converts an eye type to a string
 * @param {number} type
 * @returns {string}
 */
App.Desc.eyeTypeToString = function(type) {
	switch (type) {
		case 1:
			return "自然的";
		case 2:
			return "glass";
		case 3:
			return "人造的";
		default:
			return "未知的眼型： " + type;
	}
};

/**
 * Fits in a sentence like this:
 * She has {return}.
 *
 * Intentionally leaves out some information to make it flow nicer and have less grammatical restrictions.
 * Use App.Desc.eyesColorLong for a complete eye description.
 *
 * @param {FC.HumanState} slave
 * @param {string} [adj=""]
 * @param {string} [eye="eye"]
 * @param {string} [eyes="eyes"]
 * @param {boolean} [a=true]
 * @returns {string}
 */
App.Desc.eyesColor = function(slave, adj = "", eye = "eye", eyes = "eyes", a = true) {
	let r = "";
	if (hasBothEyes(slave)) {
		const leftEye = slave.eye.left;
		const rightEye = slave.eye.right;
		if (unusualPupil(leftEye) && leftEye.pupil === rightEye.pupil) {
			r += `${leftEye.pupil} `;
		}
		r += leftEye.iris;
		if (leftEye.iris !== rightEye.iris) {
			r += `以及${rightEye.iris}`;
		}
		r += ` ${adj} ${eyes}`;
		if (unusualSclera(leftEye) && leftEye.sclera === rightEye.sclera) {
			r += ` 有着${leftEye.sclera}的巩膜`;
		}
	} else if (hasAnyEyes(slave)) {
		const slaveEye = hasLeftEye(slave) ? slave.eye.left : slave.eye.right;
		if (a) {
			r += "a ";
		}
		if (unusualPupil(slaveEye)) {
			r += `${slaveEye.pupil} `;
		}
		r += `${slaveEye.iris} ${adj ? `${adj} ` : ""}${eye}`;
		if (unusualSclera(slaveEye)) {
			r += ` 带有${a ? "a " : ""}${slaveEye.sclera}巩膜`;
		}
	} else {
		r = "没有眼睛";
	}

	return r;

	// TODO: deduplicate with eyesColorLong()
	/**
	 * @param {object} eye - eye state with pupil property
	 * @returns {boolean}
	 */
	function unusualPupil(eye) { return eye.pupil !== "circular"; }

	/**
	 * @param {object} eye - eye state with sclera property
	 * @returns {boolean}
	 */
	function unusualSclera(eye) { return eye.sclera !== "white"; }
};

/**
 * Returns a description of a given slave's eyes.
 * WARNING: Expects .,:;!? after the string, otherwise there might be grammatical errors!
 *
 * @param {FC.HumanState} slave
 * @returns {string}
 */
App.Desc.eyesColorLong = function(slave) {
	let r = "";
	if (hasBothEyes(slave)) {
		const leftEye = slave.eye.left;
		const rightEye = slave.eye.right;
		if (leftEye.iris === rightEye.iris) {
			if (leftEye.pupil === rightEye.pupil && unusualPupil(leftEye)) {
				r += `${leftEye.pupil} `;
			}
			// This line is the only guaranteed line, every other line has a space on the side TOWARDS this line.
			r += `${leftEye.iris}眼睛`;
			let comma = false;
			let left = "";
			let right = "";
			if (leftEye.pupil !== rightEye.pupil) {
				if (unusualPupil(leftEye)) {
					left = ` ${leftEye.pupil}`;
				}
				if (unusualPupil(rightEye)) {
					right = ` ${rightEye.pupil}`;
				}
			}
			if (leftEye.sclera !== rightEye.sclera) {
				if (unusualSclera(leftEye)) {
					left += `带有${leftEye.sclera}巩膜的`;
				}
				if (unusualSclera(rightEye)) {
					right += `具有${rightEye.sclera}巩膜的`;
				}
			}
			if (left !== "") {
				r += `；一个${left}`;
				if (right !== "") {
					r += `另一只${right}`;
				}
				comma = true;
			} else if (right !== "") {
				r += `；一个${right}`;
				comma = true;
			}
			if (leftEye.sclera === rightEye.sclera && unusualSclera(leftEye)) {
				r += `${comma ? "," : ""}具有${leftEye.sclera}巩膜的`;
			}
		} else {
			const splitPupil = leftEye.pupil !== rightEye.pupil;
			const splitSclerae = leftEye.sclera !== rightEye.sclera;
			if (splitPupil || splitSclerae) {
				r += "a";
				if (splitPupil && unusualPupil(leftEye)) {
					r += ` ${leftEye.pupil}`;
				}
				r += ` ${leftEye.iris} 眼睛`;
				if (splitSclerae && unusualSclera(leftEye)) {
					r += `带有${leftEye.sclera}巩膜的`;
				}
				r += " and a";
				if (splitPupil && unusualPupil(rightEye)) {
					r += ` ${rightEye.pupil}`;
				}
				r += ` ${rightEye.iris} 眼睛`;
				if (splitSclerae && unusualSclera(rightEye)) {
					r += `具有${rightEye.sclera}巩膜的`;
				}
				if (!splitPupil && unusualPupil(leftEye)) {
					r += `；两者 ${leftEye.pupil}`;
				} else if (!splitSclerae && unusualSclera(leftEye)) {
					r += `；两者都有 ${leftEye.sclera} 角膜`;
				}
			} else {
				if (unusualPupil(leftEye)) {
					r += `${leftEye.pupil} `;
				}
				r += `${leftEye.iris}和${rightEye.iris}眼睛的`;
				if (unusualSclera(leftEye)) {
					r += `具有${leftEye.sclera}巩膜的`;
				}
			}
		}
	} else if (hasAnyEyes(slave)) {
		const eye = hasLeftEye(slave) ? slave.eye.left : slave.eye.right;
		r += "a";
		if (unusualPupil(eye)) {
			r += ` ${eye.pupil}`;
		}
		r += ` ${eye.iris} 眼睛`;
		if (unusualSclera(eye)) {
			r += `具有一个${eye.sclera}巩膜的`;
		}
	} else {
		r = "没有眼睛";
	}
	return r;

	/**
	 * @param {object} eye - eye state with pupil property
	 * @returns {boolean}
	 */
	function unusualPupil(eye) { return eye.pupil !== "circular"; }

	/**
	 * @param {object} eye - eye state with sclera property
	 * @returns {boolean}
	 */
	function unusualSclera(eye) { return eye.sclera !== "white"; }
};

/**
 * Fits in a sentence like this:
 * She has {return} eyes.
 * Prefer App.Desc.eyesColor if possible as it works reliably with only one eye.
 * Example where this is better: {return}-eyed gaze
 *
 * @param {FC.HumanState} slave
 * @returns {string} Slave's eye color
 */
App.Desc.eyeColor = function(slave) {
	"使用严格模式";
	let r;

	if (!hasAnyEyes(slave)) {
		r = "empty";
	} else if (hasBothEyes(slave)) {
		if (hasVisibleHeterochromia(slave)) {
			r = `${getRightEyeColor(slave)}和${getLeftEyeColor(slave)}的异色瞳`;
		} else {
			r = getLeftEyeColor(slave);
		}
	} else if (hasLeftEye(slave)) {
		r = getLeftEyeColor(slave);
	} else {
		r = getRightEyeColor(slave);
	}
	return eyeColorCn(r);
};

/**
 * returned string fits in a sentence like this:
 * She has {return}.
 *
 * @param {FC.HumanState} slave
 * @returns {string}
 */
App.Desc.eyesVision = function(slave) {
	let r = "";
	if (hasBothEyes(slave)) {
		if (getLeftEyeVision(slave) !== getRightEyeVision(slave)) {
			r = `一只${App.Desc.eyeVisionToString(getRightEyeVision(slave))}眼和一只${App.Desc.eyeVisionToString(getLeftEyeVision(slave))}眼`;
		} else {
			r = `${App.Desc.eyeVisionToString(getRightEyeVision(slave))} 眼睛`;
		}
	} else if (hasAnyEyes(slave)) {
		if (hasRightEye(slave)) {
			r = `一只${App.Desc.eyeVisionToString(getRightEyeVision(slave))}的眼睛`;
		} else if (hasLeftEye(slave)) {
			r = `一只${App.Desc.eyeVisionToString(getLeftEyeVision(slave))}的眼睛`;
		}
	} else {
		r = "没有眼睛";
	}

	return r;
};

/**
 * converts an eye vision to a string
 * @param {number} type
 * @returns {string}
 */
App.Desc.eyeVisionToString = function(type) {
	switch (type) {
		case 0:
			return "blind";
		case 1:
			return "近视";
		case 2:
			return "正常";
		default:
			return "未知眼视力： " + type;
	}
};
