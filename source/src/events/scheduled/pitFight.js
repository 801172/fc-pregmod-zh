App.Events.SEPitFight = class SEPitFight extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => !!V.pit,
			() => V.pit.active,
			() => !V.pit.fought,
		];
	}

	/** @param {DocumentFragment} node */
	execute(node) {
		V.pit.fought = true;
		V.nextButton = " ";

		node.append(intro());

		const maxFights = 3 + (V.pit.fightsBase * 2);
		let completedFights = 0;
		let totalSuccess = 0;
		let lethalFights = 0;
		let toFight = {
			firstFighter: -1,
			secondFighter: -1
		};
		const fighterMap = new App.Facilities.Pit.Fights.FighterMap();

		const interactionSpan = document.createElement("span");
		interactionSpan.append(selectFight());
		node.append(interactionSpan);

		function selectFight() {
			const f = new DocumentFragment();

			App.Events.addParagraph(f, [`选择一场战斗。你还剩 ${maxFights - completedFights} 场。`]);
			const slaveIDs = [...App.Entity.facilities.pit.job("fighter").employeesIDs()];
			if (slaveIDs.length - 2 > 0) { // subtract 2 to account for just bodyguard / only 1 possible fight
				SlaveSort.IDs(slaveIDs);
				const options = new App.UI.OptionsGroup().customRefresh(() => { refreshInteractionSpan(selectFight()); });
				const firstoption = options.addOption(`First Fighter`, "firstFighter", toFight);
				const secondoption = options.addOption(`Second Fighter`, "secondFighter", toFight);
				let firstArray = [];
				let secondArray = [];
				for (const id of slaveIDs) {
					if (id === V.BodyguardID) { // skip bodyguard as option
						continue;
					}
					const slave = getSlave(id);
					// only add if not the other fighter
					firstoption.addValue(SlaveFullName(slave), id).addCallback((id) => id === toFight.secondFighter ? toFight.secondFighter = -1 : undefined);
					secondoption.addValue(SlaveFullName(slave), id).addCallback((id) => id === toFight.firstFighter ? toFight.firstFighter = -1 : undefined);
					if (id !== toFight.firstFighter) {
						secondArray.push(id);
					}
					if (id !== toFight.secondFighter) {
						firstArray.push(id);
					}
				}
				firstoption.customButton("Random", () => toFight.firstFighter = firstArray[(Math.floor(Math.random() * firstArray.length))], "");
				secondoption.customButton("Random", () => toFight.secondFighter = secondArray[(Math.floor(Math.random() * secondArray.length))], "");
				f.append(options.render());
			}
			const availableFights = App.Facilities.Pit.getFights()
				.filter(f => f.fightPrerequisites().every(p => p()) && f.castActors(toFight));
			const choices = [];
			for (const fight of availableFights) {
				App.UI.DOM.appendNewElement("div", f, fight.fightDescription());
				const div = document.createElement("div");
				div.classList.add("indent");
				div.append(App.UI.DOM.link("Fight!", () => runFight(fight)));
				div.append(" Impact: ", expectedImpact(fight.impact), " ");
				if (fight.lethal) {
					App.UI.DOM.appendNewElement("span", div, "Lethal", "warning");
				} else {
					App.UI.DOM.appendNewElement("span", div, "Safe", "green");
				}
				for (const si of fight.actors) {
					const count = fighterMap.fightCount(si);
					if (count > 0) {
						div.append(" ");
						const span = document.createElement("span");
						span.classList.add("orange");

						span.append(getSlave(si).slaveName, " already fought ");
						if (count > 1) {
							span.append(count + " times today.");
						} else {
							span.append("once today.");
						}

						div.append(span);
					}
				}
				f.append(div);
			}
			if (availableFights.length === 0) {
				App.UI.DOM.appendNewElement("div", f, "No fights available");
			}
			// App.UI.DOM.appendNewElement("div", f, App.UI.DOM.link("Select different fighters", () => refreshInteractionSpan(selectFight())));
			App.UI.DOM.appendNewElement("div", f, App.UI.DOM.link("返回顶层公寓并取消所有剩余的战斗", () => refreshInteractionSpan(finishEvent())));
			App.Events.addResponses(f, choices);

			return f;
		}

		/**
		 * @param {DocumentFragment|HTMLElement} content
		 */
		function refreshInteractionSpan(content) {
			$(interactionSpan).empty().append(content);
		}

		/**
		 * @param {number} impact
		 * @returns {string}
		 */
		function expectedImpact(impact) {
			if (impact === 0) {
				return "None";
			} else if (impact < 0.8) {
				return "Small";
			} else if (impact < 1.5) {
				return "Average";
			} else if (impact < 8) {
				return "High";
			} else {
				return "Very High";
			}
		}

		/**
		 * @param {App.Facilities.Pit.Fights.BaseFight} fight
		 */
		function runFight(fight) {
			const f = new DocumentFragment();
			App.UI.DOM.appendNewElement("span", f, `${ordinalSuffixWords(completedFights + 1)}今日的对战：`, "bold");
			const success = fight.execute(f, fighterMap);
			for (const si of fight.actors) {
				fighterMap.addFight(si);
			}
			const impact = success * fight.impact;
			const p = document.createElement("p");
			p.append(fightSuccess(success), " ", fightImpact(impact));
			f.append(p);
			totalSuccess += impact;
			completedFights++;
			if (fight.lethal) {
				lethalFights++;
			}

			if (completedFights < maxFights) {
				// reset fighter choices for next round
				toFight = {
					firstFighter: -1,
					secondFighter: -1
				};
				f.append(selectFight());
			} else {
				f.append(finishEvent());
			}

			// automatically scroll to the top of the fight.
			setTimeout(() => window.scrollTo(0, 0), 0);

			refreshInteractionSpan(f);
		}

		/**
		 * @param {number} success
		 * @returns {DocumentFragment}
		 */
		function fightSuccess(success) {
			const f = new DocumentFragment();

			if (success < 0) {
				f.append("这场战斗令人难堪。");
			} else if (success === 0) {
				f.append("战斗毫无成效。");
			} else if (success < 0.2) {
				f.append("战斗收效甚微。");
			} else if (success < 0.8) {
				f.append("战斗成效一般。");
			} else if (success <= 1) {
				f.append("这场打斗颇为顺利。");
			} else {
				f.append("这场战斗取得了出乎意料的巨大成功。");
			}

			return f;
		}

		/**
		 * @param {number} impact
		 * @returns {DocumentFragment}
		 */
		function fightImpact(impact) {
			const f = new DocumentFragment();

			impact = Math.abs(impact);

			if (impact === 0) {
				f.append("这场打斗对整个活动没有影响。");
			} else if (impact < 0.2) {
				f.append("这场打斗对整个活动的影响很小。");
			} else if (impact < 0.8) {
				f.append("这场打斗对整个活动的影响一般。");
			} else if (impact < 2) {
				f.append("这场打斗对整个活动的影响很大。");
			} else {
				f.append("这场打斗对整个活动的影响极其巨大。");
			}

			return f;
		}

		/**
		 * @param {number} success
		 * @returns {string}
		 */
		function eventSuccess(success) {
			if (success < 0) {
				return "活动令人难堪。";
			} else if (success === 0) {
				return "活动毫无成效。";
			} else if (success < 0.2) {
				return "活动收效甚微。";
			} else if (success < 0.8) {
				return "活动效果一般。";
			} else if (success < 1.1) {
				return "活动非常成功。";
			} else {
				return "此次活动取得了极高的成功。";
			}
		}

		function intro() {
			let r = [];
			if (V.pit.audience === "none") {
				r.push(`你独自在坑上方，只能看着他们在私下对峙。`);
				return r[0];
			} else if (V.pit.audience === "free") {
				r.push(`你的客人们沿坑边排开，开着玩笑并下注。`);
			} else {
				r.push(`参与者围在坑边，下注并争论着。`);
			}

			if (V.pit.lethal === 1) {
				r.push("他们预计会看到致命与非致命战斗的混合。");
			}

			if (FutureSocieties.isActive('FSRomanRevivalist')) {
				r.push(`他们 `, App.UI.DOM.makeElement("span", 'strongly approve', ["reputation",
					"inc"]), ` 你主办奴隶间战斗的……；这宣扬了古代关于公共活动应当是什么样的观念。`);

				repX(10 * V.FSSingleSlaveRep * (V.arcologies[0].FSRomanRevivalist / V.FSLockinLevel), "pit");
				V.arcologies[0].FSRomanRevivalist += (0.2 * V.FSSingleSlaveRep);
			}

			if (V.pit.minimumHealth) {
				if (FutureSocieties.isActive('FSPaternalist')) {
					r.push(`他们 `, App.UI.DOM.makeElement("span", 'strongly approve', ["reputation",
						"inc"]), `主张将打斗限制在健康的奴隶之间；这推动了关于奴隶福祉的理念。`);

					repX(10 * V.FSSingleSlaveRep * (V.arcologies[0].FSPaternalist / V.FSLockinLevel), "pit");
					V.arcologies[0].FSPaternalist += (0.2 * V.FSSingleSlaveRep);
				} else if (FutureSocieties.isActive('FSDegradationist')) {
					r.push(`他们 `, App.UI.DOM.makeElement("span", 'strongly disapprove', ["reputation",
						"dec"]), ` 将战斗限制在健康的奴隶之间；这会阻碍有关奴隶贬低的思想。`);

					repX(-10 * V.FSSingleSlaveRep * (V.arcologies[0].FSDegradationist / V.FSLockinLevel), "pit");
					V.arcologies[0].FSDegradationist -= (0.2 * V.FSSingleSlaveRep);
				}
			} else {
				if (FutureSocieties.isActive('FSPaternalist')) {
					r.push(`他们 `, App.UI.DOM.makeElement("span", 'strongly disapprove', ["reputation",
						"dec"]), ` 允许生病的奴隶战斗；这妨碍了关于奴隶福祉的观念。`);

					repX(-10 * V.FSSingleSlaveRep * (V.arcologies[0].FSPaternalist / V.FSLockinLevel), "pit");
					V.arcologies[0].FSPaternalist -= (0.2 * V.FSSingleSlaveRep);
				} else if (FutureSocieties.isActive('FSDegradationist')) {
					r.push(`他们 `, App.UI.DOM.makeElement("span", 'strongly approve', ["reputation",
						"inc"]), ` 允许生病的奴隶参加战斗；这会推动有关奴隶贬低的思想。`);

					repX(10 * V.FSSingleSlaveRep * (V.arcologies[0].FSDegradationist / V.FSLockinLevel), "pit");
					V.arcologies[0].FSDegradationist += (0.2 * V.FSSingleSlaveRep);
				}
			}

			const f = new DocumentFragment();
			App.Events.addParagraph(f, r);
			return f;
		}

		function finishEvent() {
			V.nextButton = "Continue";
			App.Utils.scheduleSidebarRefresh();

			if (V.pit.audience === "none") {
				return new DocumentFragment();
			}

			const r = [];
			if (completedFights === 0) {
				r.push("开启竞技场却不举办比赛<span class='reputation dec'>损害了你的声誉。</span>");
				repX(-100 * maxFights, "pit");
				const f = new DocumentFragment();
				App.Events.addParagraph(f, r);
				return f;
			}

			if (completedFights < maxFights) {
				r.push("观众对本周寥寥无几的战斗感到失望。");
				totalSuccess -= (maxFights - completedFights) * 0.2;
			}

			if (V.pit.lethal === 1) {
				if (lethalFights === 0) {
					r.push("观众期待看到流血，却一滴也没见到。");
					totalSuccess -= 0.1 * Math.abs(totalSuccess);
				} else if (lethalFights === completedFights) {
					r.push("观众今天只看到了流血，却缺少了其他一些结果。");
					totalSuccess -= 0.1 * Math.abs(totalSuccess);
				}
			}

			const fighterRatio = fighterMap.fighterCount() / fighterMap.fightsCount();
			if (fighterRatio > 0.95) {
				r.push("看到许多不同的斗士，观众<span class='green'>很高兴</span>。");
				totalSuccess *= 1.1;
			} else if (fighterRatio > 0.8) {
				// no reaction
			} else {
				if (fighterRatio > 0.5) {
					r.push("看到大量相同的斗士，观众<span class='red'>不高兴</span>。");
				} else {
					r.push("几乎每场战斗都有老面孔，让观众<span class='red'>觉得无聊</span>。");
				}
				totalSuccess *= 0.5 + 0.5 * (fighterRatio + 0.1);
			}

			totalSuccess *= 0.5 + 0.5 * V.pit.seats;
			if (V.pit.seats === 0) {
				r.push("小型访客区<span class='red'>限制了</span>今日比赛的影响。");
			} else if (V.pit.seats === 2) {
				r.push("大型访客区<span class='green'>极大地增强了</span>今天战斗的冲击力。");
			}

			const averageSuccess = totalSuccess / maxFights;
			r.push(eventSuccess(averageSuccess));

			r.push("一天结束时，你");

			const repGain = 100 * totalSuccess;
			const cashGain = 2000 * totalSuccess;
			const direction = totalSuccess > 0 ? "gained" : "lost";
			const cssDir = totalSuccess > 0 ? "inc" : "dec";
			if (V.pit.audience === "free") {
				r.push(`<span class='reputation ⟦0⟧'>${direction}声望。</span>`);
				repX(repGain, "pit");
			} else if (V.pit.audience === "paid") {
				r.push(`<span class='cash ⟦0⟧'>${direction}信用点。</span>`);
				cashX(cashGain, "pit");
			}

			console.log("PIT:");
			console.log("fighter count:", fighterMap.fighterCount(), "fight count:", fighterMap.fightsCount(), "ratio:", fighterRatio);
			console.log("total success:", totalSuccess, "avg:", averageSuccess);
			console.log("possible rep gain: ", repGain);
			console.log("possible cash gain:", cashGain);

			const f = new DocumentFragment();
			App.Events.addParagraph(f, r);
			return f;
		}
	}
};
