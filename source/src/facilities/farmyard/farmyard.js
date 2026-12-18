App.Facilities.Farmyard.farmyard = class Farmyard extends App.Facilities.Facility {
	constructor() {
		const farmyard = App.Entity.facilities.farmyard;
		const decommissionHandler = () => {
			if (V.farmMenials) {
				V.menials += V.farmMenials;
				V.farmMenials = 0;
			}

			V.farmyardName = "the Farmyard";
			V.farmyard = 0;
			V.farmyardDecoration = "standard";

			V.farmMenials = 0;
			V.farmMenialsSpace = 0;

			V.farmyardShows = 0;
			V.farmyardBreeding = 0;
			V.farmyardCrops = 0;

			V.farmyardKennels = 0;
			V.farmyardStables = 0;
			V.farmyardCages = 0;
			/*
			if (V.pit) {
				V.pit.animal = null;
			}
			*/
			V.farmyardUpgrades = {
				pump: 0,
				fertilizer: 0,
				hydroponics: 0,
				machinery: 0,
				seeds: 0,
				foodStorage: 150,
			};

			V.animals = {
				canine: [],
				hooved: [],
				feline: [],
			};

			V.active = {
				canine: null,
				hooved: null,
				feline: null,
			};

			App.Arcology.cellUpgrade(V.building, App.Arcology.Cell.Manufacturing, "Farmyard", "Manufacturing");
		};

		super(
			farmyard,
			decommissionHandler,
		);

		V.nextButton = "Back to Main";
		V.nextLink = "Main";
		App.UI.StoryCaption.encyclopedia = "Farmyard";
	}

	/** @returns {string} */
	get intro() {
		const text = [];
		const {canine, hooved, feline} = V.animals;
		const count = canine.length + hooved.length + feline.length;
		let collection = ``;

		if (count > 15) {
			collection = `enormous`;
		} else if (count > 10) {
			collection = `impressive`;
		} else if (count < 5) {
			collection = `pathetic`;
		}

		if (V.farmyardShows === 1) {
			text.push(`${this.facility.nameCaps}是钢铁与混凝土丛林${V.arcologies[0].name}中的一片生长绿洲。动物被圈养在围栏里，由你的奴隶照料，而${V.farmyardUpgrades.hydroponics
				? `rows of hydroponics equipment`
				: `basic dirt fields`} grow feed crops.`);
		} else if (V.farmyardShows === 2) {
			text.push(`${this.facility.nameCaps}是一座大型动物园，一端设有向游客收取¤的售票亭，还有一片用于举办动物表演的大型开放区域，外墙沿线则排列着展示你${collection}动物收藏的展区。`);
		} else {
			text.push(`${this.facility.nameCaps} 是 ${V.arcologies[0].name} 这座钢铁与混凝土丛林中的一片生长绿洲。郁郁葱葱的花园与果园相得益彰，各种作物的田地生长在 ${V.farmyardUpgrades.hydroponics ? `large, complex, hydroponic setups` : `basic dirt fields`}.`);
		}

		text.push(this.decorations);

		if (this.facility.hostedSlaves() > 2) {
			text.push(`${this.facility.nameCaps}一派繁忙景象。农场工人匆匆忙忙，赶着去喂养动物、维护农具。`);
		} else if (this.facility.hostedSlaves()) {
			text.push(`${this.facility.nameCaps}正在稳步工作。农工们四处走动，照料着牲畜和庄稼。`);
		} else if (S.Farmer) {
			text.push(`${S.Farmer.slaveName}独自待在${V.farmyardName}，除了照看动物和庄稼无事可做。`);
		} else {
			text.push(`${this.facility.nameCaps} 空无一人且安静。`);
		}

		return text.join(' ');
	}

	/** @returns {string} */
	get decorations() {
		const FS = App.Facilities.Farmyard.getDecoration();

		const res = FS[V.farmyardDecoration];

		if (!res) {
			throw new Error(`在 decorations() 中发现未知的 V.farmyardDecoration 值 '${V.farmyardDecoration}'。`);
		}

		return res;
	}

	/** @returns {FC.Facilities.Expand} */
	get expand() {
		const slaves = this.facility.hostedSlaves();
		const is = slaves === 1 ? `is` : `are`;

		return {
			desc: `它能容纳 ${num(V.farmyard)} 名农场工人。目前有 ${is} ${numberWithPluralOne(slaves, `farmhand`)} in ${V.farmyardName}.`,
		};
	}

	/** @returns {FC.IUpgrade[]} */
	get upgrades() {
		return [
			{
				property: "pump",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `${this.facility.nameCaps}目前使用的是随附的基础水泵。`,
						link: `升级水泵`,
						cost: 5000 * V.upgradeMultiplierArcology,
						handler: () => {
							V.PC.skill.engineering += 0.1;

							App.UI.reload();
						},
						notes: [
							`略微降低维护费用。`
						],
					},
					{
						value: 1,
						text: `${this.facility.name}的水泵是效率更高的型号，略微提高了其产出的农作物数量。`,
					},
				],
				object: V.farmyardUpgrades,
			},
			{
				property: "fertilizer",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `${this.facility.name}中使用的肥料是当地超市就能买到的廉价散装货。`,
						link: `使用更高质量的肥料`,
						cost: 10000 * V.upgradeMultiplierArcology,
						handler: () => {
							V.PC.skill.engineering += 0.1;

							App.UI.reload();
						},
						notes: [
							`适度提高作物产量`,
							`略微增加维护费用`,
						],
						prereqs: [
							V.farmyardUpgrades.pump > 0,
						],
					},
					{
						value: 1,
						text: `${this.facility.nameCaps}正在使用一种专门配制以提高作物产量的肥料。`,
					},
				],
				object: V.farmyardUpgrades,
			},
			{
				property: "hydroponics",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `${this.facility.name}里有足够的空间安装一套水培灌溉系统。`,
						link: `购买一套先进的水培系统`,
						cost: 25000 * V.upgradeMultiplierArcology,
						handler: () => {
							V.PC.skill.engineering += 0.1;

							App.UI.reload();
						},
						notes: [
							`适度降低维护成本`,
						],
						prereqs: [
							V.farmyardUpgrades.fertilizer > 0,
						],
					},
					{
						value: 1,
						text: `${this.facility.nameCaps}配备了先进的水培系统，减少你的作物消耗的水量，从而在水费上节省一点。`,
					},
				],
				object: V.farmyardUpgrades,
			},
			{
				property: "seeds",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `${this.facility.name}使用的种子是在当地农贸市场就能买到的普通种子。`,
						link: `购买转基因种子`,
						cost: 50000 * V.upgradeMultiplierArcology,
						handler: () => {
							V.PC.skill.engineering += 0.1;

							App.UI.reload();
						},
						notes: [
							`适度提高作物产量`,
							`略微增加维护费用`,
						],
						prereqs: [
							V.farmyardUpgrades.hydroponics > 0,
						],
					},
					{
						value: 1,
						text: `${this.facility.nameCaps}正在使用转基因种子，这些种子旨在大幅提高产量，同时更能抵抗病虫害。`,
					},
				],
				object: V.farmyardUpgrades,
			},
			{
				property: "machinery",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `${this.facility.name}里的机械是旧世界开始崩溃前进口的设备，相当老旧过时。`,
						link: `Upgrade the machinery`,
						cost: 100000 * V.upgradeMultiplierArcology,
						handler: () => {
							V.PC.skill.engineering += 0.1;

							App.UI.reload();
						},
						notes: [
							`适度提高作物产量`,
							`略微增加维护费用`,
						],
						prereqs: [
							V.farmyardUpgrades.seeds > 0
						],
					},
					{
						value: 1,
						text: `${this.facility.nameCaps}正在使用最新的农业设备和技术。`,
					},
				],
				object: V.farmyardUpgrades,
			},
		];
	}

	/** @returns {FC.Facilities.Rule[]} */
	get rules() {
		return [
			{
				property: "farmyardShows",
				prereqs: [
					this.facility.hostedSlaves() > 0,
					V.farmyardKennels > 0 || V.farmyardStables > 0 || V.farmyardCages > 0,
				],
				options: [
					{
						get text() { return `${V.farmyardName}中的奴隶正集中精力尽可能多地生产食物。`; },
						link: `Food only`,
						value: 0,
					},
					{
						get text() { return `${V.farmyardName} 中的奴隶既在生产食物，也在进行动物表演。`; },
						link: `Both food and shows`,
						value: 1,
					},
					{
						get text() { return `${V.farmyardName}里的奴隶只和动物表演。`; },
						link: `Shows only`,
						value: 2,
					},
				],
			},
			{
				property: "farmyardBreeding",
				prereqs: [
					!!V.seeBestiality,
					!!V.farmyardShows,
					!!V.animals.canine || !!V.animals.hooved || !!V.animals.feline,
				],
				options: [
					{
						get text() { return `${V.farmyardName}的奴隶不会与动物交配繁殖。`; },
						link: `End breeding`,
						value: 0,
					},
					{
						get text() { return `${V.farmyardName}的奴隶正与动物交配繁殖。`; },
						link: `Begin breeding`,
						value: 1,
					},
				],
			},
			{
				property: "farmyardRestraints",
				prereqs: [
					!!V.farmyardBreeding,
					V.farmyardShows !== 0,
				],
				options: [
					{
						get text() { return `只有不听话的奴隶才会被束缚。`; },
						link: `仅约束不服从的奴隶`,
						value: 0,
					},
					{
						get text() { return `所有奴隶都正被束缚。`; },
						link: `Restrain all slaves`,
						value: 1,
					},
				],
			},
		];
	}

	/** @returns {HTMLDivElement} */
	get stats() {
		return App.UI.DOM.makeElement("div", App.Facilities.Farmyard.Stats(true));
	}

	/** @returns {HTMLDivElement} */
	get menials() {
		const div = document.createElement("div");

		const popCap = menialPopCap();
		const bulkMax = popCap.value - V.menials - V.fuckdolls - V.menialBioreactors;

		const menialPrice = Math.trunc(menialSlaveCost());
		const maxMenials = Math.trunc(Math.clamp(V.cash / menialPrice, 0, bulkMax));
		const unitCost = Math.trunc(1000 * V.upgradeMultiplierArcology);

		let links = [];

		// Transferring

		if (V.farmMenials) {
			div.append(`已指派给 ${V.farmyardName} ${V.farmMenials === 1 ? `is` : `are`} ${num(V.farmMenials)} menial ${V.farmMenials === 1 ? `slave` : `slaves`}，努力为你的生态建筑生产尽可能多的食物。 `);
		}

		if (V.farmMenialsSpace) {
			div.append(`你 ${V.menials ? `own ${num(V.menials)}` : `don't own any`} 自由的低级奴隶。 ${capFirstChar(V.farmyardName)} can house ${num(V.farmMenialsSpace)} menial slaves total, with ${num(V.farmMenialsSpace - V.farmMenials)} free spots. `);
		}

		if (V.farmMenialsSpace && V.farmMenials < V.farmMenialsSpace) {
			if (V.menials) {
				links.push(App.UI.DOM.link("Transfer in a menial slave", () => {
					V.menials--;
					V.farmMenials++;

					this.refresh();
				}));
			}

			if (V.menials >= 10 && V.farmMenials <= V.farmMenialsSpace - 10) {
				links.push(App.UI.DOM.link(`Transfer in ${num(10)} menial slaves`, () => {
					V.menials -= 10;
					V.farmMenials += 10;

					this.refresh();
				}));
			}

			if (V.menials >= 100 && V.farmMenials <= V.farmMenialsSpace - 100) {
				links.push(App.UI.DOM.link(`Transfer in ${num(100)} menial slaves`, () => {
					V.menials -= 100;
					V.farmMenials += 100;

					this.refresh();
				}));
			}

			if (V.menials) {
				links.push(App.UI.DOM.link(`Transfer in all free menial slaves`, () => {
					if (V.menials > V.farmMenialsSpace - V.farmMenials) {
						V.menials -= V.farmMenialsSpace - V.farmMenials;
						V.farmMenials = V.farmMenialsSpace;
					} else {
						V.farmMenials += V.menials;
						V.menials = 0;
					}

					this.refresh();
				}));
			}
		} else if (!V.farmMenialsSpace) {
			div.append(`${capFirstChar(V.farmyardName)} cannot currently house any menial slaves. `);
		} else {
			div.append(`${capFirstChar(V.farmyardName)} 已分配其目前能容纳的所有杂役奴隶。 `);
		}

		if (V.farmMenials) {
			links.push(App.UI.DOM.link(`Transfer out all menial slaves`, () => {
				V.menials += V.farmMenials;
				V.farmMenials = 0;

				this.refresh();
			}));
		}

		App.UI.DOM.appendNewElement("div", div, App.UI.DOM.generateLinksStrip(links), ['indent']);

		// Trading

		links = [];

		if (V.farmMenialsSpace) {
			if (bulkMax > 0 || V.menials + V.fuckdolls + V.menialBioreactors === 0) {
				links.push(App.UI.DOM.link(`Buy ${num(1)}`, () => {
					V.menials++;
					V.menialSupplyFactor--;
					cashX(forceNeg(menialPrice), "farmyard");

					this.refresh();
				}));

				links.push(App.UI.DOM.link(`Buy ${num(10)}`, () => {
					V.menials += 10;
					V.menialSupplyFactor -= 10;
					cashX(forceNeg(menialPrice * 10), "farmyard");

					this.refresh();
				}));

				links.push(App.UI.DOM.link(`Buy ${num(100)}`, () => {
					V.menials += 100;
					V.menialSupplyFactor -= 100;
					cashX(forceNeg(menialPrice * 100), "farmyard");

					this.refresh();
				}));

				links.push(App.UI.DOM.link(`Buy maximum`, () => {
					V.menials += maxMenials;
					V.menialSupplyFactor -= maxMenials;
					cashX(forceNeg(maxMenials * menialPrice), "farmyard");

					this.refresh();
				}));
			}
		}

		if (V.farmMenials) {
			App.UI.DOM.appendNewElement("div", div, App.UI.DOM.generateLinksStrip(links), ['indent']);
		}

		// Housing

		links = [];

		if (V.farmMenialsSpace < 2000) {
			App.UI.DOM.appendNewElement("div", div, `There is enough room in ${V.farmyardName} 以建造足以额外容纳 ${num(100)} menial slaves.`);

			App.UI.DOM.appendNewElement("div", div, makePurchase(`Build a new housing unit`, unitCost * 100, "capEx", {
				handler: () => {
					V.farmMenialsSpace += 100;
				},
				notes: [`increases housing by ${num(100)}`],
			}));
		}

		return div;
	}

	/** @returns {HTMLDivElement} */
	get kennels() {
		const div = document.createElement("div");

		const cost = Math.trunc(5000 * V.upgradeMultiplierArcology);

		const CL = V.animals.canine.length;
		let dogs = '';
		let canines = '';

		if (CL === 1) {
			const first = getAnimal(V.animals.canine[0]);
			dogs = `${first.name}s`;

			if (first.species === "dog") {
				canines = first.name;
			} else {
				canines = asPlural(first.species);
			}
		} else if (CL < 3) {
			dogs = `a couple different breeds of dogs`;

			if (V.animals.canine.every(c => getAnimal(c).species === "dog")) {
				canines = `a couple different breeds of dog`;
			} else {
				canines = `a couple different species of canine`;
			}
		} else {
			dogs = `all kinds of dogs`;
			canines = `all kinds of canines`;
		}

		if (V.farmyardKennels === 0) {
			div.append(
				`There is enough room in ${V.farmyardName} 建造犬舍以安置犬类。`,
				makePurchase(`Add kennels`, cost, "capEx", {
					notes: [
						`will incur upkeep costs`,
						`unlocks domestic canines`,
					],
					handler: () => {
						V.farmyardKennels = 1;
						V.PC.skill.engineering += .1;
					},
				}),
			);
		} else if (V.farmyardKennels === 1) {
			div.append(
				App.UI.DOM.passageLink(`Kennels`, "Farmyard Animals"), ` 已在……的一角建成 ${V.farmyardName}, and are currently ${CL < 1 ? `empty` : `occupied by ${dogs}`}.`,
				makePurchase(`Upgrade kennels`, cost * 2, "capEx", {
					notes: [
						`will incur additional upkeep costs`,
						`unlocks exotic canines`,
					],
					handler: () => {
						V.farmyardKennels = 2;
						V.PC.skill.engineering += .1;
					},
					prereqs: [
						[V.rep > 10000, `你需要更高的声望才能饲养奇异犬类。`],
					],
				})
			);
		} else if (V.farmyardKennels === 2) {
			div.append(App.UI.DOM.passageLink(`Large kennels`, "Farmyard Animals"), ` 已在……的一角建成 ${V.farmyardName}, and are currently ${CL < 1 ? `empty` : `occupied by ${canines}`}. `);
		}

		return div;
	}

	/** @returns {HTMLDivElement} */
	get stables() {
		const div = document.createElement("div");

		const cost = Math.trunc(5000 * V.upgradeMultiplierArcology);

		const HL = V.animals.hooved.length;

		const first = getAnimal(V.animals.hooved[0]);
		const hooved = HL === 1
			? `${first.name}s` : HL < 3
				? `several different types of hooved animals`
				: `all kinds of hooved animals`;

		if (V.farmyardStables === 0) {
			div.append(
				`There is enough room in ${V.farmyardName} 建造马厩以安置蹄类动物。`,
				makePurchase(`Add stables`, cost, "capEx", {
					notes: [
						`will incur upkeep costs`,
						`unlocks domestic hooved animals`,
					],
					handler: () => {
						V.farmyardStables = 1;
						V.PC.skill.engineering += .1;
					},
				}),
			);
		} else if (V.farmyardStables === 1) {
			div.append(
				App.UI.DOM.passageLink(`Stables`, "Farmyard Animals"),
				` 已在……的一角建成 ${V.farmyardName}, and are currently ${HL < 1 ? `empty` : `occupied by ${hooved}`}.`,
				makePurchase(`Upgrade stables`, cost * 2, "capEx", {
					notes: [
						`will incur additional upkeep cost`,
						`unlocks exotic hooved animal`,
					],
					handler: () => {
						V.farmyardStables = 2;
						V.PC.skill.engineering += .1;
					},
					prereqs: [
						[V.rep > 10000, `你需要更高的声望才能饲养异域蹄类动物。`],
					],
				})
			);
		} else if (V.farmyardStables === 2) {
			div.append(App.UI.DOM.passageLink(`Large stables`, "Farmyard Animals"), ` 已在……的一角建成 ${V.farmyardName}, and are currently ${HL < 1 ? `empty` : `occupied by ${hooved}`}. `);
		}

		return div;
	}

	/** @returns {HTMLDivElement} */
	get cages() {
		const div = document.createElement("div");

		const cost = Math.trunc(5000 * V.upgradeMultiplierArcology);

		const FL = V.animals.feline.length;
		let cats = '';
		let felines = '';

		if (FL === 1) {
			const first = getAnimal(V.animals.feline[0]);
			cats = `${first.name}s`;

			if (first.species === "cat") {
				felines = first.name;
			} else {
				felines = asPlural(first.species);
			}
		} else if (FL < 3) {
			cats = `a couple different breeds of cats`;

			if (V.animals.feline.every(c => getAnimal(c).species === "cat")) {
				felines = `a couple different breeds of cat`;
			} else {
				felines = `a couple different species of feline`;
			}
		} else {
			cats = `all kinds of cats`;
			felines = `all kinds of felines`;
		}

		if (V.farmyardCages === 0) {
			div.append(
				`There is enough room in ${V.farmyardName} 建造笼子来饲养猫科动物。`,
				makePurchase(`Add cages`, cost, "capEx", {
					notes: [
						`will incur upkeep costs`,
						`unlocks domestic felines`,
					],
					handler: () => {
						V.farmyardCages = 1;
						V.PC.skill.engineering += .1;
					},
				})
			);
		} else if (V.farmyardCages === 1) {
			div.append(
				App.UI.DOM.passageLink(`Cages`, "Farmyard Animals"),
				` 已在……的一角建成 ${V.farmyardName}, and are currently ${FL < 1 ? `empty` : `occupied by ${cats}`}. `,
				makePurchase(`Upgrade cages`, cost * 2, "capEx", {
					notes: [
						`will increase upkeep cost`,
						`unlocks exotic feline`,
					],
					handler: () => {
						V.farmyardCages = 2;
						V.PC.skill.engineering += .1;
					},
					prereqs: [
						[V.rep > 10000, `你需要更高的声望才能饲养异域猫科动物。`],
					],
				})
			);
		} else if (V.farmyardCages === 2) {
			div.append(App.UI.DOM.passageLink(`Large cages`, "Farmyard Animals"), ` 已在……的一角建成 ${V.farmyardName}, and are currently ${FL < 1 ? `empty` : `occupied by ${felines}`}.`);
		}

		return div;
	}

	/** @returns {DocumentFragment} */
	get animals() {
		const frag = new DocumentFragment();

		App.UI.DOM.appendNewElement("h2", frag, `Animals`);

		frag.append(
			this.kennels,
			this.stables,
			this.cages,
			removeAnimalHousing(),
		);

		return frag;

		function removeAnimalHousing() {
			const frag = new DocumentFragment();

			const cost = ((V.farmyardKennels + V.farmyardStables + V.farmyardCages) * 5000) * V.upgradeMultiplierArcology;

			if (V.farmyardKennels || V.farmyardStables || V.farmyardCages) {
				App.UI.DOM.appendNewElement("div", frag, makePurchase(`Remove the animal housing`, cost, "capEx", {
					handler: () => {
						V.farmyardKennels = 0;
						V.farmyardStables = 0;
						V.farmyardCages = 0;

						V.animals = {
							canine: [],
							hooved: [],
							feline: [],
						};

						V.active = {
							canine: null,
							hooved: null,
							feline: null,
						};
						/*
						if (V.pit) {
							V.pit.animal = null;
						}
						*/

						V.farmyardShows = 0;
						V.farmyardBreeding = 0;
						V.farmyardRestraints = 0;
					},
				}), ['margin-top']);
			}

			return frag;
		}
	}

	/** @returns {DocumentFragment} */
	get foodStorage() {
		const frag = new DocumentFragment();

		App.UI.DOM.appendNewElement("h2", frag, `Food Storage`);

		frag.append(
			App.UI.foodMarket.foodStorageDescription(),
			App.UI.foodMarket.foodStorageUpgrades(),
		);
		if (V.mods.food.enabled && V.mods.food.market) {
			frag.append(App.UI.foodMarket.buyLinks());
		}
		frag.append(App.UI.foodMarket.sellLinks());

		return frag;
	}

	/** @returns {DocumentFragment[]} */
	get customNodes() {
		return [
			this.animals,
			this.foodStorage,
		];
	}
};
