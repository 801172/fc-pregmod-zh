// cSpell:ignore garum, looky-loos

App.Arcology.Cell.Shop = class extends App.Arcology.Cell.BaseCell {
	/**
	 * @param {number} owner
	 * @param {FC.FutureSocietyDeco|"Brothel"|"Club"|"Shops"} type
	 */
	constructor(owner, type = "Shops") {
		super(owner);
		this.type = type;
	}

	static get cellName() {
		return "Shops";
	}

	/**
	 * @returns {string}
	 */
	get colorClass() {
		switch (this.type) {
			case "Shops":
				return "shops";
			case "Brothel":
				return "brothel";
			case "Club":
				return "club";
			default:
				return "fsShops";
		}
	}

	/**
	 * @override
	 * @returns {string}
	 */
	get name() {
		switch (this.type) {
			case "Shops":
			case "Brothel":
			case "Club":
				return this.type;
			default:
				return `${this.type} Shops`;
		}
	}

	isBaseType() {
		return this.type === "Shops";
	}

	/**
	 * @param {Array<number>} path
	 * @returns {Node}
	 */
	cellContent(path) {
		if (this.type === "Brothel") {
			return App.Arcology.facilityCellContent(App.Entity.facilities.brothel);
		} else if (this.type === "Club") {
			return App.Arcology.facilityCellContent(App.Entity.facilities.club);
		} else if (this.type === "Shops") {
			return App.Arcology.getCellLinkFromPath(path, this.type);
		} else {
			return App.Arcology.getCellLinkFromPath(path, `${this.type} Shops`);
		}
	}

	/**
	 * @returns {DocumentFragment}
	 * @protected @override
	 */
	_setting() {
		const A = V.arcologies[0];
		const fragment = document.createDocumentFragment();
		const {he, himself, He, girl, him, his, woman} = getNonlocalPronouns(V.seeDicks);
		const {his: hisP} = getPronouns(V.PC);

		if (this.owner === 1) {
			fragment.append("这是生态建筑居住区的一个区域，");
		} else {
			fragment.append("这是生态建筑居住区中的一个私有区域， ");
		}

		switch (this.type) {
			case "Shops":
				fragment.append("遍布各种小型高端商店、沙龙、妓院和俱乐部。");
				break;
			case "Subjugationist":
				fragment.append(`致力于${A.FSSubjugationistRace}的征服主义。这里有一些优雅的餐厅，服务员是${A.FSSubjugationistRace}。商店提供传统的奴隶工具，包括精美的定制皮革鞭子。从尖叫声来看，其中一条鞭子正在被试用在商店提供的免费鞭打目标上。`,
					App.UI.DOM.linkReplace("Shop there",
						`你产生了兴趣，走进去看看最新款式的鞭子握在手里是什么感觉。那些胆战心惊的奴隶销售${girl}当然会主动让你免费在目标身上试用。她们强忍着才没哭出来，因为她们知道，如果在向穹顶都市主人代表店铺时犯下丝毫错误，自己也会被锁起来接受鞭打测试。这些做工精良的手工皮革柔软顺手，很容易就能让你被鼓励试用的奴隶发出撕心裂肺的尖叫。`));
				break;
			case "Supremacist":
				fragment.append(`致力于${A.FSSupremacistRace}至上主义。这里有一些精选的社交场所实际上完全不使用任何奴隶，提供出人意料的平等氛围，让优等种族的公民可以在没有次等人渣在场的情况下彼此放松相处。`,
					App.UI.DOM.linkReplace("露面",
						`你决定在其中一家场所停留，当然，你的钱在这儿不好使。你受到相当热情的欢迎，远没有你在自己生态建筑的社会活动中通常受到的那般拘谨正式。这里的每个人都是${A.FSSupremacistRace}，在这一点上你们全都平等，都是好朋友。每个人都想至少跟你聊上几句，你待的时间比你原本打算的要长。`));
				break;
			case "Gender Radicalist":
				fragment.append("致力于性别激进主义。这里的商店提供令人眼花缭乱的各式性玩具。公民可以为自己和奴隶配备任何装备，不论身体构造如何。一位女性公民正在挑选最新的穿戴式假阳具，而一位男性贵族则在考虑专为单人实现双重插入而设计的款式。",
					App.UI.DOM.linkReplace("Try one",
						`你决定尝试一款最新的型号。理所当然，店里很希望你能看到他们的产品。这套束缚具非常舒适，而且它${
							V.PC.dick !== 0
								? `equips you with a second phallus. The slave sales${girl} 没有阴道，但鼓励你试试这个配置 ${him} anyway, promising that ${his} backpussy can accept double penetration. It can.`
								: `provides you with an extremely large phallus, which cums from an internal reservoir. The slave sales${girl} 鼓励你试试这个配置 ${him}, promising that ${his} holes can accommodate it. They can.`}`
					));
				break;
			case "Gender Fundamentalist":
				fragment.append(`致力于性别原教旨主义。这里的场所大多专注于${FutureSocieties.isActive('FSRestart', A) ? "keeping slaves attractively feminine. There are shops offering all kinds of treatments, drugs, clothes, and furniture to satisfy even the most discerning lady " : "citizen reproduction with slaves. There are shops offering all kinds of treatments, drugs, clothes, and furniture to facilitate the successful impregnation of one's chattel, along with a variety of beauty products to keep them soft and feminine"}。`,
					App.UI.DOM.linkReplace("Get a massage",
						`You decide to put in an appearance at a tenant business, and the massage parlors are of course very eager to offer you complimentary services. The masseuse is very well-trained, and not at all a sex toy with poor massage skills as a veneer for handjob services. ${He} 缓解你最近锻炼造成的肌肉酸痛，并用 ${his} 细腻的触感让你达到愉悦的高潮; ${he} ${
							V.PC.dick !== 0
								? `catches your cum in ${his} mouth and swallows it`
								: "swallows your femcum"
						} 一副津津有味的样子。`));
				break;
			case "Paternalist":
				fragment.append(`致力于父权主义。这里的许多场所都为奴隶服务，有些甚至专门为奴隶而设。它们为那些被主人送来作为奖赏的优秀${girl}提供奢华而放松的待遇。可信赖的奴隶进出这些场所时没有任何明显的束缚或陪同，看起来就像外出游玩的漂亮${girl}。`,
					App.UI.DOM.linkReplace("Tour the area",
						"你决定在这些场所露个面，参观它们的前厅，礼貌地聆听受过教育的奴隶接待员对所提供的服务进行娴熟的介绍。当然，你不进入后区；那里是供奴隶放松的地方，主人们通常会在那里让他们不受打扰。穿行于这一区域的大多数奴隶都知道你是谁，其中许多人足够自信，会向你投来恭敬的微笑。"));
				break;
			case "Degradationist":
				fragment.append("专门致力于降级主义。奴隶主商店出售各种发明的束缚和惩罚工具。还有一些独特的降级主义场所：酷刑沙龙，任何市民都可以通过付费顾客将奴隶送去接受惩罚，但必须在主人设定的范围内进行。",
					App.UI.DOM.linkReplace("Try a round",
						`你决定在一家租户商铺露个面，展示一下你的技巧，而且那些刑讯馆非常乐意让你接受一轮免费体验。你挑选了一个漂亮的${girl}，被${his}店主因某些不明过失送进了刑讯馆，然后用一根鞭子抽打${his}的小腿、大腿内侧和乳房，直到${he}${
							V.seePee === 1
								? `loses control of ${his} bladder`
								: "passes out"
						}. ${
							V.PC.skill.slaving >= 100
								? "You're skilled at this. The trick is to stop just short of blows that will break the skin, applying all possible pain without any inconvenient blood."
								: `There's a bit of blood, but ${his} owner will expect that.`}`));
				break;
			case "Body Purist":
				fragment.append("dedicated to Body Purism. There are high end clinics for citizens, with medical specialists skilled in the latest longevity treatments. Shops offer beauty treatments, anti-aging products, and personal massage services. The slave masseuses are naturally beautiful, and their bodies are obviously part of the services offered. ",
					App.UI.DOM.linkReplace("Get a massage",
						`You decide to put in an appearance at a tenant business, and the massage parlors are of course very eager to offer you complimentary services. The masseuse is very well-trained, and not at all a sex toy with poor massage skills as a veneer for handjob services. ${He} 缓解你最近锻炼造成的肌肉酸痛，并用 ${his} 细腻的触感让你达到愉悦的高潮; ${he} ${
							V.PC.dick !== 0
								? `catches your cum in ${his} mouth and swallows it`
								: "swallows your femcum"
						} 一副津津有味的样子。`));
				break;
			case "Transformation Fetishist":
				fragment.append("dedicated to Transformation Fetishism. Autosurgeries are expensive, and require a lot of infrastructure, so almost all of your citizens have to send their slaves to clinics for surgical transformation. These establishments attempt to differentiate themselves by specializing in different surgeries, and advertising what they're best at. ",
					App.UI.DOM.linkReplace("Shop around",
						`You decide to shop around the best surgery clinics, to put in an appearance and check out the latest developments available to citizens less exalted than yourself. The slave sales${girl}s are all heavily modified silicone bimbos, with an emphasis on whatever their owner's surgical specialty is. The lip specialists' sales${girl}们长着巨大的面部阴户，根本无法说话，于是脖子上挂着触摸屏替她们发声。`));
				break;
			case "Youth Preferentialist":
				fragment.append(`dedicated to Youth Preferentialism. The shops here are quite varied. Some, like the tailors, only betray their focus on young slaves by their selections of school${girl} outfits, girlish leotards, and the like. There are several high-end slave trainers who specialize in maximizing slaves' ${
					V.seeDicks < 100 ? "vaginal and" : ""} 肛交技巧，而且是在她们仍是处女的时候，只靠指导进行。 `,
				App.UI.DOM.linkReplace("Look in on the classes",
					`You decide to put in an appearance and look into the training sessions. Of course, the trainers are very eager to share all the details with the arcology owner, and have you seen displaying an interest in their work. You're shown a classroom of obedient young slaves, right at sale age, paying rapt attention to a male trainer and a slave at the head of the classroom. He's reviewing how to relax during one's first time before 'deflowering' the teacher's assistant, whose ${
						V.seeDicks > 25
							? "肛门得以休息，恢复到处女般的紧致"
							: "hymen is surgically restored"
					} between sessions.`));
				break;
			case "Maturity Preferentialist":
				fragment.append("dedicated to Maturity Preferentialism. It's not immediately apparent, though the stores here offer fashions that are obviously designed to flatter mature women, and anti-aging products of all kinds are prominently displayed. What there are, though, are quite a number of pretty, scantily clad female citizens here, obviously retired from sexual slavery and looking to slake their now-ingrained libidos with any handsome fellow citizen interested. ",
					App.UI.DOM.linkReplace("Hook up with a MILF",
						`Many of them recognize you, and it's immediately apparent that you have your choice of pretty much every retired slave present. You select the prettiest and make out with ${him} 在众多仰慕者中亲热了一阵，直到你想带 ${him} 走到附近的长椅上，做着 ${him}. ${
							V.PC.dick === 0
								? `${He} 与一个青少年一样渴望在公共场所体验女同性恋，你性交时她忍不住咯咯笑。`
								: FutureSocieties.isActive('FSGenderFundamentalist', A)
									? `和你的弧顶都市里许多最近退役的奴隶一样，${he}${woman}，这让${his}的性欲倍增。无论你对${him}做什么，${he}都只想要更多。`
									: FutureSocieties.isActive('FSGenderRadicalist', A)
										? `${He}有一根大鸡巴，显然在其他最近退休的${girl}中有亲密朋友，但非常愿意做你的受方，尤其是在公共场合。`
										: `${He}本来就欲火中烧，但前戏和在公共场合做这种事的刺激让${him}像青少年一样急切，${he}也彻底疯狂起来。`
						}`));
				break;
			case "Slimness Enthusiast":
				fragment.append("dedicated to Slimness Enthusiasm. The shops here are quite varied. Some, like the tailors, only betray their focus on slim slaves by their selections of lingerie for petite breasts and trim hips. There are a large number of contract slave exercisers and slave dietitians, since many citizens who can afford a slave need assistance there. ",
					App.UI.DOM.linkReplace("Tour the trainers",
						"You decide to put in an appearance and look around the trainers. They're very eager to show you around, of course, and have you seen looking around; your expertise in keeping slaves slender is well known. The most inspiring sight you're shown is a long row of slaves on treadmills, running as fast as their individual fitness can support. They do this nude, since none of them have boobs big enough to require support, offering the sight of a long row of cute butts covered in a sheen of feminine sweat."));
				break;
			case "Asset Expansionist":
				fragment.append(`dedicated to Asset Expansionism. The sector's的专注力不容忽视，即使在服装店里也是如此。许多出售的胸罩看起来像是工程奇迹与糟糕笑话的混合体，还有些连衣裙在它们不't放在人体模型上展示，或由奴隶销售员穿戴${girl}. 然后是起重机商店。 `,
					App.UI.DOM.linkReplace("Shop there",
						`You decide to look in on the crane showroom, to see how citizens who don't own enough slaves to do the lifting and carrying are served. The huge-boobed slave sales${girl}s向你展示了各式带轮起重机，当奴隶的乳房长得太大、难以承受时，它们可以帮忙托住 ${him} to walk, and ${he} needs to go somewhere. You have other slaves to help with that, and mechanical assistance built into your penthouse, but not everyone does. The sales${girl}两人一组工作，这样其中一人可以解开 ${his} 帐篷状的女式衬衫，并展示商品，配以 ${his} monstrous udders.`));
				break;
			case "Pastoralist":
				fragment.append(`dedicated to Pastoralism. Milking is mostly done elsewhere, so the establishments here are a curious mix of farm supply stores and eateries. You can sample all kinds of ice cream, shakes, smoothies, cheeses, butter, and other dairy products here, all made from creamy human milk drawn from a busty slave${girl}'的乳房。 ${
					V.seeDicks > 0
						? `这里还有各种奴隶美容产品和用‘另一个奴隶${girl}的乳汁’制成的食物和精液。` : ""} `,
				App.UI.DOM.linkReplace("Tour the kitchens",
					"The eateries are very eager to have you seen inspecting their equipment and methods, and roll out the red carpet for you as they show you around. All kinds of old world culinary skill is on display here: artisan cheesemaking, butter hand-churned by muscular slaves, sweet custards and delicate flans that could compete in any dessert contest in the world. It's all so very refined and normal that it's quite easy to forget completely that the milk that is the basis of all this food comes from slaves."));
				break;
			case "Physical Idealist":
				fragment.append("dedicated to Physical Idealism. There are supplement shops and workout equipment stores here, but they're small and packed into the spaces between all the gyms. These are some of the best patronized gyms in the world, because not only do physical idealists work out, there's a strong inclination to work out in public. ",
					App.UI.DOM.linkReplace("Leg day",
						`它'都很正面，而唯一不成文的规矩是不要贬低他人，但那里's definitely competition. So when you step forward and get a complimentary day pass from one of the bubbly, permed slave${girl} receptionists, you have an audience. What kind of definition you'你股四头肌里的东西今天会成为话题，但你've got confidence. You lift, and receive respectful complements and bro-fists. Then you take your turn spotting others, an honor your citizens greatly appreciate.`));
				break;
			case "Chattel Religionist":
				fragment.append("dedicated to Chattel Religionism. The stores offer all the items useful to a slaveowner who holds the new faith: proper slave restraints and penitent slave garments, of course, but also fine oils and incense, candles, tapers, and other devotional necessities. There are also correctional convents for the assistance of citizens with wayward slaves. ",
					App.UI.DOM.linkReplace("Visit the convents",
						`As a leader of the new faith, your visitation rights on these convents are unquestioned, and their owners are indeed eager to have you look around and offer your revered advice. The average citizen with only a slave or two often needs help keeping ${girl}s within the faith. The convents are severe houses of correction, and the sounds of prayer and penitence are omnipresent. In one nave, a slave prostrates ${himself} 在一幅宗教圣像前，以响亮而绝望的语调祈祷，同时 ${
							V.seeDicks === 0 || V.arcologies[0].FSGenderFundamentalist > 0
								? "一位身穿修女服饰的女子手持一根带有纹路的震动 dildo。"
								: V.seeDicks < 100
									? "修女装扮的双性人"
									: "一个身穿僧袍的男人"
						} fucks ${him} mercilessly from behind.`));
				break;
			case "Roman Revivalist":
				fragment.append("dedicated to Roman Revivalism. Since the forums are out on the arcology's plazas, there are fewer stores here. There are eateries, from which the sharp smell of ",
					App.UI.DOM.makeElement("span", "garum", ["note"]),
					" 显得格外醒目，但大部分空间被火炕式浴场占据。浴场可免费进入，里面还设有各种由奴隶经营的摊铺。",
					App.UI.DOM.linkReplace("Clean yourself",
						"A good Roman trip to the baths serves to cleanse, but it's a social experience, too. After being oiled down by a skilled slave, you work out in the proper nude, and then have the oil and any dirt scraped off your skin with by another slave. Then you make your way across the heated floor through a set of baths of varying temperatures, ending in a large and egalitarian space where many naked citizens of the new Rome are sharing the news of the day. You're welcomed with surprise, but also with comradeship, and made to feel welcome."));
				break;
			case "Aztec Revivalist":
				fragment.append("dedicated to Aztec Revivalism. There are a variety of stores selling tools of worship ranging from bloodletting daggers to sacrificial altars, some even open for public use. Any blood spilt here flows to a shallow reflecting pool in the middle of the plaza. ",
					App.UI.DOM.linkReplace("Pay tribute",
						"You decide to pay tribute to the gods and draw your preferred tool for bloodletting. You run it across your hand and watch as your blood begins to flow. You let several drops fall into the pool before stemming the flow as a good feeling washes over you."));
				break;
			case "Egyptian Revivalist":
				fragment.append(`dedicated to Egyptian Revivalism. There are a bewildering multiplicity of shops here; ancient Egypt is wonderfully fertile of linen fashion, fine jewelry, perfumes, incense, and other luxury goods. Beautiful warm-skinned slave${girl}来自各个种族，手中拿着货物提供给路过的市民，而且他们似乎受到了良好的对待。 `,
					App.UI.DOM.linkReplace("Shop around",
						`You decide to tour the shops; 有这么多精美商品可供出售，它'可能有人's selling something that even you haven't heard of, and it's always good to see and be seen. The slave sales${girl}s are welcoming, and most are so well-trained that despite knowing who you are, they treat you with the same friendly courtesy that they offer everyone. They all offer you the peculiar straight-down curtsey that allows them to keep their necks straight, since they're all wearing gradually melting perfume cakes atop their hair, making them glisten with beguiling scent.`));
				break;
			case "Neo-Imperialist":
				fragment.append(`typical of your Neo-Imperial society. There is a nearly endless variety of shops here with an equally endless variety of goods; high-tech nano-fabrics and the latest fashions from what remains of the old world stand side-by-side with jewelry, slave collars, fine metal blades, and noodle shops. Bright neon signs light up every inch of every street corner, and guards with heavy battle armor painted in the colors of your house stand watch over shouting merchants and crowded stalls. It's like a medieval town square transported to the twenty-second century. Everyone here has something to sell, and at your appearance they almost immediately begin to clamor for your attention. `,
					App.UI.DOM.linkReplace("Wander the streets",
						"您花了一些时间寻找有趣的货物; someone at every stall insists that they have what you need, even before you know what you're looking for. The slave salesgirls immediately recognize you and all but grovel at your feet as you enter their shops, smelling of eloquent perfumes and skin that glistens beneath the neon glow of the streets. Despite how crowded this district is, people move to the side when you walk through, and many bow as you walk by with mumbles of hierarchical respect. In the end, you purchase a supposedly magical trinket from a street shaman and a particularly elegant nano-linen shirt from what used to be France and head home, the sights and sounds of your bustling new marketplace fading behind you."));
				break;
			case "Edo Revivalist":
				fragment.append("dedicated to Edo Revivalism. There are strict restrictions on the establishments' décor here, so ",
					App.UI.DOM.makeElement("span", "tatami", ["note"]),
					" mats and paper partitions are ubiquitous. There are handsome ",
					App.UI.DOM.makeElement("span", "sake", ["note"]),
					" 提供传统礼仪的店铺和茶室，以及 ",
					App.UI.DOM.makeElement("span", "kabuki", ["note"]),
					" 上演传统表演的剧院，其情节与主题却颇具现代感。 ",
					App.UI.DOM.linkReplace("See a show",
						"As soon as you enter a theater, the play stops, and refined slave attendants usher you forward to the place of honor. None of the citizens present resent the interruption; having you here is a great addition to the performance. The actors bow deeply to you and resume. The classical dance drama is almost impenetrable to outsiders, and the modernity of the characters and events would not be at all decipherable. Once you catch the thread, though, the richness of the allegory towards Free Cities personages and events is quite enjoyable."));
				break;
			case "Arabian Revivalist":
				fragment.append(`dedicated to Arabian Revivalism. The thriving mercantilism isn't limited to the slave markets, so many floors below; there are a bewildering variety of shops and stalls here, in no discernible order. Particolored cloth awnings, stacked goods, and bustling menial slaves constantly obscure your view, as pretty slave${girl}们兜售着奢侈品，竭尽全力吸引你的目光。 `,
					App.UI.DOM.linkReplace("Visit a coffee house",
						"But you disappoint them, even though some of them artfully manage to fall out of their slinky silk garments as you pass. You look into a little coffeehouse, densely packed with citizens drinking the strong, hot beverage out of tiny china and discussing the news of the day. Coffeehouses are democratic sorts of places and you're welcomed with comradely warmth; 富有的市民挪动身子，挤得更紧了些，为你腾出空间，一杯冒着热气、几乎如午夜般漆黑的咖啡出现在你面前，仿佛凭空出现。"));
				break;
			case "Chinese Revivalist":
				fragment.append("dedicated to Chinese Revivalism. The longest continuous cultural history humanity has provides so much material that no two establishments here fill quite the same niche. There are calligraphy schools and Confucian academies to teach ignorant citizens how to fit in. There are shops selling traditional cures and the latest pharmacological wonders side by side. There are even martial arts schools. ",
					App.UI.DOM.linkReplace("Exercise yourself",
						`You look into one of these. The students are exercising, moving through a series of forms in unison. The teacher recognizes you, ${
							V.PC.skill.warfare >= 100
								? "and eagerly beckons you to join. Your martial skill is well known, and he'并未失望。你're familiar with the forms, and join them seamlessly. Much later, when the exercise is done, the students are extremely pleased to discover exactly who their skillful temporary classmate was."
								: "and gives you a doubtful, questioning glance, politely asking whether you can join with credit to yourself, all without words. You nod and pick up the forms, having a basic familiarity with them. They'很困难，但你'能够体面地完成这项愉快的锻炼。"
						}`));
				break;
			case "Antebellum Revivalist":
				fragment.append("dedicated to Antebellum Revivalism. Red brick and white staff buildings neatly line either side of the cobblestone boulevard here. Cupolas, painted in vivid colors, crown the occasional gable and brilliantly reflect natural light filtering through the arcology'的墙壁。每家商店都印着's window are proud block letters that proclaim the highest quality of every imaginable type of goods, from home goods to the most perverted delights the Free Cities have to offer. The men, sporting canes or other sufficiently sophisticated attire, walk with dignity and convey a sense of mutual respect, if only for appearances. The scent of apple pie is wafting through the air from some unseen window.",
					App.UI.DOM.linkReplace("Take a stroll",
						"You take a stroll down the boulevard, absorbing the sights. As you pass, gentlemen tip their hats and give polite bows. The ladies, if not overcome by hysteria, cover their faces with their fans, or give low curtsies. Before long, you'已受邀参加十余场舞会和数场晚宴盛会，但不得不婉言谢绝。你'还有重要事务要处理——至少你是这么告诉他们的——随后继续前行。"),
					App.UI.DOM.linkReplace("Get a slice of pie",
						"You follow that wonderful smell and, after a little ways, find a bakery tucked into a corner somewhere. Standing behind the counter is a beautiful older slave woman in a flour-stained apron. She politely greets you with a smile. An instant later, she recognizes who you are, and blushes a deep crimson. She nervously offers you to try anything in the store. She's already started to lift her apron when, having found the source of the smell, you help yourself to a slice of pie, flash a smile, and make your way out. This has got to be some of the best pie you've ever had."));
				break;
			case "Repopulationist":
				fragment.append(`dedicated to Repopulationism. The shops here offer a lovely mix of sex toys, fertility agents, maternity wear and furniture to fit even the biggest pregnancy. An attractive slave salesgirl with a huge belly is demonstrating the proper use of a swing designed to accommodate ${his} 刚刚显怀的女性市民增加的体重，以及她好奇的丈夫。 `,
					App.UI.DOM.linkReplace("Give the swing a try",
						`你等那对夫妇离开后，才走近那个倒霉的 ${girl} and placing a hand on ${his} vulnerable middle. ${He} squeaks in surprise before ${he} realizes just who is browsing ${his} toys and the goods between ${his} 双腿。 ${
							V.PC.belly >= 5000
								? `Spreading ${his} legs, you find that ${he} 悬挂在恰到好处的高度，让你能舒适地插入 ${him}; or ${he} 本来会是这样的，要不是你自己圆滚滚的肚子正顶着 ${his} own. ${He} 请求你帮忙扶她下来，随后带你去看一系列专为固定……而设计的束带 ${girl} with ${his} belly dangling beneath ${him}. 对于怀着身孕、还想好好耕耘的奴隶主来说，这是完美的玩具 ${hisP} equally gravid chattel.`
								: V.PC.dick !== 0
									? `Spreading ${his} legs, you find that ${he} 悬挂在恰到好处的高度，让你能舒适地插入 ${him}.`
									: `挑选一根诱人的穿戴式假阳具，穿戴好，然后分开 ${his} legs, you find that ${he} 悬挂在恰到好处的高度，让你能舒适地插入 ${him}.`
						} Even better, the swing handles ${his} 重量，这样就不会闪到腰！`));
				break;
			case "Eugenics":
				fragment.append("致力于优生学。你知道被吸引进你社会的那些人颇有门路，但没想到他们的关系网如此广泛！只要你能想到的东西，这里都有店铺在卖；虽然价格不菲，但这里出售的只有最上等的商品。许多熟面孔带着他们最中意的奴隶浏览店面，一注意到你，便争相吸引你宝贵的注意。");
				if (V.PC.preg > 20 && (V.PC.pregSource === SID.PC || V.PC.pregSource === SID.ELITE)) {
					fragment.append(App.UI.DOM.linkReplace("Shop around",
						`你决定在商店之间摇摇摆摆地穿行；这里有如此多精美的商品出售，说不定有人正卖着能满足你日益增长的嘴馋的东西，而且被人看见和看见别人总归是好事，尤其是当你挺着因怀了优秀子嗣而隆起的肚子时。那些奴隶销售点${girl}s殷勤好客；大多数奴隶都训练有素，对你施以社会精英阶层应有的敬意。她们都向你行屈膝礼，顺势提起裙摆，露出应有的贞洁。你最终带着一袋又一袋异域美食和点心，还有一条能展示你孕态的可爱连衣裙离开了商店。`));
				} else if (V.PC.title === 1) {
					fragment.append(App.UI.DOM.linkReplace("Shop around",
						`你决定在商店之间闲逛；有这么多精美商品，可能有人正在出售能吸引你挑剔眼光的东西，而且能看与被看总是好事。奴隶销售员${girl}们很热情，而且大多数训练有素，以至于对你表现出社会精英成员应得的尊重。她们都向你行屈膝礼，这使她们能提起裙子，露出得体的贞洁。你最终带着几条精致的贞操带和一套惊人的西装离开商店，迫不及待想在下次社交聚会上首次亮相。`));
				} else {
					fragment.append(App.UI.DOM.linkReplace("Shop around",
						`你决定在商店之间闲逛；有这么多精美商品出售，可能有人在卖能吸引你挑剔眼光的东西，而且看到别人也被别人看到总是好事。奴隶销售${girl}们热情欢迎，而且大多数训练有素，待你如同社会精英成员应得的尊重。她们都向你行屈膝礼，借此提起裙子，露出得体的贞洁。你最终带着几条精美的贞操带、一袋美味零食和一条迷人的连衣裙离开商店，迫不及待想在下次社交聚会上首次穿上它。`));
				}
				break;
			case "Hedonistic":
				fragment.append(`致力于享乐主义。这里的场所几乎全是餐馆，还额外夹杂着几家性用品店和大码服装店。空气中弥漫着诱人的香味，吸引你注意那些食品摊贩。大多数摊贩外面都有丰满、快活的奴隶${girl}们提供店内所售食物的免费样品。你浏览菜单时忍不住品尝样品。`,
					App.UI.DOM.linkReplace("进行更彻底的烹饪检查",
						"各家餐馆都非常希望有人看到你享用他们的食物，并在摆盘上全力以赴。一盘接一盘，一家接一家，你免费享用着他们能做出的最好的食物，想吃多少就吃多少。你确保自己不要太放纵，但到最后一间餐厅时，你的衣服在胀鼓鼓的肚子周围确实有点紧了。在给出若干好评之后，你只需动身回家。幸运的是，你的生态建筑配有许多自动人行道和自动扶梯，所以你可以放松下来，让基础设施直接把你送回顶层公寓。"));
				break;
			case "Intellectual Dependency":
				fragment.append(`专为智力依赖而设。这些商店都有一个共同点：它们极其惹眼，希望某个心痒的无脑女奴会向${his}主人撒娇抱怨，让主人买点东西好让${him}闭嘴。从暴露的服装到使用简单的性玩具，任何头脑空空的奴隶一时兴起可能想要的东西都有展示；毫不意外，出售复杂口塞的商店生意也相当不错。大多数商店门前都有奴隶推销员${girl}，试图展示商品。`,
					App.UI.DOM.linkReplace("听一次推销",
						`你决定停下来，看一个人试一试 ${his} best to sell vibrating dildos. The toys are designed to automatically start vibrating when gripped so even the densest of slave${girl} can figure out how to work it. You know you picked a winner when ${he} grabs one and immediately flings it into the crowd in surprise when it activates. Completely undeterred by the laughter, ${he} 又走向另一个，这次完全专注于不要被它吓到。 ${He} 站在那里，完全被……里扭动的阳具迷住了 ${his} hands, until another onlooker prods ${him} to continue with ${his} advertising. Needless to say, yet another sex toy goes flying; this time, however, ${he} 追了上去，让人群清楚地看到了……的里面 ${his} skirt at ${his} clear arousal. Enjoying the now masturbating slave's show, you pick out a few to humor your own slaves with.`));
				break;
			case "Slave Professionalism":
				fragment.append("专为奴隶职业素养而设。这里的商店选择出奇地丰富，每家都旨在激发好奇看客的头脑。训练有素的奴隶常常能被人看到，他们正在寻找提升主人声誉和生活的新方法。这条街的骄傲是一家由奴隶经营的按摩院，拥有生态建筑中一些最熟练的按摩师。",
					App.UI.DOM.linkReplace("Get a massage",
						`你决定去设施露个面，负责的奴隶们自然非常热切地想为你奉上免费服务。那位按摩师简直是这门艺术的大师，深谙如何在放松与肉体快感之间取得平衡。${He} 释放了你最近锻炼带来的肌肉酸痛，并在整个 ${his} 服务过程中用 ${his} 细腻的触碰让你始终徘徊在高潮边缘，直到 ${his} 的工作完成。${his} 工作的收尾将你推向一场极致的高潮，${he} ${
							V.PC.dick !== 0
								? `catches your cum in ${his} mouth and swallows it`
								: "swallows your femcum"
						} 带着唯有你的奴隶群体中才有的优雅。`));
				break;
			case "Petite Admiration":
				fragment.append("专为娇小崇拜而设。这里的商店大多专注于提供矮小奴隶所需的工具和设备，以便妥善照料主人及其住所。已经出现了好几条时装产品线，为较矮的顾客和通常更高的主人提供量身定制的配套服装。甚至还有一家专门经营极端身高差主题的性用品商店。");
				if (V.PC.height >= 170) {
					fragment.append(App.UI.DOM.linkReplace("拿一副束缚带出去试试",
						`这家店里有一批可供试用的束具，还有几名娇小的奴隶${girl}供你尝试。你系上一条，然后继续浏览其余店铺。${
							V.PC.dick > 0
								? `The squirming ${girl} 目前正包裹着你的阴茎，让你很难专注于其他任何事情，所以你大多只是在走廊里走动，一次又一次地把精液灌进过度刺激的奴隶体内，实际上等于为这家店做了免费广告。`
								: `The squirming ${girl} 目前正套着一根假阳具，让你很难专注于其他任何事情，所以你大多只是在走廊里走动，进一步过度刺激着喘息不止的奴隶，实际上等于为这家店做了免费广告。`
						} 等你回来时，想买一条家用束缚带的人已经不止你一个了。`));
				} else {
					fragment.append(App.UI.DOM.linkReplace("Pay it a visit", "当你浏览他们的商品时，越来越明显的是，你自己太矮了，实在用不上其中任何一件。"));
				}
				break;
			case "Statuesque Glorification":
				fragment.append("致力于“雕像般的荣耀”。这里的商店绝大多数都专为高个子服务；没有一家商店会对身高低于门槛的人有丝毫照顾。大多数商店出售专为高大顾客量身定制的服装，不过也有少数出售能让更高大的人群舒适使用的家具和电器。然而，最大的亮点是一座规模适中的室内游乐园，其设计既能让乘坐者充分利用身高优势，又能让无法乘坐的人心生羡慕。");
				if (V.PC.height >= 170) {
					fragment.append(App.UI.DOM.linkReplace("坐一趟过山车", "尽管受限于条件，这算不上最刺激的游乐设施，但它确实蜿蜒穿过步道的各条小径，以最大限度地提高可见度，并提醒那些身高不够不能乘坐的人认清自己的位置。"));
				} else {
					fragment.append("你只能看着你的公民们寻欢作乐，品味着他们看不起他们那矮得可笑的领袖的苦涩滋味。");
				}
				break;
			default:
				App.UI.DOM.appendNewElement("span", fragment, `错误：无效的商店类型：${this.type}`, ["error"]);
		}

		if (this.owner === 1 && this.type === "Shops") {
			fragment.append(`你控制着这座生态建筑群的这一部分，所有这些企业都向你支付租金。`);
		}

		return fragment;
	}

	/**
	 * @param {App.Arcology.Building} containingBuilding
	 * @returns {Node}
	 * @protected @override
	 */
	_body(containingBuilding) {
		const fragment = document.createDocumentFragment();
		const A = V.arcologies[0];
		const cost = Math.trunc(10000 * V.upgradeMultiplierArcology);

		if (V.brothel === 0) {
			fragment.append(this._makeExternalUpgrade(
				`将步道的这个区域改造成妓院`,
				() => {
					V.brothel = 5;
					this.type = "Brothel";
				}, cost, "Brothel", [`将产生维护费用`]
			));
		}

		if (V.club === 0) {
			fragment.append(this._makeExternalUpgrade(
				`建立一个俱乐部，作为公共妓女的聚集中心`,
				() => {
					V.club = 5;
					this.type = "Club";
				}, cost, "Club", [`将产生维护费用`]
			));
		}

		for (const FS of FutureSocieties.activeFSes(A)) {
			const decorationName = FutureSocieties.decorationName(FS);
			if (decorationName && !App.Arcology.hasShopOfType(decorationName)) {
				fragment.append(this._makeInternalUpgrade(
					`升级该区以吸引${FutureSocieties.displayAdj(FS)}场所。`,
					() => {
						this.type = decorationName;
					}, cost, containingBuilding
				));
			}
		}

		if (this.type !== "Shops") {
			fragment.append(this._makeInternalUpgrade(
				"将该区域恢复为标准商店",
				() => {
					this.type = "Shops";
				}, cost, containingBuilding
			));
		}

		return fragment;
	}

	/**
	 * @returns {boolean}
	 */
	canBeSold() {
		return this.type === "Shops";
	}

	static _cleanupConfigScheme(config) {
		super._cleanupConfigScheme(config);
		// BC code
	}

	/** @returns {App.Arcology.Cell.Shop} */
	clone() {
		return (new App.Arcology.Cell.Shop(this.owner))._init(this);
	}

	get className() { return "App.Arcology.Cell.商店"; }
};
