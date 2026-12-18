// cSpell:ignore ebond, eslut

/**
 * @param {FC.ReportSlave} slave
 * @returns {string}
 */
App.SlaveAssignment.relationships = function saRelationships(slave) {
	/** @type {string[]} */
	const r = [];

	const {
		he, him, his, himself, He, His, wife, woman
	} = getPronouns(slave);
	const playerPronouns = getPronouns(V.PC);

	if (slave.fuckdoll === 0) {
		if (slave.relationship > 0) {
			sanityCheck(slave);
		}
		if (slave.relationship === 0 && slave.fetish !== Fetish.MINDBROKEN) {
			generateRelationship(slave);
		} else if (slave.relationship !== 0) {
			existingRelationship(slave);
			if (slave.relationship > 2) {
				consummateRelationship(slave);
			}
		}
		if (slave.fetish !== Fetish.MINDBROKEN && totalRelatives(slave) > 0) {
			familyFeelings(slave);
		}
	}

	return r.join(" ");

	/** Can this slave possibly be a friend?
	 * @param {FC.ReportSlave} slave
	 * @param {FC.SlaveState} potentialFriend
	 * @returns {boolean}
	 */
	function canStartFriendship(slave, potentialFriend) {
		// don't try to strike up a friendship with someone from a gender you hate
		if (slave.behavioralFlaw === BehavioralFlaw.HATESMEN && perceivedGender(potentialFriend) < -1) {
			return false;
		} else if (slave.behavioralFlaw === BehavioralFlaw.HATESWOMEN && perceivedGender(potentialFriend) > 1) {
			return false;
		}
		// has to be accessible, not a rival, and not already taken
		return (potentialFriend.relationship === 0 && slave.rivalryTarget !== potentialFriend.ID && potentialFriend.ID !== slave.ID && potentialFriend.fetish !== Fetish.MINDBROKEN && potentialFriend.fuckdoll === 0 && isSlaveAvailable(potentialFriend));
	}

	/** Does the facility head accept her advances?
	 * @param {FC.SlaveState} potentialFriend
	 * @param {number} manipulationSkill
	 * @returns {boolean}
	 */
	function silverTongue(potentialFriend, manipulationSkill) {
		return manipulationSkill > (random(1, 100 + ((potentialFriend.intelligence + potentialFriend.intelligenceImplant) / 10)));
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.SlaveState} friend
	 * @param {FC.RelationShipKind} degree
	 */
	function startFriendship(slave, friend, degree) {
		friend.relationship = degree;
		friend.relationshipTarget = slave.ID;
		slave.relationship = degree;
		slave.relationshipTarget = friend.ID;
	}

	/**
	 * @param {FC.ReportSlave} slave
	 */
	function bondEmotionally(slave) {
		r.push(`并始终以最浪漫的言辞解读性爱, ${he} has decided that ${he} wants to be yours in ${his} heart as well as ${his}`);
		if (slave.vagina > 0) {
			r.push(`小穴。`);
		} else if (slave.anus > 0) {
			r.push(`屁眼。`);
		} else {
			r.push(`嘴。`);
		}
		r.push(`<span class="relationship">${He}'s 已在情感上与你产生了羁绊！</span>`);
		slave.relationship = -2;
	}

	/**
	 * @param {FC.ReportSlave} slave
	 * @param {FC.SlaveState} friend
	 */
	function forcedApartReaction(slave, friend) {
		if (slave.devotion <= 50 && friend.devotion <= 50) {
			r.push(`${slave.slaveName} and ${friend.slaveName} both <span class="devotion dec">resent</span> this.`);
			slave.devotion -= 2;
			friend.devotion -= 2;
		} else if (slave.devotion <= 50) {
			r.push(`${slave.slaveName} <span class="devotion dec">resents</span> this.`);
			slave.devotion -= 2;
		} else if (friend.devotion <= 50) {
			r.push(`${friend.slaveName} <span class="devotion dec">resents</span> this.`);
			friend.devotion -= 2;
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 */
	function generateRelationship(slave) {
		let randomSeed;

		if (slave.devotion + slave.trust > 175 && random(1, 3) === 1) { // player + emotional slut
			r.push(`${slave.slaveName} 对你相当忠诚，并且信任你和 ${his} place as a slave. Since ${he} 与另一名奴隶关系不深,`);
			if (slave.sexualQuirk === SexualQuirk.ROMANTIC) {
				bondEmotionally(slave);
			} else if (slave.assignment === Job.CONCUBINE) {
				r.push(`and is your concubine, ${he} 几乎不可避免地会把你既视作主人，又视作恋人。 <span class="relationship">${He}'s 已在情感上与你产生了羁绊！</span>`);
				slave.relationship = -2;
			} else if (V.masterSuiteUpgradeLuxury === 2 && slave.assignment === Job.MASTERSUITE) {
				r.push(`除了吃、睡，以及与你的其他性玩具做爱之外，什么也不做, ${he} 逐渐不再区分情感依恋与性交。 <span class="relationship">${He}'s become an emotional slut!</span>`);
				slave.relationship = -1;
			} else if (slave.assignment === Job.FUCKTOY || slave.assignment === Job.MASTERSUITE) {
				r.push(`and spends ${his} days worshipping your`);
				if (V.PC.dick !== 0) {
					r.push(`cock${V.PC.vagina !== -1 ? " and" : ","}`);
				}
				if (V.PC.vagina !== -1) {
					r.push(`cunt,`);
				}
				r.push(`${he} 开始越来越多地将 ${his} 幸福寄托于你有多幸福。 <span class="relationship">${He}'s 已在情感上与你产生了羁绊！</span>`);
				slave.relationship = -2;
			} else if (slave.assignment === Job.PUBLIC || slave.assignment === Job.CLUB) {
				r.push(`and ${his} 人生是一条川流不息的恋人长河, ${he} 会在无意识中丧失性爱亲密关系之外的一切情感依恋。 <span class="relationship">${He}'s become an emotional slut!</span>`);
				slave.relationship = -1;
			} else if (slave.energy > 95 && (slave.counter.anal + slave.counter.vaginal + slave.counter.oral + slave.counter.mammary + slave.counter.penetrative > ((V.week - slave.weekAcquired) * random(20, 30)))) {
				r.push(`完全是个性瘾者，性经历极其放荡, ${he} begins to think of sex as ${his} 与人们唯一有意义的情感联系。 <span class="relationship">${He}'s become an emotional slut!</span>`);
				slave.relationship = -1;
			} else {
				r.push(`and loves you, ${he} begins to think of you as a ${woman} might think of ${his} lover — or spouse. ${He} knows ${he} cannot hope for more of a relationship with you than ${he} has, but ${he} 尽管如此，他们还是在服侍你中找到了情感支持。 <span class="relationship">${He}'s 已在情感上与你产生了羁绊！</span>`);
				slave.relationship = -2;
			}
		} else if (slave.career === "a Futanari Sister" && slave.rules.relationship === "permissive") {
			const potentialFriend = getSlaves().find((s) => s.career === "a Futanari Sister" && s.rules.relationship === "permissive" && canStartFriendship(slave, s))?.value;
			if (potentialFriend !== undefined) {
				r.push(`${slave.slaveName} greets ${potentialFriend.slaveName} with joy. It'不清楚她们在作为扶她修女的生活中是否曾认识彼此，但似乎她们仅仅因为都曾是修女，就认为自己处于恋爱关系中。无论如何，${slave.slaveName} 和 ${potentialFriend.slaveName} <span class="relationship">立刻成为形影不离的恋人</span>，仿佛那里's no possibility they would do anything else. They'当其他奴隶问起这事时甚至还很惊讶；这'就好像他们根本不知道还有其他可能性存在。`);
				startFriendship(slave, potentialFriend, 4);
			}
		} else if (slave.origin === "You were acquainted with $在你成为生态建筑所有者之前的他; your rival tried to use $他试图操纵你，但你救出了 $him." && V.rival.duration > 20 && !["Intellectual Dependency", "Paternalism", "Racial Supremacism", "Slave Professionalism"].includes(V.rival.FS.name) && slave.newGamePlus === 0) {
			const potentialFriend = getSlaves().find((s) => (s.prestigeDesc === "You bankrupted and enslaved $him in revenge for $他在自由之女袭击你的生态建筑中所起的作用。" && s.fuckdoll === 0 && s.fetish !== Fetish.MINDBROKEN && s.newGamePlus === 0))?.value;
			if (potentialFriend !== undefined) {
				r.push(`${slave.slaveName} greets ${potentialFriend.slaveName} with joy, happy to see a familiar face again. Without any regard to you, <span class="relationship">他们延续了之前的关系。</span>`);
				if (potentialFriend.relationship > 0) { // remove me with multi-friend system
					const formerFriend = getSlave(potentialFriend.relationshipTarget);
					if (formerFriend !== undefined) {
						formerFriend.relationshipTarget = 0;
						formerFriend.relationship = 0;
					}
				}
				startFriendship(slave, potentialFriend, 4);
			}
		} else if (slave.rules.relationship !== "restrictive") {
			if (slave.trust > -90) { // used to be devotion > -90. Why a slave hating you wouldn't try to make friends with others that hate you doesn't make sense. Almost tempted to raise it to -50.
				if (slave.behavioralFlaw === BehavioralFlaw.NONE || (slave.intelligence + slave.intelligenceImplant > 50)) {
					randomSeed = random(1, 100);
				} else {
					randomSeed = random(1, 80);
				}
				const manipulationSkill = (slave.devotion + slave.trust + ((slave.intelligence + slave.intelligenceImplant) / 10)); // intended for defiant slaves to ingrain themselves with facility heads
				if (randomSeed > 75) {
					let resentment = 0;
					for (const potentialFriend of getSlaves().values()) {
						if (canStartFriendship(slave, potentialFriend) && potentialFriend.assignment !== Job.CONFINEMENT) {
							const {him2, He2} = getPronouns(potentialFriend).appendSuffix("2");
							if (potentialFriend.ID === V.MadamID && slave.assignment === Job.BROTHEL) {
								if (potentialFriend.rules.relationship !== "restrictive" && silverTongue(potentialFriend, manipulationSkill)) {
									r.push(`${slave.slaveName} manages to ingratiate ${himself} with the Madam, ${potentialFriend.slaveName}. The two slaves have <span class="relationship">struck up a friendship.</span>`);
									startFriendship(slave, potentialFriend, 1);
									break;
								} else {
									if (slave.devotion < -20) {
										r.push(`${slave.slaveName} 试图与老鸨搭讪交好, ${potentialFriend.slaveName}, and is <span class="trust dec">punished</span> by ${him2} for disrespect.`);
										slave.trust -= 4;
									}
								}
							} else if (potentialFriend.ID === V.djID && slave.assignment === Job.CLUB) {
								if (potentialFriend.rules.relationship !== "restrictive" && silverTongue(potentialFriend, manipulationSkill)) {
									r.push(`${slave.slaveName} manages to ingratiate ${himself} with the DJ, ${potentialFriend.slaveName}. The two slaves have <span class="relationship">struck up a friendship.</span>`);
									startFriendship(slave, potentialFriend, 1);
									break;
								} else {
									if (slave.devotion < -20) {
										r.push(`${slave.slaveName} 试图与DJ搭讪交好, ${potentialFriend.slaveName}, and is <span class="trust dec">punished</span> by ${him2} for disrespect.`);
										slave.trust -= 4;
									}
								}
							} else if (potentialFriend.ID === V.MilkmaidID && slave.assignment === Job.DAIRY) {
								if (potentialFriend.rules.relationship !== "restrictive" && silverTongue(potentialFriend, manipulationSkill)) {
									r.push(`${slave.slaveName} manages to ingratiate ${himself} with the Milkmaid, ${potentialFriend.slaveName}. The two slaves have <span class="relationship">struck up a friendship.</span>`);
									startFriendship(slave, potentialFriend, 1);
									break;
								} else {
									if (slave.devotion < -20) {
										r.push(`${slave.slaveName} 试图与挤奶女工搭讪交好, ${potentialFriend.slaveName}, and is <span class="trust dec">punished</span> by ${him2} for disrespect.`);
										slave.trust -= 4;
									}
								}
							} else if (potentialFriend.ID === V.FarmerID && slave.assignment === Job.FARMYARD) {
								if (potentialFriend.rules.relationship !== "restrictive" && silverTongue(potentialFriend, manipulationSkill)) {
									r.push(`${slave.slaveName} manages to ingratiate ${himself} with the Farmer, ${potentialFriend.slaveName}. The two slaves have <span class="relationship">struck up a friendship.</span>`);
									startFriendship(slave, potentialFriend, 1);
									break;
								} else {
									if (slave.devotion < -20) {
										r.push(`${slave.slaveName} 试图与农夫搭讪交好, ${potentialFriend.slaveName}, and is <span class="trust dec">punished</span> by ${him2} for disrespect.`);
										slave.trust -= 4;
									}
								}
							} else if (potentialFriend.ID === V.SchoolteacherID && slave.assignment === Job.SCHOOL) {
								if (potentialFriend.rules.relationship !== "restrictive" && silverTongue(potentialFriend, manipulationSkill)) {
									r.push(`${slave.slaveName} manages to ingratiate ${himself} with the Schoolteacher, ${potentialFriend.slaveName}. The two slaves have <span class="relationship">struck up a friendship.</span>`);
									startFriendship(slave, potentialFriend, 1);
									break;
								} else {
									if (slave.devotion < -20) {
										r.push(`${slave.slaveName} 试图与女教师搭讪交好, ${potentialFriend.slaveName}, and is <span class="trust dec">punished</span> by ${him2} for disrespect.`);
										slave.trust -= 4;
									}
								}
							} else if (potentialFriend.ID === V.AttendantID && slave.assignment === Job.SPA) {
								if (potentialFriend.rules.relationship !== "restrictive" && silverTongue(potentialFriend, manipulationSkill)) {
									r.push(`${slave.slaveName} 沉浸在水疗服务员的关爱与照顾中, ${potentialFriend.slaveName}. The two slaves have <span class="relationship">struck up a friendship.</span>`);
									startFriendship(slave, potentialFriend, 1);
									break;
								} else {
									if (slave.devotion < -20) {
										r.push(`${slave.slaveName} 试图与水疗服务员建立友谊, ${potentialFriend.slaveName}. ${He2} gently <span class="devotion inc">counsels</span> ${him} to obey the rules.`);
										slave.devotion += 1;
									}
								}
							} else if (potentialFriend.ID === V.StewardessID && slave.assignment === Job.QUARTER) {
								if (potentialFriend.rules.relationship !== "restrictive" && silverTongue(potentialFriend, manipulationSkill)) {
									r.push(`${slave.slaveName} manages to ingratiate ${himself} with the Stewardess, ${potentialFriend.slaveName}. The two slaves have <span class="relationship">struck up a friendship.</span>`);
									startFriendship(slave, potentialFriend, 1);
									break;
								} else {
									if (slave.devotion < -20) {
										r.push(`${slave.slaveName} 试图与女管家建立友谊, ${potentialFriend.slaveName}, and is <span class="trust dec">punished</span> by ${him2} for disrespect.`);
										slave.trust -= 4;
									}
								}
							} else if (potentialFriend.ID === V.WardenessID && slave.assignment === Job.CELLBLOCK) {
								if (potentialFriend.rules.relationship !== "restrictive" && silverTongue(potentialFriend, manipulationSkill)) {
									r.push(`${slave.slaveName} 设法赢得了女看守的尊重, ${potentialFriend.slaveName}. The two slaves have <span class="relationship">struck up a friendship.</span>`);
									startFriendship(slave, potentialFriend, 1);
									break;
								} else {
									if (slave.devotion < -20) {
										r.push(`${slave.slaveName} 试图与女看守建立友谊, ${potentialFriend.slaveName}, and is <span class="trust dec">beaten</span> by ${him2} for ${his} trouble.`);
										slave.trust -= 5;
									}
								}
							} else if (potentialFriend.ID === V.ConcubineID && slave.assignment === Job.MASTERSUITE) {
								if (potentialFriend.rules.relationship !== "restrictive" && silverTongue(potentialFriend, manipulationSkill)) {
									r.push(`${slave.slaveName} becomes especially close to the Concubine, ${potentialFriend.slaveName}. The two slaves have <span class="relationship">struck up a friendship.</span>`);
									startFriendship(slave, potentialFriend, 1);
									break;
								} else {
									if (slave.devotion < -20 && potentialFriend.fetish !== Fetish.MINDBROKEN) {
										r.push(`${slave.slaveName} 试图与妾室建立友谊, ${potentialFriend.slaveName}, and is gently <span class="devotion inc">counseled</span> by ${him2} 称此类行为违反规定。`);
										slave.devotion += 1;
									}
								}
							} else if (potentialFriend.assignment === slave.assignment) {
								if (random(1, 100) > 50) {
									if (potentialFriend.rules.relationship !== "restrictive") {
										r.push(`${slave.slaveName} and ${potentialFriend.slaveName} see a lot of each other`);
										if (slave.assignment === Job.SCHOOL || slave.assignment === Job.CLASSES) {
											r.push(`in class`);
										} else if (slave.assignment === Job.CLINIC) {
											r.push(`while being treated`);
										} else if (slave.assignment === Job.CELLBLOCK) {
											r.push(`while being punished`);
										} else if (slave.assignment === Job.REST) {
											r.push(`in their time off`);
										} else {
											r.push(`at work`);
										}
										r.push(`and <span class="relationship">strike up a friendship.</span>`);
										startFriendship(slave, potentialFriend, 1);
										break;
									} else {
										if (resentment === 0) {
											r.push(`${slave.slaveName} 试图与……建立友谊 ${potentialFriend.slaveName} and is <span class="trust dec">punished</span> 因违反禁止此类行为的规定; ${he} <span class="devotion dec">resents</span> 因单纯的社交而受到责罚。`);
											slave.devotion -= 2;
											slave.trust -= 2;
											resentment++;
										}
									}
								}
							} else if (mutualChildren(slave, potentialFriend, getSlaves().asArray()) > 0) {
								if (App.Utils.sexAllowed(slave, potentialFriend)) {
									if (potentialFriend.rules.relationship === "permissive") {
										r.push(`${slave.slaveName} and ${potentialFriend.slaveName} have`);
										if (mutualChildren(slave, potentialFriend, getSlaves().asArray()) === 1) {
											r.push(`a child`);
										} else {
											r.push(`children`);
										}
										r.push(`living in your penthouse, so it's not surprising that their offspring brings them together. They have <span class="relationship">become friends</span> for their child's sake.`);
										startFriendship(slave, potentialFriend, 1);
										break;
									} else {
										r.push(`${slave.slaveName} tries to renew ${his} relationship with ${potentialFriend.slaveName} and is <span class="trust dec">punished</span> 因违反禁止此类行为的规定; ${he} <span class="devotion dec">resents</span> being prevented from reuniting with ${him2}.`);
										slave.devotion -= 2;
										slave.trust -= 2;
									}
								}
							} else if (potentialFriend.fetish === slave.fetish || (potentialFriend.fetish === Fetish.SADIST && slave.fetish === Fetish.MASOCHIST) || (slave.fetish === Fetish.SADIST && potentialFriend.fetish === Fetish.MASOCHIST) || (potentialFriend.fetish === Fetish.DOM && slave.fetish === Fetish.SUBMISSIVE) || (slave.fetish === Fetish.DOM && potentialFriend.fetish === Fetish.SUBMISSIVE)) {
								if (slave.fetish !== Fetish.NONE && App.Utils.sexAllowed(slave, potentialFriend)) {
									if (potentialFriend.rules.relationship === "permissive") {
										r.push(`${slave.slaveName} and ${potentialFriend.slaveName} 有着相同的性倾向，所以他们 <span class="relationship">become friends with benefits.</span>`);
										startFriendship(slave, potentialFriend, 3);
										break;
									} else {
										if (resentment === 0) {
											r.push(`${slave.slaveName} 试图与其建立性关系 ${potentialFriend.slaveName} and is <span class="trust dec">punished</span> 因违反禁止此类行为的规定; ${he} <span class="devotion dec">resents</span> being prevented from pursuing ${him2}.`);
											slave.devotion -= 2;
											slave.trust -= 2;
											resentment++;
										}
									}
								}
							}
						}
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function sanityCheck(slave) {
		const friend = getSlave(slave.relationshipTarget);
		if (friend === undefined) {
			r.push(`<span class="error">${slave.slaveName}'s relationship was ${slave.relationship} and relationshipTarget was ${slave.relationshipTarget} 但未找到该ID的奴隶</span>`);
			slave.relationship = 0;
			slave.relationshipTarget = 0;
		} else {
			if (slave.rivalry !== 0 && slave.rivalryTarget === friend.ID) {
				friend.rivalry = 0;
				friend.rivalryTarget = 0;
				slave.rivalry = 0;
				slave.rivalryTarget = 0;
			}
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 *
	 */
	function existingRelationship(slave) {
		let friend;
		let him2;
		let his2;
		let wife2;
		if (slave.relationship > 0) {
			friend = getSlave(slave.relationshipTarget);
			({
				him2, his2, wife2
			} = getPronouns(friend).appendSuffix("2"));
		}
		if (slave.fetish === Fetish.MINDBROKEN && slave.relationship !== -3) {
			r.push(`自从 ${he} is mindbroken, ${he} <span class="relationship dec">can't really maintain</span>`);
			if (slave.relationship > 0) {
				r.push(`any meaningful relationship with ${friend.slaveName}.`);
				friend.relationship = 0;
				friend.relationshipTarget = 0;
			} else if (slave.relationship === -1) {
				r.push(`any emotional dependencies.`);
			} else {
				r.push(`与你有任何有意义的关系。`);
			}
			slave.relationship = 0;
			slave.relationshipTarget = 0;
		} else if (slave.relationship === -1) {
			if ([Job.DJ, Job.CLUB, Job.PUBLIC, Job.WHORE, Job.BROTHEL].includes(slave.assignment)) {
				r.push(`${His} 源源不断的恋人维持并满足着 ${his} emotional reliance on sex.`);
			} else if (slave.assignment === Job.MASTERSUITE && V.masterSuiteUpgradeLuxury === 2) {
				r.push(`成为交缠的肉体堆中的一部分，在 ${V.masterSuiteName} satisfies ${his} voracious sexual appetite.`);
			} else if (slave.energy <= 95) {
				r.push(`${He} is not a complete nymphomaniac and ${he} 没有源源不断的恋人，所以 ${he} has <span class="relationship dec">开始不再那么依赖性来获得情感支持</span> than ${he} once did.`);
				slave.relationship = 0;
			} else if (slave.assignment === Job.CLINIC) {
				r.push(`${He} can't wait to get better so ${he} 可以回去继续放荡了。`);
			} else if (slave.energy > 95) {
				r.push(`${He} 是个如此严重的慕男狂，以至于即便没有源源不断的情人, ${his} 对滥交的情感依赖依然存在。`);
				if (slave.devotion > 60) {
					r.push(`${He} is <span class="devotion dec">emotionally unfulfilled</span> by ${his} assignment, since it does not afford ${him} 大量滥交带来的认可感。`);
					slave.devotion--;
				}
				if (slave.trust > 60) {
					r.push(`${He} is <span class="trust dec">impatient</span> with ${his} 潜在性伴侣的范围有限，更愿意做一个公开可得的慕男狂。`);
					slave.trust--;
				}
			}
		} else if (slave.relationship === -2) {
			incestReactions(slave, V.PC);
			if (slave.devotion + slave.trust < 150) {
				if (slave.devotion < 75 && random(1, 100) > 50) {
					r.push(`${He} 不再像以前那样对你忠诚 ${he} once was, and has <span class="relationship dec">开始到别处寻求情感上的支持。</span>`);
					slave.relationship = 0;
				} else if (slave.trust < 75 && random(1, 100) > 50) {
					r.push(`${He} 不再像从前那样信任你，如同 ${he} once was, and has <span class="relationship dec">开始到别处寻求情感上的支持。</span>`);
					slave.relationship = 0;
				}
			}
			switch (slave.assignment) {
				case Job.HOUSE:
				case Job.CONCUBINE:
				case Job.FUCKTOY:
				case Job.MASTERSUITE:
				case Job.QUARTER:
					r.push(`${He} is <span class="devotion inc">happy</span> 能被允许亲自侍奉你，因为这是她能与你建立的最亲密的关系，如同 ${he} can aspire to. In addition, ${his} 对你深切的爱意会带来缓慢而稳定的增长，两者皆然 <span class="devotion inc">devotion</span> and <span class="trust inc">trust.</span>`);
					slave.devotion++;
					slave.trust++;
					break;
				default:
					r.push(`${His} 对你深切的爱意会带来缓慢而稳定的增长，两者皆然 <span class="devotion inc">devotion</span> and <span class="trust inc">trust.</span>`);
					slave.devotion++;
					slave.trust++;
			}
		} else if (slave.relationship === -3) {
			incestReactions(slave, V.PC);
			if (slave.fetish === Fetish.MINDBROKEN) {
				switch (slave.assignment) {
					case Job.HOUSE:
					case Job.CONCUBINE:
					case Job.FUCKTOY:
					case Job.MASTERSUITE:
					case Job.QUARTER:
						r.push(`${He} 在你身边过着不错的生活，尽管 ${his} inability to realize it. Since ${he} 如此柔顺且心甘情愿，你几乎没有理由去惩罚 ${him} anymore.`);
						if (slave.kindness) {
							slave.kindness += 2;
						} else {
							slave.kindness = 2;
						}
						break;
					case Job.WHORE:
					case Job.BROTHEL:
					case Job.PUBLIC:
					case Job.CLUB:
					case Job.GLORYHOLE:
					case Job.ARCADE:
						r.push(`You, others, it doesn't matter. They are all the same to your mindbroken ${wife}. 然而，公众对于你命令你的奴隶 ${wife} to fuck random citizens, <span class="reputation dec">seriously damaging your reputation.</span>`);
						repX(-100, "PCRelationships", slave);
						break;
					default:
						r.push(`Being your ${wife} is wasted on ${his} empty mind. If it weren't for the ring`);
						if (hasAnyArms(slave)) {
							r.push(`around ${his} finger,`);
						} else {
							r.push(`hanging from ${his} neck,`);
						}
						r.push(`nobody would ever realize ${he} was so close to you.`);
				}
			} else if (slave.devotion + slave.trust >= 175) {
				switch (slave.assignment) {
					case Job.HOUSE:
					case Job.CONCUBINE:
					case Job.FUCKTOY:
					case Job.MASTERSUITE:
					case Job.QUARTER:
						r.push(`${He} is <span class="devotion inc">happy</span> to be allowed to live ${his} life close to you, since ${he}'s your ${wife}. In addition, ${his} deep reliance on ${his} 与你的正式关系会稳步提升这两项数值 <span class="devotion inc">devotion</span> and <span class="trust inc">trust.</span>`);
						slave.devotion += 2;
						slave.trust += 2;
						break;
					case Job.WHORE:
					case Job.BROTHEL:
					case Job.PUBLIC:
					case Job.CLUB:
					case Job.GLORYHOLE:
					case Job.ARCADE:
						r.push(`${His} reliance on ${his} 与你的正式关系会略微提升这两项数值 <span class="devotion inc">devotion</span> and <span class="trust inc">trust,</span> though this is reduced by being on a public sexual assignment rather than being kept for you alone. The public is less forgiving of you ordering your slave ${wife} to fuck random citizens, <span class="reputation dec">seriously damaging your reputation.</span>`);
						slave.devotion++;
						slave.trust++;
						repX(-100, "PCRelationships", slave);
						break;
					default:
						r.push(`${His} deep reliance on ${his} 与你的正式关系会稳步提升这两项数值 <span class="devotion inc">devotion</span> and <span class="trust inc">trust.</span>`);
						slave.devotion++;
						slave.trust++;
				}
			} else if (slave.devotion < -20 && slave.trust > 0) {
				switch (slave.assignment) {
					case Job.HOUSE:
					case Job.CONCUBINE:
					case Job.FUCKTOY:
					case Job.MASTERSUITE:
					case Job.QUARTER:
						r.push(`${He} <span class="defiant inc">takes advantage</span> of your kindness, since ${he} 仅仅因为让你使用，就被允许过养尊处优的生活 ${his} 身体。 ${His} insolence allows ${him} to retain, if not strengthen, <span class="devotion dec">${his} hatred of you.</span>`);
						slave.devotion -= 7;
						slave.trust += 5;
						break;
					case Job.WHORE:
					case Job.BROTHEL:
					case Job.PUBLIC:
					case Job.CLUB:
					case Job.GLORYHOLE:
					case Job.ARCADE:
						r.push(`不是你养尊处优的性玩具 <span class="trust dec">wounds ${his} expectations as your ${wife},</span> but gives ${him} the space needed to <span class="devotion inc">begin warming up to you.</span> The public, disregarding ${his} 看法，对你命令你的奴隶更不宽容 ${wife} to fuck random citizens, <span class="reputation dec">seriously damaging your reputation.</span>`);
						slave.devotion++;
						slave.trust--;
						repX(-100, "PCRelationships", slave);
						break;
					default:
						r.push(`${He} <span class="defiant inc">takes advantage</span> of your kindness, since ${he} expects you'd never truly harm your ${wife}. ${His} insolence allows ${him} to remain, if not strengthen, <span class="devotion dec">${his} hatred of you.</span>`);
						slave.devotion -= 5;
						slave.trust += 3;
				}
			} else if (slave.devotion < -20) {
				switch (slave.assignment) {
					case Job.HOUSE:
					case Job.CONCUBINE:
					case Job.FUCKTOY:
					case Job.MASTERSUITE:
					case Job.QUARTER:
						r.push(`${He} is <span class="trust dec">thoroughly terrified</span> 因不得不与那个保持正式关系 ${playerPronouns.woman} ${he} hates. Being so close to you forces ${him} to slowly <span class="devotion inc">accept</span> ${his} new role as your ${wife}.`);
						slave.devotion += 1;
						slave.trust -= 3;
						break;
					case Job.WHORE:
					case Job.BROTHEL:
					case Job.PUBLIC:
					case Job.CLUB:
					case Job.GLORYHOLE:
					case Job.ARCADE:
						r.push(`被迫从事公共服务只会强化 ${his} <span class="trust dec">fears</span> and <span class="devotion dec">perceptions</span> of you. If there was any chance of ${him} thinking you cared, <span class="devotion dec">it's gone now.</span> The public, disregarding ${his} 看法，对你命令你的奴隶更不宽容 ${wife} to fuck random citizens, <span class="reputation dec">seriously damaging your reputation.</span>`);
						slave.devotion -= 10;
						slave.trust -= 10;
						repX(-100, "PCRelationships", slave);
						break;
					default:
						r.push(`${He} is <span class="trust dec">thoroughly terrified</span> 因不得不与那个保持正式关系 ${playerPronouns.woman} ${he} hates. Without you nearby to distract ${him}, ${he} dwells on ${his} situation as ${his} <span class="devotion dec">hate for you grows.</span>`);
						slave.devotion -= 3;
						slave.trust -= 5;
				}
			} else {
				switch (slave.assignment) {
					case Job.HOUSE:
					case Job.CONCUBINE:
					case Job.FUCKTOY:
					case Job.MASTERSUITE:
					case Job.QUARTER:
						r.push(`${He} is <span class="devotion inc">happy</span> 被允许在你身边过上相当不错的生活，因为 ${he}'s your ${wife}. In addition, ${his} 与你的正式关系会稳步提升这两项数值 <span class="devotion inc">devotion</span> and <span class="trust inc">trust.</span>`);
						slave.devotion += 2;
						slave.trust += 2;
						break;
					case Job.WHORE:
					case Job.BROTHEL:
					case Job.PUBLIC:
					case Job.CLUB:
					case Job.GLORYHOLE:
					case Job.ARCADE:
						r.push(`${His} 与你的正式关系会稳步提升这两项数值 <span class="devotion inc">devotion</span> and <span class="trust inc">trust,</span> 不过由于是执行公共性任务而不是只为你一人保留，这一点有所减弱，倒不是说 ${he} minds; just as you ordered ${him} 嫁给你，所以你可以命令 ${him} to fuck others. The public, however, is less forgiving of you ordering your slave ${wife} to fuck random citizens, <span class="reputation dec">seriously damaging your reputation.</span>`);
						slave.devotion++;
						slave.trust++;
						repX(-100, "PCRelationships", slave);
						break;
					default:
						r.push(`${His} 与你的正式关系会稳步提升这两项数值 <span class="devotion inc">devotion</span> and <span class="trust inc">trust</span> as ${he} gradually grows closer to ${his} spouse.`);
						slave.devotion++;
						slave.trust++;
				}
			}
		} else if (slave.rules.relationship === "restrictive" && slave.relationship !== 5) {
			if (disobedience(friend) > random(0, 100)) {
				r.push(`${friend.slaveName} knows ${slave.slaveName} 不允许与……建立恋爱关系 ${him2}, but keeps seeing ${him} anyway.`);
			} else {
				r.push(`由于规定禁止……之间的关系 ${slave.slaveName} and ${friend.slaveName}, they are <span class="relationship dec">forced apart.</span>`);
				if (slave.relationship > 1) {
					slave.relationship--;
					friend.relationship = slave.relationship;
				} else {
					friend.relationship = 0;
					friend.relationshipTarget = 0;
					slave.relationship = 0;
					slave.relationshipTarget = 0;
				}
				forcedApartReaction(slave, friend);
			}
		} else if (slave.rules.relationship === "just friends" && slave.relationship !== 5 && slave.relationship > 2) {
			if (disobedience(friend) > random(0, 100)) {
				r.push(`${friend.slaveName} knows ${slave.slaveName} 不允许与……发生性关系 ${him2}, but keeps fucking ${him} anyway.`);
			} else {
				r.push(`Since the sexual relationship between ${slave.slaveName} and ${friend.slaveName} is against the rules, they`);
				if (!hasAnyArms(slave) && !hasAnyArms(friend)) {
					r.push(`are, metaphorically speaking,`);
				} else {
					r.push(`are`);
				}
				r.push(`<span class="relationship dec">被迫克制自己。</span>`);
				friend.relationship = 2;
				slave.relationship = 2;
				forcedApartReaction(slave, friend);
			}
		} else {
			let seed = 0;
			r.push(`${slave.slaveName}`);
			switch (slave.relationship) {
				case 1: // friends
					r.push(`is friends with ${friend.slaveName}.`);
					if (slave.devotion + slave.trust > 170 && random(1, 100) > 95) { // 5% chance to abandon friend to ebond/eslut
						r.push(`${He}'对你非常忠诚，并且非常信任你和 ${his} place as a slave. Since ${he} is just friends with ${friend.slaveName},`);
						if (slave.sexualQuirk === SexualQuirk.ROMANTIC) {
							bondEmotionally(slave);
						} else if (slave.energy > 90) {
							r.push(`and is a total sex addict, ${he} begins to think of sex as ${his} 与人们唯一有意义的情感联系。 <span class="relationship">${He}'s become an emotional slut!</span>`);
							slave.relationship = -1;
						} else {
							r.push(`and loves you, ${he} begins to think of you as a ${woman} might think of ${his} lover — or spouse. ${He} knows ${he} cannot hope for more of a relationship with you than ${he} has, but ${he} 尽管如此，他们还是在服侍你中找到了情感支持。 <span class="relationship">${He}'s 已在情感上与你产生了羁绊！</span>`);
							slave.relationship = -2;
						}
						friend.relationship = 0;
						friend.relationshipTarget = 0;
						slave.relationshipTarget = 0;
					} else if (areRelated(slave, friend) && (random(1, 100) > 80)) {
						r.push(`他们以亲情关系为基础，渐渐成为 <span class="relationship">best friends.</span>`);
						slave.relationship++;
						friend.relationship = slave.relationship;
					} else if (mutualChildren(slave, friend, getSlaves().asArray()) > 0 && (random(1, 100) < (50 + (10 * mutualChildren(slave, friend, getSlaves().asArray()))))) {
						r.push(`为了双方共同的孩子着想，他们彼此靠得更近，成为 <span class="relationship">best friends.</span>`);
						slave.relationship++;
						friend.relationship = slave.relationship;
					} else if (slave.energy > 95 && random(1, 100) > 70) {
						r.push(`${slave.slaveName} obviously lusts after ${his} friend, and does everything ${he} can to <span class="relationship">draw ${him2} closer.</span>`);
						slave.relationship++;
						friend.relationship = slave.relationship;
					} else if (slave.attrXX > 85 && random(1, 100) > 70 && (friend.vagina > -1 || friend.faceShape !== FaceShape.MASC)) {
						r.push(`${slave.slaveName} obviously lusts after ${his} friend, and does everything ${he} can to <span class="relationship">draw ${him2} closer.</span>`);
						slave.relationship++;
						friend.relationship = slave.relationship;
					} else if (slave.attrXY > 85 && random(1, 100) > 70 && (friend.dick > 0 || friend.faceShape === FaceShape.MASC)) {
						r.push(`${slave.slaveName} obviously lusts after ${his} friend, and does everything ${he} can to <span class="relationship">draw ${him2} closer.</span>`);
						slave.relationship++;
						friend.relationship = slave.relationship;
					} else if (random(1, 100) > 90) {
						r.push(`他们互相支持、彼此安慰，成为 <span class="relationship">best friends.</span>`);
						slave.relationship++;
						friend.relationship = slave.relationship;
					}
					break;
				case 2: // BFFs;
					r.push(`maintains a close friendship with ${friend.slaveName}.`);
					if (slave.sexualQuirk === SexualQuirk.ROMANTIC) {
						r.push(`${His} romantic bent drives ${him} 去寻找固定的性伴侣。`);
						seed = 10;
					}
					if (slave.devotion + slave.trust > 95 && random(1, 100) === 100) { // 1% chance to abandon best friend to ebond/eslut
						r.push(`${slave.slaveName} 对你完全忠诚，并无条件地信任你和 ${his} place as a slave. Since ${his} relationship with ${friend.slaveName} has not yet turned sexual, and`);
						if (slave.sexualQuirk === SexualQuirk.ROMANTIC) {
							r.push(`${he} 总是以最浪漫的方式解读性, ${he} has decided that ${he} wants to be yours in ${his} heart as well as ${his}`);
							if (slave.vagina > 0) {
								r.push(`小穴。`);
							} else if (slave.anus > 0) {
								r.push(`屁眼。`);
							} else {
								r.push(`嘴。`);
							}
							r.push(`<span class="relationship">${He}'s 已在情感上与你产生了羁绊！</span>`);
							slave.relationship = -2;
						} else if (slave.energy > 90) {
							r.push(`${he}'s a total sex addict, ${he} begins to think of sex as ${his} 与人们唯一有意义的情感联系。 <span class="relationship">${He}'s become an emotional slut!</span>`);
							slave.relationship = -1;
						} else {
							r.push(`${he} loves you, ${he} begins to think of you as a ${woman} might think of ${his} lover — or spouse. ${He} knows ${he} cannot hope for more of a relationship with you than ${he} has, but ${he} 尽管如此，他们还是在服侍你中找到了情感支持。 <span class="relationship">${He}'s 已在情感上与你产生了羁绊！</span>`);
							slave.relationship = -2;
						}
						friend.relationship = 0;
						friend.relationshipTarget = 0;
						slave.relationshipTarget = 0;
					} else if (App.Utils.sexAllowed(slave, friend) && slave.rules.relationship !== "just friends" && friend.rules.relationship !== "just friends") {
						if (mutualChildren(slave, friend, getSlaves().asArray()) > 0 && random(1, 100) < (50 + (10 * mutualChildren(slave, friend, getSlaves().asArray())) + seed)) {
							r.push(`两人已经共同有了孩子，他们的关系再次变得充满性意味，使他们成为 <span class="relationship">friends with benefits.</span>`);
							slave.relationship++;
							friend.relationship = slave.relationship;
						} else if (V.seeIncest === 1 && slave.energy > 95 && areRelated(slave, friend) && random(1, 100) > (90 - seed)) {
							r.push(`受性欲亢进驱使，试图与所有人发生性关系, ${slave.slaveName} successfully seduces ${his} ${relativeTerm(slave, friend)}, ${friend.slaveName}, making them <span class="relationship">friends with benefits.</span>`);
							slave.relationship++;
							friend.relationship = slave.relationship;
						} else if (V.seeIncest === 1 && slave.sexualQuirk === SexualQuirk.PERVERT && areRelated(slave, friend) && random(1, 100) > (80 - seed)) {
							r.push(`Reveling in the taboo nature of ${his} attraction to ${friend.slaveName}, ${slave.slaveName} successfully seduces ${his} ${relativeTerm(slave, friend)}, making them <span class="relationship">friends with benefits.</span>`);
							slave.relationship++;
							friend.relationship = slave.relationship;
						} else if (V.seeIncest === 1 && slave.behavioralQuirk === BehavioralQuirk.SINFUL && areRelated(slave, friend) && random(1, 100) > (80 - seed)) {
							r.push(`因有机会犯下乱伦之罪而兴奋, ${slave.slaveName} successfully seduces ${his} ${relativeTerm(slave, friend)}, ${friend.slaveName}, making them <span class="relationship">friends with benefits.</span>`);
							slave.relationship++;
							friend.relationship = slave.relationship;
						} else if (slave.energy > 95 && random(1, 100) > (80 - seed)) {
							r.push(`${slave.slaveName} successfully seduces ${friend.slaveName}, making them <span class="relationship">friends with benefits.</span>`);
							slave.relationship++;
							friend.relationship = slave.relationship;
						} else if ((random(1, 100) > (100 - seed) - (0.2 * slave.attrXX)) && (friend.vagina > -1 || friend.faceShape !== FaceShape.MASC)) {
							r.push(`${slave.slaveName} successfully seduces ${friend.slaveName}, making them <span class="relationship">friends with benefits.</span>`);
							slave.relationship++;
							friend.relationship = slave.relationship;
						} else if ((random(1, 100) > (100 - seed) - (0.2 * slave.attrXY)) && (canAchieveErection(friend) || friend.faceShape === FaceShape.MASC)) {
							r.push(`${slave.slaveName} successfully seduces ${friend.slaveName}, making them <span class="relationship">friends with benefits.</span>`);
							slave.relationship++;
							friend.relationship = slave.relationship;
						} else if (V.seeIncest === 1 && areRelated(slave, friend) && (random(1, 100) > (95 - seed))) {
							r.push(`Eventually, they happen to be together and horny, and find themselves fucking without thinking. They have become incestuous <span class="relationship">friends with benefits.</span>`);
							slave.relationship++;
							friend.relationship = slave.relationship;
						} else if (random(1, 100) > (95 - seed)) {
							if (friend.vagina !== -1 && slave.behavioralFlaw === BehavioralFlaw.HATESWOMEN && random(1, 2) === 1) {
								r.push(`尽管 ${slave.slaveName}'s dislike of pussy,`);
							} else if ((friend.dick > 0 || friend.faceShape === FaceShape.MASC) && slave.behavioralFlaw === BehavioralFlaw.HATESMEN && random(1, 2) === 1) {
								r.push(`尽管 ${slave.slaveName}'s distaste for cock,`);
							} else {
								r.push(`生活在无处不在的性氛围中,`);
							}
							r.push(`他们在意志薄弱时干了，发现自己变成了 <span class="relationship">friends with benefits.</span>`);
							slave.relationship++;
							friend.relationship = slave.relationship;
						}
					}
					break;
				case 3: // FWB
					r.push(`keeps up a sexual friendship with ${friend.slaveName}.`);
					if (slave.sexualQuirk === SexualQuirk.ROMANTIC) {
						r.push(`${His} romantic bent drives ${him} to do ${his} best to advance ${his} 将关系提升到情感层面。`);
						seed = 10;
					}
					if (V.seeIncest === 1 && slave.energy > 95 && areRelated(slave, friend) && random(1, 100) > (90 - seed)) {
						r.push(`${He}'是如此饥渴的 nympho，以至于持续的乱伦对她来说根本不算什么 ${him}. ${He} develops real feelings for ${friend.slaveName} as a romantic partner. Their relationship becomes <span class="relationship">romantically emotional</span> 以及身体和家庭层面。`);
						slave.relationship++;
						friend.relationship = slave.relationship;
					} else if (V.seeIncest === 1 && slave.sexualQuirk === SexualQuirk.PERVERT && areRelated(slave, friend) && random(1, 100) > (80 - seed)) {
						r.push(`Reveling in the taboo nature of ${his} sexual relationship with ${friend.slaveName}, ${he} not only enjoys ${his} ${relativeTerm(slave, friend)}'s body, but looks after ${his2} pleasure, too. Their relationship becomes <span class="relationship">romantically emotional</span> 以及身体和家庭层面。`);
						slave.relationship++;
						friend.relationship = slave.relationship;
					} else if (V.seeIncest === 1 && slave.behavioralQuirk === BehavioralQuirk.SINFUL && areRelated(slave, friend) && random(1, 100) > (80 - seed)) {
						r.push(`${He} 通过不断犯下乱伦之罪而获得深沉而变态的满足，其极端程度甚至足以平息 ${his} appetite for transgression. ${His} incestuous relationship becomes <span class="relationship">romantically emotional</span> 以及身体和家庭层面。`);
						slave.relationship++;
						friend.relationship = slave.relationship;
					} else if (mutualChildren(slave, friend, getSlaves().asArray()) > 0 && random(1, 100) < (50 + (10 * mutualChildren(slave, friend, getSlaves().asArray())) + seed)) {
						r.push(`Between their children and common sexual flings, they begin seeing each other as a traditional couple. Their relationship becomes <span class="relationship">strongly emotional</span> as well as physical.`);
						if (slave.pregSource === friend.ID && friend.pregSource === slave.ID && slave.pregKnown === 1 && friend.pregKnown === 1) {
							r.push(`这并不太令人意外，因为她们两人的子宫里都怀着对方的孩子。`);
						} else if (slave.pregSource === friend.ID && slave.pregKnown === 1) {
							r.push(`Not very surprising, since ${slave.slaveName} is carrying another of ${friend.slaveName}'s children.`);
						} else if (friend.pregSource === slave.ID && friend.pregKnown === 1) {
							r.push(`Not very surprising, since ${friend.slaveName} is carrying another of ${slave.slaveName}'s children.`);
						}
						slave.relationship++;
						friend.relationship = slave.relationship;
					} else if (slave.energy > 95 && random(1, 100) > (80 - seed)) {
						r.push(`${He} not only enjoys ${friend.slaveName}'s body, but looks after ${his2} pleasure, too. Without meaning it to, their relationship becomes <span class="relationship">strongly emotional</span> as well as physical.`);
						slave.relationship++;
						friend.relationship = slave.relationship;
					} else if ((random(1, 100) > (100 - seed) - (0.2 * slave.attrXX)) && (friend.vagina > -1 || friend.faceShape !== FaceShape.MASC)) {
						r.push(`${He} not only enjoys ${friend.slaveName}'s body, but looks after ${his2} pleasure, too. Without meaning it to, their relationship becomes <span class="relationship">strongly emotional</span> as well as physical.`);
						slave.relationship++;
						friend.relationship = slave.relationship;
					} else if ((random(1, 100) > (100 - seed) - (0.2 * slave.attrXY)) || (friend.dick > 0 || friend.faceShape === FaceShape.MASC)) {
						r.push(`${He} not only enjoys ${friend.slaveName}'s body, but looks after ${his2} pleasure, too. Without meaning it to, their relationship becomes <span class="relationship">strongly emotional</span> as well as physical.`);
						slave.relationship++;
						friend.relationship = slave.relationship;
					} else if (random(1, 100) > (95 - seed)) {
						r.push(`他们'已经花了足够的时间互相照料'的性与情感需求，以至于她们的关系已经变得 <span class="relationship">very strong.</span>`);
						slave.relationship++;
						friend.relationship = slave.relationship;
					}
					break;
				case 4: // lovers
					r.push(`and ${friend.slaveName} are lovers.`);
					break;
				case 5: // married
					r.push(`has a slave ${wife2}, ${friend.slaveName}.`);
					if (FutureSocieties.isActive('FSChattelReligionist')) {
						r.push(`社会 <span class="reputation inc">approves</span> 她们的婚姻之中，这推进了奴隶圣礼。`);
						V.arcologies[0].FSChattelReligionist += 0.05 * V.FSSingleSlaveRep;
						repX(V.FSSingleSlaveRep * (V.arcologies[0].FSChattelReligionist / V.FSLockinLevel), "SlaveRelationships", slave);
					}
			}
			if (slave.relationship > 0) { // catch should she change her relationship status
				if (slave.devotion <= 95) {
					if (slave.devotion !== friend.devotion) {
						r.push(`${slave.slaveName} absorbs`);
						if (slave.relationship === 1) {
							r.push(`a touch of ${his} friend's`);
						} else if (slave.relationship === 2) {
							r.push(`a little of ${his} best friend's`);
						} else if (slave.relationship === 3) {
							r.push(`some of ${his} close friend's`);
						} else if (slave.relationship === 4) {
							r.push(`a lot of ${his} lover's`);
						} else {
							r.push(`much of ${his} ${wife2}'s`);
						}
						if (slave.devotion > friend.devotion) {
							r.push(`<span class="devotion dec">`);
							if (friend.devotion > 50) {
								r.push(`remaining doubts about you.</span>`);
							} else if (friend.devotion > 20) {
								r.push(`对性奴隶身份仍存的顾虑。</span>`);
							} else if (friend.devotion >= -20) {
								r.push(`对成为性奴隶的不满。</span>`);
							} else {
								r.push(`anger at being a slave.</span>`);
							}
						} else {
							r.push(`<span class="devotion inc">`);
							if (friend.devotion > 50) {
								r.push(`love for you.</span>`);
							} else if (friend.devotion > 20) {
								r.push(`acceptance of sexual slavery.</span>`);
							} else if (friend.devotion >= -20) {
								r.push(`对成为性奴隶这一现实的顺从。</span>`);
							} else {
								r.push(`unwillingness to immediately rebel.</span>`);
							}
						}
						slave.devotion -= Math.trunc((slave.devotion - friend.devotion) * (0.1 * slave.relationship));
					}
				} else if (friend.devotion <= 95) {
					r.push(`${He}'s so devoted to you that ${he}'不受${friend.slaveName}影响's less abject submission.`);
				}
				if (slave.trust <= 95) {
					r.push(`${slave.slaveName}`);
					if (slave.trust < -20) {
						r.push(`cares for ${friend.slaveName} and is <span class="trust dec">terrified</span> of what you might do to ${him2} 如果她们俩中任何一个行为不端。 ${He} <span class="devotion inc">does ${his} best</span> to avoid that.`);
						slave.trust -= slave.relationship;
						slave.devotion += slave.relationship;
					} else {
						r.push(`<span class="trust inc">trusts you</span>`);
						if (slave.relationship <= 2) {
							r.push(`a little more for allowing ${him} to have a friend.`);
						} else if (slave.relationship === 3) {
							r.push(`for letting ${him} have a fuckbuddy.`);
						} else if (slave.relationship === 4) {
							r.push(`for permitting ${him} and ${his} lover to be together.`);
						} else {
							r.push(`for giving ${him} a ${wife2}.`);
						}
						slave.trust += slave.relationship;
					}
				} else if (slave.devotion > 95 && slave.relationship > 4) {
					r.push(`${He} feels`);
					if (FutureSocieties.isActive('FSChattelReligionist')) {
						r.push(`blessed with`);
					} else {
						r.push(`${he} has`);
					}
					r.push(`作为你的奴隶真正美好的生活。`);
				}
			}
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 * @param {Relative} relative
	 */
	function incestReactions(slave, relative) {
		if (areRelated(slave, relative)) {
			const relationType = relativeTerm(slave, relative);
			const repType = relative.ID === SID.PC ? "PCRelationships" : "SlaveRelationships";
			const whose = relative.ID === SID.PC ? "your" : "their";

			if (slave.fetish !== Fetish.MINDBROKEN) {
				if (relative.ID === SID.PC) {
					r.push(`${He}`);
				} else {
					r.push(`${slave.slaveName}`);
				}
				if ((slave.origin === "$He offered $自己献给你为奴，希望你能保全 $his incestuous relationship with $his sibling." || slave.origin === "$他提出成为你的奴隶以保护 $his incestuous relationship.") && relative.ID !== SID.PC) {
					r.push(`is <span class="devotion inc">grateful</span> and <span class="trust inc">trusting</span> towards you for protecting ${him} in ${his} long-standing incestuous relationship.`);
					slave.devotion += 2;
					slave.trust += 2;
				} else if (slave.sexualQuirk === SexualQuirk.PERVERT) {
					r.push(`is such a pervert that ${he} <span class="devotion inc">enjoys</span> carrying on an incestuous relationship with ${his} own ${relationType}.`);
					slave.devotion += 1;
				} else if (slave.devotion > 95) {
					r.push(`对奴隶制的种种反常已如此习以为常，以至于 ${he} <span class="devotion inc">enjoys</span> carrying on an incestuous relationship with ${his} own ${relationType}.`);
					slave.devotion += 1;
				} else if (slave.behavioralQuirk === BehavioralQuirk.SINFUL) {
					r.push(`⟦0⟧在罪恶的快感与深深的厌恶之间左右为难，因为⟦1⟧ ${he}'与⟦0⟧保持着乱伦关系 ${his} own ${relationType}.`);
				} else if (slave.devotion > 75) {
					r.push(`is so devoted to you that ${he} 接受与⟦0⟧保持乱伦关系 ${his} own ${relationType}.`);
				} else if (slave.devotion > 50) {
					r.push(`is somewhat <span class="devotion dec">disturbed</span> that ${he}'与⟦0⟧保持着乱伦关系 ${his} own ${relationType}.`);
					slave.devotion -= 2;
				} else if (slave.devotion > 20) {
					r.push(`is <span class="devotion dec">disturbed</span> and <span class="trust dec">scared</span> that ${he}'与⟦0⟧保持着乱伦关系 ${his} own ${relationType}.`);
					slave.devotion -= 2;
					slave.trust -= 2;
				} else {
					r.push(`is <span class="devotion dec">revolted</span> and <span class="trust dec">scared</span> that ${he}'与⟦0⟧保持着乱伦关系 ${his} own ${relationType}.`);
					slave.devotion -= 4;
					slave.trust -= 4;
				}
				if (slave.pregKnown === 1 && slave.pregSource === relative.ID) {
					if ((slave.origin === "$He offered $自己献给你为奴，希望你能保全 $his incestuous relationship with $his sibling." || slave.origin === "$他提出成为你的奴隶以保护 $his incestuous relationship.") && relative.ID !== SID.PC) {
						r.push(`${He}'<span class="devotion inc">欣喜若狂</span>地怀着${his} ${relationType}'s child${slave.pregType > 1 ? "ren." : "."}`);
						slave.devotion += 2;
					} else if (slave.sexualQuirk === SexualQuirk.PERVERT) {
						r.push(`${He}'s even <span class="devotion inc">aroused</span> by the constant awareness that ${his} ${relationType} is the parent of the child${slave.pregType > 1 ? "ren" : ""} ${he}'s carrying.`);
						slave.devotion += 1;
					} else if (slave.behavioralQuirk === BehavioralQuirk.SINFUL) {
						r.push(`${His} feelings about carrying ${his} ${relationType}'s child${slave.pregType > 1 ? "ren" : ""} are <span class="devotion inc">secretly less mixed,</span> though.`);
						slave.devotion += 1;
					} else if (slave.sexualFlaw === SexualFlaw.BREEDER) {
						r.push(`${He} occasionally remembers that ${he}'s carrying ${his} ${relationType}'s ${slave.pregType > 1 ? `children` : `child`}, but ${his} 对所有与怀孕相关事物的迷恋如此强烈，以至于压倒了根深蒂固的反感。`);
					} else if (slave.devotion > 95) {
						r.push(`${He} occasionally remembers that ${he}'s carrying ${his} ${relationType}'s ${slave.pregType > 1 ? `children` : `child`}, but does ${his} 最好不去想它，从而接受它。`);
					} else if (slave.devotion > 50) {
						r.push(`${He}'s <span class="devotion dec">disgusted</span> that the`);
						if (slave.pregType > 1) {
							r.push(`babies ${he}'s carrying are`);
						} else {
							r.push(`baby ${he}'s carrying is`);
						}
						r.push(`${his} ${relationType}'s, though ${he} tries ${his} best not to think about it.`);
						slave.devotion -= 1;
					} else if (slave.devotion > 20) {
						r.push(`${He}'s so <span class="devotion dec">disgusted</span> that the`);
						if (slave.pregType > 1) {
							r.push(`babies ${he}'s carrying are`);
						} else {
							r.push(`baby ${he}'s carrying is`);
						}
						r.push(`${his} ${relationType}'s that ${he} 常常为此哭着醒来。`);
						slave.devotion -= 2;
					} else {
						r.push(`${He}'s <span class="devotion dec">passionately hateful</span> of you for making ${him} carry an incestuous pregnancy.`);
						slave.devotion -= 4;
					}
				}
			}
			if (FutureSocieties.isActive('FSEgyptianRevivalist')) {
				r.push(`社会 <span class="reputation inc">strongly approves</span> of ${whose} 乱伦关系，这推进了奴隶乱伦的埃及复兴主义理想。`);
				repX((2 * V.FSSingleSlaveRep * (V.arcologies[0].FSEgyptianRevivalist / V.FSLockinLevel)), repType, slave);
				V.arcologies[0].FSEgyptianRevivalist += (0.1 * V.FSSingleSlaveRep);
				if (slave.bellyPreg >= 1500 && slave.pregSource === relative.ID) {
					r.push(`<span class="reputation inc">The effect is greatly enhanced</span> by ${slave.slaveName}'s pureblooded pregnancy.`);
					repX((V.FSSingleSlaveRep * (V.arcologies[0].FSEgyptianRevivalist / V.FSLockinLevel)), repType, slave);
					V.arcologies[0].FSEgyptianRevivalist += (0.05 * V.FSSingleSlaveRep * slave.pornFameBonus);
				}
			} else if (V.arcologies[0].FSEgyptianRevivalistIncestPolicy === 1) {
				r.push(`社会 <span class="reputation inc">enjoys</span> ${whose} 乱伦关系，因为乱伦目前很流行。`);
				repX((1.5 * V.FSSingleSlaveRep), repType, slave);
				if (slave.bellyPreg >= 1500 && slave.pregSource === relative.ID) {
					r.push(`<span class="reputation inc">The effect is enhanced</span> by ${slave.slaveName}'s pureblooded pregnancy.`);
					repX(V.FSSingleSlaveRep, repType, slave);
				}
			}
		}
	}

	/** LONG TERM RELATIONSHIP EFFECTS
	 * @param {FC.ReportSlave} slave
	 *
	 */
	function consummateRelationship(slave) {
		let lover = getSlave(slave.relationshipTarget);
		const {
			he2, him2, his2, girl2, wife2
		} = getPronouns(lover).appendSuffix("2");

		incestReactions(slave, lover);
		if (App.Utils.sexAllowed(slave, lover)) {
			if (slave.sexualQuirk === SexualQuirk.SIZEQUEEN && canPenetrate(lover)) {
				if (lover.dick > 5) {
					r.push(`${He}'s <span class="devotion inc">very happy</span> with ${his} romantic status, since it means ${he} regularly gets monster cock.`);
					if (V.seeStretching === 1 && canDoAnal(slave) && slave.anus.isBetween(0, 3)) {
						r.push(`${He}'s such a size queen that ${he} takes it up ${his} ass as often as ${he} can bear it, despite ${his} poor anus not being used to such abuse. This <span class="lime">stretches out ${his} sphincter.</span>`);
						slave.anus++;
					}
					if (V.seeStretching === 1 && canDoVaginal(slave) && slave.vagina.isBetween(0, 3)) {
						r.push(`It's a little big for what ${his} pussy can handle, <span class="lime">but ${he} gets used to it.</span>`);
						slave.vagina++;
					}
					r.push(`为了 ${his2} part, ${lover.slaveName} <span class="devotion inc">can barely believe ${his2} luck,</span> their sex life is so good.`);
					slave.devotion += 2;
					lover.devotion += 2;
				} else if (lover.dick > 4) {
					r.push(`${He} <span class="devotion inc">quite likes</span> 与一个拥有如此惊人阳具的奴隶保持性关系。`);
					if (V.seeStretching === 1 && canDoAnal(slave) && slave.anus.isBetween(0, 2)) {
						r.push(`${He}'s such a size queen that ${he} takes it up ${his} ass as often as ${he} can bear it, despite ${his} tight butt not being used to such abuse. This <span class="lime">stretches out ${his} sphincter.</span>`);
						slave.anus++;
					}
					if (V.seeStretching === 1 && canDoVaginal(slave) && slave.vagina.isBetween(0, 2)) {
						r.push(`It's a little big for what ${his} tight pussy can handle, <span class="lime">but ${he} gets used to it.</span>`);
						slave.vagina++;
					}
					r.push(`为了 ${his2} part, ${lover.slaveName} <span class="devotion inc">enjoys</span> 拥有一个如此感兴趣的爱人所带来的好处 ${his2} junk.`);
					slave.devotion++;
					lover.devotion++;
				} else if (lover.dick > 3) {
					r.push(`${slave.slaveName} <span class="devotion inc">certainly doesn't mind</span> having reliable access to such a nice big dick. For ${his2} part, ${lover.slaveName} <span class="devotion inc">likes</span> having a lover who finds ${his2} penis appealing.`);
					slave.devotion++;
					lover.devotion++;
				}
			}
			if (slave.energy <= 90) {
				if (lover.energy > 95) {
					r.push(`${lover.slaveName} is such a sex addict that ${he2} drags ${slave.slaveName} along with ${him2} in their enthusiastic sex life, <span class="libido inc">slowly improving ${his} 性欲。</span>`);
					slave.energy += 3;
				} else if (lover.fetish === slave.fetish && lover.fetish !== Fetish.NONE) {
					r.push(`${lover.slaveName} and ${slave.slaveName} 如此享受分享自己的性癖，以至于 <span class="libido inc">improves their sex drives</span> 与他们的性癖强度成正比。`);
					slave.energy += 1 + Math.trunc(slave.fetishStrength / 30);
				} else if (slave.attrXX > 65 && (lover.vagina > -1 || (lover.face > 0 && lover.faceShape !== FaceShape.MASC))) {
					r.push(`${slave.slaveName} is very much attracted to ${lover.slaveName}, and their fulfilling sexual relationship <span class="libido inc">gradually improves ${slave.slaveName}'s sex drive.</span>`);
					slave.energy++;
				} else if (slave.attrXY > 65 && lover.dick > 0) {
					r.push(`${slave.slaveName} enjoys ${lover.slaveName} and ${his2} cock, and their fulfilling sexual relationship <span class="libido inc">gradually improves ${slave.slaveName}'s sex drive.</span>`);
					slave.energy++;
				}
			}
			if (slave.attrXX <= 95 && random(1, 100) < (slave.relationship * 5) && (lover.vagina > -1 || lover.faceShape !== FaceShape.MASC)) {
				if (slave.attrKnown === 1) { // just because you don't know about it doesn't mean it's not happening.
					r.push(`在与一位女性化的恋人相处中感到安心之后, ${slave.slaveName} begins to experience <span class="positive">more attraction to women.</span>`);
				}
				slave.attrXX += 2;
			}
			if (slave.attrXY <= 95 && random(1, 100) < (slave.relationship * 5) && canAchieveErection(lover)) {
				if (slave.attrKnown === 1) {
					r.push(`在与一位有阴茎的恋人变得亲密之后, ${slave.slaveName} begins to experience <span class="positive">more attraction to men.</span>`);
				}
				slave.attrXY += 2;
			}
			if (lover.fetish !== Fetish.NONE && lover.fetish !== Fetish.MINDBROKEN && slave.fetishStrength <= 95 && lover.fetish !== slave.fetish && fetishChangeChance(slave) > Math.max(0, (random(0, 100) - (slave.relationship * 5)))) {
				switch (lover.fetish) {
					case Fetish.BOOBS:
						r.push(`After experiencing ${lover.slaveName}'对乳房的喜爱，无论是${his2}自己的还是${slave.slaveName}的's, ${slave.slaveName} happily joins ${him2} as a <span class="fetish gain">boob fanatic.</span>`);
						slave.fetish = Fetish.BOOBS;
						slave.fetishKnown = 1;
						slave.fetishStrength = 65;
						break;
					case Fetish.BUTTSLUT:
						r.push(`${lover.slaveName} begs ${slave.slaveName} to fuck ${his2} ass so many times that ${slave.slaveName} reconsiders ${his} stance on buttsex. ${He} becomes just as much of an <span class="fetish gain">anal slut</span> as ${lover.slaveName}.`);
						slave.fetish = Fetish.BUTTSLUT;
						slave.fetishKnown = 1;
						slave.fetishStrength = 65;
						break;
					case Fetish.CUMSLUT:
						r.push(`After sharing blowjobs with ${lover.slaveName} enough times, ${slave.slaveName} develops an <span class="fetish gain">oral fixation</span> of ${his} own.`);
						slave.fetish = Fetish.CUMSLUT;
						slave.fetishKnown = 1;
						slave.fetishStrength = 65;
						break;
					case Fetish.SUBMISSIVE:
						if (slave.fetish !== Fetish.DOM) {
							r.push(`${lover.slaveName} begs ${slave.slaveName} to dominate ${him2} so many times that ${slave.slaveName} gets used to domination, and finds ${he} likes it. ${He} becomes just as much of a <span class="fetish gain">sexual dominant</span> as a slave can be.`);
							slave.fetish = Fetish.DOM;
							slave.fetishKnown = 1;
							slave.fetishStrength = 65;
						}
						break;
					case Fetish.DOM:
						if (slave.fetish !== Fetish.SUBMISSIVE) {
							r.push(`${lover.slaveName} holds ${slave.slaveName} down and fucks ${him} so many times that ${slave.slaveName} 开始因被使用而产生快感。 ${He} becomes a true <span class="fetish gain">sexual submissive,</span> and loves ${lover.slaveName} all the more for dominating ${him}.`);
							slave.fetish = Fetish.SUBMISSIVE;
							slave.fetishKnown = 1;
							slave.fetishStrength = 65;
						}
						break;
					case Fetish.MASOCHIST:
						if (slave.fetish !== Fetish.SADIST) {
							r.push(`${lover.slaveName} begs ${slave.slaveName} to hurt ${him2} so many times that ${slave.slaveName} gets used to sadism, and finds ${he} likes it. ${He} becomes just as much of an <span class="fetish gain">sexual sadist</span> as a slave can be.`);
							slave.fetish = Fetish.SADIST;
							slave.fetishKnown = 1;
							slave.fetishStrength = 65;
						}
						break;
					case Fetish.SADIST:
						if (slave.fetish !== Fetish.MASOCHIST) {
							r.push(`${lover.slaveName} hits ${slave.slaveName} during sex so often that ${slave.slaveName} 开始因被殴打而产生快感。 ${He} becomes a true <span class="fetish gain">masochist,</span> and loves ${lover.slaveName} all the more for abusing ${him}.`);
							slave.fetish = Fetish.MASOCHIST;
							slave.fetishKnown = 1;
							slave.fetishStrength = 65;
						}
						break;
					case Fetish.HUMILIATION:
						r.push(`${lover.slaveName} begs ${slave.slaveName} to humiliate ${him2} sexually so many times that ${slave.slaveName} 忍不住对所有的公开性行为感到羞耻, ${himself}. ${He} gets off on the <span class="fetish gain">humiliation</span> with ${lover.slaveName}.`);
						slave.fetish = Fetish.HUMILIATION;
						slave.fetishKnown = 1;
						slave.fetishStrength = 65;
						break;
					case Fetish.PREGNANCY:
						r.push(`${lover.slaveName} shares ${his2} 与……怀孕生子的希望和梦想 ${slave.slaveName} all the time, and ${slave.slaveName} can't help but feel`);
						if (isFertile(slave, true) && isFertile(lover, true)) {
							r.push(`${his} <span class="fetish gain">biological clock</span> tick in time with ${lover.slaveName}'s.`);
						} else if (lover.pregKnown === 1 && isFertile(slave, true)) {
							r.push(`the <span class="fetish gain">need to become pregnant</span> like ${lover.slaveName}.`);
						} else {
							r.push(`the <span class="fetish gain">same obsession</span> as ${lover.slaveName}.`);
						}
						slave.fetish = Fetish.PREGNANCY;
						slave.fetishKnown = 1;
						slave.fetishStrength = 65;
						break;
				}
			}
			if (lover.actualAge - slave.actualAge > 10 && slave.relationship >= 4 && random(1, 300) > (slave.intelligence + slave.intelligenceImplant + lover.intelligence + lover.intelligenceImplant) && lover.devotion > 75 && lover.trust > 50 && (lover.intelligence + lover.intelligenceImplant > 15) && (slave.devotion > 20 || (slave.devotion >= -20 && slave.trust < -20) || slave.trust > -10)) {
				if ((lover.skill.oral > slave.skill.oral) || (lover.skill.anal > slave.skill.anal) || (lover.skill.vaginal > slave.skill.vaginal && slave.vagina >= 0 && lover.vagina >= 0) || (lover.skill.penetrative > slave.skill.penetrative && canPenetrate(slave) && (lover.vagina > 0 || lover.anus > 0)) || (lover.trust > slave.trust)) {
					r.push(`${slave.slaveName}'s`);
					if (slave.relationship >= 5) {
						r.push(`${wife2}`);
					} else {
						r.push(`lover`);
					}
					r.push(`is older, more experienced, and`);
					if (lover.skill.oral > slave.skill.oral) {
						r.push(`better at blowjobs than ${he} is. They are such good slaves that the senior ${girl2} 担任后辈的导师，提升了 ${his} oral skills.`);
						r.push(slaveSkillIncrease('oral', slave, 5));
					} else if (lover.skill.penetrative > slave.skill.penetrative && canPenetrate(slave) && (lover.vagina > 0 || lover.anus > 0)) {
						if (canPenetrate(lover)) {
							r.push(`a better lover`);
						} else if (lover.dick > 0) {
							r.push(`better with ${his2} unusable dick`);
						} else if (lover.clit >= 3) {
							r.push(`better with ${his2} clit`);
						} else {
							r.push(`better with a strapon`);
						}
						r.push(`than ${he}`);
						if (canPenetrate(lover)) {
							r.push(`is,`);
						} else {
							r.push(`is with ${his} cock,`);
						}
						r.push(`而且他们是如此优秀的奴隶，以至于资深者 ${girl2} 担任后辈的导师，提升了 ${his} penetrative skills.`);
						r.push(slaveSkillIncrease('penetrative', slave, 5));
					} else if (lover.skill.vaginal > slave.skill.vaginal && slave.vagina > 0 && lover.vagina > 0) {
						if (lover.vagina > 0) {
							r.push(`a better lover`);
						} else {
							r.push(`better with a virgin pussy`);
						}
						r.push(`than ${he}`);
						if (slave.vagina > 0) {
							r.push(`is without one,`);
						} else {
							r.push(`is,`);
						}
						r.push(`而且他们是如此优秀的奴隶，以至于资深者 ${girl2} 担任后辈的导师，提升了 ${his} vaginal skills.`);
						r.push(slaveSkillIncrease('vaginal', slave, 5));
					} else if (lover.skill.anal > slave.skill.anal) {
						r.push(`better at`);
						if (lover.anus > 0) {
							r.push(`taking a buttfuck`);
						} else {
							r.push(`using ${his2} rear`);
						}
						r.push(`than ${he} 是，而且他们是如此优秀的奴隶，以至于资深者 ${girl2} 担任后辈的导师，提升了 ${his} anal skills.`);
						r.push(slaveSkillIncrease('anal', slave, 5));
					} else if (lover.trust > slave.trust) {
						r.push(`a better slave than ${he} 是，而且他们是如此顺从的奴隶，以至于资深者 ${girl2} 担任后辈的导师, <span class="trust inc">improving ${his} trust.</span>`);
						slave.trust += 5;
					} else {
						r.push(`a more devoted slave than ${he} is; 既然他们是如此顺从的奴隶，那位年长的 ${girl2} 担任后辈的导师, <span class="devotion inc">teaching ${him} to better serve you.</span>`);
						slave.devotion += 2;
					}
				}
			}
		} else { // lovers not allowed to have sex...that's just mean
			r.push(`${He}'感到<span class="devotion dec">沮丧，</span>在性和精神两方面都是如此，因为${he}'s not allowed to fuck ${lover.slaveName}`);
			slave.devotion -= 2;
			if (disobedience(slave) + 5 > random(0, 100)) {
				r.push(`and tries to defy your rules, <span class="trust dec">earning severe punishment.</span>`);
				slave.trust -= 3;
			} else {
				r.push(`but <span class="trust inc">trusts</span> that you know best.`);
				slave.trust++;
			}
			if (slave.relationship < 5 && random(0, 100) > 90) {
				r.push(`With the lack of sexual intimacy, ${slave.slaveName} and ${lover.slaveName} 发现自己对彼此不再那么有激情，最终分手，成为 <span class="relationship dec">merely friends.</span> They both <span class="devotion dec">deeply regret</span> the loss of that spark.`);
				slave.relationship = 2;
				lover.relationship = 2;
				slave.devotion -= 10;
				lover.devotion -= 10;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function familyFeelings(slave) {
		/** @param {Map<string, Array<FC.SlaveState>>} map
		 * @param {FC.SlaveState} relative */
		function addToRelativeMap(map, relative) {
			const terms = relativeTerms(slave, relative);
			for (const term of terms) {
				if (!map.has(term)) {
					map.set(term, [relative]);
				} else {
					map.get(term).push(relative);
				}
			}
		}

		/**
		 * @param {Map<string, Array<FC.SlaveState>>} map
		 * @returns {Array<string>}
		 */
		function relativeMapToGroupArray(map) {
			let groups = [];
			for (const [type, people] of map) {
				if (people.length > 1) {
					groups.push(`${his} ${type}s ${toSentence(people.map(s => s.slaveName))}`);
				} else {
					groups.push(`${his} ${type} ${people[0].slaveName}`);
				}
			}
			return groups;
		}

		/**
		 * @param {Map<string, Array<FC.SlaveState>>} map
		 * @returns {FC.SlaveState}
		 */
		function singleRelativeInMap(map) {
			if (map.size !== 1) {
				return null;
			}
			/** @type {FC.SlaveState[]} */
			const slavesOfType = map.values().next().value;
			if (slavesOfType.length !== 1) {
				return null;
			}
			return slavesOfType[0];
		}

		/**
		 * @param {Map<string, Array<FC.SlaveState>>} map
		 * @returns {number}
		 */
		function relativeMapTotalSize(map) {
			let size = 0;
			for (const people of map.values()) {
				size += people.length;
			}
			return size;
		}

		const overwhelmed = 5;
		if (slave.trust <= 95) {
			let relatives = getSlaves().filter((s) => areRelated(slave, s)).values();
			if (slave.trust < -20) {
				/** @type {Array<FC.SlaveState>} */
				const worriedAboutChildren = [];
				/** @type {Map<string, Array<FC.SlaveState>>} */
				const worriedAboutRelatives = new Map();
				for (const relative of relatives) {
					if (slave.rivalryTarget !== relative.ID) {
						if (isParentP(relative, slave)) {
							worriedAboutChildren.push(relative);
							if (worriedAboutChildren.length <= overwhelmed) {
								slave.trust -= 2;
								slave.devotion += 6;
							}
						} else {
							addToRelativeMap(worriedAboutRelatives, relative);
							if (relativeMapTotalSize(worriedAboutRelatives) <= overwhelmed) {
								slave.trust -= 1;
								slave.devotion += 3;
							}
						}
					}
				}
				if (worriedAboutChildren.length > 1) {
					r.push(`${slave.slaveName} is <span class="trust dec">agonizingly aware</span> that ${his} children ${toSentence(worriedAboutChildren.map(s => s.slaveName))} 也是你的奴隶，如果其中任何一个惹怒了你，他们可能会受苦，并且 <span class="devotion inc">does ${his} best</span> to protect them.`);
				} else if (worriedAboutChildren.length > 0) {
					const {him2} = getPronouns(worriedAboutChildren[0]).appendSuffix("2");
					r.push(`${slave.slaveName} is <span class="trust dec">agonizingly aware</span> that ${his} child ${worriedAboutChildren[0].slaveName} 也是你的奴隶，如果他们两个中的任何一个惹怒了你，可能会受苦，并且 <span class="devotion inc">does ${his} best</span> to protect ${him2}.`);
				}
				if (worriedAboutChildren.length > overwhelmed) {
					r.push(`${He} 有太多孩子要操心，以至于 ${he} is overwhelmed with fear and <span class="trust inc">forced to trust you.</span>`);
				}
				let singleRelative = singleRelativeInMap(worriedAboutRelatives);
				if (singleRelative) {
					r.push(`${slave.slaveName} is <span class="trust dec">painfully conscious</span> that ${his} ${relativeTerm(slave, singleRelative)} ${singleRelative.slaveName} 也是你的奴隶，如果她们二人中任何一个惹你不快，就可能受苦，而且 <span class="devotion inc">tries to obey</span> as best ${he} 能。`);
				} else if (worriedAboutRelatives.size > 0) {
					const groups = relativeMapToGroupArray(worriedAboutRelatives);
					r.push(`${slave.slaveName} is <span class="trust dec">painfully conscious</span> that ${toSentence(groups)} 也是你的奴隶，如果其中任何一个惹你不快，就可能受苦，而且 <span class="devotion inc">tries to obey</span> as best ${he} 能。`);
				}
				if (relativeMapTotalSize(worriedAboutRelatives) > overwhelmed) {
					r.push(`${He} 有太多亲戚要操心，以至于 ${he} is overwhelmed with fear and <span class="trust inc">forced to trust you.</span>`);
				}
			} else {
				/** @type {Map<string, Array<FC.SlaveState>>} */
				const devotedRelatives = new Map();
				/** @type {Map<string, Array<FC.SlaveState>>} */
				const obedientRelatives = new Map();
				/** @type {Map<string, Array<FC.SlaveState>>} */
				const hatefulRelatives = new Map();
				for (const relative of relatives) {
					if (relative.devotion > 50) {
						addToRelativeMap(devotedRelatives, relative);
						if (relativeMapTotalSize(devotedRelatives) <= overwhelmed) {
							slave.devotion += 4;
						}
					} else if (relative.devotion > 20 || relative.trust < -20) {
						addToRelativeMap(obedientRelatives, relative);
					} else {
						addToRelativeMap(hatefulRelatives, relative);
						if (relativeMapTotalSize(hatefulRelatives) <= overwhelmed) {
							slave.trust -= 1;
						}
					}
				}
				let singleRelative = singleRelativeInMap(devotedRelatives);
				if (singleRelative) {
					const {him2} = getPronouns(singleRelative).appendSuffix('2');
					r.push(`${slave.slaveName} knows that ${his} ${relativeTerm(slave, singleRelative)} ${singleRelative.slaveName} 喜欢做你的性奴，而且 <span class="devotion inc">happy</span> for ${him2}.`);
				} else if (devotedRelatives.size > 0) {
					const groups = relativeMapToGroupArray(devotedRelatives);
					r.push(`${slave.slaveName} knows that ${toSentence(groups)} ${devotedRelatives.size === 2 ? `both` : `all`} 喜欢做你的性奴，而且 <span class="devotion inc">happy</span> for them.`);
				}
				if (relativeMapTotalSize(devotedRelatives) > overwhelmed) {
					r.push(`${He} 有这么多喜欢当你的奴隶的亲戚，以至于 ${he} is sometimes overwhelmed with joy and <span class="devotion dec">neglects ${his} 职责。</span>`);
				}
				singleRelative = singleRelativeInMap(obedientRelatives);
				if (singleRelative) {
					const {he2} = getPronouns(singleRelative).appendSuffix('2');
					r.push(`${slave.slaveName} knows that ${his} ${relativeTerm(slave, singleRelative)} ${singleRelative.slaveName} 是个顺从的性奴隶，并希望 ${he2}'ll avoid punishment.`);
				} else if (obedientRelatives.size > 0) {
					const groups = relativeMapToGroupArray(obedientRelatives);
					r.push(`${slave.slaveName} knows that ${toSentence(groups)} 都是顺从的性奴隶，并希望他们能避免惩罚。`);
				}
				if (relativeMapTotalSize(obedientRelatives) > overwhelmed) {
					r.push(`${He} has so many obedient relatives that ${he} 有时会忘记其中的一些人。`);
				}
				singleRelative = singleRelativeInMap(hatefulRelatives);
				if (singleRelative) {
					const {him2} = getPronouns(singleRelative).appendSuffix('2');
					r.push(`${slave.slaveName} knows that ${his} ${relativeTerm(slave, singleRelative)} ${singleRelative.slaveName} 讨厌当性奴隶，并且 <span class="trust dec">afraid</span> for ${him2}.`);
				} else if (hatefulRelatives.size > 0) {
					const groups = relativeMapToGroupArray(hatefulRelatives);
					r.push(`${slave.slaveName} knows that ${toSentence(groups)} ${hatefulRelatives.size === 2 ? `both` : `all`} hate being sex slaves, and is <span class="trust dec">afraid</span> for them.`);
				}
				if (relativeMapTotalSize(hatefulRelatives) > overwhelmed) {
					r.push(`${He} 有太多憎恨成为你的性奴的亲戚，以至于 ${he} is overwhelmed with fear and <span class="trust inc">只能信任你来照顾他们。</span>`);
				}
			}
		}
	}
};
