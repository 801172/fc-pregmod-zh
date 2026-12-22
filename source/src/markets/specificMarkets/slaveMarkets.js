App.Markets.heap = function() {
	const el = new DocumentFragment();
	let r = [];
	r.push(`你来到生态建筑广场旁的奴隶市场。亲自验货总是更可取。`);
	r.push(`你正处在奴隶市场的一个角落，这里被称为"肉堆"，某种程度上是破碎奴隶的倾销地。无论是脑死亡、药物过量、昏迷，还是其他任何情况，这个市场都愿意买卖这些奴隶。大多数有价值的奴隶已经被制药公司挑走用于药物测试，剩下的几乎只是些植物人，但仍有少数人仅存有足够意识，只要稍加努力就能作为奴隶获利。你应当预期这里只会有最差的品质，不过如果你看中了什么，价格会相当低廉。`);

	let heap = jsRandom(1, 4);
	if (heap === 1) {
		r.push(`“想找个温暖的身体当家具用？或者当作装饰性的活体雕塑？我们这里有你要的！”`);
	} else if (heap === 2) {
		r.push(`“我保证他们都活着，也许不健康，但活着。嗯，除了那一个；别管那一个就行。”`);
	} else if (heap === 3) {
		r.push(`“我们请求你不要将这件商品用于器官摘取；我们有很多无功能的器官可供此类用途。”`);
	} else {
		r.push(`“如果你想找具身体来做些不可言说的事，那你来对地方了！不过这一批勉强才算受奴隶法约束。”`);
	}
	el.append(r.join(" "));
	el.append(App.Markets.purchaseFramework("heap"));
	return el;
};

App.Markets.wetware = function() {
	const el = new DocumentFragment();
	let r = [];
	const {heU, hisU} = getNonlocalPronouns(V.seeDicks).appendSuffix('U');
	r.push(`你身处奴隶市场中由科学家和程序员占据的角落，他们是通过消除一切外部刺激，并让奴隶接受模拟性爱与职业训练的非人道方案来完善奴隶技能的先驱。尽管这些奴隶的身体已经残破不堪，但可以保证他们聪慧、熟练，并接受过多种工作的训练。如果你愿意进行大范围的修复${(V.bodyswapAnnounced) ?`, or have a spare body ready` : ``}，这些奴隶在你的巨型建筑中几乎任何岗位上都有很高的潜力。`);

	let wetware = jsRandom(1, 4);
	if (wetware === 1) {
		r.push(`刚经过一位科学家，你能看到`);
		if (V.seeExtreme === 1) {
			r.push(`limbless`);
		}
		r.push(`一名奴隶正从装满液体的罐子中被取出，头上戴着一顶古怪的头盔。当技术人员取下装置时，这名奴隶开始惊慌，因为${heU}被从${hisU}的虚拟生活中拖出，并意识到${hisU}的身体究竟发生了什么。`);
	} else if (wetware === 2) {
		r.push(`一位科学家转向你，说道：“我几乎有点羡慕那些硬件。它们相信自己一生都拥有充实的职业生涯、充满爱的家庭和有意义的人际关系。老实说，如果精神印记过程对人体不是那么具有破坏性的话，我大概自己也会跳进去！”`);
	} else if (wetware === 3) {
		r.push(`一排排被摧残的身体摆放在桌上，牌子上标明奴隶的智商、职业和性技能考试成绩。`);
	} else {
		r.push(`你好奇地问一名技术员，为什么必须如此粗暴地对待这些商品。他回答说：“对硬件强行施加刺激会对其神经和循环系统造成巨大负担。那些无法正常运作的组件会被逐一撕裂、扯断，然后被生生挖出，丢弃在血肉模糊的废料堆里，以确保它们对印刻过程产生最佳反应。”`);
	}
	el.append(r.join(" "));
	el.append(App.Markets.purchaseFramework("wetware"));
	return el;
};

