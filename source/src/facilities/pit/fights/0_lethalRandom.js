/** Lethal 1v1 between random slaves. */
App.Facilities.Pit.Fights.LR1v1 = class extends App.Facilities.Pit.Fights.BaseFight {
	fightDescription() {
		const f = new DocumentFragment();
		f.append("1-vs-1 fight between ", App.UI.DOM.slaveDescriptionDialog(getSlave(this.actors[0])), ` and `,
			contextualIntro(getSlave(this.actors[0]), getSlave(this.actors[1]), true), ".");
		return f;
	}

	get lethal() {
		return true;
	}

	get impact() {
		return 5;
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

		/** @param {DocumentFragment} parent */
		function intro(parent) {
			const r = [];

			App.Events.drawEventArt(node, [slave1, slave2], "no clothing");

			r.push(...that.introCombatants(slave1, slave2));

			if (V.pit.audience === "none") {
				r.push(`你独自留在坑洞上方，只能看着他们在私密中互相杀戮、死去。`);
			} else if (V.pit.audience === "free") {
				r.push(`你的宾客围在坑边，开着玩笑下着注，既紧张又兴奋，因为马上就要目睹一名奴隶死去。`);
			} else {
				r.push(`围观者沿着坑边排开，下注争吵，紧张又兴奋地期待着近距离目睹一名奴隶死去。`);
			}

			if (FutureSocieties.isActive('FSRomanRevivalist')) {
				r.push(`他们 `, App.UI.DOM.makeElement("span", `passionately approve`, ['reputation',
					'inc']), ` 你举办奴隶间致死搏斗的行为；这助长了关于公共活动应当为何的古代观念。`);

				repX(20 * V.FSSingleSlaveRep * (V.arcologies[0].FSRomanRevivalist / V.FSLockinLevel), "pit");
				V.arcologies[0].FSRomanRevivalist += (0.4 * V.FSSingleSlaveRep);
			} else if (FutureSocieties.isActive('FSAztecRevivalist')) {
				r.push(`他们 `, App.UI.DOM.makeElement("span", `approve`, ['reputation',
					'inc']), ` 你举办致死搏斗的行为；这助长了鲜血必须如古代那般流淌的观念。`);

				repX(10 * V.FSSingleSlaveRep * (V.arcologies[0].FSAztecRevivalist / V.FSLockinLevel), "pit");
				V.arcologies[0].FSAztecRevivalist += (0.2 * V.FSSingleSlaveRep);
			}

			r.push(`你回顾规则——战斗者将使用各自选择的剑，决斗至死；若未分出胜负，两名斗士都将被处决。胜者将赢得整整两天休息，更不用说还能继续活命。在发话之前，你花了一点时间再次打量你的斗士们。毕竟，这很可能是你最后一次见到他们中的某一个活着。`);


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
				willingness(),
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
			);

			if (V.debugMode) {
				r.push(App.UI.DOM.combineNodes("(Deadliness: ", DeadlinessTooltip(fighter), ")"));
			}

			App.Events.addParagraph(parent, r);

			/** @returns {string} */
			function confidence() {
				if (fighter.fetish === Fetish.MINDBROKEN) {
					return `${fighter.slaveName}已经彻底崩溃，不在乎${he}是死是活；`;
				} else if (fighterDeadliness > 5) {
					return `${fighter.slaveName}显得非常自信；`;
				} else if (fighterDeadliness > 3) {
					return `${fighter.slaveName} 似乎有些紧张，但还是让 ${himself} 镇定下来；`;
				} else if (fighterDeadliness > 1) {
					return `${fighter.slaveName} 似乎犹豫不决；`;
				} else {
					return `${fighter.slaveName}显然吓坏了，如果坑里有出路的话可能会逃跑；`;
				}
			}

			/** @returns {string} */
			function willingness() {
				if (fighter.fetish === Fetish.MINDBROKEN) {
					return `${he} 对杀戮的前景也同样漠不关心。`;
				} else if (fighter.devotion > 95) {
					return `${he}显然愿意尽${his}最大努力为你杀人。`;
				} else if (fighter.fetish === "sadist" && fighter.fetishKnown && fighter.fetishStrength > 60) {
					return `杀戮的前景似乎并不让${him}担心。`;
				} else if (fighter.devotion > 50) {
					return `${he} 显然不想杀人，但会按你的命令行事。`;
				} else if (fighter.devotion > -20) {
					return `${he}显然对杀人的前景感到不快，但知道另一条路就是死亡。`;
				} else {
					return `${he} 知道不是你死就是我亡，为了活下去，${his} 放下了对你的仇恨。`;
				}
			}

			/** @returns {string|undefined} */
			function skill() {
				if (fighter.skill.combat > 30) {
					return `${His}握${his}剑的手法稳健自如。`;
				}
			}

			/** @returns {string|undefined} */
			function age() {
				if (V.AgePenalty !== 0) {
					if (fighter.physicalAge >= 100) {
						return `${He}似乎在某种程度上已做好赴死的准备。`;
					} else if (fighter.physicalAge >= 85) {
						return `${He}尽量不在战斗前浪费${his}体力，知道${his}年事已高，${him}不可能再有第二次喘息的机会。`;
					} else if (fighter.physicalAge >= 70) {
						return `${He}在${his}的高龄下，仍尽${he}所能扶稳${himself}。`;
					}
				}
			}

			/** @returns {string} */
			function muscles() {
				if (fighter.muscles > 95) {
					return `${He}挥舞着一把巨大的双手剑，几乎没几个人能举得动。`;
				} else if (fighter.muscles > 30) {
					return `${He}强壮到足以使用一把杂种剑。`;
				} else if (fighter.muscles > 5) {
					return `${He} 选择了一把适合${his}力量的长剑。`;
				} else if (fighter.muscles < -95) {
					return `${He} 选了一把简陋的匕首；即便如此，${he} 也几乎挥不动它。`;
				} else if (fighter.muscles < -30) {
					return `${He} 选择了一把匕首，这是${he}能使用的最重的武器。`;
				} else if (fighter.muscles < -5) {
					return `${He} 选了一把短剑，尽管几乎连举都举不起来。`;
				} else {
					return `${He}选择了一把短剑，这是${he}能拿得动的最重的武器。`;
				}
			}

			/** @returns {string|undefined} */
			function height() {
				if (fighter.height > 170) {
					return `${His}的身高让${him}在触及范围上占优势。`;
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
					return `${His} extreme weight nearly immobilizes ${him}. ${He} 挣扎着移动，更不用说战斗了。`;
				} else if (fighter.weight > 160) {
					return `${His} 极端的体重使 ${his} 的活动能力和关节活动范围受到限制，令 ${him} 成为容易下手的目标。`;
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
					return `${He} 疲惫不堪，削弱了 ${he} 精准命中所需的力量。`;
				} else if (fighter.health.tired > 30) {
					return `${He}很疲惫，挨打的可能比打人的可能更大。`;
				}
			}

			/** @returns {string|undefined} */
			function pregnancy() {
				if (fighter.pregKnown || fighter.bellyPreg > 1500) {
					if (fighter.bellyPreg > 750000) {
						return `${His} monolithic pregnancy guarantees ${his} and ${his} many, many children's deaths; not only is ${he} on the verge of splitting open, but it is an unmissable, indefensible target. ${He} 连绕过那紧绷的隆起发动攻击都没有希望，更不用说阻止了 ${his} 对手。 ${He} is damned.`;
					} else if (fighter.bellyPreg > 600000) {
						return `${His} 的巨大怀孕几乎等于死刑；不仅 ${he} 有撑破的风险，而且这是一个无法忽视、无法防御的目标。${He} 一想到 ${his} 一窝后代的生命，就几乎无法保持镇定。`;
					} else if (fighter.bellyPreg > 450000) {
						return `${His} gigantic pregnancy practically damns ${him}; 它为……提供了一个绝无仅有、无从防守的目标 ${his} adversary. ${He} can barely keep it together while thinking about the lives of ${his} 育雏。`;
					} else if (fighter.bellyPreg > 300000) {
						return `${His}巨大的孕肚妨碍了${his}的行动，并极大阻碍了${him}。${He}苦苦思索${he}究竟该如何开始保护它免受伤害。`;
					} else if (fighter.bellyPreg > 150000) {
						return `${His}巨大的孕期阻碍了${his}的行动，并使${him}大大减速。${He}尽量不去想有多少生命正依赖着${him}。`;
					} else if (fighter.bellyPreg > 100000) {
						return `${His}巨大的肚子挡住了${his}的去路，并压得${him}步履沉重。${He}为${his}许多孩子的性命感到惊恐万分。`;
					} else if (fighter.bellyPreg > 10000) {
						return `${His} huge belly gets in ${his} way and weighs ${him} down. ${He} is terrified for the ${fighter.pregType > 1 ? `lives of ${his} children` : `life of ${his} child`}.`;
					} else if (fighter.bellyPreg > 5000) {
						return `${His}进入孕晚期让${him}效率大打折扣，更不用说还为${his}孩子担惊受怕${fighter.pregType > 1 ? `ren` : ``}.`;
					} else if (fighter.bellyPreg > 1500) {
						return `${His} 日渐隆起的孕肚让 ${him} 分心，担忧着 ${him} 体内孕育的生命。`;
					} else {
						return `在${him}体内刚刚开始孕育的生命使${him}在战斗中分心。`;
					}
				} else if (fighter.bellyImplant > 1500) {
					if (fighter.bellyImplant > 750000) {
						return `${His} monolithic, ${fighter.bellyImplant}cc implant-filled belly guarantees ${his} death; not only is ${he} on the verge of splitting open, but it is an unmissable, indefensible target that threatens to drag ${him} to the ground. ${He} 连绕过那紧绷的隆起发动攻击都没有希望，更不用说阻止了 ${his} 对手。`;
					} else if (fighter.bellyImplant > 600000) {
						return `${His} titanic, ${fighter.bellyImplant}cc 植入物撑满的腹部几乎必然致死; ${he} can barely stand let alone fight. Not only is it cripplingly heavy, unwieldy and an easy target, but ${he} 能感觉到它正绷紧着勉强容纳被强行灌入的大量填充物。`;
					} else if (fighter.bellyImplant > 450000) {
						return `${His}那巨大的、装填了${fighter.bellyImplant}cc植入物的肚子几乎等于必死无疑；它为${his}对手提供了一个无法错过、无法防守的目标。`;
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
					return `${He} 感到阵痛。${His} ${fighter.pregType > 1 ? `children are` : `child is`}即将出生，却浑然不知这将意味着 ${fighter.pregType > 1 ?  的死亡`their` : `its`} mother.`;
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
					return `${His} 失去视力必死无疑。`;
				} else if (!canSeePerfectly(fighter)) {
					return `${His}的视力不佳使${him}成为较弱的战斗者。`;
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
						r.push(`${his}机械肢体的限制已被解除，使其变得致命。`);
					} else if (getLimbCount(fighter, 5) > 0) {
						r.push(`它们内置的武器已完全解除限制。`);
					}

					return r.join(' ');
				}
				if (hasAnyProstheticLimbs(fighter) && hasAnyQuadrupedLimbs(fighter)) {
					const r = [];

					r.push(`斗坑的灯光映在${his}的四足肢体上。${his}爪子上可伸缩的利爪已完全伸出，随时准备撕扯。`);
					return r.join(' ');
				}
			}
		}

		/** @param {DocumentFragment} parent */
		function fight(parent) {
			const r = [];

			r.push(`无论如何，两名奴隶都被使用了攻击性增强剂和抑制阻断剂；他们会拼死作战。`);

			const winnerDeadliness = deadliness(winner).value;
			const loserDeadliness = deadliness(loser).value;

			const {he, his, him, himself, girl, He} = getPronouns(winner);
			const {He: He2, he: he2, his: his2, him: him2, girl: girl2} = getPronouns(loser);

			if (!canSee(winner) && !canSee(loser)) {
				r.push(`${winner.slaveName} and ${loser.slaveName} are both blind, making the fight a staredown. Neither slave wants to make the first move, especially with the drowning cacophony coming from the jeering crowd. Slowly, ${winner.slaveName} moves forward, waving ${his} 把剑左右挥动，希望能找到 ${his} opponent before ${he} ${himself} gets found. ${loser.slaveName}'s sword clips the tip of ${winner.slaveName}'s setting off a surprisingly brutal series of slashes. The two slaves violently lay into each other, suffering more and more strikes as the struggle goes on. Less than a minute from first contact, both slaves are lying in their combined blood. As you begin to call it a draw, you notice ${winner.slaveName} start to stir. ${He} staggers to ${his} feet, coated in ${his} and ${loser.slaveName}'s blood, before dropping back to ${his} knees. It seems ${he} lived through this fight; odds aren't likely ${he}'ll do it again.`);

				healthDamage(winner, 50);
				success = 0.25;

				if (V.pit.audience === "free") {
					r.push(`The audience is `,
						App.UI.DOM.makeElement("span", `surprised`, ['reputation', 'inc']),
						`被站了这么久之后的突然暴力吓了一跳。`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众对这么久无所事事之后突然发生的暴力感到惊讶，而你的 `,
						App.UI.DOM.makeElement("span", `cut of the betting`, ['cash', 'inc']),
						` is modest.`);
				}
			} else if (winnerDeadliness > (loserDeadliness + 1) && getArmCount(winner, 6) > 1) {
				r.push(`随着你一声令下，两名斗士相互靠近。${winner.slaveName}没有携带剑，只是举起${his}双手，但这双手本身就是可怕的现代武器。${loser.slaveName}试探性地横扫一击，但${winner.slaveName}用一只手抓住了${his2}的刀刃，伴随着金属相刮的尖啸将它滑到剑柄，然后干脆利落地折断了刀刃。${loser.slaveName} ${canSee(loser) ? `watches this` : `freezes in place`}, 目瞪口呆，随后恢复镇定并再次摆出战斗姿态。${winner.slaveName} 设法用${his}自己的赛博义体触碰到${his}对手裸露的皮肤，以电击使${loser.slaveName}失去行动能力。趁${loser.slaveName}暂时被击晕时，${winner.slaveName}以致命力量击中${loser.slaveName}的头部，压碎了${his}对手的头骨。尽管战斗很短，`);

				success = 0.5;

				if (V.pit.audience === "free") {
					r.push(`the audience is `,
						App.UI.DOM.makeElement("span", `very impressed`, ['reputation', 'inc']),
						` by the display.`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众对这场展示印象深刻，而你的 `,
						App.UI.DOM.makeElement("span", `cut of the betting`, ['cash', 'inc']),
						` is quite good.`);
				}
			} else if (winnerDeadliness > (loserDeadliness + 1) && getArmCount(winner, 5) > 1) {
				r.push(`在你的一声令下，两名斗士向彼此逼近。${winner.slaveName} 在 ${he} 走近时放下 ${his} 的剑，只举起 ${his} 的双手，但这双手本身就是可怕的现代武器。${loser.slaveName} 试探性地横扫一剑，但 ${winner.slaveName} 单手抓住 ${his2} 的剑刃，随着金属与金属摩擦的尖啸将其滑到剑柄，然后干净利落地折断剑刃。就在 ${loser.slaveName} 目瞪口呆地看着这一切时，${winner.slaveName} 一只温柔的手托在 ${his2} 的下巴下，然后伸出那条手臂内置的刀刃，向上刺穿 ${his} 对手的头颅。虽然这场战斗很短，`);

				success = 0.5;

				if (V.pit.audience === "free") {
					r.push(`the audience is `,
						App.UI.DOM.makeElement("span", `very impressed`, ['reputation', 'inc']),
						` by the display.`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众对这场展示印象深刻，而你的 `,
						App.UI.DOM.makeElement("span", `cut of the betting`, ['cash', 'inc']),
						` is quite good.`);
				}
			} else if (!canSee(winner)) {
				r.push(`${winner.slaveName} 稳住 ${himself} 的心神，专注倾听 ${loser.slaveName} 急促的呼吸。${He} 准备好 ${himself}，知道 ${he} 只有一次活命的机会。${loser.slaveName} 迈着沉重的步伐冲向 ${him}，完全准备好屠杀这个无助的斗士。${winner.slaveName} 将一切押在一次高位斩击上，这一斩将 ${loser.slaveName} 毫无防备的脖颈整个劈开。${winner.slaveName} 瘫倒在地，清楚地听着 ${loser.slaveName} 最后的咕噜声，而剑 `,
					App.UI.DOM.makeElement("span", `牢牢地贴在${his}的侧面。`, ['health', 'dec']),
					`这次 ${He} 勉强活了下来，但 ${he} 怀疑 ${he} 能否再来一次。`);

				healthDamage(winner, 80);
				success = 2;

				if (V.pit.audience === "free") {
					r.push(`The audience is `,
						App.UI.DOM.makeElement("span", `awestruck`, ['reputation', 'inc']),
						`被盲目的${girl}的胜利所`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众对盲眼${girl}的胜利感到震撼，而你的 `,
						App.UI.DOM.makeElement("span", `cut of the betting`, ['cash', 'inc']),
						` is enormous.`);
				}
			} else if (!canSee(loser)) {
				r.push(`${winner.slaveName} 对 ${loser.slaveName} 胡乱挥砍叹了口气，冷静地绕着惊慌失措的奴隶踱步。${he} 一个迅捷的俯冲，将 ${his} 的刀刃埋入 ${loser.slaveName} 的后背，终结了可怜的 ${girl2} 的挣扎。`);

				success = -0.1;

				if (V.pit.audience === "free") {
					r.push(`The audience is `, App.UI.DOM.makeElement("span", `annoyed`, ["reputation",
						"dec"]), `因这场战斗白白浪费。`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众觉得这场打斗令人尴尬，而你的`, App.UI.DOM.makeElement("span", `cut of the betting`, ['cash',
						'dec']), ` is pitiful.`);
				}
			} else if (winnerDeadliness > (loserDeadliness + 3)) {
				if (winner.skill.combat > 30) {
					r.push(`${winner.slaveName} 想要获胜，${he} 以猛烈的攻击拉开战斗。${loser.slaveName} 勉强举起 ${his2} 的剑刃，伴随着一声清脆的碰撞和几点火花挡住了这一击，但这样做却让 ${his2} 的腹部空门大开，也遮蔽了 ${his2} 的视线，使 ${he2} 对随后的横向斩击毫无准备，这一斩将 ${his2} 的肚子整个剖开。受创的 ${girl2} 倒下，虚弱地试图把 ${his2} 的内脏推回原位。不知是出于仁慈还是想尽快了结，${winner.slaveName} 迅速砍下了垂死的 ${girl2} 的头颅。`);

					success = 0.2;

					if (V.pit.audience === "free") {
						r.push(`The audience is `,
							App.UI.DOM.makeElement("span", `reasonably impressed`, ['reputation', 'inc']),
							` by the gore.`);
					} else if (V.pit.audience === "paid") {
						r.push(`观众对这片血腥颇为印象深刻，而你的`,
							App.UI.DOM.makeElement("span", `cut of the betting`, ['cash', 'inc']),
							` is reasonable.`);
					}
				} else {
					r.push(`${winner.slaveName} wants to win and is confident ${he} will, but ${he} 并不太确定该怎么做。 ${He} fights cautiously, swinging ${his} sword in powerful but inaccurate strokes. It is only a matter of time before one of these strikes gets through; 值得注意的是，与其击中了什么 ${he} aimed at, ${winner.slaveName} accidentally opens a massive gash down ${loser.slaveName}'s thigh. Realizing ${he2} has to do something, ${loser.slaveName} 发动绝望的反击，一边鲜血直流 ${he2} goes. ${winner.slaveName} 惊慌失措，未能挡下最后几次反击中的一次，随即因失血而结束了攻击，承受了 `, App.UI.DOM.makeElement("span", `terrible cut`, ['health',
						'dec']), `……一直延伸到${his}的肩膀。只剩一条手臂，${winner.slaveName}不得不把结束战斗变成一场又长又吵的屠杀。`);

					healthDamage(winner, 20);
					success = 0.2;

					if (V.pit.audience === "free") {
						r.push(`The audience is `,
							App.UI.DOM.makeElement("span", `reasonably impressed`, ['reputation', 'inc']),
							` by the blood.`);
					} else if (V.pit.audience === "paid") {
						r.push(`观众对这番流血颇为印象深刻，而你的`,
							App.UI.DOM.makeElement("span", `cut of the betting`, ['cash', 'inc']),
							` is reasonable.`);
					}
				}
			} else if (winner.skill.combat > 30 && loser.skill.combat > 30) {
				r.push(`随着你一声令下，两名战斗者警惕地靠近对方，两人都知道对方相当有实力。不久，他们便你来我往地刺击与格挡、挥砍与招架。${winner.slaveName}被缓缓逼退，于是${he}决定改变战斗的性质。尝试三次后，${he}成功迫使${loser.slaveName}近身，并承受了`, App.UI.DOM.makeElement("span", `nearly severed ear`, ['health',
					'dec']), ` as ${he} does. ${loser.slaveName} realizes ${he2} only retains an advantage at long range but cannot back up fast enough to avoid close combat. ${loser.slaveName} is forced back fast enough that ${he2} trips; ${he2}'s barely fallen on ${his2} back before ${he2} 因震惊与痛苦而发出闷哼，带着惊愕的神情死去，此时 ${he2} 盯着从身上刺出的剑 ${his2} 胸口。`);

				success = 0.5;

				if (V.pit.audience === "free") {
					r.push(`The audience is `,
						App.UI.DOM.makeElement("span", `very impressed`, ['reputation', 'inc']),
						` 由专家战斗。`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众对这场高手对决印象深刻，而你的 `,
						App.UI.DOM.makeElement("span", `cut of the betting`, ['cash', 'inc']),
						` is quite good.`);
				}
			} else if (winner.height - loser.height < -10) {
				r.push(`${winner.slaveName} 意识到 ${loser.slaveName} 的翼展让 ${him2} 拥有巨大的攻击距离优势。${He} 径直突入，拿下了 `, App.UI.DOM.makeElement("span", `头皮上的擦伤`, ['health',
					'dec']), `但仍不顾一切地向前逼近。${loser.slaveName}看穿了${his2}对手的意图，向后退去，但擂台很小，没有多少退让的空间。当${his2}的后背撞上软垫墙时，${winner.slaveName}瞄准一记开膛的劈砍，${loser.slaveName}奋力格挡。${He2}勉强挡住了，但墙壁挡住了${his2}的剑尖，所以只能用${his2}的手腕，而不是${his2}的剑来架住。锋利的刀刃几乎将关节整个斩断，令${him2}痛苦不堪，彻底失去防御能力。${winner.slaveName}将${his2}的头按在墙上，把${his2}的喉咙一直割到脊柱。`);

				success = 0.2;

				if (V.pit.audience === "free") {
					r.push(`The audience is `,
						App.UI.DOM.makeElement("span", `reasonably impressed`, ['reputation', 'inc']),
						` by the blood.`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众对这番流血颇为印象深刻，而你的`,
						App.UI.DOM.makeElement("span", `cut of the betting`, ['cash', 'inc']),
						` is reasonable.`);
				}
			} else if (winner.muscles > 30) {
				r.push(`${winner.slaveName}肌肉极其发达，以至于${he}实际上因${his}缺乏速度和灵活性而行动受阻。不过${loser.slaveName}确实惧怕${his2}的力量，因此${he2}尽${he2}所能地试图保持距离。他们刀剑相交的少数几次更加坚定了这种策略，因为${winner.slaveName}能带着轻蔑轻松地将${his}对手的格挡拨开。这场战斗持续了很久很久，但${loser.slaveName}为活下来所耗费的力气，比${winner.slaveName}继续挥砍所耗费的还要多。最终，气喘吁吁、泪流满面的${loser.slaveName}绊倒了，没能及时挣扎着用${his2}双脚站起。${his2}疲惫的对手用了数记过顶的屠夫式劈砍才终结了战斗。`);

				success = 0.05;

				if (V.pit.audience === "free") {
					r.push(`The audience is `,
						App.UI.DOM.makeElement("span", `reasonably impressed`, ['reputation', 'inc']),
						` 被这力量展示`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众对这场力量展示相当印象深刻，而你的 `,
						App.UI.DOM.makeElement("span", `cut of the betting`, ['cash', 'inc']),
						` is reasonable.`);
				}
			} else if (loser.belly > 300000) {
				r.push(`${winner.slaveName}太想活下去了，以至于${he}采取了一条极其残忍的取胜捷径。战斗一开始，${he}就迅速横切${loser.slaveName}那硕大的肚子，那肚子太大，根本不可能护住。${loser.slaveName}的肚子像爆裂的水气球一样裂开，溅了${winner.slaveName}一身`);

				if (loser.pregType > 0) {
					r.push(`血。${loser.slaveName} 瘫倒进从 ${his2} 身体里释放出的器官和婴儿堆中。`);
				} else if (loser.bellyImplant > 0) {
					r.push(`血液和填充物。${loser.slaveName}瘫倒进从${his2}身体里流出的器官和液体形成的水洼中。`);
				} else {
					r.push(`血和${loser.inflationType}。${loser.slaveName}瘫倒进从${his2}身体里流出的器官和液体形成的一滩中。`);
				}

				r.push(`${winner.slaveName}走到流血不止的奴隶身边，迅速割开${his2}的喉咙。`);

				success = 0.1;

				if (V.pit.audience === "free") {
					r.push(`the audience is `,
						App.UI.DOM.makeElement("span", `not very impressed`, ['reputation', 'inc']),
						` by this easy kill.`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众对这次轻松的击杀印象不深，而你的 `,
						App.UI.DOM.makeElement("span", `cut of the betting`, ['cash', 'inc']),
						` is unimpressive.`);
				}
			} else if (loser.boobs > 1200) {
				r.push(`${winner.slaveName} 采取了一条极其简单的取胜捷径。战斗开始的瞬间，${he} 径直划过 ${loser.slaveName} 那对 ${his2} 巨乳，那对乳房太大以至于无法有效防御。${loser.slaveName} 下意识地丢下 ${his2} 的剑，去捂住 ${his2} ${hasBothArms(loser) ? `hands` : `hand`} over ${his2} ruined breasts, gushing blood${loser.boobsImplant > 400 ? ` and implant fluid` : ``}. ${winner.slaveName}的后续动作既不巧妙，也谈不上精心策划，但很有效。${He}从侧面击中分心的${girl2}的脖子，几乎将${his2}的头从${his2}的身体上分开，但并未完全分开。`);

				success = 0.1;

				if (V.pit.audience === "free") {
					r.push(`The audience is `,
						App.UI.DOM.makeElement("span", `not very impressed`, ['reputation', 'inc']),
						` by this easy kill.`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众对这次轻松的击杀印象不深，而你的 `,
						App.UI.DOM.makeElement("span", `cut of the betting`, ['cash', 'inc']),
						` is unimpressive.`);
				}
			} else if (loser.dick > 0) {
				r.push(`${winner.slaveName} 如此渴望活下去，以至于 ${he} 采取了一条极其残暴的捷径来取胜。战斗一开始，${he} 就愤怒地朝 ${loser.slaveName} 的脸挥拳。${loser.slaveName} 本能地举起 ${his2} 的剑格挡，这时 ${winner.slaveName} 干脆一脚踢在 ${him2} 的命根子上。${loser.slaveName} 像断了线的木偶一样倒下，${his2} 的嘴无声地一张一合，眼泪从 ${his2} 紧闭的双眼中渗出。${winner.slaveName} 走到趴在地上的奴隶跟前，毫不费力地割开了 ${his2} 的喉咙。`);

				success = 0.1;

				if (V.pit.audience === "free") {
					r.push(`The audience is `,
						App.UI.DOM.makeElement("span", `not very impressed`, ['reputation', 'inc']),
						` by this easy kill.`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众对这次轻松的击杀印象不深，而你的 `,
						App.UI.DOM.makeElement("span", `cut of the betting`, ['cash', 'inc']),
						` is unimpressive.`);
				}
			} else {
				r.push(`${winner.slaveName} 如此渴望活下去，以至于 ${he} 采取了一条极其残暴的捷径来取胜。战斗一开始，${he} 就愤怒地朝 ${loser.slaveName} 的脸挥拳。${loser.slaveName} 本能地举起 ${his2} 的剑格挡，这时 ${winner.slaveName} 干脆一脚踢在 ${him2} 的阴部。${loser.slaveName} 像断了线的木偶一样倒下，${his2} 的嘴无声地一张一合，眼泪从 ${his2} 紧闭的双眼中渗出。${winner.slaveName} 走到趴在地上的奴隶跟前，毫不费力地割开了 ${his2} 的喉咙。`);

				success = 0.1;

				if (V.pit.audience === "free") {
					r.push(`The audience is `,
						App.UI.DOM.makeElement("span", `not very impressed`, ['reputation', 'inc']),
						` by this easy kill.`);
				} else if (V.pit.audience === "paid") {
					r.push(`观众对这次轻松的击杀印象不深，而你的 `,
						App.UI.DOM.makeElement("span", `cut of the betting`, ['cash', 'inc']),
						` is unimpressive.`);
				}
			}

			App.Events.addParagraph(parent, r);
		}

		/** @param {DocumentFragment} parent */
		function postFight(parent) {
			const r = [];

			const {he, his, him, himself, He} = getPronouns(winner);
			const {sister: sister2} = getPronouns(loser);
			const mindbrokenSpan = App.UI.DOM.makeElement("span", `no longer capable`, ["red"]);

			r.push(`你让获胜的 ${winner.slaveName} 走出坑洞；随着肾上腺素、药物和恐惧逐渐消退，${he} 浑身颤抖。`);

			if (winner.fetish === Fetish.MINDBROKEN) {
				r.push(`${He}在今天之前就已经彻底崩溃，所以${he}不会因用${his}自己的${hasBothArms(winner) ? 杀人而受到严重影响`hands` : `hand`}.`);
			} else if (winner.devotion > 95) {
				r.push(`${He} 对你如此崇拜，以至于在 ${his} 自己的内心清单中——那些 ${he} 心甘情愿做过、也愿意再次为你去做的事——${he} 并不认为杀死 ${loser.slaveName} 有什么特别之处。`);
			} else if (winner.devotion > 80) {
				r.push(`${He}永远不会忘记杀死了${loser.slaveName}，用的是${his}自己的${hasBothArms(winner) ?`hands` : `hand`}. ${he}要想与${himself}共存，唯一的办法是 `, App.UI.DOM.makeElement("span", `将${his}的意志归入你的意志，`, ["devotion",
					"inc"]), ` 告诉${himself}那场杀戮是为了侍奉和服从你。`);

				winner.devotion += 10;
			} else if (winner.fetish === "sadist" && winner.fetishKnown && winner.fetishStrength > 60) {
				r.push(`${He}已更深地陷入残忍、冷酷以及对其他奴隶生命价值的彻底漠视。今后，${he}甚至 `, App.UI.DOM.makeElement("span", `不太可能质疑`, ["devotion",
					"inc"]), ` 即使是最令人发指的命令。`);

				winner.devotion += 10;
			} else if (winner.devotion > 50) {
				r.push(`${He}永远不会忘记杀死了${loser.slaveName}，用的是${his}自己的${hasBothArms(winner) ?`hands` : `hand`}. ${he}要想与${himself}共存，唯一的办法是告诉${himself}，那次杀戮是奉你的命令执行的。`);
			} else {
				r.push(`${He}永远不会忘记杀死了${loser.slaveName}，用的是${his}自己的${hasBothArms(winner) ?`hands` : `hand`}. ${he}要想与${himself}共存，唯一的办法是 `, App.UI.DOM.makeElement("span", `blame you,`, ["devotion",
					"dec"]), ` 告诉 ${himself}，若 ${he} 想活下去，杀戮是你给 ${him} 的唯一选择。`);

				winner.devotion -= 10;
			}

			if (winner.fetish !== "sadist") {
				if (random(1, 100) > 50) {
					r.push(`残忍与冷酷渗透进 ${his} 的性欲中；${he} 已经变成了一个 `, App.UI.DOM.makeElement("span", `bloody sadist.`, ["fetish",
						"gain"]));

					winner.fetish = "sadist";
					winner.fetishKnown = 1;
					winner.fetishStrength = 65;
				}
			}

			if (winner.rivalry && loser.ID === winner.rivalryTarget) {
				if (winner.devotion > 75) {
					r.push(`${He} 对奴隶生命的低贱价值如此坦然接受，以至于 ${he} `, App.UI.DOM.makeElement("span", `is pleased`, ["devotion",
						"inc"]), ` 杀死了 ${his} 的对手 ${loser.slaveName}。`);

					winner.devotion += 4;
				}
			} else if (winner.relationship && loser.ID === winner.relationshipTarget) {
				if (winner.devotion > 95) {
					r.push(`${He} 对你如此崇拜，以至于 ${he} 把 ${his} 唯一的朋友死于 ${his} 自己之手视为一种 `, App.UI.DOM.makeElement("span", `honorable`, ["devotion",
						"inc"]), `终结他们注定失败的奴隶关系。`);

					winner.devotion += 4;
				} else {
					r.push(`${He}对${his}唯一的朋友死于${his}自己之手几乎没有什么反应。在接下来的日子里，事情变得清楚：这是因为${he}是`, mindbrokenSpan, ` 对任何事情做出情感层面的反应。永远不再。`);

					applyMindbroken(winner);
					winner.fetishKnown = 1;
				}
			} else if (isParentP(winner, loser) || isParentP(loser, winner)) {
				if (winner.devotion > 95) {
					r.push(`${He} 对你如此崇拜，以至于 ${he} 认为 ${his} ${relativeTerm(winner, loser)} 死在 ${his} 自己手中是一种 `, App.UI.DOM.makeElement("span", `honorable`, ["devotion",
						"inc"]), ` 终结他们注定毁灭的家庭。`);

					winner.devotion += 4;
				} else {
					r.push(`${He} 对 ${his} ${relativeTerm(winner, loser)} 死于 ${his} 自己之手几乎没有什么反应。在接下来的几天里，可以明显看出这是因为 ${he} 是 `, mindbrokenSpan, ` 对任何事情做出情感层面的反应。永远不再。`);

					applyMindbroken(winner);
					winner.fetishKnown = 1;
				}
			} else if (winner.sisters > 0) {
				switch (areSisters(winner, loser)) {
					case 1:
						if (winner.devotion > 95) {
							r.push(`${He} 对你如此崇拜，以至于 ${he} 认为 ${his} ${relativeTerm(winner, loser)} 死在 ${his} 自己手中是一种 `, App.UI.DOM.makeElement("span", `honorable`, ["devotion",
								"inc"]), ` 终结他们注定毁灭的家庭。`);

							winner.devotion += 4;
						} else {
							r.push(`${He} 对 ${his} ${relativeTerm(winner, loser)} 死于 ${his} 自己之手几乎没有什么反应。在接下来的几天里，可以明显看出这是因为 ${he} 是 `, mindbrokenSpan, ` 对任何事情做出情感层面的反应。永远不再。`);

							applyMindbroken(winner);
							winner.fetishKnown = 1;
						}
						break;
					case 2:
						if (winner.devotion > 90) {
							r.push(`${He} 对你如此崇拜，以至于 ${he} 认为 ${his} ${relativeTerm(winner, loser)} 死在 ${his} 自己手中是一种 `, App.UI.DOM.makeElement("span", `honorable`, ["devotion",
								"inc"]), ` 终结他们注定毁灭的家庭。`);

							winner.devotion += 4;
						} else {
							r.push(`${He} 对 ${his} ${relativeTerm(winner, loser)} 死于 ${his} 自己之手几乎没有什么反应。在接下来的几天里，可以明显看出这是因为 ${he} 是 `, mindbrokenSpan, ` 对任何事情做出情感层面的反应。永远不再。`);

							applyMindbroken(winner);
							winner.fetishKnown = 1;
						}
						break;
					case 3:
						if (winner.devotion > 85) {
							r.push(`${He} 对你如此崇拜，以至于 ${he} 认为 ${his} 的半血缘 ${sister2} 死在 ${his} 自己手中是一种 `, App.UI.DOM.makeElement("span", `honorable`, ["devotion",
								"inc"]), ` 终结他们注定毁灭的家庭。`);

							winner.devotion += 4;
						} else {
							r.push(`${He} is `, App.UI.DOM.makeElement("span", `utterly devastated`, ["devotion",
								"dec"]), ` 因被迫夺走${his}半${sister2}的生命而`);

							winner.devotion -= 50;
						}
						break;
				}
			}

			if (winner.skill.combat < 60) {
				const experienceSpan = App.UI.DOM.makeElement("span", `提升了${his}的战斗技能。`, ["improvement"]);

				winner.skill.combat += 5 + Math.floor(0.5 * (winner.intelligence + winner.intelligenceImplant) / 32);
				r.push(`凭借在 ${V.pit.name} 方面的致命经验，${winner.slaveName} 拥有 `, experienceSpan);
			}

			winner.counter.pitKills++;
			winner.counter.pitWins++;


			V.pitKillsTotal++;
			V.pitFightsTotal++;

			removeSlave(loser);

			App.Events.addParagraph(parent, r);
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
