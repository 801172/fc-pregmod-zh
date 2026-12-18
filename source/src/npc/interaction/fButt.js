// cSpell:ignore frotting

/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fButt = function(slave) {
	const frag = new DocumentFragment();

	const {
		He, His,
		he, his, him, girl
	} = getPronouns(slave);

	const text = new SpacedTextAccumulator(frag);

	text.push(
		intro(),
		setup(),
		consummation(),
	);

	if (random(1, 100) > (100 + slave.devotion)) {
		text.push(slaveGainsFlaw());
	} else if (random(1, 100) > (110 - slave.devotion)) {
		text.push(slaveGainsQuirk());
	}

	text.push(cleanup());

	text.toParagraph();

	return frag;

	function intro() {
		const text = [];

		text.push(`你把${him}叫过来，以便你能`);
		if (!canDoVaginal(slave)) {
			text.push(`使用 ${his} 唯一的性器官。`);
		} else if (slave.vagina > 3) {
			text.push(`操 ${his} 张开的洞。`);
		} else if (slave.vagina > 2) {
			text.push(`操 ${his} 松弛的洞。`);
		} else if (slave.vagina === 2) {
			text.push(`使用 ${his} 淫荡的孔洞。`);
		} else if (slave.vagina === 1) {
			text.push(`使用${his}紧致的洞。`);
		} else if (slave.vagina === 0 || slave.anus === 0) {
			text.push(`take ${his} virginity.`);
		}

		return text.join(' ');
	}

	function setup() {
		const text = [];

		if (slave.vagina !== -1) {
			if (slave.vaginaTat === "tribal patterns") {
				text.push(`${his}腹部上的纹身确实很引人注目。`);
			} else if (slave.vaginaTat === "scenes") {
				text.push(`${his}腹部的纹身很好地表明了你打算对${him}做什么。`);
			} else if (slave.vaginaTat === "degradation") {
				text.push(`毕竟，${his} 腹部上的纹身正在请求你这样做。`);
			} else if (slave.vaginaTat === "lewd crest") {
				text.push(`${his}腹部的纹章大肆宣扬放荡，并恳求你使用${him}。`);
			}
		}

		if (slave.piercing.vagina.weight > 1) {
			text.push(`${His}的穿刺嘴唇和阴蒂变得${him}又湿又滑。`);

			if (slave.dick !== 0) {
				text.push(`金属在${his}的阴茎上闪闪发光。`);
			}
		} else if (slave.piercing.vagina.weight === 1) {
			text.push(`${His} 穿孔的阴蒂有 ${his} 湿润而美好。`);

			if (slave.dick !== 0) {
				text.push(`金属在${his}阴茎的头部闪闪发光。`);
			}
		}

		if (slave.piercing.anus.weight > 1) {
			text.push(`环绕着${his}肛门的环形穿刺环在你 sodomize ${him} 时应该会非常愉悦地按摩你。`);
		} else if (slave.piercing.anus.weight === 1) {
			text.push(`${His}的会阴穿孔上有一个大环，当你整根没入${his}的屁股时应该能感觉到它。`);
		}

		if (slave.anusTat === "bleached") {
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

		if (slave.vagina === 0 && slave.anus === 0 && canDoVaginal(slave)) {
			if (V.PC.dick === 0) {
				text.push(`你套上穿戴式假阳具，润滑后迅速接连破开${his}的孔洞。`);
			} else {
				text.push(`不容抗拒，你夺走了${his}的童贞，然后破开了${his}的处女后庭。`);
			}

			if (slave.devotion > 50) {
				text.push(`你缓缓地进入 ${his} 的阴道，然后逐渐进入 ${his} 的肛门，并在两个洞穴之间来回切换，而 ${he} 开始发出呻吟声。仅仅几分钟后，${he} 就失去了 ${his} 的童贞，并第一次被肛交。${He} <span class="devotion inc"> 完全屈服 </span> 于你对 ${his} 纯真之处的摧残，并谦卑地感谢你将 ${him} 引入了正确的性奴役。<span class="virginity loss">${His} 的洞穴已经被打破。</span>`);

				slave.devotion += 10;
			} else if (slave.devotion > 20) {
				text.push(`你缓缓地进入${his}的阴道，然后逐渐深入${his}的肛门，并在两个孔洞之间交替进行，而${he}开始发出呻吟。仅仅几分钟后，${he}失去了${his}的处女膜，并第一次被肛交。${He}因疼痛和新奇感而感到困惑，${he}唯一感受到的只有<span class="trust dec">a little fear</span>对进一步使用的恐惧。<span class="virginity loss">${His}的孔洞已被打破。</span>`);

				slave.trust -= 5;
			} else {
				text.push(`你强行进入${his}的阴道，然后逐渐深入${his}的肛门。${He}一边哭泣一边厌恶地尖叫，而你在两个孔洞之间来回切换。仅仅几分钟后，${he}失去了${his}的处女膜，被强奸，同时失去了${his}的肛交处女膜，遭受了粗暴的肛交。说${he}<span class="devotion dec">憎恨你</span>并<span class="trust dec">害怕进一步的虐待</span>，这还只是轻描淡写。<span class="virginity loss">${His}的孔洞已被打破。</span>`);

				slave.devotion -= 10;
				slave.trust -= 10;
			}

			text.push(VCheck.Both(slave, 1));
		} else if (slave.vagina === 0 && canDoVaginal(slave)) {
			if (slave.devotion > 20) {
				text.push(`${He}默不作声地接受你的命令，并将${his}的处女阴部呈现在你面前以供破处${(V.PC.dick === 0) ? `, 看着你戴上假阳具，带着几分忐忑` : ``}。你轻轻插入 ${his} 的小穴，然后逐渐加大抽插 ${him} 的力度。不久，随着你的猛烈撞击，${he} 大声呻吟起来。由于 ${he} 已经被彻底调教，这种与 ${his} ${getWrittenTitle(slave)} <span class="devotion inc"> 的新结合加深了 ${his} 对你的依恋。</span> <span class="virginity loss">${His} 的小穴已经被调教好了。</span>`);

				slave.devotion += 10;
			} else if (slave.devotion >= -20) {
				text.push(`${He}显然很不高兴把${his}的珍贵明珠输给了你；这大概不是${he}想象中的${his}第一次真正性爱的样子。`);

				if (V.PC.dick === 0) {
					text.push(`${His} 下唇因恐惧而颤抖，看着 ${he} 你戴上 strapon 并移动去 fuck ${his} 的处女洞。`);
				}

				text.push(`你温柔地进入${his}的阴道，然后逐渐增加对${him}的推动力。不久之后，${he}开始呻吟，随着你的猛烈撞击。尽管如此，这种与${his}的新联系${getWrittenTitle(slave)} <span class="devotion inc">增加了${his}对你的忠诚度。</span> <span class="virginity loss">${His}的阴道已被打破，</span>而${he}是<span class="trust dec">fearful</span>性行为将继续带来痛苦。`);

				slave.devotion += 5;
				slave.trust -= 5;
			} else {
				text.push(`正如你所料，${he} 拒绝把 ${his} 的童贞交给你。而正如你所预想的，${he} 无法抗拒你。${He} 哭着`);
				if (V.PC.dick === 0) {
					text.push(`your strap-on`);
				} else {
					text.push(`your cock`);
				}

				text.push(`打开${his}新鲜、紧闭的洞。你强行进入${his}的 pussy 并继续向${him}插入。${He}惊恐地哭泣着，你继续猛烈地撞击。这轮强奸使<span class="devotion dec">对你的忠诚度${his}下降了。</span> <span class="virginity loss">${His}的 pussy 已经被破处了，</span>而${he} <span class="trust dec">害怕进一步的虐待。</span>`);

				slave.devotion -= 10;
				slave.trust -= 15;
			}
			text.push(VCheck.Vaginal(slave, 1));
		} else if (slave.anus === 0) {
			if (slave.devotion > 20) {
				text.push(`${He}在没有评论的情况下接受你的命令，并呈上${his}的处女肛门以供破处。你`);

				if (V.PC.dick === 0) {
					text.push(`don a strap-on and`);
				}

				text.push(`温柔地 sodomize ${him}。你缓缓地将自己插入${his}的屁股，并逐渐加快推入的速度，同时${he}慢慢地学会随着你移动${his}的臀部。由于${he}已经被彻底破处，这次与${his}的新连接使${getWrittenTitle(slave)} <span class="devotion inc">对你的忠诚度${his}增加了。</span> <span class="virginity loss">${His}紧致的小屁股已经被破处了。</span>`);

				slave.devotion += 4;
			} else if (slave.devotion >= -20) {
				text.push(`${He}显然对让鸡巴插进${his}屁股这件事很不高兴。${He}还是服从了命令，躺在那里一边畏缩一边呻吟，而你`);

				if (V.PC.dick === 0) {
					text.push(`don a strap-on and`);
				}

				text.push(`fuck ${his}的屁股。<span class="virginity loss">${His}紧致的小屁股已经被破处了，</span>而${he} <span class="trust dec">害怕进一步的肛门疼痛。</span>`);

				slave.trust -= 5;
			} else {
				text.push(`${He}对被插屁股的想法感到震惊${(V.PC.dick === 0) ? ` 当你戴上假阳具时，她恐惧地哭喊` : ``}. ${He} 但还是做了，伏在垫子上抽泣`);

				if (hasAnyArms(slave)) {
					text.push(`一边抱着 ${his} ${hasBothArms(slave) ? `arms` : `arm`} behind ${him}`);
				}

				text.push(text.pop() + `.`);
				text.push(`你强迫自己进入${his}的屁股。${He}一边厌恶地哭泣一边让你继续往${his}的屁股里顶。痛苦的肛交让<span class="devotion dec">对你的忠诚度${his}下降了。</span> <span class="virginity loss">${His}那紧绷的小屁股已经被破处了，</span>而${he}现在<span class="trust dec">对进一步的肛交疼痛感到</span>恐惧。`);

				slave.devotion -= 5;
				slave.trust -= 5;
			}

			text.push(VCheck.Anal(slave, 1));
		} else if (slave.devotion < -20) {
			if (V.PC.dick === 0) {
				text.push(`你戴上一个尺寸大得离谱的假阳具，这样做是为了让${he}能够`);

				if (canSee(slave)) {
					text.push(`see`);
				} else if (canHear(slave)) {
					text.push(`hear`);
				} else {
					text.push(`notice`);
				}

				text.push(`it.`);
			}

			text.push(`${He}试图拒绝你，于是你把${him}甩到紧挨着你办公桌的沙发靠背上，带着${his}`);

			if (V.seeRace === 1) {
				text.push(slave.race);
			}

			text.push(`翘起屁股。你用手指插入 ${his} 肛门`);

			if (slave.vagina !== -1) {
				text.push(`在 fucking ${his} 的阴道时`);
			} else if (hasBothLegs(slave)) {
				text.push(`一边用 ${his} 的大腿摩擦`);
			}

			text.push(`持续一会儿，然后转而尝试${his}现在准备好的肛门。${He}在你穿透${his}的直肠时哭泣。`);

			if (slave.dick !== 0 && canAchieveErection(slave)) {
				if (slave.prostate === 0) {
					text.push(`${He} 没有前列腺，使 ${him} 无法获得真正的快感。${His} 的阴茎保持疲软，当你强奸 ${him} 时。`);
				} else if (slave.chastityPenis === 1) {
					text.push(`尽管 ${his} 不愿被肛交，前列腺刺激开始让步 ${him} an erection, which ${his} 阴茎贞操带来极度的不适。 ${He} bucks with the pain, ${his} asshole spasming delightfully.`);
				} else {
					text.push(`尽管${his}不愿意被肛交，但前列腺刺激让${him}勃起。${He}对${he}在被肛交时会硬起来感到羞辱。`);
				}
			} else if (slave.chastityPenis === 1) {
				text.push(`${His} 的阴茎贞操锁将 ${his} 的母狗阴茎隐藏起来，而你使用 ${his} 的肛门像一个阴道。`);
			} else if (slave.dick !== 0) {
				text.push(`${His}的疲软阴茎被压在沙发背上，你强奸了${him}。`);
			}

			text.push(VCheck.Both(slave, 1));
		} else if (slave.devotion <= 50) {
			text.push(`你把${him}扔到书桌旁沙发的靠背上，让${his}的屁股翘在空中${(V.PC.dick === 0) ? `, and don a strap-on` : ``}. You finger ${his}`);

			if (V.seeRace === 1) {
				text.push(slave.race);
			}

			text.push(`ass while`);

			if (slave.vagina !== -1) {
				text.push(`fucking ${his} pussy`);
			} else {
				text.push(`frotting ${his} thighs`);
			}

			text.push(`持续一会儿，然后转而操弄 ${his} 现在准备好的肛门。`);

			if (slave.anus === 1) {
				text.push(`${His} 的屁股紧得你得费劲才能挤进去。`);
			} else if (slave.anus === 2) {
				text.push(`你的`);
				if (V.PC.dick === 0) {
					text.push(`fake dick`);
				} else {
					text.push(`cock`);
				}
				text.push(`轻松滑入 ${his} 的屁股。`);
			} else {
				text.push(`你轻松地滑入${his}已经张开的肛门。`);
			}

			text.push(`${He} 吸气，当你穿透 ${his} 的肛门时，但你把握了时机，让 ${he} 已经接近高潮，因此 ${he} 立即到来。`);

			if (slave.dick !== 0 && canAchieveErection(slave)) {
				if (slave.chastityPenis) {
					text.push(`${He}设法在${his}的阴茎贞操带内保持了柔软，但${he}在沙发上流了很多预精。你让${his}舔干净，${he}服从了，带着无法满足的兴奋颤抖着。`);
				} else {
					text.push(`${His} 的鸡射精溅在沙发上，你让 ${his} 把它舔干净。`);
				}
			} else if (slave.clit > 2) {
				text.push(`${His}的阴蒂大得随着每一次插入而轻微摆动。`);
			}

			text.push(VCheck.Both(slave, 1));
		} else {
			if (hasAnyLegs(slave)) {
				text.push(`${He} 跪在地板上`);
			} else {
				text.push(`你把${him}放在地板上`);
			}

			text.push(`因此你可以随意占有 ${him}${(V.PC.dick === 0) ? `, and don a strap-on` : ``}. You finger ${his}`);

			if (V.seeRace === 1) {
				text.push(slave.race);
			}

			text.push(`ass while`);

			if (canDoVaginal(slave)) {
				text.push(`fucking ${his} pussy`);
			} else {
				text.push(`frotting ${his}`);
			}

			text.push(`持续一会儿，然后转而操弄 ${his} 现在准备好的肛门。`);

			if (slave.anus === 1) {
				text.push(`${His} 的屁股紧得你得费劲才能挤进去。`);
			} else if (slave.anus === 2) {
				text.push(`你的阴茎轻松地滑入${his}的屁股。`);
			} else {
				text.push(`你轻松地滑入${his}已经张开的肛门。`);
			}

			text.push(`你在那处强奸 ${him} 一段时间后，反复拔出并重新插入自己。 ${He} 每次你填满时都会发出呻吟。`);

			if (canDoVaginal(slave)) {
				text.push(`a`);
			} else {
				text.push(his);
			}

			text.push(`waiting hole.`);

			if (slave.dick !== 0 && canAchieveErection(slave)) {
				if (slave.chastityPenis === 1) {
					text.push(`每当${he}开始勃起，${his}的阴茎贞操装置就会给${him}带来一阵剧烈的疼痛。这种情况发生时，你尽量紧贴在${his}的身后，好感受随之而来的痉挛。`);
				} else {
					text.push(`每次你插入时，${his}的勃起阴茎都会向上弹起并拍打${his}的腹部。`);
				}
			} else if (slave.dick !== 0) {
				if (slave.chastityPenis === 1) {
					text.push(`${His}的阴茎贞洁带将${his}的娇小阴蒂隐藏起来，就像它本该那样。`);
				} else {
					text.push(`每次你插入时，${his} 软塌塌的阴茎都无力地晃荡着。`);
				}
			} else if (slave.clit > 2) {
				text.push(`${His}的阴蒂大得随着每一次插入而轻微摆动。`);
			}

			text.push(VCheck.Both(slave, 1));
		}

		if (slave.bellyPreg >= 1500) {
			text.push(`可怜的${girl}怀孕的肚子让在${his}两个洞里接受粗暴的性交对${him}来说很不舒服。`);
		} else if (slave.bellyImplant >= 1500) {
			text.push(`这个可怜的${girl}的植入物填满的腹部，使得在两个${his}洞中接受粗暴的性交对${him}来说很不舒服。`);
		} else if (slave.bellyFluid >= 1500) {
			text.push(`那个可怜的${girl}摇晃的肚子让${him}在两个${his}洞里接受粗暴的性交时感到很不舒服，但被打击时传过肚子的淫秽摇摆却是一道相当吸引人的风景。`);
		}

		if (slave.anusTat === "scenes" && slave.anus === 1) {
			text.push(`当你 fucks ${his} 的屁股时，围绕着 ${his} 的屁股的装饰图案被拉开了。当你抽出来时，${his} 的短暂张开很快又闭合了图案。`);
		} else if (slave.anusTat === "scenes") {
			text.push(`当你fuck了${his}的屁股后，围绕${his}臀部的装饰图案被拉开了。当你抽出来时，${his}的豁口让图案变得扭曲了。`);
		} else if (slave.anusTat === "degradation") {
			text.push(`当你fuck了${his}的屁股后，围绕着${his}的屁股的粗俗语言被拉伸和扭曲了。`);
		}

		return text.join(' ');
	}

	function slaveGainsFlaw() {
		if (slave.fetish !== "buttslut" && slave.energy <= 95 && slave.sexualFlaw !== "hates penetration") {
			slave.sexualFlaw = "hates penetration";

			return `被粗暴地使用让${him}对插入产生了<span class="flaw gain">憎恨。</span>`;
		}

		return ``;
	}

	function slaveGainsQuirk() {
		if (slave.fetish === Fetish.NONE && slave.sexualFlaw !== "hates penetration") {
			slave.fetish = "buttslut";
			slave.fetishKnown = 1;

			return `在使用 ${his} fuckhole <span class="fetish gain"> 时达到高潮 ${him} 对更多肛交充满渴望。</span>`;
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
				text.push(`${His} 的大洞将你的精液再次滴了出来。`);
			} else if (slave.anus > 2) {
				text.push(`液体从 ${his} 的松动孔中滴落。`);
			} else if (slave.anus === 2) {
				text.push(`精液从${his}松弛的肛门流出来。`);
			} else if (slave.anus === 1) {
				text.push(`${His} 依然紧致的屁股把您的精液留在 ${him} 体内。`);
			}

			if (canMove(slave) && V.postSexCleanUp > 0) {
				switch (slave.assignment) {
					case "whore":
						text.push(`${He}前往浴室清洗${his}`);

						if (canDoVaginal(slave) && canDoAnal(slave)) {
							text.push(`洞，然后再回去公开售卖它们。`);
						} else if (canDoVaginal(slave) || canDoAnal(slave)) {
							text.push(`在公开出售之前，先去一趟fuckhole。`);
						} else {
							text.push(`回到公开售卖${his}口部之前。`);
						}
						break;
					case "serve the public":
						text.push(`${He}前往浴室清洗${his}`);

						if (canDoVaginal(slave) && canDoAnal(slave)) {
							text.push(`洞，然后回到免费提供。`);
						} else if (canDoVaginal(slave) || canDoAnal(slave)) {
							text.push(`在再次免费提供之前先fuckhole。`);
						} else {
							text.push(`先面对，再回来免费提供${his}的嘴。`);
						}
						break;
					case "rest":
						text.push(`${He} 跌跌撞撞地去浴室清理 ${his}`);

						if (canDoVaginal(slave) && canDoAnal(slave)) {
							text.push(`holes`);
						} else if (canDoVaginal(slave) || canDoAnal(slave)) {
							text.push(`fuckhole`);
						} else {
							text.push(`face`);
						}

						text.push(`然后爬回床上。`);
						break;
					case "be the Schoolteacher":
						text.push(`${He}前往浴室清洗${his}`);

						if (canDoVaginal(slave) && canDoAnal(slave)) {
							text.push(`holes`);
						} else if (canDoVaginal(slave) || canDoAnal(slave)) {
							text.push(`fuckhole`);
						} else {
							text.push(`face`);
						}

						text.push(`在 ${he} 回去教 ${his} 课程之前。`);
						break;
					case "get milked":
						text.push(`${He}匆忙前往浴室清洗${his}`);

						if (canDoVaginal(slave) && canDoAnal(slave)) {
							text.push(`holes`);
						} else if (canDoVaginal(slave) || canDoAnal(slave)) {
							text.push(`fuckhole`);
						} else {
							text.push(`face`);
						}

						if (slave.lactation > 0) {
							text.push(`在去挤出${his}不适地充满乳汁的乳房之前。`);
						} else {
							text.push(`然后休息，直到${his}的睾丸准备好再次被榨干。`);
						}
						break;
					case "please you":
						text.push(`${He}匆忙前往浴室清洗${his}`);

						if (canDoVaginal(slave) && canDoAnal(slave)) {
							text.push(`holes`);
						} else if (canDoVaginal(slave) || canDoAnal(slave)) {
							text.push(`fuckhole`);
						} else {
							text.push(`face`);
						}

						text.push(`然后回去等待你下次使用${his}的身体，仿佛什么都没发生过。`);
						break;
					case "be a subordinate slave":
						text.push(`${He}移到浴室去清理${his}`);

						if (canDoVaginal(slave) && canDoAnal(slave)) {
							text.push(`holes,`);
						} else if (canDoVaginal(slave) || canDoAnal(slave)) {
							text.push(`fuckhole,`);
						} else {
							text.push(`face,`);
						}

						text.push(`不过，另一个奴隶决定玩弄${his}只是时间问题`);

						if (canDoVaginal(slave) && canDoAnal(slave)) {
							text.push(`pussy or asshole.`);
						} else if (canDoVaginal(slave)) {
							text.push(`小穴。`);
						} else if (canDoAnal(slave)) {
							text.push(`混蛋。`);
						} else {
							text.push(`脸上。`);
						}

						break;
					case "be a servant":
						text.push(`${He}匆忙前往浴室清洗${his}`);

						if (canDoVaginal(slave) && canDoAnal(slave)) {
							text.push(`holes,`);
						} else if (canDoVaginal(slave) || canDoAnal(slave)) {
							text.push(`fuckhole,`);
						} else {
							text.push(`face,`);
						}

						text.push(`因为在你使用${him}时，${his}的家务并不会自己完成。`);
						break;
					case "be your Head Girl":
						text.push(`${He}匆忙前往浴室清洗${his}`);

						if (canDoVaginal(slave) && canDoAnal(slave)) {
							text.push(`holes,`);
						} else if (canDoVaginal(slave) || canDoAnal(slave)) {
							text.push(`fuckhole,`);
						} else {
							text.push(`face,`);
						}

						text.push(`担心 ${his} 的费用上涨，让你在与 ${him} 交配时分心。`);
						break;
					case "guard you":
						text.push(`${He} 匆匆赶去清洗 ${his}`);

						if (canDoVaginal(slave) && canDoAnal(slave)) {
							text.push(`holes`);
						} else if (canDoVaginal(slave) || canDoAnal(slave)) {
							text.push(`fuckhole`);
						} else {
							text.push(`face`);
						}

						text.push(`这样你失去防备的时间就能尽可能短。`);
						break;
					case "work in the brothel":
						text.push(`${He} 去给${his}清洗`);

						if (canDoVaginal(slave) && canDoAnal(slave)) {
							text.push(`holes`);
						} else if (canDoVaginal(slave) || canDoAnal(slave)) {
							text.push(`fuckhole`);
						} else {
							text.push(`face`);
						}

						text.push(`这样 ${his} 的下一位顾客就能产生错觉，以为自己是今天第一个使用它的人。`);
						break;
					case "serve in the club":
						text.push(`${He} 前去清洗，并给 ${his} 细致地喷上香水`);

						if (canDoVaginal(slave) && canDoAnal(slave)) {
							text.push(`holes so they`);
						} else if (canDoVaginal(slave) || canDoAnal(slave)) {
							text.push(`fuckhole so it`);
						} else {
							text.push(`face so it`);
						}

						text.push(`能满足最优秀的市民。`);
						break;
					case "work in the dairy":
						text.push(`${He} 前去仔细清洗${his}`);

						if (canDoVaginal(slave) && canDoAnal(slave)) {
							text.push(`holes`);
						} else if (canDoVaginal(slave) || canDoAnal(slave)) {
							text.push(`fuckhole`);
						} else {
							text.push(`face`);
						}

						text.push(`以免弄脏干净整洁的乳品间。`);
						break;
					case "work as a farmhand":
						text.push(`${He}去清洗${his}了`);

						if (canDoVaginal(slave) && canDoAnal(slave)) {
							text.push(`holes`);
						} else if (canDoVaginal(slave) || canDoAnal(slave)) {
							text.push(`fuckhole`);
						} else {
							text.push(`face`);
						}

						text.push(`以免污染${V.farmyardName}里的食物。`);
						break;
					case "work as a servant":
						text.push(`${He}匆匆去洗${his}`);

						if (canDoVaginal(slave) && canDoAnal(slave)) {
							text.push(`holes,`);
						} else if (canDoVaginal(slave) || canDoAnal(slave)) {
							text.push(`fuckhole,`);
						} else {
							text.push(`face,`);
						}

						text.push(`迫不及待地想回去继续 ${his} 未减少的杂务。`);
						break;
					case "work as a nanny":
						text.push(`${He}匆匆去洗${his}`);

						if (canDoVaginal(slave) && canDoAnal(slave)) {
							text.push(`holes,`);
						} else if (canDoVaginal(slave) || canDoAnal(slave)) {
							text.push(`fuckhole,`);
						} else {
							text.push(`face,`);
						}

						text.push(`在匆匆赶去继续照顾${V.nurseryName}里的孩子们之前。`);
						break;
				}
			}
		}

		return text.join(' ');
	}
};
