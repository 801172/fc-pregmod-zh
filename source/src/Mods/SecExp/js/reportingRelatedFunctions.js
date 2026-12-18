/**
 * Returns the effect (if any) the Special Force provides.
 * @param {string} [report] which report is this function being called from.
 * @param {string} [section=''] which sub section (if any) is this function being called from.
 * @returns {{text:string, bonus:number}}
 */
App.Mods.SecExp.assistanceSF = function(report, section = '') {
	const size = V.SF.Toggle && V.SF.Active >= 1 ? App.Mods.SF.upgrades.total() : 0;
	let r = ``; let bonus = 0;
	if (size > 10) {
		if (report === 'authority' || report === 'trade') {
			r += `拥有一支强大的特种部队会提高${report === 'authority' ? 'your authority' : 'trade security'}。`;
			bonus += size / 10;
		} else if (report === 'security') {
			r += `拥有一支强大的特别部队会吸引许多${section === 'militia' ? 'citizens' : 'mercenaries'}，他们希望自己能够与之并肩作战。`;
			if (section === 'militia') {
				bonus *= 1 + (random(1, (Math.round(size / 10))) / 20); // not sure how high size goes, so I hope this makes sense
			} else if (section === 'mercs') {
				bonus += random(1, Math.round(size / 10));
			}
		}
	}
	return {text: r, bonus: bonus};
};

/**
 * Returns the effect of a campaign launched from the PR hub.
 * @param {string} [focus] campaign option to check against.
 * @returns {{text:string, effect:number}}}
 */
App.Mods.SecExp.propagandaEffects = function(focus) {
	let t = ``; let increase = 0;
	if (V.secExpEnabled > 0 && V.SecExp.buildings.propHub && V.SecExp.buildings.propHub.upgrades.campaign >= 1 && V.SecExp.buildings.propHub.focus === focus) {
		let campaign; let modifier;
		const forcedViewing = V.SecExp.edicts.propCampaignBoost === 1;
		const noRecruiter = V.SecExp.buildings.propHub.recruiterOffice === 0 || V.RecruiterID === 0;
		const recruiterActive = V.SecExp.buildings.propHub.recruiterOffice && V.RecruiterID > 0;
		switch (focus) {
			case "social engineering":
				campaign = 'societal engineering';
				modifier = forcedViewing ? V.SecExp.buildings.propHub.upgrades.campaign : 1;
				if (noRecruiter) {
					increase += (forcedViewing ? 2 : 1) * modifier;
				} else if (recruiterActive) {
					increase += modifier + Math.floor((S.Recruiter.intelligence + S.Recruiter.intelligenceImplant) / 32);
				}
				break;
			case "recruitment":
				campaign = 'militia recruitment';
				modifier = forcedViewing ? 0.2 : 0.15;
				if (noRecruiter) {
					increase += modifier + (forcedViewing ? 0.1 : 0.05);
				} else if (recruiterActive) {
					increase += modifier + Math.floor((S.Recruiter.intelligence + S.Recruiter.intelligenceImplant) / 650);
				}
				break;
			case "immigration":
				modifier = forcedViewing ? V.SecExp.buildings.propHub.upgrades.campaign : 1;
				if (noRecruiter) {
					increase += (forcedViewing ? random(1, 4) : random(1, 2)) * modifier;
				} else if (recruiterActive) {
					increase += modifier + Math.floor((S.Recruiter.intelligence + S.Recruiter.intelligenceImplant) / 16);
				}
				t = `你在自由城市外的广告宣传为你的生态建筑大门带来了更多人。`;
				break;
			case "enslavement":
				modifier = forcedViewing ? V.SecExp.buildings.propHub.upgrades.campaign : 1;
				if (noRecruiter) {
					increase += (forcedViewing ? random(0, 4) : random(0, 2)) * modifier;
				} else if (recruiterActive) {
					increase += modifier + Math.floor((S.Recruiter.intelligence + S.Recruiter.intelligenceImplant) / 16);
				}
				t = `许多人被你的广告宣传活动吸引。`;
				break;
		}

		if (focus === "social engineering" || focus === "recruitment") {
			t += `<span class='green'>你的宣传运动有助于推进你的${campaign}事业。`;
			if (recruiterActive) {
				t += ` <span class='slave-name'>${SlaveFullName(S.Recruiter)}</span>正在为你的${campaign}竞选造势。`;
			}
			t += `</span>`;
		}
	}
	return {text: t, effect: Math.round(increase)};
};

App.Mods.SecExp.slavesDamaged = function(adjustValue) {
	V.NPCSlaves -= Math.trunc((V.NPCSlaves / V.ASlaves) * adjustValue);
	V.menials -= Math.trunc((V.menials / V.ASlaves) * adjustValue);
	V.fuckdolls -= Math.trunc((V.fuckdolls / V.ASlaves) * adjustValue);
	V.menialBioreactors -= Math.trunc((V.menialBioreactors / V.ASlaves) * adjustValue);
};

App.Mods.SecExp.updateFacilityDamage = function(facility) {
	let text = ``;
	let securityEffect = 0;
	let crimeEffect = 0;
	let growthEffect = 0;
	if (V.SecExp.rebellions.repairTime[facility] !== undefined) {
		if (facility === 'assistant') {
			text += `助手的中枢 CPU 核心瘫痪后，管理安保成为一项困难得多的任务。不可避免地，一些细小但重要的细节会从你的特工眼皮底下溜过。`;
			securityEffect = 1;
			crimeEffect = 1;
		} else if (facility === 'reactor') {
			text += `上次叛乱对反应堆造成的损坏极为严重。企业和市民只能依靠辅助发电机提供的不稳定且有限的电力艰难维持运转。`;
			growthEffect = random(1, 2);
		} else if (facility === 'waterway') {
			text += `对生态建筑供水系统造成的破坏会阻碍移民，并导致一些最贫困的居民死亡。`;
			V.lowerClass -= random(20, 40);
			V.middleClass -= random(10, 20);
			V.upperClass -= random(10, 20);
			V.topClass -= random(10, 20);
		} else if (facility === 'arc') {
			text += `最近的叛乱让生态巨城伤痕累累，修复它的责任落在其所有者身上。`;
			cashX(-5000, "personalBusiness");
		}
		text += ` 完成维修工作还需要 ${numberWithPluralOne(V.SecExp.rebellions.repairTime[facility], 'week')}。`;

		V.SecExp.rebellions.repairTime[facility]--;
		IncreasePCSkills('engineering', 0.1);
		if (V.SecExp.rebellions.repairTime[facility] <= 0) {
			delete V.SecExp.rebellions.repairTime[facility];
		}
	}
	return {
		text: text, security: securityEffect, crime: crimeEffect, growth: growthEffect
	};
};

/** Returns the how effective the selected commander is.
 * @param {string} passage if "handler" only numbers are returned else a string.
 */
