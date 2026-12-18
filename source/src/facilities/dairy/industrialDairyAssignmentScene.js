/**
 * Expects V.dairyRestraintsSetting >= 2 && ((V.dairyStimulatorsSetting >= 2) || (V.dairyFeedersSetting >= 2) || (V.dairyPregSetting >= 2)
 * Slave will be fully stripped of all clothing and chastity and can be of any devotion and trust level.
 * @param {FC.SlaveState} slave
 */
App.Facilities.Dairy.industrialAssignmentScene = function(slave) {
	const node = new DocumentFragment();

	V.nextButton = "Continue";
	V.nextLink = V.returnTo;
	let r = [];
	const {
		He, His,
		he, him, his, himself
	} = getPronouns(slave);
	const {
		say:say, title: Master
	} = getEnunciation(slave);

	// Set clothing and accessories - fully strip them (this is done weekly in the dairy Report).
	App.Facilities.Dairy.strip(slave);
	App.Events.drawEventArt(node, slave, "no clothing");

	// Will the vaginal impregnator be active? They can either be potentially fertile OR known to be pregnant.
	const impregnator = (isFertile(slave, true) || slave.pregKnown === 1) && slave.mpreg === 0;

	r.push(`当${slave.slaveName}到乳品场报到时，是去`);
	if (canSee(slave)) {
		r.push(`空闲的挤奶机等待着 ${him} 的景象，`);
	} else {
		r.push(`冰冷的拥抱来自一台无人使用的挤奶机，`);
	}
	r.push(`它的束带随时准备把${him}禁锢在即将成为${his}新居的地方。`);

	if (slave.sexualFlaw === "self hating") { /* GETTING IN */
		r.push(`当${he}意识到${his}的命运时，这个自我憎恨的妓女内心涌现出一种平静。`);
		if (!canTalk(slave)) {
			r.push(`${He}`);
			if (!hasAnyArms(slave)) {
				r.push(`mouths`);
			} else {
				r.push(`gestures`);
			}
			r.push(`${his} thanks dreamily.`);
		} else {
			r.push(
				Spoken(slave, `"Thank you, ${Master},"`),
				`${he} ${say}s 简单地。`,
				Spoken(slave, `"I deserve this,"`),
				`${he}小声补充道，半是对${himself}说的。`
			);
		}
		r.push(`随后${he}陷入沉默，`);
		if (canSee(slave)) {
			r.push(`stares at`);
		} else {
			r.push(`faces`);
		}
		r.push(`这台机器。尽管 ${he} 憎恨 ${himself}，并期待着无法做任何事只能被操弄的那一天，但这并不意味着 ${he} 不害怕。`);
		if (hasAnyArms(slave)) {
			if (V.dairyStimulatorsSetting > 1) {
				r.push(`${He} 用 ${his} 的手估量着鸡奸器的尺寸，发现它比 ${his} 的拳头还要宽，然后把拳头按在 ${his} 自己的肛门上。意识到即将发生什么，${he} 微微颤抖了一下。`);
				if (V.dairyPregSetting > 1 && impregnator) {
					r.push(`${He}用 dildo 对 ${him} 做了同样的事情，让 ${him} 怀孕并刺激 ${his} 的阴道，而 ${his} 的下唇开始颤抖。`);
				}
			} else {
				if (V.dairyPregSetting > 1 && impregnator) {
					r.push(`${He} 用 ${his} 的手估量着那根会让 ${him} 保持怀孕的假阳具的尺寸，发现它比 ${his} 的拳头还要宽，然后把拳头按在 ${his} 的阴道上。意识到即将发生什么，${he} 微微颤抖了一下。`);
				}
			}
			if (V.dairyFeedersSetting > 1) {
				if (canSee(slave)) {
					r.push(`Looking at`);
				} else {
					r.push(`当 ${he} 将 ${his} 的嘴唇包住`);
				}
				r.push(`将要喂养${him}的阴茎，${he}开始轻声呜咽。`);
			}
		}
		App.Events.addParagraph(node, r);
		r = [];
		if (hasAnyArms(slave)) {
			r.push(`${He} 脱光衣服，爬进机器的怀抱，`);
		} else {
			r.push(`另一名奴隶帮 ${him} 脱光衣服，并让 ${him} 躺进机器里，`);
		}
		r.push(`${his}的泪水啪嗒啪嗒落在冷漠的金属上。当${he}就位后，${his}的肩膀垮了下来，${he}彻底放弃了。`);
		if (!canTalk(slave)) {
			r.push(`${He} mouths 'Goodbye.'`);
		} else if (SlaveStatsChecker.checkForLisp(slave)) {
			r.push(
				Spoken(slave, `"'Bye,"`),
				`${he} lisps.`
			);
		} else {
			r.push(
				Spoken(slave, `"'Bye,"`),
				`${he} whispers.`
			);
		}
	} else if ((slave.sexualFlaw === SexualFlaw.BREEDER) && impregnator) {
		r.push(`当${he}意识到即将发生的事情时，${he}开始公开哭泣。一种好奇的混合着兴奋、喜悦和极度恐惧的情绪显现在${his}的脸上，而${he}则通过抽泣来应对这些矛盾的感受。`);
		if (!canTalk(slave)) {
			r.push(`${He}`);
			if (!hasAnyArms(slave)) {
				r.push(`mouths`);
			} else {
				r.push(`gestures`);
			}
			r.push(`${his} thanks shakily.`);
		} else {
			r.push(
				Spoken(slave, `"谢、谢谢你，${Master}，"`),
				`${he}含着${his}的泪水${say}。`,
				Spoken(slave, `"I love you."`)
			);
		}
		r.push(`随后${he}陷入沉默，`);
		if (canSee(slave)) {
			r.push(`stares at`);
		} else if (hasAnyArms(slave)) {
			r.push(`伸手触摸`);
		} else {
			r.push(`faces`);
		}
		r.push(`这台机器。${He}或许已经想象过一千次，但真要面对时仍然令人害怕。`);
		if (hasAnyArms(slave)) {
			if (V.dairyStimulatorsSetting > 1) {
				r.push(`${He} 用 ${his} 手估量着鸡奸器的尺寸，发现它比 ${his} 拳头还宽，随后把拳头按在 ${his} 自己的肛门上。意识到 ${his} 肛门即将被永久撑开，${he} 面露疑虑，但随后明显让 ${himself} 安下心来。${He} 需要同时用上 ${his} 嘴和 ${his} 屁股才能吃饱。`);
			}
			if (V.dairyFeedersSetting > 1) {
				if (canSee(slave)) {
					r.push(`Looking at`);
				} else {
					r.push(`Turning to`);
				}
				r.push(`为了给${him}喂食，${he}将一根手指插入阳具的仿尿道口，测量它能把营养灌入${him}的速度有多快。`);
			}
			r.push(`${He} 摩挲着将让 ${him} 怀孕的 dildo，就像对待恋人一样，当然，它马上就要成为真正的恋人了。`);
		}
		App.Events.addParagraph(node, r);
		r = [];
		if (hasAnyArms(slave)) {
			r.push(`${He}脱掉衣服，爬进机器的怀抱，紧张得发抖。`);
		} else {
			r.push(`另一名奴隶帮${him}脱光衣服，并把${him}放进机器里。${He}紧张得发抖。`);
		}
		if (slave.pregKnown === 1) {
			r.push(`${He}`);
			if (canSee(slave)) {
				r.push(`扭过头去看`);
			} else {
				r.push(`runs a hand down`);
			}
			r.push(`${his} 已经怀孕的肚子，看起来很不耐烦。`);
			if (canTalk(slave)) {
				r.push(
					Spoken(slave, `“快点儿，我要用这个房间，”`),
					`${he} whispers.`
				);
			} else {
				r.push(`${He} 用口型说‘快点，我需要空间。’`);
			}
		} else {
			r.push(`${He}`);
			if (canSee(slave)) {
				r.push(`扭过头去看`);
			} else {
				r.push(`runs a hand down`);
			}
			r.push(`${his}的肚子，看起来很是不耐烦。`);
			if (!canTalk(slave)) {
				r.push(`${He} 用口型说‘来吧，我准备好了。’`);
			} else {
				r.push(
					Spoken(slave, `"来吧，我准备好了，"`),
					`${he} whispers.`
				);
			}
		}
	} else if (slave.devotion > 95) { /* GETTING IN */
		r.push(`当 ${he} 意识到 ${his} 的命运时，这位敬慕的奴隶挺直 ${his} 的肩膀，让 ${himself} 坚定起来。`);
		if (canTalk(slave)) {
			r.push(
				Spoken(slave, `"${Master},"`),
				`${he} ${say}s,`,
				Spoken(slave, `"我会尽全力服侍你。"`)
			);
		} else {
			r.push(`${He} 打手势表示 ${he} 会为你尽 ${his} 所能。`);
		}
		if (canWalk(slave)) {
			r.push(`${He}走到机器旁。`);
		}
		if (canSee(slave)) {
			r.push(`${He} 冷静地打量着它，`);
		} else if (hasAnyArms(slave)) {
			r.push(`${He}用手在它上面探索性地抚摸着，`);
		} else {
			r.push(`${He} 深吸一口气，`);
		}
		r.push(`让${himself}进入正确的心态。`);
		if (hasAnyArms(slave)) {
			if (V.dairyStimulatorsSetting > 1) {
				r.push(`${He}评估着即将穿透${his}肛门的巨大阴茎的尺寸。它比${his}的拳头还要宽。`);
				if (canTalk(slave)) {
					r.push(Spoken(slave, `“我想我能承受这个。会很艰难，但我需要尽可能多地补充水分。”`));
				} else {
					r.push(`${He}点${his}的头，明白它必须合适才能让${him}保持水分。`);
				}
			}
			if (V.dairyPregSetting > 1 && impregnator) {
				r.push(`${He}考虑那巨大的假阴茎，当${he}受孕时，它会充满精液填满${him}，而当${he}怀孕时，它会换成射精药物。`);
				if (canTalk(slave)) {
					r.push(
						Spoken(slave, `"我会成为整整一代奴隶的母亲，"`),
						`${he}自豪地${say}s，并从中汲取力量。`
					);
				} else {
					r.push(`${He} 想到${he}将生下一整代新奴隶，便从中汲取力量。`);
				}
			}
			if (V.dairyFeedersSetting > 1) {
				r.push(`${He} 移动 ${his} 的手到将占据 ${his} 喉咙的丁丁上，喂食 ${him}。`);
				if (canTalk(slave)) {
					r.push(
						Spoken(slave, `"我需要用嘴尽量多地吃下食物，"`),
						`${he} ${say}s.`,
						Spoken(slave, `“我将无法说话了。所以，我最后再说一次，${Master}：我爱你。”`)
					);
				} else {
					r.push(`${He} 盘算着 ${he} 需要花多少时间让 ${his} 嘴被塞满，于是 ${he} 给你送上最后一吻，以示 ${his} 爱意。`);
				}
			}
		}
		App.Events.addParagraph(node, r);
		r = [];
		if (hasAnyArms(slave)) {
			r.push(`${He} 脱光衣服，爬进机器的怀抱。`);
		} else {
			r.push(`另一名奴隶帮 ${him} 脱光衣服，并让 ${him} 躺进机器里。`);
		}
		r.push(`${He} 毫不犹豫或`);
		if (canSee(slave)) {
			r.push(`glance back at`);
		} else {
			r.push(`表现出任何抵抗`);
		}
		r.push(`你。你站在一旁，看着束带自动收紧，剥夺了${him}行动的能力。`);
		if (canTalk(slave)) {
			r.push(
				Spoken(slave, `"${Master},"`),
				`${he} ${say}s 轻声地，`,
				Spoken(slave, `“我会努力变得足够坚强来面对这一切。但如果我做不到，忘掉太多事情，请把我留在这里，好让我还能派上用场。”`)
			);
		} else {
			r.push(`${He} 向你发誓 ${he} 会尽 ${his} 最大努力，但恳求你，若 ${his} 神智消退，就把 ${him} 交给机器。`);
		}
	} else if (slave.devotion > 60) {
		r.push(`当 ${he} 意识到 ${his} 的命运时，泪水很快涌出。`);
		if (canTalk(slave)) {
			r.push(
				Spoken(slave, `"${Master},"`),
				`${he}轻声地${say}s：“这是给我的吗？”`
			);
		} else {
			r.push(`${He} 颤抖着打手势，询问这是否是${he}将要待的地方。`);
		}
		if (canSee(slave)) {
			r.push(`You nod, and ${he}`);
			if (canWalk(slave)) {
				r.push(`走到机器旁。`);
			} else {
				r.push(`accepts ${his} 命运。`);
			}
		} else if (canHear(slave)) {
			r.push(`你告诉 ${him}，这就像 ${he}`);
			if (canWalk(slave)) {
				r.push(`走到机器旁。`);
			} else {
				r.push(`accepts ${his} 命运。`);
			}
		} else {
			r.push(`把手放在${his}肩上表示确认，然后引导${him}走向机器。`);
		}
		if (hasAnyArms(slave)) {
			r.push(`${He}轻轻抚摸着它闪亮的金属表面，神情惆怅。`);
			if (V.dairyStimulatorsSetting > 1) {
				r.push(`${He} 轻轻抚摸着那将很快插入 ${his} 肛门的巨大阴茎。它比 ${his} 的拳头还要宽。`);
				if (canTalk(slave)) {
					r.push(Spoken(slave, `"我这肛门在经历这一切之后恐怕再也无法享受肛交了。"`));
				} else {
					r.push(`${He}开玩笑地比划着，说这之后${his}的后洞什么也塞不进去了。`);
				}
			}
			if (V.dairyPregSetting > 1 && impregnator) {
				r.push(`${He}考虑那巨大的假阴茎，当${he}受孕时，它会充满精液填满${him}，而当${he}怀孕时，它会换成射精药物。`);
				if (canTalk(slave)) {
					r.push(Spoken(slave, `"我猜那东西要碰到我的宫颈是毫不费力了。"`));
				} else {
					r.push(`${He} 知道让 ${him} 怀孕不会有任何困难。`);
				}
			}
			if (V.dairyFeedersSetting > 1) {
				r.push(`${He} 移动 ${his} 的手到将占据 ${his} 喉咙的丁丁上，喂食 ${him}。`);
				if (canTalk(slave)) {
					r.push(
						Spoken(slave, `"我、我没办法说太、太多话，"`),
						`${he} ${say}s 悲伤地。`,
						Spoken(slave, `"所、所以，我最后再说一次，${Master}：我爱你。"`)
					);
				} else {
					r.push(`${He}知道${he}不会再有这样的机会了，所以${he}含泪对你说了最后一句“我爱你”。`);
				}
			}
		}
		App.Events.addParagraph(node, r);
		r = [];
		if (hasAnyArms(slave)) {
			r.push(`${He}`);
			if (slave.clothes !== "no clothing") {
				r.push(`strips and`);
			}
			r.push(`爬进机器的怀抱。`);
		} else {
			r.push(`另一名奴隶帮助 ${him}`);
			if (slave.clothes !== "no clothing") {
				r.push(`脱光衣服，把${him}放进去`);
			} else {
				r.push(`into`);
			}
			r.push(`the machine.`);
		}
		if (canTalk(slave)) {
			r.push(
				Spoken(slave, `"${Master},"`),
				`${he} 喘着气说，眼泪此刻迅速涌出。`,
				Spoken(slave, `"C-can you`)
			);
			if (hasAnyArms(slave)) {
				r.push(
					Spoken(slave, `在它启、启动的时候握、握着我的手好吗？求你了？"`),
					`你握住${his}的手，束带自动收紧，使${him}无法动弹。${He}紧紧握住你的手。`
				);
			} else {
				r.push(
					Spoken(slave, `激、激活的时候陪着我好吗？求你了？"`),
					`你站在一旁，看着绑带自动收紧，让${him}无法动弹。`
				);
			}
		} else {
			r.push(`从${his}脸上流下的泪水可以看出，${he}不想这么早离开你。`);
			if (hasAnyArms(slave)) {
				r.push(`你握住${his}的手，束带自动收紧，使${him}无法动弹。${He}紧紧握住你的手。`);
			} else {
				r.push(`你站在一旁，看着绑带自动收紧，让${him}无法动弹。`);
			}
		}
	} else if (slave.devotion > 20) {
		r.push(`${He} 拼命想表现得勇敢并服从，但当 ${his} 的命运在 ${him} 心中浮现时，${his} 的勇气和调教都辜负了 ${him}。`);
		if (!hasAnyLegs(slave)) {
			r.push(`${He} 试图从机器旁扭动挣脱，所以`);
		} else {
			r.push(`${He}转身想跑，于是`);
		}
		if (V.MilkmaidID !== 0) {
			r.push(`${S.Milkmaid.slaveName} 是`);
		} else {
			r.push(`you are`);
		}
		r.push(`obliged to`);
		if (!isAmputee(slave)) {
			r.push(`制服${him}并绑住${him}，`);
		} else {
			r.push(`place ${him},`);
		}
		r.push(`一边哀求啜泣，一边投入机器的怀抱。`);
		if (canTalk(slave)) {
			r.push(
				Spoken(slave, `"请, ${Master}!"`),
				`${he} begs.`,
				Spoken(slave, `"Please no!`)
			);
			if (V.dairyStimulatorsSetting > 1) {
				r.push(Spoken(slave, `我——它会把我的——肛门弄得太宽，我以后就无法进行肛交了！`));
			}
			if (V.dairyPregSetting > 2 && impregnator) {
				r.push(Spoken(slave, `我的子宫承受不了！我会爆开！而且我的阴道会因为 dildo 和分娩而毁掉！`));
			} else if ((V.dairyPregSetting > 1) && impregnator) {
				r.push(Spoken(slave, `我——我的——阴道会被 dildo 和分娩时的扩张拉得那么宽！`));
			}
			r.push(Spoken(slave, `我、我什么都愿意做！"`));
		} else {
			r.push(`${He}可怜地哀求不要这样，什么都行，甚至竭力想表达那台机器会对${him}做什么，但这不会对${him}有任何好处。`);
		}
	} else {
		r.push(`${he}一意识到${his}的命运，${He}便开始哭泣。`);
		if (slave.trust >= -20) {
			r.push(`${He}怕你，但还没怕到${he}不会反抗这事的程度。`);
		}
		if (hasAnyLegs(slave)) {
			r.push(`${He} 试图从机器旁扭动挣脱，所以`);
		} else {
			r.push(`${He}转身想跑，于是`);
		}
		if (V.MilkmaidID !== 0) {
			r.push(`${S.Milkmaid.slaveName} 是`);
		} else {
			r.push(`you are`);
		}
		r.push(`obliged to`);
		if (!isAmputee(slave)) {
			r.push(`制服${him}并绑住${him}，`);
		} else {
			r.push(`place ${him},`);
		}
		r.push(`一边哀求啜泣，一边投入机器的怀抱。`);

		if (canTalk(slave)) {
			r.push(
				Spoken(slave, `"请, ${Master}!"`),
				`${he} begs.`,
				Spoken(slave, `"Please no!`)
			);
			if (V.dairyStimulatorsSetting > 1) {
				r.push(Spoken(slave, `我、它会让我的肛门变得如此松弛，以至于我再也无法进行肛交了！我承、承诺从现在开始我会做个乖巧的小婊子！`));
			}
			if (V.dairyPregSetting > 2 && impregnator) {
				r.push(Spoken(slave, `我的子宫……子宫……不能承受这么多孩子！我会爆开的！我的阴道……阴道……也承受不了那个阴茎！我不想一次又一次地怀孕……`));
			} else if ((V.dairyPregSetting > 1) && impregnator) {
				r.push(Spoken(slave, `我、我的阴道无法承受那个阴茎！我不想一次次地怀孕...`));
			}
			r.push(Spoken(slave, `我、我什么都愿意做！"`));
		} else {
			r.push(`${He} 可怜巴巴地乞求你怜悯 ${him}，不要让 ${him} 遭受机器的“特色功能”，但这不会对 ${him} 有任何好处。`);
		}
	}

	if (slave.lactation > 0) {
		r.push(`一个又大又软的杯罩吸附上来`);
		if (slave.nipples === "fuckable" || slave.nipples === "flat") {
			r.push(`over`);
		} else {
			r.push(`to`);
		}
		r.push(`${his} 的每个乳头。`);
		if (slave.nipples === "inverted") {
			r.push(`${He} 因吸力粗暴地将 ${his} 倒置的乳头吸进杯中而痛苦地喘息。`);
		} else if (slave.nipples === "fuckable") {
			r.push(`${He} 惊讶地发现一根阴茎形状的杆子粗暴地插入了 ${his} 的乳头，以便更好地采集 ${his} 的乳汁。`);
		}
	}
	if (slave.balls > 0) {
		if (slave.dick > 0) {
			r.push(`第一剂药物嘶嘶作响地注入${him}，`);
			if (slave.dick > maxErectionSize(slave) + 2) {
				r.push(`而${his}翻起白眼，${his}的大量血液涌入${his}的阴茎，但它仍然疲软。`);
			} else if (slave.dick > maxErectionSize(slave)) {
				r.push(`${he}瘫软下来，因为${his}大量血液涌向那里，使${him}半勃起来。`);
			} else {
				r.push(`让 ${him} 达到完全勃起。`);
			}
			r.push(`${He} 感到惊讶，因为温暖潮湿的腔体包围了 ${his} 的阴茎。`);
		} else {
			if (slave.lactation > 0) {
				r.push(`Another`);
			} else {
				r.push(`A big soft`);
			}
			r.push(`杯子贴在${his}前面小小的精液孔上。`);
		}
	}
	r.push(`一个护目镜降下遮住${his}的脸，让${his}的头脑至少得到最低限度的刺激。`);
	if (canHear(slave) && !canSee(slave)) {
		r.push(`它将播放来自以下来源的音频`);
	} else {
		r.push(`它将显示花哨的`);
	}
	r.push(`hardcore pornography featuring`);
	if (V.dairyFeedersSetting > 1) {
		r.push(`throatfucking, cum swallowing,`);
	}
	if (V.dairyPregSetting > 1 && impregnator) {
		r.push(`无保护措施的阴道性交、怀孕、分娩，`);
	}
	if (slave.balls > 0) {
		r.push(`射精的阴茎，肛门刺激，`);
	}
	if (slave.lactation > 0) {
		r.push(`胸部扩张，女性被挤奶，`);
	}
	r.push(`and brutal sodomy.`);
	if (!canHear(slave) && !canSee(slave)) {
		r.push(`当然，${he}不会享受这一切，只能完全任由贯穿${his}肉体的感觉摆布。`);
	}
	App.Events.addParagraph(node, r);
	r = [];

	// Prepatory Raper
	if (slave.anus < 3 || (slave.vagina < 3 && slave.vagina > -1)) {
		r.push(`机器检测到${he}需要预备强奸器的处理，才能成功插入${him}；它固定住${him}，同时预备强奸器沿天花板上的轨道滑动。它停在奴隶毫无防备的身体上方，将器具伸向${him}。${He}看不到也听不到它，但${he}感觉到有事发生，不禁颤抖起来。`);
		if (V.dairyPregSetting > 1 && slave.vagina > -1 && slave.vagina < 3) {
			r.push(`${His} 的阴道还远未准备好接受药物的通过 ${impregnator ? `from the giant dildo` : `精液涌入，新奴隶产出`}。新机器给 ${him} 彻底润滑，然后`);
			if (slave.vagina === 0) {
				r.push(`<span class="virginity loss">夺走${his}的童贞</span>`);
				slave.vagina = 1;
			} else {
				r.push(`开始与 ${him} 交配`);
			}
			r.push(`带着一个尺寸适中的假阴茎。`);
		}
		if (V.dairyStimulatorsSetting > 1 && slave.anus < 3) {
			r.push(`${He} 几乎会一直通过 ${his} 的嘴喝水，但这还不够。${He} 必须从两端吸收水分和营养，才能跟上 ${he} 产生的排出量。`);
			if (V.dairyPregSetting > 1 && slave.vagina > -1 && slave.vagina < 3) {
				r.push(`它`);
			} else {
				r.push(`The new machine`);
			}
			r.push(`把${his}的屁股灌满润滑剂，然后插入${his}`);
			if (slave.anus === 0) {
				r.push(`<span class="virginity loss">处女肛门</span>`);
				slave.anus = 1;
			} else {
				r.push(`rectum`);
			}
			r.push(`轻柔地。`);
		}
		r.push(`${He}逐渐地进行工作，但每次${he}稍微放松一点，现在不够大的假阴茎就会被更大的一个替换，最终甚至会用多个。`);
		if (V.dairyPregSetting > 1 && slave.vagina > -1 && slave.vagina < 3) {
			if (V.dairyStimulatorsSetting > 1 && slave.anus < 3) {
				r.push(`${He}从阴道和肛门中的假阴茎开始，经过多种有趣的双重穿透组合，直到${he}的两个色情明星尺寸的假阴茎在${his}的阴道中进进出出，另外两个则在${his}的肛门中进行着疯狂的插入。`);
				slave.vagina = 3;
				slave.anus = 3;
			} else {
				r.push(`${His} 女性从普通的阴茎玩具逐渐升级到大号阴茎玩具，再到两个阴茎玩具，依此类推，直到${he}正在使用相当于两个色情明星阴茎的尺寸。`);
				slave.vagina = 3;
			}
		} else if (V.dairyStimulatorsSetting > 1 && slave.anus < 3) {
			r.push(`${His} 老子从普通阴茎玩偶升级到大阴茎玩偶，再到两个阴茎玩偶，依此类推，直到 ${he} 的屁股里同时插着两个色情明星的阴茎。`);
			slave.anus = 3;
		}
		r.push(`这是一个漫长的过程，尽管`);
		if (slave.devotion > 95) {
			r.push(`${he}起初从中获得快感，`);
		} else if (slave.devotion > 60) {
			r.push(`${he} 尽了${his}最大努力去享受${himself}，持续了一阵，`);
		} else if (slave.devotion > 20) {
			r.push(`${he}一开始试着放松，让${himself}好受一些，`);
		} else {
			r.push(`${he} 哭了一阵，试图挣脱，`);
		}
		r.push(`${he}因极度疲惫而瘫倒在机器旁。准备工作完成后，预备性挤奶器撤回，让挤奶机开始工作。从 ${slave.slaveName} 的折磨开始到现在才过去几个小时，但 ${he} 现在已准备好开始回馈。机器用一剂药物让 ${him} 恢复活力。`);
		App.Events.addParagraph(node, r);
		r = [];
	}

	if (V.dairyPregSetting > 1 && slave.vagina > -1) {
		r.push(`${His}的阴道先来。${He}放松${his}松弛的屄，以容纳那象一般巨大的假阳具，但尽管${his}竭尽全力，它滑入时还是逼得${him}倒吸一口气。它暂时静止不动，但${slave.slaveName}知道这只是开始，而${he}已经觉得胀得快裂开了。`);
		if (slave.devotion > 95) {
			r.push(`${He}又深吸了几口气，尽${his}所能保持冷静。`);
		} else if (slave.devotion > 60) {
			r.push(`惊恐之下，${he}哭得更厉害了。`);
		} else if (slave.devotion > 20) {
			r.push(`惊恐之下，${he}哭得更厉害了。`);
		} else {
			r.push(`惊恐之下，${he}开始`);
			if (!canTalk(slave)) {
				r.push(`soundlessly`);
			}
			r.push(`scream and cry.`);
		}
	} else if (V.dairyPregSetting > 0 && slave.vagina > -1) {
		if (slave.devotion > 95) {
			r.push(`${He} 愉悦地呻吟`);
		} else if (slave.devotion > 60) {
			r.push(`${He} gasps`);
		} else if (slave.devotion > 20) {
			r.push(`${He} 恐惧地呻吟`);
		} else {
			r.push(`${He} 痛苦地呻吟`);
		}
		r.push(`当机器将一个温暖且润滑的 dildo 插入 ${his} 的阴道时。`);
		if (slave.vagina === 0) {
			r.push(`这打破了${his}<span class="virginity loss">处女的阴道。</span>`);
		}
	}
	if (V.dairyStimulatorsSetting > 1) {
		r.push(`${His}的肛门接下来。一个与人类最大阴茎大小相当的辅助 dildo 首先插入，剧烈地摩擦${him}，如果${he}不是已经非常松弛的话，${he}可能会受伤。`);
		if (slave.devotion > 95) {
			r.push(`${He}放松下来，尽${his}最大努力享受${himself}，${his}的脸颊因兴奋而泛红。${his}的括约肌充分扩张后，机器抽出假阳具，在${his}的肛门开始闭合之前，用主器具替换了它。尽管已有准备，它还是太过巨大，${he}恐惧地呻吟起来，${he}感觉到头部触到${his}的臀部。随着${his}的肛门容纳这庞然大物，呻吟变成了一声低沉的长哼。当它完全进入后，假阳具开始抽出以进行第一次抽送，而${he}`);
			if (canTalk(slave)) {
				r.push(`低语道：“${Master}，它好……好大。”${He}放松下来，重新镇定${himself}，然后补充道：“我能行的。”`);
			} else {
				r.push(`开始为自己的尺寸感到苦恼，随后放松下来并重新想起 ${himself}。${He} 微笑着向你表示 ${he} 能做到这一点。`);
			}
		} else if (slave.devotion > 60) {
			r.push(`${He} tries to`);
			if (slave.skill.anal > 10) {
				r.push(`应用${his}肛门训练，`);
			} else {
				r.push(`relax,`);
			}
			r.push(`但它对${his}的屁股如此无情地进行着性交，以至于${he}最终放弃了，完全放松下来。这就是机器所追求的效果；它撤回了 dildo，而在${his}的肛门还未来得及闭合之前，就用主仪器替换了它。尽管有准备，它还是如此巨大，以至于${he}开始`);
			if (!canTalk(slave)) {
				r.push(`silently`);
			}
			r.push(`当${he}感觉到头部触碰到${his}的臀部时惊恐地尖叫。${His}`);
			if (canTalk(slave)) {
				r.push(`喊叫变成拖长的尖叫`);
			} else {
				r.push(`无谓的喊叫变成了挣扎`);
			}
			r.push(`就像 ${his} 的肛门容纳了那巨大的东西。当 ${he} 最终气喘吁吁地在 ${his} 的束缚中瘫倒时，假阴茎开始撤回进行第一次抽插，而 ${he}`);
			if (canTalk(slave)) {
				r.push(`低声呢喃道："${Master}，太、太大了。好、好痛。"`);
			} else {
				r.push(`试图告诉你，它对于${his}的洞来说太大了。`);
			}
		} else if (slave.devotion > 20) {
			r.push(`${he} 哭着试图`);
			if (slave.skill.anal > 10) {
				r.push(`应用${his}肛门训练，`);
			} else {
				r.push(`relax,`);
			}
			r.push(`but it fucks ${his} butt so mercilessly that ${he} eventually gives up and relaxes completely. This is what the machine was aiming for; it withdraws the dildo, and before ${his} sphincter can close, it replaces it with the main instrument. Despite the preparation, it's so huge that ${he} begins to beg desperately as ${he} feels the head touch ${his} buttocks. ${His}`);
			if (canTalk(slave)) {
				r.push(`呜咽变成拖长的尖叫`);
			} else {
				r.push(`无声的呜咽化作挣扎`);
			}
			r.push(`正如 ${his} 的肛门容纳了那巨大的东西。当 ${he} 最终气喘吁吁地在 ${his} 的束缚中瘫倒时， dildo 开始撤出进行第一次抽插， ${he} 被痛苦的抽搐所折磨。`);
		} else {
			r.push(`${He}显然以为这就是${his}的屁股将要遭受的，并不喜欢这样。${He}大错特错。当${he}终于放松下来时，机器抽出假阳具，在${his}的括约肌闭合之前，用主器具替换了它。`);
			if (canTalk(slave)) {
				r.push(`${He}因意识到真相而惊恐尖叫，开始拼命乞求，${he}感到其头部触到了${his}的臀部。${His}的哭喊变成了一声拖长的尖叫，${his}的肛门容纳了那巨大的东西。`);
			} else {
				r.push(`${He}带着醒悟的恐惧试图把${himself}从机器上甩开，开始拼命挣扎，${he}感到其头部触到了${his}的臀部。${His}的努力加倍，而${his}的肛门容纳了那巨大的东西。`);
			}
			r.push(`当${he}终于气喘吁吁地瘫倒在${his}的束缚中时，dildo开始进行第一次抽插，而${he}则因哭泣而痛苦不堪。`);
		}
		if (V.dairyPregSetting > 1 && slave.vagina > -1) {
			r.push(`在 ${his} 阴道内的假阴茎也开始与 ${him} 发生性关系。在 ${his} 极其扩大的孔之间，${his} 被拉伸的会阴几乎完全不可见。`);
		}
	} else if (V.dairyStimulatorsSetting > 0) {
		if (slave.devotion > 95) {
			r.push(`${He} 咽着口水，因为机器将一个大阴茎推入 ${his} 的臀部，并开始猛烈地 sodomize ${him}。`);
		} else if (slave.devotion > 60) {
			r.push(`${He} 哭泣着，因为机器将一个大阴茎推入 ${his} 的臀部，并开始猛烈地 sodomize ${him}。`);
		} else if (slave.devotion > 20) {
			r.push(`${He} 哭泣着，因为机器将一个大阴茎推入 ${his} 的臀部，并开始猛烈地 sodomize ${him}。`);
		} else {
			r.push(`${He} 在机器将一个大 dildo 推入 ${his} 的 butt 并开始猛烈地 sodomize ${him} 时哭泣。`);
		}
	}
	if (V.dairyFeedersSetting > 1) {
		if (slave.devotion > 95) {
			r.push(`机械臂撬开${his}的下颌，一根阴茎滑入${his}的喉咙，来回调整了一会儿，以找到既能最大程度深入、又能让${he}仍能通过${his}的鼻子呼吸的最佳位置。随着嘶的一声，食物开始沿着阴茎涌下${his}的喉咙。`);
		} else if (slave.devotion > 60) {
			if (canTalk(slave)) {
				r.push(`${He}想说些什么，但${he}已经来不及了。`);
			}
			r.push(`机械臂强行撬开${his}的下颌，一根阴茎滑入${his}的喉咙，来回调整了一会儿，以找到既能最大程度深入、又能让${he}仍能通过${his}的鼻子呼吸的最佳位置。随着嘶的一声，食物开始沿着阴茎涌下${his}的喉咙。`);
		} else if (slave.devotion > 20) {
			r.push(`${His}的哭声戛然而止，操纵者强行撬开${his}的嘴，一根阴茎滑入${his}的喉咙，在里面摆弄了一阵，寻找能最大限度深入、同时让${he}还能用${his}鼻子呼吸的最佳位置。`);
		} else {
			r.push(`${He} cries hopelessly,`);
			if (canTalk(slave)) {
				r.push(
					Spoken(slave, `"我、我永远都、都离不开这、这里了，对吧——"`),
					`${His} noise`
				);
			} else {
				r.push(`until ${his} sobbing`);
			}
			r.push(`突然中断，因为操控者强行撬开${his}的下巴，一根阴茎滑入${his}的喉咙，在里面调整了一阵，寻找既能最大程度插入、又能让${he}仍能通过${his}鼻子呼吸的最佳位置。`);
		}
	} else if (V.dairyFeedersSetting > 0) {
		if (slave.devotion > 95) {
			r.push(`机器给 ${him} 一根阳具供其吮吸。`);
		} else if (slave.devotion > 60) {
			if (canTalk(slave)) {
				r.push(`${He}想说些什么，但${he}已经来不及了。`);
			}
			r.push(`机器给 ${him} 一根阳具供其吮吸。`);
		} else if (slave.devotion > 20) {
			r.push(`${His}的哭声戛然而止，因为机器把一根阳具塞进${him}嘴里让其吮吸。`);
		} else {
			r.push(`${He} cries hopelessly,`);
			if (canTalk(slave)) {
				r.push(
					Spoken(slave, `"我、我永远都、都离不开这、这里了，对吧——"`),
					`${His} noise`
				);
			} else {
				r.push(`until ${his} sobbing`);
			}
			r.push(`突然被切断，因为机器将一根阳具强行塞进${his}的嘴里。`);
		}
	}

	App.Events.addParagraph(node, r);
	r = [];
	r.push(`随着各种注入器插入并开始工作，机器开始将必要的液体喷射进${his}的身体。你看不到多少直接证据，但从机器周围各处正在排空的储液罐可以清楚看出液体正大量涌入。`);
	if (V.dairyStimulatorsSetting > 1) {
		r.push(`那根巨大的阴茎操着${his}的屁眼，射出工业润滑剂、水分、营养和药物，供${his}的下肠道吸收。`);
	} else if (V.dairyStimulatorsSetting > 0) {
		r.push(`插入 ${his} 臀部的阴茎射出水分、营养和药物，被 ${his} 的结肠吸收。`);
	}
	if (V.dairyPregSetting > 1 && impregnator) {
		r.push(`在${his}的阴道里的假阴茎射出精液、生育药物和旨在引起无法控制的自然润滑的药物，因此不会对${him}造成太严重的伤害。`);
	} else if (V.dairyPregSetting > 0 && impregnator) {
		r.push(`${his} 阴道内的 dildo 射出精液和生育药物`);
	} else if (V.dairyPregSetting > 0 && slave.vagina > -1) {
		r.push(`${his}阴道里的${V.dairyPregSetting > 1 ? 'massive ' : ''}假阳具射出药物，操着${him}的${V.dairyPregSetting ? 'relentlessly' : 'mechanically'}。`);
	}
	if (V.dairyFeedersSetting > 0) {
		r.push(`嘶的一声，更多含有水分、营养和药物的液体开始经由${his}口中的阴茎涌入，并顺着${his}的喉咙流下。`);
	}
	r.push(`最后，多个注射器附着在${him}上，开始用超音速射流将药物无针注入${him}。`);
	if (slave.devotion > 95) {
		r.push(`${His} 双眼猛地睁大，${he}`);
		if (canHear(slave)) {
			r.push(`hears and`);
		}
		r.push(`感觉到注射的次数。${He}知道这些药物并非没有副作用，而${he}每分钟都被注射一整天的剂量。${He}鼓起${his}的决心，再次放松下来，依靠${his}知道你想让${him}接受这个命运的事实。`);
	} else if (slave.devotion > 60) {
		r.push(`${His} 双眼猛然睁大，${he} 因恐惧而僵住，此时 ${he}`);
		if (canHear(slave)) {
			r.push(`hears and`);
		}
		r.push(`感受到注射的次数。${He}知道这些药物并非没有副作用，而${he}每分钟都被注射一整天的正常剂量。${He}明显试图接受这一切，知道你想让${him}屈从于这种命运。`);
	} else if (slave.devotion > 20) {
		r.push(`从 ${his} 眼中涌出的泪水流得更快了，${he}`);
		if (canHear(slave)) {
			r.push(`hears and`);
		}
		r.push(`感受到注射的次数。${He}知道这些药物并非没有副作用，而${he}每分钟都被注射一整天的正常剂量。`);
	} else {
		r.push(`${He} 开始拼命挣扎，随着${he}`);
		if (canHear(slave)) {
			r.push(`hears and`);
		}
		r.push(`感受到注射的次数。${He}知道这些药物并非没有副作用，而${he}每分钟都被注射一整天的正常剂量。`);
	}
	App.Events.addParagraph(node, r);
	r = [];
	r.push(`液体开始从${him}体内流出。药物作用强烈，尽管一切，${he}经历了一次如此强烈的高潮，很明显这就是为什么绑住${him}的皮带被加固的原因。`);
	if (slave.balls > 0) {
		if (V.dairyStimulatorsSetting > 0) {
			if (slave.dick > 0) {
				r.push(`肛门 dildo 更猛烈地插入 ${him}。`);
			} else {
				r.push(`如果${he}有阴茎，它将被一个温暖的接收器抚摸，但${he}没有。挤奶器被迫毫无怜悯地强奸${his}的屁股，以迫使${him}射精。`);
			}
			if (V.dairyFeedersSetting > 1) {
				r.push(`${He} 尽力在 ${his} 嘴里的 dildo 周围发出尖叫。`);
			}
		}
		if (slave.scrotum > 0) {
			r.push(`${His} 睾丸随着 ${he} 收紧`);
		} else {
			r.push(`${He}`);
		}
		r.push(`将一绳又一绳的精液射入机器中。`);
	}
	if (slave.genes === GenderGenes.FEMALE && slave.prostate > 0 && slave.balls === 0 && slave.vagina > -1) {
		r.push(`${He}朝机器喷出一股女精。`);
	}
	if (slave.lactation > 0) {
		r.push(`吸吮${his}乳头的杯子不停地工作着，${his}的乳汁使通入机器的透明管道变得洁白。`);
		slave.lactationDuration = 2;
		slave.boobs -= slave.boobsMilk;
		slave.boobsMilk = 0;
	}
	r.push(`机器继续 fucking ${him}，即使 ${his} 达到高潮。`);
	if (slave.devotion > 95) {
		r.push(`${V.dairyFeedersSetting > 0 ? `Though it'很难说，它's possible ${he}'s smiling around the dildo in ${his} 嘴。 ` : ''}${He} 可能已经是个调教得如此彻底的性奴，以至于 ${he} can stand up to a life of nothing but drugs, milking, and an endless string of orgasms. To ease ${his} acclimation to ${his} 新生活，药物混合剂被调整，以 ${his} orgasm fades,`);
	} else if (slave.devotion > 60) {
		r.push(`尽管 ${his} 试图强作勇敢，泪水开始从后面渗出 ${his} visor as ${he} realizes that there will be no respite from the penetration. The drug cocktail is adjusted as ${his} orgasm fades,`);
	} else if (slave.devotion > 20) {
		r.push(`为了缓解 ${his} acclimation to ${his} 新生活，药物混合剂被调整，以 ${his} orgasm fades,`);
	} else {
		r.push(`To allow ${him} some rest despite ${his} 惊恐之中，药物混合剂随之调整，以 ${his} orgasm fades,`);
	}
	r.push(`to put ${him} to sleep. ${He} slumps against the machine as ${he} drops off.`);
	if (hasAnyArms(slave)) {
		r.push(`${His} 紧紧攥着你手的那只手终于松开了，之前攥得生疼。`);
	}
	if (V.dairyStimulatorsSetting > 1 && slave.anus < 4) {
		r.push(`${His} 肛门尚未被撑开到足以承受所需的满功率设置，因此 ${he} is gently sodomized as ${he} sleeps to get ${his} 括约肌已经习惯了它的永久占据者。`);
	}
	if (slave.belly < 1500) {
		r.push(`${His} 腹部已经开始因大量射入的液体而鼓胀起来 ${his} throat and into ${his} stomach,`);
		if (slave.ovaries === 1) {
			r.push(`inside ${his} womanhood and into ${his} womb, and`);
		}
		r.push(`up ${his} butt and into ${his} lower intestine.`);
	}

	r.push(`奶牛圈舍重归寂静。`);
	App.Events.addParagraph(node, r);
	return node;
};
