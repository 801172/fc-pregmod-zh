App.Events.refsRomanStoicism = class refsRomanStoicism extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.arcologies[0].FSPaternalist > random(25, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0),
			() => V.arcologies[0].FSRomanRevivalist > random(25, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0),
		];
	}

	execute(node) {
		const cost = 3000;

		App.Events.addParagraph(node, [`在${V.arcologies[0].name}复兴古罗马文明是许多市民的转折点。起初他们只穿托加袍和斯托拉袍，在与配偶和奴隶的性癖游戏中角色扮演。但凭借耐心和金钱，你成功让他们明白了追求新罗马愿景的真正意义。你把一群奴隶贩子和投机者改造成了一座由爱国市民组成的城市，他们准备保卫家园和他们新发现的文化。对于你最富有的同侪而言，选择罗马生活方式也包括像罗马人那样进行哲学思考。因此他们研习斯多葛主义，并创造了一个适合这个复兴罗马时代的新版本。那些虔诚的斯多葛主义者甚至买下奴隶来教导他们，然后与他们一起进行哲学探讨。`]);

		App.Events.addParagraph(node, [`当你在集市广场漫步时，偶然遇到一群公民正在听一位斯多葛派哲学家演讲。但与那些你熟知的富有思想家不同，这位斯多葛派哲学家和他的听众看起来都是贫穷的公民。他的一些听众显得更加贫穷绝望。他们恐惧于债务导致不可避免的奴役，需要建议。或者至少需要希望。`]);

		const choices = [];
		choices.push(new App.Events.Result(`Keep walking`, ignore));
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
			r.push (`当你穿过观众走向哲学家和贫穷市民时，你的出现迅速被注意到。你告诉他们，他们的担忧已被听见，他们不应害怕未来。他们有一天可能会被奴役，你向他们保证，在你家长式的社会里，他们会得到妥善照顾，但今天他们仍将保持自由，因为你会替他们偿还当前的债务。感激的市民找不到足够有力的话语来回报你的慷慨，他们将在接下来的一周里向每个遇到的人<span class="reputation inc">祝福你的名字</span>。`);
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
