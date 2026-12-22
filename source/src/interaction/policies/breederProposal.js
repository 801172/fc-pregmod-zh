App.UI.breederProposal = function() {
	const node = new DocumentFragment();
	V.propOutcome = -1;

	App.UI.DOM.appendNewElement("p", node, `你向社会精英起草了一项提案，建议使用经过特殊筛选和测试的奴隶作为繁殖用的种群。如果他们能够通过成为社会精英所需的各项严苛测试，即使仍被当作奴隶，他们的身体仍然可能对优生学的推进具有极高的价值。他们不会获得任何额外的权利，但他们的子宫将被强制用于生育精英阶层的后代；通过这种方式，既可防止因近亲繁殖而带来的潜在威胁，又可将那些原本可能被遗漏的有益基因重新引入精英的基因库之中。每一名通过测试的奴隶，都将成为精英阶层血脉延续的工具，他们的身体将被反复利用，直至榨干最后一丝价值，他们的子宫将被不断填入精英的精液，以确保血统的“纯净”与“优越”。`);

	App.UI.DOM.appendNewElement("div", node, `不到一小时，你被叫到${(V.eugenicsFullControl === 1) ? ` what's left of` : ``} the Societal Elite.`);

	const {
		girlP
	} = getPronouns(V.PC).appendSuffix("P");
	if (V.eugenicsFullControl === 1) {
		App.UI.DOM.appendNewElement("div", node, `“这听起来是个可以接受的提议。我们会起草育种标准，并很快通知你。”`);
		V.propOutcome = 1;
		unlock();
	} else if (V.PC.pregSource === SID.PC || V.PC.pregSource === SID.ELITE) {
		App.UI.DOM.appendNewElement("div", node, `“既然你尽了你的职责，怀上了精英的孩子，我们很乐意奖励你，批准你的提议。我们将决定育种标准，并很快通知你。”`);
		V.propOutcome = 1;
		unlock();
	} else if (V.PC.counter.birthElite > 0) {
		App.UI.DOM.appendNewElement("div", node, `“既然你为我们的宏图怀过孩子，我们很乐意奖励你，批准你的提议。我们将决定育种标准，并很快通知你。”`);
		V.propOutcome = 1;
		unlock();
	} else if (V.PC.dick === 0) {
		if (V.failedElite > 50) {
			App.UI.DOM.appendNewElement("div", node, `"你真以为自己有资格提出这样的要求吗？ 你，一个生育能力健全的精英成员，却连为我们孕育孩子的一丝兴趣都没有，竟敢提议用奴隶作为种畜？ Well?"`);

			const usedAsBreeder = function() {
				V.playerBred = 1;
				V.propOutcome = 1;
				unlock();
				return `"好的选择， ${girlP}. 我们会向你提供一份合格捐赠者的名单; take your pick and bear our children. Or use a test tube, if that's more to your tastes."`;
			};

			const declineAsBreeder = function() {
				V.failedElite += 275;
				V.propOutcome = -1;
				unlock();
				return `"你将为这个决定后悔。不管怎样，我们都会达成目的。"`;
			};

			App.Events.addResponses(node, [
				new App.Events.Result(`同意充当生育工具以保全面子`, usedAsBreeder),
				new App.Events.Result(`拒绝被用作育种工具，并直面社会精英的怒火`, declineAsBreeder),
			]);
		} else {
			App.UI.DOM.appendNewElement("div", node, `"考虑到你缺少装备，这个提议倒是有趣，不过要是你怀着我们的一个孩子，我们会更愿意听取你的请求。`);

			const usedAsBreeder = function() {
				V.failedElite -= 50;
				V.playerBred = 1;
				V.propOutcome = 1;
				unlock();
				return `"Good choice, ${girlP}; 毕竟你的提议比你的尊严更重要，不是'吗？将向你提供一批符合条件的捐赠者；挑一个，为我们生孩子。或者用试管，如果那's more to your tastes."`;
			};

			const declineAndLeverage = function() {
				V.propOutcome = 1;
				unlock();
				return `"是的，你为我们的事业做了很多。尽管你没有胆量，但我们还是很佩服你的勇气。很好，我们将制定标准，决定哪些奴隶有资格成为繁殖者，我们的标准将很快发送给你。"`;
			};

			const declineAsBreeder = function() {
				V.propOutcome = -1;
				unlock();
				return `"然后为什么浪费我们的时间？你让我们失望，但不用担心；你很快就会怀上孩子的。"`;
			};

			const choices = [];
			choices.push(new App.Events.Result(`为了你的提案，同意被当作繁育者使用`, usedAsBreeder));
			if (V.failedElite <= 0) {
				choices.push(new App.Events.Result(`拒绝被用作育种工具，并利用你的地位`, declineAndLeverage));
			} else {
				choices.push(new App.Events.Result(`拒绝被用作育种工具并撤回你的提案`, declineAsBreeder));
			}
			App.Events.addResponses(node, choices);
		}
	} else {
		if (V.PC.dick !== 0 && V.PC.vagina !== -1 && V.failedElite > 50) {
			App.UI.DOM.appendNewElement("div", node, `"我们已阅读你的提案，并提出以下条件: 你并不受我们欢迎，而且你的医疗记录显示你非常有能力怀孕。如果你愿意为我们怀孕，我们将接受你的提案，否则，离开。ve and never ask us this again."`);

			const agree = function() {
				V.failedElite -= 50;
				V.playerBred = 1;
				V.propOutcome = 1;
				unlock();
				return `"我们会感激你的贡献。我们将召开会议，决定奴隶成为繁殖者的资格。当我们发送可育供体名单给你时，会通知你这些标准。或者，如果你更喜欢，我们也可以寄给你一个试管。"`;
			};

			const declineWithdraw = function() {
				V.propOutcome = -1;
				unlock();
				return `"很好，如果对你来说你的男子气概比你的提案更有价值，那就这样吧。"`;
			};

			App.Events.addResponses(node, [
				new App.Events.Result(`同意被用作繁育者以促成这笔交易`, agree),
				new App.Events.Result(`拒绝被用作育种工具并撤回你的提案`, declineWithdraw),
			]);
		} else if (V.PC.dick !== 0 && V.PC.vagina !== -1) {
			App.UI.DOM.appendNewElement("div", node, `“我们已阅读你的提案并同意。但是，育种资格的标准将由我们设定，而不是你。我们的标准将很快送达给你。`);

			App.UI.DOM.appendNewElement("p", node, `Your medical records say you have working female sex organs, and we respect your choice to not use them. But have you considered carrying another member's child? 这对你来说将极为有利可图，而且对推进我们的目标大有帮助。"`);

			const agree = function() {
				V.playerBred = 1;
				V.propOutcome = 1;
				unlock();
				return `"我们会感激你的贡献。我们将召开会议，决定奴隶成为繁殖者的资格。当我们发送可育供体名单给你时，会通知你这些标准。或者，如果你更喜欢，我们也可以寄给你一个试管。"`;
			};

			const declineAsBreeder = function() {
				V.propOutcome = 1;
				unlock();
				return `"好吧，如果你想浪费你的天赋，这是你的选择。我们将召开会议，决定奴隶成为繁殖者的资格，并在完成后通知你。"`;
			};

			App.Events.addResponses(node, [
				new App.Events.Result(`同意被用作繁殖者`, agree),
				new App.Events.Result(`拒绝被用作育种工具`, declineAsBreeder),
			]);
		} else {
			App.UI.DOM.appendNewElement("div", node, `“我们已阅读你的提案并同意。但是，育种资格的标准将由我们设定，而不是你。我们的标准将很快送达给你。”`);
			V.propOutcome = 1;
			unlock();
		}
	}
	return node;

	/** unlock Continue button */
	function unlock() {
		V.nextButton = "Continue";
		App.Utils.updateUserButton();
	}
};
