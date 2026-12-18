App.Events.REMaleCitizenHookup = class REMaleCitizenHookup extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.policies.regularParties === 1,
			() => V.PC.vagina > 0,
			() => V.PC.dick === 0,
			() => V.PC.title === 0,
		];
	}

	get weight() {
		return random(0, 99) < V.seeDicks ? 1 : 0;
	}

	execute(node) {
		const FSArray = FutureSocieties.activeFSes(V.arcologies[0]);
		const FS = (FSArray.length > 0) ? FSArray.random() : "none";

		let r = [];
		r.push(`夜晚，生态建筑中最好的居住区域会不断提供各种精选娱乐活动。谁该受邀参加什么活动，永远是一场社交争夺，而你在其中占据最显赫的位置，基本超然于公民们对认可和影响力的争夺之外。几乎一切活动都会邀请你，因为住在这里的人都知道得到生态建筑所有者青睐的价值。当然，你的派对邀请函是生态建筑中最有价值的社交货币之一，而 ${V.assistant.name} 最重要的职责之一，就是帮你管理这些邀请，不浪费你的宝贵时间。你其实没必要参加自己的派对，因为几乎所有人都乐意在顶层豪宅的娱乐区露面，无论是否……`);
		r.push(`${V.PC.title === 1 ? 'proprietor' : 'proprietress'}确实在场。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`但今晚，你现身了。你的市民正在畅饮你的`);
		if (FutureSocieties.isActive('FSPastoralist')) {
			r.push(`milk`);
		} else if (FutureSocieties.isActive('FSRestart')) {
			r.push(`finest alcohol`);
		} else {
			r.push(`alcohol`);
		}
		r.push(`and eating your food, though of course they helped pay for it through their rent. They're performing a complex dance of social dominance, and it all radiates around you, with complex unspoken rules of collective approval governing which citizens cycle past you for a word, and for how long. During a low point in the ebb and flow,`);
		switch (FS) {
			case "FSSubjugationist":
			case "FSSupremacist":
				r.push(`一个英俊、血统纯正的年轻男子`);
				break;
			case "FSGenderRadicalist":
				r.push(`一个可爱且中性脸的女孩，有着不错的乳房`);
				break;
			case "FSGenderFundamentalist":
				r.push(`看起来强势的男人`);
				break;
			case "FSRepopulationFocus":
				r.push(`一个看起来很有支配欲的年轻男子，裤裆处鼓鼓的`);
				break;
			case "FSRestart":
				r.push(`一个英俊得惊人的男人`);
				break;
			case "FSPaternalist":
				r.push(`一位俊俏、乐观的年轻男子`);
				break;
			case "FSDegradationist":
				r.push(`a confident man`);
				break;
			case "FSBodyPurist":
				r.push(`一个外表干净的年轻男子`);
				break;
			case "FSTransformationFetishist":
				r.push(`一个经过良好增大的男孩，从裤裆和裤腿处的隆起来看，`);
				break;
			case "FSYouthPreferentialist":
				if (V.minimumSlaveAge < 13) {
					r.push(`一个可爱的小正太`);
				} else if (V.minimumSlaveAge < 18) {
					r.push(`a cute teenage boy`);
				} else {
					r.push(`a cute young man`);
				}
				break;
			case "FSMaturityPreferentialist":
				r.push(`一位英俊成熟的男人`);
				break;
			case "FSSlimnessEnthusiast":
				r.push(`a slim young thing`);
				break;
			case "FSAssetExpansionist":
				r.push(`一个天赋异禀的年轻男子，特意定制的裤子用来兜住他的家伙，`);
				break;
			case "FSPastoralist":
				r.push(`a chubby young man`);
				break;
			case "FSPhysicalIdealist":
				r.push(`a hot, buff man`);
				break;
			case "FSHedonisticDecadence":
				r.push(`一个可爱圆润的年轻男子`);
				break;
			case "FSChattelReligionist":
				r.push(`一个可爱、看起来虔诚的年轻男子`);
				break;
			case "FSRomanRevivalist":
				r.push(`一位端庄的年轻罗马男子`);
				break;
			case "FSNeoImperialist":
				r.push(`一位英俊潇洒、有着锐利蓝眼睛的年轻帝国骑士`);
				break;
			case "FSAztecRevivalist":
				r.push(`天生的阿兹特克美人`);
				break;
			case "FSEgyptianRevivalist":
				r.push(`一位英俊、被阳光晒成古铜色的男人`);
				break;
			case "FSEdoRevivalist":
				r.push(`a handsome Edo man`);
				break;
			case "FSArabianRevivalist":
				r.push(`一位英俊的阿拉伯王子`);
				break;
			case "FSChineseRevivalist":
				r.push(`一位英俊的中国男人`);
				break;
			case "FSAntebellumRevivalist":
				r.push(`一位英俊的南方男人`);
				break;
			case "FSIntellectualDependency":
				r.push(`a cute party boy`);
				break;
			case "FSSlaveProfessionalism":
				r.push(`一位英俊且经验丰富的男人`);
				break;
			case "FSPetiteAdmiration":
				r.push(`一个讨人喜欢的矮个年轻男子`);
				break;
			case "FSStatuesqueGlorification":
				r.push(`a towering figure`);
				break;
			default:
				r.push(`a cute young man`);
		}
		r.push(`sidles up to you.`);
		if (FS !== "FSGenderRadicalist") {
			r.push(`他开始自我介绍，但你与生态建筑的联系带来的好处之一，就是你始终知道每个人是谁；你叫出他的名字，而人们始终无法不对这种本事心生佩服。`);
		} else {
			r.push(`她开始介绍自己，而你并不意外——她其实是个“他”。`);
		}
		r.push(`他滔滔不绝地谈论你最近的某些`);
		if (FS !== "none") {
			r.push(FutureSocieties.displayAdj(FS));
		}
		r.push(`他的一举一动显示出对你一直在谋划之事有着不同寻常的洞察。尽管他兴趣诚恳，但显然心里还惦记着别的事情。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`他是你的，想要就可以拿走；如果他的赞美和亲近还不足以表明这一点，他设法`);
		switch (FS) {
			case "FSSubjugationist":
			case "FSSupremacist":
				r.push(`直接让你往他裤子里看，看到他血统优越的阴茎。`);
				break;
			case "FSGenderRadicalist":
				r.push(`摆动身体，弹开衬衫的纽扣，露出精心打造的胸部。`);
				break;
			case "FSGenderFundamentalist":
				r.push(`用手臂搂住你，在你耳边低语甜言蜜语。`);
				break;
			case "FSRepopulationFocus":
				if (V.PC.belly >= 100) {
					r.push(`抚摸你的孕肚，特别关注你的肚脐。`);
				} else {
					r.push(`紧贴着你，双臂环住你平坦的腹部。“你知道吗，你会是个很棒的母亲。”`);
				}
				break;
			case "FSRestart":
				r.push(`让你清楚地看到一本记满各种人脉关系的小黑本。`);
				break;
			case "FSPaternalist":
				r.push(`把手臂搭在你的肩上，仗着你那家长主义社会的平等氛围，有些放肆地调情。`);
				break;
			case "FSDegradationist":
				r.push(`将他的紧身裤稍微往下拉，露出他带有杠铃穿刺、坚挺的阴茎尖端。`);
				break;
			case "FSBodyPurist":
				r.push(`从你背后推过来，他的天然阴茎贴着你的臀部。`);
				break;
			case "FSTransformationFetishist":
				r.push(`掀起他的衬衫，露出从裤子中延伸出来的巨大勃起。`);
				break;
			case "FSYouthPreferentialist":
				r.push(`完美地平衡他年轻天真的示好与你同公民之间应有的礼节。`);
				break;
			case "FSMaturityPreferentialist":
				r.push(`将他老练而娴熟的挑逗与你身为公民之间应有的得体分寸完美平衡。`);
				break;
			case "FSSlimnessEnthusiast":
				r.push(`他一边调情一边左右转身，以此展示自己轻盈灵活的身体。`);
				break;
			case "FSAssetExpansionist":
				r.push(`调整站姿，使他那巨大如沙滩球般的睾丸和前臂粗的阴茎撕裂裤子的缝线，清晰地暴露出来，以提供自己光荣而裸露的器官。`);
				break;
			case "FSPastoralist":
				r.push(`他一边把柔软的身体贴在你身上，一边让你知道他几乎完全是以奶水喂养的。`);
				break;
			case "FSPhysicalIdealist":
				r.push(`将你一把抱起，以新娘抱的方式展示他的力量。`);
				break;
			case "FSHedonisticDecadence":
				r.push(`将他丰满的身体靠向你，过程中崩开了几颗绷紧的纽扣。`);
				break;
			case "FSChattelReligionist":
				r.push(`只摆出一丝畜奴宗教信徒用于请求插入的虔诚姿势。这是浓重的调情，一种现代宗教式的调情。`);
				break;
			case "FSAztecRevivalist":
				r.push(`暗示他的虔诚才是最重要的，不能因为品尝你的神力而受到玷污。`);
				break;
			case "FSIntellectualDependency":
				r.push(`将他突出的勃起推到你的腿上。`);
				break;
			case "FSSlaveProfessionalism":
				r.push(`在你耳边低声说出一连串诱人的姿势，供你们俩尝试。`);
				break;
			case "FSPetiteAdmiration":
				r.push(`把头靠在你的髋部。`);
				break;
			case "FSStatuesqueGlorification":
				r.push(`深情地拍了拍你的头。`);
				break;
			default:
				r.push(`相当卖力地与你调情，却不逾越公民与生态建筑所有者之间的任何界限。`);
		}
		r.push(`他显然被你吸引了；即使是最老练的演员也很难骗过你，他的呼吸有些急促，瞳孔略微放大，脸红得很可爱。但他也不是傻瓜。与${PCTitle()}的一次随性幽会会给他带来巨大的社会地位提升。`);

		const responses = [
			new App.Events.Result("保持疏远但不冒犯他", aloof),
			new App.Events.Result("凡有的，还要加给他", given),
		];

		if (FS !== "none") {
			responses.push(new App.Events.Result("以暴露癖来强调他的社会风格", exhibitionism));
		}

		App.Events.addResponses(node, responses);

		function aloof() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你感谢他的赞美，恰到好处地措辞，让他明白你认为他的调情是值得感谢的恭维，仅此而已。他立刻明白了，只用你眼中一个感激的眼神，就表达了他对自己大胆举动的接受与愉悦。你就是这样处理这类事情的。你是这里的统治者，理应在所有公民之上保持平衡，不表现出任何易受拉拢的样子。像这样的小插曲本身影响不大，但你保持适当矜持的习惯会营造出审慎的名声，<span class="green">商界人士认为这对生态建筑投资很有吸引力。</span>`);
			V.arcologies[0].prosperity += 3;
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function given() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你并不缺随意的性爱，但你从不认为好东西会嫌多。`);
			if (FS === "FSPhysicalIdealist" || FS === "FSStatuesqueGlorification") {
				r.push(`你用肘轻碰他的肋骨，朝门口示意。`);
			} else if (FS === "FSPetiteAdmiration") {
				r.push(`你把手放在他后颈上，开始领他离开。`);
			} else {
				r.push(`你拉过他的手臂环在你的腰上。`);
			}
			r.push(`你听到他轻轻倒吸一口气，因为他意识到自己的计谋已经得逞，效果比他预想的更立竿见影。你领着他穿过一扇侧门，顺手拿起两杯`);
			if (V.PC.refreshmentType === 1) {
				r.push(`${V.PC.refreshment}`);
			} else {
				r.push(`liquor`);
			}
			r.push(`在路上，并悄悄退向你的私人套房。`);
			if (S.Concubine) {
				const {he, his} = getPronouns(S.Concubine);
				if (S.Concubine.intelligence + S.Concubine.intelligenceImplant > 50) {
					r.push(`${S.Concubine.slaveName}当然也在场，而${he}立刻`);
					if (canSee(S.Concubine)) {
						r.push(`sees`);
					} else {
						r.push(`realizes`);
					}
					r.push(`您和您的客人都希望${his}继续留下来参与三人行。`);
				} else if (S.Concubine.intelligence + S.Concubine.intelligenceImplant < -50) {
					r.push(`${S.Concubine.slaveName}当然在那里，心不在焉地做着${he}在你不在时所做的那些事，毫不意外地没能`);
					if (canSee(S.Concubine)) {
						r.push(`see`);
					} else {
						r.push(`realize`);
					}
					r.push(`可能并不需要${his}在场。`);
				} else if (S.Concubine.fetish === Fetish.MINDBROKEN) {
					r.push(`${S.Concubine.slaveName}当然在场，对你或你客人的存在完全无动于衷。`);
				}
			}
			r.push(`你的客人如今到了私下场合，收敛了热切的赞美，但他对你领地的瞪大眼睛的欣赏已足够算作恭维。一进你的套房，你就脱掉他的衣服，露出`);
			switch (FS) {
				case "FSSubjugationist":
				case "FSSupremacist":
					r.push(`他新鲜、纯洁的身体，并轻轻将他推回你的床上。你一边取下晚礼服，一边逗弄他，爬到他身上，将自己刺入他渴望的阴茎，完全接受他的长度，然后开始骑在他身上。即使是像你这样一位女性穹顶建筑的所有者，也喜欢一次痛快的性交，因为定期屈服于性奴的猛烈撞击会是丑闻。不过，如果人们知道是他把你弄了，你也不会受到太多的谴责，而他正热情地向你的阴道里冲刺。你调整到一个稍微舒服一点的位置`);
					if (V.PC.belly >= 5000) {
						r.push(`（一种迫使他承受你沉重腰腹重量的）`);
					}
					r.push(`并骑在他身上直到他达到高潮。你紧随其后，感受到他射出的热精在你子宫深处，紧紧地包裹着他的阴茎。幸运的是，他还没耗尽精力，又开始了一轮，迅速将你的高潮带到第二次，并从你口中引出一个可爱的呻吟。`);
					break;
				case "FSGenderRadicalist":
					r.push(`他拥有挺拔的假乳房和坚硬的阴茎，你轻轻地将他推回床上。你一边逗弄他，一边脱下晚礼服，爬到他身上，将自己插入他渴望的阴茎，完全接受其长度，然后开始骑着他。即使像你这样一位女性弧形都市的所有者，也欣赏一次痛快的性交，因为定期被性奴役的性交所支配会是一件丑闻。不过，如果人们知道是他把你弄了，你也不会受到太多的谴责，而他则急切地将阴茎插入你的阴道。你稍微调整了一下姿势，使其更加舒适一些`);
					if (V.PC.belly >= 5000) {
						r.push(`（一种迫使他承受你沉重腰腹重量的）`);
					}
					r.push(`并骑在他身上直到他达到高潮。你紧随其后，感受到他射出的热精在你子宫深处，紧紧地包裹着他的阴茎。幸运的是，他还没耗尽精力，又开始了一轮，迅速将你的高潮带到第二次，并从你口中引出一个可爱的呻吟。`);
					break;
				case "FSGenderFundamentalist":
					r.push(`一个身材健美的男子，勃起挺拔。就在你准备把他推到床上之前，他灵巧地帮你脱下晚礼服，把你抱起，背朝下放在床边。他强有力地刺入你的阴道，开始有力地冲刺。即使是像你这样一位女性弧形都市的拥有者，也喜欢一次痛快的性交，因为定期被性奴隶殴打是一种丑闻。不过，如果人们知道是他把你弄了，对你来说也不会有什么责难，而且他正热情地与你发生关系。你因被支配而感到不适，他则回应道`);
					if (V.PC.belly >= 5000) {
						r.push(`开始按摩你圆润的腹部，`);
					} else {
						r.push(`groping your`);
						if (V.PC.boobs >= 1000) {
							r.push(`huge breasts,`);
						} else if (V.PC.boobs >= 650) {
							r.push(`ample breasts,`);
						} else if (V.PC.boobs >= 300) {
							r.push(`cute breasts,`);
						} else {
							r.push(`butt,`);
						}
					}
					r.push(`分散你的注意力，让你被愉悦淹没。他用力而坚定地向前一挺，将精液深深刻入你的阴道。你紧随其后，感受到他精液在你体内深处的热度，你紧紧地包裹住他的阴茎。幸运的是，他还没有射完，又开始了一轮，迅速将你的高潮推向第二次高潮，从你口中发出一声可爱的呻吟。在你欲望的迷雾中，你不禁觉得你的饮料味道有点奇怪。`);
					V.PC.forcedFertDrugs += 2;
					break;
				case "FSRepopulationFocus":
					V.PC.forcedFertDrugs += 10;
					r.push(`一个年轻火热的身体，带着急切的勃起。就在你还没来得及把他推到床上时，他便把你晚礼服脱下，转身把你背朝下放到了床边。他强势地插入你的阴道，开始有力地冲刺。即使像你这样一位女性穹顶建筑的所有者，也欣赏一次强硬的性交，因为定期向性奴屈服会引发丑闻。不过，如果人们知道是他把你弄了，你也不会受到太多的责难，而他正热切地与你交媾着。你因被支配而感到不适，他则`);
					if (V.PC.belly >= 5000) {
						r.push(`开始认真地抚摸你怀孕的肚子，`);
					} else {
						r.push(`抓住你的臀部，插得更深，`);
					}
					r.push(`分散你的注意力，让你被愉悦感淹没。他用力而坚定地顶入你的阴道，射精在你的深处。你紧随其后，感受到他精液的热度在你体内，紧紧地包裹住他的阴茎。幸运的是，他还没射完，又开始了一轮，迅速将你的高潮带到第二次，并从你口中引出一声可爱的呻吟。`);
					if (V.PC.belly < 100) {
						r.push(`他对你的身体不满意，引导你摆出一个更利于受孕的姿势`);
					} else {
						r.push(`他对你的孕肚欲火中烧，引导你摆出一个对孕妇更舒适的姿势`);
					}
					r.push(`并继续与你进行性交。等他结束时，你整晚都会漏精。`);
					if (V.PC.forcedFertDrugs > 10) {
						r.push(`他似乎确信你会因他的努力而怀上巨大的肚子；他可能只是在幻想，但你的饮料确实尝起来有点怪，而且你的下腹部有一种令人愉悦的酥麻感。`);
					}
					break;
				case "FSRestart":
					r.push(`他辉煌、完美的身体，并轻轻将他推回你的床上。你一边取下晚礼服，一边逗弄他，爬到他身上，将自己刺入他渴望的阴茎，完全接受他的长度，然后开始骑在他身上。即使是像你这样一位女性穹顶建筑的所有者，也喜欢一次痛快的性交，因为定期屈服于性奴的猛烈撞击会是丑闻。不过，如果人们知道是他把你弄了，你也不会受到太多的谴责，而他正热情地向你的阴道里冲刺。你调整到一个稍微舒服一点的位置`);
					if (V.PC.belly >= 5000) {
						r.push(`（一种迫使他承受你沉重腰腹重量的）`);
					}
					r.push(`并骑在他身上直到他达到高潮。你紧随其后，感受到他射出的热精在你子宫深处，紧紧地包裹着他的阴茎。幸运的是，他还没耗尽精力，又开始了一轮，迅速将你的高潮带到第二次，并从你口中引出一个可爱的呻吟。`);
					break;
				case "FSPaternalist":
					r.push(`一个年轻漂亮的身躯，拥有一个自由市民所有的小魅力和缺陷，然后轻轻将他推回你的床上。你一边取下晚礼服，一边戏弄他，爬到他身上，将自己插入他渴望的阴茎中，完全接受其长度，然后开始骑乘他。即使是像你这样一位女性穹顶建筑的所有者，也喜欢一次痛快的性交，因为定期向性奴隶屈服会是丑闻。如果人们知道是他把你弄了，你也不会受到太多的责备，而他则急切地将阴茎插入你的阴道。你调整到一个稍微更舒服的位置`);
					if (V.PC.belly >= 5000) {
						r.push(`（一种迫使他承受你沉重腰腹重量的）`);
					}
					r.push(`并骑在他身上直到他达到高潮。你紧随其后，感受到他射出的热精在你子宫深处，紧紧地包裹着他的阴茎。幸运的是，他还没耗尽精力，又开始了一轮，迅速将你的高潮带到第二次，并从你口中引出一个可爱的呻吟。`);
					break;
				case "FSDegradationist":
					r.push(`一个肌肉紧绷的身体，布满了主导性的纹身和尖锐的穿刺，然后轻轻将他推回你的床上。你一边取下晚礼服，一边逗弄他，爬到他身上，将自己骑在他渴望的阳茎上，完全接受它的长度，然后开始骑乘他。即使是像你这样一位女性穹顶城市的所有者，也喜欢一次猛烈的性交，尤其是涉及穿刺摩擦在正确位置的性交，因为定期向性奴屈服会是丑闻。如果人们知道是他把你弄了，对你来说也不会有多少责难，而他则急切地向你的阴道内挺进。你稍微调整到一个更舒服的位置`);
					if (V.PC.belly >= 5000) {
						r.push(`（一种迫使他承受你沉重腰腹重量的）`);
					}
					r.push(`并骑在他身上直到他达到高潮。你紧随其后，感受到他射出的热精在你子宫深处，紧紧地包裹着他的阴茎。幸运的是，他还没耗尽精力，又开始了一轮，迅速将你的高潮带到第二次，并从你口中引出一个可爱的呻吟。`);
					break;
				case "FSBodyPurist":
					r.push(`一个干净、年轻的躯体，没有任何手术痕迹，你轻轻将他推回床上。你一边逗弄他，一边脱下晚礼服，爬到他身上，将自己插入他渴望的阴茎中，完全接受它的长度，然后开始骑着他。即使是像你这样一位女性弧形都市的拥有者，也喜欢一次痛快的性交，因为定期被性奴隶殴打是一种丑闻。不过，如果人们知道是他把你弄了，对你来说也不会有什么责难，而且他正热情地插入你的阴道。你因被支配而感到不适，他则回应道`);
					if (V.PC.belly >= 5000) {
						r.push(`（一种迫使他承受你沉重腰腹重量的）`);
					}
					r.push(`并骑在他身上直到他达到高潮。你紧随其后，感受到他射出的热精在你子宫深处，紧紧地包裹着他的阴茎。幸运的是，他还没耗尽精力，又开始了一轮，迅速将你的高潮带到第二次，并从你口中引出一个可爱的呻吟。`);
					break;
				case "FSTransformationFetishist":
					r.push(`一个巨大的假臀部，与他勃起的阴茎相配，然后轻轻地将他推回床上。你一边脱下晚礼服，一边逗弄他，爬到他身上，将自己插入他渴望的阴茎中，尽可能多地接受他的插入，然后开始骑在他身上。即使是像你这样一位女性摩天大楼的拥有者，也喜欢一次痛快的性交，因为定期向性奴屈服会是丑闻。不过，如果人们知道是他把你弄了，你也不会受到什么责难，而且他正热切地将阴茎插入你的阴道。你稍微调整了一下姿势，让自己更舒服一些。`);
					if (V.PC.belly >= 5000) {
						r.push(`（一种迫使他承受你沉重腰腹重量的）`);
					}
					r.push(`并骑在他身上直到他达到高潮。你紧随其后，感受到他射出的热精在你子宫深处，紧紧地包裹着他的阴茎。幸运的是，他还没耗尽精力，又开始了一轮，迅速将你的高潮带到第二次，并从你口中引出一个可爱的呻吟。`);
					break;
				case "FSYouthPreferentialist":
					if (V.minimumSlaveAge < 13) {
						r.push(`觉得他很可爱，但可能无法满足，于是温柔地将他带到你的床上。你一边逗弄他，一边脱下晚礼服，爬到他身边，将他拉到自己身上，引导他小小的阴茎进入你体内。本能很快占据上风，他开始插入并紧紧地抱住你`);
						if (V.PC.belly >= 5000) {
							r.push(`pregnant belly.`);
						} else {
							r.push(`larger body.`);
						}
						r.push(`即使像你这样一位女性弧形都市的所有者，也欣赏一次痛快的性交，因为定期被性奴役的性交所支配会是一件丑闻。不过，如果人们知道是他把你弄了，你也不会受到太多的谴责，而他则急切地将阴茎插入你的阴道。你紧紧地抱住他，努力地与他对抗，试图弥补他体型上的优势，直到他将一小股精液注入你的体内。随后你也不久便达到了高潮，感受到他的精液在你的阴道深处灼热地收缩着。精疲力尽的他昏了过去`);
						if (V.PC.belly >= 5000) {
							r.push(`against your middle;`);
						} else if (V.PC.boobs >= 1000) {
							r.push(`in your huge bust;`);
						} else if (V.PC.boobs >= 650) {
							r.push(`in your ample bust;`);
						} else if (V.PC.boobs >= 300) {
							r.push(`在你可爱的乳房上；`);
						} else {
							r.push(`atop you;`);
						}
						r.push(`他一直躺在那里，直到你玩够了他，把他移到你身边。你回到你急需的裆部继续，而他则依偎在你身边。`);
					} else if (V.minimumSlaveAge < 18) {
						r.push(`那他的全身看起来焕然一新，未经触碰，非常年轻，你轻轻将他推回床上。你一边取下晚礼服，一边戏弄他，爬到他身上，然后骑在他渴望的阳茎上开始骑乘。即使是像你这样一位女性弧形都市的拥有者，也喜欢一次猛烈的性交，因为定期向性奴屈服会引发丑闻。不过，如果人们知道是他让你这样，对你来说也不会有什么责难，而且他正热情地向你的阴道里顶入。你稍微调整了一下姿势，让自己更舒服一些`);
						if (V.PC.belly >= 5000) {
							r.push(`（一种迫使他承受你沉重腰腹重量的）`);
						}
						r.push(`并骑在他身上直到他达到高潮。你紧随其后，感受到他射出的热精在你子宫深处，紧紧地包裹着他的阴茎。幸运的是，他还没耗尽精力，又开始了一轮，迅速将你的高潮带到第二次，并从你口中引出一个可爱的呻吟。`);
					} else {
						r.push(`那他的全身看起来干净、未受伤害，而且相当年轻，他轻轻把你推回床上。你一边取下晚礼服，一边戏弄他，爬到他身上，然后骑在他渴望的阳具上开始抽动。即使是像你这样一位女性穹顶城主，也喜欢一次猛烈的性交，因为定期屈服于性奴的猛烈撞击会引发丑闻。不过，如果人们知道是他把你弄了，对你也不会有什么责难，而且他正热情地往你的阴道里顶。你稍微调整了一下姿势，让自己更舒服一些`);
						if (V.PC.belly >= 5000) {
							r.push(`（一种迫使他承受你沉重腰腹重量的）`);
						}
						r.push(`并骑在他身上直到他达到高潮。你紧随其后，感受到他射出的热精在你子宫深处，紧紧地包裹着他的阴茎。幸运的是，他还没耗尽精力，又开始了一轮，迅速将你的高潮带到第二次，并从你口中引出一个可爱的呻吟。`);
					}
					break;
				case "FSMaturityPreferentialist":
					r.push(`一个成熟的身体，拥有多年经验的勃起。在你能够把他推到床上之前，他灵巧地帮你脱下晚礼服，把你抱起来，背朝下放在床边。他强势地插入你的阴道，开始用力冲刺，准确地击中所有正确的位置。即使是像你这样一位女性穹顶城市的所有者，也会欣赏一次猛烈的性交，因为定期向性奴屈服会是丑闻。如果人们知道是他把你弄了，对你来说也不会有什么责难，而且他正热切地跟你做爱。你因被支配而感到不适，他对此的反应是`);
					if (V.PC.belly >= 5000) {
						r.push(`开始按摩你圆润的腹部，`);
					} else {
						r.push(`groping your`);
						if (V.PC.boobs >= 1000) {
							r.push(`huge breasts,`);
						} else if (V.PC.boobs >= 650) {
							r.push(`ample breasts,`);
						} else if (V.PC.boobs >= 300) {
							r.push(`cute breasts,`);
						} else {
							r.push(`butt,`);
						}
					}
					r.push(`安抚你并让你屈服于愉悦之中。他用力而坚定地一挺，将精液深深刻入你的阴道。你紧随其后，感受到他精液的热度在你体内，紧紧地包裹着他的阴茎。幸运的是，尽管他年纪较大，但他并未耗尽精力，又重新开始，迅速将你的高潮推向第二次高潮，从你口中发出一个可爱的呻吟。`);
					break;
				case "FSSlimnessEnthusiast":
					r.push(`他拥有修长的肌肉、光滑的腰部、匀称的臀部和可爱的小屁股，他轻轻地将你推回床上。你一边逗弄他，一边脱下晚礼服，爬到他身上，将自己插入他渴望的阴茎，然后开始骑着他。即使像你这样一位女性弧形都市的所有者，也欣赏一次痛快的性交，因为定期被性奴役的性交所支配会是一件丑闻。不过，如果人们知道是他把你弄了，你也不会受到太多的谴责，而他则急切地将阴茎插入你的阴道。你稍微调整了一下姿势，使其更加舒适一些`);
					if (V.PC.belly >= 5000) {
						r.push(`（一种迫使他承受你沉重腰腹重量的）`);
					}
					r.push(`并骑在他身上直到他达到高潮。你紧随其后，感受到他射出的热精在你子宫深处，紧紧地包裹着他的阴茎。幸运的是，他还没耗尽精力，又开始了一轮，迅速将你的高潮带到第二次，并从你口中引出一个可爱的呻吟。`);
					break;
				case "FSAssetExpansionist":
					r.push(`一个非人类般巨大的臀部，用来平衡那些巨大的睾丸和一个半硬的阴茎，无法完全勃起。你必须努力才能把他弄到你的床上。你一边取下晚礼服，一边逗弄他，爬到他身上`);
					if (V.PC.newVag === 1) {
						r.push(`尽可能深地让自己刺入他那巨大的肉棒，因它的粗壮填满你而喜悦颤抖。`);
					} else if (V.PC.vagina > 3) {
						r.push(`尽可能深地将他那怪物般的巨根纳入体内，因它粗壮的尺寸将自己填满而欢愉颤抖——近来没有什么能带给你这样的充实感。`);
					} else if (V.PC.vagina > 2) {
						r.push(`尽可能深地让自己刺入他那巨大的肉棒，因被填满而喜悦颤抖。`);
					} else if (V.PC.vagina > 1) {
						r.push(`勉强将他的阴茎头插入你的阴道中。`);
					} else {
						r.push(`发现他太大，插不进去。你只好退而求其次，只含住尖端。`);
					}
					r.push(`即使像你自己这样一位女性弧学所有者，也欣赏一次痛快的性交，因为如果被性奴的猛烈撞击所征服，那将是一场丑闻。不过，如果人们知道是他征服了你，你也不会受到太多的指责，而他现在正兴奋地抚摸着他的阴茎，它正在填满你的阴道。当你感受到他的高潮逐渐逼近时，他轻拍了你一下，并警告你，你无法承受他的高潮。`);
					if (V.PC.preg > 20) {
						r.push(`为了你尚未出生的孩子着想，你滑下他的阴茎，来到他的脸部，将你湿润的阴户覆盖在他的嘴上。在他吸吮你时，你从身后伸手，挑逗他抽动的阴茎。当你达到高潮时，你不小心挤压了他的脆弱睾丸，引发他自己的巨大高潮。你惊讶地喊叫着，尽可能地紧贴着他，一股股精液倾泻在你们两人身上。你从他身上滚下来，笑着看着仆人们将要清理的混乱场面。`);
					} else if (V.PC.preg > 10) {
						r.push(`为了你逐渐成长的孩子着想，你滑下他的阴茎，来到他的脸部，将你湿润的阴户覆盖在他的嘴上。在他吸吮你时，你从身后伸手，挑逗他抽动的阴茎。当你达到高潮时，你不小心挤压了他的脆弱睾丸，引发他自己的巨大高潮。你惊讶地喊叫着，尽可能地紧贴着他，一股股精液倾泻在你们两人身上。你从他身上滚下来，笑着看着仆人们将要清理的混乱场面。`);
					} else if (V.PC.preg > 0) {
						r.push(`感觉应该听从他的建议，你滑下他的阴茎，来到他的脸前，将湿润的阴道覆盖在他嘴上。在他舔舐你的时候，你绕到背后，挑逗着他抽动的阴茎。当你高潮时，不小心挤压了他的敏感睾丸，引发了他的巨大高潮。他惊讶地喊叫着，尽可能地紧紧抱住你，一股精液倾泻在你们两人身上。你从他身上滚下来，笑着看着仆人们要清理的混乱场面。`);
					} else {
						r.push(`你因自己即将到来的高潮而颤抖，但你无视了他，继续前进，当他在你的子宫里射出几乎无尽的精液时，你达到了高潮。`);
						if (V.PC.skill.cumTap === 0) {
							r.push(`精液的量很快压倒了你，从你身上倒流出来，你跌入你爱人等待的怀抱中。他把你放在他身边，继续向你们两人喷洒精液。`);
							V.PC.skill.cumTap++;
						} else if (V.PC.skill.cumTap < 5) {
							r.push(`你坚持了几秒钟，但他的射精量太大，迫使你从他的阴茎上滑落，落入他等待着的怀抱中。他把你放在他身边，温柔地拍打你被精液充满的腹部，继续向你们两人喷洒精液。`);
							V.PC.skill.cumTap++;
						} else if (V.PC.skill.cumTap < 10) {
							r.push(`你成功地取走了一部分他的精液，直到它开始从你体内倒流出来。他一边完成释放，一边按摩着你充满精液的腹部。"大多数女孩根本无法处理这么多，我对你很佩服。"`);
							V.PC.skill.cumTap++;
						} else if (V.PC.skill.cumTap < 15) {
							r.push(`你设法接住了他几乎一半的精液，但随后开始从你体内倒流。他轻柔地托着你被精液填满的腹部，继续将精液洒在你的背上。"很少有女孩能处理这么多的精液，我对你印象深刻。"他扶你下来，确保为你那巨大、看起来已足月的腹部提供额外支撑。`);
							V.PC.skill.cumTap++;
						} else if (V.PC.skill.cumTap < 20) {
							r.push(`你成功地接收了他几乎三分之二的精液，直到开始从你体内倒流。你发誓他随着双手放在你逐渐膨胀的腹部上，享受这种增长，直到你看起来像一个即将分娩的女人。"天啊，女孩，你看起来好像要爆炸了，我真佩服你。" 他扶你下来，确保为你那巨大而紧绷的腹部提供额外的支撑。他性感地按摩着它，尽可能多地从你饥渴的子宫中榨取精液。但最终，他只能让你回到怀孕最后三个月的大小。你可能不会回到派对了。`);
							V.PC.skill.cumTap++;
						} else if (V.PC.skill.cumTap < 25) {
							r.push(`你设法接收了他几乎四分之三的精液，直到它开始从你体内倒流出来。你发誓，当他将手放在你膨胀的腹部上时，他似乎射得更猛烈了，享受着你的成长，直到你变得紧绷，肚脐眼也鼓了出来。当你再也无法承受更多时，你看起来就像随时会爆开怀有三胞胎的孕妇。"天啊，女孩，你到底有多有弹性？我真是佩服。" 他帮你下来，确保为你的巨大、紧绷的腹部提供额外的支撑。他性感地按摩着它，尽可能多地从你饥饿的子宫中榨取精液。但最终，他只能让你恢复到一个孕妇在怀孕最后三个月时的大小。你可能不会返回派对了。`);
							V.PC.skill.cumTap++;
						} else {
							r.push(`你成功地将他全部的精液都接收下来，一滴都没洒出来。你发誓，当他将手放在你逐渐膨胀的腹部上时，他射得更猛烈了，享受着这种增长，直到你变得紧绷，肚脐眼也凸了出来。当他结束时，你看起来似乎随时都能生出八胞胎。"我简直不敢相信你全接收了；真是不可思议。你没事吧？"他扶你下来，确保为你的巨大、紧绷的腹部提供额外支撑。他性感地按摩着它，尽量从你饥渴的子宫中挤出更多的精液。但最终，他只能让你恢复到一个怀孕晚期女性的大小。你很可能不会回到派对上了。`);
							V.PC.skill.cumTap++;
						}
					}
					break;
				case "FSPastoralist":
					r.push(`柔软、营养充足的身躯，轻轻将他推回床上，他的圆滚滚的肚子随着动作轻轻摇晃，你一边取下晚礼服，一边爬到他身上，将自己套在他渴望的阳茎上，开始骑乘他。即使是像你这样一位女性弧形都市的拥有者，也喜欢一次猛烈的性交，因为定期向性奴屈服会引发丑闻。不过，如果人们知道是他让你这样，对你也不会有太多的责难，而他正热情地向你的阴道里顶入。你稍微调整了一下姿势，让自己更舒服一些`);
					if (V.PC.belly >= 5000) {
						r.push(`（一种迫使他承受你沉重腰腹重量的东西，而且考虑到他的肚子，出乎意料地舒适）`);
					}
					r.push(`并骑在他身上直到他达到高潮。你紧随其后，感受到他射出的热精在你子宫深处，紧紧地包裹着他的阴茎。幸运的是，他还没耗尽精力，又开始了一轮，迅速将你的高潮带到第二次，并从你口中引出一个可爱的呻吟。`);
					break;
				case "FSPhysicalIdealist":
					r.push(`一个雕刻般的阿多尼斯。在你还没能把她推到床上之前，她灵巧地把你从晚礼服中拉出来，把你抱起，强势地刺入你的阴道，一边紧紧地抱着你，开始有力地冲刺。即使像你这样一位女性弧城的主人，也会欣赏一次强硬的性交，因为定期屈服于性奴的猛烈撞击会是丑闻。不过，如果人们知道是他把你弄了，你也不会受到太多的责难，而他正热切地与你交媾着。你`);
					if (V.PC.belly >= 5000) {
						r.push(`不适地扭动，直到他把你转过来，为你的孕肚腾出空间`);
					} else if (V.PC.boobs >= 1000) {
						r.push(`扭动着感到不适，直到他把你转过去，用另一只手稳住你巨大的乳房`);
					} else if (V.PC.boobs >= 650) {
						r.push(`push your`);
						if (V.PC.boobs >= 900) {
							r.push(`ample`);
						}
						r.push(`胸部紧贴着他坚实的胸肌`);
					} else if (V.PC.boobs >= 300) {
						r.push(`将你的可爱胸部贴在他的坚实胸肌上，`);
					} else {
						r.push(`让他把你平坦的胸部拉向他结实的胸肌，`);
					}
					r.push(`在他开始炫耀自己的力量之前，他用力而坚定地插入你的阴道，将精液深射进你的子宫。你紧随其后，感受到他精液的热度在你的深处，紧紧地包裹着他的阴茎。幸运的是，他还没有耗尽精力，再次开始，迅速将你的高潮推向第二次高潮，从你口中发出一个可爱的呻吟。`);
					break;
				case "FSHedonisticDecadence":
					r.push(`柔软而丰腴的身体，轻轻将他推回床上，一边咯咯笑着，看着他圆滚滚的肚子晃动。你一边取下晚礼服，一边爬到他身上，将自己骑在他渴望的阳茎上，开始骑乘他。即使是像你这样一位女性穹顶城市的所有者，也喜欢一次猛烈的性交，因为定期屈服于性奴的猛烈撞击会引发丑闻。不过，如果人们知道是他把你弄了，对你也不会有多少责难，而他正热情地向你的阴道里顶入。你稍微调整了一下姿势，让自己更舒服一些`);
					if (V.PC.belly >= 5000) {
						r.push(`（一种迫使他承受你沉重腰腹重量的东西，而且考虑到他的肚子，出乎意料地舒适）`);
					}
					r.push(`然后骑在他身上直到他达到高潮。你紧随其后，感受到他射出的精液在你阴道深处的热度，你的阴道紧紧地包裹着他的阴茎。他只做了一次就喘不过气来，但为了道歉，他拿出了一堆他藏起来的零食。你们依偎在一起，性感地互相喂食，直到他准备好进行第二轮。`);
					break;
				case "FSChattelReligionist":
					r.push(`一个新鲜且准备好的身体，这里那里都装饰着性感的宗教珠宝，然后轻轻地将他推回床上。你一边脱下晚礼服，一边逗弄他，爬到他身上，将自己插入他渴望的阴茎中，完全接受它的长度，然后开始骑在他身上。即使是像你这样一位女性摩天大楼的拥有者，也喜欢一次痛快的性交，因为定期向性奴屈服会是丑闻。不过，如果人们知道是他把你弄了，你也不会受到什么责难，而且他正热切地将阴茎插入你的阴道。你稍微调整了一下姿势，让自己更舒服一些。`);
					if (V.PC.belly >= 5000) {
						r.push(`（一种迫使他承受你沉重腰腹重量的）`);
					}
					r.push(`并骑在他身上直到他达到高潮。你紧随其后，感受到他射出的热精在你子宫深处，紧紧地包裹着他的阴茎。幸运的是，他还没耗尽精力，又开始了一轮，迅速将你的高潮带到第二次，并从你口中引出一个可爱的呻吟。`);
					break;
				case "FSEgyptianRevivalist":
					r.push(`一副强壮、紧实、古铜色的身体，然后轻轻把他推回床上。你一边挑逗他，一边脱下晚礼服，爬到他身上，将他急切的肉棒纳入体内，完全吞下它的长度，然后开始骑乘他。即使像你这样的女性生态城城主也欣赏一场酣畅淋漓的猛烈性爱，因为定期屈从于性奴的抽打会是一桩丑闻。不过，如果别人知道是他占有了你，你几乎不会受到什么责难，而他正急切地顶入你的小穴。你稍微换了个更舒服的姿势`);
					if (V.PC.belly >= 5000) {
						r.push(`（一种迫使他承受你沉重腰腹重量的）`);
					}
					r.push(`并骑在他身上直到他达到高潮。你紧随其后，感受到他射出的热精在你子宫深处，紧紧地包裹着他的阴茎。幸运的是，他还没耗尽精力，又开始了一轮，迅速将你的高潮带到第二次，并从你口中引出一个可爱的呻吟。`);
					break;
				case "FSIntellectualDependency":
					r.push(`一个年轻的身体渴望着性爱，并轻轻地将你推回床上。你一边取下晚礼服，一边逗弄着他，爬到他身上，将自己套在他渴望的阳茎上，完全接受它的长度，然后开始骑着他。即使是像你这样一位女性穹顶建筑的所有者，也喜欢一次猛烈的性爱，因为定期向性奴屈服会是一件丑闻。不过，如果人们知道是他把你弄了，对你来说也不会有什么责难，而他正急切地向你的阴道里顶入。你稍微调整了一下姿势，让自己更舒服一些`);
					if (V.PC.belly >= 5000) {
						r.push(`（一种迫使他承受你沉重腰腹重量的）`);
					}
					r.push(`并骑在他身上直到他达到高潮。你紧随其后，感受到他射出的热精在你子宫深处，紧紧地包裹着他的阴茎。幸运的是，他还没耗尽精力，又开始了一轮，迅速将你的高潮带到第二次，并从你口中引出一个可爱的呻吟。`);
					break;
				case "FSSlaveProfessionalism":
					r.push(`一个成熟的身体，拥有多年经验的勃起。在你能够把他推到床上之前，他灵巧地帮你脱下晚礼服，把你抱起来，背朝下放在床边。他强势地插入你的阴道，开始用力冲刺，准确地击中所有正确的位置。即使是像你这样一位女性穹顶城市的所有者，也会欣赏一次猛烈的性交，因为定期向性奴屈服会是丑闻。如果人们知道是他把你弄了，对你来说也不会有什么责难，而且他正热切地跟你做爱。你因被支配而感到不适，他对此的反应是`);
					if (V.PC.belly >= 5000) {
						r.push(`把你挪到一个更适合你孕期状况的姿势，`);
					} else {
						r.push(`groping your`);
						if (V.PC.boobs >= 1000) {
							r.push(`huge breasts,`);
						} else if (V.PC.boobs >= 650) {
							r.push(`ample breasts,`);
						} else if (V.PC.boobs >= 300) {
							r.push(`cute breasts,`);
						} else {
							r.push(`butt,`);
						}
					}
					r.push(`安抚你，让你沉浸在愉悦中。他用力而坚定地向前挺进，将精液深深刻入你的阴道。你紧随其后，感受到他精液的热度在你体内，紧紧地包裹着他的阴茎。幸运的是，他还没有耗尽精力，把你移动到一个新的位置，重新开始，很快再次将你带入第二次高潮，引出你可爱的呻吟。他的技巧包罗万象；你整晚都在以新奇而刺激的方式与他做爱。`);
					break;
				case "FSPetiteAdmiration":
					r.push(`觉得他可爱极了，而且下面也一点也不差，便轻轻把他抱到你的床上。你一边脱去晚礼服一边逗弄他，爬到他身旁，把他拉进你怀里。他开始兴奋地挺动，紧紧抱住你的`);
					if (V.PC.belly >= 5000) {
						r.push(`pregnant belly,`);
					} else {
						r.push(`larger body,`);
					}
					r.push(`明显意识到你比他大得多。即使像你这样的女性穹顶建筑所有者也欣赏一次强硬的性交，因为定期向性奴屈服会是丑闻。如果人们知道是他把你弄了，你也不会受到太多责难，而他则热切地向你的阴道内挺进。你稍微调整到一个更舒服的位置`);
					if (V.PC.belly >= 5000) {
						r.push(`（让你那沉重的中段把大部分重量都避开他娇小的身躯）`);
					}
					r.push(`并骑在他身上直到他达到高潮。你紧随其后，感受到他射出的热精在你子宫深处，紧紧地包裹着他的阴茎。幸运的是，他还没耗尽精力，又开始了一轮，迅速将你的高潮带到第二次，并从你口中引出一个可爱的呻吟。`);
					break;
				case "FSStatuesqueGlorification":
					r.push(`一个被夸大的泰坦。在你还没能把她推到床上之前，她灵巧地把你从晚礼服中拉出来，把你抱起，强势地刺入你的阴道，一边紧紧地抱着你，开始有力地冲刺。即使像你这样一位女性弧城的主人，也会欣赏一次强硬的性交，因为定期屈服于性奴的猛烈撞击会是丑闻。不过，如果人们知道是他把你弄了，你也不会受到太多的责难，而他正热切地与你交媾着。`);
					if (V.PC.belly >= 5000) {
						r.push(`你不适地扭动着，直到他把你转过身，给你的孕肚腾出空间。`);
					} else if (V.PC.boobs >= 1000) {
						r.push(`你因不适而扭动，直到他把你转过去，用另一只手稳住你巨大的乳房。`);
					} else if (V.PC.boobs >= 300) {
						r.push(`You push your`);
						if (V.PC.boobs >= 900) {
							r.push(`ample`);
						} else if (V.PC.boobs < 650) {
							r.push(`cute`);
						}
						r.push(`胸部紧贴着他健美的腹肌，`);
					} else {
						r.push(`你将自己平坦的胸脯贴在他结实的腹肌上，`);
					}
					r.push(`在真正利用你体型差异之前。他用坚硬而有力的一击，将精液射入你的阴道深处。你紧随其后，感受到他精液的热度在你体内，你紧紧地包裹住他的阴茎。幸运的是，他还没有耗尽精力，又开始了一轮，迅速将你的高潮推向第二次高潮，并从你口中引出一个可爱的呻吟。`);
					break;
				default:
					r.push(`一个年轻火热的身体，并轻轻将他推回你的床上。你一边取下晚礼服，一边逗弄他，爬到他身上，将自己刺入他渴望的阴茎，完全接受他的长度，然后开始骑在他身上。即使是像你这样一位女性穹顶建筑的所有者，也喜欢一次痛快的性交，因为定期屈服于性奴的猛烈撞击会是丑闻。不过，如果人们知道是他把你弄了，你也不会受到太多的谴责，而他正热情地向你的阴道里冲刺。你调整到一个稍微舒服一点的位置`);
					if (V.PC.belly >= 5000) {
						r.push(`（一种迫使他承受你沉重腰腹重量的）`);
					}
					r.push(`并骑在他身上直到他达到高潮。你紧随其后，感受到他射出的热精在你子宫深处，紧紧地包裹着他的阴茎。幸运的是，他还没耗尽精力，又开始了一轮，迅速将你的高潮带到第二次，并从你口中引出一个可爱的呻吟。`);
			}
			if (FS === "FSAssetExpansionist") {
				if (S.Concubine && canMove(S.Concubine) && S.Concubine.fetish !== Fetish.MINDBROKEN) {
					r.push(`${S.Concubine.slaveName}急切地加入你们两人，帮忙清理大量的精液。`);
				}
			} else if (FS !== "FSYouthPreferentialist") {
				if (S.Concubine && canMove(S.Concubine) && S.Concubine.fetish !== Fetish.MINDBROKEN) {
					const {he} = getPronouns(S.Concubine);
					r.push(`这`);
					if (canSee(S.Concubine)) {
						r.push(`你摇摆的乳房的视野`);
					} else if (canHear(S.Concubine)) {
						r.push(`sound of lusty sex`);
					} else {
						r.push(`你的床上下弹动传来的震动`);
					}
					r.push(`对${S.Concubine.slaveName}来说太过难以抗拒，于是${he}爬过来，在你的爱人结束时亲吻并抚摩你。`);
				}
			}
			r.push(`有时社会会忽视你是个女人、有着某些需求，但今晚的情人完全知道该如何对待你。当你的客人`);
			if (FS !== "FSYouthPreferentialist") {
				r.push(`is finally spent,`);
			} else {
				r.push(`从靠着你身体的状态中醒来，`);
			}
			r.push(`他淋浴、穿衣，然后谨慎地离开，并郑重地向你道谢。在自由城市中，这正是 <span class="green"> 建立持久声誉</span> 的那类事情。`);
			repX(5000, "event");
			if (canGetPregnant(V.PC)) {
				switch (FS) {
					case "FSAssetExpansionist":
					case "FSRepopulationFocus":
					case "FSSlaveProfessionalism":
						r.push(knockMeUp(V.PC, 100, 0, -2));
						break;
					case "FSRestart":
					case "FSGenderFundamentalist":
					case "FSMaturityPreferentialist":
					case "FSPaternalist":
					case "FSPhysicalIdealist":
					case "FSStatuesqueGlorification":
						r.push(knockMeUp(V.PC, 60, 0, -2));
						break;
					default:
						r.push(knockMeUp(V.PC, 40, 0, -2));
				}
			}
			if (FS !== "none") {
				const desc = "一条得体的事后清晨留言，附有号码，来自一位英俊的 " + FutureSocieties.displayAdj(FS) + " citizen";
				addTrinket(desc);
			} else {
				addTrinket("一条来自一位英俊市民的得体事后留言，还附有电话号码");
			}

			App.Events.addParagraph(frag, r);
			return frag;
		}
		function exhibitionism() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你转身直视他，你眼中流露出的某种神情让他既感到不安又充满期待。你同意他的调侃，称赞他如此有远见，然后转向更直接地称赞他的风格，接着是他的身体。你说话的语气穿透了整个房间，当你亲吻你愿意征服的他时，房间里没有一个人不注意。他们都明白信息：这次聚会正在变成别的东西。那些不愿意在公共场合发生性关系的人退后了，而那些没有带性伴侣来的人则紧急发送信息，要求从他们的公寓里带来合适的奴隶。你和他亲吻了一会儿，让每个人安排好，然后脱掉他的衣服，确保他的`);
			if (!["none", "FSNull"].includes(FS)) {
				V.arcologies[0][FS] += 5;
			}
			switch (FS) {
				case "FSSubjugationist":
				case "FSSupremacist":
					r.push(`superior body`);
					break;
				case "FSGenderRadicalist":
					r.push(`tits and stiff dick`);
					break;
				case "FSGenderFundamentalist":
					r.push(`dominant masculinity`);
					break;
				case "FSRepopulationFocus":
					r.push(`想要生个女儿的冲动`);
					break;
				case "FSRestart":
					r.push(`perfect body`);
					break;
				case "FSPaternalist":
					r.push(`appealing body`);
					break;
				case "FSDegradationist":
					r.push(`dominant form`);
					break;
				case "FSBodyPurist":
					r.push(`natural body`);
					break;
				case "FSTransformationFetishist":
					r.push(`extended dick`);
					break;
				case "FSYouthPreferentialist":
					if (V.minimumSlaveAge < 13) {
						r.push(`boyish`);
					} else if (V.minimumSlaveAge < 18) {
						r.push(`teenage`);
					} else {
						r.push(`young`);
					}
					r.push(`body`);
					break;
				case "FSMaturityPreferentialist":
					r.push(`mature body`);
					break;
				case "FSSlimnessEnthusiast":
					r.push(`slender body`);
					break;
				case "FSAssetExpansionist":
					r.push(`huge genitals`);
					break;
				case "FSPastoralist":
					r.push(`被奶水养得胖乎乎的身体`);
					break;
				case "FSPhysicalIdealist":
					r.push(`ripped body`);
					break;
				case "FSHedonisticDecadence":
					r.push(`plump body`);
					break;
				case "FSChattelReligionist":
					r.push(`divine sexuality`);
					break;
				case "FSRomanRevivalist":
					r.push(`muscular form`);
					break;
				case "FSNeoImperialist":
					r.push(`chiseled muscles`);
					break;
				case "FSAztecRevivalist":
					r.push(`well-built form`);
					break;
				case "FSEgyptianRevivalist":
					r.push(`beautiful tanned body`);
					break;
				case "FSArabianRevivalist":
				case "FSChineseRevivalist":
				case "FSAntebellumRevivalist":
					r.push(`exquisite mustache`);
					break;
				case "FSEdoRevivalist":
					r.push(`graceful form`);
					break;
				case "FSIntellectualDependency":
					r.push(`extreme horniness`);
					break;
				case "FSSlaveProfessionalism":
					r.push(`experienced body`);
					break;
				case "FSPetiteAdmiration":
					r.push(`tiny form`);
					break;
				case "FSStatuesqueGlorification":
					r.push(`towering form`);
					break;
				default:
					r.push(`hot young body`);
			}
			r.push(`对所有人来说都显而易见。信息很明确，当你当着生态建筑显要市民的面带他前往那里时，你的贵宾成了全场焦点。自然，这件事传开了，明确表明为了 <span class="green">进一步接受 ${FS !== "none" ? FutureSocieties.displayAdj(FS) : "societal"} 原则，你没有什么不会做。</span>`);
			if (canGetPregnant(V.PC)) {
				r.push(knockMeUp(V.PC, 40, 0, -2));
			}

			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
