// This file calls functions from /src/endWeek/healthFunctions.js
App.EndWeek.Player.health = function(PC = V.PC) {
	const r = [];
	const PCH = PC.health;

	PC.chem = Math.clamp(PC.chem - 0.01, 0, 1000);

	if (PC.diet !== PCDiet.MEDICINAL) {
		healthBlips();
	}
	illness();
	addiction();
	endWeekHealthDamage(PC);
	health();

	return r.join(" ");

	function healthBlips() {
		if (PC.chem > 5) {
			if (random(1, 220) < (PC.chem * 2) + PC.physicalAge - PC.health.condition) {
				healthDamage(PC, 5);
				switch (random(1, 10)) {
					case 1:
						r.push(`当你的伴侣在你的 ${PC.boobs >= 300 ? "breast" : "chest"} 中发现一个小肿块时，前戏被打断了。你的医生很容易地将其移除，<span class="cash"> 收取了一小笔费用，</span> 经过检测发现是良性的。`);
						cashX(forceNeg(500), "PCmedical");
						break;
					case 2:
						r.push(`一阵剧烈的眩晕让你困在床上不愿动弹。最终这种感觉自行消退，就像它来临时一样突然。`);
						break;
					case 3:
						r.push(`你整个上午都笼罩在一种挥之不去的恐惧感中。最终这种感觉自行消散，来得突然，去得也突然。`);
						break;
					case 4:
						r.push(`你饱受一系列严重头痛的困扰，不过每次服用一剂阿司匹林就能轻易缓解。`);
						break;
					case 5:
						r.push(`这周你每天早晨都反复感到恶心。`);
						if (PC.preg.isBetween(0, 4)) {
							if (PC.pregKnown === 0) {
								r.push(`原来<span class="pregnant">你怀孕了，</span>但这感觉仍然不像${PC.counter.birthsTotal > 0 ? "your morning sickness did last pregnancy" : "morning sickness to you"}。`);
								discoverPregnancy(PC, true);
							} else {
								r.push(`你已经在经历晨吐了，这对此事毫无帮助。`);
							}
						} else {
							r.push(`一点药物让你的胃舒服了些，但还是很难受。`);
						}
						break;
					case 6:
						r.push(`连续几个晚上，你睡前不吃点什么就难以入睡。`);
						break;
					case 7:
						r.push(`一场激烈的云雨之后，你发现自己的心率降不下来。少量药物解决了问题，但这仍然令人警觉。`);
						break;
					case 8:
						r.push(`令你非常沮丧的是，你发现自己的血液不能正常凝固。最后伤口自行停止了流血，但要是你遇到更糟的情况，这可不是好兆头。`);
						break;
					case 9:
						r.push(`你长出了几个难看的小${PC.skin}皮赘。自动手术具备轻松去除它们所需的一切，但它们仍然很烦人。`);
						break;
					default:
						r.push(`通常你只会短暂地感到不适，随后便会恢复。`);
				}
				r.push(`这很可能是你接受过的某些治疗所产生的<span class="health dec">副作用</span>。`);
			}
		}

		if (PC.weight > 190) {
			r.push(`你的极度肥胖<span class="health dec">直接影响</span>你的健康，但既然你让自己长到了这么大，其实也没那么烦人。`);
			healthDamage(PC, 2);
			if (random(1, 100 + PC.health.condition) < 5) {
				r.push(`不幸的是，本周出现了与此相关的<span class="health dec">严重健康并发症</span>。经过一场大范围、<span class="cash">且极其昂贵</span>的心脏手术，你的命保住了，不过你最好预留一些 ¤，以防再次发生。`);
				cashX(forceNeg(15000), "PCmedical");
				healthDamage(PC, 80);
			}
		} else if (PC.weight > 160) {
			if (random(1, 150 + PC.health.condition) < 5) {
				r.push(`你的肥胖本周给你带来了 <span class="health dec">严重的健康并发症</span>。这些并发症需要大范围、<span class="cash">且费用高昂</span> 的手术来矫正，所以也许是时候多关注一下自己的健康了。`);
				cashX(forceNeg(5000), "PCmedical");
				healthDamage(PC, 40);
			}
		} else if (PC.weight > 130) {
			if (random(1, 175 + PC.health.condition) < 5) {
				r.push(`本周，你的体重给你带来了一些<span class="health dec">严重的健康并发症</span>。过了一段时间后它们消退了，但相当令人担忧。`);
				healthDamage(PC, 20);
			}
		} else if (PC.weight > 95) {
			if (random(1, 200 + PC.health.condition) < 5) {
				r.push(`你的体重在本周给你带来了一些<span class="health dec">轻微的健康并发症</span>。它很快就过去了，应该不是什么大问题。`);
				healthDamage(PC, 5);
			}
		}
	}

	function illness() {
		const sicknessDegree = ["fine", "minor illness", "illness", "bad illness", "severe illness", "life-threatening illness"];

		if (PCH.illness > 0) {
			r.push(`You are`);
			if (PCH.illness > 4) {
				r.push(`deathly`);
			} else if (PCH.illness > 3) {
				r.push(`seriously`);
			} else if (PCH.illness < 2) {
				r.push(`slightly`);
			} else {
				r.push(`visibly`);
			}
			r.push(`ill,`);
			if (PCH.illness > 1) {
				r.push(`限制你的社交互动。`);
			} else {
				r.push(`但还没严重到妨碍你的社交。`);
			}
		}

		const roll = random(1, 100); // high rolls are good
		let bonuses = 20; // bonus for living conditions and skills
		if (PC.skill.medicine >= 40) {
			bonuses += 10;
		}
		if (PC.diet === PCDiet.MEDICINAL) {
			bonuses += 10;
		}
		if (V.personalAttention.task === PersonalAttention.RELAX) {
			bonuses += 10;
		}

		if (roll < 2 && canCatchIllness(PC)) { // Always a 2% per week base chance of you, even in otherwise-safe conditions, spontaneously catching an illness
			getIll(PC);
			r.push(`你醒来时喉咙痛、流鼻涕；<span class="health dec">你生病了。</span>`);
			if (PCH.illness > 4) {
				r.push(`你几乎动弹不得，感觉到呕吐物涌上来时，你完全无力阻止。当你恢复意识时，你惊恐地发现自己浑身沾满了自己呕出的血。`);
			} else if (PCH.illness > 3) {
				r.push(`你只能滚到床边，吐得满地都是，然后不得不停下来恢复些力气。起身清理自己痛苦不堪，你只想回到床上。`);
			} else if (PCH.illness > 2) {
				r.push(`下床成了一场挣扎，你勉强赶到浴室，呕吐物就涌了出来。`);
			} else if (PCH.illness > 1) {
				r.push(`起床很费劲，但你还是做到了。`);
			} else {
				r.push(`不过感觉并没有那么糟。`);
			}
		} else if (roll < 6 && PCH.illness > 0) { // Always a 5% chance of feeling worse
			PCH.illness += 1 + Math.trunc((PC.chem / 10 + random(1, 50) + 15) / 100); // Illness progresses with 1, unless chem > 350, then there's a chance for 2
			r.push(`You feel worse by week's end <span class="health dec">as your illness progresses.</span>`);
			if (PCH.illness > 5) {
				healthDamage(PC, 20 * (PCH.illness - 5)); // Condition penalty for going over maximum illness, very dangerous
				PCH.illness = 5;
				r.push(`You feel your consciousness start to fade, and the last thing you remember is projectile vomiting a large amount of blood across the room. You awake surrounded by terrified slaves, <span class="health dec">不确定你究竟是死是活，也不愿靠近你来确认,</span> 生怕自己也会染上把你害成这样的东西。`);
			}
		} else if (roll > 95 && PCH.illness > 0) { // Always a 5% chance of getting better
			PCH.illness -= 1;
			if (PCH.illness === 0) {
				improveCondition(PC, 5);
				r.push(`You feel better; <span class="health inc">看来你已经从病痛中恢复过来了。</span>`);
			} else {
				r.push(`You're not feeling yourself yet, but <span class="health inc">your illness has waned</span> slightly.`);
			}
		} else {
			const ageModifier = Math.min(PC.physicalAge - 15, 0); // always negative (-15 to 0); younger kids are slightly more likely to get sick
			const healthAdjusted = PCH.condition - (PCH.longDamage * 0.5) - (PCH.shortDamage * 1.5) * 1.25 + ageModifier; // -125~ to +125~, before weakness kicks in
			const healthFactor = Math.clamp(1 + bonuses / healthAdjusted, 0.5, 1.5); // 0.5 to 1.5

			if (V.debugMode) {
				r.push(`(Illness factors: health ${healthFactor}${PCH.illness > 0 ? `; cure roll ${roll}` : ``})`);
			}

			// When ill, being in average health with a level 1 illness has a 60% chance of getting better the next week at complete default
			if (PCH.illness > 0 && roll > (30 + (PCH.illness * 10)) / (healthFactor)) {
				PCH.illness -= 1;
				r.push(`Your immune system <span class="health inc">pushes back</span> against your illness.`);
				if (PCH.illness === 0) {
					r.push(`It seems to have <span class="health inc">thoroughly beaten</span> whatever was ailing you.`);
				}
			} else if (canCatchIllness(PC)) {
				/** an adult in average condition in an otherwise unprotected environment (no drugs or modifiers) will have `baseChance` chance of catching an illness when exposed
				 * note the independent roll for each exposure; we're ignoring the original random roll here
				 * @param {number} baseChance
				 * @returns {boolean}
				 */
				const catchesIllness = (baseChance) => {
					const catchIll = random(1, 100);
					if (V.debugMode) {
						r.push(`(Transmission roll: ${catchIll} vs ${baseChance}*mods)`);
					}
					return catchIll < baseChance / (bonuses * healthFactor);
				};

				// PC is always in and out of the penthouse
				if (isMovable(PC)) {
					if (catchesIllness(5)) {
						getIll(PC);
						r.push(`You have picked up <span class="health dec">${addA(sicknessDegree[PCH.illness])}</span> while touring ${V.arcologies[0].name}; 人来人往，某种容易传播的东西能站稳脚跟也就不足为奇了。`);
						if (PCH.illness > 2) {
							r.push(`不过，在病得这么重的时候四处走动，考虑到这里的人口密度，会构成严重的公共卫生风险，而且也很失礼。`);
						}
					}
				}

				/* if you didn't/couldn't catch an illness outside, maybe you'll get one from your slaves
				 * You're most likely to catch something from your lover,
				 * followed by consorts,
				 * then personal attention targets,
				 * and lastly, anything in the penthouse.
				*/
				const sexPartners = getSlaves().filter(s => App.Utils.sexAllowed(PC, s) && isSlaveAvailable(s)).asArray();
				const fucktoys = getSlaves().filter(s => [Job.FUCKTOY, Job.MASTERSUITE, Job.CONCUBINE].includes(s.assignment)).asArray();
				const wives = getSlaves().filter(s => s.relationship === -3).asArray();
				if (PCH.illness === 0 && wives.length > 0) {
					for (const other of wives.filter(s => s.health.illness > 1)) {
						if (catchesIllness(20)) {
							PCH.illness = other.health.illness - 1; // reduced severity
							r.push(`${other.slaveName} is sick, and has <span class="health dec">passed ${addA(sicknessDegree[PCH.illness])} on</span> 对你。`);
							break;
						}
					}
				}
				if (PCH.illness === 0 && fucktoys.length > 0) {
					for (const other of fucktoys.filter(s => s.health.illness > 1)) {
						if (catchesIllness(15)) {
							PCH.illness = other.health.illness - 1; // reduced severity
							r.push(`你有 <span class="health dec">caught ${addA(sicknessDegree[PCH.illness])}</span> from your bedslave, ${other.slaveName}.`);
							break;
						}
					}
				}
				if (PCH.illness === 0 && V.personalAttention.task === PersonalAttention.TRAINING && V.personalAttention.slaves.length > 0 && !onBedRest(V.PC, true)) {
					for (const other of V.personalAttention.slaves.map(s => getSlave(s.ID)).filter(s => !!s && s.health.illness > 1)) {
						if (catchesIllness(20)) {
							PCH.illness = other.health.illness - 1; // reduced severity
							r.push(`你已经尽力了，但最终你还是 <span class="health dec">catching ${addA(sicknessDegree[PCH.illness])}</span> while training ${other.slaveName}.`);
							break;
						}
					}
				}
				if (PCH.illness === 0 && sexPartners.length > 0) {
					const contacts = 30; // limits max spread rate in large populations - you do try to avoid catching ill, after all
					for (const other of sexPartners.randomMany(contacts).filter(s => s.health.illness > 1)) {
						if (catchesIllness(5)) {
							PCH.illness = other.health.illness - 1; // reduced severity
							r.push(`你试图避免染上任何疾病 ${other.slaveName}, but you still ended up <span class="health dec">with ${addA(sicknessDegree[PCH.illness])}.</span>`);
							break;
						}
					}
				}
			} else if (PCH.illness > 0) {
				if (random(1, 100) > 75 && PCH.illness === 1 && V.personalAttention.task !== PersonalAttention.RELAX && V.week > 8) {
					// independent 25% chance of getting worse if you have a level 1 illness, aren't treating it, AND already failed your recovery roll (i.e. you've spent more than one week sick)
					r.push(`你忽视了自己的小病，任其有时间 <span class="health dec">发展成更具威胁的疾病。</span>`);
					PCH.illness += 1;
				} else {
					r.push(`你的 <span class="health dec">${sicknessDegree[PCH.illness]} 对你的健康造成了损害。</span>`);
				}
				// note: health damage from continuing illness is deducted in endWeekHealthDamage
			}
		}
	}

	function health() {
		r.push(`过着如此奢华的生活会带来 <span class="health inc">positive effect on one's well-being${V.personalAttention.task === PersonalAttention.RELAX ? "，尤其是在专注于休息和放松时" : ""}.</span> Overall,`);
		if (PCH.condition < -90) {
			r.push(`<span class="red">你已濒临死亡`);
		} else if (PCH.condition < -50) {
			r.push(`you are in <span class="red">bad health`);
		} else if (PCH.condition < -20) {
			r.push(`you are in <span class="red">poor health`);
		} else if (PCH.condition <= 20) {
			r.push(`you are in <span class="yellow">average health`);
		} else if (PCH.condition <= 50) {
			r.push(`you are in <span class="green">good health`);
		} else if (PCH.condition <= 90) {
			r.push(`you are in <span class="green">great health`);
		} else {
			r.push(`you are the definition of <span class="green">perfect health`);
		}
		if (PCH.shortDamage >= 20) {
			r.push(r.pop() + `,</span>`);
			if (PCH.condition < -20) {
				r.push(`and`);
				if (PCH.shortDamage >= 50) {
					r.push(`have been <span class="red">因你的状况恶化而丧失行动能力。</span>`);
				} else if (PCH.shortDamage >= 20) {
					r.push(`are tormented by a <span class="red">general sense of malaise.</span>`); // tormented by malaise? General sense may be redundant here.
				}
			} else {
				r.push(`but`);
				if (PCH.shortDamage >= 50) {
					r.push(`your <span class="red">worsening condition</span> has caught up with you.`);
				} else if (PCH.shortDamage >= 20) {
					r.push(`a <span class="red">general sense of malaise</span> lingers over you.`); // a malaise? General sense may be redundant here.
				}
			}
		} else {
			r.push(r.pop() + `.</span>`);
		}
		if (V.debugMode) {
			r.push(`你当前的健康值为 ${PCH.condition}，其中短期损伤为 ${PCH.shortDamage}，长期损伤为 ${PCH.longDamage}。`);
		}
	}

	function addiction() {
		if (PC.addict > 0) {
			if (PC.aphrodisiacs > 0) {
				PC.addict++;
			} else if (PC.inflationType === InflationLiquid.APHRO) {
				r.push(`当你的肠道里塞满这种东西时，你并不介意减少催情药的服用。`);
			} else if (PC.addict < 2) {
				r.push(`You've finally <span class="cyan">kicked your aphrodisiac addiction.</span>`);
				PC.addict = 0;
			} else if (PC.drugs === ConsumerDrug.DETOX) {
				r.push(`催情药替代品有助于控制药瘾，同时让你慢慢戒掉真正的药物。`);
				PC.addict -= 1;
			} else if (V.aphrodisiacUpgrade === 1 && !canEatFood(PC)) {
				r.push(`你先进的制药机生产的替代品能让你免除催情药戒断的负面影响，同时高效地将药物排出体外。`);
				PC.addict -= 2;
			} else {
				r.push(`催情药戒断的影响正在侵蚀你，促使你 <span class="health dec">self-destructive behavior.</span>`);
				PC.addict -= 2;
				healthDamage(PC, 1 * Math.min(random(1, PC.addict), 10));
			}
		} else {
			if (PC.aphrodisiacs > 0) {
				if (random(1, 100) < 40 + (20 * PC.aphrodisiacs)) {
					r.push(`<span class="cyan">你已经对催情药上瘾了。</span>`);
					PC.addict = 1;
				}
			}
		}
	}
};
