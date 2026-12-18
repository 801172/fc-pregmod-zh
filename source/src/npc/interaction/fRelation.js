App.Interact.fRelationChoosePartner = class extends App.Interact.BaseChoosePartnerRenderer {
	constructor(slave) {
		super(slave);
		this.intro = `${this.slave.slaveName}有几位亲戚可供选择；挑一位来开始三人行。`;
		this.execute = App.Interact.fRelation;
	}

	eligible(candidate) {
		return isSlaveAvailable(candidate) && areRelated(this.slave, candidate);
	}

	renderDetail(candidate, container) {
		if (canImpreg(this.slave, candidate) || canImpreg(candidate, this.slave)) {
			App.UI.DOM.appendNewElement("span", container, ` Pregnancy risk`, ["green"]);
		}
	}
};

/**
 * @param {FC.SlaveState} slave - slave to fuck with partner.
 * @param {FC.SlaveState} partner - partner to fuck slave with. Must be a close relative or relationship target of slave.
 * @returns {ContainerT}
 */
App.Interact.fRelation = function(slave, partner) {
	const r = new SpacedTextAccumulator();

	const {
		He, His,
		he, his, him, girl, daughter
	} = getPronouns(slave);
	const {title: Master} = getEnunciation(slave);

	let activeSlaveRel;
	let partnerRel;
	if (areRelated(slave, partner)) {
		activeSlaveRel = relativeTerm(partner, slave);
		partnerRel = relativeTerm(slave, partner);
	} else if (partner.ID === slave.relationshipTarget) {
		switch (slave.relationship) {
			case 1:
				activeSlaveRel = "friend";
				partnerRel = "friend";
				break;
			case 2:
				activeSlaveRel = "best friend";
				partnerRel = "best friend";
				break;
			case 3:
				activeSlaveRel = "friend with benefits";
				partnerRel = "friend with benefits";
				break;
			case 4:
				activeSlaveRel = "lover";
				partnerRel = "lover";
				break;
			case 5:
				activeSlaveRel = "slave wife";
				partnerRel = "slave wife";
				break;
		}
	} else {
		throw new Error(`fRelation的无效伙伴：主${slave ? slave.ID : "undefined"}，伙伴${partner ? partner.ID : "undefined"}。`);
	}
	const {
		He: He2,
		he: he2, his: his2, him: him2, himself: himself2, daughter: daughter2
	} = getPronouns(partner);

	r.push(
		`You call both`,
		App.UI.DOM.slaveDescriptionDialog(slave, slave.slaveName),
		`and`,
		App.UI.DOM.slaveDescriptionDialog(partner, partner.slaveName),
		`to your office.`
	);
	if (canMove(slave) && canMove(partner) && (slave.devotion > 50 && partner.devotion > 50) && canPenetrate(slave) && canPenetrate(partner) && (partner.anus > 0 && slave.anus > 0 && V.PC.dick !== 0)) {
		r.push(`有三根硬邦邦的肉棒可用。既然${slave.slaveName}已经在你的办公室里，${he}在下面。${He}躺在地板上，张开${his}`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`臀部之间，放松了 ${his} 的肛门，然后恳求 ${his} ${partnerRel} 从后面插入 ${him}。${partner.slaveName} 依言而行，将 ${his2} 的阴茎滑入 ${his2} ${activeSlaveRel} 的肛门。${He2} 然后停下来，等着你反过来从后面插入 ${him2}。这种方式虽然不太方便，但至少不常见。${partner.slaveName} 一边进行着性行为，一边被插入，率先进入 ${his2} ${activeSlaveRel} 的直肠。他们交换位置，让 ${slave.slaveName} 在中间轮到自己，而你则最后进入 ${slave.slaveName} 已经被精液浸湿的洞口。`);

		seX(slave, "anal", partner, "penetrative", 2);
		seX(slave, "penetrative", partner, "anal", 2);
	} else if (partner.devotion - slave.devotion > 20 && partner.devotion <= 50) {
		r.push(`${partner.slaveName}对此比${slave.slaveName}准备得充分得多，也愿意得多，所以`);
		if (V.PC.dick === 0) {
			r.push(`一边戴上假阳具，`);
		}
		r.push(`你让${him2}坐在沙发上，让${slave.slaveName}坐在${his2}的腿上，面对${him2}。在这个位置上，${partner.slaveName}可以绕到后面，把${his2}的${activeSlaveRel}分开`);
		if (V.seeRace === 1) {
			r.push(`${partner.race}`);
		}
		r.push(`把臀部献给${him}，同时全程控制${him}，以防${he}对此有所犹豫。${slave.slaveName}知道${he}已无处可逃，便让${his} ${partnerRel}把${his}的屁股掰开，好让你使用${him}。两人面对面，不难看出${slave.slaveName}正狠狠瞪着${partner.slaveName}。你奖励${partner.slaveName}的${his2}顺从，并惩罚${slave.slaveName}的${his}抗拒，强迫${him}为${partner.slaveName}口交，而你则继续享用${slave.slaveName}。`);
		seX(slave, "oral", partner, "oral");
		r.push(VCheck.Both(slave, 1));
	} else if (slave.devotion - partner.devotion > 20 && partner.devotion <= 50) {
		r.push(`${slave.slaveName}比${partner.slaveName}更愿意也更准备好做这件事，所以`);
		if (V.PC.dick === 0) {
			r.push(`一边戴上假阳具，`);
		}
		r.push(`你让${him}坐在沙发上，让${partner.slaveName}坐在${his}的腿上，面对${him}。在这个位置上，${slave.slaveName}可以绕到后面，把${his}的${partnerRel}分开`);
		if (V.seeRace === 1) {
			r.push(`${partner.race}`);
		}
		r.push(`把臀部献给${him2}，同时全程控制${him2}，以防${he2}对此有所犹豫。${partner.slaveName}知道${he2}已无处可逃，便让${his2} ${activeSlaveRel}把${his2}的屁股掰开，好让你使用${him2}。两人面对面，不难看出${partner.slaveName}正狠狠瞪着${slave.slaveName}。你奖励${slave.slaveName}的${his}顺从，并惩罚${partner.slaveName}的${his2}抗拒，强迫${him2}吸吮${slave.slaveName}，而你则继续享用${partner.slaveName}。`);
		seX(slave, "oral", partner, "oral");
		r.push(VCheck.Partner(partner, 1));
	} else if (canMove(slave) && canMove(partner) && (slave.devotion > 50 && partner.devotion > 20 && hasAnyArms(slave) && ["mother", "father", "sole parent"].includes(activeSlaveRel))) {
		r.push(`${slave.slaveName} 在 ${he} 时朝你微微一笑`);
		if (canHear(slave)) {
			r.push(`hears`);
		} else {
			r.push(`learns`);
		}
		r.push(`你想fuck ${him} 和 ${his} ${daughter2} ${partner.slaveName}`);
		if (V.PC.dick === 0) {
			r.push(`and`);
			if (canSee(slave)) {
				r.push(`sees`);
			} else {
				r.push(`acknowledges`);
			}
			r.push(`your strap-on`);
		}
		r.addToLast(`.`);
		r.push(`On your direction, ${slave.slaveName} sits on the couch. When ${partner.slaveName} enters, ${his2} ${activeSlaveRel} spreads ${his} arms and tells ${him2} to sit on ${his} 膝上。 ${partner.slaveName} gets the idea and straddles ${him} so they're face to face. You take ${partner.slaveName} from behind; ${he2} gasps as ${he2} feels ${his2} ${activeSlaveRel}'s ${hasBothArms(partner) ? `hands` : `hand`}从正面刺激${him2}。他们毫无羞耻地热吻，而你则尽情享乐。当你结束后，${slave.slaveName}躺在沙发上，好让${partner.slaveName}骑乘${his}`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`脸。当${he}从${his}的${daughter2}湿漉漉的肛门里吸出精液时，${partner.slaveName}又用力地吸吮你。这次你想要更激烈的体验，于是你把自己插入年长的${slave.slaveName}。${partner.slaveName}从${slave.slaveName}的脸上移开，让${he2}提供${himself2}供你抚摸和揉捏，而你则用力地插入${slave.slaveName}。结束后，${partner.slaveName}回到${his2}的${activeSlaveRel}身边，给予${him}一些温柔的口交，而年长的奴隶则躺在那里筋疲力尽。`);
		seX(slave, "oral", partner, "oral", 2);
		r.push(VCheck.Both(slave, 1));
		r.push(VCheck.Partner(partner, 1));
	} else if (canMove(slave) && canMove(partner) && (slave.devotion > 50 && partner.devotion > 20 && ["daughter", "son"].includes(activeSlaveRel))) {
		r.push(`${slave.slaveName}在${he}时很热情`);
		if (canHear(slave)) {
			r.push(`hears`);
		} else {
			r.push(`notices`);
		}
		r.push(`你命令 ${partner.slaveName} 过来。${His} 对性奴生活的彻底沉浸显然激发出一种愿意与 ${his} ${partnerRel} 非常亲近的意愿。你`);
		if (V.PC.dick === 0) {
			r.push(`don a strap-on,`);
		}
		r.push(`躺在地上，让${partner.slaveName}骑在你身上。${He2}服从了，发现${his2} ${daughter} ${slave.slaveName}`);
		if (partner.dick > 0) {
			r.push(`抚摸着${his2}的阴茎，同时${he2}在骑乘${his2}`);
			if (V.seeRace === 1) {
				r.push(slave.race);
			}
			r.push(`臀部上下运动着你的阴茎。`);
		} else {
			r.push(`舔舐 ${his2} 的肛门，同时 ${he2} 在 ${himself2} 上下起伏地摩擦你的阴茎。`);
		}
		r.push(`你对${partner.slaveName}的`);
		if (partner.physicalAge >= 24) {
			r.push(`mature`);
		} else {
			r.push(`surprisingly young`);
		}
		r.push(`身体是焦点。${He2}发现${himself2}陷入性快感与堕落的迷雾中，呻吟着、脸红着，当你的`);
		if (V.PC.dick === 0) {
			r.push(`穿戴式假阳具与手指`);
		} else {
			r.push(`cock`);
		}
		r.push(`而${slave.slaveName}的嘴在${his2}的身体上游走。当你在${his2}里结束时`);
		if (partner.dick > 0) {
			r.push(`混蛋，${his2} ${daughter}急切地对${his} ${partnerRel}那被狠狠操过、充满精液的屁股献上殷勤。`);
		} else {
			r.push(` pussy, ${his2} ${daughter} 急忙去关注 ${his} ${partnerRel} 那被狠狠操过、充满精液的阴道。`);
		}
		seX(slave, "oral", partner, "oral", 2);
		r.push(VCheck.Partner(partner, 1));
	} else if (canDoVaginal(slave) && canDoVaginal(partner) && canMove(slave) && canMove(partner) && (slave.devotion > 50 && partner.devotion > 50 && ["twin brother", "twin sister"].includes(activeSlaveRel))) {
		r.push(`${slave.slaveName}`);
		r.push(`和 ${partner.slaveName} 这样的性奴隶如此投入，以至于他们早已失去了对伴侣关系的任何犹豫，通常以一种身体可以互换的方式对待性行为。（这意味着他们几乎从不自慰，而是更喜欢彼此发生关系。）他们嬉笑着亲吻彼此，然后跪在你的椅子前，同时给你口交，努力展现他们的对称性。他们亲吻着你的`);
		if (V.PC.dick === 0) {
			r.push(`pussy,`);
		} else {
			r.push(`阴茎，用嘴唇完全包裹住你`);
		}
		r.push(`每侧一个。然后它们跳上你的桌子，把它们的`);
		if (slave.dick > 0 && partner.dick > 0) {
			r.push(`cocks`);
		} else if (slave.dick > 0 || partner.dick > 0) {
			r.push(`cock and pussy`);
		} else {
			r.push(`pussies`);
		}
		r.push(`彼此相抵${(V.PC.dick === 0) ? ` while you don a strap-on` : ``}，他们张开双腿，将一切都献给你。你在两人之间来回换着使用，没被你插入的那个双胞胎则贴着正被你插入的那个摩擦、蹭动，直到${partner.slaveName}和${slave.slaveName}都躺在桌子${(V.PC.dick !== 0) ? ` with cum dripping out of them` : ``}, making out tiredly.`);
		seX(slave, "oral", partner, "oral");
		r.push(VCheck.Both(slave, 1));
		r.push(VCheck.Partner(partner, 1));
	} else if (canMove(slave) && canMove(partner) && (slave.devotion > 50 && partner.devotion > 20 && ["sister", "brother", "half-sister", "half-brother", "twin sister", "twin brother"].includes(activeSlaveRel))) {
		r.push(`你叫${slave.slaveName}的${partnerRel} ${partner.slaveName}进来，准备进行一些乱伦的娱乐，但你没理由等${him2}。当${he2}到达时，它来到`);

		if (canSee(partner)) {
			r.push(`sight`);
		} else {
			r.push(`scene`);
		}
		r.push(`${slave.slaveName}坐在`);
		if (canDoVaginal(slave) || canDoAnal(slave)) {
			r.push(`与${his}同坐沙发 ${hasBothLegs(slave) ? `legs` : `leg`} spread with you`);
			if (canDoVaginal(slave)) {
				r.push(`温柔地 fucking ${his} 的阴道`);
			} else {
				r.push(`using ${his} asshole`);
			}
			if (V.PC.dick === 0) {
				r.push(`with a strap-on`);
			}
			r.addToLast(`. You pull out`);
		} else {
			r.push(`floor with`);
			if (V.PC.dick === 0) {
				r.push(`${his} 的脸埋在你的阴道里。你抽离出来`);
			} else if (canPenetrateThroat(V.PC)) {
				r.push(`你的阴茎深入${his}的喉咙。你抽出来`);
			} else {
				r.push(`你的阴茎在${his}嘴里。你抽出来`);
			}
		}
		r.push(`并命令${partner.slaveName}为${his2} ${activeSlaveRel}口交。${He2}在被绑成大字型的奴隶${girl}面前跪下开始工作。在看了${slave.slaveName}享受了一会儿之后，你走到忙碌的${partner.slaveName}背后，把${him2}拉到一个合适的位置，这样你可以在${him2}被${he2}吸吮的同时进行性交。经过几次冲刺后，${slave.slaveName}的眼睛向后翻`);

		if (slave.voice === 0 || slave.accent >= 3) {
			r.push(`${He} 打手势表示，当你让 ${his} ${partnerRel} 对着 ${him} 呻吟时，感觉真的很舒服。`);
		} else {
			r.push(
				Spoken(slave, `"Oh ${Master},"`),
				`${he} squeals,`,
				Spoken(slave, `"当你让${him2}在我耳边呻吟时，感觉真是太棒了！"`)
			);
			seX(slave, "oral", partner, "oral");
			r.push(VCheck.Both(slave, 1));
			r.push(VCheck.Partner(partner, 1));
		}
	} else if (["daughter", "son", "father", "mother", "sole parent", "half-sister", "half-brother", "sister", "brother", "twin brother", "twin sister"].includes(activeSlaveRel)) {
		r.push(`由于他们两人无法热情地表演乱伦三人行，你干脆让${slave.slaveName}和${partner.slaveName}并排躺在你桌旁的沙发上，`);
		if (V.PC.dick === 0) {
			r.push(`don a strap-on,`);
		}
		r.push(`and fuck`);
		if (V.seeRace === 1) {
			r.push(`${slave.race} holes`);
		}
		r.push(`随心所欲。每当一个洞开始让你感到厌倦，你只需换另一个。${slave.slaveName}努力忽视${he}在${his} ${partnerRel}旁边被fuck的事实，而${partner.slaveName}假装插进${him2}的cock并不来自${his2} ${activeSlaveRel}的fuckhole。`);
		r.push(VCheck.Both(slave, 1));
		r.push(VCheck.Partner(partner, 1));
	} else if (
		(activeSlaveRel === "friend" || activeSlaveRel === "best friend") &&
		slave.devotion > 20 &&
		partner.devotion > 20
	) {
		r.push(`${slave.slaveName} 和 ${partner.slaveName} 在你书桌旁的沙发上并排坐好`);
		if (V.PC.dick === 0) {
			r.push(`一边戴上假阳具，`);
		}
		r.push(`并提供她们的洞穴。她们只是朋友，但她们是性奴，她们并不觉得与你一起享受性爱有什么不对。她们轮流地感受到一根从朋友身体中传递到她们体内的温暖而湿润的阴茎，她们不断发出咯咯的笑声、喘息声和微笑。她们尽自己最大的努力帮助彼此表现良好，必要时甚至会手动刺激她们的朋友${(V.PC.boobs >= 300 || V.PC.title === 0) ? ` 然后转过身来，对你的乳头百般爱抚` : ``}.`);
		r.push(VCheck.Both(slave, 1));
		r.push(VCheck.Partner(partner, 1));
	} else if (["friend with benefits", "lover", "slave wife"].includes(activeSlaveRel) && slave.devotion > 20 && partner.devotion > 20) {
		r.push(`${slave.slaveName}和${partner.slaveName}急切地退到沙发上，面对面摆好姿势，好一边亲热一边享受彼此的身体，而你则享受她们的身体。你决定不搞复杂的三人行，就只是`);
		if (V.PC.dick === 0) {
			r.push(`与……进行一点磨镜`);
		} else {
			r.push(`fuck`);
		}
		r.push(`无论你接下来选择哪个洞穴。他们很少中断亲密的接吻，两人在沙发上形成一个充满各种有趣部位的爱的实体。他们是性奴隶，你正在fuck他们，但他们也是彼此非常舒适的恋人，`);
		if (hasBothArms(slave) && hasBothArms(partner)) {
			r.push(`arms,`);
		} else if ((hasAnyArms(slave) && hasAnyArms(partner))) {
			r.push(`embrace,`);
		} else {
			r.push(`presence,`);
		}
		r.push(`亲吻、互相抚摸，还有`);
		if (V.PC.dick === 0) {
			r.push(`享受你对阴道的爱抚。`);
		} else {
			r.push(`taking your dick.`);
		}
		r.push(VCheck.Both(slave, 1));
		r.push(VCheck.Partner(partner, 1));
	} else {
		r.push(`由于他们之间无法热情地进行三人行，你只是将${slave.slaveName}和${partner.slaveName}并排放在你书桌旁边的沙发上，然后进行性行为`);
		if (V.seeRace === 1) {
			r.push(`${slave.race} holes`);
		}
		r.push(`随心所欲。每当一个洞开始让你感到厌倦，你只需换另一个。${slave.slaveName}努力忽视${he}在${his} ${partnerRel}旁边被fuck的事实，而${partner.slaveName}假装`);
		if (V.PC.dick === 0) {
			r.push(`strap-on`);
		} else {
			r.push(`cock`);
		}
		r.push(`被塞进${him2}的不是光滑的，而是来自${his2}${activeSlaveRel}的阴道。`);
		r.push(VCheck.Both(slave, 1));
		r.push(VCheck.Partner(partner, 1));
	}

	r.toParagraph();
	return r.container();
};
