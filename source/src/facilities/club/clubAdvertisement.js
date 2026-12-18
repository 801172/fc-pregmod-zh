App.Facilities.Club.ads = function() {
	const node = new DocumentFragment();
	let r = [];

	const clubNameCaps = capFirstChar(V.clubName);
	switch (V.clubDecoration) {
		case "Roman Revivalist":
			r.push(`${clubNameCaps}装饰得像罗马别墅的娱乐室。有大量白石、灰泥和陶土。`);
			break;
		case "Neo-Imperialist":
			r.push(`${clubNameCaps}是真正的帝国颓废殿堂。明亮的霓虹灯光在一群汗湿的身体上闪烁频闪，流线型音箱震响着合成音乐，带有你家族纹章的旗帜在无意识舞蹈的宁静上方飘扬。入口处守望的帝国骑士冷峻石像，与舞者酒神般的激情形成鲜明对比。`);
			break;
		case "Aztec Revivalist":
			r.push(`${clubNameCaps} 装饰着嵌在石灰墙中的黑曜石人像和巨大的橡木柱，给这座原本冰冷的建筑带来一种家的感觉。`);
			break;
		case "Egyptian Revivalist":
			r.push(`${clubNameCaps}装饰得像古埃及宫殿里的房间。有暖色石柱，还有长满水生植物的清澈水池。`);
			break;
		case "Edo Revivalist":
			r.push(`${clubNameCaps} 被布置成江户时代的剧场。这里可以观看日本传统艺术表演，不过晚上会有更现代的舞蹈。无论哪种情况，都有艺妓在场并且愿意服务。`);
			break;
		case "Arabian Revivalist":
			r.push(`${clubNameCaps}的设计类似阿拉伯宫殿中的开放式广场，中央设有用于色情舞蹈的高台。薄纱般的飘动帷幔在空间中翻涌，驱散着从二十来个水烟壶中滚滚涌出的麻醉烟雾。`);
			break;
		case "Chinese Revivalist":
			r.push(`${clubNameCaps}布置成一间旧式中国妓院。这里故意挤得满满当当，让亲近和热闹成为必需；体面人共坐一桌，他们的跟班则挤着找地方。`);
			break;
		case "Antebellum Revivalist":
			r.push(`${clubNameCaps}的设计像一座典雅的旧世界剧院，有一个用于卡巴莱表演的大舞台。空气中弥漫着雪茄烟雾和观众喧闹的喊叫声。`);
			break;
		case "Chattel Religionist":
			r.push(`${clubNameCaps}并非宗教场所，但看起来几乎像一座宗教场所。它干净整洁，自然光束倾泻而下，照亮神圣性奴们的身体。`);
			break;
		case "Degradationist":
			r.push(`${clubNameCaps}看起来有病态、放荡的外表。装饰是实用的，以便容易清洁，原因显而易见。许多顾客都带自己的奴隶来这里公开强奸。`);
			break;
		case "Repopulationist":
			r.push(`${clubNameCaps} 外观艳丽俗气。里面有许多深而柔软的椅子供怀孕的顾客和奴隶休息，墙边排列着显示大肚子女孩的屏幕。`);
			break;
		case "Eugenics":
			r.push(`${clubNameCaps}的外观俗艳。墙上排列着屏幕，劝阻未采取保护措施的奴隶性行为。真正的活动发生在几个为上层社会精英保留的专属房间里。`);
			break;
		case "Asset Expansionist":
			r.push(`${clubNameCaps} 看起来很花哨。有很多霓虹灯，到处都是屏幕，展示着大乳房和丰满的臀部。`);
			break;
		case "Transformation Fetishist":
			r.push(`${clubNameCaps}的外表非常浮夸。有很多霓虹灯，到处都是屏幕，展示着巨大的假乳房和塑料的吸精嘴唇。`);
			break;
		case "Gender Radicalist":
			r.push(`${clubNameCaps} 的外观十分浮夸。这里到处都是霓虹灯，屏幕上不断播放着阴茎插入各种想象得到的孔洞的特写镜头。`);
			break;
		case "Gender Fundamentalist":
			r.push(`${clubNameCaps}具有旧世界的外观，一种明显复古的氛围，令人回想起昔日文化的辉煌岁月。`);
			break;
		case "Physical Idealist":
			r.push(`${clubNameCaps}不是健身房，但闻起来像。舞蹈粗犷而充满竞争，饮料富含蛋白质。`);
			break;
		case "Supremacist":
			r.push(`${clubNameCaps}的装饰风格如同${V.arcologies[0].FSSupremacistRace}人旧日国度中的上流绅士俱乐部。`);
			break;
		case "Subjugationist":
			r.push(`${clubNameCaps}装饰得像旧大陆上流绅士俱乐部，那里偏爱${V.arcologies[0].FSSubjugationistRace}奴隶。`);
			break;
		case "Paternalist":
			r.push(`${clubNameCaps} 英俊且保养得当，甚至颇有浪漫气息。虽然这里的奴隶是性奴隶，但一切安排都在鼓励他们享受其中。`);
			break;
		case "Body Purist":
			r.push(`${clubNameCaps} 华丽迷人，装饰和陈设保持着时髦夜店风格的巅峰水准。音乐前卫，一切和每个人都优雅得体。`);
			break;
		case "Slimness Enthusiast":
			r.push(`${clubNameCaps} 明显俗艳，提供大量含糖饮料。音乐和装饰都带着十足的泡泡糖风格。`);
			break;
		case "Pastoralist":
			r.push(`${clubNameCaps}的装潢仿照边疆的混乱酒馆。酒水都是直接一口闷，还有一扇弹簧门，让恶徒们入场时能戏剧性地推开。`);
			break;
		case "Maturity Preferentialist":
			r.push(`${clubNameCaps}出人意料地优雅。音乐由传统舞曲的精制混音组成，让奴隶和市民有机会一起优美地跳舞。`);
			break;
		case "Youth Preferentialist":
			r.push(`${clubNameCaps} 震耳欲聋。明亮的灯光秀正在上演，断断续续地映出舞池中的场景。`);
			break;
		case "Hedonistic":
			r.push(`${clubNameCaps}的外观俗艳。舞池特别大，以容纳格外宽大的舞者，不过身体彼此摩擦仍是不可避免的。房间四周环绕着许多宽敞舒适的卡座，供疲惫的公民与他丰满的舞伴放松，还有种类繁多的油腻食物配酒水。`);
			if (V.arcologies[0].FSHedonisticDecadenceResearch === 1) {
				r.push(`成盘的食物免费供给奴隶食用`);
			} else {
				r.push(`隔间内设有喂食器，用来喂养疲惫的奴隶`);
			}
			r.push(`在她们被抚摸的时候。`);
			break;
		case "Intellectual Dependency":
			r.push(`${clubNameCaps} 明显俗艳花哨，奴隶们在里面走动很方便。舞蹈同样充满活力且性感，饮料甜腻。`);
			break;
		case "Slave Professionalism":
			r.push(`${clubNameCaps}装饰得像上流绅士俱乐部。这里是真正名妓施展技艺的地方。`);
			break;
		case "Petite Admiration":
			r.push(`${clubNameCaps}外观俗艳。舞池周围设有高台，这样即使最矮的奴隶也能被人群看到。`);
			break;
		case "Statuesque Glorification":
			r.push(`${clubNameCaps}有阶梯式布局。卡座和酒吧的位置俯瞰舞池，这样顾客即使坐着也能居高临下地看着跳舞的奴隶。`);
	}

	if (V.clubAdsSpending > 0) {
		r.push(`入口外的屏幕正在播放软色情音乐视频来宣传${V.clubName}。`);
		if (V.clubAdsOld === 1) {
			r.push(`特邀脱衣舞娘全是熟女。`);
		} else if (V.clubAdsOld === -1) {
			r.push(`主打脱衣舞娘都年轻漂亮。`);
		} else if (V.clubAdsOld === -2) {
			r.push(`特邀脱衣舞娘全是少女。`);
		} else if (V.clubAdsOld === -3) {
			r.push(`特邀脱衣舞娘全是萝莉。`);
		} else {
			r.push(`特邀脱衣舞娘年龄各异。`);
		}
		if (V.clubAdsStacked === 1) {
			r.push(`许多弹跳的乳房和臀部`);
		} else if (V.clubAdsStacked === -1) {
			r.push(`许多修剪过的乳房和匀称的臀部`);
		} else {
			r.push(`各种大小和形状的乳房和臀部`);
		}
		r.push(`are on display, and`);
		if (V.clubAdsImplanted === 1) {
			r.push(`其中大部分都通过植入物得到了增强。`);
		} else if (V.clubAdsImplanted === -1) {
			r.push(`它们都是天然的。`);
		} else {
			r.push(`有些经过植入物强化。`);
		}
		if (V.seePreg === 1) {
			if (V.clubAdsPreg === 1) {
				r.push(`大多数脱衣舞者的腹部紧实圆润。`);
			} else if (V.clubAdsPreg === -1) {
				r.push(`大多数脱衣舞者的腹部紧实平坦。`);
			} else {
				r.push(`一些脱衣舞女怀孕了。`);
			}
		}
		if (V.clubAdsModded === 1) {
			r.push(`全身上下都打了许多孔，并有许多纹身。`);
		} else if (V.clubAdsModded === -1) {
			r.push(`身上没有任何纹身和穿孔。`);
		} else {
			r.push(`这些资产中有些有纹身和穿孔，有些则没有。`);
		}
		r.push(`脱衣舞者迅速脱下衣服，展示身体`);
		if (V.clubAdsXX === 1) {
			r.push(`她们的阴蒂和肛门。`);
		} else if (V.clubAdsXX === -1) {
			r.push(`their assholes.`);
		} else {
			r.push(`their holes.`);
		}
	}

	if (V.clubAdsSpending >= 5000) {
		r.push(`以这些场景为基础的广告在${V.arcologies[0].name}各地的媒体上持续播放，而且一场积极的周边商品宣传活动正在开展，以推广你的俱乐部及其女孩们。`);
	} else if (V.clubAdsSpending >= 4000) {
		r.push(`基于这些场景的广告持续在${V.arcologies[0].name}各地的媒体上投放。`);
	} else if (V.clubAdsSpending >= 3000) {
		r.push(`基于这些场景的广告在${V.arcologies[0].name}各地的媒体上投放。`);
	} else if (V.clubAdsSpending >= 2000) {
		r.push(`以这些场景为素材的广告会定期在穹顶都市媒体上投放。`);
	} else if (V.clubAdsSpending >= 1000) {
		r.push(`以这些场景为素材的广告偶尔会在穹顶都市媒体上投放。`);
	} else {
		r.push(`${V.arcologies[0].name}拥有强大的内部媒体，可用于把客人引进俱乐部。`);
	}
	App.Events.addNode(node, r, "p", "scene-intro");

	App.Events.addNode(node, [`你每周花费${cashFormatColor(V.clubAdsSpending, true)}来宣传${V.clubName}。`]);

	const linkArray = [];
	if (V.clubAdsSpending >= 1000) {
		linkArray.push(App.UI.DOM.link(`Decrease`, () => {
			V.clubAdsSpending -= 1000;
			App.UI.reload();
		}));
	} else {
		linkArray.push(App.UI.DOM.disabledLink(`Decrease`, [`Minimum reached`]));
	}
	if (V.clubAdsSpending < 5000) {
		linkArray.push(App.UI.DOM.link(`Increase`, () => {
			V.clubAdsSpending += 1000;
			App.UI.reload();
		}));
	} else {
		linkArray.push(App.UI.DOM.disabledLink(`Increase`, [`Maximum reached`]));
	}


	App.UI.DOM.appendNewElement("div", node, App.UI.DOM.generateLinksStrip(linkArray), ['indent']);

	App.UI.DOM.appendNewElement("h2", node, `Design ${clubNameCaps} Ad Campaign`);

	App.UI.DOM.appendNewElement("div", node, `将替换相关的多样性加成`, "note");
	node.append(App.Ads.report("club", true));

	return node;
};
