App.Events.recEmbryoAppropriation = class recEmbryoAppropriation extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100,
			() => V.seePreg !== 0,
			() => V.PC.skill.medicine > 50,
			() => V.PC.skill.hacking > 75,
			() => (random(0, 100) > 75) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	get eventName() {
		return "Embryo Appropriation";
	}

	execute(node) {
		const slave = makeSlave();
		const {
			He,
			he, his, him, himself, girl, woman,
		} = getPronouns(slave);
		let r = [];

		r.push(`在翻阅附近医院数据库中的机密文件时，你偶然发现了一份特别有趣的病历，上面附着一张相当漂亮的脸。看来这是一位极具吸引力的`);
		if (slave.actualAge > 17) {
			r.push(`young ${woman}`);
		} else if (slave.actualAge > 12) {
			r.push(`teenager`);
		} else {
			r.push(`little ${girl}`);
		}
		r.push(`拥有理想基因，一直在频繁接受产前检查。`);
		if (V.seeHyperPreg === 0) {
			r.push(`为 ${his} 的孕期成长。`);
		} else {
			r.push(`用于挤在 ${his} 子宫里的多个胎儿。`);
		}
		r.push(`从${his}的付款计划来看，忧心忡忡的母亲正把${himself}推入沉重的债务，却甚至没有意识到这一点。你可以轻松买下${him}，并从${his}身上赚一笔可观的利润，${his}很可能是个有价值的${(V.seeHyperPreg === 1) ? `children, or keep them` : `child, or keep it`} 如果你愿意，也可以为自己。`);

		App.Events.addParagraph(node, r);
		const contractCost = 10000;
		const cost = slaveCost(slave) - contractCost;
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`Enslave ${him}`, enslave));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金`));
		}
		responses.push(new App.Events.Result(`Sell ${him} immediately`, sell, `这将带来${cashFormat(cost)}`));

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		App.Events.addResponses(node, responses);

		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`当生物识别扫描仪一丝不苟地记录下${his}的每一个细节，将其认定不属于一个人、而是属于一件人类财产时，${He}抽泣着。${He}试图抗拒按下${his}的生物识别签名，以证明${his}债务的真实性，但当你指出另一种选择是${him}和${his}未出生的孩子死亡时，${he}照做了。整个过程以一种明显的虎头蛇尾告终：${he}现在成了你的奴隶之一，很快${his}的后代也会如此。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			const profit = cost * slave.pregType;
			cashX(profit, "slaveTransfer");
			r.push(`当生物识别扫描仪一丝不苟地记录下${his}的每一个细节，将其认定不属于一个人、而是属于一件人类财产时，${He}抽泣着。${He}试图抗拒按下${his}的生物识别签名，以证明${his}债务的真实性，但当你指出另一种选择是${him}和${his}未出生的孩子死亡时，${he}照做了。一名采购代理人前来带走${him}，但在此之前，买下${him}的奴隶繁育者已为每个孩子支付了多得离谱的¤。总计额外获得<span class="yellowgreen">${cashFormat(profit)}</span>。`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const pram = new GenerateNewSlavePram();
			pram.minAge = Math.max(V.fertilityAge, 8);
			pram.maxAge = (V.pedoMode === 1 ? 16 : 22);
			pram.ageOverridesPedoMode = 1;
			pram.race = "nonslave";
			const slave = GenerateNewSlave("XX", pram);
			slave.origin = "$His 的子宫里怀着你渴望的孩子。";
			slave.face = 100;
			slave.intelligence = random(96, 100);
			if (slave.vagina < 1) {
				slave.vagina = 1;
			}

			// block all genetic quirks not marked with goodTrait - can this be condensed by consulting goodTrait?
			slave.geneticQuirks.gigantism = 0;
			slave.geneticQuirks.dwarfism = 0;
			slave.geneticQuirks.neoteny = 0;
			slave.geneticQuirks.progeria = 0;
			slave.geneticQuirks.androgyny = 0;
			slave.geneticQuirks.uFace = 0;
			slave.geneticQuirks.superfetation = 0;
			slave.geneticQuirks.polyhydramnios = 0;
			slave.geneticQuirks.uterineHypersensitivity = 0;
			slave.geneticQuirks.macromastia = 0;
			slave.geneticQuirks.gigantomastia = 0;
			slave.geneticQuirks.galactorrhea = 0;
			slave.geneticQuirks.rearLipedema = 0;
			slave.geneticQuirks.wGain = 0;
			slave.geneticQuirks.wLoss = 0;
			slave.geneticQuirks.mGain = 0;
			slave.geneticQuirks.mLoss = 0;
			slave.geneticQuirks.girlsOnly = 0;
			// 50% chance of an active goodTrait genetic quirk, except wellHung
			const geneRoll = random(1, 10);
			if (geneRoll === 10) {
				slave.geneticQuirks.pFace = 2;
			} else if (geneRoll === 9) {
				slave.geneticQuirks.albinism = 2;
				slave.albinismOverride = makeAlbinismOverride(slave.race);
				applyGeneticColor(slave);
			} else if (geneRoll === 8) {
				slave.geneticQuirks.heterochromia = 2;
				setHeterochromia(slave);
			} else if (geneRoll === 7) {
				slave.geneticQuirks.fertility = 2;
			} else if (geneRoll === 6) {
				slave.geneticQuirks.hyperFertility = 2;
			}

			slave.pubertyXX = 1;
			slave.preg = 20;
			slave.pregWeek = 20;
			if (V.seeHyperPreg === 0) {
				slave.pregType = 1;
			} else {
				slave.pregType = random(2, 8);
			}
			SetBellySize(slave);
			discoverPregnancy(slave, true);
			return slave;
		}

		// stripped-down copy of generateRacialTraits() from generateNewSlaveJS.js
		function setHeterochromia(slave) {
			switch (slave.race) {
				case "black":
				case "malay":
				case "pacific islander":
				case "amerindian":
					eyeColor(["brown"]);
					break;
				case "white":
					if (["German", "Polish", "Danish", "Estonian", "Latvian", "Lithuanian"].includes(slave.nationality)) {
						eyeColor(["light grey", "blue", "blue", "blue", "blue", "blue", "blue", "brown", "brown", "green"]);
					} else if (["Icelandic", "Norwegian"].includes(slave.nationality)) {
						eyeColor(["light grey", "blue", "blue", "blue", "blue", "blue", "blue", "blue", "brown", "green"]);
					} else if (["Swedish", "Finnish"].includes(slave.nationality)) {
						eyeColor(["light grey", "blue", "blue", "blue", "blue", "blue", "blue", "blue", "blue", "blue", "brown", "green"]);
					} else if (["Irish", "Scottish"].includes(slave.nationality)) {
						eyeColor(["light grey", "blue", "blue", "blue", "brown", "brown", "green", "green", "green"]);
					} else {
						eyeColor(["light grey", "blue", "blue", "blue", "blue", "blue", "blue", "brown", "brown", "brown", "green"]);
					}
					break;
				case "latina":
					eyeColor(["blue", "brown", "brown", "brown", "brown", "brown", "brown", "brown", "brown", "brown", "green"]);
					break;
				case "indo-aryan":
					if (["Iranian", "Pakistani", "Tajik", "Kazakh", "Kurdish", "Azerbaijani", "Syrian", "Kyrgyz", "Afghan", "Mongolian", "Turkmen", "Turkish", "Uzbek"].includes(slave.nationality) || (jsRandom(1, 8) === 1)) {
						if (jsRandom(1, 10) === 1) {
							eyeColor(["light grey", "blue", "blue", "brown", "green", "green"]);
						} else {
							eyeColor(["brown", "brown", "brown", "brown", "brown", "brown", "green"]);
						}
					} else {
						eyeColor(["brown"]);
					}
					break;
				case "catgirl":
					eyeColor(["light grey", "blue", "blue", "brown", "brown", "brown", "green"]);
					break;
				case "asian":
					eyeColor(["blue", "brown", "green"]);
					break;
				case "middle eastern":
				case "semitic":
					eyeColor(["blue", "brown", "brown", "brown", "brown", "brown", "brown", "brown", "brown", "brown", "brown", "brown", "green"]);
					break;
				case "southern european":
					eyeColor(["blue", "brown", "brown", "brown", "brown", "brown", "green"]);
					break;
				default:
					eyeColor(["blue", "brown", "green"]);
			}

			/**
			 * @param {string[]} colors
			 */
			function eyeColor(colors) {
				setGeneticEyeColor(slave, jsEither(colors), true);
			}
		}
	}
};
