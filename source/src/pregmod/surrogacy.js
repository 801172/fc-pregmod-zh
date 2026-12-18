/**
 * This defines the passage contents for surrogacy, transplanting, and cloning surgeries
 * @returns {DocumentFragment}
 */
App.UI.surrogacy = function() {
	const node = new DocumentFragment();
	let r = [];

	switch (V.surgeryType) {
		case "surrogacy":
			if (V.receptrix === -1) {
				const donatrix = (V.donatrix === -1) ? V.PC : getSlave(V.donatrix);
				r.push(`由于手术只需局部麻醉，自动手术进行时你全程保持清醒。你慢慢站起身，一只手放在小腹上，感受着体内正在孕育的新生命。`);
				discoverPregnancy(V.PC, true);
				WombSurrogate(V.PC, 1, donatrix, V.impregnatrix, 1);
				WombNormalizePreg(V.PC);
			} else {
				const receptrix = getSlave(V.receptrix);
				const donatrix = (V.donatrix === -1) ? V.PC : getSlave(V.donatrix);
				WombSurrogate(receptrix, 1, donatrix, V.impregnatrix, 1);
				WombNormalizePreg(receptrix);
				discoverPregnancy(receptrix, true);
				const {
					He,
					he, his, him
				} = getPronouns(receptrix);
				if (receptrix.fetish === Fetish.MINDBROKEN) {
					r.push(`${receptrix.slaveName}离开手术室时，${his}下腹部带着某种温热，${he}知道${he}已经怀上了。`);
				} else if (receptrix.fetish === "pregnancy" && receptrix.fetishStrength > 60 && receptrix.fetishKnown === 1) {
					if (canSee(receptrix)) {
						r.push(`由于手术只需局部麻醉，${receptrix.slaveName}在整个过程中始终保持完全清醒。${He}看到装有${his}未来孩子的注射器注入${his}子宫时欣喜若狂。`);
					} else {
						r.push(`${receptrix.slaveName}离开手术室时，${his}下腹部带着某种温热，${he}知道${he}已经怀上了。`);
					}
					r.push(`${He} 是 <span class="devotion inc"> 满怀喜悦 </span> 地看着生命逐渐适应 ${his} 子宫，迫不及待地想要看到结果。${He} 非常高兴，${he} 现在 <span class="trust inc"> 信任 </span> 你对 ${his} 身体的计划。`);
					receptrix.trust += 4;
					receptrix.devotion += 10;
				} else if (receptrix.devotion > 50) {
					if (canSee(receptrix)) {
						r.push(`由于手术只需要局部麻醉，${receptrix.slaveName}在整个过程中始终完全清醒。${He}全神贯注地看着装有${his}新妊娠的注射器注入${his}的子宫。`);
					} else {
						r.push(`${receptrix.slaveName}离开手术室时，${his}下腹部带着某种温热，${he}知道${he}已经怀上了。`);
					}
					r.push(`${He}的<span class="devotion inc">感激</span>你认为${him}值得承担抚养这个孩子的责任，并且对${he}作为代孕母亲的表现感到有些紧张。`);
					receptrix.devotion += 4;
				} else if (receptrix.devotion >= -20) {
					if (canSee(receptrix)) {
						r.push(`由于手术只需局部麻醉，${receptrix.slaveName}在整个过程中都保持清醒。从注射器接触${his}的皮肤，到将蛋送入${his}的子宫并使${his}受孕，${he}都无法移开目光。`);
					} else {
						r.push(`${receptrix.slaveName}离开手术室时，${his}下腹部带着某种温热，${he}知道${he}已经怀上了。`);
					}
					r.push(`${He}了解${his}作为奴隶生活的现实，因此这并不令人意外。${He}对${his}身体上你所拥有的绝对权力感到<span class="trust dec">sensibly fearful</span>。`);
					receptrix.trust -= 10;
				} else {
					if (canSee(receptrix)) {
						r.push(`由于手术只需局部麻醉，${receptrix.slaveName}在整个过程中都保持清醒。当${he}意识到发生了什么时，${he}紧闭${his}的眼睛，直到${he}感受到注射器从${his}下腹部移出时轻微的刺痛感，${his}才再次睁开眼睛。`);
					} else {
						r.push(`${receptrix.slaveName}离开手术室时，${his}下腹部带着某种温热，${he}知道${he}已经怀上了。`);
					}
					r.push(`${He} 并不真正理解 ${his} 作为奴隶的生存现实，因此 ${he} 的 <span class="devotion dec">惊恐且愤怒</span>，因为你强迫 ${him} 怀上这个孩子，尤其是当 ${he} 意识到 ${he} 并不知道孩子的父亲是谁时，这种情绪更加剧烈。${He} 对你完全掌控 ${his} 的身体以及 ${he} 现在在 ${him} 体内孕育的未来的生命感到 <span class="trust dec">理智上的恐惧</span>。`);
					receptrix.trust -= 15;
					receptrix.devotion -= 15;
				}
			}
			V.receptrix = 0;
			V.impregnatrix = 0;
			V.donatrix = 0;
			break;
		case "transplant": {
			const bulk = V.transplantFetuses.length > 1;
			const child = bulk ? "children" : "child";
			const donatrix = (V.donatrix === -1) ? V.PC : getSlave(V.donatrix);
			if (V.receptrix === -1) {
				r.push(`由于手术只需要局部麻醉，你非常清楚自己现在正怀着${donatrix.slaveName}的${child}。你慢慢地`);
				if (canWalk(V.PC)) {
					r.push(`站起身来，一只手放在`);
				} else if (canMove(V.PC)) {
					r.push(`坐起身来，一只手放在`);
				} else if (isMovable(V.PC)) {
					r.push(`run a hand across`);
				}
				r.push(`你的小腹，感受着体内正在孕育的新${bulk ? "lives" : "life"}。`);
			} else {
				const receptrix = getSlave(V.receptrix);
				const {
					He,
					he, his, him
				} = getPronouns(receptrix);
				if (receptrix.fetish === Fetish.MINDBROKEN) {
					r.push(`${receptrix.slaveName}离开手术室时，${his}下腹部带着某种温热，${he}知道${he}已经怀上了。`);
				} else if ((receptrix.fetish === "pregnancy") && (receptrix.fetishStrength > 60) && (receptrix.fetishKnown === 1)) {
					if (canSee(receptrix)) {
						r.push(`由于手术只需局部麻醉，${receptrix.slaveName}在整个过程中始终保持清醒。${He}看到装有${his}未来${child}的注射器注入${his}子宫时欣喜若狂。`);
					} else {
						r.push(`${receptrix.slaveName}离开手术室时，${his}下腹部带着某种温热，${he}知道${he}已经怀上了。`);
					}
					r.push(`${He} 是 <span class="devotion inc"> 满怀喜悦 </span> 地看着生命重新回到 ${his} 子宫，迫不及待地想要看到结果。${He} 非常高兴，${he} 现在 <span class="trust inc"> 信任 </span> 你对 ${his} 身体的计划。`);
					receptrix.trust += 4;
					receptrix.devotion += 10;
				} else if (receptrix.devotion > 50) {
					if (canSee(receptrix)) {
						r.push(`由于手术只需要局部麻醉，${receptrix.slaveName}在整个过程中始终完全清醒。${He}全神贯注地看着装有${his}新妊娠的注射器注入${his}的子宫。`);
					} else {
						r.push(`${receptrix.slaveName}离开手术室时，${his}下腹部带着某种温热，${he}知道${he}已经怀上了。`);
					}
					r.push(`${He}的<span class="devotion inc">感激</span>你认为${him}值得携带${bulk ? "these children" : "this child"}在`);
					if (donatrix.ID === SID.PC) {
						r.push(`your stead,`);
					} else {
						r.push(`代替${donatrix.slaveName}，`);
					}
					r.push(`并且对${he}作为代孕者的表现有点紧张。`);
					receptrix.devotion += 4;
				} else if (receptrix.devotion >= -20) {
					if (canSee(receptrix)) {
						r.push(`由于手术只需局部麻醉，${receptrix.slaveName}在整个过程中都保持清醒。从注射器接触${his}的皮肤，到将蛋送入${his}的子宫并使${his}受孕，${he}都无法移开目光。`);
					} else {
						r.push(`${receptrix.slaveName}离开手术室时，${his}下腹部带着某种温热，${he}知道${he}已经怀上了。`);
					}
					r.push(`${He}了解${his}作为奴隶的生活现实，所以这并不令人惊讶。${He}对<span class="trust dec">你对${his}身体的完全控制以及你正在强迫</span>感到理智上的恐惧`);
					if (donatrix.ID === SID.PC) {
						r.push(`你在 ${him} 时的怀孕。`);
					} else {
						r.push(`${him}去承担本应是${donatrix.slaveName}的负担。`);
					}
					receptrix.trust -= 10;
				} else {
					if (canSee(receptrix)) {
						r.push(`由于手术只需局部麻醉，${receptrix.slaveName}在整个过程中都保持清醒。当${he}意识到发生了什么时，${he}紧闭${his}的眼睛，直到${he}感受到注射器从${his}下腹部移出时轻微的刺痛感，${his}才再次睁开眼睛。`);
					} else {
						r.push(`${receptrix.slaveName}离开手术室时，${his}下腹部带着某种温热，${he}知道${he}已经怀上了。`);
					}
					r.push(`${He}并不真正理解${his}作为奴隶的生活现实，因此${he}对<span class="devotion dec">你强迫${him}感到</span>恐惧和愤怒`);
					if (donatrix.ID === SID.PC) {
						r.push(`让别人抱着你的 ${child}，而不是自己动手。`);
					} else {
						r.push(`代替 ${donatrix.slaveName} 生下 ${bulk ? "these children" : "this child"}。`);
					}
					r.push(`${He} 是 <span class="trust dec">sensibly fearful</span> 的，因为 ${his} 的身体完全在你的掌控之中，还有谁的麻烦可能被强加到 ${him} 上。`);
					receptrix.trust -= 15;
					receptrix.devotion -= 15;
				}
			}
			const receptrix = (V.receptrix === -1) ? V.PC : getSlave(V.receptrix);
			V.transplantFetuses.reverse().forEach(fetus => {
				WombRemoveFetus(donatrix, donatrix.womb.indexOf(fetus));
				WombAddFetus(receptrix, fetus);
			});
			receptrix.preg = WombMaxPreg(receptrix);
			donatrix.preg = WombMaxPreg(donatrix);
			WombNormalizePreg(receptrix);
			WombNormalizePreg(donatrix);
			discoverPregnancy(receptrix, true);
			if (donatrix.preg === 0) {
				donatrix.pregWeek = -1;
			}
			V.receptrix = 0;
			V.donatrix = 0;
			V.transplantFetuses = [];
			break;
		}
		case "clone": {
			/** @type {FC.HumanState} */
			const donatrix = (V.donatrix === -1) ? V.PC : getSlave(V.donatrix);
			if (V.receptrix === -1) {
				r.push(`由于手术只需要局部麻醉，在自动手术进行的过程中你始终保持完全清醒。你慢慢站起来，一只手按在下腹上，感受着体内正在生长的克隆体。`);
				WombImpregnateClone(V.PC, 1, donatrix, 1);
				WombNormalizePreg(V.PC);
				discoverPregnancy(V.PC, true);
			} else {
				const receptrix = getSlave(V.receptrix);
				WombImpregnateClone(receptrix, 1, donatrix, 1);
				WombNormalizePreg(receptrix);
				discoverPregnancy(receptrix, true);
				const {
					He,
					he, his, him
				} = getPronouns(receptrix);
				if (receptrix.fetish === Fetish.MINDBROKEN) {
					r.push(`${receptrix.slaveName} 离开手术室时，${his} 下腹部带着一丝温热，`);
					if (receptrix.ID === donatrix.ID) {
						r.push(`但不知道 ${he} 怀有 ${his} 自己的克隆体。`);
					} else {
						r.push(`${he}知道${he}已被受孕。`);
					}
				} else if (receptrix.fetish === "pregnancy" && receptrix.fetishStrength > 60 && receptrix.fetishKnown === 1) {
					if (canSee(receptrix)) {
						r.push(`由于手术只需要局部麻醉，${receptrix.slaveName}在整个过程中始终保持完全清醒。${He}看到装有${his}的注射器时欣喜若狂`);
						if (receptrix.ID === donatrix.ID) {
							r.push(`clone`);
						} else {
							r.push(`future child`);
						}
						r.push(`射入 ${his} 的子宫。`);
					} else {
						r.push(`${receptrix.slaveName}带着某种温暖离开了手术室，${his}的下腹部，${he}知道${he}已经被受孕了${(receptrix.ID === donatrix.ID) ? `, but not that ${he} now bears ${his} own clone` : ''}.`);
					}
					r.push(`${He} 是 <span class="devotion inc"> 满怀喜悦 </span> 地看着生命逐渐适应 ${his} 子宫，迫不及待地想要看到结果。${He} 非常高兴，${he} 现在 <span class="trust inc"> 信任 </span> 你对 ${his} 身体的计划。`);
					receptrix.trust += 4;
					receptrix.devotion += 10;
				} else if (receptrix.devotion > 50) {
					if (canSee(receptrix)) {
						r.push(`由于手术只需要局部麻醉，${receptrix.slaveName}在整个过程中始终完全清醒。${He}全神贯注地看着装有${his}新妊娠的注射器注入${his}的子宫。`);
					} else {
						r.push(`${receptrix.slaveName}带着某种温暖离开了手术室，${his}的下腹部，${he}知道${he}已经被受孕了${(receptrix.ID === donatrix.ID) ? `, but not that ${he} now bears ${his} own clone` : ''}.`);
					}
					r.push(`${He}的<span class="devotion inc">感激</span>你认为${him}值得承担抚养这个孩子的责任，并且对${he}作为代孕母亲的表现感到有些紧张。`);
					receptrix.devotion += 4;
				} else if (receptrix.devotion >= -20) {
					if (canSee(receptrix)) {
						r.push(`由于手术只需局部麻醉，${receptrix.slaveName}在整个过程中都保持清醒。从注射器接触${his}的皮肤，到将蛋送入${his}的子宫并使${his}受孕，${he}都无法移开目光。`);
					} else {
						r.push(`${receptrix.slaveName}带着某种温暖离开了手术室，${his}的下腹部，${he}知道${he}已经被受孕了${(receptrix.ID === donatrix.ID) ? `, but not that ${he} now bears ${his} own clone` : ''}.`);
					}
					r.push(`${He}了解${his}作为奴隶生活的现实，因此这并不令人意外。${He}对${his}身体上你所拥有的绝对权力感到<span class="trust dec">sensibly fearful</span>。`);
					receptrix.trust -= 10;
				} else {
					if (canSee(receptrix)) {
						r.push(`由于手术只需局部麻醉，${receptrix.slaveName}在整个过程中都保持清醒。当${he}意识到发生了什么时，${he}紧闭${his}的眼睛，直到${he}感受到注射器从${his}下腹部移出时轻微的刺痛感，${his}才再次睁开眼睛。`);
					} else {
						r.push(`${receptrix.slaveName}离开手术室时，${his}下腹部带着某种温热，${he}知道${he}已经怀上了。`);
					}
					r.push(`${He} 并不真正理解 ${his} 作为奴隶的生存现实，因此 ${he} 的 <span class="devotion dec">惊恐且愤怒</span>，因为你强迫 ${him} 怀上这个孩子`);
					if (receptrix.ID === donatrix.ID) {
						r.push(`${his} 自己的克隆体和潜在替代者。`);
					} else {
						r.push(`这个孩子，尤其当${he}意识到${he}不知道父亲是谁时，更是如此。`);
					}
					r.push(`${He}是<span class="trust dec">sensibly fearful</span>，对您对${his}身体的完全控制权以及${he}现在在${him}体内孕育的生命的未来。`);
					receptrix.trust -= 15;
					receptrix.devotion -= 15;
				}
			}
			V.receptrix = 0;
			V.donatrix = 0;
		}
	}
	App.Events.addParagraph(node, r);
	return node;
};
