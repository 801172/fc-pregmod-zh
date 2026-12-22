App.Facilities.Brothel.ads = function() {
	const div = document.createElement("div");

	App.UI.DOM.appendNewElement("h1", div, `${capFirstChar(V.brothelName)} 广告`, ['margin-bottom']);

	div.append(
		intro(),
		spending(),
		report(),
	);

	return div;

	function intro() {
		const div = App.UI.DOM.makeElement("div", null, ['scene-intro', 'margin-bottom']);
		const text = [];

		switch (V.brothelDecoration) {
			case "Roman Revivalist":
				text.push(`${capFirstChar(V.brothelName)} 被装饰成一座罗马妓院。酒吧提供点心，有人在后面演奏管乐器。`);
				break;
			case "Neo-Imperialist":
				text.push(`${capFirstChar(V.brothelName)} 被装饰成科技与传统无缝交融的场所。身穿紧身连体服和暴露纳米织物的奴隶，在光滑墙壁的辉光与飘动的封建旗帜下穿梭。`);
				break;
			case "Aztec Revivalist":
				text.push(`${capFirstChar(V.brothelName)}被装饰成阿兹特克风格，颂扬生育与自然。客户可以献出一点血来敬奉污秽女神，或在与自己选中的女孩结合前参加生育仪式。`);
				break;
			case "Egyptian Revivalist":
				text.push(`${capFirstChar(V.brothelName)}装饰成古埃及的生育神庙。顾客被请到流水旁的沙发上放松，以便奴隶们跳舞来引诱他们。`);
				break;
			case "Edo Revivalist":
				text.push(`${capFirstChar(V.brothelName)}的布置仿若江户时代的风月场所，以当时的标准来看也极为肮脏低俗。尽管如此，女孩们一般仍穿着衣物，直到将客人引至纸拉门后才脱去衣衫，然而即便如此，门帘上仍隐约映出她们在后方进行的种种肉欲活动，那些扭曲的影子仿佛在诱惑着门外的人，令人忍不住想要窥视那被遮掩的秘境。`);
				break;
			case "Arabian Revivalist":
				text.push(`${capFirstChar(V.brothelName)}被布置成阿拉伯奴隶市场，商品站在小平台上，价格清晰可见。顾客在做出决定并把女孩拖到帘子后面之前，被允许抚摸。`);
				break;
			case "Chinese Revivalist":
				text.push(`${capFirstChar(V.brothelName)}被布置成一家老式中国青楼，每个女孩各自在一间低矮的房间里待客。她们站在门外，一个接一个地把客人引进去。`);
				break;
			case "Chattel Religionist":
				text.push(`${capFirstChar(V.brothelName)} 被装饰为一个宗教场所。空气中弥漫着香料的气息，这里的奴隶即使在公共场合被虐待时，也保持着一种神圣的氛围。`);
				break;
			case "Degradationist":
				text.push(`${capFirstChar(V.brothelName)}被装饰成地牢的样子。装饰中用了大量黑色皮革和磨亮的钢材，供人挑选的奴隶大多被锁在床和墙上。`);
				break;
			case "Repopulationist":
				text.push(`${capFirstChar(V.brothelName)}干净整洁，铺满了柔软的沙发和椅子，供其怀孕的妓女们慵懒地躺卧，展示她们的身材。几个房间已经准备就绪，允许妓女在观众面前分娩。新鲜挤出的母乳随时可以取用。`);
				break;
			case "Eugenics":
				text.push(`${capFirstChar(V.brothelName)} 被装饰成一个俱乐部的样子。响亮的音乐正在播放，那些没有接待顾客的妓女正在舞台上脱衣舞表演。鼓励使用安全措施。真正的行动发生在几个专为社会精英保留的房间中，因为响亮的音乐掩盖了私人谈话。`);
				break;
			case "Asset Expansionist":
				text.push(`${capFirstChar(V.brothelName)}被装饰得像一个俱乐部。有大声的音乐在播放，没有顾客的妓女们在舞台上脱衣舞和钢管舞。`);
				break;
			case "Transformation Fetishist":
				text.push(`${capFirstChar(V.brothelName)} 是无菌且干净的。墙上的互动屏幕以临床细节列出妓女及其改造情况。`);
				break;
			case "Gender Radicalist":
				text.push(`${capFirstChar(V.brothelName)} 装饰得像旧世界的妓院。华丽的装饰包括情色摄影和色情雕像，描绘了人类性交的各种可能组合。`);
				break;
			case "Gender Fundamentalist":
				text.push(`${capFirstChar(V.brothelName)} 被装饰成一个旧世界妓院的样子。墙上的屏幕正在播放妓女的色情影片，每次性行为后都会显示价格。`);
				break;
			case "Physical Idealist":
				text.push(`${capFirstChar(V.brothelName)}被装饰得像一个俱乐部。有嘈杂的音乐在播放，没有顾客的妓女正在舞台上脱衣舞。这里弥漫着明显的汗水味，对脱衣舞者的肌肉和胸部同样重视。`);
				break;
			case "Subjugationist":
				text.push(`${capFirstChar(V.brothelName)} 经过装饰，以庆祝……的堕落 ${V.arcologies[0].FSSubjugationistRace} whores. The whores greet customers in stereotypical ${V.arcologies[0].FSSubjugationistRace} accents.`);
				break;
			case "Supremacist":
				text.push(`${capFirstChar(V.brothelName)}装饰得像旧世界的绅士俱乐部。墙上的画描绘了地球上每一个种族的堕落，除了${V.arcologies[0].FSSupremacistRace}人。`);
				break;
			case "Paternalist":
				text.push(`${capFirstChar(V.brothelName)} 被装饰成了一家普通的酒吧。妓女被鼓励与顾客一起喝一杯，先稍微了解对方，然后再回到私人房间。`);
				break;
			case "Maturity Preferentialist":
				text.push(`${capFirstChar(V.brothelName)} 装饰得像一家精致的酒吧。里面有一排坚固的无靠背吧台凳，正好适合一群令人垂涎的熟女坐在上面。`);
				break;
			case "Youth Preferentialist":
				text.push(`${capFirstChar(V.brothelName)}装饰得像旧世界的学生在春假时会去的那种酒吧。播放着肤浅的音乐，当妓女不接待顾客时，她们会跳舞并互相亲吻以吸引一些人。`);
				break;
			case "Body Purist":
				text.push(`${capFirstChar(V.brothelName)}的装潢仿照旧世界的妓院。奢华的装饰包括情色摄影和色情雕像，展现理想化的人体交合姿态。`);
				break;
			case "Slimness Enthusiast":
				text.push(`${capFirstChar(V.brothelName)} 装饰得像旧世界的妓院。华丽的装饰包括情色摄影和色情雕像，描绘了纤细少女般的身影嬉戏、跳舞和做爱。`);
				break;
			case "Pastoralist":
				text.push(`${capFirstChar(V.brothelName)} 被装饰成了一家乳制品店的样子。虽然它并不是真正的乳制品店，但这里对乳房和泌乳有着强烈的性暗示，所有的妓女都会自豪地展示自己的尺寸。`);
				break;
			case "Hedonistic":
				text.push(`${capFirstChar(V.brothelName)}舒适且布满柔软的沙发和椅子，供其肥胖的妓女在客户之间闲逛时使用 ${V.arcologies[0].FSHedonisticDecadenceResearch === 1 ?'and enjoy a plate of snacks':'并享用一大杯奴隶食物'}。新鲜烘焙食品的气味被泵入设施中，以掩盖汗水的气味。在客户上妓女选择的沙发上直接进行性交并不罕见，因为移动的精力通常太大。`);
				break;
			case "Intellectual Dependency":
				text.push(`${capFirstChar(V.brothelName)}装饰得像一个俱乐部。充满性张力的氛围让妓女们变得兴奋，她们互相亲吻。顾客被期望进来，挑选一个符合自己口味的bimbo，然后带她去享受一番。`);
				break;
			case "Slave Professionalism":
				text.push(`${capFirstChar(V.brothelName)} 装饰得像一家高级妓院。妓女们要迎接并引诱顾客与她们共度一个难忘的夜晚。`);
				break;
			case "Petite Admiration":
				text.push(`${capFirstChar(V.brothelName)}被装饰成一个旧世界妓院的样子。妓女们有个人的平台，供高个子顾客检查她们。`);
				break;
			case "Statuesque Glorification":
				text.push(`${capFirstChar(V.brothelName)}装饰得像旧世界的妓院。华丽的装饰以色情雕像为特色，描绘着高耸的人体交合的姿态。`);
				break;
		}

		if (V.brothelAdsSpending > 0) {
			text.push(`入口外的屏幕正在播放色情内容来为妓院做广告。`);

			if (V.brothelAdsOld === 1) {
				text.push(`特别出演的奴隶女演员全都是熟女。`);
			} else if (V.brothelAdsOld === -1) {
				text.push(`参演的奴隶女演员个个都年轻漂亮。`);
			} else if (V.brothelAdsOld === -2) {
				text.push(`特别出演的奴隶女演员全都是少女。`);
			} else if (V.brothelAdsOld === -3) {
				text.push(`特别出演的奴隶女演员全都是萝莉。`);
			} else {
				text.push(`特别出演的奴隶女演员年龄各异。`);
			}

			if (V.brothelAdsStacked === 1) {
				text.push(`许多弹跳的乳房和臀部`);
			} else if (V.brothelAdsStacked === -1) {
				text.push(`许多修剪过的乳房和匀称的臀部`);
			} else {
				text.push(`各种大小和形状的乳房和臀部`);
			}

			text.push(`正在展示，且`);

			if (V.brothelAdsImplanted === 1) {
				text.push(`其中大部分都通过植入物得到了增强。`);
			} else if (V.brothelAdsImplanted === -1) {
				text.push(`它们都是天然的。`);
			} else {
				text.push(`有些经过植入物强化。`);
			}

			if (V.seePreg) {
				if (V.brothelAdsPreg === 1) {
					text.push(`大多数奴隶的腹部紧实圆润。`);
				} else if (V.brothelAdsPreg === -1) {
					text.push(`大多数奴隶的腹部紧实平坦。`);
				} else {
					text.push(`部分奴隶怀孕了。`);
				}
			}

			if (V.brothelAdsModded === 1) {
				text.push(`全身上下都打了许多孔，并有许多纹身。`);
			} else if (V.brothelAdsModded === -1) {
				text.push(`身上没有任何纹身和穿孔。`);
			} else {
				text.push(`这些资产中有些有纹身和穿孔，有些则没有。`);
			}

			text.push(`广告中的奴隶们`);

			if (V.brothelAdsXX === 1) {
				text.push(`吸吮阴茎，并在他们的阴道和肛门中接受插入`);
			} else if (V.brothelAdsXX === -1) {
				text.push(`吸吮阴茎，同时被肛交，他们的阴茎四处摇晃`);
			} else {
				text.push(`吸吮阴茎和接受肛交，而那些有阴道的人也被在那里性交。`);
			}
		}

		div.append(text.join(' '));

		return div;
	}

	function spending() {
		const div = App.UI.DOM.makeElement("div", null, ['margin-bottom']);
		let text = [];
		const links = [];

		if (V.brothelAdsSpending >= 5000) {
			text.push(`基于这些场景的广告在 ${V.arcologies[0].name} 的各类媒体上持续播放，并且正在进行一项积极的促销活动，以推广你的妓女。`);
		} else if (V.brothelAdsSpending >= 4000) {
			text.push(`基于这些场景的广告持续在${V.arcologies[0].name}各地的媒体上投放。`);
		} else if (V.brothelAdsSpending >= 3000) {
			text.push(`基于这些场景的广告在${V.arcologies[0].name}各地的媒体上投放。`);
		} else if (V.brothelAdsSpending >= 2000) {
			text.push(`以这些场景为素材的广告会定期在穹顶都市媒体上投放。`);
		} else if (V.brothelAdsSpending >= 1000) {
			text.push(`以这些场景为素材的广告偶尔会在穹顶都市媒体上投放。`);
		} else {
			text.push(`${V.arcologies[0].name}拥有强大的内部媒体，可用于把顾客引进妓院。`);
		}
		App.Events.addNode(div, text, "p", "scene-intro");

		text = [];
		text.push(`你每周花费${cashFormatColor(V.brothelAdsSpending, true)}来宣传${V.brothelName}。`);

		if (V.lastWeeksCashIncome.brothelAds > 0) {
			text.push(`上周的广告使利润增加了${cashFormatColor(V.lastWeeksCashIncome.brothelAds)}${App.Entity.facilities.brothel.hostedSlaves() > 1 ? ` and increased business for your whores` : ``}, and cost ${cashFormatColor(V.lastWeeksCashExpenses.brothelAds)}.`);
		}

		App.Events.addNode(div, text);

		if (V.brothelAdsSpending >= 1000) {
			links.push(App.UI.DOM.link(`减少`, () => {
				V.brothelAdsSpending -= 1000;
				App.UI.reload();
			}));
		} else {
			links.push(App.UI.DOM.disabledLink(`Decrease`, [`最低要求已达到`]));
		}
		if (V.brothelAdsSpending < 5000) {
			links.push(App.UI.DOM.link(`增加`, () => {
				V.brothelAdsSpending += 1000;
				App.UI.reload();
			}));
		} else {
			links.push(App.UI.DOM.disabledLink(`Increase`, [`已达上限`]));
		}

		App.UI.DOM.appendNewElement("div", div, App.UI.DOM.generateLinksStrip(links), ['indent']);

		return div;
	}

	function report() {
		const div = document.createElement("div");

		App.UI.DOM.appendNewElement("h2", div, `广告活动`);
		App.UI.DOM.appendNewElement("div", div, App.Ads.report("brothel", true));

		return div;
	}
};
