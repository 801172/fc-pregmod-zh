App.Events.PMercenaries = class PMercenaries extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.mercenaries === 0
		];
	}

	execute(node) {
		V.nextButton = "Continue";
		V.mercenaries = 0;
		V.mercenariesTitle = "mercenaries";

		let price = 5000;
		if (V.PC.skill.warfare >= 100) {
			price = 2500;
		} else if (V.PC.skill.warfare >= 50) {
			price = 3725;
		}

		App.Events.addParagraph(node, [`另一波安全恐慌正在席卷自由城市。而这一次，它并非基于谣言和危言耸听。在地球的另一端，一座自由城市今天被一支旧世界军队洗劫。这座自由城市为数不多的高科技防御者和大量无人机给进攻者造成了惨重伤亡，鲜血洒满了街道，残肢断臂随处可见，但最终纯粹的数量优势将他们耗垮，士兵们像野兽般撕碎了最后的抵抗者，将他们的内脏扯出，丢在泥泞中。`]);

		App.Events.addParagraph(node, [`你的自由城市与邻国关系良好，不像那座不幸遭到洗劫的城市，它旁边是一个正陷入全面崩溃并寻找方便目标的国家。然而，没人能说这种局面能持续多久。你一直在监视的那座生态建筑附近，那个陷入困境的小国局势正日益恶化${(V.nationHate > 0) ? ", 而如果有关你奴役了他们一些弱势公民的谣言传开，那里的人们或许就有理由恨你" : ""}。`]);

		App.Events.addParagraph(node, [
			`许多旧世界国家面临的预算困难导致失业士兵寻找雇佣兵工作。你可以轻松雇佣其中一些人保护生态建筑，并在必要时在民兵中作战。`,
			App.UI.DOM.makeElement("span", "这是独一无二的机会。", "bold"),
			`如果没有这次安全惊吓，你不太可能说服任何自由奔放的租户哪怕待在永久武装驻地附近。`
		]);
		const discount = (V.PC.skill.warfare >= 50 || V.PC.career === "arcology owner");
		const choices = [];
		choices.push(new App.Events.Result(
			`在生态建筑中驻扎一个班`, quarter,
			App.Events.makeNode([
				`This will cost ${cashFormat(price)} ${discount
					? `and some upkeep, <span class="技术娴熟的玩家">因你的雇佣兵人脉而有所减少。</span>`
					: `并需承担高额的维护费用。`}`
			])
		));
		choices.push(new App.Events.Result(
			`在生态建筑中驻扎一个排`, platoon,
			App.Events.makeNode([
				`This will cost ${cashFormat(price * 2)} ${discount
					? `and some upkeep, <span class="技术娴熟的玩家">因你的雇佣兵人脉而有所减少。</span>`
					: `并需承担高额的维护费用。`}`
			])
		));
		choices.push(new App.Events.Result(`不要在你的生态建筑中驻扎军队`, plead3rd));
		App.Events.addResponses(node, choices);

		function quarter() {
			repX(-100, "event");
			cashX(forceNeg(price), "mercenaries");
			V.mercenaries = 1;
			if (V.secExpEnabled > 0) {
				V.SecExp.units.mercs.free = 15;
			}
			return `你雇佣了一些声誉良好的雇佣兵，为他们配备了精良的装备，并安排他们驻扎在${V.arcologies[0].name}。武装人员巡逻的景象已经<span class="red">冒犯了一些较为自由奔放的公民</span>，他们来自${V.arcologies[0].name}。`;
		}

		function platoon() {
			repX(-500, "event");
			cashX(forceNeg(price * 2), "mercenaries");
			V.mercenaries = 3;
			if (V.secExpEnabled > 0) {
				V.SecExp.units.mercs.free = 30;
			}
			return `你雇佣了一整排声誉良好的雇佣兵，由一名经验丰富的军官指挥，为他们配备了精良的装备，并安排他们驻扎在${V.arcologies[0].name}。大量武装人员巡逻的景象已经<span class="red">深深冒犯了一些较为自由奔放的公民</span>，他们来自${V.arcologies[0].name}。`;
		}

		function plead3rd() {
			V.mercenaries = 0;
			return `让武装人员永久值守太过分了。${V.arcologies[0].name}的安保系统非常强大，只能由它们来承担。`;
		}
	}
};
