globalThis.VCheck = (function() {
	"use strict";
	let he;
	let him;
	let his;
	let He;
	let His;

	return {
		Anal: AnalVCheck,
		Vaginal: VaginalVCheck,
		Both: BothVCheck,
		Simple: SimpleVCheck,
		Partner: PartnerVCheck
	};

	function setScopedPronouns(slave) {
		({
			he, him, his, He, His
		} = getPronouns(slave));
	}

	/** call as VCheck.Anal()
	 * @param {FC.SlaveState} slave
	 * @param {number} [times=1] is how many times to increment the anal counts.
	 * @returns {string}
	 */
	function AnalVCheck(slave, times = 1) {
		let r = '';
		setScopedPronouns(slave);

		if (canDoAnal(slave)) {
			if (slave.anus === 0) {
				r += `<span class="lime">这破开了 ${slave.slaveName} 的处女肛门。</span> `;
				if (slave.devotion > 50 || slave.career === "a slave since birth") {
					r += `因为这是${his}的第一次，你轻轻地将自己探入${his}的肛门，并逐渐加大抽送的力度。不久，${he}便大声呻吟起来，而你继续在${his}的肛门里卖力抽送。`;
					if (slave.tankBaby === 2) {
						r += `${He} thinks of losing ${his} anal virginity to ${his} ${getWrittenTitle(slave)} a <span class="hotpink">necessity.</span> ${He} expects ${his} 屁眼现在会受到更多关注了。`;
					} else {
						r += `${He}认为将${his}的肛门处女膜献给你是一种与${his}心爱的${getWrittenTitle(slave)}的<span class="hotpink">连接</span>。`;
						if ((slave.fetishKnown && slave.fetish === "buttslut") || (slave.energy > 95) || (slave.attrXX >= 85 && V.PC.dick === 0)) {
							r += `${He} 急于再次被你肛交。`;
						} else {
							r += `${He} 期待再次被你插入 ${his} 的肛门。`;
						}
					}
					slave.devotion += 4;
				} else if (slave.devotion > 20) {
					r += `由于这是${his}第一次，你轻柔地进入${his}的后穴，并逐渐加大抽送的力度。随着你不断在${his}的后穴中进出，${His}的呻吟声越来越大。${He}将肛交的痛苦与屈辱视为${his}性奴役的一部分而接受，不过${he}希望${his}下一次能少些疼痛。`;
				} else if (slave.devotion >= -20) {
					r += `你强行将自己的阴茎插入${his}的肛门。${He}一边厌恶地哭泣，一边继续承受你对${his}肛门的插入。${He} <span class="gold">害怕</span> ${his}接下来的肛交，回忆起失去${his}肛门处童贞时的痛苦。${He}害怕再次被你侵犯${his}的肛门。`;
					slave.trust -= 5;
				} else {
					r += `你强行将自己的阴茎插入${his}的肛门。${He}一边厌恶地哭泣，一边继续承受你对${his}肛门的插入。${He} <span class="mediumorchid">憎恨</span>，并<span class="gold">害怕</span>你侵犯${his}的处女肛门。${He}害怕再次被你侵犯${his}的肛门。`;
					slave.trust -= 5;
					slave.devotion -= 5;
				}
				slave.anus = 1;
			}
			if (canPenetrate(V.PC)) {
				tryKnockMeUp(slave, 10, 1, V.PC);
			}
			seX(slave, "anal", V.PC, "penetrative", times);
		}
		return r;
	}

	/** call as VCheck.Vaginal()
	 * @param {FC.SlaveState} slave
	 * @param {number} [times=1] is how many times to increment the vaginal counts.
	 * @returns {string}
	 */
	function VaginalVCheck(slave, times = 1) {
		let r = '';
		setScopedPronouns(slave);

		if (canDoVaginal(slave)) {
			if (slave.vagina === 0) {
				r += `<span class="lime">这打破了${slave.slaveName}的处女阴部的处女膜。</span> `;
				if (slave.devotion > 50 || slave.career === "a slave since birth") {
					r += `你缓缓地将自己的阴茎插入${his}的阴道，因为这是${his}的第一次，然后逐渐加快你的插入动作，而${he}则慢慢学会随着你一起移动${his}的臀部。${He}大声地呻吟。`;
					if (slave.tankBaby === 2) {
						r += `${He}认为失去${his}的童贞给${his} ${getWrittenTitle(slave)}是一件<span class="hotpink">必要之事才能感到快乐。</span> ${He}期望${his}的阴蒂在未来会得到更多的关注。`;
					} else {
						r += `<span class="hotpink">${He} 很享受把 ${his} 的处女之身献给你，</span> 并且 `;
						if ((slave.fetishKnown && slave.fetish === "pregnancy") || (slave.energy > 95) || (canPenetrate(V.PC) && ((slave.attrXY >= 85 && V.PC.dick > 0) || (slave.attrXX >= 85 && V.PC.clit >= 3)))) {
							r += `迫不及待想再次让你 fuck ${his} 的阴道。`;
						} else {
							r += `期待再次让你fuck ${his}的pussy。`;
						}
					}
					slave.devotion += 4;
				} else if (slave.devotion > 20) {
					r += `你缓缓进入${his}的阴蒂，因为这是${his}的第一次，然后逐渐加快你的冲刺，同时${he}慢慢学会随着你移动${his}的臀部。${He}接受将${his}的童贞交给${his}的主人，并且${he}期待再次被你 fucking ${his}的阴蒂。`;
				} else if (slave.devotion >= -20) {
					r += `你强行进入${his}的阴蒂。${He}一边哭泣一边厌恶地尖叫，而你继续向${his}的阴道插入。${He} <span class="mediumorchid">hates</span>以这种方式失去${his}的童贞，<span class="gold">fears</span>下一次你征服${him}时的情形。${He}害怕再次被你侵犯。`;
					slave.trust -= 5;
					slave.devotion -= 5;
				} else {
					r += `你强迫自己进入${his}的阴道。${He}一边厌恶地哭泣，一边让你继续玩弄${his}的肛门。${He}试图挣扎，但你只是一味地用力插入。${He} <span class="mediumorchid">憎恨</span>，并<span class="gold">害怕</span>你夺走了${his}的${his}处女膜。${He}害怕再次被你强奸。`;
					slave.trust -= 10;
					slave.devotion -= 15;
				}
				slave.vagina = 1;
			}
			if (canPenetrate(V.PC)) {
				tryKnockMeUp(slave, 10, 0, V.PC);
			}
			seX(slave, "vaginal", V.PC, "penetrative", times);
		}
		return r;
	}

	/** call as VCheck.Both()
	 * @param {FC.SlaveState} slave
	 * @param {number} [analTimes=1] how many times to increment the anal counts, if there is no vagina available.
	 * @param {number} [bothTimes=1] how many times to increment both holes counts (usually it is half of analTimes).
	 * @returns {string}
	 */
	function BothVCheck(slave, analTimes = 1, bothTimes = 1) {
		let r = '';
		setScopedPronouns(slave);

		if (canDoVaginal(slave)) {
			if (slave.vagina === 0) {
				if (canDoAnal(slave) && slave.anus === 0) {
					r += `<span class="lime">这破开了 ${slave.slaveName} 的处女洞。</span> `;
					if (slave.devotion > 50 || slave.career === "a slave since birth") {
						r += `由于是${his}第一次，你先缓缓地进入${his}的阴道，然后逐渐深入到${his}的肛门，并在两个洞穴之间交替插入，同时发出${he}的呻吟。`;
						if (slave.tankBaby === 2) {
							r += `${He}认为你占有${his}的处女洞穴<span class="hotpink">会阻止${him}遭受痛苦。</span> ${He}期待你很快再次要求${his}洞穴作为贡品。`;
						} else {
							r += `<span class="hotpink">${He}如此忠诚${he}，第一次就享受被你同时在两个洞穴里强奸。</span> ${He}期待再次被你强奸${his}洞穴。`;
						}
						slave.devotion += 4;
					} else if (slave.devotion <= 20) {
						r += `你强行将自己插入${his}的阴道，然后又进入${his}的肛门。${He}一边哭泣一边因厌恶而抽泣，你在两个洞穴之间来回切换。${He} <span class="mediumorchid">hates</span>在一次<span class="gold">brutal</span>的事件中同时失去了${his}的处女膜和肛交处女膜。${He}害怕再次被你侵犯${his}的洞穴。`;
						slave.trust -= 5;
						slave.devotion -= 5;
					} else {
						r += `因为是${his}的第一次，你小心翼翼地进入${his}的阴道，然后逐渐进入${his}的肛门，并在两个洞之间来回切换，而${he}则发出呻吟声。${He}第一次接受被你同时侵犯两个洞。${He}期待再次被你侵犯${his}个洞。`;
					}
					slave.anus = 1;
				} else {
					r += `<span class="lime">这打破了${slave.slaveName}的处女阴部的处女膜。</span> `;
					if (slave.devotion > 50 || slave.career === "a slave since birth") {
						r += `因为是${his}的第一次，你小心翼翼地进入${his}的阴道，然后逐渐加快你的冲刺，而${he}则慢慢学会了随着你一起移动${his}的臀部。${He}大声呻吟。`;
						if (slave.tankBaby === 2) {
							r += `${He}认为失去${his}的童贞给${his} ${getWrittenTitle(slave)}是一件<span class="hotpink">必要之事才能感到快乐。</span> ${He}期望${his}的阴蒂在未来会得到更多的关注。`;
						} else {
							r += `<span class="hotpink">${He}很享受把${his}的贞操献给你。</span> ${He}期待着${his}的小穴再次被你干。`;
						}
						slave.devotion += 4;
					} else if (slave.devotion <= 20) {
						r += `你强迫自己进入${his}的阴道。${He}一边厌恶地哭泣，一边让你继续玩弄${his}的肛门。${He} <span class="mediumorchid">憎恨</span>，并<span class="gold">害怕</span>你夺走了${his}的处女膜。${He}害怕再次被你侵犯${his}的阴道。`;
						slave.trust -= 5;
						slave.devotion -= 5;
					} else {
						r += `由于是${his}第一次，你慢慢适应${his}的阴道，然后逐渐加大推入的力度，同时${he}轻声呻吟。${He}接受将${his}的处女膜献给${his}的主人，并且${he}期待再次被你 fucking ${his}的阴道。`;
					}
				}
				slave.vagina = 1;
			} else if (canDoAnal(slave) && slave.anus === 0) {
				r += `<span class="lime">这破开了 ${slave.slaveName} 的处女肛门。</span> `;
				if (slave.devotion > 50 || slave.career === "a slave since birth") {
					r += `由于是${his}第一次，你慢慢进入${his}的肛门，逐渐加快推入的节奏，而${he}则慢慢学会随着你的动作摆动${his}的臀部。${He}发出大声的呻吟。`;
					if (slave.tankBaby === 2) {
						r += `${He} thinks of losing ${his} anal virginity to ${his} ${getWrittenTitle(slave)} a <span class="hotpink">necessity.</span> ${He} expects ${his} 屁眼现在会受到更多关注了。`;
					} else {
						r += `${He}想到自己将${his}的处女膜献给你，作为与${his}心爱的${getWrittenTitle(slave)}之间的一种<span class="hotpink">连接</span>。${He}期待着再次被你插入${his}的肛门。`;
					}
					slave.devotion += 4;
				} else if (slave.devotion > 20) {
					r += `由于是${his}第一次，你慢慢将自己插入${his}的肛门，并逐渐增加推入的力度。${He}接受肛交带来的痛苦和羞辱，作为${his}性奴役的一部分，尽管${he}希望下一次${his}会不那么痛苦。`;
				} else if (slave.devotion >= -20) {
					r += `你强行将自己的阴茎插入${his}的肛门。${He}一边厌恶地哭泣，一边继续承受你对${his}肛门的插入。${He} <span class="gold">害怕</span> ${his}接下来的肛交，回忆起失去${his}肛门处童贞时的痛苦。${He}害怕再次被你侵犯${his}的肛门。`;
					slave.trust -= 5;
				} else {
					r += `你强行将自己的阴茎插入${his}的肛门。${He}一边厌恶地哭泣，一边继续承受你对${his}肛门的插入。${He} <span class="mediumorchid">憎恨</span>，并<span class="gold">害怕</span>你侵犯${his}的处女肛门。${He}害怕再次被你侵犯${his}的肛门。`;
					slave.trust -= 5;
					slave.devotion -= 5;
				}
				slave.anus = 1;
			}
			if (canDoAnal(slave)) {
				seX(slave, "vaginal", V.PC, "penetrative", bothTimes);
				seX(slave, "anal", V.PC, "penetrative", bothTimes);
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(slave, 10, 2, V.PC);
				}
			} else {
				seX(slave, "vaginal", V.PC, "penetrative", bothTimes);
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(slave, 10, 0, V.PC);
				}
			}
		} else if (canDoAnal(slave)) {
			if (slave.anus === 0) {
				r += `<span class="lime">这破开了 ${slave.slaveName} 的处女肛门。</span> `;
				if (slave.devotion > 50 || slave.career === "a slave since birth") {
					r += `由于是${his}第一次，你慢慢进入${his}的肛门，逐渐加快推入的节奏，而${he}则慢慢学会随着你的动作摆动${his}的臀部。${He}发出大声的呻吟。`;
					if (slave.tankBaby === 2) {
						r += `${He} thinks of losing ${his} anal virginity to ${his} ${getWrittenTitle(slave)} a <span class="hotpink">necessity.</span> ${He} expects ${his} 屁眼现在会受到更多关注了。`;
					} else {
						r += `${He}想到自己将${his}的处女膜献给你，作为与${his}心爱的${getWrittenTitle(slave)}之间的一种<span class="hotpink">连接</span>。${He}期待着再次被你插入${his}的肛门。`;
					}
					slave.devotion += 4;
				} else if (slave.devotion > 20) {
					r += `由于是${his}第一次，你慢慢将自己插入${his}的肛门，并逐渐增加推入的力度。${He}接受肛交带来的痛苦和羞辱，作为${his}性奴役的一部分，尽管${he}希望下一次${his}会不那么痛苦。`;
				} else if (slave.devotion >= -20) {
					r += `你强行将自己的阴茎插入${his}的肛门。${He}一边厌恶地哭泣，一边继续承受你对${his}肛门的插入。${He} <span class="gold">害怕</span> ${his}接下来的肛交，回忆起失去${his}肛门处童贞时的痛苦。${He}害怕再次被你侵犯${his}的肛门。`;
					slave.trust -= 5;
				} else {
					r += `你强行将自己的阴茎插入${his}的肛门。${He}一边厌恶地哭泣，一边继续承受你对${his}肛门的插入。${He} <span class="mediumorchid">憎恨</span>，并<span class="gold">害怕</span>你侵犯${his}的处女肛门。${He}害怕再次被你侵犯${his}的肛门。`;
					slave.trust -= 5;
					slave.devotion -= 5;
				}
				slave.anus = 1;
			}
			seX(slave, "anal", V.PC, "penetrative", analTimes);
			if (canPenetrate(V.PC)) {
				tryKnockMeUp(slave, 10, 1, V.PC);
			}
		}
		return r;
	}

	/** call as VCheck.Simple()
	 * @param {FC.SlaveState} slave
	 * @param {number} [times=1] how many times to increment either the Vaginal or the Anal counts, if there is no Vagina available.
	 * @returns {string}
	 */
	function SimpleVCheck(slave, times = 1) {
		if (canDoVaginal(slave)) {
			return VaginalVCheck(slave, times);
		} else if (canDoAnal(slave)) {
			return AnalVCheck(slave, times);
		}
		return "";
	}

	/** call as VCheck.Partner
	 * Checks for a valid Vagina/Accessory, though in most cases the calling code will do so anyway
	 * @param {FC.SlaveState} partner
	 * @param {number} [analTimes = 1] how many times to increment the Anal counts, if there is no Vagina available.
	 * @param {number} [bothTimes = 1] how many times to increment both holes counts (usually it is half of Anal).
	 */
	function PartnerVCheck(partner, analTimes = 1, bothTimes = 1) {
		let r = '';
		setScopedPronouns(partner);

		if (canDoVaginal(partner)) {
			if (partner.vagina === 0) {
				if (canDoAnal(partner) && partner.anus === 0) {
					r += `由于是${partner.slaveName}的第一次，你放慢节奏，温柔地进入${his}的阴道，然后逐渐深入${his}的肛门，交替使用${his}的孔洞。<span class="lime">这会打破${partner.slaveName}的处女膜。</span>`;
					partner.vagina = 1;
					partner.anus = 1;
				} else {
					r += `由于是${partner.slaveName}的第一次，你放慢节奏，温柔地进入${his}的阴道，然后逐渐增加推入的力度。<span class="lime">这会打破${partner.slaveName}的处女膜。</span>`;
					partner.vagina = 1;
				}
			} else if (canDoAnal(partner) && partner.anus === 0) {
				r += `由于是${partner.slaveName}的第一次，你放慢节奏，温柔地进入${his}的肛门，然后逐渐增加推入${his}臀部的力度。<span class="lime">这会打破${partner.slaveName}的处女膜。</span>`;
				partner.anus = 1;
			}

			if (canDoAnal(partner)) {
				actX(partner, "vaginal", bothTimes);
				actX(partner, "anal", bothTimes);
				if (canPenetrate(V.PC) && tryKnockMeUp(partner, 10, 2, V.PC)) {
					r += `<span class="pregnant">${He}已经怀孕了。</span>`;
				}
			} else {
				actX(partner, "vaginal", bothTimes);
				if (canPenetrate(V.PC) && tryKnockMeUp(partner, 10, 0, V.PC)) {
					r += `<span class="pregnant">${He}已经怀孕了。</span>`;
				}
			}
		} else if (canDoAnal(partner)) {
			if (partner.anus === 0) {
				r += `由于是${partner.slaveName}的第一次，你放慢节奏，温柔地进入${his}的肛门，然后逐渐增加推入${his}臀部的力度。<span class="lime">这会打破${partner.slaveName}的处女膜。</span>`;
				partner.anus = 1;
			}
			actX(partner, "anal", analTimes);
			if (canPenetrate(V.PC) && tryKnockMeUp(partner, 10, 1, V.PC)) {
				r += `<span class="pregnant">${He}已经怀孕了。</span>`;
			}
		}
		return r;
	}
})();

