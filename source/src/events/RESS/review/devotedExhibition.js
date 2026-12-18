App.Events.RESSDevotedExhibition = class RESSDevotedExhibition extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				canTalk,
				s => s.devotion > 50,
				s => s.anus > 0,
				s => s.vagina !== 0,
				s => s.trust > 20,
				s => s.assignment !== Job.QUARTER,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him
		} = getPronouns(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		const r = new SpacedTextAccumulator(node);
		r.push(
			`你若能抽出时间，便会养成在生态建筑的公共空间里走动的习惯，以维持自己亲力亲为掌控局面的声誉，并亲自留意氛围。高低阶层的市民都会借机向你问候、自我介绍，或提请关注一些小事。今天，一位显要市民提到了一个异常重要的话题，于是你与他边走边谈，最后走到了阳台上。他满意地离开了，但你在顶层公寓外待得比预期更久。因此，你错过了……的开头`,
			contextualIntro(PC, eventSlave, true)
		);
		r.addToLast(`的每周检查。${He}由${V.assistant.name}指引，在阳台上找到了你，`);
		if (eventSlave.weight > 160) {
			r.push(`因为拖着${his}那肥硕的屁股，喘着粗气`);
		} else if (eventSlave.belly >= 100000) {
			r.push(`挺着${his}极其沉重的${belly}肚子摇摇晃晃地走，累得精疲力竭`);
		} else if (eventSlave.boobs >= 10000) {
			r.push(`因努力拖着${his}巨大的乳房而喘着粗气，这在${his}的匆忙中`);
		} else if (eventSlave.belly >= 10000) {
			r.push(`因在${his}匆忙中拖拽${his}沉重的肚子而喘着粗气`);
		} else if (eventSlave.muscles > 5) {
			r.push(`尽管${his}涌动，仍能轻松呼吸`);
		} else if (eventSlave.muscles < -95) {
			r.push(`因高潮的用力而几乎失去意识`);
		} else if (eventSlave.muscles < -30) {
			r.push(`因${his}的奔忙而精疲力竭`);
		} else {
			r.push(`因 ${his} 的冲劲而微微喘息`);
		}
		r.push(`下来见你。${He}是裸体的，它在你的办公室里脱了衣服，与你对视`);
		if (eventSlave.trust > 60) {
			r.push(`confidently, trusting`);
		} else {
			r.push(`有些犹豫，不太确定`);
		}
		r.push(`${he} 来找你而不是等着，是做对了。`);

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`Inspect ${him} normally`, normally),
			new App.Events.Result(`检查 ${him}，然后将 ${him} 留在外面供公众使用`, leave),
			(eventSlave.fetishKnown === 1 && eventSlave.fetish !== Fetish.NONE)
				? new App.Events.Result(`像${he}喜欢的那样操${him}`, like)
				: new App.Events.Result()
		]);

		function normally() {
			const r = new SpacedTextAccumulator();
			r.push(`你没有在意这不寻常的场合，照常检查了${his}赤裸的身体。${He}明白${he}做了正确的事，<span class="trust inc">对</span>你更加信任了一些。由于你没有在意检查地点的异常，${he}也尽了${his}最大努力正常履行${his}的职责。${He}`);
			if (eventSlave.boobs > 2000) {
				r.push(`逐一抬起 ${his}巨大的乳房，`);
			} else if (eventSlave.boobs > 1000) {
				r.push(`逐一托起${his}丰满的乳房，`);
			} else if (eventSlave.boobs > 300) {
				r.push(`依次挤压${his}的乳房，`);
			} else {
				if (eventSlave.nipples !== "fuckable") {
					r.push(`pinches`);
				} else {
					r.push(`fingers`);
				}
				r.push(`覆盖着${his}平坦乳房的乳头，`);
			}
			if (eventSlave.skill.oral > 60) {
				r.push(`张开${his}的嘴，灵活地摆动着${his}娴熟的舌头，`);
			} else if (eventSlave.lips > 40) {
				r.push(`张开${his}的嘴，舔着${his}肿胀的嘴唇，`);
			} else {
				r.push(`张开${his}的嘴，伸出${his}的舌头，`);
			}
			if (eventSlave.balls > 1 && eventSlave.scrotum > 0) {
				r.push(`轻轻向下拉扯${his}的阴囊，以显出${his}睾丸的轮廓，`);
			} else if (eventSlave.dick > 0) {
				r.push(`捏住${his}阴茎的顶端将其抬起，并侧过身展示，`);
			} else if (eventSlave.labia > 0) {
				r.push(`小心地展开${his}慷慨的花瓣，以展示${his}的阴道，`);
			} else if (eventSlave.clit > 0) {
				r.push(`轻轻将 ${his} 的阴蒂包皮推回，完全露出 ${his} 巨大的阴蒂，`);
			} else if (eventSlave.vagina === -1) {
				r.push(`让你看见${his}双腿之间那毫无特征、如同人偶般的部位，`);
			} else {
				r.push(`spreads ${his} pussy,`);
			}
			r.push(`turns around and`);
			if (eventSlave.butt > 5) {
				r.push(`掰开${his}巨大的臀部，露出`);
			} else if (eventSlave.butt > 2) {
				r.push(`分开${his}健康的臀部，露出`);
			} else {
				r.push(`俯身展示`);
			}
			r.push(`${his}`);
			if (eventSlave.anus > 2) {
				r.push(`whorish rear pussy,`);
			} else if (eventSlave.anus > 1) {
				r.push(`inviting backdoor,`);
			} else {
				r.push(`tight anus,`);
			}
			r.push(`眨了一下，然后挺直，完成。`);
			eventSlave.trust += 5;
			r.toParagraph();
			return r.container();
		}

		function leave() {
			const r = new SpacedTextAccumulator();
			r.push(`你对不寻常的情况毫不在意，对${his}的裸体进行了正常的检查。检查完毕后，你从座位上站起来，拿出一条短皮带。${His}的呼吸加快了，因为你开始绑住${his}`);
			if (hasBothArms(eventSlave)) {
				r.push(`hands and pull them`);
			} else if (hasAnyArms(eventSlave)) {
				r.push(`hand and pulls it`);
			} else {
				r.push(`身体并拉过 ${him}`);
			}
			r.push(`朝长椅走过去；你将${him}固定住，让${he}可以${hasAnyLegs(eventSlave) ? "crouch or kneel" : "lay"}，赤裸而脆弱。当你离开时，${he}明白了，环顾了阳台四周。`);
			let bestialityCount = 0;
			let analCount = jsRandom(5, 15);
			let vaginalCount = jsRandom(5, 15);
			let mammaryCount = jsRandom(5, 15);
			let oralCount = jsRandom(5, 15);
			if (V.seeBestiality === 1 && eventSlave.fetish === Fetish.BESTIALITY && jsRandom(1, 4) === 2) { // 1 out of 4 chance
				r.push(`<span class="bold">在寻找可以勾引的市民时，${he}注意到一只狗正盯着${him}，于是${he}朝它的方向诱人地扭了扭${his}屁股。</span>`);
				r.push(`狗咬了钩子，片刻之后 ${he} 就被狗 fuck 了 ${eventSlave.counter.bestiality === 0 ? "第一次。" : `once again.`}`);
				bestialityCount += 1;
				if (jsRandom(1, 10) === 5) {
					r.push(`骚动又引来了一条狗，第一条狗刚一结束、它的结消退下来，另一条狗就爬上了${him}。`);
					bestialityCount += jsRandom(1, 3);
				}
			} else {
				r.push(`${he}锁定最近一位关注${him}的公民，直直地盯着他的眼睛`);
				switch (eventSlave.fetish) {
					case "submissive":
						r.push(`<span class="bold">并顺从地乞求他对${him}做任何他想做的事。</span>`);
						break;
					case "cumslut":
						r.push(`<span class="bold">并乞求他过来喂${him}他的`);
						if (canTaste(eventSlave)) {
							r.push(`delicious`);
						} else {
							r.push(`warm`);
						}
						r.push(`cum.</span>`);
						oralCount += jsRandom(2, 7);
						break;
					case "humiliation":
						r.push(`<span class="bold">随着${he}开始无声地扭动身体，并因这种羞辱境况带来的<span class="devotion inc">兴奋</span>而脸红。</span>`);
						eventSlave.devotion += 2;
						break;
					case "buttslut":
						r.push(`<span class="bold">然后尽${he}所能转过身，向他献上${his} ${canDoAnal(eventSlave) ? "backdoor" : "warm hole"}，恳求他把鸡巴塞进${canDoAnal(eventSlave) ? `up ${his} ass`: `in ${his} vagina since he can't use ${his} ass`}.</span>`);
						break;
					case "boobs":
						r.push(`<span class="bold">and swings ${his} torso from side to side, bouncing ${his} breasts around lewdly.</span>`);
						mammaryCount += jsRandom(2, 7);
						break;
					case "pregnancy":
						r.push(`<span class="bold">并恳求他过来，把他的种子射进 ${canDoVaginal(eventSlave) ? canGetPregnant(eventSlave, !fertKnown(eventSlave)) ? `${his} fertile womb` : `${his} vagina` : `${him}`}.</span>`);
						vaginalCount += jsRandom(2, 7);
						break;
					case "dom":
					case "sadist":
						r.push(`<span class="bold">并挑衅他过来干 ${him}.</span>`);
						break;
					case "masochist":
						r.push(`<span class="bold">并且运用了一点逆反心理，开始求他不要打她屁股 ${his} helpless behind.</span>`);
						break;
					case "bestiality":
						r.push(`<span class="bold">and begs him to treat ${him} like the bitch ${he} 是。</span>`);
						break;
					default:
						r.push(`<span class="bold">and implores him to fuck ${him}.</span>`);
				}
				if (
					V.seeBestiality === 1 && jsRandom(1, 10) === 5 &&
					(canDoVaginal(eventSlave) || canDoAnal(eventSlave) || canDoOral(eventSlave))
				) { // 1 out of 10 chance
					if (jsRandom(1, 2) === 1) { // 50/50 chance
						r.push(`<span class="bold">Before the man gets to ${him} 反而是一群狗产生了兴趣。</span>`);
						r.push(`它们为了谁先上而互相争斗了一会儿，并且在之前 ${he} knows it ${his} ${canDoVaginal(eventSlave) ? "vagina" : canDoAnal(eventSlave) ? "anus" : "mouth"} is being fucked by a dog.`);
						const isViolent = jsRandom(0, 1);
						r.push(`第一只狗完事后，它的结消退下来，另一只狗中的一只 ${isViolent ? `<span class="health dec">violently</span> ` : ""}takes its place.`);
						if (isViolent) {
							healthDamage(eventSlave, 1);
						}
						bestialityCount += jsRandom(4, 10);
					} else {
						r.push(`Before the man gets to ${him} 一只狗产生了兴趣，开始嗅闻 ${his} ${canDoVaginal(eventSlave) ? "vagina" : canDoAnal(eventSlave) ? "anus" : "mouth"}.`);
						const isViolent = jsRandom(0, 1);
						r.push(`舔了几下后，那只狗爬了上去 ${him}${isViolent ? ` <span class="health dec">violently</span>` : ""}.`);
						if (isViolent) {
							healthDamage(eventSlave, 1);
						}
						bestialityCount += 1;
						if (jsRandom(1, 10) === 5) { // 1 out of 10 chance
							r.push(`骚动引来了另一只狗，第一只狗一完事、结一消退，另一只狗就爬了上去 ${him}.`);
							bestialityCount += jsRandom(1, 3);
						}
					}
				}
			}
			// do all the deeds
			analCount = Math.max(0, analCount - bestialityCount);
			vaginalCount = Math.max(0, vaginalCount - bestialityCount);
			mammaryCount = Math.max(0, mammaryCount - bestialityCount);
			oralCount = Math.max(0, oralCount - bestialityCount);
			repX(1250, "event", eventSlave);
			if (mammaryCount > 0) {
				seX(eventSlave, "mammary", "public", "penetrative", mammaryCount);
			}
			if (oralCount > 0 && canDoOral(eventSlave)) {
				seX(eventSlave, "oral", "public", "penetrative", oralCount);
			}
			if (analCount > 0 && canDoAnal(eventSlave)) {
				seX(eventSlave, "anal", "public", "penetrative", vaginalCount);
			}
			if (vaginalCount > 0 && canDoVaginal(eventSlave)) {
				seX(eventSlave, "vaginal", "public", "penetrative", vaginalCount);
			}
			if (bestialityCount !== 0) {
				for (let i = 0; i < bestialityCount; i++){
					if (canDoVaginal(eventSlave) && jsRandom(1, 2) === 1) { // 50/50 chance
						seX(eventSlave, "vaginal", "animal", "bestiality", 1);
					} else if (canDoAnal(eventSlave)) {
						seX(eventSlave, "anal", "animal", "bestiality", 1);
					} else {
						seX(eventSlave, "oral", "animal", "bestiality", 1);
					}
				}
				if (eventSlave.counter.bestiality > 10 && eventSlave.fetish !== Fetish.BESTIALITY && fetishChangeChance(eventSlave) > random(1, 100)) {
					eventSlave.fetish = Fetish.BESTIALITY;
					eventSlave.fetishKnown = 1;
					eventSlave.fetishStrength = 10;
					r.push(`被这么多动物干过，唤醒了她内心深处的某种东西 ${eventSlave.slaveName}. ${He} realizes that <span class="fetish gain">${he} enjoys doing depraved things with ${his} animal friends.</span>`);
				} else if (eventSlave.fetish === Fetish.BESTIALITY) {
					r.push(`<span class="fetish inc">Being fucked by dogs increases ${his} depravity.</span>`);
					eventSlave.fetishStrength += jsRandom(3, 6);
				}
			}
			// describe the outcome
			r.push(`You detail another slave to fetch ${him} after the public loses interest. A couple of hours later, you catch sight of ${him} 一瘸一拐地走向淋浴间，浑身凌乱不堪。 ${His} ${eventSlave.skin} 脸上和胸口溅满了精液, ${he}'s got`);
			if (eventSlave.dick > 0) {
				if (eventSlave.vagina > 0) {
					r.push(`${his} own ejaculate${canDoVaginal(eventSlave) ? ", cum, and ": " and "}pussyjuice`);
				} else {
					r.push(`${his} own ejaculate`);
				}
			} else {
				r.push(`${canDoVaginal(eventSlave) ? "cum and ": ""}pussyjuice`);
			}
			const holeDesc = canDoVaginal(eventSlave) ? canDoAnal(eventSlave) ? "holes are" : "vagina is" : "butthole is";
			r.push(`all over ${his} thighs${canDoVaginal(eventSlave) || canDoAnal(eventSlave) ? `, and ${his} well-fucked ${holeDesc} dripping semen` : ``}. ${He}'s certainly worked hard <span class="reputation inc">improving your reputation.</span>`);
			r.toParagraph();
			return r.container();
		}

		function like() {
			let didVaginal = false;
			let didAnal = false;
			const r = new SpacedTextAccumulator();
			r.push(`${He}'……丝毫不惊讶，当你朝……勾了勾手指 ${him} after a brief inspection, and skips over, looking excited. It's not in vain.`);
			if (eventSlave.fetish === Fetish.SUBMISSIVE) {
				r.push(`You shove ${him} 横放在阳台长椅的靠背上，然后拿 ${him} as ${he} moans with pleasure, happy you're using ${his} 身体。 ${He} pays no attention to the <span class="reputation inc">mildly appreciative</span> stares from passersby.`);
				repX(250, "event", eventSlave);
				if (canDoVaginal(eventSlave)) {
					didVaginal = true;
				} else {
					didAnal = true;
				}
			} else if (eventSlave.fetish === "cumslut") {
				r.push(`You push ${him} down to ${his} knees and`);
				if (V.PC.dick !== 0) {
					r.push(`shove your cock ${canPenetrateThroat(V.PC) ? `down ${his} throat` : `into ${his} mouth`}`);
					if (V.PC.vagina !== -1) {
						r.push(`so far ${he} 几乎能用尖端够到你的小穴 ${his} tongue`);
					}
				} else {
					r.push(`ride ${his} face`);
				}
				r.addToLast(`. ${He} pays no attention to the <span class="reputation inc">mildly appreciative</span> 路人投来的注视，一边呻吟着埋进你 ${he} pleasures your`);
				if (V.PC.dick !== 0) {
					r.push(`鸡巴。`);
				} else {
					r.push(`cunt.`);
				}
				repX(250, "event", eventSlave);
				seX(eventSlave, "oral", V.PC, "penetrative");
			} else if (eventSlave.fetish === "humiliation") {
				r.push(`你坐在阳台长椅上，拉过 ${him} down to sit on your`);
				if (V.PC.dick === 0) {
					r.push(`strap-on,`);
				} else {
					r.push(`cock,`);
				}
				r.push(`and then pull ${his} 双腿尽量张大，同时你操着 ${him}, displaying everything to the whole balcony`);
				if (eventSlave.belly >= 120000) {
					r.addToLast(`; ${his} ${belly} 然而，肚子垂得极低，挡住了视线`);
				} else {
					if (V.PC.vagina !== -1) {
						if (V.PC.dick !== 0) {
							r.addToLast(`: 顺便也挡住了你自己的小穴，它随着你将上方的阴茎来回活塞般抽插而上下滑动 ${him}`);
						}
					}
				}
				r.addToLast(`. ${He} <span class="devotion inc">laps up</span> the <span class="reputation inc">openly aroused</span> stares from ${his} growing audience.`);
				repX(500, "event", eventSlave);
				eventSlave.devotion += 3;
				if (canDoVaginal(eventSlave)) {
					didVaginal = true;
				} else {
					didAnal = true;
				}
			} else if (eventSlave.fetish === "buttslut") {
				r.push(`You shove ${him} 隔着阳台长椅的椅背，操 ${his} ass as ${he} moans with pleasure, happy you're using ${his} favorite hole. ${He} pays no attention to the <span class="reputation inc">mildly appreciative</span> stares from passersby, too focused on ${his} well-filled rectum to care.`);
				repX(250, "event", eventSlave);
				didAnal = true;
			} else if (eventSlave.fetish === "boobs") {
				r.push(`You push ${him} down to ${his} knees and`);
				if (V.PC.dick !== 0) {
					r.push(`press your cock between ${his} tits.`);
				} else {
					r.push(`ride ${his} 乳房。`);
				}
				r.push(`${He} pays no attention to the <span class="reputation inc">mildly appreciative</span> 路人的目光，享受着你的`);
				if (V.PC.dick !== 0) {
					r.push(`dick pounding ${his}`);
					if (eventSlave.nipples !== "fuckable") {
						r.push(`乳沟。`);
					} else {
						r.push(`breast.`);
					}
				} else {
					r.push(`cunt rubbing against one of ${his}`);
					if (eventSlave.nipples !== "fuckable") {
						r.push(`hard`);
					} else {
						r.push(`engorged`);
					}
					r.push(`nipples.`);
				}
				repX(250, "event", eventSlave);
				seX(eventSlave, "mammary", V.PC, "penetrative");
			} else if (eventSlave.fetish === "pregnancy") {
				r.push(`You shove ${him} 隔着阳台长椅的椅背，低声说 ${his} ear that you're going to breed ${him} in public. ${He} pays no attention to the <span class="reputation inc">mildly appreciative</span> 路人投来的目光，光是想到这点就已兴奋得顾不上在意。`);
				if (!canDoVaginal(eventSlave)) {
					r.push(`It's ${his} butt you'正在重新进行性行为，但 ${he} 不't let that disrupt ${his} fantasy.`);
				} else if (V.PC.dick === 0) {
					r.push(`The phallus in ${him} is a strap-on, but ${he} doesn't let that disrupt ${his} fantasy.`);
				} else if (eventSlave.pregKnown === 1) {
					r.push(`${He}'s already knocked up, but ${he} doesn't let that disrupt ${his} 想着怀上更多孩子的幻想。`);
				} else if (!isFertile(eventSlave, true)) {
					r.push(`${He}'s not fertile, but ${he} doesn't let that disrupt ${his} fantasy.`);
				}
				repX(250, "event", eventSlave);
				if (canDoVaginal(eventSlave)) {
					didVaginal = true;
				} else {
					didAnal = true;
				}
			} else if (eventSlave.fetish === "dom") {
				r.push(`You shove ${him} 背靠着墙，让你`);
				if (V.PC.dick !== 0) {
					r.push(`cock`);
				} else {
					r.push(`strap-on`);
				}
				r.push(`inside ${him} while ${he} wraps ${his} 双腿缠上你，牢牢抓住 ${his} butt, and hauling ${him} off the wall again, holding ${him} in midair`);
				if (eventSlave.belly >= 600000) {
					r.push(`(though ${his} ${belly} belly is resting on the ground)`);
				}
				r.addToLast(`. ${He} pays no attention to the <span class="reputation inc">mildly appreciative</span> 路人投来的目光，一心只想着拼命操弄 ${he} possibly can.`);
				repX(250, "event", eventSlave);
				if (canDoVaginal(eventSlave)) {
					didVaginal = true;
				} else {
					didAnal = true;
				}
			} else if (eventSlave.fetish === "sadist") {
				r.push(`你坐在阳台长椅上，拉过 ${him} down to sit on your`);
				if (V.PC.dick === 0) {
					r.push(`strap-on,`);
				} else {
					r.push(`cock,`);
				}
				r.push(`and then hand ${him} 一块平板电脑，上面显示着附近牢房的监控画面。 ${He} ignores the <span class="reputation inc">mildly appreciative</span> stares from passersby as you fuck ${him}, 被平板上的虐待和强奸场景深深吸引， ${his} trembling hands.`);
				repX(250, "event", eventSlave);
				if (canDoVaginal(eventSlave)) {
					didVaginal = true;
				} else {
					didAnal = true;
				}
			} else if (eventSlave.fetish === "masochist") {
				r.push(`You spin ${him} around cruelly, jerking ${him} 背靠着你的躯干，把`);
				if (V.PC.dick === 0) {
					r.push(`strap-on`);
				} else {
					r.push(`cock`);
				}
				r.push(`up ${his} butthole without bending ${him} over first. ${He} ignores the <span class="reputation inc">mildly appreciative</span> stares from passersby as you fuck ${him}, 沉溺于站立式粗暴肛交带来的美妙剧痛中，无暇顾及。`);
				repX(250, "event", eventSlave);
				didAnal = true;
			} else {
				r.push(`You appeal to ${his} uncomplicated tastes by letting ${him} 你坐在阳台长椅上，双手悠闲地`);
				if (eventSlave.nipples !== "fuckable") {
					r.push(`playing with`);
				} else {
					r.push(`fingering`);
				}
				r.push(`${his} nipples as ${he} rocks ${his} hips against you. ${He} pays no attention to the <span class="reputation inc">mildly appreciative</span> 路人的注视，集中在你的脸上，在你对此作出反应时微笑着 ${his} efforts.`);
				repX(250, "event", eventSlave);
				if (canDoVaginal(eventSlave)) {
					didVaginal = true;
				} else {
					didAnal = true;
				}
			}
			if (didAnal) {
				r.push(VCheck.Anal(eventSlave, 1));
			} else if (didVaginal) {
				r.push(VCheck.Vaginal(eventSlave, 1));
			}
			if (eventSlave.fetishStrength === 100 || eventSlave.fetish === Fetish.NONE) {
				r.push(`自从 ${he}'s totally sure of what gets ${him} 脱下，而你知道这种公开展示也让人 ${him} <span class="trust inc">trust you.</span>`);
				eventSlave.trust += 5;
			} else {
				r.push(`自从 ${he}'s developing ${his} kinks, this public display of ${his} sexual identity <span class="lightcoral">advances ${his} fetish.</span>`);
				eventSlave.fetishStrength += 4;
			}
			r.toParagraph();
			return r.container();
		}
	}
};
