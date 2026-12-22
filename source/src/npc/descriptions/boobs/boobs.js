const AREOLA_SHAPE_CN = { circle: "圆形", heart: "心形", star: "星形" };
function areolaShapeCn(v) { return AREOLA_SHAPE_CN[v] || v; }
const NIP_COLOR_CN = { pink: "粉色", brown: "棕色", red: "红色", dark: "深色", light: "浅色", pale: "苍白", tan: "小麦色", black: "黑色", white: "白色", rose: "玫瑰色", coral: "珊瑚色" };
function nipColorCn(v) { return NIP_COLOR_CN[v] || v; }

// cSpell:ignore ACUP

App.Desc.boobBits = function() {
	'use strict';

	const data = {
		299: {
			cup: "平胸", anCup: false, adjective: ["中性", "平坦"], noun: ["胸部"]
		},
		399: {
			cup: "A罩杯", anCup: true, adjective: ["尖锐", "小巧的"], noun: ["胸部"]
		},
		499: {
			cup: "B罩杯", anCup: false, adjective: ["挺翘的", "小巧的"], noun: ["乳房", "胸部", "乳房", "乳房"]
		},
		649: {
			cup: "C罩杯", anCup: false, adjective: ["曲线", "健康"], noun: ["乳房", "胸部", "乳房", "胸部", "乳房"]
		},
		799: {
			cup: "D罩杯", anCup: false, adjective: ["大的", "丰满"], noun: ["乳房", "胸部", "乳房", "胸部", "乳房"]
		},
		999: {
			cup: "DD罩杯", anCup: false, adjective: ["大的", "大的"], noun: ["乳房", "胸部", "乳房", "胸部", "乳房"]
		},
		1199: {
			cup: "F罩杯", anCup: true, adjective: ["丰满的", "傲人的"], noun: ["乳房", "乳房", "乳房", "乳房", "乳房"]
		},
		1399: {
			cup: "G罩杯", anCup: false, adjective: ["丰满的", "巨大的"], noun: ["乳房", "乳房", "乳房", "乳房"]
		},
		1599: {
			cup: "H罩杯", anCup: true, adjective: ["巨大的", "巨大的"], noun: ["乳房", "乳房", "乳房", "乳房"]
		},
		1799: {
			cup: "I罩杯", anCup: true, adjective: ["庞大的", "巨大的"], noun: ["乳房", "乳房", "乳房", "乳房"]
		},
		2049: {
			cup: "J罩杯", anCup: false, adjective: ["庞大的", "巨大的"], noun: ["乳房", "乳房", "乳房", "乳房"]
		},
		2299: {
			cup: "K罩杯", anCup: false, adjective: ["惊人的", "巨大的"], noun: ["乳房", "乳房", "乳房", "乳房"]
		},
		2599: {
			cup: "L罩杯", anCup: true, adjective: ["壮丽的", "惊人的"], noun: ["乳房", "乳房", "乳房", "乳房"]
		},
		2899: {
			cup: "M罩杯", anCup: true, adjective: ["壮丽的", "巨大的"], noun: ["乳房", "乳房", "乳房", "乳房"]
		},
		3249: {
			cup: "N罩杯", anCup: true, adjective: ["令人敬畏的", "巨大的"], noun: ["乳房", "乳房", "乳房", "乳房"]
		},
		3599: {
			cup: "O罩杯", anCup: true, adjective: ["荒谬的", "令人敬畏的"], noun: ["乳房", "乳房", "乳房", "乳房"]
		},
		3949: {
			cup: "P罩杯", anCup: false, adjective: ["引人注目的", "不成比例的"], noun: ["乳房", "乳房", "乳房", "乳房"]
		},
		4299: {
			cup: "Q罩杯", anCup: false, adjective: ["巨大的", "令人震惊的"], noun: ["乳房", "乳房", "乳房", "乳房"]
		},
		4699: {
			cup: "R罩杯", anCup: true, adjective: ["令人目瞪口呆的", "不真实的"], noun: ["乳房", "乳房", "乳房", "乳房"]
		},
		5099: {
			cup: "S罩杯", anCup: true, adjective: ["令人惊叹的", "巨大的"], noun: ["乳房", "乳房", "乳房", "乳房"]
		},
		5499: {
			cup: "T罩杯", anCup: false, adjective: ["不容错过的", "令人恐惧的"], noun: ["乳房", "乳房", "乳房", "乳房"]
		},
		6499: {
			cup: "U罩杯", anCup: false, adjective: ["不容错过的", "引人注目的"], noun: ["乳房", "乳房", "乳房", "乳房"]
		},
		6999: {
			cup: "V罩杯", anCup: false, adjective: ["引人注目的", "壮观的"], noun: ["乳房", "乳房", "乳房", "乳房"]
		},
		7499: {
			cup: "X罩杯", anCup: true, adjective: ["壮观的", "不自然的"], noun: ["乳房", "乳房", "乳房", "乳房"]
		},
		7999: {
			cup: "Y罩杯", anCup: true, adjective: ["不自然的", "不真实的"], noun: ["乳房", "乳房", "乳房", "乳房"]
		},
		8499: {
			cup: "Z罩杯", anCup: false, adjective: ["令人震惊的", "不真实的"], noun: ["乳房", "乳房", "乳房", "乳房"]
		},
		8999: {
			cup: "ZZ-cup", anCup: true, adjective: ["令人震惊的", "难以置信的"], noun: ["乳房", "乳房", "乳房", "乳房"]
		},
		9999: {
			cup: "ZZZ-cup", anCup: false, adjective: ["令人震惊的", "难以置信的"], noun: ["乳房", "乳房", "乳房", "乳房"]
		},
		14999: {
			cup: "", anCup: false,
			adjective: ["荒谬地巨大"],
			noun: ["乳房", "乳房", "乳房", "大量胸部肉", "乳房"]
		},
		24999: {
			cup: "", anCup: false,
			adjective: ["充满手臂"],
			noun: ["乳房", "乳房", "乳房", "大量胸部肉", "乳房"]
		},
		39999: {
			cup: "", anCup: false,
			adjective: ["占据身形"],
			noun: ["乳房", "乳房", "乳房", "大量胸部肉", "乳房"]
		},
		54999: {
			cup: "", anCup: false,
			adjective: ["沙滩球大小"],
			noun: ["乳房", "乳房", "乳房", "大量胸部肉", "乳房"]
		},
		69999: {
			cup: "", anCup: false,
			adjective: ["充满大腿"],
			noun: ["乳房", "乳房", "乳房", "大量胸部肉", "乳房"]
		},
		89999: {
			cup: "", anCup: false,
			adjective: ["挤满门口"],
			noun: ["乳房", "乳房", "乳房", "大量胸部肉", "乳房"]
		},
		100000: {
			cup: "", anCup: false,
			adjective: ["堵住门"],
			noun: ["乳房", "乳房", "乳房", "大量胸部肉", "乳房"]
		},
	};

	return {
		cup: getCup,
		adjective: getAdjective,
		noun: getNoun,
		format: format
	};

	/**
	 * @param {number} volume
	 * @returns {{cup: string, anCup: boolean, adjective: string[], noun: string[]}}
	 */
	function _getRec(volume) {
		for (const p in data) {
			if (Number(p) >= volume) {
				return data[p];
			}
		}
		return data[100000];
	}

	/**
	 * @param {number} volume in CCs
	 * @returns {string}
	 */
	function getCup(volume) {
		return _getRec(volume).cup;
	}

	/**
	 * @param {number} volume in CCs
	 * @returns {string}
	 */
	function getAdjective(volume) {
		return _getRec(volume).adjective.random();
	}

	/**
	 * @param {number} volume in CCs
	 * @param {boolean} [cup] prepend cup
	 * @param {boolean} [adjective] prepend adjective
	 * @returns {string}
	 */
	function getNoun(volume, cup = true, adjective = true) {
		let r = "";
		const rec = _getRec(volume);
		if (adjective) {
			r += `${rec.adjective.random()} `;
		}
		if (cup && rec.cup.length > 0) {
			r += `${rec.cup} `;
		}
		r += rec.noun.random();
		return r;
	}

	/**
	 * Formats a textual breast description, according to the format string
	 * @param {string} format
	 * @param {number} volume
	 * @returns {string}
	 *
	 * The following placeholders are supported:
	 * '%CUP' => cup size (e.g. "C罩杯")
	 * '%ACUP' => cup size with article (a/an)
	 * '%ADJ' => adjective (e.g. "小巧的", "大的")
	 * '%NOUN' => plural noun (e.g. "乳房", "乳房")
	 * '%VOLUME' => the passed volume number
	 */
	function format(format, volume) {
		const rec = _getRec(volume);
		return format.replace(/%([A-Z]+)/g, (match, p1) => {
			switch (p1) {
				case 'ACUP':
					return rec.cup.length > 0 ? ((rec.anCup ? 'an ' : 'a ') + rec.cup) : '';
				case 'CUP':
					return rec.cup;
				case 'ADJ':
					return rec.adjective.random();
				case 'NOUN':
					return rec.noun.random();
				case 'VOLUME':
					return num(volume);
			}
		});
	}
}();

