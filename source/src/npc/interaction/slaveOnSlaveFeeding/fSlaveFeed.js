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

		r.push(`第一个必要步骤是准备好奶牛和 ${his2} udders.`);

		if (milkTap.fuckdoll > 0) {
			r.push(`这简单得可笑，因为你可以完全控制如何 ${milkTap.slaveName} is posed.`);
		} else if (milkTap.fetish === Fetish.MINDBROKEN) {
			r.push(`This is very easy, as ${milkTap.slaveName} blankly follows your every will. Combined with ${his2} instinct to relieve the pressure in ${his2} breasts, ${he2} is simple to position.`);
		} else if (milkTap.rivalryTarget === slave.ID) {
			r.push(`This is rather easy, as ${milkTap.slaveName} wants to`);
			if (canSee(milkTap)) {
				r.push(`see`);
			} else {
				r.push(`feel`);
			}
			r.push(`${slave.slaveName}'s belly swell painfully as ${he} is force-fed ${his2} milk.`);
			if (milkTap.lactation > 1) {
				r.push(`${He} 兴奋得几乎要喷出奶来了。`);
			} else {
				r.push(`It takes minimal effort to get ${his2} milk flowing.`);
			}
		} else if (milkTap.relationshipTarget === slave.ID) {
			r.push(`This is rather easy, as ${milkTap.slaveName}`);
			if (milkTap.relationship === 1) {
				r.push(`wants ${his2} friend to try ${his2} 奶，新鲜直出。`);
			} else if (milkTap.relationship === 2) {
				r.push(`wants ${his2} best friend to try ${his2} 奶，新鲜直出。`);
			} else if (milkTap.relationship === 3) {
				r.push(`迫不及待地想和 ${his2} friend with benefits.`);
			} else if (milkTap.relationship === 4) {
				r.push(`enjoys spending intimate time with ${his2} lover, and having ${his2} breasts suckled is one of ${his2} favorites.`);
			} else if (milkTap.relationship === 5) {
				r.push(`enjoys spending intimate time with ${his2} ${wife}, and having ${his2} breasts suckled is one of ${his2} favorites.`);
			}
			if (milkTap.lactation > 1) {
				r.push(`${He2} 兴奋得几乎要喷出奶来了。`);
			} else {
				r.push(`It takes minimal effort to get ${his2} milk flowing.`);
			}
		} else if ((milkTap.fetish === "boobs") && (milkTap.fetishKnown === 1) && (milkTap.fetishStrength > 60) && (milkTap.devotion >= -20)) {
			r.push(`This is very easy, since ${milkTap.slaveName} loves having ${his2} 乳房被玩弄着，迫不及待想被吸吮。`);
			if (milkTap.lactation > 1) {
				r.push(`${He2} 兴奋得几乎要喷出奶来了。`);
			} else {
				r.push(`几乎毫不费力就能让 ${his2} milk flowing.`);
			}
		} else if (slave.mother === milkTap.ID) {
			if (incestGive) {
				r.push(`This is easy enough, as ${milkTap.slaveName} fondly remembers nursing ${his2} ${relativeTerm(milkTap, slave)}.`);
			} else {
				r.push(`This is fairly easy, as ${milkTap.slaveName}'s body remembers nursing ${his2} ${relativeTerm(milkTap, slave)}, even if ${he} is resistant to the idea.`);
			}
			if (milkTap.lactation > 1) {
				r.push(`${He2} 几乎因怀旧而乳汁喷涌。`);
			} else {
				r.push(`It takes minimal effort to get ${his2} milk flowing.`);
			}
		} else if (slave.father === milkTap.ID) {
			if (incestGive) {
				r.push(`This is easy enough, as ${milkTap.slaveName} 一想到要哺乳就兴奋起来 ${girl} ${he2} sired.`);
				if (milkTap.lactation > 1) {
					r.push(`${He2} 兴奋得几乎要喷出奶来了。`);
				} else {
					r.push(`It takes minimal effort to get ${his2} milk flowing.`);
				}
			} else {
				r.push(`This is extremely tough, as ${milkTap.slaveName} is very uncomfortable breast feeding the ${girl} ${he2} sired.`);
				if (milkTap.lactation > 1) {
					r.push(`${His2} excessive milk production quickly leaves ${him2} eager for release, however.`);
				} else {
					r.push(`需要一番哄劝和揉捏才能让 ${his2} milk flowing and ${him2} eager for relief.`);
				}
			}
		} else if (milkTap.mother === slave.ID) {
			if (incestGive) {
				r.push(`This is easy enough, as ${milkTap.slaveName} 因哺乳的淫靡而兴奋 ${his2} own mother.`);
				if (milkTap.lactation > 1) {
					r.push(`${He2} 兴奋得几乎要喷出奶来了。`);
				} else {
					r.push(`It takes minimal effort to get ${his2} milk flowing.`);
				}
			} else {
				r.push(`This is moderately tough, as ${milkTap.slaveName} finds it awkward to nurse ${his2} own mother.`);
				if (milkTap.lactation > 1) {
					r.push(`${His2} excessive milk production quickly leaves ${him2} eager for release.`);
				} else {
					r.push(`需要一番哄劝和揉捏才能让 ${his2} milk flowing and ${him2} eager for relief.`);
				}
			}
		} else if (milkTap.father === slave.ID) {
			if (incestGive) {
				r.push(`This is easy enough, as having ${his2} father drink ${his2} milk is a taboo ${milkTap.slaveName} can't wait to break.`);
				if (milkTap.lactation > 1) {
					r.push(`${He2} 兴奋得几乎要喷出奶来了。`);
				} else {
					r.push(`It takes minimal effort to get ${his2} milk flowing.`);
				}
			} else {
				r.push(`This is very tough, as ${milkTap.slaveName} finds it weird to let ${his2} father suckle from ${him2}.`);
				if (milkTap.lactation > 1) {
					r.push(`${His2} excessive milk production quickly leaves ${him2} eager for release, however.`);
				} else {
					r.push(`需要一番哄劝和揉捏才能让 ${his2} milk flowing and ${him2} eager for relief.`);
				}
			}
		} else if (areSisters(slave, milkTap) === 1) {
			if (incestGive) {
				r.push(`This is easy enough, as having ${milkTap.slaveName} enjoys sexually experimenting with ${his2} ${relative2}.`);
			} else {
				r.push(`This is easy enough, as ${milkTap.slaveName} wants ${his2} ${relative2} to try ${his2} milk, but only if ${he} can taste ${hers} too.`);
			}
			if (milkTap.lactation > 1) {
				r.push(`${He2} 兴奋得几乎要喷出奶来了。`);
			} else {
				r.push(`It takes minimal effort to get ${his2} milk flowing.`);
			}
		} else if (areSisters(slave, milkTap) === 2) {
			if (incestGive) {
				r.push(`This is easy enough, as having ${milkTap.slaveName} enjoys sexually experimenting with ${his2} ${relative2}.`);
				if (milkTap.lactation > 1) {
					r.push(`${He2} 兴奋得几乎要喷出奶来了。`);
				} else {
					r.push(`It takes minimal effort to get ${his2} milk flowing.`);
				}
			} else {
				r.push(`This is moderately tough, as ${milkTap.slaveName} is uncomfortable getting so intimate with ${his2} ${relativeTerm(milkTap, slave)}.`);
				if (milkTap.lactation > 1) {
					r.push(`${His2} excessive milk production quickly leaves ${him2} eager for release.`);
				} else {
					r.push(`需要一番哄劝和揉捏才能让 ${his2} milk flowing and ${him2} eager for relief.`);
				}
			}
		} else if (areSisters(slave, milkTap) === 3) {
			if (incestGive) {
				r.push(`This is easy enough, as having ${milkTap.slaveName} enjoys sexually experimenting with ${his2} ${relative2}.`);
				if (milkTap.lactation > 1) {
					r.push(`${He2} 兴奋得几乎要喷出奶来了。`);
				} else {
					r.push(`It takes minimal effort to get ${his2} milk flowing.`);
				}
			} else {
				r.push(`This is slightly difficult, as ${milkTap.slaveName} is uncomfortable getting so intimate with ${his2} ${relativeTerm(milkTap, slave)}.`);
				if (milkTap.lactation > 1) {
					r.push(`${His2} excessive milk production quickly leaves ${him2} eager for release.`);
				} else {
					r.push(`需要一番哄劝和揉捏才能让 ${his2} milk flowing and ${him2} eager for relief.`);
				}
			}
		} else if ((milkTap.lactation > 1) && (milkTap.devotion >= -20)) {
			r.push(`自从 ${milkTap.slaveName} produces so much milk, ${he2} eagerly accepts any source of relief ${he2} can manage.`);
		} else if (milkTap.devotion > 50) {
			r.push(`自从 ${milkTap.slaveName} is devoted to you, ${he2}'会让你想允许的任何人大口吮吸 ${him2}.`);
		} else if (milkTap.devotion > 20) {
			r.push(`自从 ${milkTap.slaveName} is obedient, ${he2} appreciates any relief from ${his2} 肿胀的乳房。`);
		} else if (milkTap.devotion >= -20) {
			r.push(`自从 ${milkTap.slaveName} does not resist your will, ${he2} should comply reasonably well. If anything, ${he}'至少会感激能减轻一些压力。`);
		} else {
			r.push(`自从 ${milkTap.slaveName} 不太可能自愿服从，你只需将其束缚住 ${him2} with ${his2} 乳房暴露在外，随时可供吸吮。`);
			if (milkTap.lactation > 1) {
				r.push(`You affix nipple clamps to ${his2} ${milkTap.nipples} nipples and step back to watch ${his2} breasts back up with milk. When ${he2} 未被夹住的话，流量应该足够满足你的欲望。`);
			} else {
				r.push(`You make sure to roughly coax ${his2} 挤奶直至流出，同时一直提醒 ${him2} that ${he2} 如今不过是一头奶牛罢了。`);
			}
		}

		App.Events.addNode(el, r, "p");
		r = [];

		r.push(`Next, you see to ${slave.slaveName}.`);

		if (isAmputee(slave)) {
			r.push(`You move the limbless ${girl} to ${milkTap.slaveName}'s nipple and strap ${him} 固定在它上面，以防它从……中掉落 ${his} 嘴。`);
		} else if (tooBigBreasts(slave)) {
			r.push(`You set ${him} up so that ${his} massive breasts pin ${him} on ${milkTap.slaveName}'s milky nipple.`);
		} else if (milkTap.fuckdoll > 0) {
			r.push(`${He} hesitantly brings ${his} 把嘴凑到它溢着奶水的乳头上，不确定是否该从这具活人偶身上吮吸。`);
		} else if (slave.rivalryTarget === milkTap.ID) {
			r.push(`Knowing ${his} relationship with ${milkTap.slaveName}, you feel it best to restrain ${him} and anchor ${him} to ${milkTap.slaveName}'s milky nipple so ${he} 别无选择，只能喝到你释放为止 ${him}.`);
		} else if (slave.relationshipTarget === milkTap.ID) {
			r.push(`This is rather easy, as ${slave.slaveName}`);
			if (slave.relationship === 1) {
				r.push(`licks ${his} lips as ${he} approaches ${his} friend's breasts.`);
			} else if (slave.relationship === 2) {
				r.push(`eagerly licks ${his} lips as ${he} approaches ${his} best friend's breasts.`);
			} else if (slave.relationship === 3) {
				r.push(`licks ${his} lips and smiles as ${he} approaches ${his} 炮友的乳房，深知如何 ${his2}`);
				if (canTaste(slave)) {
					r.push(`milk tastes.`);
				} else {
					r.push(`body feels.`);
				}
			} else if (slave.relationship === 4) {
				r.push(`licks ${his} lips and smiles as ${he} approaches ${his} lover's breasts. This won't be the first time ${he}'s suckled from ${him2} like this.`);
			} else if (slave.relationship === 5) {
				r.push(`licks ${his} lips and smiles as ${he} approaches ${his} ${wife2}'s breasts. This won'不会是${he}第一次's suckled from ${him2} like this.`);
			}
		} else if (slave.mother === milkTap.ID) {
			r.push(`${He} draws close to ${his} mother's nipples, trying to remember if ${he} once had a favorite.`);
		} else if (slave.father === milkTap.ID) {
			if (incestTake) {
				r.push(`${He} eagerly wraps ${his} lips around ${his} father's nipple.`);
				if (canAchieveErection(milkTap)) {
					r.push(`${He} shudders with budding lust when ${he} feels the dick that sired ${him} poking at ${his} 腹部。`);
				}
			} else {
				r.push(`${He} hesitatingly lowers ${himself} to ${his} father's nipple.`);
				if (canAchieveErection(milkTap)) {
					r.push(`${He} nearly backs away when ${he} feels the dick that sired ${him} poking at ${his} 腹部。`);
				}
			}
		} else if (milkTap.mother === slave.ID) {
			r.push(`${He}`);
			if (incestTake) {
				r.push(`happily`);
			} else {
				r.push(`awkwardly`);
			}
			r.push(`brings ${his} lips to ${his} relative's nipple.`);
		} else if (milkTap.father === slave.ID) {
			r.push(`${He}`);
			if (incestTake) {
				r.push(`eagerly`);
			} else {
				r.push(`awkwardly`);
			}
			r.push(`brings ${his} lips to ${his} relative's nipple${(canAchieveErection(slave)) ? `, ${his} 肉棒因这种变态的吸吮行为而渐渐硬起，从 ${his} child` : ``}.`);
		} else if (areSisters(slave, milkTap) === 1) {
			r.push(`${He} readily gets in position to`);
			if (canTaste(slave)) {
				r.push(`taste`);
			} else {
				r.push(`suckle from`);
			}
			r.push(`${his} ${relative}${(slave.lactation > 0) ? `while coaxing ${his} own milk to flow` : ``}.`);
		} else if (areSisters(slave, milkTap) === 2) {
			r.push(`${He}`);
			if (incestTake) {
				r.push(`eagerly wraps ${his} lips around`);
			} else {
				r.push(`hesitatingly lowers ${himself} to`);
			}
			r.push(`${his} relative's nipple.`);
		} else if (areSisters(slave, milkTap) === 3) {
			r.push(`${He}`);
			if (incestTake) {
				r.push(`eagerly wraps ${his} lips around`);
			} else {
				r.push(`hesitatingly lowers ${himself} to`);
			}
			r.push(`${his} relative's nipple.`);
		} else if ((slave.fetish === "boobs") && (slave.fetishKnown === 1) && (slave.fetishStrength > 60) && (slave.devotion >= -20)) {
			r.push(`${He} can't wait to`);
			if (hasBothArms(slave)) {
				r.push(`wrap ${his} hands around`);
			} else {
				r.push(`get between`);
			}
			r.push(`${milkTap.slaveName}'那对硕大丰盈的乳房，并急切地凑上前去 ${his} nipples to suckle.`);
		} else if ((slave.fetish === Fetish.SUBMISSIVE) && (slave.fetishStrength > 60) && (slave.fetishKnown === 1)) {
			r.push(`${He} 习惯于服从你，但天性顺从 ${he} doesn't have much trouble submitting to ${milkTap.slaveName}'s mothering instead.`);
		} else if (slave.devotion < -20) {
			r.push(`${He} tries to refuse, so you strap ${him} to ${milkTap.slaveName}'s breast, milky ${milkTap.nipples} nipple wedged in ${his} 嘴。`);
		} else if (slave.devotion <= 20) {
			r.push(`${He} obeys your orders reluctantly, drawing near ${milkTap.slaveName}'s breasts despite ${his} 显然对灌满乳汁有所犹豫。`);
		} else if (slave.devotion <= 50) {
			r.push(`${He} obeys your orders, drawing near ${milkTap.slaveName}'s breasts despite ${his} 对灌满乳汁的想法略显犹豫。`);
		} else {
			r.push(`${He} happily obeys your orders, eagerly wrapping ${his} lips around ${milkTap.slaveName}'s milky ${milkTap.nipples} nipple and suckling enthusiastically.`);
		}

		App.Events.addNode(el, r, "p");
		r = [];

		if (slave.preg > slave.pregData.normalBirth / 13.33 && slave.pregKnown === 0 && slave.inflation > 1) {
			r.push(`显而易见，⟦0⟧出了什么问题 ${slave.slaveName} as ${he} struggles to down ${his} milky meal. Before ${his} 健康可能会进一步受到影响，你拉扯 ${him} into a medical exam. While most of the tests come back normal, one in particular catches your eye; <span class="lime">${he} is pregnant${(slave.preg > slave.pregData.normalBirth / 4) ? `, and surprisingly far along` : ``}.</span> ${He} 不过，应该还能应付至少两升牛奶。`);
			deflate(slave);
			discoverPregnancy(slave, true);
			pregDiscovery = 1;
		} else if (milkTap.fuckdoll > 0) {
			r.push(`轻微的呻吟声从性爱玩偶那里传来， ${slave.slaveName} drinks from ${his2} breasts. You enjoy the show, specifically the sight of ${slave.slaveName}'s belly steadily growing larger until`);
			if (slave.inflation === 3) {
				r.push(`${his} belly is round and taut, making ${him} look pregnant. ${He} pops off ${his2} nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`and rubbing ${his} gurgling stomach`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着乳汁晃荡作响。 ${He} pops off ${his2} nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`and teasing ${his} wobbling, gurgling stomach`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 肚子胀鼓鼓的，里面的乳汁晃荡作响。 ${He} pops off ${his2} nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`and teasing ${his} gurgling stomach`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (milkTap.rivalryTarget === slave.ID) {
			r.push(`${milkTap.slaveName} grins as ${his2} rival is forced to drink until ${his} belly is`);
			if (slave.inflation === 3) {
				r.push(`nearly bursting with milk. ${slave.slaveName} struggles against ${his} bindings until the pressure building in ${him} overwhelms ${him}, causing ${him} to pass out directly into ${milkTap.slaveName}'s cushiony breasts. You quickly remove ${him} from the nipple before ${he} drowns`);
			} else if (slave.inflation === 2) {
				r.push(`is rounded, jiggling and sloshing with milk. You release ${his} bindings, allowing ${him} to flop to the floor.`);
				if (hasAnyArms(slave)) {
					r.push(`${He} gingerly crawls away from ${milkTap.slaveName},`);
					if (hasBothArms(slave)) {
						r.push(`one`);
					} else {
						r.push(`${his}`);
					}
					r.push(`hand cradling ${his} overfull stomach`);
				} else {
					r.push(`${He} rolls onto ${his} side, groaning with discomfort`);
				}
			} else if (slave.inflation === 1) {
				r.push(`bloated with milk. You release ${his} bindings, allowing ${him} to flop to the floor.`);
				if (hasAnyArms(slave)) {
					r.push(`${He} gingerly sits up and begins massaging ${his} full stomach`);
				} else {
					r.push(`${He} rolls onto ${his} back, hiccupping pathetically`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (milkTap.relationshipTarget === slave.ID) {
			if (milkTap.relationship === 1) {
				r.push(`${milkTap.slaveName} sighs contently as ${his2} friend drinks deeply from ${his2} breasts. You enjoy the show, specifically the sight of ${slave.slaveName}'s belly steadily growing larger until`);
				if (slave.inflation === 3) {
					r.push(`${his} belly is round and taut, making ${him} look pregnant. ${He} pops off ${his} friend's nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`and rubbing ${his} gurgling stomach`);
					}
				} else if (slave.inflation === 2) {
					r.push(`${his} 肚子圆滚滚的，随着乳汁晃荡作响。 ${He} pops off ${his} friend's nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`and teasing ${his} wobbling, gurgling stomach`);
					}
				} else if (slave.inflation === 1) {
					r.push(`${his} 肚子胀鼓鼓的，里面的乳汁晃荡作响。 ${He} pops off ${his} friend's nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`and teasing ${his} gurgling stomach`);
					}
				}
				r.push(r.pop() + `.`);
			} else if (milkTap.relationship === 2) {
				r.push(`${milkTap.slaveName} sighs contently as ${his2} best friend drinks deeply from ${his2} breasts. You enjoy the show, specifically the sight of ${slave.slaveName}'s belly steadily growing larger until`);
				if (slave.inflation === 3) {
					r.push(`${his} belly is round and taut, making ${him} look pregnant. ${He} pops off ${his} best friend's nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`and rubbing ${his} gurgling stomach`);
					}
				} else if (slave.inflation === 2) {
					r.push(`${his} 肚子圆滚滚的，随着乳汁晃荡作响。 ${He} pops off ${his} best friend's nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`and teasing ${his} wobbling, gurgling stomach`);
					}
				} else if (slave.inflation === 1) {
					r.push(`${his} 肚子胀鼓鼓的，里面的乳汁晃荡作响。 ${He} pops off ${his} best friend's nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`and teasing ${his} gurgling stomach`);
					}
				}
				r.push(r.pop() + `.`);
			} else if (milkTap.relationship === 3) {
				r.push(`${milkTap.slaveName} moans lewdly as ${his2} friend with benefits drinks deeply from ${his2} breasts, savoring it despite commonly nursing ${slave.slaveName} during their lovemaking. You enjoy the show, specifically the sight of ${slave.slaveName}'s belly steadily growing larger until`);

				if (slave.inflation === 3) {
					r.push(`${his} belly is round and taut, making ${him} look pregnant. ${He} pops off ${his} 炮友的乳头，然后沉入 ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`and rubbing ${his} gurgling stomach`);
					}
				} else if (slave.inflation === 2) {
					r.push(`${his} 肚子圆滚滚的，随着乳汁晃荡作响。 ${He} pops off ${his} 炮友的乳头，然后沉入 ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`and teasing ${his} wobbling, gurgling stomach`);
					}
				} else if (slave.inflation === 1) {
					r.push(`${his} 肚子胀鼓鼓的，里面的乳汁晃荡作响。 ${He} pops off ${his} 炮友的乳头，然后沉入 ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`and teasing ${his} gurgling stomach`);
					}
				}
				r.push(r.pop() + `.`);
			} else if (milkTap.relationship === 4) {
				r.push(`${milkTap.slaveName} moans lewdly as ${his2} lover drinks deeply from ${his2} breasts, savoring it despite commonly nursing ${slave.slaveName} during their lovemaking. You enjoy the show, specifically the sight of ${slave.slaveName}'s belly steadily growing larger until`);
				if (slave.inflation === 3) {
					r.push(`${his} belly is round and taut, making ${him} look pregnant. ${He} pops off ${his} lover's nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`and rubbing ${his} gurgling stomach`);
					}
				} else if (slave.inflation === 2) {
					r.push(`${his} 肚子圆滚滚的，随着乳汁晃荡作响。 ${He} pops off ${his} lover's nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`and teasing ${his} wobbling, gurgling stomach`);
					}
				} else if (slave.inflation === 1) {
					r.push(`${his} 肚子胀鼓鼓的，里面的乳汁晃荡作响。 ${He} pops off ${his} lover's nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`and teasing ${his} gurgling stomach`);
					}
				}
				r.push(r.pop() + `.`);
			} else if (milkTap.relationship === 5) {
				r.push(`${milkTap.slaveName} moans lewdly as ${his2} wife drinks deeply from ${his2} breasts, savoring it despite commonly nursing ${slave.slaveName} during their lovemaking. You enjoy the show, specifically the sight of ${slave.slaveName}'s belly steadily growing larger until`);
				if (slave.inflation === 3) {
					r.push(`${his} belly is round and taut, making ${him} look pregnant. ${He} pops off ${his} ${wife2}'s nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`and rubbing ${his} gurgling stomach`);
					}
				} else if (slave.inflation === 2) {
					r.push(`${his} 肚子圆滚滚的，随着乳汁晃荡作响。 ${He} pops off ${his} ${wife2}'s nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`and teasing ${his} wobbling, gurgling stomach`);
					}
				} else if (slave.inflation === 1) {
					r.push(`${his} 肚子胀鼓鼓的，里面的乳汁晃荡作响。 ${He} pops off ${his} ${wife2}'s nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
					if (hasAnyArms(slave)) {
						r.push(`and teasing ${his} gurgling stomach`);
					}
				}
				r.push(r.pop() + `.`);
			}
		} else if (slave.mother === milkTap.ID) {
			r.push(`${milkTap.slaveName} sighs contently as ${his2} little ${girl} once again suckles from ${his2} breasts. You enjoy the show, specifically the sight of ${slave.slaveName}'s belly steadily growing larger until`);

			if (slave.inflation === 3) {
				r.push(`${his} belly is round and taut, making ${him} look pregnant. ${He} pops off ${his} mother's nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`and rubbing ${his} gurgling stomach`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着乳汁晃荡作响。 ${He} pops off ${his} mother's nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`and teasing ${his} wobbling, gurgling stomach`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 肚子胀鼓鼓的，里面的乳汁晃荡作响。 ${He} pops off ${his} mother's nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`and teasing ${his} gurgling stomach`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (slave.father === milkTap.ID) {
			r.push(`${milkTap.slaveName} moans lewdly as ${his2} ${relativeTerm(milkTap, slave)} suckles from ${his2} breasts${(canAchieveErection(milkTap)) ? `, ${his2} dick throbbing with lust` : ``}. 你享受这场表演，尤其是看到 ${slave.slaveName}'s belly steadily growing larger until`);

			if (slave.inflation === 3) {
				r.push(`${his} belly is round and taut, making ${him} look pregnant. ${He} pops off ${his} father's nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`and rubbing ${his} gurgling stomach`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着乳汁晃荡作响。 ${He} pops off ${his} father's nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`and teasing ${his} wobbling, gurgling stomach`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 肚子胀鼓鼓的，里面的乳汁晃荡作响。 ${He} pops off ${his} father's nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`and teasing ${his} gurgling stomach`);
				}
			}
			if (canAchieveErection(milkTap)) {
				r.push(r.pop() + `.`);
				if (incestTake) {
					r.push(`The way ${he} is wiggling ${his} hips suggests ${he} isn't finished with ${his} daddy just yet, and ${his} father's moaning confirms ${he} is teasing ${him2} with ${his} 后面。 ${He} 咯咯笑着，看着发情的母牛射在 ${his} backside`);
				} else {
					r.push(`${He} 没待多久，一声强烈的呻吟和一股精液喷过 ${his} rear from the horny cow startles ${him} from ${his} rest`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (milkTap.mother === slave.ID) {
			r.push(`${milkTap.slaveName} moans lewdly as ${he2} enjoys some role reversal as ${his2} mother suckles from ${his2} breasts. You enjoy the show, specifically the sight of ${slave.slaveName}'s belly steadily growing larger until`);

			if (slave.inflation === 3) {
				r.push(`${his} belly is round and taut, making ${him} look pregnant. ${He} pops off ${his} ${relative}'s nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`and rubbing ${his} gurgling stomach`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着乳汁晃荡作响。 ${He} pops off ${his} ${relative}'s nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`and teasing ${his} wobbling, gurgling stomach`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 肚子胀鼓鼓的，里面的乳汁晃荡作响。 ${He} pops off ${his} ${relative}'s nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`and teasing ${his} gurgling stomach`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (milkTap.father === slave.ID) {
			r.push(`${milkTap.slaveName} moans lewdly as ${his2} father suckles from ${his2} breasts. You enjoy the show, specifically the sight of ${slave.slaveName}'s belly steadily growing larger until`);

			if (slave.inflation === 3) {
				r.push(`${his} belly is round and taut, making ${him} look pregnant. ${He} pops off ${his} ${relative}'s nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`and rubbing ${his} gurgling stomach`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着乳汁晃荡作响。 ${He} pops off ${his} ${relative}'s nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`and teasing ${his} wobbling, gurgling stomach`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 肚子胀鼓鼓的，里面的乳汁晃荡作响。 ${He} pops off ${his} ${relative}'s nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`and teasing ${his} gurgling stomach`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (areSisters(slave, milkTap) === 1) {
			r.push(`${milkTap.slaveName} sighs contently as ${his2} ${relativeTerm(milkTap, slave)} suckles from ${his2} breasts. You enjoy the show, specifically the sight of ${slave.slaveName}'s belly steadily growing larger until`);

			if (slave.inflation === 3) {
				r.push(`${his} belly is round and taut, making ${him} look pregnant. ${He} pops off ${his} ${relative}'s nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`and rubbing ${his} gurgling stomach`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着乳汁晃荡作响。 ${He} pops off ${his} ${relative}'s nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`and teasing ${his} wobbling, gurgling stomach`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 肚子胀鼓鼓的，里面的乳汁晃荡作响。 ${He} pops off ${his} ${relative}'s nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`and teasing ${his} gurgling stomach`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (areSisters(slave, milkTap) === 2) {
			r.push(`${milkTap.slaveName} moans lewdly as ${his2}`);
			if (milkTap.actualAge >= slave.actualAge) {
				r.push(`little`);
			} else {
				r.push(`big`);
			}
			r.push(`${relativeTerm(milkTap, slave)} suckles from ${his2} breasts. You enjoy the show, specifically the sight of ${slave.slaveName}'s belly steadily growing larger until`);
			if (slave.inflation === 3) {
				r.push(`${his} belly is round and taut, making ${him} look pregnant. ${He} pops off ${his} ${relative}'s nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`and rubbing ${his} gurgling stomach`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着乳汁晃荡作响。 ${He} pops off ${his} ${relative}'s nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);
				if (hasAnyArms(slave)) {
					r.push(`and teasing ${his} wobbling, gurgling stomach`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 肚子胀鼓鼓的，里面的乳汁晃荡作响。 ${He} pops off ${his} ${relative}'s nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);

				if (hasAnyArms(slave)) {
					r.push(`and teasing ${his} gurgling stomach`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (areSisters(slave, milkTap) === 3) {
			r.push(`${milkTap.slaveName} moans lewdly as ${his2} ${relative2} suckles from ${his2} breasts. You enjoy the show, specifically the sight of ${slave.slaveName}'s belly steadily growing larger until`);
			if (slave.inflation === 3) {
				r.push(`${his} belly is round and taut, making ${him} look pregnant. ${He} pops off ${his} ${relative}'s nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);

				if (hasAnyArms(slave)) {
					r.push(`and rubbing ${his} gurgling stomach`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着乳汁晃荡作响。 ${He} pops off ${his} ${relative}'s nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);

				if (hasAnyArms(slave)) {
					r.push(`and teasing ${his} wobbling, gurgling stomach`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 肚子胀鼓鼓的，里面的乳汁晃荡作响。 ${He} pops off ${his} ${relative}'s nipple and settles into ${his2} 乳房，一边打嗝一边短暂休息`);

				if (hasAnyArms(slave)) {
					r.push(`and teasing ${his} gurgling stomach`);
				}
			}
			r.push(r.pop() + `.`);
		} else if ((slave.devotion < -20) && (milkTap.devotion < -20)) {
			r.push(`既然你有两个被束缚且不情愿的奴隶，挤奶的工作 ${milkTap.slaveName}'她的乳房掉落在你身上。那't mean you can't have fun doing it though.`);
			if (canDoVaginal(milkTap)) {
				r.push(`Moving behind the restrained cow while`);
				if (V.PC.dick === 0) {
					r.push(`donning a strap-on,`);
				} else {
					r.push(`teasing your erect cock,`);
				}
				r.push(`you push ${him2} 允许你将自己插入 ${his2}`);
				if (milkTap.vagina === 0) {
					r.push(`virgin`);
				}
				r.push(`pussy. Getting comfortable, you reach around to ${his2} immense mammaries and begin kneading them in time to your thrusts. After some time, and several orgasms in both yourself and the sobbing cow, is ${slave.slaveName} bloated with enough milk.`);
				actX(milkTap, "vaginal");
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(milkTap, 40, 0, V.PC);
				}
			} else if (canDoAnal(milkTap)) {
				r.push(`Moving behind the restrained cow while`);
				if (V.PC.dick === 0) {
					r.push(`donning a strap-on,`);
				} else {
					r.push(`teasing your erect cock,`);
				}
				r.push(`you push ${him2} 允许你将自己插入 ${his2}`);
				if (milkTap.anus === 0) {
					r.push(`virgin`);
				}
				r.push(`rear. Getting comfortable, you reach around to ${his2} immense mammaries and begin kneading them in time to your thrusts. After some time, and several orgasms in both yourself and the sobbing cow, is ${slave.slaveName} bloated with enough milk.`);
				actX(milkTap, "anal");
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(milkTap, 40, 1, V.PC);
				}
			} else if (V.PC.dick !== 0 && milkTap.butt > 4) {
				r.push(`你移到被束缚的母牛身后，一边挑逗自己勃起的阴茎，一边向前挺进 ${him2} 向前，好让你的阴茎挤进 ${his2} huge butt cheeks. Getting comfortable, you reach around to ${his2} immense mammaries and begin kneading them in time to your thrusts. After some time, and several orgasms across the back of the sobbing cow, is ${slave.slaveName} bloated with enough milk.`);
			} else if (V.PC.dick !== 0 && !hasAnyLegs(milkTap)) {
				r.push(`Moving behind the restrained cow while teasing your erect cock, you find a severe lack of places to stick your dick. Sighing, you hoist ${his2} 戴着腰带的屁股抬向空中，好让自己能在 ${his2}`);
				if (milkTap.weight > 95) {
					r.push(`soft`);
				}
				r.push(`thighs. Getting comfortable, you reach around to ${his2} immense mammaries and begin kneading them in time to your thrusts. After some time, and several loads blown ${(milkTap.belly >= 1500) ? `喷洒在啜泣的母牛圆鼓鼓的腹部上` : ``}, is ${slave.slaveName} bloated with enough milk.`);
			} else {
				r.push(`由于没有可以插入的孔洞，你干脆伸手环抱住 ${milkTap.slaveName} and begin fondling and milking ${his2} luscious breasts. After some time, ${slave.slaveName} 终于胀到了你想要的尺寸。`);
			}
			r.push(`Standing and releasing ${him} from ${milkTap.slaveName}, 让你终于有机会看到 ${slave.slaveName}'s`);

			if (slave.inflation === 3) {
				r.push(`taut, round belly.`);
			} else if (slave.inflation === 2) {
				r.push(`rounded, jiggling belly.`);
			} else {
				r.push(`distended, sloshing belly.`);
			}
			r.push(`You just wish you could have enjoyed it a bit more, though forcing milk into the squirming slave was quite enjoyable. Both slaves <span class="mediumorchid">resent</span> what you made them do and <span class="gold">fear you</span> as a result.`);
			slave.devotion -= 5;
			slave.trust -= 5;
			milkTap.devotion -= 5;
			milkTap.trust -= 5;
			if (canDoVaginal(milkTap) && (milkTap.vagina === 0)) {
				r.push(`${milkTap.slaveName} <span class="mediumorchid">especially,</span> having just <span class="lime">lost ${his} virginity</span> to your inconvenience.`);
				milkTap.devotion -= 5;
				milkTap.vagina = 1;
			} else if (canDoAnal(milkTap) && (milkTap.anus === 0)) {
				r.push(`${milkTap.slaveName} <span class="mediumorchid">especially,</span> having just <span class="lime">lost ${his} anal virginity</span> to your inconvenience.`);
				milkTap.devotion -= 5;
				milkTap.anus = 1;
			}
		} else if (milkTap.devotion < -20) {
			r.push(`既然你的奶牛已被束缚，你命令更听话的 ${slave.slaveName} to enjoy ${himself} with ${milkTap.slaveName}'s的乳房。当${he}吸吮时，你可以'忍不住注意到那诱人的姿态 ${he} wiggles ${his} 后面。`);
			if (canDoVaginal(slave)) {
				if (V.PC.dick === 0) {
					r.push(`Donning a strap-on,`);
				} else {
					r.push(`Teasing your stiffening cock,`);
				}
				r.push(`you push ${him} deeper into the protesting ${milkTap.slaveName} and mount ${his}`);
				if (slave.vagina === 0) {
					r.push(`virgin`);
				}
				r.push(`pussy, doggy style. You wrap your arms around ${slave.slaveName}'s middle so you may feel ${his} stomach swell with milk.`);
				if (slave.inflation === 3) {
					r.push(`你多次高潮，同时感到 ${his} 肚子因乳汁慢慢变圆，变成一团颤动的肉，最终在你猥亵的手指下绷紧。`);
				} else if (slave.inflation === 2) {
					r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 乳房因乳汁而缓缓鼓胀，在你的揉捏之下最终变成一团颤巍巍的肉。`);
				} else {
					r.push(`You cum as you feel ${his} 乳房在你的揉捏之下因乳汁而缓缓鼓胀。`);
				}
				r.push(`只有当你把体重从那个蠕动的乳汁气球上移开时，才 ${he} allowed to pull ${himself} off of the <span class="mediumorchid">resentful ${milkTap.slaveName}</span> and catch ${his} 呼吸。`);
				if (slave.vagina === 0) {
					r.push(`${His} senses were so overwhelmed, ${he} didn't even notice you <span class="lime">broke in ${his} vagina.</span>`);
				}
				actX(slave, "vaginal");
			} else if (canDoAnal(slave)) {
				if (V.PC.dick === 0) {
					r.push(`Donning a strap-on,`);
				} else {
					r.push(`Teasing your stiffening cock,`);
				}
				r.push(`you push ${him} deeper into the protesting ${milkTap.slaveName} and mount ${his}`);
				if (slave.anus === 0) {
					r.push(`virgin`);
				}
				r.push(`asshole, doggy style. You wrap your arms around ${slave.slaveName}'s middle so you may feel ${his} stomach swell with milk.`);

				if (slave.inflation === 3) {
					r.push(`你多次高潮，同时感到 ${his} 肚子因乳汁慢慢变圆，变成一团颤动的肉，最终在你猥亵的手指下绷紧。`);
				} else if (slave.inflation === 2) {
					r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 乳房因乳汁而缓缓鼓胀，在你的揉捏之下最终变成一团颤巍巍的肉。`);
				} else {
					r.push(`You cum as you feel ${his} 乳房在你的揉捏之下因乳汁而缓缓鼓胀。`);
				}
				r.push(`只有当你把体重从那个蠕动的乳汁气球上移开时，才 ${he} allowed to pull ${himself} off of the <span class="mediumorchid">resentful ${milkTap.slaveName}</span> and catch ${his} 呼吸。`);
				if (slave.anus === 0) {
					r.push(`${His} senses were so overwhelmed, ${he} didn't even notice you <span class="lime">broke in ${his} 肛门。</span>`);
				}
				actX(slave, "anal");
			} else if (V.PC.dick !== 0 && slave.butt > 4) {
				r.push(`Teasing your stiffening cock, you push ${him} deeper into the protesting ${milkTap.slaveName} and squeeze your dick between ${his} huge butt cheeks. You wrap your arms around ${slave.slaveName}'s middle so you may feel ${his} 你抽送着，小腹因乳汁而胀起 ${his} 臀部。`);

				if (slave.inflation === 3) {
					r.push(`你多次高潮，同时感到 ${his} 肚子因乳汁慢慢变圆，变成一团颤动的肉，最终在你猥亵的手指下绷紧。`);
				} else if (slave.inflation === 2) {
					r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 乳房因乳汁而缓缓鼓胀，在你的揉捏之下最终变成一团颤巍巍的肉。`);
				} else {
					r.push(`You cum as you feel ${his} 乳房在你的揉捏之下因乳汁而缓缓鼓胀。`);
				}
				r.push(`只有当你把体重从那个蠕动的乳汁气球上移开时，才 ${he} allowed to pull ${himself} off of the <span class="mediumorchid">resentful ${milkTap.slaveName}</span> and catch ${his} 呼吸。`);
			} else if (V.PC.dick !== 0 && hasBothLegs(slave)) {
				r.push(`Teasing your stiffening cock, you find a severe lack of places to stick your dick. Sighing, you hoist ${his} belted ass into the air, push ${him} deeper into the protesting ${milkTap.slaveName} and squeeze your dick between ${his}`);
				if (slave.weight > 95) {
					r.push(`soft`);
				}
				r.push(`thighs. You wrap your arms around ${slave.slaveName}'s middle so you may feel ${his} 你抽送着，小腹因乳汁而胀起 ${his} 臀部。`);

				if (slave.inflation === 3) {
					r.push(`你多次高潮，同时感到 ${his} 肚子因乳汁慢慢变圆，变成一团颤动的肉，最终在你猥亵的手指下绷紧。`);
				} else if (slave.inflation === 2) {
					r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 乳房因乳汁而缓缓鼓胀，在你的揉捏之下最终变成一团颤巍巍的肉。`);
				} else {
					r.push(`You cum as you feel ${his} 乳房在你的揉捏之下因乳汁而缓缓鼓胀。`);
				}
				r.push(`只有当你把体重从那个蠕动的乳汁气球上移开时，才 ${he} allowed to pull ${himself} off of the <span class="mediumorchid">resentful ${milkTap.slaveName}</span> and catch ${his} 呼吸。`);
			} else {
				r.push(`由于没有可以插入的孔洞，你干脆伸手环抱住 ${him} and push ${him} deeper into the protesting ${milkTap.slaveName}. You bring a hand to ${slave.slaveName}'s middle so you may feel ${his} 小腹因乳汁而胀起，并引导着另一人来到你的`);

				if (V.PC.dick === 0) {
					r.push(`soaked pussy.`);
				} else {
					r.push(`stiff prick.`);
				}
				if (slave.inflation === 3) {
					r.push(`你多次高潮，同时感到 ${his} 肚子因乳汁慢慢变圆，变成一团颤动的肉，最终在你猥亵的手指下绷紧。`);
				} else if (slave.inflation === 2) {
					r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 乳房因乳汁而缓缓鼓胀，在你的揉捏之下最终变成一团颤巍巍的肉。`);
				} else {
					r.push(`You cum as you feel ${his} 乳房在你的揉捏之下因乳汁而缓缓鼓胀。`);
				}
				r.push(`只有当你把体重从那个蠕动的乳汁气球上移开时，才 ${he} allowed to pull ${himself} off of the <span class="mediumorchid">resentful ${milkTap.slaveName}</span> and catch ${his} 呼吸。`);
			}
			r.push(`${He} gives the shaking ${milkTap.slaveName} an apologetic look before taking a seat. The poor cow isn't used to this yet and <span class="gold">is terrified of your willingness</span> 从你的奴隶身上取走你想要的东西。`);
			milkTap.devotion -= 5;
			milkTap.trust -= 5;
			if (canDoVaginal(slave) && (slave.vagina === 0)) {
				slave.vagina = 1;
			} else if (canDoAnal(slave) && (slave.anus === 0)) {
				slave.anus = 1;
			}
		} else if ((milkTap.fetish === "boobs") && (milkTap.fetishStrength > 60) && (milkTap.devotion > 20) && (slave.devotion < -20)) {
			if (canDoVaginal(slave)) {
				r.push(`You position the restrained ${slave.slaveName} so that you can penetrate ${his}`);
				if (slave.vagina === 0) {
					r.push(`virgin`);
				}
				r.push(`pussy`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`while ${he} is forced to drink from ${milkTap.slaveName}'s乳房。每一次将阴茎插入扭动的奴隶体内，你都把${him}推入呻吟的${milkTap.slaveName}口中，迫使更多的乳汁流下${his}的喉咙。你用一只手臂环住${slave.slaveName}'s middle so you may feel ${his} 肚子里胀满了奶水，把另一只手放到 ${milkTap.slaveName}'空闲的乳头上，清楚知道有多少 ${he} loves having it groped.`);

				if (slave.inflation === 3) {
					r.push(`你多次高潮，同时感到 ${his} 肚子随着奶水慢慢鼓起，化作一团颤动的肉，最后在你亵玩的手指下绷得紧绷`);
				} else if (slave.inflation === 2) {
					r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 肚子因乳汁而慢慢变圆，最终在你的揉弄下化成一团颤动的肉`);
				} else {
					r.push(`You cum as you feel ${his} 在你的揉弄下，肚子因乳汁而慢慢变圆`);
				}
				r.push(`and ${milkTap.slaveName} even more. ${He2} is semi-conscious, drooling in <span class="hotpink">pleasure and satisfaction,</span> 等你放开那胀满的 ${slave.slaveName} from ${his} harness. Patting ${his2} well milked breasts, you know ${he2}'很快就会从中出来，急切地乞求你再挤一次奶。 ${slave.slaveName}, on the other hand, is regarding ${his} swollen stomach <span class="mediumorchid">with disgust</span> and <span class="gold">fear</span> of your power over ${him}.`);
				if (slave.anus === 0) {
					r.push(`${He} <span class="mediumorchid">hates you so much more</span> that you <span class="lime">broke in ${his} virgin vagina.</span>`);
				}
				actX(slave, "vaginal");
			} else if (canDoAnal(slave)) {
				r.push(`You position the restrained ${slave.slaveName} so that you can penetrate ${his}`);
				if (slave.anus === 0) {
					r.push(`virgin`);
				}
				r.push(`ass`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`while ${he} is forced to drink from ${milkTap.slaveName}'s乳房。每一次将阴茎插入扭动的奴隶体内，你都把${him}推入呻吟的${milkTap.slaveName}口中，迫使更多的乳汁流下${his}的喉咙。你用一只手臂环住${slave.slaveName}'s middle so you may feel ${his} 肚子里胀满了奶水，把另一只手放到 ${milkTap.slaveName}'空闲的乳头上，清楚知道有多少 ${he} loves having it groped.`);

				if (slave.inflation === 3) {
					r.push(`你多次高潮，同时感到 ${his} 肚子随着奶水慢慢鼓起，化作一团颤动的肉，最后在你亵玩的手指下绷得紧绷`);
				} else if (slave.inflation === 2) {
					r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 肚子因乳汁而慢慢变圆，最终在你的揉弄下化成一团颤动的肉`);
				} else {
					r.push(`You cum as you feel ${his} 在你的揉弄下，肚子因乳汁而慢慢变圆`);
				}
				r.push(`and ${milkTap.slaveName} even more. ${He2} is semi-conscious, drooling in <span class="hotpink">pleasure and satisfaction,</span> 等你放开那胀满的 ${slave.slaveName} from ${his} harness. Patting ${his2} well milked breasts, you know ${he2}'很快就会从中出来，急切地乞求你再挤一次奶。 ${slave.slaveName}, on the other hand, is regarding ${his} swollen stomach <span class="mediumorchid">with disgust</span> and <span class="gold">fear</span> of your power over ${him}.`);
				if (slave.anus === 0) {
					r.push(`${He} <span class="mediumorchid">hates you so much more</span> that you <span class="lime">broke in ${his} virgin anus.</span>`);
				}
				actX(slave, "anal");
			} else if (V.PC.dick !== 0 && slave.butt > 4) {
				r.push(`You position the restrained ${slave.slaveName} 这样你就能把你的鸡巴在……之间摩擦 ${his} huge butt cheeks while ${he} is forced to drink from ${milkTap.slaveName}'的乳房。每一次对扭动的奴隶的冲刺，你都把${him}推入${milkTap.slaveName}的呻吟中，迫使更多的乳汁流进${his}的喉咙。你用一只手臂环绕着${slave.slaveName}'s middle so you may feel ${his} 肚子里胀满了奶水，把另一只手放到 ${milkTap.slaveName}'空闲的乳头上，清楚知道有多少 ${he} loves having it groped.`);

				if (slave.inflation === 3) {
					r.push(`你多次高潮，同时感到 ${his} 肚子随着奶水慢慢鼓起，化作一团颤动的肉，最后在你亵玩的手指下绷得紧绷`);
				} else if (slave.inflation === 2) {
					r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 肚子因乳汁而慢慢变圆，最终在你的揉弄下化成一团颤动的肉`);
				} else {
					r.push(`You cum as you feel ${his} 在你的揉弄下，肚子因乳汁而慢慢变圆`);
				}
				r.push(`and ${milkTap.slaveName} even more. ${He2} is semi-conscious, drooling in <span class="hotpink">pleasure and satisfaction,</span> 等你放开那胀满的 ${slave.slaveName} from ${his} harness. Patting ${his2} well milked breasts, you know ${he}'很快就会从中出来，急切地乞求你再挤一次奶。 ${slave.slaveName}, on the other hand, is regarding ${his} swollen stomach, and cum soaked back, <span class="mediumorchid">with disgust</span> and <span class="gold">fear</span> of your power over ${him}.`);
			} else if (V.PC.dick !== 0 && hasBothLegs(slave)) {
				r.push(`You position the restrained ${slave.slaveName} so that you can fuck ${his}`);
				if (slave.weight > 95) {
					r.push(`soft`);
				}
				r.push(`大腿，因为实在没有更好的选择，同时 ${he} is forced to drink from ${milkTap.slaveName}'的乳房。每一次对扭动的奴隶的冲刺，你都把${him}推入${milkTap.slaveName}的呻吟中，迫使更多的乳汁流进${his}的喉咙。你用一只手臂环绕着${slave.slaveName}'s middle so you may feel ${his} 肚子里胀满了奶水，把另一只手放到 ${milkTap.slaveName}'空闲的乳头上，清楚知道有多少 ${he} loves having it groped.`);

				if (slave.inflation === 3) {
					r.push(`你多次高潮，同时感到 ${his} 肚子随着奶水慢慢鼓起，化作一团颤动的肉，最后在你亵玩的手指下绷得紧绷`);
				} else if (slave.inflation === 2) {
					r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 肚子因乳汁而慢慢变圆，最终在你的揉弄下化成一团颤动的肉`);
				} else {
					r.push(`You cum as you feel ${his} 在你的揉弄下，肚子因乳汁而慢慢变圆`);
				}
				r.push(`and ${milkTap.slaveName} even more. ${He2} is semi-conscious, drooling in <span class="hotpink">pleasure and satisfaction,</span> 等你放开那胀满的 ${slave.slaveName} from ${his} harness. Patting ${his2} well milked breasts, you know ${he2}'很快就会从中出来，急切地乞求你再挤一次奶。 ${slave.slaveName}, on the other hand, is regarding ${his} swollen, cum-covered stomach <span class="mediumorchid">with disgust</span> and <span class="gold">fear</span> of your power over ${him}.`);
			} else {
				r.push(`You position the restrained ${slave.slaveName} so that you can rub your`);
				if (V.PC.dick === 0) {
					r.push(`clit`);
				} else {
					r.push(`dick`);
				}
				r.push(`against ${him} while ${he} is forced to drink from ${milkTap.slaveName}'s breasts, since ${he} lacks any better way to please you while you lavish attention on your eager cow. With every thrust against the squirming slave, you push ${him} into the moaning ${milkTap.slaveName}, forcing even more milk down ${his} throat. You wrap an arm around ${slave.slaveName}'s middle so you may feel ${his} 肚子里胀满了奶水，把另一只手放到 ${milkTap.slaveName}'空闲的乳头上，清楚知道有多少 ${he} loves having it groped.`);

				if (slave.inflation === 3) {
					r.push(`你多次高潮，同时感到 ${his} 肚子随着奶水慢慢鼓起，化作一团颤动的肉，最后在你亵玩的手指下绷得紧绷`);
				} else if (slave.inflation === 2) {
					r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 肚子因乳汁而慢慢变圆，最终在你的揉弄下化成一团颤动的肉`);
				} else {
					r.push(`You cum as you feel ${his} 在你的揉弄下，肚子因乳汁而慢慢变圆`);
				}
				r.push(`and ${milkTap.slaveName} even more. ${He2} is semi-conscious, drooling in <span class="hotpink">pleasure and satisfaction,</span> 等你放开那胀满的 ${slave.slaveName} from ${his} harness. Patting ${his2} well milked breasts, you know ${he2}'很快就会从中出来，急切地乞求你再挤一次奶。 ${slave.slaveName}, on the other hand, is regarding ${his} swollen stomach <span class="mediumorchid">with disgust</span> and <span class="gold">fear</span> of your power over ${him}.`);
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
				r.push(`你命令 ${slave.slaveName} to lift ${his} ass so you can penetrate ${his}`);
				if (slave.vagina === 0) {
					r.push(`virgin`);
				}
				r.push(`pussy`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`while ${he} drinks from ${milkTap.slaveName}'s breasts. With every thrust into the squirming slave, you push ${him} into the docile ${milkTap.slaveName}, forcing even more milk down ${his} 喉咙。`);
				actX(slave, "vaginal");
			} else if (canDoAnal(slave)) {
				r.push(`你命令 ${slave.slaveName} to lift ${his} ass so you can penetrate ${his}`);
				if (slave.anus === 0) {
					r.push(`virgin`);
				}
				r.push(`ass`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`while ${he} drinks from ${milkTap.slaveName}'s breasts. With every thrust into the squirming slave, you push ${him} into the docile ${milkTap.slaveName}, forcing even more milk down ${his} 喉咙。`);
				actX(slave, "anal");
			} else if (V.PC.dick !== 0 && slave.butt > 4) {
				r.push(`你命令 ${slave.slaveName} to lift ${his} 臀部，好让你的阴茎在两者之间摩擦 ${his} huge butt cheeks while ${he} drinks from ${milkTap.slaveName}'s breasts. With every thrust against the squirming slave, you push ${him} into the docile ${milkTap.slaveName}, forcing even more milk down ${his} 喉咙。`);
			} else if (V.PC.dick !== 0 && hasBothLegs(slave)) {
				r.push(`你命令 ${slave.slaveName} to lift ${his} ass so you can fuck ${his}`);
				if (slave.weight > 95) {
					r.push(`soft`);
				}
				r.push(`大腿，因为实在没有更好的选择，同时 ${he} drinks from ${milkTap.slaveName}'s breasts. With every thrust against the squirming slave, you push ${him} into the docile ${milkTap.slaveName}, forcing even more milk down ${his} 喉咙。`);
			} else {
				r.push(`你命令 ${slave.slaveName} to position ${himself} so you can rub your`);
				if (V.PC.dick === 0) {
					r.push(`clit`);
				} else {
					r.push(`dick`);
				}
				r.push(`against ${him} while ${he} drinks from ${milkTap.slaveName}'s breasts, since ${he} lacks any better way to please you while you lavish praise on your obedient cow. With every thrust against the squirming slave, you push ${him} into the docile ${milkTap.slaveName}, forcing even more milk down ${his} 喉咙。`);
			}
			r.push(`你用手臂环住 ${slave.slaveName}'s middle so you may feel ${his} 肚子里胀满了奶水，把另一只手放到 ${milkTap.slaveName}'空闲的乳头上，清楚知道有多少 ${he2} loves having it groped.`);

			if (slave.inflation === 3) {
				r.push(`你多次高潮，同时感到 ${his} 肚子因乳汁慢慢变圆，变成一团颤动的肉，最终在你猥亵的手指下绷紧。`);
			} else if (slave.inflation === 2) {
				r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 乳房因乳汁而缓缓鼓胀，在你的揉捏之下最终变成一团颤巍巍的肉。`);
			} else {
				r.push(`You cum as you feel ${his} 乳房在你的揉捏之下因乳汁而缓缓鼓胀。`);
			}
			r.push(`When you release ${him} from under your weight, ${he} drops to the ground panting. Neither slave seems to have enjoyed it, instead opting to just get it over with, though ${milkTap.slaveName} makes sure to thank ${slave.slaveName} for lightening ${his2} milky breasts.`);
			if (canDoVaginal(slave) && (slave.vagina === 0)) {
				slave.vagina = 1;
			} else if (canDoAnal(slave) && (slave.anus === 0)) {
				slave.anus = 1;
			}
		} else if ((slave.devotion <= 50) || (milkTap.devotion <= 50)) {
			if (canDoVaginal(slave)) {
				r.push(`你命令 ${slave.slaveName} to lift ${his} ass so you can penetrate ${his}`);
				if (slave.vagina === 0) {
					r.push(`virgin`);
				}
				r.push(`pussy`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`while ${he} drinks from ${milkTap.slaveName}'的乳房。 ${He} submissively obeys. With every thrust into the moaning slave, you push ${him} into the smiling ${milkTap.slaveName}, forcing even more milk down ${his} 喉咙。`);
				actX(slave, "vaginal");
			} else if (canDoAnal(slave)) {
				r.push(`你命令 ${slave.slaveName} to lift ${his} ass so you can penetrate ${his}`);
				if (slave.anus === 0) {
					r.push(`virgin`);
				}
				r.push(`ass`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`while ${he} drinks from ${milkTap.slaveName}'的乳房。 ${He} submissively obeys. With every thrust into the moaning slave, you push ${him} into the smiling ${milkTap.slaveName}, forcing even more milk down ${his} 喉咙。`);
				actX(slave, "anal");
			} else if (V.PC.dick !== 0 && slave.butt > 4) {
				r.push(`你命令 ${slave.slaveName} to lift ${his} 臀部，好让你的阴茎在两者之间摩擦 ${his} huge butt cheeks while ${he} drinks from ${milkTap.slaveName}'的乳房。 ${He} submissively obeys. With every thrust against the chaste slave, you push ${him} into the smiling ${milkTap.slaveName}, forcing even more milk down ${his} 喉咙。`);
			} else if (V.PC.dick !== 0 && hasBothLegs(slave)) {
				r.push(`你命令 ${slave.slaveName} to lift ${his} ass so you can fuck ${his}`);
				if (slave.weight > 95) {
					r.push(`soft`);
				}
				r.push(`大腿，因为实在没有更好的选择，同时 ${he} drinks from ${milkTap.slaveName}'的乳房。 ${He} submissively obeys. With every thrust against the chaste slave, you push ${him} into the smiling ${milkTap.slaveName}, forcing even more milk down ${his} 喉咙。`);
			} else {
				r.push(`你命令 ${slave.slaveName} to position ${himself} so you can rub your`);
				if (V.PC.dick === 0) {
					r.push(`clit`);
				} else {
					r.push(`dick`);
				}
				r.push(`against ${him} while ${he} drinks from ${milkTap.slaveName}'s breasts, since ${he} lacks any better way to please you while you lavish attention on your happy cow. With every thrust against the squirming slave, you push ${him} into the smiling ${milkTap.slaveName}, forcing even more milk down ${his} 喉咙。`);
			}
			r.push(`你用手臂环住 ${slave.slaveName}'的腹部，这样你便能感觉到 ${his} 的肚子因乳汁而鼓胀，并把另一只手放到 ${milkTap.slaveName}'空闲的乳头上，清楚知道有多少 ${he2} gets backed up.`);

			if (slave.inflation === 3) {
				r.push(`你多次高潮，同时感到 ${his} 肚子因乳汁慢慢变圆，变成一团颤动的肉，最终在你猥亵的手指下绷紧。`);
			} else if (slave.inflation === 2) {
				r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 乳房因乳汁而缓缓鼓胀，在你的揉捏之下最终变成一团颤巍巍的肉。`);
			} else {
				r.push(`You cum as you feel ${his} 乳房在你的揉捏之下因乳汁而缓缓鼓胀。`);
			}
			r.push(`When you release ${him} from under your weight, ${he} drops to the ground panting. Both slaves enjoyed their union, though ${milkTap.slaveName} even more so thanks to ${his2} lighter breasts.`);
			if (canDoVaginal(slave) && (slave.vagina === 0)) {
				r.push(`${slave.slaveName}`);
				r.push(`feels <span class="hotpink">closer to you</span> after losing ${his} virginity to you.`);
				slave.vagina = 1;
				slave.devotion += 2;
			} else if (canDoAnal(slave) && (slave.anus === 0)) {
				r.push(`${slave.slaveName}`);
				r.push(`feels <span class="hotpink">closer to you</span> after losing ${his} anal virginity to you.`);
				slave.anus = 1;
				slave.devotion += 2;
			}
		} else {
			r.push(`${slave.slaveName}`);
			r.push(`eagerly lifts ${his} ass and jiggles it seductively as ${he} 从呻吟的奶牛身上吮吸着乳汁。`);
			if (canDoVaginal(slave)) {
				r.push(`你认得那个信号，于是整根没入`);
				if (slave.vagina === 0) {
					r.push(`virgin`);
				}
				r.push(`pussy`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`and begin fucking ${him} against ${milkTap.slaveName}'s tits. With every thrust into the moaning slave, you push ${him} into the grinning ${milkTap.slaveName}, forcing even more milk down ${his} 喉咙。`);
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
				r.push(`and begin fucking ${him} against ${milkTap.slaveName}'s tits. With every thrust into the moaning slave, you push ${him} into the grinning ${milkTap.slaveName}, forcing even more milk down ${his} 喉咙。`);
				actX(slave, "anal");
			} else if (V.PC.dick !== 0 && slave.butt > 4) {
				r.push(`You know that signal, but ${he} isn'不允许被穿透，所以你只能把你的鸡鸡插进${his}巨大的屁股之间，fuck${him}对着${milkTap.slaveName}'s tits. With every thrust against the moaning slave, you push ${him} into the grinning ${milkTap.slaveName}, forcing even more milk down ${his} 喉咙。`);
			} else if (V.PC.dick !== 0 && hasBothLegs(slave)) {
				r.push(`You know that signal, but ${he} 不允许被插入，所以你只好把肉棒塞进 ${his}`);
				if (slave.weight > 95) {
					r.push(`soft`);
				}
				r.push(`大腿之间，实在没有别的选择，然后操 ${him} against ${milkTap.slaveName}'s tits. With every thrust against the moaning slave, you push ${him} into the grinning ${milkTap.slaveName}, forcing even more milk down ${his} 喉咙。`);
			} else {
				r.push(`You know that signal, but ${he} 不允许被操，所以你调整姿势 ${him} so you can rub your`);
				if (V.PC.dick === 0) {
					r.push(`clit`);
				} else {
					r.push(`dick`);
				}
				r.push(`against ${him} while ${he} drinks from ${milkTap.slaveName}'s tits. With every thrust against the moaning slave, you push ${him} into the grinning ${milkTap.slaveName}, forcing even more milk down ${his} 喉咙。`);
			}
			r.push(`你用手臂环住 ${slave.slaveName}'的腹部，这样你便能感觉到 ${his} 的肚子因乳汁而鼓胀，并把另一只手放到 ${milkTap.slaveName}'s free nipple to prevent ${him2} from feeling left out.`);

			if (slave.inflation === 3) {
				r.push(`你多次高潮，同时感到 ${his} 肚子因乳汁慢慢变圆，变成一团颤动的肉，最终在你猥亵的手指下绷紧。`);
			} else if (slave.inflation === 2) {
				r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 乳房因乳汁而缓缓鼓胀，在你的揉捏之下最终变成一团颤巍巍的肉。`);
			} else {
				r.push(`You cum as you feel ${his} 乳房在你的揉捏之下因乳汁而缓缓鼓胀。`);
			}
			r.push(`When you release ${him} from under your weight, ${he} drops to the ground panting from ${his} meal`);
			if (canDoVaginal(slave) || canDoAnal(slave)) {
				r.push(`而从你深入带来的快感中 ${him}`);
			}
			r.push(r.pop() + `.`);
			r.push(`两个奴隶 <span class="hotpink">loved the attention,</span> though ${milkTap.slaveName} even more so thanks to ${his2} lighter breasts.`);
			slave.devotion += 4;
			milkTap.devotion += 4;
			if (canDoVaginal(slave) && (slave.vagina === 0)) {
				r.push(`${slave.slaveName}`);
				r.push(`因体内不断增长的压力而获得了相当强烈的释放 ${him}, <span class="hotpink">cementing</span> ${his} <span class="lime">first fucking</span> as something special.`);
				slave.devotion += 4;
				slave.vagina = 1;
			} else if (canDoAnal(slave) && (slave.anus === 0)) {
				r.push(`${slave.slaveName}`);
				r.push(`因体内不断增长的压力而获得了相当强烈的释放 ${him}, <span class="hotpink">cementing</span> ${his} <span class="lime">first anal</span> as something special.`);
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

		r.push(`第一步必要措施是准备好精液奴隶并 ${his} cock and balls.`);

		if (milkTap.fuckdoll > 0) {
			r.push(`这简单得可笑，因为你可以完全控制如何 ${milkTap.slaveName} is posed.`);
		} else if (milkTap.fetish === Fetish.MINDBROKEN) {
			r.push(`This is very easy, as ${milkTap.slaveName} blankly follows your every will. Combined with ${his2} 缓解体内不断累积的压力的本能 ${his2} loins, ${he2} is simple to position.`);
		} else if (milkTap.rivalryTarget === slave.ID) {
			r.push(`This is rather easy, as ${milkTap.slaveName} wants to`);
			if (canSee(milkTap)) {
				r.push(`see`);
			} else {
				r.push(`feel`);
			}
			r.push(`${he} 被迫咽下 ${his2} 的大量浓精，${slave.slaveName} 的肚子痛苦地鼓胀起来。`);
		} else if (milkTap.relationshipTarget === slave.ID) {
			r.push(`This is rather easy, as ${milkTap.slaveName}`);
			if (milkTap.relationship === 1) {
				r.push(`${his2} 一直想让 ${his2} 的朋友吸吮 ${his2} 的肉棒。`);
			} else if (milkTap.relationship === 2) {
				r.push(`一直想让 ${his2} 最好的朋友吸吮 ${his2} 的阴茎。`);
			} else if (milkTap.relationship === 3) {
				r.push(`喜欢让 ${his2} 炮友吸吮 ${his2} 的阴茎。`);
			} else if (milkTap.relationship === 4) {
				r.push(`loves getting ${his2} dick sucked by ${his2} 情人，这种情况通常是由于 ${his2} overproduction.`);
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
				r.push(`This is easy enough, as ${milkTap.slaveName} 相当喜欢双胞胎乱伦这个概念。`);
			} else {
				r.push(`这有些艰难，因为${milkTap.slaveName}对于与${his2}如此亲密感到不适。`);
				if (milkTap.energy >= 95) {
					r.push(`${relative2}, 不过作为一个性瘾女人，想到有人长得如此像 ${him2} is a major turn on.`);
				} else {
					r.push(`${relative2}，但${he2}实在无法抱怨${his2}胀满的睾丸被清空。`);
				}
			}
		} else if (areSisters(slave, milkTap) === 2) {
			if (incestGive) {
				r.push(`This is easy enough, as ${milkTap.slaveName} 非常渴望与 ${his2} ${relative2}.`);
			} else {
				r.push(`这有些艰难，因为${milkTap.slaveName}对于与${his2} ${relative2}如此亲密感到不适，但${he2}实在无法抱怨${his2}胀满的睾丸被清空。`);
			}
		} else if (areSisters(slave, milkTap) === 3) {
			if (incestGive) {
				r.push(`This is easy enough, as ${milkTap.slaveName} 非常渴望与 ${his2} ${relative2}.`);
			} else {
				r.push(`这有些艰难，因为${milkTap.slaveName}对于与${his2} ${relative2}如此亲密感到不适，但${he2}实在无法抱怨${his2}胀满的睾丸被清空。`);
			}
		} else if ((milkTap.fetish === "cumslut") && (milkTap.fetishKnown === 1) && (milkTap.fetishStrength > 60) && (milkTap.devotion >= -20)) {
			r.push(`This is very easy, since ${milkTap.slaveName} loves blasting loads whenever ${he2} 能够，而这只是额外的奖励，对 ${him2} that ${he2} 在这个过程中得到了口交。`);
		} else if (milkTap.energy > 95) {
			r.push(`This is very easy, since ${milkTap.slaveName} is so sexually charged ${he2} 一想到要得到就几乎满溢出来 ${his2} dick sucked.`);
		} else if (milkTap.devotion > 50) {
			r.push(`自从 ${milkTap.slaveName} is devoted to you, ${he2}'允许任何你想要的人来吸吮 ${his2} 鸡巴。`);
		} else if (milkTap.devotion > 20) {
			r.push(`自从 ${milkTap.slaveName} is obedient, ${he2} appreciates being allowed to have ${his2} dick sucked.`);
		} else if (milkTap.devotion >= -20) {
			r.push(`自从 ${milkTap.slaveName} does not resist your will, ${he2} should comply reasonably well. If anything, ${he2}'……至少会感激这份快感与解脱。`);
		} else {
			r.push(`自从 ${milkTap.slaveName} 不太可能自愿服从，你只需将其束缚住 ${him2} with ${his2} dick exposed and ready to be sucked. To get ${him2} going,`);
			if (canDoAnal(milkTap) && milkTap.prostate > 0) {
				r.push(`you circle around behind ${him2},`);
				if (V.PC.dick === 0) {
					r.push(`while donning a strap-on,`);
				} else {
					r.push(`teasing your erect cock,`);
				}
				r.push(`and force ${him2} 允许你将自己插入 ${his}`);
				if (milkTap.anus === 0) {
					r.push(`virgin`);
				}
				r.push(`rear. After a quick and brutal bit of prostrate stimulation, you finish and remove yourself from ${him2}. Before ${he2} has a chance to reclench ${his2} 肛门，你便用电击刺激器插进去代替自己。`);
			} else {
				r.push(`你把若干振动器固定在 ${his2} 过大的球上，并将它们开到最大功率，搅动着 ${his2} overzealous cum factories.`);
			}
			r.push(`${He2} cries in <span class="mediumorchid">disgust</span> and <span class="gold">fear</span> as ${his2} 阴茎因这感觉而抽搐，乞求着不受欢迎的释放。`);
			milkTap.devotion -= 5;
			milkTap.trust -= 5;
			if (canDoAnal(milkTap)) {
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(milkTap, 40, 1, V.PC);
				}
				if (milkTap.anus === 0) {
					r.push(`${milkTap.slaveName} feels <span class="mediumorchid">especially violated</span> having just <span class="lime">lost ${his} anal virginity</span> in such a manner.`);
					milkTap.devotion -= 5;
					milkTap.anus = 1;
				}
				actX(milkTap, "anal");
			}
		}

		App.Events.addNode(el, r, "p");
		r = [];

		r.push(`Next, you see to ${slave.slaveName}.`);

		if (isAmputee(slave)) {
			r.push(`你把没有四肢的${girl}脸朝前按向${milkTap.slaveName}的阴茎。`);
		} else if (tooBigBreasts(slave)) {
			r.push(`你安排好了${him}，让${his}用巨乳把${him}的脸压到${milkTap.slaveName}的阴茎上。`);
		} else if (milkTap.fuckdoll > 0) {
			r.push(`${He} hesitantly brings ${his} 嘴凑向它那顶端沾着前液的鸡巴，不确定是否要为一个人偶口交。`);
		} else if (slave.rivalryTarget === milkTap.ID) {
			r.push(`了解${his}与${milkTap.slaveName}的关系后，你觉得最好束缚住${him}，并把${him}固定在${milkTap.slaveName}急切的阴茎上，让${he}别无选择，只能吸吮${his}直至释放。`);
		} else if (slave.relationshipTarget === milkTap.ID) {
			r.push(`This is rather easy, as ${slave.slaveName}`);
			if (slave.relationship === 1) {
				r.push(`当${he}靠近${his}朋友的阴茎时，舔了舔${his}的嘴唇。`);
			} else if (slave.relationship === 2) {
				r.push(`当${he}靠近${his}最好朋友的阴茎时，急切地舔了舔${his}的嘴唇。`);
			} else if (slave.relationship === 3) {
				r.push(`licks ${his} lips and smiles as ${he} approaches ${his} 炮友的鸡巴，深知如何 ${his2}`);
				if (canTaste(slave)) {
					r.push(`cum tastes.`);
				} else {
					r.push(`body feels.`);
				}
			} else if (slave.relationship === 4) {
				r.push(`当${he}靠近${his}爱人的阴茎时，舔了舔${his}的嘴唇并微笑起来。这不会是${he}第一次吸吮${his2}的阴茎、吞下${his2}巨量的精液。`);
			} else if (slave.relationship === 5) {
				r.push(`licks ${his} lips and smiles as ${he} approaches ${his} ${wife2}'s cock. This won'不会是${he}第一次's sucked ${his2} dick and swallowed ${his2} huge loads.`);
			}
		} else if (slave.mother === milkTap.ID) {
			r.push(`${He}`);
			if (incestTake) {
				r.push(`eagerly wraps ${his} lips around`);
			} else {
				r.push(`awkwardly brings ${his} lips to`);
			}
			r.push(`${his} mother's cock.`);
		} else if (slave.father === milkTap.ID) {
			r.push(`${He}`);
			if (incestTake) {
				r.push(`eagerly wraps ${his} lips around`);
			} else {
				r.push(`awkwardly brings ${his} lips to`);
			}
			r.push(`daddy's cock.`);
		} else if (milkTap.mother === slave.ID) {
			r.push(`${He}`);
			if (incestTake) {
				r.push(`eagerly wraps ${his} lips around`);
			} else {
				r.push(`awkwardly brings ${his} lips to`);
			}
			r.push(`${his} ${relative}'s 的鸡巴。`);
		} else if (milkTap.father === slave.ID) {
			r.push(`${He}`);
			if (incestTake) {
				r.push(`eagerly wraps ${his} lips around`);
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
				r.push(`eagerly wraps ${his} lips around`);
			} else {
				r.push(`hesitatingly lowers ${himself} to`);
			}
			r.push(`${his} ${relative}'s 的鸡巴。`);
		} else if (areSisters(slave, milkTap) === 3) {
			r.push(`${He}`);
			if (incestTake) {
				r.push(`eagerly wraps ${his} lips around`);
			} else {
				r.push(`hesitatingly lowers ${himself} to`);
			}
			r.push(`${his} ${relative}'s 的鸡巴。`);
		} else if ((slave.fetish === "cumslut") && (slave.fetishKnown === 1) && (slave.fetishStrength > 60) && (slave.devotion >= -20)) {
			r.push(`${He} can't wait to wrap ${his} lips around ${milkTap.slaveName}'s 阴茎，精液让它鼓胀起来，所以 ${he} 急切地靠近等待着的肉棒。`);
		} else if ((slave.fetish === Fetish.SUBMISSIVE) && (slave.fetishStrength > 60) && (slave.fetishKnown === 1)) {
			r.push(`${He} 习惯于服从你，但天性顺从 ${he} doesn't have much trouble submitting to ${milkTap.slaveName} instead.`);
		} else if (slave.devotion < -20) {
			r.push(`${He} tries to refuse, so you tie ${him} up, force a mouth spreader into ${him}, and position ${him} for ${milkTap.slaveName} to thrust into.`);
		} else if (slave.devotion <= 20) {
			r.push(`${He} obeys your orders reluctantly, drawing near ${milkTap.slaveName}'s cock despite ${his} 对即将涌入的精液量明显犹豫 ${him}.`);
		} else if (slave.devotion <= 50) {
			r.push(`${He} obeys your orders, drawing near ${milkTap.slaveName}'s cock despite ${his} 想到要被精液填满，微微迟疑。`);
		} else {
			r.push(`${He} 欣然服从你的命令，急切地`);
			if (canTaste(slave)) {
				r.push(`tasting`);
			} else {
				r.push(`licking up`);
			}
			r.push(`${milkTap.slaveName}'在${his}双唇包住${milkTap.slaveName}之前，已渗出前列腺液'的鸡巴，热烈地吮吸着。`);
		}

		App.Events.addNode(el, r, "p");
		r = [];

		if (slave.preg > 3 && slave.pregKnown === 0 && slave.inflation > 1) {
			r.push(`显而易见，⟦0⟧出了什么问题 ${slave.slaveName} as ${he} struggles to down ${his} thick meal. Before ${his} 健康可能会进一步受到影响，你拉扯 ${him} into a medical exam. While most of the tests come back normal, one in particular catches your eye; <span class="lime">${he} is pregnant${(slave.preg > 10) ? ` 而且意外地已经很后期了` : ``}.</span> ${He} 不过应该还能再容纳至少两升精液。`);
			deflate(slave);
			discoverPregnancy(slave, true);
			pregDiscovery = 1;
		} else if (milkTap.fuckdoll > 0) {
			r.push(`轻微的呻吟声从性爱玩偶那里传来， ${slave.slaveName} sucks ${his2} dick. You enjoy the show, specifically the sight of ${slave.slaveName}'s belly steadily growing larger until`);

			if (slave.inflation === 3) {
				r.push(`${his} belly is round and taut, making ${him} look pregnant. ${He} pops off ${his2} cock and settles into ${his2} 睾丸，短暂休息一下，一边打着嗝`);
				if (hasAnyArms(slave)) {
					r.push(`and rubbing ${his} gurgling stomach`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着精液晃动、荡漾。 ${He} pops off ${his2} cock and settles into ${his2} 睾丸，短暂休息一下，一边打着嗝`);
				if (hasAnyArms(slave)) {
					r.push(`并挑逗${his}那晃动、咕噜作响的肚子`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 腹部鼓起，里面满是晃荡的精液。 ${He} pops off ${his2} cock and settles into ${his2} 睾丸，短暂休息一下，一边打着嗝`);
				if (hasAnyArms(slave)) {
					r.push(`and teasing ${his} gurgling stomach`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (milkTap.rivalryTarget === slave.ID) {
			r.push(`${milkTap.slaveName} grins as ${his2} 对手被迫吞下一股股精液，直到 ${his} belly is`);
			if (slave.inflation === 3) {
				r.push(`nearly bursting with cum. ${slave.slaveName} struggles against ${his} bindings until the pressure building in ${him} overwhelms ${him}, causing ${him} to pass out with ${milkTap.slaveName}'s ejaculating cock still stuck in ${him}. 你迅速取出 ${him} from it, making sure ${he} gets roused from ${his} 最后一发精液直接射在脸上，令其陷入恍惚。`);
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
				r.push(`${milkTap.slaveName} moans as ${his2} friend energetically sucks ${his2} dick. You enjoy the show, specifically the sight of ${slave.slaveName}'的肚子随着每次高潮稳步变大，直到`);

				if (slave.inflation === 3) {
					r.push(`${his} belly is round and taut, making ${him} look pregnant. ${He} pops off ${his} 朋友的鸡巴，面对着微笑着的坐下 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`and rubbing ${his} gurgling stomach`);
					}
				} else if (slave.inflation === 2) {
					r.push(`${his} 肚子圆滚滚的，随着精液晃动、荡漾。 ${He} pops off ${his} 朋友的鸡巴，面对着微笑着的坐下 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`并挑逗${his}那晃动、咕噜作响的肚子`);
					}
				} else if (slave.inflation === 1) {
					r.push(`${his} 腹部鼓起，里面满是晃荡的精液。 ${He} pops off ${his} 朋友的鸡巴，面对着微笑着的坐下 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`and teasing ${his} gurgling stomach`);
					}
				}
				r.push(r.pop() + `.`);
			} else if (milkTap.relationship === 2) {
				r.push(`${milkTap.slaveName} moans as ${his2} best friend energetically sucks ${his2} dick. You enjoy the show, specifically the sight of ${slave.slaveName}'的肚子随着每次高潮稳步变大，直到`);

				if (slave.inflation === 3) {
					r.push(`${his} belly is round and taut, making ${him} look pregnant. ${He} pops off ${his} 最好朋友的鸡巴，面对着微笑着的坐下 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`and rubbing ${his} gurgling stomach`);
					}
				} else if (slave.inflation === 2) {
					r.push(`${his} 肚子圆滚滚的，随着精液晃动、荡漾。 ${He} pops off ${his} 最好朋友的鸡巴，面对着微笑着的坐下 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`并挑逗${his}那晃动、咕噜作响的肚子`);
					}
				} else if (slave.inflation === 1) {
					r.push(`${his} 腹部鼓起，里面满是晃荡的精液。 ${He} pops off ${his} 最好朋友的鸡巴，面对着微笑着的坐下 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`and teasing ${his} gurgling stomach`);
					}
				}
				r.push(r.pop() + `.`);
			} else if (milkTap.relationship === 3) {
				r.push(`${milkTap.slaveName} moans lewdly as ${his2} friend with benefits energetically sucks ${his2} dick. You enjoy the show, specifically the sight of ${slave.slaveName}'的肚子随着每次高潮稳步变大，直到`);

				if (slave.inflation === 3) {
					r.push(`${his} belly is round and taut, making ${him} look pregnant. ${He} pops off ${his} 炮友的鸡巴，面对着微笑着的坐下 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`and rubbing ${his} gurgling stomach`);
					}
				} else if (slave.inflation === 2) {
					r.push(`${his} 肚子圆滚滚的，随着精液晃动、荡漾。 ${He} pops off ${his} 炮友的鸡巴，面对着微笑着的坐下 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`并挑逗${his}那晃动、咕噜作响的肚子`);
					}
				} else if (slave.inflation === 1) {
					r.push(`${his} 腹部鼓起，里面满是晃荡的精液。 ${He} pops off ${his} 炮友的鸡巴，面对着微笑着的坐下 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`and teasing ${his} gurgling stomach`);
					}
				}
				r.push(r.pop() + `.`);
			} else if (milkTap.relationship === 4) {
				r.push(`${milkTap.slaveName} moans lustfully as ${his2} lover teases ${his2} dick perfectly with ${his} 舌头，细细品味，尽管通常被……口交 ${slave.slaveName} during their lovemaking. You enjoy the show, specifically the sight of ${slave.slaveName}'s belly steadily growing larger until`);

				if (slave.inflation === 3) {
					r.push(`${his} belly is round and taut, making ${him} look pregnant. ${He} pops off ${his} 情人的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`and rubbing ${his} gurgling stomach`);
					}
				} else if (slave.inflation === 2) {
					r.push(`${his} 肚子圆滚滚的，随着精液晃动、荡漾。 ${He} pops off ${his} 情人的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`并挑逗${his}那晃动、咕噜作响的肚子`);
					}
				} else if (slave.inflation === 1) {
					r.push(`${his} 腹部鼓起，里面满是晃荡的精液。 ${He} pops off ${his} 情人的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`and teasing ${his} gurgling stomach`);
					}
				}
				r.push(r.pop() + `.`);
			} else if (milkTap.relationship === 5) {
				r.push(`${milkTap.slaveName} moans lustfully as ${his2} wife teases ${his2} dick perfectly with ${his} 舌头，细细品味，尽管通常被……口交 ${slave.slaveName} during their lovemaking. You enjoy the show, specifically the sight of ${slave.slaveName}'s belly steadily growing larger until`);

				if (slave.inflation === 3) {
					r.push(`${his} belly is round and taut, making ${him} look pregnant. ${He} pops off ${his} ${wife2}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`and rubbing ${his} gurgling stomach`);
					}
				} else if (slave.inflation === 2) {
					r.push(`${his} 肚子圆滚滚的，随着精液晃动、荡漾。 ${He} pops off ${his} ${wife2}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`并挑逗${his}那晃动、咕噜作响的肚子`);
					}
				} else if (slave.inflation === 1) {
					r.push(`${his} 腹部鼓起，里面满是晃荡的精液。 ${He} pops off ${his} ${wife2}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
					if (hasAnyArms(slave)) {
						r.push(`and teasing ${his} gurgling stomach`);
					}
				}
				r.push(r.pop() + `.`);
			}
		} else if (slave.mother === milkTap.ID) {
			r.push(`${milkTap.slaveName} moans lewdly as ${his2} ${relative2} energetically sucks ${his2} dick. You enjoy the show, specifically the sight of ${slave.slaveName}'的肚子随着每次高潮稳步变大，直到`);

			if (slave.inflation === 3) {
				r.push(`${his} belly is round and taut, making ${him} look pregnant. ${He} pops off ${his} 母亲的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
				if (hasAnyArms(slave)) {
					r.push(`and rubbing ${his} gurgling stomach`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着精液晃动、荡漾。 ${He} pops off ${his} 母亲的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
				if (hasAnyArms(slave)) {
					r.push(`并挑逗${his}那晃动、咕噜作响的肚子`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 腹部鼓起，里面满是晃荡的精液。 ${He} pops off ${his} 母亲的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
				if (hasAnyArms(slave)) {
					r.push(`and teasing ${his} gurgling stomach`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (slave.father === milkTap.ID) {
			r.push(`${milkTap.slaveName} moans lewdly as ${his2} ${relative2} energetically sucks ${his2} dick. You enjoy the show, specifically the sight of ${slave.slaveName}'的肚子随着每次高潮稳步变大，直到`);

			if (slave.inflation === 3) {
				r.push(`${his} belly is round and taut, making ${him} look pregnant. ${He} pops off ${his} 父亲的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
				if (hasAnyArms(slave)) {
					r.push(`and rubbing ${his} gurgling stomach`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着精液晃动、荡漾。 ${He} pops off ${his} 父亲的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
				if (hasAnyArms(slave)) {
					r.push(`并挑逗${his}那晃动、咕噜作响的肚子`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 腹部鼓起，里面满是晃荡的精液。 ${He} pops off ${his} 父亲的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
				if (hasAnyArms(slave)) {
					r.push(`and teasing ${his} gurgling stomach`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (milkTap.mother === slave.ID) {
			r.push(`${milkTap.slaveName} moans lewdly as ${his2} mother energetically sucks ${his2} dick. You enjoy the show, specifically the sight of ${slave.slaveName}'的肚子随着每次高潮稳步变大，直到`);

			if (slave.inflation === 3) {
				r.push(`${his} belly is round and taut, making ${him} look pregnant. ${He} pops off ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);

				if (hasAnyArms(slave)) {
					r.push(`and rubbing ${his} gurgling stomach`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着精液晃动、荡漾。 ${He} pops off ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);

				if (hasAnyArms(slave)) {
					r.push(`并挑逗${his}那晃动、咕噜作响的肚子`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 腹部鼓起，里面满是晃荡的精液。 ${He} pops off ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);

				if (hasAnyArms(slave)) {
					r.push(`and teasing ${his} gurgling stomach`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (milkTap.father === slave.ID) {
			r.push(`${milkTap.slaveName} moans lewdly as ${his2} father energetically sucks ${his2} dick. You enjoy the show, specifically the sight of ${slave.slaveName}'的肚子随着每次高潮稳步变大，直到`);

			if (slave.inflation === 3) {
				r.push(`${his} belly is round and taut, making ${him} look pregnant. ${He} pops off ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);

				if (hasAnyArms(slave)) {
					r.push(`and rubbing ${his} gurgling stomach`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着精液晃动、荡漾。 ${He} pops off ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);

				if (hasAnyArms(slave)) {
					r.push(`并挑逗${his}那晃动、咕噜作响的肚子`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 腹部鼓起，里面满是晃荡的精液。 ${He} pops off ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);

				if (hasAnyArms(slave)) {
					r.push(`and teasing ${his} gurgling stomach`);
				}
			}
			if (slave.dick > 0 && canAchieveErection(slave)) {
				r.push(r.pop() + `,`);
				r.push(`${his} 自己硬挺的阴茎紧贴着……的下方搏动着 ${his} new belly`);
			}
			r.push(r.pop() + `.`);
		} else if (areSisters(slave, milkTap) === 1) {
			r.push(`${milkTap.slaveName} moans lewdly as ${his2} ${relative2} sucks ${him2} off. You enjoy the show, specifically the sight of ${slave.slaveName}'的肚子随着每次高潮稳步变大，直到`);

			if (slave.inflation === 3) {
				r.push(`${his} belly is round and taut, making ${him} look pregnant. ${He} pops off ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
				if (hasAnyArms(slave)) {
					r.push(`and rubbing ${his} gurgling stomach`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着精液晃动、荡漾。 ${He} pops off ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
				if (hasAnyArms(slave)) {
					r.push(`并挑逗${his}那晃动、咕噜作响的肚子`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 腹部鼓起，里面满是晃荡的精液。 ${He} pops off ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
				if (hasAnyArms(slave)) {
					r.push(`and teasing ${his} gurgling stomach`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (areSisters(slave, milkTap) === 2) {
			r.push(`${milkTap.slaveName} moans lewdly as ${his2}`);
			if (milkTap.actualAge >= slave.actualAge) {
				r.push(`little`);
			} else {
				r.push(`big`);
			}
			r.push(`${relative2} energetically sucks ${his2} dick. You enjoy the show, specifically the sight of ${slave.slaveName}'的肚子随着每次高潮稳步变大，直到`);

			if (slave.inflation === 3) {
				r.push(`${his} belly is round and taut, making ${him} look pregnant. ${He} pops off ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);
				if (hasAnyArms(slave)) {
					r.push(`and rubbing ${his} gurgling stomach`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着精液晃动、荡漾。 ${He} pops off ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);

				if (hasAnyArms(slave)) {
					r.push(`并挑逗${his}那晃动、咕噜作响的肚子`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 腹部鼓起，里面满是晃荡的精液。 ${He} pops off ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);

				if (hasAnyArms(slave)) {
					r.push(`and teasing ${his} gurgling stomach`);
				}
			}
			r.push(r.pop() + `.`);
		} else if (areSisters(slave, milkTap) === 3) {
			r.push(`${milkTap.slaveName} moans lewdly as ${his2} ${relative2} sucks ${his2} dick. You enjoy the show, specifically the sight of ${slave.slaveName}'的肚子随着每次高潮稳步变大，直到`);

			if (slave.inflation === 3) {
				r.push(`${his} belly is round and taut, making ${him} look pregnant. ${He} pops off ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);

				if (hasAnyArms(slave)) {
					r.push(`and rubbing ${his} gurgling stomach`);
				}
			} else if (slave.inflation === 2) {
				r.push(`${his} 肚子圆滚滚的，随着精液晃动、荡漾。 ${He} pops off ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);

				if (hasAnyArms(slave)) {
					r.push(`并挑逗${his}那晃动、咕噜作响的肚子`);
				}
			} else if (slave.inflation === 1) {
				r.push(`${his} 腹部鼓起，里面满是晃荡的精液。 ${He} pops off ${his} ${relative}'的阴茎，然后坐下，面对着微笑的 ${milkTap.slaveName} while hiccupping`);

				if (hasAnyArms(slave)) {
					r.push(`and teasing ${his} gurgling stomach`);
				}
			}
			r.push(r.pop() + `.`);
		} else if ((slave.devotion < -20) && (milkTap.devotion < -20)) {
			r.push(`不过，既然你有两个被束缚且不情愿的奴隶 ${milkTap.slaveName}'s twitching penis betrays ${him2}, 你就得主动参与，强行 ${slave.slaveName} to suck.`);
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
				r.push(`你一边移到挣扎着的肉套后面，一边挑逗自己勃起的阴茎，你拉 ${him} 调整到舒适的位置，把阴茎夹在中间摩擦 ${his} huge butt cheeks. Once you are firmly slotted, you reach around, bringing one hand to ${his} empty stomach and the other to ${his} exposed throat. As you thrust against ${him}, you force ${him} to choke down ${milkTap.slaveName}'s dick, applying pressure to ${his} throat any time ${he} attempts to pull away.`);
			} else if (V.PC.dick !== 0 && hasBothLegs(slave)) {
				r.push(`你一边移到挣扎着的肉套后面，一边挑逗自己勃起的阴茎，你拉 ${him} into a comfortable position to fuck ${his}`);
				if (slave.weight > 95) {
					r.push(`soft`);
				}
				r.push(`大腿，聊胜于无。一旦你稳稳坐好，你伸手环抱，一只手放到${his}空空的腹部，另一只手放到${his}裸露的喉部。当你顶着${him}挺动时，你强迫${him}吞下${milkTap.slaveName}的鸡巴，每当${he}试图抽离时，就向${his}的喉咙施压。`);
			} else {
				r.push(`你移到那挣扎着的肉套身后，同时挑逗着自己勃起的阴茎，却发现几乎没有什么办法能用 ${him} to get off.`);
				if (V.PC.dick !== 0) {
					r.push(`你只好退而求其次，将勃起的阴茎蹭着 ${his} back,`);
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
				r.push(`You cum as you feel ${his} 肚子在你的抚摸的手指下随着精液慢慢鼓起，精液似乎源源不断地来自 ${milkTap.slaveName}.`);
			}
			r.push(`站起身来，将${him}从${milkTap.slaveName}中释放出来，让你欣赏到${slave.slaveName}的`);

			if (slave.inflation === 3) {
				r.push(`taut, round belly`);
			} else if (slave.inflation === 2) {
				r.push(`rounded, jiggling belly`);
			} else {
				r.push(`distended, sloshing belly`);
			}
			r.push(`quivering as ${he} comes down from ${his} own forced climax${(V.PC.dick !== 0 && (canDoAnal(slave) || canDoVaginal(slave))) ? `, cum leaking from both ends` : ``}. 两个奴隶 <span class="mediumorchid">resent</span> what you made them do and <span class="gold">fear you</span> as a result.`);
			slave.devotion -= 5;
			slave.trust -= 5;
			milkTap.devotion -= 5;
			milkTap.trust -= 5;
			if (canDoVaginal(slave) && (slave.vagina === 0)) {
				r.push(`${slave.slaveName}`);
				r.push(`<span class="mediumorchid">especially,</span> having just <span class="lime">lost ${his} virginity</span> in such a demeaning manner.`);
				slave.devotion -= 5;
				slave.vagina = 1;
			} else if (canDoAnal(slave) && (slave.anus === 0)) {
				r.push(`${slave.slaveName}`);
				r.push(`<span class="mediumorchid">especially,</span> having just <span class="lime">lost ${his} anal virginity</span> in such a demeaning manner.`);
				slave.devotion -= 5;
				slave.anus = 1;
			}
		} else if (milkTap.devotion < -20) {
			r.push(`由于你的精液罐受到限制，你命令更顺从的 ${slave.slaveName} to enjoy ${himself} with ${milkTap.slaveName}'的阴茎。当${he}挑逗并舔舐时，你能'忍不住注意到那诱人的姿态 ${he} wiggles ${his} 后面。`);
			if (canDoVaginal(slave)) {
				if (V.PC.dick === 0) {
					r.push(`Donning a strap-on,`);
				} else {
					r.push(`Stroking your stiffening cock,`);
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
				r.push(`你抚摸着渐渐硬起的肉棒，等待完美的时机，抬起 ${his} rear and slip your dick between ${his}`);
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
			r.push(`你环抱住 ${slave.slaveName}'s middle so you may feel ${his} stomach swell with ejaculate.`);

			if (slave.inflation === 3) {
				r.push(`你多次高潮，同时感到 ${his} 腹部因精液而缓缓鼓起，变成一团颤动的肉块，最终在你亵玩的手指下绷得紧实。`);
			} else if (slave.inflation === 2) {
				r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 肚子因精液而慢慢鼓圆，最终在你抚弄的手指下化作一团颤动的肉团。`);
			} else {
				r.push(`You cum as you feel ${his} 在你的揉弄下，肚子因精液而慢慢鼓胀起来。`);
			}
			r.push(`只有当你从那个蠕动的精液气球上移开体重后，才是 ${he} allowed to pull off of the <span class="mediumorchid">exhausted ${milkTap.slaveName}'s</span> cock and catch ${his} 呼吸。`);
			if (canDoVaginal(slave) && (slave.vagina === 0)) {
				r.push(`${His} senses were so overwhelmed, ${he} didn't even notice you <span class="lime">broke in ${his} 小穴。</span>`);
				slave.vagina = 1;
			} else if (canDoAnal(slave) && (slave.anus === 0)) {
				r.push(`${His} senses were so overwhelmed, ${he} didn't even notice you <span class="lime">broke in ${his} 肛门。</span>`);
				slave.anus = 1;
			}
			r.push(`${He} gives the shaking ${milkTap.slaveName} an apologetic look before taking a seat. The poor slave isn't used to this yet and <span class="gold">is terrified of your willingness</span> 从你的奴隶身上取走你想要的东西。`);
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
				r.push(`while ${he} is forced to suck ${milkTap.slaveName}'的鸡巴。每一次插入扭动的奴隶体内，你都逼得呻吟的 ${milkTap.slaveName}'s cock deep into ${his} ${canPenetrateThroat(milkTap) ? `throat` : `mouth`}.`);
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
				r.push(`You position the restrained ${slave.slaveName} 这样你就能把你的鸡巴在……之间摩擦 ${his} huge butt cheeks while ${he} is forced to suck ${milkTap.slaveName}'的鸡巴。每一次顶向扭动的奴隶，你都逼得呻吟的 ${milkTap.slaveName}'s cock deep into ${his} ${canPenetrateThroat(milkTap) ? `throat` : `mouth`}.`);
			} else if (V.PC.dick !== 0 && hasBothLegs(slave)) {
				r.push(`你调整被束缚的${slave.slaveName}的位置，以便干${his}`);
				if (slave.weight > 95) {
					r.push(`soft`);
				}
				r.push(`thighs while ${he} is forced to suck ${milkTap.slaveName}'的鸡巴。每一次顶向扭动的奴隶，你都逼得呻吟的 ${milkTap.slaveName}'s cock deep into ${his} ${canPenetrateThroat(milkTap) ? `throat` : `mouth`}.`);
			} else {
				r.push(`你把 ${slave.slaveName} 摆好位置，以便你摩擦你的`);
				if (V.PC.dick === 0) {
					r.push(`clit`);
				} else {
					r.push(`dick`);
				}
				r.push(`against ${him} while ${he} is forced to suck ${milkTap.slaveName}'的阴茎，因为${he}没有更好的方式来取悦你。每一次顶向扭动的奴隶，你都迫使呻吟的${milkTap.slaveName}'s cock deep into ${his} ${canPenetrateThroat(milkTap) ? `throat` : `mouth`}.`);
			}
			r.push(`你用手臂环住 ${slave.slaveName}'的腰腹中部，好让你能感觉到 ${his} 的肚子因精液而鼓起，并把另一只手放到 ${milkTap.slaveName}'肿胀的睾丸，心知肚明有多么 ${he2} loves to jettison cum.`);

			if (slave.inflation === 3) {
				r.push(`你多次高潮，同时感到 ${his} 肚子因精液慢慢鼓圆，变成一团颤动的肉，最后在你抚摸的手指下绷紧`);
			} else if (slave.inflation === 2) {
				r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 肚子因精液慢慢鼓圆，最终在你抚摸的手指下变成一团颤动的肉`);
			} else {
				r.push(`You cum as you feel ${his} 肚子在你抚摸的手指下因精液慢慢鼓圆`);
			}
			r.push(`and ${milkTap.slaveName} even more. ${He2} is semi-conscious, drooling in <span class="hotpink">pleasure and satisfaction,</span> 等你放开那胀满的 ${slave.slaveName} from ${his} harness. Patting ${his2} spasming, dribbling cock, you know ${he2}'会从中出来，很快就会急切地乞求你再给她一个奴隶去操。 ${slave.slaveName}, on the other hand, is regarding ${his} swollen stomach <span class="mediumorchid">with disgust</span> and <span class="gold">fear</span> of your power over ${him}.`);
			if (canDoVaginal(slave) && (slave.vagina === 0)) {
				r.push(`${He} <span class="mediumorchid">hates you so much more</span> that you <span class="lime">broke in ${his} 处女的小穴。</span>`);
				slave.vagina = 1;
				slave.devotion -= 1;
			} else if (canDoAnal(slave) && (slave.anus === 0)) {
				r.push(`${He} <span class="mediumorchid">hates you so much more</span> that you <span class="lime">broke in ${his} virgin anus.</span>`);
				slave.anus = 1;
				slave.devotion -= 1;
			}
			slave.devotion -= 5;
			slave.trust -= 5;
			milkTap.devotion += 4;
		} else if ((slave.devotion <= 20) || (milkTap.devotion <= 20)) {
			if (canDoVaginal(slave)) {
				r.push(`你命令 ${slave.slaveName} to lift ${his} ass so you can penetrate ${his}`);
				if (slave.vagina === 0) {
					r.push(`virgin`);
				}
				r.push(`pussy`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`while ${he} sucks ${milkTap.slaveName}'s cock. With every thrust into the squirming slave, you push ${milkTap.slaveName}'s cock deeper ${canPenetrateThroat(milkTap) ? `down ${his} throat` : `into ${his} mouth`}, giving ${milkTap.slaveName}'s 的高潮直直射入呻吟奴隶的咽喉。`);
				actX(slave, "vaginal");
			} else if (canDoAnal(slave)) {
				r.push(`你命令 ${slave.slaveName} to lift ${his} ass so you can penetrate ${his}`);
				if (slave.anus === 0) {
					r.push(`virgin`);
				}
				r.push(`ass`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`while ${he} sucks ${milkTap.slaveName}'s cock. With every thrust into the squirming slave, you push ${milkTap.slaveName}'s cock deeper ${canPenetrateThroat(milkTap) ? `down ${his} throat` : `into ${his} mouth`}, giving ${milkTap.slaveName}'s 的高潮直直射入呻吟奴隶的咽喉。`);
				actX(slave, "anal");
			} else if (V.PC.dick !== 0 && slave.butt > 4) {
				r.push(`你命令 ${slave.slaveName} to position ${his} 臀部，好让你的阴茎在两者之间摩擦 ${his} huge butt cheeks while ${he} sucks ${milkTap.slaveName}'s cock. With every thrust against the squirming slave, you push ${milkTap.slaveName}'s cock deeper ${canPenetrateThroat(milkTap) ? `down ${his} throat` : `into ${his} mouth`}, giving ${milkTap.slaveName}'s 的高潮直直射入呻吟奴隶的咽喉。`);
			} else if (V.PC.dick !== 0 && hasBothLegs(slave)) {
				r.push(`你命令 ${slave.slaveName} to position ${his} ass so you can fuck ${his}`);
				if (slave.weight > 95) {
					r.push(`soft`);
				}
				r.push(`thighs while ${he} sucks ${milkTap.slaveName}'s cock. With every thrust against the squirming slave, you push ${milkTap.slaveName}'s cock deeper ${canPenetrateThroat(milkTap) ? `down ${his} throat` : `into ${his} mouth`}, giving ${milkTap.slaveName}'s 的高潮直直射入呻吟奴隶的咽喉。`);
			} else {
				r.push(`你命令 ${slave.slaveName} to position ${himself} so you can rub your`);
				if (V.PC.dick === 0) {
					r.push(`clit`);
				} else {
					r.push(`dick`);
				}
				r.push(`against ${him} while ${he} is forced to suck ${milkTap.slaveName}'s dick, since ${he} lacks any better way to please you. With every thrust against the squirming slave, you force the moaning ${milkTap.slaveName}'s cock deep into ${his} ${canPenetrateThroat(milkTap) ? `throat` : `mouth`}.`);
			}
			r.push(`你用手臂环住 ${slave.slaveName}'s middle so you may feel ${his} 胃部因精液而鼓起，并将另一只手放到 ${milkTap.slaveName}'的睾丸，打算从……套出更强烈的性高潮 ${him2}.`);

			if (slave.inflation === 3) {
				r.push(`你多次高潮，同时感到 ${his} 腹部因精液而缓缓鼓起，变成一团颤动的肉块，最终在你亵玩的手指下绷得紧实。`);
			} else if (slave.inflation === 2) {
				r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 肚子因精液而慢慢鼓圆，最终在你抚弄的手指下化作一团颤动的肉团。`);
			} else {
				r.push(`You cum as you feel ${his} 在你的揉弄下，肚子因精液而慢慢鼓胀起来。`);
			}
			r.push(`当你从 ${him} 身上移开体重时，${he} 喘着气瘫倒在地。两个奴隶似乎都没有真正享受其中，只是想着赶紧结束，不过 ${milkTap.slaveName} 还是确保感谢了 ${slave.slaveName} 处理了 ${his2} 积压的欲望。`);
			if (canDoVaginal(slave) && (slave.vagina === 0)) {
				slave.vagina = 1;
			} else if (canDoAnal(slave) && (slave.anus === 0)) {
				slave.anus = 1;
			}
		} else if ((slave.devotion <= 50) || (milkTap.devotion <= 50)) {
			if (canDoVaginal(slave)) {
				r.push(`你命令 ${slave.slaveName} to lift ${his} ass so you can penetrate ${his}`);
				if (slave.vagina === 0) {
					r.push(`virgin`);
				}
				r.push(`pussy`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`while ${he} sucks ${milkTap.slaveName}'s 的鸡巴。 ${He} submissively obeys. With every thrust into the moaning slave, you push ${milkTap.slaveName}'s dick deeper ${canPenetrateThroat(milkTap) ? `down ${his} throat` : `into ${his} mouth`}.`);
				actX(slave, "vaginal");
			} else if (canDoAnal(slave)) {
				r.push(`你命令 ${slave.slaveName} to lift ${his} ass so you can penetrate ${his}`);
				if (slave.anus === 0) {
					r.push(`virgin`);
				}
				r.push(`ass`);
				if (V.PC.dick === 0) {
					r.push(`with a strap-on`);
				}
				r.push(`while ${he} sucks ${milkTap.slaveName}'s 的鸡巴。 ${He} submissively obeys. With every thrust into the moaning slave, you push ${milkTap.slaveName}'s dick deeper ${canPenetrateThroat(milkTap) ? `down ${his} throat` : `into ${his} mouth`}.`);
				actX(slave, "anal");
			} else if (V.PC.dick !== 0 && slave.butt > 4) {
				r.push(`你命令 ${slave.slaveName} to lift ${his} 臀部，好让你的阴茎在两者之间摩擦 ${his} huge butt cheeks while ${he} sucks ${milkTap.slaveName}'s 的鸡巴。 ${He} submissively obeys. With every thrust against the moaning slave, you push ${milkTap.slaveName}'s dick deeper ${canPenetrateThroat(milkTap) ? `down ${his} throat` : `into ${his} mouth`}.`);
			} else if (V.PC.dick !== 0 && hasBothLegs(slave)) {
				r.push(`你命令 ${slave.slaveName} to lift ${his} ass so you can fuck ${his}`);
				if (slave.weight > 95) {
					r.push(`soft`);
				}
				r.push(`thighs while ${he} sucks ${milkTap.slaveName}'s 的鸡巴。 ${He} submissively obeys. With every thrust against the moaning slave, you push ${milkTap.slaveName}'s dick deeper ${canPenetrateThroat(milkTap) ? `down ${his} throat` : `into ${his} mouth`}.`);
			} else {
				r.push(`你命令 ${slave.slaveName} to position ${himself} so you can rub your`);
				if (V.PC.dick === 0) {
					r.push(`clit`);
				} else {
					r.push(`dick`);
				}
				r.push(`against ${him} while ${he} sucks ${milkTap.slaveName}'s cock, since ${he} 没有更好的方式来取悦你。 ${He} submissively obeys. With every thrust against the moaning slave, you push ${milkTap.slaveName}'s dick deeper ${canPenetrateThroat(milkTap) ? `down ${his} throat` : `into ${his} mouth`}.`);
			}
			r.push(`你用手臂环住 ${slave.slaveName}'s middle so you may feel ${his} 胃部因精液而鼓起，并将另一只手放到 ${milkTap.slaveName}'s balls, knowing just how much ${he2} gets backed up.`);

			if (slave.inflation === 3) {
				r.push(`你多次高潮，同时感到 ${his} 腹部因精液而缓缓鼓起，变成一团颤动的肉块，最终在你亵玩的手指下绷得紧实。`);
			} else if (slave.inflation === 2) {
				r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 肚子因精液而慢慢鼓圆，最终在你抚弄的手指下化作一团颤动的肉团。`);
			} else {
				r.push(`You cum as you feel ${his} 在你的揉弄下，肚子因精液而慢慢鼓胀起来。`);
			}
			r.push(`When you release ${him} from under your weight, ${he} drops to the ground panting. Both slaves enjoyed their union, though ${milkTap.slaveName} 在那么多次高潮之后更是如此。`);
			if (canDoVaginal(slave)) {
				if (slave.vagina === 0) {
					r.push(`${slave.slaveName}`);
					r.push(`feels <span class="hotpink">closer to you</span> after losing ${his} virginity to you.`);
					slave.vagina = 1;
					slave.devotion += 5;
				}
			} else if (canDoAnal(slave)) {
				if (slave.anus === 0) {
					r.push(`${slave.slaveName}`);
					r.push(`feels <span class="hotpink">closer to you</span> after losing ${his} anal virginity to you.`);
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
				r.push(`and begin spitroasting ${him} with ${milkTap.slaveName}. 每一次挺入呻吟的奴隶体内，参与者都离自己的高潮更近一步。`);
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
				r.push(`You know that signal, but ${he} 不允许被插入，所以你只好把肉棒塞进 ${his} huge butt cheeks and fucking ${him} along with ${milkTap.slaveName}. 每一次顶着呻吟的奴隶挺动，你和 ${milkTap.slaveName} come closer to climax.`);
			} else if (V.PC.dick !== 0 && hasBothLegs(slave)) {
				r.push(`You know that signal, but ${he} 不允许被插入，所以你只好把肉棒塞进 ${his}`);
				if (slave.weight > 95) {
					r.push(`soft`);
				}
				r.push(`thighs and fucking ${him} along with ${milkTap.slaveName}. 每一次顶着呻吟的奴隶挺动，你和 ${milkTap.slaveName} come closer to climax.`);
			} else {
				r.push(`You know that signal, but ${he} 不允许被操，所以你调整姿势 ${him} so you can rub your`);
				if (V.PC.dick === 0) {
					r.push(`clit`);
				} else {
					r.push(`dick`);
				}
				r.push(`against ${him} while ${he} ${canPenetrateThroat(milkTap) ? `deepthroats` : `sucks`} ${milkTap.slaveName}. 每一次顶着呻吟的奴隶挺动，你和 ${milkTap.slaveName} come closer to climax.`);
			}
			r.push(`你用手臂环住 ${slave.slaveName}'的中段，让你能感受到 ${his} 的肚子因精液而鼓起，另一只手放到 ${milkTap.slaveName} 的一处's nipples to prevent ${him2} 因为感到被你的关注冷落而`);

			if (slave.inflation === 3) {
				r.push(`你多次高潮，同时感到 ${his} 腹部因精液而缓缓鼓起，变成一团颤动的肉块，最终在你亵玩的手指下绷得紧实。`);
			} else if (slave.inflation === 2) {
				r.push(`你感到自己高潮了好几次，同时感觉到 ${his} 肚子因精液而慢慢鼓圆，最终在你抚弄的手指下化作一团颤动的肉团。`);
			} else {
				r.push(`You cum as you feel ${his} 在你的揉弄下，肚子因精液而慢慢鼓胀起来。`);
			}
			r.push(`When you release ${him} from under your weight, ${he} drops to the ground panting from ${his} 餐食，也来自你灌入其中的快感 ${him}. 两个奴隶 <span class="hotpink">loved the attention,</span> though ${milkTap.slaveName} 在如此多的释放之后更是如此。`);
			slave.devotion += 4;
			milkTap.devotion += 4;
			if (canDoVaginal(slave) && (slave.vagina === 0)) {
				r.push(`${slave.slaveName}`);
				r.push(`因体内不断增长的压力而获得了相当强烈的释放 ${him}, <span class="hotpink">cementing</span> ${his} <span class="lime">first fucking</span> as something special.`);
				slave.devotion += 4;
				slave.vagina = 1;
			} else if (canDoAnal(slave) && (slave.anus === 0)) {
				r.push(`${slave.slaveName}`);
				r.push(`因体内不断增长的压力而获得了相当强烈的释放 ${him}, <span class="hotpink">cementing</span> ${his} <span class="lime">first anal</span> as something special.`);
				slave.devotion += 4;
				slave.anus = 1;
			}
		}
	}

	App.Events.addNode(el, r, "p");
	r = [];

	if (pregDiscovery === 0) {
		seX(slave, "oral", milkTap, "oral");
		r.push(`You help the bloated ${slave.slaveName} 到沙发上恢复，更重要的是，保持 ${his} meal down. Only once ${he} has had several minutes to unwind`);
		if (slave.devotion > 10) {
			r.push(`并有充足的时间用 ${his} swollen body, do you tell`);
		} else {
			r.push(`do you order`);
		}
		r.push(`让 ${him} 继续从 ${milkTap.slaveName} 身上饮用，以便 ${he} 总是充满`);
		if (slave.inflation === 3) {
			r.push(`two gallons`);
		} else if (slave.inflation === 2) {
			r.push(`four liters`);
		} else {
			r.push(`two liters`);
		}
		r.push(`of ${slave.inflationType}. 你给 ${his}`);
		if (slave.inflation === 3) {
			r.push(`紧实、坚固的球状腹部轻拍一下`);
		} else if (slave.inflation === 2) {
			r.push(`wobbly, sloshing belly a pat`);
		} else {
			r.push(`distended, sloshing belly a pat`);
		}
		r.push(`and send ${him} on ${his} 方式。`);

		if (slave.inflation === 3) {
			if (canWalk(slave) || (canMove(slave) && slave.rules.mobility === "permissive")) {
				r.push(`${He} gingerly leaves your office, massaging ${his} over-stuffed belly as ${he} goes.`);
			} else {
				r.push(`${His} 腹部如此紧实，几乎完全不会晃动，当 ${he} is helped from your office.`);
			}
			r.push(`Being filled so full <span class="health dec">surely had negative effects</span> on ${his} health.`);
			healthDamage(slave, 1);
		} else if (slave.inflation === 2) {
			if (canWalk(slave) || (canMove(slave) && slave.rules.mobility === "permissive")) {
				r.push(`${He} gingerly leaves your office, massaging ${his} stuffed belly as ${he} goes.`);
			} else {
				r.push(`${His} belly wobbles heavily as ${he} is helped from your office.`);
			}
		} else if (slave.inflation === 1) {
			if (canWalk(slave) || (canMove(slave) && slave.rules.mobility === "permissive")) {
				r.push(`${He} gingerly leaves your office, massaging ${his} distended belly as ${he} goes.`);
			} else {
				r.push(`${His} belly wobbles as ${he} is helped from your office.`);
			}
		}
		App.Events.addNode(el, r, "p");
		r = [];
		if (milkTap.fuckdoll === 0) {
			r.push(`一旦 ${he} 消失了，你确保那满足的 ${milkTap.slaveName} is helped back to ${his2} assignment, but only after ${his2} dribbling`);
			if (slave.inflationType === "milk") {
				r.push(`teats are dealt with,`);
			} else {
				r.push(`cock is dealt with,`);
			}
			r.push(`使得等候的仆人一想到这可能意味着什么就紧张地咽了口唾沫。`);
		} else {
			r.push(`一旦 ${he} 不在了，你要确保那个淌着口水的性爱玩偶被清洗干净并送回 ${his2} proper place, but only after ${his2} leaking`);
			if (slave.inflationType === "milk") {
				r.push(`teats are dealt with,`);
			} else {
				r.push(`cock is dealt with,`);
			}
			r.push(`使得等候的仆人一想到这可能意味着什么就紧张地咽了口唾沫。`);
		}
	} else {
		if (milkTap.fuckdoll === 0) {
			r.push(`随着 ${slave.slaveName} unable to continue, you are left with the backed up ${milkTap.slaveName} to deal with. ${He2}'得另想办法来缓解 ${himself2} as ${he2} is helped back to ${his2} assignment.`);
		} else {
			r.push(`随着 ${slave.slaveName} unable to continue, you are left with the backed up ${milkTap.slaveName} to deal with. Hopefully ${he2} doesn't leak too much as ${he2} waits for further use.`);
		}
	}
	App.Events.addNode(el, r, "p");
	SetBellySize(slave);
	App.Events.drawEventArt(artDiv, [slave, milkTap]);
	return el;
};
