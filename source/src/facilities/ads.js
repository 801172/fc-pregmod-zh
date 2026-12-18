App.Ads = {};

/**
 * @typedef {object} AdCategory
 * @property {string} varSuffix
 * @property {(slave: FC.SlaveState) => number} classifySlave
 * @property {() => number} classifyLocalPreference
 */

/** @type {{[key: string]: AdCategory}} */
App.Ads.Categories = {};

/* Ad categories can classify individual slaves into many values, but at the facility level they get reduced to positive, zero, and negative to see whether the ads were effective */

App.Ads.Categories.age = {
	varSuffix: "Old",

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {1|-1|-2|-3}
	 */
	classifySlave: function(slave) {
		if (isYoung(slave)) {
			if (slave.physicalAge >= 18) {
				return -1; // young adult
			} else if (slave.physicalAge >= 13) {
				return -2; // teen
			} else {
				return -3; // loli
			}
		}
		return 1; // mature
	},

	/** @returns {1|0|-1} */
	classifyLocalPreference: function() {
		if ((FutureSocieties.isActive('FSMaturityPreferentialist')) && (V.arcologies[0].FSMaturityPreferentialist >= 80)) {
			return 1; // mature
		} else if ((FutureSocieties.isActive('FSYouthPreferentialist')) && (V.arcologies[0].FSYouthPreferentialist >= 80)) {
			return -1; // young
		}
		return 0;
	}
};

App.Ads.Categories.assetSize = {
	varSuffix: "Stacked",

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {1|0|-1}
	 */
	classifySlave: function(slave) {
		if (isStacked(slave)) {
			return 1;
		} else if (isSlim(slave)) {
			return -1;
		} else {
			return 0;
		}
	},

	/** @returns {1|0|-1} */
	classifyLocalPreference: function() {
		if ((FutureSocieties.isActive('FSAssetExpansionist')) && (V.arcologies[0].FSAssetExpansionist >= 80)) {
			return 1; // stacked
		} else if ((FutureSocieties.isActive('FSSlimnessEnthusiast')) && (V.arcologies[0].FSSlimnessEnthusiast >= 80)) {
			return -1; // slim
		}
		return 0;
	}
};

App.Ads.Categories.assetOrigin = {
	varSuffix: "Implanted",

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {1|0|-1}
	 */
	classifySlave: function(slave) {
		if (isSurgicallyImproved(slave)) {
			return 1;
		} else if (isPure(slave)) {
			return -1;
		}
		return 0;
	},

	/** @returns {1|0|-1} */
	classifyLocalPreference: function() {
		if ((FutureSocieties.isActive('FSTransformationFetishist')) && (V.arcologies[0].FSTransformationFetishist >= 80)) {
			return 1; // implanted
		} else if ((FutureSocieties.isActive('FSBodyPurist')) && (V.arcologies[0].FSBodyPurist >= 80)) {
			return -1; // natural
		}
		return 0;
	}
};

App.Ads.Categories.mods = {
	varSuffix: "Modded",

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {1|0|-1}
	 */
	classifySlave: function(slave) {
		if (SlaveStatsChecker.isModded(slave)) {
			return 1;
		} else if (SlaveStatsChecker.isUnmodded(slave)) {
			return -1;
		}
		return 0;
	},

	/** @returns {1|0|-1} */
	classifyLocalPreference: function() {
		if ((FutureSocieties.isActive('FSDegradationist')) && (V.arcologies[0].FSDegradationist >= 80)) {
			return 1; // modded
		} else if ((FutureSocieties.isActive('FSBodyPurist')) && (V.arcologies[0].FSBodyPurist >= 80)) {
			return -1; // natural
		}
		return 0;
	}
};

App.Ads.Categories.preg = {
	varSuffix: "Preg",

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {1|0|-1}
	 */
	classifySlave: function(slave) {
		if (isPreg(slave)) {
			return 1;
		} else if (isNotPreg(slave)) {
			return -1;
		}
		return 0;
	},

	/** @returns {1|0|-1} */
	classifyLocalPreference: function() {
		if ((FutureSocieties.isActive('FSRepopulationFocus')) && (V.arcologies[0].FSRepopulationFocus >= 80)) {
			return 1; // pregnant
		} else if ((FutureSocieties.isActive('FSRestart')) && (V.arcologies[0].FSRestart >= 80)) {
			return -1; // non-pregnant
		}
		return 0;
	}
};

App.Ads.Categories.genitalia = {
	varSuffix: "XX",

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {1|0|-1}
	 */
	classifySlave: function(slave) {
		if (slave.dick === 0 && slave.vagina > -1) {
			return 1; // pussies, no dicks
		} else if (slave.dick > 0) {
			return -1; // dicks, pussies optional
		}
		return 0; // null?
	},

	/** @returns {1|0|-1} */
	classifyLocalPreference: function() {
		if ((FutureSocieties.isActive('FSGenderFundamentalist')) && (V.arcologies[0].FSGenderFundamentalist >= 80)) {
			return 1; // pussies, no dicks
		} else if ((FutureSocieties.isActive('FSGenderRadicalist')) && (V.arcologies[0].FSGenderRadicalist >= 80)) {
			return -1; // dicks, pussies optional
		}
		return 0;
	}
};

/** Returns all the ad categories in the system. */
App.Ads.getAllCategories = function() {
	return _.values(App.Ads.Categories);
};

/**
 * categorizes a girl in all the categories and returns the total categories in which she matches the advertisements
 * @param {FC.SlaveState} slave
 * @param {"brothel"|"club"} facility
 * @returns {number}
 */
App.Ads.getMatchedCategoryCount = function(slave, facility) {
	let matchedCategories = 0;

	for (const cat of App.Ads.getAllCategories()) {
		const result = cat.classifySlave(slave);
		if (result === V[`${facility}广告${cat.varSuffix}`]) {
			++matchedCategories;
		}
	}

	return matchedCategories;
};