App.Desc.boobs = function() {
	'use strict';
	return describe;

	/**
	 * @param {FC.SlaveState} slave
	 * @param {DescType} [descType=DescType.NORMAL]
	 * @returns {string}
	 */
	function describe(slave, descType = DescType.NORMAL) {
		return `${outerInspection(slave, descType)} ${detailedInspection(slave)}`;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {DescType} descType
	 * @returns {string}
	 */
	function outerInspection(slave, descType) {
		const {his} = getPronouns(slave);

		if (descType === DescType.SURGERY) {
			if (slave.boobs < 300) {
				return `${slave.slaveName}平坦的胸部裸露着，亟待手术。`;
			} else {
				return `${slave.slaveName}的乳房裸露着，准备接受手术。`;
			}
		} else if ((slave.assignment === App.Data.Facilities.dairy.jobs.cow.assignment) && (V.dairyRestraintsSetting > 1)) {
			return `附着在${his}乳头上的挤奶器正随着强大的抽吸力，使${slave.slaveName}的乳房轻轻摆动。`;
		} else if (V.showClothing === 1 && descType !== DescType.MARKET) {
			return clothesInspection(slave);
		}

		return ``;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {string}
	 */
	function clothesInspection(slave) {
		const noun = App.Desc.boobBits.noun(slave.boobs, false, false);
		const adjNoun = App.Desc.boobBits.noun(slave.boobs, false, true);
		let r = '';
		const {he, his, him, His, girl} = getPronouns(slave);
		const clothing = App.Data.clothes.get(slave.clothes);
		if (clothing && clothing.desc && "乳房" in clothing.desc) {
			r += clothing.desc.boobs(slave);
		} else {
			switch (slave.clothes) {
				case "a Fuckdoll suit":
					r += `${slave.slaveName}的玩偶装`;
					if (slave.boobs > 300) {
						r += `适合每一只 ${his} ${adjNoun} `;
						if (slave.boobs > 12000) {
							r += 'perfectly.';
						} else if (slave.boobs > 300) {
							r += 'individually.';
						}
					} else {
						r += `${his} 的胸部平坦。`;
					}
					break;
				case "conservative clothing":
					if (slave.boobs > 24000) {
						r += `${slave.slaveName} 穿着一件定制的帐篷般宽松的毛衣，用来遮住 ${his} ${adjNoun}。`;
					} else if (slave.boobs > 12000) {
						r += `${slave.slaveName}穿着一件极其宽大的定制毛衣，因为其他衣服都无法得体地遮住${his} ${adjNoun}。即便如此，它仍被绷得紧紧的，勉强容纳那庞大的体量。`;
					} else if (slave.boobs > 8000) {
						r += `${slave.slaveName}穿着一件宽松的毛衣，因为那是唯一能勉强遮住${his} ${adjNoun}的上衣。即使如此，它被拉得紧紧的，勉强遮住了${his}的乳头。`;
					} else if (slave.boobs > 4000) {
						r += `${slave.slaveName} 穿着一件超大号毛衣，因为这是唯一能遮住 ${his} ${adjNoun} 的上衣。即便如此，它还是被撑得紧绷绷的。`;
					} else if (slave.boobs > 2000) {
						r += `${slave.slaveName}的衬衫很职业，却遮不住${his}${adjNoun}的惊人尺寸。`;
					} else if (slave.boobs > 800) {
						r += `${slave.slaveName}的衬衫很职业，但掩盖不住${his}的${noun}有多大。`;
					} else if (slave.boobs < 300) {
						r += `${slave.slaveName}的衬衫很职业，前襟带有褶裥，遮在${his}平坦的胸前。`;
					} else {
						r += `${slave.slaveName}的上衣很职业，前襟有褶皱，罩在${his}的${adjNoun}之上。`;
					}
					break;
				case "chains":
					r += `${slave.slaveName} 有一段链条痛苦地 `;
					if (slave.boobs > 800) {
						r += '紧贴着每对乳房的底部，将它们向外推挤。';
					} else if (slave.boobs < 300) {
						switch (slave.nipples) {
							case "huge":
								r += `缠绕在${his}巨大的乳头上，因为它们是唯一从${his}胸部突出的东西。`;
								break;
							case "inverted":
								r += `紧紧缠绕在${his}平坦的胸膛上，穿过${his}倒置的乳头裂隙。`;
								break;
							default:
								r += `紧紧地包裹在 ${his} 平坦的胸膛上，直接覆盖在 ${his} ${slave.nipples} 的乳头上。`;
						}
					} else {
						r += `在 ${his} 的胸部下方系着，迫使 ${his} 的乳房向上隆起。`;
					}
					break;
				case "Western clothing":
					r += `${slave.slaveName} 的法兰绒衬衫 `;
					if (slave.boobs > 2000) {
						r += `根本无法容纳${his}的${adjNoun}，所以${he}只好把它绑在下面作支撑。`;
					} else if (slave.boobs > 800) {
						r += `无法覆盖${his}的${adjNoun}，因此${he}只是将它扣到开始的位置，让其在上方自行填充。`;
					} else if (slave.boobs < 300) {
						r += `紧紧抱住${his}平坦的胸口。`;
					} else {
						r += `舒适地搭在${his}${adjNoun}上。`;
					}
					break;
				case "body oil":
					if (slave.boobs < 300) {
						r += `${slave.slaveName}平坦的胸部覆盖着一层性感的身体油光泽。`;
					} else {
						r += `${slave.slaveName}的${adjNoun}泛着性感的身体油光泽。`;
					}
					break;
				case "a toga":
					if (slave.boobs > 12000) {
						r += `${slave.slaveName} 的 ${adjNoun} 太大，无法用 ${his} 的托加袍遮住，所以 ${he} 让它们自由垂着。`;
					} else if (slave.boobs < 300) {
						r += `${slave.slaveName} 正穿着 ${his} 式托加长袍，以便露出一个 ${slave.nipples} 的乳头。`;
					} else {
						r += `${slave.slaveName} 正穿着 ${his} 的托加长袍，以便露出一侧的乳房。`;
					}
					break;
				case "a huipil":
					if (slave.boobs > 2000) {
						r += `${slave.slaveName}的${noun}太大了，把${his}的惠皮尔罩衫撑得过高而不舒服，因此${he}需要把它夹在双乳之间折起来。`;
					} else if (slave.boobs < 300) {
						r += `${slave.slaveName}的胡伊皮尔罩衫平贴在${his}平坦的胸口上。`;
					} else {
						r += `${slave.slaveName} 穿着${his}维皮尔上衣，凸显出${his}${adjNoun}。`;
					}
					break;
				case "a slutty qipao":
					r += `${slave.slaveName}的旗袍 `;
					if (slave.boobs > 12000) {
						r += `无法容纳${his} ${adjNoun}的巨大尺寸，因此${he}穿着一种改良版，让${his} ${noun}可以自由垂下。`;
					} else if (slave.boobs > 4000) {
						r += `几乎只覆盖了${his}的${adjNoun}，它努力容纳其荒谬的尺寸。任何缝隙都会让乳房的肉溢出来。`;
					} else if (slave.boobs > 2000) {
						r += `端庄地遮住${his}的${adjNoun}，却无法掩盖其夸张的尺寸。`;
					} else if (slave.boobs < 300) {
						r += `端庄地搂住${his}平坦的胸部。`;
					} else {
						r += `矜持地遮住 ${his} ${adjNoun}。`;
					}
					break;
				case "uncomfortable straps":
					r += `${slave.slaveName}的奴隶 `;
					if (slave.boobs > 12000) {
						r += `服装包括一个支撑 ${his} ${adjNoun} 的网络，从 ${his} 乳头周围的钢环向外辐射。`;
					} else if (slave.boobs > 2000) {
						r += `这套服装有特殊的肩带用于${his} ${adjNoun}：每边前方都有一条肩带，配有钢环让${his}的乳头穿过，每边底部还有一条肩带，紧紧地挤压${his} ${noun}，使其看起来更加巨大。`;
					} else if (slave.boobs > 800) {
						r += `这套服装的紧绷肩带像比基尼一样束缚着${his} ${adjNoun}的肌肤，配有钢环让${his}的乳头穿过。`;
					} else if (slave.boobs < 300) {
						r += `这套服装的肩带像比基尼一样穿过${his}平坦的胸部，钢环让${his} ${slave.nipples}的乳头穿过后露出。`;
					} else {
						r += `这套服装的肩带像比基尼一样穿过${his} ${adjNoun}，钢环让${his}的乳头穿过后露出。`;
					}
					break;
				case "shibari ropes":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 12000) {
						r += `${adjNoun} 被 ${V.showInches === 2 ? 'yards and yards' : 'meters and meters'} 的绳索束缚着。`;
					} else if (slave.boobs > 2000) {
						r += `${adjNoun}被绳子紧紧绑住，柔软的肉从绳索间挤出。`;
					} else if (slave.boobs < 300) {
						r += `平坦的胸部被绳子紧紧绑住，引人注意到${his}平坦的胸部。`;
					} else {
						r += `胸部被绳子紧紧绑住。`;
					}
					break;
				case "restrictive latex":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 2000) {
						r += `${adjNoun}从${his}的乳胶衣孔洞中挤出，那些孔洞对它们来说太小了，痛苦地勒紧${him}，使它们显得更加巨大。`;
					} else if (slave.boobs > 800) {
						r += `${adjNoun}从${his}乳胶衣的孔洞中凸出。`;
					} else if (slave.boobs < 300) {
						r += `${slave.nipples}的乳头从${his}乳胶衣的孔洞里凸了出来，因为${he}胸前再没有别的东西凸起了。`;
					} else {
						r += `乳胶衣让${his}的胸部裸露。`;
					}
					break;
				case "attractive lingerie":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 12000) {
						r += `蕾丝文胸无法完全覆盖整个胸部；其杯罩呈半月形，旨在尽可能地支撑胸部底部。它们完全被大量的胸部组织所掩盖。`;
					} else if (slave.boobs > 4000) {
						r += `蕾丝胸罩无法完全遮住乳房；其杯罩是半月形的，设计上只能提供尽可能的支撑力。`;
					} else if (slave.boobs > 800) {
						r += `结实的蕾丝胸罩支撑着${his}的${adjNoun}。`;
					} else if (slave.boobs < 300) {
						r += `漂亮的蕾丝胸罩紧裹着${his}平坦的胸部。`;
					} else {
						r += `漂亮的蕾丝胸罩凸显${his}的${adjNoun}。`;
					}
					break;
				case "kitty lingerie":
					r += `${slave.slaveName}的蕾丝胸罩在${his}胸口中央有一个猫头形状的洞；`;
					if (slave.boobs > 12000) {
						r += `${his} ${adjNoun}已经把${his}的胸罩撑得变了形，那个洞完全看不出是猫科动物的样子。`;
					} else if (slave.boobs > 4000) {
						r += `${his} ${adjNoun}的尺寸把洞口的形状撑得严重变形。`;
					} else if (slave.boobs > 800) {
						r += `${his} ${adjNoun}的大小撑开了洞的形状。`;
					} else if (slave.boobs < 300) {
						r += `它平贴在${his}身体上。`;
					} else {
						r += `洞口正位于${his}乳沟上方。`;
					}
					break;
				case "a succubus outfit":
					r += `${slave.slaveName} 的束腰在 ${his} 的 ${slave.boobs < 300 ? 'non-existent' : ''} 乳房下方结束，露出它们。`;
					if (slave.boobs > 2000) {
						r += `它紧紧裹住${his}，上缘正好到它们开始的位置下方，迫使它们溢出并遮住它的上半部分。`;
					} else if (slave.boobs > 400) {
						r += ` 它紧紧裹住${his}，上缘正好来到胸部开始的位置下方，像聚拢式胸罩一样将它们托起。`;
					}
					break;
				case "a slutty maid outfit":
					r += `${slave.slaveName} 的女仆裙停在 ${his} ${slave.boobs < 300 ? 'non-existent' : ''} 的乳房下方，但这套服装包括一件薄白色衬衫`;
					if (slave.boobs > 4000) {
						r += ` 甚至远远不足以覆盖${his} ${adjNoun}。`;
					} else if (slave.boobs > 2000) {
						r += `当${he}将它拉上时，它会覆盖到刚好超过${his}的乳头。每当${he}移动时，它就会被${his} ${adjNoun}拉下。`;
					} else if (slave.boobs > 800) {
						r += ` 覆盖到刚好超过 ${his}的乳头，留下一大片美味的未支撑和摇晃的胸部。`;
					} else if (slave.boobs < 300) {
						r += ` 那个拥抱 ${his} 平坦的胸部，并让 ${his} ${slave.nipples} 乳头穿透布料的。`;
					} else {
						r += ' to cover them.';
					}
					break;
				case "a nice maid outfit":
					r += `${slave.slaveName}的女仆裙前面几乎算得上保守，盖住了${his}的${adjNoun}`;
					if (slave.boobs > 12000) {
						r += ' 白色布料如帐篷般鼓起。';
					} else if (slave.boobs > 6000) {
						r += '尽其所能；它勉强完成了任务，紧绷的边缘几乎破裂，让胸部的肌肤从每一个可用的缝隙中溢出。';
					} else if (slave.boobs > 2000) {
						r += ', 虽然它无法掩盖它们巨大的质量。';
					} else if (slave.boobs < 300) {
						r += `, 虽然它并没有隐藏${he}多么扁平。`;
					} else {
						r += '.';
					}
					break;
				case "a fallen nuns habit":
					r += `${slave.slaveName}的乳胶修女服包括一件半束腰`;
					if (slave.boobs > 20000) {
						r += `, 但它完全不可见，因为被隐藏在${his} ${adjNoun}之下。`;
					} else if (slave.boobs > 4000) {
						r += `, 但只有底部边缘可见：其余部分被${his} ${adjNoun}吞没。`;
					} else if (slave.boobs > 800) {
						r += ` 将 ${his} 的 ${adjNoun} 向上向前推挤，尽管是赤裸的，仍形成了深深的乳沟。`;
					} else if (slave.boobs < 300) {
						r += ` 紧紧包裹着 ${his} ${adjNoun}。`;
					} else {
						r += ` 迫使 ${his} ${adjNoun} 向上并向前。`;
					}
					break;
				case "a chattel habit":
					r += `${slave.slaveName}的奴仆修女服肩衣遮盖着${his}的肩膀`;
					if (hasAnyArms(slave)) {
						r += ` 和手臂`;
						if (hasBothArms(slave)) {
							r += `s`;
						}
					}
					r += `, 但前方是敞开的, 留下 ${his} `;
					if (slave.boobs > 4000) {
						r += `${noun} 完全赤裸。它穿了一条金色的腰带，但被 ${his} 的乳房遮住了。`;
					} else if (slave.boobs > 300) {
						r += `乳房完全裸露。它扎进一条金色的皮带，皮带紧束在${his}的${adjNoun}下方。`;
					} else {
						r += `${adjNoun} 完全裸露。它掖进一条系在 ${his} 中段躯干上的金色腰带里。`;
					}
					break;
				case "a penitent nuns habit":
					r += `如果${he}无法让${his}的躯干完全静止，${his}上衣粗糙的布料会痛苦地刮过${his}的乳头，而乳头在${his}的服饰下裸露出来。`;
					break;
				case "a string bikini":
					if (slave.boobs > 12000) {
						r += `${slave.slaveName} 的 ${adjNoun} 太大了，原本打算给 ${his} 乳头的布片根本无法居中地覆盖在上面。`;
					} else if (slave.boobs > 2000) {
						r += `${slave.slaveName} 的 ${adjNoun} 不断将 ${his} 的乳头从那件小小的布料下拉出来，这件布料是 ${his} 的吊带比基尼所提供的。`;
					} else if (slave.boobs > 800) {
						r += `${slave.slaveName}的${adjNoun}几乎要撑破${his}紧绷的系带比基尼上衣。`;
					} else if (slave.boobs < 300) {
						r += `${slave.slaveName}的吊带比基尼上衣几乎什么都没遮住，每个乳头只提供了一小块布料；毕竟 ${his} ${adjNoun}上也没什么可遮的。`;
					} else {
						r += `${slave.slaveName}的比基尼上衣几乎什么都没遮住，每个乳头只有一小块布料遮盖。`;
					}
					break;
				case "a nipple bikini":
					r += `${slave.slaveName}的${adjNoun} `;
					if (slave.boobs > 25000) {
						r += `完全赤裸，除了覆盖 ${his} ${slave.nipples} 乳头的成比例的小布片，由一根细绳系在 ${his} 的脖子后面。`;
					} else {
						r += `完全裸露，除了两小块布料遮盖着 ${his} ${slave.nipples} 的乳头，由一根细绳系在 ${his} 的脖子后面。`;
					}
					if (slave.nipples === NippleShape.FUCKABLE) {
						r += `一对插头将这套服装固定在一起，作为代替${his}乳头的锚点。`;
					}
					break;
				case "a scalemail bikini":
					if (slave.boobs > 12000) {
						r += `${slave.slaveName}的${noun}如此巨大，${his}的鳞甲上衣至今还没被撑破，简直堪称奇迹。`;
					} else if (slave.boobs > 2000) {
						r += `${slave.slaveName} 的${adjNoun}总是把${his}的鳞甲上衣绷得紧紧的。`;
					} else if (slave.boobs > 800) {
						r += `${slave.slaveName}的鳞甲上衣很好地包裹住了${his}的${adjNoun}。`;
					} else if (slave.boobs < 300) {
						r += `${slave.slaveName}的鳞甲比基尼上衣轻松遮住了一切，因为${his} ${adjNoun}上本就没有多少要遮的。`;
					} else {
						r += `${slave.slaveName}的鳞甲比基尼上衣遮住了一切，却依然尽显风姿。`;
					}
					break;
				case "clubslut netting":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 12000) {
						r += `${adjNoun}从他们在${his}的俱乐部荡妇网衣上撕开的破洞中露出来。`;
					} else if (slave.boobs > 800) {
						r += `俱乐部 狡猾 网络被${slave.boobs > 4000 ? 'to the breaking point' : ''}的${his}${adjNoun}拉伸。`;
					} else if (slave.boobs < 300) {
						r += `夜店骚货网衣紧裹着${his}的${adjNoun}。`;
					} else {
						r += `网衣紧紧包裹着${his}的${adjNoun}。`;
					}
					break;
				case "a cheerleader outfit":
					r += `${slave.slaveName} 的啦啦队上衣 `;
					if (slave.boobs > 12000) {
						r += `无法托住${his}巨大的胸部，淹没在${his} ${adjNoun}之下。`;
					} else if (slave.boobs > 4000) {
						r += `经过了强力改造，但几乎无法支撑 ${his} ${adjNoun}。`;
					} else if (slave.boobs > 800) {
						r += `让${him}露出大片乳沟。`;
					} else if (slave.boobs < 300) {
						r += `紧紧贴合 ${his} 平坦的胸部，突出显示 ${his} ${slave.nipples} 的乳头。`;
					} else {
						r += `竭尽全力让${his}的${adjNoun}看起来比实际更大。`;
					}
					break;
				case "cutoffs and a t-shirt":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 12000) {
						r += `${noun} 太大了，以至于 ${his} 的T恤可怜兮兮地搭在那团肉上。`;
					} else if (slave.boobs > 4000) {
						r += `${noun} 太大了，以至于 ${his} 的 t 恤几乎无法覆盖 ${his} 的乳头，露出大量下乳。`;
					} else if (slave.boobs > 1200) {
						r += `T恤被 ${his} ${adjNoun} 撑开，离开 ${his} 的腹部。`;
					} else if (slave.boobs < 300) {
						r += `T恤系在${his}平坦的胸前，露出${his}的腹部。`;
					} else {
						r += `T恤被系起，露出${his}的腹部。`;
					}
					break;
				case "spats and a tank top":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 20000) {
						r += `背心覆盖在${his}丰满的胸部上。`;
					} else if (slave.boobs > 12000) {
						r += `背心刚刚好盖住${his}的乳头，尽管它的尺寸相当大。`;
					} else if (slave.boobs > 4000) {
						r += `背心永远无法完全遮住 ${his} ${adjNoun}，随着 ${he} 四处移动，会露出不同数量的下胸。`;
					} else if (slave.boobs > 1200) {
						r += `因为${his} ${adjNoun}使${his}背心上移，腹部露了出来。`;
					} else {
						r += `紧贴着${his}的${slave.boobs < 300 ? 'flat' : ''}胸部的坦克背心`;
					}
					break;
				case "a slutty outfit":
					r += `${slave.slaveName} `;
					if (slave.boobs > 12000) {
						r += `已经放弃了尝试控制${his}巨大的胸部，现在选择穿着允许${his}乳房自由下垂的服装。`;
					} else if (slave.boobs > 4000) {
						r += `必须小心选择能束缚住${his}${adjNoun}的性感服装。`;
					} else if (slave.boobs > 800) {
						r += `必须小心选择能承受${his}${adjNoun}的性感服装。`;
					} else if (slave.boobs < 300) {
						r += `选择了一些性感的服装，适合一个没有胸部的${girl}。`;
					} else {
						r += `选择凸显 ${his} ${noun} 的放荡装扮。`;
					}
					break;
				case "a halter top dress":
					if (slave.boobs > 12000) {
						r += `${slave.slaveName}的${adjNoun}太大了，${his}的裙子根本包不住；于是裙子被重新设计，让它们能自由垂落。`;
					} else if (slave.boobs > 4000) {
						r += `${slave.slaveName}的${adjNoun}从${his}漂亮的挂脖连衣裙的每个空隙中溢出。`;
					} else if (slave.boobs > 2000) {
						r += `${slave.slaveName}的${adjNoun}在一件漂亮的挂脖连衣裙里鼓起。`;
					} else if (slave.boobs > 800) {
						r += `${slave.slaveName} 的 ${adjNoun} 垂挂在一条漂亮的挂脖连衣裙里，使它们成为关注的焦点。`;
					} else if (slave.boobs < 300) {
						r += `${slave.slaveName} 穿着一件美丽的丝质挂脖连衣裙，仿佛是为贴合 ${his} 平坦的胸部而雕塑的。`;
					} else {
						r += `${slave.slaveName}穿着一件美丽的丝质挂脖连衣裙，几乎像是为贴合${his}的身材而雕塑出来的。`;
					}
					break;
				case "an evening dress":
					if (slave.boobs > 12000) {
						r += `${slave.slaveName}的${adjNoun}根本无法塞进${his}连衣裙里；于是这条连衣裙经过重新设计，让它们可以自由垂落。`;
					} else if (slave.boobs > 4000) {
						r += `${slave.slaveName} 的 ${adjNoun} 正从 ${his} 性感晚礼服中溢出，随时可能随着每一次 ${hasBothLegs(slave) ? `step` : `movement`}.`;
					} else if (slave.boobs > 2000) {
						r += `${slave.slaveName}的${adjNoun}被向上托起，从${his}性感的晚礼服中鼓出，使${him}的乳沟深得令人瞠目结舌。`;
					} else if (slave.boobs > 800) {
						r += `${slave.slaveName}的${adjNoun}被一个低领口分开，展示了大量侧边的胸部，适合${his}的尺寸。`;
					} else if (slave.boobs < 300) {
						r += `${slave.slaveName} 的性感晚礼服雅致地衬托着${his}平坦的胸部。`;
					} else {
						r += `${slave.slaveName} 的性感晚礼服雅致地衬托出${his}胸部。`;
					}
					break;
				case "a ball gown":
					if (slave.boobs > 12000) {
						r += `${slave.slaveName} 穿着一件华丽的丝绸长裙，设计上允许 ${his} 的大乳房自由下垂。`;
					} else if (slave.boobs > 4000) {
						r += `${slave.slaveName}不知何故设法将${his}巨大的乳房塞进了一件华丽的丝绸礼服中。它们从每一个可用的缝隙中溢出。`;
					} else if (slave.boobs > 2000) {
						r += `不知怎么地，${slave.slaveName}设法将${his}巨大的乳房塞进了一件华丽的丝绸礼服中。`;
					} else if (slave.boobs > 800) {
						r += `${slave.slaveName}华美的丝绸舞会礼服经过精心剪裁，既优美地遮掩又凸显了${his}的${adjNoun}。`;
					} else if (slave.boobs < 300) {
						r += `${slave.slaveName}华丽的丝绸舞会礼服经过精心剪裁，优美地勾勒${his}平坦的胸部。`;
					} else {
						r += `${slave.slaveName}被包裹在一袭华美的丝绸舞会礼服中。`;
					}
					break;
				case "slutty business attire":
					r += `${slave.slaveName} 的西装外套 `;
					if (slave.boobs > 12000) {
						r += `衬衫和罩衫都在前面敞开，露出${his}的胸部，因为${he}无法将${his}的衣服扣在${his}的${adjNoun}上。`;
					} else if (slave.boobs > 2000) {
						r += `前面敞开着，${his}紧绷的衬衫勉强裹住${his} ${adjNoun}。`;
					} else if (slave.boobs < 300) {
						r += `前面是敞开的，紧紧地贴着 ${his} 平坦的胸部，突出地展示着 ${his} ${slave.nipples} 的乳头。`;
					} else {
						r += `前面敞开，${his}衬衫几乎遮不住${his} ${adjNoun}。`;
					}
					break;
				case "nice business attire":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 12000) {
						r += `胸部如此丰满，以至于 ${his} 特制的衬衫和外套都无法扣上扣子。`;
					} else if (slave.boobs > 4000) {
						r += `胸部太大以至于 ${his} 外套无法合上。每一次 ${he} 动作都让 ${his} 衬衣纽扣面临被弹飞的危险。`;
					} else if (slave.boobs > 2000) {
						r += `乳房太大了，以至于它们甚至让${his}特制的衬衫和外套都感到吃力。`;
					} else if (slave.boobs > 800) {
						r += `${adjNoun}紧绷着${his}定制的衬衫和外套。`;
					} else if (slave.boobs < 300) {
						r += `西装外套紧紧贴合${his}平坦的胸膛。`;
					} else {
						r += `西装外套下是一件衬托身形的胸罩，托起并凸显${his}的胸部。`;
					}
					break;
				case "a comfortable bodysuit":
					if (slave.boobs < 300) {
						r += `${slave.slaveName}的紧身衣贴身得如此之紧，紧紧地贴着${his}平坦的胸部，突显出${his}${slave.nipples}的乳头。`;
					} else {
						r += `${slave.slaveName}的连体衣贴身得如此紧绷，以至于${his}的${adjNoun}被布料逐一包裹和承托。`;
					}
					break;
				case "a latex catsuit":
					if (slave.boobs < 300) {
						r += `${slave.slaveName}的乳胶猫装像第二层皮肤一样贴合着${him}，展现出${his}的${slave.nipples}乳头和明显缺乏的乳房的每一个细节。`;
					} else {
						r += `${slave.slaveName}的乳胶连体衣贴合着${him}，就像第二层皮肤一样，展示了${his}乳头和${adjNoun}的每一个细节。`;
					}
					break;
				case "a military uniform":
				case "a schutzstaffel uniform":
				case "a slutty schutzstaffel uniform":
				case "a mounty outfit":
				case "lederhosen":
				case "a red army uniform":
				case "a police uniform":
					if (slave.boobs > 12000) {
						r += `${slave.slaveName}的乳房如此巨大，以至于${his}特制的衬衫和长袍都无法扣上扣子。`;
					} else if (slave.boobs > 4000) {
						r += `${slave.slaveName}的乳房太大，以至于阻止了${his}的长上衣闭着。每一次动作都可能让${his}的衬衫纽扣变成碎片。`;
					} else if (slave.boobs > 2000) {
						r += `${slave.slaveName}的胸部太大，以至于甚至${his}特别剪裁的衬衫和长袍都被撑得紧紧的。`;
					} else if (slave.boobs > 800) {
						r += `${slave.slaveName} 的 ${adjNoun} 撑紧了 ${his} 定制的衬衫和束腰外衣。`;
					} else {
						r += `${slave.slaveName} 穿着 ${his} 的长袍，英姿飒爽。 ${slave.boobs < 300 ? `${His} ${App.Desc.boobBits.adjective(slave.boobs)} breasts are barely there.` : ''}`;
					}
					break;
				case "a confederate army uniform":
					if (slave.boobs > 12000) {
						r += `${slave.slaveName}的胸部太大了，以至于${his}的衬衫和夹克都扣不上。`;
					} else if (slave.boobs > 4000) {
						r += `${slave.slaveName}的胸部太大，以至于${his}的军装几乎要从缝线处爆开。`;
					} else if (slave.boobs > 2000) {
						r += `${slave.slaveName}的胸部在${his}的军装上形成了一处分散注意力的隆起，拉紧了顶部的纽扣。`;
					} else if (slave.boobs > 800) {
						r += `${slave.slaveName}的${adjNoun}为${his}军装夹克增添了女性曲线。`;
					} else {
						r += `${slave.slaveName} 在 ${his} 军装中显得英姿飒爽。${slave.boobs < 300 ? `${His} ${App.Desc.boobBits.adjective(slave.boobs)} breasts are hardly visible.` : ''}`;
					}
					break;
				case "a long qipao":
					if (slave.boobs > 12000) {
						r += `${slave.slaveName}的胸部极其庞大，以至于${his}的连衣裙几乎要爆开。`;
					} else if (slave.boobs > 4000) {
						r += `${slave.slaveName}的胸部太大，以至于${his}的连衣裙几乎要爆开。`;
					} else if (slave.boobs > 2000) {
						r += `${slave.slaveName}的${adjNoun}太大了，连${his}的裙子都被撑得紧绷得厉害。`;
					} else if (slave.boobs > 800) {
						r += `${slave.slaveName} 的 ${adjNoun} 紧紧抵着 ${his} 连衣裙。`;
					} else {
						r += `${slave.slaveName} 穿着 ${his} 的连衣裙，英姿飒爽。 ${slave.boobs < 300 ? `${His} ${App.Desc.boobBits.adjective(slave.boobs)} breasts are barely there.` : ''}`;
					}
					break;
				case "battlearmor":
					if (slave.boobs > 12000) {
						r += `${slave.slaveName}的胸部极其庞大，以至于${his}的盔甲几乎要爆开。`;
					} else if (slave.boobs > 4000) {
						r += `${slave.slaveName}的胸部太大，以至于${his}的盔甲几乎要爆开。`;
					} else if (slave.boobs > 2000) {
						r += `${slave.slaveName}的胸部如此之大，以至于它们甚至极大地拉伸了${his}的盔甲。`;
					} else if (slave.boobs > 800) {
						r += `${slave.slaveName} 的 ${adjNoun} 紧紧抵着 ${his} 护甲。`;
					} else {
						r += `${slave.slaveName} 穿着 ${his} 的盔甲，英姿飒爽。 ${slave.boobs < 300 ? `${His} ${App.Desc.boobBits.adjective(slave.boobs)} breasts are barely there.` : ''}`;
					}
					break;
				case "Imperial Plate":
					if (slave.boobs > 12000) {
						r += `${slave.slaveName}巨大的乳房在${his}的超重盔甲前部形成了几乎滑稽的气球，即使在坦克般的盔甲下，它们也无疑巨大无比。`;
					} else if (slave.boobs > 4000) {
						r += `${slave.slaveName}巨大的乳房每个都需要一块板来支撑${his}超重的帝国装甲。`;
					} else if (slave.boobs > 2000) {
						r += `${slave.slaveName}丰满的胸部明显隆起，紧贴着${his}厚重的盔甲前部。`;
					} else if (slave.boobs > 800) {
						r += `${slave.slaveName}的${adjNoun}在${his}超重型装甲的前部造成明显的隆起。`;
					} else {
						r += `${slave.slaveName}的胸部在${his}厚重的帝国盔甲下看起来平平整整。${slave.boobs < 400 ? `You can't even notice ${his} 胸部被厚重的装甲板优雅地遮掩着。` : ''}`;
					}
					break;
				case "a dirndl":
					if (slave.boobs > 12000) {
						r += `${slave.slaveName}'的胸部如此巨大以至于${his}这件衣服无法系上扣子。`;
					} else if (slave.boobs > 4000) {
						r += `${slave.slaveName}'的胸部太大了，以至于妨碍 ${his}防止衣服被系紧。`;
					} else if (slave.boobs > 2000) {
						r += `${slave.slaveName}'她的胸部太大了，把衣服都绷紧了 ${his}连衣裙。`;
					} else if (slave.boobs > 800) {
						r += `${slave.slaveName}'s ${adjNoun}紧绷着${his}连衣裙。`;
					} else {
						r += `${slave.slaveName} cuts a dashing figure in ${his}连衣裙。${slave.boobs < 300 ? `${His} ${App.Desc.boobBits.adjective(slave.boobs)} breasts are barely there.` : ''}`;
					}
					break;
				case "a biyelgee costume":
					if (slave.boobs > 12000) {
						r += `${slave.slaveName}'的胸部如此巨大以至于${his}这件衣服无法扣上扣子。`;
					} else if (slave.boobs > 4000) {
						r += `${slave.slaveName}'的胸部太大了，以至于妨碍 ${his} 连衣裙被扣上。`;
					} else if (slave.boobs > 2000) {
						r += `${slave.slaveName}'她的胸部太大了，把衣服都绷紧了 ${his}连衣裙。`;
					} else if (slave.boobs > 800) {
						r += `${slave.slaveName}'s ${adjNoun}紧绷着${his}连衣裙。`;
					} else {
						r += `${slave.slaveName} cuts a dashing figure in ${his}连衣裙。${slave.boobs < 300 ? `${His} ${App.Desc.boobBits.adjective(slave.boobs)} breasts are barely there.` : ''}`;
					}
					break;
				case "a nice nurse outfit":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 12000) {
						r += `${adjNoun} are too big for ${his} 擦拭顶部，它无用地停在上方 ${his}胸围。`;
					} else if (slave.boobs > 4000) {
						r += `${adjNoun}紧绷着${his} 洗手衣上衣，它勉强只能遮住 ${his} 乳头。`;
					} else if (slave.boobs > 2000) {
						r += `${adjNoun}紧绷着${his} 刷手服上衣，尽管剪裁实用，却被完全撑满了。`;
					} else if (slave.boobs > 800) {
						r += `${adjNoun} 填写完整 ${his} 擦洗上衣，尽管剪裁偏向实用。`;
					} else if (slave.boobs < 300) {
						r += `擦洗顶部紧紧贴合 ${his}平胸。`;
					} else {
						r += `${adjNoun}隐藏在${his} 清理顶部。`;
					}
					break;
				case "a mini dress":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 12000) {
						r += `迷你连衣裙被拉下，好让 ${his} 硕大的乳房自由垂落。`;
					} else if (slave.boobs > 4000) {
						r += `${adjNoun}拉伸 ${his} 定制连衣裙已绷到极限。`;
					} else if (slave.boobs > 800) {
						r += `${adjNoun}拉伸 ${his} 连衣裙紧绷，毫无想象余地。`;
					} else if (slave.boobs < 300) {
						r += `紧身连衣裙${his} 平坦的胸部，突出地展示 ${his} ${slave.nipples} 透过布料的乳头。`;
					} else {
						r += `${adjNoun} 拉伸紧贴着 ${his} 连衣裙紧绷，几乎不留想象空间。`;
					}
					break;
				case "an apron":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 12000) {
						r += `胸部大得惊人，${his} 裙摆几乎无法容纳它们，和 ${he} 必须小心不要露出其中一侧或两侧的 ${his} ${slave.nipples}乳头作为 ${he}移动。`;
					} else if (slave.boobs > 4000) {
						r += `${adjNoun}填充${his} 绷紧的围裙，偶尔会露出……的两侧 ${his} ${slave.nipples}乳头裸露。`;
					} else if (slave.boobs > 800) {
						r += `${adjNoun}填充${his} 被撑得紧绷的围裙，勉强才能完全遮住 ${his} ${slave.nipples} 乳头。`;
					} else if (slave.boobs < 300) {
						r += `围裙平整地贴着 ${his} 小箱子和 ${slave.nipples} 乳头。`;
					} else {
						r += `${adjNoun}填充${his} 围裙，刻意穿着以遮住 ${his} ${slave.nipples} 乳头。`;
					}
					break;
				case "overalls":
				case "overalls and flannel":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 12000) {
						r += `${adjNoun} 的体型如此庞大以至于 ${his} 工装裤几乎无法容纳它们，而 ${he} 必须小心不要露出其中一侧或两侧的 ${his} ${slave.nipples}乳头作为 ${he}移动。`;
					} else if (slave.boobs > 4000) {
						r += `${adjNoun} 从工装裤的两侧探出头来， ${his} 绷紧的背带裤，常常露出……的两侧 ${his} ${slave.nipples} 乳头。`;
					} else if (slave.boobs > 800) {
						r += `${adjNoun}填充${his} 被撑得紧绷的背带裤，勉强才能完全遮住 ${his} ${slave.nipples} 乳头。`;
					} else if (slave.boobs < 300) {
						r += ` 工装裤平贴在 ${his} 小箱子和 ${slave.nipples} 乳头。`;
					} else {
						r += ` 工装裤被它们撑开 ${his} ${adjNoun}, 若隐若现地露出两侧，令人遐想。`;
					}
					break;
				case "a leotard":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 12000) {
						r += `${adjNoun} 的体型如此之大以至于甚至 ${his} 特制的紧身连体衣也难以真正托住它们。`;
					} else if (slave.boobs > 2000) {
						r += `${adjNoun} 拉伸了连体衣的弹力纤维 ${his} 紧身连体衣在其宽度上被绷得紧紧的。`;
					} else if (slave.boobs < 300) {
						r += ` 紧身衣紧紧地贴合 ${his} ${adjNoun}, 显著地展示 ${his} ${slave.nipples} 虽然被弹力面料覆盖着。`;
					} else {
						r += `${adjNoun}被...所取悦${his}连体泳衣。`;
					}
					break;
				case "a monokini":
					r += `的肩带${slave.slaveName}'的镂空连体泳衣在……中央交叉 ${his}的胸部，其余部分${his} ${adjNoun}完全裸露。`;
					break;
				case "a cybersuit":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 12000) {
						r += `${adjNoun} 将紧身衣绷得如此之紧，以至于 ${his}的乳头清晰可见。`;
					} else if (slave.boobs > 2000) {
						r += `${adjNoun} 将紧身衣绷得如此之紧，以至于 ${his}的乳头几乎可见。`;
					} else if (slave.boobs < 300) {
						r += `${adjNoun}被紧身衣紧紧包裹着，${his} 乳头顶着布料凸起。`;
					} else {
						r += `${adjNoun}被紧身衣紧紧包裹着，${his} 乳头顶着布料凸起。`;
					}
					break;
				case "a tight Imperial bodysuit":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 12000) {
						r += `${adjNoun} 将紧身衣大幅撑开，滑稽地鼓起变形，把胸前的徽纹向前顶出。`;
					} else if (slave.boobs > 2000) {
						r += `${adjNoun} 将紧身衣绷得如此之紧，以至于 ${his} 乳头几乎清晰可见，从胸前的徽纹处凸出来。`;
					} else if (slave.boobs < 300) {
						r += `${adjNoun}被紧身衣紧紧包裹着，${his} 斜压在胸前的徽纹上。`;
					} else {
						r += `${adjNoun} 被紧身衣紧紧包裹着，优雅地衬托出正面所饰家族纹章的高贵设计。`;
					}
					break;
				case "a bunny outfit":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 12000) {
						r += `${adjNoun} 的体型如此庞大以至于 ${his}连体睡衣无法控制它们；它被拉了下来，让它们自然垂落。`;
					} else if (slave.boobs > 6000) {
						r += `${adjNoun}大得惊人，${his}胸罩隐藏了特殊的支撑结构，以防止它们在最轻微的移动中弹出。胸部的肉大量溢出 ${his}上衣。`;
					} else if (slave.boobs > 2000) {
						r += `${adjNoun}大到${his} 连体内衣内置特殊的支撑结构，防止它们稍有动作就弹出来。`;
					} else if (slave.boobs > 800) {
						r += `${adjNoun} 始终处于快要从……中溢出的边缘 ${his}上衣。`;
					} else if (slave.boobs < 300) {
						r += `胸罩紧紧贴合 ${his} 平胸不知为何让 ${him}看起来甚至更扁平。`;
					} else {
						r += `连体内衣藏有巧妙的支撑结构，旨在让 ${his} 胸部看起来比实际大得多。`;
					}
					break;
				case "attractive lingerie for a pregnant woman":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 12000) {
						r += `的顶部已被重新裁剪以适应${his} 巨大的胸部。丰满的乳房几乎完全覆盖了 ${his} 丝绸内衣。 ${His} 丝绸背心在后面几乎看不见 ${his} 巨大的胸部。`;
					} else if (slave.boobs > 4000) {
						r += `${adjNoun} 矮人 ${his} 小号上装。它勉强能遮住 ${his} 乳头。 ${His} 丝质背心向两侧分开 ${his} 乳房。`;
					} else if (slave.boobs > 800) {
						r += `${adjNoun} 从上方和下方溢出 ${his} 紧身上衣。`;
					} else if (slave.boobs < 300) {
						r += ` 紧紧贴着 ${his}平胸。`;
					} else {
						r += ` 紧紧贴着 ${his} 胸口。`;
					}
					break;
				case "a maternity dress":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 12000) {
						r += ` 低领连衣裙无法遮住 ${his} ${adjNoun}, so ${he} 将其拉起，刚好在 ${his}胸围。`;
					} else if (slave.boobs > 4000) {
						r += ` 低领连衣裙几乎无法遮掩 ${his} ${adjNoun}. 它们从上方鼓胀而出，挤出一道深深的乳沟。`;
					} else if (slave.boobs > 1000) {
						r += `连衣裙领口低开，露出大量胸线。`;
					} else if (slave.boobs < 300) {
						r += ` 连衣裙低领，紧紧贴合 ${his} 平坦的胸部，刚好在上方结束 ${his} 乳头。`;
					} else {
						r += `连衣裙领口很低，下摆刚好在其上方 ${his} 乳头。`;
					}
					break;
				case "a courtesan dress":
					r += `${slave.slaveName}的无肩礼服包含半束腰`;
					if (slave.boobs > 20000) {
						r += `, 但完全被遗忘在 ${his} ${adjNoun}和无底的裂隙。`;
					} else if (slave.boobs > 4000) {
						r += `, 但几乎难以察觉 ${his} ${adjNoun} 和令人印象深刻的凹陷。`;
					} else if (slave.boobs > 800) {
						r += ` 强迫 ${his} ${adjNoun} 向上并向前，形成很深的乳沟。`;
					} else if (slave.boobs < 300) {
						r += ` 紧紧地拥抱 ${his} ${adjNoun}.`;
					} else {
						r += ` 强迫 ${his} ${adjNoun} 向上并向前。`;
					}
					break;
				case "a bimbo outfit":
					r += `${slave.slaveName}'s 过小的上衣露出 ${his} 乳罩完全暴露 `;
					if (slave.boobs > 10000) {
						r += ` 也没有为那件不堪重负的内衣提供任何支撑，帮它勉强兜住 ${his} 弹跳的巨兽。`;
					} else if (slave.boobs > 4000) {
						r += ` 因为它难以向其提供任何支持 ${his} 膨胀的胸膛。`;
					} else if (slave.boobs > 1000) {
						r += ` 当它紧紧地抚摸 ${his} ${adjNoun}.`;
					} else {
						r += `.`;
					}
					break;
				case "stretch pants and a crop-top":
					if (slave.boobs > 20000) {
						r += `${slave.slaveName} 穿着一件超大号定制露脐上衣，专为容纳 ${his}巨大的胸部。即使如此，它仍然紧绷着，努力遮盖住@${his} 乳头，大片乳肉从衣服下方和上方溢出来。`;
					} else if (slave.boobs > 10000) {
						r += `${slave.slaveName}'的超大号露脐上衣连一半都勉强遮不住 ${his} ${adjNoun}, 露出大片下乳，同时还能看到 ${his}的凹陷处。每一次动作都可能让乳头暴露出来。`;
					} else if (slave.boobs > 8000) {
						r += `${slave.slaveName}的 宽松的 上衣努力地包裹住@${his} ${adjNoun}, 露出大片下乳，同时还能看到 ${his} 乳沟。`;
					} else if (slave.boobs > 4000) {
						r += `${slave.slaveName}已经换上了最大的上衣。即使如此，它几乎无法完全遮盖住，形成了大量的凹陷处。`;
					} else if (slave.boobs > 2000) {
						r += `${slave.slaveName}的上衣努力地包裹住@${his} ${adjNoun}, 露出大片下乳，同时还能看到 ${his} 乳沟。`;
					} else if (slave.boobs > 800) {
						r += `${slave.slaveName}的上衣紧紧地包裹住@${his} ${adjNoun}，形成了大量的凹陷处。`;
					} else if (slave.boobs < 300) {
						r += `${slave.slaveName}的上衣紧紧地贴着${his}平胸。`;
					} else {
						r += `${slave.slaveName}的上衣紧紧地包裹住@${his} ${adjNoun}.`;
					}
					switch (slave.sexualFlaw) {
						case "neglectful":
							r += ' "全心全意为你" ';
							break;
						case "cum addict":
							r += ' "射精在这里性感" ';
							break;
						case "anal addict":
							r += ' "绕到后面" ';
							break;
						case "attention whore":
							r += ' "为吸引注意而闪光" ';
							break;
						case "breast growth":
							r += ' "可能更大" ';
							break;
						case "abusive":
							r += ' "调戏者可能被拍打" ';
							break;
						case "malicious":
							r += ' "小心，我会咬人" ';
							break;
						case "self hating":
							r += ' "Rough \'em Up" ';
							break;
						case "breeder":
							r += ' "Drink Deep" ';
							break;
						default:
							if (slave.fetishKnown === 1) {
								switch (slave.fetish) {
									case "submissive":
										r += ' "Take Me" ';
										break;
									case "cumslut":
										r += ' "Splash Zone" ';
										break;
									case "humiliation":
										r += ' "Flasher" ';
										break;
									case "buttslut":
										r += ' "绕到后面" ';
										break;
									case "boobs":
										r += ' "把手放这里" ';
										break;
									case "sadist":
										r += ' "尝尝疼痛" ';
										break;
									case "masochist":
										r += ' "粗暴一点" ';
										break;
									case "dom":
										r += ' "女王婊子" ';
										break;
									case "pregnancy":
										r += ' "吸我乳汁" ';
										break;
									case Fetish.MINDBROKEN:
										r += ' "自由婊子" ';
										break;
									default:
										r += ` ${App.Desc.inscrip(slave)} `;
										break;
								}
							} else {
								r += ` ${App.Desc.inscrip(slave)} `;
							}
					}
					r += `写在 ${his} 胸前，用大而鲜艳的字母。`;
					break;
				case "harem gauze":
					r += `${slave.slaveName}'的姬妾装 `;
					if (slave.boobs > 12000) {
						r += `让 ${his} ${adjNoun}休息在下方`;
					} else if (slave.boobs > 800) {
						r += `让 ${his} ${adjNoun}在下方自由摆动`;
					} else if (slave.boobs < 300) {
						r += `轻柔地覆盖 ${his}平坦的胸部与`;
					} else {
						r += `仅覆盖 ${his} ${adjNoun}带有`;
					}
					r += `一层薄薄的纱布。`;
					break;
				case "a slutty nurse outfit":
					r += `${slave.slaveName}的夹克 `;
					if (slave.boobs > 4000) {
						r += `在下方闭合 ${his} ${adjNoun}，几乎一切都可见。`;
					} else if (slave.boobs > 800) {
						r += `推动 ${his} ${adjNoun} 挤在一起，形成漂亮的乳沟。`;
					} else if (slave.boobs < 300) {
						r += `紧紧拥抱 ${his} 平坦的胸部，因为没有乳房可以挤出乳沟。`;
					} else {
						r += `推动 ${his} ${adjNoun} 挤在一起，尽可能挤出更多乳沟。`;
					}
					break;
				case "a schoolgirl outfit":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 4000) {
						r += `${adjNoun} are too big for ${his}衬衫，因此 ${he}它被系在它们下面；它们太宽松了，它都被埋在它们下面了。`;
					} else if (slave.boobs > 800) {
						r += `${adjNoun} are too big for ${his}衬衫，因此 ${he}'s把它系在它们下面，让它们完全裸露。`;
					} else if (slave.boobs < 300) {
						r += `衬衫紧紧拥抱 ${his}平胸。`;
					} else {
						r += `的衬衫仅勉强覆盖${his} ${adjNoun}.`;
					}
					break;
				case "a kimono":
					r += `${slave.slaveName}的和服`;
					if (slave.boobs > 12000) {
						r += `无法覆盖 ${his} ${adjNoun}, so ${he}让它们自然垂下。`;
					} else if (slave.boobs > 4000) {
						r += `勉强覆盖 ${his} ${adjNoun}. 它揭示了大部分 ${his} 胸部，仅遮住外缘 ${his} 乳房及其乳头。`;
					} else if (slave.boobs > 2000) {
						r += `矜持地遮住 ${his} ${adjNoun}，尽管无法掩盖它们荒谬的尺寸。`;
					} else if (slave.boobs < 300) {
						r += `温婉地倚靠在 ${his} ${adjNoun}.`;
					} else {
						r += `矜持地遮住 ${his} ${adjNoun}.`;
					}
					break;
				case "battledress":
					if (slave.boobs > 12000) {
						r += `${slave.slaveName}'s ${adjNoun} 几乎全靠一件特制的太空时代运动内衣支撑。`;
					} else if (slave.boobs > 2000) {
						r += `${slave.slaveName}'s ${adjNoun} 由一件特制的太空时代运动内衣支撑，外面还穿着 ${his}背心。`;
					} else if (slave.boobs < 300) {
						r += `${slave.slaveName} 是平得像熨衣板； ${he} 穿着 ${his} 背心，里面没有穿内衣。`;
					} else {
						r += `${slave.slaveName}'s ${adjNoun} 由运动内衣支撑，外面穿着 ${his}背心。`;
					}
					break;
				case "slutty jewelry":
					r += `${slave.slaveName}的镯子包括一个`;
					if (slave.boobs > 2000) {
						r += `薄链穿过 ${his} ${adjNoun}, 完全消失。`;
					} else if (slave.boobs > 800) {
						r += `薄链穿过 ${his} ${adjNoun}, 出现和消失时颇具诱惑力当 ${he}移动。`;
					} else if (slave.boobs < 300) {
						r += `thin chain that runs across ${his} ${adjNoun}.`;
					} else {
						r += `light chain that loops under ${his} ${adjNoun}.`;
					}
					break;
				case "a burqa":
					r += `${slave.slaveName}'的罩袍完全遮住了 ${his} ${adjNoun}`;
					if (slave.boobs > 12000) {
						r += ', 不过面料勉强能保证它们被完全遮住。';
					} else if (slave.boobs > 8000) {
						r += `. 它已经被大幅放宽，以覆盖全部 ${his} 胸口。`;
					} else if (slave.boobs > 4000) {
						r += `，尽管无法遮掩它们荒谬的尺寸。`;
					} else {
						r += '.';
					}
					break;
				case "a tube top and thong":
				case "a tube top":
				case "leather pants and a tube top":
					r += `${slave.slaveName}'的吊带背心完全遮住了 ${his} ${adjNoun}`;
					if (slave.boobs > 12000) {
						r += ', 不过面料勉强能保证它们被完全遮住。';
					} else if (slave.boobs > 8000) {
						r += `. 它已经被大幅放宽，以覆盖全部 ${his} 胸口。`;
					} else if (slave.boobs > 4000) {
						r += `，尽管无法遮掩它们荒谬的尺寸。`;
					} else {
						r += '.';
					}
					break;
				case "a button-up shirt and panties":
				case "a button-up shirt":
				case "a t-shirt":
				case "a t-shirt and thong":
				case "a t-shirt and panties":
				case "sport shorts and a t-shirt":
				case "a t-shirt and jeans":
					r += `${slave.slaveName}'的衬衫完全遮住了 ${his} ${adjNoun}`;
					if (slave.boobs > 12000) {
						r += ', 不过面料勉强能保证它们被完全遮住。';
					} else if (slave.boobs > 8000) {
						r += `. 它已经被大幅放宽，以覆盖全部 ${his} 胸口。`;
					} else if (slave.boobs > 4000) {
						r += `，尽管无法遮掩它们荒谬的尺寸。`;
					} else {
						r += '.';
					}
					break;
				case "an oversized t-shirt and boyshorts":
				case "an oversized t-shirt":
					r += `${slave.slaveName}的宽松的衬衫完全遮住了${his} ${adjNoun}`;
					if (slave.boobs > 12000) {
						r += `, 该织物很容易拉伸以覆盖 ${his}庞大的肉丘。`;
					} else if (slave.boobs > 8000) {
						r += `, 该织物很容易覆盖 ${his}荒谬大小的胸部。`;
					} else if (slave.boobs > 4000) {
						r += `，尽管无法遮掩它们荒谬的尺寸。`;
					} else {
						r += '.';
					}
					break;
				case "a thong":
				case "a skimpy loincloth":
				case "boyshorts":
				case "cutoffs":
				case "leather pants":
				case "panties":
				case "jeans":
				case "sport shorts":
				case "striped panties":
					if (slave.boobs < 300) {
						r += `${slave.slaveName}'s ${adjNoun}完全空无一物。`;
					} else {
						r += `${slave.slaveName}'s ${adjNoun}完全空无一物。`;
					}
					break;
				case "a tank-top":
				case "a tank-top and panties":
					r += `${slave.slaveName}的背心完全遮住了@${his} ${adjNoun}`;
					if (slave.boobs > 12000) {
						r += ', 不过面料勉强能保证它们被完全遮住。';
					} else if (slave.boobs > 8000) {
						r += `. 它已经被大幅放宽，以覆盖全部 ${his} 胸口。`;
					} else if (slave.boobs > 4000) {
						r += `，尽管无法遮掩它们荒谬的尺寸。`;
					} else {
						r += '.';
					}
					break;
				case "a sweater":
				case "a sweater and cutoffs":
				case "a sweater and panties":
					r += `${slave.slaveName}的毛衣完全遮住了@${his} ${adjNoun}`;
					if (slave.boobs > 12000) {
						r += ', 不过面料勉强能保证它们被完全遮住。';
					} else if (slave.boobs > 8000) {
						r += `. 它已经被大幅放宽，以覆盖全部 ${his} 胸口。`;
					} else if (slave.boobs > 4000) {
						r += `，尽管无法遮掩它们荒谬的尺寸。`;
					} else {
						r += '.';
					}
					break;
				case "leather pants and pasties":
				case "panties and pasties":
				case "pasties":
					r += `${slave.slaveName}的胸部@`;
					if (slave.boobs > 25000) {
						r += `完全赤裸，只有按比例显得极小的乳贴遮盖着 ${his} ${slave.nipples} 乳头。`;
					} else {
						r += `完全赤裸，除了遮盖着的乳贴 ${his} ${slave.nipples} 乳头。`;
					}
					break;
				case "a bra":
				case "a striped bra":
				case "a sports bra":
				case "sport shorts and a sports bra":
				case "striped underwear":
					r += `${slave.slaveName}'的胸罩完全遮住了 ${his} ${adjNoun}`;
					if (slave.boobs > 12000) {
						r += ', 不过面料勉强能保证它们被完全遮住。';
					} else if (slave.boobs > 8000) {
						r += `. 它已经被大幅放宽，以覆盖全部 ${his} 胸口。`;
					} else if (slave.boobs > 4000) {
						r += `，尽管无法遮掩它们荒谬的尺寸。`;
					} else {
						r += '.';
					}
					break;
				case "a nice pony outfit":
				case "a slutty pony outfit":
					r += `${slave.slaveName}'的服装完全遮住了 ${his} ${adjNoun}`;
					if (slave.boobs > 12000) {
						r += ', 不过面料勉强能保证它们被完全遮住。';
					} else if (slave.boobs > 8000) {
						r += `. 它已经被大幅放宽，以覆盖全部 ${his} 胸口。`;
					} else if (slave.boobs > 4000) {
						r += `，尽管无法遮掩它们荒谬的尺寸。`;
					} else {
						r += '.';
					}
					break;
				case "a one-piece swimsuit":
					r += `${slave.slaveName}'s swimsuit entirely conceals ${his} ${adjNoun}`;
					if (slave.boobs > 12000) {
						r += ', 不过面料勉强能保证它们被完全遮住。';
					} else if (slave.boobs > 8000) {
						r += `. 它已经被大幅放宽，以覆盖全部 ${his} 胸口。`;
					} else if (slave.boobs > 4000) {
						r += `，尽管无法遮掩它们荒谬的尺寸。`;
					} else {
						r += '.';
					}
					break;
				case "a gothic lolita dress":
				case "a hanbok":
					r += `${slave.slaveName}'s blouse entirely conceals ${his} ${adjNoun}`;
					if (slave.boobs > 12000) {
						r += ', 不过面料勉强能保证它们被完全遮住。';
					} else if (slave.boobs > 8000) {
						r += `. 它已经被大幅放宽，以覆盖全部 ${his} 胸口。`;
					} else if (slave.boobs > 4000) {
						r += `，尽管无法遮掩它们荒谬的尺寸。`;
					} else {
						r += '.';
					}
					break;
				case "a hijab and abaya":
				case "a niqab and abaya":
					r += `${slave.slaveName}'s abaya entirely conceals ${his} ${adjNoun}`;
					if (slave.boobs > 12000) {
						r += ', 不过面料勉强能保证它们被完全遮住。';
					} else if (slave.boobs > 8000) {
						r += `. 它已经被大幅放宽，以覆盖全部 ${his} 胸口。`;
					} else if (slave.boobs > 4000) {
						r += `，尽管无法遮掩它们荒谬的尺寸。`;
					} else {
						r += '.';
					}
					break;
				case "a klan robe":
				case "a slutty klan robe":
					r += `${slave.slaveName}'s robe entirely conceals ${his} ${adjNoun}`;
					if (slave.boobs > 12000) {
						r += ', 不过面料勉强能保证它们被完全遮住。';
					} else if (slave.boobs > 8000) {
						r += `. 它已经被大幅放宽，以覆盖全部 ${his} 胸口。`;
					} else if (slave.boobs > 4000) {
						r += `，尽管无法遮掩它们荒谬的尺寸。`;
					} else {
						r += '.';
					}
					break;
				case "a hijab and blouse":
					r += `${slave.slaveName}'s two shirts entirely conceal ${his} ${adjNoun}`;
					if (slave.boobs > 12000) {
						r += ', 不过面料勉强能保证它们被完全遮住。';
					} else if (slave.boobs > 8000) {
						r += `. 它们被大幅放宽，以便遮盖住整个 ${his} 胸口。`;
					} else if (slave.boobs > 4000) {
						r += `，尽管无法遮掩它们荒谬的尺寸。`;
					} else {
						r += '.';
					}
					break;
				case "a burkini":
					r += `${slave.slaveName}'s bikini entirely conceals ${his} ${adjNoun}`;
					if (slave.boobs > 12000) {
						r += ', 不过面料勉强能保证它们被完全遮住。';
					} else if (slave.boobs > 8000) {
						r += `. 它已经被大幅放宽，以覆盖全部 ${his} 胸口。`;
					} else if (slave.boobs > 4000) {
						r += `，尽管无法遮掩它们荒谬的尺寸。`;
					} else {
						r += '.';
					}
					break;
				case "a Santa dress":
					r += `${slave.slaveName}'的红色节日礼服设计有危险的低领口，这 `;
					if (slave.boobs > 12000) {
						r += `${his} 硕大的乳房毫无遮掩地溢出来。`;
					} else if (slave.boobs > 4000) {
						r += `仅用于支撑 ${his}巨大而裸露的乳房。`;
					} else if (slave.boobs > 2000) {
						r += `位于@的乳头位置${his} ${adjNoun}, 留下相当一部分的 ${his}的乳晕暴露在外。`;
					} else if (slave.boobs < 300) {
						r += `低垂在@${his} ${adjNoun}, 偶尔露出 ${his} 乳头。`;
					} else {
						r += `突显出${his} 乳沟，尤其是因为它似乎总是在滑落 ${his} 身体。`;
					}
					break;
				case "slave rags":
					if (slave.boobs < 300) {
						r += `${slave.slaveName}的破布覆盖在 ${his}平胸。`;
					} else if (slave.boobs > 4000) {
						r += `没有足够的破布来遮盖 ${his}丰满的胸部；相反，它们只遮住了一小部分乳沟。`;
					} else if (slave.boobs > 800) {
						r += `${slave.slaveName} 不得不用多块破布绑在一起，才有可能遮住 ${his} ${adjNoun}.`;
					} else {
						r += `${slave.slaveName}的破布勉强遮住 ${his} ${adjNoun}.`;
					}
					break;
				case "a slutty magical girl costume":
					if (slave.boobs < 300) {
						r += `${slave.slaveName}'的窄身连体衣剪裁极为贴身，紧紧贴住 ${his}平坦的胸部并突出显示 ${his} ${slave.nipples} 乳头。`;
					} else {
						r += `${slave.slaveName}'的窄身连体衣在胸部最宽， ${his} ${adjNoun} 每一处都被材质单独包裹并承托。`;
					}
					break;
				// WIP
				case "a superhero outfit":
				case "a streetwear outfit":
				case "a leather outfit":
				case "a tribal outfit":
				case "a tropical outfit":
				case "a valkyrie outfit":
				case "a coat and corset":
				case "a babydoll":
				case "a baroque dress":
				case "a country outfit":
				case "a cocktail dress":
				case "an ice queen outfit":
				case "a magical girl costume":
				case "a sundress":
				case "a red priestess outfit":
				case "an eastern european outfit":
				case "a wedding dress":
				case "an armored dress":
				case "a frilly bikini":
				case "a samba outfit":
				case "a cardigan":
				case "a turtleneck and miniskirt":
					break;
			}
		}
		return r;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {string}
	 */
	function detailedInspection(slave) {
		const {he, his, him, He, His, himself} = getPronouns(slave);
		const potentialDesc = ((slave.natural.boobs > slave.boobs + 100) && (V.geneticMappingUpgrade >= 1 || V.cheatMode !== 0) && V.showPotentialSizes === 1);

		/**
		 * Returns a short adjective describing the slave's muscle tone.
		 * @param {FC.SlaveState} slave
		 * @returns {string}
		 */
		function musclesTone(slave) {
			return slave.muscles > 95 ? 'shredded' : slave.muscles > 30 ? 'rippling' : 'toned';
		}

		/**
		 * Describes how well the slave can walk given chest size and build.
		 * @param {FC.SlaveState} slave
		 * @returns {string}
		 */
		function walkingAbility(slave) {
			if (!hasAnyLegs(slave)) {
				let r = `${he}可能无法行走，如果 ${he} 仍有双腿。`;
				if (potentialDesc) {
					if (V.showBoobCCs) {
						r += App.Desc.boobBits.format(` ${His}%预计NOUN会长到与 %VOLUME 毫升 每个，填满 %CUPs。`, slave.natural.boobs);
					} else {
						r += App.Desc.boobBits.format(` ${His}预计 %NOUN 会增长到 %CUPs。`, slave.natural.boobs);
					}
				}
				return r;
			} else if (slave.muscles >= 5) {
				let r = `${his} ${musclesTone(slave)} 背部肌肉仅靠支撑它们就能得到锻炼。如果它们再变大一点，${he} 可能连站都站不起来，更不用说走路了`;
				if (potentialDesc) {
					if (V.showBoobCCs) {
						r += App.Desc.boobBits.format(`；并且预计它们会继续增大。潜在可能达到每个 %VOLUME 毫升，填满 %CUPs`, slave.natural.boobs);
					} else {
						r += App.Desc.boobBits.format(`；并且预计它们会继续增大。潜在可能达到每个%CUPs`, slave.natural.boobs);
					}
				}
				r += ".";
				return r;
			} else {
				let r = `${he} 几乎站不起来。如果它们再变大一点，${he} 可能无法行走`;
				if (potentialDesc) {
					if (V.showBoobCCs) {
						r += App.Desc.boobBits.format(`；并且预计它们会继续增大。潜在可能达到每个 %VOLUME 毫升，填满 %CUPs`, slave.natural.boobs);
					} else {
						r += App.Desc.boobBits.format(`；并且预计它们会继续增大。潜在可能达到每个%CUPs`, slave.natural.boobs);
					}
				}
				r += ".";
				return r;
			}
		}

		/**
		 * Describes how well the slave can move at all given chest size and build.
		 * @param {FC.SlaveState} slave
		 * @returns {string}
		 */
		function movingAbility(slave) {
			if (!hasAnyLegs(slave)) {
				let r = `${he} 如果${he} 仍有双腿。`;
				if (potentialDesc) {
					if (V.showBoobCCs) {
						r += App.Desc.boobBits.format(` ${His}%预计NOUN会长到与 %VOLUME 毫升 每个，填满 %CUPs。`, slave.natural.boobs);
					} else {
						r += App.Desc.boobBits.format(` ${His}预计 %NOUN 会增长到 %CUPs。`, slave.natural.boobs);
					}
				}
				return r;
			} else if (slave.muscles >= 5) {
				let r = `${his} ${musclesTone(slave)} 肌肉仅靠与它们共处就能得到锻炼。如果它们再变大一点，${he} 可能完全无法移动`;
				if (potentialDesc) {
					if (V.showBoobCCs) {
						r += App.Desc.boobBits.format(`；并且预计它们会继续增大。潜在可能达到每个 %VOLUME 毫升，填满 %CUPs`, slave.natural.boobs);
					} else {
						r += App.Desc.boobBits.format(`；并且预计它们会继续增大。潜在可能达到每个%CUPs`, slave.natural.boobs);
					}
				}
				r += ".";
				return r;
			} else {
				let r = `${he} 几乎无法移动${himself}. 如果它们再长大一些, ${he}可能会完全无法移动`;
				if (potentialDesc) {
					if (V.showBoobCCs) {
						r += App.Desc.boobBits.format(`；并且预计它们会继续增大。潜在可能达到每个 %VOLUME 毫升，填满 %CUPs`, slave.natural.boobs);
					} else {
						r += App.Desc.boobBits.format(`；并且预计它们会继续增大。潜在可能达到每个%CUPs`, slave.natural.boobs);
					}
				}
				r += ".";
				return r;
			}
		}

		let r = `${His} `;
		if (slave.boobs < 300) {
			r += `${App.Desc.boobBits.adjective(slave.boobs)}胸部几乎不存在`;
			if (potentialDesc) {
				r += ', 但它们可以大到 ';
				if (V.showBoobCCs) {
					r += App.Desc.boobBits.format("%VOLUME 毫升 每个，填满 %CUPs", slave.natural.boobs);
				} else {
					r += App.Desc.boobBits.format("%CUPs", slave.natural.boobs);
				}
			}
			r += '.';
		} else if (slave.boobs < 4700) {
			if (V.showBoobCCs) {
				r += App.Desc.boobBits.format("%ADJ %NOUN，%VOLUME 毫升 每个，会装满 %CUPs", slave.boobs);
			} else {
				r += App.Desc.boobBits.format("%ADJ %NOUN, would fill %CUPs", slave.boobs);
			}
			if (potentialDesc) {
				r += ' 而且预计它们会长到 ';
				if (V.showBoobCCs) {
					r += App.Desc.boobBits.format("%VOLUME 毫升 每个，填满 %CUPs", slave.natural.boobs);
				} else {
					r += App.Desc.boobBits.format("%CUPs", slave.natural.boobs);
				}
			}
			r += '.';
		} else if (slave.boobs < 5000 + (slave.muscles * 20) && slave.physicalAge <= 3) {
			if (V.showBoobCCs) {
				r += App.Desc.boobBits.format("%ADJ %NOUN，%VOLUME 毫升 每个，会装满 %CUPs", slave.boobs);
			} else {
				r += App.Desc.boobBits.format("%ADJ %NOUN, would fill %CUPs", slave.boobs);
			}
			r += `而且大到${walkingAbility(slave)}`;
		} else if (slave.boobs < 8500) {
			if (V.showBoobCCs) {
				r += App.Desc.boobBits.format("%ADJ %NOUN，%VOLUME 毫升 每个，会装满 %CUPs", slave.boobs);
			} else {
				r += App.Desc.boobBits.format("%ADJ %NOUN, would fill %CUPs", slave.boobs);
			}
			r += '.';
		} else if (slave.boobs < 10000 + (slave.muscles * 50) && slave.physicalAge <= 12) {
			r += `${App.Desc.boobBits.noun(slave.boobs, false)}拥有 ${slave.boobsImplant / slave.boobs >= .50 ? 'been altered' : 'grown'}超越了比例的假象。 `;
			if (V.showBoobCCs) {
				r += `在 ${num(slave.boobs)}每个CC，它们`;
			} else {
				r += '他们';
			}
			r += `大到${walkingAbility(slave)}`;
		} else if (slave.boobs < 25000 + (slave.muscles * 20) && slave.physicalAge <= 3) {
			r += `${App.Desc.boobBits.noun(slave.boobs, false)}拥有 ${slave.boobsImplant / slave.boobs >= .50 ? 'been altered' : 'grown'} 早已毫无分寸可言。 `;
			if (V.showBoobCCs) {
				r += `在 ${num(slave.boobs)}每个CC，它们`;
			} else {
				r += '他们';
			}
			r += `大到${movingAbility(slave)}`;
		} else if (slave.boobs < 25000 + (slave.muscles * 100) && slave.physicalAge < 18 && slave.physicalAge >= 13) {
			r += `${App.Desc.boobBits.noun(slave.boobs, false)}拥有 ${slave.boobsImplant / slave.boobs >= .50 ? 'been altered' : 'grown'} 早已毫无分寸可言。 `;
			if (V.showBoobCCs) {
				r += `在 ${num(slave.boobs)}每个CC，它们`;
			} else {
				r += '他们';
			}
			r += `大到${walkingAbility(slave)}`;
		} else if (slave.boobs < 25000) {
			r += `${App.Desc.boobBits.noun(slave.boobs, false)}`;
			if (V.showBoobCCs) {
				r += `, at ${num(slave.boobs)} 个CC，`;
			}
			r += `拥有 ${slave.boobsImplant / slave.boobs >= .50 ? 'been altered' : 'grown'} 早已毫无分寸可言。 `;
		} else if (slave.boobs < 40000 + (slave.muscles * 200) && slave.physicalAge >= 18) {
			r += App.Desc.boobBits.noun(slave.boobs, false);
			if (V.showBoobCCs) {
				r += `, ${num(slave.boobs)} 个CC，`;
			}
			r += `大到${walkingAbility(slave)}`;
		} else {
			r += App.Desc.boobBits.noun(slave.boobs, false);
			if (V.showBoobCCs) {
				r += `, ${num(slave.boobs)} 个CC，`;
			}
			if (isAmputee(slave)) {
				r += ` 规模过于庞大，最好还是离开 ${him}静止地置于其上。 ${His} 每个乳房的重量都超过其余部分的两倍 ${his} 身体，因为 ${his}身体除了${his} 头部、躯干和胸部。`;
			} else {
				r += ` 过于巨大，以至于实际上使其动弹不得 ${him}. ${He}'最舒服的姿势是躺着。`;
			}
		}
		return r;
	}
}();

