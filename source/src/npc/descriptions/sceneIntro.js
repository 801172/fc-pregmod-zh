// cSpell:ignore cybering

/**
 * @param {FC.SlaveState} slave
 * @param {DescType} descType
 * @param {boolean} links
 * @returns {Array<string|HTMLElement>}
 */
App.Desc.sceneIntro = function(slave, descType, links) {
	let fcs = App.Entity.facilities;
	/** @type {Array<string|HTMLElement>} */
	const r = [];
	const {he, him, his, He, His, himself, wife} = getPronouns(slave);
	const relTarget = slave.relationship > 0 ? getSlave(slave.relationshipTarget) : null;

	if (descType === DescType.EVENT) {
		r.push(`${He} 目前正参与一项事件，但仍被分配到${slave.assignment}。`);
		if (slave.assignment === Job.SUBORDINATE) {
			let lsd = getSlave(slave.subTarget);
			if (lsd) {
				r.push(`${He} 被命令去侍奉`, App.UI.DOM.makeElement("span", slaveReference(lsd), ["slave", "name", "simple"]), `specifically.`);
			}
		}
	} else if (descType !== DescType.MARKET) {
		r.push(inspectionIntro());
		if (slave.sentence > 0) {
			r.push(sentence());
		}
		if (slave.fuckdoll === 0) {
			if (slave.voice !== 0) {
				r.push(voice());
			}
		}
		r.push(...relationship());
		if (slave.fuckdoll === 0) {
			r.push(sleepLoc());
		}
	}
	return r;

	/**
	 * Builds the intro sentence for an inspection (how the slave comes to you, assignment context).
	 * @returns {string}
	 */
	function inspectionIntro() {
		const r = [];
		if (slave.fuckdoll > 0) {
			r.push(`你命令另一个奴隶把${him}带到你的书桌前，以便你检查${him}。`);
		} else if ((slave.assignment === Job.DAIRY) && (V.dairyRestraintsSetting > 1)) {
			r.push(`你俯身到${V.dairyName}处，查看${his}起伏的身体。`);
		} else if (slave.assignment === Job.AGENT) {
			const arc = V.arcologies.find(a => a.leaderID === slave.ID);
			r.push(`你打电话给${arc ? arc.name : `${his} current location`}, and ${he} instantly appears on camera.`);
		} else {
			r.push(`${He} 来到你面前接受检查`);
			switch (slave.assignment) {
				case Job.WHORE:
				case Job.BROTHEL:
					r.push(`between customers.`);
					break;
				case Job.PUBLIC:
					r.push(`从${he}公开提供${himself}的地方。`);
					break;
				case Job.CLUB:
					r.push(`从${he}在${V.clubName}里跳舞的位置。`);
					break;
				case Job.GLORYHOLE:
					r.push(`直接从 glory hole 的禁闭中出来。`);
					break;
				case Job.ARCADE:
					r.push(`刚从${V.arcadeName}的禁闭中出来。`);
					break;
				case Job.MILKED:
				case Job.DAIRY:
					r.push(`between milkings.`);
					break;
				case Job.FARMYARD:
					r.push(`从${he}照料庄稼和牲畜的地方。`);
					break;
				case Job.REST:
					r.push(`从${he}原先休息的地方。`);
					break;
				case Job.NURSERY:
					r.push(`从${he}原来所在的位置`);
					if (V.nurseryChildren === 1) {
						r.push(`照顾孩子。`);
					} else if (V.nurseryChildren > 0) {
						r.push(`照顾孩子。`);
					} else {
						r.push(`保持${V.nurseryName}干净。`);
					}
					break;
				case Job.FUCKTOY:
					r.push(`从${he}向你献上${himself}的位置。`);
					break;
				case Job.MASTERSUITE:
					r.push(`from ${V.masterSuiteName}.`);
					break;
				case Job.SUBORDINATE:
					if (slave.subTarget === -1) {
						r.push(`来自${he}在${his}最近一次造人之后休息的地方。`);
					} else {
						r.push(`刚结束为另一名奴隶的口交服务。`);
					}
					break;
				case Job.HOUSE:
				case Job.QUARTER:
					r.push(`刚从给另一个奴隶洗澡回来。`);
					break;
				case Job.TEACHER:
					r.push(`在奴隶训练合同之间。`);
					break;
				case Job.SCHOOL:
				case Job.CLASSES:
					r.push(`between classes.`);
					break;
				case Job.CONFINEMENT:
					r.push(`刚从${his}的禁闭中出来。`);
					break;
				case Job.CELLBLOCK:
					r.push(`直接从 ${fcs.cellblock.name} 的 ${his} 牢房里出来。`);
					break;
				case Job.BODYGUARD:
					r.push(`armed and alert.`);
					break;
				case Job.RECRUITER:
					if (V.recruiterTarget !== "other arcologies") {
						r.push(`在 ${he} 与一名潜在新兵结束网聊之后。`);
					} else if (V.arcologies[0].influenceTarget === -1) {
						r.push(`立刻，因为你尚未决定以哪座拱顶城市作为文化影响的目标，这让 ${him} 无事可做。`);
					} else {
						const arc = V.arcologies.find(a => a.direction === V.arcologies[0].influenceTarget);
						r.push(`来自${he}在${his}最近一次去${arc ? arc.name : "a nearby arcology"}、令人精疲力竭的性爱探访后休息的地方。`);
					}
					break;
				case Job.HEADGIRL:
					r.push(`其他奴隶的最新情况已准备好供你审阅。`);
					break;
				default:
					r.push(`以${he}最快的速度。${He}被指派给${slave.assignment}。`);
			}
		}
		return r.join(" ");
	}

	/**
	 * Builds description of remaining sentence/work-assignment duration.
	 * @returns {string}
	 */
	function sentence() {
		const r = [];

		if (slave.assignment === Job.GLORYHOLE) {
			r.push(`${His} 刑期还有`);
			if (slave.sentence > 1) {
				r.push(`${slave.sentence} weeks.`);
			} else {
				r.push(`week.`);
			}
		} else {
			r.push(`${His} 的工作任务还将持续`);
			if (slave.sentence > 1) {
				r.push(`${slave.sentence} weeks.`);
			} else {
				r.push(`week.`);
			}
		}

		return r.join(" ");
	}

	/**
	 * Builds description of the slave's voice and speech rules.
	 * @returns {string}
	 */
	function voice() {
		const r = [];

		if (slave.rules.speech === "restrictive") {
			r.push(`${He} 除非被问话否则不允许说话，但被允许时, ${he} speaks in a`);
		} else {
			r.push(`${He} 被允许提问，以及何时 ${he} speaks, ${he} does so in a`);
		}
		if (slave.voice === 1) {
			if (slave.voiceImplant < 0) {
				r.push(`ridiculously deep, gravelly voice.`);
			} else {
				r.push(`deep, unfeminine voice.`);
			}
		} else if (slave.voice === 2) {
			if (slave.voiceImplant !== 0) {
				r.push(`slightly artificial feminine voice.`);
			} else {
				r.push(`pretty, feminine voice.`);
			}
		} else if (slave.voice === 3) {
			if (slave.voiceImplant > 0) {
				r.push(`ridiculously high, bubblegum voice.`);
			} else {
				r.push(`high, girly voice.`);
			}
		}

		if (canTalk(slave, false)) {
			r.push(App.Desc.accent(slave));
		}

		return r.join(" ");
	}

	/**
	 * Builds relationship status text (married, emotional slut, friends/lover with target, rules).
	 * @returns {Array<string|HTMLElement>}
	 */
	function relationship() {
		/** @type {Array<string|HTMLElement>} */
		const r = [];

		if (slave.relationship === -3) {
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`${He} is <span class="relationship">married to you,</span> not that it matters to ${his} broken mind; to ${him}, ${he} is a slave, nothing more.`);
			} else if (slave.devotion + slave.trust >= 175) {
				r.push(`${He} is <span class="relationship">happily married to you,</span> though of course ${he} is still your slave; 尽管是充满爱意且忠诚的。`);
			} else if (slave.devotion < -20 && slave.trust > 20) {
				r.push(`${He} is <span class="relationship">reluctantly married to you,</span> though of course ${he} is still your slave.`);
			} else if (slave.devotion < -20) {
				r.push(`${He} is <span class="relationship">forcibly married to you,</span> though of course ${he} is still your slave.`);
			} else {
				r.push(`${He} is <span class="relationship">married to you,</span> though of course ${he} is still your slave.`);
			}
		} else if (slave.relationship === -1) {
			r.push(`${He} is an <span class="relationship">emotional slut,</span> 乐于保持正式单身，并可自由地平等对待每个人。`);
		} else if (slave.relationship === -2) {
			r.push(`${He} is <span class="relationship">emotionally bound to you;</span> ${his} 对你的感情堪比健康、充满爱意的恋爱关系中的感情。`);
		} else if (slave.relationship !== 0 && relTarget) {
			r.push(`${He} is`);
			// TODO: update this with the new relationship rules
			if (slave.relationship <= 1) {
				r.push(slaveRelationshipSpan(`friends with `, slaveReference(relTarget), `;`), `the rules`);
				if (slave.rules.relationship !== "restrictive") {
					r.push(`encourage`);
				} else {
					r.push(`discourage`);
				}
				r.push(`their relationship.`);
			} else if (slave.relationship <= 2) {
				r.push(slaveRelationshipSpan(`best friends with `, slaveReference(relTarget), `;`), `the rules`);
				if (slave.rules.relationship !== "restrictive") {
					r.push(`encourage`);
				} else {
					r.push(`discourage`);
				}
				r.push(`their close relationship.`);
			} else if (slave.relationship <= 3) {
				r.push(slaveRelationshipSpan(slaveReference(relTarget), `'s friend with benefits;`), `the rules`);
				if (slave.rules.relationship === "permissive") {
					r.push(`encourage`);
				} else {
					r.push(`discourage`);
				}
				r.push(`their sexual relationship.`);
			} else if (slave.relationship <= 4) {
				r.push(slaveRelationshipSpan(slaveReference(relTarget), `'s lover;`), `the rules`);
				if (slave.rules.relationship === "permissive") {
					r.push(`encourage`);
				} else {
					r.push(`discourage`);
				}
				r.push(`their passionate relationship.`);
			} else if (slave.relationship > 4) {
				r.push(slaveRelationshipSpan(slaveReference(relTarget), `'s slave ${wife};`), `the rules`);
				if (slave.rules.relationship === "permissive") {
					r.push(`encourage`);
				} else {
					r.push(`discourage`);
				}
				r.push(`marital bliss.`);
			}
		} else if (slave.fuckdoll === 0) {
			if (slave.rules.relationship === "restrictive") {
				r.push(`The rules forbid ${him} 自由地与其他奴隶交往。`);
			} else if (slave.career === "a Futanari Sister") {
				r.push(`The rules encourage ${him} 与其他奴隶建立友谊，但 ${he} seems disinclined to do so. ${He}'s 既对他们友好，又在允许时热切地与他们发生性关系，但 ${he} 内心深处似乎在等待着某个人。`);
			} else if (slave.rules.relationship === "just friends") {
				r.push(`The rules encourage ${him} 与其他奴隶建立友谊。`);
			} else {
				r.push(`The rules encourage ${him} 与其他奴隶建立关系。`);
			}
		}

		return r;
	}

	/**
	 * @param {Array<string|HTMLElement>} parts
	 * @returns {HTMLSpanElement}
	 */
	function slaveRelationshipSpan(...parts) {
		const span = document.createElement("span");
		span.classList.add("si-relationship");
		span.append(...parts);
		return span;
	}

	/**
	 * Builds description of where the slave sleeps or lives.
	 * @returns {string}
	 */
	function sleepLoc() {
		const r = [];

		if (slave.ID === V.HeadGirlID && V.HGSuite === 1) {
			r.push(`${He} lives in ${his} own suite within your penthouse,`);
		} else if ((slave.ID === V.BodyguardID) && (V.dojo > 1)) {
			r.push(`${He} lives in ${his} own room within the armory,`);
		} else if ([Job.MASTERSUITE, Job.CONCUBINE].includes(slave.assignment) && V.masterSuiteUpgradeLuxury === 1) {
			r.push(`${He} sleeps with you in your bed,`);
		} else if ((slave.assignment === Job.DAIRY) && (V.dairyRestraintsSetting > 1)) {
			r.push(`${He} sleeps attached to a milking machine,`);
		} else if (slave.rules.living === "spare") {
			r.push(`${He} sleeps on a bedroll,`);
		} else if (slave.rules.living === "normal") {
			r.push(`${He} sleeps on a cot,`);
		} else if (slave.relationship >= 4 && relTarget) {
			const {wife2, girl2} = getPronouns(relTarget).appendSuffix('2');
			r.push(`${He} 有${his}自己的房间，${he}与${his}同住`);
			if (slave.relationship === 5) {
				r.push(wife2);
			} else {
				r.push(`${girl2}friend`);
			}
			r.push(`只要他们能办到，`);
		} else {
			r.push(`${He}睡在${his}自己的小房间里，`);
		}
		r.push(App.Desc.releaseDesc(slave));

		return r.join(" ");
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {string|HTMLSpanElement}
	 */
	function slaveReference(slave) {
		if (links) {
			return App.UI.DOM.referenceSlaveWithPreview(slave, SlaveFullName(slave));
		} else {
			return SlaveFullName(slave);
		}
	}
};
