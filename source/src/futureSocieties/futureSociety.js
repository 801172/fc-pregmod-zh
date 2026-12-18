globalThis.FutureSocieties = (function() {
	/** @type {Map<FC.FutureSocietyDeco, FC.FutureSociety>} */
	const DecoToFSMap = new Map();
	for (const [fsName, details] of Object.entries(App.Data.FutureSociety.records)) {
		if (details.deco) {
			DecoToFSMap.set(details.deco, fsName);
		}
	}

	return {
		activeFSes: activeFSes,
		activeCount: activeCount,
		applyBroadProgress: applyBroadProgress,
		availCredits: calcFSCredits,
		influenceSources: influenceSources,
		decorationName: decorationName,
		diplomaticFSes: diplomaticFSes,
		displayName: displayName,
		displayAdj: displayAdj,
		decay: decayFSes,
		overflowToInfluence: overflowToInfluence,
		remove: removeFS,
		validAdoptions: validAdoptions,
		DecorationCleanup: DecorationCleanup,
		DecorationBonus: FSDecorationBonus,
		Change: FSChange,
		HighestDecoration: FSHighestDecoration,
		arcSupport: arcSupport,
		researchAvailable,
		isActive,
		policyActive,
		advance,
		humanVector,
		adoptionOpinion,
	};

	/** get the list of FSes active for a particular arcology
	 * @param {FC.ArcologyState} arcology
	 * @returns {FC.FutureSociety[]}
	 */
	function activeFSes(arcology) {
		return App.Data.FutureSociety.fsNames.filter((fs) => arcology[fs] !== null);
	}

	/** call as FutureSocieties.activeCount(arcology)
	 * @param {FC.ArcologyState} arcology
	 * @returns {number}
	 */
	function activeCount(arcology) {
		return activeFSes(arcology).length;
	}

	/** call as FutureSocieties.applyBroadProgress(arcologyID, progress)
	 * @param {number} arcologyID
	 * @param {number} progress
	 */
	function applyBroadProgress(arcologyID, progress) {
		const arcology = V.arcologies[arcologyID];
		for (const fs of activeFSes(arcology)) {
			if (fs !== "FSNull") { // does not progress this way
				arcology[fs] += progress;
			}
		}
	}

	/** converts excess progress into influence bonus
	 * call as FutureSocieties.overflowToInfluence(arcologyID)
	 * @param {number} arcologyID
	 */
	function overflowToInfluence(arcologyID) {
		const arcology = V.arcologies[arcologyID];
		for (const fs of activeFSes(arcology)) {
			if (fs !== "FSNull") { // no conventional progress
				if (arcology[fs] > V.FSLockinLevel) {
					arcology.influenceBonus += arcology[fs] - V.FSLockinLevel;
					arcology[fs] = V.FSLockinLevel;
				}
			}
		}
	}

	/** returns an array of FSes which the arcology has developed enough to influence others
	 * call as FutureSocieties.influenceSources(arcologyID)
	 * @param {number} arcologyID
	 * @returns {FC.FutureSociety[]}
	 */
	function influenceSources(arcologyID) {
		const arcology = V.arcologies[arcologyID];
		return activeFSes(arcology).reduce((acc, fs) => {
			if (fs !== 'FSNull' && arcology[fs] > 60) { acc.push(fs); }
			return acc;
		}, []);
	}

	/** determines whether two named FSes are naturally conflicting or not
	 * @param {FC.FutureSociety} left FS
	 * @param {FC.FutureSociety} right FS
	 * @returns {boolean}
	 */
	function conflictingFSes(left, right) {
		if (left !== right) { // identical FSes are not opposed
			for (const group of App.Data.FutureSociety.mutexGroups) {
				if (group.includesAll(left, right)) {
					return true; // but any other FS in the mutex group is
				}
			}
		}
		return false;
	}

	/** returns an array of all of the FSes that would be valid for this arcology to adopt right now
	 * @param {number} arcID
	 * @returns {FC.FutureSociety[]}
	 */
	function validAdoptions(arcID) {
		const arcology = V.arcologies[arcID];
		const societies = Array.from(arcID !== 0 ? App.Data.FutureSociety.fsNames : App.Data.FutureSociety.playerFSNames);
		const arcFSes = activeFSes(arcology);

		// apply game rules
		if (!V.seeIncest) {
			societies.deleteAll("FSIncestFetishist");
		}
		if (!V.seePreg) {
			societies.deleteAll("FSRepopulationFocus");
		}

		// FSes already adopted by the arcology are invalid
		societies.deleteWith(fs => arcFSes.includes(fs));

		// FSes that conflict with FSes adopted by the arcology are invalid
		societies.deleteWith(fs1 => arcFSes.some(fs2 => conflictingFSes(fs1, fs2)));

		// if the government is loyal to you, FSes that conflict with FSes adopted by the player are invalid
		if (arcology.government === "your agent" || arcology.government === "your trustees") {
			const playerFSes = activeFSes(V.arcologies[0]);
			societies.deleteWith(fs1 => playerFSes.some(fs2 => conflictingFSes(fs1, fs2)));
		}

		return societies;
	}

	/**
	 * Determine a given neighbor's opinion of whether the player should adopt an FS.
	 * @param {FC.FutureSociety} fs
	 * @param {FC.ArcologyState} arc
	 * @returns {number} -2: actively opposes, -1: opposes, 0: no opinion, 1: supports, 2: actively supports
	 */
	function adoptionOpinion(fs, arc) {
		if (fs === "FSSupremacist" || fs === "FSSubjugationist") {
			return 0; // we can't tell whether an arcology would support or oppose racial FSes without knowing the race the player will choose
		}
		const neighborFSes = activeFSes(arc);
		if (neighborFSes.includes(fs)) {
			if (fs !== "FSNull" && arc[fs] > 60) {
				return 2; // will actively support the FS
			} else {
				return 1; // working toward the same FS but won't actively support it for now
			}
		}
		const conflictingFS = neighborFSes.find(nfs => conflictingFSes(fs, nfs));
		if (conflictingFS) {
			if (arc[conflictingFS] > 60) {
				return -2; // will actively oppose the FS
			} else {
				return -1; // working towards an opposing FS but won't actively resist it for now
			}
		}
		return 0;
	}

	/**
	 * Returns the set of shared FSes between two arcologies, and the set of conflicts between pairs of FSes between the arcologies.
	 * Relatively expensive, try not to call frequently.
	 * Call as FutureSocieties.diplomaticFSes(arc1, arc2)
	 * @param {FC.ArcologyState} arc1
	 * @param {FC.ArcologyState} arc2
	 * @returns {{shared: FC.FutureSociety[], conflicting: FC.FutureSociety[][]}}
	 */
	function diplomaticFSes(arc1, arc2) {
		/** @type {FC.FutureSociety[]} */
		const shared = [];
		/** @type {FC.FutureSociety[][]} */
		const conflicting = [];
		const arc1FSes = activeFSes(arc1);
		const arc2FSes = activeFSes(arc2);
		// find ordinary shared and conflicting FSes
		for (const fs1 of arc1FSes) {
			for (const fs2 of arc2FSes) {
				if (fs1 === fs2) {
					shared.push(fs1);
				} else if (conflictingFSes(fs1, fs2)) {
					conflicting.push([fs1, fs2]);
				}
			}
		}
		// special cases: racial FSes might be conflicting even when shared
		if (shared.includes("FSSupremacist")) {
			// a different race is supreme
			if (arc1.FSSupremacistRace !== arc2.FSSupremacistRace) {
				shared.deleteAll("FSSupremacist");
				conflicting.push(["FSSupremacist", "FSSupremacist"]);
			}
			// subjugating the supreme race
			if (arc2FSes.includes("FSSubjugationist") && arc2.FSSubjugationistRace === arc1.FSSupremacistRace) {
				shared.deleteAll("FSSupremacist");
				conflicting.push(["FSSupremacist", "FSSubjugationist"]);
			}
		}
		if (shared.includes("FSSubjugationist")) {
			// subjugating a different race
			if (arc1.FSSubjugationistRace !== arc2.FSSubjugationistRace) {
				shared.deleteAll("FSSubjugationist");
				conflicting.push(["FSSubjugationist", "FSSubjugationist"]);
			}
			// believe the subjugated race is supreme
			if (arc2FSes.includes("FSSupremacist") && arc2.FSSupremacistRace === arc1.FSSubjugationistRace) {
				shared.deleteAll("FSSubjugationist");
				conflicting.push(["FSSubjugationist", "FSSupremacist"]);
			}
		}
		return {shared, conflicting};
	}

	/** returns the future society display name (typically an "ism") for the given property
	 * @param {FC.FutureSociety} FSProp
	 * @returns {FC.FutureSocietyNoun}
	 */
	function displayName(FSProp) {
		return App.Data.FutureSociety.records[FSProp].noun;
	}

	/** returns the future society adjective (typically an "ist") for the given property
	 * @param {FC.FutureSociety} FSProp
	 * @returns {FC.FutureSocietyAdj}
	 */
	function displayAdj(FSProp) {
		return App.Data.FutureSociety.records[FSProp].adj;
	}

	/** returns the future society decoration name (for use in decoration properties) for the given FS property
	 * @param {FC.FutureSociety} FSProp
	 * @returns {FC.FutureSocietyDeco}
	 */
	function decorationName(FSProp) {
		return App.Data.FutureSociety.records[FSProp].deco;
	}

	/** decays all the FSes adopted by a particular arcology (for example, because of government instability)
	 * call as FutureSocieties.decay(arcologyID)
	 * @param {number} arcologyID
	 * @returns {FC.FutureSociety[]} FSes which purged completely
	 */
	function decayFSes(arcologyID) {
		const arc = V.arcologies[arcologyID];
		const FSes = activeFSes(arc);
		/** @type {FC.FutureSociety[]} */
		let purged = [];
		for (const fs of FSes) {
			if (fs !== "FSNull") { // exempt for some reason?
				if (arc[fs] < jsRandom(10, 150)) {
					purged.push(fs);
					arc[fs] = null;
				} else {
					arc[fs] -= 10;
				}
			}
		}
		return purged;
	}

	/** Remove an FS and all associated attributes from an arcology
	 * call as FutureSocieties.remove(FS)
	 * @param {FC.FutureSociety} FS (e.g. "FSPaternalist" or "FSDegradationist")
	 */
	function removeFS(FS) {
		const arcology = V.arcologies[0];
		const FSDecoration = `${FS}Decoration`;
		const FSSMR = `${FS}SMR`;
		let FSLaw = `${FS}Law`;
		if (arcology[FS] === undefined) {
			// eslint-disable-next-line no-console
			console.log(`错误：FS 引用错误，$arcologies[0].${FS} 未定义`);
			return;
		}

		if (FS === "FSSupremacist" || FS === "FSSubjugationist") { FSLaw += "ME"; }
		if (FS !== "FSNull") { arcology[FSDecoration] = 20; }
		arcology[FS] = null;
		switch (FS) {
			case "FSPaternalist":
				arcology[FSLaw] = 0;
				arcology[FSSMR] = 0;
				if (V?.SecExp?.edicts) {
					V.SecExp.edicts.slaveWatch = 0;
				}
				break;
			case "FSDegradationist":
				arcology[FSLaw] = 0;
				arcology[FSSMR] = 0;
				if (V?.SecExp?.edicts) {
					V.SecExp.edicts.defense.liveTargets = 0;
				}
				break;
			case "FSGenderRadicalist":
				arcology.FSGenderRadicalistLawBeauty = 0;
				arcology.FSGenderRadicalistLawFuta = 0;
				break;
			case "FSGenderFundamentalist":
				arcology.FSGenderFundamentalistLawBeauty = 0;
				arcology.FSGenderFundamentalistLawBimbo = 0;
				arcology.FSGenderFundamentalistSMR = 0;
				break;
			case "FSSupremacist":
				arcology[FSLaw] = 0;
				arcology[FSSMR] = 0;
				if (V?.SecExp?.edicts) {
					V.SecExp.edicts.defense.noSubhumansInArmy = 0;
				}
				break;
			case "FSTransformationFetishist":
			case "FSAssetExpansionist":
				arcology[FSSMR] = 0;
				break;
			case "FSSlimnessEnthusiast":
				arcology.FSSlimnessEnthusiastLaw = 0;
				arcology.FSSlimnessEnthusiastFoodLaw = 0;
				arcology.FSSlimnessEnthusiastSMR = 0;
				break;
			case "FSPhysicalIdealist":
				arcology.FSPhysicalIdealistLaw = 0;
				arcology.FSPhysicalIdealistSMR = 0;
				arcology.FSPhysicalIdealistStrongFat = 0;
				if (V?.SecExp?.edicts) {
					V.SecExp.edicts.defense.martialSchool = 0;
				}
				break;
			case "FSHedonisticDecadence":
				arcology.FSHedonisticDecadenceLaw = 0;
				arcology.FSHedonisticDecadenceLaw2 = 0;
				arcology.FSHedonisticDecadenceSMR = 0;
				arcology.FSHedonisticDecadenceStrongFat = 0;
				break;
			case "FSChattelReligionist":
				arcology.FSChattelReligionistLaw = 0;
				arcology.FSChattelReligionistLaw2 = 0;
				arcology.FSChattelReligionistSMR = 0;
				arcology.FSChattelReligionistCreed = 0;
				if (V?.SecExp?.edicts) {
					V.SecExp.edicts.subsidyChurch = 0;
				}
				break;
			case "FSRepopulationFocus":
				arcology[FSLaw] = 0;
				arcology[FSSMR] = 0;
				V.universalRulesChildrenBecomeBreeders = 0;
				if (V?.SecExp?.edicts) {
					V.SecExp.edicts.defense.pregExemption = 0;
				}
				break;
			case "FSRestart":
				arcology[FSLaw] = 0;
				arcology[FSSMR] = 0;
				arcology.FSRestartResearch = 0; // not really research at all; reset breeding program
				if (V?.SecExp?.edicts) {
					V.SecExp.edicts.defense.eliteOfficers = 0;
				}
				V.propOutcome = 0;
				V.failedElite = 0;
				V.playerBred = 0;
				break;
			case "FSIntellectualDependency":
				arcology.FSIntellectualDependencyLaw = 0;
				arcology.FSIntellectualDependencyLawBeauty = 0;
				arcology.FSIntellectualDependencySMR = 0;
				break;
			case "FSPetiteAdmiration":
				arcology.FSPetiteAdmirationLaw = 0;
				arcology.FSPetiteAdmirationLaw2 = 0;
				arcology.FSPetiteAdmirationSMR = 0;
				break;
			case "FSStatuesqueGlorification":
				arcology.FSStatuesqueGlorificationLaw = 0;
				arcology.FSStatuesqueGlorificationLaw2 = 0;
				arcology.FSStatuesqueGlorificationSMR = 0;
				break;
			case "FSBodyPurist":
				arcology[FSLaw] = 0;
				arcology[FSSMR] = 0;
				arcology.FSBodyPuristCatLaw = 0;
				break;
			case "FSNeoImperialist":
				arcology.FSNeoImperialistLaw1 = 0;
				arcology.FSNeoImperialistLaw2 = 0;
				arcology.FSNeoImperialistSMR = 0;
				break;
			case "FSAntebellumRevivalist":
				arcology.FSAntebellumRevivalistLaw1 = 0;
				arcology.FSAntebellumRevivalistLaw2 = 0;
				arcology.FSAntebellumRevivalistSMR = 0;
				break;
			case "FSNull":
				break;
			default: // all others have one law and one SMR
				arcology[FSLaw] = 0;
				arcology[FSSMR] = 0;
				break;
		}

		DecorationCleanup();

		// Clean up assistant
		if (
			(V.assistant.fsAppearance === App.Data.FutureSociety.records[FS].adj.toLowerCase()) ||
			(V.assistant.fsAppearance === App.Data.FutureSociety.records[FS].noun.toLowerCase()) ||
			(FS === "FSHedonisticDecadence" && V.assistant.fsAppearance === "hedonistic decadence") ||
			(FS === "FSNeoImperialist" && V.assistant.fsAppearance === "neoimperialist")
		) {
			V.assistant.fsAppearance = "default";
		}
	}

	/** Calculate the number of FS credits that the player still has available (unspent)
	 * Call as FutureSocieties.availCredits()
	 * @returns {number}
	 */
	function calcFSCredits() {
		const arcology = V.arcologies[0];
		let activeFS = activeCount(arcology);
		if (arcology.FSNull > 0) { // multiculturalism is accounted for separately
			activeFS -= 1; // already counted once, remove that one and count investments instead
			if (V.FSCreditCount === 4) {
				activeFS += arcology.FSNull / 25;
			} else if (V.FSCreditCount === 6) {
				activeFS += arcology.FSNull / 17;
			} else if (V.FSCreditCount === 7) {
				activeFS += arcology.FSNull / 15;
			} else {
				activeFS += arcology.FSNull / 20;
			}
		}
		return Math.max(Math.trunc(V.FSGotRepCredits - activeFS), 0);
	}

	/* call as FutureSocieties.DecorationCleanup() */
	function DecorationCleanup() {
		for (const facility of Object.values(App.Entity.facilities).filter(f => f.established && f.isDecorated)) {
			ValidateFacilityDecoration(facility);
		}
	}

	/** helper function, not callable externally
	 * @param {App.Entity.Facilities.Facility} facility
	 */
	function ValidateFacilityDecoration(facility) {
		// Backwards compatibility, do not remove.
		// Do not add new BC to this. Create a patch following the instructions in `/src/data/patches/patch.js` instead.
		// @ts-ignore BC
		if (facility.decoration === "Hedonism" || facility.decoration === "Hedonistic Decadence") {
			facility.decoration = "Hedonistic";
		// @ts-ignore BC
		} else if (facility.decoration === "Repopulation Focus") {
			facility.decoration = "Repopulationist";
		// @ts-ignore BC
		} else if (facility.decoration === "Neo Imperialist") {
			facility.decoration = "Neo-Imperialist";
		}

		const activeFS = DecoToFSMap.get(facility.decoration); // gets the property name

		if (facility.decoration === "standard") {
			// nothing to do
		} else if (activeFS === undefined) {
			// eslint-disable-next-line no-console
			console.error(`错误：${facility.nameCaps}装饰为${facility.decoration}`);
			facility.decoration = "standard";
		} else if (!Number.isFinite(V.arcologies[0][activeFS])) {
			if (FutureSocieties.isActive(activeFS)) {
				// eslint-disable-next-line no-console
				console.error(`Error: $arcologies[0].${activeFS} is ${V.arcologies[0][activeFS]}`);
			}
			facility.decoration = "standard";
		}
	}

	/** Apply the decoration bonus for a slave working in a facility to the FS
	 * call as FutureSocieties.DecorationBonus()
	 * @param {FC.FutureSocietyDeco} decoration - not quoted, just pass it straight in
	 * @param {number} magnitude - will be multiplied by V.FSSingleSlaveRep
	 */
	function FSDecorationBonus(decoration, magnitude) {
		if (decoration === "standard") {
			return; // no bonus
		}

		const FSProp = DecoToFSMap.get(decoration); // gets the property name
		const arc = V.arcologies[0];

		if (FSProp && Number.isFinite(arc[FSProp])) {
			const n = arc[FSProp];
			arc[FSProp] = Math.clamp(n + magnitude * V.FSSingleSlaveRep, 0, 100);
		}
	}

	/** call as FutureSocieties.Change()
	 * @param {FC.FutureSociety|FC.FutureSocietyDeco} FSString either decoration or FS property
	 * @param {number} magnitude size of change
	 * @param {number} [bonusMultiplier=1] multiplier to be applied to FS change (but NOT to rep change)
	 * @returns {number} reputation change value (for recordkeeping)
	 */
	function FSChange(FSString, magnitude, bonusMultiplier = 1) {
		const arcology = V.arcologies[0];
		// @ts-ignore - could be a decoration string; just try to convert it to a property name, and if we can't then assume it's a property name and use it as-is
		const activeFS = DecoToFSMap.get(FSString) || FSString;

		if (Number.isFinite(arcology[activeFS])) {
			let repChange = magnitude * V.FSSingleSlaveRep * (Math.clamp(arcology[activeFS], 0, 100) / V.FSLockinLevel);
			if (magnitude < 0) {
				repChange /= 3; // Reducing the reputation impact of slaves that are not adhering to societal ideals properly
			}
			repX(repChange, 'futureSocieties');
			arcology[activeFS] += 0.05 * magnitude * V.FSSingleSlaveRep * bonusMultiplier;
			return repChange;
		} else {
			console.log(`尝试更改未设置的 FS ${activeFS}`);
			return 0;
		}
	}

	/**
	 * Returns the highest decoration level of active future societies, call as FutureSocieties.HighestDecoration()
	 * @returns {number}
	 */
	function FSHighestDecoration() {
		const arcology = V.arcologies[0];
		const decorationList = App.Data.FutureSociety.playerFSNames.map(FS => `${FS}Decoration`);
		decorationList.deleteAll(`FSNullDecoration`); // FSNull doesn't have decorations
		let level = 20; // All decorations start at 20

		for (const deco of decorationList) {
			if (arcology[deco] > level) {
				level = arcology[deco];
			}
		}
		return level;
	}

	/**
	 *
	 * @param {FC.FutureSociety} FS
	 * @param {FC.ArcologyState} [arc]
	 */
	function arcSupport(FS, arc = V.arcologies[0]) {
		/**
		 * @param {FC.FutureSociety} fs
		 * @param {FC.ArcologyState} arc
		 * @returns {string[]}
		 */
		const arcSupportTexts = (fs, arc) => {
			switch (fs) {
				case "FSSupremacist": return [
					`${arc.name} believes implicitly in ${arc.FSSupremacistRace} superiority.`,
					`${arc.name} agrees strongly with ${arc.FSSupremacistRace} superiority.`,
					`${arc.name} is sympathetic to ${arc.FSSupremacistRace} superiority.`,
					`${arc.name} is unconvinced of ${arc.FSSupremacistRace} superiority.`
				];
				case "FSSubjugationist": return [
					`${arc.name} believes implicitly in the inferiority of ${arc.FSSubjugationistRace} people.`,
					`${arc.name} agrees strongly with the inferiority of ${arc.FSSubjugationistRace} people.`,
					`${arc.name} is sympathetic to the inferiority of ${arc.FSSubjugationistRace} people.`,
					`${arc.name} is unconvinced of the inferiority of ${arc.FSSubjugationistRace} people.`
				];
				case "FSRepopulationFocus": return [
					`${arc.name} 深信所有女性都应该怀孕。`,
					`${arc.name} 强烈赞同所有女性都应该怀孕。`,
					`${arc.name} 认同所有女性都应该怀孕的想法。`,
					`${arc.name} 不相信所有女性都应该怀孕。`,

				];
				case "FSRestart": return [
					`${arc.name} 深信只有精英才应该生育。`,
					`${arc.name} 强烈赞同只有精英才应该繁衍后代。`,
					`${arc.name} 对只有精英才应该繁衍后代的观点表示同情。`,
					`${arc.name} 对只有精英才应该繁衍后代的说法不以为然。`
				];
				case "FSIntellectualDependency": return [
					`${arc.name} 潜意识里认为所有奴隶都应在精神上依赖其主人。`,
					`${arc.name} 强烈赞同所有奴隶都应成为无脑花瓶。`,
					`${arc.name} 赞同奴隶应当愚笨且淫荡的想法。`,
					`${arc.name} 不认同所有奴隶都该是傻瓜。`
				];
				case "FSSlaveProfessionalism": return [
					`${arc.name} 坚信奴隶应当精通性爱技艺。`,
					`${arc.name} 强烈认同将奴隶制视为一种职业。`,
					`${arc.name} 对将奴隶制视为一种职业的观念表示同情。`,
					`${arc.name} 不相信奴隶应该具有很高的智力。`
				];
				case "FSGenderRadicalist": return [
					`${arc.name} 坚信有必要围绕权力重新定义性别。`,
					`${arc.name} 强烈赞同有必要围绕权力重新定义性别。`,
					`${arc.name} 对有必要围绕权力重新定义性别持同情态度。`,
					`${arc.name} 对有必要围绕权力重新定义性别持怀疑态度。`
				];
				case "FSGenderFundamentalist": return [
					`${arc.name} 坚信有必要维护传统的性别角色。`,
					`${arc.name} 非常赞同有必要维护传统的性别角色。`,
					`${arc.name} 对有必要维护传统的性别角色抱有同情。`,
					`${arc.name} 对有必要维护传统的性别角色不以为然。`
				];
				case "FSPaternalist": return [
					`${arc.name} 坚信培育优良奴隶种族的愿景。`,
					`${arc.name} 强烈赞同培育一个血统优良的奴隶种族的愿景。`,
					`${arc.name} 对培育一个血统优良的奴隶种族的愿景表示同情。`,
					`${arc.name} 对培育一个血统优良的奴隶种族的愿景持怀疑态度。`
				];
				case "FSDegradationist": return [
					`${arc.name} 盲目相信奴隶不是人，应当被彻底贬低。`,
					`${arc.name} 强烈赞同奴隶不是人、应当被彻底贬低的观点。`,
					`${arc.name} 赞同奴隶不算人、应当被彻底贬低的主张。`,
					`${arc.name} 不认同奴隶不算人、应当被彻底贬低的主张。`
				];
				case "FSBodyPurist": return [
					`${arc.name} 深信植入物的丑陋本质。`,
					`${arc.name} 强烈认同植入物的丑陋本质。`,
					`${arc.name} 对植入物的丑陋本质表示同情。`,
					`${arc.name} 对植入物不好看的说法不以为然。`
				];
				case "FSTransformationFetishist": return [
					`${arc.name} passionately fetishizes implants.`,
					`${arc.name} strongly fetishizes implants.`,
					`${arc.name} fetishizes implants.`,
					`${arc.name} 开始对植入物产生迷恋。`
				];
				case "FSMaturityPreferentialist": return [
					`${arc.name} 对年长女性充满热情。`,
					`${arc.name} 对年长女性非常热情。`,
					`${arc.name} 对年长女性颇为热情。`,
					`${arc.name} 开始对年长女性产生兴趣。`
				];
				case "FSYouthPreferentialist": return [
					`${arc.name} 对年轻女性充满热情。`,
					`${arc.name} 对年轻女性非常热情。`,
					`${arc.name} 对年轻女性很感兴趣。`,
					`${arc.name} 开始对年轻女性产生兴趣。`
				];
				case "FSPetiteAdmiration": return [
					`${arc.name} 对矮小奴隶充满狂热。`,
					`${arc.name} 对矮小奴隶非常热衷。`,
					`${arc.name} 对矮小奴隶颇为热衷。`,
					`${arc.name} 开始对矮小奴隶产生热衷。`
				];
				case "FSStatuesqueGlorification": return [
					`${arc.name} 坚信高个子更优越。`,
					`${arc.name} 强烈赞同高个子更优越的观点。`,
					`${arc.name} 对高个子更优越的观点表示同情。`,
					`${arc.name} 不相信高个子更优越。`
				];
				case "FSSlimnessEnthusiast": return [
					`${arc.name} 对身材苗条、少女般身形的奴隶充满热情。`,
					`${arc.name} 对身材苗条、少女般身形的奴隶非常热情。`,
					`${arc.name} 热衷于身材纤细、体型如少女般的奴隶。`,
					`${arc.name} 开始热衷于身材纤细、体型如少女般的奴隶。`
				];
				case "FSAssetExpansionist": return [
					`${arc.name} 深信所有的乳房和臀部都应该更大。`,
					`${arc.name} 强烈赞同所有的乳房和臀部都应该更大的观点。`,
					`${arc.name} 对所有的乳房和臀部都应该更大这一想法表示赞同。`,
					`${arc.name} 不相信所有胸和屁股都应该更大。`
				];
				case "FSPastoralist": return [
					`${arc.name} 默认认为奴隶应该被挤奶。`,
					`${arc.name} 强烈赞同奴隶应该被挤奶的观点。`,
					`${arc.name} 对奴隶应该被挤奶的观点表示同情。`,
					`${arc.name} 不相信奴隶应该被挤奶。`
				];
				case "FSPhysicalIdealist": return [
					`${arc.name} 坚信所有奴隶都应高大强壮。`,
					`${arc.name} 非常赞同所有奴隶都应高大强壮的想法。`,
					`${arc.name} 对所有奴隶都应高大强壮的想法表示同情。`,
					`${arc.name} 不相信所有奴隶都应高大强壮。`
				];
				case "FSHedonisticDecadence": return [
					`${arc.name} 坚信所有奴隶都应柔和随性。`,
					`${arc.name} 强烈赞同所有奴隶都应温顺随和的观点。`,
					`${arc.name} 对“所有奴隶都应温顺随和”的观点表示赞同。`,
					`${arc.name} 对“所有奴隶都应温顺随和”的观点不以为然。`
				];
				case "FSChattelReligionist": return [
					`${arc.name} 笃信一种强调蓄奴传统的宗教诠释。`,
					`${arc.name} 强烈赞同一种强调蓄奴传统的宗教诠释。`,
					`${arc.name} 同情强调蓄奴传统的宗教版本。`,
					`${arc.name} 对强调蓄奴传统的宗教版本持怀疑态度。`
				];
				case "FSNull": return [
					`${arc.name} 致力于赋予其公民绝对的文化自由。`,
					`${arc.name} 致力于赋予其公民极大的文化自由。`,
					`${arc.name} 致力于赋予其公民相当的文化自由。`,
					`${arc.name} 致力于为其公民提供基本的文化自由。`
				];
				case "FSRomanRevivalist": return [
					`${arc.name} 深信自己就是新的罗马。`,
					`${arc.name} 非常赞同你建造新罗马的计划。`,
					`${arc.name} 对你建造新罗马的计划表示同情。`,
					`${arc.name} 对你建造新罗马的计划是否明智持怀疑态度。`
				];
				case "FSNeoImperialist": return [
					`${arc.name} 坚信你的生态建筑确实是一个新的帝国社会。`,
					`${arc.name} 强烈赞同你建设新帝国社会的计划。`,
					`${arc.name} 对你建设新帝国社会的计划表示同情。`,
					`${arc.name} 对你建设新帝国社会的计划的明智性持怀疑态度。`
				];
				case "FSAntebellumRevivalist": return [
					`${arc.name} 坚信你的生态建筑确实是一个新的战前南方社会。`,
					`${arc.name} 强烈赞同你建造新“战前南方”的计划。`,
					`${arc.name} 对你建造新“战前南方”的计划表示同情。`,
					`${arc.name} 对你建造新“战前南方”的计划是否明智表示怀疑。`
				];
				case "FSAztecRevivalist": return [
					`${arc.name} 坚信这就是新的阿兹特克帝国。`,
					`${arc.name} 强烈赞同你建造新阿兹特克帝国的计划。`,
					`${arc.name} 对你建立新阿兹特克帝国的计划抱有同情。`,
					`${arc.name} 对你建立新阿兹特克帝国的计划是否明智持怀疑态度。`
				];
				case "FSEgyptianRevivalist": return [
					`${arc.name} 坚信那就是法老之国的新生。`,
					`${arc.name} 强烈赞同你建立新法老之国的计划。`,
					`${arc.name} 对你建立新法老之国的计划抱有同情。`,
					`${arc.name} 对您建造新法老之地的计划是否明智持怀疑态度。`
				];
				case "FSEdoRevivalist": return [
					`${arc.name} 深信那是重生的幕府将军之国。`,
					`${arc.name} 强烈赞同您建设新江户日本的计划。`,
					`${arc.name} 对您建设新江户日本的计划表示支持。`,
					`${arc.name} 对您建设新江户日本计划是否明智持怀疑态度。`
				];
				case "FSArabianRevivalist": return [
					`${arc.name} 坚信这里就是古老巴格达的重生。`,
					`${arc.name} 强烈赞同你建立新苏丹国的计划。`,
					`${arc.name} 对你建立新苏丹国的计划表示同情。`,
					`${arc.name} 对你建立新苏丹国的计划是否明智心存疑虑。`
				];
				case "FSChineseRevivalist": return [
					`${arc.name} 坚信自己拥有天命。`,
					`${arc.name} 极力赞同你对天命的追求。`,
					`${arc.name} 对你追求天命表示理解与同情。`,
					`${arc.name} 对你追求天命是否明智持怀疑态度。`
				];
			}
		};

		if (isActive(FS, arc)) {
			if (arc[FS] >= V.FSLockinLevel) {
				return arcSupportTexts(FS, arc)[0];
			} else if (arc[FS] >= V.FSLockinLevel * 0.6) {
				return arcSupportTexts(FS, arc)[1];
			} else if (arc[FS] >= V.FSLockinLevel * 0.3) {
				return arcSupportTexts(FS, arc)[2];
			} else {
				return arcSupportTexts(FS, arc)[3];
			}
		}
	}

	/**
	 *
	 * @param {FC.FSName<keyof FC.FutureSocietyWithResearchMap>} fs
	 * @param {FC.ArcologyState}[arcology] Arcology to test, defaults to the PC's arcology
	 * @returns {boolean}
	 */
	function researchAvailable(fs, arcology) {
		return (arcology ?? V.arcologies[0])[`FS${fs}Research`] === 1;
	}

	/**
	 * Checks if the given FS active (i.e. not null)
	 * @param {FC.FutureSociety} fs
	 * @param {FC.ArcologyState} [arcology] Arcology to test, defaults to the PC's arcology
	 * @returns {boolean}
	 */
	function isActive(fs, arcology) {
		return (arcology ?? V.arcologies[0])[fs] !== null;
	}

	/**
	 * Tests if the given FS law is active (> 0) and optionally equals to the given value.
	 * For the law to be active, the respective fs policy needs to be active as well.
	 * @template {FC.FutureSociety} FS
	 * @param {FS} fs
	 * @param {FC.FutureSocietyIdMap[FS]['policy']} law
	 * @param {number} [value]
	 * @param {FC.ArcologyState} [arcology] Arcology to test, defaults to the PC's arcology
	 * @returns {boolean}
	 */
	function policyActive(fs, law, value, arcology){
		const arc = arcology ?? V.arcologies[0];
		return arc[fs] !== null && (value ? arc[`${fs}${law}`] === value : arc[`${fs}${law}`] > 0);
	}

	/**
	 * Change future society value bt the given amount, if the society is active
	 * @param {FC.FutureSociety} fs
	 * @param {number} amount
	 * @param {FC.ArcologyState} [arcology] Arcology to test, defaults to the PC's arcology
	 * @returns {number|null} modified society value
	 */
	function advance(fs, amount, arcology) {
		const arc = arcology ?? V.arcologies[0];
		if (!FutureSocieties.isActive(fs, arc)) { return null; }
		return arc[fs] += amount;
	}

	/**
	 * Returns numeric value for one of the active FS policies pair, or null when both are inactive
	 * @param {FC.FSHumanDevelopmentVector} vector the vector to test
	 * @param {FC.ArcologyState} [arcology] Arcology to test, defaults to the PC's arcology
	 * @returns {number|null} The number is positive or negative according to comments for FSHumanDevelopmentVector
	 */
	function humanVector(vector, arcology) {
		const arc = arcology ?? V.arcologies[0];
		/**
		 * @param {FC.FSPolicyValue} positiveFS
		 * @param {FC.FSPolicyValue} negativeFS
		 * @returns {FC.FSPolicyValue}
		 */
		const select = (positiveFS, negativeFS) => positiveFS !== null ? positiveFS : (negativeFS !== null ? -negativeFS : null);

		switch (vector) {
			case FSHumanVector.AGE: return select(arc.FSMaturityPreferentialist, arc.FSYouthPreferentialist);
			case FSHumanVector.HEIGHT: return select(arc.FSStatuesqueGlorification, arc.FSPetiteAdmiration);
			case FSHumanVector.WEIGHT: return select(arc.FSHedonisticDecadence, arc.FSPhysicalIdealist);
			case FSHumanVector.MODIFICATIONS: return select(arc.FSTransformationFetishist, arc.FSBodyPurist);
			case FSHumanVector.ASSETS: return select(arc.FSAssetExpansionist, arc.FSSlimnessEnthusiast);
			case FSHumanVector.INTELLIGENCE: return select(arc.FSSlaveProfessionalism, arc.FSIntellectualDependency);
			case FSHumanVector.GENDER: return select(arc.FSGenderRadicalist, arc.FSGenderFundamentalist);
			case FSHumanVector.BREEDING: return select(arc.FSRepopulationFocus, arc.FSRestart);
			case FSHumanVector.LIFE_QUALITY: return select(arc.FSPaternalist, arc.FSDegradationist);
		}
	}
})();