/**
 * @param {FC.SlaveState} slave
 * @param {DescType} descType
 * @returns {string}
 */
App.Desc.boobsExtra = function(slave, descType) {
	const thisArcology = V.arcologies[0];
	const {he, his, him, He, His, girl, himself} = getPronouns(slave);

	/**
	 * Describes how accessible the penthouse is for very large breasts.
	 * @returns {string}
	 */
	function penthouseAccessibility() {
		let rt = '';
		if (V.boobAccessibility === 1) {
			rt = `幸好对 ${him}, 顶层公寓经过改造，以适应胸部丰满者的日常生活`;
		} else {
			rt = `${He}`;
			if (descType === DescType.MARKET) {
				rt += `将拥有`;
			} else {
				rt += ` has`;
			}
			rt += ` 住在你的顶层公寓里会遇到麻烦，因为它并非为 ${girl}带有胸腔的`;
		}
		rt += ' wider than a standard doorway.';
		return rt;
	}

	/**
	 * @param {slaveTestCallback} dairyTest
	 * @returns {string}
	 */
	function walkingRestrictions(dairyTest) {
		let r = '';
		if (slave.muscles > 95) {
			r += `然而, ${he} 的体型如此健壮，以至于 ${he} 仅靠……就能支撑它们 ${his} 流线型的背部肌肉。`;
		} else if (slave.muscles > 50) {
			r += `然而, ${he} 非常壮硕 ${he} 只能勉强做到，使用 ${his} `;
			if (hasBothArms(slave)) {
				r += `arms`;
			} else if (hasAnyArms(slave)) {
				r += `arm`;
			} else {
				r += `强壮的背部肌肉`;
			}
			r += `以支持它们。`;
		} else if (slave.muscles > 30) {
			r += `${He} 几乎无法独自走到 ${his} 走路时需要依靠双脚，通常 `;
			if (hasAnyArms(slave)) {
				if (hasBothArms(slave)) {
					r += `带有 ${his} 双臂交叉在 ${his} 胸部`;
				} else {
					r += `带有 ${his} 一只手放在 ${his} 胸部`;
				}
				r += `以帮助承受它们的重量。`;
			} else {
				r += `因……的重量而弓着背 ${his} 胸部。`;
			}
		} else if (slave.muscles > 5) {
			r += `${He}需要帮助才能到达@${his} 英尺，和`;
			if (slave.rules.mobility ==="permissive") {
				r += ` 在……时用支架支撑它们 ${he} 必须保持直立更长时间。`;
			} else {
				r += ` 必须借助墙壁和物体来支撑 ${himself} 否则可能会因重量而倒下。`;
			}
		} else if ((slave.assignment === App.Data.Facilities.dairy.jobs.cow.assignment) && (V.dairyRestraintsSetting > 1) && (dairyTest(slave))) {
			r += `固定用的皮带${him} 对挤奶机的使用已变得不那么必要，因为 ${his} 乳房长大到会被压住的程度 ${him} to it.`;
		} else {
			r += `${He} 无法到达 ${his} 未受帮助地移动，和`;
			if (slave.rules.mobility ==="permissive") {
				r += `使用带轮子的支架来支撑@${his} 胸部时，${he} 必须行走或保持直立。`;
			} else {
				r += ` 必须借助墙壁和物体来支撑 ${himself}并保持直立。`;
			}
		}
		return r;
	}

	/**
	 * @param {slaveTestCallback} dairyTest
	 * @returns {string}
	 */
	function movingRestrictions(dairyTest) {
		let r = '';
		if (slave.muscles > 95) {
			r += `然而, ${he} 的体型如此健壮，以至于 ${he} 可以使用它们爬行 ${his} 强壮的肌肉。`;
		} else if (slave.muscles > 50) {
			r += `然而, ${he} 非常壮硕 ${he} 能够爬行，借助 ${his} 强壮的肌肉来承载体重。`;
		} else if (slave.muscles > 30) {
			r += `${He} 勉强能将它们抬离地面，但 ${his}强健的身体使@${him} 以保留些许行动能力。`;
		} else if (slave.muscles > 5) {
			r += `${He} 需要他人帮忙才能抬起，而且几乎只能把它们在地上拖着走，倘若 ${he}想要去某个地方。`;
		} else if ((slave.assignment === App.Data.Facilities.dairy.jobs.cow.assignment) && (V.dairyRestraintsSetting > 1) && (dairyTest(slave))) {
			r += `固定用的皮带${him} 对挤奶机的使用已变得不那么必要，因为 ${his} 乳房长大到会被压住的程度 ${him} to it.`;
		} else {
			r += `${He} 需要他人帮忙才能抬起，几乎只能勉强把它们在地上拖着走。`;
		}
		return r;
	}

	/**
	 * @param {number} sizeLimit
	 * @param {number} bodySize
	 * @param {number} dwarfSize
	 * @param {slaveTestCallback} dairyTest
	 * @returns {string}
	 */
	function livingRestrictions(sizeLimit, bodySize, dwarfSize, dairyTest) {
		let res = [];
		if (slave.boobs > sizeLimit) {
			if (slave.fuckdoll > 0) {
				res.push(`对于性偶而言，拥有巨大乳房的困难大大减轻了，因为 ${he}'几乎总是被束缚着、静止不动，或者两者兼有。`);
			} else {
				if (canWalk(slave)) {
					res.push(`${His} 乳房太重，以至于 ${him} 要走路。`);
					res.push(walkingRestrictions(dairyTest));
				} else if (slave.boobs >= dwarfSize) {
					res.push(`它们都比 ${him}，使 ${him} 大部分胸部。`);
				} else if (slave.boobs >= bodySize) {
					res.push(`她们每一个都差不多和@一样大 ${him}，使 ${him} 大部分胸部。`);
				} else {
					res.push(`她们合在一起几乎和@一样大 ${his} 躯干，使 ${him} 大约一半的胸部还要大。`);
				}
				if (canMove(slave) && !canWalk(slave)) {
					res.push(`${His} 乳房太重，以至于 ${him}无法移动。`);
					res.push(movingRestrictions(dairyTest));
				}
				if (slave.boobs >= 25000) {
					if ((slave.assignment !== App.Data.Facilities.dairy.jobs.cow.assignment) || (V.dairyRestraintsSetting < 2)) {
						res.push(penthouseAccessibility());
					}
				}
			}
		}
		return res.join(' ');
	}

	let r = [];
	if (thisArcology.FSGenderFundamentalistLawBeauty + thisArcology.FSGenderRadicalistLawBeauty > 0) {
		if (slave.boobs > 12000) {
			r.push("她们太大了，在这里，那种时髦的女性理想身材简直是个笑话。");
		} else if (FutureSocieties.isActive('FSAssetExpansionist', thisArcology)) {
			if (slave.boobs > 4300) {
				r.push("她们对于时髦的女性理想身材来说太大了。");
			} else if (slave.boobs >= 1600) {
				r.push("她们比时髦女性理想身材所预期的要大，但考虑到你弧光都市的平均胸围，这并不令人意外。");
			} else {
				r.push("它们对于时尚的女性理想来说太小了。");
			}
		} else if (slave.boobs > 800) {
			r.push("她们对于时髦的女性理想身材来说太大了。");
		} else if (slave.boobs < 500) {
			r.push("它们对于时尚的女性理想来说太小了。");
		}
	} else if (thisArcology.FSSlimnessEnthusiastLaw === 1) {
		if (slave.boobs >= 300) {
			r.push("它们的存在感对时尚的女性理想来说太强了。");
		}
	} else if (thisArcology.FSHedonisticDecadenceLaw2 === 1) {
		if (slave.boobs < 2000) {
			r.push("它们对于时尚的女性理想来说太小了。");
		}
	}

	// trouble moving, same size as body, dwarfs body, pins to milker
	if (slave.physicalAge <= 3) {
		r.push(livingRestrictions(4000, 10000, 40000, s => s.boobs > 5100 + (s.muscles * 20)));
	} else if (slave.physicalAge <= 12) {
		r.push(livingRestrictions(8000, 20000, 100000, s => s.boobs > 11000 + (s.muscles * 50)));
	} else if (slave.physicalAge < 18) {
		r.push(livingRestrictions(15000, 30000, 250000, s => s.boobs > 26000 + (s.muscles * 100)));
	} else { // slave.physicalAge >= 18
		r.push(livingRestrictions(25000, 40000, 500000, s => s.boobs > 45000 + (s.muscles * 200)));
	}

	if (slave.fuckdoll === 0) {
		if (slave.markings ==="heavily freckled") {
			if (slave.boobs > 2000) {
				r.push(`它们布满了雀斑，不过 ${his} 乳房大得每只乳房上的雀斑都分布得很开。`);
			} else if (slave.boobs > 250) {
				r.push(`乳房上布满雀斑，乳沟处的雀斑尤其密集。`);
			} else {
				r.push(`${His} 胸部布满密集的雀斑。`);
			}
		} else if (slave.markings ==="freckles") {
			if (slave.boobs > 250) {
				r.push(`的顶部 ${his}胸部和 ${his} 胸沟处的皮肤只有轻微的雀斑。`);
			} else {
				r.push(`${His} 胸部散布着淡淡的雀斑。`);
			}
		}
	}
	return r.join(' ');
};

