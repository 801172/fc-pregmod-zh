App.Events.REShelterInspection = class REShelterInspection extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.shelterAbuse <= 5,
		];
	}

	actorPrerequisites() {
		return [[s => isShelterSlave(s)]];
	}

	get weight() {
		return Math.max(V.shelterAbuse, 1);
	}

	execute(node) {
		const r = [];
		V.nextButton = " ";

		const enslaveCost = 10000;

		// Inspectee
		const [inspectee] = this.actors.map(s => getSlave(s));
		const originSlave = getGenePoolRecord(inspectee);
		const {
			He, His,
			he, his, him, girl
		} = getPronouns(inspectee);
		const {say} = getEnunciation(inspectee);

		// Inspector
		const inspector = generateInspector();
		const {
			He2, His2,
			he2, his2, him2, woman2
		} = getPronouns(inspector).appendSuffix("2");
		const {say: say2} = getEnunciation(inspector);

		const {
			HisA,
			heA, hisA, girlA
		} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		const {himP} = getPronouns(V.PC).appendSuffix("P");

		App.Events.drawEventArt(node, [inspector, inspectee]);

		r.push(`你的助手在顶层公寓的入口处通报有访客到来，并补充说`);
		if (V.assistant.personality > 0) {
			r.push(`with disapproval`);
		}
		r.push(`那是一位来自奴隶收容所的检查员。`);
		if (V.assistant.personality > 0) {
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`${HisA} 的虚拟形象的阴茎和触手头发都无力地垂下； ${heA} 是一个沮丧的小画面，一个被阴茎阻塞的怪物 ${girlA}。`);
					break;
				case "shemale":
					r.push(`${HisA} 的化身阴茎（令人震惊地）是软的；${heA} 是一个沮丧的小画面，描绘着一个被阻断的跨性别者。`);
					break;
				case "hypergoddess":
					r.push(`${HisA}的头像把${hisA}双臂放在${hisA}宽阔的胯部上，做出一副${heA}想训斥人的表情。`);
					break;
				case "loli":
				case "preggololi":
					r.push(`${HisA} 的化身移开目光，${hisA} 脸上带着愠怒的神色。`);
					break;
				case "amazon":
					r.push(`${HisA}的人偶一屁股坐下生着闷气，漫不经心地摆弄着${hisA}的骨制项链。`);
					break;
				case "businesswoman":
					r.push(`${HisA} 化身轻点脚尖，啧了一声，越过 ${hisA} 的眼镜上缘，带着责备地看过去。`);
					break;
				case "fairy":
				case "pregnant fairy":
					r.push(`${HisA}的化身愤怒地嗡嗡盘旋。`);
					break;
				case "angel":
					r.push(`${HisA}的头像让${hisA}的肩膀垮下来，叹了口气。“祝你好运。”`);
					break;
				case "cherub":
					r.push(`${HisA}的化身愤怒地扑扇盘旋。`);
					break;
				case "incubus":
					r.push(`${HisA}的化身完全疲软，愤怒地嘟囔着；${heA}是一副被搅了好事的梦魔垂头丧气的小模样。`);
					break;
				case "succubus":
					r.push(`${HisA}的头像气呼呼地嘟囔着；${heA}是一副沮丧的小模样，就像一个被剥夺了${hisA}心爱玩具的发情${girlA}。`);
					break;
				case "imp":
					r.push(`${HisA}头像气呼呼地扑腾着，吹出一声长长的吐舌声。`);
					break;
				case "witch":
					r.push(`${HisA}的化身试图消失，却只成功脱掉了${hisA}的衣服，并把${hisA}的双脚粘在地板上。`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`${HisA}头像正以极不自然的方式抽动着。`);
					break;
				case "goddess":
					r.push(`${HisA}的头像把${hisA}双臂交叉抱在${hisA}胸前（勉强）并做出一副${heA}想训斥人的表情。`);
					break;
				case "schoolgirl":
					r.push(`${HisA}的头像发了一通学校${girlA}式的小脾气，伸出${hisA}舌头并吹出嘲弄的噗噗声。`);
					break;
				default:
					r.push(`${HisA}头像变成了责备的蓝色，还缩小了一点。`);
			}
		}
		r.push(`检查员没等迎接，就抬头看向最近的摄像头，要求放自己进去。${He2}是一位年长的${woman2}，灰白的头发盘成发髻，把一台平板电脑像盾牌一样抱在${his2}胸前。`);
		r.push(Spoken(inspector, `"我是来检查${originSlave.slaveName}的，${(originSlave.slaveName !== inspectee.slaveName) ? ` or as you call ${him}, ${inspectee.slaveName},` : ``}"`));
		r.push(`${he2} 对着镜头咆哮。`);

		App.Events.addParagraph(node, r);

		const responses = [
			new App.Events.Result(`Amusing. Enslave ${him2}`, enslaveInspector, `这将花费 ${cashFormat(enslaveCost)}`)
		];
		if (S.Bodyguard || V.mercenaries > 1 || (V.SF.Toggle && V.SF.Active >= 1)) {
			responses.push(new App.Events.Result(`将 ${him2} 护送离开你的地产`, escortInspectorOut));
		}
		if ((V.dairy > 0) && (V.dairyRestraintsSetting > 1) && (inspectee.assignment === Job.DAIRY)) {
			responses.push(new App.Events.Result(
				`奴隶被固定在${V.dairyName}的挤奶机上，检查员也将如此。`,
				dairyInspector,
				`这将花费 ${cashFormat(enslaveCost / 2)}`
			));
		} else if ((V.arcade > 0) && (inspectee.assignment === Job.ARCADE)) {
			responses.push(new App.Events.Result(
				`这名奴隶不过是 ${V.arcadeName} 的一个肉洞，检查员也将如此`,
				arcadeInspector,
				`这将花费 ${cashFormat(enslaveCost / 2)}`
			));
		} else if ((inspectee.assignment === Job.AGENT) || (inspectee.assignment === Job.AGENTPARTNER)) {
			responses.push(new App.Events.Result(`你的奴隶在另一座生态建筑中`, agent));
		} else if (inspectee.fuckdoll > 0) {
			responses.push(new App.Events.Result(`这名奴隶不过是个乳胶包裹的人偶，检查员也将如此`, fuckdollInspector, `这将花费 ${cashFormat(enslaveCost / 2)}`));
		} else {
			responses.push(new App.Events.Result(`Allow the inspection`, allow));
		}

		App.Events.addResponses(node, responses);

		function enslaveInspector() {
			const el = new DocumentFragment();
			const r = [];
			cashX(forceNeg(enslaveCost), "slaveTransfer", inspector);
			r.push(`${V.assistant.name}将${him2}领进你的顶层公寓，并让${him2}忙上几分钟，而这正是你所需的时间，用来绕过收容所的各种法律和合同防线——这些防线本该阻止奴隶主做出你正在做的事。幸运的是，你比大多数人更聪明，也更富有，你成功了。你让人把${him2}带进办公室，看到${him2}时你很满意。${He2}不再年轻，${he2}也不漂亮，但${his2}西装掩盖不了${his2}的大屁股，而且${he2}正用${he2}保护性地紧抱在${his2}胸前的平板电脑，遮住一对丰满的成熟乳房。${He2}完全知道发生了什么，用锐利的目光盯着你。`);
			r.push(Spoken(inspector, `"几个月后，"`));
			r.push(`${he2}恶狠狠地${say2}，`);
			r.push(Spoken(inspector, `“当你用激素、药物和训练把我填满，我求你${(V.PC.dick !== 0) ? `stick your tiny little dick up` : `fist`} 我的 asshole，记住这一点。这是条件反射、自我保护和斯德哥尔摩综合征在说话，而不是我。我认为你是个 ${(V.PC.title === 1) ? `sad bastard` : `vile cunt`}, and I always will."`));

			V.shelterAbuse += 10;
			allowContinue();
			r.push(App.UI.newSlaveIntro(inspector));
			App.Events.addParagraph(el, r);
			return el;
		}

		function escortInspectorOut() {
			const r = [];
			const el = new DocumentFragment();
			r.push(`You along with`);
			if (S.Bodyguard) {
				r.push(`你的保镖${SlaveFullName(S.Bodyguard)}`);
				if (V.mercenaries > 1 || (V.SF.Toggle && V.SF.Active >= 1)) {
					r.push(`and`);
				}
			}
			if (V.mercenaries > 1 && (V.SF.Toggle && V.SF.Active >= 1)) {
				r.push(`一支由 ${V.mercenariesTitle} 和 ${V.SF.Lower} 共同组成的队伍`);
			} else if (V.SF.Toggle && V.SF.Active >= 1) {
				r.push(`一队${V.SF.Lower}`);
			} else if (V.mercenaries > 1) {
				r.push(`一队${V.mercenariesTitle}`);
			}
			r.push(`强行将检查员押送出你的产业。你刚回到顶层公寓，就收到了判定你被永久禁止进入奴隶收容所的消息。`);
			V.shelterAbuse += 100;
			allowContinue();

			App.Events.addParagraph(el, r);
			return el;
		}

		function dairyInspector() {
			const r = [];
			const el = new DocumentFragment();
			assignJob(inspector, "work in the dairy");
			inspector.lactation = 1;
			inspector.lactationDuration = 2;
			inspector.clothes = "no clothing";
			cashX(forceNeg(enslaveCost / 2), "slaveTransfer", inspector);
			r.push(`${inspectee.slaveName}被接到挤奶机上，所以让检查员报告${inspectee.slaveName}在工业命运中那壮观的生产力是极不明智的。于是，你礼貌地迎接${him2}，并带${him2}下到${V.dairyName}，让${him2}看看${inspectee.slaveName}。检查员只有一瞬间因眼前的景象而震惊僵住，随后${he2}便因安保无人机将${him2}电击昏迷而不由自主地僵直。花些信用点上下打点，绕过收容所的各种法律和合同防线——这些防线本该阻止奴隶主做出你正在做的事——但你这一天结束时又多了一个大胸奶水生产者。你一开始把检查员的药物剂量调得很低，好让${he2}能体会一会儿${his2}处境。当检查员醒来时，${his2}面罩被设定为显示${his2}在${V.dairyName}的隔间俯视图。${He2}看到${his2}的乳房——已经比${he2}记忆中更大——正随着挤奶器的抽动轻轻摇晃。`);
			if (V.dairyFeedersSetting > 1) {
				r.push(`${He2}看到巨大的阴茎占据着${his2}的嘴，感觉营养滑下${his2}喉咙。`);
			}
			if (V.dairyPregSetting > 1) {
				r.push(`${He2} 看到 ${his2} 的阴道在准备怀孕时被操得流口水。`);
			}
			if (V.dairyStimulatorsSetting > 0) {
				r.push(`${He2} 看到一根巨大的活塞在 ${his2} 臀部下方缓慢地来回移动，终于明白 ${his2} 臀部里那种不可能被填满的酸痛是什么感觉。`);
			}
			r.push(`${His2}双手握成拳头。`);
			V.shelterAbuse += 10;
			allowContinue();
			newSlave(inspector); /* skip New Slave Intro */

			App.Events.addParagraph(el, r);
			return el;
		}

		function arcadeInspector() {
			const r = [];
			const el = new DocumentFragment();
			assignJob(inspector, "被关在拱廊里");
			inspector.clothes = "no clothing";
			cashX(forceNeg(enslaveCost / 2), "slaveTransfer", inspector);
			r.push(`${inspectee.slaveName}被密封在一个箱子里，目前正在使用中，所以让检查员报告${inspectee.slaveName}在服务行业中的永久职位是极不明智的。于是，你礼貌地迎接${him2}，并带${him2}下到${V.arcadeName}，让${him2}看看${inspectee.slaveName}。检查员只有一瞬间因眼前的景象而震惊僵住，随后${he2}便因安保无人机将${him2}电击昏迷而不由自主地僵直。花些信用点上下打点，绕过收容所的各种法律和合同防线——这些防线本该阻止奴隶主做出你正在做的事——但你这一天结束时又多了三个可操的洞。当检查员醒来时，发现有一根阴茎正侵入${his2}身体，一片漆黑和隔音让${him2}迷失方向。`);
			if (V.arcadeUpgradeInjectors === 2) {
				r.push(`${He2} 倒吸一口气，针头刺入 ${his2} 的皮肤，将强效催情混合剂注入 ${his2} 的血管，帮助 ${him2} 更好地服侍插在 ${his2} 阴道里的阴茎。${He2} 试图反抗，但一阵强烈的电击迫使 ${him2} 收紧身体，让 ${his2} 的伴侣达到高潮。`);
			} else if (V.arcadeUpgradeInjectors === 1) {
				r.push(`${He2} 尝试反抗，但一个强烈的电击迫使 ${him2} 紧缩并让 ${his2} 的伴侣达到高潮。`);
			} else if (V.arcadeUpgradeCollectors === 1) {
				r.push(`${He2} 呻吟着，感觉有什么东西在吮吸 ${his2} 没有乳汁的乳房，但这并不能分散 ${his2} 对强奸的注意。${He2} 竭力以 ${he2} 能做到的任何方式反抗，但 ${he2} 被固定得太牢，无法动弹。`);
			} else {
				r.push(`${He2} 竭力以 ${he2} 所能的任何方式抵抗，但 ${he2} 被固定得太牢，无法移动。`);
			}
			r.push(`${he2} 还没来得及对你破口大骂，另一名顾客就把阴茎猛塞进 ${his2} 的喉咙，让这个念头戛然而止。${His2} 的双手攥成拳头，${he2} 忍受着 ${his2} 第一次被前后夹击。`);
			seX(inspector, "vaginal", "public", "penetrative");
			seX(inspector, "oral", "public", "penetrative");
			V.shelterAbuse += 15;
			allowContinue();
			newSlave(inspector);
			App.Events.addParagraph(el, r);
			return el;
		}

		function agent() {
			const r = [];
			const el = new DocumentFragment();

			r.push(`${inspectee.slaveName} 现在是自由城另一座生态建筑中的中坚力量，因此这样把 ${his} 叫走会干扰 ${his} 的工作。你只是转交 ${his} 的新地址，便让检查员踏上 ${his2} 的路途。${He2} 目瞪口呆地站在那里，随后匆忙在 ${his2} 的平板上记下笔记。${He2} 似乎对 ${inspectee.slaveName} 的进展相当满意。`);
			V.shelterAbuse -= 15;
			allowContinue();

			App.Events.addParagraph(el, r);
			return el;
		}

		function fuckdollInspector() {
			const r = [];
			const el = new DocumentFragment();
			cashX(forceNeg(enslaveCost / 2), "slaveTransfer", inspector);
			r.push(`你让人把${him2}带到办公室，并下令把${inspectee.slaveName}带进来。检查员看到眼前的景象，只有一瞬间因震惊而僵住，随后${he2}便因安保无人机将${him2}电晕而不由自主地僵直。四处花点信用点，就能绕过庇护所的各种法律和合同防线——这些防线本是为了防止奴隶主做出你正在做的事——但这一天结束时，你多了一个性爱玩偶，也变得更富有了。${he2}多半想反抗，但这套拘束服效果完美，让${him2}没有任何途径表达${his2}的想法。`);
			beginFuckdoll(inspector);
			V.shelterAbuse += 10;
			allowContinue();
			newSlave(inspector);
			App.Events.addParagraph(el, r);
			return el;
		}

		function allow() {
			let r = [];
			const el = new DocumentFragment();
			r.push(`你命人将${him2}领到你的办公室，并下令把${inspectee.slaveName}带进来。`);

			/*
			let inspectionContinues = 1;
			if (isAmputee(inspectee) && !isAmputee(originSlave)) {
				r.push(`你可能已经砍掉了可怜的${girl}的胳膊和腿，检查员也注意到了这一点。${He2}几乎无法掩饰${his2}恐惧，${he2}在${his2}平板上做了冗长的记录，然后几乎是跑着离开了顶层公寓。`);
				V.shelterAbuse += 10;
			} else if (inspectee.fetish === Fetish.MINDBROKEN) {
				if (inspectee.origin === "你在奴隶收容所得到了$him。自从$he带着破碎的心智来到收容所以来，$He从未透露过任何关于$his背景的信息。") {
					r.push(`当然，可怜的${girl}依旧和往常一样精神崩溃。检查员草草问了几个问题就放弃了。`);
					r.push(Spoken(inspector, `"Don't worry,"`));
					r.push(`${he2} says.`);
					r.push(Spoken(inspector, `"我知道你得到 ${him} 的时候，${he} 也是这样。只是——只是继续努力，好吗？"`));
				} else if (inspectee.origin === "你在奴隶庇护所得到了$him。$He是在下层穹顶建筑中被发现的，她阴部张开，腹部塌陷，没有反应。不清楚到底发生了什么到$him.") {
					r.push(`当然，可怜的${girl}依旧和往常一样精神崩溃。检查员草草问了几个问题就放弃了。`);
					r.push(Spoken(inspector, `"Don't worry,"`));
					r.push(`${he2} says.`);
					r.push(Spoken(inspector, `"我知道你得到 ${him} 的时候，${he} 也是这样。只是——只是继续努力，好吗？"`));
					r.push(`${He2} 离开了，神情苦涩。`);
					if (inspectee.vagina > 3 && inspectee.bellySag > 1) {
						r.push(`${He2} 摸着奴隶下垂的腹部，然后检查 ${his} 被毁坏的阴道。`);
						r.push(Spoken(inspector, `“看来还是毁了。”`));
					} else if (inspectee.vagina <= 3 && inspectee.bellySag > 1) {
						r.push(`${He2} 抚摸奴隶下垂的腰部，然后检查 ${his} 的阴道。`);
						r.push(Spoken(inspector, `"除了肚子，${his} 的阴道已经恢复得不错了。"`));
					} else if (inspectee.vagina > 3 && inspectee.bellySag <= 1) {
						r.push(`${He2} 抚摸奴隶的腰部，然后检查 ${his} 被毁坏的阴道。 "`);
						r.push(Spoken(inspector, `"${His}的胃似乎已经恢复了；真遗憾你什么也没为${his}那可怜的阴道做过。"`));
					} else {
						r.push(`${He2}将${his2}的手横跨奴隶恢复的腹部，然后检查${his}的阴道。`);
						r.push(Spoken(inspector, `"不过从身体上看，${He} 的状态好多了。这一点值得注意。"`));
						V.shelterAbuse--;
					}
					r.push(`${He2} 离开了，神情苦涩。`);
				} else {
					r.push(`当然，可怜的${girl}现在已经精神崩溃了。检查员惊恐万分，尽管${he2}试图掩饰。${He2}在${his2}平板上做了冗长的记录，然后几乎是跑着离开了顶层公寓。`);
					V.shelterAbuse += 5;
				}
				inspectionContinues = 0;
			}

			if (inspectionContinues === 1) {
				switch (inspectee.origin) {
					case "You got $him at the Slave Shelter. $He has never communicated anything about $his background, since $he arrived at the shelter with a broken mind.":
						r.push(`检查员草草问了几个问题，并对${he}的回答感到震惊。"`);
						r.push(Spoken(inspector, `"${He} came back?"`));
						r.push(`${he2} mutters,`);
						r.push(Spoken(inspector, `"你恢复了他的神智；真不敢相信。这太不可思议了。"`));
						r.push(`${He2}一边继续，一边在${his2}平板上做笔记，`);
						r.push(Spoken(inspector, `"非常欢迎您从我们的收容所收养奴隶。"`));
						r.push(`你发誓，当 ${he2} 离开你的顶层公寓时，${he2} 看起来精神好多了。`);
						inspectionContinues = 0;
						V.shelterAbuse -= 5;
						break;
					case "You got $him at the Slave Shelter. It's not clear why $his previous owner cut $his arms and legs off.":
						if (!hasAnyLimbs(inspectee)) {
							r.push(`不出所料，可怜的 ${girl} 仍然没有胳膊和腿，所以检查员只是继续下去。`);
						} else {
							r.push(`检查员目瞪口呆地盯着如今支撑着${inspectee.slaveName}的那对肢体。“大多数主人可不会费这个麻烦……我想我看得够多了，知道你随时可以回来再领养一名奴隶。”${He2}离开你的顶层公寓时，精神状态比${he2}来时好多了。`);
							inspectionContinues = 0;
							V.shelterAbuse -= 3;
						}
						break;
					case "$His owner purposely deafened $him by piercing $his eardrums with knitting needles.":
						r.push(`检查员示意${inspectee.slaveName}从${him2}面前转过身去，等${he}照做后，问道`);
						r.push(Spoken(inspector, `“你能听见我吗，${inspectee.slaveName}？”`));
						if (inspectee.hears > originSlave.hears) {
							if (canTalk(inspectee)) {
								if (inspectee.hears < 0) {
									r.push(`${He} 点头回应`);
									r.push(Spoken(inspectee, `“还是很难，但我能做到。”`));
								} else {
									r.push(`${He} 点头回应`);
									r.push(Spoken(inspectee, `"Loud and clear."`));
								}
							} else {
								if (inspectee.hears < 0) {
									r.push(`${He}的阴茎朝${his}的头部靠近，倾听，并缓慢地点头。`);
								} else {
									r.push(`${He} nods confidently.`);
								}
							}
							r.push(`检查员的表情缓和下来，${he2}停顿片刻，然后在${his2}的平板电脑上记下更多笔记。`);
							r.push(Spoken(inspector, `"谢谢你，${inspectee.slaveName}，没别的事了。"`));
							r.push(`${He2} 转向你说道`);
							r.push(Spoken(inspector, `"非常欢迎您从我们的收容所收养奴隶。"`));
							r.push(`你发誓，当 ${he2} 离开你的顶层公寓时，${he2} 看起来精神好多了。`);
							inspectionContinues = 0;
							V.shelterAbuse--;
						} else {
							r.push(`由于听不见 ${him2}，${he} 没有反应。`);
							r.push(Spoken(inspector, `"Pity,"`));
							r.push(`the inspector says.`);
						}
						break;
					case "You got $him at the Slave Shelter. $His owner purposely blinded $him by dumping boiling water into $his eyes.":
						r.push(Spoken(inspector, `"真希望疤痕没那么严重，那样别人就不会老盯着看了。"`));
						if (canSee(inspectee)) {
							if (canTalk(inspectee)) {
								r.push(`${inspectee.slaveName} 迅速回嘴，带着`);
								r.push(Spoken(inspectee, `“但我喜欢看他们的眼睛……”`));
							} else {
								r.push(`${inspectee.slaveName} 摇了摇 ${his} 的头作为回应。`);
							}
							r.push(`检查员意识到${he}又能看见了，不禁倒吸一口气。`);
							r.push(Spoken(inspector, `"它们看起来也和他以前的照片一模一样……"`));
							r.push(`${he2}在${his2}平板电脑上写笔记时，${his2}疲惫的眼中涌出泪水。`);
							r.push(Spoken(inspector, `"非常欢迎您从我们的收容所收养奴隶。"`));
							r.push(`你发誓，当 ${he2} 离开你的顶层公寓时，${he2} 看起来精神好多了。`);
							inspectionContinues = 0;
							V.shelterAbuse--;
						}
						break;
					case "You got $him at the Slave Shelter. $He was found unresponsive in the lower arcology with a gaping pussy and deflated belly. It is unclear what happened to $him.":
						r.push(`检查员草草问了几个问题，并对${he}的回答感到震惊。`);
						r.push(Spoken(inspector, `"He came back?"`));
						r.push(`${he2} mutters,`);
						r.push(Spoken(inspector, `"你恢复了他的神智；真不敢相信。这太不可思议了。"`));
						r.push(`${He2}一边继续，一边在${his2}平板上做笔记，`);
						r.push(Spoken(inspector, `"非常欢迎您从我们的收容所收养奴隶。"`));
						r.push(`你发誓当${he2}离开你的公寓时，${he2}看起来精神好了很多，尽管${he2}忘了检查${his}的屁股。`);
						inspectionContinues = 0;
						V.shelterAbuse -= 5;
						break;
					case "You got $him at the Slave Shelter. $His previous owner forced $him to cut off $his dick and balls and cook them.":
						if (inspectee.dick > originSlave.dick) {
							r.push(`"我看到你给 ${him} 换了个替代工具，" ${he2} 说道，同时 ${he2} 伸手向下，试探性地抚摸起来，`);
							if (canAchieveErection(inspectee)) {
								r.push(`“居然还真能用，太好了。”检查员显得很泄气，不情愿地在${his2}的平板上记下了正面评价。`);
							} else {
								r.push(`“它似乎不能用了，但至少心意不错。”检查员看起来很泄气，不情愿地在${his2}的平板上记了一笔正面评价。`);
							}
							V.shelterAbuse--;
						}
						if (inspectee.balls > originSlave.balls && inspectee.scrotum) {
							if (inspectee.dick > originSlave.dick) {
								r.push(`“这些也能用，对吧？” ${he2} 问道，${he2} 指着 ${his} 垂着的睾丸。“这么说他已经被完全修复了；总算还有点可取之处。” 检查员在检查记录中又添了一条正面评价。`);
								V.shelterAbuse--;
							} else {
								r.push(`“我猜这些睾丸不仅仅是植入物？不过，我相信他很感激这个举动，尽管没有阴茎的话，它们又有什么用呢？”检查员摇着${his2}头，记录下你试图弥补对${inspectee.slaveName}造成的损害。`);
							}
						}

						if (!["apathetic", "neglectful"].includes(inspectee.sexualFlaw) && !["anorexic", "odd"].includes(inspectee.behavioralFlaw) && !["none", "masochist"].includes(inspectee.fetish)) {
							r.push(`检查员能看出${his}的性格比之前好多了。检查员显得泄了气，不情愿地在${his2}平板上记下一个正面评价。`);
							V.shelterAbuse -= 3;
						}
						break;
					case "You got $him at the Slave Shelter. $His previous owner forced $him to cut off $his breasts and cook them.":
						if (inspectee.boobs > originSlave.boobs) {
							r.push(`检查员可以看出${he}有一对新的乳房。检查员显得沮丧，不情愿地在${his2}的平板上写下了正面的评价。`);
							V.shelterAbuse -= 2;
						}
						if (!["apathetic", "neglectful", "self hating"].includes(inspectee.sexualFlaw) && !["anorexic", "odd"].includes(inspectee.behavioralFlaw) && !["none", "masochist"].includes(inspectee.fetish)) {
							r.push(`检查员能看出${his}的性格比之前好多了。检查员显得泄了气，不情愿地在${his2}平板上记下一个正面评价。`);
							V.shelterAbuse -= 3;
						}
						break;
					case "You got $him at the Slave Shelter. $He is an enslaved Daughter of Liberty, caught some weeks after the failed coup. $His previous owner used $him as a punching bag and dart board, then when he was bored of $him tattooed obscenities all over $his body and threw $him away.":
						if (inspectee.slaveName !== originSlave.slaveName) {
							r.push(`检查官注意到${inspectee.birthName}的新名字。检查官显得泄了气，不情愿地在${his2}的平板电脑上记下一条正面评语。`);
							V.shelterAbuse--;
						}
						break;
					case "You got $him at the Slave Shelter. $His previous owner gelded $him and used $him for anal abuse.":
						if (inspectee.anus < originSlave.anus) {
							r.push(`检查员可以看出 ${his} 的肛门更好。检查员显得沮丧，不情愿地在 ${his2} 的平板上写下了正面的评价。`);
							V.shelterAbuse--;
						}
						if (inspectee.dick > originSlave.dick) {
							r.push(`检查员能看出${he}长出了新的阴茎。检查员看起来很泄气，不情愿地在${his2}的平板上记下了正面评价。`);
							V.shelterAbuse--;
						}
						break;
					case "You got $him at the Slave Shelter. $His background is obscure, but seems to have involved terrible abuse of $his huge cock and balls.":
						if (inspectee.energy > originSlave.energy) {
							r.push(`检查员注意到${inspectee.birthName}精力更充沛了。检查员看起来泄了气，不情愿地在${his2}的平板上记下了一条正面评语。`);
							V.shelterAbuse--;
						}
						break;
					case "You got $him at the Slave Shelter. $His holes were cruelly stretched by constant plug use.":
						if (inspectee.vagina < originSlave.vagina) {
							r.push(`检查员注意到${inspectee.birthName}的洞更紧了。检查员看起来很泄气，不情愿地在${his2}的平板上记下了正面评价。`);
							V.shelterAbuse--;
						}
						break;
					case "You got $him at the Slave Shelter. $His previous owner discarded $him after many pregnancies.":
						if (inspectee.vagina < originSlave.vagina) {
							r.push(`检查员注意到 ${inspectee.birthName}的阴道更紧了。检查员显得沮丧，不情愿地在 ${his2}的平板上写下了正面的记录。`);
							V.shelterAbuse--;
						}
						break;
					case "You got $him at the Slave Shelter. $He was worn out by twenty years of brothel service.":
						if (inspectee.vagina < originSlave.vagina) {
							r.push(`检查员注意到${inspectee.birthName}的洞更紧了。检查员看起来很泄气，不情愿地在${his2}的平板上记下了正面评价。`);
							V.shelterAbuse--;
						}
						break;
					case "You got $him at the Slave Shelter. $He was discarded after suffering a terrible reaction to growth hormone treatment.":
						if (inspectee.chem < originSlave.chem) {
							r.push(`扫描 ${inspectee.birthName} 后，检查员发现 ${his} 的化学损伤已经减轻。检查员显得十分泄气，不情愿地在 ${his2} 的平板上记下了一条正面备注。`);
							V.shelterAbuse--;
						} else {
							r.push(`检查员扫描了${inspectee.birthName}，发现${his}的化学损伤有所增加。检查员惊恐万分，尽管${he2}试图掩盖这一点。`);
							V.shelterAbuse++;
						}
						if (inspectee.dick < originSlave.dick) {
							r.push(`检查员测量了${inspectee.birthName}的阴茎，发现它缩小了。检查员看起来很沮丧，不情愿地在${his2}平板电脑上做了正面记录。`);
							V.shelterAbuse--;
						} else {
							r.push(`检查员测量了${inspectee.birthName}的阴茎，发现它变大了。检查员惊恐万分，尽管${he2}试图掩饰。`);
							V.shelterAbuse++;
						}
						if (inspectee.balls < originSlave.balls) {
							r.push(`检查员测量了${inspectee.birthName}的睾丸，发现它们缩小了。检查员看起来很泄气，不情愿地在${his2}的平板上记了一笔正面的备注。`);
							V.shelterAbuse--;
						} else {
							r.push(`检查员测量了${inspectee.birthName}的睾丸，发现它们变大了。检查员惊恐万分，尽管${he2}试图掩饰。`);
							V.shelterAbuse++;
						}
						if (inspectee.fetish !== originSlave.fetish) {
							r.push(`检查员测量了${inspectee.birthName}的睾丸，发现它们缩小了。检查员看起来很泄气，不情愿地在${his2}的平板上记了一笔正面的备注。`);
							V.shelterAbuse--;
						} else {
							r.push(`检查员对${inspectee.birthName}的睾丸感到满意，发现它们变大了。检查员惊恐万分，尽管${he2}试图掩饰。`);
							V.shelterAbuse++;
						}
						break;
				}
			}
			*/

			if (inspectee.origin === "你在奴隶收容所得到了$him。自从$he带着破碎的心智来到收容所以来，$He从未透露过任何关于$his背景的信息。") {
				if (inspectee.fetish === Fetish.MINDBROKEN) {
					r.push(`当然，可怜的${girl}依旧像以前一样精神崩溃。检查员草草问了几个问题便放弃了。“别担心，”${he2} ${say2}s。`);
					r.push(Spoken(inspector, `"我知道你得到 ${him} 的时候，${he} 也是这样。只是——只是继续努力，好吗？"`));
					r.push(`${He2} 离开了，神情苦涩。`);
				} else {
					r.push(`检查员草草问了几个问题，并对${he}的回答感到震惊。`);
					r.push(Spoken(inspector, `"${He} came back?"`));
					r.push(`${he2} mutters,`);
					r.push(Spoken(inspector, `"你恢复了 ${his} 的心智；我简直不敢相信。这太不可思议了。"`));
					r.push(`${He2}一边继续，一边在${his2}平板上做笔记，`);
					r.push(Spoken(inspector, `"非常欢迎您从我们的收容所收养奴隶。"`));
					r.push(`你发誓，当 ${he2} 离开你的顶层公寓时，${he2} 看起来精神好多了。`);
					V.shelterAbuse -= 5;
				}
			} else if (inspectee.origin === "你在奴隶庇护所得到了$him。$He是在下层穹顶建筑中被发现的，她阴部张开，腹部塌陷，没有反应。不清楚到底发生了什么到$him.") {
				if (inspectee.fetish === Fetish.MINDBROKEN) {
					r.push(`当然，可怜的${girl}依旧和往常一样精神崩溃。检查员草草问了几个问题就放弃了。`);
					r.push(Spoken(inspector, `"Don't worry,"`));
					r.push(`${he2} ${say2}s.`);
					r.push(Spoken(inspector, `"我知道你得到 ${him} 的时候，${he} 也是这样。只是——只是继续努力，好吗？"`));
					if (inspectee.vagina > 3 && inspectee.bellySag > 1) {
						r.push(`${He2} 摸着奴隶下垂的腹部，然后检查 ${his} 被毁坏的阴道。`);
						r.push(Spoken(inspector, `“看来还是毁了。”`));
					} else if (inspectee.vagina <= 3 && inspectee.bellySag > 1) {
						r.push(`${He2} 抚摸奴隶下垂的腰部，然后检查 ${his} 的阴道。`);
						r.push(Spoken(inspector, `"除了肚子，${his} 的阴道已经恢复得不错了。"`));
					} else if (inspectee.vagina > 3 && inspectee.bellySag <= 1) {
						r.push(`${He2} 抚摸奴隶的腰部，然后检查 ${his} 被毁坏的阴道。`);
						r.push(Spoken(inspector, `"${His}的胃似乎已经恢复了；真遗憾你什么也没为${his}那可怜的阴道做过。"`));
					} else {
						r.push(`${He2}将${his2}的手横跨奴隶恢复的腹部，然后检查${his}的阴道。`);
						r.push(Spoken(inspector, `"不过从身体上看，${He} 的状态好多了。这一点值得注意。"`));
						V.shelterAbuse--;
					}
					r.push(`${He2} 离开了，神情苦涩。`);
				} else {
					r.push(`检查员草草问了几个问题，并对${he}的回答感到震惊。`);
					r.push(Spoken(inspector, `"${He} came back?"`));
					r.push(`${he2} mutters,`);
					r.push(Spoken(inspector, `"你恢复了 ${his} 的心智；我简直不敢相信。这太不可思议了。"`));
					r.push(`${He2}一边继续，一边在${his2}平板上做笔记，`);
					r.push(Spoken(inspector, `"非常欢迎您从我们的收容所收养奴隶。"`));
					r.push(`你发誓当${he2}离开你的公寓时，${he2}看起来精神好了很多，尽管${he2}忘了检查${his}的屁股。`);
					V.shelterAbuse -= 5;
				}
			} else if (inspectee.fetish === Fetish.MINDBROKEN) {
				r.push(`当然，可怜的${girl}现在已经精神崩溃了。检查员惊恐万分，尽管${he2}试图掩饰。${He2}在${his2}平板上做了冗长的记录，然后几乎是跑着离开了顶层公寓。`);
				V.shelterAbuse += 5;
			} else if (inspectee.voice === 0) {
				r.push(`检查员向${him}草草问了几个问题，但没能得到任何回答，因为你已经夺走了可怜的${girl}的声音。检查员惊恐万分，尽管${he2}试图掩饰。${He2}在${his2}平板上做了冗长的记录，然后几乎是跑着离开了顶层公寓。`);
				V.shelterAbuse += 3;
			} else if (inspectee.trust < -20) {
				r.push(`${He}非常怕你，以至于${he}对检查员说了${he}认为你会希望${him}说的话。检查员对此经验丰富，并不觉得好笑。${He2}对你说了几句刻薄话，在${his2}平板上做了记录，然后怒气冲冲地离开了。`);
			} else if (inspectee.anus > 2) {
				r.push(`${He}配合检查员，检查员戴上一双乳胶手套并进行全面检查。当${he2}扒开${girl}的臀部并探查奴隶的肛门时，${he2}像被烫到一样把${his2}的手抽开。`);
				r.push(Spoken(inspector, `"Oh my God,"`));
				r.push(`${he2} ${say2}s.`);
				r.push(Spoken(inspector, `"${inspectee.birthName}，你的肛门怎么了？"`));
				App.Events.addParagraph(el, r);
				r = [];
				if (inspectee.devotion < 10) {
					if (plugWidth(inspectee) > 1) {
						r.push(Spoken(inspectee, `"W-well,"`));
						r.push(`${he} ${say}s,`);
						r.push(Spoken(inspectee, `"我戴了肛塞。"`));
						r.push(`The inspector frowns.`);
						r.push(Spoken(inspector, `"一个肛塞不应该这样做！"`));
						r.push(`奴隶看起来很担心，回答道，`);
						r.push(Spoken(inspectee, `“是有点大？而且我一直戴着。但——但我喜欢它！它不——不疼了。嗯，现在不疼了。”`));
						r.push(`检查员并不觉得好笑。${He2}对你说了几句难听的话，在${his2}的平板上做了记录，然后怒气冲冲地离开了。`);
					} else if ([Job.WHORE, Job.BROTHEL, Job.PUBLIC, Job.CLUB].includes(inspectee.assignment)) {
						r.push(Spoken(inspectee, `"W-well,"`));
						r.push(`${he} ${say}s,`);
						r.push(Spoken(inspectee, `"我在工作中那里被操。"`));
						r.push(`The inspector frowns.`);
						r.push(Spoken(inspector, `"How often!?"`));
						r.push(`奴隶看起来很担心，回答道，`);
						r.push(Spoken(inspectee, `“让——让我想想。今天四次？到第三次之后，它通常就不会在鸡巴之间再次合拢了。”`));
						r.push(`检查员并不觉得好笑。${He2}对你说了几句难听的话，在${his2}的平板上做了记录，然后怒气冲冲地离开了。`);
					} else if (inspectee.fetish === "buttslut") {
						r.push(Spoken(inspectee, `"Hey,"`));
						r.push(`${he} protests,`);
						r.push(Spoken(inspectee, `"that's normal."`));
						r.push(`检查员看起来难以置信。`);
						r.push(Spoken(inspector, `"What!?"`));
						r.push(`奴隶看起来很受冒犯，回答道，`);
						r.push(Spoken(inspectee, `"我喜欢肛交！不要评判我。我现在就想让你的阴茎插进我的肛门，你这个贱女人。我一离开你就会恳求你给我肛交。"`));
						r.push(`${He}挑衅地把${his}臀部朝你撅起。检查员看起来很泄气，不情愿地在${his2}平板上记下一条正面评语。`);
						V.shelterAbuse -= 1;
					} else if (inspectee.energy > 95) {
						r.push(Spoken(inspectee, `"Hey,"`));
						r.push(`${he} protests,`);
						r.push(Spoken(inspectee, `"that's normal."`));
						r.push(`检查员看起来难以置信。`);
						r.push(Spoken(inspectee, `"我喜欢性！不要评判我。我会在所有洞里接受阴茎，而且我喜欢。我一离开你就会恳求你给我肛交。"`));
						r.push(`${He}挑衅地把${his}臀部朝你撅起。检查员看起来很泄气，不情愿地在${his2}平板上记下一条正面评语。`);
						V.shelterAbuse -= 1;
					} else {
						r.push(Spoken(inspectee, `"W-well,"`));
						r.push(`${he} ${say}s,`);
						r.push(Spoken(inspectee, `"I'm a slave."`));
						r.push(`The inspector frowns.`);
						r.push(Spoken(inspector, `那跟这有什么关系？"`));
						r.push(`奴隶看起来很担心，回答道，`);
						r.push(Spoken(inspectee, `"我……那是个洞对吧？我会在所有洞里被操。"`));
						r.push(`检查员并不觉得好笑。${He2}对你说了几句难听的话，在${his2}的平板上做了记录，然后怒气冲冲地离开了。`);
					}
				} else {
					if (plugWidth(inspectee) > 1) {
						r.push(Spoken(inspectee, `"我戴了肛塞！"`));
						r.push(`${he} 自信地 ${say}s。检查员皱起了眉头。`);
						r.push(Spoken(inspector, `"一个肛塞不应该这样做！"`));
						r.push(`奴隶看起来很担心，回答道，"`);
						r.push(Spoken(inspectee, `它真的很大，我一直都戴着。我喜欢它！它让我的洞随时准备好迎接任何东西。"`));
						r.push(`检查员看上去泄了气，不情愿地在${his2}的平板上记下了一条正面评语。`);
						V.shelterAbuse -= 1;
					} else if ([Job.WHORE, Job.BROTHEL, Job.PUBLIC, Job.CLUB].includes(inspectee.assignment)) {
						r.push(Spoken(inspectee, `"我在工作中那里被操！"`));
						r.push(`${he} 自信地 ${say}s。检查员皱起了眉头。`);
						r.push(Spoken(inspector, `"How often!?"`));
						r.push(`奴隶思索片刻，回答道：`);
						r.push(Spoken(inspectee, `"今天已经四次了。第三次之后，通常不会再在两个阴茎之间闭合。我工作得很棒！"`));
						r.push(`检查员看上去泄了气，不情愿地在${his2}的平板上记下了一条正面评语。`);
						V.shelterAbuse -= 1;
					} else if (inspectee.fetish === "buttslut") {
						r.push(Spoken(inspectee, `"Hey,"`));
						r.push(`${he} protests,`);
						r.push(Spoken(inspectee, `"that's normal."`));
						r.push(`检查员看起来难以置信。`);
						r.push(Spoken(inspector, `"What!?"`));
						r.push(`奴隶看起来很受冒犯，回答道，`);
						r.push(Spoken(inspectee, `"我喜欢肛交！不要评判我。我现在就想让你的阴茎插进我的肛门，你这个贱女人。我一离开你就会恳求你给我肛交。"`));
						r.push(`${He}挑衅地把${his}臀部朝你撅起。检查员看起来很泄气，不情愿地在${his2}平板上记下一条正面评语。`);
						V.shelterAbuse -= 1;
					} else if (inspectee.energy > 95) {
						r.push(Spoken(inspectee, `"Hey,"`));
						r.push(`${he} protests,`);
						r.push(Spoken(inspectee, `"that's normal."`));
						r.push(`检查员看起来难以置信。`);
						r.push(Spoken(inspectee, `"我喜欢性！不要评判我。我会在所有洞里接受阴茎，而且我喜欢。我一离开你就会恳求你给我肛交。"`));
						r.push(`${He}挑衅地把${his}臀部朝你撅起。检查员看起来很泄气，不情愿地在${his2}平板上记下一条正面评语。`);
						V.shelterAbuse -= 1;
					} else {
						r.push(Spoken(inspectee, `"I'm a slave,"`));
						r.push(`${he} 自信地 ${say}s。检查员皱起了眉头。`);
						r.push(Spoken(inspector, `"那跟这有什么关系？"`));
						r.push(`奴隶笑容满面地答道，`);
						r.push(Spoken(inspectee, `"这是一个洞。我是个好${girl}，所以我所有的洞都会被插入。"`));
						r.push(`检查员看上去泄了气，不情愿地在${his2}的平板上记下了一条正面评语。`);
						V.shelterAbuse -= 1;
					}
				}
			} else if (inspectee.devotion <= 20) {
				r.push(`${He}不喜欢你，也并不特别怕你，所以${he}并不中听。${He}还没蠢到真敢批评你，但${he}很诚实，也不费心掩饰那些令人不安的细节。检查员做了大量笔记。${He2}对你说了几句难听话，在${his2}的平板电脑上记了笔记，然后怒气冲冲地走了。`);
			} else {
				r.push(`The inspector asks,`);
				r.push(Spoken(inspector, `"你是做什么工作的，${inspectee.birthName}？"`));
				App.Events.addParagraph(el, r);
				r = [];
				switch (inspectee.assignment) {
					case "whore":
					case "work in the brothel":
						if (inspectee.fetishStrength > 95 || inspectee.energy > 95) {
							r.push(`${inspectee.slaveName} 高兴地 ${say}s，`);
							r.push(Spoken(inspectee, `"I'm a whore!"`));
							r.push(`检查员做了个“继续”的手势，奴隶便继续道，`);
							r.push(Spoken(inspectee, `"太棒了。每天只有阴茎，什么都没有。"`));
							r.push(`检查员看上去泄了气，不情愿地在${his2}的平板上记下了一条正面评语。`);
							V.shelterAbuse -= 1;
						} else {
							r.push(`${inspectee.slaveName} 自信地 ${say}s，`);
							r.push(Spoken(inspectee, `"I'm a whore!"`));
							r.push(`检查员做了个“继续”的手势，奴隶便继续道，`);
							r.push(Spoken(inspectee, `“有时候很辛苦，但我还好。和现在的主人在一起我开心多了，谢谢。”`));
							r.push(`检查官看起来很满意，${say2}的 ${he2}会为你<span class="reputation inc">美言</span>。`);
							repX(500, "event", inspectee);
							V.shelterAbuse -= 1;
						}
						break;
					case "serve the public":
					case "serve in the club":
						if (inspectee.fetishStrength > 95 || inspectee.energy > 95) {
							r.push(`${inspectee.slaveName} 高兴地 ${say}s，`);
							r.push(Spoken(inspectee, `"I'm a slut!`));
							r.push(`检查员做了个“继续”的手势，奴隶便继续道，`);
							r.push(Spoken(inspectee, `"太棒了。每天只有可爱的男孩和女孩。"`));
							r.push(`检查员看上去泄了气，不情愿地在${his2}的平板上记下了一条正面评语。`);
							V.shelterAbuse -= 1;
						} else {
							r.push(`${inspectee.slaveName} 自信地 ${say}s，`);
							r.push(Spoken(inspectee, `"I'm a slut!"`));
							r.push(`检查员做了个“继续”的手势，奴隶便继续道，`);
							r.push(Spoken(inspectee, `"还不错。我跟着现在的主人开心多了，谢谢。"`));
							r.push(`检查官看起来很满意，${say2}的 ${he2}会为你<span class="reputation inc">美言</span>。`);
							repX(500, "event", inspectee);
							V.shelterAbuse -= 1;
						}
						break;
					case "get milked":
					case "work in the dairy":
						if (inspectee.lactation > 0) {
							r.push(`${inspectee.slaveName} 高兴地 ${say}s，`);
							r.push(Spoken(inspectee, `"I'm a milk cow!"`));
							r.push(`检查员怀疑地扬起一边眉毛，那名奴隶继续说道，`);
							r.push(Spoken(inspectee, `"I give milk. See?"`));
							r.push(`${He} 挤出一股 ${inspectee.milkFlavor === "none" ? `` : `${inspectee.milkFlavor}-flavored `}milk from one nipple.`);
							r.push(Spoken(inspectee, `“生活挺好的。跟着现在的主人，我幸福多了，谢谢。”`));
							r.push(`检查官看起来很满意，${say2}的 ${he2}会为你<span class="reputation inc">美言</span>。`);
							repX(500, "event", inspectee);
							V.shelterAbuse -= 1;
						} else {
							r.push(`${inspectee.slaveName} 高兴地 ${say}s，`);
							r.push(Spoken(inspectee, `"I get cockmilked!"`));
							r.push(`检查员怀疑地扬起一边眉毛，那名奴隶继续说道，`);
							r.push(Spoken(inspectee, `"我提供精液。其实这还挺有趣的！"`));
							r.push(`${He}摇晃着${his}的阴茎以强调。`);
							r.push(Spoken(inspectee, `“这机器感觉太好了。而且当我快空的时候，我会被操屁眼，把最后一滴挤出来！”`));
							r.push(`${He} shivers.`);
							r.push(Spoken(inspectee, `“这真的很好……`));
							r.push(`检查员看上去泄了气，不情愿地在${his2}的平板上记下了一条正面评语。`);
							V.shelterAbuse -= 1;
						}
						break;
					default:
						r.push(`${inspectee.slaveName} 平淡地 ${say}s，`);
						r.push(Spoken(inspectee, `“只要我挚爱的${properMaster()}需要。我现在日子过得不错，如果你能竭尽全力为${himP}做事来支持我，我会很感激。”`));
						r.push(`检查员吃了一惊，${say2}s ${he2}会为你<span class="reputation inc">说好话</span>。`);
						repX(500, "event", inspectee);
						V.shelterAbuse -= 1;
				}
			}
			allowContinue();

			App.Events.addParagraph(el, r);
			return el;
		}

		function allowContinue() {
			V.nextButton = "Continue";
			App.Utils.updateUserButton();
		}

		function generateInspector() {
			const inspector = GenerateNewSlave("XX", {
				minAge: 36, maxAge: 42, ageOverridesPedoMode: 1, race: "nonslave", disableDisability: 1
			});
			inspector.origin = "$He曾是庇护所的检查员，但你终结了这一切。";
			inspector.career = "a charity worker";
			inspector.devotion = random(-90, -75);
			inspector.trust = random(75, 90);
			inspector.oldDevotion = inspector.devotion;
			inspector.oldTrust = inspector.trust;
			setHealth(inspector, jsRandom(30, 50), 0, 0, 0, 40);
			inspector.skill.anal = 0;
			inspector.skill.oral = 0;
			inspector.skill.whoring = 0;
			inspector.skill.vaginal = 0;
			inspector.skill.entertainment = 0;
			inspector.butt = random(4, 6);
			if (inspector.vagina < 1) {
				inspector.vagina = 2;
			}
			inspector.boobs = 100 * random(12, 18);
			inspector.natural.boobs = inspector.boobs;
			inspector.weight = random(20, 80);
			inspector.face = -20;
			inspector.voice = 1;
			inspector.hColor = "graying";
			inspector.overrideHColor = 1;
			inspector.hLength = 40;
			inspector.hStyle = "bun";
			inspector.energy = random(5, 50);
			inspector.behavioralFlaw = either("gluttonous", "hates men", "hates women", "liberated");
			inspector.sexualFlaw = either("apathetic", "idealistic");
			inspector.clothes = either("conservative clothing", "nice business attire");
			inspector.shoes = either("flats", "heels");
			return inspector;
		}
	}
};
