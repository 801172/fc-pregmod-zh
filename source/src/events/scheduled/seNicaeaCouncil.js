App.Events.SENicaeaCouncil = class SENicaeaCouncil extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.nicaea.held !== 1,
			() => FutureSocieties.isActive('FSChattelReligionist'),
			() => V.nicaea.involvement >= 0,
			() => V.nicaea.eventWeek !== V.week
		];
	}

	execute(node) {
		let r = [];
		let nicaeaRolls = {
			focus: random(-1, 0),
			assignment: random(-1, 0),
			achievement: random(-1, 0)
		};

		if (V.nicaea.held !== 1) { // initialize on first render only
			V.nicaea.focus = either("owners", "slaves");
			V.nicaea.assignment = either("please you", "serve the public", "whore");
			V.nicaea.achievement = either("devotion", "slaves", "trust");
			V.nicaea.held = 1;
			V.arcologies[0].FSChattelReligionistCreed = 1;
			V.nicaea.eventWeek = V.week;
		}

		if (V.nicaea.involvement === 0) {
			V.arcologies[0].FSChattelReligionistCreed = 1;
			App.Events.addParagraph(node, [`${V.nicaea.name}在另一座生态建筑中举行，你未参与其中。你的弃权削弱了它。它起草了一份信条，理事会声称所有合格的畜奴教信徒都应认同。其中大部分并无争议，阐述了几乎所有畜奴教信徒都认同的关于奴役与信仰的信念。然而，新信条确实意图解决三个主要争议点。`]);

			r.push(`First, it emphasizes`);
			if (V.nicaea.focus === "slaves") {
				r.push(`贯穿其中的奴隶。信条甚至暗示奴隶主对奴隶负有义务，而他们履行义务的方式是提供机会让奴隶享受作为性奴隶的神圣纯洁状态。`);
			} else {
				r.push(`对奴隶主的敬畏与服从。这不太可能对奴隶产生巨大影响，但它确认了奴隶主的绝对优越性，并可能吸引来自旧世界的富有宗教人士。`);
			}
			App.Events.addParagraph(node, r);
			r = [];
			r.push(`其次，其中提到自由人表达虔诚的方式之一就是`);
			if (V.nicaea.assignment === Job.WHORE) {
				r.push(`强奸一个奴隶妓女。不出所料，这将增加对妓女的需求。`);
			} else if (V.nicaea.assignment === Job.PUBLIC) {
				r.push(`去强奸一个公共妓女。不出所料，这将增加对公共仆人的需求。`);
			} else {
				r.push(`与自己的奴隶发生性关系。这可能会增加那些保持自己性玩具的人的尊重。`);
			}
			App.Events.addParagraph(node, r);
			r = [];
			r.push(`第三，奴隶主信条中理想化的部分侧重于`);
			if (V.nicaea.achievement === "slaves") {
				r.push(`拥有许多奴隶，以尽可能广泛地传播性奴役的恩赐。无论这些性奴如何被使用，这都会增加人们对拥有许多性奴的人的尊重。`);
			} else if (V.nicaea.achievement === "devotion") {
				r.push(`让奴隶们心怀敬仰。自然，这会提高拥有众多虔诚信徒奴隶者所受的尊敬。`);
			} else {
				r.push(`建立奴隶的信任。自然，这会提升那些拥有许多信任自己的奴隶的人所受的尊重。`);
			}
			App.Events.addParagraph(node, r);
			r = [];
			App.UI.DOM.appendNewElement("p", node, `由于你没有参与议会，${V.arcologies[0].name}并不信奉该信条。它实际上是一项政策。你可以从政策菜单中查看它的影响；如果你决定更改，也可以从政策菜单中决定是否遵从该信条。`, "note");
		} else {
			r.push(`这场${V.nicaea.name}在你的生态建筑中举行。所有与会者一致同意，应当创立一套畜奴宗教主义信条，为这一信仰提供一套共同信念，以统一并推动它。信条的许多部分没有争议，但有三大争议有待决定：在畜奴宗教主义中，谁在奴隶制中的角色最重要；哪种安排最能体现畜奴宗教主义奴隶神圣的性奴役；以及畜奴宗教主义奴隶主最应追求实现什么。所有参与的奴隶主都已承诺支持理事会集体决定的任何结果，`);
			if (V.nicaea.power > 1) {
				r.push(`而强大的议会应该能够颁布强有力的信条。`);
			} else {
				r.push(`但软弱的议会可能导致软弱的教义。`);
			}
			App.Events.addParagraph(node, r);
			r = [];
		}

		const container	= App.UI.DOM.appendNewElement("div", node);
		if (V.nicaea.involvement !== 0) {
			container.append(councilInfluence());
		}

		function spendInfluence() {
			V.nicaea.influence -= 1;
			$(container).empty().append(councilInfluence());
		}

		/**
		 * @typedef {object} NicaeaChoice
		 * @property {string} text
		 * @property {string} value
		 */
		/**
		 * @param {"focus"|"assignment"|"achievement"} group
		 * @param {NicaeaChoice[]} choices
		 */
		function makeInfluenceGroup(group, choices) {
			return choices.map(c =>
				App.UI.DOM.makeElement("div", App.UI.DOM.link(c.text, () => {
					nicaeaRolls[group]++;
					if (nicaeaRolls[group] > 0) {
						V.nicaea[group] = c.value;
					}
					spendInfluence();
				}))
			);
		}

		function councilInfluence() {
			const frag = new DocumentFragment();
			if (V.nicaea.influence > 0) {
				r.push(`议会仍在进行，而你有`);
				if (V.nicaea.influence > 2) {
					r.push(`an immense`);
				} else if (V.nicaea.influence > 1) {
					r.push(`a large`);
				} else {
					r.push(`some`);
				}
				r.push(`利用与议会其余成员的关系来影响议会的决定。`);

				App.Events.addParagraph(frag, r);
				r = [];
				r.push(`在第一个问题上，大辩论发生在两类畜奴宗教信徒之间：一类关注他们的奴隶，另一类认为重点应放在奴隶主身上。前者夸耀一名训练有素的奴隶所能达到的纯洁、神圣的恩典状态，并把拥有奴隶描述为一种积极的责任，主张奴隶主必须努力帮助奴隶达到纯洁，而不是剥削或折磨他们。后者认为这种信念颠倒而危险，并认为奴隶的主要角色是侍奉和崇敬主人，从而使主人的一时兴起和反复无常变得神圣。信条中其角色被置于中心位置的群体，可能会从自己在畜奴宗教中的角色里获得更多享受。`);
				App.Events.addParagraph(frag, r);
				r = [];
				r.push(`议会目前多数支持就这一问题作出有利于`);
				if (V.nicaea.focus === "slaves") {
					r.push(App.UI.DOM.makeElement("span", `the slave centrality.`, "bold"));
				} else {
					r.push(App.UI.DOM.makeElement("span", `the slaveowner centrality.`, "bold"));
				}
				App.Events.addParagraph(frag, r);
				r = [];

				App.Events.addParagraph(frag, makeInfluenceGroup("focus", [
					{text: `支持奴隶中心性`, value: "slaves"},
					{text: `支持奴隶主中心性`, value: "owners"}
				]));

				App.Events.addParagraph(frag, [`在第二个问题上，有支持圣洁卖淫、神圣的公共妓女和纯粹的私人后宫的倡导者。无论决定如何， Chattel Religionism（物权宗教主义）将继续支持并倡导奴隶扮演所有这些角色。这一决定对Chattel Religionist（物权宗教主义者）公民的影响将是最重要的。问题是，教义是否应鼓励自由人去光顾奴隶妓女、与公共妓女发生性关系，还是购买并拥有自己的性奴隶，并尊重那些拥有大量后宫的人？奴隶在强调的任务上的效率将得到提高。`]);

				r.push(`议会目前多数支持就这一问题作出有利于`);
				if (V.nicaea.assignment === Job.WHORE) {
					r.push(App.UI.DOM.makeElement("span", `prostitution.`, "bold"));
				} else if (V.nicaea.assignment === Job.PUBLIC) {
					r.push(App.UI.DOM.makeElement("span", `public service.`, "bold"));
				} else {
					r.push(App.UI.DOM.makeElement("span", `fucktoy duty.`, "bold"));
				}
				App.Events.addParagraph(frag, r);
				r = [];

				App.Events.addParagraph(frag, makeInfluenceGroup("assignment", [
					{text: `Support prostitution`, value: "whore"},
					{text: `Support public service`, value: "serve the public"},
					{text: `Support fucktoy duty`, value: "please you"}
				]));

				App.Events.addParagraph(frag, [`关于第三个问题，一些在议会中拥有席位的人认为，拥有性奴是成为优秀畜奴宗教信徒的关键，因为这能让奴隶获得恰当而纯粹的性奴役体验。因此，拥有许多性奴会带来尊重。另一些人相信善行，并认为信任奴隶是优秀奴隶主最可靠的标志，也是唯一值得敬仰的恰当标志。最后，不可避免地，有些人认为对主人心怀敬拜的奴隶更能衡量一个奴隶主有多正直。`]);

				r.push(`议会目前多数支持就这一问题作出有利于`);
				if (V.nicaea.achievement === "slaves") {
					r.push(App.UI.DOM.makeElement("span", `owning slaves.`, "bold"));
				} else {
					r.push(App.UI.DOM.makeElement("span", `${V.nicaea.achievement}.`, "bold"));
				}
				App.Events.addParagraph(frag, r);
				r = [];

				App.Events.addParagraph(frag, makeInfluenceGroup("achievement", [
					{text: `支持拥有许多奴隶`, value: "slaves"},
					{text: `Support trust`, value: "trust"},
					{text: `Support devotion`, value: "devotion"}
				]));

				App.Events.addParagraph(frag, [
					App.UI.DOM.link("Conclude the Council",	() => {
						repX(V.nicaea.influence * 10000, "event");
						V.nicaea.influence = 0;
						$(container).empty().append(councilInfluence());
					}),
					App.UI.DOM.makeElement("span", "这会让当前主流的观点维持不变，并将你在议会中剩余的影响力转化为普遍声望", "note")
				]);
			} else {
				r.push(`议会已得出结论。`);
				App.Events.addParagraph(frag, r);
				r = [];
				r.push(`第一个问题的决定有利于`);
				if (V.nicaea.focus === "slaves") {
					r.push(App.UI.DOM.makeElement("span", `the slave centrality.`, "bold"));
				} else {
					r.push(App.UI.DOM.makeElement("span", `the slaveowner centrality.`, "bold"));
				}
				App.Events.addParagraph(frag, r);
				r = [];
				r.push(`第二个问题的裁决有利于`);
				if (V.nicaea.assignment === Job.WHORE) {
					r.push(App.UI.DOM.makeElement("span", `prostitution.`, "bold"));
				} else if (V.nicaea.assignment === Job.PUBLIC) {
					r.push(App.UI.DOM.makeElement("span", `public service.`, "bold"));
				} else {
					r.push(App.UI.DOM.makeElement("span", `fucktoy duty.`, "bold"));
				}
				App.Events.addParagraph(frag, r);
				r = [];
				r.push(
					`第三个问题的裁决有利于`,
					App.UI.DOM.makeElement("span", `${(V.nicaea.achievement === "slaves") ? "owning slaves" : V.nicaea.achievement}.`, "bold")
				);
				App.Events.addParagraph(frag, r);
				r = [];

				App.UI.DOM.appendNewElement("p", frag, `该信条现已在${V.arcologies[0].name}生效。它实际上是一项政策。其影响可以在政策菜单中查看，如果你决定更改它，也可以在政策菜单中决定是否遵从该信条。`, "note");
			}
			return frag;
		}
	}
};