/**
 * @param {FC.SlaveState} slave
 * @param {DescType} descType
 * @returns {string}
 */
App.Desc.nipples = function(slave, descType) {
	const {he, him, his, He, His} = getPronouns(slave);
	const nipColor = nippleColor(slave);

	let r = '';
	if (slave.fuckdoll > 0) {
		if (slave.lactation > 0) {
			r += `${His} ${slave.nipples}, ${nipColorCn(nipColor)}, 乳白色的乳头从服装的孔洞中伸出，以便饮用。`;
		} else {
			r += `${His} 乳头完全被遮住了。`;
		}
	} else if ((slave.assignment === App.Data.Facilities.dairy.jobs.cow.assignment) && (V.dairyRestraintsSetting > 1)) {
		r += `${His} `;
		switch (slave.nipples) {
			case "tiny":
				r += `小小的 ${nipColorCn(nipColor)} 乳头太小，吸奶器吸不住，吸力把大量乳房也一并吸了进去。`;
				break;
			case "flat":
				r += `平坦的 ${nipColorCn(nipColor)} 乳头让吸奶器无从抓附，因此只能依靠吸力来让罩杯贴住 ${his} ${(slave.boobsImplant / slave.boobs) >= 0.90 ? "firm " : ""}乳房。`;
				break;
			case "puffy":
				r += `鼓胀的 ${nipColorCn(nipColor)} 乳头与吸乳器的吸力形成了良好的密封。`;
				break;
			case "partially inverted":
				r += `${nipColorCn(nipColor)}, 半隐藏的乳头导致 ${him} 吸乳器拉扯乳头时带来些许不适。`;
				break;
			case "inverted":
				r += `${nipColorCn(nipColor)}, 凹陷的乳头被吸乳器强劲的吸力痛苦地吸得凸起。`;
				break;
			case "huge":
				r += `巨大的 ${nipColorCn(nipColor)} 乳头完全填满了吸乳器。`;
				break;
			case "fuckable":
				r += `可性爱玩偶的${nipColorCn(nipColor)} 乳头被特殊的吸乳器填满，这些吸乳器伸入 ${his} 乳房。`;
				break;
			default:
				r += `${nipColorCn(nipColor)} 乳头正被挤奶器的强力吸力拉扯着。`;
		}
	} else {
		r += `${His} ${nipColorCn(nipColor)}乳头是 `;
		if ((slave.aphrodisiacs > 0) || (slave.energy > 95) || slave.inflationType ==="aphrodisiac") {
			switch (slave.nipples) {
				case "tiny":
					r += 'stiff little nubs.';
					break;
				case "flat":
					r += '硬硬的小凸起，此刻绝不平坦。';
					break;
				case "puffy":
					r += '肿胀而挺立，每一处周围僵硬的肉体都向外鼓起，形成尖尖的突起。';
					break;
				case "partially inverted":
				case "inverted":
					r += ` 坚硬挺立。如果它们不是如此兴奋的话，${he} 乳头本来会是内陷的，但 ${he}'太兴奋了，所以一直凸出来。`;
					break;
				case "huge":
					if (slave.boobs - slave.boobsImplant > 7500) {
						r += `与...成比例 ${his}乳房：它们僵硬挺立且 `;
						if ((slave.dick > 0) && (slave.dick < 3)) {
							r += `比...大 ${his}女孩的阴茎。`;
						} else if ((slave.height < 160) && hasAnyArms(slave)) {
							r += `几乎和...一样大 ${his}小 `;
							if (hasBothArms(slave)) {
								r += `拳头。`;
							} else {
								r += `拳头。`;
							}
						} else {
							r += `足够大，可以被手淫。`;
						}
					} else {
						r += `巨大而挺立。`;
					}
					break;
				case "fuckable":
					r += `肿胀闭合并渗出 ${slave.milkFlavor === "none" ? `` : `${slave.milkFlavor}-flavored `}牛奶。`;
					break;
				default:
					r += '僵硬地挺立着。';
			}
		} else {
			switch (slave.nipples) {
				case "tiny":
					r += 'tiny little nubs.';
					break;
				case "flat":
					if (slave.piercing.nipple.weight !== 0) {
						r += "被 oversized 植入物的持续拉扯拉平。它们被穿刺固定，防止它们融入乳晕中。";
					} else {
						r += "因过大植入物持续牵拉而变平: 变软时，它们会与乳晕融为一体。";
					}
					break;
				case "puffy":
					r += '肿胀的，每一处周围的柔软肉体向外隆起，形成一处凸起。';
					break;
				case "partially inverted":
					if (slave.piercing.nipple.weight !== 0) {
						r += "部分内陷，或者说是被穿刺所阻止。金属保持它们突出，造成一些不适。";
					} else {
						r += "partially inverted: 柔软时，它们与乳房前部齐平。";
					}
					break;
				case "inverted":
					if (slave.piercing.nipple.weight !== 0) {
						r += "内陷，或者说是被穿刺所阻止。金属保持它们突出，给奴隶带来相当大的不适。";
					} else {
						r += "内陷，完全被周围的乳房组织吞没。";
					}
					break;
				case "huge":
					if (slave.boobs - slave.boobsImplant > 7500) {
						r += `与...成比例 ${his}乳房：它们已经生长 `;
						if ((slave.dick > 0) && (slave.dick < 3)) {
							r += `比...大 ${his}小女孩的阴茎。`;
						} else if ((slave.height < 160) && hasAnyArms(slave)) {
							r += `几乎和...一样大 ${his}小 `;
							if (hasBothArms(slave)) {
								r += `拳头。`;
							} else {
								r += `拳头。`;
							}
						} else {
							r += `足够大，可以被手淫。`;
						}
					} else if (hasAnyArms(slave)) {
						r += `大小相当于……的末节 ${his}拇指，当勃起时。`;
					} else {
						r += `尺寸相当大。`;
					}
					break;
				case "fuckable":
					r += `完全内翻；它们深入到 ${his} 乳房，以便安全穿刺。`;
					break;
				default:
					r += "相当正常。";
			}
		}
	}

	if (slave.fuckdoll === 0) {
		if (V.showClothing === 1 && descType !== DescType.MARKET) {
			switch (slave.clothes) {
				case "a monokini":
					r += ` 自从 ${he} 赤裸上身，清晰可见。`;
					break;
				case "a slutty magical girl costume":
					r += ` 透过其材质，每一处细节都清晰可见 ${his} 服装。`;
					break;
				default:
					if (!["可被侵犯", "倒置", "部分内陷", "小巧的", "平坦"].includes(slave.nipples)) {
						switch (slave.clothes) {
							case "cutoffs and a t-shirt":
								r += ` 自从 ${he} 没穿胸罩，撑起了……的前襟 ${his} T恤。`;
								break;
							case "clubslut netting":
								r += `它们撑起前方的 ${his} 网状物。`;
								break;
							case "a courtesan dress":
								r += ` 明显撑起了……的薄面料 ${his}连衣裙。`;
								break;
							case "stretch pants and a crop-top":
								r += ` 自从 ${he} 没穿胸罩，撑起了……的前襟 ${his} 背心。`;
						}
					}
			}
		}
	}

	if (slave.lactation > 0) {
		if ((slave.assignment === App.Data.Facilities.dairy.jobs.cow.assignment) && (V.dairyRestraintsSetting > 1)) {
			r += ` 从每个罩杯延伸出的透明线条 ${his} 乳头呈白色，不断流出 ${slave.milkFlavor === "none" ? `` : `${slave.milkFlavor}-flavored `}牛奶。`;
		} else if (slave.lactation === 1) {
			if (slave.boobs > 300) {
				if (slave.boobsMilk > 0) {
					r += ` ${His}乳房因胀满而疼痛 ${V.debugMode ? ` ${slave.boobsMilk}ccs of` : ""} ${slave.milkFlavor === "none" ? `` : `${slave.milkFlavor}-flavored `}牛奶。`;
				} else {
					r += ` ${His}母性的乳房充满了 ${slave.milkFlavor === "none" ? `` : `${slave.milkFlavor}-flavored `}牛奶。`;
				}
			} else {
				if (slave.boobsMilk > 0) {
					r += ` ${His}胸部因胀满而疼痛${V.debugMode ? ` ${slave.boobsMilk}ccs of` : ""} ${slave.milkFlavor === "none" ? `` : `${slave.milkFlavor} `}乳汁，稍有刺激便会渗出。`;
				} else {
					r += ` ${His} 敏感的胸部因充满 ${slave.milkFlavor === "none" ? `` : `${slave.milkFlavor}-flavored `}牛奶。`;
				}
			}
		} else if (slave.fuckdoll > 0) {
			r += ` ${His} 过度劳累、胀满的乳房无情地将乳头挤过孔洞。`;
		} else {
			if (slave.nipples ==="fuckable") {
				r += ` ${His} 可爱的乳头防止 ${him} 自动释放乳汁。强力的泌乳药物如此有效，以至于如果 ${he} 在过去一小时左右未被挤奶，积聚的压力会使 ${him} ${!canTalk(slave) ? 'weeping' : 'whining'}悲惨地；不过，这倒是很适合来一场有趣的乳头交。`;
			} else if (slave.nipples ==="inverted") {
				r += ` ${His} 倒置的乳头防止 ${him} 自动释放乳汁。强力的泌乳药物如此有效，以至于如果 ${he}在过去一小时左右没有被挤奶，积聚的压力让 ${him} ${!canTalk(slave) ? 'weeping' : 'whining'} 坑爹地。`;
			} else if (slave.energy > 95) {
				r += ` 强力的泌乳药物保持 ${his} 乳房充满@${slave.milkFlavor === "none" ? `` : `${slave.milkFlavor}-flavored `}乳汁，当 ${he} 高潮@${slave.balls > 0 ? `${he} releases three jets of white fluid: 每个乳头流出一股乳汁，还有一股精液从 ${his} dickhead` : `${he} cums milk out of ${his} nipples`}.`;
			} else {
				r += ` 催乳药剂效力极强，以至于如果 ${he} 在过去一小时左右没有被挤过奶, ${he} 留下 ${slave.milkFlavor === "none" ? `a milky mess` : `一团 ${slave.milkFlavor} 口味的奶`} 无论在哪里${he} 去了。`;
			}
		}
		if (slave.lactationAdaptation > 10) {
			if (slave.lactationAdaptation > 150) {
				r += ` ${He}'产出了如此大量的乳汁，以至于 ${his} 身体现在已专注于大量分泌。`;
			} else if (slave.lactationAdaptation > 50) {
				r += ` ${He}'s given so much milk that ${his} 身体现在已很好地适应大量分泌。`;
			} else {
				r += ` ${His} 身体已经习惯于产奶。`;
			}
		}
	}
	return r;
};

