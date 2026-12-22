/**
 * @typedef {object} PolicySelector
 * @property {string} title The title of the policy as displayed in the UI, "Health Inspection SMR"
 * @property {string} [titleClass] The class to apply to the title: "lime"
 * @property {string} [activatedTitle] The title of the policy if the policy is active. Param "title" is used as a fallback.
 * @property {string|DocumentFragment} text Text that describes the policy in detail. No initial cap, ends with punctuation.
 * @property {string} [activatedText] Text that describes an active policy in detail. Uses param "text" as a fallback.
 * @property {boolean} [requirements] Function to determine if a policy can be enabled.
 * @property {function(void):void} [onImplementation] Beyond applying the policy itself and billing the player, are there other values to change? This allows a shortstack FS policy to revoke some generic tall policies, for example.
 * @property {function(void):void} [onRepeal] same as onImplementation, but fires when a policy is repealed.
 * @property {number|string} [enable] Value to enable a policy. Defaults to 1 if not defined.
 * @property {object} [hide] Object controlling special hide settings that can hide parts of the policy if needed.
 * @property {number} [hide.button] Hides the appeal/repeal button if 1
 * @property {number} [hide.ifActivated] 1: Hides the entire policy if the policy is applied. 0: Hides if policy is disabled.
 * @property {string} [note] Note that appears at the end of the policy display in italics to present further information. Starts with cap, no punctuation at end.
 * @property {string} [activatedNote] Note that appears if policy is activated. Please note that unlike the other "activated" categories, "note" is only displayed on deactivated policies. There is no fallback.
 */
/**
 * @typedef {{[key: string]: PolicySelector[]}} PolicySelectorGroup
 * Key names represent a piece of the variable. "policies.SMR.basicSMR" will be checked against "V.policies.SMR.basicSMR". "arcologies[0].FSEgyptianRevivalistIncestPolicy" will be checked against "V.arcologies[0].FSEgyptianRevivalistIncestPolicy".
 */

