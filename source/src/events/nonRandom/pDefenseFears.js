App.Events.PDefenseFears = class PDefenseFears extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.mercenaries < 3
		];
	}

	execute(node) {
		V.nextButton = " "; /* hide button until user makes a selection */
		V.fcnn.push("……雇佣雇佣兵作为抵御旧世界的防御力量……");

		App.Events.addParagraph(node, [`一群拥有奴隶的市民代表前来见你。尽管他们还没经历过像你与自由之女打交道那样令人不安的事，但动荡与革命的谣言正在自由城市中流传。他们对缺少保护生态建筑的军队感到不满，甚至有人低声抱怨你没有为他们提供足够的保护，生怕自己在某个夜晚被暴徒拖走，或被奴隶主的拳头打得满地找牙。这在自由城市社会短暂的历史中算得上相当大的发展；仅仅几个月前，集体防御的想法还会引发激烈争议，甚至有人因为提出这个念头而被绑在广场上鞭打。现在，雇佣兵市场仍然是雇主市场；你可以轻松雇到一些人，甚至能让他们在你的地盘上操练，用鞭子抽打那些不服从的士兵，以此展示你的权威。或者，你的市民大概会同意通过认购来资助他们——提“税”这个词可不识趣，但你也可以让他们跪着签署契约，用血指印代替笔迹，以示忠诚。`]);

		App.Events.addParagraph(node, [
			App.UI.DOM.makeElement("span", "这是一个独特且非常重要的机会", "bold"),
			`且绝不可轻视。`
		]);

		const choices = [];
		choices.push(new App.Events.Result(`通过订阅安装一个完整排`, subscription));
		choices.push(
			new App.Events.Result(
				`自费部署一整排士兵`, yourExpense, App.Events.makeNode([`这将花费${cashFormat(10000)}，并且${(V.PC.skill.warfare >= 100 || V.PC.career === "arcology owner") ? `some upkeep, <span class="技术娴熟的玩家">reduced by your mercenary contacts</span>` : `incur significant upkeep costs`}`])
			)
		);
		choices.push(new App.Events.Result(`拒绝在你的生态建筑中驻扎如此多的军队`, plead3rd));
		App.Events.addResponses(node, choices);

		function subscription() {
			V.nextButton = "Continue";
			App.Utils.updateUserButton();/* unlock Continue button */
			repX(-500, "event");
			V.mercenaries = 3;
			return `你雇佣了一整排信誉良好的雇佣兵和一名老兵军官来指挥他们，为他们配备了顶级的武器与防弹衣，并安排他们在生态建筑群中驻扎，每间宿舍都配备了床铺、浴室与私密空间。他们的薪酬采用托管方式；你支付的一大笔一次性款项将作为担保，其利息将构成他们的薪酬。许多武装人员巡逻的景象让忧心忡忡的奴隶主们安心，但他们<span class="red">怨恨</span>不得不亲自采取这一举措，甚至在私下里低声咒骂着，仿佛这些雇佣兵的枪口正对着他们自己的阴茎，让他们感到无比羞辱与屈辱。`;
		}

		function yourExpense() {
			V.nextButton = "Continue";
			App.Utils.updateUserButton();/* unlock Continue button */
			repX(2500, "event");
			cashX(-10000, "mercenaries");
			V.mercenaries = 3;
			return `你雇佣了一整排信誉良好的雇佣兵和一名经验丰富的老兵军官来统领他们，为他们配备了顶级的武器与防具，并安排他们驻扎在生态建筑群内。他们的薪水是通过托管账户发放；你一次性支付的巨额款项不仅作为他们的保证金，其产生的利息也将成为他们日常的薪酬。如今，成群结队的武装士兵在街道上巡逻的身影，令那些忧心忡忡的奴隶主们感到安心，他们对你在这场防御战中所付出的努力与保障，<span class="green">心怀感激</span>。`;
		}

		function plead3rd() {
			V.nextButton = "Continue";
			App.Utils.updateUserButton();/* unlock Continue button */
			V.arcologies[0].prosperity = Math.trunc(V.arcologies[0].prosperity * 0.8);
			repX(-1000, "event");
			return `认为生态建筑群脆弱不堪的共识引发了你最富有、最有价值的公民的<span class="red">大逃亡</span>，而你的声誉<span class="red">遭受</span>严重损害。`;
		}
	}
};
