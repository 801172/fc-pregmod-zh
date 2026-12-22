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
		r.push(`并始终以最浪漫的言辞解读性爱, ${he} 已经决定 ${he} 想要在情感上与你建立联系 ${his} 以及 ${his}`);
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
			r.push(`${slave.slaveName}和 ${friend.slaveName} 都 <span class="devotion dec">resent</span> 这件事。`);
			slave.devotion -= 2;
			friend.devotion -= 2;
		} else if (slave.devotion <= 50) {
			r.push(`${slave.slaveName} <span class="devotion dec">resents</span> 这件事。`);
			slave.devotion -= 2;
		} else if (friend.devotion <= 50) {
			r.push(`${friend.slaveName} <span class="devotion dec">resents</span> 这件事。`);
			friend.devotion -= 2;
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 */
	function generateRelationship(slave) {
		let randomSeed;

		if (slave.devotion + slave.trust > 175 && random(1, 3) === 1) { // player + emotional slut
			r.push(`${slave.slaveName} 对你相当忠诚，并且信任你和 ${his} 把这里当作奴隶的住所。自从 ${he} 与另一名奴隶关系不深,`);
			if (slave.sexualQuirk === SexualQuirk.ROMANTIC) {
				bondEmotionally(slave);
			} else if (slave.assignment === Job.CONCUBINE) {
				r.push(`并是你的妾室， ${he} 几乎不可避免地会把你既视作主人，又视作恋人。 <span class="relationship">${He}'s 已在情感上与你产生了羁绊！</span>`);
				slave.relationship = -2;
			} else if (V.masterSuiteUpgradeLuxury === 2 && slave.assignment === Job.MASTERSUITE) {
				r.push(`除了吃、睡，以及与你的其他性玩具做爱之外，什么也不做, ${he} 逐渐不再区分情感依恋与性交。 <span class="relationship">${He}'s become an emotional slut!</span>`);
				slave.relationship = -1;
			} else if (slave.assignment === Job.FUCKTOY || slave.assignment === Job.MASTERSUITE) {
				r.push(`并花${his}天敬拜您的`);
				if (V.PC.dick !== 0) {
					r.push(`阴茎${V.PC.vagina !== -1 ? " and" : ","}`);
				}
				if (V.PC.vagina !== -1) {
					r.push(`cunt,`);
				}
				r.push(`${he} 开始越来越多地将 ${his} 幸福寄托于你有多幸福。 <span class="relationship">${He}'s 已在情感上与你产生了羁绊！</span>`);
				slave.relationship = -2;
			} else if (slave.assignment === Job.PUBLIC || slave.assignment === Job.CLUB) {
				r.push(`和 ${his} 人生是一条川流不息的恋人长河, ${he} 会在无意识中丧失性爱亲密关系之外的一切情感依恋。 <span class="relationship">${He}'s become an emotional slut!</span>`);
				slave.relationship = -1;
			} else if (slave.energy > 95 && (slave.counter.anal + slave.counter.vaginal + slave.counter.oral + slave.counter.mammary + slave.counter.penetrative > ((V.week - slave.weekAcquired) * random(20, 30)))) {
				r.push(`完全是个性瘾者，性经历极其放荡, ${he} begins to think of sex as ${his} 与人们唯一有意义的情感联系。 <span class="relationship">${He}'s become an emotional slut!</span>`);
				slave.relationship = -1;
			} else {
				r.push(`并爱你，${he}开始把你当作一个${woman}可能把你当作${his}恋人——或配偶。${He}知道${he}无法期望与你建立比${he}已有的更深入的关系，但${he} 尽管如此，他们还是在服侍你中找到了情感支持。 <span class="relationship">${He}'s 已在情感上与你产生了羁绊！</span>`);
				slave.relationship = -2;
			}
		} else if (slave.career === "a Futanari Sister" && slave.rules.relationship === "permissive") {
			const potentialFriend = getSlaves().find((s) => s.career === "a Futanari Sister" && s.rules.relationship === "permissive" && canStartFriendship(slave, s))?.value;
			if (potentialFriend !== undefined) {
				r.push(`${slave.slaveName} 问候 ${potentialFriend.slaveName} with joy. It'不清楚她们在作为扶她修女的生活中是否曾认识彼此，但似乎她们仅仅因为都曾是修女，就认为自己处于恋爱关系中。无论如何，${slave.slaveName} 和 ${potentialFriend.slaveName} <span class="relationship">立刻成为形影不离的恋人</span>，仿佛那里's no possibility they would do anything else. They'当其他奴隶问起这事时甚至还很惊讶；这'就好像他们根本不知道还有其他可能性存在。`);
				startFriendship(slave, potentialFriend, 4);
			}
		} else if (slave.origin.includes("他在你成为生态城领主之前就认识你；你的对手曾试图利用他来操控你，但你救了他。") && V.rival.duration > 20 && !["智力依赖", "Paternalism", "种族至上主义", "奴隶职业化"].includes(V.rival.FS.name) && slave.newGamePlus === 0) {
			const potentialFriend = getSlaves().find((s) => (s.prestigeDesc ==="You bankrupted and enslaved $him in revenge for $his part in the attack on your arcology by the Daughters of Liberty." && s.fuckdoll === 0 && s.fetish !== Fetish.MINDBROKEN && s.newGamePlus === 0))?.value;
			if (potentialFriend !== undefined) {
				r.push(`${slave.slaveName} 问候 ${potentialFriend.slaveName} with joy, happy to see a familiar face again. Without any regard to you, <span class="relationship">他们延续了之前的关系。</span>`);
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
			if (slave.trust > -90) { // used to be devotion > -90. Why a slave hating you wouldn'不要试图与那些恨你的人交朋友，这行不通't make sense. Almost tempted to raise it to -50.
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
									r.push(`${slave.slaveName}设法让${himself}讨得夫人${potentialFriend.slaveName}的欢心。这两个奴隶<span class="relationship">结下了友谊。</span>`);
									startFriendship(slave, potentialFriend, 1);
									break;
								} else {
									if (slave.devotion < -20) {
										r.push(`${slave.slaveName} 试图与老鸨搭讪交好, ${potentialFriend.slaveName}, 并且受到 <span class="trust dec">punished</span> 的${him2} 用于不尊重。`);
										slave.trust -= 4;
									}
								}
							} else if (potentialFriend.ID === V.djID && slave.assignment === Job.CLUB) {
								if (potentialFriend.rules.relationship !== "restrictive" && silverTongue(potentialFriend, manipulationSkill)) {
									r.push(`${slave.slaveName}设法让${himself}讨得DJ${potentialFriend.slaveName}的欢心。这两个奴隶<span class="relationship">结下了友谊。</span>`);
									startFriendship(slave, potentialFriend, 1);
									break;
								} else {
									if (slave.devotion < -20) {
										r.push(`${slave.slaveName} 试图与DJ搭讪交好, ${potentialFriend.slaveName}, 并且受到 <span class="trust dec">punished</span> 的${him2} 用于不尊重。`);
										slave.trust -= 4;
									}
								}
							} else if (potentialFriend.ID === V.MilkmaidID && slave.assignment === Job.DAIRY) {
								if (potentialFriend.rules.relationship !== "restrictive" && silverTongue(potentialFriend, manipulationSkill)) {
									r.push(`${slave.slaveName}设法让${himself}讨得挤奶女工${potentialFriend.slaveName}的欢心。这两个奴隶<span class="relationship">结下了友谊。</span>`);
									startFriendship(slave, potentialFriend, 1);
									break;
								} else {
									if (slave.devotion < -20) {
										r.push(`${slave.slaveName} 试图与挤奶女工搭讪交好, ${potentialFriend.slaveName}, 并且受到 <span class="trust dec">punished</span> 的${him2} 用于不尊重。`);
										slave.trust -= 4;
									}
								}
							} else if (potentialFriend.ID === V.FarmerID && slave.assignment === Job.FARMYARD) {
								if (potentialFriend.rules.relationship !== "restrictive" && silverTongue(potentialFriend, manipulationSkill)) {
									r.push(`${slave.slaveName}设法让${himself}讨得农夫${potentialFriend.slaveName}的欢心。这两个奴隶<span class="relationship">结下了友谊。</span>`);
									startFriendship(slave, potentialFriend, 1);
									break;
								} else {
									if (slave.devotion < -20) {
										r.push(`${slave.slaveName} 试图与农夫搭讪交好, ${potentialFriend.slaveName}, 并且受到 <span class="trust dec">punished</span> 的${him2} 用于不尊重。`);
										slave.trust -= 4;
									}
								}
							} else if (potentialFriend.ID === V.SchoolteacherID && slave.assignment === Job.SCHOOL) {
								if (potentialFriend.rules.relationship !== "restrictive" && silverTongue(potentialFriend, manipulationSkill)) {
									r.push(`${slave.slaveName}设法让${himself}讨得教师${potentialFriend.slaveName}的欢心。这两个奴隶<span class="relationship">结下了友谊。</span>`);
									startFriendship(slave, potentialFriend, 1);
									break;
								} else {
									if (slave.devotion < -20) {
										r.push(`${slave.slaveName} 试图与女教师搭讪交好, ${potentialFriend.slaveName}, 并且受到 <span class="trust dec">punished</span> 的${him2} 用于不尊重。`);
										slave.trust -= 4;
									}
								}
							} else if (potentialFriend.ID === V.AttendantID && slave.assignment === Job.SPA) {
								if (potentialFriend.rules.relationship !== "restrictive" && silverTongue(potentialFriend, manipulationSkill)) {
									r.push(`${slave.slaveName} 沉浸在水疗服务员的关爱与照顾中, ${potentialFriend.slaveName}. 这两个奴隶<span class="relationship">变得格外亲近。</span>`);
									startFriendship(slave, potentialFriend, 1);
									break;
								} else {
									if (slave.devotion < -20) {
										r.push(`${slave.slaveName} 试图与水疗服务员建立友谊, ${potentialFriend.slaveName}. ${He2} 温柔地<span class="devotion inc">劝告</span> ${him} 遵守规则。`);
										slave.devotion += 1;
									}
								}
							} else if (potentialFriend.ID === V.StewardessID && slave.assignment === Job.QUARTER) {
								if (potentialFriend.rules.relationship !== "restrictive" && silverTongue(potentialFriend, manipulationSkill)) {
									r.push(`${slave.slaveName}设法让${himself}讨得女管家${potentialFriend.slaveName}的欢心。这两个奴隶<span class="relationship">结下了友谊。</span>`);
									startFriendship(slave, potentialFriend, 1);
									break;
								} else {
									if (slave.devotion < -20) {
										r.push(`${slave.slaveName} 试图与女管家建立友谊, ${potentialFriend.slaveName}, 并且受到 <span class="trust dec">punished</span> 的${him2} 用于不尊重。`);
										slave.trust -= 4;
									}
								}
							} else if (potentialFriend.ID === V.WardenessID && slave.assignment === Job.CELLBLOCK) {
								if (potentialFriend.rules.relationship !== "restrictive" && silverTongue(potentialFriend, manipulationSkill)) {
									r.push(`${slave.slaveName} 设法赢得了女看守的尊重, ${potentialFriend.slaveName}. 这两个奴隶<span class="relationship">变得格外亲近。</span>`);
									startFriendship(slave, potentialFriend, 1);
									break;
								} else {
									if (slave.devotion < -20) {
										r.push(`${slave.slaveName} 试图与女看守建立友谊, ${potentialFriend.slaveName}, 并被<span class="trust dec">殴打</span> by ${him2} 因为 ${his} 麻烦。`);
										slave.trust -= 5;
									}
								}
							} else if (potentialFriend.ID === V.ConcubineID && slave.assignment === Job.MASTERSUITE) {
								if (potentialFriend.rules.relationship !== "restrictive" && silverTongue(potentialFriend, manipulationSkill)) {
									r.push(`${slave.slaveName}与妃子${potentialFriend.slaveName}变得格外亲近。这两个奴隶<span class="relationship">结下了友谊。</span>`);
									startFriendship(slave, potentialFriend, 1);
									break;
								} else {
									if (slave.devotion < -20 && potentialFriend.fetish !== Fetish.MINDBROKEN) {
										r.push(`${slave.slaveName} 试图与妾室建立友谊, ${potentialFriend.slaveName}, 并被温柔地<span class="devotion inc">劝告</span> by ${him2} 称此类行为违反规定。`);
										slave.devotion += 1;
									}
								}
							} else if (potentialFriend.assignment === slave.assignment) {
								if (random(1, 100) > 50) {
									if (potentialFriend.rules.relationship !== "restrictive") {
										r.push(`${slave.slaveName}和${potentialFriend.slaveName}经常见面`);
										if (slave.assignment === Job.SCHOOL || slave.assignment === Job.CLASSES) {
											r.push(`在阶级中`);
										} else if (slave.assignment === Job.CLINIC) {
											r.push(`在被对待时`);
										} else if (slave.assignment === Job.CELLBLOCK) {
											r.push(`在被惩罚时`);
										} else if (slave.assignment === Job.REST) {
											r.push(`在他们的休息时间`);
										} else {
											r.push(`在工作中`);
										}
										r.push(`and <span class="relationship">strike up a friendship.</span>`);
										startFriendship(slave, potentialFriend, 1);
										break;
									} else {
										if (resentment === 0) {
											r.push(`${slave.slaveName} 试图与……建立友谊 ${potentialFriend.slaveName} 并因违反禁止此类行为的规定而受到 <span class="trust dec">惩罚</span>；${he} 因单纯的社交而受到 <span class="devotion dec">排斥</span>。`);
											slave.devotion -= 2;
											slave.trust -= 2;
											resentment++;
										}
									}
								}
							} else if (mutualChildren(slave, potentialFriend, getSlaves().asArray()) > 0) {
								if (App.Utils.sexAllowed(slave, potentialFriend)) {
									if (potentialFriend.rules.relationship === "permissive") {
										r.push(`${slave.slaveName} 和 ${potentialFriend.slaveName} 有`);
										if (mutualChildren(slave, potentialFriend, getSlaves().asArray()) === 1) {
											r.push(`a child`);
										} else {
											r.push(`children`);
										}
										r.push(`住在你的顶层公寓里，所以他们的孩子让他们走到一起并不奇怪。为了孩子，他们已经<span class="relationship">成为朋友</span>。`);
										startFriendship(slave, potentialFriend, 1);
										break;
									} else {
										r.push(`${slave.slaveName} 尝试重新建立 ${his} 与...的关系${potentialFriend.slaveName} 并因违反禁止此类行为的规定而受到 <span class="trust dec">punished</span>；${he}因 <span class="devotion dec">排斥</span> 被阻止与...重聚${him2}.`);
										slave.devotion -= 2;
										slave.trust -= 2;
									}
								}
							} else if (potentialFriend.fetish === slave.fetish || (potentialFriend.fetish === Fetish.SADIST && slave.fetish === Fetish.MASOCHIST) || (slave.fetish === Fetish.SADIST && potentialFriend.fetish === Fetish.MASOCHIST) || (potentialFriend.fetish === Fetish.DOM && slave.fetish === Fetish.SUBMISSIVE) || (slave.fetish === Fetish.DOM && potentialFriend.fetish === Fetish.SUBMISSIVE)) {
								if (slave.fetish !== Fetish.NONE && App.Utils.sexAllowed(slave, potentialFriend)) {
									if (potentialFriend.rules.relationship === "permissive") {
										r.push(`${slave.slaveName}和 ${potentialFriend.slaveName} 有着相同的性倾向，所以他们 <span class="relationship">become friends with benefits.</span>`);
										startFriendship(slave, potentialFriend, 3);
										break;
									} else {
										if (resentment === 0) {
											r.push(`${slave.slaveName} 试图与其建立性关系 ${potentialFriend.slaveName} 并因违反禁止此类行为的规定而受到 <span class="trust dec">punished</span>；${he}因 <span class="devotion dec">排斥</span> 被阻止追求 ${him2}.`);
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
			r.push(`<span class="error">${slave.slaveName}'s relationship was ${slave.relationship} 和关系目标 ${slave.relationshipTarget} 但未找到该ID的奴隶</span>`);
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
			r.push(`自从 ${he} is mindbroken, ${he} <span class="relationship dec">无法真正维持</span>`);
			if (slave.relationship > 0) {
				r.push(`与 ${friend.slaveName} 有任何有意义的关系吗。`);
				friend.relationship = 0;
				friend.relationshipTarget = 0;
			} else if (slave.relationship === -1) {
				r.push(`有任何情感依赖吗。`);
			} else {
				r.push(`与你有任何有意义的关系。`);
			}
			slave.relationship = 0;
			slave.relationshipTarget = 0;
		} else if (slave.relationship === -1) {
			if ([Job.DJ, Job.CLUB, Job.PUBLIC, Job.WHORE, Job.BROTHEL].includes(slave.assignment)) {
				r.push(`${His} 源源不断的恋人维持并满足着 ${his} 对性有情感依赖。`);
			} else if (slave.assignment === Job.MASTERSUITE && V.masterSuiteUpgradeLuxury === 2) {
				r.push(`成为交缠的肉体堆中的一部分，在 ${V.masterSuiteName} 满足 ${his} 强烈的性欲。`);
			} else if (slave.energy <= 95) {
				r.push(`${He}不是个彻底的色情狂，而${he} 没有源源不断的恋人，所以 ${he} has <span class="relationship dec">开始不再那么依赖性来获得情感支持</span> than ${he}曾经那样了。`);
				slave.relationship = 0;
			} else if (slave.assignment === Job.CLINIC) {
				r.push(`${He}迫不及待地想要好转，以便${he} 可以回去继续放荡了。`);
			} else if (slave.energy > 95) {
				r.push(`${He} 是个如此严重的慕男狂，以至于即便没有源源不断的情人, ${his} 对滥交的情感依赖依然存在。`);
				if (slave.devotion > 60) {
					r.push(`${He}被<span class="devotion dec">情感上无法满足</span> by ${his}任务，因为它不能给${him} 大量滥交带来的认可感。`);
					slave.devotion--;
				}
				if (slave.trust > 60) {
					r.push(`${He}对<span class="trust dec">impatient</span> with ${his} 潜在性伴侣的范围有限，更愿意做一个公开可得的慕男狂。`);
					slave.trust--;
				}
			}
		} else if (slave.relationship === -2) {
			incestReactions(slave, V.PC);
			if (slave.devotion + slave.trust < 150) {
				if (slave.devotion < 75 && random(1, 100) > 50) {
					r.push(`${He} 不再像以前那样对你忠诚 ${he} 一度存在，但已<span class="relationship dec">开始到别处寻求情感上的支持。</span>`);
					slave.relationship = 0;
				} else if (slave.trust < 75 && random(1, 100) > 50) {
					r.push(`${He} 不再像从前那样信任你，如同 ${he} 一度存在，但已<span class="relationship dec">开始到别处寻求情感上的支持。</span>`);
					slave.relationship = 0;
				}
			}
			switch (slave.assignment) {
				case Job.HOUSE:
				case Job.CONCUBINE:
				case Job.FUCKTOY:
				case Job.MASTERSUITE:
				case Job.QUARTER:
					r.push(`${He} is <span class="devotion inc">happy</span> 能被允许亲自侍奉你，因为这是她能与你建立的最亲密的关系，如同 ${he} 可以追求的目标。此外， ${his} 对你深切的爱意会带来缓慢而稳定的增长，两者皆然 <span class="devotion inc">devotion</span> and <span class="trust inc">trust.</span>`);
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
						r.push(`${He} 在你身边过着不错的生活，尽管 ${his} 无法实现它。由于 ${he} 如此柔顺且心甘情愿，你几乎没有理由去惩罚 ${him} 再也无法实现它了。`);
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
						r.push(`你、其他人，都不重要。在你精神崩溃的头脑中，他们都是一样的 ${wife}. 然而，公众对于你命令你的奴隶 ${wife} 去随意与市民发生关系，<span class="reputation dec">严重损害你的声誉.</span>`);
						repX(-100, "PCRelationships", slave);
						break;
					default:
						r.push(`作为你的${wife}，落在${his}空空的脑袋上真是浪费。要不是那枚戒指`);
						if (hasAnyArms(slave)) {
							r.push(`在 ${his} 手指周围，`);
						} else {
							r.push(`悬挂在 ${his} 颈部，`);
						}
						r.push(`没人会意识到${he}曾与你如此亲近。`);
				}
			} else if (slave.devotion + slave.trust >= 175) {
				switch (slave.assignment) {
					case Job.HOUSE:
					case Job.CONCUBINE:
					case Job.FUCKTOY:
					case Job.MASTERSUITE:
					case Job.QUARTER:
						r.push(`${He} is <span class="devotion inc">happy</span> 能被允许继续生活 ${his} 生活接近你，自从 ${he}'s 你的 ${wife}. 此外， ${his} 对...的深刻依赖 ${his} 与你的正式关系会稳步提升这两项数值 <span class="devotion inc">devotion</span> and <span class="trust inc">trust.</span>`);
						slave.devotion += 2;
						slave.trust += 2;
						break;
					case Job.WHORE:
					case Job.BROTHEL:
					case Job.PUBLIC:
					case Job.CLUB:
					case Job.GLORYHOLE:
					case Job.ARCADE:
						r.push(`${His} 依赖于 ${his} 与你的正式关系会略微提升这两项数值 <span class="devotion inc">devotion</span> and <span class="trust inc">trust,</span> 虽然这在公开性任务中会减少，而不是只为你保留。公众对你命令你的奴隶 ${wife} 去随意与市民发生关系，<span class="reputation dec">严重损害你的声誉.</span>`);
						slave.devotion++;
						slave.trust++;
						repX(-100, "PCRelationships", slave);
						break;
					default:
						r.push(`${His} 对...的深刻依赖 ${his} 与你的正式关系会稳步提升这两项数值 <span class="devotion inc">devotion</span> and <span class="trust inc">trust.</span>`);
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
						r.push(`${He} <span class="defiant inc">利用</span> 你的善良，因为 ${he} 仅仅因为让你使用，就被允许过养尊处优的生活 ${his} 身体。 ${His}傲慢会让${him}保留，甚至加强，<span class="devotion dec">${his}对你的憎恨.</span>`);
						slave.devotion -= 7;
						slave.trust += 5;
						break;
					case Job.WHORE:
					case Job.BROTHEL:
					case Job.PUBLIC:
					case Job.CLUB:
					case Job.GLORYHOLE:
					case Job.ARCADE:
						r.push(`不是你养尊处优的性玩具 <span class="trust dec">wounds ${his}期望成为你的 ${wife},</span> 但给予 ${him}所需的空间去 <span class="devotion inc">开始对你产生好感.</span> 公众，无视 ${his} 看法，对你命令你的奴隶更不宽容 ${wife} 去随意与市民发生关系，<span class="reputation dec">严重损害你的声誉.</span>`);
						slave.devotion++;
						slave.trust--;
						repX(-100, "PCRelationships", slave);
						break;
					default:
						r.push(`${He} <span class="defiant inc">利用</span>你的善良，因为${he}认为你绝不会真正伤害自己的${wife}。${His}的无礼让${him}得以留下，甚至加深<span class="devotion dec">${his}对你的仇恨。</span>`);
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
						r.push(`${He} is <span class="trust dec">彻底恐惧</span> 因不得不与那个保持正式关系 ${playerPronouns.woman} ${he} 憎恨。离你如此之近迫使 ${him} to slowly <span class="devotion inc">接受</span> ${his} 新角色作为你的 ${wife}.`);
						slave.devotion += 1;
						slave.trust -= 3;
						break;
					case Job.WHORE:
					case Job.BROTHEL:
					case Job.PUBLIC:
					case Job.CLUB:
					case Job.GLORYHOLE:
					case Job.ARCADE:
						r.push(`被迫从事公共服务只会强化 ${his} <span class="trust dec">恐惧</span> and <span class="devotion dec">看法</span> of you. If there was any chance of ${him} thinking you cared, <span class="devotion dec">它已经消失了.</span> The public, disregarding ${his} 看法，对你命令你的奴隶更不宽容 ${wife} 去随意与市民发生关系，<span class="reputation dec">严重损害你的声誉.</span>`);
						slave.devotion -= 10;
						slave.trust -= 10;
						repX(-100, "PCRelationships", slave);
						break;
					default:
						r.push(`${He} is <span class="trust dec">彻底恐惧</span> 因不得不与那个保持正式关系 ${playerPronouns.woman} ${he}憎恨。没有你在附近分散注意力，${him}, ${he}专注于${his}的情况是${his}<span class="devotion dec">对你的憎恨在增长。</span>`);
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
						r.push(`${He}是<span class="devotion inc">高兴</span>被允许在你身边过上相当不错的生活，因为${he}'s 你的 ${wife}. 此外， ${his} 与你的正式关系会稳步提升这两项数值 <span class="devotion inc">devotion</span> and <span class="trust inc">trust.</span>`);
						slave.devotion += 2;
						slave.trust += 2;
						break;
					case Job.WHORE:
					case Job.BROTHEL:
					case Job.PUBLIC:
					case Job.CLUB:
					case Job.GLORYHOLE:
					case Job.ARCADE:
						r.push(`${His}与你的正式关系会稳步提升这两项数值 <span class="devotion inc">忠诚</span> and <span class="trust inc">信任,</span> 不过由于是执行公共性任务而不是只为你一人保留，这一点有所减弱，倒不是说${he}在意；正如你所命令的${him} 嫁给你，所以你可以命令 ${him}去fuck其他人。然而，公众对你命令你的奴隶${wife} 去随意与市民发生关系，<span class="reputation dec">严重损害你的声誉.</span>`);
						slave.devotion++;
						slave.trust++;
						repX(-100, "PCRelationships", slave);
						break;
					default:
						r.push(`${His} 与你的正式关系会稳步提升这两项数值 <span class="devotion inc">devotion</span> and <span class="trust inc">trust</span> as ${he} 逐渐变得亲密 ${his} 配偶。`);
						slave.devotion++;
						slave.trust++;
				}
			}
		} else if (slave.rules.relationship === "restrictive" && slave.relationship !== 5) {
			if (disobedience(friend) > random(0, 100)) {
				r.push(`${friend.slaveName}知道${slave.slaveName} 不允许与……建立恋爱关系 ${him2}，但还是会见到 ${him}无论如何。`);
			} else {
				r.push(`由于规定禁止……之间的关系 ${slave.slaveName}和 ${friend.slaveName}，他们被 <span class="relationship dec">forced apart.</span>`);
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
				r.push(`${friend.slaveName}知道${slave.slaveName} 不允许与……发生性关系 ${him2}，但还是会继续发生关系 ${him}无论如何。`);
			} else {
				r.push(`由于${slave.slaveName}和${friend.slaveName}之间的性关系违反规定，他们`);
				if (!hasAnyArms(slave) && !hasAnyArms(friend)) {
					r.push(`从比喻上来说，`);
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
					r.push(`是 ${friend.slaveName} 的朋友。`);
					if (slave.devotion + slave.trust > 170 && random(1, 100) > 95) { // 5% chance to abandon friend to ebond/eslut
						r.push(`${He}'对你非常忠诚，并且非常信任你和 ${his} 把这里当作奴隶的住所。自从 ${he} 只是朋友 ${friend.slaveName},`);
						if (slave.sexualQuirk === SexualQuirk.ROMANTIC) {
							bondEmotionally(slave);
						} else if (slave.energy > 90) {
							r.push(`并是个彻底的性瘾患者， ${he} begins to think of sex as ${his} 与人们唯一有意义的情感联系。 <span class="relationship">${He}'s become an emotional slut!</span>`);
							slave.relationship = -1;
						} else {
							r.push(`并爱你，${he}开始把你当作一个${woman}可能把你当作${his}恋人——或配偶。${He}知道${he}无法期望与你建立比${he}已有的更深入的关系，但${he} 尽管如此，他们还是在服侍你中找到了情感支持。 <span class="relationship">${He}'s 已在情感上与你产生了羁绊！</span>`);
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
						r.push(`${slave.slaveName}显然觊觎${his}的朋友，并竭尽${he}所能<span class="relationship">拉近${him2}的距离。</span>`);
						slave.relationship++;
						friend.relationship = slave.relationship;
					} else if (slave.attrXX > 85 && random(1, 100) > 70 && (friend.vagina > -1 || friend.faceShape !== FaceShape.MASC)) {
						r.push(`${slave.slaveName}显然觊觎${his}的朋友，并竭尽${he}所能<span class="relationship">拉近${him2}的距离。</span>`);
						slave.relationship++;
						friend.relationship = slave.relationship;
					} else if (slave.attrXY > 85 && random(1, 100) > 70 && (friend.dick > 0 || friend.faceShape === FaceShape.MASC)) {
						r.push(`${slave.slaveName}显然觊觎${his}的朋友，并竭尽${he}所能<span class="relationship">拉近${him2}的距离。</span>`);
						slave.relationship++;
						friend.relationship = slave.relationship;
					} else if (random(1, 100) > 90) {
						r.push(`他们互相支持、彼此安慰，成为 <span class="relationship">best friends.</span>`);
						slave.relationship++;
						friend.relationship = slave.relationship;
					}
					break;
				case 2: // BFFs;
					r.push(`与 ${friend.slaveName} 保持密切的友谊。`);
					if (slave.sexualQuirk === SexualQuirk.ROMANTIC) {
						r.push(`${His}浪漫的倾向驱使着${him} 去寻找固定的性伴侣。`);
						seed = 10;
					}
					if (slave.devotion + slave.trust > 95 && random(1, 100) === 100) { // 1% chance to abandon best friend to ebond/eslut
						r.push(`${slave.slaveName} 对你完全忠诚，并无条件地信任你和 ${his} 把这里当作奴隶的住所。自从 ${his} 与...的关系${friend.slaveName}尚未发展成性关系，且`);
						if (slave.sexualQuirk === SexualQuirk.ROMANTIC) {
							r.push(`${he} 总是以最浪漫的方式解读性, ${he} 已经决定 ${he} 想要在情感上与你建立联系 ${his} 以及 ${his}`);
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
							r.push(`${he}是个彻底的性瘾患者， ${he} begins to think of sex as ${his} 与人们唯一有意义的情感联系。 <span class="relationship">${He}'s become an emotional slut!</span>`);
							slave.relationship = -1;
						} else {
							r.push(`${he}爱你， ${he}开始把你当作一个${woman}可能把你当作${his}恋人——或配偶。${He}知道${he}无法期望与你建立比${he}已有的更深入的关系，但${he} 尽管如此，他们还是在服侍你中找到了情感支持。 <span class="relationship">${He}'s 已在情感上与你产生了羁绊！</span>`);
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
							r.push(`受性欲亢进驱使，试图与所有人发生性关系, ${slave.slaveName}成功地诱惑了${his} ${relativeTerm(slave, friend)}, ${friend.slaveName}, 使他们成为<span class="relationship">朋友间的好处关系。</span>`);
							slave.relationship++;
							friend.relationship = slave.relationship;
						} else if (V.seeIncest === 1 && slave.sexualQuirk === SexualQuirk.PERVERT && areRelated(slave, friend) && random(1, 100) > (80 - seed)) {
							r.push(`陶醉于${his}对${friend.slaveName}的禁忌吸引之中，${slave.slaveName}成功勾引了${his} ${relativeTerm(slave, friend)}，使他们成为<span class="relationship">炮友。</span>`);
							slave.relationship++;
							friend.relationship = slave.relationship;
						} else if (V.seeIncest === 1 && slave.behavioralQuirk === BehavioralQuirk.SINFUL && areRelated(slave, friend) && random(1, 100) > (80 - seed)) {
							r.push(`因有机会犯下乱伦之罪而兴奋, ${slave.slaveName}成功地诱惑了${his} ${relativeTerm(slave, friend)}, ${friend.slaveName}, 使他们成为<span class="relationship">朋友间的好处关系。</span>`);
							slave.relationship++;
							friend.relationship = slave.relationship;
						} else if (slave.energy > 95 && random(1, 100) > (80 - seed)) {
							r.push(`${slave.slaveName}成功勾引了${friend.slaveName}，使他们成为<span class="relationship">炮友。</span>`);
							slave.relationship++;
							friend.relationship = slave.relationship;
						} else if ((random(1, 100) > (100 - seed) - (0.2 * slave.attrXX)) && (friend.vagina > -1 || friend.faceShape !== FaceShape.MASC)) {
							r.push(`${slave.slaveName}成功勾引了${friend.slaveName}，使他们成为<span class="relationship">炮友。</span>`);
							slave.relationship++;
							friend.relationship = slave.relationship;
						} else if ((random(1, 100) > (100 - seed) - (0.2 * slave.attrXY)) && (canAchieveErection(friend) || friend.faceShape === FaceShape.MASC)) {
							r.push(`${slave.slaveName}成功勾引了${friend.slaveName}，使他们成为<span class="relationship">炮友。</span>`);
							slave.relationship++;
							friend.relationship = slave.relationship;
						} else if (V.seeIncest === 1 && areRelated(slave, friend) && (random(1, 100) > (95 - seed))) {
							r.push(`最终，他们碰巧在一起又欲火难耐，不知不觉就做爱了。他们成了乱伦的<span class="relationship">炮友。</span>`);
							slave.relationship++;
							friend.relationship = slave.relationship;
						} else if (random(1, 100) > (95 - seed)) {
							if (friend.vagina !== -1 && slave.behavioralFlaw === BehavioralFlaw.HATESWOMEN && random(1, 2) === 1) {
								r.push(`尽管 ${slave.slaveName}'对女性的厌恶，`);
							} else if ((friend.dick > 0 || friend.faceShape === FaceShape.MASC) && slave.behavioralFlaw === BehavioralFlaw.HATESMEN && random(1, 2) === 1) {
								r.push(`尽管 ${slave.slaveName}'对男性的反感，`);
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
					r.push(`与 ${friend.slaveName} 保持性友谊。`);
					if (slave.sexualQuirk === SexualQuirk.ROMANTIC) {
						r.push(`${His}浪漫的倾向驱使着${him} to do ${his} 最好是推进 ${his} 将关系提升到情感层面。`);
						seed = 10;
					}
					if (V.seeIncest === 1 && slave.energy > 95 && areRelated(slave, friend) && random(1, 100) > (90 - seed)) {
						r.push(`${He}'是如此饥渴的 nympho，以至于持续的乱伦对她来说根本不算什么 ${him}. ${He} 对...产生了真实的情感 ${friend.slaveName} 作为浪漫伴侣。他们的关系变得<span class="relationship">浪漫而情感丰富</span> 以及身体和家庭层面。`);
						slave.relationship++;
						friend.relationship = slave.relationship;
					} else if (V.seeIncest === 1 && slave.sexualQuirk === SexualQuirk.PERVERT && areRelated(slave, friend) && random(1, 100) > (80 - seed)) {
						r.push(`Reveling in the taboo nature of ${his} sexual relationship with ${friend.slaveName}, ${he} not only enjoys ${his} ${relativeTerm(slave, friend)}'s body, but looks after ${his2}关系变得<span class="relationship">浪漫而情感丰富</span>，以及身体和家庭层面。`);
						slave.relationship++;
						friend.relationship = slave.relationship;
					} else if (V.seeIncest === 1 && slave.behavioralQuirk === BehavioralQuirk.SINFUL && areRelated(slave, friend) && random(1, 100) > (80 - seed)) {
						r.push(`${He} 通过不断犯下乱伦之罪而获得深沉而变态的满足，其极端程度甚至足以平息 ${his}对越界的渴望。${His}乱伦关系变得<span class="relationship">浪漫而情感丰富</span>，以及身体和家庭层面。`);
						slave.relationship++;
						friend.relationship = slave.relationship;
					} else if (mutualChildren(slave, friend, getSlaves().asArray()) > 0 && random(1, 100) < (50 + (10 * mutualChildren(slave, friend, getSlaves().asArray())) + seed)) {
						r.push(`在共同的孩子和频繁的性欢愉之间，他们开始把彼此视为传统伴侣。他们的关系除了肉体之外，也变得<span class="relationship">感情深厚</span>。`);
						if (slave.pregSource === friend.ID && friend.pregSource === slave.ID && slave.pregKnown === 1 && friend.pregKnown === 1) {
							r.push(`这并不太令人意外，因为她们两人的子宫里都怀着对方的孩子。`);
						} else if (slave.pregSource === friend.ID && slave.pregKnown === 1) {
							r.push(`并不太令人意外，因为${slave.slaveName}正怀着${friend.slaveName}的又一个孩子。`);
						} else if (friend.pregSource === slave.ID && friend.pregKnown === 1) {
							r.push(`并不太令人意外，因为${friend.slaveName}正怀着${slave.slaveName}的又一个孩子。`);
						}
						slave.relationship++;
						friend.relationship = slave.relationship;
					} else if (slave.energy > 95 && random(1, 100) > (80 - seed)) {
						r.push(`${He}不仅享受${friend.slaveName}的身体，也照顾${his2}的快感。不知不觉间，他们的关系除了肉体之外，也变得<span class="relationship">感情深厚</span>。`);
						slave.relationship++;
						friend.relationship = slave.relationship;
					} else if ((random(1, 100) > (100 - seed) - (0.2 * slave.attrXX)) && (friend.vagina > -1 || friend.faceShape !== FaceShape.MASC)) {
						r.push(`${He}不仅享受${friend.slaveName}的身体，也照顾${his2}的快感。不知不觉间，他们的关系除了肉体之外，也变得<span class="relationship">感情深厚</span>。`);
						slave.relationship++;
						friend.relationship = slave.relationship;
					} else if ((random(1, 100) > (100 - seed) - (0.2 * slave.attrXY)) || (friend.dick > 0 || friend.faceShape === FaceShape.MASC)) {
						r.push(`${He}不仅享受${friend.slaveName}的身体，也照顾${his2}的快感。不知不觉间，他们的关系除了肉体之外，也变得<span class="relationship">感情深厚</span>。`);
						slave.relationship++;
						friend.relationship = slave.relationship;
					} else if (random(1, 100) > (95 - seed)) {
						r.push(`他们'已经花了足够的时间互相照料'的性与情感需求，以至于她们的关系已经变得 <span class="relationship">very strong.</span>`);
						slave.relationship++;
						friend.relationship = slave.relationship;
					}
					break;
				case 4: // lovers
					r.push(`与 ${friend.slaveName} 是恋人。`);
					break;
				case 5: // married
					r.push(`拥有奴隶 ${wife2}, ${friend.slaveName}。`);
					if (FutureSocieties.isActive('FSChattelReligionist')) {
						r.push(`社会 <span class="reputation inc">approves</span> 她们的婚姻之中，这推进了奴隶圣礼。`);
						V.arcologies[0].FSChattelReligionist += 0.05 * V.FSSingleSlaveRep;
						repX(V.FSSingleSlaveRep * (V.arcologies[0].FSChattelReligionist / V.FSLockinLevel), "SlaveRelationships", slave);
					}
			}
			if (slave.relationship > 0) { // catch should she change her relationship status
				if (slave.devotion <= 95) {
					if (slave.devotion !== friend.devotion) {
						r.push(`${slave.slaveName}吸收`);
						if (slave.relationship === 1) {
							r.push(`一点 ${his} 朋友的`);
						} else if (slave.relationship === 2) {
							r.push(`一点 ${his} 最亲密朋友的`);
						} else if (slave.relationship === 3) {
							r.push(`一些 ${his} 密友的`);
						} else if (slave.relationship === 4) {
							r.push(`很多 ${his} 爱人`);
						} else {
							r.push(`大量 ${his} ${wife2} 的`);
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
					r.push(`${He}如此忠诚于你，以至于 ${he}'不受${friend.slaveName}对的影响更不那么卑微的服从。`);
				}
				if (slave.trust <= 95) {
					r.push(`${slave.slaveName}`);
					if (slave.trust < -20) {
						r.push(`关心${friend.slaveName}，并且<span class="trust dec">害怕</span>你可能会对${him2} 如果她们俩中任何一个行为不端。 ${He} <span class="devotion inc">does ${his} best</span> to avoid that.`);
						slave.trust -= slave.relationship;
						slave.devotion += slave.relationship;
					} else {
						r.push(`<span class="trust inc">trusts you</span>`);
						if (slave.relationship <= 2) {
							r.push(`因为让${him}有了一个朋友，所以稍微多一些。`);
						} else if (slave.relationship === 3) {
							r.push(`因让 ${him}有一个fuckbuddy。`);
						} else if (slave.relationship === 4) {
							r.push(`因为允许${him}和${his}的恋人在一起。`);
						} else {
							r.push(`因给 ${him} 一个 ${wife2}。`);
						}
						slave.trust += slave.relationship;
					}
				} else if (slave.devotion > 95 && slave.relationship > 4) {
					r.push(`${He} 感觉`);
					if (FutureSocieties.isActive('FSChattelReligionist')) {
						r.push(`被赐予`);
					} else {
						r.push(`${he}有`);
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
				if ((slave.origin ==="$He 将 $himself 献给你为奴，希望你能保全 $his 与 $his 兄弟姐妹的乱伦关系。" || slave.origin ==="$He 提出成为你的奴隶，以保护$his的乱伦关系。") && relative.ID !== SID.PC) {
					r.push(`<span class="devotion inc">对你心怀感激</span>，并且<span class="trust inc">信任</span>你，因为你在${his}长期存在的乱伦关系中保护了${him}。`);
					slave.devotion += 2;
					slave.trust += 2;
				} else if (slave.sexualQuirk === SexualQuirk.PERVERT) {
					r.push(`是个如此变态的人，${he} <span class="devotion inc">享受</span>与${his}自己的${relationType}保持乱伦关系。`);
					slave.devotion += 1;
				} else if (slave.devotion > 95) {
					r.push(`对奴隶制的种种反常已如此习以为常，以至于 ${he} <span class="devotion inc">喜欢</span>与${his} 所有 ${relationType}.`);
					slave.devotion += 1;
				} else if (slave.behavioralQuirk === BehavioralQuirk.SINFUL) {
					r.push(`在罪恶的快感与深深的厌恶之间左右为难，因为 ${he}'与保持着乱伦关系 ${his} 所有 ${relationType}.`);
				} else if (slave.devotion > 75) {
					r.push(`是如此忠诚于你，以至于 ${he} 接受与保持乱伦关系 ${his} 所有 ${relationType}.`);
				} else if (slave.devotion > 50) {
					r.push(`是某种程度上<span class="devotion dec">感到困扰</span>，因为 ${he}'与保持着乱伦关系 ${his} 所有 ${relationType}.`);
					slave.devotion -= 2;
				} else if (slave.devotion > 20) {
					r.push(`是<span class="devotion dec">感到困扰</span>且<span class="trust dec">害怕</span>，因为 ${he}'与保持着乱伦关系 ${his} 所有 ${relationType}.`);
					slave.devotion -= 2;
					slave.trust -= 2;
				} else {
					r.push(`是<span class="devotion dec">叛乱</span>且<span class="trust dec">害怕</span>，${he}'与保持着乱伦关系 ${his} 所有 ${relationType}.`);
					slave.devotion -= 4;
					slave.trust -= 4;
				}
				if (slave.pregKnown === 1 && slave.pregSource === relative.ID) {
					if ((slave.origin ==="$He 将 $himself 献给你为奴，希望你能保全 $his 与 $his 兄弟姐妹的乱伦关系。" || slave.origin ==="$He 提出成为你的奴隶，以保护$his的乱伦关系。") && relative.ID !== SID.PC) {
						r.push(`${He}'<span class="devotion inc">欣喜若狂</span>地怀着${his} ${relationType}'的孩子${slave.pregType > 1 ? "ren." : "."}`);
						slave.devotion += 2;
					} else if (slave.sexualQuirk === SexualQuirk.PERVERT) {
						r.push(`${He}甚至<span class="devotion inc">更</span>动情，因为一直意识到${his}${relationType}是${slave.pregType > 1 ? "ren" : ""}${he}所怀的孩子的父母。`);
						slave.devotion += 1;
					} else if (slave.behavioralQuirk === BehavioralQuirk.SINFUL) {
						r.push(`不过，${His}对于怀上${his} ${relationType}的孩子${slave.pregType > 1 ? "ren" : ""}的感受<span class="devotion inc">暗自没那么复杂，</span>。`);
						slave.devotion += 1;
					} else if (slave.sexualFlaw === SexualFlaw.BREEDER) {
						r.push(`${He}偶尔会想起${he}正在怀有${his} ${relationType}'s ${slave.pregType > 1 ? `children` : `child`}, 但 ${his} 对所有与怀孕相关事物的迷恋如此强烈，以至于压倒了根深蒂固的反感。`);
					} else if (slave.devotion > 95) {
						r.push(`${He}偶尔会想起${he}正在怀有${his} ${relationType}'s ${slave.pregType > 1 ? `children` : `child`}, 但 ${his} 最好不去想它，从而接受它。`);
					} else if (slave.devotion > 50) {
						r.push(`${He}'s <span class="devotion dec">disgusted</span> 因为 `);
						if (slave.pregType > 1) {
							r.push(`婴儿 ${he} 携带的是`);
						} else {
							r.push(`婴儿 ${he} 携带的是`);
						}
						r.push(`${his} ${relationType}的，尽管${he}努力${his}不去想它。`);
						slave.devotion -= 1;
					} else if (slave.devotion > 20) {
						r.push(`${He}'s 非常 <span class="devotion dec">disgusted</span> 因为 `);
						if (slave.pregType > 1) {
							r.push(`婴儿 ${he} 携带的是`);
						} else {
							r.push(`婴儿 ${he} 携带的是`);
						}
						r.push(`${his} ${relationType}'s 那个 ${he} 常常为此哭着醒来。`);
						slave.devotion -= 2;
					} else {
						r.push(`${He}对<span class="devotion dec">极度憎恨</span>你，因为你让${him}怀上了乱伦的孕。`);
						slave.devotion -= 4;
					}
				}
			}
			if (FutureSocieties.isActive('FSEgyptianRevivalist')) {
				r.push(`社会 <span class="reputation inc">strongly approves</span> of ${whose} 乱伦关系，这推进了奴隶乱伦的埃及复兴主义理想。`);
				repX((2 * V.FSSingleSlaveRep * (V.arcologies[0].FSEgyptianRevivalist / V.FSLockinLevel)), repType, slave);
				V.arcologies[0].FSEgyptianRevivalist += (0.1 * V.FSSingleSlaveRep);
				if (slave.bellyPreg >= 1500 && slave.pregSource === relative.ID) {
					r.push(`<span class="reputation inc">${slave.slaveName}的纯血怀孕</span>大大增强了这一效果。`);
					repX((V.FSSingleSlaveRep * (V.arcologies[0].FSEgyptianRevivalist / V.FSLockinLevel)), repType, slave);
					V.arcologies[0].FSEgyptianRevivalist += (0.05 * V.FSSingleSlaveRep * slave.pornFameBonus);
				}
			} else if (V.arcologies[0].FSEgyptianRevivalistIncestPolicy === 1) {
				r.push(`社会 <span class="reputation inc">享受</span> ${whose} 乱伦关系，因为乱伦目前很流行。`);
				repX((1.5 * V.FSSingleSlaveRep), repType, slave);
				if (slave.bellyPreg >= 1500 && slave.pregSource === relative.ID) {
					r.push(`<span class="reputation inc">${slave.slaveName}的纯血怀孕</span>增强了这一效果。`);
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
					r.push(`${He}对${his}的恋爱状态<span class="devotion inc">非常开心</span>，因为这意味着${he}能定期得到怪物般的阴茎。`);
					if (V.seeStretching === 1 && canDoAnal(slave) && slave.anus.isBetween(0, 3)) {
						r.push(`${He}真是个巨物控，${he}只要${he}承受得住，就会尽可能频繁地让那东西插进${his}的屁股，尽管${his}可怜的肛门还不习惯这种蹂躏。这<span class="lime">把${his}的括约肌撑开了。</span>`);
						slave.anus++;
					}
					if (V.seeStretching === 1 && canDoVaginal(slave) && slave.vagina.isBetween(0, 3)) {
						r.push(`这对${his}的阴道来说有点太大了，<span class="lime">但${he}会习惯的。</span>`);
						slave.vagina++;
					}
					r.push(`为了 ${his2} 部分， ${lover.slaveName} <span class="devotion inc">几乎不敢相信 ${his2}运气,</span> 他们的性生活非常好。`);
					slave.devotion += 2;
					lover.devotion += 2;
				} else if (lover.dick > 4) {
					r.push(`${He} <span class="devotion inc">quite likes</span> 与一个拥有如此惊人阳具的奴隶保持性关系。`);
					if (V.seeStretching === 1 && canDoAnal(slave) && slave.anus.isBetween(0, 2)) {
						r.push(`${He}真是个大尺寸控，${he}尽可能频繁地让${his}插进屁股，只要${he}能受得了，尽管${his}紧致的屁股并不习惯这种蹂躏。这<span class="lime">撑开了${his}的括约肌。</span>`);
						slave.anus++;
					}
					if (V.seeStretching === 1 && canDoVaginal(slave) && slave.vagina.isBetween(0, 2)) {
						r.push(`这对${his}紧致的阴道来说有点太大了，<span class="lime">但${he}会习惯的。</span>`);
						slave.vagina++;
					}
					r.push(`为了 ${his2} 部分， ${lover.slaveName}<span class="devotion inc">享受</span>拥有一个如此感兴趣的爱人所带来的好处${his2} 垃圾。`);
					slave.devotion++;
					lover.devotion++;
				} else if (lover.dick > 3) {
					r.push(`${slave.slaveName} <span class="devotion inc">当然不介意</span>能稳定地享用如此漂亮的大家伙。就${his2}而言，${lover.slaveName} <span class="devotion inc">喜欢</span>有一个觉得${his2}阴茎很诱人的情人。`);
					slave.devotion++;
					lover.devotion++;
				}
			}
			if (slave.energy <= 90) {
				if (lover.energy > 95) {
					r.push(`${lover.slaveName} 是如此沉迷性爱，以至于 ${he2} 拖着 ${slave.slaveName} 一起${him2}在他们热情的性生活中，<span class="libido inc">慢慢地改善${his} 性欲。</span>`);
					slave.energy += 3;
				} else if (lover.fetish === slave.fetish && lover.fetish !== Fetish.NONE) {
					r.push(`${lover.slaveName}和 ${slave.slaveName} 如此享受分享自己的性癖，以至于 <span class="libido inc">improves their sex drives</span> 与他们的性癖强度成正比。`);
					slave.energy += 1 + Math.trunc(slave.fetishStrength / 30);
				} else if (slave.attrXX > 65 && (lover.vagina > -1 || (lover.face > 0 && lover.faceShape !== FaceShape.MASC))) {
					r.push(`${slave.slaveName}被${lover.slaveName}深深吸引，他们令人满足的性关系<span class="libido inc">逐渐提升了${slave.slaveName}的性欲。</span>`);
					slave.energy++;
				} else if (slave.attrXY > 65 && lover.dick > 0) {
					r.push(`${slave.slaveName}享受${lover.slaveName}和${his2}的阴茎，他们令人满足的性关系<span class="libido inc">逐渐提升了${slave.slaveName}的性欲。</span>`);
					slave.energy++;
				}
			}
			if (slave.attrXX <= 95 && random(1, 100) < (slave.relationship * 5) && (lover.vagina > -1 || lover.faceShape !== FaceShape.MASC)) {
				if (slave.attrKnown === 1) { // just because you don't 知道这件事't mean it's not happening.
					r.push(`在与一位女性化的恋人相处中感到安心之后, ${slave.slaveName}开始对女性产生<span class="positive">更多的吸引力.</span>`);
				}
				slave.attrXX += 2;
			}
			if (slave.attrXY <= 95 && random(1, 100) < (slave.relationship * 5) && canAchieveErection(lover)) {
				if (slave.attrKnown === 1) {
					r.push(`在与一位有阴茎的恋人变得亲密之后, ${slave.slaveName}开始对男性产生<span class="positive">更多的吸引力.</span>`);
				}
				slave.attrXY += 2;
			}
			if (lover.fetish !== Fetish.NONE && lover.fetish !== Fetish.MINDBROKEN && slave.fetishStrength <= 95 && lover.fetish !== slave.fetish && fetishChangeChance(slave) > Math.max(0, (random(0, 100) - (slave.relationship * 5)))) {
				switch (lover.fetish) {
					case Fetish.BOOBS:
						r.push(`在经历了 ${lover.slaveName}'对乳房的喜爱，无论是${his2}自己的还是${slave.slaveName}的's, ${slave.slaveName} 幸福地加入 ${him2} 作为 <span class="fetish gain">boob 狂热者.</span>`);
						slave.fetish = Fetish.BOOBS;
						slave.fetishKnown = 1;
						slave.fetishStrength = 65;
						break;
					case Fetish.BUTTSLUT:
						r.push(`${lover.slaveName}恳求${slave.slaveName}操${his2}的屁股太多次，以至于${slave.slaveName}重新考虑${his}对肛交的立场。${He}变得和${lover.slaveName}一样是个<span class="fetish gain">肛交荡妇</span>。`);
						slave.fetish = Fetish.BUTTSLUT;
						slave.fetishKnown = 1;
						slave.fetishStrength = 65;
						break;
					case Fetish.CUMSLUT:
						r.push(`在与${lover.slaveName}一起口交足够多次后，${slave.slaveName}形成了${his}自己的<span class="fetish gain">口欲固着</span>。`);
						slave.fetish = Fetish.CUMSLUT;
						slave.fetishKnown = 1;
						slave.fetishStrength = 65;
						break;
					case Fetish.SUBMISSIVE:
						if (slave.fetish !== Fetish.DOM) {
							r.push(`${lover.slaveName}恳求${slave.slaveName}支配${him2}太多次，以至于${slave.slaveName}习惯了支配，并发现${he}喜欢这样。${He}成了奴隶所能成为的<span class="fetish gain">性支配者</span>。`);
							slave.fetish = Fetish.DOM;
							slave.fetishKnown = 1;
							slave.fetishStrength = 65;
						}
						break;
					case Fetish.DOM:
						if (slave.fetish !== Fetish.SUBMISSIVE) {
							r.push(`${lover.slaveName}持有 ${slave.slaveName} down and fucks ${him} 太多次了 ${slave.slaveName} 开始因被使用而产生快感。 ${He}成为真正的<span class="fetish gain">性服从者</span>，并爱着${lover.slaveName} 因为支配而更加 ${him}.`);
							slave.fetish = Fetish.SUBMISSIVE;
							slave.fetishKnown = 1;
							slave.fetishStrength = 65;
						}
						break;
					case Fetish.MASOCHIST:
						if (slave.fetish !== Fetish.SADIST) {
							r.push(`${lover.slaveName}恳求${slave.slaveName}伤害${him2}太多次，以至于${slave.slaveName}习惯了施虐，并发现${he}喜欢这样。${He}成了奴隶所能成为的<span class="fetish gain">性施虐者</span>。`);
							slave.fetish = Fetish.SADIST;
							slave.fetishKnown = 1;
							slave.fetishStrength = 65;
						}
						break;
					case Fetish.SADIST:
						if (slave.fetish !== Fetish.MASOCHIST) {
							r.push(`${lover.slaveName} 击打 ${slave.slaveName} 在性行为中如此频繁地 ${slave.slaveName} 开始因被殴打而产生快感。 ${He} 使 <span class="fetish gain">受虐狂</span> 成为现实，并且越发喜爱 ${lover.slaveName} 越发喜欢虐待 ${him}.`);
							slave.fetish = Fetish.MASOCHIST;
							slave.fetishKnown = 1;
							slave.fetishStrength = 65;
						}
						break;
					case Fetish.HUMILIATION:
						r.push(`${lover.slaveName} 哀求 ${slave.slaveName} 去羞辱 ${him2} 性行为如此频繁地 ${slave.slaveName} 忍不住对所有的公开性行为感到羞耻, ${himself}. ${He} 从 <span class="fetish gain">羞辱</span> 中获得快感 ${lover.slaveName}.`);
						slave.fetish = Fetish.HUMILIATION;
						slave.fetishKnown = 1;
						slave.fetishStrength = 65;
						break;
					case Fetish.PREGNANCY:
						r.push(`${lover.slaveName} 分享 ${his2} 与……怀孕生子的希望和梦想 ${slave.slaveName} 一直，而且 ${slave.slaveName} 不得不感到`);
						if (isFertile(slave, true) && isFertile(lover, true)) {
							r.push(`${his}的<span class="fetish gain">生物钟</span>与${lover.slaveName}的同步滴答。`);
						} else if (lover.pregKnown === 1 && isFertile(slave, true)) {
							r.push(`像${lover.slaveName}一样的<span class="fetish gain">怀孕需求</span>。`);
						} else {
							r.push(`和<span class="fetish gain">同样的执念</span> as ${lover.slaveName}.`);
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
					r.push(`年纪更大，更有经验，且`);
					if (lover.skill.oral > slave.skill.oral) {
						r.push(`比...更擅长口交${he} 是。他们是非常好的奴隶，以至于高级 ${girl2} 担任后辈的导师，提升了 ${his} 口交技巧。`);
						r.push(slaveSkillIncrease('oral', slave, 5));
					} else if (lover.skill.penetrative > slave.skill.penetrative && canPenetrate(slave) && (lover.vagina > 0 || lover.anus > 0)) {
						if (canPenetrate(lover)) {
							r.push(`更好的恋人`);
						} else if (lover.dick > 0) {
							r.push(`与${his2}无法使用的阴茎更合得来`);
						} else if (lover.clit >= 3) {
							r.push(`与${his2}阴蒂更合得来`);
						} else {
							r.push(`更适合使用 strapon`);
						}
						r.push(`比 ${he}`);
						if (canPenetrate(lover)) {
							r.push(`is,`);
						} else {
							r.push(`与${his}阴茎更合得来`);
						}
						r.push(`而且他们是如此优秀的奴隶，以至于资深者 ${girl2} 担任后辈的导师，提升了 ${his} 插入技巧。`);
						r.push(slaveSkillIncrease('penetrative', slave, 5));
					} else if (lover.skill.vaginal > slave.skill.vaginal && slave.vagina > 0 && lover.vagina > 0) {
						if (lover.vagina > 0) {
							r.push(`更好的恋人`);
						} else {
							r.push(`与处女阴道更合得来`);
						}
						r.push(`than ${he}`);
						if (slave.vagina > 0) {
							r.push(`没有一个`);
						} else {
							r.push(`is,`);
						}
						r.push(`而且他们是如此优秀的奴隶，以至于资深者 ${girl2} 担任后辈的导师，提升了 ${his} 阴道技巧。`);
						r.push(slaveSkillIncrease('vaginal', slave, 5));
					} else if (lover.skill.anal > slave.skill.anal) {
						r.push(`更擅长`);
						if (lover.anus > 0) {
							r.push(`正在做肛交`);
						} else {
							r.push(`使用 ${his2} 的臀部`);
						}
						r.push(`than ${he} 是，而且他们是如此优秀的奴隶，以至于资深者 ${girl2} 担任后辈的导师，提升了 ${his} 肛交技巧。`);
						r.push(slaveSkillIncrease('anal', slave, 5));
					} else if (lover.trust > slave.trust) {
						r.push(`比...更听话的奴隶${he} 是，而且他们是如此顺从的奴隶，以至于资深者 ${girl2} 担任后辈的导师, <span class="trust inc">提升 ${his} 信任.</span>`);
						slave.trust += 5;
					} else {
						r.push(`a more devoted slave than ${he} is; 既然他们是如此顺从的奴隶，那位年长的 ${girl2}担任后辈的导师，<span class="devotion inc">teaching ${him}以更好地为您服务。</span>`);
						slave.devotion += 2;
					}
				}
			}
		} else { // lovers not allowed to have sex...that's just mean
			r.push(`${He}'感到<span class="devotion dec">沮丧，</span>在性和精神两方面都是如此，因为${he}'s not allowed to fuck ${lover.slaveName}`);
			slave.devotion -= 2;
			if (disobedience(slave) + 5 > random(0, 100)) {
				r.push(`并试图违抗你的规则，<span class="trust dec">招致严厉惩罚。</span>`);
				slave.trust -= 3;
			} else {
				r.push(`但<span class="trust inc">相信</span>你最清楚。`);
				slave.trust++;
			}
			if (slave.relationship < 5 && random(0, 100) > 90) {
				r.push(`由于缺乏性亲密，${slave.slaveName}和 ${lover.slaveName}发现自己对彼此不再那么有激情，最终分手，成为<span class="relationship dec">仅仅朋友。</span> 他们都<span class="devotion dec">深深后悔</span>失去了那份火花。`);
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
					r.push(`${slave.slaveName}<span class="trust dec">痛苦地意识到</span>${his} 孩子 ${toSentence(worriedAboutChildren.map(s => s.slaveName))} 也是你的奴隶，如果其中任何一个惹怒了你，他们可能会受苦，并且 <span class="devotion inc">does ${his} 最佳</span>来保护他们。`);
				} else if (worriedAboutChildren.length > 0) {
					const {him2} = getPronouns(worriedAboutChildren[0]).appendSuffix("2");
					r.push(`${slave.slaveName} is <span class="trust dec">agonizingly aware</span> that ${his} 孩子 ${worriedAboutChildren[0].slaveName} 也是你的奴隶，如果他们两个中的任何一个惹怒了你，可能会受苦，并且 <span class="devotion inc">does ${his} 保护</span>的最佳方式${him2}.`);
				}
				if (worriedAboutChildren.length > overwhelmed) {
					r.push(`${He} 有太多孩子要操心，以至于 ${he} 被恐惧淹没并 <span class="trust inc">被迫信任你.</span>`);
				}
				let singleRelative = singleRelativeInMap(worriedAboutRelatives);
				if (singleRelative) {
					r.push(`${slave.slaveName} 是 <span class="trust dec">痛苦地意识到</span>${his} ${relativeTerm(slave, singleRelative)} ${singleRelative.slaveName} 也是你的奴隶，如果她们二人中任何一个惹你不快，就可能受苦，而且 <span class="devotion inc">tries to obey</span> as best ${he} 能。`);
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
					r.push(`${slave.slaveName}知道 ${his} ${relativeTerm(slave, singleRelative)} ${singleRelative.slaveName} 喜欢做你的性奴，而且 <span class="devotion inc">happy</span> for ${him2}.`);
				} else if (devotedRelatives.size > 0) {
					const groups = relativeMapToGroupArray(devotedRelatives);
					r.push(`${slave.slaveName} knows that ${toSentence(groups)} ${devotedRelatives.size === 2 ? `both` : `all`} 喜欢做你的性奴，而且 <span class="devotion inc">happy</span> for them.`);
				}
				if (relativeMapTotalSize(devotedRelatives) > overwhelmed) {
					r.push(`${He} 有这么多喜欢当你的奴隶的亲戚，以至于 ${he} 有时会因喜悦而感到不知所措，并且 <span class="devotion dec">忽视${his} 职责。</span>`);
				}
				singleRelative = singleRelativeInMap(obedientRelatives);
				if (singleRelative) {
					const {he2} = getPronouns(singleRelative).appendSuffix('2');
					r.push(`${slave.slaveName} knows that ${his} ${relativeTerm(slave, singleRelative)} ${singleRelative.slaveName} 是个顺从的性奴隶，并希望 ${he2}将避免惩罚。`);
				} else if (obedientRelatives.size > 0) {
					const groups = relativeMapToGroupArray(obedientRelatives);
					r.push(`${slave.slaveName} knows that ${toSentence(groups)} 都是顺从的性奴隶，并希望他们能避免惩罚。`);
				}
				if (relativeMapTotalSize(obedientRelatives) > overwhelmed) {
					r.push(`${He} 有如此多顺从的亲戚，以至于 ${he} 有时会忘记其中的一些人。`);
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
					r.push(`${He} 有太多憎恨成为你的性奴的亲戚，以至于 ${he}感到恐惧并<span class="trust inc">只能信任你来照顾他们。</span>`);
				}
			}
		}
	}
};
