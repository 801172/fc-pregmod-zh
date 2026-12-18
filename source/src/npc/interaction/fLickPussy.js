/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fLickPussy = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He,
		he, his, him
	} = getPronouns(slave);

	const {womanP} = getPronouns(V.PC).appendSuffix("P");

	if (canWalk(slave) || (canMove(slave) && slave.rules.mobility === "permissive")) {
		r.push(`你把 ${slave.slaveName} 召到办公室，命令 ${him} 躺在沙发上。${He} 照做了`);
		if (slave.devotion > 95) {
			r.push(`微笑着蹦跳过来快速亲了你一下，然后 ${he} 才遵从你的要求。`);
		} else if (slave.devotion > 50) {
			r.push(`毫不犹豫，随时准备服务和服从。`);
		} else if (slave.devotion > -50) {
			r.push(`带着惶恐的神情，仿佛害怕你会伤害${him}。`);
		} else if (slave.devotion <= -50) {
			r.push(`带着憎恨的表情，尽管只有在你威胁要惩罚${him}之后才这样。`);
		}
	} else {
		r.push(`你让人把${slave.slaveName}带进你的办公室，放在你的沙发上。`);
	}

	r.push(`${he} 安顿好后，你走向`);
	if (slave.clothes !== "no clothing") {
		r.push(`${him}，并开始脱掉${his}的衣服，对此${he}`);
		if (slave.devotion > 50) {
			r.push(`给你一个温柔的微笑。`);
		} else {
			r.push(`愤怒地瞪了你一眼。`);
		}
	} else {
		r.push(`${him}.`);
	}
	r.push(`你突然抓住${his}的臀部，把${his}胯部拉到你的脸前，令${him}`);
	if (canTalk(slave)) {
		r.push(`发出一声惊讶的尖叫`);
	} else {
		r.push(`shudder in surprise`);
	}

	if (slave.belly >= 30000) {
		if (slave.bellyPreg > 1000) {
			r.push(`当你熟悉地钻到${his}因孕育而隆起的巨大孕肚下方。`);
		} else {
			r.push(`当你逐渐熟悉${his}那巨大肿胀的肚子下方时。`);
		}
	} else if (slave.belly >= 10000) {
		if (slave.bellyPreg >= 8000) {
			r.push(`当你钻到${his}的孕肚下方时。`);
		} else if (slave.bellyImplant >= 8000) {
			r.push(`当你钻到${his}那圆鼓鼓的腹部下方。`);
		} else {
			r.push(`当你钻到${his}腹部那鼓胀的${slave.inflationType}容器下方。`);
		}
	} else if (slave.belly >= 1000) {
		if (slave.bellyPreg >= 1000) {
			r.push(`当你来到${him}体内孕育的生命下方不远处。`);
		} else if (slave.bellyImplant >= 1000) {
			r.push(`当你来到${his}腹部曲线下方不远处。`);
		} else {
			r.push(`你深入${him}体内那呻吟着的${slave.inflationType}容器不远处。`);
		}
	} else if (slave.weight > 95) {
		r.push(`当你逐渐熟悉${his}肥胖的肚子时。`);
	} else if (slave.muscles > 30) {
		r.push(`当你逐渐熟悉${his}明显的腹肌时。`);
	} else if (slave.weight > 30) {
		r.push(`当你逐渐熟悉${his}柔软的腹部时。`);
	} else if (slave.muscles > 10) {
		r.push(`当你逐渐熟悉${his}紧致光滑的肚子时。`);
	} else {
		r.push(`当你逐渐熟悉${his}光滑的腹部时。`);
	}

	r.push(`你直视${him}的眼睛，开始用舌头沿着${his}的阴唇舔弄，引得一声`);
	if (canTalk(slave)) {
		r.push(`soft`);
	} else {
		r.push(`silent`);
	}
	r.push(`从${him}传来呻吟。快感与来自……的炽热目光交织在一起`);
	if (areRelated(slave, V.PC)) {
		r.push(`${his} ${relativeTerm(slave, V.PC)}`);
	} else {
		r.push(`the ${womanP}`);
		if (slave.devotion > 95) {
			r.push(`${he} loves`);
		} else if (slave.devotion > 50) {
			r.push(`${he}被接纳为${his} ${getWrittenTitle(slave)}`);
		} else if (slave.devotion < -50) {
			r.push(`${he} hates`);
		} else if (slave.trust < -50) {
			r.push(`${he} fears`);
		} else {
			r.push(`${he} 被奴役于`);
		}
	}
	r.push(`makes ${him} 脸红了，但你没有停手。`);
	if (slave.dick === 0) {
		r.push(`你给${his}的阴蒂做了一些实验性的调整，导致了${his}`);
		if (canTalk(slave)) {
			r.push(`moans`);
		} else {
			r.push(`squirming`);
		}
		r.push(`以加剧${(hasBothLegs(slave)) ? ` and ${his} legs to tighten around your head` : ``}.`);
	}
	r.push(`不过在 ${he} 爆发之前，你抽身回去，导致 ${him} 不满地发出呜咽。你再次开始，然后在 ${he} 即将高潮时再次抽离。你重复了几次，每次都会让 ${him} 越来越沮丧。最后，你舌头的一次轻柔触碰让 ${him} 达到了顶点，让 ${him}`);
	if (canTalk(slave)) {
		r.push(`scream out`);
		if (slave.devotion > 50) {
			r.push(`your name`);
		}
	} else {
		r.push(`spasm`);
	}
	if (slave.dick > 0) {
		if (canAchieveErection(slave)) {
			r.push(`在极度的快感中，将精液喷洒在 ${his}的胸部上。`);
		} else {
			r.push(`在狂喜中，从 ${his} 松软的阴茎滴落精液。`);
		}
	} else {
		r.push(`in ecstasy.`);
	}
	r.push(`你把${him}送回${his}的任务岗位，然后叫来另一个奴隶清理残局。`);

	seX(slave, "vaginal", V.PC, "oral");

	App.Events.addParagraph(node, r);
	return node;
};
