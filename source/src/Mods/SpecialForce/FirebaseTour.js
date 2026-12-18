// cSpell:ignore Ahhh

App.UI.firebaseTour = function() {
	const node = new DocumentFragment();
	let r = [];

	App.UI.DOM.appendNewElement("p", node, `你继续向公共区域走去，经过的士兵们各自随意地尊敬点头、敬礼或微微鞠躬。你经过简报区，部队的军官和军士们正围在规划桌和显示屏前商议即将到来的部署。`);

	r.push(`The commanders are`);
	if (V.SF.Target === "recruit") {
		r.push(`查看${V.SF.Lower}的潜在招募对象名单。主要是雇佣兵和旧世界士兵，他们可能愿意接受在生态建筑内就业和居住的提议，此外还有一些想在生活里寻求刺激的生态建筑公民。`);
	} else if (V.SF.Target === "secure") {
		r.push(`审阅通往穹顶城市的贸易路线图以及附近商业枢纽的地图，安排他们未来的部署，以最好地保护他们并促进商业和贸易。`);
	} else {
		r.push(`审阅着据报有上等物资战利品和潜在奴隶货源集中分布的定居点与地点的地图，为他们即将到来的突袭做准备。`);
	}
	App.Events.addParagraph(node, r);
	r = [];

	if (V.SF.ROE === "hold") {
		r.push(`已张贴有（且非常严格的）针对非公民居民使用武力的准则，禁止使用重型武器或进行无差别射击。`);
	} else if (V.SF.ROE === "limited") {
		r.push(`张贴了一些关于对非公民使用武力的准则，禁止无差别射击。`);
	} else {
		r.push(`关于使用武力的指南完全缺失在部署信息屏幕上。贴在屏幕上的便条，可能是士兵写的，上面写着："看到就干掉他们——比靶子练习更好！"另一张贴在上面的便条，来自上校，写着："别射杀那些漂亮的，你们这些蠢货，否则我会亲手杀了你们。她们值钱或好玩——你们这些傻瓜真的想和一个月大的库存交配吗？"`);
	}
	App.Events.addParagraph(node, r);
	r = [];

	if (V.SF.Regs === "strict") {
		r.push(`几个屏幕上醒目地显示着警告，说明将对在部署期间犯罪的士兵采取严厉的纪律处分程序。`);
	} else if (V.SF.Regs === "some") {
		r.push(`在几个屏幕上，有一些轻微的警告，涉及可能对在部署期间犯下特别严重罪行的士兵采取的温和纪律处分程序。`);
	} else {
		r.push(`所有屏幕上都没有关于纪律处分程序的警告或信息。在其中一块屏幕附近，有人拖来一个废纸篓，一名士兵还在上面贴了张纸条，写着：“用于旧世界的投诉与令状。”`);
	}
	App.Events.addParagraph(node, r);
	r = [];

	node.append(App.Mods.SF.fsIntegration.flavourText(90));

	r.push(
		`你到达了火力基地的公共区域，这里是酒吧、享乐场所、公共空间以及其他设施的聚集地，满足士兵们的需求，并为他们提供消磨空闲时间的地方，因为他们平时不与上层区域的市民交往，除了部署外也不会离开生态建筑。这里挤满了当前没有任务的士兵，当你走近时，他们恭敬地让到一旁，为你清出一条前行的路。`,
		App.Mods.SF.fsIntegration.flavourText(50),
		App.Mods.SF.fsIntegration.flavourText(5),
		App.Mods.SF.fsIntegration.flavourText(10),
	);

	r.push(`这些设施由士兵外出时俘获的卑微奴隶来提供服务。他们`);
	if (V.SF.Depravity <= 0.3 && V.SF.Colonel.Core === "kind") {
		r.push(`他们穿着朴素的连体服，戴着细窄的身份识别项圈，以便与士兵区分开来，神情顺从却并不恐惧。士兵们则在酒吧、桌旁的小团体中以及赌场里交际。可以看到许多人进出由他们所占有的性奴隶居住的窝棚。纵酒作乐的士兵们的笑声随时可闻。一小群一小群的奴隶在广场与附属于火力基地的简陋住所之间自由走动。`);
	} else if (V.SF.Depravity <= 0.6 && V.SF.Colonel.Core === "kind") {
		r.push(`上身赤裸，仅穿着实用的裤子和皮革项圈以区别于士兵，偶尔还会向士兵投去恐惧的目光。士兵们则在酒吧里社交，或围坐在桌旁成群结队，一边盯着经过的奴隶，一边猥亵地抚摸他们。许多人可以被看到进入或离开他们所拥有的性奴隶居住的密室，而他们往往只穿着部分衣物出来，有时甚至会拖着半裸的奴隶一同离开。`);
	} else if (V.SF.Depravity <= 0.9) {
		r.push(`她们上身裸露，只穿着实用的短裤和钢制项圈，以区别于士兵，经常向士兵投去恐惧的目光。士兵们自己则在酒吧里社交，或在桌边成群结队地聚集，当他们经过时，他们会盯着并重重地抚摸他们感兴趣的奴隶。许多人可以被看到进入或离开他们所获得的性奴居住的密室，而他们经常赤身裸体地出来，有时还会拉着赤裸的奴隶一起出来，在公共场合进行最后一次服务。一些士兵则醉醺醺地四处晃荡，或处于药物导致的昏沉状态中。`);
	} else if (V.SF.Depravity <= 1.2) {
		r.push(`赤裸上身，只穿着一条内衣和厚重的钢制项圈，与士兵们区分开来，经常向士兵们投去恐惧的目光。士兵们主要忙于性活动，将奴隶拉到长凳上，公开地猛烈地与他们发生关系。许多士兵东倒西歪，或躺在地上因药物和酒精滥用而昏昏欲睡。`);
	} else if (V.SF.Depravity >= 1.5 && (V.SF.Colonel.Core === "brazen" || V.SF.Colonel.Core !== "shell shocked")) {
		r.push(`赤裸着，戴着沉重的电击项圈以强迫服从。大多数人眼神狂乱，充满恐惧，或眼神呆滞，因精神崩溃而失去意识，还有许多人身上留有虐待的痕迹。很少有奴隶在这里长期停留，士兵们的变态快感导致了巨大的人员更替和“损坏”奴隶的流失。士兵们的极端放纵无处不在。醉醺醺的士兵们到处蹒跚，殴打那些太慢而无法避开他们的人。其他人则躺在地上，因大量药物滥用而失去知觉。有些人赤身裸体，将奴隶按在四处散落的长椅上，随心所欲地用他们的阴茎或个人 strapon 对他们进行强奸或肛交。在角落里，一些士兵情侣大声地做爱，发出愉悦的呻吟。`);
		const {
			heU, hisU, himU, girlU
		} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");
		if (random(1, 100) <= 50) {
			r.push(`在一旁，一群士兵粗暴地轮奸一名非常年轻的奴隶${girlU}，其中一名士兵整根没入${hisU}的屁股里，`);
			if (heU === "she") {
				r.push(`另一个人残酷地将一个带刺的 strapon 来回插入 ${hisU} 的阴道，第三个人`);
			} else {
				r.push(`and another`);
			}
			r.push(`他的阴茎被强行塞进${hisU}的喉咙里。奴隶${girlU}挣扎着并发出干呕声，渴望呼吸或解脱。`);
		} else if (random(1, 100) > 50) {
			r.push(`在一旁，一群士兵自顾自地咯咯笑着，轮流用沉重的警棍殴打一名非常年幼的奴隶${girlU}。从尖叫的奴隶身上能听到令人作呕的骨头碎裂声。`);
		} else if (random(1, 100) > 75) {
			r.push(`在另一边，仍有更多士兵围在一个用空箱子搭成的地上坑洞旁，赌奴隶角斗士的搏斗。随着其中一名斗士——一个非常年轻的奴隶${girlU}——跨骑在另一个身上，用一只沾满鲜血的弹药箱把${hisU}的脸砸烂，人群中爆发出醉醺醺的欢呼。当${heU}站起身来，因恐惧和肾上腺素而颤抖时，一名士兵大笑起来，朝${himU}扔去一枚小型燃烧弹，欢呼声顿时变成了咒骂，其他士兵纷纷跳开，躲避那个浑身着火、尖声惨叫的奴隶。`);
		} else {
			r.push(`士兵们拿自己的财产取乐时，痛苦尖叫和哭喊声在整个区域回荡。`);
		}
	}
	App.Events.addParagraph(node, r);
	r = [];

	node.append(App.Mods.SF.fsIntegration.flavourText(15));
	node.append(App.Mods.SF.fsIntegration.flavourText(20));
	node.append(App.Mods.SF.fsIntegration.flavourText(25));

	App.Events.addParagraph(node, [
		`公共区域中央堆着一堆补给箱，上面搭着一座帐篷——那是上校的私人王座兼开放式居所，这是她宁愿在士兵中间过极端生活、也不愿住在上层空荡荡的宿舍里的结果。帐篷上披着${V.SF.Lower}的“旗帜”，那是她的发明之一。四周散落着大量酒精、烈性毒品、衣物、电子设备、巨额现金、珠宝以及从外界劫掠来的贵金属。`
	]);

	const {
		heU, himU, hisU, girlU
	} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");
	r.push(`As you approach, The Colonel`);
	if (random(0, 100) <= 50) {
		r.push(`抬手致意并点了点头。她摊在沙发上，只穿着战斗服的背心和露指手套。她手里拿着一瓶几乎见底的烈酒，你能看到一个赤裸的奴隶${girlU}跪在她两腿之间的地板上。上校的双腿紧紧夹住${girlU}的头，逼着${girlU}为她服务，如果${heU}想喘口气的话。上校临近高潮，随后突然绷紧下半身，把${girlU}夹得更紧，她仰起头，在狂喜中达到了高潮。她长长地吐了口气，才终于放开${girlU}，重重地扇了${himU}一巴掌，吼着叫${himU}滚开。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`上校喝完了她的瓶子，把它扔到身后，然后靠在沙发上，双腿张开。你短暂地低头看了一眼，不由自主地习惯性地检查起来。她的阴毛完全消失，阴唇肥大，一个非常大而坚硬的阴蒂露在外面。兴奋产生的露珠清晰可见，从长期的经验来看，她会紧得像一个钳子。你将目光移回到她的脸上，发现她正对你露出微笑。"喜欢你看到的，${App.Mods.SF.ColonelStatus()}？" 她挥手示意周围的广场，"他们也是一样。但你不是来玩的。你是来谈生意的。所以，怎么了？"`);
	} else if (random(0, 100) > 50) {
		r.push(`一开始显然没有能力迎接你。她除了脚上的一只袜子外，其他都赤裸着，让你清楚地看到她健壮紧绷的身体摊在沙发上，双脚放在桌子上。她面朝下，处于被药物麻痹的昏昏欲睡状态，正躺在各种粉末和药丸中间。也许察觉到你的靠近，她的头突然猛地抬起，用模糊的、布满血丝的眼睛看着你。"对不起，${App.Mods.SF.ColonelStatus()}，"她含糊地说，擦了擦脸，虚弱地举起一只手，"等一下，我需要点东西来帮忙。漫长的该死的一夜。"她努力坐到沙发上，弯下腰对着桌子，大声地吸了一些桌上的白色粉末。"啊啊，真他妈的，"她喘着粗气说。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`她现在有力地摇了摇头，看着你，她的眼睛再次警觉而锐利。"这样就好，" 她说，靠在沙发上，再次给你展示了她的身材。"所以，${App.Mods.SF.ColonelStatus()}，" 她开始说道，"你来这里我们这个小俱乐部是有什么事吗？我相信你对我们在外面的处理方式感到满意吧？" 你点点头。"太好了，" 她笑着说，"我得说，有这样一个地方，拥有顶级装备，能出去玩乐而不必担心有人回来找我们，真是不错。真是他妈的好时光。" 她又笑了。"所以——我猜你是想要点什么？"`);
	} else if (random(0, 100) > 70 && V.SF.Depravity >= 1.5 && V.SF.Colonel.Core === "cruel") {
		r.push(`正一丝不挂地躺在沙发上放松，抬手向你打招呼。在她紧紧夹拢的双腿间，一个奴隶${girlU}正被迫为她舔舐。"嘿，${App.Mods.SF.ColonelStatus()}，怎么——"话未说完，她脸上掠过一阵疼痛。"该死的婊子！"她叫道，抽回双腿，一拳打在奴隶${girlU}的脸上。她把${girlU}推倒在地，跨坐在${himU}身上，然后开始殴打。上校有力的拳头一拳接一拳地砸碎${girlU}的脸，你听到一声又一声的碎裂声。她咬着牙嘶声道，每个字都伴随着一记凶狠的拳头。"我。他妈的。说过。多少。次。了。让你。管好。你他妈的。牙齿。别碰到。我他妈的。阴蒂！"她向后仰去，重重地呼出一口气。随后又俯下身，用有力的双手扼住${girlU}的脖子施加压力。她一言不发地加大力度，很快${girlU}开始发青，${heU}挣扎着想要吸气。最终${hisU}的挣扎渐渐变弱，然后终于停止。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`上校放松了她的握紧，然后擦了擦额头，抹去了她努力时的汗水。最后从${girlU}的身上站起来，靠回沙发上，把脚重新放回桌子上。"对不起，${App.Mods.SF.ColonelStatus()}，"她说着，耸了耸肩。"我们从外面带回来的很多女人都不明白她们必须表现得规矩一点。"她沮丧地摇了摇头，"现在我需要再找一个。但那不是你的问题——你来这里是为了谈生意。所以，怎么了？"`);
	} else {
		r.push(`正在用平板电脑查看她单位的详细信息，此时她上身裸露。你走近时，她抬起一只手打招呼。"嘿${App.Mods.SF.ColonelStatus()}，"她说，注意到你在看她的胸部。她笑了。"不错，对吧？但它们不是给你的，也不是给他们的。"她朝周围的广场比了个大拇指。"不过你下来肯定有原因。我能帮你什么吗？"`);
	}
	App.Events.addParagraph(node, r);
	r = [];

	App.Events.addParagraph(node, [
		App.Mods.SF.fsIntegration.flavourText(40),
		App.Mods.SF.fsIntegration.flavourText(200),
		App.Mods.SF.fsIntegration.flavourText(100),
	]);

	if (V.SF.Squad.Firebase === 10) {
		App.Events.addParagraph(node, [`在整个火力基地中都能听到风扇安静的低鸣，它们维持着那套更快、效率高得多的定制网络运行。`]);
	}

	App.UI.DOM.appendNewElement("h3", node, `Current facilities status`);
	App.Events.addParagraph(node, [
		App.Mods.SF.UnitText('firebase'),
		App.Mods.SF.UnitText('troop'),
		App.Mods.SF.fsIntegration.flavourText(30),
		App.Mods.SF.fsIntegration.flavourText(80),
		App.Mods.SF.fsIntegration.flavourText(85),
		App.Mods.SF.UnitText('Armoury'),
		App.Mods.SF.fsIntegration.flavourText(35),
		App.Mods.SF.UnitText('drugs'),
		App.Mods.SF.fsIntegration.flavourText(45),
		App.Mods.SF.UnitText('UAV'),
		App.Mods.SF.fsIntegration.flavourText(55),
	]);


	if (App.Mods.SF.unlocked.garage()) {
		App.UI.DOM.appendNewElement("h3", node, `Garage`);
		if (V.SF.Squad.AV+V.SF.Squad.TV > 0) {
			App.UI.DOM.appendNewElement("h3", node, `Vehicles`);
			r.push(
				App.Mods.SF.UnitText('AV'),
				App.Mods.SF.UnitText('TV')
			);
		}
		r.push(
			App.Mods.SF.UnitText('PGT'),
			App.Mods.SF.fsIntegration.flavourText(60),
			App.Mods.SF.fsIntegration.flavourText(65)
		);
	}
	App.Events.addParagraph(node, r);
	r = [];

	if (App.Mods.SF.unlocked.hangar()) {
		App.UI.DOM.appendNewElement("h3", node, `Hangar`);
		if (V.SF.Squad.AA+V.SF.Squad.TA > 0) {
			App.UI.DOM.appendNewElement("h3", node, `Airforce`);
			r.push(
				App.Mods.SF.UnitText('AA'),
				App.Mods.SF.UnitText('TA')
			);
		}
		r.push(
			App.Mods.SF.UnitText('SP'),
			App.Mods.SF.UnitText('GunS'),
			App.Mods.SF.fsIntegration.flavourText(70),
			App.Mods.SF.fsIntegration.flavourText(75),
		);
	}
	App.Events.addParagraph(node, r);
	r = [];

	if (App.Mods.SF.unlocked.launchBay()) {
		App.UI.DOM.appendNewElement("h3", node, `Launch Bay`);
		if (V.SF.Squad.Satellite > 0) {
			r.push(App.Mods.SF.UnitText('sat'));
			const t = new DocumentFragment();
			t.append("你 ", App.UI.DOM.makeElement("span", `cannot`, "red"), " 卫星发射后对其进行升级。");
			const inOrbit = V.SF.SatLaunched === 1;
			const link = App.UI.DOM.makeElement("div",
				App.UI.DOM.link(
					(inOrbit ? "Recall the satellite." : "把它送入地球同步轨道。"),
					() => {
						V.SF.SatLaunched = (inOrbit ? 0 : 1);
						App.UI.reload();
					},
					[],
					"",
					(inOrbit ? t : ``)
				)
			);
			r.push(link);
		}
		r.push(
			App.Mods.SF.UnitText('GR'),
			App.Mods.SF.UnitText('ms')
		);
		App.Events.addParagraph(node, r);
	}

	if (App.Mods.SF.unlocked.navalYard()) {
		App.UI.DOM.appendNewElement("h3", node, `Naval Yard`);
		App.Events.addParagraph(node, [
			App.Mods.SF.UnitText('AC'),
			App.Mods.SF.UnitText('Sub'),
			App.Mods.SF.UnitText('HAT'),
		]);
	}

	return node;
};
