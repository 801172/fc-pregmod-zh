/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.ears = function(slave) {
	const r = [];
	const {
		he, him, his, He, His
	} = getPronouns(slave);
	// ear shape description here
	if (slave.earShape === "none") {
		if (slave.earT === "none") {
			// no ears at all
			if (slave.earImplant === 1) {
				// but can still hear
				r.push(`${He}本该是${his}耳朵的位置只有小小的穿孔金属圆片。`);
			} else {
				// smooth egg head
				r.push(`${He} 本该长${his}耳朵的地方是光滑的皮肤。`);
			}
		}
		// top ears are described below
	} else if (slave.earShape === "holes") {
		if (slave.earwear === "none") {
			if (slave.earImplant === 1) {
				r.push(`${He}本该是${his}耳朵的位置只有小小的穿孔金属圆片。`);
			} else {
				r.push(`${He} 在 ${his} 的头部两侧有细小难看的孔洞。`); // That can't be sanitary.
			}
		} else {
			r.push(`The sides of ${his} head are smooth where ${his} 虽然看似耳朵，但仔细检查后会发现`);
			if (slave.earwear === "hearing aids") {
				r.push(`${his} 耳道内装有助听器，上面覆盖着与肤色相配的薄片以遮住洞口。`);
			} else {
				r.push(`${his} 耳道里塞着带有与肤色相配的盖帽的塞子。`);
			}
		}
	} else if (slave.earShape === "damaged") {
		r.push(`${His} 外耳已严重受损。`);
	} else if (slave.earShape === "normal" && slave.earT !== "none") {
		// Ears are expected, so lets only mention them if we have two sets
		r.push(`${He} has perfectly ordinary ears.`);
	} else if (slave.earShape === "robot") {
		r.push(`${He} 拥有高科技赛博耳，可能被误认为是耳机。`);// not yet implemented
	} else if (slave.earShape === "pointy") {
		r.push(`${His} small, ${either("elfin", "pointed")} ears are quite cute and give ${him} an exotic appearance.`);
	} else if (slave.earShape === "elven") {
		r.push(`${He} has long, thin elven ears that ${either(`tend to droop when ${he} is relaxed or sad`, `往往会上下晃动，当 ${he} is excited`, `twitch at the slightest touch`)}.`);
	} else if (slave.earShape === "orcish") {
		r.push(`${He} 有一对小巧尖尖的兽人耳朵。`);
	} else if (slave.earShape === "cow") {
		r.push(`${His} long, floppy ${App.Utils.translate("cow")} ears are adorably endearing and give ${him} an innocuous appearance. ${His} 耳朵似乎对触摸非常敏感。`); // that ${either(`tend to droop when ${he} is relaxed or sad`, `tend waggle up and down when ${he} is excited`, `twitch at the slightest touch`)}. These don't make sense for the most part.
	} else if (slave.earShape === "sheep") {
		r.push(`${His}捧着的${slave.hColor}色毛茸茸羊耳极其柔软可爱。${His}的耳朵似乎对触碰非常敏感。`);
	} else if (slave.earShape === "gazelle") {
		r.push(`${He}有着细长、杯状的瞪羚耳，${either(`tend to droop when ${he} is relaxed or sad`, `往往会上下晃动，当 ${he} is excited`, `twitch at the slightest touch`)}.`);
	} else if (slave.earShape === "deer") {
		r.push(`${He}有着细长、杯状的鹿耳，${either(`tend to droop when ${he} is relaxed or sad`, `往往会上下晃动，当 ${he} is excited`, `twitch at the slightest touch`)}.`);
	} else if (slave.earShape === "bird") {
		r.push(`${He}的${his}完全普通的耳朵后面伸出几小簇${slave.hColor}色的羽毛。这些羽毛 ${either(`tend to flatten out when ${he} is relaxed or sad`, `tend to get ruffled up when ${he} is excited`)}.`);
	} else if (slave.earShape === "dragon") {
		r.push(`${He} 长着细长的龙耳，上面有细小的${slave.hColor}鳞片。`);
	}

	const topEarsPerkUp = () => {
		if (canHear(slave) && workingTopEars(slave)) {
			r.push(`perk up at`);
			if (slave.devotion > 35) {
				r.push(`你的声音和`);
			} else {
				r.push(`sudden noises and`);
			}
		}
	};

	const topEarsDroopTwitch = () => {
		r.push(`${either(`tend to droop when ${he} is relaxed or sad`, `twitch at the slightest touch`)}.`);
	};

	if (slave.earT === "cat") {
		r.push(`在${his}的头顶上，${he}有一对可爱的，`);
		if (slave.earTColor !== "hairless" && slave.earTEffect !== "none") {
			r.push(`${slave.earTColor}色的${App.Utils.translate("cat")}耳朵，上面有${slave.earTEffect}；它们`);
		} else {
			r.push(`${slave.earTColor}的${App.Utils.translate("cat")}耳朵；它们`);
		}
		topEarsPerkUp();
		topEarsDroopTwitch();
	} else if (slave.earT === "leopard") {
		r.push(`在${his}的头顶上，${he}有一对可爱的豹耳。耳朵是`);
		if (slave.earTColor === "hairless") {
			r.push(`hairless.`);
		} else {
			r.push(`覆盖着柔软的${slave.earTColor}色毛发，这层毛发`);
			if (slave.earTEffect !== "none") {
				r.push(`${slave.earTEffect} and`);
			}
			r.push(`${slave.patternColor}豹斑；它们`);
		}
		topEarsPerkUp();
		topEarsDroopTwitch();
	} else if (slave.earT === "tiger") {
		r.push(`在${his}的头顶上，${he}有一对漂亮的虎耳；耳朵是`);
		if (slave.earTColor === "hairless") {
			r.push(`hairless but`);
		} else {
			r.push(`覆盖着浓密的${slave.earTColor}色毛发，这层毛发`);
			if (slave.earTEffect !== "none") {
				r.push(`${slave.earTEffect} and`);
			}
			r.push(`明显的${slave.patternColor}竖条纹。它们`);
		}
		topEarsPerkUp();
		topEarsDroopTwitch();
	} else if (slave.earT === "jaguar") {
		r.push(`${his}的头顶上，${he}有一对可爱的美洲豹耳朵；它们`);
		if (slave.earTColor === "hairless") {
			r.push(`hairless`);
		} else {
			r.push(`覆盖着${slave.earTColor}色的毛发，`);
			if (slave.earTEffect !== "none") {
				r.push(`有${slave.earTEffect}以及`);
			}
			r.push(`缀满了中心带圆点的${slave.patternColor}玫瑰花结。它们`);
		}
		topEarsPerkUp();
		topEarsDroopTwitch();
	} else if (slave.earT === "lion") {
		r.push(`在${his}的头顶上，${he}长着一对迷人的狮子耳朵；它们`);
		if (slave.earTColor === "hairless") {
			r.push(`hairless.`);
		} else {
			r.push(`身上覆盖着 ${slave.earTColor} 色的皮毛。`);
			if (slave.earTEffect !== "none") {
				r.push(`带有${slave.earTEffect}的。`);
			}
			r.push(`耳朵根部生有${slave.hColor}毛丛，并且`);
		}
		topEarsPerkUp();
		topEarsDroopTwitch();
	} else if (slave.earT === "dog") {
		r.push(`在${his}的头顶上，${he}有一对可爱的，`);
		if (slave.earTColor !== "hairless" && slave.earTEffect !== "none") {
			r.push(`${slave.earTColor}色的${App.Utils.translate("dog")}耳朵，上面有${slave.earTEffect}；它们`);
		} else {
			r.push(`${slave.earTColor}的${App.Utils.translate("dog")}耳朵；它们`);
		}
		topEarsPerkUp();
		topEarsDroopTwitch();
	} else if (slave.earT === "wolf") {
		r.push(`在${his}头顶上，${he}有一对可爱的、小小的三角形`);
		if (slave.earTColor !== "hairless" && slave.earTEffect !== "none") {
			r.push(`${slave.earTColor} 色的狼耳朵，上面有 ${slave.earTEffect}；它们`);
		} else {
			r.push(`${slave.earTColor}狼耳朵；它们`);
		}
		topEarsPerkUp();
		topEarsDroopTwitch();
	} else if (slave.earT === "jackal") {
		r.push(`在${his}的头顶上，${he}长着一对长而尖的，`);
		if (slave.earTColor !== "hairless" && slave.earTEffect !== "none") {
			r.push(`${slave.earTColor} 色的胡狼耳朵，上面有 ${slave.earTEffect}；它们`);
		} else {
			r.push(`${slave.earTColor}豺耳朵；它们`);
		}
		topEarsPerkUp();
		topEarsDroopTwitch();
	} else if (slave.earT === "round hyena") {
		r.push(`${his}的头顶上，${he}有一对圆圆的`);
		if (slave.earTColor !== "hairless" && slave.earTEffect !== "none") {
			r.push(`还有毛茸茸的${slave.earTColor}色斑点鬣狗耳朵，上面有${slave.earTEffect}；它们`);
		} else if (slave.earTColor !== "hairless" && slave.earTEffect === "none") {
			r.push(`以及毛茸茸的${slave.earTColor}色斑点鬣狗耳朵；它们`);
		} else {
			r.push(`${slave.earTColor}斑点鬣狗耳朵；它们`);
		}
		topEarsPerkUp();
		topEarsDroopTwitch();
	} else if (slave.earT === "pointy hyena") {
		r.push(`在${his}的头顶上，${he}长着一对尖尖的、菱形般的`);
		if (slave.earTColor !== "hairless" && slave.earTEffect !== "none") {
			r.push(`${slave.earTColor} 色的鬣狗耳朵，上面有 ${slave.earTEffect}；它们`);
		} else {
			r.push(`${slave.earTColor}鬣狗耳朵；它们`);
		}
		topEarsPerkUp();
		topEarsDroopTwitch();
	} else if (slave.earT === "fox") {
		r.push(`${his}的头顶上，${he}有一对优雅的，`);
		if (slave.earTColor !== "hairless" && slave.earTEffect !== "none") {
			r.push(`${slave.earTColor}色的${App.Utils.translate("fox")}耳朵，上面有${slave.earTEffect}；它们`);
		} else {
			r.push(`${slave.earTColor}的${App.Utils.translate("fox")}耳朵；它们`);
		}
		topEarsPerkUp();
		topEarsDroopTwitch();
	} else if (slave.earT === "raccoon") {
		r.push(`在${his}的头顶上，${he}长着一对可爱圆润的，`);
		if (slave.earTColor !== "hairless" && slave.earTEffect !== "none") {
			r.push(`${slave.earTColor}色的${App.Utils.translate("raccoon")}耳朵，上面有${slave.earTEffect}；它们`);
		} else {
			r.push(`${slave.earTColor} ${App.Utils.translate("raccoon")} 耳朵；它们`);
		}
		topEarsPerkUp();
		topEarsDroopTwitch();
	} else if (slave.earT === "rabbit") {
		r.push(`在${his}的头顶上，${he}长着一对长而蓬松的，`);
		if (slave.earTColor !== "hairless" && slave.earTEffect !== "none") {
			r.push(`${slave.earTColor}色的${App.Utils.translate("rabbit")}耳朵，上面有${slave.earTEffect}；它们`);
		} else {
			r.push(`${slave.earTColor}的${App.Utils.translate("rabbit")}耳朵；它们`);
		}
		topEarsPerkUp();
		topEarsDroopTwitch();
	} else if (slave.earT === "squirrel") {
		r.push(`在${his}头顶上，${he}有一对又小又尖的，`);
		if (slave.earTColor !== "hairless" && slave.earTEffect !== "none") {
			r.push(`${slave.earTColor}色的${App.Utils.translate("squirrel")}耳朵，上面有${slave.earTEffect}；它们`);
		} else {
			r.push(`${slave.earTColor} ${App.Utils.translate("squirrel")} 耳朵；它们`);
		}
		topEarsPerkUp();
		topEarsDroopTwitch();
	} else if (slave.earT === "rat") {
		r.push (`在${his}头顶上，${he}有一对又小又圆的，`);
		if (slave.earTColor !== "hairless" && slave.earTEffect !== "none") {
			r.push(`${slave.earTColor} 色的大鼠耳朵，上面有 ${slave.earTEffect}；它们`);
		} else {
			r.push(`${slave.earTColor}大鼠耳朵；它们`);
		}
		topEarsPerkUp();
		topEarsDroopTwitch();
	} else if (slave.earT === "mouse") {
		r.push (`在${his}的头顶上，${he}长着一对大而圆润的，`);
		if (slave.earTColor !== "hairless" && slave.earTEffect !== "none") {
			r.push(`${slave.earTColor} 色的老鼠耳朵，上面有 ${slave.earTEffect}；它们`);
		} else {
			r.push(`${slave.earTColor}老鼠耳朵；它们`);
		}
		topEarsPerkUp();
		topEarsDroopTwitch();
	} else if (slave.earT === "horse") {
		r.push(`${his}的头顶上，${he}有一对长长的，`);
		if (slave.earTColor !== "hairless" && slave.earTEffect !== "none") {
			r.push(`${slave.earTColor}色的${App.Utils.translate("horse")}耳朵，上面有${slave.earTEffect}；它们`);
		} else {
			r.push(`${slave.earTColor}的${App.Utils.translate("horse")}耳朵；它们`);
		}
		topEarsPerkUp();
		topEarsDroopTwitch();
	} else if (slave.earT === "normal") {
		r.push(`${his}头顶上${he}有`);
		if (slave.earShape !== "none") {
			r.push(`a second set`);
		} else {
			r.push(`a pair`);
		}
		if (canHear(slave) && workingTopEars(slave)) {
			r.push(`移植到 ${his} 头顶的能正常工作的耳朵。`);
		} else {
			r.push(`移植到${his}头顶的无功能耳朵。`);
		}
	} else if (slave.earT !== "none") {
		r.push(`在${his}的头顶上，${he}长着一对${slave.earT}耳朵。`);
		console.error(`奴隶顶部耳朵“${slave.earT}”未在“src/npc/descriptions/ears.js”中处理`);
	}

	if (slave.hears < 0) {
		if (slave.hears === -1) {
			r.push(`${His} 的听力明显受损，`);
		} else if (slave.hears < -1) {
			r.push(`${He} 完全失聪，`);
		}
		if (slave.hears < -1 && slave.earShape === "none" && slave.earT === "none") {
			r.push(`考虑到${his}没有耳朵，这倒是相称的。`);
		} else {
			r.push(`但这仅仅看${his}的耳朵是看不出来的。`);
		}
	}
	return r.join(" ");
};
