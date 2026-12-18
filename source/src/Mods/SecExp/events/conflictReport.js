App.Events.conflictReport = function() {
	const commanderIsPC = V.SecExp.war.commander === "PC";
	const allKilled = V.SecExp.war.attacker.losses === V.SecExp.war.attacker.troops;
	const result = V.SecExp.war.result;
	const hasLosses = V.SecExp.war.losses > 0;

	const inBattle = V.SecExp.war.type.includes("Attack");
	const isMajorBattle = inBattle && V.SecExp.war.type.includes("Major");
	const majorBattleMod = !isMajorBattle ? 1 : 2;

	const inRebellion = V.SecExp.war.type.includes("Rebellion");
	const slaveRebellion = V.SecExp.war.type.includes("Slave");
	const type = inBattle ? "battles" : "rebellions";

	// Battles
	let loot = 0;
	let captives;
	const end = (V.SecExp.battles.victoryStreak >= 2 || V.SecExp.battles.lossStreak >= 2) ? `,` : `.`;
	let lostSlaves; // Rebellions

	V.SecExp.war.attacker.losses = Math.trunc(V.SecExp.war.attacker.losses);
	if (V.SecExp.war.attacker.losses > V.SecExp.war.attacker.troops) {
		V.SecExp.war.attacker.losses = V.SecExp.war.attacker.troops;
	}
	V.SecExp.core.totalKills += V.SecExp.war.attacker.losses;
	V.SecExp.war.losses = Math.trunc(V.SecExp.war.losses);
	if (isMajorBattle) {
		V.SecExp.battles.major++;
	}

	const node = new DocumentFragment();
	const r = new SpacedTextAccumulator(node);
	V.SecExp[type][result > 0 ? 'victories' : 'losses']++;
	if ([3, -3, 2, -2].includes(result)) {
		if (inBattle) {
			V.SecExp.battles.lossStreak = (result === 3 ? 0 : V.SecExp.battles.lossStreak++);
			V.SecExp.battles.victoryStreak = (result === -3 ? V.SecExp.battles.victoryStreak++ : 0);
		}
		App.UI.DOM.appendNewElement("h1", node, `${result === 2 || result === -2 ? 'Partial ' : ''}${result > 0 ? 'Victory' : 'Defeat'}!`, ["strong"]);
	} else if (result === -1) {
		App.UI.DOM.appendNewElement("h1", node, `We surrendered`, ["strong"]);
	} else if (result === 0 || result === 1) { // Battles only
		App.UI.DOM.makeElement("h1", `${result > 0 ? 'Successful' : 'Failed'} 贿赂！`, ["strong"]);
	}
	App.UI.DOM.appendNewElement("hr", node);

	r.push(`Today, ${asDateString(V.week, random(0, 7))}, our arcology was`);
	if (inBattle) {
		r.push(`attacked by`);
		if (V.SecExp.war.attacker.type === "raiders") {
			r.push(`一群野蛮的掠夺者，`);
		} else if (V.SecExp.war.attacker.type === "free city") {
			r.push(`一支由竞争自由城雇佣的雇佣兵分队，`);
		} else if (V.SecExp.war.attacker.type === "freedom fighters") {
			r.push(`一群致力于摧毁奴隶制度的自由战士，`);
		} else if (V.SecExp.war.attacker.type === "old world") {
			r.push(`一个怀着不合时宜优越感的旧世界国家，`);
		}
		r.push(`有${num(Math.trunc(V.SecExp.war.attacker.troops))}名壮汉。`);
	} else {
		r.push(`被叛乱之火点燃。来自整座建筑各处的${num(Math.trunc(V.SecExp.war.attacker.troops))}叛军竟敢奋起反抗`);
		if (slaveRebellion) {
			r.push(`反抗他们的主人，以鲜血夺取自由。`);
		} else {
			r.push(`以废黜他们的生态建筑主人。`);
		}
	}

	if (![-1, 0, 1].includes(result)) {
		r.push(`我们的防御部队，共有${num(App.Mods.SecExp.battle.troopCount())}人，`);
		if (inBattle) {
			r.push(`clashed with them`);
			if (V.SecExp.war.terrain === "urban") {
				r.push(`在生态建筑周围旧世界城市的街道上，`);
			} else if (V.SecExp.war.terrain === "rural") {
				r.push(`在自由城周围的乡村土地上，`);
			} else if (V.SecExp.war.terrain === "hills") {
				r.push(`在自由城周围的山丘上，`);
			} else if (V.SecExp.war.terrain === "coast") {
				r.push(`就在自由城外的海岸边，`);
			} else if (V.SecExp.war.terrain === "outskirts") {
				r.push(`就在生态建筑群的墙边，`);
			} else if (V.SecExp.war.terrain === "mountains") {
				r.push(`在俯瞰生态建筑群的山中，`);
			} else if (V.SecExp.war.terrain === "wasteland") {
				r.push(`在自由城领地外的荒原上，`);
			} else if (V.SecExp.war.terrain === "international waters") {
				r.push(`在自由城周围的水域中，`);
			} else if (["a sunken ship", "an underwater cave"].includes(V.SecExp.war.terrain)) {
				r.push(`在自由城附近的<strong>${V.SecExp.war.terrain}</strong>`);
			}
		} else {
			r.push(`与他们逐街作战`);
		}

		if (allKilled) {
			r.push(`彻底歼灭他们的部队，同时承受`);
		} else {
			r.push(`造成${num(V.SecExp.war.attacker.losses)}人伤亡，同时承受`);
		}
		if (V.SecExp.war.losses > 1) {
			r.push(`${num(Math.trunc(V.SecExp.war.losses))}名伤亡`);
		} else {
			r.push(`${V.SecExp.war.losses > 0 ? 'a casualty' : 'zero casualties'}`);
		}
		r.addToLast(`${allKilled ? '' : ' themselves'}.`);
		if (inRebellion) {
			App.Mods.SecExp.slavesDamaged(V.SecExp.war.attacker.losses);
		}

		if (result === 3) {
			if (V.SecExp.war.turns <= 5) {
				r.push(`战斗迅速而一边倒，我们的人轻松阻止了`);
				if (inBattle) {
					if (V.SecExp.war.attacker.type === "raiders") {
						r.push(`杂乱无章的部落徒劳地试图袭击你的生态建筑${end}`);
					} else if (V.SecExp.war.attacker.type === "free city") {
						r.push(`雇佣兵当场毙命${end}`);
					} else if (V.SecExp.war.attacker.type === "freedom fighters") {
						r.push(`自由战士当场毙命${end}`);
					} else if (V.SecExp.war.attacker.type === "old world") {
						r.push(`旧世界士兵当场倒毙${end}`);
					}
				} else {
					r.push(`以几次精准的突击镇压了组织混乱的叛乱。`);
				}
			} else if (V.SecExp.war.turns <= 7) {
				r.push(`战斗很艰难，但最终我们的人阻止了`);
				if (inBattle) {
					if (V.SecExp.war.attacker.type === "raiders") {
						r.push(`混乱的部落试图劫掠你的生态建筑${end}`);
					} else if (V.SecExp.war.attacker.type === "free city") {
						r.push(`奴隶贩子试图削弱你的生态建筑${end}`);
					} else if (V.SecExp.war.attacker.type === "freedom fighters") {
						r.push(`fighters attack${end}`);
					} else if (V.SecExp.war.attacker.type === "old world") {
						r.push(`旧世界的士兵${end}`);
					}
				} else {
					r.push(`一场组织混乱的叛乱，伴有数次精准的袭击。`);
				}
			} else {
				r.push(`战斗漫长而艰难，但我们的人成功阻止了`);
				if (inBattle) {
					if (V.SecExp.war.attacker.type === "raiders") {
						r.push(`${end}的部落突袭队`);
					} else if (V.SecExp.war.attacker.type === "free city") {
						r.push(`自由城市雇佣兵${end}`);
					} else if (V.SecExp.war.attacker.type === "freedom fighters") {
						r.push(`freedom fighters${end}`);
					} else if (V.SecExp.war.attacker.type === "old world") {
						r.push(`旧世界士兵${end}`);
					}
				} else {
					r.push(`在叛乱积蓄起势头之前。`);
				}
			}
			if (inBattle && V.SecExp.battles.victoryStreak >= 2) {
				r.push(`为不断增长的军事胜利清单再添一场胜利。`);
			} else if (inBattle && V.SecExp.battles.lossStreak >= 2) {
				r.push(`终于终结了一连串不幸的失败。`);
			}
		} else if (result === -3) {
			if (V.SecExp.war.turns <= 5) {
				r.push(`这场战斗迅速而一边倒，我们的人被轻易击溃，被`);
				if (inBattle) {
					if (V.SecExp.war.attacker.type === "raiders") {
						r.push(`野蛮的掠夺者部落${end}`);
					} else if (V.SecExp.war.attacker.type === "free city") {
						r.push(`被派来对付我们的雇佣兵老兵被吞噬了${end}`);
					} else if (V.SecExp.war.attacker.type === "freedom fighters") {
						r.push(`自由战士${end}的狂热愤怒`);
					} else if (V.SecExp.war.attacker.type === "old world") {
						r.push(`旧世界军队的纪律${end}`);
					}
				} else {
					r.push(`叛军的猛烈冲锋。`);
				}
			} else if (V.SecExp.war.turns <= 7) {
				r.push(`这场打斗很艰难，最终`);
				if (inBattle) {
					if (V.SecExp.war.attacker.type === "raiders") {
						r.push(`匪徒对我们的人来说实在太难对付了${end}`);
					} else if (V.SecExp.war.attacker.type === "free city") {
						r.push(`事实表明，奴隶贩子对我们的士兵${end}来说太难对付了`);
					} else if (V.SecExp.war.attacker.type === "freedom fighters") {
						r.push(`自由战士对我们的士兵来说太过难以应付${end}`);
					} else if (V.SecExp.war.attacker.type === "old world") {
						r.push(`旧世界对我们的士兵${end}来说太过难以应付`);
					}
				} else {
					r.push(`叛军对我们的士兵来说太难对付了。`);
				}
			} else {
				r.push(`战斗漫长而艰难，但尽管他们英勇无畏，`);
				if (inBattle) {
					if (V.SecExp.war.attacker.type === "raiders") {
						r.push(`部落对我们的士兵${end}来说太过强大`);
					} else if (V.SecExp.war.attacker.type === "free city") {
						r.push(`雇佣奴隶贩子对我们的手下来说太过强大${end}`);
					} else if (V.SecExp.war.attacker.type === "freedom fighters") {
						r.push(`自由战士的怒火对我们的士兵${end}而言太过猛烈`);
					} else if (V.SecExp.war.attacker.type === "old world") {
						r.push(`旧世界的部队对我们的士兵来说太过强大了${end}`);
					}
				} else {
					r.push(`叛军对我们的士兵来说太强大了。`);
				}
			}
			if (inBattle && V.SecExp.battles.victoryStreak >= 2) {
				r.push(`从而打断了一连串的军事胜利。`);
			} else if (inBattle && V.SecExp.battles.lossStreak >= 2) {
				r.push(`印证了我们武装部队近来收集到的一长串失败。`);
			}
		} else if (result === 2) {
			r.push(`战斗漫长而艰苦，但最终我们的人成功${inBattle ? 'repel the' : 'stop the revolt'}`);
			if (V.SecExp.war.attacker.type === "raiders") {
				r.push(`raiders`);
			} else if (V.SecExp.war.attacker.type === "free city") {
				r.push(`mercenaries`);
			} else if (V.SecExp.war.attacker.type === "freedom fighters") {
				r.push(`freedom fighters`);
			} else if (V.SecExp.war.attacker.type === "old world") {
				r.push(`old world soldiers`);
			}
			r.addToLast(`, though not without difficulty.`);
		} else if (result === -2) {
			r.push(`战斗漫长而艰难。我们的士兵最终不得不屈服于`);
			if (inBattle) {
				if (V.SecExp.war.attacker.type === "raiders") {
					r.push(`horde of raiders`);
				} else if (V.SecExp.war.attacker.type === "free city") {
					r.push(`slavers`);
				} else if (V.SecExp.war.attacker.type === "freedom fighters") {
					r.push(`freedom fighters`);
				} else if (V.SecExp.war.attacker.type === "old world") {
					r.push(`old world soldiers`);
				}
			} else {
				r.push(`rebels`);
			}
			r.addToLast(`，幸运的是，他们未能利用这场胜利。`);
		}

		if (inRebellion && V.SecExp.rebellions.sfArmor) {
			r.push(`由于穿着${V.SF.Lower}的战斗装甲服，更多单位得以幸存。`);
		}
		r.toParagraph();

		// Effects
		if (result === 3 || result === 2) {
			r.push(` 多亏你的胜利，你的 `, App.UI.DOM.makeElement("span", `reputation`, ["green"]), ` and `, App.UI.DOM.makeElement("span", `authority`, ["darkviolet"]), `${result === 2 ? 'slightly' : ''} increased.`);
			if (inRebellion) {
				App.UI.DOM.appendNewElement("div", node, `许多反抗的 ${slaveRebellion ? 'slaves' : 'citizens'} 被 ${slaveRebellion ? 're' : ''}捕获并受到惩罚${slaveRebellion ? '' : ', many others enslaved'}。`);
				App.UI.DOM.appendNewElement("div", node, `煽动者在持续近三天的公开审判中被逐一处决。`);
				V[slaveRebellion ? "NPCSlaves" : "lowerClass"] -= random(10, 30);
				repX((result === 3 ? random(800, 1000) : random(600, 180)), "war");
				App.Mods.SecExp.authorityX(result === 3 ? random(800, 1000) : random(600, 800));
			} else {
				if (result === 3) {
					captives = (V.SecExp.war.attacker.troops - V.SecExp.war.attacker.losses) * 0.1 * random(1, 3);
					r.push("你还成功俘获了");
					if (V.SecExp.war.attacker.troops - V.SecExp.war.attacker.losses <= 50) {
						r.push(`a small amount`);
					} else if (V.SecExp.war.attacker.troops - V.SecExp.war.attacker.losses <= 100) {
						r.push(`an healthy group`);
					} else if (V.SecExp.war.attacker.troops - V.SecExp.war.attacker.losses <= 150) {
						r.push(`a big group`);
					} else if (V.SecExp.war.attacker.troops - V.SecExp.war.attacker.losses <= 200) {
						r.push(`a huge group`);
					} else if (V.SecExp.war.attacker.troops - V.SecExp.war.attacker.losses > 200) {
						r.push(`a great amount`);
					}
					r.push(`袭击者的，以及他们的一些装备，`);
				} else {
					r.push("我们的人没能俘获任何战斗人员，不过在敌人匆忙撤退时缴获了一些装备，");
				}
				if (V.SecExp.war.attacker.type === "raiders") {
					repX((result === 3 ? 4000 : 1000) * majorBattleMod, "war");
					App.Mods.SecExp.authorityX((result === 3 ? 800 : 200) * majorBattleMod);
				} else if (V.SecExp.war.attacker.type === "free city") {
					repX((result === 3 ? 6000 : 1500) * majorBattleMod, "war");
					App.Mods.SecExp.authorityX((result === 3 ? 1200 : 300) * majorBattleMod);
				} else if (V.SecExp.war.attacker.type === "freedom fighters") {
					repX((result === 3 ? 7500 : 2000) * majorBattleMod, "war");
					App.Mods.SecExp.authorityX((result === 3 ? 1500 : 450) * majorBattleMod);
				} else if (V.SecExp.war.attacker.type === "old world") {
					repX((result === 3 ? 8000 : 2100) * majorBattleMod, "war");
					App.Mods.SecExp.authorityX((result === 3 ? 1600 : 500) * majorBattleMod);
				}
				r.push(`一旦售出便产生了`);
				if (V.SecExp.war.attacker.equip === 0) {
					r.push(`<span class="yellowgreen">一笔${result === 3 ? 'small amount' : 'bit'}现金。</span>`);
					loot += (result === 3 ? 1000 : 500) * majorBattleMod;
				} else if (V.SecExp.war.attacker.equip === 1) {
					r.push(`<span class="yellowgreen">一笔${result === 3 ? 'moderate' : 'small'}数额的现金。</span>`);
					loot += (result === 3 ? 5000 : 2500) * majorBattleMod;
				} else if (V.SecExp.war.attacker.equip === 2) {
					r.push(`<span class="yellowgreen">一笔${result === 3 ? 'good' : 'moderate'}数额的现金。</span>`);
					loot += (result === 3 ? 10000 : 5000) * majorBattleMod;
				} else if (V.SecExp.war.attacker.equip === 3) {
					r.push(`<span class="yellowgreen">一笔${result === 3 ? 'great' : 'good'}数额的现金。</span>`);
					loot += (result === 3 ? 15000 : 7500) * majorBattleMod;
				} else if (V.SecExp.war.attacker.equip === 4) {
					r.push(`<span class="yellowgreen">${result === 3 ? 'wealth worthy of the mightiest warlord' : 'a great amount of cash'}.</span>`);
					loot += (result === 3 ? 20000 : 10000) * majorBattleMod;
				}
				if (V.SecExp.edicts.defense.privilege.mercSoldier === 1 && App.Mods.SecExp.battle.deployedUnits('mercs') >= 1) {
					r.push(`部分战利品被分发给你的雇佣兵。`);
					if (result === 3) {
						captives = Math.trunc(captives * 0.6);
					}
					loot = Math.trunc(loot * 0.6);
				}
				cashX(loot, "war");
				r.toParagraph();
				if (result === 3) {
					r.push(`城市受到的破坏<span class="red">有限，</span>重建不需要太多工夫。极少有市民或奴隶卷入战斗，丧命者更少，从而保全了生态建筑的繁荣。`);
				} else {
					r.push(`基础设施的损坏<span class="yellow">几乎不存在，</span>只需要一点零花钱就能让建筑恢复正常。居民也报告说几乎没有受伤，因此生态建筑群的繁荣并未受损。`);
				}
				r.push(`${IncreasePCSkills('engineering', 0.1)}`);
				cashX(forceNeg((result === 3 ? 1000 : 2000) * majorBattleMod), "war");
				if (result === 3) {
					if (V.SecExp.battles.victoryStreak >= 3) {
						r.push(`看起来，你战胜不断袭来的威胁，<span class="green">对生态建筑的繁荣产生了积极影响，</span>这归功于你的领导所提供的安全保障。`);
						V.arcologies[0].prosperity += 5 * majorBattleMod;
					}
				} else {
					V.lowerClass -= random(10) * majorBattleMod;
					App.Mods.SecExp.slavesDamaged(random(20) * majorBattleMod);
				}
				r.toParagraph();
			}
			if (V.maximumRep < 30000) {
				V.maximumRep += (result === 3 ? 1000 : 500);
			}
		} else if (result === -3 || result === -2) {
			r.push(`由于你的失败，你的`, App.UI.DOM.makeElement("span", `reputation`, ["red"]), `and`, App.UI.DOM.makeElement("span", `authority`, ["red"]), `decreased.`);
			if (inRebellion) {
				if (slaveRebellion) {
					r.push(`战斗结束后，大多数造反的奴隶成功逃脱，而另一些则在生态建筑里逗留数日，洗劫并追猎他们从前的主人。这座生态建筑将在很长时间里留下这一天的伤疤。`);
					V.lowerClass -= (result === -3 ? random(50, 100) : random(40, 80));
					lostSlaves = Math.trunc((V.SecExp.war.attacker.troops - V.SecExp.war.attacker.losses) * 0.8);
					App.Mods.SecExp.slavesDamaged(lostSlaves);
				} else {
					r.push(`战斗结束后，大多数叛乱市民在生态建筑中滞留数日，洗劫并搜寻他们曾经的生态建筑。我们将长久承受这一天的伤痕。`);
					V.lowerClass -= Math.trunc((V.SecExp.war.attacker.troops - V.SecExp.war.attacker.losses) * 0.6);
				}
				repX((result === -3 ? random(-800, -1000) : random(-600, -800)), "war");
				App.Mods.SecExp.authorityX(result === -3 ? random(-800, -1000) : random(-600, -800));
			} else {
				if (result === -3) {
					r.push("显然，你的部队没能俘获任何人或任何东西。");
					r.toParagraph();

					r.push(`在战后的劫掠中，<span class="red">生态建筑遭受了严重破坏，</span>修复它需要花费相当多的现金。关于<span class="red">市民或奴隶死亡或失踪</span>的报告在战败后的几天里淹没了你的办公室。`);
					if (V.SecExp.battles.lossStreak >= 3) {
						r.push(`这只会证实许多人的担忧：<span class="red">你的生态建筑并不安全</span>，显然他们的生意在别处会更好。`);
						V.arcologies[0].prosperity -= 5 * majorBattleMod;
					}
				} else {
					r.push(`这是一场惜败，但无论如何，你的<span class="red">声望</span>和<span class="red">权威</span>略有下降。`);
					r.push("你的部队没能俘获任何人或任何东西。");
					r.toParagraph();

					r.push(`敌人没有足够的力量长期袭击生态建筑，但<span class="red">生态建筑仍遭受了一些损坏，</span>修复这些损坏需要花费一笔不小的现金。一些市民和奴隶不幸中枪身亡。`);
					r.push(`一些企业遭受重创，略微影响了生态建筑的繁荣。`);
				}
				r.push(`${IncreasePCSkills('engineering', 0.1)}`);
				r.toParagraph();
				if (V.SecExp.war.attacker.type === "raiders") {
					repX(forceNeg((result === -3 ? 400 : 40) * majorBattleMod), "war");
					App.Mods.SecExp.authorityX((result === -3 ? -400 : -40) * majorBattleMod);
				} else if (V.SecExp.war.attacker.type === "free city") {
					repX(forceNeg((result === -3 ? 600 : 60) * majorBattleMod), "war");
					App.Mods.SecExp.authorityX((result === -3 ? -600 : -60) * majorBattleMod);
				} else if (V.SecExp.war.attacker.type === "freedom fighters") {
					repX(forceNeg((result === -3 ? 750 : 75) * majorBattleMod), "war");
					App.Mods.SecExp.authorityX((result === -3 ? -750 : -75) * majorBattleMod);
				} else if (V.SecExp.war.attacker.type === "old world") {
					repX(forceNeg((result === -3 ? 800 : 80) * majorBattleMod), "war");
					App.Mods.SecExp.authorityX((result === -3 ? -800 : -80) * majorBattleMod);
				}

				cashX(forceNeg((result === -3 ? 5000 : 3000) * majorBattleMod), "war");
				if (V.week <= 30) {
					V.lowerClass -= random(result === -3 ? 100 : 50) * majorBattleMod;
					App.Mods.SecExp.slavesDamaged(random(result === -3 ? 150 : 75) * majorBattleMod);
					V.arcologies[0].prosperity -= random(result === -3 ? 5 : 2) * majorBattleMod;
				} else if (V.week <= 60) {
					V.lowerClass -= random(result === -3 ? 120 : 60) * majorBattleMod;
					App.Mods.SecExp.slavesDamaged(random(result === -3 ? 170 : 85) * majorBattleMod);
					V.arcologies[0].prosperity -= random(result === -3 ? 10 : 5) * majorBattleMod;
				} else if (V.week <= 90) {
					V.lowerClass -= random(result === -3 ? 140 : 70) * majorBattleMod;
					App.Mods.SecExp.slavesDamaged(random(result === -3 ? 190 : 95) * majorBattleMod);
					V.arcologies[0].prosperity -= random(result === -3 ? 15 : 7) * majorBattleMod;
				} else if (V.week <= 120) {
					V.lowerClass -= random(result === -3 ? 160 : 80) * majorBattleMod;
					App.Mods.SecExp.slavesDamaged(random(result === -3 ? 210 : 105) * majorBattleMod);
					V.arcologies[0].prosperity -= random(result === -3 ? 20 : 10) * majorBattleMod;
				} else {
					V.lowerClass -= random(result === -3 ? 180 : 90) * majorBattleMod;
					App.Mods.SecExp.slavesDamaged(random(result === -3 ? 230 : 115) * majorBattleMod);
					V.arcologies[0].prosperity -= random(result === -3 ? 25 : 12) * majorBattleMod;
				}
			}
		}

		if (inRebellion) {
			if (V.SecExp.war.engageRule === 0) {
				r.push(`由于你命令部队将武器限制为低口径或非致命武器，生态建筑报告仅有`);
				r.push(`<span class="red">轻微损伤。</span>`);
				r.push(`大多数公民和未卷入的奴隶安然无恙，不过平民之间的一些伤亡不可避免。`);
				r.push(`少数商家遭到抢劫和焚烧，但损失相当有限。`);
				r.push(setRepairTime("arc", 3, 1500));
				if (V.week <= 30) {
					arcologyEffects(40, 65, 2);
				} else if (V.week <= 60) {
					arcologyEffects(50, 75, 5);
				} else if (V.week <= 90) {
					arcologyEffects(60, 85, 7);
				} else if (V.week <= 120) {
					arcologyEffects(70, 95, 10);
				} else {
					arcologyEffects(80, 105, 12);
				}
			} else if (V.SecExp.war.engageRule === 1) {
				r.push(`你命令你的部队将武器限制为非重型、非爆炸性，因此生态建筑报告了`);
				r.push(`<span class="red">中度损伤。</span>`);
				r.push(`大多数市民和未参与的奴隶安然无恙或仅受轻伤，但许多人未能幸免。遗憾的是，平民之间的伤亡无法避免。`);
				r.push(`少数商家遭到抢劫和焚烧，但损失相当有限。`);
				r.push(setRepairTime("arc", 5, 2000));
				if (V.week <= 30) {
					arcologyEffects(60, 85, 4);
				} else if (V.week <= 60) {
					arcologyEffects(70, 95, 7);
				} else if (V.week <= 90) {
					arcologyEffects(80, 105, 9);
				} else if (V.week <= 120) {
					arcologyEffects(90, 115, 12);
				} else {
					arcologyEffects(100, 125, 14);
				}
			} else if (V.SecExp.war.engageRule === 2) {
				r.push(`由于你未对部队应使用的武器施加任何限制，穹顶城报告`);
				r.push(`<span class="red">严重损伤。</span>`);
				r.push(`据报道，许多公民和未卷入其中的奴隶死亡或失踪。平民之间的伤亡不可避免。`);
				r.push(`许多商铺在战斗中被毁，或因战斗本身，或因火势失控蔓延数小时，或因趁乱抢劫者。`);
				r.push(setRepairTime("arc", 7, 3000));
				if (V.week <= 30) {
					arcologyEffects(100, 150, 5);
				} else if (V.week <= 60) {
					arcologyEffects(120, 170, 10);
				} else if (V.week <= 90) {
					arcologyEffects(140, 190, 15);
				} else if (V.week <= 120) {
					arcologyEffects(160, 210, 20);
				} else {
					arcologyEffects(180, 230, 25);
				}
			} else {
				r.push(`得益于你的专家研发的先进防暴武器，叛军大多被制服或杀死，使用的是`);
				r.push(`<span class="yellow">对生态建筑</span>及其居民几乎没有附带损害。`);
				r.push(`少数商铺遭到抢劫，但损失非常有限。`);
				r.push(setRepairTime("arc", 2, 1000));
				if (V.week <= 30) {
					arcologyEffects(20, 45, 2);
				} else if (V.week <= 60) {
					arcologyEffects(30, 55, 4);
				} else if (V.week <= 90) {
					arcologyEffects(40, 65, 6);
				} else if (V.week <= 120) {
					arcologyEffects(50, 75, 8);
				} else {
					arcologyEffects(60, 85, 10);
				}
			}
			r.toParagraph();

			if (!V.SecExp.war.reactorDefense) {
				if (random(1, 100) <= (75 - ((V.SecExp.buildings.riotCenter ? V.SecExp.buildings.riotCenter.fort.reactor : 0) * 25))) {
					r.push(`不幸的是，在战斗中，一群奴隶潜入反应堆复合体并破坏了它，导致大规模电力波动和停电。`);
					r.push(`修复损坏将花费<span class="red">时间和金钱。</span>`);
					r.push(setRepairTime("reactor", (V.SecExp.buildings.riotCenter ? V.SecExp.buildings.riotCenter.fort.reactor : 0)));
				} else {
					r.push(`虽然反应堆没有驻军防守、处于不设防状态，但没有人试图破坏。希望我们能一直这么幸运。`);
				}
			} else {
				r.push(`被派往反应堆的守备队保护它免遭叛军多次实施的破坏行动。`);
			}
			r.toParagraph();

			if (!V.SecExp.war.waterwayDefense) {
				if (random(1, 100) <= (75 - ((V.SecExp.buildings.riotCenter ? V.SecExp.buildings.riotCenter.fort.waterway : 0) * 25))) {
					r.push(`不幸的是，在战斗期间，一群奴隶潜入了水管理综合设施并对其进行了破坏，导致整个生态建筑群出现大量漏水，供水量严重受限。`);
					r.push(`修复损坏将花费<span class="red">时间和金钱。</span>`);
					r.push(setRepairTime("waterway", (V.SecExp.buildings.riotCenter ? V.SecExp.buildings.riotCenter.fort.waterway : 0)));
				} else {
					r.push(`尽管水务管理综合体在没有驻军的情况下毫无防御，却没有人试图破坏。希望我们总能这么幸运。`);
				}
			} else {
				r.push(`派驻水管理综合设施的守备队保护了它，使叛军的破坏企图未能得逞。`);
			}
			r.toParagraph();

			if (!V.SecExp.war.assistantDefense) {
				if (random(1, 100) <= (75 - ((V.SecExp.buildings.riotCenter ? V.SecExp.buildings.riotCenter.fort.assistant : 0) * 25))) {
					r.push(`不幸的是，在战斗中，一群奴隶潜入了存放${V.assistant.name}主机的设施并将其破坏。没有了人工智能，这座生态建筑将几乎无法管理。`);
					r.push(`修复损坏将花费<span class="red">时间和金钱。</span>`);
					r.push(setRepairTime("assistant", (V.SecExp.buildings.riotCenter ? V.SecExp.buildings.riotCenter.fort.assistant : 0)));
				} else {
					r.push(`虽然${V.assistant.name}的主机在没有驻军的情况下毫无防备，但并没有人试图进行破坏。希望我们永远都能这么幸运。`);
				}
			} else {
				r.push(`派驻在容纳${V.assistant.name}主机的设施中的守备部队阻止了任何破坏企图。`);
			}
			r.toParagraph();

			if (V.SecExp.war.penthouseDefense && V.BodyguardID !== 0) {
				r.push(`被派往顶层公寓的守备队与你忠诚的保镖一起，轻松阻止了所有针对顶层公寓的袭击。`);
			} else {
				if (random(1, 100) <= 75) {
					r.push(`战斗期间，一群奴隶袭击了顶层公寓。`);
					if (S.Bodyguard) {
						r.push(`你的保镖${S.Bodyguard.slaveName}坚强地抵御了猛烈的攻击。`);
					} else if (V.SecExp.war.penthouseDefense) {
						r.push(`守军顶住了猛烈的进攻。`);
					} else {
						r.push(`孤立无援之际，你依然坚强地抵御了猛烈的攻击。`);
					}
					["PC", "Concubine", "Bodyguard"].forEach(c => r.push(checkWoundStatus(c)));
					r.push(`<span class="red">结构的损坏将</span>导致高昂的修复费用。`);
					r.push(IncreasePCSkills('engineering', 0.1));
					cashX(-2000, "war");
				} else {
					if (!V.SecExp.war.penthouseDefense) {
						r.push(`虽然顶层公寓没有留下规模可观的守军，但也没有遭到危险的袭击。希望我们总能这么幸运。`);
					} else {
						r.push(`顶层公寓没有遭到大规模袭击。希望我们一直这么走运。`);
					}
				}
			}
			r.toParagraph();
		}
		V.lowerClass = Math.max(V.lowerClass, 0);
		V.NPCSlaves = Math.max(V.NPCSlaves, 0);

		if (inBattle) { // tactics
			App.Events.addParagraph(node, App.Mods.SecExp.commanderEffectiveness("report"));

			r.push(`${commanderIsPC ? '你' : 'Your commander'} 选择雇用`);
			if (V.SecExp.war.chosenTactic === "Bait and Bleed") {
				r.push(`“诱敌消耗”战术，或依靠快速攻击和骚扰来使敌人疲惫受伤，直到其投降。`);
			} else if (V.SecExp.war.chosenTactic === "Guerrilla") {
				r.push(`"游击"战术，或依靠潜行、地形知识和诡计来削弱并最终摧毁敌人。`);
			} else if (V.SecExp.war.chosenTactic === "Choke Points") {
				r.push(`“咽喉要道”战术，或大量使用设防或高度防御的阵地来减缓并最终阻止敌人。`);
			} else if (V.SecExp.war.chosenTactic === "Interior Lines") {
				r.push(`“内线”战术，或利用防御方较短的战线迅速脱离接触，并在需要的时间和地点集中兵力。`);
			} else if (V.SecExp.war.chosenTactic === "Pincer Maneuver") {
				r.push(`“钳形攻势”战术，或试图通过佯装中央前线崩溃来包围敌人。`);
			} else if (V.SecExp.war.chosenTactic === "Defense In Depth") {
				r.push(`“纵深防御”战术，或依靠机动性脱离接触，并通过攻击过度伸展的敌军新暴露的侧翼来加以利用。`);
			} else if (V.SecExp.war.chosenTactic === "Blitzkrieg") {
				r.push(`“闪电战”战术，或以猛烈而集中的装甲突击粉碎敌军前线。`);
			} else if (V.SecExp.war.chosenTactic === "Human Wave") {
				r.push(`"人海"战术，或用人海步兵冲击压倒敌军。`);
			}
			if (V.SecExp.war.terrain === "urban") {
				if (V.SecExp.war.chosenTactic === "Bait and Bleed") {
					r.push(`城市地形与诱敌消耗战术配合得很好，从狭窄街道和空置建筑的安全处慢慢削弱敌军。`);
				} else if (V.SecExp.war.chosenTactic === "Guerrilla") {
					r.push(`城市地形与游击战术相得益彰，你的人员能借助狭窄街道和空置建筑的安全掩护，不断瓦解敌人的决心。`);
				} else if (V.SecExp.war.chosenTactic === "Choke Points") {
					r.push(`城市环境提供了许多机会，可以固守阵地、遏制敌军攻势的势头，同时让你的士兵处于相对安全之中。`);
				} else if (V.SecExp.war.chosenTactic === "Interior Lines") {
					r.push(`虽然城市环境提供了许多极佳的防御阵地，但它会限制移动，从而削弱利用内线作战的优势。`);
				} else if (V.SecExp.war.chosenTactic === "Pincer Maneuver") {
					r.push(`城市地形不允许大范围机动，你的部队试图包围袭击者的行动大多未能成功。`);
				} else if (V.SecExp.war.chosenTactic === "Defense In Depth") {
					r.push(`城市环境虽然提供许多防御阵地，但也限制机动性，从而限制了纵深防御战术的优势。`);
				} else if (V.SecExp.war.chosenTactic === "Blitzkrieg") {
					r.push(`城市地形难以通行，使你部队的闪电突袭未能成功。`);
				} else if (V.SecExp.war.chosenTactic === "Human Wave") {
					r.push(`城市地形对防御者极为有利，你的人员在大规模强攻敌方阵地时会处于极大劣势。`);
				}
			} else if (V.SecExp.war.terrain === "rural") {
				if (V.SecExp.war.chosenTactic === "Bait and Bleed") {
					r.push(`乡村地区的开阔地形不太适合诱饵消耗战术，使你的人员更难取得战术优势。`);
				} else if (V.SecExp.war.chosenTactic === "Guerrilla") {
					r.push(`乡村地区的开阔地形没有太多藏身之处，使你的人员更难有效开展游击行动。`);
				} else if (V.SecExp.war.chosenTactic === "Choke Points") {
					r.push(`乡村地区的开阔地形没有多少天然咽喉要道，使你的部队难以将敌人引向防御严密的阵地。`);
				} else if (V.SecExp.war.chosenTactic === "Interior Lines") {
					r.push(`开阔地形让你的部下能够轻松利用防御方优越的机动性，出色地运用内线打击要害。`);
				} else if (V.SecExp.war.chosenTactic === "Pincer Maneuver") {
					r.push(`开阔地形让你的士兵拥有极佳的机动性，使他们能轻松就位实施包围。`);
				} else if (V.SecExp.war.chosenTactic === "Defense In Depth") {
					r.push(`开阔地形赋予你的部下极强的机动性，使他们能够利用敌人过度延伸的攻势，并在关键的时间与地点集中兵力。`);
				} else if (V.SecExp.war.chosenTactic === "Blitzkrieg") {
					r.push(`开阔地形让你的士兵拥有极佳的机动性，更容易实施集中的闪电突击。`);
				} else if (V.SecExp.war.chosenTactic === "Human Wave") {
					r.push(`开阔的地形为你的手下提供了极佳的机动性，使他们更容易以大规模突击压制敌人。`);
				}
			} else if (V.SecExp.war.terrain === "hills") {
				if (V.SecExp.war.chosenTactic === "Bait and Bleed") {
					r.push(`虽然丘陵提供了一定的保护，但也让机动变得更加困难；诱敌消耗战术在这里不会100%有效。`);
				} else if (V.SecExp.war.chosenTactic === "Guerrilla") {
					r.push(`丘陵为你的部队和敌人的部队都提供了掩护，使你手下的人更难有效地实施游击袭击。`);
				} else if (V.SecExp.war.chosenTactic === "Choke Points") {
					r.push(`虽然丘陵不如山脉那样易守，但它们提供了许多机会，可将敌人引向防御坚固的咽喉要道。`);
				} else if (V.SecExp.war.chosenTactic === "Interior Lines") {
					r.push(`在山地有限的机动性妨碍了你的部队利用防御方因内线而获得的更强机动性。`);
				} else if (V.SecExp.war.chosenTactic === "Pincer Maneuver") {
					r.push(`山地导致行动受限是一把双刃剑，但也让你的手下有不错的机会实施包围。`);
				} else if (V.SecExp.war.chosenTactic === "Defense In Depth") {
					r.push(`在山地有限的机动性妨碍了你的部队运用弹性防御战术的能力。`);
				} else if (V.SecExp.war.chosenTactic === "Blitzkrieg") {
					r.push(`丘陵地带有限的机动性妨碍了部队组织闪电打击的能力。`);
				} else if (V.SecExp.war.chosenTactic === "Human Wave") {
					r.push(`丘陵的防御优势使大规模强攻更难取胜。`);
				}
			} else if (V.SecExp.war.terrain === "coast") {
				if (V.SecExp.war.chosenTactic === "Bait and Bleed") {
					r.push(`在海岸上，几乎没有足够的空间和掩护来有效运用诱饵消耗战术。`);
				} else if (V.SecExp.war.chosenTactic === "Guerrilla") {
					r.push(`在海岸上，空间和掩护都很缺乏，难以有效运用游击战术。`);
				} else if (V.SecExp.war.chosenTactic === "Choke Points") {
					r.push(`即使在最好的情况下，两栖攻击也很困难；防御方可以很轻松地将敌人引导向其关键防御阵地。`);
				} else if (V.SecExp.war.chosenTactic === "Interior Lines") {
					r.push(`虽然在水陆两栖登陆中，机动性并非防御方的最佳武器，但利用内线仍能为你的部队带来一些优势。`);
				} else if (V.SecExp.war.chosenTactic === "Pincer Maneuver") {
					r.push(`试图包抄登陆小队并非最佳行动方案，但也不是最糟的。`);
				} else if (V.SecExp.war.chosenTactic === "Defense In Depth") {
					r.push(`在两栖攻击中，敌人很容易过度延伸，因此纵深防御战术相当有效。`);
				} else if (V.SecExp.war.chosenTactic === "Blitzkrieg") {
					r.push(`崎岖受限的地形不太适合闪电袭击，但敌人岌岌可危的处境仍让你的机动部队拥有战术优势。`);
				} else if (V.SecExp.war.chosenTactic === "Human Wave") {
					r.push(`崎岖受限的地形不利于大规模进攻，但敌人岌岌可危的处境仍使你的部队拥有战术优势。`);
				}
			} else if (V.SecExp.war.terrain === "outskirts") {
				if (V.SecExp.war.chosenTactic === "Bait and Bleed") {
					r.push(`仅在生态建筑城墙下作战，无法进行诱敌消耗战术所需的部队动态重新部署。`);
				} else if (V.SecExp.war.chosenTactic === "Guerrilla") {
					r.push(`在生态建筑城墙正下方作战，无法进行游击战术所需的部队动态重新部署。`);
				} else if (V.SecExp.war.chosenTactic === "Choke Points") {
					r.push(`生态建筑本身雄伟的结构提供了大量机会来建立设防的咽喉要道，以此粉碎敌人的进攻。`);
				} else if (V.SecExp.war.chosenTactic === "Interior Lines") {
					r.push(`虽然拱城靠近战场是一种优势，但它确实限制了机动性，降低了内线战术的整体效果。`);
				} else if (V.SecExp.war.chosenTactic === "Pincer Maneuver") {
					r.push(`虽然生态建筑位于战场附近是一大优势，但它确实限制了机动性，降低了形成有效包围的可能性。`);
				} else if (V.SecExp.war.chosenTactic === "Defense In Depth") {
					r.push(`巨型生态建筑靠近战场意味着你的部队可用的机动选择有限，他们仍需保卫该建筑，这使得纵深防御战术不那么有效。`);
				} else if (V.SecExp.war.chosenTactic === "Blitzkrieg") {
					r.push(`虽然突袭或许能让生态城完全免于卷入，但如此靠近这座宏伟建筑确实限制了机动性，也因此削弱了闪电打击的冲势。`);
				} else if (V.SecExp.war.chosenTactic === "Human Wave") {
					r.push(`虽然进攻或许能让生态城完全免于卷入，但如此靠近这座宏伟建筑确实限制了机动性，也因此削弱了大规模进攻的势头。`);
				}
			} else if (V.SecExp.war.terrain === "mountains") {
				if (V.SecExp.war.chosenTactic === "Bait and Bleed") {
					r.push(`山地虽然提供极好的防护，但也限制了机动性；诱敌消耗战术在这里不会那么有效。`);
				} else if (V.SecExp.war.chosenTactic === "Guerrilla") {
					r.push(`山区提供了许多绝佳的藏身点和防御阵地，使游击战术非常有效。`);
				} else if (V.SecExp.war.chosenTactic === "Choke Points") {
					r.push(`山区提供了大量机会修建坚固的防御阵地，借此粉碎敌人的进攻。`);
				} else if (V.SecExp.war.chosenTactic === "Interior Lines") {
					r.push(`虽然崎岖地形会妨碍机动，但山脉提供的防御优势抵消了其负面影响。`);
				} else if (V.SecExp.war.chosenTactic === "Pincer Maneuver") {
					r.push(`崎岖地形使机动变得复杂；你的手下在这种环境中很难实施有效的包围。`);
				} else if (V.SecExp.war.chosenTactic === "Defense In Depth") {
					r.push(`虽然机动性受限，但防御阵地充足；你的手下无法充分利用过度延伸的进攻，却能更好地抵御这类进攻。`);
				} else if (V.SecExp.war.chosenTactic === "Blitzkrieg") {
					r.push(`崎岖地形使机动变得复杂；你的部下在这种环境中很难成功实施有效的闪电打击。`);
				} else if (V.SecExp.war.chosenTactic === "Human Wave") {
					r.push(`崎岖地形使机动变得复杂；你的部下在这种环境中很难成功实施有效的大规模强攻。`);
				}
			} else if (V.SecExp.war.terrain === "wasteland") {
				if (V.SecExp.war.chosenTactic === "Bait and Bleed") {
					r.push(`荒地大多是开阔地形，但有足够多的藏身之处，使诱敌消耗战术相当有效。`);
				} else if (V.SecExp.war.chosenTactic === "Guerrilla") {
					r.push(`尽管废土大多是开阔地形，但仍有足够多的藏身之处，使游击战术能够有效发挥作用。`);
				} else if (V.SecExp.war.chosenTactic === "Choke Points") {
					r.push(`荒原大多是开阔地形；你的人很难建立起有效的防御阵地。`);
				} else if (V.SecExp.war.chosenTactic === "Interior Lines") {
					r.push(`废土虽然崎岖，但大多是开阔地形，你的人可以最大限度地发挥守方的机动优势。`);
				} else if (V.SecExp.war.chosenTactic === "Pincer Maneuver") {
					r.push(`荒原虽然崎岖，但大多是开阔地形；你的人可以在这里布置有效的包围。`);
				} else if (V.SecExp.war.chosenTactic === "Defense In Depth") {
					r.push(`荒地虽然崎岖，但大多是开阔地形，使你的人员能够自由机动，利用过度伸展的敌人。`);
				} else if (V.SecExp.war.chosenTactic === "Blitzkrieg") {
					r.push(`荒地虽然崎岖，但大多是开阔地形，你的人能够发动有效的闪电袭击。`);
				} else if (V.SecExp.war.chosenTactic === "Human Wave") {
					r.push(`荒地虽然崎岖，但大多是开阔地形，你的人能够发动有效的大规模强攻。`);
				}
			} else if (V.SecExp.war.terrain === "international waters") {
				if (V.SecExp.war.chosenTactic === "Bait and Bleed") {
					r.push(`国际水域的开阔地形不太适合诱饵消耗战术，使你的人员更难取得战术优势。`);
				} else if (V.SecExp.war.chosenTactic === "Guerrilla") {
					r.push(`国际水域的开阔地形没有太多藏身之处，使你的人员更难有效开展游击行动。`);
				} else if (V.SecExp.war.chosenTactic === "Choke Points") {
					r.push(`国际水域的开阔地形没有多少天然咽喉要道，使你的部队难以将敌人引向防御严密的阵地。`);
				} else if (V.SecExp.war.chosenTactic === "Interior Lines") {
					r.push(`开阔地形让你的部下能够轻松利用防御方优越的机动性，出色地运用内线打击要害。`);
				} else if (V.SecExp.war.chosenTactic === "Pincer Maneuver") {
					r.push(`开阔地形让你的士兵拥有极佳的机动性，使他们能轻松就位实施包围。`);
				} else if (V.SecExp.war.chosenTactic === "Defense In Depth") {
					r.push(`开阔地形赋予你的部下极强的机动性，使他们能够利用敌人过度延伸的攻势，并在关键的时间与地点集中兵力。`);
				} else if (V.SecExp.war.chosenTactic === "Blitzkrieg") {
					r.push(`开阔地形让你的士兵拥有极佳的机动性，更容易实施集中的闪电突击。`);
				} else if (V.SecExp.war.chosenTactic === "Human Wave") {
					r.push(`开阔的地形为你的手下提供了极佳的机动性，使他们更容易以大规模突击压制敌人。`);
				}
			} else if (V.SecExp.war.terrain === "an underwater cave") {
				if (V.SecExp.war.chosenTactic === "Bait and Bleed") {
					r.push(`水下洞穴狭窄的地形不利于诱敌消耗战术，使你的人员更难取得战术优势。`);
				} else if (V.SecExp.war.chosenTactic === "Guerrilla") {
					r.push(`水下洞穴的狭窄地形确实提供了许多藏身之处，使你的人员更容易有效开展游击行动。`);
				} else if (V.SecExp.war.chosenTactic === "Choke Points") {
					r.push(`水下洞穴的狭窄地形提供了许多天然咽喉要道，让你部队可以轻松将敌人引向防御严密的位置。`);
				} else if (V.SecExp.war.chosenTactic === "Interior Lines") {
					r.push(`狭窄的地形使你的人员难以轻松利用防守方优越的机动性。`);
				} else if (V.SecExp.war.chosenTactic === "Pincer Maneuver") {
					r.push(`崎岖的地形阻碍了你军队的机动，使他们能轻易摆好包抄阵型。`);
				} else if (V.SecExp.war.chosenTactic === "Defense In Depth") {
					r.push(`狭窄的地形阻碍了你军队的机动，使对方能够利用过度伸展的攻势，在需要的时间和地点集中兵力。`);
				} else if (V.SecExp.war.chosenTactic === "Blitzkrieg") {
					r.push(`崎岖的地形阻碍了你军队的机动，使集中闪电打击更容易实现。`);
				} else if (V.SecExp.war.chosenTactic === "Human Wave") {
					r.push(`地形狭窄限制了你军队的机动性，使你更容易以大规模强攻压倒敌人。`);
				}
			} else if (V.SecExp.war.terrain === "a sunken ship") {
				if (V.SecExp.war.chosenTactic === "Bait and Bleed") {
					r.push(`沉船狭窄的地形非常适合诱敌消耗战术，使你的部下更容易取得战术优势。`);
				} else if (V.SecExp.war.chosenTactic === "Guerrilla") {
					r.push(`沉船狭窄的地形提供了许多藏身之处，让你的人能轻易有效地展开游击行动。`);
				} else if (V.SecExp.war.chosenTactic === "Choke Points") {
					r.push(`沉船的狭窄地形提供了许多天然咽喉要道，让你部队可以轻松将敌人引向防御严密的位置。`);
				} else if (V.SecExp.war.chosenTactic === "Interior Lines") {
					r.push(`崎岖的地形让你的人难以轻易发挥守方优越的机动性。`);
				} else if (V.SecExp.war.chosenTactic === "Pincer Maneuver") {
					r.push(`开阔地形阻碍了你军队的机动性，使敌人轻易完成包围部署。`);
				} else if (V.SecExp.war.chosenTactic === "Defense In Depth") {
					r.push(`开阔地形赋予你的部下极强的机动性，使他们能够利用敌人过度延伸的攻势，并在关键的时间与地点集中兵力。`);
				} else if (V.SecExp.war.chosenTactic === "Blitzkrieg") {
					r.push(`开阔地形让你的士兵拥有极佳的机动性，更容易实施集中的闪电突击。`);
				} else if (V.SecExp.war.chosenTactic === "Human Wave") {
					r.push(`开阔的地形为你的手下提供了极佳的机动性，使他们更容易以大规模突击压制敌人。`);
				}
			}

			if (V.SecExp.war.chosenTactic === "Bait and Bleed") {
				if (V.SecExp.war.attacker.type === "raiders") {
					r.push(`由于掠夺者团伙习惯于时刻保持高度警惕并不断移动，诱饵消耗战术对他们并不有效。`);
				} else if (V.SecExp.war.attacker.type === "free city") {
					r.push(`自由城市雇佣的现代军队机动性相当不错，这意味着快速打了就跑的攻击会不那么成功，但他们的纪律和自信仍使他们极易受到这类攻击的影响。`);
				} else if (V.SecExp.war.attacker.type === "old world") {
					r.push(`虽然旧世界的军队是难啃的硬骨头，但它们的可预测性使它们成为打了就跑和骚扰战术的完美目标。`);
				} else if (V.SecExp.war.attacker.type === "freedom fighters") {
					r.push(`自由战士每天都在追逐并躲避远胜于己的部队，他们在这种战法上远比你的部队经验丰富，也更不容易受其影响。`);
				}
			} else if (V.SecExp.war.chosenTactic === "Guerrilla") {
				if (V.SecExp.war.attacker.type === "raiders") {
					r.push(`由于掠夺者团伙习惯于时刻保持高度戒备并不断移动，游击战术对他们并不奏效。`);
				} else if (V.SecExp.war.attacker.type === "free city") {
					r.push(`自由城市雇佣的现代军队机动性极高，这意味着快速打了就跑的攻击会不那么成功，但他们的纪律和自信仍使他们极易受到这类攻击的影响。`);
				} else if (V.SecExp.war.attacker.type === "old world") {
					r.push(`虽然旧世界的军队是难啃的硬骨头，但它们的可预测性使它们成为打了就跑和骚扰战术的完美目标。`);
				} else if (V.SecExp.war.attacker.type === "freedom fighters") {
					r.push(`自由战士每天都在追逐并躲避远胜于己的部队，他们在这种战法上远比你的部队经验丰富，也更不容易受其影响。`);
				}
			} else if (V.SecExp.war.chosenTactic === "Choke Points") {
				if (V.SecExp.war.attacker.type === "raiders") {
					r.push(`掠夺者缺乏重武器和护甲，因此利用防御工事是化解他们原本强大攻势势头的绝佳方式。`);
				} else if (V.SecExp.war.attacker.type === "free city") {
					r.push(`自由城市有能力为其雇佣兵配备的高科技装备意味着没有足够坚固的防御阵地能挡住他们，不过相对较少的数量意味着他们必须谨慎推进，这会拖慢他们的速度。`);
				} else if (V.SecExp.war.attacker.type === "old world") {
					r.push(`旧世界军队既有兵力也有装备攻克任何防御阵地，利用坚固工事对抗他们也只能让你走到这一步。`);
				} else if (V.SecExp.war.attacker.type === "freedom fighters") {
					r.push(`缺乏专门武器意味着自由战士很难攻克坚固的防御阵地，不幸的是，他们在避开这些阵地方面也经验丰富。`);
				}
			} else if (V.SecExp.war.chosenTactic === "Interior Lines") {
				if (V.SecExp.war.attacker.type === "raiders") {
					r.push(`高度机动的掠夺者群不会给你的部队留下多少机动空间，从而降低其战术优势。`);
				} else if (V.SecExp.war.attacker.type === "free city") {
					r.push(`尽管自由城市部队机动性尚可，但兵力不足以冒险维持长时间接触，这让你的部队能够迅速脱离接触，并重新部署到要害位置。`);
				} else if (V.SecExp.war.attacker.type === "old world") {
					r.push(`旧世界的军队并不以机动性著称，这使它们极易受到任何利用机动性和速度的战术打击。`);
				} else if (V.SecExp.war.attacker.type === "freedom fighters") {
					r.push(`虽然装备并非最精良，但自由战士团体典型的经验与机动性，使他们对于一支同样依赖机动性的军队而言是难缠的目标。`);
				}
			} else if (V.SecExp.war.chosenTactic === "Pincer Maneuver") {
				if (V.SecExp.war.attacker.type === "raiders") {
					r.push(`尽管数量众多，但缺乏纪律的掠夺者群体很容易被包围歼灭。`);
				} else if (V.SecExp.war.attacker.type === "free city") {
					r.push(`虽然机动性尚可，但自由城市远征部队数量较少，使它们很容易成为被包围的目标。`);
				} else if (V.SecExp.war.attacker.type === "old world") {
					r.push(`旧世界军队的纪律和人数使他们相当难以被包围。`);
				} else if (V.SecExp.war.attacker.type === "freedom fighters") {
					r.push(`虽然机动性不太强，但自由战士习惯于以寡敌众，这削弱了包围的效果。`);
				}
			} else if (V.SecExp.war.chosenTactic === "Defense In Depth") {
				if (V.SecExp.war.attacker.type === "raiders") {
					r.push(`虽然他们低下的纪律使他们成为弹性防御策略的理想人选，但他们庞大的人数限制了你部队的机动性。`);
				} else if (V.SecExp.war.attacker.type === "free city") {
					r.push(`由于人数稀少，自由城市的雇佣兵尽管机动性强，却很容易受到这种战术的影响。`);
				} else if (V.SecExp.war.attacker.type === "old world") {
					r.push(`由于机动性低，旧世界军队非常容易受到这种策略的影响。`);
				} else if (V.SecExp.war.attacker.type === "freedom fighters") {
					r.push(`机动性低且数量并不特别多，意味着可以通过采用弹性防御战术击败自由战士。`);
				}
			} else if (V.SecExp.war.chosenTactic === "Blitzkrieg") {
				if (V.SecExp.war.attacker.type === "raiders") {
					r.push(`由于纪律低下且缺乏重型装备，闪电突袭对掠夺者群非常有效。`);
				} else if (V.SecExp.war.attacker.type === "free city") {
					r.push(`自由城市远征队装备精良、纪律严明，甚至能够应对猛烈的闪电式打击。`);
				} else if (V.SecExp.war.attacker.type === "old world") {
					r.push(`虽然纪律严明，但旧世界军队的低机动性使它们极易受到闪电打击。`);
				} else if (V.SecExp.war.attacker.type === "freedom fighters") {
					r.push(`自由战士虽然装备不佳，但在抗击小规模机动袭击方面经验丰富，因此很难用闪电战击败他们。`);
				}
			} else if (V.SecExp.war.chosenTactic === "Human Wave") {
				if (V.SecExp.war.attacker.type === "raiders") {
					r.push(`成群的掠袭者在执行大规模袭击方面远比你的士兵经验丰富，而且他们也有多得多的炮灰可投入绞肉机。`);
				} else if (V.SecExp.war.attacker.type === "free city") {
					r.push(`自由城市雇佣兵的良好装备和机动性，也无法让他们免于有组织的大规模袭击。`);
				} else if (V.SecExp.war.attacker.type === "old world") {
					r.push(`不幸的是，旧世界军队的纪律和精良装备使他们能够很好地应对大规模进攻。`);
				} else if (V.SecExp.war.attacker.type === "freedom fighters") {
					r.push(`自由战士通常人数较少且装备不佳，这使他们容易被有组织的大规模突击所压倒。`);
				}
			}
			r.push(`最终${commanderIsPC ? "you were" : "your commander was"}`);
			if (V.SecExp.war.tacticsSuccessful) {
				r.push(`<span class="green">能够成功运用 ${V.SecExp.war.chosenTactic} 的战术，</span>大大增强`);
			} else {
				r.push(`<span class="red">无法有效运用${V.SecExp.war.chosenTactic}战术，</span>受到极大影响`);
			}
			r.push(`你军队的效率。`);
			r.toParagraph();
		}

		let rand;
		let count = 0;
		let averageLosses = 0;
		let loss = 0;
		const lossesList = [];
		if (hasLosses || V.SecExp.war.losses === 0) {
			if (hasLosses) { // Generates a list of randomized losses, from which each unit picks one at random
				averageLosses = Math.trunc(V.SecExp.war.losses / App.Mods.SecExp.battle.deployedUnits());
				for (let i = 0; i < App.Mods.SecExp.battle.deployedUnits(); i++) {
					let assignedLosses = Math.trunc(Math.clamp(averageLosses + random(-5, 5), 0, 100));
					if (assignedLosses > V.SecExp.war.losses) {
						assignedLosses = V.SecExp.war.losses;
						V.SecExp.war.losses = 0;
					} else {
						V.SecExp.war.losses -= assignedLosses;
					}
					lossesList.push(assignedLosses);
				}
				if (V.SecExp.war.losses > 0) {
					lossesList[random(lossesList.length - 1)] += V.SecExp.war.losses;
				}
				lossesList.shuffle();

				// Sanity check for losses
				for (let l of lossesList) {
					if (!Number.isInteger(l)) {
						l = 0;
					}
					count += l;
				}
				if (count < V.SecExp.war.losses) {
					rand = random(lossesList.length - 1);
					lossesList[rand] += V.SecExp.war.losses - count;
				} else if (count > V.SecExp.war.losses) {
					const diff = count - V.SecExp.war.losses;
					rand = random(lossesList.length - 1);
					lossesList[rand] = Math.clamp(lossesList[rand]-diff, 0, 100);
				}
			}
		} else {
			throw Error(`损失为${num(V.SecExp.war.losses)}。`);
		}

		if (inRebellion && V.SecExp.war.irregulars > 0) {
			if (hasLosses) {
				loss = lossesList.pluck();
				if (loss > V.ACitizens * 0.95) { // This is unlikely to happen, but might as well be safe
					loss = Math.trunc(V.ACitizens * 0.95);
				}
			}
			r.push("志愿市民被迅速组织成一支非正规民兵部队，并部署在生态建筑中：", casualtiesReport('irregulars', loss));
			r.toNode("div");
			if (hasLosses) {
				if (loss > V.lowerClass * 0.95) { // I suspect only lower class ever get to fight/die, but being safe
					V.lowerClass = Math.trunc(V.lowerClass * 0.05);
					loss -= Math.trunc(V.lowerClass * 0.95);
					if (loss > V.middleClass * 0.95) {
						V.middleClass = Math.trunc(V.middleClass * 0.05);
						loss -= Math.trunc(V.middleClass *0.95);
						if (loss > V.upperClass * 0.95) {
							V.upperClass = Math.trunc(V.upperClass * 0.05);
							loss -= Math.trunc(V.upperClass * 0.95);
							if (loss > V.topClass * 0.95) {
								V.topClass = Math.trunc(V.topClass * 0.05);
							} else {
								V.topClass -= loss;
							}
						} else {
							V.upperClass -= loss;
						}
					} else {
						V.middleClass -= loss;
					}
				} else {
					V.lowerClass -= loss;
				}
			}
		}
		if (V.SF.Toggle && V.SF.Active >= 1 && (inRebellion || inBattle && V.SecExp.war.deploySF)) {
			if (hasLosses) {
				loss = lossesList.pluck();
				loss = Math.clamp(loss, 0, V.SF.ArmySize);
				V.SF.ArmySize -= loss;
			}
			r.push(`${capFirstChar(V.SF.Lower)}，${num(V.SF.ArmySize)}强壮，被号召拿起武器：`, casualtiesReport('SF', loss));
			r.toNode("div");
		}
		for (const type of App.Mods.SecExp.unit.list().keys()) {
			if (App.Mods.SecExp.battle.deployedUnits(type) >= 1) {
				for (const unit of V.SecExp.units[type].squads) {
					if (App.Mods.SecExp.unit.isDeployed(unit)) {
						if (hasLosses) {
							loss = lossesList.pluck();
							loss = Math.clamp(loss, 0, unit.troops);
						}

						if (inRebellion && type !== "bots" && !V.SecExp.war.rebellingID.includes(unit.ID)) {
							r.push(`${unit.platoonName} 参加了战斗。他们对你保持忠诚。`);
						} else {
							r.push(`${unit.platoonName}:`);
						}
						r.push(casualtiesReport(type, loss, unit));
						if (type !== "bots") {
							unit.battlesFought++;
							if (loss > 0) {
								const med = Math.round(Math.clamp(loss * unit.medics * 0.25, 1, loss));
								if (unit.medics === 1) {
									r.push(`一些男人被他们的军医救了。`);
								}
								unit.troops -= Math.trunc(Math.clamp(loss - med, 0, unit.maxTroops));
								V.SecExp.units[type].dead += Math.trunc(loss - med);
							}
							if (unit.training < 100 && random(1, 100) > 60) {
								r.push(`Experience has increased.`);
								unit.training += random(5, 15) + (isMajorBattle ? 1 : 0) * random(5, 15);
							}
						} else if (type === "bots" && loss > 0) {
							unit.troops -= loss;
						}
						r.toNode("div");
					}
				}
			}
		}

		if (inRebellion) {
			for (const unit of Array.from(App.Mods.SecExp.unit.list().keys()).slice(1)) {
				App.UI.DOM.appendNewElement("p", node, rebellingUnitsFate(unit, averageLosses));
			}
		} else {
			if (
				V.SF.Toggle && V.SF.Active >= 1 &&
				(V.SF.Squad.Firebase >= 7 || V.SF.Squad.GunS >= 1 || V.SF.Squad.Satellite >= 5 || V.SF.Squad.GiantRobot >= 6 || V.SF.Squad.MissileSilo >= 1)
			) {
				// SF upgrades effects
				if (V.SF.Squad.Firebase >= 7) {
					r.push(`安装在${V.SF.Lower}火力基地周围的火炮为战地部队提供了至关重要的火力支援。`);
				}
				if (V.SF.Squad.GunS >= 1) {
					r.push(`炮艇机为我们的部队在侦察能力、空中优势和火力支援方面带来了无可否认的优势。`);
				}
				if (V.SF.Squad.Satellite >= 5 && V.SF.SatLaunched > 0) {
					r.push(`${V.SF.Lower}卫星的毁灭性力量被高效地用于对付敌人。`);
				}
				if (V.SF.Squad.GiantRobot >= 6) {
					r.push(`${V.SF.Lower}的巨型机器人对我们的部队来说是一大福音，保护许多人免受敌人最猛烈的攻击。`);
				}
				if (V.SF.Squad.MissileSilo >= 1) {
					r.push(`导弹发射井甚至在战斗开始前就消灭了许多敌军士兵。`);
				}
			}
			r.toParagraph();

			captives = Math.trunc(captives);
			if (captives > 0) {
				let candidates = [];
				r.push(`战斗中俘获了 ${num(captives)} 名进攻者。`);
				let totalPrice = 0;
				if (random(1, 100) <= 25) {
					const numCandidates = Math.min(captives, random(1, 3));
					for (let i = 0; i < numCandidates; i++) {
						const generateFemale = random(0, 99) < V.seeDicks;
						let slave = GenerateNewSlave((generateFemale ? "XY" : "XX"), {minAge: 16, maxAge: 32, disableDisability: 1});
						slave.weight = (generateFemale ? random(-20, 30) : random(0, 30));
						slave.muscles = (generateFemale ? random(15, 80) : random(25, 80));
						slave.waist = (generateFemale ? random(10, 80) : random(-20, 20));
						slave.skill.combat = 70;
						slave.origin = `$He是一名在战斗中被俘的${V.SecExp.war.attacker.type}士兵奴隶。`;
						candidates.push(slave);
						totalPrice += slaveCost(slave) - sexSlaveContractCost();
					}
					r.push(`其中${capFirstChar(num(numCandidates, true))}人有可能成为性奴隶。`);
				}
				const menialValue = (captives - candidates.length) * menialSlaveCost(-(captives - candidates.length));
				totalPrice += menialValue;
				r.toParagraph();

				const sell = function() {
					for (const slave of candidates) {
						cashX(slaveCost(slave) - sexSlaveContractCost(), "slaveTransfer", slave);
					}
					cashX(menialValue, "menialTransfer");
					V.menialSupplyFactor += (captives - candidates.length);
					return `你已经把所有俘虏都卖掉了，获得 ${cashFormatColor(totalPrice)}。`;
				};
				const keep = function() {
					let t = [];
					V.menials += (captives - candidates.length);
					for (const slave of candidates) {
						newSlave(slave); // skip New Slave Intro
					}
					if (candidates.length > 0) {
						t.push(`${toSentence(candidates.map(s => SlaveFullName(s)))} ${candidates.length > 1 ? "have" : "has"} 已被加入你的性奴隶名册。`);
					}
					if (captives > candidates.length) {
						t.push(`已获得${capFirstChar(numberWithPluralOne(captives - candidates.length, "menial slave"))}。`);
					}
					return t;
				};
				const execute = function() {
					App.Mods.SecExp.authorityX(100 * captives);
					return `你公开处决了俘虏，赢得了观看者的<span class="darkviolet">尊敬</span>。`;
				};

				App.Events.addResponses(node, [
					new App.Events.Result(`立即全部出售`, sell, `它们价值 ${cashFormat(totalPrice)}`),
					new App.Events.Result(`Keep them as slaves`, keep, `${capFirstChar(numberWithPluralOne(captives - candidates.length, "menial"))}和${numberWithPluralOne(candidates.length, "sex slave")}`),
					new App.Events.Result(`当场处决他们`, execute, `Improves your authority`),
				]);
			}
		}
	} else {
		if (result === -1) {
			if (inRebellion) {
				r.push(`你不愿浪费手下人的生命，决定投降，希望姑息叛军能让他们造成更少的破坏。然而，这对你的地位是一个重大打击。`);
				r.push(`你的<span class="red">声望</span>和<span class="red">权威</span>受到了显著影响。`);
				r.push(`投降使生态建筑得以<span class="yellow">基本完好地</span>幸存下来。`);
				r.push(`然而，关于<span class="red">大规模抢劫和杀害公民</span>的报告在几天内淹没了你的办公室。`);
				r.toParagraph();

				if (slaveRebellion) {
					App.UI.DOM.appendNewElement("div", node, `战斗结束后，大多数造反的奴隶成功逃脱，而另一些则在生态建筑里逗留数日，洗劫并追猎他们从前的主人。这座生态建筑将在很长时间里留下这一天的伤疤。`);
				} else {
					App.UI.DOM.appendNewElement("div", node, `战斗结束后，大多数叛乱市民在生态建筑中滞留数日，洗劫并搜寻他们曾经的生态建筑。我们将长久承受这一天的伤痕。`);
				}
				cashX(-1000, "war");
				repX(random(-1000, -1200), "war");
				App.Mods.SecExp.authorityX(random(-1000, -1200));
				if (V.week <= 30) {
					arcologyEffects(100, 150, 5);
				} else if (V.week <= 60) {
					arcologyEffects(120, 170, 10);
				} else if (V.week <= 90) {
					arcologyEffects(140, 190, 15);
				} else if (V.week <= 120) {
					arcologyEffects(160, 210, 20);
				} else {
					arcologyEffects(180, 230, 25);
				}
				V.lowerClass -= random(50, 100);
				lostSlaves = Math.trunc((V.SecExp.war.attacker.troops - V.SecExp.war.attacker.losses) * 0.8);
				App.Mods.SecExp.slavesDamaged(lostSlaves);
			} else {
				r.push(`与其白白牺牲手下，你决定投降，希望满足敌人的欲望能减少损失。然而这对你的地位是一次重大打击。你的<span class="red">声望</span>和<span class="red">权威</span>受到显著影响。`);
				if (V.SecExp.war.attacker.type === "raiders") {
					repX(forceNeg(600 * majorBattleMod), "war");
					App.Mods.SecExp.authorityX(-600 * majorBattleMod);
				} else if (V.SecExp.war.attacker.type === "free city") {
					repX(forceNeg(800 * majorBattleMod), "war");
					App.Mods.SecExp.authorityX(-800 * majorBattleMod);
				} else if (V.SecExp.war.attacker.type === "freedom fighters") {
					repX(forceNeg(1000 * majorBattleMod), "war");
					App.Mods.SecExp.authorityX(-1000 * majorBattleMod);
				} else if (V.SecExp.war.attacker.type === "old world") {
					repX(forceNeg(1200 * majorBattleMod), "war");
					App.Mods.SecExp.authorityX(-1200 * majorBattleMod);
				}
				r.toParagraph();
				r.push(`投降使这座生态建筑得以<span class="red">基本完好地</span>存续。然而，关于<span class="red">大规模劫掠和杀害市民</span>的报告在接下来的几天里淹没了你的办公室。`);
				r.push(`${IncreasePCSkills('engineering', 0.1)}`);
				cashX(forceNeg(1000 * majorBattleMod), "war");
				if (V.week <= 30) {
					V.lowerClass -= random(80) * majorBattleMod;
					App.Mods.SecExp.slavesDamaged(random(120) * majorBattleMod);
					V.arcologies[0].prosperity -= random(5) * majorBattleMod;
				} else if (V.week <= 60) {
					V.lowerClass -= random(100) * majorBattleMod;
					App.Mods.SecExp.slavesDamaged(random(140) * majorBattleMod);
					V.arcologies[0].prosperity -= random(10) * majorBattleMod;
				} else if (V.week <= 90) {
					V.lowerClass -= random(120) * majorBattleMod;
					App.Mods.SecExp.slavesDamaged(random(160) * majorBattleMod);
					V.arcologies[0].prosperity -= random(15) * majorBattleMod;
				} else if (V.week <= 120) {
					V.lowerClass -= random(140) * majorBattleMod;
					App.Mods.SecExp.slavesDamaged(random(180) * majorBattleMod);
					V.arcologies[0].prosperity -= random(20) * majorBattleMod;
				} else {
					V.lowerClass -= random(160) * majorBattleMod;
					App.Mods.SecExp.slavesDamaged(random(200) * majorBattleMod);
					V.arcologies[0].prosperity -= random(25) * majorBattleMod;
				}
			}
		} else if (result === 0) { // Battles only
			r.push(`不幸的是，你的对手没有接受你的钱。`);
			if (V.SecExp.war.attacker.type === "freedom fighters") {
				r.push(`他们的意识形态圣战不会容许这种事。`);
			} else {
				r.push(`他们认为你的尝试只不过是承认软弱。`);
			}
			r.push(`来不及组织防御，敌人就这样走进生态建筑，仿佛那是他们的一样。你的声誉和权威受到打击。`);
			if (V.SecExp.war.attacker.type === "raiders") {
				repX(forceNeg(400 * majorBattleMod), "war");
				App.Mods.SecExp.authorityX(-400 * majorBattleMod);
			} else if (V.SecExp.war.attacker.type === "free city") {
				repX(forceNeg(600 * majorBattleMod), "war");
				App.Mods.SecExp.authorityX(-600 * majorBattleMod);
			} else if (V.SecExp.war.attacker.type === "freedom fighters") {
				repX(forceNeg(750 * majorBattleMod), "war");
				App.Mods.SecExp.authorityX(-750 * majorBattleMod);
			} else if (V.SecExp.war.attacker.type === "old world") {
				repX(forceNeg(800 * majorBattleMod), "war");
				App.Mods.SecExp.authorityX(-800 * majorBattleMod);
			}
			r.toParagraph();
			r.push(`幸运的是，巨型生态建筑<span class="yellow">基本完好地幸存下来。</span> 然而，关于<span class="red">大规模抢劫和杀害市民</span>的报告在几天内淹没了你的办公室。`);
			r.push(`${IncreasePCSkills('engineering', 0.1)}`);
			cashX(-1000, "war");
			if (V.week <= 30) {
				V.lowerClass -= random(80) * majorBattleMod;
				App.Mods.SecExp.slavesDamaged(random(120) * majorBattleMod);
				V.arcologies[0].prosperity -= random(5) * majorBattleMod;
			} else if (V.week <= 60) {
				V.lowerClass -= random(100) * majorBattleMod;
				App.Mods.SecExp.slavesDamaged(random(140) * majorBattleMod);
				V.arcologies[0].prosperity -= random(10) * majorBattleMod;
			} else if (V.week <= 90) {
				V.lowerClass -= random(120) * majorBattleMod;
				App.Mods.SecExp.slavesDamaged(random(160) * majorBattleMod);
				V.arcologies[0].prosperity -= random(15) * majorBattleMod;
			} else if (V.week <= 120) {
				V.lowerClass -= random(140) * majorBattleMod;
				App.Mods.SecExp.slavesDamaged(random(180) * majorBattleMod);
				V.arcologies[0].prosperity -= random(20) * majorBattleMod;
			} else {
				V.lowerClass -= random(160) * majorBattleMod;
				App.Mods.SecExp.slavesDamaged(random(200) * majorBattleMod);
				V.arcologies[0].prosperity -= random(25) * majorBattleMod;
			}
		} else if (result === 1) { // Battles only
			r.push(`袭击者明智地收下了给他们的钱，没有再惹事便离开了你的领地。自由城市的强大从来不在枪炮，而在金钱，今天的事件正是这种力量的完美展示。`);
			r.push(`你的<span class="green">声望略有提升。</span>`);
			if (V.SecExp.war.attacker.type === "raiders") {
				repX(500 * majorBattleMod, "war");
			} else if (V.SecExp.war.attacker.type === "free city") {
				repX(750 * majorBattleMod, "war");
			} else if (V.SecExp.war.attacker.type === "freedom fighters") {
				repX(1000 * majorBattleMod, "war");
			} else if (V.SecExp.war.attacker.type === "old world") {
				repX(1250 * majorBattleMod, "war");
			}
			cashX(forceNeg(App.Mods.SecExp.battle.bribeCost()), "war");
		}
	}

	r.toParagraph();
	if (inRebellion) {
		const inverse = slaveRebellion ? 'citizen' : 'slave';
		V.SecExp.rebellions[V.SecExp.war.type.toLowerCase().replace(' rebellion', '') + 'Progress'] = 0;
		V.SecExp.rebellions.tension = Math.clamp(V.SecExp.rebellions.tension - random(50, 100), 0, 100);
		V.SecExp.rebellions[inverse + 'Progress'] = Math.clamp(V.SecExp.rebellions[inverse + 'Progress'] - random(50, 100), 0, 100);
	}
	delete V.SecExp.war.type;
	return node;
};
/**
 * @param {string} [type]
 * @param {number} [loss]
 * @param {object} [squad=null]
 * @returns {DocumentFragment}
 */
