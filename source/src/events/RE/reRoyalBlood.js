
App.Events.RERoyalBlood = class RERoyalBlood extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => ((V.rep - 10000 > random(1, 12500)) || (V.debugMode > 0 && V.debugModeEventSelection > 0))
		];
	}

	execute(el) {
		const activeSF = V.SF.Toggle && V.SF.Active >= 1;

		const king = generateKing(); // King first to get his ID for the Queens pregSource and the children's father id

		const queen = generateQueen(); // Queen second to get an ID for her children to relate to.
		const {
			He3,
			his3, he3, him3, himself3, wife3
		} = getPronouns(queen).appendSuffix('3');

		const prince = generatePrince();
		const {
			His2,
			his2, he2, himself2
		} = getPronouns(prince || {pronoun: 1}).appendSuffix('2');

		const princess = generatePrincess();
		const {
			His,
			his, he, him, girl
		} = getPronouns(princess);

		finalTweaks();

		const {HeA, heA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");

		const r = [];
		r.push(`One unfortunate consequence of existing in a global world is that business opportunities continue to crop up unabated by the onset of night in one corner of the world or another, an inconsiderate phenomenon for arcology owners who happen to be asleep when an event of importance takes place outside the walls of their arcology. This particular evening you are awoken by an alert from ${V.assistant.name}, 在这个深夜时分显得异常激烈。`);
		if (V.assistant.personality > 0) {
			r.push(`"${properMaster()}, 如果你有兴趣，目前有一个限时的奴役机会。" ${HeA}停顿了一下才继续。 "这个机会你一定会想看看 ${properMaster()}."`);
		} else {
			r.push(`${HeA} 告知你有一个限时的奴役机会可供你细看，并且 ${heA} 已测算出潜在回报值得你即使在半夜也加以考虑。`);
		}
		App.Events.addParagraph(el, r);

		App.Events.addParagraph(el, [`调出一段便捷的视频画面，简明地以视觉方式概述了眼前的机会。`]);

		App.Events.addParagraph(el, [`看来旧世界的一座堡垒已经陷落; a royal family of ancient blood and reputation has been overthrown by a local populist leader and his fellow revolutionaries. Furthermore, the leader of the revolution has designs to transform the outmoded monarchy into an arcology of his own, and has transmitted a request for aid to his new peers in the Free Cities.`]);

		App.Events.addParagraph(el, [`Of course, nothing in the Free Cities is free and international aid is no exception. This new arcology owner is no fool, however, and has outlined a number of rewards to be delivered to his most generous benefactors.`]);

		App.Events.addParagraph(el, [`Though the ${aNational(king.nationality)} King himself is dead, murdered in his bed by bloodthirsty revolutionaries, the rest of his family and the majority of his court have been captured and enslaved by their former subjects. The new arcology owner, having decided that a large injection of credits or a shipment of goods is superior to deflowering a royal pussy or asshole, has directed his followers to slake their lust and vengeance on the King's ${wife3} 而宁愿宫廷而非他的孩子们，尽管他们也都已过了成年年龄。`]);

		App.Events.addParagraph(el, [`Time is short, but you are well placed to acquire some choice slaves. With an adequate donation${(activeSF) ? `, or the use of ${V.SF.Lower}` : ``}, 当然。`]);

		const choices = [];
		choices.push(new App.Events.Result(
			"Go back to sleep",
			() => {
				return `你告知你的私人助理，你并不'不打算采取任何行动。它'旧世界有一个君主国崩溃并非天天发生，但也并不特别罕见。`;
			}
		));


		// PRINCESS
		const princessCashCost = 50000;
		const princessRepCost = 2000;
		const princessSF = 18000;
		if (V.cash >= princessCashCost && V.rep >= princessRepCost) {
			choices.push(new App.Events.Result(
				"利用你的声望和信用点援助新的生态建筑城，以换取一位漂亮的公主。",
				getPrincess,
				`你将需要动用一部分声望，并 ${cashFormat(princessCashCost)} to enslave ${him}.`
			));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏必要的资金和声望来奴役一位公主。`));
		}

		if (activeSF) {
			if (V.rep > princessSF) {
				choices.push(new App.Events.Result(
					`Dispatch a ${V.SF.Lower} 在一次夜袭中俘获一位漂亮的公主。`,
					() => getPrincess(false),
					`你的这一行为将招致唾弃，贸易将受到严重损害。`));
			} else {
				choices.push(new App.Events.Result(null, null, `你缺乏足够的声望来俘获并奴役一位公主， ${V.SF.Lower}.`));
			}
		}

		const princeCost = 35000;
		const princeSF = 18000;
		const princeAndPrincessCash = 100000;
		const princeAndPrincessRep = 10000;
		const princeAndPrincessSF = 18000;
		if (V.seeDicks > 0) {
			// PRINCE
			if (V.cash >= princeCost) {
				choices.push(new App.Events.Result(
					`派遣大量援助以换取王储。`,
					getPrince,
					`购买货物并雇佣垂直起降飞行器将花费约 ${cashFormat(princeCost)}.`
				));
			} else {
				choices.push(new App.Events.Result(null, null, `你缺乏奴役王储所需的资金。`));
			}

			if (activeSF) {
				if (V.rep > princeSF) {
					choices.push(new App.Events.Result(
						`Dispatch ${V.SF.Lower} 在夜间突袭中夺取王储。`,
						() => getPrince(false),
						`你的这一行为将招致唾弃，贸易将受到严重损害。`
					));
				} else {
					choices.push(new App.Events.Result(null, null, `你缺乏俘获并奴役王储所需的声望 ${V.SF.Lower}.`));
				}
			}


			// PRINCE AND PRINCESS
			if (V.cash >= princeAndPrincessCash && V.rep >= princeAndPrincessRep) {
				choices.push(new App.Events.Result(
					`利用你雄厚的声望和巨额信用点来援助这座新的生态建筑城，以换取王子和公主两人。`,
					getPrinceAndPrincess,
					`你需要动用相当大一部分声望，并且 ${cashFormat(princeAndPrincessCash)} to enslave them.`
				));
			} else {
				choices.push(new App.Events.Result(null, null, `You lack the necessary funds and reputation to enslave both the crown prince and princess.`));
			}

			if (activeSF) {
				if (V.rep > princeAndPrincessSF) {
					choices.push(new App.Events.Result(
						`Dispatch ${V.SF.Lower} 在一次夜间突袭中，将王子和公主一并掳走。`,
						() => getPrinceAndPrincess(false),
						`你的这一行为将招致唾弃，贸易将受到严重损害。`
					));
				} else {
					choices.push(new App.Events.Result(null, null, `You lack the necessary reputation to capture and enslave both the crown prince and princess with ${V.SF.Lower}.`));
				}
			}
		}


		// COURT LADIES
		const courtLadiesCost = 25000;
		const courtLadiesCostSF = 10000;
		const courtLadiesName = (V.pedoMode ? "the princess's friends" : "court ladies");
		if (V.cash >= courtLadiesCost) {
			choices.push(new App.Events.Result(
				`转移一笔可观的信用点以换取几名 ${courtLadiesName}.`,
				getCourtLadies,
				`It will cost about ${cashFormat(courtLadiesCost)} to enslave them.`
			));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏必要的资金来奴役几名 ${courtLadiesName}.`));
		}

		if (activeSF) {
			if (V.rep > courtLadiesCostSF) {
				choices.push(new App.Events.Result(
					`Dispatch ${V.SF.Lower} 在夜间突袭中俘获几名 ${courtLadiesName}.`,
					() => getCourtLadies(false),
					`这一行为会招致厌恶，贸易将受损。`
				));
			} else {
				choices.push(new App.Events.Result(null, null, `你缺乏必要的声望来俘获并奴役几名 ${courtLadiesName} with ${V.SF.Lower}.`));
			}
		}


		// PRINCESS AND COURT
		const princessAndCourtCost = 500000;
		const princessAndCourtSF = 15000;
		if (V.pedoMode) {
			if (V.cash >= princessAndCourtCost) {
				choices.push(new App.Events.Result(
					`提供一笔慷慨的现金以援助新生态建筑，换取公主和 ${his} friends.`,
					getPrincessAndCourt,
					`It will cost about ${cashFormat(princessAndCourtCost)} to enslave the princess and ${his} friends.`
				));
			} else {
				choices.push(new App.Events.Result(null, null, `你缺少奴役公主所需的资金和 ${his} friends.`));
			}
		}

		if (V.pedoMode && activeSF) {
			if (V.rep >= princessAndCourtSF) {
				choices.push(new App.Events.Result(
					`Dispatch ${V.SF.Lower} 在夜间突袭中获取公主和 ${his} friends.`,
					() => getPrincessAndCourt(false),
					`你的这一行为将招致唾弃，贸易将受到严重损害。`
				));
			} else {
				choices.push(new App.Events.Result(null, null, `你缺少俘获并奴役公主所需的声望和 ${his} friends with ${V.SF.Lower}.`));
			}
		}


		// HOLD THE QUEEN ALONE
		const queenCash = 15000;
		const queenSF = 12000;
		if (V.cash >= queenCash) {
			choices.push(new App.Events.Result(
				`为女王转移适量信用点 ${himself3}.`,
				getQueen,
				`It will cost about ${cashFormat(queenCash)} to enslave ${him3}.`
			));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏奴役女王所需的资金。`));
		}

		if (activeSF) {
			if (V.rep >= queenSF) {
				choices.push(new App.Events.Result(
					`Dispatch ${V.SF.Lower} 在夜间突袭中俘获女王 ${himself3}.`,
					() => getQueen(false),
					`你的这一行为将招致唾弃，贸易将受到严重损害。`
				));
			} else {
				choices.push(new App.Events.Result(null, null, `你缺乏足够的声望来俘获并奴役女王，所需声望为 ${V.SF.Lower}.`));
			}
		}


		// PRINCESS AND QUEEN
		// repX is called within the get* function
		const princessAndQueenCash = 500000;
		const princessAndQueenSF = 13000;
		if (V.cash >= princessAndQueenCash) {
			choices.push(new App.Events.Result(
				`送出一大笔信用点和货物，以换回公主和女王二人。`,
				getPrincessAndQueen,
				`It will cost about ${cashFormat(princessAndQueenCash)} 以奴役公主和女王二人。`
			));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏足够的资金和声望来同时奴役女王和公主。`));
		}

		if (activeSF) {
			if (V.rep >= princessAndQueenSF) {
				choices.push(new App.Events.Result(
					`Dispatch ${V.SF.Lower} 在一次夜间突袭中，将公主和女王一并掳走。`,
					() => getPrincessAndQueen(false),
					`你的这一行为将招致唾弃，贸易将受到严重损害。`
				));
			} else {
				choices.push(new App.Events.Result(null, null, `You lack the necessary reputation to capture and enslave both the Queen and princess with ${V.SF.Lower}.`));
			}
		}


		// QUEEN AND COURT
		const queenAndCourtCost = 500000;
		const queenAndCourtSF = 13000;
		if (!V.pedoMode) {
			if (V.cash >= queenAndCourtCost) {
				choices.push(new App.Events.Result(
					`提供一大笔现金，换取女王以及 ${his3} court ladies.`,
					getQueenAndCourt,
					`It will cost about ${cashFormat(queenAndCourtCost)} to enslave the Queen and ${his3} court ladies.`
				));
			} else {
				choices.push(new App.Events.Result(null, null, `你缺乏将女王奴役所需的资金，并且 ${his3} ladies.`));
			}
		}

		if (!V.pedoMode && activeSF) {
			if (V.rep >= queenAndCourtSF) {
				choices.push(new App.Events.Result(
					`Dispatch ${V.SF.Lower} 在一次夜间突袭中俘获女王并 ${his3} court ladies.`,
					() => getQueenAndCourt(false),
					`你的这一行为将招致唾弃，贸易将受到严重损害。`
				));
			} else {
				choices.push(new App.Events.Result(null, null, `你缺乏必要的声望来俘获并奴役女王并 ${his3} ladies with ${V.SF.Lower}.`));
			}
		}


		// ENTIRE COURT
		const entireCourtCost = 2500000;
		if (V.limitFamilies !== 1) {
			if (V.cash >= entireCourtCost) {
				choices.push(new App.Events.Result(
					`送出天文数字的信用点和物资，以迎回整个宫廷。`,
					getEntireCourt,
					`It will cost about ${cashFormat(entireCourtCost)} 以奴役整个宫廷。`
				));
			}

			if (activeSF) {
				choices.push(new App.Events.Result(
					`Dispatch ${V.SF.Lower} 在一次夜间突袭中带走所有人和一切有价值的东西。`,
					() => getEntireCourt(false),
					`此举将使你遭到憎恨，贸易也将遭受重创。`
				));
			}
		}

		App.Events.addResponses(el, choices);
		return el;

		function commitKingToMissingTable() {
			V.missingTable[king.ID] = missingTableRecordFromHumanState(king, king.ID, {yours: false, dead: true}, "King");
		}

		function getPrincess(buy = true) {
			const text = new DocumentFragment();
			if (buy) {
				App.UI.DOM.appendNewElement("p", text, `你抓起一块平板，几乎是从床上滚下来，疯狂工作，充分利用每一项功能 ${V.assistant.name} to the utmost. It's not easy, but you call in a number of favors and grease a handful of palms, and soon a flight of VTOLs are landing in the new arcology laden with goods. When they take off again they have the princess aboard clad in chains, and make a direct course towards your waiting penthouse.`);

				// Princess
				cashX(-princessCashCost, "slaveTransfer", princess);
				repX(-princessRepCost, "event", princess);
			} else {
				App.UI.DOM.appendNewElement("p", text, `你抓起一块平板，迅速发送消息给 ${App.Mods.SF.SFC()}. After dark, a flight of VTOLs land in the new arcology laden with troops. When they take off again they have the princess aboard clad in chains and make a direct course towards your waiting penthouse.`);
				V.arcologies[0].prosperity -= 15;

				// Princess
				repX(-princessSF, "event", princess);
			}
			App.UI.DOM.appendNewElement("p", text, `Eventually ${he} 来到你的顶层公寓，活脱脱一位端庄而沉静的公主。 ${His} clearly practiced faç然而，那份优雅从容的伪装在审视之下渐渐褪去。 ${princessArrives()}`);

			orphan(princess);
			text.append(App.UI.newSlaveIntro(princess));

			return text;
		}

		function getPrince(buy = true) {
			const text = new DocumentFragment();
			if (buy) {
				App.UI.DOM.appendNewElement("p", text, `你抓起一台平板电脑，几乎是滚下床来，干劲十足地忙碌着，充分利用 ${V.assistant.name} to the utmost. It's not easy, but your credits pave your way to sending a flight of VTOLs laden with goods to the new arcology. They take off again with the crown prince aboard and in chains, where ${he2} 对着VTOL冷漠的金属舱壁怒骂，长达 ${his2} journey to your penthouse.`);

				// Prince
				cashX(-princeCost, "slaveTransfer", prince);
			} else {
				App.UI.DOM.appendNewElement("p", text, `Seizing a tablet, you quickly send a message to The Colonel. After dark, a flight of VTOLs land in the new arcology laden with troops. They take off again with the crown prince aboard and in chains, where ${he2} 对着垂直起降机冰冷的金属舱壁怒骂，持续了整整 ${his2} journey to your penthouse.`);
				prince.origin = `$他曾是一个王国的王储，直到 $his family was overthrown and $he was acquired by ${V.SF.Lower}.`;
				V.arcologies[0].prosperity -= 15;
				// Prince
				repX(-princeSF, "event", prince);
			}

			App.UI.DOM.appendNewElement("p", text, princeArrives());

			orphan(prince);
			text.append(App.UI.newSlaveIntro(prince));

			return text;
		}

		function getPrinceAndPrincess(buy = true) {
			const text = new DocumentFragment();
			if (buy) {
				App.UI.DOM.appendNewElement("p", text, `你抓起一块平板，几乎是从床上滚下来，疯狂工作，充分利用每一项功能 ${V.assistant.name} to the utmost. It's not easy, but you call in a number of favors and grease a handful of palms, and soon a flight of VTOLs are landing in the new arcology laden with goods. When they take off again they have the prince and princess aboard, clad in chains and bound face to face in a forced embrace, and make a direct course towards your waiting penthouse.`);
				const cashShares = princeAndPrincessCash / 5;
				const repShares = princeAndPrincessRep / 5;

				// Princess
				cashX(-cashShares * 3, "slaveTransfer", princess);
				repX(-repShares * 3, "event", princess);
				newSlave(princess); // skip New Slave Intro

				// Prince
				cashX(-cashShares * 2, "slaveTransfer", prince);
				repX(-repShares * 2, "event", prince);
				newSlave(prince); // skip New Slave Intro
			} else {
				App.UI.DOM.appendNewElement("p", text, `Seizing a tablet, you quickly send a message to The Colonel. After dark, a flight of VTOLs land in the new arcology laden with troops. When they take off again they have the prince and princess aboard, clad in chains and bound face to face in a forced embrace, and make a direct course towards your waiting penthouse.`);
				prince.origin = `$他曾是一个王国的王储，直到 $his family was overthrown and $he was acquired by ${V.SF.Lower}.`;
				V.arcologies[0].prosperity -= 15;
				const shares = princeAndPrincessSF / 9;

				// Princess
				repX(-shares * 5, "event", princess);
				newSlave(princess); // skip New Slave Intro

				// Prince
				repX(-shares * 4, "event", prince);
				newSlave(prince); // skip New Slave Intro
			}

			App.UI.DOM.appendNewElement("p", text, `Eventually they arrive in your penthouse, faces flushed with embarrassment at their compromising position. The former prince is beside ${himself2} 怒火中烧，但似乎正在克制 ${himself2} back for ${his2} little ${relativeTerm(prince, princess)}'s sake, while ${he} struggles to maintain a façade of poise and grace. ${princessArrives()} 然而，王子是否甘于奴隶生活则完全是另一回事。`);

			// the queen is missing
			princess.mother = SID.GENERIC;
			setMissingParents(princess);
			prince.mother = princess.mother;
			commitKingToMissingTable();

			return text;
		}

		function getCourtLadies(buy = true) {
			const text = new DocumentFragment();
			const ladiesName = (V.pedoMode ? "friends of the princess" : "court ladies");
			const arrivalDesc = (V.pedoMode
				? `当这些年轻贵族女子来到你的顶层公寓时，她们显然迷失了方向。`
				: `当这些女士来到你的顶层公寓时，面对新环境的奢华，她们似乎几乎松了一口气。`
			);
			if (buy) {
				App.UI.DOM.appendNewElement("p", text, `你拿起一台平板电脑，浏览着新生的生态建筑提供的各种 ${ladiesName} on offer by the fledgling arcology. You single out a few interesting individuals for purchase that might suit your tastes, but the slapdash descriptions provided for each slave by the revolutionaries make it likely that any similarities to your aesthetic leanings will be coincidental. Once you are satisfied with your selection, you electronically transfer the credits to the new arcology and soon receive a receipt for your donation and an estimated delivery schedule.`);
				const share = Math.trunc(courtLadiesCost / 3);

				// Ladies
				for (let i = 0; i < 3; i++) {
					const slave = generateOneCourtLady();
					cashX(-share, "slaveTransfer", slave);
					newSlave(slave); // skip New Slave Intro
				}
			} else {
				App.UI.DOM.appendNewElement("p", text, `你拿起一台平板电脑，浏览着新生的生态建筑提供的各种 ${ladiesName} on offer by the fledgling arcology. You single out a few interesting individuals for acquisition that might suit your tastes, but the slapdash descriptions provided for each by ${V.SF.Lower} Intelligence make it likely that any similarities to your aesthetic leanings will be coincidental. Once you are satisfied with your selection, you electronically transfer the order to The Colonel and soon receive a mission success notice along with an estimated delivery schedule.`);
				const share = Math.trunc(courtLadiesCostSF / 3);

				// Ladies
				for (let i = 0; i < 3; i++) {
					const slave = generateOneCourtLady();
					repX(-share, "event", slave);
					newSlave(slave); // skip New Slave Intro
				}
				V.arcologies[0].prosperity -= 10;
			}

			App.UI.DOM.appendNewElement("p", text, `${arrivalDesc} ${ladiesArrive()}`);

			return text;
		}

		function getPrincessAndCourt(buy = true) {
			const text = new DocumentFragment();
			if (buy) {
				App.UI.DOM.appendNewElement("p", text, `You take a tablet and transmit a communication request to the new arcology owner with your intent. Once his shock wears off, he readily accepts with little need for negotiation. Soon, a flight of VTOLs land in the new arcology laden with goods. When they take off again they have the princess and a gaggle of ${his} terrified friends chained together.`);
				const costShare = queenAndCourtCost / 5;

				// Friends
				for (let i = 0; i < 3; i++) {
					const slave = generateOneCourtLady();
					cashX(-costShare, "slaveTransfer", slave);
					newSlave(slave); // skip New Slave Intro
				}

				// Princess
				cashX(-costShare * 2, "slaveTransfer", queen);
				newSlave(princess); // skip New Slave Intro
			} else {
				App.UI.DOM.appendNewElement("p", text, `Seizing a tablet, you quickly send a message to The Colonel. After dark, a flight of VTOLs land in the new arcology laden with troops. When they take off again they have the princess and a gaggle of ${his} terrified friends chained together.`);
				V.arcologies[0].prosperity -= 17;
				const share = queenAndCourtSF / 17;

				// Friends
				for (let i = 0; i < 3; i++) {
					const slave = generateOneCourtLady();
					repX(-share * 4, "event", slave);
					newSlave(slave); // skip New Slave Intro
				}

				// Princess
				repX(-share * 5, "event", queen);
				newSlave(princess); /* skip New Slave Intro */
			}

			App.UI.DOM.appendNewElement("p", text, `Eventually they all arrive in your penthouse. The princess presents the perfect image of a demure yet composed royal. ${His} clearly practiced faç然而，那份优雅从容的伪装在审视之下渐渐褪去。 ${princessArrives()} Meanwhile, ${his} friends are decidedly disoriented. ${ladiesArrive()}`);

			return text;
		}

		function getQueen(buy = true) {
			const text = new DocumentFragment();
			if (buy) {
				App.UI.DOM.appendNewElement("p", text, `You take a tablet and transmit a communication request to the new arcology owner. It doesn't take long for him to accept but when his video feed connects on your screen, you find yourself staring at the pained expression of the Queen ${himself3}. 事情变得再明显不过：有人正在 ${him3} from behind as ${his3} body shakes and spasms from the intensity of their thrusts. You note that the Queen appears to be getting fucked on an extravagant, yet bloodstained, four-poster bed, likely the site of ${his3} former husband's demise. The mysterious individual unsurprisingly turns out to be the new arcology owner, revealing himself by shoving the Queen's face down against the stained bed sheets as he lowers his own face into frame. "How can I help you?"`);
				App.UI.DOM.appendNewElement("p", text, `The man seems somewhat surprised that you want to purchase the Queen and the Queen alone, given the breadth and quality of his other merchandise available, but not unduly so. Soon enough negotiations begin and a short time later an equitable price is agreed upon. Your new peer even throws in a slight discount, in exchange for allowing him to use the Queen himself for the remainder of the night.`);

				// Queen
				cashX(-queenCash, "slaveTransfer", queen);
			} else {
				App.UI.DOM.appendNewElement("p", text, `Seizing a tablet, you quickly send a message to The Colonel. After dark, a flight of VTOLs land in the new arcology laden with troops. When they take off again they have the Queen aboard and make a direct course towards your waiting penthouse.`);
				V.arcologies[0].prosperity -= 12;

				// Queen
				repX(-queenSF, "event", queen);
			}

			commitKingToMissingTable();

			App.UI.DOM.appendNewElement("p", text, `当女王抵达你的顶层公寓时, ${he3} 似乎几乎如释重负，几乎沉醉于……的奢华之中 ${his3} new surroundings. ${queenArrives()}`);
			text.append(App.UI.newSlaveIntro(queen));

			return text;
		}

		function getPrincessAndQueen(buy = true) {
			const text = new DocumentFragment();
			if (buy) {
				App.UI.DOM.appendNewElement("p", text, `You take a tablet and transmit a communication request to the new arcology owner with your intent. Once his shock wears off, he readily accepts with little need for negotiation. Soon, a flight of VTOLs land in the new arcology laden with goods. When they take off again they have the princess and the Queen, who is resigned to ${his3} 身披锁链，随后被迫面对面紧紧相拥。`);
				const shares = princessAndQueenCash / 5;

				// Princess
				cashX(-shares * 4, "slaveTransfer", princess);
				newSlave(princess); // skip New Slave Intro

				// Queen
				cashX(-shares, "slaveTransfer", queen);
				newSlave(queen); // skip New Slave Intro
			} else {
				App.UI.DOM.appendNewElement("p", text, `Seizing a tablet, you quickly send a message to The Colonel. After dark, a flight of VTOLs land in the new arcology laden with troops. When they take off again they have the princess and Queen aboard, making a direct course towards your waiting penthouse.`);
				V.arcologies[0].prosperity -= 13;
				const shares = princessAndQueenSF / 13;

				// Princess
				repX(-shares * 10, "event", princess);
				newSlave(princess);

				// Queen
				repX(-shares * 3, "event", queen);
				newSlave(queen);
			}

			commitKingToMissingTable();

			App.UI.DOM.appendNewElement("p", text, `Eventually they both arrive in your penthouse. The princess is flushed with embarrassment at ${his} 这不体面的姿势而羞得满脸通红，竭力维持着一副çade of poise and grace. ${princessArrives()} 而女王则似乎如释重负，沉浸于 ${his3} new surroundings. ${queenArrives()}`);

			return text;
		}

		function getQueenAndCourt(buy = true) {
			const text = new DocumentFragment();
			if (buy) {
				App.UI.DOM.appendNewElement("p", text, `You take a tablet and transmit a communication request to the new arcology owner with your intent. Once his shock wears off, he readily accepts with little need for negotiation. Soon, a flight of VTOLs land in the new arcology laden with goods. When they take off again they have the Queen, who is resigned to ${his3} 命运，以及一群被链子拴在一起、惊恐万分的宫廷贵妇。`);
				const costShare = queenAndCourtCost / 5;

				// Ladies
				for (let i = 0; i < 3; i++) {
					const slave = generateOneCourtLady();
					cashX(-costShare, "slaveTransfer", slave);
					newSlave(slave); // skip New Slave Intro
				}

				// Queen
				cashX(-costShare * 2, "slaveTransfer", queen);
				newSlave(queen); // skip New Slave Intro
			} else {
				App.UI.DOM.appendNewElement("p", text, `Seizing a tablet, you quickly send a message to The Colonel. After dark, a flight of VTOLs land in the new arcology laden with troops. When they take off again they have the Queen, who is resigned to ${his3} 命运，以及一群被链子拴在一起、惊恐万分的宫廷贵妇。`);
				V.arcologies[0].prosperity -= 13;
				const share = queenAndCourtSF / 13;

				// Ladies
				for (let i = 0; i < 3; i++) {
					const slave = generateOneCourtLady();
					repX(-share * 3, "event", slave);
					newSlave(slave); // skip New Slave Intro
				}

				App.UI.DOM.appendNewElement("p", text, `Eventually they all arrive in your penthouse. The Queen seems almost relieved and basks in the opulence of ${his3} new surroundings. ${queenArrives()} 与此同时，女士们似乎因新环境的奢华而感到安心。 ${ladiesArrive()}`);

				// Queen
				repX(-share * 4, "event", queen);
				newSlave(queen); /* skip New Slave Intro */

				commitKingToMissingTable();
			}

			return text;
		}

		function getEntireCourt(buy = true) {
			function everyoneArrives() {
				const r = [];
				r.push(`Eventually they all arrive in your penthouse. The`);
				if (V.seeDicks > 0) {
					r.push(`prince and princess`);
				} else {
					r.push(`princess and queen`);
				}
				r.push(`她们在这种尴尬的处境中因难堪而满脸通红。`);
				if (V.seeDicks > 0) {
					r.push(`前王子在旁 ${himself2} 怒火中烧，但似乎正在克制 ${himself2} back for ${his2} little ${relativeTerm(prince, princess)}'s sake, while ${he} struggles to maintain a façade of poise and grace.`);
				} else {
					r.push(`公主竭力维持着 façade of poise and grace.`);
				}
				r.push(princessArrives());
				if (V.seeDicks > 0) {
					r.push(`However, the prince's submission to life as a slave is another question entirely. The Queen, on the other hand,`);
				} else {
					r.push(`The Queen`);
				}
				const ladiesArrivalDesc = (V.pedoMode
					? `公主的朋友们显然晕头转向`
					: `女士们似乎对新环境的奢华感到些许安慰`
				);
				r.push(`似乎几乎松了一口气，并沉醉于……的奢华之中 ${his3} new surroundings. ${queenArrives()} Lastly, ${ladiesArrivalDesc}. ${ladiesArrive()}`);
				return r;
			}

			const text = new DocumentFragment();
			const r = [];
			const ladiesName = (V.pedoMode ? "friends of the princess" : "court ladies");
			if (buy) {
				r.push(`You take a tablet and transmit a communication request to the new arcology owner with your intent. Once his shock wears off, he readily accepts with little need for negotiation. Soon, a flight of VTOLs land in the new arcology laden with goods. When they take off again they have the`);
				if (V.seeDicks > 0) {
					r.push(`王子和公主身戴锁链，面对面被强行绑在一起拥抱，女王则已听天由命 ${his3} fate,`);
				} else {
					r.push(`princess and ${his} 母亲，身缠锁链，被迫面对面紧紧相拥,`);
				}
				r.push(`and a gaggle of terrified ${ladiesName}.`);
				App.Events.addParagraph(text, r);
				App.Events.addParagraph(text, everyoneArrives());
				const costShare = entireCourtCost / 250;

				// Princess
				cashX(-costShare * 110, "slaveTransfer", princess);
				newSlave(princess); // skip New Slave Intro

				// Prince
				if (V.seeDicks > 0) {
					cashX(-costShare * 75, "slaveTransfer", prince);
					newSlave(prince); // skip New Slave Intro
				}

				// Queen
				cashX(-costShare * 25, "slaveTransfer", queen);
				newSlave(queen); /* skip New Slave Intro */

				// Ladies
				const ladiesCost = Math.trunc(costShare * 40 / 3);
				for (let i = 0; i < 3; i++) {
					const slave = generateOneCourtLady();
					cashX(-ladiesCost, "slaveTransfer", slave);
					newSlave(slave); // skip New Slave Intro
				}
			} else {
				const loot = random(10, 300) * 100;
				r.push(`Seizing a tablet, you quickly send a message to The Colonel. After dark, a flight of VTOLs land in the new arcology laden with troops. When they take off again they have the`);
				if (V.seeDicks > 0) {
					r.push(`王子和公主身戴锁链，面对面被强行绑在一起拥抱，女王则已听天由命 ${his3} fate,`);
				} else {
					r.push(`princess and ${his} 母亲，身缠锁链，被迫面对面紧紧相拥,`);
				}
				r.push(`a gaggle of terrified ${ladiesName}, 以及尽可能多的战利品。`);
				App.Events.addParagraph(text, r);
				App.Events.addParagraph(text, [...everyoneArrives(), `You also scored <span class="cash inc">${cashFormat(loot)}</span> in valuables from the raid.`]);

				V.arcologies[0].prosperity = 2;
				cashX(loot, "event");
				const repShares = Math.trunc(V.rep / -15);
				/* this event is supposed to end in reputation at 0. In order to slice up that pie, we find shares of "everything" here and give them out later, before finally setting leftovers to 0. 3 ladies at one share each, +3 for prince, +4 for queen, +5 for princess is 15 shares.*/

				// Ladies
				for (let i = 0; i < 3; i++) {
					const slave = generateOneCourtLady();
					repX(repShares, "event", slave);
					newSlave(slave); // skip New Slave Intro
				}
				// Princess
				repX((5 * repShares), "event", princess);
				newSlave(princess); // skip New Slave Intro

				// Prince
				if (V.seeDicks > 0) {
					repX((3 * repShares), "event", prince);
					newSlave(prince); /* skip New Slave Intro */
				}

				// Queen
				repX((4 * repShares), "event", queen);
				newSlave(queen); /* skip New Slave Intro */

				repX(0 - V.rep, "event"); /* Round off any remaining rep due to the trunc on shares */
			}

			commitKingToMissingTable();

			return text;
		}

		/**
		 * @param {"XY"|"XX"} sex
		 */
		function generateTemplate(sex) {
			let slave;

			/* We set the minimum age high enough to make sure that she was at least 19 when the prince was born, *and* to minimize the chance of the prince-princess age gap
				being compressed so far that the two become twins.
			*/
			const minQueenAge = V.minimumSlaveAge + 21;

			if (sex === "XX") { // queen is generated after king, so we can key her race/nationality to his
				slave = GenerateNewSlave(sex, {
					minAge: minQueenAge, maxAge: 43, ageOverridesPedoMode: 1, disableDisability: 1, nationality: king.nationality, race: king.race
				});
				slave.slaveSurname = slave.birthSurname = king.birthSurname; // can this be made to account for languages with different male/female surnames?
			} else if (V.realRoyalties === 1) {
				/** @type {FC.Race} */
				let race;
				const nationality = App.Data.misc.royalNationalities.random();
				switch (nationality) {
					case "Japanese":
					case "Cambodian":
					case "Bhutanese":
					case "Thai":
						race = "asian";
						break;
					case "Luxembourgian":
					case "Belgian":
					case "Danish":
					case "Dutch":
					case "Swedish":
					case "Norwegian":
					case "British":
					case "Monégasque":
						race = "white";
						break;
					case "Spanish":
						race = "southern european";
						break;
					case "Moroccan":
					case "Omani":
					case "Jordanian":
					case "Bahraini":
					case "Kuwaiti":
					case "Qatari":
					case "Saudi":
						race = "middle eastern";
						break;
					case "Bruneian":
					case "Malaysian":
						race = "malay";
						break;
					case "Emirati":
						race = "indo-aryan";
						break;
					case "Tongan":
						race = "pacific islander";
						break;
					case "Swazi":
					case "Mosotho":
						race = "black";
						break;
				}
				slave = GenerateNewSlave(sex, {
					minAge: minQueenAge, maxAge: 43, ageOverridesPedoMode: 1, disableDisability: 1, nationality: nationality, race: race
				});
				if (slave.nationality === "Japanese") {
					slave.birthSurname = "Yamato";
				} else if (slave.nationality === "Luxembourgian") {
					slave.birthSurname = "Luxembourg-Nassau";
				} else if (slave.nationality === "Belgian") {
					slave.birthSurname = "Saxe-Coburg and Gotha";
				} else if (slave.nationality === "Danish") {
					slave.birthSurname = "Glücksburg";
				} else if (slave.nationality === "Dutch") {
					slave.birthSurname = "Orange-Nassau";
				} else if (slave.nationality === "Swedish") {
					slave.birthSurname = "Bernadotte";
				} else if (slave.nationality === "Spanish") {
					slave.birthSurname = "Bourbon";
				} else if (slave.nationality === "Norwegian") {
					slave.birthSurname = "Glücksburg";
				} else if (slave.nationality === "Cambodian") {
					slave.birthSurname = "Norodom";
				} else if (slave.nationality === "Moroccan") {
					slave.birthSurname = "Alawi";
				} else if (slave.nationality === "Omani") {
					slave.birthSurname = "Al Said";
				} else if (slave.nationality === "Jordanian") {
					slave.birthSurname = "Hāshim";
				} else if (slave.nationality === "Bruneian") {
					slave.birthSurname = "Bolkiah";
				} else if (slave.nationality === "Emirati") {
					slave.birthSurname = "Al Nahyan";
				} else if (slave.nationality === "Bahraini") {
					slave.birthSurname = "Al Khalifah";
				} else if (slave.nationality === "Kuwaiti") {
					slave.birthSurname = "Al Sabah";
				} else if (slave.nationality === "Malaysian") {
					slave.birthSurname = "Pahang";
				} else if (slave.nationality === "Qatari") {
					slave.birthSurname = "Al Thani";
				} else if (slave.nationality === "Saudi") {
					slave.birthSurname = "Al Saud";
				} else if (slave.nationality === "Tongan") {
					slave.birthSurname = "Tupou";
				} else if (slave.nationality === "Swazi") {
					slave.birthSurname = "Dlamini";
				} else if (slave.nationality === "Mosotho") {
					slave.birthSurname = "Moshesh";
				} else if (slave.nationality === "British") {
					slave.birthSurname = "Windsor";
				} else if (slave.nationality === "Monégasque") {
					slave.birthSurname = "Grimaldi";
				} else if (slave.nationality === "Bhutanese") {
					slave.birthSurname = "Wangchuck";
				} else if (slave.nationality === "Thai") {
					slave.birthSurname = "Chakri";
				}
				slave.slaveSurname = slave.birthSurname;
			} else {
				slave = GenerateNewSlave(sex, {
					minAge: minQueenAge, maxAge: 43, ageOverridesPedoMode: 1, disableDisability: 1
				});
			}
			slave.anus = 0;
			slave.weight = 0;
			slave.prestige = 2;
			slave.skill.whoring = 0;
			slave.canRecruit = 0;

			return slave;
		}

		/** @returns {FC.SlaveState} */
		function generatePrincess() {
			const slave = generateRelatedSlave(prince, "younger sister", undefined, 0, 2, 3);
			slave.career = "a princess";
			slave.origin = "$他曾是一个王国的公主，直到 $his family was overthrown and $他被卖给你以换取援助。";
			slave.prestigeDesc = "$他曾是一个古老王国的公主。";
			slave.devotion = random(-80, -60);
			slave.trust = random(-50, -60);
			slave.face = random(25, 100);
			if (["crooked", "gapped"].includes(slave.teeth)){
				slave.teeth = "normal";
			}
			slave.boobs = Math.min(slave.boobs, 400);
			slave.vagina = 0;
			slave.preg = 0;
			slave.contraceptives = 1;
			if (slave.physicalAge < slave.pubertyAgeXX) {
				slave.pubertyXX = 0;
				slave.preg = 0;
			}
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			slave.hips = 0;
			slave.butt = random(1, 2);
			slave.intelligence = random(15, 100);
			slave.intelligenceImplant = 15;
			slave.skill.entertainment = 45;
			slave.skill.anal = 0;
			slave.skill.oral = 0;
			setHealth(slave, jsRandom(30, 60), 0, 0, 0, 0);
			slave.behavioralFlaw = either("arrogant", "bitchy");

			return slave;
		}

		/** @returns {FC.SlaveState} */
		function generatePrince() {
			const slave = generateRelatedSlave(queen, "son", undefined, 0, 19);
			slave.father = king.ID;
			slave.career = "a prince";
			slave.origin = "$他曾是一个王国的王储，直到 $his family was overthrown and $他被卖给你以换取援助。";
			slave.prestigeDesc = "$他曾是一个古老王国的王储。";
			if (["crooked", "gapped"].includes(slave.teeth)){
				slave.teeth = "normal";
			}
			slave.devotion = random(-80, -60);
			slave.trust = random(-50, -60);
			if (slave.physicalAge < slave.pubertyAgeXY) {
				slave.pubertyXY = 0;
			}
			slave.butt = random(0, 1);
			// moved to finalTweaks(): muscles = 50
			slave.intelligence = random(15, 100);
			slave.intelligenceImplant = 15;
			// skills moved to finalTweaks(): anal 0, oral 0, combat 40
			setHealth(slave, jsRandom(30, 60), 0, 0, 0, 0);
			slave.behavioralFlaw = either("arrogant", "bitchy");
			setMissingParents(slave); // set .father so the princess will be a full sibling

			return slave;
		}

		/** @returns {FC.SlaveState} */
		function generateQueen() {
			const slave = generateTemplate("XX");
			slave.career = "a Queen";
			slave.origin = "$他曾是一个王国的女王，直到 $his husband was overthrown and $他被卖给你以换取信用点。";
			slave.prestigeDesc = "$他曾是一个古老王国的女王。";
			slave.face = random(25, 100);
			slave.faceImplant = 0;
			if (["crooked", "gapped"].includes(slave.teeth)){
				slave.teeth = "normal";
			}
			slave.devotion = random(10, 20);
			slave.trust = random(-20, -30);
			while (slave.boobs < 300 || slave.boobs > 1000) {
				slave.boobs = rollBreast(0);
			}
			slave.natural.boobs = Math.max(300, slave.boobs - 200);
			slave.vagina = 2;
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			slave.shoulders = either(-1, 0, 1);
			slave.hips = 1;
			slave.butt = random(2, 4);
			slave.intelligence = random(15, 100);
			slave.intelligenceImplant = 30;
			// skills moved to finalTweaks(): entertainment 45
			slave.counter.birthsTotal = 2;
			setHealth(slave, jsRandom(30, 60), 0, 0, 0, 0);
			slave.behavioralFlaw = either("arrogant", "bitchy");
			if (V.seePreg !== 0) {
				slave.pregSource = king.ID;
				slave.preg = 7;
				slave.pregType = 1;
				slave.pregWeek = 7;
				SetBellySize(slave);
				discoverPregnancy(slave);
			}

			return slave;
		}

		/** @returns {FC.SlaveState} */
		function generateKing() {
			const slave = generateTemplate("XY");
			// give the king a missing parent ID
			slave.ID = generateMissingParentID();
			return slave;
		}

		/** @returns {FC.SlaveState} */
		function generateOneCourtLady() {
			const minAge = (V.pedoMode ? princess.actualAge - 3 : 21);
			const maxAge = (V.pedoMode ? princess.actualAge + 3 : V.retirementAge -2);
			const slave = GenerateNewSlave("XX", {
				minAge: minAge, maxAge: maxAge, disableDisability: 1, nationality: princess.nationality
			});
			slave.origin = "$他曾是某个古老王国的宫廷成员，直到王国被推翻，而 $他被卖给你以换取信用点。";
			slave.career = "a lady courtier";
			slave.prestige = 1;
			const ladyName = (V.pedoMode ? "friend of the princess" : "lady of the court");
			slave.prestigeDesc = `$He was once a ${ladyName} of an ancient kingdom.`;
			slave.face = random(25, 76);
			if (["crooked", "gapped"].includes(slave.teeth)){
				slave.teeth = "normal";
			}
			if (V.pedoMode) {
				slave.devotion = random(-80, -60);
				slave.trust = random(-50, -60);
			} else {
				slave.devotion = random(10, 20);
				slave.trust = random(-20, -30);
			}
			slave.vagina = Math.min(slave.vagina, 1);
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			slave.shoulders = jsEither([-1, 0, 1]);
			while (slave.natural.boobs < 300 || slave.natural.boobs > 1000) {
				slave.natural.boobs = rollBreast(0);
			}
			if (slave.actualAge <= 15) {
				slave.boobs = Math.min(slave.boobs, slave.natural.boobs);
				slave.butt = Math.min(slave.butt, 1);
			} else {
				slave.boobs = slave.natural.boobs;
				slave.butt = 1;
			}
			if (slave.actualAge <= 13) {
				slave.hips = /** @type {FC.GenePoolRecord["hips"]} */ (Math.min(slave.hips, 1));
			} else {
				slave.hips = 1;
			}
			slave.anus = 0;
			slave.weight = 0;
			slave.intelligence = random(-50, 70);
			slave.intelligenceImplant = 15;
			slave.skill.entertainment = 25;
			slave.skill.whoring = 0;
			setHealth(slave, jsRandom(30, 60), 0, 0, 0, 0);
			slave.canRecruit = 0;
			slave.behavioralFlaw = either("arrogant", "bitchy");
			return slave;
		}

		// apply some prince and queen traits after princess generated, to prevent unintentional inheritance
		function finalTweaks() {
			queen.skill.entertainment = 45;
			prince.muscles = 50;
			prince.skill.anal = 0;
			prince.skill.oral = 0;
			prince.skill.combat = 40;
		}

		/** @param {FC.SlaveState} slave */
		function orphan(slave) {
			// Remove family links from 'child' slaves acquired without their parents
			slave.mother = SID.GENERIC;
			slave.father = SID.GENERIC;
		}

		function queenArrives() {
			return `然而，${his3} 的如释重负似乎更多是因为将 ${him3} 从 ${his3} 前臣民的摆布下、免于终生轮奸的命运中救了出来，而不是因为熟悉的奢华生活。${He3} 顺从地接受了生物特征扫描，没有 ${(V.seePreg !== 0 && queen.pregKnown === 1) ? `fuss, during which you discover to ${his3} surprise that ${he3} is pregnant with the child of the former King. You notice ${he3} cradles ${his3} 微微隆起的小腹，保护性地。` : `fuss.`}`;
		}

		function princessArrives() {
			return `即使${his}紧握的拳头有轻微的颤抖，${his}完美的姿态上出现的细微震颤，${his}无法用${his}自己的眼睛与你对视——这些都是迹象，表明尽管${he}拥有${girl}的所有皇家装饰，${his}仍然感到害怕。尽管公主的宫廷训练可能对${him}在${his}新生活于顶层公寓中帮助不大，但它与${his}那些更常见的奴隶同伴形成了鲜明的对比。`;
		}

		function princeArrives() {
			return `当 ${he2} 抵达你的顶层公寓时，这位前王子在 ${himself2} 身旁怒不可遏。一看到机会，${he2} 就挣脱开来，试图为 ${his2} 杀出一条离开你顶层公寓的路。然而，${His2} 追求自由的尝试是徒劳的，${he2} 很快就被你的守卫制服，并被拖回你的办公室接受惩罚。这位英勇的王子要过上一段时间才会屈服于奴隶生活。`;
		}

		function ladiesArrive() {
			const arrivalText = (V.pedoMode
				? `你面对着一小群极度恐惧却仍带反抗的女孩。她们突然被从家人和奢华生活中拽走，完全不知道该如何面对新的处境。`
				: `尽管他们仍保留着许多贵族式的傲慢，但每个人都相对顺从地接受了生物识别扫描。他们的顺从似乎很可能源于一种妄想式的合理化：被一位富有的主人奴役，总好过被他们曾居高临下统治的泥腿子大众奴役。`
			);
			return arrivalText;
		}
	}
};
