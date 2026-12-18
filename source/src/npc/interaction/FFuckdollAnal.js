/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fFuckdollAnal = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He, His,
		he, his, him
	} = getPronouns(slave);

	seX(slave, "anal", V.PC, "penetrative");
	r.push(`你决定使用 Fuckdoll 的`);
	if (slave.anus > 3) {
		r.push(`gaping`);
	} else if (slave.anus === 3) {
		r.push(`loose`);
	} else if (slave.anus === 2) {
		r.push(`relaxed`);
	} else if (slave.anus === 1) {
		r.push(`tight`);
	}
	r.push(`rear hole.`);
	if (slave.fuckdoll <= 10) {
		r.push(`由于${he}尚未很好地适应作为活体性玩具的生活，${he}不会响应姿势指令。所以，你只是`);
		if (hasAnyLegs(slave)) {
			r.push(`walk over to ${him}`);
		} else {
			r.push(`flip ${him} over`);
		}
		r.push(`and ram`);
		if (V.PC.dick !== 0) {
			r.push(`your cock`);
		} else {
			r.push(`a strap-on`);
		}
		r.push(`进入${his}的后穴。`);
	} else if (slave.fuckdoll <= 80) {
		r.push(`${He}能听从中等难度的指令，于是你命令${him}露出${his}的后穴。${He}顺从地`);
		if (hasAnyLegs(slave)) {
			r.push(`弯下腰，弓起${his}的背，并`);
		} else {
			r.push(`flips over and`);
		}
		r.push(`向${his}的肛门眨眼，直到你插入`);
		if (V.PC.dick !== 0) {
			r.push(`你的阴茎。`);
		} else {
			r.push(`a strap-on.`);
		}
	} else {
		r.push(`${He}能听从高级指令，于是你把${him}带到你的椅子旁`);
		if (hasAnyLegs(slave)) {
			r.push(`并命令${him}蹲坐到你的`);
			if (V.PC.dick !== 0) {
				r.push(`cock`);
			} else {
				r.push(`strap-on`);
			}
			r.push(`并上下滑动 ${his} 的肛门`);
			if (V.PC.dick !== 0) {
				r.push(`your`);
			} else {
				r.push(`the`);
			}
			r.push(`茎身的抚弄。`);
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
		r.push(`${He}还没完全习惯有东西突然被塞进${his}的屁股里，因此${he}挣扎着，${his}的括约肌令人愉快地痉挛起来。`);
	} else if (slave.fuckdoll <= 40) {
		r.push(`意识到 ${he} 应该放松并接受肛交，${he} 尽 ${his} 最大努力来迎合这种性行为。`);
	} else {
		r.push(`你命令 ${him} 挤你的`);
		if (V.PC.dick !== 0) {
			r.push(`cock`);
		} else {
			r.push(`strap-on`);
		}
		r.push(`以${his}的屁眼，而${he}顺从地有节奏地收紧${his}括约肌，抵御侵入的阴茎。`);
	}
	if (slave.fuckdoll <= 60) {
		if (slave.energy > 60) {
			r.push(`由于没有其他途径释放${his}强烈的性欲，${he}只能通过这种方式获得高潮。`);
		}
	} else {
		r.push(`被调教成享受任何使用方式，通过完全拒绝其他一切刺激，${he} 在你 fucks ${his} 的肛门时反复达到高潮。`);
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
	r.push(`你高潮${(V.PC.dick !== 0) ? `, filling ${his} rectum with your cum,` : ``} and return ${him} to`);
	if (hasAnyLegs(slave)) {
		r.push(`a standing position.`);
	} else {
		r.push(`在 ${he} 休息的地方。`);
	}
	if (V.PC.dick !== 0) {
		if (slave.anus > 2) {
			r.push(`你的精液从 ${his} 张开的后部孔洞流出，顺着 ${his} 西装的布料流下。`);
		} else if (slave.anus === 2) {
			r.push(`你的精液从 ${his} 松弛的后部孔洞滴落，顺着 ${his} 西装的布料流下。`);
		} else {
			r.push(`${His}紧致的肛门保留了你每一滴精液。`);
		}
		tryKnockMeUp(slave, 5, 0, V.PC);
		r.push(`另一个奴隶将清理 Fuckdoll。`);
	}
	if (slave.anus === 0) {
		if (slave.fetish !== Fetish.MINDBROKEN) {
			r.push(`当你回到自己的事务上时，${he}在原地微微颤抖，${his}的嘴里传出几声低沉的呻吟。这大概是因为失去了${his}的肛门处女之身。`);
		} else {
			r.push(`${He} 给出 no external indication that ${he} 的 aware that ${he} 的 just lost ${his} anal virginity.`);
		}
		r.push(`无论如何，<span class="virginity loss">${his} 的后穴已经被开发过了。</span>`);
		slave.anus = 1;
	}
	App.Events.addParagraph(node, r);
	return node;
};