/** Manages the ads for a facility. Use example: adMgr = new App.Ads.AdManager("brothel") */
App.Ads.AdManager = class {
	constructor(facility) {
		this.varPrefix = `${facility}Ads`;
		this.totalSlaves = 0;
		this.missedBonuses = 0;
		for (const cat of App.Ads.getAllCategories()) {
			this[`tally${cat.varSuffix}`] = new Map();
		}
	}

	/**
	 * categorizes a girl in all the categories and adds the results to the running totals
	 * @param {FC.SlaveState} slave
	 */
	tallySlave(slave) {
		++this.totalSlaves;
		for (const cat of App.Ads.getAllCategories()) {
			const result = cat.classifySlave(slave);
			this[`tally${cat.varSuffix}`].set(result, (this[`tally${cat.varSuffix}`].get(result) || 0) + 1);
		}
	}

	/**
	 * @param {AdCategory} category
	 * @returns {{neg: number, pos: number}}
	 */
	_coalesceTally(category) {
		const catMap = this[`tally${category.varSuffix}`];
		let neg = 0;
		let pos = 0;
		for (let [key, tally] of catMap) {
			if (key < 0) {
				neg += tally;
			} else if (key > 0) {
				pos += tally;
			} /* index == 0 is deliberately ignored */
		}
		return {neg, pos};
	}

	/**
	 * returns -1 if the majority of the girls have a negative value, +1 if the majority of the girls have a positive value, and 0 otherwise
	 * @param {AdCategory} category
	 * @returns {1|0|-1}
	 */
	slavesMajority(category) {
		const {neg, pos} = this._coalesceTally(category);
		if (neg > this.totalSlaves * 0.5) {
			return -1;
		} else if (pos > this.totalSlaves * 0.5) {
			return +1;
		} else {
			return 0;
		}
	}

	/**
	 * returns true if the majority of the girls fit the local preferences in the given category
	 * @param {AdCategory} category
	 * @returns {boolean}
	 */
	slavesMatchPreferences(category) {
		const majority = this.slavesMajority(category);
		return (majority !== 0 && majority === category.classifyLocalPreference());
	}

	/**
	 * returns true if the majority of the girls fit the ad campaign in the given category
	 * @param {AdCategory} category
	 * @returns {boolean}
	 */
	slavesMatchAds(category) {
		const majority = this.slavesMajority(category);
		return (majority !== 0 && majority === V[`${this.varPrefix}${category.varSuffix}`]);
	}

	/**
	 * returns true if the local preferences match the ad campaign in the given category
	 * @param {AdCategory} category
	 * @returns {boolean}
	 */
	preferencesMatchAds(category) {
		const preferences = category.classifyLocalPreference();
		return (preferences !== 0 && preferences === V[`${this.varPrefix}${category.varSuffix}`]);
	}

	/**
	 * returns -1 if the category qualifies for a variety bonus but the facility failed to get it, 1 if the category qualifies for a variety bonus and the facility got it, or 0 if it did not qualify
	 * @param {AdCategory} category
	 * @returns {1|0|-1}
	 */
	varietyBonus(category) {
		// qualifies for variety bonus only if the category has no preference, we are spending money on ads, and our ads show no preference
		if (category.classifyLocalPreference() !== 0 || V[`${this.varPrefix}Spending`] === 0 || V[`${this.varPrefix}${category.varSuffix}`] !== 0) {
			return 0;
		}
		// check to see if we achieved variety bonus
		const {neg, pos} = this._coalesceTally(category);
		if (neg > 0 && pos > 0 && Math.abs(pos - neg) <= (this.totalSlaves / 3)) {
			return 1; // got it
		} else {
			this.missedBonuses++;
			return -1; // qualified but failed
		}
	}

	overallVarietyBonus() {
		return (this.missedBonuses === 0);
	}
};

/**
 *
 * @param {"brothel"|"club"} building
 * @param {boolean} [preview]
 * @returns {DocumentFragment}
 */