App.Mods.SecExp.commanderEffectiveness = function(passage) {
	const r = [];
	const oldRep = V.rep;
	const oldAuth = V.SecExp.core.authority;
	const commander = V.SecExp.war.commander;
	const inHandler = passage === "handler";
	const {
		HisA,
		himA,
	} = getPronouns(V.assistant.personality > 0 ? assistant.pronouns().main : {pronoun: App.Data.Pronouns.Kind.ai}).appendSuffix("一个");
	const {hisP} = getPronouns(V.PC).appendSuffix("P");

	let woundChance = 5; // leader has a base chance of 5% to get wounded
	let slaveMod = 0;
	let mercMod = 0;
	let militiaMod = 0;
	let SFMod = 0;
	let enemyMod = 0;
	let atkMod = 0;
	let defMod = 0;
	let tacChance = 0;
	let slave;
	const isBodyguard = commander === "Bodyguard";

	switch (commander) {
		case "PC":
			if (inHandler) {
				if (V.SecExp.core.authority <= 2500 && V.SecExp.core.authority > 1000) {
					slaveMod -= 0.10;
				} else if (V.SecExp.core.authority <= 1000) {
					slaveMod -= 0.25;
				} else if (V.SecExp.core.authority >= 5000 && V.SecExp.core.authority < 15000) {
					slaveMod += 0.10;
				} else if (V.SecExp.core.authority >= 15000) {
					slaveMod += 0.25;
				}
				if (["escort", "prostitute", "servant"].includes(V.PC.career)) {
					slaveMod += 0.10;
				} else if (V.PC.career === "child prostitute" && V.PC.visualAge >= V.minimumSlaveAge) {
					slaveMod += 0.05;
				} else if (["slaver", "slave overseer", "slave tender"].includes(V.PC.career)) {
					slaveMod -= 0.10;
				}
				if (V.rep <= 2500 && V.rep > 1000) {
					militiaMod -= 0.10;
				} else if (V.rep <= 1000) {
					militiaMod -= 0.25;
				} else if (V.rep >= 5000 && V.rep < 15000) {
					militiaMod += 0.10;
				} else if (V.rep >= 15000) {
					militiaMod += 0.25;
				}
				if (V.PC.career === "celebrity" || V.PC.career === "capitalist") {
					militiaMod += 0.10;
				} else if (V.PC.career === "gang" || V.PC.career === "escort") {
					militiaMod -= 0.10;
				}
				if (V.PC.career === "mercenary" || V.PC.skill.warfare > 75) {
					mercMod += 0.10;
					SFMod += 0.10;
				} else if (V.PC.career === "wealth" || V.PC.career === "servant") {
					mercMod -= 0.10;
					SFMod -= 0.10;
				}
				if (V.rep >= 15000) {
					enemyMod -= 0.10;
				}
				if (V.PC.skill.warfare <= 25 && V.PC.skill.warfare > 10) {
					atkMod -= 0.15;
					tacChance -= 0.15;
				} else if (V.PC.skill.warfare <= 10) {
					atkMod -= 0.20;
					defMod -= 0.10;
					tacChance -= 0.30;
				} else if (V.PC.skill.warfare >= 50 && V.PC.skill.warfare < 75) {
					atkMod += 0.15;
					tacChance += 0.15;
				} else if (V.PC.skill.warfare >= 75) {
					atkMod += 0.20;
					defMod += 0.10;
					tacChance += 0.30;
				}
				// 80% chance of increasing warfare
				if (V.PC.skill.warfare < 100 && random(1, 100) <= 80) {
					V.SecExp.war.gainedWarfare = 1;
					IncreasePCSkills('warfare', 10);
					V.PC.skill.warfare = Math.clamp(V.PC.skill.warfare, -100, 100);
				}
				// does the PC get wounded?
				if (V.PC.career === "mercenary" || V.PC.career === "gang") {
					woundChance -= 3;
				} else if (V.PC.skill.warfare >= 75) {
					woundChance -= 2;
				}
				if (V.PC.physicalAge >= 60) {
					woundChance += 1;
				}
				if (V.PC.belly > 5000) {
					woundChance += 1;
				}
				if (V.PC.boobs >= 1000) {
					woundChance += 1;
				}
				if (V.PC.butt >= 4) {
					woundChance += 1;
				}
				if (V.PC.preg >= 30) {
					woundChance += 1;
				}
				if (V.PC.balls >= 20) {
					woundChance += 1;
				}
				if (V.PC.balls >= 9) {
					woundChance += 1;
				}
				if (random(1, 100) <= woundChance) {
					V.SecExp.war.leaderWounded = 1;
					militiaMod -= 0.2;
					slaveMod -= 0.2;
					mercMod -= 0.2;
					SFMod -= 0.2;
					enemyMod += 0.2;
					healthDamage(V.PC, 60);
				}
			} else {
				r.push(`你决定亲自领导你的生态建筑防御。`);
				if (App.Mods.SecExp.battle.deployedUnits('militia') >= 1) {
					if (oldRep <= 2500) {
						if (oldRep > 1000) {
							r.push(`你在自己的生态建筑居民中并不特别受欢迎，因此你的出现几乎无法安抚志愿者。`);
						} else {
							r.push(`正如你低下的声望所证明的那样，你的志愿者并不怎么喜欢与你相处。在他们看来，你的存在与其说是助力，不如说是妨碍。`);
						}
						if (V.PC.career === "celebrity") {
							r.push(`不过，你过去的知名度确实有一定分量，许多人都期待与一位名人并肩作战。`);
						} else if (V.PC.career === "capitalist") {
							r.push(`不过，你过去作为著名风险投资家的经历确实有些分量，许多人也相信你的狡黠能在即将到来的战斗中拯救他们。`);
						} else if (V.PC.career === "gang") {
							r.push(`你的过去让局面更加艰难。许多人仍记得你是那个曾站在他们枪口另一边的帮派头目。`);
						} else if (V.PC.career === "escort") {
							r.push(`你的过往让局面更加棘手。许多人仍记得你曾当过应召女郎，怀疑你在战斗中派不上任何用场。`);
						} else if (V.PC.career === "mercenary") {
							r.push(`不过，你过去的雇佣兵经历确实有些分量，许多人都期待与一位久经沙场的人物并肩作战。`);
						}
					} else if (oldRep >= 5000) {
						if (oldRep < 15000) {
							r.push(`你的市民很荣幸，他们的生态建筑主人愿意将 ${hisP} 生命置于危险之中。`);
						} else {
							r.push(`志愿者中许多人对你的出现感到敬畏；他们从没想过会与自己著名的生态建筑主人并肩作战。`);
						}
						if (V.PC.career === "celebrity") {
							r.push(`他们认为能与像你这样有着显赫过去的人并肩作战是无价的机会。你的名人过往仍有分量。`);
						} else if (V.PC.career === "capitalist") {
							r.push(`他们认为能与当代最伟大的资本主义巨鳄之一并肩作战是无价的机会。有这样出色的头脑站在他们一边，只会带来胜利！`);
						} else if (V.PC.career === "gang") {
							r.push(`然而，你的过去帮不了你。许多人仍记得你是那个曾经站在他们枪口另一边的帮派头目。`);
						} else if (V.PC.career === "escort") {
							r.push(`然而你的过去帮不了你。许多人仍记得你过去做陪侍的职业，并怀疑你在战斗中能有什么用处。`);
						} else if (V.PC.career === "mercenary") {
							r.push(`你过去的雇佣兵经历确实有一定分量，许多人都期待与一位久经沙场的名人并肩作战。`);
						}
					}
				}
				if (App.Mods.SecExp.battle.deployedUnits('slaves') >= 1) {
					if (oldAuth <= 2500) {
						if (oldAuth > 1000) {
							r.push(`你的奴隶士兵对你的归属感远不如应有的那样强，因为你的权威远非绝对。`);
						} else {
							r.push(`你的奴隶士兵经常公然叛乱。只有处决的威胁才能让他们循规蹈矩。`);
						}
						if (V.PC.career === "escort") {
							r.push(`幸运的是，由于你过去当过伴游，许多人对你抱有一定程度的亲近感。`);
						} else if (V.PC.career === "servant") {
							r.push(`幸运的是，由于你过去当过仆从，许多人对你抱有一定程度的亲近感。`);
						} else if (V.PC.career === "slaver") {
							r.push(`你过去作为臭名昭著的奴隶贩子的经历让情况更糟。`);
						} else if (V.PC.career === "mercenary") {
							r.push(`你过去的雇佣兵经历颇有分量，许多人都期待与一位身经百战的名人并肩作战。`);
						}
					} else if (oldAuth >= 5000) {
						if (oldAuth < 15000) {
							r.push(`由于你的权威很高，你的奴隶士兵表现出惊人的纪律性。`);
						} else {
							r.push(`你的奴隶士兵表现出近乎狂热的军事纪律。你的绝对权威对他们有很大的影响。`);
						}
						if (V.PC.career === "escort") {
							r.push(`由于你过去当过陪侍，许多人对你有一种本能的亲近感。`);
						} else if (V.PC.career === "servant") {
							r.push(`由于你过去做过仆役，许多人对你有一种本能的亲近感。`);
						} else if (V.PC.career === "slaver") {
							r.push(`不过，偶尔还是能看到一些叛逆的眼神。在他们眼里，你作为奴隶贩子的过去永远会给你蒙上阴暗的色彩。`);
						} else if (V.PC.career === "mercenary") {
							r.push(`你过去的雇佣兵经历颇有分量，许多人都期待与一位身经百战的名人并肩作战。`);
						}
					}
				}
				if (App.Mods.SecExp.battle.deployedUnits('mercs') >= 1) {
					const mercLoyalty = App.Mods.SecExp.mercenaryAvgLoyalty();
					if (mercLoyalty <= 25) {
						if (mercLoyalty <= 10) {
							r.push(`你的雇佣兵几乎懒得假装忠诚；他们的战斗表现显然只是勉强合格。`);
						} else {
							r.push(`你的出现几乎无法激励雇佣兵行动；他们的忠诚正在绷紧，表现也受到影响。`);
						}
						if (V.PC.career === "mercenary") {
							r.push(`幸好，他们很敬重一个同样靠当雇佣兵发家致富的人。`);
						} else if (V.PC.career === "wealth") {
							r.push(`他们毫不掩饰对那些生来富有、而非靠血汗与泪水挣得财富之人的蔑视。`);
						} else if (V.PC.career === "servant") {
							r.push(`他们毫不掩饰对被一个昔日的仆人呼来喝去的厌恶。`);
						} else if (V.PC.career === "BlackHat") {
							r.push(`他们毫不掩饰对听命于某个无良码农的厌恶。`);
						}
					} else if (mercLoyalty >= 50) {
						if (mercLoyalty < 75) {
							r.push(`你的雇佣兵已准备好为你拼尽全力作战，他们的忠诚证明了你的领导能力。`);
						} else {
							r.push(`你的雇佣兵以堪比宗教狂热分子的战斗狂热作战。他们对你的忠诚是绝对的。`);
						}
						if (V.PC.career === "mercenary") {
							r.push(`他们非常愿意追随一个曾经和他们一样做过雇佣枪手的人。`);
						} else if (V.PC.career === "wealth") {
							r.push(`不幸的是，许多人仍然怨恨你生来就拥有财富和权力，而不是通过血汗和泪水挣来的。`);
						} else if (V.PC.career === "servant") {
							r.push(`不幸的是，有些人仍然对被一个前仆人呼来喝去心怀不满。`);
						} else if (V.PC.career === "BlackHat") {
							r.push(`不幸的是，有些人仍然对被一个不择手段的黑客呼来喝去心怀不满。`);
						}
					}
					if (oldRep >= 15000) {
						r.push(`你的声望如此之高，你的名字本身就蕴含着力量。有你在战场上，即便最坚韧的战士也会心怀恐惧。`);
					}
				}
				if (V.SF.Toggle && V.SF.Active >= 1 && V.SecExp.war.deploySF) {
					if (V.PC.career === "mercenary" || V.PC.career === "slaver" || V.PC.career === "capitalist" || V.PC.career === "gang" || V.PC.skill.warfare > 75) {
						r.push(`${V.SF.Lower}的士兵已准备好并愿意追随你投入战斗，对你的过往经验充满信心。`);
					} else if (V.PC.career === "wealth" || V.PC.career === "medicine" || V.PC.career === "engineer") {
						r.push(`${V.SF.Lower}的士兵虽然忠诚，但并不热衷于服从一个没有领导经验之人的命令。`);
					} else if (V.PC.career === "servant") {
						r.push(`${V.SF.Lower}的士兵们虽然忠诚，但并不热衷于听从一个前仆人的命令。`);
					} else if (V.PC.career === "escort") {
						r.push(`${V.SF.Lower}的士兵们虽然忠诚，但并不热衷于听从一个前应召女郎的命令。`);
					} else if (V.PC.career === "BlackHat") {
						r.push(`${V.SF.Lower}的士兵虽然忠诚，但并不热衷于听从一个可疑的入侵专家的命令。`);
					}
				}
				if (V.PC.skill.warfare <= 25 && V.PC.skill.warfare > 10) {
					r.push(`你在军事方面的缺乏经验对部队的表现和作战计划的有效性产生了负面影响。`);
				} else if (V.PC.skill.warfare <= 10) {
					r.push(`你对军事事务的无知严重损害了部队的表现和作战计划的有效性。`);
				} else if (V.PC.skill.warfare >= 50) {
					r.push(`你在军事方面的经验对部队的表现和作战计划的有效性产生了积极影响。`);
				} else if (V.PC.skill.warfare >= 75) {
					r.push(`你在军事事务上的丰富经验对你的部队表现和作战计划的有效性有着重大的积极影响。`);
				}
				if (V.SecExp.war.gainedWarfare) {
					r.push(`战场经验增进了你对战事的理解，使你成为更出色的指挥官。`);
				}
				if (V.PC.health.shortDamage >= 60) {
					r.push(`在战斗中<span class="red">你受了伤。</span>你的军医保证这不会危及生命，但接下来几周你会比较虚弱。`);
				}
			}
			break;
		case "assistant":
			if (inHandler) {
				if (V.rep < 10000 && V.SecExp.core.authority < 10000) {
					militiaMod -= 0.15;
					slaveMod -= 0.15;
					mercMod -= 0.15;
					SFMod -= 0.15;
				}
				if (V.assistant.power === 0) {
					atkMod -= 0.10;
					defMod -= 0.10;
					tacChance -= 0.20;
				} else if (V.assistant.power === 2) {
					atkMod += 0.10;
					defMod += 0.10;
					tacChance += 0.20;
				} else if (V.assistant.power >= 3) {
					atkMod += 0.15;
					defMod += 0.15;
					tacChance += 0.30;
				}
			} else {
				r.push(`${V.assistant.name}率领部队。`);
				if (App.Mods.SecExp.battle.deployedUnits('mercs') >= 1 || App.Mods.SecExp.battle.deployedUnits('militia') >= 1 || App.Mods.SecExp.battle.deployedUnits('slaves') >= 1) {
					r.push(`没有士兵会信任计算机来担任他们的指挥官，`);
					if (oldRep < 10000 && oldAuth < 10000) {
						r.push(`任何算法都无法替代经验，`);
						if (V.assistant.power === 0) {
							r.push(`and as expected,`);
						} else {
							r.push(`however,`);
						}
					} else {
						r.push(`但他们足够信任你，不会质疑你的决定，`);
						if (V.assistant.power === 0) {
							r.push(`however`);
						} else {
							r.push(`and`);
						}
					}
				} else {
					r.push(`You find`);
				}
				if (V.assistant.power === 0) {
					r.push(`你的助手在外勤中表现相当糟糕，因为${himA}可用的计算能力有限。`);
				} else if (V.assistant.power === 1) {
					r.push(`你的助手表现尚可。虽然没什么值得大书特书的，但你的人还是颇感惊喜。`);
				} else if (V.assistant.power === 2) {
					r.push(`你的助手表现出色。${HisA}升级后的算力让${himA}能够密切监控战场，提升部队效率和作战计划的效果。`);
				} else if (V.assistant.power >= 3) {
					r.push(`你的助手表现出色。${HisA} 庞大的计算能力让 ${himA} 能在战场上无处不在，极大提升了部队的效率以及你的作战计划的有效性。`);
				}
			}
			break;
		case "Bodyguard":
		case "HeadGirl":
			slave = S[commander];
			/* eslint-disable no-case-declarations */
			const CareerGivesBonus = App.Data.Careers.Leader[isBodyguard ? "bodyguard" : "HG"].includes(slave.career) || App.Data.misc.secExCombatPrestige.includes(slave.prestigeDesc);
			const TotalIntelligence = slave.intelligence + slave.intelligenceImplant;

			if (inHandler) {
				if (slave.devotion < -20) {
					slaveMod -= 0.15;
				} else if (slave.devotion > 50) {
					slaveMod += 0.15;
				}
				if ((V.rep < 10000 && V.SecExp.core.authority < 10000) || slave.prestige < 1) {
					militiaMod -= 0.15;
					mercMod -= 0.15;
					SFMod -= 0.15;
				} else if (slave.prestige >= 2) {
					militiaMod += 0.10;
					mercMod += 0.10;
					SFMod += 0.10;
				}
				if (CareerGivesBonus && TotalIntelligence > 95) {
					atkMod += 0.25;
					defMod += 0.25;
					tacChance += 0.50;
				} else if (TotalIntelligence > 95) {
					atkMod += 0.20;
					defMod += 0.15;
					tacChance += 0.35;
				} else if (CareerGivesBonus && TotalIntelligence > 50) {
					atkMod += 0.15;
					defMod += 0.10;
					tacChance += 0.25;
				} else if (TotalIntelligence > 50) {
					atkMod += 0.10;
					defMod += 0.10;
					tacChance += 0.20;
				} else if (CareerGivesBonus && TotalIntelligence > 15) {
					atkMod += 0.10;
					defMod += 0.05;
					tacChance += 0.15;
				} else if (TotalIntelligence > 15) {
					atkMod += 0.05;
					defMod += 0.05;
					tacChance += 0.10;
				} else if (!CareerGivesBonus && TotalIntelligence < -15) {
					atkMod -= 0.10;
					defMod -= 0.10;
					tacChance -= 0.15;
				} else if (TotalIntelligence < -15) {
					atkMod -= 0.05;
					defMod -= 0.05;
					tacChance -= 0.10;
				} else if (!CareerGivesBonus && TotalIntelligence < -50) {
					atkMod -= 0.35;
					defMod -= 0.35;
					tacChance -= 0.50;
				} else if (TotalIntelligence < -50) {
					atkMod -= 0.25;
					defMod -= 0.25;
					tacChance -= 0.35;
				}
				// does she get wounded?
				if (slave.skill.combat > 30) {
					woundChance -= 3;
				}
				woundChance -= 0.25 * (getLimbCount(slave, 105));
				if (slave.health.condition >= 50) {
					woundChance -= 1;
				}
				if (slave.weight > 130) {
					woundChance += 1;
				}
				if (slave.muscles < -30) {
					woundChance += 1;
				}
				if (getBestVision(slave) === 0) {
					woundChance += 1;
				}
				if (slave.heels === 1) {
					woundChance += 1;
				}
				if (slave.boobs >= 1400) {
					woundChance += 1;
				}
				if (slave.butt >= 6) {
					woundChance += 1;
				}
				if (slave.belly >= 10000) {
					woundChance += 1;
				}
				if (slave.dick >= 8) {
					woundChance += 1;
				}
				if (slave.balls >= 8) {
					woundChance += 1;
				}
				if (TotalIntelligence < -95) {
					woundChance += 1;
				}
				if (random(1, 100) <= woundChance) {
					V.SecExp.war.leaderWounded = 1;
					militiaMod -= 0.2;
					slaveMod -= 0.2;
					mercMod -= 0.2;
					SFMod -= 0.2;
					enemyMod += 0.2;
				}
				// 60% chance of getting combat skill if not already have it
				if (slave.skill.combat < 70 && random(1, 100) <= 60) {
					V.SecExp.war.gainedCombat = 1;
					slave.skill.combat += 5 + Math.floor((slave.intelligence + slave.intelligenceImplant) / 64);
				}
			} else {
				const {
					His, He,
					his, he, him
				} = getPronouns(slave);
				r.push(`你的${isBodyguard ? 'bodyguard' : 'Head Girl'}率领着部队。`);
				if (App.Mods.SecExp.battle.deployedUnits('slaves') >= 1) {
					if (slave.devotion < -20) {
						r.push(`${His} 的低忠诚度会对你奴隶士兵的士气产生负面影响。`);
					} else if (slave.devotion > 51) {
						r.push(`${His}对你的忠诚对奴隶士兵的士气有积极影响，他们为能被自己人领导而自豪。`);
					}
				}
				if (oldRep < 10000 && oldAuth < 10000 || slave.prestige < 1) {
					if (App.Mods.SecExp.battle.deployedUnits('militia') >= 1) {
						r.push(`Your volunteers`);
						if (App.Mods.SecExp.battle.deployedUnits('slaves') >= 1) {
							r.push(`however`);
						}
						r.push(`并不热衷于让一个奴隶成为`);
						if (V.SF.Toggle && V.SF.Active >= 1 && App.Mods.SecExp.battle.deployedUnits('mercs') === 1 && V.SecExp.war.deploySF) {
							r.push(`指挥官，你的雇佣兵和士兵也不是。`);
						} else if (App.Mods.SecExp.battle.deployedUnits('mercs') >= 1) {
							r.push(`指挥官，你的雇佣兵也不是。`);
						} else if (V.SF.Toggle && V.SF.Active >= 1 && V.SecExp.war.deploySF) {
							r.push(`指挥官，你的士兵也不是。`);
						} else {
							r.push(`commander.`);
						}
					} else if (V.SF.Toggle && V.SF.Active >= 1 && App.Mods.SecExp.battle.deployedUnits('mercs') === 1 && V.SecExp.war.deploySF) {
						r.push(`你的雇佣兵和士兵`);
						if (App.Mods.SecExp.battle.deployedUnits('slaves') >= 1) {
							r.push(`however`);
						}
						r.push(`对让奴隶担任指挥官并不热心。`);
					} else if (App.Mods.SecExp.battle.deployedUnits('mercs') >= 1) {
						r.push(`Your mercenaries`);
						if (App.Mods.SecExp.battle.deployedUnits('slaves') >= 1) {
							r.push(`however`);
						}
						r.push(`对让奴隶担任指挥官并不热心。`);
					} else if (V.SF.Toggle && V.SF.Active >= 1 && V.SecExp.war.deploySF) {
						r.push(`Your soldiers`);
						if (App.Mods.SecExp.battle.deployedUnits('slaves') >= 1) {
							r.push(`however`);
						}
						r.push(`对让奴隶担任指挥官并不热心。`);
					}
				} else if (slave.prestige >= 2) {
					if (App.Mods.SecExp.battle.deployedUnits('militia') >= 1) {
						r.push(`你的`);
						if (App.Mods.SecExp.battle.deployedUnits('mercs') === 1 && V.SF.Toggle && V.SF.Active >= 1 && V.SecExp.war.deploySF) {
							r.push(`志愿者，你的雇佣兵和士兵们很高兴有这样一位声望显赫的人担任他们的指挥官，几乎忘了${he}是个奴隶。`);
						} else if (App.Mods.SecExp.battle.deployedUnits('mercs') >= 1) {
							r.push(`志愿兵和你的雇佣兵都为有这样一位声名显赫的人担任指挥官而欣喜，几乎忘了 ${he} 是个奴隶。`);
						} else if (V.SF.Toggle && V.SF.Active >= 1 && V.SecExp.war.deploySF) {
							r.push(`志愿兵和你的士兵都为有这样一位声名显赫的人担任指挥官而欣喜，几乎忘了 ${he} 是个奴隶。`);
						} else {
							r.push(`志愿者们很高兴有这样一位有声望的人担任指挥官，几乎忘了${he}是奴隶。`);
						}
					} else if (App.Mods.SecExp.battle.deployedUnits('mercs') === 1 && V.SF.Toggle && V.SF.Active >= 1 && V.SecExp.war.deploySF) {
						r.push(`你的雇佣兵和士兵很高兴有如此显赫的人物担任指挥官，几乎忘了${he}是个奴隶。`);
					} else if (App.Mods.SecExp.battle.deployedUnits('mercs') >= 1) {
						r.push(`你的雇佣兵们很高兴有如此有声望的人担任他们的指挥官，几乎忘了${he}是个奴隶。`);
					} else if (V.SF.Toggle && V.SF.Active >= 1 && V.SecExp.war.deploySF) {
						r.push(`你的士兵们很高兴有如此有声望的人担任他们的指挥官，几乎忘了${he}是个奴隶。`);
					}
				} else {
					if (App.Mods.SecExp.battle.deployedUnits('militia') >= 1) {
						r.push(`Your volunteers`);
						if (App.Mods.SecExp.battle.deployedUnits('slaves') >= 1) {
							r.push(`however`);
						}
						r.push(`并不热衷于让一个奴隶成为`);
						if (App.Mods.SecExp.battle.deployedUnits('mercs') === 1 && V.SF.Toggle && V.SF.Active >= 1 && V.SecExp.war.deploySF) {
							r.push(`指挥官，你的雇佣兵和士兵也不是，但他们足够信任你，不会质疑你的决定。`);
						} else if (App.Mods.SecExp.battle.deployedUnits('mercs') >= 1) {
							r.push(`指挥官，而且也不是你的雇佣兵，但他们足够信任你，不会质疑你的决定。`);
						} else if (V.SF.Toggle && V.SF.Active >= 1 && V.SecExp.war.deploySF) {
							r.push(`指挥官，而且也不是你的士兵，但他们足够信任你，不会质疑你的决定。`);
						} else {
							r.push(`指挥官，但他们足够信任你，不会质疑你的决定。`);
						}
					} else if (App.Mods.SecExp.battle.deployedUnits('mercs') === 1 && V.SF.Toggle && V.SF.Active >= 1 && V.SecExp.war.deploySF) {
						r.push(`你的雇佣兵和士兵`);
						if (App.Mods.SecExp.battle.deployedUnits('slaves') >= 1) {
							r.push(`however,`);
						}
						r.push(`对让一个奴隶当指挥官并不热情，但足够信任你，不会质疑你的决定。`);
					} else if (App.Mods.SecExp.battle.deployedUnits('mercs') >= 1) {
						r.push(`Your mercenaries`);
						if (App.Mods.SecExp.battle.deployedUnits('slaves') >= 1) {
							r.push(`however,`);
						}
						r.push(`对让一个奴隶当指挥官并不热情，但足够信任你，不会质疑你的决定。`);
					} else if (V.SF.Toggle && V.SF.Active >= 1 && V.SecExp.war.deploySF) {
						r.push(`Your soldiers`);
						if (App.Mods.SecExp.battle.deployedUnits('slaves') >= 1) {
							r.push(`however,`);
						}
						r.push(`对让一个奴隶当指挥官并不热情，但足够信任你，不会质疑你的决定。`);
					}
				}

				if (CareerGivesBonus && TotalIntelligence > 95) {
					r.push(`凭借${his}的经验和${his}的卓越才智，${he}能够利用最微小的战术优势，使你的部队非常高效。`);
				} else if (TotalIntelligence > 95) {
					r.push(`尽管${he}缺乏经验，但${his}过人的智慧使${him}能够抓住并利用战场提供给${him}的任何战术优势。`);
				} else if (CareerGivesBonus && TotalIntelligence > 50) {
					r.push(`${he}兼具经验与智慧，作为你的指挥官表现出色。${His}的能力大大提高了部队的效率。`);
				} else if (TotalIntelligence > 50) {
					r.push(`尽管作为领导者经验不多，${his}的智慧仍使${him}成为一名优秀的指挥官，提高了你部队的效率。`);
				} else if (CareerGivesBonus && TotalIntelligence > 15) {
					r.push(`得益于 ${his} 的经验，${he} 是位不错的指挥官，能称职地指挥你的部队作战。`);
				} else if (TotalIntelligence > 15) {
					r.push(`由于缺乏经验，${his}作为指挥官的表现相当平庸。`);
				} else if (CareerGivesBonus && TotalIntelligence < -50) {
					r.push(`尽管${he}在${his}过去的职业生涯中积累了经验，但${his}极低的智力对你的部队来说是一个巨大的劣势。`);
				} else if (TotalIntelligence < -50) {
					r.push(`由于缺乏经验且智力低下，${he}作为指挥官表现极差，严重影响你的部队。`);
				} else if (CareerGivesBonus && TotalIntelligence < -15) {
					r.push(`尽管${he}在${his}过去的职业生涯中积累了经验，${he}却缺乏将其快速有效应用起来的智力，导致在实战中表现相当差。`);
				} else if (TotalIntelligence < -15) {
					r.push(`${He} 缺乏成为有效指挥官的经验和智慧，你的部队表现因 ${his} 糟糕的领导而受损。`);
				}
				if (V.SecExp.war.gainedCombat) {
					r.push(`在战斗中，${he}不得不为${his}的生命而战，这给了${him}现代战斗经验。${He}现在精通现代枪械和徒手格斗。`);
				}
				if (V.SecExp.war.leaderWounded) {
					r.push(`不幸的是，<span class="red">${he}受了重伤。</span>`);
					const woundType = App.Mods.SecExp.inflictBattleWound(slave);
					if (woundType === "voice") {
						r.push(`一颗流弹击中了${his}的脖子。虽然${he}幸运地避免了致命的出血，但${his}的声带受到了不可修复的损伤。`);
					} else if (woundType === "eyes") {
						r.push(`一些弹片以${his}的眼睛为最终目标，使${him}永久失明。`);
					} else if (woundType === "legs") {
						r.push(`一枚手榴弹落在 ${him} 附近，${his} 严重伤残的双腿不得不截肢。`);
					} else if (woundType === "arm") {
						r.push(`一次弹片爆炸重创了${his}的一条手臂，只得截肢。`);
					} else if (woundType === "flesh") {
						r.push(`尽管伤势严重，但只要有足够时间，${he}似乎能够完全康复。`);
					}
					r.push(`你的部队因失去领袖而受到很大影响。`);
				}
				if (V.SecExp.war.result === 3 && V.SecExp.settings.battle.allowSlavePrestige === 1) {
					let found;
					for (const victory of V.SecExp.battles.slaveVictories) {
						if (victory.ID === (isBodyguard ? V.BodyguardID : V.HeadGirlID)) {
							victory.victories++;
							found = 1;
							if (victory.victories >= 10) {
								if (slave.prestige < 3) {
									slave.prestige++;
									if (slave.prestige === 1) {
										slave.prestigeDesc = "$He以杰出的指挥官身份而闻名。";
									} else if (slave.prestige === 2) {
										slave.prestigeDesc = "$He以是一位出色的指挥官而闻名。";
									} else if (slave.prestige === 3) {
										slave.prestigeDesc = "$He 作为传奇指挥官闻名于世。";
									}
									victory.victories = 0;
									r.push(`${He}率领你的军队多次取胜，以至于${his} <span class="green">威望提升了。</span>`);
								}
							}
							break;
						}
					}
					if (!found) {
						const newSlave = {ID: (isBodyguard ? V.BodyguardID : V.HeadGirlID), victories: 0};
						V.SecExp.battles.slaveVictories.push(newSlave);
					}
				}
			}
			break;
		case "citizen":
			if (inHandler) {
				if (!FutureSocieties.isActive('FSDegradationist') && !FutureSocieties.isActive('FSPaternalist')) {
					militiaMod += 0.15;
					slaveMod -= 0.15;
				} else if (FutureSocieties.isActive('FSPaternalist')) {
					militiaMod += 0.15;
					slaveMod += 0.10;
				} else if (FutureSocieties.isActive('FSDegradationist')) {
					militiaMod += 0.15;
					slaveMod -= 0.35;
				}
				if (FutureSocieties.isActive('FSRomanRevivalist') || FutureSocieties.isActive('FSNeoImperialist')) {
					mercMod += 0.10;
					SFMod += 0.10;
				} else if (FutureSocieties.isActive('FSAntebellumRevivalist')) {
					militiaMod += 0.15;
				} else {
					mercMod -= 0.10;
					SFMod -= 0.10;
				}
				atkMod += either(-1, 1) * random(10) * 0.1;
				defMod += either(-1, 1) * random(10) * 0.1;
				tacChance += either(-1, 1) * random(20) * 0.1;
			} else {
				r.push(`你的一名志愿者是指挥官。`);

				if (FutureSocieties.policyActive('FSAntebellumRevivalist', 'Law2')) {
					if (App.Mods.SecExp.battle.deployedUnits('militia') >= 1) {
						r.push(`你的公民民兵部队极其自豪，因为他们中的一员正在领导城市的防御部队。`);
					}
					if (App.Mods.SecExp.battle.deployedUnits('slaves') >= 1) {
						if (FutureSocieties.isActive('FSDegradationist')) {
							r.push(`由于你的堕落主义社会，`);
							if (App.Mods.SecExp.battle.deployedUnits('militia') >= 1) {
								r.push(`however,`);
							}
							r.push(`你的奴隶士兵们对新领袖极不信任。`);
						} else if (FutureSocieties.isActive('FSPaternalist')) {
							r.push(`得益于你的家长制社会，你的奴隶士兵相信你选定的公民会把他们当作不仅仅是炮灰。`);
						}
					}
				} else if (FutureSocieties.isActive('FSDegradationist') && FutureSocieties.isActive('FSPaternalist')) {
					if (App.Mods.SecExp.battle.deployedUnits('militia') >= 1) {
						r.push(`你的志愿者们很荣幸也很高兴他们中的一员正在领导城市的防御部队。`);
					}
					if (App.Mods.SecExp.battle.deployedUnits('slaves') >= 1) {
						r.push(`你的奴隶${(App.Mods.SecExp.battle.deployedUnits('militia') >= 1) ? `, however,` : ``}对这一消息并不感到兴奋。`);
					}
				} else if (FutureSocieties.isActive('FSPaternalist')) {
					if (App.Mods.SecExp.battle.deployedUnits('militia') >= 1) {
						r.push(`你的志愿者们很荣幸也很高兴他们中的一员正在领导城市的防御部队。`);
					}
					if (App.Mods.SecExp.battle.deployedUnits('slaves') >= 1) {
						r.push(`得益于你的家长制社会，你的奴隶士兵相信你选定的公民会把他们当作不仅仅是炮灰。`);
					}
				} else if (FutureSocieties.isActive('FSDegradationist')) {
					if (App.Mods.SecExp.battle.deployedUnits('militia') >= 1) {
						r.push(`你的志愿者们很荣幸也很高兴他们中的一员正在领导城市的防御部队。`);
					}
					if (App.Mods.SecExp.battle.deployedUnits('slaves') >= 1) {
						r.push(`由于你的堕落主义社会，`);
						if (App.Mods.SecExp.battle.deployedUnits('militia') >= 1) {
							r.push(`however,`);
						}
						r.push(`你的奴隶士兵们对新领袖极不信任。`);
					}
				}
				if (FutureSocieties.isActive('FSRomanRevivalist') && App.Mods.SecExp.battle.deployedUnits('mercs') >= 1) {
					r.push(`自从你决定复兴古罗马以来，你的许多公民主动自学军事事务，因此你的雇佣兵在你的志愿者手下感到足够安全。`);
				} else if (FutureSocieties.isActive('FSNeoImperialist') && App.Mods.SecExp.battle.deployedUnits('mercs') >= 1) {
					r.push(`自从建立帝国社会以来，你的市民已精通现代战争，你那些久经沙场的雇佣兵对于由你的一位帝国骑士指挥感到自在得多。`);
				} else if (FutureSocieties.policyActive('FSAntebellumRevivalist', 'Law2') && App.Mods.SecExp.battle.deployedUnits('mercs') >= 1) {
					r.push(`由于你复兴了战前南方并合法批准了公民民兵，你久经沙场的雇佣兵在你的一名经验丰富的志愿者手中感到足够安全。`);
				} else if (App.Mods.SecExp.battle.deployedUnits('mercs') >= 1) {
					r.push(`你的雇佣兵并不乐意被一个没有受过正规军事训练或教育的平民领导。`);
				}
				if (FutureSocieties.isActive('FSRomanRevivalist') && V.SF.Toggle && V.SF.Active >= 1 && V.SecExp.war.deploySF) {
					r.push(`自从你决定复兴古罗马以来，你的许多公民主动自学军事事务，因此你的士兵在你的志愿者手下感到足够安全。`);
				} else if (FutureSocieties.isActive('FSNeoImperialist') && App.Mods.SecExp.battle.deployedUnits('mercs') >= 1) {
					r.push(`自从建立帝国社会以来，你的市民已精通现代战争，一线士兵也更乐意由你的一位帝国骑士来指挥。`);
				} else if (FutureSocieties.policyActive('FSAntebellumRevivalist', 'Law2') && V.SF.Toggle && V.SF.Active >= 1 && V.SecExp.war.deploySF) {
					r.push(`由于你复兴了战前南方并合法批准了公民民兵，你的职业士兵在你的一名经验丰富的志愿者手中感到足够安全。`);
				} else if (V.SF.Toggle && V.SF.Active >= 1 && V.SecExp.war.deploySF) {
					r.push(`你的士兵们并不乐意被一个没有受过任何正式军事训练或教育的平民领导。`);
				}
			}
			break;
		case "mercenary":
			if (inHandler) {
				mercMod += 0.10;
				SFMod += 0.10;
				if (FutureSocieties.isActive('FSRomanRevivalist') || FutureSocieties.isActive('FSNeoImperialist')) {
					militiaMod += 0.10;
				} else {
					militiaMod -= 0.10;
				}
				if (FutureSocieties.isActive('FSDegradationist')) {
					slaveMod -= 0.35;
				}
				atkMod += random(15) * 0.1;
				defMod += random(15) * 0.1;
				tacChance += random(30) * 0.1;
			} else {
				r.push(`你的一名雇佣兵军官接管了指挥。`);
				if (App.Mods.SecExp.battle.deployedUnits('mercs') >= 1) {
					r.push(`你的雇佣兵当然赞同你的决定。`);
				}
				if (V.SF.Toggle && V.SF.Active >= 1 && V.SecExp.war.deploySF) {
					r.push(`有经验丰富的指挥官带领，你的士兵上战场时更有信心。`);
				}
				if (FutureSocieties.isActive('FSRomanRevivalist') && App.Mods.SecExp.battle.deployedUnits('militia') >= 1) {
					r.push(`自从你决定复兴古罗马以来，你的志愿者更愿意信任你的一名雇佣兵作为他们的领袖。`);
				} else if (App.Mods.SecExp.battle.deployedUnits('militia') >= 1) {
					r.push(`你的志愿者们对受雇枪手发号施令的前景并不热情。`);
				}
				if (FutureSocieties.isActive('FSDegradationist') && App.Mods.SecExp.battle.deployedUnits('slaves') >= 1) {
					r.push(`由于你堕落主义的社会，你的奴隶士兵们非常不信任你强迫他们接受的雇佣兵作为领袖。`);
				}
			}
			break;
		case "colonel":
			if (inHandler) {
				mercMod += 0.10;
				SFMod += 0.15;
				if (FutureSocieties.isActive('FSRomanRevivalist') || FutureSocieties.isActive('FSNeoImperialist')) {
					militiaMod += 0.10;
				} else {
					militiaMod -= 0.10;
				}
				if (FutureSocieties.isActive('FSDegradationist')) {
					slaveMod -= 0.35;
				}
				atkMod += random(30) * 0.1;
				defMod += random(30) * 0.1;
				tacChance += random(40) * 0.1;
			} else {
				r.push(`上校曾是这里的指挥官。`);
				if (App.Mods.SecExp.battle.deployedUnits('mercs') >= 1) {
					r.push(`你的雇佣兵赞同这样的决定，因为拥有一位优秀而有经验的指挥官让他们更有信心。`);
				}
				if (V.SF.Toggle && V.SF.Active >= 1 && V.SecExp.war.deploySF) {
					r.push(`${V.SF.Lower}的士兵显然赞同你的决定。`);
				}
				if (FutureSocieties.isActive('FSRomanRevivalist') && App.Mods.SecExp.battle.deployedUnits('militia') >= 1) {
					r.push(`自从你决定复兴古罗马以来，你的志愿者更愿意信任你的一名士兵作为他们的领袖。`);
				} else if (FutureSocieties.isActive('FSNeoImperialist') && App.Mods.SecExp.battle.deployedUnits('militia') >= 1) {
					r.push(`在你帝国社会的严格等级制度下，民兵更愿意服从上校的命令。`);
				} else if (FutureSocieties.policyActive('FSAntebellumRevivalist', 'Law2') && App.Mods.SecExp.battle.deployedUnits('militia') >= 1) {
					r.push(`你的市民民兵不太愿意听从上校的命令，但还是勉强接受了。`);
				} else if (App.Mods.SecExp.battle.deployedUnits('militia') >= 1) {
					r.push(`你的志愿者对于被一位老派军官指挥的前景并不热衷。`);
				}
				if (FutureSocieties.isActive('FSDegradationist') && App.Mods.SecExp.battle.deployedUnits('slaves') >= 1) {
					r.push(`由于你的堕落主义社会，你的奴隶士兵对你强迫他们接受为领袖的那名士兵极为不信任。`);
				}
			}
	}

	if (!inHandler && ["citizen", "mercenary", "colonel"].includes(commander) && V.SecExp.war.leaderWounded) {
		r.push(`战斗中，一颗流弹击中了他们。你的部队因这次损失受到了严重影响。`);
	}

	if (inHandler) {
		return {
			slaveMod,
			militiaMod,
			mercMod,
			SFMod,
			enemyMod,
			atkMod,
			defMod,
			tacChance,
		};
	} else {
		return r;
	}
};

