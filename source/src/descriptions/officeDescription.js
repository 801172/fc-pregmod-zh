/**
 * @param {DocumentFragment|string|HTMLElement} [lastElement] will go on the same line as the last line
 * @returns {DocumentFragment}
 */
App.Desc.officeDescription = function(lastElement) {
	const f = document.createDocumentFragment();

	App.UI.DOM.appendNewElement("div", f, paragraph1(), "indent");
	if (!onBedRest(V.PC)) {
		App.UI.DOM.appendNewElement("div", f, paragraph2(), "indent");
	}

	const lastDiv = App.UI.DOM.appendNewElement("div", f, paragraph3(), "indent");
	lastDiv.append(lastElement);

	return f;

	/**
	 * @returns {string}
	 */
	function paragraph1() {
		const r = [];
		if (onBedRest(V.PC)) {
			r.push(`你舒适地斜靠在床上，用平板电脑统治着${V.arcologies[0].name}；${V.assistant.name}的头像显示在屏幕边缘。`);
		} else {
			r.push(`你在顶层公寓办公室的书桌前。桌面是玻璃界面，你可以借此统治${V.arcologies[0].name}；${V.assistant.name}的头像显示在一个角落里。`);
		}
		r.push(PersonalAssistantAppearance());

		if (V.boughtItem.toys.smartStrapon === 1) {
			if (onBedRest(V.PC)) {
				r.push(`Stashed`);
				if (V.PC.dick > 0 || V.PC.clit >= 3) {
					r.push(`in a nearby drawer`);
				} else {
					r.push(`beneath your pillow`);
				}
			} else {
				r.push(`安全地收在其中一个抽屉里`);
			}
			r.push(`是您的个性化智能穿戴假阳具`);
			if (V.PC.dick > 0 || V.PC.clit >= 3) {
				r.push(r.pop() + ",");
				r.push(`but since`);
				if (V.PC.dick > 0) {
					r.push(`you have a dick,`);
				} else {
					r.push(`你的阴蒂已经长大到可以用来fuck别人了，`);
				}
				r.push(`最近它没怎么派上用场。`);
			} else {
				r.push(r.pop() + ".");
			}
		}

		if (V.clubAdsSpending >= 5000) {
			if (onBedRest(V.PC)) {
				r.push(`Your bedstand`);
			} else {
				r.push(`你书桌的一角`);
			}
			r.push(`堆满了宣传你俱乐部的活动样品商品。`);
			const clubSlaves = getSlaves().filter(s => s.assignment === Job.CLUB);
			if (clubSlaves.size > 0) {
				const modeledSlave = clubSlaves.randomValue();
				const {He, his} = getPronouns(modeledSlave);

				if (random(1, 2) === 1 || !canStand(modeledSlave)) {
					r.push(`其中包括一个基于 ${modeledSlave.slaveName} 的性玩具`);
					if (random(1, 4) === 1 && modeledSlave.skill.penetrative >= 100 && canAchieveErection(modeledSlave) && penetrativeSocialUse(modeledSlave) > 70) {
						if (modeledSlave.dick >= 10) {
							r.push(`鸡巴；那玩意儿根本不可能塞进任何人身体里。`);
						} else if (modeledSlave.dick > 6) {
							r.push(`massive penis`);
						} else if (modeledSlave.dick > 3) {
							r.push(`huge cock`);
						} else if (modeledSlave.dick > 2) {
							r.push(`dick`);
						} else {
							r.push(`tiny little erection`);
						}
						r.push(r.pop() + ".");
					} else if (random(1, 3) === 1 && modeledSlave.skill.vaginal >= 100) {
						if (modeledSlave.vagina > 3) {
							r.push(`massive vagina`);
						} else if (modeledSlave.vagina > 2) {
							r.push(`gaping cunt`);
						} else if (modeledSlave.vagina > 1) {
							r.push(`hot cunt`);
						} else if (modeledSlave.vagina > 0) {
							r.push(`tight pussy`);
						} else {
							r.push(`virgin pussy`);
						}
						r.push(r.pop() + ".");
					} else if (random(1, 2) === 1 && modeledSlave.skill.oral >= 100) {
						if (modeledSlave.lips > 40) {
							r.push(`huge`);
						} else if (modeledSlave.lips > 20) {
							r.push(`pillowlike`);
						} else if (modeledSlave.lips > 10) {
							r.push(`pretty`);
						} else {
							r.push(`thin`);
						}
						r.push(`lips and throat.`);
					} else {
						if (modeledSlave.anus > 3) {
							r.push(`blown-out butthole`);
						} else if (modeledSlave.anus > 2) {
							r.push(`roomy anus`);
						} else if (modeledSlave.anus > 1) {
							r.push(`big butthole`);
						} else if (modeledSlave.anus > 0) {
							r.push(`tight asshole`);
						} else {
							r.push(`virgin backdoor`);
						}
						r.push(r.pop() + ".");
					}
				} else {
					r.push(`有一座${modeledSlave.slaveName}的小雕像。描绘的是${He}的`);
					if (random(1, 4) === 1 && modeledSlave.skill.penetrative >= 100 && canAchieveErection(modeledSlave) && penetrativeSocialUse(modeledSlave) > 70) {
						r.push(`挺动${his}的臀部，炫耀${his}`);
						if (modeledSlave.dick < 10) {
							r.push(["former", "tiny", "little", "", "big", "huge", "gigantic", "massive", "truly imposing", "monstrous", "inhuman"][modeledSlave.dick]);
						} else {
							r.push(`hypertrophied`);
						}
						r.push(`erection.`);
					} else if (random(1, 3) === 1 && modeledSlave.skill.vaginal >= 100) {
						r.push(`仰面躺在 ${his} 的背上，张开 ${his} 的双腿，`);
						if (modeledSlave.vagina > 3) {
							r.push(`展示 ${his} 巨大的阴道`);
						} else if (modeledSlave.vagina > 2) {
							r.push(`展示出 ${his} 开裂的阴道`);
						} else if (modeledSlave.vagina > 1) {
							r.push(`提供 ${his} 的热阴道`);
						} else if (modeledSlave.vagina > 0) {
							r.push(`展示 ${his} 紧闭的阴道`);
						} else {
							r.push(`用 ${his} 处女的阴道诱惑`);
						}
						r.push(r.pop() + ".");
					} else if (random(1, 2) === 1 && modeledSlave.skill.oral >= 100) {
						r.push(`with ${his}`);
						if (modeledSlave.lips > 40) {
							r.push(`huge`);
						} else if (modeledSlave.lips > 20) {
							r.push(`pillowlike`);
						} else if (modeledSlave.lips > 10) {
							r.push(`pretty`);
						} else {
							r.push(`thin`);
						}
						r.push(`嘴唇微张，${his} 的舌头半伸在外。`);
					} else {
						r.push(`弯腰并分开${his}`);
						if (modeledSlave.butt > 6) {
							r.push(`gigantic buttocks`);
						} else if (modeledSlave.butt > 4) {
							r.push(`meaty asscheeks`);
						} else if (modeledSlave.butt > 2) {
							r.push(`healthy buttocks`);
						} else {
							r.push(`cute butt`);
						}
						r.push(`to show off ${his}`);
						if (modeledSlave.anus > 3) {
							r.push(`blown-out butthole`);
						} else if (modeledSlave.anus > 2) {
							r.push(`roomy butthole`);
						} else if (modeledSlave.anus > 1) {
							r.push(`big butthole`);
						} else if (modeledSlave.anus > 0) {
							r.push(`tight asshole`);
						} else {
							r.push(`virgin backdoor`);
						}
						r.push(r.pop() + ".");
					}
				}
			}
		}

		if (V.brothelAdsSpending >= 5000) {
			if (V.clubAdsSpending >= 5000) {
				r.push(`来自类似的宣传活动广告${V.brothelName}也有同样多的量`);
				if (onBedRest(V.PC)) {
					r.push(`adorning your dresser`);
				}
				r.push(r.pop() + ".");
			} else {
				if (onBedRest(V.PC)) {
					r.push(`Your bedstand`);
				} else {
					r.push(`你书桌的一角`);
				}
				r.push(`堆满了宣传${V.brothelName}活动的样品商品。`);
			}
			const brothelSlaves = getSlaves().filter(s => s.assignment === Job.BROTHEL);
			if (brothelSlaves.size > 0) {
				const modeledSlave = brothelSlaves.randomValue();
				const {he, his} = getPronouns(modeledSlave);

				if (random(1, 2) === 1 || !canStand(modeledSlave)) {
					r.push(`其中包括一个基于 ${modeledSlave.slaveName} 的性玩具`);
					if (random(1, 3) === 1 && modeledSlave.skill.vaginal >= 100) {
						if (modeledSlave.vagina > 3) {
							r.push(`massive vagina`);
						} else if (modeledSlave.vagina > 2) {
							r.push(`gaping cunt`);
						} else if (modeledSlave.vagina > 1) {
							r.push(`hot cunt`);
						} else if (modeledSlave.vagina > 0) {
							r.push(`tight pussy`);
						} else {
							r.push(`virgin pussy`);
						}
						r.push(r.pop() + ".");
					} else if (random(1, 2) === 1 && modeledSlave.skill.oral >= 100) {
						if (modeledSlave.lips > 40) {
							r.push(`huge`);
						} else if (modeledSlave.lips > 20) {
							r.push(`pillowlike`);
						} else if (modeledSlave.lips > 10) {
							r.push(`pretty`);
						} else {
							r.push(`thin`);
						}
						r.push(`lips and throat.`);
					} else {
						if (modeledSlave.anus > 3) {
							r.push(`blown-out butthole`);
						} else if (modeledSlave.anus > 2) {
							r.push(`roomy butthole`);
						} else if (modeledSlave.anus > 1) {
							r.push(`big butthole`);
						} else if (modeledSlave.anus > 0) {
							r.push(`tight asshole`);
						} else {
							r.push(`virgin backdoor`);
						}
						r.push(r.pop() + ".");
					}
				} else {
					r.push(`其中包括${modeledSlave.slaveName}与一个无面部男性人偶成对的小雕像；`);
					if (random(1, 3) === 1 && modeledSlave.skill.vaginal >= 100) {
						r.push(`${he}正毫无羞耻地骑着他的阴茎。`);
					} else if (random(1, 2) === 1 && modeledSlave.skill.oral >= 100) {
						r.push(`${he}'s on ${his}`);
						if (hasAnyLegs(modeledSlave)) {
							r.push(`${his} ${hasBothLegs(modeledSlave) ? "knees" : "knee"}`);
						} else {
							r.push(`the ground`);
						}
						r.push(`with ${his}`);
						if (modeledSlave.lips > 40) {
							r.push(`huge`);
						} else if (modeledSlave.lips > 20) {
							r.push(`pillowlike`);
						} else if (modeledSlave.lips > 10) {
							r.push(`pretty`);
						} else {
							r.push(`thin`);
						}
						r.push(`嘴唇包裹着他的阴茎。`);
					} else {
						r.push(`${he}'s shown`);
						if (modeledSlave.anus > 3) {
							r.push(`${he}一边挑逗地抬眼看他，一边把他的鸡巴插进${his}被撑松的屁眼`);
						} else if (modeledSlave.anus > 2) {
							r.push(`向上看着，调皮地让${he}将他的阴茎插入${his}宽敞的肛门`);
						} else if (modeledSlave.anus > 1) {
							r.push(`当${he}将他的阴茎纳入${his}的大屁眼时，挑逗地抬眼望去`);
						} else if (modeledSlave.anus > 0) {
							r.push(`喘着气，${he}把他的阴茎插入${his}紧致的屁眼`);
						} else {
							r.push(`在fuck${his}的处女肛门时尖叫`);
						}
						r.push(r.pop() + ".");
					}
				}
			}
		}

		return r.join(" ");
	}

	/**
	 * @returns {string}
	 */
	function paragraph2() {
		const r = [];

		r.push("你的办公桌旁是一张结实的黑色皮沙发。这一层的所有墙壁都是玻璃的，所以你可以看到你的");
		const slavesLength = slaveCount();
		if (slavesLength > 50) {
			r.push(`innumerable`);
		} else if (slavesLength > 20) {
			r.push(`many`);
		} else if (slavesLength > 10) {
			r.push(`numerous`);
		} else if (slavesLength > 5) {
			r.push(`handful of`);
		} else {
			r.push(`few`);
		}
		r.push(`奴隶们各忙各的。这个房间的设计使每个人无论要去哪里都必须经过你办公室的门。`);

		if (V.personalArms > 0) {
			r.push(`你的定制盔甲放在房间角落，访客可以欣赏它，必要时你也能迅速穿上。`);
			if (V.week > (43 - V.nationHate) && V.mercenaries >= 5) {
				r.push(`它的甲板上留有胜利战斗留下的伤疤，背上竖着一面旗帜，描绘着你率领你的${V.mercenariesTitle}。`);
			} else if (V.week > (43 - V.nationHate)) {
				r.push(`它的甲板上留下了公平赢得的伤痕。`);
			}
			if (V.assistant.personality > 0) {
				const {
					HeA, heA, hisA, himA, girlA, himselfA, womanA, loliA
				} = getPronouns(assistant.pronouns().main).appendSuffix("一个");

				r.push(`上次${heA}让人维护它时，${V.assistant.name}添加了`);
				switch (V.assistant.appearance) {
					case "monstergirl":
						r.push(`在它的外壳装甲上贴了一张 ${himselfA} 的裸体照：${heA} 被描绘成露出 ${hisA} 獠牙的模样，${hisA} 触手般的每一缕头发都握着一道闪电，而 ${hisA} 的两根阳具都在喷射火焰。`);
						break;
					case "shemale":
						r.push(`将${himselfA}的性感海报贴在它的装甲板上：${heA}被描绘成跨坐在一把战斗步枪上，贴得如此之紧，看起来就像${heA}与那动作亲密地纠缠在一起。`);
						break;
					case "amazon":
						r.push(`一张${himselfA}的海报贴在它的装甲上：${heA}被描绘成经典的裸体健美运动员姿势，但带着可爱地挑逗的表情。`);
						break;
					case "businesswoman":
						r.push(`在它的装甲板上贴了一张${himselfA}的性感画像：${heA}难得地穿着内衣，神情非常严肃，${heA}跨坐在一枚巡航导弹上，摆出经典的性感女郎姿势。`);
						break;
					case "fairy":
						r.push(`展示了一张 ${himselfA} 的海报，海报上 ${heA} 裸体如常，站在一个巨大的子弹上，用手指比出枪的手势，脸上带着 ${hisA} 的笑容。`);
						break;
					case "pregnant fairy":
						r.push(`一张${himselfA}的海报贴在它的装甲上：${heA}如常赤裸，骑在一颗大子弹上，用${hisA}的舌头伸出和平手势。`);
						break;
					case "goddess":
						r.push(`在它的装甲板上贴了一张${himselfA}的性感画像：${heA}被描绘得端庄娴静，却只用一条飘动的丝带勉强遮住${hisA}光彩照人的身体，像一位即将因三胞胎而撑破肚皮的女神。`);
						break;
					case "hypergoddess":
						r.push(`在装甲板上贴着${himselfA}的艳照：${heA}被描绘成只用一条飘动的丝带勉强遮住${hisA}巨大孕肚、光彩照人的身体，宛如一位即将因${hisA}数百个孩子而胀裂开来的女神。`);
						break;
					case "loli":
						r.push(`一张${himselfA}的性感海报贴在它的装甲板上：${heA}可爱地把步枪抱在${hisA}平坦的胸前。`);
						break;
					case "preggololi":
						r.push(`一个展示 ${himselfA} 的海报，上面写着：${heA} 的闪烁 ${hisA} 肉体怀孕 ${loliA} 的阴户。`);
						break;
					case "angel":
						r.push(`装甲板上贴着${himselfA}的性感海报：画中${heA}手持燃烧的剑与金色盾牌。`);
						break;
					case "cherub":
						r.push(`贴在镀层上的 ${himselfA} 的海报：${heA} 被描绘成正把一张弓抱在 ${hisA} 胸前。`);
						break;
					case "incubus":
						r.push(`一张${himselfA}的海报贴在它的装甲上：${heA}被描绘在高潮的瞬间，一枚子弹从${hisA}的 penis 中射出，伴随着一阵 cum 的喷发。`);
						break;
					case "succubus":
						r.push(`在其装甲板上贴着一张${himselfA}的性感海报：`);
						switch (V.assistant.fsAppearance) {
							case "paternalist":
								r.push(`画面中 ${heA} 撩起 ${hisA} 的裙子，露出 ${hisA} 的胯部。`);
								break;
							case "degradationist":
								r.push(`画中的${heA}摆出姿势，炫耀${hisA}数不清的穿孔。`);
								break;
							case "roman revivalist":
								r.push(`${heA}被描绘成穿着斯托拉长袍，露出${hisA}的乳房。`);
								break;
							case "neoimperialist":
								r.push(`${heA}被描绘成穿着紧身的帝国连体衣，展现出每一处曲线。`);
								break;
							case "egyptian revivalist":
								r.push(`描绘了${heA}正在亲吻，同时抚摸${hisA}完美的青铜乳房。`);
								break;
							case "edo revivalist":
								r.push(`${heA}身穿和服，衣襟敞开，露出${hisA}迷人的胸部。`);
								break;
							case "arabian revivalist":
								r.push(`${heA}被描绘成身穿精美丝绸、摆出性感姿势，但这些衣物没能遮住${himA}身上的任何部位。`);
								break;
							case "chinese revivalist":
								r.push(`${heA}被描绘成穿着彩色丝绸长袍；${heA}把它们拉开，露出${hisA}迷人的身体。`);
								break;
							case "antebellum revivalist":
								r.push(`${heA} 被描绘为身穿低胸蕾丝裙，令${hisA}的胸部格外引人注目`);
								break;
							case "supremacist":
								r.push(`${heA}被描绘成穿着旧世界${V.arcologies[0].FSSupremacistRace}贵族${womanA}的礼服，并以性感的方式送出一个飞吻。`);
								break;
							case "subjugationist":
								r.push(`${heA}被描绘成${hisA}双腿大张地坐着，用${hisA}手指淫荡地掰开${hisA}${V.arcologies[0].FSSubjugationistRace}的阴唇。`);
								break;
							case "chattel religionist":
								r.push(`${heA} 被描绘成摆出性感的姿势，特意为了突出装饰在 ${hisA} 乳头上的你宗教的象征符号。`);
								break;
							case "repopulation focus":
								r.push(`${heA}被描绘成摆出性感姿势，意在把目光引向${hisA}怀孕的腹部。`);
								break;
							case "eugenics":
								r.push(`${heA}被描绘成摆出性感姿势；${heA}美得让人移不开眼。`);
								break;
							case "physical idealist":
								r.push(`${heA}被描绘为绷紧${hisA}，极其巨大`);
								if (V.arcologies[0].FSPhysicalIdealistStrongFat === 1) {
									r.push(`${r.pop()}，脂肪遮掩`);
								}
								r.push(`musculature intimidatingly.`);
								break;
							case "hedonistic decadence":
								r.push(`${heA}被描绘成深喉吞吃香蕉，同时抚摸着${hisA}柔软的大肚子。`);
								break;
							case "gender radicalist":
								r.push(`${heA} 被描绘成背对着你，挑逗地回头越过 ${hisA} 的肩膀，并展示`);
								if (V.arcologies[0].FSGenderRadicalistLawFuta === 1) {
									r.push(`${hisA} 的臀部。一对睾丸挂在 ${hisA} 紧绷的阴道下方。`);
								} else if (V.arcologies[0].FSGenderRadicalistLawFuta === 2) {
									r.push(`${hisA} 的肛门。一对沉重的睾丸从 ${hisA} 的阴囊下垂下来。`);
								} else if (V.arcologies[0].FSGenderRadicalistLawFuta === 3) {
									r.push(`${hisA} gigantic ass.`);
								} else if (V.arcologies[0].FSGenderRadicalistLawFuta === 4) {
									r.push(`${hisA} 的肛门。一对小小的睾丸从 ${hisA} 的阴囊下垂下来。`);
								} else {
									r.push(`${hisA} 后面。`);
								}
								break;
							case "gender fundamentalist":
								r.push(`${heA}被描绘成一只手放在${hisA}柔软的乳房上，另一只手沿着${hisA}生育能力的臀部曲线滑动。`);
								break;
							case "asset expansionist":
								r.push(`${heA}的插画中抱着${hisA}自己的那对火炮；${hisA}巨大的胸部被绘制得像原子弹。`);
								break;
							case "transformation fetishist":
								r.push(`${heA}被描绘成摆出姿势，一只手臂托着${hisA}巨大的胸部假体。`);
								break;
							case "pastoralist":
								r.push(`${heA}被描绘成摆出性感的姿势，双手试图缓解 ${hisA}四对充满乳汁的乳房的压力。`);
								break;
							case "maturity preferentialist":
								r.push(`${heA}摆出的姿势，跟60年代画报女郎日历上的照片差不多。`);
								break;
							case "youth preferentialist":
								r.push(`${heA} 被描绘成摆着当红偶像最新视频里的姿势。`);
								break;
							case "slimness enthusiast":
								r.push(`${heA}被描绘成摆出性感姿势，同时用${hisA}的手抚过${hisA}`);
								if (V.arcologies[0].FSSlimnessEnthusiastLaw === 1) {
									r.push(`flat chest.`);
								} else {
									r.push(`slim assets.`);
								}
								break;
							case "body purist":
								r.push(`${heA}被描绘成摆出性感的姿势，展现出每一处无瑕的`);
								if (V.showInches === 2) {
									r.push(`inch`);
								} else {
									r.push(`centimeter`);
								}
								r.push(`of ${hisA} 身体。`);
								break;
							case "intellectual dependency":
								r.push(`画面中 ${heA} 骑着一枚导弹，既是字面意义也是性意味上的。`);
								break;
							case "slave professionalism":
								r.push(`${heA} 被描绘成亲手摆弄巡航导弹，准备让它发射。`);
								break;
							case "petite admiration":
								r.push(`${heA} 被描绘成摆出姿势，拿着一把和 ${heA} 一样大的步枪。`);
								break;
							case "statuesque glorification":
								r.push(`${heA}被描绘成摆出性感姿势。${HeA}特意充分利用了盔甲的全部高度。`);
								break;
							default:
								r.push(`${heA}像经典杂志跨页女郎${girlA}那样摆着姿势。`);
						}
						break;
					case "imp":
						r.push(`一张 ${himselfA} 的海报印在它的装甲上：${heA} 被描绘成骑在三叉戟上；阴道分泌物沿着它的躯干流下。`);
						break;
					case "witch":
						r.push(`装甲板上贴着${himselfA}的性感海报：画中${heA}跨骑着扫帚，眨着眼。`);
						break;
					case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
						r.push(`在它的装甲板上贴着 ${himselfA} 的艳照：你完全不知道该怎么理解。不管它是什么，它一端吞噬你的敌人，另一端则产出合格的奴隶。`);
						break;
					case "schoolgirl":
						r.push(`在装甲板上贴着一张${himselfA}的写真画：${heA}被描绘成踮着脚尖、背过身去，${hisA}校${girlA}短裙向上卷起，露出${hisA}的臀部。`);
						break;
					default:
						r.push(`${hisA}自己的符号于其徽记。`);
				}
			}
		}
		return r.join(" ");
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function paragraph3() {
		const frag = new DocumentFragment();
		const r = [];

		r.push(printTrinkets());

		if (!onBedRest(V.PC)) {
			r.push(`你的桌上放着一面小镜子，正对着你。`);
			r.push(`一名 ${V.PC.visualAge} 岁，${V.PC.faceShape}`);
			if (V.PC.markings === "freckles") {
				r.push(`${r.pop()}, freckled`);
			} else if (V.PC.markings === "heavily freckled") {
				r.push(`${r.pop()}，密布雀斑`);
			}
			r.push(`脸回望着你。`);
			if (V.playerAging !== 0 && V.PC.birthWeek === 51) {
				r.push(`你下周将调教${V.PC.actualAge + 1}。`);
			}

			r.push(App.Desc.Player.officeBoobs(), App.Desc.Player.officeBelly(), App.Desc.Player.officeCrotch(), App.Desc.Player.officeButt());
		}

		App.Events.addNode(frag, r);
		return frag;
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function printTrinkets() {
		const frag = new DocumentFragment();

		frag.append(
			`${onBedRest(V.PC) ? "on the wall" : "behind your desk"}有一个展示柜，里面`,
			App.UI.DOM.linkReplace(`${num(V.trinkets.size)} 物品`, trinkets()), // TODO: this doesn't take slave trinkets into account
			` in it.`,
		);

		return frag;

		/** @returns {DocumentFragment} */
		function trinkets() {
			const frag = new DocumentFragment();

			/** @type {Array<string|HTMLElement>} */
			let trinketElements = [];
			let plurals = false;

			for (const [trinketDesc, value] of V.trinkets) {
				if (!value.slaveTrinket) {
					trinketElements.push(capFirstChar(trinketDesc));
				} else {
					trinketElements.push(trinketPluralReplacer(trinketDesc, value.data));
					plurals = true;
				}
			}
			trinketElements.sort((a, b) => a > b ? 1 : -1);

			if (trinketElements.length === 1) {
				if (V.trinkets.size === 1) {
					frag.append(`a single item:`);
				} else {
					frag.append(`:`);
				}
			} else if (trinketElements.length === 2 && plurals === false) {
				frag.append(`a couple of items:`);
			}
			const list = App.UI.DOM.appendNewElement("ul", frag);

			list.style.textIndent = "0";
			trinketElements.forEach(ts => App.UI.DOM.appendNewElement("li", list, ts));

			return frag;
		}
	}

	/**
	 *
	 * @param {string} desc
	 * @param {Set<FC.SlaveTrinketData>} value
	 * @returns {HTMLElement}
	 */
	function trinketPluralReplacer(desc, value) {
		const his = (value.atIndex(0).id && getSlave(value.atIndex(0).id) ? getPronouns(getSlave(value.atIndex(0).id)).possessive : "their");
		const he = (value.atIndex(0).id && getSlave(value.atIndex(0).id) ? getPronouns(getSlave(value.atIndex(0).id)).pronoun : "they");
		const el = document.createElement("span");
		switch (desc) {
			case "best in show balls":
				if (value.size === 1) {
					App.Events.addNode(el, [`最佳展示奖丝带，授予`, slaveSentence(value), `for ${his} balls`]);
				} else {
					App.Events.addNode(el, [`Best in show ribbons awarded to`, slaveSentence(value), `for their balls`]);
				}
				return el;
			case "best in show milk cow":
				if (value.size === 1) {
					App.Events.addNode(el, [`最佳展示奖丝带，授予`, slaveSentence(value), `as a milk cow`]);
				} else {
					App.Events.addNode(el, [`Best in show ribbons awarded to`, slaveSentence(value), `as milk cows`]);
				}
				return el;
			case "best in show breeder":
				if (value.size === 1) {
					App.Events.addNode(el, [`最佳展示奖丝带，授予`, slaveSentence(value), `as a breeder`]);
				} else {
					App.Events.addNode(el, [`Best in show ribbons awarded to`, slaveSentence(value), `as breeders`]);
				}
				return el;
			case "famous courtesan":
				if (value.size === 1) {
					App.Events.addNode(el, [`A framed article written about`, slaveSentence(value), `when ${he} debuted as a famous courtesan`]);
				} else {
					App.Events.addNode(el, [`Framed articles written about`, slaveSentence(value), `when they debuted as famous courtesans`]);
				}
				return el;
			case "famous whore":
				if (value.size === 1) {
					App.Events.addNode(el, [`A framed pornographic advertisement for`, slaveSentence(value), `from the week ${he} became a famous whore`]);
				} else {
					App.Events.addNode(el, [`Framed pornographic advertisements from`, slaveSentence(value), `来自她们成为著名妓女的那几周`]);
				}
				return el;
			case "catgirl icon":
				if (value.size === 1) {
					App.Events.addNode(el, [`A gorgeous quasi-religious icon made by`, slaveSentence(value), `showing you creating the catgirl race`]);
				} else {
					App.Events.addNode(el, [`Gorgeous quasi-religious icons made by`, slaveSentence(value), `showing you creating the catgirl race`]);
				}
				return el;
			case "cat clay sculpture":
				if (value.size === 1) {
					App.Events.addNode(el, [`一件小巧精致的黏土雕塑，制作者为`, slaveSentence(value), `描绘了你被快乐的猫娘奴隶们环绕的场景`]);
				} else {
					App.Events.addNode(el, [`Small, elegant clay sculptures made by`, slaveSentence(value), `描绘了你被快乐的猫娘奴隶们环绕的场景`]);
				}
				return el;
			case "cat drawing":
				if (value.size === 1) {
					App.Events.addNode(el, [`A pretty drawing of you and`, slaveSentence(value), `cuddling together peacefully`]);
				} else {
					App.Events.addNode(el, [`Pretty drawings of you and`, slaveSentence(value), `cuddling together peacefully`]);
				}
				return el;
			case "cat crayon":
				if (value.size === 1) {
					App.Events.addNode(el, [`一颗红色手工纸爱心，上面有用蜡笔粗略画出的你和`, slaveSentence(value), `holding hands above text reading "I LUV U ${V.PC.title !== 0 ? `MASTER` : `MISTRESS`}"`]);
				} else {
					App.Events.addNode(el, [`红色手工纸心形，上面有粗糙的蜡笔小人，画的是你和`, slaveSentence(value), `holding hands above text reading "I LUV U ${V.PC.title !== 0 ? `MASTER` : `MISTRESS`}"`]);
				}
				return el;
			case "a cloth napkin":
				if (value.size === 1) {
					App.Events.addNode(el, [`一块被巧妙折叠成……形状的布餐巾`, value.atIndex(0).napkinShape, `given to you by`, slaveSentence(value)]);
				} else {
					const r = [];
					// Napkins are weird; we need to sort by two properties: napkinShape and the slave. First, set up a map of the types of napkins, and attach the appropriate slaves to them by value:
					const napkinMap = new Map([]);
					for (const slave of value) {
						if (!napkinMap.get(slave.napkinShape)) {
							napkinMap.set(slave.napkinShape, []);
						}
						napkinMap.get(slave.napkinShape).push(slave);
					}
					r.push(`Cloth napkins skillfully folded into ${napkinMap.size === 1 ? "a single shape" : "various shapes"} by your slaves.`);
					// Make a fragment for each napkin type that we have, including the slaves that made that type
					for (const [shape, slaves] of napkinMap) {
						r.push(App.UI.DOM.combineNodes(slaveSentence(slaves), ` ${slaves.length === 1 ? "" : "each "}made ${shape}.`,));
					}
					App.Events.addNode(el, r);
				}
				return el;
			case "a framed shot from porn starring":
				if (value.size === 1) {
					App.Events.addNode(el, [`A framed shot from porn starring`, slaveSentence(value), `, ${value.atIndex(0).extra}`]);
				} else {
					const r = [];
					const sl = [];
					r.push(`Framed shots from porn starring`);
					for (const slave of value) {
						sl.push(App.UI.DOM.combineNodes(slaveName(slave), ` (${slave.extra})`));
					}
					r.push(App.UI.DOM.combineNodes(App.UI.DOM.toSentence(sl), `.`));
					App.Events.addNode(el, r);
				}
				return el;
			case "a poster for the movie that was made about the love between one of your mercenaries and":
				el.append("一部关于你的一名雇佣兵与……之间爱情的电影的海报 ", slaveSentence(value), ".");
				return el;
			// should never have plurals
			case "a collection of diplomas from expensive schools":
			case "a framed low denomination piece of paper money from your native country":
			case "a battered old assault rifle":
			case "a framed picture of a slave with her sale price scrawled across the bottom":
			case "an artist's impression of an early arcology design":
			case "a framed copy of the first news story featuring yourself":
			case "a miniature model of your first arcology":
			case "a copy of the first porno you starred in":
			case "a framed picture of your late Master":
			case "your favorite handgun, whose sight has instilled fear in many":
			case "a news clipping of your first successful live hack":
			case "一件带有自由之女标志的损坏的携板背心":
			case "一面自由之女的旗帜，曾悬挂在你生态建筑内他们的前沿指挥所中":
			case "a Daughters of Liberty brassard":
			case "a shot-torn flag of the failed nation whose militants attacked the Free City":
				return App.UI.DOM.makeElement("span", capFirstChar(desc));
			// manual replacement
			case "a thank-you note from a MILF tourist whom you made feel welcome in the arcology":
				return App.UI.DOM.makeElement("span", "几封来自MILF游客的感谢信，你让他们在生态建筑中感到宾至如归");
			// replacement by groups
			default:
				if (desc.endsWith("citizen")) { // will not reduce spam from different future societies
					desc = desc.replace("message", "messages");
					desc = desc.replace("from a", "from");
					desc = desc.replace("a ", "several ");
					desc = desc.replace("citizen", "citizens");
					desc = desc.replace("number", "numbers");
					desc = desc.replace("test", "tests");
				} else if (desc.endsWith("acquaintance")) {
					desc = desc.replace("note", "notes");
					desc = desc.replace("from a", "from");
					desc = desc.replace("a ", "several ");
					desc = desc.replace("owner", "owners");
				}
				return App.UI.DOM.makeElement("span", capFirstChar(desc));
		}

		/**
		 * @param {FC.SlaveTrinketData} obj
		 * @returns {string|HTMLElement}
		 */
		function slaveName(obj) {
			if (obj.id && getSlave(obj.id)) {
				return App.UI.DOM.link(
					getSlave(obj.id).slaveName,
					() => {
						V.temp.AS = obj.id;
					},
					[],
					"Slave Interact"
				);
			} else {
				return obj.name;
			}
		}

		/**
		 * @param {Set<FC.SlaveTrinketData>} slaveArray
		 * @returns {DocumentFragment}
		 */
		function slaveSentence(slaveArray) {
			return App.UI.DOM.toSentence(Array.from(slaveArray).map(s => slaveName(s)));
		}
	}
};
