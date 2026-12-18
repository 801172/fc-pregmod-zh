/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fFuckdollImpreg = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He, His,
		he, his, him
	} = getPronouns(slave);

	const bonus = random(6, 20);
	seX(slave, slave.mpreg ? "anal" : 'vaginal', V.PC, "penetrative", bonus + 1);

	if (slave.mpreg === 1) {
		V.analTotal += bonus + 1;
	} else {
		V.vaginalTotal += bonus + 1;
	}

	r.push(`你决定使用 Fuckdoll 肥沃的子宫来孕育一个孩子。`);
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
		r.push(`inside ${his}`);
		if (slave.mpreg === 1) {
			r.push(`混蛋。`);
		} else {
			r.push(`vagina.`);
		}
	} else if (slave.fuckdoll <= 70) {
		r.push(`${He}能听从中等难度的指令，于是你命令${him}摆好姿势以供使用${his}`);
		if (slave.mpreg === 1) {
			r.push(`rear`);
		} else {
			r.push(`front`);
		}
		r.push(`hole. ${He} obediently`);
		if (hasAllLimbs(slave)) {
			r.push(`四肢着地，然后`);
		}
		r.push(`阴茎${his}臀部，提供${his}`);
		if (slave.mpreg === 1) {
			r.push(`asspussy`);
		} else {
			r.push(`cunt`);
		}
		r.push(`直到你插入你的`);
		if (V.PC.dick > 0) {
			r.push(`cock`);
		} else {
			r.push(`strap-on`);
		}
		r.push(`into ${his}`);
		if (slave.mpreg === 1) {
			r.push(`winking`);
		} else {
			r.push(`wet`);
		}
		r.push(`channel.`);
	} else {
		r.push(`${He}能听从高级指令，于是你把${him}带到你的椅子旁`);
		if (hasAnyLegs(slave)) {
			r.push(`并命令 ${him} 蹲下，骑在你的阴茎上。`);
		} else {
			r.push(`并把你阴茎刺入 ${him}，命令 ${him} 尽 ${his} 最大的努力弹动。`);
		}
	}
	if (slave.fuckdoll <= 20) {
		r.push(`${He} 还没有完全习惯在毫无预警的情况下被强奸，所以 ${he} 在挣扎，${his} 的肌肉痉挛着，令人愉悦。`);
	} else if (slave.fuckdoll <= 40) {
		r.push(`意识到${he}应该放松并接受强奸，${he}尽${his}所能让你毫无抵抗地接受${him}。`);
	} else {
		r.push(`你命令${him}用${his}来为你挤奶`);
		if (slave.mpreg === 1) {
			r.push(`anal`);
		} else {
			r.push(`vaginal`);
		}
		r.push(`墙壁，${he}顺从地开始绷紧${his}发育良好的`);
		if (slave.mpreg === 1) {
			r.push(`cunt`);
		} else {
			r.push(`anal`);
		}
		r.push(`肌肉，从根部到顶端挤压着你。`);
	}
	if (slave.fuckdoll <= 60) {
		if (slave.energy > 40) {
			r.push(`由于没有其他途径释放${his}健康的性欲，${he}只能通过这种方式获得高潮。`);
		}
	} else {
		r.push(`${He} 第一次在你进入 ${him} 时达到了高潮，而 ${he} 在你与 ${him} 交合时继续高潮。${He} 的身体完美地调校好了。`);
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
	r.push(`你高潮了，精液向前喷涌，溅在 ${his} 的子宫上，并把 ${he} 送回`);
	if (hasAnyLegs(slave)) {
		r.push(`a standing position`);
	} else {
		r.push(`在 ${he} 休息的地方`);
	}
	r.push(`让你的种子找到${his}的印记。`);
	if (slave.mpreg === 1) {
		if (slave.anus > 2) {
			r.push(`你的精液从 ${his} 张开的后部孔洞流出，顺着 ${his} 西装的布料流下。`);
		} else if (slave.anus === 2) {
			r.push(`你的精液从${his}被彻底fuck的后孔滴出，沿着${his}的西装材料流下。`);
		} else {
			r.push(`${His} 紧密的后部孔洞几乎保留了你射出的每一滴精液。只有几滴逃脱，顺着 ${his} 裙子的材质流下。`);
		}
		r.push(`另一个奴隶将清理 Fuckdoll。`);
		if (slave.anus === 0) {
			if (slave.fetish !== Fetish.MINDBROKEN) {
				r.push(`As you return to your business, ${he} 在原地微微颤抖，几声低吟从 ${his} face hole. This is probably a reaction to losing ${his} anal virginity.`);
			} else {
				r.push(`${He}没有任何外在迹象表明${he}知道${he}刚刚失去了${his}的童贞。`);
			}
			r.push(`无论如何，<span class="virginity loss">${his} 的后穴已经被开发过了。</span>`);
			slave.anus = 1;
		}
	} else {
		if (slave.vagina >= 10) {
			r.push(`你的精液稳定地从其突出的前部孔洞流出，顺着 ${his} 西装的布料流下。`);
		} else if (slave.vagina > 2) {
			r.push(`你的精液从 ${his} 张开的前部孔洞流出，顺着 ${his} 西装的布料流下。`);
		} else if (slave.vagina === 2) {
			r.push(`你的精液从${his}被彻底fuck的前孔滴出，沿着${his}的西装材料流下。`);
		} else {
			r.push(`${His} 紧密的前部孔洞几乎保留了你射出的每一滴精液。只有几滴逃脱，顺着 ${his} 裙子的材质流下。`);
		}
		r.push(`另一个奴隶将清理 Fuckdoll。`);
		if (slave.vagina === 0) {
			if (slave.fetish !== Fetish.MINDBROKEN) {
				r.push(`当你继续手头的事情时，${he} 在原地微微颤抖，几声低沉的呻吟从 ${his} 的面洞中传出。这大概是对失去 ${his} 童贞的反应。`);
			} else {
				r.push(`${He}没有任何外在迹象表明${he}知道${he}刚刚失去了${his}的童贞。`);
			}
			r.push(`无论如何，<span class="virginity loss">${his} 的前穴已经被开发过了。</span>`);
			slave.vagina = 1;
		}
	}
	r.push(`你整周重复这个仪式，`);
	if (tryKnockMeUp(slave, 100, 2, V.PC)) {
		r.push(`确保 ${he} 会成为你孩子的<span class="pregnant">孵化器。</span>`)
	} else {
		r.push(`希望${he}能成为你孩子的孵化器。`);
	}

	if (FutureSocieties.isActive('FSRestart') && V.eugenicsFullControl !== 1) {
		if (slave.breedingMark !== 1 || V.propOutcome === 0) {
			r.push(`关于你搞大玩物肚子的谣言四散；社会精英对这些谣言<span class="elites loss">非常不满</span>。`);
			V.failedElite += 5;
		}
	}
	App.Events.addParagraph(node, r);
	return node;
};
