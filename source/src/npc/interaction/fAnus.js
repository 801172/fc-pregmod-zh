/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fAnus = function(slave) {
	const frag = new DocumentFragment();

	const {
		He, His,
		he, his, him, himself, girl
	} = getPronouns(slave);

	seX(slave, "anal", V.PC, "penetrative");

	const text = new SpacedTextAccumulator(frag);

	text.push(
		setup(),
		consummation(),
		belly(),
		anusTat(),
	);

	if (random(1, 100) > (100 + slave.devotion)) {
		text.push(slaveGainsFlaw());
	} else if (random(1, 100) > (110 - slave.devotion)) {
		text.push(slaveGainsQuirk());
	}

	if (V.postSexCleanUp) {
		text.push(cleanup());
	}

	text.toParagraph();

	return frag;

	function setup() {
		const text = [];

		text.push(`你把${him}叫过来，以便你能`);

		if (slave.anus > 3) {
			text.push(`操 ${his} 张开的肛门。`);
		} else if (slave.anus === 3) {
			text.push(`操 ${his} 松弛的肛门。`);
		} else if (slave.anus === 2) {
			text.push(`使用${his}淫荡的屁眼。`);
		} else if (slave.anus === 1) {
			text.push(`使用${his}紧致的臀部。`);
		} else {
			text.push(`夺取 ${his} 的处女肛门。`);
		}

		if (slave.fetish === "buttslut" && slave.devotion >= -20) {
			text.push(`${He} 一想到 ${his} 最喜欢的活动就欣喜不已。`);
		} else if (slave.fetish === "buttslut") {
			text.push(`${He} 一想到 ${his} 最喜欢的活动就精神一振，但想到要和你一起度过，${his} 的心情立刻变坏了。`);
		}

		if (slave.anusTat === "tribal patterns") {
			text.push(`${His}漂白过的屁眼终究是一道诱人的风景。`);
		} else if (slave.anusTat === "scenes") {
			text.push(`${His}的肛门纹着纹身，毕竟邀请着肛交。`);
		} else if (slave.anusTat === "degradation") {
			text.push(`${his} 的肛门上的纹身清楚地表明 ${he} 是个肛交荡妇。`);
		}

		if (slave.heels === 1) {
			if (shoeHeelCategory(slave) > 0) {
				text.push(`当${he}从你的桌旁走过时，${his}的高跟鞋和经过手术改造的双腿形成了一种步态，让${his}的臀部显得格外诱人。`);
			} else {
				text.push(`当 ${he} 沿着……爬行`);
				if (hasAllLimbs(slave)) {
					text.push(`all fours,`);
				} else {
					text.push(`the ground,`);
				}
				text.push(`${his} 肛门很容易获得。`);
			}
		}

		if (slave.piercing.anus.weight > 1) {
			text.push(`环绕着${his}肛门的环形穿刺环在你 sodomize ${him} 时应该会非常愉悦地按摩你。`);
		} else if (slave.piercing.anus.weight === 1) {
			text.push(`${His}的会阴穿孔上有一个大环，当你整根没入${his}的屁股时应该能感觉到它。`);
		}

		if (slave.anusTat !== 0 && slave.anusTat === "bleached") {
			text.push(`${His} 肛门白得诱人，`);
			if (slave.vagina > -1) {
				text.push(`这很合适：与其说 ${he} 有一个可供操弄的洞和一个屁股，不如说 ${he} 有两个可供操弄的洞。`);
			} else {
				text.push(`让 ${his} 唯一可被插入的孔看起来自然美观。`);
			}
		}

		return text.join(' ');
	}

	function consummation() {
		const text = [];


		if (slave.anus === 0) {
			if (slave.devotion > 20) {
				text.push(`${He}在没有评论的情况下接受你的命令，并呈上${his}的处女肛门以供破处。你`);
				if (V.PC.dick === 0) {
					text.push(`don a strap-on and`);
				}
				text.push(`温柔地 sodomize ${him}。你温柔地进入${his}的屁股，并缓慢地加速向${his}的屁股插入。由于${he}已经被彻底驯服，这种与${his}${getWrittenTitle(slave)}<span class="devotion inc">的新联系增加了${his}对你的忠诚。</span> <span class="virginity loss">${His}紧致的小屁股已经被驯服了。</span> ${He}期待再次被你肛交。${his}`);
				slave.devotion += 4;
			} else if (slave.devotion >= -20) {
				text.push(`${He}显然对让鸡巴插进${his}屁股这件事很不高兴。${He}还是服从了命令，躺在那里一边畏缩一边呻吟，而你`);
				if (V.PC.dick === 0) {
					text.push(`don a strap-on and`);
				}
				text.push(`fuck ${his} 臀部。 你轻轻滑入 ${his} 的肛门，缓慢地加速插入 ${his} 的屁股。然而 ${he} 仍然因疼痛而尖叫。<span class="virginity loss">${His} 紧紧的小屁股已经被破开了，</span> 以及 ${he} <span class="trust dec"> 害怕进一步的肛门疼痛。</span>`);
				slave.trust -= 5;
			} else {
				text.push(`${He}对被插屁股的想法感到震惊${(V.PC.dick === 0) ? ` 当你戴上假阳具时，她恐惧地哭喊` : ``}。但 ${He} 还是照做了，对着靠垫抽泣`);
				if (hasAnyArms(slave)) {
					text.push(`一边抱着 ${his} ${hasBothArms(slave) ? `arms` : `arm`} behind ${him}`);
				}
				text.push(text.pop() + `.`);
				text.push(`你强迫自己进入${his}的屁股，并继续将你的阴茎插入${his}的肛门。${He}一边痛苦地哭泣一边厌恶地尖叫，而你继续往${his}的后部插入。痛苦的肛交使<span class="devotion dec">对你的忠诚度${his}下降了。</span> <span class="virginity loss">${His}那紧致的小屁股已经被彻底摧垮了，</span>并且${he}现在<span class="trust dec">对进一步的肛门疼痛感到极度恐惧。</span>`);
				slave.devotion -= 10;
				slave.trust -= 10;
			}
			slave.anus++;
		} else if (slave.fetish === Fetish.MINDBROKEN) {
			if (hasAnyArms(slave)) {
				text.push(`你指示${him}展示${his}的肛门。${He}呆板地`);
				if (hasBothLegs(slave)) {
					text.push(`kneels`);
				} else {
					text.push(`bends over`);
				}
				text.push(`并掰开 ${his} 的臀部${V.PC.dick === 0 ? ` as you don a strap-on` : ``}. You spit on ${his} hole and ram`);
			} else {
				text.push(`与一个破碎的心灵交谈是毫无意义的，所以你只是将 ${him} 放在沙发上，用一只手张开 ${his} 的臀部，朝 ${his} 的洞口吐口水，然后猛插`);
			}
			if (V.PC.dick === 0) {
				text.push(`it`);
			} else {
				text.push(`your cock`);
			}
			text.push(`up ${his}`);
			if (V.seeRace === 1) {
				text.push(slave.race);
			}
			text.push(`臀部。你肛交 ${him} 时，${His} 的屁眼痉挛着，`);
			if (V.PC.dick === 0) {
				text.push(`an amusing sight.`);
			} else {
				text.push(`把你的阴茎夹得很舒服。`);
			}
			if (slave.dick !== 0 && canAchieveErection(slave)) {
				if (slave.chastityPenis === 1) {
					text.push(`自动反应会让${him}勃起，而${his}的贞操带让这种感觉变得如此不舒服，以至于${he}痉挛。这个循环会不断重复，每次${his}的直肠都会不自觉地收缩。`);
				} else if (slave.prostate !== 0) {
					text.push(`尽管有${his}的精神缺陷，前列腺刺激仍然让${him}勃起了`);
				} else {
					text.push(`没有前列腺，几乎没有刺激能引发无意识反应，而且${his}的阴茎会保持软弱。`);
				}
			} else if (slave.chastityPenis === 1) {
				text.push(`${His} 的阴茎贞操锁将 ${his} 的无用阴茎隐藏起来，而你使用 ${his} 的肛门像一个阴道。`);
			} else if (slave.dick !== 0) {
				text.push(`${His}的鸡巴在整个过程中完全软垂。`);
			}
		} else if (slave.devotion < -20) {
			if (!isAmputee(slave)) {
				text.push(`你指示${him}展示${his}的肛门${V.PC.dick === 0 ? ` as you don a strap-on` : ``}。${he} 惊恐万分，想往后退，但你抓住 ${him}，把 ${him} 扔到你桌子旁的沙发上。${He} 试图`);
				if (hasAnyArms(slave)) {
					text.push(`shield ${his} asshole,`);
				} else {
					text.push(`back away,`);
				}
				text.push(`but you pin`);
				if (hasAnyArms(slave)) {
					text.push(`${his} ${hasBothArms(slave) ? "hands" : "hand"}用一只手在${him}身后，`);
				} else {
					text.push(`${him} down,`);
				}
				text.push(`吐在${his}的穴口上，然后猛插你的`);
				if (V.PC.dick === 0) {
					text.push(`fake dick`);
				} else {
					text.push(`cock`);
				}
				text.push(`用另一只手沿${his}的屁股向上`);
			} else {
				text.push(`你告诉${him}该肛交了。${He}惊恐万分，但作为截肢者对此无能为力。你朝${his}的穴口吐了口唾沫，然后把你那`);
				if (V.PC.dick === 0) {
					text.push(`fake dick`);
				} else {
					text.push(`cock`);
				}
				text.push(`up ${his}`);
				if (V.seeRace === 1) {
					text.push(slave.race);
				}
				text.push(`臀部。`);
			}
			text.push(`${His} 的屁眼在你肛奸${him}时痉挛，`);
			if (V.PC.dick === 0) {
				text.push(`an amusing sight.`);
			} else {
				text.push(`把你的阴茎夹得很舒服。`);
			}
			if (slave.dick !== 0 && canAchieveErection(slave)) {
				if (slave.prostate === 0) {
					text.push(`${He} 没有前列腺，这让 ${him} 无法从中获得真正的快感。${His} 的阴茎依旧坚硬不起来，因为你正在强暴 ${him}。`);
				} else if (slave.chastityPenis === 1) {
					text.push(`尽管${his}不愿意被肛交，但前列腺刺激开始让${him}勃起，而${his}的阴茎贞洁装置让这种感觉变得非常不舒服。${He}因疼痛而挣扎，${his}的肛门则愉快地痉挛着。`);
				} else {
					text.push(`尽管${his}不愿意被肛交，但前列腺刺激让${him}勃起。${He}对${he}在被肛交时会硬起来感到羞辱。`);
				}
			} else if (slave.chastityPenis === 1) {
				text.push(`${His} 的阴茎贞操锁将 ${his} 的母狗阴茎隐藏起来，而你使用 ${his} 的肛门像一个阴道。`);
			} else if (slave.dick !== 0) {
				text.push(`${His}的疲软阴茎被压在沙发背上，你强奸了${him}。`);
			}
		} else if (slave.devotion <= 20 && slave.vagina < 0) {
			if (!isAmputee(slave)) {
				text.push(`你指示${him}展示${his}的肛门${V.PC.dick === 0 ? ` as you don a strap-on` : ``}。${He}知道伪娘奴隶会用屁股承受，便带着${his}躺在你书桌旁的沙发上`);
				if (!hasAnyLegs(slave)) {
					text.push(`hips`);
				} else {
					text.push(hasBothLegs(slave) ? `legs` : `leg`);
				}
				text.push(`在空中，分开${his}的臀部`);
				if (!hasAnyArms(slave)) {
					text.push(`as best ${he} 能。`);
				} else {
					text.push(`带有 ${his} ${hasBothArms(slave) ? `hands` : `hand`}.`);
				}
			} else {
				text.push(`你告诉${him}该肛交了。${He}有些犹豫，但作为截肢者对此无能为力。`);
			}
			text.push(`你花时间去和${his}发生性关系`);
			if (V.seeRace === 1) {
				text.push(slave.race);
			}
			text.push(`肛门好一阵子`);
			if (slave.chastityPenis !== 1) {
				if (slave.dick !== 0) {
					text.push(`于是${his}疲软的阴茎晃来晃去`);
				} else if (slave.balls !== 0) {
					text.push(`当${his}勃起的阴茎在空中摇摆时`);
				}
			}
			text.push(text.pop() + `.`);
			text.push(`这给了你足够的时间抚摸${him}，直到${he}尽管对肛交感到${his}不适，还是被撩起了性欲。${He}没有高潮，但${he}正逐渐习惯把${his}肛门当作性器官。`);
		} else if (slave.devotion < 10) {
			if (!isAmputee(slave)) {
				text.push(`你指示 ${him} 展示 ${his}`);
				if (V.seeRace === 1) {
					text.push(slave.race);
				}
				text.push(`肛门${V.PC.dick === 0 ? ` as you don a strap-on` : ``}。${He}犹豫了一下，但最终还是带着${his}躺在了你书桌旁的沙发上`);
				if (!hasAnyLegs(slave)) {
					text.push(`hips`);
				} else {
					text.push(hasBothLegs(slave) ? `legs` : `leg`);
				}
				text.push(`在空中，分开${his}的臀部`);
				if (!hasAnyArms(slave)) {
					text.push(`as best ${he} 能。`);
				} else {
					text.push(`带有 ${his} ${hasBothArms(slave) ? `hands` : `hand`}.`);
				}
			} else {
				text.push(`你告诉${him}该肛交了。${He}有些犹豫，但作为截肢者对此无能为力。`);
			}
			text.push(`你花时间好好地与${his}的肛门交合了一段时间。`);
			if (slave.anus === 1) {
				text.push(`${His} 的臀部非常紧，以至于 ${he} 因肛门疼痛而皱眉。`);
			} else if (slave.anus === 2) {
				text.push(`${His} 经验丰富的臀部承受你的`);
				if (V.PC.dick === 0) {
					text.push(`fake dick`);
				} else {
					text.push(`cock`);
				}
				text.push(`without trouble`);
			} else {
				text.push(`${His}的臀穴松得你可以随心所欲地猛干`);
			}
			if (slave.dick !== 0 && !canAchieveErection(slave)) {
				text.push(`而${his}疲软的鸡巴晃来晃去。`);
			} else if (slave.dick !== 0 && canAchieveErection(slave)) {
				text.push(`当${his}勃起的阴茎在空中摇摆时`);
			} else if (slave.vagina === -1) {
				text.push(`作为 ${his} 唯一的排污口，它尽职尽责。`);
			} else {
				text.push(`作为 ${his} 阴蒂的替代品。`);
			}
			text.push(`${He} 尽管 ${his} 对肛交感到不适，但仍感到兴奋，尽管 ${he} 没有高潮。`);
		} else {
			if (hasAnyLegs(slave)) {
				text.push(`${He} 跪在沙发上`);
			} else {
				text.push(`你把${him}放在沙发上`);
			}
			text.push(`with ${his}`);
			if (V.seeRace === 1) {
				text.push(slave.race);
			}
			text.push(`臀部朝向你，背部强烈地弓起以将 ${his} 的直肠角度调整得更舒适，以便进行肛交。`);
			if (hasAnyArms(slave) && slave.prostate > 1 && slave.dick > 3) {
				if (V.PC.dick === 0) {
					text.push(`当你戴上穿戴式假阳具时，${he}`);
				} else {
					text.push(`${He}`);
				}
				text.push(`把${his}淌着口水的阴茎向下绕向${his}屁股，并挤压它，挤出大量${his}前液来润滑${his}自己的肛门。`);
			} else {
				if (V.PC.dick === 0) {
					text.push(`你穿上 strapon，让一些唾液落在它的头部`);
				} else {
					text.push(`你让一些唾液落在你的阴茎头上`);
				}
				text.push(`before penetrating ${him}.`);
			}
			text.push(`你花时间好好地与${his}的肛门交合了一段时间。`);
			if (slave.anus === 1) {
				text.push(`${His}的屁股太紧了，${he}得专心放松才能容下你。`);
			} else if (slave.anus === 2) {
				text.push(`${His} 经验丰富的臀部感觉极佳。`);
			} else {
				text.push(`${His}的臀穴松得你可以随心所欲地猛干。`);
			}
			text.push(`${He} rubs ${his}`);
			if (!hasAnyArms(slave)) {
				text.push(`身体尽可能贴向你，${he} 能贴多紧就贴多紧，`);
			} else if (canAchieveErection(slave) && !slave.chastityPenis) {
				text.push(`hard-on,`);
			} else if (slave.dick !== 0 && !slave.chastityPenis) {
				text.push(`soft dick,`);
			} else if (slave.chastityVagina || slave.clit === 0) {
				text.push(`nipples,`);
			} else if (slave.clit > 2) {
				text.push(`huge, stiff clit,`);
			} else {
				text.push(`clit,`);
			}
			text.push(`并让 ${himself} 在你之前达到高潮。`);
			if (V.PC.dick === 0) {
				text.push(`看到${him}喘息着，通过肛门高潮剧烈地摇晃着${his}，你自己也达到了高潮，你用足够的力量将自己顶向 strapon 背带，给奴隶那已经敏感的孔洞来了最后一次残酷的拉伸。`);
			} else {
				text.push(`${His}的高潮肛门痉挛挤压着你的阴茎，你射精到${his}的肛门里。`);
			}
		}


		return text.join(' ');
	}

	function belly() {
		if (slave.bellyPreg >= 1500) {
			return `这个可怜奴隶怀孕的肚子在你 sodomize ${him}时给${him}带来了一些不适。`;
		} else if (slave.bellyImplant >= 1500) {
			return `可怜的 ${girl} 被填充的腹部植入物在你 sodomize ${him} 时造成 ${him} 一些不适。`;
		} else if (slave.bellyFluid >= 1500) {
			return `穷人 ${girl} 肿胀的肚子在你 sodomize ${him} 时给 ${him} 带来一些不适，尽管那粗暴的摇晃所引发的淫秽动作确实令人目不暇接。`;
		}

		return ``;
	}

	function anusTat() {
		if (slave.anusTat === "scenes" && slave.anus === 1) {
			return `当你 fucks ${his} 的屁股时，围绕着 ${his} 的屁股的装饰图案被拉开了。当你抽出来时，${his} 的短暂张开很快又闭合了图案。`;
		} else if (slave.anusTat === "scenes") {
			return `当你fuck了${his}的屁股后，围绕${his}臀部的装饰图案被拉开了。当你抽出来时，${his}的豁口让图案变得扭曲了。`;
		} else if (slave.anusTat === "degradation") {
			return `当你fuck了${his}的屁股后，围绕着${his}的屁股的粗俗语言被拉伸和扭曲了。`;
		}

		return ``;
	}

	function slaveGainsFlaw() {
		if (slave.fetish !== "buttslut" && slave.energy <= 95 && slave.sexualFlaw !== "hates anal") {
			slave.sexualFlaw = "hates anal";

			return `被肛交的经历让${him}对肛交产生了<span class="flaw gain">的憎恨。</span>`;
		}

		return ``;
	}

	function slaveGainsQuirk() {
		if (slave.fetish === Fetish.NONE && slave.sexualFlaw !== "hates anal") {
			slave.fetish = "buttslut";
			slave.fetishKnown = 1;

			return `高潮来自于在${his}的屁股<span class="fetish gain">中感受到你的阴茎的快感，它对肛交充满着${him}的渴望。</span>`;
		}

		return ``;
	}

	function cleanup() {
		const text = [];

		if (V.PC.dick !== 0) {
			if (slave.cervixImplant === 2 || slave.cervixImplant === 3) {
				cervixPumpFillsImplant(slave, random(10, 20));
			}

			if (slave.anus > 3) {
				text.push(`你的精液从 ${his} 张开的洞中流出来。`);
			} else if (slave.anus > 2) {
				text.push(`精液从${his}张开的屁股眼流出来。`);
			} else if (slave.anus === 2) {
				text.push(`精液从${his}新扩张的肛门中滴落出来。`);
			} else if (slave.anus === 1) {
				text.push(`${His} 依然紧致的屁股把您的精液留在 ${him} 体内。`);
			}

			tryKnockMeUp(slave, 5, 1, V.PC);

			if (V.postSexCleanUp > 0) {
				if (canMove(slave)) {
					let anus;
					if (slave.anus < 2) {
						anus = "tight butt";
					} else if (slave.anus < 3) {
						anus = "used butthole";
					} else if (slave.anus < 4) {
						anus = "gaping butthole";
					} else {
						anus = "anal gape";
					}
					switch (slave.assignment) {
						case "work in the brothel":
							text.push(`${He} 去洗 ${his} ${anus}，这样 ${his} 下一位顾客就能产生这是今天第一次使用它的错觉。`);
							break;
						case "serve in the club":
							text.push(`${He} 去洗澡并用香料精心熏香 ${his} ${anus} 以便取悦最尊贵的市民。`);
							break;
						case "work in the dairy":
							text.push(`${He} 去仔细清洗 ${his} ${anus} 以避免弄脏这干净的乳制品。`);
							break;
						case "work as a farmhand":
							text.push(`${He} 去清洗 ${his} ${anus} 以避免污染 ${V.farmyardName} 的食物。`);
							break;
						case "work as a servant":
							text.push(`${He} 急忙去洗 ${his} ${anus}，迫不及待想回到 ${his} 做许多家务。`);
							break;
						case "work as a nanny":
							text.push(`${He} 去洗 ${his} ${anus}，然后匆忙赶去继续照顾 ${V.nurseryName} 中的孩子。`);
							break;
						case "whore":
							text.push(`${He} 使用灌肠器清洁 ${his} ${anus}，然后返回提供出售服务。`);
							break;
						case "serve the public":
							text.push(`${He} 使用灌肠器清洁 ${his} ${anus}，然后返回提供免费服务。`);
							break;
						case "be a servant":
							text.push(`${He} 使用灌肠器清理 ${his} 的 ${anus}，因为当 ${his} 使用 ${his} 的后门时，${his} 的家务并没有自己完成。`);
							break;
						case "rest":
							text.push(`${He} 使用灌肠器清洁 ${his} ${anus}，然后爬回床上，脸朝下。`);
							break;
						case "get milked":
							text.push(`${He} 使用灌肠器清洁 ${his} 的 ${anus}`);
							if (slave.lactation > 0) {
								text.push(`在去挤出${his}不适地充满乳汁的乳房之前。`);
							} else {
								text.push(`然后休息，直到${his}的睾丸准备好再次被榨干。`);
							}
							break;
						case "please you":
							text.push(`${He}使用灌肠剂清洁${his} ${anus}，然后返回等待你对${his}的肛门的下一次使用，仿佛什么都没有发生过。`);
							break;
						case "be a subordinate slave":
							text.push(`${He} 使用灌肠器清理 ${his} ${anus}，不过用不了多久，另一个奴隶就会决定玩弄 ${his} 的后门。`);
							break;
						case "be your Head Girl":
							text.push(`${He} 使用灌肠器清理 ${his} 的 ${anus}，担心当 ${he} 享受肛交时，${his} 的费用会引发麻烦。`);
							break;
						case "guard you":
							text.push(`${He} 急忙去清洗 ${his} 的 ${anus}，这样你就能尽可能短时间地不被保护。`);
							break;
						case "be the Schoolteacher":
							text.push(`${He} 使用灌肠器清洁 ${his} ${anus}，在 ${he} 返回教授 ${his} 课程之前，${his} 的腿略微外八字。`);
							break;
						default:
							text.push(`${He}匆忙离开去清洗${his} ${anus}，然后再回到${slave.assignment}。`);
					}
				}
			}
		}

		return text.join(' ');
	}
};