/**
 * @param {FC.SlaveState} slave
 * @param {DescType} descType
 * @returns {string}
 */
App.Desc.areola = function(slave, descType) {
	const {his, His, him} = getPronouns(slave);
	const nipColor = nippleColor(slave);

	let r = [];
	if (slave.fuckdoll === 0) {
		if (V.showBodyMods === 1) { // this seems wrong
			if (slave.piercing.areola.weight === 0) {
				switch (slave.areolae) {
					case 1:
						r.push(`${His}的乳晕很大且可爱，是由${nipColorCn(nipColor)}皮肤形成的${areolaShapeCn(slave.areolaeShape)}，环绕着每个乳头。`);
						break;
					case 2:
						r.push(`${His}的乳晕异常宽大，是由${nipColorCn(nipColor)}皮肤形成的引人注目的${areolaShapeCn(slave.areolaeShape)}，环绕着每个乳头。`);
						break;
					case 3:
						r.push(`${His} ${nipColorCn(nipColor)} 乳晕异常宽大，覆盖了大部分的 ${slave.boobShape === "saggy" ? '底部' : '前部'}每侧乳房的 `);
						break;
					case 4:
						r.push(`${His} ${nipColorCn(nipColor)} 乳晕异常巨大，几乎完全覆盖了 ${slave.boobShape === "saggy" ? '底部' : '前部'}每侧乳房的 `);
						break;
					default:
						r.push(`${His} ${slave.nipples}乳头周围只有少量 ${nipColorCn(nipColor)}乳晕。`);
				}
				if (slave.areolaeShape === "heart") {
					r.push(`${His} ${nipColorCn(nipColor)} 乳晕呈心形，明显是手术改造的结果。`);
					if (slave.boobShape === "saggy") {
						r.push(`${His} 不过母性般的乳房向下垂，只能看到每个心形的弧形顶部。`);
					}
				} else if (slave.areolaeShape === "star") {
					r.push(`${His} ${nipColorCn(nipColor)} 乳晕呈星形，明显是手术改造的结果。`);
					if (slave.boobShape === "saggy") {
						r.push(`${His} 不过母性般的乳房向下垂，只能看到每个星形的尖顶。`);
					}
				} else if (slave.areolaeShape !=="circle") {
					r.push(`${His}的${nipColorCn(nipColor)}乳晕呈${areolaShapeCn(slave.areolaeShape)}，明显是手术改造的结果。`);
					if (slave.boobShape === "saggy") {
						r.push(`${His} 不过母性般的乳房向下垂着，只露出各自的上部 ${slave.areolaeShape} 可见。`);
					}
				}
			} /* else {
				r.push(this.piercing.areola.weight(slave, pronouns));
			}*/
		}
		if (V.showClothing === 1 && descType !== DescType.MARKET) {
			if (slave.areolae > 1) {
				switch (slave.clothes) {
					case "a string bikini":
						r.push(`${His}比基尼泳衣仅覆盖 ${his}乳头，其余部分 ${his} 乳晕在它们周围淫靡地显露着。`);
						break;
					case "a nipple bikini":
						r.push(`${His} 乳头比基尼只是遮住了其同名部位，对它们周围淫靡显露的乳晕毫无遮挡。`);
						break;
					case "slutty business attire":
						r.push(`它们各自的上半部分在……顶部上方可见 ${his} 衬衫。`);
						break;
					case "a cheerleader outfit":
					case "a bunny outfit":
						r.push('它们各自的上半部分均可见。');
						break;
					case "a leotard":
						r.push(`的材质为 ${his} 连体衣又薄又紧，不仅 ${his}乳头明显，轮廓 ${his} 乳晕也隐约可见。`);
						break;
					case "a monokini":
						r.push(`随着 ${his}比基尼泳衣的 ${him} 裸露上半身， ${his} 乳晕自然一览无余。`);
						break;
					case "a slutty magical girl costume":
						r.push(`${His} 紧身衣剪裁得如此淫靡，不仅 ${his}乳头明显，轮廓 ${his} 乳晕也隐约可见。`);
						break;
				}
			}
		}
	}
	return r.join(' ');
};
