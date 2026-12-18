/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fBellyFuck = function(slave) {
	const frag = new DocumentFragment();

	const {
		He,
		he, his, him, himself
	} = getPronouns(slave);

	seX(slave, canDoVaginal(slave) ? "vaginal" : "anal", V.PC);

	const text = new SpacedTextAccumulator(frag);

	text.push(
		intro(),
		setup(),
		consummation(),
	);

	text.toParagraph();

	return frag;

	function intro() {
		const text = [];

		text.push(`你将${him}带来，以便你去操${his}那怀孕过度的身体。`);

		if (tooBigBelly(slave)) {
			text.push(`${He}被${his}按在地上`);

			if (slave.bellyPreg >= 1000000) {
				text.push(`不可思议地膨胀的孕肚，`);
			} else if (slave.bellyPreg >= 750000) {
				text.push(`大幅肿胀的孕肚，`);
			} else if (slave.bellyPreg >= 600000) {
				text.push(`titanic baby belly,`);
			} else {
				text.push(`massive belly,`);
			}

			text.push(`并因此不会是个特别能干的情人，但享受${his}无法动弹正是其中一半的乐趣。`);
		} else if (!hasAnyLegs(slave)) {
			text.push(`${He}没有可以站立的肢体，所以${he}只能搁在${his}上面。`);

			if (slave.bellyPreg >= 1000000) {
				text.push(`不可思议地膨胀的孕肚。`);
			} else if (slave.bellyPreg >= 750000) {
				text.push(`大幅肿胀的孕肚。`);
			} else if (slave.bellyPreg >= 600000) {
				text.push(`titanic baby belly.`);
			} else {
				text.push(`massive belly.`);
			}

			text.push(`${He}不会是个特别能干的情人，但享受${his}的无法动弹正是乐趣的一半。`);
		} else if (!canStand(slave)) {
			text.push(`${He}撑不住${himself}，所以${he}只能靠在${his}身上`);

			if (slave.bellyPreg >= 1000000) {
				text.push(`不可思议地膨胀的孕肚。`);
			} else if (slave.bellyPreg >= 750000) {
				text.push(`大幅肿胀的孕肚。`);
			} else if (slave.bellyPreg >= 600000) {
				text.push(`titanic baby belly.`);
			} else {
				text.push(`massive belly.`);
			}

			text.push(`${He}不会是个特别能干的情人，但享受${his}的无法动弹正是乐趣的一半。`);
		} else {
			text.push(`${He} 尽管有 ${his}，仍能站立`);
			if (slave.bellyPreg >= 1000000) {
				text.push(`不可思议地膨胀的孕肚，`);
			} else if (slave.bellyPreg >= 750000) {
				text.push(`大幅肿胀的孕肚，`);
			} else if (slave.bellyPreg >= 600000) {
				text.push(`titanic baby belly,`);
			} else {
				text.push(`massive belly,`);
			}

			text.push(`尽管${he}仍然受到太多限制，算不上特别能干的情人，但享受这种障碍正是乐趣的一半。`);
		}

		text.push(`一旦${he}在你的办公室中央就位，你就绕着${him}走了一圈，特别注意`);

		if (slave.bellyTat === "a heart") {
			text.push(`用手抚过 ${his} 极度撑大的肚子正面那枚已被抹除的心形纹身。`);
		} else if (slave.bellyTat === "a star") {
			text.push(`用手抚过 ${his} 极度撑大的肚子正面那枚已被抹除的星形纹身。`);
		} else if (slave.bellyTat === "a butterfly") {
			text.push(`用手抚过${his}被撑得巨大的肚子前方那只已被撑得模糊不清的蝴蝶纹身。`);
		} else {
			text.push(`用手抚过${his}肚脐原先所在的那片被抹平、拉伸开的略深色皮肤。`);
		}

		return text.join(' ');
	}

	function setup() {
		const text = [];

		if (slave.devotion > 95) {
			text.push(`${He} 因你的抚摸而发出呼噜声，身子前倾靠在${his}的腹部上，并且`);

			if (!hasAnyLegs(slave)) {
				text.push(`wiggles`);
			} else {
				text.push(`把${his}的脚趾抬离地面，同时${he}`);
				if (hasBothLegs(slave)) {
					text.push(`spreads ${his} legs`);
				} else {
					text.push(`moves ${his} leg`);
				}
			}

			text.push(`为你做准备。`);
		} else if (slave.trust < -20 && slave.devotion > -10) {
			text.push(`${He} 在你的触碰下呻吟。`);
		} else {
			text.push(`${He} 因你的触碰而畏缩。`);
		}

		text.push(`当你到达${his}身后时，你掌掴${his}`);

		if (slave.butt > 11) {
			text.push(`insanely enormous ass,`);
		} else if (slave.butt > 5) {
			text.push(`huge ass,`);
		} else if (Math.floor(slave.buttImplant/slave.butt) > .60) {
			text.push(`晃动的、注满生理盐水的臀部，`);
		} else if (slave.butt > 2) {
			text.push(`thick ass,`);
		} else {
			text.push(`pert ass,`);
		}

		text.push(`然后分开${his}的臀瓣，以便更容易接近${his}`);

		if (canDoVaginal(slave)) {
			text.push(
				`cunt.`,
				VCheck.Vaginal(slave, 1),
			);
		} else {
			text.push(
				`混蛋。`,
				VCheck.Anal(slave, 1),
			);
		}

		return text.join(' ');
	}

	function consummation() {
		const text = [];

		text.push(`向上起伏，你将${him}完全推到${his}的肚子上，然后靠近${him}，以一种独特的轮车姿势fuck着${him}`);

		if (V.PC.dick === 0) {
			text.push(`with your strap-on`);
		}

		text.push(`并让${his}塞得紧紧的肚子晃动起来。当你把${him}推过高潮边缘时，${He}在痛楚与快感交织中呻吟；等你在${him}身上完事，并允许${him}回到${his}的职责时，显然`);

		if (slave.belly > slave.pregAdaptation * 2000) {
			text.push(`你最近的放纵行为<span class="health dec">已对${his}的身体造成永久伤害。</span>`);
			healthDamage(slave, 10);
		} else {
			text.push(`你把${him}弄得筋疲力尽。`);
		}

		return text.join(' ');
	}
};
