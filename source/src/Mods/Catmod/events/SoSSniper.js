// cSpell:ignore damk, Sakhmat, Abna

App.Events.RESosSniper = class RESosSniper extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seeCats !== 0,
			() => V.projectN.status > 4
		];
	}

	execute(node) {
		let r = new SpacedTextAccumulator(node);
		let gameover = false;

		App.UI.StoryCaption.encyclopedia = "塞赫迈特之子";

		if (S.Bodyguard) {
			App.Events.drawEventArt(node, S.Bodyguard);
		}
		const {
			He,
			he, his,
		} = getPronouns(S.Bodyguard ? S.Bodyguard : {pronoun: App.Data.Pronouns.Kind.neutral});

		const slave = GenerateNewSlave(null, {minAge: 18, maxAge: 32, disableDisability: 1});
		generateSalonModifications(slave);
		slave.face = random(50, 100);
		slave.origin = "$He 曾是塞赫麦特之子的一员精锐狙击手，曾在生态建筑另一端用远距离射击险些成功刺杀你，随后在一场紧张的枪战中被你的帝国骑士俘获。";
		slave.intelligenceImplant = 30;
		slave.career = "a sniper";
		slave.skill.combat = 70;
		slave.devotion = -100;
		slave.trust = random(-20, 10);
		slave.weight = random(-20, 30);
		slave.muscles = random(20, 80);
		slave.waist = random(10, 80);
		eyeSurgery(slave, "both", "normal");
		slave.shouldersTat = either("flowers", "部落图案", "亚洲艺术");
		slave.custom.tattoo = "$He把塞赫麦特之子的橙色太阳纹在$his的脖子上，标志着$him是一名高级特工。";

		r.push(`今天天气格外好，你决定拜访自己生态建筑城中几位较有名望的市民——在自由城，若真诚友谊不是迅速遭人背后捅刀的捷径，你或许会把这类人称作“朋友”。当你正与其中一位名流在他豪华公寓的高台上愉快交谈时，他那布满老茧的手指突然抓住你的手腕，力道大得几乎要捏碎骨头，同时他的呼吸喷在你耳边，带着酒气和血腥味，低声咒骂着：“快趴下。” ${V.assistant.name} 给你发来一条紧急消息：快趴下。`);
		r.toParagraph();

		if (V.PC.skill.warfare >= 60) {
			r.push(`你甚至没时间去想。战斗本能瞬间接管了你的身体，你猛地扑倒在地，一道东西擦着你的头飞掠而过，近得削下了一缕头发，紧接着以足以将木头砸得粉碎的力道砸在你身旁的地面上。在你意识清醒之前，你的身体已经明白，自己正在被射击，子弹的冲击力让你的皮肤紧绷，血液在耳膜中轰鸣，肾上腺素狂飙，四肢因恐惧与紧张而颤抖。`);
			if (S.Bodyguard) {
				r.push(`${S.Bodyguard.slaveName} 扶你起来，并用 ${his} 的身体护住你，同时你和那名市民本人一起被匆匆带进他的公寓。`);
			} else {
				r.push(`和那个受惊的男人本人一起跳起来，奔向那名公民的公寓。`);
			}
			r.push(`两发子弹击中了你周围的木头，你们几乎跳进了市民的公寓，又一发子弹在你关上门时击碎了门框。`);
		} else if (!S.Bodyguard || S.Bodyguard.intelligence + S.Bodyguard.intelligenceImplant <= 60) {
			r.push(`你对这条奇怪的信息眨了一下眼。然而，这也就是子弹从半座弧形建筑的另一端穿越空气飞来，以惊人的速度击中你头部正面，穿透颅骨，从后脑勺喷涌而出，将你的脑浆如灰白色的浓稠液体般喷溅到你刚才说话的市民身上，溅湿了他的衣服和皮肤。好消息是，你的死亡是瞬间的、毫无预兆的，而且完全无痛，因为狙击子弹的力量以恐怖的冲击力将你的头颅从身体上撕裂，颅骨碎裂，脑组织飞溅，仿佛你的头颅被生生扯下，血肉模糊，惨不忍睹。`);
			gameover = true;
		} else {
			r.push(`你对着这条信息困惑地眨了下眼，随即${S.Bodyguard.slaveName}扑倒了你，${his}的肩膀炸开一团血雾，因为${he}替你挡下了一颗显然是冲着你来的子弹。${He}痛呼出声，但看起来这一击并不致命；即便受伤流血，${he}仍护住你，让你和受惊的市民一起匆忙进入那间敞着门的公寓，更多的子弹在你四周击中，你狼狈地窜进掩体。当你把门在身后关上时，最后一颗子弹将木门打得木屑四溅。`);
			cashX(-1000, "event", S.Bodyguard);
			healthDamage(S.Bodyguard, 60);
		}
		r.toParagraph();

		if (gameover) {
			r.push(`第二天，塞赫麦特之子发布了一段宣传视频，其中详细展示了你死亡时的血腥场面——你的内脏被撕裂，血液喷溅而出，身体被撕成碎片，画面被标榜为“对新世界腐朽无政府暴政的胜利”。这一切的另一线希望是，你不在那里，看不到你死后你的生态建筑部队与附近塞赫麦特小组之间立即爆发的血腥冲突与残酷厮杀。`);
			r.toParagraph();
			App.Events.LocalGameOver(node);
		} else {
			r.push(`突然袭击过后，你气喘吁吁，${V.assistant.name}通知你，他们已经追踪到枪击来自第三区的某处。狙击手没能打出致命一击，现在无疑正在收拾东西准备离开。如果你想有一线希望追查到他们，就必须立刻派出搜索队。`);
			r.toParagraph();

			const choices = [];
			if (V.arcologies[0].FSNeoImperialistLaw1 === 1) {
				choices.push(new App.Events.Result(`封锁该区域，并通知你的帝国骑士带领市民外出搜寻枪手`, impResponse));
			}
			if (V.arcologies[0].FSRomanRevivalistLaw === 1) {
				choices.push(new App.Events.Result(`封锁该区域，并通知你的禁卫军带领市民外出搜寻枪手`, romanResponse));
			}
			if (V.mercenaries === 5) {
				choices.push(new App.Events.Result(`封锁该区域，并通知你的${V.mercenariesTitle}派出猎杀小队`, mercResponse));
			}
			choices.push(new App.Events.Result(`只要封锁该区域，并派出搜索队寻找枪手`, lockdown));

			App.Events.addResponses(node, choices);
		}

		function impResponse() {
			let r = new SpacedTextAccumulator();
			let sniperEscape;
			if (either(1, 2, 3) === 1) {
				sniperEscape = 1;
				r.push(`搜寻了几个小时后，你那些涂装鲜艳的骑士空手而归，咒骂着说那里仿佛从未有人出现过。`);
			} else if (random(1, 2) === 1) {
				sniperEscape = 2;
				r.push(`也许三十分钟后，你听到来自骑士搜索区域的猛烈枪声。大约五分钟之后，一名身穿鲜红色盔甲的骑士将一具尸体扛在肩上，把它扔在你面前的地上，尸体布满弹孔，还标有塞赫梅特之子的标志。"我们抓到了那个混蛋，老爷。"骑士慢悠悠地说。他用另一只手将一支损坏的狙击步枪扔在尸体旁边。`);
			} else {
				sniperEscape = 3;
				r.push(`大约三十分钟后，你听到你的骑士们正在搜索的区域传来响亮的枪声。大约五分钟后，一名身穿鲜红盔甲的骑士给你带来了一名被沉重铁镣铐住的俘虏，其身上穿着带有塞赫麦特之子标志的防弹衣。他另一只手把一支损坏的狙击步枪扔到你面前的地上。`);
			}
			r.toParagraph();
			if (sniperEscape === 1) {
				r.push(`这次暗杀企图以及随后的逃亡已经<span class="red">吓到</span>了许多市民，即便你已经<span class="red">赔偿</span>了狙击子弹给富裕精英的财产造成的损失。几天后，一名路过的商人经过生态建筑时递给你一个信封，说他受托把它转交给你。里面只有一张纸条，除了上面的一行字外完全空白：“很快见面。”信封上印着一个橙色太阳的标志。`);
				V.arcologies[0].prosperity -= 1;
				repX(-2000, "event");
			} else if (sniperEscape === 2) {
				r.push(`成功躲过暗杀企图并杀死刺客，让你赢得了 <span class="green">公民的钦佩</span>，他们认为你惩罚刺客是坚强的表现，尤其是在你 <span class="red">支付</span>了狙击子弹对富裕精英财产造成的损害之后。第二天，塞赫梅特之子发布了一则“新闻”更新，内容是他们的头目戴着面罩站在他的办公桌前。`);
				r.toParagraph();
				r.push(`"今天，一位塞赫梅特的仆人在试图刺杀一位享乐主义的新世界富豪时被殉道了。这并不是我们第一次尝试，也不会是最后一次。下次，我们将会在他的名字上刻上完成任务的子弹。阿布纳·萨赫马特·达姆克-" 你关闭了报告。这就是你所需要看到的全部内容。`);
				V.arcologies[0].prosperity += 1;
				repX(2000, "event");
			} else if (sniperEscape === 3) {
				r.push(`成功躲过暗杀企图并抓获刺客，让你赢得了 <span class="green">公民的钦佩</span>，他们认为你惩罚刺客是坚强的表现，尤其是在你 <span class="red">支付</span>了狙击子弹对富裕精英财产造成的损害之后。第二天，塞赫梅特之子发布了一则“新闻”更新，内容是他们的头目戴着面罩站在他的办公桌前。`);
				r.toParagraph();
				r.push(`“今天，塞赫麦特的一名仆人在试图刺杀一名享乐主义的新世界富豪时殉难。敌人俘虏了我们的一员——迟早我们会救出他们，或者也许他们会醒来发现背后插着一把匕首。很快，他们就会明白把一名圣子纳入麾下——哪怕作为奴隶——是多么严重的错误。Abna Sakhmat damk-”你关掉了报告。这差不多就是你需要看到的全部内容。`);
				V.arcologies[0].prosperity += 1;
				repX(2000, "event");
				newSlave(slave);
			}
			r.toParagraph();
			return r.container();
		}

		function romanResponse() {
			let r = new SpacedTextAccumulator();
			let sniperEscape;
			if (either(1, 2, 3) === 1) {
				sniperEscape = 1;
				r.push(`搜寻了几个小时后，你那些全副武装的禁卫公民空手而归，咒骂着说那里仿佛从未有人出现过。`);
			} else if (random(1, 2) === 1) {
				sniperEscape = 2;
				r.push(`也许三十分钟后，你听到来自市民搜索区域的猛烈枪声。大约五分钟之后，一群看起来粗鲁的哈斯塔提市民将一具尸体扛在肩上，把它扔在你面前的地上，尸体布满弹孔，还标有塞赫梅特之子的标志。"我们抓到了那个肮脏的家伙。"扛着尸体的哈斯塔提说道。他用另一只手将一支损坏的狙击步枪扔在尸体旁边。`);
			} else {
				sniperEscape = 3;
				r.push(`大约三十分钟后，你听到市民搜索的区域传来响亮的枪声。大约五分钟后，一群相貌粗犷的哈斯塔蒂市民给你带来一名俘虏，他被沉重的铁镣铐捆着，身上穿着带有塞赫麦特之子标志的防弹衣。他用另一只手把一支损坏的狙击步枪扔到你面前的地上。`);
			}
			r.toParagraph();
			if (sniperEscape === 1) {
				r.push(`这次暗杀企图以及随后的逃亡已经<span class="red">吓到</span>了许多市民，即便你已经<span class="red">赔偿</span>了狙击子弹给富裕精英的财产造成的损失。几天后，一名路过的商人经过生态建筑时递给你一个信封，说他受托把它转交给你。里面只有一张纸条，除了上面的一行字外完全空白：“很快见面。”信封上印着一个橙色太阳的标志。`);
				V.arcologies[0].prosperity -= 1;
				repX(-2000, "event");
			} else if (sniperEscape === 2) {
				r.push(`成功躲过暗杀企图并杀死刺客，让你赢得了 <span class="green">公民的钦佩</span>，他们认为你惩罚刺客是坚强的表现，尤其是在你 <span class="red">支付</span>了狙击子弹对富裕精英财产造成的损害之后。第二天，塞赫梅特之子发布了一则“新闻”更新，内容是他们的头目戴着面罩站在他的办公桌前。`);
				r.toParagraph();
				r.push(`"今天，一位塞赫梅特的仆人在试图刺杀一位享乐主义的新世界富豪时被殉道了。这并不是我们第一次尝试，也不会是最后一次。下次，我们将会在他的名字上刻上完成任务的子弹。阿布纳·萨赫马特·达姆克-" 你关闭了报告。这就是你所需要看到的全部内容。`);
				V.arcologies[0].prosperity += 1;
				repX(2000, "event");
			} else if (sniperEscape === 3) {
				r.push(`成功躲过暗杀企图并抓获刺客，让你赢得了 <span class="green">公民的钦佩</span>，他们认为你惩罚刺客是坚强的表现，尤其是在你 <span class="red">支付</span>了狙击子弹对富裕精英财产造成的损害之后。第二天，塞赫梅特之子发布了一则“新闻”更新，内容是他们的头目戴着面罩站在他的办公桌前。`);
				r.toParagraph();
				r.push(`“今天，塞赫麦特的一名仆人在试图刺杀一名享乐主义的新世界富豪时殉难。敌人俘虏了我们的一员——迟早我们会救出他们，或者也许他们会醒来发现背后插着一把匕首。很快，他们就会明白把一名圣子纳入麾下——哪怕作为奴隶——是多么严重的错误。Abna Sakhmat damk-”你关掉了报告。这差不多就是你需要看到的全部内容。`);
				V.arcologies[0].prosperity += 1;
				repX(2000, "event");
				newSlave(slave);
			}
			r.toParagraph();
			return r.container();
		}

		function mercResponse() {
			let r = new SpacedTextAccumulator();
			let sniperEscape;
			if (either(1, 2, 3) === 1) {
				sniperEscape = 1;
				r.push(`搜寻了几个小时后，你的${V.mercenariesTitle}空手而归，咒骂着说那里仿佛从未有人出现过。`);
			} else if (random(1, 2) === 1) {
				sniperEscape = 2;
				r.push(`大约三十分钟后，你听到来自你${V.mercenariesTitle}正在搜索的区域传来激烈的枪声。大约五分钟后，一小队全副武装的雇佣兵带着一具尸体来到你面前，他们将尸体拖在地上，尸体布满弹孔，并标有塞赫迈特之子的标志。"我们抓住了那家伙。"雇佣兵小队的军士嘟囔着。他用另一只手将一支损坏的狙击枪扔在尸体旁边。`);
			} else {
				sniperEscape = 3;
				r.push(`大约三十分钟后，你听到你${V.mercenariesTitle}正在搜索的区域传来响亮的枪声。大约五分钟后，一小队全副重甲的雇佣兵给你带来了一名被沉重铁镣铐住的俘虏，其身上穿着带有塞赫麦特之子标志的防弹衣。其中一人把一支损坏的狙击步枪扔到你面前的地上。`);
			}
			r.toParagraph();
			if (sniperEscape === 1) {
				r.push(`这次暗杀企图以及随后的逃亡已经<span class="red">吓到</span>了许多市民，即便你已经<span class="red">赔偿</span>了狙击子弹给富裕精英的财产造成的损失。几天后，一名路过的商人经过生态建筑时递给你一个信封，说他受托把它转交给你。里面只有一张纸条，除了上面的一行字外完全空白：“很快见面。”信封上印着一个橙色太阳的标志。`);
				V.arcologies[0].prosperity -= 1;
				repX(-2000, "event");
			} else if (sniperEscape === 2) {
				r.push(`成功躲过暗杀企图并杀死刺客，让你赢得了 <span class="green">公民的钦佩</span>，他们认为你惩罚刺客是坚强的表现，尤其是在你 <span class="red">支付</span>了狙击子弹对富裕精英财产造成的损害之后。第二天，塞赫梅特之子发布了一则“新闻”更新，内容是他们的头目戴着面罩站在他的办公桌前。`);
				r.toParagraph();
				r.push(`"今天，一位塞赫梅特的仆人在试图刺杀一位享乐主义的新世界富豪时被殉道了。这并不是我们第一次尝试，也不会是最后一次。下次，我们将会在他的名字上刻上完成任务的子弹。阿布纳·萨赫马特·达姆克-" 你关闭了报告。这就是你所需要看到的全部内容。`);
				V.arcologies[0].prosperity += 1;
				repX(2000, "event");
			} else if (sniperEscape === 3) {
				r.push(`成功躲过暗杀企图并抓获刺客，让你赢得了 <span class="green">公民的钦佩</span>，他们认为你惩罚刺客是坚强的表现，尤其是在你 <span class="red">支付</span>了狙击子弹对富裕精英财产造成的损害之后。第二天，塞赫梅特之子发布了一则“新闻”更新，内容是他们的头目戴着面罩站在他的办公桌前。`);
				r.toParagraph();
				r.push(`“今天，塞赫麦特的一名仆人在试图刺杀一名享乐主义的新世界富豪时殉难。敌人俘虏了我们的一员——迟早我们会救出他们，或者也许他们会醒来发现背后插着一把匕首。很快，他们就会明白把一名圣子纳入麾下——哪怕作为奴隶——是多么严重的错误。Abna Sakhmat damk-”你关掉了报告。这差不多就是你需要看到的全部内容。`);
				V.arcologies[0].prosperity += 1;
				repX(2000, "event");
				newSlave(slave);
			}
			r.toParagraph();
			return r.container();
		}

		function lockdown() {
			let r = [];
			r.push(`搜寻了几个小时后，你的卫兵空手而归，咒骂着说那里仿佛从未有人出现过。这次刺杀企图以及随后的逃脱<span class="reputation dec">吓坏</span>了许多市民，即便你为狙击子弹对富裕精英的财产造成的损坏<span class="prosperity dec">支付</span>了赔偿。几天后，一名路过的商人经过生态建筑群时递给你一个信封，说他受人之托要把它交给你。里面只有一张纸条，除了单独一行文字外完全空白：“回头见。”信封上印着一个橙色太阳的标志。`);
			V.arcologies[0].prosperity -= 1;
			repX(-2000, "event");
			return r;
		}
	}
};
