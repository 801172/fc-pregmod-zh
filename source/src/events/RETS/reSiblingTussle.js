App.Events.RETSSiblingTussle = class RETSSiblingTussle extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.minimumSlaveAge < 18
		];
	}

	actorPrerequisites() {
		return [
			[ // event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				canStand,
				hasAnyArms,
				hasBothLegs,
				s => s.actualAge < 18,
				s => s.sisters > 0
			],
			[ // and her sibling
				s => s.fetish !== Fetish.MINDBROKEN,
				canStand,
				hasAnyArms,
				hasBothLegs,
				isSlaveAvailable,
				s => s.actualAge < 18,
				s => areSisters(getSlave(this.actors[0]), s) > 0, // sibling check
				s => App.Utils.jobForAssignment(getSlave(this.actors[0]).assignment).facility.employeesIDs().has(s.ID), // lives in the same facility
			]
		];
	}

	execute(node) {
		const [sib1, sib2] = this.actors.map(a => getSlave(a));
		const {
			he, his, him
		} = getPronouns(sib1);
		const {
			He2, he2, his2, him2
		} = getPronouns(sib2).appendSuffix("2");
		const hostFacility = App.Utils.jobForAssignment(getSlave(this.actors[0]).assignment).facility;

		App.Events.drawEventArt(node, [sib1, sib2], "no clothing");

		let t = [];
		t.push(`你正在做晨间巡视时，听到${hostFacility.name}的淋浴和更衣区传来一阵骚动。`);
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`就像大多数尚未掌握成熟冲突解决技巧的兄弟姐妹一样，`);
		t.push(App.UI.DOM.slaveDescriptionDialog(sib1));
		t.push(`and`);
		t.push(contextualIntro(sib1, sib2, true));
		t.push(`他们互相惹恼时有时会动手。今天因为一点小冒犯爆发了一场扭打。`);
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`他们周围的其他奴隶大多在匆忙准备一天的工作时忽略了他们，但仍然湿漉漉且赤裸的${sib1.slaveName}和${sib2.slaveName}确实引起了你的注意，因为他们互相击打、踢踹、撕扯着彼此的皮肤，汗水顺着他们的身体滑落，混杂着尿液与血液的痕迹在他们的大腿和腹部蔓延。你怀疑他们不会造成什么持久的伤害，也许释放一些敌意能量会让他们在一天中更顺从，但你也在考虑是否实施一些纪律措施可能是个好主意。`);
		App.Events.addParagraph(node, t);

		App.Events.addResponses(node, [
			new App.Events.Result("让他们亲吻和好", kissAndMakeUp), // don't认为那里's a need for an incest guard here, they'll break off early if necessary
			new App.Events.Result("一起惩罚他们", punish),
			new App.Events.Result("静观其变", watch)
		]);

		/** @returns {DocumentFragment} */
		function kissAndMakeUp() {
			const frag = document.createDocumentFragment();

			t = [];
			t.push(`你走进更衣区，大声清了清嗓子。其他奴隶停下手中的事，转头看向你，或是出于忠诚，或是出于恐惧。`);
			t.push(`几秒钟后，${sib2.slaveName} ${canHear(sib2) ? "realizes" : "manages to realize"} 察觉到事情变得异常安静，于是慌忙站起来，注意着你，并且 ${sib1.slaveName} follows suit when ${he} 意识到他们打斗的性质已经发生了变化。`);
			App.Events.addParagraph(frag, t);

			t = [];
			t.push(`你让其余奴隶回去继续做她们原先的事，同时你和 ${sib1.slaveName} and ${sib2.slaveName}. 你向她们俩解释，她们有需要履行的职责，而且她们不'不包括互相打架，并命令他们互相道歉并亲吻。当${sib2.slaveName}试图把打架的责任推到${sib1.slaveName}身上时，你打断${him2}，并告诉${him2}你'关心是谁先挑起的，只在乎她们如何'会解决这件事，而且${he2}赢了'不喜欢你自以为会发生什么 ${he2}'s backtalking you.`);
			App.Events.addParagraph(frag, t);

			t = [];
			t.push(`${He2}明白了，并为${his2}在这件事中的角色向${sib1.slaveName}道歉（诚意略显可疑）。你满怀期待地转向${sib1.slaveName}，${he}也向${his} ${siblingTerm(sib1, sib2)}道歉，然后按照指示凑上前，给了一个${V.seeIncest === 0 ? "chaste" : ""}的吻。`);
			App.Events.addParagraph(frag, t);

			if (V.seeIncest > 0 && (sib1.energy > 60 || sib2.energy > 60)) {
				if (App.Utils.sexAllowed(sib1, sib2)) {
					t = [];
					t.push(`吻开始变得有些火热，他们看向你，等待你的许可继续下去，而不是立刻回到工作中去。虽然你知道自己真的应该告诉他们回去工作k, the rules you've set allow them to go further, and they'至少相处得还不错。而且这's相当火辣，所以你很想看下去。`);
					App.Events.addParagraph(frag, t);

					t = [];
					t.push(`他们一意识到你不会阻止，吻就变得更深，摸索也认真起来。`);
					if (sib1.dick > 0) {
						t.push(`${sib2.slaveName} 立即伸手 ${his2} ${siblingTerm(sib2, sib1)}'的阴茎，抚弄并拉扯它，以确保它's ${canAchieveErection(sib1) ? `hard` : `勉强半硬`} 为他们即将要做的事。`);
					} else if (sib1.vagina >= 0) {
						t.push(`${sib2.slaveName} immediately reaches for ${his2} ${siblingTerm(sib2, sib1)}'s柔软的缝隙，揉搓按摩着以确保 ${he}'s good and wet.`);
					} else if (sib1.boobs >= 300) {
						t.push(`${sib2.slaveName} moves ${his2}'s hands to ${his2} ${siblingTerm(sib2, sib1)}'s的胸部，抓揉着玩弄 ${his} ${sib1.nipples} nipples.`);
					} else { // null with no tits? c'mon...
						t.push(`${sib2.slaveName}把${his2}的手滑到${his2} ${siblingTerm(sib2, sib1)}的大腿之间，揉捏着${his}胯部柔软敏感的皮肤。`);
					}
					// reverse order and add a couple extra options to try to avoid similar text
					t.push(`${sib1.slaveName}, meanwhile,`);
					if (sib2.boobs >= 300) {
						t.push(`把${his}的手移到${his} ${siblingTerm(sib1, sib2)}的胸部上，抓揉着它们，并玩弄${his2} ${sib1.nipples}的乳头。`);
					} else if (sib2.balls > 0 && sib1.dick > 0) { // avoid double dick groping by going for the balls
						t.push(`抓住${his}${siblingTerm(sib1, sib2)}的睾丸，把玩着以确保${he2}能分泌出大量精液。`);
					} else if (sib2.dick > 0) {
						t.push(`抓住${his} ${siblingTerm(sib1, sib2)}的阴茎，抚弄并拉扯，以确保它${canAchieveErection(sib2) ? `hard` : `at least semi-hard`} 为他们即将要做的事。`);
					} else if (sib2.clit > 0 && sib1.vagina >= 0) { // avoid double vagina groping by going for the clit
						t.push(`伸手抚摸着${his} ${siblingTerm(sib1, sib2)}的阴蒂，轻揉并挑逗，确保${he2}已经准备好行动。`);
					} else if (sib2.vagina >= 0) {
						t.push(`伸手探向 ${his} ${siblingTerm(sib1, sib2)} 柔软的缝隙，揉搓按摩以确保 ${he2} 足够湿润。`);
					} else {
						t.push(`把${his}的手滑到${his}${siblingTerm(sib1, sib2)}的大腿之间，按摩${his2}胯部柔软敏感的皮肤。`);
					}
					t.push(`一旦他们都准备好了，他们就坐在一个化妆台上，摆出经典的69姿势，兴奋地互相口交，让你看着他们达到高潮。`);
					seX(sib1, "oral", sib2, "oral");
					App.Events.addParagraph(frag, t);
				} else {
					t = [];
					t.push(`这个吻开始变得有些炽热，你清楚地看到${sib1.energy > sib2.energy ? sib1.slaveName : sib2.slaveName}眼中的欲火渐涨，但对方知道规矩，在太过火之前便分开了。`);
					App.Events.addParagraph(frag, t);
				}
			}

			t = [];
			t.push(`他们感觉好多了，而且两人都学会了<span class="trust inc">信任</span>并<span class="devotion inc">依靠</span>你的判断。`);
			App.Events.addParagraph(frag, t);

			sib1.trust += 2;
			sib1.devotion += 2;
			sib2.trust += 2;
			sib2.devotion += 2;

			return frag;
		}

		/** @returns {DocumentFragment} */
		function punish() {
			const frag = document.createDocumentFragment();

			t = [];
			t.push(`你走到两兄妹中间，挨了几下无力的拳头，他们才意识到你在那里；当他们意识到自己惹了多大麻烦时，你立刻看到他们脸上的恐惧增长。`);
			t.push(`你掐住${sib2.slaveName}的喉咙，把${him2}摔在地上，命令${him2}待在那里，直到你准备好要${him2}。`);
			t.push(`然后你迫使${sib1.slaveName}跪成跪姿，并将你的`);
			if (V.PC.dick > 0) {
				if (canPenetrateThroat(V.PC)) {
					t.push(` 耻辱 ${his} 喉咙`);
				} else {
					t.push(`阴茎插入 ${his} 的嘴中`);
				}
			} else {
				t.push(`假阳具直插${his}喉咙`);
			}
			t.push(`一边粗暴地对${him}口交，一边解释说他们俩都是你的财产，每次他们打架，都是在冒着损坏你的财产的风险。`);
			App.Events.addParagraph(frag, t);

			t = [];
			t.push(`一旦你认为信息已经传达清楚，你就把${sib1.slaveName}从你的${V.PC.dick > 0 ? "dick" : "strap-on"}上拔出来，发出“啵”的一声，然后把${sib2.slaveName}拉到${his2}膝前，并在${him2}身上重复你选定的惩罚。`);
			t.push(`${sib1.slaveName} 顺从地跪下，在你虐待 ${his} ${siblingTerm(sib1, sib2)} 时轻声哭泣。`);
			t.push(`完事后，你确信这对兄弟姐妹更有可能 <span class="trust dec">遵守规则，</span>，哪怕只是出于恐惧。`);
			App.Events.addParagraph(frag, t);

			sib1.trust -= 5;
			sib2.trust -= 5;

			return frag;
		}

		/** @returns {string[]} */
		function watch() {
			const dead1 = deadliness(sib1).value;
			const dead2 = deadliness(sib2).value;
			if (Math.abs(dead1 - dead2) <= 1) {
				// fight between equals
				t = [];
				t.push(`这两个兄弟姐妹在体型和技能上不相上下，赤裸的搏斗持续了几分钟，汗水顺着他们的身体滑落，肌肉在激烈的扭打中紧绷，其他奴隶则继续为他们的一天做准备。最终，${sib1.slaveName}注意到他们可能会迟到，于是他们达成了一项休战协议。`);
				t.push(`当他们迅速穿好衣服时，看见你站在门口，意识到你很可能已经看到了全过程，脸上飞快地掠过一丝<span class="trust dec">恐惧</span>。`);
				t.push(`当他们意识到如果你想要惩罚他们，你可能早就做了，恐惧便被一种释然取代了，但他们将带着你一直在注视着他们的印象离开。`);

				sib1.trust -= 2;
				sib2.trust -= 2;

				return t;
			} else {
				// there's a clear winner
				const winner = dead1 > dead2 ? sib1 : sib2;
				const loser = dead1 > dead2 ? sib2 : sib1;
				const {
					HeW, HisW, heW, himW, hisW, himselfW
				} = getPronouns(winner).appendSuffix("W");
				const {
					heL, himL, hisL
				} = getPronouns(loser).appendSuffix("L");

				t = [];
				t.push(`${winner.slaveName}明显比${hisW}${siblingTerm(winner, loser)}更有优势，很快就制服了${himL}。`);
				if (V.seeIncest && App.Utils.sexAllowed(winner, loser) && (winner.energy > 40 || winner.fetish === "dom")) {
					t.push(`被${hisW}压制较弱的${hisW}${siblingTerm(winner, loser)}所激起的兴奋驱使，${heW}迅速开始占${himL}的便宜。`);
					/** @type {FC.SlaveActs} */
					let sexType = "oral";
					if (canPenetrate(winner)) {
						// no taking of virginities here
						if (canDoVaginal(loser) && loser.vagina > 0) {
							t.push(`${HeW} 把 ${himL} 翻转到 ${hisL} 背上，张开 ${hisL} 的腿并让 ${himselfW} 准备插入 ${himL} 。`);
							sexType = "vaginal";
						} else if (canDoAnal(loser) && loser.anus > 0) {
							t.push(`${HeW} 翻转 ${himL} 至 ${hisL} 腹部，扩散 ${hisL} 臀部和姿势 ${himselfW} 以穿透 ${hisL} 臀部。`);
							sexType = "anal";
						}
					}
					if (sexType === "oral") {
						t.push(`${HeW}跨过${loser.slaveName}俯卧的身体，直到${heW}来到${hisL}的嘴上方，并命令${hisW}${siblingTerm(winner, loser)}用嘴伺候${himW}。`);
					}
					if (loser.fetish === Fetish.SUBMISSIVE) {
						t.push(`${loser.slaveName} 反正喜欢被支配，所以这种情况很适合 ${himL}也会影响。`);
					} else if (V.universalRulesConsent === 1) {
						t.push(`${loser.slaveName} knows ${heL}'s lost; technically ${heL} 可以拒绝 ${winner.slaveName}'的求欢，但${heL}不'反正也不是完全反对这件事。`);
					} else {
						t.push(`是否 ${loser.slaveName} 对此没问题，或者只是接受了这一事实'发生在${himL}身上发生的事情尚不清楚，但其实并不重要。`);
					}
					seX(winner, "penetrative", loser, sexType);
					if (sexType === "vaginal") {
						t.push(`${winner.slaveName}将${hisW}${winner.dick > 3 ? "stiff prick" : "hard little dick"}滑入${hisW}${siblingTerm(winner, loser)}的${loser.vagina < 2 ? "tight slit" : "cunt"}，开始猛力抽送。`);
						if (canPenetrate(winner)) {
							tryKnockMeUp(loser, 10, 0, winner);
						}
					} else if (sexType === "anal") {
						t.push(`${winner.slaveName}将${hisW}${winner.dick > 3 ? "stiff prick" : "hard little dick"}滑入${hisW}${siblingTerm(winner, loser)}的${loser.anus < 2 ? "tight ass" : "well-used ass"}，开始猛力抽送。`);
						if (canPenetrate(winner)) {
							tryKnockMeUp(loser, 10, 1, winner);
						}
					} else {
						t.push(`${winner.slaveName}鼓励${loser.slaveName} to ${winner.dick > 0 ? `suck ${himW} off` : `eat ${himW} out`} 迅速地，因为他们俩还得去上班。`);
					}
					if (loser.fetish !== "submissive") {
						t.push(`不久之后${heW} 来了，两个奴隶便分开去完成上班前的准备。 ${winner.slaveName}今早玩得很开心，但仍然明显<span class="libido inc">渴望更多。</span>`);
						if (fetishChangeChance(loser) > jsRandom(0, 100)) {
							loser.fetishKnown = 1;
							loser.fetish = "submissive";
							loser.fetishStrength = 20;
							t.push(`${loser.slaveName}, 与此同时，非常享受被支配的感觉 ${hisL} ${siblingTerm(loser, winner)}, 并且已经变得<span class="fetish gain">顺从。</span>`);
						}
						winner.energy += 4;
					} else {
						t.push(`${HisW} ${siblingTerm(winner, loser)}真的很享受${hisL}顺从的位置并排在前面${heW} 会，而且完事后两人都心满意足地离开, <span class="libido inc">增强他们的性欲.</span>`);
						sib1.energy += 4;
						sib2.energy += 4;
					}
				} else {
					t.push(`${HeW}迅速从 ${loser.slaveName}帮助${himW} with ${hisW} 先工作一番才让他起身，随后两人继续穿衣准备去工作，没有再出现别的状况。`);
					// no stat changes
				}
				return t;
			}
		}
	}
};