globalThis.SimpleSexAct = (function() {
	"use strict";

	return {
		Player: SimpleSexActPlayer,
		Slave: SimpleSlaveFucking,
		Slaves: SimpleSlaveSlaveFucking,
		Service: SimpleSlaveSlaveService,
	};

	/**
	 * fuckCount is how many times to increment either the Vaginal, Anal, or Oral counts, depending on availability of slave.
	 * If count is left undefined it will assume it to be 1.
	 * Intended to be a simple "我想fuck x，而不需要为它编写一堆逻辑代码".
	 * @param {FC.SlaveState} slave
	 * @param {number} [fuckCount=1]
	 * @returns {string}
	 */
	function SimpleSexActPlayer(slave, fuckCount = 1) {
		let fuckTarget = 0;
		let playerSex;
		let r = "";
		const sPenetrates = canPenetrate(slave);
		const pPenetrates = canPenetrate(V.PC);
		/** @type {Array<FC.SlaveActs>} */
		const sexArray = ["penetrative"];
		if (pPenetrates) {
			sexArray.push("penetrative", "penetrative");
		}
		if (V.PC.vagina > -1 && getPCPreferredHole() === "vagina") {
			sexArray.push("vaginal");
		} else if (V.PC.dick === 0 || getPCPreferredHole() === "anus") {
			sexArray.push("anal");
		}


		for (let i = 0; i < fuckCount; i++) {
			playerSex = sexArray.random();
			fuckTarget = random(1, 100);
			if (V.policies.sexualOpenness === 1 || slave.toyHole === "dick") {
				if (slave.nipples === "fuckable" && pPenetrates && fuckTarget > 90) {
					seX(slave, "mammary", V.PC, "penetrative");
				} else if (sPenetrates && fuckTarget > 66 && (
					(V.PC.vagina > 0 && getPCPreferredHole() === "vagina") ||
					(V.PC.anus > 0 && getPCPreferredHole() === "anus")
				)) { // preferred hole
					if (getPCPreferredHole() === "vagina") {
						seX(V.PC, "vaginal", slave, "penetrative");
						tryKnockMeUp(V.PC, 10, 0, slave);
					} else {
						seX(V.PC, "anal", slave, "penetrative");
						tryKnockMeUp(V.PC, 10, 1, slave);
					}
				} else if (canDoVaginal(slave) && (slave.vagina > 0 || (slave.vagina >= 0 && playerSex === "vaginal")) && fuckTarget > 33) {
					seX(slave, "vaginal", V.PC, playerSex);
					if (playerSex === "penetrative" || playerSex === "vaginal") {
						tryKnockMeUp(slave, 10, 0, V.PC);
					}
					if (playerSex === "vaginal") {
						tryKnockMeUp(V.PC, 10, 0, slave);
					}
				} else if (canDoAnal(slave) && slave.anus > 0 && fuckTarget > 15) {
					seX(slave, "anal", V.PC, "penetrative");
					if (canPenetrate(V.PC)) {
						tryKnockMeUp(slave, 10, 1, V.PC);
					}
				} else if (sPenetrates && fuckTarget > 5 && (
					(V.PC.vagina > 0 && getPCPreferredHole() !== "vagina") ||
					(V.PC.anus > 0 && getPCPreferredHole() !== "anus")
				)) { // alternate hole
					if (getPCPreferredHole() !== "vagina") {
						seX(V.PC, "vaginal", slave, "penetrative");
						tryKnockMeUp(V.PC, 10, 0, slave);
					} else {
						seX(V.PC, "anal", slave, "penetrative");
						tryKnockMeUp(V.PC, 10, 1, slave);
					}
				} else {
					seX(slave, "oral", V.PC, playerSex);
				}
			} else {
				if (slave.nipples === "fuckable" && pPenetrates && fuckTarget > 80) {
					seX(slave, "mammary", V.PC, "penetrative");
				} else if (canDoVaginal(slave) && (slave.vagina > 0 || (slave.vagina >= 0 && playerSex === "vaginal")) && fuckTarget > 33) {
					seX(slave, "vaginal", V.PC, playerSex);
					if (playerSex === "penetrative") {
						tryKnockMeUp(slave, 10, 0, V.PC);
					} else if (playerSex === "vaginal") {
						tryKnockMeUp(slave, 10, 0, V.PC);
						tryKnockMeUp(V.PC, 10, 0, slave);
					}
				} else if (canDoAnal(slave) && slave.anus > 0 && fuckTarget > 10) {
					seX(slave, "anal", V.PC, "penetrative");
					if (canPenetrate(V.PC)) {
						tryKnockMeUp(slave, 10, 1, V.PC);
					}
				} else {
					seX(slave, "oral", V.PC, playerSex);
				}
			}
		}
		return r;
	}

	/**
	 * count is how many times to increment either the Vaginal, Anal, or Oral counts, depending on availability of slave.
	 * If count is left undefined it will assume it to be 1.
	 * Intended to be a simple "x 被 fuck 了 y 次，我不想再继续编码了".
	 * Pregnancy chance is handled in saLongTermEffects.tw.
	 * @param {FC.SlaveState} slave
	 * @param {number} fuckCount
	 */
	function SimpleSlaveFucking(slave, fuckCount = 1) {
		let fuckTarget = 0;

		for (let i = 0; i < fuckCount; i++) {
			fuckTarget = random(1, 100);
			if (slave.nipples === "fuckable" && fuckTarget > 80) {
				actX(slave, "mammary");
			} else if (canDoVaginal(slave) && slave.vagina > 0 && fuckTarget > 33) {
				actX(slave, "vaginal");
			} else if (canDoAnal(slave) && slave.anus > 0 && fuckTarget > 10) {
				actX(slave, "anal");
			} else {
				actX(slave, "oral");
			}
		}
	}

	/**
	 * count is how many times to increment either the Vaginal, Anal, or Oral counts, depending on availability of slave.
	 * If count is left undefined it will assume it to be 1.
	 * Intended to be a simple "x 被 z 性交了 y 次，我不想继续编码这个了".
	 * @param {FC.SlaveState} subSlave
	 * @param {FC.SlaveState} domSlave
	 * @param {number} fuckCount
	 * @param {boolean} [cumInside]
	 * @returns {string}
	 */
	function SimpleSlaveSlaveFucking(subSlave, domSlave, fuckCount = 1, cumInside = true) {
		let fuckTarget = 0;
		let r = "";

		for (let j = 0; j < fuckCount; j++) {
			// there is a reason randomization happens inside cycle - to spread fuck around, otherwise cycle isn't even needed
			/** @type {FC.SlaveActs} */
			let sex;
			/** @type {FC.SlaveActs} */
			let sex2 = "penetrative";
			fuckTarget = random(1, 100);
			if (subSlave.nipples === "fuckable" && canPenetrate(domSlave) && fuckTarget > 80) {
				sex = "mammary";
			} else if (canDoVaginal(subSlave) && canDoVaginal(domSlave) && subSlave.dick === 0 && domSlave.dick === 0 && fuckTarget > 80) {
				sex = "vaginal";
				sex2 = "vaginal";
				tryKnockMeUp(subSlave, 3, 0, domSlave);
				tryKnockMeUp(domSlave, 3, 0, subSlave);
			} else if (canDoVaginal(subSlave) && subSlave.vagina > 0 && canPenetrate(domSlave) && fuckTarget > 33) {
				sex = "vaginal";
				if (cumInside) {
					tryKnockMeUp(subSlave, 3, 0, domSlave);
				}
			} else if (canDoAnal(subSlave) && subSlave.anus > 0 && canPenetrate(domSlave) && fuckTarget > 10) {
				sex = "anal";
				if (cumInside) {
					tryKnockMeUp(subSlave, 3, 1, domSlave);
				}
			} else {
				sex = "oral";
			}
			seX(subSlave, sex, domSlave, sex2);
		}
		return r;
	}

	/**
	 * Gives service from 1 slave to another. Useful when have a slave give sexual relief to another that doesn't involve sex (use {@link SimpleSlaveSlaveFucking} for that instead).
	 * Giver prioritizes the receivers preferences.
	 * @param {FC.SlaveState} giverSlave
	 * @param {FC.SlaveState} receiverSlave
	 * @param {number} count
	 */
	function SimpleSlaveSlaveService(giverSlave, receiverSlave, count = 1) {
		const results = {
			giver: {
				oral: 0, mammary: 0, blowjob: 0,
			},
			receiver: {
				oral: 0,
				anal: 0,
				vaginal: 0,
				mammary: 0,
				penetrative: 0,
			}
		};
		const acts = [{act: 'oral', weight: 5 + giverSlave.skill.oral / 30}];
		const receiverPenetrates = canPenetrateAny(receiverSlave);
		const receiverCanDoVaginal = canDoVaginal(receiverSlave);
		const receiverCanDoAnal = canDoAnal(receiverSlave);
		if ((receiverPenetrates || receiverSlave.dick > 0) && giverSlave.boobs > 500) {
			let weight = 1;
			if (receiverSlave.fetish === Fetish.BOOBS) {
				weight += 1;
			}
			if (giverSlave.boobs > 2000) {
				weight += 1;
			}
			if (giverSlave.nipples === 'fuckable' && receiverPenetrates) {
				weight += 1;
			}
			acts.push({act: 'mammary', weight});
		}
		const targetWeights = {
			oral: 1, penetrative: 0, vaginal: 0, anal: 0, mammary: 1
		};
		if (receiverPenetrates) {
			targetWeights.penetrative = 10;
		} else if (receiverSlave.dick > 0) { // limp/too big dick
			targetWeights.penetrative = 5;
		}
		if (receiverCanDoVaginal) {
			targetWeights.vaginal = 5 + giverSlave.clit;
		}
		if (receiverCanDoAnal) {
			targetWeights.anal =  receiverSlave.fetish === Fetish.BUTTSLUT ? 10 : 5;
		}
		if (receiverSlave.boobs > 500 && receiverSlave.fetish === Fetish.BOOBS) {
			targetWeights.mammary = 10;
		}
		/** @type {{target: FC.SlaveActs, weight: number}[]} */
		const oralTargets = [
			{target: 'oral', weight: targetWeights.oral},
			{target: 'penetrative', weight: targetWeights.penetrative},
			{target: 'mammary', weight: targetWeights.mammary},
			{target: 'vaginal', weight: targetWeights.vaginal},
			{target: 'anal', weight: targetWeights.anal}
		];
		for (let c = 0; c < count; c++) {
			const act = weightedRandom(acts).act;
			results.giver[act]++;
			/** @type {FC.SlaveActs} */
			let target = 'oral';
			switch (act) {
				case 'mammary':
					target = 'penetrative';
					seX(giverSlave, 'mammary', receiverSlave, 'penetrative');
					break;
				case 'oral':
					target = weightedRandom(oralTargets).target;
					if (target === 'penetrative') {
						results.giver.blowjob++;
					}
					seX(giverSlave, 'oral', receiverSlave, target);
			}
			results.receiver[target]++;
		}

		return results;
	}
})();

