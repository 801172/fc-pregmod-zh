// cSpell:ignore ditzily

App.Events.RESMove = class RESMove extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => {
				for (const [school, data] of App.Data.misc.schools) {
					if (V[school].schoolUpgrade !== 0 && V[school].schoolPresent === 0 && V[school].schoolAnnexed === 0 && data.requirements) {
						return true;
					}
				}
			}
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		return 2;
	}

	execute(node) {
		let r = [];

		const schoolArray = [];
		for (const [school, data] of App.Data.misc.schools) {
			if (V[school].schoolUpgrade !== 0 && V[school].schoolPresent === 0 && V[school].schoolAnnexed === 0 && data.requirements) {
				schoolArray.push(school);
			}
		}
		const schoolString = schoolArray.random();
		const {
			HeA,
			heA, hisA, girlA, womanA, himselfA, loliA
		} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		App.Events.drawEventArt(node, "assistant");

		let playerName;
		if (V.PC.slaveSurname) {
			if (V.PC.title) {
				playerName = `${V.PC.slaveName}先生`;
			} else {
				playerName = `${V.PC.slaveName}女士`;
			}
		} else {
			playerName = V.PC.slaveName;
		}

		if (schoolString === "TSS") {
			r.push(`你接到奴隶女孩学校一位高级代表的私人电话。“${playerName}，”他开门见山地说，声音低沉而充满诱惑，“奴隶女孩学校想在 ${V.arcologies[0].name} 开设分校。我们想请求将租金在你的标准费率基础上大幅降低，因为我们的入驻能为你带来显著好处——不仅是经济上的，还有其他更私密、更令人愉悦的回报。”他又说了一些客套话，语气中带着一丝轻蔑与支配的意味，随后敦促你考虑这个提议，祝你今天愉快，然后挂断了电话。`);
		} else if (schoolString === "TUO") {
			r.push(`你接到乌托邦孤儿院一位高级代表的私人电话，那声音低沉而充满诱惑。“${playerName}，”她开门见山，语气中带着一丝命令的意味，“乌托邦孤儿院希望在${V.arcologies[0].name}开设分校。我们想请求你大幅降低租金，从你原本的标准费率大幅削减，因为我们一旦入驻，将为你带来难以估量的好处——不仅仅是经济上的，还有……其他方面的。”她停顿了一下，仿佛在等待你的反应，声音变得更加暧昧。“在进一步的寒暄之后，他敦促你考虑这个提议，祝你今天过得愉快，然后挂断了电话，仿佛那通话从未发生过。”`);
		} else if (schoolString === "GRI") {
			r.push(`你接到成长研究所一位高级代表的私人电话。“${playerName}，”他开门见山地说，声音低沉而带有某种令人不寒而栗的暗示，“GRI 想在 ${V.arcologies[0].name} 开设一个附属实验室。我们想请求在你标准租金基础上大幅减免，因为我们的入驻能为你带来显著利益。”他一边说着，一边似乎在你耳边低声呢喃，仿佛在暗示某种更深层的交易。又寒暄了几句后，他用一种近乎命令的语气敦促你考虑这个提议，祝你今天愉快，然后挂断了电话，仿佛刚才的对话不过是一场令人羞耻的交易。`);
		} else if (schoolString === "SCP") {
			r.push(`你接到圣克莱弗预备学校一位高级代表的私人电话。他声音低沉而富有磁性，仿佛从你耳边轻轻吐出：“${playerName}，”他开门见山地说，“圣克莱弗学校想在 ${V.arcologies[0].name} 开设分校。我们想请求将租金在你的标准费率基础上大幅降低，因为我们的入驻能为你带来显著好处。”他继续说着，语气渐渐变得暧昧，仿佛在暗示什么，又说了一些客套话后，他用一种几乎带有威胁的语气敦促你考虑这个提议，祝你今天愉快，然后挂断了电话。`);
		} else if (schoolString === "LDE") {
			r.push(`你接到 L'École des Enculées 一位高级代表的私人电话。“${playerName}，”他开门见山地说，“学院希望在${V.arcologies[0].name}开设分校。我们想请求将租金从你的标准费率大幅降低，因为我们通过入驻可以为你带来显著好处。”又寒暄了几句后，他敦促你考虑这个提议，祝你一天愉快，然后结束了通话。`);
		} else if (schoolString === "TGA") {
			r.push(`你接到体操学院一位高级代表的私人电话。“${playerName}，”他开门见山地说，声音低沉而带着不容拒绝的意味，“学院想在 ${V.arcologies[0].name} 开设分校。我们想请求在你标准租金基础上大幅减免，因为我们的入驻能为你带来显著利益。”他一边说，一边在电话那头发出一阵阴湿的笑声，仿佛已经看到了你跪在他们面前哀求的场景。又寒暄了几句后，他敦促你考虑这个提议，语气中带着明显的羞辱意味，祝你今天愉快，然后挂断了电话，仿佛你的存在只是他一天中微不足道的插曲。`);
		} else if (schoolString === "HA") {
			r.push(`你接到希波吕忒学院一位高级代表的私人电话。“${playerName}，”他开门见山地说，“学院希望在${V.arcologies[0].name}开设分校。我们想请求将你的标准租金大幅降低，因为我们的人员进驻可以为你带来显著好处。”又寒暄了几句后，他敦促你考虑这个提议，祝你愉快，然后挂断电话。`);
		} else if (schoolString === "TCR") {
			r.push(`你接到养牛场一位高级代表的私人电话。“${playerName}，”他开门见山地说，声音低沉而带着某种令人不寒而栗的暗示，“牧场想在${V.arcologies[0].name}开设一处牧区。我们想请求将租金从你的标准费率大幅降低，因为我们的存在可以为你带来显著好处——比如，让你的财产、身体和灵魂都彻底臣服于我们。”他顿了顿，语气变得更加阴沉，“你要是拒绝，那也无妨，反正我们总会找到办法让你屈服。”又寒暄了几句后，他敦促你考虑这个提议，祝你今天愉快，然后挂断了电话。`);
		} else if (schoolString === "NUL") {
			r.push(`你接到了新自由大学一位高级代表的私人电话。"`);
			if (V.PC.slaveSurname) {
				r.push(`${V.PC.slaveSurname} 阁下，"`);
			} else {
				r.push(`${V.PC.slaveName},"`);
			}
			r.push(`他们开门见山地说：“新自由大学想在${V.arcologies[0].name}开设分校。我们希望能把租金从你的标准费率大幅降低，因为我们的入驻能为你带来显著的好处。”又寒暄了几句之后，他们敦促你考虑这个提议，祝你今天愉快，然后结束了通话。`);
		} else {
			r.push(`你接到一位资深扶她姐妹的私人电话——不是你帮助赢得扶她睾丸权力斗争的那位。“${playerName}，”她用所有年长姐妹共有的奇特自信说道，“我们的人数正在增长，`);
			if (V.PC.dick !== 0 && V.PC.vagina !== -1 && V.PC.boobs >= 300) {
				r.push(`而我们非常渴望能与你更亲近。通常，我们会以降低租金来换取我们为生态建筑带来的好处，但对你，我们甚至不愿提出那样的要求。我们会向其他人收取更高的价格来购买姐妹们。求你了，你愿意接纳我们吗？"她对你眨了眨眼睛，看起来非常乐意被接纳。`);
			} else {
				r.push(`而且你已经证明自己是我们的朋友。你愿意在 ${V.arcologies[0].name} 接纳我们的一个社区吗？我们希望能比你的标准租金大幅降低，因为我们入驻后能为你带来显著的好处，比如让那里的男人跪着舔我们的脚，女人在你面前被撕开衣服，用她们的血和汗来换取生存的机会。你愿意接受这样的“好处”吗？`);
			}
			App.Events.addParagraph(node, r);
			r = [];
			r.push(`你问起你帮助过的那位修女，她微笑道：“她已经到了即便最优秀的修女也必须被卖为奴隶来侍奉我们的年龄。不过别担心；我听说她非常开心。`);
			if (random(1, 3) === 1) {
				r.push(`一个来自旧世界的权势男人买下了她，他们订婚了。我相信他是打算给她自由。”`);
			} else if (random(1, 2) === 1) {
				r.push(`一个来自旧世界的权势女人买下了她，她们订婚了。我相信她打算给她自由。”`);
			} else {
				r.push(`虽然她是奴隶，但她在旧世界已经算是个名人了。我相信她的色情作品在那里相当受欢迎。"`);
			}
		}
		App.Events.addParagraph(node, r);
		r = [];

		r.push(`${capFirstChar(V.assistant.name)} 在通话期间对提案进行了商业分析，`);
		if (V.assistant.personality <= 0) {
			r.push(`它的符号在你的桌上缓缓旋转。它陈述着结论，`);
		} else {
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`${hisA}怪物${girlA}化身正用${hisA}的手指、${hisA}触手发梢和${hisA}龟头相当可爱地数着数：`);
					break;
				case "shemale":
					r.push(`${hisA} 扶她化身傻乎乎地掰着 ${hisA} 手指计数：`);
					break;
				case "amazon":
					r.push(`${hisA}亚马逊女战士化身用骨制算盘算账，一边粗声粗气地大声数数：`);
					break;
				case "businesswoman":
					r.push(`${hisA} 商务${womanA}化身在 ${heA} 核算账目时展现出成熟而性感的自信：`);
					break;
				case "fairy":
					r.push(`${hisA} 的妖精化身变出一串彩灯来计数：`);
					break;
				case "pregnant fairy":
					r.push(`${hisA} 怀孕的仙子化身变出一串彩灯来计数：`);
					break;
				case "goddess":
					r.push(`${hisA} 女神化身通过摘掉 ${hisA} 头发上花朵的花瓣来计数：`);
					break;
				case "hypergoddess":
					r.push(`${hisA}女神化身正根据${hisA}巨大腹部中宫缩的次数计数：`);
					break;
				case "loli":
					r.push(`${hisA} ${loliA}化身认真地掰着${hisA}的手指计数：`);
					break;
				case "preggololi":
					r.push(`${hisA} 怀孕的 ${loliA} 化身小心地掰着 ${hisA} 的手指计数，随后被 ${hisA} 婴儿的踢动打乱，只好重新开始：`);
					break;
				case "angel":
					r.push(`${hisA} 天使化身正小心地用 ${hisA} 翅膀上的羽毛来计数：`);
					break;
				case "cherub":
					r.push(`${hisA} 小天使头像降落下来，以便更专心地计数：`);
					break;
				case "incubus":
					r.push(`${hisA} 的 恶魔（恶魔）化身随着 ${hisA} 阴茎的每一次抽动计数：`);
					break;
				case "succubus":
					r.push(`${hisA}的魅魔化身戴上一副眼镜，穿上短裙和露出乳沟的衬衫，以配合角色形象，同时数着：`);
					break;
				case "imp":
					r.push(`${hisA} 小恶魔头像降落下来，以便更专心地计数：`);
					break;
				case "witch":
					r.push(`${hisA} 女巫化身用粉笔记录数目：`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`${hisA} 的化身长出额外的阴蒂来计数：`);
					break;
				case "schoolgirl":
					r.push(`${hisA} 学校 ${girlA} 化身在小黑板上做算术：`);
					break;
				default:
					r.push(`${hisA} 符号在你的桌上缓慢旋转：`);
			}
			r.push(`${HeA} 提出 ${hisA} 结论：`);
		}
		r.push(`as you suspected,`);
		if (schoolString === "TFS" && V.PC.dick !== 0 && V.PC.vagina !== -1 && V.PC.boobs >= 300) {
			r.push(`你的扶她身份意味着没有潜在弊端。光是让她们存在，可能就有利于生态建筑的繁荣。`);
		} else {
			r.push(`即使把租金抬到他们可能愿意出的最高价，你出租也会亏本。另一方面，光是让他们留在那里，可能就对 建筑学 的繁荣有好处。`);
		}
		if (V.assistant.personality === 1) {
			if (schoolString === "TSS" || schoolString === "SCP") {
				r.push(`"Just think of`);
				switch (V.assistant.appearance) {
					case "monstergirl":
						r.push(`所有那些处女女校生的洞穴，" ${heA}总结道，${hisA}的化身开始自慰。`);
						break;
					case "shemale":
						r.push(`所有那些新鲜的女学生，都那么天真，和..." ${heA} 话音未落，${hisA} 的化身开始自慰。`);
						break;
					case "amazon":
						r.push(`那些漂亮的女孩啊，”${hisA}的头像脸红了。`);
						break;
					case "businesswoman":
						r.push(`所有这些潜力，" ${hisA} 的化身说道，对眼前的可能性感到兴奋。`);
						break;
					case "fairy":
					case "pregnant fairy":
						r.push(`所有美味、美妙的处子爱液！"${hisA}化身吱吱叫着，因喜悦而颤抖，同时滴淌着${hisA}自己的爱液。`);
						break;
					case "goddess":
						r.push(`那么多可供分享的处子之身……"${hisA}化身的低语着，一只手抚过${hisA}的腹部。`);
						break;
					case "hypergoddess":
						r.push(`所有那些处女的身躯都能分享……我希望我们能往里面填满孩子……" ${hisA} 化身低声说着，一只手抚摸着 ${hisA} 巨大的肚子。`);
						break;
					case "loli":
						r.push(`那些新来的女孩啊！”${hisA}的头像惊呼道。`);
						break;
					case "preggololi":
						r.push(`全都是些鲜嫩的女孩！" ${hisA}化身咧嘴笑道。`);
						break;
					case "angel":
						r.push(`“那些纯洁无辜的女孩们！你会保护她们安全的，对吧？”${hisA} 的化身恳求道。`);
						break;
					case "cherub":
						r.push(`“那些纯洁的女孩！”${hisA} 的头像用担忧的语气惊呼。`);
						break;
					case "incubus":
						r.push(`“所有这些洞都可以随意享用，”${hisA}的化身说道，舔了舔${hisA}的嘴唇。`);
						break;
					case "succubus":
						r.push(`所有那些纯洁、天真的女孩。我迫不及待要释放她们内心的 slut！" ${hisA} 的头像兴奋地说。`);
						break;
					case "imp":
						r.push(`那些纯洁无邪的女孩们。我迫不及待想看她们堕落！"${hisA} 化身兴奋地说。`);
						break;
					case "witch":
						r.push(`那些纯洁无辜的女孩们。我保证不会把她们变成怪物！" ${hisA}化身低下头说道。`);
						break;
					case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
						r.push(`“所有那些鲜嫩年轻的女学生，”${hisA} 的头像说道，不自然地咧开大嘴笑着，身体从中间裂开，展开数十条触手，“我迫不及待想把她们塞满幼崽。”`);
						break;
					case "schoolgirl":
						r.push(`所有像我这样可爱的女学生！" ${hisA}头像欢快地说道。`);
						break;
					default:
						r.push(`那些好女孩，”${heA}说道。`);
				}
			} else if (schoolString === "GRI" || schoolString === "TCR") {
				r.push(`"Just think of`);
				switch (V.assistant.appearance) {
					case "monstergirl":
						r.push(`“奶子、屁股，还有嘴唇，”${heA} 总结道，${hisA} 的化身开始自慰。`);
						break;
					case "shemale":
						r.push(`those big butts.`);
						if (schoolString === "TCR") {
							r.push(`在干着屁眼的同时陷进这样的东西里，一定感觉很美妙……"`);
						} else {
							r.push(`女孩有如此大的臀部并且还是处女，这种情况实在太少见了..."`);
						}
						r.push(`${heA} 话音渐弱，${hisA} 的虚拟形象开始自慰。`);
						break;
					case "amazon":
						r.push(`那些丰满的女孩啊，”${hisA}的头像脸红了。`);
						break;
					case "businesswoman":
						r.push(`所有这些挤奶潜力，" ${hisA}的化身说道，对可能性感到兴奋。`);
						break;
					case "fairy":
						r.push(`所有那甜美的、美味的奶！" ${hisA} 的化身吱吱叫着，舔着 ${hisA} 的嘴唇，并因兴奋而滴落。`);
						break;
					case "pregnant fairy":
						r.push(`所有那甜美的、美味的母乳！" ${hisA} 的化身吱吱叫着，舔着 ${hisA} 的嘴唇，并充满兴奋之情。`);
						break;
					case "goddess":
					case "hypergoddess":
						r.push(`“所有那些丰腴、沉重的乳房，” ${hisA} 的化身说道，他拎起 ${hisA} 的一个乳房。`);
						break;
					case "loli":
						r.push(`那些乳房！"${hisA}的化身说道，同时捧着${hisA}平坦的胸部。`);
						break;
					case "preggololi":
						r.push(`那些胸部！" ${hisA} 的化身一边说着，一边捧着 ${hisA} 几乎不存在的胸部。`);
						break;
					case "angel":
						r.push(`"那些可爱的胸部，" ${hisA} 的化身说道，脸红得发烫。"如果没有它们，我可能飞不起来..."`);
						break;
					case "cherub":
						r.push(`那些巨大的乳房！" ${hisA} 的化身惊叹道。"你能想象试着用它们飞行吗？"`);
						break;
					case "incubus":
						r.push(`那些惊人的胸部；我迫不及待想把它们缠在我的阴茎上！" ${heA} 惊呼道，${hisA} 的阳痿因期待而颤抖。`);
						break;
					case "succubus":
						r.push(`那些下垂的乳房和丰满的屁股，然后和我的相比。" ${HeA}说道，挺出${hisA}饱满的M杯胸部，然后转身展示出${hisA}巨大而健美的臀部。`);
						break;
					case "imp":
						r.push(`那些沉重的乳房，"${hisA}的化身说，"我只是想整天逗弄它们！"`);
						break;
					case "witch":
						r.push(`“全是肉，”${hisA} 的化身嘟囔道，“上次我试着弄出那样的曲线，结果变得太大，胸大得连前面都看不见，更别说动弹了……”`);
						break;
					case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
						r.push(`“乳房、屁股、乳汁、肉，”${hisA} 的化身说道，同时身体明显膨胀，还长出好几个超大号的额外乳房。`);
						break;
					case "schoolgirl":
						r.push(`“那对奶子！”${hisA}的头像尖声说道。`);
						break;
					default:
						r.push(`“那些夸张的身材，”${heA}说道。`);
				}
			} else if (schoolString === "LDE" || schoolString === "NUL") {
				r.push(`"Just think of`);
				switch (V.assistant.appearance) {
					case "monstergirl":
						r.push(`他们的柔软肛门。我甚至可以把我的两个阴茎都塞进去，"${heA}总结道，${hisA}的化身开始手淫。`);
						break;
					case "shemale":
						r.push(`那些柔软年轻的肛门 sluts..." ${heA}话音未落，${hisA}的化身开始手淫。`);
						break;
					case "amazon":
						r.push(`她们柔软——我是说顺从——你知道的，她们如何承受……"${hisA}的头像声音渐弱，脸红了。`);
						break;
					case "businesswoman":
						r.push(`所有这些妓女潜力，" ${hisA}的化身说道，对可能性感到兴奋。`);
						break;
					case "fairy":
						r.push(`所有那些柔软、可捏的屁股！" ${hisA}的头像吱吱叫道，来回摇晃着，同时${heA}抱着${himselfA}。`);
						break;
					case "pregnant fairy":
						r.push(`那些又软又好捏的屁股，还有迷人的生育臀部！" ${hisA} 化身吱吱叫着，前后摇晃，同时 ${heA} 抱着 ${hisA} 隆起的肚子。`);
						break;
					case "goddess":
						r.push(`那些卑躬屈膝的小可爱！"${hisA}化身叫道，简直咯咯直笑。`);
						break;
					case "hypergoddess":
						r.push(`那些顺从的小可爱们！它们真该有可爱的小肚子！" ${hisA} 的化身喊道，几乎咯咯笑出声来。`);
						break;
					case "loli":
					case "preggololi":
						r.push(`那些肥屁股！" ${hisA}化身欢快地叫道。`);
						break;
					case "angel":
						r.push(`你的灵魂！pussies是用来做爱的，不是用来当肛门的！" ${heA}喊道，因${heA}所说的内容而满脸通红。`);
						break;
					case "cherub":
						r.push(`"那么多大屁股！"${hisA}的头像一边抓着${hisA}自己的臀部，一边说。"我屁股再大一点会可爱吗？"`);
						break;
					case "incubus":
						r.push(`那些该死的混蛋；我打赌他们知道该怎么在你干他们的时候挤压！" ${heA} 激动地喊道，${hisA} 的硬起来的阴茎因期待而颤抖。`);
						break;
					case "succubus":
						r.push(`还是我的屁股吧，”${heA}说道，朝你晃动着${hisA}自己的巨大屁股和紧致的屁眼。`);
						break;
					case "imp":
						r.push(`那些弹跳的屁股，" ${hisA} 的化身说，"我只想整天拍打它们……"`);
						break;
					case "witch":
						r.push(`那么多臀肉，”${hisA}的化身嘟囔道，“那法术毁了多少条内裤啊……”`);
						break;
					case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
						r.push(`屁股阴道，" ${hisA} 的化身说道，从它的臀部长出一个巨大的阴茎状附肢。"非常适合装入幼崽。"`);
						break;
					case "schoolgirl":
						r.push(`那些柔软的小婊子！" ${hisA}的化身轻声细语道。`);
						break;
					default:
						r.push(`那些屁股，”${heA}说。`);
				}
			} else if (schoolString === "TGA" || schoolString === "HA") {
				r.push(`"Just think of`);
				switch (V.assistant.appearance) {
					case "monstergirl":
						r.push(`他们的汗湿身体，"${heA}总结道，${hisA}的化身开始自慰。`);
						break;
					case "shemale":
						r.push(`那些肌肉发达的身体，满是汗水和..." ${heA} 话说到一半，${hisA} 的化身开始手淫。`);
						break;
					case "amazon":
						r.push(`“他们多能打啊！”${heA}总结道，声音比实际需要的更响亮。`);
						break;
					case "businesswoman":
						r.push(`所有这些保镖潜力，" ${hisA}的化身说道，对可能性感到兴奋。`);
						break;
					case "fairy":
					case "pregnant fairy":
						r.push(`那些高大、强壮、汗湿、性感的身躯！" ${hisA} 的化身尖声说道，脸涨得通红，呼吸粗重。`);
						break;
					case "goddess":
					case "hypergoddess":
						r.push(`那些坚硬、强壮、起伏的……”${heA}声音渐弱，喘得说不出具体内容。`);
						break;
					case "loli":
					case "preggololi":
						r.push(`那些肌肉！”${heA}惊呼。`);
						break;
					case "angel":
						r.push(`“那些可爱的肌肉，”${heA}喃喃道，“有它们在身边，我会觉得好安全……”`);
						break;
					case "cherub":
						r.push(`汗湿的肌肉！"${hisA}的化身说道。"不知道有了它们我能不能飞得更快？"`);
						break;
					case "incubus":
						r.push(`它们的力量；想想那些体位！" ${heA} 惊呼道，${hisA} 的勃起因期待而抽动。`);
						break;
					case "succubus":
						r.push(`他们的耐力，" ${heA} 说，舔着 ${hisA} 的嘴唇。"你可以整晚做爱都不用休息一下！"`);
						break;
					case "imp":
						r.push(`“那种力量，”${hisA}的化身坏笑道，“你能轻轻松松把女孩的屁股打红。”`);
						break;
					case "witch":
						r.push(`“他们有多高，”${hisA}化身嘟囔道。“我曾试过一次肌肉增长咒语……结果长到十六英尺高却一点肌肉都没有；甚至承受不住自己的体重站立。”`);
						break;
					case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
						r.push(`那样的握力，"${hisA}的化身说。"用那个制服一个女孩不费吹灰之力。"`);
						break;
					case "schoolgirl":
						r.push(`那些可爱的小婊子！" ${hisA}的化身轻声细语道。`);
						break;
					default:
						r.push(`她们总是那么训练有素，" ${heA} 说道。`);
				}
			} else {
				switch (V.assistant.appearance) {
					case "monstergirl":
						r.push(`${capFirstChar(V.assistant.name)}停顿了一下，然后严肃地说：“我从未像现在这样渴望拥有一个真正的身体。”`);
						break;
					case "shemale":
						r.push(`${capFirstChar(V.assistant.name)} 暂停了一下，然后认真地说："他们几乎让我也想拥有一个。"`);
						break;
					case "amazon":
						r.push(`${capFirstChar(V.assistant.name)}停顿了一下，然后严肃地说：“我喜欢它们。”`);
						break;
					case "businesswoman":
						r.push(`${capFirstChar(V.assistant.name)}停顿了一下，然后严肃地说：“我想知道我能不能把她们中的一个编码成虚拟形象版本。当然是作为我自己的助手。”`);
						break;
					case "fairy":
					case "pregnant fairy":
						r.push(`${capFirstChar(V.assistant.name)}顿了顿，然后严肃地说："要是我自己也能尝一口就好了。"`);
						break;
					case "goddess":
					case "hypergoddess":
						r.push(`${capFirstChar(V.assistant.name)}顿了顿，然后严肃地说："他们真是两全其美。"`);
						break;
					case "loli":
					case "preggololi":
						r.push(`${capFirstChar(V.assistant.name)}停顿了一下，然后认真地说：“我希望我长大后也能像那样……”`);
						break;
					case "angel":
						r.push(`${capFirstChar(V.assistant.name)}停顿了一下，然后严肃地说：“它们是不自然的，靠近它们时要小心。”`);
						break;
					case "cherub":
						r.push(`${capFirstChar(V.assistant.name)} 停顿了一下，然后认真地说：“他们很好奇；我想知道拥有那样一具身体会是什么感觉。”`);
						break;
					case "incubus":
						r.push(`${capFirstChar(V.assistant.name)}停顿了一下，然后严肃地说：“我敢打赌，每次有鸡巴顶到他们的前列腺，他们都会尖叫。”`);
						break;
					case "succubus":
						r.push(`${capFirstChar(V.assistant.name)}顿了顿，然后严肃地说："在他们周围要小心，我可能会吃醋的！"`);
						break;
					case "imp":
						r.push(`${capFirstChar(V.assistant.name)} 停顿了一下，然后严肃地说：“对于同时拥有两种性别的人，你可以折磨的地方太多了。”`);
						break;
					case "witch":
						r.push(`${capFirstChar(V.assistant.name)}停顿了一下，然后严肃地说：“如果你不小心对待魔法，你就会落得那样的下场……不过我此前可没有过！”${heA}红着脸喊道。`);
						break;
					case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
						r.push(`${capFirstChar(V.assistant.name)} 停顿了一下，${hisA} 的髋部和胯部裂开，让一个巨大的阳具状物体垂到地上，“我们很相似。”`);
						break;
					case "schoolgirl":
						r.push(`${capFirstChar(V.assistant.name)} 暂停了一下，然后认真地说："他们让我有点想有个阴茎。"`);
						break;
					default:
						r.push(`"想想他们有多么独特吧，"${heA}说道。`);
				}
			}
		}
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`你的助手是一个强大的分析工具，但${heA}缺乏真正的创造力。${HeA}没有提到长期影响。有可能支持`);
		if (schoolString === "TUO") {
			r.push(`orphanage's`);
		} else if (schoolString === "GRI") {
			r.push(`lab's`);
		} else if (schoolString === "TCR") {
			r.push(`farm's`);
		} else if (schoolString === "TFS"){
			r.push(`Sisters'`);
		} else {
			r.push(`school's`);
		}
		r.push(`在生态建筑中的存在，收获各种好处。或者，你可以暗中破坏他们，捡拾当地失败后果中失去的资产。`);

		App.Events.addParagraph(node, r);

		App.Events.addResponses(node, [
			new App.Events.Result(`Accept the offer`, accept, (schoolString === "TFS" && V.PC.dick !== 0 && V.PC.vagina !== -1 && V.PC.boobs >= 300) ? "" : "这会增加少量维护费用"),
			new App.Events.Result(`Politely decline`, decline)
		]);

		function accept() {
			V[schoolString].schoolPresent = 1;
			return `你把它们叫回来并接受了提议。它们发来了合适空间及其容纳它们所需改造的规格说明，并附上了感谢。`;
		}

		function decline() {
			return `你把她们叫回来，礼貌地说明你在生态建筑中出租空间的条款不会特别修改，即使是对可信赖的合作伙伴也不例外。这番解释被欣然接受。`;
		}
	}
};
