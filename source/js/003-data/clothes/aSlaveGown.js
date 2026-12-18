App.Data.clothes.set("a slave gown",
	{
		name: "Slave gown",
		exposure: 0,
		fs: {loves: new Set(["FSBodyPurist"])},
		desc: {
			/**
			 * Generates the overall description of the slave gown outfit
			 * @param {object} slave The slave object
			 * @returns {string} Description of the gown and footwear
			 */
			summary: function(slave) {
				const r = [];
				const {He, he, his} = getPronouns(slave);
				const bothFeet = hasBothLegs(slave);
				const feet = bothFeet ? "feet" : "foot";

				r.push(`a gorgeous affair`);
				if (isAmputee(slave)) {
					r.push(`经过剪裁以适合${his}没有手臂和腿的情况。`);
				} else if (!hasAnyLegs(slave)) {
					r.push(`开衩处若隐若现地露出娇嫩的肌肤。`);
				} else {
					r.push(`开衩处若隐若现地露出娇嫩的肌肤。`);
					r.push(`${He} 完成了整体造型，搭配`);
					switch (slave.shoes) {
						case "flats":
							if (bothFeet) {
								r.push(`一双时尚的露跟凉鞋。`);
							} else {
								r.push(`时尚的后空凉鞋。`);
							}
							break;
						case "boots":
							if (bothFeet) {
								r.push(`做工精致的皮靴。`);
							} else {
								r.push(`一只精致的加工皮靴。`);
							}
							break;
						case "heels":
							if (bothFeet) {
								r.push(`kitten heels.`);
							} else {
								r.push(`a kitten heel.`);
							}
							break;
						case "pumps":
							if (bothFeet) {
								r.push(`sleek pumps.`);
							} else {
								r.push(`a sleek heel.`);
							}
							break;
						case "extreme heels":
							if (bothFeet) {
								r.push(`穿着大胆的细高跟鞋，高得让${his}的屁股正好到鸡巴的高度。`);
							} else {
								r.push(`一只大胆的细高跟，高得${he}连站都站不稳。`);
							}
							break;
						case "platform shoes":
							if (bothFeet) {
								r.push(`stylish platform shoes.`);
							} else {
								r.push(`一只时尚的厚底鞋。`);
							}
							break;
						case "platform heels":
							if (bothFeet) {
								r.push(`elegant platform heels.`);
							} else {
								r.push(`一只优雅的防水台高跟鞋。`);
							}
							break;
						case "extreme platform heels":
							if (bothFeet) {
								r.push(`优雅的厚底高跟鞋高得让 ${his} 的屁股正好到鸡巴的高度。`);
							} else {
								r.push(`一只优雅的厚底高跟鞋，高得${he}即使有人搀扶也站不起来。`);
							}
							break;
						default:
							r.push(`${his}裸露的${feet}上什么也没有。`);
					}
				}
				return r.join(" ");
			},
			/**
			 * Describes eyewear for the slave gown outfit
			 * @param {object} slave The slave object
			 * @returns {string} Description of glasses
			 */
			upperFace: function(slave) {
				return `nice frameless glasses,`;
			},
			/**
			 * Generates hair style description appropriate for the slave gown
			 * @param {object} slave The slave object
			 * @returns {string} Description of hair styling
			 */
			hStyle: function(slave) {
				const r = [];
				const {
					he, his
				} = getPronouns(slave);

				if (slave.fuckdoll === 0) {
					switch (slave.hStyle) {
						case "neat":
							if (slave.hLength > 100) {
								r.push(`如瀑布般华美地垂落在${his}裸露的背上。`);
							} else if (slave.hLength > 30) {
								r.push(`时髦地垂落在${his}裸露的背上。`);
							} else if (slave.hLength > 10) {
								r.push(`追随最新时尚。`);
							} else {
								r.push(`被用发胶定型成时髦的波浪造型。`);
							}
							break;
						case "up":
							if (slave.hLength > 100) {
								r.push(`在${his}头上盘成完美的60年代蜂窝头。`);
							} else if (slave.hLength > 30) {
								r.push(`在${his}头上盘成完美的60年代蜂窝头。`);
							} else if (slave.hLength > 10) {
								r.push(`在${his}头上盘成完美的60年代发型。`);
							} else {
								r.push(`is combed back.`);
							}
							break;
						case "tails":
							if (slave.hLength > 100) {
								r.push(`梳成美丽的长马尾，其中一条绕到前面，垂在${his}胸前。`);
							} else if (slave.hLength > 30) {
								r.push(`被梳成美丽的长尾，其中一条绕到 ${his} 的乳房之间。`);
							} else if (slave.hLength > 10) {
								r.push(`梳成短短的发束，低低地扎在${his}颈后。`);
							} else {
								r.push(`太短，无法梳成像样的双尾，所以只是简单地往后梳。`);
							}
							break;
						case "ponytail":
							if (slave.hLength > 100) {
								r.push(`梳成一条漂亮的长马尾，${he}移动时它随之甩动。`);
							} else if (slave.hLength > 30) {
								r.push(`梳成了一条漂亮的马尾辫，${he}一动就随之甩动。`);
							} else if (slave.hLength > 10) {
								r.push(`梳成一条短马尾，低低地扎在${his}的后颈处。`);
							} else {
								r.push(`太短，无法扎成像样的马尾，所以只是向后梳。`);
							}
							break;
						case "braided":
							if (slave.hLength > 100) {
								r.push(`梳成美丽的长辫，其中一条绕到前面，垂在${his}胸前。`);
							} else if (slave.hLength > 30) {
								r.push(`编成美丽的发辫，其中一条绕到${his}的乳房之间。`);
							} else if (slave.hLength > 10) {
								r.push(`梳成短辫，低低地扎在${his}颈后。`);
							} else {
								r.push(`太短，无法编成像样的辫子，所以只是向后梳。`);
							}
							break;
						case "dreadlocks":
							if (slave.hLength > 100) {
								r.push(`梳着脏辫，向四面八方散开，几乎垂到地面。`);
							} else if (slave.hLength > 30) {
								r.push(`留着脏辫，向四周散开。`);
							} else if (slave.hLength > 10) {
								r.push(`留着短短的脏辫，散落在${his}的头部周围。`);
							} else {
								r.push(`太短，无法编成像样的脏辫，所以只是向后梳。`);
							}
							break;
						case "curled":
							if (slave.hLength > 100) {
								r.push(`卷成飘逸的长卷发，几乎垂到地面。`);
							} else if (slave.hLength > 30) {
								r.push(`卷成长发，垂过${his}的肩膀。`);
							} else if (slave.hLength > 10) {
								r.push(`卷成短卷发。`);
							} else {
								r.push(`is in short curls.`);
							}
							break;
						case "permed":
							if (slave.hLength > 100) {
								r.push(`烫成长长的飘逸卷发，几乎垂到地面。`);
							} else if (slave.hLength > 30) {
								r.push(`被烫卷，长度超过${his}的肩膀。`);
							} else if (slave.hLength > 10) {
								r.push(`烫成短波浪发。`);
							} else {
								r.push(`烫成短卷发。`);
							}
							break;
						case "luxurious":
							if (slave.hLength > 100) {
								r.push(`留着华美的分层长发，秀美地垂落在${his}裸露的背上。`);
							} else if (slave.hLength > 30) {
								r.push(`留着华美的分层长发，秀美地垂落在${his}裸露的背上。`);
							} else if (slave.hLength > 10) {
								r.push(`留着奢华造型的短发。`);
							} else {
								r.push(`留着奢华造型的短发。`);
							}
							break;
						case "strip":
							if (slave.hLength > 100) {
								r.push(`在${his}头顶剃成一条发束，华丽地披泻在${his}的背上。`);
							} else if (slave.hLength > 30) {
								r.push(`剃得只留一条长辫。`);
							} else if (slave.hLength > 10) {
								r.push(`剃成一条。`);
							} else {
								r.push(`剃成莫霍克发型。`);
							}
							break;
						case "undercut":
							if (slave.hLength > 100) {
								r.push(`一侧被剃成一个长长的 undercut，垂落到 ${his} 的乳房下方。`);
							} else if (slave.hLength > 30) {
								r.push(`被剃向一侧，另一半垂到${his}脖颈。`);
							} else if (slave.hLength > 10) {
								r.push(`被剃向一侧，另一半恰好垂过一只眼睛。`);
							} else {
								r.push(`一侧剃短，呈精灵般的侧削短发。`);
							}
							break;
						case "bangs":
							if (slave.hLength > 100) {
								r.push(`齐平地垂在${his}脸前，遮住了${his}的眼睛。`);
							} else if (slave.hLength > 30) {
								r.push(`齐平地剪过${his}的脸，半遮住${his}的双眼。`);
							} else if (slave.hLength > 10) {
								r.push(`齐平地剪在${his}眉毛正上方。`);
							} else {
								r.push(`被笔直地横切过${his}的额头。`);
							}
							break;
						case "hime":
							if (slave.hLength > 100) {
								r.push(`以姬发式垂落在${his}裸露的背上，两侧发鬓长及肩头。`);
							} else if (slave.hLength > 30) {
								r.push(`以公主切发型垂落在${his}裸露的背上，两侧的鬓发长及脸颊。`);
							} else if (slave.hLength > 10) {
								r.push(`被做成姬发式，两侧鬓发长及脸颊。`);
							} else {
								r.push(`被做成姬发式，两侧鬓发长及脸颊。`);
							}
							break;
						case "drills":
							if (slave.hLength > 100) {
								r.push(`被盘成巨大而精致的发卷，垂落在${his}胸前。`);
							} else if (slave.hLength > 30) {
								r.push(`缠绕成大圈， resting atop ${his} 胸部。`);
							} else if (slave.hLength > 10) {
								r.push(`扎着一对短卷发髻。`);
							} else {
								r.push(`太短，无法梳成像样的双尾，所以只是简单地往后梳。`);
							}
							break;
						case "crown braid":
							if (slave.hLength >= 100) {
								r.push(`部分编成一条气派的冠形辫，环绕${his}的头，其余部分垂至${his}小腿。`);
							} else if (slave.hLength >= 30) {
								r.push(`部分编成一条优雅的冠冕辫，环绕${his}头顶，其余部分垂落到${his}肩上。`);
							} else if (slave.hLength >= 10) {
								r.push(`编成了一圈小小的皇冠辫，环绕着${his}的头。`);
							} else {
								r.push(`太短，无法编成皇冠辫，所以只是向后梳。`);
							}
							break;
						case "dutch braid":
							if (slave.hLength >= 100) {
								r.push(`被编成单条荷兰辫，一直垂到${his}的小腿。`);
							} else if (slave.hLength >= 30) {
								r.push(`被编成一条单独的荷兰辫，一直垂到 ${his} 肩膀以下。`);
							} else if (slave.hLength >= 10) {
								r.push(`被编成一条单股荷兰辫，垂到${his}的脖颈下方。`);
							} else {
								r.push(`太短，无法编成荷兰辫，所以只是向后梳。`);
							}
							break;
						case "double dutch braid":
							if (slave.hLength >= 100) {
								r.push(`被编成两条荷兰辫，一直垂到${his}小腿处。`);
							} else if (slave.hLength >= 30) {
								r.push(`编成两条荷兰辫，垂至${his}肩膀以下。`);
							} else if (slave.hLength >= 10) {
								r.push(`编成两条荷兰辫，垂至${his}脖颈正下方。`);
							} else {
								r.push(`太短，无法编成荷兰辫，所以只是向后梳。`);
							}
							break;
						case "bald":
							r.push(`is completely bald.`);
					}
				}
				return r.join(" ");
			},
			/**
			 * Describes ear piercings for the slave gown outfit
			 * @param {object} slave The slave object
			 * @returns {string} Description of diamond earrings
			 */
			earPiercing: function(slave) {
				const {He} = getPronouns(slave);
				return `${He}戴着可爱的钻石耳环；宝石切割成迷人而女性化的样式。`;
			},
			/**
			 * Describes corset piercings for the slave gown outfit
			 * @param {object} slave The slave object
			 * @returns {string} Description of corset piercings
			 */
			corsetPiercing: function(slave) {
				const {his} = getPronouns(slave);
				return `它们从${his}礼服弧形的露背处显露出来，并用相配的丝绸缎带系好。`;
			},
			/**
			 * Describes how the gown interacts with corset accessories
			 * @param {object} slave The slave object
			 * @returns {string} Description of gown's corset integration
			 */
			clothingCorset: function(slave) {
				const r =[];
				const {His, his} = getPronouns(slave);
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His} gown has an elegant integral corset.`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His} gown has extreme corsetage built into it.`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His} support band is concealed by ${his} gown.`);
				}
				return r.join(" ");
			},
			/**
			 * Describes how the gown fits the slave's breasts
			 * @param {object} slave The slave object
			 * @returns {string} Description of gown's breast coverage
			 */
			boobs: function(slave) {
				const r = [];
				const {his} = getPronouns(slave);
				const noun = App.Desc.boobBits.noun(slave.boobs, false, false);
				const adjNoun = App.Desc.boobBits.noun(slave.boobs, false, true);
				r.push(`${slave.slaveName}'s slave gown`);
				if (slave.boobs > 12000) {
					r.push(`is no longer able to cover ${his} ${adjNoun}. Instead, it has been redesigned to draw the eye to them.`);
				} else if (slave.boobs > 4000) {
					r.push(`is carefully engineered and is somehow able to cover the enormous mass of ${his} breasts.`);
				} else if (slave.boobs > 800) {
					r.push(`is carefully tailored, tastefully covering yet enhancing ${his} ${adjNoun}.`);
				} else if (slave.boobs < 300) {
					r.push(`is carefully tailored to closely hug ${his} flat chest.`);
				} else {
					r.push(`subtly accentuates ${his} ${noun}.`);
				}
				return r.join(" ");
			},
			/**
			 * Describes how the gown fits the slave's belly
			 * @param {object} slave The slave object
			 * @returns {string} Description of gown's belly coverage and fit
			 */
			belly: function(slave) {
				const r = [];
				const {his, him} = getPronouns(slave);
				const isBellyFluidLargest = (slave.bellyFluid >= slave.bellyPreg && slave.bellyFluid >= slave.bellyImplant);

				if (slave.belly >= 1000000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored using a huge quantity of material. When not worn, it looks more like a circus tent than something meant to be worn by a human being. On the slave, it gives ${him} a sensual, motherly look as it caresses ${his} unfathomable, hyper-swollen, ${slave.inflationType}-filled belly.`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored using a huge quantity of material, and gives ${him} a sensual, motherly look as it caresses ${his} unfathomable, hyper-swollen, implant-filled belly.`);
					} else {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored using a huge quantity of material, and gives ${him} a sensual, motherly look as it caresses and supports ${his} unfathomable, hyper-swollen pregnant belly. Despite its size, it still has enough give to allow ${his} unborn children to bulge and squirm as desired.`);
					}
				} else if (slave.belly >= 750000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored using a huge quantity of material. When not worn, it looks more like a couch cover than something meant to be worn by a human being. On ${him}, it gives ${him} a sensual, motherly look as it carefully caresses ${his} monolithic, ${slave.inflationType}-filled belly.`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored using a huge quantity of material, and gives ${him} a sensual, motherly look as it carefully caresses ${his} monolithic, implant-filled belly.`);
					} else {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored using a huge quantity of material, and gives ${him} a sensual, motherly look as it carefully caresses and supports ${his} monolithic pregnant belly. It has enough give to allow ${his} unborn children to bulge and squirm as desired.`);
					}
				} else if (slave.belly >= 600000) {
					if (isBellyFluidLargest) {
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored, giving ${him} a sensual, motherly look as it carefully caresses ${his} titanic, implant-filled belly.`);
					} else {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored, giving ${him} a sensual, motherly look as it carefully caresses and supports ${his} titanic bulging pregnant belly.`);
					}
				} else if (slave.belly >= 450000) {
					if (isBellyFluidLargest) {
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored, giving ${him} a sensual, motherly look as it carefully caresses ${his} gigantic, implant-filled belly.`);
					} else {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored, giving ${him} a sensual, motherly look as it carefully caresses and supports ${his} gigantic pregnant belly.`);
					}
				} else if (slave.belly >= 300000) {
					if (isBellyFluidLargest) {
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored, giving ${him} a sensual, motherly look as it carefully caresses ${his} massive, implant-filled belly.`);
					} else {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored, giving ${him} a sensual, motherly look as it carefully caresses and supports ${his} massive pregnant belly.`);
					}
				} else if (slave.belly >= 120000) {
					if (isBellyFluidLargest) {
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored, giving ${him} a sensual, motherly look as it carefully caresses ${his} giant, implant-filled belly.`);
					} else {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored, giving ${him} a sensual, motherly look as it carefully caresses and supports ${his} giant pregnant belly.`);
					}
				} else if (slave.weight > 190) {
					r.push(`${slave.slaveName}'s slave gown is carefully tailored, accentuating and hugging every curve and fold of ${his} massively fat belly. Every motion in ${his} impressive gut is elegantly embraced by ${his} gown.`);
				} else if (slave.belly >= 15000 || (slave.bellyAccessory === "a huge empathy belly")) {
					if (slave.bellyAccessory === "a huge empathy belly") {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored, giving ${him} a sensual, motherly look as it carefully caresses ${his} huge pregnant belly.`);
					} else if (isBellyFluidLargest) {
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored, giving ${him} a sensual, motherly look as it carefully caresses ${his} huge, implant-filled belly.`);
					} else {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored, giving ${him} a sensual, motherly look as it carefully caresses ${his} huge pregnant belly.`);
					}
				} else if (slave.belly >= 10000 || (slave.bellyAccessory === "a large empathy belly")) {
					if (slave.bellyAccessory === "a large empathy belly") {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored, giving ${him} a sensual, motherly look as it carefully caresses ${his} big pregnant belly.`);
					} else if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored, giving ${him} a sensual, almost motherly look, as it carefully caresses ${his} hugely swollen belly.`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored, giving ${him} a sensual, motherly look as it carefully caresses ${his} big, implant-filled belly.`);
					} else {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored, giving ${him} a sensual, motherly look as it carefully caresses ${his} big pregnant belly.`);
					}
				} else if (slave.weight > 160) {
					r.push(`${slave.slaveName}'s slave gown is carefully tailored, accentuating and hugging every curve and fold of ${his} hugely fat belly.`);
				} else if (slave.weight > 130) {
					r.push(`${slave.slaveName}'s slave gown is carefully tailored, accentuating and hugging every curve and fold of ${his} big fat belly.`);
				} else if (slave.belly >= 5000 || (slave.bellyAccessory === "a medium empathy belly")) {
					if (slave.bellyAccessory === "a medium empathy belly") {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored, giving ${him} a sensual, motherly look as it carefully caresses ${his} pregnant belly.`);
					} else if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored, giving ${him} a sensual, motherly look as it carefully caresses ${his} jiggling ${slave.inflationType}-filled belly.`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored, giving ${him} a sensual, motherly look as it carefully caresses ${his} implant-filled belly.`);
					} else {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored, giving ${him} a sensual, motherly look as it carefully caresses ${his} pregnant belly.`);
					}
				} else if (slave.weight > 95) {
					r.push(`${slave.slaveName}'s slave gown is carefully tailored, accentuating and hugging every curve of ${his} fat belly.`);
				} else if (slave.belly >= 1500 || slave.bellyAccessory === "a small empathy belly") {
					if (slave.bellyAccessory === "a small empathy belly") {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored, giving ${him} a sensual, motherly look as it carefully caresses ${his} small belly.`);
					} else if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored, giving ${him} a sensual look as it carefully caresses ${his} ${slave.inflationType}-swollen belly.`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored, giving ${him} a sensual look as it carefully caresses ${his} implant-rounded belly.`);
					} else {
						r.push(`${slave.slaveName}'s slave gown is carefully tailored, giving ${him} a sensual look as it carefully caresses ${his} growing belly.`);
					}
				} else if (slave.weight > 30) {
					r.push(`${slave.slaveName}'s slave gown is carefully tailored, accentuating and hugging every curve of ${his} chubby belly.`);
				} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
					r.push(`${slave.slaveName}'s slave gown is carefully tailored, accentuating and hugging even the slight bulge to ${his} lower belly.`);
				} else if (slave.muscles > 30) {
					r.push(`${slave.slaveName}'s slave gown is carefully tailored, accentuating and hugging ${his} ripped abs.`);
				}
				return r.join(" ");
			},
			/**
			 * Describes how the gown conceals or reveals the slave's genitals
			 * @param {object} slave The slave object
			 * @returns {string} Description of genital coverage
			 */
			crotch: function(slave) {
				const r = [];
				const {his} = getPronouns(slave);
				r.push(`${slave.slaveName}'s`);
				if (slave.dick > 6) {
					r.push(`lovely gown cannot hide the fact that something massive is lurking`);
					if (hasBothLegs(slave)) {
						r.push(`between ${his} legs.`);
					} else {
						r.push(`underneath it.`);
					}
				} else if (slave.dick > 3) {
					r.push(`cock tents the front of ${his} lovely gown.`);
				} else if (slave.dick > 0 && slave.vagina > -1) {
					r.push(`hermaphroditic genitalia are hidden by ${his} lovely gown.`);
				} else if (slave.dick > 0) {
					r.push(`cock is hidden by ${his} lovely gown.`);
				} else if (slave.vagina === -1) {
					r.push(`featureless groin is concealed by ${his} lovely gown.`);
				} else {
					r.push(`pussy is concealed by ${his} lovely gown.`);
				}
				return r.join(" ");
			},
			/**
			 * Describes how the gown fits the slave's buttocks
			 * @param {object} slave The slave object
			 * @returns {string} Description of gown's butt coverage
			 */
			butt: function(slave) {
				const r = [];
				const {His, his} = getPronouns(slave);
				r.push(`${His} slave gown`);
				if (slave.butt > 10) {
					r.push(`被尽可能得体地剪裁，以适应${his}非人的`);
				} else if (slave.butt > 6) {
					r.push(`被尽可能得体地剪裁，以适应${his}巨大的`);
				} else if (slave.butt > 3) {
					r.push(`剪裁得体，衬托出${his}丰满的`);
				} else {
					r.push(`优雅地贴合${his}`);
				}
				r.push(`buttocks.`);
				return r.join(" ");
			},
			/**
			 * Describes how the gown interacts with anal accessories
			 * @param {object} slave The slave object
			 * @returns {string} Description of anal accessory concealment
			 */
			buttplug: function(slave) {
				const r = [];
				const {His, his} = getPronouns(slave);
				if (slave.chastityAnus) {
					r.push(`${His}漂亮的长裙下隐藏着${his}的肛门贞洁装置。`);
				} else {
					r.push(`尽管 ${his} 的礼服非常漂亮，${his} 的肛门却在下面裸露着。`);
				}
				return r.join(" ");
			},
		}
	}
);
