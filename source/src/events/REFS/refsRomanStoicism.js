App.Events.refsRomanStoicism = class refsRomanStoicism extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.arcologies[0].FSPaternalist > random(25, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0),
			() => V.arcologies[0].FSRomanRevivalist > random(25, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0),
		];
	}

	execute(node) {
		const cost = 3000;

		App.Events.addParagraph(node, [`在${V.arcologies[0].name}复兴古罗马文明是许多市民的转折点。起初他们只穿着湿透的托加袍与黏腻的斯托拉裙，在与配偶及奴隶的变态游戏中扮演着各种角色，互相抽打、舔舐、灌酒，甚至在彼此的伤口中插入手指与阴茎。但凭借耐心和金钱，你成功地让他们明白追求新罗马愿景的真正意义——那是一种用血肉与灵魂去践行的信仰。你将一群嗜血的奴隶贩子与贪婪的投机者，彻底重塑成一座由狂热爱国者与狂信徒组成的城市，他们渴望用刀剑与火焰去捍卫自己的家园与刚刚被灌输进脑中的文化。对于你最富有的同侪而言，选择罗马生活方式也包括像罗马人那样进行哲学思考——他们一边舔舐着被鞭打至血肉模糊的奴隶，一边高声朗诵斯多葛主义的教义，甚至将哲学与性虐结合，创造出一个适合这个复兴罗马时代的新版本。那些虔诚的斯多葛主义者甚至买下奴隶，用铁链将他们锁在地下密室中，一边用皮鞭抽打他们的脊背，一边强迫他们跪着聆听哲学教诲，然后再将他们的血与精液混入葡萄酒，作为“智慧的象征”与“罗马精神的传承”来共同品饮。`]);

		App.Events.addParagraph(node, [`当你在集市广场漫步时，偶然撞见一群衣衫褴褛的市民围在一位斯多葛派哲学家身边，听他高谈阔论。与那些你熟悉的富有的思想家不同，这位哲学家和他的听众都是一副穷困潦倒的模样。其中一些人甚至更显凄惨，满脸绝望，仿佛连最后一丝希望都被债务压得粉碎。他们害怕着那无法逃避的奴隶命运，渴望得到哪怕一点点建议，哪怕只是片刻的希望。`]);

		const choices = [];
		choices.push(new App.Events.Result(`继续走`, ignore));
		if (V.cash >= cost) {
			choices.push(new App.Events.Result(`向最贫穷者提供经济支持`, pay, `将花费${cashFormat(cost)}`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏偿还他们债务所需的资金`));
		}
		choices.push(new App.Events.Result(`与斯多葛派哲人探讨哲学`, talk));
		App.Events.addResponses(node, choices);

		function ignore() {
			let r = [];
			r.push (`你觉得没必要干预。这位和善的哲学家似乎很清楚该如何回答那些即将被奴役的公民。首先，他们可以选择契约奴役的保护性质。你那些拥有奴隶的公民所抱有的家长式态度，也是他们不必害怕被奴役的另一个原因。`);
			return r;
		}

		function pay() {
			let r = [];
			repX(1500, "event");
			cashX(-cost, "event");
			r.push (`当你穿过观众，缓缓走向那位哲学家与那些衣衫褴褛的市民时，你的身影立即引发了骚动。你高声告诉他们，他们的忧虑已被听见，他们不该对未来的命运感到恐惧。你冷酷地提醒他们，总有一天，他们可能会沦为奴隶，但你温柔地向他们保证，在你那充满父爱般控制的社会中，他们将被妥善照料，至少今天，他们还能保有自由，因为你会亲自替他们偿还所有的债务。感激的市民们几乎跪倒在地，他们无法用任何言语来表达对你的感恩之情，于是他们决定，在接下来的一周里，他们会向每一个路过的陌生人 <span class="reputation inc"> 持续不断地高声呼唤你的名字 </span>，直到所有人都听见为止。`);
			return r;
		}

		function talk() {
			let r = [];
			r.push (`你表示希望与这位斯多葛主义者交谈。观众安静下来，那位哲学家与你辩论家长主义理想和后末日斯多葛主义。你的对话者和观众`);
			if (V.PC.rumor === "care") {
				repX(300, "event");
				r.push (`真心被你的话语以及你想让${V.arcologies[0].name}成为每个公民和奴隶都得到妥善照顾的避风港的愿望所说服。你成功消除了他们对被奴役的恐惧，并且<span class="reputation inc">赢得了他们的尊重。</span>`);
			} else if (V.PC.rumor === "force") {
				repX(-200, "event");
				r.push (`对你的话心存疑虑。听到父权主义的理想出自一个以武力获取所欲之物的知名人物之口，实在难以令人信服。想到会被像你这样的人奴役，甚至<span class="reputation dec">比他们原本害怕的还要可怕</span>。`);
			} else {
				repX(100, "event");
				r.push (`仔细倾听，但只能根据你的成就来相信你的话。你竟能说服奴隶主认同你的家长式观点，仅此一点就足以让听众对你<span class="reputation inc">有一点信心。</span>`);
			}
			return r;
		}
	}
};
