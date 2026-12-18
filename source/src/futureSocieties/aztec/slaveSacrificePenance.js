// cSpell:ignore temazcal

/** @param {FC.SlaveState} sacrifice */
App.UI.SlaveInteract.aztecSlaveSacrificePenance = function(sacrifice) {
	const frag = new DocumentFragment();
	let r = [];

	const {
		He, His,
		he, his, him, himself
	} = getPronouns(sacrifice);
	const {title: Master, say: say} = getEnunciation(sacrifice);

	const activeSlaveRepSacrifice = repGainSacrifice(sacrifice, V.arcologies[0]);

	r.push(`你告知${sacrifice.slaveName}，${he}已被选中参加向肉欲、放纵与性释放之神索奇克特萨尔献祭的仪式。`);
	if (sacrifice.devotion > 50) {
		if (!canTalk(sacrifice)) {
			r.push(`${He} 想到要为女神受苦，显得很兴奋。`);
		} else if (sacrifice.fetishKnown === 1 && sacrifice.fetishStrength > 60 && sacrifice.fetish !== Fetish.NONE) {
			r.push(`${He} looks excited.`);
			r.push(Spoken(sacrifice, `"${Master}！能被选中我很荣幸！非常感谢你！"`));
			if (sacrifice.fetish === "masochist") {
				r.push(`${He} 兴奋得颤抖。`);
				r.push(Spoken(sacrifice, `“我是说，我知道我的痛苦会帮助喂养女神，我也愿意为了取悦她而承受很多痛苦，但如果我乐在其中，这还算牺牲吗？”`));
			} else if (sacrifice.fetish === "cumslut") {
				r.push(`${He} 犹豫着，面露担忧。`);
				r.push(Spoken(sacrifice, `“哦，众神啊，性净化会很可怕，但我愿意为女神承受这一切痛苦。”`));
			} else if (sacrifice.fetish === "humiliation") {
				r.push(`${He} 兴奋得颤抖。`);
				r.push(Spoken(sacrifice, `"我听说我受苦时所有人都能看到。我希望这场公开忏悔能让女神满意。"`));
			} else if (sacrifice.fetish === "buttslut") {
				r.push(`${He}`);
				if (canSee(sacrifice)) {
					r.push(`悲伤地看向地板。`);
				} else {
					r.push(`悲伤地向下歪了歪${his}的头。`);
				}
				r.push(Spoken(sacrifice, `"哦，诸神啊，这意味着我没法做肛交了。我希望索奇克查尔能对这番牺牲感到满意。"`));
			}
		} else {
			r.push(`${He} looks determined.`);
			r.push(Spoken(sacrifice, `"${Master}，我会尽力的。没有别的奴隶会比我为女神保持得更洁净。"`));
		}
	} else if (sacrifice.devotion > 20 || (sacrifice.devotion >= -20 && sacrifice.trust < -20 && sacrifice.trust >= -50)) {
		if (!canTalk(sacrifice)) {
			r.push(`${He} 想到要为女神受苦，显得小心翼翼。`);
		} else if (sacrifice.fetishKnown === 1 && sacrifice.fetishStrength > 60 && sacrifice.fetish !== Fetish.NONE) {
			r.push(`${He} 看起来既谨慎又兴奋。`);
			r.push(Spoken(sacrifice, `"${Master},`));
			if (sacrifice.fetish === Fetish.SUBMISSIVE) {
				r.push(Spoken(sacrifice, `我会遵从你的每一句话，做女神的好祭品。如果没有指示，我连眼睛都不会眨一下。`));
			} else if (sacrifice.fetish === "masochist") {
				r.push(
					Spoken(sacrifice, `牺牲会很艰难，对吧？整整一周都会很痛……"`),
					`${he} trails off.`
				);
			} else if (sacrifice.fetish === "cumslut") {
				r.push(
					Spoken(sacrifice, `这周没办法整天喝精液，真是太难了！`),
					`${his} 脸上浮现出悲伤的表情。`,
					Spoken(sacrifice, `"但我愿意为女神做这件事。"`)
				);
			} else if (sacrifice.fetish === "humiliation") {
				r.push(Spoken(sacrifice, `这是公开的献祭，对吧？我希望他们都能看看，要取悦女神得受多大的苦。"`));
			} else if (sacrifice.fetish === "buttslut") {
				r.push(
					Spoken(sacrifice, `我可怜的后穴，如此被冷落。我希望索奇克察尔会对这样艰难的牺牲感到满意。"`),
					`${He} 满怀期待地扭动着 ${his} 臀部。`
				);
			} else {
				r.push(
					Spoken(sacrifice, `我会尽我所能成为一个好的祭品，"`),
					`${he}说，试图摆出一副勇敢的面孔。然后，一半是对着${himself}，${he}用小声说道，`,
					Spoken(sacrifice, `"I can do this."`)
				);
			}
		} else if (sacrifice.sexualFlaw !== "none") {
			r.push(Spoken(sacrifice, `"Yes, ${Master},"`));
			r.push(`${he}顺从地${say}s。${He}犹豫着，看起来很担心。`);
			if (sacrifice.sexualFlaw === "hates oral") {
				r.push(
					Spoken(sacrifice, `“所以，一周内不能吸鸡巴，对吧？会很难熬，但为了取悦女神我会做到的。”`),
					`当 ${he} 以为你没在看时，${his} 脸上会露出一丝羞怯的微笑。`
				);
			} else if (sacrifice.sexualFlaw === "hates anal") {
				r.push(
					Spoken(sacrifice, `"所以，一周内不能让人把鸡巴插进我屁股，对吧？这会很难熬，但为了取悦女神，我会做的。"`),
					`当 ${he} 以为你没在看时，${his} 脸上会露出一丝羞怯的微笑。`
				);
			} else if (sacrifice.sexualFlaw === "shamefast") {
				r.push(
					Spoken(sacrifice, `“那块遮羞布看起来好小……”`),
					`${His} 脸红了，${he}结结巴巴。`
				);
			} else if (sacrifice.sexualFlaw === "repressed") {
				r.push(
					Spoken(sacrifice, `"所以，整整一周都不能做爱，对吧？这会很难熬，但为了取悦女神，我会做到的。"`),
					`当 ${he} 以为你没在看时，${his} 脸上会露出一丝羞怯的微笑。`
				);
			} else {
				r.push(
					`${He} 努力鼓起勇气。`,
					Spoken(sacrifice, `“${Master}，我会尽力做一个好的祭品。”随后，${he}半是对${himself}、半是自言自语地小声补充道，“我能做到的……”`)
				);
			}
		} else {
			r.push(
				`${He} 努力鼓起勇气。`,
				Spoken(sacrifice, `"${Master}，我会尽力做一个好的祭品。"`),
				`然后，${he}半对着${himself}，小声补充道，`,
				Spoken(sacrifice, `"I can do this..."`)
			);
		}
	} else if (sacrifice.devotion >= -50 && sacrifice.trust < -20) {
		if (!canTalk(sacrifice)) {
			r.push(`${He} 想到要为女神承受苦难，面露惧色。`);
		} else if (sacrifice.sexualFlaw !== "none") {
			r.push(
				`${He}似乎害怕即将发生的事，${his}的回答几乎只是低语，几乎是对${himself}说的，`,
				Spoken(sacrifice, `"Yes ${Master}..."`),
				`最终 ${he} 喘着气说出，`,
				Spoken(sacrifice, `"天哪，我会受好多好多苦的。"`)
			);
			if (["hates oral", "hates anal", "hates penetration"].includes(sacrifice.sexualFlaw)) {
				r.push(`${He} 明显在考虑违抗，但一想到无法拥有`);
				if (sacrifice.sexualFlaw === "hates oral") {
					r.push(`一根深入${his}喉咙的阴茎`);
				} else if (sacrifice.sexualFlaw === "hates anal") {
					r.push(`${his} butt filled`);
				} else if (sacrifice.sexualFlaw === "hates penetration") {
					r.push(`任何被鸡巴填满的洞`);
				}
				r.push(
					`整整一周似乎足以熬过你命令${him}去做的任何磨难。${he}颤抖着回答，`,
					Spoken(sacrifice, `"是的，${Master}，我会服从。"`)
				);
			} else if (sacrifice.sexualFlaw === "shamefast") {
				r.push(
					`${He} 突然哭了起来。`,
					Spoken(sacrifice, `"我将几乎赤裸地出现在所有人面前！"`)
				);
			} else if (sacrifice.sexualFlaw === "repressed") {
				r.push(
					`${his} 脸上露出灿烂的笑容。`,
					Spoken(sacrifice, `"我将被净化。我会为女神洗净自己……"`)
				);
			}
		} else {
			r.push(
				`${He} 尽 ${his} 最大努力控制 ${himself} 以避免惩罚。`,
				Spoken(sacrifice, `"${Master}，我会做的。我会为女神赎罪。"`),
				`${He} holds ${himself} together until you dismiss ${him}; as ${he} 转身离去，泪水迅速涌出， ${he} 差点撞上门框，在 ${his} way out${(canSee(sacrifice)) ? `, blinded with weeping` : ``}.`);
		}
	} else {
		if (canWalk(sacrifice)) {
			r.push(`${He} 勉强跑到离你办公桌一半的地方，然后${he}的`);
			if (S.Bodyguard) {
				r.push(`被${S.Bodyguard.slaveName}一臂拦倒。`);
			} else if (V.HeadGirlID !== 0) {
				r.push(`被${S.HeadGirl.slaveName}束缚着。`);
			} else {
				r.push(`被另一个更顺从的奴隶束缚着。`);
			}
			r.push(`当${he}被带离你的办公室时，${He}又踢又挣扎。到周末时，这就不重要了；${he}会又饿又欲火焚身，以至于抵抗会是${his}最不会想到的事。`);
		} else if (!canTalk(sacrifice)) {
			r.push(`一长串辱骂和名号朝你尖叫而来，没有一句特别好听。你的`);
			if (V.HeadGirlID !== 0) {
				r.push(`女主管 ${S.HeadGirl.slaveName}`);
			} else {
				r.push(`另一个更顺从的奴隶`);
			}
			r.push(`removes ${him} as ${he} continues ${his} 咆哮着，吐着口水，尽可能地反抗 ${he} can without limbs. By the end of the week, it won't matter; ${he}'会又饿又欲火焚身，抵抗将是最后才会想 ${his} 心思。`);
		} else {
			r.push(`${He}由于没有更好的方式表达${himself}，随即大发脾气。`);
			if (V.HeadGirlID !== 0) {
				r.push(S.HeadGirl.slaveName);
			} else {
				r.push(`另一名更顺从的奴隶`);
			}
			r.push(`removes ${him} as ${he} 继续挣扎，吐着口水，尽可能地反抗 ${he} can. By the end of the week, it won't matter; ${he}'会又饿又欲火焚身，抵抗将是最后才会想 ${his} 心思。`);
		}
	}

	App.Events.addParagraph(frag, r);
	r = [];

	const {hisU} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");
	r.push(`按照传统，${his}的身体净化将被用作向女神的赎罪，以试图偿还你弧形都市所获得的恩惠。首先，你的奴隶中会指定一人代表你作为${his}的主人，自愿将奴隶作为祭品献上，并在${he}接受赎罪过程期间负责照顾奴隶的健康。${sacrifice.slaveName}被彻底清洗，${his}全身涂满蓝色颜料，而${his}的嘴巴则涂满黑色颜料，作为对身为妓女的惩罚。`);
	/* Might need a clause here for other jobs besides "whore"*/
	r.push(`${He}已经习惯于夜晚供另一个将被献祭给夜空之神特斯卡特利波卡的奴隶性奴役。${He}的`);
	if (sacrifice.devotion > 20) {
		r.push(`整晚都被操得精疲力尽;`);
	} else {
		r.push(`被反复侵犯，整个夜晚都无法安宁；`);
	}
	r.push(`${his}的孔洞专供那名奴隶获得性满足，而那名奴隶很快将面临比${him}更黑暗的命运，以取悦诸神。`);
	if (canDoVaginal(sacrifice) && canDoAnal(sacrifice)) {
		actX(sacrifice, "vaginal", random(1, 2));
		actX(sacrifice, "anal", random(1, 2));
		actX(sacrifice, "oral", random(2, 6));
		if (sacrifice.vagina === 0 && sacrifice.anus === 0) {
			r.push(`${His} 向诸神献祭自然意味着献出 ${his} 的 <span class="lime">两处童贞。</span>`);
			sacrifice.vagina = 1;
			sacrifice.anus = 1;
		}
		if (canGetPregnant(sacrifice, !fertKnown(sacrifice)) && sacrifice.eggType === "human") {
			r.push(`${His} 的恋人努力 ${hisU} 将 ${hisU} 的种子深深植入 ${him}。${He} 很可能在昨晚之后怀孕了。`);
			r.push(knockMeUp(sacrifice, 70, 2, 0));
		}
	} else if (canDoVaginal(sacrifice)) {
		actX(sacrifice, "vaginal", random(1, 3));
		actX(sacrifice, "oral", random(2, 3));
		if (sacrifice.vagina === 0) {
			r.push(`${His}对诸神的献祭最终包含了<span class="lime">${his}的童贞。</span>`);
			sacrifice.vagina = 1;
		}
		if (canGetPregnant(sacrifice, !fertKnown(sacrifice)) && sacrifice.eggType === "human") {
			r.push(`${His} 的恋人努力 ${hisU} 将 ${hisU} 的种子深深植入 ${him}。${He} 很可能在昨晚之后怀孕了。`);
			r.push(knockMeUp(sacrifice, 70, 0, 0));
		}
	} else if (canDoAnal(sacrifice)) {
		actX(sacrifice, "anal", random(1, 3));
		actX(sacrifice, "oral", random(2, 3));
		if (sacrifice.anus === 0) {
			r.push(`${His} 对神的献祭最终包括了 <span class="lime"> 的 ${his} 肛门处女膜。</span>`);
			sacrifice.anus = 1;
		}
		if (canGetPregnant(sacrifice, !fertKnown(sacrifice)) && sacrifice.eggType === "human") {
			r.push(`${His} 的恋人努力 ${hisU} 将 ${hisU} 的种子深深植入 ${him}。${He} 很可能在昨晚之后怀孕了。`);
			r.push(knockMeUp(sacrifice, 70, 1, 0));
		}
	} else {
		actX(sacrifice, "oral", random(2, 6));
		r.push(`到第二天早上，${he}因为被灌进${his}喉咙的精液次数太多而恶心不已。幸运的是，催吐就足以让${him}为下一步做好准备。`);
	}

	App.Events.addParagraph(frag, r);
	r = [];

	r.push(`${He} 已为 ${his} 的公开忏悔做好准备。首先，${he} 被留在特马斯卡尔汗浴中蒸汗数小时，以去除前一夜的任何不洁，然后再一次被沐浴和涂绘。${He} 为这个场合特意打扮——`);
	if (sacrifice.sexualFlaw === "shamefast" || sacrifice.sexualFlaw === "repressed") {
		r.push(`一条短小的红色缠腰布和一条旨在防止任何禁忌自慰的贞洁带，尽可能少地遮盖${his}的下半身。这种装束装饰着长长的红色丝绸流苏，随着${he}的行走而摆动。${His}的胸部裸露，除了在${his}的乳头上覆盖着一对金色的乳贴，由三条蓝色的链条连接，呈瀑布状悬挂。`);
	} else {
		r.push(`一条特别诱人的红色腰布覆盖着${his}的下身，同时隐藏着将阻止任何禁忌自慰的贞操带。${His}的胸部几乎裸露，只有一条装饰着羽毛、黄金和花朵的大项链。`);
	}
	r.push(`最后，${his}的头上装饰着一大簇羽毛冠，颜色是女神的色彩。`);

	App.Events.addParagraph(frag, r);
	r = [];

	r.push(`你与${sacrifice.slaveName}一起带领队伍穿过生态建筑的大厅，`);
	if (sacrifice.devotion > 20) {
		r.push(`proudly facing destiny,`);
	} else {
		r.push(`被束缚着哭泣，而${he}试图反抗，`);
	}
	r.push(`随后是鼓声和笛声，${his}的看护者跟在最后。最终，你们来到生态建筑最大广场的中心，那里`);
	if (activeSlaveRepSacrifice <= 0) {
		r.push(`你发现没人在乎${his}的忏悔。${He}会被讲给任何愿意听的人`);
	} else if (activeSlaveRepSacrifice < 10) {
		r.push(`几名旁观者聚集起来观看${his}的禁闭。${He}被展示给围观者`);
	} else if (activeSlaveRepSacrifice < 100) {
		r.push(`一小群人聚集起来观看${his}的收容仪式。${He}被展示给人群`);
	} else {
		r.push(`一大群人聚集起来，急切地观看${his}的收押。${He}被展示给兴奋的人群`);
	}
	r.push(`作为祭品，并且是`);
	if (sacrifice.devotion > 20) {
		r.push(`helped`);
	} else {
		r.push(`pushed`);
	}
	r.push(`进入一个金光闪闪的笼子，刚好足够${him}容纳。一旦进入，${him}会被注射大量春药，然后大门被锁上。在${his}为期一周的忏悔期间，${he}将被严格限制在春药的饮食中，以保持${him}的兴奋但无法射精，同时还会饮用一种特别调配的香料茶以防止脱水，还要保持持续的警戒，每晚只能睡上几个小时。`);

	App.Events.addParagraph(frag, r);
	r = [];
	if (sacrifice.devotion > 50) {
		r.push(`随着一周的开始，${he}自豪地履行着${his}的职责。${He}努力克制触摸${himself}的冲动，只在${he}需要时才饮酒，并尽${his}最大努力让${himself}保持纯洁，以献给女神。`);

		if (sacrifice.fetishKnown === 1 && sacrifice.fetishStrength > 60 && sacrifice.fetish !== Fetish.NONE) {
			if (sacrifice.fetish === Fetish.SUBMISSIVE) {
				r.push(`${He} 确保随时准备好接受任何指令，并且很明显 ${he} 很享受这种状态。随着这一周的推进，${his} 性压抑的迹象变得越来越明显。然而，${he} 看起来享受着抵抗欲望的挣扎，因为 ${he} 受到了严格的命令，不得触碰 ${himself}。每当负责喂养 ${him} 或者更换 ${his} 激情药的奴隶命令 ${him} 靠近时，${his} 的身体都会因充满欲望的愉悦而颤抖。每当 ${He} 被命令醒来或睡觉时，${he} 都会发出淫荡的呻吟。到这一周结束时，${he} 为了保持站立而努力挣扎，几乎因欲望和饥饿而变得神志模糊。${He} 被告知要保持原状`);
				if (hasBothLegs(sacrifice)) {
					r.push(`on ${his} feet,`);
				} else {
					r.push(`standing,`);
				}
				r.push(`但令${his}十分懊恼的是，疲惫常常把${him}带到`);
				if (hasBothLegs(sacrifice)) {
					r.push(`${his} knees.`);
				} else {
					r.push(`the floor.`);
				}
			} else if (sacrifice.fetish === "masochist") {
				r.push(`${He} 看起来享受着 ${his} 为 ${him} 所付出的痛苦。随着这一周的推进，经常可以看到 ${him} 咬牙呻吟，表现出一些似乎与 ${his} 体内大量情欲药无关的愉悦迹象。不久之后，${he} 开始更加频繁地昏倒，因为 ${he} 拒绝甚至喝下茶来保持 ${him} 的水分，完全避免任何睡眠。专门指定负责 ${his} 照顾的奴隶需要每隔几小时强迫 ${him} 喝水，以避免因脱水而死亡。${He} 看起来享受着额外的虐待，甚至努力让 ${him} 体内保留尽可能少的液体。到这一周结束时，${he} 需要不断被重新唤醒以完成 ${his} 的惩罚，而这一过程 ${he} 看起来似乎也享受着。`);
			} else if (sacrifice.fetish === "cumslut") {
				r.push(`${He} 经常被人看到哭泣，拼命抗拒着想要触摸 ${himself} 的剧痛般的冲动。由于催情药的作用，${his} 上的颜料`);
				if (hasAnyLegs(sacrifice)) {
					r.push(`${hasBothLegs(sacrifice) ? "thighs" : "thigh"}的内侧`);
				} else {
					r.push(`crotch`);
				}
				r.push(`一直湿漉漉的，不断滴落到笼子地板上。随着这一周过去，${his} 的呜咽声愈发频繁，${his} 的身体因情欲而越来越剧烈地抽搐。${he} 穿着的缠腰布一直湿透，因为`);
				if (hasBothLegs(sacrifice)) {
					r.push(`are ${his} 双腿。`);
				} else {
					r.push(`是${his}下半身的大部分。`);
				}
				r.push(`常见的是看到${him}向女神祈求力量，但当${him}得不到任何缓解时，${him}便会泪流满面，甚至在夜里哭着${himself}入睡，几个小时后又会被唤醒。由于${his}持续的哭泣和润滑，${he}需要更频繁地补充水分。到周末时，${his}的身体已拒绝再流失更多液体，但这并未阻止${him}继续哭泣，无法动弹地躺在${his}干涸的兴奋中，地板上，只有${his}欲望横流的身体痉挛和被派来为${him}取更多茶水的奴隶，以防止${him}因脱水而倒下。`);
			} else if (sacrifice.fetish === "humiliation") {
				r.push(`${He} seems to enjoy all the attention ${he} receives as ${he} 试图抗拒触碰的冲动 ${himself}. ${He} takes special care to show how degrading the whole process can be. It is common to see ${him} 享受每一次重新涂抹催情剂，并且当 ${he} needs to be awoken. Often, ${he} refuses to drink the tea, hoping the time comes that ${he} will be forced to drink it. As the week progresses and the signs of discomfort become more obvious, ${he} 为值班奴隶试图强迫的行为感到欣喜 ${him} to drink ${his} tea and the way ${he}'s只睡了几个小时就醒了。 ${His} 身体明显表现出缺乏食物、睡眠和性的迹象，且随着日子一天天过去而愈发严重; ${he} shows no shame with displaying ${his} lack of inner strength. By the end of the week, ${he} can't stand up and remains on the floor of the cage, enjoying the soak in ${his} 自己的性液，并节省下仅剩的一点体力 ${he} has left to make ${his} waterings thoroughly humiliating.`);
			} else if (sacrifice.fetish === "buttslut") {
				r.push(`${He} tries to keep ${his} butt away from the bars of the cage to avoid any possible stimulation of it. As the week progresses, it is common to see ${him} trying to remain immobile as ${his} body shakes and twitches with lust; 柔软织物持续刺激着 ${his} butt, every shift of ${his} 重量，甚至空气的轻抚，都仿佛要驱使他 ${him} into a frenzy. The lack of food, sexual release and sleep wears ${his} will down as ${he}'s often ordered back`);
				if (hasBothLegs(sacrifice)) {
					r.push(`to ${his} feet`);
				} else {
					r.push(`成站立姿势`);
				}
				r.push(`因为${he}坚持坐下，希望${his}的屁股发麻。到本周末，${he}仍待在笼子地板上，坐在${his}的一侧，尽${he}所能保持不动，只有偶尔的抽搐以及喝水和翻身的需求才打破这份静止。`);
			} else if (sacrifice.fetish === "boobs") {
				r.push(`${He} 试图转移${himself}的注意力，使其忽略项链强加在${his}敏感部位的持续刺激`);
				if (sacrifice.boobs >= 300) {
					r.push(`乳房。`);
				} else {
					r.push(`胸口。`);
				}
				r.push(`${He}可以被看到不断与想要拨弄${his}乳头的冲动作斗争，每次兴奋剂被注入到${his}的身体时。随着这一周的过去，食物和睡眠的缺乏似乎分散了${him}的注意力，使${him}停止了抓着笼子栏杆以避免因${his}乳房受到刺激而射精的行为。${He}在${his}睡觉时需要被持续监视以确保`);
				if (hasAnyArms(sacrifice)) {
					r.push(`${his}`);
					if (hasBothArms(sacrifice)) {
						r.push(`hands don't`);
					} else {
						r.push(`hand doesn't`);
					}
					r.push(`slip under`);
				} else {
					r.push(`${he}不会戏弄`);
				}
				r.push(`${his}的项链。到这周结束时，${he}仍躺在${his}笼子的地板上，无法移动，由于缺乏食物、睡眠和性释放。${His}的乳头因${his}身体内的兴奋剂而痛苦地勃起。`);
			} else {
				r.push(`${He}尽力完成${his}的献祭，尽${he}所能为女神保持${himself}的纯洁。${He}尽${his}所能服从每一条指令。可以看见${He}不断克制触碰${himself}的冲动，因催情剂引发的难以承受的欲望而颤抖呻吟。${He}只在被吩咐时才喝水；当${he}认为${he}还能再坚持一会儿时，${he}会礼貌地拒绝。随着一周过去，${his}的身体愈发频繁地颤抖抽动，因为${he}正竭力抵御催情剂不断累积的效果。${He}尽量保持不动，以减少柔软布料或${his}胸前项链带来的额外刺激，但有时${he}会在${his}力气动摇时突然大哭。${he}所面对的互动只有提醒补充水分、施加更多催情剂以及${his}的睡眠剥夺。到周末时，${he}几乎站不起来，常常待在笼子地板上，被${his}自己的绝望浸透。`);
			}
		} else {
			r.push(`${He}尽力完成${his}的献祭，尽${he}所能为女神保持${himself}的纯洁。${He}尽${his}所能服从每一条指令。可以看见${He}不断克制触碰${himself}的冲动，因催情剂引发的难以承受的欲望而颤抖呻吟。${He}只在被吩咐时才喝水；当${he}认为${he}还能再坚持一会儿时，${he}会礼貌地拒绝。随着一周过去，${his}的身体愈发频繁地颤抖抽动，因为${he}正竭力抵御催情剂不断累积的效果。${He}尽量保持不动，以减少柔软布料或${his}胸前项链带来的额外刺激，但有时${he}会在${his}力气动摇时突然大哭。${he}所面对的互动只有提醒补充水分、施加更多催情剂以及${his}的睡眠剥夺。到周末时，${he}几乎站不起来，常常待在笼子地板上，被${his}自己的绝望浸透。`);
		}
	} else if (sacrifice.devotion > 20 || (sacrifice.devotion >= -20 && sacrifice.trust < -20 && sacrifice.trust >= -50)) {
		r.push(`当这一周开始时，${he} 尽力履行 ${his} 的职责。${He} 抗拒想要触碰 ${himself} 的冲动，只在 ${he} 需要时才饮酒，并努力保持 ${himself} 的纯洁以取悦女神。`);

		if (sacrifice.fetishKnown === 1 && sacrifice.fetishStrength > 60 && sacrifice.fetish !== Fetish.NONE) {
			if (sacrifice.fetish === Fetish.SUBMISSIVE) {
				r.push(`${He} 确保自己随时准备好接受 ${he} 可能下达的任何命令，并且很明显，每次 ${he} 被要求做某事时，${he} 都很享受。随着这一周的推进，${he} 发现 ${himself} 已经接近 ${his} 承受能力的极限。尽管 ${he} 尽力`);
				if (hasAnyArms(sacrifice)) {
					r.push(`让${his}的${hasBothArms(sacrifice) ? "hands" : "hand"}保持在${himself}，`);
				} else {
					r.push(`stay calm,`);
				}
				r.push(
					`${his} 的性压抑最终取得了胜利，${he} 焦急地试图自慰，却发现自己无论如何都无法突破 ${him} 的贞操带。${He} 感到沮丧和羞耻，无法完成 ${his} 的命令。随着时间的推移，${his} 身体上性压抑的迹象越来越明显，常常可以看到 ${him} 不断重复这一行为。`,
					Spoken(sacrifice, `"${Master} 告诉我‘不允许自慰’"`),
					`一遍又一遍，当${he}把${his}重心从`
				);
				if (hasBothLegs(sacrifice)) {
					r.push(`foot to foot.`);
				} else {
					r.push(`side to side.`);
				}
				r.push(`似乎唯一能让 ${him} 闭嘴的，是当 ${he} 被命令靠近来喝、续上 ${his} 剂量的催情药，或是被命令准备睡觉的时候。一旦 ${he}`);
				if (canHear(sacrifice)) {
					r.push(`hears`);
				} else if (canSee(sacrifice)) {
					r.push(`sees`);
				} else {
					r.push(`recognizes`);
				}
				r.push(`命令一下，${his}的身体抽动起来，还能听到一声轻柔的呻吟。到周末时，${he}几乎神志恍惚，仍挣扎着保持站立，因为${he}被告知要保持`);
				if (hasBothLegs(sacrifice)) {
					r.push(`on ${his} feet`);
				} else {
					r.push(`standing`);
				}
				r.push(`但疲惫的迹象常常让 ${him} 达到`);
				if (hasBothLegs(sacrifice)) {
					r.push(`${his} knees.`);
				} else {
					r.push(`the floor.`);
				}
				r.push(`有时${he}试图抚摸${himself}的那里，却因${he}做不到而痛哭起来。`);
			} else if (sacrifice.fetish === "masochist") {
				r.push(`${He} 看起来享受着 ${his} 为 ${him} 所承受的痛苦。在这一周里，经常可以看到 ${his} 咬牙忍受并表现出一些似乎与大量春药在 ${him} 体内流动无关的愉悦迹象。每次注射到 ${his} 身体上的药物，${he} 都会发出喘息声并向前挺动，享受着 ${his} 肿胀的痛苦。`);
				if (sacrifice.dick !== 0) {
					r.push(`dick`);
				} else if (sacrifice.vagina > -1) {
					r.push(`pussy lips`);
				}
				r.push(`在 ${his} 的贞操带内剧烈跳动。随着这一周的推进，${he} 开始频繁昏厥，因为 ${he} 拒绝甚至喝下能保持 ${him} 水分的茶，也不愿睡觉，而是选择专注于持续被激发的痛苦。作为预防措施，其他方法被用来保持 ${him} 的水分，以避免因被迫每隔几小时就必须喝水而带来的愉悦感，因为 ${he} 被多次发现试图从这种状态中解脱。到这一周结束时，${he} 需要不断被唤醒以完成 ${his} 的守夜任务，当 ${he} 恢复意识时，${his} 身体上的疲惫和痛苦感便席卷了 ${him}。`);
			} else if (sacrifice.fetish === "cumslut") {
				r.push(`/*需要完全重写*/`);
				r.push(`起初，${he}似乎已经接受了在${his}的忏悔期间完全不会射精的事实。不久之后，${his}的决心似乎消失了，${he}可以被看到不停地哭泣，试图抵抗那种难以忍受的想要触碰${himself}的欲望，但尝试通过贞洁带自慰却失败了。由于${his}体内含有兴奋剂，${his}内侧的涂料`);
				if (hasBothLegs(sacrifice)) {
					r.push(`legs`);
				} else {
					r.push(`hips`);
				}
				r.push(`似乎一直湿润并不断滴入笼子中，而${he}似乎享受这种感觉。随着${his}的哀求和泪水增多，痉挛也随之加剧，这是${his}想要射精的直接结果。${he}所穿的腰布必须不断更换，而${his}`);
				if (hasAnyLegs(sacrifice)) {
					r.push(hasBothLegs(sacrifice) ? "legs" : "leg");
				} else {
					r.push(`lower body`);
				}
				r.push(`当明显变湿时，会不断被清洁以避免任何愉悦的证据。${He}试图让事情变得更困难，因为现在这是${he}唯一可以幻想射精的东西。一周结束时，常常可以看到${him}恳求任何能听到${him}的人触摸自己，并在${he}明显被忽视时突然泪流满面。由于所有这些哭泣，缺乏食物和睡眠，${he}需要更频繁地补充水分，同时调整兴奋剂的剂量，使其效力降低但注射频率增加，以避免${he}可能因此射精的危险。${His}的身体拒绝再失去更多液体，但这一事实并未阻止${him}在${he}找到力量时立即哭泣并恳求被触摸，而${he}则几乎无法动弹地停留在笼子底部，间歇性地被${his}身体因一周持续兴奋而产生的痉挛所打断。`);
			} else if (sacrifice.fetish === "humiliation") {
				r.push(`${He}似乎享受每次${he}受到的关注，每当${he}试图抵抗触摸${himself}的冲动时，${his}的身体都会表现出明显的兴奋，并特别注意展示整个过程有多么屈辱。常见的是，${him}享受每次需要重新注射兴奋剂剂量时，或当${he}需要被唤醒时。经常，${he}拒绝喝提供的茶，希望当那一刻到来时，${he}会被迫喝下它——最好是通过非常屈辱的方式。随着一周的推进，${his}需要射精的欲望增加，${he}则专注于每次兴奋剂让${him}失控时${he}所受到的屈辱，并试图寻找释放却失败，因为路过的市民会朝${his}的方向投掷侮辱和厌恶的目光，因未能取悦女神而感到羞辱。结果，${he}被固定并蒙上眼罩，以尽量减少外部刺激。到一周结束时，${he}已经无法站立，只能留在笼子底部，节省${his}的力量，以尽可能让程序屈辱，利用${he}所剩无几的力量。`);
			} else if (sacrifice.fetish === "buttslut") {
				r.push(`起初，常常能看到${him}试图抵抗${his}体内的大量催情剂，因为${he}找不到释放的办法。随着一周过去，${he}不断哭喊呜咽，因为当催情剂对${him}来说过于强烈时，${he}无法找到刺激${his}臀部的方法。随着一周过去，${his}的力气尚存时，${he}会设法增加对${his}臀部的刺激。${He}试图让${his}的臀部尽可能靠近笼栏，蹭着栏杆来增加对${his}臀部的任何刺激，或是在${he}调整${himself}时专注于覆盖${him}的柔软布料的触感。每当${his}的尝试被制止时，${He}似乎格外愤怒，随后又因羞愧于${his}的行为而突然大哭。到周末时，${he}一动不动地待在${his}笼子中央，布料也被重新调整，以尽可能减少额外刺激。${He}坚持要坐下并用${his}的臀部摩擦地板，结果被迫站起来。到周末时，缺乏食物、性释放和睡眠似乎正在消磨${his}的意志，因为${he}每次站起来都需要更长时间，而${he}则待在笼底，被迫趴在${his}胸口，以${he}能做到的程度保持不动，只有偶尔的抽搐和喝水需求才会打断。`);
			} else if (sacrifice.fetish === "boobs") {
				r.push(`起初，${he}试图分散${himself}的注意力，以避免${his}胸部上那条项链持续产生的刺激。${He}可以被看到不断与想要触摸${his}乳房的冲动作斗争，每当催情剂被注入到${his}身体时，这种冲动就愈发强烈。随着这一周的推进，${his}的决心似乎逐渐消失，${he}不得不在多次场合被阻止去触摸${his}的乳房，或者被不断抓住并强行阻止其移动${his}的胸部，以使项链摩擦${his}的乳房。后来，项链被一件同样色彩鲜艳、装饰华丽但极为紧身的胸甲所取代，这使得${his}的乳房变得扁平且无法移动。${He}很快意识到，不仅${he}无法再用它来刺激${his}的乳房，而且现在${his}的乳房完全被遮挡，无法被看到。结果，${he}可以被看到不断哭泣，并试图撕开胸甲，但毫无成效。在${he}应该睡觉的时候，${He}却一直清醒，因为${he}试图触摸${his}的乳房，却似乎找不到它们，因为它们被胸甲遮住了。这一周结束时，${he}仍然躺在${his}笼子的底部，无法移动，因为缺乏食物、睡眠和性释放对${his}的身体造成了严重影响，胸甲上已经没有羽毛或其他精致的装饰，但仍保持在完美的位置。`);
			} else {
				r.push(`起初，${he}尽力完成${his}的献祭，尽${he}所能为女神保持${himself}的纯洁。${He}服从每一条指令，并尽力让${him}在${his}身体允许的范围内忍耐，${he}尽量少喝，只在${he}吩咐时才睡觉。很快，催情剂让${his}的决心变得毫无用处，${he}试图触碰${himself}以寻求释放。${him}没过多久就发现贞操带多么有效。${He}哭泣着，尽${he}所能尝试，但${he}无法体验到任何快感。随着时间推移，${he}似乎把${his}的努力从抵抗转向从${himself}身上取下贞操带，但毫无成效。每当${his}的剂量重新施加时，催情剂都会更猛烈地冲击${him}，${His}的身体便频繁抽搐颤抖。后来，${he}试图取悦${his}身体中${he}能够触碰到的任何部位，因此需要被约束。饥饿和睡眠剥夺对${his}的身体造成损耗，同时${he}尽量多喝，以欺骗${he}所感到的饥饿。茶被定量配给，只在需要时提供，${his}的睡眠也受到仔细监控。到周末时，${he}待在${his}笼底，试图保存${he}仅剩的一点力气，却只能被${his}身体的痉挛打断——那是${his}体内的催情剂引起的——随后是一声轻柔的呻吟。`);
			}
		} else if (sacrifice.sexualFlaw !== "none") {
			if (sacrifice.sexualFlaw === "hates oral") {
				r.push(`${He} 专注于履行${his}的职责，为女神保持${himself}的纯洁，同时对抗触摸${himself}的冲动。${He}似乎认为${his}的赎罪中最糟糕的部分已经过去，因为${he}不再会像${he}昨晚那样被强行口交。很快，${he}就发现事实远非如此——当${his}第一次服用茶剂时，它并不是盛在茶杯里送来的。为了让${his}的赎罪符合女神所要求的苦痛，茶将通过一种类似奶牛场使用的装置灌入。一根喂食阳具很快被安装到笼子的一侧。如果${he}想避免脱水，${he}就必须把它吸出来，而且只有在${he}做对之后才会提供茶。当${he}意识到等待${him}的是什么时，${he}开始哭泣。${He}只在绝对必要时才尝试饮用。然而，随着一周过去，${he}开始更频繁地昏厥，因为${his}的身体只得到维持生命所需的最低限度液体。结果，${he}被束缚住，喂食阳具被压进${his}的嘴里，深入${his}的喉咙，强行口交${him}。${He}干呕挣扎，泪水顺着${his}的脸流下，${he}努力想办法在被强行口交时呼吸。直到${he}设法控制住${himself}，透明的茶液储存器才被注入。${He}拼命吞咽。按照你的指示，${his}的喂食与${his}剂量的催情药同步进行，这让${him}困惑不已，也加重了${his}的赎罪。这一过程每天发生数次。到一周结束时，${he}几乎站不起来，因为缺乏食物和睡眠让${him}虚弱不堪。${He}一直待在笼底，只有${his}的喂食和持续兴奋引起的${he}身体痉挛才会打断。`);
			} else if (sacrifice.sexualFlaw === "shamefast") {
				r.push(`起初，${he}试图履行${his}的职责，保持${himself}对女神的纯洁，通过尽力遮盖${himself}几乎赤裸的身体来分散${he}的注意力。为了根据女神所要求的痛苦来完成${his}的忏悔，一个大屏幕被设置在${his}的笼子旁边。几个小时后，屏幕打开，出现了${his}在笼子里的实时画面。随后，屏幕切换到${him}紧绷的、滴着水的、因${his}的兴奋而产生的产物的低角度镜头，显示与之相关的不同统计数据。几分钟后，屏幕切换到之前录制的${his}赤裸的身体在temazcal上舒适地躺着的影像。一分钟之后，镜头再次切换到${his}的臀部被仔细用蓝色颜料涂抹的特写，摄像机跟随画笔在${his}臀部移动，再次切换到${his}被 fucked 的前一晚的非常特写镜头。视频不断变换，反复播放之前录制的${him}为${his}的忏悔所做的准备的场景，每一个都经过精心挑选，以展示${his}身体的正面视角，或选择实时拍摄的${his}身体画面，以显示${his}性兴奋更为明显的位置。${his}第一次看到这些画面时，${he}突然泪流满面，恳求关闭屏幕，几个小时后，${he}再次看到${his}的图像在恳求和哭泣。随着这一周的推进，新的片段被添加进来，展示摄像机在笼子上能够捕捉到的最佳场景。由于${his}对在摄像机和路过的市民面前展示${his}身体的抵抗，${he}被固定住以保持站立姿势，${his}的身体被方便地摆好位置以获得最佳拍摄角度。${He}试图忽略整个情况，努力专注于抵抗${his}饥饿、疲惫和兴奋${he}持续感受到的种种迹象。到这一周结束时，${he}仍然坐在椅子上被固定住以获取良好的拍摄效果，一个小屏幕被设置在${him}面前，画面分为两部分，一半显示大屏幕播放的内容，另一半显示观众和${his}的反应。`);
			} else if (sacrifice.sexualFlaw === "repressed") {
				r.push(`尽管${he}认为${his}的衣服有辱人格，${he}似乎乐于履行${his}的职责，为女神保持${himself}的纯洁，并对抗触摸${himself}的冲动。起初，${he}似乎自信${he}能应付流经${his}身体的沉重催情药剂量，并尽量不表现出${he}所承受的持续兴奋。偶尔的颤抖或呻吟从${his}唇间逸出，${he}似乎对此深感羞耻。随着一周过去，${his}的抵抗削弱，${his}的身体越来越频繁地背叛${him}。${He}稍有刺激就会颤抖、呻吟、发抖，这让${him}恐惧不已。${he}不知道的是，每次${he}被注射时，${his}的催情药剂量都在增加，而且由于缺乏睡眠对${his}身体造成损害，它们现在更加有效。${He}恨${himself}无法控制${his}身体所要求的羞耻之事，当${his}骨盆在流苏被风吹动时挺动、抚摸${his}身体，或项链摩擦${his}的乳头时，${He}便泪流满面。到一周结束时，${he}再也受不了了，趁${he}以为没人看着${him}时试图触摸${himself}，结果立刻被抓住。羞耻感如此强烈，${he}失声痛哭。${He}在笼底度过${his}剩余的赎罪时光，抽泣着，尽量让${his}身体保留能量，只有${he}再也无法控制的呻吟和催情药压倒${him}时贯穿${his}身体的战栗才会打断。`);
			} else if (sacrifice.sexualFlaw === "attention whore") {
				r.push(`${He}似乎享受着每次${he}试图抑制触摸${himself}的冲动时${he}所受到的关注，${his}的身体明显表现出兴奋的迹象，并特别注意向观众展示${his}的身体。${He}为市民们的反应而欣喜若狂，他们惊呼并指指点点，而${he}则颤抖着呻吟。第一次茶被端给${him}时，${he}拒绝了它，希望引发${his}人群的反应。为了完成${his}的赎罪，根据女神在第一晚结束后所要求的痛苦，${he}被告知由于${his}的良好表现，${he}已被赐予在私下完成${his}的赎罪的机会。${He}哭泣着恳求留在${he}所在的地方。${He}被蒙上眼罩并被带到附近的一个小房间里，一边哭泣一边恳求。一旦进入房间，${he}就被留在${himself}，${his}与他人的唯一接触是被指派照顾${his}的奴隶，他会在需要时进入房间分发春药，当${his}的茶份量被留在房间里，或当${he}入睡并需要被唤醒时。${he}并不知道这个房间布满了隐藏的摄像头，这些摄像头连接到安装在${his}笼子所在位置的大屏幕上，因为赎罪必须是公开的。随着这一周的过去，${he}不得不独自面对饥饿、缺乏睡眠和持续的释放需求。到这一周结束时，${he}已经无法站立，只能瘫倒在房间的底部，保存着${his}的力量并哭泣着。`);
			} else if (sacrifice.sexualFlaw === "self hating") {
				r.push(`当一周开始时，${he}试图履行${his}的职责，努力克制触摸${himself}的冲动，并在${he}需要的时候饮酒，希望遵循规则能让这个不配的奴隶得到足够的惩罚，以取悦女神。随着这一周的推进，${his}的决心逐渐减弱。${He}很快发现，当完全被${his}的释放需求所压倒时，贞洁带是多么有效，${he}试图触摸${himself}，害怕因${his}缺乏力量而招致女神的愤怒。${His}的身体每次都会更加频繁地颤抖和抽搐，因为兴奋剂在${his}体内流动，${himself}将这一切归咎于自己无法控制。${His}的骨盆每次都会因空气提供的额外刺激产品而猛推，这种性压抑不断加剧，${His}试图通过将${his}的头撞向笼子来阻止这种感觉。${He}很快需要被固定住以避免受伤。当${he}躺在笼子里时，${he}将${himself}归咎于${his}无法完成${his}的任务。食物的缺乏也对${him}造成了影响，${he}经常拒绝饮水，认为脱水是应得的惩罚。因此，${he}被迫每天多次饮水，这似乎激怒了${him}。到这一周结束时，${he}几乎无法站立，因为缺乏食物和睡眠让${him}变得虚弱。${He}仍然躺在笼子底部，由另一个奴隶喂食，而很明显${he}需要更多的液体进入${his}体内，${his}小时的睡眠也已经结束。`);
			} else {
				r.push(`起初，${he}努力完成${his}的牺牲，竭尽${he}所能，试图为女神保持${himself}的纯洁。${He}服从每一项指令，在${his}身体允许的范围内尽量憋住${him}，尽量少喝到${he}所能的程度，只在${he}被告知时才睡觉。很快，催情药让${his}的决心逐渐动摇，${he}开始试图触碰${himself}以寻求释放。没过${him}多久，就证明了${his}的贞操带有多么有效。${He}哭泣着，竭尽${he}所能，但${he}无法带来任何快感。随着时间推移，${he}似乎把${his}的努力转向了徒劳地试图取下${himself}身上的贞操带。${His}的身体越来越频繁地抽搐颤抖，因为催情药每次都会更猛烈地冲击${him}，每当${his}的剂量更新时。后来，${he}试图取悦${his}身体上任何能触碰到的部位，因此需要被约束。饥饿和睡眠剥夺也损害着${his}的身体，${he}尽量多喝茶来欺骗自己感到的饥饿。茶只在需要时才定量供给，睡眠也受到仔细监控。到了周末，${he}仍躺在${his}笼子底部，尽力保存${he}仅剩的一点力气，只有${his}体内催情药引发的身体痉挛才会打断，随后是一声轻柔的呻吟。`);
			}
		} else {
			r.push(`At first, ${he} tries to fulfill ${his} sacrifice the best ${he} can, trying to keep ${himself} pure for the goddess. ${He} 服从每一条指令，努力尽量保持 ${his} body allows ${him}, drinking as little as ${he} can and sleeping only when ${he} is told. Soon the aphrodisiacs make ${his} resolutions dilute as ${he} tries to touch ${himself} to find release. It does not take ${him} long to prove just how effective ${his} chastity belt is. ${He} cries and tries as much as ${he} can but ${he} is unable to cause any kind of pleasure. As time goes by ${he} seems to shift ${his} 努力尝试解开贞操带，但毫无效果。 ${His} 随着催情剂起效，身体抽搐颤抖得越来越频繁 ${him} harder each time ${his} dose is renewed. Later on, ${he} tries to please any part of ${his} body that ${he} is able to, and so needs to be restrained. Hunger and sleep deprivation take a toll on ${his} body, and ${he} tries to drink as much as possible to fool the hunger. The tea is rationed to be given only when need it and the sleep carefully monitored. By the end of the week ${he} remains on the bottom of ${his} 笼中试图节省仅剩的体力 ${he} 只有催情剂引发的痉挛打断了 ${his} 身体，随后是一声轻柔的呻吟。`);
		}
	} else if (sacrifice.trust < -20) {
		if (sacrifice.sexualFlaw === "hates oral") {
			r.push(`${He}立刻把注意力放在${his}需要释放上，因为${he}以为${his}苦修中最糟糕的部分已经过去，${his}的嘴不会再像昨晚那样被侵犯。很快，到了该给${his}服用第一剂茶的时候，${he}发现事实远非如此。为了让${his}的苦修符合女神所要求的痛苦，这种茶要通过类似奶牛场使用的装置喂下。笼子一侧安装了一根喂食阳具，如果${he}想避免脱水，${he}就得吸吮它。当${he}意识到等待${him}的是什么时，${he}开始哭泣，完全拒绝饮用。随着一周过去，${he}开始越来越频繁地晕厥，因为${he}坚决拒绝为了得到${his}的饮品而卖力。结果，${he}被束缚住，喂食阳具被塞进${his}的嘴里，直插${his}的喉咙。${He}干呕挣扎，泪水顺着${his}的脸流下，${he}试图尖叫却发不出声。几分钟后，${he}停止恐慌，终于开始规律地吸气和呼气。直到这时，透明的茶液储存器才被注入。${He}被呛到，但还是拼命吞咽。按照你的指示，${his}的喂食与${his}剂量的催情药同步进行，这让${him}困惑不已，也加重了${his}的苦修。这套程序在接下来的一周里每天进行数次。到一周结束时，${he}几乎站不起来，因为缺乏食物和睡眠让${him}虚弱不堪。${He}始终待在笼底，只有${his}的喂食，以及${he}因持续发情而遭受的痉挛会打断${He}的状态。`);
		} else if (sacrifice.sexualFlaw === "shamefast") {
			r.push(`起初，${he}试图缓解${himself}的痛苦，而${he}则试图隐藏${his}的身体。为了按照女神的要求让${his}承受痛苦，一个大屏幕被设置在${his}的笼子旁边。几个小时后，屏幕亮起，显示出${him}在笼子里的实时画面。随后，屏幕切换到${his}紧绷的阴道特写镜头，阴道滴落着${his}性兴奋产生的湿润产物，同时显示与之相关的不同统计数据。几分钟后，屏幕切换到之前录制的${his}赤裸身体在temazcal上舒适躺卧的镜头，身体闪闪发光。一分钟之后，镜头再次切换到${his}的臀部特写，臀部被仔细地用蓝色颜料涂抹，镜头跟随画笔在${his}臀部移动，随后再次切换到${him}前一晚被性交的非常近距离镜头。视频不断切换，展示之前录制的${his}忏悔准备的场景，每一个镜头都经过精心挑选，以提供${his}身体的良好视角，或展示${his}身体的实时镜头，以突出${his}性兴奋更为明显的位置。${he}第一次看到这些画面时，${he}突然泪流满面。随着这一周的推进，新的片段被添加进来，展示摄像机能够捕捉到的${him}最佳场景，这些场景是在催情剂迫使${him}无法成功自慰时拍摄的。由于${his}对在摄像机和路过的市民面前展示${his}身体的抵抗，${he}被固定在站立的位置，${his}的身体被巧妙地摆放以获得最佳拍摄角度。${He}试图通过专注于忽略屏幕来忽视整个情况。结果，一个小屏幕被设置在${him}面前，画面分为两部分，一半显示大屏幕的投影，另一半显示各方的反应。到这一周结束时，${he}仍然坐在凳子上被固定不动，以产生良好的颤抖镜头。`);
		} else if (sacrifice.sexualFlaw === "repressed") {
			r.push(`尽管${he}觉得${his}的衣服有辱人格，${he}似乎满足于履行${his}的职责，让${himself}对女神保持纯洁，并强忍着不去触碰${himself}。起初，${he}设法控制流经${his}身体的强效催情药，并尽量不表现出${he}所承受的持续兴奋。${his}的唇间偶尔漏出一阵颤抖或呻吟，${he}似乎对此深感羞耻。随着一周过去，${his}的抵抗力减弱，${his}的身体大多数时候确实会背叛${him}。${He}稍受刺激就会颤抖、呻吟和战栗，这让${him}极为恐惧。${he}根本不知道，每次${he}被注射时，${his}的催情药剂量都在增加，而且由于缺乏睡眠对${his}的身体造成损耗，药效现在更强了。${He}憎恨${himself}无法控制${his}身体索求的那些羞耻之事，并且当风吹动流苏轻抚${his}的身体，或项链摩擦${his}的乳头时，${his}的骨盆立刻向前顶动，${He}便泪流满面。到一周结束时，${he}再也受不了，在兴奋变得过于强烈时试图触碰${himself}，而这种情况经常发生。${He}似乎为${his}的行为感到羞耻，而${he}常常在${he}试图自慰时放声大哭。${He}在笼底度过${his}剩余的苦修时间，抽泣着，让${his}的身体尽可能保存能量，只有${he}再也无法控制的呻吟，以及催情药压倒${him}时传遍${his}身体的战栗会打断这种状态。`);
		} else if (sacrifice.sexualFlaw === "attention whore") {
			r.push(`${He}似乎很享受${he}每次在${he}试图寻求释放时所获得的全部关注：路过的市民因${his}缺乏信仰而朝${him}尖叫，同时格外用心地向观众展示${his}身体。${He}对市民们的反应感到欣喜，他们一边倒吸凉气一边指指点点，而${he}则颤抖着呻吟。第一次给${him}端上茶时，${he}拒绝了，希望以此激起人群的反应。为了让${his}的苦修符合女神所要求的苦难，第一夜过后，${he}被告知，由于${his}表现良好，${he}获准在私下完成${his}的苦修。${He}咒骂着，用尽${his}全部力气挣扎，想留在${he}所在的地方。${He}被强行带出，按在地上动弹不得。${He}被蒙住双眼，带到附近一间极小的房间，而${he}则哭着试图反抗。进入房间后，${he}被独自留在${himself}那里，${his}与另一个人的唯一接触，就是被指派来照料${his}的奴隶；对方会在需要时进来施用催情剂，在${his}的茶配给被放在房间时进来，或在${he}睡着却又必须保持清醒时进来。${he}不知道的是，房间里装满了隐藏摄像头，它们连接着安装在${his}原先笼子位置的大屏幕，因为苦修必须公开进行。随着一周过去，${he}只能忍受饥饿、缺乏睡眠以及${he}再也无法控制的持续释放欲望。到了周末，${he}已经站不起来，只能留在房间底部，积蓄${his}力气并抽泣着。`);
		} else if (sacrifice.sexualFlaw === "self hating") {
			r.push(`一周开始时，${he}努力履行${his}职责，克制触摸${himself}的冲动，只在${he}需要时才喝，希望遵守规则能让这样一个不配的奴隶的苦修足以取悦女神。随着一周过去，${his}的决心逐渐减弱。${He}很快发现贞操带能有多有效：当${he}被${his}的释放欲望完全压倒时，试图触摸${himself}，又因${his}缺乏力量而害怕女神的怒火。${His}的身体随着催情剂流遍${his}全身而更频繁地颤抖、抽搐。${He}责怪${himself}无法控制住${himself}。每当空气带来额外刺激、引发性挫败感时，${His}的骨盆就会向前挺动，并试图用${his}的头撞击笼栏来制止。${He}很快需要被固定住，以免受伤。当${he}躺在笼底时，${he}责怪${himself}，并憎恨${his}无法完成${his}任务。缺乏食物也影响了${him}，因为${he}常常拒绝喝水，认为脱水是应得的。结果，${he}被迫一天喝好几次，这似乎激怒了${him}。到了周末，${he}几乎站不起来，因为缺乏食物和睡眠让${him}十分虚弱。当明显${he}需要让${his}身体补充更多液体，且${his}小时的睡眠已经结束时，${He}便留在笼底由另一个奴隶喂食。`);
		} else {
			r.push(`当${he}开始感受到催情剂对${his}身体的作用时，一声轻柔的呻吟从${his}嘴里逸出。很快${his}`);
			if (hasBothLegs(sacrifice)) {
				r.push(`legs`);
			} else if (!hasAnyLegs(sacrifice)) {
				r.push(`stumps`);
			} else {
				r.push(`leg and stump`);
			}
			r.push(`正在颤抖，${his}的身体在出汗。${He}试图向下伸手以缓解${himself}，但${he}无法做到。${He}试图寻找一种方法来触及`);
			if (sacrifice.dick !== 0) {
				r.push(`${his}的鸡巴或${his}的屁眼`);
			} else {
				r.push(`any hole`);
			}
			r.push(`结果却发现贞操带能有多有效。${He}更用力地伸手，拼命想找到任何一种释放，但${he}却做不到。很快，${his}的所有努力似乎都集中在脱下贞操带上，却毫无成效。几小时后，${he}终于放弃了，只是抓着${his}笼子的栏杆，绝望地哭泣，一遍又一遍地挺动，同时拼命呻吟。${He}向任何路过的人乞求释放，却在${he}被公然无视时放声大哭。${He}拒绝喝水，因为${his}想要高潮的欲望更强烈。随着一周过去，${his}的饥饿感加剧，于是尽量喝下提供给${he}的茶水，试图骗过${his}的胃。因此，只有在绝对必要时才会给${him}茶，这似乎激怒了${him}。到了周末，${he}几乎站不起来，因为缺乏食物和睡眠让${him}十分虚弱。当明显${he}需要让${his}身体补充更多液体，且${his}小时的睡眠已经结束时，${He}便留在笼底由另一个奴隶喂食。`);
		}
	}

	r.push(`忏悔时间结束后，${he}被人从笼子里抬出来，因为${he}太虚弱，无法支撑${his}自己的体重。简短仪式之后，${he}被带回顶层公寓休息。`);
	if (sacrifice.lactation > 1) {
		r.push(`${His} 的乳房异常肿胀，极度敏感，并且因为一周的忽视性高泌乳而渗出乳汁。`);
		sacrifice.boobsMilk += 50*sacrifice.lactationAdaptation;
		sacrifice.boobs += sacrifice.boobsMilk;
	} else if (sacrifice.lactation > 0) {
		r.push(`${His}的乳房因一周积累的乳汁而极度肿胀。`);
		sacrifice.boobsMilk += 10*sacrifice.lactationAdaptation;
		sacrifice.boobs += sacrifice.boobsMilk;
	}
	healthDamage(sacrifice, 20);
	r.push(`苦修给 ${his} 的身体带来了巨大压力 <span class="health dec">，影响了 ${his} 的健康。</span>`);
	sacrifice.addict = 5;
	sacrifice.clothes = "no clothing";

	if (sacrifice.devotion > 50) {
		if (sacrifice.fetishKnown === 1 && sacrifice.fetishStrength > 60 && sacrifice.fetish !== Fetish.NONE) {
			if (fetishChangeChance(sacrifice) > random(0, 100)) {
				sacrifice.fetishStrength = 10;
				sacrifice.fetishKnown = 1;
				sacrifice.fetish = "masochist";
				sacrifice.devotion += 4;
				sacrifice.trust += 4;
				r.push(`${His}成功的赎罪让${him} <span class="trust inc">信任</span>，并<span class="devotion inc">爱</span>你更多，因为${he}已经向你和女神证明了${he}是一个多么好的奴隶。`);
			} else if (sacrifice.fetish === "masochist") {
				sacrifice.devotion += 6;
				sacrifice.trust += 6;
				r.push(`在${his}苦修期间你让${him}承受的持续痛苦，使${him}更加<span class="trust inc">信任</span>你，也更加<span class="devotion inc">爱</span>你。`);
				sacrifice.fetishStrength += 4;
			} else if (sacrifice.fetish === "cumslut") {
				sacrifice.fetishStrength -= 2;
			} else if (sacrifice.fetish === "humiliation") {
				sacrifice.devotion += 6;
				sacrifice.trust += 6;
				r.push(`${his}的持续羞辱使${him}对<span class="trust inc">trust</span>和<span class="devotion inc">love</span>你更加信任和爱戴，正如${he}已经向你和女神证明了${he}是一个多么优秀的奴隶。`);
				sacrifice.fetishStrength += 3;
			} else if (sacrifice.fetish === "buttslut") {
				sacrifice.fetishStrength -= 2;
			} else if (sacrifice.fetish === "boobs") {
				sacrifice.fetishStrength -= 2;
			}
		} else {
			sacrifice.devotion += 5;
			sacrifice.trust += 5;
			r.push(`${He}现在明白了作为旗帜奴隶的${his}角色的重要性，${his}对你的承诺和对女神的奉献使${him}更加<span class="trust inc">trust</span>和<span class="devotion inc">love</span>你。`);
		}
	} else if (sacrifice.devotion > 20 || (sacrifice.devotion >= -20 && sacrifice.trust < -20 && sacrifice.trust >= -50)) {
		if (sacrifice.fetishKnown === 1 && sacrifice.fetishStrength > 60 && sacrifice.fetishStrength > 60 && sacrifice.fetish !== Fetish.NONE) {
			if (fetishChangeChance(sacrifice) > random(0, 100)) {
				sacrifice.fetishKnown = 1;
				sacrifice.fetish = "masochist";
			}
			if (sacrifice.fetish === Fetish.SUBMISSIVE) {
				sacrifice.devotion += 3;
				sacrifice.trust += 3;
				r.push(`在你命令下${he}所经历的持续服从使${him}对<span class="trust inc">trust</span>和<span class="devotion inc">love你更多。</span>`);
				sacrifice.fetishStrength += 6;
			} else if (sacrifice.fetish === "masochist") {
				sacrifice.devotion += 3;
				sacrifice.trust += 3;
				r.push(`${he} 所遭受的持续虐待是出于你的命令，这让 ${him} <span class="trust inc">trust</span> 和 <span class="devotion inc"> 更加爱你。</span>`);
			} else if (sacrifice.fetish === "cumslut") {
				sacrifice.fetishStrength -= 2;
			} else if (sacrifice.fetish === "humiliation") {
				sacrifice.devotion += 3;
				sacrifice.trust += 3;
				r.push(` ${he} 所遭受的持续羞辱是出于你的命令，这让 ${him} <span class="trust inc">trust</span> 和 <span class="devotion inc"> 更加爱你。</span>`);
				sacrifice.fetishStrength += 6;
			} else if (sacrifice.fetish === "buttslut") {
				sacrifice.fetishStrength -= 2;
			} else if (sacrifice.fetish === "boobs") {
				sacrifice.fetishStrength -= 2;
			}
		} else {
			r.push(`${He}现在明白了${his}作为旗奴的角色、${his}对你和女神的承诺的重要性。${He}对你的信任和爱既没有增加，也没有减少。`);
		}
		if (sacrifice.sexualFlaw === "hates oral") {
			sacrifice.devotion -= 5;
			sacrifice.trust -= 5;
			r.push(`对${his}的嘴巴进行${his}次喂食时的持续虐待，以及你让${him}承受的痛苦，都让${him}<span class="trust dec">信任你越来越少</span>，并<span class="devotion dec">越来越恨你.</span>`);
			sacrifice.fetishStrength -= 5;
		} else if (sacrifice.sexualFlaw === "hates anal") {
			sacrifice.devotion -= 5;
			sacrifice.trust -= 5;
			r.push(`${His} 持续的释放需求却无法刺激 ${his} 的屁股，以及你对 ${him} 所施加的痛苦，让 ${him} <span class="trust dec"> 对你信任减少 </span>，并 <span class="devotion dec"> 更加憎恨你。</span>`);
			sacrifice.fetishStrength -= 2;
		} else if (sacrifice.sexualFlaw === "shamefast") {
			sacrifice.devotion -= 5;
			sacrifice.trust -= 5;
			r.push(`${his}裸露的身体通过栏杆不断暴露在任何愿意观看${him}的人面前，以及你对${him}施加的痛苦，让${him}<span class="trust dec">对你的信任减少</span>，并<span class="devotion dec">更加憎恨你。</span>`);
			sacrifice.fetishStrength -= 4;
		} else if (sacrifice.sexualFlaw === "self hating") {
			sacrifice.devotion -= 5;
			sacrifice.trust -= 5;
			r.push(`食物、睡眠和性释放的持续剥夺让${him}更加憎恨${himself}。结果${he} <span class="trust dec">对你的信任减少</span>，并且<span class="devotion dec">更加憎恨你</span>。`);
			sacrifice.fetishStrength += 7;
		} else if (sacrifice.sexualFlaw === "repressed") {
			sacrifice.fetishStrength -= 2;
			// r.push(`The constant shame ${he} was subjected in such a public way made ${him} <span class="devotion dec">trust you less</span> and <span class="devotion inc">hate you more.</span>`); TODO: FIXME
		} else {
			sacrifice.devotion -= 5;
			sacrifice.trust -= 5;
			r.push(`食物的匮乏、睡眠的缺失以及始终佩戴贞洁带带来的持续刺激，使${him} <span class="trust dec">trust you less</span>并<span class="devotion inc">hate you more.</span>`);
		}
	} else if (sacrifice.trust < -20) {
		if (sacrifice.fetish !== Fetish.NONE) {
			if (fetishChangeChance(sacrifice) > random(0, 100)) {
				sacrifice.fetishStrength = 10;
				sacrifice.fetishKnown = 1;
				sacrifice.fetish = "masochist";
			}
		}
	}
	if (sacrifice.sexualFlaw === "hates oral") {
		sacrifice.devotion -= 7;
		sacrifice.trust -= 7;
		r.push(`持续使用${his}的嘴巴进行喂食，以及你让${him}承受的痛苦，使${him} <span class="trust dec">trust you less</span>并<span class="devotion dec">hate you more.</span>`);
		sacrifice.fetishStrength -= 6;
	} else if (sacrifice.sexualFlaw === "shamefast") {
		sacrifice.devotion -= 7;
		sacrifice.trust -= 7;
		r.push(`持续将${his}赤裸的身体通过栏杆暴露给任何愿意观看${him}的人，以及你让${him}承受的痛苦，使${him} <span class="trust dec">trust you less</span>并<span class="devotion dec">hate you more.</span>`);
		sacrifice.fetishStrength -= 5;
	} else if (sacrifice.sexualFlaw === "repressed") {
		sacrifice.devotion -= 7;
		sacrifice.trust -= 7;
		r.push(`${he} 所承受的持续羞辱以如此公开的方式发生，使得 ${him} <span class="trust dec">trust you less</span> 并且 <span class="devotion dec">hate you more.</span>`);
	} else if (sacrifice.sexualFlaw === "attention whore") {
		sacrifice.devotion -= 7;
		sacrifice.trust -= 7;
		r.push(`${He} <span class="trust dec">trust you less</span> 并且 <span class="devotion dec">hate you more</span>，因为破坏了 ${his} 获得关注的机会，并剥夺了 ${him} 的 ${his} 观众。`);
		sacrifice.fetishStrength += 2;
	} else if (sacrifice.sexualFlaw === "self hating") {
		sacrifice.devotion -= 7;
		sacrifice.trust -= 7;
		r.push(`持续的剥夺食物、睡眠和性释放使得 ${him} 更加憎恨 ${himself}。结果 ${he} <span class="trust dec">trust you less</span> 并且 <span class="devotion dec">hate you more.</span>`);
		sacrifice.fetishStrength += 5;
	} else {
		sacrifice.devotion -= 3;
		sacrifice.trust -= 3;
		r.push(`由于缺乏食物、睡眠以及 chastity belt 不断的刺激，${him} <span class="trust dec">对你的信任减少了</span>，并且<span class="devotion dec">对你的憎恨增加了.</span>`);
	}
	if (FutureSocieties.isActive('FSAztecRevivalist') && V.arcologies[0].FSAztecRevivalist < 100) {
		V.arcologies[0].FSAztecRevivalist += 1;
	}
	V.slavesSacrificedThisWeek = (V.slavesSacrificedThisWeek || 0) + 1;

	App.Events.addParagraph(frag, r);
	return frag;
};
