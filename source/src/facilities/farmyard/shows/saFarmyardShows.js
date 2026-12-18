/**
 * Returns a string describing the effects of the slave putting on shows.
 * To see full effects, see farmyardShows.js
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Facilities.Farmyard.putOnShows = function(slave) {
	const {he, him, his, hers, He, His} = getPronouns(slave);
	const incomeStats = getSlaveStatisticData(slave, V.facility.farmyard);
	const arcology = V.arcologies[0];
	const beautyString = beautiful(slave);
	const prettyString = pretty(slave);

	const heavyMods = SlaveStatsChecker.modScore(slave).total > 20;

	const text = [];

	if (V.seeBestiality) {
		seX(slave, "bestiality", "animal", "bestiality", random(35, 65));
	}

	text.push(
		`${He} ${V.farmyardShows < 2 ? `also ` : ``}本周将用动物进行表演。`,
		FSEffects(),
		virginity(),
		careers(),
		prestige(),
		health(),
		face(),
		devotion(),
		weight(),
		muscles(),
		eyesight(),
		hearing(),
		pregnancy(),
		tiredness(),
		intelligence(),
		energy(),
		fetish(),
		behavioralFlaw(),
		behavioralQuirk(),
		sexualFlaw(),
		sexualQuirk(),
		openness(),
		rival(),
	);

	incomeStats.income += Math.trunc(App.Facilities.Farmyard.farmShowsIncome(slave));

	return text.join(' ');

	function FSEffects() {
		const text = [];

		if (FutureSocieties.isActive('FSSupremacist', arcology)) {
			if (isSuperiorRace(slave)) {
				if (V.seeBestiality) {
					text.push(`社会<span class="reputation dec">不赞成</span>你允许精英种族的一员以这种方式被贬低，因此${he}赚得没那么多。`);
				} else {
					text.push(`由于${arcology.FSSupremacistRace}奴隶正流行，${he}会比${he}不是${arcology.FSSupremacistRace}时多吸引一点关注。`);
				}
			} else {
				text.push(`社会并不反对${him}不是${arcology.FSSupremacistRace}，但${he}挣得不如${he}在${he}那种情况下多。`);
			}
		}

		if (FutureSocieties.isActive('FSSubjugationist', arcology)) {
			if (isInferiorRace(slave)) {
				if (V.seeBestiality) {
					text.push(`社会<span class="reputation inc">认可</span>你让${arcology.FSSubjugationistRace}奴隶遭受的屈辱，因此${he}能为你多赚一点。`);
				} else {
					// FIXME: Type 'FC.NoObject' is not assignable to type 'string'.
					text.push(`想去看${addA(arcology.FSSubjugationistRace)}的奴隶表演的人变少了，所以${he}赚不到${he}原本能赚到的那么多。`);
				}
			} else {
				if (V.seeBestiality) {
					text.push(`社会并不反对${him}不是${arcology.FSSubjugationistRace}，但${he}挣得不如${he}在${he}那种情况下多。`);
				}
			}
		}

		if (FutureSocieties.isActive('FSRepopulationFocus', arcology)) {
			if (isPreg(slave)) {
				if (slave.eggType === "human") {
					text.push(`社会 <span class="reputation inc">非常赞成</span>你拥有怀孕的奴隶 ${V.seeBestiality ? `have sex` : `put on shows`} with animals.`);
				} else {
					text.push(`社会对${his}怀孕<span class="reputation dec">感到厌恶</span>，因为他们意识到${his}子宫里不是人类。`);
				}
			}
		}

		if (FutureSocieties.isActive('FSRestart', arcology)) {
			if (isPreg(slave)) {
				if (isEliteBreeder(slave)) {
					if (slave.eggType === "human") {
						text.push(`社会对你竟敢以这种方式亵渎一名被认为适合人类复兴的奴隶感到<span class="reputation dec">震惊</span>，尤其是她正承载着这个星球的未来。`);
					} else {
						text.push(`社会<span class="reputation dec">极为反感</span>你竟敢以这种方式玷污一名被认为适合人类复兴的奴隶，尤其当他们得知${his}子宫里的甚至不是人类时。`);
					}
				} else {
					if (slave.eggType === "human") {
						text.push(`Society is <span class="reputation dec">extremely disgusted</span> by ${his} 怀孕以及你将会 ${him} ${V.seeBestiality ? `have sex` : `put on shows`} 挺着孕肚与动物相处。`);
					} else {
						text.push(`社会对 ${his} 的怀孕感到厌恶，直到得知 ${his} 子宫里的东西不是人类。`);
					}
				}
			} else {
				if (V.seeBestiality && isEliteBreeder(slave)) {
					text.push(`社会<span class="reputation dec">强烈反对</span>你竟敢以这种方式玷污一名被认为适合人类复兴的奴隶。`);
				}
			}
		}

		if (FutureSocieties.isActive('FSGenderRadicalist', arcology)) {
			if (slave.dick > 0) {
				text.push(`${His} 顾客 <span class="reputation inc">赞同</span> ${he} 有鸡巴这一事实。`);
			} else {
				text.push(`${His} 顾客 <span class="reputation dec">感到失望</span>，因为 ${he} 没有鸡巴。`);
			}
		}

		if (FutureSocieties.isActive('FSGenderFundamentalist', arcology)) {
			if (isPreg(slave) || App.Data.misc.fakeBellies.includes(slave.bellyAccessory)) {
				text.push(`有 ${His} 名观众 <span class="reputation inc">赞同</span> ${he} 挺着孕肚${App.Data.misc.fakeBellies.includes(slave.bellyAccessory) ? `, even though ${hers} isn't real` : ``}.`);
			} else {
				text.push(`${His} viewers <span class="reputation dec">are disappointed</span> that ${he} isn't pregnant.`);
			}
		}

		if (FutureSocieties.isActive('FSPaternalist', arcology)) {
			if (V.seeBestiality) {
				if (V.policies.bestialityOpenness) {
					text.push(`你的市民通常会不赞成你把奴隶当作动物的玩物，但你颁布了鼓励兽交的政策，再加上一些巧妙而含蓄的宣传，使他们觉得这并无不妥。`);
					if (slave.devotion > 50) {
						text.push(`That ${slave.slaveName} seems to be enjoying ${him}self so thoroughly also <span class="reputation inc">有助于让他们安心。</span>`);
					}
				} else {
					if (V.farmyardBreeding) {
						if (V.farmyardRestraints) {
							text.push(`您的公民 <span class="reputation dec">extremely disapproving</span> 你竟允许奴隶被当作动物的捆绑繁殖玩具。`);
						} else {
							text.push(`您的公民 <span class="reputation dec">highly disapproving</span> 你竟允许奴隶被当作动物的繁殖玩具。`);
						}
					} else {
						if (V.farmyardRestraints) {
							text.push(`您的公民 <span class="reputation dec">very disapproving</span> 你竟允许奴隶被当作动物的捆绑玩具。`);
						} else {
							text.push(`您的公民 <span class="reputation dec">disapproving</span> 你竟允许自己的奴隶被当作动物的玩物来对待这一事实。`);
						}
					}
				}
			}
		}

		if (FutureSocieties.isActive('FSDegradationist', arcology)) {
			if (V.seeBestiality) {
				if (V.farmyardBreeding) {
					if (V.farmyardRestraints) {
						text.push(`您的公民 <span class="reputation inc">extremely approving</span> 你竟允许奴隶被当作动物的捆绑繁殖玩具。`);
					} else {
						text.push(`您的公民 <span class="reputation inc">highly approving</span> 你竟允许奴隶被当作动物的繁殖玩具。`);
					}
				} else {
					if (V.farmyardRestraints) {
						text.push(`您的公民 <span class="reputation inc">very approving</span> 你竟允许奴隶被当作动物的捆绑玩具。`);
					} else {
						text.push(`您的公民 <span class="reputation inc">approving</span> 你竟允许自己的奴隶被当作动物的玩物来对待这一事实。`);
					}
				}
			}
		}

		if (FutureSocieties.isActive('FSBodyPurist', arcology)) {
			if (SlaveStatsChecker.isModded(slave)) {
				text.push(`The members of the audience <span class="reputation dec">disapprove</span> 你竟会使用带有 ${heavyMods ? `such heavy` : ``} 改造的奴隶来进行表演。`);
			}
		}

		if (FutureSocieties.isActive('FSTransformationFetishist', arcology)) {
			if (SlaveStatsChecker.isModded(slave)) {
				text.push(`The members of the audience <span class="reputation inc">approve</span> 你竟会使用带有 ${heavyMods ? `such heavy` : ``} 改造的奴隶来进行表演。`);
			}
		}

		if (FutureSocieties.isActive('FSYouthPreferentialist', arcology)) {
			if (isYoung(slave)) {
				text.push(`${arcology.name}'s citizens <span class="reputation inc">approve</span> 你竟使用年幼的奴隶来进行表演。`);
			} else {
				text.push(`${arcology.name}'s citizens <span class="reputation dec">disapprove</span> 你竟使用如此年老的奴隶来进行表演。`);
			}
		}

		if (FutureSocieties.isActive('FSMaturityPreferentialist', arcology)) {
			if (isYoung(slave)) {
				text.push(`${arcology.name}'s citizens <span class="reputation inc">approve</span> 你使用成熟奴隶进行表演`);
			} else {
				text.push(`${arcology.name}'s citizens <span class="reputation dec">disapprove</span> 你使用如此年轻的奴隶进行表演`);
			}
		}

		if (FutureSocieties.isActive('FSSlimnessEnthusiast', arcology)) {
			if (isSlim(slave)) {
				text.push(`${His} slim body <span class="reputation inc">attracts a wider audience.</span>`);
			} else {
				text.push(`社会认为你使用身体如此松弛的奴隶 <span class="reputation dec">disgusting.</span>`);
			}
		}

		if (FutureSocieties.isActive('FSAssetExpansionist', arcology)) {
			if (isStacked(slave)) {
				text.push(`社会 <span class="reputation inc">approves</span> 你使用身材更丰满的奴隶，尊重了他们的理想`);
			}
		}

		if (FutureSocieties.isActive('FSPastoralist', arcology)) {
			if (slave.boobs >= 1000) {
				text.push(`The fact that ${slave.slaveName} has such large udders <span class="reputation inc">pleases your citizens.</span>`);
			}

			if (slave.lactation > 0) {
				text.push(`Your citizens ${slave.boobs >= 1000 ? `also ` : ``}<span class="reputation inc">approve</span> of the fact that ${he} is visibly lactating.`);
			}
		}

		if (FutureSocieties.isActive('FSPhysicalIdealist', arcology)) {
			if (genderLawPass(slave)) {
				text.push(`The fact that ${slave.slaveName} 也拥有公认的理想体形 <span class="reputation inc">helps ${him} attract attention,</span> and so ${he} earns a bit more.`);
			} else {
				text.push(`${His} form isn'…不完全是${arcology.name}'s citizens consider ideal, and so ${he} doesn't <span class="reputation dec">earn as much</span> as ${he} could have otherwise.`);
			}
		}

		if (FutureSocieties.isActive('FSHedonisticDecadence', arcology)) {
			if (slave.weight > 10) {
				text.push(`自从 ${slave.slaveName} is large enough to please ${arcology.name}'s citizens, ${he} earns slightly more.`);
			} else {
				text.push(`${He} doesn't earn quite as much ${he} would have if ${he} was a bit larger in size.`);
			}
		}

		if (FutureSocieties.isActive('FSPetiteAdmiration', arcology)) {
			if (heightPass(slave)) {
				text.push(`你使用如此矮小的奴隶这一事实 <span class="reputation inc">pleases your citizens.</span>`);
			} else {
				text.push(`你使用如此高大的奴隶这一事实 <span class="reputation dec">displeases your citizens.</span>`);
			}
		}

		if (FutureSocieties.isActive('FSStatuesqueGlorification', arcology)) {
			if (heightPass(slave)) {
				text.push(`Your citizens <span class="reputation inc">approve</span> 你使用如此高大健美的奴隶进行表演。`);
			} else {
				text.push(`Your citizens <span class="reputation dec">disapprove</span> 你未使用更高大的奴隶进行表演。`);
			}
		}

		return text.join(' ');
	}

	function virginity() {
		if (V.seeBestiality) {
			if (slave.devotion > 50 && canBeDeflowered(slave)) {
				return `${slave.slaveName} promised the crowd ${he} 会允许你的一只动物夺去童贞 ${him} onstage <span class="cash inc">if they all donated enough ¤,</span> and ${he} stayed true to ${his} word – <span class="virginity loss">${his} tight little ${slave.vagina === 0 ? `pussy` : `ass`} has been broken in.</span>`;
			}
		}
	}

	function careers() {
		const text = [];

		if (App.Data.Careers.General.entertainment.includes(slave.career)) {
			text.push(`${He} 拥有来自……的演出制作经验 ${his} life before ${he} was a slave, making ${him} 演出效果更好。`);
		}

		if (App.Data.Careers.Leader.farmer.includes(slave.career)) {
			text.push(`${He} ${App.Data.Careers.General.entertainment.includes(slave.career) ? `also` : ``} 拥有来自……的与动物打交道的工作经验 ${his} life before ${he} was a slave, making ${him} 演出效果更好。`);
		}

		return text.join(' ');
	}

	function prestige() {
		const text = [];

		if (slave.prestige === 1) {
			text.push(`你的市民如此渴望见到他们认得的人 ${V.seeBestiality ? `be ${V.farmyardBreeding ? `bred` : `rutted`} by an animal` : `put on shows with an animal`} 以至于他们愿意多付一点钱。`);
		} else if (slave.prestige === 2) {
			text.push(`你的市民如此渴望见到名人 ${V.seeBestiality ? `be ${V.farmyardBreeding ? `bred` : `rutted`} by an animal` : `put on shows with an animal`} 以至于他们愿意多付不少钱。`);
		} else if (slave.prestige === 3) {
			text.push(`你的市民如此渴望见到如此有名的人 ${V.seeBestiality ? `be ${V.farmyardBreeding ? `bred` : `rutted`} by an animal` : `put on shows with an animal`} 以至于他们愿意多付很多钱。`);
		}

		if (slave.porn.prestige === 1) {
			text.push(`${He} 收入稍高一些，因为你的部分市民已经认识 ${him} from porn.`);
		} else if (slave.porn.prestige === 2) {
			text.push(`${He} 收入要多不少，因为你的许多市民已经认识 ${him} from porn.`);
		} else if (slave.porn.prestige === 3) {
			text.push(`${He} earns a lot more because ${he} is so famous from porn.`);
		}

		return text.join(' ');
	}

	function health() {
		if (slave.health.condition > 50) {
			return `${He} is in such excellent health that ${he} 能够上演更长、更有活力的表演，为你赚得更多。`;
		} else if (slave.health.condition < -20) {
			return `${His} poor health negatively affects ${his} 有能力上演精彩的表演，从而分薄了你的利润。`;
		}
	}

	// TODO: add checks for family and relationships
	function face() {
		if (slave.face > 40) {
			return `${He} is so ${beautyString} that ${his} 观众愿意花更多钱来观看 ${him} put on shows.`;
		} else if (slave.face > 10) {
			return `${He} is so ${prettyString} that ${his} 观众愿意花更多钱来观看 ${him} put on shows.`;
		} else if (slave.face < -10) {
			return `${His} 观众不愿支付那么多，因为其吸引力太差 ${his} face is.`;
		} else if (slave.face < -40) {
			return `${His} 观众不愿意付那么多钱，因为这有多辛苦 ${his} face is to look at.`;
		}
	}

	// TODO: incorporate seeBestiality, breeding, and restraints
	function devotion() {
		if (slave.devotion > 50) {
			if (slave.trust > 50) {
				return `${He} is so devoted that ${he} works ${his} hardest to make ${his} show a good one.`;
			} else if (slave.trust < -50) {
				return `${He} 既对你忠诚又对你恐惧，所以 ${he} tries ${his} best to make ${his} show a good one.`;
			}
		} else if (slave.devotion < -50) {
			if (slave.trust > 50) {
				return `${slave.slaveName} purposefully does the bare minimum ${he} 能侥幸得逞来气你。`;
			} else if (slave.trust < -50) {
				return `${slave.slaveName} 没有惩罚就什么都不肯做，这一点从 ${his} meager earnings.`;
			}
		}
	}

	function weight() {
		if (slave.weight > 30) {
			if (!FutureSocieties.isActive('FSHedonisticDecadence', arcology)) {
				return `你的市民不愿意花那么多钱看这么胖的奴隶表演，所以 ${he} loses some income.`;
			}
		} else if (slave.weight < -30) {
			return `你的市民不喜欢看这种病恹恹的奴隶表演，所以 ${he} loses some income.`;
		}
	}

	function muscles() {
		if (slave.muscles < -30) {
			return `${slave.slaveName} is so weak that ${he} cannot even properly handle the animals ${he}'s assigned to ${V.seeBestiality ? `fuck` : `work with`}, and isn't able to put on any sort of meaningful show.`;
		}
	}

	function eyesight() {
		if (!canSeePerfectly(slave)) {
			return `${His} ${!canSee(slave) ? `失明使其无法` : `近视使其更加困难`} for ${him} to see what ${he}'s doing, affecting ${his} 能够呈现精彩表演的能力。`;
		}
	}

	function hearing() {
		if (slave.hears < 0) {
			return `${His} ${slave.hears < -1 ? `lack of` : `poor`} hearing makes it difficult for ${him} to hear what ${his} audience wants from ${him}, which really affects ${his} earnings.`;
		}
	}

	function pregnancy() {
		if (isPreg(slave)) {
			return `${His}${slave.bellyPreg > 100000 ? ` advanced` : ``} pregnancy makes it more difficult for ${him} 以有效地演出一场好戏。`;
		}
	}

	function tiredness() {
		if (slave.health.tired > 60) {
			return `${He} 太累了，以至于其中的能量 ${his} shows is basically nonexistent, affecting ${his} profits.`;
		}
	}

	function intelligence() {
		if (slave.intelligence > 50) {
			return `Because ${he} is so intelligent, ${he} is able to tailor ${his} shows to ${his} audience, helping ${him} bring in more in profits.`;
		} else if (slave.intelligence < -50) {
			return `${He} is so slow that all ${he} can really do is just ${V.seeBestiality ? `lie there and take it` : `只表演最基本的动作`}, 你的观众觉得这很无聊乏味。`;
		}
	}

	function energy() {
		if (V.seeBestiality) {
			if (slave.energy > 95) {
				return `The fact that ${he} is a nymphomaniac helps ${him} to go for longer, allowing ${him} 来真正上演一场精彩的表演。`;
			} else if (slave.energy > 80) {
				return `The fact that ${his} sex drive is so powerful helps ${him} 来真正上演优秀的表演。`;
			} else if (slave.energy > 60) {
				return `The fact that ${his} sex drive is so good helps ${him} to put on good shows.`;
			} else if (slave.energy > 40) {
				return `${His} average sex drive allows ${him} to put on a decent show.`;
			} else if (slave.energy > 20) {
				return `The fact that ${his} sex drive is so poor affects ${his} performance.`;
			} else {
				return `The fact that ${his} sex drive is nonexistent really hinders ${his} 上演像样表演的能力。`;
			}
		}
	}

	function fetish() {
		switch (slave.fetish) {
			case "submissive":
				if (V.seeBestiality) {
					if (slave.fetishKnown) {
						return `${He} is so submissive that ${he} willingly accepts ${his} position as an animal's fucktoy and <span class="reputation inc">能够献上一场还算像样的表演。</span>`;
					} else {
						return `${S.HeadGirl ? `${S.HeadGirl.slaveName} 注意到` : `你注意到`} that ${slave.slaveName} seems to really have taken to ${his} 沦为动物泄欲玩物的处境。 <span class="lightcoral">${He}'s a submissive!</span>`;
					}
				} else {
					if (slave.fetishKnown) {
						return `Being a submissive, ${he} <span class="reputation dec">doesn't have the confidence required</span> 真正献上一场精彩的表演。`;
					} else {
						return `${slave.slaveName} doesn'似乎不具备表演所需的那种坚韧，经过一番探查，你发现了原因——原来<span class="lightcoral">${he}'s a submissive!</span>`;
					}
				}
			case "humiliation":
				if (V.seeBestiality) {
					if (slave.fetishKnown) {
						return `${slave.slaveName} 充分利用这段屈辱的经历，真正献上一场表演，以 <span class="reputation inc">the approval of ${his} audience.</span>`;
					}
				}
		}
	}

	function behavioralFlaw() {
		switch (slave.behavioralFlaw) {
			case "arrogant":
				return `${He} tries ${his} hardest to avoid ${V.seeBestiality ? `fucking animals` : `putting on shows`} because of ${his} arrogance, <span class="cash dec">which affects ${his} profits</span> and <span class="reputation dec">your reputation.</span>`;

			case "devout":
				return `${He} often prays ${V.seeBestiality ? `在被动物操的时候` : ` during ${his} shows`}, which your citizens <span class="reputation dec">find off-putting.</span>`;
		}
	}

	function behavioralQuirk() {
		switch (slave.behavioralQuirk) {
			case "sinful":
				return `${He} relishes in ${his} 能做出如此罪恶堕落之事的能力，并且 <span class="reputation inc">really puts on a show.</span>`;
		}
	}

	function sexualFlaw() {
		switch (slave.sexualFlaw) {
			case "shamefast":
				return `${His} crippling shamefastness <span class="reputation dec">limits ${his} ability</span> to put on a decent show.`;
		}
	}

	function sexualQuirk() {
		switch (slave.sexualQuirk) {
			case "perverted":
				return `${His} shows are a <span class="reputation inc">real spectacle,</span> since ${he} is so perverted that ${he} 愿意远超最低要求地付出。`;
		}
	}

	function openness() {
		if (V.policies.bestialityOpenness > 0) {
			return `社会对兽交的接受度和热情为你赢得 ${him} quite a bit more than ${he} would have made otherwise.`;
		}
	}

	function rival() {
		if (slave.rivalry > 0 && V.seeBestiality && V.farmyardShows !== 0) {
			return `${getSlave(slave.rivalryTarget).slaveName} hates ${him} and is glad to see that ${he}'被指派整日与动物交配。`;
		}
	}
};
