/**
 * @param {number} oldACitizens
 * @returns {DocumentFragment}
 */
App.Mods.SecExp.securityReport = function(oldACitizens) {
	let immigration = 0;
	let emigration = 0;
	let secGrowth = 0;
	let crimeGrowth = 0;
	if (V.ACitizens > oldACitizens) {
		immigration = V.ACitizens - oldACitizens;
	} else {
		emigration = oldACitizens - V.ACitizens; // takes into account citizens leaving and those getting enslaved
	}
	const activeUnits = App.Mods.SecExp.battle.activeUnits();
	/** @type {(string|HTMLElement|DocumentFragment)[]} */
	let r = V.useTabs === 0 ? ['<h2>Security</h2>'] : [];

	if (V.SecExp.buildings.secHub && V.SecExp.buildings.secHub.menials > 0) {
		r.push(`${num(V.SecExp.buildings.secHub.menials)}奴隶们正努力提升你的生态建筑的安保，而你的`);
	} else {
		r.push(`你的`);
	}

	if (V.mercenaries >= 1 && V.arcologyUpgrade.drones === 1) {
		r.push(`雇佣兵与安保无人机不知疲倦地巡逻街道，以保障安全。`);
	} else if (V.arcologyUpgrade.drones === 1) {
		r.push(`安全无人机不知疲倦地巡逻生态建筑，以保障其安全。`);
	} else {
		r.push(`忠心的下属们竭尽全力维护生态城的安全。`);
	}

	// security modifiers
	if (V.PC.career === "mercenary") {
		r.push(`你过去作为雇佣兵的经历让你更容易管理这座生态建筑的安全。`);
		secGrowth += 1;
	}
	if (V.SecExp.smilingMan.progress === 10) {
		r.push(`那位被世人称为“微笑男人”的前罪犯施展其令人印象深刻的本领，大幅提高了你安保措施的效率。`);
		secGrowth += 2;
	}
	if (V.ACitizens + V.ASlaves <= 5000) {
		r.push(`居民人数很少，这让他们的工作更轻松。`);
		secGrowth += 2;
	} else if (V.ACitizens + V.ASlaves <= 7500) {
		r.push(`居民数量相当少，使他们的工作稍微轻松一些。`);
		secGrowth += 1;
	} else if (V.ACitizens + V.ASlaves <= 10000) {
		r.push(`居民数量相当多，使他们的工作稍微困难一些。`);
		secGrowth -= -0.5;
	} else if (V.ACitizens + V.ASlaves <= 15000) {
		r.push(`居民人数众多，让他们的工作更加困难。`);
		secGrowth -= 1;
	} else {
		r.push(`居民数量极多，使他们的工作困难得多。`);
		secGrowth -= 2;
	}
	if (V.SecExp.edicts.weaponsLaw === 3) {
		r.push(`你的生态建筑内武器完全自由流通，使安保工作变得棘手得多。`);
		secGrowth -= 1.5;
	} else if (V.SecExp.edicts.weaponsLaw === 2) {
		r.push(`武器流通略显宽松，使保障${V.arcologies[0].name}的安全变得稍微困难。`);
		secGrowth -= 1;
	} else if (V.SecExp.edicts.weaponsLaw === 1) {
		r.push(`你严格的武器法使暴力犯罪极少发生，安全部门无需处理太多此类事件。`);
		secGrowth = 0;
	} else {
		r.push(`你对武器的全面禁令使保障你的生态建筑安全变得容易得多。`);
		secGrowth += 1.5;
	}
	if (immigration >= 0 && emigration === 0) {
		if (immigration < 50) {
			r.push(`本周抵达生态城的移民数量有限，对当前安保措施的效率没有任何严重影响。`);
			secGrowth += 0.5;
		} else if (immigration < 150) {
			r.push(`本周抵达生态城的移民数量高到足以使安保协议复杂化。`);
			secGrowth -= 0.2;
		} else if (immigration < 300) {
			r.push(`本周抵达生态建筑的移民数量众多，使安保协议变得更加复杂。`);
			secGrowth -= 0.5;
		} else if (immigration < 500) {
			r.push(`本周抵达生态建筑的移民数量众多，使安保规程变得极为复杂。`);
			secGrowth -= 1;
		} else {
			r.push(`本周抵达生态建筑的移民数量极高，使安保规程变得极为复杂。`);
			secGrowth -= 2;
		}
	}
	if (V.visitors < 300) {
		r.push(`往来访客数量有限，并未对当前安保措施的效率造成严重影响。`);
		secGrowth += 0.5;
	} else if (immigration < 750) {
		r.push(`来来往往的访客数量使安保规程有些复杂。`);
		secGrowth -= 0.2;
	} else if (immigration < 1500) {
		r.push(`大量访客来来往往，使安保规程变得复杂。`);
		secGrowth -= 0.5;
	} else if (immigration < 2500) {
		r.push(`大量访客来来往往，使安保规程变得极为复杂。`);
		secGrowth -= 1;
	} else {
		r.push(`往来访客数量极多，使安保流程严重复杂化。`);
		secGrowth -= 2;
	}
	if (emigration !== 0 && immigration === 0) {
		if (emigration < 100) {
			r.push(`本周市民数量的有限减少，对当前安全措施的效率没有任何严重影响。`);
			secGrowth += 0.5;
		} else if (emigration < 300) {
			r.push(`本周市民数量的减少足以让安全协议变得复杂。`);
			secGrowth -= 0.2;
		} else if (emigration < 600) {
			r.push(`本周公民数量的大幅减少使安全协议复杂化。`);
			secGrowth -= 0.5;
		} else if (emigration < 1000) {
			r.push(`本周公民数量大幅减少，使安保规程变得极为复杂。`);
			secGrowth -= 1;
		} else {
			r.push(`本周公民数量锐减，使安保规程变得极为复杂。`);
			secGrowth -= 2;
		}
	}
	if (V.SecExp.core.crimeLow < 20) {
		r.push(`犯罪在生态建筑中是个遥远的问题，这使得改善治安更加容易。`);
		secGrowth += 1;
	} else if (V.SecExp.core.crimeLow < 40) {
		r.push(`犯罪在生态建筑中只是小问题，严重程度不足以干扰安保工作。`);
	} else if (V.SecExp.core.crimeLow < 60) {
		r.push(`犯罪是生态建筑中的一个问题，这使得改善安保更加困难。`);
		secGrowth -= 0.5;
	} else if (V.SecExp.core.crimeLow < 80) {
		r.push(`犯罪在生态建筑中是一个难以承受的问题，这使得改善安保困难重重。`);
		secGrowth -= 1;
	} else {
		r.push(`犯罪在生态建筑中占据统治地位，这使得改善安保极其困难。`);
		secGrowth -= 2;
	}
	if (V.SecExp.core.authority < 5000) {
		r.push(`你在生态建筑中拥有的较低权限妨碍了安保部门的努力。`);
		secGrowth -= 1;
	} else if (V.SecExp.core.authority < 7500) {
		r.push(`你在生态建筑中拥有的有限权限妨碍了安保部门的努力。`);
		secGrowth -= 0.5;
	} else if (V.SecExp.core.authority < 10000) {
		r.push(`你在生态建筑中拥有的权威对安保部门的工作没有显著影响。`);
	} else if (V.SecExp.core.authority < 15000) {
		r.push(`你在生态建筑中拥有的高权限促进了安保部门的工作。`);
		secGrowth += 0.5;
	} else {
		r.push(`你在生态建筑中拥有的绝对权威让安保部门的工作轻松了许多。`);
		secGrowth += 1;
	}
	if (activeUnits >= 6) {
		r.push(`你的军队规模相当于一支小型军队。有如此兵力可供调遣，维持治安会更容易。`);
		secGrowth += 0.5;
	}
	if (V.SecExp.battles.victories + V.SecExp.battles.losses >= 1) {
		if (V.SecExp.battles.lastEncounterWeeks < 3) {
			r.push(`最近的袭击对生态建筑的安全产生了负面影响。`);
			secGrowth -= 1;
		} else if (V.SecExp.battles.lastEncounterWeeks < 5) {
			r.push(`尽管已过去一段时间，上一次袭击仍对生态建筑的安全造成负面影响。`);
			secGrowth -= 0.5;
		} else {
			r.push(`这座生态建筑已有一段时间未遭攻击，这对安保产生了积极影响。`);
			secGrowth += 0.5;
		}
	}

	if (V.SecExp.buildings.transportHub) {
		secGrowth -= (V.SecExp.buildings.transportHub.airport + V.SecExp.buildings.transportHub.surfaceTransport - V.SecExp.buildings.transportHub.security * 3) / 2;
		r.push(`运输枢纽尽管用处很大，却是恶意行为的热点`);
		if (V.SecExp.buildings.transportHub.airport + V.SecExp.buildings.transportHub.surfaceTransport > V.SecExp.buildings.transportHub.security * 3) {
			r.push(`活动与枢纽安保部队不足以应对所有威胁。`);
		} else {
			r.push(`活动，但枢纽安保部队足以胜任。`);
		}
	}

	if (V.SecExp.buildings.propHub && V.SecExp.buildings.propHub.upgrades.blackOps > 0) {
		r.push(`你的秘密行动小组被证明是对抗任何威胁你生态建筑安全之人的强大工具。`);
		secGrowth += 0.5 * random(1, 2);
	}

	const assistantDamaged = App.Mods.SecExp.updateFacilityDamage("assistant");
	r.push(assistantDamaged.text);
	secGrowth -= assistantDamaged.security;
	crimeGrowth += assistantDamaged.crime;

	if (V.SF.Toggle && V.SF.Active >= 1) {
		if (V.SecExp.edicts.SFSupportLevel >= 3) {
			r.push(`被分配到安保总部的两小队${V.SF.Lower}为安保部门提供了至关重要的帮助。`);
		}
		if (V.SecExp.edicts.SFSupportLevel >= 2) {
			r.push(`被派往安保总部的${V.SF.Lower}训练官提高了其效率。`);
		}
		if (V.SecExp.edicts.SFSupportLevel >= 1) {
			r.push(`为你的安全部门提供来自${V.SF.Lower}的装备会略微提高你生态建筑的安保水平。`);
		}
		secGrowth *= 1+(V.SecExp.edicts.SFSupportLevel/10);
	}

	let secRest = App.Mods.SecExp.Check.secRestPoint() * (Math.clamp(V.SecExp.buildings.secHub ? V.SecExp.buildings.secHub.menials : 0, 0, App.Mods.SecExp.Check.reqMenials()) / App.Mods.SecExp.Check.reqMenials());
	secRest = Math.max(20, secRest);
	if (secRest < App.Mods.SecExp.Check.reqMenials() && V.SecExp.buildings.secHub) {
		r.push(`总部人手有限，妨碍了本周在安保方面取得的改善。`);
	} else if (secRest < App.Mods.SecExp.Check.reqMenials()) {
		r.push(`可用的有限基础设施正逐渐削弱生态建筑的安全水平。`);
	}

	r.push(`巨构城市的安全等级是`);
	if (V.SecExp.core.security > (secRest + 5)) {
		r.push(`超过其有效静息点，限制了本周可达到的增长。`);
		secGrowth *= 0.5;
	} else if (V.SecExp.core.security < (secRest - 5)) {
		r.push(`低于其有效静息点，从而加速其生长。`);
		secGrowth *= 1.5;
	} else if (V.SecExp.core.security === secRest) {
		r.push(`在其有效静息点，这严重限制了外部因素对本周可实现变化的影响。`);
		secGrowth *= 0.3;
	} else {
		r.push(`接近其有效静止点，这严重限制了外部因素对本周可实现变化的影响。`);
		if (secGrowth < 0) {
			secGrowth *= 0.3;
		}
	}

	const restGrowth = (secRest - V.SecExp.core.security) * 0.2;
	const newSec = Math.trunc(V.SecExp.core.security + secGrowth + restGrowth);
	if (newSec < V.SecExp.core.security) {
		r.push(`本周 <span class="red">治安下降了。</span>`);
	} else if (newSec === V.SecExp.core.security) {
		r.push(`本周<span class="yellow">安保没有变化。</span>`);
	} else {
		r.push(`本周 <span class="green">治安改善了。</span>`);
	}
	V.SecExp.core.security = Math.clamp(newSec, 0, 100);

	r.push(`<br><br><strong>犯罪</strong>：`);
	r.push(`由于旧世界国家的衰败，有组织犯罪越来越关注繁荣的自由城市，包括你的城市。这有一个`);
	if (V.week < 30) {
		r.push(`small`);
		crimeGrowth += 0.5;
	} else if (V.week < 60) {
		r.push(`noticeable`);
		crimeGrowth += 1;
	} else if (V.week < 90) {
		r.push(`moderate`);
		crimeGrowth += 1.5;
	} else if (V.week < 120) {
		r.push(`big`);
		crimeGrowth += 2;
	} else {
		r.push(`huge`);
		crimeGrowth += 2.5;
	}
	r.push(`对生态城中犯罪活动增长的影响。`);

	if (V.arcologies[0].prosperity < 50) {
		r.push(`生态建筑繁荣度低下，便于犯罪招募和组织。`);
		crimeGrowth += 1;
	} else if (V.arcologies[0].prosperity < 80) {
		r.push(`生态建筑相当低的繁荣度有利于犯罪招募和组织。`);
		crimeGrowth += 0.5;
	} else if (V.arcologies[0].prosperity < 120) {
		r.push(`生态城的繁荣程度既不够高也不够低，对犯罪招募和组织没有显著影响。`);
	} else if (V.arcologies[0].prosperity < 160) {
		r.push(`生态城的繁荣程度足够高，能为市民提供体面的生活，从而阻碍犯罪招募和组织。`);
		crimeGrowth -= 0.5;
	} else if (V.arcologies[0].prosperity < 180) {
		r.push(`生态建筑的繁荣程度足以让市民过上体面的生活，这显著阻碍了犯罪的招募与组织。`);
		crimeGrowth -= 1;
	} else {
		r.push(`拱顶都市的繁荣程度足以让市民过上非常好的生活，大大阻碍了犯罪招募与组织。`);
		crimeGrowth -= 2;
	}
	if (V.ASlaves < 1000) {
		r.push(`拱顶城市中奴隶数量较少并不妨碍执法活动，从而限制了犯罪的增长。`);
		crimeGrowth -= 1;
	} else if (V.ASlaves < 2000) {
		r.push(`生态建筑中奴隶数量相当少，这并未明显妨碍执法活动，从而限制了犯罪增长。`);
		crimeGrowth -= 0.5;
	} else if (V.ASlaves < 3000) {
		r.push(`巨构建筑中的奴隶数量正成为执法障碍，助长犯罪增长。`);
		crimeGrowth += 1;
	} else {
		r.push(`生态建筑内的奴隶数量正成为执法部门的一大问题，助长了犯罪增长。`);
		crimeGrowth += 1.5;
	}
	if (V.SecExp.core.security <= 20) {
		r.push(`现有的安全措施极其有限，使犯罪不受阻碍地增长。`);
	} else if (V.SecExp.core.security <= 50) {
		r.push(`现有的安全措施效果和作用有限，在打击犯罪方面只取得好坏参半的结果。`);
		crimeGrowth -= 1.5;
	} else if (V.SecExp.core.security <= 75) {
		r.push(`现有的安保措施完善且有效，严重削弱了你生态建筑城内犯罪活动的获利能力。`);
		crimeGrowth -= 3;
	} else {
		r.push(`现有的安保措施极其完善且非常有效，甚至对现存最强大的犯罪组织也构成严重威胁。`);
		crimeGrowth -= 5.5;
	}
	if (V.SecExp.core.authority < 5000) {
		r.push(`你的低权威让犯罪得以不受干扰地滋长。`);
		crimeGrowth += 1;
	} else if (V.SecExp.core.authority < 7500) {
		r.push(`你相对较低的权威助长了犯罪活动。`);
		crimeGrowth += 0.5;
	} else if (V.SecExp.core.authority < 10000) {
		r.push(`你的权威不足以遏制犯罪活动。`);
	} else if (V.SecExp.core.authority < 15000) {
		r.push(`你的高度权威是打击犯罪的有效工具。`);
		crimeGrowth -= 1;
	} else {
		r.push(`你的绝对权威是打击犯罪的极其有效的工具。`);
		crimeGrowth -= 2;
	}
	if (V.cash >= 100000) {
		r.push(`你的巨额财富就像信标，吸引着最贪婪的罪犯，把他们召到你的生态建筑，如同飞蛾扑火。`);
		crimeGrowth += 0.5;
	}
	if (V.SecExp.buildings.propHub && V.SecExp.buildings.propHub.upgrades.marketInfiltration > 0) {
		crimeGrowth += 0.5 * random(1, 2);
	}

	const crimeCap = Math.trunc(Math.clamp(App.Mods.SecExp.Check.crimeCap() + (App.Mods.SecExp.Check.crimeCap() - App.Mods.SecExp.Check.crimeCap() * ((V.SecExp.buildings.secHub ? V.SecExp.buildings.secHub.menials : 0) / App.Mods.SecExp.Check.reqMenials())), 0, 100));
	if (V.SecExp.buildings.secHub) {
		if (crimeCap > App.Mods.SecExp.Check.crimeCap()) {
			r.push(`分配给总部的员工有限，让罪犯有更多活动空间。`);
		}
		if (V.SecExp.buildings.secHub.coldstorage < 6) {
			if (V.SecExp.core.authority > 12000) {
				if (V.SecExp.buildings.secHub.coldstorage === 0) {
					r.push(`Adding a facility`);
				} else {
					r.push(`改善附设的冷藏设施`);
				}
				r.push(`交给保安总部应该能让员工更高效地处理犯罪。`);
			}
		} else {
			r.push(`附属于安保总部的冷藏设施让工作人员处理犯罪更高效。`);
		}
	}
	const newCrime = Math.trunc(Math.clamp(V.SecExp.core.crimeLow + crimeGrowth, 0, crimeCap));
	if (newCrime > V.SecExp.core.crimeLow) {
		r.push(`本周 <span class="red">犯罪增加了。</span>`);
	} else if (newCrime === V.SecExp.core.crimeLow) {
		r.push(`本周<span class="yellow">犯罪没有变化。</span>`);
	} else {
		r.push(`本周 <span class="green">犯罪减少了。</span>`);
	}
	V.SecExp.core.crimeLow = Math.clamp(newCrime, 0, 100);

	if (V.SecExp.edicts.defense.militia >= 1 || activeUnits >= 1) {
		r.push(`<br><br> <strong>军事</strong>：`);
		if (V.SecExp.edicts.defense.militia >= 1) {
			let recruitsMultiplier = 1;
			let recruitLimit = 0;
			let adjust;

			const SF = App.Mods.SecExp.assistanceSF('security', 'militia');
			r.push(SF.text); recruitsMultiplier += SF.bonus;

			const propagandaEffects = App.Mods.SecExp.propagandaEffects("recruitment");
			r.push(propagandaEffects.text);
			recruitsMultiplier *= (1 + propagandaEffects.effect);
			if (V.SecExp.edicts.defense.militia === 2) {
				r.push(`你的民兵只接纳自愿的公民，他们随时准备保卫自己的生态建筑。`);
				recruitLimit = App.Mods.SecExp.militiaCap(); adjust = 0.0025;
				if (V.rep >= 10000) {
					r.push(`许多市民自愿参战，只为像你这样的名人而战。`);
					recruitLimit += adjust;
				}
				if (V.SecExp.core.authority >= 10000) {
					r.push(`许多公民认为为你而战是他们的职责，这提高了志愿入伍人数。`);
					recruitLimit += adjust;
				}
			} else if (V.SecExp.edicts.defense.militia === 3) {
				r.push(`成年公民必须加入民兵服役一段时间。`);
				recruitLimit = App.Mods.SecExp.militiaCap(); adjust = 0.005;
			} else if (V.SecExp.edicts.defense.militia === 4) {
				r.push(`成年公民必须登记，并在必要时到民兵服役。`);
				recruitLimit = App.Mods.SecExp.militiaCap(); adjust = 0.01;
			} else if (V.SecExp.edicts.defense.militia === 5) {
				r.push(`每位公民都必须接受训练并参与生态建筑的军事活动。`);
				recruitLimit = App.Mods.SecExp.militiaCap(); adjust = 0.02;
			}
			if (V.SecExp.edicts.defense.lowerRequirements === 1) {
				r.push(`你加入民兵的体能要求宽松，让更多公民能够加入。`);
				recruitLimit += adjust;
			}
			if (V.SecExp.edicts.defense.militia >= 3) {
				if (V.SecExp.edicts.defense.militaryExemption === 1) {
					r.push(`一些市民更愿意通过资金支持而不是服兵役来为生态城的防御做贡献，这让你<span class="yellowgreen">获得一小笔钱。</span>`);
					recruitLimit -= adjust;
					cashX(250, "securityExpansion");
				}
				if (V.SecExp.edicts.defense.noSubhumansInArmy === 1) {
					r.push(`保证武装部队的纯洁性会带来潜在兵源的少量损失。`);
					recruitLimit -= adjust;
				}
				if (V.SecExp.edicts.defense.pregExemption === 1) {
					r.push(`许多怀孕的市民不愿服兵役，以免危及自己和腹中的孩子。`);
					recruitLimit -= adjust;
				}
			}

			const recruits = Math.trunc((recruitLimit * V.ACitizens - App.Mods.SecExp.Manpower.totalMilitia) / 20 * recruitsMultiplier);
			if (recruits > 0) {
				V.SecExp.units.militia.free += recruits;
				r.push(`本周有 ${recruits} 名市民加入了民兵。<br>`);
			} else if (V.SecExp.edicts.defense.militia === 5) {
				r.push(`本周没有公民加入你的民兵，因为你的社会已经达到军事化极限。<br>`);
			} else if (V.SecExp.edicts.defense.militia === 2) {
				r.push(`没有更多公民愿意加入生态建筑武装部队了。如果你需要更多人力，你需要颁布更高的招募法令。<br>`);
			} else {
				r.push(`再没有更多公民可被征召进你的民兵了。如果你需要更多人力，就需要颁布更高等级的征召法令。<br>`);
			}
		}

		if (V.mercenaries >= 1) { // mercs
			let newMercs = random(0, 3);
			if (V.rep < 6000) {
				r.push(`你低微的名声让一些雇佣兵望而却步，他们希望找到能带来更多名声的合同。`);
				newMercs -= 1;
			} else if (V.rep < 12000) {
				r.push(`你的声望还不够高，无法吸引许多雇佣兵来到你的自由城市。`);
			} else {
				r.push(`你的名声吸引了许多雇佣枪手，他们会很自豪能在简历上写上如此独特的人物。`);
				newMercs += 1;
			}
			if (V.arcologies[0].prosperity < 50) {
				r.push(`生态建筑的低繁荣度使新的雇佣兵不愿来到你的生态建筑。`);
				newMercs -= 1;
			} else if (V.arcologies[0].prosperity < 80) {
				r.push(`生态城的繁荣度相当低，使新的雇佣兵不愿来到你的生态城。`);
				newMercs += 1;
			} else if (V.arcologies[0].prosperity < 120) {
				r.push(`巨构建筑的繁荣吸引了一些雇佣兵，他们希望在城内找到利润丰厚的合同。`);
				newMercs += random(1, 2);
			} else if (V.arcologies[0].prosperity < 160) {
				r.push(`这座生态建筑相当高的繁荣度吸引了一些雇佣兵，他们希望在其墙内找到报酬丰厚的合同。`);
				newMercs += random(2, 3);
			} else if (V.arcologies[0].prosperity < 180) {
				r.push(`生态建筑的繁荣吸引了一些雇佣兵，他们希望在其围墙内找到报酬丰厚的合同。`);
				newMercs += random(2, 4);
			} else {
				r.push(`这座生态建筑极高的繁荣度吸引了大批雇佣兵，他们希望在其墙内找到油水丰厚的合同。`);
				newMercs += random(3, 5);
			}
			if (V.SecExp.core.crimeLow > 60) {
				r.push(`盘踞在生态建筑群中的强大犯罪组织对廉价雇佣枪手有着无尽的需求，许多雇佣兵涌向你的自由城市寻找工作。`);
				newMercs += random(1, 2);
			}

			const SF = App.Mods.SecExp.assistanceSF('security', 'mercs');
			r.push(SF.text); newMercs += SF.bonus;

			if (V.SecExp.edicts.defense.discountMercenaries > 0) {
				r.push(`由于租金降低，更多雇佣兵被吸引到你的生态建筑。`);
				newMercs += random(2, 4);
			}
			newMercs = Math.trunc(newMercs / 2);
			if (newMercs > 0) {
				V.SecExp.units.mercs.free += newMercs;
				r.push(`本周有 ${newMercs} 名雇佣兵抵达了方舟都市。<br>`);
			} else {
				r.push(`本周没有新的雇佣兵抵达生态建筑。<br>`);
			}
			V.SecExp.units.mercs.free = Math.clamp(V.SecExp.units.mercs.free, 0, 2000);
		}

		if (activeUnits > 0 && App.Mods.SecExp.unit.squads("human").length > 0) { // loyalty and training
			for (const squad of App.Mods.SecExp.unit.squads("human")) {
				r.push(App.Mods.SecExp.humanLoyaltyChanges(squad));
			}
		}
	}

	if (V.SecExp.buildings.riotCenter && V.SecExp.buildings.riotCenter.brainImplantProject > 0 && V.SecExp.buildings.riotCenter.brainImplant < 106) {
		r.push(`<br><br>`);
		V.SecExp.buildings.riotCenter.brainImplant += V.SecExp.buildings.riotCenter.brainImplantProject;
		if (100 - V.SecExp.buildings.riotCenter.brainImplant <= 0) {
			r.push(`该项目已完成！`);
			V.SecExp.buildings.riotCenter.brainImplant = 106;
		} else {
			r.push(`伟大的大脑植入项目正在稳步推进。本周我们取得了`);
			if (V.SecExp.buildings.riotCenter.brainImplantProject <= 2) {
				r.push(`some small progress.`);
			} else if (V.SecExp.buildings.riotCenter.brainImplantProject <= 4) {
				r.push(`some progress.`);
			} else {
				r.push(`good progress.`);
			}
		}
	}

	if (V.SecExp.buildings.weapManu) {
		if (App.Mods.SecExp.weapManu.completed()) {
			delete V.SecExp.buildings.weapManu.upgrades.queue;
		}
		if (V.SecExp.buildings.weapManu.upgrades.queue) {
			for (let item = 0; item < V.SecExp.buildings.weapManu.upgrades.queue.length; item++) {
				const currentItem = V.SecExp.buildings.weapManu.upgrades.queue[item];
				Object.assign(currentItem, App.Mods.SecExp.weapManu.current(currentItem.ID));
				if (item === 0) {
					currentItem.time--;
					r.push(`<br>在研究实验室里，${currentItem.dec} ${[-3, -2, 1, 2, 4, 5, 6].includes(currentItem.ID) ? 'are' : 'is'} 正在开发中，旨在提升 ${currentItem.unit} 的 ${currentItem.purpose}。`);
					if (currentItem.time <= 0) {
						r.push(`报告表明它已准备好部署，并将在未来几天内发放。`);
						V.SecExp.buildings.weapManu.upgrades.completed.push(currentItem.ID);
						V.SecExp.buildings.weapManu.upgrades.queue.splice(0, 1);
					} else {
						r.push(`它将在${numberWithPluralOne(currentItem.time, "week")}后完成。`);
					}
				} else {
					r.push(`<br>${ordinalSuffix(item + 1)} 排队中：${currentItem.dec} 用于 ${currentItem.unit}。它将增强他们的 ${currentItem.purpose}。`);
				}
			}
		}
	}

	if (V.SecExp.settings.battle.enabled > 0 && App.Mods.SecExp.unit.squads().length > 0) {
		App.Mods.SecExp.generator.attack();
	}

	const frag = new DocumentFragment();
	$(frag).append(...App.Events.spaceSentences(r));
	return frag;
};
