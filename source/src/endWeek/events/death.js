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
						r.push(`你收到${V.arcadeName}员工的通报，其中一个柜子已经损坏，需要更换。看来<span class="pink bold">${slave.slaveName}，</span>被封在里面的性玩具，已经死了`);
						if (slave.physicalAge >= 70) {
							r.push(`自然地因老年而`);
						} else {
							r.push(`突然地，与...无关`);
						}
						r.push(`${his} 生存条件。 ${He} was a good unit; logs show ${he} 一直到最后一刻都在被操。`);
					} else if (slave.assignment === Job.DAIRY && V.dairyRestraintsSetting > 1) {
						r.push(`你收到${V.dairyName}员工的通报，其中一台正在使用的挤奶机已经停止产奶。检查后发现，看来<span class="pink bold">${slave.slaveName}，</span>被束缚在里面的奶牛，已经死了`);
						if (slave.physicalAge >= 70) {
							r.push(`自然地因老年而`);
						} else {
							r.push(`突然地，与...无关`);
						}
						r.push(`${his} 生存条件。 ${He} was a good cow; ${he} 给出了奶直到 ${his}死亡。`);
					} else if (slave.fuckdoll > 0) {
						r.push(`你的一个性爱玩偶的监控系统提醒你，里面装的奴隶已经死亡。看来<span class="pink bold">${slave.slaveName}</span>死了`);
						if (slave.physicalAge >= 70) {
							r.push(`自然地因老年而`);
						} else {
							r.push(`突然地，与...无关`);
						}
						r.push(`${his} living conditions. Thankfully the suit notifies its owner of such things; 尤其是偶尔会听到关于早期型号和恋尸癖的传闻。`);
					} else if (getPersonalAttention(slave.ID, "ravish") && !onBedRest(V.PC, true)) {
						r.push(`在连续第四次达到高潮后，你拍了拍 <span class="pink bold">${slave.slaveName}</span> on the ass for a job well done. To your chagrin, ${he}, 几乎滑稽地，翻倒在 ${his} side without changing position. ${He} 在性交过程中某个时刻昏了过去，你不确定是什么时候。 ${slave.slaveName} died at the age of ${slave.actualAge};`);
						if (slave.actualAge < 10) {
							r.push(`${he} 度过了悲惨而短暂的一生。`);
						} else if (slave.actualAge < 20) {
							r.push(`${he}死得太早了。`);
						} else if (slave.actualAge < 30) {
							r.push(`${he} 死于性奴本应正值盛年的年纪。`);
						} else if (slave.actualAge < 50) {
							r.push(`${he}在${his}的巅峰时期去世了。`);
						} else if (slave.actualAge < 65) {
							r.push(`${he} 度过了平凡的一生，无论好坏。`);
						} else if (slave.actualAge < 90) {
							r.push(`${he} 度过了漫长的一生，期间经历了许多。`);
						} else {
							r.push(`${he} 度过了极少有人能企及的漫长一生。`);
						}
					} else if (getPersonalAttention(slave.ID, "torture") && !onBedRest(V.PC, true)) {
						r.push(`在停止殴打<span class="pink bold">之后${slave.slaveName}</span> 去梳洗一番后，你回来发现 ${him} 已故。岁月夺走了 ${his} life before you could; 你不禁觉得有点被骗了。`);
					} else {
						r.push(`<span class="pink bold">${slave.slaveName}</span>没有前来报到接受例行检查，这种事在你的监管下很少发生。没过多久就找到了这个擅离职守的奴隶。`);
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
							r.push(`${he}死得太早了。`);
						} else if (slave.actualAge < 30) {
							r.push(`${he} 死于性奴本应正值盛年的年纪。`);
						} else if (slave.actualAge < 50) {
							r.push(`${he}在${his}的巅峰时期去世了。`);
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
						r.push(`You are notified by ${V.arcadeName} 有工作人员表示其中一个橱柜已经损坏，需要更换。看来是 <span class="pink bold">${slave.slaveName},</span> 被困在其中的性玩具因持续的催情剂注射而死于催情剂过量。 ${He} was a good unit; logs show ${he} 一直到最后一刻都在被操。`);
					} else if (slave.assignment === Job.DAIRY && V.dairyRestraintsSetting > 1) {
						r.push(`You are notified by ${V.dairyName} 一名被占用的挤奶员已停止生产。检查后发现 <span class="pink bold">${slave.slaveName},</span> 的奶牛被束缚其中，死于催情剂过量。如何 ${he} 是如何弄到它们的，但 ${he} was a good cow; ${he} gave milk up until ${his} death.`);
					} else if (slave.fuckdoll > 0) {
						r.push(`你的一个 Fuckdoll 的监控系统提醒你，其中的奴隶已经死亡。看起来 <span class="pink bold">${slave.slaveName}</span> has died of an aphrodisiac overdose. Thankfully the suit notifies its owner of such things; especially with the rumors of earlier models and necrophilia you hear occasionally. It does little to deal with the resulting mess of the orgasm ${he} 死亡发生在，然而。`);
					} else if (getPersonalAttention(slave.ID, "ravish") && !onBedRest(V.PC, true)) {
						r.push(`连续三次高潮之后，你还没有完全满足，但 <span class="pink bold">${slave.slaveName}</span> 正接近 ${his} 限制。幸运的是，快速注射一些催情剂就能解决这个问题，${he}'s back in for another round. Once you really get going and begin to near your end, ${he}痉挛`);
						if (canPenetrate(V.PC) || V.PC.clit >= 3) {
							r.push(`并开始严格管控`);
						} else {
							r.push(`和钱`);
						}
						r.push(`硬抵着你，把你推向高潮的极致。只有当你终于平复呼吸，想要评论 ${his} 令人印象深刻的高潮，你发现那是 ${his}最后的时刻。${slave.slaveName} 死于药物过量，时年 ${slave.actualAge};`);
						if (slave.actualAge < 10) {
							r.push(`${he} 度过了悲惨而短暂的一生。`);
						} else if (slave.actualAge < 20) {
							r.push(`${he}死得太早了。`);
						} else if (slave.actualAge < 30) {
							r.push(`${he} 死于性奴本应正值盛年的年纪。`);
						} else if (slave.actualAge < 50) {
							r.push(`${he}在${his}的巅峰时期去世了。`);
						} else if (slave.actualAge < 65) {
							r.push(`${he} 度过了平凡的一生，无论好坏。`);
						} else if (slave.actualAge < 90) {
							r.push(`${he} 度过了漫长的一生，期间经历了许多。`);
						} else {
							r.push(`${he} 度过了极少有人能企及的漫长一生。`);
						}
					} else if (getPersonalAttention(slave.ID, "torture") && !onBedRest(V.PC, true)) {
						r.push(`在短暂休息一下，停止抽打<span class="pink bold">${slave.slaveName}抽打</span>，享受片刻的强奸，${he} 由于你一直灌入的催情药，在特别强烈的高潮中抽搐僵直 ${him}. As you finish up, you can'忍不住注意到${he}已经完全瘫软了。稍一查看便发现你've fucked the life out of ${him}.`);
						SimpleSexAct.Player(slave);
					} else {
						r.push(`<span class="pink bold">${slave.slaveName}</span>没有前来报到接受例行检查，这种事在你的监管下很少发生。没过多久就找到了这个擅离职守的奴隶。`);
						r.push(`${He} is found dead in ${his}床，死于更早之前。从混乱的场面和表情来看，${his} face, ${he} 在特别强烈的高潮中死于心脏病发作，这是由大量催情药在……中引起的 ${his}系统。${slave.slaveName} died at the age of ${slave.actualAge};`);
						if (slave.actualAge < 10) {
							r.push(`${he} 度过了悲惨而短暂的一生。`);
						} else if (slave.actualAge < 20) {
							r.push(`${he}死得太早了。`);
						} else if (slave.actualAge < 30) {
							r.push(`${he} 死于性奴本应正值盛年的年纪。`);
						} else if (slave.actualAge < 50) {
							r.push(`${he}在${his}的巅峰时期去世了。`);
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
						r.push(`当你享受 <span class="pink bold">${slave.slaveName}</span> 的身体，你忍不住注意到${he}越来越少参与你的交配。你继续到结束，却发现你成功与一具尸体交配了！${He}最近身体很差，${his}的身体很可能只是不能承受几乎持续不断的性交带来的压力。考虑到继续下去的冲动，以及关于 ${his} 尸体还有余温，这或许是你的错，也许这该是让你重新控制住自己性欲的警钟。 ${slave.slaveName} died at the age of ${slave.actualAge};`);
						if (slave.actualAge < 10) {
							r.push(`${he} 度过了悲惨而短暂的一生。`);
						} else if (slave.actualAge < 20) {
							r.push(`${he}死得太早了。`);
						} else if (slave.actualAge < 30) {
							r.push(`${he} 死于性奴本应正值盛年的年纪。`);
						} else if (slave.actualAge < 50) {
							r.push(`${he}在${his}的巅峰时期去世了。`);
						} else if (slave.actualAge < 65) {
							r.push(`${he} 度过了平凡的一生，无论好坏。`);
						} else if (slave.actualAge < 90) {
							r.push(`${he} 度过了漫长的一生，期间经历了许多。`);
						} else {
							r.push(`${he} 度过了极少有人能企及的漫长一生。`);
						}
						if (FutureSocieties.isActive('FSPaternalist') && slave.actualAge < 75) {
							r.push(`任由奴隶在你的照料下死去 <span class="red"> 严重损害了 </span> 你作为一位关爱奴隶的主人的形象，以及 <span class="red"> 引起了对 </span> 你家长式决心的质疑。最好他们不知道你已经结束在 ${him}事后再追查。`);
							FutureSocieties.Change("Paternalist", -10);
						}
					} else if (getPersonalAttention(slave.ID, "torture") && !onBedRest(V.PC, true)) {
						r.push(`当你开始<span class="pink bold">${slave.slaveName}</span>时，你发现${he} 很快对你的击打失去反应，于是你做了唯一合乎逻辑的事; hit ${him}越来越困难。当${he} 仍然无视你的努力，你决定进行 ${him} a cursory inspection. Turns out you managed to beat the life out of ${him}.`);
						if (FutureSocieties.isActive('FSPaternalist')) {
							r.push(`简直是为了取乐而用钝器把一名奴隶活活打死 <span class="red">completely ruins</span> 你作为一位关爱奴隶的主人的形象，以及 <span class="red">calls into question</span> 如果你真有家长式的价值观的话。`);
							FutureSocieties.Change("Paternalist", -40);
						}
					} else {
						r.push(`<span class="pink bold">${slave.slaveName}</span>没有前来报到接受例行检查，这种事在你的监管下很少发生。没过多久就找到了这个擅离职守的奴隶。`);
						r.push(`${He} is found dead in ${his} 床上，已在夜间某个时候死去。 ${He} 最近健康状况非常差，所以你早料到会有这种可能。 ${slave.slaveName} died at the age of ${slave.actualAge};`);
						if (slave.actualAge < 10) {
							r.push(`${he} 度过了悲惨而短暂的一生。`);
						} else if (slave.actualAge < 20) {
							r.push(`${he}死得太早了。`);
						} else if (slave.actualAge < 30) {
							r.push(`${he} 死于性奴本应正值盛年的年纪。`);
						} else if (slave.actualAge < 50) {
							r.push(`${he}在${his}的巅峰时期去世了。`);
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
