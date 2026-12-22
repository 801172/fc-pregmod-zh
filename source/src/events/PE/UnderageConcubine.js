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
		t.push(`做${he}最擅长的事。`);
		const receptacle = concubine.toyHole === "all her holes" || concubine.toyHole === "dick" ? "mouth" : concubine.toyHole;
		t.push(`就在你刚结束时 ${concubine.toyHole === "boobs" ? `on ${his} chest` : `in ${his} ${receptacle}`}, ${V.assistant.name}告诉你你和 ${V.arcologies[0].name} 在老世界社交媒体上成为热门话题。`);
		const rel = relativeTerm(V.PC, concubine);
		t.push(`上周有一段视频记录下你与 ${concubine.slaveName} 在你参加的一场重大活动上，如今附近旧世界国家的许多公民对你年轻貌美的妾室大为不满，尤其是在他们得知 ${he} 是 ${girl} 的 ${num(concubine.actualAge, true)} ${rel ? `, and your ${rel} to boot.` : `.`}`);
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`考虑到整个自由城市随处可见的堕落行为数量之多、种类之繁，你觉得这件事竟会引起如此大的争议颇为奇怪，但也许旧世界的普通公民对自由城市文化的了解并不像你以为的那么多。翻阅评论，你看到各种反应，从愤怒与厌恶到纯粹的嫉妒都有。`);
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`而 ${V.assistant.name} 对引起过多关注表示了一些担忧，${concubine.slaveName} 有不同的看法。`);
		t.push(Spoken(concubine, `"何不借此机会, ${Master}? 也许如果更多人像我们这样看待事情，他们就不会因此憎恨我们了！"`));
		App.Events.addParagraph(node, t);

		V.eventResults.youngConcubine = 1; // don't repeat this event

		const haveSmilingMan = V.secExpEnabled && V.SecExp && V.SecExp.smilingMan.progress === 10;
		App.Events.addResponses(node, [
			new App.Events.Result("无视争议……他们又能怎样？", ignore),
			new App.Events.Result("联系旧世界的脱口秀节目并预约采访", interview),
			V.PC.skill.hacking >= 40 || haveSmilingMan ? new App.Events.Result("入侵社交媒体舆论，使其偏向你的观点", hack) : new App.Events.Result(),
			V.PC.skill.hacking >= 60 || haveSmilingMan ? new App.Events.Result("撤下视频，让舆论噤声", silence) : new App.Events.Result()
		]);

		/** @returns {DocumentFragment} */
		function ignore() {
			let frag = document.createDocumentFragment();
			t = [];
			t.push(`你早已不再在意旧世界的人怎么看。你告诉 ${V.assistant.name} 和 ${concubine.slaveName} 忽略这些纷扰，继续做他们原先在做的事，而你伸手去逗弄 ${concubine.slaveName} 的漂亮 ${num(concubine.actualAge)} 岁的 ${concubine.toyHole === "all her holes" ? "body" : concubine.toyHole}。`);
			App.Events.addParagraph(frag, t);

			// doesn'管用， huh？让's see about that...
			const matureArc = arcologyGoesMature();
			if (matureArc) {
				t = [];
				t.push(`在接下来的一周里，外界的争议风暴最终促使 ${matureArc.name}, 你的邻居在 ${matureArc.direction}, to release an interview in which they carefully clarify that they, at least, prefer older slaves. They have <span class="yellow">采用成熟优先主义.</span>`);
				App.Events.addParagraph(frag, t);
			}
			return frag;
		}

		/** @returns {FC.ArcologyState} */
		function arcologyGoesMature() {
			const vulnerableArcologies = V.arcologies.filter((arc) => arc.direction !== 0 && arc.government !== "your agent" && arc.government !== "your trustees" && arc.rival !== 1);
			let arcology = vulnerableArcologies.find((arc) => FutureSocieties.isActive('FSYouthPreferentialist', arc)); // if there's 一个 YP 高层建筑，我们'll replace it with MP for maximum effect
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
			t.push(`采访以远程方式进行，并现场直播; you and ${concubine.slaveName} 舒适地坐在你办公室的沙发上，一只手搂着 ${his}肩膀。主办方是一位穿着剪裁专业的女性西装的娇小金发女性，她首先向你们两人介绍，并播放了这段已经引起广泛关注的视频片段。`);
			App.Events.addParagraph(frag, t);

			t = [];
			t.push(`采访者清了清嗓子。`);
			if (concubine.porn.feed) {
				t.push(`"And that'这只是开始。我'我被告知，我们的制片人在暗网上看到了一些内容更为露骨的、以你们两人为主角的视频。"`);
				if (concubine.porn.fameType === "underage") {
					t.push(`你开始怀疑 ${concubine.slaveName}'在自由之城因未成年色情作品而闻名，这恐怕会让这次采访更加困难。`);
				}
			} else {
				t.push(`“现在，我明白为什么有些人对此感到担忧了。那个吻看起来一点也不纯洁！”，`);
			}
			App.Events.addParagraph(frag, t);

			t = [];
			t.push(`${capFirstChar(concubine.slaveName)} 微笑着，`);
			if (concubine.face > 40) {
				t.push(`用 ${his} 迷住了观众`);
				switch (concubine.faceShape) {
					case "cute":
						t.push("格外可爱");
						break;
					case "normal":
						t.push("可爱，年轻");
						break;
					case "masculine":
						t.push("年轻，英俊");
						break;
					default:
						t.push(`年轻， ${concubine.faceShape}`);
				}
				t.push(`face,`);
				interviewPoints++;
			}
			t.push(`咯咯笑了一下，然后拉住 ${himself} 坐到你的腿上热烈地吻你，然后回到 ${his} 坐在你旁边的沙发上。`);
			App.Events.addParagraph(frag, t);

			t = [];
			t.push(`采访者脸红了，但仍保持着一本正经的表情。 "I see... And would you say that this kind of relationship is common in ${V.arcologies[0].name}?"`);
			App.Events.addParagraph(frag, t);

			const puberty = concubine.genes === "XX" ? !!concubine.pubertyXX : !!concubine.pubertyXY;
			App.Events.addResponses(frag, [
				new App.Events.Result(`我们关系特殊`, specialRelationship),
				new App.Events.Result(`奴隶应始终关注其${getWrittenTitle(concubine)}的幸福，无论年龄大小`, slavesDuty),
				puberty ? new App.Events.Result(`与青少年发生性关系很常见，历史上一直如此`, ephebophile) : new App.Events.Result(),
				new App.Events.Result(`我们鼓励每个人探索自己的性取向，甚至包括孩子`, pedophile)
			]);

			return frag;

			/** @returns {DocumentFragment} */
			function specialRelationship() {
				let frag2 = document.createDocumentFragment();

				t = [];
				t.push(`“我们有特殊的关系，”你回答道。`);
				App.Events.addParagraph(frag2, t);

				// let's see if she backs you up on that...
				t = [];
				switch (concubine.relationship) {
					case -3: { // married
						t.push(`${concubine.slaveName}向镜头展示${his}结婚戒指。`);
						t.push(Spoken(concubine, `"我们结婚了！而且相当乐意，谢谢！"`));
						t.push(`${He}飞快地在你脸颊上吻了一下，然后你 (and the camera) can see the <span class="trust inc">信任</span> and <span class="devotion inc">忠诚</span>`);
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
						t.push(Spoken(concubine, `“我非常爱我的 ${Master}！”`));
						t.push(`${he} ${say}s <span class="trust inc">自豪地.</span>`);
						interviewPoints++;
						concubine.trust += 2;
						break;
					}
					default: {
						t.push(`${concubine.slaveName} 看起来一时之间有些困惑。`);
						if (concubine.intelligence + concubine.intelligenceImplant > 50) {
							t.push(`${He} 迅速恢复过来，对着镜头微笑并拥抱你，但你和采访者都知道那 <span class="devotion dec">wasn't what ${he}预期，</span>和那${he}'ll expect <span class="trust dec">后果</span> from you later.`);
							concubine.devotion--;
							concubine.trust--;
						} else {
							t.push(`"We do?", ${he}小心翼翼地问道。你对着镜头给出了一个模棱两可的回答，但你知道它<span class="devotion dec">并不好,</span>无论是对观众还是对${concubine.slaveName}.`);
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
				t.push(`"奴隶应始终以${properMaster()}以"的幸福为重，不论年龄，" you reply.`);
				App.Events.addParagraph(frag2, t);

				// remember your audience...this is NOT the answer the old world wants to hear!
				interviewPoints--;

				t = [];
				t.push(`The interviewer looks taken aback momentarily; she'没想到对那个问题会得到如此直接的回答。这'不会让你讨得旧世界道德卫道士们的欢心。`);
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
							t.push(`但观众并没有，直到 ${he} 开口说话：`);
							t.push(Spoken(concubine, `"我服侍${Master}是因为我爱他，但不是每个人都这么幸运。这就是自由城邦奴隶制的现实。"`));
							concubine.devotion--; // even subtle venting helps
						} else {
							t.push(`${He}已被驯服得很好，并让${his}闭嘴，但观众能感觉到${he}的<span class="devotion dec">感到不安和愤怒。</span>`);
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
					t.push(`你还指出，青少年的身体特征，比如${concubine.slaveName}实际上与成年人的非常相似，并将"age of consent"说成一种武断的社会建构，而自由城市截然不同的社会并未选择保留它。`);
					interviewPoints++;
				} else {
					t.push(`然而，你试图说明青少年与成年人在身体上十分相似的努力却落了空，因为${concubine.slaveName}的外表极其年轻；没有可能${he}甚至根本不可能被当成年轻的成年人。`);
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
				t.push(`"我们鼓励每个人探索自己的性取向，甚至包括孩子，" 你回答道，接着解释说，与无性欲截然不同的是，像 ${concubine.slaveName}对身体和性自然充满好奇。虽然你尽你所能地在你的弧形城市中解释与未成年人发生性关系作为一种教育练习，但你可以看出采访者仍然持怀疑态度。看来旧世界似乎还没准备好接受互动式的性教育。`);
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
					t.push(`不幸的是，你在旧世界脱口秀上的表现只是让那些卫道士更加愤怒，也让其他自由城市陷入被动，它们正竭力为你的争议辩解。你发现自己收到的活动邀请越来越少，因为你<span class="reputation dec">失去了同侪的尊重</span>。`);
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
				t.push(`你知道那句老话：互联网上没有什么东西会真正消失。所以你决定采取更聪明的办法，通过一系列马甲账号和社交工程，把话题从愤怒引向羡慕。随之而来的贸易与移民潮涌入自由城市，<span class="green">提高了你的繁荣度。</span>`);
				V.eventResults.youngConcubine = 2; // record persuasive success in case we want to use it in the future
				V.arcologies[0].prosperity += 2;
			} else if (haveSmilingMan) {
				t.push(`虽然你知道自己的黑客技术不足以胜任，但你认识一个能完成不可能之事的人。微笑男通过一系列马甲账号、选择性删帖和社交工程，引导舆论转向更多羡慕、更少愤怒。随之而来的贸易与移民潮涌入自由城市，<span class="green">提高了你的繁荣度。</span>`);
				V.eventResults.youngConcubine = 2; // record persuasive success in case we want to use it in the future
				V.arcologies[0].prosperity += 2;
			} else {
				t.push(`你知道那句老话，互联网上从来没有什么东西真的会消失，所以你决定采取更聪明和更微妙的方式。唉，你笨拙地试图通过黑客攻击和傀儡账号来引导对话，结果导致 <span class="reputation dec">significant backlash</span> 来自自由城市内部的，以及来自旧世界的死亡威胁。`);
				repX(forceNeg(1000), "event");
			}
			return t;
		}

		/** @returns {string[]} */
		function silence() {
			t = [];
			if (V.PC.skill.hacking >= 100) {
				t.push(`尽管人们普遍认为从互联网上删除任何东西都是不可能的，但你恰好拥有足够的技巧和经验让它成真。通过一连串无休止的AI辅助攻击和入侵，你确保这些讨论和视频从旧世界的公众意识中淡去。你还让一些搜索摧毁程序继续运行，以防你想再次与${concubine.slaveName}公开露面。`);
			} else if (haveSmilingMan) {
				t.push(`虽然你知道自己的黑客技术不足以胜任，但你认识一个能完成不可能之事、让东西从互联网上消失的人。微笑男再次出手，几小时之内，视频消失了，讨论也平息了。有微笑男替你撑腰，你可以继续带${concubine.slaveName}去任何地方。`);
			} else {
				t.push(`你知道那句老话，互联网上从来没有什么东西真的会消失，尽管你尽了最大努力，似乎确实如此。视频及相关对话不断重新出现，而你笨拙地试图关闭它 <span class="reputation dec">cause backlash</span> 来自自由城市内部的，以及来自旧世界的死亡威胁。`);
				repX(forceNeg(1000), "event");
			}
			return t;
		}
	}
};
