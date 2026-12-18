/**
 * The black market passage
 * A great place to get illegal and often problematic items
 * @returns {DocumentFragment}
 */
App.UI.blackMarket = function() {
	const node = new DocumentFragment();

	// App.UI.DOM.appendNewElement("h1", node, `The Black Market`);

	const {
		He,
		he, his
	} = getPronouns(S.Bodyguard ? S.Bodyguard : {pronoun: App.Data.Pronouns.Kind.neutral});

	const {
		his: hisP
	} = getPronouns(V.PC);

	let r = [];

	r.push(`你登上你的垂直起降飞行器，前往那个极其排他且相当有利可图的黑市的当前位置，心里很清楚这趟旅程可能比预期长得多；这个市场经常迁移，以摆脱它不可避免地招来的不必要关注。这比贿赂当局要容易得多，尤其是随着旧世界的衰落，他们的要求已变得多么离谱。一个粗声粗气的保镖迎接你，他已经完全清楚你是谁，以及你获准进入。“检查你的武器——里面不允许携带枪械。`);
	if (S.Bodyguard) {
		r.push(`${He}可以留着${his}的刀刃，"他朝${S.Bodyguard.slaveName}示意，"但记住：如果你给我们惹麻烦，你就别想完整地回家`);
		if (getLimbCount(S.Bodyguard, 105) > 0) {
			r.push(`件。哦，还有一件事。”他`);
			if (getArmCount(S.Bodyguard, 5) + getArmCount(S.Bodyguard, 6) > 0) {
				r.push(`轻敲${his}明显是仿生的手臂。`);
			} else {
				r.push(`指着${his}明显是仿生的腿。`);
			}
			r.push(`"禁用 ${his} 武器系统。我知道 ${he} 有什么能耐。"`);
		} else {
			r.push(`piece."`);
		}
	}
	App.Events.addParagraph(node, r);
	r = [];

	App.Events.addParagraph(node, [`一旦进入，你便能尽情沉浸在集市的景象与声音之中。各种各样的商品都可以购买，从可能已是同类中最后一只的异域生物，到各种新旧致命武器，甚至还有早已失传的奢侈品。尽管这里安保严密，但你的钱包仍可能在这里轻易被掏空。`]);

	const options = new App.UI.OptionsGroup();
	App.UI.Player.refreshmentChoice(options, true);
	r.push(`可供选择的茶点相当丰富，你随时可以把订单从${V.PC.refreshment}换成别的新花样。`);
	/*
	if (!V.PC.refreshment.includes("fertility") && (V.PC.ovaries === 1 || V.PC.mpreg === 1)) {
		if (V.PC.refreshmentType === 4) {
			r.push(
				`尤其是一些注射剂引起了你的注意，它们声称是阿片类药物的精炼提取物，经过基因改造，既能规避海洛因使用的不良反应，又不牺牲其娱乐价值。它们被称为`,
				App.UI.DOM.link(
					"Fertility Booster",
					() => {
						V.PC.refreshmentType = 4;
						V.PC.refreshment = "fertility booster";
						App.UI.reload();
					},
					[],
					"",
					""
				),
				`在黑市上，因为有传言说它们可能有提高生育力的副作用。`
			);
		} else {
			r.push(
				`你注意到一种高度数饮料，据标签所称，它是在特定条件下将具有精神活性的植物浸泡在酒精中制成。`,
				App.UI.DOM.link(
					"Fertility Syrup",
					() => {
						V.PC.refreshmentType = 1;
						V.PC.refreshment = "fertility syrup";
						App.UI.reload();
					},
					[],
					"",
					""
				),
				`是一个带有暗示性的说法，无疑是一种营销手段。`
			);
		}
	};
	*/
	r.push(options.render());
	App.Events.addParagraph(node, r);
	r = [];

	if (V.consumerDrugs === 0 && V.dispensary === 1 && V.PC.skill.medicine < 100) {
		r = [];
		const drugsCash = 50000;
		App.UI.DOM.appendNewElement("div", node, `还有五花八门的服务；黑客只需${(cashFormat(drugsCash))}，就能帮你注册到通常专供医疗专业人员的消费级药物设计。`);
		if (V.cash >= drugsCash) {
			App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
				"将它们添加到药物制造机",
				() => {
					cashX(-drugsCash, "capEx");
					V.consumerDrugs = 1;
					App.UI.reload();
				}
			));
		} else {
			r.push(`<span class="cash dec">${(cashFormat(50000))}</span>目前超出了你的价格范围。`);
		}
	}

	/*
	if (FutureSocieties.isActive('FSPaternalist')) {
		//<br><br>
		r.push(`一支来自被禁的湿件CPU项目的科学家队伍在此出售他们剩余的货物。`);
		//[[Browse CPUs|Slave Markets][V.market.slaveMarket = "wetware", V.slavesSeen += 1]] |
		if (V.cash > minimumFive) {
			//[[(x5)|Bulk Slave Intro][V.market.slaveMarket = "wetware", V.market.introType = "bulk", V.market.numSlaves = 5]] |
		}
		if (V.cash > minimumTen) {
			//[[(x10)|Bulk Slave Intro][V.market.slaveMarket = "wetware", V.market.introType = "bulk", V.market.numSlaves = 10]] |
		}
	}
	*/

	// <br><br>

	App.Events.addParagraph(node, [`然而，主要吸引力是建筑后方显眼的舞台，那里拍卖最令人垂涎且不太合法的奴隶。被奴役的名人、被绑架的王室成员、军阀的女儿，以及各种在大多数城邦被禁止出售的奴隶，经常出现在如饥似渴的人群面前。不过，亲自买下这些女孩通常不值得额外风险和价格。`]); // TODO: This could use a variety of scenes for who is currently at auction, possibly even with slave purchase

	App.Events.addParagraph(node, [`在所有奇观之中，最吸引你目光的是一个看起来不太可靠的摊位，以及一位看起来更不可靠的商人——他正招手示意你过去。“像您这样显赫的生态建筑所有者在这里闲逛，只可能是在找一样东西：能给 ${hisP} 奴隶增添情趣的新奇刺激法子！我这儿有直接从实验室来的最火辣的研究和技术，等着您来细细挑选，还有一些直接出自研究实验室的‘最火辣’技术，如果您明白我的意思的话。”他在柜台后面挪动着身子，抽出一叠文件。`]);

	App.UI.DOM.appendNewElement("div", node, `"现在说到合法、相对无聊的部分，我有以下这些可提供："`);

	if (V.thisWeeksFSWares !== 0 && V.thisWeeksFSWares.length > 0) {
		for (const ware of V.thisWeeksFSWares) {
			switch (ware) {
				case "GenderRadicalistResearch":
					if (V.seePreg !== 0 && V.arcologies[0].FSGenderRadicalistResearch === 0) {
						if (V.organFarmUpgrade > 0) {
							const buttPennies = 75000;
							if (V.cash >= buttPennies) {
								App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
									"购买用于肛交怀孕的图纸",
									() => {
										cashX(-buttPennies, "capEx");
										V.arcologies[0].FSGenderRadicalistResearch = 1;
										V.merchantFSWares.deleteAll("GenderRadicalistResearch");
										App.UI.reload();
									},
									[],
									"",
									`${cashFormat(buttPennies)}.`
								));
							} else {
								r.push(`你无法负担购买<span class="cash dec">${(cashFormat(buttPennies))}</span>用于肛交怀孕方案的标价。"没有折扣。没有讨价还价。不提价格。要么接受，要么离开。"`);
							}
						} else {
							r.push(`你缺乏生长器官所需的设施，因此目前肛交怀孕的设计图还无法实现。`);
						}
					} else if (V.seePreg === 0) {
						r.push(`你对这项基于怀孕的研究毫无兴趣。`);
					} else {
						r.push(`你已经拥有设计用于促进肛交怀孕的工具。`);
						V.merchantFSWares.deleteAll("GenderRadicalistResearch");
					}
					break;
				case "SlaveProfessionalismResearch":
					if (V.arcologies[0].FSSlaveProfessionalismResearch === 0) {
						if (V.dispensary === 1) {
							const intCash = 90000;
							if (V.cash >= intCash) {
								App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
									"购买经证实的智力提升化合物的配方",
									() => {
										cashX(-intCash, "capEx");
										V.arcologies[0].FSSlaveProfessionalismResearch = 1;
										V.merchantFSWares.deleteAll("SlaveProfessionalismResearch");
										App.UI.reload();
									},
									[],
									"",
									`${(cashFormat(intCash))}.`
								));
							} else {
								r.push(`你付不起这种经证实能提升智力的化合物的要价 <span class="cash dec">${(cashFormat(intCash))}</span>。“用这种化合物泡出的茶能让人更聪明。可惜我不发免费样品，好让像你这样的人记住自己的钱落在哪里了。”`);
							}
						} else {
							r.push(`你缺乏生产这种复杂药物所需的设施，因此目前无法获得一种已验证可提升智力的化合物的配方。`);
						}
					} else {
						r.push(`你已经拥有一种益智茶的配方。`);
						V.merchantFSWares.deleteAll("SlaveProfessionalismResearch");
					}
					break;
				case "TransformationFetishistResearch":
					if (V.arcologies[0].FSTransformationFetishistResearch === 0) {
						if (V.ImplantProductionUpgrade === 1) {
							const implantCash = 50000;
							if (V.cash >= implantCash) {
								App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
									"购买巨型植入物设计",
									() => {
										cashX(-implantCash, "capEx");
										V.arcologies[0].FSTransformationFetishistResearch = 1;
										V.merchantFSWares.deleteAll("TransformationFetishistResearch");
										App.UI.reload();
									},
									[],
									"",
									`${(cashFormat(implantCash))}.`
								));
							} else {
								r.push(`你无法负担 <span class="cash dec">${(cashFormat(implantCash))}</span> 这个荒谬巨大的植入物设计的标价。"对你这样平胸的人来说，没有假乳房真是太可惜了。被如此糟糕的 ${(V.PC.title === 1) ? "Master" : "Mistress"} 所奴役，一定很悲哀。"`);
							}
						} else {
							r.push(`你缺乏生产这种水准植入物所需的设施，因此目前无法获得荒谬巨大的植入物设计。`);
						}
					} else {
						r.push(`你已经拥有超大植入物的设计。`);
						V.merchantFSWares.deleteAll("TransformationFetishistResearch");
					}
					break;
				case "AssetExpansionistResearch":
					if (V.arcologies[0].FSAssetExpansionistResearch === 0) {
						if (V.dispensary === 1) {
							const growthCash = 50000;
							if (V.cash >= growthCash) {
								App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
									"购买超强效生长药物的配方",
									() => {
										cashX(-growthCash, "capEx");
										V.arcologies[0].FSAssetExpansionistResearch = 1;
										V.merchantFSWares.deleteAll("AssetExpansionistResearch");
										App.UI.reload();
									},
									[],
									"",
									`Costs ${cashFormat(growthCash)}`
								));
							} else {
								r.push(`你买不起<span class="cash dec">${(cashFormat(growthCash))}</span>的要价，那是效果极强的生长药物配方。“如果你连买东西的信用点都没有，还来这里干什么？”`);
							}
						} else {
							r.push(`你缺乏生产这种复杂程度药物所需的设施，因此目前无法获得这种效力强得离谱的植入体生长药物配方。`);
						}
					} else {
						r.push(`你已经拥有效力极强的生长药物配方。`);
						V.merchantFSWares.deleteAll("AssetExpansionistResearch");
					}
					break;
				case "SlimnessEnthusiastResearch":
					if (V.arcologies[0].FSSlimnessEnthusiastResearch === 0) {
						if (V.dispensary === 1) {
							const reverseGrowthCash = 75000;
							if (V.cash >= reverseGrowthCash) {
								App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
									"购买生长逆转药物的配方",
									() => {
										cashX(-reverseGrowthCash, "capEx");
										V.arcologies[0].FSSlimnessEnthusiastResearch = 1;
										V.merchantFSWares.deleteAll("SlimnessEnthusiastResearch");
										App.UI.reload();
									},
									[],
									"",
									`Costs ${cashFormat(reverseGrowthCash)}`
								));
							} else {
								r.push(`你付不起生长逆转药物配方的要价 <span class="cash dec">${cashFormat(reverseGrowthCash)}</span>。"`);
								if (V.PC.boobs >= 1000) {
									r.push(`看来你暂时得留着那对大胸了，`);
									if (V.PC.title === 0) {
										r.push(`头重脚轻的小姐。"`);
									} else {
										r.push(`Mr. Busty."`);
									}
								} else {
									r.push(`看来你不介意腰酸背痛。据我所知，这样膝盖就不那么容易酸了。"`);
								}
							}
						} else {
							r.push(`你缺乏生产这种复杂程度药物所需的设施，因此目前无法获得逆转生长的药物配方。`);
						}
					} else {
						r.push(`你已经拥有生长逆转药物的配方。`);
						V.merchantFSWares.deleteAll("SlimnessEnthusiastResearch");
					}
					break;
				case "YouthPreferentialistResearch":
					if (V.arcologies[0].FSYouthPreferentialistResearch === 0) {
						if (V.dispensary === 1) {
							const beautyCreamCash = 45000;
							if (V.cash >= beautyCreamCash) {
								App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
									"购买极有效抗衰老美容霜的配方",
									() => {
										cashX(-beautyCreamCash, "capEx");
										V.arcologies[0].FSYouthPreferentialistResearch = 1;
										V.merchantFSWares.deleteAll("YouthPreferentialistResearch");
										App.UI.reload();
									},
									[],
									"",
									`Costs ${cashFormat(beautyCreamCash)}`
								));
							} else {
								r.push(`你买不起极其有效的抗衰老美容霜，要价<span class="cash dec">${cashFormat(beautyCreamCash)}</span>。 "${(V.PC.visualAge > 40) ? `Those wrinkles don'在你身上看起来没那么糟，所以别'不必担心负担不起这个` : `Just tell them they look young, and, well, don't give them any mirrors. Probably should keep your money troubles from them, too`}."`);
							}
						} else {
							r.push(`You lack the facilities needed to produce drugs of this complexity, so extremely effective anti-aging beauty creams formulas are currently unobtainable.`);
						}
					} else {
						r.push(`你已经拥有极其有效的抗衰老美容霜的配方。`);
						V.merchantFSWares.deleteAll("YouthPreferentialistResearch");
					}
					break;
				case "HedonisticDecadenceResearch":
					if (V.arcologies[0].FSHedonisticDecadenceResearch === 0) {
						if (V.dispensary === 1) {
							const foodCash = 65000;
							if (V.cash >= foodCash) {
								r.push(App.UI.DOM.link(
									"购买高成瘾性固体奴隶食物的配方",
									() => {
										cashX(-foodCash, "capEx");
										V.arcologies[0].FSHedonisticDecadenceResearch = 1;
										V.merchantFSWares.deleteAll("HedonisticDecadenceResearch");
										App.UI.reload();
									},
									[],
									"",
									`${cashFormat(foodCash)}.`
								));
							} else {
								r.push(`你付不起以下物品的要价： <span class="cash dec">${cashFormat(foodCash)}</span> 用于高度成瘾的固体奴隶食物配方。 "我保证你在家里绝对复刻不出来，所以如果你想给你那哀求不止的奴隶应得的奖赏，现在就买吧！ 或者，你知道的，带钱回来。"`);
							}
						} else {
							r.push(`You lack the facilities needed to produce drugs of this complexity, so highly addictive solid slave food recipes are currently unobtainable.`);
						}
					} else {
						r.push(`你已经拥有高度成瘾性固体奴隶食物的配方。`);
						V.merchantFSWares.deleteAll("HedonisticDecadenceResearch");
					}
			}
			App.Events.addNode(node, r, "div");
			r = [];
		}
	} else {
		App.UI.DOM.appendNewElement("div", node, `你似乎已经拥有他所能提供的所有社会类蓝图。`);
	}
	if (V.cheatMode === 1) {
		App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
			"Refresh societal wares list",
			() => {
				V.thisWeeksFSWares = ["GenderRadicalistResearch", "SlaveProfessionalismResearch", "TransformationFetishistResearch", "AssetExpansionistResearch", "SlimnessEnthusiastResearch", "YouthPreferentialistResearch", "HedonisticDecadenceResearch"];
				App.UI.reload();
			}
		));
	}

	r.push(`他指了指摊位后面的一扇门。 "The good shit's back there`);
	if (V.thisWeeksIllegalWares !== 0) {
		if (V.thisWeeksIllegalWares.length > 1) {
			r.push(`— here's a list:`);
		} else if (V.thisWeeksIllegalWares.length === 1) {
			r.push(`— only one this week:`);
		}
	} else {
		r.push(r.pop() + `.`);
	}
	r.push(r.pop() + `"`);
	App.Events.addNode(node, r, "div");
	r = [];
	if (V.thisWeeksIllegalWares !== 0 && V.thisWeeksIllegalWares.length > 0) {
		for (const ware of V.thisWeeksIllegalWares) { // TODO: why do we loop at all, instead of just checking if it's in array.
			switch (ware) {
				case "childhoodFertilityInducedNCS": {
					const NCSCash = 135000;
					if (V.minimumSlaveAge <= 15) {
						r.push(App.UI.DOM.makeElement("div", `Childhood Fertility Induced NCS (诱导性幼态持续复合症，或称经生育力改造的X综合征).`, ["cyan"]));
						if (V.minimumSlaveAge > 8) {
							r.push(`Illegal information for the Childhood Fertility <span class="orange">Induced NCS</span> (genetic engineering and hormonal blend) research recipe.`);
							App.Events.addNode(node, r, "div");
							r = [];
							r.push(`"抱歉，即使我想，我也不能把这件产品卖给你," he says. "I have this technology, which if applied, would make slaves appear younger than the legal age of majority. I picked it up from an exotics dealer, who picked it up from some old world government research center. And yes, I know, this is a black market, and I would be happy to sell it to you, except, you see, too many of the wrong people know I have it, and while the knowledge isn'不违法，贩卖或使用它才是违法的。看我卖不卖这个给你，你'就会开始得到外表更年轻的奴隶，那些人会设法把我们俩都拉下水，而既然我'我不是生态建筑的主人，我很可能会沦落为奴隶，而我'm not interested in that. If only the laws were more open about who could have sex with who, I could sell this to anyone interested."`);
							r.push(`既然你的自由城邦所约定的最低年龄大于八岁，使用童年生育的研究配方会引来过多关注 <span class="orange">Induced NCS</span> (genetic engineering and hormonal blend).`);
							App.Events.addNode(node, r, "div");
							r = [];
						} else {
							if (V.geneticMappingUpgrade === 0) {
								r.push(`你缺乏使这种治疗对特定个体有效所需的设施。`);
							} else if (V.dispensaryUpgrade === 0) {
								r.push(`你缺少生产复杂基因改造治疗所需的设施。`);
							} else {
								if (V.arcologies[0].childhoodFertilityInducedNCSResearch === 0) {
									const match = (V.arcologies[0].FSYouthPreferentialist > 0) ? "以我对你这座生态建筑的了解，我想你会对结果感到满意的！" : "我'我不确定这对你的生态建筑是否合适'当下社会在此时此刻，但我相信你能从中找到乐趣。";
									if (V.pedoMode) {
										r.push(
											`"如果你喜欢性感的小玩偶，我是说生物体的`,
											App.UI.DOM.makeElement("span", "lolis", ["coral", "bold"]),
											`or`,
											App.UI.DOM.makeElement("span", "shotas", ["coral", "bold"]),
											`for life, then this is the one for you. I picked it up from an exotics dealer, who picked it up from some old world government research center.`,
											match,
											`Remember, though, no money back on this. Technology like this doesn't exist anywhere else, your younger slaves will stay that way forever, and your older ones will slowly begin to regress towards that nice mid-childhood state. If you want to build yourself a cadre of`,
											App.UI.DOM.makeElement("span", "preteen", ["coral", "bold"]),
											`供你自己或你的顾客享乐的尤物，那就现在购买吧！"`
										);
									} else {
										r.push(
											`"This might be a little too shady or perverted for you. But, if you want your slaves to last longer, you know, look younger for longer, well this treatment can help. However it comes at a price, this treatment will eventually turn your slave girls younger and younger looking, until the point you might not want to use them as sex slaves because they'会看起来像青少年甚至更年幼。我'我是认真的，接受这种治疗的奴隶最终会看起来像孩子！ They won'说实话，但这并不是永葆青春的源泉，而且说实话，也许这些都不太适合你。如果这样's the case, I guess you could just sell them once they get too young looking, and possibly for a higher price than if they looked older. It's, at best, for possibly more discerning or eclectic tastes then you might have. I picked it up from an exotics dealer, who picked it up from some old world government research center.`,
											match,
											`Remember, though, no money back on this. Technology like this doesn't exist anywhere else, your treated slaves will stay and become younger looking forever, and your older ones will slowly begin to regress towards a disturbingly young mid-childhood state. All those caveats aside, if this sounds like something you'd want, then buy now!"`
										);
									}
									if (V.cash >= NCSCash) {
										r.push(r.pop());
										App.Events.addNode(node, r, "div");
										r = [];
										App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
											"购买童年期生育诱导NCS",
											() => {
												cashX(-NCSCash, "capEx");
												V.arcologies[0].childhoodFertilityInducedNCSResearch = 1;
												V.merchantFSWares.deleteAll("childFertilityInducedSyndromeX");
												App.UI.reload();
											},
											[],
											"",
											`${(cashFormat(NCSCash))}.`
										));
									} else {
										r.push(`或者，你知道的，带钱回来。"`);
										App.Events.addNode(node, r, "div");
										r = [];
										r.push(`你付不起以下物品的要价： <span class="cash dec">${(cashFormat(NCSCash))}</span> for the Childhood Fertility <span class="orange">Induced NCS</span> (genetic engineering and hormonal blend) research recipe.`);
									}
								} else {
									r.push(`You already possess the Childhood Fertility <span class="orange">Induced NCS</span> (genetic engineering and hormonal blend) research recipe.`);
									V.merchantIllegalWares.deleteAll("childhoodFertilityInducedNCS");
								}
							}
						}
						if ((V.minimumSlaveAge <= 15 && V.minimumSlaveAge > 8) || (V.cash < NCSCash)) {
							r.push(
								`他注意到了你的兴趣，并让你查看这些信息`,
								App.UI.DOM.combineNodes(App.Encyclopedia.link("Childhood Fertility Induced NCS"), ".")
							);
							App.Events.addNode(node, r, "div");
							r = [];
							if (V.minimumSlaveAge <= 15 && V.minimumSlaveAge > 8) {
								V.merchantIllegalWares.deleteAll("childhoodFertilityInducedNCS");
							}
						}
					} else {
						r.push(`你对这种令人反感的研究毫无兴趣。`);
						V.merchantIllegalWares.deleteAll("childhoodFertilityInducedNCS");
					}
					break;
				}
				case "UterineRestraintMesh":
					if (V.UterineRestraintMesh === 0) {
						if (V.seePreg === 1) {
							if (V.ImplantProductionUpgrade === 1) {
								if (V.surgeryUpgrade === 1) {
									const uterineMeshCash = 20000;
									if (V.cash >= uterineMeshCash) {
										App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
											"购买支撑性子宫网片的蓝图",
											() => {
												cashX(-uterineMeshCash, "capEx");
												V.UterineRestraintMesh = 1;
												V.merchantIllegalWares.deleteAll("UterineRestraintMesh");
												App.UI.reload();
											},
											[],
											"",
											`${(cashFormat(uterineMeshCash))}.`
										));
									} else {
										r.push(`你付不起以下物品的要价： <span class="cash dec">${(cashFormat(uterineMeshCash))}</span> 用于支撑性子宫网片。`);
									}
									App.Events.addNode(node, r, "div");
									r = [];
									r.push(`"This is an interesting one... It's designed to prevent any sort of rupturing of the uterus, but, while that idea is great and all, it does jack shit to prevent leaks from elsewhere in the organ. The guy funding the research company was pissed when his slave bloated up like a cum-filled balloon and dropped dead, destroyed most of the development lab. Fortunately, he failed to ruin the best part of it — these blueprints. Now, you'大概在想这种东西有什么用，但我'我和不少工业化奴隶农场做过生意，他们发誓说它能迫使女孩怀上远超生理极限数量的孩子; well, up until their wombs crushed their organs, that is. I supposed it'd work with anything solid, really, if you enjoy sticking things up into slave girls."`);
								} else {
									r.push(App.UI.DOM.makeElement("span", "The autosurgery lacks the finesse needed to implant something of this complexity, so designs for a supportive uterine mesh are unusable until it is upgraded.", ["note"]));
								}
							} else {
								r.push(`You lack the facilities needed to produce implants of this complexity, so designs for a supportive uterine mesh are currently unobtainable.`);
							}
						} else {
							r.push(`你对支持怀孕的研究没有兴趣。`);
							V.merchantIllegalWares.deleteAll("UterineRestraintMesh");
						}
					} else {
						r.push(`你已经拥有支撑性子宫网片的蓝图。`);
						V.merchantIllegalWares.deleteAll("UterineRestraintMesh");
					}
					break;
				case "PGHack":
					if (V.PGHack === 0) {
						if (V.seePreg === 1) {
							if (V.ImplantProductionUpgrade === 1) {
								if (V.surgeryUpgrade === 1) {
									const broodHackCash = 20000;
									if (V.cash >= broodHackCash) {
										App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
											"购买关于母体植入体固件破解的文件",
											() => {
												cashX(-broodHackCash, "capEx");
												V.PGHack = 1;
												V.merchantIllegalWares.deleteAll("PGHack");
												App.UI.reload();
											},
											[],
											"",
											`${(cashFormat(broodHackCash))}.`
										));
									} else {
										r.push(`你付不起以下物品的要价： <span class="cash dec">${(cashFormat(broodHackCash))}</span> 用于母巢植入体固件数据。`);
									}
									App.Events.addNode(node, r, "div");
									r = [];
									r.push(`"I might have something for you, if you're interested. Some time ago a hacker manage to crack the firmware of the publicly available broodmother implant and found how to manipulate it through the radio channel normally used for monitoring. His goal was to take revenge on an arcology owner whose beloved concubine had this implant, but this plan failed as he couldn't hide his hacking attempt; to send something to the implant you need to be very close to it. In fact, you need a special actuator inserted up to the cervix, which just so happens to be included in this deal. It is very much advised to use it from within a surgical suite, in case of complications, such as the sudden activation of the birthing process. But anyway, the hack, if applied appropriately, can interfere with the original logic of the implant, forcing it to release more than one ovum every week. Originally, the hacker made it about a dozen, but after we tweaked his initial code, now it will be just two or three ova. You will get all the required data and schematics for the autosurgery upgrade, but you will need to make and install it on your own."`);
								} else {
									r.push(`自动手术设备缺少所需的执行器，因此无法应用母巢植入体破解套件。`);
								}
							} else {
								r.push(`你缺少生产如此复杂物品所需的设施，因此生产母巢植入体破解套件超出了你的能力范围。`);
							}
						} else {
							r.push(`你对涉及怀孕的研究没有兴趣。`);
							V.merchantIllegalWares.deleteAll("PGHack");
						}
					} else {
						r.push(`你已经拥有育母植入体破解方案。`);
						V.merchantIllegalWares.deleteAll("PGHack");
					}
					break;
				case "BlackmarketPregAdaptation":
					if (V.BlackmarketPregAdaptation === 0 && V.minimumSlaveAge <= 6) {
						if (V.seePreg === 1) {
							const incCash = 120000;
							if (V.cash >= incCash && !(V.arcologies[0].FSRepopulationFocus >= 60)) {
								App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
									"购买关于孵化器妊娠适配模块的文件",
									() => {
										cashX(-incCash, "capEx");
										V.BlackmarketPregAdaptation = 1;
										V.merchantIllegalWares.deleteAll("BlackmarketPregAdaptation");
										App.UI.reload();
									},
									[],
									"",
									`${(cashFormat(incCash))}.`
								));
							} else if (V.cash < incCash) {
								r.push(`你付不起以下物品的要价： <span class="cash dec">${(cashFormat(120000))}</span> 以获取关于孵化器妊娠适配模块的文件资料。`);
							}
							App.Events.addNode(node, r, "div");
							r = [];
							r.push(`"I'm not sure about this one, but you might still be interested. Let me just begin with a story... some time ago, there was a man with a very pregnant girl in tow. Not so unusual in these days, but what made it really stand out was the girl's age — 她那时不可能超过六岁！ And looked ready to birth full sized triplets, no less. To top it all off, she did not look stressed by it at all, which was just amazing, given her size. The man said that he invented some sort of subsystem for those modern incubators to prep the occupant's body in a special way, and that this girl was a test subject. I do not understand much about this technical stuff, but the documentation seems legit enough. If you like, I can sell it to you; 不过，无论是建造还是结果，都没有任何保证。"`);
							if (V.arcologies[0].FSRepopulationFocus >= 60) {
								App.Events.addParagraph(node, [`As a repopulationist society, you already have similar documentation in your possession. Buying this would be a waste of money.`]);
							} else if (V.incubator.capacity === 0 || V.dispensaryUpgrade < 1 || V.bellyImplants < 1) {
								App.Events.addParagraph(node, [`你缺乏制造如此复杂事物所需的设施，因此虽然你可以购买其文件，但目前还无法实际生产和安装该模块。`]);
							}
						} else {
							r.push(`你对涉及怀孕的研究没有兴趣。`);
							V.merchantIllegalWares.deleteAll("BlackmarketPregAdaptation");
						}
					} else if (V.incubator.capacity > 0) {
						if (App.Entity.facilities.incubator.upgrade('pregAdaptation') === 0 && V.minimumSlaveAge > 6) {
							r.push(`你对这种令人反感的提议毫无兴趣。`);
							V.merchantIllegalWares.deleteAll("BlackmarketPregAdaptation");
						} else {
							r.push(`你已经拥有孵化器妊娠适应模块。`);
							V.merchantIllegalWares.deleteAll("BlackmarketPregAdaptation");
						}
					}
					break;
				case "RapidCellGrowthFormula":
					if (V.geneticMappingUpgrade === 0) {
						r.push(`你缺乏使这种治疗对特定个体有效所需的设施。`);
					} else if (V.dispensaryUpgrade === 0) {
						r.push(`你缺少生产复杂基因改造治疗所需的设施。`);
					} else {
						if (V.RapidCellGrowthFormula === 0) {
							const slushFund = 70000;
							if (V.cash >= slushFund) {
								App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
									"购买增加弹性的注射配方",
									() => {
										cashX(-slushFund, "capEx");
										V.RapidCellGrowthFormula = 1;
										V.merchantIllegalWares.deleteAll("RapidCellGrowthFormula");
										App.UI.reload();
									},
									[],
									"",
									`Costs ${(cashFormat(slushFund))}`
								));
							} else {
								r.push(`你付不起以下物品的要价： <span class="cash dec">${(cashFormat(slushFund))}</span> for elasticity increasing injections.`);
							}
							App.Events.addNode(node, r, "div");
							r = [];
							r.push(`"These injections will loosen up any skin, muscle, organ or whatever living flesh you inject them into. I'm not entirely sure how they work, something about increased cell growth or something. Probably not the safest thing to use, what with it pretty much being cancer in a vial. From what I'已经聚集，它们最初是为与可填充的乳房植入物一起使用而开发的。一位富有的投资者从BE中得到了快感，并决定将他的梦想变为现实。效果也很好，只是这些乳房't shrink down when the implant was emptied. Yep, she was left with a big ol'一对松弛的乳房，在被拉伸了这么久之后。我的看法是，如果你想快速变大，这药就是为你准备的，但只有在你'也不在乎再也回不去了。"`);
						} else {
							r.push(`你已经拥有提高弹性注射剂的配方。`);
							V.merchantIllegalWares.deleteAll("RapidCellGrowthFormula");
						}
					}
					break;
				case "optimizedSpermFormula":
					if (V.geneticMappingUpgrade === 0) {
						r.push(`你缺乏使这种治疗对特定个体有效所需的设施。`);
					} else if (V.dispensaryUpgrade === 0) {
						r.push(`你缺少生产复杂基因改造治疗所需的设施。`);
					} else {
						if (V.optimizedSpermFormula === 0) {
							const spermCash = 40000;
							if (V.cash >= spermCash) {
								App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
									"购买注射剂配方，大幅提高精子效率",
									() => {
										cashX(-spermCash, "capEx");
										V.optimizedSpermFormula = 1;
										V.merchantIllegalWares.deleteAll("optimizedSpermFormula");
										App.UI.reload();
									},
									[],
									"",
									`Costs ${(cashFormat(spermCash))}`
								));
							} else {
								r.push(`你付不起以下物品的要价： <span class="cash dec">${(cashFormat(spermCash))}</span> for sperm optimizing injections.`);
							}
							App.Events.addNode(node, r, "div");
							r = [];
							r.push(`"Managed to get these from a pissed off employee just before their employer got sued out of existence. Makes sperm super resilient and vigorous, and from what I've heard, able to survive outside the body for an extended period of time. Apparently`);
							if (!V.seePreg) {
								r.push(`看到一滩滩精液在地板上爬来爬去、似乎还在“猎捕”有生育能力的女人，就足以把人吓个半死。`);
							} else {
								r.push(`被一滩四处游荡的精液追猎并在不知不觉中被授精，而 ${V.seeIncest ? "kid" : "roommate"} left in your bed is enough to really piss people off. Ooh! 还有那个双性人，把一炮喷在自己胸口上，没及时擦干净，结果就怀上了！ 更不用说他们游泳有多厉害了 — 那场闹剧真是个大新闻！`);
							}
							r.push(`事情顺利得过头了，也挺好笑的，对吧？"`);
						} else {
							r.push(`你已经拥有能让精子变得过于活跃的配方。`);
							V.merchantIllegalWares.deleteAll("optimizedSpermFormula");
						}
					}
					break;
				case "optimizedBreedingFormula":
					if (!V.seePreg) {
						r.push(`你对支持怀孕的研究没有兴趣。`);
						V.merchantIllegalWares.deleteAll("optimizedBreedingFormula");
					} else if (V.geneticMappingUpgrade === 0) {
						r.push(`你缺乏使这种治疗对特定个体有效所需的设施。`);
					} else if (V.dispensaryUpgrade === 0) {
						r.push(`你缺少生产复杂基因改造治疗所需的设施。`);
					} else {
						if (V.optimizedBreedingFormula === 0) {
							const breederCash = 100000;
							if (V.cash >= breederCash) {
								App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
									"购买用于注射的配方，旨在增强生育能力",
									() => {
										cashX(-breederCash, "capEx");
										V.optimizedBreedingFormula = 1;
										V.merchantIllegalWares.deleteAll("optimizedBreedingFormula");
										App.UI.reload();
									},
									[],
									"",
									`Costs ${(cashFormat(breederCash))}`
								));
							} else {
								r.push(`你付不起以下物品的要价： <span class="cash dec">${(cashFormat(breederCash))}</span> for optimized breeder injections.`);
							}
							App.Events.addNode(node, r, "div");
							r = [];
							r.push(`"These injections optimize a woman'的身体用于生育。它们的效果也惊人地好！唯一的缺点是它们对自己的工作有点过于认真。要知道，经过这些调整，女孩无论如何都不会流产，但那's not the problem no — it'他们对任何可能恰好进入她体内的生育药剂反应得多严重。按照设计，她'll be able to handle larger and larger pregnancies as the therapy pushes her to be more productive, but, you see, anything that makes her more fertile causes this to happen far faster than her body can keep up, and with the whole 'refuses to miscarry' thing, well..." 他做了个像气球爆裂般的手势。 "你最终搞得一团糟。"`);
						} else {
							r.push(`你已经拥有增强身体生育能力的配方。`);
							V.merchantIllegalWares.deleteAll("optimizedBreedingFormula");
						}
					}
					break;
				case "sympatheticOvaries":
					if (V.sympatheticOvaries === 0) {
						if (V.seePreg === 1) {
							if (V.ImplantProductionUpgrade === 1) {
								const OVACash = 50000;
								if (V.cash >= OVACash) {
									App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
										"购买可同步排卵的植入物设计图",
										() => {
											cashX(-OVACash, "capEx");
											V.sympatheticOvaries = 1;
											V.merchantIllegalWares.deleteAll("sympatheticOvaries");
											App.UI.reload();
										},
										[],
										"",
										`${(cashFormat(OVACash))}.`
									));
								} else {
									r.push(`你付不起以下物品的要价： <span class="cash dec">${(cashFormat(OVACash))}</span> 用于同步卵子释放的植入物。`);
								}
								App.Events.addNode(node, r, "div");
								r = [];
								r.push(`"这对植入物直接附着在女孩身上'的卵巢，并通过信号彼此交流。当一个排出卵子时，另一个也会被促使这样做——换句话说，总是保证怀上双胞胎。现在，你'大概在想我为什么卖这个，而不是那些大牌货; 那你觉得，把促生育药物——或者干脆说，一个本来就容易怀双胞胎的女孩——跟某种能把卵子数量直接翻倍的东西混在一起，会发生什么？ That's right: she gets really, really pregnant, like, dangerously so. Kind of boring compared to some of the other stuff I get in, to be honest. Though I sometimes wonder what would happen if you got multiple slaves with these implanted and kept them close to each other... Would one ovulating trigger every other implant to do the same?"`);
							} else {
								r.push(`You lack the facilities needed to produce implants of this complexity, so schematics for implants that synchronize ova release are currently unobtainable.`);
							}
						} else {
							r.push(`你对支持怀孕的研究没有兴趣。`);
							V.merchantIllegalWares.deleteAll("sympatheticOvaries");
						}
					} else {
						r.push(`你已经拥有能够同步卵子释放的植入物设计图。`);
						V.merchantIllegalWares.deleteAll("sympatheticOvaries");
					}
					break;
				case "asexualReproduction":
					if (V.asexualReproduction === 0) {
						if (V.seePreg === 1) {
							if (V.organFarmUpgrade > 0) {
								const asexualCash = 80000;
								if (V.cash >= asexualCash) {
									App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
										"购买无性繁殖卵巢的设计图",
										() => {
											cashX(-asexualCash, "capEx");
											V.asexualReproduction = 1;
											V.merchantIllegalWares.deleteAll("asexualReproduction");
											App.UI.reload();
										},
										[],
										"",
										`${(cashFormat(asexualCash))}.`
									));
								} else {
									r.push(`你付不起以下物品的要价： <span class="cash dec">${(cashFormat(asexualCash))}</span> for asexually reproducing ovaries.`);
								}
								App.Events.addNode(node, r, "div");
								r = [];
								r.push(`"曾想要孩子，却懒得连试都不愿意试？ 那么这就是适合你的改造方案！ 只需用这些坏东西替换你奴隶现有的卵巢，她就会'她再也不会没有孩子了！当然，考虑到她……可能会有一些近亲繁殖'她既当妈又当爸之类的，而且她说不定会因为想给自己的卵子受精而失控高潮到昏过去，但想想你能省下多少时间 保存下来，不与她发生性关系！现在，为什么它被这样设计，我'跟你说不清楚，但据我所闻，看一个女孩在高潮中不断扭动、把自己弄到怀孕，那可是相当精彩的一幕。"`);
							} else {
								r.push(`You lack the facilities needed to grow organs, so methods of asexual reproduction are currently unobtainable.`);
							}
						} else {
							r.push(`你对支持怀孕的研究没有兴趣。`);
							V.merchantIllegalWares.deleteAll("asexualReproduction");
						}
					} else {
						r.push(`你已经拥有无性繁殖的方法。`);
						V.merchantIllegalWares.deleteAll("asexualReproduction");
					}
					break;
				case "AnimalOrgans":
					if (V.seeBestiality) {
						if (V.experimental.animalOvaries) {
							if (V.animalOvaries === 0 || V.animalTesticles === 0 || V.animalMpreg === 0) {
								if (V.organFarmUpgrade > 0) {
									const animalGonadsCash = 25000;
									if (V.cash >= animalGonadsCash) {
										if (V.animalOvaries === 0) {
											App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
												"购买动物卵巢的图纸",
												() => {
													cashX(-animalGonadsCash, "capEx");
													V.animalOvaries = 1;
													App.UI.reload();
												},
												[],
												"",
												`Costs ${(cashFormat(animalGonadsCash))} 并允许你将动物卵巢植入奴隶体内。`
											));
										} else {
											r.push(`你已经拥有了植入动物卵巢的图纸。`);
										}
									} else {
										r.push(`你付不起以下物品的要价： <span class="cash dec">${(cashFormat(animalGonadsCash))}</span> for animal ovaries.`);
									}
									if (V.cash >= animalGonadsCash) {
										if (V.animalTesticles === 0) {
											App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
												"购买动物睾丸的图纸",
												() => {
													cashX(-animalGonadsCash, "capEx");
													V.animalTesticles = 1;
													App.UI.reload();
												},
												[],
												"",
												`Costs ${(cashFormat(animalGonadsCash))} 并允许你将动物睾丸植入奴隶体内。`
											));
										} else {
											r.push(`你已经拥有植入动物睾丸的图纸。`);
										}
									} else {
										r.push(`你付不起以下物品的要价： <span class="cash dec">${(cashFormat(animalGonadsCash))}</span> for animal testicles.`);
									}
									if (V.cash >= animalGonadsCash) {
										if (V.animalMpreg === 0) {
											App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
												"购买动物肛门子宫和卵巢的图纸",
												() => {
													cashX(-animalGonadsCash, "capEx");
													V.animalMpreg = 1;
													App.UI.reload();
												},
												[],
												"",
												`Costs ${(cashFormat(animalGonadsCash))} 并允许你将动物肛门子宫和卵巢植入奴隶体内。`
											));
										} else {
											r.push(`你已经拥有植入动物肛门子宫和卵巢的图纸。`);
										}
									} else {
										r.push(`你付不起以下物品的要价： <span class="cash dec">${(cashFormat(animalGonadsCash))}</span> 用于动物肛门子宫和卵巢。`);
									}
									/* TODO: flesh this out some more */
									App.Events.addNode(node, r, "div");
									r = [];
									r.push(`"Got something real special this week. These are schematics for implanting non-human organs into humans. My supplier told me they came from some military experiments or something — maybe they were trying to make some kind of super soldier. Not my business, though."`);
								} else {
									r.push(`你缺乏培育器官所需的设施。`);
								}
							} else { /* if all schematics have already been purchased */
								r.push(`你已经拥有植入动物器官的所有图纸。`);
								V.merchantIllegalWares.deleteAll("AnimalOrgans");
							}
						}
					} else {
						V.merchantIllegalWares.deleteAll("AnimalOrgans");
					}
			}
			App.Events.addNode(node, r, "div");
			r = [];
		}
	} else {
		App.UI.DOM.appendNewElement("div", node, `你似乎已经拥有了他所能提供的所有黑市图纸。`);
	}
	if (V.cheatMode === 1) {
		App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
			"Refresh illicit wares list",
			() => {
				V.thisWeeksIllegalWares = ["childhoodFertilityInducedNCS", "UterineRestraintMesh", "PGHack", "BlackmarketPregAdaptation", "RapidCellGrowthFormula", "optimizedSpermFormula", "optimizedBreedingFormula", "sympatheticOvaries", "asexualReproduction"];
				App.UI.reload();
			}
		));
	}
	return node;
};