App.Mods.SecExp.upkeep = (function() {
	return {
		cost,
		edictsAuth
	};

	function cost() {
		let secExpCost = 0;
		if (V.secExpEnabled > 0) {
			const soldierMod = 1 + V.SecExp.edicts.defense.soldierWages * 0.5; // 1.0, 1.5, 2.0
			secExpCost += edictsCash();
			secExpCost += SF();
			secExpCost += buildings();
			for (const [unit, info] of Array.from(App.Mods.SecExp.unit.list()).slice(1)) {
				secExpCost += V.SecExp.units[unit].squads.reduce((acc, s) => acc + s.troops * 10 * info.costMod * soldierMod, 0);
			}
		}
		return secExpCost;
		/** Upkeep cost of edicts, in cash
		 * @returns {number}
		 */
		function edictsCash() {
			let value = 0;
			if (V.SecExp.edicts.slaveWatch) { value++; }
			if (V.SecExp.edicts.subsidyChurch) { value++; }
			if (V.SecExp.edicts.tradeLegalAid) { value++; }
			if (V.SecExp.edicts.propCampaignBoost) { value++; }

			if (V.SecExp.edicts.defense.martialSchool) { value++; }

			if (V.SecExp.edicts.defense.legionTradition) { value++; }
			if (V.SecExp.edicts.defense.pharaonTradition) { value++; }
			if (V.SecExp.edicts.defense.eagleWarriors) { value++; }
			if (V.SecExp.edicts.defense.ronin) { value++; }
			if (V.SecExp.edicts.defense.mamluks) { value++; }
			if (V.SecExp.edicts.defense.sunTzu) { value++; }
			if (V.SecExp.edicts.defense.southronTradition) { value++; }

			return value * 1000;
		}
		/** Upkeep cost of Special Forces support edicts. They allow the two mods an additional layer of in-universe interaction.
		 * @returns {number}
		 */
		function SF() {
			let value = 0;
			if (V.SecExp.edicts.SFSupportLevel >= 1) {
				value += 1000;
			}
			if (V.SecExp.edicts.SFSupportLevel >= 2) {
				value += 2000;
			}
			if (V.SecExp.edicts.SFSupportLevel >= 3) {
				value += 3000;
			}
			if (V.SecExp.edicts.SFSupportLevel >= 4) {
				value += 3000;
			}
			if (V.SecExp.edicts.SFSupportLevel >= 5) {
				value += 4000;
			}
			return value;
		}
		/** Upkeep cost of buildings (in cash)
		 * @returns {number}
		 */
		function buildings() {
			let value = 0;
			const base = V.facilityCost * 5; const upgrade = 50;
			if (V.SecExp.buildings.propHub) {
				value += base + upgrade * Object.values(V.SecExp.buildings.propHub.upgrades).reduce((a, b) => a + b);
			}
			if (V.SecExp.buildings.secHub) {
				value += base + 20 * V.SecExp.buildings.secHub.menials;
				value += upgrade * Object.values(V.SecExp.buildings.secHub.upgrades.security).reduce((a, b) => a + b);
				value += upgrade * Object.values(V.SecExp.buildings.secHub.upgrades.crime).reduce((a, b) => a + b);
				value += upgrade * Object.values(V.SecExp.buildings.secHub.upgrades.readiness).reduce((a, b) => a + b);
				value += upgrade * Object.values(V.SecExp.buildings.secHub.upgrades.intel).reduce((a, b) => a + b);
				value += V.SecExp.edicts.SFSupportLevel >= 5 ? 1000 : 0;
			}
			if (V.SecExp.buildings.barracks) {
				value += base + upgrade * Object.values(V.SecExp.buildings.barracks).reduce((a, b) => a + b);
			}
			if (V.SecExp.buildings.riotCenter) {
				value += base + upgrade * Object.values(V.SecExp.buildings.riotCenter.upgrades).reduce((a, b) => a + b);
				if (V.SecExp.buildings.riotCenter.brainImplant < 106 && V.SecExp.buildings.riotCenter.brainImplantProject > 0) {
					value += 5000 * V.SecExp.buildings.riotCenter.brainImplantProject;
				}
				if (V.SF.Toggle && V.SF.Active >= 1 && V.SecExp.rebellions.sfArmor) {
					value += 15000;
				}
			}
			return value;
		}
	}
	/** Upkeep cost of edicts, in authority
	 * @returns {number}
	 */
	function edictsAuth() {
		let value = 0;
		if (V.SecExp.edicts.enslavementRights > 0) {
			value += 10;
		}
		if (V.SecExp.edicts.sellData === 1) {
			value += 10;
		}
		if (V.SecExp.edicts.defense.privilege.slaveSoldier === 1) {
			value += 10;
		}
		if (V.SecExp.edicts.weaponsLaw === 0) {
			value += 30;
		} else if (V.SecExp.edicts.weaponsLaw === 1) {
			value += 20;
		} else if (V.SecExp.edicts.weaponsLaw === 2) {
			value += 10;
		}
		if (V.SecExp.edicts.defense.slavesOfficers === 1) {
			value += 10;
		}
		return value;
	}
})();

