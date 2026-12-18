// cSpell:ignore Sengoku

App.UI.barracks = function() {
	const node = new DocumentFragment();
	let r = [];

	r.push(`你雇佣来保护${V.arcologies[0].name}的佣兵驻扎在弧居区的这个区域，这里被改造成现代化的军事设施。让他们住在这里比让他们免费居住在弧居区的生活区要便宜得多。他们住在下面，与他们所保护的社会有些隔阂，但`);
	if (V.personalArms > 0 && V.invasionVictory > 0) {
		r.push(`这里永远欢迎你。你是他们的雇主，但对他们来说更重要的是，你也曾与他们并肩作战并取得胜利。`);
	} else {
		r.push(`他们不介意雇主突然来访。`);
	}
	r.push(`当你走进军械库的主舱时，两侧排列着现代化的武器和盔甲，几个肌肉发达、满身伤疤的男人和女人正在照料自己的装备，或是穿上护甲准备站岗，他们恭敬地向你致意，带着`);
	if (V.personalArms > 0 && V.invasionVictory > 0) {
		r.push(`jaunty salutes and`);
	}
	r.push(`正式的"${properTitle()}"s${(V.personalArms > 0 && V.invasionVictory > 0) ? `, but also with smiles and nods` : ``}.`);
	if (V.mercenaries >= 3) {
		r.push(`尽管几乎看不到雇佣兵，`);
		if (V.mercenaries >= 5) {
			r.push(`这个舱区很大。这里的设备足够装备一整连人。`);
		} else {
			r.push(`这里的装备足够武装一整个排。`);
		}
	}

	if (V.mercenariesTitle !== "mercenaries") {
		r.push(`她们已经适应了自己作为${V.mercenariesTitle}的角色。`);
		switch (V.mercenariesTitle) {
			case "Knights":
				r.push(`每套装备上都有某种骑士风格的纹章，而更重的动力装甲套装则用大量抛光钢进行点缀。`);
				break;
			case "Evocati":
				r.push(`较重的动力装甲套装背部装有罗马军旗，军官头盔则以马鬃冠饰加以区分。`);
				break;
			case "Black Eagles":
				r.push(`他们的超重型帝国板甲通体涂成黑黄两色，并醒目地标有您贵族家族的纹章。军官的头盔面甲上绘有金鹰，以标明其身份。`);
				break;
			case "Shorn Ones":
				r.push(`较大的动力装甲套装装饰着多种饰物，并绘有诸神与胜利的符号。`);
				break;
			case "Imperial Guards":
				r.push(`他们的原型护甲配备了最新式武器，他们的中华帝国战旗令敌人闻风丧胆。`);
				break;
			case "Medjay":
				r.push(`装备以青铜和兽皮点缀。一些较重的装甲头盔甚至配有仿法老葬礼面具风格的面甲。`);
				break;
			case "Samurai":
				r.push(`这套装备很实用，但带有鲜明的战国风格。陶瓷胁差几乎是一种通用的第三武器。`);
				break;
			case "Janissaries":
				r.push(`他们认为自己属于一个特殊的阶层，不与外人来往，并以不懈的训练和时刻保持戒备为荣。`);
				break;
			case "Knights of the White Camelia":
				r.push(`他们身着闪亮的盔甲，有时更像是亚瑟王传说中的骑士，而不是21世纪的人。`);
				break;
			case "Knights Templar":
				r.push(`所有盔甲都配有一件现代化版本的白色罩袍，上面饰有新信仰的徽记。`);
				break;
			case "Immortals":
				r.push(`海湾的灯光已被调暗，设备的风格被设计成具有威胁性。这里有一种被束缚的危险感。`);
				break;
			case "Vast Legions":
				r.push(`他们笨重、重装甲的原型装甲令敌人心生恐惧，行走时令大地颤抖。`);
				break;
			case "Surgical Corps":
				r.push(`他们的原型护甲配备了最新的医疗设备。`);
				break;
			case "Inglorious Bitches":
				r.push(`他们那身花哨的霓虹粉色原型装甲闪闪发亮。`);
				break;
			case "Thousand Sons":
				r.push(`他们的原型护甲旨在保存穿戴者的遗传物质样本，以备死亡时使用。`);
				break;
			case "Guardians of the Unborn":
				r.push(`她们的装备专为孕妇设计，甚至还配有一整套特殊工具，以备身边只有她们时接生婴儿之需。`);
				break;
			case "Shadowed Hand":
				r.push(`他们的盔甲上醒目地展示着社会精英的徽记，其设计旨在明确无误地表明他们是动真格的。`);
				break;
			case "Asgardians":
				r.push(`他们的护甲经过改装，让穿戴者肌肉发达的手臂保持可见，而更重的护甲似乎配有披风。`);
				break;
			case "Tasters":
				r.push(`他们的护甲经过改装，以适应各种腰围。护甲上有许多口袋和容器；看到雇佣兵给某人提供急需的提神物并不罕见。`);
				break;
			case "Knights of the Blood":
				r.push(`他们的装备上装饰着种族主义团体的徽章和旗帜，墙上也能看到同一来源的海报。`);
				break;
			case "Knights of the Purge":
				r.push(`他们的原型装甲配备了最新式的武器。`);
				break;
			case "Wardens":
				r.push(`他们的装备旨在活捉敌人并使其基本不受伤害，但必要时也可使用致命武力。`);
				break;
			case "Purifiers":
				r.push(`他们的原型盔甲配备了净化火焰喷射器。除了让敌人心生恐惧之外，它还能烤出相当不错的牛排。`);
				break;
			case "Abstemious":
				r.push(`他们的流线型原型护甲配备了先进的束缚武器。`);
				break;
			case "Rangers":
				r.push(`他们的装备深受西部风格影响；人人都随身携带重型左轮手枪，盔甲上还挂着用来套“牛”的套索。`);
				break;
			case "Shepherds":
				r.push(`他们的装备外观相当花哨；这样更容易吸引那些游荡走失的浪荡傻妞。`);
				break;
			case "Geniuses":
				r.push(`他们的原型装甲操控起来极其复杂，但掌握之人便能从中获益。`);
				break;
			case "Caretakers":
				r.push(`他们高耸的原型装甲让他们在人群中格外醒目，并为脚下迷失的人指引道路。`);
				break;
			case "Titans":
				r.push(`他们的原型装甲高出普通平民许多，尽管体型庞大，却能压缩以便存放。`);
		}
	}
	r.push(`四周都有通往弹药库、军械库和训练区的门，从后者还能听到闷响的枪声。`);

	App.Events.addParagraph(node, r);
	r = [];

	r.push(`你上到一层甲板，来到员工区，再上一层，查看生活区。这里舒适且维护得很好，因为他们有大量奴隶在这里照料他们。放松的佣兵散布在公共区域，大多数人都在享用一两个奴隶。`);
	if (V.FSAnnounced) {
		const {
			HeU, HisU,
			heU, hisU, himU, himselfU, girlU
		} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");
		r.push(`他们显然正在沿袭 ${V.arcologies[0].name} 的习俗。`);
		let vignette = 0;
		if (FutureSocieties.isActive('FSSubjugationist') && V.arcologies[0].FSSubjugationistRace) {
			r.push(`一名雇佣兵正在用手指拨弄 ${addA(V.arcologies[0].FSSubjugationistRace)} ${girlU} 的`);
			if (V.seeDicks !== 100) {
				r.push(`小穴。`);
			} else {
				r.push(`肛门。`);
			}
			r.push(`${HeU} 有点畏缩；${heU} 一定是新来的。`);
			vignette++;
		}

		if (FutureSocieties.isActive('FSSupremacist')) {
			r.push(`${anotherMerc(vignette)}，一名女性雇佣兵，正由一群不同种族、多元文化的亚人照料。其中一个在舔弄她的下体，另外两个在揉搓她的脚。`);
			vignette++;
		}

		if (FutureSocieties.isActive('FSGenderRadicalist')) {
			r.push(`${anotherMerc(vignette)}这名雇佣兵显然赚够了钱来支付手术和药物，把自己变成一个威猛的扶她，此刻正猛干着一个伪娘奴隶。`);
			vignette++;
		} else if (FutureSocieties.isActive('FSGenderFundamentalist')) {
			r.push(`${anotherMerc(vignette)}的雇佣兵正在和奴隶发生关系`);
			if (FutureSocieties.isActive('FSRestart')) {
				r.push(`莲花式。他们交合时，他的双手贪婪地沿着${hisU}的女性曲线游走。`);
			} else {
				r.push(`后入式。他抚摸着${hisU}圆润的肚子，${heU}则享受着${hisU}初为人母的初体验。`);
			}
			vignette++;
		}

		if (FutureSocieties.isActive('FSPaternalist')) {
			r.push(`${anotherMerc(vignette)}雇佣兵正和一名漂亮奴隶亲热。他们面前的墙屏上播放着一部老爱情电影，已被遗忘。`);
			vignette++;
		} else if (FutureSocieties.isActive('FSDegradationist')) {
			r.push(`${anotherMerc(vignette)}雇佣兵正放松地把一名奴隶当作脚凳。${HeU}，一根巨大的假阳具插在${hisU}的屁股里，每当${heU}一动，他就用脚把它往${himU}里面推得更深。`);
			vignette++;
		}
		if (FutureSocieties.isActive('FSIntellectualDependency')) {
			r.push(`${anotherMerc(vignette)}的雇佣兵正和一个噘嘴的金发女郎玩玩家剥衣扑克。${HeU}完全赤裸，不知道游戏已经结束了，不过雇佣兵并不在意。`);
			vignette++;
		} else if (FutureSocieties.isActive('FSSlaveProfessionalism')) {
			r.push(`${anotherMerc(vignette)}雇佣兵正在他协助奴隶内行的注视下练习拆装自己的手枪。${HeU}确保${hisU}主人为未来做好充分准备，并且每次他做对时都会抚摸他的阴茎。`);
			vignette++;
		}

		if (FutureSocieties.isActive('FSBodyPurist')) {
			r.push(`${yetAnotherMerc(vignette)} 名的佣兵正闲着玩弄奴隶的天然乳房，同时看着墙上的屏幕。他很温柔，而 ${heU} 看来并不在意。`);
			vignette++;
		} else if (FutureSocieties.isActive('FSTransformationFetishist')) {
			r.push(`${yetAnotherMerc(vignette)}的雇佣兵正在以狗式与一个傻瓜奴隶发生关系。${HisU}的假乳房如此巨大，以至于动作使它们在${himU}下互相拍打。`);
			vignette++;
		}

		if (FutureSocieties.isActive('FSYouthPreferentialist')) {
			r.push(`一名${yetAnotherMerc(vignette)}的佣兵正在接受一名年轻奴隶的口交。他正在玩弄${hisU}`);
			if (hisU === "her") {
				r.push(`fresh pussy`);
			} else {
				r.push(`tight little anus`);
			}
			r.push(`当${heU}吮吸他的阴茎时。`);
			vignette++;
		} else if (FutureSocieties.isActive('FSMaturityPreferentialist')) {
			r.push(`${yetAnotherMerc(vignette)}名佣兵正在接受一位成熟的奴隶按摩。${HeU}穿着一条毛巾，但他偷偷伸出手，偷走了它，解放了${hisU}丰满的胸部。`);
			vignette++;
		}

		if (FutureSocieties.isActive('FSSlimnessEnthusiast')) {
			r.push(`${yetAnotherMerc(vignette)} 名雇佣兵正在从一名灵活的奴隶那里接受臀部按摩。${HeU} 正在将 ${hisU} 肉感的臀部一点点往下压，准备将 ${himselfU} 插入自己勃起的阴茎上。`);
			vignette++;
		} else if (FutureSocieties.isActive('FSAssetExpansionist')) {
			r.push(`${yetAnotherMerc(vignette)}的佣兵几乎被他腿上的一名奴隶遮住了。他的头埋在${hisU}巨大的乳房之间，不清楚他是怎么呼吸的。`);
			vignette++;
		}

		if (FutureSocieties.isActive('FSPetiteAdmiration')) {
			r.push(`${yetAnotherMerc(vignette)}雇佣兵让一名娇小的奴隶坐在杠铃上。每做一次，${hisU}的臀部就埋进他的脸里。`);
			vignette++;
		} else if (FutureSocieties.isActive('FSStatuesqueGlorification')) {
			r.push(`${yetAnotherMerc(vignette)}佣兵正靠着储物柜和一个相当高大的奴隶做爱。他不得不站在附近的长凳上才能正确地插入${himU}。`);
			vignette++;
		}

		if (FutureSocieties.isActive('FSPastoralist')) {
			r.push(`${yetAnotherMerc(vignette)}的雇佣兵正在喝奴隶的奶，直接从乳头吸吮，同时闲散地按摩着${hisU}的另一只乳房，引出一缕细流的奶。`);
			vignette++;
		}

		if (FutureSocieties.isActive('FSPhysicalIdealist')) {
			r.push(`${yetAnotherMerc(vignette)}佣兵正在做俯卧撑，背上坐着一个身材丰满的奴隶增加重量。${HeU}正替他数着次数。`);
			vignette++;
		} else if (FutureSocieties.isActive('FSHedonisticDecadence')) {
			r.push(`${yetAnotherMerc(vignette)} 名佣兵正在做深蹲，肩上坐着一个相当肥胖的奴隶来增加重量。每完成一组，${HeU} 就往嘴里塞一块饼干。`);
			vignette++;
		}

		if (FutureSocieties.isActive('FSChattelReligionist')) {
			r.push(`${yetAnotherMerc(vignette)} 名雇佣兵从背后爬上一名祈祷的奴隶。这并没有分散 ${himU} 的注意力；${hisU} 的虔诚祷告在 ${himU} 被操弄时变得更加狂热。`);
			vignette++;
		}

		if (FutureSocieties.isActive('FSRepopulationFocus')) {
			r.push(`${yetAnotherMerc(vignette)} 名佣兵正被一名怀孕极为明显的奴隶骑着。他正在按摩 ${hisU} 鼓胀的腹部，而她则用 ${hisU} 双手支撑着 ${hisU} 疼痛的乳房。`);
			vignette++;
		} else if (FutureSocieties.isActive('FSRestart')) {
			r.push(`${yetAnotherMerc(vignette)} 名雇佣兵正在被一名奴隶服务，奴隶的裆部看起来非常光滑。他将一根假阳具插入了 ${hisU} 的肛门，并随着 ${hisU} 的吸吮而移动它。`);
			vignette++;
		}

		if (FutureSocieties.isActive('FSRomanRevivalist')) {
			// TODO:
		} else if (FutureSocieties.isActive('FSNeoImperialist')) {
			// TODO:
		} else if (FutureSocieties.isActive('FSAztecRevivalist')) {
			// TODO:
		} else if (FutureSocieties.isActive('FSEgyptianRevivalist')) {
			// TODO:
		} else if (FutureSocieties.isActive('FSEdoRevivalist')) {
			// TODO:
		} else if (FutureSocieties.isActive('FSArabianRevivalist')) {
			// TODO:
		} else if (FutureSocieties.isActive('FSChineseRevivalist')) {
			// TODO:
		} else if (FutureSocieties.isActive('FSAntebellumRevivalist')) {
			// TODO:
		}
	}

	if (V.mercenariesHelpCorp > 0) {
		const {
			HeU,
			heU, hisU, himU, himselfU, girlU
		} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");
		App.UI.DOM.appendNewElement("p", node, `当你离开时，一小队人如雷鸣般开进舱内，他们刚代表你的公司完成了一次奴隶突袭。他们捕获的大部分奴隶都已交到公司的接收人员手中，但他们得到了一个漂亮的${girlU}，这个奴隶对公司品牌而言并非良好的训练苗子，这是一种常见的奖赏。小队首先照料自己的武器和盔甲，这是一条不可违背的规矩，在此期间，他们任由自己那名赤裸的奴隶站在舱室中央，无人理会。${HeU}甚至没有被捆绑，但${heU}赤身裸体、孤零零地站在现代雇佣兵中间，所以${heU}知道反抗是徒劳的。于是${heU}做了${himU}唯一还能做的事：试图用${hisU}双手遮住${himselfU}，然后哭起来。`);
	}

	App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
		"停用军械库，将该区域恢复为制造业",
		() => {
			App.Arcology.cellUpgrade(V.building, App.Arcology.Cell.Manufacturing, "Barracks", "Manufacturing");
			V.barracks = 0;
		}, [], "Main",
	));
	App.Events.addParagraph(node, r);
	return node;

	function anotherMerc(vignette) {
		if (vignette >= 3) {
			return `Yet another`;
		} else if (vignette >= 2) {
			return `A third`;
		} else if (vignette) {
			return `Another`;
		} else {
			return `一个`;
		}
	}

	function yetAnotherMerc(vignette) {
		if (vignette >= V.FSCreditCount) {
			return `Finally, a`;
		} else {
			return anotherMerc(vignette);
		}
	}
};
