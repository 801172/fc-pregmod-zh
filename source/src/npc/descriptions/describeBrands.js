/**
 * @param {FC.SlaveState} slave
 * @param {string} surface
 * @returns {string} Slave's brand. Slave is the slave in question, but call the body part without modifiers. Rather than using "left breast" and "right breast" just use "breast". The function will then describe any brands on the breasts, if present, in natural language.
 */
App.Desc.brand = function(slave, surface) {
	"use strict";
	let r = ``;
	const {
		his, He, His
	} = getPronouns(slave);
	if (V.showBodyMods === 1) {
		if (surface === "extra") { // Make a sentence that describes all body parts that aren't explicitly described elsewhere in longSlave. If you brand a slave on her thumb, for instance. But why.
			const array = [];
			for (const bodyPart of Object.keys(App.Desc.extraMarks(slave, "brand"))) {
				const description = desc(bodyPart);
				if (description) {
					array.push(description);
				}
			}
			if (array.length === 0) {
				return r;
			} else if (array.length === 1) {
				r += `${He} 还有一处独特的烙印：`;
			} else {
				r += `${He} 身上还有几处不寻常的烙印：`;
			}
			r += `${toSentence(array)}. `;
		} else if (surface) { /* describes a single branded body part */
			const brands = App.Medicine.Modification.brandRecord(slave);
			if (surface === "belly" && App.Data.misc.fakeBellies.includes(slave.bellyAccessory) && brands.belly) {
				r += `${His} 假肚子与 ${his} 真正的肚子是同一品牌，${brands.belly}。`;
			} else {
				const description = desc(surface);
				if (description !== "") {
					r += `${He} has ${description}. `;
				}
			}
		}
	}
	return r;

	/**
	 * @param {string} part
	 * @returns {string}
	 */
	function desc(part) {
		const surface = App.Desc.oppositeSides(part);
		const brands = App.Medicine.Modification.brandRecord(slave);
		const centerBrand = brands[surface.center] ? pronounsForSlaveProp(slave, brands[surface.center]) : undefined;
		const leftBrand = brands[surface.left] ? pronounsForSlaveProp(slave, brands[surface.left]) : undefined;
		const rightBrand = brands[surface.right] ? pronounsForSlaveProp(slave, brands[surface.right]) : undefined;
		if (centerBrand) { // center defined, body part has no mirror.
			return `${centerBrand}被烙印在${his}的${surface.center}的肉体上`;
		} else { // Center not defined, body part has a mirror.
			if (!leftBrand && !rightBrand) {
				return ""; // no marks
			} else if (part.startsWith("right ") && leftBrand) {
				return ""; // we already described it on the left
			} else if (leftBrand === rightBrand) {
				// matching places and marks
				// note that the slave.brand object won't have slave.brand["upper armS"] with an S defined, just the left and right, so we just use the left since we know they match.
				return `${leftBrand} 印刻在 ${his} ${surface.both} 的血肉之上`;
			} else if (leftBrand && rightBrand) {
				// matching places but different marks
				return `既在${his}的${surface.left}肉体上烙印了${leftBrand}，又在${his}的${surface.right}上烙印了${rightBrand}`;
			} else if (leftBrand) {
				// left
				return `${leftBrand} 被烙印在 ${his} ${surface.left} 的肉体上`;
			} else if (rightBrand) {
				// right
				return `${rightBrand} 被烙印在 ${his} ${surface.right} 的肉体上`;
			}
		}
		return ``;
	}
};
