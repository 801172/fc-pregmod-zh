App.Markets["低级罪犯"] = function() {
	const el = new DocumentFragment();
	let r = [];
	// mixed prisoners
	r.push(`你登上运输工具，前往城市边缘的一座小监狱；它从你的生态建筑脚下延伸出去，外观像旧世界的警察局。你抵达里面，一位可爱的接待员迎接你，问你这样的人为什么会来这种地方。寒暄过后，站长被叫来，很快就到了。“哟，没想到会在这儿见到你。来挑个罪犯，给他们一个不用当苦力的机会？”随后你被领进监狱更深处，来到囚犯区；大多数人看起来沮丧阴沉，但有些人抬头看发生了什么事。“你！过来！这个不错的——”`);
	r.push(`${V.PC.title === 1 ? 'gentleman' : 'lady'}`);
	r.push(`“想来看看，所以最好表现得规矩点！”站长喊道，把其中一名罪犯带到足够近、方便检查的位置。`);
	el.append(r.join(" "));
	el.append(App.Markets.purchaseFramework("低级罪犯", {sTitleSingular: "prisoner", sTitlePlural: "prisoners"}));
	return el;
};

App.Markets["帮派和走私者"] = function() {
	const el = new DocumentFragment();
	let r = [];
	/* males only, or females only if ${V.seeDicks} === 0 */
	App.UI.DOM.appendNewElement("p", el, `你登上运输车，前往自由城市边缘的一座大型灰色监狱，关于你到来的消息早已传遍。那座监狱阴森可怖，周围环绕着高耸的灰色混凝土围墙，墙顶盘绕着带电的铁丝网，电流在空气中噼啪作响。车辆停在一扇巨大的门前，控制大门的警卫熟练地操作着一块布满按钮和拉杆的控制面板，门缓缓打开，让车辆继续前行。“待在道路上，”他低声警告，语气中带着一丝不耐，这是他让司机继续前进前的最后一句话。围墙之外，是一排由无人机日夜值守的警卫塔，监视着每一个进入者的一举一动，让你清楚地明白，一旦你敢偏离道路，擅自离开队伍，等待你的将是什么。`);
	App.UI.DOM.appendNewElement("p", el, `道路尽头的目的地是一间车库。你刚一下车，不少于4名身着厚重装甲、腰侧挂着电棍的守卫便迎面而来，冰冷的金属盔甲在昏暗的灯光下泛着寒光。要不是他们开口说话，你几乎会把他们当成无人驾驶的无人机。“我们一直在等你，”他们的声音低沉而机械，“请跟我们来。我们这里收容着一些危险人物，需要确保你的安全。”你别无选择，只能接受他们的安排，缓缓踏入那扇厚重的铁门，空气中弥漫着机油、汗水与铁锈的气味，仿佛整个空间都在窥视着你的一举一动。`);

	r.push(`你进入时，映入眼帘的是一条灯光昏暗的混凝土走廊，随后它通向一座多层监狱，这座监狱把囚犯关在地下，以便最大程度地`);
	if ((V.PC.title === 0 || V.PC.boobs >= 1000 || V.PC.butt >= 3) && V.seeDicks > 0) {
		r.push(`部分，迎接你的是一阵冰雹般的口哨声、欢呼声和其他起哄声。`);
	} else {
		r.push(`part.`);
	}
	r.push(`你来到一座桥上，向下望去，看到其中的居民——那些正在聚在一起吃饭的重刑犯。某一刻，你看到一场斗殴爆发；一名装甲警卫迅速上前，用警棍招呼闹事者，伴随着一声响亮的电击声，让整个区域安静下来。在你这一层附近，你看到了更好的货色：那些会展示给有兴趣顾客的迷人囚犯。`);
	App.UI.DOM.appendNewElement("p", el, r.join(" "));
	r = [];
	r.push(`你终于到达了典狱长的办公室。“欢迎，`);
	r.push(`${V.PC.title === 1 ? 'Mister' : 'Miss'}`);
	r.push(`${V.PC.slaveSurname}。我从没想过我的监狱会变成做这种买卖的地方，但时道艰难。”他示意你坐到他对面的座位上，眼神中透着饥渴和贪婪，仿佛你就是他渴望已久的猎物。“不过，机会找上门时，我可不是会抱怨的人。”他舔了舔嘴唇，示意守卫带一批精选的货色来供你挑选，那些囚犯的皮肉在锁链下显得更加诱人。“我们这里关着些难缠的家伙，但如果你觉得能靠这些罪犯赚到钱，我们很乐意让你把他们从我们手上接走。”他用粗糙的手指摩挲着桌面上的血迹，像是在品尝某种美味。守卫带着一名准备出售的囚犯回来了，那囚犯被锁链紧紧束缚，身上布满伤痕，汗水和血水混合在一起，顺着他的身体缓缓流下。`);

	el.append(r.join(" "));
	el.append(App.Markets.purchaseFramework("帮派和走私者", {sTitleSingular: "prisoner", sTitlePlural: "prisoners"}));
	return el;
};

