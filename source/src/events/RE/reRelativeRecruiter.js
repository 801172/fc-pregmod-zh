// cSpell:ignore half-assed

App.Events.RERelativeRecruiter = class RERelativeRecruiter extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // first actor - recruiter
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.fuckdoll === 0,
				s => s.devotion > 50,
				s => s.canRecruit === 1,
				s => totalRelatives(s) === 0 || V.limitFamilies !== 1,
				s => this._chooseTargetRelative(s)
			]
		];
	}

	/** pick a target relative and store it in the event parameters
	 * @param {FC.SlaveState} slave who's doing the recruiting (should be first actor)
	 * @returns {boolean} success or failure
	 */
	_chooseTargetRelative(slave) {
		// make sure the slave has a genepool entry (everyone should)
		const gp = getGenePoolRecord(slave);
		if (!gp) {
			console.error(`Slave with ID ${slave.ID} 缺少其基因库条目。`);
			slave.canRecruit = 0;
			return false;
		}
		const choices = this._getTargetRelativeChoices(slave, gp);
		if (choices.length === 0) {
			slave.canRecruit = 0; // slave has exhausted possible relatives, can't recruit any longer
			return false;
		}
		this.params.relative = choices.random();
		return true;
	}

	/** find all eligible target relatives for a slave; one will be selected randomly (or by cheating)
	 * @param {FC.SlaveState} slave who's doing the recruiting (should be first actor)
	 * @param {ReadonlyDeep<FC.GenePoolRecord>} [gp] genepool entry for this slave, if known
	 * @returns {string[]}
	 */
	_getTargetRelativeChoices(slave, gp) {
		let recruit = [];
		if (!gp) {
			gp = getGenePoolRecord(slave);
		}

		const pushWeight = (value, weight=1) => recruit.push(...Array(weight).fill(value));

		if ((slave.mother === SID.GENERIC || (slave.mother < -999 && !(slave.mother in V.missingTable))) && V.seeDicks !== 100) {
			const momAge = getParentAgeRange(slave, false);
			if (momAge.max >= momAge.min) {
				pushWeight("mother", 3);
			}
		}
		if ((slave.father === SID.GENERIC || (slave.father < -999 && !(slave.father in V.missingTable))) && V.seeDicks !== 0) {
			const dadAge = getParentAgeRange(slave, true);
			if (dadAge.max >= dadAge.min) {
				pushWeight("father");
			}
		}

		// TODO: age should probably be checking genepool, not current state, since the child would have been born before the event slave was in your possession
		if (slave.genes === "XX" && slave.daughters < 3 && (slave.actualAge > V.minimumSlaveAge + V.fertilityAge + 1) && slave.trueVirgin !== 1) {
			if (V.seeDicks !== 100) {
				pushWeight("daughter", 2);
			}
			if (V.seeDicks !== 0) {
				pushWeight("son");
			}
		} else if (slave.genes === "XY" && slave.daughters < 3 && (slave.actualAge > V.minimumSlaveAge + V.potencyAge + 1)) {
			if (V.seeDicks !== 100) {
				pushWeight("daughter", 2);
			}
			if (V.seeDicks !== 0) {
				pushWeight("son");
			}
		}

		if (slave.sisters < 3) {
			if (slave.actualAge < V.retirementAge - 2) {
				if (V.seeDicks !== 100) {
					pushWeight("older sister", 2);
				}
				if (V.seeDicks !== 0) {
					pushWeight("older brother", 2);
				}
			}
			if (slave.actualAge > V.minimumSlaveAge + 1) {
				if (V.seeDicks !== 100) {
					pushWeight("younger sister", 2);
				}
				if (V.seeDicks !== 0) {
					pushWeight("younger brother", 2);
				}
			}
			pushWeight("twin");
		}

		return recruit;
	}

	/** returns a description for a given background
	 * @param {FC.SlaveState} slave (relative)
	 * @param {string} background
	 * @returns {string} description
	 */
	_getBackgroundDescription(slave, background) {
		const {His, he, his} = getPronouns(slave);
		const backgroundDescriptions = {
			"prostitute": `${he} was used as a prostitute by ${his} previous owner`,
			"shemale prostitute": `${he} 曾被……用作人妖妓女 ${his} previous owner`,
			"bed MILF": `${he} was used as a bed slave by ${his} MILF-loving owner`,
			"gelded servant": `${he} 被阉割并用作家仆`,
			"sex toy": `${he} 曾被……当作私人性玩具豢养 ${his} previous owner`,
			"flat toy": `${he} 被一个喜欢平胸的主人当作床奴养着`,
			"bimbo toy": `${he} 被……当作私人玩物养着 ${his} bimbo-loving owner`,
		};
		if (backgroundDescriptions[background]) {
			return `${His} listing states that ${backgroundDescriptions[background]}.`;
		}
		return ``; // twin, for example, has no specific background
	}

	/** returns the possible backgrounds for a given relative type; one will be selected randomly (or by cheating)
	 * Currently super simple (returns exactly one element) to emulate the old twine event, but may easily be expanded if more backgrounds are written
	 * @param {string} relative
	 * @returns {string[]}
	 */
	_getRelativeBackgrounds(relative) {
		let bgs = [];
		const pushWeight = (value, weight=1) => bgs.push(...Array(weight).fill(value));

		if (relative === "daughter") {
			pushWeight("prostitute");
		} else if (relative === "son") {
			pushWeight("shemale prostitute");
		} else if (relative === "mother") {
			pushWeight("bed MILF");
		} else if (relative === "father") {
			pushWeight("gelded servant");
		} else if (relative === "older sister" || relative === "older brother") {
			pushWeight("sex toy");
		} else if (relative === "younger sister") {
			pushWeight("flat toy");
		} else if (relative === "younger brother") {
			pushWeight("bimbo toy");
		} else if (relative === "twin") {
			pushWeight("twin");
		}
		return bgs;
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {He, he, his} = getPronouns(eventSlave);
		let newSlave;

		let artDiv = document.createElement("div"); // named container so we can replace it later
		App.Events.drawEventArt(artDiv, eventSlave);
		node.appendChild(artDiv);

		// re-choose the relative (a valid one was assigned during her casting, but the last slave to go through casting might not have been the one selected)
		this._chooseTargetRelative(eventSlave);
		// pick a random background for the selected relative
		this.params.background = this._getRelativeBackgrounds(this.params.relative).random();

		let that = this; // fuck JavaScript's half-assed classes
		let cost = 0; // will be filled out later

		let cheatDiv = App.UI.DOM.makeElement("div", (V.debugMode > 0 && V.debugModeEventSelection > 0) ? cheatModeSelectors() : '');
		node.appendChild(cheatDiv);

		let eventTextDiv = App.UI.DOM.makeElement("div", eventText());
		node.appendChild(eventTextDiv);

		/** produce the event text and response links. might be regenerated by changing slave selection in cheat mode
		 * @returns {DocumentFragment}
		 */
		function eventText() {
			let frag = document.createDocumentFragment();

			newSlave = makeSlave();
			cost = slaveCost(newSlave);
			const {He: He2, him: him2, his: his2, he: he2, daughter: daughter2, sister: sister2} = getPronouns(newSlave);

			const {title: Master} = getEnunciation(eventSlave);

			let t = [];
			t.push(App.UI.DOM.slaveDescriptionDialog(eventSlave));
			t.push(`请求与你面谈。${He} 是个忠诚的奴隶，你同意了，看到 ${his} 脸上困扰的表情时你很庆幸自己答应了。${He} 解释道`);
			if (!canTalk(eventSlave)) {
				t.push("with desperate gestures");
			}
			t.push(`that`);
			switch (that.params.relative) {
				case "daughter":
				case "son":
					t.push(`${he}曾有一个${daughter2}，被送去了奴隶孤儿院。${He}从其他奴隶那里听说，${his} ${daughter2}很快就要被出售了。`);
					break;
				case "mother":
				case "father":
					t.push(`${his} ${that.params.relative}可能很快就要被卖掉了。${He2}已经当了一段时间的奴隶。${He}从其他奴隶那里听说，${his} ${that.params.relative}很快就要被出售了。`);
					break;
				case "older sister":
				case "older brother":
					t.push(`${his} 的年长 ${sister2} 正在被出售。上次 ${eventSlave.slaveName} 得知 ${him2} 的消息时，${He2} 很可能已被奴役；如今 ${he} 从其他奴隶那里听说，${his} 的年长 ${sister2} 将要被卖给新主人。`);
					break;
				case "younger sister":
				case "younger brother":
					t.push(`${his} 的年幼 ${sister2} 正在被出售。上次 ${eventSlave.slaveName} 得知 ${him2} 的消息时，${He2} 很可能已被奴役；如今 ${he} 从其他奴隶那里听说，${his} 的年幼 ${sister2} 将要被卖给新主人。`);
					break;
				case "twin":
					t.push(`${he} 有一个双胞胎 ${sister2}，上次 ${eventSlave.slaveName} 得知 ${him2} 的消息时，${sister2} 仍是自由人。${He} 从其他奴隶那里听说，${his} 的双胞胎终于被奴役，很快就要被出售。`);
					break;
				default:
					throw Error(`未知的亲属类型：${that.params.relative}`);
			}

			if (!canTalk(eventSlave)) {
				t.push(`${He}急切地打手势请求允许写字。这很不寻常，但${he}看起来相当认真，于是你同意了。${He}写道，`);
			}
			t.push(Spoken(eventSlave, `“你对我一直这么好，${Master}。我敢肯定 ${he2} 看起来就像你买下我时的我。求你了，${Master}，你能像买下我一样买下 ${newSlave.slaveName} 吗？我怕 ${he2} 会落到一个残忍的主人手里。”`));
			t.push(`${He} 咬住 ${his} 的嘴唇。`);
			t.push(Spoken(eventSlave, `"而且，${Master}，我确信${he2}会学会去爱`));

			if (eventSlave.fetish === "cumslut") {
				t.push(Spoken(eventSlave, `你精液的味道`));
			} else if (eventSlave.fetish === Fetish.SUBMISSIVE) {
				t.push(Spoken(eventSlave, `submission`));
			} else if (eventSlave.fetish === "humiliation") {
				t.push(Spoken(eventSlave, `被当作肮脏的妓女对待`));
			} else if (eventSlave.fetish === "buttslut") {
				t.push(Spoken(eventSlave, `在 ${his2} 臀部插入时的感觉`));
			} else if (eventSlave.fetish === "sadist") {
				t.push(Spoken(eventSlave, `伤害你的其他奴隶`));
			} else if (eventSlave.fetish === "pregnancy" && newSlave.genes !== "XY") {
				t.push(Spoken(eventSlave, `being pregnant`));
			} else if (eventSlave.fetish === "masochist") {
				t.push(Spoken(eventSlave, `being beaten`));
			} else if (eventSlave.fetish === "dom") {
				t.push(Spoken(eventSlave, `fucking 你的其他奴隶`));
			} else if (eventSlave.energy > 95) {
				t.push(Spoken(eventSlave, `做一个好 nympho 小荡妇`));
			} else if (eventSlave.addict > 2) {
				t.push(Spoken(eventSlave, `成为一名吸毒妓女`));
			} else if (eventSlave.counter.birthsTotal > 3 && newSlave.genes !== "XY") {
				t.push(Spoken(eventSlave, `bearing children`));
			} else if (eventSlave.bellyPreg >= 50 && eventSlave.pregKnown === 1 && newSlave.genes !== "XY") {
				t.push(Spoken(eventSlave, `swelling with life`));
			} else if (eventSlave.anus > 2) {
				t.push(Spoken(eventSlave, `让${his2}的屁股被撑开`));
			} else if (eventSlave.boobsImplant > 500) {
				t.push(Spoken(eventSlave, `被变成一个 bimbo 小妓女`));
			} else if (V.PC.dick > 0 ) {
				t.push(Spoken(eventSlave, `感受你的阴茎进入${him2}`));
			} else {
				t.push(Spoken(eventSlave, `你阴道的味道`));
			}
			t.push(Spoken(eventSlave, `as much as I do.`));

			if (eventSlave.fetish === "cumslut") {
				t.push(Spoken(eventSlave, `我们可以在同一时间吹你，${Master}！然后一起分享精液！"`));
			} else if (eventSlave.fetish === Fetish.SUBMISSIVE) {
				t.push(Spoken(eventSlave, `你可以把我们两个一起用，${Master}！"`));
			} else if (eventSlave.fetish === "humiliation") {
				t.push(Spoken(eventSlave, `你可以让我们在公众场合互相发生关系，${Master}！`));
			} else if (eventSlave.fetish === "buttslut") {
				t.push(Spoken(eventSlave, `你可以在我们旁边轮流fuck我们的屁股，${Master}！`));
			} else if (eventSlave.fetish === "pregnancy" && newSlave.genes !== "XY") {
				t.push(Spoken(eventSlave, `你可以让我们俩挨着一起怀孕，${Master}！"`));
			} else if (eventSlave.fetish === "sadist") {
				t.push(Spoken(eventSlave, `我确信${he2}会乐意帮我的，${Master}！"`));
			} else if (eventSlave.fetish === "masochist") {
				t.push(Spoken(eventSlave, `你可以把我们俩都鞭打一顿，${Master}！"`));
			} else if (eventSlave.fetish === "dom") {
				t.push(Spoken(eventSlave, `我相信${he2}会乐意帮我使用其他奴隶，${Master}！"`));
			} else if (eventSlave.energy > 95) {
				t.push(Spoken(eventSlave, `我确信${he2}会喜欢三人行的，${Master}！"`));
			} else if (eventSlave.counter.birthsTotal > 3 && newSlave.genes !== "XY") {
				if (V.PC.dick !== 0) {
					t.push(Spoken(eventSlave, `我们可以比赛看谁为你怀的孩子更多，${Master}！"`));
				} else {
					t.push(Spoken(eventSlave, `我们可以比赛看谁为你怀的孩子更多，${Master}！"`));
				}
			} else if (eventSlave.bellyPreg >= 50 && eventSlave.pregKnown === 1 && newSlave.genes !== "XY") {
				t.push(Spoken(eventSlave, `我们可以并排比一比谁的肚子更大，${Master}！"`));
			} else {
				t.push(Spoken(eventSlave, `你可以和我们一起fuck，${Master}!"`));
			}

			t.push(`${He}焦急地等待你的决定。`);
			App.Events.addParagraph(frag, t);

			t = [];
			t.push(`你抬头看向${that.params.relative}。${He2}售价${cashFormat(cost)}，很划算，但你无法进一步检查${him2}，只能知道${his2}可能像${eventSlave.slaveName}。`);
			t.push(that._getBackgroundDescription(newSlave, that.params.background));
			App.Events.addParagraph(frag, t);

			App.Events.addResponses(frag, [
				new App.Events.Result(`Buy ${him2}`, buySlave),
			]);
			return frag;
		}

		/** fill in the relationship/background selectors for cheat mode
		 * @returns {DocumentFragment}
		 */
		function cheatModeSelectors() {
			const refreshCallback = (effect) => { effect(); $(cheatDiv).empty().append(cheatModeSelectors); $(eventTextDiv).empty().append(eventText); };

			let relativeTypeLinks = _.uniq(that._getTargetRelativeChoices(getSlave(that.actors[0]))).map((choice) =>
				App.UI.DOM.link(choice, refreshCallback, [() => { that.params.relative = choice; that.params.background = that._getRelativeBackgrounds(choice).random(); }])
			);
			let backgroundTypeLinks = _.uniq(that._getRelativeBackgrounds(that.params.relative)).map((choice) =>
				App.UI.DOM.link(choice, refreshCallback, [() => { that.params.background = choice; }])
			);

			let frag = document.createDocumentFragment();
			$(frag).append(
				`相对类型：<strong>${that.params.relative}</strong> `, App.UI.DOM.generateLinksStrip(relativeTypeLinks),
				"<br>",
				`背景：<strong>${that.params.background}</strong> `, App.UI.DOM.generateLinksStrip(backgroundTypeLinks)
			);
			return frag;
		}

		/** make the target relative slave
		 * @returns {FC.SlaveState}
		 */
		function makeSlave() {
			/** @param {FC.SlaveState} slave */
			function clearMods(slave) {
				slave.ageImplant = 0;
				slave.boobsImplant = 0;
				slave.boobsImplantType = "none";
				slave.buttImplant = 0;
				slave.buttImplantType = "none";
				slave.earImplant = 0;
				slave.faceImplant = 0;
				slave.hipsImplant = 0;
				slave.lipsImplant = 0;
				slave.shouldersImplant = 0;
				slave.voiceImplant = 0;
				for (const piercing in slave.piercing) {
					slave.piercing[piercing].weight = 0;
				}
				slave.piercing.genitals.smart = false;
				slave.anusTat = 0;
				slave.armsTat = 0;
				slave.backTat = 0;
				slave.bellyTat = 0;
				slave.boobsTat = 0;
				slave.buttTat = 0;
				slave.dickTat = 0;
				slave.lipsTat = 0;
				slave.legsTat = 0;
				slave.shouldersTat = 0;
				slave.stampTat = 0;
				slave.vaginaTat = 0;
				if (slave.nipples === "fuckable") {
					slave.nipples = either("cute", "inverted", "partially inverted", "puffy");
				}
			}

			function relativeOrigin() {
				switch (that.params.relative) {
					case "mother":
					case "father":
						return "$He是由$his的孩子招募为您效力的。";
					case "son":
					case "daughter":
						return "$He是由$his的父母招募为您效力的。";
					case "younger brother":
					case "younger sister":
						return "$He是被$his年长的兄弟姐妹招募来为你效力的。";
					case "older brother":
					case "older sister":
						return "$He是被$his年幼的兄弟姐妹招募来为你效力的。";
					case "twin":
						return "$He是由$his的双胞胎招募为您效力的。";
				}
				throw Error(`未知的亲属类型：${that.params.relative}`);
			}

			/** @param {FC.SlaveState} slave */
			function applyBackground(slave) {
				function applyProstitute() { // assumes XX
					slave.boobsImplant = 600;
					slave.boobsImplantType = "normal";
					slave.boobs += slave.boobsImplant;
					slave.boobShape = "normal";
					slave.skill.oral += random(30, 50);
					slave.skill.vaginal += random(30, 50);
					slave.skill.anal += random(30, 50);
					slave.skill.entertainment += random(0, 20);
					slave.skill.whoring += random(30, 50);
					slave.piercing.nipple.weight = 1;
					slave.piercing.lips.weight = 1;
					slave.piercing.tongue.weight = 1;
					slave.piercing.vagina.weight = 1;
					slave.piercing.ear.weight = 1;
					slave.makeup = 1;
					slave.nails = 4;
					slave.hStyle = either("luxurious", "neat", "tails", "up");
					slave.stampTat = "advertisements";
				}

				function applyShemaleWhore() { // assumes XY
					slave.vagina = random(1, 2);
					slave.boobsImplant = 600;
					slave.boobsImplantType = "normal";
					slave.boobs += slave.boobsImplant;
					slave.boobShape = "normal";
					slave.skill.oral += random(30, 50);
					slave.skill.vaginal += random(30, 50);
					slave.skill.anal += random(30, 50);
					slave.skill.entertainment += random(0, 20);
					slave.skill.whoring += random(30, 50);
					slave.lips = random(60, 90);
					slave.lipsImplant = 40;
					slave.piercing.lips.weight = 1;
					slave.piercing.tongue.weight = 1;
					slave.piercing.vagina.weight = 1;
					slave.piercing.ear.weight = 1;
					slave.makeup = 1;
					slave.nails = 4;
					slave.hStyle = "tails";
					slave.stampTat = "advertisements";
				}

				function applyBedMILF() { // assumes XX
					slave.anus = 1;
					slave.vagina = 3;
					slave.weight = random(30, 135);
					slave.muscles = random(0, 15);
					slave.skill.oral = 15;
					slave.skill.vaginal = 30;
					slave.skill.anal = 15;
					slave.skill.entertainment = 10;
					slave.skill.whoring = 10;
					slave.boobs = (random(12, 20)*100);
					slave.butt = random(4, 6);
					slave.boobShape = "saggy";
					slave.lactation = 1;
					slave.lactationDuration = 2;
					slave.markings = "birthmark";
					slave.hLength = random(50, 100);
					slave.hStyle = either("bun", "luxurious", "neat", "up");
					slave.voice = 2;
					if (V.seePreg !== 0 && random(1, 5) === 1) {
						let setPreg = false;
						if (slave.ovaryAge < 47) {
							setPreg = true;
						} else if (slave.physicalAge < 70 && random(1, 5) === 1) {
							setPreg = true;
							slave.ovaryAge = 46;
						}
						if (setPreg) {
							slave.preg = random(5, 39);
							slave.pregType = 1;
							slave.pregSource = SID.GENERIC;
							slave.pregWeek = slave.preg;
							SetBellySize(slave);
							discoverPregnancy(slave);
						}
					}
					slave.counter.birthsTotal = 5;
					slave.bellySag = 4;
					slave.bellySagPreg = 4;
					slave.energy = 65;
					slave.bellyTat = "a heart";
				}

				function applyGeldedServant() { // assumes XY
					slave.anus = 2;
					slave.weight = random(70, 180);
					slave.skill.oral = 35;
					slave.skill.anal = 75;
					slave.hLength = random(10, 20);
					slave.hStyle = either("buzzcut", "neat", "trimmed");
					slave.voice = 1;
					slave.energy = 0;
					slave.balls = 0;
				}

				function applySexToy() { // either sex
					slave.piercing.tongue.weight = 1;
					slave.makeup = 1;
					if (slave.balls.isBetween(0, 4)) {
						slave.balls = 4;
						slave.scrotum = slave.balls;
					}
					if (slave.dick.isBetween(0, 5)) {
						slave.dick = 5;
						slave.foreskin = slave.dick;
						slave.skill.penetrative += jsRandom(0, 30);
					}
					if (slave.vagina > -1) {
						slave.vagina = 2;
					}
				}

				function applyFlatToy() { // either sex
					slave.boobs = Math.min(slave.boobs, (random(1, 4)*100));
					slave.butt = random(1, 2);
					// @ts-expect-error Type 'number' is not assignable to type ...
					slave.hips = random(-2, 0);
					// @ts-expect-error Type 'number' is not assignable to type ...
					slave.shoulders = random(-2, 0);
					slave.skill.entertainment += random(0, 20);
					if (slave.vagina > -1) {
						slave.anus = 0;
						slave.vagina = 1;
					} else {
						slave.anus = 1;
					}
				}

				function applyBimboToy() { // either sex
					slave.boobsImplant = (random(20, 40)*100);
					slave.boobsImplantType = "string";
					slave.boobs += slave.boobsImplant;
					if (slave.boobsImplant / slave.boobs >= 0.90) {
						slave.boobShape = "spherical";
						slave.nipples = "flat";
					} else {
						slave.boobShape = "normal";
					}
					slave.buttImplant = random(5, 7);
					slave.buttImplantType = "string";
					slave.butt += slave.buttImplant;
					slave.lipsImplant = random(60, 80);
					slave.lips = Math.clamp(slave.lips + slave.lipsImplant, 0, 100);
					slave.piercing.nipple.weight = 2;
					if (slave.vagina > -1) {
						slave.vagina = 3;
					}
					slave.anus = 3;
					slave.makeup = 3;
					slave.nails = 5;
					slave.skill.anal = 70;
					slave.skill.oral = 70;
					slave.skill.whoring = 100;
					slave.energy = 100;
					slave.skill.entertainment += random(0, 20);
				}

				function applyTwin() {
					// no changes for this case
				}

				const backgroundDispatch = {
					"prostitute": applyProstitute,
					"shemale prostitute": applyShemaleWhore,
					"bed MILF": applyBedMILF,
					"gelded servant": applyGeldedServant,
					"sex toy": applySexToy,
					"flat toy": applyFlatToy,
					"bimbo toy": applyBimboToy,
					"twin": applyTwin
				};
				backgroundDispatch[that.params.background]();
			}

			/** @param {FC.SlaveState} slave */
			function applyCommon(slave) {
				slave.devotion = random(25, 45);
				slave.trust = random(-15, 15);
				slave.oldDevotion = slave.devotion;
				slave.oldTrust = slave.trust;
				configureLimbs(slave, "all", 1, true);
				slave.career = "a slave";
				setHealth(slave, jsRandom(20, 40));
				slave.skill.combat = 0;
				slave.addict = 0;
				slave.chem = 0;
				slave.weekAcquired = V.week;
				randomizeAttraction(slave); // already randomized by generateRelatedSlave, but energy might have changed, so do it again
			}

			/** @param {FC.SlaveState} slave - record cloned from genepool */
			function updateGPRecordAgeFromEventSlave(slave) {
				// recruitable slave is carrying cloned age data from the original recruitment (since genepool records don't age)
				// we need to update the age based on the "live" copy of the event slave, otherwise we won't get age gaps right
				const elapsedSinceRecruitment = eventSlave.actualAge - slave.actualAge;
				for (let i = 0; i < elapsedSinceRecruitment; ++i) {
					ageSlave(slave);
				}

				// copy updated birthweek (really "weeks until birthday") too, so birthdays and twins work right
				slave.birthWeek = eventSlave.birthWeek;
			}

			const origSlave = baseSlave();
			const genepoolRec = getGenePoolRecord(that.actors[0]);
			deepAssign(origSlave, genepoolRec);
			updateGPRecordAgeFromEventSlave(origSlave);
			generatePronouns(origSlave);

			const newSlave = generateRelatedSlave(origSlave, that.params.relative);
			clearMods(newSlave);
			newSlave.origin = relativeOrigin();
			applyBackground(newSlave);
			if (that.params.relative === "mother") {
				newSlave.counter.birthsTotal += getSlaves().asArray().reduce((acc, cur) => acc + (sameDad(eventSlave, cur) ? 1 : 0), 0);
			}
			applyCommon(newSlave);
			return newSlave;
		}

		/** we need to record any new parent information for existing slaves into the genepool as well as directly into the slave in question
		 * @param {FC.SlaveState} slave
		 * @param {object} parentIDs
		 * @param {number} [parentIDs.mother]
		 * @param {number} [parentIDs.father]
		 */
		function setUnknownParents(slave, parentIDs = {}) {
			const gp = isInGenePool(slave) ? getGenePoolRecordWriteMode(slave) : undefined;

			if (parentIDs.mother) {
				slave.mother = parentIDs.mother;
				if (gp) {
					gp.mother = parentIDs.mother;
				}
			}
			if (parentIDs.father) {
				slave.father = parentIDs.father;
				if (gp) {
					gp.father = parentIDs.father;
				}
			}
		}

		function buySlave() {
			// kill the cheat div (no going back now!)
			$(cheatDiv).empty();

			// the new slave is already set up to be related to the existing slave, but we're responsible for making sure the existing slave (and any others in our stable) gets *their* relatives set correctly
			switch (that.params.relative) {
				case "mother": {
					setUnknownParents(eventSlave, {mother: newSlave.ID} );
					for (const slave of getSlaves().values()) {
						if (sameDad(eventSlave, slave)) {
							setUnknownParents(slave, {mother: newSlave.ID} );
						}
					}
					break;
				}
				case "father": {
					setUnknownParents(eventSlave, {father: newSlave.ID} );
					for (const slave of getSlaves().values()) {
						if (sameMom(eventSlave, slave)) {
							setUnknownParents(slave, {father: newSlave.ID} );
						}
					}
					break;
				}
				case "older sister":
				case "younger sister":
				case "older brother":
				case "younger brother":
				case "twin": { // siblings
					if (eventSlave.father === SID.GENERIC && eventSlave.mother === SID.GENERIC) {
						setMissingParents(eventSlave);
						setUnknownParents(newSlave, {mother: eventSlave.mother, father: eventSlave.father});
					} else if (eventSlave.father === SID.GENERIC) {
						setMissingParents(eventSlave);
						setUnknownParents(newSlave, {father: eventSlave.father});
						for (const slave of getSlaves().values()) {
							if (sameMom(eventSlave, slave)) {
								setUnknownParents(slave, {father: eventSlave.father});
							}
						}
					} else if (eventSlave.mother === SID.GENERIC) {
						setMissingParents(eventSlave);
						setUnknownParents(newSlave, {mother: eventSlave.mother});
						for (const slave of getSlaves().values()) {
							if (sameDad(eventSlave, slave)) {
								setUnknownParents(slave, {mother: eventSlave.mother});
							}
						}
					}
					break;
				}
				case "son":
				case "daughter":
					if (newSlave.mother === eventSlave.ID) { // no equivalent for fathers
						eventSlave.counter.birthsTotal += 1;
					}
					break;
			}

			cashX(forceNeg(cost), "slaveTransfer", newSlave);

			// replace slave art
			$(artDiv).empty();
			App.Events.drawEventArt(artDiv, [newSlave, eventSlave]);

			const {he: he2} = getPronouns(newSlave);

			let elements = [];
			elements.push(`你迅速利落地办完了法律手续和生物特征扫描。 ${newSlave.slaveName} arrives shortly. The two slaves remember each other only dimly — they parted a long time ago — but they embrace. The devoted ${SlaveTitle(eventSlave)} explains the situation and encourages ${his} ${that.params.relative} to be a good slave to you. ${newSlave.slaveName} 看起来有些害怕，但显然意识到 ${he2}'s lucky to be here.`);

			elements.push(App.UI.newSlaveIntro(newSlave, eventSlave));

			return elements;
		}
	}
};
