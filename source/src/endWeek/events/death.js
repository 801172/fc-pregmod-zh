/**
 *
 * @param {FC.SlaveState} slave
 * @param {"oldAge"|"overdosed"|"lowHealth"} deathType
 */
globalThis.planDeath = function(slave, deathType) {
	V.slaveDeath.set(slave.ID, deathType);
};

App.Events.SEDeath = class SEDeath extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	/** Custom casting: interpret V.slaveDeath as the actor collection for this event (do not use this.actors). */
	castActors() {
		// clean up the death list first. we don't want to try to kill slaves that are already gone for some other reason...
		const origIDs = [...V.slaveDeath.keys()];
		for (const id of origIDs) {
			if (typeof getSlave(id) === 'undefined') {
				V.slaveDeath.delete(id);
			}
		}

		return V.slaveDeath.size > 0;
	}

	execute(node) {
		const artRenderer = V.seeImages && V.seeReportImages ? new App.Art.SlaveArtBatch(V.slaveDeath.keys(), 0, 0) : null;
		if (artRenderer) {
			node.append(artRenderer.writePreamble());
		}

		for (const [id, deathType] of V.slaveDeath) {
			const deceased = getSlave(id);
			if (deceased) {
				App.UI.DOM.appendNewElement("p", node, death(deceased, deathType));
				node.append(App.UI.sectionBreak());
				removeSlave(deceased, {dead: true});
			}
		}

		V.slaveDeath = new Map();

		/**
		 *
		 * @param {FC.SlaveState} slave
		 * @param {"oldAge"|"overdosed"|"lowHealth"} deathType
		 */
		function death(slave, deathType) {
			const el = new DocumentFragment();
			const r = [];
			const {
				He, His,
				he, his, him
			} = getPronouns(slave);
			if (artRenderer) {
				App.UI.DOM.appendNewElement("div", el, artRenderer.render(slave), ["imageRef", "tinyImg"]);
			}

			switch (deathType) {
				case "oldAge": {
					if (slave.assignment === Job.ARCADE) {
						r.push(`You are notified by ${V.arcadeName} staff that one of the cabinets has broken down and will need to be replaced. It would seem <span class="pink bold">${slave.slaveName},</span> the fucktoy encased in it, died`);
						if (slave.physicalAge >= 70) {
							r.push(`naturally of old age despite`);
						} else {
							r.push(`suddenly, unrelated to`);
						}
						r.push(`${his} 生存条件。 ${He} was a good unit; logs show ${he} 一直到最后一刻都在被操。`);
					} else if (slave.assignment === Job.DAIRY && V.dairyRestraintsSetting > 1) {
						r.push(`You are notified by ${V.dairyName} staff that one of the occupied milkers has ceased producing. Upon inspection, it would seem <span class="pink bold">${slave.slaveName},</span> the cow restrained in it, died`);
						if (slave.physicalAge >= 70) {
							r.push(`naturally of old age despite`);
						} else {
							r.push(`suddenly, unrelated to`);
						}
						r.push(`${his} 生存条件。 ${He} was a good cow; ${he} gave milk up until ${his} death.`);
					} else if (slave.fuckdoll > 0) {
						r.push(`One of your Fuckdolls' monitoring systems alerts you that the slave contained within has died. It would seem <span class="pink bold">${slave.slaveName}</span> has died`);
						if (slave.physicalAge >= 70) {
							r.push(`naturally of old age despite`);
						} else {
							r.push(`suddenly, unrelated to`);
						}
						r.push(`${his} living conditions. Thankfully the suit notifies its owner of such things; 尤其是偶尔会听到关于早期型号和恋尸癖的传闻。`);
					} else if (getPersonalAttention(slave.ID, "ravish") && !onBedRest(V.PC, true)) {
						r.push(`在连续第四次达到高潮后，你拍了拍 <span class="pink bold">${slave.slaveName}</span> on the ass for a job well done. To your chagrin, ${he}, almost comically, flops over onto ${his} side without changing position. ${He} 在性交过程中某个时刻昏了过去，你不确定是什么时候。 ${slave.slaveName} died at the age of ${slave.actualAge};`);
						if (slave.actualAge < 10) {
							r.push(`${he} 度过了悲惨而短暂的一生。`);
						} else if (slave.actualAge < 20) {
							r.push(`${he} died far too young.`);
						} else if (slave.actualAge < 30) {
							r.push(`${he} 死于性奴本应正值盛年的年纪。`);
						} else if (slave.actualAge < 50) {
							r.push(`${he} died in ${his} prime.`);
						} else if (slave.actualAge < 65) {
							r.push(`${he} 度过了平凡的一生，无论好坏。`);
						} else if (slave.actualAge < 90) {
							r.push(`${he} 度过了漫长的一生，期间经历了许多。`);
						} else {
							r.push(`${he} 度过了极少有人能企及的漫长一生。`);
						}
					} else if (getPersonalAttention(slave.ID, "torture") && !onBedRest(V.PC, true)) {
						r.push(`After taking a break from beating <span class="pink bold">${slave.slaveName}</span> 去梳洗一番后，你回来发现 ${him} dead. Age claimed ${his} life before you could; 你不禁觉得有点被骗了。`);
					} else {
						r.push(`<span class="pink bold">${slave.slaveName}</span> failed to report in for a routine inspection, something that rarely occurs under your watch. It doesn't take long to track down the wayward slave.`);
						const deathSeed = random(1, 100);
						if (deathSeed > 75) {
							r.push(`${He} is found dead in ${his} 床上，已于前一夜的某个时候去世。`);
						} else if (deathSeed > 50) {
							r.push(`${He} 被发现死在楼梯间，是在试图爬楼梯时心脏病发作的。`);
						} else if (deathSeed > 25) {
							r.push(`${He} 被发现死在淋浴间，早些时候滑倒了。`);
						} else {
							if (App.Utils.hasNonassignmentSex(slave)) {
								r.push(`${He} 被发现死在另一名奴隶的床上，是在性交时死去的。 ${His} 爱人对此难以接受。`);
							} else {
								r.push(`${He} 被发现死在食堂，是在吃早餐时死去的; ${he} 毁掉了你不少奴隶的一天。`);
							}
						}
						r.push(`${slave.slaveName} died at the age of ${slave.actualAge};`);
						if (slave.actualAge < 10) {
							r.push(`${he} 度过了悲惨而短暂的一生。`);
						} else if (slave.actualAge < 20) {
							r.push(`${he} died far too young.`);
						} else if (slave.actualAge < 30) {
							r.push(`${he} 死于性奴本应正值盛年的年纪。`);
						} else if (slave.actualAge < 50) {
							r.push(`${he} died in ${his} prime.`);
						} else if (slave.actualAge < 65) {
							r.push(`${he} 度过了平凡的一生，无论好坏。`);
						} else if (slave.actualAge < 90) {
							r.push(`${he} 度过了漫长的一生，期间经历了许多。`);
						} else {
							r.push(`${he} 度过了极少有人能企及的漫长一生。`);
						}
					}
					break;
				}

				case "overdosed": {
					if (slave.assignment === Job.ARCADE) {
						r.push(`You are notified by ${V.arcadeName} staff that one of the cabinets has broken down and will need to be replaced. It would seem <span class="pink bold">${slave.slaveName},</span> 被困在其中的性玩具因持续的催情剂注射而死于催情剂过量。 ${He} was a good unit; logs show ${he} 一直到最后一刻都在被操。`);
					} else if (slave.assignment === Job.DAIRY && V.dairyRestraintsSetting > 1) {
						r.push(`You are notified by ${V.dairyName} staff that one of the occupied milkers has ceased producing. Upon inspection, it would seem <span class="pink bold">${slave.slaveName},</span> the cow restrained in it, died of an aphrodisiac overdose. How ${he} 是如何弄到它们的，但 ${he} was a good cow; ${he} gave milk up until ${his} death.`);
					} else if (slave.fuckdoll > 0) {
						r.push(`One of your Fuckdolls' monitoring systems alerts you that the slave contained within has died. It would seem <span class="pink bold">${slave.slaveName}</span> has died of an aphrodisiac overdose. Thankfully the suit notifies its owner of such things; especially with the rumors of earlier models and necrophilia you hear occasionally. It does little to deal with the resulting mess of the orgasm ${he} died during, however.`);
					} else if (getPersonalAttention(slave.ID, "ravish") && !onBedRest(V.PC, true)) {
						r.push(`连续三次高潮之后，你还没有完全满足，但 <span class="pink bold">${slave.slaveName}</span> is nearing ${his} limit. Fortunately, a quick dose of aphrodisiacs corrects that and ${he}'s back in for another round. Once you really get going and begin to near your end, ${he} spasms`);
						if (canPenetrate(V.PC) || V.PC.clit >= 3) {
							r.push(`and clamps down`);
						} else {
							r.push(`and bucks`);
						}
						r.push(`hard against you, sending you careening over the edge into orgasmic bliss. Only once you manage to catch your breath and move to comment on ${his} 令人印象深刻的高潮，你发现那是 ${his} last. ${slave.slaveName} 死于药物过量，时年 ${slave.actualAge};`);
						if (slave.actualAge < 10) {
							r.push(`${he} 度过了悲惨而短暂的一生。`);
						} else if (slave.actualAge < 20) {
							r.push(`${he} died far too young.`);
						} else if (slave.actualAge < 30) {
							r.push(`${he} 死于性奴本应正值盛年的年纪。`);
						} else if (slave.actualAge < 50) {
							r.push(`${he} died in ${his} prime.`);
						} else if (slave.actualAge < 65) {
							r.push(`${he} 度过了平凡的一生，无论好坏。`);
						} else if (slave.actualAge < 90) {
							r.push(`${he} 度过了漫长的一生，期间经历了许多。`);
						} else {
							r.push(`${he} 度过了极少有人能企及的漫长一生。`);
						}
					} else if (getPersonalAttention(slave.ID, "torture") && !onBedRest(V.PC, true)) {
						r.push(`While taking a break from beating <span class="pink bold">${slave.slaveName}</span> to enjoy a little raping, ${he} 由于你一直灌入的催情药，在特别强烈的高潮中抽搐僵直 ${him}. As you finish up, you can'忍不住注意到${he}已经完全瘫软了。稍一查看便发现你've fucked the life out of ${him}.`);
						SimpleSexAct.Player(slave);
					} else {
						r.push(`<span class="pink bold">${slave.slaveName}</span> failed to report in for a routine inspection, something that rarely occurs under your watch. It doesn't take long to track down the wayward slave.`);
						r.push(`${He} is found dead in ${his} bed, having died sometime earlier. Judging by the mess and the expression on ${his} face, ${he} 在特别强烈的高潮中死于心脏病发作，这是由大量催情药在……中引起的 ${his} system. ${slave.slaveName} died at the age of ${slave.actualAge};`);
						if (slave.actualAge < 10) {
							r.push(`${he} 度过了悲惨而短暂的一生。`);
						} else if (slave.actualAge < 20) {
							r.push(`${he} died far too young.`);
						} else if (slave.actualAge < 30) {
							r.push(`${he} 死于性奴本应正值盛年的年纪。`);
						} else if (slave.actualAge < 50) {
							r.push(`${he} died in ${his} prime.`);
						} else if (slave.actualAge < 65) {
							r.push(`${he} 度过了平凡的一生，无论好坏。`);
						} else if (slave.actualAge < 90) {
							r.push(`${he} 度过了漫长的一生，期间经历了许多。`);
						} else {
							r.push(`${he} 度过了极少有人能企及的漫长一生。`);
						}
					}
					break;
				}

				case "lowHealth": {
					if (slave.assignment === Job.ARCADE) {
						r.push(`You are notified by ${V.arcadeName} staff that one of the cabinets has broken down and will need to be replaced. It would seem <span class="pink bold">${slave.slaveName},</span> 被包裹在里面的性玩具，因健康恶化而死亡，原因是 ${his} 生存条件。 ${He} was a good unit; logs show ${he} 一直到最后一刻都在被操。`);
					} else if (slave.assignment === Job.DAIRY && V.dairyRestraintsSetting > 1) {
						r.push(`You are notified by ${V.dairyName} staff that one of the occupied milkers has ceased producing. Upon inspection, it would seem <span class="pink bold">${slave.slaveName},</span> 被束缚在其中的奶牛因健康不佳而死亡，起因是 ${his} 生存条件。 ${He} was a good cow; ${he} gave milk up until ${his} death.`);
					} else if (slave.fuckdoll > 0) {
						r.push(`One of your Fuckdolls' monitoring systems alerts you that the slave contained within has died. It would seem <span class="pink bold">${slave.slaveName}</span> has died of general poor health. Thankfully the suit notifies its owner of such things; especially with the rumors of earlier models and necrophilia you hear occasionally. Clean up is easy enough, however.`);
					} else if (getPersonalAttention(slave.ID, "ravish") && !onBedRest(V.PC, true)) {
						r.push(`As you are enjoying <span class="pink bold">${slave.slaveName}</span>'s body, you can't 忍不住注意到${he}越来越少参与你的交配。你继续到结束，却发现你成功与一具尸体交配了！${He}最近身体很差，${his}的身体很可能只是不能't handle the strain of near-constant intercourse. Given the urges to keep going, the intrusive thoughts about how ${his} 尸体还有余温，这或许是你的错，也许这该是让你重新控制住自己性欲的警钟。 ${slave.slaveName} died at the age of ${slave.actualAge};`);
						if (slave.actualAge < 10) {
							r.push(`${he} 度过了悲惨而短暂的一生。`);
						} else if (slave.actualAge < 20) {
							r.push(`${he} died far too young.`);
						} else if (slave.actualAge < 30) {
							r.push(`${he} 死于性奴本应正值盛年的年纪。`);
						} else if (slave.actualAge < 50) {
							r.push(`${he} died in ${his} prime.`);
						} else if (slave.actualAge < 65) {
							r.push(`${he} 度过了平凡的一生，无论好坏。`);
						} else if (slave.actualAge < 90) {
							r.push(`${he} 度过了漫长的一生，期间经历了许多。`);
						} else {
							r.push(`${he} 度过了极少有人能企及的漫长一生。`);
						}
						if (FutureSocieties.isActive('FSPaternalist') && slave.actualAge < 75) {
							r.push(`任由奴隶在你的照料下死去 <span class="red">severely damages</span> 你作为一位关爱奴隶的主人的形象，以及 <span class="red">calls into question</span> your paternalistic resolve. It's probably best that they don't find out that you finished in ${him} after the fact.`);
							FutureSocieties.Change("Paternalist", -10);
						}
					} else if (getPersonalAttention(slave.ID, "torture") && !onBedRest(V.PC, true)) {
						r.push(`As you begin to work <span class="pink bold">${slave.slaveName}</span> over, you find ${he} 很快对你的击打失去反应，于是你做了唯一合乎逻辑的事; hit ${him} harder. When ${he} 仍然无视你的努力，你决定进行 ${him} a cursory inspection. Turns out you managed to beat the life out of ${him}.`);
						if (FutureSocieties.isActive('FSPaternalist')) {
							r.push(`简直是为了取乐而用钝器把一名奴隶活活打死 <span class="red">completely ruins</span> 你作为一位关爱奴隶的主人的形象，以及 <span class="red">calls into question</span> 如果你真有家长式的价值观的话。`);
							FutureSocieties.Change("Paternalist", -40);
						}
					} else {
						r.push(`<span class="pink bold">${slave.slaveName}</span> failed to report in for a routine inspection, something that rarely occurs under your watch. It doesn't take long to track down the wayward slave.`);
						r.push(`${He} is found dead in ${his} 床上，已在夜间某个时候死去。 ${He} 最近健康状况非常差，所以你早料到会有这种可能。 ${slave.slaveName} died at the age of ${slave.actualAge};`);
						if (slave.actualAge < 10) {
							r.push(`${he} 度过了悲惨而短暂的一生。`);
						} else if (slave.actualAge < 20) {
							r.push(`${he} died far too young.`);
						} else if (slave.actualAge < 30) {
							r.push(`${he} 死于性奴本应正值盛年的年纪。`);
						} else if (slave.actualAge < 50) {
							r.push(`${he} died in ${his} prime.`);
						} else if (slave.actualAge < 65) {
							r.push(`${he} 度过了平凡的一生，无论好坏。`);
						} else if (slave.actualAge < 90) {
							r.push(`${he} 度过了漫长的一生，期间经历了许多。`);
						} else {
							r.push(`${he} 度过了极少有人能企及的漫长一生。`);
						}
						if (FutureSocieties.isActive('FSPaternalist') && slave.actualAge < 75) {
							r.push(`任由一名奴隶在你的照料下死去，会<span class="red">严重损害</span>你作为一位有爱心的奴隶主的形象，并<span class="red">让人质疑</span>你家长式的决心。`);
							FutureSocieties.Change("Paternalist", -10);
						}
					}
					break;
				}
			}
			App.Events.addNode(el, r);

			return el;
		}
	}
};
