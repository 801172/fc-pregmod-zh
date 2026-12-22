/*
Notes:
Raiding used to have godawful success rates,
especially when playing without the Special Force.
It has been rebalanced to improve capture odds.
If changing values, check your math and make sure that:
no target is completely impossible to capture, with or without SF,
odds of capturing an average target are about 50% WITHOUT the SF,
and odds of capturing a worst-case target are about 50% WITH fully upgraded SF.
*/

App.Events.SERaiding = class SERaiding extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.policies.raidingMercenaries === 1,
			() => V.week > V.raided + 6
		];
	}

	execute(node) {
		V.raided = V.week;
		let r = [];
		let MercCaptureL = -3;
		let MercCaptureU = 6;
		let raidEscapeL = -2;
		let raidEscapeU = 1;

		let artDiv = document.createElement("div"); // named container so we can replace it later
		node.appendChild(artDiv);

		r.push(`你的${V.mercenariesTitle}首领从生态建筑外的世界联系了你。看来你的${V.mercenariesTitle}在外出期间进行了一系列获利颇丰的劫掠，并决定在返回生态建筑的途中再碰碰运气，洗劫最后一个地点。作为他们名义上的领袖，他们询问你对少数几个潜在目标的看法。考虑到距离生态建筑的远近以及执行此类任务的时间敏感性，除了一段简短的描述外，你几乎没有别的依据来做决定。`);
		if (V.SF.Toggle && V.SF.Active >= 1) {
			const satEffect = function() {
				MercCaptureL += 2;
				MercCaptureU += 1;
				raidEscapeL -= 1;
			};

			const planeEffect = function() {
				MercCaptureL += 2;
				MercCaptureU += 1;
				raidEscapeL -= 1;
			};

			const comboEffect = function() {
				MercCaptureL += 2;
			};
			const hasSat = (V.SF.Squad.Satellite >= 1 && V.SF.SatLaunched > 0);
			const hasPlane = V.SF.Squad.SpacePlane >= 1;
			if (hasPlane || hasSat) {
				r.push(`通过能够使用${V.SF.Lower}的`);
				if (hasSat && hasPlane) {
					r.push(`卫星和太空飞机更是`);
					satEffect();
					planeEffect();
					comboEffect();
				} else if (hasSat) {
					r.push(`satellite it is`);
					satEffect();
				} else if (hasPlane) {
					r.push(`space plane it is`);
					planeEffect();
				}
				r.push(`目标逃脱的可能性更低。`);
			}
		}
		const MercCapture = random(MercCaptureL, MercCaptureU);
		const raidEscape = random(raidEscapeL, raidEscapeU);

		App.Events.addParagraph(node, r);
		r = [];

		r.push(`值得考虑的是，尽管${V.mercenariesTitle}会为公司将绝大部分被俘的囚犯变为奴隶，但他们会把俘获的最优秀的奴隶献给你，以表示对你崇高地位的敬意。`);

		let originArray = [];
		originArray.push("politician");
		originArray.push("law enforcement officer");
		originArray.push("investor");
		originArray.push("scientist");
		originArray.push("lawyer");
		if (V.seeDicks !== 100) {
			originArray.push("housewife");
			originArray.push("university professor");
			originArray.push("university student");
			originArray.push("female military officer");
			originArray.push("military soldier");
			originArray.push("doctor");
			originArray.push("nun");
			originArray.push("journalist");
			originArray.push("local news anchor");
			originArray.push("classical dancer");
			originArray.push("classical musician");
			originArray.push("shut-in");
			originArray.push("procuress");
		}
		if (V.seeDicks !== 0) {
			originArray.push("male military officer");
			originArray.push("monk");
		}

		const targets = App.UI.DOM.appendNewElement("p", node, `你的 ${V.mercenariesTitle} 望向你寻求指引，会攻击你选择的目标。`);

		for (let ser = 0; ser < 3; ser++) {
			r = [];
			r.push(`这`);
			if (ser === 0) {
				r.push(`first`);
			} else if (ser === 1) {
				r.push(`second`);
			} else {
				r.push(`third and final`);
			}
			r.push(`target`);

			let targetEscape = 0;
			const origin = originArray.pluck();
			const slave = createRaidee(origin);
			const {
				He, His,
				he, his, him, himself, woman, girl, wife
			} = getPronouns(slave);
			switch (origin) {
				case "housewife":
					r.push(`是旧世界某国乡间的一座田园诗般的宅邸。它的主人是一位颇有名气的商人，但常常不在他那广阔的庄园里。宅邸里住着一些仆人和女佣，但主要住户是他的${wife}。听起来，${he}并不是年轻的${woman}，但以某种虚假的方式来说还算有吸引力，尽管那副皮囊早已被岁月侵蚀得松弛下垂，仿佛只是用几块腐烂的肉皮勉强拼凑而成，散发出令人作呕的腥臭味。`);
					break;
				case "university professor":
					r.push(`是旧世界一所仍在运营的大学的系办公室。这所大学以拥有一个多元且能力出众的教师队伍而自豪，经常吹嘘其众多的女教授是其进步议程的象征。虽然这些女教授可能不再年轻，但她们都受过良好的教育，头脑相当聪明。系主任也不例外，是一位${woman}，拥有极高的学术资历。`);
					break;
				case "university student":
					r.push(`是仍在运作的旧世界大学的学生宿舍。这所大学以其多元且富有创造力的学生群体为傲，常常吹嘘其大量女学生是其进步议程的象征。尽管她们年轻，这些学生很可能受益于教育，相当聪明。据各方说法，她们中最漂亮的一位也不例外，是一名学业成绩耀眼的学生。`);
					break;
				case "female military officer":
					r.push(`是一位军官，目前正前往旧世界敌对势力之间新冲突的前线。为了掩饰${his}的高阶军衔，${he}只带着一小队士兵护送出行，因此成为奴役的绝佳目标。这位军官毕业于旧世界一所著名的军事学院，对战场并不陌生，尽管取得了${his}的显著成就，却仍保留着${his}女性气质。`);
					break;
				case "male military officer":
					r.push(`是一名军官，目前正前往旧世界两个敌对势力之间新冲突的前线。为了伪装${his}的高军衔，${he}只带着一小队士兵随行，因此成了奴役的绝佳目标。这名军官毕业于旧世界一所著名的军事学院，对战场并不陌生。`);
					break;
				case "military soldier":
					r.push(`是老世界一座城镇中当地驻军的营房。镇上大多数年轻男子已被派往一场新冲突的前线，因此镇子征召了一批年轻女性来填补驻军。尽管这些士兵很可能未经考验，她们仍接受过一定程度的战斗训练。她们的军士是这支队伍名义上的领导者，不过 ${he} 之所以担任这个职位，是因为家族关系，而非任何真正的军阶资历。`);
					break;
				case "doctor":
					r.push(`这是一家位于旧世界贫困城市的医院，周围充斥着罪犯和毒品交易，但医院本身却因其卓越的医疗团队而声名远扬。这家医院的医生和护士都是经验丰富的资深专业人士，其中最引人注目的是那位女医生，她是 ${his} 领域的杰出先驱，以精湛的医术和冷静的判断力闻名于世。`);
					break;
				case "nun":
					r.push(`是一个隐居的宗教团体，位于两个当前冲突区之间的山脉中。团体成员已从世界崩溃的社会秩序中退出，在山间隐居地建立了公社，日复一日地以平静的沉思和祈祷度过。尽管修女们没有真正的领袖，但其中一人已成为姐妹中最虔诚者。`);
					break;
				case "monk":
					r.push(`是一个隐居的修道团体，位于两个当前冲突区之间的山脉中。团体成员已从世界崩溃的社会秩序中退出，在山间隐居地建立了公社，日复一日地以平静的沉思和祈祷度过。尽管僧侣们没有真正的领袖，但其中一人已成为兄弟中最虔诚者，他的虔诚甚至让其他僧侣感到羞辱与嫉妒。`);
					break;
				case "journalist":
					r.push(`是一家受人尊敬的旧世界报业公司的办公室。该报以调查性新闻报道闻名，尤其是作为少数愿意深入探索自由城市这个美丽新世界的公司之一。该报毫无疑问冉冉升起的新星是一位年轻记者，她直言不讳地批评蓄奴和其他自由城市传统。`);
					break;
				case "local news anchor":
					r.push(`是旧世界一座宁静小镇当地新闻频道的录音棚。新闻频道本身平平无奇，只是小镇乏味生活的一个古雅提醒，唯有其新闻主播例外。这位主播与${his}当地居民形成鲜明对比，因为做了大量的${his}整形手术，这很可能是为了抓住青春，以免${his}令人觊觎的主播职位被更年轻的${woman}抢走。`);
					break;
				case "classical dancer":
					r.push(`是位于一座贵族气派的旧世界城市中心的表演艺术剧院。剧院本身通常不会被视为首选目标，只是今晚它的舞台上有著名舞团登台献艺。该舞团演员阵容中的明珠是一位年轻的${girl}${(V.pedoMode === 0) ?`, barely past ${his} majority,` : ``}据说其表演让全世界的观众都感动落泪。`);
					break;
				case "law enforcement officer":
					r.push(`是旧世界一座小镇警察局的分局。该警局以经费严重不足而臭名昭著，而且几乎不可能配备充足的人手。尽管如此，其中一名警官仍因${his}对法律条文的极端严苛执行而在当地声名狼藉，尽管${his}只是个毫无地位的小镇警察。`);
					break;
				case "classical musician":
					r.push(`是旧世界一座贵族城市中心的音乐厅。音乐厅本身通常不会被视作理想目标，只不过今晚它的舞台上有支著名乐团登台献艺。乐团阵容中的骄傲是一位 `);
					if (slave.visualAge < 13) {
						r.push(`little ${girl}`);
					} else if (slave.visualAge <= 18) {
						r.push(`teenager`);
					} else if (slave.visualAge <= 24) {
						r.push(`young ${woman}`);
					} else if (slave.visualAge <= 32) {
						r.push(`${woman}`);
					} else {
						r.push(`mature ${woman}`);
					}
					r.push(`其演奏${his}乐器的技艺曾让听众感动落泪。`);
					break;
				case "politician":
					r.push(`是一场为旧世界政客竞选连任的集会。尽管这场集会极其公开，但俘获一位有声望政客的好处可能超过风险。`);
					break;
				case "shut-in":
					r.push(`是你方舟城外一处臭名昭著的蛰居者的小屋。并非特别出众的目标，但能为你 ${V.mercenariesTitle} 节省大量时间和精力。这位蛰居者 ${himself} 一直是此处一景，至今已有 `);
					if (slave.visualAge < 13) {
						r.push(`只有一小会儿，`);
					} else if (slave.visualAge <= 18) {
						r.push(`some time,`);
					} else if (slave.visualAge <= 32) {
						r.push(`years,`);
					} else {
						r.push(`decades,`);
					}
					r.push(`许多人猜测${he}仍是处女${(slave.visualAge > 32) ? ` despite ${his} mature age` : ``}.`);
					break;
				case "procuress":
					r.push(`是附近冲突地区为弱势女性开设的中途之家。这所中途之家远非正经机构，其经营者是一名臭名昭著的老鸨，会把${his}客人卖为奴隶。突袭这所中途之家可以省下老鸨对新一批奴隶收取的费用，而老鸨${himself}则是诱人的额外奖励。`);
					break;
				case "investor":
					r.push(`是旧世界仍在运营的最后几场商业博览会之一。过去，这类博览会常常是创新和企业发展的展示舞台，但近年来却变成了行业停滞的可悲景象。这场博览会的主旨演讲者是一位有着数十年经验、声誉良好的投资者，希望为一些有价值但濒临倒闭的公司注入新的活力。`);
					break;
				case "scientist":
					r.push(`是位于旧世界与自由城市之间无法地带的一座研究实验室。在这里，科学家们赤裸裸地进行着各种禁忌实验，不受政府监管或道德限制的束缚，肆无忌惮地不断拓展已知世界的边界。他们事实上的领导者是一位科学家同行，也是最早为追求知识而离开旧世界的人之一，他的身体上布满了各种实验留下的伤痕与疤痕，仿佛在诉说着他为知识所付出的惨痛代价。`);
					break;
				case "lawyer":
					r.push(`是一家律师事务所的办公室，该律所经营于旧世界与自由城市之间的边界地带。所内律师从旧世界国家与新兴自由城市之间不稳定的法律渠道中获利，主要业务是起草合同，或促成商品、服务和奴隶的转移。该律所唯一的资深合伙人是这一新兴法律领域的先驱之一，在${his}一生中的大部分时间里一直是坚定的企业倡导者，他曾在无数个夜晚，以铁腕手段将那些反抗的奴隶绑在冰冷的铁架上，用皮鞭抽打他们的脊背，直到他们流下血泪，才签下那份充满屈辱的契约。`);
					break;
			}

			slave.origin = `你的${V.mercenariesTitle}在劫掠时抓住了$him；$he曾是一名${origin}。`;
			setHealth(slave, random(30, 50));
			slave.devotion = random(-45, -25);
			slave.trust = random(-60, -75);
			slave.oldDevotion = slave.devotion;

			r.push(`${origin}是本次突袭的主要目标。${He}的<span class="race">${slave.race}。</span>`);
			if (slave.physicalAge <= 6) {
				r.push(`${He} 是个年幼的孩子，应该很容易看管。`);
				targetEscape -= 2;
			} else if (slave.physicalAge <= 12) {
				r.push(`${He} 虽然只是个孩子，但 ${his} 的袖子里可能藏着些惊喜。`);
				targetEscape += 1;
			} else if (slave.physicalAge >= 100) {
				r.push(`${He}真的非常非常老了，连蹒跚走开的机会都没有。`);
				targetEscape -= 5;
			} else if (slave.physicalAge >= 85) {
				r.push(`${He}年事已高，应该不难捕获。`);
				targetEscape -= 3;
			} else if (slave.physicalAge >= 70) {
				r.push(`${He} 年纪大了，行动也迟缓。`);
				targetEscape -= 1;
			}
			if (slave.weight > 190) {
				r.push(`${His}胖得极其离谱，以至于突袭时最好铺上减速带，以阻止${his}靠小淘气驱动的飞行。`);
				targetEscape -= 5;
			} else if (slave.weight > 160) {
				r.push(`${His}的体型极其肥胖，不太可能走远，尤其是遇到楼梯时。`);
				targetEscape -= 3;
			} else if (slave.weight > 95) {
				r.push(`${His} 身材相当肥胖。`);
				targetEscape -= 2;
			} else if (slave.weight > 30) {
				r.push(`${His} 身材相当丰满。`);
				targetEscape -= 1;
			} else if (slave.weight < -95) {
				r.push(`${He}太瘦了，${he}看起来几乎骨瘦如柴。`);
				targetEscape -= 1;
			} else if (slave.weight < -10) {
				r.push(`${His} 纤细的身形很适合在人群和狭窄空间里穿梭。`);
				targetEscape += 1;
			} else {
				r.push(`${He}体重相当平均。`);
			}
			if (slave.muscles > 30) {
				r.push(`${His}沉重的肌肉让${him}不堪重负。`);
				targetEscape -= 1;
			} else if (slave.muscles > 5) {
				r.push(`${His}的肌肉结实，但仍很灵活。`);
				targetEscape += 1;
			} else if (slave.muscles < -30) {
				r.push(`${His}的肌肉几乎无力支撑${him}站立，更不用说提供飞行的力量了。`);
				targetEscape -= 3;
			} else if (slave.muscles < -5) {
				r.push(`${His}身体柔软而松弛。`);
				targetEscape -= 1;
			} else {
				r.push(`${His}身体肌肉量中等。`);
			}
			if (slave.height >= 185) {
				r.push(`${He}个子够高，${his}的身高让${him}很容易被认出来。`);
				targetEscape -= 2;
			} else if (slave.height < 150) {
				r.push(`${He}矮得让${his}的身高使${him}很难被注意到。`);
				targetEscape += 1;
			} else {
				r.push(`${He}身高普通。`);
			}
			if (slave.boobs >= 2000) {
				r.push(`${He} 的胸部大得荒谬。`);
				targetEscape -= 3;
			} else if (slave.boobs >= 800) {
				r.push(`${He} 的胸部相当丰满。`);
				targetEscape -= 1;
			} else if (slave.boobs >= 400) {
				r.push(`${He} 的胸部大小适中。`);
			} else if (slave.genes === "XX") { // no flat-chested bonus for men
				r.push(`${He} 胸部相当平坦。`);
				targetEscape += 1;
			}
			if (slave.butt >= 6) {
				r.push(`${He} 臀部极其巨大。`);
				targetEscape -= 1;
			} else if (slave.butt >= 4) {
				r.push(`${He} 屁股很大。`);
			} else if (slave.butt >= 2) {
				r.push(`${He}的屁股普普通通。`);
			} else {
				r.push(`${He}的屁股很扁。`);
				targetEscape += 1;
			}
			if (slave.dick >= 5) {
				r.push(`${His} 的阴茎足够大，以至于减慢了 ${him} 的速度。`);
				targetEscape -= 1;
			}
			if (slave.balls >= 5 && slave.scrotum > 0) {
				r.push(`${His} 的睾丸在奔跑时很可能会疼，足以拖慢 ${him}。`);
				targetEscape -= 1;
			}
			if (slave.preg >= slave.pregData.normalBirth - 1 && slave?.pregKnown === 1) {
				r.push(`${His}成熟隆起的孕肚极有可能使${him}完全无法在没有帮助的情况下逃跑。只要${his}羊水破了，就几乎注定${his}的逃亡失败。`);
				targetEscape -= 10;
			} else if (slave.belly >= 60000) {
				r.push(`${He} 规模如此巨大 ${slave?.pregKnown === 1 ? `pregnant` : `swollen`} ${him} 要想徒步逃脱几乎是不可能的。`);
				targetEscape -= 10;
			} else if (slave.belly >= 10000) {
				r.push(`${His} ${slave?.pregKnown === 1 ? `pregnant` : `swollen`} belly is likely to preclude ${him} from escaping on foot at all.`);
				targetEscape -= 5;
			} else if (slave.belly >= 5000) {
				r.push(`${He}明显${slave?.pregKnown === 1 ? `pregnant` : `bloated`}并且在${his}逃脱期间可能表现得谨慎而缓慢。`);
				targetEscape -= 3;
			} else if (slave.belly >= 1500) {
				r.push(`${his} 的腰腹部微微圆润，可能是早期怀孕，这可能会让 ${him} 分心，顾不上逃跑。`);
				targetEscape -= 1;
			}

			// pity points for players without Special Force
			// 25% chance at 5 and 50% at 6 targetEscape to reduce targetEscape by 1
			// RAISE THESE VALUES if maximum targetEscape is increased
			if (!(V.SF.Toggle && V.SF.Active >= 1)) {
				if (targetEscape >= 5 && random(5, 8) <= targetEscape) {
					targetEscape--;
				}
			}

			r.push(App.UI.DOM.makeElement("div", App.UI.DOM.link(
				`这 ${origin}`,
				() => {
					jQuery(targets).empty().append(raidingAssault(slave, origin, targetEscape));
				}
			)));
			App.Events.addParagraph(targets, r);
		}

		function createRaidee(origin) {
			let slave;
			let pram = {};
			switch (origin) {
				case "housewife":
					slave = GenerateNewSlave("XX", {
						minAge: 33, maxAge: 39, disableDisability: 1, ageOverridesPedoMode: 1
					});
					generateSalonModifications(slave);
					slave.boobs += 800;
					slave.boobsImplant += 800;
					slave.boobsImplantType = "normal";
					slave.butt += 1;
					slave.buttImplant += 1;
					slave.buttImplantType = "normal";
					slave.face = 55;
					slave.faceImplant += 20;
					slave.anus = 1;
					slave.vagina = 1;
					slave.ovaries = 1;
					if (isFertile(slave) && V.seePreg !== 0) {
						slave.preg = either(-1, -1, -1, 0, 0, 0, 5, 10, 20, 30, 39);
						if (slave.preg > 0) {
							slave.pregType = setPregType(slave);
							WombImpregnate(slave, slave.pregType, SID.GENERIC, slave.preg);
							slave.pregWeek = slave.preg;
							SetBellySize(slave);
							discoverPregnancy(slave);
						}
					} else {
						slave.preg = 0;
						slave.contraceptives = 1;
					}
					slave.skill.vaginal = 35;
					slave.skill.oral = 35;
					slave.skill.anal = 15;
					slave.skill.whoring = 35;
					slave.teeth = "normal";
					slave.weight = random(-50, 130);
					slave.career = either("a housewife", "a trophy wife");
					slave.clothes = "conservative clothing";
					break;
				case "university professor":
					slave = GenerateNewSlave("XX", {
						minAge: 35, maxAge: 55, disableDisability: 1, ageOverridesPedoMode: 1
					});
					slave.career = "a professor";
					slave.face = random(15, 100);
					slave.vagina = 1;
					slave.skill.oral = 35;
					slave.skill.anal = 15;
					slave.skill.whoring = 0;
					slave.skill.entertainment = 10;
					slave.intelligence = random(70, 90);
					slave.intelligenceImplant = 30;
					slave.teeth = "normal";
					slave.weight = random(-20, 90);
					if (isFertile(slave) && V.seePreg !== 0) {
						slave.preg = either(-1, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 5, 10, 20, 30, 39);
						if (slave.preg > 0) {
							slave.pregType = setPregType(slave);
							WombImpregnate(slave, slave.pregType, SID.GENERIC, slave.preg);
							slave.pregWeek = slave.preg;
							SetBellySize(slave);
							discoverPregnancy(slave);
						}
					} else {
						slave.preg = 0;
						slave.contraceptives = 1;
					}
					slave.clothes = "nice business attire";
					break;
				case "university student":
					slave = GenerateNewSlave("XX", {
						minAge: 14, maxAge: 22, disableDisability: 1, ageOverridesPedoMode: 1
					});
					slave.career = "a student";
					generateSalonModifications(slave);
					slave.face = random(15, 100);
					slave.anus = 0;
					slave.vagina = 1;
					slave.skill.vaginal = 0;
					slave.skill.anal = 0;
					slave.skill.oral = 0;
					slave.skill.whoring = 0;
					slave.skill.entertainment = 0;
					slave.intelligence = random(0, 60);
					slave.intelligenceImplant = 15;
					slave.teeth = "normal";
					slave.weight = random(-60, 40);
					if (isFertile(slave) && V.seePreg !== 0) {
						slave.preg = either(-1, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 5, 10);
						if (slave.preg > 0) {
							slave.pregType = setPregType(slave);
							WombImpregnate(slave, slave.pregType, SID.GENERIC, slave.preg);
							slave.pregWeek = slave.preg;
							SetBellySize(slave);
							discoverPregnancy(slave);
						}
					} else {
						slave.preg = 0;
						slave.contraceptives = 1;
					}
					slave.clothes = "a schoolgirl outfit";
					break;
				case "female military officer":
					slave = GenerateNewSlave("XX", {
						minAge: 26, maxAge: 45, disableDisability: 1, ageOverridesPedoMode: 1
					});
					slave.career = "a military officer";
					generateSalonModifications(slave);
					slave.face = random(15, 100);
					slave.vagina = 1;
					slave.skill.oral = 35;
					slave.skill.anal = 15;
					slave.skill.whoring = 0;
					slave.skill.combat = 70;
					slave.skill.entertainment = 10;
					slave.intelligence = random(20, 60);
					slave.intelligenceImplant = 15;
					slave.teeth = "normal";
					slave.weight = 0;
					slave.muscles = 25;
					slave.clothes = "a military uniform";
					break;
				case "male military officer":
					slave = GenerateNewSlave("XY", {
						minAge: 26, maxAge: 45, disableDisability: 1, ageOverridesPedoMode: 1
					});
					slave.career = "a military officer";
					slave.skill.penetrative = 35;
					slave.skill.anal = 0;
					slave.skill.oral = 0;
					slave.skill.whoring = 0;
					slave.skill.combat = 70;
					slave.intelligence = random(20, 60);
					slave.intelligenceImplant = 15;
					slave.hStyle = either("buzzcut", "bun", "shaved", "neat");
					slave.hLength = jsRandom(1, 9);
					slave.boobs = 150;
					slave.vagina = -1;
					slave.clit = 0;
					slave.ovaries = 0;
					slave.preg = 0;
					slave.dick = random(3, 5);
					slave.balls = random(2, 4);
					slave.scrotum = slave.balls;
					slave.anus = 0;
					slave.weight = 0;
					slave.muscles = 50;
					slave.clothes = "battledress";
					break;
				case "military soldier":
					pram = {disableDisability: 1, minAge: 18};
					if (V.pedoMode === 1) {
						pram.ageOverridesPedoMode = 1;
					} else {
						pram.maxAge = 25;
					}
					slave = GenerateNewSlave("XX", pram);
					slave.career = "a soldier";
					slave.face = random(15, 100);
					slave.vagina = 1;
					slave.skill.oral = 35;
					slave.skill.anal = 15;
					slave.skill.whoring = 0;
					slave.skill.combat = 70;
					slave.skill.entertainment = 10;
					slave.intelligenceImplant = 15;
					slave.teeth = "normal";
					slave.weight = random(0, 20);
					slave.muscles = 10;
					if (isFertile(slave) && V.seePreg !== 0) {
						slave.preg = either(-1, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 5, 5);
						if (slave.preg > 0) {
							slave.pregType = setPregType(slave);
							WombImpregnate(slave, slave.pregType, SID.GENERIC, slave.preg);
							slave.pregWeek = slave.preg;
							SetBellySize(slave);
							discoverPregnancy(slave);
						}
					} else {
						slave.preg = 0;
						slave.contraceptives = 1;
					}
					slave.clothes = "battledress";
					break;
				case "doctor":
					slave = GenerateNewSlave("XX", {
						minAge: 28, maxAge: 55, disableDisability: 1, ageOverridesPedoMode: 1
					});
					slave.career = "a doctor";
					slave.face = random(15, 100);
					slave.vagina = 1;
					slave.skill.oral = 35;
					slave.skill.anal = 15;
					slave.skill.whoring = 0;
					slave.skill.entertainment = 10;
					slave.intelligence = random(60, 90);
					slave.intelligenceImplant = 30;
					slave.teeth = "normal";
					slave.weight = random(-40, 40);
					if (isFertile(slave) && V.seePreg !== 0) {
						slave.preg = either(-1, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 5, 10);
						if (slave.preg > 0) {
							slave.pregType = setPregType(slave);
							WombImpregnate(slave, slave.pregType, SID.GENERIC, slave.preg);
							slave.pregWeek = slave.preg;
							SetBellySize(slave);
							discoverPregnancy(slave);
						}
					} else {
						slave.preg = 0;
						slave.contraceptives = 1;
					}
					slave.clothes = "a nice nurse outfit";
					break;
				case "nun":
					slave = GenerateNewSlave("XX", {minAge: 18, maxAge: 70, disableDisability: 1});
					slave.career = "a nun";
					slave.anus = 0;
					slave.vagina = 0;
					slave.weight = random(-100, -20);
					slave.attrXX = random(10, 50);
					slave.attrXY = random(10, 50);
					slave.energy = random(5, 20);
					slave.skill.vaginal = 0;
					slave.skill.oral = 15;
					slave.skill.anal = 0;
					slave.skill.whoring = 0;
					slave.skill.entertainment = 0;
					slave.behavioralFlaw = "devout";
					slave.sexualFlaw = "repressed";
					slave.clothes = "a penitent nuns habit";
					break;
				case "monk":
					slave = GenerateNewSlave("XY", {minAge: 18, maxAge: 70, disableDisability: 1});
					slave.career = "a nun"; // will become "a monk" in convertCareer if male pronouns are enabled
					slave.anus = 0;
					slave.vagina = 0;
					slave.weight = random(-100, -20);
					slave.attrXX = random(10, 50);
					slave.attrXY = random(10, 50);
					slave.energy = random(5, 20);
					slave.skill.vaginal = 0;
					slave.skill.oral = 15;
					slave.skill.anal = 0;
					slave.skill.whoring = 0;
					slave.skill.entertainment = 0;
					slave.behavioralFlaw = "devout";
					slave.sexualFlaw = "repressed";
					slave.clothes = "a penitent nuns habit"; // TODO: fix when we have suitable masculine clothing options
					break;
				case "journalist":
					slave = GenerateNewSlave("XX", {
						minAge: 18, maxAge: 26, disableDisability: 1, ageOverridesPedoMode: 1
					});
					slave.career = "a journalist";
					generateSalonModifications(slave);
					slave.face = random(-20, 0);
					slave.anus = 0;
					slave.vagina = 1;
					slave.skill.vaginal = 0;
					slave.skill.anal = 0;
					slave.skill.oral = 0;
					slave.skill.whoring = 0;
					slave.skill.entertainment = 35;
					slave.intelligence = random(0, 100);
					slave.intelligenceImplant = 15;
					slave.behavioralFlaw = "liberated";
					slave.sexualFlaw = "idealistic";
					slave.weight = random(-40, 40);
					if (isFertile(slave) && V.seePreg !== 0) {
						slave.preg = either(-1, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 5, 10);
						if (slave.preg > 0) {
							slave.pregType = setPregType(slave);
							WombImpregnate(slave, slave.pregType, SID.GENERIC, slave.preg);
							slave.pregWeek = slave.preg;
							SetBellySize(slave);
							discoverPregnancy(slave);
						}
					} else {
						slave.preg = 0;
						slave.contraceptives = 1;
					}
					slave.clothes = "nice business attire";
					break;
				case "local news anchor":
					slave = GenerateNewSlave("XX", {
						minAge: 35, maxAge: 39, disableDisability: 1, ageOverridesPedoMode: 1
					});
					slave.boobs += 800;
					slave.boobsImplant += 800;
					slave.boobsImplantType = "fillable";
					slave.butt += 1;
					slave.buttImplant += 1;
					slave.buttImplantType = "normal";
					slave.face = 55;
					slave.faceImplant += 20;
					slave.anus = 1;
					slave.vagina = 1;
					slave.preg = 0;
					slave.contraceptives = 1;
					slave.ovaries = 1;
					slave.skill.vaginal = 35;
					slave.skill.oral = 35;
					slave.skill.anal = 15;
					slave.skill.whoring = 35;
					slave.skill.entertainment = 35;
					slave.career = "a local news anchor";
					slave.weight = random(-40, 40);
					slave.clothes = "slutty business attire";
					break;
				case "classical dancer":
					slave = GenerateNewSlave("XX", {maxAge: 20, disableDisability: 1});
					slave.career = "a classical dancer";
					slave.prestige = 1;
					slave.prestigeDesc = "$He曾是一支著名舞蹈团的骄傲。";
					slave.face = random(-20, 40);
					slave.anus = 0;
					slave.vagina = 1;
					slave.skill.vaginal = 0;
					slave.skill.anal = 0;
					slave.skill.oral = 0;
					slave.skill.whoring = 0;
					slave.skill.entertainment = 50;
					if (slave.physicalAge >= 12) {
						slave.teeth = "normal";
					}
					slave.weight = random(-100, -10);
					slave.clothes = "a ball gown";
					break;
				case "law enforcement officer":
					pram = {minAge: 18, disableDisability: 1};
					if (V.pedoMode === 1) {
						pram.ageOverridesPedoMode = 1;
					} else {
						pram.maxAge = 25;
					}
					slave = GenerateNewSlave("", pram);
					slave.career = "a law enforcement officer";
					slave.face = random(15, 100);
					if (slave.vagina >= 0) {
						slave.vagina = 1;
					}
					slave.skill.oral = 35;
					if (slave.anus > 0) {
						slave.skill.anal = 15;
					}
					slave.skill.whoring = 0;
					slave.skill.combat = 70;
					slave.skill.entertainment = 10;
					slave.intelligenceImplant = 15;
					slave.weight = random(-10, 90);
					slave.muscles = random(10, 35);
					if (isFertile(slave) && V.seePreg !== 0) {
						slave.preg = either(-1, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 5, 5);
						if (slave.preg > 0) {
							slave.pregType = setPregType(slave);
							WombImpregnate(slave, slave.pregType, SID.GENERIC, slave.preg);
							slave.pregWeek = slave.preg;
							SetBellySize(slave);
							discoverPregnancy(slave);
						}
					} else {
						slave.preg = 0;
						slave.contraceptives = 1;
					}
					slave.clothes = "a police uniform";
					break;
				case "classical musician":
					slave = GenerateNewSlave("XX", {maxAge: 43, disableDisability: 1, ageOverridesPedoMode: 1});
					slave.career = "a classical musician";
					slave.prestige = 1;
					slave.prestigeDesc = "$He曾是一支著名管弦乐团的骄傲。";
					slave.face = random(-20, 0);
					slave.anus = 0;
					slave.skill.vaginal = 0;
					slave.skill.anal = 0;
					slave.skill.oral = 0;
					slave.skill.whoring = 0;
					slave.skill.entertainment = 50;
					if (slave.physicalAge >= 12) {
						slave.teeth = "normal";
					}
					slave.weight = random(-50, 15);
					if (slave.vagina > 0) {
						if (isFertile(slave) && V.seePreg !== 0) {
							slave.preg = either(-1, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 5, 10);
							if (slave.preg > 0) {
								slave.pregType = setPregType(slave);
								WombImpregnate(slave, slave.pregType, SID.GENERIC, slave.preg);
								slave.pregWeek = slave.preg;
								SetBellySize(slave);
								discoverPregnancy(slave);
							}
						} else {
							slave.preg = 0;
							slave.contraceptives = 1;
						}
						slave.vagina = 1;
					}
					slave.clothes = "a halter top dress";
					break;
				case "politician":
					slave = GenerateNewSlave("", {
						minAge: 35, maxAge: 65, disableDisability: 1, ageOverridesPedoMode: 1
					});
					slave.career = "a politician";
					slave.prestige = 2;
					slave.prestigeDesc = "$He 在 $his 的前世是广为人知的政治家。$His 的面容曾出现在许多竞选海报上。";
					slave.face = random(15, 100);
					if (slave.vagina >= 0) {
						slave.vagina = 1;
					}
					slave.skill.oral = 35;
					if (slave.anus > 0) {
						slave.skill.anal = 15;
					}
					slave.skill.whoring = 0;
					slave.skill.entertainment = 10;
					slave.intelligence = random(60, 90);
					slave.intelligenceImplant = 30;
					slave.teeth = "normal";
					slave.weight = random(-10, 60);
					if (isFertile(slave) && V.seePreg !== 0) {
						slave.preg = either(-1, -1, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 10, 20, 30, 39);
						if (slave.preg > 0) {
							slave.pregType = setPregType(slave);
							WombImpregnate(slave, slave.pregType, SID.GENERIC, slave.preg);
							slave.pregWeek = slave.preg;
							SetBellySize(slave);
							discoverPregnancy(slave);
						}
					} else {
						slave.preg = 0;
						slave.contraceptives = 1;
					}
					slave.clothes = "nice business attire";
					break;
				case "shut-in":
					slave = GenerateNewSlave("XX", {maxAge: 43, disableDisability: 1});
					generateSalonModifications(slave);
					slave.career = "a shut-in";
					slave.anus = 0;
					slave.face = random(15, 100);
					slave.vagina = 0;
					slave.skill.oral = 35;
					slave.skill.anal = 15;
					slave.skill.whoring = 0;
					slave.skill.entertainment = 10;
					slave.weight = random(-100, 60);
					slave.clothes = "spats and a tank top";
					break;
				case "procuress":
					slave = GenerateNewSlave("XX", {
						minAge: 20, maxAge: 65, disableDisability: 1, ageOverridesPedoMode: 1
					});
					slave.career = "a procuress";
					slave.face = random(15, 100);
					slave.vagina = 1;
					slave.skill.oral = 35;
					slave.skill.anal = 15;
					slave.skill.whoring = 25;
					slave.skill.entertainment = 25;
					slave.intelligence = random(51, 80);
					slave.weight = random(-10, 120);
					slave.clothes = "slutty business attire";
					break;
				case "investor":
					slave = GenerateNewSlave("", {
						minAge: 35, maxAge: 55, disableDisability: 1, ageOverridesPedoMode: 1
					});
					slave.career = "an investor";
					slave.prestige = 1;
					slave.prestigeDesc = "$He是一位来自往昔时代、声誉良好的投资者。";
					slave.face = random(15, 100);
					if (slave.vagina >= 0) {
						slave.vagina = 1;
					}
					slave.skill.oral = 35;
					if (slave.anus > 0) {
						slave.skill.anal = 15;
					}
					slave.skill.whoring = 0;
					slave.skill.entertainment = 10;
					slave.intelligence = random(51, 80);
					slave.intelligenceImplant = 15;
					slave.weight = random(-50, 60);
					if (isFertile(slave) && V.seePreg !== 0) {
						slave.preg = either(-1, -1, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 10, 20, 30, 39);
						if (slave.preg > 0) {
							slave.pregType = setPregType(slave);
							WombImpregnate(slave, slave.pregType, SID.GENERIC, slave.preg);
							slave.pregWeek = slave.preg;
							SetBellySize(slave);
							discoverPregnancy(slave);
						}
					} else {
						slave.preg = 0;
						slave.contraceptives = 1;
					}
					slave.clothes = "nice business attire";
					break;
				case "scientist":
					slave = GenerateNewSlave("", {minAge: 28, maxAge: 55, disableDisability: 1});
					slave.career = "a scientist";
					slave.face = random(15, 100);
					if (slave.vagina >= 0) {
						slave.vagina = 1;
					}
					slave.skill.oral = 35;
					if (slave.anus > 0) {
						slave.skill.anal = 15;
					}
					slave.skill.whoring = 0;
					slave.skill.entertainment = 10;
					slave.intelligence = random(70, 90);
					slave.intelligenceImplant = 30;
					slave.teeth = "normal";
					slave.weight = random(-50, 50);
					slave.clothes = "conservative clothing"; // TODO: fix when we have suitable masculine clothing options
					break;
				case "lawyer":
					slave = GenerateNewSlave("", {
						minAge: 30, maxAge: 55, disableDisability: 1, ageOverridesPedoMode: 1
					});
					slave.career = "a lawyer";
					slave.face = random(15, 100);
					if (slave.vagina >= 0) {
						slave.vagina = 1;
					}
					slave.skill.oral = 35;
					if (slave.anus > 0) {
						slave.skill.anal = 15;
					}
					slave.skill.whoring = 0;
					slave.skill.entertainment = 20;
					slave.intelligence = random(20, 50);
					slave.intelligenceImplant = 15;
					slave.weight = random(-50, 140);
					if (isFertile(slave) && V.seePreg !== 0) {
						slave.preg = either(-1, -1, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 10, 20, 30, 39);
						if (slave.preg > 0) {
							slave.pregType = setPregType(slave);
							WombImpregnate(slave, slave.pregType, SID.GENERIC, slave.preg);
							slave.pregWeek = slave.preg;
							SetBellySize(slave);
							discoverPregnancy(slave);
						}
					} else {
						slave.preg = 0;
						slave.contraceptives = 1;
					}
					slave.clothes = "nice business attire";
					break;
			}
			return slave;
		}

		function raidingAssault(slave, origin, targetEscape) {
			const el = new DocumentFragment();
			const r = [];
			r.push(`你做出选择，指挥你的${V.mercenariesTitle}发起突袭，试图夺得${origin}。`);
			const {
				He,
				he, his, him, himself, wife, woman
			} = getPronouns(slave);

			switch (origin) {
				case "housewife":
					if (targetEscape > MercCapture) {
						r.push(`不知怎的，${wife}设法躲过了你的雇佣兵。`);
					} else if (raidEscape === 1) {
						r.push(`你的${V.mercenariesTitle}撬开宅邸安全室的门，却发现${woman}已经上吊${himself}以逃避抓捕。真是浪费。`);
					} else {
						r.push(`你的${V.mercenariesTitle}撬开宅邸安全室的门，把抗议着的宅邸${wife}从深处拖了出来。宅邸${wife}惊恐地看着你的${V.mercenariesTitle}在${his}的仆人和女仆身上发泄欲望，知道${his}从残暴强奸中得到的喘息必定只是暂时的恩赐。`);
						newSlave(slave); // skip New Slave Intro
					}
					break;
				case "university professor":
					if (targetEscape > MercCapture) {
						r.push(`与大学安保团队的对抗让教授们逃脱了${V.mercenariesTitle}的抓捕。`);
					} else if (raidEscape === 1) {
						r.push(`你的${V.mercenariesTitle}遭到大学教授们的意外抵抗，并在保安大批赶到之前被迫匆忙撤退。`);
					} else {
						r.push(`你的${V.mercenariesTitle}把教授们和他们的系主任逼到大学众多会议室中的一间，当这些学者迅速投降后，把他们押上垂直起降机。系主任在乘垂直起降机返回你的生态建筑途中，惊恐地看着${his}的同事和同行被你的雇佣兵成批强奸。凭借${his}受过教育的头脑，${he}知道被从类似命运中单独挑出来必定意味着${he}正被留给某人，并担心那个人会是谁。`);
						newSlave(slave); // skip New Slave Intro
					}
					break;
				case "university student":
					if (targetEscape > MercCapture) {
						r.push(`与大学安保团队的对抗让学生们逃脱了${V.mercenariesTitle}的抓捕。`);
					} else if (raidEscape === 1) {
						r.push(`你的${V.mercenariesTitle}遭到大学生们的意外抵抗，并在保安大批赶到之前被迫匆忙撤退。`);
					} else {
						r.push(`你的${V.mercenariesTitle}把学生们逼到房间角落，在他们无力地抗议时将其一个个拖往VTOL。那位出类拔萃的学生在乘坐VTOL返回你的生态建筑途中，惊恐地看着${his}朋友和同龄人被你的雇佣兵大肆强奸。凭借${his}受过良好教育的头脑，${he}知道，从类似命运中被单独挑出必定意味着${he}正被留给某个人，并担忧那个人会是谁。`);
						newSlave(slave);// skip New Slave Intro
					}
					break;
				case "female military officer":
				case "male military officer":
					if (targetEscape > MercCapture) {
						r.push(`军官的护卫与${V.mercenariesTitle}展开枪战，混乱中军官徒步逃脱了抓捕。`);
					} else if (raidEscape === 1) {
						r.push(`当你的雇佣兵在军官的护卫面前占据上风时，${he}迅速将${his}的配枪抵到${his}太阳穴并扣动扳机。真是浪费。`);
					} else {
						r.push(`当你的雇佣兵在军官的护卫队面前占据上风时，${he}立刻把${his}制式武器抵在${his}太阳穴上，却犹豫了。幸运的是，你的${V.mercenariesTitle}中有一人就在附近，能够从${his}僵硬的手指间夺下手枪。沮丧的军官被铐住并带回VTOL运输。军官在乘坐VTOL返回你的生态建筑途中，看着你的${V.mercenariesTitle}强奸${his}落败的下属。鉴于他们受到的残酷对待，${he}怀疑${his}能免于同样命运并非因为任何战场行为准则。`);
						newSlave(slave);
						// skip New Slave Intro
					}
					break;
				case "military soldier":
					if (targetEscape > MercCapture) {
						r.push(`年轻士兵们英勇地与${V.mercenariesTitle}作战，直到被击溃。尽管你在战场上击败了他们，你的${V.mercenariesTitle}却无法抓住任何徒步逃跑的士兵。`);
					} else if (raidEscape === 1) {
						r.push(`年轻士兵们信念坚定不移，战至最后。硝烟散去时，兵营里堆满了尸体，没有一名士兵活着可供俘虏。`);
					} else {
						r.push(`年轻的士兵们英勇地战斗，但当战局对他们不利时，他们决定投降。他们的中尉被铐上剩下的幸存者，带回VTOL进行运输。中尉在返回弧形建筑的VTOL飞行途中，看着 ${his} 童年好友变成战友被你的雇佣兵强奸。 ${He} 想知道为什么 ${he} 被免于这种似乎共同的命运，但怀疑这与 ${his} 名义上的更高军衔关系不大。`);
						newSlave(slave);
						// skip New Slave Intro
					}
					break;
				case "doctor":
					if (targetEscape > MercCapture) {
						r.push(`仅凭医院保安人员根本不是${V.mercenariesTitle}的对手，但就在他们即将被击溃时，一群作为病人被收治的敌对帮派分子和罪犯组成了不安的联盟，加入战斗并扭转了战局。`);
					} else if (raidEscape === 1) {
						r.push(`医院本身的安保人员根本不是你的雇佣兵的对手，但与他们联手的还有一个不安的联盟，由敌对帮派分子和曾被收治为病人的罪犯组成。尽管你的 ${V.mercenariesTitle} 占了上风，他们却懊恼地发现，医生及其员工已在肆无忌惮的交火中被杀，尸体横陈在血泊中，内脏被撕裂，血液从破碎的颅骨中喷涌而出，惨状令人作呕。`);
					} else {
						r.push(`医院安保人员轻易被制服并迅速投降，使你的${V.mercenariesTitle}几乎没费什么周折就拘押了医生及其员工。那位显赫的医生在乘坐VTOL途中，眼看着${his}同事和同行被你的雇佣兵强奸。${He}天真地希望，${he}之所以免于那种命运，是出于对${his}医学知识的渴望，而非对${his}身体的觊觎。`);
						newSlave(slave);
						// skip New Slave Intro
					}
					break;
				case "nun":
					if (targetEscape > MercCapture) {
						r.push(`当${V.mercenariesTitle}逼近公社时，被一群正在照料场地的年轻修女发现了。在你的${V.mercenariesTitle}拉近距离之前，他们退回到社区围墙后面，并封死了身后的大门。`);
					} else if (raidEscape === 1) {
						r.push(`当你的${V.mercenariesTitle}逼近时，修女们逃入内殿，并在身后闩上门。当最后一道屏障被撬开时，你的${V.mercenariesTitle}发现修女们宁愿集体自杀也不愿被俘。`);
					} else {
						r.push(`手无寸铁且毫无防备的修女们轻易被你的${V.mercenariesTitle}吓服，并被一个个带往VTOL。最虔诚的修女激烈地祈祷，直到${he}被铐着从内殿拖出来。这位虔诚的修女在整个VTOL航程中都在热切祈祷，而${his}修女姐妹们正被你的雇佣兵强奸。${He}天真地相信，${his}的虔诚与信仰会让${him}免于和${his}修女姐妹们同样的命运。`);
						newSlave(slave);
						// skip New Slave Intro
					}
					break;
				case "monk":
					if (targetEscape > MercCapture) {
						r.push(`当${V.mercenariesTitle}逼近公社时，被一群正在照料场地的年轻僧侣发现了。在你的${V.mercenariesTitle}拉近距离之前，他们退回到社区围墙后面，并封死了身后的大门。`);
					} else if (raidEscape === 1) {
						r.push(`当你的 ${V.mercenariesTitle} 逼近时，僧侣们逃进他们的内殿，并在身后闩上门。当最后一道屏障被撬开时，你的 ${V.mercenariesTitle} 发现僧侣们宁愿集体自杀也不愿被俘虏。`);
					} else {
						r.push(`手无寸铁、毫无防备的僧侣们轻易被你的${V.mercenariesTitle}吓住，一个接一个被带往垂直起降飞行器。最虔诚的修士拼命祈祷，直到${he}戴着手铐被从内殿拖出来。这位虔诚的僧侣在整个飞行途中都热切祈祷，而${his}名修士正被你的雇佣兵强奸。${He}天真地相信，${his}的虔诚与信仰会让${him}免于遭受与${his}名修士相同的命运。`);
						newSlave(slave);
						// skip New Slave Intro
					}
					break;
				case "journalist":
					if (targetEscape > MercCapture) {
						r.push(`尽管${V.mercenariesTitle}轻易制服了公司里唯一的一名保安，但没来得及在他触发警报之前完成。面对当地执法部门即将到来的局面，你的${V.mercenariesTitle}匆忙撤退。`);
					} else if (raidEscape === 1) {
						r.push(`你的${V.mercenariesTitle}遭到报社员工的激烈抵抗，他们借这次突袭之机，将废奴主义言论变成暴力行动。最终，你的${V.mercenariesTitle}在执法部门赶到之前撤离了大楼。`);
					} else {
						r.push(`一旦独自的保安被制服，公司里的记者和编辑们便安静地接受束缚，然后走出大楼，进入等待的VTOL。记者花费VTOL飞行的时间观看你的雇佣兵强奸${his}的同事。${He}仔细研究每一个残酷的细节，将每一个痛苦的尖叫记录在${his}的脑海中，希望有一天${he}能够逃脱，撰写出超越所有其他报道的编辑文章。`);
						newSlave(slave);
						// skip New Slave Intro
					}
					break;
				case "local news anchor":
					if (targetEscape > MercCapture) {
						r.push(`对${V.mercenariesTitle}来说不幸的是，新闻频道当时似乎正在采访当地民兵驻军的成员。遭遇超出预期的火力后，你的${V.mercenariesTitle}明智地撤出了战斗。`);
					} else if (raidEscape === 1) {
						r.push(`你的 ${V.mercenariesTitle} 能够制服新闻主播，并仓皇逃离录音室。然而就在他们准备登上等候的 VTOL 时，主播的头部却被一名 ${his} 长期粉丝转为跟踪者开枪击中。看来，如果他无法得到 ${him}，那么你也将永远失去它。`);
					} else {
						r.push(`新闻主播被顺利制服，没有引起任何麻烦，随后被悄悄带出录音棚，押进等候的垂直起降飞行器。主播起初在飞行途中颇有抗拒，但在得知${he}那套顶层豪华公寓的奢华之后，很快就变得安分起来。`);
						newSlave(slave);
						// skip New Slave Intro
					}
					break;
				case "classical dancer":
					if (targetEscape > MercCapture) {
						r.push(`尽管${V.mercenariesTitle}是优秀的士兵，但他们粗鲁且缺乏教养。他们无法融入观众，很快就被发现，从而让舞蹈团得到警告，得以从剧院逃脱。`);
					} else if (raidEscape === 1) {
						r.push(`当你的${V.mercenariesTitle}逼近舞台并亮出隐藏的武器时，舞团备受宠爱的明星惊得失去${his}平衡，从舞台上滚落。${he}砸在地上的尖锐脆响让观众和舞团剩下的成员陷入歇斯底里，而你的${V.mercenariesTitle}在周围汹涌的混乱中离开了剧院。`);
					} else {
						r.push(`你的${V.mercenariesTitle}一逼近舞台并亮出暗藏的武器，舞团便立刻投降。在震惊的观众注视下，每名成员都被戴上手铐，押出门外，带往等候的垂直起降飞行器。这名舞者在整个飞行途中都陷入极度恐惧，因为${his}的朋友和同行正被你的${V.mercenariesTitle}在${him}周围强奸。${He}抱着一线希望，认为${he}之所以免于同样的命运，是出于对${his}舞蹈才华的渴求，而不是对${his}身体的觊觎。`);
						newSlave(slave);
						// skip New Slave Intro
					}
					break;
				case "law enforcement officer":
					if (targetEscape > MercCapture) {
						r.push(`尽管人手不足，这个分局似乎收到了数量惊人的军用级装备。警员们凭借压倒性的火力，将你的 ${V.mercenariesTitle} 围困在一片血肉模糊的废墟中，直到增援部队如钢铁洪流般涌入，用密集的弹雨将你的部队逼得节节败退，最终狼狈撤退，留下满地残肢断臂与汩汩流淌的鲜血。`);
					} else if (raidEscape === 1) {
						r.push(`尽管人数和火力都处于劣势，警官们仍坚守到最后一刻。你的${V.mercenariesTitle}想要抓捕的那位出色警官最后一个倒下，被一阵弹雨压制。`);
					} else {
						r.push(`你的${V.mercenariesTitle}拔枪破门冲进分局。分局人手严重不足，每名警官都被从各个角度拔出的多把武器指着，所以分局那位优秀的警察${woman}正式把分局及其警官投降交给你的佣兵，也就不足为奇了。`);
						r.push(`这名军官在整个飞行途中都冷漠地看着${his}名同僚被你的${V.mercenariesTitle}在${him}周围强奸。在${his}抵达后、${he}走出垂直起降飞行器之前，${he}通知你的${V.mercenariesTitle}，${he}打算就他们所谓的罪行将这些人逐一绳之以法。`);
						newSlave(slave);
						// skip New Slave Intro
					}
					break;
				case "classical musician":
					if (targetEscape > MercCapture) {
						r.push(`尽管${V.mercenariesTitle}是优秀的士兵，但他们粗鲁且缺乏教养。他们无法融入观众，很快就被发现，从而让管弦乐团得到警告，得以从音乐厅逃脱。`);
					} else if (raidEscape === 1) {
						r.push(`当你的${V.mercenariesTitle}逼近舞台并亮出隐藏的武器时，管弦乐团的头牌惊得失去${his}平衡，从舞台上滚落。${he}砸在地上的尖锐脆响让观众和乐团剩下的成员陷入歇斯底里，而你的${V.mercenariesTitle}在周围汹涌的混乱中离开了音乐厅。`);
					} else {
						r.push(`你的${V.mercenariesTitle}一逼近舞台并亮出暗藏的武器，乐团便立刻投降。在震惊的观众注视下，每名成员都被戴上手铐，押出门外，带往等候的垂直起降飞行器。这名乐手在整个飞行途中都陷入极度恐惧，因为${his}的朋友和同行正被你的${V.mercenariesTitle}在${him}周围强奸。${He}抱着一线希望，认为${he}之所以免于同样的命运，是出于对${his}音乐才华的渴求，而不是对${his}身体的觊觎。`);
						newSlave(slave);
						// skip New Slave Intro
					}
					break;
				case "politician":
					if (targetEscape > MercCapture) {
						r.push(`${V.mercenariesTitle}在惊恐平民汇成的漩涡中与政客的安保人员发生冲突，对峙持续了相当一段时间。等到你的${V.mercenariesTitle}能够推进时，他们发现政客已经被撤离了。`);
					} else if (raidEscape === 1) {
						r.push(`随着${his}的安保人员被击败，${his}支持者人群又提供不了任何保护，这名政客试图拿起${his}倒下的保镖的一把手枪来保护${himself}。对${him}和你的雇佣兵来说不幸的是，这名政客对枪械的了解差得惊人，当${he}扣动扳机时，竟一枪打中了${himself}的脸。政客一死，你的${V.mercenariesTitle}除了撤出场地之外也做不了什么。`);
					} else {
						r.push(`随着${his}的安保人员被击败，${his}支持者人群又提供不了任何保护，这名政客立刻投降，希望${he}不会受到伤害，随后被押送到等候的VTOL。政客在VTOL飞行途中一直很安静，只是打破${his}沉默，询问你的${V.mercenariesTitle}${he}要被带到哪里、为什么。当他们没有回答时，${he}只是摆弄${his}衣服，仿佛正要去参加一场重要采访。`);
						newSlave(slave);
						// skip New Slave Intro
					}
					break;
				case "shut-in":
					if (targetEscape > MercCapture) {
						r.push(`${V.mercenariesTitle}撬开那名隐居者的门，却发现棚屋空无一人。从餐桌上还冒着热气的饭菜以及几乎不见灰尘来看，${he}似乎刚离开不久。不知怎的，那狡猾的`);
						if (slave.visualAge < 13) {
							r.push(`little`);
						} else if (slave.visualAge <= 18) {
							r.push(`teen`);
						} else if (slave.visualAge <= 24) {
							r.push(`young`);
						} else if (slave.visualAge <= 32) { // do nothing
						} else {
							r.push(`old`);
						}
						r.push(`这小妖精一定是看到你的${V.mercenariesTitle}过来了。`);
					} else if (raidEscape === 1) {
						r.push(`当${V.mercenariesTitle}破门闯入那个闭门不出者的棚屋时，迎接他们的是一股尘土与腐坏的恶臭。从无力地挂在楼梯扶手上的尸体判断，这个隐居者不久前已经${his}结束了自己的生命。`);
					} else {
						r.push(`当你的${V.mercenariesTitle}撞开那名闭门不出者的棚屋大门时，迎接他们的是一名惊讶且有些邋遢的${woman}，正盯着他们看。尽管${his}缺乏社交，${he}仍很清楚不该和一小队武装${V.mercenariesTitle}争论，于是安静地接受被押送回等候的VTOL。这名闭门不出者在VTOL飞行途中安静地坐在${his}座位上。你的${V.mercenariesTitle}对${his}的沉默感到困惑，试图与${him}交谈，却没有得到任何回应。`);
						newSlave(slave);
						// skip New Slave Intro
					}
					break;
				case "procuress":
					if (targetEscape > MercCapture) {
						r.push(`${V.mercenariesTitle}撞开中途之家的大门，发现一群抽泣着的年轻女子，她们紧紧抓住他们的靴子，恳求救援。清点完她们之后，你的${V.mercenariesTitle}发现老鸨已不见踪影。看来那个狡猾的老妇人不知怎么竟在${V.mercenariesTitle}到达之前就设法${his}逃脱了。`);
					} else if (raidEscape === 1) {
						r.push(`当你的${V.mercenariesTitle}进入中途之家时，里面的贫困妇女误以为他们是国际救援队。你的${V.mercenariesTitle}还没来得及解释，那些妇女便因自由的希望而陷入疯狂，冲进老鸨的办公室，徒手把${him}撕成碎片。`);
					} else {
						r.push(`当你的${V.mercenariesTitle}进入中途之家时，里面的贫困妇女把他们误认为一支国际救援队。在你的${V.mercenariesTitle}来得及说不是之前，女人们便团结起来，把老鸨从${his}办公室拖出来，并亲自制服了${him}。${V.mercenariesTitle}几乎只需护送这些咧嘴笑的女子前往等候的VTOL，而她们则把抗议的老鸨一起拖走。老鸨在VTOL飞行途中不安地看着那些${he}打算卖为奴隶的女孩被你的雇佣兵强奸。${he}非但没有良心，还意识到${his}自己的被捕意味着${he}不久也难逃这种待遇。这一发现让${him}泪流满面，顺着${his}成熟的脸庞落下，${he} ${himself}注定要面对把许多女孩送去的同样命运。`);
						newSlave(slave);
						// skip New Slave Intro
					}
					break;
				case "investor":
					if (targetEscape > MercCapture) {
						r.push(`${V.mercenariesTitle} 突袭了商业博览会并彻底搜查了场地，却发现那位投资者从未到场。一名惊恐的商人告诉你的 ${V.mercenariesTitle}，${he} 以安全风险加剧为由解释 ${his} 缺席。`);
					} else if (raidEscape === 1) {
						r.push(`当你的 ${V.mercenariesTitle} 在博览会上把那位投资者逼到角落时，${he} 似乎误以为他们是国际警察，想因 ${him} 先前的经济犯罪将其逮捕。在 ${he} 被制服之前，投资者吞下一颗藏好的药丸，随即倒地身亡。`);
					} else {
						r.push(`当你的 ${V.mercenariesTitle} 在博览会上把投资者逼到角落时，${he} 似乎把他们误认成了国际警察，以为对方要因先前的经济犯罪逮捕 ${him}。${He} 不情愿地投降，随后被押送回一架等候中的垂直起降飞行器。投资者在飞行途中一直练习 ${his} 的推销话术、技巧和演讲。看来 ${he} 还没明白 ${his} 目的地是哪里，也没明白抵达后等待 ${him} 的命运。`);
						newSlave(slave);
						// skip New Slave Intro
					}
					break;
				case "scientist":
					if (targetEscape > MercCapture) {
						r.push(`当${V.mercenariesTitle}持枪冲进实验室时，首席科学家将一瓶神秘液体掷向他们。烟雾瞬间浓稠至极，呛得你的${V.mercenariesTitle}不得不撤出建筑，而科学家们趁机逃之夭夭。当你的${V.mercenariesTitle}重新进入建筑时，里面已空无一人。`);
					} else if (raidEscape === 1) {
						r.push(`你的${V.mercenariesTitle}炸开实验室入口后，大部分科学家随即投降。还没来得及给${he}戴上手铐，首席科学家就猛灌了一口某个神秘烧杯里的液体。看着${he}倒地身亡时${his}脸上那副得意的神情，你的${V.mercenariesTitle}怀疑那液体本意是产生转化效果，而不是寻死。`);
					} else {
						r.push(`你的 ${V.mercenariesTitle} 炸开实验室入口后不久，大部分科学家便投降了。还没等 ${he} 被铐上，首席科学家就从某个装有液体的神秘烧杯中猛喝了一大口。随着 ${his} 脸上得意的神情逐渐消退，很明显，这种液体并没有产生 ${he} 所期望的转化效果。这名科学家在乘坐 VTOL 的途中，眼睁睁看着 ${his} 同事和同行在 ${him} 周围遭到强奸。地球上一些最伟大的头脑被沦为性对象，这本身就足够令人不安，但意识到 ${he} 很可能也无法幸免于这样的命运，让 ${woman} 泪流满面。`);
						newSlave(slave);
						// skip New Slave Intro
					}
					break;
				case "lawyer":
					if (targetEscape > MercCapture) {
						r.push(`看来律师早已预料到旧世界边缘边境可能发生冲突，因此 ${V.mercenariesTitle} 才刚踏入大楼，律师事务所的办公室便立即自动封锁，他们几乎无法做出任何行动。面对被困在冲突区域的前景，你的 ${V.mercenariesTitle} 立即选择放弃，狼狈地撤回到他们的垂直起降飞行器中。`);
					} else if (raidEscape === 1) {
						r.push(`你的${V.mercenariesTitle}没费多大劲就抓住了律师事务所的员工，但当他们打开律师办公室的门时，发现${him}口吐白沫、毫无反应。从${his}桌上显而易见的大量药瓶来看，${he}似乎找到了逃避抓捕的唯一漏洞。`);
					} else {
						r.push(`你的 ${V.mercenariesTitle} 轻而易举地抓获了律师事务所的员工，但当他们打开律师办公室的门时，却发现 ${him} 口吐白沫、毫无反应。尽管 ${his} 试图给 ${himself} 下药让其自杀，但药效只是暂时的，律师很快发现 ${himself} 正被押上一架等候的垂直起降飞行器，同行的还有 ${his} 员工。在乘坐垂直起降飞行器的途中，律师几乎没怎么留意 ${him} 四周 ${his} 员工遭到强暴的情景。相反，${he} 似乎几乎陷入沉思，仿佛正集中精力寻找某种漏洞或法律手段，以逃避降临到 ${his} 员工身上的命运。`);
						newSlave(slave);
						// skip New Slave Intro
					}
					break;
			}
			if (targetEscape > MercCapture || raidEscape === 1) {
				r.push(`你的${V.mercenariesTitle}没有带回最终奖品，但鉴于他们在外面取得的其他成功，仍然情绪高涨。`);
			} else {
				App.Events.drawEventArt(artDiv, slave);
			}
			App.Events.addParagraph(el, r);

			return el;
		}
	}
};
