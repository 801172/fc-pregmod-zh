/**
 * @param {FC.SlaveState} slave
 * @param {string} surface
 * @returns {string|undefined} Relevant slave piercing, if present
 */
App.Desc.piercing = function(slave, surface) {
	"use strict";
	let r = [];
	const {
		he, him, his, himself, girl, He, His
	} = getPronouns(slave);
	if (V.showBodyMods !== 1) {
		return undefined;
	} else if (slave.piercing[surface] && slave.piercing[surface].weight > 0 && slave.piercing[surface].desc) {
		return `${pronounsForSlaveProp(slave, slave.piercing[surface].desc)}.`;
	}
	switch (surface) {
		case "ear": {
			if (slave.piercing.ear.weight > 0) {
				const clothing = App.Data.clothes.get(slave.clothes);
				if (slave.piercing.ear.weight === 1) {
					r.push(`${His} 耳垂按常规打了耳洞。`);
				} else {
					r.push(`${His}的耳朵打了许多耳洞，耳垂上有多处穿孔，耳廓上还排着一排耳洞。`);
				}
				if (slave.assignment === Job.MILKED || slave.assignment === Job.DAIRY) {
					r.push(`${He} 的一只耳朵里有一个塑料牲畜标签，用来帮助识别 ${him} 以便挤奶。`);
				} else if (clothing && clothing.desc && "earPiercing" in clothing.desc) {
					r.push(clothing.desc.earPiercing(slave));
				} else {
					switch (slave.clothes) {
						case "attractive lingerie":
						case "attractive lingerie for a pregnant woman":
							r.push(`${He}戴着漂亮而有女人味的耳环。`);
							break;
						case "a bra":
						case "a button-up shirt":
						case "a button-up shirt and panties":
						case "a sweater":
						case "a sweater and panties":
						case "a t-shirt":
						case "a t-shirt and jeans":
						case "a t-shirt and thong":
						case "a tank-top":
						case "a tank-top and panties":
						case "a thong":
						case "a tube top and thong":
						case "an oversized t-shirt":
						case "an oversized t-shirt and boyshorts":
						case "boyshorts":
						case "cutoffs":
						case "panties":
							r.push(`${He}戴着朴素但漂亮的耳环。`);
							break;
						case "a nice pony outfit":
						case "a slutty pony outfit":
							r.push(`${He}戴着马蹄形耳环。`);
							break;
						case "leather pants and pasties":
						case "leather pants":
						case "leather pants and a tube top":
						case "a tube top":
							r.push(`${He}戴着大圈耳环。`);
							break;
						case "a gothic lolita dress":
							r.push(`${He}戴着黑色耳环。`);
							break;
						case "a sports bra":
						case "a one-piece swimsuit":
						case "sport shorts and a t-shirt":
						case "sport shorts and a sports bra":
						case "sport shorts":
							r.push(`${He}戴着可爱朴素的耳环。`);
							break;
						case "a skimpy loincloth":
							r.push(`${He} 戴着一对骨制耳环。`);
							break;
						case "a police uniform":
							r.push(`${He}戴着警棍形耳环。`);
							break;
						case "a succubus outfit":
							r.push(`${He}戴着五芒星耳环。`);
							break;
						case "a fallen nuns habit":
						case "a penitent nuns habit":
							r.push(`${His} 的耳环仿若小小的荆棘冠。`);
							break;
						case "a chattel habit":
							r.push(`${He} 戴着圣人裸像形状的金耳环。`);
							break;
						case "a hijab and abaya":
						case "a niqab and abaya":
							r.push(`${He}戴着新月形的青铜耳环。`);
							break;
						case "a klan robe":
						case "a slutty klan robe":
							r.push(`${He} 戴着十字架形状的青铜耳环。`);
							break;
						case "a long qipao":
						case "a slutty qipao":
							r.push(`${His}的金耳环形似东方风格的龙。`);
							break;
						case "a string bikini":
						case "cutoffs and a t-shirt":
						case "a t-shirt and panties":
						case "panties and pasties":
						case "pasties":
						case "jeans":
						case "a sweater and cutoffs":
							r.push(`${He}戴着少女风的耳环。`);
							break;
						case "a schoolgirl outfit":
							r.push(`${He}戴着少女风格的小耳环。`);
							break;
						case "striped panties":
						case "a striped bra":
						case "striped underwear":
							r.push(`${He}戴着大大的少女风耳环。`);
							break;
						case "a burkini":
						case "a monokini":
							r.push(`${He}戴着不显眼的小耳钉。`);
							break;
						case "a Santa dress":
							r.push(`${His} 的耳环像一棵棵绿色的小松树。`);
							break;
						case "a mini dress":
						case "an apron":
						case "a hanbok":
							r.push(`${He}戴着闪亮的珍珠耳环。`);
							break;
						case "a hijab and blouse":
						case "conservative clothing":
							r.push(`${He}戴着小巧不显眼的圈状耳环。`);
							break;
						case "a cybersuit":
						case "a tight Imperial bodysuit":
						case "a scalemail bikini":
							r.push(`${He} 戴着尖锐凶恶的耳环。`);
							break;
						case "a kimono":
							r.push(`${He}戴着华丽的珐琅耳环，做成了小锦鲤的样子。`);
							break;
						case "a burqa":
							r.push(`${He}戴着镶假宝石的廉价金属耳环。`);
							break;
						case "a halter top dress":
						case "a ball gown":
						case "a maternity dress":
						case "an evening dress":
							r.push(`${He}戴着可爱的钻石耳环；宝石切割成迷人而女性化的样式。`);
							break;
						case "slutty business attire":
							r.push(`${He}戴着漂亮的钻石耳环；宝石切割成俗气的暴发户风格。`);
							break;
						case "nice business attire":
							r.push(`${He}戴着可爱的钻石耳环；宝石切割成张扬而不含蓄的样式。`);
							break;
						case "a slutty maid outfit":
							r.push(`${He} 戴着不适合真正女仆的大圈耳环。`);
							break;
						case "a nice maid outfit":
							r.push(`${He}戴着朴素的耳环，像是自由女仆买得起的那种。`);
							break;
						case "harem gauze":
							r.push(`${He}戴着宽大的金色耳环，仿阿拉伯风格。`);
							break;
						case "overalls":
						case "overalls and flannel":
						case "Western clothing":
							r.push(`${He}戴着警长星形耳环。`);
							break;
						case "a huipil":
							r.push(`${He}戴着风格化美洲豹头形状的耳环。`);
							break;
						case "a bunny outfit":
							r.push(`${He}戴着风格化兔头形状的耳环。`);
							break;
						case "kitty lingerie":
							r.push(`${He}戴着风格化猫头形状的耳环。`);
							break;
						case "a bimbo outfit":
							r.push(`${He}戴着大大的心形耳环。`);
							break;
						case "a courtesan dress":
							r.push(`${He}戴着垂坠耳环，凸显${his}头部的每一个动作。`);
							break;
						case "a confederate army uniform":
							r.push(`${He}戴着一个小巧不显眼的鸢尾花形耳钉。`);
							break;
						case "slutty jewelry":
							r.push(`${He}戴着金耳环，形状是一对`);
							if (slave.dick > 0 && slave.balls === 0) {
								r.push(`limp dicks.`);
							} else if (slave.dick > 0) {
								r.push(`erect cocks.`);
							} else if (slave.skill.oral >= 100) {
								r.push(`tongues.`);
							} else if (slave.boobs > 1000) {
								r.push(`heavy breasts.`);
							} else {
								r.push(`female bottoms.`);
							}
							break;
					}
				}
			}
			break;
		}
		case "nose": {
			if (slave.piercing.nose.weight === 1) {
				r.push(`${He}的${his}鼻子上有简单的鼻钉。`);
			} else if (slave.piercing.nose.weight === 2) {
				r.push(`${He} 有鼻钉和一个大鼻中隔环。`);
				if (slave.clothes === "slutty jewelry" && slave.piercing.ear.weight > 0) {
					r.push(`${His}的手镯上带着一条细链，从${his}鼻环连到一侧的${his}耳洞。`);
				}
			}
			break;
		}
		case "eyebrow": {
			if (slave.piercing.eyebrow.weight === 1) {
				r.push(`${He} 的一侧眉毛上戴着一颗简单的眉钉。`);
			} else if (slave.piercing.eyebrow.weight === 2) {
				r.push(`${He} 戴着多个眉环。`);
			}
			break;
		}
		case "lips": {
			if (slave.piercing.lips.weight === 1) {
				r.push(`${He} 有一个简单的唇环。`);
			} else if (slave.piercing.lips.weight === 2) {
				r.push(`${His}的嘴唇穿了大量穿孔饰物。`);
			}
			break;
		}
		case "tongue": {
			if (slave.piercing.tongue.weight === 1) {
				r.push(`${His}的舌头上有一枚舌钉，因此与${him}的口交更有趣一些。`);
			} else if (slave.piercing.tongue.weight === 2) {
				r.push(`${His} 的舌头上有一排钉饰，能为任何被${he}口交的人提供充分的刺激。`);
			}
			if (slave.piercing.tongue.weight && SlaveStatsChecker.checkForLisp(slave)) {
				r.push(`穿孔让 ${his} 的咬舌音更明显。`);
			}
			break;
		}
		case "nipple": {
			if (slave.piercing.nipple.weight > 0) {
				if (slave.fuckdoll > 0) {
					r.push(`${His} 的乳头穿刺有助于将服装材料固定在 ${his} 的乳房上。`);
				} else {
					if (slave.piercing.nipple.weight === 1) {
						r.push(`${His} ${nippleColor(slave)} 的乳头有一个简单的穿刺，这让它们比平常更坚硬一些。`);
					} else if (slave.piercing.nipple.weight === 2) {
						r.push(`${His} ${nippleColor(slave)} 的乳头被多个环和钉子重叠穿刺，它们之间还有一条链子相连。`);
						if (slave.boobShape === "saggy" && slave.boobs > 2500) {
							r.push(`它被缩短以利用${his}乳房下垂的方式，几乎将${his} ${nippleColor(slave)}乳头聚在一起，形成从${his} ${nippleColor(slave)}乳头一直延伸到${his}胸骨的凹陷。`);
						} else {
							r.push(`持续的拉扯让 ${his} 的 ${nippleColor(slave)} 胸部保持挺立`);
						}
					}
					switch (slave.clothes) {
						case "kitty lingerie":
							r.push(`这些穿刺略微扭曲了${his}蕾丝胸罩的开窗部分的形状。`);
							break;
						case "attractive lingerie":
							r.push(`穿孔饰品是少女风的颜色，与${his}的情趣内衣相配。`);
							break;
						case "a succubus outfit":
							r.push(`穿孔饰品是冷峻的钢制，正适合性爱恶魔。`);
							break;
						case "uncomfortable straps":
							r.push(`每个乳头都带有一个水平的条状物，它被向前固定在属于${his}服装的钢环前面，不断将乳头向外拉扯。`);
							break;
						case "restrictive latex":
							r.push(`乳胶衣下的穿孔若隐若现，令人心痒。`);
							break;
						case "a fallen nuns habit":
							r.push(`每个穿孔上都垂挂着一条短链，链上坠着一枚乌木小十字架。`);
							break;
						case "a chattel habit":
							r.push(`每个穿刺处都垂挂着一个小小的金色阴茎和睾丸。`);
							break;
						case "a monokini":
							r.push(`由于 ${his} 赤裸上身，穿孔清晰可见。`);
							break;
						case "a cybersuit":
							r.push(`紧身衣下的穿孔若隐若现，令人心痒。`);
							break;
						case "a string bikini":
							r.push(`穿孔饰品是柔和淡彩色，与${his}的比基尼相配。`);
							break;
						case "striped panties":
							r.push(`穿孔饰品是柔和淡彩色，与${his}的内裤相配。`);
							break;
						case "a scalemail bikini":
							r.push(`穿孔饰品是冷峻的钢制，正适合久经沙场的战士。`);
							break;
						case "a schoolgirl outfit":
							if (slave.boobs <= 2000) {
								r.push(`那些穿孔在薄薄的面料下若隐若现，十分撩人。`);
							}
							break;
						case "battledress":
							r.push(`那些穿孔在${his}背心下若隐若现，十分撩人。`);
							break;
						case "nice business attire":
							r.push(`每个穿孔的一侧都从 ${his} 衬衫的边缘露出来。`);
							break;
						case "a comfortable bodysuit":
							r.push(`那些穿孔在紧身连体衣下若隐若现，十分撩人。`);
							break;
						case "a latex catsuit":
							r.push(`在紧身乳胶连体衣下，穿孔饰品若隐若现，十分撩人。`);
							break;
						case "a mini dress":
							r.push(`在紧身迷你裙下，穿孔饰品若隐若现，十分撩人。`);
							break;
						case "a courtesan dress":
							r.push(`那些穿孔透过${his}薄裙若隐若现，十分撩人。`);
							break;
						case "a bimbo outfit":
							r.push(`虽然看不见，但能清楚地摸出穿孔是心形的。`);
							break;
						case "a slutty maid outfit":
							r.push(`每个穿孔的一侧都从${his}蕾丝上衣的边缘露出来。`);
							break;
						case "harem gauze":
							r.push(`薄纱下的穿孔若隐若现，令人心痒。`);
							break;
						case "attractive lingerie for a pregnant woman":
							r.push(`那些穿孔在薄丝绸下若隐若现，十分撩人。`);
							break;
						case "a maternity dress":
							r.push(`在连衣裙紧身上衣下，穿环隐约可见，令人血脉偾张。`);
							break;
						case "stretch pants and a crop-top":
							r.push(`那些穿孔在${his}露脐上衣下若隐若现，十分撩人。`);
							break;
					}
				}
			}

			break;
		}
		case "areola": {
			r.push(App.Desc.areolaPiercing(slave));
			break;
		}
		case "navel": {
			if (slave.fuckdoll === 0) {
				if (App.Data.misc.fakeBellies.includes(slave.bellyAccessory)) {
					if (slave.piercing.navel.weight === 1) {
						r.push(`${His} 假肚脐上戴着一颗简单的脐钉。`);
					} else if (slave.piercing.navel.weight === 2) {
						r.push(`${His}的假肚脐上穿了一个大环。`);
						if (slave.clothes === "slutty jewelry") {
							r.push(`上面垂着一段镀金链条。`);
						} else {
							r.push(`上面垂着一小段链条。`);
						}
					}
				} else {
					if (slave.piercing.navel.weight === 1) {
						r.push(`${His} 肚脐戴着一枚简单的脐钉。`);
					} else if (slave.piercing.navel.weight === 2) {
						r.push(`${His}肚脐上穿了一个大环。`);
						if (slave.clothes === "slutty jewelry") {
							r.push(`上面垂着一段镀金链条。`);
						} else {
							r.push(`上面垂着一小段链条。`);
						}
					}
				}
			} else {
				if (slave.piercing.navel.weight > 0) {
					if (slave.belly >= 10000) {
						if (slave.piercing.navel.weight === 1) {
							r.push(`${His}凸出的肚脐上戴着一枚简单的脐钉。`);
						} else if (slave.piercing.navel.weight === 2) {
							r.push(`${His} 凸出的肚脐上穿了一个大环。`);
						}
						r.push(`它很引人注目，因为${his}的大部分穿孔都被制服遮住了。`);
					} else {
						r.push(`${His} 的肚脐穿孔穿透了泳衣的布料。`);
					}
				}
			}
			break;
		}
		case "clit":
		case "genitals": {
			if (slave.dick > 0) {
				if (slave.piercing.genitals.weight === 1) {
					r.push(`${He}有一个简单的龟头钉。`);
				} else if (slave.piercing.genitals.weight === 2) {
					r.push(`${He} 在 ${his} 的龟头上穿了一个大环。`);
					if (slave.clothes === "slutty jewelry") {
						r.push(`自从 ${he}'s wearing slutty bangles ${he} 有一段短轻链从……垂下 ${his} dickhead piercing; as ${he} moves it tugs lightly at ${his} 肉棒。`);
					}
				}
			} else if (slave.vagina === -1) { // God help us, nulls.
				if (slave.piercing.genitals.weight === 1) {
					r.push(`${He}在${his}尿道上方光滑的${slave.skin}皮肤上有一个简单的钉饰。`);
				} else if (slave.piercing.genitals.weight === 2) {
					r.push(`${He}在${his}尿道上方光滑的${slave.skin}皮肤上有一个大环。`);
					if (slave.clothes === "slutty jewelry") {
						r.push(`由于${he}戴着性感的镯子，${he}的戒指上有一段短的轻链垂下来；它不断刺激着${his}剩余的性神经。`);
					}
				}
			} else {
				if (slave.piercing.genitals.weight === 1) {
					r.push(`${He}有一个简单的阴蒂穿刺。`);
				} else if (slave.piercing.genitals.weight === 2) {
					r.push(`${He} 的 ${his} 阴蒂上有一个大环。`);
					if (slave.clothes === "slutty jewelry") {
						r.push(`由于 ${he} 戴着性感的镯子，${he} 的阴蒂环上有一小段轻链从 ${his} 上垂下；它不断刺激 ${his} 的阴唇。`);
					}
				}
			}

			if (slave.piercing.genitals.smart) {
				r.push(`它升级了智能震动技术。`);
			}

			if (slave.fuckdoll > 0) {
				r.push(`它固定着服装的面料。`);
			}
			break;
		}
		case "vagina": {
			if (slave.piercing.vagina.weight > 0) {
				r.push(`${He} has a`);
				if (slave.piercing.vagina.weight === 1) {
					r.push(`simple row of studs`);
				} else {
					r.push(`row of big rings`);
				}
				r.push(`down ${his}`);
				if (slave.fuckdoll > 0) {
					r.push(`阴唇，它们被编织到服装材料的边缘，以环绕 ${his}的阴道。`);
				} else {
					r.push(`labia.`);
				}
			}
			break;
		}
		case "dick": {
			if (slave.piercing.dick.weight === 1) {
				r.push(`${He}在${his}阴茎干上装了一排钉饰。`);
			} else if (slave.piercing.dick.weight === 2) {
				r.push(`${He} 的${his}阴茎干上有一排沉重的环。`);
			}
			if (slave.scrotum !== 0) {
				if (slave.piercing.dick.weight === 1) {
					r.push(`${He}在${his}阴囊上装了几颗钉饰。`);
				} else if (slave.piercing.dick.weight === 2) {
					r.push(`${He}的${his}阴囊中线有一排环，从${his}阴茎根部一直延伸到${his}会阴。`);
				}
			} else {
				if (slave.piercing.dick.weight === 1) {
					r.push(`${He}在${his}阴茎根部下方有几颗钉饰。`);
				} else if (slave.piercing.dick.weight === 2) {
					r.push(`${He}有一排环，从${his}的阴茎根部一直延伸到${his}的会阴。`);
				}
			}
			if (slave.fuckdoll > 0) {
				if (slave.piercing.dick.weight > 0) {
					r.push(`每一个都穿过西装的布料，固定在Fuckdoll的阴茎上。`);
				}
			}
			break;
		}
		case "anus": {
			if (slave.vagina > -1) {
				if (slave.piercing.anus.weight === 1) {
					r.push(`${He} 在 ${his} 阴道和 ${his} 之间有一个简单的穿刺。`);
					if (slave.fuckdoll > 0) {
						r.push(`肛门，有助于固定那条布料`);
						if (slave.vagina > -1) {
							r.push(`between ${his} holes`);
						} else {
							r.push(`在${his}后穴下方`);
						}
						r.push(`固定到位。`);
					} else {
						r.push(`混蛋。`);
					}
				} else if (slave.piercing.anus.weight === 2) {
					r.push(`${He} 的阴茎之间有巨大的环，连接着 ${his} 阴道和 ${his} 肛门，`);
					if (slave.fuckdoll > 0) {
						r.push(`有助于固定那条材料`);
						if (slave.vagina > -1) {
							r.push(`between ${his} holes`);
						} else {
							r.push(`在${his}后穴下方`);
						}
						r.push(`in place,`);
					}
					r.push(`并在 ${his} 的肛门周围钉上钉子。`);
				}
			} else {
				if (slave.piercing.anus.weight === 1) {
					r.push(`${He} 在 ${his} 阴茎根部和 ${his} 女性部位之间有一个简单的肛周穿孔`);
					if (slave.fuckdoll > 0) {
						r.push(`屁眼，有助于固定那条材料`);
						if (slave.vagina > -1) {
							r.push(`between ${his} holes`);
						} else {
							r.push(`在${his}后穴下方`);
						}
						r.push(`固定到位。`);
					} else {
						r.push(`屁眼。`);
					}
				} else if (slave.piercing.anus.weight === 2) {
					r.push(`${He}在${his}阴茎根部和${his}少女般的肛门之间戴着一个大环，环上布满铆钉。`);
				}
			}
			break;
		}
		case "corset": { // non anatomical
			if (slave.piercing.corset.weight > 0) {
				if (slave.fuckdoll === 0) {
					r.push(`${He}有一处束腰式穿孔，一排钢环沿着${his}背部的两侧向上排列：`);
					if (slave.bellyAccessory === "a corset" || slave.bellyAccessory === "an extreme corset") {
						r.push(`这些穿过${his}真正束身衣背部的特殊扣环，使它几乎成为${his}身体的一部分。`);
						if (slave.devotion > 50) {
							r.push(`${He} 无法将其移除，即使 ${he} 想这么做。`);
						} else if (slave.devotion >= -20) {
							r.push(`${He}也无法将其移除，即使${he}有意尝试。`);
						} else {
							r.push(`任何试图移除它的尝试都会引起剧烈疼痛。`);
						}
					} else {
						const clothing = App.Data.clothes.get(slave.clothes);
						if (clothing && clothing.desc && "corsetPiercing" in clothing.desc) {
							r.push(clothing.desc.corsetPiercing(slave));
						} else {
							switch (slave.clothes) {
								case "a hijab and blouse":
								case "a schoolgirl outfit":
								case "conservative clothing":
								case "nice business attire":
								case "slutty business attire":
									r.push(`${his}的衬衫将它们完全遮住，但它们被紧紧绑着，所以${he}知道它们在那里。`);
									break;
								case "chains":
									r.push(`它们用钢缆系在一起，勒得足够紧，正拉扯着${his}的皮肤。`);
									break;
								case "Western clothing":
									r.push(`${his}衬衫完全遮住了它们，但它们被紧紧系住，所以${he}知道它们在那里。`);
									break;
								case "a toga":
									r.push(`${his}托加袍完全遮住了它们，但它们被紧紧系住，所以${he}知道它们在那里。`);
									break;
								case "a huipil":
									r.push(`${his}惠皮尔罩衫部分遮住了它们，因此勒着${his}皮肤的皮带清晰可见。`);
									break;
								case "a long qipao":
								case "a slutty qipao":
									r.push(`${his}的旗袍将它们完全遮住，但它们被丝绳紧紧束住，所以${he}知道它们在那里。`);
									break;
								case "uncomfortable straps":
									r.push(`它们用皮绳系在一起，紧得拉扯着${his}的皮肤。`);
									break;
								case "shibari ropes":
									r.push(`它们被系在一起，作为${his}束缚装置的一部分。`);
									break;
								case "a latex catsuit":
								case "restrictive latex":
									r.push(`这些被夹扣在覆盖它们的乳胶衣上，使其几乎成为${his}身体的一部分。`);
									if (slave.devotion > 50) {
										r.push(`${He} 无法将其移除，即使 ${he} 想这么做。`);
									} else if (slave.devotion >= -20) {
										r.push(`${He}也无法将其移除，即使${he}有意尝试。`);
									} else {
										r.push(`任何试图移除它的尝试都会引起剧烈疼痛。`);
									}
									break;
								case "a military uniform":
								case "a schutzstaffel uniform":
								case "a slutty schutzstaffel uniform":
								case "lederhosen":
								case "a red army uniform":
								case "a mounty outfit":
								case "a confederate army uniform":
									r.push(`${his}束腰外衣完全遮住了它们，但它们被紧紧系住，所以${he}知道它们在那里。`);
									break;
								case "battlearmor":
									r.push(`${his}的盔甲将它们完全遮住，但它们被紧紧绑着，所以${he}知道它们在那里。`);
									break;
								case "Imperial Plate":
									r.push(`${his} 的超重型护甲将它们完全遮住，但它们被紧紧系住，所以 ${he} 知道它们在那里。`);
									break;
								case "a dirndl":
									r.push(`${his}连衣裙完全遮住了它们，但它们被紧紧系住，所以${he}知道它们在那里。`);
									break;
								case "a biyelgee costume":
									r.push(`${his}连衣裙完全遮住了它们，但它们被紧紧系住，所以${he}知道它们在那里。`);
									break;
								case "a nice nurse outfit":
									r.push(`${his}医护服完全遮住了它们，但它们被紧紧系住，所以${he}知道它们在那里。`);
									break;
								case "a mini dress":
									r.push(`这些被夹在遮住它们的迷你裙上，几乎成了${his}身体的一部分。`);
									if (slave.devotion > 50) {
										r.push(`${He} 无法将其移除，即使 ${he} 想这么做。`);
									} else if (slave.devotion >= -20) {
										r.push(`${He}也无法将其移除，即使${he}有意尝试。`);
									} else {
										r.push(`任何试图移除它的尝试都会引起剧烈疼痛。`);
									}
									break;
								case "attractive lingerie":
								case "attractive lingerie for a pregnant woman":
								case "kitty lingerie":
									r.push(`它们用蕾丝缎带系在一起，末端打着一个蝴蝶结。`);
									break;
								case "a succubus outfit":
									r.push(`它们被系进 ${his} 魅魔束腰里，成为 ${him} 的一部分。`);
									break;
								case "a fallen nuns habit":
									r.push(`它们被绳子紧紧绑在一起，紧到${he}被迫弓起${his}的背，否则就会受苦。${He}大部分${his}时间都不由自主地撅起${his}的臀部，以缓解拉扯感。`);
									break;
								case "a chattel habit":
									r.push(`${his} 的白色修女服将它们完全遮住，但它们被紧紧束着，所以 ${he} 知道它们就在那里。`);
									break;
								case "a penitent nuns habit":
									r.push(`${his}修女服完全遮住了它们，但它们被紧紧系住，所以${he}知道它们在那里。`);
									break;
								case "a gothic lolita dress":
								case "a hanbok":
								case "a Santa dress":
									r.push(`${his}连衣裙完全遮住了它们，但它们被紧紧系住，所以${he}知道它们在那里。`);
									break;
								case "a burkini":
								case "a one-piece swimsuit":
									r.push(`${his}泳衣完全遮住了它们，但它们被紧紧系住，所以${he}知道它们在那里。`);
									break;
								case "a monokini":
									r.push(`${his}泳衣的带子从这些环的两侧穿过。`);
									break;
								case "an apron":
									r.push(`${his}围裙的带子从这些环的两侧穿过。`);
									break;
								case "overalls":
								case "overalls and flannel":
									r.push(`${his}背带裤的背带从这些环的两侧穿过。`);
									break;
								case "a bra":
								case "a skimpy loincloth":
								case "a striped bra":
								case "a thong":
								case "boyshorts":
								case "cutoffs":
								case "jeans":
								case "leather pants":
								case "leather pants and pasties":
								case "panties":
								case "panties and pasties":
								case "pasties":
								case "sport shorts":
								case "striped panties":
								case "striped underwear":
									r.push(`穿孔在${his}裸露的背上一览无余。`);
									break;
								case "a slutty klan robe":
								case "a slutty pony outfit":
								case "a sports bra":
								case "a tank-top and panties":
								case "a tube top":
								case "a tube top and thong":
								case "leather pants and a tube top":
								case "an evening dress":
									r.push(`穿孔在${his}的背上只能部分看见。`);
									break;
								case "a button-up shirt":
								case "a button-up shirt and panties":
								case "a police uniform":
								case "a t-shirt and jeans":
								case "a t-shirt and panties":
								case "a t-shirt and thong":
								case "a t-shirt":
								case "a tank-top":
								case "an oversized t-shirt and boyshorts":
								case "an oversized t-shirt":
								case "sport shorts and a sports bra":
								case "sport shorts and a t-shirt":
									r.push(`${his}衬衫完全遮住了它们，但它们被紧紧系住，所以${he}知道它们在那里。`);
									break;
								case "a sweater":
								case "a sweater and cutoffs":
								case "a sweater and panties":
									r.push(`${his}毛衣完全遮住了它们，但它们被紧紧系住，所以${he}知道它们在那里。`);
									break;
								case "a nice pony outfit":
									r.push(`${his}服装完全遮住了它们，但它们被紧紧系住，所以${he}知道它们在那里。`);
									break;
								case "a string bikini":
									r.push(`${his}系带上衣的后背绕进其中，并向下穿过，成为${his}下装，姑且算是吧。`);
									break;
								case "a scalemail bikini":
									r.push(`她们被一条钢链绑在一起。`);
									break;
								case "a cheerleader outfit":
									r.push(`它们只是用一条简单的丝带系在一起，但效果清楚表明这是一个性癖十足的啦啦队员。`);
									break;
								case "clubslut netting":
									r.push(`这些被夹扣在覆盖它们的网衣上，使其几乎成为${his}身体的一部分。`);
									if (slave.devotion > 50) {
										r.push(`${He} 无法将其移除，即使 ${he} 想这么做。`);
									} else if (slave.devotion >= -20) {
										r.push(`${He}也无法将其移除，即使${he}有意尝试。`);
									} else {
										r.push(`任何试图移除它的尝试都会引起剧烈疼痛。`);
									}
									break;
								case "cutoffs and a t-shirt":
									r.push(`它们只是用一条简单的丝带系在一起，但效果清楚表明这是一个性癖十足的${girl}。`);
									break;
								case "a slutty outfit":
									r.push(`它们用一条简单的丝带系在一起，紧得让${he}能感觉到它们的存在。`);
									break;
								case "a comfortable bodysuit":
									r.push(`这些被夹扣在覆盖它们的连体衣上，使其几乎成为${his}身体的一部分。`);
									if (slave.devotion > 50) {
										r.push(`${He} 无法将其移除，即使 ${he} 想这么做。`);
									} else if (slave.devotion >= -20) {
										r.push(`${He}也无法将其移除，即使${he}有意尝试。`);
									} else {
										r.push(`任何试图移除它的尝试都会引起剧烈疼痛。`);
									}
									break;
								case "a leotard":
									r.push(`这些被夹扣在覆盖它们的紧身连衣裤上，使其几乎成为${his}身体的一部分。`);
									if (slave.devotion > 50) {
										r.push(`${He} 无法将其移除，即使 ${he} 想这么做。`);
									} else if (slave.devotion >= -20) {
										r.push(`${He}也无法将其移除，即使${he}有意尝试。`);
									} else {
										r.push(`任何试图移除它的尝试都会引起剧烈疼痛。`);
									}
									break;
								case "a bunny outfit":
									r.push(`${his}连体内衣完全遮住了它们，但它们被紧紧系住，所以${he}知道它们在那里。`);
									break;
								case "a slutty maid outfit":
									r.push(`${his} 的裙子背部敞开，露出它们以及将它们紧紧系在一起的黑色缎带。`);
									break;
								case "a nice maid outfit":
									r.push(`${his}连衣裙完全遮住了它们，但它们被紧紧系住，所以${he}知道它们在那里。`);
									break;
								case "a slutty nurse outfit":
									r.push(`${his}夹克完全遮住了它们，但它们被紧紧系住，所以${he}知道它们在那里。`);
									break;
								case "a kimono":
									r.push(`${his}和服完全遮住了它们，但它们被紧紧系住，所以${he}知道它们在那里。`);
									break;
								case "a hijab and abaya":
								case "a niqab and abaya":
									r.push(`${his}的阿巴亚长袍将它们完全遮住，但它们被紧紧绑着，所以${he}知道它们在那里。`);
									break;
								case "a klan robe":
									r.push(`${his}长袍完全遮住了它们，但它们被紧紧系住，所以${he}知道它们在那里。`);
									break;
								case "a burqa":
									r.push(`${his}的罩袍将它们完全遮住，但它们被紧紧绑着，所以${he}知道它们在那里。`);
									break;
								case "battledress":
									r.push(`它们用伞绳绑在一起。`);
									break;
								case "harem gauze":
									r.push(`他们被一条浅金色细链束着，在 ${his} 薄透的衣物下闪着光。`);
									break;
								case "slutty jewelry":
									r.push(`它们用一条浅金色链条系紧，链条的起止处连接着${his}其他部位闪烁的束缚物。`);
									break;
								case "a courtesan dress":
									r.push(`他们被束进 ${his} 连衣裙的束腰里，把布料绑得更贴近 ${him}。`);
									break;
								case "a bimbo outfit":
									r.push(`它们用亮粉色丝带系在一起。`);
									break;
								default:
									r.push(`它们用丝带系紧，紧得足以让${him}始终意识到它们的存在。`);
							}
						}
					}
				}
			}
			break;
		}
		case "chastity": { // non anatomical
			if (slave.piercing.genitals.weight > 0 &&
				slave.piercing.nipple.weight > 0 &&
				!(slave.chastityPenis) &&
				slave.dick > 4 &&
				slave.boobs > 1000 &&
				canAchieveErection(slave) &&
				slave.balls > 0 &&
				slave.devotion > 20 &&
				slave.energy > 90) {
				r.push(`${His}非常特殊的身体让${him}能够佩戴一件极其淫秽的珠宝：一条细长的金链，从乳头到乳头，穿过${his}穿刺的阴茎头。这条链子很短，任何一点动作都会拉扯${his}的乳头和阴茎。`);
				if (canWalk(slave) || (canMove(slave) && slave.rules.mobility === "permissive" && hasBothLegs(slave))) {
					r.push(`刺激几乎难以忍受，仅仅是行走有时就会让${him}达到高潮。`);
				} else if (canMove(slave)) {
					r.push(`刺激几乎难以忍受，任何试图移动${himself}的努力都会开始积累高潮。`);
				}
			}
			break;
		}
	}
	return r.join(" ");
};
