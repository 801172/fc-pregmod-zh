// cSpell:ignore doggishly

App.Events.CMRESSCatLove = class CMRESSCatLove extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canMove,
				s => s.race === "catgirl",
				s => s.devotion > 90,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, His, him, himself, girl
		} = getPronouns(eventSlave);
		const {title} = getEnunciation(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave);

		let t = [];
		t.push(`深夜，你从办公室走向卧室时，${eventSlave.slaveName}在走廊里靠近你，双手把什么东西藏在${his}身后。${His}的尾巴在${him}身后紧张地左右摆动。你刚张嘴想问${he}拿着什么，颤抖的猫${girl}就把${his}的手臂伸到${him}面前给你看`);
		if (eventSlave.intelligence + eventSlave.intelligenceImplant > 80) {
			t.push("一幅美丽的手绘图画，将你描绘成一位神一般的形象，下方是一大群各不相同的猫娘面孔。");
			App.Events.addParagraph(node, t);

			t = [];
			t.push(`${eventSlave.slaveName} ${himself}醒目地展示在图像底部猫人们的中央，他们全都仰望着你，脸上挂着大大的、充满崇拜的笑容，尖耳朵竖得高高的，几乎要戳到你的脸。明亮的金色色调让它看起来像宗教圣像，但环绕你的不是光环，而是两根结构复杂的基因管，管壁上还沾着黏液和血迹，仿佛刚刚从某个实验中取出；尼斯科维茨博士和其他几位面容枯瘦的科学家面孔像天使一样悬浮在你周围，他们的眼窝深陷，嘴角裂开，露出森白的牙齿，仿佛随时会扑过来撕咬你。它制作得极其精良，甚至还镶嵌了几样闪闪发光的小东西，似乎是${eventSlave.slaveName}随手能找到的东西，那些东西上还沾着干涸的体液，散发着腐臭的气味，让人作呕。`);
			if (canTalk(eventSlave)) {
				t.push(
					Spoken(eventSlave, `"我，呃，想给你做点好东西，${title}……"`),
					`${he}把圣像递向你时，${eventSlave.slaveName}怯生生地喵了一声。`,
					Spoken(eventSlave, `"你创造了我们所有人，而且，嗯，你那么好，那么漂亮，什么都好……" `)
				);
			} else {
				t.push(`${He} 只是把圣像递出来，用一双大大的 ${App.Desc.eyesColor(eventSlave)} 盯着你，希望你能明白其中的意思。`);
			}
			App.Events.addParagraph(node, t);
		} else if (eventSlave.intelligence + eventSlave.intelligenceImplant > 50) {
			t.push("一件优雅的小型黏土雕塑，描绘你被几个快乐的猫娘环绕。");
			App.Events.addParagraph(node, t);

			t = [];
			t.push(`${He}用颤抖的手把小雕塑递给你，在你端详${his}的猫船工艺品时，很难平衡这个笨重的东西。雕塑出乎意料地漂亮；你周围的一个奴隶显然应该是${eventSlave.slaveName}，他们全都亲昵地蹭着你，脸上各自带着费力塑造出的幸福表情。`);
			if (canTalk(eventSlave)) {
				t.push(
					Spoken(eventSlave, `“我想你可能会喜欢更好的礼物，所以我在工坊里找了些黏土，做了这个，${title}。”`),
					`${eventSlave.slaveName} 说道，费力地抱着那件笨拙的雕塑。`,
					Spoken(eventSlave, `"你对我这么好，我也这么喜欢你，我，呃，想给你点东西，表示我有多爱你……" `)
				);
			} else {
				t.push(`${He} 顺从地递出雕塑让你检查，${he} 急切地等待你的评判，${his} 头顶的耳朵抽动着。`);
			}
			App.Events.addParagraph(node, t);
		} else if (eventSlave.intelligence + eventSlave.intelligenceImplant > 35) {
			t.push("一幅漂亮的画，画着你们两人幸福地依偎在一起。");
			App.Events.addParagraph(node, t);

			t = [];
			t.push(`${He}自豪地展示着那幅画。画得意外地好，尤其是考虑到${his}那双笨拙、毛茸茸的手，而且${he}把你所有特征都画得很讨喜，还让${eventSlave.slaveName}像旧时代的女友一样深情地依偎在你胸前。很明显，${he}为画这个花了不少功夫，可能是在完成当天任务后的${his}空闲时间里画的。`);
			if (canTalk(eventSlave)) {
				t.push(
					Spoken(eventSlave, `“希望你喜欢，${title}！”`),
					`${eventSlave.slaveName}说道，在你端详那幅漂亮的画时急切地注视着你的脸。`,
					Spoken(eventSlave, `“我真的很努力地做了，不过没关系，因为我全程都能看着你的脸，而你非常漂亮，${title}……”`)
				);
			} else {
				t.push(`${He} 热情地把画递过来，显然为 ${his} 的作品感到自豪，默默等着你决定是否也为它感到自豪。`);
			}
			App.Events.addParagraph(node, t);
		} else {
			t.push("一颗用红色手工纸剪成的心，上面画着你和一位猫娘手牵手微笑的粗糙图案。");
			App.Events.addParagraph(node, t);

			t = [];
			t.push(`仔细一看，那个粗糙的猫咪形象显然是想表现${eventSlave.slaveName}，而你们俩正站在一行看起来像用蜡笔写的大号白色文字上方，上面写着 "I LUV U ${V.PC.title !== 0 ? `MASTER` : `MISTRESS`}". 你看着这幅简单的画时，${eventSlave.slaveName} 微微颤抖了一下。`);
			if (canTalk(eventSlave)) {
				t.push(
					Spoken(eventSlave, `"我……我很抱歉 ${title}……"`),
					`${eventSlave.slaveName} 虚弱地喵了一声，仍捧出 ${his} 的心。`,
					Spoken(eventSlave, `“我、我想像其他人一样给你做点漂亮的东西，因为我太、太爱你了，但我画得没他们好，${title}……我、我希望你喜欢……”`)
				);
			} else {
				t.push(`${He} 把他那颗小小的纸心递给你，睁大 ${App.Desc.eyesColor(eventSlave)} 盯着你，${his} 的耳朵预先耷拉下来，显然料到你会讨厌这份粗糙的礼物。`);
			}
			App.Events.addParagraph(node, t);
		}

		App.Events.addResponses(node, [
			new App.Events.Result(`告诉${him}，${he}可以用真挚的${PC.dick !== 0 ? "blowjob" : "cunnilingus session"}最能展现对${his}的忠诚`, blowjob),
			new App.Events.Result(`收下礼物，让 ${him} 依偎着你`, cuddle),
			new App.Events.Result(`把它挂在展示柜里`, displaycase),
			new App.Events.Result(`把它撕成两半，斥责${him}浪费时间制作毫无价值的小玩意，并叫${him}回去干活`, breakheart),
		]);

		function blowjob() {
			let t = [];
			t.push(`你收下${eventSlave.slaveName}的礼物，并告诉${him}，${he}若是用${his}双膝跪下、发自内心地为你${PC.dick !== 0 ? "a blowjob" : "some pussy eating"}，就更能让你看出${he}有多在乎你。`);
			if (eventSlave.sexualFlaw !== "hates oral") {
				t.push(`猫${girl}朝你亮出一个满是锋利猫牙的笑容，让你在短暂的一瞬重新考虑了自己的决定，随后${he}蹲下身，把${his}屁股撅得足够开，好让你看清那两瓣毛茸茸的臀肉，同时${he}把你的裤子往下褪，然后`);
				if (eventSlave.skill.oral >= 80) {
					if (PC.dick !== 0) {
						t.push(`给你一个壮丽而充满爱意的`);
						if (canPenetrateThroat(V.PC)) {
							t.push(`喉交，将你的阴茎尽可能地插入${his}的喉咙中`);
						} else {
							t.push(`吸吮，用${his}的舌头逗弄你整个阴茎`);
						}
						t.push(`在用 ${his} 柔软、毛茸茸的手从你的睾丸中挤出最后一滴精液的同时，`);
					} else {
						t.push(`熟练而激烈地舔舐你，将 ${his} 粗糙的猫舌深入你的阴道，直到 ${he} 带你达到一阵颤抖的高潮，`);
					}
					t.push(`<span class="devotion inc">尖尖的耳朵一直在 ${his} 头顶开心地抽动。</span>`);
				} else if (eventSlave.skill.oral > 40) {
					if (PC.dick !== 0) {
						t.push(`给你一个熟练的口交，小心地避免用 ${his} 的獠牙刮伤你的阴茎，而 ${he} 很快`);
						if (canPenetrateThroat(V.PC)) {
							t.push(`带你达到强烈的高潮，顺着${his}喉咙，`);
						} else {
							t.push(`用你的高潮填满 ${his} 的嘴巴，`);
						}
					} else {
						t.push(`用力用舌头舔你，将 ${his} 软嫩的鼻尖埋在你的阴蒂上，而 ${he} 从你的阴道中榨出高潮，`);
					}
					t.push(`<span class="devotion inc">毛茸茸的尾巴一直在 ${him} 身后摇摆，几乎像狗一样。</span>`);
				} else {
					t.push(`${PC.dick !== 0 ? `does ${his} 最好给你好好口交，主要是紧张地尽量避免把你的阴茎割到 ${his} sharp fangs until ${his} 温热而生涩的嘴终于从你身上引出一阵高潮,` : `eats you out amateurishly, ${his} 粗糙的猫舌微微刮擦着你的褶皱，同时 ${he} 将其缠绕扭转，最终把你送上高潮,`}`);
					t.push(`<span class="devotion inc">尖尖的耳朵一直在${his}头上深情地颤动个不停。</span>`);
				}
				eventSlave.devotion += 2;
			} else {
				t.push(`${He}由于${his}<span class="devotion dec">口交厌恶，</span>厌恶地看了你一眼，但还是跪下，${his}双膝着地，不情愿地${PC.dick !== 0 ? "gives you a powerful blowjob" : "eats you out passionately"}，你一射精就立刻擦${his}嘴。`);
				eventSlave.devotion -= 2;
			}
			seX(eventSlave, "oral", V.PC, "penetrative");
			return t;
		}

		function cuddle() {
			let t = [];
			t.push(`你轻轻接过手工礼物，拍了拍${eventSlave.slaveName}，摸了摸${his}毛茸茸的头，并向${him}保证它很漂亮。猫${girl}的整张脸立刻亮了起来，${he}将${himself}朝你猛扑过来，用${his}毛茸茸的手臂环住你的腰，抱得那么紧，你只好把${his}的礼物放到地上，以免掉落。猫${girl}被紧紧抱在你胸前，你能听到${him} <span class="trust inc">像马达一样对着你呼噜呼噜</span>，在紧拥中把${his}的尾巴在${him}身后甩来甩去。${He}什么也没再说，只是<span class="devotion inc">充满爱意地对着你呼噜呼噜</span>，直到你从这只忠心的猫${girl}的怀抱中挣脱出来，回去继续工作。`);
			eventSlave.trust += 5;
			eventSlave.devotion += 5;
			return t;
		}

		function displaycase() {
			let t = [];
			t.push(`你牵起${eventSlave.slaveName}的手，手里还拿着${his}的小礼物，把${him}领到你的办公室。当${he}困惑地看着你时，你小心翼翼地拿起那`);
			if (eventSlave.intelligence + eventSlave.intelligenceImplant > 80) {
				t.push(`从${his}手中接过那件美丽的圣像，用私人钥匙一拧打开展示柜，把它放进去。${eventSlave.slaveName}花了一会儿才反应过来发生了什么，随后露出你见过${him}最灿烂的笑容，把${his}的头贴在你胸口。`);
				if (canTalk(eventSlave)) {
					t.push(Spoken(eventSlave, `"我很高兴你喜欢它，${title}！",`));
				} else {
					t.push(`${He}从${his}喉咙深处发出如此强烈的呼噜声，你贴着胸口都能听见，`);
				}
				t.push(`心中充满了<span class="trust inc">安全感</span>和<span class="devotion inc">来自${his}心底的爱。</span>`);
				addTrinket(`catgirl icon`, {name: eventSlave.slaveName, id:eventSlave.ID});
			} else if (eventSlave.intelligence + eventSlave.intelligenceImplant > 50) {
				t.push(`来自${his}双手的优雅黏土雕塑，你用私人钥匙轻轻一转打开展示柜，把它放了进去。${eventSlave.slaveName}花了一会儿才明白发生了什么，随后笑得比你以前见过的${him}笑容都要灿烂，还把${his}的头贴在你的胸前，泪水在${his}眼中打转。`);
				if (canTalk(eventSlave)) {
					t.push(
						Spoken(eventSlave, `"你是最棒的——全世界最棒的${title}，${title}！"`),
						`${He} 抱着你低吼着，`
					);
				} else {
					t.push(`${He}从${his}喉咙深处发出如此强烈的呼噜声，你贴着胸口都能听见，`);
				}
				t.push(`心中充满了<span class="trust inc">安全感</span>和<span class="devotion inc">来自${his}心底的爱。</span>`);
				addTrinket(`cat clay sculpture`, {name: eventSlave.slaveName, id:eventSlave.ID});
			} else if (eventSlave.intelligence + eventSlave.intelligenceImplant > 35) {
				t.push(`从 ${his} 手中接过画得漂亮的图片，用你的私钥一拧打开展示柜，把它放进去。${eventSlave.slaveName} 花了一会儿才反应过来发生了什么，然后惊愕地喵了一声，张开 ${his} 的嘴，又半喵了一声，结结巴巴地说。${canTalk(eventSlave) ?`"你——你真的那么喜欢吗，${title}？" ${He} 发出吱吱声，随后，泪水在 ${his} 眼角泛起，猛地扑上来，紧紧而温暖地环抱住你的腰。` : `Incapable of saying anything further, ${he} 只是猛地扑向你，紧紧抱住你，勒得你的肋骨几乎都要被挤碎，泪水在 ${his} 目光。`} ${He}心中充满了那种<span class="trust inc">安全感</span>和<span class="devotion inc">来自${his}心底的爱</span>，而这只源于真挚的爱慕。`);
				addTrinket(`cat drawing`, {name: eventSlave.slaveName, id:eventSlave.ID});
			} else {
				t.push(`从 ${his} 手中接过手工纸做的心形，用私人钥匙一拧打开展示柜，把它放了进去。${eventSlave.slaveName} 看看你，看看展示柜，又看看你，然后突然放声大哭。`);
				if (canTalk(eventSlave)) {
					t.push(
						Spoken(eventSlave, `"${title}——我、我好爱你——"`),
						`${He}几乎呜咽起来，随后紧紧抱住${himself}的腰，紧得像是${he}要把你的肋骨都挤碎一样。`
					);
				} else {
					t.push(`${He} 只是抽泣了一会儿，然后带着毛茸茸的温暖紧紧抱住你，你发誓能感觉到 ${his} 的心跳贴着你的心跳。`);
				}
				t.push(`${He}内心充满了那种<span class="trust inc">安全感</span>和<span class="devotion inc">发自${his}心底的爱</span>，而这种感觉只源于真正的爱慕。`);
				addTrinket(`cat crayon`, {name: eventSlave.slaveName, id:eventSlave.ID});
			}
			eventSlave.trust += 20;
			eventSlave.devotion += 20;
			return t;
		}

		function breakheart() {
			let t = [];
			t.push(`你从颤抖的猫${girl}手中接过这份充满爱意的礼物，猛地一下将它撕成两半，任由两片碎块落在地上。${eventSlave.slaveName}愣愣地看了你一会儿，随后泪水开始从${his}眼角涌出。当你张嘴想斥责${him}时，${he}开始<span class="devotion dec">无法控制地抽泣起来，</span>放声大哭，哭得又响又难看，让你根本没法说话。当你命令${him}停下时，${he}转过身去，仍在抽噎，<span class="trust dec">冲出了走廊</span>，而你的其他一些奴隶则满脸惊恐与震惊地看着这一幕。其中一个跟在痛哭的猫身后小跑出去，大概要么是去安慰${him}，要么是想趁${him}脆弱的时候强奸${he}。你恼火不已，记下一笔，打算稍后严厉惩罚这些不听话的猫奴隶。`);
			eventSlave.trust -= 10;
			eventSlave.devotion -= 40;
			return t;
		}
	}
};
