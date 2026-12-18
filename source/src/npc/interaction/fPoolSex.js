/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fPoolSex = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He,
		he, his, him, himself, hers
	} = getPronouns(slave);

	r.push(`你命令${him}到水疗中心与你见面，在顶层公寓的再生果冻池中度过一段高质量的时光。当你到达时，${he}已经穿着${his}的泳装，靠在泳池离你最远的一侧，${his}巨大的${slave.skin}腹部垂在边缘，一半沉入那浓稠、冒着热气的泥浆中，满脸通红、满身大汗。`);
	if (slave.devotion > 95) {
		if (!isAmputee(slave)) {
			r.push(`${He}把${his}的头枕在一只手臂上，但${he}还是朝你轻轻挥了挥手`);
			if (!hasBothArms(slave)) {
				r.push(`anyway`);
			} else {
				r.push(`with the other`);
			}
			r.push(`然后让它摩擦其中一头的侧腹`);
			if (slave.boobs >= 20000) {
				r.push(`massively overgrown tit`);
			} else if (Math.floor(slave.boobsImplant / slave.boobs) >= .60) {
				r.push(`fat, augmented tit`);
			} else if (slave.boobs >= 3000) {
				r.push(`huge breast`);
			} else {
				r.push(`petite breast`);
			}
			r.push(`as ${he}`);
		} else {
			r.push(`${He}正靠在一小堆枕头上休息，享受着它们贴着${his}巨大腹部两侧的感觉。${He}扭动身体向你表示欢迎，然后`);
		}
		if (canSee(slave)) {
			r.push(`watches`);
		} else {
			r.push(`waits patiently as`);
		}
		r.push(`你脱光衣服，换上泳装。当明显看出你已准备好加入 ${him} 时，${he} 朝泳池的全息控制台做了个手势，随着移动辅助装置启动，将 ${him} 滚入疗效凝胶中，${he} 高兴地轻声赞叹。你沉入泳池，享受了一会儿温暖、含疗效成分的凝胶放松肌肉的感觉${(V.PC.preg > 30) ? ` and soothes your stretched skin` : ``}，然后涉水走向等候着的奴隶。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`${He} 微笑并朝 ${him} 招手，用手指在 ${his} 庞大的腹部裂开处画着圈，然后当你抓起一团黏液塞进 ${his} 的脸时，${He} 惊讶地喘了口气。${He} 不满地呛咳着，然后`);
		if (hasAnyArms(slave)) {
			r.push(`舀起一把${himself}，朝你扔来。你们俩用黏液打闹了几分钟，最后你决定你的`);
		} else {
			r.push(`来回摇晃，徒劳地试图反抗，而你一次又一次地用厚厚的凝胶团覆盖 ${him}。这样过了几分钟后，你决定你的`);
		}
		if (V.PC.dick !== 0) {
			r.push(`坚硬而颤抖的阴茎需要${his}温柔的照顾`);
			if (canSee(slave)) {
				r.push(`Seeing`);
			} else {
				r.push(`Sensing`);
			}
			r.push(`察觉到你的神态变化，${he}向后翻滚，斜靠在泳池边，而一旦你加入${him}，`);
			if (hasAnyArms(slave)) {
				r.push(`俯身下来抚摸你润滑的阴茎。`);
			} else {
				r.push(`向前滚动，伸手下来用${his}的嘴逗弄你的阴茎头${(slave.boobs > 600) ? ` and tits` : ``}.`);
			}
			r.push(`当你感觉自己即将达到高潮时，你滑入了${his}的身下。`);
			if (slave.butt > 11) {
				r.push(`大得令人难以承受的柔软巨臀`);
			} else if (slave.butt > 5) {
				r.push(`massive, cushiony ass`);
			} else if (Math.floor(slave.buttImplant / slave.butt) > .60) {
				r.push(`implant-swollen ass`);
			} else if (slave.butt > 2) {
				r.push(`plush ass`);
			} else {
				r.push(`back`);
			}
			r.push(`以及泳池的丝绸内衬壁。你伸手挑逗${his}`);
			if (canDoVaginal(slave)) {
				r.push(`kitty`);
			} else {
				r.push(`asshole`);
			}
			r.push(`用手指和 ${he} 向后挤压着你，呻吟着并转动着 ${his} 的臀部来回应你的关注。一旦你确定 ${he} 已经准备好了，你就滑入 ${him}，将你们两人一同推向高潮。`);
			if (canDoVaginal(slave)) {
				r.push(VCheck.Vaginal(slave, 1));
			} else {
				r.push(VCheck.Anal(slave, 1));
			}
		} else {
			r.push(`被黏液刺激的阴户需要${his}的温柔照料。看到你神态的变化，${he}翻身仰躺在池边，等你来到${him}身旁后，`);
			if (hasAnyArms(slave)) {
				r.push(`伸手抚摸你的阴部，挤压并摩擦你的阴蒂。`);
			} else {
				r.push(`侧过身去，尽可能好地揉搓你的外阴。`);
			}
			if (slave.dick >= 1) {
				r.push(`当你感觉自己接近高潮时，你可以让泳池的移动辅助装置旋转${him}到与泳池边缘齐平的位置，然后自己跳上那个台阶，以便戴上 dildo 并扩张${his}`);
				if (canDoVaginal(slave)) {
					r.push(`阴道。 ${VCheck.Vaginal(slave, 1)}`);
				} else {
					r.push(`肛门。${VCheck.Anal(slave, 1)}`);
				}
				r.push(`确认角度合适后，你抓住 ${his} 的臀部，滑到 ${him} 身上，下半身则落在 ${his} 肥硕腹部的隆起处。将你的 strapon 对准 ${his} 渴望的洞口，逗弄了一会 ${him}，然后猛地插入，将你们俩一同推向连续的高潮。`);
			} else {
				r.push(`当你感觉快要达到高潮时，你让泳池的移动辅助装置将 ${him} 旋转到与泳池边缘齐平的位置，然后你自己跳上那个台阶，让你们的阴蒂齐平。确认角度合适后，你抓住 ${his} 的臀部，滑到 ${him} 身上，下半身则落在 ${his} 肥硕腹部的隆起处。将你的下唇贴在 ${hers} 上，你们的阴蒂相互摩擦，将你们俩一同推向连续的高潮。`);
				seX(slave, "vaginal", V.PC);
			}
		}
	} else if (slave.trust < -20 && slave.devotion > -10) {
		if (hasAnyArms(slave)) {
			r.push(`${He}正枕着${his}头靠在一只手臂上，但${he}朝你点头示意，而`);
		} else {
			r.push(`${He}正靠在一小堆枕头上休息，享受着${his}巨大肚皮两侧传来的触感。你进来时${He}点了点头，没有停下${his}的揉搓，并且`);
			if (canSee(slave)) {
				r.push(`watches`);
			} else {
				r.push(`waits patiently as`);
			}
		}
		r.push(`你脱掉衣服，换上泳装。当明显看出你准备好加入${him}时，${he}朝泳池的全息控制台示意，移动辅助装置随即启动，将${him}滚入治疗凝胶中。你沉入池中，花了一点时间沉浸在这温暖、富含治疗成分的黏稠液体带来的感觉里，它让你的肌肉放松下来${(V.PC.preg > 30) ? ` and soothes your stretched skin` : ``}，然后涉水走向等候着的奴隶。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`${He} 礼貌地微笑着，在 ${his} 巨大肚子的裂开两侧画圈揉抚，随后当你抓起一把黏液直接糊到 ${his} 脸上时，不由得倒吸一口气。${He} 愤慨地呛咳着，然后`);
		if (hasAnyArms(slave)) {
			r.push(`舀起一把${himself}，朝你扔来。你们俩用黏液打闹了几分钟，最后你决定你的`);
		} else {
			r.push(`来回摇晃，徒劳地试图反抗，而你一次又一次地用厚厚的凝胶团覆盖 ${him}。这样过了几分钟后，你决定你的`);
		}
		if (V.PC.dick !== 0) {
			r.push(`坚硬而颤抖的阴茎需要${his}温柔的照顾`);
			if (canSee(slave)) {
				r.push(`Seeing`);
			} else {
				r.push(`Sensing`);
			}
			r.push(`察觉到你的神态变化，${he}向后翻滚，斜靠在泳池边，而一旦你加入${him}，`);
			if (hasAnyArms(slave)) {
				r.push(`俯身下来抚摸你润滑的阴茎。`);
			} else {
				r.push(`向前滚动，伸手下来用${his}的嘴逗弄你的阴茎头${(slave.boobs > 600) ? ` and tits` : ``}.`);
			}
			r.push(`当你感觉自己即将达到高潮时，你滑入了${his}的身下。`);
			if (slave.butt > 11) {
				r.push(`大得令人难以承受的柔软巨臀`);
			} else if (slave.butt > 5) {
				r.push(`massive, cushiony ass`);
			} else if (Math.floor(slave.buttImplant / slave.butt) > .60) {
				r.push(`implant-swollen ass`);
			} else if (slave.butt > 2) {
				r.push(`plush ass`);
			} else {
				r.push(`back`);
			}
			r.push(`以及泳池的丝绸内衬壁。你伸手挑逗${his}`);
			if (canDoVaginal(slave)) {
				r.push(`kitty`);
			} else {
				r.push(`asshole`);
			}
			r.push(`用手指和 ${he} 向后挤压着你，呻吟着并转动着 ${his} 的臀部来回应你的关注。一旦你确定 ${he} 已经准备好了，你就滑入 ${him}，将你们两人一同推向高潮。`);
			if (canDoVaginal(slave)) {
				r.push(VCheck.Vaginal(slave, 1));
			} else {
				r.push(VCheck.Anal(slave, 1));
			}
		} else {
			r.push(`被黏液刺激的阴户需要${his}的温柔照料。看到你神态的变化，${he}翻身仰躺在池边，等你来到${him}身旁后，`);
			if (hasAnyArms(slave)) {
				r.push(`伸手抚摸你的阴部，挤压并摩擦你的阴蒂。`);
			} else {
				r.push(`侧过身去，尽可能好地揉搓你的外阴。`);
			}
			if (slave.dick >= 1) {
				r.push(`当你感觉自己接近高潮时，你可以让泳池的移动辅助装置旋转${him}到与泳池边缘齐平的位置，然后自己跳上那个台阶，以便戴上 dildo 并扩张${his}`);
				if (canDoVaginal(slave)) {
					r.push(`阴道。 ${VCheck.Vaginal(slave, 1)}`);
				} else {
					r.push(`肛门。${VCheck.Anal(slave, 1)}`);
				}
				r.push(`确认角度合适后，你抓住 ${his} 的臀部，滑到 ${him} 身上，下半身则落在 ${his} 肥硕腹部的隆起处。将你的 strapon 对准 ${his} 渴望的洞口，逗弄了一会 ${him}，然后猛地插入，将你们俩一同推向连续的高潮。`);
			} else {
				r.push(`当你感觉快要达到高潮时，你让泳池的移动辅助装置将 ${him} 旋转到与泳池边缘齐平的位置，然后你自己跳上那个台阶，让你们的阴蒂齐平。确认角度合适后，你抓住 ${his} 的臀部，滑到 ${him} 身上，下半身则落在 ${his} 肥硕腹部的隆起处。将你的下唇贴在 ${hers} 上，你们的阴蒂相互摩擦，将你们俩一同推向连续的高潮。`);
				seX(slave, "vaginal", V.PC);
			}
		}
	} else {
		if (hasAnyArms(slave)) {
			r.push(`${He}正把${his}的头枕在一只手臂上，但你进来时${he}惊了一下，紧张地注视着`);
		} else {
			r.push(`${He}正靠在一小堆枕头上，细细品味${his}巨大腹部两侧传来的感觉，并且`);
			if (slave.boobs >= 20000) {
				r.push(`massively overgrown tits`);
			} else if (Math.floor(slave.boobsImplant / slave.boobs) >= .60) {
				r.push(`fat, augmented tits`);
			} else if (slave.boobs >= 3000) {
				r.push(`huge breasts`);
			} else {
				r.push(`petite breasts`);
			}
			r.push(`${He} 在你进入时一惊，紧张地注视着`);
		}
		r.push(`你脱光衣服，换上泳装。当你准备好加入 ${him} 时，你向泳池的全息控制台示意，其移动辅助装置随即启动，将 ${him} 送入疗效凝胶中。你沉入池中，花点时间享受温热、含疗效成分的黏稠凝胶放松肌肉的感觉${(V.PC.preg > 30) ? ` and soothes your stretched skin` : ``}，然后涉水走向神情担忧的奴隶。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`${He} 礼貌地微笑，用手指在 ${his} 庞大的腹部裂开处画着圈，然后你抓起一团黏液塞进 ${his} 的脸上，${He} 惊讶地叫出声来。${him} 咳嗽着，脸红得发烫，来回摇晃，显然在努力克制反应，而你一遍又一遍地用厚厚的胶状物包裹着 ${him}。几分钟后，你决定继续这么做，你的`);
		if (V.PC.dick !== 0) {
			r.push(`坚硬而颤抖的勃起需要${his}温柔的照顾。你强迫${him}躺回池边的仰卧姿势，并命令${him}`);
			if (hasAnyArms(slave)) {
				r.push(`手淫你的黏液润滑的阴茎。`);
			} else {
				r.push(`用${his}的嘴挑逗你的龟头。`);
			}
			r.push(`${He} 顺从了，将你带到高潮的边缘，就在 ${he} 即将彻底把你推过边缘之前，你滑入了 ${his} 的`);
			if (slave.butt > 7) {
				r.push(`大得令人难以承受的柔软巨臀`);
			} else if (slave.butt > 4) {
				r.push(`massive, cushiony ass`);
			} else if (slave.butt > 2) {
				r.push(`implant-swollen ass`);
			} else if (slave.buttImplant === 1) {
				r.push(`plush ass`);
			} else {
				r.push(`back`);
			}
			r.push(`以及泳池的丝绸内衬壁。你伸手挑逗${his}`);
			if (canDoVaginal(slave)) {
				r.push(`kitty`);
			} else {
				r.push(`asshole`);
			}
			r.push(`用你的手指，来回摩擦 ${his} 紧绷的肩膀，而 ${he} 慢慢屈服于欲望。一旦你确定 ${he} 准备好了，你就滑入 ${him}，将你们俩都推向高潮。`);
			if (canDoVaginal(slave)) {
				r.push(VCheck.Vaginal(slave, 1));
			} else {
				r.push(VCheck.Anal(slave, 1));
			}
		} else {
			r.push(`被黏液刺激的阴部需要${his}温柔的照料。你强迫${him}向后仰躺在池边，一旦你加入${him}，`);
			if (hasAnyArms(slave)) {
				r.push(`将 ${him} 设置为抚摸你的阴蒂，挤压并揉搓你的阴蒂。`);
			} else {
				r.push(`将 ${him} 设为用 ${his} 肚脐摩擦你的阴蒂。`);
			}
			if (slave.dick >= 1) {
				r.push(`当你感觉自己接近高潮时，你可以让泳池的移动辅助装置旋转${him}到与泳池边缘齐平的位置，然后自己跳上那个台阶，以便戴上 dildo 并扩张${his}`);
				if (canDoVaginal(slave)) {
					r.push(`阴道。 ${VCheck.Vaginal(slave, 1)}`);
				} else {
					r.push(`肛门。${VCheck.Anal(slave, 1)}`);
				}
				r.push(`确认角度合适后，你抓住 ${his} 的臀部，滑到 ${him} 身上，下半身则落在 ${his} 肥硕腹部的隆起处。将你的 strapon 对准 ${his} 渴望的洞口，逗弄了一会 ${him}，然后猛地插入，将你们俩一同推向连续的高潮。`);
				r.push(VCheck.Anal(slave, 1));
			} else {
				r.push(`当你感觉快要达到高潮时，你让泳池的移动辅助装置将 ${him} 旋转到与泳池边缘齐平的位置，然后你自己跳上那个台阶，让你们的阴蒂齐平。确认角度合适后，你抓住 ${his} 的臀部，滑到 ${him} 身上，下半身则落在 ${his} 肥硕腹部的隆起处。将你的下唇贴在 ${hers} 上，你们的阴蒂相互摩擦，将你们俩一同推向连续的高潮。`);
				seX(slave, "vaginal", V.PC);
			}
		}
	}
	r.push(`与${him}完事后，你护送${him}前往水疗中心附属的淋浴间，好让两人在冲洗时多共处一会儿，然后让${him}回去履行${his}的职责，而你则回去处理自己的事务。`);
	App.Events.addParagraph(node, r);
	return node;
};
