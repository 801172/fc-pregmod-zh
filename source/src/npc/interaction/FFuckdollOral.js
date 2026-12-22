// cSpell:ignore beribbon

/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fFuckdollOral = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He,
		he, his, him
	} = getPronouns(slave);

	seX(slave, "oral", V.PC, "penetrative");
	r.push(`你决定使用 fuckdoll 的`);
	if (slave.lips > 95) {
		r.push(`facepussy.`);
	} else {
		r.push(`面部孔洞中传出。`);
	}
	if (slave.fuckdoll <= 10) {
		r.push(`由于${he}尚未很好地适应作为活体性玩具的生活，${he}不会响应姿势指令。所以，你只是`);
		if (hasBothLegs(slave)) {
			r.push(`把${him}推到跪姿`);
		} else {
			r.push(`让${him}坐到沙发上`);
		}
		r.push(`并跨坐在${his}脸上。`);
	} else if (slave.fuckdoll <= 80) {
		r.push(`${He}能服从中级指令，于是你命令${him}摆好姿势，以便使用${his}的面部孔洞。${He}顺从地`);
		if (hasBothLegs(slave)) {
			r.push(`长到 ${his} 膝高`);
		} else {
			r.push(`伸长 ${his} 的脖子`);
		}
		r.push(`并把 ${his} 的舌头尽量伸出来，诱人地扭动着。你跨坐在 ${his} 的脸上。`);
	} else {
		r.push(`${He} 能听从高级指令，因此你命令 ${him} 摆好姿势，以便使用 ${his} 的脸部孔洞。${He} 立刻`);
		if (hasAnyLegs(slave)) {
			if (V.PC.dick !== 0) {
				r.push(`弯下腰，将${his}的头向上抬起，使${his}的喉咙水平置于腰部高度。`);
			} else {
				r.push(`跪下 ${his}，并将 ${his} 的头向上转到刚好适合阴道骑在 ${his} 面部孔洞上的角度。`);
			}
		} else {
			r.push(`向上伸长${his}脖子，把${his}舌头伸到最长，诱人地扭动。`);
		}
		r.push(`你跨坐在${his}脸上。`);
	}
	if (slave.fuckdoll <= 20) {
		r.push(`${He}还不习惯被突然的面部侵犯，所以${he}挣扎着，而${his}呼吸困难`);
		if (V.PC.dick !== 0) {
			r.push(`让 ${his} ${canPenetrateThroat(V.PC) ? `throat spasm around` : `tongue spasm against`} your dickhead.`);
		} else {
			r.push(`在你的阴道上感觉很美妙。`);
		}
	} else if (slave.fuckdoll <= 50) {
		r.push(`意识到 ${he} 应该放松并让你强奸 ${his} 的脸，${he} 尽 ${his} 所能让你这么做。`);
		if (V.PC.dick !== 0) {
			if (canPenetrateThroat(V.PC)) {
				r.push(`fuck ${his} 喉咙。`);
			} else {
				r.push(`fuck ${his} 嘴。`);
			}
		} else {
			r.push(`ride ${his} 脸上。`);
		}
	} else {
		r.push(`你命令${him}去`);
		if (V.PC.dick !== 0) {
			r.push(`榨取你的阴茎，${he}便开始以近乎骇人的力道吸吮。`);
		} else {
			r.push(`取悦你的阴道，而${he}开始以几乎令人恐惧的饥饿感舔舐你。`);
		}
	}
	if (slave.fuckdoll <= 60) {
		if (slave.energy > 80) {
			r.push(`由于没有其他途径释放 ${his} 极端的性欲，${he} 仅通过口交就能达到高潮。`);
		}
	} else {
		r.push(`${He}的身体太完美了，以至于${he}仅仅通过口交就能达到高潮，而${he}则在${he}的吸吮下不断颤抖，反复经历高潮。`);
	}
	r.push(`You climax,`);
	if (V.PC.dick !== 0) {
		if (canPenetrateThroat(V.PC)) {
			r.push(`把精液射进${his}的喉咙，`);
		} else {
			r.push(`把你的精液灌满${his}的嘴，`);
		}
	} else {
		r.push(`让${him}咽下大量女性精液，`);
	}
	r.push(`and return ${him} to`);
	if (hasAnyLegs(slave)) {
		r.push(`a standing position.`);
	} else {
		r.push(`在 ${he} 休息的地方。`);
	}
	if (V.PC.dick !== 0) {
		if (slave.lips > 95) {
			r.push(`${He}给出糟糕的口交，${his}的嘴唇太大，难以控制，你的精液像丝带一样缠绕着${his}的西装。这个妓女娃娃将由另一个奴隶清理。`);
		} else {
			r.push(`${He} 反复吞咽，${he} 恢复到 ${his} 的休息姿势。`);
		}
	}
	App.Events.addParagraph(node, r);
	return node;
};
