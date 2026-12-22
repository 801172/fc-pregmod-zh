App.Events.pLoanshark = class pLoanshark extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.loans.some(loan => loan.name === 'shark' && loan.deadline === V.week)
		];
	}

	execute(node) {
		V.nextButton = " ";

		const loan = V.loans.find(loan => loan.name === 'shark');

		App.Events.addParagraph(node, [`你从当地一个放高利贷的家伙那儿借了笔钱，现在到了该还钱的时候了。你收到了来自${V.assistant.name}的通知，说一名使者带着一队雇佣兵已经抵达，要来见你。这些人被带进来后，放贷人的代表清了清嗓子，缓缓开口说道。`]);
		App.Events.addParagraph(node, [`“我的记录显示你最近从我老板那里借走了${cashFormat(Math.trunc(loan.principal))}。是时候履行你那边的交易了。”`]);

		App.Events.addResponses(node, [
			V.cash > loan.full
				? new App.Events.Result(`付钱给那人`, pay)
				: new App.Events.Result(null, null, `你没有足够的现金偿还贷款`),
			getSlaves().some(slave => slaveCost(slave) > loan.full)
				? new App.Events.Result(`改为提供你的一名奴隶`, slave)
				: new App.Events.Result(null, null, `你没有任何价值足够抵偿贷款的奴隶`),
			new App.Events.Result(`拒绝`, refuse)
		]);

		function pay() {
			cashX(forceNeg(loan.full), "loan");
			V.loans.deleteAll(V.loans.find(loan => loan.name === 'shark'));

			V.nextButton = "Continue";
			App.Utils.scheduleSidebarRefresh();

			return `没必要再拖延了。你翻了个白眼，冷冷地命令 ${V.assistant.name} 立即把那笔钱转过去。特使确认一切已经办妥，满意地低下头，微微鞠躬，然后迅速朝随行的几个人点了点脑袋。没有再多说一句话，那几个男人立刻掉转身，背对着你，快步离开了，连影子都懒得留下。`;
		}

		function slave() {
			App.Events.addNode(node, [chooseSlave()]);
			V.loans.deleteAll(V.loans.find(loan => loan.name === 'shark'));

			V.nextButton = "Continue";
			App.Utils.scheduleSidebarRefresh();

			return `你微微歪头，询问你的贷方是否愿意接受另一种货币。使者点头答道：“可以——我的主顾已授权我代表他进行交易。”`;

			function chooseSlave() {
				const frag = App.UI.DOM.makeElement("div", null, ['margin-top']);

				frag.append(`选择一名奴隶随队出发：`);

				getSlaves()
					.filter(slave => slaveCost(slave) > loan.full)
					.asArray()
					.sort((a, b) => slaveCost(a) - slaveCost(b))
					.forEach(slave => {
						const div = document.createElement("div");
						const {him} = getPronouns(slave);

						App.Events.addNode(div, [
							App.UI.DOM.link(`送往 `, () => {
								App.UI.DOM.replace(frag, `你把${SlaveFullName(slave)}叫了进来。那位代表花了一会儿检查${him}后，满意地点了点头，并在平板上点了些什么。片刻之后，你收到通知，你与贷方的债务已经结清。那人再次转向你。“合作愉快，”他干巴巴地说道。说完，一行人带着${slave.slaveName}离开了。`);

								removeSlave(slave);
							}),
							App.UI.DOM.slaveDescriptionDialog(slave, SlaveFullName(slave)),
							` （价值${cashFormat(slaveCost(slave))}）`,
						], "div", ['indent']);

						frag.append(div);
					});

				return frag;
			}
		}

		function refuse() {
			const text = [];

			if (V.cash > loan.full || getSlaves().some(slave => slaveCost(slave) > loan.full)) {
				text.push(`你只是冷冷地冲那人一笑，双臂交叉，明确表示反抗和拒绝。使者向一名同伙悄悄打了个信号，那名高大士兵便手持束缚具上前一步。“如你所知，”代表开口道，“任何负债足够多的人都可被奴役，而你与我雇主签署的合同写明你现在是一名奴隶。你要跟我们走。”`);
			} else {
				text.push(`不幸的是，你有些力不从心——你既没有所需的现金，也没有足够值钱的奴隶来抵偿费用。听到这话，使者点了点头，面无表情。“如你所知，”他开口道，“任何负债达到相当数额的人都可能沦为奴隶，而你与我雇主签署的合同写明你现在就是奴隶。你要跟我们走。”`);
			}

			if (S.Bodyguard) {
				const {his, him} = getPronouns(S.Bodyguard);

				text.push(`你的保镖${S.Bodyguard.slaveName}以超乎你想象的速度拔出${his}手枪，在其余士兵将${him}击倒之前，成功朝最近的雇佣兵开了一枪。你手无寸铁、毫无防备，只能投降。`);
			}

			V.loans.deleteAll(V.loans.find(loan => loan.name === 'shark'));
			V.temp.gameover = "loanshark";
			V.nextButton = "Continue";
			V.nextLink = "Gameover";
			App.Utils.scheduleSidebarRefresh();

			return text.join(' ');
		}
	}
};