App.Markets.kidnappers = function() {
	const el = new DocumentFragment();
	let r = [];
	const {hisU} = getNonlocalPronouns(V.seeDicks).appendSuffix('U');
	r.push(`你来到了由奴隶贩子盘踞的奴隶市场区域，尽管他们当然更喜欢用更文雅的称呼来包装自己。这里的奴隶价格低廉，他们的模样也清楚地表明了这一点。他们几乎全是从旧世界那些破败不堪的区域刚抓来的，而大多数人在被俘虏到进入你的生态穹顶之前，都经历了令人发指的折磨与虐待，皮肉上布满伤痕，身体干瘦虚弱，眼神空洞无神，仿佛连活下去的欲望都被剥夺殆尽。`);
	if (V.arcologies[0].FSPaternalistSMR === 1) {
		r.push(`幸运的是，这里不允许这样的行为。尽管他们仍然害怕和愤怒，但至少目前是安全的，不会遭到强奸。`);
	} else {
		let kidnappers = jsRandom(1, 4);
		r.push(`收容区里还有更多看不见的货物。从你能听到的声音判断，`);
		if (kidnappers === 1 && jsRandom(1, 100) <= V.seeDicks) {
			r.push(`含糊的坚持声称说话者不是女孩，随后是挣扎，然后是抵抗的阴茎女孩被肛交强奸的尖叫声，`);
		} else if ((kidnappers === 2) && (jsRandom(0, 99) >= V.seeDicks)) {
			r.push(`含混的乞求声，接着是挣扎和哭泣，当一名新奴隶学会感受奴隶的 cunt 时`);
		} else if (kidnappers === 3) {
			r.push(`含糊的干呕声后是喘息和哭泣，因为一个新奴隶试图在被口交强奸后重新呼吸 ${hisU} 。`);
		} else {
			r.push(`不容错辨的皮肉相击声，`);
		}
		r.push(`至少有一名奴隶贩子正在自娱自乐`);
		if (!FutureSocieties.isActive('FSGenderFundamentalist')) {
			r.push(`(或她自己)`);
		}
		r.push(`在后面。`);
	}

	el.append(r.join(" "));
	el.append(App.Markets.purchaseFramework("kidnappers"));
	return el;
};

App.Markets.indentures = function() {
	const el = new DocumentFragment();
	let r = [];
	const {girlU, hisU} = getNonlocalPronouns(V.seeDicks).appendSuffix('U');
	r.push(`你在奴隶市场中交易契约仆役的区域。这里被出售的人也是奴隶，但他们是临时奴隶，许多人的契约中都有条款禁止某些最严酷的做法。他们呈现出一种奇怪的多样性：有些人看起来比最落魄的奴隶还要惊恐，浑身颤抖着，汗水浸透了衣衫，眼神中充满了绝望与恐惧；有些人则几乎显得兴高采烈，嘴角带着诡异的微笑，甚至主动撩起衣角展示自己被烙印的肌肤，仿佛在向买主邀功。`);
	if (V.arcologies[0].FSPaternalistSMR === 1) {
		r.push(`你的生态建筑中对奴隶的慷慨保护让最后这群人获得了额外的信心。`);
	} else {
		let indentures = jsRandom(1, 4);
		r.push(`这片区域很拥挤，更多契约仆役挤在收容区里。从你能听到的内容判断，`);
		if (indentures === 1 && jsRandom(1, 100) <= V.seeDicks) {
			r.push(`那无可辩驳的混合尖叫、抽泣和拍打声，是肛交强奸的声响，`);
		} else if ((indentures === 2) && (jsRandom(0, 99) >= V.seeDicks)) {
			r.push(`不愿的${girlU}在放弃自己的${hisU}阴道时，发出的哭泣和喘息声，`);
		} else if (indentures === 3) {
			r.push(`吞咽和吐出刚刚被灌入不受欢迎精液的人的痛苦表现，`);
		} else {
			r.push(`悲痛欲绝的抽泣被一声喘息打断，因为有东西被塞进某人嘴里，随后是闷闷的尖叫声，`);
		}
		r.push(`他们中的一人正在切身体会${hisU}契约究竟允许什么。`);
	}

	el.append(r.join(" "));
	el.append(App.Markets.purchaseFramework("indentures"));
	return el;
};

