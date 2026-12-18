// cSpell:ignore ACUP

App.Desc.boobBits = function() {
	'use strict';

	const data = {
		299: {
			cup: "flat", anCup: false, adjective: ["androgynous", "flat"], noun: ["chest"]
		},
		399: {
			cup: "A-cup", anCup: true, adjective: ["pointy", "tiny"], noun: ["chest"]
		},
		499: {
			cup: "B-cup", anCup: false, adjective: ["perky", "small"], noun: ["boobs", "bosom", "breasts", "tits"]
		},
		649: {
			cup: "C-cup", anCup: false, adjective: ["curved", "healthy"], noun: ["boobs", "bosom", "breasts", "bust", "tits"]
		},
		799: {
			cup: "D-cup", anCup: false, adjective: ["big", "sizable"], noun: ["boobs", "bosom", "breasts", "bust", "tits"]
		},
		999: {
			cup: "DD-cup", anCup: false, adjective: ["big", "large"], noun: ["boobs", "bosom", "breasts", "bust", "tits"]
		},
		1199: {
			cup: "F-cup", anCup: true, adjective: ["hefty", "proud"], noun: ["boobs", "breasts", "mammaries", "tits", "udders"]
		},
		1399: {
			cup: "G-cup", anCup: false, adjective: ["hefty", "huge"], noun: ["breasts", "mammaries", "tits", "udders"]
		},
		1599: {
			cup: "H-cup", anCup: true, adjective: ["huge", "massive"], noun: ["breasts", "mammaries", "tits", "udders"]
		},
		1799: {
			cup: "I-cup", anCup: true, adjective: ["enormous", "massive"], noun: ["breasts", "mammaries", "tits", "udders"]
		},
		2049: {
			cup: "J-cup", anCup: false, adjective: ["enormous", "titanic"], noun: ["breasts", "mammaries", "tits", "udders"]
		},
		2299: {
			cup: "K-cup", anCup: false, adjective: ["stupendous", "titanic"], noun: ["breasts", "mammaries", "tits", "udders"]
		},
		2599: {
			cup: "L-cup", anCup: true, adjective: ["magnificent", "stupendous"], noun: ["breasts", "mammaries", "tits", "udders"]
		},
		2899: {
			cup: "M-cup", anCup: true, adjective: ["magnificent", "tremendous"], noun: ["breasts", "mammaries", "tits", "udders"]
		},
		3249: {
			cup: "N-cup", anCup: true, adjective: ["awe-inspiring", "tremendous"], noun: ["breasts", "mammaries", "tits", "udders"]
		},
		3599: {
			cup: "O-cup", anCup: true, adjective: ["absurd", "awe-inspiring"], noun: ["breasts", "mammaries", "tits", "udders"]
		},
		3949: {
			cup: "P-cup", anCup: false, adjective: ["attention-grabbing", "disproportionate"], noun: ["breasts", "mammaries", "tits", "udders"]
		},
		4299: {
			cup: "Q-cup", anCup: false, adjective: ["massive", "shocking"], noun: ["breasts", "mammaries", "tits", "udders"]
		},
		4699: {
			cup: "R-cup", anCup: true, adjective: ["jaw-dropping", "unreal"], noun: ["breasts", "mammaries", "tits", "udders"]
		},
		5099: {
			cup: "S-cup", anCup: true, adjective: ["astounding", "tremendous"], noun: ["breasts", "mammaries", "tits", "udders"]
		},
		5499: {
			cup: "T-cup", anCup: false, adjective: ["unmissable", "frightening"], noun: ["breasts", "mammaries", "tits", "udders"]
		},
		6499: {
			cup: "U-cup", anCup: false, adjective: ["unmissable", "attention-grabbing"], noun: ["breasts", "mammaries", "tits", "udders"]
		},
		6999: {
			cup: "V-cup", anCup: false, adjective: ["attention-grabbing", "spectacular"], noun: ["breasts", "mammaries", "tits", "udders"]
		},
		7499: {
			cup: "X-cup", anCup: true, adjective: ["spectacular", "unnatural"], noun: ["breasts", "mammaries", "tits", "udders"]
		},
		7999: {
			cup: "Y-cup", anCup: true, adjective: ["unnatural", "unreal"], noun: ["breasts", "mammaries", "tits", "udders"]
		},
		8499: {
			cup: "Z-cup", anCup: false, adjective: ["mind-blowing", "unreal"], noun: ["boobs", "breasts", "mammaries", "udders"]
		},
		8999: {
			cup: "ZZ-cup", anCup: true, adjective: ["mind-blowing", "unbelievable"], noun: ["breasts", "mammaries", "tits", "udders"]
		},
		9999: {
			cup: "ZZZ-cup", anCup: false, adjective: ["mind-blowing", "unbelievable"], noun: ["boobs", "breasts", "mammaries", "udders"]
		},
		14999: {
			cup: "", anCup: false,
			adjective: ["obscenely massive"],
			noun: ["boobs", "breasts", "mammaries", "masses of breastflesh", "udders"]
		},
		24999: {
			cup: "", anCup: false,
			adjective: ["arm-filling"],
			noun: ["boobs", "breasts", "mammaries", "masses of breastflesh", "udders"]
		},
		39999: {
			cup: "", anCup: false,
			adjective: ["figure-dominating"],
			noun: ["boobs", "breasts", "mammaries", "masses of breastflesh", "udders"]
		},
		54999: {
			cup: "", anCup: false,
			adjective: ["beachball-sized"],
			noun: ["boobs", "breasts", "mammaries", "masses of breastflesh", "udders"]
		},
		69999: {
			cup: "", anCup: false,
			adjective: ["lap-filling"],
			noun: ["boobs", "breasts", "mammaries", "masses of breastflesh", "udders"]
		},
		89999: {
			cup: "", anCup: false,
			adjective: ["door-crowding"],
			noun: ["boobs", "breasts", "mammaries", "masses of breastflesh", "udders"]
		},
		100000: {
			cup: "", anCup: false,
			adjective: ["door-jamming"],
			noun: ["boobs", "breasts", "mammaries", "masses of breastflesh", "udders"]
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
	 * '%CUP' => cup size (e.g. "C-cup")
	 * '%ACUP' => cup size with article (a/an)
	 * '%ADJ' => adjective (e.g. "small", "big")
	 * '%NOUN' => plural noun (e.g. "boobs", "tits")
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
		if (clothing && clothing.desc && "boobs" in clothing.desc) {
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
						r += `${slave.slaveName}穿着一件 oversized 毛衣，因为那是唯一能勉强遮住${his} ${adjNoun}的上衣。即使如此，它被拉得紧紧的，勉强遮住了${his}的乳头。`;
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
						r += ` 覆盖到刚好超过 ${his} 的 nipples，留下一大片美味的 unsupported 和 jiggling cleavage。`;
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
						r += ` and arm`;
						if (hasBothArms(slave)) {
							r += `s`;
						}
					}
					r += `, but is open in front, leaving ${his} `;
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
						r += `俱乐部 slut 网络被${slave.boobs > 4000 ? 'to the breaking point' : ''}的${his}${adjNoun}拉伸。`;
					} else if (slave.boobs < 300) {
						r += `夜店骚货网衣紧裹着${his}的${adjNoun}。`;
					} else {
						r += `clubslut 网衣紧紧包裹着${his}的${adjNoun}。`;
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
						r += `衬衫和 blouse 都在前面敞开，露出${his}的胸部，因为${he}无法将${his}的衣服扣在${his}的${adjNoun}上。`;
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
						r += `${slave.slaveName}的乳房太大，以至于阻止了${his}的 tunic 关闭。每一次动作都可能让${his}的衬衫纽扣变成碎片。`;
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
						r += `${slave.slaveName}'s tits are so immense that ${his} dress is incapable of being laced up.`;
					} else if (slave.boobs > 4000) {
						r += `${slave.slaveName}'的胸部太大了，以至于妨碍 ${his} dress from being laced up.`;
					} else if (slave.boobs > 2000) {
						r += `${slave.slaveName}'她的胸部太大了，把衣服都绷紧了 ${his} dress.`;
					} else if (slave.boobs > 800) {
						r += `${slave.slaveName}'s ${adjNoun} strain against ${his} dress.`;
					} else {
						r += `${slave.slaveName} cuts a dashing figure in ${his} dress. ${slave.boobs < 300 ? `${His} ${App.Desc.boobBits.adjective(slave.boobs)} breasts are barely there.` : ''}`;
					}
					break;
				case "a biyelgee costume":
					if (slave.boobs > 12000) {
						r += `${slave.slaveName}'s tits are so immense that ${his} dress is incapable of being buttoned up.`;
					} else if (slave.boobs > 4000) {
						r += `${slave.slaveName}'的胸部太大了，以至于妨碍 ${his} 连衣裙被扣上。`;
					} else if (slave.boobs > 2000) {
						r += `${slave.slaveName}'她的胸部太大了，把衣服都绷紧了 ${his} dress.`;
					} else if (slave.boobs > 800) {
						r += `${slave.slaveName}'s ${adjNoun} strain against ${his} dress.`;
					} else {
						r += `${slave.slaveName} cuts a dashing figure in ${his} dress. ${slave.boobs < 300 ? `${His} ${App.Desc.boobBits.adjective(slave.boobs)} breasts are barely there.` : ''}`;
					}
					break;
				case "a nice nurse outfit":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 12000) {
						r += `${adjNoun} are too big for ${his} scrub top, it rests uselessly atop ${his} bust.`;
					} else if (slave.boobs > 4000) {
						r += `${adjNoun} strain against ${his} 洗手衣上衣，它勉强只能遮住 ${his} nipples.`;
					} else if (slave.boobs > 2000) {
						r += `${adjNoun} strain against ${his} 刷手服上衣，尽管剪裁实用，却被完全撑满了。`;
					} else if (slave.boobs > 800) {
						r += `${adjNoun} nicely fill out ${his} 擦洗上衣，尽管剪裁偏向实用。`;
					} else if (slave.boobs < 300) {
						r += `scrub top tightly hugs ${his} flat chest.`;
					} else {
						r += `${adjNoun} are hidden beneath ${his} scrub top.`;
					}
					break;
				case "a mini dress":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 12000) {
						r += `迷你连衣裙被拉下，好让 ${his} 硕大的乳房自由垂落。`;
					} else if (slave.boobs > 4000) {
						r += `${adjNoun} stretch ${his} 定制连衣裙已绷到极限。`;
					} else if (slave.boobs > 800) {
						r += `${adjNoun} stretch ${his} 连衣裙紧绷，毫无想象余地。`;
					} else if (slave.boobs < 300) {
						r += `dress tightly hugs ${his} flat chest, prominently displaying ${his} ${slave.nipples} nipples though the fabric.`;
					} else {
						r += `${adjNoun} stretches taut against ${his} 连衣裙紧绷，几乎不留想象空间。`;
					}
					break;
				case "an apron":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 12000) {
						r += `breasts are so immense that ${his} apron can barely contain them, and ${he} 必须小心不要露出其中一侧或两侧的 ${his} ${slave.nipples} nipples as ${he} moves.`;
					} else if (slave.boobs > 4000) {
						r += `${adjNoun} fill out ${his} 绷紧的围裙，偶尔会露出……的两侧 ${his} ${slave.nipples} nipples bare.`;
					} else if (slave.boobs > 800) {
						r += `${adjNoun} fill out ${his} 被撑得紧绷的围裙，勉强才能完全遮住 ${his} ${slave.nipples} nipples.`;
					} else if (slave.boobs < 300) {
						r += `apron lies flatly against ${his} small chest and ${slave.nipples} nipples.`;
					} else {
						r += `${adjNoun} fill out ${his} 围裙，刻意穿着以遮住 ${his} ${slave.nipples} nipples.`;
					}
					break;
				case "overalls":
				case "overalls and flannel":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 12000) {
						r += `${adjNoun} are so immense that ${his} overalls can barely contain them, and ${he} 必须小心不要露出其中一侧或两侧的 ${his} ${slave.nipples} nipples as ${he} moves.`;
					} else if (slave.boobs > 4000) {
						r += `${adjNoun} peek out from the sides of ${his} 绷紧的背带裤，常常露出……的两侧 ${his} ${slave.nipples} nipples.`;
					} else if (slave.boobs > 800) {
						r += `${adjNoun} fill out ${his} 被撑得紧绷的背带裤，勉强才能完全遮住 ${his} ${slave.nipples} nipples.`;
					} else if (slave.boobs < 300) {
						r += `overalls lie flatly against ${his} small chest and ${slave.nipples} nipples.`;
					} else {
						r += `overalls are filled out by ${his} ${adjNoun}, 若隐若现地露出两侧，令人遐想。`;
					}
					break;
				case "a leotard":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 12000) {
						r += `${adjNoun} are so big that even ${his} 特制的紧身连体衣也难以真正托住它们。`;
					} else if (slave.boobs > 2000) {
						r += `${adjNoun} stretch the spandex of ${his} 紧身连体衣在其宽度上被绷得紧紧的。`;
					} else if (slave.boobs < 300) {
						r += `leotard tightly hugs ${his} ${adjNoun}, prominently displaying ${his} ${slave.nipples} nipples though the spandex.`;
					} else {
						r += `${adjNoun} is flattered by ${his} leotard.`;
					}
					break;
				case "a monokini":
					r += `The shoulder straps of ${slave.slaveName}'的镂空连体泳衣在……中央交叉 ${his} chest, leaving the rest of ${his} ${adjNoun} totally bare.`;
					break;
				case "a cybersuit":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 12000) {
						r += `${adjNoun} 将紧身衣绷得如此之紧，以至于 ${his} nipples are clearly visible.`;
					} else if (slave.boobs > 2000) {
						r += `${adjNoun} 将紧身衣绷得如此之紧，以至于 ${his} nipples are nearly visible.`;
					} else if (slave.boobs < 300) {
						r += `${adjNoun} is hugged tightly by the bodysuit, ${his} 乳头顶着布料凸起。`;
					} else {
						r += `${adjNoun} are hugged tightly by the bodysuit, ${his} 乳头顶着布料凸起。`;
					}
					break;
				case "a tight Imperial bodysuit":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 12000) {
						r += `${adjNoun} 将紧身衣大幅撑开，滑稽地鼓起变形，把胸前的徽纹向前顶出。`;
					} else if (slave.boobs > 2000) {
						r += `${adjNoun} 将紧身衣绷得如此之紧，以至于 ${his} 乳头几乎清晰可见，从胸前的徽纹处凸出来。`;
					} else if (slave.boobs < 300) {
						r += `${adjNoun} is hugged tightly by the bodysuit, ${his} 斜压在胸前的徽纹上。`;
					} else {
						r += `${adjNoun} 被紧身衣紧紧包裹着，优雅地衬托出正面所饰家族纹章的高贵设计。`;
					}
					break;
				case "a bunny outfit":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 12000) {
						r += `${adjNoun} are so immense that ${his} teddy can't contain them; 它被拉了下来，让它们自然垂落。`;
					} else if (slave.boobs > 6000) {
						r += `${adjNoun} are so huge that ${his} teddy conceals special stays to keep them from popping out at the slightest movement. Breast flesh massively overflows ${his} top.`;
					} else if (slave.boobs > 2000) {
						r += `${adjNoun} are so big that ${his} 连体内衣内置特殊的支撑结构，防止它们稍有动作就弹出来。`;
					} else if (slave.boobs > 800) {
						r += `${adjNoun} 始终处于快要从……中溢出的边缘 ${his} top.`;
					} else if (slave.boobs < 300) {
						r += `teddy tightly clings to ${his} flat chest somehow making ${him} look even flatter.`;
					} else {
						r += `连体内衣藏有巧妙的支撑结构，旨在让 ${his} 胸部看起来比实际大得多。`;
					}
					break;
				case "attractive lingerie for a pregnant woman":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 12000) {
						r += `top has been retailored to fit ${his} enormous bust. The ample breast flesh almost completely consumes ${his} silken lingerie. ${His} silken vest is barely visible behind ${his} massive tits.`;
					} else if (slave.boobs > 4000) {
						r += `${adjNoun} dwarf ${his} tiny top. It barely manages to cover ${his} nipples. ${His} 丝质背心向两侧分开 ${his} 乳房。`;
					} else if (slave.boobs > 800) {
						r += `${adjNoun} spill out from above and below ${his} tight top.`;
					} else if (slave.boobs < 300) {
						r += `top tightly clings to ${his} flat chest.`;
					} else {
						r += `top tightly clings to ${his} 胸口。`;
					}
					break;
				case "a maternity dress":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 12000) {
						r += `low cut dress can't contain ${his} ${adjNoun}, so ${he} keeps it pulled up just below ${his} bust.`;
					} else if (slave.boobs > 4000) {
						r += `low cut dress can barely conceal ${his} ${adjNoun}. 它们从上方鼓胀而出，挤出一道深深的乳沟。`;
					} else if (slave.boobs > 1000) {
						r += `dress is low cut and reveals a large amount of cleavage.`;
					} else if (slave.boobs < 300) {
						r += `dress is low cut, tightly hugs ${his} flat chest and ends just above ${his} nipples.`;
					} else {
						r += `连衣裙领口很低，下摆刚好在其上方 ${his} nipples.`;
					}
					break;
				case "a courtesan dress":
					r += `${slave.slaveName}'s shoulderless dress includes a half-corset`;
					if (slave.boobs > 20000) {
						r += `, but it's completely forgotten under ${his} ${adjNoun} and bottomless cleavage.`;
					} else if (slave.boobs > 4000) {
						r += `, but it's barely noticeable under ${his} ${adjNoun} and impressive cleavage.`;
					} else if (slave.boobs > 800) {
						r += ` to force ${his} ${adjNoun} 向上并向前，形成很深的乳沟。`;
					} else if (slave.boobs < 300) {
						r += ` that tightly hugs ${his} ${adjNoun}.`;
					} else {
						r += ` to force ${his} ${adjNoun} up and forward.`;
					}
					break;
				case "a bimbo outfit":
					r += `${slave.slaveName}'s undersized top leaves ${his} lacy bra entirely exposed`;
					if (slave.boobs > 10000) {
						r += ` 也没有为那件不堪重负的内衣提供任何支撑，帮它勉强兜住 ${his} bouncy behemoths.`;
					} else if (slave.boobs > 4000) {
						r += ` 因为它难以向其提供任何支持 ${his} heaving chest.`;
					} else if (slave.boobs > 1000) {
						r += ` as it tightly caresses ${his} ${adjNoun}.`;
					} else {
						r += `.`;
					}
					break;
				case "stretch pants and a crop-top":
					if (slave.boobs > 20000) {
						r += `${slave.slaveName} 穿着一件超大号定制露脐上衣，专为容纳 ${his} monumental tits. Even so, it's stretched taut just struggling to cover ${his} 乳头，大片乳肉从衣服下方和上方溢出来。`;
					} else if (slave.boobs > 10000) {
						r += `${slave.slaveName}'的超大号露脐上衣连一半都勉强遮不住 ${his} ${adjNoun}, 露出大片下乳，同时还能看到 ${his} cleavage. Every motion risks a nipple popping free.`;
					} else if (slave.boobs > 8000) {
						r += `${slave.slaveName}'s oversized crop-top struggles to contain ${his} ${adjNoun}, 露出大片下乳，同时还能看到 ${his} 乳沟。`;
					} else if (slave.boobs > 4000) {
						r += `${slave.slaveName} has swapped up to the largest crop-top available. Even so, it barely covers them and creates plenty of cleavage.`;
					} else if (slave.boobs > 2000) {
						r += `${slave.slaveName}'s crop-top struggles to contain ${his} ${adjNoun}, 露出大片下乳，同时还能看到 ${his} 乳沟。`;
					} else if (slave.boobs > 800) {
						r += `${slave.slaveName}'s crop-top tightly hugs ${his} ${adjNoun} creating plenty of cleavage.`;
					} else if (slave.boobs < 300) {
						r += `${slave.slaveName}'s crop-top tightly clings to ${his} flat chest.`;
					} else {
						r += `${slave.slaveName}'s crop-top tightly hugs ${his} ${adjNoun}.`;
					}
					switch (slave.sexualFlaw) {
						case "neglectful":
							r += ' "All For You" ';
							break;
						case "cum addict":
							r += ' "Cum \'ere Sexy" ';
							break;
						case "anal addict":
							r += ' "Reach Around Back" ';
							break;
						case "attention whore":
							r += ' "Will Flash For Attention" ';
							break;
						case "breast growth":
							r += ' "Could Be Bigger" ';
							break;
						case "abusive":
							r += ' "Fondlers May Be Slapped" ';
							break;
						case "malicious":
							r += ' "Careful, I Bite" ';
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
										r += ' "Reach Around" ';
										break;
									case "boobs":
										r += ' "Your Hands Here" ';
										break;
									case "sadist":
										r += ' "Taste the Pain" ';
										break;
									case "masochist":
										r += ' "Be Rough" ';
										break;
									case "dom":
										r += ' "Queen Bitch" ';
										break;
									case "pregnancy":
										r += ' "Milk Me" ';
										break;
									case Fetish.MINDBROKEN:
										r += ' "Free Slut" ';
										break;
									default:
										r += ` ${App.Desc.inscrip(slave)} `;
										break;
								}
							} else {
								r += ` ${App.Desc.inscrip(slave)} `;
							}
					}
					r += `is written across ${his} 胸前，用大而鲜艳的字母。`;
					break;
				case "harem gauze":
					r += `${slave.slaveName}'s harem girl outfit `;
					if (slave.boobs > 12000) {
						r += `lets ${his} ${adjNoun} rest beneath`;
					} else if (slave.boobs > 800) {
						r += `lets ${his} ${adjNoun} swing free beneath`;
					} else if (slave.boobs < 300) {
						r += `gently covers ${his} flat chest with`;
					} else {
						r += `only covers ${his} ${adjNoun} with`;
					}
					r += ` a thin film of gauze.`;
					break;
				case "a slutty nurse outfit":
					r += `${slave.slaveName}'s jacket `;
					if (slave.boobs > 4000) {
						r += `closes beneath ${his} ${adjNoun}, leaving almost everything visible.`;
					} else if (slave.boobs > 800) {
						r += `pushes ${his} ${adjNoun} 挤在一起，形成漂亮的乳沟。`;
					} else if (slave.boobs < 300) {
						r += `tightly hugs ${his} 平坦的胸部，因为没有乳房可以挤出乳沟。`;
					} else {
						r += `pushes ${his} ${adjNoun} 挤在一起，尽可能挤出更多乳沟。`;
					}
					break;
				case "a schoolgirl outfit":
					r += `${slave.slaveName}'s `;
					if (slave.boobs > 4000) {
						r += `${adjNoun} are too big for ${his} blouse, so ${he}'s tied it under them; 它们太大了，它都被埋在它们下面了。`;
					} else if (slave.boobs > 800) {
						r += `${adjNoun} are too big for ${his} blouse, so ${he}'s把它系在它们下面，让它们完全裸露。`;
					} else if (slave.boobs < 300) {
						r += `blouse tightly hugs ${his} flat chest.`;
					} else {
						r += `blouse only barely covers ${his} ${adjNoun}.`;
					}
					break;
				case "a kimono":
					r += `${slave.slaveName}'s kimono `;
					if (slave.boobs > 12000) {
						r += `can't cover ${his} ${adjNoun}, so ${he} leaves it hanging loose; 让它们自然垂下。`;
					} else if (slave.boobs > 4000) {
						r += `barely covers ${his} ${adjNoun}. It reveals most of ${his} 胸部，仅遮住外缘 ${his} breasts and their nipples.`;
					} else if (slave.boobs > 2000) {
						r += `demurely covers ${his} ${adjNoun}, though it cannot conceal their absurd size.`;
					} else if (slave.boobs < 300) {
						r += `demurely rests over ${his} ${adjNoun}.`;
					} else {
						r += `demurely covers ${his} ${adjNoun}.`;
					}
					break;
				case "battledress":
					if (slave.boobs > 12000) {
						r += `${slave.slaveName}'s ${adjNoun} 几乎全靠一件特制的太空时代运动内衣支撑。`;
					} else if (slave.boobs > 2000) {
						r += `${slave.slaveName}'s ${adjNoun} 由一件特制的太空时代运动内衣支撑，外面还穿着 ${his} tank top.`;
					} else if (slave.boobs < 300) {
						r += `${slave.slaveName} is flat as an ironing board; ${he} wears ${his} 背心，里面没有穿内衣。`;
					} else {
						r += `${slave.slaveName}'s ${adjNoun} 由运动内衣支撑，外面穿着 ${his} tank top.`;
					}
					break;
				case "slutty jewelry":
					r += `${slave.slaveName}'s bangles include a `;
					if (slave.boobs > 2000) {
						r += `thin chain that runs under ${his} ${adjNoun}, disappearing entirely.`;
					} else if (slave.boobs > 800) {
						r += `thin chain that runs under ${his} ${adjNoun}, appearing and disappearing enticingly when ${he} moves.`;
					} else if (slave.boobs < 300) {
						r += `thin chain that runs across ${his} ${adjNoun}.`;
					} else {
						r += `light chain that loops under ${his} ${adjNoun}.`;
					}
					break;
				case "a burqa":
					r += `${slave.slaveName}'s burqa entirely conceals ${his} ${adjNoun}`;
					if (slave.boobs > 12000) {
						r += ', 不过面料勉强能保证它们被完全遮住。';
					} else if (slave.boobs > 8000) {
						r += `. 它已经被大幅放宽，以覆盖全部 ${his} 胸口。`;
					} else if (slave.boobs > 4000) {
						r += `, though it cannot conceal their absurd size.`;
					} else {
						r += '.';
					}
					break;
				case "a tube top and thong":
				case "a tube top":
				case "leather pants and a tube top":
					r += `${slave.slaveName}'s tube top entirely conceals ${his} ${adjNoun}`;
					if (slave.boobs > 12000) {
						r += ', 不过面料勉强能保证它们被完全遮住。';
					} else if (slave.boobs > 8000) {
						r += `. 它已经被大幅放宽，以覆盖全部 ${his} 胸口。`;
					} else if (slave.boobs > 4000) {
						r += `, though it cannot conceal their absurd size.`;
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
					r += `${slave.slaveName}'s shirt entirely conceals ${his} ${adjNoun}`;
					if (slave.boobs > 12000) {
						r += ', 不过面料勉强能保证它们被完全遮住。';
					} else if (slave.boobs > 8000) {
						r += `. 它已经被大幅放宽，以覆盖全部 ${his} 胸口。`;
					} else if (slave.boobs > 4000) {
						r += `, though it cannot conceal their absurd size.`;
					} else {
						r += '.';
					}
					break;
				case "an oversized t-shirt and boyshorts":
				case "an oversized t-shirt":
					r += `${slave.slaveName}'s over-sized shirt entirely conceals ${his} ${adjNoun}`;
					if (slave.boobs > 12000) {
						r += `, the fabric easily stretches to cover ${his} expansive mounds of flesh.`;
					} else if (slave.boobs > 8000) {
						r += `, the fabric easily covers ${his} absurdly-sized breasts.`;
					} else if (slave.boobs > 4000) {
						r += `, though it cannot conceal their absurd size.`;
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
						r += `${slave.slaveName}'s ${adjNoun} is completely bare.`;
					} else {
						r += `${slave.slaveName}'s ${adjNoun} are completely bare.`;
					}
					break;
				case "a tank-top":
				case "a tank-top and panties":
					r += `${slave.slaveName}'s tank-top entirely conceals ${his} ${adjNoun}`;
					if (slave.boobs > 12000) {
						r += ', 不过面料勉强能保证它们被完全遮住。';
					} else if (slave.boobs > 8000) {
						r += `. 它已经被大幅放宽，以覆盖全部 ${his} 胸口。`;
					} else if (slave.boobs > 4000) {
						r += `, though it cannot conceal their absurd size.`;
					} else {
						r += '.';
					}
					break;
				case "a sweater":
				case "a sweater and cutoffs":
				case "a sweater and panties":
					r += `${slave.slaveName}'s sweater entirely conceals ${his} ${adjNoun}`;
					if (slave.boobs > 12000) {
						r += ', 不过面料勉强能保证它们被完全遮住。';
					} else if (slave.boobs > 8000) {
						r += `. 它已经被大幅放宽，以覆盖全部 ${his} 胸口。`;
					} else if (slave.boobs > 4000) {
						r += `, though it cannot conceal their absurd size.`;
					} else {
						r += '.';
					}
					break;
				case "leather pants and pasties":
				case "panties and pasties":
				case "pasties":
					r += `${slave.slaveName}'s breasts `;
					if (slave.boobs > 25000) {
						r += `完全赤裸，只有按比例显得极小的乳贴遮盖着 ${his} ${slave.nipples} nipples.`;
					} else {
						r += `完全赤裸，除了遮盖着的乳贴 ${his} ${slave.nipples} nipples.`;
					}
					break;
				case "a bra":
				case "a striped bra":
				case "a sports bra":
				case "sport shorts and a sports bra":
				case "striped underwear":
					r += `${slave.slaveName}'s bra entirely conceals ${his} ${adjNoun}`;
					if (slave.boobs > 12000) {
						r += ', 不过面料勉强能保证它们被完全遮住。';
					} else if (slave.boobs > 8000) {
						r += `. 它已经被大幅放宽，以覆盖全部 ${his} 胸口。`;
					} else if (slave.boobs > 4000) {
						r += `, though it cannot conceal their absurd size.`;
					} else {
						r += '.';
					}
					break;
				case "a nice pony outfit":
				case "a slutty pony outfit":
					r += `${slave.slaveName}'s outfit entirely conceals ${his} ${adjNoun}`;
					if (slave.boobs > 12000) {
						r += ', 不过面料勉强能保证它们被完全遮住。';
					} else if (slave.boobs > 8000) {
						r += `. 它已经被大幅放宽，以覆盖全部 ${his} 胸口。`;
					} else if (slave.boobs > 4000) {
						r += `, though it cannot conceal their absurd size.`;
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
						r += `, though it cannot conceal their absurd size.`;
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
						r += `, though it cannot conceal their absurd size.`;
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
						r += `, though it cannot conceal their absurd size.`;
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
						r += `, though it cannot conceal their absurd size.`;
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
						r += `, though they cannot conceal their absurd size.`;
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
						r += `, though it cannot conceal their absurd size.`;
					} else {
						r += '.';
					}
					break;
				case "a Santa dress":
					r += `${slave.slaveName}'的红色节日礼服设计有危险的低领口，这 `;
					if (slave.boobs > 12000) {
						r += `${his} 硕大的乳房毫无遮掩地溢出来。`;
					} else if (slave.boobs > 4000) {
						r += `serves only to prop up ${his} massive, otherwise naked breasts.`;
					} else if (slave.boobs > 2000) {
						r += `lies at nipple-level on ${his} ${adjNoun}, leaving a decent portion of ${his} areolae uncovered.`;
					} else if (slave.boobs < 300) {
						r += `hangs lowly on ${his} ${adjNoun}, occasionally revealing one of ${his} nipples.`;
					} else {
						r += `accentuates ${his} 乳沟，尤其是因为它似乎总是在滑落 ${his} 身体。`;
					}
					break;
				case "slave rags":
					if (slave.boobs < 300) {
						r += `${slave.slaveName}'s rags rest over ${his} flat chest.`;
					} else if (slave.boobs > 4000) {
						r += `没有足够的破布来遮盖 ${his} massive breasts; 相反，它们只遮住了一小部分乳沟。`;
					} else if (slave.boobs > 800) {
						r += `${slave.slaveName} 不得不用多块破布绑在一起，才有可能遮住 ${his} ${adjNoun}.`;
					} else {
						r += `${slave.slaveName}'s rags barely cover ${his} ${adjNoun}.`;
					}
					break;
				case "a slutty magical girl costume":
					if (slave.boobs < 300) {
						r += `${slave.slaveName}'的窄身连体衣剪裁极为贴身，紧紧贴住 ${his} flat chest and prominently displays ${his} ${slave.nipples} nipples.`;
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
				let r = `${he} might not be able to walk, if ${he} still had legs.`;
				if (potentialDesc) {
					if (V.showBoobCCs) {
						r += App.Desc.boobBits.format(` ${His} %预计NOUN会长到与 %VOLUME CCs each, filling %CUPs.`, slave.natural.boobs);
					} else {
						r += App.Desc.boobBits.format(` ${His} %预计NOUN会长到与 %CUPs.`, slave.natural.boobs);
					}
				}
				return r;
			} else if (slave.muscles >= 5) {
				let r = `${his} ${musclesTone(slave)} back muscles get a workout just from supporting them. If they grow any larger, ${he} 可能连站都站不起来，更不用说走路了`;
				if (potentialDesc) {
					if (V.showBoobCCs) {
						r += App.Desc.boobBits.format(`; And they are expected to grow larger. Potentially as large as %VOLUME CCs each, filling %CUPs`, slave.natural.boobs);
					} else {
						r += App.Desc.boobBits.format(`; And they are expected to grow larger. Potentially as large as %CUPs`, slave.natural.boobs);
					}
				}
				r += ".";
				return r;
			} else {
				let r = `${he} can barely stand. If they grow any larger, ${he} may not be able to walk`;
				if (potentialDesc) {
					if (V.showBoobCCs) {
						r += App.Desc.boobBits.format(`; And they are expected to grow larger. Potentially as large as %VOLUME CCs each, filling %CUPs`, slave.natural.boobs);
					} else {
						r += App.Desc.boobBits.format(`; And they are expected to grow larger. Potentially as large as %CUPs`, slave.natural.boobs);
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
				let r = `${he} might not be able to move at all, if ${he} still had legs.`;
				if (potentialDesc) {
					if (V.showBoobCCs) {
						r += App.Desc.boobBits.format(` ${His} %预计NOUN会长到与 %VOLUME CCs each, filling %CUPs.`, slave.natural.boobs);
					} else {
						r += App.Desc.boobBits.format(` ${His} %预计NOUN会长到与 %CUPs.`, slave.natural.boobs);
					}
				}
				return r;
			} else if (slave.muscles >= 5) {
				let r = `${his} ${musclesTone(slave)} muscles get a workout just from living with them. If they grow any larger, ${he} may not be able to move at all`;
				if (potentialDesc) {
					if (V.showBoobCCs) {
						r += App.Desc.boobBits.format(`; And they are expected to grow larger. Potentially as large as %VOLUME CCs each, filling %CUPs`, slave.natural.boobs);
					} else {
						r += App.Desc.boobBits.format(`; And they are expected to grow larger. Potentially as large as %CUPs`, slave.natural.boobs);
					}
				}
				r += ".";
				return r;
			} else {
				let r = `${he} can barely move ${himself}. 如果它们再长大一些, ${he} may become completely immobilized`;
				if (potentialDesc) {
					if (V.showBoobCCs) {
						r += App.Desc.boobBits.format(`; And they are expected to grow larger. Potentially as large as %VOLUME CCs each, filling %CUPs`, slave.natural.boobs);
					} else {
						r += App.Desc.boobBits.format(`; And they are expected to grow larger. Potentially as large as %CUPs`, slave.natural.boobs);
					}
				}
				r += ".";
				return r;
			}
		}

		let r = `${His} `;
		if (slave.boobs < 300) {
			r += `${App.Desc.boobBits.adjective(slave.boobs)} breasts are practically non-existent`;
			if (potentialDesc) {
				r += ', 但它们可以大到 ';
				if (V.showBoobCCs) {
					r += App.Desc.boobBits.format("%VOLUME CCs each, filling %CUPs", slave.natural.boobs);
				} else {
					r += App.Desc.boobBits.format("%CUPs", slave.natural.boobs);
				}
			}
			r += '.';
		} else if (slave.boobs < 4700) {
			if (V.showBoobCCs) {
				r += App.Desc.boobBits.format("%ADJ %NOUN, %VOLUME CCs each, would fill %CUPs", slave.boobs);
			} else {
				r += App.Desc.boobBits.format("%ADJ %NOUN, would fill %CUPs", slave.boobs);
			}
			if (potentialDesc) {
				r += ' 而且预计它们会长到 ';
				if (V.showBoobCCs) {
					r += App.Desc.boobBits.format("%VOLUME CCs each, filling %CUPs", slave.natural.boobs);
				} else {
					r += App.Desc.boobBits.format("%CUPs", slave.natural.boobs);
				}
			}
			r += '.';
		} else if (slave.boobs < 5000 + (slave.muscles * 20) && slave.physicalAge <= 3) {
			if (V.showBoobCCs) {
				r += App.Desc.boobBits.format("%ADJ %NOUN, %VOLUME CCs each, would fill %CUPs", slave.boobs);
			} else {
				r += App.Desc.boobBits.format("%ADJ %NOUN, would fill %CUPs", slave.boobs);
			}
			r += ` and are so large that ${walkingAbility(slave)}`;
		} else if (slave.boobs < 8500) {
			if (V.showBoobCCs) {
				r += App.Desc.boobBits.format("%ADJ %NOUN, %VOLUME CCs each, would fill %CUPs", slave.boobs);
			} else {
				r += App.Desc.boobBits.format("%ADJ %NOUN, would fill %CUPs", slave.boobs);
			}
			r += '.';
		} else if (slave.boobs < 10000 + (slave.muscles * 50) && slave.physicalAge <= 12) {
			r += `${App.Desc.boobBits.noun(slave.boobs, false)} have ${slave.boobsImplant / slave.boobs >= .50 ? 'been altered' : 'grown'} past pretense of proportion. `;
			if (V.showBoobCCs) {
				r += `在 ${num(slave.boobs)} CCs each, they`;
			} else {
				r += '他们';
			}
			r += ` are so large that ${walkingAbility(slave)}`;
		} else if (slave.boobs < 25000 + (slave.muscles * 20) && slave.physicalAge <= 3) {
			r += `${App.Desc.boobBits.noun(slave.boobs, false)} have ${slave.boobsImplant / slave.boobs >= .50 ? 'been altered' : 'grown'} 早已毫无分寸可言。 `;
			if (V.showBoobCCs) {
				r += `在 ${num(slave.boobs)} CCs each, they`;
			} else {
				r += '他们';
			}
			r += ` are so large that ${movingAbility(slave)}`;
		} else if (slave.boobs < 25000 + (slave.muscles * 100) && slave.physicalAge < 18 && slave.physicalAge >= 13) {
			r += `${App.Desc.boobBits.noun(slave.boobs, false)} have ${slave.boobsImplant / slave.boobs >= .50 ? 'been altered' : 'grown'} 早已毫无分寸可言。 `;
			if (V.showBoobCCs) {
				r += `在 ${num(slave.boobs)} CCs each, they`;
			} else {
				r += '他们';
			}
			r += ` are so large that ${walkingAbility(slave)}`;
		} else if (slave.boobs < 25000) {
			r += `${App.Desc.boobBits.noun(slave.boobs, false)}`;
			if (V.showBoobCCs) {
				r += `, at ${num(slave.boobs)} CCs each,`;
			}
			r += ` have ${slave.boobsImplant / slave.boobs >= .50 ? 'been altered' : 'grown'} 早已毫无分寸可言。 `;
		} else if (slave.boobs < 40000 + (slave.muscles * 200) && slave.physicalAge >= 18) {
			r += App.Desc.boobBits.noun(slave.boobs, false);
			if (V.showBoobCCs) {
				r += `, ${num(slave.boobs)} CCs each,`;
			}
			r += ` are so large that ${walkingAbility(slave)}`;
		} else {
			r += App.Desc.boobBits.noun(slave.boobs, false);
			if (V.showBoobCCs) {
				r += `, ${num(slave.boobs)} CCs each,`;
			}
			if (isAmputee(slave)) {
				r += ` 规模过于庞大，最好还是离开 ${him} resting atop them. ${His} 每个乳房的重量都超过其余部分的两倍 ${his} body, since ${his} body consists of nothing but ${his} head, torso, and breasts.`;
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
				rt += `'ll have`;
			} else {
				rt += ` has`;
			}
			rt += ` 住在你的顶层公寓里会遇到麻烦，因为它并非为 ${girl}s with chests`;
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
			r += `然而, ${he} is so powerfully built that ${he} 仅靠……就能支撑它们 ${his} rippling back muscles.`;
		} else if (slave.muscles > 50) {
			r += `然而, ${he} is so buff ${he} can manage it with effort, using ${his} `;
			if (hasBothArms(slave)) {
				r += `arms`;
			} else if (hasAnyArms(slave)) {
				r += `arm`;
			} else {
				r += `strong back muscles`;
			}
			r += ` to support them.`;
		} else if (slave.muscles > 30) {
			r += `${He} can barely manage to get to ${his} feet unaided, and usually walks `;
			if (hasAnyArms(slave)) {
				if (hasBothArms(slave)) {
					r += `with ${his} arms crossed under ${his} tits`;
				} else {
					r += `with ${his} arm placed under ${his} tits`;
				}
				r += ` to help take their weight.`;
			} else {
				r += `因……的重量而弓着背 ${his} tits.`;
			}
		} else if (slave.muscles > 5) {
			r += `${He} requires assistance to get to ${his} feet, and`;
			if (slave.rules.mobility === "permissive") {
				r += ` 在……时用支架支撑它们 ${he} 必须保持直立更长时间。`;
			} else {
				r += ` 必须借助墙壁和物体来支撑 ${himself} 否则可能会因重量而倒下。`;
			}
		} else if ((slave.assignment === App.Data.Facilities.dairy.jobs.cow.assignment) && (V.dairyRestraintsSetting > 1) && (dairyTest(slave))) {
			r += `The straps that secure ${him} 对挤奶机的使用已变得不那么必要，因为 ${his} 乳房长大到会被压住的程度 ${him} to it.`;
		} else {
			r += `${He} cannot get to ${his} feet unaided, and`;
			if (slave.rules.mobility === "permissive") {
				r += ` uses a wheeled stand to support ${his} boobs when ${he} 必须行走或保持直立。`;
			} else {
				r += ` 必须借助墙壁和物体来支撑 ${himself} and remain upright.`;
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
			r += `然而, ${he} is so powerfully built that ${he} can crawl with them using ${his} intense musculature.`;
		} else if (slave.muscles > 50) {
			r += `然而, ${he} is so buff ${he} 能够爬行，借助 ${his} 强壮的肌肉来承载体重。`;
		} else if (slave.muscles > 30) {
			r += `${He} 勉强能将它们抬离地面，但 ${his} toned body allows ${him} 以保留些许行动能力。`;
		} else if (slave.muscles > 5) {
			r += `${He} 需要他人帮忙才能抬起，而且几乎只能把它们在地上拖着走，倘若 ${he} want to move someplace.`;
		} else if ((slave.assignment === App.Data.Facilities.dairy.jobs.cow.assignment) && (V.dairyRestraintsSetting > 1) && (dairyTest(slave))) {
			r += `The straps that secure ${him} 对挤奶机的使用已变得不那么必要，因为 ${his} 乳房长大到会被压住的程度 ${him} to it.`;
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
					res.push(`${His} 乳房太重，以至于 ${him} to walk.`);
					res.push(walkingRestrictions(dairyTest));
				} else if (slave.boobs >= dwarfSize) {
					res.push(`They each dwarf ${him}, making ${him} mostly boob.`);
				} else if (slave.boobs >= bodySize) {
					res.push(`她们每一个都差不多和@一样大 ${him}, making ${him} mostly boob.`);
				} else {
					res.push(`她们合在一起几乎和@一样大 ${his} torso, making ${him} about half boob.`);
				}
				if (canMove(slave) && !canWalk(slave)) {
					res.push(`${His} 乳房太重，以至于 ${him} to move at all.`);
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
		if (slave.markings === "heavily freckled") {
			if (slave.boobs > 2000) {
				r.push(`They're covered in freckles, though ${his} 乳房大得每只乳房上的雀斑都分布得很开。`);
			} else if (slave.boobs > 250) {
				r.push(`乳房上布满雀斑，乳沟处的雀斑尤其密集。`);
			} else {
				r.push(`${His} 胸部布满密集的雀斑。`);
			}
		} else if (slave.markings === "freckles") {
			if (slave.boobs > 250) {
				r.push(`The tops of ${his} breasts and ${his} cleavage are lightly freckled.`);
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
			r += `${His} ${slave.nipples}, ${nipColor}, 乳白色的乳头从服装的孔洞中伸出，以便饮用。`;
		} else {
			r += `${His} nipples are completely obscured.`;
		}
	} else if ((slave.assignment === App.Data.Facilities.dairy.jobs.cow.assignment) && (V.dairyRestraintsSetting > 1)) {
		r += `${His} `;
		switch (slave.nipples) {
			case "tiny":
				r += `tiny ${nipColor} 乳头太小，吸奶器吸不住，吸力把大量乳房也一并吸了进去。`;
				break;
			case "flat":
				r += `flat ${nipColor} 乳头让吸奶器无从抓附，因此只能依靠吸力来让罩杯贴住 ${his} ${(slave.boobsImplant / slave.boobs) >= 0.90 ? "firm " : ""}乳房。`;
				break;
			case "puffy":
				r += `puffy ${nipColor} 乳头与吸乳器的吸力形成了良好的密封。`;
				break;
			case "partially inverted":
				r += `${nipColor}, partially inverted nipples are causing ${him} 吸乳器拉扯乳头时带来些许不适。`;
				break;
			case "inverted":
				r += `${nipColor}, 凹陷的乳头被吸乳器强劲的吸力痛苦地吸得凸起。`;
				break;
			case "huge":
				r += `huge ${nipColor} 乳头完全填满了吸乳器。`;
				break;
			case "fuckable":
				r += `fuckable ${nipColor} 乳头被特殊的吸乳器填满，这些吸乳器伸入 ${his} 乳房。`;
				break;
			default:
				r += `${nipColor} 乳头正被挤奶器的强力吸力拉扯着。`;
		}
	} else {
		r += `${His} ${nipColor} nipples are `;
		if ((slave.aphrodisiacs > 0) || (slave.energy > 95) || slave.inflationType === "aphrodisiac") {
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
					r += `stiffly erect. They'd be inverted if ${he} weren't so aroused, but ${he}'太兴奋了，所以一直凸出来。`;
					break;
				case "huge":
					if (slave.boobs - slave.boobsImplant > 7500) {
						r += `in proportion with ${his} breasts: they're stiffly erect and `;
						if ((slave.dick > 0) && (slave.dick < 3)) {
							r += `bigger than ${his} girlcock.`;
						} else if ((slave.height < 160) && hasAnyArms(slave)) {
							r += `almost as large as ${his} little `;
							if (hasBothArms(slave)) {
								r += `fists.`;
							} else {
								r += `fist.`;
							}
						} else {
							r += `large enough to be jerked off.`;
						}
					} else {
						r += `enormously erect.`;
					}
					break;
				case "fuckable":
					r += `swollen shut and leaking ${slave.milkFlavor === "none" ? `` : `${slave.milkFlavor}-flavored `}milk.`;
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
						r += "pulled flat from the constant tug of oversized implants. They are held back by piercings, preventing them from blending into the areolae.";
					} else {
						r += "因过大植入物持续牵拉而变平: 变软时，它们会与乳晕融为一体。";
					}
					break;
				case "puffy":
					r += '肿胀的，每一处周围的柔软肉体向外隆起，形成一处凸起。';
					break;
				case "partially inverted":
					if (slave.piercing.nipple.weight !== 0) {
						r += "partially inverted, or would be if they weren't pierced. The metal is holding them protruded, causing some discomfort.";
					} else {
						r += "partially inverted: 柔软时，它们与乳房前部齐平。";
					}
					break;
				case "inverted":
					if (slave.piercing.nipple.weight !== 0) {
						r += "inverted, or would be if they weren't pierced. The metal is holding them protruded, to the slave's considerable discomfort.";
					} else {
						r += "inverted: 它们完全被周围的乳房组织吞没。";
					}
					break;
				case "huge":
					if (slave.boobs - slave.boobsImplant > 7500) {
						r += `in proportion with ${his} breasts: they've grown `;
						if ((slave.dick > 0) && (slave.dick < 3)) {
							r += `bigger than ${his} little girlcock.`;
						} else if ((slave.height < 160) && hasAnyArms(slave)) {
							r += `almost as large as ${his} little `;
							if (hasBothArms(slave)) {
								r += `fists.`;
							} else {
								r += `fist.`;
							}
						} else {
							r += `large enough to be jerked off.`;
						}
					} else if (hasAnyArms(slave)) {
						r += `大小相当于……的末节 ${his} thumb`;
						if (hasBothArms(slave)) {
							r += `s`;
						}
						r += ` when erect.`;
					} else {
						r += `of significant size.`;
					}
					break;
				case "fuckable":
					r += `completely inverted; they extend deep enough into ${his} 乳房，以便安全穿刺。`;
					break;
				default:
					r += "pretty normal.";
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
					r += ` 透过其材质，每一处细节都清晰可见 ${his} costume.`;
					break;
				default:
					if (!["fuckable", "inverted", "partially inverted", "tiny", "flat"].includes(slave.nipples)) {
						switch (slave.clothes) {
							case "cutoffs and a t-shirt":
								r += ` 自从 ${he} 没穿胸罩，撑起了……的前襟 ${his} t-shirt.`;
								break;
							case "clubslut netting":
								r += ` They tent the front of ${his} netting.`;
								break;
							case "a courtesan dress":
								r += ` 明显撑起了……的薄面料 ${his} dress.`;
								break;
							case "stretch pants and a crop-top":
								r += ` 自从 ${he} 没穿胸罩，撑起了……的前襟 ${his} crop-top.`;
						}
					}
			}
		}
	}

	if (slave.lactation > 0) {
		if ((slave.assignment === App.Data.Facilities.dairy.jobs.cow.assignment) && (V.dairyRestraintsSetting > 1)) {
			r += ` 从每个罩杯延伸出的透明线条 ${his} 乳头呈白色，不断流出 ${slave.milkFlavor === "none" ? `` : `${slave.milkFlavor}-flavored `}milk.`;
		} else if (slave.lactation === 1) {
			if (slave.boobs > 300) {
				if (slave.boobsMilk > 0) {
					r += ` ${His} breasts are painfully engorged with${V.debugMode ? ` ${slave.boobsMilk}ccs of` : ""} ${slave.milkFlavor === "none" ? `` : `${slave.milkFlavor}-flavored `}milk.`;
				} else {
					r += ` ${His} motherly breasts are full of ${slave.milkFlavor === "none" ? `` : `${slave.milkFlavor}-flavored `}milk.`;
				}
			} else {
				if (slave.boobsMilk > 0) {
					r += ` ${His} chest is painfully engorged with${V.debugMode ? ` ${slave.boobsMilk}ccs of` : ""} ${slave.milkFlavor === "none" ? `` : `${slave.milkFlavor} `}乳汁，稍有刺激便会渗出。`;
				} else {
					r += ` ${His} sensitive chest is swollen with ${slave.milkFlavor === "none" ? `` : `${slave.milkFlavor}-flavored `}milk.`;
				}
			}
		} else if (slave.fuckdoll > 0) {
			r += ` ${His} 过度劳累、胀满的乳房无情地将乳头挤过孔洞。`;
		} else {
			if (slave.nipples === "fuckable") {
				r += ` ${His} fuckable nipples prevent ${him} from releasing milk spontaneously. The lactation drugs are so powerful that if ${he} 在过去一小时左右未被挤奶，积聚的压力会使 ${him} ${!canTalk(slave) ? 'weeping' : 'whining'} piteously; 不过，这倒是很适合来一场有趣的乳头交。`;
			} else if (slave.nipples === "inverted") {
				r += ` ${His} inverted nipples prevent ${him} from releasing milk spontaneously. The lactation drugs are so powerful that if ${he} hasn'过去一小时左右没有被挤奶，积聚的压力让 ${him} ${!canTalk(slave) ? 'weeping' : 'whining'} piteously.`;
			} else if (slave.energy > 95) {
				r += ` The powerful lactation drugs keep ${his} breasts so full of ${slave.milkFlavor === "none" ? `` : `${slave.milkFlavor}-flavored `}milk that when ${he} orgasms ${slave.balls > 0 ? `${he} releases three jets of white fluid: 每个乳头流出一股乳汁，还有一股精液从 ${his} dickhead` : `${he} cums milk out of ${his} nipples`}.`;
			} else {
				r += ` 催乳药剂效力极强，以至于如果 ${he} 在过去一小时左右没有被挤过奶, ${he} leaves ${slave.milkFlavor === "none" ? `a milky mess` : `一团 ${slave.milkFlavor} 口味的奶`} wherever ${he} goes.`;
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
						r.push(`${His} areolae form large, lovely ${slave.areolaeShape}s of ${nipColor} skin around each nipple.`);
						break;
					case 2:
						r.push(`${His} areolae are unusually wide, eye-catching ${slave.areolaeShape}s of ${nipColor} skin around each nipple.`);
						break;
					case 3:
						r.push(`${His} ${nipColor} 乳晕异常宽大，覆盖了大部分的 ${slave.boobShape === "saggy" ? 'bottom' : 'front'} of each breast.`);
						break;
					case 4:
						r.push(`${His} ${nipColor} 乳晕异常巨大，几乎完全覆盖了 ${slave.boobShape === "saggy" ? 'bottom' : 'front'} of each breast.`);
						break;
					default:
						r.push(`${His} ${slave.nipples} nipples are surrounded by a minimal ${nipColor} areolae.`);
				}
				if (slave.areolaeShape === "heart") {
					r.push(`${His} ${nipColor} 乳晕呈心形，明显是手术改造的结果。`);
					if (slave.boobShape === "saggy") {
						r.push(`${His} 不过母性般的乳房向下垂，只能看到每个心形的弧形顶部。`);
					}
				} else if (slave.areolaeShape === "star") {
					r.push(`${His} ${nipColor} 乳晕呈星形，明显是手术改造的结果。`);
					if (slave.boobShape === "saggy") {
						r.push(`${His} 不过母性般的乳房向下垂，只能看到每个星形的尖顶。`);
					}
				} else if (slave.areolaeShape !== "circle") {
					r.push(`${His} ${nipColor} areolae are ${slave.areolaeShape}-……形，明显是手术改造的结果。`);
					if (slave.boobShape === "saggy") {
						r.push(`${His} 不过母性般的乳房向下垂着，只露出各自的上部 ${slave.areolaeShape} visible.`);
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
						r.push(`${His} string bikini covers only ${his} nipples, with the rest of ${his} 乳晕在它们周围淫靡地显露着。`);
						break;
					case "a nipple bikini":
						r.push(`${His} 乳头比基尼只是遮住了其同名部位，对它们周围淫靡显露的乳晕毫无遮挡。`);
						break;
					case "slutty business attire":
						r.push(`它们各自的上半部分在……顶部上方可见 ${his} blouse.`);
						break;
					case "a cheerleader outfit":
					case "a bunny outfit":
						r.push('它们各自的上半部分均可见。');
						break;
					case "a leotard":
						r.push(`The material of ${his} 连体衣又薄又紧，不仅 ${his} nipples obvious, the outline of ${his} 乳晕也隐约可见。`);
						break;
					case "a monokini":
						r.push(`随着 ${his} monokini leaves ${him} topless, ${his} 乳晕自然一览无余。`);
						break;
					case "a slutty magical girl costume":
						r.push(`${His} 紧身衣剪裁得如此淫靡，不仅 ${his} nipples obvious, the outline of ${his} 乳晕也隐约可见。`);
						break;
				}
			}
		}
	}
	return r.join(' ');
};
