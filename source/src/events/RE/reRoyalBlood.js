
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

		const {HeA, heA} = getPronouns(assistant.pronouns().main).appendSuffix("A");

		const r = [];
		r.push(`存在于一个全球化世界的一个不幸后果是，商业机会在世界任何一个角落的夜晚降临之时依然层出不穷，这对于那些恰好在自己的弧形城市之外发生重要事件时正在睡觉的弧形城市所有者来说，是一种极其不体贴的现象。这个夜晚你被${V.assistant.name}的警报唤醒，这个深夜时分显得异常激烈。`);
		if (V.assistant.personality > 0) {
			r.push(`"${properMaster()}, 如果你有兴趣，目前有一个限时的奴役机会。" ${HeA}停顿了一下才继续。 "这个机会你一定会想看看 ${properMaster()}."`);
		} else {
			r.push(`${HeA} 告知你有一个限时的奴役机会可供你细看，并且 ${heA} 已测算出潜在回报值得你即使在半夜也加以考虑。`);
		}
		App.Events.addParagraph(el, r);

		App.Events.addParagraph(el, [`调出一段便捷的视频画面，简明地以视觉方式概述了眼前的机会。`]);

		App.Events.addParagraph(el, [`看来旧世界的一座堡垒已经陷落；一个拥有古老血统和声誉的王室已经被一位地方民粹领袖及其革命同伴推翻。此外，这位革命领袖有计划将过时的君主制转变为他自己的弧形城市，并已向自由城市的新同僚们发出援助请求。`]);

		App.Events.addParagraph(el, [`当然，自由城市里没有什么是免费的，国际援助也不例外。不过，这位新的生态建筑所有者可不是傻瓜，他已经列出了若干将要提供给最慷慨捐助者的回报。`]);

		App.Events.addParagraph(el, [`尽管${aNational(king.nationality)}国王本人已经死亡，被嗜血的革命者在床上谋杀，但其余的王室成员和大部分宫廷人员已被他们的前臣民俘虏并奴役。新的弧形城市所有者决定，比起玷污王后的私处或肛门，大量注入信用点或运送货物更为重要，因此他命令他的追随者将他们的欲望和复仇发泄在国王的${wife3}上，而不是宫廷，尽管宫廷成员也都已过了成年年龄。`]);

		App.Events.addParagraph(el, [`时间紧迫，但你处于有利地位，可以获得一些上等奴隶。只要捐助足够${(activeSF) ? `, or the use of ${V.SF.Lower}` : ``}, 当然。`]);

		const choices = [];
		choices.push(new App.Events.Result(
			"继续睡觉",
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
				`你将需要动用一部分声望，并 ${cashFormat(princessCashCost)} 以奴役 ${him}。`
			));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏必要的资金和声望来奴役一位公主。`));
		}

		if (activeSF) {
			if (V.rep > princessSF) {
				choices.push(new App.Events.Result(
					`派遣一名 ${V.SF.Lower} 在一次夜袭中俘获一位漂亮的公主。`,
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
						`派遣 ${V.SF.Lower} 在夜间突袭中夺取王储。`,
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
					`你需要动用相当大一部分声望，并且 ${cashFormat(princeAndPrincessCash)}以奴役他们。`
				));
			} else {
				choices.push(new App.Events.Result(null, null, `你缺乏必要的资金和声望，无法将王储和公主都收为奴隶。`));
			}

			if (activeSF) {
				if (V.rep > princeAndPrincessSF) {
					choices.push(new App.Events.Result(
						`派遣 ${V.SF.Lower} 在一次夜间突袭中，将王子和公主一并掳走。`,
						() => getPrinceAndPrincess(false),
						`你的这一行为将招致唾弃，贸易将受到严重损害。`
					));
				} else {
					choices.push(new App.Events.Result(null, null, `你缺乏必要的声望，无法用${V.SF.Lower}抓获并奴役王储和公主两人。`));
				}
			}
		}


		// COURT LADIES
		const courtLadiesCost = 25000;
		const courtLadiesCostSF = 10000;
		const courtLadiesName = (V.pedoMode ? "the princess's friends" : "宫廷女官");
		if (V.cash >= courtLadiesCost) {
			choices.push(new App.Events.Result(
				`转移一笔可观的信用点以换取几名 ${courtLadiesName}.`,
				getCourtLadies,
				`奴役她们大约需要花费 ${cashFormat(courtLadiesCost)}。`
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
					`提供一笔慷慨的现金以援助新生态建筑，换取公主和 ${his} 朋友。`,
					getPrincessAndCourt,
					`奴役公主和 ${his} 位朋友大约需要花费 ${cashFormat(princessAndCourtCost)}。`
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
				choices.push(new App.Events.Result(null, null, `你缺少俘获并奴役公主所需的声望和 ${his} 与 朋友${V.SF.Lower}.`));
			}
		}


		// HOLD THE QUEEN ALONE
		const queenCash = 15000;
		const queenSF = 12000;
		if (V.cash >= queenCash) {
			choices.push(new App.Events.Result(
				`为女王转移适量信用点 ${himself3}.`,
				getQueen,
				`奴役 ${him3} 大约需要 ${cashFormat(queenCash)}。`
			));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏奴役女王所需的资金。`));
		}

		if (activeSF) {
			if (V.rep >= queenSF) {
				choices.push(new App.Events.Result(
					`Dispatch ${V.SF.Lower} 在夜间突袭中俘获女王 ${himself3}。`,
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
				`这将花费大约 ${cashFormat(princessAndQueenCash)} 以奴役公主和女王二人。`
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
				choices.push(new App.Events.Result(null, null, `你缺乏足够的声望，无法用 ${V.SF.Lower} 抓获并奴役女王和公主。`));
			}
		}


		// QUEEN AND COURT
		const queenAndCourtCost = 500000;
		const queenAndCourtSF = 13000;
		if (!V.pedoMode) {
			if (V.cash >= queenAndCourtCost) {
				choices.push(new App.Events.Result(
					`提供一大笔现金，换取女王以及 ${his3} 宫廷女士。`,
					getQueenAndCourt,
					`奴役女王和 ${his3} 位宫廷贵妇大约需要花费 ${cashFormat(queenAndCourtCost)}。`
				));
			} else {
				choices.push(new App.Events.Result(null, null, `你缺乏将女王奴役所需的资金，并且 ${his3} 女士。`));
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
				choices.push(new App.Events.Result(null, null, `你缺乏必要的声望来俘获并奴役女王并 ${his3} 与 女士${V.SF.Lower}.`));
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
				App.UI.DOM.appendNewElement("p", text, `你抓起一块平板，几乎是从床上滚下来，疯狂工作，充分利用每一项功能 ${V.assistant.name} 到极致。这并不容易，但你动用了一些人情，还打通了一些关节，不久之后，一批 VTOL 降落到新建成的摩天大楼中，满载着货物。当它们再次起飞时，公主被锁链束缚着，直奔你等待已久的公寓。`);

				// Princess
				cashX(-princessCashCost, "slaveTransfer", princess);
				repX(-princessRepCost, "event", princess);
			} else {
				App.UI.DOM.appendNewElement("p", text, `你抓起一块平板，迅速发送消息给 ${App.Mods.SF.SFC()}。天黑后，一批 VTOL 降落在新建成的摩天大楼中，满载着士兵。当它们再次起飞时，公主被锁链束缚着，直奔你等待已久的公寓。`);
				V.arcologies[0].prosperity -= 15;

				// Princess
				repX(-princessSF, "event", princess);
			}
			App.UI.DOM.appendNewElement("p", text, `最终 ${he} 来到你的顶层公寓，活脱脱一位端庄而沉静的公主。 ${His} 显然练习过伪装，然而，那份优雅从容的伪装在审视之下渐渐褪去。 ${princessArrives()}`);

			orphan(princess);
			text.append(App.UI.newSlaveIntro(princess));

			return text;
		}

		function getPrince(buy = true) {
			const text = new DocumentFragment();
			if (buy) {
				App.UI.DOM.appendNewElement("p", text, `你抓起一台平板电脑，几乎是滚下床来，干劲十足地忙碌着，充分利用 ${V.assistant.name} 到极致。虽然不容易，但你的信用点为你铺平了道路，让你能够派遣一批满载货物的 VTOL 飞往新的弧形建筑。他们再次起飞，载着被锁链束缚的王子，前往 ${he2} 对着 VTOL 冷漠的金属舱壁怒骂，长达 ${his2} 的旅程前往你的顶层公寓。`);

				// Prince
				cashX(-princeCost, "slaveTransfer", prince);
			} else {
				App.UI.DOM.appendNewElement("p", text, `抓起平板，你迅速给 The Colonel 发送了一条信息。天黑后，一批载满士兵的 VTOL 降落在新弧形建筑中。他们再次起飞，载着被锁链束缚的王子，${he2} 对着垂直起降机冰冷的金属舱壁怒骂，持续了整整 ${his2} journey to your penthouse.`);
				prince.origin = `他曾是一个王国的王储，直到$his的家族被推翻，$he被${V.SF.Lower}买下。`;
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
				App.UI.DOM.appendNewElement("p", text, `你抓起一块平板，几乎是从床上滚下来，疯狂工作，充分利用每一项功能 ${V.assistant.name} 到极致。虽然不容易，但你动用了一些人情，贿赂了一些人，很快一批满载货物的 VTOL 降落在新的弧形建筑中。当他们再次起飞时，王子和公主被锁链束缚着，面对面地被强迫拥抱，直奔你等待的顶层公寓。`);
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
				App.UI.DOM.appendNewElement("p", text, `你抓起一台平板，迅速给上校发去消息。入夜后，一队垂直起降运输机满载士兵降落在新生态城。当它们再次起飞时，王子和公主已在机上，身披锁链，面对面被强行捆在一起相拥，径直飞向你等候着的顶层公寓。`);
				prince.origin = `他曾是一个王国的王储，直到$his的家族被推翻，$he被${V.SF.Lower}买下。`;
				V.arcologies[0].prosperity -= 15;
				const shares = princeAndPrincessSF / 9;

				// Princess
				repX(-shares * 5, "event", princess);
				newSlave(princess); // skip New Slave Intro

				// Prince
				repX(-shares * 4, "event", prince);
				newSlave(prince); // skip New Slave Intro
			}

			App.UI.DOM.appendNewElement("p", text, `最终他们抵达你的顶层公寓，因尴尬的姿势而满脸通红。前王子在你旁边 ${himself2} 怒火中烧，但似乎正在克制 ${himself2} back for ${his2} little ${relativeTerm(prince, princess)}'s sake, while ${he}努力维持优雅和从容的外表。${princessArrives()} 然而，王子是否甘于奴隶生活则完全是另一回事。`);

			// the queen is missing
			princess.mother = SID.GENERIC;
			setMissingParents(princess);
			prince.mother = princess.mother;
			commitKingToMissingTable();

			return text;
		}

		function getCourtLadies(buy = true) {
			const text = new DocumentFragment();
			const ladiesName = (V.pedoMode ? "公主的朋友" : "宫廷女官");
			const arrivalDesc = (V.pedoMode
				? `当这些年轻贵族女子来到你的顶层公寓时，她们显然迷失了方向。`
				: `当这些女士来到你的顶层公寓时，面对新环境的奢华，她们似乎几乎松了一口气。`
			);
			if (buy) {
				App.UI.DOM.appendNewElement("p", text, `你拿起一台平板电脑，浏览着新生的生态建筑所提供的各种${ladiesName}。你挑选出几个可能符合你品味的有趣个体进行购买，但革命者为每个奴隶提供的粗略描述，使得任何与你审美倾向的相似之处很可能只是巧合。一旦你对选择感到满意，你便会将信用点电子转账至新的生态建筑，不久后便会收到捐赠收据和预计的送货时间表。`);
				const share = Math.trunc(courtLadiesCost / 3);

				// Ladies
				for (let i = 0; i < 3; i++) {
					const slave = generateOneCourtLady();
					cashX(-share, "slaveTransfer", slave);
					newSlave(slave); // skip New Slave Intro
				}
			} else {
				App.UI.DOM.appendNewElement("p", text, `你拿起一台平板电脑，浏览着新生的生态建筑所提供的各种${ladiesName}。你挑选出几个可能符合你品味的有趣个体进行收购，但${V.SF.Lower}情报部门为每个个体提供的粗略描述，使得任何与你审美倾向的相似之处很可能只是巧合。一旦你对选择感到满意，你便会将订单电子发送给上校，不久后便会收到任务成功通知和预计的送货时间表。`);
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
				App.UI.DOM.appendNewElement("p", text, `你拿起平板，向新生态城的主人发送通讯请求，说明你的意图。他的震惊消退后，几乎无需谈判便爽快地答应了。不久，一队垂直起降运输机满载货物降落在新生态城。当它们再次起飞时，机上载着公主和 ${his} 个惊恐万分的朋友，被锁链拴在一起。`);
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
				App.UI.DOM.appendNewElement("p", text, `你抓起一台平板，迅速给上校发去消息。入夜后，一队垂直起降运输机满载士兵降落在新生态城。当它们再次起飞时，机上载着公主和 ${his} 个惊恐万分的朋友，被锁链拴在一起。`);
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

			App.UI.DOM.appendNewElement("p", text, `最终，他们全都抵达你的顶层公寓。公主呈现出一个温婉而沉着的皇家形象。${His}显然经过了精心的伪装，然而，那份优雅从容的伪装在审视之下渐渐褪去。${princessArrives()}与此同时，${his}的朋友则明显感到迷失。${ladiesArrive()}`);

			return text;
		}

		function getQueen(buy = true) {
			const text = new DocumentFragment();
			if (buy) {
				App.UI.DOM.appendNewElement("p", text, `你拿起一块平板，向新弧形建筑的所有者发送了一条通信请求。他很快就接受了，但当他视频画面连接到你的屏幕上时，你发现自己正盯着女王痛苦的表情${himself3}. 事情变得再明显不过：有人正在 ${him3} 从背后作为 ${his3}身体因猛烈的撞击而颤抖和抽搐。你注意到女王似乎正在一张奢华却沾满血迹的四柱床上被强奸，很可能是 ${his3} 前任丈夫的死亡。神秘人物不出所料地被证明是新任弧形都市的主人，他通过将女王的脸按在污渍斑斑的床单上，同时将自己脸部贴近镜头来展示自己。"我能帮您什么？"`);
				App.UI.DOM.appendNewElement("p", text, `此人似乎有些意外，你只想买下女王，且只要女王一人，毕竟他手头还有其他种类繁多、品质上乘的货物，不过他也没有过分惊讶。谈判很快开始，不久便谈妥了一个公道的价格。你这位新同僚甚至还稍微打了个折，条件是让他自己在余下的夜里享用女王。`);

				// Queen
				cashX(-queenCash, "slaveTransfer", queen);
			} else {
				App.UI.DOM.appendNewElement("p", text, `你抓起一台平板，迅速给上校发去消息。入夜后，一队垂直起降运输机满载士兵降落在新生态城。当它们再次起飞时，女王已在机上，径直飞向你等候着的顶层公寓。`);
				V.arcologies[0].prosperity -= 12;

				// Queen
				repX(-queenSF, "event", queen);
			}

			commitKingToMissingTable();

			App.UI.DOM.appendNewElement("p", text, `当女王抵达你的顶层公寓时，${he3}似乎几乎如释重负，几乎沉醉于……的奢华之中${his3}新环境。${queenArrives()}`);
			text.append(App.UI.newSlaveIntro(queen));

			return text;
		}

		function getPrincessAndQueen(buy = true) {
			const text = new DocumentFragment();
			if (buy) {
				App.UI.DOM.appendNewElement("p", text, `你拿起一个平板，向新弧形建筑的所有者发送了一条通信请求，并表明了你的意图。一旦他震惊过去，他很快就接受了，几乎没有谈判的必要。不久后，一批VTOL飞行器满载货物降落在新弧形建筑中。当它们再次起飞时，他们载着公主和女王，女王被迫${his3}身披锁链，随后被迫面对面紧紧相拥。`);
				const shares = princessAndQueenCash / 5;

				// Princess
				cashX(-shares * 4, "slaveTransfer", princess);
				newSlave(princess); // skip New Slave Intro

				// Queen
				cashX(-shares, "slaveTransfer", queen);
				newSlave(queen); // skip New Slave Intro
			} else {
				App.UI.DOM.appendNewElement("p", text, `你抓起一台平板，迅速给上校发去消息。入夜后，一队垂直起降运输机满载士兵降落在新生态城。当它们再次起飞时，机上载着公主和女王，径直飞向你等候着的顶层公寓。`);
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

			App.UI.DOM.appendNewElement("p", text, `最终，他们两人抵达你的顶层公寓。公主因${his}这种不体面的姿势而羞得满脸通红，竭力维持着一副优雅和端庄的姿态。${princessArrives()}而女王则似乎如释重负，沉浸于${his3}新环境。${queenArrives()}`);

			return text;
		}

		function getQueenAndCourt(buy = true) {
			const text = new DocumentFragment();
			if (buy) {
				App.UI.DOM.appendNewElement("p", text, `你拿起一片平板，向新弧形建筑的所有者发送了一条通信请求，表达你的意图。等他最初的震惊消退后，他几乎无需谈判就欣然接受了。不久后，一批垂直起降飞行器满载货物降落在新弧形建筑中。当它们再次起飞时，里面载着女王，她已接受了${his3}命运，以及一群被锁链拴在一起、惊恐万分的宫廷贵妇。`);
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
				App.UI.DOM.appendNewElement("p", text, `你拿起一片平板，迅速向上校发送了一条信息。天黑后，一批垂直起降飞行器满载士兵降落在新弧形建筑中。当它们再次起飞时，里面载着女王，她已接受了${his3}命运，以及一群被锁链拴在一起、惊恐万分的宫廷贵妇。`);
				V.arcologies[0].prosperity -= 13;
				const share = queenAndCourtSF / 13;

				// Ladies
				for (let i = 0; i < 3; i++) {
					const slave = generateOneCourtLady();
					repX(-share * 3, "event", slave);
					newSlave(slave); // skip New Slave Intro
				}

				App.UI.DOM.appendNewElement("p", text, `最终，他们全都抵达了你的顶层公寓。女王似乎如释重负，沉浸在${his3}新环境的奢华之中。${queenArrives()}与此同时，女士们似乎因新环境的奢华而感到安心。${ladiesArrive()}`);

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
				r.push(`最终她们全都来到了你的顶层公寓。这`);
				if (V.seeDicks > 0) {
					r.push(`王子和公主`);
				} else {
					r.push(`公主和女王`);
				}
				r.push(`她们在这种尴尬的处境中因难堪而满脸通红。`);
				if (V.seeDicks > 0) {
					r.push(`前王子在一旁${himself2}怒火中烧，但似乎正在克制${himself2}为${his2}小家伙${relativeTerm(prince, princess)}着想，而${he}则努力维持着优雅和端庄的外表。`);
				} else {
					r.push(`公主竭力维持着优雅和端庄的外表。`);
				}
				r.push(princessArrives());
				if (V.seeDicks > 0) {
					r.push(`然而，王子是否甘心屈从于奴隶生活完全是另一回事。女王则不同，`);
				} else {
					r.push(`女王`);
				}
				const ladiesArrivalDesc = (V.pedoMode
					? `公主的朋友们显然晕头转向`
					: `女士们似乎对新环境的奢华感到些许安慰`
				);
				r.push(`似乎几乎松了一口气，并沉醉于……的奢华之中 ${his3} 新环境。 ${queenArrives()} 最后，${ladiesArrivalDesc}。 ${ladiesArrive()}`);
				return r;
			}

			const text = new DocumentFragment();
			const r = [];
			const ladiesName = (V.pedoMode ? "公主的朋友" : "宫廷女官");
			if (buy) {
				r.push(`你拿起平板电脑，向新生态建筑的所有者发送通信请求并说明你的意图。等他从震惊中缓过神后，几乎无需谈判便欣然接受。不久，一队垂直起降飞行器降落在新生态建筑中，满载货物。当它们再次起飞时，机上载着`);
				if (V.seeDicks > 0) {
					r.push(`王子和公主身戴锁链，面对面被强行绑在一起拥抱，女王则已听天由命 ${his3} 命运，`);
				} else {
					r.push(`公主和 ${his} 母亲，身缠锁链，被迫面对面紧紧相拥，`);
				}
				r.push(`以及一群惊慌的${ladiesName}。`);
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
				r.push(`你抓起平板电脑，迅速给上校发去消息。天黑后，一队垂直起降飞行器降落在新生态建筑中，满载士兵。当它们再次起飞时，机上载着`);
				if (V.seeDicks > 0) {
					r.push(`王子和公主身戴锁链，面对面被强行绑在一起拥抱，女王则已听天由命 ${his3} 命运，`);
				} else {
					r.push(`公主和 ${his} 母亲，身缠锁链，被迫面对面紧紧相拥，`);
				}
				r.push(`一群惊恐的 ${ladiesName}，以及尽可能多的战利品。`);
				App.Events.addParagraph(text, r);
				App.Events.addParagraph(text, [...everyoneArrives(), `你还在这次突袭中缴获了价值 <span class="cash inc">${cashFormat(loot)}</span> 的贵重物品。`]);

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
						race = "南欧";
						break;
					case "Moroccan":
					case "Omani":
					case "Jordanian":
					case "Bahraini":
					case "Kuwaiti":
					case "Qatari":
					case "Saudi":
						race = "中东";
						break;
					case "Bruneian":
					case "Malaysian":
						race = "malay";
						break;
					case "Emirati":
						race = "indo-aryan";
						break;
					case "Tongan":
						race = "太平洋岛民";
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
					slave.birthSurname = "萨克森-科堡和哥达";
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
					slave.birthSurname = "阿勒萨德";
				} else if (slave.nationality === "Jordanian") {
					slave.birthSurname = "Hāshim";
				} else if (slave.nationality === "Bruneian") {
					slave.birthSurname = "Bolkiah";
				} else if (slave.nationality === "Emirati") {
					slave.birthSurname = "阿勒纳哈扬";
				} else if (slave.nationality === "Bahraini") {
					slave.birthSurname = "阿勒哈利法";
				} else if (slave.nationality === "Kuwaiti") {
					slave.birthSurname = "阿勒萨巴赫";
				} else if (slave.nationality === "Malaysian") {
					slave.birthSurname = "Pahang";
				} else if (slave.nationality === "Qatari") {
					slave.birthSurname = "阿勒泰尼";
				} else if (slave.nationality === "Saudi") {
					slave.birthSurname = "阿勒沙特";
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
			slave.origin = "他曾是一个王国的公主，直到他的家族被推翻，他被卖给你以换取援助。";
			slave.prestigeDesc = "$He。";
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
			slave.origin = "$He曾是一个王国的王储，直到$his的家族被推翻，$he被卖给你以换取援助。";
			slave.prestigeDesc = "$He。";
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
			slave.origin = "他曾是一个王国的女王，直到他的丈夫被推翻，她被卖给你以换取信用点。";
			slave.prestigeDesc = "$He。";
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
			slave.origin = "$He，直到王国被推翻，$he。";
			slave.career = "a lady courtier";
			slave.prestige = 1;
			const ladyName = (V.pedoMode ? "公主的朋友" : "宫廷贵妇");
			slave.prestigeDesc = `$He 曾经是 ${ladyName} 的一个古代王国。`;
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