App.Markets.hunters = function() {
	const el = new DocumentFragment();
	let r = [];
	const {hisU, himU} = getNonlocalPronouns(V.seeDicks).appendSuffix('U');
	r.push(`你身处奴隶市场中由逃奴捕手占据的区域，这群人以捕猎逃亡奴隶为荣，冷酷无情。这里的奴隶早已熟悉自由城市中残酷的奴隶制度，他们的眼神中充满了警惕与压抑，仿佛随时准备反抗，却又被铁链与皮鞭牢牢束缚。他们中的大多数内心仍怀有再次逃跑的渴望，尽管那些冷血的奴隶贩子不断用皮鞭、镣铐和恐吓来彻底粉碎他们心中的希望。`);
	if (V.arcologies[0].FSPaternalistSMR === 1) {
		r.push(`他们的方法有些局限，因为你在你的摩天大楼里的规则排除了更有效的惩罚方法。`);
	} else {
		let hunters = jsRandom(1, 4);
		r.push(`捕奴者认为他们的猎物可以随意玩弄，尽管他们通常把消遣限制在看不见的收押区。不过可逃不出耳朵；从你能听到的情况来看，`);
		if (hunters === 1 && jsRandom(1, 100) <= V.seeDicks) {
			r.push(`坚决否认自己是女孩，随后遭到一顿毒打，接着一个叛逆的阴茎女孩尖叫着被肛交强奸。`);
		} else if (hunters === 2 && jsRandom(0, 99) >= V.seeDicks) {
			r.push(`激烈的抗议随后是一顿毒打，接着是哭泣，因为奴隶的 cunt 承受着 ${hisU} 的惩罚以代替 ${himU},`);
		} else if (hunters === 3) {
			r.push(`挣扎和窒息后，气喘吁吁并愤怒地咒骂着，一名叛逆的奴隶试图重新获得 ${hisU} 呼吸，此前他遭到了口交强奸。`);
		} else {
			r.push(`挣扎，随后是皮肉相击的一声脆响，`);
		}
		r.push(`至少有一名逃跑的猎人在自娱自乐`);
		if (!FutureSocieties.isActive('FSGenderFundamentalist')) {
			r.push(`(或她自己)`);
		}
		r.push(`在后面。`);
	}

	el.append(r.join(" "));
	el.append(App.Markets.purchaseFramework("hunters"));
	return el;
};

App.Markets["未成年掠夺者"] = function() {
	const el = new DocumentFragment();
	let r = [];
	r.push(`你正身处奴隶市场最肮脏的区域，这里聚集着“摇篮掠夺者”——一群为人所不齿的奴隶贩子，以袭击小学、孤儿院甚至幼儿园而臭名昭著。${V.fertilityAge >= V.minimumSlaveAge ?`他们专门针对那些尚未经历初潮的人。 ` : ``}这些袭击的极端风险让这里的奴隶贩子变得好斗而自信，`);
	if (V.arcologies[0].FSPaternalistSMR === 1) {
		r.push(`尽管他们确实遵守你的生态城中限制他们虐待奴隶的规则。`);
	} else {
		let ur = jsRandom(1, 4);
		r.push(`不过他们克制住自己，没有通过夺走俘虏的童贞来降低其价值。不过他们确实会找乐子；从关押可出售未成年奴隶的等候区里传出的声音来看，`);
		if (ur === 1 && jsRandom(1, 100) <= V.seeDicks) {
			r.push(`一段含糊但明显带有施虐色彩的女性化描述，以及随之而来的绝望啜泣，`);
		} else if ((ur === 2) && (jsRandom(0, 99) >= V.seeDicks)) {
			r.push(`一段模糊但明显带有虐待性质的描述，以及随之而来的绝望哭泣，`);
		} else if (ur === 3) {
			r.push(`微弱的挣扎和哭泣声，暗示有人正被肆意地摸捏，`);
		} else {
			r.push(`某人不情愿地手淫时发出的淫秽润滑声，`);
		}
		r.push(`至少有一名掠夺者正在自娱自乐`);
		if (!FutureSocieties.isActive('FSGenderFundamentalist')) {
			r.push(`(或她自己)`);
		}
		r.push(`在后面。`);
	}

	el.append(r.join(" "));
	el.append(App.Markets.purchaseFramework("未成年掠夺者"));
	return el;
};
App.Markets.raiders = function() {
	const el = new DocumentFragment();
	let r = [];
	r.push(`你正处在奴隶市场中由女强盗占据的区域，这些女强盗是奴隶绑架者中的一支敢死队，专门针对旧世界学校、预备机构、宗教团体和其他可以很快在奴隶达到成年时出售的奴隶来源。这些突袭的极高风险使得这里的奴隶贩子变得咄咄逼人且充满自信，`);
	if (V.arcologies[0].FSPaternalistSMR === 1) {
		r.push(`尽管他们确实遵守你的生态城中限制他们虐待奴隶的规则。`);
	} else {
		let raiders = jsRandom(1, 4);
		r.push(`不过他们克制住自己，没有夺走俘虏的童贞而降低其价值。不过他们确实会找乐子；从他们关押已达到可出售年龄的奴隶的收押区里能听到的动静来看，`);
		if (raiders === 1 && jsRandom(1, 100) <= V.seeDicks) {
			r.push(`一段含糊但明显带有施虐色彩的女性化描述，以及随之而来的绝望啜泣，`);
		} else if (raiders === 2 && jsRandom(0, 99) >= V.seeDicks) {
			r.push(`一段模糊但明显带有虐待性质的描述，以及随之而来的绝望哭泣，`);
		} else if (raiders === 3) {
			r.push(`微弱的挣扎和哭泣声，暗示有人正被肆意地摸捏，`);
		} else {
			r.push(`某人不情愿地手淫时发出的淫秽润滑声，`);
		}
		r.push(`至少有一名掠夺者正在自娱自乐`);
		if (!FutureSocieties.isActive('FSGenderFundamentalist')) {
			r.push(`(或她自己)`);
		}
		r.push(`在后面。`);
	}

	el.append(r.join(" "));
	el.append(App.Markets.purchaseFramework("raiders"));
	return el;
};

