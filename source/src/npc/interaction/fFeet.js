/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fFeet = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He, His,
		he, his, him, himself, wife
	} = getPronouns(slave);
	const {title: Master} = getEnunciation(slave);

	const footSeed = random(1, 100);
	let thighsAdj;
	let belly;
	let legsAdj;
	let boobsDesc;
	let boobs;
	let ballsDesc;
	let dickAdj;
	let buttAdj;
	let hipAdj;
	let skin;

	if (slave.weight > 190) {
		thighsAdj = "massive flabby";
	} else if (slave.weight > 160) {
		thighsAdj = "thick flabby";
	} else if (slave.weight > 130) {
		thighsAdj = "flabby";
	} else if (slave.weight > 95) {
		thighsAdj = "fat";
	} else if (slave.weight > 30) {
		if (slave.muscles > 75) {
			thighsAdj = "toned fat";
		} else if (slave.muscles < 15) {
			thighsAdj = "fat";
		} else {
			thighsAdj = "plush";
		}
	} else if (slave.weight > 10) {
		if (slave.muscles > 70) {
			thighsAdj = "thick muscular";
		} else if (slave.muscles > 20) {
			thighsAdj = "soft toned";
		} else {
			thighsAdj = "soft";
		}
	} else if (slave.weight >= -10) {
		if (slave.muscles > 70) {
			thighsAdj = "muscular";
		} else if (slave.muscles > 20) {
			thighsAdj = "toned";
		} else {
			thighsAdj = "average";
		}
	} else if (slave.weight >= -30) {
		if (slave.muscles > 40) {
			thighsAdj = "thin muscular";
		} else if (slave.muscles > 20) {
			thighsAdj = "toned model's";
		} else {
			thighsAdj = "model's";
		}
	} else {
		if (slave.muscles > 5) {
			thighsAdj = "emaciated toned";
		} else {
			thighsAdj = "emaciated";
		}
	}

	if (slave.belly < 1500) {
		belly = thighsAdj;
	} else {
		belly = bellyAdjective(slave);
	}

	if (slave.height >= 185) {
		legsAdj = "wonderfully long";
	} else if (slave.height >= 170) {
		legsAdj = "long";
	} else if (slave.height >= 160) {
		legsAdj = "nice";
	} else if (slave.height >= 150) {
		legsAdj = "short";
	} else {
		legsAdj = "short little";
	}

	if (slave.boobs >= 30000) {
		boobsDesc = "skip";
		boobs = "room-filling";
	} else if (slave.boobs >= 20000) {
		boobsDesc = "beanbag-sized";
	} else if (slave.boobs >= 8500) {
		boobsDesc = "obscenely massive";
	} else if (slave.boobs >= 8000) {
		boobsDesc = "Z-cup";
	} else if (slave.boobs >= 7500) {
		boobsDesc = "Y-cup";
	} else if (slave.boobs >= 7000) {
		boobsDesc = "X-cup";
	} else if (slave.boobs >= 6500) {
		boobsDesc = "V-cup";
	} else if (slave.boobs >= 5500) {
		boobsDesc = "U-cup";
	} else if (slave.boobs >= 5100) {
		boobsDesc = "T-cup";
	} else if (slave.boobs >= 4700) {
		boobsDesc = "S-cup";
	} else if (slave.boobs >= 4300) {
		boobsDesc = "R-cup";
	} else if (slave.boobs >= 3950) {
		boobsDesc = "Q-cup";
	} else if (slave.boobs >= 3600) {
		boobsDesc = "P-cup";
	} else if (slave.boobs >= 3250) {
		boobsDesc = "O-cup";
	} else if (slave.boobs >= 2900) {
		boobsDesc = "N-cup";
	} else if (slave.boobs >= 2600) {
		boobsDesc = "M-cup";
	} else if (slave.boobs >= 2300) {
		boobsDesc = "L-cup";
	} else if (slave.boobs >= 2050) {
		boobsDesc = "K-cup";
	} else if (slave.boobs >= 1800) {
		boobsDesc = "J-cup";
	} else if (slave.boobs >= 1600) {
		boobsDesc = "I-cup";
	} else if (slave.boobs >= 1400) {
		boobsDesc = "H-cup";
	} else if (slave.boobs >= 1200) {
		boobsDesc = "G-cup";
	} else if (slave.boobs >= 1000) {
		boobsDesc = "F-cup";
	} else if (slave.boobs >= 800) {
		boobsDesc = "DD-cup";
	} else if (slave.boobs >= 650) {
		boobsDesc = "D-cup";
	} else if (slave.boobs >= 400) {
		boobsDesc = "C-cup";
	} else if (slave.boobs >= 300) {
		boobsDesc = "B-cup";
	} else {
		boobsDesc = "skip";
		boobs = "flat";
	}
	if (boobsDesc !== "skip") {
		boobs = boobsDesc + " " + slave.boobShape;
	}

	if (slave.balls === 1) {
		ballsDesc = "vestigial";
	} else if (slave.balls === 2) {
		ballsDesc = "small";
	} else if (slave.balls === 3) {
		ballsDesc = "average";
	} else if (slave.balls === 4) {
		ballsDesc = "large";
	} else if (slave.balls === 5) {
		ballsDesc = "massive";
	} else if (slave.balls === 6) {
		ballsDesc = "huge";
	} else if (slave.balls === 7) {
		ballsDesc = "giant";
	} else if (slave.balls === 8) {
		ballsDesc = "enormous";
	} else if (slave.balls === 9) {
		ballsDesc = "monstrous";
	} else {
		ballsDesc = "overly massive";
	}

	if (slave.dick === 1) {
		dickAdj = "tiny";
	} else if (slave.dick === 2) {
		dickAdj = "little";
	} else if (slave.dick === 3) {
		dickAdj = "average";
	} else if (slave.dick === 4) {
		dickAdj = "big";
	} else if (slave.dick === 5) {
		dickAdj = "huge";
	} else if (slave.dick === 6) {
		dickAdj = "gigantic";
	} else if (slave.dick === 7) {
		dickAdj = "massive";
	} else if (slave.dick === 8) {
		dickAdj = "horse-sized";
	} else if (slave.dick === 9) {
		dickAdj = "monstrous";
	} else if (slave.dick === 10) {
		dickAdj = "inhuman";
	} else {
		dickAdj = "hypertrophied";
	}

	if (slave.butt < 1) {
		buttAdj = "flat";
	} else if (slave.butt < 2) {
		buttAdj = "small";
	} else if (slave.butt < 3) {
		buttAdj = "plump";
	} else if (slave.butt < 4) {
		buttAdj = "big bubble";
	} else if (slave.butt < 5) {
		buttAdj = "huge";
	} else if (slave.butt < 6) {
		buttAdj = "enormous";
	} else if (slave.butt < 7) {
		buttAdj = "gigantic";
	} else if (slave.butt < 8) {
		buttAdj = "ridiculous";
	} else if (slave.butt < 10) {
		buttAdj = "immense";
	} else {
		buttAdj = "inhuman";
	}

	if (slave.hips > 2) {
		hipAdj = "inhumanly wide";
	} else if (slave.hips > 1) {
		hipAdj = "very wide";
	} else if (slave.hips > 0) {
		hipAdj = "wide";
	} else if (slave.hips > -1) {
		hipAdj = "ample";
	} else if (slave.hips > -2) {
		hipAdj = "narrow";
	} else {
		hipAdj = "very narrow";
	}

	if (slave.skin === slave.race || slave.race === "white" || slave.race === "black" || V.seeRace === 0) {
		skin = slave.skin;
	} else {
		skin = `${slave.skin} ${slave.race}`;
	}

	const legs = hasBothLegs(slave) ? "legs" : "leg";
	const feet = hasBothLegs(slave) ? "feet" : "foot";
	const hands = hasBothArms(slave) ? "hands" : "hand";

	// Part 1: Order and reaction

	r.push(`你把 ${slave.slaveName} 叫到办公室，让 ${him} 用 ${his} ${feet} 来取悦你。`);
	if (slave.fetish === Fetish.MINDBROKEN) {
		r.push(`${He} 被带到你面前，茫然地站在你的办公桌旁。`);
	} else if (slave.relationship === -3 && slave.devotion >= 60 ) {
		r.push(`你忠实的奴隶 ${wife} 很高兴能再次有机会取悦你。`);
	} else if (slave.relationship === -2 && slave.devotion >= 60 ) {
		r.push(`${He} 视 ${himself} 为你的恋人，并很高兴能与你共度时光。`);
	} else if (slave.devotion < -50) {
		r.push(`${He} 坚决拒绝，你不得不制服 ${him}，才能让 ${him} 服从。`);
	} else if (slave.devotion < -20) {
		r.push(`${He} 尝试拒绝，但决定还是顺从更容易，而不是冒险受惩罚。`);
	} else if (slave.devotion <= 20) {
		r.push(`${He}似乎并不急于服从，但害怕被惩罚的足够多，所以服从了。`);
	} else if (slave.devotion < 60) {
		r.push(`${He} complies quietly.`);
	} else {
		if (slave.trust < -50) {
			r.push(`尽管${he}勉强相信你不会伤害${him}，${he}仍不确定你要做什么，这让${him}停顿了一下。`);
		} else {
			r.push(`${He} 急忙照办。`);
		}
	}

	// Extra 1 if tease/perverted and not mindbroken
	if ((slave.sexualQuirk === "tease" || slave.sexualQuirk === "perverted") && slave.devotion > 60 && slave.fetish !== Fetish.MINDBROKEN) {
		r.push(`在你开始之前，${he} 弓起身体`);
		if (hasBothLegs(slave)) {
			r.push(`a`);
		} else {
			r.push(`${his}`);
		}
		r.push(`用腿做出撩人的挑逗姿态。`);
	}
	// Part 2: lube and reaction
	if (!canWalk(slave)) {
		if (tooBigBreasts(slave)) {
			r.push(`由于 ${he} 被 ${his} 的 ${boobs} 胸部固定住，你必须让 ${him} 朝 ${his} 一侧躺在地板上，`);
		} else if (tooBigBelly(slave)) {
			r.push(`由于${he}被${his}固定住无法动弹`);
			if (slave.bellyPreg >= 3000) {
				r.push(`hugely gravid`);
			} else if (slave.bellyImplant >= 3000) {
				r.push(`${belly} protruding`);
			} else {
				r.push(`沉重且装满${slave.inflationType}的`);
			}
			r.push(`肚子，你让 ${he} 侧躺在 ${his} 一侧的地板上，`);
		} else if (tooBigDick(slave)) {
			r.push(`由于 ${he} 被 ${his} 的 ${dickAdj} 阴茎固定住，你必须让 ${him} 朝 ${his} 一侧躺在地板上，`);
		} else if (tooBigButt(slave)) {
			r.push(`由于 ${he} 被 ${his} 的 ${dickAdj} 阴茎固定住，你必须让 ${him} 坐在你的办公桌上展示 ${his} 的 ${legsAdj} ${legs} 和 ${feet}，`);
		} else if (tooBigBalls(slave)) {
			r.push(`由于 ${he} 被 ${his} 的 ${ballsDesc} 球固定住，你让 ${him} 躺在 ${his} 的背上，平躺在地板上，${his} 的 ${legs} 覆盖在 ${his} 的睾丸上，`);
		} else {
			r.push(`你让 ${him} 坐在桌子边缘，以展示你的 ${his} 的 ${legsAdj} ${legs} 和 ${feet}，`);
		}
	} else {
		r.push(`你让 ${him} 坐在桌子边缘，以展示你的 ${his} 的 ${legsAdj} ${legs} 和 ${feet}，`);
	}
	if (getLegCount(slave, 4) + getLegCount(slave, 6) === 2) {
		r.push(`然后把润滑剂倒在手上，涂抹到 ${his} 优雅的人造 ${feet} 上。`);
	} else if (getLegCount(slave, 5) === 2) {
		r.push(`然后把润滑剂倒在手上，涂抹到 ${his} 致命的人造 ${feet} 上。`);
	} else if (hasBothLegs(slave) && !hasAnyNaturalLegs(slave)) {
		r.push(`然后把润滑剂倒在手上，涂抹到${his}的人造${feet}上。`);
	} else {
		r.push(`然后往手上倒润滑剂，将其按摩进 ${his} 的 ${slave.skin} 的 ${feet}：摩擦 ${his} 的 ${hasBothLegs(slave) ? `arches` : `arch`}, ${hasBothLegs(slave) ? `soles` : `sole`}, and toes.`);
	}
	if (slave.fetish === Fetish.MINDBROKEN) {
		r.push(`${He}对你的努力几乎没什么反应。`);
	} else { // not mindbroken
		if (slave.devotion < -50) {
			r.push(`${He} 尽管受到愉悦的刺激，仍试图保持憎恨。`);
		} else if (slave.devotion < -20) {
			r.push(`${He}大多时候很安静，但偶尔会压抑住呻吟。`);
		} else if (slave.devotion > 20 && slave.sexualFlaw === "shamefast") {
			r.push(`${He}`);
			if (hasAnyArms(slave)) {
				r.push(`把${his}的脸埋进${his}的${hands}里`);
			} else {
				r.push(`试图遮住${his}的脸`);
			}
			r.push(`因${his}的裸露而感到羞耻，但偶尔会传来一声呻吟。`);
		} else if (slave.devotion <= 20) {
			r.push(`${He}似乎对这种关注有点惊讶，偶尔发出一声呻吟。`);
		} else {
			if (slave.trust < -50) {
				r.push(`${He} 似乎对你的触碰感到不适，频繁地猛地躲开，破坏了气氛。`);
			} else {
				r.push(`${He} 享受按摩，在你的触碰下快感地呻吟。`);
			}
		}
	}

	// Part 3: Actions, attraction/devotion and fetishes
	if (slave.fetish === Fetish.MINDBROKEN) {
		r.push(`你握住 ${his} ${feet}，并在其间抽送，如同 ${he}`);
		if (canSee(slave)) {
			r.push(`watches you blankly.`);
		} else {
			r.push(`把${his}失明的目光投向你。`);
		}
	} else if (!(canWalk(slave))) {
		if (slave.devotion < -50) {
			r.push(`当${he}拒绝服侍时，你采取`);
			if (hasBothLegs(slave)) {
				r.push(`both of`);
			}
			r.push(`${his} ${feet} 并开始在两者之间抽送。`);
		} else if (slave.devotion < -20) {
			r.push(`${He}用${his}${feet}给你按摩时显得有些勉强，所以大部分活儿都得你来做。`);
		} else if (slave.devotion <= 20) {
			r.push(`${He} 试图让你感到愉悦，但别扭的角度加上${his}的紧张，常常让${him}失去${his}节奏。`);
		} else if (slave.devotion < 60 || (slave.sexualQuirk === "unflinching" && slave.devotion <= 20)) {
			r.push(`${He} 从 ${his} 的位置在 ${his} 的一侧尽 ${his} 的努力取悦你，温柔地按摩你的阴茎。`);
		} else {
			if (slave.trust < -50) {
				r.push(`${His}缺乏信任，使${him}问道：“${Master}，这样你舒服吗？”，败坏了气氛。`);
			} else {
				r.push(`${He}催眠般地移动着${his} ${feet}，尽${his}最大努力让你射出来。站在${his}那边并不影响${his}的足交，而${he}用${his} ${feet}在你的鸡巴上滑动时，你能很好地看到${his} ${legsAdj} ${legs}。`);
			}
		}
		if (!canWalk(slave)) {
			if (slave.boobs > slave.belly ) {
				r.push(`${His}和${boobs}的乳房随着${his}和${feet}为你服务而摇晃。`);
			} else {
				r.push(`${His} ${belly} 的腹部在${his} ${feet}侍奉你时晃动。`);
			}
		}
	} else if (slave.devotion < -50) {
		r.push(`当 ${he} 拒绝服从时，你抓住 ${his} 和 ${feet} 两人，开始在他们之间抽送。`);
	} else if (slave.devotion < -20) {
		r.push(`${He}用${his}${feet}给你按摩时显得有些勉强，所以大部分活儿都得你来做。`);
	} else if (slave.devotion <= 20) {
		r.push(`${He} 努力让你感到愉悦，试图找到合适的角度和速度，但 ${he} 似乎有点紧张，打乱了 ${his} 的节奏。`);
	} else if (slave.devotion < 60 || (slave.sexualQuirk === "unflinching" && slave.devotion <= 20)) {
		r.push(`${He} 尽${his}所能取悦您，用 ${his} ${feet} 好好地为您按摩。`);
	} else if (slave.attrXY < 16) {
		r.push(`${He}试图让你感到愉悦，但${his}的表情上明显流露出${his}对男人的极大厌恶。`);
	} else {
		if (slave.sexualQuirk === "perverted") {
			r.push(`作为一个虔诚的变态，${slave.slaveName}热情地用脚服务，${his}`);
			if (slave.dick > 0) {
				if (canAchieveErection(slave)) {
					if (slave.chastityPenis === 1) {
						r.push(`坚挺的被束缚的 ${dickAdj} 阴茎，`);
					} else {
						r.push(`erect ${dickAdj} cock,`);
					}
				} else {
					r.push(`柔软而滴着${dickAdj}`);
					if (slave.chastityPenis === 1) {
						r.push(`caged`);
					}
					r.push(`dick,`);
				}
				if (slave.balls > 0 && slave.scrotum > 0) {
					if (slave.vagina >= 0) {
						r.push(`还有抽动着的${ballsDesc}睾丸`);
						if (slave.vaginaLube > 0 && slave.vagina >= 0) {
							r.push(`那些因${his}女性兴奋而湿润的`);
						}
					}
				} else if (slave.vagina >= 0) {
					r.push(`and`);
					if (slave.vaginaLube === 1) {
						r.push(`wet`);
					} else if (slave.vaginaLube === 2) {
						r.push(`dripping wet`);
					}
					r.push(`aroused vagina`);
				}
			} else if (slave.vagina >= 0) {
				if (slave.vaginaLube === 1) {
					r.push(`wet`);
				} else if (slave.vaginaLube === 2) {
					r.push(`dripping wet`);
				}
				r.push(`aroused vagina`);
			} else {
				r.push(`perverted smile`);
			}
			r.push(`展示 ${his} 性兴奋以服务你的阴茎 ${his} ${feet}。`);
		} else if (slave.fetish === "cumslut" && slave.fetishKnown === 1 && slave.fetishStrength >= 60) {
			r.push(`作为一名忠实的妓女，${slave.slaveName}热切地用${his} ${feet}抚摸你的阴茎，愉快地将你的前列腺液涂抹在${his} ${hasBothLegs(slave) ? 上`soles` : `sole`}. ${He}`);
			if (canSee(slave)) {
				if (V.PC.balls >= 10) {
					r.push(`用贪婪的目光盯着你巨大的睾丸，`);
				} else if (V.PC.balls >= 5) {
					r.push(`用饥渴的目光盯着你硕大的睾丸，`);
				} else if (V.PC.scrotum > 0) {
					r.push(`目光沉稳地盯着你的睾丸，`);
				} else {
					r.push(`几乎像是看穿了你，直盯着你体内的睾丸，`);
				}
			} else {
				r.push(`gingerly feels the`);
				if (V.PC.balls >= 10) {
					r.push(`你硕大睾丸的重量`);
				} else if (V.PC.balls >= 5) {
					r.push(`你巨大睾丸的重量`);
				} else if (V.PC.scrotum > 0) {
					r.push(`你睾丸的重量`);
				} else {
					r.push(`你根部娇嫩的皮肤`);
				}
				r.push(`with ${his} ${feet},`);
			}
			r.push(`shivering in anticipation.`);
		} else if (slave.fetish === "humiliation" && slave.fetishKnown === 1 && slave.fetishStrength >= 60) {
			r.push(`${slave.slaveName}`);
			r.push(`慢慢地用${his} ${feet}抚摸你的阴茎，享受着对${his} ${feet}的屈辱性使用，并避开你的目光。${He}正露出尴尬的微笑${skinToneLevel(slave.skin) > 22 ? `, and if ${his} 如果肤色再浅一点你就会看见 ${his}` : `and`} bright blushing cheeks.`);
		} else if (slave.fetish === "boobs" && slave.fetishKnown === 1 && slave.fetishStrength >= 60 && hasAnyArms(slave)) {
			r.push(`随着 ${slave.slaveName} deftly strokes your cock with ${his} ${feet}, ${his} ${hasBothArms(slave) ? `hands play` : `hand plays`} with ${his}`);
			if (slave.boobs < 300) {
				r.push(`erect nipples.`);
			} else if (slave.boobs < 500) {
				r.push(`small chest.`);
			} else if (slave.boobs >= 18000) {
				r.push(`${boobs}的乳房，尽管${he}够不到${his}的乳头。`);
			} else {
				r.push(`${boobs} 胸部和坚挺的乳头。`);
			}
			r.push(`${He} 确实给了你许多可供观赏的性感选择。`);
		} else if (slave.fetish === "sadist" && slave.fetishKnown === 1 && slave.fetishStrength >= 60) {
			r.push(`${slave.slaveName} 是个施虐者，${his} 娴熟的足交挑逗着痛苦与快感的边界。${His} 既忠诚又轻蔑`);
			if (canSee(slave)) {
				r.push(`目光仔细端详着你的脸`);
			} else {
				r.push(`随着${he}的感受，表情清晰可见`);
			}
			r.push(`for every reaction.`);
		} else if (slave.fetish === "dom" && slave.fetishKnown === 1 && slave.fetishStrength >= 60) {
			r.push(`${slave.slaveName} 是一个主导且 ${his} 技能娴熟的 ${feet}，大致抚摸着你勃起的阴茎，但 ${he} 经常停下来抚摸 ${his} ${hasBothLegs(slave) ? `soles` : `sole`}`);
			if (V.PC.balls >= 10) {
				r.push(`在你的巨大睾丸上`);
			} else if (V.PC.balls >= 5) {
				r.push(`on your large balls`);
			} else if (V.PC.scrotum > 0) {
				r.push(`on your balls`);
			} else {
				r.push(`围绕你隐藏的睾丸`);
			}
			r.push(`这样 ${he} 就不会对 ${his} ${getWrittenTitle(slave)} 太过粗暴。`);
		} else if (slave.fetish === "pregnancy" && slave.fetishKnown === 1 && slave.fetishStrength >= 60) {
			r.push(`${slave.slaveName}熟练地用${his}抚摸你的阴茎`);
			if (hasAnyArms(slave)) {
				r.push(`${feet},`);
				if (hasBothArms(slave)) {
					r.push(`one of`);
				}
				r.push(`${his} ${hands} 在 ${his} ${belly} 肚子上游走，而 ${he} 高兴地为你服务。`);
			} else {
				r.push(`${feet}.`);
			}
			r.push(`${He} 偶尔停下来`);
			if (canSee(slave)) {
				r.push(`watch`);
			} else {
				r.push(`feel`);
			}
			r.push(`your`);
			if (V.PC.balls >= 10) {
				r.push(`massive balls`);
			} else if (V.PC.balls >= 5) {
				r.push(`large balls`);
			} else if (V.PC.scrotum > 0) {
				r.push(`balls`);
			} else {
				r.push(`pubic mound`);
			}
			r.push(`充满精子，显然沉浸在怀孕幻想中。`);
		} else {
			r.push(`${slave.slaveName} 熟练地用 ${his} 的 ${feet} 搔弄你的阴茎，努力 ${his} 最佳地为你带来愉悦。`);
		}
	}
	if (getLegCount(slave, 3) + getLegCount(slave, 6) > 0) {
		r.push(`当你享受脚部按摩时，${his}的义肢开始在你的阴茎上震动。`);
	} else if (getLegCount(slave, 4)) {
		r.push(`${his} 金属 ${feet} 的坚硬棱角能提供额外刺激。`);
	}

	// Extra 2: if not mindbroken/immobile, tease with a flash.
	if (slave.fetish !== Fetish.MINDBROKEN && canWalk(slave) && slave.sexualQuirk === "tease" && slave.devotion >= 60) {
		if (canSee(slave)) {
			r.push(`Seeing`);
		} else {
			r.push(`Feeling`);
		}
		r.push(`你接近高潮时，${he}`);
		if (footSeed < 40 && hasAnyArms(slave)) {
			if (slave.boobs < 300) {
				r.push(`将${his}的${hands}按在${his}平坦的胸口上，`);
			} else if (slave.boobs < 500) {
				r.push(`把${his} ${hands}放在${his}的小胸脯下，`);
			} else {
				r.push(`用${his} ${hands}捧着${his} ${boobs}的乳房，`);
			}
			r.push(`然后伸出${his}的舌头，摆出一个想要接受精液喷射的自由城市妓女的姿势。`);
		} else if (footSeed < 70 && !(slave.chastityPenis) && !(slave.chastityVagina) && (slave.dick > 0 || slave.vagina >= 0 )) {
			r.push(`分开${his}${legsAdj}${legs}`);
			if (slave.dick > 0) {
				if (slave.vagina >= 0) {
					r.push(`并举起${his} ${dickAdj}`);
					if (canAchieveErection(slave)) {
						r.push(`erect`);
					} else {
						r.push(`soft`);
					}
					r.push(`cock`);
					if (slave.balls > 0 && slave.scrotum > 0) {
						r.push(`and ${ballsDesc} balls`);
					}
					r.push(`to reveal ${his}`);
					if (slave.vaginaLube === 1) {
						r.push(`wet`);
					} else if (slave.vaginaLube === 2) {
						r.push(`dripping wet`);
					}
					r.push(`aroused vagina`);
				} else {
					r.push(`并挑逗 ${his} ${dickAdj} 的顶端`);
					if (canAchieveErection(slave)) {
						r.push(`throbbing`);
					} else {
						r.push(`soft`);
					}
					r.push(`dick`);
				}
			} else {
				r.push(`to reveal ${his}`);
				if (slave.vaginaLube === 1) {
					r.push(`wet`);
				} else if (slave.vaginaLube === 2) {
					r.push(`dripping wet`);
				}
				r.push(`兴奋的阴道，然后 ${he} 展开 ${his}`);
				if (slave.labia === 3) {
					r.push(`extremely large`);
				} else if (slave.labia === 2) {
					r.push(`large`);
				} else if (slave.labia === 1) {
					r.push(`pretty`);
				} else {
					r.push(`minimal`);
				}
				r.push(`pussylips`);
			}
			r.push(`带着妩媚的微笑。`);
		} else {
			r.push(`翻到 ${his} 的一侧，仍然抚摸着你的阴茎，露出 ${his} ${buttAdj} 的屁股、${hipAdj} 的臀部和 ${thighsAdj} 的大腿，带着魅惑的微笑。`);
		}
	}

	// PC orgasms
	if (slave.fetish === Fetish.MINDBROKEN) {
		r.push(`你最终在${his} ${skin}全身射精了。`);
		if (V.PC.balls >= 9) {
			r.push(`${feet} ${legsAdj} ${legs}，甚至用你的巨量灌满${belly}的肚子。`);
		} else if (V.PC.balls >= 5) {
			r.push(`${feet}和${legsAdj}带着你的大批货物${legs}。`);
		} else {
			r.push(`${feet}.`);
		}
	} else if (!canWalk(slave)) {
		if (slave.devotion < -50) {
			r.push(`你最终在 ${his} ${skin} ${feet} 上高潮`);
			if (V.PC.balls >= 9) {
				r.push(`${legsAdj} ${legs}，甚至${his}那一侧也沾着你大量的精液`);
			} else if (V.PC.balls >= 5) {
				r.push(`而且 ${legsAdj} ${legs} 着你大量的精液`);
			}
			r.push(`当 ${he} 在你的掌控中挣扎时。${He} 对 ${he} 现在满身精液感到愤怒，因为 ${he} 无法轻易清理。`);
		} else if (slave.devotion < -20) {
			r.push(`你最终在${his} ${skin}全身射精了。`);
			if (V.PC.balls >= 9) {
				r.push(`${feet} ${legsAdj} ${legs}，甚至用你的巨量灌满${his}的一侧。`);
			} else if (V.PC.balls >= 5) {
				r.push(`${feet}和${legsAdj}带着你的大批货物${legs}。`);
			} else {
				r.push(`${feet}.`);
			}
			r.push(`${He}被你的高潮吓了一跳，现在脸上带着矛盾的表情，但你已经暂时不再使用${him}了。${He}身上满是精液，而${he}无法轻易清理。`);
		} else if (slave.devotion <= 20) {
			r.push(`你最终在 ${his} ${skin} ${feet} 上高潮`);
			if (V.PC.balls >= 9) {
				r.push(`${legsAdj} ${legs}，甚至${his}那一侧也沾着你大量的精液`);
			} else if (V.PC.balls >= 5) {
				r.push(`而且 ${legsAdj} ${legs} 着你大量的精液`);
			}
			r.push(`而${he}紧张地松了口气。`);
		} else if (slave.devotion < 60 || (slave.sexualQuirk === "unflinching" && slave.devotion <= 20)) {
			r.push(`你最终在 ${his} ${skin} ${feet} 上高潮`);
			if (V.PC.balls >= 9) {
				r.push(`${legsAdj} ${legs}，甚至${his}那一侧也沾着你大量的精液`);
			} else if (V.PC.balls >= 5) {
				r.push(`而且 ${legsAdj} ${legs} 着你大量的精液`);
			}
			r.push(`当${he}用手肘撑起身子对你微笑时。`);
		} else {
			if (slave.trust < -50) {
				r.push(`${His}的不信任让${his}的双眼因恐惧而失神。`);
			} else {
				r.push(`你最终在 ${his} ${skin} ${feet} 上高潮`);
				if (V.PC.balls >= 9) {
					r.push(`${legsAdj} ${legs}，甚至${his}那一侧也沾着你大量的精液`);
				} else if (V.PC.balls >= 5) {
					r.push(`而且 ${legsAdj} ${legs} 着你大量的精液`);
				}
				r.push(`当${he}愉悦地呻吟时。`);
			}
		}
	} else if (slave.devotion < -50) {
		r.push(`你最终在 ${his} ${skin} ${feet} 上高潮`);
		if (V.PC.balls >= 9) {
			r.push(`${legsAdj} ${legs}，甚至${his} ${belly}肚子，带着你大量的精液`);
		} else if (V.PC.balls >= 5) {
			r.push(`而且 ${legsAdj} ${legs} 着你大量的精液`);
		}
		r.push(`当${he}一脸厌恶地在你的掌控中挣扎时。`);
	} else if (slave.devotion < -20) {
		r.push(`你最终在${his} ${skin}全身射精了。`);
		if (V.PC.balls >= 9) {
			r.push(`${feet} ${legsAdj} ${legs}，甚至用${his} ${belly}的肚子来承载你巨大的货物，`);
		} else if (V.PC.balls >= 5) {
			r.push(`${feet}和${legsAdj}带着你的大批货物${legs}，`);
		} else {
			r.push(`${feet},`);
		}
		r.push(`${He}被你的高潮吓了一跳，现在脸上带着矛盾的表情，同时还沾着你的精液，但你暂时不再使用${him}了。`);
	} else if (slave.devotion <= 20) {
		r.push(`你最终在 ${his} ${skin} ${feet} 上高潮`);
		if (V.PC.balls >= 9) {
			r.push(`${legsAdj} ${legs}，甚至${his} ${belly}肚子，带着你大量的精液`);
		} else if (V.PC.balls >= 5) {
			r.push(`而且 ${legsAdj} ${legs} 着你大量的精液`);
		}
		r.push(`而${he}紧张地松了口气。`);
	} else if (slave.devotion < 60 || slave.attrXY < 16 || (slave.sexualQuirk === "unflinching" && slave.devotion <= 20)) {
		r.push(`你最终在${his} ${skin}全身射精了。`);
		if (V.PC.balls >= 9) {
			r.push(`${feet} ${legsAdj} ${legs}，甚至用${his} ${belly}的肚子来承载你巨大的货物，`);
		} else if (V.PC.balls >= 5) {
			r.push(`${feet}和${legsAdj}带着你的大批货物${legs}，`);
		} else {
			r.push(`${feet},`);
		}
		r.push(`并且 ${he}尽 ${his}所能将你的精液收集在 ${his} ${legs}上。`);
	} else {
		if (slave.fetish === "cumslut" && slave.fetishKnown === 1 && slave.fetishStrength >= 60) {
			r.push(`当你最终射精时，${slave.slaveName}因渴望而咯咯地笑，你的精液覆盖了${his} ${skin}。`);
			if (V.PC.balls >= 5) {
				r.push(`${feet} 快速从你的书桌滑下来，跪在你跳动的阴茎前。`);
				if (V.PC.balls >= 9) {
					r.push(`你巨大的负荷迅速覆盖了 ${his} 的脸，随着 ${he} 感到愉悦而扭动，精液顺着 ${his} 流下。`);
					if (slave.boobs < 300) {
						r.push(`flat chest`);
					} else if (slave.boobs < 500) {
						r.push(`small chest`);
					} else {
						r.push(`${boobs} breasts`);
					}
					r.push(`${belly}的肚子搭在${his}的大腿上。`);
				} else {
					r.push(`你大量的精液将${his}的脸涂满粘稠的精液，一些滴落在${his}`);
					if (slave.boobs < 300) {
						r.push(`flat chest.`);
					} else if (slave.boobs < 500) {
						r.push(`small chest.`);
					} else {
						r.push(`${boobs} 乳房。`);
					}
				}
			} else {
				r.push(`${feet}.`);
			}
		} else if (slave.fetish === "humiliation" && slave.fetishKnown === 1 && slave.fetishStrength >= 60) {
			r.push(`你最终在${his} ${skin}全身射精了。`);
			if (V.PC.balls >= 9) {
				r.push(`${feet} ${legsAdj} ${legs}，甚至${his} ${belly}肚子都因你巨大的负重而鼓起`);
			} else if (V.PC.balls >= 5) {
				r.push(`${feet}和${legsAdj}带着你的大批货物${legs}`);
			} else {
				r.push(`${feet},`);
			}
			r.push(`而${he}抽泣着，因为就连${his} ${feet}也被当作性对象使用。`);
		} else if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishKnown === 1 && slave.fetishStrength >= 60) {
			r.push(`你最终在${his} ${skin}全身射精了。`);
			if (V.PC.balls >= 9) {
				r.push(`${feet} ${legsAdj} ${legs}，甚至${his} ${belly}肚子都因你巨大的负重而鼓起`);
			} else if (V.PC.balls >= 5) {
				r.push(`${feet}和${legsAdj}带着你的大批货物${legs}`);
			} else {
				r.push(`${feet},`);
			}
			r.push(`并且 ${he}在 ${he}顺从地接受你的精液落在 ${his}皮肤上时发出一声惊叹。`);
		} else if (slave.fetish === "buttslut" && slave.fetishKnown === 1 && slave.fetishStrength >= 60) {
			r.push(`当你最终射精时，${slave.slaveName} 会因你的精液落在 ${his} ${skin} ${feet} 上而发出呻吟。`);
			if (V.PC.balls >= 5) {
				r.push(`但很快转过身，把 ${his} ${buttAdj} 屁股和 ${hipAdj} 臀部当作新目标展示出来。`);
				if (V.PC.balls >= 9) {
					r.push(`你巨大的射精量迅速覆盖了${his}${thighsAdj}的臀部和大腿，粘稠的精液一直滴到${his}的小腿上。`);
				} else {
					r.push(`你的重负让${his} ${thighsAdj}的屁股和大腿浸满了粘稠的精液，顺着${his} ${legsAdj} ${legs}流下。`);
				}
			} else {
				r.push(`但你知道 ${he} 想要让 ${his} ${buttAdj} 的屁股和你的精液参与进来，如果你的高潮能产生更多体积的话。`);
			}
		} else if (slave.fetish === "boobs" && slave.fetishKnown === 1 && slave.fetishStrength >= 60) {
			r.push(`你最终在 ${his} ${skin} ${feet} 上高潮`);
			if (V.PC.balls >= 9) {
				r.push(r.pop() + `，${legsAdj} ${legs}，甚至连${his} ${belly}的肚子也灌满了你巨量的精液`);
			} else if (V.PC.balls >= 5) {
				r.push(`而且 ${legsAdj} ${legs} 着你大量的精液`);
			}
			r.push(r.pop() + `, and ${he}`);
			if (slave.boobs < 300) {
				r.push(`捏住 ${his} 挺立的乳头`);
			} else if (slave.boobs < 500) {
				r.push(`将${his}的${hands}在${his}的小胸前摩擦`);
			} else {
				r.push(`紧紧挤压 ${his} ${boobs} 的乳房`);
			}
			r.push(`一边愉悦地呻吟。`);
		} else if (slave.fetish === "sadist" && slave.fetishKnown === 1 && slave.fetishStrength >= 60) {
			r.push(`你最终在 ${his} ${skin} ${feet} 上高潮`);
			if (V.PC.balls >= 9) {
				r.push(r.pop() + `，${legsAdj} ${legs}，甚至连${his} ${belly}的肚子也灌满了你巨量的精液`);
			} else if (V.PC.balls >= 5) {
				r.push(`而且 ${legsAdj} ${legs} 着你大量的精液`);
			}
			r.push(r.pop() + `，${he}轻轻倒吸一口气，在你用精液弄脏${his} ${feet}时居高临下地笑了。`);
		} else if (slave.fetish === "dom" && slave.fetishKnown === 1 && slave.fetishStrength >= 60) {
			r.push(`你最终在 ${his} ${skin} ${feet} 上高潮`);
			if (V.PC.balls >= 9) {
				r.push(r.pop() + `，${legsAdj} ${legs}，甚至连${his} ${belly}的肚子也灌满了你巨量的精液`);
			} else if (V.PC.balls >= 5) {
				r.push(`而且 ${legsAdj} ${legs} 着你大量的精液`);
			}
			r.push(r.pop() + `，${he}轻轻倒吸一口气，紧紧把你的阴茎夹在${his} ${feet}之间，而你则把精液射在了${him}上。`);
		} else if (slave.fetish === "pregnancy" && slave.fetishKnown === 1 && slave.fetishStrength >= 60) {
			r.push(`当你开始射精时，${slave.slaveName}将${his}的手从${his}的腹部移到`);
			if (slave.vagina >= 0) {
				r.push(`暴露 ${his} 的阴道并展开 ${his}`);
				if (slave.labia === 3) {
					r.push(`extremely large`);
				} else if (slave.labia === 2) {
					r.push(`large`);
				} else if (slave.labia === 1) {
					r.push(`pretty`);
				} else {
					r.push(`minimal`);
				}
				r.push(`用阴唇展示${he}想要射精的位置。`);
			} else if (slave.mpreg === 1) {
				r.push(`expose ${his}`);
				if (slave.anus > 3 ) {
					r.push(`gaping`);
				} else if (slave.anus > 2 ) {
					r.push(`very loose`);
				} else if (slave.anus > 1 ) {
					r.push(`loose`);
				} else if (slave.anus > 0 ) {
					r.push(`tight`);
				} else {
					r.push(`virgin`);
				}
				r.push(`肛门以示 ${he} 想要射精的位置。`);
			} else {
				r.push(`hug ${his} 胃里。`);
			}
			r.push(`你的高潮横扫过 ${his} ${skin}`);
			if (V.PC.balls >= 9) {
				r.push(`${feet}, ${legsAdj} ${legs}, and even ${his} ${belly} 肚子上都留下了你沉重的痕迹。${He} 在 ${his} ${hands} 上面滑动，穿过 ${his} 肚子上的精液，将精液按摩进 ${his} 的皮肤中。`);
			} else if (V.PC.balls >= 5) {
				r.push(`${feet}和${legsAdj}${legs}。`);
			} else {
				r.push(`${feet}.`);
			}
		} else {
			r.push(`你最终在 ${his} ${skin} ${feet} 上高潮`);
			if (V.PC.balls >= 9) {
				r.push(r.pop() + `，${legsAdj} ${legs}，甚至连${his} ${belly}的肚子也灌满了你巨量的精液`);
			} else if (V.PC.balls >= 5) {
				r.push(`而且 ${legsAdj} ${legs} 着你大量的精液`);
			}
			r.push(r.pop() + `, and ${he} moans softly in pleasure as ${he} feels your hot semen run down ${his} ${hasBothLegs(slave) ? `soles` : `sole`}.`);
		}
	}

	// Extra 3: devoted perverted slave giggles and orgasms
	if (slave.fetish !== Fetish.MINDBROKEN && canWalk(slave) && slave.sexualQuirk === "perverted" && slave.devotion >= 60 && !(slave.fetish === "cumslut" && slave.fetishKnown === 1 && slave.fetishStrength >= 60)) {
		r.push(`${He}在享受着脚job，但你射出的精液带来的感觉`);
		if (slave.fetish === "buttslut" && slave.fetishKnown === 1 && slave.fetishStrength >= 60 && V.PC.balls >= 5) {
			r.push(`${his} 的屁股和大腿引发了 ${his} 自己强烈的高潮，${his} ${thighsAdj} ${legs} 颤抖着`);
			if (slave.dick > 0) {
				if (slave.vagina >= 0) {
					if (cumAmount(slave) > 20) {
						r.push(`${his} ${dickAdj} 的阴茎喷出大量精液，`);
						if (slave.scrotum > 0) {
							r.push(`肿胀的${ballsDesc}睾丸在${his}的大腿之间鼓起，`);
						}
						if (slave.vaginaLube === 1) {
							r.push(`wet`);
						} else if (slave.vaginaLube === 2) {
							r.push(`dripping wet`);
						}
						r.push(`阴道和肛门紧缩着，${he}在地板上制造出一滩精液，每次痉挛时都会溅起水花。`);
					} else {
						r.push(`${his} ${dickAdj} 的阴茎喷出 ${his} 股精液，${his}`);
						if (slave.vaginaLube === 1) {
							r.push(`wet`);
						} else if (slave.vaginaLube === 2) {
							r.push(`dripping wet`);
						}
						r.push(`阴道和肛门紧缩。`);
					}
				} else {
					if (cumAmount(slave) > 20) {
						r.push(`${he} 次击打 ${his} ${dickAdj} 阴茎,`);
						if (slave.scrotum > 0) {
							r.push(`肿胀的${ballsDesc}睾丸在${his}的大腿之间鼓起，`);
						}
						r.push(`肛门紧缩，${his} 巨量精液哗啦一声溅落在地板上。`);
					} else {
						r.push(`${he}抚摸着${his}的${dickAdj}的阴茎，肛门紧缩着，随着${his}的精液喷溅到地板上。`);
					}
				}
			} else if (slave.vagina >= 0) {
				r.push(`${he} 愉悦地呻吟着，${his}`);
				if (slave.vaginaLube === 1) {
					r.push(`wet`);
				} else if (slave.vaginaLube === 2) {
					r.push(`dripping wet`);
				}
				r.push(`阴道和肛门在${he}试图站立时紧缩。`);
			} else {
				r.push(`${he}快感地呻吟着，肛门随着${he}试图站稳而搏动。`);
			}
		} else {
			r.push(`${his} ${legs}`);
			if (V.PC.balls >= 2) {
				r.push(`and belly`);
			}
			r.push(`引发 ${his} 自己强烈的高潮，甚至无需自慰。`);
			if (slave.dick > 0) { // dick shoots
				if (cumAmount(slave) > 20) { // huge load
					r.push(`${His} ${dickAdj} 的阴茎喷出大量精液，将 ${his} 自己的精液添加到 ${his} 的身体上，使这名奴隶几乎从头到脚都覆盖着精液。`);
				} else {
					r.push(`${His} ${dickAdj} 把 ${his} 的肚子和 ${boobs} 的胸部弄得到处都是，${he} 嘻嘻地笑着，发出一阵阵喘息声。`);
				}
			} else if (slave.vagina >= 0) {
				r.push(`${He} 向后仰起身子，愉悦地呻吟着，露出 ${his}`);
				if (slave.vaginaLube === 1) {
					r.push(`wet`);
				} else if (slave.vaginaLube === 2) {
					r.push(`dripping wet`);
				}
				r.push(`阴道和肛门紧缩。`);
			} else {
				r.push(`${He} 向后仰身，愉悦地呻吟着，露出${his} 正在收缩跳动的肛门。`);
			}
		}
		if (slave.vaginaLube >= 1) {
			r.push(`${he}离开后，你发现一个`);
			if (slave.vaginaLube >= 2) {
				r.push(`large`);
			}
			r.push(`你桌上${he}坐过的地方留下一滩淫水。`);
		}
	}

	if (slave.fetish === "cumslut" && slave.fetishKnown === 1 && slave.fetishStrength >= 60) {
		if (V.PC.balls > 5) {
			if (slave.dick > 0) {
				if (cumAmount(slave) > 20) {
					if (slave.scrotum > 0) {
						r.push(`${His}的${ballsDesc}明显搏动着，当`);
					} else {
						r.push(`${His}`);
					}
					r.push(`${dickAdj} 精液喷射出大量精液，将 ${his} 自己的精液添加到 ${his} 身体上，使奴隶全身被精液覆盖。${His} 的眼睛被一层厚厚的精液紧紧闭上，仅凭此就可以判断出`);
					if (slave.chastityPenis === 1) {
						r.push(`${his} 的阴茎即使在没有刺激的笼子里仍在射精，`);
					} else {
						r.push(`furiously ${he} 正在自慰，`);
					}
					r.push(`${he}再开心不过了。`);
				} else {
					r.push(`${His} ${dickAdj} 的阴茎射精在 ${his} 的腹部和 ${boobs} 的胸部，${he} 嘻嘻笑着发出喘息声，伴随着清晰的啪嗒声。${He} 被精液溅得到处都是，脸上涂满了你的精液，而且看起来`);
					if (canSmell(slave)) {
						r.push(`${his}的鼻孔拼命吸入那令人迷醉的气味，并`);
					}
					r.push(`how`);
					if (slave.chastityPenis === 1) {
						r.push(`${his}的阴茎即使在没有刺激的笼子里，仍然因高潮而颤抖，`);
					} else {
						r.push(`${he} 无法停止手淫，`);
					}
					r.push(`${he}再开心不过了。`);
				}
			} else if (slave.vagina >= 0) {
				r.push(`${He}向后仰身，愉悦地呻吟着，${his}`);
				if (slave.vaginaLube === 1) {
					r.push(`wet`);
				} else if (slave.vaginaLube === 2) {
					r.push(`dripping wet`);
				}
				r.push(`阴道和肛门紧缩。${He}全身溅满了精液，脸上涂满了你的精液，而且从`);
				if (canSmell(slave)) {
					r.push(`${his}的鼻孔拼命吸着你的气味，`);
				}
				r.push(`怎么${he}停不下来地自慰，${he}却感到无比开心。`);
			} else {
				r.push(`${He} 向后仰去，愉悦地呻吟，肛门跳动着。${He} 身上满是精液，脸上涂满了你的精液，从`);
				if (canSmell(slave)) {
					r.push(`${his}的鼻孔拼命吸着你的气味，`);
				}
				r.push(`怎么${he}停不下来地自慰，${he}却感到无比开心。`);
			}
		} else {
			r.push(`${slave.slaveName}`);
			r.push(`俯身擦拭掉${his}${feet}上的精液，迅速将其带入${his}的口中，面带幸福的表情，而${he}`);
			if (canTaste(slave)) {
				r.push(`tastes`);
			} else {
				r.push(`feels`);
			}
			r.push(`你的精液和愉悦的叹息。`);
		}
	}
	App.Events.addParagraph(node, r);
	return node;
};
