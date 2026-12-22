/**
 * @param {FC.HumanState} slave
 * @returns {Record<string, string>}
 */
App.Medicine.Modification.brandRecord = function(slave) {
	const scars = Object.assign({}, slave.brand);
	Object.assign(scars, slave.leg.left?.brand);
	Object.assign(scars, slave.leg.right?.brand);
	Object.assign(scars, slave.arm.left?.brand);
	Object.assign(scars, slave.arm.right?.brand);
	return scars;
};

/**
 * @param {FC.HumanState} slave
 * @param {string} location
 * @returns {{brand:Record<string, string>, scar: Record<string, Partial<App.Entity.ScarState>>}}
 */
App.Medicine.Modification.modifiableBodyPart = function(slave, location) {
	const bodyPartRoot = App.UI.bodyPartRoot(location);
	const bodyPartData = App.Data.Slave.body.get(bodyPartRoot);

	/** @type {{brand:Record<string, string>, scar: Record<string, Partial<App.Entity.ScarState>>}} */
	let object = slave;

	// if undefined: custom location
	if (bodyPartData !== undefined) {
		// select the correct scar object based on location
		if (bodyPartData.category === "legs") {
			if (location.startsWith("left")) {
				if (getLeftLegID(slave) === 1) {
					object = slave.leg.left;
				} else {
					return undefined;
				}
			} else {
				if (getRightLegID(slave) === 1) {
					object = slave.leg.right;
				} else {
					return undefined;
				}
			}
		} else if (bodyPartData.category === "arms") {
			if (location.startsWith("left")) {
				if (getLeftArmID(slave) === 1) {
					object = slave.arm.left;
				} else {
					return undefined;
				}
			} else {
				if (getRightArmID(slave) === 1) {
					object = slave.arm.right;
				} else {
					return undefined;
				}
			}
		}
	}

	return object;
};

/**
 * @param {FC.SlaveState} slave
 * @param {string} location
 * @returns {Record<string, string>} If undefined, the location does not exist or can't be branded.
 */
App.Medicine.Modification.brandObject = function(slave, location) {
	return App.Medicine.Modification.modifiableBodyPart(slave, location)?.brand;
};

/**
 * Creates a new brand on a slaves body at a given location. Does nothing, if the location (for example an arm) does not
 * exist or can't be branded.
 * @param {FC.SlaveState} slave
 * @param {string} location
 * @param {string} design
 */
App.Medicine.Modification.addBrand = function(slave, location, design) {
	const scarObject = App.Medicine.Modification.brandObject(slave, location);
	if (scarObject === undefined) {
		// body part does not exist
		return;
	}
	scarObject[location] = design;
};

/**
 * Basic application of scar
 * @param {FC.SlaveState} slave
 * @param {string} location
 */
App.Medicine.Modification.removeBrand = function(slave, location) {
	const brandObject = App.Medicine.Modification.brandObject(slave, location);
	if (brandObject === undefined) {
		// body part does not exist
		return;
	}

	delete brandObject[location];
};

/**
 * @param {FC.HumanState} slave
 * @returns {Record<string, Partial<App.Entity.ScarState>>}
 */
App.Medicine.Modification.scarRecord = function(slave) {
	const scars = Object.assign({}, slave.scar);
	Object.assign(scars, slave.leg.left?.scar);
	Object.assign(scars, slave.leg.right?.scar);
	Object.assign(scars, slave.arm.left?.scar);
	Object.assign(scars, slave.arm.right?.scar);
	return scars;
};

/**
 * @param {FC.HumanState} slave
 * @param {string} location
 * @returns {Record<string, Partial<App.Entity.ScarState>>} If undefined, the location does not exist or can't be scarred.
 */
App.Medicine.Modification.scarObject = function(slave, location) {
	return App.Medicine.Modification.modifiableBodyPart(slave, location)?.scar;
};

/**
 * Creates a new scar on a slaves body at a given location. Does nothing, if the location (for example an arm) does not
 * exist or can't be scarred.
 * @param {FC.SlaveState} slave
 * @param {string} location
 * @param {keyof App.Entity.ScarState|string} design
 * @param {number} [weight=1]
 */
App.Medicine.Modification.addScar = function(slave, location, design, weight = 1) {
	/*
	V.scarApplied = 1;
	surgeryDamage(slave, 10); // dangerous to uncomment this as sometimes many scars are applied at once.
	cashX(forceNeg(surgery.costs), "slaveSurgery", slave);
	surgeryDamage(slave, (V.PC.skill.medicine >= 100) ? Math.round(surgery.healthCosts / 2) : surgery.healthCosts);*/

	const scarObject = App.Medicine.Modification.scarObject(slave, location);
	if (scarObject === undefined) {
		// body part does not exist
		return;
	}

	if (!scarObject.hasOwnProperty(location)) {
		scarObject[location] = new App.Entity.ScarState();
	}
	if (scarObject[location].hasOwnProperty(design)) {
		scarObject[location][design] += weight;
	} else {
		scarObject[location][design] = weight;
	}
};

