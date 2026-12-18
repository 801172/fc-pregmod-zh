App.Mods.SecExp.propHub = (function() {
	return {
		init,
		GUI
	};

	function init() {
		V.SecExp.buildings.propHub = {
			recruiterOffice: 0,
			upgrades: {
				campaign: 0,
				miniTruth: 0,
				fakeNews: 0,
				controlLeaks: 0,
				secretService: 0,
				blackOps: 0,
				marketInfiltration: 0,
			},
			focus: "social engineering",
		};
	}

	function GUI() {
		const node = new DocumentFragment();
		V.nextButton = "Back";
		V.nextLink = "Main";
		let r = [];

		node.append("宣传中心是一栋出人意料地不起眼的建筑，从外面看灯光昏暗。然而你非常清楚它的作用及其重要性。你自信地走进它那不起眼的门口，平静地审阅这里正在进行的工作。");
		if (V.RecruiterID !== 0) {
			App.Events.addParagraph(node, []);
			const hasOffice = V.SecExp.buildings.propHub.recruiterOffice === 1;
			node.append(App.UI.DOM.link(
				`${hasOffice ? "Deny" : "Grant"} ${SlaveFullName(S.Recruiter)}办公室特权`,
				() => {
					V.SecExp.buildings.propHub.recruiterOffice = (hasOffice ? 0 : 1);
					App.UI.reload();
				}
			));
			App.UI.DOM.appendNewElement("div", node, "为他们提供办公室将有助于提升你选定的竞选活动。这也会与竞选助推法令叠加。", "note");
		}
		App.Events.addParagraph(node, []);

		if (V.SecExp.buildings.propHub.upgrades.campaign === 0) {
			node.append(makeLink(
				`发起宣传运动，让市民与你的目标保持一致`,
				5000,
				"每周将提供专注资源，但维护需要消耗声望。",
				"campaign"
			));
		} else {
			const focusOptions = ["social engineering", "immigration", "enslavement"];
			App.UI.DOM.appendNewElement("div", node, "你组建了一支由训练有素的奴隶和宣传专家组成的团队，随时准备向民众传播你选定的信息。");
			if (V.SecExp.edicts.defense.militia >= 1) {
				focusOptions.push("recruitment");
			}

			for (const focus of focusOptions) {
				if (V.SecExp.buildings.propHub.focus === focus) {
					r.push(focus);
				} else {
					r.push(App.UI.DOM.link(
						`${focus}`,
						() => {
							V.SecExp.buildings.propHub.focus = focus;
							App.UI.reload();
						}
					));
				}
			}
			node.append("Focus on: ", App.UI.DOM.generateLinksStrip(r));

			r = ["你正将宣传努力集中于"];
			switch (V.SecExp.buildings.propHub.focus) {
				case "social engineering":
					r.push("提高对你所选未来社会的接受度。");
					break;
				case "immigration":
					r.push("说服更多人移民到你的生态建筑。");
					break;
				case "enslavement":
					r.push("说服更多人自愿沦为奴隶。");
					break;
				case "recruitment":
					r.push("说服更多市民加入民兵。");
					break;
			}
			App.UI.DOM.appendNewElement("div", node, r.join(" "));

			if (V.SecExp.buildings.propHub.upgrades.campaign < 5) {
				App.UI.DOM.appendNewElement("div", node, makeLink(
					`向该项目投入更多资源以提高其效果`,
					5000,
					"每周将提供更多专注资源，但会增加声望维护费用。",
					"campaign",
					true
				));
			} else {
				App.UI.DOM.appendNewElement("div", node, "你已将宣传机器升级到极限。");
			}
		}
		App.Events.addParagraph(node, []);

		if (V.SecExp.buildings.propHub.upgrades.miniTruth === 0) {
			node.append(makeLink(
				`设立真伪鉴定部门`,
				5000,
				"将提供权威并解锁特殊升级，但会增加维持费用。",
				"miniTruth",
				false,
				"设立一个部门，负责保证生态城内所有可用信息的真实性。当然，如果现实与对生态城最有利的情况相悖，那么现实也应被删改。"
			));
		} else {
			if (V.SecExp.buildings.propHub.upgrades.miniTruth < 5) {
				node.append(makeLink(
					"扩大真实性部门",
					5000,
					"每周将提供更多权威，但会增加维护费用。",
					"miniTruth",
					false,
					"向该项目投入更多资源以提高其效果。",
				));
			} else {
				node.append("你已将真实性部门升级到最高等级。");
			}

			if (V.SecExp.buildings.propHub.upgrades.fakeNews === 0) {
				App.UI.DOM.appendNewElement("div", node, makeLink(
					"安装新闻生成器",
					10000,
					"真实性部门现在提供少量声望和权威，但会增加维护费用。",
					"fakeNews",
					false,
					"安装一台自动新闻生成器，能够每天编造数千条听起来可信的新闻。"
				));
			} else {
				App.UI.DOM.appendNewElement("div", node);
				node.append(
					"你已经安装了一台自动新闻生成器。",
					App.UI.DOM.link(
						"Remove news generator",
						() => {
							V.SecExp.buildings.propHub.upgrades.fakeNews = 0;
							App.UI.reload();
						}
					)
				);
			}

			if (V.SecExp.buildings.propHub.upgrades.controlLeaks === 0) {
				App.UI.DOM.appendNewElement("div", node, makeLink(
					"实施受控泄露协议",
					10000,
					"真实性部门现在提供少量声望和权威，但会增加维护费用。",
					"controlLeaks",
					true,
					"建立一套系统，能够发布关于你生意的错误但看似合理的信息，引导竞争对手落入预先布置的财务陷阱。"
				));
			} else {
				App.UI.DOM.appendNewElement("div", node);
				node.append(
					"你已建立受控泄密协议，能够伪造敏感信息的泄露。",
					App.UI.DOM.link(
						"关闭泄露协议",
						() => {
							V.SecExp.buildings.propHub.upgrades.controlLeaks = 0;
							App.UI.reload();
						}
					)
				);
			}
		}
		App.Events.addParagraph(node, []);

		if (V.SecExp.buildings.propHub.upgrades.secretService === 0) {
			node.append(makeLink(
				"建立私人特勤机构",
				10000,
				"将提供权威并解锁特殊升级，但会增加维持费用。",
				"secretService",
				false,
				"设立一个部门，负责保护你的人身安全，以及执行需要谨慎处理的任务。"
			));
		} else {
			if (V.SecExp.buildings.propHub.upgrades.secretService < 5 && V.rep >= (V.SecExp.buildings.propHub.upgrades.secretService * 1000) + 5000) {
				node.append(makeLink(
					"扩大秘密服务部门",
					5000,
					"每周将提供更多权威，但会增加维护费用。",
					"secretService",
					false,
					"向该项目投入更多资源以提高其效果。"
				));
			} else if (V.SecExp.buildings.propHub.upgrades.secretService < 5) {
				node.append("你的声望不足以进一步扩展业务。");
			} else {
				node.append("你已将秘密部门升级到最高等级。");
			}

			if (V.SecExp.buildings.propHub.upgrades.blackOps === 0) {
				App.UI.DOM.appendNewElement("div", node, makeLink(
					"创建一支秘密行动小队",
					10000,
					"秘密机构现在既提供安保也提供权威，但会增加维护费用。",
					"blackOps",
					false,
					"创建一支黑色行动小队，随时准备执行企业破坏和敏感行动，以推进你的目标。"
				));
			} else {
				App.UI.DOM.appendNewElement("div", node, "你已经创建了一支秘密行动小队。");
			}

			if (V.SecExp.buildings.propHub.upgrades.marketInfiltration === 0) {
				App.UI.DOM.appendNewElement("div", node, makeLink(
					"渗透黑市以操纵它",
					10000,
					"秘密机构现在每周提供现金和权力，但会增加犯罪增长",
					"marketInfiltration"
				));
			} else {
				App.UI.DOM.appendNewElement("div", node);
				node.append(
					"你已经渗透进黑市，如今已部分控制它。",
					App.UI.DOM.link(
						"退出黑市",
						() => {
							V.SecExp.buildings.propHub.upgrades.marketInfiltration = 0;
							App.UI.reload();
						}
					)
				);
			}
		}

		return node;

		function makeLink(text, price, note, type, applyHacking = true, message = null) {
			const r = new DocumentFragment();
			r.append(App.UI.DOM.link(text,
				() => {
					cashX(forceNeg(getCost()), "capEx");
					if (applyHacking) {
						V.PC.skill.hacking++;
					}
					V.SecExp.buildings.propHub.upgrades[type]++;
					if (V.SecExp.buildings.propHub.upgrades.campaign === 1) {
						V.SecExp.buildings.propHub.focus = "social engineering";
					}
					App.UI.reload();
				},
			));
			if (message) {
				App.UI.DOM.appendNewElement("div", r, `${message}`);
			}
			App.UI.DOM.appendNewElement("div", r, `花费 ${cashFormat(getCost())}。${note}`, "note");
			return r;

			function getCost() {
				const HistoryDiscount = ["capitalist", "celebrity", "wealth"].includes(V.PC.career) ? 0.5 : 1;
				return Math.trunc(price * V.upgradeMultiplierArcology * (V.SecExp.buildings.propHub.upgrades[type] + 1) * HistoryDiscount * (applyHacking ? V.HackingSkillMultiplier : 1));
			}
		}
	}
})();