/** Reports changes to the supplied unit's loyalty.
 * @param {FC.SecExp.PlayerHumanUnitData} input the unit type to be checked.
 * @returns {HTMLDivElement}
 */
App.Mods.SecExp.humanLoyaltyChanges = function(input) {
	let loyaltyChange = 0;
	let el = document.createElement("div");
	const type = App.Mods.SecExp.unit.checkID(input.ID);

	el.append(`${input.platoonName}: `);
	if (V.SecExp.buildings.barracks && V.SecExp.buildings.barracks.loyaltyMod >= 1) {
		el.append("会定期被送往兵营的思想教化设施接受思想矫正治疗。 ");
		loyaltyChange += 2 * V.SecExp.buildings.barracks.loyaltyMod;
	}
	if (input.commissars >= 1) {
		el.append("配属该单位的政委密切关注军官和士兵是否有不服从的迹象。 ");
		loyaltyChange += 2 * input.commissars;
	}
	if (V.SecExp.edicts.defense.soldierWages === 2) {
		if (type === 'slaves') {
			el.append("The slaves greatly appreciate the generous wage given to them for their service as soldiers. Occasions to earn money for a slave are scarce after all. ");
		} else if (type === 'militia') {
			el.append("The soldiers greatly appreciate the generous wage given to them for their service. They are proud to defend their homes while making a small fortune out of it. ");
		} else if (type === 'mercs') {
			el.append("The mercenaries greatly appreciate the generous wage given to them for their service. After all coin is the fastest way to reach their hearts. ");
		}
		loyaltyChange += random(5, 10);
	} else if (V.SecExp.edicts.defense.soldierWages === 1) {
		if (type === 'slaves') {
			el.append("The slaves appreciate the wage given to them for their service as soldiers, despite it being just adequate. Occasions to earn money for a slave are scarce after all. ");
		} else if (type === 'militia') {
			el.append("The soldiers appreciate the wage given to them for their service, despite it being just adequate. They are proud to defend their homes, though at the cost of possible financial gains. ");
		} else if (type === 'mercs') {
			el.append("The mercenaries do not appreciate the barely adequate wage given to them for their service. Still their professionalism keeps them determined to finish their contract. ");
		}
		loyaltyChange += random(-5, 5);
	} else {
		if (type === 'slaves') {
			el.append("奴隶们对作为士兵服役所获得的低薪并不满意，但奴隶赚钱的机会本就稀少，所以他们对此并不太在意。 ");
		} else if (type === 'militia') {
			el.append("The soldiers do not appreciate the low wage given to them for their service. Their sense of duty keeps them proud of their role as defenders of the arcology, but many do feel its financial weight. ");
		} else if (type === 'mercs') {
			el.append("The mercenaries do not appreciate the low wage given to them for their service. Their skill would be better served by a better contract and this world does not lack demand for guns for hire. ");
		}
		loyaltyChange -= random(5, 10);
	}
	if (type === 'slaves' && V.SecExp.edicts.defense.privilege.slaveSoldier) {
		el.append("允许他们持有物质财产会赢得他们的奉献与忠诚。 ");
		loyaltyChange += random(1, 2);
	}
	if (type === 'militia' && V.SecExp.edicts.defense.privilege.militiaSoldier) {
		el.append("允许他们以服兵役来免除租金，为你赢得了他们的幸福感和忠诚。 ");
		loyaltyChange += random(1, 2);
	}
	if (type === 'mercs' && V.SecExp.edicts.defense.privilege.mercSoldier) {
		el.append("允许他们保留从敌人那里获得的部分战利品，为你赢得了他们的信任和忠诚。 ");
		loyaltyChange += random(1, 2);
	}

	el.append("本周，该部队的忠诚度 ");
	if (loyaltyChange > 0) {
		App.UI.DOM.appendNewElement("span", el, "increased.", "green");
	} else if (loyaltyChange === 0) {
		App.UI.DOM.appendNewElement("span", el, "did not change.", "yellow");
	} else {
		App.UI.DOM.appendNewElement("span", el, "decreased.", "red");
	}
	input.loyalty = Math.clamp(input.loyalty + loyaltyChange, 0, 100);
	if (input.training < 100 && V.SecExp.buildings && V.SecExp.buildings.barracks.training >= 1) {
		App.UI.DOM.appendNewElement("div", el, "该部队能够利用训练设施更好地训练士兵，从而缓慢提升他们的经验等级。 ");
		input.training += random(2, 4) * 1.5 * V.SecExp.buildings.barracks.training;
	}

	return el;
};
