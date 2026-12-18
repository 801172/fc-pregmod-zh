App.Events.RESnatchAndGrabFollowup = class RESnatchAndGrabFollowup extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.eventResults.snatch === 2,
			() => V.geneticMappingUpgrade === 3,
			() => V.cash > V.surgeryCost * 4
		];
	}

	actorPrerequisites() {
		return [[
			(s) => s.origin === "$He是你手下佣兵突袭非法实验室后分给你的份额。",
			(s) => s.newGamePlus === 0,
			(s) => s.health.condition > 25,
			(s) => s.devotion > 50,
			(s) => s.fetish !== Fetish.MINDBROKEN
		]];
	}

	get weight() { /* only one slave ever qualifies, so give it a bit more weight */
		return 3;
	}

	execute(node) {
		let r = [];

		V.eventResults.snatch = 3;

		const snatched = getSlave(this.actors[0]);
		const {
			He,
			he, his, him
		} = getPronouns(snatched);
		App.Events.drawEventArt(node, snatched, "no clothing");

		r.push(
			App.UI.DOM.slaveDescriptionDialog(snatched),
			`是今天上午检查日程上的下一个，而且你比预期更快地处理完了前一个奴隶，于是你不禁开始思考${his}被获取时的情形。`
		);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`${he}被找回时所在的那间实验室曾进行非法基因实验……这种事你现在也有了一些亲身经历。你想到${his}的基因组里可能还有某些有趣之处尚未探索，所以当${he}到达时，你告诉${him}你们要一起去手术室。`);
		if (snatched.trust < 50) {
			r.push(`Worried, ${he}`);
			if (!canTalk(snatched)) {
				r.push(`wordlessly`);
			}
			r.push(`问是否出了什么问题，你便向${him}讲述了自己的想法。`);
		} else {
			r.push(`尽管${he}立刻毫无疑义地服从了，你还是抽出几个空闲片刻，向${him}说明了自己的想法。`);
		}
		if (snatched.behavioralFlaw === "odd") {
			r.push(`${He} 一直表现得有点古怪，今天 ${he} 正假装在吹口琴，而你`);
			if (canWalk(snatched)) {
				r.push(`walk`);
			} else {
				r.push(`travel`);
			}
			r.push(`together.`);
		} else if (snatched.behavioralQuirk === "funny") {
			r.push(`你最初获得 ${him} 时，${He} 表现得相当古怪，但`);
			if (canWalk(snatched)) {
				r.push(`walking`);
			} else {
				r.push(`traveling`);
			}
			r.push(`如今和${him}在一起，你发现${he}其实非常有趣。`);
		} else {
			r.push(`你刚得到${him}时，${He}表现得相当古怪，但你有些自豪地注意到，${he}在与你进行${his}的时候已经学会表现得更正常了。`);
		}
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`在基因测序仪中翻查 ${his} 的基因组一段时间后，你发现了一段特别有趣的序列。${He} 的某个染色体区域有一段独特的基因序列，能显著提高 ${his} 认知能力，但它仅被部分激活。你可以花一点时间，要么完全激活它，要么彻底将其关闭，从而对 ${his} 智力产生相应的巨大影响。然而，这种治疗并非免费，而且远程手术软件警告说，认知能力的快速变化可能导致行为的显著改变。`);
		App.Events.addParagraph(node, r);

		const surgeryCost = V.surgeryCost * 4;
		const choices = [];
		choices.push(new App.Events.Result(`完成激活序列`, finish, `这将花费${cashFormat(surgeryCost)}`));
		choices.push(new App.Events.Result(`彻底停用该序列`, deactivate, `这将花费${cashFormat(surgeryCost)}`));
		choices.push(new App.Events.Result(`Let it be`, ignore));
		App.Events.addResponses(node, choices);

		function flawBreak() {
			if (snatched.behavioralQuirk === "none") {
				if (snatched.behavioralFlaw === "odd") {
					snatched.behavioralFlaw = "none";
				}
				snatched.behavioralQuirk = "funny";
				return `接下来的几周里，你也开始注意到一些明显的行为变化。${snatched.slaveName}现在<span class="flaw break">很风趣。</span>`;
			} else if (snatched.sexualQuirk === "none") {
				if (snatched.sexualFlaw === "repressed") {
					snatched.sexualFlaw = "none";
				}
				snatched.sexualQuirk = "perverted";
				return `在接下来的几周里，你也开始注意到一些显著的行为变化。尽管 ${snatched.slaveName} 一直非常好色，但 ${he} 已经变得更加 <span class="flaw break">变态。</span>`;
			}
		}

		function finish() {
			const r = new SpacedTextAccumulator();
			cashX(forceNeg(surgeryCost), "slaveSurgery", snatched);
			surgeryDamage(snatched, 40);
			snatched.chem += 100;
			snatched.intelligence += Math.min(25, 100 - snatched.intelligence);
			r.push(`该程序持续一周，${him}每隔一天在手术室接受一系列共四组注射。每次注射几小时后，${he}都会感到极度不适。该过程涉及`);
			if (V.PC.skill.medicine >= 100) {
				r.push(`you`);
			} else {
				r.push(`the remote surgeon`);
			}
			r.push(`将血清注射遍${his}的全身，每隔几`);
			if (V.showInches === 2) {
				r.push(`inches,`);
			} else {
				r.push(`centimeters,`);
			}
			r.push(`留下小针孔痕迹，几分钟内就会消失。尽管不会留下持久的证据，这个过程非常侵入性，让${him} <span class="health dec">感到虚弱和疲惫。</span> 但渐渐地，你开始注意到${his}认知功能有显著提升。`);
			r.toParagraph();

			const broken = flawBreak();
			if (broken) {
				r.push(broken);
				r.toParagraph();
			}

			return r.container();
		}

		function deactivate() {
			const r = new SpacedTextAccumulator();
			cashX(forceNeg(V.surgeryCost * 4), "slaveSurgery", snatched);
			surgeryDamage(snatched, 40);
			snatched.chem += 100;
			snatched.intelligence -= Math.min(25, 100 + snatched.intelligence);
			r.push(`该程序持续一周，${him}每隔一天在手术室接受一系列共四组注射。每次注射几小时后，${he}都会感到极度不适。该过程涉及`);
			if (V.PC.skill.medicine >= 100) {
				r.push(`you`);
			} else {
				r.push(`the remote surgeon`);
			}
			r.push(`将血清注射遍${his}的全身，每隔几`);
			if (V.showInches === 2) {
				r.push(`inches,`);
			} else {
				r.push(`centimeters,`);
			}
			r.push(`留下小针孔痕迹，几分钟内就会消退。尽管不会留下持久的证据，但这个过程非常侵入性，会让${him} <span class="health dec">感到虚弱和疲惫。</span> 但渐渐地，你开始注意到${his}认知功能明显下降。`);
			r.toParagraph();

			const broken = flawBreak();
			if (broken) {
				r.push(broken);
				r.toParagraph();
			}

			return r.container();
		}

		function ignore() {
			return `你把调查结果归档，没过几天，你和 ${snatched.slaveName} 都把这件事忘得一干二净。`;
		}
	}
};