App.Markets["白领犯罪"] = function() {
	const el = new DocumentFragment();
	// mixed prisoners
	App.UI.DOM.appendNewElement("p", el, `你登上运输工具，前往一处看起来更像超大号度假屋、而非犯罪场所的地方。你进入建筑，来到一个狭小的房间，旁边有一个岗亭，立刻受到热情问候。“啊！我们一直在等你。请进。我们马上叫人引导你。”`);
	App.UI.DOM.appendNewElement("p", el, `你朝提示点了点头，进一步走入这座豪华建筑，看到一位衣着正式的向导，以及看起来像是监狱羁押区的地方。牢房——如果还能这么叫的话——宽敞而舒适，每间都配有电脑和电视。空气也经过调节以让他们舒适，旧世界古典音乐正在播放，以增添氛围。走过时，你看到囚犯们本身，有的懒洋洋地躺在床上，身上的皮肤在灯光下泛着油光，汗水顺着裸露的胸膛滑落，有的坐在电脑前，手指在键盘上快速敲击，指尖还沾着未干的精液，有的只是互相交谈，声音低沉而沙哑，夹杂着粗重的喘息和偶尔的呻吟。如果真有哪座监狱是你更愿意待的，那就是这里了。`);
	App.UI.DOM.appendNewElement("p", el, `你走进看守长的办公室，受到了应有的正式礼遇。"很高兴在我们的场所见到你。听说像你这样有名望的人要来，我做了适当的准备。"她端来一杯茶，同时带来了选好的货品供你随意观察。`);

	el.append(App.Markets.purchaseFramework("白领犯罪", {sTitleSingular: "prisoner", sTitlePlural: "prisoners"}));
	return el;
};

App.Markets["军事监狱"] = function() {
	const el = new DocumentFragment();
	let r = [];
	r.push(`你登上前往自由城郊外一处战俘拘留设施的运输车；鉴于此类设施关押的罪犯本身具有危险，这安排也算合理。司机提前用无线电通知说，你和另外几位有意向的人很快就会到达。你在场地边缘下车后，被驻守的警卫认出，他粗暴地拽着你的手臂，将你拖进一辆重装甲车辆，车门在你身后重重关上，金属撞击声让你一阵心悸。`);
	if (V.PC.career === "mercenary" || V.PC.career === "recruit") {
		r.push(`室内的景象勾起回忆，你完全`);
	} else {
		r.push(`尽管内部让你觉得自己像个囚犯，但你`);
	}
	r.push(`理解这种设计选择背后的理由。`);
	App.UI.DOM.appendNewElement("p", el, r.join(" "));
	App.UI.DOM.appendNewElement("p", el, `你到达监狱后，门打开，通向一个车库和另一扇门，明亮的灯光欢迎你来到此地。穿过那扇门，你会看到囚犯的住处，每间都被电网围栏围住，以确保你在查看这些囚犯时的人身安全。一名警卫走进来，请你跟着他，他带你穿过大厅去见监狱长。`);
	App.UI.DOM.appendNewElement("p", el, `你走进典狱长的住所，在他对面坐下，他先开了口。“啊，没想到会在这里遇到你这样的人。虽然我们关押着一些你能找到的最难对付的罪犯，但我相信以你的能力，一定能让他们派上大用场。”他得意地笑了笑，嘴角勾起一抹阴狠的弧度。“……或者通过角斗坑获得极大的娱乐，”他说着向手下示意，让他们把选好的货色带进来。那些被锁链束缚的囚犯被拖进来时，身上沾满血污和体液，皮肤因长期折磨而布满伤痕，他们的呻吟和挣扎声在房间里回荡，仿佛是某种残酷的前奏。`);

	el.append(App.Markets.purchaseFramework("军事监狱", {sTitleSingular: "prisoner", sTitlePlural: "prisoners"}));
	return el;
};

App.Markets["少年拘留"] = function() {
	const r = new SpacedTextAccumulator();
	// mixed prisoners
	r.push(`你登上交通工具，前往自由城郊外一座砖砌的小型少年拘留所。若不是那双层围栏上布满锋利的刀片刺网，你几乎会误以为这是一所普通的高中。尽管这座设施的原主人曾试图将其打造为一个康复中心，但资金的匮乏和不断增长的囚犯数量，最终使他们不得不接受一个更现实的方案——将这些孩子变成奴隶，以此来达到他们所谓的“康复”目标。`);
	if (V.PC.career === "hoodlum" || V.PC.career === "street urchin" || V.PC.career === "child prostitute") {
		r.push(`你暗自做好心理准备；你的一些街头朋友最终落到了这样的地方，要不是你的时来运转，你也很容易落到同样的境地。`);
	}
	r.toParagraph();
	r.push(`你走进设施的大厅，一位身穿狱警制服、神情严厉的壮硕女人迎接你。“很高兴你总能来探望，`);
	r.push(`${V.PC.title === 1 ? 'Mister' : 'Miss'}`);
	r.push(`${V.PC.slaveSurname}。感谢您的光临。我已经安排了几名需要额外管教的被拘留者在庭院里等候，这边请。"`);
	r.toParagraph();
	r.push(`走进庭院，你看到沥青地上画着用于体育活动的线条，因时间和磨损而褪色。一对破旧的篮球架和打着补丁的足球门框定了整个场景，而一群青少年${V.minimumSlaveAge < 13 ? " and preteens" : ""}在角落里转悠。看守吹了一声短促的哨子，让他们警觉起来，随后典狱长开始把他们一个接一个叫上前来，命令他们脱衣接受检查。`);
	r.toParagraph();

	const el = r.container();
	el.append(App.Markets.purchaseFramework("少年拘留", {sTitleSingular: "detainee", sTitlePlural: "detainees"}));
	return el;
};
