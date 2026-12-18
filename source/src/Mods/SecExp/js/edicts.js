App.Mods.SecExp.edicts = function() {
	function genMenu(name, detail) {
		const t = new DocumentFragment();
		if (detail.implement.find(s => s.conditional) || detail.repeal && detail.repeal.find(s => s.conditional)) {
			App.UI.DOM.appendNewElement("span", t, `${name}: `, detail.tag || "bold");
			for (let i = 0; i < detail.implement.length; i++) {
				let current;
				if (detail.implement[i].conditional) {
					current = detail.implement[i];
				} else if (detail.repeal) {
					current = detail.repeal[i];
				}
				if (current) {
					if (current.text) {
						if (detail.implement.filter(s => s.conditional).length > 1) {
							App.UI.DOM.appendNewElement("div", t);
						}
						t.append(`${capFirstChar(current.text)} `);
					}
					if (V.SecExp.core.authority >= 1000 && current.set) {
						t.append(App.UI.DOM.makeElement("span",
							App.UI.DOM.link(`${detail.implement[i].conditional ? "Implement" : "Repeal"}`,
								() => {
									if (detail.implement[i].conditional) {
										cashX(-5000, "edicts");
										App.Mods.SecExp.authorityX(-1000);
									}
									current.set();
									App.UI.reload();
								},
							)
							, (detail.implement[i].conditional ? "green" : "yellow")
						));
						App.UI.DOM.appendNewElement("div", t);
						if (detail.implement[i].conditional && detail.implement[i].note) {
							App.UI.DOM.appendNewElement("div", t, `${detail.implement[i].note}`, ["note", "indent"]);
						}
					}
				}
			}
		}
		return t;
	}

	function Society() {
		const weaponsStatus = function() {
			switch (V.SecExp.edicts.weaponsLaw) {
				case 3: return "对武器没有限制";
				case 2: return "非重型、非爆炸性武器是合法的";
				case 1: return "非自动、非大口径武器是合法的";
				case 0: return "居民无法买卖和持有武器";
			}
		};
		const data = new Map([
			["Alternative rent payment", {
				repeal: [
					{
						text: "你正允许市民用杂役奴隶而非现金来支付房租。",
						conditional: V.SecExp.edicts.alternativeRents === 1,
						set: function() {
							V.SecExp.edicts.alternativeRents = 0;
						},
					}
				],
				implement: [
					{
						text: "允许公民在愿意的情况下用杂役奴隶而非现金来支付房租。",
						conditional: V.SecExp.edicts.alternativeRents === 0,
						set: function() {
							V.SecExp.edicts.alternativeRents = 1;
						},
						note: "会降低租金，但每周会提供少量苦力奴隶。"
					}
				]
			}],
			["Enslavement rights", {
				repeal: [
					{
						text: "你是唯一有权判定一个人是否为奴隶的权威。",
						conditional: V.SecExp.edicts.enslavementRights === 1,
						set: function() {
							V.SecExp.edicts.enslavementRights = 0;
						},
					}
				],
				implement: [
					{
						text: "拱城所有者将是唯一有权宣布某人是否被奴役的权威。",
						conditional: V.SecExp.edicts.enslavementRights === 0,
						set: function() {
							V.SecExp.edicts.enslavementRights = 1;
						},
						note: "每周将提供现金，代价是少量权威受损。市民转化为奴隶的流量越高，收入就越高。"
					}
				]
			}],
			["Private Data marketization", {
				repeal: [
					{
						text: "你在把公民的私人数据卖给出价最高的人。",
						conditional: V.SecExp.buildings.secHub && V.SecExp.edicts.sellData === 1,
						set: function() {
							V.SecExp.edicts.sellData = 0;
						},
					}
				],
				implement: [
					{
						text: "允许出售市民的私人数据。",
						conditional: V.SecExp.buildings.secHub && V.SecExp.edicts.sellData === 0 && (Object.values(V.SecExp.buildings.secHub.upgrades.security).reduce((a, b) => a + b) > 0 || Object.values(V.SecExp.buildings.secHub.upgrades.crime).reduce((a, b) => a + b) > 0 || Object.values(V.SecExp.buildings.secHub.upgrades.intel).reduce((a, b) => a + b) > 0),
						set: function() {
							V.SecExp.edicts.sellData = 1;
						},
						note: "将产生取决于安保总部已安装升级数量的收入，但每周会消耗少量权威。"
					}
				]
			}],
			["Propaganda Campaign Boost", {
				repeal: [
					{
						text: "你正强迫居民阅读关于拱城的精选教育材料。",
						conditional: V.SecExp.buildings.propHub && V.SecExp.edicts.propCampaignBoost === 1,
						set: function() {
							V.SecExp.edicts.propCampaignBoost = 0;
						},
					}
				],
				implement: [
					{
						text: "强制居民阅读关于生态建筑群的精选教育材料。",
						conditional: V.SecExp.buildings.propHub && V.SecExp.edicts.propCampaignBoost === 0,
						set: function() {
							V.SecExp.edicts.propCampaignBoost = 1;
						},
						note: "将提高宣传活动的效果，但会产生维护费用。"
					}
				]
			}],
			["为新企业提供法律援助", {
				repeal: [
					{
						text: "新企业可以依靠你处理法律费用和法律问题。",
						conditional: V.SecExp.buildings.transportHub && V.SecExp.edicts.tradeLegalAid === 1,
						set: function() {
							V.SecExp.edicts.tradeLegalAid = 0;
						},
					}
				],
				implement: [
					{
						text: "支持拱城内的新企业，帮它们承担法律费用并解决法律问题。",
						conditional: V.SecExp.buildings.transportHub && V.SecExp.edicts.tradeLegalAid === 0,
						set: function() {
							V.SecExp.edicts.tradeLegalAid = 1;
						},
						note: "将增加贸易，但会产生维护费用。"
					}
				]
			}],
			["Trade tariffs", {
				repeal: [
					{
						text: "所有在你的生态建筑中转的货物都必须缴纳中转费。",
						conditional: V.SecExp.buildings.transportHub && V.SecExp.edicts.taxTrade === 1,
						set: function() {
							V.SecExp.edicts.taxTrade = 0;
						},
					}
				],
				implement: [
					{
						text: "所有在你的生态建筑中转运的货物都必须缴纳转运费。",
						conditional: V.SecExp.buildings.transportHub && V.SecExp.edicts.taxTrade === 0,
						set: function() {
							V.SecExp.edicts.taxTrade = 1;
						},
						note: "将根据贸易等级提供收入，但会对贸易产生负面影响。"
					}
				]
			}],
			["Slave mistreatment watch", {
				tag: ["bold", "lime"],
				repeal: [
					{
						text: "奴隶在遭受虐待时可以使用一项特殊安保服务。",
						conditional: FutureSocieties.isActive('FSPaternalist') && V.SecExp.edicts.slaveWatch === 1,
						set: function() {
							V.SecExp.edicts.slaveWatch = 0;
						},
					}
				],
				implement: [
					{
						text: "奴隶在遭受虐待时可以使用一项特殊的安全服务。",
						conditional: FutureSocieties.isActive('FSPaternalist') && V.SecExp.edicts.slaveWatch === 0,
						set: function() {
							V.SecExp.edicts.slaveWatch = 1;
						},
						note: "将有助于推进家长主义，但会产生维护费用。"
					}
				]
			}],
			["Religious activities subsidy", {
				tag: ["bold", "lime"],
				repeal: [
					{
						text: "你正按照官方教义为宗教活动提供经济支持。",
						conditional: V.arcologies[0].FSChattelReligionist >= 40 && V.SecExp.edicts.subsidyChurch === 1,
						set: function() {
							V.SecExp.edicts.subsidyChurch = 0;
						},
					}
				],
				implement: [
					{
						text: "将为遵循官方教义的宗教活动提供经济支持。",
						conditional: V.arcologies[0].FSChattelReligionist >= 40 && V.SecExp.edicts.subsidyChurch === 0,
						set: function() {
							V.SecExp.edicts.subsidyChurch = 1;
						},
						note: "每周将提供权威，但会产生维护费用。"
					}
				]
			}],
			["Immigration limits", {
				repeal: [
					{
						text: "你对生态建筑每周能接纳的人数设定了严格上限。",
						conditional: V.SecExp.edicts.limitImmigration === 1,
						set: function() {
							V.SecExp.edicts.limitImmigration = 0;
						},
					}
				],
				implement: [
					{
						text: "对生态建筑每周接收的人数设定限制。",
						conditional: V.SecExp.edicts.limitImmigration === 0,
						set: function() {
							V.SecExp.edicts.openBorders = 0;
							V.SecExp.edicts.limitImmigration = 1;
						},
						note: "将减少迁入生态建筑的人数并加强安保。"
					}
				]
			}],
			["Open borders", {
				repeal: [
					{
						text: "你大幅降低了成为公民的要求。",
						conditional: V.SecExp.edicts.openBorders === 1,
						set: function() {
							V.SecExp.edicts.openBorders = 0;
						},
					}
				],
				implement: [
					{
						text: "成为公民的要求低得多。",
						conditional: V.SecExp.edicts.openBorders === 0,
						set: function() {
							V.SecExp.edicts.openBorders = 1;
							V.SecExp.edicts.limitImmigration = 0;
						},
						note: "将增加迁入方舟城的人口，但会增加犯罪。"
					}
				]
			}],

			[`Weapons Law; ${weaponsStatus()}`, {
				implement: [
					{
						text: "将生态城内允许使用的武器范围设为非重型、非爆炸性。",
						conditional: V.SecExp.edicts.weaponsLaw === 3,
						set: function() {
							V.SecExp.edicts.weaponsLaw = 2;
						},
						note: "将略微提高繁荣度，但每周会消耗少量权威，并会让叛乱者拥有相当不错的武装。"
					},
					{
						text: "允许生态建筑内的居民在生态建筑范围内买卖和持有任何类型的武器。",
						conditional: V.SecExp.edicts.weaponsLaw === 2,
						set: function() {
							V.SecExp.edicts.weaponsLaw = 3;
						},
						note: "将略微提高繁荣度，并每周提供少量声望，但叛乱者将装备精良。"
					},
					{
						text: "将拱城内允许使用的武器范围设置为非自动、非大口径。",
						conditional: V.SecExp.edicts.weaponsLaw === 2,
						set: function() {
							V.SecExp.edicts.weaponsLaw = 1;
						},
						note: "每周将消耗一些权威，但叛乱者的武装会很差。"
					},
					{
						text: "将生态城内允许使用的武器范围设为非重型、非爆炸性。",
						conditional: V.SecExp.edicts.weaponsLaw === 1,
						set: function() {
							V.SecExp.edicts.weaponsLaw = 2;
						},
						note: "将略微提高繁荣度，但每周会消耗少量权威，并会让叛乱者拥有相当不错的武装。"
					},
					{
						text: "禁止居民在拱形都市内购买、出售和持有武器。",
						conditional: V.SecExp.edicts.weaponsLaw === 1 && V.arcologies[0].FSAntebellumRevivalistLaw2 !== 1,
						set: function() {
							V.SecExp.edicts.weaponsLaw = 0;
						},
						note: "每周将消耗中等数量的权威，但叛乱的武装会非常简陋。"
					},
					{
						conditional: V.SecExp.edicts.weaponsLaw === 1 && V.arcologies[0].FSAntebellumRevivalistLaw2 === 1,
						note: "你已在法律上保障公民持有武器的权利。要颁布这项法令，你必须先撤销该权利。"
					},
					{
						text: "将拱城内允许使用的武器范围设置为非自动、非大口径。",
						conditional: V.SecExp.edicts.weaponsLaw === 0,
						set: function() {
							V.SecExp.edicts.weaponsLaw = 1;
						},
						note: "每周将消耗一些权威，但叛乱者的武装会很差。"
					}
				]
			}],
			["Legionaries traditions", {
				tag: ["bold", "lime"],
				repeal: [
					{
						text: "你正按照罗马职业军队的传统，为你的新兵资助专门训练。",
						conditional: V.FSAnnounced && V.SecExp.edicts.defense.legionTradition === 1,
						set: function() {
							V.SecExp.edicts.defense.legionTradition = 0;
						},
					}
				],
				implement: [
					{
						text: "出资为你招募的新兵提供专门训练，把他们培养成罗马传统的职业人士。",
						conditional: V.FSAnnounced && V.SecExp.edicts.defense.militia >= 1 && V.arcologies[0].FSRomanRevivalist >= 40 && V.SecExp.edicts.defense.legionTradition === 0,
						set: function() {
							V.SecExp.edicts.defense.legionTradition = 1;
						},
						note: "会提高民兵单位的防御、士气和生命值，但会产生维护费用。"
					}
				]
			}],
			["Neo-Imperial traditions", {
				tag: ["bold", "lime"],
				repeal: [
					{
						text: `你正出资为新兵提供专门训练，把他们培养成一支专业的帝国军队，由训练有素且精挑细选的${V.mercenariesTitle}领导。`,
						conditional: V.FSAnnounced && V.SecExp.edicts.defense.imperialTradition === 1,
						set: function() {
							V.SecExp.edicts.defense.imperialTradition = 0;
						},
					}
				],
				implement: [
					{
						text: "资助新兵接受专业训练，将其打造成一支由你亲手挑选的帝国骑士率领的专业帝国军。",
						conditional: V.FSAnnounced && V.SecExp.edicts.defense.militia >= 1 && V.arcologies[0].FSNeoImperialist >= 40 && !V.SecExp.edicts.defense.imperialTradition,
						set: function() {
							V.SecExp.edicts.defense.imperialTradition = 1;
						},
						note: "将适度提升民兵单位的防御、生命值和士气，并提升雇佣兵的攻击、防御和士气，但会产生维护费用。"
					}
				]
			}],
			["Southron traditions", {
				tag: ["bold", "lime"],
				repeal: [
					{
						text: "你正在资助由公民组成的民兵接受专门训练，把他们打造成一支专业的南方军队",
						conditional: V.FSAnnounced && V.SecExp.edicts.defense.southronTradition === 1,
						set: function() {
							V.SecExp.edicts.defense.southronTradition = 0;
						},
					}
				],
				implement: [
					{
						text: "资助公民民兵接受专业训练，将其转变为专业化但仍由公民组成的南方军",
						conditional: V.FSAnnounced && V.SecExp.edicts.defense.militia >= 1 && V.arcologies[0].FSAntebellumRevivalist >= 40 && V.SecExp.edicts.defense.southronTradition === 0,
						set: function() {
							V.SecExp.edicts.defense.southronTradition = 1;
						},
						note: "将提高防御和士气，但会产生维护费用。南方民兵擅长防御，进攻时缺乏动力。"
					}
				]
			}],
			["Pharaonic traditions", {
				tag: ["bold", "lime"],
				repeal: [
					{
						text: "你正在资助新兵接受专门训练，把他们打造成一支配得上法老的军队。",
						conditional: V.SecExp.edicts.defense.pharaonTradition === 1,
						set: function() {
							V.SecExp.edicts.defense.pharaonTradition = 0;
						},
					}
				],
				implement: [
					{
						text: "资助你的新兵接受专门训练，把他们变成配得上法老的军队。",
						conditional: V.FSAnnounced && V.SecExp.edicts.defense.militia >= 1 && V.arcologies[0].FSEgyptianRevivalist >= 40 && V.SecExp.edicts.defense.pharaonTradition === 0,
						set: function() {
							V.SecExp.edicts.defense.pharaonTradition = 1;
						},
						note: "会提高民兵单位的攻击、防御和士气，但会产生维护费用。"
					}
				]
			}],
			["Eagle warriors traditions", {
				tag: ["bold", "lime"],
				repeal: [
					{
						text: "你正按照阿兹特克精英战士的传统，为你的雇佣兵资助专门训练。",
						conditional: V.SecExp.edicts.defense.eagleWarriors === 1,
						set: function() {
							V.SecExp.edicts.defense.eagleWarriors = 0;
						},
					}
				],
				implement: [
					{
						text: "资助你的雇佣兵接受专门训练，把他们变成阿兹特克传统的精锐部队。",
						conditional: V.FSAnnounced && V.mercenaries > 0 && V.arcologies[0].FSAztecRevivalist >= 40 && V.SecExp.edicts.defense.eagleWarriors === 0,
						set: function() {
							V.SecExp.edicts.defense.eagleWarriors = 1;
						},
						note: "会大幅提高攻击和士气，但会降低雇佣兵单位的防御，并产生维护费用。"
					}
				]
			}],
			["Ronin traditions", {
				tag: ["bold", "lime"],
				repeal: [
					{
						text: "你正在资助雇佣兵接受专门训练，遵循日本精英流浪武士的传统。",
						conditional: V.SecExp.edicts.defense.ronin === 1,
						set: function() {
							V.SecExp.edicts.defense.ronin = 0;
						},
					}
				],
				implement: [
					{
						text: "资助你的雇佣兵接受专门训练，把他们变成日本传统的浪人武士。",
						conditional: V.FSAnnounced && V.mercenaries > 0 && V.arcologies[0].FSEdoRevivalist >= 40 && V.SecExp.edicts.defense.ronin === 0,
						set: function() {
							V.SecExp.edicts.defense.ronin = 1;
						},
						note: "会提高雇佣兵单位的攻击、防御和士气，但会产生维护费用。"
					}
				]
			}],
			["Mamluks traditions", {
				tag: ["bold", "lime"],
				repeal: [
					{
						text: "你正在资助奴隶接受专门训练，遵循阿拉伯马穆鲁克奴隶兵的传统。",
						conditional: V.SecExp.edicts.defense.mamluks === 1,
						set: function() {
							V.SecExp.edicts.defense.mamluks = 0;
						},
					}
				],
				implement: [
					{
						text: "资助对奴隶的专门训练，将他们培养成阿拉伯传统的马穆鲁克奴隶士兵。",
						conditional: V.FSAnnounced && V.arcologies[0].FSArabianRevivalist >= 40 && V.SecExp.edicts.defense.mamluks === 0,
						set: function() {
							V.SecExp.edicts.defense.mamluks = 1;
						},
						note: "会提高奴隶单位的攻击、士气和生命值，但会产生维护费用。"
					}
				]
			}],
			["Sun Tzu Teachings", {
				tag: ["bold", "lime"],
				repeal: [
					{
						text: `你正出资为你的部队和军官提供专门训练，以遵循《孙子兵法》的教诲。`,
						conditional: V.SecExp.edicts.defense.sunTzu === 1,
						set: function() {
							V.SecExp.edicts.defense.sunTzu = 0;
						},
					}
				],
				implement: [
					{
						text: `资助你的部队和军官接受专业训练，使你的军队遵循《孙子兵法》的教导。`,
						conditional: V.FSAnnounced && V.arcologies[0].FSChineseRevivalist >= 40 && V.SecExp.edicts.defense.sunTzu === 0,
						set: function() {
							V.SecExp.edicts.defense.sunTzu = 1;
						},
						note: "会略微提高所有单位的攻击、防御和士气，但会产生维护费用。"
					}
				]
			}],
		]);

		const c = new DocumentFragment();
		const r = [];
		let showFS = 0;
		for (const [name, detail] of data) {
			if (["Immigration limits", "Open Borders"].includes(name) && !r.includes(name)) {
				App.UI.DOM.appendNewElement("h2", c, "Immigration");
				r.push(name);
			} else if (name === "Weapons Law" && !r.includes(name)) {
				App.UI.DOM.appendNewElement("h2", c, "Weapons");
				r.push(name);
			} else if (V.FSAnnounced && ["traditions", "Teachings"].includes(name) && !showFS) {
				App.UI.DOM.appendNewElement("h2", c, "Future Societies");
				showFS = 1;
			}
			App.UI.DOM.appendNewElement("p", c, genMenu(name, detail));
		}
		return c;
	}
	function Military() {
		const soliderWages = function() {
			switch (V.SecExp.edicts.defense.soldierWages) {
				case 0: return "below market rates";
				case 1: return "at market rates";
				case 2: return "above market rates";
			}
		};
		const militiaStatus = function() {
			switch (V.SecExp.edicts.defense.militia) {
				case 0: return "Not Founded";
				case 1: return "Disbanded";
				case 2: return "Volunteers only";
				case 3: return "Conscription";
				case 4: return "Obligatory military service";
				case 5: return "Militarized Society";
			}
		};
		const sfSupport = function() {
			const x = [];
			if (V.SecExp.edicts.SFSupportLevel === 0) {
				x.push("no support");
			} else {
				if (V.SecExp.edicts.SFSupportLevel >= 1) {
					x.push("为安全总部提供了先进设备");
				}
				if (V.SecExp.edicts.SFSupportLevel >= 2) {
					x.push("为安保总部人员提供的进阶训练");
				}
				if (V.SecExp.edicts.SFSupportLevel >= 3) {
					x.push("向安保部门分配部队");
				}
				if (V.SecExp.edicts.SFSupportLevel >= 4) {
					x.push("its full support");
				}
				if (V.SecExp.edicts.SFSupportLevel === 5) {
					x.push("协助安装了其定制网络的本地版本");
				}
			}
			return toSentence(x);
		};
		const capSF = capFirstChar(V.SF.Lower || "the Special Force");
		const data = new Map([
			[`士兵的工资为 ${soliderWages()}`, {
				implement: [
					{
						text: "支付给生态建筑士兵的工资将与市场水平持平。",
						conditional: V.SecExp.edicts.defense.soldierWages === 0,
						set: function() {
							V.SecExp.edicts.defense.soldierWages = 1;
						},
						note: "将提高所有单位的维持费用，并将忠诚度推至平均水平。"
					},
					{
						text: "支付给生态建筑士兵的工资将低于市场水平。",
						conditional: V.SecExp.edicts.defense.soldierWages === 1,
						set: function() {
							V.SecExp.edicts.defense.soldierWages = 0;
						},
						note: "将降低所有单位的维持费用，并将忠诚度推至较低水平。"
					},
					{
						text: "支付给生态建筑士兵的工资将高于市场水平。",
						conditional: V.SecExp.edicts.defense.soldierWages === 1,
						set: function() {
							V.SecExp.edicts.defense.soldierWages = 2;
						},
						note: "将提高所有单位的维持费用，并将忠诚度推至较高水平。"
					},
					{
						text: "支付给生态建筑士兵的工资将与市场水平持平。",
						conditional: V.SecExp.edicts.defense.soldierWages === 2,
						set: function() {
							V.SecExp.edicts.defense.soldierWages = 1;
						},
						note: "将降低所有单位的维持费用，并将忠诚度推至平均水平。"
					}
				]
			}],
			["Slave Officers", {
				repeal: [
					{
						text: "你信任的奴隶被允许领导拱城的防御部队。",
						conditional: V.SecExp.edicts.defense.slavesOfficers === 1,
						set: function() {
							V.SecExp.edicts.defense.slavesOfficers = 0;
						},
					}
				],
				implement: [
					{
						text: "允许你信任的奴隶领导生态建筑的防御部队。",
						conditional: V.SecExp.edicts.defense.slavesOfficers === 0,
						set: function() {
							V.SecExp.edicts.defense.slavesOfficers = 1;
						},
						note: "将允许你的保镖和首席女奴率领部队参战，但每周会消耗少量权威。"
					}
				]
			}],
			["Mercenary subsidy", {
				repeal: [
					{
						text: "愿意移民到你的生态建筑中的雇佣兵将获得租金折扣。",
						conditional: V.SecExp.edicts.defense.discountMercenaries === 1,
						set: function() {
							V.SecExp.edicts.defense.discountMercenaries = 0;
						},
					}
				],
				implement: [
					{
						text: "愿意移民到你的生态建筑中的雇佣兵将获得租金折扣。",
						conditional: V.mercenaries > 0 && V.SecExp.edicts.defense.discountMercenaries === 0,
						set: function() {
							V.SecExp.edicts.defense.discountMercenaries = 1;
						},
						note: "将略微降低租金，但会增加可用雇佣兵的数量。"
					}
				]
			}],
			[`Militia Status (${militiaStatus()})`, {
				implement: [
					{
						text: `为组建生态建筑的公民军打下基础。`,
						conditional: V.SecExp.edicts.defense.militia === 0,
						set: function() {
							V.SecExp.edicts.defense.militia = 2;
						},
						note: "将允许招募和训练公民。"
					},
					{
						text: `disband the militia.`,
						conditional: V.SecExp.edicts.defense.militia > 1,
						set: function() {
							V.SecExp.edicts.defense.militia = 1;
						}
					},
					{
						text: `恢复民兵，但仅限志愿者。`,
						conditional: V.SecExp.edicts.defense.militia === 1,
						set: function() {
							V.SecExp.edicts.defense.militia = 2;
						},
					},
					{
						text: `民兵只接受志愿者。`,
						conditional: V.SecExp.edicts.defense.militia > 2,
						set: function() {
							V.SecExp.edicts.defense.militia = 2;
						},
						note: `将缓慢补充民兵兵力，且上限为总市民人口的${num(App.Mods.SecExp.militiaCap(2)*100)}%。`
					},
					{
						text: `确保每位公民都必须接受民兵训练，并在需要时为你生态建筑效力。`,
						conditional: V.SecExp.edicts.defense.militia === 2,
						set: function() {
							V.SecExp.edicts.defense.militia = 3;
						},
						note: `会以中等速度补充民兵人力，上限为公民总人口的${num(App.Mods.SecExp.militiaCap(3)*100)}%，但权威消耗很高。`
					},
					{
						text: `确保每位公民都必须登记并在民兵队中服役。`,
						conditional: V.SecExp.edicts.defense.militia === 3,
						set: function() {
							V.SecExp.edicts.defense.militia = 4;
						},
						note: `会快速补充民兵人力，上限为公民总人口的${num(App.Mods.SecExp.militiaCap(4)*100)}%，但权威消耗非常高。`
					},
					{
						text: `确保每位成年公民都必须接受训练并参与生态建筑的防御。`,
						conditional: V.SecExp.edicts.defense.militia === 4,
						set: function() {
							V.SecExp.edicts.defense.militia = 5;
						},
						note: `会非常迅速地补充民兵人力，并将上限设为总公民人口的 ${num(App.Mods.SecExp.militiaCap(5)*100)}%，但权威成本极高`
					},
				]
			}],
			["Military exemption", {
				repeal: [
					{
						text: "你允许市民通过每周缴费来免除兵役。",
						conditional: V.SecExp.edicts.defense.militaryExemption === 1,
						set: function() {
							V.SecExp.edicts.defense.militaryExemption = 0;
						},
					}
				],
				implement: [
					{
						text: "允许公民通过每周缴费来免除兵役。",
						conditional: V.SecExp.edicts.defense.militia >= 3 && V.SecExp.edicts.defense.militaryExemption === 1,
						set: function() {
							V.SecExp.edicts.defense.militaryExemption = 1;
						},
						note: "将减缓兵力补充速度，但每周提供现金。招募法越严格，利润越高。"
					}
				]
			}],
			["Revised minimum requirements", {
				tag: ["bold", "lime"],
				repeal: [
					{
						text: "你允许通常不被接受范围内的市民加入民兵。",
						conditional: V.SecExp.edicts.defense.lowerRequirements === 1,
						set: function() {
							V.SecExp.edicts.defense.lowerRequirements = 0;
						},
					}
				],
				implement: [
					{
						text: "将允许超出通常接受范围的公民加入民兵。",
						conditional: V.SecExp.edicts.defense.militia >= 3 && V.arcologies[0].FSHedonisticDecadence >= 40 && V.SecExp.edicts.defense.lowerRequirements === 0,
						set: function() {
							V.SecExp.edicts.defense.lowerRequirements = 1;
						},
						note: "会略微降低民兵单位的防御和生命值，但会提高人力补充速度。"
					}
				]
			}],
			["民兵中不得有非人类", {
				tag: ["bold", "lime"],
				repeal: [
					{
						text: "禁止次等人加入民兵。",
						conditional: V.SecExp.edicts.defense.noSubhumansInArmy === 1,
						set: function() {
							V.SecExp.edicts.defense.noSubhumansInArmy = 0;
						},
					}
				],
				implement: [
					{
						text: "阻止次等人加入民兵。",
						conditional: V.SecExp.edicts.defense.militia >= 3 && V.arcologies[0].FSSubjugationist >= 40 && V.SecExp.edicts.defense.noSubhumansInArmy === 0,
						set: function() {
							V.SecExp.edicts.defense.noSubhumansInArmy = 1;
						},
						note: "将有助于推进种族征服，但会略微减缓人力补充。"
					}
				]
			}],
			["怀孕免除兵役", {
				tag: ["bold", "lime"],
				repeal: [
					{
						text: "怀孕的公民被允许并鼓励免服兵役。",
						conditional: V.SecExp.edicts.defense.pregExemption === 1,
						set: function() {
							V.SecExp.edicts.defense.pregExemption = 0;
						},
					}
				],
				implement: [
					{
						text: "怀孕的公民将被允许并鼓励免服兵役。",
						conditional: V.SecExp.edicts.defense.militia >= 3 && V.arcologies[0].FSRepopulationFocus >= 40 && V.SecExp.edicts.defense.militia >= 3 && V.SecExp.edicts.defense.pregExemption === 0,
						set: function() {
							V.SecExp.edicts.defense.pregExemption = 1;
						},
						note: "将有助于推进人口繁衍重点，但会略微减缓人力补充。"
					}
				]
			}],
			["Special militia privileges", {
				repeal: [
					{
						text: "加入民兵的公民免缴租金。",
						conditional: V.SecExp.edicts.defense.privilege.militiaSoldier === 1,
						set: function() {
							V.SecExp.edicts.defense.privilege.militiaSoldier = 0;
						},
					}
				],
				implement: [
					{
						text: "将允许加入民兵的公民免缴租金。",
						conditional: V.SecExp.edicts.defense.militia >= 1 && V.SecExp.edicts.defense.privilege.militiaSoldier === 0,
						set: function() {
							V.SecExp.edicts.defense.privilege.militiaSoldier = 1;
						},
						note: "将提高民兵单位的忠诚度，但会降低租金。"
					}
				]
			}],
			["Special slaves privileges", {
				repeal: [
					{
						text: "进入军队的奴隶被允许拥有物质财产。",
						conditional: V.SecExp.edicts.defense.privilege.slaveSoldier === 1,
						set: function() {
							V.SecExp.edicts.defense.privilege.slaveSoldier = 0;
						},
					}
				],
				implement: [
					{
						text: "将允许被征召入伍的奴隶拥有物质财产。",
						conditional: V.SecExp.edicts.defense.privilege.slaveSoldier === 0,
						set: function() {
							V.SecExp.edicts.defense.privilege.slaveSoldier = 1;
						},
						note: "将提高奴隶单位的忠诚度，但每周会消耗权威。"
					}
				]
			}],
			["Special mercenary privileges", {
				repeal: [
					{
						text: "签约雇佣兵可以领取战斗所获战利品的一部分。",
						conditional: V.SecExp.edicts.defense.privilege.mercSoldier === 1,
						set: function() {
							V.SecExp.edicts.defense.privilege.mercSoldier = 0;
						},
					}
				],
				implement: [
					{
						text: "将允许签约雇佣兵索取战斗所得战利品的一部分。",
						conditional: V.mercenaries > 0 && V.SecExp.edicts.defense.privilege.mercSoldier === 0,
						set: function() {
							V.SecExp.edicts.defense.privilege.mercSoldier = 1;
						},
						note: "将提高雇佣兵单位的忠诚度，但会减少从战斗中获得的金币和苦役奴隶。"
					}
				]
			}],
			["Slave martial schools", {
				tag: ["bold", "lime"],
				repeal: [
					{
						text: "专门学校正在训练奴隶学习武术和保镖技能。",
						conditional: V.SecExp.edicts.defense.martialSchool === 1,
						set: function() {
							V.SecExp.edicts.defense.martialSchool = 0;
						},
					}
				],
				implement: [
					{
						text: "将设立专门学校，训练奴隶学习武术和保镖技能。",
						conditional: V.arcologies[0].FSPhysicalIdealist >= 40 && V.SecExp.edicts.defense.martialSchool === 0,
						set: function() {
							V.SecExp.edicts.defense.martialSchool = 1;
						},
						note: "将略微提高奴隶单位的士气，但会产生维护费用。"
					}
				]
			}],
			["Elite officers", {
				tag: ["bold", "lime"],
				repeal: [
					{
						text: "官员仅从社会精英中招募。",
						conditional: V.SecExp.edicts.defense.eliteOfficers === 1,
						set: function() {
							V.SecExp.edicts.defense.eliteOfficers = 0;
						},
					}
				],
				implement: [
					{
						text: "军官将只从社会精英中招募。",
						conditional: V.arcologies[0].FSRestart >= 40 && V.SecExp.edicts.defense.eliteOfficers === 0,
						set: function() {
							V.SecExp.edicts.defense.eliteOfficers = 1;
						},
						note: "将有助于推进优生学，并为民兵单位提供少量士气加成，但会给奴隶单位带来少量士气惩罚。"
					}
				]
			}],
			["Live targets drills", {
				tag: ["bold", "lime"],
				repeal: [
					{
						text: "不听话的奴隶被用作射击场的活靶子。",
						conditional: V.SecExp.edicts.defense.liveTargets === 1,
						set: function() {
							V.SecExp.edicts.defense.liveTargets = 0;
						},
					}
				],
				implement: [
					{
						text: "不听话的奴隶将被用作射击场的活靶子。",
						conditional: V.arcologies[0].FSDegradationist >= 40 && V.SecExp.edicts.defense.liveTargets === 0,
						set: function() {
							V.SecExp.edicts.defense.liveTargets = 1;
						},
						note: "有助于推进堕落主义，并为单位提供少量经验，但会使奴隶人口缓慢下降。"
					}
				]
			}],
			[`SF Assistance; ${sfSupport()}`, {
				repeal: [
					{
						conditional: V.SF.Toggle && V.SF.Active >= 1 && V.SecExp.edicts.SFSupportLevel > 0,
						set: function() {
							V.SecExp.edicts.SFSupportLevel--;
						},
					}
				],
				implement: [
					{
						text: `${capSF} 将为安全总部提供先进装备。`,
						conditional: V.SF.Toggle && V.SF.Active >= 1 && V.SecExp.edicts.SFSupportLevel === 0 && App.Mods.SecExp.Check.reqMenials() > 5,
						set: function() {
							V.SecExp.edicts.SFSupportLevel = 1;
						},
						note: "将使安保总部所需人员减少5人，但会产生维护费用。"
					},
					{
						text: `${capSF}将为安保总部人员提供高级培训。`,
						conditional: V.SF.Toggle && V.SF.Active >= 1 && V.SecExp.edicts.SFSupportLevel === 1 && V.SF.Squad.Firebase >= 4 && App.Mods.SecExp.Check.reqMenials() > 5,
						set: function() {
							V.SecExp.edicts.SFSupportLevel = 2;
						},
						note: "将使安保总部所需人员再减少 5 人，但会产生额外维护费用。"
					},
					{
						text: `${capSF}将向安保部门提供部队。`,
						conditional: V.SF.Toggle && V.SF.Active >= 1 && V.SecExp.edicts.SFSupportLevel === 2 && V.SF.Squad.Firebase >= 6 && App.Mods.SecExp.Check.reqMenials() > 5,
						set: function() {
							V.SecExp.edicts.SFSupportLevel = 3;
						},
						note: "将使安保总部所需人员再减少 5 人，但会产生额外维护费用。"
					},
					{
						text: `${capSF} 将全力支持安全部门。`,
						conditional: V.SF.Toggle && V.SF.Active >= 1 && V.SecExp.edicts.SFSupportLevel === 3 && V.SF.Squad.Firebase >= 6 && App.Mods.SecExp.Check.reqMenials() > 5,
						set: function() {
							V.SecExp.edicts.SFSupportLevel = 4;
						},
						note: "将使安保总部所需人员再减少 5 人，但会产生额外维护费用。"
					},
					{
						text: `${capSF} 将协助安保部门安装他们定制网络的本地版本。`,
						conditional: V.SF.Toggle && V.SF.Active >= 1 && V.SecExp.edicts.SFSupportLevel === 4 && V.SF.Squad.Firebase === 10 && App.Mods.SecExp.Check.reqMenials() > 5,
						set: function() {
							V.SecExp.edicts.SFSupportLevel = 5;
						},
						note: "将使安保总部所需人员再减少 5 人，但会产生额外维护费用。"
					},
				]
			}],
		]);

		const c = new DocumentFragment();
		const r = [];
		for (const [name, detail] of data) {
			if (V.SF.Toggle && V.SF.Active >= 1 && name === "SF Assistance" && !r.includes(name)) {
				App.UI.DOM.appendNewElement("h1", c, "Special Force:", ["underline"]);
				r.push(name);
			}
			App.UI.DOM.appendNewElement("p", c, genMenu(name, detail));
		}
		return c;
	}

	const count = (x) => V.SecExp[x].victories + V.SecExp[x].losses;
	const node = new DocumentFragment();
	App.UI.DOM.appendNewElement("h1", node, `Edicts`);
	App.UI.DOM.appendNewElement("div", node, `通过任何法令都会消耗${cashFormat(5000)}和一些权威。随着生态建筑的发展，会有更多法令可用。`, ["note"]);
	const tabBar = new App.UI.Tabs.TabBar("SecExpEdicts");
	tabBar.addTab("社会", "社会", Society());
	if (count("battles") > 0 || count("rebellions") > 0 || V.mercenaries > 0) {
		tabBar.addTab("Military", "Military", Military());
	}
	if (V.SecExp.core.authority < 1000) {
		App.UI.DOM.appendNewElement("div", node, "Not enough Authority.", ["red", "note"]);
	}
	node.append(tabBar.render());
	return node;
};
