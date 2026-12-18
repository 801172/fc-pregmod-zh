App.Events.RESSAssFitting = class RESSAssFitting extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.assignment !== Job.QUARTER,
				s => s.devotion > 20,
				s => s.butt > 5,
				s => ["a ball gown", "a bimbo outfit", "a biyelgee costume", "a bunny outfit", "a burkini", "a cheerleader outfit", "a comfortable bodysuit", "邦联军制服", "a dirndl", "a fallen nuns habit", "a huipil", "a latex catsuit", "a leotard", "a long qipao", "a maternity dress", "a military uniform", "a monokini", "a mounty outfit", "a nice nurse outfit", "a red army uniform", "a scalemail bikini", "a schoolgirl outfit", "a schutzstaffel uniform", "一个 slutty 的护士装", "a slutty outfit", "a slutty qipao", "一个 slutty 的党卫军制服", "a succubus outfit", "一件紧身的帝国式连体衣", "an evening dress", "孕妇穿的迷人内衣", "attractive lingerie", "battlearmor", "chains", "clubslut netting", "conservative clothing", "毛边短裤和T恤", "Imperial Plate", "kitty lingerie", "lederhosen", "nice business attire", "overalls", "overalls and flannel", "restrictive latex", "slutty business attire", "slutty jewelry", "腿套和背心", "紧身长裤和短款上衣", "striped panties", "uncomfortable straps", "Western clothing"].includes(s.clothes),
				hasAnyArms,
				canStand,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, himself, hers
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);

		let artDiv = document.createElement("div"); // named container so we can replace it later
		App.Events.drawEventArt(artDiv, eventSlave, "no clothing");
		node.appendChild(artDiv);


		let t = [];
		t.push(`你的奴隶在一个靠近宿舍、房间和淋浴间的大型衣帽间里穿上衣服。总是有奴隶在工作，所以可以经常看到一群奴隶在这里一天多次地穿上衣服。你的裸体性奴隶匆忙穿上你为他们挑选的服装，这无疑是一个极具诱惑的景象。有时这很滑稽，尤其是当你对奴隶身体的改造产生了一些有趣而尴尬的不便时。今天，`);
		t.push(App.UI.DOM.slaveDescriptionDialog(eventSlave));
		t.push(`正遇到麻烦。${His}`);
		if (eventSlave.buttImplant / eventSlave.butt >= 0.5) {
			t.push(`fake`);
		} else if (eventSlave.butt > 12) {
			t.push(`ridiculously massive`);
		} else if (eventSlave.butt > 8) {
			t.push(`gigantic`);
		} else {
			t.push(`plush`);
		}
		t.push(`ass is`);
		if (eventSlave.drugs === "butt injections" || eventSlave.drugs === "intensive butt injections") {
			t.push(`因膨胀注射而爆炸式增长。`);
		} else if (eventSlave.drugs === "hyper butt injections") {
			t.push(`因超强扩张注射剂而爆炸式增长。`);
		} else if (eventSlave.diet === "fattening") {
			t.push(`显然今天比昨天更大了，考虑到 ${he} 被喂了那么多，这并不令人意外。`);
		} else if (eventSlave.preg > eventSlave.pregData.normalBirth / 5 && eventSlave.pregKnown === 1) {
			t.push(`今天显然比昨天更大了。怀孕常常会引起这样轻微的体重重新分布。`);
		} else if (V.geneticMappingUpgrade > 0 && eventSlave.geneticQuirks.rearLipedema === 2) {
			t.push(`今天显然比昨天大了一点。${His}的身体不断在${his}的屁股和大腿上堆积脂肪，所以这并不算意外。`);
		} else if (eventSlave.buttImplantType === "string") {
			t.push(`显然今天比昨天大了一点。像 ${hers} 这样的线状植入物如果不定期排空，就会持续生长。`);
		} else if (eventSlave.diet === "corrective" && eventSlave.weight < -10) {
			t.push(`显然今天比昨天大了一点。${He}体重偏轻，正在慢慢被养胖，所以这是进展的迹象。`);
		} else if (eventSlave.hormoneBalance >= 200) {
			t.push(`显然今天比昨天更大了。像 ${hers} 这样的密集女性激素疗程有时会导致臀部轻微增大。`);
		} else if (eventSlave.buttImplant / eventSlave.butt >= 0.5) {
			t.push(`显然今天比昨天大了一点。像 ${hers} 这样的大型植入物通常会造成轻微的尺寸波动。`);
		} else {
			t.push(`看来今天比昨天又大了一点。屁股都大到 ${hers} 了，有点自然的波动也是在所难免的。`);
		}
		App.Events.addParagraph(node, t);
		t = [];
		t.push(`${He} 无法做到`);
		switch (eventSlave.clothes) {
			case "conservative clothing":
				t.push(`把${his}剪裁合体的长裤拉上${his}的臀部，免不了要冒撑裂缝线的风险。${He}撑得起它们`);
				break;
			case "a nice nurse outfit":
				t.push(`把${his}的医院制服裤子拉上${his}的臀部，免不了要冒撑裂缝线的风险。${He}撑得起它们`);
				break;
			case "chains":
				t.push(`把绕在${his}腰间的链环套过${his}的臀部。${He}已经弄好了`);
				break;
			case "Western clothing":
				t.push(`把${his}皮套裤的上半部分往上拉起，盖过${his}的臀部。${He}已经弄好了`);
				break;
			case "a huipil":
				t.push(`挤进${his}的huipil。这件衣服非常低且紧身，只遮住了乳房的前面和${his}的臀部。${He}已经穿上了它`);
				break;
			case "a slutty qipao":
				t.push(`把 ${his} 穿的旗袍中间部分，也就是无法从上方或下方打开的那部分，往上拉起并越过 ${his} 的臀部。${He} 已经把它`);
				break;
			case "uncomfortable straps":
				t.push(`把${his}的一些绑带套在${his}的臀部上。${He}也有这些`);
				break;
			case "restrictive latex":
				t.push(`将 ${his} 的乳胶装束向上拉过 ${his} 的臀部。${He} 懂了`);
				break;
			case "attractive lingerie":
				t.push(`把${his}漂亮的蕾丝丁字裤拉上${his}的臀部，免不了要把它撑破。${He}真有本钱`);
				break;
			case "a succubus outfit":
				t.push(`把 ${his} 的皮裙拉起并翻过 ${his} 的臀部。${He} 得手了`);
				break;
			case "a cheerleader outfit":
				t.push(`把 ${his} 的啦啦队裙拉起并翻过 ${his} 的臀部。${He} 得手了`);
				break;
			case "clubslut netting":
				t.push(`把${his}的夜店荡妇网眼衣往上拽过${his}臀部，难免把它彻底撑大弄坏。${He}已经把它`);
				break;
			case "cutoffs and a t-shirt":
				t.push(`把 ${his} 的牛仔短裤拉起并翻过 ${his} 的臀部。${He} 得手了`);
				break;
			case "a slutty outfit":
				t.push(`把${his}的 slutty 裙子拉上并盖过${his}的臀部。${He}已经拿到了。`);
				break;
			case "a slutty nurse outfit":
				t.push(`把 ${his} 紧身的护士裙拉上并盖住 ${his} 的臀部。${He} 有办法做到。`);
				break;
			case "a schoolgirl outfit":
				t.push(`把 ${his} 的校服裙拉起并翻过 ${his} 的臀部。${He} 得手了`);
				break;
			case "a fallen nuns habit":
				t.push(`摇晃 ${his} 的裙摆，将性感的乳胶装向上滑过 ${his} 的臀部。${He} 有这个`);
				break;
			case "nice business attire":
				t.push(`把${his}剪裁合体的西装裙撩到${his}臀部上方，难免冒着撑裂缝线的风险。${He}搞得定`);
				break;
			case "slutty business attire":
				t.push(`把 ${his} 那件 slutty 小西装裙拉到 ${his} 的臀部上方，但不可避免地冒着撕裂接缝的风险。${He} 把它`);
				break;
			case "a comfortable bodysuit":
				t.push(`把${his}紧身衣往上扭动着拉过${his}的臀部。${He}来搞定`);
				break;
			case "a tight Imperial bodysuit":
				t.push(`把${his}紧身衣往上扭动着拉过${his}的臀部。${He}来搞定`);
				break;
			case "a latex catsuit":
				t.push(`将 ${his} 的乳胶紧身衣向上拉过 ${his} 的臀部。${He} 懂了`);
				break;
			case "a military uniform":
				t.push(`把${his}熨烫平整的制服裙撩到${his}臀部上方，难免冒着撑裂缝线的风险。${He}搞得定`);
				break;
			case "a confederate army uniform":
			case "a schutzstaffel uniform":
				t.push(`把${his}熨烫平整的制服裤拉到${his}臀部上方，难免冒着撑裂缝线的风险。${He}搞得定`);
				break;
			case "a slutty schutzstaffel uniform":
				t.push(`把${his}熨烫平整的制服迷你裙撩到${his}臀部上方，难免冒着撑裂缝线的风险。${He}搞得定`);
				break;
			case "a long qipao":
				t.push(`把${his}的长裙往下拉过${his}的臀部，难免要冒着撑裂缝线的风险。${He}已经弄好了`);
				break;
			case "overalls":
			case "overalls and flannel":
				t.push(`把${his}的臀部塞进${his}紧身背带裤硬挺的牛仔布中。${He}就穿着它`);
				break;
			case "battlearmor":
				t.push(`把 ${his} 护甲套到 ${his} 臀部上方。${He} 明白了`);
				break;
			case "Imperial Plate":
				t.push(`把 ${his} 护甲套到 ${his} 臀部上方。${He} 明白了`);
				break;
			case "a mounty outfit":
				t.push(`把${his}的裤子拉过${his}的臀部，还得冒上缝线崩裂的风险。${He}已经弄好了`);
				break;
			case "a dirndl":
				t.push(`把${his}的裙子拉上${his}的臀部，免不了冒缝线崩裂的风险。${He}已经拉上去了`);
				break;
			case "lederhosen":
				t.push(`把${his}的短裤拉上${his}的臀部，免不了冒缝线崩裂的风险。${He}已经拉上去了`);
				break;
			case "a biyelgee costume":
				t.push(`把${his}的裙子拉上${his}的臀部，免不了冒缝线崩裂的风险。${He}已经拉上去了`);
				break;
			case "a red army uniform":
				t.push(`把${his}熨烫平整的制服裙撩到${his}臀部上方，难免冒着撑裂缝线的风险。${He}搞得定`);
				break;
			case "a leotard":
				t.push(`把 ${his} 的紧身衣向上拉起，越过 ${his} 的臀部，免不了把它撑大弄坏。${He} 已经穿上了它`);
				break;
			case "a bunny outfit":
				t.push(`把${his}定制的连体内衣往上拉过${his}的臀部，难免要冒着撑裂缝线的风险。${He}已经弄好了`);
				break;
			case "slutty jewelry":
				t.push(`把${his}手镯上的几根浅金色链子拉上去，越过${his}的臀部。${He}把它们`);
				break;
			case "attractive lingerie for a pregnant woman":
			case "kitty lingerie":
				t.push(`把 ${his} 漂亮的丝绸内裤拉上 ${his} 的臀部，免不了把它撕破。${He} 得到了它`);
				break;
			case "a maternity dress":
				t.push(`把${his}的孕妇裙拉到${his}臀部上方；它本是用来拉伸的，但不是这个方向。${He}已经把它`);
				break;
			case "spats and a tank top":
				t.push(`把${his}的鞋罩拉上${his}的臀部，免不了撕破布料。${He}已经拉上去了`);
				break;
			case "striped panties":
				t.push(`把${his}的内裤拉上${his}的臀部，免不了撕破布料。${He}已经拉上去了`);
				break;
			case "stretch pants and a crop-top":
				t.push(`把${his}的弹力裤拉上${his}的臀部；裤子也许生来就能拉伸，却被${his}的屁股彻底撑垮了。${He}真是有`);
				break;
			case "a scalemail bikini":
				t.push(`把${his}的鳞甲比基尼下装拉到${his}臀部上方，难免冒着被材料割出严重伤口的风险。${He}已经把它`);
				break;
			case "a monokini":
				t.push(`把${his}的连体泳衣拉上${his}的臀部，更别提拉到${he}需要的位置去系上肩带了。${He}搞好了`);
				break;
			case "a burkini":
				t.push(`把${his}的布基尼拉上来盖住${his}的臀部，让这套保守的泳装显得一点也不保守。${He}有这资本`);
				break;
			case "a bimbo outfit":
				t.push(`把${his}套装里的迷你裙拉上${his}的臀部，至少不是每次尝试后都得停下来把${his}的丁字裤从${his}的臀缝里抠出来。${He}搞好了`);
				break;
			case "a ball gown":
			case "an evening dress":
				t.push(`把${his}的裙子撩到${his}的臀部上方，当然没少弄坏那件衣服。${He}倒是有一套`);
				break;
			default:
				t.push(`把${his}的衣服拉起盖过${his}的臀部。${He}明白了`);
				break;
		}
		t.push(`只能套到${his}大腿根部，但这已经是${he}能做到的极限。衣橱里所有服装都有多种尺码，${he}得换一件更大的。${he}叹了口气，转身朝向衣架，开始努力挣脱出来。就在${he}这样做时，${he}注意到了你，并意识到你能看到${his}扭动的样子以及随之晃动的屁股。`);
		if (canTalk(eventSlave)) {
			t.push(`"嗨，${Master}，" ${he} 向你打招呼`);
		} else {
			t.push(`${He} 腾出一只手，用手势向你打招呼`);
		}
		if ((eventSlave.fetishKnown === 1) && (eventSlave.fetish === "buttslut")) {
			t.push(`挑逗地。决定更加明目张胆之后，这个不知羞耻的屁股荡妇转过身来继续挣扎，显然根本没打算真正解决 ${his} 的处境，甚至故意装作不小心拉开 ${his} 巨大的臀瓣，让你清楚地看到 ${his} 准备好的屁眼。`);
		} else if (eventSlave.energy > 80) {
			t.push(`带着挑逗的意味。 ${He} 是一个渴望的妓女，总是想要，所以 ${he} 转过身去，继续挣扎，显然没有试图真正解决 ${his} 的处境。`);
		} else if (eventSlave.trust > 20) {
			t.push(`信任地。${He}已经完全习惯了你盯着${his}光裸的大屁股看，于是${he}又继续${his}的努力，让${his}的臀部诱人地弹跳着。`);
		} else {
			t.push(`胆怯地。${He}不想让${himself}出丑，也不想因为匆忙而弄坏什么，当${he}继续努力时，${he}羞得满脸通红。`);
		}
		App.Events.addParagraph(node, t);
		App.Events.addResponses(node, [
			new App.Events.Result(`Help ${him}`, help),
			(canDoAnal(eventSlave) || canDoVaginal(eventSlave))
				? new App.Events.Result(`Fuck ${him}`, fuck, fuckNote())
				: new App.Events.Result(),
		]);

		function help() {
			// replace slave art
			$(artDiv).empty();
			App.Events.drawEventArt(artDiv, eventSlave);

			t = [];
			t.push(`决定帮助${him}后，你走过去，抓住${his}两边臀瓣各一把，托起${him}`);
			t.push(eventSlave.buttImplant / eventSlave.butt >= 0.5 ? "unnaturally taut" : "soft");
			t.push(`把大团女性化的臀肉向上挤出紧身衣物。`);
			if (((eventSlave.fetishKnown === 1) && (eventSlave.fetish === "buttslut")) || (eventSlave.energy > 80)) {
				t.push(`${He}有点失望，当${he}意识到你只是好心帮忙，而不是准备插进去时。`);
				t.push(V.PC.dick !== 0 ? "your dick" : "something");
				t.push(`进入${him}，但${he}会在${he}挣脱出来后好好感谢你。${he}显然不愿仅止于此，${he}换上大一号的衣服时，给你上演了相当精彩的一幕，特意为你晃动${his}的屁股，并让${his}的`);
				if (!canDoVaginal(eventSlave)) {
					t.push(`ass`);
				}
				t.push(`阴部暴露的时间比严格必要的更长。<span class="mediumaquamarine">${He}相信你改天会操${him}，</span>甚至有点高兴你愿意在性事之外向${him}伸出援手。`);
			} else if (eventSlave.trust > 20) {
				t.push(`${He} 感到你熟悉的握力`);
				t.push(V.PC.title === 1 ? "strong" : "feminine");
				t.push(`毫不惊讶或怨恨地伸出双手，并在你摆弄${his}臀部时信任地放松下来。意识到你是在帮助${him}，${he}迅速把那个碍事的物品顺着${his}滑下去。`);
				t.push(hasBothLegs(eventSlave) ? "thighs" : "thigh");
				t.push(`并脱下${himself}，然后郑重地向你道谢。${He}对你微笑，${he}换上大一码的衣物，显然很高兴你会<span class="mediumaquamarine">协助${him}处理一件微不足道的小事</span>，这不在${his}作为性奴隶的直接职责之内。`);
			} else {
				t.push(`${He}感觉到你的手放在${his}的臀部上，身体一僵，不确定你是不是要猛插`);
				t.push(V.PC.dick !== 0 ? "your dick" : "something");
				t.push(`向上${his}毫无防备的屁眼。你透过${his}臀部下方的柔软，感到那里的肌肉微微绷紧。不过你并不打算那样做，最终${he}意识到你是想帮忙。${He}迟疑地向你道谢，然后弯下腰，把碍事的衣物向下滑到${his}`);
				t.push(hasBothLegs(eventSlave) ? "大腿。" : "thigh.");
				t.push(`${he}脱困后，${he}紧张地再次向你道谢，对${himself}有些不确定，但<span class="mediumaquamarine">对你愿意帮${him}处理这样的小事印象深刻。</span>`);
			}
			eventSlave.trust += 5;
			return t;
		}
		function fuck() {
			t = [];
			t.push(`觉得这情形实在好得不容错过，你等到${he}不在`);
			t.push(canSee(eventSlave) ? "looking at" : "paying attention to");
			t.push(`你，然后从后面靠近${him}。`);
			if ((eventSlave.fetishKnown === 1) && (eventSlave.fetish === "buttslut") && canDoAnal(eventSlave)) {
				t.push(`${He} 放荡地喘息，${he} 感受到熟悉的`);
				t.push(V.PC.dick !== 0 ? "your dick" : "a strap-on");
				t.push(`渗入${his}的两瓣之间并朝${his}而去`);
				if (eventSlave.anus >= 3) {
					t.push(`loose`);
				} else if (eventSlave.anus >= 2) {
					t.push(`relaxed`);
				} else {
					t.push(`tight little`);
				}
				t.push(`肛门。${He}松开了${his}紧贴着束缚着${his}大腿的衣物，将${his}的臀部往你身上磨蹭，确保每一个`);
				t.push(V.showInches === 2 ? "inch" : "centimeter");
				t.push(`of your`);
				t.push(V.PC.dick !== 0 ? "hard member" : "phallus");
				t.push(`能塞进去的东西都会进入${his}的屁眼。过了一段时间，猛烈的撞击把衣物顶松，它滑落到${his}`);
				t.push(hasBothLegs(eventSlave) ? "legs" : "leg");
				t.push(`聚集在${his}周围`);
				t.push(hasBothLegs(eventSlave) ? "ankles." : "ankle.");
				t.push(`<span class="hotpink">${He}没有注意到。</span>`);
				t.push(VCheck.Anal(eventSlave, 1));
			} else if (eventSlave.energy > 80) {
				t.push(`${He}欲火焚身，${he}根本不需要任何前戏。${he}也没有得到任何前戏。你抓住${his}的臀部，拍打你的`);
				t.push(V.PC.dick !== 0 ? "dick" : "strap-on");
				t.push(`你对着${his}颤动的臀部顶了几下，让${his}在即将获得性释放的期待中既急切又难耐地弹动。你大发慈悲，把${his}的屁股向后拉向你，并调整姿势`);
				t.push(V.PC.dick !== 0 ? "yourself" : "your instrument");
				t.push(`进入${him}，享受着${his}因${his}的希望得到<span class="hotpink">满足而颤抖。</span>紧绷的衣物把${his}双腿夹在一起，你按住${his}手臂贴在${his}身体两侧，让${his}的背紧贴着你的`);
				if (V.PC.belly > 1500) {
					t.push(`pregnancy`);
				} else if (V.PC.boobs >= 300) {
					if (V.PC.boobsImplant !== 0) {
						t.push(`fake`);
					}
					t.push(`breasts`);
				} else if (V.PC.title === 0) {
					t.push(`flat chest`);
				} else {
					t.push(`muscular chest`);
				}
				t.push(`as you take ${him}.`);
				t.push(canDoVaginal(eventSlave) ? VCheck.Vaginal(eventSlave, 1) : VCheck.Anal(eventSlave, 1));
			} else if (eventSlave.trust > 20) {
				t.push(`${He} 顺从地放松下来，当 ${he} 感觉到你抓住 ${his} 巨大的屁股并滑动你的`);
				t.push(V.PC.dick !== 0 ? "dick" : "strap-on");
				t.push(`在${his}臀瓣之间，然后进入${his}内部`);
				t.push(canDoVaginal(eventSlave) ? "小穴。" : "肛门。");
				t.push(`${His}的双腿其实已被紧束的衣物并拢捆在一起，你握住${his}的手腕，从背后搂住${him}，一边操着${him}，一边将${his}抱紧，让这束缚的效果更甚`);
				t.push(hasBothLegs(eventSlave) ? "arms crossed" : "arm");
				t.push(`across ${his}`);
				if (eventSlave.boobs > 2000) {
					t.push(`massive breasts.`);
				} else if (eventSlave.boobs > 300) {
					t.push(`boobs.`);
				} else {
					t.push(`胸口。`);
				}
				t.push(`在你的怀抱中无力反抗，${he} <span class="hotpink">彻底放松下来，任由一切发生。</span>`);
				t.push(canDoVaginal(eventSlave) ? VCheck.Vaginal(eventSlave, 1) : VCheck.Anal(eventSlave, 1));
			} else {
				t.push(`当${he}感觉到你抓住${his}硕大的屁股时，${He}恐惧地绷紧了身体，但${he}知道不该反抗。${He}保持着不动，任由你滑入自己的`);
				t.push(V.PC.dick !== 0 ? "dick" : "strap-on");
				t.push(`在${his}臀瓣之间，然后进入${his}内部`);
				t.push(canDoVaginal(eventSlave) ? "pussy," : "anus");
				t.push(`努力调整${his}臀部角度，使站姿插入不那么难受。衣物把${his}双腿绑在一起，使${him}只能尽量把${his}屁股撅出去，尽${he}所能减轻对你的抽送`);
				t.push(V.PC.dick !== 0 ? "cock," : "phallus,");
				t.push(`invading ${his} helpless`);
				if (canDoVaginal(eventSlave)) {
					t.push("cunt.");
					t.push(VCheck.Vaginal(eventSlave, 1));
				} else {
					t.push("混蛋。");
					t.push(VCheck.Anal(eventSlave, 1));
				}
				t.push(`完事后，你抽身离开，留下 ${him} 挣扎着脱身`);
				if (V.PC.dick !== 0) {
					t.push(`并且试图让 ${him} 的精液滴落在 ${his} 的衣物上`);
				}
				t.push(t.pop() + ".");
				t.push(`${He} 慌乱地后退去拿合适的尺寸，<span class="hotpink"> 完全被搞砸了。</span>`);
			}
			eventSlave.devotion += 5;
			return t;
		}

		function fuckNote() {
			if (canDoVaginal(eventSlave) && (eventSlave.vagina === 0)) {
				return `此选项将夺走${his}的童贞`;
			} else if (!canDoVaginal(eventSlave) && canDoAnal(eventSlave) && (eventSlave.anus === 0)) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
			return null;
		}
	}
};
