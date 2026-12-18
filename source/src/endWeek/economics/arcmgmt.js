// cSpell:ignore LSCD

/** @returns {DocumentFragment} */
App.EndWeek.arcManagement = function() {
	const el = new DocumentFragment();
	const secExpImmigrationBonus = App.Mods.SecExp.propagandaEffects("immigration");
	let r;
	let enslaved;
	let rentMultiplier = 1;
	let AWeekGrowth = V.AGrowth;
	// formula to calculate localEcon effect
	let econMult = (1/(1 + 5 * Math.sqrt(Math.trunc(100000/50-1000)/8.5)/100));
	if (V.localEcon >= 100) {
		econMult = (1 + 1.15 * (Math.trunc(1000-100000/200)/8.5)/100);
	}

	if (V.useTabs === 0) {
		App.UI.DOM.appendNewElement("h2", el, "Arcology Management");
	}
	const schoolNumber = App.Utils.schoolCounter();

	App.UI.DOM.appendNewElement("p", el, ownershipReport(false));

	/* Sexual Satisfaction */
	if (FutureSocieties.isActive('FSDegradationist')) {
		if (V.arcadeDemandDegResult === 1) {
			appendDiv(`由于市民发现可供当作性对象对待的奴隶太少，你让奴隶被视作非人的努力受到阻碍。结果，<span class="red">朝向堕落主义社会的发展受到损害</span>。`);
		} else if (V.arcadeDemandDegResult === 2) {
			appendDiv(`你试图将奴隶视为非人的努力略受阻碍，因为公民们发现周围没有足够多可供当作性对象的奴隶。<span class="red">向堕落主义社会的发展因此受到轻微损害</span>。`);
		} else if (V.arcadeDemandDegResult === 3) {
			appendDiv(`你的市民原本期望看到更多奴隶可作性对象使用，但目前抱怨还不够多，不足以损害你的社会发展。`);
		} else if (V.arcadeDemandDegResult === 4) {
			appendDiv(`你的公民发现自己被随时准备被贬低并当作性对象的奴隶包围，这<span class="green">有助于建立你的堕落主义社会。</span>`);
		} else if (V.arcadeDemandDegResult === 5) {
			appendDiv(`你正在为公民提供足够数量的奴隶作为性对象，这正是你的堕落主义社会所期望的。`);
		}
	}

	for (const societyClass of ["lower", "middle", "upper", "top"]) {
		$(el).append(supplyPoliciesReport(societyClass));
	}
	/* New Population
	Populations depend on the 'demand' for them. People flock to the Free City when there are jobs. Jobs for lower class people depend on prosperity and the need for labor from other classes. They compete with slaves for work.
	More elite citizens require their own slaves and will cause the population of slaves to increase as they move in. FS and policies will impact how many slaves they desire and how productive they are. The PC'的仆役也在生态建筑内争夺劳动力。奴隶现在可以'expire', speed depends on FS and policies. Default lifespan for menials is an average of ~4 years. */

	let FSScore = 0; /* FS progress for tourism */
	let	slaveDemandU = 1; /* Changes to upperClass slave demand */
	let	slaveDemandT = 1; /* Changes to topClass slave demand */
	let	expirationFS = 0.005; /* Changes to likelihood of slave death */
	let expirationLC = 0.003; /* Changes to likelihood of lowerClass death */
	let expirationMC = 0.002; /* Changes to likelihood of middleClass death */
	let expirationUC = 0.001; /* Changes to likelihood of upperClass death */
	let expirationTC = 0.001; /* Changes to likelihood of topClass death */
	let	slaveProductivity = 0.8; /* Changes to slave productivity*/
	let	lowerClass = 0; /* Fixed amount of changes to lowerClass interest to move in*/
	let	lowerClassP = 1; /* Scaling changes to lowerClass interest ("stacking bonus")*/
	let	welfareFS = 0.004; /* Changes to likelihood of lowerClass getting enslaved*/
	let	middleClass = 0; /* See lowerClass examples for the rest of these*/
	let	middleClassP = 1;
	let	upperClass = 0;
	let	upperClassP = 1;
	let	topClass = 0;
	let	topClassP = 1;

	el.append(fsImpact());
	el.append(policiesImpact());

	const schoolSubsidy = Array.from(App.Data.misc.schools.keys()).reduce((acc, current) => acc + V[current].subsidize, 0);
	middleClass += (schoolSubsidy) * 40;
	middleClassP *= 1 + (schoolSubsidy) * 0.005;

	r = [];
	r.push(slaveRetirement());
	r.push(expiration());
	App.Events.addParagraph(el, r);

	citizenToSlave();

	V.GDP = Math.trunc(((V.NPCSlaves + V.menials) * 0.35 * slaveProductivity) + (V.lowerClass * 0.35) + (V.middleClass * 0.75) + (V.upperClass * 2) + (V.topClass * 10)) / 10;
	const frozen = isFrozen();

	if (!frozen) {
		const apartments = denseApartments();
		if (apartments.length > 0) {
			App.Events.addParagraph(el, apartments);
		}
	}

	const menialWorkAvailable = processDemand(frozen);

	V.ASlaves = V.NPCSlaves + V.menials + V.fuckdolls + V.menialBioreactors;
	if (V.secExpEnabled > 0) {
		V.ASlaves += (V.SecExp.buildings.secHub ? V.SecExp.buildings.secHub.menials : 0) + App.Mods.SecExp.Manpower.employedSlave;
	}
	V.ACitizens = V.lowerClass + V.middleClass + V.upperClass + V.topClass;
	const percentageOfPop = (n) => Math.trunc((n / (V.ACitizens + V.ASlaves)) * 1000) / 10;
	appendDiv(`${V.arcologies[0].name} is home to the following:`);
	const table = App.UI.DOM.appendNewElement("table", el);
	App.UI.DOM.makeRow(table, `Citizens`, `${num(V.ACitizens)}`, `${percentageOfPop(V.ACitizens)}%`);
	App.UI.DOM.makeRow(table, `Lower Class Citizens`, `${num(V.lowerClass)}`, `${percentageOfPop(V.lowerClass)}%`);
	App.UI.DOM.makeRow(table, `Middle Class Citizens`, `${num(V.middleClass)}`, `${percentageOfPop(V.middleClass)}%`);
	App.UI.DOM.makeRow(table, `Upper Class Citizens`, `${num(V.upperClass)}`, `${percentageOfPop(V.upperClass)}%`);
	App.UI.DOM.makeRow(table, `Millionaires`, `${num(V.topClass)}`, `${percentageOfPop(V.topClass)}%`);
	App.UI.DOM.makeRow(table, `Slaves`, `${num(V.ASlaves)}`, `${percentageOfPop(V.ASlaves)}%`);

	r = [];
	if (V.arcologies[0].FSSupremacistLawME === 1) {
		r.push(`The citizenry is entirely ${V.arcologies[0].FSSupremacistRace}.`);
	}
	if (V.arcologies[0].FSRomanRevivalistLaw === 1) {
		r.push(`市民以尚武职责为荣，即使休班时也偏爱穿着实用简朴的服装。`);
	}
	if (V.arcologies[0].FSNeoImperialistLaw1 === 1) {
		r.push(`You can occasionally see an Imperial Knight in full, noble battle-dress coordinating groups of organized citizen's militias, dressed in uniform liveries. Your citizens take pride in their fighting abilities.`);
	}
	if (V.arcologies[0].FSAntebellumRevivalistLaw1 === 1) {
		r.push(`将奴隶主奉为你的生态建筑中重要成员的法律，显然已经让他们得意忘形; 富裕的公民趾高气扬地走过，身后跟着一群奴隶。 `);
	}
	if (V.arcologies[0].FSAntebellumRevivalistLaw2 === 1) {
		r.push(`公民们自行组织成众多民兵队伍，每个成员都自豪地自备装备，随时准备保卫他们的新家园，抵御任何侵略者。`);
	}
	if (V.arcologies[0].FSGenderRadicalistDecoration === 100) {
		r.push(`每一个奴隶都是女性，因为她拥有可供肏弄的屁眼。`);
	} else if (V.arcologies[0].FSGenderFundamentalistSMR === 1) {
		r.push(`几乎所有显要公民都是正直的人，而奴隶人口几乎完全由女性构成。`);
	}
	if (V.arcologies[0].FSEgyptianRevivalistLaw === 1) {
		r.push(`公民与奴隶之间，尤其是奴隶兄弟姐妹之间，亲密关系十分常见。`);
	} else if (V.arcologies[0].FSEgyptianRevivalistIncestPolicy === 1) {
		r.push(`公民、奴隶与兄弟姐妹之间的亲密关系十分常见。`);
	}
	if (V.arcologies[0].FSSubjugationistLawME === 1) {
		r.push(`${capFirstChar(V.arcologies[0].FSSubjugationistRace)} 亚人类构成了奴隶的大多数。`);
	}
	if (V.arcologies[0].FSChattelReligionistLaw === 1) {
		r.push(`奴隶群体整体上异常安于自己的身份。`);
	}
	if (V.arcologies[0].FSPaternalistLaw === 1) {
		r.push(`奴隶们得到了良好的照料，有时很难分辨奴隶与公民。`);
	} else if (V.arcologies[0].FSDegradationistLaw === 1) {
		r.push(`大多数奴隶都是近期被捕获的，因为在此扎根的残酷社会很快就会把人消耗殆尽。`);
	}
	if (V.arcologies[0].FSBodyPuristLaw === 1) {
		r.push(`普通奴隶相当健康。`);
	} else if (V.arcologies[0].FSTransformationFetishistSMR === 1) {
		if (V.arcologies[0].FSTransformationFetishistResearch === 1) {
			r.push(`Breast implants are almost universal;`);
			if (!FutureSocieties.isActive('FSSlimnessEnthusiast')) {
				r.push(`在奴隶群体中，M罩杯的胸部属于低于平均水平。`);
			} else {
				r.push(`即便是最纤细的奴隶，也长着一对过分圆润的胸部气球。`);
			}
		} else {
			r.push(`Breast implants are almost universal;`);
			if (!FutureSocieties.isActive('FSSlimnessEnthusiast')) {
				r.push(`在奴隶群体中，D 罩杯的胸部属于低于平均水平的尺寸。`);
			} else {
				r.push(`即便是最纤细的奴隶，也长着一对过分圆润的胸部气球。`);
			}
		}
	}
	if (V.arcologies[0].FSIntellectualDependencySMR === 1) {
		r.push(`普通奴隶完全依赖其主人。`);
	} else if (V.arcologies[0].FSSlaveProfessionalismSMR === 1) {
		r.push(`普通奴隶完全有能力代表其主人行事。`);
	}
	if (V.arcologies[0].FSSlimnessEnthusiastSMR === 1) {
		r.push(`大多数奴隶相当苗条且身体健康。`);
	} else if (V.arcologies[0].FSAssetExpansionistSMR === 1) {
		r.push(`这座生态建筑的药品消耗量令人惊叹，因为奴隶生长激素几乎无处不在。`);
	}
	if (V.arcologies[0].FSPetiteAdmirationSMR === 1) {
		r.push(`奴隶很容易辨认，但由于身材矮小，在人群中却很难找到。`);
	} else if (V.arcologies[0].FSStatuesqueGlorificationSMR === 1) {
		r.push(`${V.arcologies[0].name}'s`);
		if (V.arcologies[0].FSStatuesqueGlorificationLaw === 1) {
			r.push(`entire`);
		} else {
			r.push(`slave`);
		}
		r.push(`居民比大多数访客都要高大。`);
	}
	if (V.arcologies[0].FSRepopulationFocusLaw === 1) {
		r.push(`生态建筑里许多女性都怀孕了。`);
	} else if (V.arcologies[0].FSRepopulationFocusSMR === 1) {
		r.push(`生态建筑里大多数奴隶都怀孕了。`);
	} else if (V.arcologies[0].FSRestartLaw === 1) {
		r.push(`你的许多平民已经同意接受绝育手术。`);
	} else if (V.arcologies[0].FSRestartSMR === 1) {
		r.push(`你的生态建筑中的许多奴隶都不育。`);
	}
	if (V.arcologies[0].FSPastoralistLaw === 1) {
		r.push(`大量低贱的奴隶劳动力都在为生态建筑中的数百头人类牲畜服务。`);
	}
	if (V.arcologies[0].FSPhysicalIdealistSMR === 1) {
		r.push(`生态建筑必须进口大量营养蛋白质来滋养其奴隶。`);
	}
	if (V.arcologies[0].FSHedonisticDecadenceSMR === 1) {
		r.push(`生态建筑必须进口大量增肥食物来把奴隶们养肥。`);
	}
	r.push(`民意调查显示最具吸引力的年龄是 ${V.idealAge}.`);
	if (V.policies.idealAge) {
		if (V.targetIdealAge !== V.idealAge) {
			r.push(`你利用自己的财富和个人影响力试图将其转向 ${V.targetIdealAge}`);
			V.idealAgeAdoption += V.rep / 100;
			if (V.idealAgeAdoption > 100) {
				const adoptionModifier = Math.floor(V.idealAgeAdoption / 100);
				if (V.targetIdealAge > V.idealAge) {
					V.idealAge = Math.clamp(Math.floor(V.idealAge + adoptionModifier), V.idealAge, V.targetIdealAge);
				} else {
					V.idealAge = Math.clamp(Math.floor(V.idealAge - adoptionModifier), V.idealAge, V.targetIdealAge);
				}
				if (adoptionModifier > 1) {
					r.push(`and, with your peerless reputation, ${V.idealAge === V.targetIdealAge ? `find it <span class="green">accepted wholeheartedly` : `<span class="green">quickly gain support`}.</span>`);
				} else if (V.idealAge === V.targetIdealAge) {
					// TODO:
				} else {
					r.push(r.pop() + `, 但审美趣味不会迅速改变，所以最终定在 ${V.idealAge}.`);
				}
				V.idealAgeAdoption = V.idealAgeAdoption - (100 * adoptionModifier);
			} else {
				if (V.idealAgeAdoption <= 0) {
					r.push(r.pop() + `; unfortunately, your efforts <span class="red">have no effect</span> 关于他人认为什么具有性吸引力，因此它仍停留在原处。`);
				} else {
					r.push(`and make <span class="yellow">some progress</span> 在此过程中，但就目前而言，社会的审美趣味并未改变。`);
				}
			}
		} else {
			V.policies.idealAge = 0;
		}
	}

	if (V.ACitizens > V.ASlaves * 2) { /* This will need to go away Eventually*/
		r.push(`由于大多数公民没有性奴隶, <span class="yellowgreen">对性服务的需求非常强烈。</span>`);
	} else if (V.ACitizens > V.ASlaves) {
		r.push(`由于许多公民没有性奴隶, <span class="yellowgreen">对性服务的需求很旺盛。</span>`);
	} else if (V.ACitizens > V.ASlaves * 0.5) {
		r.push(`由于许多市民都养有私人性奴隶, <span class="yellow">对性服务的需求仅为中等。</span>`);
	} else if (V.ACitizens > V.ASlaves * 0.25) {
		r.push(`由于大多数市民至少养有一名性奴隶, <span class="gold">当地对性服务的需求很低,</span> 不过雅筑的访客总能使需求维持在一定的最低水平之上。`);
	} else {
		r.push(`由于你的大多数公民如今都拥有私人的性奴后宫, <span class="gold">当地对性服务的需求非常低,</span> 不过雅筑的访客总能使需求维持在一定的最低水平之上。`);
	}
	App.Events.addParagraph(el, r);
	r = [];

	if (V.arcologies[0].FSPaternalistLaw === 1) {
		rentMultiplier *= 0.95;
		r.push(`能够证明自己戒绝某些行为的租户可获得租金减免。`);
	}
	if (V.arcologies[0].FSYouthPreferentialistLaw === 1) {
		rentMultiplier *= 0.95;
		r.push(`年轻公民可获得租金补贴，以鼓励年轻人加入你生态建筑的自由人口。`);
	} else if (V.arcologies[0].FSMaturityPreferentialistLaw === 1) {
		rentMultiplier *= 0.95;
		r.push(`年长公民可获得租金补贴，以鼓励成熟人士加入你生态建筑的自由人口。`);
	}
	if (V.arcologies[0].FSPetiteAdmirationLaw === 1) {
		rentMultiplier *= 0.95;
		r.push(`向公民提供租金补贴，以鼓励他们选择身高远低于自己的伴侣和后宫成员。`);
	} else if (V.arcologies[0].FSStatuesqueGlorificationLaw === 1) {
		rentMultiplier *= 0.95;
		r.push(`高个子市民可获得租金补贴，费用由矮个子市民承担，以鼓励更多身材高挑的人加入你的生态建筑自由人口。`);
	}
	if (V.arcologies[0].FSRepopulationFocusLaw === 1) {
		rentMultiplier *= 0.95;
		r.push(`怀孕的市民可获得租金补贴，以此鼓励自由女性怀孕，并吸引孕妇加入你生态建筑的自由人口。`);
	} else if (V.arcologies[0].FSRestartLaw === 1) {
		rentMultiplier *= 1.05;
		r.push(`Non-Elite citizens who refuse to be sterilized face a moderate tax and the looming possibility of expulsion or enslavement.`);
	}
	if (V.arcologies[0].FSHedonisticDecadenceLaw === 1) {
		rentMultiplier *= 0.95;
		r.push(`食品摊贩可获得租金和运营费用补贴，以便在你的生态建筑中开设店铺。`);
	}
	if (V.secExpEnabled > 0) {
		const movement = random(0, 3);
		if (V.SecExp.edicts.alternativeRents === 1 && movement > 0) {
			V.menials += movement;
			V.NPCSlaves -= movement;
			rentMultiplier *= 0.95;
			r.push(`你的公民被允许用奴隶而非现金支付租金，一些手头拮据的人便利用了这一点，为你提供 ${movement} additional human cargo.`);
		}
		if (V.SecExp.edicts.defense.discountMercenaries === 1) {
			r.push(`愿意来到你的生态建筑城的雇佣兵可享受租金折扣。`);
			rentMultiplier *= 0.98;
		}
		if (V.SecExp.edicts.defense.privilege.militiaSoldier === 1) {
			r.push(`民兵中的公民免缴租金。`);
			rentMultiplier *= 0.98;
		}
	}
	if (V.arcologies[0].FSArabianRevivalistLaw === 1) {
		rentMultiplier *= 1.05;
		r.push(`那些尚未皈依你所建立的社会的公民被允许在此居住和经商，但必须作为租金的一部分缴纳一笔适度的吉兹亚税，以换取这一特权。`);
	}
	if (V.arcologies[0].FSNeoImperialistLaw2 === 1) {
		rentMultiplier *= 1.05;
		r.push(`Your Barons, equipped with golden bands as a symbol of office, flit about their assigned sections of the arcology to personally check up on businesses and punish petty criminals. They make any evasion of your rent extraordinarily difficult, and consistently earn you more than they take.`);
	}
	App.Events.addParagraph(el, r);
	r = [];
	rentMultiplier *= 1 + (5 - V.baseDifficulty) / 20;
	const rents = Math.trunc((V.lowerClass * V.rent.lowerClass + V.middleClass * V.rent.middleClass + V.upperClass * V.rent.upperClass + V.topClass * V.rent.topClass) * rentMultiplier / 25);
	if (!Number.isInteger(rents)) {
		appendDiv(`<span class="red">Error: 租金超出可接受范围，请报告此问题</span>`);
	} else {
		cashX(rents, "rents");
	}

	r.push(`This week, rents from ${V.arcologies[0].name} came to <span class="yellowgreen">${cashFormat(rents)}.</span>`);
	if (V.difficultySwitch === 0) {
		if (V.localEcon < 100) {
			let bribes = (V.week * 100) + random(-100, 100);
			if (V.cash > 1000) {
				bribes += Math.trunc(V.cash * 0.02);
			}
			r.push(`这 <span class="red">degenerating world economy</span> makes supplying and maintaining ${V.arcologies[0].name} extremely difficult. This week, bribes and other costs to keep it running came to <span class="yellowgreen">${cashFormat(bribes)}.</span>`);
			cashX(forceNeg(bribes), "rents");
		}
	}

	if (V.menials + V.menialBioreactors + V.fuckdolls > 0) {
		let menialEarnings = 0;
		let bioreactorEarnings = 0;
		let fuckdollsEarnings = 0;
		r.push(`You own`);
		if (V.menials > 0) {
			const sweatshops = sweatshopCount();
			const menialsInSweatshops = Math.min(sweatshops * 500, V.menials);
			const menialsWorking = V.menials - menialsInSweatshops;
			const menialWorkDone = Math.min(menialsWorking, menialWorkAvailable);
			menialEarnings = menialsInSweatshops * 14 + menialWorkDone * 10;
			if (menialsWorking > menialWorkAvailable) {
				r.push(`<span class="red">杂役奴隶的人数多于可安排的工作量;</span> consider selling some.`);
				if (menialWorkAvailable === 0) {
					r.push(`Actually, consider selling them all${sweatshops > 0 ? `, 除了那些在血汗工厂工作的人` : ``}...劳动力需求如此之低，以至于 <span class="red">none of them made any money</span> this week.`);
				}
				r.push(`<br>You own`);
			}
			if (V.illegalDeals.menialDrug === 1) {
				menialEarnings = Math.trunc(menialEarnings * 1.5);
			}
			if (V.menials > 1) {
				r.push(`${num(V.menials)} menial slaves${((V.menialBioreactors > 0) && (V.fuckdolls === 0)) ? ` and` : `,`}`);
			} else {
				r.push(`one menial slave${((V.menialBioreactors > 0) && (V.fuckdolls === 0)) ? ` and` : `,`}`);
			}
			cashX(menialEarnings, "menialTrades");
		}

		if (V.menialBioreactors > 0) {
			bioreactorEarnings = V.menialBioreactors * (10 + (10 * V.arcologies[0].FSPastoralistLaw));
			if (V.dairy && V.dairyUpgradeMenials) {
				bioreactorEarnings += V.menialBioreactors * 5;
			}
			if (V.menialBioreactors > 1) {
				r.push(`${num(V.menialBioreactors)} standard bioreactors,`);
			} else {
				r.push(`one standard bioreactor,`);
			}
			if (V.fuckdolls > 0) {
				r.push(`and`);
			}
			cashX(bioreactorEarnings, "menialBioreactors");
		}


		if (V.fuckdolls > 0) {
			const arcadeFreeSpace = V.arcade - App.Entity.facilities.arcade.employeesIDs().size;
			const fuckdollsArcade = arcadeFreeSpace > 0 ? Math.min(arcadeFreeSpace, V.fuckdolls) : 0;
			let arcadeUpgradeInjectors = 0;
			if (V.arcadeUpgradeInjectors === 1) {
				arcadeUpgradeInjectors = 1;
			} else if (V.arcadeUpgradeInjectors > 1) {
				arcadeUpgradeInjectors = 1.5;
			}
			fuckdollsEarnings = Math.trunc(((V.fuckdolls - fuckdollsArcade) * 140 + fuckdollsArcade * (175 + 35 * arcadeUpgradeInjectors)) * (V.arcadePrice - 0.5) / 10);
			/* The "/ 10" at the end is just there to keep the price in line with other current prices, hopefully prices will get to a spot where this can be dropped*/
			if (V.fuckdolls > 1) {
				r.push(`${num(V.fuckdolls)} standard Fuckdolls,`);
			} else if (V.fuckdolls === 1) {
				r.push(`one Fuckdoll,`);
			}
			if (fuckdollsArcade > 1) {
				r.push(`${num(fuckdollsArcade)} 其中驻扎在游乐场的,`);
			} else if (fuckdollsArcade === 1 && V.fuckdolls > 1) {
				r.push(`其中有一个驻扎在游乐场的,`);
			} else if (fuckdollsArcade === 1) {
				r.push(`which is stationed in the arcade,`);
			}
			if (V.policies.publicFuckdolls === 1) {
				repX(fuckdollsEarnings / 5, "fuckdolls");
				fuckdollsEarnings = Math.trunc(V.fuckdolls * -0.5);
				/* The upkeep of a Fuckdoll*/
			}
			cashX(fuckdollsEarnings, "fuckdolls");
		}

		const totalEarnings = menialEarnings + bioreactorEarnings + fuckdollsEarnings;
		if (totalEarnings > 0) {
			r.push(`earning you <span class="yellowgreen">${cashFormat(totalEarnings)}.</span>`);
		} else if (totalEarnings === 0) {
			r.push(`which earned you <span class="red">no money</span> this week.</span>`);
		} else {
			r.push(`costing you <span class="cash dec">${cashFormat(totalEarnings)}</span> 因为你的免费性爱玩偶政策。`);
		}
		if (V.illegalDeals.menialDrug === 1) {
			r.push(`你的杂役奴隶生产力因使用提高表现的药物而得到了提升。`);
		}
	}

	if (AWeekGrowth + V.arcologies[0].prosperity > V.AProsperityCap) {
		r.push(`<span class="yellow">${V.arcologies[0].name} 已达到繁荣度上限，因此在它得到改善之前，租金不会上涨。</span>`);
	} else if ((2 * AWeekGrowth) + V.arcologies[0].prosperity >= V.AProsperityCap) {
		r.push(`<span class="yellow">你的生态建筑几乎已达到繁荣度上限。</span>`);
		V.arcologies[0].prosperity += AWeekGrowth;
	} else {
		if (V.arcologies[0].ownership >= 100) {
			r.push(`Your controlling interest in ${V.arcologies[0].name} allows you to lead it economically, <span class="green">supercharging growth.</span>`);
			AWeekGrowth += 3;
		} else if (V.arcologies[0].ownership >= random(40, 100)) {
			r.push(`Your interest in ${V.arcologies[0].name} allows you to lead it economically, <span class="green">boosting growth.</span>`);
			AWeekGrowth++;
		}
		if (V.arcologies[0].prosperity < (V.rep / 100)) {
			r.push(`Your impressive reputation relative to ${V.arcologies[0].name}'s prosperity <span class="green">推动了商业增长。</span>`);
			AWeekGrowth++;
		} else if (V.rep > 18000) { // no growth penalty if PC is at high rep, no matter how high prosperity goes
		} else if (V.arcologies[0].prosperity > (V.rep / 60)) {
			r.push(`Your low reputation relative to ${V.arcologies[0].name}'s prosperity <span class="red">seriously impedes business growth.</span>`);
			AWeekGrowth -= 2;
		} else if (V.arcologies[0].prosperity > (V.rep / 80)) {
			r.push(`Your unimpressive reputation relative to ${V.arcologies[0].name}'s prosperity <span class="yellow">slows business growth.</span>`);
			AWeekGrowth--;
		}
		if (V.secExpEnabled > 0) {
			if (V.SecExp.core.trade <= 20) {
				AWeekGrowth++;
			} else if (V.SecExp.core.trade <= 40) {
				AWeekGrowth += 2;
			} else if (V.SecExp.core.trade <= 60) {
				AWeekGrowth += 3;
			} else if (V.SecExp.core.trade <= 80) {
				AWeekGrowth += 4;
			} else {
				AWeekGrowth += 5;
			}

			if (V.SecExp.smilingMan.progress === 10) {
				r.push(`这位被世人称为“微笑男”的前罪犯发挥了她令人惊叹的技能，轻松改善了这座生态建筑的财务状况。`);
				AWeekGrowth++;
			}
		}
		if (V.personalAttention.task === PersonalAttention.BUSINESS && !onBedRest(V.PC, true)) {
			if ((V.PC.skill.trading >= 100) || (V.PC.career === "arcology owner")) {
				r.push(`你的 <span class="skill player">business focus and your experience</span> 使你能够极大地协助推进巨构城市的繁荣。`);
				AWeekGrowth += 2;
			} else if (V.PC.visualAge >= 16 || random(1, 100) > 60) {
				r.push(`你的商业重心使你能够帮助提升巨构城市的繁荣。`);
				AWeekGrowth++;
			}
			if (V.PC.visualAge >= 16) {
				if (V.PC.actualAge >= 50) {
					if (V.arcologies[0].FSMaturityPreferentialistLaw === 1) {
						r.push(`你能借助巨构城市有利的法律，利用自己在商界长期积累的资历，进一步推进繁荣。`);
						AWeekGrowth++;
					}
				} else if (V.PC.actualAge < 35) {
					if (V.arcologies[0].FSYouthPreferentialistLaw === 1) {
						r.push(`你能借助巨构城市有利的法律，利用自己在商界的新锐活力，进一步推进繁荣。`);
						AWeekGrowth++;
					}
				}
			}
		}
		if (FutureSocieties.isActive('FSNull')) {
			r.push(`你的文化开放性是经济活动的强大驱动力。`);
			AWeekGrowth += Math.max(1, Math.trunc(V.arcologies[0].FSNull / 25));
		}
		if (FutureSocieties.isActive('FSRestart')) {
			r.push(`你强大的人脉为经济扩张开辟了许多途径。`);
			AWeekGrowth += Math.max(1, Math.trunc(V.arcologies[0].FSRestart / 10));
		}
		if (V.arcologies[0].FSPaternalist >= random(1, 100)) {
			r.push(`本周，你的新社会所强调的对奴隶福利的悉心关注一直是繁荣的推动力。`);
			AWeekGrowth++;
		}
		if (V.arcologies[0].FSHedonisticDecadence >= random(1, 100)) {
			r.push(`本周，几家新企业开设了本地分支机构或破土动工，极大地促进了繁荣。`);
			AWeekGrowth += 2;
		}
		if (V.arcologies[0].FSChattelReligionistCreed === 1) {
			if (V.nicaea.focus === "owners") {
				r.push(`在……的信条中，对奴隶主心意的迎合 ${V.nicaea.name} 合乎有钱有势者的利益，从而促进了繁荣。`);
				AWeekGrowth += V.nicaea.power;
			}
		}
		if (V.arcologies[0].FSSlaveProfessionalismLaw === 1) {
			r.push(`自由人口的智慧集中起来，找到了激发繁荣的创新途径。`);
			AWeekGrowth++;
		}
		if (V.arcologies[0].FSRomanRevivalist >= random(1, 100)) {
			r.push(`本周，人们对您复兴罗马价值观的计划表现出浓厚兴趣，推动了繁荣。`);
			AWeekGrowth++;
		} else if (V.arcologies[0].FSNeoImperialist >= random(1, 100)) {
			r.push(`本周，您那等级森严的帝国社会凭借高效的组织吸引了商人，促进了繁荣。`);
			AWeekGrowth++;
		} else if (FutureSocieties.isActive('FSChineseRevivalist')) {
			if ((V.HeadGirlID !== 0) && (V.RecruiterID !== 0) && (V.BodyguardID !== 0)) {
				r.push(`本周，您由女班长、招募官和保镖组成的帝国行政机构改善了繁荣。`);
				AWeekGrowth += 2;
			}
		}
		if (V.PC.skill.trading >= 100) {
			r.push(`你的 <span class="skill player">business skills</span> drive increased prosperity.`);
			AWeekGrowth++;
		} else if (V.PC.career === "arcology owner") {
			r.push(`你的 <span class="skill player">experience in the Free Cities</span> helps increase prosperity.`);
			AWeekGrowth++;
		}
		if (schoolNumber === 1) {
			r.push(`拱廊城中的奴隶学校改善了当地经济。`);
		} else if (schoolNumber > 0) {
			r.push(`奴隶学校的存在极大地促进了当地经济。`);
		} else if (V.arcologies[0].prosperity > 80) {
			r.push(`缺少知名奴隶学校的分校，正在拖慢当地经济的进一步发展。`);
			AWeekGrowth--;
		}
		AWeekGrowth += schoolNumber;
		if (V.arcologies[0].FSDegradationistLaw === 1) {
			r.push(`要求仆役在游乐场抽时间操弄人类性玩具会降低劳动效率，拖慢发展，并且每拥有一名仆役奴隶都要花钱。`);
			AWeekGrowth--;
			cashX(forceNeg(V.menials * 3 * V.arcadePrice), "fuckdolls");
		}
		if (V.arcologies[0].FSBodyPuristLaw === 1) {
			r.push(`用于资助纯洁制度的毒品附加费会降低发展速度。`);
			AWeekGrowth--;
		}
		if (V.arcologies[0].FSPastoralistLaw === 1) {
			r.push(`对动物制品的监管拖慢了繁荣度的提升。`);
			AWeekGrowth--;
		}
		if (V.arcologies[0].FSPaternalistSMR === 1) {
			r.push(`你的奴隶市场法规减缓了奴隶货品在生态建筑中的流通。`);
			AWeekGrowth--;
		}

		// deactivated with sec Exp as they are modifiers for the trade mechanic
		if (V.secExpEnabled === 0) {
			if (V.terrain === "urban") {
				r.push(`Since your arcology is located in the heart of an urban area, its commerce is naturally vibrant.`);
				AWeekGrowth++;
			}
			if (V.terrain === "ravine") {
				r.push(`Since your arcology is located in the heart of a ravine, its commerce is hindered by a lack of accessibility.`);
				AWeekGrowth--;
			}
		}

		if (V.arcologies[0].embargoTarget && V.arcologies[0].embargoTarget !== -1) {
			r.push(`你的经济战是一把双刃剑，当地经济因此受损。`);
			AWeekGrowth -= V.arcologies[0].embargo * 2;
		}

		let desc = [];
		let descNeg = [];
		for (const arcology of V.arcologies) {
			const opinion = App.Neighbor.opinion(V.arcologies[0], arcology);
			if (opinion >= 100) {
				desc.push(arcology.name);
			} else if (opinion <= -100) {
				descNeg.push(arcology.name);
			}
		}
		if (desc.length > 0) {
			r.push(`你的生态建筑的经济得益于与`);
			if (descNeg.length > 0) {
				r.push(`${toSentence(desc)}, but`);
			} else {
				r.push(`${toSentence(desc)}.`);
			}
			AWeekGrowth += desc.length;
		}
		if (descNeg.length > 0) {
			if (desc.length === 0) {
				r.push(`Your arcology's economy is`);
			}
			r.push(`hindered by social conflicts with ${toSentence(descNeg)}.`);
			AWeekGrowth -= descNeg.length;
		}
		if (V.policies.alwaysSubsidizeGrowth === 1) {
			r.push(`增长已按计划获得补贴。`);
			AWeekGrowth++;
		}
		if (V.secExpEnabled > 0) {
			App.Events.addParagraph(el, r);
			r = [];
			if (V.SecExp.core.authority > 18000) {
				r.push(`你的权威过高，抑制了新企业的涌现，拖慢了这座生态建筑的经济增长。`);
				AWeekGrowth--;
			}
			if (V.SecExp.core.security > 80) {
				r.push(`Your arcology is extremely safe and stable. Many businesses are attracted to it because of this.`);
				AWeekGrowth++;
			} else if (V.SecExp.core.security < 20) {
				r.push(`Your arcology's low security is an instability factor simply too dangerous to be ignored. Many businesses avoid your arcology because of this.`);
				AWeekGrowth--;
			}

			if (V.SecExp.edicts.weaponsLaw === 3) {
				r.push(`武器在你的生态建筑中自由流通，对其经济产生了积极影响。`);
				AWeekGrowth++;
			} else if (V.SecExp.edicts.weaponsLaw === 2) {
				r.push(`武器在你的生态建筑中流通相当自由，对其经济产生了积极影响。`);
				AWeekGrowth++;
			}
			if (V.SecExp.buildings.propHub && V.SecExp.buildings.propHub.upgrades.controlLeaks > 0) {
				r.push(`真实性部门准备了极其精确但虚假的财务报告，误导了你的许多竞争对手，让你的巨构城市有更多空间不受干扰地发展。`);
				AWeekGrowth++;
			}
			if (V.SecExp.smilingMan.progress >= 2) {
				if (V.SecExp.smilingMan.globalCrisisWeeks && V.SecExp.smilingMan.globalCrisisWeeks > 0) {
					r.push(`微笑男计划引发的全球大危机压在每个人的肩上，对巨构城市的繁荣造成了巨大损害。`);
					AWeekGrowth -= random(2, 4);
					V.SecExp.smilingMan.globalCrisisWeeks--;
				} else if (V.SecExp.smilingMan.progress >= 3) {
					r.push(`With the global economy recovering from the great crisis unleashed by the Smiling Man, there is plenty of room to grow. Your arcology's prosperity benefits from this greatly.`);
					AWeekGrowth++;
				}
				if ((V.SecExp.smilingMan.globalCrisisWeeks) && V.SecExp.smilingMan.globalCrisisWeeks === 0) {
					delete V.SecExp.smilingMan.globalCrisisWeeks;
				}
			}
			const reactorDamaged = App.Mods.SecExp.updateFacilityDamage("reactor");
			r.push(reactorDamaged.text);
			AWeekGrowth -= reactorDamaged.growth;

			const secExpTrade = App.Mods.SecExp.tradeReport();
			r.push(secExpTrade.text);
			AWeekGrowth += secExpTrade.bonus;
			App.Events.addParagraph(el, r);
			r = [];
		}
		AWeekGrowth = Math.trunc(0.5 * AWeekGrowth);
		if (AWeekGrowth > 0) {
			r.push(`自从 ${V.arcologies[0].name} 能够容纳更多公民和更多活动, <span class="green">其繁荣本周有所改善。</span>`);
		} else if (AWeekGrowth === 0) {
			r.push(`不过 ${V.arcologies[0].name} 能够容纳更多公民和更多活动, <span class="yellow">本周发展停滞不前。</span>`);
		} else {
			r.push(`不过 ${V.arcologies[0].name} 能够容纳更多公民和更多活动, <span class="red">本周繁荣度有所下降。</span>`);
		}

		App.Events.addNode(el, r);
		r = [];

		if (isNaN(AWeekGrowth)) {
			App.UI.DOM.appendElement("div", el, `Error: AWeekGrowth is NaN`, "red");
		} else {
			V.arcologies[0].prosperity += AWeekGrowth;
		}
	}

	if (schoolNumber > 0) {
		el.append(schools());
	}

	if (V.assistant.market && V.assistant.market.limit > 0) {
		let popCap = menialPopCap();
		let menialSlaveValue = menialSlaveCost();
		const {HeM, heM} = getPronouns(assistant.pronouns().market).appendSuffix('M');
		r.push(`你的 <span class="bold">business assistant</span> 管理低等奴隶市场。`);
		if (menialSlaveValue <= 900 + V.assistant.market.aggressiveness) { /* BUY */
			let bulkMax = popCap.value - V.menials - V.fuckdolls - V.menialBioreactors;
			if (bulkMax <= 0) {
				r.push(`你拥有的方舟城区域已没有空间容纳更多低等奴隶。`);
			} else {
				if (V.cash > V.assistant.market.limit + menialSlaveValue) {
					let menialBulkPremium = Math.trunc(1 + Math.clamp((V.cash - V.assistant.market.limit) / menialSlaveValue, 0, bulkMax) / 400);
					r.push(`${HeM} 由于现在是买方市场，购入了更多奴隶。`);
					if (FutureSocieties.isActive('FSPastoralist') && !FutureSocieties.isActive('FSPaternalist')) {
						V.menialBioreactors += Math.trunc(Math.clamp((V.cash - V.assistant.market.limit) / (menialSlaveValue + menialBulkPremium - 100), 0, bulkMax));
						V.menialSupplyFactor -= Math.trunc(Math.clamp((V.cash - V.assistant.market.limit) / (menialSlaveValue + menialBulkPremium - 100), 0, bulkMax));
						cashX(forceNeg(Math.trunc(Math.clamp((V.cash - V.assistant.market.limit) / (menialSlaveValue + menialBulkPremium - 100), 0, bulkMax)) * (menialSlaveValue + menialBulkPremium - 100)), "menialBioreactorsTransferA");
					} else if (FutureSocieties.isActive('FSDegradationist')) {
						V.fuckdolls += Math.trunc(Math.clamp((V.cash - V.assistant.market.limit) / ((menialSlaveValue + menialBulkPremium) * 2), 0, bulkMax));
						V.menialSupplyFactor -= Math.trunc(Math.clamp((V.cash - V.assistant.market.limit) / ((menialSlaveValue + menialBulkPremium) * 2), 0, bulkMax));
						cashX(forceNeg(Math.trunc(Math.clamp((V.cash - V.assistant.market.limit) / ((menialSlaveValue + menialBulkPremium) * 2), 0, bulkMax)) * ((menialSlaveValue + menialBulkPremium) * 2)), "fuckdollsTransferA");
					} else {
						V.menials += Math.trunc(Math.clamp((V.cash - V.assistant.market.limit) / (menialSlaveValue + menialBulkPremium), 0, bulkMax));
						V.menialSupplyFactor -= Math.trunc(Math.clamp((V.cash - V.assistant.market.limit) / (menialSlaveValue + menialBulkPremium), 0, bulkMax));
						cashX(forceNeg(Math.trunc(Math.clamp((V.cash - V.assistant.market.limit) / (menialSlaveValue + menialBulkPremium), 0, bulkMax) * (menialSlaveValue + menialBulkPremium))), "menialTransferA");
					}
				}
			}
		} else if (menialSlaveValue >= 1100 - V.assistant.market.aggressiveness) { /* SELL */
			if (V.menials + V.fuckdolls + V.menialBioreactors > 0) {
				r.push(`${HeM} 变卖你的奴隶资产，因为现在是卖方市场。`);
			}
			let cost;
			if (V.menials > 0) {
				cost = V.menials * (menialSlaveCost(-V.menials));
				V.menialDemandFactor -= V.menials;
				V.menials = 0;
				cashX(cost, "menialTransferA");
			}
			if (V.fuckdolls > 0) {
				cost = V.fuckdolls * (menialSlaveCost(-V.fuckdolls) * 2);
				V.menialDemandFactor -= V.fuckdolls;
				V.fuckdolls = 0;
				cashX(cost, "fuckdollsTransferA");
			}
			if (V.menialBioreactors > 0) {
				cost = V.menialBioreactors * (menialSlaveCost(-V.menialBioreactors) - 100);
				V.menialDemandFactor -= V.menialBioreactors;
				V.menialBioreactors = 0;
				cashX(cost, "menialBioreactorsTransferA");
			}
		} else {
			r.push(`Prices are average, so ${heM} 没有采取任何重大行动。`);
		}
		App.Events.addParagraph(el, r);
		r = [];
	}

	App.Events.addParagraph(el, [App.UI.foodReport()]);

	App.Events.addNode(el, r);
	return el;

	/** @returns {DocumentFragment} */
	function fsImpact() {
		const el = new DocumentFragment();
		const r = [];

		if (FutureSocieties.isActive('FSSupremacist')) {
			FSScore += Math.min(V.arcologies[0].FSSupremacist, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSSupremacist, 100) / 20) * 0.04;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSSupremacist, 100) / 20) * 0.05;
			lowerClass += Math.trunc(Math.min(V.arcologies[0].FSSupremacist, 100) / 20) * -80;
			lowerClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSSupremacist, 100) / 20) * -0.004;
			middleClass += Math.trunc(Math.min(V.arcologies[0].FSSupremacist, 100) / 20) * -16;
			middleClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSSupremacist, 100) / 20) * -0.002;
			upperClass += Math.trunc(Math.min(V.arcologies[0].FSSupremacist, 100) / 20) * 5.4;
			upperClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSSupremacist, 100) / 20) * 0.002;
			topClass += Math.trunc(Math.min(V.arcologies[0].FSSupremacist, 100) / 20) * 2;
			topClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSSupremacist, 100) / 20) * 0.004;
			r.push(`你的种族政策正将权力集中在 ${V.arcologies[0].FSSupremacistRace} people.`); /* perhaps too obvious to bother with printing? */
		}
		if (FutureSocieties.isActive('FSSubjugationist')) {
			FSScore += Math.min(V.arcologies[0].FSSubjugationist, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSSubjugationist, 100) / 20) * 0.04;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSSubjugationist, 100) / 20) * 0.05;
			lowerClass += Math.trunc(Math.min(V.arcologies[0].FSSubjugationist, 100) / 20) * -80;
			lowerClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSSubjugationist, 100) / 20) * -0.004;
			middleClass += Math.trunc(Math.min(V.arcologies[0].FSSubjugationist, 100) / 20) * -16;
			middleClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSSubjugationist, 100) / 20) * -0.002;
			upperClass += Math.trunc(Math.min(V.arcologies[0].FSSubjugationist, 100) / 20) * 5.4;
			upperClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSSubjugationist, 100) / 20) * 0.002;
			topClass += Math.trunc(Math.min(V.arcologies[0].FSSubjugationist, 100) / 20) * 2;
			topClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSSubjugationist, 100) / 20) * 0.004;
			r.push(`你的种族政策正在剥夺所有权力，从 ${V.arcologies[0].FSSubjugationistRace} people.`); /* perhaps too obvious to bother with printing? */
		}
		if (FutureSocieties.isActive('FSGenderRadicalist')) {
			FSScore += Math.min(V.arcologies[0].FSGenderRadicalist, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSGenderRadicalist, 100) / 20) * 0.02;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSGenderRadicalist, 100) / 20) * 0.025;
			lowerClass += Math.trunc(Math.min(V.arcologies[0].FSGenderRadicalist, 100) / 20) * -40;
			lowerClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSGenderRadicalist, 100) / 20) * -0.002;
			topClass += Math.trunc(Math.min(V.arcologies[0].FSGenderRadicalist, 100) / 20);
			topClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSGenderRadicalist, 100) / 20) * 0.002;
			r.push(`你对性别的激进观点正在吓跑思想更传统的人。`);
		}
		if (FutureSocieties.isActive('FSGenderFundamentalist')) {
			FSScore += Math.min(V.arcologies[0].FSGenderFundamentalist, 100);
			lowerClass += Math.trunc(Math.min(V.arcologies[0].FSGenderFundamentalist, 100) / 20) * 40;
			lowerClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSGenderFundamentalist, 100) / 20) * 0.002;
			topClass += Math.trunc(Math.min(V.arcologies[0].FSGenderFundamentalist, 100) / 20) * -1;
			topClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSGenderFundamentalist, 100) / 20) * -0.002;
			r.push(`你对性别的传统观点让许多人感到安心，但有些人觉得缺乏想象力。`);
		}
		if (FutureSocieties.isActive('FSPaternalist')) {
			FSScore += Math.min(V.arcologies[0].FSPaternalist, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSPaternalist, 100) / 20) * -0.04;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSPaternalist, 100) / 20) * -0.05;
			expirationFS *= 1 + Math.trunc(Math.min(V.arcologies[0].FSPaternalist, 100) / 20) * -0.15;
			slaveProductivity += Math.trunc(Math.min(V.arcologies[0].FSPaternalist, 100) / 20) * 0.02;
			lowerClass += Math.trunc(Math.min(V.arcologies[0].FSPaternalist, 100) / 20) * 80;
			lowerClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSPaternalist, 100) / 20) * 0.004;
			welfareFS *= 1 + Math.trunc(Math.min(V.arcologies[0].FSPaternalist, 100) / 20) * -0.1;
			middleClass += Math.trunc(Math.min(V.arcologies[0].FSPaternalist, 100) / 20) * 16;
			middleClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSPaternalist, 100) / 20) * 0.002;
			upperClass += Math.trunc(Math.min(V.arcologies[0].FSPaternalist, 100) / 20) * -5.4;
			upperClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSPaternalist, 100) / 20) * -0.002;
			topClass += Math.trunc(Math.min(V.arcologies[0].FSPaternalist, 100) / 20) * -2;
			topClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSPaternalist, 100) / 20) * -0.002;
			r.push(`贫困公民可以依靠境况较好的同胞，在 ${V.arcologies[0].name}.`);
		}
		if (FutureSocieties.isActive('FSDegradationist')) {
			FSScore += Math.min(V.arcologies[0].FSDegradationist, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSDegradationist, 100) / 20) * 0.04;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSDegradationist, 100) / 20) * 0.05;
			expirationFS *= 1 + Math.trunc(Math.min(V.arcologies[0].FSDegradationist, 100) / 20) * 0.2;
			slaveProductivity += Math.trunc(Math.min(V.arcologies[0].FSDegradationist, 100) / 20) * 0.01;
			lowerClass += Math.trunc(Math.min(V.arcologies[0].FSDegradationist, 100) / 20) * -80;
			lowerClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSDegradationist, 100) / 20) * -0.004;
			welfareFS *= 1 + Math.trunc(Math.min(V.arcologies[0].FSDegradationist, 100) / 20) * 0.1;
			middleClass += Math.trunc(Math.min(V.arcologies[0].FSDegradationist, 100) / 20) * -16;
			middleClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSDegradationist, 100) / 20) * -0.002;
			upperClass += Math.trunc(Math.min(V.arcologies[0].FSDegradationist, 100) / 20) * 5.4;
			upperClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSDegradationist, 100) / 20) * 0.002;
			topClass += Math.trunc(Math.min(V.arcologies[0].FSDegradationist, 100) / 20) * 2;
			topClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSDegradationist, 100) / 20) * 0.004;
			r.push(`生态城是个残酷无情的地方，沦为奴隶非常容易。`);
		}
		if (FutureSocieties.isActive('FSIntellectualDependency')) {
			FSScore += Math.min(V.arcologies[0].FSIntellectualDependency, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSIntellectualDependency, 100) / 20) * 0.03;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSIntellectualDependency, 100) / 20) * 0.04;
			expirationFS *= 1 + Math.trunc(Math.min(V.arcologies[0].FSIntellectualDependency, 100) / 20) * 0.05;
			lowerClass += Math.trunc(Math.min(V.arcologies[0].FSIntellectualDependency, 100) / 20) * 20;
			lowerClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSIntellectualDependency, 100) / 20) * 0.002;
			middleClass += Math.trunc(Math.min(V.arcologies[0].FSIntellectualDependency, 100) / 20) * 10;
			middleClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSIntellectualDependency, 100) / 20) * 0.003;
			topClass += Math.trunc(Math.min(V.arcologies[0].FSIntellectualDependency, 100) / 20) * -3;
			topClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSIntellectualDependency, 100) / 20) * -0.020;
			r.push(`It's always a party in ${V.arcologies[0].name}, 这使得它对那些无力举办此类活动的人具有很强的吸引力。`);
		}
		if (FutureSocieties.isActive('FSSlaveProfessionalism')) {
			FSScore += Math.min(V.arcologies[0].FSSlaveProfessionalism, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSSlaveProfessionalism, 100) / 20) * -0.1;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSSlaveProfessionalism, 100) / 20) * -0.125;
			lowerClass += Math.trunc(Math.min(V.arcologies[0].FSSlaveProfessionalism, 100) / 20) * -20;
			lowerClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSSlaveProfessionalism, 100) / 20) * -0.002;
			upperClass += Math.trunc(Math.min(V.arcologies[0].FSSlaveProfessionalism, 100) / 20) * 2.7;
			upperClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSSlaveProfessionalism, 100) / 20) * 0.001;
			topClass += Math.trunc(Math.min(V.arcologies[0].FSSlaveProfessionalism, 100) / 20) * 0.5;
			topClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSSlaveProfessionalism, 100) / 20) * 0.001;
			r.push(`The intelligent atmosphere of ${V.arcologies[0].name} 这使它成为那些有头脑为自己在世界上谋得一席之地的人的理想去处。`);
		}
		if (FutureSocieties.isActive('FSBodyPurist')) {
			FSScore += Math.min(V.arcologies[0].FSBodyPurist, 100);
			lowerClass += Math.trunc(Math.min(V.arcologies[0].FSBodyPurist, 100) / 20) * 40;
			lowerClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSBodyPurist, 100) / 20) * 0.002;
			upperClass += Math.trunc(Math.min(V.arcologies[0].FSBodyPurist, 100) / 20) * -2.7;
			upperClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSBodyPurist, 100) / 20) * -0.001;
			topClass += Math.trunc(Math.min(V.arcologies[0].FSBodyPurist, 100) / 20) * -0.5;
			topClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSBodyPurist, 100) / 20) * -0.001;
			r.push(`身体纯洁主义的时尚标准让穷人感到宽慰，因为他们与更富裕的邻居相比不那么显眼。`);
		}
		if (FutureSocieties.isActive('FSTransformationFetishist')) {
			FSScore += Math.min(V.arcologies[0].FSTransformationFetishist, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSTransformationFetishist, 100) / 20) * 0.02;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSTransformationFetishist, 100) / 20) * 0.025;
			lowerClass += Math.trunc(Math.min(V.arcologies[0].FSTransformationFetishist, 100) / 20) * -40;
			lowerClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSTransformationFetishist, 100) / 20) * -0.002;
			upperClass += Math.trunc(Math.min(V.arcologies[0].FSTransformationFetishist, 100) / 20) * 2.7;
			upperClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSTransformationFetishist, 100) / 20) * 0.001;
			topClass += Math.trunc(Math.min(V.arcologies[0].FSTransformationFetishist, 100) / 20) * 0.5;
			topClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSTransformationFetishist, 100) / 20) * 0.001;
			r.push(`下层阶级担心，一旦沦为奴隶，这类改造就可能被强加于他们；而富人则乐于掌握这种权力。`);
		}
		if (FutureSocieties.isActive('FSYouthPreferentialist')) {
			FSScore += Math.min(V.arcologies[0].FSYouthPreferentialist, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSYouthPreferentialist, 100) / 20) * 0.02;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSYouthPreferentialist, 100) / 20) * 0.025;
			lowerClass += Math.trunc(Math.min(V.arcologies[0].FSYouthPreferentialist, 100) / 20) * 40;
			lowerClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSYouthPreferentialist, 100) / 20) * 0.002;
			middleClass += Math.trunc(Math.min(V.arcologies[0].FSYouthPreferentialist, 100) / 20) * -8;
			middleClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSYouthPreferentialist, 100) / 20) * -0.002;
			r.push(`对年轻的偏好让你的巨构建筑中的年轻穷人尽管缺乏财富，仍感到受到重视。`);
		}
		if (FutureSocieties.isActive('FSMaturityPreferentialist')) {
			FSScore += Math.min(V.arcologies[0].FSMaturityPreferentialist, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSMaturityPreferentialist, 100) / 20) * 0.02;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSMaturityPreferentialist, 100) / 20) * 0.025;
			lowerClass += Math.trunc(Math.min(V.arcologies[0].FSMaturityPreferentialist, 100) / 20) * -40;
			lowerClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSMaturityPreferentialist, 100) / 20) * -0.002;
			middleClass += Math.trunc(Math.min(V.arcologies[0].FSMaturityPreferentialist, 100) / 20) * 8;
			middleClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSMaturityPreferentialist, 100) / 20) * 0.002;
			r.push(`对成熟的偏好让你的巨构建筑中的中产阶级觉得自己的经验终于得到了应有的重视。`);
		}
		if (FutureSocieties.isActive('FSPetiteAdmiration')) {
			FSScore += Math.min(V.arcologies[0].FSPetiteAdmiration, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSPetiteAdmiration, 100) / 20) * 0.02;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSPetiteAdmiration, 100) / 20) * 0.025;
		}
		if (FutureSocieties.isActive('FSStatuesqueGlorification')) {
			FSScore += Math.min(V.arcologies[0].FSStatuesqueGlorification, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSStatuesqueGlorification, 100) / 20) * 0.02;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSStatuesqueGlorification, 100) / 20) * 0.025;
		}
		if (FutureSocieties.isActive('FSSlimnessEnthusiast')) {
			FSScore += Math.min(V.arcologies[0].FSSlimnessEnthusiast, 100);
		}
		if (FutureSocieties.isActive('FSAssetExpansionist')) {
			FSScore += Math.min(V.arcologies[0].FSAssetExpansionist, 100);
			if (FutureSocieties.isActive('FSBodyPurist')) {
				expirationFS *= 1 + (Math.trunc(Math.min(V.arcologies[0].FSAssetExpansionist, 100) / 20) * 0.05) * (1 + (Math.trunc(Math.min(V.arcologies[0].FSBodyPurist, 100) / 20) * -0.1));
			} else {
				expirationFS *= 1 + Math.trunc(Math.min(V.arcologies[0].FSAssetExpansionist, 100) / 20) * 0.05;
			}
		}
		if (FutureSocieties.isActive('FSPastoralist')) {
			FSScore += Math.min(V.arcologies[0].FSPastoralist, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSPastoralist, 100) / 20) * 0.04;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSPastoralist, 100) / 20) * 0.05;
			if (FutureSocieties.isActive('FSPaternalist')) {
				expirationFS *= 1 + (Math.trunc(Math.min(V.arcologies[0].FSPastoralist, 100) / 20) * 0.05) * (1 + (Math.trunc(Math.min(V.arcologies[0].FSPaternalist, 100) / 20) * -0.1));
			} else {
				expirationFS *= 1 + Math.trunc(Math.min(V.arcologies[0].FSPastoralist, 100) / 20) * 0.05;
			}
			lowerClass += Math.trunc(Math.min(V.arcologies[0].FSPastoralist, 100) / 20) * -80;
			lowerClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSPastoralist, 100) / 20) * -0.004;
			middleClass += Math.trunc(Math.min(V.arcologies[0].FSPastoralist, 100) / 20) * 16;
			middleClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSPastoralist, 100) / 20) * 0.002;
			upperClass += Math.trunc(Math.min(V.arcologies[0].FSPastoralist, 100) / 20) * 2.7;
			upperClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSPastoralist, 100) / 20) * 0.001;
			topClass += Math.trunc(Math.min(V.arcologies[0].FSPastoralist, 100) / 20) * 0.5;
			topClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSPastoralist, 100) / 20) * 0.001;
			r.push(`The pastoralization of ${V.arcologies[0].name} 催生了一个围绕人类产物展开的完整产业。`);
		}
		if (FutureSocieties.isActive('FSPhysicalIdealist')) {
			FSScore += Math.min(V.arcologies[0].FSPhysicalIdealist, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSPhysicalIdealist, 100) / 20) * 0.02;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSPhysicalIdealist, 100) / 20) * 0.025;
			slaveProductivity += Math.trunc(Math.min(V.arcologies[0].FSPhysicalIdealist, 100) / 20) * 0.01;
			lowerClass += Math.trunc(Math.min(V.arcologies[0].FSPhysicalIdealist, 100) / 20) * -40;
			lowerClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSPhysicalIdealist, 100) / 20) * -0.002;
			upperClass += Math.trunc(Math.min(V.arcologies[0].FSPhysicalIdealist, 100) / 20) * 2.7;
			upperClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSPhysicalIdealist, 100) / 20) * 0.001;
			topClass += Math.trunc(Math.min(V.arcologies[0].FSPhysicalIdealist, 100) / 20) * 0.5;
			topClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSPhysicalIdealist, 100) / 20) * 0.001;
			r.push(`健康的奴隶和公民生产效率更高！ 然而，你的生态建筑中的穷人并不期待更多的辛劳和汗水。`);
		}
		if (FutureSocieties.isActive('FSChattelReligionist')) {
			FSScore += Math.min(V.arcologies[0].FSChattelReligionist, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSChattelReligionist, 100) / 20) * 0.02;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSChattelReligionist, 100) / 20) * 0.025;
			lowerClass += Math.trunc(Math.min(V.arcologies[0].FSChattelReligionist, 100) / 20) * -40;
			lowerClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSChattelReligionist, 100) / 20) * -0.002;
			upperClass += Math.trunc(Math.min(V.arcologies[0].FSChattelReligionist, 100) / 20) * 2.7;
			upperClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSChattelReligionist, 100) / 20) * 0.001;
			topClass += Math.trunc(Math.min(V.arcologies[0].FSChattelReligionist, 100) / 20) * 0.5;
			topClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSChattelReligionist, 100) / 20) * 0.001;
			r.push(`动产宗教主义帮助一些贫穷公民将奴隶制视为一种精神上纯净的归宿。`);
		}
		if (FutureSocieties.isActive('FSRomanRevivalist')) {
			FSScore += Math.min(V.arcologies[0].FSRomanRevivalist, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSRomanRevivalist, 100) / 20) * 0.02;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSRomanRevivalist, 100) / 20) * 0.025;
			expirationFS *= 1 + Math.trunc(Math.min(V.arcologies[0].FSRomanRevivalist, 100) / 20) * -0.1;
			welfareFS *= 1 + Math.trunc(Math.min(V.arcologies[0].FSRomanRevivalist, 100) / 20) * -0.05;
			lowerClass += Math.trunc(Math.min(V.arcologies[0].FSRomanRevivalist, 100) / 20) * 40;
			lowerClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSRomanRevivalist, 100) / 20) * 0.00;
			topClass += Math.trunc(Math.min(V.arcologies[0].FSRomanRevivalist, 100) / 20);
			topClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSRomanRevivalist, 100) / 20) * -0.002;
			r.push(`你的公民以彼此照应为荣。`);
		}
		if (FutureSocieties.isActive('FSNeoImperialist')) {
			FSScore += Math.min(V.arcologies[0].FSNeoImperialist, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSNeoImperialist, 100) / 20) * 0.05;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSNeoImperialist, 100) / 20) * 0.030;
			expirationFS *= 1 + Math.trunc(Math.min(V.arcologies[0].FSNeoImperialist, 100) / 20) * -0.06;
			welfareFS *= 1 + Math.trunc(Math.min(V.arcologies[0].FSNeoImperialist, 100) / 20) * -0.025;
			lowerClass += Math.trunc(Math.min(V.arcologies[0].FSNeoImperialist, 100) / 20) * -20;
			lowerClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSNeoImperialist, 100) / 20) * -0.002;
			middleClass += Math.trunc(Math.min(V.arcologies[0].FSNeoImperialist, 100) / 20) * 16;
			middleClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSNeoImperialist, 100) / 20) * 0.004;
			upperClass += Math.trunc(Math.min(V.arcologies[0].FSNeoImperialist, 100) / 20) * 5.4;
			upperClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSNeoImperialist, 100) / 20) * 0.002;
			topClass += Math.trunc(Math.min(V.arcologies[0].FSNeoImperialist, 100) / 20) * 0.5;
			topClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSNeoImperialist, 100) / 20) * 0.002;
			r.push(`你的新帝国建立了一个等级森严的社会，精英和士兵享有社会声望与奢华生活，而底层阶级常常对被迫卑躬屈膝感到不满。`);
		}
		if (FutureSocieties.isActive('FSAntebellumRevivalist')) {
			FSScore += Math.min(V.arcologies[0].FSAntebellumRevivalist, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSAntebellumRevivalist, 100) / 20) * 0.08;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSAntebellumRevivalist, 100) / 20) * 0.05;
			welfareFS *= 1 + Math.trunc(Math.min(V.arcologies[0].FSAntebellumRevivalist, 100) / 20) * 0.025;
			lowerClass += Math.trunc(Math.min(V.arcologies[0].FSAntebellumRevivalist, 100) / 20) * -16;
			lowerClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSAntebellumRevivalist, 100) / 20) * -0.004;
			middleClass += Math.trunc(Math.min(V.arcologies[0].FSAntebellumRevivalist, 100) / 20) * 20;
			middleClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSAntebellumRevivalist, 100) / 20) * 0.005;
			upperClass += Math.trunc(Math.min(V.arcologies[0].FSAntebellumRevivalist, 100) / 20) * 2.7;
			upperClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSAntebellumRevivalist, 100) / 20) * 0.001;
			topClass += Math.trunc(Math.min(V.arcologies[0].FSAntebellumRevivalist, 100) / 20) * 0.025;
			topClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSAntebellumRevivalist, 100) / 20) * 0.001;
			r.push(`战前复兴主义优先照顾富人，同时扶持一个中等健康的小自耕农阶层，但对穷人几乎不提供帮助或同情。`);
		}
		if (FutureSocieties.isActive('FSEgyptianRevivalist')) {
			FSScore += Math.min(V.arcologies[0].FSEgyptianRevivalist, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSEgyptianRevivalist, 100) / 20) * 0.02;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSEgyptianRevivalist, 100) / 20) * 0.025;
			welfareFS *= 1 + Math.trunc(Math.min(V.arcologies[0].FSEgyptianRevivalist, 100) / 20) * -0.05;
			lowerClass += Math.trunc(Math.min(V.arcologies[0].FSEgyptianRevivalist, 100) / 20) * 40;
			lowerClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSEgyptianRevivalist, 100) / 20) * 0.002;
			topClass += Math.trunc(Math.min(V.arcologies[0].FSEgyptianRevivalist, 100) / 20);
			topClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSEgyptianRevivalist, 100) / 20) * -0.002;
			r.push(`埃及复兴主义在某些方面颇为仁慈，慈善在这里很常见。`);
		}
		if (FutureSocieties.isActive('FSEdoRevivalist')) {
			FSScore += Math.min(V.arcologies[0].FSEdoRevivalist, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSEdoRevivalist, 100) / 20) * 0.02;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSEdoRevivalist, 100) / 20) * 0.025;
		}
		if (FutureSocieties.isActive('FSArabianRevivalist')) {
			FSScore += Math.min(V.arcologies[0].FSArabianRevivalist, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSArabianRevivalist, 100) / 20) * 0.02;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSArabianRevivalist, 100) / 20) * 0.025;
		}
		if (FutureSocieties.isActive('FSChineseRevivalist')) {
			FSScore += Math.min(V.arcologies[0].FSChineseRevivalist, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSChineseRevivalist, 100) / 20) * 0.02;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSChineseRevivalist, 100) / 20) * 0.025;
		}
		if (FutureSocieties.isActive('FSAztecRevivalist')) {
			FSScore += Math.min(V.arcologies[0].FSAztecRevivalist, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSAztecRevivalist, 100) / 20) * 0.02;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSAztecRevivalist, 100) / 20) * 0.025;
		}
		if (FutureSocieties.isActive('FSNull')) {
			FSScore += Math.min(V.arcologies[0].FSNull, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSNull, 100) / 20) * -0.1;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSNull, 100) / 20) * -0.125;
			lowerClass += Math.trunc(Math.min(V.arcologies[0].FSNull, 100) / 20) * 400;
			lowerClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSNull, 100) / 20) * 0.016;
			middleClass += Math.trunc(Math.min(V.arcologies[0].FSNull, 100) / 20) * 64;
			middleClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSNull, 100) / 20) * 0.008;
			upperClass += Math.trunc(Math.min(V.arcologies[0].FSNull, 100) / 20) * -21.6;
			upperClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSNull, 100) / 20) * -0.008;
			topClass += Math.trunc(Math.min(V.arcologies[0].FSNull, 100) / 20) * -8;
			topClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSNull, 100) / 20) * -0.016;
			r.push(`你的生态建筑充满活力、开放的文化帮助每个人取得成功，使许多挣扎求生的公民免于沦为奴隶。`);
		}
		if (FutureSocieties.isActive('FSRepopulationFocus')) {
			FSScore += Math.min(V.arcologies[0].FSRepopulationFocus, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSRepopulationFocus, 100) / 20) * 0.04;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSRepopulationFocus, 100) / 20) * 0.05;
			slaveProductivity += Math.trunc(Math.min(V.arcologies[0].FSRepopulationFocus, 100) / 20) * -0.01;
			if (FutureSocieties.isActive('FSPaternalist')) {
				expirationFS *= 1 + (Math.trunc(Math.min(V.arcologies[0].FSRepopulationFocus, 100) / 20) * 0.05) * (1 + (Math.trunc(Math.min(V.arcologies[0].FSPaternalist, 100) / 20) * -0.1));
			} else {
				expirationFS *= 1 + Math.trunc(Math.min(V.arcologies[0].FSRepopulationFocus, 100) / 20) * 0.05;
			}
			lowerClass += Math.trunc(Math.min(V.arcologies[0].FSRepopulationFocus, 100) / 20) * 80;
			lowerClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSRepopulationFocus, 100) / 20) * 0.004;
			middleClass += Math.trunc(Math.min(V.arcologies[0].FSRepopulationFocus, 100) / 20) * 16;
			middleClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSRepopulationFocus, 100) / 20) * 0.002;
			upperClass += Math.trunc(Math.min(V.arcologies[0].FSRepopulationFocus, 100) / 20) * -5.4;
			upperClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSRepopulationFocus, 100) / 20) * -0.002;
			topClass += Math.trunc(Math.min(V.arcologies[0].FSRepopulationFocus, 100) / 20) * -2;
			topClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSRepopulationFocus, 100) / 20) * -0.004;
			r.push(`你把人口增长列为优先事项，不幸的人们希望这些新生儿将来能让他们的生活更轻松，但富人对此心存警惕。`);
		}
		if (FutureSocieties.isActive('FSRestart')) {
			FSScore += Math.min(V.arcologies[0].FSRestart, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSRestart, 100) / 20) * 0.04;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSRestart, 100) / 20) * 0.05;
			lowerClass += Math.trunc(Math.min(V.arcologies[0].FSRestart, 100) / 20) * -80;
			lowerClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSRestart, 100) / 20) * -0.004;
			middleClass += Math.trunc(Math.min(V.arcologies[0].FSRestart, 100) / 20) * -16;
			middleClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSRestart, 100) / 20) * -0.002;
			upperClass += Math.trunc(Math.min(V.arcologies[0].FSRestart, 100) / 20) * 5.4;
			upperClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSRestart, 100) / 20) * 0.002;
			topClass += Math.trunc(Math.min(V.arcologies[0].FSRestart, 100) / 20) * 2;
			topClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSRestart, 100) / 20) * 0.004;
			r.push(`高度限制的生育令权贵满意，但不幸之人可能会去别处寻求生育自由。`);
		}
		if (FutureSocieties.isActive('FSHedonisticDecadence')) {
			FSScore += Math.min(V.arcologies[0].FSHedonisticDecadence, 100);
			slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSHedonisticDecadence, 100) / 20) * 0.02;
			slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSHedonisticDecadence, 100) / 20) * 0.025;
			slaveProductivity += Math.trunc(Math.min(V.arcologies[0].FSHedonisticDecadence, 100) / 20) * -0.01;
			expirationFS *= 1 + Math.trunc(Math.min(V.arcologies[0].FSHedonisticDecadence, 100) / 20) * 0.1; /* too high?*/
			lowerClass += Math.trunc(Math.min(V.arcologies[0].FSHedonisticDecadence, 100) / 20) * 40;
			lowerClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSHedonisticDecadence, 100) / 20) * 0.002;
			middleClass += Math.trunc(Math.min(V.arcologies[0].FSHedonisticDecadence, 100) / 20) * -16;
			middleClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSHedonisticDecadence, 100) / 20) * -0.002;
			upperClass += Math.trunc(Math.min(V.arcologies[0].FSHedonisticDecadence, 100) / 20) * -5.4;
			upperClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSHedonisticDecadence, 100) / 20) * -0.002;
			topClass += Math.trunc(Math.min(V.arcologies[0].FSHedonisticDecadence, 100) / 20);
			topClassP *= 1 + Math.trunc(Math.min(V.arcologies[0].FSHedonisticDecadence, 100) / 20) * 0.002;
			r.push(`你的市民尽情享受生活的乐趣，但有些人更愿意靠劳动换取这些乐趣。`);
		}
		if (r.length > 0) {
			App.UI.DOM.appendNewElement("h3", el, "Future Societies");
		}
		App.Events.addNode(el, r);
		FSScore = FSScore / V.FSCreditCount;
		return el;
	}

	/** @returns {DocumentFragment} */
	function policiesImpact() {
		const el = new DocumentFragment();
		const r = [];
		if (V.policies.retirement.menial2Citizen === 1) {
			slaveDemandU *= 0.8;
			slaveDemandT *= 0.75;
			slaveProductivity += 0.05;
			expirationFS *= 0.8;
			lowerClass += 200;
			lowerClassP *= 1.01;
			middleClass += 80;
			middleClassP *= 1.01;
			upperClass += -27;
			upperClassP *= 0.99;
			topClass += -5;
			topClassP *= 0.99;
		}
		if (V.policies.proRefugees === 1) {
			slaveDemandU *= 1.1;
			slaveDemandT *= 1.125;
			V.menialSupplyFactor += 1000; // actually a supply change, not a demand change...
			r.push(`本周有一些难民和走投无路的人潜入了生态建筑，增加了奴隶的供给。`);
		}
		if (V.policies.immigrationCash === 1) {
			lowerClass += 200;
			lowerClassP *= 1.01;
			middleClass += 40;
			middleClassP *= 1.005;
			r.push(`针对新移民的租金优惠为生态建筑带来了新市民，尤其是低收入人群。`);
		}
		if (V.policies.immigrationRep === 1) {
			upperClass += 15;
			upperClassP *= 1.01;
			topClass += 5;
			topClassP *= 1.01;
			r.push(`你为新公民设立的欢迎计划有助于鼓励来自旧世界的富人移民，但是 <span class="red">annoys some longstanding citizens.</span>`);
			repX(forceNeg(100), "policies");
		}
		if (V.policies.immigrationCash === -1) {
			lowerClass += -200;
			lowerClassP *= 0.99;
			middleClass += -40;
			middleClassP *= 0.995;
			upperClass += -13.5;
			upperClassP *= 0.995;
			topClass += -5;
			topClassP *= 0.99;
			const informationCash = random(500, 1500);
			cashX(informationCash, "policies");
			r.push(`You covertly <span class="yellowgreen">sell</span> 潜在生态城移民的私人信息在旧世界黑市上，使你 ${cashFormat(informationCash)}.`);
		}
		if (V.policies.immigrationRep === -1) {
			lowerClass += -200;
			lowerClassP *= 0.99;
			middleClass += -40;
			middleClassP *= 0.995;
			upperClass += -13.5;
			upperClassP *= 0.995;
			topClass += -5;
			topClassP *= 0.99;
			r.push(`你允许公民对潜在移民提出意见，一种 <span class="green">popular</span> program.`);
			repX(100, "policies");
		}
		if (V.policies.enslavementCash === 1) {
			slaveDemandU *= 1.1;
			slaveDemandT *= 1.125;
			lowerClass += -200;
			lowerClassP *= .99;
			topClass += 5;
			topClassP *= 1.01;
			const kickbackAmount = random(500, 1500);
			cashX(kickbackAmount, "policies");
			r.push(`你 <span class="yellowgreen">take kickbacks</span> 因无视公民被奴役，使你 ${cashFormat(kickbackAmount)}.`);
		}
		if (V.policies.enslavementRep === 1) {
			slaveDemandU *= 1.1;
			slaveDemandT *= 1.125;
			lowerClass += -200;
			lowerClassP *= 0.99;
			topClass += 5;
			topClassP *= 1.01;
			r.push(`你 <span class="green">make friends</span> 通过默许奴役新贵公民。`);
			repX(100, "policies");
		}
		if (V.policies.enslavementCash === -1) {
			slaveDemandU *= 0.9;
			slaveDemandT *= 0.875;
			lowerClass += 200;
			lowerClassP *= 1.02;
			topClass += -5;
			topClassP *= 0.98;
			r.push(`你的慈善基金避免了数名市民沦为奴隶。`);
		}
		if (V.policies.enslavementRep === -1) {
			slaveDemandU *= 0.9;
			slaveDemandT *= 0.875;
			lowerClass += 200;
			lowerClassP *= 1.01;
			topClass += -5;
			topClassP *= 0.99;
			r.push(`你运用个人影响力帮助陷入困境的市民。`);
			repX(forceNeg(100), "policies");
		}
		if (V.arcologies[0].FSSupremacistLawME === 1) {
			slaveDemandU *= 2.2;
			slaveDemandT *= 2.5;
			lowerClass += -400;
			lowerClassP *= 0.98;
			middleClass += -80;
			middleClassP *= 0.99;
			upperClass += 27;
			upperClassP *= 1.01;
			topClass += 10;
			topClassP *= 1.02;
			if (V.FSSupLawTrigger === 1) {
				const slavesSupLaw = Math.trunc((V.lowerClass + V.middleClass + V.upperClass) * 0.65);
				V.NPCSlaves += Math.trunc(slavesSupLaw * 0.7);
				V.menials += Math.trunc(slavesSupLaw * 0.2);
				V.lowerClass = Math.trunc(V.lowerClass * 0.35);
				V.middleClass = Math.trunc(V.middleClass * 0.35);
				V.upperClass = Math.trunc(V.upperClass * 0.35);
				V.FSSupLawTrigger = 2;
			}
		}
		if (V.arcologies[0].FSSubjugationistLawME === 1) {
			slaveDemandU *= 1.24;
			slaveDemandT *= 1.3;
			lowerClass += -200;
			lowerClassP *= 0.99;
			middleClass += -40;
			middleClassP *= 0.995;
			upperClass += 13.5;
			upperClassP *= 1.005;
			topClass += 5;
			topClassP *= 1.01;
			if (V.FSSubLawTrigger === 1) {
				const slavesSubLaw = Math.trunc((V.lowerClass + V.middleClass + V.upperClass) * 0.2);
				V.NPCSlaves += Math.trunc(slavesSubLaw * 0.7);
				V.menials += Math.trunc(slavesSubLaw * 0.2);
				V.lowerClass = Math.trunc(V.lowerClass * 0.8);
				V.middleClass = Math.trunc(V.middleClass * 0.8);
				V.upperClass = Math.trunc(V.upperClass * 0.8);
				V.FSSubLawTrigger = 2;
			}
		}
		if (V.arcologies[0].FSRepopulationFocusLaw === 1) {
			lowerClass += 100;
			lowerClassP *= 1.005;
			topClass += -2.5;
			topClassP *= 0.995;
			r.push(`针对孕妇的租金优惠吸引了几位身怀六甲的女士，以及几名渴望成为母亲的女孩登记成为你生态建筑中的市民。`);
		}
		if (V.arcologies[0].FSRestartLaw === 1) {
			lowerClass += -100;
			lowerClassP *= 0.99;
			topClass += 2.5;
			topClassP *= 1.01;
			r.push(`你的绝育计划使数名不忠的市民离开了生态建筑。`);
		}
		if (V.arcologies[0].FSHedonisticDecadenceLaw === 1) {
			middleClass += 80;
			middleClassP *= 1.01;
		}
		if (V.arcologies[0].FSDegradationistLaw === 1) {
			slaveProductivity += -0.05;
		}
		if (V.arcologies[0].FSPaternalistLaw === 1) {
			slaveDemandU *= 0.9;
			slaveDemandT *= 0.875;
			upperClass += -13.5;
			upperClassP *= 1.005;
			topClass += -2.5;
			topClassP *= 1.005;
		}
		if (V.arcologies[0].FSYouthPreferentialistLaw === 1) {
			lowerClass += 200;
			lowerClassP *= 1.01;
			middleClass += -80;
			middleClassP *= 0.99;
		}
		if (V.arcologies[0].FSMaturityPreferentialistLaw === 1) {
			lowerClass += -200;
			lowerClassP *= 0.99;
			middleClass += 80;
			middleClassP *= 1.01;
		}
		if (V.arcologies[0].FSPetiteAdmirationLaw === 1) {
			lowerClass += -200;
			lowerClassP *= 0.99;
			middleClass += 80;
			middleClassP *= 1.01;
		}
		if (V.arcologies[0].FSStatuesqueGlorificationLaw === 1) {
			lowerClass += -400;
			lowerClassP *= 0.95;
			middleClass += 40;
			middleClassP *= 1.01;
			upperClass += -10;
			upperClassP *= .99;
		}
		if (V.arcologies[0].FSIntellectualDependencyLaw === 1) {
			slaveDemandU *= 1.24;
			slaveDemandT *= 1.3;
			lowerClass += -50;
			lowerClassP *= 0.90;
			middleClass += -40;
			middleClassP *= 0.90;
			upperClass += -1;
			upperClassP *= .99;
		}
		if (V.arcologies[0].FSSlaveProfessionalismLaw === 1) {
			slaveDemandU *= 1.4;
			slaveDemandT *= 1.5;
			lowerClass += -300;
			lowerClassP *= 0.95;
			middleClass += -40;
			middleClassP *= 0.995;
			upperClass += -5;
			upperClassP *= .99;
			topClass += 7;
			topClassP *= 1.05;
			if (V.FSSlaveProfLawTrigger === 1) {
				V.lowerClass = Math.trunc(V.lowerClass * 0.8);
				V.middleClass = Math.trunc(V.middleClass * 0.8);
				V.upperClass = Math.trunc(V.upperClass * 0.8);
				V.FSSlaveProfLawTrigger = 2;
			}
		}
		if (V.arcologies[0].FSChattelReligionistCreed === 1) {
			if (V.nicaea.focus === "slaves") {
				slaveDemandU *= 1 + V.nicaea.power * -0.05;
				slaveDemandT *= 1 + V.nicaea.power * -0.0625;
				slaveProductivity += V.nicaea.power * 0.025;
				expirationFS *= 1 + V.nicaea.power * -0.125;
				lowerClass += V.nicaea.power * 100;
				lowerClassP *= 1 + V.nicaea.power * 0.005;
				topClass += V.nicaea.power * -2.5;
				topClassP *= 1 + V.nicaea.power * -0.005;
			} else if (V.nicaea.focus === "owners") {
				slaveDemandU *= 1 + V.nicaea.power * 0.05;
				slaveDemandT *= 1 + V.nicaea.power * 0.0625;
				lowerClass += V.nicaea.power * -100;
				lowerClassP *= 1 + V.nicaea.power * -0.005;
				middleClass += V.nicaea.power * -20;
				middleClassP *= 1 + V.nicaea.power * -0.0025;
				upperClass += V.nicaea.power * 6.75;
				upperClassP *= 1 + V.nicaea.power * 0.0025;
				topClass += V.nicaea.power * 2.5;
				topClassP *= 1 + V.nicaea.power * 0.005;
			}
			if (V.nicaea.assignment === Job.WHORE) {
				upperClass += V.nicaea.power * 6.75;
				upperClassP *= 1 + V.nicaea.power * 0.0025;
				topClass += V.nicaea.power * 1.25;
				topClassP *= 1 + V.nicaea.power * 0.0025;
			} else if (V.nicaea.assignment === Job.PUBLIC) {
				lowerClass += V.nicaea.power * 50;
				lowerClassP *= 1 + V.nicaea.power * 0.0025;
				middleClass += V.nicaea.power * 20;
				middleClassP *= 1 + V.nicaea.power * 0.0025;
			} else {
				slaveDemandU *= 1 + V.nicaea.power * 0.05;
				slaveDemandT *= 1 + V.nicaea.power * 0.0625;
				lowerClass += V.nicaea.power * -50;
				lowerClassP *= 1 + V.nicaea.power * -0.0025;
				middleClass += V.nicaea.power * -20;
				middleClassP *= 1 + V.nicaea.power * -0.0025;
				upperClass += V.nicaea.power * 13.5;
				upperClassP *= 1 + V.nicaea.power * 0.005;
				topClass += V.nicaea.power * 2.5;
				topClassP *= 1 + V.nicaea.power * 0.005;
			}
			if (V.nicaea.achievement === "slaves") {
				slaveDemandU *= 1 + V.nicaea.power * 0.2;
				slaveDemandT *= 1 + V.nicaea.power * 0.25;
				lowerClass += V.nicaea.power * -200;
				lowerClassP *= 1 + V.nicaea.power * -0.01;
			}
		}
		if (V.arcologies[0].FSAztecRevivalistLaw === 1) {
			lowerClass += 200;
			lowerClassP *= 1.01;
			middleClass += -40;
			middleClassP *= 0.995;
			upperClass += -13.5;
			upperClassP *= 0.995;
		}

		if (V.arcologies[0].FSAntebellumRevivalistLaw1 === 1) {
			middleClassP *= 1.50;
			upperClassP *= 1.25;
			topClassP *= 1.10;
		}

		if (r.length > 0) {
			App.UI.DOM.appendNewElement("h3", el, "Policies");
		}
		App.Events.addNode(el, r);
		return el;
	}

	/** @returns {HTMLParagraphElement} */
	function schools() {
		const el = document.createElement("p");
		for (const [SCH, schObj] of App.Data.misc.schools) {
			if (V[SCH].schoolPresent !== 1) {
				continue;
			}
			const r = [];
			r.push(`${capFirstChar(schObj.title)} has a`);
			if (V[SCH].schoolProsperity > 4) {
				r.push(`very prosperous`);
			} else if (V[SCH].schoolProsperity < -4) {
				r.push(`struggling`);
			} else {
				r.push(`thriving`);
			}
			r.push(`${schObj.branchName} in ${V.arcologies[0].name}.`);
			if (V[SCH].schoolProsperity >= 10) {
				switch (SCH) {
					case "GRI":
						r.push(`这是世界上最好的研究设施之一`);
						break;
					case "TFS":
						r.push(`它们是世界上最负盛名的扶她社团之一`);
						break;
					case "HA":
						r.push(`它是世界上最著名的学校之一`);
						break;
					default:
						r.push(`它是世界上最优秀的奴隶学校之一`);
				}
				if (V.rep > 19000) {
					r.push(r.pop() + `.`);
				} else {
					r.push(r.pop() + `, <span class="green">improving your reputation.</span>`);
					repX(200, "policies");
				}
				V[SCH].subsidize = 0;
				V[SCH].schoolProsperity = 10;
			}
			if (V[SCH].subsidize === 1) {
				r.push(`你实行补贴他们的政策。`);
				V[SCH].schoolProsperity++;
			} else if (V[SCH].subsidize === -1) {
				r.push(`你实行暗中削弱他们的政策。`);
				V[SCH].schoolProsperity--;
			}
			App.Events.addNode(el, r, "div");
		}

		return el;
	}

	/** @returns {boolean} */
	function isFrozen() {
		/* during bad weather and without appropriate upgrades, transport (including visitors and immigration/emigration) will be halted */
		let weatherFreeze = false;
		if (V.weatherToday.severity > 3) {
			if (V.secExpEnabled > 0 && V.SecExp.buildings.transportHub) {
				if (V.SecExp.buildings.transportHub.surfaceTransport < 4) {
					weatherFreeze = true;
				}
			} else if (V.antiWeatherFreeze < 2) {
				weatherFreeze = true;
			}
		} else if (V.weatherToday.severity > 2) {
			if (V.secExpEnabled > 0 && V.SecExp.buildings.transportHub) {
				if (V.SecExp.buildings.transportHub.surfaceTransport < 3) {
					weatherFreeze = true;
				}
			} else if (V.antiWeatherFreeze < 1) {
				weatherFreeze = true;
			}
		}
		if (weatherFreeze) {
			const warning = App.UI.DOM.combineNodes(`The terrible weather is `, App.UI.DOM.makeElement("span", `preventing people from entering or leaving`, ["red"]), ` your arcology. Improving your transport infrastructure will prevent this from happening.`);
			App.UI.DOM.appendNewElement("div", el, warning, ["note"]);
			V.weatherAwareness = 1;
		}
		return weatherFreeze;
	}

	function enslavement() {
		if (enslaved > 0) {
			const enslavedPC = Math.max(Math.trunc(enslaved / 4), 1);
			const enslavedNPC = enslaved - enslavedPC;
			V.menials += enslavedPC;
			V.NPCSlaves += enslavedNPC;
			if (enslaved > 1) {
				appendDiv(`In total <span class="green">${num(enslaved)} lower class citizens</span> 因未能偿还债务而被奴役。`);
				appendDiv(`<span class="green">You enslaved ${num(enslavedPC)}</span> 其中一些人，而生态建筑中的其他债权人奴役了其余的 ${num(enslavedNPC)}.`);
			} else {
				appendDiv(`<span class="green">作为生态建筑所有者，你认领了这名奴隶。</span>`);
			}
		}
	}

	/**
	 * @param {boolean} isFrozen
	 * @returns {number}
	 */
	function processDemand(isFrozen) {
		let transportHub = 1;
		let crime = 0.8;
		if (V.secExpEnabled > 0) {
			transportHub = 0.7;
			if (V.SecExp.buildings.transportHub) {
				transportHub += V.SecExp.buildings.transportHub.airport / 10 + V.SecExp.buildings.transportHub.surfaceTransport / 10;
			}
			crime = (100 - V.SecExp.core.crimeLow) / 100 + 0.2;
			const waterwayDamaged = App.Mods.SecExp.updateFacilityDamage("waterway");
			appendDiv(waterwayDamaged.text);
		}
		const terrainFactors = {
			urban: 1.2,
			rural: 1.0,
			marine: 1.0,
			ravine: 0.8,
			oceanic: 0.8
		};
		const terrain = terrainFactors[V.terrain] || 1.0;
		const honeymoon = 10 * V.arcologies[0].honeymoon;

		NaNCheck({FSScore, transportHub, crime, terrain, honeymoon, econMult}); // eslint-disable-line object-curly-newline

		if (isFrozen) {
			// no visitors when frozen, period
			V.visitors = 0;
		} else {
			V.visitors = Math.trunc(((V.arcologies[0].prosperity + FSScore * 5 + honeymoon) * transportHub * terrain * crime) * econMult);
			if (V.visitors < 50) {
				V.visitors = normalRandInt(50, 2);
			}
			appendDiv(`<span class="green">${num(V.visitors)} traders and tourists</span> 本周访问了你的生态建筑。`);
			appendDiv(App.Mods.SecExp.propagandaEffects("enslavement").text);
			enslaved += App.Mods.SecExp.propagandaEffects("enslavement").effect;
		}

		/* Slaves getting retired - happens even when frozen */
		if (V.policies.retirement.menial2Citizen === 1) {
			let weeklyRetiredMenials = V.menials / ((V.customMenialRetirementAge - 15) * 52);
			let weeklyRetiredNPCMenials = V.NPCSlaves / ((V.customMenialRetirementAge - 15) * 52);
			/* This implies a minimum menial age of 15. Even if the player sets minimum ages lower, there's no point having a 3 year old menial slave. 15 seems alright while being nice and round. This also implies ages are distributed evenly, no easy way around that.*/
			if (weeklyRetiredMenials > 1) {
				weeklyRetiredMenials = Math.trunc(weeklyRetiredMenials);
				if (weeklyRetiredMenials > 1) {
					appendDiv(`<span class="red">${num(weeklyRetiredMenials)} of your menial slaves</span> 本周作为自由公民退休。`);
				} else {
					appendDiv(`<span class="red">One of your menial slaves</span> 本周作为自由公民退休。`);
				}
			} else {
				weeklyRetiredMenials *= 100;
				if (weeklyRetiredMenials > random(1, 100)) {
					weeklyRetiredMenials = 1;
					appendDiv(`<span class="red">One of your menial slaves</span> 本周作为自由公民退休。`);
				} else {
					weeklyRetiredMenials = 0;
				}
			}
			if (weeklyRetiredNPCMenials > 1) {
				weeklyRetiredNPCMenials = Math.trunc(weeklyRetiredNPCMenials);
				if (weeklyRetiredNPCMenials > 1) {
					appendDiv(`<span class="red">${num(weeklyRetiredNPCMenials)} menial slaves</span> 本周由你拱顶城中的其他奴隶主安排作为自由公民退休。`);
				} else {
					appendDiv(`<span class="red">One menial slave</span> 本周由你拱顶城中的另一位奴隶主安排作为自由公民退休。`);
				}
			} else {
				weeklyRetiredNPCMenials *= 100;
				if (weeklyRetiredNPCMenials > random(1, 100)) {
					weeklyRetiredNPCMenials = 1;
					appendDiv(`<span class="red">One menial slave</span> 本周由你拱顶城中的另一位奴隶主安排作为自由公民退休。`);
				} else {
					weeklyRetiredNPCMenials = 0;
				}
			}
			V.menials -= weeklyRetiredMenials;
			V.NPCSlaves -= weeklyRetiredNPCMenials;
			V.lowerClass += weeklyRetiredMenials + weeklyRetiredNPCMenials;
		}

		/* Demand for simple labor*/
		const LSCD = Math.trunc((V.LSCBase * econMult) + (V.arcologies[0].prosperity * 4) + ((V.middleClass + V.visitors * 0.6) * 1.5) + ((V.upperClass + V.visitors * 0.2) * 3.5) + (V.topClass * 18));
		/* Demand for owning slaves*/
		const SCD = Math.trunc((V.upperClass * (2 + slaveDemandU)) + (V.topClass * (12 + slaveDemandT)));
		NaNCheck({LSCD, SCD});
		const maxSlaveLabor = Math.trunc(LSCD / slaveProductivity);
		/* Slave import/export only if transport accessible */
		if (!isFrozen) {
			if (V.NPCSlaves > SCD * 1.6) {
				/* More slaves than they know what to do with*/
				const NPCSlavesSold = V.NPCSlaves - Math.trunc(SCD * 1.6);
				V.menialDemandFactor -= NPCSlavesSold;
				V.NPCSlaves = Math.trunc(SCD * 1.6);
				if (NPCSlavesSold > 1) {
					appendDiv(`<span class="red">${num(NPCSlavesSold)}</span> slaves were sold by your inhabitants. They've got more than enough of them already.`);
				} else if (NPCSlavesSold > 0) {
					appendDiv(`<span class="red">One slave</span> was sold by your inhabitants. They've got more than enough of them already.`);
				}
			} else if (V.NPCSlaves > maxSlaveLabor - V.menials + SCD) {
				/* More slaves than there is work*/
				const NPCSlavesSold = V.NPCSlaves - Math.trunc(maxSlaveLabor - V.menials + SCD);
				V.menialDemandFactor -= NPCSlavesSold;
				V.NPCSlaves = maxSlaveLabor - V.menials + SCD;
				if (NPCSlavesSold > 1) {
					appendDiv(`<span class="red">${num(NPCSlavesSold)}</span> slaves were sold by your inhabitants. There was so little work that they failed to earn their keep.`);
				} else if (NPCSlavesSold > 0) {
					appendDiv(`<span class="red">One slave</span> was sold by your inhabitants. There was so little work that it failed to earn its keep.`);
				}
			} else if (V.NPCSlaves > SCD * 1.4) {
				/* Cutting back on slaves*/
				if (V.slaveCostFactor > 0.95) {
					const NPCSlavesSold = Math.trunc((V.NPCSlaves - SCD) * 0.4);
					V.menialDemandFactor -= NPCSlavesSold;
					V.NPCSlaves -= NPCSlavesSold;
					if (NPCSlavesSold > 1) {
						appendDiv(`<span class="red">${num(NPCSlavesSold)}</span> slaves were sold by your inhabitants. They've got more than enough of them already.`);
					} else if (NPCSlavesSold > 0) {
						appendDiv(`<span class="red">One slave</span> was sold by your inhabitants. They've got more than enough of them already.`);
					}
				}
			} else if (V.NPCSlaves > SCD * 1.2) {
				/* Selling excess slaves for profit*/
				if (V.slaveCostFactor > 1.1) {
					const NPCSlavesSold = Math.trunc((V.NPCSlaves - SCD) * 0.4);
					V.menialDemandFactor -= NPCSlavesSold;
					V.NPCSlaves -= NPCSlavesSold;
					if (NPCSlavesSold > 1) {
						appendDiv(`<span class="red">${num(NPCSlavesSold)}</span> were sold by your inhabitants. They saw an opportunity for profit.`);
					} else if (NPCSlavesSold > 0) {
						appendDiv(`<span class="red">One slave</span> was sold by your inhabitants. They saw an opportunity for profit.`);
					}
				}
			}
			/* Buying slaves because they are really cheap*/
			if (V.slaveCostFactor < 0.8) {
				if (V.NPCSlaves < SCD * 1.5) {
					const NPCSlavesBought = Math.trunc(SCD * 0.05);
					V.menialSupplyFactor -= NPCSlavesBought;
					V.NPCSlaves += NPCSlavesBought;
					if (NPCSlavesBought > 1) {
						appendDiv(`<span class="green">${num(NPCSlavesBought)} slaves</span> were bought by your inhabitants. They were too cheap to pass up on.`);
					} /* there's no way this ever ends up needing a 1 slave version*/
				}
			}
		}

		/* Lower Class Citizens*/
		/* Work left for lower class citizens*/
		let LCD = Math.trunc(((V.LSCBase * econMult) + (V.arcologies[0].prosperity * 4) + lowerClass + ((V.middleClass + V.visitors * 0.6) * 1.5) + ((V.upperClass + V.visitors * 0.2) * 3.5) + (V.topClass * 18) - (V.NPCSlaves + V.menials) * slaveProductivity) * V.rentEffectL * lowerClassP);
		if (V.classSatisfied.lowerClass !== 0) {
			LCD *= 1 + V.classSatisfied.lowerClass * 0.06;
		}
		NaNCheck({LCD});
		LCD = Math.max(LCD, 0);
		/* Changing population depending on work available, if transport is accessible */
		if (!isFrozen) {
			if (V.classSatisfied.lowerClass < 0) {
				appendDiv(`Your lower class is <span class="red">sexually frustrated</span> 并且宁愿住在别处。`);
			} else if (V.classSatisfied.lowerClass > 0) {
				appendDiv(`Your lower class is <span class="green">sexually satiated</span> 而他们的幸福吸引着其他人。`);
			}
			r = [];
			if (V.lowerClass < LCD) {
				let LCImmigration = Math.trunc((LCD - V.lowerClass) * (0.3 * terrain)) + 1 + secExpImmigrationBonus.effect;
				if (V.arcologies[0].FSIntellectualDependencyLaw === 1) { /* Enslaving the dumb lower class immigrants*/
					const intellectualDependencyEnslaved = Math.trunc(LCImmigration * 0.25);
					LCImmigration -= intellectualDependencyEnslaved;
					enslaved += intellectualDependencyEnslaved;
					r.push(`<span class="green">${capFirstChar(num(intellectualDependencyEnslaved))} dumb immigrants</span> 是为了他们自己好而被奴役的。`);
				}

				V.lowerClass += LCImmigration;
				if (LCImmigration > 1) {
					r.push(`<span class="green">${capFirstChar(num(LCImmigration))} lower class citizens</span> moved to your arcology.`);
				} else if (LCImmigration > 0) {
					r.push(`<span class="green">One lower class citizen</span> moved to your arcology.`);
				}
			} else if (V.lowerClass > LCD) {
				const LCEmigration = Math.trunc((V.lowerClass - LCD) * 0.4);
				const enslaveChance = 0.2;
				const enslavedEmigrants = Math.trunc(LCEmigration * enslaveChance * (1.0 - getBanishRatio()));
				V.lowerClass -= LCEmigration;
				enslaved += enslavedEmigrants;
				if (LCEmigration > 1) {
					r.push(`<span class="red">${capFirstChar(num(LCEmigration))} lower class citizens</span> 没有工作，曾试图离开你的生态建筑。`);
					if (enslavedEmigrants > 1) {
						r.push(`<span class="green">${capFirstChar(num(enslavedEmigrants))} 他们中一些人反而被奴役了。</span>`);
					} else if (enslavedEmigrants > 0) {
						r.push(`<span class="green">其中一人被改为奴役了。</span>`);
					}
				} else if (LCEmigration > 0) {
					r.push(`<span class="red">One lower class citizen</span> 因缺乏工作而离开了你的生态建筑。`);
				}
			}
			App.Events.addNode(el, r, "div");
		}

		enslavement();
		if (!isFrozen) {
			/* Import more slaves if they're still needed after enslavement */
			if (V.NPCSlaves < SCD) {
				const NPCSlavesBought = Math.trunc((SCD - V.NPCSlaves) * 0.75) + 1;
				V.menialSupplyFactor -= NPCSlavesBought;
				V.NPCSlaves += NPCSlavesBought;
				if (NPCSlavesBought > 1) {
					appendDiv(`<span class="green">${capFirstChar(num(NPCSlavesBought))} slaves</span> were bought by your inhabitants. They did not have enough of them to satisfy their needs.`);
				} else if (NPCSlavesBought > 0) {
					appendDiv(`<span class="green">One slave</span> was bought by your inhabitants. They did not quite have enough of them to satisfy their needs.`);
				}
			}
		}

		/* Middle Class Citizens*/
		/* Demand for Middle Class*/
		let MCD = Math.trunc(((V.MCBase * econMult) + V.arcologies[0].prosperity + middleClass + (V.NPCSlaves * 0.15) + (V.lowerClass * 0.1) + ((V.upperClass + V.visitors * 0.2) * 0.5) + (V.topClass * 2.5)) * V.rentEffectM * middleClassP);
		if (V.classSatisfied.middleClass !== 0) {
			MCD *= 1 + V.classSatisfied.middleClass * 0.06;
		}
		NaNCheck({MCD});
		MCD = Math.max(MCD, 200);
		if (!isFrozen) {
			if (V.classSatisfied.middleClass < 0) {
				appendDiv(`Your middle class is <span class="red">sexually frustrated</span> 并且宁愿住在别处。`);
			} else if (V.classSatisfied.middleClass > 0) {
				appendDiv(`Your middle class is <span class="green">sexually satiated</span> 而他们的幸福吸引着其他人。`);
			}
			if (V.middleClass < MCD) {
				/* Middle Class Citizens immigrating */
				const MCImmigration = Math.trunc((MCD - V.middleClass) * (0.3 * terrain)) + 1 + secExpImmigrationBonus.effect;
				V.middleClass += MCImmigration;
				if (MCImmigration > 1) {
					appendDiv(`<span class="green">${capFirstChar(num(MCImmigration))} middle class citizens</span> moved to your arcology.`);
				} else if (MCImmigration > 0) {
					appendDiv(`<span class="green">One middle class citizen</span> moved to your arcology.`);
				}
			} else if (V.middleClass > MCD) {
				/* Middle Class Citizens emigrating*/
				const MCEmigration = Math.trunc((V.middleClass - MCD) * 0.4);
				V.middleClass -= MCEmigration;
				if (MCEmigration > 1) {
					appendDiv(`<span class="red">${capFirstChar(num(MCEmigration))} middle class citizens</span> left your arcology.`);
				} else if (MCEmigration > 0) {
					appendDiv(`<span class="red">One middle class citizen</span> left your arcology.`);
				}
			}
		}

		/* Upper Class Citizens*/
		/* Demand for Upper Class*/
		let UCD = Math.trunc(((V.UCBase * econMult) + (V.arcologies[0].prosperity * 0.2) + upperClass + (V.NPCSlaves * 0.02) + (V.lowerClass * 0.025) + ((V.middleClass + V.visitors * 0.6) * 0.05) + (V.topClass * 0.3)) * V.rentEffectU * upperClassP);
		if (V.classSatisfied.upperClass !== 0) {
			UCD *= 1 + V.classSatisfied.upperClass * 0.06;
		}
		NaNCheck({UCD});
		UCD = Math.max(UCD, 50);
		if (!isFrozen) {
			if (V.classSatisfied.upperClass < 0) {
				appendDiv(`Your upper class is <span class="red">sexually frustrated</span> 并且宁愿住在别处。`);
			} else if (V.classSatisfied.upperClass > 0) {
				appendDiv(`Your upper class is <span class="green">sexually satiated</span> 而他们的幸福吸引着其他人。`);
			}
			if (V.upperClass < UCD) {
				/* Upper Class Citizens immigrating*/
				const UCImmigration = Math.trunc((UCD - V.upperClass) * (0.3 * terrain)) + 1 + secExpImmigrationBonus.effect;
				V.upperClass += UCImmigration;
				if (UCImmigration > 1) {
					appendDiv(`<span class="green">${capFirstChar(num(UCImmigration))} upper class citizens</span> moved to your arcology.`);
				} else if (UCImmigration > 0) {
					appendDiv(`<span class="green">One upper class citizen</span> moved to your arcology.`);
				}
			} else if (V.upperClass > UCD) {
				/* Upper Class Citizens Emigrating*/
				const UCEmigration = Math.trunc((V.upperClass - UCD) * 0.4);
				V.upperClass -= UCEmigration;
				if (UCEmigration > 1) {
					appendDiv(`<span class="red">${capFirstChar(num(UCEmigration))} upper class citizens</span> left your arcology.`);
				} else if (UCEmigration > 0) {
					appendDiv(`<span class="red">One upper class citizen</span> left your arcology.`);
				}
			}
		}

		/* Top Class Citizens*/
		/* Top Class Interest in living in your arcology*/
		let TCD = Math.trunc((V.GDP / 15 + topClass) * V.rentEffectT * topClassP + V.TCBase);
		if (V.eliteFailTimer > 0) {
			/* when you fail the eugenics Elite and they leave this triggers*/
			TCD -= Math.trunc(V.eliteFail / 15 * V.eliteFailTimer);
			V.eliteFailTimer--;
		}
		if (V.classSatisfied.topClass !== 0) {
			TCD *= 1 + V.classSatisfied.topClass * 0.06;
		}
		NaNCheck({TCD});
		TCD = Math.max(TCD, 15);
		if (!isFrozen) {
			if (V.classSatisfied.topClass < 0) {
				appendDiv(`Your millionaires are <span class="red">sexually frustrated</span> 并且宁愿住在别处。`);
			} else if (V.classSatisfied.topClass > 0) {
				appendDiv(`Your millionaires are <span class="green">sexually satiated</span> 而他们的幸福吸引着其他人。`);
			}
			if (V.topClass < TCD) {
				/* Top Class Citizens immigrating*/
				const TCImmigration = Math.trunc((TCD - V.topClass) * (0.3 * terrain)) + 1 + secExpImmigrationBonus.effect;
				V.topClass += TCImmigration;
				if (TCImmigration > 1) {
					appendDiv(`<span class="green">${capFirstChar(num(TCImmigration))} millionaires</span> moved to your arcology.`); /* Fat Cat? One-Percenter? */
				} else if (TCImmigration > 0) {
					appendDiv(`<span class="green">One millionaire</span> moved to your arcology.`);
				}
			} else if (V.topClass > TCD) {
				/* Top Class Citizens emigrating*/
				const TCEmigration = Math.trunc((V.topClass - TCD) * 0.4) + 1;
				V.topClass -= TCEmigration;
				if (TCEmigration > 1) {
					appendDiv(`<span class="red">${capFirstChar(num(TCEmigration))} millionaires</span> left your arcology.`);
				} else if (TCEmigration > 0) {
					appendDiv(`<span class="red">One millionaire</span> left your arcology.`);
				}
			}
		}

		/* report SecExp bonuses if transport is available */
		if (!isFrozen) {
			appendDiv(secExpImmigrationBonus.text);
		}

		/* show calculation breakdown for debug/cheat */
		if (V.cheatMode === 1 || V.debugMode === 1) {
			const table = App.UI.DOM.appendNewElement("table", el);
			App.UI.DOM.makeRow(table, `${V.arcologies[0].prosperity} Prosperity`, `${FSScore} FS Score`, `${honeymoon} Honeymoon`, `${transportHub} Transporthub`, `${terrain} Terrain`, `${crime} Crime`);
			App.UI.DOM.makeRow(table, `${LSCD.toFixed(1)} Lower + Slave Class Demand`, `${SCD.toFixed(1)} Slave Class Demand`, `${slaveProductivity.toFixed(1)} Slave Productivity`);
			App.UI.DOM.makeRow(table, `${LCD.toFixed(1)} Lower Class Demand`, `${lowerClassP.toFixed(1)} LC Multiplier`);
			App.UI.DOM.makeRow(table, `${MCD.toFixed(1)} Middle Class Demand`, `${middleClassP.toFixed(1)} MC Multiplier`);
			App.UI.DOM.makeRow(table, `${UCD.toFixed(1)} Upper Class Demand`, `${upperClassP.toFixed(1)} UC Multiplier`);
			App.UI.DOM.makeRow(table, `${TCD.toFixed(1)} Top Class Demand`, `${topClassP.toFixed(1)} TC Multiplier`);
		}

		return Math.trunc(maxSlaveLabor - SCD);
	}

	/** @returns {DocumentFragment} */
	function slaveRetirement() {
		const el = new DocumentFragment();
		const r = [];
		/* Slave retirement trigger pulled (one time only)*/
		if (V.citizenRetirementTrigger === 1) {
			let citizenRetirementImpact;
			if (V.customMenialRetirementAge >= 65) {
				citizenRetirementImpact = 0.475 - Math.clamp(V.customMenialRetirementAge / 200, 0.325, 0.475);
			} else {
				citizenRetirementImpact = 0.9 - Math.clamp(V.customMenialRetirementAge / 100, 0.2, 0.65);
			}
			if (V.arcologies[0].FSSupremacistLawME + V.arcologies[0].FSSubjugationistLawME > 0) {
				citizenRetirementImpact *= 2 / 3;
			}
			V.lowerClass += Math.trunc((V.NPCSlaves + V.menials) * (0.05 + citizenRetirementImpact));
			const menialsRetirement = Math.trunc(V.menials * (0.05 + citizenRetirementImpact));
			V.menials = Math.trunc(V.menials * (0.95 - citizenRetirementImpact));
			const ASlavesRetirement = Math.trunc(V.NPCSlaves * (0.05 + citizenRetirementImpact));
			V.NPCSlaves = Math.trunc(V.NPCSlaves * (0.95 - citizenRetirementImpact));
			V.citizenRetirementTrigger = 2;
			r.push(`你已实施公民退休制度，达到年龄条件的奴隶获得自由。`);
			if (menialsRetirement > 1) {
				r.push(`<span class="red">${num(menialsRetirement)} of your menial slaves</span> were retired.`);
			} else if (menialsRetirement > 0) {
				r.push(`<span class="red">One of your menial slaves</span> was retired.`);
			}
			if (ASlavesRetirement > 1) {
				r.push(`<span class="red">${num(ASlavesRetirement)} slaves</span> 在你的生态建筑中被授予了公民退休待遇。`);
			}
			/* I could bother with a single slave retirement message, but that's never going to get used*/
		}
		App.Events.addNode(el, r);
		return el;
	}

	/** @returns {HTMLDivElement} */
	function expiration() {
		const el = document.createElement("div");
		const r = [];
		/* Citizen expiration */
		let z = [];
		const deathsLC = Math.trunc(V.lowerClass * expirationLC);
		const deathsMC = Math.trunc(V.middleClass * expirationMC);
		const deathsUC = Math.trunc(V.upperClass * expirationUC);
		const deathsTC = Math.trunc(V.topClass * expirationTC);
		V.lowerClass -= deathsLC;
		V.middleClass -= deathsMC;
		V.upperClass -= deathsUC;
		V.topClass -= deathsTC;
		if (deathsLC > 0) {
			z.push(numberWithPluralOne(deathsLC, "lower class citizen"));
		}
		if (deathsMC > 0) {
			z.push(numberWithPluralOne(deathsMC, "middle class citizen"));
		}
		if (deathsUC > 0) {
			z.push(numberWithPluralOne(deathsUC, "upper class citizen"));
		}
		if (deathsTC > 0) {
			z.push(numberWithPluralOne(deathsTC, "millionaire"));
		}
		if (deathsLC > 0 || deathsMC > 0 || deathsUC > 0 || deathsTC > 0) {
			r.push(App.UI.DOM.makeElement("span", `${capFirstChar(toSentence(z))} 因自然原因去世了。`, ["red"]));
		}

		/* Slave expiration*/
		const expirationPC = Math.trunc(V.menials * expirationFS);
		const expirationFD = Math.trunc(V.fuckdolls * expirationFS);
		const expirationBR = Math.trunc(V.menialBioreactors * expirationFS);
		const expirationNPC = Math.trunc(V.NPCSlaves * expirationFS);
		const expiration = expirationPC + expirationNPC + expirationFD + expirationBR;
		V.NPCSlaves -= expirationNPC;
		V.menials -= expirationPC;
		V.fuckdolls -= expirationFD;
		V.menialBioreactors -= expirationBR;
		if (expiration > 0) {
			if (expirationFS <= 0.5) {
				r.push(`<span class="red">${capFirstChar(numberWithPluralOne(expiration, "slave"))} passed away</span> due to natural causes.`);
			} else {
				r.push(`<span class="red">${capFirstChar(numberWithPluralOne(expiration, "slave"))} died</span> 由于你的生态建筑中艰苦的工作条件。`);
			}
			if (expirationPC > 1) {
				r.push(`Of which <span class="red">${num(expirationPC)} were yours.</span>`);
			} else if (expirationPC > 0) {
				r.push(`<span class="red">One of them was yours.</span>`);
			}
		}

		App.Events.addNode(el, r);
		return el;
	}

	/** @returns {Array<string|HTMLSpanElement>} */
	function denseApartments() {
		/* increases lowerclass attraction based on number of dense apartments */
		let r = [];
		let count = 0;
		V.building.findCells(cell => !(cell instanceof App.Arcology.Cell.Penthouse))
			.forEach(cell => {
				if (cell instanceof App.Arcology.Cell.Apartment) {
					if (cell.type === 3) {
						count++;
						lowerClass += 40;
					}
				}
			});
		if (count > 9) {
			r.push(App.UI.DOM.makeElement("span", `大量下层阶级市民`, ["green"]));
			r.push(`被那些布满密集公寓的区域所吸引。`);
		} else if (count > 5) {
			r.push(App.UI.DOM.makeElement("span", `大量下层阶级市民`, ["green"]));
			r.push(`被你连绵成片的密集公寓街区所吸引。`);
		} else if (count > 2) {
			r.push(App.UI.DOM.makeElement("span", `中等数量的下层阶级市民`, ["green"]));
			r.push(`被你密集的公寓群所吸引`);
		} else if (count > 0) {
			r.push(App.UI.DOM.makeElement("span", `少量的下层公民`, ["green"]));
			r.push(`被你的密集公寓所吸引。`);
		}
		return r;
	}

	/** @returns {number} a float */
	function getBanishRatio() {
		/* Some proportion of newly-enslaved citizens might instead be banished, if you don't keep old menials.
		 * This should probably use an actuarial age distribution instead of this piecewise function. */
		let banishedRatio = 0.0;
		if (V.policies.retirement.menial2Citizen === 1) {
			if (V.customMenialRetirementAge >= 65) {
				banishedRatio = 0.475 - Math.clamp(V.customMenialRetirementAge / 200, 0.325, 0.475);
			} else {
				banishedRatio = 0.9 - Math.clamp(V.customMenialRetirementAge / 100, 0.2, 0.65);
			}
			if (V.arcologies[0].FSSupremacistLawME + V.arcologies[0].FSSubjugationistLawME > 0) {
				banishedRatio *= 2 / 3;
			}
			banishedRatio += 0.05; // not sure what the extra 5% is for...
		}
		return banishedRatio;
	}

	function citizenToSlave() {
		/* Citizens turning into slaves, or being banished because they can't be */
		const banished = Math.trunc((V.lowerClass * welfareFS) * getBanishRatio());
		enslaved = Math.trunc(V.lowerClass * welfareFS) - banished;
		V.lowerClass -= (enslaved + banished);
		if (banished > 0) {
			appendDiv(`<span class="red">${banished} citizens were banished</span> from your arcology; they committed enslavable offenses, but were too old to be enslaved.`);
		}
	}

	/** @param {string} text */
	function appendDiv(text) {
		const div = document.createElement("div");
		$(div).append(text);
		el.append(div);
	}

	/** @param {object} obj */
	function NaNCheck(obj) {
		for (const n of Object.values(obj)) {
			if (isNaN(n)) {
				throw new Error(`Economy encountered unexpected NaN: ${JSON.stringify(obj)}.`);
			}
		}
	}
};
