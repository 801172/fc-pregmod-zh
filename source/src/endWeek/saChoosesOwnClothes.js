// cSpell:ignore succubutt

/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.SlaveAssignment.choosesOwnClothes = function saChoosesOwnClothes(slave) {
	if (slave.choosesOwnClothes !== 1) {
		return "";
	}

	let r = "";
	const player = V.PC;
	const {
		He, His, he, him, his, himself,
	} = getPronouns(slave);

	if (slave.fetish === Fetish.MINDBROKEN) {
		const corsetChoice = todaysCorset(slave);
		const clothingChoice = todaysOutfit(slave);
		slave.bellyAccessory = corsetChoice.bellyAccessory;
		slave.clothes = clothingChoice.clothes;
		r += `${He}从根本上已经崩溃，但仍遵循着一些站在衣柜里的模糊记忆。`;
		if (hasAnyLegs(slave)) {
			const shoeChoice = todaysShoes(slave);
			r += `${shoeChoice.text} `;
			slave.shoes = shoeChoice.shoes;
		}
		r += `${corsetChoice.text} 面对如此多的选择，却对此毫无想法；${clothingChoice.text}`;
	} else if (slave.devotion <= 20) {
		const clothingChoice = todaysOutfit(slave);
		slave.clothes = clothingChoice.clothes;
		r += `${clothingChoice.text} `;
		if (hasAnyLegs(slave)) {
			const shoeChoice = todaysShoes(slave);
			r += `${shoeChoice.text} `;
			slave.shoes = shoeChoice.shoes;
		}
		r += `允许${him}按${he}认为合适的方式着装，<span class="devotion dec">会增强${his}的独立性。</span>`;
		slave.devotion -= 5;
	} else {
		const neckChoice = todaysCollar(slave);
		const corsetChoice = todaysCorset(slave);
		const clothingChoice = todaysOutfit(slave);
		slave.collar = neckChoice.collar;
		slave.bellyAccessory = corsetChoice.bellyAccessory;
		slave.clothes = clothingChoice.clothes;
		r += `${He} <span class="devotion inc">喜欢</span>能给${himself}打扮，${neckChoice.text} ${corsetChoice.text} ${clothingChoice.text}`;
		slave.devotion += 1;

		if (FutureSocieties.isActive('FSRestart') && slave.choosesOwnChastity === 1) {
			if (slave.vagina > -1 && slave.breedingMark === 1 && slave.chastityVagina === 1) {
				r += `${He}解开${his}的贞操带，深知${his}的人生角色就是为${his} ${getWrittenTitle(slave)}生孩子。`;
				slave.chastityVagina = 0;
			} else if (slave.vagina > -1 && slave.ovaries === 1 && slave.preg === 0 && slave.chastityVagina !== 1) {
				r += `${He} 还会在 ${his} 的阴道上系上贞操带，以阻止使用 ${his} 的生殖器官。`;
				slave.chastityVagina = 1;
			} else if (slave.vagina > -1 && (slave.ovaries === 0 || slave.preg < -1) && slave.chastityVagina === 1) {
				r += `${He} 取下${his}的贞操带，因为无论别人怎么努力，${he}都永远无法怀孕。`;
				slave.chastityVagina = 0;
			}
			if (slave.dick > 0 && slave.balls > 0 && slave.chastityPenis !== 1) {
				r += `${He}还给${his}的阴茎戴上贞操笼，以阻止使用${his}的生殖器官。 `;
				slave.chastityPenis = 1;
			} else if (slave.dick > 0 && slave.balls === 0 && slave.chastityPenis === 1) {
				r += `${He} 取下 ${his} 的贞洁锁，因为即使 ${he} 能够勃起， ${he} 也只能射出无用的精液。`;
				slave.chastityPenis = 0;
			}
		}

		if (hasAnyLegs(slave)) {
			const shoeChoice = todaysShoes(slave);
			r += `${shoeChoice.text}`;
			slave.shoes = shoeChoice.shoes;
		}
	}
	return r;

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {{text:string, clothes:FC.Clothes}}
	 */
	function todaysOutfit(slave) {
		/** @type {Array<{text: string, clothes: FC.Clothes}>} */
		const clothing = [];
		/** @type {Array<{text: string, clothes: FC.Clothes}>} */
		const wardrobeAssignment = [];
		/** @type {Array<{text: string, clothes: FC.Clothes}>} */
		const wardrobeFS = [];
		/** @type {Array<{text: string, clothes: FC.Clothes}>} */
		const wardrobeTastes = [];
		/** @type {{text: string, clothes: FC.Clothes}} */
		let selection;

		if (slave.fetish === Fetish.MINDBROKEN) {
			if (V.arcologies[0].FSChattelReligionist > 0) {
				if (V.arcologies[0].FSChattelReligionistLaw2 === 1) {
					selection = {text: `${he} 看到其他人什么也不穿，于是保持裸体 ${himself}。`, clothes: "no clothing"};
				} else {
					selection = {text: `${he} 经常看到别人穿着奴隶装束，因此也被吸引想要这样做${himself}。`, clothes: "a chattel habit"};
				}
			} else {
				/** @type {string} */
				let text;
				/** @type {Array<FC.FutureSociety|"panties">} */
				const clothingFS = ["panties"];
				for (const FS of App.Data.FutureSociety.fsNames) {
					if (V.arcologies[0][FS] > 0) {
						clothingFS.push(FS);
					}
				}
				/** @type {FC.FutureSociety|"panties"} */
				const chosenClothing = jsEither(clothingFS);
				switch (chosenClothing) {
					case "FSEgyptianRevivalist":
						text = `${he} 常见到别人只戴珠宝、一丝不挂，于是也被吸引着这样做${himself}。`;
						break;
					case "FSRomanRevivalist":
						text = `${he}经常看到别人穿着托加袍，因此也被吸引着${himself}这样做。`;
						break;
					case "FSAztecRevivalist":
						text = `${he}经常看到别人穿着惠皮尔衫，因此也被吸引着${himself}这样做。`;
						break;
					case "FSEdoRevivalist":
						text = `${he}经常看到别人穿着和服，因此也被吸引着${himself}这样做。`;
						break;
					case "FSArabianRevivalist":
						text = `${he}经常看到别人穿着丝绸，因此也被吸引着${himself}这样做。`;
						break;
					case "FSChineseRevivalist":
						text = `${he}经常看到别人穿着旗袍，因此也被吸引着${himself}这样做。`;
						break;
					case "FSAntebellumRevivalist":
						text = `${he}经常看到别人穿着舞会礼服或晚礼服之类的正装，${himself}也被吸引着想这样穿。`;
						break;
					case "FSGenderFundamentalist":
						text = `${he}经常看到啦啦队员和兔女郎在周围，便本能地跟着学。`;
						break;
					case "FSPaternalist":
						text = `${he} 经常看到别人穿着普通服装，因此也被吸引想要这样做${himself}。`;
						break;
					case "FSDegradationist":
						text = `${he}经常看到别人戴着锁链，因此也被吸引着${himself}这样做。`;
						break;
					case "FSMaturityPreferentialist":
						text = `${he}经常看到别人穿着西装，因此也被吸引着${himself}这样做。`;
						break;
					case "FSYouthPreferentialist":
						text = `${he} 经常看到周围的女学生，并本能地跟了上去。`;
						break;
					case "FSPhysicalIdealist":
						text = `${he} 常常看到裸露的姑娘们，却很少意识到她们身上涂满了油。`;
						break;
					case "FSPastoralist":
						text = `${he} 经常看到周围的奶牛女孩，并本能地跟了上去。`;
						break;
					case "FSBodyPurist":
						text = `${he}常看到别人穿着紧身贴体的衣服，于是也忍不住${himself}这样做。`;
						break;
					case "FSSlaveProfessionalism":
						text = `${he} 经常看到别人穿着复杂服装，因此也被吸引想要这样做${himself}。`;
						break;
					case "FSIntellectualDependency":
						text = `${he}经常看到别人裸露肌肤，因此也被吸引着${himself}这样做。`;
						break;
					default:
						text = `${he} 选择穿上内衣，原因对 ${him} 来说不得而知，然后继续。`;
						break;
				}
				if (chosenClothing === "panties") {
					selection = {text: text, clothes: jsEither(["attractive lingerie", "panties"])};
				} else {
					selection = {text: text, clothes: jsEither(clothingLovedByAnFS(chosenClothing))};
					if (!selection.clothes) {
						selection = {
							text: `${he}选择穿上内衣，因为看来你没有可供${App.Data.FutureSociety.records[chosenClothing].noun}穿的衣服。`,
							clothes: jsEither(["attractive lingerie", "panties"])
						};
					}
				}
			}
		} else if (slave.devotion <= 20) {
			clothing.push({text: `${He}利用选择服装的能力，用舒适的剪边短裤和T恤把自己遮住。`, clothes: "cutoffs and a t-shirt"});
			if (isItemAccessible.entry("a hijab and blouse") === true) {
				clothing.push({text: `${He}利用选择服装的能力，用${he}能找到的最保守的衣物把自己遮起来。`, clothes: "a hijab and blouse"});
			}
			if (isItemAccessible.entry("conservative clothing") === true) {
				clothing.push({text: `${He}利用选择服装的能力，用${he}能找到的最保守的衣物把自己遮起来。`, clothes: "conservative clothing"});
			}
			if (isItemAccessible.entry("a kimono") === true) {
				clothing.push({text: `${He} 利用选择服装的能力给${himself}穿上和服。`, clothes: "a kimono"});
			}
			if (isItemAccessible.entry("stretch pants and a crop-top") === true) {
				clothing.push({text: `${He}利用挑选服装的能力，用紧身裤和露脐上衣把自己遮住，尽管${he}希望上面没有印着下流的话语。`, clothes: "stretch pants and a crop-top"});
			}
			selection = jsEither(clothing);
		} else {
			if (slave.assignment === Job.NURSE) { /* Chooses clothes according to assignment (no exceptions)*/
				if (slave.energy > 95 || slave.need > 100) {
					wardrobeAssignment.push({text: `并穿上了 slutty 的护士装，以明确表明这位护士每天多么需要 ${his} 的性生活。`, clothes: "a slutty nurse outfit"});
				} else if (slave.energy > 80) {
					wardrobeAssignment.push({text: `并穿着一套 slutty 的护士装，以展示 ${his} 的身体并激起 ${his} 的病患。`, clothes: "a slutty nurse outfit"});
					if (isItemAccessible.entry("a nice nurse outfit") === true) {
						wardrobeAssignment.push({text: `并穿着漂亮的护士服，在${his}病人面前显得专业。`, clothes: "a nice nurse outfit"});
					}
					wardrobeAssignment.push({text: `并穿着 slutty 护士服装，以展示一些皮肤，因为${he}在照顾${his}的病人。`, clothes: "a slutty nurse outfit"});
				} else {
					if (isItemAccessible.entry("a nice nurse outfit") === true) {
						wardrobeAssignment.push({text: `并穿着漂亮的护士服，在${his}病人面前显得专业。`, clothes: "a nice nurse outfit"});
					}
					wardrobeAssignment.push({text: `并穿着一套性感的护士装，以展示一些肌肤，因为${he}在照顾${his}的病人。`, clothes: "a slutty nurse outfit"});
				}
			} else if (slave.assignment === Job.MADAM) {
				if (slave.energy > 95 || slave.need > 100) {
					wardrobeAssignment.push({text: `并穿着 slutty 服装，以确保没有什么会阻挡${him}获得${he}需要的性爱。`, clothes: "slutty business attire"});
				} else if (slave.energy > 80) {
					if (isItemAccessible.entry("nice business attire") === true) {
						wardrobeAssignment.push({text: `并穿着体面的西装以示${he}是认真的。`, clothes: "nice business attire"});
					}
					wardrobeAssignment.push({text: `并且穿着一件 slutty 的西装，以诱惑和挑逗，同时仍显得像个经理。`, clothes: "slutty business attire"});
					wardrobeAssignment.push({text: `并且穿着一件 slutty 的西装，以诱惑和挑逗，同时仍显得像个经理。`, clothes: "slutty business attire"});
				} else {
					if (isItemAccessible.entry("nice business attire") === true) {
						wardrobeAssignment.push({text: `并穿着体面的西装以示${he}是认真的。`, clothes: "nice business attire"});
					}
					wardrobeAssignment.push({text: `并且穿着一件 slutty 的西装，以诱惑和挑逗，同时仍显得像个经理。`, clothes: "slutty business attire"});
				}
			} else if (slave.assignment === Job.MILKMAID) {
				if (slave.energy > 95 || slave.need > 100) {
					if (isItemAccessible.entry("body oil") === true) {
						wardrobeAssignment.push({text: `并给${himself}涂上油，好让${he}在取悦${his}的母牛时能更顺畅地在它们之间滑动。`, clothes: "body oil"});
					}
					wardrobeAssignment.push({text: `但为了在穿梭于${his}的电荷之间时不被拖慢，选择裸体。`, clothes: "no clothing"});
				} else {
					if (isItemAccessible.entry("a nice maid outfit") === true) {
						wardrobeAssignment.push({text: `并穿着一套结实的女仆装，因为其他衣物可能会被${his}照料奶牛时的辛勤工作弄坏。`, clothes: "a nice maid outfit"});
					}
					wardrobeAssignment.push({text: `然后穿上了一套像样的工人背带工装裤，不过别的就没怎么穿了。`, clothes: "overalls"});
					wardrobeAssignment.push({text: `于是决定把这天叫作休闲星期五，只穿一条剪短的牛仔短裤和一件T恤。反正奶牛们不会介意。`, clothes: "cutoffs and a t-shirt"});
					wardrobeAssignment.push({text: `并选择穿上啦啦队服，为奶牛们加油助威。`, clothes: "a cheerleader outfit"});
					wardrobeAssignment.push({text: `并打扮成魅魔，因为${he}会抽取大量体液。`, clothes: "a succubus outfit"});
					wardrobeAssignment.push({text: `并穿上绑腿护套和背心，因为${he}感觉锻炼的劲头上来了。`, clothes: "spats and a tank top"});
					if (isItemAccessible.entry("Western clothing") === true) {
						wardrobeAssignment.push({text: `并穿着相称的牛仔女郎服装。${His}光着屁股走过，肯定会逗乐${his}手下。`, clothes: "Western clothing"});
					}
					if (isItemAccessible.entry("stretch pants and a crop-top") === true) {
						wardrobeAssignment.push({text: `然后穿上舒适的弹力裤放松一下，${he}则去照料奶牛。`, clothes: "stretch pants and a crop-top"});
					}
					if (cumSlaves().length > 2) {
						wardrobeAssignment.push({text: `并穿着性感的护士装，帮助维持${his}的硬度。`, clothes: "a slutty nurse outfit"});
						wardrobeAssignment.push({text: `并只穿着性感的内衣，帮助让${his}的看管对象保持兴奋。`, clothes: "attractive lingerie"});
						wardrobeAssignment.push({text: `并穿着手头最暴露的比基尼，以帮助让${his}监管的对象保持硬挺。`, clothes: "a string bikini"});
						if (isItemAccessible.entry("body oil") === true) {
							wardrobeAssignment.push({text: `并给${himself}涂上油，收取${his}费用供人品鉴。`, clothes: "body oil"});
						}
					}
				}
			} else if (slave.assignment === Job.HEADGIRL) {
				if (isItemAccessible.entry("a military uniform") === true) {
					wardrobeAssignment.push({text: `并穿着军装，为${him}增添几分权威感。`, clothes: "a military uniform"});
				}
				if (isItemAccessible.entry("a schutzstaffel uniform") === true) {
					wardrobeAssignment.push({text: `并穿着党卫队制服，为${him}增添几分权威感。`, clothes: "a schutzstaffel uniform"});
					wardrobeAssignment.push({text: `并穿上一套下流的党卫军制服，让${him}多一点权威感。`, clothes: "a slutty schutzstaffel uniform"});
				}
				if (isItemAccessible.entry("a red army uniform") === true) {
					wardrobeAssignment.push({text: `并穿上红色军装，给${him}增添几分威严。`, clothes: "a red army uniform"});
				}
				if (isItemAccessible.entry("a mounty outfit") === true) {
					wardrobeAssignment.push({text: `并穿着加拿大骑警制服，为${him}增添几分权威感。`, clothes: "a mounty outfit"});
				}
				if (isItemAccessible.entry("an evening dress") === true) {
					wardrobeAssignment.push({text: `并穿上晚礼服，让${him}同时带上一丝女性的威严与性感。`, clothes: "an evening dress"});
				}
				if (isItemAccessible.entry("nice business attire") === true) {
					wardrobeAssignment.push({text: `并穿着帅气的西装，为${him}增添几分权威感。`, clothes: "nice business attire"});
				}
				if (canPenetrate(slave)) {
					wardrobeAssignment.push({text: `并穿着一套荡妇西装，以明确表明${his}的阴茎是${his}在${his}工作中使用的主要工具。`, clothes: "slutty business attire"});
				} else {
					wardrobeAssignment.push({text: `并穿着一套性感的西装，以给${him}增添一点权威感，同时让${his}的私处保持暴露。`, clothes: "slutty business attire"});
				}
			} else if (slave.assignment === Job.TEACHER) {
				if (isItemAccessible.entry("nice business attire") === true) {
					wardrobeAssignment.push({text: `并穿着一身帅气的西装，给${him}增添那种教师的威严。`, clothes: "nice business attire"});
				}
				wardrobeAssignment.push({text: `并穿上了 slutty 的西装，以给 ${him} 一种权威感，同时让所有人的注意力集中在 ${him} 上。`, clothes: "slutty business attire"});
				wardrobeAssignment.push({text: `并穿着女学生制服，以帮助让${his}监管的对象把注意力集中在${him}身上。`, clothes: "a schoolgirl outfit"});
				wardrobeAssignment.push({text: `并装扮成魅魔，给${his}的性爱课程增添额外刺激。`, clothes: "a succubus outfit"});
				if (slave.race === "middle eastern" && isItemAccessible.entry("a burqa") === true) {
					wardrobeAssignment.push({text: `并穿着保守的布尔卡罩袍，以免影响本周课程。`, clothes: "a burqa"});
				} else if (isItemAccessible.entry("conservative clothing") === true) {
					wardrobeAssignment.push({text: `并穿着保守的衣服，以免分散本周课程的注意力。`, clothes: "conservative clothing"});
				}
				if (isItemAccessible.entry("a toga") === true) {
					wardrobeAssignment.push({text: `给${himself}裹上托加袍，让${himself}效仿古代哲人。`, clothes: "a toga"});
				}
				if (isItemAccessible.entry("a maternity dress") === true && slave.belly >= 10000) {
					wardrobeAssignment.push({text: `并选了一条舒适的孕妇裙来托住${his}的腹部，供${he}整周在班级前讲课时穿。`, clothes: "a maternity dress"});
				}
			} else if (slave.assignment === Job.WARDEN) {
				if (isItemAccessible.entry("battledress") === true) {
					wardrobeAssignment.push({text: `并穿上战斗服，以便更好地威慑囚犯。`, clothes: "battledress"});
				}
				wardrobeAssignment.push({text: `并换上鳞甲比基尼，更好地威慑囚犯。`, clothes: "a scalemail bikini"});
				wardrobeAssignment.push({text: `并穿上了一件 scandalous 的习惯，以明确表示跨越这个修女将导致性惩罚。`, clothes: "a fallen nuns habit"});
				if (isItemAccessible.entry("a military uniform") === true) {
					wardrobeAssignment.push({text: `并穿着军装，显得更加残暴和威严。`, clothes: "a military uniform"});
				}
				if (isItemAccessible.entry("a schutzstaffel uniform") === true) {
					wardrobeAssignment.push({text: `并穿着党卫军制服，显得更加残暴和威严。`, clothes: "a schutzstaffel uniform"});
					wardrobeAssignment.push({text: `并且穿着一件 slutty 的党卫军制服，看起来更加残暴和权威。`, clothes: "a slutty schutzstaffel uniform"});
				}
				if (isItemAccessible.entry("a red army uniform") === true) {
					wardrobeAssignment.push({text: `并穿着红军制服，显得更加残暴威严。`, clothes: "a red army uniform"});
				}
				if (isItemAccessible.entry("a confederate army uniform") === true) {
					wardrobeAssignment.push({text: `并穿着邦联军制服，显得更加残暴威严。`, clothes: "a confederate army uniform"});
				}
				if (isItemAccessible.entry("stretch pants and a crop-top") === true) {
					wardrobeAssignment.push({text: `并决定换上一条弹力裤来放松一下。它们穿脱都一样快，以防万一。`, clothes: "stretch pants and a crop-top"});
				}
			} else if (slave.assignment === Job.ATTENDANT) {
				wardrobeAssignment.push({text: `并穿着系带比基尼，因为这是${he}唯一能穿的、不会被水疗馆里的湿气弄坏的衣服。`, clothes: "a string bikini"});
				if (isItemAccessible.entry("a monokini") === true) {
					wardrobeAssignment.push({text: `穿着一件连体泳衣，因为这是${he}唯一能穿、不会被水疗室里大量湿气毁掉的衣服。`, clothes: "a monokini"});
				}
				if (isItemAccessible.entry("a one-piece swimsuit") === true) {
					wardrobeAssignment.push({text: `穿着一件连体泳衣，因为这是${he}唯一能穿、不会被水疗室里大量湿气毁掉的衣服。`, clothes: "a one-piece swimsuit"});
				}
				if (isItemAccessible.entry("a burkini") === true) {
					wardrobeAssignment.push({text: `并穿着朴素的泳衣，因为这是${he}唯一能穿的、不会被水疗馆里的湿气毁掉的衣服。`, clothes: "a burkini"});
				}
				wardrobeAssignment.push({text: `但决定裸体，因为${he}将花很多时间在水里。`, clothes: "no clothing"});
			} else if (slave.assignment === Job.REST) {
				wardrobeAssignment.push({text: `并穿着舒适的T恤和剪短的牛仔短裤放松身心。`, clothes: "cutoffs and a t-shirt"});
				wardrobeAssignment.push({text: `并换上诱人的内衣，在${he}放松时享受${himself}。`, clothes: "attractive lingerie"});
				wardrobeAssignment.push({text: `只穿上了一条内裤。`, clothes: "panties"});
				wardrobeAssignment.push({text: `但决定衣服太麻烦，宁愿裸睡。`, clothes: "no clothing"});
				if (isItemAccessible.entry("stretch pants and a crop-top") === true) {
					wardrobeAssignment.push({text: `然后换上舒适的弹力裤放松一下。`, clothes: "stretch pants and a crop-top"});
				}
				if (isItemAccessible.entry("attractive lingerie for a pregnant woman") === true && slave.belly >= 1500) {
					wardrobeAssignment.push({text: `并换上诱人的内衣，在${he}放松时享受${himself}。`, clothes: "attractive lingerie for a pregnant woman"});
				}
				if (slave.fetish === Fetish.SUBMISSIVE) {
					wardrobeAssignment.push({text: `并认定最好的放松方式就是被结结实实地绑起来。`, clothes: "shibari ropes"});
				}
			} else if (slave.assignment === Job.MILKED || slave.assignment === Job.DAIRY) {
				wardrobeAssignment.push({text: `身穿结实的内衣，为${his}胀痛、涨满乳汁的乳房提供最好的支撑。`, clothes: "attractive lingerie"});
				if (isItemAccessible.entry("attractive lingerie for a pregnant woman") === true && slave.belly >= 1500) {
					wardrobeAssignment.push({text: `并穿着专为哺乳母亲设计的内衣。`, clothes: "attractive lingerie for a pregnant woman"});
				}
				if (isItemAccessible.entry("a maternity dress") === true && slave.belly >= 10000) {
					wardrobeAssignment.push({text: `并选择了一件孕妇裙，因为它很容易让 ${his} 的乳房解放出来。`, clothes: "a maternity dress"});
				}
				if (isItemAccessible.entry("a monokini") === true) {
					wardrobeAssignment.push({text: `并选择了一款露出${his}乳房的比基尼。`, clothes: "a monokini"});
				}
				wardrobeAssignment.push({text: `并穿上一条工装裤，确保露出${his}的乳房。`, clothes: "overalls"});
				wardrobeAssignment.push({text: `并穿着系带比基尼，方便接触${his}的乳房。`, clothes: "a string bikini"});
				wardrobeAssignment.push({text: `并决定什么都不穿，因为${he}穿什么反正都会湿透。`, clothes: "no clothing"});
				if (slave.lactation > 1) {
					wardrobeAssignment.push({text: `但裸体了。没时间穿衣服，${his}的乳房现在需要被吸干！`, clothes: "no clothing"});
				}
				wardrobeAssignment.push({text: `并穿上了一套性感的服装。如果 ${his} 的乳房要露出来，那不如穿点能衬托它们的衣服。`, clothes: "a slutty outfit"});
			} else if (slave.assignment === Job.BODYGUARD) {
				if (isItemAccessible.entry("a tight Imperial bodysuit") && V.arcologies[0].FSNeoImperialist > 0) {
					wardrobeAssignment.push({text: `身穿一件紧身的帝国连体衣，展现${his}的曲线，同时不妨碍${his}的致命身手。`, clothes: "a tight Imperial bodysuit"});
				} else {
					wardrobeAssignment.push({text: `并穿着紧身连体衣，展示${his}的曲线，同时不妨碍${his}的致命身手。`, clothes: "a comfortable bodysuit"});
				}
				if (isItemAccessible.entry("a military uniform") === true) {
					wardrobeAssignment.push({text: `并穿着军装，以符合仪仗队的形象。`, clothes: "a military uniform"});
				}
				if (isItemAccessible.entry("a schutzstaffel uniform") === true) {
					wardrobeAssignment.push({text: `并穿着党卫队制服，以符合仪仗队的形象。`, clothes: "a schutzstaffel uniform"});
					wardrobeAssignment.push({text: `并穿上一套下流的党卫军制服，以符合仪仗队的形象。`, clothes: "a slutty schutzstaffel uniform"});
				}
				if (isItemAccessible.entry("a red army uniform") === true) {
					wardrobeAssignment.push({text: `并穿上红色军装，以贴合仪仗队的形象。`, clothes: "a red army uniform"});
				}
				if (isItemAccessible.entry("a confederate army uniform") === true) {
					wardrobeAssignment.push({text: `并穿上邦联军制服，以贴合仪仗队的形象。`, clothes: "a confederate army uniform"});
				}
				if (isItemAccessible.entry("nice business attire") === true) {
					wardrobeAssignment.push({text: `并穿着漂亮的西装，明确表示你是认真的。`, clothes: "nice business attire"});
				}
				if (isItemAccessible.entry("a mounty outfit") === true) {
					wardrobeAssignment.push({text: `并穿着骑警制服，表明你是认真的。`, clothes: "a mounty outfit"});
				}
				wardrobeAssignment.push({text: `并穿着鳞甲比基尼让${himself}显得凶猛。`, clothes: "a scalemail bikini"});
				if (isItemAccessible.entry("a kimono") === true) {
					wardrobeAssignment.push({text: `并穿上漂亮的和服，为你增添一丝优雅气质。`, clothes: "a kimono"});
				}
			} else {
				/* Chooses clothes according to assignment (exceptions allowed)*/
				if (slave.assignment === Job.RECRUITER) {
					if (isItemAccessible.entry("a mini dress") === true) {
						wardrobeAssignment.push({text: `并穿着显身材的迷你裙，在那些拼命寻求更好生活的人面前显得性感而无忧无虑。`, clothes: "a mini dress"});
					}
					wardrobeAssignment.push({text: `穿上剪边短裤和T恤，在那些拼命寻求更好生活的人面前显得性感又无忧无虑。`, clothes: "cutoffs and a t-shirt"});
					if (isItemAccessible.entry("nice business attire") === true) {
						wardrobeAssignment.push({text: `身穿一套体面的西装，以便在那些拼命追求更好生活的人面前显得可信。`, clothes: "nice business attire"});
					}
					wardrobeAssignment.push({text: `并穿着女学生制服，在那些拼命寻求更好生活的人面前显得性感而洒脱。`, clothes: "a schoolgirl outfit"});
					if (isItemAccessible.entry("a ball gown") === true) {
						wardrobeAssignment.push({text: `并穿上华丽的礼服，在那些拼命寻求更好生活的人面前展示你的财富。`, clothes: "a ball gown"});
					}
					if (isItemAccessible.entry("an evening dress") === true) {
						wardrobeAssignment.push({text: `并穿着一件漂亮的晚礼服，在那些迫切寻求更好生活的人面前显得更加优雅性感。`, clothes: "an evening dress"});
					}
					wardrobeAssignment.push({text: `并打扮成魅魔，试图引诱任何潜在的猎物。`, clothes: "a succubus outfit"});
					if (isItemAccessible.entry("harem gauze") === true) {
						wardrobeAssignment.push({text: `并披上${his}最上等的丝绸，向未来的奴隶展示等待着他们的奢华。`, clothes: "harem gauze"});
					}
					if (isItemAccessible.entry("stretch pants and a crop-top") === true) {
						wardrobeAssignment.push({text: `并穿着舒适的弹力裤和短款上衣，在那些迫切寻求更好生活的人面前显得无忧无虑。`, clothes: "stretch pants and a crop-top"});
					}
					if (isItemAccessible.entry("conservative clothing") === true) {
						wardrobeAssignment.push({text: `并穿着普通衣服，向那些拼命寻求更好生活的人暗示，他们可以在你这里找到。`, clothes: "conservative clothing"});
					}
				} else if (slave.assignment === Job.DJ) {
					wardrobeAssignment.push({text: `并穿着夜店荡妇网眼装，看起来像完美的随便俱乐部女孩。`, clothes: "clubslut netting"});
					wardrobeAssignment.push({text: `身穿破洞短裤和T恤，看起来就像完美的随性夜店女孩。`, clothes: "cutoffs and a t-shirt"});
					wardrobeAssignment.push({text: `并穿着 ${he} 能找到的 slutty 服装，看起来就像一个完美的容易接近的俱乐部女孩。`, clothes: "a slutty outfit"});
					wardrobeAssignment.push({text: `并只穿着 slutty 的珠宝，因为 ${he} 喜欢它随着 ${his} 的动作发出的叮当声。`, clothes: "slutty jewelry"});
					wardrobeAssignment.push({text: `身穿一件紧身连体衣，这样就不会妨碍${his}的行动。`, clothes: "a comfortable bodysuit"});
					if (slave.boobs > 1000) {
						wardrobeAssignment.push({text: `但决定赤身裸体，让${his}的双乳随着${he}起舞自由晃动。`, clothes: "no clothing"});
					}
					if (isItemAccessible.entry("harem gauze") === true) {
						wardrobeAssignment.push({text: `并穿着最上等的丝绸，为${his}的动作增添几分性感的优雅。`, clothes: "harem gauze"});
					}
				} else if (slave.assignment === Job.CONCUBINE) {
					wardrobeAssignment.push({text: `并赤身裸体，因为这是${his}被赋予的荣耀角色，成为你欲望的主要对象。`, clothes: "no clothing"});
					wardrobeAssignment.push({text: `并打扮成一个放荡的护士，因为你的生殖器总是需要${his}的特殊护理。`, clothes: "a slutty nurse outfit"});
					wardrobeAssignment.push({text: `并打扮成女学生，希望你能教${him}如何做个女人。`, clothes: "a schoolgirl outfit"});
					wardrobeAssignment.push({text: `并打扮成啦啦队员，好让${he}在你让${his}大开眼界时为你加油。`, clothes: "a cheerleader outfit"});
					if (player.dick !== 0) {
						wardrobeAssignment.push({text: `并打扮成一个荡妇女仆，因为你每次回家时都带着一个需要彻底抛光的坚硬包裹。`, clothes: "a slutty maid outfit"});
					}
					wardrobeAssignment.push({text: `而且，既然你亲自确保 ${he} 从不挨饿，${he} 就打扮得像 ${he} 这个性爱魅魔一样。`, clothes: "a succubus outfit"});
					if (isItemAccessible.entry("attractive lingerie for a pregnant woman") === true && slave.belly >= 10000 && slave.pregSource === SID.PC) {
						wardrobeAssignment.push({text: `并选择了诱人的内衣，以展示你赐予${him}的身体，希望你能尽情蹂躏${him}。`, clothes: "attractive lingerie for a pregnant woman"});
					}
					if (slave.toyHole === ToyHole.DICK && canPenetrate(slave)) {
						wardrobeAssignment.push({text: `然后换上鳞甲比基尼，好让 ${he} 扮演征服你的角色，同时 ${he} 让你弯下腰。`, clothes: "a scalemail bikini"});
					}
				} else if (slave.assignment === Job.SUBORDINATE) {
					wardrobeAssignment.push({text: `但最终放弃了，选择赤裸，因为其他奴隶不断把${he}穿的衣物从${him}身上撕下来。`, clothes: "no clothing"});
					if (isItemAccessible.entry("Western clothing") === true) {
						wardrobeAssignment.push({text: `并选择了一条开裆皮套裤，这样你的其他奴隶就不必浪费时间给${him}脱衣。`, clothes: "Western clothing"});
					}
					if (slave.fetish === Fetish.SUBMISSIVE) {
						wardrobeAssignment.push({text: `于是选择套上一双鞋罩和一件背心，希望${he}能成为被侵犯的女学生。`, clothes: "spats and a tank top"});
						wardrobeAssignment.push({text: `并选择穿上女学生装，希望 ${he} 被压制并被强奸。`, clothes: "a schoolgirl outfit"});
						wardrobeAssignment.push({text: `并选择穿上最 slutty 的服装，以明确 ${he} 想要对 ${him} 做什么。`, clothes: "a slutty outfit"});
					}
				} else if (slave.assignment === Job.GLORYHOLE) {
					wardrobeAssignment.push({text: `但懒得穿任何衣服，因为当${he}被关在 Glory Hole 里时，没人能看到${his}的衣服。`, clothes: "no clothing"});
				} else if (slave.assignment === Job.CLASSES || slave.assignment === Job.SCHOOL) {
					wardrobeAssignment.push({text: `并穿着女学生制服，因为这样似乎最合适。`, clothes: "a schoolgirl outfit"});
					wardrobeAssignment.push({text: `并穿上啦啦队服，毕竟${he}不妨当个受欢迎女孩。`, clothes: "a cheerleader outfit"});
					if (isItemAccessible.entry("conservative clothing") === true) {
						wardrobeAssignment.push({text: `并穿着普通服装以免分散${his}上课的注意力。`, clothes: "conservative clothing"});
					}
				} else if (slave.assignment === Job.WHORE || slave.assignment === Job.BROTHEL) {
					if (slave.belly >= 5000 && isItemAccessible.entry("attractive lingerie for a pregnant woman") === true) {
						wardrobeAssignment.push({text: `并穿着漂亮的内衣，以展示${his}的商品并突出${his}的孕态，同时仍显得有几分高雅。`, clothes: "attractive lingerie for a pregnant woman"});
					}
					wardrobeAssignment.push({text: `身穿漂亮的内衣，展示${his}的商品，同时仍显得有点格调。`, clothes: "attractive lingerie"});
					if (isItemAccessible.entry("kitty lingerie") === true) {
						wardrobeAssignment.push({text: `身穿漂亮的内衣，展示${his}的商品，同时仍显得有点可爱。`, clothes: "kitty lingerie"});
					}
					if (isItemAccessible.entry("harem gauze") === true) {
						wardrobeAssignment.push({text: `并为${himself}披上后宫薄纱，为${his}的展示增添异域风情。`, clothes: "harem gauze"});
					}
					if (isItemAccessible.entry("a kimono") === true) {
						wardrobeAssignment.push({text: `并给${himself}裹上和服，为${his}的展示增添几分优雅。`, clothes: "a kimono"});
					}
					if (isItemAccessible.entry("a slave gown") === true) {
						wardrobeAssignment.push({text: `并为 ${himself} 穿上精致的礼服，以展示 ${he} 是多么高级的妓女。`, clothes: "a slave gown"});
					}
					wardrobeAssignment.push({text: `并给 ${himself} 穿上一套 slutty 的西装，以展示 ${he} 是为了 ¤。`, clothes: "slutty business attire"});
					if (isItemAccessible.entry("a mini dress") === true) {
						wardrobeAssignment.push({text: `并穿着讨喜的迷你裙来尽情展示${his}的身材。`, clothes: "a mini dress"});
					}
				} else if (slave.assignment === Job.PUBLIC || slave.assignment === Job.CLUB) {
					wardrobeAssignment.push({text: `并穿着丝质内衣，看起来既有趣又容易接近。`, clothes: "a string bikini"});
					wardrobeAssignment.push({text: `并匆忙拼凑出最荡妇的装扮，因为如果你要荡妇，那就干脆彻底地荡妇。`, clothes: "a slutty outfit"});
					wardrobeAssignment.push({text: `并穿上一套 slutty 服装，上面写着${he}在漫长的一天后需要一次好的性爱。`, clothes: "slutty business attire"});
					wardrobeAssignment.push({text: `并打扮成一个 slutty 护士；${he} 刚好有治疗阴茎肿胀的技术。`, clothes: "a slutty nurse outfit"});
					wardrobeAssignment.push({text: `并穿着啦啦队服装，看起来充满活力且容易被性侵。`, clothes: "a cheerleader outfit"});
					if (isItemAccessible.entry("a bunny outfit") === true) {
						wardrobeAssignment.push({text: `并穿上连体内衣，为${his}的岗位增添几分格调。`, clothes: "a bunny outfit"});
					}
					wardrobeAssignment.push({text: `并装扮成魅魔，清楚地宣扬${his}的放荡。`, clothes: "a succubus outfit"});
					if (slave.bellyPreg >= 10000) {
						wardrobeAssignment.push({text: `并挣扎着换上女学生的服装。${His}怀孕的肚子清楚地表明 ${he} 是一个好色的学生，比起上课更在意男人的性器。`, clothes: "a succubus outfit"});
					}
				} else if (slave.assignment === Job.HOUSE || slave.assignment === Job.QUARTER) {
					if (slave.energy > 95 || slave.need > 100) {
						wardrobeAssignment.push({text: `穿着暴露的女仆装，希望有人趁 ${he} 工作时从 ${him} 背后悄悄靠近，满足 ${his} 的欲望。`, clothes: "a slutty maid outfit"});
						wardrobeAssignment.push({text: `而且只穿了一条围裙，希望 ${he} 干活时有人从后面悄悄靠近 ${him}，满足 ${his} 的欲望。`, clothes: "an apron"});
					} else if (slave.energy > 80) {
						wardrobeAssignment.push({text: `并穿着暴露的女仆装，诱惑任何看着${his}工作的人。`, clothes: "a slutty maid outfit"});
						if (isItemAccessible.entry("a nice maid outfit") === true) {
							wardrobeAssignment.push({text: `并穿着一套结实的女仆装，因为其他衣物可能会被${his}在顶层公寓里辛勤工作弄坏。`, clothes: "a nice maid outfit"});
						}
						wardrobeAssignment.push({text: `并穿着暴露的女仆装，诱惑任何看着${his}工作的人。`, clothes: "a slutty maid outfit"});
						wardrobeAssignment.push({text: `并只穿着一条围裙，诱惑任何看着${his}工作的人。`, clothes: "an apron"});
					} else {
						if (isItemAccessible.entry("a nice maid outfit") === true) {
							wardrobeAssignment.push({text: `并穿着一套结实的女仆装，因为其他衣物可能会被${his}在顶层公寓里辛勤工作弄坏。`, clothes: "a nice maid outfit"});
						}
						wardrobeAssignment.push({text: `并穿着暴露的女仆装，诱惑任何看着${his}工作的人。`, clothes: "a slutty maid outfit"});
						wardrobeAssignment.push({text: `并只穿着一条围裙，诱惑任何看着${his}工作的人。`, clothes: "an apron"});
					}
				}

				/* Chooses clothes according to FS*/
				if (V.arcologies[0].FSEgyptianRevivalist > 0) {
					wardrobeFS.push({text: `并用金手镯加以点缀，因为在你温暖而阳光充足的生态建筑里，性奴隶不需要穿衣服。`, clothes: "slutty jewelry"});
				} else if (V.arcologies[0].FSRomanRevivalist > 0) {
					wardrobeFS.push({text: `并穿着托加袍，参与你的罗马复兴主义。`, clothes: "a toga"});
				} else if (V.arcologies[0].FSEdoRevivalist > 0) {
					wardrobeFS.push({text: `并穿着和服，为如今穿这种可爱的衣服也算得体而欣喜若狂。`, clothes: "a kimono"});
				} else if (V.arcologies[0].FSArabianRevivalist > 0) {
					wardrobeFS.push({text: `身穿一套后宫服饰，看起来像是配得上苏丹的奴隶少女。`, clothes: "harem gauze"});
				} else if (V.arcologies[0].FSChineseRevivalist > 0) {
					wardrobeFS.push({text: `身穿一件超短旗袍，既能展露身材又能显得有中国风。`, clothes: "a slutty qipao"});
					wardrobeFS.push({text: `身穿一件长旗袍，既能展露身材又能显得有中国风。`, clothes: "a long qipao"});
				} else if (V.arcologies[0].FSAztecRevivalist > 0) {
					wardrobeFS.push({text: `并在${himself}身上披了一件惠皮尔，以配合你的阿兹特克复兴风格。`, clothes: "a huipil"});
				} else if (V.arcologies[0].FSAntebellumRevivalist > 0) {
					wardrobeFS.push({text: `并穿着精致的舞会礼服参加战前复兴主义活动。`, clothes: "a ball gown"});
					wardrobeFS.push({text: `并穿上高雅的晚礼服，参与战前复兴主义活动。`, clothes: "an evening dress"});
				}
				if (V.arcologies[0].FSGenderFundamentalist > 0) {
					wardrobeFS.push({text: `并穿着女学生服装，看起来像一个热情的妓女。`, clothes: "a schoolgirl outfit"});
					wardrobeFS.push({text: `并穿着啦啦队服装，看起来像一个热情的妓女。`, clothes: "a cheerleader outfit"});
					wardrobeFS.push({text: `并穿上一套兔女郎装，看起来就像昔日的荡妇。`, clothes: "a bunny outfit"});
					wardrobeFS.push({text: `并只穿着围裙，让${him}看起来像一个性感的家庭主妇。`, clothes: "an apron"});
					if (slave.bellyPreg >= 5000) {
						wardrobeFS.push({text: `但决定什么也不穿；由于${he}已经怀孕了，所以${he}只要赤脚裸体就能完成${his}的造型。`, clothes: "no clothing"});
					}
				} else if (V.arcologies[0].FSGenderRadicalist > 0) {
					wardrobeFS.push({text: `并急切地换上一条极短的侍女裙，好让${he}能利用短裙和${his}没穿内裤的便利`, clothes: "a slutty maid outfit"});
					wardrobeFS.push({text: `并穿着能明显展示${his}臀部的拉拉队服。`, clothes: "a cheerleader outfit"});
					wardrobeFS.push({text: `转而满足于性感魅魔的臀部。`, clothes: "a succubus outfit"});
				}
				if (V.arcologies[0].FSSlaveProfessionalism > 0) {
					if (isItemAccessible.entry("nice business attire") === true) {
						if (slave.energy > 80) {
							wardrobeFS.push({text: `并挑出一套配着漂亮短裙的职业套装，好让${he}能直接进入正题。`, clothes: "slutty business attire"});
						} else {
							wardrobeFS.push({text: `并挑了一套职业套装，表明${he}随时可以营业。`, clothes: "nice business attire"});
						}
					}
					if (isItemAccessible.entry("a nice maid outfit") === true) {
						if (slave.energy > 80) {
							wardrobeFS.push({text: `并挑了一套暴露的女仆装，好让${he}能利用短裙和${his}没穿内衣这一点，`, clothes: "a slutty maid outfit"});
						} else {
							wardrobeFS.push({text: `并挑了一套标准女仆套装，以免妨碍${his}的职责。`, clothes: "a nice maid outfit"});
						}
					}
					wardrobeFS.push({text: `并费力地让${his}穿上专为奴隶制作的华丽连衣裙。`, clothes: "a slave gown"});
					wardrobeFS.push({text: `并费力地让${his}穿上专为奴隶制作的优雅连衣裙。`, clothes: "a courtesan dress"});
				} else if (V.arcologies[0].FSIntellectualDependency > 0) {
					wardrobeFS.push({text: `并挑出${he}能找到的最小件衣服，穿在${his}的内衣外面。`, clothes: "a bimbo outfit"});
					wardrobeFS.push({text: `并随手拼凑出最下流的服装 ${he} 能找到的。`, clothes: "a slutty outfit"});
					wardrobeFS.push({text: `并且挤进一件渔网连体衣，以给 ${his} 的裸体增添一丝 slutty 的风情。`, clothes: "clubslut netting"});
					wardrobeFS.push({text: `然后系上${he}能找到的最暴露的比基尼。`, clothes: "a string bikini"});
					wardrobeFS.push({text: `然后系上${he}能找到的最暴露的比基尼。`, clothes: "a nipple bikini"});
					if (slave.bellyPreg >= 5000 && isItemAccessible.entry("attractive lingerie for a pregnant woman") === true) {
						wardrobeFS.push({text: `并选择了经典的性感内衣，不过更贴合${his}的‘小意外’。`, clothes: "attractive lingerie for a pregnant woman"});
					} else {
						wardrobeFS.push({text: `并选择了经典的诱惑内衣。`, clothes: "attractive lingerie"});
					}
				}
				if (V.arcologies[0].FSPaternalist > 0) {
					wardrobeFS.push({text: `并按照你的家长作风所允许的，穿着保守的衣物。`, clothes: "conservative clothing"});
					if (isItemAccessible.entry("a hijab and blouse") === true && slave.race === "middle eastern") {
						wardrobeFS.push({text: `并穿着非常保守的服装，这是你的家长式作风所允许的。`, clothes: "a hijab and blouse"});
					}
					if (isItemAccessible.entry("stretch pants and a crop-top") === true) {
						wardrobeFS.push({text: `并穿着${he}能找到的最舒适的弹力裤。`, clothes: "stretch pants and a crop-top"});
					}
				} else if (V.arcologies[0].FSDegradationist > 0) {
					wardrobeFS.push({text: `并戴着锁链，按照你的社会目标要求来贬低${himself}。`, clothes: "chains"});
					wardrobeFS.push({text: `并用一套不舒服的束带把${himself}绑了起来。`, clothes: "uncomfortable straps"});
					wardrobeFS.push({text: `并用一套不舒服的绳子把${himself}绑了起来。`, clothes: "shibari ropes"});
					wardrobeFS.push({text: `一丝不挂，因为你的社会觉得${he}不配拥有任何衣物。`, clothes: "no clothing"});
				}
				if (V.arcologies[0].FSMaturityPreferentialist > 0) {
					if (slave.visualAge >= 30) {
						if (isItemAccessible.entry("nice business attire") === true) {
							wardrobeFS.push({text: `并穿着正式套装，看起来像理想中的年长女性。`, clothes: "nice business attire"});
						}
						wardrobeFS.push({text: `并且穿着一件 slutty 的西装，看起来像一个理想的性感老妇人。`, clothes: "slutty business attire"});
						if (isItemAccessible.entry("an evening dress") === true) {
							wardrobeFS.push({text: `并穿上性感而成熟的晚礼服，看起来像理想中的风骚熟女。`, clothes: "an evening dress"});
						}
						wardrobeFS.push({text: `并只穿着一件围裙，让${himself}显得更像主妇。`, clothes: "an apron"});
					} else {
						if (isItemAccessible.entry("nice business attire") === true) {
							wardrobeFS.push({text: `并穿着正式套装，显得更成熟。`, clothes: "nice business attire"});
						}
						if (isItemAccessible.entry("a Santa dress") === true) {
							wardrobeFS.push({text: `并穿着参照高龄人物风格的连衣裙。`, clothes: "a Santa dress"});
						}
						if (isItemAccessible.entry("an evening dress") === true) {
							wardrobeFS.push({text: `并穿着性感而成熟的晚礼服，希望其中一些能影响到 ${him}。`, clothes: "an evening dress"});
						}
						wardrobeFS.push({text: `只穿一条围裙，想让${himself}显得更有主妇气质。`, clothes: "an apron"});
					}
				} else if (V.arcologies[0].FSYouthPreferentialist > 0) {
					wardrobeFS.push({text: `并穿着女学生制服以显得更年轻。`, clothes: "a schoolgirl outfit"});
					wardrobeFS.push({text: `并穿着拉拉队服以显得更年轻、更有活力。`, clothes: "a cheerleader outfit"});
					wardrobeFS.push({text: `并穿着鞋罩和背心，显得更年轻、更有活力。`, clothes: "spats and a tank top"});
				}
				if (V.arcologies[0].FSPhysicalIdealist > 0) {
					if (slave.sexualFlaw !== SexualFlaw.SHAMEFAST) {
						wardrobeFS.push({text: `并给${himself}涂上身体油，以炫耀${he}是你身体理想中的一部分。`, clothes: "body oil"});
						wardrobeFS.push({text: `并完全脱光衣服，以展示 ${he} 是你身体理想主义的一部分。`, clothes: "no clothing"});
					}
					wardrobeFS.push({text: `然后穿上紧身连体衣，准备${his}的下一次锻炼。`, clothes: "a leotard"});
					wardrobeFS.push({text: `然后穿上紧身裤，准备${his}的下一次锻炼。`, clothes: "spats and a tank top"});
				} else if (V.arcologies[0].FSHedonisticDecadence > 0) {
					wardrobeFS.push({text: `并穿上一身非常随意的装束。`, clothes: "stretch pants and a crop-top"});
					wardrobeFS.push({text: `但决定不付出努力，直接裸露身体。`, clothes: "no clothing"});
				}
				if (V.arcologies[0].FSPastoralist > 0) {
					wardrobeFS.push({text: `并穿着西式服装，因为${he}认为它与田园生活相配。`, clothes: "Western clothing"});
					wardrobeFS.push({text: `并穿着露出${his}乳房的工装裤。`, clothes: "overalls"});
					wardrobeFS.push({text: `并穿着工装裤和一件敞开的法兰绒夹克，露出${his}的乳房。`, clothes: "overalls and flannel"});
					if (isItemAccessible.entry("a monokini") === true) {
						wardrobeFS.push({text: `并穿着一件露出${his}乳房的泳装。`, clothes: "a monokini"});
					}
					if (isItemAccessible.entry("pasties") === true) {
						wardrobeFS.push({text: `只穿了一对乳贴覆盖在${his}的乳头和私处上。`, clothes: "pasties"});
					}
					if (slave.lactation > 0) {
						wardrobeFS.push({text: `并打扮成一个下流的湿护士。`, clothes: "a slutty nurse outfit"});
					}
					wardrobeFS.push({text: `但决定让${his}的乳房自由自在。衣服只会碍事。`, clothes: "no clothing"});
				}
				if (V.arcologies[0].FSBodyPurist > 0) {
					wardrobeFS.push({text: `并穿着紧身连衣裤来展示${his}身体的纯洁。`, clothes: "a leotard"});
					if (slave.sexualFlaw !== SexualFlaw.SHAMEFAST) {
						wardrobeFS.push({text: `但认为${his}的身体太美了，不该用衣服遮住。`, clothes: "no clothing"});
						if (isItemAccessible.entry("body oil") === true) {
							wardrobeFS.push({text: `并给${his}纯洁的身体涂上油，使其更加显眼。`, clothes: "body oil"});
						}
					}
				} else if (V.arcologies[0].FSTransformationFetishist > 0) {
					wardrobeFS.push({text: `并决定挤进乳胶衣只会更衬托出${his}那非自然的外表。`, clothes: "restrictive latex"});
					if (slave.sexualFlaw !== SexualFlaw.SHAMEFAST) {
						wardrobeFS.push({text: `并决定脱光衣服，让所有人都看到 ${his} 的资产。`, clothes: "no clothing"});
						if (isItemAccessible.entry("body oil") === true) {
							wardrobeFS.push({text: `并把${his}的傲人资本涂满身体油，让它们更添光泽。`, clothes: "body oil"});
						}
					}
				}
				if (V.arcologies[0].FSAssetExpansionist > 0) {
					wardrobeFS.push({text: `并决定打扮成年轻男人的春梦对象。`, clothes: "a succubus outfit"});
					wardrobeFS.push({text: `然后决定穿一件暴露的比基尼，让${his}的身材显得更加丰满。`, clothes: "a string bikini"});
					wardrobeFS.push({text: `并决定拼凑一套突出 ${his}身材的淫荡服装。`, clothes: "a slutty outfit"});
					if (isItemAccessible.entry("a monokini") === true) {
						wardrobeFS.push({text: `并决定穿一件单件比基尼，紧裹着它实际遮掩的身材优点。`, clothes: "a monokini"});
					}
				} else if (V.arcologies[0].FSSlimnessEnthusiast > 0) {
					if (slave.boobs < 300) {
						wardrobeFS.push({text: `并穿着细带比基尼，炫耀${he}有多平。`, clothes: "a string bikini"});
						if (isItemAccessible.entry("a monokini") === true) {
							wardrobeFS.push({text: `并穿着露出${his}平坦胸部的单比基尼。`, clothes: "a monokini"});
						}
						wardrobeFS.push({text: `只穿着内裤，让${his}平坦的胸部裸露着。`, clothes: "panties"});
					}
					if (slave.boobs < 600 && slave.butt < 3) {
						wardrobeFS.push({text: `并穿着紧身连体衣来展现${his}柔软的身段。`, clothes: "a leotard"});
						wardrobeFS.push({text: `并穿着贴身的连体衣来展示${his}轻盈优美的身材。`, clothes: "a comfortable bodysuit"});
						wardrobeFS.push({text: `并穿着护腿袜套，紧裹着${his}紧实的臀部。`, clothes: "spats and a tank top"});
						wardrobeFS.push({text: `并穿着围裙，遮住${his}的正面，同时让${his}的后面保持裸露。`, clothes: "an apron"});
					} else {
						wardrobeFS.push({text: `并硬挤进一件贴身连体衣，希望它能压一压${his}的身材。`, clothes: "restrictive latex"});
					}
				}
				if (V.arcologies[0].FSSupremacist > 0) {
					if (V.arcologies[0].FSSupremacistRace === "white") {
						if (isItemAccessible.entry("a dirndl") === true) {
							wardrobeFS.push({text: `并穿着白人种族美丽的传统服饰之一。`, clothes: "a dirndl"});
						}
						if (isItemAccessible.entry("lederhosen") === true) {
							wardrobeFS.push({text: `并穿着白人种族美丽的传统服饰之一。`, clothes: "lederhosen"});
						}
					} else if (V.arcologies[0].FSSupremacistRace === "asian") {
						if (isItemAccessible.entry("a biyelgee costume") === true) {
							wardrobeFS.push({text: `并穿着亚洲种族美丽的传统服饰之一。`, clothes: "a biyelgee costume"});
						}
						if (isItemAccessible.entry("a long qipao") === true) {
							wardrobeFS.push({text: `并穿着亚洲种族美丽的传统服饰之一。`, clothes: "a long qipao"});
						}
						if (isItemAccessible.entry("a kimono") === true) {
							wardrobeFS.push({text: `并穿着亚洲种族美丽的传统服饰之一。`, clothes: "a kimono"});
						}
						if (isItemAccessible.entry("a hanbok") === true) {
							wardrobeFS.push({text: `并穿着亚洲种族美丽的传统服饰之一。`, clothes: "a hanbok"});
						}
					}
				}
				if (V.arcologies[0].FSChattelReligionist > 0) {
					if (V.arcologies[0].FSChattelReligionistLaw2 === 1 && slave.sexualFlaw !== SexualFlaw.SHAMEFAST) {
						wardrobeFS.push({text: `但选择保持裸体以促进神圣裸体主义。`, clothes: "no clothing"});
						if (isItemAccessible.entry("body oil") === true) {
							wardrobeFS.push({text: `并给${his}的身体涂上油，以凸显上帝赐予${him}的一切。`, clothes: "body oil"});
						}
					}
					wardrobeFS.push({text: `并穿上奴隶修女服，以迎合你生态建筑的文化。`, clothes: "a chattel habit"});
				}

				if (V.arcologies[0].FSSubjugationist > 0) {
					if (V.arcologies[0].FSSubjugationistRace === "black") {
						if (isItemAccessible.entry("a klan robe") === true) {
							wardrobeFS.push({text: `并穿着与过去的反黑人社团相关的服装。`, clothes: "a klan robe"});
						}
						if (isItemAccessible.entry("a slutty klan robe") === true) {
							wardrobeFS.push({text: `并穿着与过去的反黑人社团相关的服装。`, clothes: "a slutty klan robe"});
						}
					} else if (V.arcologies[0].FSSubjugationistRace === "semitic") {
						if (isItemAccessible.entry("a schutzstaffel uniform") === true) {
							wardrobeFS.push({text: `并穿着与过去的反犹社团相关的服装。`, clothes: "a schutzstaffel uniform"});
						}
						if (isItemAccessible.entry("a slutty schutzstaffel uniform") === true) {
							wardrobeFS.push({text: `并穿着与过去的反犹社团相关的服装。`, clothes: "a slutty schutzstaffel uniform"});
						}
					}
				}

				/* Chooses clothes according to fetishes, quirks, etc.*/
				if (slave.attrXY > 70) {
					if (slave.attrKnown === 1) {
						wardrobeTastes.push({text: `并穿上女学生制服，露胸露臀来吸引男孩。`, clothes: "a schoolgirl outfit"});
						wardrobeTastes.push({text: `只穿着漂亮的内衣来吸引男孩。`, clothes: "attractive lingerie"});
						wardrobeTastes.push({text: `并选择了一套性感的服装，肯定会让男人们流口水。`, clothes: "a slutty outfit"});
						if (slave.butt > 3) {
							wardrobeTastes.push({text: `然后换上一条破洞牛仔短裤，肯定会有男人盯着${his}的屁股看。`, clothes: "cutoffs and a t-shirt"});
						}
						if (isItemAccessible.entry("a bunny outfit") === true) {
							wardrobeTastes.push({text: `然后穿上兔女郎装，${he}知道这会让男人们排起长队。`, clothes: "a bunny outfit"});
						}
						if (slave.boobs > 800) {
							wardrobeTastes.push({text: `并打扮成一个胸部丰满的魅魔，把目光吸引到${his}的胸口，让人裤子发紧。`, clothes: "a succubus outfit"});
						}
					} else {
						wardrobeTastes.push({text: `并选择一套能展示胸臀的学生服。`, clothes: "a schoolgirl outfit"});
						wardrobeTastes.push({text: `穿着能展现${his}身材的漂亮内衣。`, clothes: "attractive lingerie"});
						wardrobeTastes.push({text: `并选择了一套性感的服装，一定会引起注意。`, clothes: "a slutty outfit"});
						if (slave.butt > 3) {
							wardrobeTastes.push({text: `并穿上一条展露${his}臀部的牛仔短裤。`, clothes: "cutoffs and a t-shirt"});
						}
						if (isItemAccessible.entry("a bunny outfit") === true) {
							wardrobeTastes.push({text: `并穿上紧贴${his}曲线的兔女郎装。`, clothes: "a bunny outfit"});
						}
						if (slave.boobs > 800) {
							wardrobeTastes.push({text: `并打扮成一位胸部丰满的魅魔，必定引人注目。`, clothes: "a succubus outfit"});
						}
					}
				}
				if (slave.attrXX > 70) {
					if (slave.attrKnown === 1) {
						if (isItemAccessible.entry("a slave gown") === true) {
							wardrobeTastes.push({text: `并穿着时髦的长裙，因为女孩们欣赏好衣服。`, clothes: "a slave gown"});
						}
						wardrobeTastes.push({text: `并只穿着漂亮的内衣，给女孩们看一场表演。`, clothes: "attractive lingerie"});
						if (isItemAccessible.entry("nice business attire") === true) {
							wardrobeTastes.push({text: `并穿着体面的西装，因为女孩们欣赏好衣服。`, clothes: "nice business attire"});
						}
					} else {
						if (isItemAccessible.entry("a slave gown") === true) {
							wardrobeTastes.push({text: `并穿着一件时髦的长袍。`, clothes: "a slave gown"});
						}
						wardrobeTastes.push({text: `穿着能展现${his}身材的漂亮内衣。`, clothes: "attractive lingerie"});
						if (isItemAccessible.entry("nice business attire") === true) {
							wardrobeTastes.push({text: `并穿着漂亮的西装，原因对你来说并不完全清楚。`, clothes: "nice business attire"});
						}
					}
				}

				/* need */
				if (slave.need > 90) {
					wardrobeTastes.push({text: `但选择赤裸着身子。${He} 现在需要性，而衣服只会碍事。`, clothes: "no clothing"});
					wardrobeTastes.push({text: `并穿上了一件 slutty 的西装。${He} 希望它能传达出 ${he} 现在需要性。`, clothes: "slutty business attire"});
					wardrobeTastes.push({text: `并穿上一个 slutty 的护士装。${He} 已经被感染，唯一的解药就是强烈的插阴。`, clothes: "a slutty nurse outfit"});
					wardrobeTastes.push({text: `并打扮成一个邋遢的女仆。也许如果 ${he} 做 ${his} 的工作做得足够糟糕，有人会把 ${him} 弯下来，把一些常识灌输进 ${him} 的体内。`, clothes: "a slutty maid outfit"});
					wardrobeTastes.push({text: `并打扮成魅魔，希望这能大声表明${he}现在就需要性爱。`, clothes: "a succubus outfit"});
				}

				/* quirks n flaws */
				if (slave.behavioralFlaw === BehavioralFlaw.ARROGANT) {
					if (isItemAccessible.entry("a ball gown") === true) {
						wardrobeTastes.push({text: `并挑了一件让${him}感觉自己像王室贵族的礼服。`, clothes: "a ball gown"});
					}
					if (isItemAccessible.entry("an evening dress") === true) {
						wardrobeTastes.push({text: `并选择了一件让${him}感觉自己像名人的正式礼服。`, clothes: "an evening dress"});
					}
				} else if (slave.behavioralFlaw === BehavioralFlaw.DEVOUT) {
					wardrobeTastes.push({text: `并穿着更适合修道院而不是妓院的服装。`, clothes: "a penitent nuns habit"});
					if (isItemAccessible.entry("a burqa") === true) {
						wardrobeTastes.push({text: `并选择了一件束缚性极强的宗教服装。`, clothes: "a burqa"});
					}
				}

				if (slave.behavioralQuirk === BehavioralQuirk.SINFUL) {
					wardrobeTastes.push({text: `并打扮成魅魔的样子，因为这让${him}觉得很放荡。`, clothes: "a succubus outfit"});
				} else if (slave.behavioralQuirk === BehavioralQuirk.FITNESS) {
					wardrobeTastes.push({text: `并穿着鞋罩和背心，让${himself}显得运动干练。`, clothes: "spats and a tank top"});
				}

				if (slave.sexualFlaw === SexualFlaw.SHAMEFAST) {
					wardrobeTastes.push({text: `并选择了一套尽可能遮住${him}的服装。`, clothes: "a hijab and abaya"});
					if (isItemAccessible.entry("a burqa") === true) {
						wardrobeTastes.push({text: `并选择了一套尽可能遮住${him}的服装。`, clothes: "a burqa"});
					}
				} else if (slave.sexualFlaw === SexualFlaw.BREEDER) {
					if (isItemAccessible.entry("attractive lingerie for a pregnant woman") === true) {
						wardrobeTastes.push({text: `并穿着专为孕期设计的内衣，希望别人能领会暗示。`, clothes: "attractive lingerie for a pregnant woman"});
					}
				} else if (slave.sexualFlaw === SexualFlaw.ATTENTION) {
					if (isItemAccessible.entry("a slutty magical girl costume") === true) {
						wardrobeTastes.push({text: `并穿上了一件 slutty 的魔法少女服装，希望被“击败”并被利用。`, clothes: "a slutty magical girl costume"});
					}
				} else if (slave.sexualFlaw === SexualFlaw.SELFHATING) {
					wardrobeTastes.push({text: `但选择穿上一些丢弃的破布；衣物不该浪费在${him}这样的垃圾身上。`, clothes: "slave rags"});
				} else if (slave.sexualFlaw === SexualFlaw.MALICIOUS) {
					if (isItemAccessible.entry("a schutzstaffel uniform") === true) {
						wardrobeTastes.push({text: `并选择了一套通常与肆意残忍联系在一起的服装。`, clothes: "a schutzstaffel uniform"});
						wardrobeTastes.push({text: `并选择了一套通常与肆意残忍联系在一起的暴露服装。`, clothes: "a slutty schutzstaffel uniform"});
					}
				}

				if (slave.sexualQuirk === SexualQuirk.ROMANTIC) {
					if (isItemAccessible.entry("a halter top dress") === true) {
						wardrobeTastes.push({text: `并打扮得像${he}要去约会一样。`, clothes: "a halter top dress"});
					}
					if (isItemAccessible.entry("an evening dress") === true) {
						wardrobeTastes.push({text: `并穿着一条性感的高开衩连衣裙。 `, clothes: "an evening dress"});
					}
				} else if (slave.sexualQuirk === SexualQuirk.TEASE) {
					if (isItemAccessible.entry("kitty lingerie") === true) {
						wardrobeTastes.push({text: `并穿着一套设计挑逗的情趣内衣。`, clothes: "kitty lingerie"});
					}
					if (isItemAccessible.entry("panties and pasties") === true) {
						wardrobeTastes.push({text: `并穿着${he}能找到的最暴露的衣服。`, clothes: "panties and pasties"});
					}
				}

				/* age stuff */
				if (slave.actualAge < 10) {
					if (isItemAccessible.entry("a ball gown") === true) {
						wardrobeTastes.push({text: `并穿上漂亮的连衣裙，好让${he}当个公主。`, clothes: "a ball gown"});
					}
					wardrobeTastes.push({text: `并打扮成啦啦队员的样子，因为${he}觉得这样很可爱。`, clothes: "a cheerleader outfit"});
					if (isItemAccessible.entry("a kimono") === true) {
						wardrobeTastes.push({text: `给${himself}裹上和服，因为那贴在${his}皮肤上感觉真好。`, clothes: "a kimono"});
					}
				} else if (slave.actualAge < 18) {
					wardrobeTastes.push({text: `并选择了一套有点像${his}某套校服的服装。`, clothes: "a schoolgirl outfit"});
				} else if (slave.actualAge > 65) {
					if (isItemAccessible.entry("a Santa dress") === true) {
						wardrobeTastes.push({text: `并挑了一条既能体现${his}年事已高、又依旧性感的连衣裙。`, clothes: "a Santa dress"});
					}
				}

				/* fetishes */
				if (slave.fetishKnown === 1) {
					if (slave.fetish === Fetish.SUBMISSIVE) {
						wardrobeTastes.push({text: `并穿着束缚性的乳胶衣以促使他人支配${him}。`, clothes: "restrictive latex"});
						wardrobeTastes.push({text: `并绑着绳缚绳结以促使他人支配${him}。`, clothes: "shibari ropes"});
					} else if (slave.fetish === Fetish.DOM) {
						if (isItemAccessible.entry("nice business attire") === true) {
							wardrobeTastes.push({text: `身穿一套帅气的西装，因为${he}喜欢其他奴隶仰视${him}。`, clothes: "nice business attire"});
						}
						if (isItemAccessible.entry("a latex catsuit") === true) {
							wardrobeTastes.push({text: `并穿上全身乳胶紧身衣，让自己看起来像挥鞭的支配者。`, clothes: "a latex catsuit"});
						}
						wardrobeTastes.push({text: `并穿着鳞甲比基尼让${himself}显得强悍。`, clothes: "a scalemail bikini"});
					} else if (slave.fetish === Fetish.MASOCHIST) {
						wardrobeTastes.push({text: `并穿着痛苦的束缚装备，因为 ${he} 喜欢这种折磨。`, clothes: "uncomfortable straps"});
						if (isItemAccessible.entry("chains") === true) {
							wardrobeTastes.push({text: `并戴着紧得令人痛苦的锁链，因为${he}喜欢这种折磨。`, clothes: "chains"});
						}
					} else if (slave.fetish === Fetish.SADIST) {
						if (isItemAccessible.entry("a slave gown") === true) {
							wardrobeTastes.push({text: `并穿着优雅的礼服，因为 ${he} 觉得这能让 ${him} 看起来像蛇蝎美人。`, clothes: "a slave gown"});
						}
						wardrobeTastes.push({text: `并穿着鳞甲比基尼，因为${he}觉得这能让${him}显得凶猛。`, clothes: "a scalemail bikini"});
					} else if (slave.fetish === Fetish.CUMSLUT) {
						wardrobeTastes.push({text: `穿着剪短的短裤和 T 恤，因为这身有趣又相对保守的装扮似乎会鼓励别人找 ${him} 口交。`, clothes: "cutoffs and a t-shirt"});
					} else if (slave.fetish === Fetish.HUMILIATION) {
						wardrobeTastes.push({text: `并在${his}私处套上带环的皮带，因为${he}喜欢这种羞辱性装扮给${him}带来的尴尬。`, clothes: "uncomfortable straps"});
					} else if (slave.fetish === Fetish.BUTTSLUT) {
						wardrobeTastes.push({text: `并且除了廉价的脚链外什么也没穿，因为 ${he} 喜欢在不放任何东西在阴茎和 ${his} 臀部之间的情况下吸引眼球。`, clothes: "slutty jewelry"});
						wardrobeTastes.push({text: `并且除了围裙外什么也没穿，因为 ${he} 喜欢在不放任何东西在阴茎和 ${his} 臀部之间的情况下吸引眼球。`, clothes: "an apron"});
					} else if (slave.fetish === Fetish.PREGNANCY) {
						wardrobeTastes.push({text: `并穿着一条短款女仆裙，因为${he}想同时看起来像个母亲和一个可被侵犯的对象。`, clothes: "a slutty maid outfit"});
						if (isItemAccessible.entry("a maternity dress") === true && canGetPregnant(slave, !fertKnown(slave))) {
							wardrobeTastes.push({text: `并穿着孕妇装，希望有人能把衣服中间撑起来。`, clothes: "a maternity dress"});
						}
					} else if (slave.fetish === Fetish.BOOBS) {
						wardrobeTastes.push({text: `并穿着啦啦队服装，因为${he}喜欢它在${his}移动时紧紧包裹住${he}的胸部。`, clothes: "a cheerleader outfit"});
						if (isItemAccessible.entry("a monokini") === true) {
							wardrobeTastes.push({text: `并穿上一套单件泳衣，因为${he}喜欢它让${his}的乳房完全裸露。`, clothes: "a monokini"});
						}
						if (isItemAccessible.entry("kitty lingerie") === true) {
							wardrobeTastes.push({text: `并选择了一套让${his}乳沟公开展露的内衣。`, clothes: "kitty lingerie"});
						}
						if (isItemAccessible.entry("pasties") === true) {
							wardrobeTastes.push({text: `并只穿着一对乳贴，以吸引目光直指 ${his} 的乳头。`, clothes: "pasties"});
						}
						if (isItemAccessible.entry("a bra") === true) {
							wardrobeTastes.push({text: `并只穿着一件胸罩，希望这古怪的打扮能把目光吸引到${his}的胸部。`, clothes: "a bra"});
						}
						wardrobeTastes.push({text: `只穿了一条内裤，让${his}的胸部自由晃动。`, clothes: "panties"});
					}
				} else {
					if (slave.fetish === Fetish.SUBMISSIVE) {
						wardrobeTastes.push({text: `并奇怪地选择了束缚感强的乳胶。`, clothes: "restrictive latex"});
						wardrobeTastes.push({text: `并奇怪地选择了紧缚绳。`, clothes: "shibari ropes"});
					} else if (slave.fetish === Fetish.DOM) {
						if (isItemAccessible.entry("nice business attire") === true) {
							wardrobeTastes.push({text: `并穿上帅气的西装；${he}似乎对此很欣赏${himself}。`, clothes: "nice business attire"});
						}
						if (isItemAccessible.entry("a latex catsuit") === true) {
							wardrobeTastes.push({text: `并穿着一件全身乳胶紧身衣；${he}穿上它时，${his}脸上有种奇怪的神情。`, clothes: "a latex catsuit"});
						}
						wardrobeTastes.push({text: `并穿着鳞甲比基尼；${he}不停向${himself}展示肌肉、装狠。`, clothes: "a scalemail bikini"});
					} else if (slave.fetish === Fetish.MASOCHIST) {
						wardrobeTastes.push({text: `并奇怪地选择了一些痛苦且限制性极强的束缚装备。`, clothes: "uncomfortable straps"});
						if (isItemAccessible.entry("chains") === true) {
							wardrobeTastes.push({text: `还奇怪地选择了勒得生疼的紧身锁链。`, clothes: "chains"});
						}
					} else if (slave.fetish === Fetish.SADIST) {
						if (isItemAccessible.entry("a slave gown") === true) {
							wardrobeTastes.push({text: `不知为何穿着一件优雅的长裙。`, clothes: "a slave gown"});
						}
						wardrobeTastes.push({text: `并且穿着鳞甲比基尼；奇怪的选择。`, clothes: "a scalemail bikini"});
					} else if (slave.fetish === Fetish.CUMSLUT) {
						wardrobeTastes.push({text: `穿着剪短的牛仔裤和T恤；${he}忍不住舔着${his}嘴唇。`, clothes: "cutoffs and a t-shirt"});
					} else if (slave.fetish === Fetish.HUMILIATION) {
						wardrobeTastes.push({text: `并奇怪地选择在${his}私处套上带环的皮带。`, clothes: "uncomfortable straps"});
					} else if (slave.fetish === Fetish.BUTTSLUT) {
						wardrobeTastes.push({text: `并只穿着一些 slutty 的手镯，一个奇怪的选择；${his} 的臀部完全暴露。`, clothes: "slutty jewelry"});
						wardrobeTastes.push({text: `除了围裙什么都没穿，奇怪的选择；${his}的屁股完全暴露在外。`, clothes: "an apron"});
					} else if (slave.fetish === Fetish.PREGNANCY) {
						wardrobeTastes.push({text: `并穿着短款女仆装；你经常注意到${him}在观察${his}的肚子。`, clothes: "a slutty maid outfit"});
						if (isItemAccessible.entry("a maternity dress") === true && canGetPregnant(slave, !fertKnown(slave))) {
							wardrobeTastes.push({text: `并穿着孕妇裙，尽管${he}并没有怀孕。`, clothes: "a maternity dress"});
						}
					} else if (slave.fetish === Fetish.BOOBS) {
						wardrobeTastes.push({text: `并穿上一套啦啦队服装；${he}似乎喜欢在这件衣服里晃动${his}的乳房。`, clothes: "a cheerleader outfit"});
						if (isItemAccessible.entry("a monokini") === true) {
							wardrobeTastes.push({text: `并且奇怪地决定穿一件单件泳衣，这让 ${his} 的乳房完全裸露。`, clothes: "a monokini"});
						}
						if (isItemAccessible.entry("kitty lingerie") === true) {
							wardrobeTastes.push({text: `并奇怪地选择了一套胸罩上有乳沟镂空的内衣。`, clothes: "kitty lingerie"});
						}
						if (isItemAccessible.entry("pasties") === true) {
							wardrobeTastes.push({text: `却出人意料地只选择了一对贴在${his}乳头上的胸贴，以及一条覆盖在${his}私处上的布料。`, clothes: "pasties"});
						}
						if (isItemAccessible.entry("a bra") === true) {
							wardrobeTastes.push({text: `而且奇怪的是，只选了一件胸罩。`, clothes: "a bra"});
						}
						wardrobeTastes.push({text: `并只穿着一条内裤；${he}似乎享受着${his}的乳房自由晃动的方式。`, clothes: "panties"});
					}
				}

				/* energy */
				if (slave.energy > 95) {
					wardrobeTastes.push({text: `但选择裸体，因为作为一个性欲旺盛的 ${he}，无论如何都能得到足够的关注，而衣服只是不必要的阻碍。`, clothes: "no clothing"});
				} else if (slave.energy > 60) {
					wardrobeTastes.push({text: `并穿上一些大胆的内衣来吸引对${himself}的注意。`, clothes: "attractive lingerie"});
					wardrobeTastes.push({text: `并赤裸上身以吸引人们对${himself}的注意。`, clothes: "panties"});
					if (isItemAccessible.entry("kitty lingerie") === true) {
						wardrobeTastes.push({text: `并穿上一些装饰性内衣来吸引对${himself}的注意。`, clothes: "kitty lingerie"});
					}
				}

				/* pregnancy */
				if (slave.belly >= 5000) {
					wardrobeTastes.push({text: `穿着漂亮的内衣展示 ${his} 的商品，同时给 ${his} 突出的肚子留出足够空间自由垂着。`, clothes: "attractive lingerie"});
					wardrobeTastes.push({text: `只穿着内裤。${He} 很欣赏这种在这么大的肚子挡着时也容易穿上的东西。`, clothes: "panties"});
					if (isItemAccessible.entry("kitty lingerie") === true) {
						wardrobeTastes.push({text: `穿着可爱的内衣展示 ${his} 的商品，同时给 ${his} 突出的肚子留出足够空间自由垂着。`, clothes: "kitty lingerie"});
					}
					if (isItemAccessible.entry("a Santa dress") === true) {
						wardrobeTastes.push({text: `并选择了一条既拿${his}圆润身材开玩笑、又依然显得性感的裙子。`, clothes: "a Santa dress"});
					}
					if (isItemAccessible.entry("attractive lingerie for a pregnant woman") === true && slave.energy > 70) {
						wardrobeTastes.push({text: `并穿着漂亮的内衣来展示${his}的商品，同时突显${his}怀孕的身形，又给其留出充足空间自由垂坠。`, clothes: "attractive lingerie for a pregnant woman"});
					} else if (isItemAccessible.entry("a maternity dress") === true) {
						wardrobeTastes.push({text: `身穿一件宽松保守的连衣裙，给${his}的肚子留足了撑开的空间。`, clothes: "a maternity dress"});
					}
					wardrobeTastes.push({text: `并穿着吊带内衣，看起来既有趣又容易被操，同时给${his}突出的腹部留出足够的空间自由下垂。`, clothes: "a string bikini"});
				} else {
					wardrobeTastes.push({text: `穿着细带内衣来展现${his}身材。`, clothes: "a string bikini"});
				}

				if (slave.nationality === "Canadian") {
					if (isItemAccessible.entry("a mounty outfit") === true) {
						wardrobeTastes.push({text: `并且挑选了一套让 ${him} 莫名感到怀旧的服装。`, clothes: "a mounty outfit"});
					}
				} else if (slave.nationality === "Japanese") {
					if (isItemAccessible.entry("a kimono") === true) {
						wardrobeTastes.push({text: `并且挑选了一套让 ${him} 莫名感到怀旧的服装。`, clothes: "a kimono"});
					}
				} else if (slave.nationality === "Korean") {
					if (isItemAccessible.entry("a hanbok") === true) {
						wardrobeTastes.push({text: `并且挑选了一套让 ${him} 莫名感到怀旧的服装。`, clothes: "a hanbok"});
					}
				} else if (slave.nationality === "Mongolian") {
					if (isItemAccessible.entry("a biyelgee costume") === true) {
						wardrobeTastes.push({text: `并且挑选了一套让 ${him} 莫名感到怀旧的服装。`, clothes: "a biyelgee costume"});
					}
				}
			}
			/* Separated in three categories in case you want to, say, increase the probability of choosing wardrobeAssignment to look more professional*/
			/* clothing = clothing.concat(wardrobeAssignment, wardrobeFS, wardrobeTastes); better version should the above never amount to anything*/
			if (wardrobeAssignment.length > 0) {
				for (let i = 0; i < wardrobeAssignment.length; i++) {
					clothing.push(wardrobeAssignment[i]);
				}
			}
			if (wardrobeFS.length > 0) {
				for (let i = 0; i < wardrobeFS.length; i++) {
					clothing.push(wardrobeFS[i]);
				}
			}
			if (wardrobeTastes.length > 0) {
				for (let i = 0; i < wardrobeTastes.length; i++) {
					clothing.push(wardrobeTastes[i]);
				}
			}
			if (V.arcologies[0].FSChattelReligionist > 0) {
				// Chattel religionism is currently the only FS with a hard advancement link to clothing. Accepting slaves should never voluntarily select an outfit that won't help.
				clothing.deleteWith(c => !ChattelReligionistClothingPass(c.clothes));
				if (clothing.length < 1) {
					if (V.arcologies[0].FSChattelReligionistLaw2 === 1) {
						clothing.push({text: `but chooses to stay nude to promote Holy Nudism.`, clothes: "no clothing"});
					} else {
						clothing.push({text: `and wears a chattel habit to conform to your arcology's culture.`, clothes: "a chattel habit"});
					}
				}
			}
			selection = jsEither(clothing);
		}

		return selection;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {{text:string, shoes:FC.WithNone<FC.Shoes>}}
	 */
	function todaysShoes(slave) {
		/** @type {{text:string, shoes:FC.WithNone<FC.Shoes>}[]} */
		const shoes = [];

		if (slave.fetish === Fetish.MINDBROKEN) {
			if (hasBothLegs(slave) && slave.heels === 1) {
				shoes.push({text: `${He} finds ${he} can inexplicably walk if ${he} wears heels; a daily lesson for ${him}, as ${he} forgets shortly after leaving.`, shoes: jsEither(["boots", "extreme heels", "heels"])});
			}
			if (V.arcologies[0].FSIntellectualDependencyLawBeauty === 1 || V.arcologies[0].FSStatuesqueGlorification > 0) {
				shoes.push({text: `A fleeting thought of heels crosses ${his} mind, so ${he} grabs the nearest pair.`, shoes: jsEither(["extreme heels", "heels", "pumps"])});
			}
			shoes.push({text: `${He} vaguely remembers putting things on ${his} feet, so ${he} does.`, shoes: jsEither(["boots", "extreme heels", "flats", "heels", "pumps"])});
			shoes.push({text: `${He} 赤脚进入，也将赤脚离开。`, shoes: "none"});
		} else if (slave.devotion <= 20) {
			if (slave.heels === 0) {
				shoes.push({text: `${He} 还穿上了舒适的平底鞋。`, shoes: "flats"});
			} else {
				shoes.push({text: `${He} angrily wears the heels ${he} needs to walk.`, shoes: "heels"});
			}
		} else {
			if (V.arcologies[0].FSStatuesqueGlorification > 0) {
				shoes.push({text: `${He} wears heels to boost ${his} height further.`, shoes: jsEither(["heels"])});
			} else if (slave.fetishKnown === 1 && slave.fetish === Fetish.DOM) {
				shoes.push({text: `${He} 穿上靴子，好显得像个像样的支配者。`, shoes: "boots"});
			} else if (slave.fetishKnown === 1 && slave.fetish === Fetish.SADIST) {
				shoes.push({text: `${He} wears boots, since ${he} thinks they make ${him} look dangerous.`, shoes: "boots"});
			} else if (slave.fetishKnown === 1 && slave.fetish === Fetish.MASOCHIST) {
				shoes.push({text: `${He} wears painfully tall heels, since ${he} 享受每走一步带来的阵阵疼痛。`, shoes: "extreme heels"});
			} else if (slave.heels === 1) {
				shoes.push({text: `${He} wears the heels ${he} needs to walk.`, shoes: "heels"});
			} else if (slave.actualAge < 13) {
				if (V.arcologies[0].FSIntellectualDependencyLawBeauty === 1) {
					shoes.push({text: `${He} wants to be a bimbo too so ${he} 选择了一双合适的高跟鞋。`, shoes: "heels"});
				} else {
					shoes.push({text: `${He} 俏皮地穿上高跟鞋，想和其他女孩一样。`, shoes: "heels"});
				}
				if (slave.bellyPreg >= 1500) {
					shoes.push({text: `${His} feet are a little sensitive, so ${he} decides to not wear shoes.`, shoes: "none"});
				}
				shoes.push({text: `${He} puts on boots so ${he} can stomp around.`, shoes: "boots"});
				shoes.push({text: `${He} 穿平底鞋，因为舒适又容易穿脱。`, shoes: "flats"});
				shoes.push({text: `光脚很有趣，所以不穿鞋 ${him}.`, shoes: "none"});
			} else if (V.arcologies[0].FSIntellectualDependencyLawBeauty === 1) {
				shoes.push({text: `${He} 像合格的花瓶一样穿上一双高跟鞋。`, shoes: "heels"});
			} else {
				if (slave.fetishKnown === 1 && slave.fetish === Fetish.PREGNANCY && slave.bellyPreg >= 500) {
					shoes.push({text: `${He} goes barefoot to complement ${his} pregnancy.`, shoes: "none"});
				} else if (slave.fetishKnown === 1 && slave.fetish === Fetish.NONE) {
					shoes.push({text: `${He} wears comfortable flats, since ${he} 没有展示自己的癖好。`, shoes: "flats"});
				}
				shoes.push({text: `${He} wears heels to strut ${his} stuff.`, shoes: "heels"});
				shoes.push({text: `${He} 穿着舒适的平底鞋，轻松自在。`, shoes: "flats"});
				shoes.push({text: `${He} goes barefoot to show off ${his} toes.`, shoes: "none"});
			}
		}
		return jsEither(shoes);
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {{text:string, collar:FC.Collar}}
	 */
	function todaysCollar(slave) {
		/** @type {Array<{text: string, collar: FC.Collar}>} */
		const neck = [];

		if (slave.fetish === Fetish.MINDBROKEN) {
			//
		} else if (slave.devotion <= 20) {
			//
		} else {
			if (V.arcologies[0].FSRepopulationFocus > 0 && slave.pregKnown === 1) {
				neck.push({text: `dons a digital display around ${his} neck that shows off ${his} 怀孕以支持你的人口繁衍工作,`, collar: "preg biometrics"});
			} else {
				if (V.arcologies[0].FSEgyptianRevivalist > 0) {
					neck.push({text: `戴上wesekh宽领项链，配合你对古埃及的做派,`, collar: "ancient Egyptian"});
				}
				if (slave.fetish === Fetish.MASOCHIST) {
					neck.push({text: `dons a tight steel collar around ${his} neck,`, collar: "tight steel"});
					neck.push({text: `dons a painful leather collar,`, collar: "uncomfortable leather"});
					neck.push({text: `dons a painfully tight neck corset,`, collar: "neck corset"});
				} else if (slave.fetish === Fetish.PREGNANCY && (canGetPregnant(slave, true, true) || slave.pregKnown === 1)) {
					neck.push({text: `戴上数字显示器，显示关于一切的信息 ${his} womb,`, collar: "preg biometrics"});
				} else if (slave.fetish === Fetish.BOOBS && slave.boobs >= 1000) {
					neck.push({text: `戴上牛铃，好让人注意到 ${his} luscious udders,`, collar: "leather with cowbell"});
				}
				else if (slave.fetish === Fetish.HUMILIATION) {
					neck.push({text: `dons a dog collar around ${his} 脖子上，牵引绳就系在上面，希望你能带 ${him} on walks through the Archology`, collar: "dog collar and a leash"});
				}
				else if (slave.fetish === Fetish.SUBMISSIVE) {
					neck.push({text: `dons a dog collar around ${his} 脖子上，提醒所有人你是主人、她是你的宠物`, collar: "dog collar"});
				}
				neck.push({text: `decides ${his} neck needs no accenting,`, collar: "none"});
				neck.push({text: `dons some pretty jewelry,`, collar: "pretty jewelry"});
				neck.push({text: `dons a lovely gold collar,`, collar: "heavy gold"});
				neck.push({text: `dons a simple silk ribbon around ${his} neck,`, collar: "silk ribbon"});
				neck.push({text: `dons a dog collar around ${his} 脖子上，希望整周都能被后入式操,`, collar: "dog collar"});
			}
		}
		return jsEither(neck);
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {{text:string, bellyAccessory:FC.BellyAccessory}}
	 */
	function todaysCorset(slave) {
		/** @type {Array<{text: string, bellyAccessory: FC.BellyAccessory}>} */
		const belly = [];
		/** @type {FC.BellyAccessory[]} */
		const empathyBellies = [];
		for (const [key, object] of App.Data.bellyAccessory) {
			if (object.hasOwnProperty("empathyBelly")) {
				empathyBellies.push(key);
			}
		}

		if (slave.fetish === Fetish.MINDBROKEN) {
			if (V.arcologies[0].FSRepopulationFocus > 0 && slave.belly < 1500) {
				if (slave.weight > 130) {
					belly.push({text: `${He} notices the fake bellies; since every girl ${he} 见过的人都有着圆滚滚的腰腹，这再自然不过 ${he} is compelled to wear one. ${He} struggles to fit it around ${his} 巨大的肚子，只有在另一个奴隶把它拿走时才会停下 ${him} so ${he} 继续前进，不再用……挡住衣柜 ${his} fat ass.`, bellyAccessory: "none"});
				} else {
					belly.push({text: `${He} notices the fake bellies; since every girl ${he} 见过的人都有着圆滚滚的腰腹，这再自然不过 ${he} is compelled to wear one.`, bellyAccessory: jsEither(empathyBellies)});
				}
			} else {
				belly.push({text: "", bellyAccessory: slave.bellyAccessory}); /* compatibility for no output, will likely get deprecated in the future as content is added*/
			}
		} else if (slave.devotion <= 20) {
			if (slave.belly > 10000 && (slave.pregAdaptation * 800 <= slave.belly) && slave.bellyAccessory !== "a support band") {
				belly.push({text: `slips a pregnancy support band around ${his} 中间部分，以帮助缓解一些不适,`, bellyAccessory: "a support band"});
			} else if (slave.belly < 8000 && slave.bellyAccessory === "a support band") {
				belly.push({text: `removes ${his} support band since ${he} no longer needs it,`, bellyAccessory: "none"});
			}
		} else {
			if (V.arcologies[0].FSRepopulationFocus > 0 && slave.belly < 1500 && slave.sexualFlaw !== SexualFlaw.BREEDER) {
				if (slave.weight > 130) {
					belly.push({text: `费劲地套上假孕肚 ${his} gut before giving up and hoping ${he} can pass as fecund,`, bellyAccessory: "none"});
				} else {
					belly.push({text: `绑上假孕肚，好和其他怀孕的女孩融为一体,`, bellyAccessory: jsEither(["a small empathy belly", "a medium empathy belly", "a large empathy belly"])});
				}
			} else if (slave.belly < 1500 && slave.fetish === Fetish.PREGNANCY && isItemAccessible.entry("a small empathy belly", "bellyAccessory") && slave.sexualFlaw !== SexualFlaw.BREEDER && slave.weight <= 130) {
				if (slave.fetishStrength <= 30) {
					belly.push({text: `straps on a 1st trimester belly to sate ${his} curiosity,`, bellyAccessory: "a small empathy belly"});
					belly.push({text: `straps on a 2nd trimester belly to sate ${his} curiosity,`, bellyAccessory: "a medium empathy belly"});
					belly.push({text: `straps on a 3rd trimester belly to sate ${his} curiosity,`, bellyAccessory: "a large empathy belly"});
				} else if (slave.fetishStrength <= 95) {
					belly.push({text: `straps on a 3rd trimester belly to satisfy ${his} pregnancy fetish,`, bellyAccessory: "a large empathy belly"});
				} else if (slave.fetishStrength > 95) {
					belly.push({text: `straps on the largest belly ${he} can find to satisfy ${his} pregnancy fetish,`, bellyAccessory: "a huge empathy belly"});
				}
			} else if (slave.belly > 10000 && (slave.pregAdaptation * 1200 <= slave.belly) && slave.bellyAccessory !== "a support band") {
				belly.push({text: `slips a pregnancy support band around ${his} middle to better handle ${his} fecund mound,`, bellyAccessory: "a support band"});
			} else if (empathyBellies.includes(slave.bellyAccessory) && slave.fetish !== Fetish.PREGNANCY) {
				belly.push({text: `removes ${his} fake belly, since ${he} dislikes it,`, bellyAccessory: "none"});
			} else if (empathyBellies.includes(slave.bellyAccessory) && slave.sexualFlaw === SexualFlaw.BREEDER) {
				belly.push({text: `pulls ${his} fake belly off, disgusted by it,`, bellyAccessory: "none"});
			} else if (slave.belly < 8000 && slave.bellyAccessory === "a support band") {
				belly.push({
					text: `removes ${his} support band since ${he} no longer needs it,`, bellyAccessory: "none"
				});
			} else {
				belly.push({text: "", bellyAccessory: slave.bellyAccessory}); /* compatibility for no output, will likely get deprecated in the future as content is added*/
			}
		}
		return jsEither(belly);
	}
};