const casualtiesReport = function(type, loss, squad=null) {
	const isSpecial = squad && Array.from(App.Mods.SecExp.unit.list().keys()).slice(1).includes(type);
	const frag = new DocumentFragment();
	const r = new SpacedTextAccumulator(frag);
	if (loss <= 0) {
		r.push(`不`);
	} else if (loss <= (isSpecial ? (squad.troops * 0.2) : 10)) {
		r.push(`Light`);
	} else if (loss <= (isSpecial ? (squad.troops * 0.4) : 30)) {
		r.push(`Moderate`);
	} else if (loss <= (isSpecial ? (squad.troops * 0.6) : 60)) {
		r.push(`Heavy`);
	} else {
		r.push(`Catastrophic`);
	}
	r.push(`casualties suffered.`);
	if (Array.from(App.Mods.SecExp.unit.list().keys()).includes(type)) {
		if (squad.troops <= 0) {
			squad.active = 0;
			r.push(`不幸的是，他们遭受的损失实在太大，有效战斗人员数量太少，你不能再把他们称为可部署单位。`);
			if (type === "bots") {
				r.push(`重建它们需要相当大的投资。`);
			} else {
				r.push(`余部将被作为老兵光荣送回家，或被重新编入新单位。`);
			}
		} else if (squad.troops <= 10) {
			r.push(`该单位剩下的作战人员极少，如果再部署，就有全军覆没的风险。`);
		}
	}
	r.toNode("span", [loss <= 0 ? "green" : "red"]);
	return frag;
};