App.Markets.neighbor = function() {
	const arcology = V.arcologies[V.market.numArcology];
	const el = new DocumentFragment();
	el.append(`你身处奴隶市场中专门经营自由城内部奴隶的区域，正在查看来自`);
	App.UI.DOM.appendNewElement("span", el, `${arcology.name}.`, "bold");
	el.append(` 有些人在那里接受训练，专门用于出售，而另一些人则只是被出售。`);
	const opinion = App.Neighbor.opinion(V.arcologies[0], arcology);
	const modifiers = [{factor: -(opinion/100) * 0.05, reason: opinion > 0 ? "cultural ties" : "文化摩擦"}];
	if (opinion > 2) {
		el.append(` 你与${arcology.name}的文化联系有助于将价格保持在合理水平。`);
	} else if (opinion < -2) {
		el.append(` 你与${arcology.name}的社会错配推高了价格。`);
	}

	el.append(App.Markets.purchaseFramework("neighbor", {modifiers}));
	return el;
};

App.Markets.trainers = function() {
	const el = new DocumentFragment();
	let r = [];
	const {girlU} = getNonlocalPronouns(V.seeDicks).appendSuffix('U');
	r.push(`你身处奴隶市场中由奴隶训练师占据的区域，他们无疑是最富有的卖家。这里的奴隶接受过服从训练和医疗护理，许多人还被强行灌输了一些基本的性技巧。`);
	if (V.arcologies[0].FSPaternalistSMR === 1) {
		r.push(`尽管你的生态建筑规则保护他们免受训练行业最恶劣的过度侵害，但许多待售奴隶仍带着一种惊魂未定的神情，仿佛仍在艰难接受自己已不再拥有任何身体自主权这一事实。`);
	} else {
		let trainers = jsRandom(1, 4);
		r.push(`这些训练师都是争强好胜的一群人，而且从你能听到的来看，`);
		if (trainers === 1 && jsRandom(1, 100) <= V.seeDicks) {
			r.push(`呻吟声夹杂着来自肛交和激烈自慰时发出的淫秽、润滑的声音，`);
		} else if (trainers === 2 && jsRandom(0, 99) >= V.seeDicks) {
			r.push(`呻吟声，以及一个${girlU}骑在鸡巴上时女性臀部拍打下方大腿的独特声响，`);
		} else if (trainers === 3) {
			r.push(`卖力口交发出的湿润淫靡声响，`);
		} else {
			r.push(`训练师与奴隶一呼一应，演练着烂熟于心的服从训练，`);
		}
		r.push(`至少他们中的一个正在对附近圈栏里的奴隶进行一些最后一刻的训练。`);
	}

	el.append(r.join(" "));
	el.append(App.Markets.purchaseFramework("trainers"));
	return el;
};
