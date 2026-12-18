/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fMaternitySwing = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He,
		he, his, him, himself
	} = getPronouns(slave);

	slave.partners.add(SID.PC);

	r.push(`你叫来${him}，将${him}钩进办公室里内置的强化丝绸孕妇吊床中，然后将${him}抬起来，以便你玩弄${his}那超产的身躯。一旦你将${him}正确地安置在${his}`);
	if (slave.boobs >= 20000) {
		r.push(`obscenely bloated boobs`);
	} else if (Math.floor(slave.boobsImplant/slave.boobs) >= .60) {
		r.push(`augmented balloon boobies`);
	} else if (slave.boobs >= 3000) {
		r.push(`enormous breasts`);
	} else {
		r.push(`cute tits`);
	}
	r.push(`and`);
	if (slave.bellyPreg >= 1000000) {
		r.push(`大得离谱、塞满胎儿的肚子`);
	} else if (slave.bellyPreg >= 750000) {
		r.push(`如山般隆起、塞满婴儿的肚子`);
	} else if (slave.bellyPreg >= 600000) {
		r.push(`因胎儿而膨胀的巨大子宫`);
	} else {
		r.push(`massive belly`);
	}
	r.push(`悬挂在你办公室的地板上方，你将注意力转向了${his}那成熟的隆起。你用舌头沿着${his}鼓胀的肚脐凸起滑动，亲吻着${his}丰腴的腹部曲线，一路来到${his}的胸部，以便吮吸${his} ${slave.nipples}的乳头。${He}在${his}的束缚中扭动着身体，`);
	if (slave.devotion > 95) {
		if (canTalk(slave)) {
			r.push(`恳求你快点 fuck ${him}。`);
		} else {
			r.push(`含糊地呻吟着，显然非常渴望你去强奸 ${him}。`);
		}
	} else if (slave.trust < -20 && slave.devotion > -10) {
		r.push(`带着几乎无法抑制的情欲呻吟。`);
	} else {
		r.push(`在情欲与恐惧中呻吟。`);
	}
	r.push(`你绑上自己定制版本的装置，然后抬高身体，以便`);
	if (V.PC.dick !== 0) {
		r.push(`your dick`);
	} else {
		r.push(`装置内置的穿戴式假阳具`);
	}
	r.push(`正处在绝佳角度，足以驱使你自己和你的`);
	if (slave.bellyPreg >= 600000) {
		r.push(`brood-slave`);
	} else {
		r.push(`glorified belly-balloon`);
	}
	r.push(`进入一系列相互的高潮，伴随着真正惊人的空中性爱。`);
	if (canDoVaginal(slave)) {
		r.push(VCheck.Vaginal(slave, 1));
	} else {
		r.push(VCheck.Anal(slave, 1));
	}
	r.push(`当你猛干${him}时，${his}肿胀的身体在半空中晃动的景象百看不厌，`);
	if (slave.devotion > 95) {
		r.push(`而且${he}似乎也很享受你的服侍。`);
	} else if (slave.trust < -20 && slave.devotion > -10) {
		r.push(`而到这次结束的时候，${he}似乎也很享受${himself}。`);
	} else {
		r.push(`而看到 ${his} 丑陋的泪水从 ${his} 脸上滚落，一直落到下方远处的地面，真是天大的额外收获。`);
	}
	r.push(`一旦完成，你将${him}从${his}的束缚中释放出来，并让${him}被带走清理${himself}，然后再回到${his}的职责中。`);
	App.Events.addParagraph(node, r);
	return node;
};
