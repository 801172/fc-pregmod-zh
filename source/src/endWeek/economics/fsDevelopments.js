App.EndWeek.FSDevelopments = function() {
	const el = document.createElement("div");
	let r = [];
	const arc = V.arcologies[0];
	if (V.useTabs === 0) {
		App.UI.DOM.appendNewElement("h2", el, "社会");
	}

	const FSRepCreditsRep = [
		[7000, 11000, 15000],
		[6000, 9000, 12000, 15000],
		[6000, 9000, 12000, 14000, 16000],
		[6000, 9000, 11000, 13000, 15000, 17000]
	];
	const FSRepDescriptors = ["solid", "high", "remarkable", "great", "excellent", "unparalleled"];
	const ordinalNames = ["second", "third", "fourth", "fifth", "sixth", "seventh", "eighth"];
	if (FutureSocieties.availCredits() > 0) {
		r.push(`<span class="yellow">${arc.name}的社会已准备好开始接受一种新的社会方向。</span>`);
	}

	if (V.FSAnnounced === 1 && V.FSGotRepCredits < V.FSCreditCount && V.rep >= FSRepCreditsRep[V.FSCreditCount - 4][V.FSGotRepCredits - 1]) {
		const descriptor = (V.FSGotRepCredits === 1) ? FSRepDescriptors[0] : FSRepDescriptors[Math.trunc(V.FSGotRepCredits / (V.FSCreditCount - 1) * FSRepDescriptors.length - 1)];
		let ordinalName = ordinalNames[V.FSGotRepCredits - 1];
		if (V.FSGotRepCredits === V.FSCreditCount - 1) {
			ordinalName += " and final";
		}
		r.push(`<span class="yellow">你的名声如此${descriptor}，以至于${arc.name}的社会已准备好开始接受一种${ordinalName}的社会方向。</span>`);
		V.FSGotRepCredits += 1;
	}

	/* Count adopted FS */
	const societies = FutureSocieties.activeCount(arc);

	/* Spending, terrain, rep effects */
	let broadProgress = 0;
	if (V.SF.Toggle && V.SF.Active >= 1 && V.SF.UC.Assign > 0) {
		r.push(`正在指派一个 ${(V.SF.UC.Assign === 1) ? `small` : `large`} 将${V.SF.Lower}的一部分用于卧底工作有助于推进你的文化目标。`);
		const value = (V.SF.UC.Assign === 1) ? V.SF.ArmySize * 0.05 : V.SF.ArmySize * 0.25;
		broadProgress += value / 100;
		App.Events.addNode(el, r, "div");
		r = [];
	}
	if (V.FSSpending > 1) {
		r.push(`你的 <span class="yellowgreen"> 社会支出</span> 有助于推进你对生态建筑未来的目标。`);
		broadProgress += Math.trunc(V.FSSpending / (1000 - (500 * arc.FSEdoRevivalistLaw) - (250 * arc.FSArabianRevivalistLaw)));
	}
	const weeksOfFCTV = V.week - V.FCTV.weekEnabled;
	if (V.FCTV.receiver === 3) {
		r.push(`你定制的<span class="yellowgreen">FCTV节目</span>强烈影响着你的市民，极大地帮助定义了你的拱城文化。`);
		if (weeksOfFCTV > 29) {
			broadProgress += 3;
		} else if (weeksOfFCTV > 19) {
			broadProgress += 2;
		} else if (weeksOfFCTV > 4) {
			broadProgress += 1;
		}
	} else if (V.FCTV.receiver === 2) {
		r.push(`你定制的<span class="yellowgreen">FCTV节目</span>影响着你的公民，帮助塑造你的生态建筑的文化。`);
		if (weeksOfFCTV > 34) {
			broadProgress += 3;
		} else if (weeksOfFCTV > 23) {
			broadProgress += 2;
		} else if (weeksOfFCTV > 8) {
			broadProgress += 1;
		}
	} else if (V.FCTV.receiver === 1) {
		r.push(`你定制的<span class="yellowgreen">FCTV节目</span>影响了少数市民，略微帮助塑造了你生态建筑的文化。`);
		if (weeksOfFCTV > 39) {
			broadProgress += 2;
		} else if (weeksOfFCTV > 24) {
			broadProgress += 1;
		}
	}
	if (V.FCTV.receiver.isBetween(0, 3) && weeksOfFCTV / 52 >= V.FCTV.receiver) {
		r.push(`随着旧世界媒体主导地位的持续衰退，过去一年稳定的 FCTV 广播<span class="positive">提升了收视率</span>，在你的生态建筑中。`);
		V.FCTV.receiver++;
	}

	const propagandaEffects = App.Mods.SecExp.propagandaEffects("social engineering");
	r.push(propagandaEffects.text);
	broadProgress += propagandaEffects.effect;

	if (V.terrain === "urban") {
		r.push(`生态建筑的<span class="yellow">城市位置</span>自然促进了文化交流，抑制了${arc.name}的文化独立性。`);
		broadProgress -= 3;
	} else if (V.terrain === "rural") {
		r.push(`弧城<span class="yellow">乡村的位置</span>自然限制了文化交流，使${arc.name}能够缓慢发展出自己的文化。`);
		broadProgress -= 2;
	} else if (V.terrain === "marine") {
		r.push(`弧城<span class="yellow">临海的位置</span>极大地限制了文化交流，使${arc.name}能够迅速发展出自己的文化。`);
		broadProgress -= 1;
	} else if (V.terrain === "ravine") {
		r.push(`弧城<span class="yellow">靠近地下的位置</span>几乎消除了文化交流，使${arc.name}能够独立发展出自己的文化。`);
	} else {
		r.push(`生态建筑的<span class="yellow">海洋位置</span>几乎杜绝了文化交流，使${arc.name}能够独立发展其文化。`);
	}
	if (V.rep < 3000 - V.enduringRep) {
		r.push(`<span class="red">你薄弱的声望</span>对你的社会项目造成了不良影响。`);
		broadProgress -= 2;
	} else if (V.rep < 6000 - V.enduringRep) {
		r.push(`<span class="red">你平庸的声望</span>使人们对你的社交发展持怀疑态度。`);
		broadProgress -= 1;
	} else if (V.rep < 9000 - V.enduringRep) {
		r.push(`<span class="yellow">你的声望</span>既不够弱也不够强，无法影响社会发展。`);
	} else if (V.rep < 12000 - V.enduringRep) {
		r.push(`<span class="positive">你强大的声望</span>有助于支持社会发展。`);
		broadProgress += 1;
	} else if (V.rep < 16000 - V.enduringRep) {
		r.push(`<span class="positive">你极高的声望</span>会提高你的社会发展被接受的程度。`);
		broadProgress += 2;
	} else {
		r.push(`<span class="positive">你难以置信的声望</span>会促使你的社会发展被自动接受。`);
		broadProgress += 4;
	}
	if (V.FSCreditCount === 4) {
		broadProgress += 1 - societies;
		switch (societies) {
			case 1:
				r.push(`维持单一的社会目标可以实现<span class="positive">极其聚焦的社会工程。</span>`);
				break;
			case 2:
				r.push(`维持两个社会目标允许<span class="positive">聚焦的社会工程。</span>`);
				break;
			case 3:
				r.push(`维持三个社会目标需要<span class="yellow">广泛的社会工程。</span>`);
				break;
			case 4:
				r.push(`维持四个社会目标需要<span class="red">不聚焦的社会工程。</span>`);
				break;
		}
	} else if (V.FSCreditCount === 6) {
		broadProgress += 3 - societies;
		switch (societies) {
			case 1:
				r.push(`维持单一的社会目标可以实现<span class="positive">极其聚焦的社会工程。</span>`);
				break;
			case 2:
				r.push(`维持两个社会目标允许<span class="positive">聚焦的社会工程。</span>`);
				break;
			case 3:
				r.push(`维持三个社会目标只能允许<span class="yellow">勉强可聚焦的社会工程。</span>`);
				break;
			case 4:
				r.push(`维持四个社会目标需要<span class="yellow">广泛的社会工程。</span>`);
				break;
			case 5:
				r.push(`维持五个社会目标需要<span class="red">不聚焦的社会工程。</span>`);
				break;
			case 6:
				r.push(`维持六个社会目标需要<span class="red">非常缺乏重点的社会工程。</span>`);
				break;
		}
	} else if (V.FSCreditCount === 7) {
		broadProgress += 3 - societies;
		switch (societies) {
			case 1:
				r.push(`维持单一的社会目标可以实现<span class="positive">极其聚焦的社会工程。</span>`);
				break;
			case 2:
				r.push(`维持两个社会目标允许<span class="positive">聚焦的社会工程。</span>`);
				break;
			case 3:
				r.push(`维持三个社会目标只能允许<span class="yellow">勉强可聚焦的社会工程。</span>`);
				break;
			case 4:
				r.push(`维持四个社会目标需要<span class="yellow">广泛的社会工程。</span>`);
				break;
			case 5:
				r.push(`维持五个社会目标需要<span class="red">不聚焦的社会工程。</span>`);
				break;
			case 6:
				r.push(`维持六个社会目标需要<span class="red">非常缺乏重点的社会工程。</span>`);
				break;
			case 7:
				r.push(`维持七个社会目标需要<span class="red">极其缺乏重点的社会工程。</span>`);
				break;
		}
	} else {
		broadProgress += 2 - societies;
		switch (societies) {
			case 1:
				r.push(`维持单一的社会目标可以实现<span class="positive">极其聚焦的社会工程。</span>`);
				break;
			case 2:
				r.push(`维持两个社会目标允许<span class="positive">聚焦的社会工程。</span>`);
				break;
			case 3:
				r.push(`维持三个社会目标需要<span class="yellow">广泛的社会工程。</span>`);
				break;
			case 4:
				r.push(`维持四个社会目标需要<span class="red">不聚焦的社会工程。</span>`);
				break;
			case 5:
				r.push(`维持五个社会目标需要<span class="red">非常缺乏重点的社会工程。</span>`);
				break;
		}
	}
	/* closes FS count changes */
	if (broadProgress !== 0) {
		FutureSocieties.applyBroadProgress(0, broadProgress);
	}

	if (V.secExpEnabled > 0) {
		if (V.SecExp.edicts.slaveWatch === 1) {
			r.push(`奴隶虐待监督组织帮助了许多奴隶，也让你的公民逐渐接受它所代表的家长式理念。`);
			FutureSocieties.Change("Paternalist", 2);
		}

		if (V.SecExp.edicts.defense.noSubhumansInArmy === 1) {
			r.push(`你的军队中没有亚人，这进一步巩固了他们在你公民眼中的低等地位。`);
			FutureSocieties.Change("Subjugationist", 2);
		}

		if (V.SecExp.edicts.defense.pregExemption === 1) {
			r.push(`怀孕的公民被允许并鼓励避免服兵役，这使她们的价值对所有公民都显而易见。`);
			FutureSocieties.Change("Repopulationist", 2);
		}

		if (V.SecExp.edicts.defense.eliteOfficers === 1) {
			r.push(`领导层的纯洁性对你的军队至关重要，有助于优生学理想在民众中传播。`);
			FutureSocieties.Change("Eugenics", 2);
		}

		if (V.SecExp.edicts.defense.liveTargets === 1) {
			r.push(`不听话的奴隶被用作靶场和军事演习中的活靶子，进一步推进堕落主义理念。`);
			FutureSocieties.Change("Degradationist", 2);
		}
	}

	/* Promenade effects */
	const cells = V.building.findCells(cell => cell instanceof App.Arcology.Cell.Shop && !["Brothel", "Club", "Shops"].includes(cell.type));
	for (const cell of cells) {
		r.push(`长廊上的 ${cell.type} 场所促进了社会发展。`);
		FutureSocieties.Change(cell.type, 4);
	}

	/* PA FS bonuses */
	if (V.policies.publicPA === 1 && V.assistant.appearance !== "normal") {
		let seed = 0;
		for (const FS of App.Data.FutureSociety.playerFSNames.filter(FS => FS !== "FSNull")) {
			if (arc[FS] !== null) {
				if (App.Data.Assistant.appearanceForFS.get(FS).includes(V.assistant.appearance)) {
					arc[FS] += 0.1 * V.FSSingleSlaveRep;
					seed = seed || 1;
				} else if (
					(V.assistant.fsAppearance === App.Data.FutureSociety.records[FS].adj.toLowerCase()) ||
					(V.assistant.fsAppearance === App.Data.FutureSociety.records[FS].noun.toLowerCase()) ||
					(FS === "FSHedonisticDecadence" && V.assistant.fsAppearance === "hedonistic decadence") ||
					(FS === "FSNeoImperialist" && V.assistant.fsAppearance === "neoimperialist")
				) {
					arc[FS] += 0.1 * V.FSSingleSlaveRep;
					seed = 2;
				}
			}
		}

		App.Events.addParagraph(el, r);
		r = [];
		const {hisA} = getPronouns(assistant.pronouns().main).appendSuffix('一个');
		r.push(`凭借${hisA} ${V.assistant.appearance}的外貌，${V.assistant.name}在公众面前呈现的身体模型十分协调`);
		if (seed === 2) {
			r.push(`very well`);
		} else if (seed === 1) {
			r.push(`well`);
		}
		r.push(`with society.`);
	}

	/* Progress overflow into influence */
	FutureSocieties.overflowToInfluence(0);

	/* warm up policy influence */
	if (arc.FSEgyptianRevivalistIncestPolicy === 1 && arc.FSEgyptianRevivalistInterest < 26) {
		arc.FSEgyptianRevivalistInterest += arc.FSEgyptianRevivalistIncestPolicy;
	} else if (arc.FSEgyptianRevivalistIncestPolicy === 0 && arc.FSEgyptianRevivalistInterest > 0) {
		arc.FSEgyptianRevivalistInterest--;
	}

	if ((arc.FSRepopulationFocusPregPolicy === 1 || arc.FSRepopulationFocusMilfPolicy === 1) && arc.FSRepopulationFocusInterest < 26) {
		arc.FSRepopulationFocusInterest += arc.FSRepopulationFocusPregPolicy + arc.FSRepopulationFocusMilfPolicy;
		if (arc.FSEugenicsInterest > 0) {
			arc.FSEugenicsInterest--;
		}
	} else if (arc.FSRepopulationFocusPregPolicy === 0 && arc.FSRepopulationFocusMilfPolicy === 0 && arc.FSRepopulationFocusInterest > 0) {
		arc.FSRepopulationFocusInterest--;
	}

	if ([arc.FSSupremacistSMR, arc.FSSubjugationistSMR, arc.FSGenderFundamentalistSMR, arc.FSPaternalistSMR, arc.FSDegradationistSMR, arc.FSBodyPuristSMR, arc.FSTransformationFetishistSMR, arc.FSYouthPreferentialistSMR, arc.FSMaturityPreferentialistSMR, arc.FSSlimnessEnthusiastSMR, arc.FSAssetExpansionistSMR, arc.FSPastoralistSMR, arc.FSPhysicalIdealistSMR, arc.FSChattelReligionistSMR, arc.FSRomanRevivalistSMR, arc.FSAztecRevivalistSMR, arc.FSEgyptianRevivalistSMR, arc.FSEdoRevivalistSMR, arc.FSRepopulationFocusSMR, arc.FSRestartSMR, arc.FSHedonisticDecadenceSMR, arc.FSIntellectualDependencySMR, arc.FSSlaveProfessionalismSMR, arc.FSPetiteAdmirationSMR, arc.FSStatuesqueGlorificationSMR, arc.FSArabianRevivalistSMR, arc.FSChineseRevivalistSMR, arc.FSNeoImperialistSMR, arc.FSAntebellumRevivalistSMR, arc.FSGenderRadicalistSMR].some((SMR) => SMR > 0)) { // RadicalistSMR was unused since vanilla, but maybe some day....
		r.push(`奴隶市场的规定有助于确保生态建筑的奴隶融入其社会。`);
	}

	for (const FS of App.Data.FutureSociety.playerFSNames.filter(FS => FS !== "FSNull")) {
		if (arc[FS] !== null) {
			const FSDecoration = `${FS}Decoration`;
			r.push(FutureSocieties.arcSupport(FS));
			if (arc[FS] < 0 && (FS !== "FSRestart" || arc.FSRestartDecoration !== 100)) {
				r.push(removeFS(FS));
			} else if (arc[FS] > arc[FSDecoration]) {
				arc[FS] = arc[FSDecoration];
			}
			if (arc[FSDecoration] < V.FSLockinLevel) {
				if (arc[FS] === arc[FSDecoration]) {
					r.push(`<span class="yellow">你在这一方向上的社会发展正受到限制，因为${arc.name}缺乏相应的自定义支持。</span>`);
					V.FSReminder = 1;
				} else if (arc[`${FS}SMR`] === 1) {
					arc[FS] += 0.1 * V.FSSingleSlaveRep;
				}
			}
		}
	}

	App.UI.SlaveSummary.societyChanged();
	App.Events.addNode(el, r, "div");
	return el;

	function removeFS(FS) {
		FutureSocieties.remove(FS);
		return `<span class="red">你的未来社会项目失败了：</span>你的公民对你的想法更多是排斥而非被吸引。<span class="yellow">你可以选择另一个选项，或选择再试一次。</span>`;
	}
};
