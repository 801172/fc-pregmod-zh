// cSpell:ignore Whaa

App.Events.RETSTasteTest = class RETSTasteTest extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
		];
	}

	actorPrerequisites() {
		return [
			[ // event slave /domslave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canMove,
				canTalk,
				canHear,
				canTaste,
				s => s.devotion > 20,
				s => s.energy > 80,
				s => s.chastityVagina === 0 || s.chastityPenis === 0,
			],
			[ // and subslave
				s => s.fetish !== Fetish.MINDBROKEN,
				canWalk,
				canTalk,
				canHear,
				canTaste,
				s => s.devotion >= -20,
				assignmentVisible,
				s => s.chastityVagina === 0 || s.chastityPenis === 0,
			]
		];
	}

	execute(node) {
		const [eventSlave, subSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, His
		} = getPronouns(eventSlave);
		const {say: say} = getEnunciation(eventSlave);
		const arms = hasBothArms(eventSlave) ? "arms" : "arm";
		const {
			he2, his2, him2, He2
		} = getPronouns(subSlave).appendSuffix("2");
		const {say: say2, title: master2} = getEnunciation(subSlave);
		const arms2 = hasBothArms(subSlave) ? "arms" : "arm";

		App.Events.drawEventArt(node, [eventSlave, subSlave], "no clothing");

		let t = [];

		t.push(`某个清晨的安静时分，你查看了看厨房中用于给奴隶喂食的区域，发现那里空无一人，只有`);
		t.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), `. ${He}`));
		if (canSee(eventSlave)) {
			t.push(`sees you enter`);
		} else {
			t.push(`hears you enter`);
		}
		t.push(`and`);
		if (V.cockFeeder === 1) {
			t.push(`停止吮吸${his}饲喂器阴茎，`);
		} else {
			t.push(`放下${his}的一杯液态奴隶食物，`);
		}
		t.push(`但你轻蔑地说“回去做你刚才的事”`);
		if (canSee(eventSlave)) {
			t.push(`gesture,`);
		} else {
			t.push(`sound,`);
		}
		t.push(`and ${he} obediently`);
		if (V.cockFeeder === 1) {
			t.push(`resumes sucking down`);
		} else {
			t.push(`又喝了起来`);
		}
		t.push(`${his} 早餐。你拿出一块平板开始处理一些工作，享受着你身下的奴隶在你周围各房间中忙碌时发出的低沉的人声。`);
		t.push(App.UI.DOM.slaveDescriptionDialog(subSlave));
		t.push(`拖着脚步走进来，看上去还没完全清醒。${his2}迷迷糊糊的没有注意到你，${he2}`);
		if (V.cockFeeder === 1) {
			t.push(`选择${contextualIntro(subSlave, eventSlave)}旁边的阳具，也开始吮吸。`);
		} else {
			t.push(`领取${his2}口粮，走向${contextualIntro(subSlave, eventSlave)}，在${him}旁边把它喝掉。`);
		}
		t.push(`${He2}今天早上显然想找点陪伴，但${his2}的脑子明显转了好一会儿，${his2}那颗昏昏欲睡的脑袋才想出要说的话。两名奴隶的液体奴隶食物都允许有些口味变化，所以${he2}最后就选了这个。`);
		t.push(`${Spoken(subSlave, `"你选择了什么口味？"`)} ${he2} asks ${eventSlave.slaveName}.`);
		App.Events.addParagraph(node, t);
		t = [];


		if (V.cockFeeder === 1) {
			t.push(`${eventSlave.slaveName}把${his}的嘴从${his}的喂食器上拉开，发出一声悦耳的“啵”响。`);
		} else {
			t.push(`${eventSlave.slaveName}把${his}的杯子放低了一会儿。`);
		}
		if (eventSlave.preg > eventSlave.pregData.normalBirth/2) {
			t.push(`${Spoken(subSlave, `"酸腌菜口味，"`)} ${he} responds, patting ${his} rounded middle. ${Spoken(eventSlave, `"我就是怎么也玩不够。"`)}`);
		} else {
			t.push(`${Spoken(subSlave, `"酸甜水果味的那种，"`)} ${he} 回应。 ${Spoken(eventSlave, `"一大早做这个真是令人神清气爽。"`)}`);
		}
		App.Events.addParagraph(node, t);
		t = [];

		t.push(`"Oh," ${say2}s ${subSlave.slaveName}. ${Spoken(subSlave, `"Um, can I try some?"`)}`);
		App.Events.addParagraph(node, t);
		t = [];

		t.push(`${eventSlave.slaveName}微笑着低语：“嗯哼。”有一种明显的`);
		if (canSee(eventSlave)) {
			t.push(`${his} 眼中闪过一道光。`);
		} else {
			t.push(`看向${his}的脸。`);
		}
		t.push(`${He}的性欲非常旺盛，毫不夸张地说。和所有奴隶一样，${subSlave.slaveName}裸睡，还没穿衣服，而${eventSlave.slaveName}也`);
		if (canSee(eventSlave)) {
			t.push(`obviously noticed ${his2}`);
			if (subSlave.dick > 4) {
				t.push(`enormous cock`);
			} else if (subSlave.labia > 1) {
				t.push(`remarkable pussylips`);
			} else if (subSlave.boobs > 5000) {
				t.push(`enormous bare udders`);
			} else if (subSlave.lactation > 1) {
				t.push(`milky nipples`);
			} else if (subSlave.face > 40) {
				t.push(`pretty face, nudity,`);
			} else if (subSlave.belly >= 5000) {
				if (subSlave.bellyPreg >= 5000) {
					t.push(`pregnancy, nudity,`);
				} else if (subSlave.bellyImplant >= 5000) {
					t.push(`big belly, nudity`);
				} else {
					t.push(`${subSlave.inflationType} 腹部充满物品，裸露`);
				}
			} else {
				t.push(`nudity`);
			}
			t.push(`and`);
		} else {
			t.push(`听出了这个声音`);
			if (subSlave.dick > 4) {
				t.push(`${his2}巨大的阴茎拍打在${his2}的大腿上`);
			} else if (subSlave.boobs > 5000) {
				t.push(`${he2} 移动时，${his2} 巨大的裸露乳房晃动着`);
			} else if (subSlave.belly >= 5000) {
				if (subSlave.bellyPreg >= 5000) {
					t.push(`关于${his2}怀孕缠着${him2}的`);
				} else if (subSlave.bellyImplant >= 5000) {
					t.push(`${his2}的大肚子撞到东西`);
				} else {
					t.push(`${his2}装满${subSlave.inflationType}的肚子发出的咕噜声`);
				}
			} else if (subSlave.lactation > 1) {
				t.push(`关于${subSlave.milkFlavor === "none" ? `` : `${subSlave.milkFlavor}-flavored `}milk dripping from ${his2} nipples`);
			} else {
				t.push(`${his2}裸露的肌肤迎着凉爽的空气`);
			}
			t.push(`除${his2}之外`);
		}
		t.push(`困倦而乐于亲近的态度。${eventSlave.slaveName}`);
		if (V.cockFeeder === 1) {
			t.push(`转向${his}的阳具，用力吮吸，抽引出`);
		} else {
			t.push(`再次举起${his}的杯子并啜饮`);
		}
		t.push(`把流食送进${his}嘴里。${He}转向${subSlave.slaveName}。`);
		t.push(`"来吧，"${he} 小心翼翼地 ${say}，隔着 ${his} 满嘴的液体清晰地咬字，随后撅起 ${his} 嘴唇。${subSlave.slaveName} 愣了一下，但看穿了 ${he2} 的把戏，便走上前，将 ${his2} 的嘴唇印在 ${eventSlave.slaveName} 的唇上。`);
		if ((eventSlave.boobs > 3000) && (subSlave.boobs > 3000)) {
			t.push(`(她们的胸部如此巨大，以至于${he2}必须努力才能靠近到足以亲吻。)`);
		} else if (eventSlave.boobs > 5000) {
			t.push(`(${eventSlave.slaveName}的乳房太大了，以至于${he2}必须用力压着它们才能靠近去亲吻。)`);
		} else if (subSlave.boobs > 5000) {
			t.push(`(${subSlave.slaveName}的乳房太大，以至于${he2}必须用力将它们压向${eventSlave.slaveName}才能靠近到足以亲吻。)`);
		} else if (eventSlave.belly >= 5000 && subSlave.belly >= 5000) {
			t.push(`（她们的腹部肿得如此厉害`);
			if ((eventSlave.preg > eventSlave.pregData.normalBirth / 8) && (subSlave.preg > subSlave.pregData.normalBirth / 8)) {
				t.push(`with life`);
			}
			t.push(`以至于${he2}必须奋力才能靠近到可以亲吻。)`);
		} else if (eventSlave.belly >= 300000) {
			t.push(`(${eventSlave.slaveName}'s`);
			if (eventSlave.preg > eventSlave.pregData.normalBirth / 8) {
				t.push(`pregnancy`);
			} else {
				t.push(`belly`);
			}
			t.push(`太庞大了，${he2}几乎得爬到它上面才能凑近亲吻。)`);
		} else if (subSlave.belly >= 300000) {
			t.push(`(${subSlave.slaveName}'s`);
			if (subSlave.preg > subSlave.pregData.normalBirth / 8) {
				t.push(`pregnancy`);
			} else {
				t.push(`belly`);
			}
			t.push(`它太庞大了，${he2}几乎得把它连同${eventSlave.slaveName}一起托起来，才能凑得够近去亲吻。）`);
		} else if (eventSlave.belly >= 10000) {
			t.push(`(${eventSlave.slaveName}'s`);
			if (eventSlave.preg > eventSlave.pregData.normalBirth / 8) {
				t.push(`pregnancy`);
			} else {
				t.push(`belly`);
			}
			t.push(`太大了，${he2}必须用力贴紧它才能凑近亲吻。)`);
		} else if (subSlave.belly >= 10000) {
			t.push(`(${subSlave.slaveName}'s`);
			if (subSlave.preg > subSlave.pregData.normalBirth / 8) {
				t.push(`pregnancy`);
			} else {
				t.push(`belly`);
			}
			t.push(`它太大了，${he2}必须把它紧紧压向${eventSlave.slaveName}，才能凑得够近去亲吻。）`);
		}
		t.push(`${He2} 感到温热液体压入 ${his2} 嘴里的淫靡触感，身子一僵。片刻后 ${he2} 想退开专心吃东西，可 ${eventSlave.slaveName} 不肯罢休，用 ${his} ${arms} 把 ${subSlave.slaveName} 紧紧搂住，与 ${his} 热吻起来。`);
		if (subSlave.energy > 60) {
			t.push(`${subSlave.slaveName}自身强大的性欲正在苏醒，而${he2}显然并不介意。`);
		} else {
			t.push(`${subSlave.slaveName}没有那么强的性需求，也没那么清醒，无法像${eventSlave.slaveName}那样欲火中烧，但${he2}还是相当顺从地配合了。`);
		}


		App.Events.addParagraph(node, t);
		App.Events.addResponses(node, [
			new App.Events.Result("这应该出现在直播里", feed),
			new App.Events.Result("参与品尝测试", involved),
			((canDoAnal(subSlave) && subSlave.anus !== 0) || (canDoVaginal(subSlave) && subSlave.vagina !== 0)
				? new App.Events.Result("Look, a bare butt", butt)
				: new App.Events.Result()
			),
		]);


		function feed() {
			t = [];

			t.push(`你让她们继续接吻，却用平板把广场上一块较大的屏幕接到了她们裸体亲热的实时画面上。她们无从得知，天真地从深吻逐渐变成公开的互相自慰。这是你的奴隶中常见的一种性行为：快捷又干净，让她们在回到工作前得到释放。当她们双双达到高潮后，你又操纵了一次局面，把厨房的一面墙屏设置为显示广场上的人群正在观看厨房里这一幕的画面。`);
			if (eventSlave.fetish === "humiliation" && eventSlave.fetishKnown === 1 && subSlave.fetish === "humiliation" && subSlave.fetishKnown === 1) {
				t.push(`两人意识到后都羞得满脸通红，但这对羞辱癖 <span class="devotion inc">正是为此而活</span>，还对着镜头挥手，享受着余韵。`);
				eventSlave.devotion += 2;
				subSlave.devotion += 2;
			} else if (subSlave.fetish === "humiliation" && subSlave.fetishKnown === 1) {
				t.push(`${subSlave.slaveName}，一个确认的羞辱荡妇， <span class="devotion inc"> 生活就是为了这个 </span>，并向相机挥手，享受着高潮后的余韵。`);
				subSlave.devotion += 2;
			} else if (eventSlave.fetish === "humiliation" && eventSlave.fetishKnown === 1) {
				t.push(`${eventSlave.slaveName}，一个确认的羞辱贱货，<span class="devotion inc"> 以这个为乐</span>，并向相机挥手，享受着高潮后的余韵。`);
				eventSlave.devotion += 2;
			} else if (canSee(eventSlave) || canSee(subSlave)) {
				t.push(`他们满脸通红，两人都转回身面向彼此，拼命把目光投向别处，就是不愿看到那群刚刚目睹他们互相手淫的人。`);
			} else {
				t.push(`她们满脸通红，双双转回身面向彼此，拼命想把目光投向别处而不是人群，却又不知道摄像机究竟在哪里。`);
			}
			t.push(`这种诚实很难伪装，人群<span class="reputation inc">知道他们刚刚看到了真正的快感。</span>`);
			repX(500, "event", eventSlave);
			seX(subSlave, "oral", eventSlave, "oral");
			return t;
		}

		function involved() {
			const frag = document.createDocumentFragment();
			t = [];

			t.push(`你靠上前去。${eventSlave.slaveName}`);
			if (canSee(eventSlave)) {
				t.push(`catches sight of`);
			} else {
				t.push(`notices`);
			}
			t.push(`你的靠近，你看到${his}的嘴角微微上扬。${He}结束了唇齿交缠，${say}s喘息着说，`);
			t.push(Spoken(eventSlave, `"嘿${subSlave.slaveName}，我觉得还有别的东西你应该尝尝。"`));

			App.Events.addParagraph(frag, t);
			t = [];
			t.push(`“哇——”奴隶警惕地刚要开口发问，${eventSlave.slaveName}就把${him2}按得跪倒在${his2}膝前，${he}在这么做时还把${him2}转了过来。这让${subSlave.slaveName}迎面正对着你的`);
			if (V.PC.dick !== 0) {
				t.push(`挺立的阴茎，尖端已渗出一滴前列腺液。`);
			} else {
				t.push(`湿润的阴道，一滴阴道分泌物已经沿着你的大腿内侧流下。`);
			}
			t.push(`${Spoken(subSlave, `"哦，呃，嗨 ${master2}，"`)} ${he2} stammers, and then starts to`);
			if (V.PC.dick !== 0 && V.PC.vagina !== -1) {
				t.push(`吸你的 dick 并吃你的 pussy。`);
			} else if (V.PC.dick !== 0) {
				t.push(`suck your dick.`);
			} else {
				t.push(`eat your pussy.`);
			}
			t.push(`这让可怜的${eventSlave.slaveName}没人可以亲热，于是你走上前，抓住${him}，把那个咯咯笑的奴隶拉过来，深深地吻上${him}。${His}的嘴确实有点`);
			let aftertaste = "";
			if (eventSlave.dietCum === 2) {
				aftertaste = "，一旦你熬过了那股铺天盖地的精液味";
			} else if (eventSlave.dietCum === 1 && eventSlave.dietMilk === 0) {
				aftertaste = ", 尽管不无一丝精液的痕迹";
			} else if (eventSlave.dietCum === 1 && eventSlave.dietMilk === 1) {
				aftertaste = "，不过仍带着精液和乳汁的余味";
			} else if (eventSlave.dietMilk === 1 && eventSlave.dietCum === 0) {
				aftertaste = ", 还带有一丝母乳的味道";
			} else if (eventSlave.dietMilk === 2) {
				aftertaste = "，但尝起来主要是母乳的味道";
			}
			if (eventSlave.preg > eventSlave.pregData.normalBirth / 2) {
				t.push(`sour${aftertaste}.`);
			} else {
				t.push(`tart${aftertaste}.`);
			}
			t.push(`${He}在你口中呻吟，当${he}感受到${his}的乳头压在`);
			if (V.PC.boobs >= 300) {
				t.push(`yours,`);
			} else {
				t.push(`your hard chest,`);
			}
			t.push(`随后当你的舌头侵入${him}时又一次。当你`);
			if (V.PC.dick !== 0) {
				t.push(`往${subSlave.slaveName}的嘴里塞精液，`);
				seX(subSlave, "oral", V.PC, "penetrative");
			} else {
				t.push(`高潮湿润地抵着${subSlave.slaveName}的嘴，`);
				seX(subSlave, "oral", V.PC, "vaginal");
			}
			t.push(`你微微抽身后退，让跪在你身下、双膝着 ${his2} 的奴隶喘着 ${Spoken(subSlave, `"${master2}，你尝起来真棒！"`)} before you spin ${him2} around in turn so ${he2} can give ${eventSlave.slaveName} ${his} own allotment of oral sex. You leave them to it. They <span class="trust inc">trust you a bit more</span> 在这样一场轻松愉快的小小胡闹之后。`);
			if (eventSlave.dick > 0 && eventSlave.chastityPenis === 0) {
				seX(subSlave, "oral", eventSlave, "penetrative");
			} else if (canDoVaginal(eventSlave)) {
				seX(subSlave, "oral", eventSlave, "vaginal");
			} else {
				actX(subSlave, "oral");
			}
			eventSlave.trust += 2;
			subSlave.trust += 2;

			App.Events.addParagraph(frag, t);
			return frag;
		}

		function butt() {
			const sexTarget = (canDoVaginal(subSlave) && subSlave.vagina !== 0) ? "vaginal" : "anal";
			t = [];

			t.push(`你靠近过去，专注地盯着${subSlave.slaveName}裸露而脆弱的臀部。${eventSlave.slaveName}`);
			if (canSee(eventSlave)) {
				t.push(`看到你走近，然后顺着你的视线看去，`);
			} else {
				t.push(`notices your approach,`);
			}
			t.push(`很快，${him} 便意识到你大概的意图。你看到 ${his} 的嘴角带着情欲的恶意向上翘起。${He} 向后靠在厨房台面的边缘，用 ${him} 拉着 ${subSlave.slaveName}，然后伸手向下`);
			if (subSlave.butt > 6) {
				t.push(`一把抓住${subSlave.slaveName}硕大的屁股，`);
			} else if (subSlave.butt > 3) {
				t.push(`抓住 ${subSlave.slaveName} 的大臀部，`);
			} else {
				t.push(`抓住${subSlave.slaveName}可爱的屁股，`);
			}
			t.push(`把 ${him2} 向上拉起。${subSlave.slaveName} 觉得 ${he2} 明白了意思，便跳了上来，用 ${his2} 双腿缠住 ${eventSlave.slaveName} 的`);
			if (eventSlave.belly >= 5000) {
				if (eventSlave.bellyPreg >= 2000) {
					t.push(`gravid`);
				} else {
					t.push(`rounded`);
				}
				t.push(`middle`);
			} else {
				t.push(`waist`);
			}
			t.push(`而且 ${his2} ${arms2} 在 ${eventSlave.slaveName} 的周围`);
			if (subSlave.belly >= 5000) {
				t.push(`肩${hasBothArms(subSlave) ? "s" : ""}，将他们`);
				if (eventSlave.bellyPreg >= 2000) {
					t.push(`pregnancies`);
				} else {
					t.push(`bellies`);
				}
				t.push(`together`);
			} else {
				t.push(`肩部${hasBothArms(subSlave) ? "s" : ""}。`);
			}
			t.push(`${eventSlave.slaveName}`);
			if (subSlave.butt > 6) {
				t.push(`掰开${subSlave.slaveName}巨大的臀部，露出`);
			} else if (subSlave.butt > 3) {
				t.push(`掰开${subSlave.slaveName}健康饱满的臀瓣，露出`);
			} else {
				t.push(`掰开${subSlave.slaveName}的臀部，炫耀那`);
			}
			if (subSlave.anus > 2) {
				t.push(`lewd slit`);
			} else if (subSlave.anus > 1) {
				t.push(`inviting anus`);
			} else {
				t.push(`pretty rosebud`);
			}
			t.push(`在它们之间。${subSlave.slaveName}只有短暂的一刻去纳闷为什么${his2}的臀部会被这样掰开，随后${he2}就感觉到`);
			if (V.PC.dick !== 0) {
				t.push(`your cockhead`);
			} else if (subSlave.anus > 2) {
				t.push(`你的手，摆成喙状`);
			} else if (subSlave.anus > 1) {
				t.push(`three fingers`);
			} else {
				t.push(`two fingers`);
			}
			if (sexTarget === "vaginal") {
				t.push(`描绘${his2}的阴道唇，然后滑入其中。`);
			} else {
				t.push(`抵住${his2}的肛门，然后进入其中。`);
			}
			t.push(`${He2} 试图从 ${eventSlave.slaveName} 身边转开，好好地向你问好，但 ${eventSlave.slaveName} 不让 ${him2} 这么做，于是 ${he2} 试着在 ${eventSlave.slaveName} 的嘴里含糊地嘟囔一声问候，最后只好痉挛般地挥了挥 ${hasBothArms(subSlave) ? "one hand" : "a foot"}。这一过程笨拙却诱人，而你的那种令人分心的感觉更让它显得急切`);
			if (sexTarget === "vaginal") {
				t.push(`fucking ${him2}.`);
			} else {
				t.push(`fucking ${his2} 臀部。`);
			}
			t.push(`你本可以更有创意地处理这种情况，但那种……的感觉`);
			if (V.PC.dick !== 0) {
				t.push(`阴茎根部周围有一个肛门括约肌`);
			} else {
				t.push(`一边用手指操弄顺从奴隶的顺从肛门，一边用另一只手照顾自己`);
			}
			t.push(`从未厌倦。为什么要让事情复杂化？一小时后，你让那些fucktoys疲惫地朝淋浴间走去，<span class="devotion inc">性满足</span>，并且被${(sexTarget === "anal") ? "anally" : "thoroughly"}支配。`);
			eventSlave.devotion += 2;
			subSlave.devotion += 2;
			if (sexTarget === "vaginal") {
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(subSlave, 5, 0, V.PC);
				}
			} else {
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(subSlave, 5, 1, V.PC);
				}
			}
			seX(subSlave, sexTarget, V.PC, "penetrative", 2);
			seX(eventSlave, "oral", subSlave, "oral", 2);
			if (canDoVaginal(eventSlave) && eventSlave.vagina !== 0) {
				seX(eventSlave, "vaginal", V.PC, "penetrative");
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(eventSlave, 5, 0, V.PC);
				}
				seX(eventSlave, "oral", subSlave, "oral");
			}
			if (canDoAnal(subSlave) && subSlave.anus !== 0) {
				seX(eventSlave, "anal", V.PC, "penetrative");
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(eventSlave, 5, 0, V.PC);
				}
				seX(eventSlave, "oral", subSlave, "oral");
			}

			return t;
		}
	}
};
