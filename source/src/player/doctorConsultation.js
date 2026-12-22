App.UI.doctorConsultation = function() {
	const frag = document.createElement("div");

	const drugsDiv = document.createElement("div");
	const examDiv = document.createElement("div");
	const treatDiv = document.createElement("div");
	const illnessDiv = document.createElement("div");
	const {
		HeU,
		heU, hisU,
		womanU
	} = getNonlocalPronouns(V.seeDicks === 0 ? 0 : 100).appendSuffix("U");
	const {girlP} = getPronouns(V.PC).appendSuffix('P');

	const arcology = V.arcologies[0];
	const hedonisticDecadenceActive = FutureSocieties.isActive('FSHedonisticDecadence', arcology);
	const price = Math.max(Math.min((Math.pow(5, V.baseDifficulty) * 10), 10000), 500);

	if (V.doctor.state > 0) { // Don't charge on the first visit.
		cashX(forceNeg(price), "PCmedical");
	}

	if (V.doctor.state > 1) {
		App.Events.addParagraph(frag, [
			`你前往私人诊所，与医生进行另一次体检。等待片刻，并支付<span class="cash">后${cashFormat(price)},</span> you're directed to your doctor'检查室赴约。"这么快又回来了？我们'只要你们继续给钱，我们很乐意继续提供药物和建议; the owner wants to buy a new organ farm, after all. Have to say I am a bit jealous of our neighbor'昂贵的新玩具——我是说，你能怪我吗？我们在这里找到的玩具通常都卡在某个地方${V.PC.actualAge < V.minimumSlaveAge ? "— Ah! Never mind! Someone your age shouldn't be hearing things like that, and no, I don't want to know what you get up to up there in the penthouse" : "他们不该't be, if you catch my drift. You can only take so much of that before you start to question your career decisions. Oh, and good luck ever looking at them the same way again"}."`
		]);
	} else if (V.doctor.state > 0) {
		App.Events.addParagraph(frag, [
			`你前往私人诊所，与医生进行体检。等待片刻，并支付<span class="cash">后${cashFormat(price)},</span> you'被转介给你的医生'的诊室进行预约。 "${V.PC.health.condition < 20 || V.PC.health.illness > 1 || V.PC.addict > 10 ? "Well, you've seen better days, haven't you? Came to the right place to be put back in order, though" : "你看起来状态不错，不过还是看看检查结果怎么说吧"}. 上秤吧，咱们把这事儿赶紧办完。"`
		]);
		V.doctor.state = 2;
	} else {
		App.Events.addParagraph(frag, [
			`你前往 ${arcology.name}'s主要医疗馆，馆内设有全生态建筑中最大的私人诊所，你打算找一位主治医生来照看你的健康状况。 ${hedonisticDecadenceActive ? "There is a substantial wait before you're seen, owing to the increasingly eccentric people that make up your citizenry, so you have plenty of time to deal with registering and enjoy a little people-watching" : "诊所运转得像一台上了油的机器，你刚登记完"}在你的名字被叫到之前。当你进入考场时，你看到一个令人印象深刻的、看起来相当焦急的${womanU}, "欢迎， ${PlayerName()}.${V.PC.actualAge < V.minimumSlaveAge ? `" ${HeU} 短暂地白了你一眼，随即意识到什么 ${heU} did. "Apologies, I just thought you'd be a little older... never mind.` : ""} 从现在起由我担任你的医生，首次就诊免费，之后的每次就诊将收取 <span class="noteworthy">${cashFormat(price)}，</span>所以请务必记住这一点。首先，请你站上这台秤，以便我们开始检查？`
		]);
		V.doctor.state = 1;
	}
	frag.append(medicalExam());

	if (V.PC.health.condition <= 20) {
		frag.append(healthBoost());
	}
	if (V.PC.health.illness > 1) {
		frag.append(treatIllness());
	}

	frag.append(drugs());

	return frag;

	/**
	 * @returns {HTMLDivElement} a div that shows the players current health status
	 */
	function medicalExam() {
		const r = [];
		const PCH = V.PC.health;

		r.push(`"所有检查都已完成，让我们看看你的情况如何。`);
		if (PCH.condition < -90) {
			r.push(`<span class="red">天哪，你病得很重。</span> We can stabilize you, but after that, go home and rest. Eat well, keep your spirits up, and maybe pray a little. If you feel you are dying, call us at once.`);
		} else if (PCH.condition < -50) {
			r.push(`<span class="red">你的身体状况很差。</span> 我给你治疗完后，回家休息吧。吃好喝好，保持精神，好好休养。如果症状持续，立刻回来。`);
		} else if (PCH.condition < -20) {
			r.push(`<span class="red">你的身体状况相当差。</span> 多休息，并尽量做些轻度运动。如果情况恶化，立刻回来，不要拖延。`);
		} else if (PCH.condition <= 20) {
			r.push(`<span class="yellow">You are in fair health.</span> 有点令人担忧，但暂时还没什么大问题。`);
		} else if (PCH.condition <= 50) {
			r.push(`<span class="green">你的健康状况良好，</span>但算不上很好。没什么可担心的，只要它不开始下滑就行。`);
		} else if (PCH.condition <= 90) {
			r.push(`<span class="green">Your health is great;</span> 继续做你正在做的事就行。`);
		} else {
			r.push(`<span class="green">你的健康状态几乎就是理想状态;</span> 不可能再更好了。`);
		}

		if (PCH.illness > 1) {
			if (PCH.condition <= 20) {
				r.push(`还有 <span class="red">you're sick</span> to top it off, but we've got something for that too. If you get any worse, you know where we are.`);
			} else {
				r.push(`你有 <span class="red">some sort of illness</span> 还在继续，不过用药很容易处理，以你的健康状况，应该能恢复得很好。`);
			}
		}

		r.push(`在物理层面，`);
		if (V.PC.weight > 190) {
			r.push(`你<span class="red">太胖了。</span>`);
			if (hedonisticDecadenceActive) {
				r.push(`但如今谁不是这样呢？" ${HeU} 叹了口气，轻拍 ${hisU} own growing gut. "总之，减点体重对你有好处。`);
			} else if (PCH.condition < -20) {
				r.push(`这些重量简直是在实实在在地压垮你。这正是你的健康状况在走下坡路的原因。`);
			} else {
				r.push(`你可能把健康管理得足够好，以至于骗自己以为没事，但总有一天会找上你，到那时就会急转直下。`);
			}
		} else if (V.PC.weight > 160) {
			r.push(`you are <span class="red">too fat.</span>`);
			if (hedonisticDecadenceActive) {
				r.push(`But who isn't these days?" ${HeU} sighs, patting ${hisU} own growing gut. "总之，稍加锻炼并注意饮食，即使体重偏高也能保持健康。`);
			} else if (PCH.condition < -20) {
				r.push(`健康状况不佳加上肥胖，会让你面临严重的心力衰竭风险。每餐之前都想想这一点。`);
			} else {
				r.push(`你或许把自己的健康管理得还算不错，但体重随时可能引发并发症，一旦发生，你可能很难恢复过来，进而导致后续更多问题。`);
			}
		} else if (V.PC.weight > 130) {
			r.push(`you are <span class="red">too fat.</span>`);
			if (hedonisticDecadenceActive) {
				r.push(`But who isn't these days?" ${HeU} sighs, patting ${hisU} own growing gut. "总之，稍加锻炼并注意饮食，就能防范并发症。`);
			} else if (PCH.condition < -20) {
				r.push(`您的体重与整体健康状况不太相称。您会发现自己饱受各种并发症的困扰，这些并发症会不断把您拖入越来越糟糕的境地。`);
			} else {
				r.push(`以你目前的整体健康状况，我觉得尽管体重偏高，你应该也能应付得来。你可能会偶尔遇到点小问题，但你的身体足够强健，能够恢复过来。不过如果你恢复不了，我们会在这里给你治疗。`);
			}
		} else if (V.PC.weight > 95) {
			r.push(`你变得相当胖了。`);
			if (hedonisticDecadenceActive) {
				r.push(`But who isn't these days?" ${HeU} sighs, patting ${hisU} own growing gut. "总之，只是希望你考虑一下自己未来的健康，仅此而已。`);
			} else if (PCH.condition < -20) {
				r.push(`虽然任何并发症都仍然较轻微，但你糟糕的健康状况会让它们出现得比你希望的频繁得多。`);
			} else {
				r.push(`不过你足够健康，所以这不是问题。而且就算你的体重引发什么状况，你的体格也足以扛过去。`);
			}
		} else if (V.PC.weight < -95) {
			r.push(`you are <span class="red">very malnourished.</span>`);
			if (PCH.condition > 20) {
				r.push(`你需要多吃点，否则你的健康会开始下滑。`);
			} else {
				r.push(`这无疑是你近期健康问题的一个主要因素。`);
			}
		} else if (V.PC.weight < -30) {
			r.push(`你有点瘦。`);
			if (PCH.condition < -20) {
				r.push(`我建议你稍微增点重，直到健康状况好转。之后再把体重减下来，也有助于巩固你的健康。`);
			}
		} else {
			r.push(`你的体重正常。`);
		}

		if (V.PC.preg > 0) {
			if (V.PC.actualAge <= 12 && V.PC.actualAge < V.minimumSlaveAge) {
				if (V.PC.pregKnown) {
					if (isInduced(V.PC)) {
						r.push(r.pop() + `" ${HeU} 似乎正努力 ${hisU} 最力避免看向你，"你已经完全扩张了，但以你的年龄，自然分娩成功的几率并不高。如果你同意的话，我立刻会让你准备剖腹产。`);
					} else if (V.dangerousPregnancy === 1) {
						if ((V.PC.belly > (V.PC.pregAdaptation * 3200)) || V.PC.bellyPreg >= 500000) {
							r.push(r.pop() + `" ${HeU}在检查了你这具变成子宫的身体后，看上去快要吐了,"This is going to haunt my dreams. How, why? I can't understand what would propel a child to do this to themselves. I have no advice for you other than taking residency here until whatever happens, happens. I just hope there's something left to salvage...`);
						} else if ((V.PC.bellyPreg >= V.PC.pregAdaptation * 2200) || (V.PC.womb.find((ft) => ft.genetics.geneticQuirks.polyhydramnios === 2 && ft.age >= 20))) {
							r.push(r.pop() + `" ${HeU} 对着你那未成年身体上沉重垂挂的隆起物龇牙咧嘴, "Your body is about at the limit of what it can handle. The best I can tell you is to try to not move around if you can help it. When further complications arise, please seek us out fast.`);
						} else if (V.PC.bellyPreg > V.PC.pregAdaptation * 1000) {
							r.push(r.pop() + `" ${HeU} 对着你未成年身体上伸出的隆起物龇牙咧嘴, "This was truly inevitable. Kids shouldn't be having kids. Their bodies just can't handle it. The best I can tell you is to avoid strenuous activities, get lots of rest, and keep to a healthy diet. It's only going to become more complicated from here.`);
						} else {
							r.push(r.pop() + `" ${HeU} 不安地看了你一眼，"你的怀孕目前进展顺利。但孩子还不能生育，所以请务必小心。`);
						}
					} else {
						r.push(r.pop() + `" ${HeU} 不安地看了你一眼，"你的怀孕目前进展顺利。但孩子还不能生育，所以请务必小心。`);
					}
				} else {
					r.push(`你的尿液样本显示你怀孕了。.. <span class="pregnancy">pregnant.</span> If someone took advantage of you, you can tell us, you know. This is a safe place. Or, um, have you been 'experimenting'? 不，不，我不想知道你有没有做过。`);
					discoverPregnancy(V.PC, true);
				}
			} else if (V.PC.actualAge < V.minimumSlaveAge) {
				if (V.PC.pregKnown) {
					if (isInduced(V.PC)) {
						r.push(`我本不想现在说什么，但你的宫口已经全开了，而且你年纪还小，我该带你去产科还是……..?`);
					} else if (V.dangerousPregnancy === 1) {
						if ((V.PC.belly > (V.PC.pregAdaptation * 3200)) || V.PC.bellyPreg >= 500000) {
							r.push(`天哪，你是怎么把自己弄成这副样子的？ 都这把年纪了，还肿成那样; it's just disturbing to see. Anyway, assuming your womb just doesn't burst on its own, try to stay as still as much as possible and, um, avoid pointy objects?`);
						} else if ((V.PC.bellyPreg >= V.PC.pregAdaptation * 2200) || (V.PC.womb.find((ft) => ft.genetics.geneticQuirks.polyhydramnios === 2 && ft.age >= 20))) {
							r.push(`Hmm, your body is struggling to bear the weight in your womb. Try to stay put as much as you can and don't move around too much. No strenuous activities, either! 尤其是在把你弄成这副样子之后还'乱来'！`);
						} else if (V.PC.bellyPreg > V.PC.pregAdaptation * 1000) {
							r.push(`嗯，你的身体似乎开始有点吃不消了。只要放轻松，应该不会出现任何并发症。`);
						} else {
							r.push(`你的孕期进展顺利。`);
						}
					} else {
						r.push(`你的孕期进展顺利。`);
					}
				} else {
					r.push(`Your urine sample... You do know about protection, right? 'Cause, <span class="pregnancy">you're pregnant.</span>`);
					discoverPregnancy(V.PC, true);
				}
			} else {
				if (V.PC.pregKnown) {
					if (isInduced(V.PC)) {
						r.push(`我刚才不想说什么，但你现在完全开张了，我相当确定宝宝马上就要出来了。我们要现在帮你接生，还是……？`);
					} else if (V.dangerousPregnancy === 1) {
						if ((V.PC.belly > (V.PC.pregAdaptation * 3200)) || V.PC.bellyPreg >= 500000) {
							r.push(`我永远都会觉得这事令人不安。假设你的子宫不会自己撑破，尽量别乱动，还有，呃，避开尖锐物品？`);
						} else if ((V.PC.bellyPreg >= V.PC.pregAdaptation * 2200) || (V.PC.womb.find((ft) => ft.genetics.geneticQuirks.polyhydramnios === 2 && ft.age >= 20))) {
							r.push(`Hmm, your belly is pretty tight. Try to stay put as much as you can and don't move around too much. No strenuous activities, either! 如果你真的需要做“那个”，就慢慢来。`);
						} else if (V.PC.bellyPreg > V.PC.pregAdaptation * 1000) {
							r.push(`嗯，你的肚子有点紧。只要放轻松，妊娠应该会顺利进展。`);
						} else {
							r.push(`你的孕期进展顺利。`);
						}
					} else {
						r.push(`你的孕期进展顺利。`);
					}
				} else {
					r.push(`你之前提供的尿液样本有个惊喜要告诉你。 <span class="pregnancy">Congratulations, you're pregnant!</span>`);
					discoverPregnancy(V.PC, true);
				}
			}
		}
		if ((V.PC.bellyPreg >= V.PC.pregAdaptation * 2200) || (V.PC.womb.find((ft) => ft.genetics.geneticQuirks.polyhydramnios === 2 && ft.age >= 20))) {
			r.push(`我们有一些能在一定程度上延迟分娩的药物，可帮助高危孕妇避免流产和早产。根据我看到的情况，你符合用药条件。不过，这些药并不是什么健康的东西，而且如果你不小心忘了在预产期停药以便分娩，会出严重问题。`);
		}
		if (V.PC.preg > V.PC.pregData.normalBirth / 1.42 && V.PC.hips === -2 && V.PC.hipsImplant === 0) {
			r.push(`你的髋部对于分娩来说有点太窄了，就算你能撑过去，最后也会骨盆裂开。你可以服用这些药片来增加体内的松弛素，以尝试拓宽髋部，但长期使用会得不偿失。要不要服用，还是直接选择剖腹产，由你决定。`);
		}

		// injuries
		if (V.PC.physicalImpairment > 0) {
			r.push(r.pop() + `" ${HeU} sighs, "身体损伤没有任何改善。..`);
		}

		if (V.PC.hears === -1) {
			r.push(`听力可能可以更好...`);
		} else {
			r.push(`听力很好...`);
		}
		if (anyVisionEquals(V.PC, 1)) {
			r.push(`视力较差...`);
			// Do something with laser eye surgery here?
		} else {
			r.push(`视力良好...`);
		}

		if (V.PC.energy > 95) {
			if (V.PC.actualAge <= 12) {
				r.push(`抑欲药。我给你开这个。你年纪太小，不该做那种事。现在因为你，我都觉得自己肮脏了。`);
			} else {
				r.push(`I noticed your orgasm during the cancer screening. You've lost control of your sex drive, haven't you? 如果你想恢复镇定，我可以给你开抑制性欲的药物。`);
			}
		}

		if (V.PC.addict > 3 || V.PC.aphrodisiacs > 0 || V.PC.inflationType === "aphrodisiac") {
			r.push(`尿检告诉我你一直在服用催情药。我希望你知道其中的风险。我确信你知道，但如果你需要任何帮助，我们确实有排毒药片可用。`);
		}

		if (V.PC.chem > 5) {
			if (canEatFood(V.PC)) {
				r.push(`根据你的血液检测，你体内有一些<span class="red">致癌物堆积</span>。不管是什么导致这种情况，你应该知道这会让你少活好几年。而且它也很难清除，这才是真正的问题，不过我想有一种饮食可以帮助应对。或者说曾经有，我不知道现在获取那些食材还有多容易。`);
			} else {
				r.push(`根据你的血液检测，你体内有一些<span class="red">致癌物堆积</span>。假以时日，你的饮食会中和掉大部分。不过，你大概还是应该减少你正在做的那些事。`);
			}
		}

		if (V.week > 45 && V.PC.digestiveSystem === "atrophied") {
			r.push(`<span class="noteworthy">在逆转长期食用奴隶食物的影响方面，已经取得了一些进展。</span> It's best described as an intermediary diet to get your body used to real food again. From what I've heard, the process is horrible, and you can't stop once you start or you'll undo all your effort. Hmm, it also says not to give it to pregnant and nursing women, the infirm, and those with compromised immune systems. Oh, and that one should put on some body fat before starting, to help offset the whole starvation thing. The more I read, the worse it gets, but it may be worth considering, given your, you know, past.`);
		}
		r.push(`以上就是真正值得一提的全部内容。"`);

		r.join(" ");
		App.Events.addNode(examDiv, r);

		return examDiv;
	}

	/**
	 * @returns {HTMLDivElement} a div that lets the player choose what drugs to take/stop taking
	 */
	function drugs() {
		const hormonesDiv = document.createElement("div");
		const playerDrugsDiv = document.createElement("div");
		const pregDrugsDiv = document.createElement("div");
		const anaphrodisiacDiv = document.createElement("div");
		const weaningDiv = document.createElement("div");

		App.Events.addParagraph(frag, [
			`"既然那件事已经处理完毕，${V.PC.actualAge < V.minimumSlaveAge ? "我想我应该问问我们的药房能为您做些什么，不过我得'我不太放心给像你这个年纪的人提供这类药物。我想无论从哪方面看，你在法律上都已是成年人，所以我的意见不't really matter, does it" : "我们的药房有什么能帮到您的吗"}？只要一直续方，处方药就能一直吃下去，而且总的来说，比起去我们任何邻居那里挨刀，或者动用为奴隶设计的药物，这要安全得多。"`
		]);

		if (V.week > 45 && V.PC.digestiveSystem === "atrophied") {
			drugsDiv.append(slaveFoodCure());
		}

		if (V.consumerDrugs === 0) {
			drugsDiv.append(playerDrugs());
			drugsDiv.append(hormones());
		}
		if (V.PC.pregControl !== "none" || V.PC.bellyPreg >= V.PC.pregAdaptation * 2200 || (V.PC.womb.find((ft) => ft.genetics.geneticQuirks.polyhydramnios === 2 && ft.age >= 20))) {
			drugsDiv.append(pregDrugs());
		}
		if (V.PC.energy > 95 || V.PC.aphrodisiacs < 0) {
			drugsDiv.append(anaphrodisiacs());
		}

		return drugsDiv;

		/**
		 * @returns {HTMLDivElement} a div that lets the player choose what player grade drugs to take/stop taking
		 */
		function playerDrugs() {
			App.UI.DOM.appendNewElement("h3", playerDrugsDiv, `药物`);
			const text = [];
			const links = [];

			/**
			 * @param {FC.ConsumerDrug} drug
			 */
			const addApplyDrugLink = (drug) => {
				links.push(App.UI.DOM.link(capFirstChar(drug), () => {
					V.PC.drugs = drug;
					App.UI.DOM.replace(drugsDiv, drugs);
				}));
			};

			if (V.PC.drugs === Drug.NONE) {
				playerDrugsDiv.append(`你目前没有使用任何药物。开始使用： `);
			} else {
				playerDrugsDiv.append(`你计划使用${V.PC.drugs}。请改用： `);
			}

			if (V.PC.drugs !== ConsumerDrug.GROW_BREAST) {
				if (V.PC.boobs < 10000) {
					addApplyDrugLink(ConsumerDrug.GROW_BREAST);
				} else {
					links.push(App.UI.DOM.disabledLink(`胸部增大剂`, [
						`"你的背肯定已经在疼了吧？我不建议再弄得更大了，反正贴片也不会有效。"`,
					]));
				}
			}
			if (V.PC.drugs !== ConsumerDrug.REDUCE_BREAST) {
				if (App.Medicine.fleshSize(V.PC, 'boobs') >= 800) {
					addApplyDrugLink(ConsumerDrug.REDUCE_BREAST);
				}
			}
			if (V.PC.drugs !== ConsumerDrug.GROW_BUTT) {
				if (V.PC.butt < 8) {
					addApplyDrugLink(ConsumerDrug.GROW_BUTT);
				} else {
					links.push(App.UI.DOM.disabledLink(`臀部增大剂`, [
						`"你活动起来是不是有点困难了？我不建议再继续加大了，反正贴片也不会有效果。"`,
					]));
				}
			}
			if (V.PC.drugs !== ConsumerDrug.REDUCE_BUTT) {
				if (V.PC.butt - V.PC.buttImplant >= 8) {
					addApplyDrugLink(ConsumerDrug.REDUCE_BUTT);
				}
			}
			if (V.PC.drugs !== ConsumerDrug.GROW_LIP) {
				if (V.PC.lips <= 85) {
					addApplyDrugLink(ConsumerDrug.GROW_LIP);
				} else {
					links.push(App.UI.DOM.disabledLink(`嘴唇增大剂`, [
						`"我能听出你用那嘴唇组织词语有多困难。我不会成为让你失去说话能力的人。"`,
					]));
				}
			}
			if (V.PC.drugs !== ConsumerDrug.REDUCE_LIP) {
				if (App.Medicine.fleshSize(V.PC, 'lips') > 5) {
					addApplyDrugLink(ConsumerDrug.REDUCE_LIP);
				}
			}
			if (V.PC.drugs !== ConsumerDrug.GROW_PENIS) {
				if (V.PC.dick > 0) {
					if (V.PC.dick < 6) {
						addApplyDrugLink(ConsumerDrug.GROW_PENIS);
					} else {
						links.push(App.UI.DOM.disabledLink(`阴茎增大剂`, [
							`"你感到头晕目眩主要是因为你现在尺寸的大小，所以变得更大只会让情况更糟。"`,
						]));
					}
				}
			}
			if (V.PC.drugs !== ConsumerDrug.REDUCE_PENIS) {
				if (V.PC.dick >= 6) {
					addApplyDrugLink(ConsumerDrug.REDUCE_PENIS);
				}
			}
			if (V.PC.drugs !== ConsumerDrug.GROW_TESTICLE) {
				if (V.PC.balls > 0 && V.PC.scrotum > 0) {
					if (V.PC.balls < 30) {
						addApplyDrugLink(ConsumerDrug.GROW_TESTICLE);
					} else {
						links.push(App.UI.DOM.disabledLink(`睾丸增大器`, [
							`我完全可以诊断你患了象皮病，没人会眨一下眼。不过说真的，以你现在的体型，我说什么也没法让那些贴片在你身上真正起效。`,
						]));
					}
				}
			}
			if (V.PC.drugs !== ConsumerDrug.REDUCE_TESTICLE) {
				if (V.PC.balls >= 6) {
					addApplyDrugLink(ConsumerDrug.REDUCE_TESTICLE);
				}
			}
			if (V.PC.drugs !== ConsumerDrug.ENHANCE_FERTILITY) {
				if (V.PC.ovaries === 1 || V.PC.mpreg === 1) {
					addApplyDrugLink(ConsumerDrug.ENHANCE_FERTILITY);
				} else {
					links.push(App.UI.DOM.disabledLink(`生育补充剂`, [
						`把药给一个连产卵所需器官都没有的人，纯属浪费药物。`,
					]));
				}
			}
			if (V.PC.drugs !== ConsumerDrug.GROW_HIP) {
				if (V.PC.preg > V.PC.pregData.normalBirth / 1.42 && V.PC.hips === -2 && V.PC.hipsImplant === 0) {
					addApplyDrugLink(ConsumerDrug.GROW_HIP);
				}
			}
			if (V.PC.drugs !== ConsumerDrug.DETOX) {
				if (V.PC.addict > 3) {
					addApplyDrugLink(ConsumerDrug.DETOX);
				}
			}

			text.push(App.UI.DOM.generateLinksStrip(links));

			App.Events.addNode(playerDrugsDiv, text);

			return playerDrugsDiv;
		}

		/**
		 * @returns {HTMLDivElement} a div that lets the player take/stop taking hormonal drugs
		 */
		function hormones() {
			App.UI.DOM.appendNewElement("h3", hormonesDiv, `激素`);
			const text = [];
			const links = [];

			if (V.PC.hormones !== 0) {
				hormonesDiv.append(`你计划本周使用${V.PC.hormones === 1 ? "female" : "male"}激素。 `);
				links.push(App.UI.DOM.link(`决定不这么做`, () => {
					V.PC.hormones = 0;
					App.UI.DOM.replace(drugsDiv, drugs);
				}));
			} else {
				hormonesDiv.append(`你不打算服用人工激素。 `);
			}
			if (V.PC.hormones > -1) {
				links.push(App.UI.DOM.link(`开始使用雄性激素`, () => {
					V.PC.hormones = -1;
					App.UI.DOM.replace(drugsDiv, drugs);
				}));
			}
			if (V.PC.hormones < 1) {
				links.push(App.UI.DOM.link(`开始使用雌性激素`, () => {
					V.PC.hormones = 1;
					App.UI.DOM.replace(drugsDiv, drugs);
				}));
			}

			text.push(App.UI.DOM.generateLinksStrip(links));
			App.Events.addNode(hormonesDiv, text);

			return hormonesDiv;
		}

		/**
		 * @returns {HTMLDivElement} a div that lets the player toggle the use of labor suppressors
		 */
		function pregDrugs() {
			App.UI.DOM.appendNewElement("h3", pregDrugsDiv, `怀孕药物`);
			const text = [];

			if (V.PC.pregControl === "none") {
				pregDrugsDiv.append(`有人建议你开始服用劳动抑制剂。 `);
				text.push(
					App.UI.DOM.link(`遵循 ${hisU} 的建议`, () => {
						V.PC.pregControl = "labor suppressors";
						App.UI.DOM.replace(drugsDiv, drugs);
					})
				);
			} else {
				pregDrugsDiv.append(`你正在给${V.PC.preg >= V.PC.pregData.normalBirth ? "delay giving birth" : "prevent giving birth prematurely"}服用劳动抑制剂。`);
				text.push(
					App.UI.DOM.link(`决定不这么做`, () => {
						V.PC.pregControl = "none";
						App.UI.DOM.replace(drugsDiv, drugs);
					})
				);
			}


			App.Events.addNode(pregDrugsDiv, text);

			return pregDrugsDiv;
		}

		/**
		 * @returns {HTMLDivElement} a div that lets the player toggle the use of anaphrodisiacs
		 */
		function anaphrodisiacs() {
			const text = [];

			App.UI.DOM.appendNewElement("h3", anaphrodisiacDiv, `抑欲剂`);

			if (V.PC.aphrodisiacs < 0) {
				anaphrodisiacDiv.append(`你打算服用性欲抑制剂来克制自己的性欲。 `);
				text.push(
					App.UI.DOM.link(`决定不这么做`, () => {
						V.PC.aphrodisiacs = 0;
						App.UI.DOM.replace(drugsDiv, drugs);
					})
				);
			} else {
				anaphrodisiacDiv.append(`有人给你开了性欲抑制剂的处方，以应对你的慕男狂。 `);
				text.push(
					App.UI.DOM.link(`接受 ${hisU} 的提议`, () => {
						V.PC.aphrodisiacs = -1;
						App.UI.DOM.replace(drugsDiv, drugs);
					})
				);
			}

			App.Events.addNode(anaphrodisiacDiv, text);

			return anaphrodisiacDiv;
		}

		/**
		 * @returns {HTMLDivElement} a div that lets the player go on a diet that weans them off slave food
		 */
		function slaveFoodCure() {
			const text = [];

			App.UI.DOM.appendNewElement("h3", weaningDiv, `饮食`);
			weaningDiv.append(`你有机会再次吃到真正的食物了。 `);
			if (V.PC.preg > 0) {
				text.push(App.UI.DOM.disabledLink(`开始流程`, [
					`在你怀孕期间允许你开始这种饮食是不道德的。`,
				]));
			} else if (V.PC.health.condition <= 20) {
				text.push(App.UI.DOM.disabledLink(`开始流程`, [
					`以你目前的身体状况，这种饮食会对你的健康产生有害影响。`,
				]));
			} else if (V.PC.health.illness > 1) {
				text.push(App.UI.DOM.disabledLink(`开始流程`, [
					`这种饮食会严重损害你的健康，而当你生病时……结果不会很好。`,
				]));
			} else if (V.PC.weight < -10) {
				text.push(App.UI.DOM.disabledLink(`开始流程`, [
					`先稍微增点重。我可不想看到你饿死，或者被迫半途而废。`,
				]));
			} else {
				text.push(
					App.UI.DOM.link(`开始流程`, () => {
						V.PC.diet = "weaning";
						App.UI.DOM.replace(drugsDiv, drugs);
					})
				);
			}

			App.Events.addNode(weaningDiv, text);

			return weaningDiv;
		}
	}

	/**
	 * increases the players health by 5
	 * @returns {HTMLDivElement} a div that shows the flavor text of a small boost to the players health
	 */
	function healthBoost() {
		const text = [];

		text.push(`${HeU} 用注射器快速给你扎一针。 "${V.PC.actualAge > 12 ? `这里有个小东西可以<span class="health inc">帮助你的健康。</span> 只是快速提提神，但也许能让你重回正轨` : `That's a good ${girlP}, that wasn't so bad, was it? Here, have a lollipop to feel better. As for the shot, it should <span class="健康公司">improve your health a little,</span> 希望能让你走上康复之路`}."`);
		improveCondition(V.PC, 5);

		App.Events.addNode(treatDiv, text);

		return treatDiv;
	}

	/**
	 * reduces the players illness by 2 (with a floor of 0)
	 * @returns {HTMLDivElement} a div that shows the flavor text for a reduction in the players illness
	 */
	function treatIllness() {
		const text = [];

		text.push(`${HeU} hands you a pill bottle. "${V.PC.actualAge > 12 ? `这些应该<span class="健康公司">把那个病控制住。</span> 随餐服用，一天三次，等药吃完的时候你应该会感觉好多了。` : `早餐、午餐和晚餐时各服一粒，好吗？ 继续这样吃，直到全部吃完，那就 <span class="健康公司">疾病不应再让你感觉那么难受了。</span> 也一定要把它们全部吃完！ 仅仅因为你开始感觉好转，并不意味着你已经痊愈了`}."`);
		V.PC.health.illness = Math.max(0, V.PC.health.illness-2);

		App.Events.addNode(illnessDiv, text);

		return illnessDiv;
	}
};
