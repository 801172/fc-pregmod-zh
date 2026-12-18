App.Interact.fSlaveImpregChoosePartner = class extends App.Interact.BaseChoosePartnerRenderer {
	constructor(slave) {
		super(slave);
		this.intro = `${slave.slaveName} 有生育能力；现在你必须选择一名睾丸强健的奴隶。`;
		this.noneEligible = `你没有能让他人受孕的奴隶。`;
		this.execute = (slave1, slave2) => {
			// Prevents repeated attempts
			if (!V.temp.slaveIdsImpregnanted) {
				V.temp.slaveIdsImpregnanted = new Set();
			}
			V.temp.slaveIdsImpregnanted.add(slave.ID);
			return App.Interact.fSlaveImpreg(slave1, slave2);
		};
	}

	eligible(candidate) {
		return (canImpreg(this.slave, candidate, !fertKnown(this.slave)) && canPenetrate(candidate)) || canFemImpreg(this.slave, candidate, !fertKnown(this.slave));
	}

	renderDetail(candidate, container) {
		const kinship = ibc.kinship(candidate, this.slave);
		if (V.inbreeding && kinship > 0) {
			let adj = "";
			if (kinship >= 0.5) {
				adj = `Extreme`;
			} else if (kinship >= 0.25) {
				adj = `Major`;
			} else if (kinship >= 0.125) {
				adj = `Some`;
			} else if (kinship >= 0.0625) {
				adj = `Minor`;
			} else {
				adj = `Slight`;
			}
			App.UI.DOM.appendNewElement("span", container, `（${adj} 近亲繁殖，${kinship} 的 CoI）`);
		}
	}
};

/**
 * @param {FC.SlaveState} slave
 * @param {FC.SlaveState} impregnatrix
 * @returns {ContainerT}
 */
