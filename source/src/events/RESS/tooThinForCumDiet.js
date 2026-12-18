App.Events.RESSTooThinForCumDiet = class RESSTooThinForCumDiet extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}


	actorPrerequisites() {
		return [
			/** @param {FC.SlaveState} s */
			[
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canWalk,
				canTalk,
				s => s.dietCum > 0,
				s => s.diet === "fattening",
				s => s.trust >= -50,
				s => s.fetish !== "cumslut",
				s => s.weight < -30,
				s => s.health.condition > -80,
				s => s.behavioralFlaw !== "anorexic",
				s => s.sexualFlaw !== "self hating",
				s => (s.fetishStrength <= 60 || s.fetishKnown !== 1),
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, girl
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);

		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave);

		let t = [];
		t.push(`你在办公室里处理顶层公寓请购单的繁琐事务，这时你看到`);
		t.push(contextualIntro(V.PC, eventSlave, true));
		t.push(`出现在你的门外。${He}在门厅外徘徊，从入口处探出${his}的头，看起来非常不确定是否该打扰你。你停下手中的事，叫${him}进来。${He}起初有些迟疑，但随后${he}顺从地走进你的办公室。${He}是`);
		if (App.Data.clothes.get(eventSlave.clothes).exposure >= 4) {
			t.push(`被迫一直保持裸体，而 ${his} 身体最引人注目的地方是`);
		} else {
			t.push(`被迫整天穿着${eventSlave.clothes}，但即便隔着${his}的衣服，也很容易看出`);
		}
		if (eventSlave.belly >= 100000) {
			if (eventSlave.bellyPreg >= 3000) {
				t.push(`${his} ${belly} 怀孕的身形完全压过了 ${his} 瘦小的身体。`);
			} else {
				t.push(`${his} ${belly} 膨胀的肚子使 ${his} 瘦小的身体显得极其渺小。`);
			}
		} else if (eventSlave.belly >= 15000) {
			if (eventSlave.bellyPreg >= 3000) {
				t.push(`${his}沉重的孕肚完全占据着${his}瘦削的身体。`);
			} else {
				t.push(`${his}极度胀大的肚子完全占据了${his}瘦削的身体。`);
			}
		} else if (eventSlave.belly >= 10000) {
			if (eventSlave.bellyPreg >= 3000) {
				t.push(`${his} 明显的孕肚占据着 ${his} 瘦削的身体。`);
			} else {
				t.push(`${his}极度鼓胀的肚子占据着${his}瘦削的身体。`);
			}
		} else if (eventSlave.belly >= 5000) {
			if (eventSlave.bellyPreg >= 3000) {
				t.push(`庞大的${his}孕肚被拿来与${his}瘦削的身体作比较。`);
			} else {
				t.push(`庞大的${his}鼓胀肚子被拿来与${his}瘦削的身体作比较。`);
			}
		} else if (eventSlave.belly >= 1500) {
			if (eventSlave.bellyPreg > 0) {
				t.push(`明显的${his}逐渐隆起的孕肚与${his}瘦削的身体很不相称。`);
			} else {
				t.push(`明显可见${his}腹部的曲线贴着${his}瘦削的身体。`);
			}
		} else if (eventSlave.belly >= 150) {
			if (eventSlave.bellyPreg > 0) {
				t.push(`明显的${his}早期怀孕与${his}瘦削的身体很不相称。`);
			} else {
				t.push(`明显可见${his}植入物的曲线贴着${his}瘦削的身体。`);
			}
		} else {
			t.push(`skinny ${he} 是。`);
		}
		if (eventSlave.weight > -80) {
			t.push(`${He}并非全是皮包骨，但${he}也差不多了。${His}`);
		} else {
			t.push(`${He}瘦得让${he}看起来不太健康。${His}`);
		}

		if (eventSlave.boobs < 600) {
			t.push(eventSlave.boobs < 300 ? `tiny` : `small`);
			t.push("胸部几乎难以察觉");
			t.push(eventSlave.belly >= 5000 ? `above ${his} bloated` : `against ${his} concave`);
			if (FutureSocieties.isActive('FSSlimnessEnthusiast')) {
				t.push(`肚子，鉴于你的弧光城市偏爱苗条的${girl}，那可能是一种非常吸引人的样子。`);
			} else {
				t.push(`腹部，对大多数客户来说，这让 ${him} 成为一个不太吸引人的妓女`);
			}
		} else {
			t.push(eventSlave.boobs < 900 ? "large" : "massive");
			t.push(`胸部与${his}的形成鲜明对比`);
			t.push(eventSlave.belly >= 150 ? "thin, bloated frame," : "concave belly");
			t.push(`而且虽然很可观，它们在一个${girl}身上显得格外突出，而这个${girl}在其他方面看起来`);
			t.push(eventSlave.weight > -80 ? "slightly" : "alarmingly");
			t.push(`营养不良。${His}${eventSlave.faceShape}的脸上明显露出矛盾，而且`);
		}
		t.push(canSee(eventSlave) ? `${his} ${App.Desc.eyesColor(eventSlave)} 变换` : `${he} glances about`);
		t.push(`带着紧张不安的能量。${He} 显然不确定 ${he} 是否应该说出 ${he} 来这里要说的话。`);
		App.Events.addParagraph(node, t);
		t = [];
		t.push(`当你终于问${him}${he}想要什么时，${he}犹豫了片刻，然后突然似乎获得了${his}`);
		if (eventSlave.accent > 1) {
			t.push(`勇气，说话带着极其浓重的口音。`);
		} else if (eventSlave.accent > 0) {
			t.push(`勇气，说话带着可爱的小口音。`);
		} else {
			t.push("courage.");
		}
		t.push(Spoken(eventSlave, `"请${Master}，我实在太饿了！看起来我只能吃精液。这太恶心了！求求你！我必须吃这么多。我可以再吃点正常的食物吗？求求你${Master}，我实在太饿了。我需要真正的食物！"`));
		App.Events.addParagraph(node, t);
		t = [];
		t.push(`It's true, cum`);
		t.push(eventSlave.dietCum === 1 ? "supplemented" : "based");
		t.push(`食物可能会让${girl}很难受`);
		t.push(`那些尚未完全习惯于充当性娱乐玩具的人——尤其是当你命令她们为此增重时。你看着`);
		if (eventSlave.belly >= 1500) {
			t.push(`gravid,`);
		}
		t.push(`瘦弱的妓女并考虑你的选择。`);

		App.Events.addParagraph(node, t);
		t = [];

		App.Events.addResponses(node, [
			(eventSlave.chastityAnus === 1)
				? new App.Events.Result(`给贫穷的${girl}一个喘息的机会，让${him}暂时离开${his}的饮食计划，这样${he}就能安全地达到更健康的体重`, safely)
				: new App.Events.Result(),
			(canDoAnal(eventSlave))
				? new App.Events.Result(`给这个瘦骨嶙峋的妓女一个粗暴的肛交作为答案`, buttfuck, virginityWarning())
				: new App.Events.Result(),
			new App.Events.Result(`使用春药和正面强化，让${his}的精液饮食更可接受`, aphrodisiac),
		]);

		function virginityWarning() {
			if ((eventSlave.anus === 0) && (eventSlave.dietMilk === 1)) {
				return `此选项将剥夺 ${his} 的肛门处女膜，并从 ${his} 的饮食中移除乳制品。`;
			} else if (eventSlave.anus === 0) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			} else if (eventSlave.dietMilk === 1) {
				return `此选项将从 ${his} 的饮食中移除乳汁。`;
			}
			return null;
		}


		function safely() {
			t = [];
			t.push(`你默默打量着${eventSlave.slaveName}绝望的脸，在椅子上前倾查看终端。你确认`);
			if (eventSlave.dietCum === 1) {
				t.push(`${his}的食物用精液调味补充。`);
			} else {
				t.push(`${he} 正被喂食大量精液。`);
			}
			t.push(`而 ${his}`);
			if (eventSlave.dietCum === 2) {
				t.push(`extreme`);
			}
			t.push(`饮食仍被设计成`);
			if (eventSlave.dietCum === 2) {
				t.push(`barely`);
			}
			t.push(`提供 ${he} 所需的营养，如果 ${he} 留不住这些东西，${he} 就无法增重`);
			if (eventSlave.pregKnown === 1 && eventSlave.preg > eventSlave.pregData.normalBirth / 4) {
				t.push(`重量，尤其是随着${his}变大`);
				if (eventSlave.pregType > 1) {
					t.push(`孩子们正尽可能汲取养分。`);
				} else {
					t.push(`孩子正尽可能汲取养分。`);
				}
			} else {
				t.push("weight.");
			}
			t.push(`你在键盘上敲了几下，更改了${his}的命令，好让${he}吃到营养丰富得多且不含精液的饮食。不过，你明确警告${him}，${V.assistant.name}会监视${him}，而且一旦${he}达到更有吸引力的体重，你可能会改变主意。${He}对你千恩万谢，`);
			if (eventSlave.vagina !== 0) {
				t.push(`甚至试图为表感激而献出 ${his} 的身体供人使用，`);
			}
			t.push(`但你只是把${him}打发走了。你发现自己担心，允许奴隶决定自己吃什么、不吃什么会让你变得软弱，但你仁慈的决定已经对${his}的态度产生了<span class="devotion inc">积极影响。</span> ${He} <span class="trust inc">对你多了一点信任</span>。`);
			eventSlave.trust += 2;
			eventSlave.devotion += 2;
			eventSlave.dietCum = 0;
			return t;
		}

		function buttfuck() {
			t = [];
			let frag = document.createDocumentFragment();
			t.push(`你在书桌后站起身。${He}畏缩了一下，但还是站稳${his}脚跟，${his}的嘴唇微微颤抖。你慢慢走向${him}，打量着${his}`);
			t.push(eventSlave.belly >= 100 ? `bloated,` : `smooth,`);
			t.push(`瘦削的身体，当你消失在${him}后面时，你碰着${his}的肩膀。${He}开始哭了起来，当你`);
			if (V.PC.dick === 0) {
				t.push(`从墙上取下一个巨大的橡胶假阳具配件，装到你的穿戴式假阳具上。`);
			} else {
				t.push(`解开裤腰带，${him} 感觉你温热的阴茎紧贴着 ${his} 紧实而骨感的大腿逐渐变硬。`);
			}
			t.push(`你二话不说，也没有任何客套，把${him}向前一推，让${he}弯下腰，压在你的书桌上。${him}开始流泪，因为${he}感觉到你的`);
			t.push(V.PC.dick === 0 ? `massive rubber dong` : `hard, thick cock`);
			t.push(`正在用力抵着 ${his} 的无保护肛门。`);
			App.Events.addParagraph(frag, t);

			t = [];
			t.push(`当你给${him}机会修改${his}的请求时，${he}照做了。`);
			t.push(Spoken(eventSlave, `"请，${Master}，对不起！请不要fuck我的屁股！我会吃掉你想要的所有精液！请！"`));
			t.push(`${He} screams`);
			if (eventSlave.accent > 1) {
				t.push(`带着${his}浓重的口音`);
			}
			t.push(`as you force your`);
			if (V.PC.dick === 0) {
				t.push(`strap-on`);
			} else {
				t.push(`self`);
			}
			t.push(`将${his}虚弱挣扎的身体按在你不留情的办公桌上，插进${his}的屁眼。每一次残暴的顶撞，<span class="trust dec">惊恐的泪水</span>都会顺着${his}的脸流下；你凑到${his}耳边，提醒${him}奴隶无权向主人要求自己需要什么。你知道什么对${him}最好，而现在，${his}恰当的角色就是做一个热切的小容器，承接自由城市精液市场的产物。${his}的工作就是按${his}主人的心意吞下精液，就这么简单，除非${he}被告知另有安排。你操着这个被精液灌养的贱货的屁眼，直到${he}只是躺在那里，接受${his}矫正性的肛奸。`);
			if (eventSlave.anus === 0) {
				t.push(`<span class="virginity loss">${His} ${eventSlave.butt < 5 ? 'skinny' : 'plump'}的小屁股现在已经被调教开了。</span>`);
			}
			t.push(`${He} 随着你胯部的每一次挺动而轻声啜泣，而当你终于`);
			if (V.PC.dick !== 0) {
				t.push(`再次将精液注入 ${his}`);
				t.push(eventSlave.weight < -80 ? `emaciated body and` : `bony body and`);
			}
			t.push(`拔出来，你指示`);
			if (eventSlave.dietCum === 1) {
				t.push(`${V.assistant.name} 将大幅增加 ${his} 饮食中的精液含量。你不会再有奴隶告诉你 ${he} 吃什么。${eventSlave.slaveName}`);
				if (canHear(eventSlave)) {
					t.push(`hears your instructions`);
				} else {
					t.push(`正确猜出你肢体语言背后的含义`);
				}
				t.push(`一边往前走一边揉着${his}疼痛的臀部低声呜咽`);
			} else {
				t.push(`再找一个奴隶把那个破碎的妓女拖到厨房， ${he} 将在继续之前先接受额外的一顿厚实、奶油状的精液为基础的营养餐。`);
			}
			t.push(`到${his}的下一个任务。`);
			App.Events.addParagraph(frag, t);
			t = [];
			t.push(`${He}今天学到了宝贵的一课，真正明白了身为奴隶意味着什么，而这是${he} <span class="devotion dec">不会很快忘记的。</span>`);
			eventSlave.devotion -= 5;
			eventSlave.trust -= 5;
			if (eventSlave.anus === 0) {
				eventSlave.anus += 1;
			}
			VCheck.Anal(eventSlave, 1);
			if (eventSlave.dietCum === 1) {
				eventSlave.dietCum = 2;
				eventSlave.dietMilk = 0;
			}

			App.Events.addParagraph(frag, t);
			return [frag];
		}


		function aphrodisiac() {
			t = [];
			let frag = document.createDocumentFragment();
			t.push(`你在终端上快速查看了一下。${He}确实正在被喂食`);
			if (eventSlave.dietCum === 1) {
				t.push(`用精液补充味道的食物。`);
			} else {
				t.push(`大量的人类精液。`);
			}
			t.push(`你告诉${him}这是没办法的事。当你给奴隶${his}安排饮食时，是有原因的；就${eventSlave.slaveName}的情况而言，你正用${his}饮食把${him}变成更好的妓女。从${his}苦恼的脸上可以看出，${he}并不理解或认同你的观点，但你告诉${him}，你正好有办法改变${his}的看法。`);
			App.Events.addParagraph(frag, t);
			t = [];
			t.push(`你从办公桌的抽屉里拿出一大剂量的春药。它们很昂贵，但是一种强大的药物，可以以粗暴的方式操纵甚至最冷淡的妓女的性欲和口味。每名奴隶食物中包含的轻微剂量通常足以让顽固的奴隶逐渐改变态度，但有时更强烈的剂量可以作为一种有趣的方式来将厌恶转化为依赖。`);
			App.Events.addParagraph(frag, t);
			t = [];
			t.push(`你安抚 ${him} 并注射 ${his} 时，${eventSlave.slaveName} 颤抖着`);
			t.push(eventSlave.weight < -80 ? `bony` : `tiny`);
			t.push(`用强效药物作用于身体。当${he}开始微微出汗时，你就知道药效发作了，而且`);
			if (eventSlave.vagina > -1) {
				t.push(`${he} 开始漏出新鲜的爱液，顺着${his}颤抖的大腿流下。`);
			} else if (eventSlave.dick === 0) {
				t.push(`开始本能地转过身，向你献上${his}唯一的洞。`);
			} else {
				t.push(`${his} 的阴茎开始抬头。`);
			}
			t.push(`随后你安排${him}当天下午作为一场公司办公室派对的主要看点，在那里${he}将成为轮番口交和颜射的目标。你注意到${he}本周每天都被大量下药，接着又把${his}其余的下午都安排去执行类似任务，同时确保${he}仍照常处理${his}的常规工作。与此同时，你还指示厨房，让${he}吃下${he}能从分配器里吸食的尽可能多的精液类食物，以便为这些令人精疲力竭的荒唐行径补充体力。`);
			App.Events.addParagraph(frag, t);
			t = [];
			t.push(`到本周末，春药和${his}滑入无法逃避的精液浸泡日常已经起了作用，${he}已经开始<span class="fetish gain">把精液视为${his}日常生活中不可避免的一部分。</span> ${He}还设法<span class="improvement">长胖了一点。</span>多亏你通过极端药物疗法操纵了${his}巴甫洛夫反应，${his} <span class="health dec">健康受到了一些影响，</span>但${he}也<span class="devotion inc">更加依赖你</span>，这要归功于${his}`);
			if (eventSlave.addict === 0) {
				t.push(`<span class="cyan">新</span>`);
			} else {
				t.push(`<span class="cyan">发育中</span>`);
			}
			t.push(`<span class="cyan">对催情药成瘾。</span>`);
			eventSlave.devotion += 5;
			eventSlave.weight += 10;
			eventSlave.fetish = "cumslut";
			eventSlave.fetishKnown = 1;
			eventSlave.fetishStrength = 10;
			eventSlave.addict += 1;
			seX((eventSlave), "oral", "public", "penetrative", 50);
			healthDamage((eventSlave), 10);

			App.Events.addParagraph(frag, t);
			return [frag];
		}
	}
};
