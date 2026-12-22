/**
 * @param {FC.GingeredSlave} slave
 * @param {FC.Desc.LongSlaveOptions} params
 * @returns {DocumentFragment}
 */
App.Desc.longSlave = function(slave, {descType, market = 0, marketText, noArt, links} = {}) {
	const {
		He, His, him, he, his
	} = getPronouns(slave);
	let el = new DocumentFragment();
	let span;
	let r = new SpacedTextAccumulator();
	SlaveStatClamp(slave);

	descType = descType || (market ? DescType.MARKET : DescType.NORMAL);

	if (!noArt) {
		if (!V.seeCustomImagesOnly || V.seeCustomImagesOnly && slave.custom.image && slave.custom.image.filename !== "") {
			App.Events.drawEventArt(el, slave);
		}
	}


	// Name
	r.push(App.UI.DOM.makeElement("span", `${SlaveFullName(slave)}`, ["slave", "name", "simple"]));

	// Label
	if (slave.custom.label && !V.slaveInteractHideLabels) {
		r.push(App.UI.DOM.combineNodes("(",
			App.UI.DOM.makeElement('span', slave.custom.label, "custom-label"),
			")"));
	}

	if (market && market !== "starting") {
		if (applyLawCheck(market)) {
			r.push(`已通过检查，可以在你的生态建筑中出售。`);
		} else {
			r.push(`正待出售，可供查看。`);
		}
		if (marketText) {
			r.push(marketText);
		}
		r.push(reportGingering(slave));
		r.toParagraph();

		r.push(App.UI.DOM.makeElement("span", `${slave.slaveName}`, "name"));
	}

	r.push(`是`);
	// Devotion
	span = document.createElement('span');

	if (slave.devotion < -95) {
		
		span.className = "虔诚 恶毒";
		span.textContent = "满怀憎恨，";
	} else if (slave.devotion < -50) {
		
		span.className = "虔诚 恶毒";
		span.textContent = "憎恶，";
	} else if (slave.devotion < -20) {
		
		span.className = "虔诚 抗性";
		span.textContent = "抗拒，";
	} else if (slave.devotion <= 20) {
		
		span.className = "虔诚 �模棱两可";
		span.textContent = "犹豫，";
	} else if (slave.devotion <= 50) {
		
		span.className = "虔诚 接受";
		span.textContent = "接受，";
	} else if (slave.devotion <= 95) {
		
		span.className = "虔诚 忠诚";
		span.textContent = "忠诚，";
	} else {
		
		span.className = "虔诚 顶礼膜拜";
		span.textContent = "虔诚敬爱，";
	}
	r.push(span);

	// Trust
	span = document.createElement('span');
	if (slave.trust < -95) {
		span.className = "信任 恐惧至极";
		span.textContent = "彻底恐惧";
	} else if (slave.trust < -50) {
		span.className = "信任 恐惧至极";
		span.textContent = "惊恐";
	} else if (slave.trust < -20) {
		span.className = "信任 害怕";
		span.textContent = "害怕";
	} else if (slave.trust < 20) {
		span.className = "信任 担忧";
		span.textContent = "担忧";
	} else if (slave.trust <= 50) {
		if (slave.devotion < -20) {
			span.className = "叛逆 谨慎";
			span.textContent = "谨慎";
		} else {
			span.className = "信任 谨慎";
			span.textContent = "谨慎";
		}
	} else if (slave.trust < 95) {
		if (slave.devotion < -20) {
			span.className = "叛逆 大胆";
			span.textContent = "大胆";
		} else {
			span.className = "信任 信任";
			span.textContent = "信任";
		}
	} else {
		if (slave.devotion < -20) {
			span.className = "叛逆 全面";
			span.textContent = "叛逆";
		} else {
			span.className = "信任 专业信任";
			span.textContent = "极度信任";
		}
	}
	r.push(span);

	// Slave's Title, ex:"怀孕的、大屁股、巨乳、乳汁充盈的沙漏身材母体"
	r.push(App.UI.DOM.makeElement("span", `${SlaveTitle(slave)}.`, ["si-slave-title"]));

	// ID
	if (V.debugMode || V.cheatMode) {
		r.push(`${His} ID 是 ${slave.ID}.`);
	}

	// Indenture
	if (slave.indenture > -1) {
		r.push(`${His}`);
		if (slave.indentureRestrictions > 1) {
			r.push(`restrictive`);
		} else if (slave.indentureRestrictions > 0) {
			r.push(`protective`);
		} else {
			r.push(`unrestricted`);
		}
		r.push(`indenture`);
		if (slave.indenture > 1) {
			r.push(`还有 ${slave.indenture} 周时间运行。`);
		} else if (slave.indenture > 0) {
			r.push(`下周将到期。`);
		} else {
			r.push(`本周将到期。`);
		}
	}

	r.push(...App.Desc.sceneIntro(slave, descType, links));
	r.push(App.Desc.name(slave));
	r.push(App.Desc.ageAndHealth(slave));

	const clinicNameCaps = capFirstChar(V.clinicName) === "The Clinic" ? "诊所" : capFirstChar(V.clinicName);
	if (descType !== DescType.MARKET) {
		if (V.clinic !== 0 && V.clinicUpgradeScanner === 1) {
			if (slave.chem > 15) {
				r.push(`${clinicNameCaps}'的扫描仪会评估长期致癌物积累，在 ${his}身体在`,
					App.UI.DOM.makeElement("span", `${Math.ceil(slave.chem / 10)}.`, "cyan"));
			} else {
				r.push(`${clinicNameCaps}'的扫描仪确认...${he} 长期健康状况前景良好。`);
			}
		}

		r.push(App.Desc.geneticQuirkAssessment(slave));
	}

	r.push(App.Desc.mind(slave, descType));

	if (descType === DescType.NORMAL) {
		if (canSee(slave)) {
			if (slave.attrKnown === 1) {
				if ((slave.assignment !== Job.DAIRY) || (V.dairyRestraintsSetting > 1)) {
					if ((slave.attrXX > 85) && (V.PC.boobs >= 400)) {
						r.push(`${His}对女性的吸引力显而易见：${he} 似乎总是忍不住盯着你的胸部看。`);
					} else if ((slave.attrXY > 85) && (V.PC.dick !== 0)) {
						r.push(`${His}对男性的吸引力显而易见：${he} 似乎总是忍不住往下瞟你的裆部。`);
					} else if ((slave.attrXY > 85) && V.PC.title === 1 && (V.PC.boobs < 300)) {
						r.push(`${His}对男性的吸引力显而易见：${he} 似乎总是忍不住打量你宽阔的胸膛。`);
					}
				}
			}
		}
	}

	r.push(App.Desc.family(slave, links));

	r.push(...App.Desc.relationRival(slave, links));

	if (slave.bodySwap > 0) {
		if (slave.origBodyOwner !== "") {
			r.push(`${He}目前拥有 ${slave.origBodyOwner}'的身体。`);
		}
		if (slave.fetish !== Fetish.MINDBROKEN && slave.fuckdoll === 0 && slave.origBodyOwnerID > 0) {
			const owner = getSlave(slave.origBodyOwnerID);
			if (owner !== undefined) {
				r.push(`${He} 完全知道`,
					links ? App.UI.DOM.referenceSlaveWithPreview(owner, SlaveFullName(owner)) : SlaveFullName(owner), `\n\t\t\t\t\t正处于 ${his} 年老的躯体中。`);
			}
		}
	}

	r.toParagraph();

	if (descType !== DescType.MARKET || market === "starting" || market === "special") {
		let origin = originCn(slave.origin);
		if (origin === "$auto") {
			origin = App.StartingGirls.playerOrigin(slave).preview;
		}
		if (origin !== "") {
			r.push(pronounsForSlaveProp(slave, origin));
		}
	}

	r.push(App.Desc.career(slave));

	r.push(App.Desc.prestige(slave));

	r.push(App.Desc.skills(slave));

	if (slave.custom.desc !== "" && slave.custom.desc) {
		r.push(pronounsForSlaveProp(slave, legacyCn(slave.custom.desc)));
	}

	if (V.arcologies[0].FSGenderFundamentalistLawBeauty + V.arcologies[0].FSGenderRadicalistLawBeauty > 0) {
		if (genderLawPass(slave) === 1) {
			r.push(`${His} 身体是时尚女性理想身材的完美典范。`);
		}
	} else if (V.arcologies[0].FSSlimnessEnthusiastLaw === 1) {
		if (slimLawPass(slave) === 1) {
			r.push(`${His} 身体是时尚理想扁平身材的完美范例。`);
		}
	} else if (V.arcologies[0].FSHedonisticDecadenceLaw2 === 1) {
		if (slave.boobs >= 2000 && slave.butt >= 5 && slave.weight > 95) {
			r.push(`${His} 身体是时尚丰满身材的完美典范。`);
		}
	}

	if (V.arcologies[0].FSRestartSMR > 0 && V.arcologies[0].FSRestart > 80 && (slave.dick === 0) && (slave.balls === 0) && (slave.ovaries === 0) && (slave.mpreg === 0) && (slave.vagina < 0)) {
		r.push(`${His} 身体是一个已经接受了……的次等人的完美范例 ${his}在社会中的位置。`);
	}

	if (V.arcologies[0].FSIntellectualDependencyLawBeauty === 1) {
		r.push(`${He} 目前的评级是`);
		switch (Math.clamp(bimboScore(slave), 0, 6)) {
			case 6:
				r.push(`S 级`);
				break;
			case 5:
				r.push(`A 级`);
				break;
			case 4:
				r.push(`a B-class`);
				break;
			case 3:
				r.push(`a C-class`);
				break;
			case 2:
				r.push(`a D-class`);
				break;
			case 1:
				r.push(`一个E级`);
				break;
			default:
				r.push(`一个F级`);
		}
		r.push(`受社会潮流影响的萌妹。`);
	}

	/* Needs contemplation. Slightly redundant with descriptionsWidgets.
	if(slave.visualAge === V.idealAge) {
		if(slave.actualAge === V.idealAge) {
			r.push(`${He} is ${slave.actualAge},`);
		} else {
			r.push(`${He}似乎是${slave.visualAge}，`);
		}
		if(V.idealAge === 18) {
			r.push(`而且由于旧世界的传统，许多人仍然觉得这个年龄格外有吸引力。`);
		} else {
			r.push(`而且方舟城里的许多人都觉得这个年龄格外有吸引力。`);
		}
	} else if (slave.visualAge !== slave.actualAge && slave.visualAge === V.idealAge - 1) {
		r.push(`${He}看起来是${slave.visualAge}，这几乎堪称理想，但由于${he}实际上是${slave.actualAge}，这有时会让人对社会应当对${him}抱有多大热情感到困惑。`);
	} else if(slave.visualAge === V.idealAge - 1) {
		if(slave.actualAge === V.idealAge - 1) {
			r.push(`${He} is ${slave.actualAge},`);
		} else {
			r.push(`${He}似乎是${slave.visualAge}，`);
		}
		if(V.idealAge === 18) {
			r.push(`而且由于旧世界的传统，许多人已经满怀期待地盼望着${his}的生日。`);
		} else {
			r.push(`而且方舟城里的许多人已经满怀期待地盼望着${his}的生日。`);
		}
	} else if(slave.actualAge === V.idealAge && slave.visualAge !== V.idealAge) {
		r.push(`${He}是${slave.actualAge}，方舟城里的许多人都觉得这一点很吸引人`);
		if(V.idealAge === 18) {
			r.push(`由于旧世界传统，`);
		}
		r.push(`但由于${his}看起来是${slave.visualAge}，人们对${him}的热情就低于原本可能达到的程度。`);
	}
	*/

	if (V.showScores !== 0) {
		r.push(`目前，${he}拥有一个`);

		// Beauty
		r.push(App.UI.DOM.makeElement("span", `吸引力评分`, ["pink", "bold"]));
		r.push(App.UI.DOM.makeElement("span", `的`, ["pink"]));
		r.push(BeautyTooltip(slave), `，以及`);

		// FResult
		r.push(App.UI.DOM.makeElement("span", `性评分`, ["lightcoral", "bold"]));
		r.push(App.UI.DOM.makeElement("span", `的`, ["lightcoral"]));
		r.push(App.UI.DOM.combineNodes(FResultTooltip(slave), App.UI.DOM.makeElement("span", `.`, ["lightcoral"])));

		if (slave.assignment === Job.BODYGUARD || V.cheatMode || V.debugMode) {
			r.push(`${His}的致命性是`, App.UI.DOM.combineNodes(DeadlinessTooltip(slave), "."));
		}
	}

	r.toParagraph();

	r.push(App.Desc.limbs(slave));

	if (V.showClothing === 1 && descType !== DescType.MARKET) {
		r.push(App.Desc.clothing(slave));
		r.push(App.Desc.armwear(slave));

		if (V.showBodyMods === 1) {
			r.push(App.Desc.clothingCorset(slave));
		}

		r.push(`${He}`);
	} else {
		r.push(`${slave.slaveName}`);
	}

	r.push(App.Desc.dimensions(slave));
	r.push(App.Desc.bodyguard(slave));

	if ((slave.counter.pitWins + slave.counter.pitLosses) > 0) {
		const wins = slave.counter.pitWins;
		const losses = slave.counter.pitLosses;

		r.push(`${He}参与了${numberWithPluralOne(wins + losses, "pit fight")}，`);
		if (wins > 0) {
			if (losses > 0) {
				r.push(`与 ${numberWithPluralOne(wins, "win")} 和 ${numberWithPluralOne(losses, "loss", "losses")} 一起。`);
			} else {
				if (wins > 2) {
					r.push(`全部`);
				} else if (wins > 1) {
					r.push(`两者都`);
				} // omit for wins === 1
				r.push(`其中 ${he} 赢得了。`);
			}
		} else {
			if (losses > 2) {
				r.push(`全部`);
			} else if (losses > 1) {
				r.push(`两者都`);
			} // omit for losses === 1
			r.push(`其中 ${he} 输掉了。`);
		}
	}

	if (slave.counter.pitKills > 0) {
		r.push(`已有${slave.counter.pitKills}名奴隶在坑斗中死于${his}之手。`);
	}

	r.push(App.Desc.piercing(slave, "corset"));
	r.push(App.Desc.pregnancy(slave, descType));
	r.push(App.Desc.legs(slave));
	r.push(App.Desc.mods(slave, "thigh"));
	r.push(App.Desc.mods(slave, "calf"));
	r.push(App.Desc.mods(slave, "ankle"));
	r.push(App.Desc.mods(slave, "foot"));
	r.push(App.Desc.heels(slave, descType));
	r.push(App.Desc.skin(slave, descType));

	if (descType !== DescType.MARKET || market === "starting") {
		r.push(App.Desc.accent(slave));
	}

	let scarCounter = 0;
	const scars = App.Medicine.Modification.scarRecord(slave);
	for (let scarName in scars) {
		if (slave.ID === V.BodyguardID && scarCounter > 1) {
			r.push(`${His}道伤疤让${him}看起来比${he}实际上更加凶恶。`);
			break;
		} else if ((slave.ID === V.BodyguardID) && scars[scarName].menacing > 0) {
			r.push(`${His}道骇人的伤疤让${him}看起来十分可怕。`);
			break;
		} else if ((slave.ID === V.WardenessID) && scarCounter > 1) {
			r.push(`${His}道伤疤让${him}看起来像是${he}出现在了正确的位置。`);
			break;
		}
		scarCounter++;
	}

	if (slave.fuckdoll === 0) {
		if (slave.markings === "birthmark" && slave.prestige === 0 && slave.porn.prestige < 2) {
			const birthmarkSpan = App.UI.DOM.makeElement("span", `一大块肝色胎记，`);
			birthmarkSpan.classList.add("red");
			r.push(`${He}有`, birthmarkSpan, `削弱了 ${his} 的美丽。`);
		}
		if (slave.skin === "sun tanned") {
			if ((slave.rules.release.slaves === 1) || App.Utils.hasFamilySex(slave)) {
				if (slave.fetishStrength > 60 && slave.fetishKnown === 1) {
					r.push(`${His} 的晒痕略不均匀，因为 ${he} 喜欢`);
					if (slave.fetish === "buttslut") {
						r.push(`让其他晒黑的奴隶与之共用美黑床 ${him} 所以他们可以肛交 ${him}而 ${he}色。`);
					} else if (slave.fetish === "cumslut") {
						r.push(`让其他晒黑的奴隶与之共用美黑床 ${him} 所以他们可以得到口交 ${him}而 ${he}色。`);
					} else if (slave.fetish === "sadist") {
						r.push(`强迫低等奴隶与之一起进入美黑床 ${him} so ${he} 可以在...的时候肛交他们 ${he}色。`);
					} else if (slave.fetish === "dom") {
						r.push(`带其他奴隶与之一起进入美黑床 ${him} so ${he} 可以在...的时候性交他们 ${he}色。`);
					} else if ((slave.fetish === "masochist") || (slave.fetish === Fetish.SUBMISSIVE)) {
						r.push(`让其他奴隶与之一起进入美黑床 ${him} 所以他们可以性交 ${him}而 ${he}色。`);
					} else if (slave.fetish === "boobs") {
						r.push(`带其他奴隶与之一起进入美黑床 ${him} so ${he} 可以在...的时候乳头交他们 ${he}色。`);
					} else if ((slave.fetish === "pregnancy") && (jsRandom(0, 99) < V.seeDicks)) {
						r.push(`让有阴茎的奴隶与之一起进入美黑床 ${him} 所以他们可以在...的时候内射 ${him}而 ${he}色。`);
					} else {
						r.push(`带其他奴隶与之一起进入美黑床 ${him} 为了在...的时候发生性关系 ${he}色。`);
					}
				}
			}
		}

		// Describe any brands that are not directly addressed elsewhere in longSlave
		r.push(App.Desc.mods(slave, "extra"));
	}

	if (V.showClothing === 1 && descType !== DescType.MARKET) {
		r.push(App.Desc.ears(slave));
		r.push(App.Desc.upperFace(slave));
		r.push(App.Desc.hair(slave));
	} else {
		r.push(`${His} 的头发是`);
		if (slave.hColor !== slave.eyebrowHColor) {
			r.push(`${hairColorCn(slave.hColor)}，有着 ${slave.eyebrowHColor} 的眉毛。`);
		} else {
			r.push(`${hairColorCn(slave.hColor)}.`);
		}
	}

	if (slave.fuckdoll === 0) {
		if (App.Data.misc.redheadColors.includes(slave.hColor)) {
			if (slave.hLength >= 10) {
				if (slave.markings === "freckles" || slave.markings === "heavily freckled") {
					if (App.Medicine.Modification.naturalSkins.includes(slave.skin) && skinToneLevel(slave.skin).isBetween(5, 10)) {
						r.push(`它和 ${his} 的 ${slave.skin} 肤色及雀斑完美相配。`);
					}
				}
			}
		}

		r.push(App.Desc.armpitHair(slave));
	}

	if (slave.voice === 0) {
		r.push(`${He} is`, App.UI.DOM.makeElement('span', "完全沉默，", "pink"));
		r.push(`这是可以理解的，因为${he}的`, App.UI.DOM.makeElement("span", "失声。", "red"));
	} else if (slave.lips > 95) {
		r.push(`${He} is`, App.UI.DOM.makeElement('span', "近乎失声，", "pink"));
		r.push(`因为 ${his} 的嘴唇太大，${he} 已经无法清楚地说话了。${He} 仍然可以`);
		if (slave.devotion > 50) {
			r.push(`moan`);
		} else if (slave.devotion > 20) {
			r.push(`whimper`);
		} else {
			r.push(`scream`);
		}
		r.push(`通过他们，尽管如此。`);
	}

	if (V.showBodyMods === 1) {
		if (slave.fuckdoll > 0) {
			if (slave.piercing.ear.weight + slave.piercing.eyebrow.weight + slave.piercing.nose.weight > 0) {
				r.push(`的穿刺在 ${his} 头部被撞穿 ${his} 服装，帮助将材料固定到 ${his} 头部。`);
			}
		} else {
			r.push(App.Desc.mods(slave, "ear"));
			r.push(App.Desc.mods(slave, "nose"));
			r.push(App.Desc.mods(slave, "eyebrow"));
			r.push(App.Desc.mods(slave, "cheek"));
			r.push(App.Desc.mods(slave, "neck"));
			if (slave.custom.tattoo !== "" && slave.custom.tattoo) {
				r.push(pronounsForSlaveProp(slave, legacyCn(slave.custom.tattoo)));
			}
		}
	}

	r.push(App.Desc.horns(slave));
	r.push(App.Desc.face(slave));
	r.push(App.Desc.mouth(slave));

	if (V.showClothing === 1 && descType !== DescType.MARKET) {
		if (slave.fuckdoll === 0) {
			r.push(App.Desc.collar(slave));
			r.push(App.Desc.faceAccessory(slave));
			r.push(App.Desc.mouthAccessory(slave));
			if (slave.relationship > 4) {
				if (hasAnyArms(slave)) {
					if (!hasLeftArm(slave)) {
						r.push(`${He} 的右手小指上戴着一枚朴素的金戒指。`);
					} else {
						r.push(`${He} 的左手小指上戴着一枚朴素的金戒指。`);
					}
				} else {
					r.push(`${He} 脖子上用链子挂着一条简单的金戒指 ${his}脖子上。`);
				}
			} else if (slave.relationship === -3) {
				if (hasAnyArms(slave)) {
					if (!hasLeftArm(slave)) {
						r.push(`${He} 的右手小指上戴着一个简朴的钢环。`);
					} else {
						r.push(`${He} 的左手小指上戴着一个简朴的钢环。`);
					}
				} else {
					r.push(`${He} 一条绳子上套着一个简朴的钢环，环绕在 ${his}脖子上。`);
				}
			}
		}
	}

	if (slave.fuckdoll === 0) {
		r.push(App.Desc.nails(slave));
	}
	r.push(App.Desc.mods(slave, "back"));
	r.push(App.Desc.mods(slave, "shoulder"));
	r.push(App.Desc.mods(slave, "上臂"));
	r.push(App.Desc.mods(slave, "下臂"));
	r.push(App.Desc.mods(slave, "hand"));
	r.push(App.Desc.mods(slave, "wrist"));

	if (slave.fuckdoll === 0) {
		if (slave.minorInjury !== 0) {
			if (slave.minorInjury !== "sore ass") {
				r.push(`${He}穿着一件`);
				span = document.createElement('span');
				span.className = "red";
				span.textContent = `${slave.minorInjury},`;
				r.push(span);
				r.push(`被化妆品遮盖着。`);
			}
		}
	}
	if (slave.health.illness > 0) {
		if (slave.fuckdoll === 0) {
			r.push(`${He}`);
		} else {
			r.push(`${His}的西装表示${he}`);
		}
		span = document.createElement('span');
		if (slave.health.illness === 1) {
			if (slave.fuckdoll === 0) {
				r.push(`是`);
				span.className = "red";
				span.textContent = `感觉身体不适。`;
				r.push(span);
			} else {
				r.push(`has`);
				span.className = "red";
				span.textContent = `生病了。`;
				r.push(span);
			}
		} else if (slave.health.illness === 2) {
			r.push(`是`);
			span.className = "red";
			span.textContent = `有些不适。`;
			r.push(span);
		} else if (slave.health.illness === 3) {
			r.push(`是`);
			span.className = "red";
			span.textContent = `sick.`;
			r.push(span);
		} else if (slave.health.illness === 4) {
			r.push(`是`);
			span.className = "red";
			span.textContent = `病得很重。`;
			r.push(span);
		} else if (slave.health.illness === 5) {
			r.push(`是`);
			span.className = "red";
			span.textContent = `病得非常严重。`;
			r.push(span);
		}
	}

	r.toParagraph();
	// Calling all boob widgets
	r.push(App.Desc.boobs(slave, descType));
	r.push(App.Desc.boobsShape(slave));
	r.push(App.Desc.boobsExtra(slave, descType));
	r.push(App.Desc.mods(slave, "chest"));
	r.push(App.Desc.mods(slave, "breast"));
	r.push(App.Desc.shoulders(slave));
	if (slave.appendages !== "none" || slave.wingsShape !== "none") {
		r.push(App.Desc.upperBack(slave));
	}
	r.push(App.Desc.nipples(slave, descType));
	r.push(App.Desc.mods(slave, "nipple"));
	r.push(App.Desc.areola(slave, descType));
	r.push(App.Desc.mods(slave, "areolae"));
	r.push(App.Desc.belly(slave, descType));
	r.push(App.Desc.mods(slave, "belly"));
	r.push(App.Desc.butt(slave, descType));

	r.toParagraph();

	r.push(App.Desc.crotch(slave, descType));
	r.push(App.Desc.dick(slave, descType));
	r.push(App.Desc.vagina(slave));
	r.push(App.Desc.anus(slave, descType));

	r.toParagraph();

	if (slave.fuckdoll === 0) {
		r.push(App.Desc.drugs(slave));
		r.toParagraph();
	}

	el.append(r.container());

	// clear sale and law flags, if set

	return el;

	/** Reports detected gingering status for a slave
	 * @param {FC.GingeredSlave} slave
	 */
	function reportGingering(slave) {
		let t = "";
		if (slave.gingering) {
			if (slave.gingering.detection === "slaver") {
				switch (slave.gingering.type) {
					case "antidepressant":
						t += `${He} 显得神情恍惚、注意力涣散。 ${He}'显然被喂了抗抑郁药，以使其 ${him} 显得不那么恐惧，而且会明显比……更不信任他人 ${he}似乎。`;
						break;
					case "depressant":
						t += `${He} 显得慵懒无力、神志恍惚。 ${He}'显然被给予了镇静剂，以使其 ${him} 显得不那么可憎，而且对奴隶制的接受程度将远低于 ${he}似乎。`;
						break;
					case "stimulant":
						t += `${He} 表现得神经质且过度活跃。 ${He}'显然被给予了兴奋剂，以使其 ${him} 看起来更健康、更有活力，但实际上健康状况远差于 ${he}看起来。`;
						break;
					case "vasoconstrictor":
						t += `${His} 嘴唇泛着极淡的青紫色，明显看得出 ${he}'被注射了血管收缩剂。 ${His} 肉棒现在看起来很像是女孩的，其实远没那么女性化。`;
						break;
					case "vasodilator":
						t += `${He} 有着可观的勃起，但看起来与……的其余部分毫不相干 ${him}, as if ${he} 不知道该拿它怎么办。 ${He}'显然被注射了血管扩张剂，让 ${his} 阴茎显得不那么可怜。`;
						break;
					case "aphrodisiac":
						t += `${His} 瞳孔略微放大， ${his} 呼吸急促， ${his} 皮肤泛红。 ${He}'显然被注射了尽可能大剂量的催情药， ${he} 能承受而不致心脏病发作。`;
						break;
					default:
						t += `${He} 行为异常，表现出 ${his} 屁股姿势别扭，显得不太舒服。 ${He}'显然被塞进了刺激物 ${his}屁股来制作 ${him} 表现得像个肛门妓女。`;
				}
				t += ` 鉴于你的……，这种把戏你非常熟悉 <span class="skill player">training as a slaver.</span>`;
			} else if (slave.gingering.detected) {
				switch (slave.gingering.type) {
					case "antidepressant":
						t += `${He} 表现得恍惚而注意力涣散，就像 ${he} 被喂了抗抑郁药，好让 ${him} 显得没那么害怕。${He} 可能远没有 ${he} 看上去那么信任他人。`;
						break;
					case "depressant":
						t += `${He} 行为慵懒且有药物影响，像 ${he}'被注射了抑制剂，使其 ${him} 看起来不那么憎恨。${He} 对奴隶制的接受程度可能远低于 ${he}似乎。`;
						break;
					case "stimulant":
						t += `${He} 表现得异常焦躁和亢奋，就像 ${he}'被注射了兴奋剂，使其 ${him} 看起来更健康、更有活力。 ${He} 可能比平时虚弱得多，就像 ${he}似乎。`;
						break;
					case "vasoconstrictor":
						t += `${His} 嘴唇带有极其轻微的蓝色，这表明 ${he} 可能被给予了血管收缩剂。如果 ${he}有，${his} 肉棒可能远不如此刻看上去那样柔弱娴静。 `;
						break;
					case "vasodilator":
						t += `${He} 有着可观的勃起，但看起来与……的其余部分毫不相干 ${him}, as if ${he} 不知道该拿它怎么办。 ${He} 可能被给予了血管扩张剂。如果 ${he}有，${his} 鸡巴可能远没有现在看起来那么惊人。 `;
						break;
					case "aphrodisiac":
						t += `${His} 的瞳孔微微放大，${his} 呼吸急促，${his} 的皮肤泛红。这些是服用催情药后的典型症状，其剂量仅以不让 ${him} 心脏病发作为限。`;
						break;
					default:
						t += `${He} 行为异常，表现出 ${his} 屁股姿势别扭，显得不太舒服。 ${He} 可能对肛交的兴趣远不如 ${he}似乎。`;
				}
				if (slave.gingering.detection === "mercenary") {
					t += `紧张的卖家在直接询问下确认了这一点。你因 <span class="skill player">广泛的战斗训练</span> 而拥有的威慑性名声自有其用处。`;
				} else if (slave.gingering.detection === "force") {
					t += `紧张的卖家在直接询问下确认了这一点。你作为 <span class="skill player"> ${PCTitle() ? "man" : "woman"} 嗜血者 </span> 的名声自有其用处。`;
				}
			}
		}
		return t;
	}
};
