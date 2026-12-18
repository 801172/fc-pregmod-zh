// cSpell:ignore ibcoeffs

/** @returns {DocumentFragment} */
App.Intro.acquisition = function() {
	const el = new DocumentFragment();
	const valueOwed = (V.saveImported === 1) ? 5000 : 50000;
	const r = [];

	if (_.isArray(V.temp.careerBonusNeeded)) {
		getSlaves().filter(s => V.temp.careerBonusNeeded.includes(s.ID)).forEach(App.StartingGirls.applyCareerBonus);
		delete V.temp.careerBonusNeeded;
		delete V.temp.applyCareerBonus;
	}
	getSlaves().filter(s => s.origin === "$auto").forEach(s => App.StartingGirls.playerOrigin(s).apply());

	if (V.freshPC === 1 || V.saveImported === 0) {
		PCSetup();
	}
	if (V.policies.contraceptivesBan && V.PC.contraceptives === 1) {
		V.PC.contraceptives = 0;
	}
	SetBellySize(V.PC);

	parentSetup();
	PCChildrenCount();
	inbreedingCalc();
	if (V.plot === 1 && V.neighboringArcologies > 0) {
		V.arcologies.reduce((acc, val) => (val.direction !== 0 && val.prosperity > acc.prosperity) ? val : acc, V.arcologies[1]).rival = 1;
		V.rival.state = 2;
	}
	V.targetAgeNursery = V.minimumSlaveAge;
	resetFamilyCounters();

	delete V.temp.limitedCheatStart;

	App.UI.DOM.appendNewElement("p", el, "You've done it.");
	App.UI.DOM.appendNewElement("p", el, `你抵达了你的新生态建筑${V.arcologies[0].name}，径直前往顶层公寓输入访问代码，让${V.arcologies[0].name}系统将你识别为所有者。顶层办公室已准备好接收代码，代码验证通过。你的耳机里响起一个声音。`);
	App.UI.DOM.appendNewElement("p", el, `恭喜。我是个人助理程序，很高兴为您服务，${PlayerName()}，${V.arcologies[0].name}的新主人。我会尽可能以斜体提供有用的信息。您的新生态建筑有一些不寻常的设备。前任主人养着一小群性奴隶。因此顶层公寓设有一间身体改造工作室，可进行纹身、漂白和穿孔，还有一间自动化美容沙龙，处理头发护理之类更日常的事务。它还拥有一间远程手术室，这是一个小型手术剧场，只要您能支付费用，就可由合格外科医生远程操作。最后，它还有一套与生态建筑水培舱相连的奴隶营养系统。该系统可产出一种美味且富含蛋白质的饮品，为身体活跃的女性提供所需全部营养，同时让下消化道保持极为清洁。它甚至还能轻度提升性欲。`, ["note"]);

	r.push(`前任主人似乎是匆匆离开的。`);
	let valueGiven = 0;
	if (V.cheatMode === 1) {
		r.push(`既然你选择接管一座拥有特殊优势的生态建筑，你就获得了一群非常特殊的奴隶。`);
		r.push(App.Intro.cheatModeSlaves());
	} else if (V.saveImported === 1) {
		r.push(`由于你花了一些时间才确保你现有的奴隶都被安全转移到${V.arcologies[0].name}，前任主人得以有时间把大部分东西搬走。`);
	} else if ((V.targetArcology.fs !== "New") && (V.targetArcology.fs !== "FSNull")) {
		for (let j = 0; j < 5; j++) {
			if (valueOwed - valueGiven <= 5000) {
				break;
			}
			const slave = generateFSSlave(V.targetArcology.fs);
			const slaveCostValue = slaveCost(slave);
			if (["FSAztecRevivalist", "FSChineseRevivalist", "FSNeoImperialist", "FSRestart", "FSSlaveProfessionalism"].includes(V.targetArcology.fs)) {
				valueGiven += slaveCostValue * 4;
			} else {
				valueGiven += slaveCostValue;
			}
			newSlave(slave);
		}
		const {He, his, girl} = getPronouns(getSlaves().randomValue());
		switch (V.targetArcology.fs) {
			case "FSSupremacist":
				r.push(`他们养着一批恐惧的${V.arcologies[0].FSSupremacistRace}性奴，但她们的性训练并不完整。其中几个还在这里。`);
				break;
			case "FSSubjugationist":
				r.push(`他们特别设定了一个目标，就是尽可能多地奴役和贩卖${V.arcologies[0].FSSubjugationistRace}人。其中一些人现在还在这里。`);
				break;
			case "FSGenderRadicalist":
				r.push(`他们正在建造一个漂亮的年轻 Shemale 女仆的马厩。其中几个还在这里。他们都对男性非常有吸引力，并且擅长取悦他们。`);
				break;
			case "FSGenderFundamentalist":
				r.push(`他们保留了一群专门用于繁殖的私人奴隶。其中几个仍然在这里。她们一直被保持怀孕状态，不进行繁殖时则作为仆人工作。`);
				break;
			case "FSPaternalist":
				r.push(`他们的奴隶都得到了很好的对待。其中几个还在这里。她们被允许做女仆，甚至没有被强迫发生性关系。`);
				break;
			case "FSDegradationist":
				r.push(`他们的私人奴隶都是Fuckdolls，一些被永久地包裹在先进乳胶服中的奴隶，被改造成活生生的性玩具。其中几个还在这里。`);
				break;
			case "FSAssetExpansionist":
				r.push(`他们收藏了一些镶满珠宝的乳房作为陪伴，但他们的重点完全放在乳房扩张上，忽略了对奴隶的情感训练。其中几个仍然在这里。`);
				break;
			case "FSSlimnessEnthusiast":
				r.push(`他们养着一群苗条漂亮的女孩作为后宫，并且对她们非常好。其中几个还在这里。她们应该会非常信任新主人。`);
				break;
			case "FSTransformationFetishist":
				r.push(`他们刚刚完成了一家计划中的妓院所值得的手术增强妓女的最后润色工作。其中几个仍然在这里。她们已经习惯了卖淫。`);
				break;
			case "FSBodyPurist":
				r.push(`他们的奴隶接受过性用途训练，但健康、体能和自然外表是主要优先事项。其中几个还在这里。`);
				break;
			case "FSMaturityPreferentialist":
				r.push(`他们更愿意让自己的熟女们作为衣着暴露的仆役。其中几人仍在这里。她们并非都乐意成为性对象，但已经习惯了。`);
				break;
			case "FSYouthPreferentialist":
				r.push(`他们善待自己的年轻奴隶。其中几个仍在这里。处女被精心保留下来，但已经通过实践学会了用嘴服侍。`);
				break;
			case "FSPastoralist":
				r.push(`他们的牛娘群进展顺利，不过在产奶方面的进展比训练方面更大。其中几个还留在这里。`);
				break;
			case "FSPhysicalIdealist":
				r.push(`他们的奴隶从事卖淫，但主要是为了资助一项让她们所有人锻炼肌肉的计划，该计划已接近完成。其中几个还在这里。`);
				break;
			case "FSChattelReligionist":
				r.push(`他们通过针对那些有宗教情结的人来招募一群奴隶妓女，这些人特别容易被招募。其中几个人仍然在这里。`);
				break;
			case "FSRomanRevivalist":
				r.push(`他们仅剩的奴隶是保镖。${He}应该非常愿意将${his}的忠诚转交给你，作为${his}新主人。`);
				break;
			case "FSNeoImperialist":
				r.push(`这座生态建筑将其骑士作为被积极奴役且温顺的仆人；你发现其中一人还留在这里。${He}立即将${his}的忠诚宣誓献给你。`);
				break;
			case "FSAztecRevivalist":
				r.push(`他们维持着一组不听话的奴隶，这些奴隶被视为无可救药，以及血女祭司。由于她们自愿献身为奴，其中一人一直对生态建筑的主人保持忠诚。`);
				break;
			case "FSEgyptianRevivalist":
				r.push(`他们养着一群美丽的奴隶女孩，她们受到良好对待和训练。她们应该很愿意转而为你服务。`);
				break;
			case "FSEdoRevivalist":
				r.push(`他们花了相当大的精力来打造现代奴隶艺伎——优雅的日本奴隶，被安排为公众服务。其中几人如今仍在这里。`);
				break;
			case "FSArabianRevivalist":
				r.push(`他们亲自训练奴隶，而且从不长期保有奴隶。他们留下的奴隶都只训练了一半。`);
				break;
			case "FSChineseRevivalist":
				r.push(`他们仅剩的奴隶是首席女仆。${He}应该愿意将${his}的忠诚转交给你，作为${his}合适的上司。`);
				break;
			case "FSAntebellumRevivalist":
				r.push(`他们养着一群仆人，前任主人称他们为“家奴”。他们希望你会更善待他们，但并不信任你。`);
				break;
			case "FSRestart":
				r.push(`他们剩下的唯一一个奴隶是位绝色的${girl}。${He}对${his}自己来说聪明得过头，很可能不会信任你。`);
				break;
			case "FSRepopulationFocus":
				r.push(`他们保留了一群专用于繁殖的奴隶。其中一些人仍然在这里。他们一直被保持在高度怀孕的状态，并且在怀孕期间被使用。`);
				break;
			case "FSHedonisticDecadence":
				r.push(`他们的奴隶被极大地宠爱着；可以随意躺下、性交和吃东西。其中一些人仍然在这里，懒惰和娇惯得不愿离开。他们一看到你到来，就迫不及待地向你扑来，恳求填饱他们的肚子，并接受一次彻底的性交。`);
				break;
			case "FSIntellectualDependency":
				r.push(`他们养了几名无聊的妓女，现在正拼命向你乞求性爱。看来她们已经耗尽了所有留在身后玩具的生命力，完全不知道如何重新充电。`);
				break;
			case "FSSlaveProfessionalism":
				r.push(`他们唯一留下的奴隶把让顶层公寓为任何可能成为主人的人做好准备视为${his}使命。${He}热情地迎接你，递给你一份关于${his}技能的详细摘要以及你的新生态建筑的信息，然后平静地等待进一步指示。`);
				break;
			case "FSPetiteAdmiration":
				r.push(`他们曾有一个相当调皮的小后宫。其中几个还在这里，立刻围上来欢迎你，渴望再次见到个子更高的人。`);
				break;
			case "FSStatuesqueGlorification":
				r.push(`他们曾收藏了不少身材高大的奴隶。其中几个还留在这里。他们低头打量着你，评估着该如何最好地侍奉新主人。`);
				break;
			default:
				r.push(`错误：无效的弧光城类型`);
		}
	} else {
		r.push(`他们没能把所有个人物品都带走。由于他们`);
		if (V.targetArcology.fs === "FSNull") {
			r.push(`试图体验不同种类的性奴役，`);
		} else {
			r.push(`在掌控生态建筑期间，没有时间培养一批专门的性奴隶，`);
		}
		r.push(`他们的奴隶形形色色。`);
		const heroSlaves = App.Utils.buildHeroArray().shuffle();
		const families = App.Utils.getHeroFamilies();
		// If applicable, extract the incestuous families object from "families".
		let incestFamilies;
		if (V.seeIncest === 1) {
			incestFamilies = families.incest;
			delete families.incest;
		}
		/* Remove one member of each family from heroSlaves, and place her in a second list that we'll draw from to add her if the
			first member is acquired; leaving both in the list would essentially double the chance of acquiring them. Note that	the
			keys of "secondFamilyMembers" are the database ID's of the first members, while the values are the templates of the
			second family members. This reverses the order of keys and values in the "families" object, because it's easier to code
			it that way. (However, the keys and values for incestuous families remain are not reversed, because we need to be able
			to index by the second sibling in this case.)
		*/
		const secondFamilyMembers = {};
		for (let i = 0; i < heroSlaves.length; i++) {
			const heroSlave = heroSlaves[i];
			const heroSlaveID = heroSlave.ID;
			if (heroSlaveID in families) {
				const firstMemberID = families[heroSlaveID];
				secondFamilyMembers[firstMemberID] = heroSlave;
				heroSlaves.splice(i, 1);
				i--;
			}
		}
		let addFamilyMember = false;
		let secondMember = baseSlave();
		let slaveDatabaseID = 0;
		let secondMemberDatabaseID = 0; // We initialize this here so that we use it to set incestuous relationships.
		let isSecondMember = false;
		for (let j = 0; j < heroSlaves.length; j++) {
			let slave;
			if (addFamilyMember) {
				slave = secondMember;
				isSecondMember = true;
				addFamilyMember = false;
			} else if (valueOwed - valueGiven <= 5000) {
				break;
			} else {
				isSecondMember = false;
				const heroSlaveTemplate = heroSlaves[j];
				slaveDatabaseID = heroSlaveTemplate.ID;
				heroSlaves.splice(j, 1);
				j--;
				slave = App.Utils.getHeroSlave(heroSlaveTemplate);
				let slaveCostValue = slaveCost(slave);
				if (slaveDatabaseID in secondFamilyMembers) {
					const secondMemberTemplate = secondFamilyMembers[slaveDatabaseID];
					secondMemberDatabaseID = secondMemberTemplate.ID;
					secondMember = App.Utils.getHeroSlave(secondMemberTemplate);

					/* Check for identical twins to make them look identical. Note here that we're using the original age gap, not the lolified
						one, since there's a small chance that lolification could reduce a positive age gap to 0.
					*/
					if (secondMemberTemplate.actualAge === heroSlaveTemplate.actualAge && secondMemberTemplate.birthWeek === heroSlaveTemplate.birthWeek) {
						secondMember.natural.artSeed = slave.natural.artSeed;
					}

					/* Make sure siblings are far enough apart to allow for the younger one to gestate, or twins.

						If there were siblings in the database with skills for leadership positions dependent on age, we'd want to add code to
						make sure neither sibling gets lolified if at least one of them has such a skill, using App.Utils.oldIsGood to test
						both templates before calling getHeroSlave on either. That code hasn't been added right now because there are no
						slaves to test it on.
					*/
					const ageGap = secondMember.actualAge - slave.actualAge;
					if (ageGap === 1) {
						const minBirthWeek = slave.birthWeek - 10;
						if (secondMember.birthWeek < minBirthWeek) {
							secondMember.birthWeek = random(minBirthWeek, 51);
						}
					} else if (ageGap === 0) {
						secondMember.birthWeek = slave.birthWeek; // Fraternal twins
					} else if (ageGap === -1) {
						const maxBirthWeek = slave.birthWeek + 10;
						if (secondMember.birthWeek > maxBirthWeek) {
							secondMember.birthWeek = random(0, maxBirthWeek);
						}
					}
					slaveCostValue += slaveCost(secondMember);
					addFamilyMember = true;
				}
				if (valueGiven + slaveCostValue >= valueOwed * 2) {
					addFamilyMember = false;
					secondMemberDatabaseID = 0;
					continue; // Skip to the next slave in the list, until we find one cheap enough.
				}
				valueGiven += slaveCostValue; // For family members, cost is added for both at the same time, so doesn't need to be again in the next iteration.
			}
			const {him, he, his, himself} = getPronouns(slave);
			nationalityToAccent(slave);
			slave.oldDevotion = slave.devotion;
			slave.oldTrust = slave.trust;
			slave.health.tired = 0;
			if (isSecondMember) {
				V.heroSlavesPurchased.push(secondMemberDatabaseID);
			} else {
				V.heroSlavesPurchased.push(slaveDatabaseID);
			}

			newSlave(slave);

			// Set incestuous relationship. Checking "addFamilyMember" makes sure we only do this after both family members have been added.
			let incestTarget = undefined;
			if (V.seeIncest === 1 && !addFamilyMember && secondMemberDatabaseID in incestFamilies) {
				incestTarget = getSlaves().find(s => areSisters(s, slave) > 0)?.value;
				slave.relationship = 3;
				slave.relationshipTarget = incestTarget.ID;
				incestTarget.relationship = 3;
				incestTarget.relationshipTarget = slave.ID;
				secondMemberDatabaseID = 0;
			}

			r.push(slave.slaveName);
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`遗憾的是，心智不全，此刻正在顶层公寓里游荡。`);
			} else if (isAmputee(slave)) {
				r.push(`是四肢截肢者，相当无助，因此你可以悠闲地照料 ${him}。`);
			} else if (incestTarget) {
				const {sister} = getPronouns(incestTarget);
				r.push(`与${getSlave(slave.relationshipTarget).slaveName}保持着乱伦关系，并且刚刚开始为${him} ${sister}口交。`);
				incestTarget = undefined;
			} else if (slave.devotion < -50) {
				r.push(`相当叛逆，还试图逃跑，所以我把${him}锁在了奴隶区。`);
			} else if (slave.devotion < -20) {
				r.push(`抗拒我的命令，还曾考虑逃跑，所以我已将${him}关进了奴隶营房。`);
			} else if (slave.devotion <= 20) {
				r.push(`相当顺从，正在宿舍里等你，我相信是希望留下好印象。`);
			} else if (slave.energy > 95) {
				r.push(`是个极其出色的性瘾者，我相信${he}会非常高兴见到你。`);
			} else if (slave.fetish === "pregnancy") {
				if (slave.bellyPreg >= 500) {
					r.push(`目前正在宿舍里因${his}日益增长的怀孕而手淫，`);
					if (V.PC.belly >= 5000) {
						r.push(`一定会渴望见到你。`);
					} else {
						r.push(`我相信${he}会很乐意展示给你看。`);
					}
				} else {
					r.push(`目前正在宿舍里检查${himself}，试图判断${his}的生育能力，而我相信${he}将会是`);
					if (V.PC.belly >= 5000) {
						r.push(`渴望与你相识。`);
					} else {
						r.push(`happy to meet you.`);
					}
				}
			} else if (slave.belly >= 5000) { // had to be placed after pregnancy or it would intercept
				r.push(`目前正在宿舍里按摩${his}鼓胀的肚子。`);
			} else if (slave.fetish === "buttslut") {
				r.push(`目前正在宿舍里肛交自慰，我认为 ${he} 会很乐意见到你。`);
			} else if (slave.fetish === "cumslut") {
				r.push(`目前正在宿舍里表现出恋口癖，我相信${he}会很乐意见到你。`);
			} else if (slave.fetish === "boobs") {
				r.push(`目前正在宿舍里玩弄 ${his} 的乳头，我相信 ${he} 会很高兴见到你。`);
			} else if (slave.fetish === "humiliation") {
				r.push(`目前正在门厅向路人暴露身体，我相信${he}会乐意见你。`);
			} else if (slave.fetish === Fetish.SUBMISSIVE) {
				r.push(`目前在宿舍里，正在用床单进行自缚实验；我相信 ${he} 会很高兴见到你。`);
			} else if (slave.fetish === "dom") {
				r.push(`目前正在锻炼区保持体能；${he}喜欢在性事中采取主动，正利用这段空闲时间锻炼身体。`);
			} else if (slave.fetish === "sadist") {
				r.push(`目前就在你的办公室外；${he}喜欢凌驾于其他奴隶之上，我相信${he}意在让${himself}讨好你。`);
			} else if (slave.fetish === "masochist") {
				r.push(`是一名性受虐狂；${he}目前正在浴室里，用湿毛巾尝试自我鞭笞。`);
			} else {
				r.push(`目前在你办公室外面，我认为 ${he} 正试图保持性兴奋，以给你留下良好的第一印象。`);
			}
		}
	}
	if (valueOwed - valueGiven > 0) {
		r.push(`现场有一些贵重物品，价值${cashFormat(valueOwed - valueGiven)}。`);
		cashX((valueOwed - valueGiven), "event");
	}
	App.Events.addNode(el, r, "p", "note");

	V.averageTrust = 0;
	V.averageDevotion = 0;
	let slavesContributing = 0;
	for (const slave of getSlaves().values()) {
		updateHealth(slave);
		slave.oldDevotion = slave.devotion;
		slave.oldTrust = slave.trust;
		// AVERAGE VALUES UPDATE
		if (assignmentVisible(slave)) {
			V.averageTrust += slave.trust;
			V.averageDevotion += slave.devotion;
			slavesContributing++;
		} else {
			if (slave.assignment !== Job.CELLBLOCK && slave.assignment !== Job.ARCADE) {
				if (slave.assignment !== Job.DAIRY || V.dairyRestraintsSetting < 2) {
					V.averageTrust += slave.trust * 0.5;
					V.averageDevotion += slave.devotion * 0.5;
					slavesContributing += 0.5;
				}
			}
		}
		if (V.policies.contraceptivesBan && slave.contraceptives === 1) {
			slave.contraceptives = 0;
		}
	}
	if (slavesContributing !== 0) {
		V.averageTrust = V.averageTrust / slavesContributing;
		V.averageDevotion = V.averageDevotion / slavesContributing;
	}
	V.enduringTrust = V.averageTrust;
	V.enduringDevotion = V.averageDevotion;
	App.UI.SlaveSummary.settingsChanged();

	el.append(
		App.UI.DOM.link(
			"继续",
			() => {
				V.ui = "main";
				if (V.terrain === "urban") {
					V.slaveCostFactor = 0.85;
					V.menialSupplyFactor = 30000;
					V.menialDemandFactor = -30000;
				} else if (V.terrain === "marine") {
					V.slaveCostFactor = 1;
				} else {
					V.slaveCostFactor = 1.15;
					V.menialDemandFactor = 30000;
					V.menialSupplyFactor = -30000;
				}
				// @ts-ignore
				Save.browser.auto.save("Week Start Autosave");
			}
			, [], "Main"
		)
	);
	App.Verify.I.genePool(); // ensure the genePool records are correct
	return el;

	function PCSetup() {
		if (V.PC.vagina > 0) {
			V.PC.counter.birthsTotal = 0;
			if (isPCCareerInCategory("servant")) {
				if (V.PC.pregType !== 8) {
					if (V.PC.actualAge >= 50) {
						V.PC.counter.birthsTotal = 9;
						V.PC.counter.birthMaster = 9;
					} else if (V.PC.actualAge >= 35) {
						V.PC.counter.birthsTotal = 6;
						V.PC.counter.birthMaster = 6;
					} else if (V.PC.actualAge >= 16) {
						V.PC.counter.birthsTotal = 3;
						V.PC.counter.birthMaster = 3;
					} else if (V.PC.pubertyXX === 1) {
						V.PC.counter.birthsTotal = 2;
						V.PC.counter.birthMaster = 2;
					}
				} else { // Master kept you pregnant
					if (V.PC.actualAge >= 50) {
						V.PC.counter.birthsTotal = 70;
						V.PC.counter.birthMaster = 70;
					} else if (V.PC.actualAge >= 35) {
						V.PC.counter.birthsTotal = 40;
						V.PC.counter.birthMaster = 40;
					} else if (V.PC.actualAge >= 16) {
						V.PC.counter.birthsTotal = 16;
						V.PC.counter.birthMaster = 16;
					} else if (V.PC.pubertyXX === 1) {
						V.PC.counter.birthsTotal = 8;
						V.PC.counter.birthMaster = 8;
					}
				}
				for (const slave of getSlaves().values()) {
					if (slave.mother === SID.PC) {
						V.PC.counter.birthsTotal++;
						if (slave.father === SID.PC) {
							V.PC.counter.birthSelf++;
						} else {
							slave.father = SID.FORMERMASTER;
							V.PC.counter.birthMaster++;
						}
					}
				}
			} else if (isPCCareerInCategory("escort")) {
				for (const slave of getSlaves().values()) {
					if (slave.mother === SID.PC) {
						V.PC.counter.birthsTotal++;
						if (slave.father === SID.PC) {
							V.PC.counter.birthSelf++;
						} else {
							slave.father = SID.CLIENT;
							V.PC.counter.birthClient++;
						}
					} else if (slave.father === SID.PC) {
						slave.mother = SID.CLIENT;
					}
				}
			} else {
				for (const slave of getSlaves().values()) {
					if (slave.mother === SID.PC) {
						V.PC.counter.birthsTotal++;
						if (slave.father === SID.PC) {
							V.PC.counter.birthSelf++;
						} else {
							V.PC.counter.birthOther++;
						}
					}
				}
			}
			if (V.PC.preg > 0) {
				if (V.PC.pregType !== 8) {
					V.PC.pregType = 1;
				} else {
					V.PC.geneticQuirks.hyperFertility = 2;
				}
				if (isPCCareerInCategory("servant")) {
					V.PC.pregSource = SID.FORMERMASTER;
					if (V.PC.pregType !== 8) {
						V.PC.pregType += either(0, 0, 1);
					}
				} else if (isPCCareerInCategory("escort")) {
					V.PC.pregSource = SID.CLIENT;
				}
				WombForceFatherID(V.PC, V.PC.pregSource);
				WombUpdatePregVars(V.PC);
				discoverPregnancy(V.PC, true);
			}
		} else {
			V.PC.trueVirgin = 1;
		}
		if (V.PC.geneticQuirks.albinism === 2) {
			V.PC.skin = getGeneticSkinColor(V.PC);
			V.PC.hColor = getGeneticHairColor(V.PC);
			resetEyeColor(V.PC, "both");
		}
		if (isPCCareerInCategory("servant")) {
			if (V.PC.genes === "XX") {
				V.PC.boobsTat = "你左乳上纹着你主人的烙印。";
			} else {
				V.PC.shouldersTat = "你的左肩上纹有主人的烙印。";
			}
		} else if (V.PC.career === "prostitute" || V.PC.career === "child prostitute") {
			if (V.PC.genes === "XX") {
				V.PC.boobsTat = "你将过去当妓女时的身份证号码纹在左乳上。";
			} else {
				V.PC.buttTat = "你的左臀上刺着你做妓女时的身份证号。";
			}
		} else if (V.PC.career === "hoodlum" || V.PC.career === "street urchin") {
			V.PC.shouldersTat = "你脖子上有一个表明帮派归属的纹身。";
		}
		if (V.plot) {
			if (V.PC.actualAge <= 13) {
				V.maximumRep = 5000;
			} else if (V.PC.actualAge <= 16) {
				V.maximumRep = 10500;
			}
		}
		// PC energy init
		if (V.PC.career === "child prostitute") {
			V.PC.aphrodisiacs = 1;
			V.PC.addict = 40;
		}
		if ((V.PC.physicalAge < V.PC.pubertyAgeXY && V.PC.physicalAge < V.PC.pubertyAgeXX) || V.PC.physicalAge < 13) {
			if (isPCCareerInCategory("escort")) {
				V.PC.energy = 45;
			} else if (canAchieveErection(V.PC) || V.PC.vagina > 0) {
				V.PC.energy = 15;
			} else {
				V.PC.energy = 0;
			}
		} else if (V.PC.physicalAge < 18) {
			if (isPCCareerInCategory("escort")) {
				V.PC.energy = 75;
			} else if (canAchieveErection(V.PC) || V.PC.vagina > 0) {
				V.PC.energy = 50;
			} else {
				V.PC.energy = 35;
			}
		} else {
			if (isPCCareerInCategory("escort")) {
				V.PC.energy = 90;
			} else if (canAchieveErection(V.PC) || V.PC.vagina > 0) {
				V.PC.energy = 65;
			} else {
				V.PC.energy = 50;
			}
		}
		if (V.PC.vagina === -1 && V.PC.preferredHole !== 0) {
			// if you don'你有阴道可以't prefer it
			V.PC.preferredHole = 0;
		}
		if (V.menstruation === 1) {
			V.PC.fertPeak = 1;
			if (V.PC.pubertyXX === 1) {
				// regardless of settings, the player is aware of their own menstrual cycle
				V.PC.fertKnown = 1;
			}
		}
	}

	function parentSetup() {
		/** @type {Map<number, number>} */
		const missingMap = new Map();

		/** @param {FC.HumanState} slave */
		function checkMissingParents(slave) {
			const missingMom = missingMap.get(slave.mother);
			if (missingMom) {
				slave.mother = missingMom;
			} else if (slave.mother > 0 && !getSlave(slave.mother)) {
				missingMap.set(slave.mother, generateMissingParentID());
			}

			const missingDad = missingMap.get(slave.father);
			if (missingDad) {
				slave.father = missingDad;
			} else if (slave.father > 0 && !getSlave(slave.father)) {
				missingMap.set(slave.father, generateMissingParentID());
			}
		}
		checkMissingParents(V.PC);
		getSlaves().forEach(checkMissingParents);
	}

	function PCChildrenCount() {
		let PCPregnancies = [];
		let SPregnancies = [];
		let birthData = "";
		getSlaves().forEach(function(s) {
			PCPregnancies = [];
			SPregnancies = [];
			getSlaves().filter(s0 => s0.newGamePlus === 0).forEach(function(s1) {
				if (s1.father === s.ID && s1.mother === SID.PC) {
					birthData = s1.actualAge + " " + s1.birthWeek + " " + s1.father;
					if (!PCPregnancies.includes(birthData)) {
						PCPregnancies.push(birthData);
					}
					s.counter.PCChildrenFathered++;
					V.PC.counter.birthDegenerate++;
				}
				if (s1.father === SID.PC && s1.mother === s.ID) {
					birthData = s1.actualAge + " " + s1.birthWeek + " " + s1.mother;
					if (!SPregnancies.includes(birthData)) {
						SPregnancies.push(birthData);
					}
					s.counter.PCChildrenBeared++;
					V.PC.counter.slavesFathered++;
				}
			});
			s.counter.PCKnockedUp += PCPregnancies.length;
			s.counter.birthsTotal += SPregnancies.length;
			s.counter.timesBred += SPregnancies.length;
			V.PC.counter.slavesKnockedUp += SPregnancies.length;
		});
	}

	function inbreedingCalc() {
		const coeffSlaves = [];
		for (const slave of getSlaves().values()) {
			if (slave.newGamePlus === 0) {
				slave.inbreedingCoeff = -1;
				getGenePoolRecordWriteMode(slave).inbreedingCoeff = -1;
				coeffSlaves.push(slave);
			}
		}
		const ibcoeffs = ibc.coeff_slaves(coeffSlaves);
		for (const slave of coeffSlaves) {
			slave.inbreedingCoeff = ibcoeffs[slave.ID];
			getGenePoolRecordWriteMode(slave).inbreedingCoeff = ibcoeffs[slave.ID];
		}
	}

	/** @param {FC.FutureSociety} FS */
	function generateFSSlave(FS) {
		let slave;
		switch (FS) {
			case "FSSupremacist":
				slave = GenerateNewSlave("XX", {race: V.arcologies[0].FSSupremacistRace, disableDisability: 1});
				slave.devotion = random(25, 45);
				slave.trust = random(-25, -45);
				setHealth(slave, jsRandom(0, 20), 0, 0, 0, 0);
				slave.face = random(15, 100);
				slave.skill.oral = random(15, 35);
				slave.skill.anal = random(15, 35);
				if (slave.vagina > -1) {
					if (slave.vagina === 0) {
						slave.vagina++;
					}
					slave.skill.vaginal = random(15, 35);
				}
				slave.skill.entertainment = random(15, 35);
				slave.clothes = "uncomfortable straps";
				slave.collar = "uncomfortable leather";
				slave.shoes = "flats";
				slave.assignment = "please you";
				break;
			case "FSSubjugationist":
				slave = GenerateNewSlave("XX", {race: V.arcologies[0].FSSubjugationistRace, disableDisability: 1});
				slave.devotion = random(25, 45);
				slave.trust = random(-25, -45);
				setHealth(slave, jsRandom(0, 20), 0, 0, 0, 0);
				slave.face = random(15, 100);
				slave.skill.oral = random(15, 35);
				slave.skill.anal = random(15, 35);
				if (slave.vagina > -1) {
					if (slave.vagina === 0) {
						slave.vagina++;
					}
					slave.skill.vaginal = random(15, 35);
				}
				slave.skill.whoring = random(15, 35);
				slave.clothes = "uncomfortable straps";
				slave.collar = "uncomfortable leather";
				slave.shoes = "flats";
				slave.assignment = "whore";
				break;
			case "FSGenderRadicalist":
				slave = GenerateNewSlave("XY", {disableDisability: 1, maxAge: 25});
				slave.devotion = random(25, 45);
				slave.trust = random(15, -15);
				setHealth(slave, 100, 0, 0, 0, jsRandom(0, 20));
				slave.face = random(0, 55);
				slave.boobs += 100 * random(2, 4);
				slave.butt += random(1, 2);
				slave.attrXY = random(70, 90);
				slave.attrXX = 0;
				slave.skill.oral = random(35, 65);
				slave.skill.penetrative = random(35, 65);
				slave.skill.anal = random(35, 65);
				slave.skill.whoring = random(35, 65);
				SoftenSexualFlaw(slave);
				slave.clothes = "uncomfortable straps";
				slave.collar = "stylish leather";
				slave.shoes = "heels";
				slave.assignment = "whore";
				break;
			case "FSGenderFundamentalist":
				slave = GenerateNewSlave("XX", {minAge: V.fertilityAge, maxAge: 25, disableDisability: 1});
				slave.devotion = random(25, 45);
				slave.trust = random(-25, -45);
				setHealth(slave, jsRandom(55, 65), 0, 0, 0, 0);
				slave.face = random(15, 100);
				slave.preg = random(1, 40);
				slave.lactation = 1;
				slave.lactationDuration = 2;
				SetBellySize(slave);
				if (slave.vagina > -1) {
					if (slave.vagina === 0) {
						slave.vagina++;
					}
					slave.skill.vaginal = random(15, 35);
				}
				slave.clothes = "a nice maid outfit";
				slave.collar = "tight steel";
				slave.shoes = "flats";
				slave.assignment = "be a servant";
				break;
			case "FSPaternalist":
				slave = GenerateNewSlave("XX", {disableDisability: 1});
				slave.devotion = random(25, 45);
				slave.trust = random(55, 65);
				setHealth(slave, jsRandom(55, 65), 0, 0, 0, 0);
				slave.face = random(15, 100);
				slave.intelligence = random(0, 100);
				slave.intelligenceImplant = 30;
				slave.skill.entertainment = random(15, 35);
				slave.clothes = "conservative clothing";
				slave.collar = "none";
				slave.shoes = "flats";
				slave.assignment = "be a servant";
				break;
			case "FSDegradationist":
				slave = GenerateNewSlave("XX");
				setHealth(slave, jsRandom(0, 15), 0, 0, 0, 0);
				slave.fuckdoll = 100;
				slave.career = "a Fuckdoll";
				applyMindbroken(slave);
				slave.boobs += 100 * random(10, 20);
				slave.butt += random(2, 3);
				slave.lips = random(2, 4);
				slave.weight = random(-15, 15);
				slave.clothes = "a Fuckdoll suit";
				slave.assignment = "please you";
				break;
			case "FSAssetExpansionist":
				slave = GenerateNewSlave("XX", {disableDisability: 1});
				slave.devotion = random(25, 45);
				slave.trust = random(-15, 15);
				setHealth(slave, jsRandom(25, 45), 0, 0, 0, 0);
				slave.chem = 50;
				slave.face = random(15, 100);
				slave.boobs += 100 * random(10, 20);
				slave.butt += random(2, 3);
				slave.lips += random(0, 1);
				if (slave.balls > 0) {
					slave.balls++;
				}
				if (slave.dick > 0) {
					slave.dick++;
				}
				slave.weight = random(15, 90);
				slave.skill.oral = random(15, 35);
				slave.skill.anal = 0;
				slave.anus = 0;
				if (slave.vagina > -1) {
					if (slave.vagina === 0) {
						slave.vagina++;
					}
					slave.skill.vaginal = random(15, 35);
				}
				slave.skill.entertainment = random(15, 35);
				slave.clothes = "slutty jewelry";
				slave.collar = "pretty jewelry";
				slave.shoes = "heels";
				slave.assignment = "please you";
				break;
			case "FSSlimnessEnthusiast":
				slave = GenerateNewSlave("XX", {disableDisability: 1});
				slave.devotion = random(25, 45);
				slave.trust = random(55, 65);
				setHealth(slave, jsRandom(55, 65), 0, 0, 0, 0);
				slave.face = random(15, 100);
				slave.boobs = 100 * random(1, 4);
				slave.butt = random(1, 2);
				slave.weight = random(-25, -15);
				slave.skill.oral = random(15, 35);
				slave.skill.anal = 0;
				slave.anus = 0;
				if (slave.vagina > -1) {
					if (slave.vagina === 0) {
						slave.vagina++;
					}
					slave.skill.vaginal = random(15, 35);
				}
				slave.skill.entertainment = random(15, 35);
				slave.clothes = "a leotard";
				slave.collar = "pretty jewelry";
				slave.shoes = "flats";
				slave.assignment = "please you";
				break;
			case "FSTransformationFetishist":
				slave = GenerateNewSlave("XX", {disableDisability: 1});
				slave.devotion = random(25, 45);
				slave.trust = random(-15, 15);
				setHealth(slave, jsRandom(-15, 0), Math.max(normalRandInt(5, 3), 0), Math.max(normalRandInt(5, 3), 0), 0, 0);
				slave.faceImplant = random(40, 70);
				slave.face = Math.clamp(Math.trunc(slave.face + slave.faceImplant / 2), -100, 100);
				slave.boobsImplant = 200 * random(4, 8);
				slave.boobs += slave.boobsImplant;
				slave.boobsImplantType = "normal";
				slave.buttImplant = random(2, 4);
				slave.butt += slave.buttImplant;
				slave.buttImplantType = "normal";
				slave.lipsImplant = random(1, 2);
				slave.lips = Math.clamp(Math.trunc(slave.lipsImplant + 2), -3, 3);
				slave.weight = random(-25, -15);
				slave.skill.oral = random(15, 35);
				slave.skill.anal = random(15, 35);
				if (slave.vagina > -1) {
					if (slave.vagina === 0) {
						slave.vagina++;
					}
					slave.skill.vaginal = random(15, 35);
				}
				slave.clothes = "a string bikini";
				slave.collar = "shock punishment";
				slave.shoes = "extreme heels";
				slave.assignment = "whore";
				break;
			case "FSBodyPurist":
				slave = GenerateNewSlave("XX", {disableDisability: 1});
				slave.devotion = random(55, 65);
				slave.trust = random(25, 45);
				setHealth(slave, 100, 0, 0, 0, jsRandom(0, 20));
				slave.face = random(15, 100);
				slave.weight = random(-5, 5);
				slave.muscles = random(10, 25);
				slave.skill.oral = random(15, 35);
				slave.skill.anal = random(15, 35);
				if (slave.vagina > -1) {
					if (slave.vagina === 0) {
						slave.vagina++;
					}
					slave.skill.vaginal = random(15, 35);
				}
				slave.clothes = "a nice maid outfit";
				slave.collar = "pretty jewelry";
				slave.shoes = "heels";
				slave.assignment = "be a servant";
				break;
			case "FSMaturityPreferentialist":
				slave = GenerateNewSlave("XX", {
					minAge: 36, maxAge: 39, ageOverridesPedoMode: 1, disableDisability: 1
				});
				slave.devotion = random(55, 65);
				slave.trust = random(-15, 15);
				setHealth(slave, jsRandom(25, 45), 0, 0, 0, 0);
				slave.face = random(15, 100);
				slave.boobs += 100 * random(1, 4);
				slave.butt += random(1, 2);
				slave.weight = random(-5, 90);
				slave.skill.oral = random(15, 35);
				slave.skill.anal = random(15, 35);
				if (slave.vagina > -1) {
					if (slave.vagina === 0) {
						slave.vagina++;
					}
					slave.skill.vaginal = random(15, 35);
				}
				SoftenBehavioralFlaw(slave);
				slave.clothes = "a slutty maid outfit";
				slave.collar = "pretty jewelry";
				slave.shoes = "heels";
				slave.assignment = "be a servant";
				break;
			case "FSYouthPreferentialist":
				slave = GenerateNewSlave("XX", {maxAge: 19, disableDisability: 1});
				slave.devotion = random(25, 45);
				slave.trust = random(55, 65);
				setHealth(slave, jsRandom(25, 45), 0, 0, 0, 0);
				slave.face = random(15, 100);
				slave.boobs = 100 * random(1, 4);
				slave.natural.boobs = slave.boobs;
				slave.butt = random(1, 3);
				slave.weight = random(-25, 25);
				slave.skill.oral = random(15, 35);
				slave.skill.anal = 0;
				slave.anus = 0;
				if (slave.vagina > -1) {
					slave.skill.vaginal = 0;
					slave.vagina = 0;
				}
				slave.skill.entertainment = random(15, 35);
				slave.clothes = "a schoolgirl outfit";
				slave.collar = "pretty jewelry";
				slave.shoes = "heels";
				slave.assignment = "be a servant";
				break;
			case "FSPastoralist":
				slave = GenerateNewSlave("XX", {disableDisability: 1});
				slave.devotion = random(25, 45);
				slave.trust = random(-25, -45);
				setHealth(slave, jsRandom(25, 45), 0, 0, 0, 0);
				slave.boobs += 100 * random(10, 20);
				if (slave.balls > 0) {
					slave.balls++;
				}
				slave.lactation = 2;
				slave.lactationDuration = 2;
				slave.clothes = "Western clothing";
				slave.collar = "leather with cowbell";
				slave.shoes = "flats";
				slave.assignment = "get milked";
				break;
			case "FSPhysicalIdealist":
				slave = GenerateNewSlave("XX", {disableDisability: 1});
				slave.devotion = random(25, 45);
				slave.trust = random(25, 45);
				setHealth(slave, 100, 0, 0, 0, jsRandom(10, 40));
				slave.muscles = random(50, 100);
				slave.skill.oral = random(15, 35);
				slave.skill.anal = random(15, 35);
				if (slave.vagina > -1) {
					if (slave.vagina === 0) {
						slave.vagina++;
					}
					slave.skill.vaginal = random(15, 35);
				}
				slave.skill.whoring = random(15, 35);
				slave.clothes = "body oil";
				slave.collar = "none";
				slave.shoes = "none";
				slave.assignment = "whore";
				break;
			case "FSChattelReligionist":
				slave = GenerateNewSlave("XX", {disableDisability: 1});
				slave.devotion = random(55, 65);
				slave.trust = random(55, 65);
				setHealth(slave, jsRandom(0, 15), 0, 0, 0, 0);
				if (slave.vagina === 0) {
					slave.vagina++;
				}
				slave.skill.whoring = random(10, 20);
				slave.behavioralFlaw = "none";
				slave.behavioralQuirk = "sinful";
				slave.clothes = "a chattel habit";
				slave.collar = "heavy gold";
				slave.shoes = "flats";
				slave.assignment = "whore";
				break;
			case "FSRomanRevivalist":
				slave = GenerateNewSlave("XX", {maxAge: 19, disableDisability: 1});
				slave.devotion = 100;
				slave.trust = random(55, 65);
				setHealth(slave, 100, 0, 0, 0, jsRandom(10, 30));
				slave.face = random(0, 55);
				slave.muscles = random(25, 50);
				slave.skill.combat = 70;
				slave.behavioralFlaw = "none";
				slave.behavioralQuirk = "fitness";
				slave.clothes = "a toga";
				slave.collar = "pretty jewelry";
				slave.shoes = "flats";
				slave.assignment = "guard you";
				V.BodyguardID = slave.ID;
				break;
			case "FSNeoImperialist":
				slave = GenerateNewSlave("XX", {
					minAge: 16, maxAge: 28, race: "white", disableDisability: 1
				});
				slave.devotion = 100;
				slave.trust = random(55, 65);
				setHealth(slave, 100, 0, 0, 0, jsRandom(10, 30));
				slave.face = random(20, 75);
				slave.muscles = random(25, 60);
				slave.skill.combat = 70;
				slave.behavioralFlaw = "none";
				slave.behavioralQuirk = "fitness";
				slave.skill.entertainment = random(15, 35);
				slave.clothes = "a tight Imperial bodysuit";
				slave.shoes = "flats";
				slave.assignment = "guard you";
				V.BodyguardID = slave.ID;
				break;
			case "FSAztecRevivalist":
				slave = GenerateNewSlave(null, {race: "latina", nationality: "Mexican", disableDisability: 1});
				slave.accent = 0;
				slave.devotion = 75;
				slave.trust = 75;
				setHealth(slave, jsRandom(-20, 20), 0, 0, 0, 0);
				slave.muscles = random(50, 75);
				slave.skill.combat = 70;
				slave.sexualFlaw = "malicious";
				slave.behavioralQuirk = "none";
				slave.clothes = "a huipil";
				slave.collar = "pretty jewelry";
				slave.shoes = "none";
				slave.assignment = "be your Head Girl";
				V.HeadGirlID = slave.ID;
				break;
			case "FSEgyptianRevivalist":
				slave = GenerateNewSlave("XX", {disableDisability: 1});
				slave.devotion = random(25, 45);
				slave.trust = random(25, 45);
				setHealth(slave, jsRandom(25, 45), 0, 0, 0, 0);
				slave.face = random(15, 100);
				slave.skill.oral = random(15, 35);
				slave.skill.anal = random(15, 35);
				if (slave.vagina > -1) {
					if (slave.vagina === 0) {
						slave.vagina++;
					}
					slave.skill.vaginal = random(15, 35);
				}
				slave.skill.entertainment = random(15, 35);
				SoftenSexualFlaw(slave);
				slave.clothes = "slutty jewelry";
				slave.collar = "ancient Egyptian";
				slave.shoes = "flats";
				slave.assignment = "please you";
				break;
			case "FSEdoRevivalist":
				slave = GenerateNewSlave(null, {race: "asian", nationality: "Japanese", disableDisability: 1});
				slave.accent = 0;
				slave.devotion = random(25, 45);
				slave.trust = random(25, 45);
				setHealth(slave, jsRandom(25, 45), 0, 0, 0, 0);
				slave.face = random(15, 100);
				slave.intelligence = random(0, 100);
				slave.intelligenceImplant = 30;
				slave.skill.entertainment = 100;
				slave.clothes = "a kimono";
				slave.collar = "satin choker";
				slave.shoes = "heels";
				slave.assignment = "serve the public";
				break;
			case "FSArabianRevivalist":
				slave = GenerateNewSlave("XX", {disableDisability: 1});
				slave.devotion = random(25, 45);
				slave.trust = random(-15, 15);
				setHealth(slave, jsRandom(25, 45), 0, 0, 0, 0);
				slave.face = random(15, 100);
				slave.intelligence = random(-15, 80);
				slave.intelligenceImplant = 0;
				slave.clothes = "harem gauze";
				slave.collar = "uncomfortable leather";
				slave.shoes = "flats";
				slave.assignment = "take classes";
				break;
			case "FSChineseRevivalist":
				slave = GenerateNewSlave(null, {
					race: "asian", nationality: "Chinese", minAge: 36, maxAge: 38, ageOverridesPedoMode: 1, disableDisability: 1
				});
				slave.devotion = random(55, 65);
				slave.trust = random(25, 45);
				setHealth(slave, jsRandom(25, 45), 0, 0, 0, 0);
				slave.face = random(0, 55);
				slave.accent = 0;
				slave.intelligence = 100;
				slave.intelligenceImplant = 30;
				slave.skill.oral = 100;
				slave.skill.anal = 100;
				if (slave.vagina > -1) {
					if (slave.vagina === 0) {
						slave.vagina++;
					}
					slave.skill.vaginal = 100;
				}
				if (canAchieveErection(slave)) {
					slave.skill.penetrative = 100;
				}
				slave.skill.entertainment = 100;
				slave.skill.whoring = 100;
				SoftenBehavioralFlaw(slave);
				SoftenSexualFlaw(slave);
				slave.clothes = "a slutty qipao";
				slave.collar = "pretty jewelry";
				slave.shoes = "heels";
				slave.assignment = "be your Head Girl";
				V.HeadGirlID = slave.ID;
				break;
			case "FSAntebellumRevivalist":
				slave = GenerateNewSlave("XX", {
					race: "black", nationality: "American", minAge: 18, maxAge: 24, ageOverridesPedoMode: 1, disableDisability: 1
				});
				slave.devotion = random(-20, 25);
				slave.trust = random(-55, -20);
				setHealth(slave, jsRandom(25, 45), 0, 0, 0, 0);
				slave.accent = 1;
				slave.face = random(10, 45);
				slave.accent = 2;
				slave.intelligence = jsRandom(-50, 25);
				slave.skill.oral = jsRandom(20, 40);
				slave.skill.anal = jsRandom(20, 40);
				if (slave.vagina > -1) {
					if (slave.vagina === 0) {
						slave.vagina++;
					}
					slave.skill.vaginal = 15;
				}
				slave.skill.entertainment = 15;
				slave.skill.whoring = 15;
				SoftenBehavioralFlaw(slave);
				SoftenSexualFlaw(slave);
				slave.collar = "uncomfortable leather";
				slave.clothes = "a slutty maid outfit";
				slave.armAccessory = "elbow gloves";
				slave.legAccessory = "long stockings";
				slave.shoes = "heels";
				slave.assignment = "be a servant";
				slave.custom.desc = "$He说话带着旧南方奴隶那种低贱的口音。";
				slave.slaveName = App.Data.misc.antebellumSlaveNames.random();
				slave.slaveSurname = App.Data.misc.antebellumSlaveSurnames.random();
				break;
			case "FSRestart":
				slave = GenerateNewSlave("XX", {disableDisability: 1});
				slave.devotion = -100;
				slave.trust = -100;
				setHealth(slave, jsRandom(80, 90), 0, 0, 0, 0);
				slave.intelligence = 100;
				slave.intelligenceImplant = 30;
				slave.face = 100;
				slave.faceShape = "sensual";
				slave.skill.oral = random(35, 75);
				slave.skill.anal = random(35, 75);
				if (slave.vagina > -1) {
					if (slave.vagina === 0) {
						slave.vagina++;
					}
					slave.skill.vaginal = random(35, 75);
				}
				slave.skill.entertainment = random(15, 35);
				slave.skill.whoring = 0;
				SoftenSexualFlaw(slave);
				slave.clothes = "a ball gown";
				slave.shoes = "flats";
				slave.assignment = Job.REST;
				break;
			case "FSRepopulationFocus":
				slave = GenerateNewSlave("XX", {
					minAge: V.fertilityAge + 3, maxAge: 25, ageOverridesPedoMode: 1, disableDisability: 1
				});
				slave.devotion = random(25, 45);
				slave.trust = random(-25, -45);
				setHealth(slave, jsRandom(55, 65), 0, 0, 0, 0);
				slave.face = random(15, 100);
				slave.preg = random(10, 40);
				slave.pregType = random(3, 8);
				slave.lactation = 1;
				slave.lactationDuration = 2;
				SetBellySize(slave);
				slave.counter.birthsTotal = 5;
				slave.bellySag = 20;
				slave.bellySagPreg = 20;
				if (slave.vagina > -1) {
					slave.vagina = 4;
					slave.skill.vaginal = random(15, 35);
				}
				slave.clothes = "a nice maid outfit";
				slave.shoes = "flats";
				slave.assignment = "please you";
				break;
			case "FSHedonisticDecadence":
				slave = GenerateNewSlave("XX", {maxAge: 25, disableDisability: 1});
				slave.devotion = random(25, 45);
				slave.trust = random(-25, -45);
				setHealth(slave, jsRandom(-20, 20), 0, 0, 0, 0);
				slave.face = random(15, 40);
				slave.boobs += 100 * random(3, 6);
				slave.butt += random(2, 5);
				slave.weight = random(100, 200);
				slave.skill.oral = random(15, 35);
				slave.skill.anal = random(15, 35);
				slave.anus = 2;
				if (slave.vagina > -1) {
					slave.skill.vaginal = random(15, 35);
					slave.vagina = 3;
				}
				if (canAchieveErection(slave)) {
					slave.skill.penetrative = random(15, 35);
				}
				slave.skill.entertainment = 0;
				slave.energy = random(60, 80);
				slave.behavioralFlaw = "gluttonous";
				slave.clothes = "attractive lingerie";
				slave.shoes = "flats";
				slave.diet = "fattening";
				slave.rules.living = "luxurious";
				slave.assignment = Job.REST;
				break;
			case "FSIntellectualDependency":
				slave = GenerateNewSlave("XX", {minAge: 14, maxAge: 18, disableDisability: 1});
				setHealth(slave, jsRandom(55, 65), 0, 0, 0, 0);
				slave.devotion = random(45, 65);
				slave.trust = random(-15, 45);
				slave.face = random(30, 100);
				slave.energy = 100;
				slave.weight = random(-25, -15);
				slave.skill.oral = 0;
				slave.skill.anal = 0;
				slave.skill.vaginal = 0;
				slave.skill.entertainment = 0;
				slave.skill.whoring = 0;
				slave.intelligence = -100;
				slave.intelligenceImplant = 0;
				if (slave.vagina === 0) {
					slave.vagina++;
				}
				slave.anus++;
				break;
			case "FSSlaveProfessionalism":
				slave = GenerateNewSlave("XX", {minAge: 18, maxAge: 25, disableDisability: 1});
				slave.devotion = 100;
				slave.trust = 20;
				setHealth(slave, 80, 0, 0, 0, jsRandom(10, 30));
				slave.face = random(30, 100);
				slave.energy = 10;
				slave.weight = random(-15, 5);
				slave.skill.oral = 100;
				slave.skill.anal = 100;
				slave.skill.vaginal = 100;
				slave.skill.penetrative = 100;
				slave.skill.entertainment = 100;
				slave.skill.whoring = 100;
				slave.intelligence = 100;
				slave.intelligenceImplant = 30;
				slave.accent = 0;
				SoftenBehavioralFlaw(slave);
				SoftenSexualFlaw(slave);
				slave.clothes = "a nice maid outfit";
				slave.collar = "pretty jewelry";
				slave.assignment = "be your Head Girl";
				V.HeadGirlID = slave.ID;
				break;
			case "FSPetiteAdmiration":
				slave = GenerateNewSlave("XX", {minAge: 14, maxAge: 18, disableDisability: 1});
				slave.devotion = random(55, 65);
				slave.trust = random(-15, 15);
				setHealth(slave, jsRandom(25, 45), 0, 0, 0, 0);
				slave.face = random(15, 100);
				if (slave.height >= 150) {
					slave.height = Height.random(slave, {limitMult: [-3, -1]});
					if (slave.height >= 150) {
						slave.height = Height.random(slave, {limitMult: [-4, -2]});
						if (slave.height >= 150) {
							slave.height = random(90, 130);
							slave.geneticQuirks.dwarfism = 2;
						}
					}
					slave.natural.height = slave.height;
				}
				slave.skill.oral = random(35, 65);
				slave.skill.anal = random(15, 35);
				if (slave.vagina > -1) {
					if (slave.vagina === 0) {
						slave.vagina++;
					}
					slave.skill.vaginal = random(15, 35);
				}
				slave.clothes = "a succubus outfit";
				slave.legAccessory = "long stockings";
				slave.assignment = "please you";
				break;
			case "FSStatuesqueGlorification":
				slave = GenerateNewSlave("XX", {
					minAge: 18, maxAge: 30, ageOverridesPedoMode: 1, disableDisability: 1
				});
				slave.devotion = random(55, 65);
				slave.trust = random(-15, 15);
				setHealth(slave, jsRandom(25, 45), 0, 0, 0, 0);
				slave.face = random(15, 100);
				slave.weight = random(-5, 5);
				slave.muscles = random(20, 40);
				if (slave.height < 185) {
					slave.height = Height.random(slave, {limitMult: [1, 3]});
					if (slave.height < 185) {
						slave.height = Height.random(slave, {limitMult: [2, 4]});
						if (slave.height < 185) {
							slave.height = random(200, 264);
							slave.geneticQuirks.gigantism = 2;
						}
					}
					slave.natural.height = slave.height;
				}
				slave.skill.oral = random(15, 35);
				slave.skill.anal = random(15, 35);
				if (slave.vagina > -1) {
					if (slave.vagina === 0) {
						slave.vagina++;
					}
					slave.skill.vaginal = random(15, 35);
				}
				slave.clothes = "slutty business attire";
				slave.shoes = "heels";
				slave.assignment = "please you";
				break;
			default:
				r.push(`错误：无效的弧光城类型`);
		}
		slave.origin = "你随生态建筑一起获得了 $him。";
		slave.career = "a slave";
		return slave;
	}
};
