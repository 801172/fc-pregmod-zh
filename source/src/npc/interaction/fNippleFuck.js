/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fNippleFuck = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He, His,
		he, his, him, himself
	} = getPronouns(slave);

	seX(slave, "mammary", V.PC, "penetrative", 2);
	V.mammaryTotal += 2;

	r.push(`你叫来${him}，让其使用${his}的淫荡乳头穴。`);
	if (slave.fetish === "boobs" && slave.fetishKnown === 1) {
		r.push(`${He}对即将被fuck${his}的乳房感到兴奋得几乎颤抖。`);
	} else if (slave.boobs >= 40000) {
		r.push(`你在地上铺了几只垫子给${him}，让${his}的乳房摊开在上面。`);
	} else if (slave.boobs >= 20000) {
		r.push(`需要片刻时间找到一张能支撑 ${his} 乳房并经受住你性爱的桌子。`);
	} else {
		r.push(`你让${him}在沙发上坐好，并让${him}把${his}的胸部展示给你。`);
	}

	r.push(`一旦${he}似乎感到舒适，你将注意力转向${his}的胸部。你开始抚摸和亲吻${his}的乳房，用舌头挑逗${his}的乳头。`);

	if (slave.lactation > 0) {
		r.push(`不需要多少刺激，乳汁就开始滴到你的舌头上。`);
	}

	if (slave.devotion > 20 || slave.trust > 20) {
		r.push(`${He}开始发出轻柔的愉悦声音，沉醉于你的关注。`);
	} else {
		r.push(`${He} 在你的照料下局促不安，但什么也没说。`);
	}
	r.push(`当你满意后，将你的阴茎对准${his}的右乳头，缓慢地进入${him}。`);

	if (slave.lactation > 0) {
		r.push(`乳汁喷涌在你的阳具周围，浸透了你的胯部，感觉几乎像水柱一样，当${his}`);
	} else {
		r.push(`${His}`);
	}
	r.push(`乳房的肉紧紧地抓住你。几次试验性的抽动让${him}发出喘息声，然后你开始认真地插入。很快，房间里充满了${his}的呻吟声和肉体碰撞的声音。`);


	if (slave.fetish === "boobs" && slave.fetishKnown === 1) {
		r.push(`${He} 眼神呆滞，${he}`);
		if (hasAnyArms(slave)) {
			r.push(`用... 摸 ${his} 的乳房`);
			if (hasBothArms(slave)) {
				r.push(`both hands,`);
			} else {
				r.push(`${his} hand,`);
			}
			r.push(`用手指和拇指随着你的冲刺，抚摸着 ${his} 未被触碰的乳头。`);
		} else {
			r.push(`品味着感觉在${his}的乳房中流淌。`);
		}
	} else if (slave.devotion > 20 || slave.trust > 20) {
		r.push(`${He} 眼神呆滞，${he}`);
		if (hasBothArms(slave)) {
			r.push(`用... 摸 ${his} 的乳房`);
			if (slave.dick > 0 && slave.chastityPenis === 0) {
				r.push(`一只手，同时用另一只手猛烈地拍打着${himself}。`);
			} else if (canDoVaginal(slave)) {
				r.push(`一只手抓住${his}，另一只手疯狂地虐待她的阴蒂。`);
			} else {
				r.push(`both hands.`);
			}
		} else if (hasAnyArms(slave)) {
			if (slave.dick > 0 && slave.chastityPenis === 0) {
				r.push(`一边抚摸 ${his} 的手臂，一边与 ${his} 的乳房摩擦着自慰。`);
			} else if (canDoVaginal(slave)) {
				r.push(`用手指触摸${his}的阴道，同时沿着${his}的手臂抚摸${his}的乳房。`);
			} else {
				r.push(`当${he}抚摸着${his}被忽视的乳房时。`);
			}
		} else {
			r.push(`竭尽全力不用双手取悦${himself}，对${his}最为卖力。`);
		}
	} else {
		r.push(`${He}将${his}的目光从你身上移开，红晕染上${his}的脸颊，并尽${his}所能压抑${his}的呻吟。`);
	}

	r.push(`当你的高潮开始积累时，你粗暴地抓住${his}的肩膀，开始加快节奏。`);

	if (slave.fetish === "boobs" && slave.fetishKnown === 1) {
		r.push(`当${he}达到${his}高潮时，${his}的眼睛向${his}头部后方翻去，${he}因刚刚承受的强烈乳房高潮${he}而颤抖着欣喜不已。`);
	} else if (slave.devotion > 20 || slave.trust > 20) {
		r.push(`急切地想要释放，${his} 的呻吟声变得更加响亮，音调也更高${(hasAnyArms(slave)) ? `, and ${his} self-molesting becomes furious and desperate` : ""}.`);
	} else {
		r.push(`当 ${he} 达到 ${his} 高潮时，${his} 的身体似乎紧绷，${he} 咬住了 ${his} 的嘴唇。`);
	}

	r.push(`只需再推几次，你就能深入到 ${his} 的胸部底部，将精液释放到 ${him} 的深处。你带着淫秽的声音挣脱出来，骄傲地审视你所造成的一切。精液`);
	if (slave.lactation > 0) {
		r.push(`and milk dribble`);
	} else {
		r.push(`dribbles`);
	}
	r.push(`从 ${his} 张开的乳头中。享受眼前的景象，你开始感到自己坚硬起来，并将阴茎对准 ${his} 左边的乳头，准备再来一次表演。`);

	if (slave.lactation > 0) {
		slave.lactationDuration = 2;
		slave.boobs -= slave.boobsMilk;
		slave.boobsMilk = 0;
	} else {
		r.push(induceLactation(slave));
	}

	r.push(`一旦 ${his} 的两个乳房都被彻底性交后，你就让 ${him} 去清理 ${himself}。`);
	App.Events.addParagraph(node, r);
	return node;
};
