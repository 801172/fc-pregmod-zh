// cSpell:ignore komainu, shishi

/**
 * @param {FC.SlaveState} slave
 * @param {"shoulder" | "lips" | "breast" | "upper arm" | "back" | "lower back" | "buttock" | "vagina" | "dick" | "anus" | "thigh"} surface
 * @returns {string|undefined} Relevant slave tattoo, if present
 */
App.Desc.tattoo = function(slave, surface) {
	"use strict";
	let r = [];
	const {
		he, him, his, He, His, hers, himself
	} = getPronouns(slave);
	if (V.showBodyMods !== 1) {
		return undefined;
	}
	switch (surface) {
		case "shoulder": {
			if (slave.fuckdoll === 0) {
				if (slave.shouldersTat !== 0) {
					switch (slave.shouldersTat) {
						case "tribal patterns":
							r.push(`部落纹身以旋涡图案环绕${his}的双肩。`);
							break;
						case "flowers":
							r.push(`每侧肩头都覆着一朵绚丽的花纹身。`);
							break;
						case "counting":
							r.push(`一个记录 ${his} 收入与所得的“¤”纹身覆盖着 ${his} 的肩膀。`);
							break;
						case "advertisements":
							if (slave.vagina < 0) {
								r.push(`'Two Hole Whore'纹在了${his}的每个肩膀上。`);
							} else {
								r.push(`'Three Hole Whore'纹在了${his}的每个肩膀上。`);
							}
							break;
						case "rude words":
							r.push(`'Dickholster'纹在了${his}的左肩上，'Fuckmeat'纹在了${his}的右肩上。`);
							break;
						case "degradation":
							r.push(`'Hurt Me'纹在了${his}的左肩上，'Rape Me'纹在了${his}的右肩上。`);
							break;
						case "Asian art":
							r.push(`美丽的、色彩斑斓的纹身覆盖了${his}的上半身：一条被风吹动的海浪线冲击着山脉，横跨在${his}的锁骨上，并环绕着双肩。`);
							break;
						case "scenes":
							if (slave.vagina < 0) {
								r.push(`一个风格化的阴茎插入张开嘴巴的图案被纹在 ${his}的左肩上，而一个类似的阴茎插入肛门的图案被纹在 ${his}的右肩上。`);
							} else {
								r.push(`${his}左肩上纹着一幅风格化的阴茎插入阴道的图案，而${his}右肩上则有类似阴茎插入肛门的图案。`);
							}
							break;
						case "bovine patterns":
							r.push(`${His} 肩膀上点缀着牛斑纹身。`);
							break;
						case "sacrilege":
							r.push(`描绘恶魔裸体人物的纹身装饰着 ${his} 的肩膀。`);
							break;
						case "sacrament":
							r.push(`描绘圣人裸体人物的纹身装饰着 ${his} 的肩膀。`);
							break;
						case "possessive":
							r.push(`一幅心形中你的面容的画像被纹在${his}的左肩上，而一个相同的心形中纹着“我爱我的${getWrittenTitle(slave)}”几个字，位于${his}的右侧。`);
							break;
						case "paternalist":
							r.push(`“爱我”纹在${his}的左肩上，“教我”纹在${his}的右肩上。`);
							break;
						default:
							r.push(pronounsForSlaveProp(slave, slave.shouldersTat));
							break;
					}
				}
			}
			break;
		}
		case "lips": {
			/* Fuckdoll vulva and anus alone are visible, plus enormous lips */
			if (slave.fuckdoll === 0 || slave.lips > 95) {
				if (slave.lipsTat !== 0) {
					switch (slave.lipsTat) {
						case "tribal patterns":
							r.push(`${His}脸上纹着部落图案，让${him}显得神秘而充满异域风情。`);
							break;
						case "flowers":
							r.push(`${His}脸上极少的纹身仅限于每边脸颊上的一朵可爱小花。`);
							break;
						case "counting":
							if (slave.counter.oral === 0) {
								r.push(`在${his}脸颊上纹有一条横线，等${he}有过一些之后，可在其下方刻上记录${his}次口交总数的符号。`);
							} else if (slave.counter.oral < 500) {
								r.push(`在${his}的脸颊上，到处都纹着小阴茎、阴道和肛门的符号，每一个符号代表${he}吸吮过的东西。`);
							} else {
								r.push(`在${his}的脸、额头和脖子上，到处都纹着小阴茎、阴道和肛门的符号，每一个都代表${he}吸过的东西。`);
							}
							break;
						case "advertisements":
							r.push(`${His} 的面部纹身包括‘Facefuck Me’横跨 ${his} 的额头，‘Cock’在 ${his} 嘴的左边，‘Sucker’在 ${his} 嘴的右边。`);
							break;
						case "rude words":
							r.push(`${His} 的面部纹身包括‘Sex Slave’横跨 ${his} 的额头，‘Face’在 ${his} 嘴的左边，‘Pussy’在 ${his} 嘴的右边。`);
							break;
						case "degradation":
							r.push(`‘${SlaveTitle(slave)}’被纹在 ${his} 的额头上。`);
							break;
						case "Asian art":
							r.push(`${He}的一侧太阳穴上纹着一棵盛开的樱花树；粉色花瓣点点洒落在${his}的脸颊上。`);
							break;
						case "bovine patterns":
							r.push(`${His}的面部有微妙的纹身，使${him}显得颇有几分牛样。`);
							break;
						case "permanent makeup":
							if (slave.makeup !== 0) {
								r.push(`${His} 的普通妆容很难与底下的纹身区分开。`);
							}
							break;
						case "sacrilege":
							r.push(`${His}的面部有微妙的纹身，使${him}显得明显具有恶魔般的外貌。`);
							break;
						case "sacrament":
							r.push(`${His} 的脸上刺有细微的纹身，使${him}呈现出十足天使般的外貌。`);
							break;
						case "possessive":
							r.push(`“${PlayerName()}的财产”纹在${his}的额头上。`);
							break;
						case "paternalist":
							r.push(`“挚爱的${SlaveTitle(slave)}”纹在${his}的一侧脸颊上。`);
							break;
						default:
							r.push(pronounsForSlaveProp(slave, slave.lipsTat));
							break;
					}
				}
			}
			break;
		}
		case "breast": {
			if (slave.fuckdoll === 0) {
				if (slave.boobsTat !== 0) {
					switch (slave.boobsTat) {
						case "tribal patterns":
							r.push(`${His} 的胸部和乳房上纹有部落图案，聚焦于 ${his} 的乳头。`);
							break;
						case "flowers":
							r.push(`${His}的胸部纹着开花藤蔓的图案，精致地勾勒出${his}的乳房。`);
							break;
						case "counting":
							if (slave.counter.mammary === 0) {
								r.push(`${his}胸口正中纹有一条横线，等${he}有过一些之后，可在其下方刻上记录${his}次乳房接触的符号。`);
							} else if (slave.counter.mammary < 500) {
								r.push(`在${his}的胸沟处，到处都纹着小阴茎、嘴唇、乳房甚至阴道的符号，每一个都代表${his}的一次胸部接触。`);
							} else {
								r.push(`小巧的阴茎、嘴唇、乳房和甚至阴道的符号覆盖了${his}的乳房、乳沟和两侧，每一个符号都对应着${his}的一次哺乳经历。`);
							}
							break;
						case "advertisements":
							r.push(`'Fuck Me!'被纹在${his}的胸部上，字体如此之大，以至于从很远的地方都能看到这个词。`);
							break;
						case "rude words":
							r.push(`'Fuckslave'被纹在${his}的胸部上，用如此大的字母，以至于这个词从很远的地方都能看到。`);
							break;
						case "degradation":
							r.push(`'${getWrittenTitle(slave)}'s'纹在了${his}右乳的上方；'Bitch'纹在了${his}左乳的上方。`);
							break;
						case "Asian art":
							r.push(`在${his}的上胸部纹着一只章鱼；它的触手向下延伸，包裹住${his}的乳房，触手的尖端接近但未能触及每个乳头。`);
							break;
						case "scenes":
							r.push(`${His} 的胸部纹满了淫秽的场景；每一对 ${his} 的乳房都展示着一个阴茎正在接受乳头性交，每一对 ${his} 的锁骨都展示着一个女人正在深喉一个巨大的阴茎。`);
							break;
						case "bovine patterns":
							r.push(`${His}的胸部被纹成荷斯坦奶牛的样子，${his}的乳房则裸露在外以引人注目。`);
							break;
						case "sacrilege":
							r.push(`${his}的每只乳房上都纹着一个五角星的图案，而${his}的乳头则位于中心。`);
							break;
						case "sacrament":
							r.push(`${his}的每只乳房上都纹着一个十字架的图案，而${his}的乳头则位于中心。`);
							break;
						case "possessive":
							r.push(`你的个人符号纹身在${his}左乳上方，'${PlayerName()}'在${his}右乳上方，其余的${his}胸部和乳房裸露在外。`);
							break;
						case "paternalist":
							r.push(`'${getWrittenTitle(slave)}'s'纹在了${his}右乳的上方；'Darling'纹在了${his}左乳的上方。`);
							break;
						default:
							r.push(pronounsForSlaveProp(slave, slave.boobsTat));
							break;
					}
				}
			}
			break;
		}
		case "upper arm": { /* technically the old widget describes the ENTIRE arm, but we are going to display it here to preserve order */
			if (slave.fuckdoll === 0 && hasAnyArms(slave)) {
				if (slave.armsTat !== 0) {
					let arms;
					if (!hasBothArms(slave)) {
						arms = "arm";
					} else {
						arms = "arms";
					}
					switch (slave.armsTat) {
						case "tribal patterns":
							r.push(`${His} 的部落纹身沿着 ${his} ${arms} 延伸而下。`);
							break;
						case "flowers":
							r.push(`${His}的花卉纹身沿着${his}的${arms}向下延伸，最终在……背面绽放成一朵美丽的花`);
							if (hasBothArms(slave)) {
								r.push(`each hand.`);
							} else {
								r.push(`${his} hand.`);
							}
							break;
						case "counting":
							if (slave.counter.oral === 0) {
								r.push(`在${his}的${arms}前臂上纹有水平线条，留出空白以便永久记录未来的性战绩。`);
							} else if (slave.counter.oral < 500) {
								r.push(`在 ${his} 的前 ${arms} 上纹有小阴茎、阴道和肛门的符号，每个器官 ${he} 都被手动刺激过。`);
							} else {
								r.push(`小小的阴茎、阴道和肛门符号被纹身覆盖全身。`);
								if (hasBothArms(slave)) {
									r.push(`both of`);
								}
								r.push(`${his} ${arms}，${he} 每亲手取悦一个器官就记一次。`);
							}
							break;
						case "advertisements":
							r.push(`${His}的右臂纹着价目表，供${he}卖淫时使用，${his}的左臂纹着简单的游客指南，供${he}为公众服务时使用。`);
							break;
						case "rude words":
							r.push(`${His} ${arms}`);
							if (hasBothArms(slave)) {
								r.push(`have`);
							} else {
								r.push(`has`);
							}
							r.push(`有关如何束缚 ${him}以进行强奸的有用说明，包括在 ${his}处的最佳固定点的指示。`);
							if (hasBothArms(slave)) {
								r.push(`wrists.`);
							} else {
								r.push(`wrist.`);
							}
							break;
						case "degradation":
							if (slave.dick > 0) {
								if (slave.vagina > -1) {
									if (slave.boobs > 600) {
										r.push(`'Boobs Pussy Cock Asshole'被纹在${his}的左臂上，而'Suck Fuck Hurt Rape'被纹在${his}的右臂上。`);
									} else {
										r.push(`'Half Pussy & Half Cock'纹在了${his}的左臂上，'All Whore'纹在了${his}的右臂上。`);
									}
								} else if (slave.boobs > 600) {
									r.push(`'我以前没有胸部'纹在${his}的左臂上，'我并非一直喜欢被从后面插入'纹在${his}的右臂上。`);
								} else {
									r.push(`“我承诺会喷很多精液”纹在 ${his} 的左臂上，而“如果你fuck我的屁股”纹在 ${his} 的右臂上。`);
								}
							} else {
								if (slave.boobs > 800 && slave.lactation > 0) {
									r.push(`“AAA级挤奶者”纹在 ${his} 的左臂上，“AAA级育种者”纹在 ${his} 的右臂上。`);
								} else if (slave.visualAge > 35) {
									r.push(`${his}左臂上纹着『请让妈妈吸你的鸡巴』，${his}右臂上纹着『请强奸妈妈的 cunt』。`);
								} else if (slave.visualAge < 25) {
									r.push(`'Teach me how to suck cock' 被纹在${his}的左臂上，而 'Teach me how to take dick' 被纹在${his}的右臂上。`);
								} else {
									r.push(`“像我这样的性奴有很多”纹在${his}的左臂上，而“但这个是${getWrittenTitle(slave)}的”纹在${his}的右臂上。`);
								}
							}
							break;
						case "Asian art":
							r.push(`凶猛龙形的纹身盘绕在${his}的双臂上。`);
							break;
						case "scenes":
							r.push(`${His} 色情纹身覆盖了 ${his} ${arms}；其中包括许多小插图，描绘了性爱场景，并标注了日期，以显示 ${he} 首次以这种方式被性侵的时间。`);
							break;
						case "bovine patterns":
							r.push(`奶牛斑纹纹身覆盖了${his} ${arms}，但未延伸至`);
							if (hasBothArms(slave)) {
								r.push(`${his}的每个肘部。`);
							} else {
								r.push(`${his} elbow.`);
							}
							break;
						case "sacrilege":
							r.push(`旋转火焰的纹身沿着${his} ${arms}向下延伸。`);
							break;
						case "sacrament":
							r.push(`盘旋荆棘的纹身沿着${his}${arms}向下延伸，最终在每只手背上形成一枚血腥钉子的风格化图案。`);
							break;
						case "possessive":
							r.push(`${His} 手臂上的纹身描绘了${his} 被你奴役期间的重要时刻，最后以风格化的方式将你名字的首字母纹在${his} 左手，第二个字母纹在右手。`);
							break;
						case "paternalist":
							if (slave.dick > 0) {
								if (slave.vagina > -1) {
									if (slave.boobs > 600) {
										r.push(`'Boobs Pussy Cock Asshole'被纹在${his}的左臂上，而'Caress Pleasure Stroke Stretch'被纹在${his}的右臂上。`);
									} else {
										r.push(`'Half Pussy & Half Cock'纹在了${his}的左臂上，'All Loved'纹在了${his}的右臂上。`);
									}
								} else if (slave.boobs > 600) {
									r.push(`'我以前没有乳房'被纹在了${his}的左臂上，而'现在我有啦！'被纹在了${his}的右臂上。`);
								} else {
									r.push(`“我承诺会喷很多精液”纹在 ${his} 的左臂上，而“如果你善待我”纹在 ${his} 的右臂上。`);
								}
							} else {
								if (slave.boobs > 800 && slave.lactation > 0) {
									r.push(`“请喝”纹在${his}的左臂上，“我的奶全是你的”纹在${his}的右臂上。`);
								} else if (slave.visualAge > 35) {
									r.push(`'请让妈妈崇拜你的鸡巴'纹在${his}的左臂，'请让妈妈的阴道愉悦'纹在${his}的右臂。`);
								} else if (slave.visualAge < 25) {
									r.push(`'请教我如何吸精'纹在了${his}的左臂，'请教我如何性交'纹在了${his}的右臂。`);
								} else {
									r.push(`“像我这样的性奴隶有很多”纹在${his}的左臂上，而“但${getWrittenTitle(slave)}爱我”纹在${his}的右臂上。`);
								}
							}
							break;
						default:
							r.push(pronounsForSlaveProp(slave, slave.armsTat));
							break;
					}
				}
			}
			break;
		}
		case "back": {
			if (slave.fuckdoll === 0) {
				if (slave.backTat !== 0) {
					switch (slave.backTat) {
						case "tribal patterns":
							r.push(`${He}的${his}背上纹有${his}灵兽图腾。`);
							break;
						case "flowers":
							r.push(`${His}的背部覆满数百朵精美的花卉纹身；光是逐一细看就能花上半小时。`);
							break;
						case "counting":
							r.push(`${His}的背上纹着计数标记，用来记录${his}性行为的天数`);
							if (slave.weekAcquired === 0) {
								r.push(`对你的奴役。她们有很多。`);
							} else {
								let daysEnslaved = ((V.week - slave.weekAcquired) * 7) + jsRandom(-3, 3);
								if (daysEnslaved < 10) {
									r.push(`这里的奴隶。只有寥寥几个。`);
								} else {
									r.push(`这里的奴隶：其中 ${daysEnslaved} 名。`);
								}
							}
							break;
						case "advertisements":
							r.push(`${He} 把巨构建筑本身的广告纹满了 ${his} 的后背。`);
							break;
						case "rude words":
							r.push(`“性奴”纹在${his}的整个背上；纹身利用这片宽阔的空间让每个字母`);
							if (V.showInches === 2) {
								r.push(`six inches`);
							} else {
								r.push(`fifteen centimeters`);
							}
							r.push(`高大，以便${his}的身份能从数百`);
							if (V.showInches === 2) {
								r.push(`yards`);
							} else {
								r.push(`meters`);
							}
							r.push(`高潮。`);
							break;
						case "degradation":
							r.push(`${He} has`);
							if (slave.dick > 0) {
								if (slave.vagina > -1) {
									if (slave.boobs > 600) {
										r.push(`'Futa`);
										if (slave.visualAge > 35) {
											r.push(`MILF`);
										}
										r.push(`Slave'`);
									} else {
										if (slave.visualAge > 35) {
											r.push(`MILF Hermaphrodite'`);
										} else {
											r.push(`'Hermaphrodite'`);
										}
									}
								} else if (slave.boobs > 600) {
									r.push(`'Shemale`);
									if (slave.visualAge > 35) {
										r.push(`MILF`);
									}
									r.push(`Slave'`);
								} else {
									r.push(`'Dickgirl`);
									if (slave.visualAge > 35) {
										r.push(`MILF`);
									}
									r.push(`Slave'`);
								}
							} else {
								if (slave.boobs > 800 && slave.lactation > 0) {
									r.push(`'Slave Cow'`);
								} else if (slave.visualAge > 35) {
									r.push(`'MILF Slave'`);
								} else if (slave.visualAge < 25) {
									r.push(`'Slave Girl'`);
								} else {
									r.push(`'Sex Slave'`);
								}
							}
							r.push(`以哥特字体纹在${his}的背上。`);
							break;
						case "Asian art":
							r.push(`一条亚洲龙以环形纹在${his}的背上；这条龙有一些细微特征，按传统含义，与${his}的个性有关。`);
							break;
						case "scenes":
							if (slave.vagina === -1) {
								r.push(`一幅线描风格的插画描绘了${slave.slaveName} ${himself}在骑着一个阴茎时大量射精，这幅画纹在了${his}整个背部上。`);
							} else if (slave.lactation > 0) {
								r.push(`一幅线描图纹遍${his}整个背部，画的是${slave.slaveName} ${himself}正在给一对${his}同伴奴隶哺乳。`);
							} else if (slave.skill.vaginal >= 100) {
								r.push(`一幅线描风格的 ${slave.slaveName} ${himself} 以反向牛仔姿势进行性行为并张开 ${his} 阴道的图案，被纹在 ${his} 整个背部。`);
							} else if (V.PC.vagina !== -1) {
								r.push(`一幅线稿风格的${slave.slaveName} ${himself}吃阴道的画面纹在了${his}整个背部。`);
							} else {
								r.push(`一幅线描风格的 ${slave.slaveName} ${himself} 深喉插入阴茎的图案被纹在 ${his} 整个背部。`);
							}
							break;
						case "bovine patterns":
							r.push(`${His} 的背部纹成了奶牛斑驳侧腹的样子。`);
							break;
						case "sacrilege":
							r.push(`${He}的整个${his}背部纹有一对发黑的翅膀。`);
							break;
						case "sacrament":
							r.push(`${He} 在 ${his} 整个背上纹着一对纯白色的翅膀。`);
							break;
						case "possessive":
							r.push(`${his}奴隶合同的删节艺术化版本纹在${his}整个背上。`);
							break;
						case "paternalist":
							r.push(`${He}把你的名字和顶层公寓的位置纹在了${his}上背部，这样${he}走失时，好心的市民就能把${him}送回到你身边。`);
							break;
						default:
							r.push(pronounsForSlaveProp(slave, slave.backTat));
							break;
					}
				}
			}
			break;
		}
		case "lower back": {
			if (slave.fuckdoll === 0) {
				if (slave.stampTat !== 0) {
					switch (slave.stampTat) {
						case "tribal patterns":
							r.push(`${He}有部落图案的臀部纹身。`);
							break;
						case "flowers":
							r.push(`${He} 有一个花卉图案的后腰纹身。`);
							break;
						case "counting":
							if (slave.anus === 0) {
								r.push(`${He}在${his}的后腰上纹了一根虚线勾勒的阴茎轮廓。`);
							} else {
								r.push(`${He}在${his}的下背部纹着${he}曾经插入${his}肛门的最大阴茎的轮廓。`);
							}
							break;
						case "advertisements":
							r.push(`${He} 有一个纹身，上面写着'Fuck my ass!'`);
							break;
						case "rude words":
							r.push(`${He}有一个下背纹身，上面写着“后门入口”，并带有一个向下的箭头。`);
							break;
						case "degradation":
							r.push(`${He} 的臀部上有一个由哥特字体组成的纹身，写着‘肛交妓女’。`);
							break;
						case "Asian art":
							r.push(`${his}的下背部纹有一幅传统的亚洲家庭场景，描绘了${slave.slaveName}身着华丽丝绸，与一名`);
							if (V.PC.title === 1) {
								r.push(`gentleman.`);
							} else {
								r.push(`lady.`);
							}
							r.push(`The slave and the`);
							if (V.PC.title === 1) {
								r.push(`gentleman`);
							} else {
								r.push(`lady`);
							}
							r.push(`正热烈接吻，同时${getPronouns(V.PC).pronoun}`);
							if (slave.vagina < 0) {
								r.push(`穿透奴隶的肛门。`);
							} else if (slave.bellyPreg >= 1500 || slave.bellyImplant >= 1500) {
								r.push(`拥抱奴隶的`);
								if (slave.pregKnown === 1) {
									r.push(`pregnant`);
								} else {
									r.push(`rounded`);
								}
								r.push(`腹部。`);
							} else {
								r.push(`穿透奴隶的阴道。`);
							}
							break;
						case "scenes":
							r.push(`${He}有一个纹身，显示一个阴茎进入肛门，明显是${hers}的。`);
							break;
						case "bovine patterns":
							r.push(`${He}在${his}的下背部纹有一个识别条形码。`);
							break;
						case "sacrilege":
							r.push(`${He} 的臀部上有一个纹身，写着‘fuck my ass and be damned.’`);
							break;
						case "sacrament":
							r.push(`${He} 的臀部上有一个纹身，写着‘fuck my ass and be blessed.’`);
							break;
						case "possessive":
							r.push(`${He}有一处浪女纹身，上面写着‘${V.PC.slaveName}的${SlaveTitle(slave)}。’`);
							break;
						case "paternalist":
							r.push(`${He} 的臀部纹身写着‘慢慢 fucking 我’，并有一个箭头向下指着。`);
							break;
						default:
							r.push(pronounsForSlaveProp(slave, slave.stampTat));
							break;
					}
				}
			}
			break;
		}
		case "buttock": {
			if (slave.fuckdoll === 0) {
				if (slave.buttTat !== 0) {
					switch (slave.buttTat) {
						case "tribal patterns":
							r.push(`${His}的臀部和髋部纹着强调${his}女性曲线的部落图案。`);
							break;
						case "flowers":
							r.push(`${His}的髋部纹有可爱的花卉图案。`);
							break;
						case "counting":
							if (slave.counter.anal === 0) {
								r.push(`在${his}臀部顶部纹有一条水平线，用于记录${his}肛交经历的符号，待${he}有所经历后将刻写在下方。`);
							} else if (slave.counter.anal < 500) {
								r.push(`小小的阴茎符号纹满了${his}臀部的上方，每${he}被肛交一次就纹一个。`);
							} else {
								r.push(`小小的阴茎符号纹身遍布 ${his} 整个臀部，证明其经历了漫长的肛交奴役。`);
							}
							break;
						case "advertisements":
							r.push(`“猛推”横纹在${his}的左臀上；“塞进去”横纹在${his}的右臀上。`);
							break;
						case "rude words":
							if (slave.vagina > 0) {
								r.push(`'不行。 2'`);
							} else {
								r.push(`'不行。 1'`);
							}
							r.push(`是纹在${his}左臀上的；‘Fuckhole’是纹在${his}右臀上的。`);
							break;
						case "degradation":
							r.push(`“Treat it”纹在了${his}的左臀；“Like a Pussy”纹在了${his}的右臀。`);
							break;
						case "Asian art":
							r.push(`${his}的每只臀部都纹着一条盘绕的龙，正有意义地朝向${his}的肛门。`);
							break;
						case "scenes":
							if (slave.dick > 0 && slave.balls > 0) {
								r.push(`${His}的臀部纹着淫秽的场景；每个${his}的臀部都展示着一个微笑的跨性别者奉献出${his}的肛门，而每个${his}的 thighs 展示着一个跨性别者同时被 sodomized 和 sodomizing 的后视图。`);
							} else if (slave.dick > 0) {
								r.push(`${His} buttocks are tattooed with lewd scenes; each of ${his} 臀部显示一名被阉割者，双腿并拢以遮掩 ${his} cock and display ${his} anus, while each of ${his} 大腿显示一名被阉割者正被双插于 ${his} gaping anus.`);
							} else {
								r.push(`${His} 臀部纹有淫秽场景；每个 ${his} 臀部都展示着一名女子被肛交，每个 ${his} 大腿都展示着一名女子被多人同时在所有 ${his} 隐秘处侵犯。`);
							}
							break;
						case "bovine patterns":
							r.push(`${His}的臀部纹着像荷斯坦奶牛那样的大块黑色斑纹。`);
							break;
						case "sacrilege":
							r.push(`“这不是罪”纹在 ${his} 的左臀上；`);
							if (slave.vagina > -1) {
								r.push(`'如果我不享受'`);
							} else {
								r.push(`'I'm a girl'`);
							}
							r.push(`横跨${his}右侧纹身。`);
							break;
						case "sacrament":
							r.push(`“这是我的赎罪”纹在${his}的左臀上；`);
							if (slave.vagina > -1) {
								r.push(`'Make me suffer.'`);
							} else {
								r.push(`'As a slave.'`);
							}
							r.push(`横跨${his}右侧纹身。`);
							break;
						case "possessive":
							r.push(`“${V.PC.slaveName} 让我成了其所有物”纹在 ${his} 的左臀上；“${SlaveTitle(slave)}”纹在 ${his} 的右臀上。`);
							break;
						case "paternalist":
							r.push(`“温柔待它”横纹在${his}的左臀上；“轻柔”横纹在${his}的右臀上。`);
							break;
						default:
							r.push(pronounsForSlaveProp(slave, slave.buttTat));
							break;
					}
				}
			}

			break;
		}
		case "vagina": {
			/* Fuckdoll vulva and anus alone are visible, plus enormous lips */
			if (slave.vaginaTat !== 0) {
				switch (slave.vaginaTat) {
					case "tribal patterns":
						r.push(`${His}的腹部刺着部落图案，把目光一路引向${his}`);
						if (slave.dick !== 0) {
							r.push(`肉棒。`);
						} else if (slave.vagina === -1) {
							r.push(`featureless crotch.`);
						} else {
							r.push(`vagina.`);
						}
						break;
					case "flowers":
						r.push(`${His} 的腹部有一处雅致的纹身，图案是`);
						if (slave.dick !== 0) {
							r.push(`一朵有着大花蕊的百合。`);
						} else {
							r.push(`blooming flower.`);
						}
						break;
					case "counting":
						if (slave.counter.vaginal === 0) {
							r.push(`${His} 的腹部上写着“计数从另一侧开始，抱歉。”`);
						} else if (slave.counter.vaginal < 500) {
							r.push(`小阴茎符号纹满了 ${his} 的腹部，每一个都代表 ${he} 被操过一次。`);
						} else {
							r.push(`小小的阴茎符号纹身遍布在${his}的腹部，每一个都代表一次${he}被插过的经历。数量如此之多，以至于它们蔓延到了${his}的乳房和${his}的两侧。`);
						}
						break;
					case "advertisements":
						r.push(`${His} abdomen reads`);
						if (slave.vagina < 0) {
							r.push(`“后入口另一侧。”`);
						} else {
							r.push(`'插入阴茎'，箭头向下指向。`);
						}
						break;
					case "rude words":
						r.push(`${His} abdomen reads`);
						if (slave.vagina < 0) {
							r.push(`'无用，强奸屁股代替'，并有一个箭头指向下方。`);
						} else {
							r.push(`'Fucktoy.'`);
						}
						break;
					case "degradation":
						r.push(`${His}的腹部纹着`);
						if (slave.dick !== 0) {
							r.push(`一个指向下方的箭头，上面写着“肛交时会弹跳。”`);
						} else {
							r.push(`哥特体字迹写着`);
							if (V.PC.dick !== 0) {
								if (V.PC.vagina !== -1) {
									r.push(`'Futa`);
								} else {
									r.push(`'Cock`);
								}
							} else {
								r.push(`'Cunt`);
							}
							r.push(`Pleaser.'`);
						}
						break;
					case "Asian art":
						r.push(`${He} 的 ${his} 腹部纹着工整的亚洲文字。对不懂这门语言的人来说，它们看起来优雅，但粗略翻译过来，写的是`);
						if (slave.dick > 0 && canAchieveErection(slave)) {
							r.push(`'dick girl slut.'`);
						} else if (slave.dick > 0) {
							r.push(`'limp dick slut.'`);
						} else if (slave.pregKnown === 1 && slave.bellyPreg >= 100) {
							r.push(`'pregnant cow.'`);
						} else if (slave.physicalAge > 35) {
							r.push(`'horny old bitch.'`);
						} else {
							r.push(`'sex slave.'`);
						}
						break;
					case "scenes":
						r.push(`${His}的腹部纹有淫秽场景。它以描绘`);
						if (slave.dick !== 0) {
							if (slave.balls !== 0) {
								r.push(`对 shemale 的肛交。`);
							} else {
								r.push(`对 gelding 的肛交。`);
							}
						} else if (slave.vagina === -1) {
							r.push(`sodomy of a null.`);
						} else {
							r.push(`loving intercourse.`);
						}
						break;
					case "bovine patterns":
						r.push(`${His}的腹部纹有荷斯坦奶牛花纹的纹身。`);
						break;
					case "sacrilege":
						r.push(`${His}腹部刺有多种异端符号。`);
						break;
					case "sacrament":
						r.push(`${His}腹部刺有多种宗教符号。`);
						break;
					case "possessive":
						r.push(`${His}的腹部纹着`);
						if (slave.dick > 0 && canAchieveErection(slave)) {
							r.push(`'Dick girl slave`);
						} else if (slave.dick > 0) {
							r.push(`'Limp dick slave`);
						} else if (slave.counter.births > 5) {
							r.push(`'Breeder slave`);
						} else if (slave.actualAge > 35) {
							r.push(`'MILF slave`);
						} else {
							r.push(`'Sex slave`);
						}
						r.push(`的${getWrittenTitle(slave)} ${V.PC.slaveName}。'`);
						break;
					case "paternalist":
						r.push(`${His} 的腹部纹着一个向下指的箭头，上面写着‘让我们聚在一起。’`);
						break;
					case "lewd crest":
						r.push(`${His} 的下腹部纹有一个风格化的剪影，其形状让人联想到 ${slave.ovaries || slave.mpreg ? `${his}` : `a`} womb.`);
						break;
					default:
						r.push(pronounsForSlaveProp(slave, slave.vaginaTat));
						break;
				}
			}

			break;
		}
		case "dick": {
			if (slave.fuckdoll === 0) {
				if (slave.dick !== 0 && slave.dickTat !== 0) {
					switch (slave.dickTat) {
						case "tribal patterns":
							r.push(`${His} 的阴茎上纹有部落图案。`);
							break;
						case "flowers":
							r.push(`${His}的阴茎上纹着一条缠绕其茎部的藤蔓。`);
							break;
						case "counting":
							if (slave.counter.penetrative === 0) {
								r.push(`在${his}的阴茎根部纹有一条水平线，用于在其下方刻上计数${his}插入式战绩的符号，一旦${he}有了一些。`);
							} else if (slave.counter.penetrative < 500) {
								r.push(`在${his}的阴茎上布满了小肛门、阴道和嘴巴的纹身，记录着${his}的性交经历。`);
							} else {
								r.push(`在 ${his} 的阴茎上到处都纹着小肛门、阴道和嘴巴的符号，记录着 ${his} 的性交经历。${He} 有这么多，以至于它们也辐射到 ${his} 的胯部。`);
							}
							break;
						case "advertisements":
							r.push(`${His} 鸡鸡上写着「娇小妓女」。`);
							break;
						case "rude words":
							r.push(`${His} 鸡读作 'Bitchstick。'`);
							break;
						case "degradation":
							if (slave.anus === 0) {
								r.push(`${His} 的鸡巴上写着『100% 处女肛门』。`);
							} else {
								r.push(`${His}的鸡巴上写着『被肛交时会射精』。`);
							}
							break;
						case "Asian art":
							r.push(`${His}的阴茎两侧各有一条亚洲龙飞向顶端。`);
							break;
						case "bovine patterns":
							r.push(`${His}的阴茎上有纹身，使其看起来有点像公牛的阴茎。`);
							break;
						case "sacrilege":
							r.push(`${His}的阴茎上布满了微小的文字，每个文字都源自亵渎的文本。`);
							break;
						case "sacrament":
							r.push(`${His}的阴茎上布满了微小的文字，每个文字都源自神圣的经文。`);
							break;
						case "possessive":
							r.push(`${His} 的阴茎侧面纹着一个身份识别的条形码纹身。`);
							break;
						case "paternalist":
							if (slave.anus === 0) {
								r.push(`${His}的阴茎上写着'Still an Ass Virgin.'`);
							} else {
								r.push(`${His}的鸡巴上写着『被抚摸时会射精』。`);
							}
							break;
						default:
							r.push(pronounsForSlaveProp(slave, slave.dickTat));
							break;
					}
				}
			}
			break;
		}
		case "anus": {
			/* Fuckdoll vulva and anus alone are visible, plus enormous lips */
			if (slave.anusTat !== 0) {
				switch (slave.anusTat) {
					case "bleached":
						r.push(`${His}的肛门是漂白过的。`);
						break;
					case "tribal patterns":
						r.push(`${His}的肛门上纹着一个部落图案，当${he}放松或收紧${his}的括约肌时，图案会有趣地变化`);
						break;
					case "flowers":
						r.push(`${He}在${his}肛门正上方纹了一朵盛开的巨大花朵。`);
						break;
					case "counting":
						if (slave.counter.anal === 0) {
							r.push(`${He} 在 ${his} 的肛门周围纹了一条虚线，作为标记 ${his} 的肛门计数将被刻写的位置。`);
						} else if (slave.counter.anal < 1000) {
							r.push(`${He} 在 ${his} 的肛门周围纹有精致的环状图案，每个环代表一百个阴茎。`);
						} else {
							r.push(`${He} 在 ${his} 的肛门周围纹有粗细均匀的环状图案，每千百根阴茎都有一圈。`);
						}
						break;
					case "advertisements":
						if (slave.vagina > -1) {
							r.push(`${He}在${his}的肛门周围纹有一圈文字，写着‘Second Pussy.’`);
						} else {
							r.push(`${He}在${his}的肛门周围纹有一圈文字，写着‘Spit First.’`);
						}
						break;
					case "rude words":
						if (slave.vagina > -1) {
							r.push(`${He}在${his}肛门周围纹了一圈文字，写着“性玩具最爱的肉洞”。`);
						} else {
							r.push(`${He}在${his}肛门周围纹了一圈文字，写着“娘炮婊子的鸡奸洞”。`);
						}
						break;
					case "degradation":
						r.push(`${His} 肛门被漂白了。它在 ${his} 肛门周围用哥特字体纹着一圈文字，写着 '${getWrittenTitle(slave)} 让我成了一个肛交贱奴。'`);
						break;
					case "bovine patterns":
						r.push(`${His} 肛门纹身模仿了牛的肿胀、深色外观。`);
						break;
					case "sacrilege":
						r.push(`${He}在${his}肛门周围纹了一圈亚兰文，意为恶毒的渎神咒骂。`);
						break;
					case "sacrament":
						r.push(`${He}在${his}肛门周围纹了一圈亚兰文，意为一句令人安心的祝福。`);
						break;
					case "possessive":
						r.push(`${He} 的 ${his} 肛门周围有一圈数字，详细记录了 ${he} 被你奴役的日期。`);
						break;
					case "paternalist":
						r.push(`${His} 的肛门被漂白了。在 ${his} 的肛门周围环绕着一圈文字的纹身，写着 '${getWrittenTitle(slave)} 帮助我爱上肛交。'`);
						break;
					case "Asian art":
						r.push(`${His}的肛门是漂白过的。`);
						break;
					default:
						r.push(pronounsForSlaveProp(slave, slave.anusTat));
						break;
				}
			}

			break;
		}
		case "thigh": { /* technically the old widget describes the ENTIRE leg, but we are going to display it here to preserve order */
			if (slave.fuckdoll === 0 && hasAnyLegs(slave)) {
				if (slave.legsTat !== 0) {
					let legs;
					if (!hasBothLegs(slave)) {
						legs = "leg";
					} else {
						legs = "legs";
					}
					switch (slave.legsTat) {
						case "tribal patterns":
							r.push(`${His} 的部落纹身沿着 ${his} ${legs} 延伸而下。`);
							break;
						case "flowers":
							r.push(`${His}的花卉纹身沿着${his} ${legs}向下延伸，一束格外美丽的花朵图案尤其醒目地横跨`);
							if (hasBothLegs(slave)) {
								r.push(`each`);
							} else {
								r.push(`${his}`);
							}
							r.push(`thigh.`);
							break;
						case "counting":
							r.push(`${His} 的大腿被当作纹身的地方，纹身记录着 ${he} 做过各种有辱人格但非性行为的次数。`);
							break;
						case "advertisements":
							r.push(`${His}的大腿被用作简单的广告位，宣传${V.arcologies[0].name}以及你的商业事业。`);
							break;
						case "rude words":
							r.push(`${His} 的左大腿写着 '${SlaveTitle(slave)}'，右大腿写着 'slut.'。`);
							break;
						case "degradation":
							if (slave.vagina < 0) {
								r.push(`${His}的左大腿写着'我曾经性交过'，右大腿写着'但现在我被性交了。'`);
							} else {
								r.push(`${His} 左大腿上写着‘我的生活就是性’，右大腿上写着‘这就是我唯一的用处。’`);
							}
							break;
						case "Asian art":
							r.push(`${his} 的右腿上纹着一只狛犬，而 ${his} 的左腿则饰有一只石狮子，凶猛的狮子守卫着通往 ${his}“神殿”的道路。`);
							break;
						case "scenes":
							r.push(`${He} 在以下部位有对称的纹身`);
							if (hasBothLegs(slave)) {
								r.push(`each`);
							} else {
								r.push(`${his}`);
							}
							r.push(`描绘${him}被串烤的大腿。`);
							break;
						case "bovine patterns":
							r.push(`${His} ${legs}`);
							if (hasBothLegs(slave)) {
								r.push(`are`);
							} else {
								r.push(`is`);
							}
							r.push(`身上布满斑点纹身，让${him}明显带有牛的样子。`);
							break;
						case "sacrilege":
							r.push(`${His} ${legs}`);
							if (hasBothLegs(slave)) {
								r.push(`are`);
							} else {
								r.push(`is`);
							}
							r.push(`满身是旋涡状火焰的纹身。`);
							break;
						case "sacrament":
							r.push(`${His} ${legs}`);
							if (hasBothLegs(slave)) {
								r.push(`are`);
							} else {
								r.push(`is`);
							}
							r.push(`满身是旋绕荆棘的纹身。`);
							break;
						case "possessive":
							r.push(`${His}的左大腿上纹着你的姓名首字母的艺术化图案，右大腿上则纹着你的个人标志。`);
							break;
						case "paternalist":
							r.push(`${His} 左大腿上写着‘我爱我的生活’，右大腿上写着‘也让我爱你的生活。’`);
							break;
						default:
							r.push(pronounsForSlaveProp(slave, slave.legsTat));
							break;
					}
				}
			}

			break;
		}
	}
	return r.join(" ");
};
