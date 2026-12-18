/**
 * @param {FC.SlaveState} slave
 * @param {"canine"|"hooved"|"feline"} type
 * @param {FC.SlaveActs} act
 * @returns {DocumentFragment}
 */
App.Interact.fAnimal = function(slave, type, act) {
	const frag = new DocumentFragment();

	const {
		He, His,
		he, him, his, girl
	} = getPronouns(slave);

	/** @enum {string} */
	const Acts = {
		VAGINAL: "vaginal",
		ANAL: "anal",
		ORAL: "oral",
	};

	const approvingFetishes = [Fetish.MASOCHIST, Fetish.HUMILIATION, Fetish.BESTIALITY, "perverted", "sinful"];	// not strictly fetishes, but approvingFetishesAndBehavioralQuirksAndSexualQuirks doesn't have the same ring to it

	/** @type {App.Entity.Animal} */
	const animal = getAnimal(V.active[type]);

	/** @type {0|1|2} */
	let hole;
	/** @type {string} */
	let fetishDesc;
	/** @type {() => string} */
	let orifice;

	const anAnimal = `${animal.articleAn} ${animal.name}`;
	const hasFuckedAnimals = slave.partners.has(SID.ANIMAL);

	seX(slave, act, "animal");

	const slaveApproves =
		approvingFetishes.includes(slave.fetish) ||
		approvingFetishes.includes(slave.sexualQuirk) ||
		approvingFetishes.includes(slave.behavioralQuirk) ||
		slave.fetish === Fetish.BUTTSLUT && act === Acts.ANAL ||
		slave.fetish === Fetish.CUMSLUT && act === Acts.ORAL ||
		slave.sexualQuirk === "gagfuck queen" && act === Acts.ORAL;

	switch (act) {
		case Acts.ORAL:
			orifice = () => either("mouth", "throat");
			break;
		case Acts.VAGINAL:
			orifice = () => either("pussy", "cunt", "slit");
			hole = 0;
			break;
		case Acts.ANAL:
			orifice = () => either("asshole", "rectum");
			hole = 1;
			break;
		default:
			throw new Error(`Unexpected act type '${act}' in fAnimal()`);
	}

	if (slave.fetish === Fetish.CUMSLUT && act === Acts.ORAL) {
		fetishDesc = `getting to drink more cum`;
	} else if (slave.fetish === Fetish.HUMILIATION) {
		fetishDesc = `committing such a humiliating act`;
	} else if (slave.fetish === Fetish.BUTTSLUT && act === Acts.ANAL) {
		fetishDesc = `getting to take a cock up ${his} ass`;
	} else if (slave.fetish === Fetish.MASOCHIST) {
		fetishDesc = `committing such a painful act`;
	} else if (slave.fetish === Fetish.BESTIALITY) {
		fetishDesc = `fucking an animal`;
	} else if (slave.sexualQuirk === "perverted") {
		fetishDesc = `committing such a perverted act`;
	} else if (slave.sexualQuirk === "gagfuck queen" && act === Acts.ORAL) {
		fetishDesc = `getting to suck more dick`;
	} else if (slave.behavioralQuirk === "sinful") {
		fetishDesc = `committing such a sinful act`;
	}

	const text = new SpacedTextAccumulator(frag);

	text.push(
		intro(),
		setup(),
		consummation(),
	);

	if (act === Acts.VAGINAL) {
		slave.vagina = Math.max(slave.vagina, animal.dick.size);
	} else if (act === Acts.ANAL) {
		// @ts-ignore
		slave.anus = Math.max(slave.anus, stretchedAnusSize(animal.dick.size));
	}

	if (act !== Acts.ORAL && canGetPregnant(slave) && canBreed(slave, animal)) {
		knockMeUp(slave, 5, hole, -8);
	}

	if (random(1, 100) > 100 + slave.devotion && slave.energy < 95) {
		text.push(slaveGainsFlaw());
	} else if (slave.devotion > 20) {
		text.push(slaveGainsQuirk());
	}
	if (random(100) > 10 &&
		slave.fetish === Fetish.NONE ||
		(!approvingFetishes.includes(slave.fetish) && slave.fetishStrength < 60)) {
		text.push(slaveGainsFetish());
	}

	if (V.postSexCleanUp) {
		text.push(cleanup());
	}

	text.toParagraph();

	return frag;

	// Text Functions

	function intro() {
		const text = [];

		if (canWalk(slave)) {
			text.push(`你唤 ${him} over and`);
		} else {
			text.push(`You order another slave to bring ${slave.slaveName} over. Once ${he} is situated, you`);
		}

		text.push(`tell ${him} you want to watch ${him} ${act === Acts.ORAL
			? `suck off`
			: act === Acts.VAGINAL
				? `get fucked by`
				: `get fucked in the ass by`} ${anAnimal}.`);

		if (slave.fetish === Fetish.MINDBROKEN) {
			text.push(`${slave.slaveName} nods ${his} head dumbly, ${his} eyes vacant${!canSee(slave) ? ` as always` : ``}.`);
		} else {
			if (slave.devotion > 50) {
				if (act === Acts.ORAL) {
					if (slaveApproves) {
						text.push(`${slave.slaveName}'s 脸上明显因想到……而露出喜色 ${fetishDesc}`);
						if (slave.fetish !== Fetish.BESTIALITY) {
							text.push(text.pop() + `, even if it's ${anAnimal}${slave.fetish === Fetish.CUMSLUT ? `'s cum` : ` that ${he} has to suck off`}`);
						}
						text.push(text.pop() + `.`);
					} else {
						text.push(`${slave.slaveName} 明显因想到必须吞下 ${anAnimal} 的精液而脸色苍白，`);
						if (!hasFuckedAnimals) {
							text.push(`尤其是因为 ${he} 以前从未和动物发生过关系，`);
						}
						text.push(`但${he}对你如此忠诚，以至于${he}不情愿地同意了。`);
					}
				} else {
					if ((act === Acts.VAGINAL && slave.vagina > 0) ||
						(act === Acts.ANAL && slave.anus > 0)) {
						if (slaveApproves) {
							text.push(`${slave.slaveName}一想到${fetishDesc}，脸上明显露出喜色，哪怕那根鸡巴是${anAnimal}的。`);
						} else {
							if (hasFuckedAnimals) {
								text.push(`这并不是${he}第一次必须与动物发生性关系，而${he}也愿意为你做任何事情，这与${he}漫不经心地同意是一致的。`);
							} else {
								text.push(`${slave.slaveName}看起来明显不安——这可以理解，因为${he}从未与动物发生过性关系——但因为如此关注你的意愿，${he}不情愿地同意了。`);
							}
						}
					} else {
						if (slaveApproves) {
							text.push(`${slave.slaveName}一想到${fetishDesc}，脸上就明显露出喜色，不过${he}想到要把${his}童贞献给一只动物时，似乎有些犹豫。`);
						} else {
							text.push(`${slave.slaveName} 想到要……就显得明显动摇 ${his} precious ${!canDoVaginal(slave) ? `anal ` : ``}贞操被动物夺走，但对你意愿如此体贴周到，以至于 ${he} 最终同意了。`);
						}
					}
				}
			} else if (slave.devotion > 20) {
				if (act === Acts.ORAL) {
					if (slaveApproves) {
						if (slave.fetish === Fetish.CUMSLUT) {
							if (slave.fetishStrength > 60) {
								text.push(`${slave.slaveName}如此喜欢精液，以至于即使使用动物作为来源也无法阻止${him}，而${he}也愉快地同意了。`);
							} else {
								text.push(`${slave.slaveName} 喜欢精液，你可以看到 ${his} 的脑海中正在展开一场战斗，${he} 努力将 ${his} 的癖好与吸吮 ${anAnimal} ${animal.name} 的想法协调一致。`);
							}
						} else {
							text.push(`${slave.slaveName} 对给动物口交的想法不太热衷，但一想到 ${fetishDesc}，就足以让 ${him} 顺从。`);
						}
					} else {
						text.push(`${slave.slaveName}徒劳地试图掩饰${his}想到要给动物口交时的恐惧，`);
						if (!hasFuckedAnimals) {
							text.push(`尤其是因为 ${he} 以前从未和动物发生过关系，`);
						}
						text.push(`但${his}很快恢复了镇定。`);
					}
				} else {
					if (
						(act === Acts.VAGINAL && slave.vagina > 0) ||
							(act === Acts.ANAL && slave.anus > 0)
					) {
						if (slaveApproves) {
							text.push(`${slave.slaveName} 看起来对与动物发生关系这个想法并不太感兴趣 ${hasFuckedAnimals ? `again` : ``}，但一想到${fetishDesc}，似乎就足以赢得${him}的心。`);
						} else {
							if (hasFuckedAnimals) {
								text.push(`这并不是${he}第一次必须与动物发生关系，但你可以看出${he}对这个想法仍然不是很兴奋。`);
							} else {
								text.push(`${slave.slaveName}试图徒劳地掩饰${his}对与动物发生关系的恐惧，但很快恢复了${his}的镇定。`);
							}
						}
					} else {
						if (slaveApproves) {
							text.push(`显然，${slave.slaveName}对拥有${his} ${act === Acts.ANAL ? `anal ` : ``}童贞被${anAnimal}夺走，但一想到${fetishDesc}，就足以让人同意顺从。`);
						} else {
							text.push(`${slave.slaveName}试图徒劳地掩饰${his}对想到拥有${his}珍贵${act === Acts.ANAL ?`rosebud` : `pearl`}被野兽夺走，但很快恢复了${his}的镇定。`);
						}
					}
				}
			} else if (slave.devotion >= -20) {
				if (act === Acts.ORAL) {
					if (slaveApproves) {
						text.push(`${slave.slaveName}起初一想到给动物口交便一脸厌恶，但随之而来的${fetishDesc}似乎又在${him}心中点燃了一小簇情欲之火。`);
					} else {
						if (hasFuckedAnimals) {
							text.push(`这并不是${he}第一次必须与动物发生关系，你可以看出${his}之前经历的记忆正在涌回，使${he}变得苍白。`);
						} else {
							text.push(`${slave.slaveName} 徒劳地试图掩饰 ${his} 对给动物口交这一想法的恐惧${canWalk(slave) ? `, 而只有更严厉惩罚的威胁才能让 ${him} from running away as fast as ${he} can` : ``}.`);
						}
					}
				} else {
					if ((act === Acts.VAGINAL && slave.vagina > 0) || (act === Acts.ANAL && slave.anus > 0)) {
						if (slaveApproves) {
							text.push(`${slave.slaveName}一开始对与动物交配的想法感到厌恶，但想到随之而来的${fetishDesc}似乎在${him}心中点燃了一丝欲望的火焰。`);
						} else {
							if (hasFuckedAnimals) {
								text.push(`这并不是${he}第一次必须与动物发生关系，你可以看出${his}之前经历的记忆正在涌回，使${he}变得苍白。`);
							} else {
								text.push(`${slave.slaveName}试图徒劳地隐藏${his}对与动物交配的恐惧${canWalk(slave) ? `, 而只有更严厉惩罚的威胁才能让 ${him} from running away as fast as ${he} can` : ``}.`);
							}
						}
					} else {
						if (slaveApproves) {
							text.push(`显然，${slave.slaveName}对拥有${his} ${act === Acts.ANAL ? `anal ` : ``}童贞被${anAnimal}夺走，但一想到${fetishDesc}，就足以让人同意顺从。`);
						} else {
							text.push(`${slave.slaveName}试图徒劳地掩饰${his}对想到拥有${his}珍贵${act === Acts.ANAL ?`rosebud` : `pearl`} taken by a beast${canWalk(slave) ? `, 而只有更严厉惩罚的威胁才能让 ${him} from running away as fast as ${he} can` : ``}.`);
						}
					}
				}
			} else {
				text.push(`${slave.slaveName}的脸扭曲成${slave.devotion < -50 ? `hatred, anger, and disgust` : `anger and disgust`}, ${canWalk(slave)
					? `只有以更严厉的惩罚相威胁，才足以阻止 ${him} from running out of the room`
					: `but ${he} knows ${he} is powerless to stop you`}.`);
			}
		}

		return text.join(' ');
	}

	function setup() {
		const text = [];

		if (slave.devotion > 50) {
			if (act === Acts.ORAL) {
				text.push(`你让 ${him} 先跪在地板上，然后叫来了 ${animal.name}。野兽缓缓走向奴隶，${he} 在那里等待着，当奴隶伸手开始抚摸它以开始让动物变得坚硬的过程时，${animal.name} 显得毫不在意。一旦 ${slave.slaveName} 变得足够坚硬，${his} 就拿起它的阴茎，开始轻轻舔舐，最后将它放入自己的口中。`);
			} else {
				text.push(`你有${him} ${App.Data.clothes.get(slave.clothes).exposure <= 3 ? `take off ${his} clothes and ` : ``}趴到地上，屁股高高撅起，然后才把${animal.name}叫进来。那头野兽慢悠悠地走到奴隶身后，它那动物般的脑子只用了短短片刻就明白，自己正对着的是一个需要灌满种子的温热洞穴。`);
			}

			switch (animal.name) {
				case V.active.canine:
					if (act === Acts.ORAL) {
						if (slaveApproves) {
							text.push(`奴隶似乎很快就释怀了此刻插在${his}嘴里的阴茎属于一头犬类这一事实，因为${his}更多的肉欲开始涌起。`);
						} else {
							text.push(`奴隶明显作呕，因为${hasFuckedAnimals ? `strange` : `unfamiliar`}${anAnimal}肉棒的质感填满了它，随着野兽一挺，发出一声呻吟，灌满了${his}的喉咙。`);
						}
					} else {
						if (canWalk(slave)) {
							text.push(`那只犬科动物攀爬上去骑到${slave.slaveName}身上，爪子抠进${his}的皮肉，引得${girl}尖叫起来。`);
						} else {
							text.push(`那只狗先好奇地嗅了嗅，然后将它巨大的阴茎对准了${slave.slaveName}的${orifice()}。`);
						}

						text.push(`需要尝试几次，但${animal.name}终于成功将阴茎插入了${his} ${slaveApproves && act === Acts.VAGINAL ?`wet ` : ``}${orifice()}.`);
					}
					break;
				case V.active.hooved:
					if (act === Acts.ORAL) {
						if (slaveApproves) {
							text.push(`奴隶似乎很快就释怀了此刻插在${his}嘴里的阴茎并非人类所有这一事实，因为${his}更多的肉欲开始涌起。`);
						} else {
							text.push(`奴隶明显作呕，因为${hasFuckedAnimals ? `strange` : `unfamiliar`}${anAnimal}肉棒的质感填满了它，随着野兽一挺，发出一声呻吟，将${his}可怜的喉咙撑到了极限。`);
						}
					} else {
						text.push(`${slave.slaveName} 发出一声悠长而拖沓的娇吟，巨大的阴茎`, slave.vagina < 4 ? `<span class="change positive">伸展</span>` : `fills`, ` ${his} ${orifice()} 几乎到了崩溃的边缘。`);
					}
					break;
				case V.active.feline:
					if (act === Acts.ORAL) {
						if (slaveApproves) {
							text.push(`奴隶似乎很快就释怀了此刻含在${his}嘴里的阴茎属于${anAnimal}这件事，因为${his}更强烈的肉欲涌了上来。`);
						} else {
							text.push(`奴隶明显作呕，因为${hasFuckedAnimals ? `strange` : `unfamiliar`}${anAnimal}肉棒的质感填满了它，随着野兽一挺，发出一声呻吟，棒身上的倒刺把${his}的嘴内壁摩擦得生疼。`);
						}
					} else {
						text.push(`${slave.slaveName} 发出一声痛苦的尖叫，因为带刺的阴茎正进入 ${his} 的 ${orifice()} 中。`);
					}
					break;
				default:
					throw new Error(`fAnimal()中出现意外的动物类型“${animal}”`);
			}

			if (act !== Acts.ORAL) {
				text.push(virginityCheck(act));
			}
		} else if (slave.devotion > 20) {
			if (act === Acts.ORAL) {
				text.push(`你让${him}跪在地上，然后叫来${animal.name}。野兽缓缓走向奴隶，${he}在那里等待，当奴隶犹豫着伸手开始抚摸它以开始让动物变得兴奋时，野兽几乎没有任何反应。一旦${animal.name}足够兴奋，${slave.slaveName}便拿起它的阴茎，在短暂地坚定${his}的决心后，开始舔舐几次，然后将其放入${his}的口中。`);
			} else {
				text.push(`你告诉${him}去 ${App.Data.clothes.get(slave.clothes).exposure <= 3 ? `take off ${his} clothes and ` : ``}趴到地上，屁股翘起，然后把${animal.name}叫来。那野兽慢悠悠地走到奴隶身后，它那动物般的脑子只花了几秒钟就明白，自己正对着的是一个需要灌满种子的温暖洞穴。`);
			}

			switch (animal.name) {
				case V.active.canine:
					if (type === Acts.ORAL) {
						if (slaveApproves) {
							text.push(`尽管奴隶似乎仍然对吸吮动物有所保留，但${he}似乎很快就会忘记，${his}嘴里的那根阴茎属于${anAnimal}，一旦${his}的兽性欲望被激发出来。`);
						} else {
							text.push(`奴隶明显作呕，因为${hasFuckedAnimals ? `strange` : `unfamiliar`} ${anAnimal}肉棒上的纹理填满了它，你感觉${he}开始重新评估${he}到底有多想避免惩罚。`);
						}
					} else {
						if (canWalk(slave)) {
							text.push(`那只犬科动物攀爬上去骑到${slave.slaveName}身上，爪子抠进${his}的皮肉，引得${girl}尖叫起来。`);
						} else {
							text.push(`那只狗先好奇地嗅了嗅，然后将它巨大的阴茎对准了${slave.slaveName}的${orifice()}。`);
						}

						text.push(`需要尝试几次，但${animal.name}终于成功将阴茎插入了${his} ${slaveApproves && act === Acts.VAGINAL ?`wet ` : ``}${orifice()}.`);
					}
					break;
				case V.active.hooved:
					if (type === Acts.ORAL) {
						if (slaveApproves) {
							text.push(`尽管奴隶似乎仍然对吮吸 ${anAnimal} 有些犹豫，但 ${he} 很快就会忘记 ${his} 嘴里的那根阴茎并不是人类的，一旦 ${his} 的兽性欲望被激发。`);
						} else {
							text.push(`奴隶明显作呕，因为${hasFuckedAnimals ? `strange` : `unfamiliar`} ${anAnimal}肉棒上的纹理填满了它，你感觉${he}开始重新评估${he}到底有多想避免惩罚。`);
						}
					} else {
						text.push(`${slave.slaveName} 发出一声悠长而拖沓的呻吟，巨大的阴茎`, slave.vagina < 4 ? `<span class="change positive">伸展</span>` : `fills`, ` ${his} ${orifice()} 几乎到了崩溃的边缘。`);
					}
					break;
				case V.active.feline:
					if (type === Acts.ORAL) {
						if (slaveApproves) {
							text.push(`尽管奴隶似乎仍然对吸吮动物有所保留，但${he}似乎很快就会忘记，${his}嘴里的那根阳具属于一只猫科动物，一旦${his}的兽欲被激发出来。`);
						} else {
							text.push(`奴隶明显作呕，因为${hasFuckedAnimals ? `strange` : `unfamiliar`} ${anAnimal}那根带倒刺的鸡巴的纹理填满了它，你感觉${he}开始重新评估${he}到底有多想避免惩罚。`);
						}
					} else {
						text.push(`${slave.slaveName} 发出一声痛苦的尖叫，因为带刺的阴茎正进入 ${his} 的 ${orifice()} 中。`);
					}
					break;
				default:
					throw new Error(`fAnimal()中出现意外的动物类型“${animal}”`);
			}

			if (act !== Acts.ORAL) {
				text.push(virginityCheck(act));
			}
		} else if (slave.devotion > -20) {
			if (act === Acts.ORAL) {
				text.push(`你强迫${him}跪在地上，然后叫来${animal.name}。野兽缓缓走向奴隶，${he}在那里等待，当奴隶不情愿地伸手开始抚摸它以开始让动物变得兴奋时，野兽几乎没有任何反应。一旦${animal.name}足够兴奋，${slave.slaveName}便拿起它的阴茎，开始舔舐几次，然后终于将其放入${his}的口中。`);
			} else {
				text.push(`你强迫${him}去${App.Data.clothes.get(slave.clothes).exposure <= 3 ? `take off ${his} clothes and ` : ``}趴到地上，屁股高高撅起，然后才把${animal.name}叫进来。那头野兽慢悠悠地走到奴隶身后，它那动物般的脑子只用了短短片刻就明白，自己正对着的是一个需要灌满种子的温热洞穴。`);
			}

			switch (animal.name) {
				case V.active.canine:
					if (type === Acts.ORAL) {
						if (slaveApproves) {
							text.push(`尽管奴隶似乎仍然对吸吮动物有所保留，但${he}似乎很快就会忘记，${his}嘴里的那根阴茎属于${anAnimal}，一旦${his}的兽性欲望被激发出来。`);
						} else {
							text.push(`奴隶明显作呕，因为${hasFuckedAnimals ? `strange` : `unfamiliar`} ${anAnimal}肉棒上的纹理填满了它，你感觉${he}开始重新评估${he}到底有多想避免惩罚。`);
						}
					} else {
						if (canWalk(slave)) {
							text.push(`那只犬科动物攀爬上去骑到${slave.slaveName}身上，爪子抠进${his}的皮肉，引得${girl}尖叫起来。`);
						} else {
							text.push(`那只狗先好奇地嗅了嗅，然后将它巨大的阴茎对准了${slave.slaveName}的${orifice()}。`);
						}

						text.push(`需要尝试几次，但${animal.name}终于成功将阴茎插入了${his} ${slaveApproves && act === Acts.VAGINAL ?`wet ` : ``}${orifice()}.`);
					}
					break;
				case V.active.hooved:
					if (type === Acts.ORAL) {
						if (slaveApproves) {
							text.push(`尽管奴隶似乎仍然对吮吸 ${anAnimal} 有些犹豫，但 ${he} 很快就会忘记 ${his} 嘴里的那根阴茎并不是人类的，一旦 ${his} 的兽性欲望被激发。`);
						} else {
							text.push(`奴隶明显作呕，因为${hasFuckedAnimals ? `strange` : `unfamiliar`} ${anAnimal}肉棒上的纹理填满了它，你感觉${he}开始重新评估${he}到底有多想避免惩罚。`);
						}
					} else {
						text.push(`${slave.slaveName} 发出一声悠长而拖沓的呻吟，巨大的阴茎`, slave.vagina < 4 ? `<span class="change positive">伸展</span>` : `fills`, ` ${his} ${orifice()} 几乎到了崩溃的边缘。`);
					}
					break;
				case V.active.feline:
					if (type === Acts.ORAL) {
						if (slaveApproves) {
							text.push(`尽管奴隶似乎仍然对吸吮动物有所保留，但${he}似乎很快就会忘记，${his}嘴里的那根阳具属于一只猫科动物，一旦${his}的兽欲被激发出来。`);
						} else {
							text.push(`奴隶明显作呕，因为${hasFuckedAnimals ? `strange` : `unfamiliar`} ${anAnimal}那根带倒刺的鸡巴的纹理填满了它，你感觉${he}开始重新评估${he}到底有多想避免惩罚。`);
						}
					} else {
						text.push(`${slave.slaveName} 发出一声痛苦的尖叫，因为带刺的阴茎正进入 ${his} 的 ${orifice()} 中。`);
					}
					break;
				default:
					throw new Error(`fAnimal()中出现意外的动物类型“${animal}”`);
			}

			if (act !== Acts.ORAL) {
				text.push(virginityCheck(act));
			}
		} else {
			if (act === Acts.ORAL) {
				text.push(`你必须亲自强迫${him}跪在地上，然后叫来${animal.name}。野兽缓缓走向奴隶，${he}被束缚在那里，当另一个奴隶伸手开始抚摸它以开始让动物变得兴奋时，野兽几乎没有任何反应。一旦${animal.name}足够兴奋，奴隶便拿起它的阴茎，将其对准${slave.slaveName}的嘴巴。动物不需要任何催促，便将自己插入${his}被环状口套束缚的口中。`);
			} else {
				text.push(`你必须强行迫使${him} ${App.Data.clothes.get(slave.clothes).exposure <= 3 ? `take off ${his} clothes and ` : ``} 趴到地上，屁股撅起，${his}的手腕和脚踝被束缚住，然后叫来${animal.name}。那头野兽慢慢踱步到奴隶身边，它那动物般的脑子只用了几秒就意识到，自己身后站着的不过是一个需要被精液填满的温暖洞穴。`);
			}

			switch (animal.name) {
				case V.active.canine:
					if (type === Acts.ORAL) {
						if (slaveApproves) {
							text.push(`奴隶恶狠狠地瞪着你，如同 ${he} 将犬科动物的整根阴茎完全吞入 ${his} mouth, but ${slave.dick
								? canAchieveErection(slave)
									? `${his} fully-erect dick`
									: `the precum leaking from ${his} dick`
								: slave.vagina > -1
									? `a slight sheen on ${his} pussylips`
									: `a slight blush to ${his} cheeks`}\n\t\t\t\t\t\t\t\t\t告诉你${he}很享受这个，至少有一点。`);
						} else {
							text.push(`奴隶明显作呕，因为${hasFuckedAnimals ? `strange` : `unfamiliar`}${anAnimal}阴茎的质感填满了它，你觉得如果${he}此刻不是被绑得死死的，${he}早就逃走了。`);
						}
					} else {
						if (canWalk(slave)) {
							text.push(`那只犬科动物攀爬上去骑到${slave.slaveName}身上，爪子抠进${his}的皮肉，引得${girl}尖叫起来。`);
						} else {
							text.push(`那只狗先好奇地嗅了嗅，然后将它巨大的阴茎对准了${slave.slaveName}的${orifice()}。`);
						}

						text.push(`需要尝试几次，但${animal.name}终于成功将阴茎插入了${his} ${slaveApproves && act === Acts.VAGINAL ?`wet ` : ``}${orifice()}.`);
					}
					break;
				case V.active.hooved:
					if (type === Acts.ORAL) {
						if (slaveApproves) {
							text.push(`奴隶恶狠狠地瞪着你，如同 ${he} takes the full length of the ${animal.name}'s cock in ${his} mouth, but ${slave.dick
								? canAchieveErection(slave)
									? `${his} fully-erect dick`
									: `the precum leaking from ${his} dick`
								: slave.vagina > -1
									? `a slight sheen on ${his} pussylips`
									: `a slight blush to ${his} cheeks`}\n\t\t\t\t\t\t\t\t\t告诉你${he}很享受这个，至少有一点。`);
						} else {
							text.push(`奴隶明显作呕，因为${hasFuckedAnimals ? `strange` : `unfamiliar`}${anAnimal}阴茎的质感填满了它，你觉得如果${he}此刻不是被绑得有点动弹不得，${he}早就逃走了。`);
						}
					} else {
						text.push(`${slave.slaveName} 发出一声令人毛骨悚然的尖叫，巨大的阴茎`, slave.vagina < 4 ? `<span class="change positive">伸展</span>` : `fills`, ` ${his} ${orifice()} 几乎到了崩溃的边缘。`);
					}
					break;
				case V.active.feline:
					if (type === Acts.ORAL) {
						if (slaveApproves) {
							text.push(`奴隶恶狠狠地瞪着你，如同 ${he} 将猫科动物的整根阴茎完全吞入 ${his} mouth, but ${slave.dick
								? canAchieveErection(slave)
									? `${his} fully-erect dick`
									: `the precum leaking from ${his} dick`
								: slave.vagina > -1
									? `a slight sheen on ${his} pussylips`
									: `a slight blush to ${his} cheeks`}\n\t\t\t\t\t\t\t\t\t告诉你${he}很享受这个，至少有一点。`);
						} else {
							text.push(`奴隶明显作呕，因为${hasFuckedAnimals ? `strange` : `unfamiliar`}${anAnimal}那根带倒刺的鸡巴的质感填满了它，你觉得如果${he}此刻不是被绑得有点动弹不得，${he}早就逃走了。`);
						}
					} else {
						text.push(`${slave.slaveName}发出一声令人毛骨悚然的尖叫，因为带刺的阴茎正进入${his}的${orifice()}。`);
					}
					break;
				default:
					throw new Error(`fAnimal()中出现意外的动物类型“${animal}”`);
			}

			if (act !== Acts.ORAL) {
				text.push(virginityCheck(act));
			}
		}

		return text.join(' ');
	}

	function consummation() {
		const text = [];

		switch (animal.name) {
			case V.active.canine:
				if (act === Acts.ORAL) {
					text.push(`${slave.slaveName}开始工作，${his}的头部有节奏地来回摆动，而${he}则努力让${animal.name}达到高潮。几分钟后，${His}的努力终于有了回报，${animal.species === "dog" ? `hound` : animal.name}的结开始膨胀。${he}双眼圆睁，因为突然缺氧而泪盈满眶，意识到自己别无选择，只能把${he}挑起的事做完，咽下所有灌进${his}被蹂躏的喉咙里的精液。很快，${animal.name}终于射完，它的结也缩得足够小，从${slave.slaveName}的嘴里滑了出来，让${him}立刻开始无法控制地咳嗽干呕。办完事，${animal.name}跑开了，大概是去找食物了。`);
				} else {
					text.push(`这${animal.species === "dog" ? `hound` : animal.name}毫不耽搁地开始以只有犬类才能做到的方式猛力抽插 ${his} ${orifice()}，让 ${slave.slaveName} 无法控制地呻吟，因为其粗壮、布满血管的肉棒探入 ${his} ${orifice()} 的深处。短短几分钟后，${he} 发出一声响亮的呻吟 ${slaveApproves ? `and shakes in orgasm ` : ``}随着 ${animal.name} 的结开始膨胀，它的肉棒开始向 ${his} ${orifice()} 喷出一股浓稠的精液。很快，${animal.name} 终于射完，它的结也缩小到足以从 ${slave.slaveName} 的 ${act === Acts.VAGINAL && slave.vagina < 3 || act === Acts.ANAL && slave.anus < 2
						?  中滑出`now-gaping ${orifice()}`
						: orifice()}, causing a thick stream of cum to slide out of it. Having finished its business, the ${animal.name} 跑开了，大概是去找食物了。`);
				}
				break;
			case V.active.hooved:
				if (act === Acts.ORAL) {
					text.push(`${slave.slaveName}开始工作，${his}的头部有节奏地来回摆动，而${he}则努力让${animal.name}达到高潮。几分钟后，${His}的努力终于有了回报，${animal.species === "horse" ? `stallion` : animal.name}随着高潮临近开始喘息。没过多久，${animal.name} 的动作开始放缓，你能看到它巨大的睾丸收缩，开始喷发，将浓稠的精液灌入 ${his} 的喉咙并进入 ${his} 的胃里，把它灌得满满当当。仿佛过了无比漫长的时间后，${animal.name} 的肉棒终于开始变软并抽出，导致 ${slave.slaveName} 开始无法控制地咳嗽和干呕。你让另一个奴隶把 ${animal.name} 牵走，并给它一个新鲜苹果作为表现出色的奖励。`);
				} else {
					text.push(`这${animal.species === "horse" ? `stallion` : animal.name} 开始越来越快地顶动，导致 ${him} 不断发出呻吟，巨大的 ${animal.species} 阴茎 ${act === Acts.VAGINAL ? `batters ${his} cervix` : `fills ${him} completely`}。没过多久，${animal.name} 的动作开始放缓，你能看到它巨大的睾丸收缩，开始喷发，用浓稠的精液灌满 ${his} ${orifice()}。仿佛过了无比漫长的时间后，${animal.name} 的肉棒终于开始变软并抽出，留下 ${slave.slaveName} 气喘吁吁、满身汗水。你让另一个奴隶把 ${animal.name} 牵走，并给它一个新鲜苹果作为表现出色的奖励。`);
				}
				break;
			case V.active.feline:
				if (act === Acts.ORAL) {
					text.push(`${slave.slaveName}开始工作，${his}的头部有节奏地来回摆动，而${he}则努力让${animal.name}达到高潮。几分钟后，${His}的努力终于有了回报，${animal.name}开始喘息，因为高潮即将到来。经过几分钟痛苦的交合，${animal.species}的冲刺终于减缓，然后完全停止，它的${animal.species !== "cat" ? `large` : ``} cock erupts down ${slave.slaveName}'s throat. With a ${animal.species !== "cat" ? `deep bellow` : `loud meow`}，他终于下来，久久地看了你一眼，然后大步走开。`);
				} else {
					text.push(`${animal.name}开始移动，越来越快地插入。${girl}身下的人无法抑制地发出痛苦的呻吟，${his}的嘴唇因${animal.species}带刺的阴茎在${his}${orifice()}内部摩擦而变得生疼。经过几分钟痛苦的交合，${animal.species}的插入动作终于减缓，然后完全停止，它的${animal.species !== "cat" ? `large` : ``} 阴茎喷发，精液灌满 ${slave.slaveName}。伴随着 ${animal.species !== "cat" ? `deep bellow` : `loud meow`}，他终于下来，久久地看了你一眼，然后大步走开。`);
				}

				healthDamage(slave, 1);
				break;
			default:
				throw new Error(`fAnimal()中出现意外的动物类型“${animal}”`);
		}

		return text.join(' ');
	}

	function cleanup() {
		const text = [];

		if (act !== Acts.ORAL) {
			if (act === Acts.VAGINAL) {
				if (slave.vagina === 3) {
					text.push(`${capFirstChar(animal.name)} 的精液从 ${his} 被fuck得发胀的洞里滴落出来。`);
				} else if (slave.vagina === 2) {
					text.push(`${capFirstChar(animal.name)}的精液从${his}扩张的阴道滴落。`);
				} else if (slave.vagina === 1) {
					text.push(`${His} 紧密的阴道仍把 ${animal.name} 的精液留在 ${him} 体内。`);
				} else {
					text.push(`${capFirstChar(animal.name)} 的精液从 ${his} 张开的洞里滑出来。`);
				}
			} else {
				if (slave.anus === 1) {
					text.push(`${His} 仍然紧绷的屁股把 ${animal.name} 的精液留在 ${him} 体内。`);
				} else if (slave.anus === 2) {
					text.push(`${capFirstChar(animal.name)}的精液从${his}松弛的肛门滴落。`);
				} else {
					text.push(`${capFirstChar(animal.name)} 从 ${his} 那个被搞烂的屁股里滑了出来。`);
				}
			}

			if (canWalk(slave)) {
				if (act === "vaginal") {
					text.push(`${He} 使用快速灌洗来清洁 ${his} ${slave.vagina < 2 ? `tight` : slave.vagina > 3 ? `loose` : ``} pussy,`);
				} else {
					text.push(`${He}使用灌肠剂清洁${his} ${slave.anus < 2 ? `tight` : slave.anus < 3 ? `used` : `gaping`} butthole,`);
				}

				switch (slave.assignment) {
					case Job.BROTHEL:
						text.push(`就像 ${he} 在每位客人之间所做的那样。`);
						break;
					case Job.CLUB:
						text.push(`就像${he}在俱乐部里那样。`);
						break;
					case Job.DAIRY:
						text.push(`以免弄脏干净整洁的乳品间。`);
						break;
					case Job.FARMYARD:
						text.push(`以免污染${V.farmyardName}里的食物。`);
						break;
					case Job.QUARTER:
						text.push(`主要是为了不让${he}必须清理的一切变得更脏。`);
						break;
					case Job.WHORE:
						text.push(`然后又重新出售。`);
						break;
					case Job.PUBLIC:
						text.push(`然后又重新免费提供。`);
						break;
					case Job.REST:
						text.push(`然后爬回床上。`);
						break;
					case Job.MILKED:
						text.push(`${slave.lactation > 0 ? `before going to get ${his} uncomfortably milk-filled tits drained` : `and then rests until ${his} 睾丸又准备好被榨干了`}.`);
						break;
					case Job.HOUSE:
						text.push(`因为 ${his} 的杂务没有自己完成，而你却使用了 ${his} 的阴道。`);
						break;
					case Job.FUCKTOY:
						text.push(`在返回等待你下次使用 ${his} 的阴道时，仿佛什么都没有发生过。`);
						break;
					case Job.SUBORDINATE:
						text.push(`虽然这只是时间问题，另一个奴隶会决定玩玩 ${his} 这个贱货。`);
						break;
					case Job.HEADGIRL:
						text.push(`担心${his}惹上了麻烦，而${he}则享受着${his}的${properMaster()}的使用。`);
						break;
					case Job.BODYGUARD:
						text.push(`这样即使 ${he} 在守护你本人，${he} 也能保持清新，随时可供更多性使用。`);
						break;
					case Job.TEACHER:
						text.push(`在 ${he} 回去教 ${his} 课程之前。`);
						break;
					default:
						text.push(`在${he}返回${slave.assignment}之前。`);
						break;
				}
			}
		}

		return text.join(' ');
	}

	function slaveGainsFlaw() {
		switch (act) {
			case Acts.ORAL:
				if (slave.sexualFlaw !== "hates oral") {
					slave.sexualFlaw = "hates oral";

					return `<span class="flaw gain">被${anAnimal}强行灌入${his}喉咙的经历，让${him}对口交产生了憎恨。</span>`;
				}

				break;
			case Acts.VAGINAL:
				if (slave.sexualFlaw !== "hates penetration") {
					slave.sexualFlaw = "hates penetration";

					return `<span class="flaw gain">被${anAnimal}强行插入${him}的经历，让${him}对插入产生了憎恨。</span>`;
				}

				break;
			case Acts.ANAL:
				if (slave.sexualFlaw !== "hates anal") {
					slave.sexualFlaw = "hates anal";

					return `<span class="flaw gain">让${anAnimal}强行肛交${his}的屁股，这让${him}对肛交产生了憎恨。</span>`;
				}

				break;
			default:
				throw new Error(`fAnimal()中出现意外的行为类型“${act}”。`);
		}
	}

	function slaveGainsQuirk() {
		if (slave.behavioralQuirk === "none") {
			if (random(1, 100) > 90) {	// 10% chance of gaining quirk
				/** @type {FC.BehavioralQuirk[]} */
				const quirks = [];

				if (V.policies.bestialityOpenness === 0) {
					quirks.push("sinful");
				}

				const quirk = quirks.random() ?? "none";

				slave.behavioralQuirk = quirk;

				if (quirk === "sinful") {
					return `似乎${girl}在做一件非常禁忌的事情时感到非常愉悦，比如和动物发生性关系。你可能会注意到${him}在接下来的日子里开始尝试打破越来越多的文化规范<span class="fetish gain">，因为${his}的罪恶面开始显露出来。</span>`;
				}
			}
		}
		if (slave.sexualQuirk === "none") {
			if (random(1, 100) > 90) {	// 10% chance of gaining quirk
				/** @type {FC.SexualQuirk[]} */
				const quirks = [
					"perverted",
					"unflinching",
				];

				if (act === Acts.ANAL) {
					quirks.push("painal queen");
				}
				if (animal.dick.size > 4) {
					quirks.push("size queen");
				}

				const quirk = quirks.random() ?? "none";

				slave.sexualQuirk = quirk;

				if (quirk === "painal queen") {
					return `${slave.slaveName}的肛门在发情期被猛烈抽插过，${he}${slave.dick > 0 ? `'s sporting an erection` : ``}${slave.vagina > -1 ? slave.dick > 0 ? ` and ` : ` has a distinct sheen on ${his} pussylips` : ` seems distinctly uncomfortable`} after the fact. <span class="fetish gain">看来 ${he} got off on the painal.</span`;
				}
				if (quirk === "perverted") {
					return `${He} 交配结束后显得明显很不舒服，仿佛 <span class="fetish gain">doing something so perverted had turned ${him} on.</span>`;
				}
				if (quirk === "size queen") {
					return `这 ${animal.name} 有一根大到足以让本钱雄厚的男人都自愧不如的鸡巴，而它所带来的高潮 ${him} left ${him} wondering aloud if <span class="fetish gain">normal-sized cocks would ever satisfy ${him} again.</span>`;
				}
				if (quirk === "unflinching") {
					return `像动物一样被一个 <i>actual</i> 当动物并不容易，但你能看出它确实是只动物 ${he} enjoyed. <span class="fetish gain">看来 ${he} 现在更能接受做更禁忌、甚至相当令人不安的行为。</span>`;
				}
			}
		}
	}

	function slaveGainsFetish() {
		if (random(1, 100) > 90) {	// 10% chance of gaining fetish
			/** @type {FC.Fetish[]} */
			const fetishes = [
				Fetish.HUMILIATION,
				Fetish.MASOCHIST,
				Fetish.BESTIALITY,
			];

			if (act === Acts.ANAL) {
				fetishes.push(Fetish.BUTTSLUT);
			}

			const fetish = fetishes.random();

			fetishChange(slave, fetish);

			if (fetish === Fetish.BUTTSLUT) {
				return `${He} couldn't help but orgasm when the ${animal.name} filled ${him} 带着它的种子，而现在一想到另一个成员进入 ${his} bottom <span class="fetish gain>turns ${him} on.</span>`;
			}
			if (fetish === Fetish.HUMILIATION) {
				return `You can't help but notice that ${he} ${slave.dick > 0 ? `is sporting an erection` : ``}${slave.vagina > -1 ? slave.dick > 0 ? ` and ` : `has a distinct sheen on ${his} pussylips` : `seems distinctly uncomfortable`} 在野兽完事之后。 <span class="fetish gain">看来 ${he} 有点喜欢受辱的荡妇！</span>`;
			}
			if (fetish === Fetish.MASOCHIST) {
				return `${He} didn't seem to mind the pain – in fact, it seems ${he} got off on it. <span class="fetish gain">${He}'s a masochist!</span>`;
			}
			if (fetish === Fetish.BESTIALITY) {
				return `${He} seems to have <span class="devotion inc">真的喜欢被</span>动物 fucking – <span class="fetish gain">${he} has a bestiality fetish!</span>`;
			}
		}
	}

	// Virginity Check Functions

	function virginityCheck(type) {
		const text = [];

		switch (type) {
			case Acts.VAGINAL:
				if (act === Acts.VAGINAL && slave.vagina === 0) {
					text.push(`The slave gives a loud ${slave.devotion > 20 ? `moan` : `groan`} as <span class="virginity loss">${his} virginity is taken from ${him}${slave.devotion < -20 ? ` by force` : ``}.</span>`);

					if (slave.devotion >= -20) {
						if (slaveApproves) {
							text.push(`Losing ${his} 以如此痛苦的方式失去童贞已 <span class="devotion inc">increased ${his} devotion to you.</span>`);

							slave.devotion += 10;
						} else {
							if (slave.devotion > 50) {
								text.push(`自从 ${he} is well broken, losing ${his} virginity in such a manner has <span class="devotion inc">increased ${his} submission to you.</span>`);

								slave.devotion += 5;
							} else if (slave.devotion >= -20) {
								text.push(`Losing ${his} virginity in such a manner has <span class="devotion inc">提高了${his}对你的顺从度，</span>尽管${he}是<span class=\""trust dec">fearful</span> that you'll decide to only use ${him} to sate your animals' lust.`);

								slave.devotion += 5;
								slave.trust -= 5;
							} else {
								text.push(`${He} is clearly <span class="devotion dec"对${his}童贞被夺走的方式有</span>不满，并且${he} <span class="trust dec">fears</span> you'll decide to only use ${him} to sate your animals' lust.`);

								slave.devotion -= 10;
								slave.trust -= 10;
							}
						}
					} else {
						text.push(`Having ${his} 重价的珠子被区区一头野兽夺走已 <span class="devotion dec">加深了${he}对你的仇恨，</span>，而${he}是 <span class="trust dec">terrified</span> you'll only use ${him} 当作你那些动物的玩物。`);

						slave.devotion -= 10;
						slave.trust -= 10;
					}

					text.push(`Having ${his} 以这种方式被夺去童贞极其痛苦，并且 <span class="health dec">slightly damaged ${his} health.</span>`);

					healthDamage(slave, 5);
				}

				break;
			case Acts.ANAL:
				if (act === Acts.ANAL && slave.anus === 0) {
					text.push(`The slave gives a loud ${slave.devotion > 20 ? `moan` : `groan`} as <span class="virginity loss">${his} anal virginity is taken from ${him}${slave.devotion < -20 ? ` by force` : ``}.</span>`);

					if (slave.devotion >= -20) {
						if (slaveApproves) {
							text.push(`Losing ${his} 以如此痛苦的方式失去后庭童贞已 <span class="devotion inc">increased ${his} devotion to you.</span>`);

							slave.devotion += 10;
						} else {
							if (slave.devotion > 50) {
								text.push(`自从 ${he} is well broken, losing ${his} 以这种方式失去肛门童贞已经 <span class="devotion inc">increased ${his} submission to you.</span>`);

								slave.devotion += 5;
							} else if (slave.devotion >= -20) {
								text.push(`Losing ${his} 以这种方式失去肛门童贞已经 <span class="devotion inc">提高了${his}对你的顺从度，</span>尽管${he}是<span class=\""trust dec">fearful</span> that you'll decide to only use ${him} to sate your animals' lust.`);

								slave.devotion += 5;
								slave.trust -= 5;
							} else {
								text.push(`${He} is clearly <span class="devotion dec">不高兴</span>于 ${his} 处女肛门被取走的方式，以及 ${he} <span class="trust dec">fears</span> you'll decide to only use ${him} to sate your animals' lust.`);

								slave.devotion -= 10;
								slave.trust -= 10;
							}
						}
					} else {
						text.push(`Having ${his} 重价的珠子被区区一头野兽夺走已 <span class="devotion dec">加深了${he}对你的仇恨，</span>，而${he}是 <span class="trust dec">terrified</span> you'll only use ${him} 当作你那些动物的玩物。`);

						slave.devotion -= 10;
						slave.trust -= 10;
					}

					text.push(`Having ${his} 以这种方式被破处的花蕾极其疼痛，并且 <span class="health dec">slightly damaged ${his} health.</span>`);

					healthDamage(slave, 5);
				}

				break;
		}

		return text.join(' ');
	}
};