/** @type {{[key: string]: PolicySelectorGroup}} */
App.Data.Policies.Selection = {
	SMR: {
		"policies.SMR.basicSMR": [
			{
				title: "Basic SMR",
				text: "奴隶市场只受一些非常基本的规定约束，旨在给买家一些信心。",
				note: "有助于你的声望，并影响市场上的奴隶"
			}
		],

		"policies.SMR.healthInspectionSMR": [
			{
				title: "Health Inspection SMR",
				text: "为了在奴隶市场上出售，奴隶必须通过一项简单的健康检查。",
				note: "将改善市场上奴隶的健康状况"
			}
		],

		"policies.SMR.educationSMR": [
			{
				title: "Basic Education SMR",
				text: "为了能在奴隶市场上出售，奴口必须接受一套简单直接的奴隶教育课程。",
				note: "将使所有经过市场的奴隶接受教育"
			}
		],

		"policies.SMR.frigiditySMR": [
			{
				title: "Frigidity SMR",
				text: "为了在奴隶市场上出售，奴隶的性欲必须被降低到几乎消失。",
				note: "将降低市场上奴隶的性欲，并惹恼那些寻找性奴隶的人。"
			}
		],

		"policies.SMR.eugenics.intelligenceSMR": [
			{
				title: "Intelligence Eugenics SMR",
				text: "为了能在奴隶市场上出售，奴口必须通过一项有挑战性的智力测试，否则就得接受绝育。",
				get note() {
					let text = "Will ";
					if (V.seeDicks === 0) {
						text += "sterilize ";
					} else if (V.seeDicks === 100) {
						if (V.seeExtreme === 0) {
							text += "chemically castrate ";
						} else {
							text += "geld ";
						}
					} else {
						text += "sterilize or ";
						if (V.seeExtreme === 0) {
							text += "chemically castrate ";
						} else {
							text += "geld ";
						}
					}
					text += " 所有市场上智力低于最高水平的奴隶。";
					return text;
				}
			}
		],

		"policies.SMR.eugenics.heightSMR": [
			{
				title: "Height Eugenics SMR",
				text: "为了在奴隶市场上出售，奴隶要么身高超过一个相当高的最低标准，要么必须被绝育。",
				get note() {
					let text = "Will ";
					if (V.seeDicks === 0) {
						text += "sterilize ";
					} else if (V.seeDicks === 100) {
						if (V.seeExtreme === 0) {
							text += "chemically castrate ";
						} else {
							text += "geld ";
						}
					} else {
						text += "sterilize or ";
						if (V.seeExtreme === 0) {
							text += "chemically castrate ";
						} else {
							text += "geld ";
						}
					}
					text += " 所有低于最高身高的市场奴隶。";
					return text;
				}
			}
		],

		"policies.SMR.eugenics.faceSMR": [
			{
				title: "Facial Eugenics SMR",
				text: "为了能在奴隶市场上出售，奴口必须通过一项严格的面容检查，否则就得接受绝育。",
				get note() {
					let text = "Will ";
					if (V.seeDicks === 0) {
						text += "sterilize ";
					} else if (V.seeDicks === 100) {
						if (V.seeExtreme === 0) {
							text += "chemically castrate ";
						} else {
							text += "geld ";
						}
					} else {
						text += "sterilize or ";
						if (V.seeExtreme === 0) {
							text += "chemically castrate ";
						} else {
							text += "geld ";
						}
					}
					text += " 所有市场上容貌低于最高水平的奴隶。";
					return text;
				}
			}
		],

		"policies.SMR.honestySMR": [
			{
				title: "Gingering Prohibition SMR",
				text: "奴隶卖家必须签约承诺诚实提供奴隶，且不得通过下药来改善其行为。",
				note: "将防止市场上对奴隶的欺诈性掺杂"
			}
		],

		"policies.SMR.beauty.basicSMR": [
			{
				title: "Basic Beauty Standards",
				text: "奴隶市场不得出售没有吸引力的奴隶。",
				get requirements() { return (V.policies.SMR.beauty.qualitySMR === 0); },
				note: "这将提高奴隶的价格"
			}
		],

		"policies.SMR.beauty.qualitySMR": [
			{
				title: "Quality Beauty Standards",
				text: "奴隶市场只允许出售有吸引力的奴隶。",
				get requirements() { return (V.policies.SMR.beauty.basicSMR === 0); },
				note: "这将提高奴隶的价格"
			}
		],

		"policies.SMR.weightSMR": [
			{
				title: "Basic Weight Standards",
				text: "奴隶市场不得出售肥胖的奴隶。",
				note: "这将提高奴隶的价格"
			}
		],

		"policies.SMR.height.basicSMR": [
			{
				title: "Basic Height Standards (Tall)",
				text: "高个奴隶在奴隶市场上会更受青睐，那些不够高的将接受增高手术。这不会排除矮个奴隶的出售，只是对他们的照料会有所不同。",
				activatedText: "在奴隶市场上，高个奴隶更受青睐；能够通过手术达到身高标准的矮个奴隶必须接受手术。",
				get requirements() { return (V.policies.SMR.height.advancedSMR === 0); },
				note: "这将提高奴隶的价格"
			},
			{
				title: "Basic Height Standards (Short)",
				text: "在奴隶市场上，矮个奴隶更受青睐；能够通过手术达到身高标准的高个奴隶必须接受手术。",
				activatedText: "矮个奴隶将在奴隶市场更受青睐，那些刚好超过界限的将接受缩高手术。这不会禁止出售高个奴隶，只会影响对她们的照料。",
				get requirements() { return (V.policies.SMR.height.advancedSMR === 0); },
				enable: -1,
				note: "这将提高奴隶的价格"
			}
		],

		"policies.SMR.height.advancedSMR": [
			{
				title: "Quality Height Standards (Tall)",
				text: "奴隶市场只能出售高于其年龄平均身高的奴隶。",
				activatedText: "奴隶市场不得出售低于其年龄平均身高的奴隶。",
				get requirements() {
					return (
						V.policies.SMR.height.basicSMR === 0 &&
						V.arcologies[0].FSPetiteAdmirationSMR === 0 &&
						V.arcologies[0].FSStatuesqueGlorificationSMR === 0
					);
				},
				note: "这将提高奴隶的价格"
			},
			{
				title: "Quality Height Standards (Short)",
				text: "奴隶市场不得出售高于其年龄平均身高的奴隶。",
				activatedText: "奴隶市场不得出售身高与其年龄相称的普通奴隶。",
				get requirements() {
					return (
						V.policies.SMR.height.basicSMR === 0 &&
						V.arcologies[0].FSPetiteAdmirationSMR === 0 &&
						V.arcologies[0].FSStatuesqueGlorificationSMR === 0
					);
				},
				enable: -1,
				note: "这将提高奴隶的价格"
			}
		],

		"policies.SMR.intelligence.basicSMR": [
			{
				title: "Basic Intelligence Standards",
				text: "奴隶市场不得出售愚蠢的奴隶。",
				get requirements() {
					return (
						V.arcologies[0].FSIntellectualDependencySMR === 0 &&
						V.policies.SMR.intelligence.qualitySMR === 0
					);
				},
				note: "这将提高奴隶价格并排除质量标准"
			}
		],

		"policies.SMR.intelligence.qualitySMR": [
			{
				title: "Quality Intelligence Standards",
				text: "奴隶市场只允许出售聪明的奴隶。",
				get requirements() {
					return (
						V.arcologies[0].FSIntellectualDependencySMR === 0 &&
						V.policies.SMR.intelligence.basicSMR === 0
					);
				},
				note: "这将显著提高奴隶的价格"
			}
		],
	},
	SexualTrendsetting: {
		"policies.oralAppeal": [
			{
				title: "Oral Sex Encouragement",
				text: "你将利用个人影响力让口交成为弧光城中最时髦的性行为。",
				activatedText: "你正在利用个人影响力让口交成为弧光城中最时髦的性行为。",
				note: "将提高奴隶口交技能的权重"
			},
			{
				title: "Anti-Oral Campaign",
				text: "你将利用个人影响力贬低口交。",
				activatedText: "你在利用个人影响力贬低口交。",
				enable: -1,
				note: "将降低奴隶口部技能的重要性"
			}
		],
		"policies.vaginalAppeal": [
			{
				title: "Vaginal Sex Encouragement",
				text: "你将利用你个人的影响力，让 懦夫 成为 建筑学 中最时尚的洞穴。",
				activatedText: "你正在利用个人影响力，让阴户在 建筑学 中成为最时尚的洞穴。",
				note: "将增加奴隶阴道技能的权重"
			},
			{
				title: "Anti-Vaginal Campaign",
				text: "你将利用个人影响力表达对阴道性交的不满。",
				activatedText: "你正在利用个人影响力表达对阴道性交的不满。",
				enable: -1,
				note: "将减少奴隶阴道技能的权重"
			}
		],
		"policies.analAppeal": [
			{
				title: "Anal Sex Encouragement",
				text: "你将利用个人影响力，让屁眼成为生态建筑中最时尚的洞。",
				activatedText: "你正利用个人影响力，让屁眼成为生态建筑中最时尚的洞。",
				note: "将增加奴隶肛交技能的权重"
			},
			{
				title: "Anti-Anal Campaign",
				text: "你会利用自己的个人影响力，表达对把东西塞进屁股这种行为的不屑。",
				activatedText: "你正利用自己的个人影响力，表达对把东西塞进屁股这种行为的不屑。",
				enable: -1,
				note: "将减少奴隶肛交技能的权重"
			}
		],
		"policies.sexualOpenness": [
			{
				title: "Penetrative Sex Campaign",
				text: "你将利用自己的个人影响力和对被人插入的兴趣，让以奴隶为对象的插入行为变得时髦且可接受。",
				activatedText: "你正利用自己的个人影响力和对被人插入的兴趣，让以奴隶为对象的插入行为变得时髦且可接受。",
				note: "不会受到欢迎，但会阻止可能造成损害的谣言。此政策假定你希望被插入"
			}
		],
		"policies.childProtectionAct": [
			{
				title: "Child Protection Act",
				text: `未成年奴隶仅享有免于插入式性行为的保护。`,
				activatedText: `未成年奴隶享有防止性侵犯和强奸的保护。`,
				get requirements() { return (V.extremeUnderage === 1); },
				get hide() { return (V.extremeUnderage === 1) ? {button: 0} : {button: 1}; } // CPA is complicated. It inits to "on". Make sure button is hidden if extreme underage is OFF. If a player enables extreme underage, then we can let them control it.
			}
		],
		"policies.idealAge": [
			{
				title: "Age Of Sexual Appeal",
				get text() {
					const el = new DocumentFragment();
					if (V.idealAge === 18) {
						el.append(`许多人认为最具性吸引力的年龄是旧世界默认的${num(18)}。你将利用自己的影响力把性理想改为 `);
					} else {
						el.append(`许多人认为最具性吸引力的年龄是${num(V.idealAge)}。你将利用自己的影响力把性理想改为 `);
					}
					el.append(
						App.UI.DOM.makeElement(
							"div",
							App.UI.DOM.makeTextBox(
								V.targetIdealAge,
								v => {
									let minAge = V.minimumSlaveAge;
									let maxAge = V.retirementAge - 1 > 60 ? 60 : V.retirementAge - 1;/* problems do occur if idealAge can be set to over 60 */
									if (FutureSocieties.isActive("FSMaturityPreferentialist")) {
										minAge = 30;
									}
									if (FutureSocieties.isActive("FSYouthPreferentialist")) {
										maxAge = 29;
									}
									V.targetIdealAge = Math.clamp(v, minAge, maxAge);
									App.UI.reload();
								},
								true
							),
							["indent"]
						)
					);
					return el;
				},
				get activatedText() {
					return `你正在利用个人影响力让${num(V.targetIdealAge)}处于最具性吸引力的年龄。目前公认的理想年龄是${V.idealAge}。`;
				},
				onRepeal: function() {
					if (FutureSocieties.isActive("FSMaturityPreferentialist")) {
						if (V.idealAge < 30) {
							V.idealAge = 30;
						}
						V.targetIdealAge = 30;
					} else {
						if (V.idealAge >= 30) {
							V.idealAge = 29;
						}
						V.targetIdealAge = 18;
					}
				},
				get note() { return `在达到目标年龄前，每周将花费${cashFormat(1500)}；高声望会加快收养进程。`; }
			}
		],
		"arcologies[0].FSEgyptianRevivalistIncestPolicy": [
			{
				title: "Incest Encouragement",
				text: "你将利用个人影响力来激发对乱伦的兴趣。",
				activatedText: "你正利用个人影响力激发人们对乱伦的兴趣。",
				get requirements() { return (!FutureSocieties.isActive("FSEgyptianRevivalist")); },
			}
		],
		"arcologies[0].FSRepopulationFocusPregPolicy": [
			{
				title: "Pregnancy Encouragement",
				text: "你将利用个人影响力来激发对怀孕的兴趣。",
				activatedText: "你正利用个人影响力激发人们对怀孕的兴趣。",
				get requirements() {
					return (
						!FutureSocieties.isActive("FSRepopulationFocus") &&
						!FutureSocieties.isActive("FSRestart") &&
						V.seePreg === 1
					);
				},
			}
		],
		"arcologies[0].FSRepopulationFocusMilfPolicy": [
			{
				title: "Motherly Preference",
				text: "你将利用个人影响力来激发对熟女的兴趣。",
				activatedText: "你正利用个人影响力激发人们对熟女的兴趣。",
				get requirements() {
					return (
						!FutureSocieties.isActive("FSRepopulationFocus") &&
						!FutureSocieties.isActive("FSRestart")
					);
				},
			}
		],
		"policies.bestialityOpenness": [
			{
				title: "Bestiality Acceptance",
				text: "你将利用个人影响力来推动对兽交的接受。",
				activatedText: "你正利用个人影响力推动兽交的接受度。",
				get requirements() { return (V.seeBestiality === 1); },
			}
		],
		"policies.gumjobFetishism": [
			{
				title: "Gumjob Fetishism",
				text: "你将利用个人影响力让无牙奴隶和牙龈口交变得更受欢迎而非不受欢迎。",
				activatedText: "你正在利用个人影响力让无牙奴隶和牙龈口交变得更受欢迎而非不受欢迎。",
				note: `将提高无牙奴隶的美貌，并降低有牙奴隶的美貌和使用价值`
			}
		],
		"policies.gumjobFetishismSMR": [
			{
				title: "Gumjob Fetishism SMR",
				text: "要在你的拱顶城出售奴隶，必须先拔掉他们的牙齿。",
				activatedText: "为了在你的生态建筑中出售，奴隶必须被拔除牙齿。",
				get requirements() { return !FutureSocieties.isActive("FSPaternalist"); },
			}
		],
	},
	PopulationPolicies: {
		"policies.proRefugees": [
			{
				title: "Encourage Refugee Servitude",
				text: "你巨构城中的奴隶制形象将会被软化，从而鼓励旧世界难民考虑成为奴隶。",
				activatedText: "你的弧光城市中奴隶制的形象正在软化，鼓励旧世界难民考虑成为低贱奴隶。",
				get requirements() { return !FutureSocieties.isActive("FSDegradationist"); },
				note: "将增加难民移民成为底层奴隶的数量"
			}
		],
		"policies.proRecruitment": [
			{
				title: "Encourage Self-Enslavement",
				text: "你作为奴隶主的形象会变得柔和，鼓励绝望者考虑来找你接受奴役。",
				activatedText: "软化你作为奴隶主的形象，鼓励走投无路者考虑投奔你接受奴役。",
				note: "将增加绝望之人主动献身求奴的机会"
			}
		],
		"policies.immigrationCash": [
			{
				title: "Immigration Promotion",
				text: "你将向公民移民提供慷慨的晋升机会。",
				activatedText: "你正在为公民移民提供慷慨的晋升机会。",
				get note() { return `每周维护将花费 ${cashFormat(policies.cost())}，并增加公民人口`; }
			},
			{
				title: "Immigrant Information Brokerage",
				text: "你将暗中把关于有问题的潜在移民到你的弧光城的信息出售给他们的旧世界敌人。",
				activatedText: "你正暗中向你的拱城出售有问题的潜在移民的信息。",
				enable: -1,
				get note() { return `每周大约产出 ${cashFormat(1000)}，并减缓公民人口的增长`; }
			}
		],
		"policies.immigrationRep": [
			{
				title: "Welcome Program",
				text: "你将利用个人影响力鼓励富人移民。",
				activatedText: "你正利用个人影响力鼓励富人移民。",
				note: `会惹恼一些长期居民，并增加居民人口`
			},
			{
				title: "Citizen Input on Immigration",
				text: "你将根据市民的建议，有选择地拒绝潜在移民进入生态建筑。",
				activatedText: "你正根据市民的建议，有选择地拒绝潜在移民进入生态建筑。",
				enable: -1,
				note: `每周会产生少量声望，并减缓公民人口增长`
			}
		],
		"policies.enslavementCash": [
			{
				title: "Enslavement Kickbacks",
				text: "you will take kickbacks in return for turning a blind eye to enslavement of poor citizens.",
				activatedText: "you are taking kickbacks in return for turning a blind eye to enslavement of poor citizens.",
				get note() { return `每周大约产出${cashFormat(1000)}，并减少市民人口`; }
			},
			{
				title: "Poor Citizen Relief",
				text: "你将向面临被奴役危险的贫困公民提供有限的紧急援助。",
				activatedText: "你正在向面临被奴役危险的贫困公民提供有限的紧急援助。",
				policy: "policies.enslavementCash",
				enable: -1,
				get note() { return `每周维护费用为 ${cashFormat(policies.cost())}，并会减缓人口从公民向奴隶的转化`; }
			}
		],
		"policies.enslavementRep": [
			{
				title: "Covert Upstart Enslavement",
				text: "你将向显要公民提供默契协助，帮助他们奴役对手。",
				activatedText: "你正向显要公民提供默契协助，帮助他们奴役对手。",
				note: "每周会产生少量声望，并减少市民人口"
			},
			{
				title: "Charity Promotion Efforts",
				text: "你将利用个人影响力来劝阻奴役公民。",
				activatedText: "你正利用个人影响力劝阻奴役公民。",
				enable: -1,
				note: "将惹恼一些显要公民，并减缓人口从公民向奴隶的流动"
			}
		]
	},
	DomesticPolicies: {
		"policies.alwaysSubsidizeGrowth": [
			{
				title: "Economic Growth Subsidy",
				text: "向有前景的新企业提供慷慨补贴，推动都市区繁荣。",
				get note() { return `每周维护费用为 ${cashFormat(policies.cost())}，并提升生态建筑的繁荣度`; }
			}
		],
		"policies.alwaysSubsidizeRep": [
			{
				title: "Self-Promotion Program",
				text: "通过巧妙的付费广告向公众传达你的良好形象。这也会缓解任何潜在的谣言。",
				get note() { return `每周维护费用为 ${cashFormat(policies.cost())}，并提升你的声誉`; }
			}
		],
		"policies.cashForRep": [
			{
				title: "Business Generosity",
				text: "你会尽力帮助你的市民，即使这会让你个人吃亏。",
				activatedText: "你正竭尽全力帮助你的市民，即使这会让你个人处于不利境地。",
				get note() { return `每周将花费 ${cashFormat(policies.cost())}，并提升你的声望`; }
			},
			{
				title: "Business Selfishness",
				text: "你会利用自己作为生态建筑所有者的地位谋取钱财，即使这会让市民处于不利境地。",
				activatedText: "你正利用自己作为生态建筑所有者的地位谋取钱财，即使这会让市民处于不利境地。",
				enable: -1,
				get note() { return `每周将生产 ${cashFormat(policies.cost())}，并损失一些声望`; }
			},
		],
		"policies.cash4Babies": [
			{
				title: "Free Trade of Slave Babies",
				text: "你将使奴隶儿童在出生后被出售合法化，而不是送进奴隶孤儿院。",
				activatedText: "新生奴隶儿童现在可以被出售，而不是托付给奴隶孤儿院。",
				note: `能提供轻松的赚钱途径，但会损害你的声誉`
			}
		],
		"policies.goodImageCampaign": [
			{
				title: "Good Image Campaign",
				text: "关于你的正面传闻将在整个生态建筑中传播开来。",
				activatedText: "关于你的正面传闻正在传播。",
				get note() { return `每周将花费${cashFormat(policies.cost())}来维护，并减少任何关于你的潜在谣言，同时小幅提升你的声望`; }
			}
		],
		"policies.regularParties": [
			{
				title: "Regular Social Events",
				text: "你将定期为显要市民举办派对，这是生态建筑所有者应尽的社交职责。",
				activatedText: "你正在为显要市民定期举办派对，这是生态建筑所有者应尽的社交职责。",
				get note() {
					let text = `每周花费${cashFormat(policies.cost())}`;
					if (V.rep > 18000) {
						text += `; neglecting this has begun to damage your reputation`;
					}
					return text;
				},
				get activatedNote() {
					let text = `每周花费 ${cashFormat(policies.cost())}`;
					if (V.rep > 18000) {
						text += `, and prevents damage to your reputation`;
					}
					return text;
				}
			}
		],
		"policies.publicPA": [
			{
				title: "Public Personal Assistant",
				get text() { return `${V.assistant.name}将成为你公众形象的一部分。`; },
				get activatedText() { return `${V.assistant.name} 是你公众形象的一部分。`; },
				get note() { return `如果${V.assistant.name}的外表时尚，可能会促进文化发展`; }
			}
		],
		"policies.coursingAssociation": [
			{
				title: "Coursing Association",
				text: "你将赞助一个每月举办赛跑的赛犬协会。",
				get activatedText() {
					const el = new DocumentFragment();
					el.append(`你正在赞助 `);
					el.append(App.UI.DOM.passageLink("Coursing Association", "Coursing Association"));
					el.append(` 将每月举办比赛。`);
					return el;
				},
				get note() { return `每周维护费用为${cashFormat(1000)}`; },
				get activatedNote() {
					const el = new DocumentFragment();
					if (V.LurcherID !== 0) {
						el.append(
							`你目前的杂种猎犬是 `,
							App.UI.DOM.slaveDescriptionDialog(S.Lurcher),
							`.`,
						);
					}
					return el;
				}
			}
		],
		"policies.raidingMercenaries": [
			{
				title: "Raiding Mercenaries",
				text: "你将允许你的雇佣兵偶尔直接为你进行突袭。",
				activatedText: "你正允许你的雇佣兵偶尔劫掠，以获取直接利益。",
				get requirements() { return (V.mercenaries > 0) && (V.mercenariesHelpCorp > 0); },
				get note() { return `每周维护费用为 ${cashFormat(policies.cost())}`; }
			}
		],
		"policies.publicFuckdolls": [
			{
				title: "Free Fuckdolls",
				text: "你将不再为弧形城市中被束缚的奴隶洞穴收费，从Fuckdolls到游戏厅，一应俱全。",
				activatedText: "你正在免费提供 Fuckdolls，这种慷慨会提升你的地位。",
				note: `分配到这些工作的奴隶将停止赚钱，而 Fuckdolls 将开始花费金钱`
			}
		],
		"policies.mixedMarriage": [
			{
				title: "Marriage between Owners and Slaves",
				text: "你将提供法律依据，让公民能与他们的奴隶结婚，同时不影响他们作为奴隶主的权利。",
				activatedText: "你正在为公民与他们的奴隶结婚提供法律依据，同时不影响他们作为奴隶主的权利。",
				get requirements() { return (!FutureSocieties.isActive("FSDegradationist")); },
				get note() {
					if (V.arcologies[0].FSPaternalist >= 60) {
						return `由于你的生态建筑拥有先进的家长主义，不会损害你的声誉`;
					} else {
						return `将损害你的名声`;
					}
				}
			}
		],
		"policies.contraceptivesBan": [ // will change in the future with authority/favor rework
			{
				title: "Contraceptives Ban",
				text: `将禁止销售避孕药具。`,
				activatedText: `避孕用品已不再市售。`,
				activatedNote: `将大幅提高堕胎和贞操装置的价格。尽量别出意外！`, // This will be changed later once this is available outside the scenario start
				hide: {button: 1, ifActivated: 0}, // Only appears under a specific scenario start
			}
		],
	},
	EducationPolicies: {
		"TSS.subsidize": [
			{
				title: "The Slave School subsidy",
				text: "你将资助这所学校在你的生态建筑中设立的分校。",
				activatedText: "你正在资助这所学校在你生态建筑中的分校。",
				get requirements() { return (V.TSS.schoolProsperity < 10 && V.TSS.schoolPresent === 1); },
				get note() { return `每周维护费用为 ${cashFormat(1000)}；启用时不消耗声誉`; },
			},
			{
				title: "Undermine The Slave School",
				text: "你将暗中损害这所学校在你拱城内的分校。",
				activatedText: "你正暗中损害这所学校在你拱城内的分校。",
				enable: -1,
				get requirements() { return (V.TSS.schoolPresent === 1); },
				get note() { return `每周维护费用为 ${cashFormat(1000)}；启用时不消耗声誉`; },
			}
		],
		"TUO.subsidize": [
			{
				title: "The Utopian Orphanage subsidy",
				text: "你将资助这所学校在你的生态建筑中设立的分校。",
				activatedText: "你正在资助这所学校在你生态建筑中的分校。",
				get requirements() { return (V.TUO.schoolProsperity < 10 && V.TUO.schoolPresent === 1); },
				get note() { return `每周维护费用为 ${cashFormat(1000)}；启用时不消耗声誉`; },
			},
			{
				title: "Undermine The Utopian Orphanage",
				text: "你将暗中损害这所学校在你拱城内的分校。",
				activatedText: "你正暗中损害这所学校在你拱城内的分校。",
				enable: -1,
				get requirements() { return (V.TUO.schoolPresent === 1); },
				get note() { return `每周维护费用为 ${cashFormat(1000)}；启用时不消耗声誉`; },
			}
		],
		"GRI.subsidize": [
			{
				title: "The Growth Research Institute subsidy",
				text: "你将资助这所学校在你的生态建筑中设立的分校。",
				activatedText: "你正在资助这所学校在你生态建筑中的分校。",
				get requirements() { return (V.GRI.schoolProsperity < 10 && V.GRI.schoolPresent === 1); },
				get note() { return `每周维护费用为 ${cashFormat(1000)}；启用时不消耗声誉`; },
			},
			{
				title: "Undermine the Growth Research Institute",
				text: "你将暗中损害这所学校在你拱城内的分校。",
				activatedText: "你正暗中损害这所学校在你拱城内的分校。",
				enable: -1,
				get requirements() { return (V.GRI.schoolPresent === 1); },
				get note() { return `每周维护费用为 ${cashFormat(1000)}；启用时不消耗声誉`; },
			}
		],
		"SCP.subsidize": [
			{
				title: "圣克莱弗预科学校补贴",
				text: "你将资助这所学校在你的生态建筑中设立的分校。",
				activatedText: "你正在资助这所学校在你生态建筑中的分校。",
				get requirements() { return (V.SCP.schoolProsperity < 10 && V.SCP.schoolPresent === 1); },
				get note() { return `每周维护费用为 ${cashFormat(1000)}；启用时不消耗声誉`; },
			},
			{
				title: "破坏圣克莱弗预科学校",
				text: "你将暗中损害这所学校在你拱城内的分校。",
				activatedText: "你正暗中损害这所学校在你拱城内的分校。",
				enable: -1,
				get requirements() { return (V.SCP.schoolPresent === 1); },
				get note() { return `每周维护费用为 ${cashFormat(1000)}；启用时不消耗声誉`; },
			}
		],
		"LDE.subsidize": [
			{
				title: "L'École des Enculées 的补贴",
				text: "你将资助这所学校在你的生态建筑中设立的分校。",
				activatedText: "你正在资助这所学校在你生态建筑中的分校。",
				get requirements() { return (V.LDE.schoolProsperity < 10 && V.LDE.schoolPresent === 1); },
				get note() { return `每周维护费用为 ${cashFormat(1000)}；启用时不消耗声誉`; },
			},
			{
				title: "破坏“被操学院”",
				text: "你将暗中损害这所学校在你拱城内的分校。",
				activatedText: "你正暗中损害这所学校在你拱城内的分校。",
				enable: -1,
				get requirements() { return (V.LDE.schoolPresent === 1); },
				get note() { return `每周维护费用为 ${cashFormat(1000)}；启用时不消耗声誉`; },
			}
		],
		"TGA.subsidize": [
			{
				title: "The Gymnasium-Academy subsidy",
				text: "你将资助这所学校在你的生态建筑中设立的分校。",
				activatedText: "你正在资助这所学校在你生态建筑中的分校。",
				get requirements() { return (V.TGA.schoolProsperity < 10 && V.TGA.schoolPresent === 1); },
				get note() { return `每周维护费用为 ${cashFormat(1000)}；启用时不消耗声誉`; },
			},
			{
				title: "Undermine the Gymnasium-Academy",
				text: "你将暗中损害这所学校在你拱城内的分校。",
				activatedText: "你正暗中损害这所学校在你拱城内的分校。",
				enable: -1,
				get requirements() { return (V.TGA.schoolPresent === 1); },
				get note() { return `每周维护费用为 ${cashFormat(1000)}；启用时不消耗声誉`; },
			}
		],
		"TCR.subsidize": [
			{
				title: "The Cattle Ranch subsidy",
				text: "你将资助这所学校在你的生态建筑中设立的分校。",
				activatedText: "你正在资助这所学校在你生态建筑中的分校。",
				get requirements() { return (V.TCR.schoolProsperity < 10 && V.TCR.schoolPresent === 1); },
				get note() { return `每周维护费用为 ${cashFormat(1000)}；启用时不消耗声誉`; },
			},
			{
				title: "Undermine The Cattle Ranch",
				text: "你将暗中损害这所学校在你拱城内的分校。",
				activatedText: "你正暗中损害这所学校在你拱城内的分校。",
				enable: -1,
				get requirements() { return (V.TCR.schoolPresent === 1); },
				get note() { return `每周维护费用为 ${cashFormat(1000)}；启用时不消耗声誉`; },
			}
		],
		"TFS.subsidize": [
			{
				title: "Futanari Sisters subsidy",
				text: "你将资助这所学校在你的生态建筑中设立的分校。",
				activatedText: "你正在资助这所学校在你生态建筑中的分校。",
				get requirements() { return (V.TFS.schoolProsperity < 10 && V.TFS.schoolPresent === 1); },
				get note() { return `每周维护费用为 ${cashFormat(1000)}；启用时不消耗声誉`; },
			},
			{
				title: "Undermine the Futanari Sisters",
				text: "你将暗中损害这所学校在你拱城内的分校。",
				activatedText: "你正暗中损害这所学校在你拱城内的分校。",
				enable: -1,
				get requirements() { return (V.TFS.schoolPresent === 1); },
				get note() { return `每周维护费用为 ${cashFormat(1000)}；启用时不消耗声誉`; },
			}
		],
		"HA.subsidize": [
			{
				title: "Hippolyta Academy subsidy",
				text: "你将资助这所学校在你的生态建筑中设立的分校。",
				activatedText: "你正在资助这所学校在你生态建筑中的分校。",
				get requirements() { return (V.HA.schoolProsperity < 10 && V.HA.schoolPresent === 1); },
				get note() { return `每周维护费用为 ${cashFormat(1000)}；启用时不消耗声誉`; },
			},
			{
				title: "Undermine the Hippolyta Academy",
				text: "你将暗中损害这所学校在你拱城内的分校。",
				activatedText: "你正暗中损害这所学校在你拱城内的分校。",
				enable: -1,
				get requirements() { return (V.HA.schoolPresent === 1); },
				get note() { return `每周维护费用为 ${cashFormat(1000)}；启用时不消耗声誉`; },
			}
		],
		"NUL.subsidize": [
			{
				title: "Nueva Universidad de Libertad subsidy",
				text: "你将资助这所学校在你的生态建筑中设立的分校。",
				activatedText: "你正在资助这所学校在你生态建筑中的分校。",
				get requirements() { return (V.NUL.schoolProsperity < 10 && V.NUL.schoolPresent === 1); },
				get note() { return `每周维护费用为 ${cashFormat(1000)}；启用时不消耗声誉`; },
			},
			{
				title: "Undermine Nueva Universidad de Libertad",
				text: "你将暗中损害这所学校在你拱城内的分校。",
				activatedText: "你正暗中损害这所学校在你拱城内的分校。",
				enable: -1,
				get requirements() { return (V.NUL.schoolPresent === 1); },
				get note() { return `每周维护费用为 ${cashFormat(1000)}；启用时不消耗声誉`; },
			}
		],
	},
	RetirementPolicies: {
		"policies.retirement.customAgePolicy": [
			{
				title: "Redefined Mandatory Retirement Age",
				get text() {
					const el = new DocumentFragment();
					el.append(`你将把拱顶城性奴隶的标准退休年龄设定为 `);
					el.append(
						App.UI.DOM.makeElement(
							"div",
							App.UI.DOM.makeTextBox(
								V.customRetirementAge,
								v => {
									V.customRetirementAge = Math.clamp(v, 20, 120);
									App.UI.reload();
								},
								true
							),
							"indent"
						)
					);
					return el;
				},
				get activatedText() { return `你已经把生态建筑的性奴隶标准退休年龄定为${V.retirementAge}。`; },
				onImplementation: () => {
					V.retirementAge = V.customRetirementAge;
					if (V.idealAge >= V.retirementAge) {
						V.idealAge = V.retirementAge - 1;
					}
				},
				onRepeal: function() { V.retirementAge = 45; },
				get requirements() { return (V.policies.retirement.physicalAgePolicy === 0); },
				note: "实施前设置年龄"
			}
		],
		"policies.retirement.physicalAgePolicy": [
			{
				title: "Physical Retirement Age",
				get text() {
					const el = new DocumentFragment();
					el.append(`你将替换你的住区针对退休性奴的标准按年龄退休政策：一旦她们的身体达到年龄 `);
					el.append(
						App.UI.DOM.makeElement(
							"div",
							App.UI.DOM.makeTextBox(
								V.customRetirementAge,
								v => {
									V.customRetirementAge = Math.clamp(v, 20, 120);
									App.UI.reload();
								},
								true
							),
							"indent"
						)
					);
					return el;
				},
				get activatedText() { return `你已将该生态建筑中性奴隶的标准退役年龄设定为生理年龄${V.retirementAge}。该政策完全取代了之前的年龄退役政策。`; },
				onImplementation: () => {
					V.policies.retirement.customAgePolicy = 0;
					V.retirementAge = V.customRetirementAge;
					if (V.idealAge >= V.retirementAge) {
						V.idealAge = V.retirementAge - 1;
					}
				},
				onRepeal: function() { V.retirementAge = 45; },
				note: "实施前设置年龄"
			}
		],
		"policies.retirement.fate": [
			{
				title: "Public Fluid Production Retirement",
				get text() {
					let text = `达到强制退休年龄后，奴隶将被转为全职产奶`;
					if (V.seeDicks === 1) {
						text += `, semen,`;
					}
					text += `以及阴道分泌物的产生。`;
					return text;
				},
				get activatedText() {
					let text = `达到强制退休年龄后，奴隶会被转为全职产奶`;
					if (V.seeDicks === 1) {
						text += `, semen,`;
					}
					text += `以及阴道分泌物的产生。`;
					return text;
				},
				get requirements() { return (!FutureSocieties.isActive("FSPaternalist")); },
				enable: "bioreactor"
			},
			{
				title: "Public Arcade Retirement",
				text: "奴隶一旦达到强制退休年龄，就会被安置在廉价的公共拱廊中，供人使用直到彻底无用。",
				activatedText: "达到强制退休年龄后，奴隶会被安置在廉价的公共拱廊中，供人使用直到毫无用处。",
				get requirements() { return (!FutureSocieties.isActive("FSPaternalist")); },
				enable: "arcade"
			},
			{
				title: "Sex Slave Citizen Retirement",
				activatedTitle: "Citizen Retirement",
				text: "所有奴隶主都必须向账户缴款，以便在其奴隶退休后作为下层公民供养他们。",
				activatedText: "所有奴隶主都必须向账户缴款，以供养其奴隶在退休后作为下层公民生活。",
				note: `将为所有性奴隶增加维护费用`,
				enable: "citizen"
			},
		],
		"policies.retirement.sex": [
			{
				title: "Sexual Milestone Retirement",
				get text() { return `奴隶在被fuck ${V.policies.retirement.sex === 0 ? "a set number of" : num(V.policies.retirement.sex)}次后将获得自由作为奖励。`; },
				get activatedText() {
					const el = new DocumentFragment();
					let div = document.createElement("div");
					el.append(`奴隶在被fuck ${num(V.policies.retirement.sex)}次后将获得自由作为奖励。`);
					div.append(`设置新的退休要求：`);
					div.append(
						App.UI.DOM.makeElement(
							"div",
							App.UI.DOM.makeTextBox(
								V.policies.retirement.sex,
								v => {
									V.policies.retirement.sex = Math.clamp(v, 1, 1e7);
									App.UI.reload();
								},
								true
							),
							"indent"
						)
					);
					el.append(div);
					return el;
				},
				enable: 10000,
				get requirements() { return (V.policies.retirement.fate === "citizen"); },
			}
		],
		"policies.retirement.milk": [
			{
				title: "Productive Cow Retirement",
				get text() { return `奴隶在贡献${V.policies.retirement.milk === 0 ? "a set number of" : num(V.policies.retirement.milk)}升乳汁后将被奖励自由。`; },
				get activatedText() {
					const el = new DocumentFragment();
					let div = document.createElement("div");
					el.append(`奴隶一旦献出${num(V.policies.retirement.milk)}升乳汁，就会获得自由作为奖励。`);
					div.append(`设置新的退休要求：`);
					div.append(
						App.UI.DOM.makeElement(
							"div",
							App.UI.DOM.makeTextBox(
								V.policies.retirement.milk,
								v => {
									V.policies.retirement.milk = Math.clamp(v, 1, 1e8);
									App.UI.reload();
								},
								true
							),
							"indent"
						)
					);
					el.append(div);
					return el;
				},
				enable: 50000,
				get requirements() { return (V.policies.retirement.fate === "citizen"); },
			}
		],
		"policies.retirement.cum": [
			{
				title: "Productive Bull Retirement",
				get text() { return `奴隶们在给出${V.policies.retirement.cum === 0 ? "a set number of" : num(V.policies.retirement.cum)}分升的精液后将被奖励自由。`; },
				get activatedText() {
					const el = new DocumentFragment();
					let div = document.createElement("div");
					el.append(`奴隶在提供 ${num(V.policies.retirement.cum)} 分升精液后将获得自由作为奖励。`);
					div.append(`设置新的退休要求：`);
					div.append(
						App.UI.DOM.makeElement(
							"div",
							App.UI.DOM.makeTextBox(
								V.policies.retirement.cum,
								v => {
									V.policies.retirement.cum = Math.clamp(v, 1, 1e9);
									App.UI.reload();
								},
								true
							),
							"indent"
						)
					);
					el.append(div);
					return el;
				},
				enable: 500000,
				get requirements() { return (V.policies.retirement.fate === "citizen" && (V.seeDicks > 0 || V.makeDicks)); },
			}
		],
		"policies.retirement.births": [
			{
				title: "Fertile Breeder Retirement",
				get text() { return `奴隶们一旦为${V.arcologies[0].name}的人口增加${V.policies.retirement.births === 0 ? "a set number of" : num(V.policies.retirement.births)}名新奴隶，就会获得自由作为奖励。`; },
				get activatedText() {
					const el = new DocumentFragment();
					let div = document.createElement("div");
					el.append(`奴隶一旦为${V.arcologies[0].name}的人口增加${num(V.policies.retirement.births)}名新奴隶，就会获得自由作为奖励。`);
					div.append(`设置新的退休要求：`);
					div.append(
						App.UI.DOM.makeElement(
							"div",
							App.UI.DOM.makeTextBox(
								V.policies.retirement.births,
								v => {
									V.policies.retirement.births = Math.clamp(v, 1, 1e6);
									App.UI.reload();
								},
								true
							),
							"indent"
						)
					);
					el.append(div);
					return el;
				},
				enable: 5,
				get requirements() { return (V.policies.retirement.fate === "citizen"); },
			}
		],
		"policies.retirement.kills": [
			{
				title: "Champion Gladiatrix Retirement",
				get text() { return `奴隶在斗坑中杀死 ${V.policies.retirement.kills === 0 ? "a set number" : num(V.policies.retirement.kills)} 名同伴奴隶后，将获得自由作为奖励。`; },
				get activatedText() {
					const el = new DocumentFragment();
					let div = document.createElement("div");
					el.append(`奴隶在坑中杀死${num(V.policies.retirement.kills)}名同伴后，就会获得自由作为奖赏。`);
					div.append(`设置新的退休要求：`);
					div.append(
						App.UI.DOM.makeElement(
							"div",
							App.UI.DOM.makeTextBox(
								V.policies.retirement.kills,
								v => {
									V.policies.retirement.kills = Math.clamp(v, 1, 1e6);
									App.UI.reload();
								},
								true
							),
							"indent"
						)
					);
					el.append(div);
					return el;
				},
				enable: 3,
				get requirements() { return (V.policies.retirement.fate === "citizen"); },
			}
		],
		"policies.retirement.income": [
			{
				title: "Purchase Retirement",
				get text() { return `奴隶一旦赚够扣除所有开销后的${V.policies.retirement.income === 0 ? "a set amount" : cashFormat(V.policies.retirement.income)}，就能买回自由。`; },
				get activatedText() {
					const el = new DocumentFragment();
					let div = document.createElement("div");
					el.append(`奴隶赚到${cashFormat(V.policies.retirement.income)}并扣除任何开销后，可以用自由来购买。`);
					div.append(`设置新的退休要求：`);
					div.append(
						App.UI.DOM.makeElement(
							"div",
							App.UI.DOM.makeTextBox(
								V.policies.retirement.income,
								v => {
									V.policies.retirement.income = Math.clamp(v, 1, 1e12);
									App.UI.reload();
								},
								true
							),
							"indent"
						)
					);
					el.append(div);
					return el;
				},
				enable: 2_000_000,
				get requirements() { return (V.policies.retirement.fate === "citizen"); },
			}
		],
	},
	MenialRetirementPolicies: {
		"policies.retirement.menial2Citizen": [
			{
				get title() {
					const el = new DocumentFragment();
					if (V.policies.retirement.menial2Citizen !== 1) {
						let div = document.createElement("div");
						let span = document.createElement("span");
						span.style.fontWeight = "bold";
						span.textContent = `No Menial Retirement Plan`;
						div.append(span);

						span = document.createElement("span");
						span.style.fontWeight = "normal";
						span.textContent = `：若不规定杂役奴隶的退休年龄，他们将一直是奴隶，直到死亡或以其他方式获得自由`;
						div.append(span);
						el.append(div);
					}
					el.append("Redefined Mandatory Menial Retirement Age");
					return el;
				},
				get text() {
					const el = new DocumentFragment();
					el.append(`你将把拱城苦役奴隶的退休年龄定为`);
					el.append(
						App.UI.DOM.makeElement(
							"div",
							App.UI.DOM.makeTextBox(
								V.customMenialRetirementAge,
								v => {
									const age = Math.clamp(v, 20, 120);
									V.customMenialRetirementAge = age;
									V.customRetirementAge = Math.clamp(V.customRetirementAge, 20, V.customMenialRetirementAge);
									if (V.customMenialRetirementAge < 45) {
										V.retirementAge = V.customMenialRetirementAge;
									}
									App.UI.reload();
								},
								true
							),
							"indent"
						)
					);
					return el;
				},
			},
			{
				title: "Menial Slave Citizen Retirement",
				activatedTitle: "Mandatory Menial Retirement Age",
				text: `所有奴隶主都必须向账户缴款，以便在其奴隶退休后作为下层公民供养他们。`,
				get activatedText() { return `你已经将你生态建筑中杂役奴隶的退休年龄设定为${V.customMenialRetirementAge}。`; },
				get requirements() { return (!FutureSocieties.isActive("FSDegradationist")); },
				note: `将为所有杂役奴隶增加维护费用`,
				onImplementation: function() { if (V.citizenRetirementTrigger === 0) { V.citizenRetirementTrigger = 1; } },
				onRepeal: function() { V.customMenialRetirementAge = 45; }
			}
		],
	},
	FutureSocietiesTab: {
		"policies.culturalOpenness": [
			{
				title: "Cultural Openness",
				text: "你将促进各生态建筑之间的思想交流，增加你的生态建筑与邻邦之间的文化交融。",
				activatedText: "你正在促进各生态建筑之间的思想交流，增加你的生态建筑与邻邦之间的文化交融。",
				get requirements() { return (V.arcologies.length > 1); },
			},
			{
				title: "Cultural Defensiveness",
				text: "你将尽最大努力压制生态建筑之间的思想交流，减少你的生态建筑与相邻生态建筑之间的文化交融。",
				activatedText: " 你正竭尽全力抑制各生态建筑之间的思想交流，减少你的生态建筑与其邻近生态建筑之间的文化交融。",
				get requirements() { return (V.arcologies.length > 1); },
				enable: -1,
			},
		],
	},
	FSGenderFundamentalist: {
		"arcologies[0].FSGenderFundamentalistLawBeauty": [
			{
				// Sets fashionable boobs size to between 500 and 800 inclusive
				// Sets fashionable butt size to between 3 and 4 inclusive
				// If combined with FSAssetExpansionist
				// Sets fashionable boobs size to between 1600 and 4300 inclusive
				// Sets fashionable butt size to between 5 and 8 inclusive
				title: "Fashionable Feminine Ideal",
				titleClass: "lime",
				text: "你会尽力开创一种时尚：优雅的女孩，拥有恰到好处的胸和臀。",
				activatedText: "你正尽力维持一种时尚：优雅的女孩，拥有恰到好处的胸和臀。",
				get requirements() {
					return (
						V.arcologies[0].FSSlimnessEnthusiastLaw === 0 &&
						V.arcologies[0].FSHedonisticDecadenceLaw2 === 0 &&
						V.arcologies[0].FSGenderFundamentalist > 20
					);
				},
			}
		],
		"arcologies[0].FSGenderFundamentalistLawBimbo": [
			{
				title: "Traditional Education",
				titleClass: "lime",
				text: "你会尽力提醒社会，女人不需要受教育也能服侍她的男人。",
				activatedText: "女性不需要接受教育就能履行她们在社会中的角色。",
				get requirements() { return (V.arcologies[0].FSGenderFundamentalist >= 60); },
			}
		],
		"arcologies[0].FSGenderFundamentalistSMR": [
			{
				title: "Mandatory Feminization SMR",
				titleClass: "lime",
				text: "为了在生态建筑中出售，凡是有阴茎的奴隶都必须摘除睾丸。",
				get requirements() { return (V.arcologies[0].FSGenderFundamentalist >= 40); },
				note: `Will help advance Gender Fundamentalism`
			}
		],
	},
	FSGenderRadicalist: {
		"arcologies[0].FSGenderRadicalistLawBeauty": [
			{
				// Sets fashionable boobs size to between 500 and 800 inclusive
				// Sets fashionable butt size to between 3 and 4 inclusive
				// If combined with FSAssetExpansionist
				// Sets fashionable boobs size to between 1600 and 4300 inclusive
				// Sets fashionable butt size to between 5 and 8 inclusive
				title: "Fashionable Feminine Aspiration",
				titleClass: "lime",
				text: "你会尽力开创一种时尚：把奴隶变成优雅的女孩，同时拥有恰到好处的胸臀曲线。",
				activatedText: "你正尽力维持一种时尚：把奴隶变成优雅的女孩，同时拥有恰到好处的胸臀曲线。",
				get requirements() {
					return (
						V.arcologies[0].FSSlimnessEnthusiastLaw === 0 &&
						V.arcologies[0].FSHedonisticDecadenceLaw2 === 0 &&
						V.arcologies[0].FSGenderRadicalist > 20
					);
				},
			}
		],
		"arcologies[0].FSGenderRadicalistLawFuta": [
			{
				title: "Futanari Focused Radicalism",
				titleClass: "lime",
				text: "你将用阴茎和阴道鼓励对奴隶的崇拜。",
				activatedText: "你正在鼓励对拥有两个 dick 和 pussy 的奴隶的崇拜，这是性别激进主义。",
				enable: 1,
				get requirements() {
					return (
						V.seeDicks !== 0 &&
						V.seeDicks !== 100 &&
						V.arcologies[0].FSGenderRadicalist > 60 &&
						V.arcologies[0].FSGenderRadicalistLawFuta === 0
					);
				},
				note: `将影响市民对扶她的欣赏程度`
			},
			{
				title: "Cock and Balls Focused Radicalism",
				titleClass: "lime",
				text: "你将鼓励人们欣赏坚挺的阴茎和晃动的睾丸。",
				activatedText: "你正在鼓励性别激进主义欣赏勃起的阴茎和晃动的睾丸。",
				enable: 2,
				get requirements() {
					return (
						V.seeDicks !== 0 &&
						V.arcologies[0].FSGenderRadicalist > 60 &&
						V.arcologies[0].FSGenderRadicalistLawFuta === 0
					);
				},
				note: `将影响奴隶对市民的吸引力`
			},
			{
				title: "Bottom Heavy Radicalism",
				titleClass: "lime",
				text: "你会鼓励欣赏宽胯、丰满的臀部、大肛门和娴熟的括约肌。",
				activatedText: "你正鼓励人们欣赏宽胯、丰满的臀部、大肛门和娴熟的括约肌。",
				enable: 3,
				get requirements() {
					return (
						V.seeDicks !== 0 &&
						V.arcologies[0].FSGenderRadicalist > 60 &&
						V.arcologies[0].FSSlimnessEnthusiastLaw === 0 &&
						V.arcologies[0].FSSlimnessEnthusiastFoodLaw === 0 &&
						V.arcologies[0].FSGenderRadicalistLawFuta === 0
					);
				},
				note: `将影响奴隶对市民的吸引力`
			},
			{
				title: "Femboy Focused Radicalism",
				titleClass: "lime",
				text: "你将鼓励对可爱、平坦胸脯的奴隶的欣赏，这些奴隶有小的男性生殖器且没有阴道。",
				activatedText: "你在鼓励对可爱、平坦胸脯的奴隶的欣赏，这些奴隶有小的男性生殖器且没有阴道。",
				enable: 4,
				get requirements() {
					return (
						V.seeDicks !== 0 &&
						V.arcologies[0].FSGenderRadicalist > 60 &&
						V.arcologies[0].FSHedonisticDecadenceLaw2 === 0 &&
						V.arcologies[0].FSGenderRadicalistLawFuta === 0
					);
				},
				note: `将影响奴隶对市民的吸引力`
			},
		],
	},
	FSPaternalist: {
		"arcologies[0].FSPaternalistSMR": [
			{
				title: "Human Dignity SMR",
				titleClass: "lime",
				text: "奴隶市场将被要求对送来的奴隶给予还算合理的待遇。",
				activatedText: "奴隶市场必须合理善待新来的奴隶。",
				get requirements() { return (V.arcologies[0].FSDegradationistSMR === 0 && V.arcologies[0].FSPaternalist >= 40); },
				note: `将降低方舟城的繁荣度，并有助于推进父权主义`
			}
		],
		"arcologies[0].FSPaternalistLaw": [
			{
				title: "Good Treatment Subsidy",
				titleClass: "lime",
				text: "善待奴隶的奴隶主将获得租金减免。",
				activatedText: "善待奴隶的奴隶主可获得租金减免。",
				get requirements() { return (V.arcologies[0].FSPaternalist >= 60); },
				note: `将减少你的租金收入`
			}
		],
	},
	FSDegradationist: {
		"arcologies[0].FSDegradationistSMR": [
			{
				title: "Agonizing Induction SMR",
				titleClass: "lime",
				text: "奴隶市场将需要严厉惩罚新奴隶，仅仅是为了让他们熟悉痛苦。",
				activatedText: "奴隶市场必须严厉惩罚新奴隶，仅仅是为了让他们熟悉痛苦。",
				get requirements() { return (V.arcologies[0].FSPaternalistSMR === 0 && V.arcologies[0].FSDegradationist >= 40); },
				note: `将有助于推进堕落主义`
			}
		],
		"arcologies[0].FSDegradationistLaw": [
			{
				title: "Universal Arcade Access Mandate",
				titleClass: "lime",
				text: "奴隶主将被要求允许其低等奴隶使用性爱拱廊。",
				activatedText: "奴隶主须允许其杂役奴隶使用性爱游乐厅。",
				get requirements() { return (V.arcologies[0].FSDegradationist >= 90); },
				note: `将降低劳动效率，损害生态建筑的繁荣，并增加每名苦役奴隶的成本。`
			}
		],
	},
	FSIntellectualDependency: {
		"arcologies[0].FSIntellectualDependencySMR": [
			{
				title: "Dependency SMR",
				titleClass: "lime",
				text: "为了在生态建筑中出售，奴隶必须无法通过一项简单的智力测试。",
				activatedText: "为了在生态建筑中出售，奴隶必须未通过简单的智力测试。",
				get requirements() { return (V.arcologies[0].FSIntellectualDependency >= 40); },
				onImplementation: function() {
					V.policies.SMR.intelligence.basicSMR = 0;
					V.policies.SMR.intelligence.qualitySMR = 0;
				},
				get note() {
					let t = `Will help advance Intellectual Dependency`;
					if (V.policies.SMR.intelligence.basicSMR !== 0 || V.policies.SMR.intelligence.qualitySMR !== 0) {
						t += `，并将废除干涉智力规定的法规`;
					}
					return t;
				}
			}
		],
		"arcologies[0].FSIntellectualDependencyLawBeauty": [
			{
				title: "Bimbo Body Complement",
				titleClass: "lime",
				text: "你将尽力开启对刻板印象中无脑性感女郎身材的欣赏。",
				activatedText: "你在鼓励人们欣赏刻板的花瓶女身材。",
				get requirements() { return (V.arcologies[0].FSIntellectualDependency >= 60); },
				note: `将极大影响社会对奴隶美貌的看法`
			}
		],
		"arcologies[0].FSIntellectualDependencyLaw": [
			{
				title: "Invalid Protection Act",
				titleClass: "lime",
				text: "根据法律，任何未能通过标准化智力测试且尚不是被扶养人的人，都将为了自身福祉而被奴役。",
				get requirements() { return (V.arcologies[0].FSIntellectualDependency >= 80); },
				note: `会将一些移民转化为苦力奴隶，并小幅提升声望`
			}
		],
	},
	FSSlaveProfessionalism: {
		"arcologies[0].FSSlaveProfessionalismSMR": [
			{
				title: "Head Start SMR",
				titleClass: "lime",
				text: "为了能在生态建筑中出售，奴隶必须通过一门严格的课程，使其技能和仪态达到标准。",
				get requirements() { return (V.arcologies[0].FSIntellectualDependencySMR === 0 && V.arcologies[0].FSSlaveProfessionalism >= 40); },
				note: `Will help advance Slave Professionalism`
			}
		],
		"arcologies[0].FSSlaveProfessionalismLaw": [
			{
				title: "Mandatory Intelligence Screening",
				titleClass: "lime",
				text: "公民必须定期通过智力测试，否则将被逐出生态建筑。",
				activatedText: "公民必须定期通过智力测试，否则将被逐出生态建筑。",
				get requirements() { return (V.arcologies[0].FSSlaveProfessionalism >= 90); },
				onImplementation: function() {
					if (V.FSSlaveProfLawTrigger === 0) {
						V.FSSlaveProfLawTrigger = 1;
					}
				},
				note: `会减少公民数量并降低移民，但留下的人将促进弧光城的繁荣`
			}
		],
	},
	FSBodyPurist: {
		"arcologies[0].FSBodyPuristSMR": [
			{
				title: "Body Purity SMR",
				titleClass: "lime",
				text: "为了在你的生态建筑中出售，奴隶将被移除植入物和身体改造。",
				activatedText: "为了在你的生态建筑中出售，奴隶必须被移除植入物和身体改造。",
				note: `Will help advance Body Purism`,
				get requirements() { return (V.arcologies[0].FSBodyPurist >= 40); },
			}
		],
		"arcologies[0].FSBodyPuristLaw": [
			{
				title: "Drug Purity Mandate",
				titleClass: "lime",
				text: "生态建筑中的所有毒品都将接受严格的纯度检测。",
				activatedText: "生态城中的所有药物都必须通过严格的纯度检测。",
				get requirements() { return (V.arcologies[0].FSBodyPurist >= 90); },
				note: `将减少奴隶贸易利润，损害生态建筑群的繁荣`
			}
		],
		"arcologies[0].FSBodyPuristCatLaw": [
			{
				title: "Nonhuman Purity Standards",
				titleClass: "lime",
				text: "开展有针对性的社会工程，让未经改造的猫娘迎合身体纯净主义者的品味。",
				activatedText: "猫娘自有一种独特的美，只要她们纯洁自然，就会被视为漂亮。",
				get requirements() { return (V.puristRiotDone === 1); },
				onImplementation: function() {
					repX(-2000, "policies");
				},
				note: `将损害你的声誉，但会改变审美标准，使天然猫娘被接受`
			}
		],
	},
	FSTransformationFetishist: {
		"arcologies[0].FSTransformationFetishistSMR": [
			{
				title: "Mandatory Bimbofication SMR",
				titleClass: "lime",
				text: "为了在你的摩天大楼中出售，奴隶必须被赋予一对假乳房和假臀部。",
				activatedText: "为了在你的摩天大楼中出售，奴隶必须被赋予一对假乳房和假臀部。",
				note: `Will help advance Transformation Fetishism`,
				get requirements() { return (V.arcologies[0].FSTransformationFetishist >= 40); },
			}
		],
	},
	FSYouthPreferentialist: {
		"arcologies[0].FSYouthPreferentialistSMR": [
			{
				title: "Respect for Youth SMR",
				titleClass: "lime",
				text: " 你的生态建筑中的奴隶市场必须谨慎对待年幼的奴隶。",
				activatedText: "你的生态建筑中的奴隶市场必须小心对待年幼奴隶。",
				note: `Will help advance Youth Preferentialism`,
				get requirements() { return (V.arcologies[0].FSYouthPreferentialist >= 40); },
			}
		],
		"arcologies[0].FSYouthPreferentialistLaw": [
			{
				title: "Youthful Citizen Subsidy",
				titleClass: "lime",
				text: "年轻市民将获得租金减免。",
				activatedText: "年轻公民可享受租金减免。",
				get requirements() { return (V.arcologies[0].FSYouthPreferentialist >= 90); },
				note: `将减少你的租金收入`
			}
		],
	},
	FSMaturityPreferentialist: {
		"arcologies[0].FSMaturityPreferentialistSMR": [
			{
				title: "Respect for Maturity SMR",
				titleClass: "lime",
				text: "你生态城中的奴隶市场必须妥善对待成熟奴隶。",
				activatedText: "你的生态建筑中的奴隶市场必须妥善对待成年奴隶。",
				note: `Will help advance Maturity Preferentialism`,
				get requirements() { return (V.arcologies[0].FSMaturityPreferentialist >= 40); },
			}
		],
		"arcologies[0].FSMaturityPreferentialistLaw": [
			{
				title: "Mature Citizen Subsidy",
				titleClass: "lime",
				text: "年长市民将获得租金减免。",
				activatedText: "年长公民可享受租金减免。",
				get requirements() { return (V.arcologies[0].FSMaturityPreferentialist >= 90); },
				note: `将减少你的租金收入`
			}
		],
	},
	FSPetiteAdmiration: {
		"arcologies[0].FSPetiteAdmirationSMR": [
			{
				title: "Small Details SMR",
				titleClass: "lime",
				text: "为了在生态建筑中出售，奴隶必须达到身高要求。",
				activatedText: "要在生态建筑中出售，奴隶必须达到身高要求。",
				get requirements() { return (V.arcologies[0].FSPetiteAdmiration >= 40); },
				onImplementation: function() {
					if (V.policies.SMR.height.advancedSMR > 0) {
						V.policies.SMR.height.advancedSMR = 0;
					}
					if (V.policies.SMR.height.basicSMR > 0) {
						V.policies.SMR.height.basicSMR = 0;
					}
				},
				get note() {
					let t = `Will help advance Petite Admiration`;
					if (V.policies.SMR.height.basicSMR > 0 || V.policies.SMR.height.advancedSMR !== 0) {
						t += `，并将废除干涉身高规定的法规`;
					}
					return t;
				}
			}
		],
		"arcologies[0].FSPetiteAdmirationLaw2": [
			{
				title: "Relative Height Clause",
				titleClass: "lime",
				text: "你会尽力推崇对相对身高的偏好，而不是严格的身高界限。",
				activatedText: "审美标准基于相对预期身高，而非严格的界限。",
				get requirements() { return (V.arcologies[0].FSPetiteAdmiration >= 60); },
				note: `会降低美貌标准，使其更容易达到，但可能暴露出作弊者`
			}
		],
		"arcologies[0].FSPetiteAdmirationLaw": [
			{
				title: "Big & Small Subsidy",
				titleClass: "lime",
				text: "公民若饲养奴隶并选择比自己矮得多的伴侣，将获得租金减免。",
				activatedText: "公民若饲养比自己矮得多的奴隶，可享受租金减免。",
				get requirements() { return (V.arcologies[0].FSPetiteAdmiration >= 90); },
				note: `将减少你的租金收入`
			}
		],
	},
	FSStatuesqueGlorification: {
		"arcologies[0].FSStatuesqueGlorificationSMR": [
			{
				title: "You Must Be This Tall SMR",
				titleClass: "lime",
				text: "要在生态建筑中出售，奴隶必须达到身高要求。",
				activatedText: "为了在生态建筑中出售，奴隶必须符合身高要求。",
				onImplementation: function() {
					if (V.policies.SMR.height.advancedSMR < 0) {
						V.policies.SMR.height.advancedSMR = 0;
					}
					if (V.policies.SMR.height.basicSMR < 0) {
						V.policies.SMR.height.basicSMR = 0;
					}
				},
				get note() {
					let t = `Will help advance Statuesque Glorification`;
					if (V.policies.SMR.height.basicSMR < 0 || V.policies.SMR.height.advancedSMR !== 0) {
						t += `，并将废除干涉身高规定的法规`;
					}
					return t;
				},
				get requirements() { return (V.arcologies[0].FSStatuesqueGlorification >= 40); },
			}
		],
		"arcologies[0].FSStatuesqueGlorificationLaw2": [
			{
				title: "Relative Height Clause",
				titleClass: "lime",
				text: "你将尽最大努力把重点放在相对身高上，而不是严格的截止线。",
				activatedText: "审美标准基于相对预期身高，而非严格的界限。",
				get requirements() { return (V.arcologies[0].FSStatuesqueGlorification >= 60); },
				note: `将通过让美貌标准更容易达到来削弱这些标准`
			}
		],
		"arcologies[0].FSStatuesqueGlorificationLaw": [
			{
				title: "Height Makes Right",
				titleClass: "lime",
				text: "高个子公民将获得租金减免，费用由矮个子公民承担。",
				activatedText: "高个公民可以享受减免租金，代价由矮个公民承担。",
				get requirements() { return (V.arcologies[0].FSStatuesqueGlorification >= 90); },
			}
		],
	},
	// Has a general fashion target of boobs at maximum 400 and butt at maximum 2
	FSSlimnessEnthusiast: {
		"arcologies[0].FSSlimnessEnthusiastSMR": [
			{
				title: "Physical Fitness SMR",
				titleClass: "lime",
				text: "为了在生态建筑中出售，胖乎乎的奴隶必须先被迫锻炼。",
				activatedText: "为了能在生态建筑中出售，胖奴隶必须先被迫锻炼身体。",
				get requirements() { return (V.arcologies[0].FSSlimnessEnthusiast >= 40); },
			}
		],
		"arcologies[0].FSSlimnessEnthusiastLaw": [
			{
				// Sets fashionable boobs size to a maximum of 300
				// Sets fashionable butt size to a maximum of 1
				title: "Flat Feminine Ideal",
				titleClass: "lime",
				text: "你将尽力开创一种适合优雅女孩的时尚：恰到好处的胸臀，却又一点没有！",
				activatedText: "你正尽力推广一种适合优雅女孩的时尚：恰到好处的胸臀，却又一点没有！",
				get requirements() {
					return (
						V.arcologies[0].FSGenderRadicalistLawBeauty === 0 &&
						V.arcologies[0].FSGenderFundamentalistLawBeauty === 0 &&
						V.arcologies[0].FSGenderRadicalistLawFuta !== 3 &&
						V.arcologies[0].FSHedonisticDecadenceLaw2 === 0 &&
						V.arcologies[0].FSSlimnessEnthusiast > 20
					);
				},
				note: `平胸奴隶对市民的吸引力将提高`
			}
		],
		"arcologies[0].FSSlimnessEnthusiastFoodLaw": [
			{
				title: "Asset Slimming Food",
				titleClass: "lime",
				text: "奴隶食品的生产将被要求遵循一种配方，使奴隶保持苗条匀称，减少其胸臀上令人作呕的赘肉生长。",
				activatedText: "你已标准化了一份奴隶食谱，让你的所有物保持匀称苗条，减少生态建筑中胸臀过大的情况。",
				get requirements() {
					return (
						V.arcologies[0].FSGenderRadicalistLawBeauty === 0 &&
						V.arcologies[0].FSGenderFundamentalistLawBeauty === 0 &&
						V.arcologies[0].FSGenderRadicalistLawFuta !== 3 &&
						V.arcologies[0].FSHedonisticDecadenceLaw2 === 0 &&
						V.arcologies[0].FSSlimnessEnthusiast > 20
					);
				},
				note: `奴隶将难以发育超过理想的胸臀尺寸。`
			}
		],
	},
	// Has a general fashion target of boobs at minimum 1000 unmodded and butt at minimum 6
	// If combined with FSTransformationFetishist these targets can include implants
	FSAssetExpansionist: {
		"arcologies[0].FSAssetExpansionistSMR": [
			{
				title: "Asset Expansion SMR",
				titleClass: "lime",
				text: "为了在生态建筑中出售，奴隶将不得不使用生长激素来扩张他们的资产。",
				activatedText: "为了在生态建筑中出售，奴隶必须用生长激素扩充其资产。",
				get requirements() { return (V.arcologies[0].FSAssetExpansionist >= 40); },
			}
		],
	},
	FSPastoralist: {
		"arcologies[0].FSPastoralistSMR": [
			{
				title: "Universal Slave Lactation SMR",
				titleClass: "lime",
				text: "为了在 建筑学 中出售，奴隶将被要求积极地哺乳。",
				activatedText: "为了能在弧形建筑中出售，奴隶必须积极地泌乳。",
				note: `将有助于推进畜牧主义`,
				get requirements() { return (V.arcologies[0].FSPastoralist >= 40); },
			}
		],
		"arcologies[0].FSPastoralistLaw": [
			{
				title: "Animal Products Ban",
				titleClass: "lime",
				text: "与奴隶体液相竞争的动物制品将被禁止。",
				activatedText: "与奴隶体液相竞争的动物制品被禁止。",
				get requirements() { return (V.arcologies[0].FSPastoralist >= 90); },
				note: `将降低市场自由度，损害生态建筑群的繁荣`
			}
		],
	},
	FSPhysicalIdealist: {
		"arcologies[0].FSPhysicalIdealistSMR": [
			{
				title: "Lifting SMR",
				titleClass: "lime",
				get text() {
					let t = `要在生态建筑中出售，奴隶将必须`;
					if (V.arcologies[0].FSPhysicalIdealistLaw) {
						t += ` toned.`;
					} else {
						t += ` bulked.`;
					}
					return t;
				},
				get activatedText() {
					let t = `为了在生态建筑中出售，奴隶必须 `;
					if (V.arcologies[0].FSPhysicalIdealistLaw) {
						t += ` toned.`;
					} else {
						t += ` bulked.`;
					}
					return t;
				},
				note: `Will help advance Physical Idealism`,
				get requirements() { return (V.arcologies[0].FSPhysicalIdealist >= 40); },
			}
		],
		"arcologies[0].FSPhysicalIdealistLaw": [
			{
				title: "Fit Feminine Ideal",
				titleClass: "lime",
				text: "你将尽力开创一种适合健美健康女孩的时尚，拥有恰到好处的肌肉线条。",
				activatedText: "你正尽力推广一种适合健美健康女孩的时尚，拥有恰到好处的肌肉线条。",
				get requirements() {
					return (
						V.arcologies[0].FSHedonisticDecadenceLaw2 === 0 &&
						V.arcologies[0].FSHedonisticDecadenceStrongFat === 0 &&
						V.arcologies[0].FSPhysicalIdealistStrongFat === 0 &&
						V.arcologies[0].FSPhysicalIdealist >= 60
					);
				},
				note: `将极大影响社会对奴隶美貌的看法`
			}
		],
		"arcologies[0].FSPhysicalIdealistStrongFat": [
			{
				title: "Strongfat Feminine Ideal",
				titleClass: "lime",
				text: "你将尽力开创一种适合强壮女孩的时尚，肌肉外覆着一层厚厚的脂肪。",
				activatedText: "你正尽力推广一种适合强壮女孩的时尚，肌肉外覆着一层厚厚的脂肪。",
				get requirements() {
					return (
						V.arcologies[0].FSPhysicalIdealistLaw === 0 &&
						V.arcologies[0].FSPhysicalIdealist >= 60
					);
				 },
				note: `将极大影响社会对奴隶美貌的看法`
			}
		],
	},
	FSHedonisticDecadence: {
		"arcologies[0].FSHedonisticDecadenceSMR": [
			{
				title: "Corpulence SMR",
				titleClass: "lime",
				text: "为了在生态建筑中出售，奴隶必须体态丰满。",
				activatedText: "为了在生态建筑中出售，奴隶必须是丰满的。",
				note: `Will help advance Hedonistic Decadence`,
				get requirements() { return (V.arcologies[0].FSHedonisticDecadence >= 40); },
			}
		],
		"arcologies[0].FSHedonisticDecadenceLaw2": [
			{
				// Sets fashionable boobs size to a minimum of 2000
				// Sets fashionable butt size to a minimum of 5
				title: "Rotund Feminine Ideal",
				titleClass: "lime",
				text: "你将尽你所能开始一种厚实女孩的时尚，她们有柔软的腹部、大屁股和丰腴的胸部。",
				activatedText: "你正尽你所能维持一种厚实女孩的时尚，她们有柔软的腹部、大屁股和丰腴的胸部。",
				get requirements() {
					return (
						V.arcologies[0].FSSlimnessEnthusiastLaw === 0 &&
						V.arcologies[0].FSSlimnessEnthusiastFoodLaw === 0 &&
						V.arcologies[0].FSGenderRadicalistLawBeauty === 0 &&
						V.arcologies[0].FSGenderFundamentalistLawBeauty === 0 &&
						V.arcologies[0].FSPhysicalIdealistLaw === 0 &&
						V.arcologies[0].FSGenderRadicalistLawFuta !== 3 &&
						V.arcologies[0].FSHedonisticDecadence >= 60
					);
				},
				note: `将极大影响社会对奴隶美貌的看法`
			}
		],
		"arcologies[0].FSHedonisticDecadenceStrongFat": [
			{
				title: "Fat n' Strong Feminine Ideal",
				titleClass: "lime",
				text: "你会尽力掀起一股追捧胖女孩的潮流——她们脂肪下有着结实的肌肉。",
				activatedText: "你正尽力维持对丰满强壮女孩的审美风尚。",
				get requirements() {
					return (
						V.arcologies[0].FSPhysicalIdealistLaw === 0 &&
						V.arcologies[0].FSHedonisticDecadence >= 60
					);
				},
				note: `将极大影响社会对奴隶美貌的看法`
			}
		],
		"arcologies[0].FSHedonisticDecadenceLaw": [
			{
				title: "Life's Joys Subsidy",
				titleClass: "lime",
				text: "食品摊贩将获得租金和运营费用减免。",
				activatedText: "食品摊贩可获得降低的租金和运营费用。",
				get requirements() { return (V.arcologies[0].FSHedonisticDecadence >= 90); },
				note: `将提升繁荣度，但会降低租金收入——裁缝可能会看到生意增加`
			}
		],
	},
	FSChattelReligionist: {
		"arcologies[0].FSChattelReligionistSMR": [
			{
				title: "Consecration by Public Use SMR",
				titleClass: "lime",
				text: "为了在生态建筑中出售，奴隶将被提供给公众使用一天。",
				activatedText: "为了在生态建筑中出售，奴隶必须被提供给公众使用一天。",
				note: `Will help advance Chattel Religionism`,
				get requirements() { return (V.arcologies[0].FSChattelReligionist >= 40); },
			}
		],
		"arcologies[0].FSChattelReligionistLaw": [
			{
				title: "Official Religion",
				titleClass: "lime",
				text: "你将被奉为一个充满活力的蓄奴宗教的先知。",
				activatedText: "你被奉为一个充满活力的蓄奴宗教的先知。",
				get requirements() { return (V.arcologies[0].FSChattelReligionist >= 90); },
				note: `将提升你的声望`
			}
		],
		"arcologies[0].FSChattelReligionistLaw2": [
			{
				title: "Holy Nudism",
				titleClass: "lime",
				text: "宗教服饰标准将从端庄转向暴露。",
				activatedText: "宗教着装标准强调暴露而非端庄。",
				get requirements() { return (V.arcologies[0].FSChattelReligionist >= 60); },
				note: `除了裸露外，某些暴露的宗教主题服装，包括契约习惯服，仍将被视为可接受的着装。`
			}
		],
		"arcologies[0].FSChattelReligionistCreed": [
			{
				title: "Chattel Religionist Creed",
				titleClass: "lime",
				get text() {
					let t = `你的生态建筑中的奴隶宗教主义将信奉由${V.nicaea.name}确立的信条，该信条尊崇`;
					if (V.nicaea.focus === "slaves") {
						t += ` slaves,`;
					} else {
						t += ` slaveowners,`;
					}
					t += ` enhances`;
					if (V.nicaea.assignment === Job.WHORE) {
						t += ` prostitution,`;
					} else if (V.nicaea.assignment === Job.PUBLIC) {
						t += ` public service,`;
					} else {
						t += ` fucktoy duty,`;
					}
					t += ` and respects`;
					if (V.nicaea.achievement === "slaves") {
						t += ` 拥有许多性奴隶`;
					} else if (V.nicaea.achievement === "devotion") {
						t += ` worshipful slaves.`;
					} else {
						t += ` trusting slaves.`;
					}
					t += ` The creed is`;
					if (V.nicaea.power > 1) {
						t += ` strong.`;
					} else {
						t += ` somewhat weak.`;
					}
					return t;
				},
				get activatedText() {
					let t = `你方拱形都市中的动产宗教主义信奉由${V.nicaea.name}确立的信条，该信条尊崇`;
					if (V.nicaea.focus === "slaves") {
						t += ` slaves,`;
					} else {
						t += ` slaveowners,`;
					}
					t += ` enhances`;
					if (V.nicaea.assignment === Job.WHORE) {
						t += ` prostitution,`;
					} else if (V.nicaea.assignment === Job.PUBLIC) {
						t += ` public service,`;
					} else {
						t += ` fucktoy duty,`;
					}
					t += ` and respects`;
					if (V.nicaea.achievement === "slaves") {
						t += ` 拥有许多性奴隶`;
					} else if (V.nicaea.achievement === "devotion") {
						t += ` worshipful slaves.`;
					} else {
						t += ` trusting slaves.`;
					}
					t += ` The creed is`;
					if (V.nicaea.power > 1) {
						t += ` strong.`;
					} else {
						t += ` somewhat weak.`;
					}
					return t;
				},
				onRepeal: function() {
					cashX(-10000, "policies");
					repX(-2000, "policies");
				},
				hide: {ifActivated: 0}, // Manual activation is not possible.
				activatedNote: `废除该政策的成本是实施它的两倍`
			}
		],
	},
	FSRomanRevivalist: {
		"arcologies[0].FSRomanRevivalistSMR": [
			{
				title: "Market Slave Expendability SMR",
				titleClass: "lime",
				text: "鼓励奴隶市场立即在角斗中处理掉低质量杂役奴隶。",
				activatedText: "鼓励奴隶市场立即在角斗中处理掉低质量杂役奴隶。",
				note: `Will help advance Roman Revivalism`,
				get requirements() { return (V.arcologies[0].FSRomanRevivalist >= 40); },
			}
		],
		"arcologies[0].FSRomanRevivalistLaw": [
			{
				title: "Republican Military Establishment",
				titleClass: "lime",
				text: "所有有地位的公民都必须亲自参与国家防御。",
				activatedText: "所有有身份地位的公民都必须亲自参与保卫国家。",
				get requirements() { return (V.arcologies[0].FSRomanRevivalist >= 90); },
				note: `将在危机期间提升你的巨构城市的战斗力`
			}
		],
	},
	FSAztecRevivalist: {
		"arcologies[0].FSAztecRevivalistSMR": [
			{
				title: "Captured and Incorrigible Slaves Tribute",
				titleClass: "lime",
				text: "所有被抓捕且屡教不改的奴隶都将被献上祭坛作为祭品。",
				activatedText: "所有被抓捕且屡教不改的奴隶都必须被献上祭坛作为祭品。",
				note: `Will help advance Aztec Revivalism`,
				get requirements() { return (V.arcologies[0].FSAztecRevivalist >= 40); },
			}
		],
		"arcologies[0].FSAztecRevivalistLaw": [
			{
				title: "Mandatory Artisan Training",
				titleClass: "lime",
				text: "公民若要继承或获得一门手艺，必须通过其中一所学院的必修课程。",
				activatedText: "公民若要继承或获得职业，必须通过其中一所学院的必修课程。",
				get requirements() { return (V.arcologies[0].FSAztecRevivalist >= 90); },
				note: `将在危机期间提升你的巨构城市的战斗力`
			}
		],
	},
	FSEgyptianRevivalist: {
		"arcologies[0].FSEgyptianRevivalistSMR": [
			{
				title: "Egyptian Cultural Induction SMR",
				titleClass: "lime",
				text: "为了在生态建筑中出售，奴隶将接受古埃及文化信条的教育。",
				activatedText: "为了在生态建筑中出售，奴隶必须接受古埃及文化信条的教育。",
				note: `Will help advance Egyptian Revivalism`,
				get requirements() { return (V.arcologies[0].FSEgyptianRevivalist >= 40); },
			}
		],
		"arcologies[0].FSEgyptianRevivalistLaw": [
			{
				title: "Pharaoh's Consort",
				titleClass: "lime",
				text: "你的首席女孩将获得作为你配偶的合法地位。",
				get activatedText() {
					if (S.HeadGirl) {
						const {his} = getPronouns(S.HeadGirl);
						return `你的首席女奴拥有你配偶的合法身份，提升了${his}的显赫地位。`;
					} else {
						return `尽管你目前没有首席女仆，她们会以你的配偶身份拥有法律地位，从而提升其地位。`;
					}
				},
				get requirements() { return (V.arcologies[0].FSEgyptianRevivalist >= 90); },
				note: `将提升你首席女奴的声望`
			}
		],
	},
	FSEdoRevivalist: {
		"arcologies[0].FSEdoRevivalistSMR": [
			{
				title: "Edo Cultural Induction SMR",
				titleClass: "lime",
				text: "为了在生态建筑中出售，奴隶必须接受江户日本文化信条的教导。",
				activatedText: "为了在生态建筑中出售，奴隶必须接受江户日本文化信条的教育。",
				note: `Will help advance Edo Revivalism`,
				get requirements() { return (V.arcologies[0].FSEdoRevivalist >= 40); },
			}
		],
		"arcologies[0].FSEdoRevivalistLaw": [
			{
				title: "Cultural Insularity",
				titleClass: "lime",
				text: "将保护生态建筑免受旧世界的影响。",
				activatedText: "保护生态建筑免受旧世界的影响，加速未来各种社会的接纳。",
				get requirements() { return (V.arcologies[0].FSEdoRevivalist >= 90); },
				note: `将加快所有未来社会的接受速度`
			}
		],
	},
	FSArabianRevivalist: {
		"arcologies[0].FSArabianRevivalistSMR": [
			{
				title: "Arabian Cultural Induction SMR",
				titleClass: "lime",
				text: "为了能在生态建筑中出售，奴隶将接受旧哈里发国文化信条的教导。",
				activatedText: "为了能在生态建筑中出售，奴隶必须接受旧哈里发国文化信条的教导。",
				note: `Will help advance Arabian Revivalism`,
				get requirements() { return (V.arcologies[0].FSArabianRevivalist >= 40); },
			}
		],
		"arcologies[0].FSArabianRevivalistLaw": [
			{
				title: "Jizya Tax",
				titleClass: "lime",
				text: "将提高未被同化公民的租金，从而加快未来所有社会的接纳速度。",
				activatedText: "提高未同化公民的租金，加快所有未来社会的接受速度。",
				get requirements() { return (V.arcologies[0].FSArabianRevivalist >= 90); },
				note: `将适度增加租金收入，并提高对未来所有社会的接受度`
			}
		],
	},
	FSChineseRevivalist: {
		"arcologies[0].FSChineseRevivalistSMR": [
			{
				title: "Imperial Cultural Induction SMR",
				titleClass: "lime",
				text: "为了在生态建筑城中出售，奴隶必须接受中华帝国文化信条的教导。",
				activatedText: "为了在生态建筑中出售，奴隶必须接受中华帝国文化信条的教育。",
				note: `Will help advance Chinese Revivalism`,
				get requirements() { return (V.arcologies[0].FSChineseRevivalist >= 40); },
			}
		],
		"arcologies[0].FSChineseRevivalistLaw": [
			{
				title: "Slave Administrator Enabling Law",
				titleClass: "lime",
				get text() {
					if (S.HeadGirl) {
						const {him} = getPronouns(S.HeadGirl);
						return `将赋予你的女班长相当大的法律权力，使${him}能完成更多的奴隶训练。`;
					} else {
						return `将赋予女班长相当大的法律权力，使她能完成更多的奴隶训练。`;
					}
				},
				get activatedText() {
					if (S.HeadGirl) {
						const {him} = getPronouns(S.HeadGirl);
						return `赋予您的女班长相当大的法律权力，使${him}能完成更多的奴隶训练。`;
					} else {
						return `赋予女班长相当大的法律权力，使她们能完成更多的奴隶训练。`;
					}
				},
				get requirements() { return (V.arcologies[0].FSChineseRevivalist >= 90); },
			}
		],
	},
	FSNeoImperialist: {
		"arcologies[0].FSNeoImperialistSMR": [
			{
				title: "Neo-Imperial Cultural Induction SMR",
				titleClass: "lime",
				text: "为了在生态建筑中出售，奴隶必须接受你融合社会的文化信条教育，并理解自己在新等级体系中的位置。",
				activatedText: "为了在生态建筑中出售，奴隶们会接受你融合社会文化信条的教导，并且必须证明他们理解自己在新等级制度中的位置。",
				get requirements() { return (V.arcologies[0].FSNeoImperialist >= 40); },
				note: `Will help advance Neo-Imperialism`
			}
		],
		"arcologies[0].FSNeoImperialistLaw1": [
			{
				title: "Neo-Imperial Knighthood",
				titleClass: "lime",
				text: "你巨构城市中的显要公民可被册封为帝国骑士，授予他们更高的地位和社会声望，以换取他们竭尽全力保卫你的巨构城市免受入侵，并率领公民民兵。",
				activatedText: "杰出的生态建筑公民已被你授予爵士头衔，获得微薄津贴以及显赫的帝国骑士贵族称号——并随之享有拥有个人纹章的权利——他们统领你公民的民兵，用血肉之躯在战场上冲锋陷阵，英勇地保卫着你的生态建筑。",
				get requirements() { return (V.arcologies[0].FSNeoImperialist >= 60); },
				note: `将在危机期间提升你的巨构城市的战斗力`
			}
		],
		"arcologies[0].FSNeoImperialistLaw2": [
			{
				title: "Neo-Imperial Baronies",
				titleClass: "lime",
				text: "你生态建筑中最精英的公民可以被授予帝国男爵头衔，代表你监管生态建筑的一部分。他们将从各自辖区的居民身上榨取租金，而你必须通过严密的监控与残酷的压榨，确保每一滴汗水都为你所用。在优生主义社会中，男爵只能从正式的精英阶层中挑选，确保他们与你一样，都是被精心培育出的完美个体，毫无例外。",
				activatedText: "你的生态建筑的社会精英已被授予帝国男爵的高级头衔，并获得了监管生态建筑各区块、收取租金以及向在其管理区域内生活和工作者执行你的法令的权利。他们不仅会从租金中抽走一部分作为私利，还以极其残酷的方式掌控着每一个角落。他们用鞭子抽打那些稍有不满的居民，用铁链锁住那些试图反抗的人，以血腥的手段镇压任何异见。他们对生态建筑各个区块的细致微观管理确保了整个系统运转得更加顺畅，并且许多小问题在任何人需要来找你之前就早已被碾碎在血泊之中，彻底消失得无影无踪。",
				get requirements() { return (V.arcologies[0].FSNeoImperialist >= 90); },
				note: `将适度提高租金`
			}
		],
	},
	FSAntebellumRevivalist: {
		"arcologies[0].FSAntebellumRevivalistSMR": [
			{
				title: "Antebellum Cultural Induction SMR",
				titleClass: "lime",
				text: "为了在生态建筑中出售，奴隶必须接受战前社会文化信条的教育。",
				activatedText: "为了在生态建筑中出售，奴隶必须接受战前社会文化信条的教育。",
				get requirements() { return (V.arcologies[0].FSAntebellumRevivalist >= 40); },
				note: `Will help advance Antebellum Revivalism`
			}
		],
		"arcologies[0].FSAntebellumRevivalistLaw1": [
			{
				title: "Affirm the Rights of Slaveowners",
				titleClass: "lime",
				text: "尽管在你的生态建筑中，奴隶主事实上已经是社会中最显赫的成员，但将奴隶主的权利正式写入法律这一象征性举措，将有助于确保他们的忠诚并吸引新的富裕公民。",
				activatedText: "奴隶主们对你心存感激，生态城也稳步吸引着新的富裕市民。",
				get requirements() { return (V.arcologies[0].FSAntebellumRevivalist >= 60); },
				note: `将提高奴隶主迁入你的生态建筑的速度，吸引中产阶级及以上公民。`
			}
		],
		"arcologies[0].FSAntebellumRevivalistLaw2": [
			{
				title: "Guarantee the Right to Bear Arms",
				titleClass: "lime",
				get text() {
					let text = `根据战前复兴主义确立的理念，符合条件的公民应当能够拥有武器并组建民兵来保卫自己和财产，这是一项理所当然的权利。`;
					if (V.secExpEnabled && V.SecExp.edicts.weaponsLaw === 0) {
						text += `根据你的法令，市民目前被禁止持有枪械。颁布这项法律将自动把弧形建筑内允许的武器范围设为非自动、非大口径，且无需通常的授权费用。`;
					}
					return text;
				},
				activatedText: "市民自豪地携带武器，保卫自己和生态建筑，抵御外来威胁和奴隶阶层。",
				get requirements() { return (V.arcologies[0].FSAntebellumRevivalist >= 90); },
				onImplementation: function() {
					if (V.secExpEnabled && V.SecExp.edicts.weaponsLaw === 0) {
						V.SecExp.edicts.weaponsLaw = 1;
					}
				},
				note: `提升你的生态建筑的防御战斗力，同时也会加剧未来的叛乱`
			}
		],
	},
	FSRepopulationFocus: {
		"arcologies[0].FSRepopulationFocusSMR": [
			{
				title: "Occupied Womb SMR",
				titleClass: "lime",
				text: "为了在生态建筑中出售，奴隶若不具备怀孕能力，将使其具备怀孕能力，然后使其受孕。",
				activatedText: "为了在生态建筑中出售，奴隶必须是怀孕的。",
				get requirements() { return (V.arcologies[0].FSRepopulationFocusDecoration >= 40); },
				note: `将有助于推进人口恢复工作。由于手术费用，男性奴隶会变得更少见`
			}
		],
		"arcologies[0].FSRepopulationFocusLaw": [
			{
				title: "Universal Pregnancy Subsidy",
				titleClass: "lime",
				text: "怀孕的公民将获得租金减免。",
				activatedText: "所有怀孕的市民都可获得租金减免。",
				get requirements() { return (V.arcologies[0].FSRepopulationFocusDecoration >= 90); },
				note: `将减少你的租金收入`
			}
		],
	},
	FSRestart: {
		"arcologies[0].FSRestartSMR": [
			{
				title: "Population Control SMR",
				titleClass: "lime",
				text: "为了在生态建筑中出售，奴隶的卵巢和睾丸将被摘除。",
				activatedText: "为了在生态建筑中出售，奴隶必须是不育的。",
				get requirements() { return (V.arcologies[0].FSRestartDecoration >= 90); },
				note: `将有助于推进初始社会`
			}
		],
		"arcologies[0].FSRestartLaw": [
			{
				title: "Taxation of Fertile Non-Elite",
				titleClass: "lime",
				text: "不属于社会精英阶层的可生育平民将面临增税。",
				activatedText: "所有有生育能力的下层市民都缴纳更高的税款。",
				get requirements() { return (V.arcologies[0].FSRestartDecoration >= 90); },
				note: `将增加你的租金收入，但下层阶级会不喜欢你`
			}
		],
		"arcologies[0].FSRestartResearch": [
			{
				title: "Elite Breeder Eligibility",
				titleClass: "lime",
				get text() {
					let t = `通过非常严格测试的奴隶可能被允许供`;
					if (V.arcologies[0].FSNeoImperialistLaw2) {
						t += ` 男爵们为他们生育后代。`;
					} else {
						t += ` 社会精英为其生育子女。`;
					}
					return t;
				},
				get requirements() { return (V.arcologies[0].FSRestartDecoration >= 100 && V.rep >= 5000); },
				onImplementation: function() {
					repX(-4000, "policies");
					SugarCube.Engine.play("Breeder Proposal");
				},
				hide: {ifActivated: 1}, // Repeal is not possible.
				note: `光是提出这一点就会严重损害你的声誉`
			}
		],
	},
	FSSupremacist: {
		"arcologies[0].FSSupremacistSMR": [
			{
				title: "Ethnic Preservation SMR",
				titleClass: "lime",
				text: "为了在生态建筑中出售，拥有阴茎的低等种族奴隶必须摘除睾丸，以防止种族污染。",
				activatedText: "为了在生态城中出售，劣等种族且有阴茎的奴隶必须摘除睾丸，以防止种族污染。",
				get requirements() { return (V.seeDicks !== 0 && V.arcologies[0].FSSupremacist >= 40); },
				note: `将有助于推进种族至上`
			}
		],
		"arcologies[0].FSSupremacistLawME": [
			{
				title: "Universal Enslavement of the Impure",
				titleClass: "lime",
				get text() { return `将迫使任何非 ${V.arcologies[0].FSSupremacistRace} 种族的人移居或接受奴役，并使与非 ${V.arcologies[0].FSSupremacistRace} 人发生性关系成为如此理所当然的事，以至于对所有此类奴隶的需求会略有增加。`; },
				get activatedText() { return `根据法律，在你的生态建筑中任何不属于 ${V.arcologies[0].FSSupremacistRace} 种族的人都是奴隶`; },
				get requirements() { return (V.arcologies[0].FSSupremacist >= 40); },
				onImplementation: function() {
					V.FSSupLawTrigger = 1;
					checkPolicyGameover();
				},
				onRepeal: function() { checkPolicyGameover(); },
				note: `将极大地影响奴隶市场和生态建筑`
			}
		],
	},
	FSSubjugationist: {
		"arcologies[0].FSSubjugationistSMR": [
			{
				title: "Racial Purity SMR",
				titleClass: "lime",
				text: "为了在生态建筑中出售，长着鸡巴的亚人必须摘除睾丸，以防止种族污染。",
				activatedText: "为了能在生态建筑中出售，长有阴茎的亚人必须摘除睾丸，以防止种族污染。",
				get requirements() { return (V.seeDicks !== 0 && V.arcologies[0].FSSubjugationist >= 40); },
				note: `将有助于推进种族奴役`
			}
		],
		"arcologies[0].FSSubjugationistLawME": [
			{
				title: "Universal Enslavement of Subhumans",
				titleClass: "lime",
				get text() { return `将强制你生态建筑中的所有${V.arcologies[0].FSSubjugationistRace}亚人成为奴隶，并使与${V.arcologies[0].FSSubjugationistRace}人发生性行为成为一种理所当然的期待，以至于对所有此类奴隶的欲望会略有增加。`; },
				get activatedText() { return `根据法律，你的生态建筑里所有${V.arcologies[0].FSSubjugationistRace}亚人都是奴隶`; },
				get requirements() { return (V.arcologies[0].FSSubjugationist >= 90); },
				onImplementation: function() {
					if (V.FSSubLawTrigger === 0) {
						V.FSSubLawTrigger = 1;
					}
					checkPolicyGameover();
				},
				onRepeal: function() { checkPolicyGameover(); },
				note: `将极大地影响奴隶市场和生态建筑`
			}
		],
	}

};
