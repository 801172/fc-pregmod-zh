globalThis.FSlaveFeed = function(slave, milkTap) {
	const el = new DocumentFragment();
	let pregDiscovery = 0;
	const {
		His, He,
		his, he, him, himself, wife, girl, hers
	} = getPronouns(slave);
	const {
		His2, He2,
		his2, he2, him2, himself2, wife2
	} = getPronouns(milkTap).appendSuffix("2");
	let incestGive;
	let incestTake;
	let r = [];
	const relative = relativeTerm(slave, milkTap);
	const relative2 = relativeTerm(milkTap, slave);
	if (slave.bellyAccessory !== "a support band") {
		slave.bellyAccessory = "none";
	}

	let artDiv = document.createElement("div"); // named container so we can replace it later
	el.appendChild(artDiv);

	if (slave.inflationType === "milk") {
		slave.milkSource = milkTap.ID;
		if (milkTap.behavioralQuirk === "sinful" || milkTap.sexualQuirk === "perverted" || milkTap.fetish === "incest") { // incest is a planned fetish, don't touch it!
			incestGive = 1;
		}
		if (slave.behavioralQuirk === "sinful" || slave.sexualQuirk === "perverted" || slave.fetish === "incest") {
			incestTake = 1;
		}

		r.push(`第一个必要步骤是准备好奶牛和 ${his2}乳房。`);

		if (milkTap.fuckdoll > 0) {
			r.push(`这简单得可笑，因为你可以完全控制如何 ${milkTap.slaveName}被摆姿势了。`);
		} else if (milkTap.fetish === Fetish.MINDBROKEN) {
			r.push(`这非常容易，因为${milkTap.slaveName}会茫然地顺从你的每一个意愿。再加上${his2}缓解${his2}乳房胀痛的本能，给${he2}摆好姿势很简单。`);
		} else if (milkTap.rivalryTarget === slave.ID) {
			r.push(`这相当容易，因为 ${milkTap.slaveName}想`);
			if (canSee(milkTap)) {
				r.push(`see`);
			} else {
				r.push(`feel`);
			}
			r.push(`当${he}被强行灌喂${his2}的奶时，${slave.slaveName}的肚子痛苦地胀大。`);
			if (milkTap.lactation > 1) {
				r.push(`${He} 兴奋得几乎要喷出奶来了。`);
			} else {
				r.push(`只需费很少力气就能让${his2}的奶水流出来。`);
			}
		} else if (milkTap.relationshipTarget === slave.ID) {
			r.push(`这相当容易，因为 ${milkTap.slaveName}`);
			if (milkTap.relationship === 1) {
				r.push(`想 ${his2}朋友尝试 ${his2} 奶，新鲜直出。`);
			} else if (milkTap.relationship === 2) {
				r.push(`想 ${his2}最好的朋友尝试 ${his2} 奶，新鲜直出。`);
			} else if (milkTap.relationship === 3) {
				r.push(`迫不及待地想和 ${his2}有好处的朋友。`);
			} else if (milkTap.relationship === 4) {
				r.push(`喜欢与${his2}爱人共度亲密时光，而让${his2}吸吮乳房是${his2}最喜欢的事之一。`);
			} else if (milkTap.relationship === 5) {
				r.push(`喜欢与${his2} ${wife}共度亲密时光，而让${his2}吸吮乳房是${his2}最喜欢的事之一。`);
			}
			if (milkTap.lactation > 1) {
				r.push(`${He2} 兴奋得几乎要喷出奶来了。`);
			} else {
				r.push(`只需费很少力气就能让${his2}的奶水流出来。`);
			}
		} else if ((milkTap.fetish === "boobs") && (milkTap.fetishKnown === 1) && (milkTap.fetishStrength > 60) && (milkTap.devotion >= -20)) {
			r.push(`这非常容易，因为 ${milkTap.slaveName} 热爱 ${his2} 乳房被玩弄着，迫不及待想被吸吮。`);
			if (milkTap.lactation > 1) {
				r.push(`${He2} 兴奋得几乎要喷出奶来了。`);
			} else {
				r.push(`几乎毫不费力就能让 ${his2} 牛奶流淌。`);
			}
		} else if (slave.mother === milkTap.ID) {
			if (incestGive) {
				r.push(`这相当容易，因为${milkTap.slaveName}仍满怀温情地记得给${his2} ${relativeTerm(milkTap, slave)}哺乳。`);
			} else {
				r.push(`这相当容易，因为${milkTap.slaveName}的身体记得给${his2} ${relativeTerm(milkTap, slave)}哺乳，即便${he}抗拒这个想法。`);
			}
			if (milkTap.lactation > 1) {
				r.push(`${He2} 几乎因怀旧而乳汁喷涌。`);
			} else {
				r.push(`只需费很少力气就能让${his2}的奶水流出来。`);
			}
		} else if (slave.father === milkTap.ID) {
			if (incestGive) {
				r.push(`这足够简单，因为 ${milkTap.slaveName} 一想到要哺乳就兴奋起来 ${girl} ${he2} 已经生下了孩子。`);
				if (milkTap.lactation > 1) {
					r.push(`${He2} 兴奋得几乎要喷出奶来了。`);
				} else {
					r.push(`只需费很少力气就能让${his2}的奶水流出来。`);
				}
			} else {
				r.push(`这极其困难，因为${milkTap.slaveName}给${girl} ${he2}所生的孩子哺乳时非常不舒服。`);
				if (milkTap.lactation > 1) {
					r.push(`然而，${His2} 的乳汁分泌过多，很快让 ${him2} 急切地想要释放。`);
				} else {
					r.push(`需要一番哄劝和揉捏才能让 ${his2} 牛奶流淌，而 ${him2} 渴望得到缓解。`);
				}
			}
		} else if (milkTap.mother === slave.ID) {
			if (incestGive) {
				r.push(`这足够简单，因为 ${milkTap.slaveName} 因哺乳的淫靡而兴奋 ${his2} 自己的母亲。`);
				if (milkTap.lactation > 1) {
					r.push(`${He2} 兴奋得几乎要喷出奶来了。`);
				} else {
					r.push(`只需费很少力气就能让${his2}的奶水流出来。`);
				}
			} else {
				r.push(`这有中等难度，因为 ${milkTap.slaveName} 觉得给 ${his2} 自己的母亲哺乳很尴尬。`);
				if (milkTap.lactation > 1) {
					r.push(`${His2} 的乳汁分泌过多，很快让 ${him2} 急切地想要释放。`);
				} else {
					r.push(`需要一番哄劝和揉捏才能让 ${his2} 牛奶流淌，而 ${him2} 渴望得到缓解。`);
				}
			}
		} else if (milkTap.father === slave.ID) {
			if (incestGive) {
				r.push(`这相当容易，因为让 ${his2} 的父亲喝下 ${his2} 的乳汁，是一个 ${milkTap.slaveName} 迫不及待想要打破的禁忌。`);
				if (milkTap.lactation > 1) {
					r.push(`${He2} 兴奋得几乎要喷出奶来了。`);
				} else {
					r.push(`只需费很少力气就能让${his2}的奶水流出来。`);
				}
			} else {
				r.push(`这非常困难，因为 ${milkTap.slaveName} 觉得让 ${his2} 的父亲从 ${him2} 那里吮奶很奇怪。`);
				if (milkTap.lactation > 1) {
					r.push(`然而，${His2} 的乳汁分泌过多，很快让 ${him2} 急切地想要释放。`);
				} else {
					r.push(`需要一番哄劝和揉捏才能让 ${his2} 牛奶流淌，而 ${him2} 渴望得到缓解。`);
				}
			}
		} else if (areSisters(slave, milkTap) === 1) {
			if (incestGive) {
				r.push(`这相当容易，因为 ${milkTap.slaveName} 喜欢与 ${his2} ${relative2} 进行性方面的尝试。`);
			} else {
				r.push(`这相当容易，因为 ${milkTap.slaveName} 想让 ${his2} ${relative2} 尝尝 ${his2} 的奶，但前提是 ${he} 也能尝到 ${hers}。`);
			}
			if (milkTap.lactation > 1) {
				r.push(`${He2} 兴奋得几乎要喷出奶来了。`);
			} else {
				r.push(`只需费很少力气就能让${his2}的奶水流出来。`);
			}
		} else if (areSisters(slave, milkTap) === 2) {
			if (incestGive) {
				r.push(`这相当容易，因为 ${milkTap.slaveName} 喜欢与 ${his2} ${relative2} 进行性方面的尝试。`);
				if (milkTap.lactation > 1) {
					r.push(`${He2} 兴奋得几乎要喷出奶来了。`);
				} else {
					r.push(`只需费很少力气就能让${his2}的奶水流出来。`);
				}
			} else {
				r.push(`这有中等难度，因为 ${milkTap.slaveName} 对与 ${his2} ${relativeTerm(milkTap, slave)} 如此亲密感到不自在。`);
				if (milkTap.lactation > 1) {
					r.push(`${His2} 的乳汁分泌过多，很快让 ${him2} 急切地想要释放。`);
				} else {
					r.push(`需要一番哄劝和揉捏才能让 ${his2} 牛奶流淌，而 ${him2} 渴望得到缓解。`);
				}
			}
		} else if (areSisters(slave, milkTap) === 3) {
			if (incestGive) {
				r.push(`这相当容易，因为 ${milkTap.slaveName} 喜欢与 ${his2} ${relative2} 进行性方面的尝试。`);
				if (milkTap.lactation > 1) {
					r.push(`${He2} 兴奋得几乎要喷出奶来了。`);
				} else {
					r.push(`只需费很少力气就能让${his2}的奶水流出来。`);
				}
			} else {
				r.push(`这稍微有些困难，因为 ${milkTap.slaveName} 对与 ${his2} ${relativeTerm(milkTap, slave)} 如此亲密感到不自在。`);
				if (milkTap.lactation > 1) {
					r.push(`${His2} 的乳汁分泌过多，很快让 ${him2} 急切地想要释放。`);
				} else {
					r.push(`需要一番哄劝和揉捏才能让 ${his2} 牛奶流淌，而 ${him2} 渴望得到缓解。`);
				}
			}
		} else if ((milkTap.lactation > 1) && (milkTap.devotion >= -20)) {
			r.push(`自从 ${milkTap.slaveName} produces so much milk, ${he2}急切地接受任何缓解来源${he2}可以管理。`);
		} else if (milkTap.devotion > 50) {
			r.push(`自从 ${milkTap.slaveName} 一心一意地奉献给你， ${he2}'会让你想允许的任何人大口吮吸 ${him2}.`);
		} else if (milkTap.devotion > 20) {
			r.push(`自从 ${milkTap.slaveName} 是顺从的， ${he2} appreciates any relief from ${his2} 肿胀的乳房。`);
		} else if (milkTap.devotion >= -20) {
			r.push(`自从 ${milkTap.slaveName} 不抵抗你的意志， ${he2} 应该能合理地遵守。如果有什么的话， ${he}'至少会感激能减轻一些压力。`);
		} else {
			r.push(`自从 ${milkTap.slaveName} 不太可能自愿服从，你只需将其束缚住 ${him2} with ${his2} 乳房暴露在外，随时可供吸吮。`);
			if (milkTap.lactation > 1) {
				r.push(`你将乳头夹固定在 ${his2} ${milkTap.nipples} 的乳头上，然后退后观看 ${his2} 的乳房涌出乳汁。当 ${he2} 未被夹住的话，流量应该足够满足你的欲望。`);
			} else {
				r.push(`你确保粗暴地引导 ${his2} 挤奶直至流出，同时一直提醒 ${him2}来说， ${he2} 如今不过是一头奶牛罢了。`);
			}
		}

		App.Events.addNode(el, r, "p");
		r = [];

		r.push(`接下来，你处理 ${slave.slaveName}.`);

		if (isAmputee(slave)) {
			r.push(`你移动无肢的 ${girl} to ${milkTap.slaveName}'s 乳头并系上 ${him} 固定在它上面，以防它从……中掉落 ${his} 嘴。`);
		} else if (tooBigBreasts(slave)) {
			r.push(`你摆好 ${him} 的姿势，让 ${his} 硕大的乳房把 ${him} 压在 ${milkTap.slaveName} 泌乳的乳头上。`);
		} else if (milkTap.fuckdoll > 0) {
			r.push(`${He}犹豫地带来${his} 把嘴凑到它溢着奶水的乳头上，不确定是否该从这具活人偶身上吮吸。`);
		} else if (slave.rivalryTarget === milkTap.ID) {
			r.push(`知道${his} 与...的关系${milkTap.slaveName}，你觉得自己最好克制${him}并固定${him} to ${milkTap.slaveName}'s 白色乳头以便${he} 别无选择，只能喝到你释放为止 ${him}.`);
		} else if (slave.relationshipTarget === milkTap.ID) {
			r.push(`这相当容易，因为 ${slave.slaveName}`);
			if (slave.relationship === 1) {
				r.push(`${he} 靠近 ${his} 朋友的乳房时，舔了舔 ${his} 的嘴唇。`);
			} else if (slave.relationship === 2) {
				r.push(`${he} 靠近 ${his} 最好朋友的乳房时，急切地舔了舔 ${his} 的嘴唇。`);
			} else if (slave.relationship === 3) {
				r.push(`舔舐${his}嘴唇并微笑着${he}靠近${his} 炮友的乳房，深知如何 ${his2}`);
				if (canTaste(slave)) {
					r.push(`牛奶的味道。`);
				} else {
					r.push(`身体的感觉。`);
				}
			} else if (slave.relationship === 4) {
				r.push(`${he} 靠近 ${his} 爱人的乳房时，舔了舔 ${his} 的嘴唇并微笑。这不会是 ${he} 第一次像这样从 ${him2} 那里吮奶。`);
			} else if (slave.relationship === 5) {
				r.push(`舔舐${his}嘴唇并微笑着${he}靠近${his} ${wife2}'s breasts. This won'不会是${he}第一次's suckled from ${him2} 像这样。`);
			}
		} else if (slave.mother === milkTap.ID) {
			r.push(`${He} 凑近 ${his} 母亲的乳头，努力回想 ${he} 是否曾经有过最喜欢的一个。`);
		} else if (slave.father === milkTap.ID) {
			if (incestTake) {
				r.push(`${He} 急切地用 ${his} 嘴唇含住 ${his} 父亲的乳头。`);
				if (canAchieveErection(milkTap)) {
					r.push(`${He} shudders with budding lust when ${he} feels the dick that sired ${him} 摸索着 ${his} 腹部。`);
				}
			} else {
				r.push(`${He} 欲言又止地低下 ${himself} to ${his} 父亲的乳头。`);
				if (canAchieveErection(milkTap)) {
					r.push(`${He} 几乎退后时 ${he} feels the dick that sired ${him} 摸索着 ${his} 腹部。`);
				}
			}
		} else if (milkTap.mother === slave.ID) {
			r.push(`${He}`);
			if (incestTake) {
				r.push(`happily`);
			} else {
				r.push(`awkwardly`);
			}
			r.push(`带著 ${his}嘴唇靠近 ${his}亲戚的乳头。`);
		} else if (milkTap.father === slave.ID) {
			r.push(`${He}`);
			if (incestTake) {
				r.push(`eagerly`);
			} else {
				r.push(`awkwardly`);
			}
			r.push(`带著 ${his}嘴唇靠近 ${his}亲戚的乳头${(canAchieveErection(slave)) ? `, ${his} 肉棒因这种变态的吸吮行为而渐渐硬起，从 ${his} child` : ``}.`);
		} else if (areSisters(slave, milkTap) === 1) {
			r.push(`${He}迅速摆出姿势 `);
			if (canTaste(slave)) {
				r.push(`taste`);
			} else {
				r.push(`从...吸吮`);
			}
			r.push(`${his} ${relative}${(slave.lactation > 0) ? `while coaxing ${his} own milk to flow` : ``}.`);
		} else if (areSisters(slave, milkTap) === 2) {
			r.push(`${He}`);
			if (incestTake) {
				r.push(`急切地用 ${his}嘴唇包裹`);
			} else {
				r.push(`犹豫地放低了 ${himself} to`);
			}
			r.push(`${his}亲戚的乳头。`);
		} else if (areSisters(slave, milkTap) === 3) {
			r.push(`${He}`);
			if (incestTake) {
				r.push(`急切地用 ${his}嘴唇包裹`);
			} else {
				r.push(`犹豫地放低了 ${himself} to`);
			}
			r.push(`${his}亲戚的乳头。`);
		} else if ((slave.fetish === "boobs") && (slave.fetishKnown === 1) && (slave.fetishStrength > 60) && (slave.devotion >= -20)) {
			r.push(`${He}迫不及待地`);
			if (hasBothArms(slave)) {
				r.push(`包裹住 ${his}双手环绕住`);
			} else {
				r.push(`挤进...`);
			}
			r.push(`${milkTap.slaveName}'那对硕大丰盈的乳房，并急切地凑上前去 ${his}乳头以吸吮。`);
		} else if ((slave.fetish === Fetish.SUBMISSIVE) && (slave.fetishStrength > 60) && (slave.fetishKnown === 1)) {
			r.push(`${He} 习惯于服从你，但天性顺从 ${he}并没有太难地顺从于 ${milkTap.slaveName}的母性照顾。`);
		} else if (slave.devotion < -20) {
			r.push(`${He}试图拒绝，于是你给其戴上 ${him} to ${milkTap.slaveName}的胸部，乳白色的 ${milkTap.nipples}乳头被夹在中间 ${his} 嘴。`);
		} else if (slave.devotion <= 20) {
			r.push(`${He}不情愿地服从你的命令，靠近 ${milkTap.slaveName}尽管有 ${his} 显然对灌满乳汁有所犹豫。`);
		} else if (slave.devotion <= 50) {
			r.push(`${He}服从你的命令，靠近 ${milkTap.slaveName}尽管有 ${his} 对灌满乳汁的想法略显犹豫。`);
		} else {
			r.push(`${He} 高兴地服从你的命令，急切地用 ${his} 嘴唇含住 ${milkTap.slaveName} 泌乳的 ${milkTap.nipples} 乳头，热情地吮吸起来。`);
		}

		App.Events.addNode(el, r, "p");
		r = [];

		if (slave.preg > slave.pregData.normalBirth / 13.33 && slave.pregKnown === 0 && slave.inflation > 1) {
			r.push(`显而易见，出了什么问题 ${slave.slaveName} as ${he}努力咽下 ${his}乳白色的餐食。在 ${his} 健康可能会进一步受到影响，你拉扯 ${him}接受医学检查。虽然大部分检查结果正常，但有一个特别引起你的注意；<span class="lime">${he} 怀孕了${(slave.preg > slave.pregData.normalBirth / 4) ? `, and surprisingly far along` : ``}.</span> ${He} 不过，应该还能应付至少两升牛奶。`);
			deflate(slave);
			discoverPregnancy(slave, true);
			pregDiscovery = 1;
		} else if (milkTap.fuckdoll > 0) {
			r.push(`轻微的呻吟声从性爱玩偶那里传来， ${slave.slaveName} 从 ${his2} 乳房喝奶。你享受这场表演，尤其是看到 ${slave.slaveName}'s 腹部稳步变大直到`);
			if (slave.inflation === 3) {
				r.push(`${his} 的腹部变得圆润紧绷，让 ${him} 看起来怀孕了。 ${He} 跳了下来 ${his2} 乳头并安顿下来 ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`并摩擦 ${his}咕咕叫的胃`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着乳汁晃荡作响。 ${He} 跳了下来 ${his2} 乳头并安顿下来 ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`并挑逗 ${his} 晃动、咕噜作响的肚子`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 肚子胀鼓鼓的，里面的乳汁晃荡作响。 ${He} 跳了下来 ${his2} 乳头并安顿下来 ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`并挑逗 ${his}咕咕叫的胃`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (milkTap.rivalryTarget === slave.ID) {
			r.push(`${milkTap.slaveName} 咧嘴笑着，${his2} 的对手被迫喝到 ${his} 的肚子`);
			if (slave.inflation === 3) {
				r.push(`几乎要被奶水撑爆。${slave.slaveName} 在 ${his} 的束缚中挣扎，直到 ${him} 体内积聚的压力压垮了 ${him}，使 ${him} 直接昏倒在 ${milkTap.slaveName} 柔软的乳房上。你赶紧把 ${him} 从乳头上移开，以免 ${he} 被淹没`);
			} else if (slave.inflation === 2) {
				r.push(`圆滚滚的，随着奶水晃动、晃荡。你解开 ${his} 的束缚，让 ${him} 瘫倒在地板上。`);
				if (hasAnyArms(slave)) {
					r.push(`${He}小心翼翼地爬开 ${milkTap.slaveName},`);
					if (hasBothArms(slave)) {
						r.push(`one`);
					} else {
						r.push(`${his}`);
					}
					r.push(`手托着 ${his}饱胀的胃`);
				} else {
					r.push(`${He} 翻向 ${his} 身侧，因不适而呻吟`);
				}
			} else if (slave.inflation === 1) {
				r.push(`被奶水撑得鼓胀。你解开 ${his} 的束缚，让 ${him} 瘫倒在地板上。`);
				if (hasAnyArms(slave)) {
					r.push(`${He} 小心翼翼地坐起身，开始揉按 ${his} 饱胀的肚子`);
				} else {
					r.push(`${He} 翻到 ${his} 背上，可怜地打着嗝`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (milkTap.relationshipTarget === slave.ID) {
			if (milkTap.relationship === 1) {
				r.push(`${milkTap.slaveName} 满足地叹了口气，${his2} 朋友正从 ${his2} 的乳房深深吮吸。你欣赏着这一幕，尤其是 ${slave.slaveName} 的肚子渐渐鼓胀起来，直到`);
				if (slave.inflation === 3) {
					r.push(`${his} 的腹部变得圆润紧绷，让 ${him} 看起来怀孕了。 ${He} 跳了下来 ${his}朋友的乳头并安顿下来 ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`并摩擦 ${his}咕咕叫的胃`);
					}
				} else if (slave.inflation === 2) {
					r.push(`${his} 肚子圆滚滚的，随着乳汁晃荡作响。 ${He} 跳了下来 ${his}朋友的乳头并安顿下来 ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`并挑逗 ${his} 晃动、咕噜作响的肚子`);
					}
				} else if (slave.inflation === 1) {
					r.push(`${his} 肚子胀鼓鼓的，里面的乳汁晃荡作响。 ${He} 跳了下来 ${his}朋友的乳头并安顿下来 ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`并挑逗 ${his}咕咕叫的胃`);
					}
				}
				r.push(r.pop() + `.`);
			} else if (milkTap.relationship === 2) {
				r.push(`${milkTap.slaveName} 满足地叹了口气，${his2} 最好的朋友正从 ${his2} 的乳房深深吮吸。你欣赏着这一幕，尤其是 ${slave.slaveName} 的肚子渐渐鼓胀起来，直到`);
				if (slave.inflation === 3) {
					r.push(`${his} 的腹部变得圆润紧绷，让 ${him} 看起来怀孕了。 ${He} 跳了下来 ${his} 最好朋友的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`并摩擦 ${his}咕咕叫的胃`);
					}
				} else if (slave.inflation === 2) {
					r.push(`${his} 肚子圆滚滚的，随着乳汁晃荡作响。 ${He} 跳了下来 ${his} 最好朋友的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`并挑逗 ${his} 晃动、咕噜作响的肚子`);
					}
				} else if (slave.inflation === 1) {
					r.push(`${his} 肚子胀鼓鼓的，里面的乳汁晃荡作响。 ${He} 跳了下来 ${his} 最好朋友的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`并挑逗 ${his}咕咕叫的胃`);
					}
				}
				r.push(r.pop() + `.`);
			} else if (milkTap.relationship === 3) {
				r.push(`${milkTap.slaveName} 淫荡地呻吟着，${his2} 炮友正从 ${his2} 的乳房深深吮吸，尽管平时做爱时常常哺喂 ${slave.slaveName}，此刻仍尽情品尝。你欣赏着这一幕，尤其是 ${slave.slaveName} 的肚子渐渐鼓胀起来，直到`);

				if (slave.inflation === 3) {
					r.push(`${his} 的腹部变得圆润紧绷，让 ${him} 看起来怀孕了。 ${He} 跳了下来 ${his} 炮友的乳头，然后沉入 ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`并摩擦 ${his}咕咕叫的胃`);
					}
				} else if (slave.inflation === 2) {
					r.push(`${his} 肚子圆滚滚的，随着乳汁晃荡作响。 ${He} 跳了下来 ${his} 炮友的乳头，然后沉入 ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`并挑逗 ${his} 晃动、咕噜作响的肚子`);
					}
				} else if (slave.inflation === 1) {
					r.push(`${his} 肚子胀鼓鼓的，里面的乳汁晃荡作响。 ${He} 跳了下来 ${his} 炮友的乳头，然后沉入 ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`并挑逗 ${his}咕咕叫的胃`);
					}
				}
				r.push(r.pop() + `.`);
			} else if (milkTap.relationship === 4) {
				r.push(`${milkTap.slaveName} 淫荡地呻吟着，${his2} 情人正从 ${his2} 的乳房深深吮吸，尽管平时做爱时常常哺喂 ${slave.slaveName}，此刻仍尽情品尝。你欣赏着这一幕，尤其是 ${slave.slaveName} 的肚子渐渐鼓胀起来，直到`);
				if (slave.inflation === 3) {
					r.push(`${his} 的腹部变得圆润紧绷，让 ${him} 看起来怀孕了。 ${He} 跳了下来 ${his} 爱人的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`并摩擦 ${his}咕咕叫的胃`);
					}
				} else if (slave.inflation === 2) {
					r.push(`${his} 肚子圆滚滚的，随着乳汁晃荡作响。 ${He} 跳了下来 ${his} 爱人的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`并挑逗 ${his} 晃动、咕噜作响的肚子`);
					}
				} else if (slave.inflation === 1) {
					r.push(`${his} 肚子胀鼓鼓的，里面的乳汁晃荡作响。 ${He} 跳了下来 ${his} 爱人的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`并挑逗 ${his}咕咕叫的胃`);
					}
				}
				r.push(r.pop() + `.`);
			} else if (milkTap.relationship === 5) {
				r.push(`${milkTap.slaveName} 淫荡地呻吟着，${his2} 妻子正从 ${his2} 的乳房深深吮吸，尽管平时做爱时常常哺喂 ${slave.slaveName}，此刻仍尽情品尝。你欣赏着这一幕，尤其是 ${slave.slaveName} 的肚子渐渐鼓胀起来，直到`);
				if (slave.inflation === 3) {
					r.push(`${his} 的腹部变得圆润紧绷，让 ${him} 看起来怀孕了。 ${He} 跳了下来 ${his} ${wife2} 的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`并摩擦 ${his}咕咕叫的胃`);
					}
				} else if (slave.inflation === 2) {
					r.push(`${his} 肚子圆滚滚的，随着乳汁晃荡作响。 ${He} 跳了下来 ${his} ${wife2} 的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`并挑逗 ${his} 晃动、咕噜作响的肚子`);
					}
				} else if (slave.inflation === 1) {
					r.push(`${his} 肚子胀鼓鼓的，里面的乳汁晃荡作响。 ${He} 跳了下来 ${his} ${wife2} 的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`并挑逗 ${his}咕咕叫的胃`);
					}
				}
				r.push(r.pop() + `.`);
			}
		} else if (slave.mother === milkTap.ID) {
			r.push(`${milkTap.slaveName} 满足地叹了口气，${his2} 年幼的 ${girl} 又一次从 ${his2} 的乳房吮吸。你欣赏着这一幕，尤其是 ${slave.slaveName} 的肚子渐渐鼓胀起来，直到`);

			if (slave.inflation === 3) {
				r.push(`${his} 的腹部变得圆润紧绷，让 ${him} 看起来怀孕了。 ${He} 跳了下来 ${his} 母亲的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`并摩擦 ${his}咕咕叫的胃`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着乳汁晃荡作响。 ${He} 跳了下来 ${his} 母亲的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`并挑逗 ${his} 晃动、咕噜作响的肚子`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 肚子胀鼓鼓的，里面的乳汁晃荡作响。 ${He} 跳了下来 ${his} 母亲的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`并挑逗 ${his}咕咕叫的胃`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (slave.father === milkTap.ID) {
			r.push(`${milkTap.slaveName} 淫荡地呻吟着，${his2} ${relativeTerm(milkTap, slave)} 从 ${his2} 乳房吮吸${(canAchieveErection(milkTap)) ? `, ${his2} dick throbbing with lust` : ``}. 你享受这场表演，尤其是看到 ${slave.slaveName}'s 腹部稳步变大直到`);

			if (slave.inflation === 3) {
				r.push(`${his} 的腹部变得圆润紧绷，让 ${him} 看起来怀孕了。 ${He} 跳了下来 ${his} 父亲的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`并摩擦 ${his}咕咕叫的胃`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着乳汁晃荡作响。 ${He} 跳了下来 ${his} 父亲的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`并挑逗 ${his} 晃动、咕噜作响的肚子`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 肚子胀鼓鼓的，里面的乳汁晃荡作响。 ${He} 跳了下来 ${his} 父亲的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`并挑逗 ${his}咕咕叫的胃`);
				}
			}
			if (canAchieveErection(milkTap)) {
				r.push(r.pop() + `.`);
				if (incestTake) {
					r.push(` 的方式 ${he} 正在扭动 ${his} 臀部暗示 ${he} 不是还没完 ${his} 爸爸 ${his} 父亲的呻吟证实了 ${he} 正在逗弄 ${him2} with ${his} 后面。 ${He} 咯咯笑着，看着发情的母牛射在 ${his} 臀部`);
				} else {
					r.push(`${He} 没待多久，一声强烈的呻吟和一股精液喷过 ${his} 背面被好色的牛吓了一跳 ${him} 来自 ${his} 休息`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (milkTap.mother === slave.ID) {
			r.push(`${milkTap.slaveName} 淫荡地呻吟着，${he2} 享受着角色互换，${his2} 母亲正从 ${his2} 的乳房吮吸。你欣赏着这一幕，尤其是 ${slave.slaveName} 的肚子渐渐鼓胀起来，直到`);

			if (slave.inflation === 3) {
				r.push(`${his} 的腹部变得圆润紧绷，让 ${him} 看起来怀孕了。 ${He} 跳了下来 ${his} ${relative} 的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`并摩擦 ${his}咕咕叫的胃`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着乳汁晃荡作响。 ${He} 跳了下来 ${his} ${relative} 的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`并挑逗 ${his} 晃动、咕噜作响的肚子`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 肚子胀鼓鼓的，里面的乳汁晃荡作响。 ${He} 跳了下来 ${his} ${relative} 的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`并挑逗 ${his}咕咕叫的胃`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (milkTap.father === slave.ID) {
			r.push(`${milkTap.slaveName}淫荡地呻吟着，${his2}父亲吮吸着${his2}的乳房。你欣赏着这一幕，尤其是${slave.slaveName}的肚子逐渐变大的景象，直到`);

			if (slave.inflation === 3) {
				r.push(`${his} 的腹部变得圆润紧绷，让 ${him} 看起来怀孕了。 ${He} 跳了下来 ${his} ${relative} 的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`并摩擦 ${his}咕咕叫的胃`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着乳汁晃荡作响。 ${He} 跳了下来 ${his} ${relative} 的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`并挑逗 ${his} 晃动、咕噜作响的肚子`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 肚子胀鼓鼓的，里面的乳汁晃荡作响。 ${He} 跳了下来 ${his} ${relative} 的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`并挑逗 ${his}咕咕叫的胃`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (areSisters(slave, milkTap) === 1) {
			r.push(`${milkTap.slaveName}满足地叹了口气，${his2} ${relativeTerm(milkTap, slave)}吮吸着${his2}的乳房。你欣赏着这一幕，尤其是${slave.slaveName}的肚子逐渐变大的景象，直到`);

			if (slave.inflation === 3) {
				r.push(`${his} 的腹部变得圆润紧绷，让 ${him} 看起来怀孕了。 ${He} 跳了下来 ${his} ${relative} 的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`并摩擦 ${his}咕咕叫的胃`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着乳汁晃荡作响。 ${He} 跳了下来 ${his} ${relative} 的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`并挑逗 ${his} 晃动、咕噜作响的肚子`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 肚子胀鼓鼓的，里面的乳汁晃荡作响。 ${He} 跳了下来 ${his} ${relative} 的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`并挑逗 ${his}咕咕叫的胃`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (areSisters(slave, milkTap) === 2) {
			r.push(`${milkTap.slaveName} 嘘声淫荡地响起 ${his2}`);
			if (milkTap.actualAge >= slave.actualAge) {
				r.push(`little`);
			} else {
				r.push(`big`);
			}
			r.push(`${relativeTerm(milkTap, slave)}吮吸着${his2}的乳房。你欣赏着这一幕，尤其是${slave.slaveName}的肚子逐渐变大的景象，直到`);
			if (slave.inflation === 3) {
				r.push(`${his} 的腹部变得圆润紧绷，让 ${him} 看起来怀孕了。 ${He} 跳了下来 ${his} ${relative} 的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`并摩擦 ${his}咕咕叫的胃`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着乳汁晃荡作响。 ${He} 跳了下来 ${his} ${relative} 的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`并挑逗 ${his} 晃动、咕噜作响的肚子`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 肚子胀鼓鼓的，里面的乳汁晃荡作响。 ${He} 跳了下来 ${his} ${relative} 的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);

				if (hasAnyArms(slave)) {
					r.push(`并挑逗 ${his}咕咕叫的胃`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (areSisters(slave, milkTap) === 3) {
			r.push(`${milkTap.slaveName}淫荡地呻吟着，${his2} ${relative2}吮吸着${his2}的乳房。你欣赏着这一幕，尤其是${slave.slaveName}的肚子逐渐变大的景象，直到`);
			if (slave.inflation === 3) {
				r.push(`${his} 的腹部变得圆润紧绷，让 ${him} 看起来怀孕了。 ${He} 跳了下来 ${his} ${relative} 的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);

				if (hasAnyArms(slave)) {
					r.push(`并摩擦 ${his}咕咕叫的胃`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着乳汁晃荡作响。 ${He} 跳了下来 ${his} ${relative} 的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);

				if (hasAnyArms(slave)) {
					r.push(`并挑逗 ${his} 晃动、咕噜作响的肚子`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 肚子胀鼓鼓的，里面的乳汁晃荡作响。 ${He} 跳了下来 ${his} ${relative} 的乳头并逐渐进入 ${his2} 乳房，一边打嗝一边短暂休息`);

				if (hasAnyArms(slave)) {
					r.push(`并挑逗 ${his}咕咕叫的胃`);
				}
			}
			r.push(r.pop() + `.`);
		} else if ((slave.devotion < -20) && (milkTap.devotion < -20)) {
			r.push(`既然你有两个被束缚且不情愿的奴隶，挤奶的工作 ${milkTap.slaveName}'她的乳房掉落在你身上。那't mean you can't have fun doing it though.`);
			if (canDoVaginal(milkTap)) {
				r.push(`移动到被束缚的母牛身后，同时`);
				if (V.PC.dick === 0) {
					r.push(`穿上 strapon,`);
				} else {
					r.push(`挑逗你坚硬的阴茎,`);
				}
				r.push(`你推动 ${him2} 允许你将自己插入 ${his2}`);
				if (milkTap.vagina === 0) {
					r.push(`virgin`);
				}
				r.push(`阴道。你调整好姿势，伸手绕到${his2}巨大的乳房上，开始随着你的抽插节奏揉捏它们。过了一段时间，你和啜泣的母牛都经历了几次高潮，${slave.slaveName}被足够的乳汁撑得膨胀起来。`);
				actX(milkTap, "vaginal");
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(milkTap, 40, 0, V.PC);
				}
			} else if (canDoAnal(milkTap)) {
				r.push(`移动到被束缚的母牛身后，同时`);
				if (V.PC.dick === 0) {
					r.push(`donning a strap-on,`);
				} else {
					r.push(`teasing your erect cock,`);
				}
				r.push(`你推动 ${him2} 允许你将自己插入 ${his2}`);
				if (milkTap.anus === 0) {
					r.push(`virgin`);
				}
				r.push(`臀部。你调整好姿势，伸手绕到${his2}巨大的乳房上，开始随着你的抽插节奏揉捏它们。过了一段时间，你和啜泣的母牛都经历了几次高潮，${slave.slaveName}被足够的乳汁撑得膨胀起来。`);
				actX(milkTap, "anal");
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(milkTap, 40, 1, V.PC);
				}
			} else if (V.PC.dick !== 0 && milkTap.butt > 4) {
				r.push(`你移到被束缚的母牛身后，一边挑逗自己勃起的阴茎，一边向前挺进 ${him2} 向前，好让你的阴茎挤进 ${his2}丰满的臀部。你逐渐适应了，伸手环抱住${his2} 巨大的乳房并开始随着你的冲刺揉捏它们。过了一段时间，以及在哭泣的母牛背部经历了数次高潮之后，是 ${slave.slaveName} 装满了足够的牛奶。`);
			} else if (V.PC.dick !== 0 && !hasAnyLegs(milkTap)) {
				r.push(`在被束缚的牛后面走动，同时逗弄着你挺立的阴茎，你发现很难找到合适的地方插入。叹了口气，你抬起了${his2} 戴着腰带的屁股抬向空中，好让自己能在 ${his2}`);
				if (milkTap.weight > 95) {
					r.push(`soft`);
				}
				r.push(`大腿。你调整好姿势，伸手绕到${his2}巨大的乳房上，开始随着你的抽插节奏揉捏它们。过了一段时间，在射出几股之后${(milkTap.belly >= 1500) ? `喷洒在啜泣的母牛圆鼓鼓的腹部上` : ``}, is ${slave.slaveName} 装满了足够的牛奶。`);
			} else {
				r.push(`由于没有可以插入的孔洞，你干脆伸手环抱住 ${milkTap.slaveName} 和开始抚摸并挤奶 ${his2}丰满的胸部。过了一段时间，${slave.slaveName} 终于胀到了你想要的尺寸。`);
			}
			r.push(`站立并释放 ${him} 来自 ${milkTap.slaveName}, 让你终于有机会看到 ${slave.slaveName}'s`);

			if (slave.inflation === 3) {
				r.push(`紧绷、圆润的腹部。`);
			} else if (slave.inflation === 2) {
				r.push(`圆润、摇晃的腹部。`);
			} else {
				r.push(`鼓胀、晃动的肚子。`);
			}
			r.push(`你只是希望自己能多享受一点，不过把乳汁强行灌进扭动的奴隶体内还是相当令人愉快的。两个奴隶都<span class="mediumorchid">怨恨</span>你逼她们做的事，并因此<span class="gold">害怕你</span>。`);
			slave.devotion -= 5;
			slave.trust -= 5;
			milkTap.devotion -= 5;
			milkTap.trust -= 5;
			if (canDoVaginal(milkTap) && (milkTap.vagina === 0)) {
				r.push(`${milkTap.slaveName} <span class="mediumorchid">尤其是，</span>刚刚<span class="lime">失去了${his}童贞</span>，这让你颇为不便。`);
				milkTap.devotion -= 5;
				milkTap.vagina = 1;
			} else if (canDoAnal(milkTap) && (milkTap.anus === 0)) {
				r.push(`${milkTap.slaveName} <span class="mediumorchid">尤其是，</span>刚刚<span class="lime">失去了${his}后庭童贞</span>，这让你颇为不便。`);
				milkTap.devotion -= 5;
				milkTap.anus = 1;
			}
		} else if (milkTap.devotion < -20) {
			r.push(`既然你的奶牛已被束缚，你命令更听话的 ${slave.slaveName}以享受 ${himself} with ${milkTap.slaveName}'s的乳房。当${he}吸吮时，你可以'忍不住注意到那诱人的姿态 ${he}扭动着 ${his} 后面。`);
			if (canDoVaginal(slave)) {
				if (V.PC.dick === 0) {
					r.push(`穿上 strapon，`);
				} else {
					r.push(`挑逗你逐渐硬起的阴茎，`);
				}
				r.push(`你将${him}更深地推入抗议的${milkTap.slaveName}体内，然后骑上${his}`);
				if (slave.vagina === 0) {
					r.push(`virgin`);
				}
				r.push(`阴道，后入式。你双臂环住${slave.slaveName}的腰腹，以便感受${his}的肚子因乳汁而膨胀。`);
				if (slave.inflation === 3) {
					r.push(`你多次高潮，同时感到 ${his} 肚子因乳汁慢慢变圆，变成一团颤动的肉，最终在你猥亵的手指下绷紧。`);
				} else if (slave.inflation === 2) {
					r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 乳房因乳汁而缓缓鼓胀，在你的揉捏之下最终变成一团颤巍巍的肉。`);
				} else {
					r.push(`你感受到高潮 ${his} 乳房在你的揉捏之下因乳汁而缓缓鼓胀。`);
				}
				r.push(`只有当你把体重从那个蠕动的乳汁气球上移开时，才 ${he}允许拉 ${himself}从<span class="mediumorchid">愤恨的 ${milkTap.slaveName}</span> 和抓住 ${his} 呼吸。`);
				if (slave.vagina === 0) {
					r.push(`${His}的感官如此不堪重负，${he}甚至没注意到你<span class="lime">撕开了${his}的阴道。</span>`);
				}
				actX(slave, "vaginal");
			} else if (canDoAnal(slave)) {
				if (V.PC.dick === 0) {
					r.push(`Donning a strap-on,`);
				} else {
					r.push(`Teasing your stiffening cock,`);
				}
				r.push(`你将${him}更深地推入抗议的${milkTap.slaveName}体内，然后骑上${his}`);
				if (slave.anus === 0) {
					r.push(`virgin`);
				}
				r.push(`肛门，后入式。你双臂环住${slave.slaveName}的腰腹，以便感受${his}的肚子因乳汁而膨胀。`);

				if (slave.inflation === 3) {
					r.push(`你多次高潮，同时感到 ${his} 肚子因乳汁慢慢变圆，变成一团颤动的肉，最终在你猥亵的手指下绷紧。`);
				} else if (slave.inflation === 2) {
					r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 乳房因乳汁而缓缓鼓胀，在你的揉捏之下最终变成一团颤巍巍的肉。`);
				} else {
					r.push(`你感受到高潮 ${his} 乳房在你的揉捏之下因乳汁而缓缓鼓胀。`);
				}
				r.push(`只有当你把体重从那个蠕动的乳汁气球上移开时，才 ${he}允许拉 ${himself}从<span class="mediumorchid">愤恨的 ${milkTap.slaveName}</span> 和抓住 ${his} 呼吸。`);
				if (slave.anus === 0) {
					r.push(`${His}感官被如此强烈地冲击着，${he}甚至没注意到你<span class="lime">闯入了 ${his}肛门。</span>`);
				}
				actX(slave, "anal");
			} else if (V.PC.dick !== 0 && slave.butt > 4) {
				r.push(`撩拨着你逐渐坚硬的阴茎，你将${him}更深地插入到挣扎的${milkTap.slaveName} 和将你的阴茎夹在 ${his}巨大的臀部之间。你用双臂环住 ${slave.slaveName}的腰部，以便感受到 ${his} 你抽送着，小腹因乳汁而胀起 ${his} 臀部。`);

				if (slave.inflation === 3) {
					r.push(`你多次高潮，同时感到 ${his} 肚子因乳汁慢慢变圆，变成一团颤动的肉，最终在你猥亵的手指下绷紧。`);
				} else if (slave.inflation === 2) {
					r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 乳房因乳汁而缓缓鼓胀，在你的揉捏之下最终变成一团颤巍巍的肉。`);
				} else {
					r.push(`你感受到高潮 ${his} 乳房在你的揉捏之下因乳汁而缓缓鼓胀。`);
				}
				r.push(`只有当你把体重从那个蠕动的乳汁气球上移开时，才 ${he}允许拉 ${himself}从<span class="mediumorchid">愤恨的 ${milkTap.slaveName}</span> 和抓住 ${his} 呼吸。`);
			} else if (V.PC.dick !== 0 && hasBothLegs(slave)) {
				r.push(`你挑逗着逐渐硬起的阴茎，却发现几乎没有地方可以插进去。你叹了口气，把${his}被束带绑住的屁股抬到空中，将${him}更深地推入抗议的${milkTap.slaveName}体内，然后把阴茎挤进${his}之间`);
				if (slave.weight > 95) {
					r.push(`soft`);
				}
				r.push(`的大腿。你用双臂环住 ${slave.slaveName}的腰部，以便感受到 ${his} 你抽送着，小腹因乳汁而胀起 ${his} 臀部。`);

				if (slave.inflation === 3) {
					r.push(`你多次高潮，同时感到 ${his} 肚子因乳汁慢慢变圆，变成一团颤动的肉，最终在你猥亵的手指下绷紧。`);
				} else if (slave.inflation === 2) {
					r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 乳房因乳汁而缓缓鼓胀，在你的揉捏之下最终变成一团颤巍巍的肉。`);
				} else {
					r.push(`你感受到高潮 ${his} 乳房在你的揉捏之下因乳汁而缓缓鼓胀。`);
				}
				r.push(`只有当你把体重从那个蠕动的乳汁气球上移开时，才 ${he}允许拉 ${himself}从<span class="mediumorchid">愤恨的 ${milkTap.slaveName}</span> 和抓住 ${his} 呼吸。`);
			} else {
				r.push(`由于没有可以插入的孔洞，你干脆伸手环抱住 ${him}并推动 ${him}更深地插入到挣扎的${milkTap.slaveName}。你将一只手伸向 ${slave.slaveName}的腰部，以便感受到 ${his} 小腹因乳汁而胀起，并引导着另一人来到你的`);

				if (V.PC.dick === 0) {
					r.push(`湿润的阴道。`);
				} else {
					r.push(`坚硬的阴茎。`);
				}
				if (slave.inflation === 3) {
					r.push(`你多次高潮，同时感到 ${his} 肚子因乳汁慢慢变圆，变成一团颤动的肉，最终在你猥亵的手指下绷紧。`);
				} else if (slave.inflation === 2) {
					r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 乳房因乳汁而缓缓鼓胀，在你的揉捏之下最终变成一团颤巍巍的肉。`);
				} else {
					r.push(`你感受到高潮 ${his} 乳房在你的揉捏之下因乳汁而缓缓鼓胀。`);
				}
				r.push(`只有当你把体重从那个蠕动的乳汁气球上移开时，才 ${he}允许拉 ${himself}从<span class="mediumorchid">愤恨的 ${milkTap.slaveName}</span> 和抓住 ${his} 呼吸。`);
			}
			r.push(`${He}给了颤抖的 ${milkTap.slaveName}一个歉意的眼神，然后坐了下来。这只可怜的牛还不习惯这样，<span class="gold">对你的意愿</span> 从你的奴隶身上拿走你想要的东西。`);
			milkTap.devotion -= 5;
			milkTap.trust -= 5;
			if (canDoVaginal(slave) && (slave.vagina === 0)) {
				slave.vagina = 1;
			} else if (canDoAnal(slave) && (slave.anus === 0)) {
				slave.anus = 1;
			}
		} else if ((milkTap.fetish === "boobs") && (milkTap.fetishStrength > 60) && (milkTap.devotion > 20) && (slave.devotion < -20)) {
			if (canDoVaginal(slave)) {
				r.push(`你摆好被束缚的${slave.slaveName}的姿势，以便你能插入${his}`);
				if (slave.vagina === 0) {
					r.push(`virgin`);
				}
				r.push(`pussy`);
				if (V.PC.dick === 0) {
					r.push(`使用 strapon`);
				}
				r.push(`while ${he} is forced to drink from ${milkTap.slaveName}'s乳房。每一次将阴茎插入扭动的奴隶体内，你都把${him}推入呻吟的${milkTap.slaveName}口中，迫使更多的乳汁流下${his}的喉咙。你用一只手臂环住${slave.slaveName}的腰部，以便感受到 ${his} 肚子里胀满了奶水，把另一只手放到 ${milkTap.slaveName}'空闲的乳头上，清楚知道有多少 ${he} loves having it groped.`);

				if (slave.inflation === 3) {
					r.push(`你多次高潮，同时感到 ${his} 肚子随着奶水慢慢鼓起，化作一团颤动的肉，最后在你亵玩的手指下绷得紧绷`);
				} else if (slave.inflation === 2) {
					r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 肚子因乳汁而慢慢变圆，最终在你的揉弄下化成一团颤动的肉`);
				} else {
					r.push(`你感受到高潮 ${his} 在你的揉弄下，肚子因乳汁而慢慢变圆`);
				}
				r.push(`和 ${milkTap.slaveName} 更多。 ${He2} is semi-conscious, drooling in <span class="hotpink">pleasure and satisfaction,</span> 等你放开那胀满的 ${slave.slaveName} 来自 ${his} 驯服。轻拍 ${his2} 丰满的乳房被很好地挤奶了，你知道 ${he2}'很快就会从中出来，急切地乞求你再挤一次奶。 ${slave.slaveName}，另一方面，是关于 ${his} 肿胀的腹部 <span class="mediumorchid">带着厌恶</span> 和 <span class="gold">恐惧</span> 你的力量控制着 ${him}.`);
				if (slave.anus === 0) {
					r.push(`${He} <span class="mediumorchid">更加恨你了</span>，因为你<span class="lime">破开了${his}的处女阴道。</span>`);
				}
				actX(slave, "vaginal");
			} else if (canDoAnal(slave)) {
				r.push(`你摆好被束缚的${slave.slaveName}的姿势，以便你能插入${his}`);
				if (slave.anus === 0) {
					r.push(`virgin`);
				}
				r.push(`ass`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`while ${he} is forced to drink from ${milkTap.slaveName}'s乳房。每一次将阴茎插入扭动的奴隶体内，你都把${him}推入呻吟的${milkTap.slaveName}口中，迫使更多的乳汁流下${his}的喉咙。你用一只手臂环住${slave.slaveName}的腰部，以便感受到 ${his} 肚子里胀满了奶水，把另一只手放到 ${milkTap.slaveName}'空闲的乳头上，清楚知道有多少 ${he} loves having it groped.`);

				if (slave.inflation === 3) {
					r.push(`你多次高潮，同时感到 ${his} 肚子随着奶水慢慢鼓起，化作一团颤动的肉，最后在你亵玩的手指下绷得紧绷`);
				} else if (slave.inflation === 2) {
					r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 肚子因乳汁而慢慢变圆，最终在你的揉弄下化成一团颤动的肉`);
				} else {
					r.push(`你感受到高潮 ${his} 在你的揉弄下，肚子因乳汁而慢慢变圆`);
				}
				r.push(`和 ${milkTap.slaveName} 更多。 ${He2} is semi-conscious, drooling in <span class="hotpink">pleasure and satisfaction,</span> 等你放开那胀满的 ${slave.slaveName} 来自 ${his} 驯服。轻拍 ${his2} 丰满的乳房被很好地挤奶了，你知道 ${he2}'很快就会从中出来，急切地乞求你再挤一次奶。 ${slave.slaveName}，另一方面，是关于 ${his} 肿胀的腹部 <span class="mediumorchid">带着厌恶</span> 和 <span class="gold">恐惧</span> 你的力量控制着 ${him}.`);
				if (slave.anus === 0) {
					r.push(`${He} <span class="mediumorchid">更加恨你了</span>，因为你<span class="lime">破开了${his}的处女肛门。</span>`);
				}
				actX(slave, "anal");
			} else if (V.PC.dick !== 0 && slave.butt > 4) {
				r.push(`你将被束缚的 ${slave.slaveName} 这样你就能把你的鸡巴在……之间摩擦 ${his}巨大的臀部，同时 ${he} is forced to drink from ${milkTap.slaveName}'的乳房。每一次对扭动的奴隶的冲刺，你都把${him}推入${milkTap.slaveName}的呻吟中，迫使更多的乳汁流进${his}的喉咙。你用一只手臂环绕着${slave.slaveName}的腰部，以便感受到 ${his} 肚子里胀满了奶水，把另一只手放到 ${milkTap.slaveName}'空闲的乳头上，清楚知道有多少 ${he} loves having it groped.`);

				if (slave.inflation === 3) {
					r.push(`你多次高潮，同时感到 ${his} 肚子随着奶水慢慢鼓起，化作一团颤动的肉，最后在你亵玩的手指下绷得紧绷`);
				} else if (slave.inflation === 2) {
					r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 肚子因乳汁而慢慢变圆，最终在你的揉弄下化成一团颤动的肉`);
				} else {
					r.push(`你感受到高潮 ${his} 在你的揉弄下，肚子因乳汁而慢慢变圆`);
				}
				r.push(`和 ${milkTap.slaveName} 更多。 ${He2} is semi-conscious, drooling in <span class="hotpink">pleasure and satisfaction,</span> 等你放开那胀满的 ${slave.slaveName} 来自 ${his} 驯服。轻拍 ${his2} 丰满的乳房被很好地挤奶了，你知道 ${he}'很快就会从中出来，急切地乞求你再挤一次奶。 ${slave.slaveName}，另一方面，是关于 ${his}肿胀的腹部，以及精液浸透的背部，<span class="mediumorchid">带着厌恶</span> 和 <span class="gold">恐惧</span> 你的力量控制着 ${him}.`);
			} else if (V.PC.dick !== 0 && hasBothLegs(slave)) {
				r.push(`你摆好被束缚的${slave.slaveName}的姿势，以便你能操${his}`);
				if (slave.weight > 95) {
					r.push(`soft`);
				}
				r.push(`大腿，因为实在没有更好的选择，同时 ${he} is forced to drink from ${milkTap.slaveName}'的乳房。每一次对扭动的奴隶的冲刺，你都把${him}推入${milkTap.slaveName}的呻吟中，迫使更多的乳汁流进${his}的喉咙。你用一只手臂环绕着${slave.slaveName}的腰部，以便感受到 ${his} 肚子里胀满了奶水，把另一只手放到 ${milkTap.slaveName}'空闲的乳头上，清楚知道有多少 ${he} loves having it groped.`);

				if (slave.inflation === 3) {
					r.push(`你多次高潮，同时感到 ${his} 肚子随着奶水慢慢鼓起，化作一团颤动的肉，最后在你亵玩的手指下绷得紧绷`);
				} else if (slave.inflation === 2) {
					r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 肚子因乳汁而慢慢变圆，最终在你的揉弄下化成一团颤动的肉`);
				} else {
					r.push(`你感受到高潮 ${his} 在你的揉弄下，肚子因乳汁而慢慢变圆`);
				}
				r.push(`和 ${milkTap.slaveName} 更多。 ${He2} is semi-conscious, drooling in <span class="hotpink">pleasure and satisfaction,</span> 等你放开那胀满的 ${slave.slaveName} 来自 ${his} 驯服。轻拍 ${his2} 丰满的乳房被很好地挤奶了，你知道 ${he2}'很快就会从中出来，急切地乞求你再挤一次奶。 ${slave.slaveName}，另一方面，是关于 ${his}肿胀且布满精液的腹部 <span class="mediumorchid">带着厌恶</span> 和 <span class="gold">恐惧</span> 你的力量控制着 ${him}.`);
			} else {
				r.push(`你摆好被束缚的${slave.slaveName}的姿势，以便你能摩擦你的`);
				if (V.PC.dick === 0) {
					r.push(`clit`);
				} else {
					r.push(`dick`);
				}
				r.push(`对抗 ${him} 而 ${he} is forced to drink from ${milkTap.slaveName}'的乳房，因为 ${he} 没有其他更好的方式来取悦你，而你正把注意力放在你渴望的奶牛身上。每一次将阴茎抵在扭动的奴隶身上，你都把 ${him} 推入呻吟的 ${milkTap.slaveName}，迫使更多的乳汁流进 ${his} 的喉咙。你用一只手臂环住 ${slave.slaveName}的腰部，以便感受到 ${his} 肚子里胀满了奶水，把另一只手放到 ${milkTap.slaveName}'空闲的乳头上，清楚知道有多少 ${he} loves having it groped.`);

				if (slave.inflation === 3) {
					r.push(`你多次高潮，同时感到 ${his} 肚子随着奶水慢慢鼓起，化作一团颤动的肉，最后在你亵玩的手指下绷得紧绷`);
				} else if (slave.inflation === 2) {
					r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 肚子因乳汁而慢慢变圆，最终在你的揉弄下化成一团颤动的肉`);
				} else {
					r.push(`你感受到高潮 ${his} 在你的揉弄下，肚子因乳汁而慢慢变圆`);
				}
				r.push(`和 ${milkTap.slaveName} 更多。 ${He2} is semi-conscious, drooling in <span class="hotpink">pleasure and satisfaction,</span> 等你放开那胀满的 ${slave.slaveName} 来自 ${his} 驯服。轻拍 ${his2} 丰满的乳房被很好地挤奶了，你知道 ${he2}'很快就会从中出来，急切地乞求你再挤一次奶。 ${slave.slaveName}，另一方面，是关于 ${his} 肿胀的腹部 <span class="mediumorchid">带着厌恶</span> 和 <span class="gold">恐惧</span> 你的力量控制着 ${him}.`);
			}
			if (canDoVaginal(slave) && (slave.vagina === 0)) {
				slave.vagina = 1;
				slave.devotion -= 5;
			} else if (canDoAnal(slave) && (slave.anus === 0)) {
				slave.anus = 1;
				slave.devotion -= 5;
			}
			slave.devotion -= 5;
			slave.trust -= 5;
			milkTap.devotion += 4;
		} else if ((slave.devotion <= 20) || (milkTap.devotion <= 20)) {
			if (canDoVaginal(slave)) {
				r.push(`你命令 ${slave.slaveName} 以将其抬起${his} 以方便你插入 ${his}`);
				if (slave.vagina === 0) {
					r.push(`virgin`);
				}
				r.push(`pussy`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`while ${he} 从 ${milkTap.slaveName}'s breasts. With every thrust into the squirming slave, you push ${him} 进入温顺的 ${milkTap.slaveName}，迫使更多的乳汁流进 ${his} 喉咙。`);
				actX(slave, "vaginal");
			} else if (canDoAnal(slave)) {
				r.push(`你命令 ${slave.slaveName} 以将其抬起${his} 以方便你插入 ${his}`);
				if (slave.anus === 0) {
					r.push(`virgin`);
				}
				r.push(`ass`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`while ${he} 从 ${milkTap.slaveName}'s breasts. With every thrust into the squirming slave, you push ${him} 进入温顺的 ${milkTap.slaveName}，迫使更多的乳汁流进 ${his} 喉咙。`);
				actX(slave, "anal");
			} else if (V.PC.dick !== 0 && slave.butt > 4) {
				r.push(`你命令 ${slave.slaveName} 以将其抬起${his} 臀部，好让你的阴茎在两者之间摩擦 ${his}巨大的臀部，同时 ${he} 从 ${milkTap.slaveName}'s breasts. With every thrust against the squirming slave, you push ${him} 进入温顺的 ${milkTap.slaveName}，迫使更多的乳汁流进 ${his} 喉咙。`);
			} else if (V.PC.dick !== 0 && hasBothLegs(slave)) {
				r.push(`你命令 ${slave.slaveName} 以将其抬起${his} 你的屁股以便你 fucking ${his}`);
				if (slave.weight > 95) {
					r.push(`soft`);
				}
				r.push(`大腿，因为实在没有更好的选择，同时 ${he} 从 ${milkTap.slaveName}'s breasts. With every thrust against the squirming slave, you push ${him} 进入温顺的 ${milkTap.slaveName}，迫使更多的乳汁流进 ${his} 喉咙。`);
			} else {
				r.push(`你命令 ${slave.slaveName}移动到位置 ${himself} 所以你可以摩擦你的`);
				if (V.PC.dick === 0) {
					r.push(`clit`);
				} else {
					r.push(`dick`);
				}
				r.push(`对抗 ${him} 而 ${he} 从 ${milkTap.slaveName}'的乳房，因为 ${he} 没有比这更好的方式来取悦你，而你却对你的顺从牛儿大加称赞。每一次你用力抵住扭动的奴隶，你都在推着 ${him} 进入温顺的 ${milkTap.slaveName}，迫使更多的乳汁流进 ${his} 喉咙。`);
			}
			r.push(`你用手臂环住 ${slave.slaveName}的腰部，以便感受到 ${his} 肚子里胀满了奶水，把另一只手放到 ${milkTap.slaveName}'空闲的乳头上，清楚知道有多少 ${he2} loves having it groped.`);

			if (slave.inflation === 3) {
				r.push(`你多次高潮，同时感到 ${his} 肚子因乳汁慢慢变圆，变成一团颤动的肉，最终在你猥亵的手指下绷紧。`);
			} else if (slave.inflation === 2) {
				r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 乳房因乳汁而缓缓鼓胀，在你的揉捏之下最终变成一团颤巍巍的肉。`);
			} else {
				r.push(`你感受到高潮 ${his} 乳房在你的揉捏之下因乳汁而缓缓鼓胀。`);
			}
			r.push(`当你从${him}身下移开体重时，${he}气喘吁吁地倒在地上。两个奴隶似乎都不享受，只是选择尽快了事，不过${milkTap.slaveName}还是特意感谢${slave.slaveName}减轻了${his2}涨奶的乳房。`);
			if (canDoVaginal(slave) && (slave.vagina === 0)) {
				slave.vagina = 1;
			} else if (canDoAnal(slave) && (slave.anus === 0)) {
				slave.anus = 1;
			}
		} else if ((slave.devotion <= 50) || (milkTap.devotion <= 50)) {
			if (canDoVaginal(slave)) {
				r.push(`你命令 ${slave.slaveName} 以将其抬起${his} 以方便你插入 ${his}`);
				if (slave.vagina === 0) {
					r.push(`virgin`);
				}
				r.push(`pussy`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`while ${he} 从 ${milkTap.slaveName}'的乳房。 ${He}顺从地服从。每一次刺入呻吟的奴隶，你都推动${him}进入微笑的${milkTap.slaveName}，迫使更多的乳汁流进 ${his} 喉咙。`);
				actX(slave, "vaginal");
			} else if (canDoAnal(slave)) {
				r.push(`你命令 ${slave.slaveName} 以将其抬起${his} 以方便你插入 ${his}`);
				if (slave.anus === 0) {
					r.push(`virgin`);
				}
				r.push(`ass`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`while ${he} 从 ${milkTap.slaveName}'的乳房。 ${He}顺从地服从。每一次刺入呻吟的奴隶，你都推动${him}进入微笑的${milkTap.slaveName}，迫使更多的乳汁流进 ${his} 喉咙。`);
				actX(slave, "anal");
			} else if (V.PC.dick !== 0 && slave.butt > 4) {
				r.push(`你命令 ${slave.slaveName} 以将其抬起${his} 臀部，好让你的阴茎在两者之间摩擦 ${his}巨大的臀部，同时 ${he} 从 ${milkTap.slaveName}'的乳房。 ${He}顺从地服从。每一次刺入纯洁的奴隶，你都推动${him}进入微笑的${milkTap.slaveName}，迫使更多的乳汁流进 ${his} 喉咙。`);
			} else if (V.PC.dick !== 0 && hasBothLegs(slave)) {
				r.push(`你命令 ${slave.slaveName} 以将其抬起${his} 你的屁股以便你 fucking ${his}`);
				if (slave.weight > 95) {
					r.push(`soft`);
				}
				r.push(`大腿，因为实在没有更好的选择，同时 ${he} 从 ${milkTap.slaveName}'的乳房。 ${He}顺从地服从。每一次刺入纯洁的奴隶，你都推动${him}进入微笑的${milkTap.slaveName}，迫使更多的乳汁流进 ${his} 喉咙。`);
			} else {
				r.push(`你命令 ${slave.slaveName}移动到位置 ${himself} 所以你可以摩擦你的`);
				if (V.PC.dick === 0) {
					r.push(`clit`);
				} else {
					r.push(`dick`);
				}
				r.push(`对抗 ${him} 而 ${he} 从 ${milkTap.slaveName}'的乳房，因为 ${he}没有更好的方式来取悦你，当你关注你快乐的奶牛时。每一次刺入扭动的奴隶，你都推动${him}进入微笑的${milkTap.slaveName}，迫使更多的乳汁流进 ${his} 喉咙。`);
			}
			r.push(`你用手臂环住 ${slave.slaveName}'的腹部，这样你便能感觉到 ${his} 的肚子因乳汁而鼓胀，并把另一只手放到 ${milkTap.slaveName}'空闲的乳头上，清楚知道有多少 ${he2}被推回去了。`);

			if (slave.inflation === 3) {
				r.push(`你多次高潮，同时感到 ${his} 肚子因乳汁慢慢变圆，变成一团颤动的肉，最终在你猥亵的手指下绷紧。`);
			} else if (slave.inflation === 2) {
				r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 乳房因乳汁而缓缓鼓胀，在你的揉捏之下最终变成一团颤巍巍的肉。`);
			} else {
				r.push(`你感受到高潮 ${his} 乳房在你的揉捏之下因乳汁而缓缓鼓胀。`);
			}
			r.push(`当你从${him}身下移开体重时，${he}气喘吁吁地倒在地上。两个奴隶都很享受这次交合，不过${milkTap.slaveName}更是如此，因为${his2}的乳房变轻了。`);
			if (canDoVaginal(slave) && (slave.vagina === 0)) {
				r.push(`${slave.slaveName}`);
				r.push(`把${his}在将<span class="hotpink">的童贞献给你之后，感觉<span class="hotpink">与你更亲近</span>。`);
				slave.vagina = 1;
				slave.devotion += 2;
			} else if (canDoAnal(slave) && (slave.anus === 0)) {
				r.push(`${slave.slaveName}`);
				r.push(`把${his}在将<span class="hotpink">的肛门童贞献给你之后，感觉<span class="hotpink">与你更亲近</span>。`);
				slave.anus = 1;
				slave.devotion += 2;
			}
		} else {
			r.push(`${slave.slaveName}`);
			r.push(`急切地抬起${his} 用臀部和翘臀诱惑地摇晃着 ${he} 从呻吟的奶牛身上吮吸着乳汁。`);
			if (canDoVaginal(slave)) {
				r.push(`你认得那个信号，于是整根没入`);
				if (slave.vagina === 0) {
					r.push(`virgin`);
				}
				r.push(`pussy`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`并开始fuck ${him}抵着${milkTap.slaveName}的胸部。每一次插入呻吟的奴隶，你都把 ${him}推入咧嘴笑的 ${milkTap.slaveName}，迫使更多的乳汁流进 ${his} 喉咙。`);
				actX(slave, "vaginal");
			} else if (canDoAnal(slave)) {
				r.push(`你认得那个信号，于是整根没入`);
				if (slave.anus === 0) {
					r.push(`virgin`);
				}
				r.push(`ass`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`并开始fuck ${him}抵着${milkTap.slaveName}的胸部。每一次插入呻吟的奴隶，你都把 ${him}推入咧嘴笑的 ${milkTap.slaveName}，迫使更多的乳汁流进 ${his} 喉咙。`);
				actX(slave, "anal");
			} else if (V.PC.dick !== 0 && slave.butt > 4) {
				r.push(`你知道那个信号，但 ${he}不允许被穿透，所以你只能把你的鸡鸡插进${his}巨大的屁股之间，fuck${him}对着${milkTap.slaveName}的胸部。每一次撞击呻吟的奴隶，你都把 ${him}推入咧嘴笑的 ${milkTap.slaveName}，迫使更多的乳汁流进 ${his} 喉咙。`);
			} else if (V.PC.dick !== 0 && hasBothLegs(slave)) {
				r.push(`你知道那个信号，但 ${he} 不允许被插入，所以你只好把肉棒塞进 ${his}`);
				if (slave.weight > 95) {
					r.push(`soft`);
				}
				r.push(`大腿之间，实在没有别的选择，然后操 ${him}抵着${milkTap.slaveName}的胸部。每一次撞击呻吟的奴隶，你都把 ${him}推入咧嘴笑的 ${milkTap.slaveName}，迫使更多的乳汁流进 ${his} 喉咙。`);
			} else {
				r.push(`你知道那个信号，但 ${he} 不允许被操，所以你调整姿势 ${him} 所以你可以摩擦你的`);
				if (V.PC.dick === 0) {
					r.push(`clit`);
				} else {
					r.push(`dick`);
				}
				r.push(`对抗 ${him} 而 ${he} 从 ${milkTap.slaveName}的胸部。每一次撞击呻吟的奴隶，你都把 ${him}推入咧嘴笑的 ${milkTap.slaveName}，迫使更多的乳汁流进 ${his} 喉咙。`);
			}
			r.push(`你用手臂环住 ${slave.slaveName}'的腹部，这样你便能感觉到 ${his} 的肚子因乳汁而鼓胀，并把另一只手放到 ${milkTap.slaveName}'s free nipple to prevent ${him2}从被排除在外的感觉中。`);

			if (slave.inflation === 3) {
				r.push(`你多次高潮，同时感到 ${his} 肚子因乳汁慢慢变圆，变成一团颤动的肉，最终在你猥亵的手指下绷紧。`);
			} else if (slave.inflation === 2) {
				r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 乳房因乳汁而缓缓鼓胀，在你的揉捏之下最终变成一团颤巍巍的肉。`);
			} else {
				r.push(`你感受到高潮 ${his} 乳房在你的揉捏之下因乳汁而缓缓鼓胀。`);
			}
			r.push(`当你从${him}身下移开体重时，${he}享用完${his}这顿餐后气喘吁吁地倒在地上`);
			if (canDoVaginal(slave) || canDoAnal(slave)) {
				r.push(`而从你深入带来的快感中 ${him}`);
			}
			r.push(r.pop() + `.`);
			r.push(`两个奴隶 <span class="hotpink">loved the attention,</span> though ${milkTap.slaveName} 更加如此，多亏了 ${his2} 更轻的胸部。`);
			slave.devotion += 4;
			milkTap.devotion += 4;
			if (canDoVaginal(slave) && (slave.vagina === 0)) {
				r.push(`${slave.slaveName}`);
				r.push(`因体内不断增长的压力而获得了相当强烈的释放 ${him}, <span class="hotpink">巩固</span> ${his} <span class="lime">第一次他妈的</span>作为特别的东西。`);
				slave.devotion += 4;
				slave.vagina = 1;
			} else if (canDoAnal(slave) && (slave.anus === 0)) {
				r.push(`${slave.slaveName}`);
				r.push(`因体内不断增长的压力而获得了相当强烈的释放 ${him}, <span class="hotpink">巩固</span> ${his} <span class="lime">第一次肛交</span>作为特别的事情。`);
				slave.devotion += 4;
				slave.anus = 1;
			}
		}

		if (milkTap.lactation > 0) {
			milkTap.lactationDuration = 2;
			milkTap.boobs -= milkTap.boobsMilk;
			milkTap.boobsMilk = 0;
		}
	} else { /* cum variant */
		slave.cumSource = milkTap.ID;
		if (milkTap.behavioralQuirk === "sinful" || milkTap.sexualQuirk === "perverted" || milkTap.fetish === "incest") { /* incest is a planned fetish, don't touch it! */
			incestGive = 1;
		}
		if (slave.behavioralQuirk === "sinful" || slave.sexualQuirk === "perverted" || slave.fetish === "incest") {
			incestTake = 1;
		}

		r.push(`第一步必要措施是准备好精液奴隶并 ${his} 阴茎和睾丸。`);

		if (milkTap.fuckdoll > 0) {
			r.push(`这简单得可笑，因为你可以完全控制如何 ${milkTap.slaveName}被摆姿势了。`);
		} else if (milkTap.fetish === Fetish.MINDBROKEN) {
			r.push(`这非常容易，因为 ${milkTap.slaveName} 空洞地服从你的每一个意愿。结合 ${his2} 缓解体内不断累积的压力的本能 ${his2} 腰腹， ${he2}定位简单。`);
		} else if (milkTap.rivalryTarget === slave.ID) {
			r.push(`这相当容易，因为 ${milkTap.slaveName}想`);
			if (canSee(milkTap)) {
				r.push(`see`);
			} else {
				r.push(`feel`);
			}
			r.push(`${he} 被迫咽下 ${his2} 的大量浓精，${slave.slaveName} 的肚子痛苦地鼓胀起来。`);
		} else if (milkTap.relationshipTarget === slave.ID) {
			r.push(`这相当容易，因为 ${milkTap.slaveName}`);
			if (milkTap.relationship === 1) {
				r.push(`${his2} 一直想让 ${his2} 的朋友吸吮 ${his2} 的肉棒。`);
			} else if (milkTap.relationship === 2) {
				r.push(`一直想让 ${his2} 最好的朋友吸吮 ${his2} 的阴茎。`);
			} else if (milkTap.relationship === 3) {
				r.push(`喜欢让 ${his2} 炮友吸吮 ${his2} 的阴茎。`);
			} else if (milkTap.relationship === 4) {
				r.push(`喜欢得到 ${his2} 被 ${his2} 情人，这种情况通常是由于 ${his2} 过度生产。`);
			} else if (milkTap.relationship === 5) {
				r.push(`很喜欢让 ${his2} ${wife} 吸吮 ${his2} 的阴茎，这种事经常因为 ${his2} 产量过剩而发生。`);
			}
		} else if (slave.mother === milkTap.ID) {
			if (incestGive) {
				r.push(`这很容易做到，因为 ${milkTap.slaveName} 很享受想到让 ${his2} ${relative2} 吸吮 ${his2} 的阴茎。`);
			} else {
				r.push(`这很难，因为 ${milkTap.slaveName} 对让 ${his2} ${relative2} 吸吮 ${his2} 的阴茎感到很不自在，但 ${he2} 实在不好抱怨 ${his2} 被灌得过满的睾丸终于被排空。`);
			}
		} else if (slave.father === milkTap.ID) {
			if (incestGive) {
				r.push(`这很容易，因为${milkTap.slaveName}很享受让${his2} ${relative2}吸吮${his2}阴茎的那种纯粹淫靡。`);
			} else {
				r.push(`这很难，因为${milkTap.slaveName}对让${his2} ${relative2}吸吮${his2}阴茎感到相当不适，但${he2}对于让${his2}胀满精液的睾丸得到排空也没什么可抱怨的。`);
			}
		} else if (milkTap.mother === slave.ID) {
			if (incestGive) {
				r.push(`这很容易，因为${milkTap.slaveName}很享受让${his2}自己的母亲吸吮${his2}阴茎这个念头。`);
			} else {
				r.push(`这有些难，因为${milkTap.slaveName}对让${his2}自己的母亲吸吮${his2}阴茎感到非常不适，但${he2}对于让${his2}胀满精液的睾丸得到排空也没什么可抱怨的。`);
			}
		} else if (milkTap.father === slave.ID) {
			if (incestGive) {
				r.push(`这很容易，因为${milkTap.slaveName}很享受让${his2}自己的父亲吸吮${his2}阴茎的那种纯粹淫靡。`);
			} else {
				r.push(`这很艰难，因为${milkTap.slaveName}对于让${his2}的阴茎被${his2}自己的父亲吸吮感到非常不适，但${he2}实在无法抱怨${his2}胀满的睾丸被清空。`);
			}
		} else if (areSisters(slave, milkTap) === 1) {
			if (incestGive) {
				r.push(`这足够简单，因为 ${milkTap.slaveName} 相当喜欢双胞胎乱伦这个概念。`);
			} else {
				r.push(`这有些艰难，因为${milkTap.slaveName}对于与${his2}如此亲密感到不适。`);
				if (milkTap.energy >= 95) {
					r.push(`${relative2}, 不过作为一个性瘾女人，想到有人长得如此像 ${him2} 是一种极大的刺激。`);
				} else {
					r.push(`${relative2}，但${he2}实在无法抱怨${his2}胀满的睾丸被清空。`);
				}
			}
		} else if (areSisters(slave, milkTap) === 2) {
			if (incestGive) {
				r.push(`这足够简单，因为 ${milkTap.slaveName} 非常渴望与 ${his2} ${relative2}.`);
			} else {
				r.push(`这有些艰难，因为${milkTap.slaveName}对于与${his2} ${relative2}如此亲密感到不适，但${he2}实在无法抱怨${his2}胀满的睾丸被清空。`);
			}
		} else if (areSisters(slave, milkTap) === 3) {
			if (incestGive) {
				r.push(`这足够简单，因为 ${milkTap.slaveName} 非常渴望与 ${his2} ${relative2}.`);
			} else {
				r.push(`这有些艰难，因为${milkTap.slaveName}对于与${his2} ${relative2}如此亲密感到不适，但${he2}实在无法抱怨${his2}胀满的睾丸被清空。`);
			}
		} else if ((milkTap.fetish === "cumslut") && (milkTap.fetishKnown === 1) && (milkTap.fetishStrength > 60) && (milkTap.devotion >= -20)) {
			r.push(`这非常容易，因为 ${milkTap.slaveName} 喜欢在任何时候射精 ${he2} 能够，而这只是额外的奖励，对 ${him2}来说， ${he2} 在这个过程中得到了口交。`);
		} else if (milkTap.energy > 95) {
			r.push(`这非常容易，因为 ${milkTap.slaveName} 性感十足 ${he2} 一想到要得到就几乎满溢出来 ${his2} 被吸吮阴茎。`);
		} else if (milkTap.devotion > 50) {
			r.push(`自从 ${milkTap.slaveName} 一心一意地奉献给你， ${he2}'允许任何你想要的人来吸吮 ${his2} 鸡巴。`);
		} else if (milkTap.devotion > 20) {
			r.push(`自从 ${milkTap.slaveName} 是顺从的， ${he2}赞赏被允许拥有 ${his2} dick sucked.`);
		} else if (milkTap.devotion >= -20) {
			r.push(`自从 ${milkTap.slaveName} 不抵抗你的意志， ${he2} 应该能合理地遵守。如果有什么的话， ${he2}'……至少会感激这份快感与解脱。`);
		} else {
			r.push(`自从 ${milkTap.slaveName} 不太可能自愿服从，你只需将其束缚住 ${him2} with ${his2}阴茎暴露并准备被吸吮。为了使 ${him2}行动起来，`);
			if (canDoAnal(milkTap) && milkTap.prostate > 0) {
				r.push(`你绕到 ${him2},`);
				if (V.PC.dick === 0) {
					r.push(`在穿上 strapon 的时候，`);
				} else {
					r.push(`teasing your erect cock,`);
				}
				r.push(`背后，强迫 ${him2} 允许你将自己插入 ${his}`);
				if (milkTap.anus === 0) {
					r.push(`virgin`);
				}
				r.push(`后方。经过短暂而粗暴的前列腺刺激后，你完成并离开 ${him2}。在 ${he2}有机会重新收紧之前 ${his2} 肛门，你便用电击刺激器插进去代替自己。`);
			} else {
				r.push(`你把若干振动器固定在 ${his2} 过大的球上，并将它们开到最大功率，搅动着 ${his2}过于狂热的cum工厂。`);
			}
			r.push(`${He2}在<span class="mediumorchid">厌恶</span>和<span class="gold">恐惧</span>中哭喊着，${his2} 阴茎因这感觉而抽搐，乞求着不受欢迎的释放。`);
			milkTap.devotion -= 5;
			milkTap.trust -= 5;
			if (canDoAnal(milkTap)) {
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(milkTap, 40, 1, V.PC);
				}
				if (milkTap.anus === 0) {
					r.push(`${milkTap.slaveName}感觉<span class="mediumorchid">尤其受到侵犯</span>，刚刚以这种方式<span class="lime">失去了${his}的肛门童贞</span>。`);
					milkTap.devotion -= 5;
					milkTap.anus = 1;
				}
				actX(milkTap, "anal");
			}
		}

		App.Events.addNode(el, r, "p");
		r = [];

		r.push(`接下来，你处理 ${slave.slaveName}.`);

		if (isAmputee(slave)) {
			r.push(`你把没有四肢的${girl}脸朝前按向${milkTap.slaveName}的阴茎。`);
		} else if (tooBigBreasts(slave)) {
			r.push(`你安排好了${him}，让${his}用巨乳把${him}的脸压到${milkTap.slaveName}的阴茎上。`);
		} else if (milkTap.fuckdoll > 0) {
			r.push(`${He}犹豫地带来${his} 嘴凑向它那顶端沾着前液的鸡巴，不确定是否要为一个人偶口交。`);
		} else if (slave.rivalryTarget === milkTap.ID) {
			r.push(`了解${his}与${milkTap.slaveName}的关系后，你觉得最好束缚住${him}，并把${him}固定在${milkTap.slaveName}急切的阴茎上，让${he}别无选择，只能吸吮${his}直至释放。`);
		} else if (slave.relationshipTarget === milkTap.ID) {
			r.push(`这相当容易，因为 ${slave.slaveName}`);
			if (slave.relationship === 1) {
				r.push(`当${he}靠近${his}朋友的阴茎时，舔了舔${his}的嘴唇。`);
			} else if (slave.relationship === 2) {
				r.push(`当${he}靠近${his}最好朋友的阴茎时，急切地舔了舔${his}的嘴唇。`);
			} else if (slave.relationship === 3) {
				r.push(`舔舐${his}嘴唇并微笑着${he}靠近${his} 炮友的鸡巴，深知如何 ${his2}`);
				if (canTaste(slave)) {
					r.push(`射精的味道。`);
				} else {
					r.push(`body feels.`);
				}
			} else if (slave.relationship === 4) {
				r.push(`当${he}靠近${his}爱人的阴茎时，舔了舔${his}的嘴唇并微笑起来。这不会是${he}第一次吸吮${his2}的阴茎、吞下${his2}巨量的精液。`);
			} else if (slave.relationship === 5) {
				r.push(`舔舐${his}嘴唇并微笑着${he}靠近${his} ${wife2}'s cock. This won'不会是${he}第一次's sucked ${his2} dick and swallowed ${his2}大量货物。`);
			}
		} else if (slave.mother === milkTap.ID) {
			r.push(`${He}`);
			if (incestTake) {
				r.push(`急切地用 ${his}嘴唇包裹`);
			} else {
				r.push(`笨拙地带来 ${his} 嘴唇至 `);
			}
			r.push(`${his} 母亲的阴茎。`);
		} else if (slave.father === milkTap.ID) {
			r.push(`${He}`);
			if (incestTake) {
				r.push(`急切地用 ${his}嘴唇包裹`);
			} else {
				r.push(`awkwardly brings ${his} lips to`);
			}
			r.push(`daddy's cock.`);
		} else if (milkTap.mother === slave.ID) {
			r.push(`${He}`);
			if (incestTake) {
				r.push(`急切地用 ${his}嘴唇包裹`);
			} else {
				r.push(`awkwardly brings ${his} lips to`);
			}
			r.push(`${his} ${relative}'s 的鸡巴。`);
		} else if (milkTap.father === slave.ID) {
			r.push(`${He}`);
			if (incestTake) {
				r.push(`急切地用 ${his}嘴唇包裹`);
			} else {
				r.push(`awkwardly brings ${his} lips to`);
			}
			r.push(`${his} ${relative}'s 的鸡巴。`);
		} else if (areSisters(slave, milkTap) === 1) {
			r.push(`${He}`);
			if (incestTake) {
				r.push(`readily`);
			}
			r.push(`gets in position to suck ${his} ${relative}'s dick.`);
		} else if (areSisters(slave, milkTap) === 2) {
			r.push(`${He}`);
			if (incestTake) {
				r.push(`急切地用 ${his}嘴唇包裹`);
			} else {
				r.push(`犹豫地放低了 ${himself} to`);
			}
			r.push(`${his} ${relative}'s 的鸡巴。`);
		} else if (areSisters(slave, milkTap) === 3) {
			r.push(`${He}`);
			if (incestTake) {
				r.push(`急切地用 ${his}嘴唇包裹`);
			} else {
				r.push(`犹豫地放低了 ${himself} to`);
			}
			r.push(`${his} ${relative}'s 的鸡巴。`);
		} else if ((slave.fetish === "cumslut") && (slave.fetishKnown === 1) && (slave.fetishStrength > 60) && (slave.devotion >= -20)) {
			r.push(`${He} can't wait to wrap ${his} 嘴唇围绕 ${milkTap.slaveName}'s 阴茎，精液让它鼓胀起来，所以 ${he} 急切地靠近等待着的肉棒。`);
		} else if ((slave.fetish === Fetish.SUBMISSIVE) && (slave.fetishStrength > 60) && (slave.fetishKnown === 1)) {
			r.push(`${He} 习惯于服从你，但天性顺从 ${he}并没有太难地顺从于 ${milkTap.slaveName} instead.`);
		} else if (slave.devotion < -20) {
			r.push(`${He}试图拒绝，于是你把${him}绑起来，把撑口器强塞进${him}，并摆好${him}的姿势，让${milkTap.slaveName}插入。`);
		} else if (slave.devotion <= 20) {
			r.push(`${He}不情愿地服从你的命令，靠近 ${milkTap.slaveName}'s cock despite ${his} 对即将涌入的精液量明显犹豫 ${him}.`);
		} else if (slave.devotion <= 50) {
			r.push(`${He}服从你的命令，靠近 ${milkTap.slaveName}'s cock despite ${his} 想到要被精液填满，微微迟疑。`);
		} else {
			r.push(`${He} 欣然服从你的命令，急切地`);
			if (canTaste(slave)) {
				r.push(`tasting`);
			} else {
				r.push(`舔舐`);
			}
			r.push(`${milkTap.slaveName}'在${his}双唇包住${milkTap.slaveName}之前，已渗出前列腺液'的鸡巴，热烈地吮吸着。`);
		}

		App.Events.addNode(el, r, "p");
		r = [];

		if (slave.preg > 3 && slave.pregKnown === 0 && slave.inflation > 1) {
			r.push(`显而易见，出了什么问题 ${slave.slaveName} as ${he}努力咽下 ${his} 厚实的餐食。之前 ${his} 健康可能会进一步受到影响，你拉扯 ${him}接受医学检查。虽然大部分检查结果正常，但有一个特别引起你的注意；<span class="lime">${he} 怀孕了${(slave.preg > 10) ? ` 而且意外地已经很后期了` : ``}.</span> ${He} 不过应该还能再容纳至少两升精液。`);
			deflate(slave);
			discoverPregnancy(slave, true);
			pregDiscovery = 1;
		} else if (milkTap.fuckdoll > 0) {
			r.push(`轻微的呻吟声从性爱玩偶那里传来， ${slave.slaveName} sucks ${his2} dick. You enjoy the show, specifically the sight of ${slave.slaveName}'s 腹部稳步变大直到`);

			if (slave.inflation === 3) {
				r.push(`${his} 的腹部变得圆润紧绷，让 ${him} 看起来怀孕了。 ${He} 跳了下来 ${his2} 骑上并安顿下来 ${his2} 睾丸，短暂休息一下，一边打着嗝`);
				if (hasAnyArms(slave)) {
					r.push(`并摩擦 ${his}咕咕叫的胃`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着精液晃动、荡漾。 ${He} 跳了下来 ${his2} cock and settles into ${his2} 睾丸，短暂休息一下，一边打着嗝`);
				if (hasAnyArms(slave)) {
					r.push(`并挑逗${his}那晃动、咕噜作响的肚子`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 腹部鼓起，里面满是晃荡的精液。 ${He} 跳了下来 ${his2} cock and settles into ${his2} 睾丸，短暂休息一下，一边打着嗝`);
				if (hasAnyArms(slave)) {
					r.push(`并挑逗 ${his}咕咕叫的胃`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (milkTap.rivalryTarget === slave.ID) {
			r.push(`${milkTap.slaveName} 微笑着 ${his2} 对手被迫吞下一股股精液，直到 ${his} 腹部是`);
			if (slave.inflation === 3) {
				r.push(`几乎要溢出精液。${slave.slaveName} struggles against ${his} bindings until the pressure building in ${him} 压力爆发${him}，导致${him} 因为${milkTap.slaveName}'的射精的阴茎仍然卡在${him}. 你迅速取出 ${him} 中，确保${he} 从${his} 最后一发精液直接射在脸上，令其陷入恍惚。`);
			} else if (slave.inflation === 2) {
				r.push(`圆润饱满，随着动作晃荡着，里面满是精液。你解开 ${his} 的束缚，让 ${him} 垂落到地板上。`);
				if (hasAnyArms(slave)) {
					r.push(`${He}小心翼翼地爬离${milkTap.slaveName}，${his}的手托着${his}吃得过饱的肚子。`);
				} else {
					r.push(`${He} 翻身滚向 ${his} 的一侧，因不适而呻吟。`);
				}
			} else if (slave.inflation === 1) {
				r.push(`因精液而胀满。你解开${his}的束缚，让${him}瘫倒在地板上。`);
				if (hasAnyArms(slave)) {
					r.push(`${He}小心翼翼地坐起来，开始按摩${his}胀满的肚子。`);
				} else {
					r.push(`${He}翻身滚到${his}的背上，可怜地打着嗝。`);
				}
			}
		} else if (milkTap.relationshipTarget === slave.ID) {
			if (milkTap.relationship === 1) {
				r.push(`${milkTap.slaveName} moans as ${his2} 朋友热情地吸吮${his2} dick. You enjoy the show, specifically the sight of ${slave.slaveName}'的肚子随着每次高潮稳步变大，直到`);

				if (slave.inflation === 3) {
					r.push(`${his} 的腹部变得圆润紧绷，让 ${him} 看起来怀孕了。 ${He} 跳了下来 ${his} 朋友的鸡巴，面对着微笑着的坐下 ${milkTap.slaveName} 一边咳嗽着`);
					if (hasAnyArms(slave)) {
						r.push(`并摩擦 ${his}咕咕叫的胃`);
					}
				} else if (slave.inflation === 2) {
					r.push(`${his} 肚子圆滚滚的，随着精液晃动、荡漾。 ${He} 跳了下来 ${his} 朋友的鸡巴，面对着微笑着的坐下 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`并挑逗${his}那晃动、咕噜作响的肚子`);
					}
				} else if (slave.inflation === 1) {
					r.push(`${his} 腹部鼓起，里面满是晃荡的精液。 ${He} 跳了下来 ${his} 朋友的鸡巴，面对着微笑着的坐下 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`并挑逗 ${his}咕咕叫的胃`);
					}
				}
				r.push(r.pop() + `.`);
			} else if (milkTap.relationship === 2) {
				r.push(`${milkTap.slaveName} moans as ${his2} 最好的朋友精力充沛地吸吮${his2} dick. You enjoy the show, specifically the sight of ${slave.slaveName}'的肚子随着每次高潮稳步变大，直到`);

				if (slave.inflation === 3) {
					r.push(`${his} 的腹部变得圆润紧绷，让 ${him} 看起来怀孕了。 ${He} 跳了下来 ${his} 最好朋友的鸡巴，面对着微笑着的坐下 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`并摩擦 ${his}咕咕叫的胃`);
					}
				} else if (slave.inflation === 2) {
					r.push(`${his} 肚子圆滚滚的，随着精液晃动、荡漾。 ${He} 跳了下来 ${his} 最好朋友的鸡巴，面对着微笑着的坐下 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`并挑逗${his}那晃动、咕噜作响的肚子`);
					}
				} else if (slave.inflation === 1) {
					r.push(`${his} 腹部鼓起，里面满是晃荡的精液。 ${He} 跳了下来 ${his} 最好朋友的鸡巴，面对着微笑着的坐下 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`并挑逗 ${his}咕咕叫的胃`);
					}
				}
				r.push(r.pop() + `.`);
			} else if (milkTap.relationship === 3) {
				r.push(`${milkTap.slaveName} 嘘声淫荡地响起 ${his2} 有好处的朋友精力充沛地吸吮${his2} dick. You enjoy the show, specifically the sight of ${slave.slaveName}'的肚子随着每次高潮稳步变大，直到`);

				if (slave.inflation === 3) {
					r.push(`${his} 的腹部变得圆润紧绷，让 ${him} 看起来怀孕了。 ${He} 跳了下来 ${his} 炮友的鸡巴，面对着微笑着的坐下 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`并摩擦 ${his}咕咕叫的胃`);
					}
				} else if (slave.inflation === 2) {
					r.push(`${his} 肚子圆滚滚的，随着精液晃动、荡漾。 ${He} 跳了下来 ${his} 炮友的鸡巴，面对着微笑着的坐下 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`并挑逗${his}那晃动、咕噜作响的肚子`);
					}
				} else if (slave.inflation === 1) {
					r.push(`${his} 腹部鼓起，里面满是晃荡的精液。 ${He} 跳了下来 ${his} 炮友的鸡巴，面对着微笑着的坐下 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`并挑逗 ${his}咕咕叫的胃`);
					}
				}
				r.push(r.pop() + `.`);
			} else if (milkTap.relationship === 4) {
				r.push(`${milkTap.slaveName} 淫荡地呻吟着${his2} 爱人调戏${his2} 用完美的技巧吸吮${his} 舌头，细细品味，尽管通常被……口交 ${slave.slaveName} 在他们做爱时。你享受这场表演，特别是看到${slave.slaveName}'s 腹部稳步变大直到`);

				if (slave.inflation === 3) {
					r.push(`${his} 的腹部变得圆润紧绷，让 ${him} 看起来怀孕了。 ${He} 跳了下来 ${his} 情人的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`并摩擦 ${his}咕咕叫的胃`);
					}
				} else if (slave.inflation === 2) {
					r.push(`${his} 肚子圆滚滚的，随着精液晃动、荡漾。 ${He} 跳了下来 ${his} 情人的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`并挑逗${his}那晃动、咕噜作响的肚子`);
					}
				} else if (slave.inflation === 1) {
					r.push(`${his} 腹部鼓起，里面满是晃荡的精液。 ${He} 跳了下来 ${his} 情人的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`并挑逗 ${his}咕咕叫的胃`);
					}
				}
				r.push(r.pop() + `.`);
			} else if (milkTap.relationship === 5) {
				r.push(`${milkTap.slaveName} moans lustfully as ${his2} 妻子调戏${his2} dick perfectly with ${his} 舌头，细细品味，尽管通常被……口交 ${slave.slaveName} during their lovemaking. You enjoy the show, specifically the sight of ${slave.slaveName}'s 腹部稳步变大直到`);

				if (slave.inflation === 3) {
					r.push(`${his} 的腹部变得圆润紧绷，让 ${him} 看起来怀孕了。 ${He} 跳了下来 ${his} ${wife2}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`并摩擦 ${his}咕咕叫的胃`);
					}
				} else if (slave.inflation === 2) {
					r.push(`${his} 肚子圆滚滚的，随着精液晃动、荡漾。 ${He} 跳了下来 ${his} ${wife2}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`并挑逗${his}那晃动、咕噜作响的肚子`);
					}
				} else if (slave.inflation === 1) {
					r.push(`${his} 腹部鼓起，里面满是晃荡的精液。 ${He} 跳了下来 ${his} ${wife2}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`并挑逗 ${his}咕咕叫的胃`);
					}
				}
				r.push(r.pop() + `.`);
			}
		} else if (slave.mother === milkTap.ID) {
			r.push(`${milkTap.slaveName} 嘘声淫荡地响起 ${his2} ${relative2}精力充沛地吸吮${his2} dick. You enjoy the show, specifically the sight of ${slave.slaveName}'的肚子随着每次高潮稳步变大，直到`);

			if (slave.inflation === 3) {
				r.push(`${his} 的腹部变得圆润紧绷，让 ${him} 看起来怀孕了。 ${He} 跳了下来 ${his} 母亲的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
				if (hasAnyArms(slave)) {
					r.push(`并摩擦 ${his}咕咕叫的胃`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着精液晃动、荡漾。 ${He} 跳了下来 ${his} 母亲的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
				if (hasAnyArms(slave)) {
					r.push(`并挑逗${his}那晃动、咕噜作响的肚子`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 腹部鼓起，里面满是晃荡的精液。 ${He} 跳了下来 ${his} 母亲的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
				if (hasAnyArms(slave)) {
					r.push(`并挑逗 ${his}咕咕叫的胃`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (slave.father === milkTap.ID) {
			r.push(`${milkTap.slaveName} 嘘声淫荡地响起 ${his2} ${relative2} energetically sucks ${his2} dick. You enjoy the show, specifically the sight of ${slave.slaveName}'的肚子随着每次高潮稳步变大，直到`);

			if (slave.inflation === 3) {
				r.push(`${his} 的腹部变得圆润紧绷，让 ${him} 看起来怀孕了。 ${He} 跳了下来 ${his} 父亲的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
				if (hasAnyArms(slave)) {
					r.push(`并摩擦 ${his}咕咕叫的胃`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着精液晃动、荡漾。 ${He} 跳了下来 ${his} 父亲的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
				if (hasAnyArms(slave)) {
					r.push(`并挑逗${his}那晃动、咕噜作响的肚子`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 腹部鼓起，里面满是晃荡的精液。 ${He} 跳了下来 ${his} 父亲的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
				if (hasAnyArms(slave)) {
					r.push(`并挑逗 ${his}咕咕叫的胃`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (milkTap.mother === slave.ID) {
			r.push(`${milkTap.slaveName} 嘘声淫荡地响起 ${his2}母亲精力充沛地吸吮${his2} dick. You enjoy the show, specifically the sight of ${slave.slaveName}'的肚子随着每次高潮稳步变大，直到`);

			if (slave.inflation === 3) {
				r.push(`${his} 的腹部变得圆润紧绷，让 ${him} 看起来怀孕了。 ${He} 跳了下来 ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);

				if (hasAnyArms(slave)) {
					r.push(`并摩擦 ${his}咕咕叫的胃`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着精液晃动、荡漾。 ${He} 跳了下来 ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);

				if (hasAnyArms(slave)) {
					r.push(`并挑逗${his}那晃动、咕噜作响的肚子`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 腹部鼓起，里面满是晃荡的精液。 ${He} 跳了下来 ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);

				if (hasAnyArms(slave)) {
					r.push(`并挑逗 ${his}咕咕叫的胃`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (milkTap.father === slave.ID) {
			r.push(`${milkTap.slaveName} 嘘声淫荡地响起 ${his2}父亲精力充沛地吸吮${his2} dick. You enjoy the show, specifically the sight of ${slave.slaveName}'的肚子随着每次高潮稳步变大，直到`);

			if (slave.inflation === 3) {
				r.push(`${his} 的腹部变得圆润紧绷，让 ${him} 看起来怀孕了。 ${He} 跳了下来 ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);

				if (hasAnyArms(slave)) {
					r.push(`并摩擦 ${his}咕咕叫的胃`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着精液晃动、荡漾。 ${He} 跳了下来 ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);

				if (hasAnyArms(slave)) {
					r.push(`并挑逗${his}那晃动、咕噜作响的肚子`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 腹部鼓起，里面满是晃荡的精液。 ${He} 跳了下来 ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);

				if (hasAnyArms(slave)) {
					r.push(`并挑逗 ${his}咕咕叫的胃`);
				}
			}
			if (slave.dick > 0 && canAchieveErection(slave)) {
				r.push(r.pop() + `,`);
				r.push(`${his} 自己硬挺的阴茎紧贴着……的下方搏动着 ${his}新肚子`);
			}
			r.push(r.pop() + `.`);
		} else if (areSisters(slave, milkTap) === 1) {
			r.push(`${milkTap.slaveName} 嘘声淫荡地响起 ${his2} ${relative2} sucks ${him2}关掉。你享受这场表演，特别是看到${slave.slaveName}'的肚子随着每次高潮稳步变大，直到`);

			if (slave.inflation === 3) {
				r.push(`${his} 的腹部变得圆润紧绷，让 ${him} 看起来怀孕了。 ${He} 跳了下来 ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
				if (hasAnyArms(slave)) {
					r.push(`并摩擦 ${his}咕咕叫的胃`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着精液晃动、荡漾。 ${He} 跳了下来 ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
				if (hasAnyArms(slave)) {
					r.push(`并挑逗${his}那晃动、咕噜作响的肚子`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 腹部鼓起，里面满是晃荡的精液。 ${He} 跳了下来 ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
				if (hasAnyArms(slave)) {
					r.push(`并挑逗 ${his}咕咕叫的胃`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (areSisters(slave, milkTap) === 2) {
			r.push(`${milkTap.slaveName} 嘘声淫荡地响起 ${his2}`);
			if (milkTap.actualAge >= slave.actualAge) {
				r.push(`little`);
			} else {
				r.push(`big`);
			}
			r.push(`${relative2} energetically sucks ${his2} dick. You enjoy the show, specifically the sight of ${slave.slaveName}'的肚子随着每次高潮稳步变大，直到`);

			if (slave.inflation === 3) {
				r.push(`${his} 的腹部变得圆润紧绷，让 ${him} 看起来怀孕了。 ${He} 跳了下来 ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
				if (hasAnyArms(slave)) {
					r.push(`并摩擦 ${his}咕咕叫的胃`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着精液晃动、荡漾。 ${He} 跳了下来 ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);

				if (hasAnyArms(slave)) {
					r.push(`并挑逗${his}那晃动、咕噜作响的肚子`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 腹部鼓起，里面满是晃荡的精液。 ${He} 跳了下来 ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);

				if (hasAnyArms(slave)) {
					r.push(`并挑逗 ${his}咕咕叫的胃`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (areSisters(slave, milkTap) === 3) {
			r.push(`${milkTap.slaveName} 嘘声淫荡地响起 ${his2} ${relative2} sucks ${his2} dick. You enjoy the show, specifically the sight of ${slave.slaveName}'的肚子随着每次高潮稳步变大，直到`);

			if (slave.inflation === 3) {
				r.push(`${his} 的腹部变得圆润紧绷，让 ${him} 看起来怀孕了。 ${He} 跳了下来 ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);

				if (hasAnyArms(slave)) {
					r.push(`并摩擦 ${his}咕咕叫的胃`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着精液晃动、荡漾。 ${He} 跳了下来 ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);

				if (hasAnyArms(slave)) {
					r.push(`并挑逗${his}那晃动、咕噜作响的肚子`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 腹部鼓起，里面满是晃荡的精液。 ${He} 跳了下来 ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);

				if (hasAnyArms(slave)) {
					r.push(`并挑逗 ${his}咕咕叫的胃`);
				}
			}
			r.push(r.pop() + `.`);
		} else if ((slave.devotion < -20) && (milkTap.devotion < -20)) {
			r.push(`不过，既然你有两个被束缚且不情愿的奴隶 ${milkTap.slaveName}的抽动阴茎暴露了${him2}, 你就得主动参与，强行 ${slave.slaveName}去吸吮。`);
			if (canDoVaginal(slave)) {
				r.push(`移到挣扎的肉套后方，同时`);
				if (V.PC.dick === 0) {
					r.push(`donning a strap-on,`);
				} else {
					r.push(`teasing your erect cock,`);
				}
				r.push(`你把${him}拉到一个舒适的姿势，以便插入${his}`);
				if (slave.vagina === 0) {
					r.push(`virgin`);
				}
				r.push(`阴道。一旦你稳稳地骑坐上去，你伸手环抱，一只手放到${his}空空的腹部，另一只手放到${his}裸露的喉部。当你挺入${him}时，你强迫${him}吞下${milkTap.slaveName}的鸡巴，每当${he}试图抽离时，就向${his}的喉咙施压。`);
				actX(slave, "vaginal");
			} else if (canDoAnal(slave)) {
				r.push(`移到挣扎的肉套后方，同时`);
				if (V.PC.dick === 0) {
					r.push(`donning a strap-on,`);
				} else {
					r.push(`teasing your erect cock,`);
				}
				r.push(`你把${him}拉到一个舒适的姿势，以便插入${his}`);
				if (slave.anus === 0) {
					r.push(`virgin`);
				}
				r.push(`臀部。一旦你稳稳地骑坐上去，你伸手环抱，一只手放到${his}空空的腹部，另一只手放到${his}裸露的喉部。当你挺入${him}时，你强迫${him}吞下${milkTap.slaveName}的鸡巴，每当${he}试图抽离时，就向${his}的喉咙施压。`);
				actX(slave, "anal");
			} else if (V.PC.dick !== 0 && slave.butt > 4) {
				r.push(`你一边移到挣扎着的肉套后面，一边挑逗自己勃起的阴茎，你拉 ${him} 调整到舒适的位置，把阴茎夹在中间摩擦 ${his}巨大的臀部。一旦你稳固地嵌入，你绕到后面，一只手伸向${his} 空着的胃和另一个到 ${his} 暴露的喉咙。当你抵住 ${him}, 你迫使 ${him} 吞下 ${milkTap.slaveName}'的阴茎，每次 ${his}试图挣脱时，都施加压力于 ${he}的喉咙。`);
			} else if (V.PC.dick !== 0 && hasBothLegs(slave)) {
				r.push(`你一边移到挣扎着的肉套后面，一边挑逗自己勃起的阴茎，你拉 ${him}摆出一个舒适的姿势以便被fuck${his}`);
				if (slave.weight > 95) {
					r.push(`soft`);
				}
				r.push(`大腿，聊胜于无。一旦你稳稳坐好，你伸手环抱，一只手放到${his}空空的腹部，另一只手放到${his}裸露的喉部。当你顶着${him}挺动时，你强迫${him}吞下${milkTap.slaveName}的鸡巴，每当${he}试图抽离时，就向${his}的喉咙施压。`);
			} else {
				r.push(`你移到那挣扎着的肉套身后，同时挑逗着自己勃起的阴茎，却发现几乎没有什么办法能用 ${him} 要离开。`);
				if (V.PC.dick !== 0) {
					r.push(`你只好退而求其次，将勃起的阴茎蹭着 ${his} 返回，`);
				} else {
					r.push(`你只好退而求其次，用一根深深插进你小穴的振动假阳具,`);
				}
				r.push(`你需要用双手爱抚你的玩物。一旦摆好姿势，你伸手环抱，一只手放到${his}空空的腹部，另一只手放到${his}裸露的喉部。当你自慰时，你强迫${him}吞下${milkTap.slaveName}的鸡巴，每当${he}试图抽离时，就向${his}的喉咙施压。`);
			}
			if (slave.inflation === 3) {
				r.push(`你多次高潮，同时感到 ${his} 肚子随着精液慢慢鼓起，变成一个晃动的团块，最后在你抚摸的手指下绷紧，而精液似乎源源不断地来自 ${milkTap.slaveName}.`);
			} else if (slave.inflation === 2) {
				r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 肚子随着精液慢慢鼓起，最终在抚摸的手指下变成一个晃动的团块，精液似乎源源不断地来自 ${milkTap.slaveName}.`);
			} else {
				r.push(`你感受到高潮 ${his} 肚子在你的抚摸的手指下随着精液慢慢鼓起，精液似乎源源不断地来自 ${milkTap.slaveName}.`);
			}
			r.push(`站起身来，将${him}从${milkTap.slaveName}中释放出来，让你欣赏到${slave.slaveName}的`);

			if (slave.inflation === 3) {
				r.push(`紧实、圆润的腹部`);
			} else if (slave.inflation === 2) {
				r.push(`圆润、晃动的腹部`);
			} else {
				r.push(`膨胀、晃动的腹部`);
			}
			r.push(`当${he}从${his}被迫的高潮中缓过神时颤抖着${(V.PC.dick !== 0 && (canDoAnal(slave) || canDoVaginal(slave))) ? `, cum leaking from both ends` : ``}. 两个奴隶 <span class="mediumorchid">resent</span> what you made them do and <span class="gold">fear you</span> as a result.`);
			slave.devotion -= 5;
			slave.trust -= 5;
			milkTap.devotion -= 5;
			milkTap.trust -= 5;
			if (canDoVaginal(slave) && (slave.vagina === 0)) {
				r.push(`${slave.slaveName}`);
				r.push(`<span class="mediumorchid">尤其如此，</span>刚刚以如此屈辱的方式<span class="lime">失去了${his}的童贞</span>。`);
				slave.devotion -= 5;
				slave.vagina = 1;
			} else if (canDoAnal(slave) && (slave.anus === 0)) {
				r.push(`${slave.slaveName}`);
				r.push(`<span class="mediumorchid">尤其如此，</span>刚刚以如此屈辱的方式<span class="lime">失去了${his}的肛门童贞</span>。`);
				slave.devotion -= 5;
				slave.anus = 1;
			}
		} else if (milkTap.devotion < -20) {
			r.push(`由于你的精液罐受到限制，你命令更顺从的 ${slave.slaveName}以享受 ${himself} with ${milkTap.slaveName}'的阴茎。当${he}挑逗并舔舐时，你能'忍不住注意到那诱人的姿态 ${he}扭动着 ${his} 后面。`);
			if (canDoVaginal(slave)) {
				if (V.PC.dick === 0) {
					r.push(`Donning a strap-on,`);
				} else {
					r.push(`抚摸你逐渐变硬的阴茎，`);
				}
				r.push(`你等待完美的时机骑上去 ${his}`);
				if (slave.vagina === 0) {
					r.push(`virgin`);
				}
				r.push(`阴部，后入式。`);
				actX(slave, "vaginal");
			} else if (canDoAnal(slave)) {
				if (V.PC.dick === 0) {
					r.push(`Donning a strap-on,`);
				} else {
					r.push(`Stroking your stiffening cock,`);
				}
				r.push(`你等待完美的时机骑上去 ${his}`);
				if (slave.anus === 0) {
					r.push(`virgin`);
				}
				r.push(`肛门，狗爬式。`);
				actX(slave, "anal");
			} else if (V.PC.dick !== 0 && slave.butt > 4) {
				r.push(`你抚摸着渐渐硬起的肉棒，等待完美的时机，将鸡巴滑入之间 ${his} 巨大的臀瓣之间。`);
			} else if (V.PC.dick !== 0 && hasBothLegs(slave)) {
				r.push(`你抚摸着渐渐硬起的肉棒，等待完美的时机，抬起 ${his} 背部并滑入 ${his}`);
				if (slave.weight > 95) {
					r.push(`soft`);
				}
				r.push(`大腿。`);
			} else {
				r.push(`当你看着 ${his} 臀部，能用它的方式少之又少，这一点变得显而易见 ${him} to get off.`);
				if (V.PC.dick !== 0) {
					r.push(`你只好退而求其次，将勃起的阴茎蹭着 ${his} back,`);
				} else {
					r.push(`你只好退而求其次，用一根深深插进你小穴的振动假阳具,`);
				}
				r.push(`你需要用双手来爱抚你的玩物。`);
			}
			r.push(`你环抱住 ${slave.slaveName}的腰部，以便感受到 ${his} 肚子因射精而鼓胀。`);

			if (slave.inflation === 3) {
				r.push(`你多次高潮，同时感到 ${his} 腹部因精液而缓缓鼓起，变成一团颤动的肉块，最终在你亵玩的手指下绷得紧实。`);
			} else if (slave.inflation === 2) {
				r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 肚子因精液而慢慢鼓圆，最终在你抚弄的手指下化作一团颤动的肉团。`);
			} else {
				r.push(`你感受到高潮 ${his} 在你的揉弄下，肚子因精液而慢慢鼓胀起来。`);
			}
			r.push(`只有当你从那个蠕动的精液气球上移开体重后，才是 ${he}被允许从<span class="mediumorchid">精疲力尽的 ${milkTap.slaveName}'s</span>阴茎并接住 ${his} 呼吸。`);
			if (canDoVaginal(slave) && (slave.vagina === 0)) {
				r.push(`${His}感官被如此强烈地冲击着，${he}甚至没注意到你<span class="lime">闯入了 ${his} 小穴。</span>`);
				slave.vagina = 1;
			} else if (canDoAnal(slave) && (slave.anus === 0)) {
				r.push(`${His}感官被如此强烈地冲击着，${he}甚至没注意到你<span class="lime">闯入了 ${his}肛门。</span>`);
				slave.anus = 1;
			}
			r.push(`${He}给了颤抖的 ${milkTap.slaveName}在落座前露出歉意的表情。这个可怜的奴隶还不习惯，<span class="gold">对你的意愿</span>从你的奴隶身上拿走你想要的东西感到害怕。`);
			milkTap.devotion -= 5;
			milkTap.trust -= 5;
		} else if ((milkTap.fetish === "cumslut") && (milkTap.fetishStrength > 60) && (milkTap.devotion > 20) && (slave.devotion < -20)) {
			if (canDoVaginal(slave)) {
				r.push(`你调整被束缚的${slave.slaveName}的位置，以便插入${his}`);
				if (slave.vagina === 0) {
					r.push(`virgin`);
				}
				r.push(`pussy`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`while ${he}被迫吸吮${milkTap.slaveName}'的鸡巴。每一次插入扭动的奴隶体内，你都逼得呻吟的 ${milkTap.slaveName}的阴茎深插入${his} ${canPenetrateThroat(milkTap) ? `throat` : `mouth`}.`);
				actX(slave, "vaginal");
			} else if (canDoAnal(slave)) {
				r.push(`你调整被束缚的${slave.slaveName}的位置，以便插入${his}`);
				if (slave.anus === 0) {
					r.push(`virgin`);
				}
				r.push(`ass`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`while ${he} is forced to suck ${milkTap.slaveName}'的鸡巴。每一次插入扭动的奴隶体内，你都逼得呻吟的 ${milkTap.slaveName}'s cock deep into ${his} ${canPenetrateThroat(milkTap) ? `throat` : `mouth`}.`);
				actX(slave, "anal");
			} else if (V.PC.dick !== 0 && slave.butt > 4) {
				r.push(`你将被束缚的 ${slave.slaveName} 这样你就能把你的鸡巴在……之间摩擦 ${his}巨大的臀部，同时 ${he} is forced to suck ${milkTap.slaveName}'的鸡巴。每一次顶向扭动的奴隶，你都逼得呻吟的 ${milkTap.slaveName}'s cock deep into ${his} ${canPenetrateThroat(milkTap) ? `throat` : `mouth`}.`);
			} else if (V.PC.dick !== 0 && hasBothLegs(slave)) {
				r.push(`你调整被束缚的${slave.slaveName}的位置，以便干${his}`);
				if (slave.weight > 95) {
					r.push(`soft`);
				}
				r.push(`的 thighs 而 ${he} is forced to suck ${milkTap.slaveName}'的鸡巴。每一次顶向扭动的奴隶，你都逼得呻吟的 ${milkTap.slaveName}'s cock deep into ${his} ${canPenetrateThroat(milkTap) ? `throat` : `mouth`}.`);
			} else {
				r.push(`你把 ${slave.slaveName} 摆好位置，以便你摩擦你的`);
				if (V.PC.dick === 0) {
					r.push(`clit`);
				} else {
					r.push(`dick`);
				}
				r.push(`对抗 ${him} 而 ${he} is forced to suck ${milkTap.slaveName}'的阴茎，因为${he}没有更好的方式来取悦你。每一次顶向扭动的奴隶，你都迫使呻吟的${milkTap.slaveName}'s cock deep into ${his} ${canPenetrateThroat(milkTap) ? `throat` : `mouth`}.`);
			}
			r.push(`你用手臂环住 ${slave.slaveName}'的腰腹中部，好让你能感觉到 ${his} 的肚子因精液而鼓起，并把另一只手放到 ${milkTap.slaveName}'肿胀的睾丸，心知肚明有多么 ${he2}喜欢射精。`);

			if (slave.inflation === 3) {
				r.push(`你多次高潮，同时感到 ${his} 肚子因精液慢慢鼓圆，变成一团颤动的肉，最后在你抚摸的手指下绷紧`);
			} else if (slave.inflation === 2) {
				r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 肚子因精液慢慢鼓圆，最终在你抚摸的手指下变成一团颤动的肉`);
			} else {
				r.push(`你感受到高潮 ${his} 肚子在你抚摸的手指下因精液慢慢鼓圆`);
			}
			r.push(`和 ${milkTap.slaveName} 更多。 ${He2} is semi-conscious, drooling in <span class="hotpink">pleasure and satisfaction,</span> 等你放开那胀满的 ${slave.slaveName} 来自 ${his} 驯服。轻拍 ${his2}痉挛着，流着精液，你知道 ${he2}'会从中出来，很快就会急切地乞求你再给她一个奴隶去操。 ${slave.slaveName}，另一方面，是关于 ${his} 肿胀的腹部 <span class="mediumorchid">带着厌恶</span> 和 <span class="gold">恐惧</span> 你的力量控制着 ${him}.`);
			if (canDoVaginal(slave) && (slave.vagina === 0)) {
				r.push(`${He} <span class="mediumorchid">恨你更甚</span>，以至于你<span class="lime">闯入 ${his} 处女的小穴。</span>`);
				slave.vagina = 1;
				slave.devotion -= 1;
			} else if (canDoAnal(slave) && (slave.anus === 0)) {
				r.push(`${He} <span class="mediumorchid">更加恨你了</span>，因为你<span class="lime">破开了${his}的处女肛门。</span>`);
				slave.anus = 1;
				slave.devotion -= 1;
			}
			slave.devotion -= 5;
			slave.trust -= 5;
			milkTap.devotion += 4;
		} else if ((slave.devotion <= 20) || (milkTap.devotion <= 20)) {
			if (canDoVaginal(slave)) {
				r.push(`你命令 ${slave.slaveName} 以将其抬起${his} 以方便你插入 ${his}`);
				if (slave.vagina === 0) {
					r.push(`virgin`);
				}
				r.push(`pussy`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`同时${he}吸吮着${milkTap.slaveName}的鸡巴。你每向扭动的奴隶顶入一次，就把${milkTap.slaveName}的鸡巴推得更深${canPenetrateThroat(milkTap) ? `down ${his} throat` : `into ${his} mouth`}, giving ${milkTap.slaveName}'s 的高潮直直射入呻吟奴隶的咽喉。`);
				actX(slave, "vaginal");
			} else if (canDoAnal(slave)) {
				r.push(`你命令 ${slave.slaveName} 以将其抬起${his} 以方便你插入 ${his}`);
				if (slave.anus === 0) {
					r.push(`virgin`);
				}
				r.push(`ass`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`同时${he}吸吮着${milkTap.slaveName}的鸡巴。你每向扭动的奴隶顶入一次，就把${milkTap.slaveName}的鸡巴推得更深${canPenetrateThroat(milkTap) ? `down ${his} throat` : `into ${his} mouth`}, giving ${milkTap.slaveName}'s 的高潮直直射入呻吟奴隶的咽喉。`);
				actX(slave, "anal");
			} else if (V.PC.dick !== 0 && slave.butt > 4) {
				r.push(`你命令 ${slave.slaveName}移动到位置 ${his} 臀部，好让你的阴茎在两者之间摩擦 ${his}巨大的臀部，同时 ${he} sucks ${milkTap.slaveName}的阴茎。每一次撞击扭动的奴隶，你都 ${milkTap.slaveName}'s cock deeper ${canPenetrateThroat(milkTap) ? `down ${his} throat` : `into ${his} mouth`}, giving ${milkTap.slaveName}'s 的高潮直直射入呻吟奴隶的咽喉。`);
			} else if (V.PC.dick !== 0 && hasBothLegs(slave)) {
				r.push(`你命令 ${slave.slaveName}移动到位置 ${his} 你的屁股以便你 fucking ${his}`);
				if (slave.weight > 95) {
					r.push(`soft`);
				}
				r.push(`大腿，同时${he}吮吸着${milkTap.slaveName}的阴茎。每一次顶入那扭动的奴隶，你都把${milkTap.slaveName}的阴茎推得更深${canPenetrateThroat(milkTap) ? `down ${his} throat` : `into ${his} mouth`}, giving ${milkTap.slaveName}'s 的高潮直直射入呻吟奴隶的咽喉。`);
			} else {
				r.push(`你命令 ${slave.slaveName}移动到位置 ${himself} 所以你可以摩擦你的`);
				if (V.PC.dick === 0) {
					r.push(`clit`);
				} else {
					r.push(`dick`);
				}
				r.push(`顶向${him}，同时${he}被迫吮吸${milkTap.slaveName}的鸡巴，因为${he}没有更好的方式取悦你。每一次顶入那扭动的奴隶，你都把呻吟着的${milkTap.slaveName}的阴茎深深顶进${his} ${canPenetrateThroat(milkTap) ? `throat` : `mouth`}.`);
			}
			r.push(`你用手臂环住 ${slave.slaveName}的腰部，以便感受到 ${his} 胃部因精液而鼓起，并将另一只手放到 ${milkTap.slaveName}'的睾丸，打算从……套出更强烈的性高潮 ${him2}.`);

			if (slave.inflation === 3) {
				r.push(`你多次高潮，同时感到 ${his} 腹部因精液而缓缓鼓起，变成一团颤动的肉块，最终在你亵玩的手指下绷得紧实。`);
			} else if (slave.inflation === 2) {
				r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 肚子因精液而慢慢鼓圆，最终在你抚弄的手指下化作一团颤动的肉团。`);
			} else {
				r.push(`你感受到高潮 ${his} 在你的揉弄下，肚子因精液而慢慢鼓胀起来。`);
			}
			r.push(`当你从 ${him} 身上移开体重时，${he} 喘着气瘫倒在地。两个奴隶似乎都没有真正享受其中，只是想着赶紧结束，不过 ${milkTap.slaveName} 还是确保感谢了 ${slave.slaveName} 处理了 ${his2} 积压的欲望。`);
			if (canDoVaginal(slave) && (slave.vagina === 0)) {
				slave.vagina = 1;
			} else if (canDoAnal(slave) && (slave.anus === 0)) {
				slave.anus = 1;
			}
		} else if ((slave.devotion <= 50) || (milkTap.devotion <= 50)) {
			if (canDoVaginal(slave)) {
				r.push(`你命令 ${slave.slaveName} 以将其抬起${his} 以方便你插入 ${his}`);
				if (slave.vagina === 0) {
					r.push(`virgin`);
				}
				r.push(`pussy`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`while ${he} sucks ${milkTap.slaveName}'s 的鸡巴。 ${He}顺从地服从。每一次刺入呻吟的奴隶，你都推动${milkTap.slaveName}'s dick deeper ${canPenetrateThroat(milkTap) ? `down ${his} throat` : `into ${his} mouth`}.`);
				actX(slave, "vaginal");
			} else if (canDoAnal(slave)) {
				r.push(`你命令 ${slave.slaveName} 以将其抬起${his} 以方便你插入 ${his}`);
				if (slave.anus === 0) {
					r.push(`virgin`);
				}
				r.push(`ass`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`while ${he} sucks ${milkTap.slaveName}'s 的鸡巴。 ${He}顺从地服从。每一次刺入呻吟的奴隶，你都推动${milkTap.slaveName}'s dick deeper ${canPenetrateThroat(milkTap) ? `down ${his} throat` : `into ${his} mouth`}.`);
				actX(slave, "anal");
			} else if (V.PC.dick !== 0 && slave.butt > 4) {
				r.push(`你命令 ${slave.slaveName} 以将其抬起${his} 臀部，好让你的阴茎在两者之间摩擦 ${his}巨大的臀部，同时 ${he} sucks ${milkTap.slaveName}'s 的鸡巴。 ${He} 顺从地服从。每一次对呻吟的奴隶的推搡，你都向前推进 ${milkTap.slaveName}'s dick deeper ${canPenetrateThroat(milkTap) ? `down ${his} throat` : `into ${his} mouth`}.`);
			} else if (V.PC.dick !== 0 && hasBothLegs(slave)) {
				r.push(`你命令 ${slave.slaveName} 以将其抬起${his} 你的屁股以便你 fucking ${his}`);
				if (slave.weight > 95) {
					r.push(`soft`);
				}
				r.push(`thighs while ${he} sucks ${milkTap.slaveName}'s 的鸡巴。 ${He} submissively obeys. With every thrust against the moaning slave, you push ${milkTap.slaveName}'s dick deeper ${canPenetrateThroat(milkTap) ? `down ${his} throat` : `into ${his} mouth`}.`);
			} else {
				r.push(`你命令 ${slave.slaveName}移动到位置 ${himself} 所以你可以摩擦你的`);
				if (V.PC.dick === 0) {
					r.push(`clit`);
				} else {
					r.push(`dick`);
				}
				r.push(`对抗 ${him} 而 ${he} sucks ${milkTap.slaveName}'s cock, since ${he} 没有更好的方式来取悦你。 ${He} submissively obeys. With every thrust against the moaning slave, you push ${milkTap.slaveName}'s dick deeper ${canPenetrateThroat(milkTap) ? `down ${his} throat` : `into ${his} mouth`}.`);
			}
			r.push(`你用手臂环住 ${slave.slaveName}的腰部，以便感受到 ${his} 胃部因精液而鼓起，并将另一只手放到 ${milkTap.slaveName}'s balls, knowing just how much ${he2}被推回去了。`);

			if (slave.inflation === 3) {
				r.push(`你多次高潮，同时感到 ${his} 腹部因精液而缓缓鼓起，变成一团颤动的肉块，最终在你亵玩的手指下绷得紧实。`);
			} else if (slave.inflation === 2) {
				r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 肚子因精液而慢慢鼓圆，最终在你抚弄的手指下化作一团颤动的肉团。`);
			} else {
				r.push(`你感受到高潮 ${his} 在你的揉弄下，肚子因精液而慢慢鼓胀起来。`);
			}
			r.push(`当你释放 ${him} 从你的体重下， ${he}跌倒在地，喘着粗气。两名奴隶都享受着他们的结合，尽管 ${milkTap.slaveName} 在那么多次高潮之后更是如此。`);
			if (canDoVaginal(slave)) {
				if (slave.vagina === 0) {
					r.push(`${slave.slaveName}`);
					r.push(`把${his}在将<span class="hotpink">的童贞献给你之后，感觉<span class="hotpink">与你更亲近</span>。`);
					slave.vagina = 1;
					slave.devotion += 5;
				}
			} else if (canDoAnal(slave)) {
				if (slave.anus === 0) {
					r.push(`${slave.slaveName}`);
					r.push(`把${his}在将<span class="hotpink">的肛门童贞献给你之后，感觉<span class="hotpink">与你更亲近</span>。`);
					slave.anus = 1;
					slave.devotion += 5;
				}
			}
		} else {
			r.push(`${slave.slaveName}`);
			r.push(`急切地抬起 ${his} 的屁股，诱惑地摇晃着，同时 ${he} 吸吮着呻吟的荡妇。`);
			if (canDoVaginal(slave)) {
				r.push(`你认得那个信号，于是整根没入`);
				if (slave.vagina === 0) {
					r.push(`virgin`);
				}
				r.push(`pussy`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`并开始烧烤 ${him} with ${milkTap.slaveName}. 每一次挺入呻吟的奴隶体内，参与者都离自己的高潮更近一步。`);
				actX(slave, "vaginal");
			} else if (canDoAnal(slave)) {
				r.push(`你认得那个信号，于是整根没入`);
				if (slave.anus === 0) {
					r.push(`virgin`);
				}
				r.push(`ass`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`and begin spitroasting ${him} with ${milkTap.slaveName}. 每一次挺入呻吟的奴隶体内，参与者都离自己的高潮更近一步。`);
				actX(slave, "anal");
			} else if (V.PC.dick !== 0 && slave.butt > 4) {
				r.push(`你知道那个信号，但 ${he} 不允许被插入，所以你只好把肉棒塞进 ${his}巨大的臀部和该死的 ${him} 一起${milkTap.slaveName}. 每一次顶着呻吟的奴隶挺动，你和 ${milkTap.slaveName}更接近高潮。`);
			} else if (V.PC.dick !== 0 && hasBothLegs(slave)) {
				r.push(`你知道那个信号，但 ${he} 不允许被插入，所以你只好把肉棒塞进 ${his}`);
				if (slave.weight > 95) {
					r.push(`soft`);
				}
				r.push(`大腿和该死的 ${him} along with ${milkTap.slaveName}. 每一次顶着呻吟的奴隶挺动，你和 ${milkTap.slaveName} come closer to climax.`);
			} else {
				r.push(`你知道那个信号，但 ${he} 不允许被操，所以你调整姿势 ${him} 所以你可以摩擦你的`);
				if (V.PC.dick === 0) {
					r.push(`clit`);
				} else {
					r.push(`dick`);
				}
				r.push(`对抗 ${him} 而 ${he} ${canPenetrateThroat(milkTap) ? `deepthroats` : `sucks`} ${milkTap.slaveName}. 每一次顶着呻吟的奴隶挺动，你和 ${milkTap.slaveName} come closer to climax.`);
			}
			r.push(`你用手臂环住 ${slave.slaveName}'的中段，让你能感受到 ${his} 的肚子因精液而鼓起，另一只手放到 ${milkTap.slaveName}一处的乳头以防止 ${him2} 因为感到被你的关注冷落而`);

			if (slave.inflation === 3) {
				r.push(`你多次高潮，同时感到 ${his} 腹部因精液而缓缓鼓起，变成一团颤动的肉块，最终在你亵玩的手指下绷得紧实。`);
			} else if (slave.inflation === 2) {
				r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 肚子因精液而慢慢鼓圆，最终在你抚弄的手指下化作一团颤动的肉团。`);
			} else {
				r.push(`你感受到高潮 ${his} 在你的揉弄下，肚子因精液而慢慢鼓胀起来。`);
			}
			r.push(`When you release ${him} from under your weight, ${he}跌倒在地喘着气 ${his} 餐食，也来自你灌入其中的快感 ${him}两个奴隶 <span class="hotpink">喜欢这种关注，</span>尽管 ${milkTap.slaveName} 在如此多的释放之后更是如此。`);
			slave.devotion += 4;
			milkTap.devotion += 4;
			if (canDoVaginal(slave) && (slave.vagina === 0)) {
				r.push(`${slave.slaveName}`);
				r.push(`因体内不断增长的压力而获得了相当强烈的释放 ${him}, <span class="hotpink">巩固</span> ${his} <span class="lime">第一次他妈的</span>作为特别的东西。`);
				slave.devotion += 4;
				slave.vagina = 1;
			} else if (canDoAnal(slave) && (slave.anus === 0)) {
				r.push(`${slave.slaveName}`);
				r.push(`因体内不断增长的压力而获得了相当强烈的释放 ${him}, <span class="hotpink">巩固</span> ${his} <span class="lime">第一次肛交</span>作为特别的事情。`);
				slave.devotion += 4;
				slave.anus = 1;
			}
		}
	}

	App.Events.addNode(el, r, "p");
	r = [];

	if (pregDiscovery === 0) {
		seX(slave, "oral", milkTap, "oral");
		r.push(`你帮助那个臃肿的 ${slave.slaveName} 到沙发上恢复，更重要的是，保持 ${his} 餐食减少。只一次 ${he} 已经有几分钟的时间放松了`);
		if (slave.devotion > 10) {
			r.push(`并有充足的时间用 ${his} 肿胀的身体，你告诉`);
		} else {
			r.push(`你点单`);
		}
		r.push(`让 ${him} 继续从 ${milkTap.slaveName} 身上饮用，以便 ${he} 总是充满`);
		if (slave.inflation === 3) {
			r.push(`两加仑`);
		} else if (slave.inflation === 2) {
			r.push(`4升`);
		} else {
			r.push(`2升`);
		}
		r.push(`of ${slave.inflationType}. 你给 ${his}`);
		if (slave.inflation === 3) {
			r.push(`紧实、坚固的球状腹部轻拍一下`);
		} else if (slave.inflation === 2) {
			r.push(`摇晃、晃荡的肚子轻拍一下`);
		} else {
			r.push(`膨胀、晃荡的肚子轻拍一下`);
		}
		r.push(`and send ${him} on ${his} 方式。`);

		if (slave.inflation === 3) {
			if (canWalk(slave) || (canMove(slave) && slave.rules.mobility === "permissive")) {
				r.push(`${He}小心翼翼地离开你的办公室，一边揉着${his}撑得过饱的肚子，一边${he}走了。`);
			} else {
				r.push(`${His} 腹部如此紧实，几乎完全不会晃动，当 ${he} 被从你的办公室扶出来。`);
			}
			r.push(`被塞得如此之满<span class="health dec">无疑对${his}的健康造成了负面影响</span>。`);
			healthDamage(slave, 1);
		} else if (slave.inflation === 2) {
			if (canWalk(slave) || (canMove(slave) && slave.rules.mobility === "permissive")) {
				r.push(`${He}小心翼翼地离开你的办公室，${he}一边走一边揉着${his}吃得鼓鼓的肚子。`);
			} else {
				r.push(`${His}的肚子剧烈晃动着，${he}被人搀扶着离开你的办公室。`);
			}
		} else if (slave.inflation === 1) {
			if (canWalk(slave) || (canMove(slave) && slave.rules.mobility === "permissive")) {
				r.push(`${He}小心翼翼地离开你的办公室，${he}一边揉着${his}胀鼓鼓的肚子，一边往外走。`);
			} else {
				r.push(`${His}的肚子晃动着，${he}被人搀扶着离开你的办公室。`);
			}
		}
		App.Events.addNode(el, r, "p");
		r = [];
		if (milkTap.fuckdoll === 0) {
			r.push(`一旦 ${he} 消失了，你确保那满足的 ${milkTap.slaveName}被帮助回到${his2} 任务，但只有在 ${his2} 滴落`);
			if (slave.inflationType === "milk") {
				r.push(`乳房已经处理过，`);
			} else {
				r.push(`阴茎已经处理过，`);
			}
			r.push(`使得等候的仆人一想到这可能意味着什么就紧张地咽了口唾沫。`);
		} else {
			r.push(`一旦 ${he} 不在了，你要确保那个淌着口水的性爱玩偶被清洗干净并送回 ${his2} 正确的位置，但只能在 ${his2} 泄漏`);
			if (slave.inflationType === "milk") {
				r.push(`teats are dealt with,`);
			} else {
				r.push(`cock is dealt with,`);
			}
			r.push(`使得等候的仆人一想到这可能意味着什么就紧张地咽了口唾沫。`);
		}
	} else {
		if (milkTap.fuckdoll === 0) {
			r.push(`随着 ${slave.slaveName} 无法继续，你只能面对堆积的 ${milkTap.slaveName} 需要处理。 ${He2}'得另想办法来缓解 ${himself2} as ${he2} is helped back to ${his2} 任务。`);
		} else {
			r.push(`随着 ${slave.slaveName} unable to continue, you are left with the backed up ${milkTap.slaveName} 需要处理。希望 ${he2} 不会泄漏太多，因为 ${he2} 等待进一步使用。`);
		}
	}
	App.Events.addNode(el, r, "p");
	SetBellySize(slave);
	App.Events.drawEventArt(artDiv, [slave, milkTap]);
	return el;
};
