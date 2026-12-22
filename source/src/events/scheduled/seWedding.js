App.Events.SEWedding = class SEWedding extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.marrying.length > 0
		];
	}

	execute(node) {
		let r = [];
		const brides = V.marrying.map((id) => getSlave(id));
		const slave1 = brides[0];
		const wives = (brides.every(b => b.pronoun === slave1.pronoun)) ? getPronouns(slave1).wives : `spouses`; // are they using the same pronouns? Otherwise, fall back to "spouses" for plural.
		const solo = (V.marrying.length === 1);
		const is = solo ? "is" : "are";
		const s = solo ? "" : "s";
		const notS = solo ? "s" : ""; // "hand dangles" vs "hands dangle". Sometimes we need to hide an s when a plural noun is used.
		const both = (V.marrying.length > 2) ? "all" : "both";

		const {
			HeC,
			heC, hisC, himC
		} = getPronouns(solo ? slave1 : {pronoun: App.Data.Pronouns.Kind.plural}).appendSuffix("C"); // "C" is for collective. Used for flexibility in scenes that may have just one slave, or more than one. "她/他们向你鞠躬。"
		const wivesC = solo
			? getPronouns(slave1).wife
			: getPronouns({pronoun: App.Data.Pronouns.Kind.plural}).wives;

		const belly = bellyAdjective(slave1);
		const ML = V.marrying.length;

		let PCChest;
		if (V.PC.boobs >= 300) {
			PCChest = `breasts`;
		} else if (V.PC.title === 0) {
			PCChest = `flat chest`;
		} else {
			PCChest = `strong chest`;
		}

		/** @type {string} Describes names of those being wedded in a sentence, "tom, dick and harry" */
		const namesString = toSentence(brides.map(b => b.slaveName));
		const fullNamesString = toSentence(brides.map(b => SlaveFullName(b)));

		if (V.seeImages === 1) {
			App.Events.drawEventArt(node, brides);
		}

		if (V.marrying.every(id => getSlave(id).slaveName === getSlave(V.marrying[0]).slaveName)) { // All slaves share same name
			/* To do? */
		}

		if (ML === 2 && slave1.relationshipTarget === V.marrying[1]) {
			r.push(`在婚礼前的日子里，${namesString} 把时间花在`);
			if (slave1.relationship <= 2) {
				r.push(`兴奋地一起筹划，如同`);
				if (slave1.relationship === 2) {
					r.push(`best`);
				}
				r.push(`friends do.`);
			} else {
				r.push(`减少性爱，花更多时间为即将到来的活动做准备。`);
			}
			slave1.relationship = 0;
			brides[1].relationship = 0;
		} else {
			for (let i = 0; i < ML; i++) {
				const slave = brides[i];
				const {his} = getPronouns(slave);
				if (i === 0) {
					r.push(`在你婚礼前的那些日子里，${slave.slaveName} 花了 ${his} 时间`);
				} else {
					r.push(`${slave.slaveName} 与此同时，花在 ${his} 上的时间`);
				}
				r.push(weddingIntro(slave));
			}
		}

		if (V.weddingPlanned === 3 && brides.some(b => !isFertile(b))) {
			if (brides.every(b => !isFertile(b, !fertKnown(b)) || isMenstruating(b))) {
				r.push(`你的奴隶都无法`);
			} else {
				r.push(`至少有一名奴隶无法再`);
			}
			r.push(`原本计划在仪式上受孕，所以仪式被匆忙改成了普通的奴隶婚礼。`);
			V.weddingPlanned = 1;
			App.Events.addParagraph(node, r);
			r = [];
		}

		// Intro
		{
			r.push(`把${fullNamesString}绑定为你的奴隶${wivesC}的仪式`);
			if (V.weddingPlanned === 3) { // Impregnation ceremony
				r.push(`并让${hisC}的子宫${s}成为你的私人繁殖地，这是一件礼貌的事务，你通常在公寓的底层举办。`);
				if (FutureSocieties.isActive('FSRestart') && (slave1.breedingMark === 0 || V.propOutcome === 0)) {
					r.push(`几乎没人到场，到场的大多是下层阶级的市民，其中几个人带着他们的奴隶。你其他的奴隶，也就是今晚不会被结婚并强暴怀孕的那些奴隶，也在这里为你的客人服务，但他们的穿着比平时更为保守，甚至遮住了大腿和肩膀，只露出紧贴身体的布料，仿佛在压抑着某种欲望。房间里弥漫着一种明显的不安气氛，仿佛缺席的精英们对你的行为不满，他们以某种方式取而代之，空气中充满了压抑和愤怒的气息，仿佛随时可能爆发。`);
				} else {
					r.push(`弧城中所有最显赫的市民都在那里，大多数人都有几位心爱的奴隶，甚至有些人还带着他们的奴隶妻子，这些妻子被锁链束缚着，裸露的肌肤上布满鞭痕，口中含着铁制的项圈。你其他许多奴隶，即今晚没有被结婚并被强奸怀孕的奴隶，也都在场为你的客人服务，但她们的穿着比平时更为保守，只露出部分肌肤，以便于主人随时查看她们的身体状况。当市民与奴隶之间产生指派关系时，客人会被礼貌地鼓励在侧室中进行，而不是在主要聚会的视野范围内进行，那些侧室里早已备好了各种刑具、润滑剂和皮鞭，等待着主人的命令。`);
				}
				App.Events.addParagraph(node, r);
				r = [];
			} else if (V.weddingPlanned === 2) { // Orgiastic ceremony
				r.push(`要耗费一整天。`);
			} else if (V.weddingPlanned === 1) { // Straightforward ceremony
				r.push(`是一场体面的聚会，你在一个顶层公寓的下层举办。拱顶城市所有最显赫的公民都出席了，大部分都带来了一两个宠爱的奴隶，有些甚至带来了他们的奴隶妻子。你的许多其他奴隶，也就是今晚不会被结婚的那些奴隶，也在这里为宾客们服务，但他们穿得比平时更加保守。当公民与奴隶之间产生私密的交媾欲望时，宾客们会被礼貌地引导到侧室中进行，以免在主会场的众人眼前玷污了这体面的氛围。`);
				App.Events.addParagraph(node, r);
				r = [];
			}
		}


		/* 宗教 mod：三族婚礼文本（wed.<仪式>.<族>.vow）+ 附魔囚具誓词 */
		try {
			if (typeof App !== "undefined" && App !== null) {
				const _relWedMethod = (V.weddingPlanned === 3) ? "breed" : (V.weddingPlanned === 2 ? "orgy" : "simple");
				for (const _b of brides) {
					if (typeof App.Marriage !== "undefined" && typeof App.Marriage.line === "function") {
						const _wtxt = App.Marriage.line(_b, _relWedMethod, "vow", 1, 1, "");
						if (_wtxt) { r.push(_wtxt); }
					}
					if (typeof App.Religion !== "undefined" && typeof App.Religion.restraintWeddingLine === "function") {
						const _rl = App.Religion.restraintWeddingLine(_b);
						if (_rl) { r.push(_rl); }
					}
				}
			}
		} catch (e) { /* 宗教 mod 文本失败不能拖垮婚礼 */ }

		if ([1, 3].includes(V.weddingPlanned)) {
			// Procession, outfits
			r.push(`在每个人都有机会社交之后，${namesString} appear${notS}，`);
			if (brides.some(b => !hasAnyLegs(b))) { // anyone missing a leg?
				const leglessNames = [];
				for (const slave of brides) {
					if (!hasAnyLegs(slave)) {
						leglessNames.push(slave.slaveName);
					}
				}
				r.push(toSentence(leglessNames));
				r.push(`无法自行行走，需要有人搀扶。`);
				const legNames = [];
				if (brides.some(b => hasAnyLegs(b))) {
					for (const slave of brides) {
						if (hasAnyLegs(slave)) {
							legNames.push(slave.slaveName);
						}
					}
					r.push(toSentence(legNames));
				} else {
					r.push(`other slaves`);
				}
				r.push(`since`);
				if (brides.every(b => !hasAnyLegs(b))) {
					r.push(`they're ${both}`);
					if (brides.every(b => isAmputee(b))) {
						r.push(`quadruple`);
					} else if (brides.every(b => !hasBothArms(b))) {
						r.push(`triple`);
					} else if (brides.every(b => hasBothArms(b))) {
						r.push(`double`);
					}
					r.push(`截肢者且无法行走，`);
				} else {
					for (const bride of brides.filter(b => !hasAnyLegs(b))) {
						const {he} = getPronouns(bride);
						r.push(`${bride.slaveName} 是个`);
						if (isAmputee(bride)) {
							r.push(`quadruple`);
						} else if (!hasBothArms(bride)) {
							r.push(`triple`);
						} else {
							r.push(`double`);
						}
						r.push(`截肢者，而且 ${he} 无法行走，`);
					}
				}
			}

			r.push(`穿着美丽的婚纱内衣，颜色为`);
			if (!solo && brides.every((b) => b.vagina === 0)) {
				r.push(`白色，因为 ${both} 那些奴隶都是处女。`);
			} else if (!solo && brides.every((b) => b.pregKnown === 1)) {
				r.push(`浅粉色，因为${both}奴隶们怀孕了。`);
			} else if (!solo && brides.every((b) => b.vagina < 0 && b.anus === 0)) {
				r.push(`白色，因为 ${both} 的奴隶是处女肛门。`);
			} else if (!solo && brides.every((b) => b.vagina < 0 && b.boobs > 500)) {
				r.push(`电光蓝，因为${both}奴隶都是人妖。`);
			} else if (!solo && brides.every((b) => b.vagina < 0)) {
				r.push(`淡蓝色，因为${both}奴隶们都是娘娘腔。`);
			} else if (!solo && brides.every((b) => b.dick > 0)) {
				r.push(`亮粉色，因为 ${both} 奴隶都是扶她。`);
			} else if (!solo && brides.every((b) => b.vagina > 0 || b.anus > 0)) {
				r.push(`浅粉色，因为${both}这些奴隶都是经验丰富的性奴。`);
			} else {
				const colors = [];
				for (const slave of brides) {
					if (slave.vagina === 0) {
						colors.push(`白色，因为 ${slave.slaveName} 是处女`);
					} else if (slave.pregKnown === 1) {
						colors.push(`浅粉色，因为 ${slave.slaveName} 怀孕了`);
					} else if (slave.vagina < 0 && slave.anus === 0) {
						colors.push(`白色，因为 ${slave.slaveName} 是处女肛门`);
					} else if (slave.vagina < 0 && slave.boobs > 500) {
						colors.push(`电光蓝，因为${slave.slaveName}是人妖`);
					} else if (slave.vagina < 0) {
						colors.push(`淡蓝色，因为 ${slave.slaveName} 是个伪娘奴隶`);
					} else if (slave.dick > 0) {
						colors.push(`亮粉色，因为 ${slave.slaveName} 是扶她奴隶`);
					} else {
						colors.push(`浅粉色，因为${slave.slaveName}是一名经验丰富的性奴`);
					}
				}
				r.push(`${toSentence(colors)}.`);
			}

			r.push(`一层薄纱面纱遮住${hisC}的头部和双肩，并且`);
			if (!solo && brides.every((b) => b.boobs > 4000)) {
				r.push(`她们的蕾丝新娘胸罩堪称工程奇迹，经过巧妙加固以承托她们巨大的乳房。`);
			} else if (!solo && brides.every((b) => b.boobs > 1200)) {
				r.push(`她们蕾丝婚纱内衣刚刚好地限制着她们巨大的胸部，露出乳晕的顶部。`);
			} else if (!solo && brides.every((b) => b.boobs > 400)) {
				r.push(`她们蕾丝婚纱文胸衬托出迷人的胸部。`);
			} else if (!solo && brides.every((b) => b.boobs <= 400)) {
				r.push(`她们的蕾丝新娘胸罩衬托着漂亮的胸部。`);
			} else {
				const bras = [];
				for (const slave of brides) {
					const {his} = getPronouns(slave);

					if (slave.boobs > 4000) {
						bras.push(`${slave.slaveName}的蕾丝新娘胸罩是工程学上的奇迹，经过巧妙加固以托住${his}巨大的乳房`);
					} else if (slave.boobs > 1200) {
						bras.push(`${slave.slaveName}的蕾丝婚纱胸罩勉强能束缚住${his}巨大的乳房，露出${his}乳头的顶部。`);
					} else if (slave.boobs > 400) {
						bras.push(`${slave.slaveName}的蕾丝婚纱文胸衬托出${his}漂亮的乳房。`);
					} else {
						bras.push(`${slave.slaveName}的蕾丝新娘胸罩衬托出${his}漂亮的胸部`);
					}
				}
				r.push(`${toSentence(bras, ", while ")}.`);
			}

			if (!solo && brides.every((b) => b.bellyPreg >= 600000)) {
				r.push(`她们巨大而蠕动的孕肚让新娘礼服显得格外淫靡。`);
			} else if (!solo && brides.every((b) => b.bellyPreg >= 1500)) {
				r.push(`她们${belly}的孕肚从婚纱前方凸出。`);
			} else if (!solo && brides.every((b) => b.bellyImplant >= 1500)) {
				r.push(`他们 ${belly} ${slave1.bellyImplant}cc 的腹部植入物从婚纱前方顶出，将腹部凸显出来。`);
			} else if (!solo && brides.every((b) => b.bellyFluid >= 10000)) {
				r.push(`她们极度膨胀、装满${slave1.inflationType}的肚子从婚纱前襟凸出。`);
			} else if (!solo && brides.every((b) => b.bellyFluid >= 5000)) {
				r.push(`她们那胀鼓鼓、塞满${slave1.inflationType}的肚子从婚礼服前方凸了出来。`);
			} else if (!solo && brides.every((b) => b.bellyFluid >= 1500)) {
				r.push(`她们鼓胀的${slave1.inflationType}肚子从婚纱前部凸出。`);
			} else {
				const bellies = [];
				for (let i = 0; i < ML; i++) {
					const slave = brides[i];
					const {his} = getPronouns(slave);
					if (slave.bellyPreg >= 600000) {
						bellies.push(`${slave.slaveName}宽大而蠕动的孕肚使${his}的新娘礼服显得格外淫秽`);
					} else if (slave.bellyPreg >= 1500) {
						bellies.push(`${slave.slaveName}的${belly}孕肚从${his}的婚纱前方挺出`);
					} else if (slave.bellyImplant >= 1500) {
						bellies.push(`${slave.slaveName}的${belly} ${slave.bellyImplant}cc 腹部植入物从${his}的婚纱前方向外凸出，位于${his}中间`);
					} else if (slave.bellyFluid >= 10000) {
						bellies.push(`${slave.slaveName}塞满${slave.inflationType}、极度膨胀的肚子从${his}婚纱前方凸出`);
					} else if (slave.bellyFluid >= 5000) {
						bellies.push(`${slave.slaveName}因塞满${slave.inflationType}而鼓胀的肚子从${his}新娘礼服的正面凸出`);
					} else if (slave.bellyFluid >= 1500) {
						bellies.push(`${slave.slaveName}膨胀的${slave.inflationType}肚子从${his}的婚纱前襟凸出`);
					}
				}
				if (bellies.length > 0) {
					r.push(`${toSentence(bellies, ", while ")}.`);
				}
			}

			if (!solo && brides.every((b) => b.chastityPenis)) {
				r.push(`他们的奴隶阴茎被贞操笼遮住了。`);
			} else if (!solo && brides.every(b => canAchieveErection(b))) {
				if (slave1.dick > 4 && slave1.belly >= 5000) {
					r.push(`它们非常勃起，只有那条蕾丝内裤勉强将它们的阴茎痛苦地压在它们的 ${belly}底部。`);
					if (slave1.bellyPreg >= 3000) {
						r.push(`pregnant`);
					}
					r.push(`bellies.`);
				} else if (slave1.dick > 4) {
					r.push(`他们的阴茎巨大勃起，仅靠蕾丝吊带裤勉强支撑着沿着腹部挺立。`);
				} else {
					r.push(`他们的勃起撑起了蕾丝丁字裤的前端。`);
				}
			} else if (!solo && brides.every((b) => b.dick > 0)) {
				if (slave1.dick > 10) {
					r.push(`他们的巨大柔软阴茎被允许自由下垂，因为没有任何丁字裤能指望束缚住它们。`);
				} else if (slave1.dick > 4) {
					r.push(`他们硕大柔软的阴茎形成了一团淫秽的肉块，塞进他们蕾丝的G弦裤里。`);
				} else if (slave1.dick <= 3) {
					r.push(`他们的蕾丝丁字裤完美地遮掩了他们柔软的阴茎。`);
				}
			} else if (!solo && brides.every((b) => b.clit > 1)) {
				r.push(`她们巨大的阴蒂非常坚硬，使得她们穿着蕾丝G弦裤时感到不适并不断移动。`);
			} else if (!solo && brides.every((b) => b.clit <= 1)) {
				r.push(`她们的蕾丝丁字裤端庄地遮住了私处。`);
			} else {
				const dicks = [];
				for (const slave of brides) {
					const {his, him} = getPronouns(slave);
					r.push(`${slave.slaveName}'s`);
					if (slave.chastityPenis) {
						dicks.push(`奴隶的阴茎被贞操笼遮住`);
					} else if (canAchieveErection(slave)) {
						if (slave.dick > 4 && slave.belly >= 5000) {
							dicks.push(`巨大挺立，仅用${his}条蕾丝丁字裤勉强支撑着${his}根痛苦地抵在${his} ${belly}底部的阴茎`);
							if (slave.bellyPreg >= 3000) {
								dicks.push(`pregnant`);
							}
							dicks.push(`belly`);
						} else if (slave.dick > 4) {
							dicks.push(`巨大挺立，仅用 ${his} 薄纱底裤勉强支撑着 ${his} 胀起的阴茎沿着 ${his} 肚子`);
						} else {
							dicks.push(`勃起使${his}蕾丝小短裤的前面鼓起`);
						}
					} else if (slave.dick > 0) {
						if (slave.dick > 10) {
							dicks.push(`巨大的柔软阴茎被允许自由下垂，因为没有任何丁字裤能指望将其包含`);
						} else if (slave.dick > 4) {
							dicks.push(`粗大的柔软阴茎形成了一团淫秽的肉块，塞进${his}的蕾丝内裤中`);
						} else {
							dicks.push(`蕾丝丁字裤恰好遮住${his}疲软的阴茎`);
						}
					} else {
						if (slave.clit > 1) {
							dicks.push(`巨大的阴蒂非常坚硬，使 ${him} 不舒服地移动，而 ${his} 的蕾丝内裤刺激着它`);
						} else {
							dicks.push(`蕾丝丁字裤端庄地遮住${his}的私处`);
						}
					}
				}
				r.push(`${toSentence(dicks, ", while ")}.`);
			}

			r.push(`没有过道供${himC}`);
			if (!brides.every(b => hasAnyLegs(b))) {
				r.push(`be carried`);
			} else {
				r.push(`walk`);
			}
			r.push(`倒下了，就在房间头端你独自站立的狭小空间里，而且无人可`);
			if (!brides.every(b => hasAnyLegs(b))) {
				r.push(`走在 ${himC} 身旁，携带着`);
			} else {
				r.push(`walk`);
			}
			r.push(`${himC} 在那里；这象征着 ${hisC} 对你的臣服`);

			if (!solo && brides.every((b) => b.fetish === Fetish.MINDBROKEN)) {
				r.push(`尽管${both}奴隶们不得不被推着走向你。`);
			} else if (!solo && brides.every((b) => b.devotion + b.trust >= 175)) {
				r.push(`属于${both}，是奴隶自己的选择，而他们这样做时面带微笑。`);
			} else if (!solo && brides.every((b) => b.devotion < -20 && b.trust > 20)) {
				r.push(`属于${both}，是奴隶自己的选择，而他们这样做时带着犹豫。`);
			} else if (!solo && brides.every((b) => b.devotion < -20)) {
				r.push(`在${both}奴隶们自己（被迫）的选择下，他们迈着摇晃的步子这样做。`);
			} else if (!solo && brides.every((b) => b.devotion >= -20)) {
				r.push(`${both}奴隶自己的选择，而且他们是自愿的。`);
			} else {
				for (let i = 0; i < ML; i++) {
					const slave = brides[i];
					const {he, his} = getPronouns(slave);
					const end = (i + 1 === ML) ? "." : ",";

					if (i === 0) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`尽管${slave.slaveName}曾`);
						} else {
							r.push(`${slave1.slaveName} 的`);
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`而 ${slave.slaveName} 有`);
						} else {
							r.push(`而 ${slave.slaveName} 对 ${his} 这样做`);
						}
					}
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`被推着朝你${end}走来`);
					} else if (slave.devotion + slave.trust >= 175) {
						r.push(`出于自己的选择，而${he}微笑着照做了${end}`);
					} else if (slave.devotion < -20 && slave.trust > 20) {
						r.push(`自己的选择，而 ${he} 会犹豫地这样做${end}`);
					} else if (slave.devotion < -20) {
						r.push(`自己（被迫的）选择，${he}迈着摇晃的步子这样做${end}`);
					} else {
						r.push(`自己的选择，而${he}是心甘情愿这么做的${end}`);
					}
				}
			}
			App.Events.addParagraph(node, r);
			r = [];

			// Positioning
			if (V.weddingPlanned === 3) {
				r.push(`当${heC}在你面前${is}时，`);
				if (brides.every(b => !hasAnyLegs(b))) {
					r.push(`抬着${hisC}无腿躯干${s}的奴隶们把${himC}放${notS}在地板上，并撑起${himC}，使${hisC}头${s} ${is}与你的胯部齐平。`);
				} else if (!solo && brides.every((b) => b.fetish === Fetish.MINDBROKEN)) {
					r.push(`你把他们按到跪姿，使他们的头与你的胯部齐平。`);
				} else if (!solo && brides.every((b) => b.devotion + b.trust >= 175)) {
					r.push(`他们乐意跪下来，让头与你的胯部齐平。`);
				} else if (!solo && brides.every((b) => b.devotion < -20 && b.trust > 20)) {
					r.push(`他们慢慢跪下，让头与你的胯部齐平。`);
				} else if (!solo && brides.every((b) => b.devotion < -20)) {
					r.push(`他们迅速跪下，满是泪痕的脸正好与你的胯部齐平。`);
				} else if (!solo && brides.every((b) => b.devotion >= -20)) {
					r.push(`他们跪下来，让头部与你的胯部齐平。`);
				} else {
					const floor = [];
					for (const slave of brides) {
						const {
							he, his, him, himself
						} = getPronouns(slave);
						const knees = (hasBothLegs(slave)) ? "knees" : "knee";

						if (!hasAnyLegs(slave)) {
							floor.push(`背着 ${slave.slaveName} 无腿躯干的奴隶将 ${him} 放在你面前的地板上，并把 ${him} 撑起来，使 ${his} 的头与你的胯部齐平`);
						} else {
							if (slave.fetish === Fetish.MINDBROKEN) {
								floor.push(`你把${slave.slaveName}推到${his}的${knees}上，让${his}的头`);
							} else if (slave.devotion + slave.trust >= 175) {
								floor.push(`${slave.slaveName}高兴地跪到${his}的${knees}上，让${his}头`);
							} else if (slave.devotion < -20 && slave.trust > 20) {
								floor.push(`${he} slowly lowers ${himself} onto ${his} ${knees} so ${his} head`);
							} else if (slave.devotion < -20) {
								floor.push(`${he}迅速将${himself}放低到${his} ${knees}上，使${his}满是泪痕的脸`);
							} else {
								floor.push(`${he} 俯身到 ${his} ${knees} 上，好让 ${his} 的头`);
							}
							floor.push(floor.pop() + ` 与你的胯部齐平`);
						}
					}
					r.push(`${toSentence(floor)}.`);
				}
			} else if (V.weddingPlanned === 1) {
				r.push(`当${heC}在你面前${is}时，`);
				if (!brides.every(b => hasAnyLegs(b))) {
					r.push(`奴隶们抬着${hisC}`);
					if (brides.every(b => isAmputee(b))) {
						r.push(`limbless`);
					} else {
						r.push(`legless`);
					}
					r.push(`躯干${s}把${himC}放在你面前的地板上，并${s}起${himC}，使${hisC}的头部${s}${is}与你的胯部齐平。`);
				} else {
					r.push(`${heC}跪${notS}下，${hisC}双膝着地，使${hisC}的头部${s}${is}与你的胯部齐平。`);
				}
			}

			// Vows
			if ([1, 3].includes(V.weddingPlanned)) {
				r.push(`${capFirstChar(V.assistant.name)}为${himC}朗读了简短的誓词，你放下一枚朴素的钢环`);
				r.push(...ringCeremony());
				App.Events.addNode(node, r, "div");
				r = [];
				if (V.PC.slaveSurname && brides.some(b => b.slaveSurname !== V.PC.slaveSurname)) {
					r.push(giveName());
				}
			}

			const pregUnsure = brides.some(b => !fertKnown(b)) || V.pregnancyKnown === 1; // checks if there are doubts that they can get pregnant

			if (V.weddingPlanned === 3) { // Impregnation ceremony
				if (!solo && brides.every((b) => b.fetish === Fetish.MINDBROKEN)) {
					const {He, he, his, him} = getPronouns(slave1);
					const knees = (hasBothLegs(slave1)) ? "knees" : "knee";
					r.push(`这些奴隶已经被精神摧垮，于是你把她们聚拢过来，让她们面对你站着，同时拉下她们的内裤。她们像布娃娃一样随你的动作而动。你先把阴茎送入${slave1.slaveName}体内，同时把${him}按在你的`);
					if (V.PC.boobs >= 300) {
						r.push(`乳房。`);
					} else if (V.PC.title === 0) {
						r.push(`flat chest.`);
					} else {
						r.push(`strong chest.`);
					}
					r.push(`然后你拉起${his} ${knees}，让客人清楚地看到你正在fuck ${his} ${fertKnown(slave1) ? `fertile` : `potentially fertile`}`);
					if (slave1.mpreg === 1) {
						r.push(`混蛋。`);
					} else {
						r.push(`cunt.`);
					}
					r.push(`${He} is left to face them, staring off into space. Though ${he} faces the crowd, ${his} mind is empty; 这跟其他随便哪一次操干也没什么两样，对 ${him}. ${He} 当你的精液流入时，便极其轻微地抽动了一下 ${him}, orgasming robotically to <span class="green">applause from your guests.</span>`);
					for (let i = 1; i < ML; i++) {
						const slave = brides[i];
						const {
							He,
							his, him
						} = getPronouns(slave);
						r.push(`接着，你把注意力转向${slave.slaveName}。你把${him}拉近，将阳具插入${his}`);
						if ((slave.mpreg === 1 && slave.anus === 0) || slave.vagina === 0) {
							r.push(`virgin`);
						} else if ((slave.mpreg === 1 && slave.anus === 1) || slave.vagina === 1) {
							r.push(`tight`);
						}
						if (slave.mpreg === 1) {
							r.push(`混蛋。`);
						} else {
							r.push(`cunt.`);
						}
						r.push(`${He}没有回应，而当你填满${his}时${his}的反应`);
						if (slave.mpreg) {
							r.push(`ass`);
						} else {
							r.push(`pussy`);
						}
						r.push(`给<span class="green">更多精液，宾客们更多的掌声</span>完全是机械性的。`);
					}
					r.push(`接下来的几天里，你会反复fuck${himC}，${pregUnsure ? `hopefully ` : ``}ensuring impregnation.`);
				} else if (!solo && brides.every((b) => b.devotion + b.trust >= 175)) {
					r.push(`Then, you`);
					const {
						He,
						he, his, him, himself
					} = getPronouns(slave1);
					const knees = (hasBothLegs(slave1)) ? "knees" : "knee";
					if (!hasAnyLegs(slave1)) {
						r.push(`把${slave1.slaveName}抱起，将${him}举到你面前，同时顺手把${his}的内裤拉下。你展现出相当灵巧的身手，一边把肉棒送进${him}体内，一边把${him}贴在你的`);
						if (V.PC.boobs >= 300) {
							r.push(`乳房。`);
						} else if (V.PC.title === 0) {
							r.push(`flat chest.`);
						} else {
							r.push(`strong chest.`);
						}
					} else {
						r.push(`牵起${slave1.slaveName}的手，把${him}拉起来站稳，同时${he}扭动着脱下${his}的内裤。${He}为你挺起臀部，你顺势将肉棒滑入${him}体内，然后${his} ${knees}，并向外抽`);
						if (hasBothLegs(slave1)) {
							r.push(`them`);
						} else {
							r.push(`it`);
						}
						r.push(`托起 ${him} 悬在半空中，使其被你贯穿。`);
					}
					r.push(`${He} 被留下面对你的客人，目不转睛地看着你 fucking ${his} ${fertKnown(slave1) ? `fertile` : `potentially fertile`}`);
					if (slave1.mpreg === 1) {
						r.push(`混蛋。`);
					} else {
						r.push(`cunt.`);
					}
					r.push(`不过 ${his} face is towards the crowd, ${his} 心思全集中在你坚硬的阴茎上，它正抽插着 ${him} at an angle; to ${him}, it's <span class="mediumaquamarine">concrete proof that ${he}'s special to you.</span> ${He} gasps when your seed flows into ${him}, orgasming ${himself} to <span class="green">applause from your guests.</span>`);
					for (let i = 1; i < ML; i++) {
						const slave = brides[i];
						const {he, his, him} = getPronouns(slave);
						r.push(`接着，你把注意力转向 ${slave.slaveName}。你`);
						if (!hasAnyLegs(slave1) && !hasAnyLegs(slave)) {
							r.push(`also`);
						}
						if (!hasAnyLegs(slave)) {
							r.push(`pick ${him} up and`);
						} else {
							r.push(`把${him}拉到${his}脚边并`);
						}
						r.push(`迅速将${his}的丁字裤扯下，然后将你已经硬起的阴茎插入到${his}`);
						if (slave.mpreg === 1) {
							r.push(`混蛋。`);
						} else {
							r.push(`小穴。`);
						}
						r.push(`你狠狠地操了 ${him}，然后把 ${him} 灌得满满当当，<span class="green">而你的观众又爆发出一轮掌声。</span> 这巩固了一个想法：在 ${his} 心中，<span class="mediumaquamarine">${he} 对你来说也是特别的</span>。`);
					}
					r.push(`接下来的几天里，你会反复fuck他们，${pregUnsure ? `hopefully ` : ``}ensuring impregnation.`);
				} else if (!solo && brides.every((b) => b.devotion < -20 && b.trust > 20)) {
					const {
						He,
						he, his, him
					} = getPronouns(slave1);
					const knees = (hasBothLegs(slave1)) ? "knees" : "knee";
					r.push(`奴隶们并不情愿，于是你把 ${slave1.slaveName} 抱起，将 ${him} 按在身前，同时扯下 ${his} 的内裤。${He} 之前一直在哭，但这一举动让 ${him} 颤抖起来，眼眶湿润，预感到接下来会发生什么。你无视这些，把阴茎探入 ${him}，同时将 ${him} 紧贴在你的`);
					if (V.PC.boobs >= 300) {
						r.push(`乳房。`);
					} else if (V.PC.title === 0) {
						r.push(`flat chest.`);
					} else {
						r.push(`strong chest.`);
					}
					if (hasAnyLegs(slave1)) {
						r.push(`随后你拉起${his} ${knees}，好让宾客们看清圆房的过程。`);
					}
					r.push(`${He}被留下面对他们，阴郁地看着你fuck ${his} ${fertKnown(slave1) ? `fertile` : `potentially fertile`}`);
					if (slave1.mpreg === 1) {
						r.push(`混蛋。`);
					} else {
						r.push(`cunt.`);
					}
					r.push(`不过 ${his} face is towards the crowd, ${his} 心思全集中在你坚硬的阴茎上，它正抽插着 ${him} at an angle; to ${him}, this is torture. ${He} gasps when your seed flows into ${him}, faking an orgasm to <span class="green">applause from your guests.</span> 此时, ${he} 恶狠狠地瞪了你一眼，怪你让她受了这般羞辱。`);
					for (let i = 1; i < ML; i++) {
						const slave = brides[i];
						const {
							He,
							his, him
						} = getPronouns(slave);
						r.push(`不过你已经转向了 ${slave.slaveName}。${He} 刚才怯生生地看着你操 ${slave1.slaveName}，但当你抓住 ${him} 时，${he} 开始轻声哭泣。你当然无视了这一点，只是专心把已经硬起来的阴茎推进 ${his}`);
						if (slave.mpreg === 1) {
							r.push(`混蛋。`);
						} else {
							r.push(`小穴。`);
						}
						r.push(`你能看出${he}正用尽${his}全力不让自己放声哭出来，而果然，当你把${him}灌得满满当当，迎来宾客们的<span class="green">掌声时，一声小小的抽泣还是从${his}唇间漏了出来。</span>`);
					}
					r.push(`接下来的几天里，你会反复fuck他们，${pregUnsure ? `hopefully ` : ``}尽管他们努力反抗你，仍确保受孕。`);
				} else if (!solo && brides.every((b) => b.devotion < -20)) {
					const {
						He,
						he, his, him, women
					} = getPronouns(slave1);
					const knees = (hasBothLegs(slave1)) ? "knees" : "knee";
					r.push(`这`);
					if (brides.every(b => b.pronoun === slave1.pronoun)) {
						r.push(`${women}`);
					} else {
						r.push(`slaves`);
					}
					r.push(`不愿配合，于是你把 ${slave1.slaveName} 扶起来，将 ${him} 抱在身前，同时把 ${his} 的内裤扯下。${He} 之前一直在哭，但这一举动让 ${him} 浑身颤抖，大声抽泣着等待接下来发生的事。你对这些置之不理，一边把 ${him} 的阴茎挪进 ${him} 体内，一边将 ${him} 抵在你身前`);
					if (V.PC.boobs >= 300) {
						r.push(`乳房。`);
					} else if (V.PC.title === 0) {
						r.push(`flat chest.`);
					} else {
						r.push(`strong chest.`);
					}
					if (hasAnyLegs(slave1)) {
						r.push(`随后你拉起${his} ${knees}，好让宾客们看清圆房的过程。`);
					}
					r.push(`${He}被留下面对他们，阴郁地看着你fuck ${his} ${fertKnown(slave1) ? `fertile` : `potentially fertile`}`);
					if (slave1.mpreg === 1) {
						r.push(`混蛋。`);
					} else {
						r.push(`cunt.`);
					}
					r.push(`不过 ${his} face is towards the crowd, ${his} 心思全集中在你坚硬的阴茎上，它正抽插着 ${him} at an angle; to ${him}, this is torture. ${He} gasps when your seed flows into ${him}, orgasming unwillingly to <span class="green">applause from your guests.</span> 此时, ${he} 彻底崩溃，像孩子一样痛哭流涕，因那不受欢迎的温暖 ${his} lower belly.`);
					for (let i = 1; i < ML; i++) {
						const slave = brides[i];
						const {he, his, him} = getPronouns(slave);
						r.push(`随后你把注意力转向 ${slave.slaveName}。${He} 刚才还怯生生地看着你操 ${slave1.slaveName}，但当你抓住 ${him} 时，${he} 开始轻声哭泣。你当然不予理会，只顾着把已经硬挺的阴茎推进 ${his} 体内`);
						if (slave.mpreg === 1) {
							r.push(`混蛋。`);
						} else {
							r.push(`小穴。`);
						}
						r.push(`你能看出${he}正用尽${his}全力不让自己放声哭出来，而果然，当你把${him}灌得满满当当，迎来宾客们的<span class="green">掌声时，一声小小的抽泣还是从${his}唇间漏了出来。</span>`);
					}
					r.push(`接下来的几天里，你会反复fuck他们，${pregUnsure ? `hopefully ` : ``}尽管他们抗议，仍确保受孕。`);
				} else if (!solo && brides.every((b) => b.devotion >= -20)) {
					const {
						He,
						he, his, him, wife
					} = getPronouns(slave1);
					const knees = (hasBothLegs(slave1)) ? "knees" : "knee";
					r.push(`你未来的${wives}对即将到来的折磨并不感到兴奋，但他们早已做好准备，甚至将它视作生活中无法逃避的现实。成为一位富裕生态建筑主人的奴隶${wife}，比起其他更可怕的命运，或许还算幸运。你`);
					if (!hasAnyLegs(slave1)) {
						r.push(`把${slave1.slaveName}抱起，将${him}举到你面前，同时顺手把${his}的内裤拉下。你展现出相当灵巧的身手，一边把肉棒送进${him}体内，一边把${him}贴在你的`);
						if (V.PC.boobs >= 300) {
							r.push(`乳房。`);
						} else if (V.PC.title === 0) {
							r.push(`flat chest.`);
						} else {
							r.push(`strong chest.`);
						}
					} else {
						r.push(`拉起 ${slave1.slaveName} 的手，把 ${him} 拽到 ${his} 脚边，同时 ${he} 扭动着褪下 ${his} 的内裤。${He} 为你摆好 ${his} 的臀部，你把阴茎滑入 ${him} 体内，然后握住 ${his} 的 ${knees} 并抽动`);
						if (hasBothLegs(slave1)) {
							r.push(`them`);
						} else {
							r.push(`it`);
						}
						r.push(`托起 ${him} 悬在半空中，使其被你贯穿。`);
					}
					r.push(`不过 ${his} 脸朝向人群，他们的心思全都集中在你坚硬的阴茎上，在其间进进出出 ${him} at an angle; to ${him}, 这不过是身为你的奴隶的又一部分罢了。 ${He} gasps when your seed flows into ${him}, orgasming shortly after to <span class="green">applause from your guests.</span>`);
					for (let i = 1; i < ML; i++) {
						const slave = brides[i];
						const {his, him} = getPronouns(slave);
						r.push(`接着，你把注意力转向 ${slave.slaveName}。你`);
						if (!hasAnyLegs(brides[i - 1]) && !hasAnyLegs(slave)) {
							r.push(`also`);
						}
						if (!hasAnyLegs(slave)) {
							r.push(`把${him}抱起来，然后`);
						} else {
							r.push(`把${him}拉到${his}脚边并`);
						}
						r.push(`迅速将${his}的丁字裤扯下，然后将你已经硬起的阴茎插入到${his}`);
						if (slave.mpreg === 1) {
							r.push(`混蛋。`);
						} else {
							r.push(`小穴。`);
						}
						r.push(`你狠狠地强奸 ${him}，然后将 ${him} 填满到极限 <span class="green">，而你的观众再次鼓掌。</span>`);
					}
					r.push(`接下来的几天里，你会反复fuck他们，${pregUnsure ? `hopefully ` : ``}ensuring impregnation.`);
				} else {
					for (let i = 0; i < ML; i++) {
						const slave = brides[i];
						const {
							He,
							he, his, him, himself, wife
						} = getPronouns(slave);
						const knees = (hasBothLegs(slave)) ? "knees" : "knee";
						if (i !== 0) {
							r.push(`然后，你将注意力转向${slave.slaveName}。`);
						}
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${slave.slaveName} 已经精神崩溃，于是你把 ${him} 扶起来，将 ${him} 抱在身前，同时把 ${his} 的内裤褪下。${He} 像个布娃娃一样随着你的动作晃动。你一边把 ${him} 抵在身前，一边挪动阴茎插入 ${him} 体内`);
							if (V.PC.boobs >= 300) {
								r.push(`乳房。`);
							} else if (V.PC.title === 0) {
								r.push(`flat chest.`);
							} else {
								r.push(`strong chest.`);
							}
							r.push(`然后你拉起${his} ${knees}，让客人清楚地看到你正在fuck ${his} ${fertKnown(slave) ? `fertile` : `potentially fertile`}`);
							if (slave.mpreg === 1) {
								r.push(`混蛋。`);
							} else {
								r.push(`cunt.`);
							}
							r.push(`${He} is left to face them, staring off into space. Though ${he} faces the crowd, ${his} mind is empty; 这跟其他随便哪一次操干也没什么两样，对 ${him}. ${He} 当你的精液流入时，便极其轻微地抽动了一下 ${him}, orgasming robotically to <span class="green">applause from your guests.</span>`);
						} else if (slave.devotion + slave.trust >= 175) {
							r.push(`Then, you`);
							if (!hasAnyLegs(slave)) {
								r.push(`把 ${him} 抱起，将 ${him} 举在身前，同时把 ${his} 的内裤拉下。你展现出相当灵巧的手法，一边将 ${him} 贴在自己的 ${PCChest} 上，一边把阴茎探入 ${him} 体内。`);
							} else {
								r.push(`牵起 ${his} 的手，将 ${him} 拉到 ${his} 脚边，同时 ${he} 扭身褪下 ${his} 的内裤。${He} 为你翘起 ${his} 的臀部，你将阴茎滑入 ${him} 体内，随后抓住 ${his} 的 ${knees} 并抽送`);
								if (hasBothLegs(slave)) {
									r.push(`them`);
								} else {
									r.push(`it`);
								}
								r.push(`托起 ${him} 悬在半空中，使其被你贯穿。`);
							}
							r.push(`${He} 被留下面对你的客人，目不转睛地看着你 fucking ${his} ${fertKnown(slave) ? `fertile` : `potentially fertile`}`);
							if (slave.mpreg === 1) {
								r.push(`混蛋。`);
							} else {
								r.push(`cunt.`);
							}
							r.push(`不过 ${his} face is towards the crowd, ${his} 心思全集中在你坚硬的阴茎上，它正抽插着 ${him} at an angle; to ${him}, it's <span class="mediumaquamarine">concrete proof that ${he}'s special to you.</span> ${He} gasps when your seed flows into ${him}, orgasming ${himself} to <span class="green">applause from your guests.</span>`);
						} else if (slave.devotion < -20 && slave.trust > 20) {
							r.push(`${slave.slaveName} 并不情愿，于是你把 ${him} 抱起，将 ${him} 举在身前，同时把 ${his} 的内裤拉下。${He} 先前一直在哭，但这让 ${him} 颤抖着，并因预感到接下来会发生的事而眼眶泛泪。你对此不加理会，一边把 ${him} 按在自己的 ${PCChest} 上，一边将阴茎探入 ${him} 体内。然后你拉`);
							if (hasAnyLegs(slave)) {
								r.push(`${his} ${knees}`);
							} else {
								r.push(`${him}`);
							}
							r.push(`向上走，让客人清楚地看到你们的交合。${He}被留在那里，闷闷不乐地看着你与${his}发生关系${fertKnown(slave) ? `fertile` : `potentially fertile`}`);
							if (slave.mpreg === 1) {
								r.push(`混蛋。`);
							} else {
								r.push(`cunt.`);
							}
							r.push(`不过 ${his} face is towards the crowd, ${his} 心思全集中在你坚硬的阴茎上，它正抽插着 ${him} at an angle; to ${him}, this is torture. ${He} gasps when your seed flows into ${him}, faking an orgasm to <span class="green">applause from your guests.</span> 此时, ${he} 恶狠狠地瞪了你一眼，怪你让她受了这般羞辱。`);
						} else if (slave.devotion < -20) {
							r.push(`${slave.slaveName} 并不情愿，于是你把 ${him} 抱起，将 ${him} 举在身前，同时把 ${his} 的内裤拉下。${He} 先前一直在哭，但这让 ${him} 颤抖着，并因预感到接下来会发生的事而大声抽泣。你对此不加理会，一边把 ${him} 按在自己的 ${PCChest} 上，一边将阴茎探入 ${him} 体内。`);
							if (hasAnyLegs(slave)) {
								r.push(`随后你拉起${his} ${knees}，好让宾客们看清圆房的过程。`);
							}
							r.push(`${He}被留下面对他们，阴郁地看着你fuck ${his} ${fertKnown(slave) ? `fertile` : `potentially fertile`}`);
							if (slave.mpreg === 1) {
								r.push(`混蛋。`);
							} else {
								r.push(`cunt.`);
							}
							r.push(`不过 ${his} face is towards the crowd, ${his} 心思全集中在你坚硬的阴茎上，它正抽插着 ${him} at an angle; to ${him}, this is torture. ${He} gasps when your seed flows into ${him}, orgasming unwillingly <span class="green">applause from your guests.</span> 此时, ${he} 彻底崩溃，像孩子一样痛哭流涕，因那不受欢迎的温暖 ${his} lower belly.`);
						} else {
							r.push(`${slave.slaveName}对即将发生的事并不特别兴奋，但${he}已经为此做好了充分准备，并把它当作生活中不可避免的事实接受了。一个人能当上富有生态建筑主人的奴隶-${wife}，已经不算最糟了。你`);
							if (!hasAnyLegs(slave)) {
								r.push(`把 ${him} 抱起，将 ${him} 举在身前，同时把 ${his} 的内裤拉下。你展现出相当灵巧的手法，一边将 ${him} 贴在自己的 ${PCChest} 上，一边把阴茎探入 ${him} 体内。`);
							} else {
								r.push(`牵起 ${his} 的手，将 ${him} 拉到 ${his} 脚边，同时 ${he} 扭身褪下 ${his} 的内裤。${He} 为你翘起 ${his} 的臀部，你将阴茎滑入 ${him} 体内，随后抓住 ${his} 的 ${knees} 并抽送`);
								if (hasBothLegs(slave)) {
									r.push(`them`);
								} else {
									r.push(`it`);
								}
								r.push(`托起 ${him} 悬在半空中，使其被你贯穿。`);
							}
							r.push(`不过 ${his} face is towards the crowd, ${his} 心思全集中在你坚硬的阴茎上，它正抽插着 ${him} at an angle; to ${him}, it is what it is. ${He} gasps when your seed flows into ${him}, orgasming shortly after to <span class="green">applause from your guests.</span>`);
						}
					}

					r.push(`接下来的几天里，你会反复fuck他们，${pregUnsure ? `hopefully ` : ``}ensuring`);
					if (brides.every(b => b.devotion < -20)) {
						r.push(`尽管他们抗议，还是受孕了。`);
					} else if (brides.some(b => b.devotion < -20)) {
						const lowDevNames = brides
							.filter(slave => slave.devotion < -20)
							.map(slave => slave.slaveName);
						r.push(`受孕，尽管有${toSentence(lowDevNames)}的`);
						if (slave1.trust > 20) {
							r.push(`反抗你的企图。`);
						} else {
							r.push(`protests.`);
						}
					} else {
						r.push(`impregnation.`);
					}
				}
				/** @type {Map<FC.HumanID, boolean>} */
				const outcomes = new Map();
				for (const slave of brides) {
					outcomes.set(slave.ID, tryKnockMeUp(slave, 100, 2, V.PC));
				}
				if (brides.every((b) => b.vagina === 0 || (b.mpreg === 1 && b.anus === 0))) {
					r.push(`自然，仪式<span class="lime">夺走了${hisC}的童贞；</span>`);
					if (!solo && brides.every((b) => b.fetish === Fetish.MINDBROKEN)) {
						r.push(`they didn't notice.`);
					} else if (!solo && brides.every((b) => b.devotion + b.trust >= 175)) {
						r.push(`他们非常高兴<span class="hotpink">他们的第一次是和你一起的，而且如此特别。</span>`);
						brides.forEach(slave => slave.devotion += 5);
					} else if (!solo && brides.every((b) => b.devotion < -20 && b.trust > 20)) {
						r.push(`他们<span class="mediumorchid">把那个留给特别的人。</span>`);
						brides.forEach(slave => slave.devotion -= 5);
					} else if (!solo && brides.every((b) => b.devotion < -20)) {
						r.push(`they wept at the`);
						if (brides.every(b => canSee(b))) {
							r.push(`sight`);
						} else {
							r.push(`feeling`);
						}
						r.push(`从他们 <span class="mediumorchid"> 被玷污处积聚的精液`);
						if (slave1.mpreg === 1) {
							r.push(`assholes.</span>`);
						} else {
							r.push(`阴户。</span>`);
						}
						brides.forEach(slave => slave.devotion -= 10);
					} else if (!solo && brides.every((b) => b.devotion >= -20)) {
						r.push(`他们很高兴你至少让这件事变得 <span class="hotpink">愉快</span>。`);
						brides.forEach(slave => slave.devotion += 2);
					} else {
						const cum = [];
						for (let i = 0; i < ML; i++) {
							const slave = brides[i];
							const {his} = getPronouns(slave);

							if (slave.fetish === Fetish.MINDBROKEN) {
								r.push(`${slave.slaveName}没有注意到，`);
							} else if (slave.devotion + slave.trust >= 175) {
								r.push(`${slave.slaveName} 非常高兴 <span class="hotpink">${his} 的第一次是和你一起，而且如此特别</span>`);
								slave.devotion += 5;
							} else if (slave.devotion < -20 && slave.trust > 20) {
								r.push(`${slave.slaveName}曾<span class="mediumorchid">把那个留给某个特别的人</span>`);
								slave.devotion -= 5;
							} else if (slave.devotion < -20) {
								r.push(`${slave.slaveName}因${(canSee(slave)) ? `sight` : `feeling`} of cum pooling from ${his} <span class="mediumorchid">defiled ${(slave.mpreg === 1) ? `asshole</span>` : `pussy</span>`}`);
								slave.devotion -= 10;
							} else {
								r.push(`${slave.slaveName}很高兴你至少让它变得<span class="hotpink">愉快</span>`);
								slave.devotion += 2;
							}
						}
						r.push(`${toSentence(cum, ", while ")}.`);
					}
					for (const slave of brides) {
						if (slave.mpreg === 1) {
							slave.anus = 1;
						} else {
							slave.vagina = 1;
						}
					}
				} else {
					for (const slave of brides) {
						const {he, his} = getPronouns(slave);
						if (slave.vagina === 0 || (slave.mpreg === 1 && slave.anus === 0)) {
							r.push(`自然，仪式 <span class="lime">夺走了 ${slave.slaveName} 的童贞；</span>`);
							if (slave.fetish === Fetish.MINDBROKEN) {
								r.push(`${he} 没有注意到。`);
							} else if (slave.devotion + slave.trust >= 175) {
								r.push(`${he}非常高兴<span class="hotpink">${his}的第一次是和你一起，而且如此特别。</span>`);
								slave.devotion += 5;
							} else if (slave.devotion < -20 && slave.trust > 20) {
								r.push(`${he} <span class="mediumorchid">原本把那留给特别的人。</span>`);
								slave.devotion -= 5;
							} else if (slave.devotion < -20) {
								r.push(`${he} wept at the`);
								if (canSee(slave)) {
									r.push(`sight`);
								} else {
									r.push(`feeling`);
								}
								r.push(`从 ${his} <span class="mediumorchid"> 被玷污处积聚的精液`);
								if (slave.mpreg === 1) {
									r.push(`混蛋。</span>`);
								} else {
									r.push(`小穴。</span>`);
								}
								slave.devotion -= 10;
							} else {
								r.push(`至少你让这事变得<span class="hotpink">愉快</span>。`);
								slave.devotion += 2;
							}
							if (slave.mpreg === 1) {
								slave.anus = 1;
							} else {
								slave.vagina = 1;
							}
						}
					}
				}

				if (!solo && brides.every((b) => b.fetish === "pregnancy" && b.fetishStrength > 60)) {
					if (brides.every((b) => b.devotion + b.trust >= 175)) {
						r.push(`作为怀孕恋物癖者，<span class="hotpink">他们自信地相信这场婚礼将是他们人生的巅峰。</span>`);
						brides.forEach(slave => slave.devotion += 20);
					} else if (brides.every((b) => b.devotion < -20 && b.trust > 20)) {
						r.push(`作为可憎的怀孕恋物癖者，<span class="hotpink">得到 ${pregUnsure ? `impregnanted` : `pregnant`}是仪式中最精彩的部分。</span>`);
						brides.forEach(slave => slave.devotion += 1);
					} else if (brides.every((b) => b.devotion < -20)) {
						r.push(`作为怀孕癖者，获得 ${pregUnsure ? `forcefully impregnanted` : `raped pregnant`}由他们憎恨的人做出，让他们百感交集。`);
					} else if (brides.every((b) => b.devotion >= -20)) {
						r.push(`作为怀孕癖好者，<span class="hotpink">they非常享受被 ${pregUnsure ? `inseminated` : `knocked up`} 以如此张扬的方式。</span>`);
						brides.forEach(slave => slave.devotion += 10);
					} else {
						const pregFet = [];
						r.push(`As pregnancy fetishists, `);
						for (const slave of brides) {
							const {he, his, him} = getPronouns(slave);
							if (slave.devotion + slave.trust >= 175) {
								r.push(`<span class="hotpink">${slave.slaveName}坚信这场婚礼将是${his}一生中的高光时刻</span>`);
								slave.devotion += 20;
							} else if (slave.devotion < -20 && slave.trust > 20) {
								r.push(`<span class="hotpink">尽管 ${his} 憎恨，仍获得 ${!fertKnown(slave) || !outcomes.get(slave.ID) ? `impregnanted` : `pregnant`}对${slave.slaveName}</span>来说是仪式中最精彩的部分`);
								slave.devotion += 1;
							} else if (slave.devotion < -20) {
								r.push(`对${slave.slaveName}来说，获得 ${!fertKnown(slave) || !outcomes.get(slave.ID) ? `forcefully impregnanted` : `raped pregnant`}由${he}憎恨的人做出，让${him}百感交集`);
							} else {
								r.push(`<span class="hotpink">${slave.slaveName}非常享受得到${!fertKnown(slave) || !outcomes.get(slave.ID) ? `inseminated` : `knocked up`} in such an ostentatious fashion</span>`);
								slave.devotion += 10;
							}
						}
						r.push(`${toSentence(pregFet, ", whereas ")}.`);
					}
				} else {
					for (const slave of brides) {
						const {his, him} = getPronouns(slave);
						if (slave.fetish === "pregnancy" && slave.fetishStrength > 60) {
							if (slave.devotion + slave.trust >= 175) {
								r.push(`作为怀孕癖好者，<span class="hotpink">${slave.slaveName}自信地相信这场婚礼将是${his}人生的巅峰。</span>`);
								slave.devotion += 20;
							} else if (slave.devotion < -20 && slave.trust > 20) {
								r.push(`作为一个可憎的怀孕癖好者，<span class="hotpink">得到 ${!fertKnown(slave) || !outcomes.get(slave.ID) ? `impregnanted` : `pregnant`} 是仪式中</span>对${slave.slaveName}来说最棒的部分。`);
								slave.devotion += 1;
							} else if (slave.devotion < -20) {
								r.push(`作为一个怀孕癖好者，得到 ${!fertKnown(slave) || !outcomes.get(slave.ID) ? `forcefully impregnanted` : `raped pregnant`} 被${slave.slaveName}讨厌的人做了，让${him}心情十分复杂。`);
							} else {
								r.push(`作为一名怀孕恋物癖者，<span class="hotpink">${slave.slaveName}非常享受被 ${!fertKnown(slave) || !outcomes.get(slave.ID) ? `inseminated` : `knocked up`} 以如此张扬的方式。</span>`);
								slave.devotion += 10;
							}
						}
					}
				}
			} else if (V.weddingPlanned === 1) {
				App.Events.addParagraph(node, r);
				r = [];
				r.push(`然后，你把${hisC}面纱${s}翻过${hisC}头${s}，好让${heC}能`);
				if (V.PC.dick !== 0) {
					r.push(`suck your dick`);
					if (V.PC.vagina !== -1) {
						r.push(`and`);
					}
				}
				if (V.PC.vagina !== -1) {
					r.push(`eat you out`);
				}
				r.push(`按照仪式的要求，在您的宾客面前。`);
				if (!solo && brides.every((b) => b.fetish === Fetish.MINDBROKEN)) {
					r.push(`${HeC}以机械般的服从态度处理${hisC}的任务。你很快达到高潮，`);
					if (V.PC.dick !== 0) {
						r.push(`射出你的精液${canPenetrateThroat(V.PC) ? `down ${slave1.slaveName}'s throat` : `into ${slave1.slaveName}'s mouth`}.`);
					} else {
						r.push(`用女性爱液覆盖${slave1.slaveName}的脸。`);
					}
					r.push(`你的宾客和他们的随侍奴隶<span class="green">为圆房而鼓掌，</span>更确切地说，是为圆房的第一阶段鼓掌。不过，余下的部分将在私下进行，你一把抱起你的新奴隶${wives}，把他们带回主卧。当你把他们搂在怀里时，他们心不在焉地把头靠在你的${PCChest}上${(brides.every(b => canSee(b))) ? `, 用空洞的眼神仰望着你` : ``}.`); // TODO: will need a rewrite
				} else if (!solo && brides.every((b) => b.devotion + b.trust >= 175)) {
					r.push(`${HeC} 着手处理 ${hisC} 任务`);
					if (slave1.fetish === "cumslut") {
						r.push(`enthusiastically,`);
					} else {
						r.push(`with a will,`);
					}
					r.push(`以及你立刻达到高潮，`);
					if (V.PC.dick !== 0) {
						r.push(`射出你的精液${canPenetrateThroat(V.PC) ? `down ${slave1.slaveName}'s throat` : `into ${slave1.slaveName}'s mouth`}.`);
					} else {
						r.push(`用女性爱液覆盖${slave1.slaveName}的脸。`);
					}
					r.push(`你的宾客和随侍奴隶<span class="green">为圆房而鼓掌</span>，或者说，是为圆房的第一阶段鼓掌。不过，余下的部分将私下进行，你一把抱起你的新奴隶${wives}，把他们带回主卧室。他们把头靠在你的${PCChest}上`);
					r.push(`当你把他们抱在怀里时${(brides.every(b => canSee(b))) ? `, staring up at you` : ``}`); // TODO: will need a rewrite
				} else if (!solo && brides.every((b) => b.devotion < -20 && b.trust > 20)) {
					const {
						He,
						his, him
					} = getPronouns(slave1);
					r.push(`${HeC}惴惴不安地接近${hisC}任务，以至于进展得太慢，于是你抓住${slave1.slaveName}的头，改为对着${him}的嘴抽插。${He}被噎得干呕、呛咳，泪水顺着${his}的脸颊流下，你当众侵犯${his}的嘴。你很快就达到了高潮，`);
					if (V.PC.dick !== 0) {
						r.push(`射出你的精液${canPenetrateThroat(V.PC) ? `down ${his} throat` : `into ${his} mouth`}.`);
					} else {
						r.push(`用女精液糊满${his}的脸。`);
					}
					r.push(`你的宾客及其随侍奴隶 <span class="green">为圆房而鼓掌</span>——更确切地说，是为圆房的第一阶段。不过，其余部分将私下进行，你一把抱起你的新奴隶 ${wives}，把他们带回主卧。他们`);
					if (brides.every(b => canSee(b))) {
						r.push(`用恐惧而充满憎恨的眼睛抬头看着你，`);
					} else {
						r.push(`seems to be`);
					}
					r.push(`把迄今为止发生的一切都怪罪于你。`);// TODO: will need a rewrite
				} else if (!solo && brides.every((b) => b.devotion < -20)) {
					const {
						He,
						his, him
					} = getPronouns(slave1);
					r.push(`${HeC}惴惴不安地接近${hisC}任务，以至于进展得太慢，于是你抓住${slave1.slaveName}的头，改为对着${him}的嘴抽插。${He}被噎得干呕、呛咳，泪水顺着${his}的脸颊流下，你当众侵犯${his}的嘴。你很快就达到了高潮，`);
					if (V.PC.dick !== 0) {
						r.push(`射出你的精液${canPenetrateThroat(V.PC) ? `down ${his} throat` : `into ${his} mouth`}.`);
					} else {
						r.push(`用女精液糊满${his}的脸。`);
					}
					r.push(`你的宾客及其随侍奴隶 <span class="green">为圆房而鼓掌</span>——更确切地说，是为圆房的第一阶段。不过，其余部分将私下进行，你一把抱起你的新奴隶 ${wives}，把他们带回主卧。他们`);
					if (brides.every(b => canSee(b))) {
						r.push(`用恐惧而饱含泪水的眼睛抬头看着你`);
					} else {
						r.push(`seem`);
					}
					r.push(`仿佛在恳求你不要这样做。`); // TODO: will need a rewrite
				} else if (!solo && brides.every((b) => b.devotion >= -20)) {
					r.push(`${HeC} 着手处理 ${hisC} 任务`);
					if (slave1.fetish === "cumslut") {
						r.push(`enthusiastically,`);
					} else {
						r.push(`obediently,`);
					}
					r.push(`以及你立刻达到高潮，`);
					if (V.PC.dick !== 0) {
						r.push(`射出你的精液${canPenetrateThroat(V.PC) ? `down their throat` : `into their mouth`}.`);
					} else {
						r.push(`用女精液糊满他们的脸。`);
					}
					r.push(`你的宾客及其随侍奴隶 <span class="green"> 为圆房</span>鼓掌，更确切地说，是为圆房的第一阶段鼓掌。不过，剩下的部分将私下进行，你抱起你的新奴隶 ${wives}，把他们带回主卧。他们看起来`);
					if (brides.every(b => canSee(b))) {
						r.push(`抬头看着你，他们的眼睛`);
					}
					r.push(`unsure.`); // TODO: will need a rewrite
				} else {
					for (let i = 0; i < ML; i++) {
						const slave = brides[i];
						const {
							He,
							his, him, wife
						} = getPronouns(slave);
						if (ML === 1) {
							r.push(`${slave.slaveName}接近${his}的任务`);
						} else {
							if (i === 0) {
								r.push(`${slave.slaveName} 先来。${He} 接近 ${his} 任务`);
							} else {
								r.push(`接下来轮到 ${slave.slaveName}。${He} 承担 ${his} 任务`);
							}
						}
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`以机械般的服从。你迅速达到高潮，`);
							if (V.PC.dick !== 0) {
								r.push(`射出你的精液${canPenetrateThroat(V.PC) ? `down ${his} throat` : `into ${his} mouth`}.`);
							} else {
								r.push(`用女精液糊满${his}的脸。`);
							}
							r.push(`你的宾客和他们的随侍奴隶<span class="green">为圆房而鼓掌，</span>更确切地说，是为圆房的第一阶段鼓掌。不过，余下的部分将在私下进行，你一把抱起你的新奴隶${wife}，把${him}带回主卧。当你把${him}搂在怀里时，${He}心不在焉地把${his}头靠在你的${PCChest}上${(canSee(slave)) ? `, 用空洞的眼神仰望着你` : ``}.`);
						} else if (slave.devotion + slave.trust >= 175) {
							if (slave.fetish === "cumslut") {
								r.push(`enthusiastically,`);
							} else {
								r.push(`with a will,`);
							}
							r.push(`以及你立刻达到高潮，`);
							if (V.PC.dick !== 0) {
								r.push(`射出你的精液${canPenetrateThroat(V.PC) ? `down ${his} throat` : `into ${his} mouth`}.`);
							} else {
								r.push(`用女精液糊满${his}的脸。`);
							}
							r.push(`你的宾客和他们的随侍奴隶<span class="green">为圆房而鼓掌，</span>更确切地说，是为圆房的第一阶段鼓掌。不过，余下的部分将在私下进行，你一把抱起你的新奴隶${wife}，把${him}带回主卧。当你把${him}搂在怀里时，${He}把${his}头靠在你的${PCChest}上${(canSee(slave)) ? `, staring up at you` : ``}.`);
						} else if (slave.devotion < -20 && slave.trust > 20) {
							r.push(`怀着忐忑不安的心情，以至于进展太过缓慢，于是你抓住${his}的头，转而用${him}的嘴来口交。${He}干呕着、喘着气，泪水顺着${his}的脸颊流下，而你当众侵犯着${his}的嘴。你随即达到了高潮，`);
							if (V.PC.dick !== 0) {
								r.push(`射出你的精液${canPenetrateThroat(V.PC) ? `down ${his} throat` : `into ${his} mouth`}.`);
							} else {
								r.push(`用女精液糊满${his}的脸。`);
							}
							r.push(`你的宾客及其随侍奴隶<span class="green">为这一圆满结合而鼓掌</span>，或者更确切地说，是为圆满结合的第一阶段而鼓掌。不过，其余的部分将在私下进行，于是你抱起你的新奴隶${wife}，把${him}带回主卧室。${He}`);
							if (canSee(slave)) {
								r.push(`用恐惧而充满憎恨的眼睛抬头看着你，`);
							} else {
								r.push(`seems to be`);
							}
							r.push(`把迄今为止发生的一切都怪罪于你。`);
						} else if (slave.devotion < -20) {
							r.push(`怀着忐忑不安的心情，以至于进展太过缓慢，于是你抓住${his}的头，转而用${him}的嘴来口交。${He}干呕着、喘着气，泪水顺着${his}的脸颊流下，而你当众侵犯着${his}的嘴。你随即达到了高潮，`);
							if (V.PC.dick !== 0) {
								r.push(`射出你的精液${canPenetrateThroat(V.PC) ? `down ${his} throat` : `into ${his} mouth`}.`);
							} else {
								r.push(`用女精液糊满${his}的脸。`);
							}
							r.push(`你的宾客及其随侍奴隶<span class="green">为这一圆满结合而鼓掌</span>，或者更确切地说，是为圆满结合的第一阶段而鼓掌。不过，其余的部分将在私下进行，于是你抱起你的新奴隶${wife}，把${him}带回主卧室。${He}`);
							if (canSee(slave)) {
								r.push(`用恐惧而饱含泪水的眼睛抬头看着你`);
							} else {
								r.push(`seems`);
							}
							r.push(`仿佛在恳求你不要这样做。`);
						} else {
							if (slave.fetish === "cumslut") {
								r.push(`enthusiastically,`);
							} else {
								r.push(`obediently,`);
							}
							r.push(`以及你立刻达到高潮，`);
							if (V.PC.dick !== 0) {
								r.push(`射出你的精液${canPenetrateThroat(V.PC) ? `down ${his} throat` : `into ${his} mouth`}.`);
							} else {
								r.push(`用女精液糊满${his}的脸。`);
							}
							r.push(`你的宾客及其随侍奴隶<span class="green">为这一圆满结合而鼓掌</span>，或者更确切地说，是为圆满结合的第一阶段而鼓掌。不过，其余的部分将在私下进行，于是你抱起你的新奴隶${wife}，把${him}带回主卧室。${He}看起来`);
							if (canSee(slave)) {
								r.push(`抬头看着你，${his}的眼睛`);
							}
							r.push(`unsure.`);
						}
					}
				}
			}

			if (V.weddingPlanned === 3 || V.weddingPlanned === 1) {
				if (brides.some(b => b.relationship !== 0)) {
					if (slave1.relationshipTarget === V.marrying[1]) {
						if (!solo && brides.every((b) => b.fetish === Fetish.MINDBROKEN)) {
							// TODO: write these
						} else if (!solo && brides.every((b) => b.devotion + b.trust >= 175)) {
							r.push(`他们之间的关系如今牵涉到你，<span class="hotpink">让他们兴奋至极。</span>`);
							brides.forEach(slave => slave.devotion += 10);
						} else if (!solo && brides.every((b) => b.devotion < -20 && b.trust > 20)) {
							// TODO: write these
						} else if (!solo && brides.every((b) => b.devotion < -20)) {
							r.push(`你竟允许他们继续在一起——尽管是作为你的${wives}——<span class="hotpink">这让他们开始以新的眼光看待你。</span>`);
							brides.forEach(slave => slave.devotion += 15);
						} else if (!solo && brides.every((b) => b.devotion >= -20)) {
							r.push(`你愿意让他们继续在一起，尽管是作为你的${wives}，这让他们<span class="hotpink">对未来抱有谨慎的乐观。</span>`);
							brides.forEach(slave => slave.devotion += 5);
						} else {
							const reactions = [];
							for (let i = 0; i < ML; i++) {
								const slave = brides[i];
								const {he} = getPronouns(slave);

								if (slave.devotion + slave.trust >= 175) {
									reactions.push(`${slave.slaveName}对你们的关系如今包含了你感到兴奋，并承诺会努力让其他人像${he}那样看待你`);
									slave.devotion += 10;
								} else if (slave.devotion < -20) {
									reactions.push(`${slave.slaveName}确信这是某种诡计`);
								} else if (slave.devotion >= -20) {
									reactions.push(`${slave.slaveName}只是<span class="hotpink">对他们共同的未来谨慎乐观</span>`);
									slave.devotion += 5;
								}
							}
							r.push(`${toSentence(reactions, ", while")}.`);
						}
					} else {
						for (const slave of brides) {
							const {
								he, his
							} = getPronouns(slave);
							if (slave.relationship !== 0) {
								if (slave.devotion + slave.trust >= 175) {
									if (slave.relationship > 0) {
										const relSlave = getSlave(slave.relationshipTarget);
										if (relSlave) {
											const {his2} = getPronouns(relSlave).appendSuffix("2");
											r.push(`${slave.slaveName}'s`);
											if (slave.relationship > 2) {
												r.push(`ex`);
											} else {
												r.push(`friend`);
											}
											r.push(`<span class="mediumorchid">感到失望</span>，因为他们的关系不得不结束，并且<span class="gold">担心</span>${his2}${(slave.relationship > 2) ? `ex` : `companion`}'s future.`);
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
									}
								} else if (slave.devotion < -20) {
									if (slave.relationship === -1) {
										r.push(`${slave.slaveName} <span class="mediumorchid">憎恨</span>，因为${he}只能属于你，而<span class="gold">害怕</span>如果${he}越轨会发生什么。`);
										slave.devotion -= 40;
										slave.trust -= 40;
									} else if (slave.relationship > 0) {
										const relSlave = getSlave(slave.relationshipTarget);
										if (relSlave) {
											const {his2} = getPronouns(relSlave).appendSuffix("2");
											if (slave.relationship === 4) {
												r.push(`${slave.slaveName}和${his}的前任<span class="mediumorchid">都憎恨</span>他们的关系不得不结束，并且<span class="gold">害怕</span>，为彼此的未来担忧。${relSlave.slaveName}尤其<span class="mediumorchid">愤怒</span>，看着${his2}一生的挚爱被这样夺走并被操到怀孕。`);
												relSlave.devotion -= 60;
												relSlave.trust -= 40;
												slave.devotion -= 40;
												slave.trust -= 40;
											} else if (slave.relationship === 3) {
												r.push(`${slave.slaveName}和${his}的前任<span class="mediumorchid">都憎恨</span>他们的关系不得不结束，并且<span class="gold">害怕</span>，为彼此的未来担忧。${relSlave.slaveName}尤其<span class="mediumorchid">痛心</span>，在目睹${his2}一生的挚爱被这样夺走并被操到怀孕之后。`);
												relSlave.devotion -= 30;
												relSlave.trust -= 30;
												slave.devotion -= 50;
												slave.trust -= 30;
											} else {
												r.push(`${slave.slaveName}和${his}的朋友<span class="mediumorchid">都憎恨</span>他们的关系不得不结束，并且<span class="gold">害怕</span>，为彼此的未来担忧。`);
												relSlave.devotion -= 20;
												relSlave.trust -= 20;
												slave.devotion -= 20;
												slave.trust -= 20;
											}
										}
									}
								} else {
									if (slave.relationship === -1) {
										r.push(`${slave.slaveName} <span class="mediumorchid">不喜欢</span>，认为${he}必须只属于你，并且<span class="gold">担心</span>如果${he}出轨会发生什么。`);
										slave.devotion -= 10;
										slave.trust -= 10;
									} else if (slave.relationship > 0) {
										const relSlave = getSlave(slave.relationshipTarget);
										if (relSlave) {
											const {him2, his2} = getPronouns(relSlave).appendSuffix("2");
											if (slave.relationship === 4) {
												r.push(`${slave.slaveName}和${his}两人的前任都<span class="mediumorchid">怨恨</span>他们的关系不得不结束，并且<span class="gold">为彼此担心</span>。${relSlave.slaveName}尤其<span class="mediumorchid">受伤</span>，因为看着${his2}的今生挚爱被这样抢走并操到怀孕。`);
												relSlave.devotion -= 20;
												relSlave.trust -= 20;
												slave.devotion -= 30;
												slave.trust -= 20;
											} else if (slave.relationship === 3) {
												r.push(`${slave.slaveName}和${his}两人的前任都<span class="mediumorchid">感到难过</span>，因为他们的关系不得不结束，并且<span class="gold">为彼此担心</span>。${relSlave.slaveName}有点<span class="mediumorchid">嫉妒</span>你，因为你从${him2}眼皮底下抢走了这么好的对象。`);
												relSlave.devotion -= 10;
												relSlave.trust -= 10;
												slave.devotion -= 15;
												slave.trust -= 10;
											} else {
												r.push(`${slave.slaveName}和${his}的朋友都<span class="mediumorchid">感到失望</span>，因为他们的关系不得不结束，并且<span class="gold">为彼此担心</span>。`);
												relSlave.devotion -= 5;
												relSlave.trust -= 5;
												slave.devotion -= 5;
												slave.trust -= 5;
											}
										}
									}
								}
							}
						}
					}
				}
			}

			if (V.weddingPlanned === 3) { // Impregnation ceremony
				for (const slave of brides) {
					slave.relationship = -3;
					seX(slave, slave.mpreg ? "anal" : "vaginal", V.PC);
					repX(1250, "event", slave);
					makeTrinkets(slave);
				}
				if (FutureSocieties.isActive('FSRestart') && V.eugenicsFullControl !== 1 && brides.some(b => b.breedingMark === 0 || V.propOutcome === 0)) {
					r.push(`你以这种公开展示他们反对的一切的方式，<span class="red">激怒</span>了社会精英。`);
					V.failedElite += 500;
				} else if (FutureSocieties.isActive('FSRestart') && (brides.some(b => b.breedingMark === 1))) {
					r.push(`社会精英<span class="green">非常满意</span>于这种对其价值观的公开展示。`); // TODO: not happy with this sentence
					V.failedElite -= 250;
				}
			} else if (V.weddingPlanned === 1) { // Straightforward ceremony
				for (const slave of brides) {
					slave.relationship = -3;
					seX(slave, "oral", V.PC);
					repX(2000, "event", slave);
					makeTrinkets(slave);
				}
			}
		} else if (V.weddingPlanned === 2) { // Orgiastic ceremony
			if (
				brides.every((b) => b.fetish === Fetish.MINDBROKEN) ||
				brides.every((b) => b.devotion + b.trust >= 175) ||
				brides.every((b) => b.devotion < -20 && b.trust > 20) ||
				brides.every((b) => b.devotion < -20) ||
				brides.every((b) => b.devotion >= -20)
			) {
				if (slave1.fetish === Fetish.MINDBROKEN) {
					// TODO: rewrite for slaves that can't walk
					r.push(`They spent the day before resting and preparing themselves, if you can call sitting around mindlessly preparing. They spend most of the day-long party at the center of a nonstop gangbang, occasionally moaning as more of a physical reaction than anything. The theory is that they'll be bound to you as your slave ${wives} 从这一天起，因此他们必须获得性奴隶应有的淫荡'责任已经撇清了。无论他们对这个主意有什么看法，你的客人们都热情地参与进来，完全不受你的奴隶的妨碍's utter emptiness. Many brought their own slaves to participate, too. ${namesString} spend hours with numerous cocks inside them, with attending slaves using their mouths on any erogenous zones they can reach. When the moment of the ceremony nears, they are extracted and taken off to be bathed.`);
					App.Events.addParagraph(node, r);
					r = [];
					r.push(`They return shortly, looking exhausted but otherwise uncaring. They're naked still, their skin clean, and are`);
					if (!brides.every(b => hasAnyLegs(b))) {
						r.push(`carried`);
					} else {
						r.push(`led`);
					}
					r.push(`to you for the ceremony by other slaves. The only evident signs that they've had sex with more than a hundred people today is their asses, which look rather well traveled, and their tiredness. They can't conceal their tiredness, and lean against you subconsciously. ${capFirstChar(V.assistant.name)} 为他们念了简短的诵词，而你将一枚朴素的钢环`);
					r.push(...ringCeremony());
					App.Events.addParagraph(node, r);
					r = [];
					// TODO: marked for rewrite
					r.push(`仪式一结束，你便抱起你的新奴隶 ${wives} to carry them back into the master bedroom. They rest their heads against your ${PCChest} 当你把他们抱在怀里时，等他们回到家，他们'已经熟睡。你轻轻把它们放在床上，蜷缩在它们身后，感受着这些筋疲力尽的奴隶身体的动物般的温暖' 胸口随着呼吸起伏。`);
				} else if (slave1.devotion + slave1.trust >= 175) {
					// TODO: rewrite for slaves that can't walk
					r.push(`They spent the day before resting and preparing themselves, and this was a necessary precaution. They spend most of the day-long party at the center of a nonstop gangbang. The theory is that they'从今往后将作为你的奴隶${wives}与你绑定，所以他们必须获得性奴隶应有的放荡's responsibility out of the way now. Whatever their opinions on the idea, <span class="green">your guests take part with enthusiasm,</span> 许多人还带来了自己的奴隶一同参与。 ${namesString} spend hours with numerous cocks inside them, with attending slaves using their mouths on any erogenous zones they can reach. When the moment of the ceremony nears, they're extracted and taken off to be bathed.`);
					App.Events.addParagraph(node, r);
					r = [];
					r.push(`They return shortly, looking exhausted but rather proud of themselves for getting through all that. They're naked still, their skin clean, and`);
					if (brides.every(b => !hasAnyLegs(b))) {
						r.push(`are carried`);
					} else {
						r.push(`come confidently`);
					}
					r.push(`to stand by you for the ceremony. The only evident signs that they've had sex with more than a hundred people today is their asses, which look rather well-traveled, and their tiredness. They do their best to conceal how ready to sleep they are, but they lean against you a little. ${capFirstChar(V.assistant.name)} 为他们念了简短的诵词，而你将一枚朴素的钢环`);
					r.push(...ringCeremony());
					App.Events.addParagraph(node, r);
					r = [];
					// TODO: marked for rewrite
					r.push(`仪式一结束，你便抱起你的新奴隶 ${wives} to carry them back into the master bedroom. They rest their heads against your ${PCChest} 当你把他们抱在怀里时，等他们回到家，他们'已经熟睡。你轻轻把它们放在床上，蜷缩在它们身后，感受着这些筋疲力尽的奴隶身体的动物般的温暖'的胸膛随着呼吸起伏。`);
				} else if (slave1.devotion < -20 && slave1.trust > 20) {
					// TODO: rewrite for slaves that can't walk
					r.push(`They spent the day before resting and trying to ready themselves, and this was a necessary precaution. They spend most of the day-long party at the center of a nonstop gangbang, screaming mixed cries of pleasure and horror. The theory is that they'从今往后将作为你的奴隶${wives}与你绑定，所以他们必须获得性奴隶应有的放荡's responsibility out of the way now. Whatever their opinions on the idea, your guests take part with enthusiasm, completely unhampered by your slave's 完全不愿意。许多人还带了自己的奴隶来参与。${namesString} 花数小时让许多阴茎进入体内，随行的奴隶则用嘴去舔任何他们能触及的性敏感区域。当仪式的时刻临近时，他们'被取出并带去洗澡。`);
					App.Events.addParagraph(node, r);
					r = [];
					r.push(`They return shortly, looking exhausted and annoyed. They'仍赤身裸体，皮肤干净，不情愿地走到你身边参加仪式，一直盯着你。唯一明显的表现是他们've had sex with more than a hundred people today is their asses, which look rather well traveled, and their tiredness. They do their best to conceal their tiredness and look stronger than they are, choosing to struggle to stand instead of leaning against you. ${capFirstChar(V.assistant.name)} 为他们念了简短的诵词，而你将一枚朴素的钢环`);
					r.push(...ringCeremony());
					App.Events.addParagraph(node, r);
					r = [];
					// TODO: marked for rewrite
					r.push(`仪式完成后，你一把抱起你那个新的、正抗议着的奴隶 ${wives} to carry them back into the master bedroom. They rest their heads against your ${PCChest}, simply too tired to care anymore. By the time they're home, they're fast asleep. You set them gently down on the bed and curl up behind them, feeling the animal warmth of their bodies as the exhausted slaves' chests rise and fall with their breathing. They squirm slightly in their sleep to the unwelcome feeling of your arm around them.`);
				} else if (slave1.devotion < -20) {
					// TODO: rewrite for slaves that can't walk
					r.push(`他们在前一天花了一整天的时间休息和哭泣，这是必要的预防措施。他们大部分时间都被塞在派对的中心，被一群群人轮奸，发出混合着快感和恐惧的尖叫，声音撕裂了喉咙。理论是，从这一天起，他们将永远成为你的奴隶 ${wives}，所以他们现在必须彻底释放出性奴应尽的放荡责任，将身体彻底献上。无论他们对这个想法有什么看法，你的客人都充满狂热地参与其中，完全无视你奴隶那歇斯底里的抗拒。许多人还带来了自己的奴隶一起参与，场面更加混乱。 ${namesString} 他们被无数根阴茎贯穿，身体被塞满，每一根都深入到最深处，随行的奴隶则用嘴疯狂地舔舐他们能触及的每一个敏感部位，舌头在大腿内侧、肛门周围、阴蒂上反复游走，唾液和体液混合成粘稠的液体，滴落在地板上。当仪式的时刻临近时，他们被从人群中拽出，拖到一旁，被粗暴地清洗，水柱狠狠地冲刷着他们满是精液和汗水的身体，直到他们彻底干净，被重新带入到下一个环节。`);
					App.Events.addParagraph(node, r);
					r = [];
					r.push(`他们很快回来了，看上去筋疲力尽、神情沮丧。他们仍然赤裸着，皮肤干净，不情愿地站到你身边参加仪式，只想快点结束。唯一明显的迹象表明他们今天和一百多个人发生过性关系——他们的屁股看起来历经风雨，以及他们的疲惫。他们出于对惩罚的恐惧尽力掩饰疲惫，尽管对婚礼和你心怀不满，还是靠在你身上寻求支撑。${capFirstChar(V.assistant.name)}替他们念了简短的誓词，你把一枚朴素的钢戒指戴上`);
					r.push(...ringCeremony());
					App.Events.addParagraph(node, r);
					r = [];
					// TODO: marked for rewrite
					r.push(`仪式一结束，你就抱起你的新奴隶 ${wives}，把他们抱回主卧室。他们把头靠在你的 ${PCChest} 上，累得再也顾不上别的。到家时，他们已经睡熟了。你轻轻把他们放在床上，蜷缩在他们身后，感受着他们身体动物般的温暖，疲惫的奴隶们的胸膛随着呼吸起伏。`);
				} else {
					// TODO: rewrite for slaves that can't walk
					r.push(`They spent the day before resting and reluctantly preparing themselves, and this was a necessary precaution. They spend most of the day-long party at the center of a nonstop gangbang, moaning and wincing as they takes cock after cock. The theory is that they'll be bound to you as your slave ${wives} 从这一天起，因此他们必须获得性奴隶应有的淫荡'责任已经撇清了。无论他们对这个主意有什么看法，你的客人们都热情地参与进来，完全不受你的奴隶的妨碍's lack of passion. Many brought their own slaves to participate, too. ${namesString} spend hours with numerous cocks inside them, with attending slaves using their mouths on any erogenous zones they can reach. When the moment of the ceremony nears, they're extracted and taken off to be bathed.`);
					App.Events.addParagraph(node, r);
					r = [];
					r.push(`They return shortly, looking exhausted. They're naked still, their skin clean, and come to stand by you for the ceremony. The only evident signs that they've had sex with more than a hundred people today is their asses, which look rather well traveled, and their tiredness. They do their best to conceal it, leaning against you despite the lack of love between you.`);
					// TODO: double check the devotion requirements for this, rewrite as needed
					r.push(`${capFirstChar(V.assistant.name)} 为他们念了简短的诵词，而你将一枚朴素的钢环`);
					r.push(...ringCeremony());
					App.Events.addParagraph(node, r);
					r = [];
					// TODO: marked for rewrite
					r.push(`仪式一结束，你便抱起你的新奴隶 ${wives} to carry them back into the master bedroom. They rest their head against you, so tired that they're grateful for the break from standing. By the time they're home, they're fast asleep. You set them gently down on the bed and curl up behind them, feeling the animal warmth of their bodies as the exhausted slaves' chest rise and fall with their breathing.`);
				}
			} else {
				// TODO: this section will need a major rewrite
				for (let i = 0; i < ML; i++) {
					const slave = brides[i];
					const {
						He,
						he, his, him, himself, wife
					} = getPronouns(slave);

					if (i === 0) {
						r.push(slave1.slaveName);
					} else {
						r.push(`${slave.slaveName}, meanwhile,`);
					}
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`前一天用来休息和准备 ${himself}, 如果你能把无所事事地坐着称为准备的话。 ${He} spends most of the day-long party at the center of a nonstop gangbang, occasionally moaning as more of a physical reaction than anything. The theory is that ${he}'将作为你的奴隶与你绑定 ${wife} from this day onward, so ${he} 必须获得性奴隶所需的那种放荡'责任已经撇清了。无论他们对这个主意有什么看法，你的客人们都热情地参与进来，完全不受你的奴隶的妨碍's utter emptiness. Many brought their own slaves to participate, too. ${slave.slaveName} spends hours with numerous cocks inside ${him}, with attending slaves using their mouths on any erogenous zones they can reach. When the moment of the ceremony nears, ${he}'被取出并带走沐浴。`);
						App.Events.addParagraph(node, r);
						r = [];
						r.push(`${He} 不久后回来，看起来筋疲力尽，但除此之外毫不在意。 ${He}'s naked still, ${his} skin clean and ${slave.skin}, and is led to you for the ceremony by another slave. The only evident signs that ${he}'今天和一百多个人发生过性关系的是${his}的屁股，看起来颇经沧桑，还有${his}疲惫。${He}能't conceal ${his} 疲惫，下意识地靠在你身上。 ${capFirstChar(V.assistant.name)} reads the short recitation for ${him}, 你为她戴上一枚朴素的钢戒指`);
						if (!hasAnyArms(slave)) {
							r.push(`on a cord around ${his} neck, since ${he} 没有手指可以戴上它。`);
						} else {
							r.push(`on ${his} finger.`);
						}
						r.push(`没有给你的戒指，因为这场婚姻并不约束你。`);
						App.Events.addParagraph(node, r);
						r = [];
						r.push(`仪式一结束，你便抱起你的新奴隶 ${wife} to carry ${him} 回到主卧室。 ${He} rests ${his} head against your ${PCChest} as you cradle ${him} 在你的怀里，等到 ${he}'s home, ${he}'s fast asleep. You set ${him} 轻轻放到床上，然后蜷缩在 ${him}, feeling the animal warmth of ${his} 身体，疲惫的奴隶胸膛随着 ${his} breathing.`);
					} else if (slave.devotion + slave.trust >= 175) {
						r.push(`前一天用来休息和准备 ${himself}, 而这是必要的预防措施。 ${He} spends most of the day-long party at the center of a nonstop gangbang. The theory is that ${he}'将作为你的奴隶与你绑定 ${wife} from this day onward, so ${he} must get the promiscuity that is a sex slave's responsibility out of the way now. Whatever their opinions on the idea, <span class="green">your guests take part with enthusiasm,</span> 许多人还带来了自己的奴隶一同参与。 ${slave.slaveName} spends hours with numerous cocks inside ${him}, with attending slaves using their mouths on any erogenous zones they can reach. When the moment of the ceremony nears, ${he}'被取出并带走沐浴。`);
						App.Events.addParagraph(node, r);
						r = [];
						r.push(`${He} 很快就回来了，看起来筋疲力尽，却颇为自豪于 ${himself} 因为撑过了这一切。 ${He}'仍然赤裸着，${his}的皮肤干净且${slave.skin}，自信地走到你身边参加仪式。唯一明显表明${he}'s 今天和一百多个人发生过性关系是 ${his} ass, which looks rather well-traveled, and ${his} tiredness. ${He} does ${his} 最好掩饰自己有多想睡 ${he} is, but ${he} leans against you a little. ${capFirstChar(V.assistant.name)} reads the short recitation for ${him}, 你为她戴上一枚朴素的钢戒指`);
						if (!hasAnyArms(slave)) {
							r.push(`on a cord around ${his} neck, since ${he} 没有手指可以戴上它。`);
						} else {
							r.push(`on ${his} finger.`);
						}
						r.push(`没有给你的戒指，因为这场婚姻并不约束你。`);
						App.Events.addParagraph(node, r);
						r = [];
						r.push(`仪式一结束，你便抱起你的新奴隶 ${wife} to carry ${him} 回到主卧室。 ${He} rests ${his} head against your ${PCChest} as you cradle ${him} 在你的怀里，等到 ${he}'s home, ${he}'s fast asleep. You set ${him} 轻轻放到床上，然后蜷缩在 ${him}, feeling the animal warmth of ${his} 身体，疲惫的奴隶胸膛随着 ${his} breathing.`);
					} else if (slave.devotion < -20 && slave.trust > 20) {
						r.push(`前一天都在休息并努力做好准备 ${himself}, 而这是必要的预防措施。 ${He} spends most of the day-long party at the center of a nonstop gangbang, screaming mixed cries of pleasure and horror. The theory is that ${he}'将作为你的奴隶与你绑定 ${wife} from this day onward, so ${he} 必须获得性奴隶所需的那种放荡'责任已经撇清了。无论他们对这个主意有什么看法，你的客人们都热情地参与进来，完全不受你的奴隶的妨碍's utter unwillingness. Many brought their own slaves to participate, too. ${slave.slaveName} spends hours with numerous cocks inside ${him}, with attending slaves using their mouths on any erogenous zones they can reach. When the moment of the ceremony nears, ${he}'被取出并带走沐浴。`);
						App.Events.addParagraph(node, r);
						r = [];
						r.push(`${He} 很快就回来了，看起来筋疲力尽又恼火。 ${He}'s naked still, ${his} skin clean and ${slave.skin}, and comes reluctantly to stand by you for the ceremony, glaring at you the whole time. The only evident signs that ${he}'s 今天和一百多个人发生过性关系是 ${his} 屁股，看起来相当饱经风霜，而且 ${his} tiredness. ${He} does ${his} best to conceal ${his} tiredness and look stronger than ${he} 是，选择挣扎着站起来，而不是靠在你身上。 ${capFirstChar(V.assistant.name)} reads the short recitation for ${him}, 你为她戴上一枚朴素的钢戒指`);
						if (!hasAnyArms(slave)) {
							r.push(`on a cord around ${his} neck, since ${he} 没有手指可以戴上它。`);
						} else {
							r.push(`on ${his} finger.`);
						}
						r.push(`没有给你的戒指，因为这场婚姻并不约束你。`);
						App.Events.addParagraph(node, r);
						r = [];
						r.push(`仪式完成后，你一把抱起你那个新的、正抗议着的奴隶 ${wife} to carry ${him} 回到主卧室。 ${He} rests ${his} head against your ${PCChest}, simply too tired to care anymore. By the time ${he}'s home, ${he}'已经熟睡。你轻轻把${him}放在床上，蜷缩在${him}身后，感受着${his}身体的动物般的温暖，这个筋疲力尽的奴隶's chest rises and falls with ${his} breathing. ${He} squirms slightly in ${his} 伴着你手臂环抱的那种不受欢迎的感觉入睡 ${him}.`);
					} else if (slave.devotion < -20) {
						r.push(`前一天休息，并哭着向 ${himself}, 而这是必要的预防措施。 ${He} spends most of the day-long party at the center of a nonstop gangbang, screaming mixed cries of pleasure and horror. The theory is that ${he}'从今往后将作为你的奴隶${wife}与你绑定，所以${he}必须获得性奴隶应有的放荡's responsibility out of the way now. Whatever their opinions on the idea, your guests take part with enthusiasm, completely unhampered by your slave'的彻底不愿意。许多人还带了自己的奴隶参与。${slave.slaveName}与众多阴茎在${him}内花费数小时，参加的奴隶则用嘴巴去触碰他们能到达的任何性敏感区域。当仪式的时刻临近时，${he}'被取出并带走沐浴。`);
						App.Events.addParagraph(node, r);
						r = [];
						r.push(`${He} 不久后回来，看起来疲惫又沮丧。 ${He}'的皮肤仍然赤裸，${his}的皮肤干净且${slave.skin}，并不情愿地站到你身边参加仪式，只希望仪式快点结束。${he}唯一明显的表现是，'s 今天和一百多个人发生过性关系是 ${his} 屁股，看起来相当饱经风霜，而且 ${his} tiredness. ${He} does ${his} best to conceal ${his} 因害怕受罚而疲惫，并且 ${he} leans against you for support despite ${his} 对婚礼和你的感受。 ${capFirstChar(V.assistant.name)} reads the short recitation for ${him}, 你为她戴上一枚朴素的钢戒指`);
						if (!hasAnyArms(slave)) {
							r.push(`on a cord around ${his} neck, since ${he} 没有手指可以戴上它。`);
						} else {
							r.push(`on ${his} finger.`);
						}
						r.push(`没有给你的戒指，因为这场婚姻并不约束你。`);
						App.Events.addParagraph(node, r);
						r = [];
						r.push(`仪式一结束，你便抱起你的新奴隶 ${wife} to carry ${him} 回到主卧室。 ${He} rests ${his} head against your ${PCChest}, simply too tired to care anymore. By the time ${he}'s home, ${he}'s fast asleep. You set ${him} 轻轻放到床上，然后蜷缩在 ${him}, feeling the animal warmth of ${his} 身体，疲惫的奴隶胸膛随着 ${his} breathing.`);
					} else {
						r.push(`前一天休息，并不情愿地准备 ${himself}, 而这是必要的预防措施。 ${He} 在长达一整天的派对中，大部分时间都处于不停歇的轮奸中心，一边呻吟一边皱眉，随着 ${he} takes cock after cock. The theory is that ${he}'将作为你的奴隶与你绑定 ${wife} from this day onward, so ${he} 必须获得性奴隶所需的那种放荡'责任已经撇清了。无论他们对这个主意有什么看法，你的客人们都热情地参与进来，完全不受你的奴隶的妨碍's lack of passion. Many brought their own slaves to participate, too. ${slave.slaveName} spends hours with numerous cocks inside ${him}, with attending slaves using their mouths on any erogenous zones they can reach. When the moment of the ceremony nears, ${he}'被取出并带走沐浴。`);
						App.Events.addParagraph(node, r);
						r = [];
						r.push(`${He} returns shortly, looking exhausted. ${He}'s naked still, ${his} skin clean and ${slave.skin}, and comes to stand by you for the ceremony. The only evident signs that ${he}'s 今天和一百多个人发生过性关系是 ${his} 屁股，看起来相当饱经风霜，而且 ${his} tiredness. ${He} does ${his} 最好将其掩饰起来，尽管你们之间并无爱意，仍靠在你身上。 ${capFirstChar(V.assistant.name)} reads the short recitation for ${him}, 你为她戴上一枚朴素的钢戒指`);
						if (!hasAnyArms(slave)) {
							r.push(`on a cord around ${his} neck, since ${he} 没有手指可以戴上它。`);
						} else {
							r.push(`on ${his} finger.`);
						}
						r.push(`没有给你的戒指，因为这场婚姻并不约束你。`);
						App.Events.addParagraph(node, r);
						r = [];
						r.push(`仪式一结束，你便抱起你的新奴隶 ${wife} to carry ${him} 回到主卧室。 ${He} rests ${his} head against you, so tired that ${he}'s grateful for the break from standing. By the time ${he}'s home, ${he}'s fast asleep. You set ${him} 轻轻放到床上，然后蜷缩在 ${him}, feeling the animal warmth of ${his} 身体，疲惫的奴隶胸膛随着 ${his} breathing.`);
					}
				}
			}
			App.Events.addNode(node, r, "div");
			r = [];
			if (V.PC.slaveSurname && (brides.every(b => b.slaveSurname !== V.PC.slaveSurname))) {
				r.push(giveName());
			}
			App.Events.addParagraph(node, r);
			r = [];
			for (const slave of brides) {
				if (slave.vagina > 0) {
					seX(slave, "vaginal", "public", "penetrative", 50);
				}
				if (slave.anus > 0) {
					seX(slave, "anal", "public", "penetrative", 50);
				}
			}
			if (V.seeStretching === 1) {
				if (!solo && brides.every(b => b.anus < 3)) {
					r.push(`You can feel their asses, still somewhat gaped from their ordeals. They've been <span class="lime">loosened</span> by their wedding party.`);
					brides.forEach(b => b.anus += 1);
				} else {
					for (const slave of brides) {
						if (slave.anus < 3) {
							const {his} = getPronouns(slave);
							slave.anus += 1;
							r.push(`你能感觉到 ${slave.slaveName}'的屁股，仍因刚才的折磨而有些张开。它's been <span class="lime">loosened</span> by ${his} wedding party.`);
						}
					}
				}
			}

			if (brides.some(b => b.relationship !== 0)) {
				/** @type {number[][]} */
				const relationInWedding = [];
				for (const slave of brides) {
					if (V.marrying.includes(slave.relationshipTarget) && !relationInWedding.some(pair => pair.includes(slave.ID))) {
						relationInWedding.push([slave.ID, slave.relationshipTarget]);
					}
				}
				if (relationInWedding.length > 0) {
					for (const pairID of relationInWedding) {
						const slave = getSlave(pairID[0]);
						const relSlave = getSlave(pairID[1]);
						// TODO: not sure about these
						if (
							[slave, relSlave].every((b) => b.devotion + b.trust >= 175, pairID) ||
							[slave, relSlave].every((b) => b.devotion < -20 && b.trust > 20, pairID) ||
							[slave, relSlave].every((b) => b.devotion < -20, pairID) ||
							[slave, relSlave].every((b) => b.devotion >= -20, pairID)
						) {
							if (slave.devotion + slave.trust >= 175) {
								r.push(`她们之间的关系如今牵扯到了你 <span class="hotpink">excites them to no end.</span>`);
								slave.devotion += 10;
								relSlave.devotion += 10;
							} else if (slave.devotion < -20) {
								r.push(`你愿意让她们继续在一起，尽管是作为你的 ${wives}, <span class="hotpink">让她们开始以新的眼光看待你。</span>`);
								slave.devotion += 15;
								relSlave.devotion += 15;
							} else if (slave.devotion >= -20) {
								r.push(`你愿意让她们继续在一起，尽管是作为你的 ${wives}, has them <span class="hotpink">对未来谨慎地抱有乐观。</span>`);
								slave.devotion += 5;
								relSlave.devotion += 5;
							}
						} else {
							const reactions = [];
							for (let i = 0; i < pairID.length; i++) { // Run this twice, once for each slave in the relationship.
								const slave = getSlave(pairID[i]);
								const {he} = getPronouns(slave);
								const relSlave = (i === 0) ? getSlave(pairID[1]): getSlave(pairID[0]);
								if (slave.devotion + slave.trust >= 175) {
									reactions.push(`${slave.slaveName} 因他们的关系如今牵涉到你而兴奋，并承诺会努力让 ${relSlave.slaveName} to see you the same way ${he} does`);
									slave.devotion += 10;
								} else if (slave.devotion < -20) {
									reactions.push(`${slave.slaveName} 确信这是某种诡计`);
								} else if (slave.devotion >= -20) {
									reactions.push(`${slave.slaveName} is only <span class="hotpink">cautiously optimistic for their future together</span>`);
									slave.devotion += 5;
								}
							}
							r.push(`${toSentence(reactions, ", while ")}.`);
						}
					}
				} else {
					for (const slave of brides) {
						const {
							he, his
						} = getPronouns(slave);
						const relSlave = getSlave(slave.relationshipTarget);
						if (slave.relationship !== 0) {
							if (slave.devotion + slave.trust >= 175) {
								if (slave.relationship > 0 && relSlave) {
									const {his2} = getPronouns(relSlave).appendSuffix("2");
									r.push(`${slave.slaveName}'s`);
									if (slave.relationship > 2) {
										r.push(`ex`);
									} else {
										r.push(`friend`);
									}
									r.push(`is <span class="mediumorchid">disappointed</span> 他们的关系必须结束，而且 <span class="gold">worries</span> for ${his2} ${(slave.relationship > 2) ? `ex` : `companion`}'s future.`);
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
									r.push(`${slave.slaveName} <span class="mediumorchid">hates</span> that ${he} has to be yours only and <span class="gold">fears</span> what will happen if ${he} strays.`);
									slave.devotion -= 40;
									slave.trust -= 40;
								} else if (slave.relationship > 0 && relSlave) {
									const {his2} = getPronouns(relSlave).appendSuffix("2");
									if (slave.relationship === 4) {
										r.push(`二者 ${slave.slaveName} and ${his} ex <span class="mediumorchid">resent</span> 他们的关系必须结束，而且 <span class="gold">fear</span> for each other'的未来。${relSlave.slaveName} 看着 ${his2} 的生活，格外 <span class="mediumorchid">愤怒</span>'的爱被夺走，并以这种方式被操到怀孕。`);
										relSlave.devotion -= 60;
										relSlave.trust -= 40;
										slave.devotion -= 40;
										slave.trust -= 40;
									} else if (slave.relationship === 3) {
										r.push(`二者 ${slave.slaveName} and ${his} ex <span class="mediumorchid">resent</span> 他们的关系必须结束，而且 <span class="gold">fear</span> for each other'的未来。${relSlave.slaveName} 看着 ${his2} 的生活，格外 <span class="mediumorchid">伤心</span>'的爱被夺走，并以这种方式被操到怀孕。`);
										relSlave.devotion -= 30;
										relSlave.trust -= 30;
										slave.devotion -= 50;
										slave.trust -= 30;
									} else {
										r.push(`二者 ${slave.slaveName} and ${his} friend <span class="mediumorchid">resent</span> 他们的关系必须结束，而且 <span class="gold">fear</span> for each other's future.`);
										relSlave.devotion -= 20;
										relSlave.trust -= 20;
										slave.devotion -= 20;
										slave.trust -= 20;
									}
								}
							} else {
								if (slave.relationship === -1) {
									r.push(`${slave.slaveName} <span class="mediumorchid">dislikes</span> that ${he} has to be yours only and <span class="gold">worries</span> what will happen if ${he} strays.`);
									slave.devotion -= 10;
									slave.trust -= 10;
								} else if (slave.relationship > 0 && relSlave) {
									const {him2, his2} = getPronouns(relSlave).appendSuffix("2");
									if (slave.relationship === 4) {
										r.push(`二者 ${slave.slaveName} and ${his} ex are <span class="mediumorchid">resent</span> 他们的关系必须结束，而且 <span class="gold">worry</span> for each other. ${relSlave.slaveName} is especially <span class="mediumorchid">hurt</span> after watching ${his2} 一生的挚爱就这样被夺走，还以这种方式被操到怀孕。`);
										relSlave.devotion -= 20;
										relSlave.trust -= 20;
										slave.devotion -= 30;
										slave.trust -= 20;
									} else if (slave.relationship === 3) {
										r.push(`二者 ${slave.slaveName} and ${his} ex are <span class="mediumorchid">are saddened</span> 他们的关系必须结束，而且 <span class="gold">worry</span> for each other. ${relSlave.slaveName} is a little <span class="mediumorchid">jealous</span> 对你从他们眼皮底下抢走这样的抢手货 ${him2}.`);
										relSlave.devotion -= 10;
										relSlave.trust -= 10;
										slave.devotion -= 15;
										slave.trust -= 10;
									} else {
										r.push(`二者 ${slave.slaveName} and ${his} friend are <span class="mediumorchid">are disappointed</span> 他们的关系必须结束，而且 <span class="gold">worry</span> for each other.`);
										relSlave.devotion -= 5;
										relSlave.trust -= 5;
										slave.devotion -= 5;
										slave.trust -= 5;
									}
								}
							}
						}
					}
				}
			}

			for (const slave of brides) {
				slave.relationship = -3;
				seX(slave, "oral", "public", "penetrative", 50);
				if (canDoAnal(slave)) {
					seX(slave, "anal", "public", "penetrative", 50);
				}
				if (canGetPregnant(slave) && slave.eggType === "human") {
					r.push(knockMeUp(slave, 20, 2, -2));
				}
				repX(2500, "event", slave);
				makeTrinkets(slave);
			}
		}
		App.Events.addParagraph(node, r);
		V.weddingPlanned = 0;
		V.marrying = [];
		return node;

		function giveName() {
			const div = document.createElement("div");
			div.append(App.UI.DOM.link(
				`Give ${solo ? getPronouns(slave1).him : `them`} your surname too`,
				() => {
					const el = new DocumentFragment();
					const r = [];
					let c = 0;
					let h = 0;
					r.push(`You also proclaim your new slave ${wivesC} ${namesString} ${V.PC.slaveSurname}.`);
					for (const slave of brides) {
						c += 1;
						if (canHear(slave)) {
							h += 1;
						}
					}
					r.push(`The new Mrs. ${V.PC.slaveSurname}${(c > 1) ? `s` : ``}`);
					if (h > 0) {
						r.push((c === 1) ? `hears` : `hear`);
					} else {
						r.push((c === 1) ? `understands` : `understand`);
					}
					r.push(`this, of course, and`);
					const nameCheck = !solo && brides.every(b => b.slaveSurname !== V.PC.slaveSurname);
					if (nameCheck && brides.every((b) => b.fetish === Fetish.MINDBROKEN)) {
						r.push(`show no reaction. Like many things, names mean nothing to them now. Your guests, on the other hand, appreciate the gift.`);
					} else if (nameCheck && brides.every((b) => b.devotion + b.trust >= 175)) {
						r.push(`break down again; 这就像梦想成真一样。`);
					} else if (nameCheck && brides.every((b) => b.devotion < -20 && b.trust > 20)) {
						r.push(`scoff audibly; 不过是他们又要背负的又一个负担。`);
					} else if (nameCheck && brides.every((b) => b.devotion < -20)) {
						r.push(`break down again; 这不过是又一条与你之间不受欢迎的联系。`);
					} else if (nameCheck && brides.every((b) => b.devotion >= -20)) {
						r.push(`nod acceptingly. Your will is their will, after all.`);
					} else {
						let meanwhile;
						for (const slave of brides) {
							const {he, his, him} = getPronouns(slave);
							if (slave.slaveSurname !== V.PC.slaveSurname) {
								if (!meanwhile) {
									r.push(slave.slaveName);
								} else {
									r.push(`${slave.slaveName}, meanwhile,`);
								}
								meanwhile = true;
								if (slave.fetish === Fetish.MINDBROKEN) {
									r.push(`${slave.slaveName} shows no reaction. Like many things, names mean nothing to ${him} now. Your guests, on the other hand, appreciate the gift.`);
								} else if (slave.devotion + slave.trust >= 175) {
									if (V.weddingPlanned === 3) {
										r.push(`breaks down again. Not only is ${he} 能得您赐予孩子，但是 ${he}'s，也要冠上您的姓氏。`);
									} else {
										r.push(`breaks down again; 这就像梦想成真一样。`);
									}
								} else if (slave.devotion < -20 && slave.trust > 20) {
									if (V.weddingPlanned === 3) {
										r.push(`scoffs audibly. Just another burden for ${him} to carry; 就像那个不久后将在……里长大的孩子 ${his} womb.`);
									} else {
										r.push(`scoffs audibly; just another burden for ${him} to carry.`);
									}
								} else if (slave.devotion < -20) {
									if (V.weddingPlanned === 3) {
										r.push(`breaks down again. Not only are you binding ${him} 献给你和你的孩子，也献上你的名字。`);
									} else {
										r.push(`breaks down again; 这不过是又一条与你之间不受欢迎的联系。`);
									}
								} else {
									r.push(`nods acceptingly. Your will is ${his} will, after all.`);
								}
							}
						}
					}
					brides.forEach(slave => slave.slaveSurname = V.PC.slaveSurname);
					App.Events.addNode(el, r);
					jQuery(div).empty().append(el);
				}
			));
			return div;
		}

		function makeTrinkets(trinketSlave) {
			if (V.weddingPlanned === 3) {
				if (trinketSlave.fetish === Fetish.MINDBROKEN) {
					addTrinket(`一张镶框照片，画面中你使那名面无表情者受孕 ${trinketSlave.slaveName} at your wedding`);
				} else if (trinketSlave.devotion + trinketSlave.trust >= 175) {
					addTrinket(`一张镶框照片，画面中你使那名欣喜者受孕 ${trinketSlave.slaveName} at your wedding`);
				} else if (trinketSlave.devotion < -20 && trinketSlave.trust > 20) {
					addTrinket(`一张镶框照片，画面中你强行让那名漠然者受孕 ${trinketSlave.slaveName} at your wedding`);
				} else if (trinketSlave.devotion < -20) {
					addTrinket(`一张装裱好的照片，拍的是你强行让泪流满面者受孕 ${trinketSlave.slaveName} at your wedding`);
				} else {
					addTrinket(`a framed shot of you impregnating ${trinketSlave.slaveName} at your wedding`);
				}
			} else if (V.weddingPlanned === 2) {
				if (trinketSlave.fetish === Fetish.MINDBROKEN) {
					addTrinket(`a framed shot of the broken ${trinketSlave.slaveName} getting gangbanged at your wedding`);
				} else if (trinketSlave.devotion + trinketSlave.trust >= 175) {
					addTrinket(`一张装裱好的照片，拍的是被泪水和精液浸透者 ${trinketSlave.slaveName} getting gangbanged at your wedding`);
				} else if (trinketSlave.devotion < -20 && trinketSlave.trust > 20) {
					addTrinket(`a framed shot of the glowering ${trinketSlave.slaveName} getting gangbanged at your wedding`);
				} else if (trinketSlave.devotion < -20) {
					addTrinket(`a framed shot of ${trinketSlave.slaveName} 在你的婚礼上遭到轮奸并哭泣`);
				} else {
					addTrinket(`a framed shot of ${trinketSlave.slaveName} getting gangbanged at your wedding`);
				}
			} else if (V.weddingPlanned === 1) {
				if (trinketSlave.fetish === Fetish.MINDBROKEN) {
					addTrinket(`一张装裱好的照片，拍的是你与心智崩溃者的平淡婚礼 ${trinketSlave.slaveName}`);
				} else if (trinketSlave.devotion + trinketSlave.trust >= 175) {
					addTrinket(`一张装裱好的照片，拍的是你与满心欢喜者的浪漫婚礼 ${trinketSlave.slaveName}`);
				} else if (trinketSlave.devotion < -20 && trinketSlave.trust > 20) {
					addTrinket(`一张你与那可憎之人被迫举行婚礼的装裱照片 ${trinketSlave.slaveName}`);
				} else if (trinketSlave.devotion < -20) {
					addTrinket(`一张装框的照片，拍的是你被迫与哭泣者举行的婚礼 ${trinketSlave.slaveName}`);
				} else {
					addTrinket(`一张装框的婚礼照片：你与 ${trinketSlave.slaveName}`);
				}
			}
		}

		function ringCeremony() {
			const r = [];
			if (!solo && brides.every(b => hasAnyArms(b))) {
				r.push(`on each slave's`);
				if (brides.every((b) => b.devotion < -20 && b.trust <= 20)) {
					r.push(`trembling`);
				}
				r.push(`middle finger.`);
			} else {
				const ring = [];
				for (const slave of brides) {
					const {he} = getPronouns(slave);
					if (!hasAnyArms(slave)) {
						ring.push(`on a cord around ${slave.slaveName}'s neck, since ${he} lacks fingers to wear it on`);
					} else {
						ring.push(`on ${slave.slaveName}'s ${(slave.devotion < -20 && slave.trust <= 20) ? `trembling ` : ``}middle finger`);
					}
				}
				r.push(`${toSentence(ring, " and another ring ")}.`);
			}
			r.push(`没有给你的戒指，因为这场婚姻并不约束你。`);
			return r;
		}

		/** @param {FC.SlaveState} marryingSlave*/
		function weddingIntro(marryingSlave) {
			const el = new DocumentFragment();
			let r = [];
			const {
				He, His,
				he, his, himself, girl
			} = getPronouns(marryingSlave);
			let he2;
			const relationshipSlave = getSlave(marryingSlave.relationshipTarget);
			if (relationshipSlave) {
				({he2} = getPronouns(relationshipSlave).appendSuffix("2"));
			}
			if (marryingSlave.relationship > 0) {
				marryingSlave.relationshipTarget = 0;
				if (relationshipSlave) {
					relationshipSlave.relationshipTarget = 0;
					relationshipSlave.relationship = 0;
				} else {
					return App.UI.DOM.makeElement("span", `Relationship target (ID: ${marryingSlave.relationshipTarget}) not found`, "error");
				}
			}
			if (marryingSlave.devotion + marryingSlave.trust >= 175) {
				if (marryingSlave.relationship !== 0) {
					if (marryingSlave.relationship === -1) {
						r.push(`vowing that ${he}'ll be less of a slut.`);
					} else if (marryingSlave.relationship === 4) {
						r.push(`breaking up with ${his} lover, ${relationshipSlave.slaveName}, as painlessly as possible.`);
					} else if (marryingSlave.relationship === 3) {
						r.push(`breaking up with ${his} FWB, ${relationshipSlave.slaveName}, as painlessly as possible.`);
					} else if (marryingSlave.relationship > 0 && relationshipSlave) {
						r.push(`promising ${relationshipSlave.slaveName} that they'll still be friends, even if they can't spend time together.`);
					} else {
						r.push(`as close to you as ${he} could.`);
					}
				} else {
					r.push(`as close to you as ${he} could.`);
				}
			} else if (marryingSlave.devotion < -20 && marryingSlave.trust > 20) {
				if (marryingSlave.relationship === -1) {
					r.push(`和尽可能多不同的人上床 ${he} could.`);
					if (!isSlaveAvailable(marryingSlave)) {
						r.push(`或者 ${he} would have, if ${he} were able.`);
					} else if (canDoVaginal(marryingSlave) && canDoAnal(marryingSlave)) {
						seX(marryingSlave, "vaginal", "public", "penetrative", random(30, 60));
						seX(marryingSlave, "anal", "public", "penetrative", random(30, 60));
						seX(marryingSlave, "oral", "public", "penetrative", random(30, 60));
						r.push(`By week's end, ${he}'s managed to ruin ${his} body out of spite. ${He} can barely move, trapped on ${his} back as cum steadily drips from ${his} prolapsed, gaping, destroyed holes.`);
						if (marryingSlave.vagina === 0 && marryingSlave.anus === 0) {
							r.push(`${His} actions robbed you of <span class="lime">both ${his} virginities.</span>`);
						}
						if (marryingSlave.vagina < 4) {
							marryingSlave.vagina = 4;
						}
						marryingSlave.anus = 4;
						if (canGetPregnant(marryingSlave) && (random(1, 100) > 70) && marryingSlave.eggType === "human") {
							knockMeUp(marryingSlave, 100, 2, 0);
							if (marryingSlave.pregKnown === 1) {
								r.push(`A pre-wedding checkup following an unusual bout of morning nausea reveals the bitch managed to get knocked up. There is no time before the ceremony to deal with it.`);
							}
						}
					} else if (canDoVaginal(marryingSlave)) {
						seX(marryingSlave, "vaginal", "public", "penetrative", random(30, 60));
						seX(marryingSlave, "oral", "public", "penetrative", random(30, 60));
						r.push(`By week's end, ${he}'s managed to ruin ${his} body out of spite. ${He} can barely move, trapped on ${his} back as cum steadily drips from ${his} prolapsed, gaping, destroyed cunt.`);
						if (marryingSlave.vagina === 0) {
							r.push(`${His} actions robbed you of <span class="lime">${his} virginity.</span>`);
						}
						if (marryingSlave.vagina < 4) {
							marryingSlave.vagina = 4;
						}
						if (canGetPregnant(marryingSlave) && (random(1, 100) > 70) && marryingSlave.eggType === "human") {
							knockMeUp(marryingSlave, 100, 0, 0);
							if (marryingSlave.pregKnown === 1) {
								r.push(`A pre-wedding checkup following an unusual bout of morning nausea reveals the bitch managed to get knocked up. There is no time before the ceremony to deal with it.`);
							}
						}
					} else if (canDoAnal(marryingSlave)) {
						seX(marryingSlave, "anal", "public", "penetrative", random(30, 60));
						seX(marryingSlave, "oral", "public", "penetrative", random(30, 60));
						r.push(`By week's end, ${he}'s managed to ruin ${his} body out of spite. ${He} can barely move, trapped on ${his} back as cum steadily drips from ${his} prolapsed, gaping, destroyed anus.`);
						if (marryingSlave.anus === 0) {
							r.push(`${His} actions robbed you of <span class="lime">${his} anal virginity.</span>`);
						}
						marryingSlave.anus = 4;
						if (canGetPregnant(marryingSlave) && (random(1, 100) > 70) && marryingSlave.eggType === "human") {
							knockMeUp(marryingSlave, 100, 1, 0);
							if (marryingSlave.pregKnown === 1) {
								r.push(`A pre-wedding checkup following an unusual bout of morning nausea reveals the bitch managed to get knocked up. There is no time before the ceremony to deal with it.`);
							}
						}
					} else {
						seX(marryingSlave, "oral", "public", "penetrative", random(30, 60));
						r.push(`By week's end, ${he}'s managed to make ${himself} sick from sucking down so much sexual fluid. Luckily inducing vomiting will save your wedding from making the tabloids.`);
					}
				} else if (marryingSlave.relationship === 4) {
					r.push(`fucking ${his} love, ${relationshipSlave.slaveName}, 尽可能频繁地，同时无视你。`);
					if (!isSlaveAvailable(marryingSlave)) {
						r.push(`或者 ${he} would have, if ${he} were able.`);
					} else if (!isSlaveAvailable(relationshipSlave)) {
						r.push(`或者 ${he} would have, if ${he2} were around.`);
					} else if (canDoVaginal(marryingSlave) && canDoAnal(marryingSlave)) {
						seX(marryingSlave, "vaginal", relationshipSlave, "penetrative", random(3, 7));
						seX(marryingSlave, "anal", relationshipSlave, "penetrative", random(1, 4));
						seX(marryingSlave, "oral", relationshipSlave, "penetrative", random(5, 10));
						if (marryingSlave.vagina === 0 && marryingSlave.anus === 0) {
							r.push(`${His} actions robbed you of <span class="lime">both ${his} virginities.</span>`);
							marryingSlave.vagina = 1;
							marryingSlave.anus = 1;
						}
						if (canPenetrate(relationshipSlave) && tryKnockMeUp(marryingSlave, 70, 2, relationshipSlave)) {
							r.push(`A pre-wedding checkup following an unusual bout of morning nausea reveals the bitch managed to get knocked up. There is no time before the ceremony to deal with it.`);
						}
					} else if (canDoVaginal(marryingSlave)) {
						seX(marryingSlave, "vaginal", relationshipSlave, "penetrative", random(3, 7));
						seX(marryingSlave, "oral", relationshipSlave, "penetrative", random(5, 10));
						if (marryingSlave.vagina === 0) {
							r.push(`${His} actions robbed you of <span class="lime">${his} virginity.</span>`);
							marryingSlave.vagina = 1;
						}
						if (canPenetrate(relationshipSlave) && tryKnockMeUp(marryingSlave, 70, 0, relationshipSlave)) {
							r.push(`A pre-wedding checkup following an unusual bout of morning nausea reveals the bitch managed to get knocked up. There is no time before the ceremony to deal with it.`);
						}
					} else if (canDoAnal(marryingSlave)) {
						seX(marryingSlave, "anal", relationshipSlave, "penetrative", random(1, 4));
						seX(marryingSlave, "oral", relationshipSlave, "penetrative", random(5, 10));
						if (marryingSlave.anus === 0) {
							r.push(`${His} actions robbed you of <span class="lime">${his} anal virginity.</span>`);
							marryingSlave.anus = 1;
						}
						if (canPenetrate(relationshipSlave) && tryKnockMeUp(marryingSlave, 70, 1, relationshipSlave)) {
							r.push(`A pre-wedding checkup following an unusual bout of morning nausea reveals the bitch managed to get knocked up. There is no time before the ceremony to deal with it.`);
						}
					} else {
						seX(marryingSlave, "oral", relationshipSlave, "penetrative", random(15, 20));
						r.push(`By week's end, ${he}'s managed to make ${himself} sick from going down on ${relationshipSlave.slaveName} so often. Luckily inducing vomiting will save your wedding from making the tabloids.`);
					}
				} else if (marryingSlave.relationship === 3) {
					r.push(`fucking ${his} lover, ${relationshipSlave.slaveName}, 尽可能频繁地，同时无视你。`);
					if (!isSlaveAvailable(marryingSlave)) {
						r.push(`或者 ${he} would have, if ${he} were able.`);
					} else if (!isSlaveAvailable(relationshipSlave)) {
						r.push(`或者 ${he} would have, if ${he2} were around.`);
					} else if (canDoVaginal(marryingSlave) && canDoAnal(marryingSlave)) {
						seX(marryingSlave, "vaginal", relationshipSlave, "penetrative", random(3, 7));
						seX(marryingSlave, "anal", relationshipSlave, "penetrative", random(1, 4));
						seX(marryingSlave, "oral", relationshipSlave, "penetrative", random(5, 10));
						if (marryingSlave.vagina === 0 && marryingSlave.anus === 0) {
							r.push(`${His} actions robbed you of <span class="lime">both ${his} virginities.</span>`);
							marryingSlave.vagina = 1;
							marryingSlave.anus = 1;
						}
						if (canPenetrate(relationshipSlave) && tryKnockMeUp(marryingSlave, 70, 2, relationshipSlave)) {
							r.push(`A pre-wedding checkup following an unusual bout of morning nausea reveals the bitch managed to get knocked up. There is no time before the ceremony to deal with it.`);
						}
					} else if (canDoVaginal(marryingSlave)) {
						seX(marryingSlave, "vaginal", relationshipSlave, "penetrative", random(3, 7));
						seX(marryingSlave, "oral", relationshipSlave, "penetrative", random(5, 10));
						if (marryingSlave.vagina === 0) {
							r.push(`${His} actions robbed you of <span class="lime">${his} virginity.</span>`);
							marryingSlave.vagina = 1;
						}
						if (canPenetrate(relationshipSlave) && tryKnockMeUp(marryingSlave, 70, 0, relationshipSlave)) {
							r.push(`A pre-wedding checkup following an unusual bout of morning nausea reveals the bitch managed to get knocked up. There is no time before the ceremony to deal with it.`);
						}
					} else if (canDoAnal(marryingSlave)) {
						seX(marryingSlave, "anal", relationshipSlave, "penetrative", random(1, 4));
						seX(marryingSlave, "oral", relationshipSlave, "penetrative", random(5, 10));
						if (marryingSlave.anus === 0) {
							r.push(`${His} actions robbed you of <span class="lime">${his} anal virginity.</span>`);
							marryingSlave.anus = 1;
						}
						if (canPenetrate(relationshipSlave) && 	tryKnockMeUp(marryingSlave, 70, 1, relationshipSlave)) {
							r.push(`A pre-wedding checkup following an unusual bout of morning nausea reveals the bitch managed to get knocked up. There is no time before the ceremony to deal with it.`);
						}
					} else {
						seX(marryingSlave, "oral", relationshipSlave, "penetrative", random(15, 20));
						r.push(`By week's end, ${he}'s managed to make ${himself} sick from going down on ${relationshipSlave.slaveName} so often. Luckily inducing vomiting will save your wedding from making the tabloids.`);
					}
				} else if (marryingSlave.relationship > 0 && relationshipSlave) {
					r.push(`spending time away from you with ${relationshipSlave.slaveName}.`);
				} else {
					r.push(`inappropriately planning redecorations.`);
				}
			} else if (marryingSlave.devotion < -20) {
				if (marryingSlave.relationship === -1) {
					r.push(`拼命恳求你改变主意。`);
				} else if (marryingSlave.relationship === 4) {
					r.push(`with ${his} love, ${relationshipSlave.slaveName}, weeping.`);
				} else if (marryingSlave.relationship === 3) {
					r.push(`with ${his} lover, ${relationshipSlave.slaveName}, weeping.`);
				} else if (marryingSlave.relationship > 0 && relationshipSlave) {
					r.push(`with ${his} friend, ${relationshipSlave.slaveName}, weeping.`);
				} else {
					r.push(`拼命恳求你改变主意。`);
				}
			} else {
				if (marryingSlave.relationship === -1) {
					r.push(`trying ${his} 最难做到的是不跟其他人上床。`);
				} else if (marryingSlave.relationship === 4) {
					r.push(`alongside ${his} love, ${relationshipSlave.slaveName}.`);
					if (canDoVaginal(marryingSlave) && marryingSlave.vagina !== 0) {
						seX(marryingSlave, "vaginal", relationshipSlave, "penetrative");
						r.push(`${He} later lets you know ${he} let ${relationshipSlave.slaveName} enjoy ${his} pussy one last time.`);
						if (canPenetrate(relationshipSlave) && tryKnockMeUp(marryingSlave, 90, 0, relationshipSlave)) {
							r.push(`在一阵不寻常的晨起恶心之后进行的婚前检查显示 ${marryingSlave.slaveName} managed to get knocked up. There is no time before the ceremony to deal with it and the distraught ${girl} 因为让你经历这种事而惊慌失措。`);
						}
					} else if (canDoAnal(marryingSlave)) {
						seX(marryingSlave, "anal", relationshipSlave, "penetrative");
						r.push(`${He} later lets you know ${he} let ${relationshipSlave.slaveName} enjoy ${his} butt one last time.`);
						if (canPenetrate(relationshipSlave) && tryKnockMeUp(marryingSlave, 90, 1, relationshipSlave)) {
							r.push(`在一阵不寻常的晨起恶心之后进行的婚前检查显示 ${marryingSlave.slaveName} managed to get knocked up. There is no time before the ceremony to deal with it and the distraught ${girl} 因为让你经历这种事而惊慌失措。`);
						}
					} else {
						seX(marryingSlave, "oral", relationshipSlave, "penetrative");
						r.push(`${He} later tells you ${he} gave ${relationshipSlave.slaveName} `);
						if (relationshipSlave.dick > 0) {
							r.push(`one last blow job.`);
						} else if (canDoVaginal(relationshipSlave)) {
							r.push(`cunnilingus one last time.`);
						} else {
							r.push(`oral one last time.`);
						}
					}
				} else if (marryingSlave.relationship === 3) {
					r.push(`alongside ${his} lover, ${relationshipSlave.slaveName}.`);
					if (canDoVaginal(marryingSlave) && marryingSlave.vagina !== 0) {
						seX(marryingSlave, "vaginal", relationshipSlave, "penetrative");
						r.push(`${He} later lets you know ${he} let ${relationshipSlave.slaveName} enjoy ${his} pussy one last time.`);
						if (canPenetrate(relationshipSlave) && tryKnockMeUp(marryingSlave, 90, 0, relationshipSlave)) {
							r.push(`在一阵不寻常的晨起恶心之后进行的婚前检查显示 ${marryingSlave.slaveName} managed to get knocked up. There is no time before the ceremony to deal with it and the distraught ${girl} 因为让你经历这种事而惊慌失措。`);
						}
					} else if (canDoAnal(marryingSlave)) {
						seX(marryingSlave, "anal", relationshipSlave, "penetrative");
						r.push(`${He} later lets you know ${he} let ${relationshipSlave.slaveName} enjoy ${his} butt one last time.`);
						if (canPenetrate(relationshipSlave) && tryKnockMeUp(marryingSlave, 90, 1, relationshipSlave)) {
							r.push(`在一阵不寻常的晨起恶心之后进行的婚前检查显示 ${marryingSlave.slaveName} managed to get knocked up. There is no time before the ceremony to deal with it and the distraught ${girl} 因为让你经历这种事而惊慌失措。`);
						}
					} else {
						seX(marryingSlave, "oral", relationshipSlave, "penetrative");
						r.push(`${He} later tells you ${he} gave ${relationshipSlave.slaveName} `);
						if (relationshipSlave.dick > 0) {
							r.push(`one last blow job.`);
						} else if (canDoVaginal(relationshipSlave)) {
							r.push(`cunnilingus one last time`);
						} else {
							r.push(`oral one last time.`);
						}
					}
				} else if (marryingSlave.relationship > 0) {
					r.push(`with ${his} friend, ${relationshipSlave.slaveName}.`);
				} else {
					r.push(`脸上带着非常矛盾的表情。`);
				}
			}

			App.Events.addNode(el, r, "span");
			return el;
		}
	}
};
