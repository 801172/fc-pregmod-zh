/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fMarry = function(slave) {
	const {
		His, He,
		his, he, him, himself, wife, girl, women
	} = getPronouns(slave);
	const {title: Master, say: say} = getEnunciation(slave);
	const el = new DocumentFragment();
	let r = [];
	const belly = bellyAdjective(slave);
	const relSlave = getSlave(slave.relationshipTarget);
	const {
		he2, him2, his2
	} = getPronouns(relSlave ? relSlave : {pronoun: App.Data.Pronouns.Kind.plural}).appendSuffix("2");
	const {
		hisP
	} = getPronouns(V.PC).appendSuffix("P");
	const groom = V.PC.title === 1 ? `groom` : `bride`;
	const {
		HeA, HisA,
		heA, hisA, himA, girlA, himselfA, womanA, loliA
	} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
	let reactionType;
	r.push(`你告诉${slave.slaveName}，你将与${him}结婚。（当然，即便在你那如此开明的拱顶城市里，求婚也是不合适的。）`);
	if (slave.fetish === Fetish.MINDBROKEN) {
		r.push(`${He} 没有反应。`);
		reactionType = 0;
	} else if (slave.devotion+slave.trust >= 175) {
		r.push(`你并不缺赚钱的门路`);
		if (slave.physicalAge > 30) {
			r.push(`${women}`);
		} else {
			r.push(`${girl}s`);
		}
		r.push(`放声大哭，但这一次异常有效。当${he}重新控制住${himself}时，`);
		if (!hasAnyArms(slave)) {
			r.push(`看起来有些尴尬，因为${he}擦不掉${his}自己的眼泪`);
		} else {
			r.push(`心不在焉地抹去${his}的泪水`);
		}
		r.push(`并有意识地深呼吸，`);
		if (canTalk(slave)) {
			r.push(`${he} ${say}s,`);
			if (slave.relationship !== 0) {
				if (slave.relationship === -1) {
					r.push(Spoken(slave, `"我保证会尽量不再那么到处乱睡了。"`));
				} else if (slave.relationship === 4) {
					r.push(Spoken(slave, `"我得和${relSlave.slaveName}分手了……我会试着让${him2}温柔地接受，${he2}会理解的。"`));
				} else if (slave.relationship === 3) {
					r.push(Spoken(slave, `“${relSlave.slaveName}会想念和我做爱的，但${he2}会理解的。”`));
				} else if (slave.relationship > 0) {
					r.push(Spoken(slave, `"我得停止和 ${relSlave.slaveName} 来往了；我相信 ${he2} 会理解的。"`));
				} else {
					r.push(Spoken(slave, `"我一直在等这一天！我太高兴了！"`));
				}
				r.push(`${He} continues,`);
			}
			r.push(Spoken(slave, `"谢谢你，${Master}。我会尽全力成为一个`));
			if (slave.fetishKnown === 1 && slave.fetishStrength > 60) {
				if (slave.fetish === Fetish.SUBMISSIVE) {
					r.push(Spoken(slave, `对你来说，${wife}是个完美的顺从者，`));
				} else if (slave.fetish === "cumslut") {
					r.push(Spoken(slave, `perfect oral ${wife},`));
				} else if (slave.fetish === "humiliation") {
					r.push(Spoken(slave, `为你发烫的${wife}，`));
				} else if (slave.fetish === "buttslut") {
					r.push(Spoken(slave, `完美的小肛门 ${wife},`));
				} else if (slave.fetish === "boobs") {
					if (slave.boobs > 800) {
						r.push(Spoken(slave, `perfect big-boobed`));
					} else {
						r.push(Spoken(slave, `perfect-boobed`));
					}
					r.push(Spoken(slave, `${wife}`));
				} else if (slave.fetish === "pregnancy") {
					r.push(Spoken(slave, `完美的赤足繁殖 ${wife},`));
				} else if (slave.fetish === "dom") {
					r.push(Spoken(slave, `完美，你知道的，与其他奴隶分享 ${wife}，`));
				} else if (slave.fetish === "sadist") {
					r.push(Spoken(slave, `用来对付其他奴隶的完美${wife}，`));
				} else if (slave.fetish === "masochist") {
					r.push(Spoken(slave, `good, beaten ${wife},`));
				} else {
					r.push(Spoken(slave, `good ${wife},`));
				}
			} else {
				r.push(Spoken(slave, `good ${wife},`));
			}
			r.push(Spoken(slave, `${Master}。哦，谢谢你，${Master}，"`), `${he}抽噎着，又开始哭了起来。`);
		} else if (!hasAnyArms(slave)) {
			r.push(`${he} 费力地用口型表达 ${his} 的感谢，因为 ${he} 无法说话或用手语。`);
			if (slave.relationship !== 0) {
				r.push(`${He}挣扎着告诉你`);
				if (slave.relationship === -1) {
					r.push(`那${he}会试着不再那么放荡。`);
				} else if (slave.relationship === 4) {
					r.push(`${he}会试着委婉地让${his}的情人${relSlave.slaveName}知难而退。`);
				} else if (slave.relationship === 3) {
					r.push(`${he}会试着委婉地让${his}的炮友${relSlave.slaveName}不至于太难堪。`);
				} else if (slave.relationship > 0) {
					r.push(`那 ${he} 就得停止在 ${relSlave.slaveName} 身边晃悠了。`);
				} else {
					r.push(`${he}从未如此快乐过。`);
				}
			}
		} else {
			r.push(`${he}颤抖着连续两次用手语表达${his}谢意，随后再次崩溃。`);
			if (slave.relationship !== 0) {
				r.push(`${He}恢复镇定，得以继续打着手语`);
				if (slave.relationship === -1) {
					r.push(`那${he}会试着不再那么放荡。`);
				} else if (slave.relationship === 4) {
					r.push(`${he}会试着委婉地让${his}的情人${relSlave.slaveName}知难而退。`);
				} else if (slave.relationship === 3) {
					r.push(`${he}会试着委婉地让${his}的炮友${relSlave.slaveName}不至于太难堪。`);
				} else if (slave.relationship > 0) {
					r.push(`那 ${he} 就得停止在 ${relSlave.slaveName} 身边晃悠了。`);
				} else {
					r.push(`${he}从未如此快乐过。`);
				}
			}
		}
		r.push(`尽管${his}忠诚且信任，${he}仍然是个奴隶，可能知道${his}的地位随时都可能改变。这使${him}离真正的永恒又近了一步，而${he}知道这一点。`);
		reactionType = 1;
	} else if (slave.devotion < -20 && slave.trust > 20) {
		r.push(`你并不缺赚钱的门路`);
		if (slave.physicalAge > 30) {
			r.push(women);
		} else {
			r.push(`${girl}s`);
		}
		r.push(`放声大哭，但这一招出奇地有效。看来 ${slave.slaveName} 并不想嫁给你——如果 ${his} 长时间痛苦抽泣能说明什么的话。不过，${he} 要是以为有任何办法摆脱这件事，那准是傻子。`);
		if (canTalk(slave)) {
			r.push(`${He} ${say}s,`, Spoken(slave, `“求你了 ${Master}，我不想`));
			if (slave.fetishKnown === 1 && slave.fetishStrength > 60) {
				if (slave.fetish === Fetish.SUBMISSIVE) {
					r.push(Spoken(slave, `成为你的小型顺从性玩具，`));
				} else if (slave.fetish === "cumslut") {
					r.push(Spoken(slave, `be your cum sucker,`));
				} else if (slave.fetish === "humiliation") {
					r.push(Spoken(slave, `被剥得精光并展示出来，`));
				} else if (slave.fetish === "buttslut") {
					r.push(Spoken(slave, `有东西被塞进我的屁股里，`));
				} else if (slave.fetish === "boobs") {
					r.push(Spoken(slave, `每晚都有人调戏我的乳房，`));
				} else if (slave.fetish === "pregnancy") {
					if (canGetPregnant(slave, !fertKnown(slave))) {
						r.push(Spoken(slave, `被你搞大了肚子，`));
					} else {
						r.push(Spoken(slave, `做你怀孕的玩物，`));
					}
				} else if (slave.fetish === "dom") {
					r.push(Spoken(slave, `必须管好你的娘娘腔鸡巴，`));
				} else if (slave.fetish === "sadist") {
					r.push(Spoken(slave, `spank your ass,`));
				} else if (slave.fetish === "masochist") {
					r.push(Spoken(slave, `get beaten by you,`));
				} else {
					r.push(Spoken(slave, `待在你舒适的房间，`));
				}
			} else {
				r.push(Spoken(slave, `待在你舒适的房间，`));
			}

			r.push(Spoken(slave, `${Master}。你是个糟糕的人，${Master}，"`), `${he}抽噎着，又开始哭了起来。`);
			if (slave.relationship !== 0) {
				if (slave.relationship === -1) {
					r.push(Spoken(slave, `"只靠你永远无法满足我！"`));
				} else if (slave.relationship === 4) {
					r.push(Spoken(slave, `“我爱的是${relSlave.slaveName}，不是你${Master}！你永远比不上${him2}！”`));
				} else if (slave.relationship === 3) {
					r.push(Spoken(slave, `“但我喜欢和${relSlave.slaveName}做爱，不是你${Master}！你永远比不上${him2}！”`));
				} else if (slave.relationship > 0) {
					r.push(Spoken(slave, `“但我喜欢和${relSlave.slaveName}待在一起，${he2}比你${Master}好相处多了。”`));
				} else {
					r.push(Spoken(slave, `"我需要你在我生活中，${Master}，所以你为什么不弯下腰，像你这个婊子一样，`));
					if (slave.dick > 0) {
						r.push(`suck my dick,`);
					} else if (slave.vagina > -1) {
						r.push(`eat me out,`);
					} else {
						r.push(`lick my ass,`);
					}
					r.push(`${Master}?"`);
				}
			}
		} else if (!hasAnyArms(slave)) {
			r.push(`${he} 费力地用口型表达 ${his} 的不满，因为 ${he} 无法说话或用手语。`);
			if (slave.relationship !== 0) {
				if (slave.relationship === -1) {
					r.push(`${He}拼命想解释你永远无法满足${him}。`);
				} else if (slave.relationship === 4) {
					r.push(`${He}拼命想解释，${his}的爱人${relSlave.slaveName}比你强多了。`);
				} else if (slave.relationship === 3) {
					r.push(`${He}拼命想解释，${his}的情人${relSlave.slaveName}能满足${his}，远胜于你。`);
				} else if (slave.relationship > 0) {
					r.push(`${He} 拼命想解释，${his} 的朋友 ${relSlave.slaveName} 比你可有趣多了，和其相处愉快得多。`);
				} else {
					r.push(`${He} 朝你扭动着${his}的下体，仿佛想示意你做点什么。`);
				}
			}
		} else {
			r.push(`${he} 颤抖着做了一个相当粗鲁的手势，然后哭得更厉害了。`);
			if (slave.relationship !== 0) {
				if (slave.relationship === -1) {
					r.push(`${He}还明确表示你永远无法满足${him}。`);
				} else if (slave.relationship === 4) {
					r.push(`${He}还明确表示，${his}的爱人${relSlave.slaveName}比你强多了。`);
				} else if (slave.relationship === 3) {
					r.push(`${He}还明确表示，${his}的情人${relSlave.slaveName}能满足${him}，远胜于你。`);
				} else if (slave.relationship > 0) {
					r.push(`${He}还明确表示，${his}的朋友${relSlave.slaveName}比你有趣得多，更让人愿意相处。`);
				} else {
					r.push(`除了之前的手势，${he}又加了一个更下流的手势，涉及你和${his}的胯部。`);
				}
			}
		}
		r.push(`尽管${his} "好运", ${he}仍然是个奴隶，并且毫无疑问知道${his}的地位如果${him}厌倦了你，就会很容易改变。${His}的眼泪可能也不全是真心的，你有种感觉${he}可能是在利用你。`);
		reactionType = 2;
	} else if (slave.devotion < -20) {
		r.push(`你并不缺赚钱的门路`);
		if (slave.physicalAge > 30) {
			r.push(`${women}`);
		} else {
			r.push(`${girl}s`);
		}
		r.push(`放声痛哭起来，但这一次的效果格外显著。看来${slave.slaveName}并不想嫁给你——从${his}那漫长而痛苦的抽泣声来判断，便是如此。不过，${he}要是以为还有什么办法能脱身，那也太愚蠢了。你凑近身去，低声说道`);
		if (slave.fetishKnown === 1 && slave.fetishStrength > 60) {
			if (slave.fetish === Fetish.SUBMISSIVE) {
				r.push(`${he} 会成为完美的顺从 ${wife}，供你支配。`);
			} else if (slave.fetish === "cumslut") {
				r.push(`${he} 会成为你完美的口交 ${wife}，为你的`);
				if (V.PC.dick > 0 && V.PC.vagina >= 0) {
					r.push(`dick and pussy`);
				} else if (V.PC.dick > 0) {
					r.push(`cock`);
				} else {
					r.push(`pussy`);
				}
				r.push(`to enjoy.`);
			} else if (slave.fetish === "humiliation") {
				r.push(`${he}会为你打造一个火热的${wife}，让你赤裸着四处炫耀。`);
			} else if (slave.fetish === "buttslut") {
				r.push(`${he} 会成为完美的小肛门 ${wife}`);
				if (V.PC.dick > 0) {
					r.push(`让你的鸡巴保持温暖。`);
				} else {
					r.push(`stick things in.`);
				}
			} else if (slave.fetish === "boobs") {
				r.push(`${he}'ll make the`);
				if (slave.boobs > 800) {
					r.push(`perfect big-boobed`);
				} else {
					r.push(`perfect-boobed`);
				}
				r.push(`${wife}，让你可以把头埋进去。`);
			} else if (slave.fetish === "pregnancy") {
				r.push(`${he} 会成为完美的赤脚繁殖 ${wife}。`);
				if (V.PC.dick > 0 && canGetPregnant(slave, !fertKnown(slave))) {
					r.push(`你用勃起的阴茎戳了戳${him}，让${him}知道${he}将要经历什么。`);
				}
			} else if (slave.fetish === "dom") {
				r.push(`${he}会是最完美的强势${wife}，正好强加给${his}最亲近的朋友们。`);
			} else if (slave.fetish === "sadist") {
				r.push(`${he}会是最完美的残忍${wife}，正好强加给${his}最亲近的朋友们。`);
			} else if (slave.fetish === "masochist") {
				r.push(`${he}会成为一个不错的、被揍服的${wife}。`);
			} else {
				r.push(`${he}会成为一个好${wife}。`);
			}
		} else {
			r.push(`${he}会成为一个好${wife}。`);
		}
		if (canTalk(slave)) {
			r.push(Spoken(slave, `"${Master}。求你了，${Master}，别逼我做这个。我不想这样！"`), `${he}抽噎着，又开始哭了起来。`);
			if (slave.relationship !== 0) {
				if (slave.relationship === -1) {
					r.push(Spoken(slave, `"我每晚都需要有根新鸡巴插进来！这样我怎么可能满足？！"`));
				} else if (slave.relationship === 4) {
					r.push(Spoken(slave, `“我爱${relSlave.slaveName}！请不要把我们分开${Master}！我会做个好${girl}的，${Master}，求你了！”`));
				} else if (slave.relationship === 3) {
					r.push(Spoken(slave, `"我喜欢和 ${relSlave.slaveName} 一起玩！求你别把我们分开，${Master}！我会做个乖 ${girl} 的，${Master}，求你了！"`));
				} else if (slave.relationship > 0) {
					r.push(Spoken(slave, `“可是我喜欢和${relSlave.slaveName}待在一起！请不要把我们分开，${Master}！我会做个乖${girl}的，${Master}，求您了！”`));
				} else {
					r.push(Spoken(slave, `"${Master}，我的生活需要你，但别是这样，求你了？"`));
				}
			}
		} else if (!hasAnyArms(slave)) {
			r.push(`${He}煞费苦心地向你恳求，因为${he}不能说话，也无法用手打手语。`);
			if (slave.relationship !== 0) {
				if (slave.relationship === -1) {
					r.push(`${He} 拼命试图解释 ${he} 需要多个伴侣。`);
				} else if (slave.relationship === 4) {
					r.push(`${He} 苦苦哀求你不要把 ${him} 从 ${his} 的爱人 ${relSlave.slaveName} 身边分开。`);
				} else if (slave.relationship === 3) {
					r.push(`${He} 苦苦哀求你不要把 ${him} 从 ${his} 的恋人 ${relSlave.slaveName} 身边分开。`);
				} else if (slave.relationship > 0) {
					r.push(`${He} 苦苦哀求你不要把 ${him} 从 ${his} 的朋友 ${relSlave.slaveName} 身边分开。`);
				} else {
					r.push(`${He} 拼命恳求你不要与 ${him} 结婚，尽管 ${his} 与你有着情感联系。`);
				}
			}
		} else {
			r.push(`${He}拼命挣扎着向你哀求，随后再次崩溃。`);
			if (slave.relationship !== 0) {
				if (slave.relationship === -1) {
					r.push(`${He} 试图解释 ${he} 需要多个伴侣。`);
				} else if (slave.relationship === 4) {
					r.push(`${He}恳求你不要把${him}与${his}的爱人${relSlave.slaveName}分开。`);
				} else if (slave.relationship === 3) {
					r.push(`${He}恳求你不要把${him}与${his}的情人${relSlave.slaveName}分开。`);
				} else if (slave.relationship > 0) {
					r.push(`${He}恳求你不要把${him}与${his}的朋友${relSlave.slaveName}分开。`);
				} else {
					r.push(`${He}恳求你不要与${him}结婚，尽管${his}与你有着情感联系。`);
				}
			}
		}
		r.push(`你离开${him}，让他哭泣并思考${his}的命运。尽管${his} "好运", ${he}仍然是个奴隶，并且毫无疑问知道${his}的地位如果${him}厌倦了你，就会很容易改变。`);
		reactionType = 2;
	} else {
		r.push(`${He}对此并没有什么反应。${he}绝不想成为你的${wife}，但${he}足够顺从，知道你是负责人。你让${him}去处理${his}的事情，然后回到自己的事情上。`);
		if (slave.relationship !== 0) {
			if (slave.relationship === -1) {
				r.push(`${He} 意识到 ${he} 不会被允许如此滥交，必须学会把 ${his} 注意力集中在你身上，不禁叹了口气。`);
			} else if (slave.relationship === 4) {
				r.push(`${He} 叹了口气，意识到 ${he} 将不得不停止见 ${his} 爱人，${relSlave.slaveName}。`);
			} else if (slave.relationship === 3) {
				r.push(`${He}意识到${he}将不得不停止花那么多时间和${his}恋人在一起，叹了口气，${relSlave.slaveName}。`);
			} else if (slave.relationship > 0) {
				r.push(`${He}意识到${he}将不得不停止花那么多时间和${his}朋友在一起，叹了口气，${relSlave.slaveName}。`);
			} else {
				r.push(`内心深处，${he}曾梦想过这一刻。但如今事情真的发生了，${he}却无法摆脱后悔的感觉。`);
			}
		}
		reactionType = 3;
	}
	App.Events.addParagraph(el, r);
	r = [];

	r.push(`${capFirstChar(V.assistant.name)}向你询问婚礼事宜`);
	if (V.assistant.personality <= 0) {
		r.push(`instructions.`);
	} else {
		r.push(`instructions, ${hisA}`);
		if (V.assistant.appearance === "monstergirl") {
			r.push(`怪物${girlA}化身穿着出人意料传统的白法衣，得体地遮住了${himA}。只是${hisA}的角从头饰下探了出来。`);
		} else if (V.assistant.appearance === "shemale") {
			r.push(`扶她头像出现了，戴着一条花纹如同牧师领圈的项圈，除此之外一丝不挂，满怀期待地抚摸 ${himselfA}。`);
		} else if (V.assistant.appearance === "amazon") {
			r.push(`亚马逊人化身，身披部落萨满斗篷，手持一根缀满各式小护符和饰物的药杖。`);
		} else if (V.assistant.appearance === "businesswoman") {
			r.push(`business${womanA}头像穿着牧师领，看起来相当严厉。`);
		} else if (V.assistant.appearance === "fairy") {
			r.push(`仙子化身看起来滑稽极了，穿着一件过大而凌乱的神父长袍，还显得相当得意。`);
		} else if (V.assistant.appearance === "pregnant fairy") {
			r.push(`仙子化身看起来滑稽至极，穿着一条过大而凌乱的牧师长袍，被${hisA}怀孕的肚子绷得紧紧的，本人却一副颇为得意的样子。`);
		} else if (V.assistant.appearance === "goddess") {
			r.push(`女神的化身完全没变，因为${heA}认为${hisA}平常的形态非常适合婚礼。`);
		} else if (V.assistant.appearance === "hypergoddess") {
			r.push(`女神的化身完全没变，因为${heA}认为${hisA}平常的形态非常适合婚礼。`);
		} else if (V.assistant.appearance === "loli") {
			r.push(`${loliA} 的头像穿着牧师领，看起来出奇地成熟。不过，${heA} 更愿意成为这场婚礼中的花 ${girlA}。`);
		} else if (V.assistant.appearance === "preggololi") {
			r.push(`${loliA} 的头像穿着牧师领，看起来出奇地成熟。不过，${heA} 更愿意成为这场婚礼中的花 ${girlA}。`);
		} else if (V.assistant.appearance === "schoolgirl") {
			r.push(`school${girlA} 的形象，穿着牧师领和 ${hisA} 平常的短格子裙，看起来故意显得荒诞。`);
		} else if (V.assistant.appearance === "angel") {
			r.push(`天使般的化身身着${hisA}平时的装束，再加上一个牧师领，看起来嘛，很有天使范儿。`);
		} else if (V.assistant.appearance === "cherub") {
			r.push(`天使般的化身穿着${hisA}超大的长袍，上面还有翅膀孔和牧师领，看起来十分滑稽。`);
		} else if (V.assistant.appearance === "incubus") {
			r.push(`恶魔化身完全未变，因为 ${heA} 认为 ${hisA} 通常的形态对于婚姻来说已经非常合适，尽管 ${heA} 已经确保在婚礼上完全勃起。`);
		} else if (V.assistant.appearance === "succubus") {
			r.push(`只戴着牧师领圈的恶魔化身。${HeA}带着几件性爱器具，连同${himA}一起用来戏弄新娘和新郎。`);
		} else if (V.assistant.appearance === "imp") {
			r.push(`恶魔化身穿着${hisA}宽大得离谱的长袍，还配有翅膀孔洞和牧师领，看起来滑稽可笑。`);
		} else if (V.assistant.appearance === "witch") {
			r.push(`巫女般的化身穿着精致长袍和牧师领，看起来相当正式。`);
		} else if (V.assistant.appearance === "ERROR_1606_APPEARANCE_FILE_CORRUPT") {
			r.push(`扭动的化身完全没变，只是 ${hisA} 脖子上多了一圈球状赘肉，有点像牧师的领子。`);
		} else {
			r.push(`以白色出现的符号。`);
		}
	}
	App.Events.addParagraph(el, r);
	const planned = () => {
		if (V.weddingPlanned === 1) {
			return `a straightforward ceremony`;
		} else if (V.weddingPlanned === 2) {
			return `an orgiastic ceremony`;
		} else if (V.weddingPlanned === 3) {
			return `an impregnation ceremony`;
		}
	};

	const events = [
		new App.Events.Result(`只需将${him}改称为你的奴隶妻子`, designate),
		new App.Events.Result(`让你的助手把${him}嫁给你`, marryNow),
	];
	events.push(new App.Events.Result(null, null, `邀请显要市民参加婚礼：`));
	if (V.cash > 10000) {
		if (V.weddingPlanned === 0 || V.weddingPlanned === 1) {
			events.push(new App.Events.Result(`Straightforward ceremony`, straightforward, `这将花费 ${cashFormat(10000)}`));
		} else {
			events.push(new App.Events.Result(null, null, `你已经在招待 ${planned()}，无法举办一场普通的仪式`));
		}
		if (slave.vagina !== 0 && slave.anus !== 0) {
			if (V.weddingPlanned === 0 || V.weddingPlanned === 2) {
				events.push(new App.Events.Result(`Orgiastic ceremony`, orgiastic, `这将让该奴隶与极大量市民发生性关系，并花费${cashFormat(10000)}`));
			} else {
				events.push(new App.Events.Result(null, null, `你已经在招待 ${planned()}，无法举办狂欢仪式`));
			}
		}
		if (isFertile(slave, !fertKnown(slave)) && !isMenstruating(slave) && V.PC.dick !== 0) {
			if (V.weddingPlanned === 0 || V.weddingPlanned === 3) {
				events.push(new App.Events.Result(`Impregnation ceremony`, impregnation, `这将涉及你让奴隶受孕，并花费 ${cashFormat(10000)}`));
			} else {
				events.push(new App.Events.Result(null, null, `你已经在招待 ${planned()}，无法举办受孕仪式`));
			}
		}
	} else {
		events.push(new App.Events.Result(null, null, `你办不起一场隆重的仪式`));
	}
	App.Events.addResponses(el, events);
	return el;

	function designate() {
		let r = [];
		const el = new DocumentFragment();
		r.push(`你命令${V.assistant.name}直接将${slave.slaveName}重新指定为你的奴隶${wife}。`);
		if (V.assistant.personality <= 0) {
			r.push(`"奴隶已重新指定，"它立即回应。事情就这样办妥了。`);
		} else {
			if (V.assistant.appearance === "monstergirl") {
				r.push(`${HisA} 的化身捏了捏 ${hisA} 的手指，甩开 ${hisA} 的 surplice，露出 ${hisA} 的触手头发、苍白的皮肤和阴茎。`);
			} else if (V.assistant.appearance === "shemale") {
				r.push(`${HisA} 的虚拟形象捏了捏 ${hisA} 的手指，并开始更加用力地自慰。`);
			} else if (V.assistant.appearance === "amazon") {
				r.push(`${HisA} 的头像晃了晃 ${hisA} 的药棒。`);
			} else if (V.assistant.appearance === "businesswoman") {
				r.push(`${HisA}的化身啪地弹响${hisA}的手指。`);
			} else if (V.assistant.appearance.includes("fairy")) {
				r.push(`${HisA} 化身拍了两下 ${hisA} 的双手，对缺乏庆祝显得有点失望。`);
			} else if (V.assistant.appearance.includes("goddess")) {
				r.push(`${HisA}的头像做出复杂的手势，神情安详幸福。`);
			} else if (V.assistant.appearance.includes("loli")) {
				r.push(`${HisA}的头像将${hisA}双手合拢。`);
			} else if (V.assistant.appearance === "schoolgirl") {
				r.push(`${HisA}化身捻响${hisA}的手指，轻盈地转了个圈。`);
			} else if (V.assistant.appearance === "angel") {
				r.push(`${HisA}的头像展开${hisA}翅膀和手臂，发出一道闪光。`);
			} else if (V.assistant.appearance === "cherub") {
				r.push(`${HisA} 的化身把 ${hisA} 的双手合在一起，释放出一阵光芒。`);
			} else if (V.assistant.appearance === "incubus") {
				r.push(`${HisA} 的化身轻弹 ${hisA} 阴茎的尖端，并将 ${hisA} 的精液吹向你们两人。`);
			} else if (V.assistant.appearance === "succubus") {
				r.push(`${HisA}的虚拟形象开始疯狂地自慰，并肮脏地高潮。`);
			} else if (V.assistant.appearance === "imp") {
				r.push(`${HisA} 的化身把 ${hisA} 的双手合在一起，释放出一阵黑暗。`);
			} else if (V.assistant.appearance === "witch") {
				r.push(`${HisA} avatar pulls out ${hisA} 法术书，并试图施放一个将你们两人束缚在一起的法术; ${heA} 设法在周围召唤出一个大圆环 ${himselfA}, pinning ${hisA} arms to ${hisA} sides.`);
			} else if (V.assistant.appearance === "ERROR_1606_APPEARANCE_FILE_CORRUPT") {
				r.push(`${HisA}的头像裂开，露出许多触手，并将它们彼此缠绕。`);
			} else {
				r.push(`${HisA} symbol flashes.`);
			}
			r.push(`"Done," ${heA} says.`);
		}
		if (slave.relationship > 0) {
			slave.relationshipTarget = 0;
			relSlave.relationship = 0;
			relSlave.relationshipTarget = 0;
		}
		if (slave.devotion+slave.trust >= 175) {
			if (slave.relationship > 0) {
				r.push(`${him} 和 ${his} ex 都对他们的关系不得不结束感到 <span class="devotion dec">失望</span>，并 <span class="trust dec">担心</span> 双方的未来。`);
				if (slave.relationship === 4) {
					relSlave.devotion -= 5;
					relSlave.trust -= 5;
				} else if (slave.relationship === 3) {
					relSlave.devotion -= 3;
					relSlave.trust -= 3;
				} else {
					relSlave.devotion -= 1;
					relSlave.trust -= 1;
				}
			}
		} else if (slave.devotion < -20) {
			if (slave.relationship === -1) {
				r.push(`${He} <span class="devotion dec"> ex 厌恶 </span>必须${he} 由你独自承担，<span class="trust dec">害怕</span> 如果 ${he} 背离了会有什么后果。`);
				slave.devotion -= 40;
				slave.trust -= 40;
			} else if (slave.relationship === 4) {
				r.push(`${him}和${his}的前任都<span class="devotion dec">resent</span>他们的关系必须结束，并<span class="trust dec">恐惧</span>彼此的未来。`);
				relSlave.devotion -= 40;
				relSlave.trust -= 40;
				slave.devotion -= 40;
				slave.trust -= 40;
			} else if (slave.relationship === 3) {
				r.push(`${him}和${his}的前任都<span class="devotion dec">resent</span>他们的关系必须结束，并<span class="trust dec">恐惧</span>彼此的未来。`);
				relSlave.devotion -= 30;
				relSlave.trust -= 30;
				slave.devotion -= 30;
				slave.trust -= 30;
			} else if (slave.relationship > 0) {
				r.push(`${him}和${his}的前任都<span class="devotion dec">resent</span>他们的关系必须结束，并<span class="trust dec">恐惧</span>彼此的未来。`);
				relSlave.devotion -= 20;
				relSlave.trust -= 20;
				slave.devotion -= 20;
				slave.trust -= 20;
			}
		} else {
			if (slave.relationship === -1) {
				r.push(`${He} <span class="devotion dec">不喜欢</span>，因为${he}必须只属于你，而<span class="trust dec">担心</span>如果${he}偏离了会发生什么。`);
				slave.devotion -= 10;
				slave.trust -= 10;
			} else if (slave.relationship === 4) {
				r.push(`${him}和${his}的前任都<span class="devotion dec">resent</span>他们的关系必须结束，并<span class="trust dec">担心</span>彼此的未来。`);
				relSlave.devotion -= 20;
				relSlave.trust -= 20;
				slave.devotion -= 20;
				slave.trust -= 20;
			} else if (slave.relationship === 3) {
				r.push(`${him} 和 ${his} 都是 <span class="devotion dec">感到悲伤</span>，因为他们的关系不得不结束，并且 <span class="trust dec">担心</span> 彼此的未来。`);
				relSlave.devotion -= 10;
				relSlave.trust -= 10;
				slave.devotion -= 10;
				slave.trust -= 10;
			} else if (slave.relationship > 0) {
				r.push(`${him} 和 ${his} 都是 <span class="devotion dec">感到失望</span>，因为他们的关系不得不结束，并且 <span class="trust dec">担心</span> 彼此。`);
				relSlave.devotion -= 5;
				relSlave.trust -= 5;
				slave.devotion -= 5;
				slave.trust -= 5;
			}
		}
		slave.relationship = -3;
		App.Events.addParagraph(el, r);
		if (V.PC.slaveSurname && slave.slaveSurname !== V.PC.slaveSurname) {
			App.Events.addResponses(el, [new App.Events.Result(`将你的姓氏给${him}`, () => {
				const el = new DocumentFragment();
				const r = [];
				slave.slaveSurname = V.PC.slaveSurname;
				const hears = canHear(slave) ? "hears" : "understands";
				r.push(`你还命令 ${V.assistant.name} 给你的新奴隶妻子改名为 ${slave.slaveName} ${slave.slaveSurname}。`);
				if (slave.fetish === Fetish.MINDBROKEN) {
					r.push(`新任的 ${slave.slaveSurname} 夫人当然${hears}此事，并毫无反应。像许多事情一样，名字对${him}来说如今已毫无意义。`);
				} else if (slave.devotion+slave.trust >= 175) {
					r.push(`新任的 Mrs. ${slave.slaveSurname} ${hears} 这当然会再次崩溃。被粗暴地重新指定为你的奴隶 ${wife} 的经历如此荒芜，以至于 ${he} 不确定那是否真实，而听到 ${he} 要采用你的姓氏 <span class="trust inc"> 让 ${him}</span> 确信那是真的。更不用说，${he} 可能是个 ${SlaveTitle(slave)}，但 ${he} 仍然是个 ${girl}，听到 ${he} 不会得到一场体面的婚礼确实让 ${him} 感到失望，但这一切都弥补了。你可能并不太擅长表达，但 <span class="devotion inc">${he} 是你的妻子，</span> 而这才是对 ${him} 来说最重要的事情。`);
					slave.devotion += 5;
					slave.trust += 5;
				} else if (slave.devotion < -20 && slave.trust > 20) {
					r.push(`新任的 Mrs. ${slave.slaveSurname} ${hears} 当然对此表示不满，并大声嗤笑。<span class="devotion dec">${He} 会记住 ${his} 的名字，即使你试图将它夺走。</span> ${He} 无法掩饰 <span class="devotion dec">${his} 的恼怒</span>，你竟然连一场盛大的婚礼都负担不起。`);
					slave.devotion -= 10;
				} else if (slave.devotion < -20) {
					r.push(`The new Mrs. ${slave.slaveSurname} ${hears} this, of course, and breaks down again. Not only have you taken ${his} hand, but now also ${his} name; <span class="devotion inc">${he}'s yours now,</span> nothing ${he} thinks can change that.`);
					slave.devotion += 5;
				} else {
					r.push(`新任的 Mrs. ${slave.slaveSurname} ${hears} 这当然表示接受，并点头认可。将你的姓氏托付给她，<span class="trust inc">reassures ${him}</span>，这说明 ${he} 对你来说一定意义非凡，尽管 ${he} 有点 <span class="devotion dec">little disappointed</span>，因为没有婚礼。`);
					slave.devotion--;
					slave.trust += 5;
				}
				App.Events.addParagraph(el, r);
				return el;
			})]);
		}

		return el;
	}

	function marryNow() {
		let r = [];
		const el = new DocumentFragment();
		r.push(`你命令${slave.slaveName}去换上新娘情趣内衣。`);
		if (reactionType === 0) {
			if (canWalk(slave) || (canMove(slave) && slave.rules.mobility === "permissive")) {
				r.push(`${He} 匆匆离开，仍在哭泣。当${he}回来时，${he}穿着`);
			} else {
				r.push(`${He} 被扶了出来，仍在哭泣。当${he}被送回来时，${he}穿着`);
			}
		} else if (reactionType === 1) {
			r.push(`${He}得到了帮助，完全不知道${his}即将到来的婚姻。当${he}被送回时，${he}穿着`);
		} else if (reactionType === 2) {
			if (canWalk(slave) || (canMove(slave) && slave.rules.mobility === "permissive")) {
				r.push(`${He} 拖着步子走开，仍在抽泣。当${he}回来时，${he}穿着`);
			} else {
				r.push(`${He}被人搀扶着出去了，仍在抽泣。当${he}被送回来时，${he}穿着`);
			}
		} else {
			if (canWalk(slave) || (canMove(slave) && slave.rules.mobility === "permissive")) {
				r.push(`${He} 匆匆离开去执行你的命令。当${he}回来时，${he}正穿着`);
			} else {
				r.push(`${He}在帮助下穿好了衣服。当${he}被送回来时，${he}穿着`);
			}
		}
		if (slave.vagina === 0) {
			r.push(`白色的，因为 ${he} 还是处女。`);
		} else if (slave.pregKnown === 1) {
			r.push(`浅粉色，因为 ${he} 怀孕了。`);
		} else if (slave.vagina < 0 && slave.anus === 0) {
			r.push(`白色，因为 ${he} 是处男。`);
		} else if (slave.vagina < 0 && slave.boobs > 500) {
			r.push(`电光蓝，因为${he}是人妖。`);
		} else if (slave.vagina < 0) {
			r.push(`淡蓝色，因为${he}是个娘娘腔奴隶。`);
		} else if (slave.dick > 0) {
			r.push(`亮粉色，因为 ${he} 是扶她奴隶。`);
		} else {
			r.push(`浅粉色，因为${he}是个经验丰富的性奴隶。`);
		}
		r.push(`一层薄纱遮住${his}的头部和肩膀。`);
		if (slave.boobs > 4000) {
			r.push(`在这么短的时间内，没有为 ${his} 这么大的胸部准备婚纱内衣，所以 ${he} 是光着上身的。这并不是什么悲剧。`);
		} else if (slave.boobs > 1200) {
			r.push(`${His} 薄纱婚纱文胸仅仅勉强束缚着 ${his} 巨大的胸部，露出 ${his} 花纹的顶部。`);
		} else if (slave.boobs > 400) {
			r.push(`${His} 蕾丝婚纱胸罩衬托出 ${his} 漂亮的乳房。`);
		} else {
			r.push(`${His}蕾丝新娘胸罩衬托出${his}漂亮的胸部。`);
		}
		if (slave.bellyPreg >= 600000) {
			r.push(`${His} 宽广而蠕动的孕肚让 ${his} 的新娘礼服显得格外淫靡。`);
		} else if (slave.bellyPreg >= 1500) {
			r.push(`${His}${belly}怀孕的肚子从${his}婚纱前面凸出来。`);
		} else if (slave.bellyImplant >= 1500) {
			r.push(`${His} ${belly} ${slave.bellyImplant}cc 腹部植入物从 ${his} 婚礼礼服的前面 ${his} 中间突出来。`);
		} else if (slave.bellyFluid >= 10000) {
			r.push(`${His} 极度膨胀、装满 ${slave.inflationType} 的肚子从 ${his} 婚纱前凸出。`);
		} else if (slave.bellyFluid >= 5000) {
			r.push(`${His}因塞满${slave.inflationType}而鼓胀的肚子从${his}新娘礼服的正面凸出来。`);
		} else if (slave.bellyFluid >= 1500) {
			r.push(`${His} 膨胀的 ${slave.inflationType} 肚子从 ${his} 婚纱前方凸了出来。`);
		}
		if (slave.chastityPenis === 1) {
			r.push(`${His} 奴隶的阴茎被贞操笼遮住。`);
		} else if (canAchieveErection(slave)) {
			if (slave.dick > 4 && slave.belly >= 5000) {
				r.push(`${He} 的巨大阴茎非常挺立，${his} 那条蕾丝丁字裤仅仅勉强地将 ${his} 阴茎痛苦地压在 ${his} ${belly} 的底部`);
				if (slave.bellyPreg >= 3000) {
					r.push(`pregnant`);
				}
				r.push(`腹部。`);
			} else if (slave.dick > 4) {
				r.push(`${He} 的阴茎极度勃起， ${his} 的蕾丝内裤仅仅是为了让 ${his} 的阴茎沿着 ${his} 的腹部保持直立。`);
			} else {
				r.push(`${His} 的勃起让 ${his} 蕾丝内裤的前面鼓起。`);
			}
		} else if (slave.dick > 0) {
			if (slave.dick > 10) {
				r.push(`${His}巨大的柔软阴茎被允许自由下垂，因为没有任何丁字裤能容纳它`);
			} else if (slave.dick > 4) {
				r.push(`${His} 大而柔软的阴茎形成了一团淫秽的肉块，塞进了 ${his} 那条蕾丝衬裙里。`);
			} else {
				r.push(`${His}的蕾丝丁字裤完美遮住了${his}柔软的阴茎。`);
			}
		} else {
			if (slave.clit > 1) {
				r.push(`${His}巨大的阴蒂非常坚硬，让${him}感到不舒服，而${his}的蕾丝丁字裤则刺激着它。`);
			} else {
				r.push(`${His}的蕾丝丁字裤前面开始显得有些湿了。`);
			}
		}
		r.push(`${capFirstChar(V.assistant.name)}在一场为奴隶和主人改制的简短仪式中把${him}嫁给了你。你放上一枚`);
		if (hasAnyArms(slave)) {
			r.push(`${his}手指上朴素的钢戒指；`);
		} else {
			r.push(`用简单的钢环套在${his}脖子上的链条；`);
		}
		r.push(`${he} 没有回应，因为这场婚姻并不约束你。`);
		if (V.assistant.personality <= 0) {
			r.push(`"婚姻协议现在要求你`);
			if (V.PC.dick !== 0) {
				r.push(`fellate`);
				if (V.PC.vagina !== -1) {
					r.push(`and`);
				}
			}
			if (V.PC.vagina !== -1) {
				r.push(`perform cunnilingus on`);
			}
			r.push(`那个 ${groom}，${V.assistant.name} 命令 ${him}，以及 ${he}`);
			if (reactionType === 0) {
				r.push(`只有当你把${his}的头按向你的胯部时才会开始。`);
			} else if (reactionType === 1) {
				r.push(`eagerly complies.`);
			} else if (reactionType === 2) {
				r.push(`reluctantly obeys.`);
			} else {
				r.push(`hurries to obey.`);
			}
		} else {
			const suckMy = () => {
				if (V.PC.dick !== 0) {
					r.push(`吸吮 ${groom} 的阴茎${(V.PC.vagina !== -1) ? ` and eat ${hisP} pussy` : ``}."`);
				} else {
					r.push(`吃掉${groom}的阴部。"`);
				}
			};
			const genericCompliance = () => {
				r.push(`The slave`);
				if (reactionType === 0) {
					r.push(`只有当你把${his}的头按向你的胯部时才会开始。`);
				} else if (reactionType === 1) {
					r.push(`eagerly complies.`);
				} else if (reactionType === 2) {
					r.push(`reluctantly obeys.`);
				} else {
					r.push(`hurries to obey.`);
				}
			};

			if (V.assistant.appearance === "monstergirl") {
				r.push(`"为了圣化这个仪式，" ${V.assistant.name} 总结道，"${slave.slaveName}，你现在将`);
				suckMy();
				genericCompliance();
				r.push(`看到这一幕很满意，${V.assistant.name}的化身开始玩弄${hisA}的鸡巴。`);
			} else if (V.assistant.appearance === "shemale") {
				r.push(`"为了开始这场婚姻，"${V.assistant.name}总结道，"${slave.slaveName}，你现在将`);
				suckMy();
				genericCompliance();
				r.push(`看到这一幕很满意，${V.assistant.name}的化身开始自慰。`);
			} else if (V.assistant.appearance === "amazon") {
				r.push(`"为了完成这个仪式，" ${V.assistant.name} 总结道，"${slave.slaveName}，你现在将`);
				suckMy();
				genericCompliance();
				r.push(`看到这一幕很满意，${V.assistant.name}的化身开始自慰。`);
			} else if (V.assistant.appearance === "businesswoman") {
				r.push(`"为了圣化这桩婚姻，" ${V.assistant.name} 总结道，"${slave.slaveName}，你现在将`);
				if (V.PC.dick !== 0) {
					r.push(`fellate`);
				} else {
					r.push(`perform cunnilingus on`);
				}
				r.push(`${groom}。”那奴隶`);
				if (reactionType === 0) {
					r.push(`只有当你把${his}的头按向你的胯部时才会开始。`);
				} else if (reactionType === 1) {
					r.push(`eagerly complies.`);
				} else if (reactionType === 2) {
					r.push(`reluctantly obeys.`);
				} else {
					r.push(`hurries to obey.`);
				}
				r.push(`看到这一幕，${V.assistant.name}的化身很满意，脸红得厉害，悄悄把手伸进${hisA}的套装裙下。`);
			} else if (V.assistant.appearance === "fairy") {
				r.push(`"为了敲定这笔交易，"${V.assistant.name} 总结道，"${slave.slaveName}，你得喝下 ${groom} 的`);
				if (V.PC.dick !== 0) {
					r.push(`精液${(V.PC.vagina !== -1) ? ` and pussy juices` : ``}."`);
				} else {
					r.push(`pussy juices."`);
				}
				genericCompliance();
				r.push(`看到这一幕，${V.assistant.name}的化身在空中展开${hisA}的双腿，通过${hisA}半旧的长袍急切地自慰。`);
			} else if (V.assistant.appearance === "pregnant fairy") {
				r.push(`"为了敲定这笔交易，"${V.assistant.name} 总结道，"${slave.slaveName}，你得喝下 ${groom} 的`);
				if (V.PC.dick !== 0) {
					if (V.PC.vagina !== -1) {
						r.push(`精液和阴道分泌物。"`);
					} else {
						r.push(`semen."`);
					}
				} else {
					r.push(`pussy juices."`);
				}
				genericCompliance();
				r.push(`被眼前的景象所取悦，${V.assistant.name} 怀孕的化身在仍然悬浮在空中时蜷缩起来，并急切地在 ${hisA} 的大肚子周围手淫。`);
			} else if (V.assistant.appearance === "goddess") {
				r.push(`"为了圆满这桩婚姻，" ${V.assistant.name} 总结道，"${slave.slaveName}，你现在必须`);
				if (V.PC.dick !== 0) {
					r.push(`喝下${groom}的精液。"`);
				} else {
					r.push(`喝下${groom}的女性汁液。"`);
				}
				genericCompliance();
				r.push(`${V.assistant.name}的头像赞许地注视着，怀抱着${hisA}那永久性的孕肚。`);
			} else if (V.assistant.appearance === "hypergoddess") {
				r.push(`"为了圆满这桩婚姻，" ${V.assistant.name} 总结道，"${slave.slaveName}，你现在必须`);
				if (V.PC.dick !== 0) {
					r.push(`喝下${groom}的精液。"`);
				} else {
					r.push(`喝下${groom}的女性汁液。"`);
				}
				genericCompliance();
				r.push(`${V.assistant.name}的化身赞许地看着，托着${hisA}巨大而永不消退的孕肚。`);
			} else if (V.assistant.appearance === "loli") {
				r.push(`"为了圆满这桩婚姻，" ${V.assistant.name} 总结道，"${slave.slaveName}，你现在应该`);
				if (V.PC.dick !== 0) {
					r.push(`吸吮 ${groom} 的阴茎${(V.PC.vagina !== -1) ? ` and lick ${hisP} cunny` : ``}."`);
				} else {
					r.push(`舔${groom}的阴部。"`);
				}
				genericCompliance();
				r.push(`${V.assistant.name}的化身偷偷把手伸进${hisA}的裙子，脸涨得通红。`);
			} else if (V.assistant.appearance === "preggololi") {
				r.push(`"为了圆满这桩婚姻，" ${V.assistant.name} 总结道，"${slave.slaveName}，你现在应该`);
				if (V.PC.dick !== 0) {
					r.push(`吮吸 ${groom} 的可爱阴茎${(V.PC.vagina !== -1) ? ` and eat out ${hisP} cunt` : ``}."`);
				} else {
					r.push(`舔 ${groom} 的 cunt。`);
				}
				genericCompliance();
				r.push(`${V.assistant.name}的化身试图把手偷偷伸进${hisA}的裙子，但被${hisA}的肚子挡住了。${HeA}反而公开地通过${hisA}的裙子前部抚摸${hisA}的裆部，脸红得厉害。`);
			} else if (V.assistant.appearance === "schoolgirl") {
				r.push(`"为了让这场婚姻正式开始，"${V.assistant.name} 总结道，"${slave.slaveName}，规矩说你现在应该`);
				suckMy();
				genericCompliance();
				r.push(`看到这一幕很满意，${V.assistant.name}的化身开始自慰。`);
			} else if (V.assistant.appearance === "angel") {
				r.push(`"要完成婚姻，"${V.assistant.name}总结道，"${slave.slaveName}，你现在必须和${PlayerName()}一起进卧室，完成这桩婚姻。" 奴隶`);
				if (reactionType === 0) {
					r.push(`stares blankly.`);
				} else {
					r.push(`looks confused.`);
				}
				r.push(`“婚礼结束后，就是时候了。”${V.assistant.name}说道，一想到这个就窘迫地遮住了${hisA}的脸。`);
			} else if (V.assistant.appearance === "cherub") {
				r.push(`"为了圆满这段婚姻，"${V.assistant.name}总结道，"${slave.slaveName}，你应该"`);
				if (V.PC.dick !== 0) {
					r.push(`吸吮 ${groom} 的阴茎${(V.PC.vagina !== -1) ? ` and lick ${hisP} pussy` : ``},`);
				} else {
					r.push(`舔 ${groom} 的阴部，`);
				}
				r.push(`当然，是在${PlayerName()}卧室的私密处。"${V.assistant.name}一想到这，就把${hisA}脸埋进${hisA}双手里。`);
			} else if (V.assistant.appearance === "incubus") {
				r.push(`"为了开始这场婚姻，"${V.assistant.name}总结道，"${slave.slaveName}，你现在将`);
				suckMy();
				genericCompliance();
				r.push(`享受着眼前的景象，${V.assistant.name} 的化身开始狂乱地撸动自己的肉棒。`);
			} else if (V.assistant.appearance === "succubus") {
				r.push(`"为了开始这场婚姻，"${V.assistant.name}总结道，"${slave.slaveName}，你现在将`);
				suckMy();
				genericCompliance();
				r.push(`被眼前的景象所取悦，${V.assistant.name} 的化身拿出一个大大的 dildo，开始往 ${hisA} 自己的 pussy 里猛插。`);
			} else if (V.assistant.appearance === "imp") {
				r.push(`"为了开始这场婚姻，"${V.assistant.name}总结道，"${slave.slaveName}，你现在将`);
				suckMy();
				genericCompliance();
				r.push(`对眼前的景象感到满意，${V.assistant.name}的化身提起${hisA}的长袍，用力擦拭${hisA}的阴部。`);
			} else if (V.assistant.appearance === "witch") {
				r.push(`"为了开始这场婚姻，"${V.assistant.name}总结道，"${slave.slaveName}，你现在将`);
				suckMy();
				genericCompliance();
				r.push(`${V.assistant.name}的头像看到这一幕开始局促不安，事先召唤了一个振动器，却不小心把它连接到了你的快感上。`);
			} else if (V.assistant.appearance === "ERROR_1606_APPEARANCE_FILE_CORRUPT") {
				r.push(`"为了开始这场婚姻，"${V.assistant.name}总结道，"${slave.slaveName}，你现在将`);
				suckMy();
				genericCompliance();
				r.push(`${V.assistant.name}的化身开始膨胀，将所有获得的质量汇聚到腹部。它那孕育着的身躯从中间纵向裂开，一团新的肉块落到地上，迅速生长并重塑成与你一模一样的形象。与此同时，原本的化身扭曲成${slave.slaveName}的模样。${V.assistant.name}的两个化身开始完美地模仿你和${slave.slaveName}的动作。`);
			} else {
				r.push(`"为了让这场婚姻正式开始，"${V.assistant.name} 总结道，"${slave.slaveName}，规矩说你现在应该`);
				suckMy();
				genericCompliance();
				r.push(`由于只有一枚符号能表达${hisA}的赞许，${V.assistant.name}只得通过转动这枚符号，并让它随着你新奴隶妻子的动作节奏发光来满足${himselfA}。`);
			}
			r.push(`"完成了，"${heA}在你高潮时说道。"享受你的`);
			if (slave.fetishKnown === 1 && slave.fetishStrength > 60) {
				if (slave.fetish === Fetish.SUBMISSIVE) {
					r.push(`submissive slave ${wife}!"`);
				} else if (slave.fetish === "cumslut") {
					r.push(`奴隶${wife}的嘴！"`);
				} else if (slave.fetish === "humiliation") {
					r.push(`exhibitionist slave ${wife}!"`);
				} else if (slave.fetish === "buttslut") {
					r.push(`奴隶${wife}的屁眼！"`);
				} else if (slave.fetish === "boobs") {
					r.push(`奴隶 ${wife} 的乳房!"`);
				} else if (slave.fetish === "pregnancy") {
					r.push(`breeder ${wife}!"`);
				} else if (slave.fetish === "dom") {
					r.push(`奴隶${wife}的攻击性！"`);
				} else if (slave.fetish === "sadist") {
					r.push(`奴隶 ${wife} 的施虐倾向！"`);
				} else if (slave.fetish === "masochist") {
					r.push(`奴隶${wife}的疼痛！"`);
				} else {
					r.push(`slave ${wife}!"`);
				}
			} else {
				r.push(`slave ${wife}!"`);
			}
		}
		if (slave.relationship > 0) {
			slave.relationshipTarget = 0;
			relSlave.relationship = 0;
			relSlave.relationshipTarget = 0;
		}
		if (slave.devotion+slave.trust >= 175) {
			if (slave.relationship > 0) {
				r.push(`${His}的前任<span class="devotion dec">感到</span>失望<span class="trust dec">，因为他们的关系不得不结束，</span>还为${his2}的爱情未来感到担忧。`);
				if (slave.relationship === 4) {
					relSlave.devotion -= 5;
					relSlave.trust -= 5;
				} else if (slave.relationship === 3) {
					relSlave.devotion -= 3;
					relSlave.trust -= 3;
				} else {
					relSlave.devotion -= 1;
					relSlave.trust -= 1;
				}
			}
		} else if (slave.devotion < -20) {
			if (slave.relationship === -1) {
				r.push(`${He} <span class="devotion dec"> ex 厌恶 </span>必须${he} 由你独自承担，<span class="trust dec">害怕</span> 如果 ${he} 背离了会有什么后果。`);
				slave.devotion -= 40;
				slave.trust -= 40;
			} else if (slave.relationship === 4) {
				r.push(`${him}和${his}的前任都<span class="devotion dec">resent</span>他们的关系必须结束，并<span class="trust dec">恐惧</span>彼此的未来。`);
				relSlave.devotion -= 40;
				relSlave.trust -= 40;
				slave.devotion -= 40;
				slave.trust -= 40;
			} else if (slave.relationship === 3) {
				r.push(`${him}和${his}的前任都<span class="devotion dec">resent</span>他们的关系必须结束，并<span class="trust dec">恐惧</span>彼此的未来。`);
				relSlave.devotion -= 30;
				relSlave.trust -= 30;
				slave.devotion -= 30;
				slave.trust -= 30;
			} else if (slave.relationship > 0) {
				r.push(`${him}和${his}的前任都<span class="devotion dec">resent</span>他们的关系必须结束，并<span class="trust dec">恐惧</span>彼此的未来。`);
				relSlave.devotion -= 20;
				relSlave.trust -= 20;
				slave.devotion -= 20;
				slave.trust -= 20;
			}
		} else {
			if (slave.relationship === -1) {
				r.push(`${He} <span class="devotion dec">不喜欢</span>，因为${he}必须只属于你，而<span class="trust dec">担心</span>如果${he}偏离了会发生什么。`);
				slave.devotion -= 10;
				slave.trust -= 10;
			} else if (slave.relationship === 4) {
				r.push(`${him}和${his}的前任都<span class="devotion dec">resent</span>他们的关系必须结束，并<span class="trust dec">担心</span>彼此的未来。`);
				relSlave.devotion -= 20;
				relSlave.trust -= 20;
				slave.devotion -= 20;
				slave.trust -= 20;
			} else if (slave.relationship === 3) {
				r.push(`${him} 和 ${his} 都是 <span class="devotion dec">感到悲伤</span>，因为他们的关系不得不结束，并且 <span class="trust dec">担心</span> 彼此的未来。`);
				relSlave.devotion -= 10;
				relSlave.trust -= 10;
				slave.devotion -= 10;
				slave.trust -= 10;
			} else if (slave.relationship > 0) {
				r.push(`${him} 和 ${his} 都是 <span class="devotion dec">感到失望</span>，因为他们的关系不得不结束，并且 <span class="trust dec">担心</span> 彼此。`);
				relSlave.devotion -= 5;
				relSlave.trust -= 5;
				slave.devotion -= 5;
				slave.trust -= 5;
			}
		}
		slave.relationship = -3;
		App.Events.addParagraph(el, r);
		if (V.PC.slaveSurname && slave.slaveSurname !== V.PC.slaveSurname) {
			App.Events.addResponses(el, [new App.Events.Result(`将你的姓氏给${him}`, () => {
				const el = new DocumentFragment();
				const r = [];
				slave.slaveSurname = V.PC.slaveSurname;
				r.push(`你还命令 ${V.assistant.name} 给你的新奴隶妻子改名为 ${slave.slaveName} ${slave.slaveSurname}。`);
				if (slave.fetish === Fetish.MINDBROKEN) {
					r.push(`在你分心之前，你告诉你可爱的新${wife}，${he}现在要被称为${slave.slaveName} ${slave.slaveSurname}。你不确定这话是否被听进去了。`);
				} else if (slave.devotion+slave.trust >= 175) {
					r.push(`在你被分散注意力之前，你告诉你的可爱的新人${wife}，${he}现在将被称为${slave.slaveName} ${slave.slaveSurname}。说这是个低估了的惊喜，${he}显然非常高兴。${He}是个好${SlaveTitle(slave)}，但即使${he}也必须保留一点怀疑，即主人和财产之间的婚姻是否真的值得很多。这个<span class="trust inc">向${him}</span>保证，它确实值得。${His}这个特殊的日子可能和${he}曾经想象的不太一样，但${he}显然认为，考虑到所有因素，这已经<span class="devotion inc">非常不错</span>。`);
					if (canTalk(slave)) {
						r.push(
							Spoken(slave, `"${slave.slaveName} ${V.PC.slaveSurname},"`),
							`${he}偶尔微笑着向${himself}低语。`
						);
					}
					slave.devotion += 5;
					slave.trust += 5;
				} else if (slave.devotion < -20 && slave.trust > 20) {
					r.push(`在你分心之前，你告诉你的可爱的新${wife}，${he}现在要被称为${slave.slaveName} ${slave.slaveSurname}。<span class="devotion dec">${He}会记住${his}的名字，即使你试图把它夺走。</span>`);
					if (canTalk(slave)) {
						r.push(
							Spoken(slave, `"${slave.slaveName} ${V.PC.slaveSurname},"`),
							`${he}偶尔会向${himself}低声嘟囔；${he}说这话时的语气里带着明显的厌恶。`
						);
					}
					slave.devotion -= 10;
				} else if (slave.devotion < -20) {
					r.push(`在你分心之前，你告诉你那颤抖的新 ${wife} that ${he}'s now to be known as ${slave.slaveName} ${slave.slaveSurname}. ${He} nods in terror. Not only have you taken ${his} hand, but now also ${his} name; <span class="hotpink">${he}'s yours now,</span> nothing ${he} thinks can change that.`);
					if (canTalk(slave)) {
						r.push(
							Spoken(slave, `"${slave.slaveName} ${V.PC.slaveSurname},"`),
							`${he}偶尔对${himself}低语，${his}的声音颤抖着，因为${he}正努力忍住眼泪。`
						);
					}
					slave.devotion += 5;
				} else {
					r.push(`在你分心之前，你告诉你的可爱的新${wife}，${he}现在要被称为${slave.slaveName} ${slave.slaveSurname}。${He}点头接受。${He}是个不错的${SlaveTitle(slave)}，但${he}对主人和一块财产之间的婚姻是否真的有价值表示怀疑。那没关系，<span class="trust inc">对${him}来说是有价值的。</span>`);
					if (canTalk(slave)) {
						r.push(
							Spoken(slave, `"${slave.slaveName} ${V.PC.slaveSurname},"`),
							`${he}偶尔对${himself}低语${(canHear(slave)) ? ", listening to how it sounds" : ""}。`
						);
					}
					slave.trust += 5;
				}
				App.Events.addParagraph(el, r);
				return el;
			})]);
		}
		return el;
	}

	function straightforward() {
		V.weddingPlanned = 1;
		V.marrying.push(slave.ID);
		cashX(-10000, "event", slave);
		return `你命令 ${V.assistant.name} 邀请值得邀请的公民参加一场简单的仪式，见证一名奴隶嫁给奴隶主，并做好安排。婚礼将在接下来的一周内举行。`;
	}

	function orgiastic() {
		V.weddingPlanned = 2;
		V.marrying.push(slave.ID);
		cashX(-10000, "event", slave);
		return `你命令${V.assistant.name}邀请应得奖赏的公民参加一场为奴隶嫁给奴隶主而举行的狂欢仪式，并做好安排。婚宴狂欢将在接下来的一周内举行。`;
	}

	function impregnation() {
		V.weddingPlanned = 3;
		V.marrying.push(slave.ID);
		cashX(-10000, "event", slave);
		return `你命令 ${V.assistant.name} 邀请值得邀请的公民参加一场仪式，见证一名有生育能力的奴隶嫁给奴隶主，并做好安排。婚礼将在接下来的一周内举行。`;
	}
};
