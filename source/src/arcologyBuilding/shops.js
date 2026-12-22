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
				if (this.type === "Chattel Religionist" && typeof App !== "undefined" && App.Religion &&
					typeof App.Religion.chapelName === "function") {
					return App.Religion.chapelName();
				}
				return `${this.type}商铺`;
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
		} else if (this.type === "Chattel Religionist" && typeof App !== "undefined" && App.Religion &&
			typeof App.Religion.chapelName === "function") {
			return App.Arcology.getCellLinkFromPath(path, App.Religion.chapelName());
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
					App.UI.DOM.linkReplace("在那里购物",
						`你产生了兴趣，走进去看看最新款式的鞭子握在手里是什么感觉。那些胆战心惊的奴隶销售${girl}当然会主动让你免费在目标身上试用。她们强忍着才没哭出来，因为她们知道，如果在向穹顶都市主人代表店铺时犯下丝毫错误，自己也会被锁起来接受鞭打测试。这些做工精良的手工皮革柔软顺手，很容易就能让你被鼓励试用的奴隶发出撕心裂肺的尖叫，皮鞭在她们的肌肤上滑动，留下一道道血痕，每一次抽打都伴随着凄厉的哀嚎，仿佛她们的皮肉正在被撕裂，鲜血顺着身体滑落，浸湿了地上的地毯。`));
				break;
			case "Supremacist":
				fragment.append(`致力于${A.FSSupremacistRace}至上主义。这里有一些精选的社交场所实际上完全不使用任何奴隶，提供出人意料的平等氛围，让优等种族的公民可以在没有次等人渣在场的情况下彼此放松相处。`,
					App.UI.DOM.linkReplace("露面",
						`你决定在其中一家场所停留，当然，你的钱在这儿毫无用处。你受到异常热情的欢迎，比你在生态建筑中参加社交活动时受到的待遇要随意得多，甚至可以说是放肆。这里的每个人都是${A.FSSupremacistRace}，在这一点上你们全都平等，都是亲密无间的玩伴。每个人都想至少跟你亲密地交谈几句，你待在这里的时间比你原本打算的要长得多。`));
				break;
			case "Gender Radicalist":
				fragment.append("致力于性别激进主义。这里的商店提供令人眼花缭乱的各式性玩具。公民可以为自己和奴隶配备任何装备，不论身体构造如何。一位女性公民正在挑选最新的穿戴式假阳具，而一位男性贵族则在考虑专为单人实现双重插入而设计的款式。",
					App.UI.DOM.linkReplace("试一个",
						`你决定尝试一款最新的型号。理所当然，店里很希望你能看到他们的产品。这套束缚具非常舒适，而且它${
							V.PC.dick !== 0
								? `equips you with a second phallus. The slave sales${girl} 没有阴道，但鼓励你试试这个配置 ${him} anyway, promising that ${his} backpussy can accept double penetration. It can.`
								: `provides you with an extremely large phallus, which cums from an internal reservoir. The slave sales${girl} 鼓励你试试这个配置 ${him}, promising that ${his} holes can accommodate it. They can.`}`
					));
				break;
			case "Gender Fundamentalist":
				fragment.append(`致力于性别原教旨主义。这里的场所大多专注于${FutureSocieties.isActive('FSRestart', A) ? "keeping slaves attractively feminine. There are shops offering all kinds of treatments, drugs, clothes, and furniture to satisfy even the most discerning lady " : "citizen reproduction with slaves. There are shops offering all kinds of treatments, drugs, clothes, and furniture to facilitate the successful impregnation of one's chattel, along with a variety of beauty products to keep them soft and feminine"}。`,
					App.UI.DOM.linkReplace("去做按摩",
						`你决定去租户经营的商铺露个面，按摩店当然非常乐意为你提供免费服务。按摩师训练有素，完全不是那种按摩技术差劲、只为了掩饰手淫服务而披着按摩师外衣的性玩具。${He} 缓解你最近锻炼造成的肌肉酸痛，并用 ${his} 细腻的触感让你达到愉悦的高潮; ${he} ${
							V.PC.dick !== 0
								? `catches your cum in ${his} mouth and swallows it`
								: "swallows your femcum"
						} 一副津津有味的样子。`));
				break;
			case "Paternalist":
				fragment.append(`致力于父权主义。这里的许多场所专门为奴隶而设，有些甚至只接待奴隶。它们为那些被主人送来作为奖赏的优秀${girl}提供极度奢华与放纵的待遇，包括各种令人销魂的按摩、鞭打与体液交换。可信赖的奴隶进出这些场所时没有任何明显的束缚或陪同，他们赤裸着身子，汗水与精液顺着大腿滑落，看起来就像外出游玩的漂亮${girl}，任由主人的欲望肆意玩弄。`,
					App.UI.DOM.linkReplace("参观周边",
						"你决定现身于这些场所，巡视它们的前厅，耐心听着那些受过良好教育的奴隶接待员，用熟练而富有诱惑力的语气，详细描述所提供的服务。当然，你不会踏进后方的区域；那里是供奴隶尽情放松和享乐的地方，而主人一般会让他们独自待着，以免被打扰。穿行于这片区域的大多数奴隶都清楚你的身份，其中不少人甚至带着几分挑衅与羞辱的意味，向你投来恭敬却隐含屈辱的微笑，仿佛在向你展示他们被驯服后的顺从与服从。"));
				break;
			case "Degradationist":
				fragment.append("专门致力于降级主义。奴隶主商店里陈列着各种奇思妙想的束缚装置与残酷的惩罚工具，每一件都旨在彻底摧毁被缚者的尊严与意志。还有一些专属于降级主义的独特场所——酷刑沙龙，任何市民都可以付费将奴隶送入其中，由顾客指定惩罚方式，但必须在主人设定的范围内进行，以确保不会超出可接受的界限。",
					App.UI.DOM.linkReplace("试一轮",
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
				fragment.append("致力于身体纯净主义。这里有为公民提供的高端诊所，配有精通最新长寿疗法的医疗专家。商店提供美容护理、抗衰老产品和私人按摩服务。奴隶按摩师天生丽质，她们的身体显然也是所提供服务的一部分。",
					App.UI.DOM.linkReplace("去做按摩",
						`You decide to put in an appearance at a tenant business, and the massage parlors are of course very eager to offer you complimentary services. The masseuse is very well-trained, and not at all a sex toy with poor massage skills as a veneer for handjob services. ${He} 缓解你最近锻炼造成的肌肉酸痛，并用 ${his} 细腻的触感让你达到愉悦的高潮; ${he} ${
							V.PC.dick !== 0
								? `catches your cum in ${his} mouth and swallows it`
								: "swallows your femcum"
						} 一副津津有味的样子。`));
				break;
			case "Transformation Fetishist":
				fragment.append("致力于改造恋物癖。自体手术费用高昂，且需要大量基础设施，因此几乎所有公民都不得不把奴隶送到诊所接受手术改造。这些机构试图通过专精不同手术并宣传自身所长来脱颖而出。",
					App.UI.DOM.linkReplace("到处逛逛",
						`你决定去参观最好的外科诊所，露个面并查看一下最新发展，这些发展对地位不如你的市民而言可能很有用。奴隶销售${girl}都是经过大量改造的硅胶模特，重点突出其主人的外科专长。嘴唇整形专家的销售${girl}们长着巨大的面部阴户，根本无法说话，于是脖子上挂着触摸屏替她们发声。`));
				break;
			case "Youth Preferentialist":
				fragment.append(`专门面向青年优惠主义。这里的店铺种类繁多。有些，比如裁缝店，只通过提供学校${girl}制服、少女连体衣等商品，才暴露出他们对年轻奴隶的关注。这里还有几家高端奴隶训练师，专门致力于最大限度地开发奴隶的 ${
					V.seeDicks < 100 ? "vaginal and" : ""} 肛交技巧，而且是在她们仍是处女的时候，只靠指导进行。 `,
				App.UI.DOM.linkReplace("旁听课程",
					`你决定露个面并查看训练课程。当然，训练师非常乐意向建筑群的主人分享所有细节，并且你已经表现出对他们工作的兴趣。你被带进了一间教室，里面是些顺从的年轻奴隶，正值出售年龄，全神贯注地听一位男训练师和一名站在教室前排的奴隶讲解。他正在讲解第一次时如何放松，以便在‘破处’教师助理之前，${
						V.seeDicks > 25
							? "asshole is allowed to rest and return to virgin tightness"
							: "hymen is surgically restored"
					}在两次课程之间。`));
				break;
			case "Maturity Preferentialist":
				fragment.append("致力于成熟偏好主义。这里的情况并不一眼可见，不过商店出售的时装显然旨在衬托成熟女性，各种抗衰老产品也摆在显眼位置。然而，这里确实有不少漂亮且衣着暴露的女性公民，她们显然已从性奴役中退役，正想找任何感兴趣的英俊同胞公民来满足如今已根深蒂固的性欲。",
					App.UI.DOM.linkReplace("与熟女约会",
						`许多人都认出了你，很明显你几乎可以随意选择每一位退休的奴隶。你挑选了最漂亮的那位，与她亲热起来 ${him} 在众多仰慕者中亲热了一阵，直到你想带 ${him} 走到附近的长椅上，做着 ${him}. ${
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
				fragment.append("致力于苗条狂热。这里的商店种类繁多。有些商店，比如裁缝店，仅通过为娇小胸部与纤细臀部挑选的内衣，就暴露出它们对苗条奴隶的专注。这里还有大量签约的奴隶健身教练和奴隶营养师，因为许多买得起奴隶的公民在这方面需要帮助。",
					App.UI.DOM.linkReplace("巡视训练师",
						"You decide to put in an appearance and look around the trainers. They're very eager to show you around, of course, and have you seen looking around; your expertise in keeping slaves slender is well known. The most inspiring sight you're shown is a long row of slaves on treadmills, running as fast as their individual fitness can support. They do this nude, since none of them have boobs big enough to require support, offering the sight of a long row of cute butts covered in a sheen of feminine sweat."));
				break;
			case "Asset Expansionist":
				fragment.append(`专注于资产扩张主义。该地区的专注力不容忽视，即使在服装店里也是如此。许多出售的胸罩看起来像是工程奇迹与糟糕笑话的混合体，还有一些连衣裙如果不放在人体模型上展示，或由奴隶销售员穿戴的话，就显得很奇怪${girl}. 然后是起重机商店。 `,
					App.UI.DOM.linkReplace("在那里购物",
						`你决定去参观一下起重机展厅，看看那些没有足够奴隶来搬运货物的市民是如何被服务的。那些丰满胸部的奴隶销售员${girl}s向你展示了各式带轮起重机，当奴隶的乳房长得太大、难以承受时，它们可以帮忙托住 ${him}能够行走，而且 ${he}需要去某个地方。你有其他奴隶可以帮助处理这件事，而且你的公寓里还配备了机械辅助设备，但并不是每个人都这样。销售员${girl}两人一组工作，这样其中一人可以解开 ${his} 帐篷状的女式衬衫，并展示商品，配以 ${his}拥有巨大的乳房。`));
				break;
			case "Pastoralist":
				fragment.append(`专注于畜牧主义。挤奶大多在别处进行，因此这里的店铺是农场用品店和餐馆的奇特混合体。你可以在这里品尝各种冰淇淋、奶昔、果汁、奶酪、黄油和其他乳制品，所有产品都来自丰满奴隶的奶油人乳${girl}'的乳房。 ${
					V.seeDicks > 0
						? `这里还有各种奴隶美容产品和用‘另一个奴隶${girl}的乳汁’制成的食物和精液。` : ""} `,
				App.UI.DOM.linkReplace("巡视厨房",
					"餐馆非常渴望让你检查他们的设备和方法，并为你铺开红毯，带你四处参观。这里展示了各种旧世界的烹饪技艺：手工奶酪制作、由强壮奴隶手工搅拌的黄油、甜美的奶油蛋奶沙司和精致的法式奶油蛋奶饼，足以在世界任何甜点比赛中一争高下。这一切如此精致而平常，以至于很容易完全忘记，所有这些食物的基础——牛奶，其实都来自奴隶。"));
				break;
			case "Physical Idealist":
				fragment.append("致力于体魄理想主义。这里有补剂店和健身器材店，但都很小，挤在所有健身房之间的空隙里。这些是世界上最受光顾的健身房之一，因为体魄理想主义者不仅会锻炼，还非常倾向于在公共场合锻炼。",
					App.UI.DOM.linkReplace("练腿日",
						`它'都很正面，而唯一不成文的规矩是不要贬低他人，但那里's definitely competition. So when you step forward and get a complimentary day pass from one of the bubbly, permed slave${girl}接待员，你有观众。你股四头肌里的东西今天会成为话题，但你've got confidence. 你举起，收到尊敬的赞美和兄弟击掌。然后你轮到你去帮助他人，这是你的市民非常感激的荣誉。`));
				break;
			case "Chattel Religionist":
				if (typeof App !== "undefined" && App.Religion && typeof App.Religion.chapelSetting === "function") {
					fragment.append(App.Religion.chapelSetting());
					break;
				}
				fragment.append("致力于 Chattel 宗教主义。商店提供所有对新信仰的奴隶主有用的物品：当然包括适当的奴隶束缚装置和忏悔奴隶的服装，还有精致的精油和香料、蜡烛、长明灯以及其他宗教必需品。此外，还有矫正修道院，为那些有不听话奴隶的市民提供帮助。",
					App.UI.DOM.linkReplace("拜访修道院",
						`作为新信仰的领袖，你对这些修道院的访问权是毋庸置疑的，而它们的主人确实渴望你四处看看并给予你崇高的建议。一个只拥有一个或两个奴隶的普通市民往往需要帮助来维持 ${girl}s within the faith. The convents are severe houses of correction, and the sounds of prayer and penitence are omnipresent. In one nave, a slave prostrates ${himself} 在一幅宗教圣像前，以响亮而绝望的语调祈祷，同时 ${
							V.seeDicks === 0 || V.arcologies[0].FSGenderFundamentalist > 0
								? "一位身穿修女服饰的女子手持一根带有纹路的震动 dildo。"
								: V.seeDicks < 100
									? "futanari in nun's attire"
									: "一个身穿僧袍的男人"
						} fucks ${him}从背后无情地攻击。`));
				break;
			case "Roman Revivalist":
				fragment.append("致力于罗马复兴主义。由于论坛设在生态建筑群的广场上，这里的商店较少。这里有餐馆，从中飘出刺鼻的",
					App.UI.DOM.makeElement("span", "鱼酱", ["note"]),
					" 显得格外醒目，但大部分空间被火炕式浴场占据。浴场可免费进入，里面还设有各种由奴隶经营的摊铺。",
					App.UI.DOM.linkReplace("清洁身体",
						"一次惬意的罗马式浴场之旅既能洁净身体，也是一种社交体验。先由熟练的奴隶为你涂油，然后你以得体的裸体状态锻炼，再由另一名奴隶刮去皮肤上的油和污垢。接着，你穿过加热地板，经过一系列温度各异的浴池，最后来到一个宽敞而平等的大空间，许多新罗马的裸体公民正在那里分享当天的新闻。人们对你的到来感到惊讶，但也以伙伴情谊欢迎你，让你感到宾至如归。"));
				break;
			case "Aztec Revivalist":
				fragment.append("供奉阿兹特克复兴主义。这里有多家商店出售各种礼拜用具，从放血匕首到祭祀祭坛，有些甚至对公众开放使用。流在这里的任何血液都会汇入广场中央一处浅浅的倒影池中。",
					App.UI.DOM.linkReplace("献上贡品",
						"你决定向诸神献祭，取出你偏爱的放血用具。你将其划过手掌，看着鲜血开始流淌。你让几滴血落入池中，随后止住血流，一股愉悦的感觉涌遍全身。"));
				break;
			case "Egyptian Revivalist":
				fragment.append(`dedicated to Egyptian Revivalism. There are a bewildering multiplicity of shops here; ancient Egypt is wonderfully fertile of linen fashion, fine jewelry, perfumes, incense, and other luxury goods. Beautiful warm-skinned slave${girl}来自各个种族，手中拿着货物提供给路过的市民，而且他们似乎受到了良好的对待。 `,
					App.UI.DOM.linkReplace("到处逛逛",
						`You decide to tour the shops; 有这么多精美商品可供出售，它'可能有人's selling something that even you haven't heard of, and it's always good to see and be seen. The slave sales${girl}s are welcoming, and most are so well-trained that despite knowing who you are, they treat you with the same friendly courtesy that they offer everyone. They all offer you the peculiar straight-down curtsey that allows them to keep their necks straight, since they're all wearing gradually melting perfume cakes atop their hair, making them glisten with beguiling scent.`));
				break;
			case "Neo-Imperialist":
				fragment.append(`typical of your Neo-Imperial society. There is a nearly endless variety of shops here with an equally endless variety of goods; high-tech nano-fabrics and the latest fashions from what remains of the old world stand side-by-side with jewelry, slave collars, fine metal blades, and noodle shops. Bright neon signs light up every inch of every street corner, and guards with heavy battle armor painted in the colors of your house stand watch over shouting merchants and crowded stalls. It's like a medieval town square transported to the twenty-second century. Everyone here has something to sell, and at your appearance they almost immediately begin to clamor for your attention. `,
					App.UI.DOM.linkReplace("街头闲逛",
						"您花了一些时间寻找有趣的货物; someone at every stall insists that they have what you need, even before you know what you're looking for. The slave salesgirls immediately recognize you and all but grovel at your feet as you enter their shops, smelling of eloquent perfumes and skin that glistens beneath the neon glow of the streets. Despite how crowded this district is, people move to the side when you walk through, and many bow as you walk by with mumbles of hierarchical respect. In the end, you purchase a supposedly magical trinket from a street shaman and a particularly elegant nano-linen shirt from what used to be France and head home, the sights and sounds of your bustling new marketplace fading behind you."));
				break;
			case "Edo Revivalist":
				fragment.append("供奉江户复兴主义。这里的店铺装饰受到严格限制，因此",
					App.UI.DOM.makeElement("span", "榻榻米", ["note"]),
					"草席和纸隔断随处可见。这里还有俊美的",
					App.UI.DOM.makeElement("span", "清酒", ["note"]),
					" 提供传统礼仪的店铺和茶室，以及 ",
					App.UI.DOM.makeElement("span", "歌舞伎", ["note"]),
					" 上演传统表演的剧院，其情节与主题却颇具现代感。 ",
					App.UI.DOM.linkReplace("看场演出",
						"As soon as you enter a theater, the play stops, and refined slave attendants usher you forward to the place of honor. None of the citizens present resent the interruption; having you here is a great addition to the performance. The actors bow deeply to you and resume. The classical dance drama is almost impenetrable to outsiders, and the modernity of the characters and events would not be at all decipherable. Once you catch the thread, though, the richness of the allegory towards Free Cities personages and events is quite enjoyable."));
				break;
			case "Arabian Revivalist":
				fragment.append(`dedicated to Arabian Revivalism. The thriving mercantilism isn't limited to the slave markets, so many floors below; there are a bewildering variety of shops and stalls here, in no discernible order. Particolored cloth awnings, stacked goods, and bustling menial slaves constantly obscure your view, as pretty slave${girl}们兜售着奢侈品，竭尽全力吸引你的目光。 `,
					App.UI.DOM.linkReplace("光顾咖啡馆",
						"But you disappoint them, even though some of them artfully manage to fall out of their slinky silk garments as you pass. You look into a little coffeehouse, densely packed with citizens drinking the strong, hot beverage out of tiny china and discussing the news of the day. Coffeehouses are democratic sorts of places and you're welcomed with comradely warmth; 富有的市民挪动身子，挤得更紧了些，为你腾出空间，一杯冒着热气、几乎如午夜般漆黑的咖啡出现在你面前，仿佛凭空出现。"));
				break;
			case "Chinese Revivalist":
				fragment.append("供奉中华复兴主义。人类所拥有的最悠久的连续文化历史提供了如此丰富的素材，以至于这里的每家店铺都各具特色，没有两家是完全相同的。这里有书法学校和儒家书院，教导无知的市民如何融入其中。有商店并排出售传统疗法和最新的药理奇观。甚至还有武术学校。",
					App.UI.DOM.linkReplace("锻炼身体",
						`你望向其中一个。学生们正在锻炼，齐步完成一系列动作。老师认出了你，${
							V.PC.skill.warfare >= 100
								? "热情地邀请你加入。你的武艺众所周知，他并未失望。你对招式熟悉，能与他们无缝衔接。许久之后，当练习结束，学生们极度兴奋。很高兴发现他们的技艺高超的临时同学正是你。"
								: "给你一个充满怀疑和疑问的眼神，礼貌地询问你是否可以带着对自己的信任加入，全程没有说话。你点头，拿起表格，对它们有基本的熟悉感。他们'很困难，但你'能够体面地完成这项愉快的锻炼。"
						}`));
				break;
			case "Antebellum Revivalist":
				fragment.append("dedicated to Antebellum Revivalism. Red brick and white staff buildings neatly line either side of the cobblestone boulevard here. Cupolas, painted in vivid colors, crown the occasional gable and brilliantly reflect natural light filtering through the arcology'的墙壁。每家商店都印着's window are proud block letters that proclaim the highest quality of every imaginable type of goods, from home goods to the most perverted delights the Free Cities have to offer. The men, sporting canes or other sufficiently sophisticated attire, walk with dignity and convey a sense of mutual respect, if only for appearances. The scent of apple pie is wafting through the air from some unseen window.",
					App.UI.DOM.linkReplace("散散步",
						"You take a stroll down the boulevard, absorbing the sights. As you pass, gentlemen tip their hats and give polite bows. The ladies, if not overcome by hysteria, cover their faces with their fans, or give low curtsies. Before long, you'已受邀参加十余场舞会和数场晚宴盛会，但不得不婉言谢绝。你'还有重要事务要处理——至少你是这么告诉他们的——随后继续前行。"),
					App.UI.DOM.linkReplace("吃块派",
						"你循着那美妙的香味，走了一小段路后，在某个角落发现了一家不起眼的面包店。柜台后站着一位年长的美丽女奴，身穿沾满面粉的围裙。她微笑着礼貌地向你问好。片刻之后，她认出了你是谁，脸颊泛起深深的红晕。她紧张地请你品尝店里的任何东西。她已经掀起围裙，而你在找到香味的来源后，自顾自地拿了一块派，露出一个微笑，然后走出店门。这绝对是你吃过的最美味的派之一。"));
				break;
			case "Repopulationist":
				fragment.append(`dedicated to Repopulationism. The shops here offer a lovely mix of sex toys, fertility agents, maternity wear and furniture to fit even the biggest pregnancy. An attractive slave salesgirl with a huge belly is demonstrating the proper use of a swing designed to accommodate ${his} 刚刚显怀的女性市民增加的体重，以及她好奇的丈夫。 `,
					App.UI.DOM.linkReplace("试试秋千",
						`你等那对夫妇离开后，才走近那个倒霉的 ${girl} 和将手放在 ${his} 脆弱的中间。 ${He} 惊讶地发出吱吱声，然后 ${he} 意识到是谁在浏览 ${his} 玩具和中间的商品 ${his} 双腿。 ${
							V.PC.belly >= 5000
								? `Spreading ${his} legs, you find that ${he} 悬挂在恰到好处的高度，让你能舒适地插入 ${him}; or ${he} 本来会是这样的，要不是你自己圆滚滚的肚子正顶着 ${his} own. ${He} 请求你帮忙扶她下来，随后带你去看一系列专为固定……而设计的束带 ${girl} with ${his} belly dangling beneath ${him}. 对于怀着身孕、还想好好耕耘的奴隶主来说，这是完美的玩具 ${hisP} equally gravid chattel.`
								: V.PC.dick !== 0
									? `Spreading ${his} legs, you find that ${he} 悬挂在恰到好处的高度，让你能舒适地插入 ${him}.`
									: `挑选一根诱人的穿戴式假阳具，穿戴好，然后分开 ${his} legs, you find that ${he} 悬挂在恰到好处的高度，让你能舒适地插入 ${him}.`
						} Even better, the swing handles ${his} 重量，这样就不会闪到腰！`));
				break;
			case "Eugenics":
				fragment.append("致力于优生学。你清楚那些被引入你社会的人拥有关系，但你从未料到他们的联系竟然如此庞大！只要你能想象到的东西，这里都有店铺在贩卖；虽然价格高昂，但这里只出售最顶级的商品。许多熟悉的面孔带着他们最宠爱的奴隶在店铺前徘徊，一发现你，便立刻争先恐后地吸引你注意，试图博取你那宝贵的目光。");
				if (V.PC.preg > 20 && (V.PC.pregSource === SID.PC || V.PC.pregSource === SID.ELITE)) {
					fragment.append(App.UI.DOM.linkReplace("到处逛逛",
						`你决定在店铺间摇摇晃晃地穿行；这里摆满了琳琅满目的商品，说不定有人正售卖能满足你日益膨胀的欲望之物，而被注视与注视他人总是令人愉悦的，尤其是当你那因怀了精英之子而鼓胀的腹部在阳光下闪耀时。那些奴隶销售点${girl}s热情款待，几乎所有奴隶都训练得极为顺从，对你表现出社会精英应得的卑微与尊敬。她们向你屈膝行礼，裙摆随之扬起，露出被锁链和贞洁带束缚的私密部位，仿佛在邀请你审视她们的顺从与羞辱。你最终满载而归，手中提着一袋又一袋异域的美食与香甜的诱惑，还有一条贴身的连衣裙，完美地勾勒出你那因怀孕而肿胀的腹部，以及你那被束缚的羞耻与欲望。`));
				} else if (V.PC.title === 1) {
					fragment.append(App.UI.DOM.linkReplace("到处逛逛",
						`你决定在店铺间游荡；如此多的精美商品，说不定有谁在兜售足以勾起你挑剔目光的玩意儿，而且能看与被看，从来都是件好事。奴隶销售员${girl}们热情地迎上来，个个训练有素，对身为社会精英的你毕恭毕敬。她们纷纷行屈膝礼，裙摆被提起，露出那被贞操带紧紧束缚的私处，湿润的阴毛在带子下若隐若现，仿佛在向你示好。你最终带着几条精致的贞操带和一套令人惊艳的西装离开商店，迫不及待地想要在下一次社交聚会上，穿着它向所有人炫耀。`));
				} else {
					fragment.append(App.UI.DOM.linkReplace("到处逛逛",
						`你决定在商店之间游荡；有如此多精美的商品可供挑选，说不定有人正在兜售能勾起你挑剔目光的东西，而被注视与注视他人，始终都是件好事。那些奴隶销售${girl}们热情地迎上来，她们训练有素，待你犹如一位社会精英应得的待遇。她们纷纷向你行礼，裙摆轻轻提起，露出那被贞操带紧紧束缚的私处，那贞洁的象征在你眼前若隐若现，令人欲望翻涌。你最终带着几条华贵的贞操带、一袋诱人的美食，还有那条令人垂涎的连衣裙离开商店，迫不及待地想要在下一次社交聚会上，穿着它惊艳全场。`));
				}
				break;
			case "Hedonistic":
				fragment.append(`致力于享乐主义。这里的场所几乎全是餐馆，还额外夹杂着几家性用品店和大码服装店。空气中弥漫着诱人的香味，吸引你注意那些食品摊贩。大多数摊贩外面都有丰满、快活的奴隶${girl}们提供店内所售食物的免费样品。你浏览菜单时忍不住品尝样品。`,
					App.UI.DOM.linkReplace("进行更彻底的烹饪检查",
						"各家餐馆都迫不及待地想让你在众人面前大快朵颐，他们不惜一切代价在摆盘上精心设计。一道接一道，一家接一家，你尽情享受着他们能端出的最美味佳肴，想吃多少就吃多少，完全不用付钱。你努力克制自己不要吃得太过火，但到了最后一家餐厅时，你的衣服已经因为你那鼓胀如球的肚子而紧紧勒在身上，连一丝喘息的空间都没有。在你给出一堆热情洋溢的评价之后，你终于可以启程回家了。幸运的是，你居住的生态建筑里配备了大量自动人行道和自动扶梯，你只需悠闲地走着，就能被基础设施轻松地送回你那奢华的顶层公寓。"));
				break;
			case "Intellectual Dependency":
				fragment.append(`专为智力依赖而设。这些商店都只有一个共同点：它们极其吸引眼球，期望某个内心躁动、头脑空空的女奴会向 ${his} 位主人撒娇哀求，让主人买点东西好让 ${him} 停止吵闹。从极度暴露的服装，到便于使用的性玩具，任何头脑简单、一时兴起便想得到的奴隶所需之物，都在这里陈列得一清二楚；毫不意外，那间售卖复杂口塞的商店的生意也相当火爆。大多数商店的门前都站着奴隶推销员 ${girl}，他们一边挣扎着，一边试图展示那些商品，仿佛这些商品是他们身体的一部分，被强行展示给每一个路过的买家。`,
					App.UI.DOM.linkReplace("听一次推销",
						`你决定停下来，看一个人试一试 ${his} 最好出售震动的 dildo。这些玩具被设计成在被握住时自动开始震动，因此即使是最迟钝的奴隶 ${girl} 也能弄清楚如何使用它。当你知道你选中了一个赢家时 ${he} 抓起一个，立即因它启动而惊慌失措地把它扔进人群。完全不被笑声所动摇，${he} 又走向另一个，这次完全专注于不要被它吓到。 ${He} 站在那里，完全被……里扭动的阳具迷住了 ${his}手，直到另一个旁观者推了推${him}继续进行${his} advertising. Needless to say, yet another sex toy goes flying; this time, however, ${he} 追了上去，让人群清楚地看到了……的里面 ${his}在${his}明显兴奋。享受现在正在自慰的奴隶的表演，你挑选出几个来取悦自己的奴隶。`));
				break;
			case "Slave Professionalism":
				fragment.append("专为奴隶职业素养而设。这里的商店选择出奇地丰富，每家都旨在刺激好奇看客的感官与欲望。训练有素的奴隶常常能被人看到，他们跪伏在主人脚边，用湿滑的舌头舔舐主人的脚踝，寻找提升主人声誉和生活的各种方式。这条街的骄傲是一家由奴隶经营的按摩院，那里有生态建筑中一些最熟练的按摩师，他们的手指深入宾客的肌肉，抽搐着滑入宾客的肛门，用指节顶住宾客的前列腺，直到宾客的脊柱因快感而扭曲。",
					App.UI.DOM.linkReplace("去做按摩",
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
					fragment.append(App.UI.DOM.linkReplace("去参观一下", "当你浏览他们的商品时，越来越明显的是，你自己太矮了，实在用不上其中任何一件。"));
				}
				break;
			case "Statuesque Glorification":
				fragment.append("致力于“雕像般的荣耀”。这里的商店几乎全部专为高个子而设；没有一家商店对身高低于门槛的人哪怕有半点容忍。大多数店铺售卖专为高大顾客量身打造的服装，但也有几家出售专为更高人群量身定制的家具和家用电器，确保他们能在其中舒适地活动。然而，最引人注目的则是那座规模适中的室内游乐园，其设计不仅让高个子乘客能充分展现他们那令人艳羡的身高优势，更让那些因身高受限而无法乘坐的人心中涌起一股难以抑制的嫉妒与羞辱。");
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
				const isChapel = (decorationName === "Chattel Religionist" && typeof App !== "undefined" &&
					App.Religion && typeof App.Religion.chapelBuilt === "function");
				fragment.append(this._makeInternalUpgrade(
					isChapel ? "建造教堂（顶替奴隶宗教主义场所）" : `升级该区以吸引${FutureSocieties.displayAdj(FS)}场所。`,
					() => {
						this.type = decorationName;
						if (isChapel) { App.Religion.chapelBuilt(); }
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

		if (this.type === "Chattel Religionist" && typeof App !== "undefined" && App.Religion &&
			typeof App.Religion.chapelCellBody === "function") {
			fragment.append(App.Religion.chapelCellBody(this));
		}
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

	get className() { return "App.Arcology.Cell.Shop"; }
};