App.Ads.report = function(building, preview = false) {
	/** @type {App.Entity.Facilities.Facility} */
	const facility = App.Entity.facilities[building];
	const DL = facility.employeesIDs().size;

	let adMgr = new App.Ads.AdManager(building);
	facility.employees().forEach(s => {
		adMgr.tallySlave(s);
	});
	if (facility.manager.currentEmployee) {
		adMgr.tallySlave(facility.manager.currentEmployee);
	}

	let adCampaign = {
		stacked: V[building + "AdsStacked"],
		preg: V[building + "AdsPreg"],
		modded: V[building + "AdsModded"],
		implanted: V[building + "AdsImplanted"],
		XX: V[building + "AdsXX"],
		age: V[building + "AdsOld"],
		spending: V[building + "AdsSpending"]
	};

	return report();

	/** @returns {DocumentFragment} */
	function report() {
		const frag = new DocumentFragment();
		if (preview) {
			App.UI.DOM.appendNewElement("h3", frag, "Asset size");
			frag.append(stacked());
			frag.append(links("stacked"));

			App.UI.DOM.appendNewElement("h3", frag, "Asset origin");
			frag.append(implanted());
			frag.append(links("implanted"));

			App.UI.DOM.appendNewElement("h3", frag, "Body mods");
			frag.append(modded());
			frag.append(links("modded"));

			if (V.seePreg !== 0) {
				App.UI.DOM.appendNewElement("h3", frag, "Pregnancy");
				frag.append(preg());
				frag.append(links("preg"));
			}

			App.UI.DOM.appendNewElement("h3", frag, "Age");
			frag.append(age());
			frag.append(links("age"));

			if (V.seeDicks !== 0) {
				App.UI.DOM.appendNewElement("h3", frag, "Genitalia");
				frag.append(XX());
				frag.append(links("XX"));
			}
			App.UI.DOM.appendNewElement("p", frag, final());
		} else {
			App.UI.DOM.appendNewElement("div", frag, intro());
			App.UI.DOM.appendNewElement("div", frag, stacked());
			App.UI.DOM.appendNewElement("div", frag, preg());
			App.UI.DOM.appendNewElement("div", frag, modded());
			App.UI.DOM.appendNewElement("div", frag, implanted());
			App.UI.DOM.appendNewElement("div", frag, XX());
			App.UI.DOM.appendNewElement("div", frag, age());
			App.UI.DOM.appendNewElement("p", frag, final());
		}
		return frag;
	}

	/** @returns {DocumentFragment} */
	function intro() {
		const frag = new DocumentFragment();
		let t = [];
		if (adCampaign.spending !== 0) {
			if (building === "brothel") {
				t.push(App.UI.DOM.makeElement("div", `那里有一则广告活动在支持着那里的生意，与广告相匹配的妓女赚得更多¤。`));
			} else if (building === "club") {
				t.push(App.UI.DOM.makeElement("div", `一个广告活动让市民每晚都涌向${building}，而符合广告形象的妓女则满足顾客。`));
			}
		}
		App.Events.addNode(frag, t, "div");
		return frag;
	}

	function payBonus() {
		if (!preview) {
			/** @type {"brothelAds"|"clubAds"} */
			const cashID = `${building}Ads`;
			if (building === "brothel") {
				const adsIncome = DL * random(20, 30);
				V.facility[building].adsIncome += adsIncome;
				cashX(adsIncome, cashID);
			} else if (building === "club") {
				repX(DL * random(5, 10), cashID);
			}
		}
	}

	/** @returns {DocumentFragment} */
	function stacked() {
		const frag = new DocumentFragment();
		let t = [];
		const pref = App.Ads.Categories.assetSize.classifyLocalPreference();
		let girls = adMgr.slavesMajority(App.Ads.Categories.assetSize);
		if (V.debugMode === 1) {
			t.push(App.UI.DOM.makeElement("div", `女孩：${girls}，偏好：${pref}，广告：${adCampaign.stacked}`));
		}

		// Ads
		if (adCampaign.spending !== 0) {
			if (adCampaign.stacked === 1) {
				t.push(App.UI.DOM.makeElement("div", `它的广告里都是上围丰满、臀部同样傲人的女孩。`));
			} else if (adCampaign.stacked === -1) {
				t.push(App.UI.DOM.makeElement("div", `它的广告里是身材苗条、胸臀都不怎么突出的女孩。`));
			} else {
				t.push(App.UI.DOM.makeElement("div", `它的广告展示了各种各样的女孩，有些苗条，有些曲线丰满。`));
			}
		}

		// Preferences
		if (pref === 1) {
			t.push(`大多数顾客更喜欢胸部丰满的女孩。`);
		} else if (pref === -1) {
			t.push(`大多数顾客更喜欢体型轻巧的女孩。`);
		} else {
			let variety = adMgr.varietyBonus(App.Ads.Categories.assetSize);
			if (variety === 1) {
				payBonus();
				t.push(
					`${building}提供`,
					App.UI.DOM.makeElement("span", `wide`, (building === "brothel") ? "yellowgreen" : "green"),
					`各种苗条和丰满的奴隶。`
				);
			}
			t.push(`大多数顾客并不介意可选的人员。`);
		}

		// Girls
		if (girls === -1) {
			t.push(`在 ${building} 的大多数奴隶都有小乳房和小屁股。`);
		} else if (girls === 1) {
			t.push(`在 ${building} 的大多数奴隶都有大乳房和大屁股。`);
		} else {
			t.push(`在${building}里的奴隶们资产大小各异。`);
		}

		// Results
		if (pref === 0) { /* customers don't care*/
		} else if (adCampaign.spending > 0) {
			if ((adCampaign.stacked === pref) && (girls === adCampaign.stacked)) {
				payBonus();
				t.push(`Its advertising for`);
				if (adCampaign.stacked === 1) {
					t.push(`stacked`);
				} else if (adCampaign.stacked === -1) {
					t.push(`trim`);
				}
				t.push(`女孩符合大多数顾客的偏好，且其中的女孩 ${building} matched its advertisements.`);
				t.push(reputation(1));
			} else if ((adCampaign.stacked === pref) && (girls !== adCampaign.stacked)) {
				t.push(`Its advertising for`);
				if (adCampaign.stacked === 1) {
					t.push(`stacked`);
				} else if (adCampaign.stacked === -1) {
					t.push(`trim`);
				}
				t.push(`女孩符合大多数顾客的偏好，但其中的大多数女孩 ${building} were not as advertised.`);
				t.push(reputation(-1));
			} else if ((girls === pref) && (girls !== adCampaign.stacked)) {
				t.push(`这`);
				if (girls === 1) {
					t.push(`stacked`);
				} else if (girls === -1) {
					t.push(`trim`);
				}
				t.push(`girls in the ${building} 与广告不符，但既然这里的女孩 ${building} matched most customers preferences for`);
				if (pref === 1) {
					t.push(`stacked`);
				} else if (pref === -1) {
					t.push(`slim`);
				}
				t.push(`girls,`);
				t.push(reputation(0));
			} else if (girls !== pref) {
				t.push(`Some customers were put off since the`);
				if (girls === 1) {
					t.push(`stacked`);
				} else if (girls === -1) {
					t.push(`trim`);
				}
				t.push(`girls there did not match their preferences for`);
				if (pref === 1) {
					t.push(`stacked`);
				} else if (pref === -1) {
					t.push(`slim`);
				}
				t.push(`girls.`);
				t.push(reputation(-1));
			}
		} else {
			if (girls === pref) {
				t.push(`这`);
				if (girls === 1) {
					t.push(`stacked`);
				} else if (girls === -1) {
					t.push(`trim`);
				}
				t.push(`girls in the ${building} match most customers' preferences for`);
				if (pref === 1) {
					t.push(`stacked`);
				} else if (pref === -1) {
					t.push(`slim`);
				}
				t.push(`girls.`);
				t.push(reputation(1));
			} else {
				t.push(`Some customers were put off since the`);
				if (girls === 1) {
					t.push(`stacked`);
				} else if (girls === -1) {
					t.push(`trim`);
				}
				t.push(`girls there did not match their preferences for`);
				if (pref === 1) {
					t.push(`large`);
				} else if (pref === -1) {
					t.push(`slim`);
				}
				t.push(`girls.`);
				t.push(reputation(-1));
			}
		}
		App.Events.addNode(frag, t, "div");
		return frag;
	}

	/** @returns {DocumentFragment} */
	function preg() {
		const frag = new DocumentFragment();
		let t = [];
		const pref = App.Ads.Categories.preg.classifyLocalPreference();
		let girls = adMgr.slavesMajority(App.Ads.Categories.preg);
		if (V.debugMode === 1) {
			t.push(App.UI.DOM.makeElement("div", `Girls: ${girls}, Pref: ${pref}, Ads: ${adCampaign.preg}`));
		}
		if (V.seePreg === 1) {
			// Ads
			if (adCampaign.spending > 0) {
				if (adCampaign.preg === 1) {
					t.push(App.UI.DOM.makeElement("div", `其广告中的女孩明显怀有身孕。`));
				} else if (adCampaign.preg === -1) {
					t.push(App.UI.DOM.makeElement("div", `其广告中的女孩小腹平坦，通常紧实。`));
				} else {
					t.push(App.UI.DOM.makeElement("div", `其广告中有一些怀有身孕的女孩。`));
				}
			}

			// Preferences
			if (pref === 1) {
				t.push(`大多数顾客更偏爱因怀有身孕而体态圆润的女孩。`);
			} else if (pref === -1) {
				t.push(`大多数顾客更喜欢未怀孕的女孩。`);
			} else {
				let variety = adMgr.varietyBonus(App.Ads.Categories.preg);
				if (variety === 1) {
					payBonus();
					t.push(
						`这 ${building} offers a`,
						App.UI.DOM.makeElement("span", `wide`, (building === "brothel") ? "yellowgreen" : "green"),
						`挑选腹部形态各异的奴隶。`
					);
				}
				t.push(`大多数顾客对女孩是大肚子还是平肚子没有偏好。`);
			}

			// Girls
			if (girls === -1) {
				t.push(`Most of the slaves in the ${building} sport flat bellies.`);
			} else if (girls === 1) {
				t.push(`Most of the slaves in the ${building} sport gravid middles.`);
			} else {
				t.push(`The slaves in the ${building} vary in belly type.`);
			}

			// Results
			if (pref === 0) { /* customers don't care*/
			} else if (adCampaign.spending > 0) {
				if ((adCampaign.preg === pref) && (girls === adCampaign.preg)) {
					payBonus();
					t.push(`Its advertising for`);
					if (adCampaign.preg === 1) {
						t.push(`pregnant`);
					} else if (adCampaign.preg === -1) {
						t.push(`flat-bellied`);
					}
					t.push(`女孩们符合大多数顾客的偏好，而 ${building} 里的女孩也与广告相符。`);
					t.push(reputation(1));
				} else if ((adCampaign.preg === pref) && (girls !== adCampaign.preg)) {
					t.push(`Its advertising for`);
					if (adCampaign.preg === 1) {
						t.push(`pregnant`);
					} else if (adCampaign.preg === -1) {
						t.push(`flat-bellied`);
					}
					t.push(`女孩们符合大多数顾客的偏好，但 ${building} 里的女孩却不符合。`);
					t.push(reputation(-1));
				} else if ((girls === pref) && (girls !== adCampaign.preg)) {
					t.push(`这`);
					if (girls === 1) {
						t.push(`pregnant`);
					} else if (girls === -1) {
						t.push(`flat-bellied`);
					}
					t.push(`${building} 里的女孩与广告不符，但既然 ${building} 里的女孩符合大多数顾客对`);
					if (pref === 1) {
						t.push(`fecund`);
					} else if (pref === -1) {
						t.push(`flat-bellied`);
					}
					t.push(`girls,`);
					t.push(reputation(0));
				} else if (girls !== pref) {
					t.push(`有些顾客被劝退了，因为`);
					if (girls === 1) {
						t.push(`pregnant`);
					} else if (girls === -1) {
						t.push(`flat-bellied`);
					}
					t.push(`那里的女孩不符合他们对……的偏好`);
					if (pref === 1) {
						t.push(`fecund`);
					} else if (pref === -1) {
						t.push(`flat-bellied`);
					}
					t.push(`girls.`);
					t.push(reputation(-1));
				}
			} else {
				if (girls === pref) {
					t.push(`这`);
					if (girls === 1) {
						t.push(`pregnant`);
					} else if (girls === -1) {
						t.push(`flat-bellied`);
					}
					t.push(`在${building}中的女孩最符合大多数顾客的偏好`);
					if (pref === 1) {
						t.push(`fecund`);
					} else if (pref === -1) {
						t.push(`flat-bellied`);
					}
					t.push(`girls.`);
					t.push(reputation(1));
				} else {
					t.push(`有些顾客被劝退了，因为`);
					if (girls === 1) {
						t.push(`pregnant`);
					} else if (girls === -1) {
						t.push(`flat-bellied`);
					}
					t.push(`那里的女孩不符合他们对……的偏好`);
					if (pref === 1) {
						t.push(`fecund`);
					} else if (pref === -1) {
						t.push(`flat-bellied`);
					}
					t.push(`girls.`);
					t.push(reputation(-1));
				}
			}
		}
		App.Events.addNode(frag, t, "div");
		return frag;
	}

	/** @returns {DocumentFragment} */
	function modded() {
		const frag = new DocumentFragment();
		let t = [];
		const pref = App.Ads.Categories.mods.classifyLocalPreference();
		let girls = adMgr.slavesMajority(App.Ads.Categories.mods);
		if (V.debugMode === 1) {
			t.push(App.UI.DOM.makeElement("div", `女孩：${girls}，偏好：${pref}，广告：${adCampaign.modded}`));
		}

		// Ads
		if (adCampaign.spending > 0) {
			if (adCampaign.modded === 1) {
				t.push(App.UI.DOM.makeElement("div", `它的广告以身上布满穿孔和纹身的女孩为特色。`));
			} else if (adCampaign.modded === -1) {
				t.push(App.UI.DOM.makeElement("div", `它的广告里都是没有穿孔和纹身的女孩。`));
			} else {
				t.push(App.UI.DOM.makeElement("div", `它的广告里有纹身打孔的女孩，也有没纹身打孔的女孩。`));
			}
		}

		// Preferences
		if (pref === 1) {
			t.push(`大多数顾客更喜欢经过大幅改造的女孩。`);
		} else if (pref === -1) {
			t.push(`大多数顾客偏好自然女孩。`);
		} else {
			let variety = adMgr.varietyBonus(App.Ads.Categories.mods);
			if (variety === 1) {
				payBonus();
				t.push(
					`这 ${building} offers`,
					App.UI.DOM.makeElement("span", `both`, (building === "brothel") ? "yellowgreen" : "green"),
					`一批经过重度改造的奴隶，以及一些身体更自然的奴隶。`
				);
			}
			t.push(`大多数顾客对改造奴隶或天然奴隶都没有偏好。`);
		}

		// Girls
		if (girls === 1) {
			t.push(`${building}里的大多数奴隶都穿了很多环并纹了身。`);
		} else if (girls === -1) {
			t.push(`在${building}中，大多数奴隶都拥有天然、未经改造的身体。`);
		} else {
			t.push(`${building} 中的一些女孩有穿孔或纹身，有些两者都没有，还有些两者都有。`);
		}

		// Results
		if (pref === 0) { /* customers don't care*/
		} else if (adCampaign.spending > 0) {
			if ((adCampaign.modded === pref) && (girls === adCampaign.modded)) {
				payBonus();
				t.push(`Its advertising for`);
				if (adCampaign.modded === 1) {
					t.push(`heavily modified`);
				} else if (adCampaign.modded === -1) {
					t.push(`natural bodied`);
				}
				t.push(`女孩符合大多数顾客的偏好，且其中的女孩 ${building} matched its advertisements.`);
				t.push(reputation(1));
			} else if ((adCampaign.modded === pref) && (girls !== adCampaign.modded)) {
				t.push(`Its advertising for`);
				if (adCampaign.modded === 1) {
					t.push(`heavily modified`);
				} else if (adCampaign.modded === -1) {
					t.push(`natural bodied`);
				}
				t.push(`女孩符合大多数顾客的偏好，但那些 ${building} did not.`);
				t.push(reputation(-1));
			} else if ((girls === pref) && (girls !== adCampaign.modded)) {
				t.push(`这`);
				if (girls === 1) {
					t.push(`heavily modified`);
				} else if (girls === -1) {
					t.push(`natural bodied`);
				}
				t.push(`girls in the ${building} 与广告不符，但既然这里的女孩 ${building} matched most customers preferences for`);
				if (pref === 1) {
					t.push(`heavily modded`);
				} else if (pref === -1) {
					t.push(`natural bodied`);
				}
				t.push(`girls,`);
				t.push(reputation(0));
			} else if (girls !== pref) {
				t.push(`Some customers were put off since the`);
				if (girls === 1) {
					t.push(`heavily modified`);
				} else if (girls === -1) {
					t.push(`natural bodied`);
				}
				t.push(`girls there did not match their preferences for`);
				if (pref === 1) {
					t.push(`heavily modded`);
				} else if (pref === -1) {
					t.push(`natural bodied`);
				}
				t.push(`girls.`);
				t.push(reputation(-1));
			}
		} else {
			if (girls === pref) {
				t.push(`这`);
				if (girls === 1) {
					t.push(`heavily modified`);
				} else if (girls === -1) {
					t.push(`natural bodied`);
				}
				t.push(`girls in the ${building} match most customers' preferences for`);
				if (pref === 1) {
					t.push(`heavily modded`);
				} else if (pref === -1) {
					t.push(`natural unmodded`);
				}
				t.push(`girls.`);
				t.push(reputation(1));
			} else {
				t.push(`Some customers were put off since the`);
				if (girls === 1) {
					t.push(`heavily modified`);
				} else if (girls === -1) {
					t.push(`natural bodied`);
				}
				t.push(`girls there did not match their preferences for`);
				if (pref === 1) {
					t.push(`heavily modded`);
				} else if (pref === -1) {
					t.push(`natural bodied`);
				}
				t.push(`girls.`);
				t.push(reputation(-1));
			}
		}
		App.Events.addNode(frag, t, "div");
		return frag;
	}

	/** @returns {DocumentFragment} */
	function implanted() {
		const frag = new DocumentFragment();
		let t = [];
		const pref = App.Ads.Categories.assetOrigin.classifyLocalPreference();
		let girls = adMgr.slavesMajority(App.Ads.Categories.assetOrigin);
		if (V.debugMode === 1) {
			t.push(App.UI.DOM.makeElement("div", `Girls: ${girls}, Pref: ${pref}, Ads: ${adCampaign.implanted}`));
		}

		// Ads
		if (adCampaign.spending > 0) {
			if (adCampaign.implanted === 1) {
				t.push(App.UI.DOM.makeElement("div", `其广告以经过植入物增强或手术改善的女孩为特色。`));
			} else if (adCampaign.implanted === -1) {
				t.push(App.UI.DOM.makeElement("div", `其广告展示的都是身材完全天然的姑娘。`));
			} else {
				t.push(App.UI.DOM.makeElement("div", `其广告中既有经过手术改善和植入的姑娘，也有完全天然的姑娘。`));
			}
		}

		// Preferences
		if (pref === 1) {
			t.push(`大多数顾客更喜欢大量植入和经过手术强化的姑娘。`);
		} else if (pref === -1) {
			t.push(`大多数顾客更喜欢完全天然的姑娘。`);
		} else {
			let variety = adMgr.varietyBonus(App.Ads.Categories.assetOrigin);
			if (variety === 1) {
				payBonus();
				t.push(
					`这 ${building} offers`,
					App.UI.DOM.makeElement("span", `both`, (building === "brothel") ? "yellowgreen" : "green"),
					`完全天然的姑娘，以及通过手术手段改善容貌的奴隶。`
				);
			}
			t.push(`大多数顾客对纯天然女孩或经过手术强化和植入的女孩都没有偏好。`);
		}

		// Girls
		if (girls === 1) {
			t.push(`Most of the slaves in the ${building} 经过了大量植入或手术强化。`);
		} else if (girls === -1) {
			t.push(`Most of the slaves in the ${building} have naturally pure bodies.`);
		} else {
			t.push(`The slaves in the ${building} vary in body modification.`);
		}

		// Results
		if (pref === 0) { /* customers don't care*/
		} else if (adCampaign.spending > 0) {
			if ((adCampaign.implanted === pref) && (girls === adCampaign.implanted)) {
				payBonus();
				t.push(`Its advertising for`);
				if (adCampaign.implanted === 1) {
					t.push(`implanted or surgically improved`);
				} else if (adCampaign.implanted === -1) {
					t.push(`naturally pure`);
				}
				t.push(`女孩符合大多数顾客的偏好，且其中的女孩 ${building} matched its advertisements.`);
				t.push(reputation(1));
			} else if ((adCampaign.implanted === pref) && (girls !== adCampaign.implanted)) {
				t.push(`Its advertising for`);
				if (adCampaign.implanted === 1) {
					t.push(`implanted or surgically improved`);
				} else if (adCampaign.implanted === -1) {
					t.push(`naturally pure`);
				}
				t.push(`女孩符合大多数顾客的偏好，但那些 ${building} did not.`);
				t.push(reputation(-1));
			} else if ((girls === pref) && (girls !== adCampaign.implanted)) {
				t.push(`这`);
				if (girls === 1) {
					t.push(`implanted or surgically improved`);
				} else if (girls === -1) {
					t.push(`naturally pure`);
				}
				t.push(`girls in the ${building} 与广告不符，但既然这里的女孩 ${building} matched most customers preferences for`);
				if (pref === 1) {
					t.push(`implanted or surgically improved`);
				} else if (pref === -1) {
					t.push(`naturally pure`);
				}
				t.push(`girls,`);
				t.push(reputation(0));
			} else if (girls !== pref) {
				t.push(`Some customers were put off since the`);
				if (girls === 1) {
					t.push(`implanted or surgically improved`);
				} else if (girls === -1) {
					t.push(`naturally pure`);
				}
				t.push(`girls there did not match their preferences for`);
				if (pref === 1) {
					t.push(`implanted or surgically improved`);
				} else if (pref === -1) {
					t.push(`naturally pure`);
				}
				t.push(`girls.`);
				t.push(reputation(-1));
			}
		} else {
			if (girls === pref) {
				t.push(`这`);
				if (girls === 1) {
					t.push(`implanted or surgically improved`);
				} else if (girls === -1) {
					t.push(`naturally pure`);
				}
				t.push(`girls in the ${building} match most customers' preferences for`);
				if (pref === 1) {
					t.push(`implanted or surgically improved`);
				} else if (pref === -1) {
					t.push(`natural unmodded`);
				}
				t.push(`girls.`);
				t.push(reputation(1));
			} else {
				t.push(`Some customers were put off since the`);
				if (girls === 1) {
					t.push(`implanted or surgically improved`);
				} else if (girls === -1) {
					t.push(`naturally pure`);
				}
				t.push(`girls there did not match their preferences for`);
				if (pref === 1) {
					t.push(`implanted or surgically improved`);
				} else if (pref === -1) {
					t.push(`naturally pure`);
				}
				t.push(`girls.`);
				t.push(reputation(-1));
			}
		}
		App.Events.addNode(frag, t, "div");
		return frag;
	}

	/** @returns {DocumentFragment} */
	function XX() {
		const frag = new DocumentFragment();
		let t = [];
		const pref = App.Ads.Categories.genitalia.classifyLocalPreference();
		let girls = adMgr.slavesMajority(App.Ads.Categories.genitalia);
		if (V.debugMode === 1) {
			t.push(App.UI.DOM.makeElement("div", `Girls: ${girls}, Pref: ${pref}, Ads: ${adCampaign.XX}`));
		}
		if (V.seeDicks !== 0) {
			// Ads
			if (adCampaign.spending > 0) {
				if (adCampaign.XX === 1) {
					t.push(App.UI.DOM.makeElement("div", `其广告以拥有女性生殖器的女孩为特色。`));
				} else if (adCampaign.XX === -1) {
					t.push(App.UI.DOM.makeElement("div", `其广告以拥有男性生殖器的女孩为特色。`));
				} else {
					t.push(App.UI.DOM.makeElement("div", `其广告以同时拥有男性和女性生殖器的各类女孩为特色。`));
				}
			}

			// Preferences
			if (pref === 1) {
				t.push(`大多数顾客偏好有阴道的女孩。`);
			} else if (pref === -1) {
				t.push(`大多数顾客偏好有阴茎的女孩。`);
			} else {
				let variety = adMgr.varietyBonus(App.Ads.Categories.genitalia);
				if (variety === 1) {
					payBonus();
					t.push(
						`这 ${building} offers a`,
						App.UI.DOM.makeElement("span", `mix`, (building === "brothel") ? "yellowgreen" : "green"),
						`of`
					);
					if (building === "brothel") {
						t.push(`whores`);
					} else {
						t.push(`sluts`);
					}
					t.push(`能迎合对生殖器的各种喜好。`);
				}
				t.push(`大多数顾客对有阴茎或有阴道的女孩都没有偏好。`);
			}

			// Girls
			if (girls === 1) {
				t.push(`${building}里的大多数奴隶拥有女性生殖器。`);
			} else if (girls === -1) {
				t.push(`${building}里的大多数奴隶拥有男性生殖器。`);
			} else {
				t.push(`${building}里的奴隶生殖器各不相同。`);
			}

			// Results
			if (pref === 0) { /* customers don't care*/
			} else if (adCampaign.spending > 0) {
				if ((adCampaign.XX === pref) && (girls === adCampaign.XX)) {
					payBonus();
					t.push(`它面向女孩的广告`);
					if (adCampaign.XX === 1) {
						t.push(`with pussies`);
					} else if (adCampaign.XX === -1) {
						t.push(`with dicks`);
					}
					t.push(`如广告所说，符合大多数顾客的偏好。`);
					t.push(reputation(1));
				} else if ((adCampaign.XX === pref) && (girls !== adCampaign.XX)) {
					t.push(`它面向女孩的广告`);
					if (adCampaign.XX === 1) {
						t.push(`with pussies`);
					} else if (adCampaign.XX === -1) {
						t.push(`with dicks`);
					}
					t.push(`符合大多数顾客的喜好，但${building}里的女孩并不如宣传的那样。`);
					t.push(reputation(-1));
				} else if ((girls === pref) && (girls !== adCampaign.XX)) {
					t.push(`The girls`);
					if (girls === 1) {
						t.push(`with pussies`);
					} else if (girls === -1) {
						t.push(`with dicks`);
					}
					t.push(`${building}里的情况与广告不符，但由于${building}里的女孩符合大多数顾客对女孩的偏好`);
					if (pref === 1) {
						t.push(`with pussies,`);
					} else if (pref === -1) {
						t.push(`with dicks,`);
					}
					t.push(reputation(0));
				} else if (girls !== pref) {
					t.push(`有些顾客因为姑娘们而失去了兴趣`);
					if (girls === 1) {
						t.push(`with female genitalia`);
					} else if (girls === -1) {
						t.push(`with male genitalia`);
					}
					t.push(`不符合他们对女孩的偏好`);
					if (pref === 1) {
						t.push(`with pussies.`);
					} else if (pref === -1) {
						t.push(`with dicks.`);
					}
					t.push(reputation(-1));
				}
			} else {
				if (girls === pref) {
					t.push(`在${building}里的女孩符合大多数顾客对女孩的偏好`);
					if (girls === 1) {
						t.push(`with female genitalia.`);
					} else if (girls === -1) {
						t.push(`with male genitalia.`);
					}
					t.push(reputation(1));
				} else {
					t.push(`有些顾客因为姑娘们而失去了兴趣`);
					if (girls === 1) {
						t.push(`with female genitalia`);
					} else if (girls === -1) {
						t.push(`with male genitalia`);
					}
					t.push(`不符合他们对女孩的偏好`);
					if (pref === 1) {
						t.push(`with pussies.`);
					} else if (pref === -1) {
						t.push(`with dicks.`);
					}
					t.push(reputation(-1));
				}
			}
		}
		App.Events.addNode(frag, t, "div");
		return frag;
	}

	/** @returns {DocumentFragment} */
	function age() {
		const frag = new DocumentFragment();
		let t = [];
		const pref = App.Ads.Categories.age.classifyLocalPreference();
		let girls = adMgr.slavesMajority(App.Ads.Categories.age);
		if (V.debugMode === 1) {
			t.push(App.UI.DOM.makeElement("div", `女孩：${girls}，偏好：${pref}，广告：${adCampaign.age}`));
		}

		// Ads
		if (adCampaign.spending > 0) {
			switch (adCampaign.age) {
				case 1:
					t.push(App.UI.DOM.makeElement("div", `它的广告以成熟奴隶为卖点。`));
					break;
				case -1:
					t.push(App.UI.DOM.makeElement("div", `它的广告以年轻奴隶为卖点。`));
					break;
				case -2:
					t.push(App.UI.DOM.makeElement("div", `它的广告以少女为特色。`));
					break;
				case -3:
					t.push(App.UI.DOM.makeElement("div", `它的广告以萝莉为特色。`));
					break;
				default:
					t.push(App.UI.DOM.makeElement("div", `它的广告中出现了各种年龄的奴隶。`));
					break;
			}
		}

		// Preferences
		if (pref === 1) {
			t.push(`大多数顾客偏好成熟女孩。`);
		} else if (pref === -1) {
			t.push(`大多数顾客偏好年轻女孩。`);
		} else {
			let variety = adMgr.varietyBonus(App.Ads.Categories.age);
			if (variety === 1) {
				payBonus();
				t.push(
					`${building}提供女孩`,
					App.UI.DOM.makeElement("span", `both`, (building === "brothel") ? "yellowgreen" : "green"),
					`young and mature.`
				);
			}
			t.push(`大多数顾客对成熟女孩或年轻女孩都没有偏好。`);
		}

		// Girls
		if (girls === -1) {
			t.push(`${building} 的大多数奴隶都很年轻。`);
		} else if (girls === 1) {
			t.push(`${building} 的大多数奴隶都已成年。`);
		} else {
			t.push(`${building} 中的奴隶年龄各异。`);
		}

		// Results
		if (pref === 0) { /* customers don't care*/
		} else if (adCampaign.spending > 0) {
			if ((adCampaign.age === pref) && (girls === adCampaign.age)) {
				payBonus();
				t.push(`其广告符合大多数顾客的年龄偏好，且其中的女孩 ${building} 与广告中所说的年龄相符。`);
				t.push(reputation(1));
			} else if ((adCampaign.age === pref) && (girls !== adCampaign.age)) {
				t.push(`其广告符合大多数顾客的年龄偏好，但那里的女孩 ${building} are not as advertised.`);
				t.push(reputation(-1));
			} else if ((girls === pref) && (girls !== adCampaign.age)) {
				t.push(`The ages of girls in the ${building} 与广告中所说的年龄不符，但由于那里的女孩 ${building} matched most customers age preferences,`);
				t.push(reputation(0));
			} else if (girls !== pref) {
				t.push(`一些顾客感到不满，因为那里女孩的年龄不符合他们的偏好。`);
				t.push(reputation(-1));
			}
		} else {
			if (girls === pref) {
				t.push(`The girls in the ${building} 符合大多数顾客的年龄偏好。`);
				t.push(reputation(1));
			} else {
				t.push(`一些顾客感到不满，因为那里女孩的年龄不符合他们的偏好。`);
				t.push(reputation(-1));
			}
		}
		App.Events.addNode(frag, t, "div");
		return frag;
	}

	/** @returns {DocumentFragment} */
	function final() {
		const frag = new DocumentFragment();
		let t = [];
		if (adMgr.overallVarietyBonus()) {
			if (!preview) {
				/** @type {"brothelAds"|"clubAds"} */
				const cashID = `${building}Ads`;
				if (building === "brothel") {
					const adsIncome = DL * random(40, 60);
					V.facility[building].adsIncome += adsIncome;
					cashX(adsIncome, cashID);
				} else if (building === "club") {
					repX(DL * random(10, 15), cashID);
				}
			}
			t.push(
				`There is a`,
				App.UI.DOM.makeElement("span", `perfect variety`, [(building === "brothel") ? "yellowgreen" : "green", "bold"]),
				`of slave`
			);
			if (building === "brothel") {
				t.push(`whores`);
			} else if (building === "club") {
				t.push(`sluts`);
			}
			t.push(`working in the ${building}.`);
		} else {
			if (building === "club") {
				t.push(App.UI.DOM.makeElement("div", `${capFirstChar(V.clubName)} 提供的种类不足以满足所有访客。`));
			}
		}
		App.Events.addNode(frag, t, "div");
		return frag;
	}

	/**
	 * @param {1|0|-1} change
	 * @returns {DocumentFragment}
	 */
	function reputation(change) {
		const minBonus = 50;
		const maxBonus = 150;
		const frag = new DocumentFragment();
		let t = [];
		if (change > 0) {
			if (preview) {
				t.push(`The current campaign would <span class="green">increase</span> your reputation.`);
			} else {
				repX(random(minBonus, maxBonus), building);
				t.push(`你的 <span class="green">reputation</span> 因此略有上升。`);
			}
		} else if (change < 0) {
			if (preview) {
				t.push(`The current campaign would <span class="red">lower</span> your reputation.`);
			} else {
				repX(forceNeg(random(minBonus, maxBonus)), building);
				t.push(`你的 <span class="red">reputation</span> 因此略有下降。`);
			}
		} else if (change === 0) {
			if (preview) {
				t.push(`你的声誉不会受到影响。`);
			} else {
				t.push(`你的声誉未受影响。`);
			}
		}
		App.Events.addNode(frag, t, "div");
		return frag;
	}

	/**
	 * @param {keyof App.Ads.Categories} category
	 * @returns {HTMLDivElement}
	 */
	function links(category) {
		const linkArray = [];

		/**
		 * @param {string} name
		 * @param {string} variable
		 * @param {number} value
		 * @returns {HTMLUListElement}
		 */
		function radioLink(name, variable, value) {
			if (V[variable] !== value) {
				linkArray.push(
					App.UI.DOM.link(
						name,
						() => {
							V[variable] = value;
							App.UI.reload();
						}
					)
				);
			} else {
				linkArray.push(
					App.UI.DOM.disabledLink(name, ["Selected"])
				);
			}
			return App.UI.DOM.generateLinksStrip(linkArray);
		}

		switch (category) {
			case "stacked":
				radioLink("Stacked", `${building}AdsStacked`, 1);
				radioLink("Slim", `${building}AdsStacked`, -1);
				radioLink("Variety", `${building}AdsStacked`, 0);
				break;
			case "preg":
				radioLink("Gravid", `${building}AdsPreg`, 1);
				radioLink("None", `${building}AdsPreg`, -1);
				radioLink("Variety", `${building}AdsPreg`, 0);
				break;
			case "modded":
				radioLink("Modded", `${building}AdsModded`, 1);
				radioLink("Unmodded", `${building}AdsModded`, -1);
				radioLink("Variety", `${building}AdsModded`, 0);
				break;
			case "implanted":
				radioLink("Implants", `${building}AdsImplanted`, 1);
				radioLink("All natural", `${building}AdsImplanted`, -1);
				radioLink("Variety", `${building}AdsImplanted`, 0);
				break;
			case "XX":
				radioLink("Pussies", `${building}AdsXX`, 1);
				radioLink("Dicks", `${building}AdsXX`, -1);
				radioLink("Variety", `${building}AdsXX`, 0);
				break;
			case "age":
				radioLink("MILF", `${building}AdsOld`, 1);
				radioLink("Young", `${building}AdsOld`, -1);
				if (V.minimumSlaveAge < 18) {
					radioLink("Teen", `${building}AdsOld`, -2);
				}
				if (V.minimumSlaveAge < 13) {
					radioLink("Loli", `${building}AdsOld`, -3);
				}
				radioLink("Variety", `${building}AdsOld`, 0);
				break;
			default:
				console.log(`You done fucked up. Building "${building}" in category "${字符串(category)}"`);
		}
		return App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray));
	}
};
