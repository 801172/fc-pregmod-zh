App.Medicine.Surgery.Reactions.Fuckdoll = class extends App.Medicine.Surgery.SimpleReaction {
	get removeJob() {
		return true;
	}

	intro(slave) {
		const r = [];
		r.push(`随着远程手术漫长的恢复周期完成，你的新玩偶`);
		if (hasAnyLegs(slave)) {
			r.push(`stumbles`);
		} else {
			r.push(`is carried`);
		}
		r.push(`从手术室出来。唯一`);
		if (slave.vagina > -1) {
			r.push(`可见的皮肤区域是其阴部和肛门周围的区域`);
		} else {
			r.push(`可见的皮肤区域是其肛门周围的区域${(slave.lips > 95) ? `, though its lips are also visible as its facepussy makes the standard Fuckdoll mouth insert unnecessary` : ``}. You can see it starting to struggle against the constricting material of the Fuckdoll suit as the sedation wears off. Other than the tiny area of exposed skin and the slight movement, there's no indication that the sex doll in front of you is alive at all.`);
		}
		return r;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {He, he, His, his, him, sister, wife} = getPronouns(slave);
		const relations = getSlaves().filter((s, ID) => areRelated(s, slave) && (ID !== slave.relationshipTarget));
		let r = [];

		let relatedCount = 0;
		for (const relation of relations.values()) {
			const {he2, his2} = getPronouns(relation).appendSuffix("2");
			if (isParentP(slave, relation) || isParentP(relation, slave)) {
				r.push(`${relation.slaveName} will be <span class="devotion dec">horrified</span> and <span class="trust dec">afraid</span> when ${he2} finds out that ${his2} ${relativeTerm(relation, slave)} is now a Fuckdoll.`);
				relation.devotion -= 40;
				relation.trust -= 40;
				relatedCount++;
			}
			switch (areSisters(slave, relation)) {
				case 1:
					r.push(`${relation.slaveName} will be <span class="devotion dec">horrified</span> and <span class="trust dec">afraid</span> when ${he2} finds out that ${his2} twin is now a Fuckdoll. Is ${he2} next?`);
					relation.devotion -= 50;
					relation.trust -= 50;
					relatedCount++;
					break;
				case 2:
					r.push(`${relation.slaveName} will be <span class="devotion dec">horrified</span> and <span class="trust dec">afraid</span> when ${he2} finds out that ${his2} ${sister} is now a Fuckdoll.`);
					relation.devotion -= 40;
					relation.trust -= 40;
					relatedCount++;
					break;
				case 3:
					r.push(`${relation.slaveName} will be <span class="devotion dec">horrified</span> and <span class="trust dec">afraid</span> when ${he2} finds out that ${his2} half-${sister} is now a Fuckdoll.`);
					relation.devotion -= 30;
					relation.trust -= 30;
					relatedCount++;
			}
		}
		if (relatedCount > 0) {
			reaction.shortReaction.push(`${His} ${relatedCount > 0 ? "relatives" : "relative"} will be <span class="devotion dec">horrified</span> and <span class="trust dec">afraid</span> when they find out about ${his} fate.`);
		}
		if (slave.relationship > 0) {
			const rel = getSlave(slave.relationshipTarget);
			if (rel) {
				const {he2, his2} = getPronouns(rel).appendSuffix("2");
				const relTerm = relativeTerm(rel, slave);
				r.push(`${rel.slaveName} will be <span class="devotion dec">horrified</span> and <span class="trust dec">afraid</span> when ${he2} finds out that ${his2}`);
				if (relTerm !== null) {
					r.push(`${relTerm} and`);
				}
				let name;
				if (slave.relationship > 4) {
					name = wife;
				} else if (slave.relationship > 3) {
					name = `lover`;
				} else if (slave.relationship > 2) {
					name = `intimate friend`;
				} else if (slave.relationship > 1) {
					name = `best friend`;
				} else {
					name = `friend`;
				}
				r.push(`${name} 现在是个玩偶。`);
				reaction.shortReaction.push(`${His} ${name} will be <span class="devotion dec">horrified</span> and <span class="trust dec">afraid</span> when they find out about ${his} fate.`);
				rel.devotion -= slave.relationship * 10;
				rel.trust -= slave.relationship * 10;
				rel.relationship = 0;
				rel.relationshipTarget = 0;
			}
		} else if (slave.relationship < 0) {
			r.push(`${His} <span class="relationship dec">slave relationship to you is effectively over,</span> since everyone in the world outside ${his} suit is created equal to ${him}. ${He}'ll probably forget to distinguish your`);
			if (V.PC.dick !== 0) {
				r.push(`如果阴茎被推入${his}体内`);
			} else {
				r.push(`阴道如果压在 ${his} 的面部孔洞上`);
			}
			r.push(`soon enough.`);
		}
		if (slave.rivalry !== 0) {
			const rival = getSlave(slave.rivalryTarget);
			if (rival) {
				const {he2} = getPronouns(rival).appendSuffix("2");
				r.push(`Naturally, ${his} rivalry with ${rival.slaveName} is over. ${rival.slaveName} will be pleased ${he2} doesn't have to see ${slave.slaveName} any more, though being a Fuckdoll is terrifying enough that it's not likely ${he2}'ll derive much satisfaction from it.`);
				rival.rivalry = 0;
				rival.rivalryTarget = 0;
			}
		}
		slave.relationship = 0;
		slave.relationshipTarget = 0;
		slave.rivalry = 0;
		slave.rivalryTarget = 0;

		reaction.longReaction.push(r);
		r = [];
		r.push(`Fuckdoll 服的系统连接到弧形建筑，开始进行完整的系统检查。报告如瀑布般倾泻在最近的墙壁屏幕上，从 Fuckdoll 的头顶一路向下滚动。简单的脑活动传感器显示读数异常升高，因为 ${slave.slaveName} 正在疯狂地、几乎绝望地试图寻找 ${his} 的方向，身体因紧张与恐惧而颤抖，汗水沿着脊背滑落，混合着体内涌动的体液，让整个 Fuckdoll 服都变得湿透而黏腻。`);
		if (slave.hLength > 20) {
			r.push(`从覆盖着${his}头皮的服装材质中伸出的两条双马尾，随着${he}的挣扎而微微左右摇摆。`);
		}
		if (getBestVision(slave) > 0) {
			r.push(`这套服装没有视孔，加剧了迷失方向的感觉。`);
		}
		if (slave.voice === 0) {
			r.push(`${His} 气息涌入，然后`);
		} else {
			r.push(`传来语无伦次的呻吟声`);
		}
		r.push(`out of ${his}`);
		if (slave.lips > 95) {
			r.push(`facepussy.`);
		} else {
			r.push(`mouth insert.`);
		}
		r.push(`这套服装能用振动、电刺激、温热和寒冷刺激它所覆盖的每一处私密部位，${slave.slaveName}在测试这些系统时一定痛苦不堪。`);

		reaction.longReaction.push(r);
		r = [];

		r.push(`The suit includes a network of small tubes filled with hydraulic fluid, and tiny pumps to move it around. This is necessary to keep the Fuckdoll's internal temperature stable, but it can also be used to restrict ${his} movements. The suit is doing so now; the Fuckdoll is desperately attempting to move, but the suit won't let ${him}.`);
		if (hasAnyProstheticLimbs(slave)) {
			r.push(`它的P-Limbs已经被移除，因为它们与Fuckdoll套装不兼容。`);
			removeLimbs(slave, "all");
		}
		if (isAmputee(slave)) {
			r.push(`Fuckdoll 无肢的躯干轻微前后摇摆`);
		} else {
			if (hasBothLegs(slave)) {
				r.push(`${He}穿着专为稳定设计的${his}高跟靴，身体微微前后摇晃。`);
			} else if (hasAnyLegs(slave)) {
				r.push(`${He}正用${his}那只高跟靴轻轻前后摇晃，那只靴子专为极佳的稳定性而设计。`);
			} else {
				r.push(`Fuckdoll 无腿的躯干轻微前后摇摆`);
			}
		}
		r.push(`心率读数高得离谱，以至于 Fuckdoll 被迫接受药物注射来镇定 ${him} 并避免身体受损；这套装置能通过静脉分流输送这些药物以及其他任何必要的药物。再往下，在 Fuckdoll 的 ${his} 肋骨一侧，有两个金属接口。这些接口允许 ${him} 被强行灌入，液体顺着管道流进身体，伴随着一阵刺痛和灼热感，仿佛有什么东西正在撕裂她的内脏。`);
		if (slave.belly > 1500) {
			r.push(`这套服装没有遮住${his}`);
			if (slave.bellyPreg > 1500) {
				r.push(`pregnant`);
			} else {
				r.push(`rounded`);
			}
			r.push(`腹部，它从布料上的一个洞中露出来。`);
		}

		reaction.longReaction.push(r);
		r = [];
		r.push(`从背后看，Fuckdoll 的后部孔洞非常引人注目，因为这是唯一可以看到皮肤的区域，而 ${his} 的身体其余部分则是一片毫无特色的哑光橡胶状材料。`);
		if (slave.vagina > -1) {
			r.push(`从${his}的另一侧看，${his}的前穴也同样显眼。`);
		}
		if (slave.dick > 0) {
			r.push(`${His}的阴茎在材料中有一个自己的口袋。`);
		}
		r.push(`人偶继续挣扎。由于${he}是新的，${he}还无法服从这套音调命令系统，这套系统用于将命令传递给无法听到声音的使用者。${He}将不得不通过痛苦的经验来学习，最终，那将是${he}唯一知道的东西。`);

		return reaction;
	}
};

App.Medicine.Surgery.Procedures.Fuckdoll = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "Encase in a Fuckdoll suit";
	}

	get _workCost() {
		return 0;
	}

	apply(cheat) {
		beginFuckdoll(this._slave);
		SetBellySize(this._slave);
		return this._assemble(new App.Medicine.Surgery.Reactions.Fuckdoll());
	}
};
