// cSpell:ignore Shahryar

App.Events.RECitizenHookup = class RECitizenHookup extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.policies.regularParties === 1,
		];
	}

	execute(node) {
		let r = [];
		let repopHookupPregnant;

		const FSArray = FutureSocieties.activeFSes(V.arcologies[0]);
		const FS = (FSArray.length > 0) ? FSArray.random() : "none";

		r.push(`夜晚，生态建筑中最豪华的居住区域不断上演着各种精选的娱乐活动，每一场都伴随着奢华与欲望的交织。谁该受邀参加哪场派对，永远是一场激烈的社交角力，而你则高高在上，置身事外，俯视着那些为了获得你的青睐而争先恐后、低声下气的市民。几乎所有的活动都会向你发出邀请，因为住在这里的每一个人都清楚，能得到生态建筑所有者的关注和认可，意味着什么。当然，你的派对邀请函是整个生态建筑中最炙手可热的社交筹码之一，而 ${V.assistant.name} 的首要职责之一，就是帮你妥善管理这些邀请，以免你浪费一分一秒的宝贵时间。其实，你根本不必亲自出席自己的派对，因为几乎每个人都会争先恐后地出现在顶层豪宅的娱乐区，哪怕你根本不在场，他们也愿意跪在你的影子下，只为了被你看到一眼。`);
		r.push(`${V.PC.title === 1 ? 'proprietor' : 'proprietress'}确实在场。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`但今晚，你现身了。你的市民正在畅饮你的`);
		if (FutureSocieties.isActive('FSPastoralist')) {
			r.push(`milk`);
		} else if (FutureSocieties.isActive('FSRestart')) {
			r.push(`最好的酒精`);
		} else {
			r.push(`alcohol`);
		}
		r.push(`吃着你的食物，当然他们通过租金为此付了钱。他们正在跳一场复杂的社会支配之舞，一切都以你为中心辐射开来，复杂的潜规则——集体认可——决定着哪些公民会轮番从你身边经过说上一句话，以及停留多久。在潮起潮落的低谷时刻，`);
		switch (FS) {
			case "FSSubjugationist":
			case "FSSupremacist":
				r.push(`一位漂亮、血统纯正的年轻女子`);
				break;
			case "FSGenderRadicalist":
				r.push(`一位美丽的年轻扶她`);
				break;
			case "FSGenderFundamentalist":
				r.push(`一位漂亮的年轻女士`);
				break;
			case "FSRepopulationFocus":
				if (V.arcologies[0].FSRepopulationFocusLaw === 1 && (random(1, 10) > 3)) {
					repopHookupPregnant = 1;
					r.push(`一位大腹便便的年轻女士`);
				} else {
					repopHookupPregnant = 0;
					r.push(`一位漂亮、生育力强的年轻女子，胯骨宽大，宜于生育`);
				}
				break;
			case "FSRestart":
				r.push(`一位美得惊人的女子`);
				break;
			case "FSPaternalist":
				r.push(`一位漂亮开朗的年轻女子`);
				break;
			case "FSDegradationist":
				r.push(`一个自信的女孩`);
				break;
			case "FSBodyPurist":
				r.push(`一个外表干净的年轻女子`);
				break;
			case "FSTransformationFetishist":
				r.push(`一个胸部经过精心隆整的女孩`);
				break;
			case "FSYouthPreferentialist":
				if (V.minimumSlaveAge < 13) {
					r.push(`一个可爱的小萝莉`);
				} else if (V.minimumSlaveAge < 18) {
					r.push(`一个漂亮的少女`);
				} else {
					r.push(`一个面容姣好的女孩`);
				}
				break;
			case "FSMaturityPreferentialist":
				r.push(`一位迷人的成熟女性`);
				break;
			case "FSSlimnessEnthusiast":
				r.push(`一个苗条的年轻人`);
				break;
			case "FSAssetExpansionist":
				r.push(`身材曲线优美的年轻女子`);
				break;
			case "FSPastoralist":
				r.push(`一个性感的小女人`);
				break;
			case "FSPhysicalIdealist":
				r.push(`一个性感的小亚马逊`);
				break;
			case "FSHedonisticDecadence":
				r.push(`一个丰满的小可爱`);
				break;
			case "FSChattelReligionist":
				r.push(`一位漂亮、看起来虔诚的年轻女子`);
				break;
			case "FSRomanRevivalist":
				r.push(`一位端庄的年轻罗马女士`);
				break;
			case "FSNeoImperialist":
				r.push(`一位美丽的年轻帝国骑士，金发飘逸，脸上有伤疤`);
				break;
			case "FSAztecRevivalist":
				r.push(`天生的阿兹特克美人`);
				break;
			case "FSEgyptianRevivalist":
				r.push(`一位漂亮、肤色晒得健康的女士`);
				break;
			case "FSEdoRevivalist":
				r.push(`一个地道的江户女子`);
				break;
			case "FSArabianRevivalist":
				r.push(`一位美丽的阿拉伯公主`);
				break;
			case "FSChineseRevivalist":
				r.push(`一位美丽的中国女士`);
				break;
			case "FSIntellectualDependency":
				r.push(`一个可爱的派对女孩`);
				break;
			case "FSSlaveProfessionalism":
				r.push(`一位优雅的女士`);
				break;
			case "FSPetiteAdmiration":
				r.push(`一位讨人喜欢的矮个年轻女士`);
				break;
			case "FSStatuesqueGlorification":
				r.push(`一个高大的人物`);
				break;
			default:
				r.push(`一位漂亮的年轻女子`);
		}
		r.push(`悄悄贴上你的身体，几乎要将鼻尖抵在你的颈侧。她开始自我介绍，但你与拱顶都市相连的好处之一，就是你永远清楚每个人的身份。你轻声说出她的名字，语气中带着一种令人无法抗拒的熟悉与掌控感，那种令人窒息的自信让她的呼吸都为之停滞。人们始终学不会不为此感到震惊与敬畏。她滔滔不绝地谈论你最近的一些`);
		if (FS !== "none") {
			r.push(FutureSocieties.displayAdj(FS));
		}
		r.push(`她的举动表明，她对你的计划有着非同寻常的理解。尽管她对此真心感兴趣，但显然她心里还装着别的事。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`如果你想要她，她随时任你取用；如果她的赞美和亲近还不足以表明这一点，她还能设法`);
		switch (FS) {
			case "FSSubjugationist":
			case "FSSupremacist":
				r.push(`让你能一览无余地直望她种族优越的乳沟，正紧绷在时尚连衣裙的上沿。`);
				break;
			case "FSGenderRadicalist":
				r.push(`同时让你能一览无余地直视她的乳沟，并让透明连衣裙的布料紧贴她的双腿，勾勒出她的阴茎。`);
				break;
			case "FSGenderFundamentalist":
				r.push(`尽管让她的调情发挥到符合礼数的极限，还娇媚地朝你眨着眼睛。`);
				break;
			case "FSRepopulationFocus":
				if (repopHookupPregnant === 1) {
					r.push(`她恰到好处地向后仰了仰身，让她那怀了三胞胎、已到足月的滚圆腹部把过分紧身的连衣裙前襟撑裂开来。`);
				} else {
					r.push(`将她的臀部贴上来抵住你的，然后凑近低语`);
					if (V.arcologies[0].FSRepopulationFocusLaw === 1) {
						r.push(`"我的子宫已准备好履行职责。"`);
					} else {
						r.push(`"我现在正适合繁殖。"`);
					}
				}
				break;
			case "FSRestart":
				r.push(`让你能一览无余地直望她完美的乳沟，正紧绷在名牌连衣裙的上沿。`);
				break;
			case "FSPaternalist":
				r.push(`她将乳房擦过你的手臂，假定你父权社会的平等性质，稍微激进地调情。`);
				break;
			case "FSDegradationist":
				r.push(`将一侧肩膀抬高到足够高的位置，使该侧乳房的乳头刚好从紧身皮衣中露出，显露出一个带刺的穿刺装饰。`);
				break;
			case "FSBodyPurist":
				r.push(`她弓起背部，如此温暖地贴近你，以至于她自然的乳房几乎从她紧身的小裙子中溢出，甚至露出了乳晕的上边缘。`);
				break;
			case "FSTransformationFetishist":
				r.push(`将她的巨大假胸完全从紧身小晚礼服中挤出来，甚至不用用手。`);
				break;
			case "FSYouthPreferentialist":
				r.push(`完美地平衡她年轻天真的魅力与你同公民之间应有的礼节。`);
				break;
			case "FSMaturityPreferentialist":
				r.push(`完美地平衡她成熟妇人的性感魅力与你同公民之间应有的礼节。`);
				break;
			case "FSSlimnessEnthusiast":
				r.push(`左右扭动身体，以妩媚的方式向你调情，极好地展示出紧身裙下妩媚的身姿。`);
				break;
			case "FSAssetExpansionist":
				r.push(`她弓起背部，如此温暖地贴近你，以至于她巨大的乳房从紧身小裙子中溢出，清晰地展现出来，献上自己，赤裸而荣耀。`);
				break;
			case "FSPastoralist":
				r.push(`让你知道她几乎完全是靠奶水喂养的，同时让你大饱眼福地看到她紧绷的乳沟。`);
				break;
			case "FSPhysicalIdealist":
				r.push(`相当不错地展现着身材，又不显得刻意，紧身连衣裙的薄纱腰腹处隐约勾勒出她的腹肌线条。`);
				break;
			case "FSHedonisticDecadence":
				r.push(`把她的丰腴身体向后倾斜得足够远，让她的上衣纽扣全部弹开，让她的丰满乳房和鼓鼓的腹部自由垂下。`);
				break;
			case "FSChattelReligionist":
				r.push(`略微摆出畜奴宗教信徒请求插入时所用的虔诚姿势。这是一种现代宗教式的强烈调情。`);
				break;
			case "FSRomanRevivalist":
				r.push(`暗示她的贞洁（pudicitia），也就是她的纯洁，若与像你这样有权势的人发生性关系，反而会有所增进。`);
				break;
			case "FSNeoImperialist":
				r.push(`暗示作为你麾下的骑士，以*任何*方式侍奉你都会是最大的荣耀之一。`);
				break;
			case "FSAztecRevivalist":
				r.push(`暗示她的虔诚才是最重要的，不能因为品尝你的神力而受到玷污。`);
				break;
			case "FSEgyptianRevivalist":
				r.push(`暗示她最想做的事莫过于在生态建筑中沐浴法老般的光辉，紧挨光源，同时稍稍松开她的亚麻连衣裙。`);
				break;
			case "FSEdoRevivalist":
				r.push(`暗示着精致的欢愉，同时穿着华丽和服摆出略微不那么端庄的姿势。`);
				break;
			case "FSArabianRevivalist":
				r.push(`提及年轻的山鲁佐德和强大的山鲁亚尔，暗示她非常乐意扮演前者。`);
				break;
			case "FSChineseRevivalist":
				r.push(`暗示强大者身上驻有神性，表明她非常想更接近它。`);
				break;
			case "FSIntellectualDependency":
				r.push(`暗示她忘了穿内裤，还说那滴水声得检查一下。`);
				break;
			case "FSSlaveProfessionalism":
				r.push(`通过她手指的一次完美滑动，让你完全勃起。`);
				break;
			case "FSPetiteAdmiration":
				r.push(`飞快地吻了吻你裤子鼓起的部位。`);
				break;
			case "FSStatuesqueGlorification":
				r.push(`温柔地将她的乳房放在你的头上。`);
				break;
			default:
				r.push(`相当卖力地与你调情，却不逾越公民与生态建筑所有者之间的任何界限。`);
		}
		r.push(`她显然对你产生了强烈的欲望；即使是最老练的女演员也难以掩饰这种反应，她的呼吸急促而紊乱，瞳孔因兴奋而明显扩张，脸颊泛起诱人的红晕，仿佛被你灼烧般娇羞。但她并非毫无城府，她清楚地知道，与${PCTitle()}的一次随意交媾，不仅能满足她肉体的饥渴，更将为她带来巨大的社会地位提升与权势的攀升。`);
		App.Events.addParagraph(node, r);

		const choices = [
			new App.Events.Result(`保持疏远但不冒犯她`, aloof),
			new App.Events.Result(`凡有的，还要加给他`, give)
		];
		if (FS !== "none") {
			choices.push(new App.Events.Result(`以暴露癖来强调她的社会风格`, exhibitionism));
		}
		App.Events.addResponses(node, choices);

		function aloof() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你感谢她的赞美，恰到好处地措辞，让她明白你认为她的调情是值得感谢的恭维，仅此而已。她立刻明白了，只用你眼中一个感激的眼神，就表达了她对自己大胆举动的接受与愉悦。你就是这样处理这类事情的。你是这里的统治者，理应在所有公民之上保持平衡，不表现出任何易受拉拢的样子。像这样的小插曲本身影响不大，但你保持适当矜持的习惯会营造出审慎的名声，<span class="green">商界人士认为这对生态建筑投资很有吸引力。</span>`);
			V.arcologies[0].prosperity += 3;
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function give() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你并不缺随意的性爱，但你从不认为好东西会嫌多。你放上了一个`);
			if (V.PC.title === 1) {
				r.push(`masculine`);
			} else {
				r.push(`feminine`);
			}
			r.push(`手贴在她后腰，隔着晚礼服的面料感受到她的体温。你听到她轻微倒吸一口气，意识到她的计策奏效得比预想更直接。当你引着她穿过侧门，悄悄朝你的私人套房退去时，她因期待而颤抖。`);
			if (S.Concubine) {
				const {
					he, his
				} = getPronouns(S.Concubine);
				if (S.Concubine.intelligence+S.Concubine.intelligenceImplant > 50) {
					r.push(`${S.Concubine.slaveName}当然也在场，而${he}立刻`);
					if (canSee(S.Concubine)) {
						r.push(`sees`);
					} else {
						r.push(`realizes`);
					}
					r.push(`您和您的客人都希望${his}继续留下来参与三人行。`);
				} else if (S.Concubine.intelligence+S.Concubine.intelligenceImplant < -50) {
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
			r.push(`你的客人如今到了私下里，便克制住热切的赞美，但她对你领地睁大双眼的欣赏已经足够算作恭维。一进你的套房，她就脱光衣服，露出`);
			switch (FS) {
				case "FSSubjugationist":
				case "FSSupremacist":
					r.push(`她清新纯洁的身体。`);
					break;
				case "FSGenderRadicalist":
					r.push(`活泼的年轻胸部，漂亮的小阴唇，以及上方坚硬的阴茎。`);
					break;
				case "FSGenderFundamentalist":
					r.push(`挺拔的年轻乳房和一条优雅梳理的发带，完美地突出了她端庄的阴道。`);
					break;
				case "FSRepopulationFocus":
					if (repopHookupPregnant === 1) {
						if (random(1, 10) > 7) {
							r.push(`一具经验丰富的身体，能够从容承受怀孕的重负。`);
						} else {
							r.push(`一具毫无经验的身体正经历第一次怀孕。`);
						}
						r.push(`她把自己保养得很好；在她那与身体比例相称的巨大肚子上，看不到一条妊娠纹。`);
					} else {
						if (V.arcologies[0].FSRepopulationFocusLaw === 1) {
							r.push(`一具经验丰富的身体，准备好并渴望再次变得丰饶多产。`);
						} else {
							r.push(`一具缺乏经验的身体，但有潜力变得非常丰饶多产。`);
						}
					}
					break;
				case "FSRestart":
					r.push(`近乎无瑕的身体；其上唯一可辨认的印记：一所名校的小纹身。`);
					break;
				case "FSPaternalist":
					r.push(`一具漂亮的年轻身体，有着自由女孩身体的所有小魅力和小瑕疵。`);
					break;
				case "FSDegradationist":
					r.push(`一具紧实的身体，布满带有支配意味的纹身和尖刺穿孔饰品。`);
					break;
				case "FSBodyPurist":
					r.push(`一具曲线诱人的年轻身体，没有任何手术痕迹。`);
					break;
				case "FSTransformationFetishist":
					r.push(`一个巨大的假臀部来搭配她的假乳房。`);
					break;
				case "FSYouthPreferentialist":
					r.push(`她的全身看起来清新、未经触碰，而且相当年轻。`);
					break;
				case "FSMaturityPreferentialist":
					r.push(`一对慈母般的乳房、宽大的臀部、丰满的臀部和十足的自信。`);
					break;
				case "FSSlimnessEnthusiast":
					r.push(`挺拔的小乳房，光滑的腰身，纤细的臀部，还有可爱的小屁股。`);
					break;
				case "FSAssetExpansionist":
					r.push(`一个非人类般巨大的屁股，与她同样不可思议的胸部相配。`);
					break;
				case "FSPastoralist":
					r.push(`乳汁充盈的丰满双乳。`);
					break;
				case "FSPhysicalIdealist":
					r.push(`她绷紧时可爱臀部两侧形成的小窝。`);
					break;
				case "FSHedonisticDecadence":
					r.push(`丰腴且令人愉悦地颤动的部位。`);
					break;
				case "FSChattelReligionist":
					r.push(`一具清新而准备好的身体，各处点缀着性感虔诚的首饰。`);
					break;
				case "FSRomanRevivalist":
					r.push(`一幅优雅、乳白肤色的古典美人身影。`);
					break;
				case "FSNeoImperialist":
					r.push(`雕像般的身材，紧实肌肉线条分明，专为实际服侍而塑造。`);
					break;
				case "FSAztecRevivalist":
					r.push(`强壮紧实、古铜色的身体。`);
					break;
				case "FSEgyptianRevivalist":
					r.push(`一片完美无瑕、光滑温暖的小麦色肌肤。`);
					break;
				case "FSEdoRevivalist":
					r.push(`优美的身形白皙无瑕，她的脸几乎不需要任何美白。`);
					break;
				case "FSArabianRevivalist":
					r.push(`一具青春性感的年轻身体，完美得正适合苏丹的床榻。`);
					break;
				case "FSChineseRevivalist":
					r.push(`一具漂亮的年轻身体，放在帝国床榻上也不会显得格格不入。`);
					break;
				case "FSIntellectualDependency":
					r.push(`一具年轻的身体几乎是在苦苦哀求着要你的肉棒。`);
					break;
				case "FSSlaveProfessionalism":
					r.push(`一具优雅成熟、深谙床笫之事的身体。`);
					break;
				case "FSPetiteAdmiration":
					r.push(`一副可爱娇小的身材。`);
					break;
				case "FSStatuesqueGlorification":
					r.push(`你必须仰起脖子才能看清她的全貌。`);
					break;
				default:
					r.push(`一个性感的年轻身体。`);
			}
			r.push(`像她这样的市民通常很享受一次激烈的性交，因为定期被性奴的猛烈撞击所屈服会引发丑闻。如果你被发现拥有她，所受到的谴责并不多，而且当她被你按在床铺上时，她显得异常渴望${(V.PC.dick === 0) ? " and pull on your usual harness" : ""}。当你插入她体内时，她用力地向你摩擦，发出呻吟声，过了一会儿，她甚至更强烈地乞求你继续，于是你将她翻转过来，像对待一只母狗一样骑在她身上，让她尖叫起来。`);
			if (S.Concubine) {
				const {
					his, him
				} = getPronouns(S.Concubine);
				r.push(`当然，看着你征服对象发情时弓起的背很不错，但欣赏片刻后，你把${S.Concubine.slaveName}拉近`);
				if (S.Concubine.intelligence+S.Concubine.intelligenceImplant > 50) {
					r.push(`并亲吻你最喜欢的，一边玩弄 ${him}，一边进行性交。`);
				} else if (S.Concubine.intelligence+S.Concubine.intelligenceImplant < -50) {
					r.push(`并深深亲吻你最喜欢的傻瓜，让你在fuck时 ${him} 不会感到被冷落。`);
				} else if (S.Concubine.fetish === Fetish.MINDBROKEN) {
					r.push(`并用 ${his} 的身体进行性行为。`);
				}
			}
			r.push(`当你的客人终于筋疲力尽时，她淋浴、穿衣，然后谨慎地离开，并郑重向你道谢。在自由城市中，这类事情<span class="green">能建立持久声誉</span>。`);
			repX(5000, "event");
			if (FS === "FSRepopulationFocus" && V.PC.dick !== 0 && repopHookupPregnant === 0 && (random(1, 100) > 40)) {
				addTrinket(`一条得体的事后清晨留言，附有阳性验孕结果，来自一位你使其受孕的漂亮公民`);
			} else if (FS !== "none") {
				addTrinket(`一条来自一位漂亮的${FutureSocieties.displayAdj(FS)}市民的得体事后留言`);
			} else {
				addTrinket("一位漂亮市民发来的得体次日清晨留言");
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function exhibitionism() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你转身直视她，你眼中流露出的某种神情让她既感到不安又充满期待。你同意她的调侃，称赞她如此有远见，然后转向更直接地称赞她的风格，接着是她的身体。你说话的语气穿透了整个房间，当你亲吻你愿意征服的她时，房间里没有一个人不注意。他们都明白信息：这次聚会正在变成别的东西。那些不愿意在公共场合发生性关系的人退后了，而那些没有带性伴侣来的人则紧急发送信息，要求从他们的公寓里带来合适的奴隶。你和她亲吻了一会儿，让每个人安排好，然后脱掉她的衣服，确保她的`);
			if (!["none", "FSNull"].includes(FS)) {
				V.arcologies[0][FS] += 5;
			}
			switch (FS) {
				case "FSSubjugationist":
				case "FSSupremacist":
					r.push(`优越的身材`);
					break;
				case "FSGenderRadicalist":
					r.push(`胸部和坚硬的阴茎`);
					break;
				case "FSGenderFundamentalist":
					r.push(`femininity`);
					break;
				case "FSRepopulationFocus":
					if (repopHookupPregnant === 1) {
						r.push(`丰腴的身躯`);
					} else {
						r.push(`随时可被配种的身体`);
					}
					break;
				case "FSRestart":
					r.push(`完美的身躯`);
					break;
				case "FSPaternalist":
					r.push(`有吸引力的身躯`);
					break;
				case "FSDegradationist":
					r.push(`占主导地位的形态`);
					break;
				case "FSBodyPurist":
					r.push(`自然的身躯`);
					break;
				case "FSTransformationFetishist":
					r.push(`假臀`);
					break;
				case "FSYouthPreferentialist":
					r.push(`年轻的身躯`);
					break;
				case "FSMaturityPreferentialist":
					r.push(`成熟的身躯`);
					break;
				case "FSSlimnessEnthusiast":
					r.push(`纤细的身材`);
					break;
				case "FSAssetExpansionist":
					r.push(`曲线优美的体型`);
					break;
				case "FSPastoralist":
					r.push(`丰满柔软的身材`);
					break;
				case "FSPhysicalIdealist":
					r.push(`肌肉发达的身体`);
					break;
				case "FSHedonisticDecadence":
					r.push(`丰腴的体型`);
					break;
				case "FSChattelReligionist":
					r.push(`神圣的性感`);
					break;
				case "FSRomanRevivalist":
					r.push(`优雅的身形`);
					break;
				case "FSNeoImperialist":
					r.push(`雕刻般的身材`);
					break;
				case "FSAztecRevivalist":
					r.push(`健硕的体型`);
					break;
				case "FSEgyptianRevivalist":
					r.push(`美丽的晒黑身体`);
					break;
				case "FSArabianRevivalist":
				case "FSChineseRevivalist":
				case "FSEdoRevivalist":
					r.push(`优雅的身形`);
					break;
				case "FSIntellectualDependency":
					r.push(`极度的性欲`);
					break;
				case "FSSlaveProfessionalism":
					r.push(`有经验的身体`);
					break;
				case "FSPetiteAdmiration":
					r.push(`娇小的身形`);
					break;
				case "FSStatuesqueGlorification":
					r.push(`高大的身形`);
					break;
				default:
					r.push(`性感的年轻身体`);
			}
			r.push(`对所有人来说都显而易见。信息很明确，当你当着生态建筑显要市民的面，拽着她赤裸的身躯，一路拖行至那个地方时，你的贵宾成了全场最肮脏的焦点。自然，这件事迅速在人群中传开，每个人都能清楚地明白，为了 <span class="green"> 进一步接受 ${FS !== "none" ? FutureSocieties.displayAdj(FS) : "societal"} 原则，你甚至会撕开她的皮肉，踩碎她的骨头，将她的血肉奉献给那些渴望看到她屈辱的人群。</span>`);

			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