/**
 * Increments a slave's personal counter and the global counter for a particular action.
 * @param {FC.HumanState} slave
 * @param {FC.SlaveActs} act oral, anal, etc
 * @param {number} count
 */
globalThis.actX = function(slave, act, count = 1) {
	switch (act) {
		case "PCChildrenFathered":
			break;
		case "PCKnockedUp":
			break;
		case "anal":
			V.analTotal += count;
			break;
		case "births":
			V.birthsTotal += count;
			break;
		case "birthsTotal":
			break;
		case "cum":
			V.cumTotal += count;
			break;
		case "laborCount":
			break;
		case "mammary":
			V.mammaryTotal += count;
			break;
		case "milk":
			V.milkTotal += count;
			break;
		case "oral":
			V.oralTotal += count;
			break;
		case "penetrative":
			V.penetrativeTotal += count;
			break;
		case "pitKills":
			V.pitKillsTotal += count;
			break;
		case "miscarriages":
			V.miscarriagesTotal += count;
			break;
		case "publicUse":
			break;
		case "slavesFathered":
			break;
		case "slavesKnockedUp":
			break;
		case "vaginal":
			V.vaginalTotal += count;
			break;
		case "abortions":
			V.abortionsTotal += count;
			break;
		case "bestiality":
			V.bestialityTotal += count;
			break;
		default:
			// Act was likely entered incorrectly.
			return;
	}
	if (act === "birth") { // Annoyingly at the moment, V.birthsTotal means all the births in your arc. Within the slave counter though, .births is all births in your arc and .birthsTotal includes births outside your arch.
		slave.counter.birthsTotal += count;
	}
	slave.counter[act] += count;
};