// Battles
/**
 * Does the target become wounded?
 * @param {string} [target]
 * @returns {string}
 */
const checkWoundStatus = function(target) {
	let conditions;
	let slave;
	let woundChance = 0;
	const r = [];
	if (target === "PC") {
		if (V.PC.career === "mercenary" || V.PC.career === "gang") {
			woundChance -= 5;
		} else if (V.PC.skill.warfare >= 75) {
			woundChance -= 3;
		}
		if (V.personalArms >= 1) {
			woundChance -= 5;
		}
		if (V.PC.balls >= 20) {
			woundChance += random(5, 10);
		} else if (V.PC.balls >= 9) {
			woundChance += random(1, 5);
		}
		conditions = [
			V.PC.physicalAge >= 60,
			V.PC.belly > 5000,
			V.PC.boobs >= 1000,
			V.PC.butt >= 4,
			V.PC.preg >= 30
		];
	} else {
		if (target === "Concubine") {
			slave = S.Concubine;
		} else if (target === "Bodyguard") {
			slave = S.Bodyguard;
		}

		if (!slave) {
			return ``;
		}

		if (slave.skill.combat > 30) {
			woundChance -= 2;
		}
		woundChance -= 0.25 * (getLimbCount(slave, 105));
		if (slave.health.condition >= 50) {
			woundChance -= 1;
		}
		conditions = [
			slave.weight > 130,
			slave.muscles < -30,
			getBestVision(slave) === 0,
			slave.heels === 1,
			slave.boobs >= 1400,
			slave.butt >= 6,
			slave.belly >= 10000,
			slave.dick >= 8,
			slave.balls >= 8,
			slave.intelligence + slave.intelligenceImplant < -95
		];
	}
	for (const cond of conditions) {
		if (cond) {
			woundChance += (target === "PC" ? random(1, 5) : 1);
		}
	}
	woundChance *= (target === "PC" ? random(1, 2) : random(2, 4));

	if (random(1, 100) <= woundChance) {
		if (target === "PC") {
			healthDamage(V.PC, 60);
			r.push(`一颗流弹幸运地击中了你，留下了一道疼痛但幸好不致命的伤口。`);
		} else {
			const woundType = App.Mods.SecExp.inflictBattleWound(slave);
			const {his, him} = getPronouns(slave);
			if (target === "Concubine") {
				r.push(`你的妃子不幸在交火中被波及。`);
			} else {
				r.push(`在一次袭击中，你的保镖被击中了。`);
			}
			if (woundType === "voice") {
				r.push(`一根尖刺刺穿了${his}的喉咙，割断了${his}的声带。`);
			} else if (woundType === "eyes") {
				r.push(`一块碎片击中了${his}的脸，严重损伤了${his}的眼睛。`);
			} else if (woundType === "legs") {
				r.push(`${him}附近的一场爆炸导致${his}失去了双腿。`);
			} else if (woundType === "arm") {
				r.push(`${him}附近的一场爆炸导致${his}失去了一条手臂。`);
			} else if (woundType === "flesh") {
				r.push(`一发流弹重伤了${him}。`);
			}
		}
	} else if (target === "PC") {
		r.push(`幸运的是，你成功避免了受伤。`);
	}
	return r.join(" ");
};

