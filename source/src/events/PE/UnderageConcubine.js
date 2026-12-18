App.Events.PEUnderageConcubine = class PEUnderageConcubine extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => !V.eventResults.youngConcubine, // only once
			() => V.minimumSlaveAge < 18, // underage content visible
			() => V.PC.visualAge > 18, // underage PC is a totally different controversy
			() => !!S.Concubine, // must have concubine
			() => !FutureSocieties.isActive('FSMaturityPreferentialist') // failure should not benefit the player
		];
	}

	actorPrerequisites() {
		return [ [ // one actor, must be able-bodied, devoted, hearing/speaking, underaged concubine; eyes not necessary
			(s) => s.ID === V.ConcubineID,
			(s) => s.fetish !== Fetish.MINDBROKEN,
			(s) => s.actualAge < 18, // it's in the name of the event
			(s) => s.visualAge < 18, // so they must also look it
			(s) => s.actualAge > 6, // event text assumes fluent speech, inductive reasoning, etc
			(s) => s.devotion > 50, // you took her to an external event with you, so you must be able to count on her obedience
			canTalk,
			(s) => hasAnyArms(s),
			canMove,
			canHear
		] ];
	}

	execute(node) {
		const [concubine] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself, girl
		} = getPronouns(concubine);

		App.Events.drawEventArt(node, concubine);

		const {say, title: Master} = getEnunciation(concubine);

		let t = [];
		t.push(`你在忙碌的日程中挤出一点时间，就像你总是努力去做的那样，放松并享受让`);
		t.push(contextualIntro(V.PC, concubine, true));
		t.push(`do what ${he} does best.`);
		const receptacle = concubine.toyHole === "all her holes" || concubine.toyHole === "dick" ? "mouth" : concubine.toyHole;
		t.push(`Just after you come ${concubine.toyHole === "boobs" ? `on ${his} chest` : `in ${his} ${receptacle}`}, ${V.assistant.name} lets you know that you and ${V.arcologies[0].name} 在老世界社交媒体上成为热门话题。`);
		const rel = relativeTerm(V.PC, concubine);
		t.push(`上周有一段视频记录下你与 ${concubine.slaveName} 在你参加的一场重大活动上，如今附近旧世界国家的许多公民对你年轻貌美的妾室大为不满，尤其是在他们得知 ${he} is a ${girl} of just ${num(concubine.actualAge, true)}${rel ? `, and your ${rel} to boot.` : `.`}`);
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`Given the amount and variety of degeneracy found throughout the Free Cities, you find it odd that this has generated so much controversy, but maybe the average old world citizen just doesn't know as much about Free Cities culture as you thought. Scrolling through the commentary, you find a mix of reactions, ranging from outrage and revulsion to sheer envy.`);
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`而 ${V.assistant.name} 对引起过多关注表示了一些担忧, ${concubine.slaveName} has a different opinion.`);
		t.push(Spoken(concubine, `"何不借此机会, ${Master}? 也许如果更多人像我们这样看待事情，他们就不会因此憎恨我们了！"`));
		App.Events.addParagraph(node, t);

		V.eventResults.youngConcubine = 1; // don't repeat this event

		const haveSmilingMan = V.secExpEnabled && V.SecExp && V.SecExp.smilingMan.progress === 10;
		App.Events.addResponses(node, [
			new App.Events.Result("Ignore the controversy... What can they do about it anyway?", ignore),
			new App.Events.Result("联系旧世界的脱口秀节目并预约采访", interview),
			V.PC.skill.hacking >= 40 || haveSmilingMan ? new App.Events.Result("入侵社交媒体舆论，使其偏向你的观点", hack) : new App.Events.Result(),
			V.PC.skill.hacking >= 60 || haveSmilingMan ? new App.Events.Result("撤下视频，让舆论噤声", silence) : new App.Events.Result()
		]);

		/** @returns {DocumentFragment} */
		function ignore() {
			let frag = document.createDocumentFragment();
			t = [];
			t.push(`Your days of caring what the Old World has to say are long over. You tell both ${V.assistant.name} and ${concubine.slaveName} 无视这些纷扰，继续做他们原先在做的事，而你伸手去逗弄 ${concubine.slaveName}'s pretty ${num(concubine.actualAge)}-year-old ${concubine.toyHole === "all her holes" ? "body" : concubine.toyHole}.`);
			App.Events.addParagraph(frag, t);

			// doesn't matter, huh? let's see about that...
			const matureArc = arcologyGoesMature();
			if (matureArc) {
				t = [];
				t.push(`在接下来的一周里，外界的争议风暴最终促使 ${matureArc.name}, your neighbor to the ${matureArc.direction}, to release an interview in which they carefully clarify that they, at least, prefer older slaves. They have <span class="yellow">adopted Maturity Preferentialism.</span>`);
				App.Events.addParagraph(frag, t);
			}
			return frag;
		}

		/** @returns {FC.ArcologyState} */
		function arcologyGoesMature() {
			const vulnerableArcologies = V.arcologies.filter((arc) => arc.direction !== 0 && arc.government !== "your agent" && arc.government !== "your trustees" && arc.rival !== 1);
			let arcology = vulnerableArcologies.find((arc) => FutureSocieties.isActive('FSYouthPreferentialist', arc)); // if there's a YP arcology, we'll replace it with MP for maximum effect
			if (!arcology) {
				arcology = vulnerableArcologies.find((arc) => FutureSocieties.activeCount(arc) < V.FSCreditCount); // adopt another FS prematurely...hopefully doesn't cause problems
			}
			if (arcology) {
				arcology.FSYouthPreferentialist = null;
				if (arcology.FSMaturityPreferentialist < 60) {
					arcology.FSMaturityPreferentialist = 60; // entrench somewhat
				}
			}
			return arcology;
		}

		/** @returns {DocumentFragment} */
		function interview() {
			let frag = document.createDocumentFragment();
			let interviewPoints = 0;

			t = [];
			t.push(`${capFirstChar(V.assistant.name)}安排接受一家位于附近旧世界国家的晨间脱口秀节目的采访。该节目过去一直对自由城市友好，所以你希望这会是一个不错的平台。`);
			App.Events.addParagraph(frag, t);

			t = [];
			t.push(`采访以远程方式进行，并现场直播; you and ${concubine.slaveName} 舒适地坐在你办公室的沙发上，一只手搂着 ${his} shoulders. The host, a petite blonde woman in a professional feminine-cut suit, begins by introducing you both and playing the video clip that's received so much attention.`);
			App.Events.addParagraph(frag, t);

			t = [];
			t.push(`采访者清了清嗓子。`);
			if (concubine.porn.feed) {
				t.push(`"And that'这只是开始。我'我被告知，我们的制片人在暗网上看到了一些内容更为露骨的、以你们两人为主角的视频。"`);
				if (concubine.porn.fameType === "underage") {
					t.push(`You begin to wonder whether ${concubine.slaveName}'在自由之城因未成年色情作品而闻名，这恐怕会让这次采访更加困难。`);
				}
			} else {
				t.push(`"Now, I can see why some people might be concerned about that. That kiss looks anything but chaste!"`);
			}
			App.Events.addParagraph(frag, t);

			t = [];
			t.push(`${capFirstChar(concubine.slaveName)} smiles prettily,`);
			if (concubine.face > 40) {
				t.push(`captivating the audience with ${his}`);
				switch (concubine.faceShape) {
					case "cute":
						t.push("extraordinarily cute");
						break;
					case "normal":
						t.push("cute, young");
						break;
					case "masculine":
						t.push("young, handsome");
						break;
					default:
						t.push(`young, ${concubine.faceShape}`);
				}
				t.push(`face,`);
				interviewPoints++;
			}
			t.push(`giggles briefly, and then pulls ${himself} 坐到你的腿上热烈地吻你，然后回到 ${his} 坐在你旁边的沙发上。`);
			App.Events.addParagraph(frag, t);

			t = [];
			t.push(`采访者脸红了，但仍保持着一本正经的表情。 "I see... And would you say that this kind of relationship is common in ${V.arcologies[0].name}?"`);
			App.Events.addParagraph(frag, t);

			const puberty = concubine.genes === "XX" ? !!concubine.pubertyXX : !!concubine.pubertyXY;
			App.Events.addResponses(frag, [
				new App.Events.Result(`We have a special relationship`, specialRelationship),
				new App.Events.Result(`奴隶应始终关注其${getWrittenTitle(concubine)}的幸福，无论年龄大小`, slavesDuty),
				puberty ? new App.Events.Result(`与青少年发生性关系很常见，历史上一直如此`, ephebophile) : new App.Events.Result(),
				new App.Events.Result(`我们鼓励每个人探索自己的性取向，甚至包括孩子`, pedophile)
			]);

			return frag;

			/** @returns {DocumentFragment} */
			function specialRelationship() {
				let frag2 = document.createDocumentFragment();

				t = [];
				t.push(`"We have a special relationship," you reply.`);
				App.Events.addParagraph(frag2, t);

				// let's see if she backs you up on that...
				t = [];
				switch (concubine.relationship) {
					case -3: { // married
						t.push(`${concubine.slaveName} shows the camera ${his} wedding ring.`);
						t.push(Spoken(concubine, `"We're married! 而且相当乐意，谢谢！"`));
						t.push(`${He} 飞快地在你脸颊上吻了一下，然后你 (and the camera) can see the <span class="trust inc">trust</span> and <span class="devotion inc">devotion</span>`);
						if (canSee(concubine)) {
							t.push(`in ${his} 目光。`);
						} else {
							t.push(`on ${his} 脸上。`);
						}
						interviewPoints++;
						concubine.trust += 2;
						concubine.devotion += 2;
						break;
					}
					case -2: { // bonded
						t.push(`${concubine.slaveName} rests ${his} 轻轻地把头靠在你肩上。`);
						t.push(Spoken(concubine, `"I love my ${Master} so much!"`));
						t.push(`${he} ${say}s <span class="trust inc">proudly.</span>`);
						interviewPoints++;
						concubine.trust += 2;
						break;
					}
					default: {
						t.push(`${concubine.slaveName} looks momentarily confused.`);
						if (concubine.intelligence + concubine.intelligenceImplant > 50) {
							t.push(`${He} 迅速恢复过来，对着镜头微笑并拥抱你，但你和采访者都知道那 <span class="devotion dec">wasn't what ${he} expected,</span> and that ${he}'ll expect <span class="trust dec">repercussions</span> from you later.`);
							concubine.devotion--;
							concubine.trust--;
						} else {
							t.push(`"We do?", ${he} asks cautiously. You give a noncommittal reply for the camera, but you know it <span class="devotion dec">didn't go over well,</span> either with the audience or with ${concubine.slaveName}.`);
							interviewPoints--;
							concubine.devotion -= 5;
						}
					}
				}
				App.Events.addParagraph(frag2, t);

				conclusion(frag2);

				return frag2;
			}

			/** @returns {DocumentFragment} */
			function slavesDuty() {
				let frag2 = document.createDocumentFragment();

				t = [];
				t.push(`"奴隶应始终以${properMaster()}的幸福为重，不论年龄，" you reply.`);
				App.Events.addParagraph(frag2, t);

				// remember your audience...this is NOT the answer the old world wants to hear!
				interviewPoints--;

				t = [];
				t.push(`The interviewer looks taken aback momentarily; she didn'没想到对那个问题会得到如此直接的回答。这'不会让你讨得旧世界道德卫道士们的欢心。`);
				App.Events.addParagraph(frag2, t);

				// let's see if your concubine is fast enough and motivated enough to make up the difference (or make it worse)
				if (concubine.intelligence + concubine.intelligenceImplant > 15) {
					if (concubine.behavioralQuirk === "advocate") {
						t = [];
						t.push(`${capFirstChar(concubine.slaveName)}知道你为何同意这次采访，并希望确保旧世界对自由城市留下正面印象。`);
						t.push(Spoken(concubine, `“这世上有太多人找不到人生的目标，但我们很幸运。作为奴隶，我们很清楚自己在这里该做什么，而且我们喜爱这带来的确定感和安全感。我爱服侍${Master}。”`));
						App.Events.addParagraph(frag2, t);
						interviewPoints++;
					} else if (concubine.behavioralFlaw === "liberated") {
						t = [];
						t.push(`${capFirstChar(concubine.slaveName)} <span class="devotion dec">bristles visibly</span> at your mention of slaves' duty; you've had many conversations with ${him} 关于奴隶制度，而你知道 ${he}'s an idealistic ${girl} who strongly opposes it.`);
						if (concubine.trust > 50) { // doesn't expect to be punished
							t.push(`But the audience doesn't, until ${he} speaks up:`);
							t.push(Spoken(concubine, `"我服侍${Master}是因为我爱他，但不是每个人都这么幸运。这就是自由城邦奴隶制的现实。"`));
							concubine.devotion--; // even subtle venting helps
						} else {
							t.push(`${He}'已被驯服得很好，并让${his}闭着嘴，但观众能感觉到${he}'s <span class="devotion dec">disturbed and angry.</span>`);
							concubine.devotion -= 5;
						}
						App.Events.addParagraph(frag2, t);
						interviewPoints--;
					}
				}

				conclusion(frag2);

				return frag2;
			}

			/** @returns {DocumentFragment} */
			function ephebophile() {
				let frag2 = document.createDocumentFragment();

				t = [];
				t.push(`"与青少年发生性关系很常见，历来如此，" 你回答说，并开始详细解释：现代对与青少年发生性关系的厌恶是一种历史性的反常现象，即使在现代，受过训练的心理学家也并未把对青少年的性吸引视为异常。`);
				// don't try this line of reasoning with NCS youthening, obviously...
				if (concubine.visualAge >= 13) {
					t.push(`你还指出，青少年的身体特征，比如 ${concubine.slaveName} 实际上与成年人的非常相似，并将其 "age of consent" 说成一种武断的社会建构，而自由城市截然不同的社会并未选择保留它。`);
					interviewPoints++;
				} else {
					t.push(`然而，你试图说明青少年与成年人在身体上十分相似的努力却落了空，因为 ${concubine.slaveName}'s extremely youthful appearance; there's no way ${he} 甚至根本不可能被当成年轻的成年人。`);
					interviewPoints--;
				}
				App.Events.addParagraph(frag2, t);

				conclusion(frag2);

				return frag2;
			}

			/** @returns {DocumentFragment} */
			function pedophile() {
				let frag2 = document.createDocumentFragment();

				t = [];
				t.push(`"我们鼓励每个人探索自己的性取向，甚至包括孩子," 你回答道，接着解释说，与无性欲截然不同的是，像 ${concubine.slaveName} are naturally curious about their bodies and sex. Although you do your best to explain having sex with the underaged in your arcology as an educational exercise, you can tell that the interviewer remains skeptical. It seems the old world just isn't ready for interactive sex ed.`);
				App.Events.addParagraph(frag2, t);

				// remember your audience...this is NOT the answer the old world wants to hear!
				interviewPoints--;

				conclusion(frag2);

				return frag2;
			}

			/** @param {DocumentFragment} frag2 */
			function conclusion(frag2) {
				// shared conclusion for interview segment
				t = [];
				t.push(`接下来的采访也同样如此。 ${concubine.slaveName}'的注意力时不时会游移，但你能看出${he}'s <span class="trust inc">happy</span> 你决定直接回应这一争议。`);
				concubine.trust += 2;
				App.Events.addParagraph(frag2, t);

				t = [];
				if (interviewPoints > 0) {
					const womanP = getPronouns(V.PC).woman;
					t.push(`此外，采访结束时你可以看出你'你在让采访者——希望还有观众——更接受你的观点方面取得了重大进展。录音传回自由城市，而你're <span class="reputation inc">hailed as a spokes${womanP}.</span>`);
					App.Events.addParagraph(frag2, t);
					V.eventResults.youngConcubine = 2; // record persuasive success in case we want to use it in the future
					repX(1000, "event");
				} else if (interviewPoints === 0) {
					t.push(`尽管你在旧世界脱口秀节目上的表现并不'算不上多有说服力，但你的坦率至少有助于平息怒火，而你've earned a bit of <span class="reputation inc">respect</span> 来自你的自由城市同侪。`);
					App.Events.addParagraph(frag2, t);
					repX(100, "event");
				} else { // interviewPoints < 0
					t.push(`Unfortunately, your performance on the old-world talk show has just riled up the moralizers even more, and has put other Free Cities on their back foot as they struggle to explain away your controversy. You find yourself getting fewer invitations to attend events as you <span class="reputation dec">lose the respect</span> of your peers.`);
					App.Events.addParagraph(frag2, t);
					repX(forceNeg(500), "event");

					const matureArc = arcologyGoesMature();
					if (matureArc) {
						t = [];
						t.push(`此外，外界争议的风暴导致 ${matureArc.name}, your neighbor to the ${matureArc.direction}, to release an interview in which they carefully clarify that they, at least, prefer older slaves. They have <span class="yellow">adopted Maturity Preferentialism.</span>`);
						App.Events.addParagraph(frag2, t);
					}
				}
			}
		}

		/** @returns {string[]} */
		function hack() {
			t = [];
			if (V.PC.skill.hacking >= 80) {
				t.push(`You know the old adage about nothing ever really being gone from the internet, so you decide to take the smarter approach and, through a series of sock puppets and social engineering, push the conversation away from outrage and toward envy. The resulting influx of trade and migration to the Free Cities <span class="green">increases your prosperity.</span>`);
				V.eventResults.youngConcubine = 2; // record persuasive success in case we want to use it in the future
				V.arcologies[0].prosperity += 2;
			} else if (haveSmilingMan) {
				t.push(`Although you know your hacking expertise isn't up to the job, you know someone who can accomplish the impossible. The Smiling Man, through a series of sock puppets, selective moderation, and social engineering, guides the conversation towards more envy and less outrage. The resulting influx of trade and migration to the Free Cities <span class="green">increases your prosperity.</span>`);
				V.eventResults.youngConcubine = 2; // record persuasive success in case we want to use it in the future
				V.arcologies[0].prosperity += 2;
			} else {
				t.push(`You know the old adage about nothing ever really being gone from the internet, so you decide to take the smarter and more subtle approach. Alas, your hamfisted attempts to shape the conversation through hacking and sockpuppets result in <span class="reputation dec">significant backlash</span> 来自自由城市内部的，以及来自旧世界的死亡威胁。`);
				repX(forceNeg(1000), "event");
			}
			return t;
		}

		/** @returns {string[]} */
		function silence() {
			t = [];
			if (V.PC.skill.hacking >= 100) {
				t.push(`Although it's commonly considered impossible to take anything off the internet, you have just about enough skill and experience to make it happen. Through a relentless series of AI-assisted attacks and breaches, you ensure that the conversation, and the videos, fade from public consciousness in the old world. You leave some search-and-destroy programs running just in case you want to appear in public with ${concubine.slaveName} again.`);
			} else if (haveSmilingMan) {
				t.push(`Although you know your hacking expertise isn't up to the job, you know someone who can accomplish the impossible and make things disappear from the internet. The Smiling Man strikes again, and within hours, the video is gone and the conversations are quiet. And with the Smiling Man watching your back, you can continue taking ${concubine.slaveName} anywhere you want.`);
			} else {
				t.push(`You know the old adage about nothing ever really being gone from the internet, and despite your best attempts, it seems to be true. The video and associated conversations keep resurfacing, and your hamfisted attempts to shut it down <span class="reputation dec">cause backlash</span> 来自自由城市内部的，以及来自旧世界的死亡威胁。`);
				repX(forceNeg(1000), "event");
			}
			return t;
		}
	}
};
