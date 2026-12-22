/* eslint-disable no-unused-vars */
// cspell:ignore anyth

/**
 * @type {Array<{ prereqs: Array<actorPredicate>, getGreeting: (s: FC.SlaveState) => string }>}
 */
// Alternate Greetings are drawn from existing FC Events with minimal adaptations, dropping response options in favor of LLM RP
// This aligns AltGreetings lore with existing FC Lore.
// Prerequisites are likewise drawn from their FC Events, so that AltGreetings will only be exported if they match slave descriptions, e.g. badDream only applies to low trust slaves
// Prerequisites have been pared back to be more broadly applicable, e.g. slave assignment prerequisites dropped for lazyEvening, "need" from desperatelyHorny
// Idea here is that bias should be to export the AltGreeting if it makes sense for base slave attributes (trust, obedience, body), and ignore easily changed ones (rules, assignments, etc.)
// New AltGreetings can simple be added on below using same schema; they will be exported to applicable slaves automatically without need to edit other files
// Tests with Mistral showed better results using the FC Event's native second person for AltGreeting, rather than first person, so this was left unchanged. NG Aug 2024
App.UI.SlaveInteract.SlaveBotGreetings = [
	{
		getGreeting: (s) => {
			const {
				His, He, he, his, him, himself, girl, hers
			} = getPronouns(s);
			const {title: Master} = getEnunciation(s);
			const belly = bellyAdjective(s);
			// SRC deperatelyHorny.js
			let r = [];
			r.push(
				`Looking deeply unhappy and shivering occasionally, ${s.slaveName}, comes to see you.`
			);
			if (s.rules.speech === "restrictive") {
				r.push(`自从 ${he} is not allowed to speak, ${he} 只是走进你的办公室，站在那里，不知道该做什么。`);
			} else {
				if (!canTalk(s)) {
					r.push(`${He} tries to communicate something with ${his}`);
					if (hasBothArms(s)) {
						r.push(`hands,`);
					} else {
						r.push(`hand,`);
					}
					r.push(`but ${he}'s so distracted ${he} can't manage it. ${He} 开始有点发抖，然后放弃了。`);
				} else {
					r.push(
						Spoken(s, `"${Master}, please! 请 — 我 — please, I need to — oh, ${Master}—"`),
						he
					);
					if (SlaveStatsChecker.checkForLisp(s)) {
						r.push(`lisps frantically.`);
					} else {
						r.push(`babbles.`);
					}
					r.push(`${He} 开始有些颤抖，随后陷入了沉默。`);
				}
			}
			r.push(`The reason for ${his} distress is obvious:`);
			if (s.chastityPenis === 1) {
				r.push(`${his} 贞操笼大部分是实心的，但在龟头尖端下方有一个小孔， ${his} 阴茎被固定住，正滴着前列腺液。 ${He}'在性方面无能为力，并且性欲过度亢奋到 ${he}'滴出的前列腺液比寻常扶她正常射出的还要多。`);
			} else if (s.dick > 0 && s.hormoneBalance >= 100 && !canAchieveErection(s)) {
				r.push(`不过激素让它保持柔软, ${his} 阳具正滴下一股前液; droplets of the stuff spatter ${his} legs. One of ${his} spasms brings ${his} dickhead brushing against ${his} thigh, and the stimulation almost brings ${him} to orgasm.`);
			} else if (s.dick > 0 && s.balls > 0 && s.ballType === "sterile" && !canAchieveErection(s)) {
				r.push(`though ${he}'s chemically castrated, ${his} 柔软的阳具正滴下一股稀薄的前液; droplets of the stuff spatter ${his} legs. One of ${his} spasms brings ${his} dickhead brushing against ${his} thigh, and the stimulation almost brings ${him} to orgasm.`);
			} else if (s.dick > 0 && s.balls === 0 && !canAchieveErection(s)) {
				r.push(`though ${he}'s gelded, ${his} 柔软的阳具正滴下一股稀薄的前液; droplets of the stuff spatter ${his} legs. One of ${his} spasms brings ${his} dickhead brushing against ${his} thigh, and the stimulation almost brings ${him} to orgasm.`);
			} else if (s.dick > 0 && !canAchieveErection(s)) {
				r.push(`though ${he}'s far too large to get hard, ${his} 充血的阳具正滴下一股稀薄的前液; droplets of the stuff spatter the floor. One of ${his} spasms brushes the length of ${his} cock against ${his} thigh, and the stimulation almost brings ${him} to orgasm.`);
			} else if (s.dick > 0) {
				if (s.dick > 4) {
					r.push(`${his} 巨大的阴茎痛苦地挺出，随时都会飞溅出前列腺液滴 ${he} moves. One of ${his} spasms brings ${his} dickhead brushing up against ${his}`);
				} else if (s.dick > 2) {
					r.push(`${his} 雄伟的阴茎痛苦地挺出，随时都会飞溅出前列腺液滴 ${he} moves. One of ${his} spasms brings ${his} dickhead brushing up against ${his}`);
				} else {
					r.push(`${his} 短小的阴茎痛苦地挺出，随时都会飞溅出前列腺液滴 ${he} moves. One of ${his} spasms brings ${his} dickhead brushing up against ${his}`);
				}
				if (s.belly >= 10000 || s.weight > 95) {
					r.push(belly);
					if (s.bellyPreg >= 3000) {
						r.push(`pregnancy,`);
					} else {
						r.push(`belly,`);
					}
				} else {
					r.push(`abdomen,`);
				}
				r.push(`and the stimulation almost brings ${him} to orgasm.`);
			} else if (s.chastityVagina) {
				r.push(`女性的汁液正从后方渗出 ${his} chastity belt. ${His} 阴户迫切地渴望被操，正滴落天然润滑液，好让那些被防护屏障挡住而够不到它的阴茎更容易插入。`);
			} else if (s.clit > 3) {
				r.push(`${his} dick-like clit is painfully engorged and juts out massively. The stimulation of the air on ${his} clit keeps ${him} on the brink of orgasm.`);
			} else if (s.clit > 0) {
				r.push(`${his} lovely clit is painfully engorged, and ${his} 阴部湿得有小股水痕流下 ${his} inner thighs. One of ${his} spasms brings ${his} clit brushing accidentally against ${his} hand, and the stimulation almost brings ${him} to orgasm.`);
			} else if (s.labia > 0) {
				r.push(`${his} lovely pussylips are painfully engorged, and ${his} 阴部湿得有小股水痕流下 ${his} inner thighs. One of ${his} spasms brings ${his} generous labia brushing against ${his} thighs, and the stimulation almost brings ${him} to orgasm.`);
			} else if (s.vagina === -1) {
				r.push(`though ${he} 没有外生殖器可显露, ${he}'脸红不适，并不自觉地展示${his}的臀部，因为这's ${his} only real avenue to climax.`);
			} else {
				r.push(`${his} 阴部湿得有小股水痕流下 ${his} inner thighs. One of ${his} spasms brings ${him} enough stimulation that it almost brings ${him} to orgasm.`);
			}
			r.push(`\n\nThis is the result of not getting off for several days while on the slave diet provided by the nutritional systems. The mild aphrodisiacs included in ${his} food increase ${his} 性欲，而增强的性欲如果……会逐渐累积'不常被称呼。看起来${he}还没't really gotten ${hers} 再过几天，而那个可怜的 ${girl} 大概满脑子只想着那件事。 ${He}'s so horny ${he}'ll do anything for release. However, ${he} did come to you with ${his} 惹上麻烦，而不是偷偷自慰。`);
			return r.join(" ");
		},
		prereqs: [
			/* TESTING */
			s => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			hasAnyLegs,
			s => s.devotion >= -20,
			s => s.trust >= -50,
		]
	},
	{
		getGreeting: (s) => {
			const {
				His, He, he, his, him, himself, hers
			} = getPronouns(s);
			const belly = bellyAdjective(s);
			// SRC badDream.js
			let r = [];
			r.push(
				`Passing near the slave dormitory late at night, you hear a quiet cry within. This is strange; 大多数住在那里的奴隶不愿意或不被允许在半夜发生性行为，而且无论如何，那噪音并不'不是愉悦的。往里一看，你看见门附近有抽搐的动作。它's ${s.slaveName} and ${he}'显然是在做噩梦。 ${He} raises`
			);
			if (hasBothArms(s)) {
				r.push(`an`);
			} else {
				r.push(`${his}`);
			}
			r.push(`手臂以抵挡某种想象中的危险，结果把床单推落到 ${his} waist. ${He} 像你所有的奴隶一样裸睡，动作使 ${his}`);
			if (s.boobs > 2000) {
				r.push(`udders`);
			} else if (s.boobs > 1000) {
				r.push(`heavy breasts`);
			} else if (s.boobs > 400) {
				r.push(`boobs`);
			} else {
				r.push(`little tits`);
			}
			if (s.belly >= 5000) {
				r.push(`and ${belly}`);
				if (s.bellyPreg >= 3000) {
					r.push(`pregnant`);
				}
				r.push(`belly`);
			}
			r.push(`to the cool night air. The low blue light outlines ${his} nipples as they`);
			if (s.nipples !== "fuckable") {
				r.push(`stiffen`);
			} else {
				r.push(`swell`);
			}
			r.push(`at the sudden change of temperature,`);
			switch (s.nipples) {
				case "tiny":
					r.push(`pricking up into little buds.`);
					break;
				case "flat":
					r.push(`becoming visible against ${his} areolae.`);
					break;
				case "puffy":
					r.push(`the puffy promontories jutting even farther out.`);
					break;
				case "partially inverted":
					r.push(`just starting to poke past their inversion.`);
					break;
				case "inverted":
					r.push(`the twin domes formed by their inverted shapes becoming more prominent.`);
					break;
				case "huge":
					r.push(`变得如此巨大，其投下的长长影子横跨 ${his} bed.`);
					break;
				case "fuckable":
					r.push(`the fuckable holes steadily closing and starting to poke outwards.`);
					break;
				default:
					r.push(`becoming attractively erect.`);
			}
			r.push(`Still dreaming, ${he} clasps ${his}`);
			if (hasBothArms(s)) {
				r.push(`arms`);
			} else {
				r.push(`arm`);
			}
			r.push(`protectively over ${his}`);
			if (s.pregKnown === 1) {
				r.push(`unborn`);
				if (s.pregType > 1) {
					r.push(`children,`);
				} else {
					r.push(`child,`);
				}
			} else {
				r.push(`vulnerable chest,`);
			}
			r.push(`and rolls to one side. Halfway into a fetal position, ${he} turns ${his} head against ${his} pillow, murmuring`);
			if (s.accent <= 2) {
				r.push(Spoken(s, `"N-no — please no — I'll d-do anyth-thing — no..."`));
			} else {
				r.push(`earnest protests in ${his} mother tongue.`);
			}
			return r.join(" ");
		},
		prereqs: [
			/* TESTING */
			s => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			hasAnyLegs,
			s => canTalk(s, false),
			s => s.devotion <= 20,
			s => s.trust < -20
		]
	},
	{
		getGreeting: (s) => {
			const {
				He, he, His, his, hers, him, himself, girl, woman
			} = getPronouns(s);
			const {title} = getEnunciation(s);
			// SCR lazyEvening.js
			let t = [];
			t.push(`Although your life as an arcology owner comes with many associated privileges, extended idleness to bask in your luxury is not often among them. Thankfully, ${V.assistant.name} 懂得不该让你因繁重的各种职责而累垮，因此常在你日程紧凑的夜晚留出时间，单纯放松一下。`);

			t.push(`\n\nOf course, no self respecting arcology owner could be expected to enjoy a lazy night of idle relaxation on their own. As you resolve the last of your most pressing responsibilities for the evening, ${V.assistant.name} directs one of your attentive slaves to gently guide you away from the unending burdens of running your arcology. Leaning against the doorway and wearing a facsimile of what an old world ${woman} 或许会在闲适的夜晚穿着的装束, ${s.slaveName}`);
			if (!canTalk(s)) {
				t.push(`她用一个恰如其分地融合了顺从与夸张随意的手势，问你愿不愿意“出去玩”。'`);
			} else if (SlaveStatsChecker.checkForLisp(s)) {
				t.push(
					`lisps with exaggerated casualness,`,
					Spoken(s, `"Let's hang out, ${title}?"`)
				);
			} else {
				t.push(
					`asks with exaggerated casualness,`,
					Spoken(s, `"Want to hang out, ${title}?"`)
				);
			}

			t.push(`\n\n${He} saunters over and`);
			if (s.belly >= 100000) {
				t.push(`struggles to lower ${his} ${bellyAdjective(s)} form to an obedient kneel`);
			} else if (s.belly >= 10000) {
				t.push(`gingerly lowers ${his} heavily ${s.bellyPreg > 3000 ? "gravid" : "swollen"} form to an obedient kneel`);
			} else if (s.belly >= 5000) {
				t.push(`gently lowers ${his} ${s.bellyPreg > 3000 ? "gravid" : "swollen"} form to an obedient kneel`);
			} else {
				t.push(`kneels obediently`);
			}
			t.push(`in front of you, awaiting further direction.`);

			if (getLimbCount(s, 102) > 2) {
				t.push(`身穿一件古董T恤，上面印着某个已不复存在的旧世界网站, ${his} P-Limbs stand in stark contrast — gyros and servomotors against simple thread and cloth. With such tangible examples of the technological prowess of the Free Cities serving as ${his} limbs, ${his} ${s.belly >= 5000 ? "taut " : ""} 这件衬衫是一个有趣的见证，说明旧世界与新兴世界相比落后了多少。`);
			} else if (s.boobs > 4000) {
				t.push(`${His} 乳房如此硕大，以至于前襟 ${his} loose pajama top must be unbuttoned. Even so, the protrusion of ${his} immense breasts`);
				if (s.belly >= 5000) {
					t.push(`and ${bellyAdjective(s)} rounded belly from ${his} body`);
				} else {
					t.push(`from ${his} chest`);
				}
				t.push(`strains the soft pajama top to its breaking point.`);
			} else if (s.intelligence + s.intelligenceImplant > 50) {
				t.push(`As a clever ${girl}, ${his} simple${s.belly >= 5000 ? `, yet tight around the middle,` : ""} 夏日连衣裙唤起人们对旧世界精英学府昔日温暖时光的回忆 — 以及对其年轻住客的性征服。`);
			} else if (s.muscles > 30) {
				t.push(`${His} simple sports bra and compression shorts ensemble does little to conceal ${his} incredible musculature,`);
				if (s.belly >= 1500) {
					t.push(`straining to hold up against ${his} swelling middle and`);
				}
				t.push(`glistening with sweat from a recent workout. Despite ${his} recent exertions, ${he}'s能够以顺从奴隶的完美姿态保持完全的静止。`);
			} else if (s.energy > 95) {
				t.push(`${He}'正暂时控制着${his}荒谬的性欲，以示对你放松时间的尊重，但${he}显然无法'不介意晚上来点性爱。`);
				if (s.dick > 0) {
					if (canAchieveErection(s)) {
						t.push(`${His} cock is painfully erect`);
						if (s.belly >= 10000) {
							t.push(`and pressed against the underside of ${his} belly,`);
						}
					} else {
						t.push(`${His} soft dick is dribbling precum,`);
					}
				} else {
					t.push(`${His} pussy is visibly soaked,`);
				}
				t.push(`showing unmistakably how badly ${he} needs release.`);
			} else {
				t.push(`${He} keeps ${his}`);
				if (canSee(s)) {
					t.push(App.Desc.eyesColor(s));
				} else {
					t.push("face");
				}
				t.push(`slightly downcast, ${his} hands lightly smoothing the folds from ${his} tight skirt while ${his} breasts visibly rise and fall under ${his} even tighter blouse.`);
				if (s.belly >= 5000) {
					t.push(`Between the two, there is little ${he} can do to cover ${his} exposed ${s.bellyPreg >= 3000 ? "pregnancy" : "middle"}.`);
				}
				t.push(`${He}'是专注的小小旧世界的完美写照 ${girl}friend${s.height > 185 ? ` (though, of course, ${he}'s anything but physically small)` : ""}.`);
			}
			return t.join(" ");
		},
		prereqs: [
			s => s.fetish !== Fetish.MINDBROKEN,
			canStand,
			hasAnyArms,
			s => s.devotion > 20,
		]
	},
	{
		getGreeting: (s) => {
			const {
				His, He, he, his, him, himself, girl
			} = getPronouns(s);
			const {title: Master, say} = getEnunciation(s);
			const belly = bellyAdjective(s);
			const PC = V.PC;
			// SRC ignorantHorny.js
			let r = [];
			r.push(
				`检查日程上的第一位是${s.slaveName}。当你看着${him}走进办公室时，你注意到${his}在成为优秀性奴方面有几个好迹象。${He}顺从地走进来，没有假装对来到这里欣喜若狂，但也没有犹豫。最棒的是，`
			);
			if (s.chastityPenis && canAchieveErection(s)) {
				r.push(`${he}因${his}的贞操装置里空间不足而难受地扭动。`);
			} else if (s.dick > 4 && canAchieveErection(s)) {
				r.push(`${he} 此时正勃起着，半硬的阴茎在 ${his} 的大腿上摇晃，随着 ${he} 的行走显得格外淫秽。`);
			} else if (s.dick > 2 && canAchieveErection(s)) {
				r.push(`${his} 的阴茎半硬，随着 ${he} 的行走而淫荡地摆动。`);
			} else if (s.dick > 0 && canAchieveErection(s)) {
				r.push(`${his}可怜的小婊子阴茎半硬。`);
			} else if (s.dick > 6) {
				r.push(`${his}硕大的阴茎微微充血，滴着前列腺液。`);
			} else if (s.dick > 0) {
				r.push(`${his} 柔软的母狗阴茎正在滴落分泌物。`);
			} else if (s.labia > 1) {
				r.push(`${his} 可爱的阴唇泛红而湿润。`);
			} else if (s.clit > 1) {
				r.push(`${his} 崇高的母狗按钮坚硬地勃起。`);
			} else if (s.vagina === -1) {
				r.push(`${he} 不自觉地把${his}的屁股露了出来。被那里fuck是${his}主要的性出口，现在${he}没有生殖器了。`);
			} else {
				r.push(`${his} 的阴道泛红且湿润。`);
			}
			r.push(`\n\n`);
			if (s.aphrodisiacs > 0 || s.inflationType === "aphrodisiac") {
				r.push(`在${his}体内奔涌的催情药让${him}急切地想要立刻释放。`);
			} else if (s.piercing.genitals.smart && s.clitSetting !== "none") {
				r.push(His);
				if (s.vagina > -1) {
					r.push(`clit`);
				} else {
					r.push(`frenulum`);
				}
				r.push(`穿刺保持了${his}的兴奋状态，以便于${his}检查。`);
			} else {
				r.push(`奴隶食物中温和的春药显然已经积累了一些兴奋感，而 ${he} 最近没能处理这个问题。`);
			}
			r.push(`${He} 和你在一起的时间不长。${He} 可能尚未完全意识到 ${his} 的性欲是如何被改变的。新奴隶不会被告知你强迫性需求的真正程度。让新 ${girl} 怀疑 ${he} 感到的某些性欲是否是自然的，并怀疑 ${he} 只不过是个肮脏的妓女，理应成为性奴隶，这可能会很有用。`);
			return r.join(" ");
		},
		prereqs: [
			// TESTING
			s => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			hasAnyLegs,
			canTalk,
			s => s.devotion <= 50,
			s => s.devotion >= -20
		]
	},
	{
		getGreeting: (s) => {
			const {
				His, He, he, his, him, himself, girl
			} = getPronouns(s);
			const belly = bellyAdjective(s);
			const children = s.pregType > 1 ? "children" : "child";
			// SRC refreshmentDelivery
			let r = [];
			r.push(
				`到了茶点时间，${V.assistant.name}会指派附近最合适且空闲的奴隶把茶点送进来。这还有一个额外的好处：让你眼前出现各种难以预料、令人愉悦的奴隶。这一次，${s.slaveName}走进你办公室的门，端着`
			);
			if (V.PC.refreshmentType === 0) {
				r.push(`精选的${V.PC.refreshment}品牌以及必要的器具`);
			} else if (V.PC.refreshmentType === 1) {
				r.push(`一瓶${V.PC.refreshment}，以及你最喜欢款式的杯子`);
			} else if (V.PC.refreshmentType === 2) {
				r.push(`一盘按你喜爱的风格摆放的${V.PC.refreshment}`);
			} else if (V.PC.refreshmentType === 3) {
				r.push(`一排${V.PC.refreshment}以及必要的器具`);
			} else if (V.PC.refreshmentType === 4) {
				r.push(`一管 ${V.PC.refreshment} 以及必要的器具`);
			} else if (V.PC.refreshmentType === 5) {
				r.push(`一瓶${V.PC.refreshment}`);
			} else if (V.PC.refreshmentType === 6) {
				r.push(`几张 ${V.PC.refreshment}`);
			}
			if (s.preg > s.pregData.normalBirth / 1.33) {
				r.push(`放在一个小心抵在${his}孕腹上的托盘里，尽${his}所能希望${his} ${children}不要踢得托盘失去平衡。`);
			} else if (s.belly >= 10000) {
				r.push(`放在托盘上，小心地贴在${his}的${belly}上`);
				if (s.bellyPreg >= 3000) {
					r.push(`pregnant`);
				}
				r.push(`腹部。`);
			} else {
				r.push(`on a tray.`);
			}
			r.push(`\n\n`);
			r.push(`${He}正好停在你的手肘旁，等待进一步的指示，正如${he}受训在这种情况下该做的那样。`);
			if (getLimbCount(s, 102) > 2) {
				r.push(`随着 ${he} maintains ${his} posture obediently, ${his} P-Limbs produce minute machine noises. They allow ${him} 良好的协调性，但其陀螺仪和伺服马达必须持续运转以维持这种协调，这意味着当 ${he} 静止站立时，它们并非完全安静。`);
			} else if (s.boobs > 4000) {
				r.push(`${His}的乳房如此巨大，以至于${he}几乎是在它们上面平衡着托盘。当${he}呼吸时，${his}的乳房会略微起伏，`);
				if (V.PC.refreshmentType === 0) {
					r.push(`使${V.PC.refreshment}收藏品左右晃动。`);
				} else if (V.PC.refreshmentType === 1) {
					r.push(`在${V.PC.refreshment}的瓶子里激起涟漪。`);
				} else if (V.PC.refreshmentType === 2) {
					r.push(`险些将${V.PC.refreshment}从盘子上碰落。`);
				} else if (V.PC.refreshmentType === 3) {
					r.push(`扰乱着${V.PC.refreshment}的线条。`);
				} else if (V.PC.refreshmentType === 4) {
					r.push(`导致${V.PC.refreshment}的注射器左右滚动。`);
				} else if (V.PC.refreshmentType === 5) {
					r.push(`把${V.PC.refreshment}在瓶子里摇得哗啦作响。`);
				} else if (V.PC.refreshmentType === 6) {
					r.push(`几乎要把${V.PC.refreshment}的纸张从托盘上震落。`);
				}
			} else if (s.preg > s.pregData.normalBirth / 1.33) {
				r.push(`${He} keeps the tray balanced atop ${his} ${belly} pregnancy, though the weight encourages ${his} ${children} to begin kicking. As you glance over at ${him}, ${he} 发出一声微弱而疲惫的叹息，而此时来自 ${his} ${children}`);
				if (V.PC.refreshmentType === 0) {
					r.push(`使${V.PC.refreshment}收藏品左右晃动。`);
				} else if (V.PC.refreshmentType === 1) {
					r.push(`在${V.PC.refreshment}的瓶子里激起涟漪。`);
				} else if (V.PC.refreshmentType === 2) {
					r.push(`险些把${V.PC.refreshment}从盘子上碰掉。`);
				} else if (V.PC.refreshmentType === 3) {
					r.push(`打乱${V.PC.refreshment}的线条。`);
				} else if (V.PC.refreshmentType === 4) {
					r.push(`使${V.PC.refreshment}的注射器左右滚动。`);
				} else if (V.PC.refreshmentType === 5) {
					r.push(`把${V.PC.refreshment}在瓶子里摇得哗啦作响。`);
				} else if (V.PC.refreshmentType === 6) {
					r.push(`几乎要把${V.PC.refreshment}的纸张从托盘上震落。`);
				}
			} else if (s.belly >= 10000) {
				r.push(`${His}`);
				if (s.bellyPreg >= 3000) {
					r.push(`pregnant`);
				}
				r.push(`肚子大得足以让 ${he} 把托盘差不多平衡地放在上面。当你瞥向 ${him} 时，${he} 发出一声细微而疲惫的叹息，`);
				if (V.PC.refreshmentType === 0) {
					r.push(`使${V.PC.refreshment}收藏品左右晃动。`);
				} else if (V.PC.refreshmentType === 1) {
					r.push(`在${V.PC.refreshment}的瓶子里激起涟漪。`);
				} else if (V.PC.refreshmentType === 2) {
					r.push(`几乎把 ${V.PC.refreshment} 从盘子里晃下来。`);
				} else if (V.PC.refreshmentType === 3) {
					r.push(`扰乱着${V.PC.refreshment}的线条。`);
				} else if (V.PC.refreshmentType === 4) {
					r.push(`导致${V.PC.refreshment}的注射器左右滚动。`);
				} else if (V.PC.refreshmentType === 5) {
					r.push(`差点打翻那瓶${V.PC.refreshment}。`);
				} else if (V.PC.refreshmentType === 6) {
					r.push(`几乎要把${V.PC.refreshment}的纸张从托盘上吹落。`);
				}
			} else if (s.muscles > 30) {
				r.push(`凭借${his}惊人的肌肉，${he}能够保持完全静止，维持顺从奴隶的完美姿态。自然站立的人会有一些细微动作，但${his}的力量让${him}能通过让不同肌群相互对抗来抑制这些动作。这还有一个附带好处，就是让其身材显得格外挺拔。`);
			} else if (s.muscles < -30) {
				r.push(`${He} 是如此虚弱，以至于 ${he} 几乎无法稳稳地托住托盘。随着 ${he} 快速地疲惫下来，${his} ${hasBothArms(s) ? "arms begin slightly shaking" : "arm begins to slightly shake"}，`);
				if (V.PC.refreshmentType === 0) {
					r.push(`使${V.PC.refreshment}收藏品左右晃动。`);
				} else if (V.PC.refreshmentType === 1) {
					r.push(`在${V.PC.refreshment}的瓶子里激起涟漪。`);
				} else if (V.PC.refreshmentType === 2) {
					r.push(`险些将${V.PC.refreshment}从盘子上碰落。`);
				} else if (V.PC.refreshmentType === 3) {
					r.push(`扰乱着${V.PC.refreshment}的线条。`);
				} else if (V.PC.refreshmentType === 4) {
					r.push(`导致${V.PC.refreshment}的注射器左右滚动。`);
				} else if (V.PC.refreshmentType === 5) {
					r.push(`把${V.PC.refreshment}在瓶子里摇得哗啦作响。`);
				} else if (V.PC.refreshmentType === 6) {
					r.push(`几乎要把${V.PC.refreshment}的纸张从托盘上震落。`);
				}
			} else if (s.energy > 95) {
				r.push(`${He}目前正控制着${his}荒谬的性欲，但${he}显然不介意在交付过程中做点爱。`);
				if (s.dick > 0) {
					if (canAchieveErection(s)) {
						r.push(`${His} 的阴茎痛苦地勃起，`);
					} else {
						r.push(`${His}柔软的阴茎正滴出前液，`);
					}
				} else if (s.vagina === -1) {
					r.push(`${He}无意识地撅起${his}的屁股，`);
				} else {
					r.push(`${His} 裙子明显湿透了，`);
				}
				r.push(`毫不掩饰地展示出${he}多么迫切地需要释放。`);
			} else {
				r.push(`${He} keeps ${his}`);
				if (canSee(s)) {
					r.push(App.Desc.eyesColor(s));
				} else {
					r.push(`face`);
				}
				r.push(`微微低垂，${his}背部弓起，${his}胸部挺出，${his}臀部微微翘起。${He}是一幅顺从的小性奴的完美画面`);
				if (s.height > 185) {
					r.push(`（当然，${he}在体格上绝不瘦小）`);
				}
				r.push(r.pop() + `.`);
			}
			return r.join(" ");
		},
		prereqs: [
			/* TESTING */
			s => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			canWalk,
			s => s.devotion > 20,
			s => s.trust > -10
		]
	},
	{
		getGreeting: (s) => {
			const {
				His, He, he, his, him, himself
			} = getPronouns(s);
			const belly = bellyAdjective(s);
			// SRC objectifyingVisit.js
			let r = [];
			r.push(`在一天中的适当间隔，${V.assistant.name}会指派一名空闲的奴隶前往你的办公室，确保你当前的所有需求都得到满足。面对如此模糊的任务，以这种方式进入你领地的奴隶常常发现自己会以各种令人耳目一新的新颖方式被使用。此时此刻，${s.slaveName}穿过你办公室的门，顺从地`);
			if (s.belly >= 300000) {
				r.push(`settles ${himself}`);
			} else {
				r.push(`kneels`);
			}
			r.push(`在你的书桌旁等待进一步的命令。你低头看着顺从的奴隶，忽然意识到，${he} 的存在不过是一个满足你各种需求的物品。也许你应该这样对待 ${him}。`);
			return r.join(" ");
		},
		prereqs: [
			/* TESTING */
			s => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			hasAnyLegs,
			s => s.trust > 20,
			s => s.devotion > 50
		]
	},
	{
		getGreeting: (s) => {
			const {
				His, He, he, his, him, himself
			} = getPronouns(s);
			const {title: Master, say} = getEnunciation(s);
			const belly = bellyAdjective(s);
			const hands = (hasBothArms(s)) ? `hands` : `hand`;
			// SRC terrifiedInspection
			let r = [];
			r.push(` ${s.slaveName}按约定时间出现在你办公室门口进行例行检查。${He}在门口犹豫了一下，`,
			);
			if (canSee(s)) {
				r.push(`带着巨大的${App.Desc.eyesColor(s)}，目不转睛地向下盯着，`);
			} else {
				r.push(`${his}的脸朝向地面，`);
			}
			r.push(`然后踉跄着走上前，站到你的办公桌前。${His}的胸口因惊慌的过度换气而起伏不定。可怜的${SlaveTitle(s)}不知为何怕你怕得要命。`);
			r.push(`\n\n`);
			r.push(`你让 ${him} 站在那里赤裸着身体发抖，而你继续完成手头的工作。${He} 把 ${his} ${s.skin}`);
			if (hasBothArms(s)) {
				r.push(`双手垂在 ${his} 身体两侧，正如 ${he} 本该做的那样，但它们抽动着`);
			} else {
				r.push(`手垂在 ${his} 身侧，正如 ${he} 本该做的那样，但它抽动着`);
			}
			r.push(`偶尔向内收拢，流露出${his}想要保护${his}的欲望`);
			if (s.nipples === "huge") {
				r.push(`prominent nipples`);
			} else if (s.boobs > 1000) {
				r.push(`big tits`);
			} else {
				r.push(`chest`);
			}
			r.push(`and`);
			if (s.dick >= 10) {
				r.push(`massive, limp dick`);
			} else if (s.dick > 7) {
				r.push(`huge, limp dick`);
			} else if (s.dick > 3) {
				r.push(`big, limp dick`);
			} else if (s.dick > 0) {
				r.push(`limp little prick`);
			} else if (s.clit > 1) {
				r.push(`absurd clit`);
			} else if (s.labia > 0) {
				r.push(`pretty petals`);
			} else if (s.vagina === -1) {
				r.push(`smooth, featureless groin`);
			} else {
				r.push(`pussy`);
			}
			r.push(`从你的视野中消失。这段等待给了${his}的恐惧可乘之机。${His}`);
			if (s.lips > 70) {
				r.push(`ridiculous`);
			} else if (s.lips > 0) {
				r.push(`plush`);
			}
			r.push(`嘴唇颤抖着，泪水迅速在${his}眼角汇聚。`);
			return r.join(" ");
		},
		prereqs: [
			/* TESTING */
			s => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			hasAnyLegs,
			canTalk,
			s => s.trust < -50,
			s => s.devotion <= 20
		]
	},
	{
		getGreeting: (s) => {
			const {
				His, He, he, his, him, himself, girl
			} = getPronouns(s);
			const {title: Master, say} = getEnunciation(s);
			const belly = bellyAdjective(s);
			const PC = V.PC;
			// SRC usedWhore.js
			let r = [];
			r.push(
				`漫长的一天结束后，你抽空观察着生态建筑里来来往往的人群，以此放松身心。就在这时，你注意到有个人显然比你度过了更漫长的一天。${s.slaveName} 是`);
			if (s.belly >= 5000) {
				r.push(`缓缓摇摆着走，一只手托在${his}的${belly}下`);
				if (s.bellyPreg >= 3000) {
					r.push(`pregnant`);
				}
				r.push(`一只手放在肚子上，另一只手放在${his}的后腰，`);
			} else {
				r.push(`making`);
			}
			r.push(`${his} 疲惫地回到厨房吃饭，然后上床睡觉，结束了漫长的一天的性工作。${He} 已经脱下了 ${his} 脏衣服，显然太累了，根本不在乎是否裸露。`);
			r.push(`\n\n`);
			r.push(`${He} 从拐角处走来，`);
			if (PC.belly >= 100000) {
				r.push(`猛撞在你极度鼓胀的肚子上，差点把你撞倒。`);
			} else if (PC.belly >= 10000) {
				r.push(`撞上你沉甸甸的孕肚。`);
			} else if (PC.belly >= 5000) {
				r.push(`撞上了你圆隆的腹部。`);
			} else if (PC.balls >= 14) {
				r.push(`差点用膝盖撞到你那显眼的睾丸。`);
			} else if (PC.boobs >= 800) {
				r.push(`撞上你傲人的胸脯。`);
			} else {
				r.push(`差点撞上你。`);
			}
			r.push(`${He} stops and`);
			if (canSee(s)) {
				r.push(`stares,`);
			} else {
				r.push(`faces you,`);
			}
			r.push(`努力寻找合适的话或行动，但太疲惫了，根本无法做到。尽管 ${he} 一直乖乖地在 ${himself} 之间清理，${he} 看起来已经精疲力尽了。${His} ${s.skin} 的皮肤这里那里都变得红了。`);
			if (s.belly >= 750000) {
				r.push(`${His} ${belly}的肚子淤伤严重，过度拉伸的皮肤几乎到了极限，承受着压在上面的重量和顶住它的力。`);
			} else if (s.belly >= 600000) {
				r.push(`${His} ${belly} 肚子呈深红色且严重淤青；很明显，至少有一位客户粗暴地在 ${him} 身上插过。`);
			} else if (s.belly >= 450000) {
				r.push(`${His} ${belly} 肚子看起来非常疼痛，很明显 ${he} 被狠狠地揍了一顿。`);
			} else if (s.belly >= 300000) {
				r.push(`${His} ${belly} 的腹部乌青，很明显 ${he} 在上面被狠狠地操过。`);
			} else if (s.belly >= 150000) {
				r.push(`${His}${belly}的腹部因摩擦地面而严重擦伤，当时${he}正拼命不让${his}的重量压在它上面。`);
			} else if (s.belly >= 100000) {
				r.push(`${His} ${belly} 的肚子因摩擦地面而严重擦伤。`);
			} else if (s.belly >= 10000) {
				r.push(`${his}巨大肚子的最下端因摩擦地板而擦伤。`);
			}
			if (canDoVaginal(s)) {
				r.push(`${His}`);
				if (s.labia > 1) {
					r.push(`generous`);
				} else {
					r.push(`poor`);
				}
				r.push(`阴唇肿胀，你毫不怀疑${his}的阴道一定很疼痛。`);
			}
			if (canDoAnal(s)) {
				r.push(`${he}别扭的站姿表明${his}`);
				if (s.anus > 2) {
					r.push(`gaping`);
				} else if (s.anus > 1) {
					r.push(`big`);
				} else {
					r.push(`tight`);
				}
				r.push(`肛门最近被不止一根鸡巴插入过。`);
			}
			if (s.nipples !== "fuckable") {
				r.push(`即使${his}的乳头也比平常更粉红，因为被残忍地捏过。`);
				if (s.lactation > 0) {
					r.push(`and milked`);
				}
				r.push(r.pop() + `.`);
			} else {
				r.push(`即使在这样的状态下，${his}的乳头也显示出磨损的迹象，因为过度使用而略微外翻。`);
			}
			return r.join(" ");
		},
		prereqs: [
			/* TESTING */
			s => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			hasAnyLegs,
			s => s.vagina !== 0,
			s => s.anus !== 0,
			s => s.devotion <= 50
		]
	},
	{
		getGreeting: (s) => {
			const {
				His, He, he, his, him, himself
			} = getPronouns(s);
			const {title: Master, say} = getEnunciation(s);
			const belly = bellyAdjective(s);
			const PC = V.PC;
			// SRC likeMe.js
			let r = [];
			r.push(
				`${s.slaveName} 出现在你办公室的门口，看起来很害怕。${He} 踌躇着迈出一步，停了下来，${his} 的手握成拳头，${his} 的下唇被${his} 的牙齿咬住。${SlaveTitle(s)} 正在逐渐习惯被当作${his} 的物品，但${he} 还不确定${himself} 的位置。过了一会儿，很明显${he} 已经失去了促使${him} 进来这里的心理动力，也无法鼓起勇气退回去。你通过礼貌但坚定地命令${him} 告诉你${he} 为什么在这里来解救${him}。在两次犹豫之后，${he}`
			);
			if (!canTalk(s)) {
				r.push(`用颤抖的手请求你去 fuck ${him}。`);
			} else {
				r.push(
					Spoken(s, `“请…fuck我，${Master},”`),
					`${he} chokes out.`
				);
			}
			r.push(`从 ${his} 的行为来看，${he} 实际上很可能渴望`);
			if (PC.dick === 0) {
				r.push(`eat pussy,`);
			} else {
				r.push(`take a dick,`);
			}
			r.push(`更不用说你的了，小得几乎可以忽略不计。`);
			return r.join(" ");
		},
		prereqs: [
			/* TESTING */
			s => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			hasAnyLegs,
			s => s.trust <= 20,
			s => s.trust >= -75,
			s => s.devotion <= 30,
			s => s.devotion >= -20
		]
	},
	{
		getGreeting: (s) => {
			const {
				His, He, he, his, him, himself, hers
			} = getPronouns(s);
			const {title: Master} = getEnunciation(s);
			const belly = bellyAdjective(s);
			const inch = V.showInches === 2 ? "inch" : "centimeter";
			// SRC devotedLotion
			let r = [];
			r.push(
				`你的奴隶必须非常注意照顾自己，最好的那些每天要花好几个小时来保养身体的每一个${inch}。你注意到${s.slaveName}站在浴室外面的镜子前，赤裸着身体，仔细地给${his} ${s.skin}皮肤的每一个${inch}涂抹润肤乳。${He}显然感觉很好，${his}`
			);
			if (s.face > 95) {
				r.push(`gorgeous`);
			} else if (s.face <= 40) {
				r.push(`attractive`);
			} else if (s.face <= 10) {
				r.push(`pretty`);
			} else if (s.face < -10) {
				r.push(`plain`);
			} else {
				r.push(`homely`);
			}
			r.push(`脸上的表情带着简单的愉悦，因为 ${he} 正在享受奴隶宿舍的温暖，这些宿舍被调节得让裸露变得舒适。${He} 整理 ${his} 的`);
			if (s.height >= 185) {
				r.push(`wonderfully long`);
			} else if (s.height >= 170) {
				r.push(`long`);
			} else if (s.height >= 160) {
				r.push(`nice`);
			} else if (s.height >= 150) {
				r.push(`short`);
			} else {
				r.push(`short little`);
			}
			r.push(`双腿，并在腰部弯下，`);
			if (s.belly >= 600000) {
				r.push(`${his} ${belly}腹部垂落在地板上，${he}则把${his}双腿在它周围张开，`);
			} else if (s.belly >= 400000) {
				r.push(`${his} ${belly}的腹部迫使${him}真正分开${his}双腿，`);
			} else if (s.belly >= 100000) {
				r.push(`${his} ${belly}的腹部迫使${his}双腿大张，${he}走动时，`);
			} else if (s.belly >= 10000) {
				r.push(`${his}`);
				if (s.bellyPreg >= 3000) {
					r.push(`hugely gravid`);
				} else if (s.bellyImplant >= 3000) {
					r.push(`${belly} protruding`);
				} else {
					r.push(`heavy,`);
					r.push(`${s.inflationType}-filled`);
				}
				r.push(`${he}前进时腹部将${his}的双腿分开，`);
			} else if (s.belly >= 5000) {
				r.push(`${his}`);
				if (s.bellyPreg >= 3000) {
					r.push(`gravid`);
				} else if (s.bellyImplant >= 3000) {
					r.push(`protruding`);
				} else {
					r.push(`sloshing`);
				}
				r.push(`${he}前进时腹部将${his}的双腿分开，`);
			}
			r.push(`因舒适伸展带来的愉悦感而呻吟。 ${He} 把乳液瓶放在旁边的地上 ${him}, 挤出一点，小心地涂抹在……的顶部 ${his} feet. When ${he} reaches ${his} ankles, still bent almost double, ${he}`);
			if (canSee(s)) {
				r.push(`瞥见你正从${his}的双腿之间注视着${him}。`);
			} else if (canHear(s)) {
				r.push(`picks up the sound of your breathing.`);
			} else {
				r.push(`意识到你在那里看着${him}。`);
			}
			r.push(`${He}朝你微笑，继续工作。`);
			r.push(`\n\n`);
			r.push(`${He} shifts ${his}`);
			if (s.hips > 2) {
				r.push(`broodmother`);
			} else if (s.hips > 1) {
				r.push(`broad`);
			} else if (s.hips >= 0) {
				r.push(`curvy`);
			} else {
				r.push(`trim`);
			}
			r.push(`无辜地扭动臀部，然后向上移到${his}的小腿。但接着，当${he}慢慢将乳液按摩进${his}时`);
			if (s.muscles > 30) {
				r.push(`muscled`);
			} else if (s.weight > 10) {
				r.push(`plush`);
			} else {
				r.push(`cute`);
			}
			r.push(`小腿，${he}弓起${his}的背部，抬起${his}的臀部一点。这导致`);
			if (s.chastityPenis === 1) {
				r.push(`使${his}贞操笼的底部露出来，提醒着`);
				if (canDoAnal(s) && canDoVaginal(s)) {
					r.push(`只能使用${his}的孔洞。`);
				} else if (canDoAnal(s) && !canDoVaginal(s)) {
					r.push(`${he} 是个肛门奴隶。`);
				} else if (canDoVaginal(s)) {
					r.push(`焦点是${his}的阴道，而不是阴茎。`);
				} else {
					r.push(`由于${his}的臀部被贞操装置锁住，${he}被禁止释放。`);
				}
			} else if (s.belly >= 100000) {
				r.push(`${his}的底部`);
				if (s.bellyPreg >= 3000) {
					r.push(`pregnancy`);
				} else {
					r.push(`belly`);
				}
				r.push(`and`);
				if (canDoAnal(s) && canDoVaginal(s)) {
					r.push(`${his} 淋浴后闪闪发亮的阴蒂和`);
					if (s.anus === 0) {
						r.push(`virgin`);
					} else {
						r.push(`hungry`);
					}
					r.push(`肛门变得可见。`);
				} else if (canDoVaginal(s)) {
					r.push(`${his} 的充血阴道变得可见，闪烁着湿润的光泽。`);
				} else {
					r.push(`${his}`);
					if (s.anus === 0) {
						r.push(`virgin`);
					} else {
						r.push(`hungry`);
					}
					r.push(`肛门变得可见。`);
				}
			} else if (s.belly >= 5000) {
				r.push(`${his}的底部`);
				if (s.bellyPreg >= 3000) {
					r.push(`pregnancy`);
				} else {
					r.push(`belly`);
				}
				r.push(`and`);
				if (canDoAnal(s) && canDoVaginal(s)) {
					r.push(`${his} 淋浴后闪闪发亮的阴蒂和`);
					if (s.anus === 0) {
						r.push(`virgin`);
					} else {
						r.push(`hungry`);
					}
					r.push(`肛门变得可见，然后${he}将${his}的腿抱在一起，一边叹息，一边让${he}稍微活动一下，以对${his}的女性部位施加轻微的压力。`);
				} else if (canDoVaginal(s)) {
					r.push(`${his} 泛红的阴户短暂地显露出来，泛着湿润的光泽，随后 ${he} hugs ${his} thighs together, sighing as ${he} 轻轻弯曲它们，施加轻柔的压力 ${his} womanhood.`);
				} else {
					r.push(`${his}`);
					if (s.anus === 0) {
						r.push(`virgin`);
					} else {
						r.push(`hungry`);
					}
					r.push(`肛门变得可见。`);
				}
			} else if (!canAchieveErection(s) && s.dick > 10) {
				r.push(`${his} 巨大的、柔软的阴茎重新摆回 ${his} legs; ${he} hugs ${his} 双腿再次合拢，把它夹回后面 ${him}, 享受着沿着它全长传来的快感。`);
			} else if (!canAchieveErection(s) && s.dick > 0) {
				r.push(`${his}的大腿紧紧并拢，遮住${his}软下来的阴茎。`);
			} else if (s.dick > 0) {
				r.push(`${his} stiff dick to swing back between ${his} legs; ${he} hugs ${his} 双腿再次合拢，把它夹回后面 ${him}, showing off how hard ${he} 是。`);
			} else if (canDoAnal(s) && canDoVaginal(s)) {
				r.push(`${his} 淋浴后闪闪发亮的阴蒂和`);
				if (s.anus === 0) {
					r.push(`virgin`);
				} else {
					r.push(`hungry`);
				}
				r.push(`肛门变得可见，然后${he}将${his}的腿抱在一起，一边叹息，一边让${he}稍微活动一下，以对${his}的女性部位施加轻微的压力。`);
			} else if (canDoVaginal(s)) {
				r.push(`${his} 泛红的阴户短暂地显露出来，泛着湿润的光泽，随后 ${he} hugs ${his} thighs together, sighing as ${he} 轻轻弯曲它们，施加轻柔的压力 ${his} womanhood.`);
			} else {
				r.push(`它变得显而易见，${his}个饥饿的傻逼只适合作为${his}个生殖器。`);
			}
			r.push(`随着${his}弓起背部，${his}双腿并拢${his}`);
			if (s.butt > 5) {
				r.push(`硕大的臀部微微分开，露出一丝`);
			} else if (s.butt > 2) {
				r.push(`大臀部部分，露出`);
			} else {
				r.push(`可爱的臀部大大分开，露出`);
			}
			r.push(`${his}`);
			if (s.anus > 2) {
				r.push(`lewd anal slit.`);
			} else if (s.anus === 2) {
				r.push(`big butthole.`);
			} else {
				r.push(`tight anus.`);
			}
			if (canSee(s)) {
				if (s.belly >= 50000) {
					r.push(`${His} ${belly}的肚子太大，根本看不到周围，但鉴于${his}保持的姿势，${he}正等着看你怎么做。`);
				} else if (s.belly >= 5000) {
					r.push(`${He}从${his}肚子的边缘偷看，瞄向你的胯部，看你是否在观看。`);
				} else {
					r.push(`${He} 又从 ${his} 的双腿之间偷瞄，看看你是不是在盯着看。`);
				}
			} else if (canHear(s)) {
				r.push(`${His} 的耳朵竖了起来，仔细听着你是否还在那里。`);
			} else {
				r.push(`${He}尽${he}所能保持不动，显然在等你采取行动。`);
			}
			return r.join(" ");
		},
		prereqs: [
			s => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			hasAnyLegs,
			canTalk,
			s => s.devotion > 50,
			s => s.trust > 20
		]
	},
	{
		getGreeting: (s) => {
			const {
				He, he, his, him, himself
			} = getPronouns(s);
			const {say, title: Master} = getEnunciation(s);
			const PC = V.PC;
			// SRC imScared.js
			let t = [];
			t.push(`在${his}的每周检查中，${s.slaveName}难以遵循例行指令让${him}摆好姿势，以便你检查${his}的身体。原因不难判断：${he}惊恐得近乎瘫痪，导致${he}难以正常运作。${He}似乎试图服从你，但${he}太害怕了，以至于${his}的头脑无法将你简单的口头命令转化为身体上的服从。你问${him}：${he}到底害怕什么。这个问题让${him}愣住了，${he} ${canSee(s) ? "stares at" : "faces"}你，带着无声的恐惧，看起来比${he}迄今为止更加惊恐，完全不知道该如何回应。你命令${him}回答，这让${him}从${his}的恍惚中惊醒。${He}开始哭泣，两次欲言又止，抽泣着，然后开始勉强挤出话来。`);
			t.push(`\n\n`);
			t.push(`"E-e-everything," ${he} 哭喊道。"${Spoken(s, "I'm s-so s-sorry b-but I c-can't help")}，" ${he} 抽泣着，哽咽道，"${Spoken(s, "help it. This, this place, being a sex slave")},`);
			switch (s.rules.punishment) {
				case "confinement":
					t.push(Spoken(s, "被、被关在漆、漆黑的地方"));
					break;
				case "whipping":
					t.push(Spoken(s, "被——被鞭——鞭打"));
					break;
				case "chastity":
					t.push(Spoken(s, "把、把我的小、小东西锁在贞、贞操带里"));
					break;
				default:
					t.push(Spoken(s, "n-从未知道会受到什么惩罚"));
			}
			t.push(`${Spoken(s, `wh-when I'我坏，一——一切，${s.rudeTitle === 1 ? PoliteRudeTitle(s) : Master}。哦，哦，我'对不起，请、请原谅，对不起我、我这样，我'我在哭，求、求你了${s.rudeTitle === 1 ? PoliteRudeTitle(s) : Master}，请别't...`)}" ${He} 声音渐渐低下去，用恳求的目光看着你。`);
			return t.join(" ");
		},
		prereqs: [
			s => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			canMove,
			canTalk,
			s => s.trust < -50,
			s => s.devotion <= 50,
		]
	},
	{
		getGreeting: (s) => {
			const {His, He, he, his, him} = getPronouns(s);
			const {title: Master, say} = getEnunciation(s);
			const belly = bellyAdjective(s);
			// SCR scrubbing.js
			let r = [];
			r.push(`${V.arcologies[0].name} 配备了完善的自动清洁系统。然而，${s.slaveName} 正在为你的其他奴隶服务，因此每当 ${he} 没有其他事情可做时，清洁系统就会被关闭，而 ${he} 则被迫手动清洁。毕竟，当 ${him} 可以打扫地板时，没有必要让 ${he} 闲着。`);
			r.push(`\n\n`);
			r.push(`Which, incidentally, is what ${he}'s doing now. ${He} 有长期命令要求在做这类工作时换上结实的围裙，这 ${he} 并不乐意遵从，因为围裙后面没有`);
			if (s.belly >= 100000) {
				r.push(`全部，还带着 ${his} ${belly}`);
				if (s.bellyPreg > 0) {
					r.push(`pregnancy,`);
				} else {
					r.push(`belly,`);
				}
				r.push(`也完全没有侧面覆盖。`);
			} else if (s.weight > 190) {
				r.push(`全露着，而且${his}垂着大肚腩，侧面也毫无遮挡。`);
			} else if (s.belly >= 10000) {
				r.push(`全部，并且带有${his}`);
				if (s.bellyPreg >= 8000) {
					r.push(`advanced pregnancy`);
				} else if (s.bellyImplant >= 8000) {
					r.push(`${belly} belly`);
				}
				r.push(r.pop() + ",");
				r.push(`两侧也没有遮盖。`);
			} else if (s.weight > 130) {
				r.push(`全部，连带${his}的肚子，侧面也毫无遮盖。`);
			} else if (s.weight > 95) {
				r.push(`全露着，而且${his}挺着肥肚子，侧面也毫无遮挡。`);
			} else if (s.belly >= 5000) {
				r.push(`全部，并且带有${his}`);
				if (s.bellyPreg >= 3000) {
					r.push(`growing pregnancy`);
				} else if (s.bellyImplant >= 3000) {
					r.push(`bulging belly`);
				}
				r.push(r.pop() + ",");
				r.push(`两侧也没有遮盖。`);
			} else {
				r.push(`all.`);
			}
			r.push(`${He}却在地板上卖力地干活，跪在`);
			if (hasAllLimbs(s)) {
				r.push(`all fours,`);
			} else {
				r.push(`the ground,`);
			}
			if (s.belly >= 150000) {
				r.push(`费力配合${his}`);
				if (s.bellyPreg >= 8000) {
					r.push(`pregnancy`);
				} else if (s.bellyImplant >= 8000) {
					r.push(`middle`);
				}
				r.push(`迫使${him}离开地面，拼命想用${his}的刷子够到地板。`);
			} else if (s.belly >= 100000) {
				r.push(his);
				if (s.bellyPreg >= 8000) {
					r.push(`pregnancy`);
				} else if (s.bellyImplant >= 8000) {
					r.push(`middle`);
				}
				r.push(`不适地顶进地板，试图用`);
				if (hasBothArms(s)) {
					r.push(`both hands`);
				} else {
					r.push(`${his} whole arm`);
				}
				r.push(`用刷子来回刷洗。`);
			} else if (s.weight > 190) {
				r.push(`${his} 的肚子在 ${him} 身下拖行，使用`);
				if (hasBothArms(s)) {
					r.push(`both hands`);
				} else {
					r.push(`${his} whole arm`);
				}
				r.push(`用刷子来回刷洗。`);
			} else if (s.belly >= 10000) {
				r.push(his);
				if (s.bellyPreg >= 8000) {
					r.push(`pregnancy`);
				} else if (s.bellyImplant >= 8000) {
					r.push(`distended middle`);
				}
				r.push(`几乎贴着地面，用双手来回推动刷子。`);
			} else if (s.weight > 130) {
				r.push(`四肢着地，${his}的肚子几乎贴地，用`);
				if (hasBothArms(s)) {
					r.push(`both hands`);
				} else {
					r.push(`${his} whole arm`);
				}
				r.push(`用刷子来回刷洗。`);
			} else if (s.weight > 95) {
				r.push(`${his}肥大的肚子几乎垂到地面，用`);
				if (hasBothArms(s)) {
					r.push(`both hands`);
				} else {
					r.push(`${his} whole arm`);
				}
				r.push(`用刷子来回刷洗。`);
			} else {
				r.push(`using`);
				if (hasBothArms(s)) {
					r.push(`both hands`);
				} else {
					r.push(`${his} whole arm`);
				}
				r.push(`用刷子来回刷洗。`);
			}
			r.push(`${His}光裸的屁股前后晃动着，仿佛${he}正和一个隐形男人以狗爬式做爱。`);
			return r.join(" ");
		},
		prereqs: [
			s => s.fetish !== Fetish.MINDBROKEN,
			s => s.devotion <= 50,
			hasAnyArms,
			canWalk
		]
	},
	{
		getGreeting: (s) => {
			const {
				He, he, His, his, him, himself, girl
			} = getPronouns(s);
			const {say, title: Master} = getEnunciation(s);
			const desc = SlaveTitle(s);
			const belly = bellyAdjective(s);
			const dickSize = s.dick > 4 ? "big" : (s.dick > 2 ? "" : "tiny");
			const PC = V.PC;
			// SRC comfortableSeat
			let t = [];
			t.push("There are sturdy leather seats placed strategically throughout your penthouse. They offer something convenient to bend your slaves over, wherever you happen to encounter them, and they're comfortable, too. At the moment, you're sitting on one, using a tablet to take care of some business that caught you away from your office, but isn't worth heading back to your desk for. Slaves move by your impromptu throne as you work, mostly");
			if (V.averageTrust > 50) {
				t.push("greeting you cheerfully");
			} else if (V.averageTrust > 20) {
				t.push("greeting you properly");
			} else if (V.averageTrust > -20) {
				t.push("尽力得体地迎接你");
			} else if (V.averageTrust > -50) {
				t.push("greeting you fearfully");
			} else {
				t.push("在恐惧中挣扎着向你打招呼");
			}
			t.push("当他们经过时。你忙得很，很少对他们多看一眼。\n\n");
			t.push(`然而，当${he}走过时，其中一人放慢了脚步。你抬头一看，发现那是${s.slaveName}。`);
			if (canTalk(s)) {
				if (s.belly >= 1500) {
					t.push(`"你好 ${Master}，" ${he} ${say}s 轻佻地将手滑过 ${his} ${belly} ${s.bellyPreg > 0 ? "pregnancy" : "belly"}。`);
				} else {
					t.push(`“嗨，${Master}，”${he} ${say}s 娇媚地说。`);
				}
				t.push(Spoken(s, `“那看起来像是一个非常舒服的座位。我能坐下来让${s.belly >= 10000 ? "my tired legs" : ""}休息一会儿吗？”`));
			} else {
				t.push(`${He}规规矩矩地向你问好，但${his}的举止中多了几分调情意味，并问${he}能否坐下休息`);
				if (s.belly >= 10000) {
					t.push(`${his} ${s.bellyPreg > 0 ? "gravid" : belly} 庞大体量`);
				}
				t.push("在舒适的座位上待一小会儿。");
			}
			t.push(`${He}指的不是你旁边的软皮坐垫：${he}指的是你的裆部。\n\n`);

			t.push(`你赤裸着，这是由于${V.ConcubineID !== 0 && V.ConcubineID !== s.ID ? `recent activities involving ${contextualIntro(V.PC, S.Concubine)}` : "近期无关活动"}. ${PC.dick !== 0 ? "你那硕大的鸡巴已经硬了四分之三," : "赤裸着，也就是说，除了你刚刚用过还没摘下的穿戴式假阳具外，全身一丝不挂,"} 和 ${s.slaveName} 正指向它。${He} 完全清楚 ${he} 想要什么，并给了 ${his}`);
			if (s.hips > 0) {
				t.push("broad");
			} else if (s.hips > -1) {
				t.push("trim");
			} else {
				t.push("narrow");
			}
			t.push("臀部微微扭动，让这一点更加明显。");
			if (s.chastityPenis === 1) {
				t.push(`${His} 可怜的阴茎明显被 ${he} 戴着的紧身贞操带勒得紧绷。`);
			} else if (canAchieveErection(s)) {
				t.push(`${His} ${dickSize}的阴茎硬邦邦地挺出来，有一滴前液${s.foreskin === 0 ? "在其光滑的顶端形成" : `escaping from ${his} foreskin`}.`);
			} else if (s.dick > 0) {
				t.push(`${His}的${dickSize}鸡巴一如既往地软着，但有一缕前列腺液牵在${s.foreskin === 0 ? "its smooth tip" : "完全覆盖住顶端的柔软包皮"}与${his}的大腿内侧之间。`);
			} else if (s.clit > 0) {
				t.push(`${His} ${s.clit > 1 ? "formidable" : "big"}的阴蒂明显勃起。 ${s.piercing.genitals.weight > 1 ? `${His} 相当大的阴蒂穿刺饰物从不让阴蒂包皮完全遮住它 ${his} 婊子按钮，但现在完全缩回去了,` : `${His} 娇嫩的阴蒂包皮已被向后推开，由 ${his} female erection,`} leaving ${him} proudly aroused.`);
			} else if (s.labia > 0) {
				t.push(`${His} ${s.labia > 1 ? "dangling" : "thick"} 阴唇明显肿胀，泛红并愈发挺立，随着血液涌向 ${his} womanhood.`);
			} else if (s.vagina === -1) {
				t.push(`自从 ${he}'s featureless in front, ${he} 向一侧微微转了半圈，清楚地表明 ${his} asspussy needs fucking.`);
			} else {
				t.push(`${He} 阴部形状优美，阴唇整齐，阴蒂端庄，但略微有些泛红。`);
			}
			t.push(`${(s.vaginaLube > 0 && s.vagina > -1) ? `${His} 湿润的骚屄已经在为你大量分泌润滑，把 ${his} labia with female arousal.` : ""} The slutty ${desc} wants it badly.`);
			return t.join(" ");
		},
		prereqs: [
			s => s.fetish !== Fetish.MINDBROKEN,
			canStand,
			hasAnyArms,
			canSee,
			s => s.trust > 20,
			s => s.devotion > 20,
			s => s.belly < 300000
		]
	},
	{
		getGreeting: (s) => {
			const {
				He, he, his, him, girl, hers
			} = getPronouns(s);
			const {title: Master, say} = getEnunciation(s);
			const belly = bellyAdjective(s);
			const hands = hasBothArms(s) ? "hands" : "hand";
			// SRC cumslutWhore.js
			let r = [];
			r.push(
				`Late at night ${s.slaveName} returns to the living area of the penthouse. It's the end of ${his} 作为工作女孩的一天结束了，尽管明显很累, ${he}'带着明显的性满足微笑。每隔一阵子，${he}'会露出梦幻般的表情并舔 ${his} 嘴唇上。 ${He} 对精液迷恋到只要能吃上一`
			);
			if (V.showInches === 2) {
				r.push(`mile`);
			} else {
				r.push(`kilometer`);
			}
			r.push(`of dick really satisfies ${him}.`);
			return r.join(" ");
		},
		prereqs: [
			s => s.fetish !== Fetish.MINDBROKEN,
			s => s.devotion > 20,
			s => s.fetishKnown === 1,
			s => s.fetish === "cumslut"
		]
	},
	{
		getGreeting: (s) => {
			const {
				He, he, him, his, himself, girl
			} = getPronouns(s);
			// SRC devotedFearfulSlave.js
			let t = [];
			t.push(`今晚你在加班，埋头钻研一些特别棘手的商业文件 — though, thankfully, the end appears to be in sight. The sun has all but completely slipped below the horizon, drowning your office in moody twilight. Seeing that you are finally approaching the end of a long day, ${V.assistant.name} takes the liberty of having a`);

			if (V.PC.refreshmentType === 1) {
				t.push(`glass of`);
			} else if (V.PC.refreshmentType === 2) {
				t.push(`plate of`);
			} else if (V.PC.refreshmentType === 3) {
				t.push(`line of`);
			} else if (V.PC.refreshmentType === 4) {
				t.push(`syringe of`);
			} else if (V.PC.refreshmentType === 5) {
				t.push(`pill of`);
			} else if (V.PC.refreshmentType === 6) {
				t.push(`tab of`);
			}

			t.push(`${V.PC.refreshment} brought in to you. This time ${s.slaveName} 已被派去将其送达。 ${He} loves you, but fears you simultaneously. Such relationships were not uncommon before the advent of modern slavery, but they are especially prevalent in its wake, as fear has proven a highly effective control method for those slaveowners with the inclination and relative lack of conscience to utilize it as such. You hurriedly put the finishing touches on your work, eager to be done, and then reach for your ${V.PC.refreshment}. ${s.slaveName} flinches at your sudden movement, taking a few frightened steps back, nearly dropping the serving tray and leaving you grasping at thin air. It was a simple fear response; ${he} 没意识到你已经准备好享用你的犒赏，本能地以为你伸手是要打 ${him}. Tears well up in ${his} eyes as ${he} apologizes profusely.`);
			return t.join(" ");
		},
		prereqs: [
			s => s.fetish !== Fetish.MINDBROKEN,
			canWalk,
			canSee,
			canHear,
			hasAnyArms,
			s => s.devotion >= 50,
			s => s.trust <= 20
		]
	},
	{
		getGreeting: (s) => {
			const {
				His, He, he, his, him, girl
			} = getPronouns(s);
			const {womanP} = getPronouns(V.PC).appendSuffix("P");
			const {title: Master} = getEnunciation(s);
			const belly = bellyAdjective(s);
			// SRC sleepingAmbivalent
			let r = [];
			r.push(`Passing through the slave dormitory at night, you run your eyes down the row of sleeping chattel. The light here is low, but it's not dark. Slaves need to be able to find the bathroom, slaves on late assignments need to find their beds, and those permitted to do so need to be able to select slaves for sex. ${s.slaveName} catches your eye. The dormitory is kept at a pleasant temperature so that the slaves, who of course sleep nude, are comfortable on their bedrolls covered by a single sheet, or nothing at all. ${He} probably went to sleep with ${his} sheet pulled up to ${his} 下巴，这对那些不'还没接受自己作为强制性工具的身份，但${he}'s shrugged it down. Half ${his} torso is bare.`);
			r.push(`The dim blue light plays across ${his} ${s.skin} 皮肤。`);
			if (s.boobs > 2000) {
				r.push(`${His} 那一侧巨大的乳房随着每次呼吸微微晃动。`);
			} else if (s.boobs > 800) {
				r.push(`${His} 那一侧的乳房随着每次呼吸起伏。`);
			} else {
				r.push(`That side of ${his} 胸部随着每次呼吸起伏。`);
			}
			if (s.belly >= 5000) {
				r.push(`${His} ${belly}`);
				if (s.bellyPreg >= 3000) {
					r.push(`pregnant`);
				}
				r.push(`belly is only partially covered by the sheet, leaving most of it visible.`);
			}
			r.push(`${He}'s sleeping soundly, ${his} breaths coming deep and slow. Most slaves where ${he} 正被噩梦所困扰，但可怜的 ${girl} 显然太累了，做不了那事。`);
			return r.join(" ");
		},
		prereqs: [
			s => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			hasAnyLegs,
			canTalk,
			s => s.devotion <= 20,
			s => s.devotion > -10,
		]
	},
	{
		getGreeting: (s) => {
			const {
				He, he, his, him, himself
			} = getPronouns(s);
			const {title: Master} = getEnunciation(s);
			const belly = bellyAdjective(s);
			// SRC resistantShower.js
			let r = [];
			r.push(`不过 ${V.assistant.name} constantly monitors all your slaves, you keep an eye on the video feeds yourself. There's nothing like the personal, human touch. You notice one night that ${s.slaveName} is crouched in the bottom of the shower. Sensing something amiss, you discreetly investigate, and find that ${he}'在温水中低声哭泣。`);
			return r.join(" ");
		},
		prereqs: [
			s => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			hasAnyLegs,
			s => s.devotion <= 20,
			s => s.devotion >= -50,
		]
	},
	{
		getGreeting: (s) => {
			const {
				He, he, His, his, him, himself, girl, woman, loli
			} = getPronouns(s);
			const {title: Master, say: say} = getEnunciation(s);
			const belly = bellyAdjective(s);
			const hands = hasBothArms(s) ? "hands" : "hand";
			const skinDesc = (skinToneLevel(s.skin) < 10)
				? "pink"
				: (skinToneLevel(s.skin) < 10)
					? "dark brown"
					: "brown";
			// SRC butthole.js
			let t = [];
			t.push(`The slave bathrooms are designed to completely eliminate privacy. There are few partitions, and those are glass. Your better-behaved slaves have all long since lost any hesitation about performing their ablutions nude. As you pass through the area, you notice ${s.slaveName} checking out ${his} 自己的肛门在浴室镜子里。\n\n`);

			t.push(`没有别的方式来描述 ${he}'s doing: the ${SlaveTitle(s)}`);
			if (s.belly >= 300000) {
				t.push(`is leaning over ${his} ${belly} belly with ${his} feet planted on the counter,`);
			} else if (s.height < 140) {
				t.push(`is on a step stool with ${his} back to the mirror,`);
			} else if (s.height < 160) {
				t.push(`has ${his} 回到镜子前，踮起脚尖，让 ${his} butthole into view,`);
			} else {
				t.push(`has ${his} back to the mirror,`);
			}
			t.push(`and ${he}'s`);
			if (s.butt > 6) {
				if (hasBothArms(s)) {
					t.push(`using both hands to`);
				} else if (hasAnyArms(s)) {
					t.push(`using ${his} hand to`);
				} else if (s.belly >= 300000) {
					t.push(`letting gravity`);
				} else {
					t.push(`using the edge of the sink to`);
				}
				t.push(`pull ${his} massive buttcheeks apart to`);
			} else if (s.butt > 3) {
				if (hasAnyArms(s)) {
					t.push(`using ${his} ${hands} to`);
				} else if (s.belly >= 300000) {
					t.push(`letting gravity`);
				} else {
					t.push(`using the edge of the sink to`);
				}
				t.push(`spread ${his} healthy buttcheeks to`);
			} else {
				t.push(`got ${his} hips cocked to spread ${his} sleek butt and`);
			}
			t.push(`reveal ${his} backdoor. Your slaves are trained to check themselves daily,`);
			if (s.chastityAnus) {
				t.push(`包括那些被安排佩戴肛门贞操装置的,`);
			}
			t.push(`but ${he} seems fascinated. As you pause to watch, ${he} begins to clench and relax ${his}`);
			if (s.anus > 2) {
				t.push(`loose`);
			} else {
				t.push(`cute`);
			}
			t.push(`hole,`);
			if ((s.analArea - s.anus) > 1) {
				t.push(`lewdly flexing`);
			} else {
				t.push(`alternately puckering and relaxing`);
			}
			t.push(`the ${skinDesc} skin around it. ${He} 看到这情景，她有些不好意思地咯咯笑着，随后完全放松下来，使得 ${his} asspussy to open into a`);
			if (s.anus > 2) {
				if (V.PC.dick !== 0) {
					t.push(`cock-hungry`);
				} else {
					t.push(`dildo-hungry`);
				}
			} else {
				t.push(`slight`);
			}
			t.push(`gape. ${He} 从眼角注意到你 ${his} eye and`);
			if (s.butt > 6) {
				if (s.belly >= 300000) {
					t.push(`slides back onto ${his} feet`);
				} else if (hasAnyArms(s)) {
					t.push(`releases ${his} grip on ${his} heavy buttocks`);
				} else {
					t.push(`slides ${his} heavy buttocks off the counter`);
				}
				t.push(`to turn and greet you, letting`);
				if (s.belly >= 300000) {
					t.push(`${his} heavy buttocks`);
				} else {
					t.push(`them`);
				}
				t.push(`clap gently together and conceal ${his} asshole again.`);
			} else if (s.butt > 3) {
				if (s.belly >= 300000) {
					t.push(`slides back onto ${his} feet`);
				} else if (hasAnyArms(s)) {
					t.push(`lets ${his} butt go`);
				} else {
					t.push(`slides ${his} butt off the counter`);
				}
				t.push(`转身向你打招呼，同时多半遮掩着 ${his} asshole from the mirror.`);
			} else {
				if (s.belly >= 300000) {
					t.push(`slides back onto ${his} feet and`);
				}
				t.push(`turns to greet you, ${his} pretty rear only partially concealing ${his} asshole in the mirror.`);
			}

			t.push(`\n\n`);
			t.push(Spoken(s, `"Hi ${Master},"`));
			t.push(`${he} ${say}s cheerfully.`);
			t.push(Spoken(s, `我刚刚注意到我的屁股发生了多大的变化。我每天都检查它，但有一段时间没真正好好看过它了，你知道吗？以前是那么紧，而现在`));
			if (s.anus > 2) {
				t.push(Spoken(s, `I've got a rear pussy."`));
			} else {
				t.push(Spoken(s, `it's obviously a fuckhole."`));
			}
			if (s.belly >= 300000) {
				t.push(`${He} struggles to hike ${his} knee over ${his} 极度怀孕却不失去平衡。`);
			} else {
				t.push(`${He} turns to face the mirror,`);
				if (s.belly >= 10000) {
					t.push(`慢慢地将一条膝盖抬到面前的浴室台面上，同时给 ${his}`);
					if (s.belly >= 10000) {
						if (s.bellyPreg >= 3000) {
							t.push(`pregnancy`);
						} else {
							t.push(`greatly bloated middle`);
						}
						t.push(`room to hang.`);
					}
				} else {
					t.push(`hiking one knee up onto the bathroom counter in front of it.`);
				}
			}
			t.push(`${He}`);
			if (s.butt > 6) {
				t.push(`伸手绕过去把一侧臀瓣拨开，开始公然眨动 ${his} anus for`);
				if (hasAnyArms(s)) {
					t.push(`you, using ${his}`);
					if (hasBothArms(s)) {
						t.push(`other`);
					}
					t.push(`hand to`);
					if (s.nipples !== "fuckable") {
						t.push(`tweak`);
					} else {
						t.push(`finger`);
					}
					t.push(`a nipple.`);
				} else {
					t.push(`you.`);
				}
			} else if (s.butt > 3) {
				t.push(`spreads ${himself} and starts blatantly winking ${his} anus for`);
				if (hasAnyArms(s)) {
					t.push(`you, using ${his} ${hands} to`);
					if (s.nipples !== "fuckable") {
						t.push(`tweak`);
					} else {
						t.push(`finger`);
					}
					t.push(`${his} nipples.`);
				} else {
					t.push(`you.`);
				}
			} else {
				t.push(`cocks ${his} hips again and starts blatantly winking ${his} anus for you`);
				if (hasAnyArms(s)) {
					t.push(`you, using ${his} ${hands} to`);
					if (s.nipples !== "fuckable") {
						t.push(`tweak`);
					} else {
						t.push(`finger`);
					}
					t.push(`${his} nipples.`);
				} else {
					t.push(`you.`);
				}
			}
			if (s.analArea > 3) {
				t.push(`The huge area of ${skinDesc} anus around ${his} 真正的孔洞确实把目光吸引向它的中心，尽管那种 ${he}'s using ${his} 以括约肌作为挑逗确实增强了效果。`);
			}
			t.push(Spoken(s, `"请, ${Master},"`));
			if (s.fetish === "buttslut") {
				t.push(`${he} begins to beg.`);
				t.push(Spoken(s, `"我迫不及待地想感受${V.PC.dick !== 0 ? 'your cock' : 'you'}在我体内。"`));
			} else {
				t.push(`${he} ${say}s.`);
				t.push(Spoken(s, `"Use me."`));
			}
			return t.join(" ");
		},
		prereqs: [
			s => s.fetish !== Fetish.MINDBROKEN,
			s => s.devotion > 50,
			s => s.trust > 50,
			canTalk,
			canWalk,
			canSee,
			canHear,
			s => s.anus.isBetween(1, 4),
			s => s.analArea > 1
		]
	},
	{
		getGreeting: (s) => {
			const {
				His, He, he, his, him, himself
			} = getPronouns(s);
			const {title: Master} = getEnunciation(s);
			const PC = V.PC;
			// SRC resistantAnalVirgin
			let r = [];
			r.push(`${s.slaveName} has never had anything significant up ${his} ass. Living in ${V.arcologies[0].name}, ${he} can'我忽略了肛交是大多数奴隶的一部分' lives. ${He}`);
			if (canSee(s)) {
				r.push(`witnesses`);
			} else if (canHear(s)) {
				r.push(`hears`);
			} else {
				r.push(`thinks about`);
			}
			r.push(`sodomy several times a day, at least.`);
			r.push('\n\n');
			r.push(`Lately, you've noticed that ${he} reacts to these`);
			if (canSee(s)) {
				r.push(`sights`);
			} else if (canHear(s)) {
				r.push(`sounds`);
			} else {
				r.push(`thoughts`);
			}
			r.push(`with a well-concealed flash of apprehension. It seems ${he}'s figured out that ${he} 可能需要开始承担 ${his} little`);
			if (V.seeRace === 1) {
				r.push(s.race);
			}
			r.push(`butt someday, and isn't enthusiastic about the prospect. You could probably exploit this.`);
			return r.join(" ");
		},
		prereqs: [
			s => s.fetish !== Fetish.MINDBROKEN,
			s => s.devotion < -20,
			s => s.trust >= -20,
			s => s.anus === 0
		]
	},
	{
		getGreeting: (s) => {
			const {
				His, He, he, his, him, himself
			} = getPronouns(s);
			const belly = bellyAdjective(s);
			const arms = hasBothArms(s) ? `arms` : `arm`;
			// SRC torpedoSqueeze
			let r = [];
			r.push(`The penthouse bathroom has a long counter and mirror arrangement with many sinks, so a number of slaves can get ready at once. During those moments of the day when`);
			if (slaveCount() > 10) {
				r.push(`many`);
			} else {
				r.push(`more than one`);
			}
			r.push(
				`其中一些人刚被唤醒并淋浴完毕，正匆忙打扮自己，这一排洗手池呈现出生态建筑中较为悦目的景象之一：间距整齐的一排奴隶臀部，以及镜中映出的一排与之相称的胸部。${s.slaveName}尤其令人印象深刻。${His}`
			);
			if (s.boobs > 4000) {
				r.push(`monstrous`);
			} else if (s.boobs > 2000) {
				r.push(`huge`);
			} else {
				r.push(`big`);
			}
			r.push(`鱼雷般形状的乳房向前突出很长一段，当 ${he}'这样赤身裸体地直立站着。`);
			r.push(`\n\n`);
			r.push(`随着 ${his}`);
			if (s.belly >= 100000) {
				if (s.bellyPreg >= 1500) {
					r.push(`${belly} pregnant`);
				} else {
					r.push(belly);
				}
				r.push(`belly`);
			} else if (s.weight > 130) {
				r.push(`fat belly`);
			} else if (s.belly >= 10000) {
				if (s.bellyFluid >= 10000) {
					r.push(`${s.inflationType}-stuffed`);
				} else if (s.bellyPreg >= 1500) {
					r.push(`enormously pregnant`);
				} else {
					r.push(`enormously distended`);
				}
				r.push(`belly`);
			} else if (s.weight > 30) {
				r.push(`soft belly`);
			} else if (s.belly >= 1500) {
				if (s.bellyFluid >= 1500) {
					r.push(`${s.inflationType}-filled`);
				} else if (s.bellyPreg >= 1500) {
					r.push(`pregnant`);
				} else {
					r.push(`implant rounded`);
				}
				r.push(`belly`);
			} else if (s.muscles > 30) {
				r.push(`ripped abs`);
			} else if (s.muscles > 5) {
				r.push(`toned stomach`);
			} else {
				r.push(`middle`);
			}
			r.push(`抵着柜台边缘，当 ${he} leans forward a little to`);
			if (s.makeup !== 0) {
				r.push(`finish ${his} makeup,`);
			} else {
				r.push(`apply lotion to ${his} face,`);
			}
			r.push(`${his} ${s.nipples} nipples are`);
			if (s.boobs > 6000) {
				r.push(`pressed against the mirror.`);
			} else if (s.boobs > 4000) {
				r.push(`almost brushing the mirror.`);
			} else if (s.boobs > 2000) {
				r.push(`halfway to the mirror.`);
			} else {
				r.push(`over the sink.`);
			}
			r.push(`${He}'s concentrating on ${his} task, and every little motion of ${his} ${arms} makes ${his} 格外尖挺的乳房微微晃动。`);
			return r.join(" ");
		},
		prereqs: [
			s => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			hasAnyLegs,
			s => s.assignment !== Job.QUARTER,
			s => s.boobs > 600,
			s => s.boobShape === "torpedo-shaped",
			s => s.devotion >= -50,
		]
	},
	{
		getGreeting: (s) => {
			const {
				He, he, his, him
			} = getPronouns(s);
			const {title: Master} = getEnunciation(s);
			// SRC fearfulHumiliation
			let r = [];
			r.push(`即便 ${he} 还不是一个真正忠心的性奴, ${s.slaveName} generally obeys orders. ${He} 每当被下达任何性命令时都会羞得满脸通红，但 ${his} 对羞辱的真实感受会变得清晰，当 ${he} is ordered to serve in front of others, even other slaves. It sometimes seems the number of people watching ${him} 被爱抚、被使用或被操会直接缩短……之间的距离 ${him} and ${his} 下一次脸红甚至抽泣的高潮。`
			);
			r.push(`\n\n`);
			r.push(`你考虑是否要证明……的深度 ${his} humiliation to ${him}, 或者也许在设定……之前使用诱饵调包策略 ${him} out for public use.`
			);
			return r.join(" ");
		},
		prereqs: [
			s => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			hasAnyLegs,
			canTalk,
			canHear,
			s => s.fetish === "humiliation",
			s => s.devotion <= 50,
			s => s.devotion >= -20,
			s => canDoAnal(s) || canDoVaginal(s),
			s => s.anus !== 0,
			s => s.vagina !== 0,
		]
	},
	{
		getGreeting: (s) => {
			const {
				His, He, he, his, him, himself
			} = getPronouns(s);
			const {title: Master} = getEnunciation(s);
			const belly = bellyAdjective(s);
			// SRC soreAss
			let r = [];
			r.push(`One night, you see ${s.slaveName}`);
			if (!hasAnyLegs(s)) {
				r.push(`scooting ${himself} from side to side uncomfortably,`);
			} else if (s.heels === 1 && shoeHeelCategory(s) === 0) {
				r.push(`crawling gingerly,`);
			} else if (shoeHeelCategory(s) > 1) {
				r.push(`tottering along painfully,`);
			} else {
				r.push(`walking a little funny,`);
			}
			r.push(`as though ${he} has a sore butt. You call ${him} over to inspect ${his} backdoor to see if ${he} needs care,`);
			if (!hasAnyLegs(s)) {
				r.push(`and set ${his} helpless body down, spreading ${his} buttocks to examine ${his} 肛门。`);
			} else {
				r.push(`and order ${him} to spread ${his} 为您撅起臀部，以便您检查 ${his} 肛门。`);
			}
			r.push(`${His} 屁眼还好，只是被狠狠地操得有点疼。 ${He} 顺从着您，但当您探入时 ${him} gently with a finger,`);
			if (!canTalk(s) && (!hasAnyArms(s))) {
				r.push(`${he} wriggles desperately and turns to mouth "弄疼${getWrittenTitle(s)}了，求你别肛奸我" at you.`);
			} else if (!canTalk(s)) {
				r.push(`${he} gestures desperately, telling you ${his} 屁股疼，央求您别操屁眼 ${him}.`);
			} else {
				r.push(
					`${he} bursts out,`,
					Spoken(s, `"${Master}，我的屁股好痛！请不要用我的屁股，${Master}。求你了。"`)
				);
			}
			return r.join(" ");
		},
		prereqs: [
			s => s.fetish !== Fetish.MINDBROKEN,
			s => s.devotion <= 50,
		]
	},
	{
		getGreeting: (s) => {
			const {
				He, he, his, him, himself
			} = getPronouns(s);
			const {say, title: Master} = getEnunciation(s);
			const desc = SlaveTitle(s);
			const PC = V.PC;
			// SRC devotedEducated
			let t = [];
			t.push(`${s.slaveName} comes before you for a routine inspection. The ${desc} is a well-educated and obedient slave. Though ${he} performs ${his} 尽心尽力地履行职责，并尽己所能 ${his} abilities, slave life is not particularly conducive to straining an individual's brainpower. You happen to run into ${s.slaveName} 在顶层公寓的走廊里，那里 ${he} takes the opportunity to wordlessly signal ${he} 想要引起你的注意。`);
			if (canTalk(s)) {
				t.push(`"${Master}," ${he} ${say}s. "${Spoken(s, `I really enjoy my role as your slave, but I just don't feel like my new life stimulates me.`)}" ${He} blushes prettily at ${his} choice of words before continuing, "${Spoken(s, `Stimulate my mind, I mean.`)}"`);
			} else {
				t.push(`${He} 使用手势请求原谅，并解释说虽然 ${he} 享受作为你奴隶的生活，但 ${he} 并不觉得 ${his} 在你的摩天大楼中扮演的新角色允许 ${him} 像刺激 ${his} 身体那样经常刺激 ${his} 的心智。`);
			}
			return t.join(" ");
		},
		prereqs: [
			s => s.fetish !== Fetish.MINDBROKEN,
			s => (canWalk(s) || (canMove(s) && s.rules.mobility === "permissive")),
			hasAnyArms,
			canTalk,
			s => s.devotion > 50,
			s => s.intelligence + s.intelligenceImplant > 50,
			s => s.intelligenceImplant >= 15,
			s => s.accent < 4
		]
	},
	{
		getGreeting: (s) => {
			const {
				He, he, His, his, him
			} = getPronouns(s);
			const belly = bellyAdjective(s);
			const PC = V.PC;
			// SRC obedientBitchy
			let t = [];
			t.push(`${s.slaveName} 是一个不错的奴隶，已经被很好地驯服，总体上也很听话。然而，${he} 仍然保留着尖刻的舌头。虽然 ${he} 已经以 ${his} 相当大的代价学会了不再对你表现出 ${his} 那种傲慢的态度，${he} 仍然会侮辱你的其他奴隶，更糟糕的是，${he} 会对 ${he} 遇到的公众成员出言讽刺。你已经尝试解决这个问题，但至今仍未解决。然而今天，${he} 越过了底线。你正在办公室里与一位受人尊敬的女性奴隶毒品批发商做生意。这位女性年近五十，虽然她是个热衷于整容的人，但她允许自己的头发变得令人赏心悦目的银灰色。经过你的办公室时，${s.slaveName} 明显地评论了她看起来有多老`);
			if (canStand(s)) {
				t.push(`another slave.`);
			} else {
				t.push(`${his} aide.`);
			}
			t.push(`女商人眼中闪过一丝怒意。`);
			return t.join(" ");
		},
		prereqs: [
			s => s.fetish !== Fetish.MINDBROKEN,
			canTalk,
			canSee,
			s => s.behavioralFlaw === "bitchy",
			s => s.devotion > 20,
			s => s.trust >= -20
		]
	},
	{
		getGreeting: (s) => {
			const {
				He, he, His, his, him, himself
			} = getPronouns(s);
			const {hisA} = getPronouns(assistant.pronouns().main).appendSuffix('一个');
			const {title: Master} = getEnunciation(s);
			const desc = SlaveTitle(s);
			const PC = V.PC;
			// SRC cockfeederResistance
			let t = [];
			t.push(`你开始一天的工作时，助手暂停了对商业事务的审阅，报告说${s.slaveName}不肯接受厨房里阳具喂食器提供的${his}早餐。没有其他紧急事务，你便下楼去处理情况。${s.slaveName}正以正确的喂食姿势，${hasBothLegs(s) ? `${his} knees` : "地面"} 在一台喂食操机前。不过，${He} 并不是为了 ${his} 的早餐而吸吮它。${He} 似乎还没完全清醒，并且正带着隐约的厌恶 ${canSee(s) ? "regarding" : "touching"} 那根 ${he} 本应为了食物而吸吮的大假阳具。${His} ${s.faceShape} 的脸皱成了疲惫而厌恶的表情。`);
			t.push(`\n\n`);
			t.push(`当你进来时，${He}转向你，并${canSee(s) ? "seeing" : "realizing"}那是你，${he}`);
			if (canTalk(s)) {
				t.push(`mumbles unhappily, "${Spoken(s, `请, ${Master}, 求你了，我能就正常吃一天饭吗？ This is, um, kind of gross.`)}"`);
			} else {
				t.push(`用犹豫的手势请求你今天让 ${him} 正常进食。${His} 的手${hasBothArms(s) ? "s become" : " becomes"} 在面对 ${his} 面部的阴茎时非常激动，这似乎让 ${he} 觉得非常恶心。`);
			}
			return t.join(" ");
		},
		prereqs: [
			s => s.fetish !== Fetish.MINDBROKEN,
			canStand,
			hasAnyArms,
			s => s.devotion <= 20 && s.devotion >= -50,
			s => s.trust >= -20,
			s => s.fetish !== "cumslut"
		]
	},
	{
		getGreeting: (s) => {
			const {
				He, he, His, his, him, himself
			} = getPronouns(s);
			const {hisA} = getPronouns(assistant.pronouns().main).appendSuffix('一个');
			const {title: Master} = getEnunciation(s);
			const desc = SlaveTitle(s);
			const belly = bellyAdjective(s);
			const PC = V.PC;
			// suppositoryResistance
			let t = [];
			t.push(`当你开始新的一天时，你的助手暂停了对商业事务的审查，报告说${s.slaveName}不接受${his}从厨房的阴茎喂食者那里提供的药物。没有其他紧急的事情，你下楼去处理这个问题。${s.slaveName}正站在${he}应该去取${his}药物的地方前面。那是一个小垫子，${he}应该跪在上面，一个fuckmachine被安置在那里，一旦${he}跪下，就会插入${his}的肛门。${He}还没有完全醒来，只是站在那里，${canSee(s) ? "viewing" : "feeling"}看着这个装置，脸上带着模糊的厌恶表情。${He}正面对着它，${his}`);
			if (s.butt > 6) {
				t.push("massive behind");
			} else if (s.butt > 3) {
				t.push("beautiful bottom");
			} else {
				t.push("cute butt");
			}
			t.push("指向与应该插入它的机器完全相反的方向。");
			t.push(`\n\n`);
			t.push(`当你进来时，${He}转向你，并${canSee(s) ? "seeing" : "realizing"}那是你，${he}`);
			if (canTalk(s)) {
				t.push(
					`mumbles unhappily,`,
					Spoken(s, `"请, ${Master}, can I just take a shot? 被……你知道的，被人肛奸，呃，已经够糟糕了。"`)
				);
			} else {
				t.push(`用迟疑的手势恳求你让 ${him} take ${his} drugs normally. ${He} 试图用手势解释 ${he} thinks ${he} 从人类那里得到的肛交已经够了，不必每天早上被机器操屁眼。`);
			}
			return t.join(" ");
		},
		prereqs: [
			s => s.fetish !== Fetish.MINDBROKEN,
			canStand,
			hasAnyArms,
			s => s.devotion <= 20 && s.devotion >= -50,
			s => s.trust >= -20,
			s => s.fetish !== "buttslut"
		]
	},
	{
		getGreeting: (s) => {
			const {
				His, He, he, his, him, himself
			} = getPronouns(s);
			const {title: Master} = getEnunciation(s);
			const belly = bellyAdjective(s);
			const PC = V.PC;
			// SRC hatesOral
			let r = [];
			r.push(`${s.slaveName}在你的服务中已经足够长的时间，知道对大多数奴隶来说，口交是日常生活的一部分，而且大多数奴隶不仅被要求忍受精液，还必须吞咽每一滴、舔舐每一寸、用嘴唇和舌头去亲吻那些喷射而出的黏稠液体——或者至少能令人信服地假装享受那种被灌入喉咙、被强迫吞咽的羞辱与快感。${He}的`);
			if (canSee(s)) {
				r.push(`见过精液溅在其他奴隶脸上，积聚在他们的嘴里，从他们的肛门滴落，然后被其他奴隶舔掉。`);
			} else if (canHear(s)) {
				r.push(`听到精液溅到其他奴隶脸上，听到他们嘴里发出的声音，从他们的肛门滴落，还有更多。`);
			} else {
				r.push(`曾在${his}的皮肤和${his}的嘴唇上感觉到精液，总是出于强迫或意外。`);
			}
			r.push(`从${s.slaveName}对这些行为的近期反应来看，${he}对口交整体感到极度恶心，尤其是精液的味道和触感令其反胃至极。从你的角度来看，这可能是${him}需要克服的缺陷，也可能是你可以利用的弱点——比如强迫其吞咽大量精液，或在其口中塞入沾满精液的物品，以彻底摧毁其最后的尊严与抵抗意志。`);
			return r.join(" ");
		},
		prereqs: [
			s => s.fetish !== Fetish.MINDBROKEN,
			s => s.devotion <= 50,
			s => s.sexualFlaw === "hates oral",
		]
	},
	{
		getGreeting: (s) => {
			const {
				He, he, his, himself, him
			} = getPronouns(s);
			const {title: Master} = getEnunciation(s);
			// SRC REBusyArcade
			let r = [];
			r.push(`你拱廊中的奴隶并不会被永久禁闭在该设施内，因为始终让他们保持一个姿势会对他们的健康产生负面影响。他们会被放出来锻炼、吃饭、洗澡和睡觉，但除此之外没有别的。你偶尔会在他们这样做时检查他们，以确保他们严酷的生活对他们来说没有不适当的艰难。有一天你正这样做时，${s.slaveName}在${he}看到你的瞬间把${himself}狠狠地扔到了你面前的地上，那具身体重重砸在冰冷的地面上，发出一声沉闷的撞击声，双腿扭曲着，尿液从紧绷的双腿之间渗出，顺着地面流淌，散发出刺鼻的气味。你冷冷地注视着那具被丢弃的躯体，等待着它颤抖着爬起来，继续承受你施加的屈辱与支配。`);
			r.push(`面朝地面，${he}`);
			if (!canTalk(s)) {
				r.push(`gestures`);
				if (hasAnyArms(s)) {
					r.push(`与${hasBothArms(s) ? "shaking hands" : "a shaking hand"}`);
				} else {
					r.push(`以${he}所能做到的有限程度`);
				}
				r.push(`that ${he} cannot take any more. ${He} begs you abjectly to let ${him} 走出街机厅，并承诺如果你这么做就做一个完美的性奴隶。`);
			} else {
				if (SlaveStatsChecker.checkForLisps) {
					r.push(`lisps through tears`);
				} else {
					r.push(`sobs,`);
				}
				r.push(`"${Master}, ${Spoken(s, "求你了，我受不了了。放我出去吧。我什么都愿意做")}, ${Master}. I'll love you forever, ${Master} — ${Spoken(s, "只要别让我再回到里面去")} that wall."`);
			}
			return r.join(" ");
		},
		prereqs: [
			s => s.fetish !== Fetish.MINDBROKEN,
			s => canMove(s) || hasAnyLegs(s),
			s => s.devotion < 45
		]
	},
	{
		getGreeting: (s) => {
			const {
				His, hers, He, he, his, him, himself, woman, girl, loli
			} = getPronouns(s);
			const {title: Master, say} = getEnunciation(s);
			const belly = bellyAdjective(s);
			const PC = V.PC;
			const phallus = PC.dick === 0 ? "phallus" : "cock";
			// SRC devotedShortstack
			let t = [];
			t.push(`${s.slaveName}来到你面前接受例行检查。那`);

			if ((s.height > 130) && (s.boobs > 800)) {
				t.push(`shortstack`);
			} else if ((s.height > 130) && (s.boobs < 600)) {
				t.push(`petite`);
			} else {
				t.push(`short`);
			}
			if (s.belly >= 10000) {
				if (s.bellyPreg >= 3000) {
					t.push(`and heavily pregnant`);
				} else {
					t.push(`and ${belly} bellied`);
				}
			} else if (s.bellyPreg >= 1500) {
				t.push(`pregnant`);
			}
			if (s.physicalAge > 30) {
				t.push(`${woman}`);
			} else if (s.physicalAge > 17) {
				t.push(`${girl}`);
			} else if (s.physicalAge > 12) {
				t.push(`teen`);
			} else {
				t.push(`${loli}`);
			}
			t.push(`尽管${his}身材娇小，看起来依然不错。当${he}抬起${his}时`);
			if (hasBothArms(s)) {
				t.push(`arms`);
			} else {
				t.push("arm");
			}
			t.push(`为了在你注视下接受检查，${his}把头抬高，但${his}${s.hColor}头发的头顶甚至都够不到你的胸部。尽管你和${hers}之间身高存在差异，但你注意到${his}的脸颊上明显泛起了羞愧的红晕。`);
			if (canSee(s)) {
				t.push(`${His} 的 ${App.Desc.eyesColor(s)} 向上抬起看向你，但 ${he} 还必须同时仰起 ${his} 的头才能迎上你的目光。`);
			} else if (canHear(s)) {
				t.push(`${His} 的耳朵听到你发出的一点细微声响而竖起，随后${he} 抬起${his} 的头，让${his} 失明的双眼迎上你的目光。`);
			} else {
				t.push(`${He}凭训练和经验知道你的身高，并利用这一点精确地抬起${his}的头，使你的目光正好与${his}的脸直接相对。`);
			}
			if (!canTalk(s)) {
				t.push(`${He} 用手势请求你的原谅，即使 ${he} 继续泛起红晕，并解释道 ${he} doesn't understand why you keep ${him} 在您的顶层公寓里，明明您的生态建筑中有那么多高挑美丽的奴隶。 ${He} 停顿了一下，有些羞愧地挪了挪身子，然后打手语表示 ${he} 觉得自己的身体可以更适于取悦您。`);
			} else {
				t.push(`"${Master}，"${he}${say}们。`);
				t.push(Spoken(s, `“整座生态建筑里有那么多高挑美丽的奴隶，为什么您还要把像我这样矮小又相貌平平的奴隶留在顶层公寓里？”`));
				t.push(`${He} 在你的注视下有些羞愧地来回挪动，随后低声说道，`);
				t.push(Spoken(s, `"当然，他们的身体更适合取悦你。"`));
			}
			return t.join(" ");
		},
		prereqs: [
			s => s.height < (Height.mean(s) * 0.95),
			s => s.physicalAge > 12,
			s => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			canStand,
			s => s.trust <= 95,
			s => s.devotion > 20,
		]
	},
	{
		getGreeting: (s) => {
			const {
				His, He, he, his, him
			} = getPronouns(s);
			const {title: Master, say} = getEnunciation(s);
			const belly = bellyAdjective(s);
			const PC = V.PC;
			// SRC cowMilking
			let r = [];
			r.push(
				`处理完一件小事后，你正返回办公室，途中遇到${s.slaveName}，对方正前往顶层公寓的挤奶器。`);
			if (s.assignment === Job.MILKED) {
				r.push(`Though it's ${his} job to be a human cow, ${he}'s allowed to roam as ${he} pleases when ${he}'不在被挤奶、进食或忙于其他事情的时候，而且 ${he} must have been elsewhere.`);
			} else {
				r.push(`${He}没有被安排做全职人牛，因为${his}的主要精力放在${s.assignment}上，但${he}仍然必须定期去挤奶器那里。`);
			}
			r.push(`无论如何，${he}显然急需一次挤奶。${He}正匆忙地和${his}一起行动。`);
			if (s.boobs > 4000) {
				r.push(`absurd`);
			} else {
				r.push(`heavy`);
			}
			r.push(`双臂拢住乳房，拼命遮挡，以免走路时晃动带来的不适。`);
			r.push(`\n\n`);
			if (canSee(s)) {
				r.push(`Seeing`);
			} else {
				r.push(`Noticing`);
			}
			r.push(`你，${he}突然停下，然后皱眉，因为${his}充满乳汁的乳房停止了晃动。`);
			if (!canTalk(s)) {
				r.push(`${He} 做出顺从的问候手势，随后犹豫起来，捕捉到 ${his} lower lip cutely behind ${his} upper teeth. Then ${he} politely asks if you would milk ${him}.`);
			} else {
				r.push(
					Spoken(s, `"Hi ${Master},"`),
					`${he} ${say}s 致意，随后犹豫了一下，可爱地把${his}的下唇收在${his}的上牙后面。`,
					Spoken(s, `“呃，你能帮我挤奶吗？”`)
				);
			}
			if (s.fetish === "boobs") {
				r.push(`这个毫无顾忌地痴迷于乳房的奶牛很少错过请求乳房性交或任何类似事情的机会。像让你从 ${his} 的乳头中挤出 ${milkFlavor(s)} 的牛奶这样亲密的事情肯定符合要求。`);
			} else {
				r.push(`${He}并不是特别迷恋胸部，但对${him}来说，挤奶仍然是一项情感上非常重要的活动；持续泌乳的神经化学效应非常强烈。${He}如此忠于你，以至于${he}可能认为这是一个令人安心的亲密行为。`);
			}
			return r.join(" ");
		},
		prereqs: [
			s => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			hasAnyLegs,
			canTalk,
			s => s.lactation > 0,
			s => s.boobs > 800,
			s => s.devotion > 20,
			s => s.trust > 20,
		]
	},
	{
		getGreeting: (s) => {
			const {His, He, he, his, him, himself} = getPronouns(s);
			const belly = bellyAdjective(s);
			// SRC devotedNympho
			let r = [];
			r.push(`今天检查日程的第一项是 ${s.slaveName}。当 ${he} 拖着笨拙的步伐走进你的办公室时，很明显这个可怜的性瘾奴隶自醒来后还没有得到释放。 ${His} 非常强烈的性欲让 ${his} 的兴奋达到了高潮。`);
			r.push(`\n\n`);
			r.push(`${He}走起路来姿势别扭，因为${he}欲火焚身得难受。${His}`);
			switch (s.nipples) {
				case "tiny":
					r.push(`小小的乳头变得非常坚硬。`);
					break;
				case "flat":
					r.push(`被拉伸的乳头，通常与${his}的乳晕平齐，现在变得坚硬且突出。`);
					break;
				case "puffy":
					r.push(`肿胀的乳头变得充血且坚硬。`);
					break;
				case "partially inverted":
					r.push(`乳头，通常与 ${his} 乳晕平齐，现在完全挺立。`);
					break;
				case "inverted":
					r.push(`乳头，通常完全内陷，现在却完全外露；这一定是个痛苦的过程。`);
					break;
				case "huge":
					r.push(`巨大的乳头又大又硬，${he}甚至可能用它们来穿透某人。`);
					break;
				case "fuckable":
					r.push(`可被 fuck 的乳头几乎肿胀到无法打开。`);
					break;
				default:
					r.push(`乳头因不适的硬度而突出。`);
			}
			if (s.chastityPenis) {
				r.push(`${His} 贞操笼因充血膨胀的阴茎而看起来快要爆开。`);
			} else if (s.dick > 4 && canAchieveErection(s)) {
				r.push(`${His} 巨大的勃起物在 ${him} 面前随着 ${he} 的移动来回摆动，每次迈步时，它的头部都在空中划出一道长长的弧线。`);
			} else if (s.dick > 2 && canAchieveErection(s)) {
				r.push(`${His} 的阴茎在 ${him} 面前摇晃，随着 ${he} 的移动，它的头随着每一步淫荡地上下摆动。`);
			} else if (canAchieveErection(s)) {
				r.push(`${His}的勃起如此微小，以至于在${he}移动时，它直直地挺立着，显得格外无助。`);
			} else if (s.dick > maxErectionSize(s)) {
				r.push(`${His} 过大的阴茎已经膨胀到 ${his} 身体所能承受的极限。`);
			} else if (s.dick > 0) {
				r.push(`${He}的实际上已经部分竖起，尽管有${his}的无能，这是对${his}需求的显著证明。`);
			} else if (s.chastityVagina) {
				r.push(`${His} 的贞带正随着 ${he} 的移动积极地折磨着 ${him}。`);
			} else if (s.labia > 1) {
				r.push(`${His} 平时就很大的阴唇比平时更加突出，因渴望而肿胀。`);
			} else if (s.clit > 3) {
				r.push(`${His} 肉茎状的阴蒂挺直而坚硬，随着 ${he} 的动作突显出来。`);
			} else if (s.clit > 1) {
				r.push(`${His} 的巨大、敏感的阴蒂在 ${he} 动作时正折磨着 ${him}。`);
			} else if (s.vagina === -1) {
				r.push(`${He}没有生殖器可以变硬或湿润，但${his}的姿势无疑表明，没有什么比被${he}的肛门插得更深更让${his}渴望的了。`);
			} else {
				r.push(`${His} 裙子湿透了，女性的欲望痕迹在 ${his} 大腿内侧闪闪发亮。`);
			}
			r.push(`当${he}踉跄着停在你的书桌前时，`);
			if (s.chastityPenis) {
				r.push(`对${his}阴茎的压力终于开始`);
			} else if (s.dick > 4 && canAchieveErection(s)) {
				r.push(`${his} 巨大的阴茎在空气中移动`);
			} else if (s.dick > 2 && canAchieveErection(s)) {
				r.push(`${his}的阴茎拍打在${his}的腹部，而`);
			} else if (canAchieveErection(s)) {
				r.push(`${his}细小的阴茎一时被困在${his}双腿之间，这`);
			} else if (s.dick > 6) {
				r.push(`${his} 运动 ${his} 巨大的阴茎 对抗 ${his} 身体。`);
			} else if (s.dick > 0) {
				r.push(`${his} 松软的阴茎击打 ${his} 的大腿，这`);
			} else if (s.chastityVagina) {
				r.push(`与${his}生殖器的摩擦终于开始`);
			} else if (s.labia > 1) {
				r.push(`这让${his}的大腿并拢得足够紧，以至于这`);
			} else if (s.clit > 3) {
				r.push(`${his} 巨大的阴蒂在空气中移动`);
			} else if (s.clit > 1) {
				r.push(`刺激${his}的阴蒂足够让其`);
			} else if (s.vagina === -1) {
				r.push(`${his}的动作让${his}臀部夹紧，恰好箍住${his}敏感的屁穴，并且`);
			} else {
				r.push(`${his} motion`);
			}
			r.push(`提供足够的刺激使${he}达到高潮。${His}`);
			if (hasAnyArms(s)) {
				if (hasBothArms(s)) {
					r.push(`双手在${his}身侧握成拳头`);
				} else {
					r.push(`手在${his}身侧握成拳头`);
				}
				r.push(`and ${his}`);
			}
			r.push(`躯干不由自主地向前倾，`);
			if (s.chastityPenis) {
				r.push(`一滴精液从 ${his} 的笼子中渗出。`);
			} else if ((s.balls > 3 && s.hormoneBalance < -20) || s.balls >= 10) {
				r.push(`一股荒谬的、压抑已久的精液喷涌而出`);
				if (s.dick > 0) {
					r.push(`and onto the floor.`);
				} else {
					r.push(`位于${his}毫无特征的裆部上的小孔。`);
				}
			} else if (canAchieveErection(s)) {
				r.push(`一股强烈的精液喷射而出，落在地板上。`);
			} else if (s.vagina === -1 && s.dick === 0) {
				r.push(`从${his}那无特色的阴部小孔中渗出一点液体。`);
			} else if (s.balls > 0 && s.dick > 0 && !canAchieveErection(s)) {
				r.push(`${his} 软蛋向上抽动并射出大量精液。`);
			} else if (s.dick > 0) {
				if (s.prostate > 1) {
					r.push(`a large spurt of`);
				} else {
					r.push(`a few drops`);
				}
				r.push(`稀薄的精液从${his}的龟头处溅散。`);
			} else if (s.vagina > 1) {
				r.push(`${his}的大阴唇周围的强健肌肉因力量而明显收缩，当${he}喷出一股女精到${his}的腿上和地板上时。`);
			} else if (s.lactation > 1) {
				r.push(`a surprising`);
				if (s.nipples !== "fuckable") {
					r.push(`jet`);
				} else {
					r.push(`gush`);
				}
				r.push(`从${his}的两个乳头中流出的${milkFlavor(s)}奶。`);
				s.lactationDuration = 2;
				s.boobs -= s.boobsMilk;
				s.boobsMilk = 0;
			} else if (s.lactation > 0) {
				r.push(`一滴滴${milkFlavor(s)}奶`);
				if (s.nipples !== "fuckable") {
					r.push(`出现在${his}母亲般的乳头上，然后被扔到地板上。`);
				} else {
					r.push(`从每个 ${his} 胸部乳头跑开，并沿着 ${his} 乳房向下。`);
				}
				s.lactationDuration = 2;
				s.boobs -= s.boobsMilk;
				s.boobsMilk = 0;
			} else if (s.belly >= 2000) {
				if (s.bellyFluid >= 2000) {
					r.push(`迫使${him}发出一声低吼，当${he}弯曲着身体抵在${his}${belly}${s.inflationType}充满的腹部上`);
					if (s.vagina > -1) {
						r.push(`squirting a`);
						if (s.prostate > 0) {
							r.push(`a large spurt of`);
						} else {
							r.push(`little jet`);
						}
						r.push(`of girlcum`);
						if (s.inflationMethod === 2) {
							r.push(`来自${his}的阴道和一点${s.inflationType}来自${his}的肛门`);
						} else {
							r.push(`顺着${his}的双腿向下，并`);
						}
						r.push(`onto the floor.`);
					} else {
						if (s.inflationMethod === 2) {
							r.push(`随着 ${his} 下半身的肌肉因这股力道明显收缩，从 ${his} 的屁股里喷出一小股 ${s.inflationType}。`);
						} else {
							r.push(`随着${his}下身的肌肉因这股力道而明显地收缩。`);
						}
					}
				} else {
					r.push(`在${he}弯身抵住${his}的${belly}时，逼得${him}发出一声闷哼`);
					if (s.bellyPreg >= 2000) {
						r.push(`pregnant`);
					}
					r.push(`belly`);
					if (s.vagina > -1) {
						r.push(`squirting a`);
						if (s.prostate > 0) {
							r.push(`a large spurt of`);
						} else {
							r.push(`little jet`);
						}
						r.push(`将阴精弄到${his}的腿上和地板上。`);
					} else {
						r.push(`随着${his}下身的肌肉因这股力道而明显地收缩。`);
					}
				}
			} else if (s.vagina < 0) {
				r.push(`${his}下半身的肌肉随着这股力量明显收缩。`);
			} else {
				r.push(`squirting a`);
				if (s.prostate > 0) {
					r.push(`a large spurt of`);
				} else {
					r.push(`little jet`);
				}
				r.push(`将阴精弄到${his}的腿上和地板上。`);
			}
			r.push(`${He} 挺直身子，但这让 ${his}`);
			if (canSee(s)) {
				r.push(`${App.Desc.eyesColor(s)} 抬起头，直直望进你的眼睛，`);
			} else {
				r.push(`与你面对面，`);
			}
			r.push(`并且混合着释放、羞辱和顽皮的快感，因为你在${his}面前提前高潮了，${getWrittenTitle(s)}这产生了一阵余波，增加了地板上的混乱。`);
			return r.join(" ");
		},
		prereqs: [
			s => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			canWalk,
			canTalk,
			s => s.devotion > 50,
			s => s.anus > 0,
			s => s.vagina !== 0,
			s => s.assignment !== Job.QUARTER,
			s => canDoAnal(s) || canDoVaginal(s)
		]
	},
	{
		getGreeting: (s) => {
			const {
				His, He, he, his, him, himself, girl
			} = getPronouns(s);
			const {title: Master} = getEnunciation(s);
			const belly = bellyAdjective(s);
			// milkgasm
			let r = [];
			r.push(
				`${s.slaveName}被植入了缓释泌乳药物。${His}的泌乳与正常母亲的泌乳不同。是同样的东西，但产量要高得多。为了保持舒适，${s.slaveName}必须每隔一段时间使用挤奶器。`
			);
			if (s.assignment !== Job.MILKED) {
				r.push(`数小时，尽管 ${he} 并未被指派将产奶作为 ${his} 的主要工作。`);
			} else {
				r.push(`hours.`);
			}
			r.push(`再多一点，${he}就会痛得厉害；再少一点，就`);
			if (s.nipples === "inverted" || s.nipples === "fuckable") {
				r.push(`${his} ${milkFlavor(s)}的牛奶，积聚在${his} ${s.nipples}的乳头后面，让${him}痛苦不堪。`);
			} else {
				r.push(`${he} 一但 ${his} 的乳房受到最轻微的运动，就会开始自发地喷射乳液。`);
			}
			r.push(`\n\n`);
			r.push(`${He}在你工作时不断经过你的桌旁，在挤奶器和${his}其他任务之间来回走动。即使你不知道哪个是哪个，也很容易看出${he}正往哪边走。一个方向，${he}`);
			if (!canWalk(s)) {
				r.push(`crawls`);
			} else if (shoeHeelCategory(s) > 1) {
				r.push(`totters`);
			} else if (s.belly >= 10000) {
				r.push(`waddles`);
			} else {
				r.push(`walks`);
			}
			if (hasAnyArms(s)) {
				r.push(`小心翼翼地，托着${his}的乳房，用`);
				if (hasBothArms(s)) {
					r.push(`both hands`);
				} else {
					r.push(`${his} hand`);
				}
				if (s.belly >= 10000) {
					r.push(`and ${his} ${belly}`);
					if (s.belly >= 3000) {
						r.push(`pregnant`);
					} else {
						r.push(`rounded`);
					}
					r.push(`belly`);
				}
			} else {
				r.push(`小心翼翼地，尽 ${his} 所能让它们保持稳定`);
			}
			r.push(r.pop() + ",");
			if (s.nipples === "inverted") {
				r.push(`wincing`);
			} else {
				r.push(`滴出一点${milkFlavor(s)}的乳汁`);
			}
			r.push(`当${he}这样做的时候。相反地，${he}的表情明显放松，而${his}的乳房则明显下垂。`);
			return r.join(" ");
		},
		prereqs: [
			s => s.fetish !== Fetish.MINDBROKEN,
			canMove,
			s => s.devotion >= -20,
			s => (canDoAnal(s) || canDoVaginal(s)),
			s => s.lactation > 1,
			s => s.boobs > 500
		]
	},
	{
		getGreeting: (s) => {
			const {
				His, He, he, his, him, himself
			} = getPronouns(s);
			const {title: Master} = getEnunciation(s);
			const belly = bellyAdjective(s);
			const arms = hasBothArms(s) ? "arms" : "arm";
			const birthName = Spoken(s, s.birthName);
			const slaveName = Spoken(s, s.slaveName);
			// SRC notMyName
			let r = [];
			r.push(App.UI.DOM.slaveDescriptionDialog(s));
			r.push(`${s.slaveName}尚未屈服于你的意志。凭借你对奴隶的经验，你早就预料到${him}会趁机行使${his}剩余的独立性。你不需要等待太久。有一天，你给${him}下达了一些无关紧要的命令，自然地用${him}的奴隶名字${his}称呼${s.slaveName}。${He}回应道`);
			if (s.lips > 70) {
				r.push(`尖刻地透过 ${his} 吮吸阴茎的嘴唇，`);
			} else if (s.piercing.lips.weight + s.piercing.tongue.weight > 2) {
				r.push(`尖刻地透过 ${his} 穿了许多环的嘴唇，`);
			} else {
				r.push(`waspishly,`);
			}
			r.push(
				Spoken(s, `"${Master}，我叫 ${birthName}。"`),
				`${He}咬紧${his}牙关并`
			);
			if (canSee(s)) {
				r.push(`设法迎上你的目光而不退缩。`);
			} else {
				r.push(`以挑衅的目光迎上你的怒视。`);
			}
			return r.join(" ");
		},
		prereqs: [
			s => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			hasAnyLegs,
			canTalk,
			s => s.slaveName !== s.birthName,
			s => s.birthName !== "",
			s => s.devotion <= 20,
			s => s.trust >= -20,
		]
	},
	{
		getGreeting: (s) => {
			const {
				He, he, His, his, him, girl
			} = getPronouns(s);
			const {title: Master} = getEnunciation(s);
			const PC = V.PC;
			// SRC obedientAddict
			let t = [];
			t.push(`${s.slaveName}在食用${his}食物时，同时服用${his}的兴奋剂药片。这些药片与${his}的营养餐一起在厨房发放。当你经过时，正好看见${he}被发放${his}药物，你看到${him} ${canSee(s) ? "staring" : "gazing"}认真地盯着这颗看起来微不足道的小药片，长时间地握在${his}手中，仔细考虑着。当${he}意识到你在注视着时，${he}转向你，你发现${his}的眼睛湿润了。\\n\\n`);
			if (canTalk(s)) {
				t.push(`${He} ${SlaveStatsChecker.checkForLisp(s) ? "lisps through huge, quivering lips" : "mutters"}, "${Master}, ${Spoken(s, "I hate this shit. I come and come and come but it's just physical. I haven't felt close to anyone ever since I've been on these fucking aphrodisiacs.")}" ${He} shrugs bitterly. ${Spoken(s, `"不过仍然渴求它们。"`)}`);
			} else {
				t.push(`${He} 用颤抖的手势倾诉作为春药成瘾者对生活的不满。${He} 对${he} 在服药后获得的机械式快感感到情感上的不满，但又极度渴望它们。`);
			}
			return t.join(" ");
		},
		prereqs: [
			s => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			hasAnyLegs,
			s => s.aphrodisiacs > 0 || s.inflationType === "aphrodisiac",
			s => s.addict > 20,
			s => s.devotion > 20 || s.trust < -20
		]
	},
	{
		getGreeting: (s) => {
			const {
				He, His,
				he, his, him, himself
			} = getPronouns(S.Stewardess);
			const {
				He2,
				he2, his2, him2, himself2
			} = getPronouns(s).appendSuffix("2");
			// SRC petsStewardessBeating
			let r = [];
			r.push(`可怜的 ${s.slaveName} 显然没有像 ${he2} 应该做的那样努力工作。${S.Stewardess.slaveName} 已经让 ${him2} 弯下腰，露出 ${his2} 裸露的臀部，并正在施以严厉的打屁股。${s.slaveName} 的 ${s.skin} 皮肤开始显示出被打的力度，而 ${he2} 正在绝望地恳求宽恕。`
			);
			r.push(`\n\n`);
			r.push(`与此同时，${S.Stewardess.slaveName} 显然享受着折磨这个可怜的仆人，因为 ${his2} 的失败。 ${He} 的`);
			if (S.Stewardess.chastityPenis === 1) {
				r.push(`用两根手指肛交${himself}`);
			} else if (canAchieveErection(S.Stewardess)) {
				r.push(`jacking off furiously`);
			} else if (S.Stewardess.dick > 0) {
				r.push(`揉搓着${his}可怜兮兮的软阴茎`);
			} else if (S.Stewardess.vagina === -1) {
				r.push(`拼命揉搓${his}柔软会阴`);
			} else {
				r.push(`摩擦 ${his} 湿漉漉的阴道`);
			}
			r.push(`用${his}的另一只手，随着仆人的恳求和呻吟，逐渐接近高潮。`);
			r.push(`\n\n你犹豫着是否要干预，参与惩罚，或者只是旁观……`)
			return r.join(" ");
		},
		prereqs: [
			// This one's unique in that it only exports if NPC is assigned as Servant
			() => !!S.Stewardess,
			() => S.Stewardess.actualAge >= 30 || V.AgePenalty === 0,
			s => [Job.HOUSE, Job.QUARTER].includes(s.assignment)
		]
	},
	{
		getGreeting: (s) => {
			const {
				He, His,
				he, his, him, himself, girl, woman
			} = getPronouns(s);
			const belly = bellyAdjective(s);
			const {title: Master} = getEnunciation(s);
			const {
				He2,
				he2, his2, him2, himself2
			} = getPronouns(S.HeadGirl).appendSuffix("2");
			// SRC reAnalPunishment
			let r = [];
			r.push(
				`当你巡视顶层公寓时，你听到 ${S.HeadGirl.slaveName} speaking in the tones ${he2} uses to castigate misbehaving slaves in the next room. When you appear in the doorway, you have little chance to survey the situation before ${s.slaveName}, apparently the miscreant, flings ${himself} at your feet. ${He} 就痉挛般地抱住你的一条腿，被泪水呛得说不出话来， ${he} stares up at you and tries to muster an explanation. After two false starts, ${he} manages to start begging.`
			)
			r.push(Spoken(s, `"请, ${Master},"`));
			r.push(`${he} wails miserably.`);
			r.push(Spoken(s, `"Please don't let ${him2} rape my butt."`));
			r.push(`\n\n`);
			r.push(`You shoot an amused glance at ${S.HeadGirl.slaveName}, who smiles back as ${he2} explains the slave's minor sin and ${his2} 意图鸡奸这名罪犯。 ${He2} 毫不掩饰话语中的一丝期待 ${his2} voice, and ${s.slaveName} 哭得更凶了，随着你的女班长宣读判决，她以更大的力气紧紧抱住你 ${his2} intention with cruel clarity.`);
			if (s.boobs > 4000) {
				r.push(`这名恳求者的乳房如此巨大，以至于 ${his} 她抱住你腿的动作让起伏的丰满乳肉将你的腿完全包裹。`);
			} else if (s.boobs > 1000) {
				r.push(`恳求者双乳的重量相当明显，随着 ${his} 她抱住你的腿，将双乳紧贴其上。`);
			}
			r.push(`You look down at ${s.slaveName}. ${He} stares back with huge wet ${App.Desc.eyesColor(s)}, doing ${his} best to implore you with ${his} gaze, and`);
			if (s.belly < 10000) {
				r.push(`scooting ${his} rear in towards your foot`);
			} else {
				r.push(`struggling to hide ${his} rear`);
			}
			r.push(`无意识地试图保护它免受那承诺过的肛交。 ${He}'s quite authentically terrified; ${his} whole body is shaking.`);
			r.push(`\n\n`);
			r.push(`${S.HeadGirl.slaveName} is very much acting within ${his2} duties, and ${s.slaveName} 如今已两次行为不端，试图越过头牌女孩直接向你申诉。 ${S.HeadGirl.slaveName} 已准备好执行判决:`);
			if (canPenetrate(S.HeadGirl) && (S.HeadGirl.dick > 2)) {
				r.push(`${his2} cock is fully erect, and ${he2}'正用一只手让它保持坚挺。 ${He2} slaps its head against ${his2} other palm,`);
			} else if (S.HeadGirl.dick > 0) {
				r.push(`since ${his2} dick isn't 是施加肛门疼痛的适当工具，${he2}'已准备好一根大象般粗大的假阳具。 ${He2} slaps it against ${his2} palm,`);
			} else {
				r.push(`${He2}'已准备好一根大象般粗大的假阳具，而且 ${he2} slaps it against ${his2} palm,`);
			}
			r.push(`forcing a frightened moan from ${s.slaveName}.`);
			return r.join(" ");
		},
		prereqs: [
			() => V.HeadGirlID !== 0,
			() => V.HGSeverity >= 0,
			(s) => s.devotion <= 50,
			(s) => s.anus !== 0,
			(s) => s.fetish !== Fetish.MINDBROKEN,
			canDoAnal,
			canMove,
			hasAnyArms,
			canTalk,
			canHear,
			canSee
		]
	},
	{
		getGreeting: (s) => {
			const {
				His, He, he, his, him, himself, girl
			} = getPronouns(s);
			const {title: Master} = getEnunciation(s);
			const belly = bellyAdjective(s);
			const PC = V.PC;
			const {
				HeA, heA, himA, hisA, himselfA, girlA, womanA, loliA
			} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
			// SRC PAservant
			let r = [];
			r.push(`某天清晨，当你开始新的一天时，你听到了那轻柔的`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`却又无疑透着性感的声音，那是你的怪物${girlA}`);
					break;
				case "shemale":
					r.push(`却又无疑透着淫荡的声音，那是你的扶她`);
					break;
				case "amazon":
					r.push(`却又无疑透着凶悍的声音，那是你的亚马逊女战士`);
					break;
				case "businesswoman":
					r.push(`却又无疑透着强势支配意味的声音，那是你的商业伙伴${womanA}`);
					break;
				case "fairy":
				case "pregnant fairy":
					r.push(`但你那仙子无疑可爱动人的声音`);
					break;
				case "goddess":
				case "hypergoddess":
					r.push(`and kindly voice of your goddess`);
					break;
				case "loli":
					r.push(`and childish voice of your ${loliA}`);
					break;
				case "preggololi":
					r.push(`以及你怀孕的那孩子气、气喘吁吁的声音 ${loliA}`);
					break;
				case "angel":
					r.push(`但你那天使无疑充满关怀的声音`);
					break;
				case "cherub":
					r.push(`然而你那小天使过于欢快的声音`);
					break;
				case "incubus":
					r.push(`以及你那梦魔命令式却明显情欲高涨的声音`);
					break;
				case "succubus":
					r.push(`以及你魅魔那诱人却明显已动情的声音`);
					break;
				case "imp":
					r.push(`and harassing voice of your imp`);
					break;
				case "witch":
					r.push(`以及你女巫那奇怪地动情的声音`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`以及你化身那极为独特的声音`);
					break;
				case "schoolgirl":
					r.push(`但你学校那毫不掩饰的暗示性声音${girlA}`);
			}
			r.push(`personal assistant coming from your office. Looking in, you are treated to the sight of ${s.slaveName}'s`);
			if (s.butt > 8) {
				r.push(`ridiculous bottom jiggling`);
			} else if (s.butt > 4) {
				r.push(`big behind bouncing`);
			} else {
				r.push(`cute rear`);
			}
			if (s.belly >= 5000) {
				r.push(r.pop() + `, and the ${belly} rounded belly hanging between ${his} legs,`);
			}
			r.push(`as ${he} 拿着一块柔软的无尘布和一瓶屏幕清洁剂，伸手越过你桌子的玻璃表面。 ${capFirstChar(V.assistant.name)} is displaying ${hisA} 头像正好位于奴隶正在擦拭的玻璃屏幕下方，而且 ${heA}'展示它裸体。 ${HeA}'s positioned ${himselfA} 以至于可怜的奴隶看起来像是在擦拭`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`${hisA} hair-tentacles`);
					break;
				case "shemale":
					r.push(`the shaft of ${hisA} massive prick`);
					break;
				case "amazon":
					r.push(`the insides of ${hisA} muscular thighs`);
					break;
				case "businesswoman":
					r.push(`${hisA} pussy`);
					break;
				case "fairy":
					r.push(`${hisA} tiny body`);
					break;
				case "pregnant fairy":
					r.push(`${hisA} tiny yet swollen body`);
					break;
				case "goddess":
					r.push(`${hisA} motherly tits`);
					break;
				case "hypergoddess":
					r.push(`${hisA} huge pregnant belly`);
					break;
				case "loli":
					r.push(`${hisA} flat chest`);
					break;
				case "preggololi":
					r.push(`${hisA} pregnant belly`);
					break;
				case "angel":
					r.push(`${hisA} wide-spread wings`);
					break;
				case "cherub":
					r.push(`${hisA} cute pussy`);
					break;
				case "incubus":
					r.push(`${hisA} throbbing prick`);
					break;
				case "succubus":
					r.push(`${hisA} lovely pussy`);
					break;
				case "imp":
					r.push(`${hisA} pussy`);
					break;
				case "witch":
					r.push(`${hisA} plump tits`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`${hisA} phallic tentacles`);
					break;
				case "schoolgirl":
					r.push(`${hisA} perky tits`);
			}
			r.push(`用屏幕清洁剂擦拭着，并对涨红了脸的仆从说着下流话。 "噢，那感觉真好，" ${heA} 呻吟着。 "就在这儿摩擦我，你这个${SlaveTitle(s)}贱货！我喜欢！" The poor slave is doing ${his} 最好赶紧离开，既尴尬又不知道该如何回应 ${V.assistant.name}'s behavior.`);
			return r.join(" ");
		},
		prereqs: [
			() => V.assistant.appearance !== "normal",
			() => V.assistant.personality === 1,
			s => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			hasAnyLegs,
			canTalk,
			s => s.devotion >= -20,
			s => s.devotion <= 50,
			canSee,
			s => [Job.HOUSE, Job.QUARTER].includes(s.assignment),
			s => canDoVaginal(s) || canDoAnal(s),
		]
	},
	/* ALT GREETING TEMPLATES
	{
		getGreeting: (s) => {
			let r=[];
			r.push(`Hello, my last name is ${s.slaveName} and I am a trusting slave. TESTING EXAMPLE ONLY`);
			return r.join(" ");
		},
		prereqs: [
			(s) => s.trust > 0
		]
	},
	{
		getGreeting: (s) => `Hello, my last name is ${s.slaveSurname} and I am a terrified slave. TESTING EXAMPLE ONLY`,
		prereqs: [
			(s) => s.trust < 0
		]
	}
	*/
];
