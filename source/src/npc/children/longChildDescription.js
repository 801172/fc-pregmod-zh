/**
 * Displays a detailed description of the child
 * @param {FC.SlaveState} child
 * @param {object} root0
 * @param {number} [root0.market]
 * @param {number} [root0.eventDescription]
 * @returns {string}
 */
App.Facilities.Nursery.LongChildDescription = function(child, {market = 0, eventDescription = 0} = {}) {
	// MARK: Declarations
	const arcology = V.arcologies[0];
	const PC = V.PC;
	const desc = child.actualAge < 13 ? `child` : `teen`; // TODO:
	const father = child.father === SID.PC ? PC : getSlave(child.father);
	const mother = child.mother === SID.PC ? PC : getSlave(child.mother);

	let r = ``;

	const {
		he, him, his, hers, himself, boy, He, His, girl
	} = getPronouns(child);

	const skintype = (child.race === "catgirl") ? "skin" : "fur";
	const freckled = (child.race === "catgirl") ? "freckled" : "spotted";

	// helper functions
	function accent(child) {
		let r = ``;
		let accent;
		let nationality;

		switch (child.nationality) {
			case "a Cook Islander":
				nationality = `Cook Islander`;
				break;
			case "a Liechtensteiner":
				nationality = `Liechtensteiner`;
				break;
			case "a New Zealander":
				nationality = `New Zealander`;
				break;
			case "a Solomon Islander":
				nationality = `Solomon Islander`;
				break;
			default:
				nationality = child.nationality;
				break;
		}

		if (child.accent !== 0) {
			if (child.accent === 1) {
				accent = either("a beautiful", "a distinctive", "an intriguing", "a light", "a lovely", "a mild", "a pleasant", "a rich", "a slight", "a smooth");
				r += `${He} speaks ${V.language} in ${accent} ${nationality} accent${child.rules.speech === "accent elimination" ? `, which the rules encourage ${him} to suppress` : ``}. `;
			} else if (child.accent === 2) {
				accent = either("a broad", "a harsh", "a heavy", "an intense", "a marked", "a noticeable", "a rough", "a significant", "a stressed", "a strong", "a thick");
				r += `${He}用${accent} ${nationality}的口音说${V.language}，这种口音可能很难理解${child.rules.speech === "accent elimination" ? `, and the rules encourage ${him} 努力压抑它` : ``}. `;
			} else {
				r += `${He}很少说${V.language}，但能听懂足够的内容来接受命令。 `;
			}
		}

		return r;
	}

	function accessories() {
		function buttplug(child) {
			let r = ``;

			if (V.showClothing && !market) {
				switch (child.clothes) {
					case "a slave gown":
						if (child.chastityAnus) {
							r += `${His}漂亮的长裙下隐藏着${his}的肛门贞洁装置。 `;
						} else {
							r += `尽管 ${his} 的礼服非常漂亮，${his} 的肛门却在下面裸露着。 `;
						}
						break;
					case "a ball gown":
						if (child.chastityAnus) {
							r += `${His} 穿着华丽的丝绸舞裙，遮住了 ${his} 肛门贞洁装置。`;
						} else {
							r += `尽管 ${his} 的丝绸舞会礼服华丽无比，但 ${his} 的屁眼在下面却是光着的。 `;
						}
						break;
					case "a mini dress":
						r += `如果${he}稍微弯下腰，${his}短裙的下摆就会往上滑，露出${his} `;
						if (child.chastityAnus) {
							r += `下面穿着肛门贞洁器具。 `;
						} else {
							if (child.anus > 1) {
								r += `lewd butthole. `;
							} else {
								r += `tight anus. `;
							}
						}
						break;
					case "a schoolgirl outfit":
						r += `裙子太短，以至于它 `;
						if (child.chastityAnus) {
							r += `展示了 ${his} 的肛门贞洁装置。 `;
						} else {
							r += `甚至不需要抬起来就可以强奸${his}的女学生臀部。 `;
						}
						break;
					case "a tank-top":
					case "a tube top":
					case "a t-shirt":
					case "an oversized t-shirt":
						break;
					default:
						if (child.anus > 2) {
							if (child.chastityAnus) {
								r += `${His} 光滑的臀部和 ${his} 肛门贞洁装置从后面看非常显眼。`;
							} else {
								r += `由于${his}的臀部裸露，从后方可以清楚地看到${his}巨大的肛门。`;
							}
						} else if (child.anus > 1) {
							if (child.chastityAnus) {
								r += `${His} 光滑的臀部和 ${his} 肛门贞洁装置从后面看非常显眼。`;
							} else {
								r += `在 ${his} 屁股裸露的情况下，从后方可以看到 ${his} 松弛的肛门。 `;
							}
						} else {
							if (child.chastityAnus) {
								r += `${His} 的裸露臀部和 ${his} 的肛门贞洁配件可见。 `;
							} else {
								r += `在 ${his} 屁股裸露的情况下，偶尔会瞥见 ${his} 的肛门。 `;
							}
						}
						break;
				}
			}

			switch (child.buttplug) {
				case "plug":
					r += `它由标准的 `;
					if (child.anus > 2) {
						r += `臀部插头，几乎要掉出来了。 `;
					} else {
						r += `buttplug. `;
					}

					if (child.buttplugAttachment === "tail") {
						r += `一根尾巴从肛塞后端伸出，从${his}身后垂下来。`;
					} else if (child.buttplugAttachment === "fox tail") {
						r += `一条毛茸茸的${child.hColor}尾巴，尖端为白色，从肛塞后部伸出，垂在${his}身后。`;
					} else if (child.buttplugAttachment === "cow tail") {
						r += `一条细长、带斑点的尾巴从塞子的后端伸出，尾尖有一撮可爱的毛簇，从 ${his} 的身后垂下。 `;
					} else if (child.buttplugAttachment === "cat tail") {
						r += `一条尾巴从塞子后部伸出，从${his}臀后向上翘起。 `;
					}
					break;
				case "long plug":
					r += `它被一根标准尺寸、过长的 `;
					if (child.anus > 2) {
						r += `肛塞，即将从 ${his} 的后部滑出。 `;
					} else {
						r += `buttplug. `;
					}
					r += `这会使 ${his} 的腹部明显隆起。 `;

					if (child.buttplugAttachment === "tail") {
						r += `一根尾巴从肛塞后端伸出，从${his}身后垂下来。`;
					} else if (child.buttplugAttachment === "fox tail") {
						r += `一条毛茸茸的${child.hColor}尾巴，尖端为白色，从肛塞后部伸出，垂在${his}身后。`;
					} else if (child.buttplugAttachment === "cow tail") {
						r += `一条细长、带斑点的尾巴从塞子的后端伸出，尾尖有一撮可爱的毛簇，从 ${his} 的身后垂下。 `;
					} else if (child.buttplugAttachment === "cat tail") {
						r += `一条尾巴从塞子后部伸出，从${his}臀后向上翘起。 `;
					}
					break;
				case "large plug":
					r += `It's `;
					if (child.anus < 2) {
						r += `agonizingly stretched `;
					} else if (child.anus < 3) {
						r += `uncomfortably stretched `;
					} else {
						r += `comfortably stretched `;
					}
					r += `by a large buttplug. `;

					if (child.buttplugAttachment === "tail") {
						r += `${He} 随着 ${his} 臀部的每一次挪动，左右摆动着尾巴。 `;
					} else if (child.buttplugAttachment === "fox tail") {
						r += `${He} 随着${his}臀部的每一次挪动，左右摆动着${child.hColor}毛茸茸的尾巴。`;
					} else if (child.buttplugAttachment === "cow tail") {
						r += `${He} 随着${his}臀部的每一次挪动，左右甩动着带斑点的尾巴。 `;
					} else if (child.buttplugAttachment === "cat tail") {
						r += `${He}每移动一次${his}的臀部，尾巴就左右甩动。`;
					}
					break;
				case "long, large plug":
					r += `It's `;
					if (child.anus < 2) {
						r += `agonizingly stretched `;
					} else if (child.anus < 3) {
						r += `uncomfortably stretched `;
					} else {
						r += `comfortably stretched `;
					}
					r += `被一个又大又长的肛塞。它在${his}的腹部造成明显的隆起。`;

					if (child.buttplugAttachment === "tail") {
						r += `${He} 随着 ${his} 臀部的每一次挪动，左右摆动着尾巴。 `;
					} else if (child.buttplugAttachment === "fox tail") {
						r += `${He} 随着${his}臀部的每一次挪动，左右摆动着${child.hColor}毛茸茸的尾巴。`;
					} else if (child.buttplugAttachment === "cow tail") {
						r += `${He} 随着${his}臀部的每一次挪动，左右甩动着带斑点的尾巴。 `;
					} else if (child.buttplugAttachment === "cat tail") {
						r += `${He}每移动一次${his}的臀部，尾巴就左右甩动。`;
					}
					break;
				case "huge plug":
					if (child.anus < 4) {
						r += `一个巨大的塞子将它痛苦地撑开，以至于${his}的肛门可能被永久地撑成一个豁口。`;
						if (child.fetish === "masochist" && child.fetishKnown && child.fetishStrength > 60) {
							r += `${He} 经常因为疼痛而流泪，这种疼痛如此尖锐，常常让 ${him} 不由自主地达到高潮。 `;
						} else {
							r += `${He}大部分时间都在啜泣，为肛门的疼痛、为${his}的洞被毁掉而恐惧。 `;
						}
					} else {
						r += `它荒谬的开口被一个巨大的肛塞舒适地填满。 `;
					}

					if (child.buttplugAttachment === "tail") {
						r += `${He} 随着 ${his} 臀部的每一次小心翼翼的动作，前后摆动着尾巴。 `;
					} else if (child.buttplugAttachment === "fox tail") {
						r += `${He} 随着${his}臀部的每一次谨慎移动，来回摇摆着${child.hColor}毛茸茸的尾巴。`;
					} else if (child.buttplugAttachment === "cow tail") {
						r += `${He} 随着${his}臀部的每一次小心翼翼的动作，来回摆动着带斑点的尾巴。 `;
					} else if (child.buttplugAttachment === "cat tail") {
						r += `${He}的尾巴随着${his}臀部每一次小心翼翼的移动来回晃动。 `;
					}
					break;
				case "long, huge plug":
					if (child.anus < 4) {
						r += `它被一个巨大的塞子痛苦地拉伸，导致${his}的腹部隆起，并可能将${his}的肛门拉成一个永久的豁口。`;
						if (child.fetish === "masochist" && child.fetishKnown && child.fetishStrength > 60) {
							r += `${He} 经常因为疼痛而流泪，这种疼痛如此尖锐，常常让 ${him} 不由自主地达到高潮。 `;
						} else {
							r += `${He}大部分时间都在啜泣，为肛门的疼痛、为${his}的洞被毁掉而恐惧。 `;
						}
					} else {
						r += `它那荒谬的豁口被一个宽大且长的肛塞舒适地填满。它在${his}的腹部引起了明显的隆起。 `;
					}

					if (child.buttplugAttachment === "tail") {
						r += `${He} 随着 ${his} 臀部的每一次小心翼翼的动作，前后摆动着尾巴。 `;
					} else if (child.buttplugAttachment === "fox tail") {
						r += `${He} 随着${his}臀部的每一次谨慎移动，来回摇摆着${child.hColor}毛茸茸的尾巴。`;
					} else if (child.buttplugAttachment === "cow tail") {
						r += `${He} 随着${his}臀部的每一次小心翼翼的动作，来回摆动着带斑点的尾巴。 `;
					} else if (child.buttplugAttachment === "cat tail") {
						r += `${He}的尾巴随着${his}臀部每一次小心翼翼的移动来回晃动。 `;
					}
					break;
			}

			return r;
		}

		accessories.buttplug = buttplug;

		function dick(child) {
			let r = ``;

			if (child.chastityPenis) {
				r += `${His} 的阴茎被装在一个紧身的贞洁笼中，只要 ${he} 保持柔软，这个贞洁笼的设计就是舒适的。`;
				if (child.energy > 95) {
					r += `可怜的花痴看起来因此痛苦地受挫，一长串前液从笼子底部的孔中垂挂下来。`;
				}
				if (FutureSocieties.isActive('FSRestart', arcology)) {
					r += `这令社会精英阶层满意。`;
				}
			}

			return r;
		}

		accessories.dick = dick;

		function vaginal(child) {
			let r = ``;
			let held;

			if (child.chastityVagina) {
				held = `被贞操带固定住`;
			} else if (child.vaginalAccessory === "bullet vibrator" || child.vaginalAccessory === "smart bullet vibrator") {
				held = `被带子固定在原位`;
			} else {
				held = `由一条带子固定，${he}可以将其取下以进行阴道性交`;
			}

			switch (child.vaginalAccessory) {
				case "bullet vibrator":
				case "smart bullet vibrator":
					r += `一个子弹振动器被附着在 ${his} 的阴蒂上，${held}。 `;
					break;
				case "dildo":
					r += `${His} 阴道被一个 dildo ${held} 填满了。 `;
					break;
				case "long dildo":
					r += `${His} 的阴道被一根非常长的 dildo 填满 ${held}。它明显使 ${his} 的腹部隆起。`;
					break;
				case "large dildo":
					r += `${His} 的阴道是 ${child.vagina < 2 ? `painfully stretched` : child.vagina < 3 ? `uncomfortably filled` : `comfortably filled`} by a large dildo ${held}. `;
					break;
				case "long, large dildo":
					r += `${His} 的阴道是 ${child.vagina < 2 ? `painfully stretched` : child.vagina < 3 ? `uncomfortably filled` : `comfortably filled`}被一根非常长而且巨大的假阳具 ${held}。它明显在 ${his} 腹部顶出一个隆起。 `;
					break;
				case "huge dildo":
					if (child.vagina < 4) {
						r += `${His} 肉穴被巨大的 dildo 塞得满满当当。`;
						if (child.fetish === "masochist" && child.fetishKnown && child.fetishStrength > 60) {
							r += `${He} 因不适几乎无法动弹，但 ${he} 经常因痛苦而达到高潮。`;
						} else {
							r += `${He}因不适而几乎无法移动，而${he}有时会因${his}的阴道被永久拉伸而崩溃哭泣。 `;
						}
					} else {
						r += `${His} 的深邃阴道舒适地被一个巨大的 dildo 填满。 `;
					}
					if (child.chastityVagina) {
						r += `贞操带将其牢牢锁住。 `;
					}
					break;
				case "long, huge dildo":
					if (child.vagina < 4) {
						r += `${His}的阴道被一个极其宽大且长的 dildo 填满到极限，明显使 ${his}的腹部隆起。 `;
						if (child.fetish === "masochist" && child.fetishKnown && child.fetishStrength > 60) {
							r += `${He} 因不适几乎无法动弹，但 ${he} 经常因痛苦而达到高潮。`;
						} else {
							r += `${He}因不适而几乎无法移动，而${he}有时会因${his}的阴道被永久拉伸而崩溃哭泣。 `;
						}
					} else {
						r += `${His}的阴道宽敞舒适，被一个又宽又长的 dildo 填满，明显隆起${his}的腹部`;
					}
					if (child.chastityVagina) {
						r += `贞操带将其牢牢锁住。 `;
					}
					break;
				default:
					if (child.chastityVagina) {
						r += `${His} 的阴部被贞操带保护着${child.clothes !== "no clothing" ? `worn under ${his} clothing` : ``}. `;
					}
					break;
			}

			if (child.chastityVagina && FutureSocieties.isActive('FSRestart', arcology)) {
				r += `这令社会精英阶层满意。`;
			}

			return r;
		}

		accessories.vaginal = vaginal;
	}

	function anus(child) {
		let r = ``;
		let skinDesc;
		let analSkinDesc;
		let ass;
		let anus = child.analArea - child.anus;

		if (skinToneLevel(child.skin) < 13) {
			skinDesc = "pink";
		} else if (child.anusTat === "bleached") {
			skinDesc = child.skin;
		} else if (skinToneLevel(child.skin) > 19) {
			skinDesc = "dark";
		} else {
			skinDesc = "darker";
		}

		analSkinDesc = either("crinkled", "puckered", "puffy");

		if (child.anus === 0) {
			r += `${He} 是一个 <span class="lime">肛交处女；</span> ${his} 的肛门是新鲜且紧致的。 `;
		} else if (child.anus === 1) {
			ass = either("anal opening", "anus", "asshole", "butthole");
			r += `${His} ${ass} is ${either("nice and", "very")} tight, `;
			if (anus > 3) {
				r += `但它的周围环绕着一个巨大的椭圆形 ${analSkinDesc} ${skinDesc} 的皮肤，从 ${his} 的尾骨一直延伸到 ${child.vagina > -1 ? `bottom of ${his} pussy` : `base of ${his} cock`}. `;
			} else if (anus > 2) {
				r += `但它的周围被一个椭圆形的${analSkinDesc} ${skinDesc}皮肤所包围，占据了${his}整个${either("asscrack", "buttcrack")} ${ass}。`;
			} else if (anus > 1) {
				r += `但它周围有一大圈${analSkinDesc} ${skinDesc}皮肤。 `;
			} else if (anus > 0) {
				r += `and it's surrounded by a cute ${either("pucker", "ring", "rosebud")} ${ass} of ${skinDesc} 皮肤。 `;
			} else {
				r += `它周围${skinDesc}的皮肤被撑得平滑，因为最近才刚被破处。 `;
			}
		} else if (child.anus === 2) {
			ass = either("anal opening", "anus", "asshole", "asspussy", "butthole");
			r += `${His} ${ass}是${anus > 1 ? `only ` : ``}${either("relaxed", "loose", "accommodating")} ${ass}, `;
			if (anus > 2) {
				r += `但它的周围环绕着一个巨大的椭圆形 ${analSkinDesc} ${skinDesc} 的皮肤，从 ${his} 的尾骨一直延伸到 ${child.vagina > -1 ? `bottom of ${his} pussy` : `base of ${his} cock`}. `;
			} else if (anus > 1) {
				r += `但它的周围被一个椭圆形的${analSkinDesc} ${skinDesc}皮肤所包围，占据了${his}整个${either("asscrack", "buttcrack")} ${ass}。`;
			} else if (anus > 0) {
				r += `周围环绕着一大圈${analSkinDesc} ${skinDesc}的皮肤。 `;
			} else {
				r += `而它周围的 ${skinDesc} 皮肤被撑得光滑，表明它正逐渐习惯这种状态。 `;
			}
		} else if (child.anus === 3) {
			ass = either("anal opening", "anus", "asshole", "asspussy", "butthole");
			r += `${His} ${ass} is a ${either("lewd", "loose", "relaxed", "welcoming")} ${ass} slit, `;
			if (anus > 1) {
				r += `并被一个巨大的椭圆形的${analSkinDesc} ${skinDesc}皮肤包围，从${his}的尾骨一直延伸到${child.vagina > -1 ? `bottom of ${his} pussy` : `base of ${his} cock`}. `;
			} else if (anus > 0) {
				r += `并且它的周围被一个椭圆形的${analSkinDesc} ${skinDesc}皮肤所包围，占据了${his}整个${either("asscrack", "buttcrack")} ${ass}。`;
			} else {
				r += `，而 ${skinDesc} 周围的皮肤被拉得平滑，表明 ${he} 已经习惯拥有这样一个渴望阴茎的后肛门。 `;
			}
		} else {
			ass = either("anal opening", "anal slit", "anus", "asshole", "asspussy", "butthole");
			r += `${His} ${ass} is a ${either("loose", "open", "permanent", "relaxed")} ${ass} gape, `;
			if (anus > 0) {
				r += `并且它被一层巨大的椭圆形的${skinDesc}皮肤包围，从${his}的尾骨一直延伸到${child.vagina > -1 ? `bottom of ${his} pussy` : `base of ${his} cock`}. `;
			} else {
				r += `而它周围的 ${skinDesc} 皮肤被撑得光滑，表明 ${he} 最近才让 ${his} 的屁股被玩坏。 `;
			}
		}

		if (child.race !== "catgirl") {
			if (child.pubicHStyle === "bushy" || child.pubicHStyle === "very bushy") {
				if (child.physicalAge >= 13) {
					r += `由于 ${he} 保持自然，${he} 在 ${his} 屁股周围长有一些稀疏的 ${child.pubicHColor} 阴毛。`;
				}
			}
		}

		if (child.minorInjury === "sore ass") {
			r += `${His} 的屁眼最近被频繁使用，看起来有点酸痛。 `;
		}

		r += accessories.buttplug(child);

		if (V.showBodyMods) {
			r += piercings.anus(child);
			r += tats.anus(child);
		}

		if (child.skill.anal >= 100) {
			r += `${He} 是一个 <span class="skill"> 非常擅长肛交的妓女。</span> `;
		} else if (child.skill.anal > 60) {
			r += `${He} 是一个 <span class="skill"> 肛交方面的专家。</span> `;
		} else if (child.skill.anal > 30) {
			r += `${He} 是一个 <span class="skill"> 技艺娴熟的肛交妓女。</span> `;
		} else if (child.skill.anal > 10) {
			r += `${He} 对于肛交有 <span class="skill"> 基础知识。</span> `;
		} else {
			r += `${He}不擅长接受肛交。 `;
		}

		return r;
	}

	function butt(child) {
		let r = ``;

		if (V.showClothing && !market) {
			if (!V.surgeryDescription) {
				switch (child.clothes) {
					case "a schoolgirl outfit":
						r += `${His} skirt `;
						if (child.butt > 10) {
							r += `根本遮不住${his}硕大的屁股，只是搭在${his}的臀部上方，几乎让${his}的整个后面都露着。 `;
						} else if (child.butt > 6) {
							r += `根本遮不住${his}巨大的屁股，只是搭在${his}的臀部上方，几乎让${his}的整个后面都露着。 `;
						} else if (child.butt > 3) {
							r += `只遮住${his}大屁股的顶部，露出${his}底部的大部分 `;
						} else {
							r += `只遮住${his}屁股的上半部分，把${his}的下半部分留在外面 `;
						}
						r += `bare. `;
						break;
					case "a slave gown":
						r += `${His} slave gown `;
						if (child.butt > 10) {
							r += `被尽可能得体地剪裁，以适应${his}非人的 `;
						} else if (child.butt > 6) {
							r += `被尽可能得体地剪裁，以适应${his}巨大的 `;
						} else if (child.butt > 3) {
							r += `剪裁得体，衬托出${his}丰满的 `;
						} else {
							r += `优雅地贴合${his} `;
						}
						r += `buttocks. `;
						break;
					case "a ball gown":
						r += `${His} 华丽的丝绸舞会礼服披垂 `;
						if (child.butt > 10) {
							r += `尽可能得体地展现${his}的非人特质 `;
						} else if (child.butt > 6) {
							r += `尽可能得体地展现${his}的庞大身躯 `;
						} else if (child.butt > 3) {
							r += `around ${his} big `;
						} else {
							r += `around ${his} `;
						}
						r += `buttocks. `;
						break;
					case "a mini dress":
						r += `${His} 短得不像话的连衣裙 `;
						if (child.butt > 10) {
							r += `无法拉过${his}巨大的臀部，导致${his}的臀部完全暴露。 `;
						} else if (child.butt > 6) {
							r += `一直面临着滑到${his}巨大的臀部上方、让${his}完全暴露在外的风险。`;
						} else if (child.butt > 3) {
							r += `勉强遮住 ${his} 丰满臀部的一半。`;
						} else {
							r += `勉强遮住${his}的臀部。 `;
						}
						break;
					case "a tank-top":
					case "a tube top":
					case "an oversized t-shirt":
					case "a t-shirt":
						r += `${His} 的衣着让 ${his} `;
						if (child.butt > 10) {
							r += `猛犸般的臀部完全裸露。 `;
						} else if (child.butt > 6) {
							r += `巨大的屁股完全裸露着。 `;
						} else if (child.butt > 3) {
							r += `大屁股完全裸露。 `;
						} else {
							r += `ass completely bare. `;
						}
						break;
				}
			}
		}

		if (V.showBodyMods) {
			r += tats.stamp(child);
		}

		r += `${He}'s got a `;
		if (child.butt <= 1) {
			r += `flat and `;
			if (arcology.FSSlimnessEnthusiast > 20 && !FutureSocieties.isActive('FSHedonisticDecadence', arcology)) {
				r += `${either("attractive", "enticing", "fashionable")} `;
			} else {
				r += `${either("skinny", "slim", "taut")} `;
			}
			r += `臀部。 `;
		} else if (child.butt <= 2) {
			if (arcology.FSSlimnessEnthusiast > 20 && !FutureSocieties.isActive('FSHedonisticDecadence', arcology)) {
				r += `${either("fashionable", "sleek and attractive", "small and enticing")} `;
			} else {
				r += `${either("small, sleek", "small but rounded", "rounded, small")} `;
			}
			r += `rear end. `;
		} else if (child.butt <= 3) {
			r += `${either("big and healthy", "curved and plump", "healthy and plump")} derrière. `;
		} else if (child.butt <= 4) {
			r += `${either("big bubble", "curvy and enticing", "juicy and large")} 臀部。 `;
		} else if (child.butt <= 5) {
			r += `${either("huge", "juicy and huge", "massive and undeniable")} rear end. `;
		} else if (child.butt <= 6) {
			r += `${either("enormous", "truly massive")} posterior. `;
		} else if (child.butt <= 7) {
			r += `${either("gigantic", "titanic")} 臀部。 `;
		} else if (child.butt <= 10) {
			r += `${either("gigantic", "titanic")} 臀部。 `;
			if (!canWalk(child)) {
				r += ` 它太大了，${he} 走路时都会晃动——如果 ${he} 能走路的话。 `;
			} else {
				r += `它太大了，${he}走动时会晃动。`;
			}
		} else if (child.butt <= 14) {
			r += `${either("cushion-like", "hall-crowding")} 臀部。 `;
			if (!canWalk(child)) {
				r += ` 它太大了，${he} 走路时会不停地晃动——如果 ${he} 能走路的话。 `;
			} else {
				r += ` 它大得 ${he} 走路时会不停地晃动。`;
			}
		} else {
			r += `${either("bean bag sized", "room-crowding")} 臀部。 `;
			if (!canWalk(child)) {
				r += ` 它太巨大了，${he} 走路时会无休止地晃动——如果 ${he} 能走路的话。 `;
			} else {
				r += ` 它硕大无比，${he} 走路时会晃个不停。`;
			}
		}

		r += hips(child);

		if (V.showImplantEffects) {
			if (child.buttImplant === 1) {
				r += `${His}的臀部植入物让${his}的屁股无论${he}怎么动都显得格外挺翘。 `;
			} else if (child.buttImplant === 2) {
				r += `${His} 的大臀部植入物使 ${his} 的屁股无论 ${he} 摆什么姿势都曲线分明地翘出来。 `;
			} else if (child.buttImplant > 17) {
				r += `${He} 有着过大的 ${child.buttImplantType === "string" ? `engorged string` : `fillable butt`}植入物，而且完全显而易见。无论 ${his} 什么姿势，${his} 巨大的臀部都以其无法撼动的体积主宰着 ${his} 周围。 `;
			} else if (child.buttImplant > 12) {
				r += `${He} 有着过大的 ${child.buttImplantType === "string" ? `engorged string` : `fillable butt`}植入物，而且完全显而易见。无论 ${his} 什么姿势，${his} 的屁股看起来就像有人往 ${his} 臀瓣里塞了一对随时会爆的气象气球。 `;
			} else if (child.buttImplant > 7) {
				r += `${He} 有着过大的 ${child.buttImplantType === "string" ? `engorged string` : `fillable butt`} 植入物，而且完全显而易见。无论${his}摆出什么姿势，${his}的屁股看起来就像有人把两个过度充气的沙滩球塞进了${his}的臀肉里。 `;
			} else if (child.buttImplant > 2) {
				r += `${He} 有 ${child.buttImplantType === "string" ? `engorged string` : `fillable butt`} 植入物，而且效果一目了然。无论${his}摆出什么姿势，${his}的屁股都同样透着人造的诱惑力。 `;
			}
		}

		if (FutureSocieties.isActive('FSTransformationFetishist', arcology)) {
			if (child.buttImplant > 0) {
				r += `${His} 的臀部大约有 Math.floor((child.buttImplant/child.butt)*100)>>% 是植入物。`;
			}
		}
		if (arcology.FSTransformationFetishist > 20) {
			if (FutureSocieties.isActive('FSSlimnessEnthusiast', arcology)) {
				if (child.butt >= 3) {
					if (child.buttImplant / child.butt < .25) {
						r += `${His} 的屁股就其尺寸而言<span class="red">自然得令人作呕</span>。 `;
					} else {
						r += `${His} 的臀部 <span class="green">明显是植入体，</span> 正该如此。 `;
					}
				}
			} else {
				if (child.butt >= 6) {
					if (child.buttImplant / child.butt > .5) {
						r += `${His} 的屁股就其尺寸而言<span class="red">自然得令人作呕</span>。 `;
					} else {
						r += `${His} 的臀部 <span class="green">明显是植入体，</span> 正该如此。 `;
					}
				}
			}
		}

		if (arcology.FSGenderFundamentalistLawBeauty + arcology.FSGenderRadicalistLawBeauty > 0) {
			if (child.butt > 6 && FutureSocieties.isActive('FSAssetExpansionist', arcology)) {
				r += `对于时尚的女性理想来说，它太大了。 `;
			} else if (child.butt > 4 && FutureSocieties.isActive('FSAssetExpansionist', arcology)) {
				r += `对于流行的女性理想形象来说，这比预期的要大，但你的生态建筑喜欢大屁股，所以并不奇怪。 `;
			} else if (child.butt > 4) {
				r += `对于时尚的女性理想来说，它太大了。 `;
			} else if (child.butt < 3) {
				r += `对于时尚的女性理想来说，它太小了。 `;
			}
		} else if (arcology.FSSlimnessEnthusiastLaw && child.butt > 1) {
			r += `对于时尚的女性理想形象来说，它太大了。 `;
		} else if (arcology.FSHedonisticDecadenceLaw2 && child.butt < 5) {
			r += `对于时尚的女性理想来说，它太小了。 `;
		}

		if (child.physicalAge <= 3) {
			if (child.butt >= 8) {
				if (canWalk(child)) {
					r += `${His} 的臀部过于巨大，${him} 移动起来都很困难。 `;
					if (child.muscles > 95) {
						r += `然而，${he}体格如此健壮，${he}得费一番力气才能应付，用${his}条手臂支撑着对方。`;
					} else if (child.muscles > 30) {
						r += `${He} 几乎无法独自让 ${his} 站起来，通常走路时得把 ${his} 的手陷进 ${his} 的臀肉里帮忙承重。`;
					} else if (child.muscles > 5) {
						r += `${He}需要搀扶才能站到${his}双脚上，只要${he}能做到，就会尽量把${his}硕大的臀部搁到附近的任何表面上。 `;
					} else {
						r += `${He} 无法独自走到 ${his} 的脚边，宁愿坐在 ${his} 巨大的屁股上也不愿站起来。 `;
					}
				} else {
					r += `合起来几乎和 ${his} 的躯干一样大，使 ${him} 大约有半个臀部那么大。 `;
				}
			}
		}

		if (child.butt > 15) {
			if (V.buttAccessibility) {
				r += `对${him}来说幸运的是，这间顶层公寓经过改造，可适应日常生活，后方设有 `;
			} else {
				r += `${He}在你的顶层公寓里生活得很困难，因为这里并非为拥有臀部的${girl}设计的 `;
			}
			r += `比标准门道更宽。 `;
		}

		if (child.physicalAge <= 12) {
			if (child.butt >= 12) {
				if (canWalk(child)) {
					r += `${His} 的臀部过于巨大，${him} 移动起来都很困难。 `;
					if (child.muscles > 95) {
						r += `然而，${he}体格如此健壮，${he}得费一番力气才能应付，用${his}条手臂支撑着对方。`;
					} else if (child.muscles > 30) {
						r += `${He} 几乎无法独自让 ${his} 站起来，通常走路时得把 ${his} 的手陷进 ${his} 的臀肉里帮忙承重。`;
					} else if (child.muscles > 5) {
						r += `${He}需要搀扶才能站到${his}双脚上，只要${he}能做到，就会尽量把${his}硕大的臀部搁到附近的任何表面上。 `;
					} else {
						r += `${He} 无法独自走到 ${his} 的脚边，宁愿坐在 ${his} 巨大的屁股上也不愿站起来。 `;
					}
				} else {
					r += `合起来几乎和 ${his} 的躯干一样大，使 ${him} 大约有半个臀部那么大。 `;
				}
			}

			if (child.butt > 15) {
				if (V.buttAccessibility) {
					r += `对${him}来说幸运的是，这间顶层公寓经过改造，可适应日常生活，后方设有 `;
				} else {
					r += `${He}在你的顶层公寓里生活得很困难，因为这里并非为拥有臀部的${girl}设计的 `;
				}
				r += `比标准门道更宽。 `;
			}
		} else if (child.physicalAge > 12) {
			if (child.butt > 17) {
				if (canWalk(child)) {
					r += `${His} 的臀部过于巨大，${him} 移动起来都很困难。 `;
					if (child.muscles > 95) {
						r += `然而，${he}体格如此健壮，${he}得费一番力气才能应付，用${his}条手臂支撑着对方。`;
					} else if (child.muscles > 30) {
						r += `${He} 几乎无法独自让 ${his} 站起来，通常走路时得把 ${his} 的手陷进 ${his} 的臀肉里帮忙承重。`;
					} else if (child.muscles > 5) {
						r += `${He}需要搀扶才能站到${his}双脚上，只要${he}能做到，就会尽量把${his}硕大的臀部搁到附近的任何表面上。 `;
					} else {
						r += `${He} 无法独自走到 ${his} 的脚边，宁愿坐在 ${his} 巨大的屁股上也不愿站起来。 `;
					}
				} else {
					r += `合起来几乎和 ${his} 的躯干一样大，使 ${him} 大约有半个臀部那么大。 `;
				}

				if (child.butt > 15) {
					if (V.buttAccessibility) {
						r += `对${him}来说幸运的是，这间顶层公寓经过改造，可适应日常生活，后方设有 `;
					} else {
						r += `${He}在你的顶层公寓里生活得很困难，因为这里并非为拥有臀部的${girl}设计的 `;
					}
					r += `比标准门道更宽。 `;
				}
			}
		}

		if (child.markings === "heavily freckled") {
			r += `${His}的雀斑在${his}的下背部特别密集。 `;
		} else if (child.markings === "freckles") {
			r += `${His}下背部布满淡淡的雀斑。 `;
		}

		if (V.showBodyMods) {
			r += tats.butt(child);
		}

		return r;
	}

	function clothingCorset(child) {
		let r = ``;

		switch (child.clothes) {
			case "a slave gown":
				if (child.bellyAccessory === "a corset") {
					r += `${His}的长裙带有优雅的一体式束腰。`;
				} else if (child.bellyAccessory === "an extreme corset") {
					r += `${His} 的长袍内置了极端的束腰。 `;
				} else if (child.bellyAccessory === "a support band") {
					r += `${His}的支撑带被${his}的长裙遮住。 `;
				}
				break;
			case "a ball gown":
				if (child.bellyAccessory === "a corset") {
					r += `这件连衣裙带有优雅的一体式束胸。 `;
				} else if (child.bellyAccessory === "an extreme corset") {
					r += `这件连衣裙内置了极端的束腰设计。`;
				} else if (child.bellyAccessory === "a support band") {
					r += `${His}托腹带被${his}长袍遮住。 `;
				}
				break;
			case "a mini dress":
				if (child.bellyAccessory === "a corset") {
					r += `这件连衣裙还巧妙地兼作上托束胸。`;
				} else if (child.bellyAccessory === "an extreme corset") {
					r += `这条连衣裙还巧妙地兼作极致的托胸束腰。`;
				} else if (child.bellyAccessory === "a support band") {
					r += `${His}的支撑带被${his}的连衣裙遮住。 `;
				}
				break;
			case "a schoolgirl outfit":
				if (child.bellyAccessory === "a corset") {
					r += `透过${his}衬衫可以看到${his}紧身胸衣的轮廓。 `;
				} else if (child.bellyAccessory === "an extreme corset") {
					r += `${his}的衬衫下透出${his}那夸张束胸的轮廓。 `;
				} else if (child.bellyAccessory === "a support band") {
					r += `从${his}的衬衫下能看到${His}的支撑带。 `;
				}
				break;
			case "a tube top":
				if (child.bellyAccessory === "a corset") {
					r += `${His}结实的束腰完全暴露在外。`;
				} else if (child.bellyAccessory === "an extreme corset") {
					r += `${His} 极致的束腰完全暴露出来。`;
				} else if (child.bellyAccessory === "a support band") {
					r += `${His}支撑带完全暴露。 `;
				}
				break;
			case "a tank-top":
			case "a t-shirt":
			case "an oversized t-shirt":
				if (child.bellyAccessory === "a corset") {
					r += `${His}的坚固束身衣被${his}的衣物遮住。 `;
				} else if (child.bellyAccessory === "an extreme corset") {
					r += `${His} 极端的束腰被 ${his} 衣物遮住了。 `;
				} else if (child.bellyAccessory === "a support band") {
					r += `${His}的支撑带被${his}的衣物遮住。 `;
				}
				break;
			default:
				if (child.bellyAccessory === "a corset") {
					r += `${His}束腰是${his}唯一真正的衣物。 `;
				} else if (child.bellyAccessory === "an extreme corset") {
					r += `${His} 极端束腰是 ${his} 唯一真正的衣物。 `;
				} else if (child.bellyAccessory === "a support band") {
					r += `${His}支撑带是${his}唯一真正的衣物。 `;
				}
		}

		return r;
	}

	function collar(child) {
		let r = ``;
		let daddy;
		let pregCollar = jsEither([1, 2, 3]);

		switch (child.collar) {
			case "uncomfortable leather":
				r += `${He}戴着一个不舒服的皮革项圈，前面有一个有用的钢环。 `;
				break;
			case "dildo gag":
				r += `${He}戴着一个结实的皮革项圈，一直延伸到限制${his}的下颌。它在${his}的口中固定着一个环形咬嚼器，咬嚼器中插着一个朝内面向的强力阴茎套，一直延伸到${his}的喉咙。它可以被取下，用来进行${him}的口交。`;
				break;
			case "massive dildo gag":
				r += `${He} 戴着一条结实的皮革项圈，向上延伸以限制 ${his} jaw as well. It acts as an anchor for an enormous inward-facing dildo that reaches deep down ${his} throat. The sheer size of the phallus forces ${his} 嘴巴张到最大，而且明显鼓出 ${his} throat. Fortunately for ${him}, it is designed to allow ${him} to be able to breathe through ${his} nose; though when removed, the poor ${girl} finds ${himself} incapable of closing ${his} mouth for some time. `;
				break;
			case "preg biometrics":
				if (child.pregSource > 0) {
					daddy = findFather(child.pregSource);
					daddy = daddy.slaveName;
				}

				r += `${He}戴着一个带有数字显示屏的沉重金属项圈；它目前显示： `;
				if (child.preg > 0 && !child.pregKnown) {
					r += `"我可能怀上了！摸摸我的肚子求个好运！" `;
				} else {
					if (pregCollar === 1) {
						if (child.pregWeek < 0) {
							r += `"I'm a mommy now!" `;
						} else if (child.pregKnown) {
							r += `"${child.pregType === 0 ? `1` : `${child.pregType}`} bab${child.pregType > 1 ? `ies` : `y`} on board!" `;
						} else if (isFertile(child)) {
							r += `"Knock me up!" `;
						} else if (child.vagina < 0 && child.mpreg < 1) {
							r += `"Womb not detected!" `;
						} else if ((child.ovaries > 0 || child.mpreg > 0) && child.pubertyXX === 0 && child.physicalAge < V.fertilityAge) {
							r += `"我还不到能怀孕的年纪！" `;
						} else {
							r += `"I'm infertile!" `;
						}
					} else if (pregCollar === 2) {
						if (child.vagina < 0 && child.mpreg < 1) {
							r += `"I have no womb!" `;
						} else if (child.pregWeek < 0) {
							r += `“${num(child.pregWeek * -1)}周${child.pregWeek !== -1 ? `s` : ``} 直到我能再次怀孕！" `;
						} else if (child.pregKnown) {
							if (child.preg > 40) {
								r += `我 ${Math.ceil(child.preg) - 40} ${Math.ceil(child.preg) - 40 > 1 ? `weeks` : `week`} overdue!" `;
							} else if (child.preg > 39) {
								r += `"我这周就到预产期了！" `;
							} else {
								r += `"${40 - Math.ceil(child.preg)} ${40 - Math.ceil(child.preg) > 1 ? `weeks` : `week`} till I pop!" `;
							}
						} else if (isFertile(child)) {
							r += `“我的子宫需要被填满！” `;
						} else if ((child.ovaries > 0 || child.mpreg > 0) && child.pubertyXX === 0) {
							r += `“我应该能生育 `;
							if (child.pubertyAgeXX - child.physicalAge > 2) {
								r += `大约 ${Math.round(child.pubertyAgeXX - child.physicalAge)} 年后！" `;
							} else if (child.pubertyAgeXX - child.physicalAge > 1) {
								r += `next year!" `;
							} else {
								r += `大约${Math.ceil((child.pubertyAgeXX * 52 - (child.physicalAge * 52 + child.birthWeek)))}周后！"`;
							}
						} else {
							r += `“我现在不能怀孕！” `;
						}
					} else {
						if (child.vagina < 0 && child.mpreg < 1) {
							r += `"I need a womb!" `;
						} else if (child.pregWeek < 0) {
							r += `"我迫不及待想让肚子再次孕育生命了！" `;
						} else if (child.pregKnown === 1) {
							if (child.pregSource === SID.PC) {
								r += `“子宫已被我的${getWrittenTitle(child)}占有！” `;
							} else if (child.pregSource === SID.CITIZEN || child.pregSource === SID.GENERIC) {
								r += `“宝宝是乱搞出来的！”`;
							} else if (child.pregSource === SID.LAB) {
								r += `"我的宝宝是用科学造出来的！" `;
							} else if (child.pregSource === SID.FUTA) {
								r += `"扶她姐妹，现在买一送一！" `;
							} else {
								r += `"子宫已被 ${daddy} 占据！" `;
							}
						} else if (isFertile(child)) {
							r += `“今天让我怀上孩子吧！” `;
						} else if ((child.ovaries > 0 || child.mpreg > 0) && child.pubertyXX === 0 && child.physicalAge < V.fertilityAge) {
							r += `“我还太小，不能怀孕！”`;
						} else {
							r += `"下次再试着让我怀孕吧！" `;
						}
					}
				}
				break;
			case "silk ribbon":
				r += `${He} 脖子上系着一条紧身丝带，正好贴合 ${his} 的颈部；显得格外优雅。`;
				break;
			case "tight steel":
				r += `${He}戴着一个紧致的钢项圈，${he}无法摆脱那束缚的金属触感。 `;
				break;
			case "porcelain mask":
				r += `${He} 戴着一副精美的瓷面具，以遮掩${his}那些难看的面部特征。`;
				break;
			case "shock punishment":
				r += `${He} 正戴着一个实用主义的项圈，项圈上装有惩罚装置，位于 ${his} 的喉咙处，用于施加痛苦的电击。`;
				break;
			case "neck corset":
				r += `${He}戴着合身的皮革颈束具，它勒紧${his}的呼吸，并使${his}的头僵直地保持直立。 `;
				break;
			case "stylish leather":
				r += `${He} 戴着一个前扣式时尚皮项圈，这是表现良好的奴隶的经典配饰。 `;
				break;
			case "satin choker":
				r += `${He}戴着一条钢制加固的黑色缎面颈圈，既优雅又实用。 `;
				break;
			case "heavy gold":
				r += `${He} 戴着一条沉重的金项圈，是极为招摇的炫耀。 `;
				break;
			case "pretty jewelry":
				r += `${He}戴着一个漂亮的奴隶项圈，几乎可以误认为是首饰。 `;
				break;
			case "bell collar":
				r += `${He}戴着一条舒适的皮质项圈，${his}喉咙处挂着一个小黄铜铃铛。 `;
				break;
			case "leather with cowbell":
				r += `${He}戴着一条舒适的皮质项圈，${his}喉咙处挂着一个小钢制牛铃。 `;
				break;
			case "bowtie":
				r += `${He} 戴着白色正装衬衫的领子，还系着黑色领结，不过这些遮住了一副实际上完全适合用来束缚的项圈。 `;
				break;
			case "ancient Egyptian":
				r += `${He} 戴着一条美丽的金色 wesekh 宽项圈，它从 ${his} 的颈部延伸到双肩，并垂落在 ${his} 的胸前。`;
				break;
			case "ball gag":
				r += `${He} 嘴里塞着填满口腔的东西，${child.makeup === 3 || child.makeup === 6 || child.makeup === 8 ? `${child.hColor}` : `red`} 球形口塞，让${him}一个字也说不出来，同时使${him}不自在地意识到${his}的处境。 `;
				break;
			case "bit gag":
				r += `${He} 戴着一个撑开下颌的棒状口塞，使 ${him} 无法说话，同时让 ${him} 不安地意识到 ${his} 的地位。`;
				break;
			case "cruel retirement counter":
			case "nice retirement counter":
				r += `${He}戴着${child.collar === "cruel retirement counter" ? `heavy metal collar` : `nice collar, almost a necklace,`} 上面有一块小数字显示屏，读数为 `;
				if (V.policies.retirement.sex > 0) {
					r += `${V.policies.retirement.sex - (child.counter.oral + child.counter.anal + child.counter.vaginal + child.counter.penetrative + child.counter.mammary)}，为了 ${him} 和 ${his} 之间自由的阴茎数量。 `;
				} else if (V.policies.retirement.milk > 0) {
					r += `${V.policies.retirement.milk - child.counter.milk}，为了${he}还需产出的奶量。 `;
				} else if (V.policies.retirement.cum > 0) {
					r += `${V.policies.retirement.cum - child.counter.cum}，为了尚未给予的精液量 ${he}。`;
				} else if (V.policies.retirement.births > 0) {
					r += `${V.policies.retirement.births - child.counter.births}，为了${him}距离自由还剩的怀孕次数。 `;
				} else if (V.policies.retirement.kills > 0) {
					r += `${V.policies.retirement.kills - child.counter.pitKills}，为了${him}距离自由还剩的生命数。 `;
				} else if (V.policies.retirement.physicalAgePolicy === 0) {
					r += `${(52 * (V.retirementAge - (child.actualAge + 1))) + (52 - child.birthWeek)}，${him} 未来还要遭受的性奴役周数。`;
				} else {
					r += `${(52 * (V.retirementAge - (child.physicalAge + 1))) + (52 - child.birthWeek)}，${him} 未来还要遭受的性奴役周数。`;
				}
				break;
		}

		return r;
	}

	function crotch(child) {
		let r = ``;

		if (V.showClothing && !market) {
			switch (child.clothes) {
				case "a slave gown":
					r += `${child.slaveName}'s `;
					if (child.dick > 6) {
						r += `漂亮的礼服掩盖不了${his}两腿之间藏着某个庞然大物的事实。 `;
					} else if (child.dick > 3) {
						r += `阴茎撑起了${his}漂亮礼服的前部。`;
					} else if (child.dick > 0 && child.vagina > -1) {
						r += `两性生殖器被 ${his}的漂亮长裙遮住了。 `;
					} else if (child.dick > 0) {
						r += `阴茎被${his}可爱的长裙遮住了。`;
					} else if (child.vagina === -1) {
						r += `无特色的臀部被 ${his} 条可爱的长裙遮住了。`;
					} else {
						r += `阴道被${his}的漂亮长裙遮住。 `;
					}
					break;
				case "a ball gown":
					r += `${child.slaveName}'s `;
					if (child.dick > 3) {
						r += `阴茎撑起了${his}华丽的丝绸晚礼服的前部。 `;
					} else if (child.dick > 0 && child.vagina > -1) {
						r += `两性生殖器被${his}的华丽丝绸礼服遮住。 `;
					} else if (child.dick > 0) {
						r += `阴茎被${his}华丽的丝绸晚礼服遮住了。 `;
					} else if (child.vagina === -1) {
						r += `无特色的生殖器被${his}华丽的丝绸长裙所遮盖。 `;
					} else {
						r += `阴道被 ${his} 穿着华丽的丝绸长裙遮盖着。 `;
					}
					break;
				case "a mini dress":
					r += `${child.slaveName}'s `;
					if (child.dick > 5 && canAchieveErection(child) && child.devotion > 20 && child.belly >= 5000) {
						r += `巨大的勃起被痛苦地压在 ${his} ${child.bellyPreg > 2000 ? `gravid` : bellyImplant > 2000 ? `rounded` : `swollen`} 腹部，在 ${his} 连衣裙紧绷的布料下完全可见。`;
					} else if (child.dick > 5 && canAchieveErection(child) && child.devotion > 20) {
						r += `巨大的勃起沿着 ${his} 的胸部上升，在 ${his} 裙子紧绷的布料上完全可见。 `;
					} else if (child.dick > 3 && canAchieveErection(child) && child.devotion > 20 && child.belly >= 5000) {
						r += `勃起紧贴着${his}${child.bellyPreg > 2000 ? `gravid` : bellyImplant > 2000 ? `rounded` : `swollen`} 肚子，在 ${his} 连衣裙紧身的布料下清晰可见。`;
					} else if (child.dick > 3 && canAchieveErection(child) && child.devotion > 20) {
						r += `勃起的阴茎紧贴着${his}的腹部，在${his}紧身的连衣裙下清晰可见。`;
					} else if (child.dick > 5) {
						r += `短裙根本无法遮住${his}巨大的阴茎；下半部分从裙摆下方露了出来。`;
					} else if (child.dick > 3) {
						r += `短裙根本无法遮住${his}粗大的阴茎；它的头部从裙摆下探出头来。`;
					} else if (child.dick > 0 && child.vagina > -1) {
						r += `短裙几乎遮不住${his}的阴茎隆起，裙摆下隐约露出${his}的裸露阴部。`;
					} else if (child.dick > 0) {
						r += `短裙几乎遮不住 ${his} 阴茎的隆起。 `;
					} else if (child.chastityVagina) {
						r += `短裙下摆下方隐约露出 ${his} 擦亮的贞操带。 `;
					} else if (child.chastityAnus) {
						r += `短裙下摆隐约露出一条 ${his} 光滑的肛交贞操带。`;
					} else if (child.vagina === -1) {
						r += `短裙下摆遮住了 ${his} 无特征的阴部，只露出一丝暗示。`;
					} else {
						r += `短裙在裙摆下方留下了一丝 ${his} 裸露的阴部。`;
					}
					break;
				case "a schoolgirl outfit":
					if (child.dick > 3) {
						r += `${child.slaveName}的龟头露在外面，在${his}的裙摆下晃荡。`;
					} else if (child.dick > 0) {
						r += `有什么东西正顶着${child.slaveName}格子裙的前面。`;
					} else if (child.vagina === -1) {
						r += `${child.slaveName}的格子裙抬起，露出${his}没有特征的阴部。 `;
					} else {
						r += `${child.slaveName} 的格子裙一受到最轻微的挑衅就会抬起，露出 ${his} 的阴道。`;
					}
					break;
				case "a tank-top":
				case "a tube top":
				case "a t-shirt":
					if (child.dick > 6) {
						r += `${his} 的服装无法掩盖 ${his} 摆动的阴茎。 `;
					} else if (child.dick > 0 && child.vagina > -1) {
						r += `${child.slaveName} 的服装无法遮掩 ${his} 的两性生殖器。`;
					} else if (child.dick > 0) {
						r += `${child.slaveName}的服装无法遮掩${his}的阴茎。`;
					} else if (child.vagina === -1) {
						r += `${child.slaveName} 的服装无法遮掩 ${his} 无特色的阴囊。`;
					} else {
						r += `${child.slaveName}的服装无法遮掩${his}的阴道。`;
					}
					break;
				default:
					if (!child.chastityPenis) {
						if (child.vagina > -1) {
							r += `${child.slaveName}的 ${child.dick > 0 ? `hermaphrodite genitalia are` : `pussy is`} bare and available. `;
						} else if (child.dick > 0) {
							r += `${child.slaveName}'s `;

							switch (child.dick) {
								case 10:
									r += `非人般的阴茎裸露悬挂。 `;
									break;
								case 9:
									r += `荒谬的阴茎裸露悬挂。 `;
									break;
								case 8:
									r += `titanic${!canAchieveErection(child) ? `, flaccid` : ``} cock hangs naked. `;
									break;
								case 7:
									r += `gigantic${!canAchieveErection(child) ? `, flaccid` : ``} cock hangs naked. `;
									break;
								case 6:
									r += `huge${!canAchieveErection(child) ? `, flaccid` : ``} cock hangs naked. `;
									break;
								case 5:
									r += `imposing${!canAchieveErection(child) ? `, flaccid` : ``} cock swings naked. `;
									break;
								case 4:
									r += `big${!canAchieveErection(child) ? `, flaccid` : ``} cock dangles naked. `;
									break;
								case 3:
									r += `${!canAchieveErection(child) ? ` flaccid` : ``} cock dangles bare. `;
									break;
								case 2:
									r += `little${!canAchieveErection(child) ? ` flaccid` : ``} dick is bare. `;
									break;
								case 1:
									r += `tiny${!canAchieveErection(child) ? ` flaccid` : ``} dick is bare. `;
									break;
								default:
									r += ` hypertrophied 阴茎裸露悬挂。 `;
									break;
							}
						} else {
							r += `${child.slaveName}的 ${child.balls > 0 ? `lonely balls are` : `featureless groin is`} bare and vulnerable. `;
						}
					}
					break;
			}
		}

		return r;
	}

	function dick(child) {
		let r = ``;
		let scrotalFullness = child.scrotum - child.balls;

		if (child.dick > 0) {
			switch (child.dick) {
				case 10:
					if (V.showDickCMs) {
						r += `${His}令人敬畏${V.seeCircumcision ? `, uncut` : ` circumcised`}, penis is around ${dickToEitherUnit(child.dick)} long, `;
					} else {
						r += `${He}有着令人敬畏的${V.seeCircumcision ? `, uncut` : ` circumcised`} penis, `;
					}
					r += `现代生长激素治疗的真正杰作， `;
					break;
				case 9:
					if (V.showDickCMs) {
						r += `${His} 怪物般的${V.seeCircumcision ? `, uncut` : ` circumcised`}, penis is around${dickToEitherUnit(child.dick)} long, `;
					} else {
						r += `${He}有一个骇人的${V.seeCircumcision ? `, uncut` : ` circumcised`}, penis, `;
					}
					r += `一件现代药理艺术的杰作，`;
					break;
				case 8:
					if (V.showDickCMs) {
						r += `${His} 确实气势逼人${V.seeCircumcision ? `, uncut` : ` circumcised`}，阴茎完全勃起时长度约为 ${dickToEitherUnit(child.dick)}，`;
					} else {
						r += `${He}有着真正气势逼人的${V.seeCircumcision ? `, uncut` : ` circumcised`}, penis, `;
					}
					r += `明显是现代生长激素的产物， `;
					break;
				case 7:
					if (V.showDickCMs) {
						r += `${His} 巨大的${V.seeCircumcision ? `, uncut` : ` circumcised`}，阴茎完全勃起时长度约为 ${dickToEitherUnit(child.dick)}，`;
					} else {
						r += `${He}有一个巨大的${V.seeCircumcision ? `, uncut` : ` circumcised`}, penis, `;
					}
					r += `比阴茎自然生长能达到的尺寸更大， `;
					break;
				case 6:
					r += `${V.showDickCMs ? `${His} enormous${V.seeCircumcision ? `, uncut` : ` circumcised`}, penis ${canAchieveErection(child) ? `大约${dickToEitherUnit(child.dick)}长，当` : `若真能变成，大约会有${dickToEitherUnit(child.dick)}长。`} erect` : `${He} has an enormous${V.seeCircumcision ? `, uncut,` : `, circumcised,`} penis`}，足以媲美世界上最大的天然阴茎，`;
					break;
				case 5:
					r += `${V.showDickCMs ? `${His} huge${V.seeCircumcision ? `, uncut` : ` circumcised`}, penis ${canAchieveErection(child) ? `当长度超过${dickToEitherUnit(child.dick)}时` : `若真能变成，大约会有${dickToEitherUnit(child.dick)}长。`} erect` : `${He} has a huge${V.seeCircumcision ? `, uncut,` : `, circumcised,`} penis`}, large enough to be sexually inconvenient, `;
					break;
				case 4:
					r += `${V.showDickCMs ? `${His} large${V.seeCircumcision ? `, uncut` : ` circumcised`}, penis ${canAchieveErection(child) ? `大约${dickToEitherUnit(child.dick)}长，当` : `若真能变成，大约会有${dickToEitherUnit(child.dick)}长。`} erect` : `${He} has a large${V.seeCircumcision ? `, uncut` : ` circumcised`}, penis`}，大到足以让男性引以为傲，`;
					break;
				case 3:
					r += `${V.showDickCMs ? `${His} average-sized${V.seeCircumcision ? `, uncut` : ` circumcised`}, penis ${canAchieveErection(child) ? `大约${dickToEitherUnit(child.dick)}长，当` : `若真能变成，大约会有${dickToEitherUnit(child.dick)}长。`}s erect` : `${He} has an average-sized${V.seeCircumcision ? `, uncut` : ` circumcised`}, penis`}, `;
					break;
				case 2:
					r += `${V.showDickCMs ? `${His} small${V.seeCircumcision ? `, uncut` : ` circumcised`}, penis ${canAchieveErection(child) ? `大约${dickToEitherUnit(child.dick)}长，当` : `若真能变成，大约会有${dickToEitherUnit(child.dick)}长。`} erect` : `${He} has a small${V.seeCircumcision ? `, uncut` : ` circumcised`}, penis`}，小到足以让男性感到尴尬，`;
					break;
				case 1:
					r += `${V.showDickCMs ? `${His}${V.seeCircumcision ? `, uncut` : ` circumcised`} micropenis ${canAchieveErection(child) ? `当长度小于${dickToEitherUnit(child.dick)}时` : `若能变成，长度将不到${dickToEitherUnit(child.dick)}`} erect` : `${He} has ${V.seeCircumcision ? `an uncut` : `a circumcised`} micropenis`}, `;
					break;
				default:
					if (V.showDickCMs) {
						r += `${His}令人心神崩裂的${V.seeCircumcision ? `, uncut` : ` circumcised`}, penis is around${dickToEitherUnit(child.dick)} long, `;
					} else {
						r += `${He}有着令人心智崩溃的${V.seeCircumcision ? `, uncut` : ` circumcised`}, penis, `;
					}
					r += `现代生长激素治疗的真正杰作， `;
					break;
			}

			if (!child.scrotum) {
				if (child.vagina > -1) {
					r += `并且就在 ${his} 阴道上方。 `;
				} else {
					r += `并且只停留在光滑敏感的皮肤上方，直到 `;

					switch (child.anus) {
						case 0:
							r += `${his}处女屁眼那细小的褶皱。`;
							break;
						case 1:
							r += `${his} 紧致的小玫瑰花蕾。 `;
							break;
						case 2:
							r += `由 ${his} 后面的阴部形成的垂直缝隙的底部。`;
							break;
						case 3:
							r += `软裂口的底部由 ${his} 淫荡的后臀阴道形成。`;
							break;
						default:
							r += `${his}张开的肛门边缘。 `;
							break;
					}
				}
			} else {
				switch (child.balls) {
					case 10:
						r += `而且 ${he} 有一对非人般的睾丸${V.showDickCMs ? `, nearly ${ballsToEitherUnit(child.balls)} long` : ``}. `;
						break;
					case 9:
						r += `而且 ${he} 有一对泰坦般巨大的睾丸${V.showDickCMs ? `, about ${ballsToEitherUnit(child.balls)} long` : ``}. `;
						break;
					case 8:
						r += `而${he}有一对巨大的睾丸${V.showDickCMs ? `, about ${ballsToEitherUnit(child.balls)} long` : ``}. `;
						break;
					case 7:
						r += `而且 ${he} 有一对怪物般的睾丸${V.showDickCMs ? `, about ${ballsToEitherUnit(child.balls)} long` : ``}. `;
						break;
					case 6:
						r += `而且 ${he} 有一对硕大无比的睾丸${V.showDickCMs ? `, about ${ballsToEitherUnit(child.balls)} long` : ``}. `;
						break;
					case 5:
						r += `而${he}有一对硕大的睾丸${V.showDickCMs ? `, about ${ballsToEitherUnit(child.balls)} long` : ``}. `;
						break;
					case 4:
						r += `而${he}有一对大睾丸${V.showDickCMs ? `, about ${ballsToEitherUnit(child.balls)} long` : ``}. `;
						break;
					case 3:
						r += `而且 ${he} 有一对普通大小的睾丸${V.showDickCMs ? `, about ${ballsToEitherUnit(child.balls)} long` : ``}. `;
						break;
					case 2:
						r += `而且 ${he} 有一对小睾丸${V.showDickCMs ? `, about ${ballsToEitherUnit(child.balls)} long` : ``}. `;
						break;
					case 1:
						r += `而${his}的睾丸小得已经缩进${his}的腹腔里。 `;
						break;
					case 0:
						if (child.dick === 2) {
							r += `而且 ${he} 没有睾丸。 `;
						} else if (child.dick === 1) {
							r += `并且 ${he} 缺少睾丸：${his} 的残余阴茎在功能上是一个大而柔软的阴蒂。 `;
						} else {
							r += `但 ${he} 没有睾丸。 `;
						}
						break;
					default:
						r += `而且${he}有一对肥大、明显不自然的睾丸${V.showDickCMs ? `, about ${ballsToEitherUnit(child.balls)} long` : ``}，现代生长激素治疗的真正杰作。`;
						break;
				}
			}

			if (child.balls > 0 && child.scrotum > 0) {
				if (child.balls > 90) {
					if (scrotalFullness < -1) {
						r += `${His}可怜的阴囊被灌得过满，痛苦难当，看起来随时会爆裂。${He}一定时刻都在疼痛中。`;
					} else if (scrotalFullness === -1) {
						r += `${His}可怜的阴囊被灌得太满，每一根细小的血管都清晰可见。${He}一定时刻都在不适中。`;
					} else if (scrotalFullness === 0) {
						r += `${His} 舒适的阴囊让它们能够大幅下垂 ${hasBothLegs(child) ? `between ${his} legs` : `from ${his} legless torso`}. `;
					} else {
						r += `他们的体重和体型已经把${his}的阴囊向下拉伸，以至于他们 ${hasBothLegs(child) ? `drag along the floor` : `hang far from ${his} legless torso`}. `;
					}
				} else if (child.balls >= 20) {
					if (scrotalFullness < -1) {
						r += `${His} 可怜的阴囊被痛苦地撑得又满又紧。${He} 一定处于持续的痛苦中。 `;
					} else if (scrotalFullness === -1) {
						r += `${His}可怜的阴囊被灌得太满，每一根细小的血管都清晰可见。${He}一定时刻都在不适中。`;
					} else if (scrotalFullness === 0) {
						r += `${His} 舒适的阴囊让它们能够大幅下垂 ${hasBothLegs(child) ? `between ${his} legs` : `from ${his} legless torso`}. `;
					} else {
						r += `它们的重量和尺寸将${his}的阴囊向下拉长，使其垂坠${hasBothLegs(child) ? `to ${his} knees` : `quite the distance from ${his} legless torso`}. `;
					}
				} else if (child.balls > 5) {
					if (scrotalFullness < -1) {
						r += `${His} 可怜的阴囊胀得太满，每一条小血管都清晰可见。${He} 一定痛苦不堪。 `;
					} else if (scrotalFullness === -1) {
						r += `紧绷的阴囊将它们固定在${his}根部，几乎不允许它们活动。 `;
					} else if (scrotalFullness === 0) {
						r += `${His} 舒适的阴囊让它们能够大幅下垂 ${hasBothLegs(child) ? `between ${his} legs` : `from ${his} legless torso`}. `;
					} else {
						r += `其重量将${his}阴囊向下拉伸，使其垂吊着${hasBothLegs(child) ? `halfway to ${his} knees` : `some distance from ${his} legless torso`}. `;
					}
				} else if (child.balls > 3) {
					if (scrotalFullness < -1) {
						r += `它们对${his}小小的阴囊来说太大了，阴囊被紧紧绷在每个蛋上。 `;
					} else if (scrotalFullness === -1) {
						r += `紧绷的阴囊将它们固定在${his}根部，几乎不允许它们活动。 `;
					} else if (scrotalFullness === 0) {
						r += `${His}柔软的阴囊让它们能舒适地休息 ${hasBothLegs(child) ? `between ${his} legs` : `beneath ${his} legless torso`}. `;
					} else {
						r += `${He}有着松弛下垂的阴囊，使他们能够摆动${hasBothLegs(child) ? `between ${his} legs` : `from ${his} legless torso`}. `;
					}
				} else if (child.balls > 1) {
					if (scrotalFullness === -1) {
						r += `它们被一个非常小的阴囊紧紧裹住，使它们变成一处柔软的小凸起。`;
					} else if (scrotalFullness === 0) {
						r += `${His}舒适的小阴囊让它们得以柔软地安放。 `;
					} else {
						r += `他们几乎被${his}巨大柔软的阴囊吞没，那阴囊因缺乏适当填充而起皱。 `;
					}
				} else {
					if (scrotalFullness === 0) {
						r += `${He} 有柔软的小小阴囊痕迹。 `;
					} else {
						r += `他们让${his}的阴囊变得柔软而空荡。 `;
					}
				}
			}

			if (child.mpreg && canAchieveErection(child) && child.belly >= 10000 && child.prostate > 0) {
				r += `${His}巨大的怀孕始终压迫着${his}的前列腺，使${him}始终保持勃起并不断流出精液`;
			} else if (child.chastityPenis) {
				r += `当你观看时，机器检测到${his}的睾丸已准备好排空。它一直摩擦${his}的屁股，直到精液使从接收器头部延伸出来的透明管道变白，该接收器覆盖着${his}的阴茎。 `;
			} else if (child.drugs === "priapism agents") {
				if (child.dick > 8) {
					r += accessories.dick(child);
				} else if (child.dick > 6) {
					r += `${He}的痛苦难以忍受，尽管${his}的阴茎尺寸很大，但已经濒临失去意识，因为要达到这种程度，需要消耗大量${his}的血液体积，这是非常危险的。`;
				} else {
					r += `${He}的阴茎痛苦地勃起，或者说，以那个尺寸的阴茎能达到这样的勃起程度，而${he}一定感觉非常虚弱，因为即使这样也需要消耗${his}大量的血液。`;
				}
				r += `${He}的阴茎痛苦地勃起。 `;
			} else if (child.dick > 8) {
				r += `${He}太大了，以至于${his}的循环系统根本无法产生哪怕一点勃起。${His}的阴茎是一个柔软而敏感的巨石${child.dick * 6 > child.height ? ` bigger than ${his} body` : child.dick * 6 > child.height / 2 ? ` the size of one of ${his} legs` : ` the size of one of ${his} arms`}, `;
				if (hasAnyArms(child) && hasAnyLegs(child) && child.dick * 6 > child.height) {
					r += `或者说，如果 ${he} 拥有其中任何一项的话就会如此。 `;
				} else {
					r += `垂挂着，它的头 ${child.dick > 9 ? `below` : `between`} ${his} knees. `;
				}
				if (child.prostate > 2) {
					r += `The area above ${his} 胯部微微隆起，源于 ${his} prostate implant. A constant dribble of precum drips from the tip of ${his} cock; ${his} artificially hyperactive prostate keeps ${him} that way. `;
				} else if (child.prostate > 1) {
					r += `${He}的精液在${his}的阴茎尖端形成了一串液体；${his}的人工过度活跃的前列腺让${him}一直处于这种状态。`;
				}
			} else if (child.aphrodisiacs > 1 || (child.inflationType === "aphrodisiac" && child.inflation > 1)) {
				r += `这些春药让${his}的阴茎痛苦地坚硬起来${child.drugs === "hormone blockers" || !(child.balls > 0 ? child.hormoneBalance < 100 : child.hormoneBalance <= -100) || child.ballType === "sterile" ? `, despite ${his} usual inability to achieve erection` : ``}. `;
				if (child.prostate > 2) {
					r += `The area above ${his} 胯部微微隆起，源于 ${his} prostate implant. A constant dribble of precum drips from the tip of ${his} cock; ${his} artificially hyperactive prostate keeps ${him} that way. `;
				} else if (child.prostate > 1) {
					r += `${He}的精液在${his}的阴茎尖端形成了一串液体；${his}的人工过度活跃的前列腺让${him}一直处于这种状态。`;
				}
			} else if (child.balls > 0 && child.ballType === "sterile") {
				r += `由于 ${he} 已经被化学阉割，${his} 的阴茎变软了。`;
				if (child.energy > 95) {
					r += `${He}如此好色，即便如此，${his}疲软的阴茎顶端仍渗出一滴前列腺液。 `;
				}
			} else if (!child.balls) {
				r += `自从 ${he} `;
				if (child.genes === "XY") {
					r += `has been gelded, `;
				} else {
					r += `lacks testicles, `;
				}
				r += `${his} 鸡软.`;
				if (child.energy > 95) {
					r += `${He}如此好色，即便如此，${his}疲软的阴茎顶端仍渗出一滴前列腺液。 `;
				}
			} else if (child.dick > 0 && child.hormoneBalance >= 100) {
				r += `由于${his}的身体被女性荷尔蒙淹没，${his}的阴茎变得柔软。 `;
				if (child.devotion > 75) {
					r += `尽管如此，${he}对你如此忠诚，以至于靠近你都会让${him}性奋。${His}疲软的阴茎尖端渗出一滴前液。 `;
				} else if (child.drugs === "testicle enhancement" || child.drugs === "hyper testicle enhancement") {
					r += `不幸的是，这对可怜的奴隶来说，${he}也在服用会导致精液过度分泌的药物。由于${his}柔软的阴茎使得${him}难以正常射精，${he}几乎因不适而疯狂，而${his}的阴茎头则不断流出大量前列腺液。`;
				}
			} else if (child.dick > 6) {
				r += `${His} 的阴茎正在试探人类心血管系统能够勃起的极限：最好的 ${he} 能做到的也只是半硬，软得不足以真正插入任何东西。如果 ${he} 某种方式能够完全勃起，实际上 ${he} 能够安全插入的孔洞也寥寥无几。`;
				if (child.prostate > 2) {
					r += `The area above ${his} 胯部微微隆起，源于 ${his} prostate implant. A constant dribble of precum drips from the tip of ${his} cock; ${his} artificially hyperactive prostate keeps ${him} that way. `;
				} else if (child.prostate > 1) {
					r += `${He}的精液在${his}的阴茎尖端形成了一串液体；${his}的人工过度活跃的前列腺让${him}一直处于这种状态。`;
				}
			} else if (child.dick > 1) {
				if (child.aphrodisiacs > 0 || child.inflationType === "aphrodisiac") {
					r += `兴奋剂让 ${his} 的阴茎变硬${!canAchieveErection(child) ? `, despite ${his} usual inability to achieve erection` : ``}. `;
					if (child.prostate > 2) {
						r += `The area above ${his} 胯部微微隆起，源于 ${his} prostate implant. A constant dribble of precum drips from the tip of ${his} cock; ${his} artificially hyperactive prostate keeps ${him} that way. `;
					} else if (child.prostate > 1) {
						r += `${He}的精液在${his}的阴茎尖端形成了一串液体；${his}的人工过度活跃的前列腺让${him}一直处于这种状态。`;
					}
				} else if (child.energy > 95) {
					r += `身为花痴，${he} 几乎一直硬着。 `;
					if (child.prostate > 2) {
						r += `The area above ${his} 胯部微微隆起，源于 ${his} prostate implant. A constant dribble of precum drips from the tip of ${his} cock; ${his} artificially hyperactive prostate keeps ${him} that way. `;
					} else if (child.prostate > 1) {
						r += `${He}的精液在${his}的阴茎尖端形成了一串液体；${his}的人工过度活跃的前列腺让${him}一直处于这种状态。`;
					}
				} else if (child.fetishKnown && child.fetishStrength > 60) {
					switch (child.fetish) {
						case "buttslut":
							r += `从${he}有多硬来看${child.prostate > 1 ? ` 以及不断从……的尖端渗出的前液 ${his} dick` : child.prostate > 0 ? ` 以及……尖端凝结出的那一小滴前液 ${his} dick` : ``}，${he}大概正幻想着被后入。`;
							break;
						case "cumslut":
							r += `从${he}有多硬来看${child.prostate > 1 ? ` 以及不断从……的尖端渗出的前液 ${his} dick` : child.prostate > 0 ? ` 以及……尖端凝结出的那一小滴前液 ${his} dick` : ``}，${he}大概正在幻想被强行口交。 `;
							break;
						case "humiliation":
							r += `从${he}有多硬来看${child.prostate > 1 ? ` 以及不断从……的尖端渗出的前液 ${his} dick` : child.prostate > 0 ? ` 以及……尖端凝结出的那一小滴前液 ${his} dick` : ``}，${he}大概正在幻想被羞辱。 `;
							break;
						case "submissive":
							r += `从${he}有多硬来看${child.prostate > 1 ? ` 以及不断从……的尖端渗出的前液 ${his} dick` : child.prostate > 0 ? ` 以及……尖端凝结出的那一小滴前液 ${his} dick` : ``}, ${he}'大概正在幻想臣服。 `;
							break;
						case "dom":
							r += `从${he}有多硬来看${child.prostate > 1 ? ` 以及不断从……的尖端渗出的前液 ${his} dick` : child.prostate > 0 ? ` 以及……尖端凝结出的那一小滴前液 ${his} dick` : ``}，${he}大概正在幻想支配某人。 `;
							break;
						case "masochist":
							r += `从${he}有多硬来看${child.prostate > 1 ? ` 以及不断从……的尖端渗出的前液 ${his} dick` : child.prostate > 0 ? ` 以及……尖端凝结出的那一小滴前液 ${his} dick` : ``}, ${he}'大概正幻想着疼痛。 `;
							break;
						case "sadist":
							r += `从${he}有多硬来看${child.prostate > 1 ? ` 以及不断从……的尖端渗出的前液 ${his} dick` : child.prostate > 0 ? ` 以及……尖端凝结出的那一小滴前液 ${his} dick` : ``}，${he}大概正在幻想伤害某人。 `;
							break;
						case "pregnancy":
							if (canGetPregnant(child, true)) {
								r += `从${he}有多硬来看${child.prostate > 1 ? ` 以及不断从……的尖端渗出的前液 ${his} dick` : child.prostate > 0 ? ` 以及……尖端凝结出的那一小滴前液 ${his} dick` : ``}，${he} 大概正幻想自己挺着巨大的孕肚。 `;
							} else {
								r += `从${he}有多硬来看${child.prostate > 1 ? ` 以及不断从……的尖端渗出的前液 ${his} dick` : child.prostate > 0 ? ` 以及……尖端凝结出的那一小滴前液 ${his} dick` : ``}，${he} 大概正幻想让某个人怀孕。 `;
							}
							break;
						case "boobs":
							r += `从${he}有多硬来看${child.prostate > 1 ? ` 以及不断从……的尖端渗出的前液 ${his} dick` : child.prostate > 0 ? ` 以及……尖端凝结出的那一小滴前液 ${his} dick` : ``}, ${he}'大概正幻想着乳房。 `;
							break;
					}
				} else if (child.devotion > 50) {
					r += `作为忠实的性奴隶，${he}毫不费力地让${himself}为${his} ${getWrittenTitle(child)}保持勃起。`;
					if (child.prostate > 2) {
						r += `The area above ${his} 胯部微微隆起，源于 ${his} prostate implant. A constant dribble of precum drips from the tip of ${his} cock; ${his} artificially hyperactive prostate keeps ${him} that way. `;
					} else if (child.prostate > 1) {
						r += `${He}的精液在${his}的阴茎尖端形成了一串液体；${his}的人工过度活跃的前列腺让${him}一直处于这种状态。`;
					}
				} else if (child.devotion > 20) {
					r += `作为一个顺从的性奴隶，${he}尽${his}最大的努力让${himself}保持坚硬，以满足${his}的${getWrittenTitle(child)}。`;
					if (child.prostate > 2) {
						r += `The area above ${his} 胯部微微隆起，源于 ${his} prostate implant. A constant dribble of precum drips from the tip of ${his} cock; ${his} artificially hyperactive prostate keeps ${him} that way. `;
					} else if (child.prostate > 1) {
						r += `${He}的精液在${his}的阴茎尖端形成了一串液体；${his}的人工过度活跃的前列腺让${him}一直处于这种状态。`;
					}
				} else {
					r += `从${his}阴茎的柔软程度来看，${he}并不觉得${his}的处境令人兴奋。 `;
				}
			} else {
				r += `你一眼看不出${he}是硬是软，不过两者大小本来也没差多少。 `;
				if (child.prostate > 2) {
					r += `${his}的裆部上方因有${his}的前列腺植入物而略微隆起；这种隆起使${his}的阴茎相比之下看起来更小。`;
				}
			}

			if (child.balls > 0 && child.vasectomy) {
				r += `${He}因为${his}做了输精管切除术，所以射出的精液中没有精子。 `;
			} else if (child.balls > 0 && child.ballType === "sterile") {
				r += `${He} 不再产生精子，因此 ${his} 的射精失去了效力。 `;
			}

			if (child.physicalAge <= 3) {
				if (child.dick >= 15) {
					if (canWalk(child)) {
						r += `${His} 阴茎大得让 ${him} 难以移动。`;
						if (child.muscles > 95) {
							r += `不过，${he}体格如此强壮，${he}费点力气还是能应付，用${his}手臂支撑着它。 `;
						} else if (child.muscles > 30) {
							r += `${He} 几乎无法移动 ${his} 的阴茎，通常会以 ${he} 能想到的任何方式将其携带行走。`;
						} else if (child.muscles > 5) {
							r += `${He} 需要帮助才能移动 ${his} 的阴茎，并且每当 ${he} 能够时，都会试图将它放在地上休息。`;
						} else {
							r += `${He} 无法自行走到 ${his} 英尺处，且更倾向于保持坐姿，这样 ${his} 巨大的阴茎就不会让 ${him} 那么沉重。`;
						}
					} else {
						r += `${His}的阴茎几乎和${his}的躯干一样大，使${him}大约是半个阴茎。 `;
					}

					if (child.dick >= 20) {
						if (V.dickAccessibility) {
							r += `幸好对${him}来说，这间顶层公寓已经适应了日常生活的需要，还配有鸡 `;
						} else {
							r += `${He}在你的顶层公寓里生活得很困难，因为这里并非为拥有阴茎的${girl}设计的 `;
						}
						r += `比它们本身还大。 `;
					}
				}
			} else if (child.physicalAge <= 12) {
				if (child.dick >= 30) {
					if (canWalk(child)) {
						r += `${His} 阴茎大得让 ${him} 难以移动。`;
						if (child.muscles > 95) {
							r += `不过，${he}体格如此强壮，${he}费点力气还是能应付，用${his}手臂支撑着它。 `;
						} else if (child.muscles > 30) {
							r += `${He} 几乎无法移动 ${his} 的阴茎，通常走路时都会以任何 ${he} 能做到的方式携带它。`;
						} else if (child.muscles > 5) {
							r += `${He} 需要帮助才能移动 ${his} 的阴茎，并且每当 ${he} 能够时，都会试图将它放在地上休息。`;
						} else {
							r += `${He} 无法自行走到 ${his} 英尺处，且更倾向于保持坐姿，这样 ${his} 巨大的阴茎就不会让 ${him} 那么沉重。`;
						}
					} else {
						r += `${His}的阴茎几乎和${his}的躯干一样大，使${him}大约是半个阴茎。 `;
					}

					if (child.dick >= 30) {
						if (V.dickAccessibility) {
							r += `幸好对${him}来说，这间顶层公寓已经适应了日常生活的需要，还配有鸡 `;
						} else {
							r += `${He}在你的顶层公寓里生活得很困难，因为这里并非为拥有阴茎的${girl}设计的 `;
						}
						r += `比它们本身还大。 `;
					}
				}
			} else {
				if (child.dick >= 30) {
					if (canWalk(child)) {
						r += `${His} 阴茎大得让 ${him} 难以移动。`;
						if (child.muscles > 95) {
							r += `不过，${he}体格如此强壮，${he}费点力气还是能应付，用${his}手臂支撑着它。 `;
						} else if (child.muscles > 30) {
							r += `${He} 几乎无法移动 ${his} 的阴茎，通常走路时都会以任何 ${he} 能做到的方式携带它。`;
						} else if (child.muscles > 5) {
							r += `${He} 需要帮助才能移动 ${his} 的阴茎，并且每当 ${he} 能够时，都会试图将它放在地上休息。`;
						} else {
							r += `${He} 无法自行走到 ${his} 英尺处，且更倾向于保持坐姿，这样 ${his} 巨大的阴茎就不会让 ${him} 那么沉重。`;
						}
					} else {
						r += `${His}的阴茎几乎和${his}的躯干一样大，使${him}大约是半个阴茎。 `;
					}

					if (child.dick >= 30) {
						if (V.dickAccessibility) {
							r += `幸好对${him}来说，这间顶层公寓已经适应了日常生活的需要，还配有鸡 `;
						} else {
							r += `${He}在你的顶层公寓里生活得很困难，因为这里并非为拥有阴茎的${girl}设计的 `;
						}
						r += `比它们本身还大。 `;
					}
				}
			}

			if (child.balls >= 50) {
				r += `${His}的睾丸又大又敏感，以至于${he}几乎无法移动而不让一阵阵颤栗顺着${his}的身体传遍全身。要控制住不将内容物以巨大的喷射方式四处释放，需要极大的自制力。`;
			} else if (child.balls >= 37) {
				r += `${His} 源源不断、混着精液的前液，所到之处都会在地板上留下一片狼藉 ${he} goes${canAchieveErection(child) ? `, along with ${his} shaft and legs whenever ${he} is erect` : ``}. `;
			} else if (child.balls >= 25) {
				r += `从${his}的阴茎尖端流出的持续不断的液体中，现在有一部分变成了白色，这证明了${his}那巨大的睾丸能产生多少精液，以及它们多么渴望释放。`;
			} else if (child.balls >= 10) {
				r += `${He} 精液分泌如此之多，以至于 ${his} 的阴茎无法控制地在 ${he} 走动时不断滴出前列腺液，在 ${him} �身後留下一串水滴。 `;
			}

			if (child.prostate > 2) {
				r += `${His}的精液有一种明显的清澈感，因为${his}过度受刺激的前列腺产生了大量前列腺液。`;
			}

			if (child.physicalAge <= 3) {
				if (child.balls >= 25) {
					if (canWalk(child)) {
						r += `${His} 的睾丸过于巨大，${him} 移动起来都很困难。 `;
						if (child.muscles > 95) {
							r += `然而，${he}体格如此健壮，${he}得费一番力气才能应付，用${his}条手臂支撑着对方。`;
						} else if (child.muscles > 30) {
							r += `${He}几乎无法独自靠${his}双脚站稳，通常走路时只能以${he}所能的任何方式托着${his}睾丸。 `;
						} else if (child.muscles > 5) {
							r += `${He}需要搀扶才能站到${his}双脚上，只要${he}做得到，就会尽量把${his}巨大的睾丸搁在地上。 `;
						} else {
							r += `${He} 无法独自用 ${his} 双脚站起，更愿意保持坐着，这样 ${his} 巨大的睾丸就不会把 ${him} 压得那么沉。 `;
						}
					} else if (child.balls >= 100) {
						r += `${His}的每个睾丸都使${him}相形见绌，让${him}几乎全是睾丸。 `;
					} else {
						r += `${His} 的每颗睾丸都比 ${his} 的躯干还大，使 ${him} 几乎完全由睾丸构成。 `;
					}

					if (child.balls > 90) {
						if (V.ballsAccessibility) {
							r += `对${him}来说幸运的是，顶层公寓已适应日常生活，配有球 `;
						} else {
							r += `${He}在你的顶层公寓里生活得很困难，因为这里并非为拥有睾丸的${girl}设计的 `;
						}
						r += `比标准门道更宽。 `;
					}
				}
			} else if (child.physicalAge <= 12) {
				if (child.balls >= 25) {
					if (canWalk(child)) {
						r += `${His} 的睾丸过于巨大，${him} 移动起来都很困难。 `;
						if (child.muscles > 95) {
							r += `然而，${he}体格如此健壮，${he}得费一番力气才能应付，用${his}条手臂支撑着对方。`;
						} else if (child.muscles > 30) {
							r += `${He}几乎无法独自靠${his}双脚站稳，通常走路时只能以${he}所能的任何方式托着${his}睾丸。 `;
						} else if (child.muscles > 5) {
							r += `${He}需要搀扶才能站到${his}双脚上，只要${he}做得到，就会尽量把${his}巨大的睾丸搁在地上。 `;
						} else {
							r += `${He} 无法独自用 ${his} 双脚站起，更愿意保持坐着，这样 ${his} 巨大的睾丸就不会把 ${him} 压得那么沉。 `;
						}
					} else if (child.balls >= 100) {
						r += `${His} 的睾丸每个几乎都和${him}一样大，使${him}大部分都是睾丸。 `;
					} else {
						r += `${His}的每颗睾丸都几乎和${his}的躯干一样大，使${his}的体重有相当一部分是睾丸。 `;
					}

					if (child.balls > 90) {
						if (V.ballsAccessibility) {
							r += `对${him}来说幸运的是，顶层公寓已适应日常生活，配有球 `;
						} else {
							r += `${He}在你的顶层公寓里生活得很困难，因为这里并非为拥有睾丸的${girl}设计的 `;
						}
						r += `比标准门道更宽。 `;
					}
				}
			} else {
				if (child.balls >= 25) {
					if (canWalk(child)) {
						r += `${His} 的睾丸过于巨大，${him} 移动起来都很困难。 `;
						if (child.muscles > 95) {
							r += `然而，${he}体格如此健壮，${he}得费一番力气才能应付，用${his}条手臂支撑着对方。`;
						} else if (child.muscles > 30) {
							r += `${He}几乎无法独自靠${his}双脚站稳，通常走路时只能以${he}所能的任何方式托着${his}睾丸。 `;
						} else if (child.muscles > 5) {
							r += `${He}需要搀扶才能站到${his}双脚上，只要${he}做得到，就会尽量把${his}巨大的睾丸搁在地上。 `;
						} else {
							r += `${He} 无法独自用 ${his} 双脚站起，更愿意保持坐着，这样 ${his} 巨大的睾丸就不会把 ${him} 压得那么沉。 `;
						}
					} else if (child.balls >= 100) {
						r += `合起来，${his} 的睾丸几乎和 ${him} 一样大，使 ${him} 大约有半个睾丸大。 `;
					} else {
						r += `合在一起，${his}的睾丸几乎和${his}的躯干一样大，使${him}大约只有半个睾丸大小。 `;
					}

					if (child.balls > 90) {
						if (V.ballsAccessibility) {
							r += `对${him}来说幸运的是，顶层公寓已适应日常生活，配有球 `;
						} else {
							r += `${He}在你的顶层公寓里生活得很困难，因为这里并非为拥有睾丸的${girl}设计的 `;
						}
						r += `比标准门道更宽。 `;
					}
				}
			}

			if (child.foreskin > 0) {
				if (child.foreskin - child.dick < -1) {
					r += `${His}的龟头太大了，不适合${his}的包皮，这可能是因为最近阴茎增长，包皮还没来得及伸展以适应。 `;
					if (canAchieveErection(child) && (child.devotion > 20 || child.aphrodisiacs > 0 || child.inflationType === "aphrodisiac" || child.drugs === "priapism agents")) {
						r += `皮肤被拉伸得不舒服，露出的一点勃起的阴茎头因被挤压得太紧而呈现出愤怒的颜色。`;
					} else if (canAchieveErection(child)) {
						r += `${He} 目前没有勃起，但勃起可能会让 ${him} 非常不舒服。`;
					} else {
						r += `幸运的是，对 ${him} 而言，${he} 无法勃起，因此这只会让 ${him} 感到不舒服。 `;
					}
				} else if (child.foreskin - child.dick < 0) {
					r += `${His} 的包皮被 ${his} 的龟头拉伸了，可能是由于最近阴茎增长，它还没来得及适应。`;
					if (canAchieveErection(child) && (child.devotion > 20 || child.aphrodisiacs > 0 || child.inflationType === "aphrodisiac" || child.drugs === "priapism agents")) {
						r += `${His} 阴茎勃起让那里的皮肤绷紧了。`;
					} else if (canAchieveErection(child)) {
						r += `${He} 目前没有竖起，但勃起可能会让 ${him} 稍微感到不舒服。`;
					} else {
						r += `幸运的是，对 ${him} 而言，${he} 无法勃起，所以这种状态看起来只是有些奇怪。 `;
					}
				} else if (child.foreskin - child.dick > 0) {
					r += `${His}的包皮似乎太大了，不适合${his}的阴茎，这可能是由于最近的阴茎萎缩所致。 `;
					if (canAchieveErection(child) && (child.devotion > 20 || child.aphrodisiacs > 0 || child.inflationType === "aphrodisiac" || child.drugs === "priapism agents")) {
						r += `${His} 的 erection 无法完全收回，不过它足够松弛，以至于看起来并不难受。`;
					} else if (canAchieveErection(child)) {
						r += `${He}目前没有竖起，使得${his}的阴茎看起来萎缩了。`;
					} else {
						r += `${He}硬不起来，使${his}的龟头看起来干瘪萎缩。 `;
					}
				} else if (child.foreskin - child.dick > 1) {
					r += `${His} 的包皮对 ${his} 的阴茎来说太大了，可能是最近阴茎萎缩导致的。`;
					if (canAchieveErection(child) && (child.devotion > 20 || child.aphrodisiacs > 0 || child.inflationType === "aphrodisiac" || child.drugs === "priapism agents")) {
						r += `${His}的勃起完全无法收回，尽管它足够松弛，看起来并不难受。但高潮时，很可能会流出一滩液体。`;
					} else if (canAchieveErection(child)) {
						r += `${He} 目前没有勃起，因此多余的皮肤无力地垂落在 ${his} 的龟头下方。 `;
					} else {
						r += `${He} 无法勃起，因此多余的皮肤无力地垂在 ${his} 龟头旁。 `;
					}
				}
			}

			if (child.dick < 3 && child.balls > 5) {
				r += `${His} 的阴茎足够小，以至于在软的时候不会垂到 ${his} 巨大的阴囊底部。`;
			} else if (child.dick < 2 && child.balls > 4) {
				r += `${His}的阴茎太小了，以至于在软的时候，它甚至不会垂到${his}巨大的阴囊底部。`;
			} else if (child.dick < 1 && child.balls > 3) {
				r += `${His}的阴茎太小，几乎无法从${his}丰满的阴囊中突出。 `;
			}
			if (!canAchieveErection(child)) {
				r.push(`由于 ${he} 无法勃起，${his} 的插入技巧无关紧要。`);
			} else if (child.skill.penetrative >= 100) {
				r.push(`${He} 是插入式性行为方面的<span class="skill">大师。</span>`);
			} else if (child.skill.penetrative > 60) {
				r.push(`${He} 是<span class="skill">插入式性行为方面的专家。</span>`);
			} else if (child.skill.penetrative > 30) {
				r.push(`${He} <span class="skill">擅长刺入他人。</span>`);
			} else if (child.skill.penetrative > 10) {
				r.push(`${He} <span class="skill">拥有关于插入他人的基础知识。</span>`);
			} else {
				r.push(`${He} 没有插入技巧。`);
			}
		} else if (child.vagina === -1) {
			if (!child.scrotum) {
				r += `${He} 有 ${V.seeDicks > 0 ? `no penis and ` : ``}没有阴道，只有光滑的 ${child.skin} 皮肤上的一个小孔 ${hasBothLegs(child) ? `between ${his} legs` : `at the base of ${his} hips`}. `;
			} else {
				r += `${He} 有 ${V.seeDicks > 0 ? `no penis and ` : ``}no vagina, just a tiny hole above `;

				switch (child.balls) {
					case 6:
						r += `一对巨大且明显不自然的睾丸${V.showDickCMs ? `, about ${ballsToEitherUnit(child.balls)} long` : ``}. `;
						break;
					case 5:
						r += `一对巨大的睾丸${V.showDickCMs ? `, about ${ballsToEitherUnit(child.balls)} long` : ``}. `;
						break;
					case 4:
						r += `一对大睾丸${V.showDickCMs ? `, about ${ballsToEitherUnit(child.balls)} long` : ``}. `;
						break;
					case 3:
						r += `一对普通的睾丸${V.showDickCMs ? `, about ${ballsToEitherUnit(child.balls)} long` : ``}. `;
						break;
					case 2:
						r += `一对小巧的睾丸${V.showDickCMs ? `, about ${ballsToEitherUnit(child.balls)} long` : ``}. `;
						break;
					case 1:
						r += `阴囊只留下一丝柔软的痕迹，因为${his}的睾丸太小，已经缩回${his}的腹腔里。 `;
						break;
					case 0:
						r += `光滑的${child.skin}皮肤。`;
						break;
					default:
						r += `一对肥大且明显不自然的睾丸${V.showDickCMs ? `, about ${ballsToEitherUnit(child.balls)} long` : ``}，现代生长激素治疗的真正杰作。`;
						break;
				}
			}

			if (child.balls > 0 && child.scrotum > 0) {
				if (child.balls > 90) {
					if (scrotalFullness < -1) {
						r += `${His}可怜的阴囊被灌得过满，痛苦难当，看起来随时会爆裂。${He}一定时刻都在疼痛中。`;
					} else if (scrotalFullness === -1) {
						r += `${His}可怜的阴囊被灌得太满，每一根细小的血管都清晰可见。${He}一定时刻都在不适中。`;
					} else if (scrotalFullness === 0) {
						r += `${His} 舒适的阴囊让它们能够大幅下垂 ${hasBothLegs(child) ? `between ${his} legs` : `from ${his} legless torso`}. `;
					} else {
						r += `他们的体重和体型已经把${his}的阴囊向下拉伸，以至于他们 ${hasBothLegs(child) ? `drag along the floor` : `hang far from ${his} legless torso`}. `;
					}
				} else if (child.balls > 20) {
					if (scrotalFullness < -1) {
						r += `${His} 可怜的阴囊被痛苦地撑得又满又紧。${He} 一定处于持续的痛苦中。 `;
					} else if (scrotalFullness === -1) {
						r += `${His}可怜的阴囊被灌得太满，每一根细小的血管都清晰可见。${He}一定时刻都在不适中。`;
					} else if (scrotalFullness === 0) {
						r += `${His} 舒适的阴囊让它们能够大幅下垂 ${hasBothLegs(child) ? `between ${his} legs` : `from ${his} legless torso`}. `;
					} else {
						r += `它们的重量和尺寸将${his}的阴囊向下拉长，使其垂坠${hasBothLegs(child) ? `to ${his} knees` : `quite the distance from ${his} legless torso`}. `;
					}
				} else if (child.balls > 5) {
					if (scrotalFullness < -1) {
						r += `${His} 可怜的阴囊胀得太满，每一条小血管都清晰可见。${He} 一定痛苦不堪。 `;
					} else if (scrotalFullness === -1) {
						r += `紧绷的阴囊将它们固定在${his}根部，几乎不允许它们活动。 `;
					} else if (scrotalFullness === 0) {
						r += `${His} 舒适的阴囊让它们能够大幅下垂 ${hasBothLegs(child) ? `between ${his} legs` : `from ${his} legless torso`}. `;
					} else {
						r += `其重量将${his}阴囊向下拉伸，使其垂吊着${hasBothLegs(child) ? `halfway to ${his} knees` : `some distance from ${his} legless torso`}. `;
					}
				} else if (child.balls > 3) {
					if (scrotalFullness < -1) {
						r += `它们对${his}小小的阴囊来说太大了，阴囊被紧紧绷在每个蛋上。 `;
					} else if (scrotalFullness === -1) {
						r += `紧绷的阴囊将它们固定在${his}根部，几乎不允许它们活动。 `;
					} else if (scrotalFullness === 0) {
						r += `${His}柔软的阴囊让它们能舒适地休息 ${hasBothLegs(child) ? `between ${his} legs` : `beneath ${his} legless torso`}. `;
					} else {
						r += `${He}有着松弛下垂的阴囊，使他们能够摆动${hasBothLegs(child) ? `between ${his} legs` : `from ${his} legless torso`}. `;
					}
				} else if (child.balls > 1) {
					if (scrotalFullness === -1) {
						r += `它们被一个非常小的阴囊紧紧裹住，使它们变成一处柔软的小凸起。`;
					} else if (scrotalFullness === 0) {
						r += `${His}舒适的小阴囊让它们得以柔软地安放。 `;
					} else {
						r += `他们几乎被${his}巨大柔软的阴囊吞没，那阴囊因缺乏适当填充而起皱。 `;
					}
				} else {
					if (scrotalFullness === 0) {
						r += `${He} 有柔软的小小阴囊痕迹。 `;
					} else {
						r += `他们让${his}的阴囊变得柔软而空荡。 `;
					}
				}
			}

			if (child.physicalAge <= 3) {
				if (child.balls >= 25) {
					if (canWalk(child)) {
						r += `${His} 的睾丸过于巨大，${him} 移动起来都很困难。 `;
						if (child.muscles > 95) {
							r += `然而，${he}体格如此健壮，${he}得费一番力气才能应付，用${his}条手臂支撑着对方。`;
						} else if (child.muscles > 30) {
							r += `${He}几乎无法独自靠${his}双脚站稳，通常走路时只能以${he}所能的任何方式托着${his}睾丸。 `;
						} else if (child.muscles > 5) {
							r += `${He}需要搀扶才能站到${his}双脚上，只要${he}做得到，就会尽量把${his}巨大的睾丸搁在地上。 `;
						} else {
							r += `${He} 无法独自用 ${his} 双脚站起，更愿意保持坐着，这样 ${his} 巨大的睾丸就不会把 ${him} 压得那么沉。 `;
						}
					} else if (child.balls >= 100) {
						r += `${His}的每个睾丸都使${him}相形见绌，让${him}几乎全是睾丸。 `;
					} else {
						r += `${His} 的每颗睾丸都比 ${his} 的躯干还大，使 ${him} 几乎完全由睾丸构成。 `;
					}

					if (child.balls > 90) {
						if (V.ballsAccessibility) {
							r += `对${him}来说幸运的是，顶层公寓已适应日常生活，配有球 `;
						} else {
							r += `${He}在你的顶层公寓里生活得很困难，因为这里并非为拥有睾丸的${girl}设计的 `;
						}
						r += `比标准门道更宽。 `;
					}
				}
			} else if (child.physicalAge <= 12) {
				if (child.balls >= 25) {
					if (canWalk(child)) {
						r += `${His} 的睾丸过于巨大，${him} 移动起来都很困难。 `;
						if (child.muscles > 95) {
							r += `然而，${he}体格如此健壮，${he}得费一番力气才能应付，用${his}条手臂支撑着对方。`;
						} else if (child.muscles > 30) {
							r += `${He}几乎无法独自靠${his}双脚站稳，通常走路时只能以${he}所能的任何方式托着${his}睾丸。 `;
						} else if (child.muscles > 5) {
							r += `${He}需要搀扶才能站到${his}双脚上，只要${he}做得到，就会尽量把${his}巨大的睾丸搁在地上。 `;
						} else {
							r += `${He} 无法独自用 ${his} 双脚站起，更愿意保持坐着，这样 ${his} 巨大的睾丸就不会把 ${him} 压得那么沉。 `;
						}
					} else if (child.balls >= 100) {
						r += `${His}的睾丸每个都几乎和${him}一样大，让${him}差不多主要就是睾丸了。`;
					} else {
						r += `${His}的睾丸每个几乎和${his}的躯干一样大，使${him}身体大部分都是睾丸。 `;
					}

					if (child.balls > 90) {
						if (V.ballsAccessibility) {
							r += `对${him}来说幸运的是，顶层公寓已适应日常生活，配有球 `;
						} else {
							r += `${He}在你的顶层公寓里生活得很困难，因为这里并非为拥有睾丸的${girl}设计的 `;
						}
						r += `比标准门道更宽。 `;
					}
				}
			} else {
				if (child.balls >= 25) {
					if (canWalk(child)) {
						r += `${His} 的睾丸过于巨大，${him} 移动起来都很困难。 `;
						if (child.muscles > 95) {
							r += `然而，${he}体格如此健壮，${he}得费一番力气才能应付，用${his}条手臂支撑着对方。`;
						} else if (child.muscles > 30) {
							r += `${He}几乎无法独自靠${his}双脚站稳，通常走路时只能以${he}所能的任何方式托着${his}睾丸。 `;
						} else if (child.muscles > 5) {
							r += `${He}需要搀扶才能站到${his}双脚上，只要${he}做得到，就会尽量把${his}巨大的睾丸搁在地上。 `;
						} else {
							r += `${He} 无法独自用 ${his} 双脚站起，更愿意保持坐着，这样 ${his} 巨大的睾丸就不会把 ${him} 压得那么沉。 `;
						}
					} else if (child.balls >= 100) {
						r += `合起来，${his} 的睾丸几乎和 ${him} 一样大，使 ${him} 大约有半个睾丸大。 `;
					} else {
						r += `合在一起，${his}的睾丸几乎和${his}的躯干一样大，使${him}大约只有半个睾丸大小。 `;
					}

					if (child.balls > 90) {
						if (V.ballsAccessibility) {
							r += `对${him}来说幸运的是，顶层公寓已适应日常生活，配有球 `;
						} else {
							r += `${He}在你的顶层公寓里生活得很困难，因为这里并非为拥有睾丸的${girl}设计的 `;
						}
						r += `比标准门道更宽。 `;
					}
				}
			}

			if (child.prostate > 2) {
				r += `${his}胯部上方因${his}的前列腺植入物而微微隆起。一股前列腺液不断从洞口滴流而出；${his}人工过度活跃的前列腺让${him}一直如此。 `;
			} else if (child.prostate > 1) {
				r += `${He}的洞口挂着一串前列腺液；${his}人为过度活跃的前列腺让${him}一直如此。 `;
			}

			if (child.aphrodisiacs > 0 || child.inflationType === "aphrodisiac") {
				r += `春药让${him}如此发情，以至于有一个 ${child.prostate > 1 ? `constant flow of precum leaking from` : `little precum beading at`} the hole. `;
			} else if (child.energy > 95) {
				r += `作为一个花痴，${he}几乎总是有一个 ${child.prostate > 1 ? `constant flow of precum leaking from` : `little precum forming at`} the hole. `;
			} else if (child.fetishKnown) {
				if (child.fetishStrength > 60) {
					switch (child.fetish) {
						case "buttslut":
							r += `根据 ${child.prostate > 1 ? `constant flow of precum leaking from` : `little precum forming at`} 那个小孔，${he} 大概正幻想被肛交。 `;
							break;
						case "cumslut":
							r += `根据 ${child.prostate > 1 ? `constant flow of precum leaking from` : `little precum forming at`} 那个洞，${he} 大概正幻想着被口交。 `;
							break;
						case "humiliation":
							r += `根据 ${child.prostate > 1 ? `constant flow of precum leaking from` : `little precum forming at`} 那个洞，${he} 大概正幻想着被羞辱。 `;
							break;
						case "submissive":
							r += `根据 ${child.prostate > 1 ? `constant flow of precum leaking from` : `little precum forming at`} 那个洞，${he} 大概正幻想着臣服。 `;
							break;
						case "dom":
							r += `根据 ${child.prostate > 1 ? `constant flow of precum leaking from` : `little precum forming at`} 那个洞，${he} 大概正幻想着支配他人。 `;
							break;
						case "masochist":
							r += `根据 ${child.prostate > 1 ? `constant flow of precum leaking from` : `little precum forming at`} 那个洞，${he} 大概正幻想着疼痛。 `;
							break;
						case "sadist":
							r += `根据 ${child.prostate > 1 ? `constant flow of precum leaking from` : `little precum forming at`} 那个洞，${he} 大概正幻想着伤害某人。 `;
							break;
						case "pregnancy":
							r += `根据 ${child.prostate > 1 ? `constant flow of precum leaking from` : `little precum forming at`} 那个洞，${he} 大概正幻想着让某人怀孕。 `;
							break;
						case "boobs":
							r += `根据 ${child.prostate > 1 ? `constant flow of precum leaking from` : `little precum forming at`} 那个洞，${he} 大概正幻想着乳房。 `;
							break;
					}
				}
			}

			if (child.prostate > 2) {
				r += `这个洞通常几乎看不见，当${he}达到高潮并从这里射出大量 cumshot 时，这令人完全震惊。`;
			} else if (child.balls !== 0) {
				r += `这个洞通常几乎看不见，当${he}高潮并从这里射精时，会让人感到非常惊讶。 `;
			} else if (child.prostate !== 0) {
				r += `这个洞通常几乎看不见，不过当${he}达到高潮时，它会渗出一些水样的液体。`;
			}

			if (child.balls >= 50) {
				r += `${His}的睾丸又大又敏感，以至于${he}几乎无法移动而不停下来，让一阵阵战栗顺着${his}的身体传遍全身。要非常克制才能不把里面的内容物以大股的喷射状释放到${his}的睾丸上。`;
			} else if (child.balls >= 37) {
				r += `${His}持续不断的精液混合的前列腺液从 ${his}的睾丸流下，在 ${he}走动时到处留下污渍。 `;
			} else if (child.balls >= 25) {
				r += `从洞中不断流出的液体中，现在有一部分变白了，这是对${his}巨大睾丸产生大量精液以及它们渴望释放的证明。 `;
			} else if (child.balls >= 10) {
				r += `${He} 精液分泌如此之多，以至于 ${his} 的阴茎无法控制地在 ${he} 走动时不断滴出前列腺液，在 ${him} �身後留下一串水滴。 `;
			}

			if (child.prostate > 2) {
				r += `${His}的精液有一种明显的清澈感，因为${his}过度受刺激的前列腺产生了大量前列腺液。`;
			}

			if (child.balls > 0 && child.vasectomy) {
				r += `${He}因为${his}做了输精管切除术，所以射出的精液中没有精子。 `;
			} else if (child.balls > 0 && child.ballType === "sterile") {
				r += `${He} 不再产生精子，因此 ${his} 的精液失去了效力。 `;
			}
		} else if (child.balls > 0) {
			if (child.scrotum !== 0) {
				r += `${He}没有阴茎，只有一个小小的孔在 `;

				switch (child.balls) {
					case 6:
						r += `一对巨大且明显不自然的睾丸${V.showDickCMs ? `, about ${ballsToEitherUnit(child.balls)} long` : ``}. `;
						break;
					case 5:
						r += `一对巨大的睾丸${V.showDickCMs ? `, about ${ballsToEitherUnit(child.balls)} long` : ``}. `;
						break;
					case 4:
						r += `一对大睾丸${V.showDickCMs ? `, about ${ballsToEitherUnit(child.balls)} long` : ``}. `;
						break;
					case 3:
						r += `一对普通的睾丸${V.showDickCMs ? `, about ${ballsToEitherUnit(child.balls)} long` : ``}. `;
						break;
					case 2:
						r += `一对小巧的睾丸${V.showDickCMs ? `, about ${ballsToEitherUnit(child.balls)} long` : ``}. `;
						break;
					case 1:
						r += `阴囊只留下一丝柔软的痕迹，因为${his}的睾丸太小，已经缩回${his}的腹腔里。 `;
						break;
					case 0:
						r += `光滑的${child.skin}皮肤。`;
						break;
					default:
						r += `一对肥大且明显不自然的睾丸${V.showDickCMs ? `, about ${ballsToEitherUnit(child.balls)} long` : ``}，现代生长激素治疗的真正杰作。`;
						break;
				}

				if (child.balls > 0 && child.scrotum > 0) {
					if (child.balls > 90) {
						if (scrotalFullness < -1) {
							r += `${His}可怜的阴囊被灌得过满，痛苦难当，看起来随时会爆裂。${He}一定时刻都在疼痛中。`;
						} else if (scrotalFullness === -1) {
							r += `${His}可怜的阴囊被灌得太满，每一根细小的血管都清晰可见。${He}一定时刻都在不适中。`;
						} else if (scrotalFullness === 0) {
							r += `${His} 舒适的阴囊让它们能够大幅下垂 ${hasBothLegs(child) ? `between ${his} legs` : `from ${his} legless torso`}. `;
						} else {
							r += `他们的体重和体型已经把${his}的阴囊向下拉伸，以至于他们 ${hasBothLegs(child) ? `drag along the floor` : `hang far from ${his} legless torso`}. `;
						}
					} else if (child.balls >= 20) {
						if (scrotalFullness < -1) {
							r += `${His} 可怜的阴囊被痛苦地撑得又满又紧。${He} 一定处于持续的痛苦中。 `;
						} else if (scrotalFullness === -1) {
							r += `${His}可怜的阴囊被灌得太满，每一根细小的血管都清晰可见。${He}一定时刻都在不适中。`;
						} else if (scrotalFullness === 0) {
							r += `${His} 舒适的阴囊让它们能够大幅下垂 ${hasBothLegs(child) ? `between ${his} legs` : `from ${his} legless torso`}. `;
						} else {
							r += `它们的重量和尺寸将${his}的阴囊向下拉长，使其垂坠${hasBothLegs(child) ? `to ${his} knees` : `quite the distance from ${his} legless torso`}. `;
						}
					} else if (child.balls > 5) {
						if (scrotalFullness < -1) {
							r += `${His} 可怜的阴囊胀得太满，每一条小血管都清晰可见。${He} 一定痛苦不堪。 `;
						} else if (scrotalFullness === -1) {
							r += `紧绷的阴囊将它们固定在${his}根部，几乎不允许它们活动。 `;
						} else if (scrotalFullness === 0) {
							r += `${His} 舒适的阴囊让它们能够大幅下垂 ${hasBothLegs(child) ? `between ${his} legs` : `from ${his} legless torso`}. `;
						} else {
							r += `其重量将${his}阴囊向下拉伸，使其垂吊着${hasBothLegs(child) ? `halfway to ${his} knees` : `some distance from ${his} legless torso`}. `;
						}
					} else if (child.balls > 3) {
						if (scrotalFullness < -1) {
							r += `它们对${his}小小的阴囊来说太大了，阴囊被紧紧绷在每个蛋上。 `;
						} else if (scrotalFullness === -1) {
							r += `紧绷的阴囊将它们固定在${his}根部，几乎不允许它们活动。 `;
						} else if (scrotalFullness === 0) {
							r += `${His}柔软的阴囊让它们能舒适地休息 ${hasBothLegs(child) ? `between ${his} legs` : `beneath ${his} legless torso`}. `;
						} else {
							r += `${He}有着松弛下垂的阴囊，使他们能够摆动${hasBothLegs(child) ? `between ${his} legs` : `from ${his} legless torso`}. `;
						}
					} else if (child.balls > 1) {
						if (scrotalFullness === -1) {
							r += `它们被一个非常小的阴囊紧紧裹住，使它们变成一处柔软的小凸起。`;
						} else if (scrotalFullness === 0) {
							r += `${His}舒适的小阴囊让它们得以柔软地安放。 `;
						} else {
							r += `他们几乎被${his}巨大柔软的阴囊吞没，那阴囊因缺乏适当填充而起皱。 `;
						}
					} else {
						if (scrotalFullness === 0) {
							r += `${He} 有柔软的小小阴囊痕迹。 `;
						} else {
							r += `他们让${his}的阴囊变得柔软而空荡。 `;
						}
					}
				}

				if (child.physicalAge <= 3) {
					if (child.balls >= 25) {
						if (canWalk(child)) {
							r += `${His} 的睾丸过于巨大，${him} 移动起来都很困难。 `;
							if (child.muscles > 95) {
								r += `然而，${he}体格如此健壮，${he}得费一番力气才能应付，用${his}条手臂支撑着对方。`;
							} else if (child.muscles > 30) {
								r += `${He}几乎无法独自靠${his}双脚站稳，通常走路时只能以${he}所能的任何方式托着${his}睾丸。 `;
							} else if (child.muscles > 5) {
								r += `${He}需要搀扶才能站到${his}双脚上，只要${he}做得到，就会尽量把${his}巨大的睾丸搁在地上。 `;
							} else {
								r += `${He} 无法独自用 ${his} 双脚站起，更愿意保持坐着，这样 ${his} 巨大的睾丸就不会把 ${him} 压得那么沉。 `;
							}
						} else if (child.balls >= 100) {
							r += `${His}的每个睾丸都使${him}相形见绌，让${him}几乎全是睾丸。 `;
						} else {
							r += `${His} 的每颗睾丸都比 ${his} 的躯干还大，使 ${him} 几乎完全由睾丸构成。 `;
						}

						if (child.balls > 90) {
							if (V.ballsAccessibility) {
								r += `对${him}来说幸运的是，顶层公寓已适应日常生活，配有球 `;
							} else {
								r += `${He}在你的顶层公寓里生活得很困难，因为这里并非为拥有睾丸的${girl}设计的 `;
							}
							r += `比标准门道更宽。 `;
						}
					}
				} else if (child.physicalAge <= 12) {
					if (child.balls >= 25) {
						if (canWalk(child)) {
							r += `${His} 的睾丸过于巨大，${him} 移动起来都很困难。 `;
							if (child.muscles > 95) {
								r += `然而，${he}体格如此健壮，${he}得费一番力气才能应付，用${his}条手臂支撑着对方。`;
							} else if (child.muscles > 30) {
								r += `${He}几乎无法独自靠${his}双脚站稳，通常走路时只能以${he}所能的任何方式托着${his}睾丸。 `;
							} else if (child.muscles > 5) {
								r += `${He}需要搀扶才能站到${his}双脚上，只要${he}做得到，就会尽量把${his}巨大的睾丸搁在地上。 `;
							} else {
								r += `${He} 无法独自用 ${his} 双脚站起，更愿意保持坐着，这样 ${his} 巨大的睾丸就不会把 ${him} 压得那么沉。 `;
							}
						} else if (child.balls >= 100) {
							r += `${His}的睾丸每个都几乎和${him}一样大，让${him}差不多主要就是睾丸了。`;
						} else {
							r += `${His}的睾丸每个几乎和${his}的躯干一样大，使${him}身体大部分都是睾丸。 `;
						}

						if (child.balls > 90) {
							if (V.ballsAccessibility) {
								r += `对${him}来说幸运的是，顶层公寓已适应日常生活，配有球 `;
							} else {
								r += `${He}在你的顶层公寓里生活得很困难，因为这里并非为拥有睾丸的${girl}设计的 `;
							}
							r += `比标准门道更宽。 `;
						}
					}
				} else {
					if (child.balls >= 25) {
						if (canWalk(child)) {
							r += `${His} 的睾丸过于巨大，${him} 移动起来都很困难。 `;
							if (child.muscles > 95) {
								r += `然而，${he}体格如此健壮，${he}得费一番力气才能应付，用${his}条手臂支撑着对方。`;
							} else if (child.muscles > 30) {
								r += `${He}几乎无法独自靠${his}双脚站稳，通常走路时只能以${he}所能的任何方式托着${his}睾丸。 `;
							} else if (child.muscles > 5) {
								r += `${He}需要搀扶才能站到${his}双脚上，只要${he}做得到，就会尽量把${his}巨大的睾丸搁在地上。 `;
							} else {
								r += `${He} 无法独自用 ${his} 双脚站起，更愿意保持坐着，这样 ${his} 巨大的睾丸就不会把 ${him} 压得那么沉。 `;
							}
						} else if (child.balls >= 100) {
							r += `合起来，${his} 的睾丸几乎和 ${him} 一样大，使 ${him} 大约有半个睾丸大。 `;
						} else {
							r += `合在一起，${his}的睾丸几乎和${his}的躯干一样大，使${him}大约只有半个睾丸大小。 `;
						}

						if (child.balls > 90) {
							if (V.ballsAccessibility) {
								r += `对${him}来说幸运的是，顶层公寓已适应日常生活，配有球 `;
							} else {
								r += `${He}在你的顶层公寓里生活得很困难，因为这里并非为拥有睾丸的${girl}设计的 `;
							}
							r += `比标准门道更宽。 `;
						}
					}
				}

				if (child.prostate > 2) {
					r += `The area above ${his} 胯部微微隆起，源于 ${his} prostate implant. A constant dribble of precum streams from the hole and down ${his} testicles; ${his} artificially hyperactive prostate keeps ${him} that way. `;
				} else if (child.prostate > 1) {
					r += `${He}的洞口垂下一串前液，淌到${his}的睾丸上；${his}人为过度活跃的前列腺让${him}一直如此。 `;
				}

				if (child.aphrodisiacs > 0 || child.inflationType === "aphrodisiac") {
					r += `春药让${him}如此发情，以至于有一个 ${child.prostate > 1 ? `constant flow of precum leaking from` : `little precum beading at`} the hole. `;
				} else if (child.energy > 95) {
					r += `作为一个花痴，${he}几乎总是有一个 ${child.prostate > 1 ? `constant flow of precum leaking from` : `little precum forming at`} the hole. `;
				} else if (child.fetishKnown) {
					if (child.fetishStrength > 60) {
						switch (child.fetish) {
							case "buttslut":
								r += `根据 ${child.prostate > 1 ? `constant flow of precum leaking from` : `little precum forming at`} 那个小孔，${he} 大概正幻想被肛交。 `;
								break;
							case "cumslut":
								r += `根据 ${child.prostate > 1 ? `constant flow of precum leaking from` : `little precum forming at`} 那个洞，${he} 大概正幻想着被口交。 `;
								break;
							case "humiliation":
								r += `根据 ${child.prostate > 1 ? `constant flow of precum leaking from` : `little precum forming at`} 那个洞，${he} 大概正幻想着被羞辱。 `;
								break;
							case "submissive":
								r += `根据 ${child.prostate > 1 ? `constant flow of precum leaking from` : `little precum forming at`} 那个洞，${he} 大概正幻想着臣服。 `;
								break;
							case "dom":
								r += `根据 ${child.prostate > 1 ? `constant flow of precum leaking from` : `little precum forming at`} 那个洞，${he} 大概正幻想着支配他人。 `;
								break;
							case "masochist":
								r += `根据 ${child.prostate > 1 ? `constant flow of precum leaking from` : `little precum forming at`} 那个洞，${he} 大概正幻想着疼痛。 `;
								break;
							case "sadist":
								r += `根据 ${child.prostate > 1 ? `constant flow of precum leaking from` : `little precum forming at`} 那个洞，${he} 大概正幻想着伤害某人。 `;
								break;
							case "pregnancy":
								r += `根据 ${child.prostate > 1 ? `constant flow of precum leaking from` : `little precum forming at`} 那个洞，${he} 大概正幻想着让某人怀孕。 `;
								break;
							case "boobs":
								r += `根据 ${child.prostate > 1 ? `constant flow of precum leaking from` : `little precum forming at`} 那个洞，${he} 大概正幻想着乳房。 `;
								break;
						}
					}
				}

				if (child.prostate > 2) {
					r += `这个洞通常几乎看不见，当${he}达到高潮并从这里射出大量 cumshot 时，这令人完全震惊。`;
				} else if (child.balls !== 0) {
					r += `这个洞通常几乎看不见，当${he}高潮并从这里射精时，会让人感到非常惊讶。 `;
				} else if (child.prostate !== 0) {
					r += `这个洞通常几乎看不见，不过当${he}达到高潮时，它会渗出一些水样的液体。`;
				}

				if (child.balls >= 50) {
					r += `${His}的睾丸又大又敏感，以至于${he}几乎无法移动而不停下来，让一阵阵战栗顺着${his}的身体传遍全身。要非常克制才能不把里面的内容物以大股的喷射状释放到${his}的睾丸上。`;
				} else if (child.balls >= 37) {
					r += `${His}持续不断的精液混合的前列腺液从 ${his}的睾丸流下，在 ${he}走动时到处留下污渍。 `;
				} else if (child.balls >= 25) {
					r += `从洞中不断流出的液体中，现在有一部分变白了，这是对${his}巨大睾丸产生大量精液以及它们渴望释放的证明。 `;
				} else if (child.balls >= 10) {
					r += `${He} 精液分泌如此之多，以至于 ${his} 的阴茎无法控制地在 ${he} 走动时不断滴出前列腺液，在 ${him} �身後留下一串水滴。 `;
				}

				if (child.prostate > 2) {
					r += `${His}的精液有一种明显的清澈感，因为${his}过度受刺激的前列腺产生了大量前列腺液。`;
				}
			} else {
				if (child.prostate > 2) {
					r += `由于 ${his} 前列腺植入物，${his} 胯部上方的区域微微隆起。 `;
				}
			}
		}

		if (!child.prostate) {
			if (child.dick > 0 || child.balls > 0) {
				if (child.genes === "XY") {
					r += `虽然外表看不出来，但 ${his} 的前列腺已被切除， `;
				} else {
					r += `${He} 没有前列腺， `;
				}
				r += `给予${his}的射精更少的肉体${child.anus !== 0 ? ` and reducing the stimulation ${he} feels during anal sex` : ``}. `;
			}
		}

		if (V.showBodyMods) {
			r += tats.dick(child);
			r += piercings.dick(child);
		}
		r += App.Desc.brand(child, "penis");
		r += App.Desc.brand(child, "testicle");

		return r;
	}

	function ears(child) {
		let r = ``;

		switch (child.earShape) {
			case "none":
				if (child.earImplant) {
					if (child.earT !== "none" && child.race === "catgirl") {
						r += `${He} 在普通人耳朵的位置长着光滑的毛发，因为 ${he} 反而用 ${his} 那对抽动、敏感的猫耳来听声音。`;
					} else if (child.earT !== "none" && child.race !== "catgirl") {
						r += `${He}本该长着${his}耳朵的地方只有光滑的皮肤，因为${his}的听觉已被通过机械改造转接到${his}的第二对耳朵。 `;
					} else {
						r += `${He} 本该是 ${his} 耳朵的地方，只有小小的穿孔金属圆片。`;
					}
				} else if (child.earwear === "none") {
					r += `${He} 在 ${his} 头部两侧有一些难看的小孔。`;
				} else {
					r += `${his}头部两侧本应是${his}耳朵的位置十分光滑，但仔细检查后发现，`;
					if (child.earwear === "hearing aids") {
						r += `${his} 的耳道里装有助听器，助听器顶端覆着与肤色相配的薄片，以遮住孔洞。`;
					} else {
						r += `${his}的耳道里塞满了带有与肤色相配的盖子的耳塞。 `;
					}
				}
				break;
			case "damaged":
				r += `${His}的外耳严重受损。 `;
				break;
			case "normal":
				r += `${He} 的耳朵完全普通。 `;
				break;
			case "robot":
				r += `${He}有高科技的赛博耳，可能会被误认为是耳机。`;
				break;
			case "pointy":
				r += `${His} 小巧，${either("elfin", "leaf-shaped", "pointed")} 的耳朵非常可爱，让 ${him} 看起来异域风情十足。`;
				break;
			case "elven":
				r += `${He} 长着细长的精灵耳朵，${jsEither(`tend to droop when ${he} is relaxed or sad`, `往往会上下晃动，当 ${he} is excited`, `twitch at the slightest touch`)}. `;
				break;
			case "ushi":
				r += `${He} 长着长长的、下垂的牛耳。 `;
				break;
		}

		switch (child.earT) {
			case "neko":
				r += `${He}的${his}头上长着可爱的${child.earTColor}猫耳；它们 `;
				if (child.earImplant) {
					r += `perk up at `;
					if (child.devotion > 20) {
						r += `你的声音和 `;
					} else {
						r += `sudden noises and `;
					}
					r += `${jsEither(`tend to droop when ${he} is relaxed or sad`, `twitch at the slightest touch`)}. `;
				}
				break;
			case "inu":
				r += `${He} 的${his}头上长着可爱的${child.earTColor}狗耳朵；它们 `;
				if (child.earImplant) {
					r += `perk up at `;
					if (child.devotion > 20) {
						r += `你的声音和 `;
					} else {
						r += `sudden noises and `;
					}
					r += `${jsEither(`tend to droop when ${he} is relaxed or sad`, `twitch at the slightest touch`)}. `;
				}
				break;
			case "kit":
				r += `${He}在${his}头上长着一对优雅的${child.earTColor}狐狸耳朵；它们 `;
				if (child.earImplant) {
					r += `perk up at `;
					if (child.devotion > 20) {
						r += `你的声音和 `;
					} else {
						r += `sudden noises and `;
					}
					r += `${jsEither(`tend to droop when ${he} is relaxed or sad`, `twitch at the slightest touch`)}. `;
				}
				break;
			case "tanuki":
				r += `${He} 的${his}头上长着一对可爱的、${child.earTColor}的圆形狸猫耳朵；它们 `;
				if (child.earImplant) {
					r += `perk up at `;
					if (child.devotion > 20) {
						r += `你的声音和 `;
					} else {
						r += `sudden noises and `;
					}
					r += `${jsEither(`tend to droop when ${he} is relaxed or sad`, `twitch at the slightest touch`)}. `;
				}
				break;
			case "usagi":
				r += `${He}的${his}头上长着一对${child.earTColor}的毛茸茸长兔耳；它们 `;
				if (child.earImplant) {
					r += `perk up at `;
					if (child.devotion > 20) {
						r += `你的声音和 `;
					} else {
						r += `sudden noises and `;
					}
					r += `${jsEither(`tend to droop when ${he} is relaxed or sad`, `twitch at the slightest touch`)}. `;
				}
				break;
			case "normal":
				r += `${He} 有 ${child.earShape !== "none" ? `a second set` : `a pair`} 非功能性的耳朵移植在 ${his} 头顶。`;
				break;
		}

		if (child.hears < 0) {
			if (child.hears === -1) {
				r += `${His} 的听力明显受损， `;
			} else if (child.hears < -1) {
				r += `${He} 完全失聪，`;
			}

			if (child.hears < -1 && child.earShape === "none") {
				r += `考虑到${his}没有耳朵，这倒是相称的。 `;
			} else {
				r += `但这仅仅看${his}的耳朵是看不出来的。 `;
			}
		}

		return r;
	}

	function face(child) {
		let r = ``;

		r += `${His}的<span class="pink">脸是`;
		switch (child.faceShape) {
			case "masculine":
				if (child.face < -95) {
					r += `${his}如此丑陋且男性化，以至于把${his}称为奴隶女孩简直是个笑话。 `;
				} else if (child.face < -40) {
					r += `丑陋而男性化，使${him}从外表看是个糟糕的奴隶女孩。 `;
				} else if (child.face < -10) {
					r += `unattractively masculine. `;
				} else if (child.face <= 10) {
					r += `有男子气概，但并非完全不动人。 `;
				} else if (child.face <= 40) {
					r += `attractively masculine. `;
				} else if (child.face <= 95) {
					r += `以一种男性化的方式相当英俊。 `;
				} else {
					r += `男性英俊的极致。 `;
				}
				break;
			case "androgynous":
				if (child.face < -95) {
					r += `令人不安地雌雄莫辨，且丑陋不堪。 `;
				} else if (child.face < -40) {
					r += `丑陋且雌雄莫辨；${he}既没有男性魅力也没有女性魅力。`;
				} else if (child.face < -10) {
					r += `奇怪地雌雄莫辨，而且相当没有吸引力。 `;
				} else if (child.face <= 10) {
					r += `strangely androgynous. `;
				} else if (child.face <= 40) {
					r += `雌雄莫辨，而且颇具吸引力，这种模糊感反而令人着迷。`;
				} else if (child.face <= 95) {
					r += `以一种复杂而迷人的方式呈现出绝美的中性气质。 `;
				} else {
					r += `美得如此雌雄莫辨，以至于 ${he} 常常让人在性方面感到困惑。 `;
				}
				break;
			case "cute":
				if (child.face < -95) {
					r += `非常丑陋，却又莫名可爱；${he}如此没有吸引力，以至于${he}让人心生怜悯。`;
				} else if (child.face < -40) {
					r += `丑陋，但可爱，带着一种惹人怜悯的吸引力。 `;
				} else if (child.face < -10) {
					r += `算不上迷人，但有种讨喜的可爱。 `;
				} else if (child.face <= 10) {
					r += `只是普通，但可爱得讨人喜欢。 `;
				} else if (child.face <= 40) {
					r += `既迷人又可爱讨喜。 `;
				} else if (child.face <= 95) {
					r += `美丽，却又莫名地亲切可爱。 `;
				} else {
					r += `美貌与邻家女孩般可爱之间不可思议的完美结合。`;
				}
				break;
			case "sensual":
				if (child.face < -95) {
					r += `非常丑陋，但天生就放荡，尽管外表如此，仍能提供一次不错的性体验。 `;
				} else if (child.face < -40) {
					r += `丑陋，但也很放荡，尽管外表如此，仍承诺会带来一次美妙的性爱。 `;
				} else if (child.face < -10) {
					r += `并不迷人，但带有某种肉欲的吸引力。 `;
				} else if (child.face <= 10) {
					r += `只是普通，但不可否认地性感。 `;
				} else if (child.face <= 40) {
					r += `既迷人又天生性感妩媚。 `;
				} else if (child.face <= 95) {
					r += `既美丽又性感，自然让人联想到性爱。 `;
				} else {
					r += `以一种极致性感的方式非常美丽。 `;
				}
				break;
			case "exotic":
				if (child.face < -95) {
					r += `非常丑陋且不同寻常，简直是肉体上的悲剧。 `;
				} else if (child.face < -40) {
					r += `丑陋又古怪，真是倒霉。`;
				} else if (child.face < -10) {
					r += `没有吸引力，而且其丑陋之处还别具一格。 `;
				} else if (child.face <= 10) {
					r += `相当普通，但并非无趣。 `;
				} else if (child.face <= 40) {
					r += `以一种异域而有趣的方式显得迷人。`;
				} else if (child.face <= 95) {
					r += `异域风情而美丽，能吸引目光并让人久久凝视。`;
				} else {
					r += `非常美丽且充满异域风情，几乎到了令人着迷的异类程度。 `;
				}
				break;
			default:
				if (child.face < -95) {
					r += `very ugly. `;
				} else if (child.face < -40) {
					r += `quite ugly. `;
				} else if (child.face < -10) {
					r += `unattractive. `;
				} else if (child.face <= 10) {
					r += `普通且符合传统女性气质。 `;
				} else if (child.face <= 40) {
					r += `conventionally attractive. `;
				} else if (child.face <= 95) {
					r += `conventionally beautiful. `;
				} else {
					r += `传统女性美的极致。 `;
				}
				break;
		}
		r += `</span> `;

		if (child.weight > 190) {
			r += `${His}的脸相当肥胖，有多层多余的肥下巴。 `;
		} else if (child.weight > 160) {
			r += `${His} 的脸圆润丰满，多了三层下巴。`;
		} else if (child.weight > 130) {
			r += `${His}的脸圆胖，有明显的双下巴。 `;
		} else if (child.weight > 97) {
			r += `${His}的脸肉感柔软，几乎没有双下巴。 `;
		}

		if (child.markings === "beauty mark") {
			if (child.face < -95) {
				r += `上面有一处严重毁容的变色印记。 `;
			} else if (child.face < -40) {
				r += `上面有几个难看的痣。 `;
			} else if (child.face < -10) {
				r += `它长着一颗难看的痣。`;
			} else if (child.face <= 10) {
				r += `${He}有一颗独特的痣。 `;
			} else if (child.face <= 40) {
				r += `${He}有一颗好看的痣。 `;
			} else if (child.face <= 95) {
				r += `${He} 有一颗美人痣，增添了${his}的独特气质。 `;
			} else {
				r += `${He} 有一颗美人痣，让${him}令人过目难忘。 `;
			}
		}

		if (child.faceImplant > 5) {
			r += `${He}'s `;
			if (child.faceImplant > 95) {
				r += `做了太多整形手术，以至于${his}的脸位于恐怖谷的最底端 ${child.face < -10 ? `in addition to its ugliness` : child.face <= 10 ? `它唯一真正特别的地方` : `its attractiveness notwithstanding`}. `;
			} else if (child.faceImplant > 60) {
				r += `显然做过大量面部整容手术。 `;
			} else if (child.faceImplant > 30) {
				r += `明显接受过面部整容手术。 `;
			} else {
				if (PC.skill.medicine >= 100) {
					r += `不知情的人可能会完全错过它。 `;
				}
			}

			if (FutureSocieties.isActive('FSBodyPurist', arcology)) {
				if (child.faceImplant > 30) {
					r += `做过一些面部整容手术，不过很细微。 `;
				} else {
					r += `在一个重视身体纯洁的社会中，这被视为极其悲惨。 `;
				}
			} else if (FutureSocieties.isActive('FSTransformationFetishist', arcology)) {
				if (child.faceImplant > 30) {
					r += `由于社会重视身体纯洁，即使这种细微之处一旦被注意到，也会影响${his}的吸引力。 `;
				} else {
					r += `Your transformationist society doesn't think this ${child.face < -10 ? `makes ${him} uglier` : `reduces ${his} attractiveness`}. `;
				}
			} else {
				if (child.faceImplant > 30) {
					r += `其效果足以降低${his}的吸引力。`;
				}
			}
		}

		if (child.smells === -1) {
			r += `${He}没有嗅觉，但仅看${his}的鼻子并不容易立刻看出来。 `;
		}

		if (V.showBodyMods) {
			if (!child.fuckdoll) {
				r += makeup(child);
				r += tats.lips(child);
			}
		}

		return r;
	}

	function flowers(child) {
		let r = ``;

		if (child.dick > 0 && !child.balls) {
			r += `一朵白色的兰花，其黑色花蕊笔直挺立。 `;
		} else if (child.dick > 0) {
			r += `一朵牵牛花，边缘浅淡，中心是皱褶的粉色。 `;
		} else if (child.addict > 5) {
			r += `一朵大罂粟，蒴果闪着黑色鸦片汁液的光泽。 `;
		} else if (child.vagina === 0) {
			r += `一朵纯白无瑕的百合花。 `;
		} else if (child.pregType > 3 && child.pregKnown) {
			r += `一朵粉色莲花，美丽而丰饶。 `;
		} else if (child.energy > 95) {
			r += `一朵艳丽的虎百合。 `;
		} else if (child.actualAge < 15) {
			r += `一朵天真无邪的小牡丹。 `;
		} else if (child.boobs > 2000) {
			r += `一朵巨大的圆形向日葵。 `;
		} else {
			r += `a nice red rose. `;
		}

		return r;
	}

	function footwear(child) {
		let r = ``;

		if (hasAnyLegs(child)) {
			switch (child.clothes) {
				case "a slave gown":
					switch (child.shoes) {
						case "flats":
							r += `一双时尚的露跟凉鞋。`;
							break;
						case "boots":
							r += `做工精致的皮靴。 `;
							break;
						case "pumps":
							r += `kitten heels. `;
							break;
						case "heels":
							r += `sleek pumps. `;
							break;
						case "extreme heels":
							r += `穿着大胆的细高跟鞋，高得让${his}的屁股正好到鸡巴的高度。 `;
							break;
						default:
							r += `${his}光着的脚上什么也没有。 `;
							break;
					}
					break;
				case "a ball gown":
					switch (child.shoes) {
						case "flats":
							r += `一双精致的舞鞋。 `;
							break;
						case "boots":
							r += `一双精致的高跟短靴。 `;
							break;
						case "pumps":
							r += `一双华丽的高跟细跟鞋。`;
							break;
						case "heels":
							r += `一双华丽的高跟浅口鞋。`;
							break;
						case "extreme heels":
							r += `一双华丽的细高跟鞋，高得离谱，${he}光是站着都得集中注意力。 `;
							break;
						default:
							r += `荒唐地只穿着丝袜的双脚。 `;
							break;
					}
					break;
				case "a mini dress":
					switch (child.shoes) {
						case "flats":
							r += `suede flats. `;
							break;
						case "boots":
							r += `绒面过膝长靴。 `;
							break;
						case "pumps":
							r += `绒面踝带高跟鞋。 `;
							break;
						case "heels":
							r += `绒面踝带浅口高跟鞋。 `;
							break;
						case "extreme heels":
							r += `绒面踝带高跟鞋太高了，${he}只好翘着${his}的屁股走路。 `;
							break;
						default:
							r += `bare feet. `;
							break;
					}
					break;
				case "a tube top":
				case "an oversized t-shirt":
				case "a t-shirt":
				case "a sweater":
				case "a tank-top":
					switch (child.shoes) {
						case "flats":
							r += `一双舒适的鞋子。`;
							break;
						case "boots":
							r += `一双高跟靴。`;
							break;
						case "pumps":
							r += `a pair of heels. `;
							break;
						case "heels":
							r += `a pair of pumps. `;
							break;
						case "extreme heels":
							r += `一双鞋跟高得离谱的高跟鞋，${he}几乎是在踮脚走路。 `;
							break;
						default:
							r += `${his} 的脚上什么也没有。 `;
							break;
					}
					break;
				case "a schoolgirl outfit":
					switch (child.shoes) {
						case "flats":
							r += `带有亮白色鞋带的少女风网球鞋。`;
							break;
						case "boots":
							r += `顶部带扣的棕色皮马靴。 `;
							break;
						case "pumps":
							r += `黑色高跟鞋，配有小格子蝴蝶结。 `;
							break;
						case "heels":
							r += `带有小格子蝴蝶结的黑色浅口鞋。 `;
							break;
						case "extreme heels":
							r += `带有小格子蝴蝶结的黑色高跟浅口鞋。 `;
							break;
						default:
							r += `bare feet. `;
							break;
					}
					break;
				default:
					switch (child.shoes) {
						case "flats":
							r += `一双简单的凉鞋，突显出 ${his} 其他地方的赤裸状态。 `;
							break;
						case "boots":
							r += `一双性感的皮质短靴，突显出 ${his} 否则赤裸的状态。 `;
							break;
						case "pumps":
							r += `一双性感的高跟鞋，突显出 ${his} 其他地方的赤裸状态。 `;
							break;
						case "heels":
							r += `一双性感的高跟鞋，突显出 ${his} 其他地方的赤裸状态。 `;
							break;
						case "extreme heels":
							r += `一双大胆的高跟鞋，突显出 ${his} 否则赤裸的状态。 `;
							break;
						default:
							r += `当然，${his}光着的脚上也没有任何东西。 `;
							break;
					}
					break;
			}
		}

		return r;
	}

	function hair(child) {
		let r = `${His} `;
		let hLength;

		switch (child.hStyle) {
			case "bald":
				r += `毛发不再生长。如果还会长，会是${child.origHColor}。 `;
				break;
			case "shaved":
				r += `毛发已被剃光。如果 ${his} 毛发可见，那会是 ${child.hColor}。 `;
				break;
			case "buzzcut":
				r += `${child.hColor}留着短寸头。 `;
				break;
			case "trimmed":
				r += `${child.hColor} 的头发剪短了。`;
				break;
			case "afro":
				r += `${child.hColor} 的头发梳成 `;
				if (child.hLength > 100) {
					r += `巨大的蓬松爆炸头，看起来很滑稽。`;
				} else if (child.hLength > 30) {
					r += `puffy afro. `;
				} else {
					r += `short afro. `;
				}
				break;
			case "cornrows":
				r += `${child.hColor}的头发在${his}头上紧紧编成装饰性图案的玉米辫，垂着 `;
				if (child.hLength >= 150) {
					r += `down calf-length, `;
				} else if (child.hLength >= 100) {
					r += `down ass-length, `;
				} else if (child.hLength >= 30) {
					r += `down long, `;
				} else if (child.hLength >= 10) {
					r += `down shoulder-length, `;
				} else {
					r += `down, `;
				}
				r += `其中夹杂着彩色珠子。 `;
				break;
			case "bun":
				r += `${child.hColor}的头发是 `;
				if (child.hLength >= 100) {
					r += `紧紧塞进一个巨大蓬松的 `;
				} else if (child.hLength >= 30) {
					r += `塞进一个大的 `;
				} else if (child.hLength >= 10) {
					r += `tied into a small `;
				} else {
					r += `tied into a `;
				}
				r += `bun. `;
				break;
			case "messy bun":
				r += `${child.hColor}的头发是 `;
				if (child.hLength >= 100) {
					r += `紧紧塞进一个巨大凌乱的 `;
				} else if (child.hLength >= 30) {
					r += `塞进一个又大又乱的 `;
				} else if (child.hLength >= 10) {
					r += `被扎成一个乱糟糟的小 `;
				} else {
					r += `tied into a messy `;
				}
				r += `bun. `;
				break;
			case "braided":
			case "curled":
			case "dreadlocks":
			case "luxurious":
			case "neat":
			case "permed":
			case "ponytail":
			case "strip":
			case "tails":
			case "up":
				hLength = child.hLength / child.height;
				if (child.hLength > 0.9) {
					r += `floor-length, `;
				} else if (hLength > 0.8) {
					r += `calf-length, `;
				} else if (hLength > 0.7) {
					r += `knee-length, `;
				} else if (hLength >= 0.6) {
					r += `thigh-length, `;
				} else if (hLength >= 0.4) {
					r += `ass-length, `;
				} else if (hLength >= 0.2) {
					r += `long, `;
				} else if (hLength >= 1.5) {
					r += `shoulder-length, `;
				} else {
					r += `short, `;
				}
				r += `${child.hColor} hair`;
				r += hairClothing(child);
				break;
			default:
				r += `${child.hColor}的头发是${child.hStyle}。 `;
				break;
		}

		r += `${His} `;
		if (child.eyebrowHStyle === "bald") {
			r += `眉部不长毛发。如果长的话，${His} 的眉毛会是 ${child.eyebrowHColor} 色的。`;
		} else if (child.eyebrowHStyle === "shaved") {
			r += `眉毛${child.hStyle === "shaved" ? ` also` : ``} 已被剃掉。如果可见，它们的颜色会是 ${child.eyebrowHColor}。`;
		} else {
			r += `${child.eyebrowHColor} eyebrows `;

			switch (child.eyebrowHStyle) {
				case "slanted inwards":
					r += `从 ${his} 额头两侧向内斜下，延伸到 ${his} 头部中央。 `;
					break;
				case "slanted outwards":
					r += `从 ${his} 头部中央向外斜下，延伸到 ${his} 额头两侧。 `;
					break;
				case "rounded":
					r += `form perfect semicircles. `;
					break;
				case "natural":
					r += `自然地贴合${his}眉骨的形状。`;
					break;
				case "curved":
					r += `在${his}双眼上方形成小小的"S"形弧线。 `;
					break;
				case "straight":
					r += `几乎是完全笔直的，而不是弯曲的。`;
					break;
				case "high-arched":
					r += `在 ${his} 额头上形成高高的拱形。`;
					break;
				case "elongated":
					r += `被拉长，覆盖${his}眉毛的范围远超平均水平。 `;
					break;
				case "shortened":
					r += `被缩短，覆盖${his}眉毛的范围远低于平均水平。 `;
					break;
				default:
					r += `被设计成${child.eyebrowHStyle}。`;
					break;
			}

			r += `They're `;

			switch (child.eyebrowFullness) {
				case "pencil-thin":
					r += `不可思议且不自然地轻薄稀疏。`;
					break;
				case "thin":
					r += `比通常认为的平均值细得多。 `;
					break;
				case "threaded":
					r += `两侧设计得更薄，除此之外正常。 `;
					break;
				case "natural":
					r += `保持在自然的充盈程度。 `;
					break;
				case "tapered":
					r += `造型为中间较厚，其余正常。`;
					break;
				case "thick":
					r += `比通常认为的平均值粗得多。 `;
					break;
				case "bushy":
					r += `不可思议且不自然地浓密蓬松。`;
					break;
				default:
					r += `${child.eyebrowFullness}. `;
					break;
			}
		}

		return r;
	}

	function hairClothing(child) {
		let r = ``;

		switch (child.hStyle) {
			case "neat":
				if (child.hLength > 100) {
					switch (child.clothes) {
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `用两根可爱的发夹把头发从${his}脸上别开。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `用两根黑色发簪把头发从${his}脸上别开。 `;
							break;
						case "a schoolgirl outfit":
							r += `用浅色发箍把头发从${his}脸上拢开。 `;
							break;
						default:
							r += `几乎垂至地面。 `;
							break;
					}
				} else if (child.hLength > 30) {
					switch (child.clothes) {
						case "a slave gown":
						case "a ball gown":
							r += `时髦地垂落在${his}裸露的背上。 `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `用两根可爱的发夹把头发从${his}脸上别开。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `用两根黑色发簪把头发从${his}脸上别开。 `;
							break;
						case "a schoolgirl outfit":
							r += `用浅色发箍把头发从${his}脸上拢开。 `;
							break;
						default:
							r += `向后梳过${his}的肩膀。`;
							break;
					}
				} else if (child.hLength > 10) {
					switch (child.clothes) {
						case "a slave gown":
						case "a ball gown":
							r += `追随最新时尚。 `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `用两根可爱的发夹把头发从${his}脸上别开。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `用两根黑色发簪把头发从${his}脸上别开。 `;
							break;
						case "a schoolgirl outfit":
							r += `用浅色发箍把头发从${his}脸上拢开。 `;
							break;
						default:
							r += `is brushed back. `;
							break;
					}
				} else {
					switch (child.clothes) {
						case "a slave gown":
							r += `被用发胶打理成时尚的波浪造型。`;
							break;
						case "a ball gown":
							r += `被用发胶打理成时尚的波浪造型。`;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `用两根可爱的发夹把头发从${his}脸上别开。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `用两根黑色发簪把头发从${his}脸上别开。 `;
							break;
						default:
							r += `is neatly brushed. `;
							break;
					}
				}
				break;
			case "up":
				if (child.hLength > 100) {
					switch (child.clothes) {
						case "a slave gown":
						case "a ball gown":
							r += `在${his}头上盘成完美的60年代蜂窝头。 `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `用两根可爱的发夹把头发从${his}脸上别开。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `用两根黑色发簪把头发从${his}脸上别开。 `;
							break;
						case "a schoolgirl outfit":
							r += `盘成一个大发髻，用浅色发圈固定。 `;
							break;
						default:
							r += `重新盘成了一个巨大的发髻。`;
							break;
					}
				} else if (child.hLength > 30) {
					switch (child.clothes) {
						case "a slave gown":
						case "a ball gown":
							r += `在${his}头上盘成完美的60年代蜂窝头。 `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `用两根可爱的发夹把头发从${his}脸上别开。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `用两根黑色发簪把头发从${his}脸上别开。 `;
							break;
						case "a schoolgirl outfit":
							r += `挽成发髻，用淡彩发圈固定。 `;
							break;
						default:
							r += `扎回一个大发髻。`;
							break;
					}
				} else if (child.hLength > 10) {
					switch (child.clothes) {
						case "a slave gown":
						case "a ball gown":
							r += `在${his}头上盘成完美的60年代发型。 `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `用两根可爱的发夹把头发从${his}脸上别开。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `用两根黑色发簪把头发从${his}脸上别开。 `;
							break;
						case "a schoolgirl outfit":
							r += `紧致的小发髻，用柔和色的发圈固定着。`;
							break;
						default:
							r += `重新盘成紧致的小发髻。 `;
							break;
					}
				} else {
					switch (child.clothes) {
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `用两根可爱的发夹把头发从${his}脸上别开。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `用两根黑色发簪把头发从${his}脸上别开。 `;
							break;
						default:
							r += `is combed back. `;
							break;
					}
				}
				break;
			case "tails":
				if (child.hLength > 100) {
					switch (child.clothes) {
						case "a schoolgirl outfit":
							r += `又扎成了巨大的双马尾，用带塑料纽扣的发圈固定，上面印着俗气的字样 `;
							r += App.Desc.inscrip(child);
							break;
						case "a slave gown":
						case "a ball gown":
							r += `梳成美丽的长马尾，其中一条绕到前面，垂在${his}胸前。 `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `留着长双马尾，用几个可爱发卡把头发别住，不挡住${his}的脸。`;
							break;
						case "a tank-top":
						case "a tube top":
							r += `留着长双马尾，用几个黑色发卡把头发别住，不挡住${his}的脸。`;
							break;
						default:
							r += `扎着几乎垂到地面的双马尾。 `;
							break;
					}
				} else if (child.hLength > 30) {
					switch (child.clothes) {
						case "a schoolgirl outfit":
							r += `又梳起了大马尾，用带塑料纽扣的发绳扎住，上面还带着花哨的题字 `;
							r += App.Desc.inscrip(child);
							break;
						case "a slave gown":
						case "a ball gown":
							r += `被梳成美丽的长尾，其中一条绕到 ${his} 的乳房之间。 `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `留着长双马尾，用几个可爱发卡把头发别住，不挡住${his}的脸。`;
							break;
						case "a tank-top":
						case "a tube top":
							r += `留着长双马尾，用几个黑色发卡把头发别住，不挡住${his}的脸。`;
							break;
						default:
							r += `留着长双马尾。 `;
							break;
					}
				} else if (child.hLength > 10) {
					switch (child.clothes) {
						case "a schoolgirl outfit":
							r += `又扎成短马尾，用带塑料纽扣的发圈固定，上面印着俗气的字样 `;
							r += App.Desc.inscrip(child);
							break;
						case "a slave gown":
						case "a ball gown":
							r += `被梳成低低束在${his}颈后的短马尾。`;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `梳着短辫子，用几个可爱的发夹把头发固定在${his}脸旁。`;
							break;
						case "a tank-top":
						case "a tube top":
							r += `梳着短辫子，用几个黑色发针把头发固定在${his}脸旁。`;
							break;
						default:
							r += `梳着短辫。`;
							break;
					}
				} else {
					switch (child.clothes) {
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `用两根可爱的发夹把头发从${his}脸上别开。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `用两根黑色发簪把头发从${his}脸上别开。 `;
							break;
						default:
							r += `太短，无法梳成像样的双尾，所以只是简单地往后梳。 `;
							break;
					}
				}
				break;
			case "ponytail":
				if (child.hLength > 100) {
					switch (child.clothes) {
						case "a schoolgirl outfit":
							r += `扎回一个巨大的马尾，用带塑料纽扣的发圈固定，上面有花哨的铭文 `;
							r += App.Desc.inscrip(child);
							break;
						case "a slave gown":
						case "a ball gown":
							r += `梳成一条漂亮的长马尾，${he}移动时它随之甩动。`;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `扎着长马尾，用几枚可爱的发夹将头发拢离${his}脸庞。`;
							break;
						case "a tank-top":
						case "a tube top":
							r += `扎成长长的马尾，被几个黑色发夹别在${his}的脸旁。 `;
							break;
						default:
							r += `扎着一条几乎垂到地面的马尾辫。 `;
							break;
					}
				} else if (child.hLength > 30) {
					switch (child.clothes) {
						case "a schoolgirl outfit":
							r += `扎回一个大马尾，用带塑料纽扣的发圈固定，上面有花哨的铭文 `;
							r += App.Desc.inscrip(child);
							break;
						case "a slave gown":
						case "a ball gown":
							r += `梳成了一条漂亮的马尾辫，${he}一动就随之甩动。 `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `扎着长马尾，用几枚可爱的发夹将头发拢离${his}脸庞。`;
							break;
						case "a tank-top":
						case "a tube top":
							r += `扎成长长的马尾，被几个黑色发夹别在${his}的脸旁。 `;
							break;
						default:
							r += `扎着长马尾。 `;
							break;
					}
				} else if (child.hLength > 10) {
					switch (child.clothes) {
						case "a schoolgirl outfit":
							r += `又扎起了短马尾，用带有塑料扣的发圈固定，上面写着俗艳的字样 `;
							r += App.Desc.inscrip(child);
							break;
						case "a slave gown":
						case "a ball gown":
							r += `梳成一条短马尾，低低地扎在${his}的后颈处。 `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `扎着马尾，并用两根可爱的发簪束起，不让头发挡住${his}的脸。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `扎着马尾，并用两根黑色发簪束起，不让头发挡住${his}的脸。 `;
							break;
						default:
							r += `扎着短马尾。 `;
							break;
					}
				} else {
					r += `太短，无法扎成像样的马尾，所以只是向后梳。 `;
				}
				break;
			case "braided":
				if (child.hLength > 100) {
					switch (child.clothes) {
						case "a schoolgirl outfit":
							r += `又梳回了用带塑料扣的发圈扎起的粗大辫子，上面印着俗气刺眼的字样 `;
							r += App.Desc.inscrip(child);
							break;
						case "a slave gown":
						case "a ball gown":
							r += `梳成美丽的长辫，其中一条绕到前面，垂在${his}胸前。 `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `留着长辫子，用几个可爱发卡把头发别住，不挡住${his}的脸。`;
							break;
						case "a tank-top":
						case "a tube top":
							r += `留着长辫子，用几个黑色发卡把头发别住，不挡住${his}的脸。`;
							break;
						default:
							r += `编成几乎垂到地面的辫子。 `;
							break;
					}
				} else if (child.hLength > 30) {
					switch (child.clothes) {
						case "a schoolgirl outfit":
							r += `又梳成长辫，用带塑料纽扣的发圈固定，上面印着俗气的字样 `;
							r += App.Desc.inscrip(child);
							break;
						case "a ball gown":
						case "a slave gown":
							r += `编成美丽的发辫，其中一条绕到${his}的乳房之间。`;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `编成辫子，用几枚可爱的发簪让头发不挡住${his}的脸。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `编成辫子，用几枚黑色发簪让头发不挡住${his}的脸。 `;
							break;
						default:
							r += `is in long braids. `;
							break;
					}
				} else if (child.hLength > 10) {
					switch (child.clothes) {
						case "a schoolgirl outfit":
							r += `又梳成短辫，用带塑料纽扣的发圈固定，上面印着俗气的字样 `;
							r += App.Desc.inscrip(child);
							break;
						case "a slave gown":
						case "a ball gown":
							r += `梳成短辫，低低地扎在${his}颈后。 `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `梳着短辫子，用几个可爱的发夹把头发固定在${his}脸旁。`;
							break;
						case "a tank-top":
						case "a tube top":
							r += `梳着短辫子，用几个黑色发针把头发固定在${his}脸旁。`;
							break;
						default:
							r += `梳着短辫。`;
							break;
					}
				} else {
					switch (child.clothes) {
						default:
							r += `太短，无法编成像样的辫子，所以只是向后梳。 `;
							break;
					}
				}
				break;
			case "dreadlocks":
				if (child.hLength > 100) {
					switch (child.clothes) {
						case "a schoolgirl outfit":
							r += `梳着脏辫，有些用带塑料纽扣的发绳束着，上面印着俗艳的铭文 `;
							r += App.Desc.inscrip(child);
							break;
						case "a slave gown":
						case "a ball gown":
							r += `梳着脏辫，向四面八方散开，几乎垂到地面。 `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `留着长脏辫，用几个可爱发卡把头发别住，不挡住${his}的脸。`;
							break;
						case "a tank-top":
						case "a tube top":
							r += `留着长脏辫，用几个黑色发卡把头发别住，不挡住${his}的脸。`;
							break;
						default:
							r += `留着几乎垂到地面的脏辫。 `;
							break;
					}
				} else if (child.hLength > 30) {
					switch (child.clothes) {
						case "a schoolgirl outfit":
							r += `梳着脏辫，有些用带塑料扣的发带扎着，上面印着花哨的字样 `;
							r += App.Desc.inscrip(child);
							break;
						case "a slave gown":
							r += `留着脏辫，向四周散开。 `;
							break;
						case "a ball gown":
							r += `留着脏辫，向四周散开。 `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `梳着脏辫，用几枚可爱的发簪让头发不挡住${his}的脸。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `梳着脏辫，用几枚黑色发簪让头发不挡住${his}的脸。 `;
							break;
						default:
							r += `is in dreadlocks. `;
							break;
					}
				} else if (child.hLength > 10) {
					switch (child.clothes) {
						case "a schoolgirl outfit":
							r += `梳着短脏辫，有些用带塑料纽扣的发绳扎着，上面有俗气的字样 `;
							r += App.Desc.inscrip(child);
							break;
						case "a slave gown":
						case "a ball gown":
							r += `留着短短的脏辫，散落在${his}的头部周围。 `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `留着短脏辫，用几枚可爱的发夹把头发别到一旁，不挡住${his}的脸。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `留着短脏辫，用几枚黑色发夹把头发别到一旁，不挡住${his}的脸。 `;
							break;
						default:
							r += `留着短脏辫。`;
							break;
					}
				} else {
					switch (child.clothes) {
						default:
							r += `太短，无法梳成像样的脏辫，所以只是简单地往后梳。 `;
							break;
					}
				}
				break;
			case "curled":
				if (child.hLength > 100) {
					switch (child.clothes) {
						case "a schoolgirl outfit":
							r += `卷成了长而飘逸的发绺，用带塑料纽扣的发绳扎住，上面带有俗艳的铭文`;
							r += App.Desc.inscrip(child);
							break;
						case "a slave gown":
						case "a ball gown":
							r += `卷成飘逸的长卷发，几乎垂到地面。 `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `卷成长而飘逸的发绺，用几枚可爱的发夹别开，不遮住${his}的脸。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `卷成长而飘逸的发绺，用几枚黑色发夹别开，不遮住${his}的脸。 `;
							break;
						default:
							r += `卷成了长长的飘逸卷发，几乎垂到地面。 `;
							break;
					}
				} else if (child.hLength > 30) {
					switch (child.clothes) {
						case "a schoolgirl outfit":
							r += `卷成长发绺，用带有塑料纽扣的发圈扎住，上面印着花哨的铭文 `;
							r += App.Desc.inscrip(child);
							break;
						case "a slave gown":
						case "a ball gown":
							r += `卷成长发，垂过${his}的肩膀。 `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `卷成长长的发卷，被几个可爱的发夹别在${his}的脸旁。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `卷成长发卷，用几根黑色发簪别住，不遮住${his}的脸。 `;
							break;
						default:
							r += `卷成长卷发。 `;
							break;
					}
				} else if (child.hLength > 10) {
					switch (child.clothes) {
						case "a schoolgirl outfit":
							r += `卷成短发绺，用带有塑料纽扣的发圈扎住，上面印着花哨的铭文 `;
							r += App.Desc.inscrip(child);
							break;
						case "a slave gown":
						case "a ball gown":
							r += `卷成短卷发。 `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `卷成短短的发卷，被几个可爱的发夹别在${his}的脸旁。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `卷成短短的发卷，被几个黑色发夹别在${his}的脸旁。 `;
							break;
						default:
							r += `卷成短卷发。 `;
							break;
					}
				} else {
					switch (child.clothes) {
						default:
							r += `is in short curls. `;
							break;
					}
				}
				break;
			case "permed":
				if (child.hLength > 100) {
					switch (child.clothes) {
						case "a schoolgirl outfit":
							r += `烫成长而飘逸的卷发，用带塑料纽扣的发圈固定，上面印着俗艳的铭文 `;
							r += App.Desc.inscrip(child);
							break;
						case "a slave gown":
						case "a ball gown":
							r += `烫成长长的飘逸卷发，几乎垂到地面。 `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `烫了卷发，用几个可爱的小发夹别在${his}脸旁。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `烫了卷发，用几根黑色发针别在${his}脸旁。 `;
							break;
						default:
							r += `烫了卷发；${his}的卷发几乎垂到地面。 `;
							break;
					}
				} else if (child.hLength > 30) {
					switch (child.clothes) {
						case "a schoolgirl outfit":
							r += `烫成卷发，用带塑料扣的发绳扎起，上面印着俗艳的铭文 `;
							r += App.Desc.inscrip(child);
							break;
						case "a slave gown":
						case "a ball gown":
							r += `被烫卷，长度超过${his}的肩膀。 `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `烫了卷发，用几个可爱的小发夹别在${his}脸旁。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `烫了卷发，用几根黑色发针别在${his}脸旁。 `;
							break;
						default:
							r += `is permed. `;
							break;
					}
				} else if (child.hLength > 10) {
					switch (child.clothes) {
						case "a schoolgirl outfit":
							r += `烫成短波浪卷，用带塑料纽扣的发绳束起，上面有花哨的铭文 `;
							r += App.Desc.inscrip(child);
							break;
						case "a slave gown":
						case "a ball gown":
							r += `烫成短波浪发。 `;
							break;
						case "a burkini":
						case "a burqa":
						case "a hijab and abaya":
						case "a hijab and blouse":
						case "a niqab and abaya":
							r += `被烫成短波浪卷，但被${his}朴素的衣着遮住了。`;
							break;
						case "a klan robe":
						case "a slutty klan robe":
							r += `烫成短波浪卷，但被${his}兜帽遮住了。 `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `烫成短卷发，用几个可爱发夹别在${his}脸旁。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `烫成短卷发，用几个黑色发夹别在${his}脸旁。 `;
							break;
						default:
							r += `烫成短波浪发。 `;
							break;
					}
				} else {
					switch (child.clothes) {
						case "a burkini":
						case "a burqa":
						case "a hijab and abaya":
						case "a hijab and blouse":
						case "a niqab and abaya":
							r += `被${his}的朴素衣着遮掩着。`;
							break;
						case "a klan robe":
						case "a slutty klan robe":
							r += `被 ${his} 的兜帽遮住。 `;
							break;
						default:
							r += `烫成短卷发。 `;
							break;
					}
				}
				break;
			case "luxurious":
				if (child.hLength > 100) {
					switch (child.clothes) {
						case "a slave gown":
						case "a ball gown":
							r += `梳着华丽的分层长发，优美地垂落在${his}裸露的背上。habit": `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `留着华美的层次长发，用几枚可爱的发夹将头发拢离${his}脸庞。`;
							break;
						case "a tank-top":
						case "a tube top":
							r += `留着华美的层次长发，用几枚黑色发夹将头发拢离${his}脸庞。`;
							break;
						case "a schoolgirl outfit":
							r += `梳着华丽的分层长发，用一条柔和色调的发带将头发拢在${his}脸外。`;
							r += `在 ${his} 中，头发是 ${flowers(child)}`;
							break;
						default:
							r += `留着奢华的分层长发，几乎垂到地面。 `;
							break;
					}
				} else if (child.hLength > 30) {
					switch (child.clothes) {
						case "a slave gown":
						case "a ball gown":
							r += `梳着华丽的分层长发，优美地垂落在${his}裸露的背上。habit": `;
							break;
						case "a klan robe":
						case "a slutty klan robe":
							r += `梳着华丽的分层长发，飘逸动人，但藏在${his}朴素的头巾下看不见。`;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `留着华美的层次长发，用几枚可爱的发夹将头发拢离${his}脸庞。`;
							break;
						case "a tank-top":
						case "a tube top":
							r += `留着华美的层次长发，用几枚黑色发夹将头发拢离${his}脸庞。`;
							break;
						case "a schoolgirl outfit":
							r += `梳着华丽的分层长发，用一条柔和色调的发带将头发拢在${his}脸外。`;
							r += `在 ${his} 中，头发是 ${flowers(child)}`;
							break;
						default:
							r += `向后梳过${his}的肩膀。`;
							break;
					}
				} else if (child.hLength > 10) {
					switch (child.clothes) {
						case "a slave gown":
						case "a ball gown":
							r += `留着奢华造型的短发。 `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `留着奢华的短层次发绺，用几枚可爱的发夹别开，不遮住${his}的脸。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `留着奢华的短层次发绺，用几枚黑色发夹别开，不遮住${his}的脸。 `;
							break;
						case "a schoolgirl outfit":
							r += `留着精心打理的华丽短发，用淡彩色发箍把头发拢住，不让它遮住${his}的脸。 `;
							r += `在 ${his} 中，头发是 ${flowers(child)}`;
							break;
						default:
							r += `is brushed back. `;
							break;
					}
				} else {
					switch (child.clothes) {
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `留着奢华的短层次发绺，用几枚可爱的发夹别开，不遮住${his}的脸。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `留着奢华的短层次发绺，用几枚黑色发夹别开，不遮住${his}的脸。 `;
							break;
						default:
							r += `发型华丽且层次分明。 `;
							break;
					}
				}
				break;
			case "strip":
				if (child.hLength > 100) {
					switch (child.clothes) {
						case "a schoolgirl outfit":
							r += `被剃成一条长条，华丽地沿着${his}的背部垂落，上面编织着数十个小小的柔和色蝴蝶结。`;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `剃成一条，用几个可爱发夹别在${his}脸旁。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `剃成一条，用几个黑色发夹别在${his}脸旁。 `;
							break;
						default:
							r += `在${his}头顶剃成一条发束，华丽地披泻在${his}的背上。 `;
							break;
					}
				} else if (child.hLength > 30) {
					switch (child.clothes) {
						case "a schoolgirl outfit":
							r += `被剃成一条长辫状发束，里面编进了小巧的粉彩蝴蝶结。 `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `剃成一条长长的辫状发束，用几个可爱的发夹别住，不让头发挡住${his}的脸。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `剃成一条长长的辫状发束，用几个黑色发簪别住，不让头发挡住${his}的脸。 `;
							break;
						default:
							r += `剃得只留一条长辫。 `;
							break;
					}
				} else if (child.hLength > 10) {
					switch (child.clothes) {
						case "a schoolgirl outfit":
							r += `在${his}头顶中央被剃成一条发带，里面编入了淡彩色的小蝴蝶结。 `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `剃成一条，用几个可爱发夹别在${his}脸旁。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `剃成一条，用几个黑色发夹别在${his}脸旁。 `;
							break;
						default:
							r += `剃成一条。 `;
							break;
					}
				} else {
					r += `剃成莫霍克发型。 `;
				}
				break;
			case "undercut":
				if (child.hLength > 100) {
					switch (child.clothes) {
						case "a schoolgirl outfit":
							r += `一侧剃青，留着极长的侧削发，发间编着许多浅色小蝴蝶结。 `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `剃向一侧，留着极长的侧剃发，用几个可爱的发夹别住，不让头发挡住${his}的脸。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `剃向一侧，留着极长的侧剃发，用几个黑色发卡别住，不让头发挡住${his}的脸。 `;
							break;
						default:
							r += `剃向一侧，形成极长的侧削发，垂过${his}胸口许多。 `;
							break;
					}
				} else if (child.hLength > 30) {
					switch (child.clothes) {
						case "a schoolgirl outfit":
							r += `剃成长而飘逸的铲青发型，其中编入了小巧的粉彩蝴蝶结。 `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `剃成长而飘逸的铲青发型，用几个可爱发夹别在${his}脸旁。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `剃成长而飘逸的铲青发型，用几个黑色发夹别在${his}脸旁。 `;
							break;
						default:
							r += `被剃向一侧，另一半垂到${his}脖颈。 `;
							break;
					}
				} else if (child.hLength > 10) {
					switch (child.clothes) {
						case "a schoolgirl outfit":
							r += `${his}头的一侧剃短，里面编入小巧的柔粉色蝴蝶结。 `;
							break;
						case "a t-shirt":
						case "an oversized t-shirt":
							r += `在${his}头部一侧剃短，用几个可爱的发夹将头发从${his}脸前别开。 `;
							break;
						case "a tank-top":
						case "a tube top":
							r += `在${his}头部一侧剃短，用几个黑色发夹将头发从${his}脸前别开。 `;
							break;
						default:
							r += `被剃向一侧，另一半恰好垂过一只眼睛。 `;
							break;
					}
				} else {
					r += `一侧剃短，呈精灵般的侧削短发。 `;
				}
				break;
			case "bald":
				r += `is completely bald. `;
				break;
		}

		return r;
	}

	function heel(child) {
		let r = ``;

		if (child.heels) {
			r += `${His}<span class="pink">双腿已被改造</span>，以至于${he}必须穿高跟鞋才能行走。 `;
		}

		if (V.showClothing && !market) {
			if (hasAnyLegs(child)) {
				if (child.shoes !== "none" && child.shoes !== "flats") {
					r += `${He}是，所以${he}能走得相当不错。 `;
				} else {
					r += `由于${he}没有它们，${he}正四肢着地爬行。`;
				}
			}
		}

		return r;
	}

	function heightImplant(child) {
		let r = ``;

		if (child.heightImplant > 0) {
			r += `${his} 的手臂和腿比例很奇怪，仿佛被人工拉长过。`;
		} else if (child.heightImplant < 0) {
			r += `${his} 的手臂和腿比例很奇怪，仿佛被手术缩短过。`;
		}

		return r;
	}

	function hips(child) {
		let r = ``;

		if (child.hips < -1) {
			if (child.butt > 2) {
				r += `${His} butt is `;
				if (FutureSocieties.isActive('FSHedonisticDecadence', arcology)) {
					r += `相对于 ${his} 狭窄的臀部而言大得不成比例，但你的享乐主义生态建筑认为这很有吸引力。 `;
				} else if (FutureSocieties.isActive('FSTransformationFetishist', arcology)) {
					r += `相对于 ${his} 窄小的臀部大得不成比例，但你的改造恋物癖生态建筑认为这很有吸引力。 `;
				} else if (FutureSocieties.isActive('FSAssetExpansionist', arcology)) {
					r += `对于${his}狭窄的臀部而言大得不成比例，但在你这个推崇资产扩张的社会里，这完全没问题。 `;
				} else {
					r += `<span class="red">相对于${his}窄小的臀部而言大得不成比例</span>。 `;
				}
			} else {
				r += `${His} 的臀部非常窄。 `;
			}
		} else if (child.hips < 0) {
			if (child.butt > 4) {
				r += `${His} butt is `;
				if (FutureSocieties.isActive('FSHedonisticDecadence', arcology)) {
					r += `相对于 ${his} 苗条的臀部而言大得不成比例，但你的享乐主义生态建筑认为这很有吸引力。 `;
				} else if (FutureSocieties.isActive('FSTransformationFetishist', arcology)) {
					r += `相对于 ${his} 紧致的臀部大得不成比例，但你的改造恋物癖生态建筑认为这很有吸引力。 `;
				} else if (FutureSocieties.isActive('FSAssetExpansionist', arcology)) {
					r += `对于${his}来说，修剪整齐的臀部显得过大，但在你们这个崇尚资产扩张的社会里，这完全没问题。`;
				} else {
					r += `<span class="red">相对于${his}纤细的臀部而言大得不成比例</span>。 `;
				}
			} else {
				r += `${His}屁股与${his}匀称的胯部相得益彰。`;
			}
		} else if (child.hips > 2) {
			if (child.butt <= 8) {
				r += `${His} 的臀部对于 ${his} 巨大的胯部来说 <span class="red">小得不成比例</span>。 `;
			} else {
				r += `${His}屁股与${his}硕大惊人的胯部很相称。`;
			}
		} else if (child.hips > 1) {
			if (child.butt <= 3 && (!FutureSocieties.isActive('FSSlimnessEnthusiast', arcology) || child.boobs >= 500)) {
				r += `${His} butt is <span class="red">disproportionately small</span> for ${his} very wide hips${FutureSocieties.isActive('FSSlimnessEnthusiast', arcology) ? `, 你的穹顶城认为这在胸部丰满的奴隶身上并不吸引人` : ``}. `;
			} else {
				r += `${His}的臀部被${his}极宽的胯部衬托得更加好看。`;
			}
		} else if (child.hips > 0) {
			if (child.butt > 8) {
				r += `${His} butt is `;
				if (FutureSocieties.isActive('FSHedonisticDecadence', arcology)) {
					r += `相对于 ${his} 宽阔的臀部而言大得不成比例，但你的享乐主义生态建筑认为这很有吸引力。 `;
				} else if (FutureSocieties.isActive('FSTransformationFetishist', arcology)) {
					r += `相对于 ${his} 宽阔的臀部大得不成比例，但你的改造恋物癖生态建筑认为这很有吸引力。 `;
				} else if (FutureSocieties.isActive('FSAssetExpansionist', arcology)) {
					r += `对${his}宽阔的臀部来说比例过大，不过在你这个崇尚扩张的社会里，这正合适。`;
				} else {
					r += `<span class="red">相对于${his}宽大的臀部而言大得不成比例</span>。 `;
				}
			} else if (child.butt <= 2 && (!FutureSocieties.isActive('FSSlimnessEnthusiast', arcology) || child.boobs >= 500)) {
				r += `${His}的屁股是<span class="red">不成比例的小</span>，对于${his}宽大的臀部${FutureSocieties.isActive('FSSlimnessEnthusiast', arcology) ? `, 你的穹顶城认为这在胸部丰满的奴隶身上并不吸引人` : ``}. `;
			} else {
				r += `${His}屁股与${his}宽阔的胯部相得益彰。`;
			}
		} else {
			if (child.butt > 6) {
				r += `${His} butt is `;
				if (FutureSocieties.isActive('FSHedonisticDecadence', arcology)) {
					r += `相对于 ${his} 女性化的臀部而言大得不成比例，但你的享乐主义生态建筑认为这很有吸引力。 `;
				} else if (FutureSocieties.isActive('FSTransformationFetishist', arcology)) {
					r += `相对于 ${his} 女性化的臀部大得不成比例，但你的改造恋物癖生态建筑认为这很有吸引力。 `;
				} else if (FutureSocieties.isActive('FSAssetExpansionist', arcology)) {
					r += `对于${his}的女性臀部来说大得不成比例，但在你们这个崇尚扩张资产的社会里，这完全没问题。`;
				} else {
					r += `<span class="red">相对于${his}女性化的臀部而言大得不成比例</span>。 `;
				}
			} else if (child.butt <= 1 && (!FutureSocieties.isActive('FSSlimnessEnthusiast', arcology) || child.boobs >= 500)) {
				r += `${His}的屁股是<span class="red">不成比例的小</span>，对于${his}丰满的臀部${FutureSocieties.isActive('FSSlimnessEnthusiast', arcology) ? `, 你的穹顶城认为这在胸部丰满的奴隶身上并不吸引人` : ``}. `;
			} else {
				r += `${His}屁股与${his}丰满的胯部相得益彰。`;
			}
		}

		switch (child.tailShape) {
			case "neko":
				r += `${He}有一条长而纤细的${child.tailColor}猫尾巴，当${he}专注于某项任务时，它往往会左右摆动。 `;
				break;
			case "inu":
				r += `${He}有一条毛茸茸的${child.tailColor}狗尾巴，当${he}兴奋时往往会用力摇摆。`;
				break;
			case "kit":
				r += `${He} 有一条柔软蓬松的${child.tailColor}狐狸尾巴。 `;
				break;
			case "kitsune":
				r += `${He}有三条极其柔软蓬松的${child.tailColor}狐狸尾巴；摸起来如同天堂般美妙。 `;
				break;
			case "tanuki":
				r += `${He}有一条又长又蓬松的${child.tailColor}狸猫尾巴，中间有一道深色条纹。`;
				break;
			case "ushi":
				r += `${He} 有一条长长的、${child.tailColor} 牛尾；尾端有一小撮毛，常常心不在焉地甩来甩去。`;
				break;
			case "usagi":
				r += `${He}有一条短而蓬松的${child.tailColor}兔尾巴。 `;
				break;
			case "risu":
				r += `${He} 有一条又大又蓬松的${child.tailColor}松鼠尾巴。 `;
				break;
			case "uma":
				r += `${He} 有一条由${child.tailColor}毛发组成的长马尾。`;
				break;
			default:
				if (child.tail === "combat") {
					r += `${He}有一条非常长的${child.tailColor}金属尾巴，可以抽打、缠绕，并能按命令弹出锋利无比的尖刺。 `;
				} else if (child.tail === "sex") {
					r += `${He}有一条细长的${child.tailColor}尾巴。虽然不强壮，但非常灵巧，末端有一个肉质的铲形小尖，可以振动并按指令分泌润滑液。`;
				}
		}

		return r;
	}

	function makeup(child) {
		let r = ``;

		if (child.makeup > 0) {
			switch (child.makeup) {
				case 1:
					r += `${He}化着淡妆。 `;
					break;
				case 2:
					r += `${He}化着昂贵奢华的妆容。 `;
					break;
				case 3:
					r += `${His}的妆容与${his}的${child.hColor}色头发色调相配。`;
					break;
				case 4:
					r += `${He}化着典型而俗艳的站街女妆容。 `;
					break;
				case 5:
					r += `${He}化着惹眼的霓虹妆。 `;
					break;
				case 6:
					r += `${His} 的霓虹妆容与 ${his} ${child.hColor} 头发颜色相协调。`;
					break;
				case 7:
					r += `${He}化着昂贵、带金属光泽的妆容。 `;
					break;
				case 8:
					r += `${His}金属妆容与${his}的${child.hColor}头发色彩相配。 `;
					break;
			}
		} else if (child.lipsTat === "permanent makeup") {
			r += `${His} 的脸看起来涂着非常浓重、性感的妆容，但仔细一看，这些妆容实际上是纹身。`;
		} else {
			r += `${His} 脸上没有化妆。`;
		}

		return r;
	}

	function master(child) {
		return getEnunciation(child).title;
	}

	function mouth(child) {
		let r = ``;

		r += `${He} has `;
		if (child.lips <= 10) {
			r += `thin, unattractive lips. `;
		} else if (child.lips <= 20) {
			r += `normal lips. `;
		} else if (child.lips <= 40) {
			r += `full, attractive lips. `;
		} else if (child.lips <= 70) {
			r += `plump, beestung lips. `;
		} else if (child.lips <= 95) {
			r += `巨大、明显经过改造的嘴唇。 `;
		} else {
			r += `a facepussy: ${his} 嘴唇如此巨大，中间总是微微分开，形成一个湿润、诱人的孔洞${PC.dick ? ` for cock` : ``}. `;
		}

		if (V.showImplantEffects) {
			if (FutureSocieties.isActive('FSTransformationFetishist', arcology)) {
				if (child.lipsImplant > 0) {
					r += `其中大约有${Math.floor((child.lipsImplant / child.lips) * 100)}%是植入物。 `;
				}
				if (arcology.FSTransformationFetishist > 20) {
					if (child.lips > 70) {
						if (child.lipsImplant / child.lips < .50) {
							r += `${His} 的嘴唇很大，而且对于这个尺寸来说，<span class="red">自然得令人作呕</span>。 `;
						} else {
							r += `${His} 的嘴唇很大，<span class="green">明显是植入物，</span>正如它们本该如此。 `;
						}
					}
				}
			}
		}

		if (canTalk(child)) {
			if (child.lips > 70) {
				r += `${He}被${his}吮吸阴茎的嘴唇堵得几乎无法清楚发音；“${getWrittenTitle(child)}”说出口成了“${master(child)}。” `;
			}
		}

		if (child.teeth !== "normal") {
			if (child.teeth === "crooked") {
				r += `${His}的牙齿<span class="yellow">参差不齐</span>，每当${he}张开${his}嘴巴时，都会损害${his}的美貌。`;
			} else if (child.teeth === "straightening braces") {
				r += `${He} 戴着牙套，${child.visualAge < 15 ? `在如此年轻的女孩身上显得很可爱。 ` : `偶尔在她们挺直身体时显得因不适而心神不宁 ${his} teeth. `}`;
			} else if (child.teeth === "cosmetic braces") {
				r += `${He}戴着牙套，尽管${his}的牙齿很整齐，${child.visualAge < 15 ? `在如此年轻的女孩身上显得很可爱。 ` : `just for appearances. `}`;
			} else if (child.teeth === "gapped") {
				r += `${He}的${his}门牙之间有明显的缝隙${child.faceShape === "cute" ? ` that suits ${his} cute face surprisingly well` : ``}. `;
				if (canTalk(child)) {
					r += `它还会让 ${him} 有点口齿不清。 `;
				}
			} else if (child.teeth === "removable") {
				r += `${His}的牙齿已被拔除，换上了高质量假牙。直到你取下假牙进行无齿口交之前，很难看出有什么异常。 `;
			} else if (child.teeth === "pointy") {
				r += `${His}的牙齿已被替换成逼真的植入牙，模仿食肉动物的齿列。${His}的笑容令人恐惧，而${he}可以露出牙齿，变得真正可怕。 `;
			} else if (child.teeth === "baby") {
				r += `${He}还长着${his}乳牙。 `;
			} else if (child.teeth === "mixed") {
				r += `${He} 正在替换 ${his} 乳牙。 `;
			}
		}

		if (child.tastes === -1) {
			r += `${He}没有味觉，但仅看${his}的舌头并不容易立刻看出来。 `;
		}

		if (V.showBodyMods) {
			r += piercings.lips(child);
			r += piercings.tongue(child);
		}

		r += `${He} is `;
		if (child.skill.oral >= 100) {
			r += `一名<span class="skill">口交大师。</span> `;
		} else if (child.skill.oral > 60) {
			r += `一名<span class="skill">口交专家。</span> `;
		} else if (child.skill.oral > 30) {
			r += `<span class="skill">口交熟练。</span> `;
		} else if (child.skill.oral > 10) {
			r += `<span class="skill">能够进行基本的口交。</span> `;
		} else {
			r += `不擅长口交。 `;
		}

		return r;
	}

	function nails(child) {
		let r = ``;

		if (!hasAnyArms(child)) {
			r += `${He} 没有手，因此也没有指甲。 `;
		} else {
			switch (child.nails) {
				case 1:
					r += `${His} 指甲修长优雅。 `;
					break;
				case 2:
					r += `${His}的指甲与${his}的${child.hColor}色头发色调相配。`;
					break;
				case 3:
					r += `${His}的指甲锋利如爪。 `;
					break;
				case 4:
					r += `${His} 指甲明亮闪耀。 `;
					break;
				case 5:
					r += `${His}指甲又长又艳俗，一副站街女的风格。`;
					break;
				case 6:
					r += `${His}的指甲鲜艳夺目。 `;
					break;
				case 7:
					r += `${His} 的指甲鲜艳夺目，并与 ${his} ${child.hColor} 的头发颜色相配。 `;
					break;
				case 8:
					r += `${His} 指甲闪亮且呈金属光泽。 `;
					break;
				case 9:
					r += `${His}的指甲闪亮、带有金属光泽，并与${his} ${child.hColor} 的头发颜色相配。 `;
					break;
				default:
					r += `${His}的指甲修剪得整整齐齐。 `;
					break;
			}
		}

		return r;
	}

	function piercings() {
		function anus(child) {
			let r = ``;

			if (child.vagina > -1) {
				if (child.piercing.anus.weight === 1) {
					r += `${He} 在 ${his} 的阴蒂和 ${his} 的肛门之间有一个简单的穿透。`;
				} else if (child.piercing.anus.weight === 2) {
					r += `${He} 在 ${his} 的阴道和 ${his} 的肛门之间有一个大环，周围还有许多 studs 环绕着 ${his} 的肛门。`;
				}
			} else {
				if (child.piercing.anus.weight === 1) {
					r += `${He}在${his}阴茎根部与${his}女性化肛门之间有一个简单的肛周穿孔。 `;
				} else if (child.piercing.anus.weight === 2) {
					r += `${He}在${his}阴茎根部和${his}少女般的肛门之间戴着一个大环，环上布满铆钉。 `;
				}
			}

			return r;
		}

		piercings.anus = anus;

		function clit(child) {
			let r = ``;
			if (child.piercing.genitals.smart) {
				if (child.vagina > -1) {
					r += `${He} 在 ${his} 阴蒂上有敏锐的穿透力。`;
				} else {
					r += `${He} 有一个精巧的系带环。 `;
				}
			} else if (child.piercing.genitals.weight === 2) {
				if (child.vagina > -1) {
					r += `${He} 的 ${his} 阴蒂上有一个大环。`;
				} else {
					r += `${He} 在 ${his} 的龟头上穿了一个大环。 `;
				}
			} else if (child.piercing.genitals.weight === 1) {
				if (child.vagina > -1) {
					r += `${He}有一个简单的阴蒂穿刺。 `;
				} else {
					r += `${He}有一个简单的龟头钉。 `;
				}
			}

			return r;
		}

		piercings.clit = clit;

		function corset(child) {
			let r = ``;

			if (child.piercing.corset.weight > 0) {
				r += `${He}做了束腰穿孔，一排钢环沿${his}背部两侧向上排列：`;
				if (child.bellyAccessory === "a corset" || child.bellyAccessory === "an extreme corset") {
					r += `这些穿过${his}真正束身衣背部的特殊扣环，使它几乎成为${his}身体的一部分。 `;
					if (child.devotion > 50) {
						r += `${He} 无法将其移除，即使 ${he} 想这么做。 `;
					} else if (child.devotion >= -20) {
						r += `${He}也无法将其移除，即使${he}有意尝试。`;
					} else {
						r += `任何试图移除它的尝试都会引起剧烈疼痛。 `;
					}
				} else {
					switch (child.clothes) {
						case "a schoolgirl outfit":
							r += `${his}的衬衫将它们完全遮住，但它们被紧紧绑着，所以${he}知道它们在那里。 `;
							break;
						case "a mini dress":
							r += `这些被夹在遮住它们的迷你裙上，几乎成了${his}身体的一部分。 `;
							if (child.devotion > 50) {
								r += `${He} 无法将其移除，即使 ${he} 想这么做。 `;
							} else if (child.devotion >= -20) {
								r += `${He}也无法将其移除，即使${he}有意尝试。`;
							} else {
								r += `任何试图移除它的尝试都会引起剧烈疼痛。 `;
							}
							break;
						case "a tube top":
							r += `穿孔在${his}的背上只能部分看见。 `;
							break;
						case "a t-shirt":
							r += `${his}衬衫完全遮住了它们，但它们被紧紧系住，所以${he}知道它们在那里。 `;
							break;
						case "a slave gown":
							r += `它们从${his}礼服弧形的露背处显露出来，并用相配的丝绸缎带系好。 `;
							break;
						default:
							r += `它们用丝带系紧，紧得足以让${him}始终意识到它们的存在。 `;
							break;
					}
				}
			}

			return r;
		}

		piercings.corset = corset;

		function dick(child) {
			let r = ``;

			if (child.dick !== 0) {
				if (child.piercing.dick.weight === 1) {
					r += `${He}在${his}阴茎干上装了一排钉饰。 `;
				} else if (child.piercing.dick.weight === 2) {
					r += `${He} 的${his}阴茎干上有一排沉重的环。 `;
				}

				if (child.scrotum !== 0) {
					if (child.piercing.dick.weight === 1) {
						r += `${He}在${his}阴囊上装了几颗钉饰。 `;
					} else if (child.piercing.dick.weight === 2) {
						r += `${He}的${his}阴囊中线有一排环，从${his}阴茎根部一直延伸到${his}会阴。 `;
					}
				} else {
					if (child.piercing.dick.weight === 1) {
						r += `${He}在${his}阴茎根部下方有几颗钉饰。 `;
					} else if (child.piercing.dick.weight === 2) {
						r += `${He}有一排环，从${his}的阴茎根部一直延伸到${his}的会阴。 `;
					}
				}
			}

			return r;
		}

		piercings.dick = dick;

		function ears(child) {
			let r = ``;

			if (child.piercing.ear.weight > 0) {
				if (child.piercing.ear.weight === 1) {
					r += `${His} 耳垂按常规打了耳洞。 `;
				} else {
					r += `${His}的耳朵打了许多耳洞，耳垂上有多处穿孔，耳轮上还有一排穿孔。`;
				}

				switch (child.clothes) {
					case "a t-shirt":
						r += `${He}戴着朴素但漂亮的耳环。 `;
						break;
					case "a tube top":
						r += `${He}戴着大圈耳环。 `;
						break;
					case "a schoolgirl outfit":
						r += `${He}戴着少女风格的小耳环。`;
						break;
					case "a mini dress":
						r += `${He}戴着闪亮的珍珠耳环。 `;
						break;
					case "a slave gown":
					case "a ball gown":
						r += `${He}戴着可爱的钻石耳环；宝石切割成迷人而女性化的样式。 `;
						break;
				}
			}

			return r;
		}

		piercings.ears = ears;

		function eyebrows(child) {
			let r = ``;

			if (child.piercing.eyebrow.weight === 1) {
				r += `${He} 的一侧眉毛上戴着一颗简单的眉钉。 `;
			} else if (child.piercing.eyebrow.weight === 2) {
				r += `${He} 戴着多个眉环。 `;
			}

			return r;
		}

		piercings.eyebrows = eyebrows;

		function lips(child) {
			let r = ``;

			if (child.piercing.lips.weight === 1) {
				r += `${He} 有一个简单的唇环。 `;
			} else if (child.piercing.lips.weight === 2) {
				r += `${His}的嘴唇穿了大量穿孔饰物。 `;
			}

			return r;
		}

		piercings.lips = lips;

		function nipples(child) {
			let r = ``;
			let nipColor = nippleColor(child);

			if (child.piercing.nipple.weight === 1) {
				r += `${His} ${nipColor}的乳头有一个简单的穿刺，这让它们比平常更坚硬一些`;
			} else if (child.piercing.nipple.weight === 2) {
				r += `${His} ${nipColor}的乳头被多个环和钉穿透，并且它们之间有一条链子连接`;
				if (child.boobShape === "saggy" && child.boobs > 2500) {
					r += `它被缩短以利用${his}胸部下垂的方式，将${his} ${nipColor}乳头几乎聚在一起，形成从${his} ${nipColor}乳头一直延伸到${his}胸骨的凹陷。`;
				} else {
					r += `持续的拉扯让 ${his} 的 ${nipColor} 胸部保持挺立。 `;
				}

				if (child.piercing.nipple.weight > 0) {
					switch (child.clothes) {
						case "a schoolgirl outfit":
							if (child.boobs <= 2500) {
								r += `那些穿孔在薄薄的面料下若隐若现，十分撩人。 `;
							}
							break;
						case "a mini dress":
							r += `在紧身迷你裙下，穿孔饰品若隐若现，十分撩人。`;
							break;
					}
				}
			}

			return r;
		}

		piercings.nipples = nipples;

		function nose(child) {
			let r = ``;

			if (child.piercing.nose.weight === 1) {
				r += `${He}的${his}鼻子上有简单的鼻钉。 `;
			} else if (child.piercing.nose.weight === 2) {
				r += `${He} 有鼻钉和一个大鼻中隔环。 `;
			}

			return r;
		}

		piercings.nose = nose;

		function tongue(child) {
			let r = ``;

			if (child.piercing.tongue.weight === 1) {
				r += `${His}的舌头上有一枚舌钉，因此与${him}的口交更有趣一些。 `;
			} else if (child.piercing.tongue.weight === 2) {
				r += `${His} 的舌头上有一排钉饰，能为任何被${he}口交的人提供充分的刺激。 `;
			}
			if (canTalk(child) && child.lips <= 70 && child.piercing.lips.weight === 2) {
				r += `${He} 几乎无法透过 ${his} 的穿孔清晰发音；‘${getWrittenTitle(child)}’ 说出来成了‘${master(child)}.’ `;
			}

			return r;
		}

		piercings.tongue = tongue;

		function vagina(child) {
			let r = ``;

			if (child.piercing.vagina.weight > 0) {
				r += `${He} has a `;
				if (child.piercing.vagina.weight) {
					r += `简单的一排饰钉 `;
				} else {
					r += `row of big rings `;
				}
				r += `down ${his} labia. `;
			}

			return r;
		}

		piercings.vagina = vagina;
	}

	function shoulders(child) {
		let r = ``;

		if (child.shoulders < -1) {
			r += `${His}的肩膀和胸部非常窄，并且 `;
			if (child.boobs > 2000) {
				r += `女性化，迫使${his}紧贴在一起的胸部向两侧张开，远远超出${his}的范围。 `;
			} else {
				r += `feminine. `;
			}
		} else if (child.shoulders < 0) {
			r += `${His}肩膀和胸部颇为`;
			if (child.boobs > 1200) {
				r += `女性化，造成大量露乳，将${his}的乳房向外推，超出${his}的两侧。`;
			} else {
				r += `feminine. `;
			}
		} else if (child.shoulders > 1) {
			r += `${His}肩膀和胸部非常`;
			if (child.boobs > 600) {
				r += `宽大，让${his}的胸部看起来比实际小很多。 `;
			} else {
				r += `broad. `;
			}
		} else if (child.shoulders > 0) {
			r += `${His}肩膀和胸部相当`;
			if (child.boobs > 600) {
				r += `宽大，使${his}的乳房看起来比实际更小。 `;
			} else {
				r += `broad. `;
			}
		} else {
			r += `${His}的肩膀和胸部是 `;
			if (child.boobs > 800) {
				r += `女性化的、令人着迷的 ${his} 乳房。 `;
			} else {
				r += `feminine. `;
			}
		}

		if (child.shoulders > child.hips) {
			r += `它们比${his}的胯部更宽，`;
			if (child.boobs > 2000 * (child.shoulders - child.hips)) {
				r += `但${his}巨大的乳房让这一点难以分辨。 `;
			} else if (FutureSocieties.isActive('FSGenderRadicalist', arcology)) {
				r += `让${him}显得有些男性化。`;
			} else if (FutureSocieties.isActive('FSGenderFundamentalist', arcology)) {
				r += `让 ${him} 呈现出<span class="red">丑陋、男性化的外表。</span> `;
			} else {
				r += `让 ${him} 呈现出 <span class="red"> 不好看、略带男子气的外表。</span> `;
			}
		}

		return r;
	}

	function skin(child) {
		let r = ``;

		if (V.seeNationality) {
			if (child.nationality === 0) {
				r += `Ethnically, ${he}'s `;
			} else if (child.nationality === "slave") {
				r += `${He}做奴隶已经够久了，奴隶身份实际上就是${his}的国籍；从族裔上讲，${he}是 `;
			} else if (child.nationality === "Stateless") {
				r += `${He}在自由城市待得太久，以至于无国籍状态实际上成了${his}的国籍；从族裔上说，${he}的 `;
			} else if (child.nationality === "Zimbabwean" && child.race === "white") {
				r += `${He}原本是<span class="nationality">罗得西亚人；</span>从族裔上说，${he}是 `;
			} else if (child.nationality === "Vatican") {
				r += `${He}原本<span class="nationality">来自梵蒂冈城；</span>从种族上看，${he}是 `;
			} else {
				r += `${He}'s originally <span class="nationality">${child.nationality};</span> ethnically, ${he}'s `;
			}
			r += `<span class="race">${child.race},</span> and ${his} skin is ${child.skin}${child.markings === "freckles" ? ` and lightly ${freckled}${skinToneLevel(child.skin) > 5 && skinToneLevel(child.skin < 10) && child.hColor === "red" ? `, an attractive combination` : ``}` : child.markings === "满脸雀斑" ? `and heavily ${freckled}${skinToneLevel(child.skin > 5) && skinToneLevel(child.skin) < 10 && child.hColor === "red" ? `, an attractive combination` : ``}. ` : `. `}`;

			r += `${child.skin === "sun tanned" || child.skin === "spray tanned" ? `${His} ${skintype} has been tanned ${child.skin === "sun tanned" ? `变成自然、健康的色调` : `化着明显而艳俗的妆`}.` : ``}`;

			if (child.race !== child.origRace) {
				if (market) {
					if (PC.skill.medicine >= 100) {
						r += `凭借你的医疗经验，你可以轻易看出 ${he} 原本是 ${child.origRace}，但经过了手术改造。`;
					} else if (PC.skill.medicine >= 50) {
						r += `奇怪的是，${he} 似乎具有许多 ${child.origRace} 特征。 `;
					} else if (PC.skill.slaving >= 50) {
						r += `得益于你买卖奴隶的经验，你能轻易看出${he}并非天生${child.race}。`;
					} else if (jsRandom(0, 100) < PC.skill.medicine) {
						r += `${His} 的五官似乎有点不对劲。 `;
					}
				} else {
					r += `${He}接受了整形手术，外表呈${child.race}；${he}原本是${child.origRace}。 `;
				}
			}
		} else if (V.seeRace) {
			r += `Ethnically, ${he}'s <span class="race">${child.race},</span> and ${his} skin is ${child.skin}${child.markings === "freckles" ? ` and lightly ${freckled}${skinToneLevel(child.skin) > 5 && skinToneLevel(child.skin < 10) && child.hColor === "red" ? `, an attractive combination` : ``}` : child.markings === "满脸雀斑" ? `and heavily ${freckled}${skinToneLevel(child.skin > 5) && skinToneLevel(child.skin) < 10 && child.hColor === "red" ? `, an attractive combination` : ``}. ` : `. `}`;

			r += `${child.skin === "sun tanned" || child.skin === "spray tanned" ? `${His} ${skintype} has been tanned ${child.skin === "sun tanned" ? `变成自然、健康的色调` : `化着明显而艳俗的妆`}. ` : ``}`;

			if (child.race !== child.origRace) {
				if (market) {
					if (PC.skill.medicine >= 100) {
						r += `凭借你的医疗经验，你可以轻易看出 ${he} 原本是 ${child.origRace}，但经过了手术改造。`;
					} else if (PC.skill.medicine >= 50) {
						r += `奇怪的是，${he} 似乎具有许多 ${child.origRace} 特征。 `;
					} else if (PC.skill.slaving >= 50) {
						r += `得益于你买卖奴隶的经验，你能轻易看出${he}并非天生${child.race}。`;
					} else if (jsRandom(0, 100) < PC.skill.medicine) {
						r += `${His} 的五官似乎有点不对劲。 `;
					}
				} else {
					r += `${He}接受了整形手术，外表呈${child.race}；${he}原本是${child.origRace}。 `;
				}
			}
		} else {
			r += `${His} ${skintype} 是 ${child.skin}${child.markings === "freckles" ? ` and lightly freckled${skinToneLevel(child.skin) > 5 && skinToneLevel(child.skin < 10) && child.hColor === "red" ? `, an attractive combination` : ``}` : child.markings === "满脸雀斑" ? `and heavily freckled${skinToneLevel(child.skin > 5) && skinToneLevel(child.skin) < 10 && child.hColor === "red" ? `, an attractive combination` : ``}. ` : `. `}`;

			r += `${child.skin === "sun tanned" || child.skin === "spray tanned" ? `${His} ${skintype} has been tanned ${child.skin === "sun tanned" ? `变成自然、健康的色调` : `化着明显而艳俗的妆`}.` : ``}`;
		}

		return r;
	}

	function tats() {
		function anus(child) {
			let r = ``;

			if (child.anusTat !== 0) {
				switch (child.anusTat) {
					case "bleached":
						r += `${His}的肛门是漂白过的。 `;
						break;
					case "tribal patterns":
						r += `${His} 的肛门被漂白了。它被纹上了部落图案，当 ${he} 放松或收紧 ${his} 的括约肌时，图案会有趣地变化。 `;
						break;
					case "flowers":
						r += `${He}在${his}肛门正上方纹了一朵盛开的巨大花朵。 `;
						break;
					case "counting":
						if (child.counter.anal === 0) {
							r += `${He} 在 ${his} 的肛门周围纹了一条虚线，作为标记 ${his} 的肛门计数将被刻写的位置。`;
						} else if (child.counter.anal < 1000) {
							r += `${He} 在 ${his} 的肛门周围纹有精美的环状纹身，每个环代表一百个阴茎。`;
						} else {
							r += `${He} 在 ${his} 的肛门周围纹有粗细均匀的环状图案，每千百根阴茎就纹一个环。`;
						}
						break;
					case "advertisements":
						if (child.vagina > -1) {
							r += `${He}在${his}的肛门周围纹有一圈文字，写着‘Second Pussy.’ `;
						} else {
							r += `${He}在${his}的肛门周围纹有一圈文字，写着‘Spit First.’ `;
						}
						break;
					case "rude words":
						if (child.vagina > -1) {
							r += `${He}在${his}肛门周围纹了一圈文字，写着“性玩具最爱的肉洞”。 `;
						} else {
							r += `${He}在${his}肛门周围纹了一圈文字，写着“娘炮婊子的鸡奸洞”。 `;
						}
						break;
					case "degradation":
						r += `${His} 肛门被漂白了。它在 ${his} 肛门周围用哥特字体纹着一圈文字，写着 '${getWrittenTitle(child)} 让我成了一个肛交贱奴。'`;
						break;
					case "bovine patterns":
						r += `${His} 肛门纹身模仿了牛的肿胀、深色外观。`;
						break;
					case "sacrilege":
						r += `${He}在${his}肛门周围纹了一圈亚兰文，意为恶毒的渎神咒骂。 `;
						break;
					case "sacrament":
						r += `${He}在${his}肛门周围纹了一圈亚兰文，意为一句令人安心的祝福。 `;
						break;
					case "possessive":
						r += `${He} 的肛门周围环绕着一串数字，详细标注了 ${his} 被你奴役的日期 ${he}。`;
						break;
					case "paternalist":
						r += `${His} 的肛门被漂白了。在 ${his} 的肛门周围环绕着一圈文字的纹身，写着 '${getWrittenTitle(child)} 帮助我爱上肛交。'`;
						break;
					case "Asian art":
						r += `${His}的肛门是漂白过的。 `;
						break;
					default:
						r += `${child.anusTat}`;
						break;
				}
			}

			r += App.Desc.brand(child, "anus");
			r += App.Desc.brand(child, "asshole");

			return r;
		}

		tats.anus = anus;

		function arms(child) {
			let r = ``;

			if (child.armsTat !== 0) {
				switch (child.armsTat) {
					case "tribal patterns":
						r += `${His} 的部落纹身沿着 ${his} 手臂延伸而下。`;
						break;
					case "flowers":
						r += `${His}的花卉纹身沿着${his}手臂向下延伸，每只手背上都以一朵漂亮的花朵收尾。 `;
						break;
					case "counting":
						if (child.counter.oral === 0) {
							r += `${his} 的前臂上纹着一圈圈横线，留出一块空白，用来永久记录未来的性事迹。`;
						} else if (child.counter.oral < 500) {
							r += `在${his}的前臂上，纹着小阴茎、阴道和肛门的符号，每一个符号代表${he}手动取悦过的器官。 `;
						} else {
							r += `小小的阴茎、阴道和肛门符号纹身遍布在${his}的双臂上，每个器官都对应一个${he}手动取悦的符号。`;
						}
						break;
					case "advertisements":
						r += `${His}的右臂纹着价目表，供${he}卖淫时使用，${his}的左臂纹着简单的游客指南，供${he}为公众服务时使用。`;
						break;
					case "rude words":
						r += `${His} 的手臂上有如何束缚 ${him} 以便实施强奸的指导说明，包括在 ${his} 手腕处的最佳固定点指示。`;
						break;
					case "degradation":
						if (child.dick > 0) {
							if (child.vagina > -1) {
								if (child.boobs > 600) {
									r += `'Boobs Pussy Cock Asshole'被纹在${his}的左臂上，而'Suck Fuck Hurt Rape'被纹在${his}的右臂上。 `;
								} else {
									r += `'Half Pussy & Half Cock'纹在了${his}的左臂上，'All Whore'纹在了${his}的右臂上。 `;
								}
							} else if (child.boobs > 600) {
								r += `'我以前没有胸部'纹在${his}的左臂上，'我并非一直喜欢被插'纹在${his}的右臂上。`;
							} else {
								r += `“我承诺会喷很多精液”纹在 ${his} 的左臂上，而“如果你fuck我的屁股”纹在 ${his} 的右臂上。 `;
							}
						} else {
							if (child.boobs > 800 && child.lactation > 0) {
								r += `“AAA级挤奶者”纹在 ${his} 的左臂上，“AAA级育种者”纹在 ${his} 的右臂上。 `;
							} else if (child.visualAge < 15) {
								r += `'Teach me how to suck cock' 被纹在${his}的左臂上，而 'Teach me how to take dick' 被纹在${his}的右臂上。`;
							} else {
								r += `“像我这样的性奴有很多”纹在${his}的左臂上，而“但这个是${getWrittenTitle(child)}的”纹在${his}的右臂上。`;
							}
						}
						break;
					case "Asian art":
						r += `凶猛龙形的纹身盘绕在${his}的双臂上。`;
						break;
					case "scenes":
						r += `${His} 色情纹身覆盖了 ${his} 的手臂；其中包括许多小插图，描绘了性爱场景，并标注了日期，以显示 ${he} 首次以这种方式被性侵的时间。`;
						break;
					case "bovine pattern":
						r += `奶牛斑纹的纹身覆盖了 ${his} 的手臂，但在 ${his} 的肘部前止住。`;
						break;
					case "sacrilege":
						r += `旋转火焰的纹身沿着${his}的双臂向下延伸。`;
						break;
					case "sacrament":
						r += `盘旋荆棘的纹身沿着${his}的双臂向下延伸，最终在每只手背上形成一枚血腥钉子的风格化图案。`;
						break;
					case "possessive":
						r += `${His} 手臂上的纹身描绘了${his} 被你奴役期间的重要时刻，最后以风格化的方式将你名字的首字母纹在${his} 左手，第二个字母纹在右手。 `;
						break;
					case "paternalist":
						if (child.dick > 0) {
							if (child.vagina > -1) {
								if (child.boobs > 600) {
									r += `'Boobs Pussy Cock Asshole'被纹在${his}的左臂上，而'Caress Pleasure Stroke Stretch'被纹在${his}的右臂上。 `;
								} else {
									r += `'Half Pussy & Half Cock'纹在了${his}的左臂上，'All Loved'纹在了${his}的右臂上。 `;
								}
							} else if (child.boobs > 600) {
								r += `'我以前没有乳房'被纹在了${his}的左臂上，而'现在我有啦！'被纹在了${his}的右臂上。`;
							} else {
								r += `“我承诺会喷很多精液”纹在 ${his} 的左臂上，而“如果你善待我”纹在 ${his} 的右臂上。 `;
							}
						} else {
							if (child.boobs > 800 && child.lactation > 0) {
								r += `“请喝”纹在${his}的左臂上，“我的奶全是你的”纹在${his}的右臂上。`;
							} else if (child.visualAge < 15) {
								r += `'请教我如何吸精'纹在了${his}的左臂，'请教我如何性交'纹在了${his}的右臂。`;
							} else {
								r += `“像我这样的性奴隶有很多”纹在${his}的左臂上，而“但${getWrittenTitle(child)}爱我”纹在${his}的右臂上。`;
							}
						}
						break;
					default:
						r += `${child.armsTat}`;
						break;
				}
			}

			r += App.Desc.brand(child, "upper arm");
			r += App.Desc.brand(child, "lower arm");
			r += App.Desc.brand(child, "hand");
			r += App.Desc.brand(child, "wrist");

			return r;
		}

		tats.arms = arms;

		function back(child) {
			let r = ``;

			if (child.backTat !== 0) {
				switch (child.backTat) {
					case "tribal pattern":
						r += `${He} 的整个 ${his} 背上纹着一只 ${his} 精神动物的图腾。`;
						break;
					case "flowers":
						r += `${His}的背部覆满数百朵精美的花卉纹身；光是逐一细看就能花上半小时。 `;
						break;
					case "counting":
						r += `${His}的背上纹着计数标记，用来记录${his}性行为的天数 `;
						if (child.weekAcquired === 0) {
							r += `对你的奴役。她们有很多。 `;
						} else {
							if (((V.week - child.weekAcquired) * 7) + jsRandom(-3, 3)) {
								r += `这里的奴隶。只有寥寥几个。 `;
							} else {
								r += `这里的奴隶：其中${child.weeksOwned}人。 `;
							}
						}
						break;
					case "advertisements":
						r += `${He} 把一则宣传这座生态建筑本身的广告纹满了 ${his} 整个后背。`;
						break;
					case "rude words":
						r += `'性奴'纹在 ${his} 的背上；纹身利用宽阔的空间让每个字母 ${V.showInches === 2 ? `six inches` : `fifteen centimeters`} tall, so that ${his} 身份可以从数百个……中辨认出来 ${V.showInches === 2 ? `yards` : `meters`} 高潮。 `;
						break;
					case "degradation":
						r += `${He} has `;
						if (child.dick > 0) {
							if (child.vagina > -1) {
								if (child.boobs > 600) {
									r += `'Futa Slave'`;
								} else {
									r += `'Hermaphrodite'`;
								}
							} else if (child.boobs > 600) {
								r += `'Shemale Slave'`;
							} else {
								r += `'Dickgirl Slave'`;
							}
						} else {
							if (child.boobs > 800 && child.lactation > 0) {
								r += `'Slave Cow'`;
							} else if (child.visualAge < 15) {
								r += `'Slave Girl'`;
							} else {
								r += `'Sex Slave'`;
							}
						}
						r += `以哥特字体纹在${his}的背上。`;
						break;
					case "Asian art":
						r += `一条亚洲龙以环形纹在${his}的背上；这条龙有一些细微特征，按传统含义，与${his}的个性有关。 `;
						break;
					case "scenes":
						if (child.vagina === -1) {
							r += `一幅线稿风格的图纹在${his}整个背部上展示出${child.slaveName} ${himself}在骑着一根阴茎时大量射精的场景。`;
						} else if (child.lactation > 0) {
							r += `一幅线描图纹遍${his}整个背部，画的是${child.slaveName} ${himself}正在给一对${his}同伴奴隶哺乳。`;
						} else if (child.skill.vaginal >= 100) {
							r += `一幅线描风格的 ${child.slaveName} ${himself} 以反向牛仔姿势进行性行为并张开 ${his} 阴道的图案，被纹在 ${his} 整个背部。`;
						} else if (PC.vagina !== -1) {
							r += `一幅线稿风格的${child.slaveName} ${himself}吃阴道的画面纹在了${his}整个背部。 `;
						} else {
							r += `一幅线描风格的 ${child.slaveName} ${himself} 深喉插入阴茎的图案被纹在 ${his} 整个背部。 `;
						}
						break;
					case "bovine patterns":
						r += `${His} 的背部纹成了奶牛斑驳侧腹的样子。 `;
						break;
					case "sacrilege":
						r += `${He}的整个${his}背部纹有一对发黑的翅膀。 `;
						break;
					case "sacrament":
						r += `${He} 在 ${his} 整个背部纹有一对纯白色的翅膀。`;
						break;
					case "possessive":
						r += `${his}奴隶合同的删节艺术化版本纹在${his}整个背上。 `;
						break;
					case "paternalist":
						r += `${He} 把你的名字和顶层公寓的位置纹在 ${his} 上背部，这样如果 ${he} 走失了，好心的市民可以把 ${him} 送回给你。`;
						break;
					default:
						r += `${child.backTat}`;
				}
			}

			r += App.Desc.brand(child, "back");

			return r;
		}

		tats.back = back;

		function boobs(child) {
			let r = ``;

			if (child.boobsTat !== 0) {
				switch (child.boobsTat) {
					case "tribal patterns":
						r += `${His} 的胸部和乳房上纹有部落图案，聚焦于 ${his} 的乳头。`;
						break;
					case "flowers":
						r += `${His}的胸部纹着开花藤蔓的图案，精致地勾勒出${his}的乳房。 `;
						break;
					case "counting":
						if (child.counter.mammary === 0) {
							r += `${his}胸口正中纹有一条横线，等${he}有过一些之后，可在其下方刻上记录${his}次乳房接触的符号。 `;
						} else if (child.counter.mammary < 500) {
							r += `小巧的阴茎、嘴唇、乳房，甚至阴蒂的符号被纹身在${his}的凹陷处，每一个都对应${his}的一次乳房经历。`;
						} else {
							r += `小巧的阴茎、嘴唇、乳房，甚至阴蒂的符号覆盖了${his}的乳房、凹陷处和两侧，每一个都对应${his}的一次乳房经历。`;
						}
						break;
					case "advertisements":
						r += `'Fuck Me!'被纹在${his}的胸部上，字体如此之大，以至于从很远的地方都能看到这个词。 `;
						break;
					case "rude words":
						r += `'Fuckslave'被纹在${his}的胸部上，用如此大的字母，以至于这个词从很远的地方都能看到。`;
						break;
					case "degradation":
						r += `'${getWrittenTitle(child)}'s'纹在了${his}右乳的上方；'Bitch'纹在了${his}左乳的上方。`;
						break;
					case "Asian art":
						r += `在${his}的上胸部纹着一只章鱼；它的触手向下延伸，包裹住${his}的乳房，触手的尖端接近但未能触及每个乳头。 `;
						break;
					case "scenes":
						r += `${His} 的胸部纹满了淫秽的场景；每一对 ${his} 的乳房都展示着一个阴茎正在接受乳头性交，每一对 ${his} 的锁骨都展示着一个女人正在深喉一个巨大的阴茎。 `;
						break;
					case "bovine patterns":
						r += `${His}的胸部被纹成荷斯坦奶牛的样子，${his}的乳房则裸露在外以引人注目。 `;
						break;
					case "sacrilege":
						r += `${his}的每只乳房上都纹着一个五角星的图案，而${his}的乳头则位于中心。`;
						break;
					case "sacrament":
						r += `${his}的每只乳房上都纹着一个十字架的图案，而${his}的乳头则位于中心。`;
						break;
					case "possessive":
						r += `你的个人符号纹身在${his}左乳上方，'${PlayerName()}'在${his}右乳上方，其余的${his}胸部和乳房裸露在外。 `;
						break;
					case "paternalist":
						r += `'${getWrittenTitle(child)}'s'纹在了${his}右乳的上方；'Darling'纹在了${his}左乳的上方。`;
						break;
					default:
						r += `${child.boobsTat}`;
						break;
				}
			}

			return r;
		}

		tats.boobs = boobs;

		function butt(child) {
			let r = ``;

			if (child.buttTat !== 0) {
				switch (child.buttTat) {
					case "tribal patterns":
						r += `${His}的臀部和髋部纹着强调${his}女性曲线的部落图案。 `;
						break;
					case "flowers":
						r += `${His}的髋部纹有可爱的花卉图案。 `;
						break;
					case "counting":
						if (child.counter.anal === 0) {
							r += `在${his}臀部顶部纹有一条水平线，用于记录${his}肛交经历的符号，待${he}有所经历后将刻写在下方。`;
						} else if (child.counter.anal < 500) {
							r += `小小的阴茎符号纹满了${his}臀部的上方，每${he}被肛交一次就纹一个。 `;
						} else {
							r += `小小的阴茎符号纹身遍布 ${his} 整个臀部，证明其经历了漫长的肛交奴役。 `;
						}
						break;
					case "advertisements":
						r += `“猛推”横纹在${his}的左臀上；“塞进去”横纹在${his}的右臀上。`;
						break;
					case "rude words":
						r += `${child.vagina > 0 ? `'不行。 2'` : `'不行。 1'`} is tattooed across ${his} left buttock; 'Fuckhole' is tattooed across ${his} right. `;
						break;
					case "degradation":
						r += `“Treat it”纹在了${his}的左臀；“Like a Pussy”纹在了${his}的右臀。 `;
						break;
					case "Asian art":
						r += `${his}的每只臀部都纹着一条盘绕的龙，正有意义地朝向${his}的肛门。`;
						break;
					case "scenes":
						if (child.dick > 0 && child.balls > 0) {
							r += `${His}的臀部纹着淫秽的场景；每个${his}的臀部都展示着一个微笑的跨性别者奉献出${his}的肛门，而每个${his}的 thighs 展示着一个跨性别者同时被 sodomized 和 sodomizing 的后视图。 `;
						} else if (child.dick > 0) {
							r += `${His} buttocks are tattooed with lewd scenes; each of ${his} 臀部显示一名被阉割者，双腿并拢以遮掩 ${his} cock and display ${his} anus, while each of ${his} 大腿显示一名被阉割者正被双插于 ${his} gaping anus. `;
						} else {
							r += `${His} 臀部纹有淫秽场景；每个 ${his} 臀部都展示着一名女子被肛交，每个 ${his} 大腿都展示着一名女子被多人同时在所有 ${his} 隐秘处侵犯。`;
						}
						break;
					case "bovine patterns":
						r += `${His}的臀部纹着像荷斯坦奶牛那样的大块黑色斑纹。 `;
						break;
					case "sacrilege":
						r += `'这不是一种罪'纹在了${his}的左臀上；${child.vagina > -1 ? `'If I don't enjoy it'` : `'I'm a girl'`} is tattooed across ${his} right. `;
						break;
					case "sacrament":
						r += `'这是我的惩罚'被纹在了${his}的左臀上；${child.vagina > -1 ? `'Make me suffer.'` : `'As a slave.'`} is tattooed across ${his} right. `;
						break;
					case "possessive":
						r += `“${PC.slaveName}让我成了他们的人”纹在${his}的左臀上；“${desc}”纹在${his}的右臀上。`;
						break;
					case "paternalist":
						r += `“温柔待它”横纹在${his}的左臀上；“轻柔”横纹在${his}的右臀上。`;
						break;
					default:
						r += `${child.buttTat}`;
						break;
				}
			}

			r += App.Desc.brand(child, "buttock");

			return r;
		}

		tats.butt = butt;

		function dick(child) {
			let r = ``;

			if (!child.fuckdoll) {
				if (child.dick !== 0 && child.dickTat !== 0) {
					switch (child.dickTat) {
						case "tribal patterns":
							r += `${His}的阴茎上纹着部落图案。`;
							break;
						case "flowers":
							r += `${His}的阴茎上纹着一条缠绕其茎部的藤蔓。 `;
							break;
						case "counting":
							if (child.counter.penetrative === 0) {
								r += `在${his}的阴茎根部纹有一条水平线，用于在其下方刻上计数${his}插入式战绩的符号，一旦${he}有了一些。 `;
							} else if (child.counter.penetrative < 500) {
								r += `在${his}的阴茎上布满了小肛门、阴道和嘴巴的纹身，记录着${his}的性交经历。 `;
							} else {
								r += `在 ${his} 的阴茎上到处都纹着小肛门、阴道和嘴巴的符号，记录着 ${his} 的性交经历。${He} 有这么多，以至于它们也辐射到 ${his} 的胯部。`;
							}
							break;
						case "advertisements":
							r += `${His} 只读到 'Sissy Slut.' `;
							break;
						case "rude words":
							r += `${His} 鸡读作 'Bitchstick.' `;
							break;
						case "degradation":
							if (child.anus === 0) {
								r += `${His} 的鸡巴上写着『100% 处女肛门』。`;
							} else {
								r += `${His}的鸡巴上写着『被肛交时会射精』。 `;
							}
							break;
						case "Asian art":
							r += `${His}的阴茎两侧各有一条亚洲龙飞向顶端。 `;
							break;
						case "bovine patterns":
							r += `${His}的阴茎上有纹身，使其看起来有点像公牛的阴茎。 `;
							break;
						case "sacrilege":
							r += `${His}的阴茎上布满了微小的文字，每个文字都源自亵渎的文本。 `;
							break;
						case "sacrament":
							r += `${His}的阴茎上布满了微小的文字，每个文字都源自神圣的经文。 `;
							break;
						case "possessive":
							r += `${His} 的阴茎侧面纹着一个身份识别条形码。`;
							break;
						case "paternalist":
							if (child.anus === 0) {
								r += `${His}的阴茎上写着'Still an Ass Virgin.' `;
							} else {
								r += `${His}的鸡巴上写着『被抚摸时会射精』。 `;
							}
							break;
						default:
							r += `${child.dickTat}`;
					}
				}
			}

			return r;
		}

		tats.dick = dick;

		function lips(child) {
			let r = ``;

			if (child.lipsTat !== 0) {
				switch (child.lipsTat) {
					case "tribal patterns":
						r += `${His}脸上纹着部落图案，让${him}显得神秘而充满异域风情。 `;
						break;
					case "flowers":
						r += `${His}脸上极少的纹身仅限于每边脸颊上的一朵可爱小花。 `;
						break;
					case "counting":
						if (child.counter.oral === 0) {
							r += `在${his}脸颊上纹有一条横线，等${he}有过一些之后，可在其下方刻上记录${his}次口交总数的符号。 `;
						} else if (child.counter.oral < 500) {
							r += `在${his}的脸颊上，到处都纹着小阴茎、阴道和肛门的符号，每一个符号代表${he}吸吮过的东西。 `;
						} else {
							r += `${his}的脸、额头和脖子上布满了小阴茎、阴道和肛门的纹身符号，每一个都代表${he}吸过的每一样东西。`;
						}
						break;
					case "advertisements":
						r += `${His} 的面部纹身包括‘Facefuck Me’横跨 ${his} 的额头，‘Cock’在 ${his} 嘴的左边，‘Sucker’在 ${his} 嘴的右边。`;
						break;
					case "rude words":
						r += `${His} 的面部纹身包括‘Sex Slave’横跨 ${his} 的额头，‘Face’在 ${his} 嘴的左边，‘Pussy’在 ${his} 嘴的右边。`;
						break;
					case "degradation":
						r += `“${desc}”纹在 ${his} 的额头上。 `;
						break;
					case "Asian art":
						r += `${He}的一侧太阳穴上纹着一棵盛开的樱花树；粉色花瓣点点洒落在${his}的脸颊上。 `;
						break;
					case "bovine patterns":
						r += `${His}的面部有微妙的纹身，使${him}显得颇有几分牛样。 `;
						break;
					case "permanent makeup":
						if (child.makeup !== 0) {
							r += `${His} 的普通妆容很难与底下的纹身区分开。`;
						}
						break;
					case "sacrilege":
						r += `${His}的面部有微妙的纹身，使${him}显得明显具有恶魔般的外貌。 `;
						break;
					case "sacrament":
						r += `${His}的面部有微妙的纹身，使${him}显得明显具有天使般的外貌。 `;
						break;
					case "possessive":
						r += `“${PlayerName()}的财产”纹在${his}的额头上。`;
						break;
					case "paternalist":
						r += `“挚爱的${desc}”纹在${his}的一侧脸颊上。 `;
						break;
					default:
						r += `${child.lipsTat}`;
						break;
				}
			}

			r += App.Desc.brand(child, "lips");

			return r;
		}

		tats.lips = lips;

		function shoulders(child) {
			let r = ``;

			if (child.shouldersTat !== 0) {
				switch (child.shouldersTat) {
					case "tribal patterns":
						r += `部落纹身以旋涡图案环绕${his}的双肩。 `;
						break;
					case "flowers":
						r += `每侧肩膀上都有华丽的花朵纹身。`;
						break;
					case "counting":
						r += `一个记录 ${his} 收入与所得的“¤”纹身覆盖着 ${his} 的肩膀。 `;
						break;
					case "advertisements":
						if (child.vagina < 0) {
							r += `'Two Hole Whore'纹在了${his}的每个肩膀上。 `;
						} else {
							r += `'Three Hole Whore'纹在了${his}的每个肩膀上。 `;
						}
						break;
					case "rude words":
						r += `'Dickholster'纹在了${his}的左肩上，'Fuckmeat'纹在了${his}的右肩上。 `;
						break;
					case "degradation":
						r += `'Hurt Me'纹在了${his}的左肩上，'Rape Me'纹在了${his}的右肩上。 `;
						break;
					case "Asian art":
						r += `美丽的、色彩斑斓的纹身覆盖了${his}的上半身：一条被风吹动的海浪线冲击着山脉，横跨在${his}的锁骨上，并环绕着双肩。 `;
						break;
					case "scenes":
						if (child.vagina < 0) {
							r += `一个风格化的阴茎插入张开嘴巴的图案被纹在 ${his}的左肩上，而一个类似的阴茎插入肛门的图案被纹在 ${his}的右肩上。 `;
						} else {
							r += `${his}左肩上纹着一幅风格化的阴茎插入阴道的图案，而${his}右肩则有类似阴茎插入肛门的图案。`;
						}
						break;
					case "bovine patterns":
						r += `${His} 肩膀上点缀着牛斑纹身。 `;
						break;
					case "sacrilege":
						r += `描绘恶魔裸体人物的纹身装饰着 ${his} 的肩膀。 `;
						break;
					case "sacrament":
						r += `描绘圣人裸体人物的纹身装饰着 ${his} 的肩膀。 `;
						break;
					case "possessive":
						r += `一幅心形中你的面容的画像被纹在${his}的左肩上，而一个相同的心形中纹着“我爱我的${getWrittenTitle(child)}”几个字，位于${his}的右侧。`;
						break;
					case "paternalist":
						r += `“爱我”纹在${his}的左肩上，“教我”纹在${his}的右肩上。`;
						break;
				}
			}

			r += App.Desc.brand(child, "shoulder");

			return r;
		}

		tats.shoulders = shoulders;

		function stamp(child) {
			let r = ``;

			if (child.stampTat !== 0) {
				switch (child.stampTat) {
					case "tribal patterns":
						r += `${He}有部落图案的臀部纹身。 `;
						break;
					case "flowers":
						r += `${He} 有一个花卉图案的后腰纹身。 `;
						break;
					case "counting":
						if (child.anus === 0) {
							r += `${He}在${his}的后腰上纹了一根虚线勾勒的阴茎轮廓。 `;
						} else {
							r += `${He} 的下背部纹着一幅巨大的阴茎 ${he} 的轮廓，那是 ${his} 肛门处曾经有过的最大尺寸的 ${his}。`;
						}
						break;
					case "advertisements":
						r += `${He} 有一个纹身，上面写着'Fuck my ass!' `;
						break;
					case "rude words":
						r += `${He}有一个下背纹身，上面写着“后门入口”，并带有一个向下的箭头。 `;
						break;
					case "degradation":
						r += `${He} 的臀部上有一个由哥特字体组成的纹身，写着‘肛交妓女’。`;
						break;
					case "Asian art":
						r += `${his}的下背部纹着一幅传统亚洲家庭场景，描绘了${child.slaveName}身着华贵丝绸，与${PC.title ? `gentleman` : `lady`}. The slave and the ${PC.title ? `gentleman` : `lady`} are kissing passionately as ${PC.title ? `he` : `she`} `;
						if (child.vagina < 0) {
							r += `穿透孩子的肛门。 `;
						} else if (child.bellyPreg >= 1500 || child.bellyImplant >= 1500) {
							r += `拥抱孩子的${child.pregKnown ? `pregnant` : `rounded`} 腹部。 `;
						} else {
							r += `穿透孩子的阴道。`;
						}
						break;
					case "scenes":
						r += `${He}有一个纹身，显示一个阴茎进入肛门，明显是${hers}的。 `;
						break;
					case "bovine patterns":
						r += `${He}在${his}的下背部纹有一个识别条形码。 `;
						break;
					case "sacrilege":
						r += `${He} 的臀部上有一个纹身，写着‘fuck my ass and be damned.’`;
						break;
					case "sacrament":
						r += `${He} 的臀部上有一个纹身，写着‘fuck my ass and be blessed.’`;
						break;
					case "possessive":
						r += `${He} 有一个后腰纹身，上面写着“${PC.slaveName}的${desc}”。`;
						break;
					case "paternalist":
						r += `${He} 的臀部纹身写着‘慢慢 fucking 我’，并有一个箭头向下指着。 `;
						break;
					default:
						r += `${child.stampTat}`;
						break;
				}

				r += App.Desc.brand(child, "lower back");
			}

			return r;
		}

		tats.stamp = stamp;

		function vagina(child) {
			let r = ``;

			if (child.vaginaTat !== 0) {
				switch (child.vaginaTat) {
					case "tribal patterns":
						r += `${His}的腹部纹有部落图案，将视线引向${his} ${child.dick ? `cock` : child.vagina === -1 ? `featureless crotch` : `vagina`}. `;
						break;
					case "flowers":
						r += `${His}腹部刺有一处雅致的纹身，图案是${child.dick ? `lily with a large stamen` : `blooming flower`}. `;
						break;
					case "counting":
						if (child.counter.vaginal === 0) {
							r += `${His} 的腹部上写着“计数从另一侧开始，抱歉。” `;
						} else if (child.counter.vaginal < 500) {
							r += `小阴茎符号纹满了 ${his} 的腹部，每一个都代表 ${he} 被操过一次。`;
						} else {
							r += `小小的阴茎符号纹身遍布在${his}的腹部，每一个都代表一次${he}被插过的经历。数量如此之多，以至于它们蔓延到了${his}的乳房和${his}的两侧。`;
						}
						break;
					case "advertisements":
						r += `${His} 腹部读取 ${child.vagina < 0 ? `'后入口另一侧。'` : `'“插入阴茎”，带有一个向下的箭头。`} `;
						break;
					case "rude words":
						r += `${His} 腹部读取 ${child.vagina < 0 ? `'“无用，改为强奸肛门”，带有一个向下的箭头` : `'Fucktoy'`}. `;
						break;
					case "degradation":
						r += `${His}的腹部纹着${child.dick ? `一个向下的箭头，上面写着“被肛交时会弹跳。”'` : `gothic script that reads '${PC.dick ? PC.vagina ? `Futa` : `Cock` : `Cunt`} Pleaser.'`} `;
						break;
					case "Asian art":
						r += `${He} 的 ${his} 腹部纹着工整的亚洲文字。对不懂这门语言的人来说，它们看起来优雅，但粗略翻译过来，写的是 `;
						if (child.dick > 0 && canAchieveErection(child)) {
							r += `'dick girl slut.' `;
						} else if (child.dick > 0) {
							r += `'limp dick slut.' `;
						} else if (child.pregKnown && child.bellyPreg >= 100) {
							r += `'pregnant cow.' `;
						} else if (child.physicalAge < 13) {
							r += `'horny little bitch.' `;
						} else {
							r += `'sex slave.' `;
						}
						break;
					case "scenes":
						r += `${His}腹部刺着淫秽的图案。图案描绘着${child.dick ? child.balls ? `sodomy of a shemale` : `sodomy of a gelding` : child.vagina === -1 ? `sodomy of a null` : `loving intercourse`}. `;
						break;
					case "bovine patterns":
						r += `${His}的腹部纹有荷斯坦奶牛花纹的纹身。 `;
						break;
					case "sacrilege":
						r += `${His}腹部刺有多种异端符号。 `;
						break;
					case "sacrament":
						r += `${His}腹部刺有多种宗教符号。 `;
						break;
					case "possessive":
						r += `${His}的腹部纹着 `;
						if (child.dick > 0 && canAchieveErection(child)) {
							r += `'Dick girl slave `;
						} else if (child.dick > 0) {
							r += `'Limp dick slave `;
						} else if (child.counter.births > 5) {
							r += `'Breeder slave `;
						} else if (child.actualAge < 13) {
							r += `'loli slave `;	// TODO: not sure about this
						} else {
							r += `'Sex slave `;
						}
						r += `属于${getWrittenTitle(child)} ${PC.slaveName}。' `;
						break;
					case "paternalist":
						r += `${His} 的腹部纹着一个向下指的箭头，上面写着‘让我们聚在一起。’ `;
						break;
					case "lewd crest":
						r += `${His} 的下腹部纹有一个风格化的剪影，其形状让人联想到 ${child.ovaries || child.mpreg ? `${his}` : `a`} womb. `;
						break;
					default:
						r += `${child.vaginaTat}`;
						break;
				}
			}

			return r;
		}

		tats.vagina = vagina;
	}

	function upperFace(child) {
		let r = ``;

		if (!child.fuckdoll) {
			if (hasAnyProstheticEyes(child)) {
				r += `${He}有${App.Desc.eyesType(child)}。 `;
			}

			if (child.eyewear === "corrective glasses" || child.eyewear === "blurring glasses" || child.eyewear === "glasses") {
				r += `${He}戴着一对 `;
				switch (child.clothes) {
					case "a ball gown":
					case "a slave gown":
						r += `nice frameless glasses,`;
						break;
					case "a schoolgirl outfit":
						r += `角质框眼镜提升 ${his} 的女学生造型，`;
						break;
					default:
						r += `简单的金属丝框眼镜，`;
						break;
				}

				if (getWorstVision(child) >= 2) {
					if (child.eyewear === "blurring glasses") {
						r += ` 其设计目的是使${his}的视力模糊，让${him}变得笨拙。 `;
					} else {
						r += ` 这些只是摆设。 `;
					}
				} else if (getWorstVision(child) >= 1) {
					if (child.eyewear === "corrective glasses") {
						r += ` 能矫正 ${his} 视力。`;
					} else {
						r += ` 这些对 ${his} 的 <span class="yellow">近视</span> 以及随之而来的笨拙毫无帮助。 `;
					}
				} else {
					r += ` 由于 ${he} <span class="red">失明，</span>这些只是摆设。${He} 小心翼翼地移动，以免撞到东西。 `;
				}
			} else {
				if (getWorstVision(child) >= 2) {
					if (child.eyewear === "blurring contacts") {
						r += `${He}戴着旨在模糊${his}视力的隐形眼镜，使${him}变得笨拙。 `;
					}
				} else if (getWorstVision(child) >= 1) {
					if (child.eyewear === "corrective contacts") {
						r += `${He}戴着隐形眼镜以矫正${his}的<span class="yellow">近视。</span> `;
					} else {
						r += `${He} 的 <span class="yellow">近视,</span>，因此有点笨手笨脚。 `;
					}
				} else {
					r += `${He} <span class="red">失明，</span>因此行动极为小心。 `;
				}
			}

			if (child.earwear === "hearing aids" || child.earwear === "muffling ear plugs" || child.earwear === "deafening ear plugs") {
				r += `在${his}的耳朵上，${he}佩戴着 `;
				if (child.earwear === "hearing aids") {
					r += `一对助听器，`;
					if (child.hears > -1) {
						r += `这些对纠正${his}本就足够的听力几乎毫无作用。 `;
					} else if (child.hears === -1) {
						r += `这些用于矫正${his}的<span class="yellow">听力障碍。</span>`;
					} else {
						r += `由于${his} <span class="red">耳聋，</span>这些毫无用处。 `;
					}
				} else if (child.earwear === "muffling ear plugs") {
					r += `一副小型泡沫耳塞， `;
					if (child.hears > -1) {
						r += `这明显<span class="yellow">闷住了${his}的听力。</span> `;
					} else if (child.hears === -1) {
						r += `这些毫无意义，因为${he}已经<span class="yellow">听力不佳。</span> `;
					} else {
						r += `这些毫无意义，因为${he}完全<span class="red">聋了。</span>`;
					}
				} else if (child.earwear === "deafening ear plugs") {
					r += `一副大型硅胶耳塞， `;
					if (child.hears > -1) {
						r += `这会<span class="red">使${his}的听觉失效。</span> `;
					} else if (child.hears === -1) {
						r += `这些会损害${his}的听力，严重到<span class="red">耳聋的地步。</span> `;
					} else {
						r += `这些毫无意义，因为${he}已经<span class="red">聋了。</span>`;
					}
				}
			} else {
				if (child.hears === -1) {
					r += `${He}的<span class="yellow">听力不佳，</span>因此有些紧张。 `;
				} else if (child.hears < -1) {
					r += `${He} <span class="red">失聪，</span>并因此变得过度多疑。 `;
				}
			}
		} else {
			r += `${His}的脸被 Fuckdoll 服从顶部的 ${his}头一直遮盖到 ${his}的脸孔，完全看不出任何特征。 `;
		}

		return r;
	}

	function vagina(child) {
		let r = ``;
		let pubertyAge = Math.min(child.pubertyAgeXX, child.pubertyAgeXY);

		if (child.dick > 0) {
			if (child.vagina > -1) {
				r += `${His} `;
				if (child.genes === "XX") {
					r += `beautifully natural `;
				} else if (child.ovaries === 1) {
					r += `finely crafted `;
				} else {
					r += `artificial `;
				}
				r += `阴道位于${his}阴茎的基部下方， `;
				if (child.scrotum > 3 && child.balls <= child.scrotum) {
					r += `尽管它几乎完全被${his}下垂的阴囊遮住。 `;
				} else if (child.scrotum > 1 && child.balls > 0) {
					r += `其上半部分被 ${his} 个球体遮住。 `;
				} else if (canAchieveErection(child)) {
					r += `并无缝融入 ${his} 的柱身。 `;
				} else {
					if (child.dick > 3) {
						r += `尽管它几乎完全被${his}柔软的阴茎肉遮住。 `;
					} else {
						r += `它充当一个柔软的小阴蒂肉棒的作用。 `;
					}
				}

				if (child.clit === 0) {
					r += `${his} 阴茎的基部位于正常女性阴蒂的位置。 `;
				}
			}
		}

		if (child.vagina > -1) {
			switch (child.vagina) {
				case 10:
					r += `${His} 的阴道因数百次分娩而彻底毁坏。一个人几乎可以轻松地将手臂伸入其中，而 ${he} 现在甚至难以通过阴道性交获得快感。 ${His} 的阴道深不可测，`;
					break;
				case 3:
					r += `${His} 老婆的阴道很松，`;
					break;
				case 2:
					r += `${His} 肉体相当紧，`;
					break;
				case 1:
					r += `${His}的阴道紧致且诱人， `;
					break;
				case 0:
					r += `${He}是一个<span class="lime">处女。</span> ${His}的阴部很新鲜， `;
					break;
				default:
					r += `${His} 阴道极其深邃，`;
					break;
			}

			if (child.labia === 0) {
				r += ``;
			} else if (child.labia === 1) {
				r += ``;
			} else if (child.labia === 2) {
				r += ``;
			} else {
				r += ``;
			}

			if (V.seeRace) {
				switch (child.race) {
					case "white":
						r += `pink pussylips. `;
						break;
					case "asian":
						r += `深色的 ${child.race} 阴唇。`;
						break;
					case "middle eastern":
						r += `深色的 ${child.race} 阴唇。`;
						break;
					case "latina":
						r += `深色的 ${child.race} 阴唇。`;
						break;
					case "black":
						r += `深色的 ${child.race} 阴唇。`;
						break;
					default:
						r += `${child.skin} pussylips. `;
						break;
				}
			} else {
				r += `${child.skin} pussylips. `;
			}

			if (child.vagina > -1) {
				if (child.vaginaLube === 0) {
					if (child.vagina > 0 && !child.chastityVagina) {
						r += `${He}自然分泌的湿润很少，因此必须要求${he}为任何人使用${his}的阴道时，保持${himself}的人工润滑。`;
					} else {
						r += `${He} 几乎没有自然的湿润。`;
					}

					if (child.prostate !== 0) {
						if (child.dick === 0) {
							r += `In stark contrast, however, ${he}'s been given a functional prostate gland. It's attached to ${his} urethra, of course, so despite ${his} dryness, ${he} squirts ${child.balls ? `semen` : `fluid`} when ${he} orgasms. `;
							if (child.prostate > 2) {
								r += `由于其中嵌入了植入物，那次喷溅更像是一次爆发；${he} 会浸湿 ${himself} 以及 ${him} 附近的任何人。 `;
							}
						}
					}
				} else if (child.vaginaLube < 2) {
					if (child.aphrodisiacs > 0 || child.inflationType === "aphrodisiacs") {
						r += `催情剂让她们${child.aphrodisiacs > 1 || child.inflationType === "aphrodisiac" && child.inflation >= 2 ? ` sopping` : ``} wet. `;
					} else if (child.energy > 95) {
						r += `身为花痴，${he}几乎总是湿的。 `;
					} else if (child.fetishStrength > 60 && child.fetishKnown) {
						r += `从${he}有多湿来判断，${he}大概正在幻想着`;

						switch (child.fetish) {
							case "buttslut":
								r += `being buttfucked. `;
								break;
							case "cumslut":
								r += `being facefucked. `;
								break;
							case "humiliation":
								r += `being humiliated. `;
								break;
							case "submissive":
								r += `submission. `;
								break;
							case "dom":
								r += `dominating someone. `;
								break;
							case "sadist":
								r += `hurting someone. `;
								break;
							case "masochist":
								r += `pain. `;
								break;
							case "pregnancy":
								r += `getting pregnant. `;
								break;
							case "boobs":
								r += `boobs. `;
								break;
							default:
								r += `getting fucked. `;
								break;
						}
					} else if (child.devotion > 50) {
						r += `作为忠实的性奴隶，${he}毫不费力地让${himself}为${his} ${getWrittenTitle(child)}保持湿润。`;
					} else if (child.devotion > 20) {
						r += `作为一个顺从的性奴，${he}尽${his}所能让${himself}保持湿润，以满足${his}的${getWrittenTitle(child)}。`;
					}

					if (child.prostate !== 0) {
						if (child.dick === 0) {
							r += `奇怪的是，${he}被赋予了一个有功能的前列腺。当然，它连接在${his}的尿道${child.balls ? `which in combination with ${his} testicles make ${his} 每次高潮时都会喷出大量液体和精液` : `so ${he} squirts copiously when ${he} orgasms`}. `;
							if (child.prostate > 2) {
								r += `由于植入物嵌入其中；那股涌出的液体更像是洪水。与${him}相处时必须频繁更换衣物，因为${he}会将你、${himself}以及${he}正在被插入的东西都浸湿。`;
							}
						}
					}
				} else {
					if (child.aphrodisiacs > 0 || child.inflationType === "aphrodisiac") {
						r += `春药和 ${his} 自然产生大量女性润滑液的结合正在产生巨大影响。${His} 的阴道完全被女性润滑液覆盖，而 ${he} 的气味则强烈地散发着湿润、干净的阴道味道。 `;
					} else if (child.energy > 95) {
						r += `${He} 的阴道天生湿润，再加上 ${his} 的性欲亢奋，简直湿透了。${He} 散发着干净的女性性兴奋的气味。`;
					} else if (child.fetishStrength > 60 && child.fetishKnown) {
						r += `${His} 自然湿润的阴道几乎滴落女性润滑液，而 ${he} 的气味散发着干净的女性性兴奋。${He} 可能正在幻想 `;

						switch (child.fetish) {
							case "buttslut":
								r += `being buttfucked. `;
								break;
							case "cumslut":
								r += `being facefucked. `;
								break;
							case "humiliation":
								r += `being humiliated. `;
								break;
							case "submissive":
								r += `submission. `;
								break;
							case "dom":
								r += `dominating someone. `;
								break;
							case "sadist":
								r += `hurting someone. `;
								break;
							case "masochist":
								r += `pain. `;
								break;
							case "pregnancy":
								if (child.pregKnown) {
									r += `growing rounder. `;
								} else {
									r += `getting pregnant. `;
								}
								break;
							case "boobs":
								r += `boobs. `;
								break;
							default:
								r += `getting fucked. `;
								break;
						}
					} else if (child.devotion > 50) {
						r += `${His}的阴道几乎总是湿漉漉的，但你靠近她让${him}几乎要滴下来了。 `;
					} else if (child.devotion > 20) {
						r += `${His}的阴道几乎总是湿漉漉的，你靠近她并没有改变这一点。 `;
					} else {
						r += `${His} 的阴道几乎总是湿漉漉的，不管 ${his} 的感受如何。`;
					}

					if (child.prostate !== 0) {
						if (child.dick === 0) {
							r += `奇怪的是，${he}被赋予了一个有功能的前列腺。当然，它连接在${his}的尿道${child.balls ? `which in combination with ${his} testicles make ${his} 每次高潮时都会喷出异常大量的液体和精液` : `meaning that when ${he} orgasms, ${he} squirts an unreasonable volume of fluid`}. `;
							if (child.prostate > 2) {
								r += `植入了植入物后，那股喷涌简直惊人。${him}周围的一切都有被溅到的风险。和${him}在一起时，换洗衣物必不可少，事后清理的用品也同样必备。`;
							}
						}
					}
				}
			}

			r += accessories.vaginal(child);

			if (child.ovaImplant !== 0) {
				switch (child.ovaImplant) {
					case "fertility":
						r += `${His}的卵巢上附着一对植入物以促进排卵${child.preg < -1 ? `, not that it does ${him} any good` : ``}. `;
						break;
					case "sympathy":
						r += `${His}的卵巢上附着一对相连的植入物，因此当一侧排卵时，另一侧也会同时排卵。 `;
						break;
					case "asexual":
						r += `${his}的一个卵巢已经被替换为一个人工制造的精子囊，用于受精${he}所产的任何卵子。`;
						break;
				}
			}

			if (!child.dick && !child.balls && child.vagina < 0 && arcology.FSRestart > 60) {
				r += `社会对${his}完全丧失生育能力颇为赞赏。`;
			}

			if (child.race === "catgirl") {
				switch (child.pubicHStyle) {
					case "hairless":
					case "bald":
					case "waxed":
						r += `${His} ${child.skin} 的阴部毛发丝滑，与 ${his} 其余毛发难以区分。 `;
						break;
					case "in a strip":
						r += `${He}在${his}正上方有一排可爱的${child.pubicHColor}毛发 ${child.dick ?`cock` : child.vagina === -1 ? `smoothness` : `pussy`}. `;
						break;
					case "neat":
						r += `${He} has a patch of ${child.pubicHColor} fur above ${his} ${child.dick ? `cock` : child.vagina === -1 ? `smoothness` : `pussy`}, standing out against the rest of ${his} ${child.skin} fur. `;
						break;
					case "bushy in the front and neat in the rear":
					case "bushy":
						r += `${His} ${child.pubicHColor} 的毛发在 ${his} 周围格外浓密，${child.dick ? `cock` : child.vagina === -1 ? `smoothness` : `pussy`}. `;
						break;
					case "very bushy":
						r += `${He}在${his}周围有一丛名副其实的${child.pubicHColor}毛 ${child.dick ? `cock` : child.vagina === -1 ? `smoothness` : `pussy`}, coloring out to ${his} 大腿。 `;
						break;
					default: {
						r += `${He}在${his}上方有一小块${child.pubicHColor}毛 ${child.dick > 0 ? `cock` : child.vagina === -1 ? `smoothness` : `pussy`}. `;
					}
				}
			} else {
				switch (child.pubicHStyle) {
					case "hairless":
						r += `${He}天生光滑无毛。 `;
						break;
					case "bald":
						r += `${He}不再能长出阴毛，${him}因此变得光洁无毛。 `;
						break;
					case "waxed":
						r += `${He}体毛已蜡除，光滑细腻。 `;
						break;
					case "in a strip":
						r += `${His} ${child.pubicHColor} 的阴毛被蜡除成位于 ${his} 上方的一条窄带 ${child.dick ? `cock` : child.vagina === -1 ? `smoothness` : `pussy`}. `;
						break;
					case "neat":
						r += `${His} ${child.pubicHColor} 的阴毛被蜡除成位于 ${his} 上方整齐的一小片 ${child.dick ? `cock` : child.vagina === -1 ? `smoothness` : `pussy`}. `;
						break;
					case "bushy in the front and neat in the rear":
						r += `${His} ${child.pubicHColor}的阴毛在${his} ${child.dick ? 上方形成天然的灌木丛`cock` : child.vagina === -1 ? `smoothness` : `pussy`}. `;
						break;
					case "bushy":
						r += `${His} ${child.pubicHColor}的阴毛在${his} ${child.dick ? 上方形成天然的灌木丛`cock` : child.vagina === -1 ? `smoothness` : `pussy`}. `;
						break;
					case "very bushy":
						r += `${His} ${child.pubicHColor}的阴毛在${his} ${child.dick ? 上方形成浓密的灌木丛`cock` : child.vagina === -1 ? `smoothness` : `pussy`} that trails up to ${his} navel. `;
						break;
					default:
						if (child.physicalAge < pubertyAge - 2) {
							r += `${He}性发育太不成熟，还没有阴毛。 `;
						} else if (child.physicalAge < pubertyAge - 1) {
							r += `${He} 有几缕稀疏的阴毛。 `;
						} else if (child.physicalAge < pubertyAge) {
							r += `${He} 正值青春期前夕，在 ${his} 上方有一小撮 ${child.pubicHColor} 阴毛 ${child.dick > 0 ? `cock` : child.vagina === -1 ? `smoothness` : `pussy`}. `;
						}
				}
			}

			r += App.Desc.brand(child, "pubic mound");

			if (!child.dick) {
				if (child.clit > 0) {
					if (child.foreskin === 0) {
						if (child.clit === 1) {
							if (child.devotion > 50) {
								r += `${His} 的阴蒂相当大且明显坚硬。 `;
							} else {
								r += `${His} 阴蒂相当大。`;
							}
							r += `${His}没有兜帽，使其更加显眼。 `;
						} else if (child.clit === 2) {
							if (child.devotion > 50) {
								r += `${His} 的阴蒂巨大且明显勃起。 `;
							} else {
								r += `${His} 阴蒂很大。`;
							}
							r += `${His}缺乏包皮罩，加上其尺寸，意味着${he}无法穿任何衣服而不持续受到刺激。 `;
						} else if (child.clit === 3) {
							if (child.devotion > 50) {
								r += `${His}的阴蒂巨大，由于兴奋而勃起，骄傲地突出在外。 `;
							} else {
								r += `${His} 的阴蒂巨大，几乎像一个假阴茎。 `;
							}
						} else if (child.clit === 4) {
							if (child.devotion > 50) {
								r += `${His} 阴蒂已经达到了普通阴茎的大小。它挺立着，但由于缺乏勃起组织，无法达到阴茎那样的硬度。`;
							} else {
								r += `${His} 的阴蒂已经达到了普通阴茎的大小。 `;
							}
						} else {
							if (child.devotion > 50) {
								r += `${His} 的阴蒂非常巨大，已经达到了一个大阴茎的大小。它只是半硬，因为缺乏勃起组织，所以永远无法完全勃起。 `;
							} else {
								r += `${His}的阴蒂巨大，已经达到了大 penis 的大小。 `;
							}
						}
					} else if (child.foreskin === 1) {
						if (child.clit === 1) {
							if (child.devotion > 50) {
								r += `${His} 的阴蒂相当大且明显坚硬。 `;
							} else {
								r += `${His} 阴蒂相当大。`;
							}
							r += `${His} 的阴蒂包皮被拉得很薄，试图覆盖它。 `;
						} else if (child.clit === 2) {
							if (child.devotion > 50) {
								r += `${His} 的阴蒂巨大且明显勃起。 `;
							} else {
								r += `${His} 阴蒂很大。`;
							}
							r += `${His} 小兜帽已无法完全遮盖它，${his} 阴蒂的大部分始终暴露在外。`;
						} else if (child.clit === 3) {
							if (child.devotion > 50) {
								r += `${His}的阴蒂巨大，由于兴奋而勃起，骄傲地突出在外。 `;
							} else {
								r += `${His} 的阴蒂巨大，几乎像一个假阴茎。 `;
							}
							r += `${His}的阴蒂罩无法再容纳它，已经滑回，导致${his}的阴蒂一直暴露在外`;
						} else if (child.clit === 4) {
							if (child.devotion > 50) {
								r += `${His} 阴蒂已经达到了普通阴茎的大小。它挺立着，但由于缺乏勃起组织，无法达到阴茎那样的硬度。`;
							} else {
								r += `${His} 的阴蒂已经达到了普通阴茎的大小。 `;
							}
							r += `${His}的阴蒂罩无法再容纳它，已经滑回，导致${his}的阴蒂一直暴露在外`;
						}
					} else if (child.foreskin === 2) {
						if (child.clit === 1) {
							if (child.devotion > 50) {
								r += `${His} 的阴蒂相当大且明显坚硬。 `;
							} else {
								r += `${His} 阴蒂相当大。`;
							}
							r += `它完全被兜帽遮住了。 `;
						} else if (child.clit === 2) {
							if (child.devotion > 50) {
								r += `${His} 的阴蒂巨大且明显勃起。 `;
							} else {
								r += `${His} 阴蒂很大。`;
							}
							r += `它的兜帽被撑得紧绷，勉强遮住它。 `;
						} else if (child.clit === 3) {
							if (child.devotion > 50) {
								r += `${His}的阴蒂巨大，由于兴奋而勃起，骄傲地突出在外。 `;
							} else {
								r += `${His} 的阴蒂巨大，几乎像一个假阴茎。 `;
							}
							r += `它大得兜帽只能盖住一半。 `;
						} else if (child.clit === 4) {
							if (child.devotion > 50) {
								r += `${His} 阴蒂已经达到了普通阴茎的大小。它挺立着，但由于缺乏勃起组织，无法达到阴茎那样的硬度。`;
							} else {
								r += `${His} 的阴蒂已经达到了普通阴茎的大小。 `;
							}
							r += `${His}的阴蒂罩无法再容纳它，已经滑回，导致${his}的阴蒂一直暴露在外`;
						} else {
							if (child.devotion > 50) {
								r += `${His} 的阴蒂非常巨大，已经达到了一个大阴茎的大小。它只是半硬，因为缺乏勃起组织，所以永远无法完全勃起。 `;
							} else {
								r += `${His}的阴蒂巨大，已经达到了大 penis 的大小。 `;
							}
							r += `${His}的阴蒂罩无法再容纳它，已经滑回，导致${his}的阴蒂一直暴露在外`;
						}
					} else if (child.foreskin === 3) {
						if (child.clit === 1) {
							if (child.devotion > 50) {
								r += `${His} 的阴蒂相当大且明显坚硬。 `;
							} else {
								r += `${His} 阴蒂相当大。`;
							}
							r += `然而，覆盖它的罩子也相当大，使得刺激变得困难。 `;
						} else if (child.clit === 2) {
							if (child.devotion > 50) {
								r += `${His} 的阴蒂巨大且明显勃起。 `;
							} else {
								r += `${His} 阴蒂很大。`;
							}
							r += `${His} 大兜帽完全遮住了它。 `;
						} else if (child.clit === 3) {
							if (child.devotion > 50) {
								r += `${His}的阴蒂巨大，由于兴奋而勃起，骄傲地突出在外。 `;
							} else {
								r += `${His} 的阴蒂巨大，几乎像一个假阴茎。 `;
							}
							r += `${His} 大大的兜帽遮住了 ${his} 阴蒂的大部分，即使在兴奋时也只露出尖端。`;
						} else if (child.clit === 4) {
							if (child.devotion > 50) {
								r += `${His} 阴蒂已经达到了普通阴茎的大小。它挺立着，但由于缺乏勃起组织，无法达到阴茎那样的硬度。`;
							} else {
								r += `${His} 的阴蒂已经达到了普通阴茎的大小。 `;
							}
							r += `即使 ${his} 大的兜帽也无法遮住它，露出超过一半的阴蒂。`;
						} else {
							if (child.devotion > 50) {
								r += `${His} 的阴蒂非常巨大，已经达到了一个大阴茎的大小。它只是半硬，因为缺乏勃起组织，所以永远无法完全勃起。 `;
							} else {
								r += `${His}的阴蒂巨大，已经达到了大 penis 的大小。 `;
							}
							r += `${His}的阴蒂罩无法再容纳它，已经滑回，导致${his}的阴蒂一直暴露在外`;
						}
					} else {
						if (child.clit === 1) {
							if (child.devotion > 50) {
								r += `${His} 的阴蒂相当大且明显坚硬。 `;
							} else {
								r += `${His} 阴蒂相当大。`;
							}
							r += `然而，覆盖着它的大而厚的包皮使任何刺激都变得困难。 `;
						} else if (child.clit === 2) {
							if (child.devotion > 50) {
								r += `${His} 的阴蒂巨大且明显勃起。 `;
							} else {
								r += `${His} 阴蒂很大。`;
							}
							r += `然而，覆盖着它的大而厚的包皮使任何刺激都变得困难。 `;
						} else if (child.clit === 3) {
							if (child.devotion > 50) {
								r += `${His}的阴蒂巨大，由于兴奋而勃起，骄傲地突出在外。 `;
							} else {
								r += `${His} 的阴蒂巨大，几乎像一个假阴茎。 `;
							}
							r += `与它尺寸相配的是覆盖其上的厚兜帽。 `;
						} else if (child.clit === 4) {
							if (child.devotion > 50) {
								r += `${His} 阴蒂已经达到了普通阴茎的大小。它挺立着，但由于缺乏勃起组织，无法达到阴茎那样的硬度。`;
							} else {
								r += `${His} 的阴蒂已经达到了普通阴茎的大小。 `;
							}
							r += `${His} 大型兜帽覆盖了它的一半，增强了其类似阴茎的外观。`;
						} else {
							if (child.devotion > 50) {
								r += `${His} 的阴蒂非常巨大，已经达到了一个大阴茎的大小。它只是半硬，因为缺乏勃起组织，所以永远无法达到完全勃起。 `;
							} else {
								r += `${His}的阴蒂巨大，已经达到了大 penis 的大小。 `;
							}
							r += `即使是它宽大的兜帽也遮不住，超过一半都露在外面。 `;
						}
					}
				}
			}

			if (V.showBodyMods) {
				r += piercings.vagina(child);
				r += piercings.clit(child);
				r += tats.vagina(child);
			}

			if (child.rules.release.masturbation === 1) {
				if ((child.aphrodisiacs > 0 || child.inflationType === "aphrodisiac") && child.drugs !== "priapism agent") {
					if (child.aphrodisiacs > 1 || (child.inflationType === "aphrodisiac" && child.inflation > 1)) {
						if (child.dick !== 0 && child.hormoneBalance >= 100 && !hasAnyArms(child)) {
							r += `强烈的春药剂量与让${him}保持松弛的荷尔蒙相结合，使${him}处于极度性压抑的状态；${he}'s${(child.fetish === "buttslut" || child.sexualFlaw !== "hates anal") && child.counter.anal > 9 ? ` unconsciously humping ${his} ass against whatever's next to ${him} for anal stimulation and` : ``} humping ${his} dick against whatever ${he} 即使没有四肢也能设法骑上去。 ${child.inflationType === "aphrodisiac" ? `${His} efforts force ${his} 让她鼓胀的中腹晃动起来，搅动其中所含的 ${his} 肠道内的催情剂，进一步增强其效果。 ` : ``}`;
						} else if (child.dick !== 0 && child.balls > 0 && child.ballType === "sterile" && !hasAnyArms(child)) {
							r += `极大量的催情剂加上化学阉割，使她保持在 ${him} flaccid have ${him} 极度性挫折的状态; ${he}'s${(child.fetish === "buttslut" || child.sexualFlaw !== "hates anal") && child.counter.anal > 9 ? `下意识地用${his}的屁股蹭着任何靠近${him}的东西以获得肛交刺激和` : ``} humping ${his} limp dick against whatever ${he} 即使没有四肢也能设法骑上去。 ${child.inflationType === "aphrodisiac" ? `${His}的努力迫使${his}鼓胀的腹部晃动起来，搅动${his}肠道中含有的催情物质，并进一步增强其效果。 ` : ``}`;
						} else if (child.dick !== 0 && !child.balls && !hasAnyArms(child)) {
							r += `极大量的催情剂加上失去睾丸，使她保持在 ${him} flaccid have ${him} 极度性挫折的状态; ${he}'s ${(child.fetish === "buttslut" || child.sexualFlaw !== "hates anal") && child.counter.anal > 9 ? ` unconsciously humping ${his} ass against whatever's next to ${him} for anal stimulation and` : ``} 用 ${his} 疲软的阴茎蹭着任何 ${he} 在没有四肢的情况下能骑上去的东西。 ${child.inflationType === "aphrodisiac" ? `${His} efforts force ${his} 让她鼓胀的中腹晃动起来，搅动其中所含的 ${his} 肠道内的催情剂，进一步增强其效果。 ` : ``}`;
						} else if (child.dick !== 0 && child.hormoneBalance >= 100) {
							r += `极量的催情剂，再加上让人保持 ${him} flaccid have ${him} 极度性挫折的状态; ${he}'s rubbing ${his} limp dick distractedly${(child.fetish === "buttslut" || child.sexualFlaw !== "hates anal") && child.counter.anal > 9 ? ` and unconsciously humping ${his} ass against whatever's next to ${him} for anal stimulation` : ``}. ${child.inflationType === "aphrodisiac" ? `${His} efforts force ${his} 让她鼓胀的中腹晃动起来，搅动其中所含的 ${his} 肠道内的催情剂，进一步增强其效果。 ` : ``}`;
						} else if (child.dick !== 0 && !child.balls) {
							r += `极大量的催情剂加上失去睾丸，使她保持在 ${him} flaccid have ${him} 极度性挫折的状态; ${he}'s rubbing ${his} limp dick distractedly${(child.fetish === "buttslut" || child.sexualFlaw !== "hates anal") && child.counter.anal > 9 ? `并下意识地用${his}的屁股蹭着任何靠近${him}的东西以获得肛交刺激` : ``}. ${child.inflationType === "aphrodisiac" ? `${His}的努力迫使${his}鼓胀的腹部晃动起来，搅动${his}肠道中含有的催情物质，并进一步增强其效果。 ` : ``}`;
						} else if (child.dick !== 0 && !canAchieveErection(child)) {
							r += `极量的催情剂，再加上 ${his} inability to become erect have ${him} 极度性挫折的状态; ${he}'s rubbing ${his} limp dick distractedly${(child.fetish === "buttslut" || child.sexualFlaw !== "hates anal") && child.counter.anal > 9 ? ` and unconsciously humping ${his} ass against whatever's next to ${him} for anal stimulation` : ``}. ${child.inflationType === "aphrodisiac" ? `${His} efforts force ${his} 让她鼓胀的中腹晃动起来，搅动其中所含的 ${his} 肠道内的催情剂，进一步增强其效果。 ` : ``}`;
						} else if (child.dick !== 0) {
							r += `强烈的春药剂量让 ${his} 的阴茎痛苦地勃起，其头部开始渗出预射精液。 `;
						}
					} else {
						if (child.dick !== 0 && child.hormoneBalance >= 100 && isAmputee(child)) {
							r += `催情剂与让${him}保持松弛的荷尔蒙相结合，使${him}性压抑；${he}的${(child.fetish === "buttslut" || child.sexualFlaw !== "hates anal") && child.counter.anal > 9 ? ` unconsciously humping ${his} ass against whatever's next to ${him} for anal stimulation and` : ``} humping ${his} dick against whatever ${he} 即使没有四肢也能设法骑上去。 ${child.inflationType === "aphrodisiac" ? `${His} efforts force ${his} 让她鼓胀的中腹晃动起来，搅动其中所含的 ${his} 肠道内的催情剂，进一步增强其效果。 ` : ``}`;
						} else if (child.dick !== 0 && child.balls > 0 && child.ballType === "sterile" && isAmputee(child)) {
							r += `催情剂，再加上让人保持 ${him} flaccid have ${him} sexually frustrated; ${he}'s ${(child.fetish === "buttslut" || child.sexualFlaw !== "hates anal") && child.counter.anal > 9 ? `下意识地用${his}的屁股蹭着任何靠近${him}的东西以获得肛交刺激和` : ``} humping ${his} dick against whatever ${he} 即使没有四肢也能设法骑上去。 ${child.inflationType === "aphrodisiac" ? `${His}的努力迫使${his}鼓胀的腹部晃动起来，搅动${his}肠道中含有的催情物质，并进一步增强其效果。 ` : ``}`;
						} else if (child.dick !== 0 && !child.balls && isAmputee(child)) {
							r += `催情剂，再加上因缺少睾丸而让人保持 ${him} flaccid have ${him} sexually frustrated; ${he}'s ${(child.fetish === "buttslut" || child.sexualFlaw !== "hates anal") && child.counter.anal > 9 ? ` unconsciously humping ${his} ass against whatever's next to ${him} for anal stimulation and` : ``} 用 ${his} 的阴茎蹭着任何 ${he} 在没有四肢的情况下能骑上去的东西。 ${child.inflationType === "aphrodisiac" ? `${His} efforts force ${his} 让她鼓胀的中腹晃动起来，搅动其中所含的 ${his} 肠道内的催情剂，进一步增强其效果。 ` : ``}`;
						} else if (child.dick !== 0 && child.hormoneBalance >= 100) {
							r += `催情剂，再加上让人保持 ${him} flaccid have ${him} sexually frustrated; ${he}'s touching ${his} limp dick distractedly${(child.fetish === "buttslut" || child.sexualFlaw !== "hates anal") && child.counter.anal > 9 ? ` and unconsciously rubbing ${his} ass against whatever's next to ${him}` : ``}. ${child.inflationType === "aphrodisiac" ? `${His} efforts force ${his} 让她鼓胀的中腹晃动起来，搅动其中所含的 ${his} 肠道内的催情剂，进一步增强其效果。 ` : ``}`;
						} else if (child.dick !== 0 && !child.balls) {
							r += `催情剂，再加上因缺少睾丸而让人保持 ${him} flaccid have ${him} sexually frustrated; ${he}'s touching ${his} limp dick distractedly${(child.fetish === "buttslut" || child.sexualFlaw !== "hates anal") && child.counter.anal > 9 ? ` 并无意识地用${his}的屁股磨蹭${him}旁边的任何东西` : ``}. ${child.inflationType === "aphrodisiac" ? `${His}的努力迫使${his}鼓胀的腹部晃动起来，搅动${his}肠道中含有的催情物质，并进一步增强其效果。 ` : ``}`;
						}
					}
				}
			}

			if (child.vagina === -1) {
				r += `${V.seeDicks < 100 && child.anus > 0 ? `由于${he}没有阴道，${he}就负责了${V.seeRace ? `${his} ${child.race}` : `the`} ass instead.` : ``}`;
			} else if (child.skill.vaginal >= 100) {
				r += `${He} is a <span class="skill">vanilla sex master.</span> `;
			} else if (child.skill.vaginal > 60) {
				r += `${He} is a <span class="skill">vanilla sex expert.</span> `;
			} else if (child.skill.vaginal > 30) {
				r += `${He} is <span class="skill">skilled at vanilla sex.</span> `;
			} else if (child.skill.vaginal > 10) {
				r += `${He} has <span class="skill">具备关于常规性行为的基础知识。</span> `;
			} else {
				r += `${He} 不擅长阴道性交。 `;
			}
		}

		return r;
	}

	function waist(child) {
		let r = ``;
		let belly;

		if (child.belly >= 1500) {
			belly = bellyAdjective(child);
		}

		r += `${He} has `;

		if (child.waist > 95) {
			r += `a badly <span class="red">masculine waist</span> that ruins ${his} figure${child.weight > 30 ? ` 并大大夸大了${he}有多胖` : ` 尽管 ${he} 如此瘦弱`}. `;
			if (child.belly >= 1500) {
				if (child.belly >= 750000) {
					r += `${His} ${belly} belly grotesquely bulges around ${his} thick waist. `;
					if (child.preg > 3) {
						if (child.belly > child.pregAdaptation * 1000) {
							r += `${His} waist is horribly distended by ${his} 子宫几近胀破，做最后的挣扎，试图为 ${his} children, leaving ${his} 从背后几乎看不到原本的腰线。 `;
						} else {
							r += `然而, ${his} 身体已如此适应怀孕，以至于 ${his} 子宫向前凸出，足以保持……的形状 ${his} waistline. `;
						}
					}
				} else if (child.belly < 300000) {
					r += `${His} ${belly} belly is hidden by ${his} thick waist. `;
				} else if (child.belly < 450000) {
					r += `${His} ${belly} belly can be seen around ${his} thick waist. `;
				} else if (child.belly < 600000) {
					r += `${His} ${belly} belly can clearly be seen around ${his} thick waist. `;
					if (child.preg > 3) {
						if (child.belly > child.pregAdaptation * 1000) {
							r += `${His} 腰部因……而比平时更宽、更肿胀 ${his} 拥挤的子宫为了寻找更多空间，只留下 ${his} 原来的腰线只能从后面看见。 `;
						} else {
							r += `然而, ${his} 身体已如此适应怀孕，以至于 ${his} 子宫向前凸出，足以保持……的形状 ${his} waistline. `;
						}
					}
				} else if (child.belly < 750000) {
					r += `${His} ${belly} belly lewdly bulges around ${his} thick waist. `;
					if (child.preg > 3) {
						if (child.belly > child.pregAdaptation * 1000) {
							r += `${His} waist is greatly distended by ${his} 过度充盈的子宫拼命寻找更多空间，只留下 ${his} 原来的腰线只能从后面看见。 `;
						} else {
							r += `然而, ${his} 身体已如此适应怀孕，以至于 ${his} 子宫向前凸出，足以保持……的形状 ${his} waistline. `;
						}
					}
				}
			}
		} else if (child.waist > 40) {
			r += `a broad, <span class="red">ugly waist</span> that makes ${him} look mannish${child.weight > 30 ? `，并夸大${he}有多胖` : ` 尽管 ${he} 如此瘦弱`}. `;
			if (child.belly >= 1500) {
				if (child.belly >= 750000) {
					r += `${His} ${belly} belly grotesquely bulges around ${his} chunky waist. `;
					if (child.preg > 3) {
						if (child.belly > child.pregAdaptation * 1000) {
							r += `${His} waist is horribly distended by ${his} 子宫几近胀破，做最后的挣扎，试图为 ${his} children, leaving ${his} 从背后几乎看不到原本的腰线。 `;
						} else {
							r += `然而, ${his} 身体已如此适应怀孕，以至于 ${his} 子宫向前凸出，足以保持……的形状 ${his} waistline. `;
						}
					}
				} else if (child.belly < 150000) {
					r += `${His} ${belly} belly is hidden by ${his} chunky waist. `;
				} else if (child.belly < 450000) {
					r += `${His} ${belly} belly can be seen around ${his} chunky waist. `;
				} else if (child.belly < 600000) {
					r += `${His} ${belly} belly can clearly be seen around ${his} chunky waist. `;
					if (child.belly > child.pregAdaptation * 1000) {
						r += `${His} 腰部因……而比平时更宽、更肿胀 ${his} 拥挤的子宫为了寻找更多空间，只留下 ${his} 原来的腰线只能从后面看见。 `;
					} else {
						r += `然而, ${his} 身体已如此适应怀孕，以至于 ${his} 子宫向前凸出，足以保持……的形状 ${his} waistline. `;
					}
				} else if (child.belly < 750000) {
					r += `${His} ${belly} belly lewdly bulges around ${his} chunky waist. `;
					if (child.belly > child.pregAdaptation * 1000) {
						r += `${His} waist is greatly distended by ${his} 过度充盈的子宫拼命寻找更多空间，只留下 ${his} 原来的腰线只能从后面看见。 `;
					} else {
						r += `然而, ${his} 身体已如此适应怀孕，以至于 ${his} 子宫向前凸出，足以保持……的形状 ${his} waistline. `;
					}
				}
			}
		} else if (child.waist > 10) {
			r += `an <span class="red">unattractive waist</span> that conceals ${his} girlish figure${child.weight > 30 ? ` 并凸显出${he}有多胖` : ` 尽管 ${he} 如此瘦弱`}. `;
			if (child.belly >= 1500) {
				if (child.belly >= 750000) {
					r += `${His} ${belly} belly grotesquely bulges around ${his} waist. `;
					if (child.preg > 3) {
						if (child.belly > child.pregAdaptation * 1000) {
							r += `${His} waist is horribly distended by ${his} 子宫几近胀破，做最后的挣扎，试图为 ${his} children, leaving ${his} 从背后几乎看不到原本的腰线。 `;
						} else {
							r += `然而, ${his} 身体已如此适应怀孕，以至于 ${his} 子宫向前凸出，足以保持……的形状 ${his} waistline. `;
						}
					}
				} else if (child.belly < 10000) {
					r += `From behind, ${his} figure hides ${his} ${belly} 腹部。 `;
				} else if (child.belly < 200000) {
					r += `From behind, ${his} figure barely hides ${his} ${belly} 腹部。 `;
				} else if (child.belly < 300000) {
					r += `${His} ${belly} belly can be seen around ${his} waist. `;
				} else if (child.belly < 450000) {
					r += `${His} ${belly} belly can clearly be seen around ${his} waist. `;
				} else if (child.belly < 600000) {
					r += `${His} ${belly} belly can clearly be seen around ${his} waist. `;
					if (child.belly > child.pregAdaptation * 1000) {
						r += `${His} 腰部因……而比平时更宽、更肿胀 ${his} 拥挤的子宫为了寻找更多空间，只留下 ${his} 原来的腰线只能从后面看见。 `;
					} else {
						r += `然而, ${his} 身体已如此适应怀孕，以至于 ${his} 子宫向前凸出，足以保持……的形状 ${his} waistline. `;
					}
				} else if (child.belly < 750000) {
					r += `${His} ${belly} belly lewdly bulges around ${his} waist. `;
					if (child.belly > child.pregAdaptation * 1000) {
						r += `${His} waist is greatly distended by ${his} 过度充盈的子宫拼命寻找更多空间，只留下 ${his} 原来的腰线只能从后面看见。 `;
					} else {
						r += `然而, ${his} 身体已如此适应怀孕，以至于 ${his} 子宫向前凸出，足以保持……的形状 ${his} waistline. `;
					}
				}
			}
		} else if (child.waist >= -10) {
			r += `an average waist for a ${boy}${child.weight > 30 ? `, though it looks broader since ${he}'s fat` : child.weight < -30 ? `, 虽然看起来更窄，因为 ${he} 的瘦` : ``}. `;
			if (child.belly >= 1500) {
				if (child.belly >= 750000) {
					r += `${His} ${belly}的腹部在${his}腰间怪异地隆起。`;
					if (child.preg > 3) {
						if (child.belly > child.pregAdaptation * 1000) {
							r += `${His} waist is horribly distended by ${his} 子宫几近胀破，做最后的挣扎，试图为 ${his} children, leaving ${his} 从背后几乎看不到原本的腰线。 `;
						} else {
							r += `然而, ${his} 身体已如此适应怀孕，以至于 ${his} 子宫向前凸出，足以保持……的形状 ${his} waistline. `;
						}
					}
				} else if (child.belly < 10000) {
					r += `From behind, ${his} figure hides ${his} ${belly} 腹部。 `;
				} else if (child.belly < 200000) {
					r += `From behind, ${his} figure barely hides ${his} ${belly} 腹部。 `;
				} else if (child.belly < 300000) {
					r += `${His} ${belly}的肚子在${his}腰间已能看出。`;
				} else if (child.belly < 450000) {
					r += `${His} ${belly}的肚子在${his}腰间清晰可见。`;
				} else if (child.belly < 600000) {
					r += `${His} ${belly}的肚子在${his}腰间清晰可见。`;
					if (child.belly > child.pregAdaptation * 1000) {
						r += `${His} 腰部因……而比平时更宽、更肿胀 ${his} 拥挤的子宫为了寻找更多空间，只留下 ${his} 原来的腰线只能从后面看见。 `;
					} else {
						r += `然而, ${his} 身体已如此适应怀孕，以至于 ${his} 子宫向前凸出，足以保持……的形状 ${his} waistline. `;
					}
				} else if (child.belly < 750000) {
					r += `${His} ${belly}的肚子在${his}腰间淫荡地隆起。`;
					if (child.belly > child.pregAdaptation * 1000) {
						r += `${His} waist is greatly distended by ${his} 过度充盈的子宫拼命寻找更多空间，只留下 ${his} 原来的腰线只能从后面看见。 `;
					} else {
						r += `然而, ${his} 身体已如此适应怀孕，以至于 ${his} 子宫向前凸出，足以保持……的形状 ${his} waistline. `;
					}
				}
			}
		} else if (child.waist >= -40) {
			r += `a nice <span class="pink">feminine waist</span> that gives ${him} a girlish figure${child.weight > 30 ? ` 尽管多出了 ${his} 的重量` : child.weight < -30 ? `，并凸显出${he}有多瘦` : ``}. `;
			if (child.belly >= 1500) {
				if (child.belly >= 750000) {
					r += `${His} ${belly}的腹部在${his}腰间怪异地隆起。`;
					if (child.preg > 3) {
						if (child.belly > child.pregAdaptation * 1000) {
							r += `${His} waist is horribly distended by ${his} 子宫几近胀破，做最后的挣扎，试图为 ${his} children, leaving ${his} 从背后几乎看不到原本的腰线。 `;
						} else {
							r += `然而, ${his} 身体已如此适应怀孕，以至于 ${his} 子宫向前凸出，足以保持……的形状 ${his} waistline. `;
						}
					}
				} else if (child.belly < 10000) {
					r += `From behind, ${his} figure hides ${his} ${belly} 腹部。 `;
				} else if (child.belly < 100000) {
					r += `From behind, ${his} figure barely hides ${his} ${belly} 腹部。 `;
				} else if (child.belly < 300000) {
					r += `${His} ${belly}的肚子在${his}腰间已能看出。`;
				} else if (child.belly < 450000) {
					r += `${His} ${belly}的肚子在${his}腰间清晰可见。`;
				} else if (child.belly < 600000) {
					r += `${His} ${belly}的肚子在${his}腰间清晰可见。`;
					if (child.belly > child.pregAdaptation * 1000) {
						r += `${His} 腰部因……而比平时更宽、更肿胀 ${his} 拥挤的子宫为了寻找更多空间，只留下 ${his} 原来的腰线只能从后面看见。 `;
					} else {
						r += `然而, ${his} 身体已如此适应怀孕，以至于 ${his} 子宫向前凸出，足以保持……的形状 ${his} waistline. `;
					}
				} else if (child.belly < 750000) {
					r += `${His} ${belly}的肚子在${his}腰间淫荡地隆起。`;
					if (child.belly > child.pregAdaptation * 1000) {
						r += `${His} waist is greatly distended by ${his} 过度充盈的子宫拼命寻找更多空间，只留下 ${his} 原来的腰线只能从后面看见。 `;
					} else {
						r += `然而, ${his} 身体已如此适应怀孕，以至于 ${his} 子宫向前凸出，足以保持……的形状 ${his} waistline. `;
					}
				}
			}
		} else if (child.waist >= -95) {
			r += `a hot <span class="pink">wasp waist</span> that gives ${him} an hourglass figure${child.weight > 30 ? ` 尽管多出了 ${his} 的重量` : child.weight < -30 ? ` 因${he}如此瘦弱而更加突出` : ``}. `;
			if (child.belly >= 1500) {
				if (child.belly >= 750000) {
					r += `${His} ${belly} belly grotesquely bulges around ${his} narrow waist and continues ${child.belly >= 1000000 ? `quite the distance` : `超过半${V.showInches === 2 ? `yard` : `meter`}`} farther to either side. `;
					if (child.preg > 3) {
						if (child.belly > child.pregAdaptation * 1000) {
							r += `${His} waist is horribly distended by ${his} 子宫几近胀破，做最后的挣扎，试图为 ${his} children, leaving ${his} 从背后几乎看不到原本的腰线。 `;
						} else {
							r += `然而, ${his} 身体已如此适应怀孕，以至于 ${his} 子宫向前凸出，足以保持……的形状 ${his} waistline. `;
						}
					}
				} else if (child.belly < 5000) {
					r += `From behind, ${his} narrow figure hides ${his} ${belly} 腹部。 `;
				} else if (child.belly < 80000) {
					r += `From behind, ${his} narrow figure barely hides ${his} ${belly} 腹部。 `;
				} else if (child.belly < 100000) {
					r += `${His} ${belly}的肚子在${his}纤细的腰间已能看出。`;
				} else if (child.belly < 450000) {
					r += `${His} ${belly}的肚子在${his}纤细的腰间淫荡地向外突出。`;
				} else if (child.belly < 600000) {
					r += `${His} ${belly} 腹部淫荡地向两侧鼓胀，远远超出 ${his} narrow waist. `;
					if (child.belly > child.pregAdaptation * 1000) {
						r += `${His} 腰部因……而比平时更宽、更肿胀 ${his} 拥挤的子宫为了寻找更多空间，只留下 ${his} 原来的腰线只能从后面看见。 `;
					} else {
						r += `然而, ${his} 身体已如此适应怀孕，以至于 ${his} 子宫向前凸出，足以保持……的形状 ${his} waistline. `;
					}
				} else if (child.belly < 750000) {
					r += `${His} ${belly} 腹部淫荡地向两侧凸出，超出 ${his} 纤细的腰肢，并延伸近半个 ${V.showInches === 2 ? `yard` : `meter`} in both directions. `;
					if (child.belly > child.pregAdaptation * 1000) {
						r += `${His} waist is greatly distended by ${his} 过度充盈的子宫拼命寻找更多空间，只留下 ${his} 从背后几乎看不到原本的腰线。 `;
					} else {
						r += `然而, ${his} 身体已如此适应怀孕，以至于 ${his} 子宫向前凸出，足以保持……的形状 ${his} waistline. `;
					}
				}
			}
		} else {
			r += `an <span class="pink">absurdly narrow waist</span> that gives ${him} a cartoonishly hourglass figure${child.weight > 30 ? ` 由于 ${his} 额外的体重而显得更加荒谬` : child.weight < -30 ? `因${he}如此消瘦而显得更加荒唐` : ``}. `;
			if (child.belly >= 1500) {
				if (child.belly >= 750000) {
					r += `${His} ${belly} belly grotesquely bulges around ${his} narrow waist and continues ${child.belly >= 1000000 ? `quite the distance` : `超过半${V.showInches === 2 ? `yard` : `meter`}`} farther to either side. `;
					if (child.preg > 3) {
						if (child.belly > child.pregAdaptation * 1000) {
							r += `${His} waist is horribly distended by ${his} 子宫几近胀破，做最后的挣扎，试图为 ${his} children, leaving ${his} 从背后几乎看不到原本的腰线。 `;
						} else {
							r += `然而, ${his} 身体已如此适应怀孕，以至于 ${his} 子宫向前凸出，足以保持……的形状 ${his} waistline. `;
						}
					}
				} else if (child.belly < 2000) {
					r += `From behind, ${his} narrow figure hides ${his} ${belly} 腹部。 `;
				} else if (child.belly < 5000) {
					r += `From behind, ${his} narrow figure barely hides ${his} ${belly} 腹部。 `;
				} else if (child.belly < 8000) {
					r += `${His} ${belly}的肚子在${his}纤细的腰间已能看出。`;
				} else if (child.belly < 15000) {
					r += `${His} ${belly}的肚子在${his}纤细的腰间淫荡地向外突出。`;
				} else if (child.belly < 45000) {
					r += `${His} ${belly} 腹部淫荡地向两侧鼓胀，远远超出 ${his} narrow waist. `;
				} else if (child.belly < 600000) {
					r += `${His} ${belly} 腹部淫荡地向两侧鼓胀，远远超出 ${his} narrow waist. `;
					if (child.belly > child.pregAdaptation * 1000) {
						r += `${His} 腰部因……而比平时更宽、更肿胀 ${his} 拥挤的子宫为了寻找更多空间，只留下 ${his} 原来的腰线只能从后面看见。 `;
					} else {
						r += `然而, ${his} 身体已如此适应怀孕，以至于 ${his} 子宫向前凸出，足以保持……的形状 ${his} waistline. `;
					}
				} else if (child.belly < 750000) {
					r += `${His} ${belly} 腹部淫荡地向两侧凸出，超出 ${his} 纤细的腰肢，并延伸近半个 ${V.showInches === 2 ? `yard` : `meter`} in both directions. `;
					if (child.belly > child.pregAdaptation * 1000) {
						r += `${His} waist is greatly distended by ${his} 过度充盈的子宫拼命寻找更多空间，只留下 ${his} 从背后几乎看不到原本的腰线。 `;
					} else {
						r += `然而, ${his} 身体已如此适应怀孕，以至于 ${his} 子宫向前凸出，足以保持……的形状 ${his} waistline. `;
					}
				}
			}
		}

		return r;
	}

	// instantiation
	piercings();
	tats();
	accessories();

	/* 000-250-006 */
	/* FIXME - DOM this shit and render with App.Art.SlaveArtElement.
	if (V.seeImages) {
		if (V.imageChoice === 1) {
			r += `<div class="imageRef lrgVector"><div class="mask">&nbsp;</div>${SlaveArt(child, 3, 0)}</div> `;
		} else {
			r += `<div class="imageRef lrgRender"><div class="mask">&nbsp;</div>${SlaveArt(child, 3, 0)}</div> `;
		}
	}
	*/
	/* 000-250-006 */

	r += `&nbsp;&nbsp;&nbsp;&nbsp; `;

	r += `<span id="childName" class="slave name simple">${SlaveFullName(child)}</span> `;

	if (child.custom.label) {
		r += ` (<span class="custom-label">${child.custom.label}</span>) `;
	}

	r += ` is `;

	if (child.devotion < -95) {
		r += `a <span class="devotion hateful">hate-filled,</span> `;
	} else if (child.devotion < -50) {
		r += `a <span class="devotion hateful">hateful,</span> `;
	} else if (child.devotion < -20) {
		r += `a <span class="devotion resistant">reluctant,</span> `;
	} else if (child.devotion <= 20) {
		r += `a <span class="devotion ambivalent">hesitant,</span> `;
	} else if (child.devotion <= 50) {
		r += `an <span class="devotion accept">accepting,</span> `;
	} else if (child.devotion <= 95) {
		r += `a <span class="devotion devoted">devoted,</span> `;
	} else {
		r += `a <span class="devotion worship">worshipful,</span> `;
	}

	if (child.trust < -95) {
		r += `<span class="trust extremely-terrified">abjectly terrified</span> `;
	} else if (child.devotion < -50) {
		r += `<span class="trust terrified">terrified</span> `;
	} else if (child.devotion < -20) {
		r += `<span class="trust frightened">frightened</span> `;
	} else if (child.devotion <= 20) {
		r += `<span class="trust fearful">fearful</span> `;
	} else if (child.devotion <= 50) {
		if (child.devotion < -20) {
			r += `<span class="defiant careful">careful</span> `;
		} else {
			r += `<span class="trust careful">careful</span> `;
		}
	} else if (child.devotion <= 95) {
		if (child.devotion < -20) {
			r += `<span class="defiant bold">bold</span> `;
		} else {
			r += `<span class="trust trusting">trusting</span> `;
		}
	} else {
		if (child.devotion < -20) {
			r += `<span class="defiant full">defiant</span> `;
		} else {
			r += `<span class="trust prof-trusting">profoundly trusting</span> `;
		}
	}

	r += `<strong><span class="coral">${SlaveTitle(child)}.</span></strong> `;

	r += App.Desc.ageAndHealth(child);

	if (!market) {
		if (V.clinic && V.clinicUpgradeScanner) {
			r += `${capFirstChar(V.clinicName)}'s scanners `;
			if (child.chem > 15) {
				r += `score long term carcinogenic buildup in ${his} body at <span class="cyan">${Math.ceil(child.chem / 10)}.</span> `;
			} else {
				r += `confirm that ${he} 长期健康状况前景良好。 `;
			}
		}

		if (V.showSexualHistory && V.ui !== "start") {
			let weeksOwned = V.week - child.weekAcquired;

			r += `${He} was born in ${arcology.name} ${weeksOwned} week${weeksOwned !== 1 ? `s` : ``} ago`;

			let oral = child.counter.oral;
			let vaginal = child.counter.vaginal;
			let anal = child.counter.anal;
			let mammary = child.counter.mammary;
			let penetrative = child.counter.penetrative;
			let total = oral + vaginal + anal + mammary + penetrative;

			if (total > 0) {
				r += `并被操了约 ${total} 次，其中包括`;
				if ((vaginal + anal + mammary + penetrative) > 0) {
					if (vaginal > 0) {
						r += `${vaginal} vanilla, `;
					}
					if (anal > 0) {
						r += `${anal} anal, `;
					}
					if (mammary > 0) {
						r += `${mammary} mammary `;
					}
					if (penetrative > 0) {
						r += `${penetrative} penetrating, `;
					}
					r += ` and `;
				}
				r += `${oral} oral sexual encounters. `;
			} else {
				if (weeksOwned >= 1) {
					r += ` and `;
				} else {
					r += `. ${He} `;
				}

				r += `几乎没有或完全没有性经验 `;
				if (child.weekAcquired !== 0) {
					r += `as your slave `;
				} else {
					r += `in your new arcology `;
				}
				r += `yet. `;
			}

			let sortedCounts = [];
			sortedCounts.push(
				{type: "oral", value: oral},
				{type: "vaginal", value: vaginal},
				{type: "anal", value: anal},
				{type: "mammary", value: mammary},
				{type: "penetrative", value: penetrative}
			);
			sortedCounts = sortedCounts.sort(function(a, b) {	// sorts the counts from largest to smallest
				return b.value - a.value;
			});

			if (sortedCounts[0].type === "oral") {
				if (((weeksOwned * 112) / oral) < 4) {
					r += `Remarkably, this means that ${he}'s sucked something off `;
					if (((weeksOwned * 112) / oral) < 1) {
						r += `more than once every hour `;
					} else if (((weeksOwned * 112) / oral) < 1.5) {
						r += `about once every hour `;
					} else if (((weeksOwned * 112) / oral) < 2.5) {
						r += `about once every two hours `;
					} else if (((weeksOwned * 112) / oral) < 3.5) {
						r += `about once every three hours `;
					} else {
						r += `about once every four hours `;
					}
					r += ` ${he}'s spent awake. `;
				}
			} else if (sortedCounts[0].type === "vaginal") {
				if (((weeksOwned * 112) / oral) < 4) {
					r += `Remarkably, this means that ${his} pussy has been fucked `;
					if (((weeksOwned * 112) / oral) < 1) {
						r += `more than once every hour `;
					} else if (((weeksOwned * 112) / oral) < 1.5) {
						r += `about once every hour `;
					} else if (((weeksOwned * 112) / oral) < 2.5) {
						r += `about once every two hours `;
					} else if (((weeksOwned * 112) / oral) < 3.5) {
						r += `about once every three hours `;
					} else {
						r += `about once every four hours `;
					}
					r += ` ${he}'s spent awake. `;
				}
			} else if (sortedCounts[0].type === "anal") {
				if (((weeksOwned * 112) / oral) < 4) {
					r += `Remarkably, this means that ${he}'s been buttfucked `;
					if (((weeksOwned * 112) / oral) < 1) {
						r += `more than once every hour `;
					} else if (((weeksOwned * 112) / oral) < 1.5) {
						r += `about once every hour `;
					} else if (((weeksOwned * 112) / oral) < 2.5) {
						r += `about once every two hours `;
					} else if (((weeksOwned * 112) / oral) < 3.5) {
						r += `about once every three hours `;
					} else {
						r += `about once every four hours `;
					}
					r += ` ${he}'s spent awake. `;
				}
			} else if (sortedCounts[0].type === "mammary") {
				if (((weeksOwned * 112) / oral) < 4) {
					r += `Remarkably, this means that ${he}'s put ${his} tits to work `;
					if (((weeksOwned * 112) / oral) < 1) {
						r += `more than once every hour `;
					} else if (((weeksOwned * 112) / oral) < 1.5) {
						r += `about once every hour `;
					} else if (((weeksOwned * 112) / oral) < 2.5) {
						r += `about once every two hours `;
					} else if (((weeksOwned * 112) / oral) < 3.5) {
						r += `about once every three hours `;
					} else {
						r += `about once every four hours `;
					}
					r += ` ${he}'s spent awake. `;
				}
			} else if (sortedCounts[0].type === "penetrative") {
				if (((weeksOwned * 112) / oral) < 4) {
					r += `Remarkably, this means that ${he}'s pounded a hole `;
					if (((weeksOwned * 112) / oral) < 1) {
						r += `more than once every hour `;
					} else if (((weeksOwned * 112) / oral) < 1.5) {
						r += `about once every hour `;
					} else if (((weeksOwned * 112) / oral) < 2.5) {
						r += `about once every two hours `;
					} else if (((weeksOwned * 112) / oral) < 3.5) {
						r += `about once every three hours `;
					} else {
						r += `about once every four hours `;
					}
					r += ` ${he}'s spent awake. `;
				}
			}
		}

		r += App.Desc.eyes(child);

		if (child.fetish === Fetish.MINDBROKEN) {
			r += `然而, <span class="coral">${his} mind is fundamentally broken;</span> everything ${he} 经历很快就会被遗忘。 `;
		}

		switch (child.behavioralFlaw) {
			case "arrogant":
				if (child.devotion < -20 && child.trust >= -20) {
					r += `${He} is still <span class="red">arrogant</span> at heart, but does ${his} 出于恐惧，最好把它藏起来。 `;
				} else if (child.devotion < -20) {
					r += `${He} is <span class="red">arrogant</span> and seems to think slavery beneath ${him}. `;
				} else if (child.devotion <= 20) {
					r += `Despite being well broken, ${he} seems to retain hints of <span class="red">arrogance.</span> `;
				} else {
					r += `${He} is <span class="red">bitchy</span> and insults you every chance ${he} gets. `;
				}
				break;
			case "bitchy":
				if (child.devotion < -20 && child.trust >= -20) {
					r += `${He} is still <span class="red">bitchy</span> at times, but does ${his} 出于恐惧，最好保持沉默。 `;
				} else if (child.devotion < -20) {
					r += `${He} is <span class="red">bitchy</span> 并且总是试图插话。 `;
				} else if (child.devotion <= 20) {
					r += `自从 ${he} is well broken, ${he} tries to confine ${his} <span class="red">bitchy</span> 对你的其他奴隶说三道四。 `;
				} else {
					r += `${He} strongly believes that <span class="red">slavery is wrong,</span> and resists it as best ${he} 能。 `;
				}
				break;
			case "liberated":
				if (child.devotion < -20 && child.trust >= -20) {
					r += `${He} strongly believes that <span class="red">slavery is wrong,</span> 但通常出于恐惧而保持沉默。 `;
				} else if (child.devotion < -20) {
					r += `${He} strongly believes that <span class="red">slavery is wrong,</span> 而且几乎不错过任何抱怨此事的机会。 `;
				} else if (child.devotion <= 20) {
					r += `${He} strongly believes that <span class="red">slavery is wrong,</span> 但已学会将其藏在心底 ${himself}. `;
				} else {
					r += `${He} is <span class="red">devoutly religious,</span> `;
				}
				break;
			case "devout":
				if (child.devotion < -20 && child.trust >= -20) {
					r += `and uses ${his} 将信仰视为抵抗的源泉。 `;
				} else if (child.devotion < -20) {
					r += `并将 ${his} 的信仰作为避难所。`;
				} else if (child.devotion <= 20) {
					r += `并将 ${his} 的信仰作为 ${himself} 内的私人场所。`;
				} else {
					r += `但已学会将 ${his} 的信仰保持私密。`;
				}
				break;
			case "odd":
				r += `${He} behaves <span class="red">oddly,</span> 说些、做些随意的事情。 `;
				break;
			case "hates men":
				r += `${He} <span class="red">strongly dislikes</span> being around `;
				if (child.attrXY >= 85 && child.energy >= 40) {
					r += `men; since ${he} loves the dick, ${he}'被迫忍受它们。 `;
				} else if (child.attrXY >= 65 && child.energy >= 40) {
					r += `men; since ${he} likes the dick, ${he} 不情愿地忍受它们。 `;
				} else {
					r += `men. `;
				}
				break;
			case "hates women":
				r += `${He} <span class="red">strongly dislikes</span> being around `;
				if (child.attrXX >= 85 && child.energy >= 40) {
					r += `women; since ${he} loves pussy, ${he}'被迫忍受它们。 `;
				} else if (child.attrXX >= 65 && child.energy >= 40) {
					r += `women; since ${he} likes pussy, ${he} 不情愿地忍受它们。 `;
				} else {
					r += `女性。 `;
				}
				break;
			case "anorexic":
				r += `${He} suffers from <span class="red">anorexia.</span> `;
				break;
			case "gluttonous":
				r += `${He} <span class="red">tends to overeat</span> whenever ${he} 能够以暴饮暴食来应对性奴役的折磨。 `;
				break;
		}

		switch (child.behavioralQuirk) {
			case "confident":
				r += `${He}'s <span class="green">confident,</span> and believes that ${he} 即使只是个孩子，也有宝贵的东西可以提供。 `;
				break;
			case "cutting":
				r += `${He} often has a witty or <span class="green">cutting</span> 妙语随时脱口而出，但也知道何时该把话咽回 ${himself}. `;
				break;
			case "funny":
				r += `${He}'s <span class="green">funny,</span> 常常带来一点喜剧般的调剂。 `;
				break;
			case "adores men":
				r += `${He} <span class="green">adores women,</span> 而且喜欢和他们在一起消磨时光。 `;
				break;
			case "adores women":
				r += `${He} <span class="green">adores men,</span> 而且喜欢和他们在一起消磨时光。 `;
				break;
			case "fitness":
				r += `${He}'s a <span class="green">fitness fanatic,</span> 而且高强度锻炼几乎能让他兴奋起来。 `;
				break;
			case "insecure":
				r += `${He}'s <span class="green">insecure,</span> defining ${his} 用别人有多想和自己上床来衡量自我价值 ${him}. `;
				break;
			case "sinful":
				if (!FutureSocieties.isActive('FSChattelReligionist', arcology)) {
					r += `${He}'s delightfully <span class="green">sinful,</span> 以打破文化习俗为真正的乐趣。 `;
				} else {
					r += `${He}'是虔诚的动产教信徒，并且咄咄逼人地 <span class="green">sinful</span> against old world faiths. ${He} 热衷于淫荡的宗教服饰，并因蓄意亵渎而兴奋，比如公然把旧世界的宗教圣像当作性玩具使用，或在祭坛上群交。 `;
				}
				break;
			case "advocate":
				r += `${He}'是<span class="green">奴隶制的倡导者</span>，并能阐明它's done for ${him}. `;
				break;
		}

		switch (child.sexualFlaw) {
			case "hates oral":
				r += `${He} <span class="red">hates</span> 口交，并试图避免它。 `;
				break;
			case "hates anal":
				r += `${He} <span class="red">hates</span> 肛交，并试图避免它。 `;
				break;
			case "hates penetration":
				r += `${He} <span class="red">hates</span> 插入，并试图回避它。 `;
				break;
			case "repressed":
				r += `${He} is <span class="red">sexually repressed,</span> 保留着对性的根本性厌恶，源自 ${his} upbringing. `;
				break;
			case "idealistic":
				r += `${He} is <span class="red">sexually idealistic,</span> 保留着性应基于爱与同意的信念。 `;
				break;
			case "shamefast":
				r += `${He} is <span class="red">shamefast,</span> 赤裸时会产生严重的焦虑。 `;
				break;
			case "apathetic":
				r += `${He} is <span class="red">sexually apathetic,</span> 在性行为中常常陷入呆滞无反应的状态。 `;
				break;
			case "crude":
				r += `${He} is <span class="red">sexually crude,</span> 而且不太清楚伴侣在性爱中觉得什么恶心。 `;
				break;
			case "judgemental":
				r += `${He} is <span class="red">sexually judgemental,</span> and often denigrates ${his} sexual partners' performance. `;
				break;
			case "cum addict":
				r += `${He}'s a <span class="yellow">cum addict:</span> ${he} has a deep psychological addiction to ${PC.dick ? `semen` : PC.dick && PC.vagina !== 0 ? ` and ` : PC.vagina !== 0 ? `pussyjuice` : ``} and becomes anxious if ${he} 连续几个小时不喝任何东西。 `;
				break;
			case "anal addict":
				r += `${He}'s an <span class="yellow">anal addict:</span> ${he} 有被操屁股的深层心理需求，并且会变得焦虑，如果 ${he} 连续几个小时没有肛交。 `;
				break;
			case "attention whore":
				r += `${He}'s an <span class="yellow">attention whore:</span> 让观众震惊和兴奋，对……来说更重要 ${him} 而非性本身的实际快感。 `;
				break;
			case "breast growth":
				r += `${He} has a <span class="yellow">breast growth obsession:</span> ${he}'s nearly incapable of believing that ${his} breasts are big enough. `;
				break;
			case "abusive":
				r += `${He}'s sexually <span class="yellow">abusive:</span> ${he} 比起别人主动献上，更喜欢强行夺取性快感 ${him}. `;
				break;
			case "malicious":
				r += `${He}'在性方面<span class="yellow">恶意:</span> ${he}从他人身上获得性快感' anguish. `;
				break;
			case "self hating":
				r += `${He}'s filled with <span class="yellow">self hatred,</span> 并且令人不安地愿意配合可能造成伤害的事情 ${him}. `;
				break;
			case "neglectful":
				r += `${He}'s sexually <span class="yellow">self neglectful,</span> 而且常常对获得高潮毫无兴趣 ${himself}. `;
				break;
			case "breeder":
				r += `${He}'s <span class="yellow">obsessed with being bred</span> 以至于把怀孕本身与任何导致怀孕的行为同等恋物化。 `;
				break;
		}

		switch (child.sexualQuirk) {
			case "gagfuck queen":
				r += `${He}'s a <span class="green">gagfuck queen:</span> ${he}'能够安全地承受粗暴的口交。 `;
				break;
			case "painal queen":
				r += `${He}'s a <span class="green">painal queen:</span> ${he} knows exactly how much ${he} 能够承受而不受伤。 `;
				break;
			case "strugglefuck queen":
				r += `${He}'s a <span class="green">strugglefuck queen:</span> ${he} can gauge exactly how much resistance ${his} partners want. `;
				break;
			case "tease":
				r += `${He}'s a <span class="green">tease,</span> 并且常常流露出一丝 ${himself} followed by a blush. `;
				break;
			case "romantic":
				r += `${He}'s a <span class="green">romantic,</span> 并且始终在性亲密中保持天真的愉悦。 `;
				break;
			case "perverted":
				r += `${He}'s <span class="green">perverted,</span> 并且喜欢打破性界限。 `;
				break;
			case "caring":
				r += `${He}'s <span class="green">caring,</span> 并且比起自己得到满足，更享受给伴侣带来快感 ${himself}. `;
				break;
			case "unflinching":
				r += `${He}'s <span class="green">unflinching,</span> 什么都愿意做，即使以性奴隶的标准来看也是如此。 `;
				break;
			case "size queen":
				r += `${He}'s <span class="green">a size queen;</span> preferring big cock is almost ${his} trademark. `;
				break;
		}

		if (child.fetishKnown) {
			switch (child.fetish) {
				case "submissive":
					if (child.sexualFlaw === "apathetic") {
						r += `This sexual apathy plays into ${his} preference for <span class="lightcoral">submission.</span> `;
					} else if (child.behavioralFlaw === "arrogant") {
						r += `${His} 傲慢其实只是一层薄薄的保护壳，用来保护 ${his} true need to <span class="lightcoral">submit.</span> `;
					} else if (child.fetishStrength > 95) {
						r += `${He}'s an extreme <span class="lightcoral">submissive,</span> 并且热衷于奴隶身份带来的约束。 `;
					} else if (child.fetishStrength > 60) {
						r += `${He}'s a confirmed <span class="lightcoral">submissive,</span> 并且享受奴隶身份的约束。 `;
					} else {
						r += `${He} has <span class="lightcoral">submissive</span> 的倾向，并且喜欢奴隶制的严苛约束。 `;
					}
					break;
				case "cumslut":
					if (child.sexualFlaw === "hates oral") {
						r += `${He}'s torn between ${his} <span class="lightcoral">love of semen</span> and ${his} dislike of having cocks in ${his} 嘴。 `;
					} else if (child.fetishStrength > 95) {
						r += `${He}'s a <span class="lightcoral">cumslut,</span> 并且喜欢口交和接受颜射。 `;
					} else if (child.fetishStrength > 60) {
						r += `${He} <span class="lightcoral">prefers giving oral,</span> 并且喜欢吸吮阴茎和接受颜射。 `;
					} else {
						r += `${He} has an <span class="lightcoral">oral fixation,</span> 并且喜欢为主人口交和接受颜射。 `;
					}
					break;
				case "humiliation":
					if (child.behavioralFlaw === "bitchy") {
						r += `${His} 泼辣其实只是一种……的表现 ${his} deep need to be <span class="lightcoral">humiliated</span> ${himself}. `;
					} else if (child.sexualFlaw === "shamefast") {
						r += `${His} 羞耻感是真实的，并且带着真正的自我厌恶， ${he} <span class="lightcoral">gets off on humiliation.</span> `;
					} else if (child.fetishStrength > 95) {
						r += `${He}'s a slut for <span class="lightcoral">humiliation,</span> 而且因被别人看到而兴奋 ${his} enslavement. `;
					} else if (child.fetishStrength > 60) {
						r += `${He} enjoys <span class="lightcoral">humiliating</span> sex. `;
					} else {
						r += `${He} likes <span class="lightcoral">embarrassing</span> sex. `;
					}
					break;
				case "buttslut":
					if (child.sexualFlaw === "hates anal") {
						r += `${His} hatred is just pretense to cover ${his} shame about how much ${he} really loves getting <span class="lightcoral">fucked in the butt.</span> `;
					} else if (child.fetishStrength > 95) {
						r += `${He}'s a <span class="lightcoral">buttslut,</span> 乐于让任何人把任何东西塞进去 ${his} 臀部。 `;
					} else if (child.fetishStrength > 60) {
						r += `${He} <span class="lightcoral">prefers anal.</span> `;
					} else {
						r += `${He} has an <span class="lightcoral">anal fixation.</span> `;
					}
					break;
				case "boobs":
					if (child.fetishStrength > 95) {
						r += `${He} <span class="lightcoral">prefers mammary intercourse</span> 对任何其他类型的性行为，并且很容易因乳头刺激而达到高潮。 `;
					} else if (child.fetishStrength > 60) {
						r += `${He} enjoys <span class="lightcoral">breast play,</span> 并且会因乳头刺激而迅速被唤起。 `;
					} else {
						r += `${He} <span class="lightcoral">really likes boobs,</span> ${hers} and others. `;
					}
					break;
				case "pregnancy":
					if (child.fetishStrength > 95) {
						r += `${He} has a <span class="lightcoral">pregnancy fetish,</span> 并且觉得任何与生育相关的事物都很性感。 `;
					} else if (child.fetishStrength > 60) {
						r += `${He} has an <span class="lightcoral">impregnation fantasy,</span> and enjoys bareback sex. `;
					} else {
						r += `${He} has a recurring <span class="lightcoral">impregnation fantasy.</span> `;
					}
					break;
				case "dom":
					if (child.sexualFlaw === "apathetic") {
						r += `${He} is at war with ${himself}, since ${his} 性爱中习惯性的冷漠几乎掩盖不住想要 <span class="lightcoral">dominate.</span> `;
					} else if (child.fetishStrength > 95) {
						r += `${He} is a <span class="lightcoral">complete dom;</span> 与其他奴隶在一起时，这表现为强烈偏好做主动方，而与 ${his} betters ${he}'s 是个近乎好胜的情人。 `;
					} else if (child.fetishStrength > 60) {
						r += `${He} 喜欢在性爱中扮演主动、强势的角色; 对其他奴隶而言，这表现为 <span class="lightcoral">dominance,</span> and with ${his} betters ${he}'s a very energetic lover. `;
					} else {
						r += `${He} prefers to take a <span class="lightcoral">dominant</span> sexual role. `;
					}
					break;
				case "sadist":
					if (child.fetishStrength > 95) {
						r += `${He} is an <span class="lightcoral">aggressive sadist;</span> ${he}'s 不断谋划着控制、虐待和伤害其他奴隶。 `;
					} else if (child.fetishStrength > 60) {
						r += `${He} has <span class="lightcoral">sadistic tendencies;</span> ${he} 喜欢看着其他奴隶痛苦，但真正热爱的是制造痛苦 ${himself}. `;
					} else {
						r += `${He} gets off on <span class="lightcoral">the suffering of others;</span> ${he} 喜欢看着其他奴隶痛苦。 `;
					}
					break;
				case "masochist":
					if (child.fetishStrength > 95) {
						r += `${He} is a <span class="lightcoral">pain slut.</span> `;
					} else if (child.fetishStrength > 60) {
						r += `${He} <span class="lightcoral">gets off on pain,</span> showing strong masochistic tendencies. `;
					} else {
						r += `${He} <span class="lightcoral">doesn't mind pain,</span> 并表现出一些受虐倾向。 `;
					}
					break;
				default:
					r += `${His} sexual tastes are <span class="pink">quite normal.</span> `;
					break;
			}
		} else {
			r += `${His} 癖好（如果有的话）你并不知晓。 `;
		}

		if (child.attrKnown) {
			if (child.energy > 95) {
				r += `${He}'s a <span class="green">nymphomaniac.</span> `;
			} else if (child.energy > 80) {
				r += `${He}'s a <span class="green">sex addict.</span> `;
			} else if (child.energy > 60) {
				r += `${He} has a <span class="green">powerful appetite for sex.</span> `;
			} else if (child.energy > 40) {
				r += `${He} has a <span class="yellow">healthy sex drive.</span> `;
			} else if (child.energy > 20) {
				r += `${He} has a <span class="red">weak sex drive.</span> `;
			} else {
				r += `${He}'s <span class="red">frigid,</span> 对性事兴趣寥寥。 `;
			}

			if (child.attrXY <= 5) {
				if (child.attrXX <= 5) {
					r += `${He}'s a <span class="green">nymphomaniac.</span> `;
				} else {
					r += `${He}'s a <span class="green">sex addict.</span> `;
					if (child.attrXX <= 15) {
						r += `${He} has a <span class="green">powerful appetite for sex.</span> `;
					} else if (child.attrXX <= 35) {
						r += `${He} has a <span class="yellow">healthy sex drive.</span> `;
					} else if (child.attrXX <= 65) {
						r += `${He} has a <span class="red">weak sex drive.</span> `;
					} else if (child.attrXX <= 85) {
						r += `${He}'s <span class="red">frigid,</span> 对性事兴趣寥寥。 `;
					} else if (child.attrXX <= 95) {
						r += `${He} <span class="red">对男女的私密部位都相当反感,</span> 真是件不幸的事！ `;
					} else {
						r += `${He} <span class="red">finds men sexually disgusting,</span> `;
					}
				}
			} else if (child.attrXY <= 15) {
				r += `${He} <span class="red">considers men's bodies a turnoff,</span> `;
				if (child.attrXX <= 5) {
					r += `and is <span class="red">actually disgusted by women's.</span> `;
				} else if (child.attrXX <= 15) {
					r += `and <span class="red">对女性的私密部位也是同样的感觉。</span> `;
				} else if (child.attrXX <= 35) {
					r += `and is <span class="red">unenthusiastic about women.</span> `;
				} else if (child.attrXX <= 65) {
					r += `and ${he} is indifferent to women. `;
				} else if (child.attrXX <= 85) {
					r += `but <span class="green">is attracted to women.</span> `;
				} else if (child.attrXX <= 95) {
					r += `<span class="green">strongly preferring women.</span> `;
				} else {
					r += `but is <span class="green">passionate about women.</span> `;
				}
			} else if (child.attrXY <= 35) {
				r += `${He} is <span class="red">finds most men unattractive,</span> `;
				if (child.attrXX <= 5) {
					r += `and is <span class="red">对与女性亲密的想法感到厌恶。</span> `;
				} else if (child.attrXX <= 15) {
					r += `and is <span class="red">turned off by women.</span> `;
				} else if (child.attrXX <= 35) {
					r += `and is <span class="red">unenthusiastic about women.</span> `;
				} else if (child.attrXX <= 65) {
					r += `and ${he} is indifferent to women. `;
				} else if (child.attrXX <= 85) {
					r += `but <span class="green">is attracted to women.</span> `;
				} else if (child.attrXX <= 95) {
					r += `<span class="green">strongly preferring women.</span> `;
				} else {
					r += `but is <span class="green">passionate about women.</span> `;
				}
			} else if (child.attrXY <= 65) {
				r += `${He}'s indifferent to sex with men, `;
				if (child.attrXX <= 5) {
					r += `but is <span class="red">对与女性亲密的想法感到厌恶。</span> `;
				} else if (child.attrXX <= 15) {
					r += `but is <span class="red">turned off by women.</span> `;
				} else if (child.attrXX <= 35) {
					r += `but is <span class="red">actually unenthusiastic about women.</span> `;
				} else if (child.attrXX <= 65) {
					r += `对女性也有同样的感觉。`;
				} else if (child.attrXX <= 85) {
					r += `but <span class="green">is attracted to women.</span> `;
				} else if (child.attrXX <= 95) {
					r += `<span class="green">strongly preferring women.</span> `;
				} else {
					r += `but is <span class="green">passionate about women.</span> `;
				}
			} else if (child.attrXY <= 85) {
				r += `${He} <span class="green">finds men attractive,</span> `;
				if (child.attrXX <= 5) {
					r += `but is <span class="red">对与女性亲密的想法感到厌恶。</span> `;
				} else if (child.attrXX <= 15) {
					r += `but is <span class="red">turned off by women.</span> `;
				} else if (child.attrXX <= 35) {
					r += `but is <span class="red">unenthusiastic about women.</span> `;
				} else if (child.attrXX <= 65) {
					r += `but is indifferent to women. `;
				} else if (child.attrXX <= 85) {
					r += `and <span class="green">likes women too.</span> `;
				} else if (child.attrXX <= 95) {
					r += `but <span class="green">likes women even more.</span> `;
				} else {
					r += `but is really <span class="green">passionate about women.</span> `;
				}
			} else if (child.attrXY <= 95) {
				r += `${He} <span class="green">is aroused by most men,</span> `;
				if (child.attrXX <= 5) {
					r += `but is <span class="red">对与女性亲密的想法感到厌恶。</span> `;
				} else if (child.attrXX <= 15) {
					r += `but is <span class="red">turned off by women.</span> `;
				} else if (child.attrXX <= 35) {
					r += `but is <span class="red">unenthusiastic about women.</span> `;
				} else if (child.attrXX <= 65) {
					r += `but is indifferent to women. `;
				} else if (child.attrXX <= 85) {
					r += `and <span class="green">likes women too.</span> `;
				} else if (child.attrXX <= 95) {
					r += `and <span class="green">thinks most women are hot,</span> too. `;
				} else {
					r += `but is most <span class="green">passionate about women.</span> `;
				}
			} else {
				r += `${He}'s <span class="green">omnisexual,</span> 并且对几乎所有人都怀有强烈的爱慕。 `;
				if (child.attrXX > 95) {
					r += `${He}'s <span class="green">omnisexual,</span> 并且对几乎所有人都怀有强烈的爱慕。 `;
				} else {
					r += `${He}'s <span class="green">passionate about men,</span> `;
					if (child.attrXX <= 5) {
						r += `${He}'s <span class="green">passionate about men,</span> `;
					} else if (child.attrXX <= 15) {
						r += `but is <span class="red">对与女性亲密的想法感到厌恶。</span> `;
					} else if (child.attrXX <= 35) {
						r += `but is <span class="red">turned off by women.</span> `;
					} else if (child.attrXX <= 65) {
						r += `but is <span class="red">unenthusiastic about women.</span> `;
					} else if (child.attrXX <= 85) {
						r += `but is indifferent to women. `;
					} else if (child.attrXX <= 95) {
						r += `but also <span class="green">likes women,</span> too. `;
					} else {
						r += `but also <span class="green">thinks most women are hot,</span> too. `;
					}
				}
			}
		} else {
			r += `你对${his}的性取向不太了解。`;
		}

		if (!market && !eventDescription) {
			if (canSee(child) && child.attrKnown) {
				if (child.attrXX > 85 && PC.boobs >= 300) {
					r += `${His} attraction to women is obvious: ${he} 似乎总是忍不住盯着你的胸部看。 `;
				} else if (child.attrXY > 85 && PC.dick) {
					r += `${His} attraction to men is obvious: ${he} 似乎总是忍不住往下瞟你的裆部。 `;
				} else if (child.attrXY > 85 && PC.boobs < 300 && PC.title === 1) {
					r += `${His} attraction to men is obvious: ${he} 似乎总是忍不住打量你宽阔的胸膛。 `;
				}
			}
		}

		switch (child.behavioralFlaw) {
			case "arrogant":
				if (child.devotion < -20 && child.trust >= -20) {
					r += `${He} is still <span class="red">arrogant</span> at heart, but does ${his} 出于恐惧，最好把它藏起来。 `;
				} else if (child.devotion < -20) {
					r += `${He} is <span class="red">arrogant</span> and seems to think slavery beneath ${him}. `;
				} else if (child.devotion <= 20) {
					r += `Despite being well broken, ${he} seems to retain hints of <span class="red">arrogance.</span> `;
				} else {
					r += `${He} is <span class="red">bitchy</span> and insults you every chance ${he} gets. `;
				}
				break;
			case "bitchy":
				if (child.devotion < -20 && child.trust >= -20) {
					r += `${He} is still <span class="red">bitchy</span> at times, but does ${his} 出于恐惧，最好保持沉默。 `;
				} else if (child.devotion < -20) {
					r += `${He} is <span class="red">bitchy</span> 并且总是试图插话。 `;
				} else if (child.devotion <= 20) {
					r += `自从 ${he} is well broken, ${he} tries to confine ${his} <span class="red">bitchy</span> 对你的其他奴隶说三道四。 `;
				} else {
					r += `${He} strongly believes that <span class="red">slavery is wrong,</span> and resists it as best ${he} 能。 `;
				}
				break;
			case "liberated":
				if (child.devotion < -20 && child.trust >= -20) {
					r += `${He} strongly believes that <span class="red">slavery is wrong,</span> 但通常出于恐惧而保持沉默。 `;
				} else if (child.devotion < -20) {
					r += `${He} strongly believes that <span class="red">slavery is wrong,</span> 而且几乎不错过任何抱怨此事的机会。 `;
				} else if (child.devotion <= 20) {
					r += `${He} strongly believes that <span class="red">slavery is wrong,</span> 但已学会将其藏在心底 ${himself}. `;
				} else {
					r += `${He} is <span class="red">devoutly religious,</span> `;
				}
				break;
			case "devout":
				if (child.devotion < -20 && child.trust >= -20) {
					r += `and uses ${his} 将信仰视为抵抗的源泉。 `;
				} else if (child.devotion < -20) {
					r += `并将 ${his} 的信仰作为避难所。`;
				} else if (child.devotion <= 20) {
					r += `并将 ${his} 的信仰作为 ${himself} 内的私人场所。`;
				} else {
					r += `但已学会将 ${his} 的信仰保持私密。`;
				}
				break;
			case "odd":
				r += `${He} behaves <span class="red">oddly,</span> 说些、做些随意的事情。 `;
				break;
			case "hates men":
				r += `${He} <span class="red">strongly dislikes</span> being around `;
				if (child.attrXY >= 85 && child.energy >= 40) {
					r += `men; since ${he} loves the dick, ${he}'被迫忍受它们。 `;
				} else if (child.attrXY >= 65 && child.energy >= 40) {
					r += `men; since ${he} likes the dick, ${he} 不情愿地忍受它们。 `;
				} else {
					r += `men. `;
				}
				break;
			case "hates women":
				r += `${He} <span class="red">strongly dislikes</span> being around `;
				if (child.attrXX >= 85 && child.energy >= 40) {
					r += `women; since ${he} loves pussy, ${he}'被迫忍受它们。 `;
				} else if (child.attrXX >= 65 && child.energy >= 40) {
					r += `women; since ${he} likes pussy, ${he} 不情愿地忍受它们。 `;
				} else {
					r += `女性。 `;
				}
				break;
			case "anorexic":
				r += `${He} suffers from <span class="red">anorexia.</span> `;
				break;
			case "gluttonous":
				r += `${He} <span class="red">tends to overeat</span> whenever ${he} 能够以暴饮暴食来应对性奴役的折磨。 `;
				break;
		}

		switch (child.behavioralQuirk) {
			case "confident":
				r += `${He}'s <span class="green">confident,</span> and believes that ${he} 即使只是个孩子，也有宝贵的东西可以提供。 `;
				break;
			case "cutting":
				r += `${He} often has a witty or <span class="green">cutting</span> 妙语随时脱口而出，但也知道何时该把话咽回 ${himself}. `;
				break;
			case "funny":
				r += `${He}'s <span class="green">funny,</span> 常常带来一点喜剧般的调剂。 `;
				break;
			case "adores men":
				r += `${He} <span class="green">adores women,</span> 而且喜欢和他们在一起消磨时光。 `;
				break;
			case "adores women":
				r += `${He} <span class="green">adores men,</span> 而且喜欢和他们在一起消磨时光。 `;
				break;
			case "fitness":
				r += `${He}'s a <span class="green">fitness fanatic,</span> 而且高强度锻炼几乎能让他兴奋起来。 `;
				break;
			case "insecure":
				r += `${He}'s <span class="green">insecure,</span> defining ${his} 用别人有多想和自己上床来衡量自我价值 ${him}. `;
				break;
			case "sinful":
				if (!FutureSocieties.isActive('FSChattelReligionist', arcology)) {
					r += `${He}'s delightfully <span class="green">sinful,</span> 以打破文化习俗为真正的乐趣。 `;
				} else {
					r += `${He}'是虔诚的动产教信徒，并且咄咄逼人地 <span class="green">sinful</span> against old world faiths. ${He} 热衷于淫荡的宗教服饰，并因蓄意亵渎而兴奋，比如公然把旧世界的宗教圣像当作性玩具使用，或在祭坛上群交。 `;
				}
				break;
			case "advocate":
				r += `${He}'是<span class="green">奴隶制的倡导者</span>，并能阐明它's done for ${him}. `;
				break;
		}

		switch (child.sexualFlaw) {
			case "hates oral":
				r += `${He} <span class="red">hates</span> 口交，并试图避免它。 `;
				break;
			case "hates anal":
				r += `${He} <span class="red">hates</span> 肛交，并试图避免它。 `;
				break;
			case "hates penetration":
				r += `${He} <span class="red">hates</span> 插入，并试图回避它。 `;
				break;
			case "repressed":
				r += `${He} is <span class="red">sexually repressed,</span> 保留着对性的根本性厌恶，源自 ${his} upbringing. `;
				break;
			case "idealistic":
				r += `${He} is <span class="red">sexually idealistic,</span> 保留着性应基于爱与同意的信念。 `;
				break;
			case "shamefast":
				r += `${He} is <span class="red">shamefast,</span> 赤裸时会产生严重的焦虑。 `;
				break;
			case "apathetic":
				r += `${He} is <span class="red">sexually apathetic,</span> 在性行为中常常陷入呆滞无反应的状态。 `;
				break;
			case "crude":
				r += `${He} is <span class="red">sexually crude,</span> 而且不太清楚伴侣在性爱中觉得什么恶心。 `;
				break;
			case "judgemental":
				r += `${He} is <span class="red">sexually judgemental,</span> and often denigrates ${his} sexual partners' performance. `;
				break;
			case "cum addict":
				r += `${He}'s a <span class="yellow">cum addict:</span> ${he} has a deep psychological addiction to ${PC.dick ? `semen` : PC.dick && PC.vagina !== 0 ? ` and ` : PC.vagina !== 0 ? `pussyjuice` : ``} and becomes anxious if ${he} 连续几个小时不喝任何东西。 `;
				break;
			case "anal addict":
				r += `${He}'s an <span class="yellow">anal addict:</span> ${he} 有被操屁股的深层心理需求，并且会变得焦虑，如果 ${he} 连续几个小时没有肛交。 `;
				break;
			case "attention whore":
				r += `${He}'s an <span class="yellow">attention whore:</span> 让观众震惊和兴奋，对……来说更重要 ${him} 而非性本身的实际快感。 `;
				break;
			case "breast growth":
				r += `${He} has a <span class="yellow">breast growth obsession:</span> ${he}'s nearly incapable of believing that ${his} breasts are big enough. `;
				break;
			case "abusive":
				r += `${He}'s sexually <span class="yellow">abusive:</span> ${he} 比起别人主动献上，更喜欢强行夺取性快感 ${him}. `;
				break;
			case "malicious":
				r += `${He}'在性方面<span class="yellow">恶意:</span> ${he}从他人身上获得性快感' anguish. `;
				break;
			case "self hating":
				r += `${He}'s filled with <span class="yellow">self hatred,</span> 并且令人不安地愿意配合可能造成伤害的事情 ${him}. `;
				break;
			case "neglectful":
				r += `${He}'s sexually <span class="yellow">self neglectful,</span> 而且常常对获得高潮毫无兴趣 ${himself}. `;
				break;
			case "breeder":
				r += `${He}'s <span class="yellow">obsessed with being bred</span> 以至于把怀孕本身与任何导致怀孕的行为同等恋物化。 `;
				break;
		}

		switch (child.sexualQuirk) {
			case "gagfuck queen":
				r += `${He}'s a <span class="green">gagfuck queen:</span> ${he}'能够安全地承受粗暴的口交。 `;
				break;
			case "painal queen":
				r += `${He}'s a <span class="green">painal queen:</span> ${he} knows exactly how much ${he} 能够承受而不受伤。 `;
				break;
			case "strugglefuck queen":
				r += `${He}'s a <span class="green">strugglefuck queen:</span> ${he} can gauge exactly how much resistance ${his} partners want. `;
				break;
			case "tease":
				r += `${He}'s a <span class="green">tease,</span> 并且常常流露出一丝 ${himself} followed by a blush. `;
				break;
			case "romantic":
				r += `${He}'s a <span class="green">romantic,</span> 并且始终在性亲密中保持天真的愉悦。 `;
				break;
			case "perverted":
				r += `${He}'s <span class="green">perverted,</span> 并且喜欢打破性界限。 `;
				break;
			case "caring":
				r += `${He}'s <span class="green">caring,</span> 并且比起自己得到满足，更享受给伴侣带来快感 ${himself}. `;
				break;
			case "unflinching":
				r += `${He}'s <span class="green">unflinching,</span> 什么都愿意做，即使以性奴隶的标准来看也是如此。 `;
				break;
			case "size queen":
				r += `${He}'s <span class="green">a size queen;</span> preferring big cock is almost ${his} trademark. `;
				break;
		}

		if (child.fetishKnown) {
			switch (child.fetish) {
				case "submissive":
					if (child.sexualFlaw === "apathetic") {
						r += `This sexual apathy plays into ${his} preference for <span class="lightcoral">submission.</span> `;
					} else if (child.behavioralFlaw === "arrogant") {
						r += `${His} 傲慢其实只是一层薄薄的保护壳，用来保护 ${his} true need to <span class="lightcoral">submit.</span> `;
					} else if (child.fetishStrength > 95) {
						r += `${He}'s an extreme <span class="lightcoral">submissive,</span> 并且热衷于奴隶身份带来的约束。 `;
					} else if (child.fetishStrength > 60) {
						r += `${He}'s a confirmed <span class="lightcoral">submissive,</span> 并且享受奴隶身份的约束。 `;
					} else {
						r += `${He} has <span class="lightcoral">submissive</span> 的倾向，并且喜欢奴隶制的严苛约束。 `;
					}
					break;
				case "cumslut":
					if (child.sexualFlaw === "hates oral") {
						r += `${He}'s torn between ${his} <span class="lightcoral">love of semen</span> and ${his} dislike of having cocks in ${his} 嘴。 `;
					} else if (child.fetishStrength > 95) {
						r += `${He}'s a <span class="lightcoral">cumslut,</span> 并且喜欢口交和接受颜射。 `;
					} else if (child.fetishStrength > 60) {
						r += `${He} <span class="lightcoral">prefers giving oral,</span> 并且喜欢吸吮阴茎和接受颜射。 `;
					} else {
						r += `${He} has an <span class="lightcoral">oral fixation,</span> 并且喜欢为主人口交和接受颜射。 `;
					}
					break;
				case "humiliation":
					if (child.behavioralFlaw === "bitchy") {
						r += `${His} 泼辣其实只是一种……的表现 ${his} deep need to be <span class="lightcoral">humiliated</span> ${himself}. `;
					} else if (child.sexualFlaw === "shamefast") {
						r += `${His} 羞耻感是真实的，并且带着真正的自我厌恶， ${he} <span class="lightcoral">gets off on humiliation.</span> `;
					} else if (child.fetishStrength > 95) {
						r += `${He}'s a slut for <span class="lightcoral">humiliation,</span> 而且因被别人看到而兴奋 ${his} enslavement. `;
					} else if (child.fetishStrength > 60) {
						r += `${He} enjoys <span class="lightcoral">humiliating</span> sex. `;
					} else {
						r += `${He} likes <span class="lightcoral">embarrassing</span> sex. `;
					}
					break;
				case "buttslut":
					if (child.sexualFlaw === "hates anal") {
						r += `${His} hatred is just pretense to cover ${his} shame about how much ${he} really loves getting <span class="lightcoral">fucked in the butt.</span> `;
					} else if (child.fetishStrength > 95) {
						r += `${He}'s a <span class="lightcoral">buttslut,</span> 乐于让任何人把任何东西塞进去 ${his} 臀部。 `;
					} else if (child.fetishStrength > 60) {
						r += `${He} <span class="lightcoral">prefers anal.</span> `;
					} else {
						r += `${He} has an <span class="lightcoral">anal fixation.</span> `;
					}
					break;
				case "boobs":
					if (child.fetishStrength > 95) {
						r += `${He} <span class="lightcoral">prefers mammary intercourse</span> 对任何其他类型的性行为，并且很容易因乳头刺激而达到高潮。 `;
					} else if (child.fetishStrength > 60) {
						r += `${He} enjoys <span class="lightcoral">breast play,</span> 并且会因乳头刺激而迅速被唤起。 `;
					} else {
						r += `${He} <span class="lightcoral">really likes boobs,</span> ${hers} and others. `;
					}
					break;
				case "pregnancy":
					if (child.fetishStrength > 95) {
						r += `${He} has a <span class="lightcoral">pregnancy fetish,</span> 并且觉得任何与生育相关的事物都很性感。 `;
					} else if (child.fetishStrength > 60) {
						r += `${He} has an <span class="lightcoral">impregnation fantasy,</span> and enjoys bareback sex. `;
					} else {
						r += `${He} has a recurring <span class="lightcoral">impregnation fantasy.</span> `;
					}
					break;
				case "dom":
					if (child.sexualFlaw === "apathetic") {
						r += `${He} is at war with ${himself}, since ${his} 性爱中习惯性的冷漠几乎掩盖不住想要 <span class="lightcoral">dominate.</span> `;
					} else if (child.fetishStrength > 95) {
						r += `${He} is a <span class="lightcoral">complete dom;</span> 与其他奴隶在一起时，这表现为强烈偏好做主动方，而与 ${his} betters ${he}'s 是个近乎好胜的情人。 `;
					} else if (child.fetishStrength > 60) {
						r += `${He} 喜欢在性爱中扮演主动、强势的角色; 对其他奴隶而言，这表现为 <span class="lightcoral">dominance,</span> and with ${his} betters ${he}'s a very energetic lover. `;
					} else {
						r += `${He} prefers to take a <span class="lightcoral">dominant</span> sexual role. `;
					}
					break;
				case "sadist":
					if (child.fetishStrength > 95) {
						r += `${He} is an <span class="lightcoral">aggressive sadist;</span> ${he}'s 不断谋划着控制、虐待和伤害其他奴隶。 `;
					} else if (child.fetishStrength > 60) {
						r += `${He} has <span class="lightcoral">sadistic tendencies;</span> ${he} 喜欢看着其他奴隶痛苦，但真正热爱的是制造痛苦 ${himself}. `;
					} else {
						r += `${He} gets off on <span class="lightcoral">the suffering of others;</span> ${he} 喜欢看着其他奴隶痛苦。 `;
					}
					break;
				case "masochist":
					if (child.fetishStrength > 95) {
						r += `${He} is a <span class="lightcoral">pain slut.</span> `;
					} else if (child.fetishStrength > 60) {
						r += `${He} <span class="lightcoral">gets off on pain,</span> showing strong masochistic tendencies. `;
					} else {
						r += `${He} <span class="lightcoral">doesn't mind pain,</span> 并表现出一些受虐倾向。 `;
					}
					break;
				default:
					r += `${His} sexual tastes are <span class="pink">quite normal.</span> `;
					break;
			}
		} else {
			r += `${His} 癖好（如果有的话）你并不知晓。 `;
		}

		if (child.attrKnown) {
			if (child.energy > 95) {
				r += `${He}'s a <span class="green">nymphomaniac.</span> `;
			} else if (child.energy > 80) {
				r += `${He}'s a <span class="green">sex addict.</span> `;
			} else if (child.energy > 60) {
				r += `${He} has a <span class="green">powerful appetite for sex.</span> `;
			} else if (child.energy > 40) {
				r += `${He} has a <span class="yellow">healthy sex drive.</span> `;
			} else if (child.energy > 20) {
				r += `${He} has a <span class="red">weak sex drive.</span> `;
			} else {
				r += `${He}'s <span class="red">frigid,</span> 对性事兴趣寥寥。 `;
			}

			if (child.attrXY <= 5) {
				if (child.attrXX <= 5) {
					r += `${He}'s a <span class="green">nymphomaniac.</span> `;
				} else {
					r += `${He}'s a <span class="green">sex addict.</span> `;
					if (child.attrXX <= 15) {
						r += `${He} has a <span class="green">powerful appetite for sex.</span> `;
					} else if (child.attrXX <= 35) {
						r += `${He} has a <span class="yellow">healthy sex drive.</span> `;
					} else if (child.attrXX <= 65) {
						r += `${He} has a <span class="red">weak sex drive.</span> `;
					} else if (child.attrXX <= 85) {
						r += `${He}'s <span class="red">frigid,</span> 对性事兴趣寥寥。 `;
					} else if (child.attrXX <= 95) {
						r += `${He} <span class="red">对男女的私密部位都相当反感,</span> 真是件不幸的事！ `;
					} else {
						r += `${He} <span class="red">finds men sexually disgusting,</span> `;
					}
				}
			} else if (child.attrXY <= 15) {
				r += `${He} <span class="red">considers men's bodies a turnoff,</span> `;
				if (child.attrXX <= 5) {
					r += `and is <span class="red">actually disgusted by women's.</span> `;
				} else if (child.attrXX <= 15) {
					r += `and <span class="red">对女性的私密部位也是同样的感觉。</span> `;
				} else if (child.attrXX <= 35) {
					r += `and is <span class="red">unenthusiastic about women.</span> `;
				} else if (child.attrXX <= 65) {
					r += `and ${he} is indifferent to women. `;
				} else if (child.attrXX <= 85) {
					r += `but <span class="green">is attracted to women.</span> `;
				} else if (child.attrXX <= 95) {
					r += `<span class="green">strongly preferring women.</span> `;
				} else {
					r += `but is <span class="green">passionate about women.</span> `;
				}
			} else if (child.attrXY <= 35) {
				r += `${He} is <span class="red">finds most men unattractive,</span> `;
				if (child.attrXX <= 5) {
					r += `and is <span class="red">对与女性亲密的想法感到厌恶。</span> `;
				} else if (child.attrXX <= 15) {
					r += `and is <span class="red">turned off by women.</span> `;
				} else if (child.attrXX <= 35) {
					r += `and is <span class="red">unenthusiastic about women.</span> `;
				} else if (child.attrXX <= 65) {
					r += `and ${he} is indifferent to women. `;
				} else if (child.attrXX <= 85) {
					r += `but <span class="green">is attracted to women.</span> `;
				} else if (child.attrXX <= 95) {
					r += `<span class="green">strongly preferring women.</span> `;
				} else {
					r += `but is <span class="green">passionate about women.</span> `;
				}
			} else if (child.attrXY <= 65) {
				r += `${He}'s indifferent to sex with men, `;
				if (child.attrXX <= 5) {
					r += `but is <span class="red">对与女性亲密的想法感到厌恶。</span> `;
				} else if (child.attrXX <= 15) {
					r += `but is <span class="red">turned off by women.</span> `;
				} else if (child.attrXX <= 35) {
					r += `but is <span class="red">actually unenthusiastic about women.</span> `;
				} else if (child.attrXX <= 65) {
					r += `对女性也有同样的感觉。`;
				} else if (child.attrXX <= 85) {
					r += `but <span class="green">is attracted to women.</span> `;
				} else if (child.attrXX <= 95) {
					r += `<span class="green">strongly preferring women.</span> `;
				} else {
					r += `but is <span class="green">passionate about women.</span> `;
				}
			} else if (child.attrXY <= 85) {
				r += `${He} <span class="green">finds men attractive,</span> `;
				if (child.attrXX <= 5) {
					r += `but is <span class="red">对与女性亲密的想法感到厌恶。</span> `;
				} else if (child.attrXX <= 15) {
					r += `but is <span class="red">turned off by women.</span> `;
				} else if (child.attrXX <= 35) {
					r += `but is <span class="red">unenthusiastic about women.</span> `;
				} else if (child.attrXX <= 65) {
					r += `but is indifferent to women. `;
				} else if (child.attrXX <= 85) {
					r += `and <span class="green">likes women too.</span> `;
				} else if (child.attrXX <= 95) {
					r += `but <span class="green">likes women even more.</span> `;
				} else {
					r += `but is really <span class="green">passionate about women.</span> `;
				}
			} else if (child.attrXY <= 95) {
				r += `${He} <span class="green">is aroused by most men,</span> `;
				if (child.attrXX <= 5) {
					r += `but is <span class="red">对与女性亲密的想法感到厌恶。</span> `;
				} else if (child.attrXX <= 15) {
					r += `but is <span class="red">turned off by women.</span> `;
				} else if (child.attrXX <= 35) {
					r += `but is <span class="red">unenthusiastic about women.</span> `;
				} else if (child.attrXX <= 65) {
					r += `but is indifferent to women. `;
				} else if (child.attrXX <= 85) {
					r += `and <span class="green">likes women too.</span> `;
				} else if (child.attrXX <= 95) {
					r += `and <span class="green">thinks most women are hot,</span> too. `;
				} else {
					r += `but is most <span class="green">passionate about women.</span> `;
				}
			} else {
				r += `${He}'s <span class="green">omnisexual,</span> 并且对几乎所有人都怀有强烈的爱慕。 `;
				if (child.attrXX > 95) {
					r += `${He}'s <span class="green">omnisexual,</span> 并且对几乎所有人都怀有强烈的爱慕。 `;
				} else {
					r += `${He}'s <span class="green">passionate about men,</span> `;
					if (child.attrXX <= 5) {
						r += `${He}'s <span class="green">passionate about men,</span> `;
					} else if (child.attrXX <= 15) {
						r += `but is <span class="red">对与女性亲密的想法感到厌恶。</span> `;
					} else if (child.attrXX <= 35) {
						r += `but is <span class="red">turned off by women.</span> `;
					} else if (child.attrXX <= 65) {
						r += `but is <span class="red">unenthusiastic about women.</span> `;
					} else if (child.attrXX <= 85) {
						r += `but is indifferent to women. `;
					} else if (child.attrXX <= 95) {
						r += `but also <span class="green">likes women,</span> too. `;
					} else {
						r += `but also <span class="green">thinks most women are hot,</span> too. `;
					}
				}
			}
		} else {
			r += `你对${his}的性取向不太了解。`;
		}
	}

	if (!market && !eventDescription) {
		if (canSee(child) && child.attrKnown) {
			if (child.attrXX > 85 && PC.boobs >= 300) {
				r += `${His} attraction to women is obvious: ${he} 似乎总是忍不住盯着你的胸部看。 `;
			} else if (child.attrXY > 85 && PC.dick) {
				r += `${His} attraction to men is obvious: ${he} 似乎总是忍不住往下瞟你的裆部。 `;
			} else if (child.attrXY > 85 && PC.boobs < 300 && PC.title === 1) {
				r += `${His} attraction to men is obvious: ${he} 似乎总是忍不住打量你宽阔的胸膛。 `;
			}
		}
	}

	r += App.Desc.brand(child, "cheek");
	r += App.Desc.brand(child, "ear");
	r += App.Desc.brand(child, "neck");

	// r += App.Desc.family(child) + " "; TODO Assemble DOM instead of string to make this work again

	if (child.relationship >= 3 && totalRelatives(child) > 0) {
		const lover = getSlave(child.relationshipTarget);
		if (jsDef(lover)) {
			const relTerm = relativeTerm(child, lover);
			if (relTerm !== null) {
				r += `${He} is in an <span class="lightgreen">incestuous relationship with ${his} ${relTerm}, ${SlaveFullName(lover)}.</span> `;
			}
		}
	} else if (child.relationship <= -2) {
		const relTerm = relativeTerm(child, V.PC);
		if (relTerm !== null) {
			r += `${He} is in an <span class="lightgreen">incestuous relationship with ${his} ${relTerm}, you.</span> `;
		}
	}

	if (child.rivalry) {
		const rival = getSlave(child.rivalryTarget);
		if (rival !== undefined) {
			r += `${He} `;
			if (child.rivalry <= 1) {
				r += `<span class="lightsalmon">dislikes</span> ${SlaveFullName(rival)}. `;
			} else if (child.rivalry <= 2) {
				r += `is ${SlaveFullName(rival)}>>'s <span class="lightsalmon">rival.</span> `;
			} else {
				r += `<span class="lightsalmon">bitterly hates</span> ${SlaveFullName(rival)}>>. `;
			}
		}
	}
	r += `<br>&nbsp;&nbsp;&nbsp;&nbsp; `;
	// TODO: rework this subsection

	/*	for possible future inclusion
	if (child.prestige > 0) {
		if (child.prestigeDesc) {
			r += `${child.prestigeDesc} `;
		}
		if (child.prestige > 2) {
			r += `It is extremely prestigious to own ${him}. `;
		} else if (child.prestige > 1) {
			r += `It is quite prestigious to own ${him}. `;
		} else {
			r += `It is fairly prestigious to own ${him}. `;
		}
	}

	if (child.porn?.prestige > 0) {
		if (child.porn?.prestigeDesc) {
			r += `${child.porn.prestigeDesc} `;
		}
	}

	if (child.prestige > 0 || child.porn?.prestige > 0) {
		if (child.porn?.prestige > 2) {
			r += `因此，${he}无论走到哪里，${he}往往都会吸引一批追随者。`;
		} else if (child.porn?.prestige > 1) {
			r += `As such, ${he} is recognized often. `;
		} else {
			r += `As such, ${he} is recognized occasionally. `;
		}
	}

	if (child.prestige > 0 || child.porn?.prestige > 1) {
		if (child.markings === "birthmark") {
			r += `${He}有一块很大的肝色胎记，但由于${he}名声在外，这种独特之处反而增添了${his}的美感，而非减损。`;
		}
	}
	*/

	// TODO: rewrite this to sound more natural
	if (child.skill.whoring <= 10) {
		if (child.skill.entertainment <= 10) {
			if (child.skill.entertainment <= 0) {
				r += ``;
			} else {
				r += `${He} is somewhat entertaining. `;
			}
		} else if (child.skill.entertainment <= 30) {
			r += `${He} is <span class="skill">reasonably entertaining.</span> `;
		} else if (child.skill.entertainment <= 60) {
			r += `${He} is a <span class="skill">skilled entertainer.</span> `;
		} else if (child.skill.entertainment < 100) {
			r += `${He} is an <span class="skill">expert entertainer.</span> `;
		} else {
			r += `${He} is a <span class="skill">master of entertainment.</span> `;
		}
	} else {
		if (child.skill.entertainment <= 10) {
			if (child.skill.entertainment <= 0) {
				r += ``;
			} else {
				r += `${He} is somewhat entertaining and `;
			}
		} else if (child.skill.entertainment <= 30) {
			r += `${He} is <span class="skill">reasonably entertaining</span> and `;
		} else if (child.skill.entertainment <= 60) {
			r += `${He} is a <span class="skill">skilled entertainer</span> and `;
		} else if (child.skill.entertainment < 100) {
			r += `${He} is an <span class="skill">expert entertainer</span> and `;
		} else {
			r += `${He} is a <span class="skill">master of entertainment</span> and `;
		}
	}
	if (child.skill.whoring <= 10) {
		if (child.skill.whoring <= 0) {
			r += ``;
		} else {
			r += `${He} has very little experience in selling ${his} 身体。 `;
		}
	} else if (child.skill.whoring <= 30) {
		if (child.skill.entertainment <= 10) {
			r += `${He} `;
		}
		r += `has <span class="skill">作为妓女的基本经验。</span> `;
	} else if (child.skill.whoring <= 60) {
		if (child.skill.entertainment <= 10) {
			r += `${He} is `;
		}
		r += `a <span class="skill">skilled streetwalker.</span> `;
	} else if (child.skill.whoring < 100) {
		if (child.skill.entertainment <= 10) {
			r += `${He} is `;
		}
		r += `an <span class="skill">expert working ${boy}.</span> `;
	} else {
		if (child.skill.entertainment <= 10) {
			r += `${He} is `;
		}
		r += `a <span class="skill">masterful whore.</span> `;
	}

	if (child.custom.desc !== "" && jsDef(child.custom.desc)) {
		r += `${child.custom.desc} `;
	}

	if (arcology.FSGenderFundamentalistLawBeauty > 0 || arcology.FSGenderRadicalistLawBeauty > 0 || arcology.FSSlimnessEnthusiastLaw > 0 || arcology.FSHedonisticDecadenceLaw2 > 0 || arcology.FSRestartSMR > 0) {
		if (arcology.FSGenderFundamentalistLawBeauty + arcology.FSGenderRadicalistLawBeauty > 0) {
			if (genderLawPass(child)) {
				r += `${His} 身体是时尚女性理想身材的完美典范。 `;
			}
		} else if (arcology.FSSlimnessEnthusiastLaw) {
			if (slimPass(child)) {
				r += `${His} 身体是时尚平瘦理想体型的完美典范。 `;
			}
		} else if (arcology.FSHedonisticDecadenceLaw2) {
			if (child.boobs >= 2000 && child.butt >= 5 && child.weight > 95) {
				r += `${His} 身体是时尚丰满身材的完美典范。 `;
			}
		}
		if (arcology.FSRestartSMR > 0 && arcology.FSRestart > 80 && !child.dick && !child.balls && !child.ovaries && !child.mpreg && child.vagina < 0) {
			r += `${His} 身体是一个接受了……的次等人的完美典范。 ${his} place in society. `;
		}
	}

	r += `<br>&nbsp;&nbsp;&nbsp;&nbsp;`;

	r += App.Desc.limbs(child);

	if (V.showClothing && !market) {
		r += `${child.slaveName} is wearing ${child.clothes}, `;

		switch (child.clothes) {
			case "a slave gown":
				r += `a gorgeous affair ${!hasAnyLegs(child) ? `乳沟和短裙。 ` : `剪裁开衩间隐约露出娇嫩肌肤和${footwear(child)}`}`;
				break;
			case "a ball gown":
				r += `a majestically grand silken dress for formal ${!hasAnyLegs(child) ? `back. ` : `场合、长袜和${footwear(child)}`}`;
				break;
			case "a mini dress":
				r += `a body hugging strapless number that shows as much skin as it ${!hasAnyLegs(child) ? `everything. ` : `遮盖，搭配${footwear(child)}`}`;
				break;
			case "a schoolgirl outfit":
				r += `which includes a tight white ${!hasAnyLegs(child) ? `pattern. ` : `衬衫、一条短格纹裙，以及${footwear(child)}`}`;
				break;
			case "a sweater":
			case "a t-shirt":
			case "a tank-top":
			case "an oversized t-shirt":
				r += `which only covers ${his} ${!hasAnyLegs(child) ? `乳房。 ` : `躯干，以及 ${footwear(child)}`}`;
				break;
			default:
				r += `so ${his} nude body is on display. ${!hasAnyLegs(child) ? `事实上，${he}甚至连双腿都没有。 ` : `${He} 穿着 ${footwear(child)}`}`;
				break;
		}
	}

	if (V.showBodyMods) {
		r += clothingCorset(child);
	}

	if (V.showClothing && !market) {
		r += `${He}`;
	} else {
		r += `${child.slaveName}`;
	}
	let averageHeight = Height.mean(child);

	r += ` is `;

	// TODO: should these numbers be tweaked to account for smaller body sizes?
	if (child.height <= averageHeight + 5 && child.height >= averageHeight - 5) {
		r += `an average height`;
		if (child.physicalAge < 16) {
			r += ` for ${his} age`;
		}
	} else if (child.height < averageHeight - 15) {
		r += `petite`;
		if (child.physicalAge < 16) {
			r += ` for ${his} age`;
		}
	} else if (child.height < averageHeight - 5) {
		r += `short`;
		if (child.physicalAge < 16) {
			r += ` for ${his} age`;
		}
	} else if (child.height > averageHeight + 15) {
		r += `very tall`;
		if (child.physicalAge < 16) {
			r += ` for ${his} age`;
		}
	} else if (child.height > averageHeight + 5) {
		r += `tall`;
		if (child.physicalAge < 16) {
			r += ` for ${his} age`;
		}
	}
	if (V.showHeightCMs) {
		r += ` at ${heightToEitherUnit(child.height)},`;
	}

	r += ` and `;

	if (child.weight > 190) {
		if (FutureSocieties.isActive('FSHedonisticDecadence', arcology)) {
			r += `${either("perfectly curvy", "perfectly plush")}. `;
		} else {
			r += `<span class="red">${either("dangerously fat", "dangerously overweight", "extremely obese")}.</span> `;
		}
	} else if (child.weight > 160) {
		if (FutureSocieties.isActive('FSHedonisticDecadence', arcology)) {
			r += `${either("spectacularly curvy", "spectacularly plush")}. `;
		} else {
			r += `<span class="red">${either("extremely fat", "extremely overweight")}.</span> `;
		}
	} else if (child.weight > 130) {
		if (FutureSocieties.isActive('FSHedonisticDecadence', arcology)) {
			r += `${either("amazingly curvy", "amazingly plush")}. `;
		} else {
			r += `<span class="red">${either("very overweight", "obese", "very fat")}.</span> `;
		}
	} else if (child.weight > 95) {
		if (child.hips > 1) {
			r += `${either("extremely curvy", "extremely plush")}, but ${his} 巨大的臀部让额外的体重在@上显得迷人 ${him}. `;
		} else if (FutureSocieties.isActive('FSHedonisticDecadence', arcology)) {
			r += `${either("extremely curvy", "extremely plush")}. `;
		} else {
			r += `<span class="red">${either("承负着许多额外的重量", "fat", "overweight")}.</span> `;
		}
	} else if (child.weight > 30) {
		if (child.hips > 1) {
			r += `${either("quite curvy", "very plush")}, but ${his} 母性的臀部让额外的体重在@上显得迷人 ${him}. `;
		} else if (FutureSocieties.isActive('FSHedonisticDecadence', arcology)) {
			r += `${either("quite curvy", "very plush")}. `;
		} else {
			r += `<span class="red">${either("carrying extra weight", "chubby")}.</span> `;
		}
	} else if (child.weight > 10) {
		r += `${either("nicely plush", "pleasingly curvy")}. `;
	} else if (child.weight >= -10) {
		r += `${either("a healthy weight", "an attractive weight")}. `;
	} else if (child.weight >= -30) {
		r += `${either("appealingly skinny", "pleasingly thin")}. `;
	} else if (child.weight >= -95) {
		if (child.hips > 1) {
			r += `${either("quite skinny", "very thin")}，但${his}宽阔的臀部让${his}两腿之间的缝隙非常显眼。`;
		} else if (child.hips < -1) {
			r += `${either("quite skinny", "very thin")}，但${his}紧致的臀部让${him}看起来像个模特。`;
		} else {
			r += `<span class="red">${either("rail thin", "too skinny", "underweight")}.</span> `;
		}
	} else {
		r += `<span class="red">${either("dangerously skinny", "emaciated")}.</span> `;
	}

	if (child.hips > 2) {
		r += `${His} hips are unrealistically wide; 很明显它们是被人工加宽的。 `;
	}

	r += waist(child);

	if (arcology.FSGenderFundamentalistLawBeauty + arcology.FSGenderFundamentalistLawBeauty > 0) {
		if (!FutureSocieties.isActive('FSHedonisticDecadence', arcology) && arcology.FSPhysicalIdealistStrongFat === 0) {
			if (child.weight > 130) {
				r += `${He} 对于时尚的女性理想身材来说太胖了。 `;
			} else if (child.weight > 30) {
				r += `${He} 对于时尚的女性理想身材来说有点太胖了。 `;
			} else if (child.weight < -30) {
				r += `${He} 对于时尚的女性理想形象来说太瘦削了。 `;
			}
		} else {
			if (child.weight > 130) {
				r += `${He} 对于时尚的女性理想身材来说太胖了。 `;
			} else if (child.weight < -30) {
				r += `${He} 对于时尚的女性理想形象来说太瘦削了。 `;
			}
		}
	} else if (arcology.FSSlimnessEnthusiastLaw === 1) {
		if (!FutureSocieties.isActive('FSHedonisticDecadence', arcology) && arcology.FSPhysicalIdealistStrongFat === 0) {
			if (child.weight > 30) {
				r += `${He} 对于时尚的女性理想身材来说太胖了。 `;
			} else if (child.weight > 10) {
				r += `${He} 对于时尚的女性理想身材来说有点太胖了。 `;
			}
		} else {
			if (child.weight > 60) {
				r += `${He} 对于时尚的女性理想身材来说太胖了。 `;
			} else if (child.weight > 30) {
				r += `${He} 对于时尚的女性理想身材来说有点太胖了。 `;
			}
		}
	} else if (arcology.FSHedonisticDecadenceLaw2) {
		if (child.weight <= 95) {
			r += `${He} 对于时尚的女性理想形象来说太瘦了。 `;
		} else if (child.weight <= 10) {
			r += `${He} 对于时尚的女性理想形象来说实在太瘦了。 `;
		}
	}

	if (canWalk(child)) {
		if (child.weight > (170 + child.muscles / 5) && child.physicalAge >= 18) {
			r += `${He} 太胖了，以至于很难 ${him} to move. `;
			if (child.muscles > 95) {
				r += `然而, ${he} is so powerfully built that ${he} can manage it with effort, though ${he} 经常不得不停下来休息。 `;
			} else if (child.muscles > 30) {
				r += `${He} can barely manage to get to ${his} 双脚无辅助，通常沿着物体行走以帮助减轻负重。 `;
			} else if (child.muscles > 5) {
				r += `${He}需要帮助才能让${his}双脚站稳，并且常常靠在家具上以减轻体重。因为这个习惯，许多家具都提前报废了。`;
			} else {
				r += `${He} cannot get to ${his} 双脚无支撑地，并尽量保持坐着 ${he} 能。 `;
			}
		} else if (child.weight > (110 + child.muscles / 20) && child.physicalAge <= 3) {
			r += `${He} 太胖了，以至于很难 ${him} to move. `;
			if (child.muscles > 95) {
				r += `然而, ${he} is so powerfully built that ${he} can manage it with effort, though ${he} 经常不得不停下来休息。 `;
			} else if (child.muscles > 30) {
				r += `${He} can barely manage to get to ${his} 双脚无辅助，通常沿着物体行走以帮助减轻负重。 `;
			} else if (child.muscles > 5) {
				r += `${He}需要帮助才能让${his}双脚站稳，并且常常靠在家具上以减轻体重。因为这个习惯，许多家具都提前报废了。`;
			} else {
				r += `${He} cannot get to ${his} 双脚无支撑地，并尽量保持坐着 ${he} 能。 `;
			}
		} else if (child.weight > (140 + child.muscles / 15) && child.physicalAge <= 12) {
			r += `${He} 太胖了，以至于很难 ${him} to move. `;
			if (child.muscles > 95) {
				r += `然而, ${he} is so powerfully built that ${he} can manage it with effort, though ${he} 经常不得不停下来休息。 `;
			} else if (child.muscles > 30) {
				r += `${He} can barely manage to get to ${his} 双脚无辅助，通常沿着物体行走以帮助减轻负重。 `;
			} else if (child.muscles > 5) {
				r += `${He}需要帮助才能让${his}双脚站稳，并且常常靠在家具上以减轻体重。因为这个习惯，许多家具都提前报废了。`;
			} else {
				r += `${He} cannot get to ${his} 双脚无支撑地，并尽量保持坐着 ${he} 能。 `;
			}
		} else if (child.weight > (165 + child.muscles / 10 && child.physicalAge < 18)) {
			r += `${He} 太胖了，以至于很难 ${him} to move. `;
			if (child.muscles > 95) {
				r += `然而, ${he} is so powerfully built that ${he} can manage it with effort, though ${he} 经常不得不停下来休息。 `;
			} else if (child.muscles > 30) {
				r += `${He} can barely manage to get to ${his} 双脚无辅助，通常沿着物体行走以帮助减轻负重。 `;
			} else if (child.muscles > 5) {
				r += `${He}需要帮助才能让${his}双脚站稳，并且常常靠在家具上以减轻体重。因为这个习惯，许多家具都提前报废了。`;
			} else {
				r += `${He} cannot get to ${his} 双脚无支撑地，并尽量保持坐着 ${he} 能。 `;
			}
		}
	}

	r += heightImplant(child);

	r += `${He} is `;
	if (child.muscles > 95) {
		r += `<span class="pink">extremely muscular,</span> 有着轮廓分明的胸肌、强健有力的臀肌和厚实的斜方肌`;
		if (child.weight > 95) {
			r += ` hidden beneath a layer of fat`;
		}
		r += `. `;
	} else if (child.muscles > 50) {
		r += `<span class="pink">quite muscular,</span> 拥有线条分明的腹肌、强壮的肩膀和轮廓清晰的背阔肌`;
		if (child.weight > 95) {
			r += ` hidden beneath a layer of fat`;
		}
		r += `. `;
	} else if (child.muscles > 30) {
		r += `<span class="pink">well built,</span> 然而仍具女性魅力，腹肌清晰，肌肉结实而有线条`;
		if (child.weight > 95) {
			r += ` hidden beneath a layer of fat`;
		}
		r += `. `;
	} else if (child.muscles > 5) {
		r += `<span class="pink">well built,</span> yet feminine, with just-visible muscles`;
		if (child.weight > 30) {
			r += ` hidden beneath a layer of fat`;
		}
		r += `. `;
	} else if (child.muscles >= -5) {
		r += `<span class="pink">soft and feminine,</span> with no visible muscles. `;
	} else if (child.muscles >= -30) {
		r += `<span class="pink">rather weak,</span> with barely any muscles. `;
	} else if (child.muscles >= -95) {
		r += `<span class="pink">very weak;</span> ${he} struggles with day-to-day tasks. `;
	} else {
		r += `<span class="red">frail;</span> ${he} can barely hold ${himself} 起来。 `;
	}

	if (arcology.FSGenderFundamentalistLawBeauty + arcology.FSGenderRadicalistLawBeauty + arcology.FSSlimnessEnthusiastLaw > 0 && !FutureSocieties.isActive('FSPhysicalIdealist', arcology) && !arcology.FSHedonisticDecadenceStrongFat) {
		if (arcology.FSPhysicalIdealistLaw > 0 && child.muscles > 50) {
			r += `${He} 对于流行的女性理想形象来说，肌肉过于发达。 `;
		} else if (child.muscles > 30) {
			r += `${He} 对于流行的女性理想形象来说，肌肉过于发达。 `;
		}
	}

	if (hasAnyArms(child)) {
		let s = "s";
		let a = "";
		if (!hasBothArms(child)) {
			s = "";
			a = "a ";
		}
		if (child.weight > 190) {
			r += `${He}有${a}极其粗壮的手臂${s}，上面的肥肉松弛下垂成褶，而且`;
		} else if (child.weight > 160) {
			r += `${He}有${a}粗壮的手臂${s}，肥肉下垂成褶，而且`;
		} else if (child.weight > 130) {
			r += `${He} has ${a}plump arm${s} with `;
		} else if (child.weight > 97) {
			r += `${He} has ${a}chubby arm${s} with `;
		} else {
			r += `${He} has ${a}normal arm${s} with `;
		}

		if (child.muscles > 95) {
			r += `huge muscles`;
			if (child.weight > 95) {
				r += ` hidden beneath ${his} soft flesh`;
			}
			r += `. `;
		} else if (child.muscles > 30) {
			r += `obvious muscles`;
			if (child.weight > 95) {
				r += ` hidden beneath ${his} soft flesh`;
			}
			r += `. `;
		} else if (child.muscles > 5) {
			r += `toned muscles`;
			if (child.weight > 30) {
				r += ` hidden beneath ${his} soft flesh`;
			}
			r += `. `;
		} else {
			r += `little muscle to them. `;
		}
	}

	if (child.skill.combat > 0) {
		r += `${He} is <span class="skill"skilled at combat:</span> ${he} 能熟练使用现代枪械和冷兵器，并且 ${his} limbs `;
		if (getLimbCount(child, 105) > 1) {
			r += `即使里面没有装满致命武器，它们本身也会是致命武器`;
		} else if (!isAmputee(child)) {
			r += `如果${he}有的话，会成为致命武器`;
		} else {
			r += `are deadly weapons`;
		}
		r += `. `;
	}

	if (child.counter.pitKills > 0) {
		r += `已有${child.counter.pitKills}名奴隶在坑斗中死于${his}之手。`;
	}

	if (child.piercing.corset.weight > 0) {
		r += piercings.corset(child);
	}

	if (hasAnyLegs(child)) {
		let s = "s";
		let a = "";
		if (!hasBothLegs(child)) {
			s = "";
			a = "a ";
		}

		if (child.weight > 190) {
			r += `${He} has ${hasBothLegs(child) ? `` : `an `}extremely fat leg${s} with ${hasBothLegs(child) ? `` : `an `}immense soft, rather uneven thigh${s} and `;
		} else if (child.weight > 160) {
			r += `${He} 有着${a}非常肥胖的腿${s}，以及${a}极其粗厚、柔软、略显不均匀的大腿${s}，并且 `;
		} else if (child.weight > 130) {
			r += `${He} 有着${a}肥胖的腿${s}，以及${a}极为粗厚、柔软的大腿${s}，并且 `;
		} else if (child.weight > 97) {
			r += `${He} 有着${a}肥胖的腿${s}，以及${a}粗厚、柔软的大腿${s}，并且 `;
		} else if (child.weight > 95) {
			r += `${He} 有着${a}正常的腿${s}，以及${a}粗厚、柔软的大腿${s}，并且 `;
		} else {
			r += `${He} 有着${a}相对正常的腿${s}和大腿${s}，并且 `;
		}

		if (child.muscles > 95) {
			r += `huge muscles`;
			if (child.weight > 95) {
				r += ` hidden beneath ${his} soft flab`;
			}
			r += `. `;
		} else if (child.muscles > 30) {
			r += `obvious muscles`;
			if (child.weight > 95) {
				r += ` hidden beneath ${his} soft flab`;
			}
			r += `. `;
		} else if (child.muscles > 5) {
			r += `toned muscles`;
			if (child.weight > 30) {
				r += ` hidden beneath ${his} soft flab`;
			}
			r += `. `;
		} else {
			r += `barely any muscle in them. `;
		}
	}

	r += heel(child);

	r += App.Desc.brand(child, "feet");
	r += App.Desc.brand(child, "calf");
	r += App.Desc.brand(child, "ankle");
	r += App.Desc.brand(child, "extra");

	r += skin(child);

	if (market) {
		r += accent(child);
	}

	if (child.markings === "birthmark" && !child.prestige && child.porn?.prestige < 2) {
		r += `${He} 有一块很大的肝色胎记，削弱了 ${his} beauty. `;
	}
	if (child.skin === "sun tanned") {
		if (App.Utils.hasNonassignmentSex(child)) {
			if (child.fetishKnown && child.fetishStrength > 60) {
				r += `${His}的晒痕略有不均，因为${he}喜欢`;
				switch (child.fetish) {
					case "buttslut":
						r += `让其他晒黑的奴隶与之共用美黑床 ${him} so they can sodomize ${him} while ${he} tans. `;
						break;
					case "cumslut":
						r += `让其他晒黑的奴隶与之共用美黑床 ${him} so they get oral from ${him} while ${he} tans. `;
						break;
					case "sadist":
						r += `强迫低等奴隶与之一起进入美黑床 ${him} so ${he} can sodomize them while ${he} tans. `;
						break;
					case "dom":
						r += `带其他奴隶与之一起进入美黑床 ${him} so ${he} can fuck them while ${he} tans. `;
						break;
					case "masochist":
					case "submissive":
						r += `让其他奴隶与之一起进入美黑床 ${him} so they can fuck ${him} while ${he} tans. `;
						break;
					case "boobs":
						r += `带其他奴隶与之一起进入美黑床 ${him} so ${he} can tittyfuck them while ${he} tans. `;
						break;
					case "pregnancy":
						if (Math.random() * 100 < V.seeDicks) {
							r += `让有阴茎的奴隶与之一起进入美黑床 ${him} so they can cum inside ${him} while ${he} tans. `;
						}
						break;
					default:
						r += `带其他奴隶与之一起进入美黑床 ${him} to have sex while ${he} tans. `;
						break;
				}
			}
		}
	}

	if (V.showClothing && !market) {
		r += ears(child);
		r += upperFace(child);
		r += hair(child);
	} else {
		r += `${His} hair is ${child.hColor}`;
		if (child.hColor !== child.eyebrowHColor) {
			r += `, with ${child.eyebrowHColor} eyebrows`;
		}
		r += `. `;
		if (child.hColor === "red" && child.hLength >= 10) {
			if (child.markings === "freckles" || (child.markings === "heavily freckled")) {
				if (skinToneLevel(child.skin) > 5 && skinToneLevel(child.skin) < 10) {
					r += `它与${his} ${child.skin}的皮肤和雀斑完美相配。`;
				}
			}
		}
	}

	let pubertyAge = Math.max(child.pubertyAgeXX, child.pubertyAgeXY);
	if (child.race === "catgirl") {
		if (child.underArmHStyle === "bushy") {
			r += `${His} ${child.skin} 腋毛尤其浓密而未经修剪。 `;
		} else if (child.underArmHStyle === "waxed" || child.underArmHStyle === "hairless" || child.underArmHStyle === "shaved" || child.underArmHStyle === "bald") {
			r += `${His} 腋毛修剪得整齐光滑。 `;
		} else {
			r += `${His} ${child.skin}的腋毛在${his}毛茸茸的身体上分布得相当均匀。`;
		}
	} else if (child.physicalAge < pubertyAge - 2) {
		r += `${He} 性发育尚不成熟，还没有腋毛。 `;
	} else if (child.underArmHStyle === "hairless") {
		r += `${His} 腋下完全光滑，天生无毛。 `;
	} else if (child.underArmHStyle === "bald") {
		r += `${His} 腋下不再长毛，保持光滑无毛。 `;
	} else if (child.underArmHStyle === "waxed") {
		r += `${His} 腋下打过蜡，光滑细腻。 `;
	} else if (child.physicalAge < pubertyAge - 1) {
		r += `${He}有几缕${child.underArmHColor}的腋毛。`;
	} else if (child.physicalAge < pubertyAge) {
		r += `${He} 正处于青春期边缘，有一小片 ${child.underArmHColor} armpit hair. `;
	} else if (child.underArmHStyle === "shaved") {
		r += `${His} 腋下看起来没有毛，但仔细看会发现淡淡的, ${child.underArmHColor} stubble. `;
	} else if (child.underArmHStyle === "neat") {
		r += `${His} armpit hair is neatly trimmed `;
		if (!hasAnyArms(child)) {
			r += `因为它总是完全暴露在外`;
		} else {
			r += `除非${he}抬起${his}手臂，否则不可见`;
		}
		r += `. `;
	} else if (child.underArmHStyle === "bushy") {
		r += `${His} ${child.underArmHColor} 腋毛任其自然生长`;
		if (!hasAnyArms(child)) {
			r += `在${his}原本手臂所在的位置下方长出了两丛浓密的毛发`;
		} else {
			r += ` 并且可以看到从下面探出来 ${his} arms at all times`;
		}
		r += `. `;
	}

	if (!child.voice) {
		r += `${He} is <span class="pink">completely silent,</span> which is understandable, since ${he}'s mute. `;
	} else {
		if (child.lips > 95) {
			r += `${He} is <span class="pink">effectively mute,</span> since ${his} lips are so large that ${he} can no longer speak intelligibly. ${He} can still `;
			if (child.devotion > 50) {
				r += `moan`;
			} else if (child.devotion > 20) {
				r += `whimper`;
			} else {
				r += `scream`;
			}
			r += ` through them, though. `;
		}
	}

	if (V.showBodyMods) {
		r += piercings.ears(child);
		r += piercings.nose(child);
		r += piercings.eyebrows(child);
		if (child.custom.tattoo !== "" && jsDef(child.custom.tattoo)) {
			r += `${child.custom.tattoo}`;
		}
	}

	r += face(child);
	r += mouth(child);

	if (V.showClothing && !market) {
		r += collar(child);
		if (child.relationship > 4) { // TODO: will children be able to get married?
			if (hasLeftArm(child)) {
				r += `${He} 的小指上戴着一枚朴素的金戒指 ${his} left hand. `;
			} else if (hasRightArm(child)) {
				r += `${He} 的小指上戴着一枚朴素的金戒指 ${his} right hand. `;
			} else {
				r += `${He} 脖子上用链子挂着一条简单的金戒指 ${his} neck. `;
			}
		} else if (child.relationship === -3) {
			if (hasLeftArm(child)) {
				r += `${He} 小指上戴着一个简朴的钢环 ${his} left hand. `;
			} else if (hasRightArm(child)) {
				r += `${He} 小指上戴着一个简朴的钢环 ${his} right hand. `;
			} else {
				r += `${He} 一条绳子上套着一个简朴的钢环，环绕在 ${his} neck. `;
			}
		}
	}

	r += nails(child);
	if (V.showBodyMods) {
		r += tats.back(child);
		r += tats.shoulders(child);
		r += tats.arms(child);
	}

	if (child.minorInjury !== 0 && child.minorInjury !== "sore ass") {
		r += `${He} is sporting a <span class="red">${child.minorInjury},</span> covered by makeup. `;
	}

	r += `<br>&nbsp;&nbsp;&nbsp;&nbsp;`;

	r += App.Desc.boobs(child);
	r += App.Desc.boobsExtra(child, DescType.NORMAL);
	if (V.showBodyMods) {
		r += tats.boobs(child);
	}
	r += App.Desc.brand(child, "chest");
	r += App.Desc.brand(child, "breast");
	r += shoulders(child);
	r += App.Desc.nipples(child, DescType.NORMAL);
	if (V.showBodyMods) {
		r += piercings.nipples(child);
	}
	r += App.Desc.areola(child, DescType.NORMAL);

	if (child.inflation > 0) {
		V.temp.activeSlave = child;
		r += `${App.Desc.bellyInflation(child)} `; // TODO:
	} else if (child.bellyImplant >= 2000) {
		V.temp.activeSlave = child;
		r += App.Desc.bellyImplant(child); // TODO:
		r += ` `;
	} else {
		V.temp.activeSlave = child;
		r += `${App.Desc.belly(child)} `; // TODO:
	}
	r += butt(child);

	r += `<br>&nbsp;&nbsp;&nbsp;&nbsp;`;

	r += crotch(child);
	r += dick(child);
	r += vagina(child);
	r += anus(child);

	r += `<br>&nbsp;&nbsp;&nbsp;&nbsp;`;

	switch (child.drugs) {
		case "super fertility drugs":
			if (isFertile(child) && !child.preg) {
				r += `${He}不断滴落着性液，${his}的乳房和腹部微微肿胀。超强效生育药物已让${him}做好受孕的准备。`;
			}
			break;
		case "fertility drugs":
			if (isFertile(child) && !child.preg) {
				r += `${He}身上散发着性液的气味，${his}的乳房微微肿胀。生育药物已让${him}做好受孕的准备。`;
			}
			break;
		case "intensive breast injections":
		case "hyper breast injections":
			r += `${He} ${hasAnyArms(child) ? `按摩 ${his} 的胸部，令人不适` : `在 ${his} 胸口上陌生的重量下扭动`}. 这 ${child.drugs === "hyper breast injections" ? `HA-HGH` : `A-HGH`} 想必正在起作用，痛苦地撑胀着 ${his} 乳房，因为下方的乳腺组织和脂肪组织正在爆发性地增长。 `;
			break;
		case "nipple enhancers":
			r += `${He} ${hasAnyArms(child) ? `按摩 ${his} 的乳头，令人不适` : `因 ${his} 乳头的不适而扭动`}. A-HGH 一定在起作用，痛苦地导致 ${his} body to expand ${his} nipples. `;
			break;
		case "intensive butt injections":
		case "hyper butt injections":
			r += `${He} ${hasAnyArms(child) ? `不舒服地按摩${his}的屁股` : `在 ${his} 臀部上陌生的重量下扭动`}. 这 ${child.drugs === "hyper butt injections" ? `HA-HGH` : `A-HGH`} 想必正在起作用，痛苦地撑胀着 ${his} 臀部，因为下方的肌肉组织和脂肪组织正在爆发性地增长。 `;
			break;
		case "intensive penis enhancement":
		case "hyper penis enhancement":
			r += `${He} ${hasAnyArms(child) ? `按摩${his}的${child.dick > 0 ? `dick` : `clit`} uncomfortably` : `因${his} ${child.dick > 0 ? 中陌生的重量而扭动`dick` : `clit`}`}. 这 ${child.drugs === "hyper penis enhancement" ? `HA-HGH` : `A-HGH`} 一定在起作用，痛苦地使其变长变粗 ${his} ${child.dick > 0 ? `dick` : `clit`}. `;
			break;
		case "intensive clitoris enhancement":
			r += `${He} ${hasAnyArms(child) ? `摩擦 ${his} 的阴蒂，感到不舒服` : `在 ${his} 阴蒂上感受到陌生的温暖而扭动`}. A-HGH 一定在起作用，痛苦地使其变长变粗 ${his} clit. `;
			break;
		case "intensive testicle enhancement":
		case "hyper testicle enhancement":
			r += `${He} ${hasAnyArms(child) ? `${He} 不自在地揉捏着 ${his} 的睾丸` : `${He} 在 ${his} 睾丸中陌生的压力下扭动`} as `;
			if (child.drugs === "hyper testicle enhancement") {
				if (child.balls < 20) {
					r += ` 当精液从……的尖端滴落 ${his} 鸡巴。 `;
				} else if (child.balls >= 50) {
					r += ` 当浓稠的精液从……的尖端如瀑布般倾泻而出 ${his} 肉棒。 `;
				} else if (child.balls >= 37) {
					r += ` 当精液从……的尖端自由流淌 ${his} cock, pooling under ${him}. `;
				} else if (child.balls >= 20) {
					r += ` as precum pools under ${him}. `;
				}
				r += `HA-HGH 肯定起作用了，痛苦地膨胀 ${his} testicles. `;
			} else {
				r += `一滴精液在……的尖端形成 ${his} dick. The A-HGH must be having an effect, painfully expanding ${his} testicles. `;
			}
			break;
		case "female hormone injections":
		case "male hormone injections":
			r += `${He} 看起来病得很重，很可能是极端激素注射的副作用。 `;
			break;
		case "appetite suppressors":
			r += `Despite how little ${he} has been eating lately, ${his} 肚子几乎完全不咕咕叫了。 `;
			break;
		case "penis atrophiers":
			r += `${He} ${hasAnyArms(child) ? `不舒服地按摩${his}的阴茎` : `因${his}阴茎的不适而扭动身体`}. A-TRPH 一定在起作用，正痛苦地导致 ${his} body to atrophy ${his} 鸡巴。 `;
			break;
		case "testicle atrophiers":
			r += `${He} ${hasAnyArms(child) ? `不舒适地按摩${his}的睾丸` : `因${his}睾丸的不适而扭动身体`}. A-TRPH 一定在起作用，正痛苦地导致 ${his} body to atrophy ${his} 睾丸。 `;
			break;
		case "clitoris atrophiers":
			r += `${He} ${hasAnyArms(child) ? `按摩 ${his} 的阴蒂，令人不适` : `因 ${his} 阴蒂的不适而扭动`}. A-TRPH 一定在起作用，正痛苦地导致 ${his} body to atrophy ${his} clit. `;
			break;
		case "labia atrophiers":
			r += `${He} ${hasAnyArms(child) ? `按摩 ${his} 的阴道，令人不适` : `因 ${his} 阴道的不适而扭动`}. A-TRPH 一定在起作用，正痛苦地导致 ${his} body to atrophy ${his} 小穴。 `;
			break;
		case "nipple atrophiers":
			r += `${He} ${hasAnyArms(child) ? `按摩 ${his} 的乳头，令人不适` : `因 ${his} 乳头的不适而扭动`}. A-TRPH 一定在起作用，正痛苦地导致 ${his} body to atrophy ${his} nipples. `;
			break;
		case "lip atrophiers":
			r += `${He} ${hasAnyArms(child) ? `不舒服地按摩${his}的嘴唇` : `不自在地舔了舔${his}的嘴唇`}. A-TRPH 一定在起作用，正痛苦地导致 ${his} body to atrophy ${his} 嘴唇上。 `;
			break;
		case "breast redistributors":
		case "butt redistributors":
			r += `${He} ${hasAnyArms(child) ? `捏了捏${his}肚子上堆积的脂肪，叹了口气` : `因${his}腹部不断增加的重量而扭动`}. RDST-D 一定在起作用，正促使 ${his} body to redistribute ${his} ${child.drugs === "breast redistributors" ? `breasts'` : `buttocks'`} adipose tissue to ${his} middle. `;
			break;
		case "sag-B-gone":
			r += `${His}的乳房因为涂了一层防下垂乳霜而泛着光泽。它们也许稍微挺拔了一点，也许没有。`;
			break;
	}

	if (child.aphrodisiacs > 0 || child.inflationType === "aphrodisiacs") {
		if (child.inflationType === "aphrodisiacs") {
			r += `${He}'s literally full of`;
			if (isAmputee(child)) {
				r += `aphrodisiacs, but is an amputee, so ${he} cannot touch ${himself}. ${He} 因极度的性挫败而扭动，拼命试图缓解 ${himself}, 但只是搅动了其中所含的催情剂 ${his} 内脏，进一步增强了它们的效果。 `;
			} else if (child.chastityVagina) {
				r += `aphrodisiacs, but is wearing a chastity belt and cannot touch ${himself}. ${He} 因极度的性挫败而扭动，拼命试图缓解 ${himself}, 但只是搅动了其中所含的催情剂 ${his} 内脏，进一步增强了它们的效果。 `;
			} else if (child.rules.release.masturbation === 1 && child.dick !== 0 && child.vagina === -1) {
				r += `催情剂并获准自慰，因此 ${he} stands before you ${he} rubs ${his} shaft with one hand while ${he} fingers ${his} anus with the other. ${canPenetrate(child) ? `${His} cock is painfully erect. ` : ``}${His} frantic masturbation forces ${his} 鼓胀的腹部淫荡地晃动着，搅起其中所含的催情剂 ${his} 肠道内的催情剂，进一步增强其效果。 `;
			} else if (child.rules.release.masturbation === 1 && child.dick !== 0) {
				r += `催情剂并获准自慰，因此 ${he} stands before you ${he} rubs ${his} 一只手同时揉弄阴茎和阴户，同时 ${he} fingers ${his} anus with the other. ${canPenetrate(child) ? `${His} cock is painfully erect. ` : ``}${His} frantic masturbation forces ${his} 鼓胀的腹部淫荡地晃动着，搅起其中所含的催情剂 ${his} 肠道内的催情剂，进一步增强其效果。 `;
			} else if (child.rules.release.masturbation === 1 && child.vagina !== -1) {
				r += `aphrodisiacs, has ${V.seeDicks > 0 ? `no penis and ` : ``}没有阴道且不被允许自慰，因此 ${he} stands before you ${he} `;
				if (child.anus === 0) {
					r += `一只手玩弄着乳头，同时狂乱地摩擦 ${his} 处女肛门及其下方敏感的会阴，用另一只手，拼命试图让 ${himself} 高潮。 ${His} frantic attempts force ${his} 鼓胀的腹部淫荡地晃动着，搅起其中所含的催情剂 ${his} 肠道内的催情剂，进一步增强其效果。 `;
				} else {
					r += `uses `;
					if (child.anus > 2) {
						r += `${his} 整只手，形成鸟喙形状,`;
					} else if (child.anus > 1) {
						r += `two fingers`;
					} else {
						r += `a finger`;
					}
					r += ` to fuck ${his} own ass. ${His} frantic attempts force ${his} 鼓胀的腹部淫荡地晃动着，搅起其中所含的催情剂 ${his} 肠道内的催情剂，进一步增强其效果。 `;
				}
			} else if (child.rules.release.masturbation === 1) {
				r += `催情剂并获准自慰，因此 ${he} stands before you ${he} rubs ${his} clit with one hand while ${he} fingers ${his} anus with the other. `;
			} else if (child.dick !== 0) {
				r += `春药并且不被允许自慰，因此 ${he} stands before you ${he} desperately presents ${his} open mouth, ${his} breasts, ${his} crotch, and ${his} 依次肛门，希望有什么能诱使你把 ${him} relief. ${canPenetrate(child) ? `${His} cock is painfully erect. ` : ``}`;
			} else if (child.vagina === -1) {
				r += `aphrodisiacs, has ${V.seeDicks > 0 ? `no penis and ` : ``}没有阴道且不被允许自慰，因此 ${he} stands before you ${he} desperately presents ${his} asshole, desperately hoping you'll fuck ${his} only real source of relief. `;
			} else {
				r += `春药并且不被允许自慰，因此 ${he} stands before you ${he} desperately presents ${his} open mouth, ${his} breasts, ${his} pussy, and ${his} 依次肛门，希望有什么能诱使你把 ${him} relief. `;
			}
		} else if (child.aphrodisiacs > 1) {
			r += `${He}'s swimming in`;
			if (isAmputee(child)) {
				r += `aphrodisiacs, but is an amputee, so ${he} cannot touch ${himself}. ${He} 因极度的性挫败而扭动，拼命试图缓解 ${himself}. `;
			} else if (child.chastityVagina) {
				r += `aphrodisiacs, but is wearing a chastity belt and cannot touch ${himself}. ${He} 因极度的性挫败而扭动，拼命试图缓解 ${himself}. `;
			} else if (child.rules.release.masturbation === 1 && child.dick !== 0 && child.vagina === -1) {
				r += `催情剂并获准自慰，因此 ${he} stands before you ${he} rubs ${his} shaft with one hand while ${he} fingers ${his} anus with the other. ${canPenetrate(child) ? `${His} cock is painfully erect. ` : ``}`;
			} else if (child.rules.release.masturbation === 1 && child.dick !== 0) {
				r += `催情剂并获准自慰，因此 ${he} stands before you ${he} rubs ${his} 一只手同时揉弄阴茎和阴户，同时 ${he} fingers ${his} anus with the other. ${canPenetrate(child) ? `${His} cock is painfully erect. ` : ``}`;
			} else if (child.rules.release.masturbation === 1 && child.vagina !== -1) {
				r += `aphrodisiacs, has ${V.seeDicks > 0 ? `no penis and ` : ``}没有阴道且不被允许自慰，因此 ${he} stands before you ${he}`;
				if (child.anus === 0) {
					r += `一只手玩弄着乳头，同时狂乱地摩擦 ${his} 处女肛门及其下方敏感的会阴，用另一只手，拼命试图让 ${himself} 高潮。 `;
				} else {
					r += `uses `;
					if (child.anus > 2) {
						r += `${his} 整只手，形成鸟喙形状,`;
					} else if (child.anus > 1) {
						r += `two fingers`;
					} else {
						r += `a finger`;
					}
					r += ` to fuck ${his} own ass. `;
				}
			} else if (child.rules.release.masturbation === 1) {
				r += `催情剂并获准自慰，因此 ${he} stands before you ${he} rubs ${his} clit with one hand while ${he} fingers ${his} anus with the other. `;
			} else if (child.dick !== 0) {
				r += `春药并且不被允许自慰，因此 ${he} stands before you ${he} desperately presents ${his} open mouth, ${his} breasts, ${his} crotch, and ${his} 依次肛门，希望有什么能诱使你把 ${him} relief. ${canPenetrate(child) ? `${His} cock is painfully erect. ` : ``}`;
			} else if (child.vagina === -1) {
				r += `aphrodisiacs, has ${V.seeDicks > 0 ? `no penis and ` : ``}没有阴道且不被允许自慰，因此 ${he} stands before you ${he} desperately presents ${his} asshole, desperately hoping you'll fuck ${his} only real source of relief. `;
			} else {
				r += `春药并且不被允许自慰，因此 ${he} stands before you ${he} desperately presents ${his} open mouth, ${his} breasts, ${his} pussy, and ${his} 依次肛门，希望有什么能诱使你把 ${him} relief. `;
			}
		} else {
			if (isAmputee(child)) {
				r += `${He}'在春药影响下，但她是截肢者，所以 ${he} cannot touch ${himself}. ${He} writhes with sexual frustration. `;
			} else if (child.chastityVagina) {
				r += `${He}服用了催情药，但戴着贞操带，无法触碰${himself}。${He}因性挫败而扭动着身体。`;
			} else if (child.rules.release.masturbation === 1 && child.dick !== 0 && child.vagina === -1) {
				r += `${He}'s处于催情药影响下并获准自慰，因此 ${he} obeys your commands ${he} idly rubs ${his} 一只手握着阴茎，另一只手捏着乳头。 `;
			} else if (child.rules.release.masturbation === 1 && child.dick !== 0) {
				r += `${He}'s处于催情药影响下并获准自慰，因此 ${he} obeys your commands ${he} idly rubs ${his} 一只手抚弄着阴茎和小穴，另一只手捏着乳头。 `;
			} else if (child.rules.release.masturbation === 1) {
				r += `${He}'s处于催情药影响下并获准自慰，因此 ${he} obeys your commands ${he} idly rubs ${his} 一只手弄着阴户，另一只手捏着乳头。 `;
			} else if (child.dick !== 0 && canPenetrate(child)) {
				r += `${He}'正在服用催情药且不被允许自慰，因此当 ${he} obeys your commands ${he} shifts ${his} weight uncomfortably. ${His} erect dick sways as ${he} does. `;
			} else {
				r += `${He}'正在服用催情药且不被允许自慰，因此当 ${he} obeys your commands ${he} shifts ${his} weight uncomfortably. `;
			}
		}
	}

	if (child.addict.isBetween(0, 3)) {
		r += `${He} is a new <span class="cyan">aphrodisiac addict.</span> `;
	} else if (child.addict.isBetween(0, 10)) {
		r += `${He} is a confirmed <span class="cyan">aphrodisiac addict.</span> `;
	} else if (child.addict > 0) {
		r += `${He} is completely <span class="cyan">dependent on aphrodisiacs,</span> 而且你不太可能成功戒掉 ${him} off them. `;
	}

	return r;
};
