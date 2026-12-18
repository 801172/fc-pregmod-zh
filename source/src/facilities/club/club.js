App.Facilities.Club.club = class Club extends App.Facilities.Facility {
	constructor() {
		const club = App.Entity.facilities.club;
		const decommissionHandler = () => {
			V.club = 0;
			V.clubDecoration = "standard";
			V.clubUpgradePDAs = 0;
			V.clubAdsSpending = 0;

			App.Arcology.cellUpgrade(V.building, App.Arcology.Cell.Shop, "Club", "Shops");
		};

		super(
			club,
			decommissionHandler,
		);

		V.nextButton = "Back to Main";
		V.nextLink = "Main";
		App.UI.StoryCaption.encyclopedia = "Club";
	}

	/** @returns {string} */
	get intro() {
		const text = [];

		text.push(this.facility.nameCaps, this.decorations);

		if (this.facility.hostedSlaves() > 2) {
			text.push(`${this.facility.nameCaps} 遍布着漂亮且爱调情的奴隶，他们在舞台上脱衣，端酒，跳舞。他们非常乐意在大庭广众之下为顾客口交，或公开手淫，还有一些小房间供他们进行更激烈的性行为。`);
		} else if (this.facility.hostedSlaves() > 0) {
			text.push(`有几名漂亮风骚的奴隶，在台上脱衣、端酒送饮、跳舞。她们非常乐意当众为顾客口交或手淫，还有小包间供她们进行更深入的性交时使用。`);
		} else if (S.DJ) {
			text.push(`${this.facility.nameCaps}正在正常经营，没有一批性奴隶来增添情趣。${S.DJ.slaveName}独自待在${V.clubName}，仅凭${getPronouns(S.DJ).himself}难有作为。`);
		} else {
			text.push(`${this.facility.nameCaps}正常营业，没有一群性奴来增添情趣。`);
		}

		if (V.clubAdsSpending > 0) {
			text.push(`入口外的屏幕正在播放软色情音乐视频来宣传${V.clubName}。`);

			if (V.clubAdsOld === 1) {
				text.push(`特邀脱衣舞娘全是熟女。`);
			} else if (V.clubAdsOld === -1) {
				text.push(`主打脱衣舞娘都年轻漂亮。`);
			} else if (V.clubAdsOld === -2) {
				text.push(`特邀脱衣舞娘全是少女。`);
			} else if (V.clubAdsOld === -3) {
				text.push(`特邀脱衣舞娘全是萝莉。`);
			} else {
				text.push(`特邀脱衣舞娘年龄各异。`);
			}

			if (V.clubAdsStacked === 1) {
				text.push(`许多弹跳的乳房和臀部`);
			} else if (V.clubAdsStacked === -1) {
				text.push(`许多修剪过的乳房和匀称的臀部`);
			} else {
				text.push(`各种大小和形状的乳房和臀部`);
			}

			text.push(`are on display, and`);

			if (V.clubAdsImplanted === 1) {
				text.push(`其中大部分都通过植入物得到了增强。`);
			} else if (V.clubAdsImplanted === -1) {
				text.push(`它们都是天然的。`);
			} else {
				text.push(`有些经过植入物强化。`);
			}

			if (V.seePreg) {
				if (V.clubAdsPreg === 1) {
					text.push(`大多数脱衣舞者的腹部紧实圆润。`);
				} else if (V.clubAdsPreg === -1) {
					text.push(`大多数脱衣舞者的腹部紧实平坦。`);
				} else {
					text.push(`一些脱衣舞女怀孕了。`);
				}
			}

			if (V.clubAdsModded === 1) {
				text.push(`全身上下都打了许多孔，并有许多纹身。`);
			} else if (V.clubAdsModded === -1) {
				text.push(`身上没有任何纹身和穿孔。`);
			} else {
				text.push(`这些资产中有些有纹身和穿孔，有些则没有。`);
			}

			text.push(`脱衣舞者迅速脱下衣服，展示身体`);

			if (V.clubAdsXX === 1) {
				text.push(`她们的阴蒂和肛门。`);
			} else if (V.clubAdsXX === -1) {
				text.push(`their assholes.`);
			} else {
				text.push(`their holes.`);
			}

			text.push(`广告在整个生态建筑中展示。`);

			if (V.clubAdsXX === 1 && V.clubAdsImplanted === 1 && V.clubAdsStacked === 1) {
				text.push(`因此, ${V.clubName} 被称为与之共度狂欢之夜的地方 ${V.clubAdsPreg === 1 ? `pregnant ` : ``}bimbos.`);
			} else if (V.clubAdsXX === 1 && V.clubAdsOld === 1) {
				text.push(`因此, ${V.clubName} 被称为与之共度狂欢之夜的地方 ${V.clubAdsPreg === 1 ? `pregnant ` : ``}MILFs.`);
			} else if (V.clubAdsXX === 1 && V.clubAdsOld === -3) {
				text.push(`因此, ${V.clubName} 被称为与之共度狂欢之夜的地方 ${V.clubAdsPreg === 1 ? `pregnant ` : ``}${V.clubAdsStacked === 1 ? `oppai ` : ``}lolis.`);
			} else if (V.clubAdsXX === 1 && V.clubAdsPreg === 1) {
				text.push(`因此，${V.clubName}被称为与怀孕妓女一起狂欢的绝佳场所。`);
			} else if (V.clubAdsXX === -1 && V.clubAdsStacked === 1) {
				text.push(`因此，${V.clubName} 以能与人妖彻夜狂欢而闻名。`);
			} else if (V.clubAdsXX === -1 && V.clubAdsStacked === -1) {
				text.push(`因此，${V.clubName} 以能与伪娘彻夜狂欢而闻名。`);
			}
		}

		if (this.facility.hostedSlaves() > 2) {
			switch (V.clubDecoration) {
				case "Chattel Religionist":
					text.push(`从其中一间私人房间里，可以听到祈祷声夹杂着皮革拍打肉体之声。`);
					break;
				case "Degradationist":
					text.push(`从其中一间私密房间里可以听到痛苦的尖叫声。`);
					break;
				case "Repopulationist":
					text.push(`一间私人房间内传来湿漉漉的拍打声，那是非常丰满的乳房进行哺乳式性交时发出的声音。偶尔还能听到一间专门为客人设计的房间中传来哭泣声，那里是供客人在奴隶分娩时进行肛交的地方。`);
					break;
				case "Eugenics":
					text.push(`从一间受限房间里传出轻微的窃窃私语声。`);
					break;
				case "Asset Expansionist":
					text.push(`一间私人房间内传来湿漉漉的拍打声，那是非常丰满的乳房进行哺乳式性交时发出的声音。`);
					break;
				case "Transformation Fetishist":
					text.push(`从其中一个私人房间传来湿漉漉的拍打声，这种声音是用非常大的假乳房进行乳房性交时发出的。`);
					break;
				case "Gender Radicalist":
					text.push(`私人房间中传来的不适的呻吟声表明，里面的奴隶正在艰难地接受一个巨大无比的 cock 插入他们紧绷的屁股。`);
					break;
				case "Gender Fundamentalist":
					text.push(`可以从其中一个私人房间中听到明显的剧烈阴道性交的声音。`);
					break;
				case "Physical Idealist":
					text.push(`从其中一间包间里可以听到野兽般的咕哝声。`);
					break;
				case "Supremacist":
				case "Subjugationist":
					text.push(`从一间包间里传出殴打声，间或夹杂着绝望的哀求。`);
					break;
				case "Paternalist":
					text.push(`可以听到一个奴隶经历真实高潮的明显声音，从其中一个私人房间传来。`);
					break;
				case "Body Purist":
					text.push(`从一间私人房间中，可以听到奴隶在高潮时努力保持安静的微弱但 unmistakable 的声音。`);
					break;
				case "Slimness Enthusiast":
					text.push(`从私人房间中传来一声尖锐的高潮声，虽然微弱但毫无疑问。`);
					break;
				case "Pastoralist":
					text.push(`从其中一间私人房间里能听到微弱的喷涌声。`);
					break;
				case "Roman Revivalist":
					text.push(`从一间包房里能听到商务会议的声音；偶尔传来的呻吟声表明，商人们正同时享用两名女仆。`);
					break;
				case "Aztec Revivalist":
					text.push(`一声沉闷的 ${FutureSocieties.isActive('FSPaternalist') ? `moan` : `scream`}，随后液体轻轻滴落在石地板上的声音，昭示着这栋建筑里正在发生的事。`);
					break;
				case "Egyptian Revivalist":
					text.push(`熏香的气味和性爱的声音正从包间里飘出来。`);
					break;
				case "Arabian Revivalist":
					text.push(`从一间包间里隐约传来多名奴隶取悦一名客人的声音。`);
					break;
				case "Edo Revivalist":
				case "Antebellum Revivalist":
				case "Chinese Revivalist":
					text.push(`从一间私人房间中，可以听到奴隶在高潮时努力保持安静的微弱但 unmistakable 的声音。`);
					break;
				case "Maturity Preferentialist":
					text.push(`从其中一间包间里可以隐约听到一名见多识广的奴隶在炫耀自己的经验。`);
					break;
				case "Youth Preferentialist":
					text.push(`从私人房间中传来一声尖锐的高潮声，虽然微弱但毫无疑问。`);
					break;
				case "Hedonistic":
					text.push(`可以听到私人房间中传来肥胖身体在交配时互相喂食的声音。`);
					break;
				case "Intellectual Dependency":
					text.push(`从一间私人房间里传出过度兴奋的荡妇的声音。`);
					break;
				case "Slave Professionalism":
					text.push(`从一间私人房间里传出过度兴奋的顾客的声音。`);
					break;
				case "Petite Admiration":
					text.push(`可以听到其中一间私人房间里传来奴隶口交的微弱声响。`);
					break;
				case "Statuesque Glorification":
					text.push(`从一间私人包间里隐约传来顾客将奴隶撞向墙壁的闷响回声。`);
					break;
				default:
					text.push(`从私人房间中传来一声尖锐的高潮声，虽然微弱但毫无疑问。`);
					break;
			}
		}

		return text.join(' ');
	}

	/** @returns {string} */
	get decorations() {
		/** @type {FC.Facilities.Decoration} */
		const FS = {
			"Roman Revivalist": `装饰得像罗马别墅的娱乐室。有很多白色石材、灰泥和赤陶。`,
			"Neo-Imperialist": `是一座名副其实的帝国颓废圣殿。明亮霓虹灯的光芒在一群汗湿的躯体上闪烁频闪，流线型音箱轰鸣着合成音乐，饰有你家族纹章的旗帜在无意识舞蹈的宁静上方飘动。入口处肃然守望的帝国骑士石像，与舞者酒神般的狂热形成鲜明对比。`,
			"Aztec Revivalist": `装饰着嵌在石灰墙中的黑曜石人像和巨大的橡木柱，给原本冰冷的建筑带来一种温馨的感觉。`,
			"Egyptian Revivalist": `装饰得像古埃及宫殿中的一间屋子。有温润石料的柱子，以及长满水生植物的清澈水池。`,
			"Edo Revivalist": `布置成江户时代的剧场。这里可以观看日本传统艺术表演，不过晚上会有更现代的舞蹈。无论哪种情况，艺妓都在场且乐于服务。`,
			"Arabian Revivalist": `设计得像阿拉伯宫殿中的开放广场，中央有一个高台用于色情舞蹈。轻薄飘动的帷幔在空间中翻涌，驱散着从二十来个水烟壶中滚滚冒出的麻醉烟雾。`,
			"Chinese Revivalist": `布置成旧式中国青楼。这里刻意安排得拥挤不堪，让亲近和热闹成为必需；显要市民共坐一桌，而他们的随从则挤来挤去争抢空间。`,
			"Antebellum Revivalist": `设计得像一座气派的旧世界剧院，有一个用于卡巴莱表演的大舞台。空气中弥漫着雪茄烟雾和观众喧闹的呼喊。`,
			"Chattel Religionist": `不是宗教场所，但看起来几乎像一座。干净而规整，自然光束洒落下来，照亮神圣性奴们的身体。`,
			"Degradationist": `具有淫秽、放荡的外表。装饰实用，便于清洁，原因显而易见。许多顾客都带着自己的奴隶来这里公开强奸。`,
			"Repopulationist": `外观俗艳华丽。里面有许多宽大柔软的椅子供怀孕的顾客和奴隶休息，墙边排列着显示大肚女孩的屏幕。`,
			"Eugenics": `外观俗艳。墙上排列着屏幕，劝阻奴隶进行无保护性行为。真正的活动发生在为社会中顶尖人物保留的几个专属房间里。`,
			"Asset Expansionist": `看起来花里胡哨的。这里有很多霓虹灯，到处都是屏幕，展示着大胸和丰满的屁股。`,
			"Transformation Fetishist": `外观华丽。有很多霓虹灯，到处都是屏幕，展示着巨大的假乳房和塑料的吸精嘴唇。`,
			"Gender Radicalist": `看起来很花哨。有很多霓虹灯，到处都是屏幕，显示着阴茎插入各种想象得到的孔洞的特写画面。`,
			"Gender Fundamentalist": `有着旧世界的外观，一种明显复古的氛围，让人回想起过去文化的辉煌岁月。`,
			"Physical Idealist": `不是健身房，但闻起来像。舞蹈粗野而富有竞争性，饮料富含蛋白质。`,
			"Supremacist": `装饰得像${V.arcologies[0].FSSupremacistRace}人旧日故国的上流绅士俱乐部。`,
			"Subjugationist": `装饰得像旧时国家的上流绅士俱乐部，那里偏爱${V.arcologies[0].FSSubjugationistRace}奴隶。`,
			"Paternalist": `漂亮且维护良好，甚至颇有浪漫气息。虽然这里的奴隶是性奴，但一切设施都是为了鼓励他们享受其中。`,
			"Pastoralist": `装饰得像边疆的混乱酒馆。酒水都是直接端上来的，还有一扇弹簧门，让坏男人进门时可以戏剧性地推开。`,
			"Maturity Preferentialist": `出乎意料地优雅。音乐由传统舞曲的精致混音组成，让奴隶和市民有机会一起优美地共舞。`,
			"Youth Preferentialist": `震耳欲聋。明亮的灯光秀正在上演，断断续续地映出舞池中的场景。`,
			"Body Purist": `华丽迷人，装饰并保持着最时髦的夜店风格。音乐前卫，一切和每个人都优雅得体。`,
			"Slimness Enthusiast": `明显俗艳，提供大量含糖饮料。音乐和装饰都带着十足的泡泡糖风格。`,
			"Hedonistic": `外观俗艳。舞池格外大，以容纳体型格外宽大的舞者，不过身体相互摩擦在所难免。许多宽敞舒适的卡座环绕房间，供疲惫的市民与他丰腴的舞伴一起放松，还有种类丰富的油腻食物配着酒水。${V.arcologies[0].FSHedonisticDecadenceResearch === 1 ? `Platters of food are complementary for feeding slaves` : `Feeders are available in the booths to feed tired slaves`} while they get fondled.`,
			"Intellectual Dependency": `明显俗艳，奴隶们可以轻松走动。舞蹈同样充满活力且性感，饮料则甜腻可口。`,
			"Slave Professionalism": `装饰得像上流绅士俱乐部。真正的高级交际花正是在这里施展技艺。`,
			"Petite Admiration": `外观俗艳。舞池周围环绕着抬高平台，这样即使最矮的奴隶也能被人群看到。`,
			"Statuesque Glorification": `呈阶梯式布局。卡座和吧台的位置俯瞰舞池，因此顾客即使坐着也能居高临下地观看跳舞的奴隶。`,
			"standard": `布置得简单直接。有供饮酒的吧台、供女奴跳舞的舞池，以及供奴隶性交的包间。`,
		};

		const res = FS[V.clubDecoration];

		if (!res) {
			throw new Error(`在 decorations() 中发现未知的 V.clubDecoration 值 '${V.clubDecoration}'。`);
		}

		return res;
	}

	/** @returns {FC.Facilities.Expand} */
	get expand() {
		return {
			desc: `从 ${V.clubName} 有房间支持奴隶在作为俱乐部妓女工作时使用。它们可以支持 ${num(V.club)} 名奴隶。那里 ${this.facility.hostedSlaves() === 1 ?`is currently ${num(this.facility.hostedSlaves())} slave` : `are currently ${num(this.facility.hostedSlaves())} slaves`} serving in ${V.clubName
			}.`,
			removeSlave: "serve the public",
		};
	}

	/** @returns {FC.IUpgrade[]} */
	get upgrades() {
		return [
			{
				property: "clubUpgradePDAs",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `房间是标准的。`,
						link: `为她们配备掌上电脑，帮助你的招募员`,
						cost: 10000 * V.upgradeMultiplierArcology * V.HackingSkillMultiplier,
						handler: () => V.PC.skill.engineering += 0.1,
						notes: [`将增加维护费用`],
					},
					{
						value: 1,
						text: `${this.facility.nameCaps}已接入不起眼的个人数据助理，让你的娼妓可以把可奴役之人的线索传递给你的招募者。`,
					},
				],
			},
		];
	}

	/** @returns {FC.Facilities.Rule[]} */
	get rules() {
		return [
			{
				property: "DJignoresFlaws",
				prereqs: [
					!!S.DJ,
				],
				options: [
					{
						get text() {
							return `${S.DJ.slaveName} 将尝试修复 ${V.clubName} 的妓女身上的缺陷。`;
						},
						link: `Fix flaws`,
						value: 0,
					},
					{
						get text() {
							return `${S.DJ.slaveName} 已被指示忽略 ${V.clubName} 的妓女的缺陷。`;
						},
						link: `Ignore flaws`,
						value: 1,
					},
				],
			},
			{
				property: "DJnoSex",
				prereqs: [
					!!S.DJ,
				],
				options: [
					{
						get text() {
							const {he, him} = getPronouns(S.DJ);
							return `${S.DJ.slaveName} 将会在 ${he} 没有足够的 slut 为 ${him} 服务时，把事情搞砸。`;
						},
						link: `Serve clients`,
						value: 0,
					},
					{
						get text() {
							const {he, himself} = getPronouns(S.DJ);
							return `${S.DJ.slaveName} 即使 ${he} 有时间，也不会在 ${himself} 面前表现得像个荡妇。`;
						},
						link: `Don't serve clients`,
						value: 1,
					},
				],
			},
		];
	}

	/** @returns {HTMLDivElement} */
	get stats() {
		return App.UI.DOM.makeElement("div", App.Facilities.Club.Stats(true));
	}

	get ads() {
		const div = document.createElement("div");

		if (V.clubAdsSpending > 0) {
			div.append(`${this.facility.nameCaps} 是当前广告宣传活动的对象。`);
		} else {
			div.append(`${this.facility.nameCaps} 没有被宣传。`);
		}

		App.UI.DOM.appendNewElement("div", div, App.UI.DOM.passageLink(`Manage club advertisements`, "Club Advertisement", () => {
			V.nextLink = passage();
			V.nextButton = "Back";
		}), ["indent"]);

		return div;
	}
};
