App.UI.breederProposal = function() {
	const node = new DocumentFragment();
	V.propOutcome = -1;

	App.UI.DOM.appendNewElement("p", node, `你向社会精英起草了一项提案，建议使用经过特别测试的奴隶作为繁殖用的种群。如果他们能够通过加入社会精英所需的测试；即使作为奴隶，他们的身体也可能对优生学的发展具有价值。他们不会获得任何额外的权利，但他们的子宫将被用来生育精英子女；帮助防止近亲繁殖的潜在威胁，并将可能被遗漏的有益基因引入精英的基因库中。`);

	App.UI.DOM.appendNewElement("div", node, `不到一小时，你被叫到${(V.eugenicsFullControl === 1) ? ` what's left of` : ``} the Societal Elite.`);

	const {
		girlP
	} = getPronouns(V.PC).appendSuffix("P");
	if (V.eugenicsFullControl === 1) {
		App.UI.DOM.appendNewElement("div", node, `"That sounds like an acceptable proposal. We'll draft the standards for breeding stock and notify you shortly."`);
		V.propOutcome = 1;
		unlock();
	} else if (V.PC.pregSource === SID.PC || V.PC.pregSource === SID.ELITE) {
		App.UI.DOM.appendNewElement("div", node, `"Since you are doing your part and carrying an Elite child, we will gladly reward you by granting your proposal. We shall decide upon the standards for breeding stock and notify you shortly."`);
		V.propOutcome = 1;
		unlock();
	} else if (V.PC.counter.birthElite > 0) {
		App.UI.DOM.appendNewElement("div", node, `"Since you have carried children for our cause, we will gladly reward you by granting your proposal. We shall decide upon the standards for breeding stock and notify you shortly."`);
		V.propOutcome = 1;
		unlock();
	} else if (V.PC.dick === 0) {
		if (V.failedElite > 50) {
			App.UI.DOM.appendNewElement("div", node, `"你真以为自己有资格提出这样的要求吗？ 你，一个生育能力健全的精英成员，却连为我们孕育孩子的一丝兴趣都没有，竟敢提议用奴隶作为种畜？ Well?"`);

			const usedAsBreeder = function() {
				V.playerBred = 1;
				V.propOutcome = 1;
				unlock();
				return `"Good choice, ${girlP}. 我们会向你提供一份合格捐赠者的名单; take your pick and bear our children. Or use a test tube, if that's more to your tastes."`;
			};

			const declineAsBreeder = function() {
				V.failedElite += 275;
				V.propOutcome = -1;
				unlock();
				return `"You'll regret this decision. We'll have our way one way or another."`;
			};

			App.Events.addResponses(node, [
				new App.Events.Result(`同意充当生育工具以保全面子`, usedAsBreeder),
				new App.Events.Result(`Decline being used as a breeder and face the Societal Elites' wrath`, declineAsBreeder),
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
				return `"Yes, you have done much to further our cause. We respect the 'balls' on you, despite your lack of them. Very well, we shall set the standards for what shall qualify as breeding stock and our standards will be delivered to you shortly."`;
			};

			const declineAsBreeder = function() {
				V.propOutcome = -1;
				unlock();
				return `"Then why waste our time? You disappoint us, but don't worry; 你很快就会怀上孩子的。"`;
			};

			const choices = [];
			choices.push(new App.Events.Result(`为了你的提案，同意被当作繁育者使用`, usedAsBreeder));
			if (V.failedElite <= 0) {
				choices.push(new App.Events.Result(`Decline being used as a breeder and leverage your standing`, declineAndLeverage));
			} else {
				choices.push(new App.Events.Result(`Decline being used as a breeder and withdraw your proposal`, declineAsBreeder));
			}
			App.Events.addResponses(node, choices);
		}
	} else {
		if (V.PC.dick !== 0 && V.PC.vagina !== -1 && V.failedElite > 50) {
			App.UI.DOM.appendNewElement("div", node, `"我们已阅读你的提案，并提出以下条件: You are not well liked among us, and your medical records show you are quite capable of carrying a child. If you will carry our children, we will grant your proposal, otherwise, leave and never ask us this again."`);

			const agree = function() {
				V.failedElite -= 50;
				V.playerBred = 1;
				V.propOutcome = 1;
				unlock();
				return `"Your contributions will be appreciated. We shall convene to decide the qualifications for a slave to become a breeder. We will inform you of them when we send the list of eligible donors to breed you. Or send you a test tube, if that's more to your tastes."`;
			};

			const declineWithdraw = function() {
				V.propOutcome = -1;
				unlock();
				return `"很好，如果对你来说你的男子气概比你的提案更有价值，那就这样吧。"`;
			};

			App.Events.addResponses(node, [
				new App.Events.Result(`同意被用作繁育者以促成这笔交易`, agree),
				new App.Events.Result(`Decline being used as a breeder and withdraw your proposal`, declineWithdraw),
			]);
		} else if (V.PC.dick !== 0 && V.PC.vagina !== -1) {
			App.UI.DOM.appendNewElement("div", node, `"We have read your proposal and agree. However, we shall set the standards for what shall qualify as breeding stock, not you. Our standards will be delivered to you shortly.`);

			App.UI.DOM.appendNewElement("p", node, `Your medical records say you have working female sex organs, and we respect your choice to not use them. But have you considered carrying another member's child? 这对你来说将极为有利可图，而且对推进我们的目标大有帮助。"`);

			const agree = function() {
				V.playerBred = 1;
				V.propOutcome = 1;
				unlock();
				return `"Your contributions will be appreciated. We shall convene to decide the qualifications for a slave to become a breeder. We will inform you of them when we send the list of eligible donors to breed you. Or send you a test tube, if that's more to your tastes."`;
			};

			const declineAsBreeder = function() {
				V.propOutcome = 1;
				unlock();
				return `"Very well, if you wish to waste your gift, it is your prerogative. We shall convene to decide the qualifications for a slave to become a breeder and inform you upon completion."`;
			};

			App.Events.addResponses(node, [
				new App.Events.Result(`同意被用作繁殖者`, agree),
				new App.Events.Result(`Decline being used as a breeder`, declineAsBreeder),
			]);
		} else {
			App.UI.DOM.appendNewElement("div", node, `"We have read your proposal and agree. However, we shall set the standards for what shall qualify as breeding stock, not you. Our standards will be delivered to you shortly."`);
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
