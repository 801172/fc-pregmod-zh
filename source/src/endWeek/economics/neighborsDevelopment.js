/**
 * @returns {HTMLElement}
 */
App.EndWeek.neighborsDevelopment = function() {
	const el = document.createElement("p");

	const averageProsperity = _.mean(V.arcologies.map(a => a.prosperity));
	const corpBonus = V.corp.Incorporated ? Math.trunc(1000 * Math.pow(App.Corporate.calculateValue(), 0.1)) : 0;
	let agentBonusValue = 0;

	if (V.useTabs === 0) {
		App.UI.DOM.appendNewElement("h2", el, `Arcologies in the Free City`);
	}

	for (let i = 0; i < V.arcologies.length; i++) {
		const arc = V.arcologies[i];
		const arcInfo = new App.Utils.Arcology(arc);
		const r = [];
		r.push(`<span class="bold">${arc.name}，</span>你的`);
		if (arc.direction === 0) {
			r.push(`arcology,`);
		} else {
			r.push(`与${arc.direction}相邻，`);
		}

		/* PROSPERITY */

		if (arc.direction !== 0) {
			switch (arc.government) {
				case "elected officials":
					arc.prosperity += random(-1, 1);
					break;
				case "a corporation":
				case "an oligarchy":
					arc.prosperity += random(-1, 2);
					break;
				case "a committee":
				case "your trustees":
					arc.prosperity += random(0, 2);
					break;
				case "an individual":
					arc.prosperity += random(0, 3);
					break;
				case "your agent":
					agentBonusValue = agentBonus(i);
					arc.prosperity += random(0, 3) + agentBonusValue;
					break;
				default:
					arc.prosperity += random(-1, 1);
			}
			arc.prosperity = Math.clamp(arc.prosperity, 1, 300);
		}

		if (arc.honeymoon > 0) {
			arc.honeymoon -= 1;
		}
		const agent = App.currentAgent(i);
		if (arc.government === "your agent") {
			const {He} = getPronouns(agent);
			const popup = App.UI.DOM.slaveDescriptionDialog(agent, SlaveFullName(agent) + ".");
			popup.classList.add("slave-name", "bold");
			r.push(`正由你的代理人经营`, popup);
			if (agent && agent.assignment !== Job.AGENT) {
				r.push(`<span class="red">错误：${agent}也曾是${agent.assignment}！</span>`);
				assignJob(agent, Job.AGENT);
			}
			if (agentBonusValue > 0) {
				r.push(`<span class="prosperity inc">${He} 本周表现出色。</span>`);
			}
			r.push(`The arcology`);
		} else if (arc.government === "your trustees") {
			r.push(`目前由<span class="mediumseagreen">你的受托人</span>管理。这座生态建筑`);
		}

		let error = (arc.direction === 0 ? 5 : 10);
		error -= Math.min(2 * V.assistant.power, error);
		const prosperity = (Math.trunc((0.1 * arc.prosperity * random(100 - error, 100 + error)) / 100));
		let millions = ``;
		if (V.showNumbers !== 2) {
			if (V.showNumbers === 1 && prosperity > V.showNumbersMax) {
				millions = `m`;
			} else {
				millions = `million`;
			}
		} else {
			millions = `m`;
		}
		r.push(`估计GSP为<span class="yellowgreen">${prosperity > 0 ? `${cashFormat(prosperity)}` : `less than ${num(1)} `}${millions},</span>`);
		if (arc.rival === 1 && arc.government !== "an individual") {
			r.push(`但它正经历一些内部动荡。<span class="red">生态建筑精英阶层中悄然积聚的不满演变成了公开叛乱！</span>`);
			if (arc.PCminority > 0) {
				r.push(`<span class="red">你对${arc.name}的所有权已被取消！</span>`);
				arc.PCminority = 0;
			}
			r.push(`<span class="yellow">经过短暂的权力斗争，它经历了政权更迭。</span>`);
			if (agent) {
				const {his} = getPronouns(agent);
				r.push(`<span class="deeppink">${agent.slaveName}</span>在几名忠诚市民的帮助下成功逃脱，回到你身边，<span class="gold">担心你对${his}的失败感到不满。</span>`);
				agent.trust -= 40;
				assignJob(agent, Job.REST); // this takes care of necessary cleanup for agent and agent companion (if any)
			}
			r.push(`某个个人已取得控股权，导致这座生态建筑像你的一样被统治。`);
			arc.government = "an individual";
			arc.ownership = random(51, 61);
			arc.minority = 100 - arc.ownership - random(1, 19);
			arc.honeymoon += 10;
		} else if ((arc.government !== "your trustees") && (arc.government !== "your agent") && (arc.ownership < arc.PCminority) && (arc.direction !== 0) && (arc.rival !== 1)) {
			r.push(`正经历一场领导权争夺，你对此深感担忧，因为你现在拥有的份额已超过其现任领导层。`);
			if (random(0, 10) < arc.PCminority - arc.ownership) {
				r.push(`<span class="yellow">你成功执行了一次敌意收购，现在控制着这座生态建筑。</span>从其上层市民中选出的受托人将按照你的指示行使地方控制权，直到你做出其他安排。`);
				arc.honeymoon += 10;
				arc.ownership = 0;
				arc.government = "your trustees";
			} else {
				r.push(`现任领导层尚未用尽法律手段，暂时仍掌握控制权，造成了相当大的混乱。`);
				arc.prosperity -= 3;
			}
		} else if ((arc.ownership === 0) && (arc.PCminority > 0) && (arc.minority > arc.PCminority)) {
			r.push(`正经历一场领导权争夺，你对此深感担忧，因为你的持股已降至危险的低点。`);
			if (random(0, 10) < arc.minority - arc.PCminority) {
				r.push(`<span class="yellow">它经历了政府更迭。</span>`);
				arc.honeymoon += 10;
				arc.ownership = arc.minority;
				arc.minority = 0;
				switch (arc.government) {
					case "your trustees":
						if (random(0, 2) === 0) {
							r.push(`其领头市民组成了一家公司，以更高效地运营这座生态建筑。`);
							arc.government = "a corporation";
						} else {
							r.push(`一场权力斗争由一个人获胜，使这座生态建筑像你的那样被统治。`);
							arc.government = "an individual";
						}
						break;
					default:
						if (random(0, 2) === 0) {
							r.push(`领导它的那个失败者被赶下台，由直接民主取代。`);
							arc.government = "direct democracy";
						} else {
							r.push(`领导它的那个失败者被一家公司收买了。`);
							arc.government = "a corporation";
						}
				}
			} else {
				r.push(`弧塔因如何应对的分歧而陷入瘫痪。`);
				arc.prosperity -= 3;
			}
		} else if ((arc.ownership !== 0) && ((arc.ownership < arc.minority) || (arc.ownership < 10)) && (arc.direction !== 0) && (arc.rival !== 1)) {
			r.push(`正在经历领导权斗争，因为现任政府拥有的份额少于其最大的控制权竞争对手。`);
			if (random(0, 10) < arc.minority - arc.ownership) {
				r.push(`<span class="yellow">它经历了政府更迭。</span>`);
				arc.honeymoon += 10;
				arc.ownership = arc.minority;
				arc.minority = 0;
				switch (arc.government) {
					case "elected officials":
						if (random(0, 2) === 0) {
							r.push(`其民选官员将权力交给了少数领头市民。`);
							arc.government = "an oligarchy";
						} else {
							r.push(`其民选官员被迫让位于公共安全委员会。`);
							arc.government = "a committee";
						}
						break;
					case "a committee":
						if (random(0, 2) === 0) {
							r.push(`其管理委员会把它改组为一家公司，希望借此促进增长。`);
							arc.government = "a corporation";
						} else {
							r.push(`其统治委员会内部的权力斗争使只有少数主要公民掌权。`);
							arc.government = "an oligarchy";
						}
						break;
					case "an oligarchy":
						if (random(0, 2) === 0) {
							r.push(`其领头市民组成了一家公司，以更高效地运营这座生态建筑。`);
							arc.government = "a corporation";
						} else {
							r.push(`一场权力斗争由一个人获胜，使这座生态建筑像你的那样被统治。`);
							arc.government = "an individual";
						}
						break;
					case "an individual":
						if (random(0, 2) === 0) {
							r.push(`领导它的那个失败者被赶下台，由直接民主取代。`);
							arc.government = "direct democracy";
						} else {
							r.push(`领导它的那个失败者被一家公司收买了。`);
							arc.government = "a corporation";
						}
						break;
					case "a corporation":
						if (random(0, 2) === 0) {
							r.push(`运营它的公司内部权力斗争以一人胜出告终。`);
							arc.government = "an individual";
						} else {
							r.push(`经营它的公司倒闭了，被一群富有股东组成的寡头集团取代。`);
							arc.government = "an oligarchy";
						}
						break;
					default:
						r.push(`它的直接民主制度投票赋予一些民选官员权力，希望他们能带领这座生态建筑摆脱困境。`);
						arc.government = "elected officials";
				}
				const decayedFSes = FutureSocieties.decay(i).map((fs) => FutureSocieties.displayName(fs));
				if (decayedFSes.length > 2) {
					r.push(`其公民借此机会进行激进的社会变革，<span class="cyan">清洗旧政府所青睐的${toSentence(decayedFSes)}</span>。`);
				} else if (decayedFSes.length === 2) {
					r.push(`其公民抓住机会进行社会变革，<span class="cyan">摒弃旧政府所青睐的${decayedFSes[0]}和${decayedFSes[1]}</span>。`);
				} else if (decayedFSes.length === 1) {
					r.push(`它的公民抓住机会进行社会变革，并<span class="cyan">抛弃旧政府所推崇的${decayedFSes[0]}</span>。`);
				}
			} else {
				r.push(`生态建筑因内部对如何应对的分歧而陷入瘫痪。`);
				arc.prosperity -= 3;
			}
		} else if (arc.prosperity >= (arc.direction !== 0 ? 300 : V.AProsperityCap)) {
			r.push(`达到尽可能最大的繁荣。`);
		} else if (arc.prosperity > averageProsperity + 10) {
			r.push(`比自由城的其余地区繁荣得多，限制了其经济发展。`);
			arc.prosperity--;
		} else if (arc.prosperity >= averageProsperity - 10) {
			r.push(`与自由城其他地方差不多繁荣。`);
		} else {
			if (arc.honeymoon > 0) {
				r.push(`远远落后于自由城的其他地区，使其成为一项不错的投资并刺激了其经济发展。在最近政权更迭后，它仍处于 <span class="lightgreen">蜜月期</span>，压制异议并进一步鼓励增长。`);
				arc.prosperity += (arc.ownership !== 0 && arc.ownership < 40 ? 3 : 2);
			} else {
				r.push(`不如自由城其余地区繁荣，刺激了其经济发展。`);
				arc.prosperity++;
			}
		}

		/* NATURAL CHANGES TO MINORITY SHARE */
		if ((arc.government === "your agent") || (arc.government === "your trustees")) {
			arc.ownership = 0;
		}
		let owned = arc.minority + arc.ownership + arc.PCminority;
		if (arc.minority < arc.PCminority) {
			arc.minority = 0;
		} else if (owned >= 95) {
			arc.minority -= random(3, 5);
		} else if (arc.minority > (100 - owned) * 5) {
			arc.minority -= random(3, 5);
		} else if (arc.minority < (100 - owned) * 4) {
			if (arc.minority < 10) {
				if (arc.ownership + arc.PCminority <= 90) {
					arc.minority = 10;
				}
			} else {
				if (arc.ownership + arc.PCminority <= 98) {
					if (arc.prosperity < random(0, 300)) {
						arc.minority += random(0, 2);
					}
				}
			}
		}
		arc.minority = Math.max(arc.minority, 0); // minority share may have just dropped under 0

		if (arc.direction !== 0) {
			/* AI ARCOLOGY SHARE BUYING AND SELLING */
			const economicUncertainty = App.Utils.economicUncertainty(i);
			if (arc.government !== "your agent") {
				if (arc.government !== "your trustees") {
					if (arc.minority + arc.ownership + arc.PCminority < 100) {
						const prosperityDiff = arc.prosperity - averageProsperity;
						if (prosperityDiff > random(-10, 50)) {
							arc.ownership += 1;
							arc.prosperity -= 5;
							r.push(`其领导层获得了更大份额的所有权。这使其政府控制了大约<span class="orange">${Math.trunc(arc.ownership * economicUncertainty)}%</span>的生态建筑${(arc.minority > 0) ? `, 与其最突出的竞争对手较量，以 <span class="tan">${Math.trunc(arc.minority * economicUncertainty)}%</span> share`:``}.`);
						} else if (prosperityDiff < random(-50, 10)) {
							if (arc.ownership > 0) {
								if (arc.rival !== 1 || (arc.rival === 1 && arc.ownership > 51 && random(1, 2) === 1)) {
									arc.ownership -= 1;
									arc.prosperity += 5;
									r.push(`其领导层出售部分所有权以维持运转。这使其政府控制着大约<span class="orange">${Math.trunc(arc.ownership * economicUncertainty)}%</span>的生态建筑${(arc.minority > 0) ? `, 与其最突出的竞争对手较量，并以 <span class="tan">${Math.trunc(arc.minority * economicUncertainty)}%</span> share` : ``}.`);
								}
							}
						}
						if (arc.minority + arc.ownership > 100) {
							arc.minority = 100 - arc.ownership;
						}
					} else {
						if (((arc.ownership + arc.PCminority) >= 99) && arc.rival !== 1) {
							arc.ownership = 98 - arc.PCminority;
						} else {
							arc.minority = Math.clamp(98 - arc.ownership - arc.PCminority, 0, 98);
						}
					}
				}
			}

			/* AI ARCOLOGY RENTS TO PC */

			if (arc.PCminority > 0) {
				const rents = (arc.prosperity * arc.PCminority * 2) + random(1, 100);
				cashX(rents, "rents");
				r.push(`本周，你从这座生态建筑中的资产赚取了<span class="yellowgreen">${cashFormat(rents)}</span>。`);
			}

			let cyberWarfareCatchChance = Math.max(5, Math.floor((((V.PC.skill.hacking + 100) / 200) ** 0.9) * 100));
			/* CYBER ECONOMIC WARFARE */
			if (arc.direction === V.arcologies[0].CyberEconomicTarget) {
				const weekModifier = Math.max(1, (100 - (V.week * 2)));
				arc.prosperity -= V.arcologies[0].CyberEconomic * 2;
				const warSpoils = Math.ceil(10 + Math.max(((100 / weekModifier) * arc.prosperity * V.arcologies[0].CyberEconomic), 0));
				arc.prosperity = Math.clamp(arc.prosperity, 1, 300);
				let redHanded = 0;
				if (random(0, 100) >= cyberWarfareCatchChance - (10 * V.arcologies[0].CyberEconomic)) {
					V.arcologies[0].prosperity -= V.arcologies[0].CyberEconomic * 3;
					redHanded = 1;
					repX(forceNeg(random(100, 200)), "war");
					if (V.secExpEnabled > 0) {
						App.Mods.SecExp.authorityX(random(-100, -500) * V.arcologies[0].CyberEconomic);
						V.SecExp.core.crimeLow = Math.clamp(V.SecExp.core.crimeLow + random(10, 25), 0, 100);
					}
					V.arcologies[0].prosperity = Math.clamp(V.arcologies[0].prosperity, 1, V.AProsperityCap);
				}
				r.push(`你针对${arc.name}发动<span class="yellow">数字经济战</span>，本周成功从其金库中掠取<span class="yellowgreen">${cashFormat(warSpoils)}</span>。`);
				cashX(warSpoils, "war");
				if (redHanded === 1) {
					r.push(`一次成功的追踪溯源到了你的生态建筑群，暴露了你的行为，<span class="red">损害了你的声誉</span>，并<span class="red">吓跑了潜在投资者。</span>`);
					if (V.secExpEnabled > 0) {
						r.push(`更糟的是，<span class="red">你的权威已被削弱</span>，而且你的行为把你的巨构城市描绘成了<span class="red">犯罪避风港。</span>`);
					}
				}
			} else if (arc.direction === V.arcologies[0].CyberReputationTarget) {
				/* REPUTATION WARFARE */
				arc.prosperity -= V.arcologies[0].CyberReputation;
				if (arc.rival !== 1) {
					arc.ownership -= V.arcologies[0].CyberReputation;
				}
				arc.prosperity = Math.clamp(arc.prosperity, 1, 300);
				arc.ownership = Math.clamp(arc.ownership, 0, 100);
				let redHanded = 0;
				if (random(0, 100) >= cyberWarfareCatchChance - (10 * V.arcologies[0].CyberReputation)) {
					V.arcologies[0].prosperity -= V.arcologies[0].CyberReputation * 3;
					redHanded = 1;
					repX(forceNeg(random(100, 200)), "war");
					if (V.secExpEnabled > 0) {
						App.Mods.SecExp.authorityX(random(-100, -500) * V.arcologies[0].CyberReputation);
						V.SecExp.core.crimeLow = Math.clamp(V.SecExp.core.crimeLow + random(10, 25), 0, 100);
					}
					V.arcologies[0].prosperity = Math.clamp(V.arcologies[0].prosperity, 1, V.AProsperityCap);
				}
				r.push(`你针对${arc.name}的领导层进行<span class="yellow">人格暗杀</span>，试图动摇生态建筑的稳定。`);
				if (redHanded === 1) {
					r.push(`一次成功的追踪溯源到了你的生态建筑群，暴露了你的行为，<span class="red">损害了你的声誉</span>，并<span class="red">吓跑了潜在投资者。</span>`);
					if (V.secExpEnabled > 0) {
						r.push(`更糟的是，<span class="red">你的权威已被削弱</span>，而且你的行为把你的巨构城市描绘成了<span class="red">犯罪避风港。</span>`);
					}
				}
			}


			/* AI ARCOLOGY RENAMING */
			const conflict = V.arcologies.find(a => arc.direction !== a.direction && arc.name === a.name);
			if (conflict) {
				arc.name = "Arcology X-" + (i < 4 ? i : i + 1);
				/* X-4 is reserved for player's arcology, so X-1 is available */
				r.push(`It resumes its original name, <span class="bold">${arc.name},</span> since the arcology to the ${conflict.direction} of yours is also named ${conflict.name}.`);
			}
		}

		/* ECONOMIC WARFARE */

		const embargoer = V.arcologies.find(a => arc.direction === a.embargoTarget);
		if (embargoer) {
			arc.prosperity -= embargoer.embargo * 2;
			if (embargoer.direction !== 0) {
				embargoer.prosperity -= embargoer.embargo * 2;
			}
			arc.prosperity = Math.clamp(arc.prosperity, 1, 300);
			r.push(`${embargoer.name} targets ${arc.name} for <span class="red">economic warfare.</span>`);
		}

		/* FUTURE SOCIETY PROGRESS */

		const societiesAdopted = FutureSocieties.activeCount(arc);
		let efficiency = random(-3, 3);
		switch (arc.government) {
			case "elected officials":
				efficiency = random(-2, 2);
				break;
			case "a committee":
				efficiency = random(-1, 2);
				break;
			case "an oligarchy":
			case "your trustees":
				efficiency = random(-1, 3);
				break;
			case "an individual":
				efficiency = random(-1, 5);
				break;
			case "your agent":
				efficiency = agentBonusValue + random(-1, 1);
				break;
			case "a corporation":
				efficiency = random(1, 2);
				break;
		}

		if (arc.rival === 1) {
			efficiency += random(0, 2);
		}

		if (arc.direction !== 0) {
			FutureSocieties.applyBroadProgress(i, efficiency);
		}
		const passive = new App.Neighbor.PassiveFSInfluence(i);
		if (arcInfo.fsActive('FSSupremacist')) {
			r.push(passive.output("FSSupremacist"));
			if (arc.direction !== 0) {
				if (arc.FSSupremacist >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						r.push(`Racial Supremacy for ${arc.FSSupremacistRace} people has reached stability and acceptance there. The arcology has been renamed`);
						switch (arc.FSSupremacistRace) {
							case "white":
								arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.SupremacistWhite);
								break;
							case "asian":
								arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.SupremacistAsian);
								break;
							case "latina":
								arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.SupremacistLatina);
								break;
							case "middle eastern":
								arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.SupremacistMiddleEastern);
								break;
							case "black":
								arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.SupremacistBlack);
								break;
							case "indo-aryan":
								arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.SupremacistIndoAryan);
								break;
							case "pacific islander":
								arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.SupremacistPacificIslander);
								break;
							case "malay":
								arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.SupremacistMalay);
								break;
							case "amerindian":
								arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.SupremacistAmerindian);
								break;
							case "southern european":
								arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.SupremacistSouthernEuropean);
								break;
							case "semitic":
								arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.SupremacistSemitic);
								break;
							default:
								arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.SupremacistMixedRace);
						}
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSSupremacist < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on ${arc.FSSupremacistRace} Supremacy.`);
					arc.FSSupremacist = null;
				}
			}
			if (arcInfo.fsActive('FSSupremacist')) {
				if (V.corp.Incorporated === 1) {
					if (!V.corp.SpecRaces.includes(arc.FSSupremacistRace)) {
						r.push(`It's a <span class="lightgreen">good market</span> 供你公司那些种族低劣的奴隶使用，提高了销量并推动了社会进步。`);
						arc.FSSupremacist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		}

		if (arcInfo.fsActive('FSSubjugationist')) {
			r.push(passive.output("FSSubjugationist"));
			if (arc.direction !== 0) {
				if (arc.FSSubjugationist >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						r.push(`Racial Subjugationism of ${arc.FSSubjugationistRace} people has reached stability and acceptance there. The arcology has been renamed`);
						switch (arc.FSSubjugationistRace) {
							case "white":
								arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.SubjugationistWhite);
								break;
							case "asian":
								arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.SubjugationistAsian);
								break;
							case "latina":
								arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.SubjugationistLatina);
								break;
							case "middle eastern":
								arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.SubjugationistMiddleEastern);
								break;
							case "black":
								arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.SubjugationistBlack);
								break;
							case "indo-aryan":
								arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.SubjugationistIndoAryan);
								break;
							case "pacific islander":
								arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.SubjugationistPacificIslander);
								break;
							case "malay":
								arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.SubjugationistMalay);
								break;
							case "amerindian":
								arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.SubjugationistAmerindian);
								break;
							case "southern european":
								arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.SubjugationistSouthernEuropean);
								break;
							case "semitic":
								arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.SubjugationistSemitic);
								break;
							default:
								arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.SubjugationistMixedRace);
						}
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSSubjugationist < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on ${arc.FSSubjugationistRace} Subjugationism.`);
					arc.FSSubjugationist = null;
				}
			}
			if (arcInfo.fsActive('FSSubjugationist')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecRaces.includes(arc.FSSubjugationistRace)) {
						r.push(`It's a <span class="lightgreen">good market</span> for your corporation's ${arc.FSSubjugationistRace} 奴隶，提高销量并促进社会进步。`);
						arc.FSSubjugationist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		}

		if (arcInfo.fsActive('FSRepopulationFocus')) {
			r.push(passive.output("FSRepopulationFocus"));
			if (arc.direction !== 0) {
				if (arc.FSRepopulationFocus >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						r.push(`Repopulationism has reached stability and acceptance there. The arcology has been renamed`);
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.Repopulationist);
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSRepopulationFocus < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Repopulationism.`);
					arc.FSRepopulationFocus = null;
				}
			}
			if (arcInfo.fsActive('FSRepopulationFocus')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecMilk > 0) {
						r.push(`It's a <span class="lightgreen">good market</span> 为贵公司的乳牛，提高销量并促进社会进步。`);
						arc.FSRepopulationFocus += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					} else if (V.corp.SpecAge === 1) {
						r.push(`It's a <span class="lightgreen">good market</span> 为贵公司捕获的年轻人，提高销量并促进社会进步。`);
						arc.FSRepopulationFocus += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					} else if (V.corp.SpecInjection === 5) {
						r.push(`It's a <span class="lightgreen">good market</span> 为贵公司的乳牛，提高销量并促进社会进步。`);
						arc.FSRepopulationFocus += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		} else if (arcInfo.fsActive('FSRestart')) {
			r.push(passive.output("FSRestart"));
			if (arc.direction !== 0) {
				if (arc.FSRestart >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						arc.FSRestartResearch = 1;
						r.push(`Eugenics has reached stability and acceptance there. The arcology has been renamed`);
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.Eugenics);
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSRestart < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Eugenics.`);
					arc.FSRestart = null;
				}
			}
			if (arcInfo.fsActive('FSRestart')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecBalls === -1) {
						r.push(`It's an <span class="lightgreen">excellent market</span> 用于你公司的去势女奴，可提高销量并助力社会进步。`);
						arc.FSRestart += 2;
						App.Corporate.earnRevenue(corpBonus * 2, 'foreign');
					} else if (V.corp.SpecSexEd === 2) {
						r.push(`It's a <span class="lightgreen">good market</span> 用于你公司训练有素的玩物，可提高销量并助力社会进步。`);
						arc.FSRestart += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					} else if (V.corp.SpecIntelligence === 3) {
						r.push(`It's a <span class="lightgreen">good market</span> 用于你公司更聪慧的捕获奴隶，可提高销量并助力社会进步。`);
						arc.FSRestart += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		}

		if (arcInfo.fsActive('FSGenderRadicalist')) {
			r.push(passive.output("FSGenderRadicalist"));
			if (arc.direction !== 0) {
				if (arc.FSGenderRadicalist >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						arc.FSGenderRadicalistResearch = 1;
						r.push(`Gender Radicalism has reached stability and acceptance there. The arcology has been renamed`);
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.GenderRadicalist);
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSGenderRadicalist < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Gender Radicalism.`);
					arc.FSGenderRadicalist = null;
				}
			}
			if (arcInfo.fsActive('FSGenderRadicalist')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecHormones > 0) {
						r.push(`It's a <span class="lightgreen">good market</span> 用于你公司接受激素治疗的奴隶，可提高销量并助力社会进步。`);
						arc.FSGenderRadicalist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
					if (V.corp.SpecPussy === 1 && V.corp.SpecDick === 1) {
						r.push(`It's a <span class="lightgreen">good market</span> 为您公司美丽的扶她那里，提升销售额并助力社会进步。`);
						arc.FSGenderRadicalist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					} else if (V.corp.SpecBalls === -1) {
						r.push(`It's a <span class="lightgreen">good market</span> 为您公司已切除的肛奴，提升销售额并助力社会进步。`);
						arc.FSGenderRadicalist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
					if ((V.corp.SpecGender === 2) || (V.seeDicks === 100)) {
						r.push(`It's a <span class="lightgreen">good market</span> 为您公司女性化的奴隶，提升销售额并助力社会进步。`);
						arc.FSGenderRadicalist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		} else if (arcInfo.fsActive('FSGenderFundamentalist')) {
			r.push(passive.output("FSGenderFundamentalist"));
			if (arc.direction !== 0) {
				if (arc.FSGenderFundamentalist >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						r.push(`Gender Fundamentalism has reached stability and acceptance there. The arcology has been renamed`);
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.GenderFundamentalist);
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSGenderFundamentalist < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Gender Fundamentalism.`);
					arc.FSGenderFundamentalist = null;
				}
			}
			if (arcInfo.fsActive('FSGenderFundamentalist')) {
				if (V.corp.Incorporated === 1) {
					if ((V.corp.SpecGender === 1) || (V.seeDicks === 0)) {
						r.push(`It's a <span class="lightgreen">good market</span> 为您公司被奴役的女性，提升销售额并助力社会进步。`);
						arc.FSGenderFundamentalist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		}

		if (arcInfo.fsActive('FSPaternalist')) {
			r.push(passive.output("FSPaternalist"));
			if (arc.direction !== 0) {
				if (arc.FSPaternalist >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						r.push(`Paternalism has reached stability and acceptance there. The arcology has been renamed`);
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.Paternalist);
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSPaternalist < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Paternalism.`);
					arc.FSPaternalist = null;
				}
			}
			if (arcInfo.fsActive('FSPaternalist')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecTrust > 3) {
						r.push(`It's a <span class="lightgreen">good market</span> 以纪念贵公司受到妥善对待的伴侣们，提高销量并推动社会进步。`);
						arc.FSPaternalist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
					if (V.corp.SpecCosmetics === 1) {
						r.push(`It's a <span class="lightgreen">good market</span> 以纪念贵公司精心美化的女士们，提高销量并推动社会进步。`);
						arc.FSPaternalist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					} else if (V.corp.SpecEducation > 0) {
						r.push(`It's a <span class="lightgreen">good market</span> 以纪念贵公司受过教育的女士们，提高销量并推动社会进步。`);
						arc.FSPaternalist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		} else if (arcInfo.fsActive('FSDegradationist')) {
			r.push(passive.output("FSDegradationist"));
			if (arc.direction !== 0) {
				if (arc.FSDegradationist >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						r.push(`Degradationism has reached stability and acceptance there. The arcology has been renamed`);
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.Degradationist);
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSDegradationist < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Degradationism.`);
					arc.FSDegradationist = null;
				}
			}
			if (arcInfo.fsActive('FSDegradationist')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecTrust < 3) {
						r.push(`It's a <span class="lightgreen">good market</span> 为你公司那些被彻底吓破胆的奴隶，提升销售额并助力社会进步。`);
						arc.FSDegradationist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
					if (V.corp.SpecIntelligence === 1) {
						r.push(`It's a <span class="lightgreen">good market</span> 为你公司那些愚笨的荡妇，提升销售额并助力社会进步。`);
						arc.FSDegradationist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					} else if (V.corp.SpecAmputee === 1) {
						r.push(`It's a <span class="lightgreen">good market</span> 为你公司那些人类性玩具，提升销售额并助力社会进步。`);
						arc.FSDegradationist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		}

		if (arcInfo.fsActive('FSIntellectualDependency')) {
			r.push(passive.output("FSIntellectualDependency"));
			if (arc.direction !== 0) {
				if (arc.FSIntellectualDependency >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						r.push(`Intellectual Dependency has reached stability and acceptance there. The arcology has been renamed`);
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.IntellectualDependency);
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSIntellectualDependency < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Intellectual Dependency.`);
					arc.FSIntellectualDependency = null;
				}
			}
			if (arcInfo.fsActive('FSIntellectualDependency')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecIntelligence === 1) {
						r.push(`It's an <span class="lightgreen">excellent market</span> 为你公司那些愚笨的荡妇，提升销售额并助力社会进步。`);
						arc.FSIntellectualDependency += 2;
						App.Corporate.earnRevenue(corpBonus * 2, 'foreign');
					} else if (V.corp.SpecEducation === 0) {
						r.push(`It's a <span class="lightgreen">good market</span> 为你公司那些未受教育的奴隶，提升销售额并助力社会进步。`);
						arc.FSIntellectualDependency += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		} else if (arcInfo.fsActive('FSSlaveProfessionalism')) {
			r.push(passive.output("FSSlaveProfessionalism"));
			if (arc.direction !== 0) {
				if (arc.FSSlaveProfessionalism >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						arc.FSSlaveProfessionalismResearch = 1;
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.SlaveProfessionalism);
						r.push(`Slave Professionalism has reached stability and acceptance there. The arcology has been renamed <span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSSlaveProfessionalism < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Slave Professionalism.`);
					arc.FSSlaveProfessionalism = null;
				}
			}
			if (arcInfo.fsActive('FSSlaveProfessionalism')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecIntelligence === 3) {
						r.push(`It's an <span class="lightgreen">excellent market</span> 用于你公司更聪慧的捕获奴隶，可提高销量并助力社会进步。`);
						arc.FSSlaveProfessionalism += 2;
						App.Corporate.earnRevenue(corpBonus * 2, 'foreign');
					}
					if (V.corp.SpecEducation > 1) {
						r.push(`It's a <span class="lightgreen">good market</span> 为你的公司受过良好教育的女士们而设，提高销售额并助力社会进步。`);
						arc.FSSlaveProfessionalism += 2;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					} else if (V.corp.SpecEducation > 0) {
						r.push(`It's a <span class="lightgreen">good market</span> 以纪念贵公司受过教育的女士们，提高销量并推动社会进步。`);
						arc.FSSlaveProfessionalism += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
					if (V.corp.SpecSexEd === 2) {
						r.push(`It's a <span class="lightgreen">good market</span> 用于你公司训练有素的玩物，可提高销量并助力社会进步。`);
						arc.FSSlaveProfessionalism += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					} else if (V.corp.SpecAccent === 2) {
						r.push(`It's a <span class="lightgreen">good market</span> 为你的公司语言完美的奴隶们而设，提高销售额并助力社会进步。`);
						arc.FSSlaveProfessionalism += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		}

		if (arcInfo.fsActive('FSBodyPurist')) {
			r.push(passive.output("FSBodyPurist"));
			if (arc.direction !== 0) {
				if (arc.FSBodyPurist >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.BodyPurist);
						r.push(`Body Purism has reached stability and acceptance there. The arcology has been renamed <span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSBodyPurist < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Body Purism.`);
					arc.FSBodyPurist = null;
				}
			}
			if (arcInfo.fsActive('FSBodyPurist')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecImplants === 0) {
						if (V.corp.SpecAmputee !== 1) {
							r.push(`It's a <span class="lightgreen">good market</span> 为你的公司无植入体的奴隶们而设，提高销售额并助力社会进步。`);
							arc.FSBodyPurist += 1;
							App.Corporate.earnRevenue(corpBonus, 'foreign');
						}
					}
				}
			}
		} else if (arcInfo.fsActive('FSTransformationFetishist')) {
			r.push(passive.output("FSTransformationFetishist"));
			if (arc.direction !== 0) {
				if (arc.FSTransformationFetishist >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						arc.FSTransformationFetishistResearch = 1;
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.TransformationFetishist);
						r.push(`Transformation Fetishism has reached stability and acceptance there. The arcology has been renamed <span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSTransformationFetishist < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Transformation Fetishism.`);
					arc.FSTransformationFetishist = null;
				}
			}
			if (arcInfo.fsActive('FSTransformationFetishist')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecImplants === 1) {
						r.push(`It's a <span class="lightgreen">good market</span> 为你公司经植入改造的奴隶，提高销量并助力社会进步。`);
						arc.FSTransformationFetishist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					} else if (V.corp.SpecImplants === 2) {
						r.push(`It's an <span class="lightgreen">excellent market</span> 为你公司植入得荒谬的奴隶，提高销量并助力社会进步。`);
						arc.FSTransformationFetishist += 2;
						App.Corporate.earnRevenue(corpBonus * 2, 'foreign');
					}
				}
			}
		}

		if (arcInfo.fsActive('FSYouthPreferentialist')) {
			r.push(passive.output("FSYouthPreferentialist"));
			if (arc.direction !== 0) {
				if (arc.FSYouthPreferentialist >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						r.push(`Youth Preferentialism has reached stability and acceptance there. The arcology has been renamed`);
						if (V.pedoMode === 1 || V.minimumSlaveAge < 6) {
							arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.YouthPreferentialistLow);
						} else if (V.minimumSlaveAge < 14) {
							arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.YouthPreferentialist.concat(App.Data.ArcologyNames.YouthPreferentialistLow));
						} else {
							arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.YouthPreferentialist);
						}
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
						arc.FSYouthPreferentialistResearch = 1;
					}
				} else if (arc.FSYouthPreferentialist < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Youth Preferentialism.`);
					arc.FSYouthPreferentialist = null;
				}
			}
			if (arcInfo.fsActive('FSYouthPreferentialist')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecAge === 1) {
						r.push(`It's a <span class="lightgreen">good market</span> 为你公司的年轻奴隶，提高销量并助力社会进步。`);
						arc.FSYouthPreferentialist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		} else if (arcInfo.fsActive('FSMaturityPreferentialist')) {
			r.push(passive.output("FSMaturityPreferentialist"));
			if (arc.direction !== 0) {
				if (arc.FSMaturityPreferentialist >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						r.push(`Maturity Preferentialism has reached stability and acceptance there. The arcology has been renamed`);
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.MaturityPreferentialist);
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSMaturityPreferentialist < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Maturity Preferentialism.`);
					arc.FSMaturityPreferentialist = null;
				}
			}
			if (arcInfo.fsActive('FSMaturityPreferentialist')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecAge === 3) {
						r.push(`It's a <span class="lightgreen">good market</span> 用于你公司被奴役的熟女，提升销量并促进社会进步。`);
						arc.FSMaturityPreferentialist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		}

		if (arcInfo.fsActive('FSPetiteAdmiration')) {
			r.push(passive.output("FSPetiteAdmiration"));
			if (arc.direction !== 0) {
				if (arc.FSPetiteAdmiration >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						r.push(`Petite Admiration has reached stability and acceptance there. The arcology has been renamed`);
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.PetiteAdmiration);
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSPetiteAdmiration < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Petite Admiration.`);
					arc.FSPetiteAdmiration = null;
				}
			}
			if (arcInfo.fsActive('FSPetiteAdmiration')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecHeight === 1) {
						r.push(`It's an <span class="lightgreen">excellent market</span> 用于你公司身材极小的奴隶，提升销量并促进社会进步。`);
						arc.FSPetiteAdmiration += 2;
						App.Corporate.earnRevenue(corpBonus * 2, 'foreign');
					} else if (V.corp.SpecHeight === 2) {
						r.push(`It's a <span class="lightgreen">good market</span> 用于你公司较矮小的俘虏，提升销量并促进社会进步。`);
						arc.FSPetiteAdmiration += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		} else if (arcInfo.fsActive('FSStatuesqueGlorification')) {
			r.push(passive.output("FSStatuesqueGlorification"));
			if (arc.direction !== 0) {
				if (arc.FSStatuesqueGlorification >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						r.push(`Statuesque Glorification has reached stability and acceptance there. The arcology has been renamed`);
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.StatuesqueGlorification);
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSStatuesqueGlorification < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Statuesque Glorification.`);
					arc.FSStatuesqueGlorification = null;
				}
			}
			if (arcInfo.fsActive('FSStatuesqueGlorification')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecHeight === 5) {
						r.push(`It's an <span class="lightgreen">excellent market</span> 贵公司的巨型奴隶之名，从而提升销量并助力社会进步。`);
						arc.FSStatuesqueGlorification += 2;
						App.Corporate.earnRevenue(corpBonus * 2, 'foreign');
					} else if (V.corp.SpecHeight === 4) {
						r.push(`It's a <span class="lightgreen">good market</span> 贵公司俘获的较高大个体之名，从而提升销量并助力社会进步。`);
						arc.FSStatuesqueGlorification += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		}

		if (arcInfo.fsActive('FSSlimnessEnthusiast')) {
			r.push(passive.output("FSSlimnessEnthusiast"));
			if (arc.direction !== 0) {
				if (arc.FSSlimnessEnthusiast >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						r.push(`Slimness Enthusiasm has reached stability and acceptance there. The arcology has been renamed`);
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.SlimnessEnthusiast);
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
						arc.FSSlimnessEnthusiastResearch = 1;
					}
				} else if (arc.FSSlimnessEnthusiast < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Slimness Enthusiasm.`);
					arc.FSSlimnessEnthusiast = null;
				}
			}
			if (arcInfo.fsActive('FSSlimnessEnthusiast')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecInjection < 2) {
						if (V.corp.SpecWeight < 3) {
							r.push(`It's a <span class="lightgreen">good market</span> 贵公司的纤细奴隶之名，从而提升销量并助力社会进步。`);
							arc.FSSlimnessEnthusiast += 1;
							App.Corporate.earnRevenue(corpBonus, 'foreign');
						}
					}
				}
			}
		} else if (arcInfo.fsActive('FSAssetExpansionist')) {
			r.push(passive.output("FSAssetExpansionist"));
			if (arc.direction !== 0) {
				if (arc.FSAssetExpansionist >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						arc.FSAssetExpansionistResearch = 1;
						r.push(`Asset Expansionism has reached stability and acceptance there. The arcology has been renamed`);
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.AssetExpansionist);
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSAssetExpansionist < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Asset Expansionism.`);
					arc.FSAssetExpansionist = null;
				}
			}
			if (arcInfo.fsActive('FSAssetExpansionist')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SPecInjection === 4) {
						r.push(`It's an <span class="lightgreen">excellent market</span> 以你公司世界级的丰胸美臀为名，提升销量并助力社会进步。`);
						arc.FSAssetExpansionist += 2;
						App.Corporate.earnRevenue(corpBonus * 2, 'foreign');
					} else if (V.corp.SpecInjection === 5) {
						r.push(`It's a <span class="lightgreen">good market</span> 以你公司那些巨乳母牛为名，提升销量并助力社会进步。`);
						arc.FSAssetExpansionist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					} else if (V.corp.SPecInjection === 3) {
						r.push(`It's a <span class="lightgreen">good market</span> 以你公司身材火辣的奴隶们为名，提升销量并助力社会进步。`);
						arc.FSAssetExpansionist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		}

		if (arcInfo.fsActive('FSPastoralist')) {
			r.push(passive.output("FSPastoralist"));
			if (arc.direction !== 0) {
				if (arc.FSPastoralist >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						r.push(`Pastoralism has reached stability and acceptance there. The arcology has been renamed`);
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.Pastoralist);
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSPastoralist < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Pastoralism.`);
					arc.FSPastoralist = null;
				}
			}
			if (arcInfo.fsActive('FSPastoralist')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecInjection === 5) {
						r.push(`It's an <span class="lightgreen">excellent market</span> 为你公司的世界级产奶者，提升销量并助力社会进步。`);
						arc.FSPastoralist += 2;
						App.Corporate.earnRevenue(corpBonus * 2, 'foreign');
					} else if (V.corp.SpecMilk > 0) {
						r.push(`It's an <span class="lightgreen">excellent market</span> 为你公司的世界级产奶者，提升销量并助力社会进步。`);
						arc.FSPastoralist += 2;
						App.Corporate.earnRevenue(corpBonus * 2, 'foreign');
					}
				}
			}
		} else if (arcInfo.fsActive('FSCummunism')) {
			r.push(passive.output("FSCummunism"));
			if (arc.direction !== 0) {
				if (arc.FSCummunism >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						r.push(`Cummunism has reached stability and acceptance there. The arcology has been renamed`);
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.Cummunism);
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSCummunism < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Cummunism.`);
					arc.FSCummunism = null;
				}
			}
			if (arcInfo.fsActive('FSCummunism')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecInjection === 5) {
						r.push(`It's an <span class="lightgreen">excellent market</span> 为你公司的世界级产精者，提升销量并助力社会进步。`);
						arc.FSCummunism += 2;
						App.Corporate.earnRevenue(corpBonus * 2, 'foreign');
					} else if (V.corp.SpecHormones === 2) {
						r.push(`It's a <span class="lightgreen">good market</span> 为你公司被男性化的奴隶，提升销量并助力社会进步。`);
						arc.FSCummunism += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					} else if (V.corp.SpecDick === 1 && V.corp.SpecBalls === 1) {
						r.push(`It's a <span class="lightgreen">good market</span> 为你公司奴隶的标准阳具和睾丸，提升销量并助力社会进步。`);
						arc.FSCummunism += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		}

		if (arcInfo.fsActive('FSPhysicalIdealist')) {
			r.push(passive.output("FSPhysicalIdealist"));
			if (arc.direction !== 0) {
				if (arc.FSPhysicalIdealist >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						r.push(`Physical Idealism has reached stability and acceptance there. The arcology has been renamed`);
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.PhysicalIdealist);
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSPhysicalIdealist < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Physical Idealism.`);
					arc.FSPhysicalIdealist = null;
				}
			}
			if (arcInfo.fsActive('FSPhysicalIdealist')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecMuscle === 5) {
						r.push(`It's an <span class="lightgreen">excellent market</span> 为你公司里肌肉紧实的姑娘们带来好处，提高销量并助力社会进步。`);
						arc.FSPhysicalIdealist += 2;
						App.Corporate.earnRevenue(corpBonus * 2, 'foreign');
					} else if (V.corp.SpecMuscle === 4) {
						r.push(`It's a <span class="lightgreen">good market</span> 为你公司里线条紧致的女士们带来好处，提高销量并助力社会进步。`);
						arc.FSPhysicalIdealist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					} else if (V.corp.SpecHeight > 3) {
						r.push(`It's a <span class="lightgreen">good market</span> 为你公司里高挑的女士们带来好处，提高销量并助力社会进步。`);
						arc.FSPhysicalIdealist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		} else if (arcInfo.fsActive('FSHedonisticDecadence')) {
			r.push(passive.output("FSHedonisticDecadence"));
			if (arc.direction !== 0) {
				if (arc.FSHedonisticDecadence >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						arc.FSHedonisticDecadenceResearch = 1;
						r.push(`Decadent Hedonism has reached stability and acceptance there. The arcology has been renamed`);
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.HedonisticDecadence);
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSHedonisticDecadence < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Decadent Hedonism.`);
					arc.FSHedonisticDecadence = null;
				}
			}
			if (arcInfo.fsActive('FSHedonisticDecadence')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecTrust > 3) {
						r.push(`It's an <span class="lightgreen">excellent market</span> 为了您公司那些被妥善照料、幸福的奴隶，提升销售额并推动社会进步。`);
						arc.FSHedonisticDecadence += 2;
						App.Corporate.earnRevenue(corpBonus * 2, 'foreign');
					} else if (V.corp.SpecSexEd === 2) {
						r.push(`It's a <span class="lightgreen">good market</span> 为了您公司技术娴熟的奴隶，提升销售额并推动社会进步。`);
						arc.FSHedonisticDecadence += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		}

		if (arcInfo.fsActive('FSIncestFetishist')) {
			r.push(passive.output("FSIncestFetishist"));
			if (arc.direction !== 0) {
				if (arc.FSIncestFetishist >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						r.push(`Incest Fetishism has reached stability and acceptance there. The arcology has been renamed`);
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.IncestFetishist);
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSIncestFetishist < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Incest Fetishism.`);
					arc.FSIncestFetishist = null;
				}
			}
			if (arcInfo.fsActive('FSIncestFetishist')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecAge === 3) {
						r.push(`It's a <span class="lightgreen">good market</span> 为了您公司那些富有母性的奴隶，尤其是那些看起来像人们母亲的奴隶，提升销售额并推动社会进步。`);
						arc.FSIncestFetishist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		}

		if (arcInfo.fsActive('FSChattelReligionist')) {
			r.push(passive.output("FSChattelReligionist"));
			if (arc.direction !== 0) {
				if (arc.FSChattelReligionist >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						r.push(`Chattel Religionism has reached stability and acceptance there. The arcology has been renamed`);
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.ChattelReligionist);
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSChattelReligionist < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Chattel Religionism.`);
					arc.FSChattelReligionist = null;
				}
			}
			if (arcInfo.fsActive('FSChattelReligionist')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecSexEd === 2) {
						r.push(`It's an <span class="lightgreen">excellent market</span> 用于你公司的神圣性奴，提升销售额并助力社会进步。`);
						arc.FSChattelReligionist += 2;
						App.Corporate.earnRevenue(corpBonus * 2, 'foreign');
					} else if (V.corp.SpecSexEd === 1) {
						r.push(`It's a <span class="lightgreen">good market</span> 用于你公司有志的性学徒，提升销售额并助力社会进步。`);
						arc.FSChattelReligionist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		}

		if (arcInfo.fsActive('FSRomanRevivalist')) {
			r.push(passive.output("FSRomanRevivalist"));
			if (arc.direction !== 0) {
				if (arc.FSRomanRevivalist >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						r.push(`Roman Revivalism has reached stability and acceptance there. The arcology has been renamed`);
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.RomanRevivalist);
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSRomanRevivalist < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Roman Revivalism.`);
					arc.FSRomanRevivalist = null;
				}
			}
			if (arcInfo.fsActive('FSRomanRevivalist')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecEducation > 0) {
						r.push(`It's a <span class="lightgreen">good market</span> 用于你公司受过良好教育的奴隶，提升销售额并助力社会进步。`);
						arc.FSRomanRevivalist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		} else if (arcInfo.fsActive('FSNeoImperialist')) {
			r.push(passive.output("FSNeoImperialist"));
			if (arc.direction !== 0) {
				if (arc.FSNeoImperialist >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						r.push(`Neo-Imperialism has reached stability and acceptance there. The arcology has been renamed`);
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.NeoImperialist);
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSNeoImperialist < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Neo-Imperialism.`);
					arc.FSNeoImperialist = null;
				}
			}
			if (arcInfo.fsActive('FSNeoImperialist')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecEducation > 0) {
						r.push(`It's a <span class="lightgreen">good market</span> 为你公司受过良好教育的奴隶，提升销售额并帮助倡导等级制的帝国社会。`);
						arc.FSNeoImperialist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		} else if (arcInfo.fsActive('FSAztecRevivalist')) {
			r.push(passive.output("FSAztecRevivalist"));
			if (arc.direction !== 0) {
				if (arc.FSAztecRevivalist >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						r.push(`Aztec Revivalism has reached stability and acceptance there. The arcology has been renamed`);
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.AztecRevivalist);
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSAztecRevivalist < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Aztec Revivalism.`);
					arc.FSAztecRevivalist = null;
				}
			}
			if (arcInfo.fsActive('FSAztecRevivalist')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecAccent === 1) {
						r.push(`It's a <span class="lightgreen">good market</span> 为你公司迷人的奴隶口音大杂烩，提升销售额并促进社会进步。`);
						arc.FSAztecRevivalist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		} else if (arcInfo.fsActive('FSEgyptianRevivalist')) {
			r.push(passive.output("FSEgyptianRevivalist"));
			if (arc.direction !== 0) {
				if (arc.FSEgyptianRevivalist >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						r.push(`Egyptian Revivalism has reached stability and acceptance there. The arcology has been renamed`);
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.EgyptianRevivalist);
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSEgyptianRevivalist < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Egyptian Revivalism.`);
					arc.FSEgyptianRevivalist = null;
				}
			}
			if (arcInfo.fsActive('FSEgyptianRevivalist')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecAccent === 1) {
						r.push(`It's a <span class="lightgreen">good market</span> 为你公司迷人的奴隶口音大杂烩，提升销售额并促进社会进步。`);
						arc.FSEgyptianRevivalist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		} else if (arcInfo.fsActive('FSEdoRevivalist')) {
			r.push(passive.output("FSEdoRevivalist"));
			if (arc.direction !== 0) {
				if (arc.FSEdoRevivalist >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						r.push(`Edo Revivalism has reached stability and acceptance there. The arcology has been renamed`);
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.EdoRevivalist);
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSEdoRevivalist < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Edo Revivalism.`);
					arc.FSEdoRevivalist = null;
				}
			}
			if (arcInfo.fsActive('FSEdoRevivalist')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecAccent === 2) {
						r.push(`It's a <span class="lightgreen">good market</span> 为你的公司语言完美的奴隶们而设，提高销售额并助力社会进步。`);
						arc.FSEdoRevivalist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		} else if (arcInfo.fsActive('FSArabianRevivalist')) {
			r.push(passive.output("FSArabianRevivalist"));
			if (arc.direction !== 0) {
				if (arc.FSArabianRevivalist >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						r.push(`Arabian Revivalism has reached stability and acceptance there. The arcology has been renamed`);
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.ArabianRevivalist);
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSArabianRevivalist < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Arabian Revivalism.`);
					arc.FSArabianRevivalist = null;
				}
			}
			if (arcInfo.fsActive('FSArabianRevivalist')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecDevotion === 5) {
						r.push(`It's an <span class="lightgreen">excellent market</span> 为您公司那些已准备好进入后宫的虔诚信徒，提高销量并促进社会进步。`);
						arc.FSArabianRevivalist += 2;
						App.Corporate.earnRevenue(corpBonus * 2, 'foreign');
					} else if (V.corp.SpecDevotion === 4) {
						r.push(`It's a <span class="lightgreen">good market</span> 为您公司那些已被彻底驯服的女孩，提高销量并促进社会进步。`);
						arc.FSArabianRevivalist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		} else if (arcInfo.fsActive('FSChineseRevivalist')) {
			r.push(passive.output("FSChineseRevivalist"));
			if (arc.direction !== 0) {
				if (arc.FSChineseRevivalist >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						r.push(`Chinese Revivalism has reached stability and acceptance there. The arcology has been renamed`);
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.ChineseRevivalist);
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSChineseRevivalist < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Chinese Revivalism.`);
					arc.FSChineseRevivalist = null;
				}
			}
			if (arcInfo.fsActive('FSChineseRevivalist')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecIntelligence === 3) {
						r.push(`It's a <span class="lightgreen">good market</span> 为您公司那些聪慧的首席女孩人选，提高销量并促进社会进步。`);
						arc.FSChineseRevivalist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		} else if (arcInfo.fsActive('FSAntebellumRevivalist')) {
			r.push(passive.output("FSAntebellumRevivalist"));
			if (arc.direction !== 0) {
				if (arc.FSAntebellumRevivalist >= V.FSLockinLevel) {
					if ((arc.name.indexOf("Arcology") !== -1) && (random(0, 2) === 0)) {
						r.push(`Antebellum Revivalism has reached stability and acceptance there. The arcology has been renamed`);
						arc.name = App.Neighbor.getUnusedName(App.Data.ArcologyNames.AntebellumRevivalist);
						r.push(`<span class="bold">${arc.name}</span> to mark the occasion.`);
					}
				} else if (arc.FSAntebellumRevivalist < 0) {
					r.push(`${arc.name} <span class="cyan">has given up</span> on Antebellum Revivalism.`);
					arc.FSAntebellumRevivalist = null;
				}
			}
			if (arcInfo.fsActive('FSAntebellumRevivalist')) {
				if (V.corp.Incorporated === 1) {
					if (V.corp.SpecEducation > 0) {
						r.push(`It's a <span class="lightgreen">good market</span> 以用于你公司那些受过良好教育的奴隶。`);
						arc.FSAntebellumRevivalist += 1;
						App.Corporate.earnRevenue(corpBonus, 'foreign');
					}
				}
			}
		}
		FutureSocieties.overflowToInfluence(i);

		/* FUTURE SOCIETY ADOPTION */

		if (arc.direction !== 0) {
			if (societiesAdopted < V.FSCreditCount) {
				if ((arc.rival === 1) || (societiesAdopted < (arc.prosperity / 25) + (V.week / 25) - 3)) {
					r.push(neighborsFSadoption(i));
				}
			}
		}

		/* INFLUENCE RECEPTION */

		for (const arc2 of V.arcologies) {
			if (arc2.direction !== arc.direction) {
				if (arc2.influenceTarget === arc.direction) {
					arc2.influenceBonus = Math.clamp(arc2.influenceBonus, 0, V.FSLockinLevel);
					let appliedInfluenceBonus = Math.trunc(arc2.influenceBonus * 0.1);
					arc2.influenceBonus -= appliedInfluenceBonus * 2;
					if (V.policies.culturalOpenness === 1) {
						if ((arc.direction === 0) || (arc2.direction === 0)) {
							appliedInfluenceBonus *= 2;
						}
					} else if (V.policies.culturalOpenness === -1) {
						if ((arc.direction === 0) || (arc2.direction === 0)) {
							appliedInfluenceBonus /= 2;
						}
					}
					if (arc.ownership >= 100) {
						appliedInfluenceBonus /= 2;
					}

					let alignment = 0;
					let helping = [];
					let attacking = [];
					const dipFSes = FutureSocieties.diplomaticFSes(arc, arc2);
					for (const sharedFS of dipFSes.shared) {
						// Multiculturalism is not affected by influence.
						if (sharedFS !== "FSNull" && arc2[sharedFS] > 60) {
							arc[sharedFS] += Math.trunc((arc2[sharedFS] - 60) / 4) + appliedInfluenceBonus;
							if (arc[sharedFS] > V.FSLockinLevel) {
								alignment += 1;
							}
							if (sharedFS === "FSSubjugationist") {
								helping.push("racially aligned Subjugationism");
							} else if (sharedFS === "FSSupremacist") {
								helping.push("racially aligned Supremacism");
							} else {
								helping.push(FutureSocieties.displayName(sharedFS));
							}
						}
					}
					for (const [arcFS, arc2FS] of dipFSes.conflicting) {
						// Multiculturalism is not affected by influence.
						if (arcFS !== "FSNull" && arc2[arc2FS] > 60) {
							arc[arcFS] -= Math.trunc((arc2[arc2FS] - 60) / 4) + appliedInfluenceBonus;
							if (arcFS === "FSSubjugationist" && arc2FS === "FSSupremacist") {
								attacking.push("opposing Subjugationism");
							} else if (arcFS === "FSSupremacist" && arc2FS === "FSSubjugationist") {
								attacking.push("opposing Supremacism");
							} else if (arcFS === "FSSubjugationist" && arc2FS === "FSSubjugationist") {
								attacking.push("incompatible Subjugationism");
							} else if (arcFS === "FSSupremacist" && arc2FS === "FSSupremacist") {
								attacking.push("incompatible Supremacism");
							} else if (arcFS.includes("Revivalism")) {
								attacking.push("incompatible Revivalism");
							} else if (arcFS.includes("Imperialism")) {
								attacking.push("incompatible Imperialism");
							} else {
								attacking.push(FutureSocieties.displayName(arcFS));
							}
						}
					}

					if (helping.length === 0 && attacking.length === 0) {
						r.push(`<span class="bold">${arc2.name}</span> 试图对其施加影响，但没有显著效果。`);
					} else if (helping.length === 0) {
						r.push(`<span class="bold">${arc2.name}</span>'s mature culture influences ${arc.name}, attacking its ${toSentence(attacking)}.`);
					} else if (attacking.length === 0) {
						r.push(`<span class="bold">${arc2.name}</span>'s mature culture influences ${arc.name}, helping to advance its ${toSentence(helping)}.`);
					} else {
						r.push(`<span class="bold">${arc2.name}</span>'s mature culture influences ${arc.name}, helping to advance its ${toSentence(helping)}, while attacking its ${toSentence(attacking)}.`);
					}

					if (appliedInfluenceBonus > 0) {
						if (appliedInfluenceBonus < 5) {
							r.push(`${arc2.name} 在社会层面较为先进，因此获得额外影响力。`);
						} else {
							r.push(`${arc2.name} 在社会层面上极为狂热，这使其拥有巨大的影响力。`);
						}
					}
					if (arc.ownership >= 100) {
						if (appliedInfluenceBonus > 0) {
							r.push(`然而,`);
						}
						r.push(`${arc.name} 处于完全统一的控制之下，使其难以改变。`);
					}

					if (arc2.direction !== 0) {
						if (helping.length === 0 && attacking.length === 0) {
							r.push(`<span class="bold">${arc2.name}</span> 对其定向影响力所产生的效果并不满意，遂撤回该影响力，打算将其转向别处。`);
							arc2.influenceTarget = -1;
						} else if (alignment >= 4) {
							r.push(`<span class="bold">${arc2.name}</span> 对其影响力已使 ${arc.name} 其趋于一致感到满意，并撤回其直接影响，打算将其转向别处。`);
							arc2.influenceTarget = -1;
						}
					}
				}
			}
		}

		if (arc.direction !== 0) {
			if (arc.influenceTarget === -1) {
				App.Neighbor.selectInfluenceTarget(i);
			}
			arc.prosperity = Math.clamp(arc.prosperity, 1, 300);
			arc.ownership = Math.clamp(arc.ownership, 0, 100);
			arc.PCminority = Math.clamp(arc.PCminority, 0, 100);
			arc.minority = Math.clamp(arc.minority, 0, 100);
			owned = arc.ownership + arc.PCminority + arc.minority;
			if (arc.government !== "your agent" && arc.government !== "your trustees" && arc.rival !== 1) {
				if (owned < 10) {
					arc.ownership += 10;
					/* Someone needs to own something */
				} else if (owned > 100) {
					arc.minority = Math.clamp(100 - arc.ownership - arc.PCminority, 0, 100);
					if (arc.ownership + arc.PCminority > 100) {
						arc.ownership = 100 - arc.PCminority;
					}
				}
			}
		}
		App.Events.addParagraph(el, r);
	}

	// PEACEKEEPERS
	if (V.plot && V.peacekeepers.state >= 2) {
		let prisoners;
		let r = [];
		if (V.peacekeepers.strength >= 50) {
			prisoners = Math.trunc(V.peacekeepers.attitude / 10) + random(0, 10);
			r.push(`将军 ${V.peacekeepers.generalName}'s little empire near the arcology`);
			if (V.peacekeepers.attitude >= 100) {
				r.push(`offers ${prisoners} menial slaves as tribute; 将该地区作为公开的附庸国 <span class="green">improves your reputation.</span>`);
				V.peacekeepers.attitude = 100;
				repX(100, "peacekeepers");
			} else {
				r.push(`delivers ${prisoners} 作为对你过去支持的回报，将卑贱的奴隶献给你。`);
			}
			V.menials += prisoners;
		} else if (V.peacekeepers.strength < 0) {
			r.push(`<span class="yellow">The peacekeeping force led by General ${V.peacekeepers.generalName} 在自由城市附近动荡地区的驻军已被撤走。</span>`);
			if (V.peacekeepers.undermining) {
				r.push(`Your misinformation campaign against it in the old world media was successful. Before long, everyone in the Free City is confident that you're somehow responsible, <span class="green">greatly improving your reputation.</span>`);
				repX(2000, "peacekeepers");
			} else {
				r.push(`代价最终太高了。旧世界国家能够挥霍数十亿用于军事冒险的时代已经一去不复返，而且不会再回来。`);
			}
			V.peacekeepers.state = 0;
		} else {
			r.push(`有一支由将军率领的维和部队 ${V.peacekeepers.generalName} 在自由市附近的动荡地区。`);
			if (V.peacekeepers.undermining) {
				r.push(`You're paying for a media misinformation campaign in the old world country that sent him. It`);
				V.peacekeepers.strength -= V.peacekeepers.undermining / 10000;
				if (V.peacekeepers.strength < 10) {
					r.push(`has had a significant impact; 该国两大主要政党之一现在主张撤走维和部队。`);
				} else {
					r.push(`尚未产生显著影响; 只有少数边缘人物在反对这项任务。`);
				}
			}
			r.push(`不幸的是，如此多的旧世界军事力量出现在自由市附近，导致了 <span class="red">public concern.</span>`);
			repX(-100, "peacekeepers");
		}
		App.Events.addParagraph(el, r);
	}
	return el;

	/**
	 *
	 * @param {number} i
	 */
	function neighborsFSadoption(i) {
		const arc = V.arcologies[i];
		const el = document.createElement("p");
		let r = [];
		const {heU, girlU} = getNonlocalPronouns(0).appendSuffix('U');

		r.push(`<span class="bold">${arc.name},</span> your`);
		if (arc.direction === 0) {
			r.push(`arcology,`);
		} else {
			r.push(`neighbor to the ${arc.direction},`);
		}
		r.push(`is prosperous enough that`);
		switch (arc.government) {
			case "elected officials":
				r.push(`its elected officials consider`);
				break;
			case "a committee":
				r.push(`the committee that controls it considers`);
				break;
			case "an oligarchy":
			case "your trustees":
				r.push(`its leading citizens consider`);
				break;
			case "an individual":
				r.push(`its owner and its citizens consider`);
				break;
			case "your agent":
				r.push(`<span class="deeppink">your agent</span> and its citizens consider`);
				break;
			case "a corporation":
				r.push(`its board of directors considers`);
				break;
			default:
				r.push(`its citizens consider`);
		}
		r.push(`societal development.`);

		const validFSes = FutureSocieties.validAdoptions(i);

		fsAdoption();

		App.Events.addNode(el, r);
		return el;

		function fsAdoption() {
			/** Adopt an FS without checking validity, forcibly abandoning any opposing FSes
			 * For use only on the first rival FS; subsequent FSes should check validity normally
			 * @param {FC.FutureSociety} adoptFS */
			function adoptRivalFS(adoptFS) {
				// clear any opposing FSes
				const group = App.Data.FutureSociety.mutexGroups.find(g => g.includes(adoptFS));
				if (group && group.length > 1) {
					for (const opposing of group) {
						arc[opposing] = null;
					}
				}
				// and initialize the target FS at 5
				arc[adoptFS] = 5;
			}

			if (arc.rival === 1) {
				if (arc.government === "an individual") {
					if (!V.rival.FS.adopted) {
						V.rival.FS.adopted = 1;
						const desc = "Its owner is";
						switch (V.rival.FS.name) {
							case "Racial Subjugationism":
								r.push(`${desc} 执迷于相信……的优越性 ${V.arcologies[0].FSSubjugationistRace} race, leading the arcology to <span class="yellow">adopt ${V.arcologies[0].FSSubjugationistRace} Supremacy.</span>`);
								adoptRivalFS("FSSupremacist");
								arc.FSSupremacistRace = V.arcologies[0].FSSubjugationistRace;
								return;
							case "Racial Supremacism":
								r.push(`${desc} preoccupied by a racial animus towards ${V.arcologies[0].FSSupremacistRace} people, leaving the arcology to <span class="yellow">adopt ${V.arcologies[0].FSSupremacistRace} Subjugation.</span>`);
								adoptRivalFS("FSSubjugationist");
								arc.FSSubjugationistRace = V.arcologies[0].FSSupremacistRace;
								return;
							case "Repopulation Focus":
								r.push(`${desc} 执迷于以本社会精英阶层为基础构建新社会，致使这座生态建筑走向 <span class="yellow">adopt Eugenics.</span>`);
								adoptRivalFS("FSRestart");
								return;
							case "Eugenics":
								r.push(`${desc} 执迷于通过繁育来缔造新社会，致使这座生态建筑走向 <span class="yellow">adopt Repopulationism.</span>`);
								adoptRivalFS("FSRepopulationFocus");
								return;
							case "Gender Radicalism":
								r.push(`${desc} 热衷于让奴隶怀孕，导致弧光城 <span class="yellow">adopt Gender Fundamentalism.</span>`);
								adoptRivalFS("FSGenderFundamentalist");
								return;
							case "Gender Fundamentalism":
								r.push(`${desc} 热衷于肛交奴隶，导致弧光城 <span class="yellow">adopt Gender Radicalism.</span>`);
								adoptRivalFS("FSGenderRadicalist");
								return;
							case "Paternalism":
								r.push(`${desc} 偏爱尖叫与挣扎，导致弧光城 <span class="yellow">adopt Degradationism.</span>`);
								adoptRivalFS("FSDegradationist");
								return;
							case "Degradationism":
								r.push(`${desc} 致力于提升奴隶，导致弧光城 <span class="yellow">adopt Paternalism.</span>`);
								adoptRivalFS("FSPaternalist");
								return;
							case "Intellectual Dependency":
								r.push(`${desc} 痴迷于打造完美奴隶，导致弧光城 <span class="yellow">adopt Slave Professionalism.</span>`);
								adoptRivalFS("FSSlaveProfessionalism");
								return;
							case "Slave Professionalism":
								r.push(`${desc} 担心有朝一日会被自己的奴隶算计，导致弧城走向 <span class="yellow">adopt Intellectual Dependency.</span>`);
								adoptRivalFS("FSIntellectualDependency");
								return;
							case "Body Purism":
								r.push(`${desc} 痴迷于极端手术，导致弧城走向 <span class="yellow">adopt Transformation Fetishism.</span>`);
								adoptRivalFS("FSTransformationFetishist");
								return;
							case "Transformation Fetishism":
								r.push(`${desc} 担忧奴隶健康状况的变化趋势，导致弧城走向 <span class="yellow">adopt Body Purism.</span>`);
								adoptRivalFS("FSBodyPurist");
								return;
							case "Youth Preferentialism":
								r.push(`${desc} 热衷于与熟女奴隶共度床笫之欢，导致弧城走向 <span class="yellow">adopt Maturity Preferentialism.</span>`);
								adoptRivalFS("FSMaturityPreferentialist");
								return;
							case "Maturity Preferentialism":
								r.push(`${desc} 热衷于操弄妙龄年轻的奴隶，导致弧城走向 <span class="yellow">adopt Youth Preferentialism.</span>`);
								adoptRivalFS("FSYouthPreferentialist");
								return;
							case "Petite Admiration":
								r.push(`${desc} 坚信高挑即是美，导致方舟城 <span class="yellow">adopt Statuesque Glorification.</span>`);
								adoptRivalFS("FSStatuesqueGlorification");
								return;
							case "Statuesque Glorification":
								r.push(`${desc} 迷恋比自己矮小的人，导致方舟城 <span class="yellow">adopt Petite Admiration.</span>`);
								adoptRivalFS("FSPetiteAdmiration");
								return;
							case "Slimness Enthusiasm":
								r.push(`${desc} 痴迷于胸部，越大越好，导致方舟城 <span class="yellow">adopt Asset Expansionism.</span>`);
								adoptRivalFS("FSAssetExpansionist");
								return;
							case "Asset Expansionism":
								r.push(`${desc} 偏爱身材纤细、孔洞紧致的奴隶，导致方舟城 <span class="yellow">adopt Slimness Enthusiasm.</span>`);
								adoptRivalFS("FSSlimnessEnthusiast");
								return;
							case "Pastoralism":
								r.push(`${desc} 痴迷于精液，导致方舟城 <span class="yellow">adopt Cummunism.</span>`);
								adoptRivalFS("FSCummunism");
								return;
							case "Cummunism":
								r.push(`${desc} 沉迷于直接从乳头吮吸母乳，导致弧光城 <span class="yellow">adopt Pastoralism.</span>`);
								adoptRivalFS("FSPastoralist");
								return;
							case "Hedonistic Decadence":
								r.push(`${desc} 热衷于泡在健身房里，导致弧光城 <span class="yellow">adopt Physical Idealism.</span>`);
								adoptRivalFS("FSPhysicalIdealist");
								return;
							case "Physical Idealism":
								r.push(`${desc} 沉溺于快感，导致弧光城 <span class="yellow">adopt Decadent Hedonism.</span>`);
								adoptRivalFS("FSHedonisticDecadence");
								return;
							case "Chattel Religionism":
								r.push(`${desc} open minded, leading the arcology to <span class="yellow">permit cultural freedom.</span>`);
								adoptRivalFS("FSNull");
								return;
							case "Multiculturalism":
								r.push(`${desc} 笃信宗教，并有意进行改革，导致弧光城 <span class="yellow">adopt Chattel Religionism.</span>`);
								adoptRivalFS("FSChattelReligionist");
								return;
							case "Roman Revivalism":
								r.push(`${desc} 着迷于阿兹特克古代历史，导致弧光城 <span class="yellow">adopt Aztec Revivalism.</span>`);
								adoptRivalFS("FSAztecRevivalist");
								return;
							case "Neo-Imperialism":
							case "Egyptian Revivalism":
								r.push(`${desc} 着迷于阿拉伯浪漫主义，引领生态建筑走向 <span class="yellow">adopt Arabian Revivalism.</span>`);
								adoptRivalFS("FSArabianRevivalist");
								return;
							case "Edo Revivalism":
								r.push(`${desc} 着迷于中国历史的悠久长卷，引领生态建筑走向 <span class="yellow">adopt Chinese Revivalism.</span>`);
								adoptRivalFS("FSChineseRevivalist");
								return;
							case "Arabian Revivalism":
								r.push(`${desc} 着迷于古埃及历史，引领生态建筑走向 <span class="yellow">adopt Egyptian Revivalism.</span>`);
								adoptRivalFS("FSEgyptianRevivalist");
								return;
							case "Chinese Revivalism":
								r.push(`${desc} 着迷于日本历史，引领生态建筑走向 <span class="yellow">adopt Edo Revivalism.</span>`);
								adoptRivalFS("FSEdoRevivalist");
								return;
							case "Aztec Revivalism":
								r.push(`${desc} 着迷于古罗马历史，引领生态建筑走向 <span class="yellow">adopt Roman Revivalism.</span>`);
								adoptRivalFS("FSRomanRevivalist");
								return;
							case "Antebellum Revivalism":
								r.push(`${desc} 着迷于阿兹特克古代历史，导致弧光城 <span class="yellow">adopt Aztec Revivalism.</span>`);
								adoptRivalFS("FSAztecRevivalist");
								return;
							default:
								delete V.rival.FS.adopted;
						}
					} else { // RIVAL ADOPTION
						let desc = "Its owner is";
						if (V.arcologies[0].FSSubjugationist > random(5, 60)) {
							if (validFSes.includes("FSSupremacist") && (!FutureSocieties.isActive('FSSubjugationist', arc)) || (arc.FSSubjugationistRace !== V.arcologies[0].FSSubjugationistRace)) {
								r.push(`${desc} 执迷于相信……的优越性 ${V.arcologies[0].FSSubjugationistRace} race, leading the arcology to <span class="yellow">adopt ${V.arcologies[0].FSSubjugationistRace} Supremacy.</span>`);
								arc.FSSupremacist = 5;
								arc.FSSupremacistRace = V.arcologies[0].FSSubjugationistRace;
								return;
							}
						}
						if (V.arcologies[0].FSSupremacist > random(5, 60)) {
							if ((validFSes.includes("FSSubjugationist") && (!FutureSocieties.isActive('FSSupremacist', arc)) || (arc.FSSupremacistRace !== V.arcologies[0].FSSupremacistRace))) {
								r.push(`${desc} preoccupied by a racial animus towards ${V.arcologies[0].FSSupremacistRace} people, leading the arcology to <span class="yellow">adopt ${V.arcologies[0].FSSupremacistRace} Subjugation.</span>`);
								arc.FSSubjugationist = 5;
								arc.FSSubjugationistRace = V.arcologies[0].FSSupremacistRace;
								return;
							}
						}
						if (V.arcologies[0].FSRestart > random(5, 60)) {
							if (validFSes.includes("FSRepopulationFocus")) {
								r.push(`${desc} 执迷于通过繁育来缔造新社会，致使这座生态建筑走向 <span class="yellow">adopt Repopulationism.</span>`);
								arc.FSRepopulationFocus = 5;
								return;
							}
						} else if (V.arcologies[0].FSRepopulationFocus > random(5, 60)) {
							if (validFSes.includes("FSRestart")) {
								r.push(`${desc} 痴迷于创建一个更美好的新社会，带领生态建筑走向 <span class="yellow">adopt Eugenics.</span>`);
								arc.FSRestart = 5;
								return;
							}
						}
						if (V.arcologies[0].FSGenderRadicalist > random(5, 60)) {
							if (validFSes.includes("FSGenderFundamentalist")) {
								r.push(`${desc} 热衷于让奴隶怀孕，导致弧光城 <span class="yellow">adopt Gender Fundamentalism.</span>`);
								arc.FSGenderFundamentalist = 5;
								return;
							}
						} else if (V.arcologies[0].FSGenderFundamentalist > random(5, 60)) {
							if (validFSes.includes("FSGenderRadicalist")) {
								r.push(`${desc} 热衷于肛交奴隶，导致弧光城 <span class="yellow">adopt Gender Radicalism.</span>`);
								arc.FSGenderRadicalist = 5;
								return;
							}
						}
						if (V.arcologies[0].FSPaternalist > random(5, 60)) {
							if (validFSes.includes("FSDegradationist")) {
								r.push(`${desc} 偏爱尖叫与挣扎，导致弧光城 <span class="yellow">adopt Degradationism.</span>`);
								arc.FSDegradationist = 5;
								return;
							}
						} else if (V.arcologies[0].FSDegradationist > random(5, 60)) {
							if (validFSes.includes("FSPaternalist")) {
								r.push(`${desc} 致力于提升奴隶，导致弧光城 <span class="yellow">adopt Paternalism.</span>`);
								arc.FSPaternalist = 5;
								return;
							}
						}
						if (V.arcologies[0].FSIntellectualDependency > random(5, 60)) {
							if (validFSes.includes("FSSlaveProfessionalism")) {
								r.push(`${desc} 痴迷于打造完美奴隶，导致弧光城 <span class="yellow">adopt Slave Professionalism.</span>`);
								arc.FSSlaveProfessionalism = 5;
								return;
							}
						} else if (V.arcologies[0].FSSlaveProfessionalism > random(5, 60)) {
							if (validFSes.includes("FSIntellectualDependency")) {
								r.push(`${desc} 担心有朝一日会被自己的奴隶算计，导致弧城走向 <span class="yellow">adopt Intellectual Dependency.</span>`);
								arc.FSIntellectualDependency = 5;
								return;
							}
						}
						if (V.arcologies[0].FSBodyPurist > random(5, 60)) {
							if (validFSes.includes("FSTransformationFetishist")) {
								r.push(`${desc} 痴迷于极端手术，导致弧城走向 <span class="yellow">adopt Transformation Fetishism.</span>`);
								arc.FSTransformationFetishist = 5;
								return;
							}
						} else if (V.arcologies[0].FSTransformationFetishist > random(5, 60)) {
							if (validFSes.includes("FSBodyPurist")) {
								r.push(`${desc} 担忧奴隶健康状况的变化趋势，导致弧城走向 <span class="yellow">adopt Body Purism.</span>`);
								arc.FSBodyPurist = 5;
								return;
							}
						}
						if (V.arcologies[0].FSYouthPreferentialist > random(5, 60)) {
							if (validFSes.includes("FSMaturityPreferentialist")) {
								r.push(`${desc} 热衷于与熟女奴隶共度床笫之欢，导致弧城走向 <span class="yellow">adopt Maturity Preferentialism.</span>`);
								arc.FSMaturityPreferentialist = 5;
								return;
							}
						} else if (V.arcologies[0].FSMaturityPreferentialist > random(5, 60)) {
							if (validFSes.includes("FSYouthPreferentialist")) {
								r.push(`${desc} 热衷于操弄妙龄年轻的奴隶，导致弧城走向 <span class="yellow">adopt Youth Preferentialism.</span>`);
								arc.FSYouthPreferentialist = 5;
								return;
							}
						}
						if (V.arcologies[0].FSPetiteAdmiration > random(5, 60)) {
							if (validFSes.includes("FSStatuesqueGlorification")) {
								r.push(`${desc} 坚信高大即美丽，带领生态建筑走向 <span class="yellow">adopt Statuesque Glorification.</span>`);
								arc.FSStatuesqueGlorification = 5;
								return;
							}
						} else if (V.arcologies[0].FSStatuesqueGlorification > random(5, 60)) {
							if (validFSes.includes("FSPetiteAdmiration")) {
								r.push(`${desc} 迷恋比自己矮小的人，导致方舟城 <span class="yellow">adopt Petite Admiration.</span>`);
								arc.FSPetiteAdmiration = 5;
								return;
							}
						}
						if (V.arcologies[0].FSSlimnessEnthusiast > random(5, 60)) {
							if (validFSes.includes("FSAssetExpansionist")) {
								r.push(`${desc} 痴迷于胸部，越大越好，导致方舟城 <span class="yellow">adopt Asset Expansionism.</span>`);
								arc.FSAssetExpansionist = 5;
								return;
							}
						} else if (V.arcologies[0].FSAssetExpansionist > random(5, 60)) {
							if (validFSes.includes("FSSlimnessEnthusiast")) {
								r.push(`${desc} 偏爱身材纤细、孔洞紧致的奴隶，导致方舟城 <span class="yellow">adopt Slimness Enthusiasm.</span>`);
								arc.FSSlimnessEnthusiast = 5;
								return;
							}
						}
						if (V.arcologies[0].FSPastoralist > random(5, 60)) {
							if (validFSes.includes("FSPastoralist")) {
								r.push(`${desc} 沉迷于直接从乳头吮吸母乳，导致弧光城 <span class="yellow">adopt Pastoralism.</span>`);
								arc.FSPastoralist = 5;
								return;
							}
						} else if (V.arcologies[0].FSCummunism > random(5, 60)) {
							if (validFSes.includes("FSCummunism")) {
								r.push(`${desc} 痴迷于精液，导致方舟城 <span class="yellow">adopt Cummunism.</span>`);
								arc.FSCummunism = 5;
								return;
							}
						}
						if (V.arcologies[0].FSPhysicalIdealist > random(5, 60)) {
							if (validFSes.includes("FSPhysicalIdealist")) {
								r.push(`${desc} 相当热衷于在健身房锻炼，带领生态建筑走向 <span class="yellow">adopt Physical Idealism.</span>`);
								arc.FSPhysicalIdealist = 5;
								return;
							}
						} else if (V.arcologies[0].FSHedonisticDecadence > random(5, 60)) {
							if (validFSes.includes("FSHedonisticDecadence")) {
								r.push(`${desc} 相当热衷于放纵每一个突发奇想，带领生态建筑走向 <span class="yellow">adopt Decadent Hedonism.</span>`);
								arc.FSHedonisticDecadence = 5;
								return;
							}
						}
						if (V.arcologies[0].FSRomanRevivalist > random(5, 60) || V.arcologies[0].FSAntebellumRevivalist > random(5, 60)) {
							if (validFSes.includes("FSAztecRevivalist")) {
								r.push(`${desc} 着迷于阿兹特克古代历史，导致弧光城 <span class="yellow">adopt Aztec Revivalism.</span>`);
								arc.FSAztecRevivalist = 5;
								return;
							}
						} else if (V.arcologies[0].FSAztecRevivalist > random(5, 60)) {
							if (validFSes.includes("FSRomanRevivalist")) {
								r.push(`${desc} 着迷于古罗马历史，引领生态建筑走向 <span class="yellow">adopt Roman Revivalism.</span>`);
								arc.FSRomanRevivalist = 5;
								return;
							}
						} else if (V.arcologies[0].FSEgyptianRevivalist > random(5, 60) || V.arcologies[0].FSNeoImperialist > random(5, 60)) {
							if (validFSes.includes("FSArabianRevivalist")) {
								r.push(`${desc} 着迷于阿拉伯浪漫主义，引领生态建筑走向 <span class="yellow">adopt Arabian Revivalism.</span>`);
								arc.FSArabianRevivalist = 5;
								return;
							}
						} else if (V.arcologies[0].FSEdoRevivalist > random(5, 60)) {
							if (validFSes.includes("FSChineseRevivalist")) {
								r.push(`${desc} 着迷于中国历史的悠久长卷，引领生态建筑走向 <span class="yellow">adopt Chinese Revivalism.</span>`);
								arc.FSChineseRevivalist = 5;
								return;
							}
						} else if (V.arcologies[0].FSArabianRevivalist > random(5, 60)) {
							if (validFSes.includes("FSEgyptianRevivalist")) {
								r.push(`${desc} 着迷于古埃及历史，引领生态建筑走向 <span class="yellow">adopt Egyptian Revivalism.</span>`);
								arc.FSEgyptianRevivalist = 5;
								return;
							}
						} else if (V.arcologies[0].FSChineseRevivalist > random(5, 60)) {
							if (validFSes.includes("FSEdoRevivalist")) {
								r.push(`${desc} 着迷于日本历史，引领生态建筑走向 <span class="yellow">adopt Edo Revivalism.</span>`);
								arc.FSEdoRevivalist = 5;
								return;
							}
						}
					}
				}
			}

			/* AGENT ADOPTION*/
			if (arc.government === "your agent") {
				const leader = App.currentAgent(i);
				const {he, his, himself, woman, him, hers} = getPronouns(leader);
				/** @type {Array<{fs: FC.FutureSociety, msg: string}>} */
				const candidates = [];

				if (leader.fetish === Fetish.PREGNANCY && V.seePreg === 1) {
					candidates.push({fs: "FSRepopulationFocus", msg: `since as a pregnancy fetishist, ${he} 迫不及待想看到女性人口的肚腹因孕育生命而隆起。`});
				}
				if ((leader.preg < -1 || (leader.ovaries === 0 && leader.mpreg !== 1)) && leader.genes === GenderGenes.FEMALE) {
					candidates.push({fs: "FSRestart", msg: `since if no-one can get pregnant, ${he} won't be alone.`});
				}
				if (leader.dick > 0) {
					candidates.push({fs: "FSGenderRadicalist", msg: `since ${he}'是一个活生生的、摇摆不定的支持扶她的论据。`});
				}
				if (leader.pregKnown === 1 || leader.bellyPreg > 1500) {
					candidates.push({fs: "FSGenderFundamentalist", msg: `因为其公民通过怀孕找到领导 ${woman} fascinating.`});
				}
				if (leader.behavioralQuirk === BehavioralQuirk.ADVOCATE) {
					candidates.push({fs: "FSPaternalist", msg: `since as an advocate for slavery, ${he} believes in its benefits.`});
				}
				if (leader.fetish === Fetish.SADIST) {
					candidates.push({fs: "FSDegradationist", msg: `since as a sexual sadist, ${he}'对领导一个为此喝彩的社会感到兴奋 ${his} cruelest impulses.`});
				}
				if (leader.intelligence + leader.intelligenceImplant >= 120) {
					if (leader.skill.penetrative + leader.skill.vaginal + leader.skill.oral + leader.skill.anal + leader.skill.whoring + leader.skill.entertainment >= 400) {
						candidates.push({fs: "FSSlaveProfessionalism", msg: `since ${he} 希望生产出你能引以为傲的奴隶。`});
					}
					if (leader.behavioralFlaw === BehavioralFlaw.ARROGANT) {
						candidates.push({fs: "FSIntellectualDependency", msg: `since, due to ${his} 自身的不安全感，需要经常被安抚 ${he} is smarter than the masses.`});
					}
					if (leader.behavioralQuirk === BehavioralQuirk.INSECURE) {
						candidates.push({fs: "FSIntellectualDependency", msg: `since ${he} 绝对需要感觉自己智力上优于 ${his} chattel.`});
					}
				}
				if (leader.chem > 50) {
					candidates.push({fs: "FSBodyPurist", msg: `since ${he} 深知长期药物损害是什么滋味，不愿让任何奴隶再经历一次。`});
				}
				if (leader.boobsImplant > 1000) {
					candidates.push({fs: "FSTransformationFetishist", msg: `出于一种变态的欲望，想让所有奴隶都装上如……那样巨大的植入物 ${hers}.`});
				}
				if (leader.actualAge <= 25) {
					candidates.push({fs: "FSYouthPreferentialist", msg: `to buttress acceptance of ${his} own young age.`});
				}
				if (leader.actualAge > 35) {
					candidates.push({fs: "FSMaturityPreferentialist", msg: `since ${he} 对宣扬熟女很性感这一观念有着某种个人兴趣。`});
				}
				if (leader.behavioralQuirk === BehavioralQuirk.INSECURE || leader.behavioralFlaw === BehavioralFlaw.ANOREXIC) {
					candidates.push({fs: "FSSlimnessEnthusiast", msg: `since ${his} history of anorexia has deeply impacted ${his} idea of beauty.`});
				}
				if (leader.fetish === Fetish.BOOBS) {
					candidates.push({fs: "FSAssetExpansionist", msg: `since ${he}'除了是个单纯的胸部恋物癖之外，还是个胸部膨胀恋物癖。`});
				}
				if (leader.sexualQuirk === SexualQuirk.SIZEQUEEN && leader.vagina > 3) {
					candidates.push({fs: "FSAssetExpansionist", msg: `since ${he}'对巨根极为挑剔，一心想找到一根足够大的来插进去 ${him} to ${his} very limit.`});
				}
				if (leader.fetish === Fetish.CUMSLUT) {
					candidates.push({fs: "FSCummunism", msg: `since ${he} 已经爱上了大口吞下大量浓稠的精液。`});
				}
				if (leader.fetish === Fetish.BOOBS) {
					candidates.push({fs: "FSPastoralist", msg: `since ${he} 喜欢乳房，也钟爱吮吸它们。`});
				}
				if (leader.behavioralQuirk === BehavioralQuirk.FITNESS) {
					candidates.push({fs: "FSPhysicalIdealist", msg: `since ${he}'s a fitness fanatic ${himself}.`});
				}
				if (leader.behavioralFlaw === BehavioralFlaw.GLUTTONOUS) {
					candidates.push({fs: "FSHedonisticDecadence", msg: `since ${he} already loves over-eating.`});
				}
				if (leader.fetish !== Fetish.NONE && leader.fetishStrength >= 100) {
					candidates.push({fs: "FSHedonisticDecadence", msg: `since ${he} seeks to satisfy ${his} powerful fetish.`});
				}
				if (leader.height >= 200) {
					candidates.push({fs: "FSStatuesqueGlorification", msg: `since ${he} 厌倦了作为生态建筑中最高的人之一。`});
				}
				if (leader.height >= 170 && leader.fetish === Fetish.DOM) {
					candidates.push({fs: "FSPetiteAdmiration", msg: `因为支配比自己小得多的人要容易得多。`});
				}
				if (leader.height < 160 && leader.fetish !== Fetish.SUBMISSIVE) {
					candidates.push({fs: "FSPetiteAdmiration", msg: `since ${he} doesn't like ${his} subordinates towering over ${him}.`});
				}
				const lover = getSlave(leader.relationshipTarget);
				if (lover && areRelated(leader, lover) && V.seeIncest === 1) {
					if ((leader.behavioralQuirk === BehavioralQuirk.SINFUL || leader.sexualQuirk === SexualQuirk.PERVERT)) {
						candidates.push({fs: "FSIncestFetishist", msg: `to share the love and joy ${he} holds with ${his} ${relativeTerm(leader, lover)}.`});
					}
					if (lover.assignment === Job.AGENTPARTNER && leader.relationship > 3) {
						candidates.push({fs: "FSEgyptianRevivalist", msg: `since ${he}'s已经是一段光辉灿烂的乱伦关系的一部分。`});
					}
				}
				if (leader.behavioralFlaw === BehavioralFlaw.DEVOUT) {
					candidates.push({fs: "FSChattelReligionist", msg: `to share and spread ${his} 对性服务神圣性的坚定信仰。`});
				}
				if (leader.behavioralQuirk === BehavioralQuirk.SINFUL) {
					candidates.push({fs: "FSChattelReligionist", msg: `since ${he}'s对在公共场合犯下针对古老宗教的可怕罪孽却能逍遥法外的前景感到兴奋。`});
				}
				if (leader.nationality === "Chinese") {
					candidates.push({fs: "FSChineseRevivalist", msg: `since ${he}'s Chinese ${himself} 并且能在这样的社会中获得崇高荣誉。`});
				} else if (leader.nationality === "Japanese") {
					candidates.push({fs: "FSEdoRevivalist", msg: `since ${he}'s Japanese ${himself} 并且能在这样的社会中获得崇高荣誉。`});
				} else if (leader.nationality === "Mexican") {
					candidates.push({fs: "FSAztecRevivalist", msg: `since ${he}'s Mexican ${himself} 并且能在这样的社会中获得崇高荣誉。`});
				} else if (leader.nationality === "American") {
					candidates.push({fs: "FSAntebellumRevivalist", msg: `since ${he}'s American ${himself} 并且能在这样的社会中获得崇高荣誉。`});
				} else if (leader.nationality === "Egyptian") {
					candidates.push({fs: "FSEgyptianRevivalist", msg: `since ${he}'s Egyptian ${himself} 并想重现法老时代的荣光。`});
				} else if (["English", "French", "German", "Spanish"].includes(leader.nationality)) {
					candidates.push({fs: "FSNeoImperialist", msg: `since ${he}'s ${leader.nationality} ${himself} and can easily cement ${his} 以你的名义通过帝国指令进行统治。`});
				}
				if (leader.behavioralQuirk === BehavioralQuirk.CONFIDENT) {
					candidates.push({fs: "FSRomanRevivalist", msg: `since it appeals to ${his} confident, patrician nature.`});
				}
				if (leader.fetish === Fetish.DOM) {
					candidates.push({fs: "FSArabianRevivalist", msg: `since ${he}'s 在性方面处于支配地位，而且相当喜欢监管奴隶集市的想法。`});
				}
				const chosen = candidates.filter(c => validFSes.includes(c.fs)).random();
				if (chosen) {
					r.push(`Your agent <span class="pink">${leader.slaveName}</span> successfully pushes it to <span class="yellow">adopt ${FutureSocieties.displayName(chosen.fs)},</span>`, chosen.msg);
					arc[chosen.fs] = 5;
					return;
				}
			}

			/* CROSS-FS ADOPTION */
			/** Map from source to an array of destination FSes. On the destination side, order matters; adoption is attempted in sequence through the array.
			 *  If several destination FSes should be equally likely at a particular stage, put them in a nested array.
			 * @typedef {{fs: FC.FutureSociety, prereqs?: () => boolean, msg: string}} crossFSDest
			 * @type {Map<FC.FutureSociety, (crossFSDest|crossFSDest[])[]>} */
			const crossFS = new Map([
				["FSSubjugationist", [
					{
						fs: "FSDegradationist",
						msg: `The arcology's racial Subjugationist culture <span class="yellow">pushes it towards Degradationism.</span>`,
					},
					[ // pick one at random
						{
							fs:	"FSAztecRevivalist",
							msg: `The arcology's racial Supremacist culture <span class="yellow">pushes it towards Aztec Revivalism,</span> 因为奴役和献祭奴隶是当地文化的根本。`
						},
						{
							fs: "FSEgyptianRevivalist",
							msg: `The arcology's racial Subjugationist culture <span class="yellow">pushes it towards Egyptian Revivalism,</span> 因为古埃及人以蓄养一个奴隶种族而闻名。`
						},
						{
							fs: "FSAntebellumRevivalist",
							msg: `The arcology's racial Subjugationist culture <span class="yellow">pushes it towards Antebellum Revivalism,</span> 因为南北战争前的南方以蓄养一个奴隶种族而闻名。`
						},
					]
				]],
				["FSSupremacist", [
					{
						fs: "FSPaternalist",
						msg: `The arcology's racial Supremacist culture <span class="yellow">pushes it towards Paternalism.</span>`,
					},
					[ // pick one at random
						{
							fs: "FSEdoRevivalist",
							prereqs: () => arc.FSSupremacistRace === "asian",
							msg: `The arcology's racial Supremacist culture <span class="yellow">pushes it towards Edo Revivalism,</span> 因为日本人的美丽与优雅是那里的代名词。`
						},
						{
							fs: "FSChineseRevivalist",
							prereqs: () => arc.FSSupremacistRace === "asian",
							msg: `The arcology's racial Supremacist culture <span class="yellow">pushes it towards Chinese Revivalism,</span> 因为中央之国的智慧在那里备受推崇。`
						},
						{
							fs: "FSAntebellumRevivalist",
							prereqs: () => arc.FSSupremacistRace === "white",
							msg: `The arcology's racial Supremacist culture <span class="yellow">pushes it towards Antebellum Revivalism,</span> 因为人们推崇战前时期文雅而骑士的风尚。`
						},
					]
				]],
				["FSRepopulationFocus", [
					{
						fs: "FSGenderFundamentalist",
						msg: `The arcology's Repopulationist culture <span class="yellow">pushes it towards Gender Fundamentalism,</span> 因为传统的女性是更好的母亲。`
					},
					{
						fs: "FSAssetExpansionist",
						msg: `The arcology's Repopulationist culture <span class="yellow">pushes it towards Asset Expansionism,</span> 因为硕大的孕肚配上丰满的胸臀格外相得益彰。`
					},
					{
						fs: "FSPetiteAdmiration",
						msg: `The arcology's Repopulationist culture <span class="yellow">pushes it towards Petite Admiration,</span> 因为身材较矮的女性往往更容易分娩。`
					},
				]],
				["FSRestart", [
					{
						fs: "FSNeoImperialist",
						msg: `The arcology's elitist, eugenicist culture <span class="yellow">pushes it towards Neo-Imperialism,</span> 因为社会精英认为只有自己才适合统治这个社会。`
					},
					{
						fs: "FSDegradationist",
						msg: `The arcology's elite-focused culture <span class="yellow">pushes it towards Degradationism,</span> 因为它的最低阶层只配遭受苦难。`
					},
					{
						fs: "FSSlaveProfessionalism",
						msg: `The arcology's elite-focused culture <span class="yellow">pushes it towards Slave Professionalism,</span> 因为最高阶层理应得到最好的奴隶。`
					},
					{
						fs: "FSHedonisticDecadence",
						msg: `The arcology's wide range of imports <span class="yellow">pushes it towards Decadent Hedonism,</span> 因为它能接触到如此多未被发现的快感。`
					},
				]],
				["FSGenderRadicalist", [
					{
						fs: "FSTransformationFetishist",
						msg: `The arcology's Gender Radicalist culture <span class="yellow">pushes it towards Transformation Fetishism,</span> 因为手术能把奴隶变成任何东西。`
					},
					{
						fs: "FSSlimnessEnthusiast",
						msg: `The arcology'的性别激进主义文化 <span class="yellow">将其推向苗条狂热，</span>因为那'……是它的许多奴隶所拥有的那种身体。`
					},
					{
						fs: "FSCummunism",
						msg: `The arcology's Gender Radicalist culture <span class="yellow">pushes it towards Cummunism,</span> 因为它的许多奴隶能够提供精液。`
					},
				]],
				["FSGenderFundamentalist", [
					{
						fs: "FSPastoralist",
						msg: `The arcology's Gender Fundamentalist culture <span class="yellow">pushes it towards Pastoralism,</span> 因为它的怀孕奴隶已经在产奶。`
					},
					{
						fs: "FSIntellectualDependency",
						msg: `The arcology'的性别原教旨主义文化<span class="yellow">将其推向智力依赖，</span>因为女性不't 不需要思考就能服侍男人。`
					},
					{
						fs: "FSYouthPreferentialist",
						msg: `The arcology's Gender Fundamentalist culture <span class="yellow">pushes it towards Youth Preferentialism,</span> 因为更年轻的奴隶既美丽又能生育。`
					},
				]],
				["FSPaternalist", [
					{
						fs: "FSChattelReligionist",
						msg: `The arcology's Paternalist culture <span class="yellow">pushes it towards Chattel Religionism,</span> 因为它的许多奴隶已经心怀崇拜。`
					},
					{
						fs: "FSBodyPurist",
						msg: `The arcology's Paternalist culture <span class="yellow">pushes it towards Body Purism,</span> 因为给奴隶服用危险药物对他们没什么好处。`
					},
					{
						fs: "FSRomanRevivalist",
						msg: `The arcology's Paternalist culture <span class="yellow">pushes it towards Roman Revivalism,</span> 因为忠诚服务于公共事务与他们现有的习俗有相似之处。`
					},
				]],
				["FSDegradationist", [
					{
						fs: "FSTransformationFetishist",
						msg: `The arcology's Degradationist culture <span class="yellow">pushes it towards Transformation Fetishism,</span> 对奴隶身体支配权的终极体现。`
					},
					{
						fs: "FSGenderRadicalist",
						msg: `The arcology's Degradationist culture <span class="yellow">pushes it towards Gender Radicalism,</span> 因为强迫奴隶接受性别角色的乐趣已经广受欢迎。`
					},
					{
						fs: "FSIntellectualDependency",
						msg: `The arcology'堕落主义文化<span class="yellow">将其推向智力依赖，</span>因为那里'性玩具没必要思考。`
					},
				]],
				["FSIntellectualDependency", [
					{
						fs: "FSTransformationFetishist",
						msg: `The arcology's Intellectual Dependency culture <span class="yellow">pushes it towards Transformation Fetishism,</span> 为了让其无脑美女们拥有最合适的身材。`
					},
					{
						fs: "FSYouthPreferentialist",
						msg: `The arcology's Intellectual Dependency culture <span class="yellow">pushes it towards Youth Preferentialism,</span> 因为年轻人有更多精力去参加派对。`
					},
					{
						fs: "FSHedonisticDecadence",
						msg: `The arcology's 智识依赖文化 <span class="yellow">将其推向堕落享乐主义，</span>因为原始本能早已支配着奴隶' lives.`
					},
					{
						fs: "FSRepopulationFocus",
						msg: `The arcology's Intellectual Dependency culture <span class="yellow">pushes it towards Repopulationism,</span> 因为奴隶群体中意外怀孕的情况已泛滥成灾。`
					},
				]],
				["FSSlaveProfessionalism", [
					{
						fs: "FSMaturityPreferentialist",
						msg: `The arcology's Slave Professionalism culture <span class="yellow">pushes it towards Maturity Preferentialist,</span> 因为年龄增长会带来经验。`
					},
					{
						fs: "FSPaternalist",
						msg: `The arcology's Slave Professionalism culture <span class="yellow">pushes it towards Paternalism,</span> 因为快乐的奴隶更愿意接受塑造。`
					},
					{
						fs: "FSPhysicalIdealist",
						msg: `The arcology's Slave Professionalism culture <span class="yellow">pushes it towards Physical Idealism,</span> 因为完美的头脑需要一个相称的身体来承载。`
					},
					{
						fs: "FSChattelReligionist",
						msg: `The arcology'的‘奴隶职业主义’文化<span class="yellow">会将其推向‘畜奴宗教主义’，</span>因为熟练的服务已经是奴隶's daily life.`
					},
				]],
				["FSBodyPurist", [
					{
						fs: "FSPhysicalIdealist",
						msg: `The arcology's Body Purist culture <span class="yellow">pushes it towards Physical Idealism,</span> 因为它已经对身体完美抱有强烈的兴趣。`
					},
					{
						fs: "FSPaternalist",
						msg: `The arcology's Body Purist culture <span class="yellow">pushes it towards Paternalism,</span> 因为已经很明显，幸福是健康不可或缺的一部分。`
					},
				]],
				["FSTransformationFetishist", [
					{
						fs: "FSAssetExpansionist",
						msg: `The arcology's Transformation Fetishist culture <span class="yellow">pushes it towards Asset Expansionism,</span> 因为它早已被硕大的胸脯和屁股挤满了。`
					},
					{
						fs: "FSDegradationist",
						msg: `The arcology's Transformation Fetishist culture <span class="yellow">pushes it towards Degradationism,</span> 因为它已经习惯了奴隶们抱怨她们最近的整形手术。`
					},
				]],
				["FSYouthPreferentialist", [
					{
						fs: "FSSlimnessEnthusiast",
						msg: `The arcology's Youth Preferentialist culture <span class="yellow">pushes it towards Slimness Enthusiasm,</span> 因为它的许多奴隶都拥有这种身材。`
					},
					{
						fs: "FSRepopulationFocus",
						msg: `The arcology's Youth Preferentialist culture <span class="yellow">pushes it towards Repopulationism,</span> 因为它的许多奴隶都已熟透，正适合繁育。`
					},
				]],
				["FSMaturityPreferentialist", [
					{
						fs: "FSAssetExpansionist",
						msg: `The arcology'的成熟偏好主义文化 <span class="yellow">将其推向资产扩张主义，</span>因为那'……是它的许多奴隶所拥有的那种身体。`
					},
					{
						fs: "FSPaternalist",
						msg: `The arcology's Maturity Preferentialist culture <span class="yellow">pushes it towards Paternalism,</span> 因为它的许多年长奴隶所掌握的技巧，由一位幸福的女人来施展最为合适。`
					},
				]],
				["FSPetiteAdmiration", [
					{
						fs: "FSAssetExpansionist",
						msg: `The arcology's Petite Admiration culture <span class="yellow">pushes it towards Asset Expansionism,</span> since a ${girlU} with tits wider than ${heU} 身材高大，颇引人注目。`
					},
					{
						fs: "FSPaternalist",
						msg: `The arcology's Petite Admiration culture <span class="yellow">pushes it towards Paternalism,</span> since such tiny ${girlU}需要格外特别的关注。`
					},
					{
						fs: "FSIncestFetishist",
						msg: `The arcology's Petite Admiration culture <span class="yellow">pushes it towards Incest Fetishism,</span> 因为年龄扮演常常与体型扮演相伴而行。`
					},
				]],
				["FSStatuesqueGlorification", [
					{
						fs: "FSPhysicalIdealist",
						msg: `The arcology's Statuesque Glorification culture <span class="yellow">pushes it towards Physical Idealism,</span> 因为肌肉发达与身材高大相得益彰。`
					},
					{
						fs: "FSDegradationist",
						msg: `The arcology's Statuesque Glorification culture <span class="yellow">pushes it towards Degradationism,</span> 因为那些达不到标准的人只配受苦。`
					},
				]],
				["FSSlimnessEnthusiast", [
					{
						fs: "FSYouthPreferentialist",
						msg: `The arcology's Slimness Enthusiast culture <span class="yellow">pushes it towards Youth Preferentialism,</span> 因为年轻的奴隶往往瘦得迷人。`
					},
					{
						fs: "FSBodyPurist",
						msg: `The arcology's Slimness Enthusiast culture <span class="yellow">pushes it towards Body Purism,</span> 因为他们最不想要的就是外表纤细漂亮却健康有问题的女孩。`
					},
				]],
				["FSAssetExpansionist", [
					{
						fs: "FSMaturityPreferentialist",
						msg: `The arcology's Asset Expansionist culture <span class="yellow">pushes it towards Maturity Preferentialism,</span> 因为熟女奴隶往往有着漂亮的大胸。`
					},
					{
						fs: "FSBodyPurist",
						msg: `The arcology's Asset Expansionist culture <span class="yellow">pushes it towards Body Purism,</span> 因为接受治疗药物的奴隶没有使用生长激素。`
					},
					[ // pick one at random
						{
							fs: "FSPetiteAdmiration",
							msg: `The arcology's Asset Expansionist culture <span class="yellow">pushes it towards Petite Admiration,</span> 因为奴隶的身体越小，她们的乳房看起来就越大。`
						},
						{
							fs: "FSStatuesqueGlorification",
							msg: `The arcology's Asset Expansionist culture <span class="yellow">pushes it towards Statuesque Glorification,</span> 因为对一切巨大之物的热爱相当不分对象。`
						},
					]
				]],
				["FSPastoralist", [
					{
						fs: "FSBodyPurist",
						msg: `The arcology's Pastoralist culture <span class="yellow">pushes it towards Body Purism,</span> 因为一直有人担心乳汁的纯度。`
					},
					{
						fs: "FSAssetExpansionist",
						msg: `The arcology's Pastoralist culture <span class="yellow">pushes it towards Asset Expansionism,</span> since they'确信那里'没有所谓太大的乳房这回事。`
					},
					{
						fs: "FSRepopulationFocus",
						msg: `The arcology's Pastoralist culture <span class="yellow">pushes it towards Repopulationism,</span> 因为怀孕会刺激乳汁分泌。`
					},
				]],
				["FSCummunism", [
					{
						fs: "FSPhysicalIdealist",
						msg: `The arcology's Cummunist culture <span class="yellow">pushes it towards Physical Idealism,</span> 因为硕大的睾丸和巨量精液总是与阳刚的肌肉相伴而生。`
					},
					{
						fs: "FSAssetExpansionist",
						msg: `The arcology'精共文化<span class="yellow">将其推向资产扩张主义，</span>因为他们'坚信不存在睾丸过大这回事。`
					},
					{
						fs: "FSBodyPurist",
						msg: `The arcology's Cummunist culture <span class="yellow">pushes it towards Body Purism,</span> 因为一直有人担心精液的纯净度。`
					},
				]],
				["FSHedonisticDecadence", [
					{
						fs: "FSPastoralist",
						msg: `The arcology's Hedonistic culture <span class="yellow">pushes it towards Pastoralism,</span> 因为配蛋糕没有什么比得上一杯新鲜挤出的奶。`
					},
					{
						fs: "FSIntellectualDependency",
						msg: `The arcology's Hedonistic culture <span class="yellow">pushes it towards Intellectual Dependency,</span> 因为当你拥有想要的一切时，就不需要更高层次的思考了。`
					},
					{
						fs: "FSPaternalist",
						msg: `The arcology's Hedonistic culture <span class="yellow">pushes it towards Paternalism,</span> since happiness is infectious.`
					},
				]],
				["FSPhysicalIdealist", [
					{
						fs: "FSBodyPurist",
						msg: `The arcology's Physical Idealist culture <span class="yellow">pushes it towards Body Purism,</span> since it'已经习惯了对待奴隶' bodies as temples.`
					},
					{
						fs: "FSYouthPreferentialist",
						msg: `The arcology's Physical Idealist culture <span class="yellow">pushes it towards Youth Preferentialism,</span> 因为美貌与运动能力确实往往在早年达到巅峰。`
					},
					{
						fs: "FSStatuesqueGlorification",
						msg: `The arcology's Physical Idealist culture <span class="yellow">pushes it towards Statuesque Glorification,</span> 为了更好地效仿传说中的泰坦。`
					},
					{
						fs: "FSCummunism",
						msg: `The arcology's Physical Idealist culture <span class="yellow">pushes it towards Cummunism,</span> 因为肌肉发达、充满睾酮的奴隶能交出令人赞叹的精液。`
					},
				]],
				["FSIncestFetishist", [
					{
						fs: "FSRepopulationFocus",
						msg: `The arcology's Incest Fetishizing culture <span class="yellow">pushes it towards Repopulationism,</span> 以促成许多未来恩爱的新人。`
					},
					{
						fs: "FSBodyPurist",
						msg: `The arcology's Incest Fetishizing culture <span class="yellow">pushes it towards Body Purism,</span> 以保持其血统纯正。`
					},
					{
						fs: "FSPaternalist",
						msg: `The arcology's Incest Fetishizing culture <span class="yellow">pushes it towards Paternalism,</span> 因为健康的奴隶寿命更长，使关系能够跨越世代延续。`
					},
					{
						fs: "FSEgyptianRevivalist",
						msg: `The arcology's Incest Fetishizing culture <span class="yellow">pushes it towards Egyptian Revivalism,</span> 因为他们天生追求更加乱伦的乐趣。`
					},
				]],
				["FSChattelReligionist", [
					{
						fs: "FSPaternalist",
						msg: `The arcology's Chattel Religionist culture <span class="yellow">pushes it towards Paternalism,</span> 因为对奴隶福利的慈善关怀已变得普遍。`
					},
					{
						fs: "FSArabianRevivalist",
						msg: `The arcology's Chattel Religionist culture <span class="yellow">pushes it towards Arabian Revivalism,</span> 因为这种奴隶制与信仰的交融令他们着迷。`
					},
				]],
				["FSRomanRevivalist", [
					{
						fs: "FSPaternalist",
						msg: `The arcology's Roman Revivalist culture <span class="yellow">pushes it towards Paternalism,</span> 因为传统上部分罗马奴隶被允许享有有限的权利。`
					},
				]],
				["FSNeoImperialist", [
					{
						fs: "FSRestart",
						msg: `The arcology's Neo-Imperialist culture <span class="yellow">pushes it towards Eugenics,</span> 因为其霸权式的贵族文化自然认为自己在血统上优于卑贱的平民。`
					},
				]],
				["FSAztecRevivalist", [
					{
						fs: "FSDegradationist",
						msg: `The arcology's Aztec Revivalist culture <span class="yellow">pushes it towards Degradation,</span> 因为大多数阿兹特克战俘奴隶都遭受折磨并被献祭。`
					},
				]],
				["FSEgyptianRevivalist", [
					{
						fs: "FSChattelReligionist",
						msg: `The arcology's Egyptian Revivalist culture <span class="yellow">pushes it towards Chattel Religionism,</span> 因为崇拜已成为其生活中既定的组成部分。`
					},
					{
						fs: "FSIncestFetishist",
						msg: `The arcology's Egyptian Revivalist culture <span class="yellow">pushes it towards Incest Fetishism,</span> 因为在它看来，乱伦越多只会是好事。`
					},
				]],
				["FSEdoRevivalist", [
					{
						fs: "FSSlimnessEnthusiast",
						msg: `The arcology's Edo Revivalist culture <span class="yellow">pushes it towards Slimness Enthusiasm,</span> 因为苗条优雅的奴隶在那里已经流行。`
					},
				]],
				["FSArabianRevivalist", [
					{
						fs: "FSChattelReligionist",
						msg: `The arcology's Arabian Revivalist culture <span class="yellow">pushes it towards Chattel Religionism,</span> 因为上帝的话语在那里已是日常要事。`
					},
				]],
				["FSChineseRevivalist", [
					{
						fs: "FSSlaveProfessionalism",
						msg: `The arcology's Chinese Revivalist culture <span class="yellow">pushes it towards Slave Professionalism,</span> 因为受过良好教育、冷静沉着的奴隶领袖更为高效。`
					},
					{
						fs: "FSPaternalist",
						msg: `The arcology's Chinese Revivalist culture <span class="yellow">pushes it towards Paternalism,</span> 因为关于责任与秩序的传统观念已被接受。`
					},
				]],
				["FSAntebellumRevivalist", [
					{
						fs: "FSSlaveProfessionalism",
						msg: `The arcology's Antebellum Revivalist culture <span class = "yellow">pushes it towards Slave Professionalism,</span> 因为在那里，受过教育、和蔼可亲且风趣的奴隶在绅士阶层中很时髦。`
					},
					{
						fs: "FSPaternalist",
						msg: `The arcology's Antebellum Revivalist culture <span class = "yellow">pushes it towards Paternalism,</span> 因为他们认为叛逆可憎的奴隶会有损主人的形象。`
					},
				]]
			]);
			const validChoice = /** @param {crossFSDest} dest */ (dest) => validFSes.includes(dest.fs) && (!dest.prereqs || dest.prereqs());
			const candidates = [];
			for (const [source, destArray] of crossFS) {
				if (arc[source] > random(50, 200)) {
					for (const dest of destArray) {
						if (Array.isArray(dest)) {
							// pick one at random
							const choice = dest.filter(x => validChoice(x)).random();
							if (choice) {
								candidates.push(choice);
								break; // only select one dest per source
							}
						} else if (validChoice(dest)) {
							candidates.push(dest);
							break; // only select one dest per source
						}
					}
				}
			}
			if (candidates.length > 0) {
				const candidate = candidates.random();
				r.push(candidate.msg);
				arc[candidate.fs] = 5;
				return;
			}

			/* NEIGHBOR ADOPTION*/
			const influencedBy = [];
			const aligned = [];
			const opposed = [];
			const usableCandidates = [];
			for (const arc2 of V.arcologies) {
				if (arc.direction !== arc2.direction) {
					let influenceBonus = 0;
					if (arc.direction === arc2.influenceTarget) {
						influencedBy.push(arc2.name);
						influenceBonus = 20;
					}

					const opinion = App.Neighbor.opinion(arc, arc2);
					if (opinion >= 50) {
						aligned.push(arc2.name);
						influenceBonus += opinion - 50;
					} else if (opinion <= -50) {
						opposed.push(arc2.name);
						influenceBonus += opinion + 50;
					}

					if (arc2.direction === 0 && V.baseDifficulty < 3) {
						// 10 points of bonus influence for player per level below normal
						influenceBonus += (3 - V.baseDifficulty) * 10;
					} else if (arc2.rival === 1 && V.baseDifficulty > 3) {
						// 10 points of bonus influence for rival per level above normal
						influenceBonus += (V.baseDifficulty - 3) * 10;
					}

					for (const candidate of validFSes) {
						if (arc2[candidate] > Math.max(0, random(0, 200) - influenceBonus)) {
							// equal weight by default (at normal difficulty, or the arc is neither player nor rival)
							usableCandidates.push({arc2, candidate});
							if (arc2.direction === 0) {
								// easier than normal: player FS gets bonus chance
								if (V.baseDifficulty < 3) {
									usableCandidates.push({arc2, candidate});
								}
								// very easy: player FS gets another bonus chance
								if (V.baseDifficulty < 2) {
									usableCandidates.push({arc2, candidate});
								}
							} else if (arc2.rival > 0) {
								// harder than normal: rival FS gets bonus chance
								if (V.baseDifficulty > 3) {
									usableCandidates.push({arc2, candidate});
								}
								// nightmare: rival FS gets another bonus chance
								if (V.baseDifficulty > 4) {
									usableCandidates.push({arc2, candidate});
								}
							}
						}
					}
				}
			}
			if (influencedBy.length > 0) {
				r.push(`Directed cultural influence from ${toSentence(influencedBy)} gives ${influencedBy.length > 1 ? 'them' : 'it'} some input over ${arc.name}'s choice of direction.`);
			}
			if (aligned.length > 0) {
				r.push(`${arc.name} is aligned with ${toSentence(aligned)} 在社会层面上，鼓励它考虑更多地采纳 ${aligned.length > 1 ? 'their' : 'its'} cultural values.`);
			}
			if (opposed.length > 0) {
				r.push(`${arc.name} is culturally opposed with ${toSentence(opposed)} socially, encouraging it to resist adopting ${opposed.length > 1 ? 'their' : 'its'} cultural values.`);
			}
			if (usableCandidates.length > 0) {
				const chosen = usableCandidates.random();
				if (chosen.candidate === "FSSubjugationist") {
					r.push(`它 <span class="yellow">adopts ${chosen.arc2.FSSubjugationistRace} Subjugation</span> 由于受到其贸易伙伴的影响 ${chosen.arc2.name}.`);
					arc.FSSubjugationist = 5;
					arc.FSSubjugationistRace = chosen.arc2.FSSubjugationistRace;
				} else if (chosen.candidate === "FSSupremacist") {
					r.push(`它 <span class="yellow">adopts ${chosen.arc2.FSSupremacistRace} Supremacy</span> 由于受到其贸易伙伴的影响 ${chosen.arc2.name}.`);
					arc.FSSupremacist = 5;
					arc.FSSupremacistRace = chosen.arc2.FSSupremacistRace;
				} else {
					r.push(`它 <span class="yellow">adopts ${FutureSocieties.displayName(chosen.candidate)}</span> 由于受到其贸易伙伴的影响 ${chosen.arc2.name}.`);
					arc[chosen.candidate] = 5;
				}
				return;
			}

			/* RANDOM ADOPTION*/
			if (random(0, 4) === 1) {
				let desc;
				switch (arc.government) {
					case "elected officials":
						desc = "Its elected leaders are";
						break;
					case "a committee":
						desc = "其执政委员会的大多数成员";
						break;
					case "an oligarchy":
					case "your trustees":
						desc = "Its leading citizens are";
						break;
					case "an individual":
						desc = "Its owner is";
						break;
					case "your agent":
						desc = "Your agent and its citizens are";
						break;
					case "a corporation":
						desc = "其董事会的大多数成员";
						break;
					default:
						desc = "Its citizens are";
				}
				switch (validFSes.random()) {
					case "FSSubjugationist": {
						const subjugationRace = Array.from(App.Data.misc.filterRaces.keys()).random();
						if (!FutureSocieties.isActive('FSSupremacist', arc) || (subjugationRace !== arc.FSSupremacistRace)) {
							r.push(`${desc} preoccupied by a racial animus towards ${subjugationRace} people, leading the arcology to <span class="yellow">adopt ${subjugationRace} Subjugation.</span>`);
							arc.FSSubjugationist = 5;
							arc.FSSubjugationistRace = subjugationRace;
							return;
						}
						break;
					}
					case "FSSupremacist": {
						const supremacistRace = Array.from(App.Data.misc.filterRaces.keys()).random();
						if (!FutureSocieties.isActive('FSSubjugationist', arc) || (supremacistRace !== arc.FSSubjugationistRace)) {
							r.push(`${desc} 执迷于相信……的优越性 ${supremacistRace} race, leading the arcology to <span class="yellow">adopt ${supremacistRace} Supremacy.</span>`);
							arc.FSSupremacist = 5;
							arc.FSSupremacistRace = supremacistRace;
							return;
						}
						break;
					}
					case "FSGenderRadicalist":
						r.push(`${desc} 热衷于肛交奴隶，导致弧光城 <span class="yellow">adopt Gender Radicalism.</span>`);
						arc.FSGenderRadicalist = 5;
						return;
					case "FSGenderFundamentalist":
						r.push(`${desc} 热衷于让奴隶怀孕，导致弧光城 <span class="yellow">adopt Gender Fundamentalism.</span>`);
						arc.FSGenderFundamentalist = 5;
						return;
					case "FSPaternalist":
						r.push(`${desc} 致力于提升奴隶，导致弧光城 <span class="yellow">adopt Paternalism.</span>`);
						arc.FSPaternalist = 5;
						return;
					case "FSDegradationist":
						r.push(`${desc} 偏爱尖叫与挣扎，导致弧光城 <span class="yellow">adopt Degradationism.</span>`);
						arc.FSDegradationist = 5;
						return;
					case "FSBodyPurist":
						r.push(`${desc} 担忧奴隶健康状况的变化趋势，导致弧城走向 <span class="yellow">adopt Body Purism.</span>`);
						arc.FSBodyPurist = 5;
						return;
					case "FSTransformationFetishist":
						r.push(`${desc} 痴迷于极端手术，导致弧城走向 <span class="yellow">adopt Transformation Fetishism.</span>`);
						arc.FSTransformationFetishist = 5;
						return;
					case "FSYouthPreferentialist":
						r.push(`${desc} 热衷于操弄妙龄年轻的奴隶，导致弧城走向 <span class="yellow">adopt Youth Preferentialism.</span>`);
						arc.FSYouthPreferentialist = 5;
						return;
					case "FSMaturityPreferentialist":
						r.push(`${desc} 热衷于与熟女奴隶共度床笫之欢，导致弧城走向 <span class="yellow">adopt Maturity Preferentialism.</span>`);
						arc.FSMaturityPreferentialist = 5;
						return;
					case "FSSlimnessEnthusiast":
						r.push(`${desc} 偏爱身材纤细、孔洞紧致的奴隶，导致方舟城 <span class="yellow">adopt Slimness Enthusiasm.</span>`);
						arc.FSSlimnessEnthusiast = 5;
						return;
					case "FSAssetExpansionist":
						r.push(`${desc} 对胸部非常热衷，越大越好，导致这座生态建筑 <span class="yellow">adopt Asset Expansionism.</span>`);
						arc.FSAssetExpansionist = 5;
						return;
					case "FSPastoralist":
						r.push(`${desc} 沉迷于直接从乳头吮吸母乳，导致弧光城 <span class="yellow">adopt Pastoralism.</span>`);
						arc.FSPastoralist = 5;
						return;
					case "FSPhysicalIdealist":
						r.push(`${desc} 相当热衷于在健身房锻炼，带领生态建筑走向 <span class="yellow">adopt Physical Idealism.</span>`);
						arc.FSPhysicalIdealist = 5;
						return;
					case "FSChattelReligionist":
						r.push(`${desc} 笃信宗教，并有意进行改革，导致弧光城 <span class="yellow">adopt Chattel Religionism.</span>`);
						arc.FSChattelReligionist = 5;
						return;
					case "FSRomanRevivalist":
						r.push(`${desc} 着迷于古罗马历史，引领生态建筑走向 <span class="yellow">adopt Roman Revivalism.</span>`);
						arc.FSRomanRevivalist = 5;
						return;
					case "FSAztecRevivalist":
						r.push(`${desc} 着迷于阿兹特克古代历史，导致弧光城 <span class="yellow">adopt Aztec Revivalism.</span>`);
						arc.FSAztecRevivalist = 5;
						return;
					case "FSEgyptianRevivalist":
						r.push(`${desc} 着迷于古埃及历史，引领生态建筑走向 <span class="yellow">adopt Egyptian Revivalism.</span>`);
						arc.FSEgyptianRevivalist = 5;
						return;
					case "FSEdoRevivalist":
						r.push(`${desc} 着迷于日本历史，引领生态建筑走向 <span class="yellow">adopt Edo Revivalism.</span>`);
						arc.FSEdoRevivalist = 5;
						return;
					case "FSArabianRevivalist":
						r.push(`${desc} 着迷于阿拉伯浪漫主义，引领生态建筑走向 <span class="yellow">adopt Arabian Revivalism.</span>`);
						arc.FSArabianRevivalist = 5;
						return;
					case "FSChineseRevivalist":
						r.push(`${desc} 着迷于中国历史的悠久长卷，引领生态建筑走向 <span class="yellow">adopt Chinese Revivalism.</span>`);
						arc.FSChineseRevivalist = 5;
						return;
					case "FSRepopulationFocus":
						r.push(`${desc} 关心未来，且偏爱看着肚子隆起，使弧顶走向 <span class="yellow">adopt Repopulation Efforts.</span>`);
						arc.FSRepopulationFocus = 5;
						return;
					case "FSRestart":
						r.push(`${desc} 关心未来，并相信他们的精英能做得更好，使弧顶走向 <span class="yellow">adopt Eugenics.</span>`);
						arc.FSRestart = 5;
						return;
					case "FSHedonisticDecadence":
						r.push(`${desc} 痴迷于纵容自己的每一个欲望，使弧顶走向 <span class="yellow">adopt Decadent Hedonism.</span>`);
						arc.FSHedonisticDecadence = 5;
						return;
					case "FSCummunism":
						r.push(`${desc} 痴迷于精液，导致方舟城 <span class="yellow">adopt Cummunism.</span>`);
						arc.FSCummunism = 5;
						return;
					case "FSIncestFetishist":
						r.push(`${desc} 痴迷于自己的亲属，使弧顶走向 <span class="yellow">adopt Incest Fetishism.</span>`);
						arc.FSIncestFetishist = 5;
						return;
					case "FSIntellectualDependency":
						r.push(`${desc} 偏爱没脑子又爱发情的蠢妹，使弧顶走向 <span class="yellow">adopt Intellectual Dependency.</span>`);
						arc.FSIntellectualDependency = 5;
						return;
					case "FSSlaveProfessionalism":
						r.push(`${desc} 痴迷于打造完美奴隶，导致弧光城 <span class="yellow">adopt Slave Professionalism.</span>`);
						arc.FSSlaveProfessionalism = 5;
						return;
					case "FSPetiteAdmiration":
						r.push(`${desc} 迷恋比自己矮小的人，导致方舟城 <span class="yellow">adopt Petite Admiration.</span>`);
						arc.FSPetiteAdmiration = 5;
						return;
					case "FSStatuesqueGlorification":
						r.push(`${desc} 坚信高挑即是美，导致方舟城 <span class="yellow">adopt Statuesque Glorification.</span>`);
						arc.FSStatuesqueGlorification = 5;
						return;
					case "FSNeoImperialist":
						r.push(`${desc} 着迷于古代欧洲君主的漫长统治，带领太空城走向 <span class="yellow">adopt Neo-Imperialism.</span>`);
						arc.FSNeoImperialist = 5;
						return;
					case "FSAntebellumRevivalist":
						r.push(`${desc} 深信美国例外论与战前时代（Antebellum）的浪漫，带领太空城走向 <span class="yellow">adopt Antebellum Revivalism.</span>`);
						arc.FSAntebellumRevivalist = 5;
						return;
				}
			}

			r.push(`Its future is bitterly controversial, and no side is predominant this week. The dissension reduces the arcology's prosperity.`);
			arc.prosperity -= 1;
		}
	}
};