/**
 * Sex is between two. This is a handy wrapper for actX that emphasizes that.
 * @param {FC.HumanState} slave1 slave or PC
 * @param {FC.SlaveActs} act1 oral, anal, etc
 * @param {FC.HumanState | "animal" | "public" | "slaves" | "assistant"} slave2 slave, PC, "public", or "animal"
 * @param {FC.SlaveActs} [act2="penetrative"] oral, anal, etc
 * @param {number} [count=1]
 */
globalThis.seX = function(slave1, act1, slave2, act2 = "penetrative", count = 1) {
	// Slave 1 does their normal thing
	actX(slave1, act1, count);

	// Slave 2 does their normal thing. If "Slave 2" is the public and "Slave 1" is not the PC, then increment the public counter for slave 1 instead.
	if (slave2 === "public" && slave1.ID !== SID.PC) {
		actX(slave1, "publicUse", count);
		addPartner(slave1, -2);
		recordWeeklyActs(slave1, "public", act1, count);
		recordWeeklyActs(slave1, "public", "publicUse", count);
	} else if (slave2 === "animal") {
		actX(slave1, "bestiality", count);
		addPartner(slave1, -8);
		recordWeeklyActs(slave1, "animal", act1, count);
	} else if (typeof slave2 === 'string') {
		// someday we may track "slaves" and "assistant"
		recordWeeklyActs(slave1, slave2, act1, count);
	} else {
		actX(slave2, act2, count);
		addPartner(slave1, slave2);
		recordWeeklyActs(slave1, slave2.ID, act1, count);
		recordWeeklyActs(slave2, slave1.ID, act2, count);
	}

	/**
	 * @param {FC.HumanState} slave
	 * @param {FC.HumanState|FC.AnimalState|number} partner The slave's partner, or the ID of the slave's partner.
	 *
	 * | ***ID*** | **Type**              |
	 * |---------:|:----------------------|
	 * | *-1*     | PC                    |
	 * | *-2*     | Citizen               |
	 * | *-3*     | PC's former master    |
	 * | *-4*     | Fellow arcology owner |
	 * | *-6*     | Societal Elite        |
	 * | *-8*     | Animal                |
	 * | *-9*     | Futanari Sister       |
	 * | *-10*    | Rapist                |
	 */
	function addPartner(slave, partner) {
	/** @returns {FC.HumanState} */
		function getPartnerState() {
			if (typeof partner === "number") {
				if (partner === SID.PC) {
					return V.PC;
				} else if (partner > 0) {
					return getSlave(partner);
				}
			} else if ("partners" in partner) {
				return partner;
			}
			return null;
		}

		if (typeof partner === "number") {
			slave.partners.add(partner);
		} else if ("ID" in partner) {
			slave.partners.add(partner.ID);
		} else {
			throw new TypeError(`Partner 必须是对象或 ID，而不是“${partner}”`);
		}

		const partnerState = getPartnerState();
		if (partnerState) {
			partnerState.partners.add(slave.ID);
		}
	}

	/**
	 * @param {FC.HumanState} slave
	 * @param {FC.HumanID | "animal" | "public" | "slaves" | "assistant"} partner
	 * @param {string} act
	 * @param {number} count
	 */
	function recordWeeklyActs(slave, partner, act, count) {
		if (slave.weeklyCounter && V.debugMode === 1) {
			if (!slave.weeklyCounter[partner]) {
				slave.weeklyCounter[partner] = {};
			}
			if (!slave.weeklyCounter[partner][act]) {
				slave.weeklyCounter[partner][act] = count;
			} else {
				slave.weeklyCounter[partner][act] += count;
			}
		}
	}
};

