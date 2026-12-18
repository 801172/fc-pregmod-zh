/**
 * @param {FC.SlaveState} slave
 * @param {DescType} descType
 * @returns {string}
 */
App.Desc.mind = function(slave, descType) {
	const r = [];
	const {he, him, his, He, His, hers, himself} = getPronouns(slave);
	if (slave.fuckdoll === 0) {
		r.push(App.Desc.eyes(slave, descType));

		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`<span class="coral">${His}的心智已从根本上崩坏；</span> ${he}所经历的一切都会很快被遗忘。`);
		} else {
			r.push(behavioralFlaws());
			r.push(behavioralQuirks());
			r.push(sexualFlaws());
			r.push(sexualQuirk());
			r.push(fetish());
		}
		r.push(attraction());
	} else {
		r.push(`仅凭外观无法判断一个Fuckdoll的智力或倾向，但最新的记录表明这个Fuckdoll`);
		if (slave.intelligence + slave.intelligenceImplant > 95) {
			r.push(`<span class="deepskyblue">才华横溢</span>`);
		} else if (slave.intelligence + slave.intelligenceImplant > 50) {
			r.push(`<span class="deepskyblue">极其聪明</span>`);
		} else if (slave.intelligence + slave.intelligenceImplant > 15) {
			r.push(`<span class="deepskyblue">智力高于平均水平</span>`);
		} else if (slave.intelligence + slave.intelligenceImplant >= -15) {
			r.push(`of average intelligence`);
		} else if (slave.intelligence + slave.intelligenceImplant >= -50) {
			r.push(`<span class="orangered">智力低于平均水平</span>`);
		} else if (slave.intelligence + slave.intelligenceImplant >= -95) {
			r.push(`<span class="orangered">非常愚蠢</span>`);
		} else if (slave.intelligence + slave.intelligenceImplant >= -100) {
			r.push(`<span class="orangered">一个白痴</span>`);
		}
		if (slave.intelligence >= -15) {
			if (slave.intelligenceImplant < 15) {
				r.push(`but is uneducated.`);
			} else if (slave.intelligenceImplant >= 30) {
				r.push(`而且受过良好教育。`);
			} else {
				r.push(`and is educated.`);
			}
		} else {
			if (slave.intelligenceImplant < 15) {
				r.push(`and is uneducated.`);
			} else if (slave.intelligenceImplant >= 30) {
				r.push(`但受过良好教育。`);
			} else {
				r.push(`but is educated.`);
			}
		}

		if (slave.behavioralFlaw !== "none" || slave.sexualFlaw !== "none" || slave.behavioralQuirk !== "none" || slave.sexualQuirk !== "none") {
			if (slave.behavioralFlaw !== "none" || slave.sexualFlaw !== "none") {
				r.push(`${His} 剩下的心理缺陷同样难以察觉，但如果 ${he} 被允许走出 ${his} 的制服，这具 Fuckdoll 可能仍然`);
				if (slave.behavioralFlaw !== "none") {
					switch (slave.behavioralFlaw) {
						case "hates men":
							r.push(`<span class="red">讨厌男性</span>`);
							break;
						case "hates women":
							r.push(`<span class="red">讨厌女性</span>`);
							break;
						case "gluttonous":
							r.push(`成为<span class="red">压力进食者</span>`);
							break;
						default:
							r.push(`成为<span class="red">${slave.behavioralFlaw}</span>`);
					}
				}
				if (slave.sexualFlaw !== "none") {
					if (slave.behavioralFlaw !== "none") {
						r.push(`and would still`);
					}
					switch (slave.sexualFlaw) {
						case "hates oral":
							r.push(`<span class="red">讨厌口交。</span>`);
							break;
						case "hates anal":
							r.push(`<span class="red">讨厌肛交。</span>`);
							break;
						case "hates penetration":
							r.push(`<span class="red">讨厌插入。</span>`);
							break;
						case "cum addict":
							r.push(`一个<span class="yellow">沉迷精液的瘾君子。</span>`);
							break;
						case "anal addict":
							r.push(`一个 <span class="yellow">肛交成瘾者。</span>`);
							break;
						case "attention whore":
							r.push(`一个 <span class="yellow">爱出风头的人。</span>`);
							break;
						case "breast growth":
							r.push(`有 <span class="yellow">乳房的痴迷。</span>`);
							break;
						case "breeder":
							r.push(`有 <span class="yellow">繁殖的痴迷。</span>`);
							break;
						default:
							r.push(`成为<span class="red">${slave.sexualFlaw}.</span>`);
					}
				} else {
					r.push(`达到不可接受的程度。`);
				}
			}
			if (slave.behavioralQuirk !== "none" || slave.sexualQuirk !== "none") {
				r.push(`${His} 的个性似乎仍保留着一些独特之处；${he} 可能仍然`);
				if (slave.behavioralQuirk !== "none") {
					r.push(`be`);
					switch (slave.behavioralQuirk) {
						case "fitness":
							r.push(`<span class="green">健身狂</span>`);
							break;
						case "adores women":
							r.push(`<span class="green">喜爱女性</span>`);
							break;
						case "adores men":
							r.push(`<span class="green">喜爱男性</span>`);
							break;
						case "advocate":
							r.push(`<span class="green">倡导者</span>`);
							break;
						default:
							r.push(`<span class="green">${slave.behavioralQuirk}</span>`);
					}
				}
				if (slave.sexualQuirk !== "none") {
					if (slave.behavioralQuirk !== "none") {
						r.push(`and still`);
					}
					r.push(`be`);
					switch (slave.sexualQuirk) {
						case "romantic":
						case "perverted":
						case "caring":
						case "unflinching":
							r.push(`<span class="green"> ${slave.sexualQuirk}.</span>`);
							break;
						default:
							r.push(`一个<span class="green"> ${slave.sexualQuirk}。</span>`);
					}
				} else {
					r.push(`in there.`);
				}
			}
		}

		if (slave.fetishKnown === 1) {
			r.push(`${His} 最新的生物医学读数表明 ${he} 仍然偏好`);
			switch (slave.fetish) {
				case "submissive":
					r.push(`<span class="lightcoral">被迫屈服</span>`);
					break;
				case "cumslut":
					r.push(`<span class="lightcoral">被操嘴</span>`);
					break;
				case "humiliation":
					r.push(`<span class="lightcoral">在公共场合被插入</span>`);
					break;
				case "buttslut":
					r.push(`<span class="lightcoral">正在被 sodomized</span>`);
					break;
				case "boobs":
					r.push(`<span class="lightcoral">处理${his}乳房</span>`);
					break;
				case "pregnancy":
					r.push(`<span class="lightcoral">正在被授精</span>`);
					break;
				case "dom":
				case "sadist":
					r.push(`<span class="lightcoral">在上位</span>`);
					break;
				case "masochist":
					r.push(`<span class="lightcoral">受到伤害</span>`);
					break;
				default:
					r.push(`<span class="lightcoral">进行普通性爱</span>`);
			}
			r.push(`用于任何其他用途。`);
		}

		if (slave.attrKnown === 1) {
			r.push(`${His}的服装通常迫使 ${him}变得兴奋以供使用，但当 ${he}被允许自然反应时， ${he}有`);
			if (slave.energy > 95) {
				r.push(`一种<span class="green">色情狂</span>需求`);
			} else if (slave.energy > 80) {
				r.push(`一种<span class="green">病态需求</span>`);
			} else if (slave.energy > 60) {
				r.push(`一种<span class="green">强烈需求</span>`);
			} else if (slave.energy > 40) {
				r.push(`一种<span class="yellow">健康需求</span>`);
			} else if (slave.energy > 20) {
				r.push(`一种<span class="red">微弱需求</span>`);
			} else {
				r.push(`<span class="red">无需</span>`);
			}
			r.push(`用于外部性刺激，行为`);
			if (slave.attrXX <= 15) {
				r.push(`<span class="red">厌恶</span>`);
			} else if (slave.attrXX <= 35) {
				r.push(`<span class="red">不快</span>`);
			} else if (slave.attrXX <= 65) {
				r.push(`indifferent`);
			} else if (slave.attrXX <= 85) {
				r.push(`<span class="green">急切</span>`);
			} else {
				r.push(`<span class="green">非常热情</span>`);
			}
			r.push(`当阴道贴在 ${his} 的脸部孔洞时，`);
			if (slave.attrXY <= 15) {
				r.push(`<span class="red">挣扎</span>`);
			} else if (slave.attrXY <= 35) {
				r.push(`<span class="red">未产生积极反应</span>`);
			} else if (slave.attrXY <= 65) {
				r.push(`没有明显反应`);
			} else if (slave.attrXY <= 85) {
				r.push(`<span class="green">看起来很满意</span>`);
			} else {
				r.push(`是<span class="green">非常高兴</span>`);
			}
			r.push(`当阴茎被推入时`);
			if (canDoVaginal(slave) && slave.vagina > 0 && canDoAnal(slave) && slave.anus > 0) {
				r.push(`${his} 下方两个洞中的任意一个。`);
			} else if (canDoVaginal(slave) && slave.vagina > 0) {
				r.push(`${his} front hole.`);
			} else if (canDoAnal(slave) && slave.anus > 0) {
				r.push(`${his} rear hole.`);
			} else {
				r.push(`it.`);
			}
		}
	}

	/**
	 * Builds description of the slave's behavioral flaws (arrogant, bitchy, devout, etc.).
	 * @returns {string}
	 */
	function behavioralFlaws() {
		const r = [];
		if (slave.behavioralFlaw === "arrogant") {
			if (slave.devotion < -20 && slave.trust >= -20) {
				r.push(`${He} is <span class="red">arrogant</span> and clings to ${his} dignity.`);
			} else if (slave.devotion < -20) {
				r.push(`${He} is still <span class="red">arrogant</span> at heart, but does ${his} 出于恐惧，最好把它藏起来。`);
			} else if (slave.devotion <= 20) {
				r.push(`${He} is <span class="red">arrogant</span> and seems to think slavery beneath ${him}.`);
			} else {
				r.push(`Despite being well broken, ${he} seems to retain hints of <span class="red">arrogance.</span>`);
			}
		} else if (slave.behavioralFlaw === "bitchy") {
			if (slave.devotion < -20 && slave.trust >= -20) {
				r.push(`${He} is <span class="red">bitchy</span> and insults you every chance ${he} gets.`);
			} else if (slave.devotion < -20) {
				r.push(`${He} is still <span class="red">bitchy</span> at times, but does ${his} 出于恐惧，最好保持沉默。`);
			} else if (slave.devotion <= 20) {
				r.push(`${He} is <span class="red">bitchy</span> 并且总是试图插话。`);
			} else {
				r.push(`自从 ${he} is well broken, ${he} tries to confine ${his} <span class="red">bitchy</span> 对你的其他奴隶说三道四。`);
			}
		} else if (slave.behavioralFlaw === "liberated") {
			if (slave.devotion < -20 && slave.trust >= -20) {
				r.push(`${He} strongly believes that <span class="red">slavery is wrong,</span> and resists it as best ${he} 能。`);
			} else if (slave.devotion < -20) {
				r.push(`${He} strongly believes that <span class="red">slavery is wrong,</span> 但通常出于恐惧而保持沉默。`);
			} else if (slave.devotion <= 20) {
				r.push(`${He} strongly believes that <span class="red">slavery is wrong,</span> 而且几乎不错过任何抱怨此事的机会。`);
			} else {
				r.push(`${He} strongly believes that <span class="red">slavery is wrong,</span> 但已学会将其藏在心底 ${himself}.`);
			}
		} else if (slave.behavioralFlaw === "devout") {
			r.push(`${He} is <span class="red">devoutly religious,</span>`);
			if (slave.devotion < -20 && slave.trust >= -20) {
				r.push(`and uses ${his} 将信仰视为抵抗的源泉。`);
			} else if (slave.devotion < -20) {
				r.push(`and uses ${his} faith as a place of refuge.`);
			} else if (slave.devotion <= 20) {
				r.push(`and uses ${his} faith as a private place within ${himself}.`);
			} else {
				r.push(`but has learned to keep ${his} faith private.`);
			}
		} else if (slave.behavioralFlaw === "odd") {
			r.push(`${He} behaves <span class="red">oddly,</span> 说些、做些随意的事情。`);
		} else if (slave.behavioralFlaw === "hates men") {
			r.push(`${He} <span class="red">strongly dislikes</span> being around`);
			if (slave.attrXY >= 85 && slave.energy >= 40) {
				r.push(`men; since ${he} loves the dick, ${he}'被迫忍受它们。`);
			} else if (slave.attrXY >= 65 && slave.energy >= 40) {
				r.push(`men; since ${he} likes the dick, ${he} 不情愿地忍受它们。`);
			} else {
				r.push(`men.`);
			}
		} else if (slave.behavioralFlaw === "hates women") {
			r.push(`${He} <span class="red">strongly dislikes</span> being around`);
			if (slave.attrXX >= 85 && slave.energy >= 40) {
				r.push(`women; since ${he} loves pussy, ${he}'被迫忍受它们。`);
			} else if ((slave.attrXX >= 65) && (slave.energy >= 40)) {
				r.push(`women; since ${he} likes pussy, ${he} 不情愿地忍受它们。`);
			} else {
				r.push(`女性。`);
			}
		} else if (slave.behavioralFlaw === "anorexic") {
			r.push(`${He} suffers from <span class="red">anorexia.</span>`);
		} else if (slave.behavioralFlaw === "gluttonous") {
			r.push(`${He} <span class="red">tends to overeat</span> whenever ${he} 能够以暴饮暴食来应对性奴役的折磨。`);
		}
		return r.join(" ");
	}

	/**
	 * Builds description of the slave's behavioral quirks (confident, cutting, funny, etc.).
	 * @returns {string}
	 */
	function behavioralQuirks() {
		const r = [];
		switch (slave.behavioralQuirk) {
			case "confident":
				r.push(`${He}很<span class="green">自信，</span>并相信即使身为奴隶，${he}也有有价值的东西可以奉献。`);
				break;
			case "cutting":
				r.push(`${He}常常备着妙语或<span class="green">尖刻</span>的评语，但知道何时该把话留在${himself}心里。`);
				break;
			case "funny":
				r.push(`${He} <span class="green">滑稽，</span>常常提供一点喜剧调剂。`);
				break;
			case "adores women":
				r.push(`${He} <span class="green">喜爱女人，</span>并且喜欢和她们共度时光。`);
				break;
			case "adores men":
				r.push(`${He} <span class="green">喜爱男人，</span>并且喜欢和他们共度时光。`);
				break;
			case "fitness":
				r.push(`${He}是个<span class="green">健身狂，</span>几乎会因剧烈锻炼而性奋。`);
				break;
			case "insecure":
				r.push(`${He}的<span class="green">不自信，</span>通过别人多想和${him}发生关系的程度来定义${his}的自我价值。`);
				break;
			case "sinful":
				if (!FutureSocieties.isActive('FSChattelReligionist')) {
					r.push(`${He}令人愉快地<span class="green">有罪，</span>以打破文化禁忌为真正的乐趣。`);
				} else {
					r.push(`${He}是一个虔诚的 Chattel 宗教主义者，对旧世界的信仰充满 <span class="green">sinful</span> 的攻击性。${He} 对 slutty 宗教服饰充满热情，并对故意的亵渎行为感到兴奋，比如公开使用旧世界的宗教图标作为性玩具，或在祭坛上举行 orgy。`);
				}
				break;
			case "advocate":
				r.push(`${He}是奴隶制的<span class="green">倡导者</span>，并能清楚阐述它给${him}带来了什么。`);
		}
		return r.join(" ");
	}

	/**
	 * Builds description of the slave's sexual flaws (hates oral/anal, repressed, addict, etc.).
	 * @returns {string}
	 */
	function sexualFlaws() {
		const r = [];
		switch (slave.sexualFlaw) {
			case "hates oral":
				r.push(`${He} <span class="red">hates</span> 口交，并试图避免它。`);
				break;
			case "hates anal":
				r.push(`${He} <span class="red">hates</span> 肛交，并试图避免它。`);
				break;
			case "hates penetration":
				r.push(`${He} <span class="red">hates</span> 插入，并试图回避它。`);
				break;
			case "repressed":
				r.push(`${He} is <span class="red">sexually repressed,</span> 保留着对性的根本性厌恶，源自 ${his} upbringing.`);
				break;
			case "idealistic":
				r.push(`${He} is <span class="red">sexually idealistic,</span> 保留着性应基于爱与同意的信念。`);
				break;
			case "shamefast":
				r.push(`${He} is <span class="red">shamefast,</span> 赤裸时会产生严重的焦虑。`);
				break;
			case "apathetic":
				r.push(`${He} is <span class="red">sexually apathetic,</span> 在性行为中常常陷入呆滞无反应的状态。`);
				break;
			case "crude":
				r.push(`${He} is <span class="red">sexually crude,</span> 而且不太清楚伴侣在性爱中觉得什么恶心。`);
				break;
			case "judgemental":
				r.push(`${He} is <span class="red">sexually judgemental,</span> and often denigrates ${his} sexual partners' performance.`);
				break;
			case "cum addict":
				r.push(`${He}'s a <span class="yellow">cum addict:</span> ${he} has a deep psychological addiction to`);
				if (V.PC.balls > 0) {
					r.push(`semen`);
					if (V.PC.vagina !== -1) {
						r.push(`and`);
					}
				}
				if (V.PC.vagina !== -1) {
					r.push(`pussyjuice`);
				}
				r.push(`and becomes anxious if ${he} 连续几个小时不喝任何东西。`);
				break;
			case "anal addict":
				r.push(`${He}'s an <span class="yellow">anal addict:</span> ${he} 有被操屁股的深层心理需求，并且会变得焦虑，如果 ${he} 连续几个小时没有肛交。`);
				break;
			case "attention whore":
				r.push(`${He}'s an <span class="yellow">attention whore:</span> 让观众震惊和兴奋，对……来说更重要 ${him} 而非性本身的实际快感。`);
				break;
			case "breast growth":
				r.push(`${He} has a <span class="yellow">breast growth obsession:</span> ${he}'s nearly incapable of believing that ${his} breasts are big enough.`);
				break;
			case "abusive":
				r.push(`${He}'s sexually <span class="yellow">abusive:</span> ${he} 比起别人主动献上，更喜欢强行夺取性快感 ${him}.`);
				break;
			case "malicious":
				r.push(`${He}'s sexually <span class="yellow">malicious:</span> ${he} 从他人的痛苦中获得快感。`);
				break;
			case "self hating":
				r.push(`${He}'s filled with <span class="yellow">self hatred,</span> 并且令人不安地愿意配合可能造成伤害的事情 ${him}.`);
				break;
			case "neglectful":
				r.push(`${He}'s sexually <span class="yellow">self neglectful,</span> 而且常常对获得高潮毫无兴趣 ${himself}.`);
				break;
			case "breeder":
				r.push(`${He}'s <span class="yellow">obsessed with being bred</span> 以至于把怀孕本身与任何导致怀孕的行为同等恋物化。`);
				break;
			case "animal lover":
				r.push(`${He}'s an exclusive <span class="yellow">zoophile:</span> ${he} 比起和人类发生性行为，更喜欢和动物发生性行为。`);
				break;
		}
		return r.join(" ");
	}

	/**
	 * Builds description of the slave's sexual quirk (gagfuck queen, tease, size queen, etc.).
	 * @returns {string}
	 */
	function sexualQuirk() {
		const r = [];
		switch (slave.sexualQuirk) {
			case "gagfuck queen":
				r.push(`${He}是<span class="green">深喉女王</span>：${he}能安全地承受粗暴的深喉口交。`);
				break;
			case "painal queen":
				r.push(`${He}是个<span class="green">疼痛女王：</span> ${he}确切地知道${he}能承受多少而不受伤。`);
				break;
			case "strugglefuck queen":
				r.push(`${He}是个<span class="green">挣扎女王：</span> ${he}能准确判断${his}伴侣们想要多少抵抗。`);
				break;
			case "tease":
				r.push(`${He}是个<span class="green">爱撩拨的人，</span>常常会稍微露一下${himself}，然后脸红。`);
				break;
			case "romantic":
				r.push(`${He}是个<span class="green">浪漫的人，</span>并一直从性爱的亲密中感受到纯真的快乐。`);
				break;
			case "perverted":
				r.push(`${He}的<span class="green">变态，</span>，并且享受打破性界限。`);
				break;
			case "caring":
				r.push(`${He}很<span class="green">体贴，</span>并且比起自己${himself}获得高潮，更享受让伴侣愉悦。`);
				break;
			case "unflinching":
				r.push(`${He}<span class="green">毫不退缩</span>，愿意做任何事，即使以性奴的标准来看也是如此。`);
				break;
			case "size queen":
				r.push(`${He} 的 <span class="green"> 是个尺寸女王；</span> 偏好大阴茎几乎成了 ${his} 的标志。`);
		}
		return r.join(" ");
	}

	/**
	 * Builds description of the slave's known fetish (submissive, cumslut, etc.).
	 * @returns {string}
	 */
	function fetish() {
		const r = [];
		if (slave.fetishKnown === 1) {
			switch (slave.fetish) {
				case "submissive":
					if (slave.sexualFlaw === "apathetic") {
						r.push(`This sexual apathy plays into ${his} preference for <span class="lightcoral">submission.</span>`);
					} else if (slave.behavioralFlaw === "arrogant") {
						r.push(`${His} 傲慢其实只是一层薄薄的保护壳，用来保护 ${his} true need to <span class="lightcoral">submit.</span>`);
					} else if (slave.fetishStrength > 95) {
						r.push(`${He}'s an extreme <span class="lightcoral">submissive,</span> 并且热衷于奴隶身份带来的约束。`);
					} else if (slave.fetishStrength > 60) {
						r.push(`${He}'s a confirmed <span class="lightcoral">submissive,</span> 并且享受奴隶身份的约束。`);
					} else {
						r.push(`${He} has <span class="lightcoral">submissive</span> 的倾向，并且喜欢奴隶制的严苛约束。`);
					}
					break;
				case "cumslut":
					if (slave.sexualFlaw === "hates oral") {
						r.push(`${He}'s torn between ${his} <span class="lightcoral">love of semen</span> and ${his} dislike of having cocks in ${his} 嘴。`);
					} else if (slave.fetishStrength > 95) {
						r.push(`${He}'s a <span class="lightcoral">cumslut,</span> 并且喜欢口交和接受颜射。`);
					} else if (slave.fetishStrength > 60) {
						r.push(`${He} <span class="lightcoral">prefers giving oral,</span> 并且喜欢吸吮阴茎和接受颜射。`);
					} else {
						r.push(`${He} has an <span class="lightcoral">oral fixation,</span> 并且喜欢为主人口交和接受颜射。`);
					}
					break;
				case "humiliation":
					if (slave.behavioralFlaw === "bitchy") {
						r.push(`${His} 泼辣其实只是一种……的表现 ${his} deep need to be <span class="lightcoral">humiliated</span> ${himself}.`);
					} else if (slave.sexualFlaw === "shamefast") {
						r.push(`${His} 羞耻感是真实的，并且带着真正的自我厌恶， ${he} <span class="lightcoral">gets off on humiliation.</span>`);
					} else if (slave.fetishStrength > 95) {
						r.push(`${He}'s a slut for <span class="lightcoral">humiliation,</span> 而且因被别人看到而兴奋 ${his} enslavement.`);
					} else if (slave.fetishStrength > 60) {
						r.push(`${He} enjoys <span class="lightcoral">humiliating</span> sex.`);
					} else {
						r.push(`${He} likes <span class="lightcoral">embarrassing</span> sex.`);
					}
					break;
				case "buttslut":
					if (slave.sexualFlaw === "hates anal") {
						r.push(`${His} hatred is just pretense to cover ${his} shame about how much ${he} really loves getting <span class="lightcoral">fucked in the butt.</span>`);
					} else if (slave.fetishStrength > 95) {
						r.push(`${He}'s a <span class="lightcoral">buttslut,</span> 乐于让任何人把任何东西塞进去 ${his} 臀部。`);
					} else if (slave.fetishStrength > 60) {
						r.push(`${He} <span class="lightcoral">prefers anal.</span>`);
					} else {
						r.push(`${He} has an <span class="lightcoral">anal fixation.</span>`);
					}
					break;
				case "boobs":
					if (slave.fetishStrength > 95) {
						r.push(`${He} <span class="lightcoral">prefers mammary intercourse</span> 对任何其他类型的性行为，并且很容易因乳头刺激而达到高潮。`);
					} else if (slave.fetishStrength > 60) {
						r.push(`${He} enjoys <span class="lightcoral">breast play,</span> 并且会因乳头刺激而迅速被唤起。`);
					} else {
						r.push(`${He} <span class="lightcoral">really likes boobs,</span> ${hers} and others.`);
					}
					break;
				case "pregnancy":
					if (slave.fetishStrength > 95) {
						r.push(`${He} has a <span class="lightcoral">pregnancy fetish,</span> 并且觉得任何与生育相关的事物都很性感。`);
					} else if (slave.fetishStrength > 60) {
						if ((canDoVaginal(slave) && slave.vagina > 0) || (slave.mpreg && canGetPregnant(slave, true, true))) {
							r.push(`${He} has an <span class="lightcoral">impregnation fantasy,</span> and enjoys bareback sex.`);
						} else {
							r.push(`${He} has an <span class="lightcoral">impregnation fantasy,</span> 并且一想到怀孕后身体变重就兴奋不已。`);
						}
					} else {
						r.push(`${He} has a recurring <span class="lightcoral">impregnation fantasy.</span>`);
					}
					break;
				case "dom":
					if (slave.sexualFlaw === "apathetic") {
						r.push(`${He} is at war with ${himself}, since ${his} 性爱中习惯性的冷漠几乎掩盖不住想要 <span class="lightcoral">dominate.</span>`);
					} else if (slave.fetishStrength > 95) {
						r.push(`${He} is a <span class="lightcoral">complete dom;</span> 与其他奴隶在一起时，这表现为强烈偏好做主动方，而与 ${his} betters ${he}'s 是个近乎好胜的情人。`);
					} else if (slave.fetishStrength > 60) {
						r.push(`${He} 喜欢在性爱中扮演主动、强势的角色; 对其他奴隶而言，这表现为 <span class="lightcoral">dominance,</span> and with ${his} betters ${he}'s a very energetic lover.`);
					} else {
						r.push(`${He} prefers to take a <span class="lightcoral">dominant</span> sexual role.`);
					}
					break;
				case "sadist":
					if (slave.fetishStrength > 95) {
						r.push(`${He} is an <span class="lightcoral">aggressive sadist;</span> ${he}'s 不断谋划着控制、虐待和伤害其他奴隶。`);
					} else if (slave.fetishStrength > 60) {
						r.push(`${He} has <span class="lightcoral">sadistic tendencies;</span> ${he} 喜欢看着其他奴隶痛苦，但真正热爱的是制造痛苦 ${himself}.`);
					} else {
						r.push(`${He} gets off on <span class="lightcoral">the suffering of others;</span> ${he} 喜欢看着其他奴隶痛苦。`);
					}
					break;
				case "masochist":
					if (slave.fetishStrength > 95) {
						r.push(`${He} is a <span class="lightcoral">pain slut.</span>`);
					} else if (slave.fetishStrength > 60) {
						r.push(`${He} <span class="lightcoral">gets off on pain,</span> showing strong masochistic tendencies.`);
					} else {
						r.push(`${He} <span class="lightcoral">doesn't mind pain,</span> 并表现出一些受虐倾向。`);
					}
					break;
				case Fetish.BESTIALITY:
					if (slave.fetishStrength > 95) {
						r.push(`${He} has a <span class="lightcoral">bestiality fetish,</span> 并且比起人类的阴茎更喜欢动物的。`);
					} else if (slave.fetishStrength > 60) {
						r.push(`${He} <span class="lightcoral">光是想到和动物性交就会兴奋。</span>`);
					} else {
						r.push(`${He} has a <span class="lightcoral">bestiality fetish,</span> and enjoys fucking animals.`);
					}
					break;
				default:
					r.push(`${His} sexual tastes are <span class="pink">quite normal.</span>`);
					break;
			}
		} else {
			r.push(`${His} 癖好（如果有的话）你并不知晓。`);
		}
		return r.join(" ");
	}

	/**
	 * Builds description of the slave's sex drive and attraction (nymphomaniac, frigid, orientation).
	 * @returns {string}
	 */
	function attraction() {
		const r = [];
		if (slave.attrKnown === 1) {
			if (slave.energy > 95) {
				r.push(`${He} 是个 <span class="green">色情狂。</span>`);
			} else if (slave.energy > 80) {
				r.push(`${He} 是个 <span class="green">性瘾者。</span>`);
			} else if (slave.energy > 60) {
				r.push(`${He} 有<span class="green">强烈的性欲。</span>`);
			} else if (slave.energy > 40) {
				r.push(`${He} <span class="yellow">性欲健康。</span>`);
			} else if (slave.energy > 20) {
				r.push(`${He} <span class="red">性欲较弱。</span>`);
			} else {
				r.push(`${He}的<span class="red">性冷淡，</span>，对性几乎没什么兴趣。`);
			}
			if (slave.attrXY <= 5) {
				if (slave.attrXX <= 5) {
					r.push(`${He} <span class="red">觉得男人和女人的私密部位都很恶心，</span>真是件不幸的事！`);
				} else {
					r.push(`${He}<span class="red">觉得男人在性方面令人恶心，</span>`);
					if (slave.attrXX <= 15) {
						r.push(`而<span class="red">在和女人打交道方面也几乎同样吃力。</span>`);
					} else if (slave.attrXX <= 35) {
						r.push(`并且<span class="red">对女人不太热衷。</span>`);
					} else if (slave.attrXX <= 65) {
						r.push(`而且${he}对女人毫无兴趣。`);
					} else if (slave.attrXX <= 85) {
						r.push(`但 <span class="green"> 受女性吸引。</span>`);
					} else if (slave.attrXX <= 95) {
						r.push(`<span class="green">强烈偏好女性。</span>`);
					} else {
						r.push(`但 <span class="green"> 对女性充满热情。</span>`);
					}
				}
			} else if (slave.attrXY <= 15) {
				r.push(`${He} <span class="red">认为男人的身体令人倒胃口，</span>`);
				if (slave.attrXX <= 5) {
					r.push(`并且<span class="red">实际上对女人的感到恶心。</span>`);
				} else if (slave.attrXX <= 15) {
					r.push(`而<span class="red">对女人的感觉也一样。</span>`);
				} else if (slave.attrXX <= 35) {
					r.push(`并且<span class="red">对女人不太热衷。</span>`);
				} else if (slave.attrXX <= 65) {
					r.push(`而且${he}对女人毫无兴趣。`);
				} else if (slave.attrXX <= 85) {
					r.push(`但 <span class="green"> 受女性吸引。</span>`);
				} else if (slave.attrXX <= 95) {
					r.push(`<span class="green">强烈偏好女性。</span>`);
				} else {
					r.push(`但 <span class="green"> 对女性充满热情。</span>`);
				}
			} else if (slave.attrXY <= 35) {
				r.push(`${He}<span class="red">觉得大多数男人没有吸引力，</span>`);
				if (slave.attrXX <= 5) {
					r.push(`而且<span class="red">对与女人亲密的想法感到厌恶。</span>`);
				} else if (slave.attrXX <= 15) {
					r.push(`并且<span class="red">对女人毫无兴趣。</span>`);
				} else if (slave.attrXX <= 35) {
					r.push(`并且<span class="red">对女人不太热衷。</span>`);
				} else if (slave.attrXX <= 65) {
					r.push(`而且${he}对女人毫无兴趣。`);
				} else if (slave.attrXX <= 85) {
					r.push(`但 <span class="green"> 受女性吸引。</span>`);
				} else if (slave.attrXX <= 95) {
					r.push(`<span class="green">强烈偏好女性。</span>`);
				} else {
					r.push(`但 <span class="green"> 对女性充满热情。</span>`);
				}
			} else if (slave.attrXY <= 65) {
				r.push(`${He}对与男人发生性关系漠不关心，`);
				if (slave.attrXX <= 5) {
					r.push(`但 <span class="red">厌恶与女人亲密的想法。</span>`);
				} else if (slave.attrXX <= 15) {
					r.push(`但<span class="red">对女性提不起性致。</span>`);
				} else if (slave.attrXX <= 35) {
					r.push(`但<span class="red">实际上对女性并不热衷。</span>`);
				} else if (slave.attrXX <= 65) {
					r.push(`并且对女人也抱有同样的看法。`);
				} else if (slave.attrXX <= 85) {
					r.push(`但 <span class="green"> 受女性吸引。</span>`);
				} else if (slave.attrXX <= 95) {
					r.push(`<span class="green">强烈偏好女性。</span>`);
				} else {
					r.push(`但 <span class="green"> 对女性充满热情。</span>`);
				}
			} else if (slave.attrXY <= 85) {
				r.push(`${He} <span class="green">觉得男人有吸引力，</span>`);
				if (slave.attrXX <= 5) {
					r.push(`但 <span class="red">厌恶与女人亲密的想法。</span>`);
				} else if (slave.attrXX <= 15) {
					r.push(`但<span class="red">对女性提不起性致。</span>`);
				} else if (slave.attrXX <= 35) {
					r.push(`但 <span class="red"> 对女性不太热情。</span>`);
				} else if (slave.attrXX <= 65) {
					r.push(`但对女性漠不关心。`);
				} else if (slave.attrXX <= 85) {
					r.push(`而且<span class="green">也喜欢女人。</span>`);
				} else if (slave.attrXX <= 95) {
					r.push(`但 <span class="green"> 更喜欢女性。</span>`);
				} else {
					r.push(`但确实<span class="green">对女性充满热情。</span>`);
				}
			} else if (slave.attrXY <= 95) {
				r.push(`${He} <span class="green">大多数男性都会激起欲望，</span>`);
				if (slave.attrXX <= 5) {
					r.push(`但 <span class="red">厌恶与女人亲密的想法。</span>`);
				} else if (slave.attrXX <= 15) {
					r.push(`但<span class="red">对女性提不起性致。</span>`);
				} else if (slave.attrXX <= 35) {
					r.push(`但 <span class="red"> 对女性不太热情。</span>`);
				} else if (slave.attrXX <= 65) {
					r.push(`但对女性漠不关心。`);
				} else if (slave.attrXX <= 85) {
					r.push(`而且<span class="green">也喜欢女人。</span>`);
				} else if (slave.attrXX <= 95) {
					r.push(`而<span class="green">觉得大多数女人都很火辣，</span>也是。`);
				} else {
					r.push(`但对女性最为<span class="green">热情。</span>`);
				}
			} else {
				if (slave.attrXX > 95) {
					r.push(`${He} 的 <span class="green">泛性恋,</span>，并且对几乎所有人都怀有强烈的爱慕。`);
				} else {
					r.push(`${He} 的 <span class="green">对男人充满热情，</span>`);
					if (slave.attrXX <= 5) {
						r.push(`但 <span class="red">厌恶与女人亲密的想法。</span>`);
					} else if (slave.attrXX <= 15) {
						r.push(`但<span class="red">对女性提不起性致。</span>`);
					} else if (slave.attrXX <= 35) {
						r.push(`但 <span class="red"> 对女性不太热情。</span>`);
					} else if (slave.attrXX <= 65) {
						r.push(`但对女性漠不关心。`);
					} else if (slave.attrXX <= 85) {
						r.push(`但 <span class="green"> 也喜欢女性，</span> 也是。`);
					} else {
						r.push(`但<span class="green">也觉得大多数女人都很性感，</span>也是。`);
					}
				}
			}
		} else {
			r.push(`你不太了解 ${his} 的性取向。`);
		}
		return r.join(" ");
	}

	return r.join(" ");
};