/**
 * Remove all scars from a given location
 * @param {FC.SlaveState} slave
 * @param {string} location
 */
App.Medicine.Modification.removeAllScars = function(slave, location) {
	const scarObject = App.Medicine.Modification.scarObject(slave, location);
	if (scarObject === undefined) {
		// body part does not exist
		return;
	}

	delete scarObject[location];
};

/**
 * Basic application of scar
 * @param {FC.HumanState} slave
 * @param {string} location
 * @param {keyof App.Entity.ScarState|string} design
 */
App.Medicine.Modification.removeScar = function(slave, location, design) {
	const scarObject = App.Medicine.Modification.scarObject(slave, location);
	if (scarObject === undefined) {
		// body part does not exist
		return;
	}

	if (scarObject.hasOwnProperty(location)) { // if scar object exists for this body part
		if (scarObject[location].hasOwnProperty(design)) { // if object has this kind of scar (might be custom)
			if (["burn", "c-section", "chain", "cutting", "exotic", "generic", "menacing", "surgical", "whip"].includes(design)) {
				scarObject[location][design] = 0;
			} else {
				delete scarObject[location][design]; // scar was custom
			}
		}
		// remove the scar object entirely if no entry is scarred:
		let weights = Object.values(scarObject[location]);
		let total = 0;
		let i;
		for (i = 0; i < weights.length; i++) {
			total += weights[i];
		}
		if (total === 0) {
			delete scarObject[location];
		}
	}
};

/**
 * Slave is whipped over the entire body, and strains in manacles so much that the wrists and ankles scar if present.
 * @param {FC.SlaveState} slave
 * @param {number} [weight]
 */
App.Medicine.Modification.addScourged = function(slave, weight) {
	let scarArray = ["左胸", "右胸", "back", "下背部", "左臀部", "右臀部"];
	// Whip
	if (getLeftArmID(slave) === 1) {
		scarArray.push("左上臂");
	}
	if (getRightArmID(slave) === 1) {
		scarArray.push("右上臂");
	}
	if (getLeftLegID(slave) === 1) {
		scarArray.push("左大腿");
	}
	if (getRightLegID(slave) === 1) {
		scarArray.push("右大腿");
	}

	for (let i = 0; i < scarArray.length; i++) {
		App.Medicine.Modification.addScar(slave, scarArray[i], "whip", weight);
	}
	// Manacles
	scarArray = [];
	if (getLeftArmID(slave) === 1) {
		scarArray.push("左腕");
	}
	if (getRightArmID(slave) === 1) {
		scarArray.push("右腕");
	}
	if (getLeftLegID(slave) === 1) {
		scarArray.push("左脚踝");
	}
	if (getRightLegID(slave) === 1) {
		scarArray.push("右脚踝");
	}
	for (let i = 0; i < scarArray.length; i++) {
		App.Medicine.Modification.addScar(slave, scarArray[i], "chain", weight);
	}
};

/**
 * Scars a slave over a large section of their body.
 * @param {FC.SlaveState} slave
 * @param {string} location full, upper, lower, left or right
 * @param {keyof App.Entity.ScarState} type whip, burn, surgical, generic
 * @param {number} weight
 */
App.Medicine.Modification.addBulkScars = function(slave, location, type, weight) {
	let scarArray = [];

	/* Divide slave into quarters, and add each quarter as needed. */

	/* Top left */
	if (["full", "left", "upper"].includes(location)) {
		scarArray.push("左胸");
		if (getLeftArmID(slave) === 1) {
			scarArray.push("左上臂", "左下臂", "左手");
		}
	}

	/* Top right */
	if (["full", "right", "upper"].includes(location)) {
		scarArray.push("右胸");
		if (getRightArmID(slave) === 1) {
			scarArray.push("右上臂", "右下臂", "右手");
		}
	}

	/* Lower left */
	if (["full", "left", "lower"].includes(location)) {
		scarArray.push("左臀部");
		if (getLeftLegID(slave) === 1) {
			scarArray.push("左大腿", "左小腿", "左脚");
		}
	}

	/* Lower Right */
	if (["full", "lower", "right"].includes(location)) {
		scarArray.push("右臀部");
		if (getRightLegID(slave) === 1) {
			scarArray.push("右大腿", "右小腿", "右脚");
		}
	}

	/* Extra */
	if (["full", "upper"].includes(location)) {
		scarArray.push("back", "下背部");
	}

	for (let i = 0; i < scarArray.length; i++) {
		App.Medicine.Modification.addScar(slave, scarArray[i], type, weight);
	}
};