// Rebellions
/**
 * @param {string} [target]
 * @param {number} [value]
 * @param {number} [cost=2000]
 */
const setRepairTime = function(target, value, cost=2000) {
	V.SecExp.rebellions.repairTime[target] = 3 + random(1) - value;
	cashX(-cost, "war");
	return IncreasePCSkills('engineering', 0.1);
};
/**
 * @param {number} [lowerClass]
 * @param {number} [slaves]
 * @param {number} [prosperity]
 * @returns {void}
 */
const arcologyEffects = function(lowerClass, slaves, prosperity) {
	V.lowerClass -= random(lowerClass);
	App.Mods.SecExp.slavesDamaged(random(slaves));
	V.arcologies[0].prosperity -= random(prosperity);
};
/**
 * @param {FC.SecExp.PlayerHumanUnitTypeModHuman} [unit]
 * @param {number} [averageLosses]
 */
const rebellingUnitsFate = function(unit, averageLosses) {
	let manpower = 0;
	const node = new DocumentFragment();
	const r = [];
	const rebels = {ID: [], names: []};

	const Dissolve = function() {
		App.Mods.SecExp.unit.unitFree(unit).add(manpower);
		for (const u of V.SecExp.units[unit].squads.filter(s => s.active === 1)) {
			u.loyalty = Math.clamp(u.loyalty - random(10, 40), 0, 100);
		}
		return `Units dissolved.`;
	};
	const Purge = function() {
		App.Mods.SecExp.unit.unitFree(unit).add(manpower * 0.5);
		return `异见者已被清除，部队已解散。`;
	};
	const Execute = function() {
		for (const u of V.SecExp.units[unit].squads.filter(s => s.active === 1)) {
			u.loyalty = Math.clamp(u.loyalty + random(10, 40), 0, 100);
		}
		return `已处决单位。绝不容忍异见。`;
	};

	App.UI.DOM.appendNewElement("div", node);
	for (const u of V.SecExp.units[unit].squads.filter(s => s.active === 1)) {
		if (V.SecExp.war.rebellingID.includes(u.ID)) {
			rebels.names.push(u.platoonName);
			rebels.ID.push(u.ID);
			manpower += Math.clamp(u.troops - random(averageLosses), 0, u.troops);
		}
	}

	if (rebels.ID.length > 0) {
		V.SecExp.units[unit].squads.deleteWith((u) => rebels.ID.includes(u.ID));
		V.SecExp.battles.lastSelection.deleteWith((u) => rebels.ID.includes(u.ID));
		if (unit === "slaves") {
			r.push(`${toSentence(rebels.names)} 在盲目的傲慢中决定背叛你。`);
		} else if (unit === "militia") {
			r.push(`${toSentence(rebels.names)}竟有胆量背叛你，投靠你的敌人。`);
		} else if (unit === "mercs") {
			r.push(`${toSentence(rebels.names)}犯下了背叛你的严重错误。`);
		}
		if (V.SecExp.war.result < 2) { // rebellion loss
			r.push(`他们参与了战后的劫掠，随后消失在废土中。`);
			cashX(forceNeg(1000 * rebels.ID.length), "war");
		} else { // rebellion win
			App.Events.addResponses(node, [
				new App.Events.Result(
					`Dissolve the units`,
					Dissolve,
					`人力将被退还，但会对其他单位的忠诚度产生负面影响`
				),
				new App.Events.Result(
					`清除异见分子并解散部队`,
					Purge,
					`不会影响其他单位的忠诚度，但会返还一半的人力。`
				),
				new App.Events.Result(
					`Execute them all`,
					Execute,
					`会积极影响其他单位的忠诚度，但人力不会退还。`
				),
			]);
		}
		App.Events.addNode(node, r, "div");
	}
	return node;
};
