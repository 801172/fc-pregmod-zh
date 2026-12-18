/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fFuckdollVaginal = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He, His,
		he, his, him
	} = getPronouns(slave);

	seX(slave, "vaginal", V.PC, "penetrative");
	r.push(`你决定使用 Fuckdoll 的`);
	if (slave.vagina > 3) {
		r.push(`cavernous`);
	} else if (slave.vagina === 3) {
		r.push(`soft`);
	} else if (slave.vagina === 2) {
		r.push(`inviting`);
	} else if (slave.vagina === 1) {
		r.push(`tight`);
	}
	r.push(`front hole.`);
	if (slave.fuckdoll <= 10) {
		r.push(`由于${he}尚未很好地适应作为活体性玩具的生活，${he}不会响应姿势指令。所以，你只是`);
		if (hasAnyLegs(slave)) {
			r.push(`把 ${him} 推倒躺在沙发上`);
		} else {
			r.push(`让${him}坐到你的书桌上`);
		}
		r.push(`and shove`);
		if (V.PC.dick !== 0) {
			r.push(`your cock`);
		} else {
			r.push(`a strap-on`);
		}
		r.push(`inside ${his} vagina.`);
	} else if (slave.fuckdoll <= 70) {
		r.push(`${He} 能听从中级命令，于是你命令 ${him} 摆出姿势以供使用 ${his} 的前穴。${He} 顺从地照办了`);
		if (hasAllLimbs(slave)) {
			r.push(`四肢着地，然后`);
		} else if (hasAnyLegs(slave)) {
			r.push(`bends over and`);
		}
		r.push(`阴茎和${his}臀部，提供${his}阴道直到你插入`);
		if (V.PC.dick !== 0) {
			r.push(`your cock`);
		} else {
			r.push(`a strap-on`);
		}
		r.push(`进入 ${his} 湿润的通道。`);
	} else {
		r.push(`${He}能听从高级指令，于是你把${him}带到你的椅子旁`);
		if (hasAnyLegs(slave)) {
			r.push(`并命令${him}蹲坐到你的`);
			if (V.PC.dick !== 0) {
				r.push(`cock`);
			} else {
				r.push(`strap-on`);
			}
			r.push(`and ride.`);
		} else {
			r.push(`并将 ${him} 贯穿于`);
			if (V.PC.dick !== 0) {
				r.push(`your cock,`);
			} else {
				r.push(`your strap-on,`);
			}
			r.push(`命令 ${him} 拼尽 ${his} 微弱的气力去弹跳。`);
		}
	}
	if (slave.fuckdoll <= 20) {
		r.push(`${He} 还没有完全习惯在毫无预警的情况下被强奸，所以 ${he} 在挣扎，${his} 的肌肉痉挛着，令人愉悦。`);
	} else if (slave.fuckdoll <= 40) {
		r.push(`Aware that ${he} 本应放松并接受强奸, ${he} does ${his} best to let you take ${him} without resistance.`);
	} else {
		r.push(`你命令 ${him} 挤你的`);
		if (V.PC.dick !== 0) {
			r.push(`cock`);
		} else {
			r.push(`strap-on`);
		}
		r.push(`与 ${his} 的阴道壁接触，而 ${he} 顺从地开始收缩 ${his} 发达的阴道肌肉，挤压`);
		if (V.PC.dick !== 0) {
			r.push(`you`);
		} else {
			r.push(`your strap-on`);
		}
		r.push(`from base to tip.`);
	}
	if (slave.fuckdoll <= 60) {
		if (slave.energy > 40) {
			r.push(`由于没有其他途径释放${his}健康的性欲，${he}只能通过这种方式获得高潮。`);
		}
	} else {
		r.push(`${He} 在你进入时第一次达到高潮 ${him}, and ${he} 在你抽送时继续如此 ${him}. ${He}'s perfectly tuned.`);
	}
	if (slave.voice === 0) {
		r.push(`尽管 ${he} 是哑巴，${his} 的呼吸仍会发出响亮的嘶嘶声`);
		if (slave.lips > 95) {
			r.push(`穿过 ${his} 脸部阴户的唇瓣。`);
		} else {
			r.push(`通过${his}的嘴插入。`);
		}
	} else {
		r.push(`${He} moans,`);
		if (slave.lips > 95) {
			r.push(`${his} 脸部阴道的嘴唇颤动着。`);
		} else {
			r.push(`挣扎着想让声音越过${his}口中的塞物。`);
		}
	}
	r.push(`你高潮${(V.PC.dick !== 0) ? `, 你的精液向前射出，溅在 ${his} womb,` : ``} and return ${him} to`);
	if (hasAnyLegs(slave)) {
		r.push(`a standing position.`);
	} else {
		r.push(`在 ${he} 休息的地方。`);
	}
	if (V.PC.dick !== 0) {
		if (slave.vagina > 2) {
			r.push(`你的精液从 ${his} 张开的前部孔洞流出，顺着 ${his} 西装的布料流下。`);
		} else if (slave.vagina === 2) {
			r.push(`你的精液从${his}被彻底fuck的前孔滴出，沿着${his}的西装材料流下。`);
		} else {
			r.push(`${His} 紧密的前部孔洞几乎保留了你射出的每一滴精液。只有几滴逃脱，顺着 ${his} 裙子的材质流下。`);
		}
		tryKnockMeUp(slave, 5, 1, V.PC);
		r.push(`另一个奴隶将清理 Fuckdoll。`);
	}
	if (slave.vagina === 0) {
		if (slave.fetish !== Fetish.MINDBROKEN) {
			r.push(`As you return to your business, ${he} 在原地微微颤抖，几声低吟从 ${his} face hole. This is probably a reaction to losing ${his} virginity.`);
		} else {
			r.push(`${He}没有任何外在迹象表明${he}知道${he}刚刚失去了${his}的童贞。`);
		}
		r.push(`无论如何，<span class="lime">${his}的前穴已经被开发了。</span>`);
		slave.vagina = 1;
	}
	App.Events.addParagraph(node, r);
	return node;
};
