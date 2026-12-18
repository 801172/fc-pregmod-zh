/**
 * @param {FC.SlaveState} slave
 */
App.UI.newChildIntro = function(slave) {
	const {
		His, He, his, him, he, girl, hers, himself, daughter
	} = getPronouns(slave);

	const isTankBaby = slave.tankBaby > 0;

	const el = new DocumentFragment();
	let r;
	let momInterest;
	let dadInterest;

	const tempMom = getSlave(slave.mother);
	const tempDad = getSlave(slave.father);

	r = [];

	let tempParents = "";

	if (isTankBaby) {
		r.push(`你在前往${V.incubator.name}之前办完了法律手续，知道培养槽会在你的……上释放${him}`);
	} else {
		r.push(`你在前往${V.nurseryName}之前办完了法律手续，知道该机构会在你的……呈上孩子`);
	}

	if (tempDad) {
		if (tempDad.ID !== SID.PC) {
			tempParents = "father";
		}
	}
	if (tempMom) {
		if (tempMom.ID !== SID.PC) {
			tempParents = "mother";
		}
		if (tempDad) {
			if (tempMom.ID !== SID.PC && tempDad.ID !== SID.PC && tempMom.ID !== tempDad.ID) {
				tempParents = "parents";
			} else if (tempMom.ID === tempDad.ID && tempMom.ID !== SID.PC) {
				tempParents = "sole parent";
			}
		}
	}

	if (tempParents !== "") {
		r.push(`走近，并指示 ${V.assistant.name} 通知新的 ${girl} 的 ${tempParents} 到你的办公室见你。`);
	} else {
		r.push(`approach.`);
	}

	if (isTankBaby) {
		r.push(`当坦克将迷失方向的${girl}掘出时，`);

		if (slave.preg > 0) {
			/* Unused for now. Fetal development would be accelerated as well. As a result, the released slave would be shocking to see in such a state. */
			if (slave.geneticQuirks.progeria) {
				// unused for now
			} else if (slave.geneticQuirks.neoteny && slave.actualAge > 12 && V.geneticMappingUpgrade < 2) {
				// unused for now
			}
		} else if (slave.geneticQuirks.progeria && V.geneticMappingUpgrade < 2) {
			r.push(`你勉强振作起来，及时接住 ${him} in time. There must have been some mistake with the settings; ${he} should not be <i>this</i> old. You help ${him} to ${his} unstable feet and slowly walk ${him} to your penthouse.`);
		} else if (slave.geneticQuirks.neoteny && slave.actualAge > 12 && V.geneticMappingUpgrade === 0) {
			r.push(`你必须确保释放的是正确的${girl}。${He}本应是${slave.actualAge}，而不是眼前坐着的这个孩子。你再次检查机器的日志以确认，结果发现${he}确实就是${slave.actualAge}，只是看起来异常年轻，对于${his}的年龄来说。`);
		} else {
			const isReproductivelyAdvanced = slave.energy > 40; /* not really the correct check for this flavor text, but energy is only set by the reproductive upgrade, so it works. TODO: check actual body development vs. expected for age? */
			r.push(`你帮助${him}到${his}英尺${isReproductivelyAdvanced ? `, making sure to feel up ${his} overdeveloped body,` : ``} and walk ${him} to your penthouse.`);
		}
	}
	r.push(`不过首先你必须为新${girl}决定一个名字；到达你的办公室不会花太久，所以你只有<span class="orange">一次机会在抵达前为${him}</span>命名。`);
	App.Events.addParagraph(el, r);

	const naming = document.createElement("div");
	App.UI.DOM.appendNewElement("div", naming, `为${him}选择一个名字。`);
	App.UI.DOM.appendNewElement(
		"div",
		naming,
		App.UI.DOM.makeTextBox(
			slave.slaveName,
			(v) => {
				slave.birthName = v;
				slave.slaveName = v;
				jQuery(naming).empty().append(`你指示${V.assistant.name}在奴隶登记册中将新的${girl}登记为“${slave.slaveName}”。`);
				jQuery(newName).empty().append(SlaveFullName(slave));
			}
		)
	);

	App.UI.DOM.appendNewElement(
		"div",
		naming,
		App.UI.DOM.link(
			`让你的私人助理给${him}起一个随机的名字`,
			() => {
				slave.birthName = generateName(slave.nationality, slave.race, slave.genes === "XY");
				if (slave.genes === "XY" && !V.allowMaleSlaveNames && isMaleName(slave.birthName, slave.nationality, slave.race)) {
					/* grab a female name for the slave name instead */
					slave.slaveName = generateName(slave.nationality, slave.race, false);
				} else {
					slave.slaveName = slave.birthName;
				}
				jQuery(naming).empty().append(`${V.assistant.name}在你的登记册中将新的${girl}登记为“${slave.slaveName}”。`);
				jQuery(newName).empty().append(SlaveFullName(slave));
			}
		)
	);

	if (FutureSocieties.isActive('FSPastoralist')) {
		App.UI.DOM.appendNewElement(
			"div",
			naming,
			App.UI.DOM.link(
				`让你的私人助理给${him}随便起个牛名`,
				() => {
					slave.slaveName = App.Data.misc.cowSlaveNames.random();
					slave.birthName = slave.slaveName;
					jQuery(naming).empty().append(`${V.assistant.name}在你的登记册中将新的${girl}登记为“${slave.slaveName}”。`);
					jQuery(newName).empty().append(SlaveFullName(slave));
				}
			)
		);
	}
	if (FutureSocieties.isActive('FSIntellectualDependency')) {
		App.UI.DOM.appendNewElement(
			"div",
			naming,
			App.UI.DOM.link(
				`让你的私人助理给${him}随便起个脱衣舞娘名`,
				() => {
					slave.slaveName = App.Data.misc.bimboSlaveNames.random();
					slave.birthName = slave.slaveName;
					jQuery(naming).empty().append(`${V.assistant.name}在你的登记册中将新的${girl}登记为“${slave.slaveName}”。`);
					jQuery(newName).empty().append(SlaveFullName(slave));
				}
			)
		);
	}
	if (slave.race === "catgirl") {
		App.UI.DOM.appendNewElement(
			"div",
			naming,
			App.UI.DOM.link(
				`让你的私人助理给${him}随便起个猫名`,
				() => {
					slave.slaveName = App.Data.misc.catSlaveNames.random();
					slave.birthName = slave.slaveName;
					jQuery(naming).empty().append(`${V.assistant.name}在你的登记册中将新的${girl}登记为“${slave.slaveName}”。`);
					jQuery(newName).empty().append(SlaveFullName(slave));
				}
			)
		);
	}
	if (FutureSocieties.isActive('FSChattelReligionist')) {
		App.UI.DOM.appendNewElement(
			"div",
			naming,
			App.UI.DOM.link(
				`让你的私人助理给${him}随便起个敬虔名`,
				() => {
					slave.slaveName = App.Data.misc.chattelReligionistSlaveNames.random();
					slave.birthName = slave.slaveName;
					jQuery(naming).empty().append(`${V.assistant.name}在你的登记册中将新的${girl}登记为“${slave.slaveName}”。`);
					jQuery(newName).empty().append(SlaveFullName(slave));
				}
			)
		);
	}
	if (FutureSocieties.isActive('FSRomanRevivalist')) {
		App.UI.DOM.appendNewElement(
			"div",
			naming,
			App.UI.DOM.link(
				`让你的私人助理给${him}随便起个罗马名字`,
				() => {
					slave.slaveName = App.Data.misc.romanSlaveNames.random();
					slave.birthName = slave.slaveName;
					jQuery(naming).empty().append(`${V.assistant.name}在你的登记册中将新的${girl}登记为“${slave.slaveName}”。`);
					jQuery(newName).empty().append(SlaveFullName(slave));
				}
			)
		);
	} else if (FutureSocieties.isActive('FSAztecRevivalist')) {
		App.UI.DOM.appendNewElement(
			"div",
			naming,
			App.UI.DOM.link(
				`让你的私人助理给${him}随便起个阿兹特克名字`,
				() => {
					slave.slaveName = App.Data.misc.aztecSlaveNames.random();
					slave.birthName = slave.slaveName;
					jQuery(naming).empty().append(`${V.assistant.name}在你的登记册中将新的${girl}登记为“${slave.slaveName}”。`);
					jQuery(newName).empty().append(SlaveFullName(slave));
				}
			)
		);
	} else if (FutureSocieties.isActive('FSEgyptianRevivalist')) {
		App.UI.DOM.appendNewElement(
			"div",
			naming,
			App.UI.DOM.link(
				`让你的私人助理给${him}随便起个埃及名字`,
				() => {
					slave.slaveName = App.Data.misc.ancientEgyptianSlaveNames.random();
					slave.birthName = slave.slaveName;
					jQuery(naming).empty().append(`${V.assistant.name}在你的登记册中将新的${girl}登记为“${slave.slaveName}”。`);
					jQuery(newName).empty().append(SlaveFullName(slave));
				}
			)
		);
	} else if (FutureSocieties.isActive('FSEdoRevivalist')) {
		App.UI.DOM.appendNewElement(
			"div",
			naming,
			App.UI.DOM.link(
				`让你的私人助理给${him}起一个随机的日本封建时代名字`,
				() => {
					slave.slaveName = App.Data.misc.edoSlaveNames.random();
					slave.birthName = slave.slaveName;
					jQuery(naming).empty().append(`${V.assistant.name}在你的登记册中将新的${girl}登记为“${slave.slaveName}”。`);
					jQuery(newName).empty().append(SlaveFullName(slave));
				}
			)
		);
	} else if (FutureSocieties.isActive('FSChineseRevivalist')) {
		App.UI.DOM.appendNewElement(
			"div",
			naming,
			App.UI.DOM.link(
				`让你的私人助理给${him}随便起个中国名字`,
				() => {
					slave.slaveName = App.Data.misc.chineseSlaveNames.random();
					slave.birthName = slave.slaveName;
					jQuery(naming).empty().append(`${V.assistant.name}在你的登记册中将新的${girl}登记为“${slave.slaveName}”。`);
					jQuery(newName).empty().append(SlaveFullName(slave));
				}
			)
		);
	}

	if (FutureSocieties.isActive('FSDegradationist')) {
		App.UI.DOM.appendNewElement(
			"div",
			naming,
			App.UI.DOM.link(
				`让你的私人助理给${him}起一个羞辱性的名字`,
				() => {
					DegradingName(slave);
					slave.birthName = slave.slaveName;
					jQuery(naming).empty().append(`${V.assistant.name}在你的登记册中将新的${girl}登记为“${slave.slaveName}”。`);
					jQuery(newName).empty().append(SlaveFullName(slave));
				}
			)
		);
	}

	// Parent naming
	if (tempMom) {
		naming.append(parentNaming(tempMom));
	}
	if (tempDad && slave.father !== slave.mother) {
		naming.append(parentNaming(tempDad));
	}
	el.append(naming);

	const surnaming = document.createElement("div");
	App.UI.DOM.appendNewElement("div", surnaming, `如需，可更改 ${his} 的姓氏。`);
	App.UI.DOM.appendNewElement(
		"div",
		surnaming,
		App.UI.DOM.makeTextBox(
			slave.slaveSurname,
			(v) => {
				slave.birthSurname = v;
				slave.slaveSurname = v;
				jQuery(surnaming).empty().append(`你指示${V.assistant.name}在奴隶登记册中将新${girl}的姓氏登记为“${slave.slaveSurname}”。`);
				jQuery(newName).empty().append(SlaveFullName(slave));
			}
		)
	);

	App.UI.DOM.appendNewElement(
		"div",
		surnaming,
		App.UI.DOM.link(
			`Remove ${his} surname`,
			() => {
				slave.birthSurname = 0;
				slave.slaveSurname = 0;
				jQuery(surnaming).empty().append(`你指示${V.assistant.name}将新${girl}的姓氏从你的登记册中移除。`);
				jQuery(newName).empty().append(SlaveFullName(slave));
			}
		)
	);
	if (getMinRelative(slave.mother) || getMinRelative(slave.father)) {
		App.UI.DOM.appendNewElement(
			"div",
			surnaming,
			App.UI.DOM.link(
				`根据你当前的通用规则生成标准姓氏`,
				() => {
					regenerateSurname(slave);
					slave.birthSurname = slave.slaveSurname;
					jQuery(surnaming).empty().append(`${V.assistant.name}依照《通用规则》将新来的${girl}的姓氏登记为“${slave.slaveSurname}”，记入你的名册。`);
					jQuery(newName).empty().append(SlaveFullName(slave));
				}
			)
		);
	}
	if (V.surnameArcology) {
		App.UI.DOM.appendNewElement(
			"div",
			surnaming,
			App.UI.DOM.link(
				`给${him}使用方舟城的姓氏“${V.surnameArcology}”`,
				() => {
					slave.slaveSurname = V.surnameArcology;
					slave.birthSurname = V.surnameArcology;
					jQuery(surnaming).empty().append(`你指示${V.assistant.name}将生态建筑姓氏${V.surnameArcology}分配给${him}，就好像${he}是个孤儿一样。`);
					jQuery(newName).empty().append(SlaveFullName(slave));
				}
			)
		);
	}
	if (V.PC.slaveSurname && (slave.mother === SID.PC || slave.father === SID.PC)) {
		App.UI.DOM.appendNewElement(
			"div",
			surnaming,
			App.UI.DOM.link(
				`给${him}使用你的姓氏“${V.PC.slaveSurname}”`,
				() => {
					slave.slaveSurname = V.PC.slaveSurname;
					slave.birthSurname = V.PC.slaveSurname;
					jQuery(surnaming).empty().append(`你指示${V.assistant.name}将你的孩子冠以你的姓氏，${V.PC.slaveSurname}。`);
					jQuery(newName).empty().append(SlaveFullName(slave));
				}
			)
		);
	}
	if (tempMom && tempMom.slaveSurname) {
		App.UI.DOM.appendNewElement(
			"div",
			surnaming,
			App.UI.DOM.link(
				`让${him} ${his}随母姓“${tempMom.slaveSurname}”`,
				() => {
					slave.slaveSurname = tempMom.slaveSurname;
					slave.birthSurname = tempMom.slaveSurname;
					jQuery(surnaming).empty().append(`你指示${V.assistant.name}将孩子${his}的姓氏定为母姓${tempMom.slaveSurname}。`);
					jQuery(newName).empty().append(SlaveFullName(slave));
				}
			)
		);
	}
	if (tempDad && tempDad.slaveSurname) {
		App.UI.DOM.appendNewElement(
			"div",
			surnaming,
			App.UI.DOM.link(
				`让${him} ${his}随父姓“${tempDad.slaveSurname}”`,
				() => {
					slave.slaveSurname = tempDad.slaveSurname;
					slave.birthSurname = tempDad.slaveSurname;
					jQuery(surnaming).empty().append(`你指示${V.assistant.name}将孩子${his}的姓氏定为父姓${tempDad.slaveSurname}。`);
					jQuery(newName).empty().append(SlaveFullName(slave));
				}
			)
		);
	}
	if (FutureSocieties.isActive('FSRomanRevivalist')) {
		App.UI.DOM.appendNewElement(
			"div",
			surnaming,
			App.UI.DOM.link(
				`给${him}起一个随机的罗马奴隶姓氏`,
				() => {
					slave.slaveSurname = App.Data.misc.romanSlaveSurnames.random();
					slave.birthSurname = slave.slaveSurname;
					jQuery(surnaming).empty().append(`${V.assistant.name} 在你的登记册中将新来的${girl}的姓氏登记为“${slave.slaveSurname}”。`);
					jQuery(newName).empty().append(SlaveFullName(slave));
				}
			)
		);
	} else if (FutureSocieties.isActive('FSEdoRevivalist')) {
		App.UI.DOM.appendNewElement(
			"div",
			surnaming,
			App.UI.DOM.link(
				`给${him}起一个随机的日本封建时代姓氏`,
				() => {
					slave.slaveSurname = App.Data.misc.edoSlaveSurnames.random();
					slave.birthSurname = slave.slaveSurname;
					jQuery(surnaming).empty().append(`${V.assistant.name} 在你的登记册中将新来的${girl}的姓氏登记为“${slave.slaveSurname}”。`);
					jQuery(newName).empty().append(SlaveFullName(slave));
				}
			)
		);
	} else if (FutureSocieties.isActive('FSChineseRevivalist')) {
		App.UI.DOM.appendNewElement(
			"div",
			surnaming,
			App.UI.DOM.link(
				`给${him}起一个随机的中国古代姓氏`,
				() => {
					slave.slaveSurname = App.Data.misc.chineseRevivalistSlaveSurnames.random();
					slave.birthSurname = slave.slaveSurname;
					jQuery(surnaming).empty().append(`${V.assistant.name} 在你的登记册中将新来的${girl}的姓氏登记为“${slave.slaveSurname}”。`);
					jQuery(newName).empty().append(SlaveFullName(slave));
				}
			)
		);
	} else if (FutureSocieties.isActive('FSAntebellumRevivalist')) {
		App.UI.DOM.appendNewElement(
			"div",
			surnaming,
			App.UI.DOM.link(
				`给${him}一个随机的老式南方姓氏`,
				() => {
					slave.slaveSurname = App.Data.misc.antebellumSlaveSurnames.random();
					slave.birthSurname = slave.slaveSurname;
					jQuery(surnaming).empty().append(`${V.assistant.name} 在你的登记册中将新来的${girl}的姓氏登记为“${slave.slaveSurname}”。`);
					jQuery(newName).empty().append(SlaveFullName(slave));
				}
			)
		);
	}
	el.append(surnaming);

	const newName = App.UI.DOM.makeElement("span", SlaveFullName(slave), 'slave-name');
	newName.id = "newName";

	r = [];
	r.push(newName);
	r.push(`现在站在你的办公桌前`);
	if (tempMom && tempDad && slave.father !== slave.mother) {
		r.push(`与${his}的母亲${tempMom.slaveName}和父亲${tempDad.slaveName}一起。`);
	} else if (tempMom) {
		r.push(`与 ${his} 母亲 ${tempMom.slaveName} 一同。`);
	} else if (tempDad) {
		r.push(`与 ${his} 父亲 ${tempDad.slaveName} 一同。`);
	} else {
		r.push(`孤身一人，没有家人${(slave.mother === SID.PC || slave.father === SID.PC) ? `, other than you,` : ``} in your stock.`);
	}
	if (V.arcologies[0].FSRestartDecoration === 100 && tempMom) {
		if (tempMom.breedingMark === 1 && V.propOutcome === 1) {
			r.push(`社会精英正等着检查他们优生计划的孩子。`);
			if (V.arcologies[0].FSSupremacist > 20 && slave.race !== V.arcologies[0].FSSupremacistRace) {
				if (V.eugenicsFullControl !== 1) {
					r.push(`他们看了一眼${slave.race}`);
					if (slave.race === "mixed race") {
						r.push(`mutt`);
					} else {
						r.push(`dog`);
					}
					r.push(`你已为她们留下了子嗣，<span class="red">气冲冲地离开了。</span>`);
					V.failedElite += 5;
				} else {
					r.push(`他们很快意识到${he}不适合繁殖，便道歉离开，卑微地为浪费你的时间而恳求原谅。`);
				}
			} else if (V.arcologies[0].FSSubjugationist > 20 && slave.race === V.arcologies[0].FSSubjugationistRace) {
				if (V.eugenicsFullControl !== 1) {
					r.push(`他们看了一眼你所生的肮脏的${slave.race}母狗，然后<span class="red">愤怒地离开了。</span>`);
					V.failedElite += 50;
				} else {
					r.push(`他们很快意识到${he}不适合繁殖，便道歉离开，卑微地为浪费你的时间而恳求原谅。`);
				}
			} else {
				r.push(`欣賞你有魅力的後代，他們借此機會 <span class="lime">在抗議的 ${girl}身上烙下繁殖記號</span>，表示 ${him}有資格繁衍，然後離開了。`);
				slave.breedingMark = 1;
			}
		}
	}

	if (tempMom) {
		const {
			he2, his2, He2, himself2
		} = getPronouns(tempMom).appendSuffix("2");
		r.push(`${He} 瞥了一眼${his}的母亲`);
		if (tempMom.relationship === -3) {
			if (tempMom.fetish === Fetish.MINDBROKEN) {
				r.push(`而<span class="devotion dec">注意到</span>脸上神情呆滞。${his2}站在那里一动不动。${tempMom.slaveName}甚至认不出${He2}的${his2}${daughter}，<span class="trust dec">令人</span>的${girl}。`);
				slave.trust -= 25;
				slave.devotion -= 10;
			} else if (tempMom.devotion + tempMom.trust >= 175) {
				r.push(`而 <span class="devotion inc"> 注意到 ${his2} 脸上的神情是多么开心</span>。${tempMom.slaveName} 正自豪得笑容满面，因为`);
				if (slave.father === SID.PC) {
					r.push(`你们结合的产物。`);
				} else {
					r.push(`${his2}加入了你的后宫。`);
				}
				slave.trust += 35;
				slave.devotion += 35;
			} else if (tempMom.devotion < -20 && tempMom.trust > 20) {
				r.push(`而<span class="trust dec">注意到${his2}脸上</span>憎恨的神情。${tempMom.slaveName}朝${his2}这个不受欢迎的孽种皱起眉头，<span class="devotion inc">吓得可怜的${girl}躲进你的怀里。</span>`);
				slave.trust -= 50;
				slave.devotion += 50;
			} else if (tempMom.devotion < -20) {
				r.push(`并注意到<span class="devotion dec">垂头丧气</span>的神情在${his2}脸上。${tempMom.slaveName}立刻哭了出来当${he2}`);
				if (canSee(tempMom)) {
					r.push(`sees`);
				} else {
					r.push(`faces`);
				}
				if (slave.father === SID.PC) {
					r.push(`你们结合的产物。`);
				} else {
					r.push(`${his2}加入了你的后宫。`);
				}
				slave.trust -= 30;
				slave.devotion -= 30;
			} else {
				r.push(`而 <span class="devotion inc"> 注意到 ${his2} 脸上的神情有多么顺从</span>。${tempMom.slaveName} 正急切地等待你对`);
				if (slave.father === SID.PC) {
					r.push(`你们结合的产物。`);
				} else {
					r.push(`${his2}加入了你的后宫。`);
				}
				slave.trust += 25;
				slave.devotion += 25;
			}
		} else if (tempMom.ID === V.ConcubineID) {
			r.push(`并注意到<span class="devotion inc">多么开心</span>的神情。${his2}的脸上洋溢着幸福的笑容。${S.Concubine.slaveName}对${his2}加入你的后宫感到无比自豪。`);
			slave.trust += 30;
			slave.devotion += 30;
		} else if (tempMom.ID === V.BodyguardID) {
			r.push(`和<span class="trust inc">注意到${he2}比${himself2}更关注你。</span> ${S.Bodyguard.slaveName}对你生活的奉献<span class="devotion inc">显然影响了${him}。</span>`);
			slave.trust += 40;
			slave.devotion += 20;
		} else if (tempMom.ID === V.HeadGirlID) {
			r.push(`并注意到${his2}的外貌与你如此相似。${S.HeadGirl.slaveName}对你付出的奉献<span class="devotion inc">无疑影响了${him}。</span>`);
			slave.trust += 20;
			slave.devotion += 20;
		} else if (tempMom.devotion < -50) {
			r.push(`and <span class="devotion dec">notices the look of hatred</span> on ${his2} face; a <span class="trust dec">look of terror</span> across ${his} own when ${his} eyes return to you.`);
			slave.trust -= 50;
			slave.devotion -= 50;
		} else if (tempMom.devotion < -20) {
			r.push(`and notices the <span class="devotion dec">look of defeat</span> on ${his2} face; ${he} starts to <span class="trust dec">feel uncertain</span> about ${his} future.`);
			slave.trust -= 20;
			slave.devotion -= 20;
		} else if (tempMom.trust <= 50) {
			r.push(`and notices the <span class="trust dec">look of fear</span> on ${his2} face; when ${he} 接着又瞥了你一眼，这也是 <span class="trust dec">filled with fear.</span>`);
			slave.trust -= 40;
			slave.devotion -= 30;
		} else if (tempMom.devotion <= 50) {
			r.push(`and <span class="devotion inc">notices the look of indifference</span> on ${his2} face; ${his} detached mother pushes ${him} to <span class="trust inc">trust you more.</span>`);
			slave.trust += 10;
			slave.devotion += 10;
		} else {
			r.push(`and <span class="devotion inc">notices the look of dedication</span> on ${his2} face; ${his} devoted mother pushes ${him} to <span class="trust inc">trust you more.</span>`);
			slave.trust += 20;
			slave.devotion += 20;
		}
		if (tempMom.boobs > 10000) {
			r.push(`${His}的眼睛聚焦在${tempMom.slaveName}的${tempMom.boobs}cc乳房上，仔细观察着每一个`);
			if (V.showInches === 2) {
				r.push(`inch`);
			} else {
				r.push(`centimeter`);
			}
			r.push(`因它们的庞大，但仍在 ${his2} ${tempMom.nipples},`);
			if (tempMom.lactation === 2) {
				r.push(`milk-gushing`);
			} else if (tempMom.lactation === 1) {
				r.push(`milk-leaking`);
			}
			r.push(`nipples.`);
			momInterest = "boobs";
		} else if (tempMom.bellyPreg >= 450000) {
			r.push(`${His}的目光集中在${tempMom.slaveName}那因怀有孩子而极度膨胀的肚子上，留意着${his2}紧绷皮肤下每一处明显的胎动。`);
			if (slave.readyOva >= 20) {
				r.push(`一只手抚摸着${his}自己臃肿的腹部，另一只手则滑向${his}湿润的pussy。`);
			}
			momInterest = "belly";
		} else if (tempMom.belly >= 5000) {
			r.push(`${His}的目光集中在${tempMom.slaveName}圆滚滚的腹部，着迷地盯着那陌生的隆起。`);
			if (slave.readyOva >= 20) {
				r.push(`一只手抚摸着${his}自己的腰部，另一只手则滑向了${his}湿润的阴道。`);
			}
			momInterest = "belly";
		} else if (tempMom.dick > 15) {
			r.push(`${His}的目光集中在${tempMom.slaveName}的${dickToEitherUnit(tempMom.dick).replace("es", "")}长长的阴茎上，试图理解它如何能放进一个女孩的身体里。`);
			momInterest = "dick";
		} else if (tempMom.balls > 60) {
			r.push(`${His} 的眼睛注视着 ${tempMom.slaveName} 的 ${ballsToEitherUnit(tempMom.balls).replace("es", "")} 长长的睾丸，仔细观察每一个`);
			if (V.showInches === 2) {
				r.push(`inch`);
			} else {
				r.push(`centimeter`);
			}
			r.push(`在它们巨大的尺寸面前，然后转移到不断滴落的精液上。`);
			if (tempMom.dick > 0) {
				r.push(`${his2}阴茎的顶端。`);
			} else {
				r.push(`${his2}胯部的洞。`);
			}
			momInterest = "balls";
		} else if (tempMom.hips > 2) {
			r.push(`${His} 的眼睛注视着 ${tempMom.slaveName} 异常宽大的臀部。${He} 把 ${his} 的手沿着 ${his} 自己的两侧滑下，思考着这样的奇迹是如何发生的。`);
			momInterest = "hips";
		} else if (tempMom.butt > 12) {
			r.push(`${His}的目光集中在${tempMom.slaveName}硕大的屁股上，着迷地盯着它每一丝颤动。`);
			momInterest = "butt";
		} else if (tempMom.dick > 0 && tempMom.vagina > -1) {
			r.push(`${His} 的眼睛盯着 ${tempMom.slaveName} 的下体，惊奇而困惑地注视着同时存在的阴茎和阴道。`);
		} else if (tempMom.dick === 0 && tempMom.vagina === -1 && tempMom.scrotum === 0) {
			r.push(`${His}的目光聚焦在${tempMom.slaveName}的胯部，惊奇而困惑地凝视着那里没有任何性器官。`);
		} else if (isAmputee(tempMom)) {
			r.push(`${His}的目光在${tempMom.slaveName}身上完好与残缺的肢体间来回扫视，竭力想弄明白${tempMom.slaveName}到底出了什么事。`);
		} else if (hasAnyProstheticLimbs(tempMom)) {
			r.push(`${His}的目光在${tempMom.slaveName}身上的肢体和假肢之间来回扫视，拼命想弄明白这些奇妙的东西是什么，以及${he}怎样才能拥有${his}自己的。`);
		}
	}

	if (tempDad && slave.father !== slave.mother) {
		const {
			he2, his2, He2, himself2
		} = getPronouns(tempDad).appendSuffix("2");
		r.push(`${He} 瞥了一眼${his}的父亲`);
		if (tempDad.relationship === -3) {
			if (tempDad.fetish === Fetish.MINDBROKEN) {
				r.push(`而<span class="devotion dec">注意到${his2}脸上的神情有多么</span>呆滞。${tempDad.slaveName}茫然地站在那里。${He2}甚至认不出${his2} ${daughter}，<span class="trust dec">吓到</span>可怜的${girl}。`);
				slave.trust -= 25;
				slave.devotion -= 10;
			} else if (tempDad.devotion + tempDad.trust >= 175) {
				r.push(`而 <span class="devotion inc"> 注意到 ${his2} 脸上的神情是多么开心</span>。${tempDad.slaveName} 正自豪得笑容满面，因为`);
				if (slave.mother === SID.PC) {
					r.push(`你们结合的产物。`);
				} else {
					r.push(`${his2}加入了你的后宫。`);
				}
				slave.trust += 35;
				slave.devotion += 35;
			} else if (tempDad.devotion < -20 && tempDad.trust > 20) {
				r.push(`而<span class="trust dec">注意到${his2}脸上</span>憎恨的神情。${tempDad.slaveName}朝${his2}这个不受欢迎的孽种皱起眉头，<span class="devotion inc">吓得可怜的${girl}躲进你的怀里。</span>`);
				slave.trust -= 50;
				slave.devotion += 50;
			} else if (tempDad.devotion < -20) {
				r.push(`并注意到<span class="devotion dec">失败的神情</span>在${his2}脸上。${tempDad.slaveName}立刻哭了出来当${he2}`);
				if (canSee(tempDad)) {
					r.push(`sees`);
				} else {
					r.push(`faces`);
				}
				if (slave.mother === SID.PC) {
					r.push(`你们结合的产物。`);
				} else {
					r.push(`${his2}加入了你的后宫。`);
				}
				slave.trust -= 30;
				slave.devotion -= 30;
			} else {
				r.push(`而 <span class="devotion inc"> 注意到 ${his2} 脸上的神情有多么顺从</span>。${tempDad.slaveName} 正急切地等待你对`);
				if (slave.mother === SID.PC) {
					r.push(`你们结合的产物。`);
				} else {
					r.push(`${his2}加入了你的后宫。`);
				}
				slave.trust += 25;
				slave.devotion += 25;
			}
		} else if (tempDad.ID === V.ConcubineID) {
			r.push(`并注意到<span class="devotion inc">多么开心</span>的神情。${his2}的脸上洋溢着幸福的笑容。${S.Concubine.slaveName}对${his2}加入你的后宫感到无比自豪。`);
			slave.trust += 30;
			slave.devotion += 30;
		} else if (tempDad.ID === V.BodyguardID) {
			r.push(`和<span class="trust inc">注意到${he2}比${himself2}更关注你。</span> ${S.Bodyguard.slaveName}对你生活的奉献<span class="devotion inc">显然影响了${him}。</span>`);
			slave.trust += 40;
			slave.devotion += 20;
		} else if (tempDad.ID === V.HeadGirlID) {
			r.push(`并注意到${his2}的外貌与你如此相似。${S.HeadGirl.slaveName}对你付出的奉献<span class="devotion inc">无疑影响了${him}。</span>`);
			slave.trust += 20;
			slave.devotion += 20;
		} else if (tempDad.devotion < -50) {
			r.push(`and <span class="devotion dec">notices the look of hatred</span> on ${his2} face; a <span class="trust dec">look of terror</span> across ${his} own when ${his} eyes return to you.`);
			slave.trust -= 50;
			slave.devotion -= 50;
		} else if (tempDad.devotion < -20) {
			r.push(`and notices the <span class="devotion dec">look of defeat</span> on ${his2} face; ${he} starts to <span class="trust dec">feel uncertain</span> about ${his} future.`);
			slave.trust -= 20;
			slave.devotion -= 20;
		} else if (tempDad.trust <= 50) {
			r.push(`and notices the <span class="trust dec">look of fear</span> on ${his2} face; when ${he} 接着又瞥了你一眼，这也是 <span class="trust dec">filled with fear.</span>`);
			slave.trust -= 40;
			slave.devotion -= 30;
		} else if (tempDad.devotion <= 50) {
			r.push(`and <span class="devotion inc">notices the look of indifference</span> on ${his2} face; ${his} detached father pushes ${him} to <span class="trust inc">trust you more.</span>`);
			slave.trust += 10;
			slave.devotion += 10;
		} else {
			r.push(`and <span class="devotion inc">notices the look of dedication</span> on ${his2} face; ${his} devoted father pushes ${him} to <span class="trust inc">trust you more.</span>`);
			slave.trust += 20;
			slave.devotion += 20;
		}
		if (tempDad.boobs > 10000) {
			r.push(`${His}的眼睛聚焦在${tempDad.slaveName}的${tempDad.boobs} cc乳房上，仔细观察着每一个`);
			if (V.showInches === 2) {
				r.push(`inch`);
			} else {
				r.push(`centimeter`);
			}
			r.push(`因它们的庞大，但仍在 ${his2} ${tempDad.nipples},`);
			if (tempDad.lactation === 2) {
				r.push(`milk-gushing`);
			} else if (tempDad.lactation === 1) {
				r.push(`milk-leaking`);
			}
			r.push(`nipples.`);
			dadInterest = "boobs";
		} else if (tempDad.bellyPreg >= 450000) {
			r.push(`${His}的目光集中在${tempDad.slaveName}那因怀有孩子而极度膨胀的肚子上，留意着${his2}紧绷皮肤下每一处明显的胎动。`);
			if (slave.readyOva >= 20) {
				r.push(`一只手抚摸着${his}自己臃肿的腹部，另一只手则滑向${his}湿润的pussy。`);
			}
			dadInterest = "belly";
		} else if (tempDad.belly >= 5000) {
			r.push(`${His}的目光集中在${tempDad.slaveName}圆滚滚的腹部，着迷地盯着那陌生的隆起。`);
			if (slave.readyOva >= 20) {
				r.push(`一只手抚摸着${his}自己的腰部，另一只手则滑向了${his}湿润的阴道。`);
			}
			dadInterest = "belly";
		} else if (tempDad.dick > 15) {
			r.push(`${His}的目光集中在${tempDad.slaveName}那${dickToEitherUnit(tempDad.dick).replace("es", "")}长长的鸡巴上，试图弄明白它怎么能塞进任何人的身体里。`);
			dadInterest = "dick";
		} else if (tempDad.balls > 60) {
			r.push(`${His}的眼睛紧盯着${tempDad.slaveName}那${ballsToEitherUnit(tempDad.balls).replace("es", "")}长长的睾丸，细细端详着每一`);
			if (V.showInches === 2) {
				r.push(`inch`);
			} else {
				r.push(`centimeter`);
			}
			r.push(`在它们巨大的尺寸面前，然后转移到不断滴落的精液上。`);
			if (tempDad.dick > 0) {
				r.push(`${his2}阴茎的顶端。`);
			} else {
				r.push(`${his2}胯部的洞。`);
			}
			dadInterest = "balls";
		} else if (tempDad.hips > 2) {
			r.push(`${His} 的目光集中在 ${tempDad.slaveName} 异常宽大的臀部上。${He} 把 ${his} 的手沿着 ${his} 自己的两侧滑下，思考着这样的奇迹是如何发生的。`);
			dadInterest = "hips";
		} else if (tempDad.butt > 12) {
			r.push(`${His}的目光集中在${tempDad.slaveName}硕大的屁股上，着迷地盯着它每一丝颤动。`);
			dadInterest = "butt";
		} else if (tempDad.dick > 0 && tempDad.vagina > -1) {
			r.push(`${His}的眼睛聚焦在${tempDad.slaveName}的裆部，惊奇而困惑地盯着那里同时存在阴茎和阴道的现象。`);
		} else if (tempDad.dick === 0 && tempDad.vagina === -1 && tempDad.scrotum === 0) {
			r.push(`${His}的目光聚焦在${tempDad.slaveName}的胯部，惊奇而困惑地凝视着那里没有任何性器官。`);
		} else if (isAmputee(tempDad)) {
			r.push(`${His}的目光在${tempDad.slaveName}身上完好与残缺的肢体间来回扫视，竭力想弄明白${tempDad.slaveName}到底出了什么事。`);
		} else if (hasAnyProstheticLimbs(tempDad)) {
			r.push(`${His}的目光在${tempDad.slaveName}身上的肢体和假肢之间来回扫视，拼命想弄明白这些奇妙的东西是什么，以及${he}怎样才能拥有${his}自己的。`);
		}
	}

	App.Events.addParagraph(el, r);

	r = [];

	if (tempMom && tempDad && slave.father !== slave.mother) {
		r.push(`你让 ${tempMom.slaveName} 和 ${tempDad.slaveName} 退下，以便更仔细地检查其 ${daughter}。`);
	} else if (tempMom) {
		const {his2} = getPronouns(tempMom).appendSuffix("2");
		r.push(`你打发 ${tempMom.slaveName} 离开，以便对 ${his2} ${daughter} 进行更亲密的检查。`);
	} else if (tempDad) {
		const {his2} = getPronouns(tempDad).appendSuffix("2");
		r.push(`你打发 ${tempDad.slaveName} 离开，以便对 ${his2} ${daughter} 进行更亲密的检查。`);
	}
	r.push(`你慢慢地脱下衣服，观察${his}对你的表演的反应，直到你完全赤裸地站在${him}面前。`);

	if (slave.vagina > -1) {
		if ((V.PC.dick !== 0) && (V.PC.boobs >= 300)) {
			r.push(`${He} 注意到 ${he} 和你有着相同的部位，<span class="trust inc">与一个同为女孩的人更亲近了一些</span>。`);
			slave.trust += 4;
		} else if (V.PC.dick !== 0) {
			r.push(`${He} 注意到你的私处与 ${hers} 不同，多亏了 ${isTankBaby ? 'tank' : 'nursery'} 的教导，<span class="devotion inc"> 无法移开目光。</span>`);
			slave.devotion += 4;
			if (isTankBaby && slave.energy > 40) {
				r.push(`${He}似乎对${his}的乳头和阴蒂因刺激而变硬感到有些惊讶，`);
				if (canSee(slave)) {
					r.push(`sight`);
				} else {
					r.push(`presence`);
				}
				r.push(`of your dick.`);
			}
		}
	} else if (slave.dick > 0) {
		if ((V.PC.dick !== 0) && (V.PC.boobs < 300)) {
			r.push(`${He} 注意到 ${he} 和你有着相同的部位，<span class="trust inc">与一个同为男孩的人更亲近了一些</span>。`);
			slave.trust += 4;
		} else if (V.PC.vagina !== -1) {
			r.push(`${He} 注意到你的私处与 ${hers} 不同，多亏了 ${isTankBaby ? 'tank' : 'nursery'} 的教导，<span class="devotion inc"> 无法移开目光。</span>`);
			slave.devotion += 4;
			if (isTankBaby && slave.energy > 40) {
				r.push(`${He}似乎对${his}的阴茎有些惊慌`);
				if (canAchieveErection(slave)) {
					r.push(`rapidly stiffening`);
				} else {
					r.push(`engorging`);
				}
				r.push(`to the`);
				if (canSee(slave)) {
					r.push(`sight`);
				} else {
					r.push(`presence`);
				}
				r.push(`of your pussy.`);
			}
		}
	}

	if (isTankBaby && slave.energy > 40) {
		if (((slave.attrXX > 50) || (slave.behavioralQuirk === "adores women")) && (slave.behavioralFlaw !== "hates women") && (slave.trust >= -20)) {
			if (V.PC.boobs >= 900) {
				r.push(`${He} 似乎觉得你很漂亮，因此更愿意<span class="devotion inc">尝试赢得你的认可</span>，而不是${he}原本会做的那样。${He}每次都有机会公然盯着你的胸部看。`);
				slave.devotion += 4;
			}
		}
		if ((slave.behavioralFlaw === "hates women") && (slave.devotion <= 50)) {
			if ((V.PC.dick === 0) && (V.PC.boobs >= 500)) {
				r.push(`${He} 显然并不觉得你有多大吸引力，${he} <span class="devotion dec">讨好你的意愿也比平时低</span>。`);
				slave.devotion -= 5;
			}
		}
		if (((slave.attrXY > 50) || (slave.behavioralQuirk === "adores men")) && (slave.behavioralFlaw !== "hates men") && (slave.trust >= -20)) {
			if ((V.PC.dick !== 0) && (V.PC.boobs < 300)) {
				r.push(`${He} 似乎觉得你很英俊，因此更愿意<span class="devotion inc">尝试赢得你的认可</span>，而不是${he}原本会做的那样。${He}每次都有机会盯着你的下体看。`);
				slave.devotion += 4;
			}
		}
	}

	if (V.PC.pregKnown === 1) {
		if (V.PC.career === "escort") {
			if (V.PC.preg >= 16) {
				r.push(`${He} 对你的怀孕感到着迷，以至于${he}试图做出一个动作，让${he}知道想触摸它。这一次，你允许${him}触碰你的肚子${(slave.pubertyXX === 1) ? `, since it is likely ${he} ${himself} 不久就会怀上孩子而肚子隆起` : ``}。${He}急切地把它涂满全身，然后把${his}的耳朵贴上去，惹得${his}踢了一脚、倒吸一口气作为回应。${He}本能地<span class="devotion inc">与你产生联系</span>，并<span class="trust inc">像母亲一样信任你</span>。`);
				slave.trust += 2;
				slave.devotion += 2;
			}
		} else {
			if (V.PC.preg >= 16 && V.PC.belly >= 1500) {
				r.push(`${He} 对你的怀孕感到着迷，以至于${he}试图做出一个动作，让${he}知道想触摸它。这一次，你允许${him}触碰你的肚子${(slave.pubertyXX === 1) ? `, since it is likely ${he} ${himself} 不久就会怀上孩子而肚子隆起` : ``}。${He}急切地把它涂满全身，然后把${his}的耳朵贴上去，惹得${his}踢了一脚、倒吸一口气作为回应。${He}本能地<span class="devotion inc">与你产生联系</span>，并<span class="trust inc">像母亲一样信任你</span>。`);
				slave.trust += 2;
				slave.devotion += 2;
			}
		}
	}

	if (V.PC.boobs >= 1000) {
		r.push(`现在你独自和${him}在一起，${he}似乎无法将${his}的目光从你巨大的乳房上移开。它们的每一次动作和颤动都反映在${his}的表情中。${He}舔着${his}的嘴唇，${he}注视着你挺立的乳头，但决定谁可以吮吸它们的将是你。尽管这并没有阻止${him}<span class="devotion inc">渴望</span>从你那里哺乳。`);
		slave.devotion += 5;
	}

	if (V.enduringTrust > 20) {
		if (slave.trust >= -20) {
			r.push(`${He} notices that most of the slaves ${he} 在你顶层公寓周围的人似乎信任你; in turn <span class="trust inc">${he} trusts you more too.</span>`);
			slave.trust += 2;
		}
	} else {
		if (slave.trust < 50) {
			r.push(`${He} notices that most of the slaves ${he} 在你顶层公寓周围的人似乎害怕你; in turn <span class="trust dec">${he} fears you more too.</span>`);
			slave.trust -= 2;
		}
	}
	if (V.enduringDevotion > 20) {
		if (slave.devotion >= -20) {
			r.push(`${He} sees that most of the slaves ${he} sees around your penthouse like you; in turn <span class="devotion inc">${he} likes you more too.</span>`);
			slave.devotion += 1;
		}
	} else {
		if (slave.devotion <= 50) {
			r.push(`${He} sees that most of the slaves ${he} sees around your penthouse dislike you; in turn <span class="devotion dec">${he} dislikes you more too.</span>`);
			slave.devotion -= 2;
		}
	}

	if (V.PC.career === "escort") {
		r.push(`${He}似乎<span class="trust inc">喜欢你的衣服</span>，并且<span class="devotion inc">想要一套${his}自己的</span>。`);
		slave.devotion += 1;
		slave.trust += 1;
	} else if (V.PC.career === "servant") {
		r.push(`${He}似乎<span class="trust inc">认为你的衣服很可爱</span>，并且<span class="devotion inc">想要一套${his}自己的</span>。`);
		slave.devotion += 1;
		slave.trust += 1;
	} else if (V.PC.career === "gang") { // or gang tats
		r.push(`${He}似乎<span class="trust dec">觉得你的外表很吓人。</span>`);
		slave.trust -= 5;
	}
	if (V.PC.rumor === "force") {
		r.push(`${He}似乎<span class="trust dec">被你这强硬的姿态吓坏了。</span>`);
		slave.trust -= 10;
	} else if (V.PC.rumor === "diligence") {
		r.push(`${He}似乎<span class="trust inc">觉得你的勤勉令人愉快。</span>`);
		slave.trust += 5;
	}

	if (slave.accent >= 3) {
		r.push(`${He} 对 ${V.language} 几乎一无所知，对 ${him} 正在经历的事情也几乎毫无理解。这让 ${him} <span class="trust inc"> 高兴地对 ${him},</span> 一无所知，因为 ${he} 太天真，不知道还有什么是更好的事情。`);
		slave.trust += 25;
	}

	if (V.arcologies[0].FSSupremacist >= 50) {
		if (slave.race === V.arcologies[0].FSSupremacistRace) {
			r.push(`${He} 注意到其他所有人都和 ${him} 属于同一种族，而 <span class="trust inc"> 在他们中间感到宾至如归。</span>`);
			slave.trust += 2;
		}
	}
	if (V.arcologies[0].FSSubjugationist >= 50) {
		if (slave.race === V.arcologies[0].FSSubjugationistRace) {
			r.push(`${He}注意到你其他许多奴隶都和${him}同族，<span class="trust inc">在他们中间感到很自在，</span>尽管这意味着什么。`);
			slave.trust += 2;
		}
	}
	if (V.arcologies[0].FSRepopulationFocus >= 50) {
		if (slave.readyOva > 0) {
			r.push(`${He}注意到你的生态建筑中所有圆滚滚的肚子，并<span class="trust inc">本能地对${his}装满卵的子宫感到亲切。</span>`);
			slave.trust += 2;
		}
	}
	if (V.arcologies[0].FSGenderFundamentalist >= 50) {
		r.push(`${He}注意到你的顶层公寓里有很多女孩，这让${him} <span class="trust inc">更自在。</span>`);
		slave.trust += 2;
	}
	if (V.arcologies[0].FSGenderRadicalist >= 50) {
		r.push(`${He}注意到你的顶层公寓里有很多女孩气的男孩，这让${him}<span class="trust inc">更自在。</span>`);
		slave.trust += 2;
	}
	if (V.arcologies[0].FSHedonisticDecadence >= 50) {
		if (slave.weight > 50) {
			r.push(`${He} 注意到所有肥胖奴隶在你的顶层公寓里懒散地闲晃; ${he} pats ${his} own soft belly, <span class="trust inc">feeling right at home.</span>`);
			slave.trust += 2;
		}
	}
	if (V.arcologies[0].FSPaternalist >= 50) {
		r.push(`${He}看到你的其他奴隶如此幸福，忍不住<span class="trust inc">为${himself}感到高兴</span>。`);
		slave.trust += 2;
	}
	if (V.arcologies[0].FSDegradationist >= 50) {
		r.push(`${He} 看到你经过时其他奴隶如何畏缩，不禁<span class="trust inc">在你身边感到不安。</span>`);
		slave.trust -= 5;
	}

	if (V.arcologies[0].FSPaternalistLaw === 1) {
		r.push(`${He}`);
		if (canSee(slave)) {
			r.push(`saw`);
		} else if (canHear(slave)) {
			r.push(`overheard`);
		} else {
			r.push(`passed through`);
		}
		r.push(`在去你的顶层公寓的${his}路上，看到了你的生态建筑及其社会的大部分，并对所有幸福健康的奴隶感到惊叹。${He} <span class="trust inc">开始相信</span>${he}会是他们中的一员，并<span class="devotion inc">期待</span>与所有${his}快乐的朋友们一起玩耍。`);
		slave.trust += 4;
		slave.devotion += 4;
	}

	App.Events.addParagraph(el, r);

	// Normal intro stuff
	el.append(
		App.UI.newSlaveIntro(
			slave,
			null,
			{
				tankBorn: true,
				momInterest: momInterest,
				dadInterest: dadInterest
			}
		)
	);

	return el;

	function parentNaming(parent) {
		const el = new DocumentFragment();
		const {
			he2, his2, He2, wife2
		} = getPronouns(parent).appendSuffix("2");
		if (parent.ID === V.ConcubineID) {
			App.UI.DOM.appendNewElement(
				"div",
				el,
				App.UI.DOM.link(
					`允许您的妾室为 ${his2} 取名 ${daughter}`,
					() => {
						parentNames(parent, slave);
						slave.birthName = slave.slaveName;
						jQuery(naming).empty().append(`After some careful consideration, ${parent.slaveName} picks a name ${he2} thinks you might find attractive; from now on ${his2} ${daughter} will be known as "${slave.slaveName}".`);
						jQuery(newName).empty().append(SlaveFullName(slave));
					}
				)
			);
		} else if (parent.relationship === -3 && (parent.devotion >= -20)) {
			App.UI.DOM.appendNewElement(
				"div",
				el,
				App.UI.DOM.link(
					`允许您的 ${wife2} 为 ${his2} 取名 ${daughter}`,
					() => {
						parentNames(parent, slave);
						slave.birthName = slave.slaveName;
						jQuery(naming).empty().append(`经过一番仔细考虑，${parent.slaveName} 为你的 ${daughter} 挑了一个合适的名字；从现在起 ${he2} 将被称为“${slave.slaveName}”。`);
						jQuery(newName).empty().append(SlaveFullName(slave));
					}
				)
			);
		} else if (parent.ID === V.BodyguardID) {
			App.UI.DOM.appendNewElement(
				"div",
				el,
				App.UI.DOM.link(
					`允许您的保镖为 ${his2} 取名 ${daughter}`,
					() => {
						parentNames(parent, slave);
						slave.birthName = slave.slaveName;
						jQuery(naming).empty().append(`经过一番慎重考虑，${parent.slaveName} 决定为 ${his2} 的女儿选择 "${slave.slaveName}"。${He2} 希望你能觉得这个名字与 ${his} 的地位相称。`);
						jQuery(newName).empty().append(SlaveFullName(slave));
					}
				)
			);
		} else if (parent.ID === V.HeadGirlID) {
			App.UI.DOM.appendNewElement(
				"div",
				el,
				App.UI.DOM.link(
					`允许你的女班长为 ${his2} 命名 ${daughter}`,
					() => {
						parentNames(parent, slave);
						slave.birthName = slave.slaveName;
						jQuery(naming).empty().append(`经过一番慎重考虑，${parent.slaveName}决定给${his2}的女儿取名为“${slave.slaveName}”，并希望你的其他奴隶会学会尊重这个名字。`);
						jQuery(newName).empty().append(SlaveFullName(slave));
					}
				)
			);
		} else if (parent.devotion > 50 && parent.trust > 50) {
			App.UI.DOM.appendNewElement(
				"div",
				el,
				App.UI.DOM.link(
					`Permit ${his} devoted ${parentTerm(slave, parent)}, ${parent.slaveName}, to name ${his2} ${daughter}`,
					() => {
						parentNames(parent, slave);
						slave.birthName = slave.slaveName;
						jQuery(naming).empty().append(`After some careful consideration, ${parent.slaveName} picks a name ${he2} hopes you'll like; from now on ${his2} ${daughter} will be known as "${slave.slaveName}".`);
						jQuery(newName).empty().append(SlaveFullName(slave));
					}
				)
			);
		}
		return el;
	}
};
