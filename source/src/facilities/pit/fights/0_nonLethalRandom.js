/** Nonlethal 1v1 between random slaves. */
App.Facilities.Pit.Fights.NlR1v1 = class extends App.Facilities.Pit.Fights.BaseFight {
	fightDescription() {
		const f = new DocumentFragment();
		f.append("1-vs-1 fight between ", App.UI.DOM.slaveDescriptionDialog(getSlave(this.actors[0])), ` and `,
			contextualIntro(getSlave(this.actors[0]), getSlave(this.actors[1]), true), ".");
		return f;
	}

	actorPrerequisites() {
		return [
			[],
			[]
		];
	}

	execute(node, fighterMap) {
		const that = this; // Thanks, JS!
		const [slave1, slave2] = this.actors.map(a => getSlave(a));

		const winner = getWinner() ? slave1 : slave2;
		const loser = winner === slave1 ? slave2 : slave1;

		let success = 0;

		intro(node);
		fighterDeadliness(node, slave1);
		fighterDeadliness(node, slave2);

		fight(node);
		postFight(node);

		return success;

		/**
		 * @param {DocumentFragment} parent
		 */
		function intro(parent) {
			const r = [];

			App.Events.drawEventArt(node, [slave1, slave2], "no clothing");

			r.push(...that.introCombatants(slave1, slave2));

			r.push(`你重申规则——交战双方戴着轻手套，战斗不会致命，由你担任裁判。胜者将有权对败者做任何想做的事，`);

			switch (V.pit.virginities) {
				case "all":
					r.push(`除了夺走她们的童贞，`);
					break;
				case "anal":
					r.push(`除了夺走他们的处女肛门，`);
					break;
				case "vaginal":
					r.push(`except take virginities,`);
					break;
				case "none":
					r.push(`even take virginities,`);
					break;
				default:
					throw new Error(`发现意外的 V.pit.virginities 值 '${that.params.virginities}'`);
			}

			r.push(`并获得整整两天的休息。你花了一点时间打量你的战士们，然后下达命令。`);

			App.Events.addParagraph(parent, r);
		}

		/**
		 * @param {DocumentFragment} parent
		 * @param {FC.SlaveState} fighter
		 */
		function fighterDeadliness(parent, fighter) {
			const {he, his, him, himself, He, His} = getPronouns(fighter);
			const fighterDeadliness = deadliness(fighter).value;

			const r = [];

			r.push(
				confidence(),
				skill(),
				age(),
				muscles(),
				height(),
				health(),
				weight(),
				tired(),
				pregnancy(),
				labor(),
				bellyFluid(),
				sight(),
				hearing(),
				prosthetics(),
				willingness(),
			);

			if (V.debugMode) {
				r.push(App.UI.DOM.combineNodes("(Deadliness: ", DeadlinessTooltip(fighter), ")"));
			}

			App.Events.addParagraph(parent, r);

			/** @returns {string} */
			function confidence() {
				if (fighter.fetish === Fetish.MINDBROKEN) {
					return `${fighter.slaveName}已经崩溃到不在乎${him}会怎样了。`;
				} else if (fighterDeadliness > 5) {
					return `${fighter.slaveName}似乎非常自信，甚至渴望赢得休息机会。`;
				} else if (fighterDeadliness > 3) {
					return `${fighter.slaveName}似乎很紧张，但还是鼓起${himself}勇气去争取休假。`;
				} else if (fighterDeadliness > 1) {
					return `${fighter.slaveName} 似乎犹豫不决。`;
				} else {
					return `${fighter.slaveName}显然吓坏了，如果坑里有出路的话可能会逃跑。`;
				}
			}

			/** @returns {string|undefined} */
			function willingness() {
				if (fighter.devotion < 20 && fighter.trust < -20) {
					return `${He} 不愿意战斗，但 ${he} 知道拒绝的话惩罚会更严重。`;
				}
			}

			/** @returns {string|undefined} */
			function skill() {
				if (fighter.skill.combat > 30) {
					return `${His}的站姿显然训练有素。`;
				}
			}

			/** @returns {string|undefined} */
			function age() {
				if (V.AgePenalty !== 0) {
					if (fighter.physicalAge >= 100) {
						return `${He}似乎心事重重，考虑到${his}的年龄以及由此导致的脆弱，这并不令人意外。`;
					} else if (fighter.physicalAge >= 85) {
						return `${He}尽量不在战斗前浪费${his}体力，知道${his}年事已高，${him}不可能再有第二次喘息的机会。`;
					} else if (fighter.physicalAge >= 70) {
						return `${He}在${his}的高龄下，仍尽${he}所能扶稳${himself}。`;
					}
				}
			}

			/** @returns {string} */
			function muscles() {
				if (fighter.muscles > 95 && fighter.height > 185) {
					return `${His}的巨大肌肉看起来令人生畏，而且尽管体量惊人，${he}足够高，不会被它们妨碍。`;
				} else if (fighter.muscles > 95) {
					return `${His}巨大的肌肉令人望而生畏，但可能会妨碍${his}的灵活性。`;
				} else if (fighter.muscles > 30) {
					return `${His}肌肉线条匀称而有力，颇为养眼。`;
				} else if (fighter.muscles < -95) {
					return `${He}几乎连站都站不稳，更不用说保护${himself}了。`;
				} else if (fighter.muscles < -30) {
					return `${He}非常虚弱；一拳很可能就能把${him}打倒在地。`;
				} else if (fighter.muscles < -5) {
					return `${He}相当体弱；面对几乎任何真正的对手，${he}都很可能会处于下风。`;
				} else {
					return `${He}只是体格还算可以，很可能无法单靠力量取胜。`;
				}
			}

			/** @returns {string|undefined} */
			function height() {
				if (fighter.height > 170) {
					return `${His}的身高使${him}用${his}的拳头和脚时拥有攻击距离优势。`;
				}
			}

			/** @returns {string|undefined} */
			function health() {
				if (fighter.health.condition > 50) {
					return `${His}的健康焕发使${him}成为更强的格斗者。`;
				} else if (fighter.health.condition) {
					return `${His}的健康不佳使${him}成为较弱的战斗者。`;
				}
			}

			/** @returns {string|undefined} */
			function weight() {
				if (fighter.weight > 190) {
					return `${His} 极端的体重几乎让 ${him} 动弹不得。${He} 基本上就是一个肉做的沙袋。`;
				} else if (fighter.weight > 160) {
					return `${His}的极端体重限制了${his}的移动能力和活动范围，尽管${he}能像没事一样挨打。`;
				} else if (fighter.weight > 130) {
					return `${His} 过重的体重妨碍了 ${him} 作为地下拳手。`;
				} else if (fighter.weight > 30) {
					return `${His}沉重的体重在坑斗士的格斗中是一种拖累。`;
				} else if (fighter.weight < -10) {
					return `${His}体重过轻，作为斗坑格斗士是个劣势。`;
				}
			}

			/** @returns {string|undefined} */
			function tired() {
				if (fighter.health.tired > 90) {
					return `${He}筋疲力尽，几乎睁不开眼；${he}不会反抗。`;
				} else if (fighter.health.tired > 60) {
					return `${He} 疲惫不堪，削弱了 ${he} 在 ${his} 次打击中所需的力量。`;
				} else if (fighter.health.tired > 30) {
					return `${He}很疲惫，挨打的可能比打人的可能更大。`;
				}
			}

			/** @returns {string|undefined} */
			function pregnancy() {
				if (fighter.pregKnown || fighter.bellyPreg > 1500) {
					if (fighter.bellyPreg > 750000) {
						return `${His} monolithic pregnancy guarantees ${his} loss; not only is ${he} on the verge of splitting open, but it is an unmissable, indefensible target that threatens to drag ${him} to the ground. ${He} 连绕过那紧绷的隆起发动攻击都没有希望，更不用说阻止了 ${his} opponent. The fear of what would happen should ${his} adversary land a hit on ${his} belly also weighs upon ${his} 心思。`;
					} else if (fighter.bellyPreg > 600000) {
						return `${His} 巨大的孕肚几乎是必败无疑; ${he} can barely stand let alone fight. The worry of a solid hit striking ${his} life-swollen womb also weighs on ${his} 心思。`;
					} else if (fighter.bellyPreg > 450000) {
						return `${His}巨大的孕肚几乎注定会落败；它为${his}的对手提供了一个无法错过、无从防守的目标。`;
					} else if (fighter.bellyPreg > 300000) {
						return `${His} massive pregnancy obstructs ${his} movement and greatly hinders ${him}. ${He} struggles to think of how ${he} could even begin to defend ${his} bulk.`;
					} else if (fighter.bellyPreg > 150000) {
						return `${His} 巨大的孕肚阻碍了 ${his} 的行动，并极大地拖慢了 ${him}。`;
					} else if (fighter.bellyPreg > 100000) {
						return `${His} 巨大的肚子妨碍了 ${his}，还压得 ${him} 行动沉重。`;
					} else if (fighter.bellyPreg > 10000) {
						return `${His}巨大的腹部笨重累赘，妨碍了${his}的行动。`;
					} else if (fighter.bellyPreg > 5000) {
						return `${His} 的怀孕晚期会使 ${him} 的效果大打折扣。`;
					} else if (fighter.bellyPreg > 1500) {
						return `${His}日益明显的孕肚让${him}在战斗中分心。`;
					} else {
						return `在${him}体内刚刚开始孕育的生命使${him}在战斗中分心。`;
					}
				} else if (fighter.bellyImplant > 1500) {
					if (fighter.bellyImplant > 750000) {
						return `${His} monolithic, ${fighter.bellyImplant}cc implant-filled belly guarantees ${his} defeat; not only is ${he} on the verge of splitting open, but it is an unmissable, indefensible target that threatens to drag ${him} to the ground. ${He} 连绕过那紧绷的隆起发动攻击都没有希望，更不用说阻止了 ${his} 对手。`;
					} else if (fighter.bellyImplant > 600000) {
						return `${His} titanic, ${fighter.bellyImplant}cc那塞满植入体的肚子几乎注定会落败; ${he} can barely stand let alone fight. Not only is it cripplingly heavy, unwieldy and an easy target, but ${he} 能感觉到它正绷紧着勉强容纳被强行灌入的大量填充物。`;
					} else if (fighter.bellyImplant > 450000) {
						return `${His}那巨大的、装填了${fighter.bellyImplant}cc植入物的肚子几乎等于必败无疑；它为${his}对手提供了一个无法错过、无法防守的目标。`;
					} else if (fighter.bellyImplant > 300000) {
						return `${His}那装满${fighter.bellyImplant}cc植入物的巨大肚子极其沉重笨拙，而且是个容易命中的目标，简直让${him}在战斗中陷入绝境。`;
					} else if (fighter.bellyImplant > 150000) {
						return `${His}巨大、装满${fighter.bellyImplant}cc植入物的肚子妨碍了${his}的行动，并大大拖慢了${him}。`;
					} else if (fighter.bellyImplant > 100000) {
						return `${His}巨大且塞满${fighter.bellyImplant}cc植入物的腹部非常沉重笨重，扰乱了${his}的重心，使${him}的效果大打折扣。`;
					} else if (fighter.bellyImplant > 10000) {
						return `${His}庞大且塞满${fighter.bellyImplant}cc植入物的腹部非常沉重笨重，扰乱了${his}的重心，使${him}的效果大打折扣。`;
					} else if (fighter.bellyImplant > 5000) {
						return `${His} 巨大、装满 ${fighter.bellyImplant}cc 植入物的腹部沉重而笨拙，使 ${him} 效率降低。`;
					} else if (fighter.bellyImplant > 1500) {
						return `${His}肿胀的、填满${fighter.bellyImplant}cc植入物的肚子很沉重，使${him}的效率降低。`;
					}
				}
			}

			/** @returns {string|undefined} */
			function labor() {
				if (isInLabor(fighter)) {
					return `${He} 感到阵痛。${His} ${fighter.pregType > 1 ? `children are` : `child is`}. 即将出生，却浑然不知它会让${fighter.pregType > 1 ? `their` : `its`} mother at the mercy of ${his} 对手。`;
				} else if (fighter.preg > fighter.pregData.normalBirth && fighter.pregControl !== "labor suppressors") {
					return `${He} 随时都可能临产，${he} 知道这一点。${He} 一想到 ${his} 的羊水会在打斗中破掉就恐惧不已。`;
				}
			}

			/** @returns {string|undefined} */
			function bellyFluid() {
				if (fighter.bellyFluid > 10000) {
					return `${His} 极度膨胀、装满 ${fighter.inflationType} 的腹部紧绷而疼痛，妨碍了 ${his} 的战斗能力。`;
				} else if (fighter.bellyFluid > 5000) {
					return `${His}胀鼓鼓、塞满${fighter.inflationType}的肚子不停晃动，分散了${him}的注意力，也扰乱了${his}的重心。`;
				} else if (fighter.bellyFluid > 2000) {
					return `${His} 鼓胀的 ${fighter.inflationType} 肚子又沉又不舒服，让 ${him} 分心。`;
				}
			}

			/** @returns {string|undefined} */
			function sight() {
				if (!canSee(fighter)) {
					return `${His} 失去视力意味着必败无疑。`;
				} else if (!canSeePerfectly(fighter)) {
					return `${His}的视力不佳使${him}成为较弱的格斗者。`;
				}
			}

			/** @returns {string|undefined} */
			function hearing() {
				if (!canHear(fighter)) {
					return `${His}听力缺失是一个重大缺陷。`;
				} else if ((fighter.hears === -1 && fighter.earwear !== "hearing aids") || (fighter.hears === 0 && fighter.earwear === "muffling ear plugs")) {		// TODO: replace with canHearPerfectly
					return `${His}听力不佳，是个小缺点。`;
				}
			}

			/** @returns {string|undefined} */
			function prosthetics() {
				if (hasAnyProstheticLimbs(fighter) && !hasAnyQuadrupedLimbs(fighter)) {
					const r = [];

					r.push(`坑道灯在 ${his} 的 P-Limbs 义肢上闪着光。`);

					if (getLimbCount(fighter, 6) > 0) {
						r.push(`${His}先进的赛博格义肢比天然肢体更快，力量也被放大，因此可以成为强有力的武器。`);
					} else if (getLimbCount(fighter, 5) > 0) {
						r.push(`尽管他们的内置武器已被禁用，${his}升级后的义肢几乎和天然肢体一样快，而且能打出重得多的攻击。`);
					}

					return r.join(' ');
				}
			}

			if (hasAnyProstheticLimbs(fighter) && hasAnyQuadrupedLimbs(fighter)) {
				const r = [];

				r.push(`坑场灯光照在${his}的假肢上。它们具有四足着地的优势，使${him}贴近地面，并提供更好的机动性。`);
				return r.join(' ');
			}
		}

		/**
		 * @param {DocumentFragment} parent
		 */
		function fight(parent) {
			const r = [];

			const winnerDeadliness = deadliness(winner).value;
			const loserDeadliness = deadliness(loser).value;

			const {he, his, him, himself, girl, He} = getPronouns(winner);
			const {
				he: he2,
				his: his2,
				him: him2,
				himself: himself2,
				girl: girl2,
				He: He2,
				His: His2,
			} = getPronouns(loser);

			if (!canSee(winner) && !canSee(loser)) {
				r.push(`${winner.slaveName} 和 ${loser.slaveName} 都是盲人，这使得这场战斗成了一场瞪眼对峙。两名奴隶都不想先出手，尤其是面对嘲弄人群发出的震耳欲聋的嘈杂声。${winner.slaveName} 缓慢向前移动，挥舞着双手摸索 ${his} 的对手，直到 ${he} ${himself} 被摸到。${loser.slaveName} 的手碰到了 ${winner.slaveName} 的手，两人随即互相抓住对方，用锁头锁住彼此。两名奴隶猛烈地互相扭打挣扎，随着争斗持续，挨到的打击越来越多。最终，${loser.slaveName} 再也承受不住，松开了 ${his2} 扼住 ${winner.slaveName} 脖子的手。${winner.slaveName} 过了片刻才停止与已经屈服的 ${loser.slaveName} 扭打，并接受 ${his} 的胜利。`);

				success = 0.25;

				if (V.pit.audience === "free") {
					r.push(`The audience is `,
						App.UI.DOM.makeElement("span", `surprised`, ["reputation", "inc"]),
						` 被这场即兴摔跤比赛`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众对突如其来的摔跤比赛感到惊讶，而你的 `,
						App.UI.DOM.makeElement("span", `cut of the betting`, ["cash", "inc"]),
						` is modest.`);
				}
			} else if (winnerDeadliness > (loserDeadliness + 1) && getArmCount(winner, 6) > 1) {
				r.push(`随着你一声令下，两名格斗者走向彼此。${winner.slaveName} 将 ${his} 先进的控制论义肢举在防御位置。${loser.slaveName} 用几下轻击试探 ${him}，对这种钢铁般的防御感到困惑。渐渐地，${he2} 越打越重，${his2} 的对手在冲击下闷哼，但稳住了阵脚。最后，${loser.slaveName} 累了，失去平衡，${winner.slaveName} 成功抓住 ${his2} 的前臂。${winner.slaveName} 的肢体释放电击，使 ${his} 的对手暂时失去行动能力。${winner.slaveName} 利用 ${his} 的握力将 ${his} 被震住的对手拉近，另一只手抓住 ${his2} 的脖子，施加恰到好处的压力，将 ${him2} 无害地勒晕。尽管战斗很短暂，`);

				success = 0.5;

				if (V.pit.audience === "free") {
					r.push(`the audience is `,
						App.UI.DOM.makeElement("span", `very impressed`, ["reputation", "inc"]),
						` by the display.`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众对这场展示印象深刻，而你的 `,
						App.UI.DOM.makeElement("span", `cut of the betting`, ["cash", "inc"]),
						` is quite good.`);
				}
			} else if (winnerDeadliness > (loserDeadliness + 1) && getArmCount(winner, 5) > 1) {
				r.push(`随着你一声令下，两名格斗者走向彼此。${winner.slaveName} 将 ${his} 人造肢体举在防御位置。${loser.slaveName} 用几下轻击试探 ${him}，对这种坚不可摧的防御感到困惑。渐渐地，${he2} 越打越重，${his2} 的对手在冲击下闷哼，但稳住了阵脚。最后，${loser.slaveName} 过度前冲打向身体，${winner.slaveName} 抓住 ${his2} 的前臂。这就结束了。强化后的握力实际上无法挣脱，${winner.slaveName} 借力将 ${his} 的对手拉近，另一只手抓住 ${his2} 的脖子，施加恰到好处的压力，将 ${him2} 无害地勒晕。尽管战斗很短暂，`);

				success = 0.5;

				if (V.pit.audience === "free") {
					r.push(`the audience is `,
						App.UI.DOM.makeElement("span", `very impressed`, ["reputation", "inc"]),
						` by the display.`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众对这场展示印象深刻，而你的 `,
						App.UI.DOM.makeElement("span", `cut of the betting`, ["cash", "inc"]),
						` is quite good.`);
				}
			} else if (!canSee(winner)) {
				r.push(`${winner.slaveName} 稳住 ${himself}，专注于 ${loser.slaveName} 急促的呼吸。${He} 准备好 ${himself}，知道 ${he} 只有一次获胜的机会。${loser.slaveName} 迈着沉重的步伐冲向 ${him}，完全准备撞倒这个无助的对手。${winner.slaveName} 孤注一掷地打出一记高拳，这一击重重砸在 ${loser.slaveName} 毫无防备的脖子上。${loser.slaveName} 倒在惊慌的 ${winner.slaveName} 面前，后者迅速压住咳嗽的败者。`);

				healthDamage(winner, 80);
				success = 1;

				if (V.pit.audience === "free") {
					r.push(`The audience is `,
						App.UI.DOM.makeElement("span", `awestruck`, ["reputation", "inc"]),
						`被盲目的${girl}的胜利所`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众对盲眼${girl}的胜利感到震撼，而你的 `,
						App.UI.DOM.makeElement("span", `cut of the betting`, ["cash", "inc"]),
						` is enormous.`);
				}
			} else if (!canSee(loser)) {
				r.push(`${winner.slaveName} 对 ${loser.slaveName} 胡乱挥拳和糟糕的架势咧嘴一笑。${He} 锁定 ${his} 最喜欢的 ${loser.slaveName} 的身体部位，随后在 ${his2} 的攻击间隙冲上前，将 ${him2} 扑倒在地。${loser.slaveName} 躺在那里，无力阻止 ${winner.slaveName} 猥亵 ${him2}。`);

				success = -0.1;

				if (V.pit.audience === "free") {
					r.push(`The audience is `,
						App.UI.DOM.makeElement("span", `annoyed`, ["reputation", "dec"]),
						`因这场战斗毫无抵抗。`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众觉得这场打斗令人尴尬，而你的`,
						App.UI.DOM.makeElement("span", `cut of the betting`, ["cash", "dec"]),
						` is pitiful.`);
				}
			} else if (winnerDeadliness > (loserDeadliness + 3)) {
				if (winner.skill.combat > 30) {
					r.push(`${winner.slaveName}想要获胜，${he}以猛烈的攻击率先发起战斗。${loser.slaveName}设法让${his2}${hasBothArms(loser) ? `forearms` : `forearm`}起身，挡下几拳，但这样却让${his2}的腹部门户大开，也挡住了${his2}的视线，使${he2}对随后的肾部重击毫无防备，痛得${him2}喘着粗气单膝跪地。${winner.slaveName}让${him2}稍稍起身，随后一记蓄谋已久的右手重拳将${loser.slaveName}打倒在地。`);

					success = 0.125;

					if (V.pit.audience === "free") {
						r.push(`The audience is `,
							App.UI.DOM.makeElement("span", `not very impressed`, ["reputation", "inc"]),
							` by this execution.`);
					} else if (V.pit.audience === "paid") {
						r.push(`观众对这场处决并不太买账，而你的 `,
							App.UI.DOM.makeElement("span", `cut of the betting`, ["cash", "inc"]),
							` is unimpressive.`);
					}
				} else {
					r.push(`${winner.slaveName}想要获胜，并且确信${he}会做到，但${he}并不特别清楚该如何实现。${He}谨慎地战斗，主要从远处攻击${loser.slaveName}。慢慢地，打击如雨点般落下，开始撕裂${loser.slaveName}的嘴唇，给${him2}造成流鼻血，还让${his2}的脸部出现淤青。意识到${he2}必须采取行动，${loser.slaveName}发起了一次绝望的反击，`, App.UI.DOM.makeElement("span", `dripping blood`, ["health",
						"dec"]), `随着${he2}的行动。正如${he2}所做的，${he2}设法让${his2}的面部挡在${winner.slaveName}的又一个不熟练的攻击路径上，并重重倒下。${He2}试图起身，但${winner.slaveName}通过简单地踢${him2}的下体结束了战斗。`);

					healthDamage(winner, 20);
					success = 0.25;

					if (V.pit.audience === "free") {
						r.push(`The audience is `,
							App.UI.DOM.makeElement("span", `reasonably impressed`, ["reputation", "inc"]),
							` by the beating.`);
					} else if (V.pit.audience === "paid") {
						r.push(`观众对这场痛打颇为印象深刻，而你的`,
							App.UI.DOM.makeElement("span", `cut of the betting`, ["cash", "inc"]),
							` is reasonable.`);
					}
				}
			} else if (winner.belly > 60000 && loser.belly > 60000) {
				r.push(`${winner.slaveName} 和 ${loser.slaveName} 互相对视，双双意识到了一件事：两人都被自己巨大的肚子挡住，谁也够不着对方。于是她们决定用庞大的身躯互相冲撞，希望把较弱的一方撞倒。一番漫长的角力之后，两名奴隶的腹部都 `,
					App.UI.DOM.makeElement("span", `暗红色且颤抖着，`, ["health", "dec"]),
					`快要爆开了。${loser.slaveName}没有继续，而是任由下一击落在${him2}身上，希望这场战斗的结果不会致命。`);

				success = 0.375;

				if (V.pit.audience === "free") {
					r.push(`The audience is `,
						App.UI.DOM.makeElement("span", `very impressed`, ["reputation", "dec"]),
						` by the showdown.`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众对这场对决印象非常深刻，而你的`,
						App.UI.DOM.makeElement("span", `cut of the betting`, ["cash", "inc"]),
						` 很好。`);
				}
			} else if (winner.belly > 60000 && loser.belly < 30000) {
				r.push(`${loser.slaveName} 看到 ${his2} 明显处于劣势，迅速冲上前去击败 ${winner.slaveName}。为了保护 ${himself}，${winner.slaveName} 抬起 ${his} 的腹部突然转身，意外地用 ${loser.slaveName} 强壮的中段撞到了 ${his}，将 ${him2} 撞倒在地。看到机会，${winner.slaveName} 松开 ${his} 的抓握，将 ${his} 沉重的腹部压在 ${loser.slaveName} 上，把 ${him2} 的气都打出来了。${loser.slaveName} 努力想从重压下挣脱出来，但重量太大，${he2} 不得不昏了过去。`);

				success = 0.25;

				if (V.pit.audience === "free") {
					r.push(`The audience is `,
						App.UI.DOM.makeElement("span", `impressed`, ["reputation", "dec"]),
						`为这场荒谬的胜利。`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众对这场荒唐的胜利印象深刻，而你的`,
						App.UI.DOM.makeElement("span", `cut of the betting`, ["cash", "inc"]),
						` is reasonably.`);
				}
			} else if (winner.skill.combat > 30 && loser.skill.combat > 30) {
				const healthSpans = [App.UI.DOM.makeElement("span", `broken nose`, ["health", "dec"]),
					App.UI.DOM.makeElement("span", `达到造成损伤的程度`, ["health", "dec"])];

				r.push(`你一声令下，两名格斗者警惕地靠近彼此，双方都知道对方相当有实力。没过多久，他们便互有攻守，招式娴熟。${winner.slaveName} 处于下风，于是 ${he} 决定改变战斗的性质。试了三次之后，${he} 成功将 ${loser.slaveName} 摔倒在地，自己也受了`, healthSpans[0], ` 以 ${he} 的方式行事。${loser.slaveName} 尝试挣脱 ${himself2} 不完美的控制，却只换来 ${himself2} 一记击打面部。${He2} 愤怒了，而 ${winner.slaveName} 被迫扭动 ${his2} 的手臂 `, healthSpans[1], ` 在${he2}让${himself2}瘫软下来之前。`);

				success = 0.5;

				if (V.pit.audience === "free") {
					r.push(`The audience is `,
						App.UI.DOM.makeElement("span", `very impressed`, ["reputation", "inc"]),
						` 由专家战斗。`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众对这场高手对决印象深刻，而你的 `,
						App.UI.DOM.makeElement("span", `cut of the betting`, ["cash", "inc"]),
						` is quite good.`);
				}
			} else if (winner.height - loser.height < -10) {
				r.push(`${winner.slaveName}意识到${loser.slaveName}的翼展给${him2}带来了巨大的范围优势。${He}径直冲了上去，挨了几次击打但依然继续进攻。${loser.slaveName}看懂了${his2}对手的意图并后退，但坑很小，没有太多退避的空间。当${his2}的背部撞到垫墙时，${winner.slaveName}成功地击中了${his2}的腹部，让${loser.slaveName}喘不过气来，以至于${his2}膝盖侧面的一记重踢没有被防守。这导致`, App.UI.DOM.makeElement("span", `considerable damage,`, ["health",
					"dec"]), `丢下${him2}并结束战斗。`);

				success = 0.25;

				if (V.pit.audience === "free") {
					r.push(`The audience is `,
						App.UI.DOM.makeElement("span", `reasonably impressed`, ["reputation", "inc"]),
						` by the take-down.`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众对这次制服过程还算印象深刻，而你的 `,
						App.UI.DOM.makeElement("span", `cut of the betting`, ["cash", "inc"]),
						` is reasonable.`);
				}
			} else if (loser.piercing.eyebrow.weight > 0) {
				r.push(`战斗开始得缓慢，两人互相试探。就在观众们感到无聊时，${loser.slaveName}被一记擦边击打到了眉毛。${His2}的刺穿物卡在了${winner.slaveName}的手套上并撕裂出来。${loser.slaveName}愤怒地追着${his2}的施暴者，流着血，刺穿物被遗落在垫子上。${winner.slaveName}原本可能有的任何内疚感都被这次攻击消除了，很快${winner.slaveName}甚至愿意继续利用这次成功，攻击那些被刺穿的身体部位。战斗以可怜的${loser.slaveName}在垫子上痛苦地扭动着结束，`, App.UI.DOM.makeElement("span", `leaking blood`, ["health",
					"dec"]), ` 来自几处严重撕裂的地方。`);

				success = 0.25;

				if (V.pit.audience === "free") {
					r.push(`The audience is `,
						App.UI.DOM.makeElement("span", `reasonably impressed`, ["reputation", "inc"]),
						`为这血腥的场面。`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众对这场血腥奇观还算印象深刻，而你的 `,
						App.UI.DOM.makeElement("span", `cut of the betting`, ["cash", "inc"]),
						` is reasonable.`);
				}
			} else if (winner.muscles > 30) {
				r.push(`${winner.slaveName}肌肉如此发达，以至于${he}实际上被${his}的体型所阻碍。${loser.slaveName}确实害怕${his}的力量，所以${he2}尽量远离${he2}能远离的地方。然而坑并不大，最终${winner.slaveName}还是设法触碰到了${him2}。${He}将${him2}拉下，然后一切都结束了，只剩下殴打。${loser.slaveName}对${his2}巨大的压迫者发起攻击，但${winner.slaveName}只需用一只手抓住，另一只手就能造成伤害。当${he2}放弃并变得无力时，${loser.slaveName}已经收集了`, App.UI.DOM.makeElement("span", `many minor injuries.`, ["health",
					"dec"]));

				success = 0.25;

				if (V.pit.audience === "free") {
					r.push(`The audience is `,
						App.UI.DOM.makeElement("span", `reasonably impressed`, ["reputation", "inc"]),
						` 被这力量展示`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众对这场力量展示相当印象深刻，而你的 `,
						App.UI.DOM.makeElement("span", `cut of the betting`, ["cash", "inc"]),
						` is reasonable.`);
				}
			} else if (loser.belly > 300000) {
				r.push(`${winner.slaveName}想要赢到足够迫切的程度，以至于${he}采取了一条极其残酷的捷径来取得胜利。战斗一开始，${he}就迅速用膝盖狠狠顶了${loser.slaveName}的肚子。那极度肿胀的${loser.slaveName}重重地倒在地上，发出一声巨响，身体还在不停地晃动。${winner.slaveName}在一旁冷笑着看着挣扎的${loser.slaveName}，看着${he2}无法将${his2}那臃肿的身体从地上拉起来。`);

				success = 0.25;

				if (V.pit.audience === "free") {
					r.push(`The audience is `,
						App.UI.DOM.makeElement("span", `not very impressed`, ["reputation", "inc"]),
						` by this easy win.`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众对这场轻松的胜利印象不深，而你的 `,
						App.UI.DOM.makeElement("span", `cut of the betting`, ["cash", "inc"]),
						` is unimpressive.`);
				}
			} else if (loser.boobs > 1200) {
				r.push(`${winner.slaveName} wants to win badly enough that ${he} takes an extremely simple shortcut to victory. The instant the fight starts, ${he} hits ${loser.slaveName} right in ${his2} huge tits, as hard as ${he} can. This is a sucker punch of the worst kind; ${loser.slaveName}'s boobs are so big that ${he2} 根本没有真正防御它们的机会。 ${He2} gasps with pain${hasAnyArms(loser) ? ` and wraps ${his2} ${hasBothArms(loser) ? `arms` : `arm`} around ${his2} aching bosom` : ``}, giving ${winner.slaveName} a clear opening to deliver a free and easy blow to the jaw that sends the poor top-heavy slave to the mat. Any chance of ${loser.slaveName} rising is extinguished by ${his2} breasts; it takes ${him2} 花了太久才鼓起劲试图站起来，以至于 ${winner.slaveName} can rain hits on ${him2} while ${he2} does.`);

				success = 0.125;

				if (V.pit.audience === "free") {
					r.push(`The audience is `,
						App.UI.DOM.makeElement("span", `not very impressed`, ["reputation", "inc"]),
						` by this easy win.`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众对这场轻松的胜利印象不深，而你的 `,
						App.UI.DOM.makeElement("span", `cut of the betting`, ["cash", "inc"]),
						` is unimpressive.`);
				}
			} else if (loser.dick > 0) {
				r.push(`${winner.slaveName}想要赢到足够迫切的程度，以至于${he}采取了一条极其不愉快的捷径来取得胜利。战斗一开始，${he}就疯狂地冲向${loser.slaveName}的眼睛${hasBothArms(winner) ? `, hands forming claws` : hasAnyArms(winner) ? `, ${his} hand forming a claw` : ``}. ${loser.slaveName} ${hasAnyArms(loser) ? `defends ${himself2} with ${his2} ${hasBothArms(loser) ? `arms` : `arm`}` : `tries to defend ${himself} as best ${he} can`}，就在这时${winner.slaveName}狠狠一脚踢中裆部。${loser.slaveName}直挺挺倒下，${his2}的嘴无声地一张一合，泪水从${his2}紧闭的双眼中渗出${hasAnyArms(loser)
					? ` while ${his} ${hasBothArms(loser)
						? `hands desperately shield`
						: `hand desperately shields`} ${his2} outraged pussy`
					: ``}。${winner.slaveName}随${him2}一同倒地，用一个简单的锁技锁住无力反抗的${girl2}的头。`);

				success = 0.125;

				if (V.pit.audience === "free") {
					r.push(`The audience is `,
						App.UI.DOM.makeElement("span", `not very impressed`, ["reputation", "inc"]),
						` by this easy win.`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众对这场轻松的胜利印象不深，而你的 `,
						App.UI.DOM.makeElement("span", `cut of the betting`, ["cash", "inc"]),
						` is unimpressive.`);
				}
			} else if (loser.vagina > 0) {
				r.push(`${winner.slaveName}想要赢到足够迫切的程度，以至于${he}采取了一条极其不愉快的捷径来取得胜利。战斗一开始，${he}就疯狂地冲向${loser.slaveName}的眼睛${hasBothArms(winner) ? `, hands forming claws` : hasAnyArms(winner) ? `, ${his} hand forming a claw` : ``}. ${loser.slaveName} ${hasAnyArms(loser) ? `defends ${himself2} with ${his2} ${hasBothArms(loser) ? `arms` : `arm`}` : `tries to defend ${himself} as best ${he} can`}，就在这时${winner.slaveName}狠狠一脚踢中裆部。${loser.slaveName}直挺挺倒下，${his2}的嘴无声地一张一合，泪水从${his2}紧闭的双眼中渗出${hasAnyArms(loser) ? ` while ${his} ${hasBothArms(loser) ? `hands` : `hand`} desperately shield${!hasBothArms(loser) ? `s` : ``} ${his2} outraged pussy` : ``}。${winner.slaveName}随${him2}一同倒地，用一个简单的锁技锁住无力反抗的${girl2}的头。`);

				success = 0.125;

				if (V.pit.audience === "free") {
					r.push(`The audience is `,
						App.UI.DOM.makeElement("span", `not very impressed`, ["reputation", "inc"]),
						` by this easy win.`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众对这场轻松的胜利印象不深，而你的 `,
						App.UI.DOM.makeElement("span", `cut of the betting`, ["cash", "inc"]),
						` is unimpressive.`);
				}
			} else {
				r.push(`${winner.slaveName}想要赢到足够迫切的程度，以至于${he}采取了一条极其不愉快的捷径来取得胜利。战斗一开始，${he}就疯狂地冲向${loser.slaveName}的眼睛，双手形成利爪。${loser.slaveName}用${his2}的双臂保护${himself2}，这时${winner.slaveName}将紧握的拳头砸向${loser.slaveName}的喉咙。${loser.slaveName}踉跄后退，喘着粗气，眼泪从${his2}紧闭的眼睛里渗出。${winner.slaveName}趁${loser.slaveName}虚弱之际迅速绊倒并压住那个咳嗽的失败者。`);

				success = 0.125;

				if (V.pit.audience === "free") {
					r.push(`The audience is `,
						App.UI.DOM.makeElement("span", `not very impressed`, ["reputation", "inc"]),
						` by this easy win.`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众对这场轻松的胜利印象不深，而你的 `,
						App.UI.DOM.makeElement("span", `cut of the betting`, ["cash", "inc"]),
						` is unimpressive.`);
				}
			}

			App.Events.addParagraph(parent, r);
		}

		/** @param {DocumentFragment} parent */
		function postFight(parent) {
			let r = [];

			const anus = "anus";
			const cunt = "cunt";
			const oral = "oral";
			const vaginal = "vaginal";
			const anal = "anal";


			const {he, his, him, He} = getPronouns(winner);
			const {his: his2, him: him2} = getPronouns(loser);

			const facefuck = `${He}短暂权衡了${his}的选择，随后把输家拽到${his2}膝前口交。`;
			const winnerPenetrates = orifice => `${He}把${loser.slaveName}的背按回垫子上，强迫${his2} ${hasBothLegs(loser) ? `legs apart` : !hasAnyLegs(loser) ? `hips steady` : `leg aside`}, and penetrates the loser's ${orifice}.`;
			const loserProtest = `${canTalk(loser)
				? `${loser.slaveName} 开始尖叫着抗议，要求停下 ${winner.slaveName} raping ${him2} pregnant, but ${winner.slaveName} grinds ${his2} face into the mat to shut ${him2} up`
				: `${loser.slaveName} tries to gesture a protest before ${winner.slaveName} fills ${his2} ${fertKnown(loser) ? `fertile` : `potentially fertile`} ${loser.mpreg && that.params.virginities !== anal ? `asspussy` : `pussy`} with cum, but ${winner.slaveName} grabs ${his2} ${hasBothArms(loser) ? `hands and pins them` : hasAnyArms(loser) ? `hand and pins it` : `neck firmly`} to keep ${him2} from complaining`}.`;

			const virginitySpan = App.UI.DOM.makeElement("span", ``, ["virginity", "loss"]);

			r.push(`你把胜者的穿戴式假阳具扔给${winner.slaveName}。`);

			if (canPenetrate(winner)) {
				r.push(`${He} 并不需要它，只是花了一点时间抽弄 ${his} 的阴茎几下，让它硬如岩石。`);
			} else if (winner.clit > 4) {
				r.push(`${He} 不需要它，因为 ${his} 的阴蒂已经足够大，可以代替使用。`);
			} else if (winner.dick > 6 && !canAchieveErection(winner)) {
				r.push(`${He} 需要这个，因为 ${his} 巨大的阴茎已经硬不起来了（反正它也塞不进 ${loser.slaveName}）。`);
			} else if (winner.dick > 0) {
				r.push(`${He}需要它，因为${his}的软鸡巴可什么都强奸不了。`);
			}

			if (V.pit.virginities === "all") {
				if (loser.vagina === 0 && canDoVaginal(loser) && loser.anus === 0 && canDoAnal(loser)) {
					r.push(`${He} 尊重${loser.slaveName}的处女穴，并把败者拖到${his2}的膝前进行口交。`);

					seX(loser, oral, winner, 'penetrative');
				} else if (loser.vagina === 0 && canDoVaginal(loser) && canDoAnal(loser)) {
					r.push(`${He}把${loser.slaveName}的背按回垫子上，强迫${his2} ${hasBothLegs(loser) ? `legs apart` : !hasAnyLegs(loser) ? `hips steady` : `leg aside`},`);

					if (winner.fetish === "pregnancy") {
						r.push(`并且，在${canSee(winner) ? `eyeing` : `feeling up`} 带着 ${his2} 渴望的处女阴道，插入败者的肛门。`);
					} else {
						r.push(`并遵守规则，穿透输家的肛门。`);
					}

					if (canPenetrate(winner) && canImpreg(loser, winner, !fertKnown(loser)) && loser.mpreg) {
						r.push(loserProtest);

						tryKnockMeUp(loser, 50, 1, winner);
					}

					seX(loser, anal, winner, 'penetrative');
				} else if (loser.anus === 0 && canDoVaginal(loser) && canDoAnal(loser)) {
					r.push(`${He}把${loser.slaveName}的背按回垫子上，强迫${his2} ${hasBothLegs(loser) ? `legs apart` : !hasAnyLegs(loser) ? `hips steady` : `leg aside`},`);

					if (winner.fetish === "buttslut" || (canPenetrate(winner) && canImpreg(loser, winner, !fertKnown(loser)) && loser.mpreg && winner.fetish === "pregnancy")) {
						r.push(`并且，在${canSee(winner) ? `eyeing` : `feeling up`} 带着 ${his2} 渴望的处女肛门，插入败者的阴户。`);
					} else {
						r.push(`并遵守规则，穿透输家的阴道。`);
					}

					if (canPenetrate(winner) && canImpreg(loser, winner, !fertKnown(loser))) {
						r.push(loserProtest);

						tryKnockMeUp(loser, 50, 0, winner);
					}

					seX(loser, vaginal, winner, 'penetrative');
				} else if (canDoVaginal(loser)) {
					r.push(winnerPenetrates(cunt));

					if (canPenetrate(winner) && canImpreg(loser, winner, !fertKnown(loser))) {
						r.push(loserProtest);

						tryKnockMeUp(loser, 50, 0, winner);
					}

					seX(loser, vaginal, winner, 'penetrative');
				} else if (canDoAnal(loser)) {
					r.push(winnerPenetrates(anus));

					if (canPenetrate(winner) && canImpreg(loser, winner, !fertKnown(loser)) && loser.mpreg) {
						r.push(loserProtest);

						tryKnockMeUp(loser, 50, 1, winner);
					}

					seX(loser, anal, winner, 'penetrative');
				} else {
					r.push(facefuck);

					seX(loser, oral, winner, 'penetrative');
				}
			} else if (V.pit.virginities === "anal") {
				if (loser.vagina === 0 && canDoVaginal(loser)) {
					r.push(`${He}把${loser.slaveName}的背按回垫子上，强迫${his2} ${hasBothLegs(loser) ? `legs apart` : !hasAnyLegs(loser) ? `hips steady` : `leg aside`},`);

					if (winner.fetish === "pregnancy") {
						virginitySpan.append(`take ${his2} virginity.`);
						r.push(`并兴高采烈地利用你的规则来 `, virginitySpan);
					} else {
						virginitySpan.append(`突破了${his2}处女的阴道。`);
						r.push(`and `, virginitySpan);
					}

					if (canPenetrate(winner) && canImpreg(loser, winner, !fertKnown(loser))) {
						r.push(loserProtest);

						tryKnockMeUp(loser, 50, 0, winner);
					}

					loser.vagina++;
					seX(loser, vaginal, winner, 'penetrative');
				} else if (loser.anus === 0 && canDoAnal(loser)) {
					r.push(`${canTalk(loser)
						? `${loser.slaveName} 开始尖叫着抗议，要求停下 ${winner.slaveName} raping ${him2} pregnant, but ${winner.slaveName} grinds ${his2} face into the mat to shut ${him2} up`
						: `${loser.slaveName} tries to gesture a protest before ${winner.slaveName} fills ${his2} ${fertKnown(loser) ? `fertile` : `potentially fertile`} pussy with cum, but ${winner.slaveName} grabs ${his2} ${hasBothArms(loser) ? `hands and pins them` : hasAnyArms(loser) ? `hand and pins it` : `neck firmly`} to keep ${him2} from complaining`}.`);

					if (winner.fetish === "buttslut" || (canPenetrate(winner) && canImpreg(loser, winner, !fertKnown(loser)) && loser.mpreg && winner.fetish === "pregnancy")) {
						if (canDoVaginal(loser)) {
							r.push(`并穿透输家的阴道。`);

							if (canPenetrate(winner) && canImpreg(loser, winner, !fertKnown(loser))) {
								r.push(loserProtest);

								tryKnockMeUp(loser, 50, 0, winner);
							}

							loser.counter.vaginal++;
							V.vaginalTotal++;
						} else {
							r.push(`并发现只有一個 pristine 的肛门等待着 ${him}。尊重 ${his2} 的处女肛门，${he} 把输家拖到 ${his2} 的膝盖上进行口交。`);

							seX(loser, oral, winner, 'penetrative');
						}
					}
				} else if (canDoVaginal(loser)) {
					r.push(winnerPenetrates(cunt));

					if (canPenetrate(winner) && canImpreg(loser, winner, !fertKnown(loser))) {
						r.push(loserProtest);

						tryKnockMeUp(loser, 50, 0, winner);
					}

					seX(loser, vaginal, winner, 'penetrative');
				} else if (canDoAnal(loser)) {
					r.push(winnerPenetrates(anus));

					if (canPenetrate(winner) && canImpreg(loser, winner, !fertKnown(loser)) && loser.mpreg) {
						r.push(loserProtest);

						tryKnockMeUp(loser, 50, 1, winner);
					}

					seX(loser, anal, winner, 'penetrative');
				} else {
					r.push(facefuck);

					seX(loser, oral, winner, 'penetrative');
				}
			} else if (V.pit.virginities === "vaginal") {
				if (loser.vagina === 0 && canDoVaginal(loser)) {
					r.push(`${He}把${loser.slaveName}的背按回垫子上，强迫${his2} ${hasBothLegs(loser) ? `legs apart` : !hasAnyLegs(loser) ? `hips steady` : `leg aside`},`);

					if (winner.fetish === "pregnancy") {
						if (canDoAnal(loser)) {
							r.push(`并贪婪地盯着${his2}那纯洁的阴道，然后插入输掉者的肛门。`);

							if (canPenetrate(winner) && canImpreg(loser, winner, !fertKnown(loser)) && loser.mpreg) {
								r.push(loserProtest);

								tryKnockMeUp(loser, 50, 1, winner);
							}

							seX(loser, anal, winner, 'penetrative');
						} else {
							r.push(`并贪婪地盯着 ${his2} 纯洁的阴道，然后把那个失败者拽到 ${his2} 的膝盖上进行面部性交。`);

							seX(loser, oral, winner, 'penetrative');
						}
					} else {
						if (canDoAnal(loser)) {
							r.push(`并插入败者的屁股。`);

							if (canPenetrate(winner) && canImpreg(loser, winner, !fertKnown(loser)) && loser.mpreg) {
								r.push(loserProtest);

								tryKnockMeUp(loser, 50, 1, winner);
							}

							seX(loser, anal, winner, 'penetrative');
						} else {
							r.push(`并发现只有一個 pristine 的肛门等待着 ${him}。尊重 ${his2} 的处女肛门，${he} 把输家拖到 ${his2} 的膝盖上进行口交。`);

							seX(loser, oral, winner, 'penetrative');
						}
					}
				} else if (loser.anus === 0 && canDoAnal(loser)) {
					r.push(`${He}把${loser.slaveName}的背按回垫子上，强迫${his2} ${hasBothLegs(loser) ? `legs apart` : !hasAnyLegs(loser) ? `hips steady` : `leg aside`},`);

					if (winner.fetish === "buttslut" || (canPenetrate(winner) && canImpreg(loser, winner, !fertKnown(loser)) && loser.mpreg && winner.fetish === "pregnancy")) {
						virginitySpan.append(`夺取 ${his2} 的处女肛门。`);
						r.push(`并兴高采烈地利用你的规则来 `, virginitySpan);
					} else {
						virginitySpan.append(`突破了${his2}处女的肛门。`);
						r.push(`and `, virginitySpan);
					}

					if (canPenetrate(winner) && canImpreg(loser, winner, !fertKnown(loser)) && loser.mpreg) {
						r.push(loserProtest);

						tryKnockMeUp(loser, 50, 1, winner);
					}

					loser.anus++;
					seX(loser, anal, winner, 'penetrative');
				} else if (canDoVaginal(loser)) {
					r.push(winnerPenetrates(cunt));

					if (canPenetrate(winner) && canImpreg(loser, winner, !fertKnown(loser))) {
						r.push(loserProtest);

						tryKnockMeUp(loser, 50, 0, winner);
					}

					seX(loser, vaginal, winner, 'penetrative');
				} else if (canDoAnal(loser)) {
					r.push(winnerPenetrates(anus));

					if (canPenetrate(winner) && canImpreg(loser, winner, !fertKnown(loser))) {
						r.push(loserProtest);

						tryKnockMeUp(loser, 50, 0, winner);
					}

					seX(loser, anal, winner, 'penetrative');
				} else {
					r.push(facefuck);

					seX(loser, oral, winner, 'penetrative');
				}
			} else {
				if (loser.vagina === 0 && canDoVaginal(loser)) {
					r.push(`${He}把${loser.slaveName}的背按回垫子上，强迫${his2} ${hasBothLegs(loser) ? `legs apart` : !hasAnyLegs(loser) ? `hips steady` : `leg aside`},`);

					if (winner.fetish === "pregnancy") {
						virginitySpan.append(`take ${his2} virginity.`);
						r.push(`并兴高采烈地利用你的规则来 `, virginitySpan);
					} else {
						virginitySpan.append(`突破了${his2}处女的阴道。`);
						r.push(`and `, virginitySpan);
					}

					if (canPenetrate(winner) && canImpreg(loser, winner, !fertKnown(loser))) {
						r.push(loserProtest);

						tryKnockMeUp(loser, 50, 0, winner);
					}

					loser.vagina++;
					seX(loser, vaginal, winner, 'penetrative');
				} else if (loser.anus === 0 && canDoAnal(loser)) {
					r.push(`${He}把${loser.slaveName}的背按回垫子上，强迫${his2} ${hasBothLegs(loser) ? `legs apart` : !hasAnyLegs(loser) ? `hips steady` : `leg aside`},`);

					if (winner.fetish === "buttslut" || (canPenetrate(winner) && canImpreg(loser, winner, !fertKnown(loser)) && loser.mpreg && winner.fetish === "pregnancy")) {
						virginitySpan.append(`夺取 ${his2} 的处女肛门。`);
						r.push(`并兴高采烈地利用你的规则来 `, virginitySpan);
					} else {
						virginitySpan.append(`突破了${his2}处女的肛门。`);
						r.push(`and `, virginitySpan);
					}

					if (canPenetrate(winner) && canImpreg(loser, winner, !fertKnown(loser)) && loser.mpreg) {
						r.push(loserProtest);

						tryKnockMeUp(loser, 50, 1, winner);
					}

					loser.anus++;
					seX(loser, anal, winner, 'penetrative');
				} else if (canDoVaginal(loser)) {
					r.push(winnerPenetrates(cunt));

					if (canPenetrate(winner) && canImpreg(loser, winner, !fertKnown(loser))) {
						r.push(loserProtest);

						tryKnockMeUp(loser, 50, 0, winner);
					}

					seX(loser, vaginal, winner, 'penetrative');
				} else if (canDoAnal(loser)) {
					r.push(winnerPenetrates(anus));

					if (canPenetrate(winner) && canImpreg(loser, winner, !fertKnown(loser))) {
						r.push(loserProtest);

						tryKnockMeUp(loser, 50, 1, winner);
					}

					seX(loser, anal, winner, 'penetrative');
				} else {
					r.push(facefuck);

					seX(loser, oral, winner, 'penetrative');
				}
			}

			App.Events.addParagraph(parent, r);

			App.Events.addParagraph(parent, [...rape(), ...rapeEffects()]);

			r = [];
			if (winner.skill.combat < 60) {
				const experienceSpan = App.UI.DOM.makeElement("span", `提升了${his}的战斗技能。`, ["improvement"]);

				winner.skill.combat += 5 + Math.floor(0.5 * (winner.intelligence + winner.intelligenceImplant) / 32);
				r.push(`凭借在${V.pit.name}方面的经验，${winner.slaveName}已经 `, experienceSpan);
			}

			loser.counter.pitLosses++;

			winner.counter.pitWins++;


			V.pitFightsTotal++;

			App.Events.addParagraph(parent, r);

			/** @returns {Array<string|HTMLElement>} */
			function rape() {
				const repSpan = App.UI.DOM.makeElement("span", ``, ["reputation", "inc"]);

				const r = [];

				const {he, his, He} = getPronouns(winner);
				const {he: he2, his: his2, him: him2, girl: girl2} = getPronouns(loser);

				if (winner.sexualFlaw === "malicious") {
					r.push(`${winner.slaveName}活着就是为了折磨和侵犯奴隶。${He}将${loser.slaveName}用于${his} `, App.UI.DOM.makeElement("span", `pleasure`, ["devotion",
						"inc"]), ` 凶狠地扇打 ${him2}，掐 ${him2} 直到 ${he} 流血，并向观众炫耀。`);

					if (V.pit.audience !== "none") {
						repSpan.append(`greatly enjoys`);
						r.push(`The audience `, repSpan, ` the depraved spectacle.`);

						repX(50, "pit", winner);
					}

					winner.devotion++;
				} else if (winner.sexualFlaw === "abusive") {
					r.push(`${winner.slaveName}活着就是为了虐待和侵犯奴隶。${He}将${loser.slaveName}用于${his} `, App.UI.DOM.makeElement("span", `pleasure`, ["devotion",
						"inc"]), ` 无情地强奸${him2}，抽打${him2}直到${he2}变成深紫红色，并向旁观者炫耀。`);

					if (V.pit.audience !== "none") {
						repSpan.append(`greatly enjoys`);
						r.push(`The audience `, repSpan, ` the depraved spectacle.`);

						repX(50, "pit", winner);
					}

					winner.devotion++;
				} else if (winner.energy > 95) {
					r.push(`${winner.slaveName} 不必假装愿意强奸奴隶 ${girl2}。${He} 使用 ${loser.slaveName} 用于 ${his}`, App.UI.DOM.makeElement("span", `pleasure,`, ["devotion",
						"inc"]), ` 摸索${him2}，亲吻${his2}不情愿的嘴，并向观众炫耀。`);

					if (V.pit.audience !== "none") {
						repSpan.append(`greatly enjoys`);
						r.push(`The audience `, repSpan, ` the depraved spectacle.`);

						repX(50, "pit", winner);
					}

					winner.devotion++;
				} else if (winner.fetish === "sadist" && winner.fetishStrength > 60) {
					r.push(`${winner.slaveName} 不必假装愿意虐待和侵犯奴隶 ${girl2}。${He} 使用 ${loser.slaveName} 用于 ${his}`, App.UI.DOM.makeElement("span", `pleasure`, ["devotion",
						"inc"]), ` 残忍地扇打 ${him2}，掐 ${him2} 直到 ${he} 流血，并向观众炫耀。`);

					if (V.pit.audience !== "none") {
						repSpan.append(`greatly enjoys`);
						r.push(`The audience `, repSpan, ` the depraved spectacle.`);

						repX(50, "pit", winner);
					}

					winner.devotion++;
				} else if (winner.devotion > 75) {
					r.push(`${winner.slaveName}被奴役得如此彻底，以至于${he} `, App.UI.DOM.makeElement("span", `enjoys`, ["devotion",
						"inc"]), ` 赢得战斗并强奸 ${loser.slaveName}。`);

					if (V.pit.audience !== "none") {
						repSpan.append(`greatly enjoys`);
						r.push(`The audience `, repSpan, ` the depraved spectacle.`);

						repX(50, "pit", winner);
					}

					winner.devotion++;
				} else if (winner.devotion > 20) {
					r.push(`${winner.slaveName}理解了${his}的角色，并彻底强奸了${loser.slaveName}。`);

					if (V.pit.audience !== "none") {
						repSpan.append(`enjoys`);
						r.push(`The audience `, repSpan, ` the spectacle.`);

						repX(25, "pit", winner);
					}
				} else {
					r.push(`${winner.slaveName}不情愿，只是机械地顶入，以避免受到惩罚。 ${He} `, App.UI.DOM.makeElement("span", `resents`, ["devotion",
						"dec"]), ` 必须战斗和交配。`);

					if (V.pit.audience !== "none") {
						r.push(`观众几乎没怎么注意。`);
					}

					winner.devotion -= 2;
				}

				return r;
			}

			/** @returns {Array<string|HTMLElement>} */
			function rapeEffects() {
				const r = [];

				const {he, his, him, himself, He} = getPronouns(winner);
				const {he: he2, him: him2, He: He2} = getPronouns(loser);

				r.push(...winnerEffects(), ...loserEffects());

				if (loser.fetish !== "masochist" && loser.fetish !== "humiliation" && loser.sexualFlaw !== "self hating" && loser.relationship && loser.relationship < 5 && winner.ID === loser.relationshipTarget) {
					r.push(`战斗和强奸有 `, App.UI.DOM.makeElement("span", `damaged`, ["relationship",
						"dec"]), ` 奴隶之间的关系。`);
				}

				return r;

				/** @returns {Array<string|HTMLElement>} */
				function winnerEffects() {
					const r = [];

					if (winner.rivalry && loser.ID === winner.rivalryTarget) {
						r.push(`${He} `, App.UI.DOM.makeElement("span", `relishes`, ["devotion",
							"inc"]), `有机会虐待${he}所厌恶的${loser.slaveName}。`);

						winner.devotion += 5;
					} else if (winner.relationship && loser.ID === winner.relationshipTarget) {
						if (winner.devotion > 20) {
							r.push(`${He}接受不得不虐待${loser.slaveName}，并打算之后补偿${him2}。`);
						} else {
							r.push(`${He} `, App.UI.DOM.makeElement("span", `hates`, ["devotion",
								"dec"]), ` 不得不虐待 ${loser.slaveName}。`);

							winner.devotion -= 10;
						}
					} else if (areRelated(winner, loser)) {
						if (winner.devotion > 20) {
							r.push(`${He} 接受必须虐待 ${his} ${relativeTerm(winner, loser)}, ${loser.slaveName}，并计划之后向 ${him2} 补偿。`);
						} else {
							r.push(`${He} `, App.UI.DOM.makeElement("span", `hates`, ["devotion",
								"dec"]), `不得不虐待${his} ${relativeTerm(winner, loser)}，${loser.slaveName}。`);

							winner.devotion -= 10;
						}
					}

					if (winner.fetish === "sadist" && winner.fetishStrength > 90 && winner.sexualFlaw !== "malicious" && winner.devotion > 20) {
						r.push(`${He} noticed something while ${he} was raping ${loser.slaveName}; watching the way ${he2} 痛苦地扭动身体竟有种奇怪的满足感，因为 ${he} was making ${him2} suffer. ${winner.slaveName} cums powerfully at the mere thought; ${he} has become `, App.UI.DOM.makeElement("span", `对施加痛苦和折磨性成瘾。`, ["noteworthy"]));

						winner.sexualFlaw = "malicious";
					} else if (winner.fetish === "masochist" && winner.fetishStrength > 90 && winner.sexualFlaw !== "self hating" && winner.devotion < 20) {
						r.push(`${He} feels horrible after forcing ${himself} on ${loser.slaveName}; ${he} 才是应该受苦的人，而不是 ${him2}. ${winner.slaveName} has `, App.UI.DOM.makeElement("span", `陷入了真正的自我厌恶。`, ["noteworthy"]));

						winner.sexualFlaw = "self hating";
					} else if (winner.fetish === "dom" && winner.fetishStrength > 90 && winner.sexualFlaw !== "abusive" && winner.devotion > 20) {
						r.push(`${He} noticed something while ${he} was raping ${loser.slaveName}; watching the way ${he2} cowered before ${hasAnyArms(winner) ? `${his} raised palm` : `${him}`} 竟有种奇特的满足感，伴随每次用力抽插而来的痛苦呻吟也是如此。 ${winner.slaveName} cums powerfully at the mere thought; ${he} has become `, App.UI.DOM.makeElement("span", `性虐待成性，从强迫 ${himself} 与其他奴隶发生关系的刺激中获得快感。`, ["noteworthy"]));

						winner.sexualFlaw = "abusive";
					} else if (winner.behavioralFlaw === "none" && random(1, 100) < 5 && winner.devotion < 20) {
						r.push(`${He} 开始行动 `, App.UI.DOM.makeElement("span", `oddly`, ["flaw",
							"gain"]), `在战斗之后；不得不殴打并强奸另一个奴隶可能影响了${him}的心理状态。`);

						winner.behavioralFlaw = "odd";
					}

					return r;
				}

				/** @returns {Array<string|HTMLElement>} */
				function loserEffects() {
					const trustSpan = App.UI.DOM.makeElement("span", `fears`, ["trust", "dec"]);

					const r = [];

					if (loser.sexualFlaw === "self hating") {
						r.push(`${loser.slaveName} 感觉 ${he2} `, App.UI.DOM.makeElement("span", `deserved this.`, ["devotion",
							"inc"]));

						loser.devotion += 5;
					} else if (loser.fetish === "masochist" && loser.fetishStrength > 60 && loser.fetishKnown) {
						r.push(`${loser.slaveName} `, App.UI.DOM.makeElement("span", `gets off`, ["devotion",
							"inc"]), ` 因遭到殴打和猥亵。`);

						loser.devotion += 5;
					} else if (loser.fetish === "humiliation" && loser.fetishStrength > 60 && loser.fetishKnown) {
						r.push(`${loser.slaveName} `, App.UI.DOM.makeElement("span", `enjoys`, ["devotion",
							"inc"]), `公开被殴打和强奸的屈辱。`);

						loser.devotion += 5;
					} else if (loser.devotion < 50) {
						r.push(`${loser.slaveName} `, App.UI.DOM.makeElement("span", `resents`, ["devotion",
							"dec"]), ` 被殴打和猥亵，并且 `, trustSpan, ` 这还会再次发生。`);

						loser.devotion -= 10;
						loser.trust -= 10;
					}

					if (loser.rivalry && winner.ID === loser.rivalryTarget) {
						r.push(`${He2} is `, App.UI.DOM.makeElement("span", `embarrassed`, ["devotion",
							"dec"]), `通过输给并被 ${winner.slaveName} 强奸，而 ${he2} 不喜欢 ${winner.slaveName}，以及`, trustSpan, ` 这还会再次发生。`);

						loser.devotion -= 10;
						loser.trust -= 10;
					} else if (loser.relationship && winner.ID === loser.relationshipTarget) {
						if (loser.devotion > 20) {
							r.push(`${He2} 接受 ${winner.slaveName} 必须强奸 ${him2}。`);
						} else {
							r.push(`${He2} `, App.UI.DOM.makeElement("span", `hates`, ["devotion",
								"dec"]), `不得不接受来自${winner.slaveName}的强奸，和`, trustSpan, ` 这还会再次发生。`);

							loser.devotion -= 10;
							loser.trust -= 10;
						}
					} else if (areRelated(loser, winner)) {
						if (loser.devotion > 20) {
							r.push(`${He2} accepts ${his} ${relativeTerm(loser, winner)}, ${winner.slaveName}, having to rape ${him2}, but ${he2} `, trustSpan, ` 这还会再次发生。`);

							loser.trust -= 10;
						} else {
							r.push(`${He2} `, App.UI.DOM.makeElement("span", `hates`, ["devotion",
								"dec"]), ` 必须接受来自 ${his} ${relativeTerm(loser, winner)}, ${winner.slaveName}, 和 的强奸。`, trustSpan, ` 这还会再次发生。`);

							loser.devotion -= 10;
							loser.trust -= 10;
						}
					}

					if (loser.fetish === "masochist" && loser.fetishStrength > 90 && loser.sexualFlaw !== "self hating") {
						r.push(`${He2}在遭受虐待和侵犯后竟感到莫名满足；毕竟，该受苦的是${he2}。${loser.slaveName}已经 `, App.UI.DOM.makeElement("span", `陷入了真正的自我厌恶。`, ["flaw",
							"gain"]));
						loser.sexualFlaw = "self hating";
					} else if (loser.behavioralFlaw === "none" && random(1, 100) < 5 && loser.devotion < 20) {
						r.push(`${He2} 开始行动 `, App.UI.DOM.makeElement("span", `oddly`, ["flaw",
							"gain"]), ` 战斗之后；失败和被强奸可能对 ${him2} 的心理造成了影响。`);

						loser.behavioralFlaw = "odd";
					}

					return r;
				}
			}
		}

		// Helper Functions

		/** @returns {boolean} Returns true if slave1 won */
		function getWinner() {
			// at equal deadliness, the fighters each have a 50% chance to win
			// deadliness difference of 0.5: 60% chance of the stronger fighter winning
			// deadliness difference of 1.0: 70% for the stronger fighter
			// deadliness difference of 2.0: 80% for the stronger fighter
			// deadliness difference of 4.0: 95% for the stronger fighter
			// deadliness difference of 7.0 or higher: 99% for the stronger fighter
			const limit = 99;
			const steepness = 0.8;

			// roll against the probability that the first fighter wins
			return random(1, 100) < fightProbability(deadliness(slave1).value, deadliness(slave2).value, limit, steepness);
		}
	}

	introCombatants(slave1, slave2) {
		return [`这场战斗发生在`, App.UI.DOM.slaveDescriptionDialog(slave1), `and`,
			App.UI.DOM.combineNodes(contextualIntro(slave1, slave2, true), ".")];
	}
};