/**
 * Adds a piercing to a slave.
 * @param {FC.SlaveState} slave
 * @param {string} location
 * @param {number} weight
 * @returns {string} slave reaction
 */
App.Medicine.Modification.setPiercing = function(slave, location, weight) {
	// reaction
	const {
		He, His,
		he, his, him
	} = getPronouns(slave);
	const delta = weight - slave.piercing[location].weight;
	let r = [];
	if (location === "tongue") {
		if (slave.fetishKnown && slave.fetish === "cumslut" && slave.fetishStrength > 10) {
			r.push(`由于 ${he} 是个口交妓女，所以 ${he} 是`);
			if (delta > 0) {
				if (weight > 1) {
					r.push(`<span class="devotion inc">非常高兴</span>您抽时间亲自给${his}的舌头穿了这么多环。`);
				} else {
					r.push(`<span class="devotion inc"></span>乐意由你亲自为她穿舌环。`);
				}
				r.push(`毕竟，${he}很确定这是个迹象，表明会有很多 ${V.PC.dick > 0 ? `dick for ${him} to suck` : `pussy for ${him} to eat`} in the future.`);
				slave.devotion += 2 * delta;
			} else if (slave.devotion <= 95) {
				r.push(`<span class="devotion dec">伤心</span>地发现你取下了${his}舌头穿刺。${He}害怕这意味着关于${his}未来作为一只吸吮的妓女的某些事情。`);
				slave.devotion += 2 * delta;
			} else {
				r.push(`对失去 ${his} 的舌穿孔感到失望，但接受你对 ${his} 身体的意愿。`);
			}
		}
		if (slave.sexualFlaw === "hates oral" && weight > 0) {
			r.push(`${He}难以将${his}的嘴想象成一个温暖、湿润、充满玩味的洞，因此${his}的新穿刺将会起到治疗作用。随时有东西可以吸吮应该会迫使${him}克服${his}的困扰。`);
		}
	} else if (location === "nipples" || location === "areolae") {
		if (slave.fetishKnown && slave.fetish === "boobs" && slave.fetishStrength > 10) {
			r.push(`由于 ${he} 过于迷恋 ${his} 的胸部，所以 ${he} 是`);
			if (delta > 0) {
				if (weight > 1) {
					r.push(`<span class="devotion inc">非常高兴</span>你花时间亲自给它们打了这么多穿孔。`);
				} else {
					r.push(`<span class="devotion inc">乐意</span>让你亲自为它们穿孔。`);
				}
				r.push(`在${he}看来，更多的关注放在${his}的胸部总是好的。`);
				slave.devotion += 2 * delta;
			} else if (slave.devotion <= 95) {
				r.push(`<span class="devotion dec">saddened</span>你决定取出${his}的穿刺。${He}不喜欢任何让${his}的胸部变得不那么独特的东西。`);
				slave.devotion += 2 * delta;
			} else {
				r.push(`对失去 ${his} ${his} ${location} 中的穿孔感到失望，但接受你对 ${his} 身体的意愿。`);
			}
		}
	} else if (location === "corset") {
		if (slave.fetishKnown && slave.fetish === "masochist" && slave.fetishStrength > 10) {
			r.push(`因为${he}是个受虐狂`);
			if (delta > 0) {
				r.push(`${he} <span class="devotion inc">got off</span>在你亲自给${him}做束身衣穿刺时。${He}喜欢金属进入${his}肉体的感觉。`);
				slave.devotion += 2 * delta;
			} else if (slave.devotion <= 95) {
				r.push(`<span class="devotion dec">感到难过</span>，你决定取出${his}个束胸穿刺。${He}会怀念它们一直给${him}带来的轻微不适。`);
				slave.devotion += 2 * delta;
			} else {
				r.push(`对失去 ${his} 的束身衣穿孔感到失望，但接受你对 ${his} 身体的意愿。`);
			}
		}
	} else if (location === "vagina") {
		if (slave.fetishKnown && slave.fetish === "pregnancy" && slave.fetishStrength > 10) {
			r.push(`由于 ${he} 是个喜欢被受孕的妓女，所以 ${he} 是`);
			if (delta > 0) {
				if (weight > 1) {
					r.push(`<span class="devotion inc">非常高兴</span>您抽时间亲自给${his}的阴唇穿了这么多环。`);
				} else {
					r.push(`<span class="devotion inc">高兴地</span>接受你亲自为其进行阴部穿刺。`);
				}
				r.push(`和大多数怀孕恋物癖者一样，${he}有点渴求阴茎，任何指向更多无套性行为的事物都对${him}有吸引力。`);
				slave.devotion += 2 * delta;
			} else if (slave.devotion <= 95) {
				r.push(`<span class="devotion dec">saddened</span> 你决定取出 ${his} 根阴蒂穿刺。像大多数怀孕癖患者一样，${he} 对阴茎有点渴望，而 ${he} 害怕任何会减少关注 ${his} 阴道的事物。`);
				slave.devotion += 2 * delta;
			} else {
				r.push(`对失去${his}个阴蒂穿刺感到失望，但接受了你对${his}身体的意志。`);
			}
		}
		if (slave.sexualFlaw === "hates penetration" && weight > 0) {
			r.push(`${He} 难以将 ${his} 的阴道视为一个可供性交的洞，而是一个需要保护和珍惜的特殊之处，因此 ${his} 个新穿刺会起到治疗作用。${his} 阴唇持续不断的刺激应该能帮助 ${him} 超越 ${his} 的心理障碍。`);
		}
	} else if (location === "dick") {
		if (slave.fetishKnown && slave.fetish === "pregnancy" && slave.fetishStrength > 10) {
			r.push(`由于${he}执着于用${his}的鸡巴去让其他奴隶怀孕，所以${he}的`);
			if (delta > 0) {
				if (weight > 1) {
					r.push(`<span class="devotion inc">非常高兴</span>你花时间亲自把这么多金属插进${his}的阴茎${(slave.scrotum > 0) ? ` and ballsack` : ``}.`);
				} else {
					r.push(`<span class="devotion inc">高兴地</span>接受你亲自为其进行阴茎穿刺。`);
				}
				r.push(`${He} 对 ${his} 新装饰的成员极为自豪。`);
				slave.devotion += 2 * delta;
			} else if (slave.devotion <= 95) {
				r.push(`<span class="devotion dec">saddened</span> 你决定取出 ${his} 个阴茎穿刺。${He} 热情地喜欢使用 ${his} 阴茎，而 ${he} 担心你正计划让 ${him} 做更少的那件事。`);
				slave.devotion += 2 * delta;
			} else {
				r.push(`对失去 ${his} 的阴茎穿孔感到失望，但接受你对 ${his} 身体的意愿。`);
			}
		}
	} else if (location === "anus") {
		if (slave.fetishKnown && slave.fetish === "buttslut" && slave.fetishStrength > 10) {
			r.push(`由于 ${he} 是个肛交妓女，所以 ${he} 是`);
			if (delta > 0) {
				if (weight > 1) {
					r.push(`<span class="devotion inc">非常高兴</span>你花时间亲自给${his}那淫荡的屁眼周围整片区域穿孔。`);
				} else {
					r.push(`<span class="devotion inc">很高兴</span>能由您亲自在${his}最喜欢的洞旁边给它穿孔。`);
				}
				r.push(`${He} 迫不及待想知道当 ${he} 动起来时，金属贴在 ${his} 屁眼上会是什么感觉。`);
				slave.devotion += 2 * delta;
			} else if (slave.devotion <= 95) {
				r.push(`<span class="devotion dec">saddened</span> 你决定取出 ${his} 个肛门穿刺。${He} 会想念持续的肛门刺激，而 ${he} 担心这意味着你对 ${his} 的肛门兴趣减少了。`);
				slave.devotion += 2 * delta;
			} else {
				r.push(`对失去 ${his} 的后门穿孔感到失望，但接受你对 ${his} 身体的意愿。`);
			}
		}
		if (slave.sexualFlaw === "hates anal" && weight > 0) {
			r.push(`${He} 难以将 ${his} 的肛门视为性感、可被插入的洞，因此 ${his} 个新的穿刺将具有治疗作用。那里的持续搔痒应该能帮助 ${him} 超越 ${his} 的心理障碍。`);
		}
	} else if (location === "genitals") {
		if (weight === 0) {
			slave.piercing.genitals.smart = false;
		}
	}

	if (slave.genes === "XY" && slave.attrXY <= 35 && ["ear", "eyebrow", "lips", "navel", "nose"].includes(location)) {
		r.push(`${His} 娇小女孩新`);
		switch (location) {
			case "ear":
				r.push(`穿耳孔应该能帮助 ${him} 一点，解决 ${his} 关于 ${his} 作为可被强奸奴隶女孩的自我形象问题。`);
				break;
			case "lips":
				r.push(`的面部穿刺，就在${his}漂亮的嘴下方，应该有助于让${him}习惯这个想法，即它将成为一个温暖、湿润的孔，供阴茎插入。`);
				break;
			case "nose":
				r.push(`鼻环应该让 ${his} 在镜子中的倒影对 ${him} 来说显得更加性感迷人。`);
				break;
			case "navel":
				r.push(`阴茎穿刺应该有助于 ${him} 以一种顺从而性感的方式看到 ${his} 裸露的身体，尤其是当 ${he} 转身去遮掩它并展示 ${his} 的屁股和阴道时。`);
				break;
			case "eyebrow":
				r.push(`面部穿刺应该有助于摧毁 ${his} 在 ${his} 作为阴茎插入孔之外的性身份残余。`);
				break;
			default:
				r.push(`一套性感的面部穿刺应该能帮助 ${him} 习惯成为一位娇媚的奴隶，专门取悦阴茎。`); /* impossible, but I'm leaving the text anyway */
		}
		if (slave.devotion < -20) {
			r.push(`很遗憾，这一正面效果必须等到…… ${he}'对这个成为性奴隶的想法稍微不那么抗拒了。`);
		}
	}

	slave.piercing[location].weight = weight;
	return r.join(" ");
};