App.Interact.fSlaveImpreg = function(slave, impregnatrix) {
	const r = new SpacedTextAccumulator();
	V.nextLink = "Slave Interact";
	V.nextButton = "Back";

	const {
		He,
		he, his, him, himself, girl
	} = getPronouns(slave);

	const {
		He2, His2,
		he2, his2, him2, himself2, hers2
	} = getPronouns(impregnatrix).appendSuffix("2");

	const {
		himP
	} = getPronouns(V.PC).appendSuffix("P");

	const donatrix = (impregnatrix.pronoun === App.Data.Pronouns.Kind.female || V.diversePronouns === 0) ? `donatrix` : `donor`;

	r.push(`第一步是准备 ${donatrix}。`);
	const belly = bellyAdjective(slave);
	const superfetation = (slave.geneticQuirks.superfetation === 2 && slave.pregKnown === 1) ? 1 : 0;
	const penCountBonus = random(6, 20);
	seX(slave, slave.mpreg ? "anal" : "vaginal", impregnatrix, "penetrative", penCountBonus + 1);

	const assPussy = (slave.mpreg === 1) ? `ass` : `pussy`;
	const assCunt = (slave.mpreg === 1) ? `ass` : `cunt`;
	const prostate = (impregnatrix.prostate !== 0) ? `prostate` : `internals`;

	const hasPenis = impregnatrix.dick > 0;

	if (impregnatrix.fetish === "pregnancy" && impregnatrix.fetishKnown === 1 && impregnatrix.fetishStrength > 60 && impregnatrix.devotion >= -20) {
		r.push(`这很容易，因为 ${impregnatrix.slaveName} 有受孕癖。`);
		if (impregnatrix.pregKnown === 1) {
			r.push(`${He2}怀孕了，而在${he2}看来，每个人都应该怀孕。${He}很<span class="hotpink">乐意传播这份爱。</span>`);
		} else if (isFertile(impregnatrix)) {
			r.push(`${He2} 会很乐意怀孕 ${himself2}，但就 ${he2} 而言，把孩子放进别人身体里是 <span class="hotpink"> 最接近的事情。</span>`);
		} else {
			r.push(`${He2}一直深感不满，因为${him2}永远无法怀孕的前景令人沮丧，而这对${him2}来说是<span class="hotpink">次佳选择</span>。`);
		}
		impregnatrix.devotion += 4;
		if (!canAchieveErection(impregnatrix) && hasPenis) {
			r.push(`${His2}的阴茎尽管有让另一个奴隶怀孕的前景，却依然软垂着，但直接注射血管扩张剂迅速为这个特殊场合解决了问题。`);
		} else if (hasPenis) {
			r.push(`一想到能让又一个奴隶怀孕，${His2}的阳具立刻挺立起来。`);
		} else {
			r.push(`一个特殊的 strapon 被安装在${his2}的尿道上。该假阴茎包含一个微型泵，确保释放的精液能从人工阴茎的尖端排出。`);
		}
	} else if (impregnatrix.attrXX > 65 && impregnatrix.attrKnown === 1 && impregnatrix.devotion >= -20 && hasPenis) {
		r.push(`由于 ${impregnatrix.slaveName} 喜欢把 ${his2} 的阴茎插入女孩体内， ${he2} 很容易被说服。`);
		if (!canAchieveErection(impregnatrix)) {
			r.push(`${His2}的阴茎尽管有${assPussy}的可能仍保持疲软，但直接注射血管扩张剂很快为这个特殊场合解决了问题。`);
		} else {
			r.push(`${His2} 的成员一想到阴部就立刻挺起。`);
		}
	} else if (impregnatrix.devotion > 50) {
		r.push(`由于 ${impregnatrix.slaveName} 是献给你的，${he2} 会很乐意去 fuck 任何你告诉 ${him2} 去 fuck 的东西。`);
		if (!canAchieveErection(impregnatrix) && hasPenis) {
			r.push(`${He2}接受直接注射血管扩张剂，以抵消让${him2}保持疲软的激素，`);
		} else if (hasPenis) {
			r.push(`${He2} 迅速让 ${himself2} 硬起来，`);
		} else {
			r.push(`一个特殊的穿戴式假阳具被安装到${his2}的尿道口， `);
		}
		r.push(`${his2} 的神情中只有一丝困惑，流露出 ${he2} 意识到这个场合有多么特殊。`);
		if (!hasPenis) {
			r.push(`这个 dildo 包含一个微型泵，确保任何释放的种子都会从人工阴茎的尖端排出。`);
		}
	} else if (impregnatrix.devotion > 20 && hasPenis) {
		r.push(`由于${impregnatrix.slaveName}很听话，${he2}会按照你告诉${him2}去做的事情进行性交。`);
		if (!canAchieveErection(impregnatrix) && hasPenis) {
			r.push(`${He2}接受直接注射血管扩张剂，以抵消让${him2}保持疲软的激素，`);
		} else if (hasPenis) {
			r.push(`${He2} 匆忙让 ${himself2} 硬起来，`);
		} else {
			r.push(`一个特殊的穿戴式假阳具被安装到${his2}的尿道口，`);
		}
		r.push(`只有一丝迟疑，暴露出${his2}意识到这是个特殊场合。`);
		if (!hasPenis) {
			r.push(`这个 dildo 包含一个微型泵，确保任何释放的种子都会从人工阴茎的尖端排出。`);
		}
	} else if (impregnatrix.devotion >= -20 && hasPenis) {
		r.push(`由于${impregnatrix.slaveName}不抗拒你的意志，${he2}应该会相当顺从。`);
		if (!canAchieveErection(impregnatrix) && hasPenis) {
			r.push(`${He2}接受直接注射血管扩张剂，以抵消让${him2}保持疲软的激素，`);
		} else if (hasPenis) {
			r.push(`${He2}必须费一番功夫才能让${himself2}勃起，尽管${his2}心存疑虑，`);
		} else {
			r.push(`一个特殊的穿戴式假阳具被安装到${his2}的尿道口，`);
		}
		r.push(`${his2}脸上露出恐惧和厌恶，因为${he2}正领会${he2}即将经历的对自然秩序的颠倒。`);
		if (!hasPenis) {
			r.push(`这个 dildo 包含一个微型泵，确保任何释放的种子都会从人工阴茎的尖端排出。`);
		}
	} else {
		r.push(`由于${impregnatrix.slaveName}不太可能自愿顺从，你干脆束缚住${him2}`);
		if (hasPenis) {
			r.push(`并直接在最需要的地方注射大量血管扩张剂。${impregnatrix.slaveName}因注射而痛苦地扭动，而${he2}则痛苦地勃起。`);
		} else {
			r.push(`并强行将一个特殊的皮带装置固定在${his2}的尿道上。${impregnatrix.slaveName}因插入导管而痛苦地扭动，以确保任何精液都会直接从长人工阴茎的尖端排出。`);
		}
	}

	r.toParagraph();

	r.push(`接下来，你照料 ${slave.slaveName}。`);

	seX(slave, slave.mpreg ? "anal" : "vaginal", V.PC, "penetrative", penCountBonus);

	if ((slave.fetish === "pregnancy" && slave.fetishStrength > 60 && slave.fetishKnown === 1 && slave.vagina === 0) || (slave.anus === 0 && slave.mpreg === 1)) {
		r.push(`${He} 喜极而泣，将 ${his} 处子的 ${assPussy} 献给 ${impregnatrix.slaveName}，以作`);
		if (superfetation === 1) {
			r.push(`repeat`);
		}
		r.push(`施肥。<span class="hotpink">${He}对此感到感激</span>，并为实现${his}最深切的愿望而感到高兴，自然<span class="lime">会${his} ${assPussy}.</span>`);
		if (slave.mpreg === 1) {
			slave.anus = 1;
		} else {
			slave.vagina = 1;
		}
		slave.devotion += 10;
	} else if (slave.fetish === "pregnancy" && slave.fetishStrength > 60 && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
		r.push(`${He} 喜极而泣，将 ${his} 能生育的 ${assPussy} 献给 ${impregnatrix.slaveName}，以作`);
		if (superfetation === 1) {
			r.push(`further`);
		}
		r.push(`繁殖。<span class="hotpink">${He} 对于实现 ${his} 最深的愿望感到感激</span>。`);
		slave.devotion += 4;
	} else if (slave.devotion > 20 && (slave.vagina === 0 || (slave.anus === 0 && slave.mpreg === 1))) {
		r.push(`${He}毫无异议地接受了你的命令，将${his}的处女${assPussy}呈献给${impregnatrix.slaveName}以供受精。当${he}感受到${his2}滚烫的精液时，${He}震惊地倒吸一口气。<span class="hotpink">${He}因${his}身体的这般使用而</span>沦为奴隶，这自然<span class="lime">会在${his} ${assPussy}中崩溃。</span>`);
		if (slave.mpreg === 1) {
			slave.anus = 1;
		} else {
			slave.vagina = 1;
		}
		slave.devotion += 10;
	} else if (slave.devotion >= -20 && (slave.vagina === 0 || (slave.anus === 0 && slave.mpreg === 1))) {
		r.push(`${He} 显然对失去……的想法很不高兴 ${his} pearl of great price to ${impregnatrix.slaveName}; this probably isn't what ${he} imagined ${his} first real sex would be like. Worse, ${he} knows ${he}'s fertile and realizes`);
		if (superfetation === 1) {
			r.push(`${his}现有的妊娠对很可能在${him}体内扎根的新生命来说没什么影响。`);
		} else {
			r.push(`${he} 很可能会怀孕。`);
		}
		r.push(`然而，<span class="hotpink">${he}却被这种对${his}身体的应用所摧毁，沦为奴隶</span>，这自然会导致<span class="lime">在${his} ${assPussy}中破裂。</span>`);
		if (slave.mpreg === 1) {
			slave.anus = 1;
		} else {
			slave.vagina = 1;
		}
		slave.devotion += 4;
	} else if (slave.vagina === 0 || (slave.anus === 0 && slave.mpreg === 1)) {
		r.push(`正如你所预料的，${he}拒绝将${impregnatrix.slaveName}的${his}处女膜交给你。你尽管抑制住${him}，尽管${his}被<span class="mediumorchid"></span>惊恐的泪水<span class="gold">和</span>恐惧的哀求所困扰。<span class="lime">自然，这残酷的场景${his}将在${assPussy}</span>破裂。`);
		slave.devotion -= 5;
		slave.trust -= 5;
		if (slave.mpreg === 1) {
			slave.anus = 1;
		} else {
			slave.vagina = 1;
		}
	} else if (isAmputee(slave)) {
		r.push(`你把${his}的无肢躯干为${impregnatrix.slaveName}摆好。`);
	} else if (tooBigBelly(slave)) {
		r.push(`你让${him}趴在${impregnatrix.slaveName}身上，脸朝下，这样${he}就可以无助地倚靠在${his}的${belly}肚子上。`);
	} else if (tooBigBreasts(slave)) {
		r.push(`你把${him}摆好供${impregnatrix.slaveName}享用，face-${(slave.belly >= 60000) ? `up` : `down`}，因此${his}乳房的重量将${him}无助地压在原地。`);
	} else if (tooBigButt(slave)) {
		r.push(`你让${him}趴在${impregnatrix.slaveName}身上，脸朝下，这样${his}巨大的臀部重量就将${him}无助地压在原地，给${impregnatrix.slaveName}一个可爱的垫子可以抵住。`);
	} else if (tooBigDick(slave)) {
		r.push(`你为 ${him} 设置好 ${impregnatrix.slaveName} 的姿势，让她仰面躺着，这样 ${he} 就会被 ${his} 巨大的阴茎压在下面。`);
	} else if (tooBigBalls(slave)) {
		r.push(`你把${him}摆好供${impregnatrix.slaveName}享用，face-${(slave.belly >= 60000) ? `up` : `down`}，因此${his}巨大睾丸的重量将${him}无助地坠在原地。`);
	} else if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishStrength > 60 && slave.fetishStrength > 60 && slave.fetishKnown === 1) {
		r.push(`${He} 习惯于顺从你，但作为天生的顺从者，${he} 顺从于 ${impregnatrix.slaveName} 的精液也没什么困难。`);
	} else if (slave.devotion < -20) {
		r.push(`${He}试图拒绝，于是尽管${his}抗拒被当作生育工具的想法，你还是制服了${him}。`);
	} else if (slave.devotion <= 20) {
		r.push(`${He}不情愿地服从你的命令，安排${himself}供${(slave.mpreg === 1) ? `anal` : `vaginal`} 尽管${his}明显不愿被当作繁殖者，还是发生了性关系。`);
	} else if (slave.devotion < 10) {
		r.push(`${He} 服从你的命令，将 ${himself} 摆好姿势，准备 ${(slave.mpreg === 1) ? `anal` : `vaginal`} 尽管${his}对于被当作繁殖者这个想法略有犹豫，还是发生了性关系。`);
	} else {
		r.push(`${He}高兴地服从你的命令，准备把${himP}变成另一个奴隶，以此侍奉${his} ${getWrittenTitle(slave)}。`);
	}

	r.toParagraph();

	const penetrationTool = hasPenis ? dickDesc(impregnatrix, true) : 'artificial cock';

	if (slave.devotion < -20 && impregnatrix.devotion < -20) {
		r.push(`由于你有两个被束缚的奴隶，所有工作都得由你来完成。你让${slave.slaveName}躺在沙发上，身边有${his} ${assPussy}可供使用，然后将${impregnatrix.slaveName}的${penetrationTool}摆到合适的位置。这两个奴隶在你给${impregnatrix.slaveName}狠狠抽了一记屁股，并承诺会继续给${him2}同样的惩罚，直到${he2}开始行动之前，不会再做任何其他动作。在观察他们机械地进行了一段时间后，你停下${impregnatrix.slaveName}，将一个电刺激器插入${his2}的肛门，对${his2} ${prostate}施加电击，迫使${him2}将${his2}的睾丸精液射入${slave.slaveName}。两个奴隶<span class="mediumorchid">resent</span>你让他们做的事情，并因此<span class="gold">fear you</span>。`);
		slave.devotion -= 5;
		slave.trust -= 5;
		impregnatrix.devotion -= 5;
		impregnatrix.trust -= 5;
		seX(impregnatrix, "anal", V.PC);
		V.analTotal += 1;
		if (impregnatrix.anus === 0) {
			r.push(`${impregnatrix.slaveName}无论如何都不愿<span class="lime">失去${his2}的肛门童贞</span>，但被一根金属探针肛奸并电击${him2}至高潮，从而使${he2}让另一名奴隶受孕，这对${him2}而言是<span class="mediumorchid">一种特殊程度的</span>侵犯。`);
			impregnatrix.devotion -= 5;
			impregnatrix.anus = 1;
		}
	} else if (impregnatrix.devotion < -20) {
		r.push(`由于你的精液${donatrix}被限制，你命令${slave.slaveName}将${himself}带到沙发上，然后将${impregnatrix.slaveName}的${penetrationTool}摆好位置。${slave.slaveName}尽其所能地${his}顶撞${himself}，而${penetrationTool}却不愿配合，直到你狠狠抽了${impregnatrix.slaveName}一顿屁股，并承诺会继续这样对待${him2}，直到${he2}开始行动。在观察${him2}机械地进行性交一段时间后，你停止了${him2}，将一个电刺激器塞进${his2}的屁股，并对${his2}的${prostate}施加电击，迫使${him2}将${his2}的精液射入${slave.slaveName}。${He} <span class="mediumorchid">对</span>你让${him2}所做的事情感到不满，<span class="gold">也因此害怕你</span>。尽管${slave.slaveName}接受了这种情况，${he}却用明显歉意的眼神看着${impregnatrix.slaveName}的眼睛。`);
		impregnatrix.devotion -= 5;
		impregnatrix.trust -= 5;
		seX(impregnatrix, "anal", V.PC);
		V.analTotal += 1;
		if (impregnatrix.anus === 0) {
			r.push(`${impregnatrix.slaveName}无论如何都不愿<span class="lime">失去${his2}的肛门童贞</span>，但被一根金属探针肛奸并电击${him2}至高潮，从而使${he2}让另一名奴隶受孕，这对${him2}而言是<span class="mediumorchid">一种特殊程度的</span>侵犯。`);
			impregnatrix.devotion -= 5;
			impregnatrix.anus = 1;
		}
	} else if (impregnatrix.fetish === "pregnancy" && impregnatrix.fetishStrength > 60 && impregnatrix.devotion > 20 && slave.devotion < -20) {
		r.push(`你将${slave.slaveName}安排在沙发上，让${his}的${assPussy}处于受孕状态，既无助又可被利用，然后告诉那个好色的${impregnatrix.slaveName}，这一切都是${hers2}。奴隶的生活已经影响了${impregnatrix.slaveName}，以至于${he2}非常渴望强奸另一个怀孕的奴隶${(superfetation === 1) ? `, even more so since ${he} is already with child` : ``} 为满足${his2}的繁殖欲望。${He2}以不雅的迅速结束，看起来几乎有些失望，直到你告诉${him2}花${his2}时间慢慢来并做彻底些。到一天结束时，${slave.slaveName}的${assCunt}正滴着精液，令${his}感到<span class="gold">恐惧</span>和<span class="mediumorchid">怨恨</span>，而${impregnatrix.slaveName}则躺在${him}旁边的沙发上，明显处于<span class="hotpink">饱足与幸福</span>的状态。${impregnatrix.slaveName}亲吻${slave.slaveName}的${belly}腹部，并表示希望${he}会产下一名优秀的新奴隶。`);

		slave.devotion -= 5;
		slave.trust -= 5;
		impregnatrix.devotion += 4;
	} else if (impregnatrix.energy > 95 && impregnatrix.devotion > 20 && slave.devotion < -20) {
		r.push(`你将${slave.slaveName}安排在沙发上，让${his}的${assPussy}处于受孕状态，既无助又可被利用，然后告诉那个好色的${impregnatrix.slaveName}，这一切都是${hers2}。奴隶的生活已经影响了${impregnatrix.slaveName}，以至于${he2}非常渴望强奸另一个怀孕的奴隶${(superfetation === 1) ? `, especially since ${he} is already with child` : ``}，纯粹是为了这种变态的新鲜感。${He2} 以有失体面的速度吹出 ${his2} 的精液，一脸崩溃，直到你告诉 ${him2} 花 ${his2} 时间慢慢来、做得彻底些。到这一天结束时，${slave.slaveName} 的 ${(slave.mpreg === 1) ? `anus` : `cunt`}正滴着精液，令 ${his} <span class="gold">惊恐</span> 又 <span class="mediumorchid">怨恨，</span> 而 ${impregnatrix.slaveName} 躺在 ${him} 身旁的沙发上，明显处于 <span class="hotpink">满足而幸福的状态。</span> ${impregnatrix.slaveName} 亲吻 ${slave.slaveName} 的 ${belly} 腹部，并表示希望你能让 ${him2} 再做一次 ${(superfetation === 1) ? `soon` : `sometime`}.`);
		slave.devotion -= 5;
		slave.trust -= 5;
		impregnatrix.devotion += 4;
	} else if (slave.devotion <= 20 || impregnatrix.devotion <= 20) {
		r.push(`你命令${slave.slaveName}躺到沙发上，并告诉${impregnatrix.slaveName}开始吧。他们机械地发生关系，彼此眼中满是翻涌的情绪。他们似乎达成了某种非语言的理解，明白必须完成这件事，当他们结束并分开时，彼此都没有真正的不开心，${impregnatrix.slaveName}的${hasPenis ? `rapidly softening dick` : `fluid covered strap-on`} slipping easily out of ${slave.slaveName}'s cum-filled ${assPussy}.`);
	} else if (slave.devotion <= 50 || impregnatrix.devotion <= 50) {
		r.push(`你命令 ${slave.slaveName} 和 ${impregnatrix.slaveName} 快点开始。他们一开始机械地进行性交，目光中带着翻滚的情绪注视着彼此的眼睛。最终，他们开始享受这种极端亲密的行为，在彼此之间发现了一丝奴隶制之前的生活中，男人和女人为了生育而在婚姻的纽带中发生性关系的线索${(superfetation === 1) ? `, 尽管其中一人已经身怀六甲` : ``}。他们完事后重新过起奴隶的生活，这份亲密的光芒渐渐黯淡，${hasPenis ? `softening with ${impregnatrix.slaveName}'s dick and ` : ``}dripping away with the contents of ${slave.slaveName}'s cum-filled ${assPussy}.`);
	} else if (slave.mpreg === 1) {
		r.push(`The parents-to-be need little encouragement. They embrace happily and turn eagerly to the business of anal sex in`);
		if (slave.belly + impregnatrix.belly >= 5000) {
			r.push(`an awkward`);
		} else {
			r.push(`the`);
		}
		r.push(`cowgirl position. They take their time, humping slowly and gazing into each other'眼睛。不过过了一会儿，${slave.slaveName}朝你所在的方向望去。're sitting, the invitation clear in ${his} eyes. As soon as you stand to come over, ${slave.slaveName} turns around on ${impregnatrix.slaveName}'s ${penetrationTool} and opens wide for you. You and ${impregnatrix.slaveName} enjoy the`);
		if (superfetation === 1) {
			r.push(`gravid ${girl}`);
		} else {
			r.push(`mother-to-be`);
		}
		r.push(`gently until ${he} climaxes, ${his} 急切的口活达到狂热的顶点，把你也带上了高潮。`);
		if (V.PC.dick !== 0) {
			if (canDoVaginal(impregnatrix)) {
				r.push(`你抽身退出，再次把对方翻转过来，好让 ${impregnatrix.slaveName} is on top and switch to ${his2} pussy instead, stimulating ${his2} ${prostate} with a good fucking until ${he2} blows ${his2} load into ${slave.slaveName}'s fertile ${assCunt}. 两人瘫倒下来，筋疲力尽地, <span class="hotpink">happy</span> 一堆奴隶肉体中，体内已被灌入三份。`);
				if (impregnatrix.vagina === 0) {
					r.push(`${impregnatrix.slaveName} will certainly remember this <span class="hotpink">very special</span> 这一天有许多原因，包括它是 ${his2} <span class="lime">first time</span> as ${he2} inseminated ${slave.slaveName}.`);
					impregnatrix.devotion += 4;
					impregnatrix.vagina = 1;
				}
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(impregnatrix, 10, 0, V.PC);
				}
				seX(impregnatrix, "vaginal", V.PC, "penetrative", penCountBonus);
			} else if (canDoAnal(impregnatrix)) {
				r.push(`你抽身退出，再次把对方翻转过来，好让 ${impregnatrix.slaveName} is on top and switch to ${his2} ass instead, stimulating ${his2} ${prostate} with a good assfuck until ${he2} blows ${his2} load into ${slave.slaveName}'s fertile ${assCunt}. 两人瘫倒下来，筋疲力尽地, <span class="hotpink">happy</span> 一堆奴隶肉体中，体内已被灌入三份。`);
				if (impregnatrix.anus === 0) {
					r.push(`${impregnatrix.slaveName} will certainly remember this <span class="hotpink">very special</span> day for many reasons, including taking ${his2} <span class="lime">first buttfuck</span> as ${he2} inseminated ${slave.slaveName}.`);
					impregnatrix.devotion += 4;
					impregnatrix.anus = 1;
				}
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(impregnatrix, 10, 1, V.PC);
				}
				seX(impregnatrix, "anal", V.PC, "penetrative", penCountBonus);
			} else {
				r.push(`两人瘫倒下来，筋疲力尽地, <span class="hotpink">happy</span> pile of slave flesh.`);
			}
		} else {
			if (canDoVaginal(impregnatrix)) {
				r.push(`你抽身退回，再次将她们翻过来，使 ${impregnatrix.slaveName} is on top and don a strap-on. You begin stimulating ${his2} ${prostate} with a good fucking until ${he2} blows ${his2} load into ${slave.slaveName}'s fertile ${assCunt}. 两人瘫倒下来，筋疲力尽地, <span class="hotpink">happy</span> pile of slave flesh.`);
				if (impregnatrix.vagina === 0) {
					r.push(`${impregnatrix.slaveName} will certainly remember this <span class="hotpink">very special</span> 这一天有许多原因，包括它是 ${his2} <span class="lime">first time</span> as ${he2} inseminated ${slave.slaveName}.`);
					impregnatrix.devotion += 4;
					impregnatrix.vagina = 1;
				}
				seX(impregnatrix, "vaginal", V.PC, "penetrative", penCountBonus);
			} else if (canDoAnal(impregnatrix)) {
				r.push(`你抽身退回，再次将她们翻过来，使 ${impregnatrix.slaveName} is on top and don a strap-on. You begin stimulating ${his2} ${prostate} with a good assfuck until ${he2} blows ${his2} load into ${slave.slaveName}'s fertile ${assCunt}. 两人瘫倒下来，筋疲力尽地, <span class="hotpink">happy</span> pile of slave flesh.`);
				seX(impregnatrix, "anal", V.PC, "penetrative", penCountBonus);
				if (impregnatrix.anus === 0) {
					r.push(`${impregnatrix.slaveName} will certainly remember this <span class="hotpink">very special</span> day for many reasons, including taking ${his2} <span class="lime">first buttfuck</span> as ${he2} inseminated ${slave.slaveName}.`);
					impregnatrix.devotion += 4;
					impregnatrix.anus = 1;
				}
			} else {
				r.push(`两人瘫倒下来，筋疲力尽地, <span class="hotpink">happy</span> pile of slave flesh.`);
			}
		}
		seX(impregnatrix, "oral", V.PC, "penetrative", penCountBonus);
		slave.devotion += 4;
		impregnatrix.devotion += 4;
	} else {
		let didImpregnatrix = 0;
		r.push(`The parents-to-be need little encouragement. They embrace happily and turn eagerly to the business of vanilla sex in`);
		if (slave.belly + impregnatrix.belly >= 5000) {
			r.push(`an awkward`);
		} else {
			r.push(`the`);
		}
		r.push(`missionary position. They take their time, humping slowly and gazing into each other's eyes. After a little while, though, ${slave.slaveName} looks over ${impregnatrix.slaveName}'肩膀到你的're sitting, the invitation clear in ${his} eyes. As soon as you stand to come over, they roll over without being ordered to`);
		if (canDoAnal(slave)) {
			r.push(`present ${slave.slaveName}'s butthole.`);

			seX(slave, "anal", V.PC, "penetrative", penCountBonus);
		} else {
			r.push(`invite you into ${slave.slaveName}'s crowded pussy.`);

			seX(slave, "vaginal", V.PC, "penetrative", penCountBonus);
		}
		r.push(`你和 ${impregnatrix.slaveName} double penetrate the`);
		if (superfetation === 1) {
			r.push(`gravid ${girl}`);
		} else {
			r.push(`mother-to-be`);
		}
		r.push(`gently until ${he} 高潮，轮流夹紧你，让你伴随着 ${his} spasms. Pulling out, you offer`);
		if (V.PC.dick !== 0) {
			r.push(`yourself`);
		} else {
			r.push(`your strap-on`);
		}
		r.push(`to ${slave.slaveName}'s gasping mouth so ${he} can`);

		if (V.PC.dick !== 0) {
			r.push(`suck you hard again`);
		} else {
			r.push(`lube the phallus with some saliva`);
		}
		r.push(`as ${he} continues riding${hasPenis ? ` cock` : ``}. 一旦`);
		if (V.PC.dick !== 0) {
			r.push(`stiff,`);
		} else {
			r.push(`the strap-on is nice and wet,`);
		}
		r.push(`you flip them again so that ${impregnatrix.slaveName} 重新回到上位并切换到 ${his2}`);
		if (canDoVaginal(impregnatrix)) {
			r.push(`feminine slit instead, stimulating ${his2} ${prostate} with a hard fucking`);
			didImpregnatrix = 1;
		} else if (canDoAnal(impregnatrix)) {
			r.push(`ass instead, stimulating ${his2} ${prostate} with a good assfuck`);
			didImpregnatrix = 2;
		} else {
			r.push(`mouth instead, giving ${him2} a good facefuck`);
			seX(impregnatrix, "oral", V.PC, "penetrative", penCountBonus);
		}
		r.push(`until ${he2} blows ${his2} load into ${slave.slaveName}'s fertile cunt. The two of them collapse into an exhausted, <span class="hotpink">happy</span> 一堆奴隶肉体中，体内已被灌入三份。`);
		slave.devotion += 4;
		impregnatrix.devotion += 4;
		if (didImpregnatrix === 1) {
			if (impregnatrix.vagina === 0) {
				r.push(`${impregnatrix.slaveName} will certainly remember this <span class="hotpink">very special</span> day for many reasons, including losing ${his2} <span class="lime">virginity</span> as ${he2} inseminated ${slave.slaveName}.`);
				impregnatrix.devotion += 4;
				impregnatrix.vagina = 1;
			}
			seX(impregnatrix, "vaginal", V.PC, "penetrative", penCountBonus);
			if (canPenetrate(V.PC)) {
				tryKnockMeUp(impregnatrix, 10, 0, V.PC);
			}
		} else if (didImpregnatrix === 2) {
			if (impregnatrix.anus === 0) {
				r.push(`${impregnatrix.slaveName} will certainly remember this <span class="hotpink">very special</span> day for many reasons, including taking ${his2} <span class="lime">first buttfuck</span> as ${he2} inseminated ${slave.slaveName}.`);
				impregnatrix.devotion += 4;
				impregnatrix.anus = 1;
			}
			seX(impregnatrix, "anal", V.PC, "penetrative", penCountBonus);
			if (canPenetrate(V.PC)) {
				tryKnockMeUp(impregnatrix, 10, 1, V.PC);
			}
		}
		if (slave.anus === 0 && canDoAnal(slave)) {
			r.push(`${slave.slaveName}`);
			r.push(`今天作为奴隶被彻彻底底地使用了一番: ${he} has <span class="hotpink">accepted</span> both ${his} <span class="lime">first anal</span> and insemination by ${impregnatrix.slaveName}.`);
			slave.devotion += 4;
			slave.anus = 1;
		}
	}

	const riskyWeek = isFertile(slave);
	let success = riskyWeek;
	if (V.menstruation === 1 && V.menstruationKnown > 0) {
		const pregChance = riskyWeek ? 95 : 0;
		success = jsRandom(0, 100) < pregChance;
	}

	if (success) {
		success = tryKnockMeUp(slave, 100, 2, impregnatrix);
	}

	if (slave.pregKnown === 1 && success) {
		r.push(`Throughout the week, you keep ${slave.slaveName}'使${assPussy}与${impregnatrix.slaveName}亲密's ${penetrationTool}. In the end, you are certain ${slave.slaveName}`);
		if (superfetation === 1) {
			r.push(`has <span class="lime">added ${impregnatrix.slaveName}'s child</span> to ${his} pregnancy.`);
		} else {
			r.push(`is <span class="lime">carrying ${impregnatrix.slaveName}'s child.</span>`);
		}
	} else if (V.pregnancyKnown === 0 && !success) {
		r.push(`尽管整周都重复这一仪式, ${slave.slaveName} <span class="red">failed to conceive ${impregnatrix.slaveName}'s child.</span>`);
	} else {
		r.push(`Throughout the week, you keep ${slave.slaveName}'s ${assPussy} intimate with ${impregnatrix.slaveName}'s ${penetrationTool}, intending to`);

		if (superfetation) {
			r.push(`add ${impregnatrix.slaveName}'s child to ${slave.slaveName}'s 怀孕。`);
		} else {
			r.push(`impregnate ${slave.slaveName} with ${impregnatrix.slaveName}'s child.`);
		}
	}

	if (FutureSocieties.isActive('FSRestart') && V.eugenicsFullControl !== 1) {
		r.push(`Rumors spread about ${slave.pregKnown === 1 && success ? `you` : `your attempts at`} breeding your slaves; the Societal Elite are <span class="red">displeased</span> by these rumors.`);
		V.failedElite += 1;
	}

	if (FutureSocieties.isActive('FSGenderRadicalist') && slave.mpreg) {
		r.push(`社会 <span class="reputation inc">approves</span> of ${slave.pregKnown === 1 && success ? `you` : `your attempts at`} breeding your slave's ass; 这推进了这样一种理想：奴隶所需的一切不过是 ${his} 后面。`);
		FutureSocieties.Change("FSGenderRadicalist", 1);
	} else if (FutureSocieties.isActive('FSGenderFundamentalist')) {
		if (slave.mpreg) {
			r.push(`社会 <span class="reputation dec">is disgusted</span> 通过这种堕落的繁殖方式。`);
			FutureSocieties.Change("FSGenderFundamentalist", -1);
		} else {
			r.push(`社会 <span class="reputation inc">approves</span> of ${slave.pregKnown === 1 && success ? `you` : `your attempts at`} breeding your slaves; 这推动了建立持久、能自我繁衍的奴隶种族的理想`);
			FutureSocieties.Change("FSGenderFundamentalist", 1);
		}
	}

	r.toParagraph();

	if (success && slave.pregKnown === 1 || V.pregnancyKnown !== 0) {
		r.push(`You prepare the necessary file on their possible offspring. Upon birth, it will be remanded to a slave orphanage to be raised to the age of ${V.minimumSlaveAge} 然后被卖掉，但它可能出现的外貌和特质已值得注意。 ${slave.slaveName} and ${impregnatrix.slaveName}'的后代将在基因上倾向于`);

		if (V.seeRace === 1) {
			if (slave.race === "white" && impregnatrix.race === "white") {
				r.push(`pure white racial`);
			} else if (slave.race === "asian" && impregnatrix.race === "asian") {
				r.push(`pure Asian racial`);
			} else if (slave.race === "latina" && impregnatrix.race === "latina") {
				r.push(`pure Latina racial`);
			} else if (slave.race === "black" && impregnatrix.race === "black") {
				r.push(`pure black racial`);
			} else if (slave.race === "middle eastern" && impregnatrix.race === "middle eastern") {
				r.push(`pure Middle Eastern racial`);
			} else if (slave.race === "malay" && impregnatrix.race === "malay") {
				r.push(`pure Malay racial`);
			} else if (slave.race === "white" && impregnatrix.race === "black") {
				r.push(`mulatto racial`);
			} else if (slave.race === "black" && impregnatrix.race === "white") {
				r.push(`mulatto racial`);
			} else if (slave.race === "white" && impregnatrix.race === "latina") {
				r.push(`mestizo racial`);
			} else if (slave.race === "latina" && impregnatrix.race === "white") {
				r.push(`mestizo racial`);
			} else if (slave.race === "asian" && impregnatrix.race === "black") {
				r.push(`Afro-Asian racial`);
			} else if (slave.race === "black" && impregnatrix.race === "asian") {
				r.push(`Afro-Asian racial`);
			} else if (slave.race === "middle eastern" && impregnatrix.race === "black") {
				r.push(`Afro-Arab racial`);
			} else if (slave.race === "black" && impregnatrix.race === "middle eastern") {
				r.push(`Afro-Arab racial`);
			} else if (slave.race === "indo-aryan" && impregnatrix.race === "black") {
				r.push(`Afro-Indian racial`);
			} else if (slave.race === "black" && impregnatrix.race === "indo-aryan") {
				r.push(`Afro-Indian racial`);
			} else if (slave.race === "amerindian" && impregnatrix.race === "white") {
				r.push(`mestizo racial`);
			} else if (slave.race === "white" && impregnatrix.race === "amerindian") {
				r.push(`mestizo racial`);
			} else if (slave.race === "catgirl" || impregnatrix.race === "catgirl") {
				r.push(`catgirl racial`);
			} else if (slave.race === impregnatrix.race && slave.race !== "mixed race" && impregnatrix.race !== "mixed race") {
				r.push(`ethnically pure`);
			} else if (slave.race !== impregnatrix.race && slave.race !== "mixed race" && impregnatrix.race !== "mixed race") {
				r.push(`biracial`);
			} else {
				r.push(`mixed ethnic`);
			}
			r.push(`traits,`);
		}

		// reusable variable to hold the means of the parents' stats
		let childStats = 0;

		// face
		childStats = (getGenePoolRecord(slave).face + getGenePoolRecord(impregnatrix).face) / 2;
		if (childStats > 95) {
			r.push(`astonishingly beautiful`);
		} else if (childStats > 50) {
			r.push(`beautiful`);
		} else if (childStats > 10) {
			r.push(`attractive`);
		} else if (childStats < -95) {
			r.push(`terribly ugly`);
		} else if (childStats < -50) {
			r.push(`ugly`);
		} else if (childStats < -15) {
			r.push(`unattractive`);
		} else {
			r.push(`ordinary`);
		}
		r.push(`facial features,`);

		// intelligence
		childStats = (getGenePoolRecord(slave).intelligence + getGenePoolRecord(impregnatrix).intelligence) / 2;
		if (childStats > 95) {
			r.push(`genius-level`);
		} else if (childStats > 50) {
			r.push(`great`);
		} else if (childStats > 15) {
			r.push(`above average`);
		} else if (childStats < -95) {
			r.push(`severely impaired`);
		} else if (childStats < -50) {
			r.push(`quite low`);
		} else if (childStats < -15) {
			r.push(`below average`);
		} else {
			r.push(`average`);
		}
		r.push(`intelligence,`);

		// height
		childStats = (slave.natural.height + impregnatrix.natural.height) / 2;
		if (childStats > 185) {
			r.push(`towering`);
		} else if (childStats > 170) {
			r.push(`tall`);
		} else if (childStats > 155) {
			r.push(`average`);
		} else if (childStats > 140) {
			r.push(`short`);
		} else {
			r.push(`diminutive`);
		}
		r.push(`stature,`);

		// boobs
		childStats = (slave.natural.boobs + impregnatrix.natural.boobs) / 2;
		if (childStats > 6400) {
			r.push(`inhumanly large`);
		} else if (childStats > 3200) {
			r.push(`enormous`);
		} else if (childStats > 1600) {
			r.push(`huge`);
		} else if (childStats > 800) {
			r.push(`large`);
		} else if (childStats > 400) {
			r.push(`moderate`);
		} else {
			r.push(`tiny`);
		}
		r.push(`breasts, and`);

		// butt - not currently a heritable genetic trait
		childStats = (slave.butt + impregnatrix.butt - slave.buttImplant - impregnatrix.buttImplant) / 2;
		if (childStats > 7) {
			r.push(`gargantuan`);
		} else if (childStats > 5) {
			r.push(`massive`);
		} else if (childStats > 3) {
			r.push(`large`);
		} else if (childStats > 2) {
			r.push(`healthy`);
		} else if (childStats > 1) {
			r.push(`small`);
		} else {
			r.push(`flat`);
		}
		r.push(`buttocks.`);

		r.toParagraph();
	}
	return r.container();
};
