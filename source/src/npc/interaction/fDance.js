/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fDance = function(slave) {
	const frag = new DocumentFragment();

	// TODO: expand fetish blocks
	const {
		He, His,
		he, his, him, hers, himself, woman, girl
	} = getPronouns(slave);
	const {his: hisP, women: womenP, woman: womanP} = getPronouns(V.PC);

	const text = new SpacedTextAccumulator(frag);

	text.push(
		intro(),
		consummation(),
	);

	// TODO: more varied reactions planned
	if (random(1, 100) > (100 + slave.devotion)) {
		text.push(slaveGainsFlaw());
	} else if (random(1, 100) > (110 - slave.devotion)) {
		text.push(slaveGainsQuirk());
	}

	text.toParagraph();

	return frag;

	function intro() {
		return `你让 ${V.assistant.name} 召来 ${slave.slaveName}，并打开一些情色音乐。当你的奴隶到达时，${he} 发现你办公室的灯光正闪烁着夜店色彩。你朝办公室中央的平台做了个手势，让 ${him} 为你跳舞。`;
	}

	function consummation() {
		const text = [];

		text.push(
			skill(),
			weight(),
			devotion(),
			face(),
			strip(),
			conclusion(),
		);

		return text.join(' ');

		function skill() {
			const text = [];


			if (slave.skill.entertainment > 99) {
				text.push(`${He} 优雅地将${his}的屁股滑上舞台，然后戏剧性地抬起${his}修长的 ${(hasBothLegs(slave)) ? `legs one at a time` : `leg`} onto the platform. Circling to ${his} ${(hasBothLegs(slave)) ? `knees` : `knee`}, ${he} raises ${his} ass in the air`);

				if (hasAnyArms(slave)) {
					text.push(`并滑过 ${his} ${(hasBothArms(slave)) ? `hands` : `hand`} up ${his} ${(hasBothLegs(slave)) ? `legs` : `leg`}`);
				}

				text.push(`当 ${he} 站直时。`);
			} else if (slave.skill.entertainment > 60) {
				text.push(`${He} 在你舞台上占据了 ${his} 应有的位置。`);
			} else if (slave.skill.entertainment > 40) {
				text.push(`${He} 去你的舞台上站到 ${his} 的位置，为 ${his} ${getWrittenTitle(slave)} 跳舞。`);
			} else if (slave.skill.entertainment > 20) {
				text.push(`${He}登上平台，开始在钢管上磨蹭起来。`);
			} else if (slave.skill.entertainment > 9) {
				text.push(`${He}爬上平台，抓住杆子。`);
			} else if (slave.skill.entertainment > -10) {
				text.push(`${He}爬上平台，抓住杆子。`);
			}


			return text.join(' ');
		}

		function weight() {
			const text = [];

			if (slave.weight > 190) {
				text.push(`${He} 是如此的 ${either("enormous", "massive")}，以至于 ${he} 几乎无法移动 ${his} 的体重。${His} 在每一次移动时都会摇晃和颤动，形成了一幅不断翻滚的脂肪波纹画布。`);
			} else if (slave.weight > 160) {
				text.push(`${He} 非常庞大，${his} 的体重每次 ${he} 摆动时都威胁着要将 ${him} 拉下去。${His} 在每一次移动时都会摇晃和颤动，形成了一幅不断翻滚的脂肪波纹画布。`);
			} else if (slave.weight > 130) {
				text.push(`当你的奴隶随音乐摇摆扭动时，${His}胖乎乎的肉褶跳着它们自己的节拍。`);
			} else if (slave.weight > 50) {
				text.push(`${he}移动时，${His}胖乎乎的身体诱人地晃动着。`);
			} else if (slave.weight > 20) {
				text.push(`${His} 的身姿随着音乐摇曳摆动，极为诱人。`);
			} else if (slave.weight > 0) {
				text.push(`${His} 纤细的身材被 ${his} 的舞蹈所突出。每当 ${he} 摆动 ${his} 的臀部或扭动 ${his} 的臀部时，就会突出 ${his} 的腰部轮廓。`);
			} else if (slave.weight < 0) {
				text.push(`你的奴隶纤细的身材随着音乐滑动，就像一只 ${either("belly dancer", "stripper")}。${He} 身材苗条紧致，几乎没有脂肪可言，`);

				if (slave.boobs > 400) {
					text.push(`making ${his} tits`);
					if (slave.butt > 1) {
						text.push(`and ass`);
					}
					text.push(`${his} 舞蹈的主要焦点。`);
				} else {
					if (slave.butt > 1) {
						text.push(`把${his}的臀部作为${his}舞蹈的重点。`);
					} else {
						text.push(`完全平坦。${His} 的身体平坦而带有少女感，呈现出一种雅致诱人的姿态。`);
					}
				}
			}

			return text.join(' ');
		}

		function devotion() {
			const text = [];

			if (slave.devotion < -20) {
				text.push(`很明显，${he}讨厌在你面前展示自己。${He}怨恨你让${him}为你跳舞，`);

				if (slave.trust < -50) {
					text.push(`但 ${he} 太害怕你了，根本看不到如果 ${he} 反抗会有什么后果`);
				} else {
					text.push(`并拒绝服从。为了使 ${him} 服从，一条绳子被从`);

					if (slave.collar !== "none") {
						switch (slave.collar) {
							case "uncomfortable leather":
								text.push(`${his}皮革项圈上的钢环`);
								break;
							case "preg biometrics":
								text.push(`${his} collar`);
								break;
							case "silk ribbon":
								text.push(`${his} silk ribbon`);
								break;
							case "tight steel":
								text.push(`${his} steel collar`);
								break;
							case "shock punishment":
								text.push(`${his} shock collar`);
								break;
							case "neck corset":
								text.push(`${his}颈部束衣前端的O形环`);
								break;
							case "stylish leather":
								text.push(`${his} collar`);
								break;
							case "satin choker":
								text.push(`${his} choker collar`);
								break;
							case "heavy gold":
								text.push(`${He} 戴着一条沉重的金项圈，是极为招摇的炫耀。`);
								break;
							case "pretty jewelry":
								text.push(`${his} ornate collar`);
								break;
							case "bell collar":
								text.push(`将${his}的铃铛连接到${his}项圈上的环，以及`);
								break;
							case "leather with cowbell":
								text.push(`将${his}的铃铛连接到${his}项圈上的环，以及`);
								break;
							case "bowtie":
								text.push(`${his} bowtie collar`);
								break;
							case "neck tie":
								text.push(`${his} neck tie`);
								break;
							case "ancient Egyptian":
								if (slave.piercing.nose.weight === 2) {
									text.push(`${his} nose ring.`);
								} else if (slave.piercing.nipple.weight === 2) {
									text.push(`${his} nipple chain.`);
								} else {
									text.push(`${his} wesekh.`);
								}
								break;
							case "cruel retirement counter":
							case "nice retirement counter":
								text.push(`${his} retirement counter`);
								break;
							default:
								if (slave.piercing.nose.weight === 2) {
									text.push(`${his} nose ring`);
								} else if (slave.piercing.nipple.weight === 2) {
									text.push(`${his} nipple chain`);
								} else {
									text.push(`一条为此场合戴在${his}脖子上的项圈，以及`);
								}
						}
					} else if (slave.mouthAccessory !== "none") {
						switch (slave.mouthAccessory) {
							case "dildo gag":
								text.push(`${his}口塞带上的一个环`);
								break;
							case "massive dildo gag":
								text.push(`${his}口塞带上的一个环`);
								break;
							case "ball gag":
								text.push(`在 ${his} 的口塞背面上的一个环`);
								break;
							case "bit gag":
								text.push(`${his} 侧面的环咬住`);
								break;
							case "ring gag":
								text.push(`一根在${his}嘴里的横杆，比${his}环形口塞稍宽`);
						}
					} else if (slave.faceAccessory !== "none") {
						switch (slave.faceAccessory) {
							case "porcelain mask":
								if (slave.piercing.nose.weight === 2) {
									text.push(`${his} nose ring`);
								} else if (slave.piercing.nipple.weight === 2) {
									text.push(`${his} nipple chain`);
								} else {
									text.push(`一个套在${his}脖子上的项圈`);
								}
						}
					}

					text.push(`拴在杆子上，以防${him}下来。每当${he}停止跳舞，链条就会被再收紧一点，`);

					switch (slave.collar) {
						case "uncomfortable leather":
							text.push(`勒着${him}，皮革把${his}的皮肤磨得发红破皮；`);
							break;
						case "tight steel":
							text.push(`毫不留情地扼住${him}；`);
							break;
						case "shock punishment":
							text.push(`一道电流穿过${his}的项圈；`);
							break;
						case "neck corset":
							text.push(`让呼吸更加困难；`);
							break;
						case "ancient Egyptian":
							if (slave.piercing.nose.weight === 2) {
								text.push(`拉扯着 ${his} 的鼻环；`);
							} else if (slave.piercing.nipple.weight === 2) {
								text.push(`几欲从 ${his} 敏感的皮肉上撕裂下来；`);
							} else {
								text.push(`拉扯着${his}的喉咙；`);
							}
							break;
						default:
							if (slave.piercing.nose.weight === 2) {
								text.push(`拉扯着 ${his} 的鼻环；`);
							} else if (slave.piercing.nipple.weight === 2) {
								text.push(`几欲从 ${his} 敏感的皮肉上撕裂下来；`);
							} else {
								text.push(`choking ${him};`);
							}
					}

					text.push(`迫使 ${him} 继续前进，否则将面临更多痛苦。`);
				}
			} else if (slave.devotion <= 20) {
				text.push(`${He}讨厌被迫为你跳舞，但尽管如此仍${his}尽力而为。`);
			} else if (slave.devotion <= 50) {
				text.push(`${He} 想为你尽 ${his} 最大努力，并尽量毫不保留。`);
			} else if (slave.devotion <= 80) {
				text.push(`${He}如此急于取悦你，并努力将${himself}推向${his}技能极限之外。`);
			} else if (slave.devotion <= 100) {
				text.push(`${He} 如此受宠，以至于你想用 ${him} 这样做，并且急切地想要取悦你。${His} 的眼睛充满着崇敬，${he} 的每一个动作都只是为了挑逗 ${his} 心爱的 ${getWrittenTitle(slave)}。`);
			}

			if (slave.devotion <= 20) {
				if (slave.sexualFlaw === "judgemental") {
					text.push(`${He}心里对${himself}想，一个真正的${womanP}不需要用这种方式来补偿，并对你作出了严厉的评价。`);
				} else if (slave.behavioralFlaw === "liberated") {
					text.push(`${He} 无法相信 ${he} 如今生活在一个女性无论是否愿意都要为 ${getWrittenTitle(slave)} 表演的世界里。`);
				} else if (slave.behavioralFlaw === "bitchy") {
					text.push(`${He} 跳着舞，但确保 ${his} 脸上的厌恶清楚表明 ${he} 对此毫无兴趣。`);
				}
			}

			text.push(`你的办公室氛围彰显着男性奢华的本色。旧世界中，很少有${womenP}能享受到在一位迷人的${slave.visualAge < 16 ? girl : woman}炫耀${himself}以取悦${hisP}的同时完成工作的乐趣。你让这种情况持续了大约一个小时，然后决定是时候升级了。你再次抬头看向你的奴隶，花了一些时间回顾${his}的舞蹈表演。`);

			if (slave.devotion >= -20) {
				if (slave.skill.entertainment >= 100) {
					text.push(`你的奴隶拥有一种旧世界前所未见的技能。即使是${his}的眨眼也散发着女神般的诱惑力。当你观看${him}表演时，你想到旧世界中没有任何${womanP}能有幸目睹如此纯粹的性感。而你不仅得以观看${him}，你还拥有${him}。${His}的身体如水般流动，臀部起伏如潮汐般渴望着坚硬的阴茎来征服他们。你试图做些工作，但连一秒都无法将目光从${him}身上移开。你承诺要奖励你的奴隶，为他将如此多的性感与美丽带入你的办公室，将你的工作场所转变为男性支配的圣殿。`);
				} else if (slave.skill.entertainment >= 60) {
					text.push(`${His}的技能只有旧世界最顶尖的色情舞者才能媲美，但在你的自由城市，期望值很高。${He}的每一个动作都充满诱惑，从肚皮舞到夜店扭臀，${his}的风格不断变换，每一种都展现出受过专业训练的高超技艺。在${he}跳舞的同时，你完成了一些工作，但常常又被${his}起伏的臀部所吸引。你称赞你的奴隶为${his}带来的丰富表演。`);
				} else if (slave.skill.entertainment >= 40) {
					text.push(`${He} 技艺出众，在旧世界本会成为顶级舞者。作为自由城领袖的诸多好处之一，便是能够在纯粹的奴役氛围中工作。你可以自由地在一间旧世界男人们只能梦想的办公室里继续你的工作。你告诉你的奴隶，你对${his}的表演很满意。`);
				} else if (slave.skill.entertainment >= 20) {
					text.push(`尽管只是个普通的表演者，但很明显${he}已经尽了${his}最大努力。你工作时很享受那性感的氛围。你告诉你的奴隶，${his}的表演还算合格。`);
				} else if (slave.skill.entertainment >= 10) {
					text.push(`${He} 还在学习诱惑舞蹈的微妙之处，但至少能够随着节奏舞动。你在表演过程中大部分时间都心不在焉，有时甚至忘记了 ${he} 的存在，让 ${him} 无法停止，直到你记起 ${him} 的存在。你告诉 ${him}，如果 ${he} 想取悦你，${he} 就必须更加努力。`);
				} else {
					text.push(`或者，至少算是${his}最卖力的舞蹈尝试了。${His}双臂笨拙地乱挥，${he}则随着音乐不合拍地蹲下又站直。你在舞蹈的大部分时间里都无视${him}，忙于自己的事务。你斥责你的奴隶竟拿出如此可悲的表演，并告诉${him}，${he}必须找个能取悦你的地方，否则你将被迫让${him}发挥用处，使${his}的思绪转向自由城市中常见的拱廊、乳品店和性爱玩偶。`);
				}
			} else {
				text.push(`${He}故意跳得很差来气你。无论${he}有什么本领，这会儿都没展现出来。你威胁要`);

				switch (slave.rules.punishment) {
					case "confinement":
						text.push(`把${him}关进坏${girl}的箱子里`);
						break;
					case "whipping":
						text.push(`鞭打${him}直到${he}尖叫`);
						break;
					case "chastity":
						if (slave.energy > 60) {
							text.push(`让${him}在高潮的边缘徘徊，直到${he}失去${his}的理智`);
						} else {
							text.push(`从后面插入 ${him} 的肛门，直到 ${he} 不省人事`);
						}
						break;
					case "situational":
						switch (slave.collar) {
							case "shock punishment":
								text.push(`激活${his}项圈，并`);
						}
						text.push(`punish ${him}`);
						break;
				}
				text.push(`如果${he}还不改好的话。`);
			}

			return text.join(' ');
		}

		function face() {
			const text = [];

			text.push(`${His} face is`);

			switch (slave.faceShape) {
				case "masculine":
					if (slave.face < -95) {
						text.push(`极其男性化，让你无法注意到任何可能正在发生的积极事情。`);
					} else if (slave.face < -40) {
						text.push(`丑陋且男性化，你很难享受看着${him}。`);
					} else if (slave.face < -10) {
						text.push(`男性化得缺乏吸引力，时不时让你分心。`);
					} else if (slave.face <= 10) {
						text.push(`阳刚，但并不分散注意力。`);
					} else if (slave.face <= 40) {
						text.push(`富有吸引力的阳刚之气，为女性化的舞蹈增添了有趣的对比。`);
					} else if (slave.face <= 95) {
						text.push(`阳刚而英俊，为舞蹈增添了一丝迷人神秘感。`);
					} else {
						text.push(`男性英俊的极致，为这场舞蹈增添了唯有自由城才有的价值。`);
					}
					break;
				case "androgynous":
					if (slave.face < -95) {
						text.push(`雌雄莫辨得令人不安，而且丑陋至极，让你无暇留意任何可能正在发生的好事。`);
					} else if (slave.face < -40) {
						text.push(`不男不女，而且相当丑陋，你很难从看着 ${him} 中找到乐趣。`);
					} else if (slave.face < -10) {
						text.push(`奇怪地雌雄莫辨，时不时让你分心。`);
					} else if (slave.face <= 10) {
						text.push(`奇怪地雌雄莫辨，但并不令人分心。`);
					} else if (slave.face <= 40) {
						text.push(`雌雄莫辨，而且颇具吸引力，为舞蹈增添了一抹有趣的韵味。`);
					} else if (slave.face <= 95) {
						text.push(`绝美的中性气质，既令人分心又令人困惑。`);
					} else {
						text.push(`美得雌雄莫辨，让你无法移开目光。`);
					}
					break;
				case "cute":
					if (slave.face < -95) {
						text.push(`可怜兮兮地可爱。${He} 又丑又可爱，让你忍不住同时感到倒胃口又被吸引。`);
					} else if (slave.face < -40) {
						text.push(`并不迷人，但${his}的可爱令${him}楚楚动人。`);
					} else if (slave.face < -10) {
						text.push(`不算有吸引力，但依然可爱得足以让你开心。`);
					} else if (slave.face <= 10) {
						text.push(`appealingly cute.`);
					} else if (slave.face <= 40) {
						text.push(`可爱又迷人，为${his}的表演增添了真正的魅力。`);
					} else if (slave.face <= 95) {
						text.push(`当${he}为你跳舞时如此可爱。你欣赏${his}丰腴的美感。`);
					} else {
						text.push(`可爱得恰到好处，每当 ${he} 看向你时，你都忍不住微笑。`);
					}
					break;
				case "sensual":
					if (slave.face < -95) {
						text.push(`并不吸引人；甚至一点都不。但${his}脸上那种天然的"来吧，fuck我"的表情，让你在${he}脱光衣服后，至少还有点期待。`);
					} else if (slave.face < -40) {
						text.push(`不具吸引力，但${his}的面部自然带有一种"来吧"的感觉，一旦${he}脱掉衣服，这会让你有所期待。`);
					} else if (slave.face < -10) {
						text.push(`长相不算出众，但天生的性感让享受变得更容易。`);
					} else if (slave.face <= 10) {
						text.push(`仅凭性感。既不吸引人，也不讨人厌。只是性。`);
					} else if (slave.face <= 40) {
						text.push(`乞求性爱，显得如此诱人而性感。`);
					} else if (slave.face <= 95) {
						text.push(`凭借${his}美丽脸庞的性感轮廓，不断撩拨你，让性爱念头始终萦绕在你脑中。`);
					} else {
						text.push(`making you`);
						if (V.PC.dick !== 0) {
							text.push(`rock hard`);
							if (V.PC.vagina !== -1) {
								text.push(`and dripping wet`);
							}
						} else {
							text.push(`dripping wet`);
						}
						text.push(`当你渴望${his}的性魅力时。`);
					}
					break;
				case "exotic":
					if (slave.face < -95) {
						text.push(`极其不寻常，让你无法注意到任何可能正在发生的积极事情。`);
					} else if (slave.face < -40) {
						text.push(`${him} 丑陋而怪异，你很难从中获得视觉上的愉悦。`);
					} else if (slave.face < -10) {
						text.push(`不怎么好看，但令人困惑且异常。你试着转而把注意力集中在 ${his} 的身体上。`);
					} else if (slave.face <= 10) {
						text.push(`有趣而不寻常。它并不特别吸引人，但没有哪个奴隶有一张像 ${hers} 那样的脸。`);
					} else if (slave.face <= 40) {
						text.push(`异域风情又迷人，漂亮得足以让${him}成为不错的办公室装饰，但又不会美得让人分心。`);
					} else if (slave.face <= 95) {
						text.push(`全球奴隶市场益处的明证。它使${him}成为完美的办公室奖杯。`);
					} else {
						text.push(`一件异域杰作。让${him}在你的办公室里起舞，就如同在墙上挂起异国艺术品，是你奴役势力范围的完美战利品。`);
					}
					break;
				case "feline":
					if (slave.face < -95) {
						text.push(`其外星猫般的外表令人作呕，斑驳的皮毛极大地分散了你的注意力。`);
					} else if (slave.face < -40) {
						text.push(`丑陋且像猫，令人很难不盯着${his}那古怪的猫科特征看。`);
					} else if (slave.face < -10) {
						text.push(`那奇怪的猫科外形相对不太吸引人，不过你尽量多看 ${his} 毛茸茸的身体。`);
					} else if (slave.face <= 10) {
						text.push(`其奇特的猫样外貌令人着迷。${His}的胡须随着${he}的动作来回抽动。`);
					} else if (slave.face <= 40) {
						text.push(`迷人而似猫，吸引了你的目光，让你注意到${his}柔软的毛发和抽动的小鼻子。`);
					} else if (slave.face <= 95) {
						text.push(`其猫科构造美得惊人，皮毛与胡须构成一曲美妙的旋律，让人几乎无法移开视线。`);
					} else {
						text.push(`一位美得令人窒息的猫${girl}，是基因工程奇迹的真正丰碑，拥有${his}完美构造的皮毛和奢华迷人的猫科曲线。光是看着${him}就让你不由自主地亲近起来，胡须微微颤动。`);
					}
					break;
				default:
					if (slave.face < -95) {
						text.push(`看起来不怎么样。一点也不。你转而试着把注意力放在${his}的身体上，却发现当${he}迎上你的目光时，你立刻没了兴致。`);
					} else if (slave.face < -40) {
						text.push(`有点扫兴。你转而注视${his}的身体。`);
					} else if (slave.face < -10) {
						text.push(`不算亮点。${He}并不美，你宁愿看${his}的身体。`);
					} else if (slave.face <= 10) {
						text.push(`相当女性化且令人愉悦。你没有被${his}的脸迷住，但也不会刻意避开它。`);
					} else if (slave.face <= 40) {
						text.push(`女性化且迷人。你发现自己时不时会看着它。`);
					} else if (slave.face <= 95) {
						text.push(`美丽而女性化。你常常发现自己长时间盯着${his}的脸。`);
					} else {
						text.push(`绝对惊艳。看着${his}的脸往往比看着${him}跳舞更赏心悦目。`);
					}
			}

			return text.join(' ');
		}

		function strip() {
			const text = [];

			text.push(`不过还没结束。你告诉你的奴隶，是时候把脱衣舞融入${his}的舞蹈中了。`);

			if (slave.sexualFlaw === "shamefast") {
				if (slave.devotion <= 40) {
					text.push(`${He} 一想到要赤身裸体，立刻就开始哭泣。${His} 的羞耻感显而易见，你提醒 ${him} ${his} 的安慰并不是你的责任。`);
					if (slave.skill.entertainment >= 99) {
						text.push(`尽管 ${he} 被羞耻感所折磨，但你的奴隶却是一位出色的表演者，即使是最漫长的脱衣舞表演，也能让任何人保持兴趣。${his} 的眼泪仍在脸颊上滑落，${he} 开始扭动 ${his} 的臀部，滚动 ${his} 的屁股。${He} 知道如何利用 ${his} 的臀部和屁股来吸引并保持你的注意力，然后缓缓向上移动到 ${his} 的胸部。${His} 的身体只是你欲望的对象，而 ${he} 知道如何实现 ${his} 的目的，即使 ${he} 因为羞耻而抽泣着，为向你展示 ${himself} 而感到羞愧。你试图回到工作中，但奴隶的舞姿如此迷人，你似乎无法挣脱。`);
					} else if (slave.skill.entertainment >= 60) {
						text.push(`尽管${he}因羞耻而受挫，但你的奴隶是一名技艺高超的表演者，远超平均水平。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动到${his}的胸部。${His}的身体只不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。`);
					} else if (slave.skill.entertainment >= 40) {
						text.push(`你的奴隶是一名经验丰富的表演者，虽然并非技艺高超，但仍能带来令人兴奋的表演。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}能够利用${his}的臀部和屁股来吸引你的注意力，然后突然向上移动到${his}的胸部。${He}无法完全吸引你的注意力，但每当${he}发现你开始分心时，${he}就会加大投入，把你重新吸引回来。${His}的身体只不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。${He}尽${his}所能，将你的兴奋引导到${his}的身体上。`);
					} else if (slave.skill.entertainment >= 20) {
						text.push(`你的奴隶努力跟上节奏，同时一件件脱去衣物。${His}的尝试被${his}的羞耻感抑制，每当又要脱下一件衣物时，这都会让${him}颤抖哭泣。`);
					} else if (slave.skill.entertainment >= 10) {
						text.push(`你的奴隶并不是一名技艺高超的表演者，${his}的动作毫无灵感。${He}过于关注保护${his}的裸露，无法同时做到顺从和吸引人，你发现自己开始分心，${his}的舞蹈不足以吸引你的注意力或把你拉回来。你拿出平板电脑，记下这个奴隶需要练习${his}的诱惑技巧，如果${he}想要再次为你跳舞的话。即使没有技巧，你仍然可以欣赏${his}的身体。你想象着，如果${his}知道如何正确地移动${he}的胸部和臀部，它们会变得多么吸引人。`);
					} else {
						text.push(`你的奴隶没什么可称道的技能，甚至连最简单的节奏都跟不上。${He} 笨拙而局促地摸索着，时不时突然停下，不情愿却又顺从地脱下一件衣物。你觉得 ${his} 缺乏技巧的样子很有趣，便允许 ${him} 继续练习，而你则继续自己的工作。`);
					}
				} else {
					text.push(`尽管${he}一想到赤身裸体就感到不舒服，但${he}如此忠于你，以至于${he}毫不犹豫地服从。`);
					if (slave.skill.entertainment >= 99) {
						text.push(`你的奴隶是一位技艺高超的表演者，能够即使在最漫长的脱衣舞表演中也让人兴致盎然。克服了${his}对裸露的恐惧，${he}开始扭动${his}的臀部，摆动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，然后缓缓地向上移动到${his}的胸部。${His}的身体只是你欲望的一个物件，而${he}知道如何实现${his}的目的，即使${he}在为你展示${himself}时因羞耻而抽泣。你试图回到工作中去，但奴隶的舞姿如此迷人，你似乎无法挣脱出来。`);
					} else if (slave.skill.entertainment >= 60) {
						text.push(`尽管${he}仍然感到羞愧，但你的奴隶是一位技艺娴熟的表演者，远超平均水平。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动到${his}的胸部。${His}的身体只是你欲望的一个物件，而${he}正在学习如何实现${his}的目的。`);
					} else if (slave.skill.entertainment >= 40) {
						text.push(`你的奴隶是一名经验丰富的表演者，虽然并非技艺高超，但仍能带来令人兴奋的表演。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}能够利用${his}的臀部和屁股来吸引你的注意力，然后突然向上移动到${his}的胸部。${He}无法完全吸引你的注意力，但每当${he}发现你开始分心时，${he}就会加大投入，把你重新吸引回来。${His}的身体只不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。${He}尽${his}所能，将你的兴奋引导到${his}的身体上。`);
					} else if (slave.skill.entertainment >= 20) {
						text.push(`你的奴隶一边努力跟上节奏，一边脱去衣物。${His}的尝试本会被${his}的羞耻所抑制，但${his}对你的忠诚克服了这一点，${he}得以更有技巧地起舞。`);
					} else if (slave.skill.entertainment >= 10) {
						text.push(`你的奴隶并不是一位技艺高超的表演者，${his}的动作缺乏灵感。你发现自己变得分心，${his}的舞蹈不足以吸引你的注意或将你拉回。你拿出平板电脑，记下这个奴隶需要练习${his}的诱惑技巧，如果${he}想要再次为你跳舞的话。即使没有技巧，你仍然可以欣赏${his}的身体。你想象着，如果${he}知道如何正确地摆动，${his}的胸部和臀部会有多么迷人。`);
					} else {
						text.push(`你的奴隶没什么拿得出手的技能，甚至连最简单的节奏都跟不上。${He}笨拙而别扭地摸索着，不时突然停下，羞耻地脱下一件衣物。你觉得${his}缺乏技巧的样子很有趣，便允许${him}继续练习，自己则重新开始工作。`);
					}
				}
			} else if (slave.behavioralFlaw === "odd") {
				if (slave.skill.entertainment >= 99) {
					text.push(`尽管${he}极其古怪，但你的奴隶是一位技艺高超的表演者，能够即使在最漫长的脱衣舞表演中也让人兴致盎然。${his}的臀部夹着杆子，${he}开始扭动${his}的臀部和滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动到${his}的胸部。${His}的身体不过是满足你欲望的工具，而${he}知道如何实现${his}的目的。你试图回到工作中去，但奴隶的动作如此迷人，你似乎无法挣脱出来。`);
				} else if (slave.skill.entertainment >= 60) {
					text.push(`尽管${he}极其古怪，但你的奴隶是一位技艺娴熟的表演者，远超平均水平。${He}开始扭动${his}的臀部和滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动到${his}的胸部。${His}的身体不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。`);
				} else if (slave.skill.entertainment >= 40) {
					text.push(`你的奴隶是一位经验丰富的表演者，虽然不是技艺高超，但仍能带来令人兴奋的表演。${He}开始扭动${his}的臀部和滚动${his}的屁股。${He}能够利用${his}的臀部和屁股来吸引你的注意力，然后突然向上移动到${his}的胸部。${He}无法完全吸引你的注意力，但每当${he}发现你开始分心时，${he}就会大声喊叫，然后提高节奏来重新吸引你的注意力。${His}的身体不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。${He}尽${his}所能将你的兴奋引导到${his}的身体上。`);
				} else if (slave.skill.entertainment >= 20) {
					text.push(`你的奴隶努力跟上节奏，同时脱去衣物。${His}的尝试受到${his}的怪异影响，导致${him}在不恰当的时候蹲下并尖叫。${He}大声发问，你指示${him}在舞蹈剩余部分保持沉默。`);
				} else if (slave.skill.entertainment >= 10) {
					text.push(`你的奴隶不是一个熟练的表演者，${his}的动作缺乏灵感。${He}如此怪异，以至于${his}的移动更像鸡舞，而不是任何形式的性感舞蹈。你发现自己无法移开目光，尽管原因很不对劲。你拿出平板电脑，记下这个奴隶需要练习${his}的诱惑，如果${he}想要再次为你跳舞的话。即使没有技巧，你仍然可以欣赏${his}的身体。你想象着，如果${he}知道如何正确地移动，${his}的胸部和臀部会多么吸引人。`);
				} else {
					text.push(`你的奴隶几乎没有技能，甚至无法保持最简单的节奏。决定是节奏的问题后，${he}决定改唱${his}自己的歌来脱掉衣服。${He}开始哼唱一串不和谐的音符，夹杂着随机的词语和即兴的哼唱，所有动作都被${his}笨拙地踢掉裤子的动作打断。${He}笨拙而尴尬地摸索着，时不时突然停下，粗鲁地脱掉一件衣服。你决定觉得${his}缺乏技能很有趣，允许${him}继续练习，而你则继续自己的工作。`);
				}
			} else if (slave.sexualFlaw === "attention whore") {
				text.push(`作为一个爱出风头的人，这就是 ${he} 的生活。`);
				if (slave.skill.entertainment >= 99) {
					text.push(`你的奴隶是一位技艺高超的表演者，能够即使在最漫长的脱衣舞表演中也让人始终兴致勃勃。作为一个渴望关注的人，${he}痴迷于吸引他人的性兴奋。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动到${his}的胸部。${His}的身体不过是你欲望的对象，而${he}知道如何实现${his}的目的，尽管${he}也因这一事件而感到满足，${he}知道你的欲望才是唯一重要的事。你试图回到工作中，但奴隶的动作如此迷人，你似乎无法挣脱出来。`);
				} else if (slave.skill.entertainment >= 60) {
					text.push(`你的奴隶是一位技艺娴熟的表演者，远超平均水平。作为一个渴望关注的人，${he}痴迷于吸引他人的性兴奋。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动到${his}的胸部。${His}的身体不过是你欲望的对象，而${he}正在学习如何实现${his}的目的。${He}肯定希望${he}能成为一名更好的表演者，这样你就会更频繁地让${him}脱衣表演。`);
				} else if (slave.skill.entertainment >= 40) {
					text.push(`你的奴隶是一位经验丰富的表演者，虽然不是技艺高超，但仍能带来令人兴奋的表演。真正的娱乐来自于${his}的挑逗天性，每当${him}露出一点皮肤时，${he}就会可爱地脸红。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}能够利用${his}的臀部和屁股来吸引你的注意力，然后突然向上移动到${his}的胸部。${He}无法完全吸引你的注意力，但每当${he}发现你开始分心时，${he}就会提高赌注，把你重新吸引回来。${His}的身体不过是你欲望的对象，而${he}正在学习如何实现${his}的目的。${He}尽${his}最大的努力将你的兴奋引向${his}的身体。`);
				} else if (slave.skill.entertainment >= 20) {
					text.push(`你的奴隶努力跟上节奏，同时脱下一件件衣物。${His} 的尝试被 ${his} 显然渴望被注视的心情盖过，你能看出 ${he} 因此心不在焉。`);
				} else if (slave.skill.entertainment >= 10) {
					text.push(`你的奴隶并不擅长表演，${his}的动作缺乏灵感。${He}试图非常努力地吸引你的注意，每当${he}看到你对${his}笨拙的表现毫无兴趣时，就会明显地感到愤怒。你发现自己变得心不在焉，${his}的舞蹈不足以吸引你的注意或把你拉回来。你拿出平板电脑，记下这个奴隶需要练习${his}的诱惑技巧，如果${he}想要再次为你跳舞的话。即使没有技巧，你仍然可以欣赏${his}的身体。你想象着，如果${his}知道如何正确地摆动${he}的胸部和臀部，会有多么迷人。`);
				} else {
					text.push(`你的奴隶几乎没有技能，甚至无法保持最简单的节奏。${He}笨拙而生硬地摸索着，时不时突然停下，夸张地脱掉一件衣服。每脱掉一件衣服，${he}就会停下来，看看你是否在看着。${His}明显的被注视欲望让${him}更加不自在，这进一步打乱了舞蹈的节奏。${He}决定加快节奏，目标是尽快脱光衣服，让你欣赏${his}的身体。你决定觉得${his}缺乏技巧很有趣，允许${him}继续练习，而你则重新回到工作中。`);
				}
			} else if (slave.sexualQuirk === "tease") {
				if (slave.skill.entertainment >= 99) {
					text.push(`你的奴隶是一位技艺高超的表演者，即使是长时间的脱衣舞也能让任何人保持兴趣。作为一个诱惑者，${he}能够保持一种吸引人的羞耻与兴奋的混合感，想到要在你面前赤裸，这激发了${him}无尽的诱惑。脸颊仍然泛红，${he}开始扭动${his}的臀部，摆动${his}的臀部。${He}知道如何利用${his}的臀部来吸引并保持你的注意，同时缓慢地向上移动到${his}的胸部。${His}的身体只是你欲望的对象，而${he}知道如何实现${his}的目的，即使${he}因在你面前展示${himself}而感到羞耻和兴奋。你试图回到工作中，但奴隶的动作如此迷人，你似乎无法摆脱。`);
				} else if (slave.skill.entertainment >= 60) {
					text.push(`你的奴隶是一名技艺高超的表演者，远超平均水平。作为一个爱挑逗的人，${he} 能够在想到在你面前赤裸时，保持一种令人着迷的羞耻与兴奋的混合感，这激发了 ${him} 无休止地挑逗你。${He} 从扭动 ${his} 的臀部和滚动 ${his} 的屁股开始。${He} 知道如何利用 ${his} 的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动到 ${his} 的胸部。${His} 的身体只是你欲望的对象，而 ${he} 正在学习如何实现 ${his} 的目的。`);
				} else if (slave.skill.entertainment >= 40) {
					text.push(`你的奴隶是一位经验丰富的表演者，虽然不是技艺高超，但仍能带来令人兴奋的表演。真正的娱乐来自于${his}的挑逗天性，每当${him}露出一点皮肤时，${he}就会可爱地脸红。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}能够利用${his}的臀部和屁股来吸引你的注意力，然后突然向上移动到${his}的胸部。${He}无法完全吸引你的注意力，但每当${he}发现你开始分心时，${he}就会提高赌注，把你重新吸引回来。${His}的身体不过是你欲望的对象，而${he}正在学习如何实现${his}的目的。${He}尽${his}最大的努力将你的兴奋引向${his}的身体。`);
				} else if (slave.skill.entertainment >= 20) {
					text.push(`你的奴隶努力跟上节奏，同时脱下衣物。${His} 的尝试因 ${his} 的羞耻感而更加有趣，每当需要脱下另一件衣物时，${him} 会变得脸红和羞愧。尽管 ${his} 的娱乐技能还有待提高，但你真的享受 ${he} 挑逗性地拉扯 ${his} 的衣物，让你期待每一件衣物的脱下。`);
				} else if (slave.skill.entertainment >= 10) {
					text.push(`你的奴隶并不是一名技艺高超的表演者，${his} 的动作缺乏灵感。${He} 虽然会挑逗，增添了一点价值，但你发现自己容易分心，${his} 的舞蹈不足以吸引你的注意力或让你重新投入。你拿出平板电脑，记下这个奴隶需要练习 ${his} 的诱惑技巧，如果 ${he} 想再次为你跳舞的话。即使没有技巧，你仍然可以欣赏 ${his} 的身体。你想象着，如果 ${his} 知道如何正确地摆动，${he} 的胸部和臀部会多么迷人。`);
				} else {
					text.push(`你的奴隶没什么拿得出手的技能，甚至连最简单的节奏都跟不上。${He}笨拙而别扭地摸索着，不时突然停下，笨手笨脚地脱下一件衣物。你觉得${his}缺乏技巧的样子很有趣，便允许${him}继续练习，自己则重新开始工作。`);
				}
			} else {
				if (slave.fetishKnown === 1) {
					switch (slave.fetish) {
						case "submissive":
							if (slave.skill.entertainment >= 99) {
								text.push(`你的奴隶是一位技艺高超的表演者，能够即使在最漫长的脱衣舞表演中也让人始终兴致勃勃。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动至${his}的胸部。${His}的身体只不过是满足你欲望的工具，而${he}知道如何实现${his}的目的。你试图回到工作中，但奴隶的动作如此迷人，你似乎无法挣脱出来。`);
							} else if (slave.skill.entertainment >= 60) {
								text.push(`你的奴隶是一位技艺娴熟的表演者，远超平均水平。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动至${his}的胸部。${His}的身体只不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。`);
							} else if (slave.skill.entertainment >= 40) {
								text.push(`你的奴隶是一名经验丰富的表演者，虽然并非技艺高超，但仍能带来令人兴奋的表演。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}能够利用${his}的臀部和屁股来吸引你的注意力，然后突然向上移动到${his}的胸部。${He}无法完全吸引你的注意力，但每当${he}发现你开始分心时，${he}就会加大投入，把你重新吸引回来。${His}的身体只不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。${He}尽${his}所能，将你的兴奋引导到${his}的身体上。`);
							} else if (slave.skill.entertainment >= 20) {
								text.push(`你的奴隶努力跟上节奏，同时一件件脱掉衣服。`);
							} else if (slave.skill.entertainment >= 10) {
								text.push(`你的奴隶并不是一位技艺高超的表演者，${his}的动作缺乏灵感。${His}的动作仍然具有吸引力，但你发现自己变得分心，${his}的舞蹈不足以吸引你的注意力或让你重新集中。你拿出平板电脑，记下这个奴隶需要练习${his}的诱惑技巧，如果${he}想要再次为你跳舞的话。即使没有技巧，你仍然可以欣赏${his}的身体。你想象着如果${he}知道如何正确地摆动，${his}的胸部和臀部会有多么迷人。`);
							} else {
								text.push(`你的奴隶没什么拿得出手的技能，甚至连最简单的节奏都跟不上。${He}笨拙而别扭地摸索着，不时突然停下，笨手笨脚地脱下一件衣物。你觉得${his}缺乏技巧的样子很有趣，便允许${him}继续练习，自己则重新开始工作。`);
							}
							break;
						case "dom":
							if (slave.skill.entertainment >= 99) {
								text.push(`你的奴隶是一位技艺高超的表演者，能够即使在最漫长的脱衣舞表演中也让人始终兴致勃勃。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动至${his}的胸部。${His}的身体只不过是满足你欲望的工具，而${he}知道如何实现${his}的目的。你试图回到工作中，但奴隶的动作如此迷人，你似乎无法挣脱出来。`);
							} else if (slave.skill.entertainment >= 60) {
								text.push(`你的奴隶是一位技艺娴熟的表演者，远超平均水平。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动至${his}的胸部。${His}的身体只不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。`);
							} else if (slave.skill.entertainment >= 40) {
								text.push(`你的奴隶是一名经验丰富的表演者，虽然并非技艺高超，但仍能带来令人兴奋的表演。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}能够利用${his}的臀部和屁股来吸引你的注意力，然后突然向上移动到${his}的胸部。${He}无法完全吸引你的注意力，但每当${he}发现你开始分心时，${he}就会加大投入，把你重新吸引回来。${His}的身体只不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。${He}尽${his}所能，将你的兴奋引导到${his}的身体上。`);
							} else if (slave.skill.entertainment >= 20) {
								text.push(`你的奴隶努力跟上节奏，同时一件件脱掉衣服。`);
							} else if (slave.skill.entertainment >= 10) {
								text.push(`你的奴隶并不是一位技艺高超的表演者，${his}的动作缺乏灵感。${His}的动作仍然具有吸引力，但你发现自己变得分心，${his}的舞蹈不足以吸引你的注意力或让你重新集中。你拿出平板电脑，记下这个奴隶需要练习${his}的诱惑技巧，如果${he}想要再次为你跳舞的话。即使没有技巧，你仍然可以欣赏${his}的身体。你想象着如果${he}知道如何正确地摆动，${his}的胸部和臀部会有多么迷人。`);
							} else {
								text.push(`你的奴隶没什么拿得出手的技能，甚至连最简单的节奏都跟不上。${He}笨拙而别扭地摸索着，不时突然停下，笨手笨脚地脱下一件衣物。你觉得${his}缺乏技巧的样子很有趣，便允许${him}继续练习，自己则重新开始工作。`);
							}
							break;
						case "sadist":
							if (slave.skill.entertainment >= 99) {
								text.push(`你的奴隶是一位技艺高超的表演者，能够即使在最漫长的脱衣舞表演中也让人始终兴致勃勃。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动至${his}的胸部。${His}的身体只不过是满足你欲望的工具，而${he}知道如何实现${his}的目的。你试图回到工作中，但奴隶的动作如此迷人，你似乎无法挣脱出来。`);
							} else if (slave.skill.entertainment >= 60) {
								text.push(`你的奴隶是一位技艺娴熟的表演者，远超平均水平。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动至${his}的胸部。${His}的身体只不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。`);
							} else if (slave.skill.entertainment >= 40) {
								text.push(`你的奴隶是一名经验丰富的表演者，虽然并非技艺高超，但仍能带来令人兴奋的表演。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}能够利用${his}的臀部和屁股来吸引你的注意力，然后突然向上移动到${his}的胸部。${He}无法完全吸引你的注意力，但每当${he}发现你开始分心时，${he}就会加大投入，把你重新吸引回来。${His}的身体只不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。${He}尽${his}所能，将你的兴奋引导到${his}的身体上。`);
							} else if (slave.skill.entertainment >= 20) {
								text.push(`你的奴隶努力跟上节奏，同时一件件脱掉衣服。`);
							} else if (slave.skill.entertainment >= 10) {
								text.push(`你的奴隶并不是一位技艺高超的表演者，${his}的动作缺乏灵感。${His}的动作仍然具有吸引力，但你发现自己变得分心，${his}的舞蹈不足以吸引你的注意力或让你重新集中。你拿出平板电脑，记下这个奴隶需要练习${his}的诱惑技巧，如果${he}想要再次为你跳舞的话。即使没有技巧，你仍然可以欣赏${his}的身体。你想象着如果${he}知道如何正确地摆动，${his}的胸部和臀部会有多么迷人。`);
							} else {
								text.push(`你的奴隶没什么拿得出手的技能，甚至连最简单的节奏都跟不上。${He}笨拙而别扭地摸索着，不时突然停下，笨手笨脚地脱下一件衣物。你觉得${his}缺乏技巧的样子很有趣，便允许${him}继续练习，自己则重新开始工作。`);
							}
							break;
						case "masochist":
							if (slave.skill.entertainment >= 99) {
								text.push(`你的奴隶是一位技艺高超的表演者，能够即使在最漫长的脱衣舞表演中也让人始终兴致勃勃。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动至${his}的胸部。${His}的身体只不过是满足你欲望的工具，而${he}知道如何实现${his}的目的。你试图回到工作中，但奴隶的动作如此迷人，你似乎无法挣脱出来。`);
							} else if (slave.skill.entertainment >= 60) {
								text.push(`你的奴隶是一位技艺娴熟的表演者，远超平均水平。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动至${his}的胸部。${His}的身体只不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。`);
							} else if (slave.skill.entertainment >= 40) {
								text.push(`你的奴隶是一名经验丰富的表演者，虽然并非技艺高超，但仍能带来令人兴奋的表演。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}能够利用${his}的臀部和屁股来吸引你的注意力，然后突然向上移动到${his}的胸部。${He}无法完全吸引你的注意力，但每当${he}发现你开始分心时，${he}就会加大投入，把你重新吸引回来。${His}的身体只不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。${He}尽${his}所能，将你的兴奋引导到${his}的身体上。`);
							} else if (slave.skill.entertainment >= 20) {
								text.push(`你的奴隶努力跟上节奏，同时一件件脱掉衣服。`);
							} else if (slave.skill.entertainment >= 10) {
								text.push(`你的奴隶并不是一位技艺高超的表演者，${his}的动作缺乏灵感。${His}的动作仍然具有吸引力，但你发现自己变得分心，${his}的舞蹈不足以吸引你的注意力或让你重新集中。你拿出平板电脑，记下这个奴隶需要练习${his}的诱惑技巧，如果${he}想要再次为你跳舞的话。即使没有技巧，你仍然可以欣赏${his}的身体。你想象着如果${he}知道如何正确地摆动，${his}的胸部和臀部会有多么迷人。`);
							} else {
								text.push(`你的奴隶没什么拿得出手的技能，甚至连最简单的节奏都跟不上。${He}笨拙而别扭地摸索着，不时突然停下，笨手笨脚地脱下一件衣物。你觉得${his}缺乏技巧的样子很有趣，便允许${him}继续练习，自己则重新开始工作。`);
							}
							break;
						case "cumslut":
							if (slave.skill.entertainment >= 99) {
								text.push(`你的奴隶是一位技艺高超的表演者，能够即使在最漫长的脱衣舞表演中也让人始终兴致勃勃。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动至${his}的胸部。${His}的身体只不过是满足你欲望的工具，而${he}知道如何实现${his}的目的。你试图回到工作中，但奴隶的动作如此迷人，你似乎无法挣脱出来。`);
							} else if (slave.skill.entertainment >= 60) {
								text.push(`你的奴隶是一位技艺娴熟的表演者，远超平均水平。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动至${his}的胸部。${His}的身体只不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。`);
							} else if (slave.skill.entertainment >= 40) {
								text.push(`你的奴隶是一名经验丰富的表演者，虽然并非技艺高超，但仍能带来令人兴奋的表演。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}能够利用${his}的臀部和屁股来吸引你的注意力，然后突然向上移动到${his}的胸部。${He}无法完全吸引你的注意力，但每当${he}发现你开始分心时，${he}就会加大投入，把你重新吸引回来。${His}的身体只不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。${He}尽${his}所能，将你的兴奋引导到${his}的身体上。`);
							} else if (slave.skill.entertainment >= 20) {
								text.push(`你的奴隶努力跟上节奏，同时一件件脱掉衣服。`);
							} else if (slave.skill.entertainment >= 10) {
								text.push(`你的奴隶并不是一位技艺高超的表演者，${his}的动作缺乏灵感。${His}的动作仍然具有吸引力，但你发现自己变得分心，${his}的舞蹈不足以吸引你的注意力或让你重新集中。你拿出平板电脑，记下这个奴隶需要练习${his}的诱惑技巧，如果${he}想要再次为你跳舞的话。即使没有技巧，你仍然可以欣赏${his}的身体。你想象着如果${he}知道如何正确地摆动，${his}的胸部和臀部会有多么迷人。`);
							} else {
								text.push(`你的奴隶没什么拿得出手的技能，甚至连最简单的节奏都跟不上。${He}笨拙而别扭地摸索着，不时突然停下，笨手笨脚地脱下一件衣物。你觉得${his}缺乏技巧的样子很有趣，便允许${him}继续练习，自己则重新开始工作。`);
							}
							break;
						case "humiliation":
							if (slave.skill.entertainment >= 99) {
								text.push(`你的奴隶是一位技艺高超的表演者，能够即使在最漫长的脱衣舞表演中也让人始终兴致勃勃。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动至${his}的胸部。${His}的身体只不过是满足你欲望的工具，而${he}知道如何实现${his}的目的。你试图回到工作中，但奴隶的动作如此迷人，你似乎无法挣脱出来。`);
							} else if (slave.skill.entertainment >= 60) {
								text.push(`你的奴隶是一位技艺娴熟的表演者，远超平均水平。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动至${his}的胸部。${His}的身体只不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。`);
							} else if (slave.skill.entertainment >= 40) {
								text.push(`你的奴隶是一名经验丰富的表演者，虽然并非技艺高超，但仍能带来令人兴奋的表演。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}能够利用${his}的臀部和屁股来吸引你的注意力，然后突然向上移动到${his}的胸部。${He}无法完全吸引你的注意力，但每当${he}发现你开始分心时，${he}就会加大投入，把你重新吸引回来。${His}的身体只不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。${He}尽${his}所能，将你的兴奋引导到${his}的身体上。`);
							} else if (slave.skill.entertainment >= 20) {
								text.push(`你的奴隶努力跟上节奏，同时一件件脱掉衣服。`);
							} else if (slave.skill.entertainment >= 10) {
								text.push(`你的奴隶并不是一位技艺高超的表演者，${his}的动作缺乏灵感。${His}的动作仍然具有吸引力，但你发现自己变得分心，${his}的舞蹈不足以吸引你的注意力或让你重新集中。你拿出平板电脑，记下这个奴隶需要练习${his}的诱惑技巧，如果${he}想要再次为你跳舞的话。即使没有技巧，你仍然可以欣赏${his}的身体。你想象着如果${he}知道如何正确地摆动，${his}的胸部和臀部会有多么迷人。`);
							} else {
								text.push(`你的奴隶没什么拿得出手的技能，甚至连最简单的节奏都跟不上。${He}笨拙而别扭地摸索着，不时突然停下，笨手笨脚地脱下一件衣物。你觉得${his}缺乏技巧的样子很有趣，便允许${him}继续练习，自己则重新开始工作。`);
							}
							break;
						case "buttslut":
							if (slave.skill.entertainment >= 99) {
								text.push(`你的奴隶是一位技艺高超的表演者，能够即使在最漫长的脱衣舞表演中也让人始终兴致勃勃。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动至${his}的胸部。${His}的身体只不过是满足你欲望的工具，而${he}知道如何实现${his}的目的。你试图回到工作中，但奴隶的动作如此迷人，你似乎无法挣脱出来。`);
							} else if (slave.skill.entertainment >= 60) {
								text.push(`你的奴隶是一位技艺娴熟的表演者，远超平均水平。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动至${his}的胸部。${His}的身体只不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。`);
							} else if (slave.skill.entertainment >= 40) {
								text.push(`你的奴隶是一名经验丰富的表演者，虽然并非技艺高超，但仍能带来令人兴奋的表演。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}能够利用${his}的臀部和屁股来吸引你的注意力，然后突然向上移动到${his}的胸部。${He}无法完全吸引你的注意力，但每当${he}发现你开始分心时，${he}就会加大投入，把你重新吸引回来。${His}的身体只不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。${He}尽${his}所能，将你的兴奋引导到${his}的身体上。`);
							} else if (slave.skill.entertainment >= 20) {
								text.push(`你的奴隶努力跟上节奏，同时一件件脱掉衣服。`);
							} else if (slave.skill.entertainment >= 10) {
								text.push(`你的奴隶并不是一位技艺高超的表演者，${his}的动作缺乏灵感。${His}的动作仍然具有吸引力，但你发现自己变得分心，${his}的舞蹈不足以吸引你的注意力或让你重新集中。你拿出平板电脑，记下这个奴隶需要练习${his}的诱惑技巧，如果${he}想要再次为你跳舞的话。即使没有技巧，你仍然可以欣赏${his}的身体。你想象着如果${he}知道如何正确地摆动，${his}的胸部和臀部会有多么迷人。`);
							} else {
								text.push(`你的奴隶没什么拿得出手的技能，甚至连最简单的节奏都跟不上。${He}笨拙而别扭地摸索着，不时突然停下，笨手笨脚地脱下一件衣物。你觉得${his}缺乏技巧的样子很有趣，便允许${him}继续练习，自己则重新开始工作。`);
							}
							break;
						case "pregnancy":
							if (slave.skill.entertainment >= 99) {
								text.push(`你的奴隶是一位技艺高超的表演者，能够即使在最漫长的脱衣舞表演中也让人始终兴致勃勃。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动至${his}的胸部。${His}的身体只不过是满足你欲望的工具，而${he}知道如何实现${his}的目的。你试图回到工作中，但奴隶的动作如此迷人，你似乎无法挣脱出来。`);
							} else if (slave.skill.entertainment >= 60) {
								text.push(`你的奴隶是一位技艺娴熟的表演者，远超平均水平。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动至${his}的胸部。${His}的身体只不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。`);
							} else if (slave.skill.entertainment >= 40) {
								text.push(`你的奴隶是一名经验丰富的表演者，虽然并非技艺高超，但仍能带来令人兴奋的表演。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}能够利用${his}的臀部和屁股来吸引你的注意力，然后突然向上移动到${his}的胸部。${He}无法完全吸引你的注意力，但每当${he}发现你开始分心时，${he}就会加大投入，把你重新吸引回来。${His}的身体只不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。${He}尽${his}所能，将你的兴奋引导到${his}的身体上。`);
							} else if (slave.skill.entertainment >= 20) {
								text.push(`你的奴隶努力跟上节奏，同时一件件脱掉衣服。`);
							} else if (slave.skill.entertainment >= 10) {
								text.push(`你的奴隶并不是一位技艺高超的表演者，${his}的动作缺乏灵感。${His}的动作仍然具有吸引力，但你发现自己变得分心，${his}的舞蹈不足以吸引你的注意力或让你重新集中。你拿出平板电脑，记下这个奴隶需要练习${his}的诱惑技巧，如果${he}想要再次为你跳舞的话。即使没有技巧，你仍然可以欣赏${his}的身体。你想象着如果${he}知道如何正确地摆动，${his}的胸部和臀部会有多么迷人。`);
							} else {
								text.push(`你的奴隶没什么拿得出手的技能，甚至连最简单的节奏都跟不上。${He}笨拙而别扭地摸索着，不时突然停下，笨手笨脚地脱下一件衣物。你觉得${his}缺乏技巧的样子很有趣，便允许${him}继续练习，自己则重新开始工作。`);
							}
							break;
						case "boobs":
							if (slave.skill.entertainment >= 99) {
								text.push(`你的奴隶是一位技艺高超的表演者，能够即使在最漫长的脱衣舞表演中也让人始终兴致勃勃。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动至${his}的胸部。${His}的身体只不过是满足你欲望的工具，而${he}知道如何实现${his}的目的。你试图回到工作中，但奴隶的动作如此迷人，你似乎无法挣脱出来。`);
							} else if (slave.skill.entertainment >= 60) {
								text.push(`你的奴隶是一位技艺娴熟的表演者，远超平均水平。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动至${his}的胸部。${His}的身体只不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。`);
							} else if (slave.skill.entertainment >= 40) {
								text.push(`你的奴隶是一名经验丰富的表演者，虽然并非技艺高超，但仍能带来令人兴奋的表演。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}能够利用${his}的臀部和屁股来吸引你的注意力，然后突然向上移动到${his}的胸部。${He}无法完全吸引你的注意力，但每当${he}发现你开始分心时，${he}就会加大投入，把你重新吸引回来。${His}的身体只不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。${He}尽${his}所能，将你的兴奋引导到${his}的身体上。`);
							} else if (slave.skill.entertainment >= 20) {
								text.push(`你的奴隶努力跟上节奏，同时一件件脱掉衣服。`);
							} else if (slave.skill.entertainment >= 10) {
								text.push(`你的奴隶并不是一位技艺高超的表演者，${his}的动作缺乏灵感。${His}的动作仍然具有吸引力，但你发现自己变得分心，${his}的舞蹈不足以吸引你的注意力或让你重新集中。你拿出平板电脑，记下这个奴隶需要练习${his}的诱惑技巧，如果${he}想要再次为你跳舞的话。即使没有技巧，你仍然可以欣赏${his}的身体。你想象着如果${he}知道如何正确地摆动，${his}的胸部和臀部会有多么迷人。`);
							} else {
								text.push(`你的奴隶没什么拿得出手的技能，甚至连最简单的节奏都跟不上。${He}笨拙而别扭地摸索着，不时突然停下，笨手笨脚地脱下一件衣物。你觉得${his}缺乏技巧的样子很有趣，便允许${him}继续练习，自己则重新开始工作。`);
							}

							// // TODO: use or remove
							// if (slave.boobs >= 10000) {
							// 	text.push(`weighty mammaries`);
							// } else if (slave.boobs >= 2000) {
							// 	text.push(`cumbersome udders`);
							// } else if (slave.boobs >= 1000) {
							// 	text.push(`massive slave tits`);
							// } else if (slave.boobs >= 800) {
							// 	text.push(`forward-thrust breasts`);
							// } else if (slave.boobs >= 500) {
							// 	text.push(`meager chest`);
							// } else if (slave.boobs <= 400) {
							// 	text.push(`pathetic slave boobs`);
							// } else {
							// 	text.push(`tits`);
							// }
							// text.push(`当${he}向下移动时，掠过你的身体。`);
							break;
						default:
							if (slave.skill.entertainment >= 99) {
								text.push(`你的奴隶是一位技艺高超的表演者，能够即使在最漫长的脱衣舞表演中也让人始终兴致勃勃。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动至${his}的胸部。${His}的身体只不过是满足你欲望的工具，而${he}知道如何实现${his}的目的。你试图回到工作中，但奴隶的动作如此迷人，你似乎无法挣脱出来。`);
							} else if (slave.skill.entertainment >= 80) {
								text.push(`你的奴隶是一位技艺娴熟的表演者，远超平均水平。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动至${his}的胸部。${His}的身体只不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。`);
							} else if (slave.skill.entertainment >= 60) {
								text.push(`你的奴隶是一名经验丰富的表演者，虽然并非技艺高超，但仍能带来令人兴奋的表演。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}能够利用${his}的臀部和屁股来吸引你的注意力，然后突然向上移动到${his}的胸部。${He}无法完全吸引你的注意力，但每当${he}发现你开始分心时，${he}就会加大投入，把你重新吸引回来。${His}的身体只不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。${He}尽${his}所能，将你的兴奋引导到${his}的身体上。`);
							} else if (slave.skill.entertainment >= 40) {
								text.push(`你的奴隶努力跟上节奏，同时一件件脱掉衣服。`);
							} else if (slave.skill.entertainment >= 20) {
								text.push(`你的奴隶并不是一位技艺高超的表演者，${his}的动作缺乏灵感。${His}的动作仍然具有吸引力，但你发现自己变得分心，${his}的舞蹈不足以吸引你的注意力或让你重新集中。你拿出平板电脑，记下这个奴隶需要练习${his}的诱惑技巧，如果${he}想要再次为你跳舞的话。即使没有技巧，你仍然可以欣赏${his}的身体。你想象着如果${he}知道如何正确地摆动，${his}的胸部和臀部会有多么迷人。`);
							} else {
								text.push(`你的奴隶没什么拿得出手的技能，甚至连最简单的节奏都跟不上。${He}笨拙而别扭地摸索着，不时突然停下，笨手笨脚地脱下一件衣物。你觉得${his}缺乏技巧的样子很有趣，便允许${him}继续练习，自己则重新开始工作。`);
							}
					}
				} else {
					if (slave.skill.entertainment >= 99) {
						text.push(`你的奴隶是一位技艺高超的表演者，能够即使在最漫长的脱衣舞表演中也让人始终兴致勃勃。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动至${his}的胸部。${His}的身体只不过是满足你欲望的工具，而${he}知道如何实现${his}的目的。你试图回到工作中，但奴隶的动作如此迷人，你似乎无法挣脱出来。`);
					} else if (slave.skill.entertainment >= 60) {
						text.push(`你的奴隶是一位技艺娴熟的表演者，远超平均水平。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}知道如何利用${his}的臀部和屁股来吸引并保持你的注意力，同时缓缓向上移动至${his}的胸部。${His}的身体只不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。`);
					} else if (slave.skill.entertainment >= 40) {
						text.push(`你的奴隶是一名经验丰富的表演者，虽然并非技艺高超，但仍能带来令人兴奋的表演。${He}开始扭动${his}的臀部并滚动${his}的屁股。${He}能够利用${his}的臀部和屁股来吸引你的注意力，然后突然向上移动到${his}的胸部。${He}无法完全吸引你的注意力，但每当${he}发现你开始分心时，${he}就会加大投入，把你重新吸引回来。${His}的身体只不过是满足你欲望的工具，而${he}正在学习如何实现${his}的目的。${He}尽${his}所能，将你的兴奋引导到${his}的身体上。`);
					} else if (slave.skill.entertainment >= 20) {
						text.push(`你的奴隶努力跟上节奏，同时一件件脱掉衣服。`);
					} else if (slave.skill.entertainment >= 10) {
						text.push(`你的奴隶并不是一位技艺高超的表演者，${his}的动作缺乏灵感。${His}的动作仍然具有吸引力，但你发现自己变得分心，${his}的舞蹈不足以吸引你的注意力或让你重新集中。你拿出平板电脑，记下这个奴隶需要练习${his}的诱惑技巧，如果${he}想要再次为你跳舞的话。即使没有技巧，你仍然可以欣赏${his}的身体。你想象着如果${he}知道如何正确地摆动，${his}的胸部和臀部会有多么迷人。`);
					} else {
						text.push(`你的奴隶没什么拿得出手的技能，甚至连最简单的节奏都跟不上。${He}笨拙而别扭地摸索着，不时突然停下，笨手笨脚地脱下一件衣物。你觉得${his}缺乏技巧的样子很有趣，便允许${him}继续练习，自己则重新开始工作。`);
					}
				}
			}

			return text.join(' ');
		}

		// function stripClothing() {
		// The following is formatting for later inclusion
		// TODO: use or remove
		/*
	switch (slave.clothes) {
		case "a Fuckdoll suit":
			text.push(`${slave.slaveName}的玩偶装`);
			if (slave.boobs > 24000) {
				text.push(`完美地贴合${his}令人惊叹的乳房块。`);
			} else if (slave.boobs > 12000) {
				text.push(`完美地贴合着 ${his} 巨大的乳房组织。`);
			} else if (slave.boobs > 2000) {
				text.push(`分别贴合 ${his} 双巨乳。`);
			} else if (slave.boobs > 800) {
				text.push(`分别适合 ${his} 块厚重的胸甲。`);
			} else if (slave.boobs > 300) {
				text.push(`分别适合 ${his} 的每只乳房。`);
			} else {
				text.push(`${his} 的胸部平坦。`);
			}
			break;
		case "conservative clothing":
			if (slave.boobs > 24000) {
				text.push(`${slave.slaveName}`);
				text.push(`正在穿着一件类似帐篷的毛衣，专门设计用来遮盖${his}个乳房。`);
			} else if (slave.boobs > 12000) {
				text.push(`${slave.slaveName}`);
				text.push(`穿着一件巨大的定制毛衣，因为其他东西都无法很好地遮盖${his}的胸部。即使如此，毛衣被拉得很紧，努力地容纳着它们巨大的体积。`);
			} else if (slave.boobs > 8000) {
				text.push(`${slave.slaveName}`);
				text.push(`穿着一件 oversized 毛衣，因为这是唯一一件能勉强遮住 ${his} 胸部的衣服。即使如此，毛衣已经被拉得紧紧的，勉强遮住了 ${his} 乳头。`);
			} else if (slave.boobs > 4000) {
				text.push(`${slave.slaveName}`);
				text.push(`穿着一件 oversized 毛衣，因为那是唯一能遮住 ${his} 乳房的上衣。即使如此，它也被拉得紧紧地覆盖在上面。`);
			} else if (slave.boobs > 2000) {
				text.push(`${slave.slaveName} 的衬衫很专业，但无法掩盖 ${his} 乳房的巨大尺寸。`);
			} else if (slave.boobs > 800) {
				text.push(`${slave.slaveName}的衬衫很职业，但无法掩盖${his}胸部的大小。`);
			} else if (slave.boobs < 300) {
				text.push(`${slave.slaveName}的衬衫很职业，前襟带有褶裥，遮在${his}平坦的胸前。`);
			} else {
				text.push(`${slave.slaveName}的衬衫是专业的，包括在${his}乳房上的褶皱前部。`);
			}
			break;
		case "chains":
			text.push(`${slave.slaveName}`);
			text.push(`有一段锁链痛苦地`);
			if (slave.boobs > 800) {
				text.push(`紧贴着每对乳房的底部，将它们向外推挤。`);
			} else if (slave.boobs < 300) {
				switch (slave.nipples) {
					case "huge":
						text.push(`缠绕在${his}巨大的乳头上，因为它们是唯一从${his}胸部突出的东西。`);
						break;
					case "inverted":
						text.push(`紧紧缠绕在${his}平坦的胸膛上，穿过${his}倒置的乳头裂隙。`);
						break;
					default:
						text.push(`紧紧地包裹在 ${his} 平坦的胸膛上，直接覆盖在 ${his} ${slave.nipples} 的乳头上。`);
				}
			} else {
				text.push(`在 ${his} 的胸部下方系着，迫使 ${his} 的乳房向上隆起。`);
			}
			break;
		case "Western clothing":
			text.push(`${slave.slaveName} 的法兰绒衬衫`);
			if (slave.boobs > 2000) {
				text.push(`无法容纳${his}的乳房，所以${he}只是在下面绑上它以提供支撑。`);
			} else if (slave.boobs > 800) {
				text.push(`不能遮住${his}的胸部，所以${he}只是把衣服扣到胸部开始的位置，让它们在上面填满。`);
			} else if (slave.boobs < 300) {
				text.push(`紧紧抱住${his}平坦的胸口。`);
			} else {
				text.push(`舒适地躺在 ${his} 的乳房上。`);
			}
			break;
		case "body oil":
			if (slave.boobs < 300) {
				text.push(`${slave.slaveName}平坦的胸部覆盖着一层性感的身体油光泽。`);
			} else {
				text.push(`${slave.slaveName}的胸部覆盖着性感的体油光泽。`);
			}
			break;
		case "a toga":
			if (slave.boobs > 12000) {
				text.push(`${slave.slaveName}的胸部太大，无法用${his}的托加长袍遮住，所以${he}让它们裸露在外。`);
			} else if (slave.boobs < 300) {
				text.push(`${slave.slaveName}`);
				text.push(`正在穿着${his}托加长袍，以便露出一个${slave.nipples}乳头。`);
			} else {
				text.push(`${slave.slaveName}`);
				text.push(`正在穿着${his}托加长袍，以便露出一侧的乳房。`);
			}
			break;
		case "a huipil":
			if (slave.boobs > 2000) {
				text.push(`${slave.slaveName}的乳房太大，以至于把${his}的huipil上衣拉得高高上扬，所以${he}不得不将它夹在乳房之间。`);
			} else if (slave.boobs < 300) {
				text.push(`${slave.slaveName}的胡伊皮尔罩衫平贴在${his}平坦的胸口上。`);
			} else {
				text.push(`${slave.slaveName}`);
				text.push(`穿着 ${his} 的胡佩尔，突显 ${his} 的乳房。`);
			}
			break;
		case "a slutty qipao":
			text.push(`${slave.slaveName}的旗袍`);
			if (slave.boobs > 12000) {
				text.push(`无法容纳${his}乳房的巨大尺寸，所以${he}穿着一种改良版的内衣，让${his}的乳房自由下垂。`);
			} else if (slave.boobs > 4000) {
				text.push(`几乎只覆盖了${his}的乳房，它努力容纳其荒谬的尺寸。任何缝隙都会让乳房的肉溢出来。`);
			} else if (slave.boobs > 2000) {
				text.push(`羞怯地遮住 ${his} 的乳房，尽管无法掩盖它们荒谬的尺寸。`);
			} else if (slave.boobs < 300) {
				text.push(`端庄地搂住${his}平坦的胸部。`);
			} else {
				text.push(`温婉地遮盖 ${his} 的乳房。`);
			}
			break;
		case "uncomfortable straps":
			text.push(`${slave.slaveName}的奴隶`);
			if (slave.boobs > 12000) {
				text.push(`服装包括一个支撑 ${his} 乳房的网络，从 ${his} 乳头周围的钢环向外辐射。`);
			} else if (slave.boobs > 2000) {
				text.push(`这套服装有特殊的肩带用于${his}巨大的胸部：每边胸前都有一条肩带，配有钢环让${his}的乳头穿过，每边底部还有一条肩带，紧紧地挤压${his}的乳房，使它们看起来更大。`);
			} else if (slave.boobs > 800) {
				text.push(`这套服装的紧绷肩带像比基尼一样束缚着${his}的胸部，配有钢环让${his}的乳头穿过。`);
			} else if (slave.boobs < 300) {
				text.push(`outfit's straps pass over ${his} flat chest like a string bikini, with steel rings to let ${his} ${slave.nipples} nipples through.`);
			} else {
				text.push(`这套服装的肩带像比基尼一样穿过${his}的胸部，配有钢环让${his}的乳头穿出。`);
			}
			break;
		case "shibari ropes":
			text.push(`${slave.slaveName}'s`);
			if (slave.boobs > 12000) {
				text.push(`乳房被束缚于`);
				if (V.showInches === 2) {
					text.push(`yards and yards`);
				} else {
					text.push(`meters and meters`);
				}
				text.push(`of rope.`);
			} else if (slave.boobs > 2000) {
				text.push(`胸部被绳子紧紧绑住，柔软的肉体从绳子之间鼓出来。`);
			} else if (slave.boobs < 300) {
				text.push(`平坦的胸部被绳子紧紧绑住，引人注意到${his}平坦的胸部。`);
			} else {
				text.push(`胸部被绳子紧紧绑住。`);
			}
			break;
		case "restrictive latex":
			text.push(`${slave.slaveName}'s`);
			if (slave.boobs > 2000) {
				text.push(`乳房从${his}乳胶服上的孔中突出，乳胶服尺寸过小，紧紧地束缚着${him}，使它们看起来更加硕大。`);
			} else if (slave.boobs > 800) {
				text.push(`乳房从${his}的乳胶服破洞中突出。`);
			} else if (slave.boobs < 300) {
				text.push(`${slave.nipples}`);
				text.push(`乳头从${his}乳胶服的孔中突出，因为${he}的胸部没有其他东西从${his}突出。`);
			} else {
				text.push(`乳胶衣让${his}的胸部裸露。`);
			}
			break;
		case "attractive lingerie":
			text.push(`${slave.slaveName}'s`);
			if (slave.boobs > 12000) {
				text.push(`蕾丝文胸无法完全覆盖整个胸部；其杯罩呈半月形，旨在尽可能地支撑胸部底部。它们完全被大量的胸部组织所掩盖。`);
			} else if (slave.boobs > 4000) {
				text.push(`蕾丝胸罩无法完全遮住乳房；其杯罩是半月形的，设计上只能提供尽可能的支撑力。`);
			} else if (slave.boobs > 800) {
				text.push(`结实的蕾丝胸罩支撑着${his}巨大的乳房。`);
			} else if (slave.boobs < 300) {
				text.push(`漂亮的蕾丝胸罩紧裹着${his}平坦的胸部。`);
			} else {
				text.push(`漂亮的蕾丝内衣突显了${his}的乳房。`);
			}
			break;
		case "kitty lingerie":
			text.push(`${slave.slaveName}的蕾丝胸罩在${his}胸口中央有一个猫头形状的洞；`);
			if (slave.boobs > 12000) {
				text.push(`${his} 的胸部已经将 ${his} 的胸罩撑到破烂不堪，以至于那个洞已经无法辨认出任何猫科动物的特征。`);
			} else if (slave.boobs > 4000) {
				text.push(`${his} 的乳房尺寸巨大，严重拉伸了洞口的形状。`);
			} else if (slave.boobs > 800) {
				text.push(`${his}的胸部大小拉伸了洞的形状。`);
			} else if (slave.boobs < 300) {
				text.push(`它平贴在${his}身体上。`);
			} else {
				text.push(`洞口正位于${his}乳沟上方。`);
			}
			break;
		case "a succubus outfit":
			text.push(`${slave.slaveName}的束腰正好止于${his}下方。`);
			if (slave.boobs < 300) {
				text.push(`non-existent`);
			}
			text.push(`乳房，使它们裸露出来。`);
			if (slave.boobs > 2000) {
				text.push(`它紧紧裹住${his}，上缘正好位于其起点下方，迫使它们溢出并遮住衣物的上半部分。`);
			} else if (slave.boobs > 400) {
				text.push(`它紧紧包裹住${his}，上缘恰好位于它们开始的位置下方，像聚拢型胸罩一样将它们托起。`);
			}
			break;
		case "a slutty maid outfit":
			text.push(`${slave.slaveName}的女仆装止于${his}下方。`);
			if (slave.boobs < 300) {
				text.push(`non-existent`);
			}
			text.push(`胸部，但服装包括一件薄白色衬衫`);
			if (slave.boobs > 4000) {
				text.push(`那无法接近覆盖${his}巨大的乳房。`);
			} else if (slave.boobs > 2000) {
				text.push(`覆盖到略微超过${his}的乳头，当${he}将其拉起时。每当${he}移动时，它会被${his}巨大的胸部拉下。`);
			} else if (slave.boobs > 800) {
				text.push(`覆盖到他们略高于 ${his} 的乳头，留下一大片美味的、没有支撑而晃动的胸部区域。`);
			} else if (slave.boobs < 300) {
				text.push(`那拥抱${his}平坦的胸部，让${his}的${slave.nipples}乳头透过布料突出。`);
			} else {
				text.push(`to cover them.`);
			}
			break;
		case "a nice maid outfit":
			text.push(`${slave.slaveName}的女仆装前襟几乎算得上保守，遮住了${his}`);
			if (slave.boobs > 12000) {
				text.push(`巨大的乳房，上面覆盖着白色织物，如同帐篷般鼓起。`);
			} else if (slave.boobs > 6000) {
				text.push(`尽可能地展现出巨大的乳房；它勉强完成了任务，紧绷着缝线，让乳房的肉从每一个可用的缝隙中溢出。`);
			} else if (slave.boobs > 2000) {
				text.push(`乳房虽被遮盖，但无法隐藏其巨大的体积。`);
			} else if (slave.boobs < 300) {
				text.push(`平坦的胸部，尽管这丝毫掩盖不了${he}有多平。`);
			} else {
				text.push(`breasts.`);
			}
			break;
		case "a fallen nuns habit":
			text.push(`${slave.slaveName}的乳胶癖好包括`);
			if (slave.boobs > 20000) {
				text.push(`半束腰，但它完全不可见，被隐藏在${his}那非人类的乳房之下。`);
			} else if (slave.boobs > 4000) {
				text.push(`半束腰，但只有底部边缘可见：其余部分被 ${his}巨大的乳房所掩盖。`);
			} else if (slave.boobs > 800) {
				text.push(`半束腰设计迫使${his}的大胸脯向上突出，即使没有内衣，也形成了显著的乳沟。`);
			} else if (slave.boobs < 300) {
				text.push(`紧贴${his}平坦胸部的半束胸。`);
			} else {
				text.push(`半束腰胸衣用来将 ${his} 的乳房向上和向前挤压。`);
			}
			break;
		case "a chattel habit":
			text.push(`${slave.slaveName}的奴仆修女服肩衣遮盖着${his}的肩膀`);
			if (hasAnyArms(slave)) {
				text.push(`and arm`);
				if (hasBothArms(slave)) {
					text.push(`s`);
				}
			}
			text.push(r.pop() + `, but is open in front, leaving ${his}`);
			if (slave.boobs > 4000) {
				text.push(`乳房完全裸露。它穿进一条金色的腰带，尽管这被${his}的乳房埋藏在下面。`);
			} else if (slave.boobs > 300) {
				text.push(`乳房完全裸露。它扎进一条金色的皮带，皮带紧束在${his}的乳房下方。`);
			} else {
				text.push(`平坦的胸口完全裸露。衣料收进束在${his}躯干中部的金腰带里。`);
			}
			break;
		case "a penitent nuns habit":
			text.push(`If ${he} fails to hold ${his} torso totally still, the coarse cloth of ${his} top agonizingly scrapes across ${his} nipples, bare under ${his} habit.`);
			break;
		case "a string bikini":
			if (slave.boobs > 12000) {
				text.push(`${slave.slaveName} 的乳房太大了，原本打算给 ${his} 乳头的布片根本无法居中地覆盖在上面。`);
			} else if (slave.boobs > 2000) {
				text.push(`${slave.slaveName}巨大的乳房不断将${his}的乳头从那件微小的布料下拉出来，这件布料是${his}的比基尼泳衣提供的。`);
			} else if (slave.boobs > 800) {
				text.push(`${slave.slaveName}的丰满胸部几乎要从${his}紧绷的弦状比基尼上衣中挣脱出来。`);
			} else if (slave.boobs < 300) {
				text.push(`${slave.slaveName}的吊带比基尼几乎什么也遮不住，每个乳头只有一小片布料遮盖；毕竟在${his}平坦的胸脯上，几乎没什么可遮的。`);
			} else {
				text.push(`${slave.slaveName}的比基尼上衣几乎什么都没遮住，每个乳头只有一小块布料遮盖。`);
			}
			break;
		case "a scalemail bikini":
			if (slave.boobs > 12000) {
				text.push(`${slave.slaveName} 的乳房如此巨大，以至于 ${his} 的鳞甲上衣能够承受住它的重量而没有破裂，这本身就是一种证明。`);
			} else if (slave.boobs > 2000) {
				text.push(`${slave.slaveName}巨大的乳房不断拉扯着${his}的鳞片胸甲上衣。`);
			} else if (slave.boobs > 800) {
				text.push(`${slave.slaveName}的鳞片胸甲上衣很好地容纳了${his}的大乳房。`);
			} else if (slave.boobs < 300) {
				text.push(`${slave.slaveName}的鳞甲比基尼上衣轻松遮住一切，因为${his}平坦的胸部没什么可遮的。`);
			} else {
				text.push(`${slave.slaveName}的鳞甲比基尼上衣遮住了一切，却依然尽显风姿。`);
			}
			break;
		case "striped panties":
			if (slave.boobs > 12000) {
				text.push(`${slave.slaveName}的巨大乳房完全裸露。`);
			} else if (slave.boobs > 2000) {
				text.push(`${slave.slaveName}的巨大乳房完全裸露。`);
			} else if (slave.boobs > 800) {
				text.push(`${slave.slaveName} 的乳房完全裸露。`);
			} else if (slave.boobs < 300) {
				text.push(`${slave.slaveName}的平坦乳房完全裸露。`);
			} else {
				text.push(`${slave.slaveName} 的乳房完全裸露。`);
			}
			break;
		case "clubslut netting":
			text.push(`${slave.slaveName}'s`);
			if (slave.boobs > 12000) {
				text.push(`巨大的乳房从他们撕开的${his}俱乐部妓女网状物中露出来。`);
			} else if (slave.boobs > 4000) {
				text.push(`俱乐部妓女的网状物被${his}巨大的胸部拉伸到即将断裂的程度。`);
			} else if (slave.boobs > 800) {
				text.push(`俱乐部妓女的网状物被${his}的大乳房拉伸。`);
			} else if (slave.boobs < 300) {
				text.push(`clubslut 网衣紧贴${his}平坦的胸部。`);
			} else {
				text.push(`clubslut 网衣紧紧包裹着${his}的胸部。`);
			}
			break;
		case "a cheerleader outfit":
			text.push(`${slave.slaveName} 的啦啦队上衣`);
			if (slave.boobs > 12000) {
				text.push(`无法支撑${his}巨大的胸部，被${his}巨大的乳房所淹没。`);
			} else if (slave.boobs > 4000) {
				text.push(`经过强力改造，却几乎支撑不住${his}巨大的胸部。`);
			} else if (slave.boobs > 800) {
				text.push(`让${him}露出大片乳沟。`);
			} else if (slave.boobs < 300) {
				text.push(`紧紧贴合 ${his} 平坦的胸部，突出显示 ${his} ${slave.nipples} 的乳头。`);
			} else {
				text.push(`尽其所能地让${his}的胸部看起来比实际更大。`);
			}
			break;
		case "cutoffs and a t-shirt":
			text.push(`${slave.slaveName}'s`);
			if (slave.boobs > 12000) {
				text.push(`胸部如此巨大，以至于${his}的T恤衫无力地覆盖在它们之上。`);
			} else if (slave.boobs > 4000) {
				text.push(`胸太大了，以至于 ${his} 的T恤几乎盖不住 ${his} 的乳头，露出大片的下胸。`);
			} else if (slave.boobs > 1200) {
				text.push(`t-shirt被${his}的腹部撑开，远离其身体，被${his}的大乳房托住。`);
			} else if (slave.boobs < 300) {
				text.push(`T恤系在${his}平坦的胸前，露出${his}的腹部。`);
			} else {
				text.push(`T恤被系起，露出${his}的腹部。`);
			}
			break;
		case "spats and a tank top":
			text.push(`${slave.slaveName}'s`);
			if (slave.boobs > 20000) {
				text.push(`背心覆盖在${his}丰满的胸部上。`);
			} else if (slave.boobs > 12000) {
				text.push(`背心刚刚好盖住${his}的乳头，尽管它的尺寸相当大。`);
			} else if (slave.boobs > 4000) {
				text.push(`tank top can never completely cover ${his} 胸部，随着 ${he} 的移动，会露出不同程度的下胸`);
			} else if (slave.boobs > 1200) {
				text.push(`因为${his}胸部使${his}背心上移，腹部露了出来。`);
			} else {
				text.push(`背心紧贴着${his}`);
				if (slave.boobs < 300) {
					text.push(`flat`);
				}
				text.push(`chest.`);
			}
			break;
		case "a slutty outfit":
			text.push(`${slave.slaveName}`);
			if (slave.boobs > 12000) {
				text.push(`已经放弃了尝试控制${his}巨大的胸部，现在选择穿着允许${his}乳房自由下垂的服装。`);
			} else if (slave.boobs > 4000) {
				text.push(`必须小心选择能束缚${his}丰满胸部的性感服装。`);
			} else if (slave.boobs > 800) {
				text.push(`必须小心选择能承受${his}大胸部的性感服装。`);
			} else if (slave.boobs < 300) {
				text.push(`选择了一些性感的服装，适合一个没有胸部的${girl}。`);
			} else {
				text.push(`选择凸显 ${his} 乳房的放荡装扮。`);
			}
			break;
		case "a slave gown":
			text.push(`${slave.slaveName} 的奴隶长袍`);
			if (slave.boobs > 12000) {
				text.push(`无法再遮盖${his}巨大的乳房。相反，它被重新设计以吸引目光到它们上。`);
			} else if (slave.boobs > 4000) {
				text.push(`是精心设计的，竟然能够覆盖 ${his} 乳房的巨大体积。`);
			} else if (slave.boobs > 800) {
				text.push(`是精心定制的，优雅地覆盖并提升了 ${his} 大胸部。`);
			} else if (slave.boobs < 300) {
				text.push(`经过精心剪裁，紧贴${his}平坦的胸部。`);
			} else {
				text.push(`微妙地突出了 ${his} 的乳房。`);
			}
			break;
		case "a halter top dress":
			if (slave.boobs > 12000) {
				text.push(`${slave.slaveName}巨大的乳房太大了，无法被${his}的礼服容纳；相反，礼服被重新设计，让它们可以自由下垂。`);
			} else if (slave.boobs > 4000) {
				text.push(`${slave.slaveName}巨大的胸部从${his}美丽的吊带长裙中溢出，几乎每个可用的空间都被挤满。`);
			} else if (slave.boobs > 2000) {
				text.push(`${slave.slaveName}巨大的乳房在一件美丽的吊带连衣裙里鼓胀着。`);
			} else if (slave.boobs > 800) {
				text.push(`${slave.slaveName} 的 ${adjNoun} 垂挂在一条漂亮的挂脖连衣裙里，使它们成为关注的焦点。`);
			} else if (slave.boobs < 300) {
				text.push(`${slave.slaveName}`);
				text.push(`穿着一件美丽的丝质挂脖连衣裙，几乎像是为贴合${his}平坦的胸部而雕塑出来的。`);
			} else {
				text.push(`${slave.slaveName}`);
				text.push(`穿着一件漂亮的丝质挂脖连衣裙，简直像是为贴合${his}的身材而雕塑出来的。`);
			}
			break;
		case "a ball gown":
			if (slave.boobs > 12000) {
				text.push(`${slave.slaveName}`);
				text.push(`华丽的丝绸礼服设计允许${his}硕大的乳房自然垂下。`);
			} else if (slave.boobs > 4000) {
				text.push(`${slave.slaveName}`);
				text.push(`不知怎的，竟然设法将 ${his} 雪白的胸部塞进了一件华丽的丝绸礼服中。它们从每一个可用的缝隙中溢出。`);
			} else if (slave.boobs > 2000) {
				text.push(`${slave.slaveName}`);
				text.push(`不知怎的，竟然把巨大的 ${his} 胸部塞进了华丽的丝绸晚礼服中。`);
			} else if (slave.boobs > 800) {
				text.push(`${slave.slaveName}华丽的丝绸晚礼服精心剪裁，优雅地覆盖并突显出${his}丰满的胸部。`);
			} else if (slave.boobs < 300) {
				text.push(`${slave.slaveName}华丽的丝绸舞会礼服经过精心剪裁，优美地勾勒${his}平坦的胸部。`);
			} else {
				text.push(`${slave.slaveName}被包裹在一袭华美的丝绸舞会礼服中。`);
			}
			break;
		case "slutty business attire":
			text.push(`${slave.slaveName} 的西装外套`);
			if (slave.boobs > 12000) {
				text.push(`衬衫和上衣的前部都敞开了，露出${his}的胸部，因为无论如何${he}都无法将${his}的衣服扣在${his}的胸部上。`);
			} else if (slave.boobs > 2000) {
				text.push(`是敞开的前面，而${his}紧绷的衬衫几乎无法抑制${his}的胸部。`);
			} else if (slave.boobs < 300) {
				text.push(`前面是敞开的，紧紧地贴着 ${his} 平坦的胸部，突出地展示着 ${his} ${slave.nipples} 的乳头。`);
			} else {
				text.push(`在前方敞开，而${his}的衬衫几乎遮不住${his}的胸部。`);
			}
			break;
		case "nice business attire":
			text.push(`${slave.slaveName}'s`);
			if (slave.boobs > 12000) {
				text.push(`胸部如此丰满，以至于 ${his} 特制的衬衫和外套都无法扣上扣子。`);
			} else if (slave.boobs > 4000) {
				text.push(`胸部太大以至于 ${his} 外套无法合上。每一次 ${he} 动作都让 ${his} 衬衣纽扣面临被弹飞的危险。`);
			} else if (slave.boobs > 2000) {
				text.push(`乳房太大了，以至于它们甚至让${his}特制的衬衫和外套都感到吃力。`);
			} else if (slave.boobs > 800) {
				text.push(`丰满的胸部紧贴着 ${his} 定制的衬衫和外套。`);
			} else if (slave.boobs < 300) {
				text.push(`西装外套紧紧贴合${his}平坦的胸膛。`);
			} else {
				text.push(`西装外套下是一件衬托身形的胸罩，托起并凸显${his}的胸部。`);
			}
			break;
		case "a comfortable bodysuit":
			if (slave.boobs < 300) {
				text.push(`${slave.slaveName}的紧身衣贴身得如此之紧，紧紧地贴着${his}平坦的胸部，突显出${his}${slave.nipples}的乳头。`);
			} else {
				text.push(`${slave.slaveName}的连体衣紧贴身体，以至于${his}的乳房被材料分别地拥抱和支撑。`);
			}
			break;
		case "a latex catsuit":
			if (slave.boobs < 300) {
				text.push(`${slave.slaveName}的乳胶猫装像第二层皮肤一样贴合着${him}，展现出${his}的${slave.nipples}乳头和明显缺乏的乳房的每一个细节。`);
			} else {
				text.push(`${slave.slaveName}的乳胶连体衣贴合着${him}，就像第二层皮肤一样，展示了${his}乳头和乳房的每一个细节。`);
			}
			break;
		case "a military uniform":
			if (slave.boobs > 12000) {
				text.push(`${slave.slaveName}的乳房如此巨大，以至于${his}特制的衬衫和长袍都无法扣上扣子。`);
			} else if (slave.boobs > 4000) {
				text.push(`${slave.slaveName}的乳房太大，以至于阻止了${his}的 tunic 关闭。每一次动作都可能让${his}的衬衫纽扣变成碎片。`);
			} else if (slave.boobs > 2000) {
				text.push(`${slave.slaveName}的胸部太大，以至于甚至${his}特别剪裁的衬衫和长袍都被撑得紧紧的。`);
			} else if (slave.boobs > 800) {
				text.push(`${slave.slaveName} 的大乳房紧贴着 ${his} 剪裁合身的衬衫和长袍。`);
			} else {
				text.push(`${slave.slaveName}`);
				text.push(`身穿${his}短袍，显得英姿飒爽。`);
				if (slave.boobs < 300) {
					text.push(`${His} ${either("androgynous", "flat")} breasts are barely there.`);
				}
			}
			break;
		case "a schutzstaffel uniform":
			if (slave.boobs > 12000) {
				text.push(`${slave.slaveName}的乳房如此巨大，以至于${his}特制的衬衫和长袍都无法扣上扣子。`);
			} else if (slave.boobs > 4000) {
				text.push(`${slave.slaveName}的乳房太大，以至于阻止了${his}的 tunic 关闭。每一次动作都可能让${his}的衬衫纽扣变成碎片。`);
			} else if (slave.boobs > 2000) {
				text.push(`${slave.slaveName}的胸部太大，以至于甚至${his}特别剪裁的衬衫和长袍都被撑得紧紧的。`);
			} else if (slave.boobs > 800) {
				text.push(`${slave.slaveName} 的大乳房紧贴着 ${his} 剪裁合身的衬衫和长袍。`);
			} else {
				text.push(`${slave.slaveName}`);
				text.push(`身穿${his}短袍，显得英姿飒爽。`);
				if (slave.boobs < 300) {
					text.push(`${His} ${either("androgynous", "flat")} breasts are barely there.`);
				}
			}
			break;
		case "a slutty schutzstaffel uniform":
			if (slave.boobs > 12000) {
				text.push(`${slave.slaveName}的乳房如此巨大，以至于${his}特制的衬衫和长袍都无法扣上扣子。`);
			} else if (slave.boobs > 4000) {
				text.push(`${slave.slaveName}的乳房太大，以至于阻止了${his}的 tunic 关闭。每一次动作都可能让${his}的衬衫纽扣变成碎片。`);
			} else if (slave.boobs > 2000) {
				text.push(`${slave.slaveName}的胸部太大，以至于甚至${his}特别剪裁的衬衫和长袍都被撑得紧紧的。`);
			} else if (slave.boobs > 800) {
				text.push(`${slave.slaveName} 的大乳房紧贴着 ${his} 剪裁合身的衬衫和长袍。`);
			} else {
				text.push(`${slave.slaveName}`);
				text.push(`身穿${his}短袍，显得英姿飒爽。`);
				if (slave.boobs < 300) {
					text.push(`${His} ${either("androgynous", "flat")} breasts are barely there.`);
				}
			}
			break;
		case "a long qipao":
			if (slave.boobs > 12000) {
				text.push(`${slave.slaveName}的胸部极其庞大，以至于${his}的连衣裙几乎要爆开。`);
			} else if (slave.boobs > 4000) {
				text.push(`${slave.slaveName}的胸部太大，以至于${his}的连衣裙几乎要爆开。`);
			} else if (slave.boobs > 2000) {
				text.push(`${slave.slaveName}的胸部非常大，以至于即使穿上${his}的连衣裙也会被撑得很紧。`);
			} else if (slave.boobs > 800) {
				text.push(`${slave.slaveName}的丰满胸部紧贴着${his}的连衣裙。`);
			} else {
				text.push(`${slave.slaveName}`);
				text.push(`身穿${his}连衣裙，显得光彩照人。`);
				if (slave.boobs < 300) {
					text.push(`${His} ${either("androgynous", "flat")} breasts are barely there.`);
				}
			}
			break;
		case "battlearmor":
			if (slave.boobs > 12000) {
				text.push(`${slave.slaveName}的胸部极其庞大，以至于${his}的盔甲几乎要爆开。`);
			} else if (slave.boobs > 4000) {
				text.push(`${slave.slaveName}的胸部太大，以至于${his}的盔甲几乎要爆开。`);
			} else if (slave.boobs > 2000) {
				text.push(`${slave.slaveName}的胸部如此之大，以至于它们甚至极大地保护了${his}的连衣裙。`);
			} else if (slave.boobs > 800) {
				text.push(`${slave.slaveName}的丰满胸部紧贴着${his}的盔甲。`);
			} else {
				text.push(`${slave.slaveName}`);
				text.push(`身穿${his}盔甲，显得英姿飒爽。`);
				if (slave.boobs < 300) {
					text.push(`${His} ${either("androgynous", "flat")} breasts are barely there.`);
				}
			}
			break;
		case "Imperial Plate":
			if (slave.boobs > 12000) {
				text.push(`${slave.slaveName}巨大的乳房在${his}的超重盔甲前部形成了几乎滑稽的气球，即使在坦克般的盔甲下，它们也无疑巨大无比。`);
			} else if (slave.boobs > 4000) {
				text.push(`${slave.slaveName}巨大的乳房每个都需要一块板来支撑${his}超重的帝国装甲。`);
			} else if (slave.boobs > 2000) {
				text.push(`${slave.slaveName}丰满的胸部明显隆起，紧贴着${his}厚重的盔甲前部。`);
			} else if (slave.boobs > 800) {
				text.push(`${slave.slaveName}巨大的胸部在${his}超重的盔甲前方形成明显的隆起。`);
			} else {
				text.push(`${slave.slaveName}`);
				text.push(`的胸部在 ${his} 超重型帝国装甲下显得完全平坦。`);
			}
			break;
		case "a mounty outfit":
			if (slave.boobs > 12000) {
				text.push(`${slave.slaveName}的乳房如此巨大，以至于${his}特制的衬衫和长袍都无法扣上扣子。`);
			} else if (slave.boobs > 4000) {
				text.push(`${slave.slaveName}的乳房太大，以至于阻止了${his}的 tunic 关闭。每一次动作都可能让${his}的衬衫纽扣变成碎片。`);
			} else if (slave.boobs > 2000) {
				text.push(`${slave.slaveName}的胸部太大，以至于甚至${his}特别剪裁的衬衫和长袍都被撑得紧紧的。`);
			} else if (slave.boobs > 800) {
				text.push(`${slave.slaveName} 的大乳房紧贴着 ${his} 剪裁合身的衬衫和长袍。`);
			} else {
				text.push(`${slave.slaveName}`);
				text.push(`身穿${his}短袍，显得英姿飒爽。`);
				if (slave.boobs < 300) {
					text.push(`${His} ${either("androgynous", "flat")} breasts are barely there.`);
				}
			}
			break;
		case "a dirndl":
			if (slave.boobs > 12000) {
				text.push(`${slave.slaveName}的乳房太大了，以至于${his}的连衣裙无法被系上。`);
			} else if (slave.boobs > 4000) {
				text.push(`${slave.slaveName}的乳房太大了，以至于阻止了${his}的连衣裙被系上。`);
			} else if (slave.boobs > 2000) {
				text.push(`${slave.slaveName}的乳房太大，以至于它们拉扯着${his}的连衣裙。`);
			} else if (slave.boobs > 800) {
				text.push(`${slave.slaveName}的丰满胸部紧贴着${his}的连衣裙。`);
			} else {
				text.push(`${slave.slaveName}`);
				text.push(`身穿${his}连衣裙，显得光彩照人。`);
				if (slave.boobs < 300) {
					text.push(`${His} ${either("androgynous", "flat")} breasts are barely there.`);
				}
			}
			break;
		case "lederhosen":
			if (slave.boobs > 12000) {
				text.push(`${slave.slaveName}的乳房如此巨大，以至于${his}特制的衬衫和长袍都无法扣上扣子。`);
			} else if (slave.boobs > 4000) {
				text.push(`${slave.slaveName}的乳房太大，以至于阻止了${his}的 tunic 关闭。每一次动作都可能让${his}的衬衫纽扣变成碎片。`);
			} else if (slave.boobs > 2000) {
				text.push(`${slave.slaveName}的胸部太大，以至于甚至${his}特别剪裁的衬衫和长袍都被撑得紧紧的。`);
			} else if (slave.boobs > 800) {
				text.push(`${slave.slaveName} 的大乳房紧贴着 ${his} 剪裁合身的衬衫和长袍。`);
			} else {
				text.push(`${slave.slaveName}`);
				text.push(`身穿${his}短袍，显得英姿飒爽。`);
				if (slave.boobs < 300) {
					text.push(`${His} ${either("androgynous", "flat")} breasts are barely there.`);
				}
			}
			break;
		case "a biyelgee costume":
			if (slave.boobs > 12000) {
				text.push(`${slave.slaveName}的乳房太大了，以至于${his}的连衣裙无法被扣上。`);
			} else if (slave.boobs > 4000) {
				text.push(`${slave.slaveName}的乳房太大了，以至于阻止了${his}的连衣裙被扣上。`);
			} else if (slave.boobs > 2000) {
				text.push(`${slave.slaveName}的乳房太大，以至于它们拉扯着${his}的连衣裙。`);
			} else if (slave.boobs > 800) {
				text.push(`${slave.slaveName}的丰满胸部紧贴着${his}的连衣裙。`);
			} else {
				text.push(`${slave.slaveName}`);
				text.push(`身穿${his}连衣裙，显得光彩照人。`);
				if (slave.boobs < 300) {
					text.push(`${His} ${either("androgynous", "flat")} breasts are barely there.`);
				}
			}
			break;
		case "a red army uniform":
		case "a police uniform":
			if (slave.boobs > 12000) {
				text.push(`${slave.slaveName}的乳房如此巨大，以至于${his}特制的衬衫和长袍都无法扣上扣子。`);
			} else if (slave.boobs > 4000) {
				text.push(`${slave.slaveName}的乳房太大，以至于阻止了${his}的 tunic 关闭。每一次动作都可能让${his}的衬衫纽扣变成碎片。`);
			} else if (slave.boobs > 2000) {
				text.push(`${slave.slaveName}的胸部太大，以至于甚至${his}特别剪裁的衬衫和长袍都被撑得紧紧的。`);
			} else if (slave.boobs > 800) {
				text.push(`${slave.slaveName} 的大乳房紧贴着 ${his} 剪裁合身的衬衫和长袍。`);
			} else {
				text.push(`${slave.slaveName}`);
				text.push(`身穿${his}短袍，显得英姿飒爽。`);
				if (slave.boobs < 300) {
					text.push(`${His} ${either("androgynous", "flat")} breasts are barely there.`);
				}
			}
			break;
		case "a nice nurse outfit":
			text.push(`${slave.slaveName}'s`);
			if (slave.boobs > 12000) {
				text.push(`巨大的乳房太大了，无法放进 ${his} 的擦洗上衣，它无用地堆在 ${his} 的胸部上。`);
			} else if (slave.boobs > 4000) {
				text.push(`巨大的乳房紧贴着${his}的擦洗上衣，它只能勉强遮住${his}的乳头。`);
			} else if (slave.boobs > 2000) {
				text.push(`巨大的乳房紧贴着 ${his} 的运动上衣，尽管剪裁实用，但已经完全被填满。`);
			} else if (slave.boobs > 800) {
				text.push(`丰满的胸部很好地填满了 ${his} 的清洁背心，尽管它的剪裁很实用。`);
			} else if (slave.boobs < 300) {
				text.push(`洗手衣紧紧裹着${his}平坦的胸部。`);
			} else {
				text.push(`胸部被${his}的清洁上衣遮盖着。`);
			}
			break;
		case "a mini dress":
			text.push(`${slave.slaveName}'s`);
			if (slave.boobs > 12000) {
				text.push(`迷你裙被拉下以让 ${his} 巨大的乳房自由垂下。`);
			} else if (slave.boobs > 4000) {
				text.push(`巨乳将 ${his} 定制礼服拉伸到极限。`);
			} else if (slave.boobs > 800) {
				text.push(`大乳房拉紧 ${his} 的连衣裙，让想象力无处可逃。`);
			} else if (slave.boobs < 300) {
				text.push(`连衣裙紧紧贴合 ${his} 平坦的胸部，通过布料突显出 ${his} ${slave.nipples} 的乳头。`);
			} else {
				text.push(`胸部紧绷地撑起${his}的裙子，几乎让人一览无余。`);
			}
			break;
		case "an apron":
			text.push(`${slave.slaveName}'s`);
			if (slave.boobs > 12000) {
				text.push(`胸部过于庞大，${his}的围裙几乎无法将其容纳，${he}必须小心不要在${he}移动时露出一个或两个${his}的${slave.nipples}乳头。`);
			} else if (slave.boobs > 4000) {
				text.push(`丰满的胸部撑起了${his}紧绷的围裙，偶尔露出${his}${slave.nipples}乳头的侧面。`);
			} else if (slave.boobs > 800) {
				text.push(`丰满的乳房填满了${his}拉伸的围裙，勉强完全覆盖了${his}的${slave.nipples}乳头。`);
			} else if (slave.boobs < 300) {
				text.push(`围裙平铺在 ${his} 的小胸脯和 ${slave.nipples} 的乳头之上。`);
			} else {
				text.push(`乳房填满了 ${his} 的围裙，围裙被巧妙地穿着以遮盖 ${his} ${slave.nipples} 的乳头。`);
			}
			break;
		case "overalls":
		case "overalls and flannel":
			text.push(`${slave.slaveName}'s`);
			if (slave.boobs > 12000) {
				text.push(`胸部过于庞大，${his}的工装裤几乎无法将其容纳，${he}必须小心不要在${he}移动时露出一个或两个${his}的${slave.nipples}乳头。`);
			} else if (slave.boobs > 4000) {
				text.push(`巨大的乳房从${his}紧绷的工装裤两侧探出，经常暴露了${his}的${slave.nipples}乳头。`);
			} else if (slave.boobs > 800) {
				text.push(`丰满的胸部撑起了 ${his} 拉伸的工装裤，勉强完全遮住了 ${his} ${slave.nipples} 的乳头。`);
			} else if (slave.boobs < 300) {
				text.push(`工装裤平平地贴着${his}的小胸和${slave.nipples}的乳头。`);
			} else {
				text.push(`工装裤被${his}的乳房撑开，展现出诱人的侧面轮廓。`);
			}
			break;
		case "a leotard":
			text.push(`${slave.slaveName}'s`);
			if (slave.boobs > 12000) {
				text.push(`乳房太大了，以至于即使${his}特制的连体衣也无法真正支撑它们。`);
			} else if (slave.boobs > 2000) {
				text.push(`丰满的胸部拉伸了${his}连体衣的弹性纤维，紧贴着她们的宽度。`);
			} else if (slave.boobs < 300) {
				text.push(`紧身连体衣紧紧地贴着 ${his} 平坦的胸部，尽管是通过弹性纤维，但 ${his} ${slave.nipples} 的乳头依然很明显。`);
			} else {
				text.push(`胸部被${his}的紧身衣衬托得更加好看。`);
			}
			break;
		case "a monokini":
			text.push(`${slave.slaveName}连体泳衣的肩带在${his}胸口中央交叉，使${his}的其余部分`);
			if (slave.boobs > 12000) {
				text.push(`巨大的乳房完全裸露。`);
			} else if (slave.boobs > 2000) {
				text.push(`巨大的乳房完全裸露。`);
			} else if (slave.boobs < 300) {
				text.push(`平坦的胸部完全裸露。`);
			} else {
				text.push(`breasts totally bare.`);
			}
			break;
		case "a cybersuit":
			text.push(`${slave.slaveName}'s`);
			if (slave.boobs > 12000) {
				text.push(`巨大的乳房将身体服拉得紧紧的，以至于${his}的乳头清晰可见。`);
			} else if (slave.boobs > 2000) {
				text.push(`巨大的乳房让身体服紧紧绷，以至于${his}的乳头几乎可见。`);
			} else if (slave.boobs < 300) {
				text.push(`平坦的胸部被紧身衣紧紧地包裹着，${his}的乳头抵着布料。`);
			} else {
				text.push(`乳房被身体套服紧紧地拥抱，${his}的乳头抵着材料。`);
			}
			break;
		case "a tight Imperial bodysuit":
			text.push(`${slave.slaveName}'s`);
			if (slave.boobs > 12000) {
				text.push(`巨大的乳房将身体服拉得紧紧的，以至于${his}的乳头清晰可见。`);
			} else if (slave.boobs > 2000) {
				text.push(`巨大的乳房让身体服紧紧绷，以至于${his}的乳头几乎可见。`);
			} else if (slave.boobs < 300) {
				text.push(`平坦的胸部被紧身衣紧紧地包裹着，${his}的乳头抵着布料。`);
			} else {
				text.push(`乳房被身体套服紧紧地拥抱，${his}的乳头抵着材料。`);
			}
			break;
		case "a bunny outfit":
			text.push(`${slave.slaveName}'s`);
			if (slave.boobs > 12000) {
				text.push(`乳房如此巨大，以至于${his}泰迪熊无法容纳它们；它被拉下以让它们自由下垂。`);
			} else if (slave.boobs > 6000) {
				text.push(`胸部大到 ${his} 泰迪不得不使用特殊的支撑物来防止它们因轻微的动作而弹出。胸部的肉大量溢出 ${his} 顶部。`);
			} else if (slave.boobs > 2000) {
				text.push(`胸部太大，以至于 ${his} 的睡衣需要特殊的支撑物来防止它们因轻微的移动而弹出。`);
			} else if (slave.boobs > 800) {
				text.push(`丰满的乳房始终处于从${his}的上衣中溢出的边缘。`);
			} else if (slave.boobs < 300) {
				text.push(`泰迪熊紧贴在 ${his} 平坦的胸前，不知怎么让 ${him} 显得更平了。`);
			} else {
				text.push(`泰迪熊里藏着巧妙的支撑结构，旨在让${his}的胸部看起来比实际大得多。`);
			}
			break;
		case "attractive lingerie for a pregnant woman":
			text.push(`${slave.slaveName}'s`);
			if (slave.boobs > 12000) {
				text.push(`上衣已经被重新裁剪以适应${his}巨大的胸部。丰满的乳房几乎完全吞噬了${his}的丝绸内衣。${His}的丝绸背心在${his}巨大的乳房后面几乎看不见。`);
			} else if (slave.boobs > 4000) {
				text.push(`巨大的胸部压倒了${his}的小上衣。它勉强能盖住${his}的乳头。${His}的丝绸背心被分开展开，位于${his}的胸部两侧。`);
			} else if (slave.boobs > 800) {
				text.push(`丰满的胸部从上方和下方溢出，紧紧地勒在 ${his} 的上衣里。`);
			} else if (slave.boobs < 300) {
				text.push(`上衣紧贴着${his}平坦的胸部。`);
			} else {
				text.push(`上衣紧紧贴在${his}的胸口上。`);
			}
			break;
		case "a maternity dress":
			text.push(`${slave.slaveName}'s`);
			if (slave.boobs > 12000) {
				text.push(`低腰连衣裙无法容纳 ${his} 巨大的乳房，所以 ${he} 不断将其向上拉，刚好在 ${his} 的胸部下方。`);
			} else if (slave.boobs > 4000) {
				text.push(`低腰的连衣裙几乎无法遮住 ${his} 巨大的乳房。它们从上方溢出，形成深深的乳沟。`);
			} else if (slave.boobs > 1000) {
				text.push(`连衣裙领口很低，露出大片乳沟。`);
			} else if (slave.boobs < 300) {
				text.push(`连衣裙低领，紧紧贴合 ${his} 平坦的胸部，结束在 ${his} 乳头上方。`);
			} else {
				text.push(`裙子低领，刚好在${his}的乳头上方结束。`);
			}
			break;
		case "stretch pants and a crop-top":
			if (slave.boobs > 20000) {
				text.push(`${slave.slaveName}`);
				text.push(`穿着一件特制的、巨大得夸张的上衣，以应对${his}巨大的乳房。即使如此，它还是被拉得紧紧的，勉强覆盖着${his}的乳头，导致大片的乳房组织从上衣的上方和下方溢出。`);
			} else if (slave.boobs > 10000) {
				text.push(`${slave.slaveName}的oversized露脐装甚至难以遮住${his}巨大的胸部，露出大量下胸和${his}的乳沟。每一次动作都可能让乳头脱落。`);
			} else if (slave.boobs > 8000) {
				text.push(`${slave.slaveName}的oversized上衣难以容纳${his}巨大的乳房，露出大量下乳，同时还能看到${his}的乳沟。`);
			} else if (slave.boobs > 4000) {
				text.push(`${slave.slaveName}`);
				text.push(`已经换上了能买到的最大号露脐上衣。即便如此，它仍几乎遮不住它们，还挤出大片乳沟。`);
			} else if (slave.boobs > 2000) {
				text.push(`${slave.slaveName}的短上衣难以容纳${his}巨大的乳房，露出大量下乳和${his}的乳沟。`);
			} else if (slave.boobs > 800) {
				text.push(`${slave.slaveName}的吊带背心紧紧贴合着${his}丰满的胸部，形成了大量的露背效果。`);
			} else if (slave.boobs < 300) {
				text.push(`${slave.slaveName}的露脐上衣紧贴着${his}平坦的胸部。`);
			} else {
				text.push(`${slave.slaveName}的短上衣紧紧贴合着${his}的乳房。`);
			}
			switch (slave.sexualFlaw) {
				case "neglectful":
					text.push(`"All For You"`);
					break;
				case "cum addict":
					text.push(`"Cum 'ere Sexy"`);
					break;
				case "anal addict":
					text.push(`"Reach Around Back"`);
					break;
				case "attention whore":
					text.push(`"Will Flash For Attention"`);
					break;
				case "breast growth":
					text.push(`"Could Be Bigger"`);
					break;
				case "abusive":
					text.push(`"Fondlers May Be Slapped"`);
					break;
				case "malicious":
					text.push(`"Careful, I Bite"`);
					break;
				case "self hating":
					text.push(`"Rough 'em Up"`);
					break;
				case "breeder":
					text.push(`"Drink Deep"`);
					break;
				default:
					if (slave.fetishKnown === 1) {
						switch (slave.fetish) {
							case "submissive":
								text.push(`"Take Me"`);
								break;
							case "cumslut":
								text.push(`"Splash Zone"`);
								break;
							case "humiliation":
								text.push(`"Flasher"`);
								break;
							case "buttslut":
								text.push(`"Reach Around"`);
								break;
							case "boobs":
								text.push(`"Your Hands Here"`);
								break;
							case "sadist":
								text.push(`"Taste the Pain"`);
								break;
							case "masochist":
								text.push(`"Be Rough"`);
								break;
							case "dom":
								text.push(`"Queen Bitch"`);
								break;
							case "pregnancy":
								text.push(`"Milk Me"`);
								break;
							case Fetish.MINDBROKEN:
								text.push(`"Free Slut"`);
								break;
							default:
								text.push(App.Desc.inscrip(slave));
						}
					} else {
						text.push(App.Desc.inscrip(slave));
					}
			}
			text.push(`用鲜艳的大字写在${his}胸前。`);
			break;
		case "harem gauze":
			text.push(`${slave.slaveName} 的后宫少女装`);
			if (slave.boobs > 12000) {
				text.push(`让${his}非人类的乳房在下面休息`);
			} else if (slave.boobs > 800) {
				text.push(`让${his}的乳房在下面自由摆动`);
			} else if (slave.boobs < 300) {
				text.push(`轻轻用……盖住 ${his} 平坦的胸部`);
			} else {
				text.push(`仅遮盖了${his}乳房的`);
			}
			text.push(`一层薄薄的纱布。`);
			break;
		case "a slutty nurse outfit":
			text.push(`${slave.slaveName}的外套`);
			if (slave.boobs > 4000) {
				text.push(`在${his}的胸部下方闭合，几乎一切都能看到。`);
			} else if (slave.boobs > 800) {
				text.push(`将 ${his} 的乳房挤压在一起形成一个美丽的凹陷。`);
			} else if (slave.boobs < 300) {
				text.push(`紧紧拥抱${his}平坦的胸部，因为它没有乳房来形成凹凸的胸线。`);
			} else {
				text.push(`将${his}的乳房挤在一起，形成尽可能大的乳沟。`);
			}
			break;
		case "a schoolgirl outfit":
			text.push(`${slave.slaveName}'s`);
			if (slave.boobs > 4000) {
				text.push(`的胸部太大了，以至于无法穿进${his}的衬衫，所以${he}把它系在胸部下方；它们太大了，以至于衬衫被埋在下面。`);
			} else if (slave.boobs > 800) {
				text.push(`乳房太大了，穿不上 ${his} 的衬衫，所以 ${he} 把它系在乳房下面，让乳房完全裸露出来。`);
			} else if (slave.boobs < 300) {
				text.push(`衬衫紧紧裹住${his}平坦的胸部。`);
			} else {
				text.push(`衬衫仅仅勉强遮住了 ${his} 的乳房。`);
			}
			break;
		case "a kimono":
			text.push(`${slave.slaveName}的和服`);
			if (slave.boobs > 12000) {
				text.push(`无法遮盖${his}的乳房，所以${he}让它松开；让它们自由下垂。`);
			} else if (slave.boobs > 4000) {
				text.push(`勉强遮住了${his}的乳房。它露出了大部分${his}的胸部，仅仅覆盖了${his}乳房和乳头的外缘。`);
			} else if (slave.boobs > 2000) {
				text.push(`羞怯地遮住 ${his} 的乳房，尽管无法掩盖它们荒谬的尺寸。`);
			} else if (slave.boobs < 300) {
				text.push(`端庄地搭在${his}平坦的胸口上。`);
			} else {
				text.push(`温婉地遮盖 ${his} 的乳房。`);
			}
			break;
		case "battledress":
			if (slave.boobs > 12000) {
				text.push(`${slave.slaveName}巨大的乳房几乎无法被特制的、太空时代的运动文胸支撑住。`);
			} else if (slave.boobs > 2000) {
				text.push(`${slave.slaveName}巨大的乳房由一个特别设计的、太空时代的运动胸罩支撑，在${his}的背心下。`);
			} else if (slave.boobs < 300) {
				text.push(`${slave.slaveName}`);
				text.push(`平坦得像熨衣板；${he}穿着${his}背心，里面没穿胸罩。`);
			} else {
				text.push(`${slave.slaveName}的乳房由运动文胸支撑，在${his}的背心下。`);
			}
			break;
		case "slutty jewelry":
			text.push(`${slave.slaveName} 的手镯中包括一只`);
			if (slave.boobs > 2000) {
				text.push(`一条细链从${his}乳房下方穿过，完全消失。`);
			} else if (slave.boobs > 800) {
				text.push(`一条纤细的链条从${his}的胸部下方穿过，当${he}移动时若隐若现，极具诱惑力。`);
			} else if (slave.boobs < 300) {
				text.push(`一条细链横过 ${his} 平坦的胸口。`);
			} else {
				text.push(`一条轻柔的链条绕在 ${his}的乳房下方。`);
			}
			break;
		case "a burqa":
			text.push(`${slave.slaveName}的布卡`);
			if (slave.boobs > 12000) {
				text.push(`完全遮住了${his}的乳房，尽管布料难以确保完全覆盖。`);
			} else if (slave.boobs > 8000) {
				text.push(`完全遮住了${his}的胸部。为了完全覆盖${his}的胸部，它被大大地放长了。`);
			} else if (slave.boobs > 4000) {
				text.push(`完全遮住了 ${his} 的乳房，尽管无法掩盖它们荒谬的尺寸。`);
			} else if (slave.boobs < 300) {
				text.push(`完全遮住${his}平坦的胸部。`);
			} else {
				text.push(`完全遮盖 ${his} 的乳房。`);
			}
			break;
		case "a tube top and thong":
		case "a tube top":
		case "leather pants and a tube top":
			text.push(`${slave.slaveName} 的抹胸`);
			if (slave.boobs > 12000) {
				text.push(`完全遮住了${his}的乳房，尽管布料难以确保完全覆盖。`);
			} else if (slave.boobs > 8000) {
				text.push(`完全遮住了${his}的胸部。为了完全覆盖${his}的胸部，它被大大地放长了。`);
			} else if (slave.boobs > 4000) {
				text.push(`完全遮住了 ${his} 的乳房，尽管无法掩盖它们荒谬的尺寸。`);
			} else if (slave.boobs < 300) {
				text.push(`完全遮住${his}平坦的胸部。`);
			} else {
				text.push(`完全遮盖 ${his} 的乳房。`);
			}
			break;
		case "a button-up shirt and panties":
		case "a button-up shirt":
		case "a t-shirt":
		case "a t-shirt and thong":
		case "a t-shirt and panties":
		case "sport shorts and a t-shirt":
		case "a t-shirt and jeans":
			text.push(`${slave.slaveName}的衬衫`);
			if (slave.boobs > 12000) {
				text.push(`完全遮住了${his}的乳房，尽管布料难以确保完全覆盖。`);
			} else if (slave.boobs > 8000) {
				text.push(`完全遮住了${his}的胸部。为了完全覆盖${his}的胸部，它被大大地放长了。`);
			} else if (slave.boobs > 4000) {
				text.push(`完全遮住了 ${his} 的乳房，尽管无法掩盖它们荒谬的尺寸。`);
			} else if (slave.boobs < 300) {
				text.push(`完全遮住${his}平坦的胸部。`);
			} else {
				text.push(`完全遮盖 ${his} 的乳房。`);
			}
			break;
		case "an oversized t-shirt and boyshorts":
		case "an oversized t-shirt":
			text.push(`${slave.slaveName} 的过大衬衫`);
			if (slave.boobs > 12000) {
				text.push(`完全遮住了 ${his} 的乳房，布料很容易拉伸以覆盖 ${his} 宽广的乳房。`);
			} else if (slave.boobs > 8000) {
				text.push(`完全遮住了${his}的乳房，布料很容易覆盖${his}异常大的乳房。`);
			} else if (slave.boobs > 4000) {
				text.push(`完全遮住了${his}的乳房，尽管无法掩盖它们的尺寸。`);
			} else if (slave.boobs < 300) {
				text.push(`完全遮住${his}平坦的胸部。`);
			} else {
				text.push(`完全遮盖 ${his} 的乳房。`);
			}
			break;
		case "a thong":
		case "a skimpy loincloth":
		case "boyshorts":
		case "cutoffs":
		case "leather pants":
		case "panties":
		case "jeans":
		case "sport shorts":
			text.push(`${slave.slaveName}的胸部`);
			if (slave.boobs > 12000) {
				text.push(`are completely bare.`);
			} else if (slave.boobs > 8000) {
				text.push(`are completely bare.`);
			} else if (slave.boobs > 4000) {
				text.push(`are completely bare.`);
			} else if (slave.boobs < 300) {
				text.push(`are completely bare.`);
			} else {
				text.push(`are completely bare.`);
			}
			break;
		case "a tank-top":
		case "a tank-top and panties":
			text.push(`${slave.slaveName} 的背心`);
			if (slave.boobs > 12000) {
				text.push(`完全遮住了${his}的乳房，尽管布料难以确保完全覆盖。`);
			} else if (slave.boobs > 8000) {
				text.push(`完全遮住了${his}的胸部。为了完全覆盖${his}的胸部，它被大大地放长了。`);
			} else if (slave.boobs > 4000) {
				text.push(`完全遮住了 ${his} 的乳房，尽管无法掩盖它们荒谬的尺寸。`);
			} else if (slave.boobs < 300) {
				text.push(`完全遮住${his}平坦的胸部。`);
			} else {
				text.push(`完全遮盖 ${his} 的乳房。`);
			}
			break;
		case "a sweater":
		case "a sweater and cutoffs":
		case "a sweater and panties":
			text.push(`${slave.slaveName}的毛衣`);
			if (slave.boobs > 12000) {
				text.push(`完全遮住了${his}的乳房，尽管布料难以确保完全覆盖。`);
			} else if (slave.boobs > 8000) {
				text.push(`完全遮住了${his}的胸部。为了完全覆盖${his}的胸部，它被大大地放长了。`);
			} else if (slave.boobs > 4000) {
				text.push(`完全遮住了 ${his} 的乳房，尽管无法掩盖它们荒谬的尺寸。`);
			} else if (slave.boobs < 300) {
				text.push(`完全遮住${his}平坦的胸部。`);
			} else {
				text.push(`完全遮盖 ${his} 的乳房。`);
			}
			break;
		case "leather pants and pasties":
		case "panties and pasties":
			text.push(`${slave.slaveName}的胸部`);
			if (slave.boobs > 12000) {
				text.push(`完全裸露，除了覆盖着 ${his} 胸部的贴片。`);
			} else if (slave.boobs > 8000) {
				text.push(`完全裸露，除了覆盖着 ${his} 胸部的贴片。`);
			} else if (slave.boobs > 4000) {
				text.push(`完全裸露，除了覆盖着 ${his} 胸部的贴片。`);
			} else if (slave.boobs < 300) {
				text.push(`完全裸露，除了覆盖着 ${his} 胸部的贴片。`);
			} else {
				text.push(`完全裸露，除了覆盖着 ${his} 胸部的贴片。`);
			}
			break;
		case "a bra":
		case "a striped bra":
		case "a sports bra":
		case "sport shorts and a sports bra":
		case "striped underwear":
			text.push(`${slave.slaveName}的胸罩`);
			if (slave.boobs > 12000) {
				text.push(`完全遮住了${his}的乳房，尽管布料难以确保完全覆盖。`);
			} else if (slave.boobs > 8000) {
				text.push(`完全遮住了${his}的胸部。为了完全覆盖${his}的胸部，它被大大地放长了。`);
			} else if (slave.boobs > 4000) {
				text.push(`完全遮住了 ${his} 的乳房，尽管无法掩盖它们荒谬的尺寸。`);
			} else if (slave.boobs < 300) {
				text.push(`完全遮住${his}平坦的胸部。`);
			} else {
				text.push(`完全遮盖 ${his} 的乳房。`);
			}
			break;
		case "a nice pony outfit":
		case "a slutty pony outfit":
			text.push(`${slave.slaveName}的服装`);
			if (slave.boobs > 12000) {
				text.push(`完全遮住了${his}的乳房，尽管布料难以确保完全覆盖。`);
			} else if (slave.boobs > 8000) {
				text.push(`完全遮住了${his}的胸部。为了完全覆盖${his}的胸部，它被大大地放长了。`);
			} else if (slave.boobs > 4000) {
				text.push(`完全遮住了 ${his} 的乳房，尽管无法掩盖它们荒谬的尺寸。`);
			} else if (slave.boobs < 300) {
				text.push(`完全遮住${his}平坦的胸部。`);
			} else {
				text.push(`完全遮盖 ${his} 的乳房。`);
			}
			break;
		case "a one-piece swimsuit":
			text.push(`${slave.slaveName}的泳装`);
			if (slave.boobs > 12000) {
				text.push(`完全遮住了${his}的乳房，尽管布料难以确保完全覆盖。`);
			} else if (slave.boobs > 8000) {
				text.push(`完全遮住了${his}的胸部。为了完全覆盖${his}的胸部，它被大大地放长了。`);
			} else if (slave.boobs > 4000) {
				text.push(`完全遮住了 ${his} 的乳房，尽管无法掩盖它们荒谬的尺寸。`);
			} else if (slave.boobs < 300) {
				text.push(`完全遮住${his}平坦的胸部。`);
			} else {
				text.push(`完全遮盖 ${his} 的乳房。`);
			}
			break;
		case "a gothic lolita dress":
		case "a hanbok":
			text.push(`${slave.slaveName}的女士衬衫`);
			if (slave.boobs > 12000) {
				text.push(`完全遮住了${his}的乳房，尽管布料难以确保完全覆盖。`);
			} else if (slave.boobs > 8000) {
				text.push(`完全遮住了${his}的胸部。为了完全覆盖${his}的胸部，它被大大地放长了。`);
			} else if (slave.boobs > 4000) {
				text.push(`完全遮住了 ${his} 的乳房，尽管无法掩盖它们荒谬的尺寸。`);
			} else if (slave.boobs < 300) {
				text.push(`完全遮住${his}平坦的胸部。`);
			} else {
				text.push(`完全遮盖 ${his} 的乳房。`);
			}
			break;
		case "a hijab and abaya":
		case "a niqab and abaya":
			text.push(`${slave.slaveName}的阿巴亚长袍`);
			if (slave.boobs > 12000) {
				text.push(` modestly covers ${his}的乳房，尽管这些布料难以完全遮住它们。`);
			} else if (slave.boobs > 4000) {
				text.push(`端庄地遮盖${his}的胸部。这件衣服被大幅放宽，以遮住${his}的整个胸部。`);
			} else if (slave.boobs > 2000) {
				text.push(` modestly covers ${his}的 breasts，尽管无法掩盖它们荒谬的尺寸。`);
			} else if (slave.boobs < 300) {
				text.push(`端庄地搭在${his}平坦的胸前。`);
			} else {
				text.push(` modestly covers ${his} 的乳房。`);
			}
			break;
		case "a klan robe":
		case "a slutty klan robe":
			text.push(`${slave.slaveName}的长袍`);
			if (slave.boobs > 12000) {
				text.push(` modestly covers ${his}的乳房，尽管这些布料难以完全遮住它们。`);
			} else if (slave.boobs > 4000) {
				text.push(`端庄地遮盖${his}的胸部。这件衣服被大幅放宽，以遮住${his}的整个胸部。`);
			} else if (slave.boobs > 2000) {
				text.push(` modestly covers ${his}的 breasts，尽管无法掩盖它们荒谬的尺寸。`);
			} else if (slave.boobs < 300) {
				text.push(`端庄地搭在${his}平坦的胸前。`);
			} else {
				text.push(` modestly cover ${his} 的乳房。`);
			}
			break;
		case "a hijab and blouse":
			text.push(`${slave.slaveName} 的两件衬衫`);
			if (slave.boobs > 12000) {
				text.push(` modestly cover ${his}的乳房，尽管这些布料难以完全遮住它们。`);
			} else if (slave.boobs > 4000) {
				text.push(`端庄地遮盖${his}的双乳。它们都被大幅放宽，以遮住${his}的整个胸部。`);
			} else if (slave.boobs > 2000) {
				text.push(` modestly cover ${his}的 breasts，尽管无法掩盖它们荒谬的尺寸。`);
			} else if (slave.boobs < 300) {
				text.push(`端庄地遮住${his}平坦的胸部。`);
			} else {
				text.push(` modestly cover ${his} 的乳房。`);
			}
			break;
		case "a burkini":
			text.push(`${slave.slaveName}的布基尼`);
			if (slave.boobs > 12000) {
				text.push(` modestly 覆盖着 ${his} 的乳房，尽管它努力确保它们完全被遮盖。`);
			} else if (slave.boobs > 4000) {
				text.push(`端庄地遮盖${his}的胸部。这件衣服被大幅放宽，以遮住${his}的整个胸部。`);
			} else if (slave.boobs > 2000) {
				text.push(` modestly covers ${his}的 breasts，尽管无法掩盖它们荒谬的尺寸。`);
			} else if (slave.boobs < 300) {
				text.push(`端庄地遮住${his}平坦的胸部。`);
			} else {
				text.push(` modestly covers ${his} 的乳房。`);
			}
			break;
		case "a Santa dress":
			text.push(`${slave.slaveName}的红色节日连衣裙设计有危险的低领口，这`);
			if (slave.boobs > 12000) {
				text.push(`${his}巨大的乳房从完全未被注意的地方溢出。`);
			} else if (slave.boobs > 4000) {
				text.push(`仅用于支撑 ${his} 巨大、否则裸露的乳房。`);
			} else if (slave.boobs > 2000) {
				text.push(`位于 ${his} 大乳房的乳头高度，露出 ${his} 的乳晕的一部分。`);
			} else if (slave.boobs < 300) {
				text.push(`低垂在${his}平坦的胸部上，偶尔露出${his}的乳头。`);
			} else {
				text.push(`突出了${his}的乳沟，尤其是它看起来总是要从${his}身上滑落。`);
			}
			break;
		default:
	}
	*/
		// End clothing-specific stripping */
		// }

		function conclusion() {
			const text = [];


			text.push(`一旦最后一件衣服掉到地上，你就让那个小妓女赤裸着再跳一会儿，同时你继续完成最后的报告。一旦你对${his}跳舞看够了，你便一拍手叫你的奴隶过来。`);

			if (slave.devotion > 80) {
				text.push(`你的奴隶急忙来到你身边，并${his} ${(hasBothLegs(slave)) ? `knees` : `knee`}. ${He}欣然跪在你脚边，仰慕地抬头望着${his}${getWrittenTitle(slave)}。`);
			} else if (slave.devotion > 20) {
				text.push(`你的奴隶急忙来到你身边，并${his} ${(hasBothLegs(slave)) ? `knees` : `knee`}. ${He} 顺从地跪在你的脚边。`);
			} else if (slave.devotion < -50) {
				if (slave.trust < -50) {
					text.push(`${He} 慌忙赶到你身边，颤抖着瘫倒在你脚边，希望 ${he} 动作够快，能避开`);
					switch (slave.rules.punishment) {
						case "confinement":
							text.push(`confinement.`);
							break;
						case "whipping":
							text.push(`whipping`);
							break;
						case "chastity":
							if (slave.energy > 60) {
								text.push(`orgasm denial`);
							} else {
								text.push(`punishment.`);
							}
							break;
						case "situational":
							switch (slave.collar) {
								case "shock punishment":
									text.push(`shock`);
							}
							text.push(`punishment.`);
							break;
					}
				} else {
					text.push(`${He}怒视着你，拒绝服从。你被迫从椅子上站起来，去拿${his}的项圈，拖着${him}从${his}回来`);
					if (slave.piercing.nose.weight === 2) {
						text.push(`nose ring.`);
					} else if (slave.piercing.nipple.weight === 2) {
						text.push(`nipples.`);
					} else {
						text.push(`collar.`);
					}
					text.push(`就座后，你把${him}锁在办公桌上，并强迫${him}去${his} ${(hasBothLegs(slave)) ? `knees` : `knee`}。你可能得开始更严厉地惩罚 ${him} 了。`);
				}
			} else {
				text.push(`你的奴隶慢慢走到你的桌前跪下。${He} 抬头看着你，希望 ${his} 的生活能轻松一些。`);
			}


			return text.join(' ');
		}
	}


	function slaveGainsFlaw() {
		if (slave.fetish !== "humiliation" && slave.energy <= 95 && slave.sexualFlaw !== "shamefast") {
			slave.sexualFlaw = "shamefast";

			return `${him}因被迫为你表演脱衣舞而产生了<span class="red">总想穿着衣服的欲望。</span>`;
		}

		return ``;
	}

	function slaveGainsQuirk() {
		if (slave.fetish === Fetish.NONE && slave.sexualFlaw !== "shamefast") {
			slave.fetish = "humiliation";
			slave.fetishKnown = 1;

			return `为了取悦你而展示自己，<span class="fetish gain">鼓励了${him}更专注于经常暴露${himself}。</span>`;
		}

		return ``;
	}
};