/**
 * Adds a tattoo to a slave.
 * @param {FC.SlaveState} slave
 * @param {string} location
 * @param {string|number} design (0 removes)
 * @param {boolean} cheat
 * @returns {string} slave reaction
 */
App.Medicine.Modification.setTattoo = function(slave, location, design, cheat) {
	if (!cheat) {
		cashX(forceNeg(V.modCost), "slaveMod", slave);
	}

	// reaction
	const {He, he, His, his, him} = getPronouns(slave);
	const {say, title: Master} = getEnunciation(slave);
	let r = [];
	if (location === "vagina" && design === "lewd crest") {
		if (canSee(slave)) {
			if (slave.fetish === "pregnancy") {
				r.push(`${He} 微笑着，对 ${his} 的子宫受到的关注感到满意。`);
			} else if (slave.fetish === Fetish.SUBMISSIVE) {
				r.push(`${He} 冲洗，明白 ${he} 已被标记为放荡。`);
			} else if (slave.fetish === "humiliation") {
				r.push(`${He} 微笑着，对 ${he} 被标记为性感感到满意。`);
			} else if (slave.devotion > 50) {
				r.push(`${He} 微笑着，对你给予的关注感到满意。 ${his} 身体。`);
				r.push(Spoken(slave, `"谢谢您，${Master}，"`));
				r.push(`${he} ${say}s devotedly.`);
				r.push(Spoken(slave, `"我爱你，我会用我的身体尽我所能地服侍你。"`));
			} else if (slave.devotion > 20) {
				r.push(`${He} 凝视着，既赞叹于精巧的设计，又意识到 ${his} 腹部已被永久纹身。`);
				r.push(Spoken(slave, `"谢谢您，${Master}，"`));
				r.push(`${he} ${say}s，借礼节来掩饰。`);
				r.push(Spoken(slave, `"呃，这、这意味着我现在更、更像一个，呃，荡妇吗？"`));
				r.push(`${he} 犹豫地问，听起来不太热情。`);
			} else if (slave.trust < -20) {
				r.push(`${He} 凝视着，神情悲伤，因为明白了永久展示……的意义 ${his} 状态作为荡妇沉入。短暂停顿后 ${he} 记得 ${his}职责和结巴，`);
				r.push(Spoken(slave, `"谢、谢谢您，${Master}。"`));
				r.push(`过了一段时间 ${he} turns ${his} 头撇向一边，显然不想深究如何 ${his} 身体正被烙上印记，以吸引性方面的注意。`);
			} else {
				r.push(`${He} 惊恐万分地盯着如今装饰着……的淫秽纹章 ${his} lower belly.`);
			}
		}
	}
	if (location === "anus" && design !== 0) {
		if (canSee(slave) && canTalk(slave)) {
			const anus = (function(s) {
				if (s.anus > 3) {
					return "肛门张开";
				} else if (s.anus === 3) {
					return "松弛的屁股";
				} else if (s.anus === 2) {
					return "柔软的肛门";
				} else {
					return "紧致的肛门";
				}
			})(slave);

			if (design === "bleached") {
				r.push(`${He} knew ${he}开始变得 ${his}屁股被漂白了，当然。刺痛感很难忽视。即使如此， ${he}在镜子里 ${his} 尽可能快地扭过头去看 ${his} ${anus}在镜子里。`);
			} else {
				r.push(`${He} knew ${he} was getting ${his}当然，屁股上纹了身。 ${He} cranes ${his} 尽可能快地扭过头去看 ${his} ${anus} in the mirror.`);
				if (slave.butt > 5) {
					r.push(`${His} 巨大的臀部仍被撑开器撑开着，那撑开器是为了让纹身执行器能够接触到 ${his}最私密的部位，给予 ${him} 一个不错的景色。`);
				}
			}
			if (slave.fetishKnown && slave.fetish === "buttslut") {
				switch (design) {
					case "bleached":
						r.push(`${He} 对 ${his} 皱褶的操穴干净、可操的外观，然后开始收缩挤压 ${his} 的括约肌进行实验性地尝试。`);
						r.push(Spoken(slave, `"谢谢您，${Master}，"`));
						r.push(`${he} 吸气，脸红。`);
						break;
					case "flowers":
					case "tribal patterns":
						r.push(`${He} 惊叹于美丽的设计，然后突然哭了起来。`);
						r.push(Spoken(slave, `"谢、谢谢你，${Master}，"`));
						r.push(`${he} 呜咽起来。`);
						r.push(Spoken(slave, `"我是个…是个肛门妓女。"`));
						break;
					case "advertisements":
						r.push(`${He} 盯着看，${his} 的嘴动着，${he} 拼出`);
						if (slave.vagina > -1) {
							r.push(`'Fucktoy的最爱Fuckhole。' ${He}狡黠地微笑。`);
							r.push(Spoken(slave, `"${Master}，确实如此，"`));
						} else {
							r.push(`'先吐一口。' ${He}狡黠地微笑。`);
							r.push(Spoken(slave, `"${Master}，那对我来说正合适。润滑剂也不错。或者，呃，干的也可以，"`));
						}
						r.push(`${he} 咯咯笑。`);
						break;
					case "rude words":
						r.push(`${He} 盯着看，${his} 的嘴动着，${he} 拼出`);
						if (slave.vagina > -1) {
							r.push(`'Fucktoy的最爱Fuckhole。' ${He}狡黠地微笑。`);
							r.push(Spoken(slave, `"${Master}，确实如此，"`));
						} else {
							r.push(`'Sissy Slut的肛门裂缝。' ${He}狡黠地微笑。`);
							r.push(Spoken(slave, `"${Master}, 我最喜欢你操我淫荡的后穴了,"`));
						}
						r.push(`${he} giggles.`);
						break;
					case "sacrilege":
						r.push(`${He} 盯着，${his}嘴巴正在作为 ${he} 读着周围一圈阿拉米语的亵渎铭文 ${his} 洞。拿到它， ${he} 微笑狡黠地。`);
						r.push(Spoken(slave, `"${Master}，我是个糟糕的小屁股恶魔。请，${Master}，喂我吧。我需要精液注入我的屁股才能生存。"`));
						break;
					case "sacrament":
						r.push(`${He} 盯着看，${his} 的嘴动着，${he} 读出 ${his} 孔洞周围环绕的阿拉姆文。明白了之后，${he} 露出极乐般的微笑。`);
						r.push(Spoken(slave, `"${Master}, 我一直都知道肛交是一种圣礼。"`));
						break;
					case "degradation":
						r.push(`${He}盯着，${his}的嘴动着，${he}念出'${getWrittenTitle(slave)}让我成了一个肛门妓女。' ${He}狡黠地笑了。`);
						r.push(Spoken(slave, `"哦，${Master}，你确实做到了。"`));
						r.push(`${he} ${say} 感激地。`);
						r.push(Spoken(slave, `"而且我为你感到骄傲。"`));
						break;
					case "counting":
						r.push(`${He} 盯着看，意识到这些标记表示的是多少次 ${he}'s been sodomized.`);
						r.push(Spoken(slave, `"${Master}, 谢谢你，还有，还有，我希望我以后得经常回到这里来,"`));
						r.push(`${he} ${say}s.`);
						r.push(Spoken(slave, `"呃，因为我需要更新一下。因为我最近经常被肛交。"`));
						r.push(`${he} 补充道，想要完全说清楚。`);
						break;
					case "bovine patterns":
						r.push(`${He} 盯着 ${his} 新牛的肛门。终于， ${he} 专注于像这样被永久改造所带来的好处。`);
						r.push(Spoken(slave, `"${Master}, 我希望这意味着我得经常被从屁股灌食,"`));
						r.push(`${he} ${say}说道，指的是挤奶系统的肛门喂食器。`);
						break;
					case "possessive":
						r.push(`${He} 盯着看，意识到环绕的数字圈 ${his} 肛门给出日期 ${he} 被你奴役了。`);
						r.push(Spoken(slave, `"那场约会的最佳地点，${Master}，"`));
						r.push(`${he} ${say}s.`);
						r.push(Spoken(slave, `"现在当个屁股奴隶就是我的生活。"`));
						break;
					case "paternalist":
						r.push(`${He} stares, ${his} mouth working as ${he} 拼写出 '${getWrittenTitle(slave)}帮助我爱上了肛交。'`);
						r.push(Spoken(slave, `"哦 ${Master}，你做到了，"`));
						r.push(`${he} 呢喃道。`);
						r.push(Spoken(slave, `"你做到了！非常感谢你帮助我成为我一直注定要成为的肛交妓女！"`));
						break;
					default:
						r.push(`${He} 微笑着，对 ${his} ${anus} 受到的关注感到满意。`);
				}
			} else if (slave.devotion > 50) {
				switch (design) {
					case "bleached":
						r.push(`${He} 倒吸一口气，因为周围皱巴巴的皮肤贴得如此之近 ${his} 的肛门开口与其余部分匹配${his} ${slave.skin} 身体。`);
						r.push(Spoken(slave, `"哦，太美了！谢谢你，${Master}，谢谢你，"`));
						r.push(`${he}充满爱意地喊道。`);
						break;
					case "flowers":
					case "tribal patterns":
						r.push(`${He} 看到这精美的设计，不禁惊叹`);
						r.push(Spoken(slave, `"它真漂亮，${Master}，"`));
						r.push(`${he} ${say}s.`);
						r.push(Spoken(slave, `"谢谢你。我非常爱你！"`));
						break;
					case "advertisements":
					case "degradation":
					case "paternalist":
					case "possessive":
					case "rude words":
					case "sacrament":
					case "sacrilege":
						r.push(`${He} stares, ${his} mouth working as ${he} 逐字读出纹在周围一圈的文字 ${his} 混蛋。`);
						r.push(Spoken(slave, `"谢谢您，${Master}，"`));
						r.push(`${he} ${say}s devotedly.`);
						r.push(Spoken(slave, `"我爱你，我会尽我所能用我的屁眼侍奉你。"`));
						break;
					default:
						r.push(`${He} 微笑着，对你给予的关注感到满意。 ${his} 身体。`);
						r.push(Spoken(slave, `"谢谢您，${Master}，"`));
						r.push(`${he} ${say}s devotedly.`);
						r.push(Spoken(slave, `"我爱你，我会尽我所能用我的屁眼侍奉你。"`));
				}
			} else if (slave.sexualFlaw === "hates anal") {
				r.push(`${He} 盯着,`);
				switch (design) {
					case "bleached":
						r.push(`惊恐万分，随后痉挛般地颤抖，但无法移开视线。`);
						break;
					case "flowers":
					case "tribal patterns":
						r.push(`在着迷于精巧设计与对拥有的恐惧之间左右为难 ${his} 肛门上永久纹有纹身。`);
						break;
					case "advertisements":
					case "degradation":
					case "paternalist":
					case "possessive":
					case "rude words":
					case "sacrament":
					case "sacrilege":
						r.push(`${his} mouth working as ${he} 逐字读出纹在周围一圈的文字 ${his} 混蛋。 ${He} 当其中的含义逐渐渗入心底时，哭了起来。`);
						break;
					default:
						r.push(`下唇颤抖。`);
				}
				r.push(`${He} 讨厌被肛交，并且知道这意味着以后还有很多等着 ${him}.`);
				r.push(Spoken(slave, `"${Master}, p-please,"`));
				r.push(`${he} 有气无力地呻吟着。`);
				r.push(Spoken(slave, `"我、我受不了被肛交。"`));
			} else if (slave.devotion > 20) {
				r.push(`${He} stares,`);
				switch (design) {
					case "bleached":
						r.push(`着迷。${He} 似乎不知道该如何看待这件事。`);
						break;
					case "flowers":
					case "tribal patterns":
						r.push(`既赞叹于其精巧的设计，又意识到 ${his} 肛门已被永久纹身。`);
						break;
					case "advertisements":
					case "degradation":
					case "paternalist":
					case "possessive":
					case "rude words":
					case "sacrament":
					case "sacrilege":
						r.push(`${his} mouth working as ${he} 逐字读出纹在周围一圈的文字 ${his} 混蛋。 ${He} 当它们刺入时，微微颤抖，并且 ${he} 内心接受了他们对 ${him} and ${his} 混蛋。`);
						break;
					default:
						r.push(`意识到${his}的肛门已被永久纹身。这再次证明${he}永久是性奴隶，而${his}的肛门就是用来操的。`);
				}
				r.push(Spoken(slave, `"谢谢您，${Master}，"`));
				r.push(`${he} ${say}s，借礼节来掩饰。`);
				r.push(Spoken(slave, `"呃，这、这意味着我以后会更、更、像个、呃、屁股 slut 吗？"`));
				r.push(`${he} 犹豫地问，听起来不太热情。`);
			} else if (slave.trust < -20) {
				r.push(`${He} stares,`);
				switch (design) {
					case "bleached":
						r.push(`试图理解眼前出现的这个看起来异常干净的孔洞。`);
						break;
					case "flowers":
					case "tribal patterns":
						r.push(`难以接受这样一个事实：其中一处 ${his} 最私密的部位都纹了身。漂亮地纹了身，但依然。"`);
						break;
					case "advertisements":
					case "degradation":
					case "paternalist":
					case "possessive":
					case "rude words":
					case "sacrament":
					case "sacrilege":
						r.push(`${his} mouth working as ${he} 逐字读出纹在周围一圈的文字 ${his} 混蛋。 ${He} 抖动着 ${he} does ${his} best to conceal ${his} 对于如此永久地展示 ${his} 被视为肛门奴隶的地位。`);
						break;
					default:
						r.push(`神情悲伤，因为意识到永久展示 ${his} 身为肛奴的身份渐渐深入人心。`);
				}
				r.push(`短暂的停顿之后 ${he} remembers ${his} duties and stammers,`);
				r.push(Spoken(slave, `"谢、谢谢你，${Master}。"`));
				r.push(`After a while longer ${he} turns ${his} 头撇向一边，显然不想深究如何 ${his} 肛门明显正在被美化，以吸引性方面的关注。`);
			} else {
				switch (design) {
					case "bleached":
						r.push(`${His} 面色变得阴沉，${he} sees ${his} 皱褶操洞那干净、可操的外观。`);
						r.push(Spoken(slave, `"你他妈敢肛我试试！"`));
						r.push(`${he} 脱口而出。`);
						break;
					case "flowers":
					case "tribal patterns":
						r.push(`${He}'一时被这漂亮的设计惊到，但随后 ${his}脸色变暗了。`);
						r.push(Spoken(slave, `"这是永久的！"`));
						r.push(`${he} 脱口而出。`);
						r.push(Spoken(slave, `"我的屁眼这辈子都会是那个样子了！"`));
						break;
					case "advertisements":
						r.push(`${He} 盯着看，${his} 的嘴动着，${he} 拼出`);
						if (slave.vagina > -1) {
							r.push(`'第二个婊子。'${His} 面色阴沉。`);
							r.push(Spoken(slave, `"No it's not,"`));
							r.push(`${he} 脱口而出。`);
							r.push(Spoken(slave, `"Anal is dirty."`));
						} else {
							r.push(`'先吐出来。' ${His} 的脸色变暗了。`);
							r.push(Spoken(slave, `"Gross,"`));
							r.push(`${he} 脱口而出。`);
							r.push(Spoken(slave, `"肮脏且错误！"`));
						}
						break;
					case "rude words":
						r.push(`${He} 盯着看，${his} 的嘴动着，${he} 拼出`);
						if (slave.vagina > -1) {
							r.push(`'玩物最喜欢被操的洞。'${His} 面色阴沉。`);
							r.push(Spoken(slave, `"No it's not,"`));
							r.push(`${he} 脱口而出。`);
							r.push(Spoken(slave, `"这是我的屁股！"`));
						} else {
							r.push(`'娘娘腔妓女的肛门裂口。'${His} 面色阴沉。`);
							r.push(Spoken(slave, `"No it's not,"`));
							r.push(`${he} 脱口而出。`);
							r.push(Spoken(slave, `"我可不是娘娘腔！也不是妓女！而且那不是裂口！"`));
							r.push(`那些还不好说，不过它们当然都是可以改变的。`);
						}
						break;
					case "sacrament":
					case "sacrilege":
						r.push(`${He} stares, ${his} mouth working as ${he}读着围绕着${his}洞的阿拉米语环。${He}不懂它，但${he}'对周围被永久刻上东西感到不满 ${his} 臀部。`);
						break;
					case "degradation":
						r.push(`${He} 盯着看，${his} 嘴巴动着，${he} 说出 '${getWrittenTitle(slave)}让我成了一个肛门妓女。${His} 面色阴沉。`);
						r.push(Spoken(slave, `"我不是！"`));
						r.push(`${he}突然爆发。那还得拭目以待。`);
						break;
					case "counting":
						r.push(`${He} 盯着看，意识到这些标记表示的是多少次 ${he}'s been sodomized. ${His} face darkens.`);
						r.push(Spoken(slave, `"看来还有更多空间，"`));
						r.push(`他突然爆发出来。`);
						r.push(Spoken(slave, `"他妈的真恶心。"`));
						break;
					case "bovine patterns":
						r.push(`${He} 盯着 ${his} 新牛的肛门。`);
						r.push(Spoken(slave, `"他妈的真恶心，"`));
						r.push(`${he} 脱口而出。`);
						r.push(Spoken(slave, `"我不是动物。"`));
						r.push(`这还有待观察。`);
						break;
					case "possessive":
						r.push(`${He} 盯着看，意识到环绕的数字圈 ${his} anus give the date ${he} was enslaved by you. ${His} face darkens.`);
						r.push(Spoken(slave, `"我一生中最糟糕的一天，"`));
						r.push(`${he} 脱口而出。`);
						break;
					case "paternalist":
						r.push(`${He} stares, ${his} mouth working as ${he} spells out '${getWrittenTitle(slave)}帮助我爱上了肛交。'`);
						r.push(Spoken(slave, `"I don't,"`));
						r.push(`${he} 脱口而出。`);
						r.push(Spoken(slave, `"他妈的真恶心。"`));
						break;
					default:
						r.push(`${He}盯着看，惊恐于你竟以这种方式毁损了${his}的身体。`);
				}
			}
		}
	}
	// TODO: maybe some reactions for other kinds of tattoos would be nice too?

	slave[`${location}塔特`] = design;
	return r.join(" ");
};
