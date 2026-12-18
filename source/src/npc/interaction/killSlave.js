// cSpell:ignore gladius, estoc, Tecpatl, kopesh, katana, scimitar, jian, saber

/** @param {FC.SlaveState} slave */
App.UI.SlaveInteract.killSlave = function(slave) {
	const frag = new DocumentFragment();
	const {He, His, he, him, his, daughter, himself} = getPronouns(slave);

	const FS = {
		FSRomanRevivalist: "gladius",
		FSNeoImperialist: "estoc",
		FSAztecRevivalist: "Tecpatl",
		FSEgyptianRevivalist: "kopesh",
		FSEdoRevivalist: "katana",
		FSArabianRevivalist: "scimitar",
		FSChineseRevivalist: "jian",
		FSAntebellumRevivalist: "saber"
	};

	const oneWeek = V.threatened[1];
	const twoWeeks = V.threatened[2];
	const threeWeeks = V.threatened[3];
	const fourWeeks = V.threatened[4];

	const isDevoted = slave.devotion > 50;
	const isAccepting = slave.devotion > 20 && slave.devotion <= 50;
	const isCareful = slave.devotion > -20 && slave.devotion <= 20;

	let weapon = ["handgun", "pistol", "sidearm"].random();
	let qualifiedFS = false;

	for (const [fs, w] of Object.entries(FS)) {
		if (FutureSocieties.isActive(fs)) {
			qualifiedFS = true;
			weapon = w;
			break;
		}
	}

	App.Events.drawEventArt(frag, slave);

	frag.appendChild(intro());

	if (V.pit && V.pit.slaveFightingBodyguard && getSlave(V.pit.slaveFightingBodyguard) !== undefined) {
		frag.appendChild(plannedFight());
	} else {
		frag.appendChild(links());
	}

	return frag;

	function intro() {
		const introDiv = document.createElement("div");

		introDiv.append(`你 ${canWalk(slave)
			? `call ${slave.slaveName}`
			: `have ${slave.slaveName} brought`} into your office. `);

		if (slave.fuckdoll) {
			introDiv.append(introFuckdoll());
		} else {
			introDiv.append(introStandard());
		}

		return introDiv;

		function introFuckdoll() {
			const text = [];

			text.push(`很难看出Fuckdoll脸上的表情，但你的猜测是它`);

			if (slave.fetish !== Fetish.MINDBROKEN) {
				text.push(`one of`);

				if (slave.devotion > 50) {
					text.push(`adoration.`);
				} else if (slave.devotion > 20) {
					text.push(`calm.`);
				} else if (slave.devotion > -20) {
					text.push(`apprehension.`);
				} else {
					text.push(`hatred.`);
				}
			} else {
				text.push(`blank.`);
			}

			text.push(`你告诉${him}，你已经厌倦了拥有${him}，并决定是时候摆脱${him}了。${He}只是点了点头，因为他看不到你${canHear(slave) ? `quietly ` : ``}伸手到书桌后面，拿出你可靠的 ${weapon}。`);

			return text.join(' ');
		}

		function introStandard() {
			const text = [];

			text.push(`${He} looks at you`);

			if (slave.devotion > 50) {
				text.push(`with adoration`);
			} else if (slave.devotion > 20) {
				text.push(`calmly`);
			} else if (slave.devotion > -20) {
				text.push(`with apprehension`);
			} else {
				text.push(`with hatred`);
			}

			text.push(`然后等着你继续说下去。你告诉${him}，你已经厌倦了${him}待在身边，决定是时候摆脱${him}了。`);

			if (slave.fetish !== Fetish.MINDBROKEN) {
				text.push(`${His} 表情变成了`);

				if (slave.devotion > 50) {
					text.push(`pure sorrow`);
				} else if (slave.devotion > 20) {
					text.push(`sadness`);
				} else {
					text.push(`relief`);
				}

				text.push(`until you`);
			} else {
				text.push(`${He}只是呆呆地点点头，继续带着空洞的表情看着你，即使`);
			}

			text.push(`${canHear(slave) ? `quietly ` : ``}伸手到书桌后面，拿出你可靠的 ${weapon}${introReaction()}`);

			return text.join(' ');

			function introReaction() {
				if (oneWeek.includes(slave.ID)) {
					return introReactionOneWeek();
				}
				if (twoWeeks.includes(slave.ID)) {
					return introReactionTwoWeeks();
				}
				if (threeWeeks.includes(slave.ID)) {
					return introReactionThreeWeeks();
				}
				if (fourWeeks.includes(slave.ID)) {
					return introReactionFourWeeks();
				}

				return introReactionOther();
			}

			function introReactionOneWeek() {
				if (isDevoted) {
					return `。${He}只是警惕地看着你；你上周才威胁过${him}，${he}正怀疑你这次也不会真的动手。`;
				} else if (isAccepting) {
					return `，${his}脸上闪过一丝短暂的困惑。你一周前才威胁过${him}，而${he}开始觉得你其实不会这么做。`;
				} else if (isCareful) {
					return `。你只能勉强察觉到一丝轻蔑短暂掠过${his}的脸——你上周才威胁过${him}，而${he}开始觉得你其实不会真的付诸行动。`;
				} else {
					return `，${he}带着蔑视的笑容。你只是上周威胁了${him}，而${he}正认为你在虚张声势。`;
				}
			}

			function introReactionTwoWeeks() {
				if (isDevoted) {
					return `. ${He}看着你，${his}眼中带着一丝惶恐，但${he}大体上似乎认为你不会真的动手——毕竟几周前你确实只是吓唬了${him}一下。`;
				} else if (isAccepting) {
					return `，${he}只是挑了挑一边的眉毛。你只是几周前才威胁过${him}，所以你现在为什么不会在虚张声势呢？`;
				} else if (isCareful) {
					return `。${He}一言不发，但你能看出${he}似乎认为你在虚张声势——毕竟你几周前才威胁过${him}。`;
				} else {
					return `, 在此 ${he} 嘲笑。你几周前威胁过 ${him}，现在很可能又在虚张声势。`;
				}
			}

			function introReactionThreeWeeks() {
				if (isDevoted) {
					return `, at which concern covers ${his} features. You threatened ${him} three weeks ago; surely you're bluffing again – right?`;
				} else if (isAccepting) {
					return `. ${He}看起来有些担心，但似乎也觉得你可能只是在虚张声势。毕竟你三周前确实威胁过${him}，所以这次威胁又怎么会不同样空洞呢？`;
				} else if (isCareful) {
					return `. ${He}看起来有些担忧，但主要还是觉得你大概在虚张声势。毕竟你三周前才威胁过${him}，所以今天你大概也不会真的动手……对吧？`;
				} else {
					return `. ${He} 什么也没说，但你可以看出 ${he} 正在怀疑你又在虚张声势。三周前你威胁过 ${him}，而 ${he} 看起来似乎也怀疑你现在已经不会杀掉 ${him} 了。`;
				}
			}

			function introReactionFourWeeks() {
				if (isDevoted) {
					return `。${his}脸上露出惊慌的神色，但你四周前并没有杀掉${him}，所以也许你现在也不会动手。对吧？`;
				} else if (isAccepting) {
					return `, 在此期间 ${he} 显得明显紧张。你四周前威胁过 ${him}，而 ${he} 看来认为你可能再次在虚张声势，但 ${he} 无法判断。`;
				} else if (isCareful) {
					return `, 看起来${he}有些不安。${He}似乎觉得你可能在虚张声势，就像你四周前威胁${him}时那样。`;
				} else {
					return `, 这句话让${his}脸上闪过一丝恐慌。${He}迅速恢复镇定，装出一副勇敢的表情——你四周前曾威胁过${his}的性命，所以你很可能又在虚张声势。对吧？`;
				}
			}

			function introReactionOther() {
				return `, 此时${his}脸上充满了极度的恐惧。${He}立刻${hasBothLegs(slave) ? `drops to ${his} knees and ` : ``}开始公开乞求你手下留情。`;
			}
		}
	}

	function plannedFight() {
		const plannedFightsDiv = document.createElement("div");

		plannedFightsDiv.append(`${!slave.fuckdoll && slave.fetish !== Fetish.MINDBROKEN ? `You abruptly cut ${his} begging short once you` : `你改变了主意，就在你突然`}记住，${getSlave(V.pit.slaveFightingBodyguard).slaveName}这周已经在和你的保镖${S.Bodyguard.slaveName}拼命，赌上了${his}的性命。`);

		App.UI.DOM.appendNewElement("div", plannedFightsDiv, App.UI.DOM.passageLink(`Cancel the fight`, V.returnTo, () => {
			V.pit.slaveFightingBodyguard = null;
		}), ['margin-top']);

		return plannedFightsDiv;
	}

	function links() {
		const linksDiv = App.UI.DOM.makeElement("div", null, ["margin-top"]);

		const links = [];
		const disabledReasons = getDisabledReasons();

		const combatLinkText = `让${him}在战斗中赢得${his}性命`;

		links.push(
			App.UI.DOM.link(`Kill ${him}`, () => {
				App.UI.DOM.replace(linksDiv, kill);
			}),
			App.UI.DOM.link(`善待${him}`, () => {
				App.UI.DOM.replace(linksDiv, mercy);
			}),
		);

		if (disabledReasons.length) {
			links.push(App.UI.DOM.disabledLink(combatLinkText, disabledReasons));
		} else {
			links.push(App.UI.DOM.link(combatLinkText, () => {
				App.UI.DOM.replace(linksDiv, combat);
			}));
		}

		linksDiv.appendChild(App.UI.DOM.generateLinksStrip(links));

		return linksDiv;

		function getDisabledReasons() {
			const arr = [];

			if (V.pit && V.pit.slaveFightingBodyguard) {
				arr.push(`本周你已经安排了一名奴隶与你的保镖打斗。`);
			}

			if (slave.fuckdoll) {
				arr.push(`人偶无法正确战斗。`);
			}

			if (slave.fetish === Fetish.MINDBROKEN) {
				arr.push(`精神崩溃的奴隶无法正常战斗。`);
			}

			if (!S.Bodyguard) {
				arr.push(`你必须为${slave.slaveName}配备一名保镖才能战斗。`);
			}

			if (!V.pit) {
				arr.push(`你必须先建造一个战斗坑。`);
			}

			return arr;
		}

		function kill() {
			const killDiv = document.createElement("div");

			if (!slave.fuckdoll && slave.fetish !== Fetish.MINDBROKEN) {
				killDiv.append(`你只是对 ${him} 微笑，并告诉 ${him} 别担心 `);
			} else {
				killDiv.append(`You say nothing `);
			}

			killDiv.append(`as you continue ${qualifiedFS
				? `sharpening your ${weapon}.`
				: `threading on a suppressor.`} ${slave.slaveName} ${!slave.fuckdoll && slave.fetish !== Fetish.MINDBROKEN
				? `发出一声清晰可闻的如释重负的叹息，并开始对你千恩万谢，尽管 ${his} 道谢声戛然而止，因为传来了`
				: `continues to stand there ${slave.fetish === Fetish.MINDBROKEN ? `dumbly` : ``} until the sound of`} ${qualifiedFS
				? `a sharp edge slicing through flesh`
				: `a suppressed gunshot`}的声音在房间里回荡。你让另一个仆人清理残局，自己继续之前在做的事。`);

			killDiv.append(relations(), resetCounters());

			if (isShelterSlave(slave)) {
				App.Events.addParagraph(killDiv, [`你希望这件事不会传回奴隶收容所，但<span class="red">不知怎的你知道它一定会。</span>`]);
				V.shelterAbuse += 2;
			}

			removeSlave(slave, {dead: true});

			return killDiv;

			function relations() {
				// TODO: potentially expand to allow for checking for more than one relation (i.e. sister/mother/lover, etc)
				const relationsDiv = App.UI.DOM.makeElement("div", null, ['margin-top']);

				const halfSisters = [];
				const sisters = [];
				const twins = [];
				const daughters = [];

				const isWife = slave.relationship === -3;

				let mother = null;
				let father = null;
				let relationshipTarget = null;
				let rival = null;

				for (const target of getSlaves().values()) {
					if (target.devotion > 50 && isWife) {
						target.trust -= 25;
					}

					if (slave.mother === target.ID) {
						mother = target.ID;
						continue;
					}

					if (slave.father === target.ID) {
						father = target.ID;
						continue;
					}

					if (target.mother === slave.ID || target.father === slave.ID) {
						daughters.push(target.ID);
						continue;
					}

					if (areSisters(slave, target)) {
						switch (areSisters(slave, target)) {
							case 1:
								twins.push(target.ID);
								continue;
							case 2:
								sisters.push(target.ID);
								continue;
							case 3:
								halfSisters.push(target.ID);
								continue;
							default:
								throw new Error(`在 relations() 中发现意外值 '${areSisters(slave, target)}'`);
						}
					}

					if (slave.relationship > 0 && slave.relationshipTarget === target.ID) {
						relationshipTarget = target.ID;
						continue;
					}

					if (slave.rivalry && slave.rivalryTarget === target.ID) {
						rival = target.ID;
						continue;
					}

					if (target.devotion > 50) {
						target.devotion -= 15;
						continue;
					}
				}

				if (mother) {
					relationsDiv.appendChild(getMotherEffects(mother));
				}

				if (father) {
					relationsDiv.appendChild(getFatherEffects(father));
				}

				if (daughters.length) {
					relationsDiv.appendChild(getDaughtersEffects(daughters));
				}

				if (twins.length) {
					relationsDiv.appendChild(getTwinsEffects(twins));
				}

				if (sisters.length) {
					relationsDiv.appendChild(getSistersEffects(sisters));
				}

				if (halfSisters.length) {
					relationsDiv.appendChild(getHalfSistersEffects(halfSisters));
				}

				if (relationshipTarget) {
					relationsDiv.appendChild(getRelationshipEffects(relationshipTarget));
				}

				if (isWife) {
					relationsDiv.appendChild(getWifeEffects());
				}

				if (rival) {
					relationsDiv.appendChild(getRivalEffects(rival));
				}

				if (FutureSocieties.isActive('FSPaternalist')) {
					relationsDiv.appendChild(getFSEffects());
				}

				return relationsDiv;

				function getMotherEffects(ID) {
					const subDiv = document.createElement("div");

					const mother = getSlave(ID);

					App.Events.addParagraph(subDiv, [
						`${His} 母亲 ${mother.slaveName} 因你将 ${his} ${daughter} 从 ${getPronouns(mother).him} 那里带走而 <span class="devotion dec">grief-stricken</span>。`
					]);

					mother.devotion -= 30;

					return subDiv;
				}

				function getFatherEffects(ID) {
					const subDiv = document.createElement("div");

					const father = getSlave(ID);

					App.Events.addParagraph(subDiv, [
						`${His} 父亲 ${father.slaveName} 因你将 ${his} ${daughter} 从 ${getPronouns(father).him} 那里带走而 <span class="devotion dec">grief-stricken</span>。`
					]);

					father.devotion -= 30;

					return subDiv;
				}

				function getDaughtersEffects(arr) {
					if (arr.length === 1) {
						const subDiv = document.createElement("div");

						const daughter = getSlave(arr[0]);
						const mother = getPronouns(slave).mother;
						const {him: him2, daughter: daughter2} = getPronouns(daughter);

						App.Events.addParagraph(subDiv, [
							`${His} ${daughter2} ${daughter.slaveName} 因你将 ${his} ${mother} 从 ${him2} 那里带走而 <span class="devotion dec">horrified</span>。`
						]);

						daughter.devotion -= 25;

						return subDiv;
					} else {
						const subDiv = document.createElement("div");

						const mother = getPronouns(slave).mother;

						arr.forEach(i => getSlave(i).devotion -= 25);

						App.Events.addParagraph(subDiv, [
							`${His}的孩子，${toSentence(arr.map(i => getSlave(i).slaveName))}，对您要从他们那里拿走他们的${mother}感到<span class="devotion dec">震惊</span>。`
						]);

						return subDiv;
					}
				}

				function getTwinsEffects(arr) {
					if (arr.length === 1) {
						const subDiv = document.createElement("div");

						const twin = getSlave(arr[0]);
						const sister = getPronouns(slave).sister;
						const {him: him2, his: his2} = getPronouns(twin);

						App.Events.addParagraph(subDiv, [
							`${His}的双胞胎${twin.slaveName}对您要从${him2}那里拿走${his2} ${sister}感到<span class="devotion dec">崩溃</span>。`
						]);

						twin.devotion -= 30;

						return subDiv;
					} else {
						const subDiv = document.createElement("div");
						const sister = getPronouns(slave).sister;

						arr.forEach(i => getSlave(i).devotion -= 30);

						App.Events.addParagraph(subDiv, [
							`${His}的双胞胎，${toSentence(arr.map(i => getSlave(i).slaveName))}，对您要从他们那里拿走他们的${sister}感到<span class="devotion dec">崩溃</span>。`
						]);

						return subDiv;
					}
				}

				function getSistersEffects(arr) {
					if (arr.length === 1) {
						const subDiv = document.createElement("div");

						const firstSister = getSlave(arr[0]);
						const sister = getPronouns(slave).sister;
						const {him: him2, his: his2} = getPronouns(firstSister);

						App.Events.addParagraph(subDiv, [
							`${His} 姐妹 ${firstSister.slaveName} 因你将 ${his2} ${sister} 从 ${him2} 那里带走而 <span class="devotion dec">grief-stricken</span>。`
						]);

						firstSister.devotion -= 25;

						return subDiv;
					} else {
						const subDiv = document.createElement("div");

						const sister = getPronouns(slave).sister;

						arr.forEach(i => getSlave(i).devotion -= 25);

						App.Events.addParagraph(subDiv, [
							`${His} 姐妹们，${toSentence(arr.map(i => getSlave(i).slaveName))} 因你将她们的 ${sister} 从她们那里带走而 <span class="devotion dec">grief-stricken</span>。`
						]);

						return subDiv;
					}
				}

				function getHalfSistersEffects(arr) {
					if (arr.length === 1) {
						const subDiv = document.createElement("div");

						const halfSister = getSlave(arr[0]);
						const sister = getPronouns(slave).sister;
						const {him: him2} = getPronouns(halfSister);

						App.Events.addParagraph(subDiv, [
							`${His} 半姐妹 ${halfSister.slaveName} 因你将 ${his} ${sister} 从 ${him2} 那里带走而 <span class="devotion dec">saddened</span>。`
						]);

						halfSister.devotion -= 20;

						return subDiv;
					} else {
						const subDiv = document.createElement("div");

						const sister = getPronouns(slave).sister;

						arr.forEach(i => getSlave(i).devotion -= 20);

						App.Events.addParagraph(subDiv, [
							`${His} 的妹妹们，${toSentence(arr.map(i => getSlave(i).slaveName))}，对你要从她们那里拿走 ${sister} 感到 <span class="devotion dec">saddened</span>。`
						]);

						return subDiv;
					}
				}

				function getRelationshipEffects(ID) {
					const target = getSlave(ID);
					if (target.fetish !== Fetish.MINDBROKEN) {
						const subDiv = document.createElement("div");

						App.Events.addParagraph(subDiv, [
							`${target.slaveName} 因为 <span class="devotion dec">grief-stricken</span> 你杀死了 ${getPronouns(target).his} 最好的安慰和陪伴，这是在束缚生活中的一份珍贵礼物。`
						]);

						target.devotion -= target.relationship * 10;

						return subDiv;
					}
				}

				function getWifeEffects() {
					const subDiv = document.createElement("div");

					getSlaves()
						.filter(slave => slave.devotion > 50)
						.forEach(slave => slave.devotion -= 15);

					App.Events.addParagraph(subDiv, [
						`杀死你的一个奴隶妻子在社会上是 <span class="reputation dec">不可接受的。</span> 此外，你其他忠诚的奴隶 <span class="devotion dec">担心</span> 你可能不尊重她们的身份。`
					]);

					repX(-200, "event", slave);

					return subDiv;
				}

				function getRivalEffects(ID) {
					const subDiv = document.createElement("div");

					const rival = getSlave(ID);

					App.Events.addParagraph(subDiv, [
						`${slave.slaveName} 的对手，${rival.slaveName}，对 ${getPronouns(rival).he} 不用再见到 ${him} 感到 <span class="devotion inc">pleased</span>。`
					]);

					rival.devotion += rival.rivalry * 5;

					return subDiv;
				}

				function getFSEffects() {
					const subDiv = document.createElement("div");

					App.Events.addParagraph(subDiv, [
						`夺走自己奴隶的性命，对你的父权主义社会来说<span class="reputation dec">是令人震惊的观念</span>。`
					]);

					FutureSocieties.Change("Paternalist", -20);

					return subDiv;
				}
			}

			function resetCounters() {
				V.threatened = [[], [], [], [], []];

				if (V.threatened[1].length +
					V.threatened[2].length +
					V.threatened[3].length +
					V.threatened[4].length > 0) {
					return `你之前威胁过的所有奴隶现在都知道你是动真格的。`;
				}

				return '';
			}
		}

		function mercy() {
			const mercyDiv = document.createElement("div");

			if (!slave.fuckdoll && slave.fetish !== Fetish.MINDBROKEN) {
				App.Events.addParagraph(mercyDiv, [mercyReaction()]);
			} else {
				mercyDiv.append(`你改变了主意，挥了挥手，让${slave.slaveName}回到${his}的职责中去。也许下次再说吧。`);
			}

			oneWeek.push(slave.ID);

			return mercyDiv;

			function mercyReaction() {
				if (oneWeek.includes(slave.ID)) {
					return mercyReactionOneWeek();
				}
				if (twoWeeks.includes(slave.ID)) {
					return mercyReactionTwoWeeks();
				}
				if (threeWeeks.includes(slave.ID)) {
					return mercyReactionThreeWeeks();
				}
				if (fourWeeks.includes(slave.ID)) {
					return mercyReactionFourWeeks();
				}

				return mercyReactionOther();

				// TODO: not sure about some of this text
				function mercyReactionOneWeek() {
					if (isDevoted) {
						slave.devotion -= 5;
						slave.trust -= 10;

						return `你告诉 ${him} 你决定今天放过 ${him}。${He} 只是困惑地看着你——你已经连续几周威胁 ${him}，却一直没有兑现。${He} 开始觉得你只是 <span class="devotion dec">full of it</span>，而且 <span class="trust dec">not to be trusted.</span>`;
					} else if (isAccepting) {
						slave.devotion -= 7;
						slave.trust -= 15;

						return `你告诉${him}，至少在目前，你决定暂时留下${him}。${He}只是谨慎地看着你——如果你上周或这周没有杀死${him}，那你一定只是<span class="devotion dec">满嘴跑火车</span>，而且<span class="trust dec">不可信</span>。`;
					} else if (isCareful) {
						slave.devotion -= 10;
						slave.trust -= 20;

						return `你告诉${him}你改变了主意，决定暂时留下${him}，${he}没有回应。显然，如果你连续几周都在虚张声势，那你一定只是<span class="devotion dec">满嘴跑火车</span>，而且<span class="trust dec">不可信</span>。`;
					} else {
						const man = ["XY", "XXY", "XYY", "X0", "X"].includes(V.PC.genes) ? `man` : `woman`;

						slave.devotion -= 15;
						slave.trust -= 25;

						return `你告诉 ${him} that you've decided to spare ${him} today. ${He} simply scoffs and rolls ${his} eyes – of course you wouldn't; <span class="devotion dec">you're full of it.</span> You're obviously not a ${man} of your word, <span class="trust dec">而且不是个可信之人。</span>`;
					}
				}

				function mercyReactionTwoWeeks() {
					if (isDevoted) {
						slave.devotion -= 3;
						slave.trust -= 7;

						return `你告诉 ${him}，你已决定暂时饶 ${his} 一命。${He} 点点头，${canTalk(slave) ? `mumbles` : `signs`}匆匆说了声“谢谢”。上次你威胁${him}时并没有杀掉${him}，${he}很确定<span class="devotion dec">你只是虚张声势</span>，<span class="trust dec">不是个值得信任的人。</span>`;
					} else if (isAccepting) {
						slave.devotion -= 5;
						slave.trust -= 10;

						return `你告诉${him}，你已经决定暂时饶过${him}。${He} ${canTalk(slave) ? `mumbles` : `signs`} 一句简短的“谢谢”，不过你能看出 ${he} 并非真心——上次你没有杀 ${his}，尽管你威胁了 ${him}，而 ${he} 很确定 <span class="devotion dec">你只是在虚张声势</span>，并且 <span class="trust dec">不是个值得信任的人。</span>`;
					} else if (isCareful) {
						slave.devotion -= 7;
						slave.trust -= 15;

						return `你告诉${him}你暂时改变了主意，${he}没有回应。你几周前威胁过${him}，如果你当时没有兑现，现在为什么又要这么做？在${he}看来，你显然是<span class="devotion dec">满嘴跑火车</span>，而且<span class="trust dec">不可信</span>。`;
					} else {
						slave.devotion -= 10;
						slave.trust -= 15;

						return `你告诉 ${him} that you've decided to spare ${him} today. ${He} simply scoffs and rolls ${his} eyes – of course you wouldn't; <span class="devotion dec">you're full of it.</span> 你显然是个只会空口威胁的人, <span class="trust dec">而且不是个可信之人。</span>`;
					}
				}

				function mercyReactionThreeWeeks() {
					if (isDevoted) {
						slave.devotion -= 2;
						slave.trust -= 5;

						return `你告诉${him}，你决定暂时饶过${his}的性命。${He}用一句"谢谢"回应，但你可以看出${he}显然<span class="devotion dec">十分困扰</span>，因为你竟然会威胁到你忠诚的奴隶之一。<span class="trust dec">显然${he}对你来说意义不大。</span>`;
					} else if (isAccepting) {
						slave.devotion -= 3;
						slave.trust -= 7;

						return `你决定暂时饶过${him}，你告诉${him}。${He}犹豫地给了你一个简短的"谢谢"，但你可以看出${he}显然<span class="devotion dec">十分困扰</span>，因为你竟然会首先威胁${him}。<span class="trust dec">显然${he}对你来说意义不大。</span>`;
					} else if (isCareful) {
						slave.devotion -= 5;
						slave.trust -= 10;

						return `你告诉${him}，你现在已经改变了主意。${He}点头，似乎<span class="trust dec">害怕</span>去${canTalk(slave) ? ` say or` : ``} 做任何会让你改变主意的事。你如此轻视奴隶的性命，这一点也<span class="devotion dec">令 ${him} 担忧。</span>`;
					} else {
						slave.devotion -= 7;
						slave.trust -= 10;

						return `你告诉${him}你改变了主意，愿意再给${He}一次机会。${he}似乎并不感激，不过，${him}一开始就没显得太担心——你上次威胁<span class="devotion dec">时并没有杀死他，所以你肯定只是</span>满口大话却没有实际行动。<span class="trust dec"> ${He}显然也无法信任一个不能信守承诺的人。</span>`;
					}
				}

				function mercyReactionFourWeeks() {
					if (isDevoted) {
						slave.devotion -= 2;
						slave.trust -= 3;

						return `你告诉${him}你决定暂时放过${him}。你把这件事告诉了${him}，${he}则感激涕零。你竟然威胁你忠诚的奴隶之一这件事<span class="devotion dec">让${him}感到困扰，</span>尽管如此，${he}开始<span class="trust dec">担心你有多么不重视${his}的生命。</span>`;
					} else if (isAccepting) {
						slave.devotion--;
						slave.trust -= 5;

						return `你告诉${him}你暂时改变了主意。你可以看到${his}的脸上露出了如释重负的表情，${he}开始对你表示衷心的感谢。不过，威胁${him}让${him}<span class="devotion dec">second thoughts</span>开始重新思考${he}愿意接受你作为${his}主人的程度，${he}开始<span class="trust dec">害怕你有多么不重视${his}的生命.</span>`;
					} else if (isCareful) {
						slave.devotion += 3;
						slave.trust -= 7;

						return `你决定暂时放过${him}，并告诉${him}这件事。${He}似乎真的<span class="devotion inc">genuinely grateful</span>，对再次获得机会感到感激，但同时也<span class="trust dec">afraid</span>，担心${he}对你来说意义如此之小。`;
					} else {
						slave.devotion += 5;
						slave.trust -= 7;

						return `You've decided to give ${him} another chance, you tell ${him}. ${He} looks <span class="devotion inc">genuinely grateful</span> for another chance, but also <span class="trust dec">afraid</span> that ${he} might${canTalk(slave) ? ` say or` : ``} 做点什么来让你改变主意。`;
					}
				}

				function mercyReactionOther() {
					if (isDevoted) {
						slave.devotion += 5;
						slave.trust -= 15;
					} else if (isAccepting) {
						slave.devotion += 10;
						slave.trust -= 25;
					} else if (isCareful) {
						slave.devotion += 15;
						slave.trust -= 30;
					} else {
						slave.devotion += 20;
						slave.trust -= 35;
					}

					return `你装模作样地考虑饶 ${his} 一命，然后重重叹了口气，解开裤子，在书桌前坐下。你向 ${him} 招手，${he} 差点被 ${himself} 绊倒，因为 ${he} 正匆忙赶着 ${his} 的路来到你身边。${His} 的口交不是你经历过最棒的，${him} <span class="trust dec">抽泣</span>得和 ${he} 一样厉害，但 ${his} 的热情完全弥补了这一点。你在 ${his} 深处完事后 ${canPenetrateThroat(V.PC) ? `throat` : `mouth`}，${he}向后靠坐，擦去${his}的眼泪，抽噎着<span class="devotion inc">再次感谢你</span>给了${him}另一次机会。`;
				}
			}
		}

		function combat() {
			const combatDiv = document.createElement("div");

			let reactionText = `${his}脸上的恐惧显而易见，不过${he}还是缓缓点头同意，因为看不到别的选择。`;

			if (slave.skill.combat > 30) {
				reactionText = `${He} 点了点${his}的头，挺直身子，仿佛在心理上为${himself}争取${his}生命的斗争做好了准备。`;
			}
			combatDiv.append(bodyguard());

			return combatDiv;

			function bodyguard() {
				const subDiv = document.createElement("div");

				subDiv.append(`你告诉${him}，你会让保镖决定${his}的命运——如果${he}想活，${he}必须在${V.pit.name}与${S.Bodyguard.slaveName}进行徒手搏斗。`, reactionText);

				V.pit.slaveFightingBodyguard = slave.ID;
				if (V.pit.lethal === 0) {
					V.pit.lethal = 1;
				}

				return subDiv;
			}
		}
	}
};
