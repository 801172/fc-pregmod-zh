/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.abort = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He, His,
		he, his, him
	} = getPronouns(slave);

	r.push(`远程手术使终止妊娠变得快速高效。`);

	if (slave.preg < 4) {
		r.push(`由于${his}怀孕还非常早，潜在的精神影响较小。`);
	} else {
		r.push(`${slave.slaveName} is`);
		if (slave.fuckdoll > 0 || slave.fetish === Fetish.MINDBROKEN) {
			r.push(`对这一进展完全无动于衷。`);
		} else if (slave.sexualFlaw === "breeder") {
			r.push(`<span class="red">从根本上崩坏了。</span> ${His}的整个自我与性观念都系于${him}体内孕育的生命，而现在它消失了。`);
			applyMindbroken(slave);
		} else if (slave.devotion < -50) {
			r.push(`<span class="devotion dec">充满暴力且无法抑制的仇恨。</span> 尽管${he}知道${his}的婴儿注定要被送到奴隶孤儿院，但似乎${he}曾照顾过它，并将你视为它的杀手。${He}对${his}身体上<span class="trust dec">你所拥有的力量</span>感到恐惧。`);
			slave.trust -= 10;
			slave.devotion -= 25;
		} else if (slave.devotion < -20) {
			r.push(`<span class="devotion dec">被绝望且无法平息的哭泣所折磨。</span> 尽管${he}知道${his}的婴儿注定要被送到奴隶孤儿院，但似乎${he}曾照顾过它。${He}对${his}身体上<span class="trust dec">你所拥有的力量</span>感到恐惧。`);
			slave.trust -= 10;
			slave.devotion -= 10;
		} else if (slave.fetish === "pregnancy") {
			r.push(`<span class="devotion dec">充满深深的悲伤。</span> 对于一个有怀孕癖的人来说，怀孕以这种方式结束，所带来的痛苦远远超过分娩本身。${He}是<span class="trust dec">对重演感到恐惧的。</span>`);
			const fetishModifier = slave.fetishStrength / 2;
			slave.devotion -= 1 * fetishModifier;
			slave.trust -= 1 * fetishModifier;
		} else if (slave.devotion <= 20) {
			r.push(`<span class="devotion dec">被无声的哭泣和持续的悲伤所吞噬。</span> 尽管${he}知道${his}婴儿注定会被送到奴隶孤儿院，但似乎${he}还是关心着它。${He}是<span class="trust dec">对你的力量</span>在${his}身体上的支配感到恐惧的。`);
			slave.trust -= 10;
			slave.devotion -= 5;
		} else if (slave.devotion <= 50) {
			r.push(`呆滞地服从。${He}已经被彻底驯化为奴隶生活，以至于即使这样也不令人感到意外或产生影响。${He}是<span class="trust dec">对你的力量</span>在${his}身体上的支配感到恐惧的。`);
			slave.trust -= 10;
		} else {
			r.push(`<span class="devotion inc">对这一严峻的发展感到满意，</span>，因为${he}如此关注你的意愿。${He}也期待${he}现在能更好地做爱。`);
			slave.devotion += 4;
		}
	}

	if (slave.abortionTat > -1) {
		slave.abortionTat++;
		r.push(`孩子身上的临时纹身已被替换成了 ${his} ${ordinalSuffix(slave.abortionTat)} 划掉的婴儿图案。`);
		cashX(forceNeg(V.modCost), "slaveMod", slave);
	}

	slave.preg = 0;
	if (rulesDemandContraceptives(slave, V.defaultRules)) {
		slave.contraceptives = 1;
	}

	TerminatePregnancy(slave);
	if (V.scenarios.contraceptivesBan) {
		cashX(forceNeg(50000), "abortions");
	}
	actX(slave, "abortions");
	App.Events.addParagraph(node, r);
	return node;
};
