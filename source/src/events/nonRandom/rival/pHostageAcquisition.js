// cSpell:ignore proph, tranq'd, abou

App.Events.pHostageAcquisition = class pHostageAcquisition extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.rival.hostageState === 2,
			() => !!getHostage().actor
		];
	}

	execute(node) {
		let r = [];
		const hostage = getHostage();
		const hostageActor = hostage.actor;
		const hostageWife = hostage.wife;
		if (hostageActor === 0) {
			return;
		}
		const {
			He, His,
			he, his, him, girl, woman
		} = getPronouns(hostageActor);
		hostageActor.weekAcquired = V.week;
		let closer = 0;

		const {
			his2, woman2, wife2, girl2
		} = getPronouns(hostageWife ? hostageWife : {pronoun: App.Data.Pronouns.Kind.plural}).appendSuffix("2");
		const {girlU} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");
		const {title: Master} = getEnunciation(hostageActor);
		App.Events.drawEventArt(node, hostageActor);

		r.push(`${SlaveFullName(hostageActor)}, 一旦`);
		if (isPCCareerInCategory("wealth")) {
			r.push(`一个受欢迎的聚会 ${girl}`);
			if (V.PC.career === "rich kid") {
				closer = 1;
			}
		} else if (isPCCareerInCategory("capitalist")) {
			if (V.PC.career === "capitalist") {
				r.push(`一位年轻有为的经理`);
			} else if (V.PC.career === "entrepreneur" || V.PC.actualAge > 16) {
				r.push(`一位充满希望的实习生`);
			} else {
				r.push(`一位杰出的学生`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("mercenary")) {
			if (V.PC.career === "mercenary" || V.PC.career === "recruit" || V.PC.actualAge > 16) {
				r.push(`一位后勤军官`);
			} else if (V.PC.career === "child soldier") {
				r.push(`a conscript`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("engineer")) {
			if (V.PC.career === "engineer" || V.PC.career === "construction" || V.PC.actualAge > 16) {
				r.push(`一位弧形生态建筑销售${woman}`);
			} else if (V.PC.career === "worksite helper") {
				r.push(`a prodigy`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("medicine")) {
			if (V.PC.career === "medicine" || V.PC.career === "medical assistant" || V.PC.actualAge > 16) {
				r.push(`一位外科护士`);
			} else if (V.PC.career === "nurse") {
				r.push(`a nurse`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("slaver")) {
			if (V.PC.career === "slaver" || V.PC.career === "slave overseer" || V.PC.actualAge > 16) {
				r.push(`一位虐待成性的笔尖卫兵`);
			} else if (V.PC.career === "slave tender") {
				r.push(`一位奴隶看护者`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("celebrity")) {
			if (V.PC.career === "celebrity" || V.PC.career === "rising star" || V.PC.actualAge > 16) {
				r.push(`一位受欢迎的追随者`);
			} else if (V.PC.career === "slave tender") {
				r.push(`一位童星`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("escort")) {
			if (V.PC.career === "escort" || V.PC.actualAge > 24) {
				r.push(`一位昂贵的保镖`);
			} else if (V.PC.career === "prostitute" || V.PC.actualAge > 16) {
				r.push(`a prostitute`);
			} else {
				r.push(`一位年轻的妓女`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("gang")) {
			if (V.PC.career === "gang" || V.PC.career === "hoodlum" || V.PC.actualAge > 16) {
				r.push(`一名帮派成员`);
			} else {
				r.push(`一个无家可归的 ${girl}`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("servant")) {
			if (V.PC.career === "servant" || V.PC.career === "handmaiden" || V.PC.actualAge > 16) {
				r.push(`a maid`);
			}
			if (V.PC.career === "child servant") {
				closer = 1;
			}
		} else if (isPCCareerInCategory("BlackHat")) {
			if (V.PC.career === "BlackHat" || V.PC.actualAge > 24) {
				r.push(`一位杰出的密码破解者`);
			} else if (V.PC.career === "hacker" || V.PC.actualAge > 16) {
				r.push(`一位出色的黑客`);
			} else {
				r.push(`一位年轻的黑客`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("摩天生态城主")) {
			r.push(`一位著名的自由城市市民`);
		}
		if (closer === 1) {
			r.push(`对你来说很重要的人`);
		} else {
			r.push(`你认识的人`);
		}
		r.push(`从你成为生态建筑所有者之前，到后来成为敌对生态建筑所有者对你发动心理战时的一枚棋子，如今成了你的奴隶之一。你雇来的佣兵正带着你珍贵的货物赶来。`);

		switch (V.rival.FS.name) {
			case "Racial Subjugationism":
				if (hostageActor.preg > 0) {
					WombFatherRace(hostageActor, V.arcologies[0].FSSubjugationistRace);
				}
				setHealth(hostageActor, 50, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 10);
				if (V.rival.duration <= 5) {
					r.push(`一看到你，${hostageActor.slaveName}扑向你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部，`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"他们一直试图用${V.arcologies[0].FSSubjugationistRace}的奴隶强奸我！"`));
					r.push(`你轻轻环抱住 ${him}，给予一个安慰的拥抱。${He} 和你记忆中的几乎一样 ${him}，尽管对 ${V.arcologies[0].FSSubjugationistRace} 人要更憎恨一些。`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你，${hostageActor.slaveName} 谨慎地靠近，不确定 ${he} 是否应该这么做。你将 ${him} 拉入你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部`);
					} else {
						r.push(`chest`);
					}
					r.push(`当${he}崩溃哭泣时。`);
					r.push(Spoken(hostageActor, `"他们用 ${V.arcologies[0].FSSubjugationistRace} 奴隶轮奸了我！" ${He} 和你记忆中的几乎一样 ${him}, 尽管带有一点 ${V.arcologies[0].FSSubjugationistRace} 的癖好。`));
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} 不停地左右移动着 ${his} 的体重, 不确定该如何对待你。当你向前走时, ${he} 战战兢兢地靠近。当 ${he} 足够接近时, ${he} 问道`);
					r.push(Spoken(hostageActor, `"我能和${V.arcologies[0].FSSubjugationistRace}奴隶们待一会儿吗？"`));
					r.push(`而 ${he} 看起来和你记忆中的一样, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					r.push(`一看到你, ${hostageActor.slaveName} 不停地左右移动着 ${his} 的体重, 不确定该如何对待你。当你向前走时, ${he} 迅速后退。走了几步后, ${he} 直接问道`);
					r.push(Spoken(hostageActor, `"我可以被一些${V.arcologies[0].FSSubjugationistRace}的帅哥操吗？"`));
					r.push(`而 ${he} 看起来和你记忆中一样，${he} 肯定不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "这家伙${him}很有股冲劲，你最好做好准备。我们这就进来了。"`);
					r.push(`一看到你，${hostageActor.slaveName} 的眼中充满了明显的憎恨。当你向前走时，${he} 站在 ${his} 的地面上。走了几步后，${he} 大喊道`);
					r.push(Spoken(hostageActor, `"你为什么如此憎恨 ${V.arcologies[0].FSSubjugationistRace} 人？！他们是一个伟大的种族，能够拥有最崇高的爱！你怎么敢说——"`));
					r.push(`雇佣兵队长迅速捂住了 ${him} 的嘴。"抱歉，我之前就警告过你 ${he} 很难对付。当你解除 ${him} 的束缚时，请小心一点，我不希望我最好的雇主出什么事，" 他说着，和同伴们走出了你顶层的公寓，只留下你和那个暴怒的 ${hostageActor.slaveName}。${He} 看起来和你记忆中一样，但 ${he} 的行为却完全不像你曾经认识的那个 ${girl}。很显然，${he} 的将来可能会给你带来麻烦。`);
				}
				break;
			case "Racial Supremacism":
				if (V.seePreg !== 0) {
					hostageActor.pregType = setPregType(hostageActor);
					WombInit(hostageActor);
					WombFatherRace(hostageActor, (V.arcologies[0].FSSubjugationistRace !== 0)
						? V.arcologies[0].FSSubjugationistRace
						: App.Utils.getRaceArrayWithoutParamRace(V.arcologies[0].FSSupremacistRace).random()
					);
				}
				if (V.rival.duration <= 5) {
					r.push(`一看到你，${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部，`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"谢谢……谢谢……"`));
					r.push(`你轻轻环抱住 ${him}，并给你一个温暖的拥抱。 ${He}'和你记忆中的几乎一样 ${him}, 尽管举止略显古怪，浑身布满伤疤。`);
					hostageActor.weight = 0;
					hostageActor.muscles = 0;
					if (hostageActor.health.health > -20) {
						setHealth(hostageActor, 0, Math.max(hostageActor.health.shortDamage, 10), Math.max(hostageActor.health.longDamage, 10), 0, 100);
					}
					hostageActor.custom.tattoo = "$He，留下了轻微的疤痕。";
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName}走进你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部`);
					} else {
						r.push(`chest`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"谢……谢……"`));
					r.push(`你轻轻地将 ${his} 将瘦削的身体拥入令人安心的怀抱。 ${He}'和你记忆中的几乎一样 ${him}, 虽然更瘦了，举止古怪，身上满是伤痕。`);
					hostageActor.weight = -20;
					hostageActor.muscles = -20;
					if (hostageActor.health.health > -40) {
						setHealth(hostageActor, 0, Math.max(hostageActor.health.shortDamage, 20), Math.max(hostageActor.health.longDamage, 20), 1, 100);
					}
					hostageActor.custom.tattoo = "$He。";
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName}蹒跚着走进你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部`);
					} else {
						r.push(`chest`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"谢……"`));
					r.push(`你轻轻地将 ${his} 将骨瘦如柴的身体拥入令人安心的怀抱，不过你忍不住觉得 ${his}`);
					if (V.seePreg !== 0) {
						r.push(`swollen`);
					} else {
						r.push(`caved-in`);
					}
					r.push(`肚子贴上了你自己的肚子。 ${He}'和你记忆中的几乎一样 ${him}，尽管更瘦了，`);
					if (V.seePreg !== 0) {
						r.push(`pregnant,`);
					}
					r.push(`表现得非常古怪，身上布满了伤疤。`);
					hostageActor.weight = -50;
					hostageActor.muscles = -50;
					if (hostageActor.health.health > -60) {
						setHealth(hostageActor, -10, 25, Math.max(hostageActor.health.longDamage, 25), 2, 100);
					}
					hostageActor.custom.tattoo = "$He。";
				} else if (V.rival.duration <= 20) {
					r.push(`一看到你，${hostageActor.slaveName}试图跌跌撞撞地走进你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部`);
					} else {
						r.push(`chest`);
					}
					r.push(`但只痛苦地走了几步便瘫倒在地。你轻轻抱起虚弱的${his}，`);
					if (V.seePreg !== 0) {
						r.push(`bloated`);
					} else {
						r.push(`sickly`);
					}
					r.push(`身体，并给予安慰的拥抱。一个短促的`);
					r.push(Spoken(hostageActor, `"谢……"`));
					r.push(`逃走了 ${his}疲惫的嘴唇。 ${He}和你记忆中的几乎一样 ${him}，尽管瘦骨嶙峋，`);
					if (V.seePreg !== 0) {
						r.push(`pregnant,`);
					}
					r.push(`表现得非常古怪，全身布满了伤疤。`);
					hostageActor.weight = -100;
					hostageActor.muscles = -75;
					if (hostageActor.health.health > -80) {
						setHealth(hostageActor, -20, 30, Math.max(hostageActor.health.longDamage, 30), 3, 100);
					}
					hostageActor.custom.tattoo = "$He has heavy scarring all over 他的身体在对手的统治下遭受殴打。";
				} else {
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。"VIP已获救但...${He} 不完整。"`);
					r.push(`看到 ${him}，很明显 ${hostageActor.slaveName}已经彻底损坏了。你召唤雇佣兵队长将 ${him}交给你。抱着 ${him}，很明显，可怜的${girl}已经奄奄一息。佣兵队长再次道歉。"抱歉，我们发现${him}就是这样。" 我很抱歉，" 他说道，随即和他的手下离开你的顶层公寓，留下你和昏迷的 ${hostageActor.slaveName}. ${He} 看起来和你记忆中一样，只是瘦弱、伤痕累累,`);
					if (V.seePreg !== 0) {
						r.push(`破损，而且怀孕了。`);
					} else {
						r.push(`和破损的。`);
					}
					r.push(`Although, if ${he}能挺过这一关，${he}'将永远忠于你。`);
					applyMindbroken(hostageActor, hostageActor.intelligence);
					hostageActor.weight = -100;
					hostageActor.muscles = -100;
					if (hostageActor.health.health > -100) {
						setHealth(hostageActor, -40, 30, Math.max(hostageActor.health.longDamage, 30), 4, 100);
					}
					hostageActor.custom.tattoo = "$He has intense scarring all over 他的身体在对手的统治下遭受殴打。";
				}
				break;
			case "Repopulation Focus":
				setHealth(hostageActor, 50, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 5);
				WombFlush(hostageActor);
				if (V.rival.duration <= 5) {
					r.push(`一看到你，${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部，`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"他们拿走了我的卵子！"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'……正如你所记得的那样，不过医学扫描显示， ${his} 卵巢中完全没有卵细胞。`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你，${hostageActor.slaveName} 谨慎地靠近，不确定 ${he} 是否应该这么做。你将 ${him} 拉入你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部`);
					} else {
						r.push(`chest`);
					}
					r.push(`当${he}崩溃哭泣时。`);
					r.push(Spoken(hostageActor, `"他们夺走了我的生育能力！"`));
					r.push(`${He}'……正如你所记得的那样，不过医学扫描显示， ${his} 卵巢中完全没有卵细胞。`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你，${hostageActor.slaveName} shifts ${his}来回踱步，不确定该如何看待你。当你向前迈步时，${he} 战战兢兢地靠近。一旦 ${he}距离足够近${he} 说`);
					r.push(Spoken(hostageActor, `"你不必担心让我怀孕，我是不育的！"`));
					r.push(`带着一个眨眼。而 ${he}看起来和你记忆中的一样，${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					r.push(`一看到你，${hostageActor.slaveName} shifts ${his} weight back and forth， unsure of what to make of you. As you step forward，${he}迅速后退几步。走了几步之后，${he} 直截了当地说`);
					r.push(Spoken(hostageActor, `"我不会让你用孩子毁了我的身体！"`));
					r.push(`而 ${he} 看起来和你记忆中一样，${he} 肯定不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "这一个的阴唇相当突出 ${him}，你最好做好准备。我们这就进来了。"`);
					r.push(`一看到你，${hostageActor.slaveName} 的眼中充满了明显的憎恨。当你向前走时，${he} 站在 ${his} 的地面上。走了几步后，${he} 大喊道`);
					r.push(Spoken(hostageActor, `"离我远点，你这个变态！我的身体从未被孩子玷污，也永远不会！我了解你这种人！你想做的只是看着我的肚子因——而隆起"`));
					r.push(`佣兵队长迅速堵住${him}的嘴，"很抱歉，我确实警告过你${he}很难对付。解开${him}时请小心，${he}可能会做出蠢事，" 他一边说着，一边和同伴们走出你的顶层公寓，只留下你和那个暴怒的 ${hostageActor.slaveName}. ${He} 看起来和你记忆中一样，但 ${he} 的行为完全不像你以前认识的 ${girl}。很可能会发现 ${he}'ll 会在将来给你带来麻烦，尤其是考虑到 ${his} 对怀孕充满憎恨。"`);
				}
				break;
			case "Eugenics":
				setHealth(hostageActor, 50, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 20);
				if (V.seeHyperPreg !== 1) {
					if (V.rival.duration <= 5) {
						r.push(`一看到你，${hostageActor.slaveName} dives into your`);
						if (V.PC.boobs >= 650) {
							r.push(`丰满的胸部，`);
						} else {
							r.push(`chest,`);
						}
						r.push(`sobbing,`);
						r.push(Spoken(hostageActor, `"他们往我体内注入了精液！我觉得我怀孕了！"`));
						r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'……正如你所记得的那样，不过医学扫描显示， ${he} 正在携带 ${pregNumberName(hostageActor.pregType, 2)}.`);
					} else if (V.rival.duration <= 10) {
						r.push(`一看到你，${hostageActor.slaveName} 谨慎地靠近，不确定 ${he} 是否应该这么做。你将 ${him} 拉入你的`);
						if (V.PC.boobs >= 650) {
							r.push(`丰满的胸部`);
						} else {
							r.push(`chest`);
						}
						r.push(`as ${he}，她崩溃地哭了起来， ${his} 圆滚滚的腹部紧贴着你的。`);
						r.push(Spoken(hostageActor, `"他们让我怀孕了！"`));
						r.push(`${He}'……正如你所记得的那样，不过医学扫描显示， ${he} is carrying ${pregNumberName(hostageActor.pregType, 2)}.`);
					} else if (V.rival.duration <= 15) {
						r.push(`一看到你，${hostageActor.slaveName} shifts ${his} 怀孕的身躯来回摆动，不确定该如何对待你。当你向前迈步时，${he} 战战兢兢地靠近。当${he} 足够接近时，${he} 说`);
						r.push(Spoken(hostageActor, `"求你别把他们从我身边夺走，我爱他们。.."`));
						r.push(`而 ${he} 看上去和你记忆中一样，只是怀孕得相当明显, ${he} 肯定不再这么认为了。`);
					} else if (V.rival.duration <= 20) {
						r.push(`一看到你，${hostageActor.slaveName} shifts ${his} 怀孕的身躯来回摆动，不确定该如何对待你。当你向前迈步时，${he} 谨慎地后退。走了几步后，${he} 直截了当地说`);
						r.push(Spoken(hostageActor, `"我不会让他们伤害你们的！"`));
						r.push(`当${he}遮住${his}怀孕的肚子。虽然${he}看起来和你记忆中一样，只是怀孕得非常明显，${he}肯定不再这么想了。`);
					} else {
						hostageActor.trust = 80;
						r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "这一个的阴唇相当突出 ${him}, you better ready yourself. We're coming in now."`);
						r.push(`一看到你，${hostageActor.slaveName} 的眼中充满了明显的憎恨。当你向前走时，${he} 站在 ${his} 的地面上。走了几步后，${he} 大喊道`);
						r.push(Spoken(hostageActor, `"离我远点，你这个病态的混蛋！你怎么敢从一个女人身上夺走她的目的！如果你敢碰我的宝宝，我就他妈的杀了你！"`));
						r.push(`雇佣兵队长迅速捂住${him}的嘴，"很抱歉，我确实警告过你${he}很难对付。解开${him}时请小心，${he}可能会做出蠢事，" 他一边说着，一边和同伴们走出你的顶层公寓，只留下你和那个暴怒的 ${hostageActor.slaveName}。${He} 看起来和你记忆中一样，但 ${he} acts nothing like the ${girl} 你以前认识的。很可能会发现 ${he}'将来会给你带来麻烦，尤其是当${he}意识到${his}的孩子们没有't follow ${him}这里。`);
					}
				} else {
					if (V.rival.duration <= 5) {
						r.push(`一看到你，${hostageActor.slaveName} dives into your`);
						if (V.PC.boobs >= 650) {
							r.push(`丰满的胸部，`);
						} else {
							r.push(`chest,`);
						}
						r.push(`sobbing,`);
						r.push(Spoken(hostageActor, `"它们充满了精液！我觉得我怀孕了！"`));
						r.push(`你轻轻环抱住 ${him} 在一个令人安心的拥抱中，但你不禁注意到 ${his} 的肚子鼓得多么厉害。${He} 和你记忆中一模一样，也许稍微壮实了一些，但医疗扫描令人恐惧地显示， ${he} 正怀着二十多个婴儿在 ${his} womb.`);
					} else if (V.rival.duration <= 10) {
						r.push(`一看到你, ${hostageActor.slaveName} 小心翼翼地靠近，不确定 ${he} 是否应该。你试图将 ${him} 拉入你的怀抱中。`);
						if (V.PC.boobs >= 650) {
							r.push(`丰满的胸部，`);
						} else {
							r.push(`chest,`);
						}
						r.push(`但${his}巨大的孕肚阻止了你。当${he}泪流满面时，${he}呻吟着`);
						r.push(Spoken(hostageActor, `"我的子宫好满……"`));
						r.push(`${He} 和你记忆中的几乎一样 ${him}，除了 ${his} 巨大的孕肚，医学扫描显示其中怀有二十多个孩子。`);
					} else if (V.rival.duration <= 15) {
						r.push(`一看到你, ${hostageActor.slaveName} 摆动着 ${his} 非常明显的怀孕腹部，不确定该如何面对你。当你向前走时，${he} 犹豫地靠近。一旦 ${he} 足够靠近，${his} 骇人的巨大肚子撞上你自己的肚子，${he} 说道`);
						r.push(Spoken(hostageActor, `"被塞满生命的感觉真好。你会让我享受这一刻的，对吧？"`));
						r.push(`而 ${he} 看起来和你记忆中一样，只是肚子大得惊人。, ${he}肯定不再这么想了。一次体检，让${his}感到愉悦，揭示了${his} 过度充盈的子宫里容纳了近二十四个孩子。`);
					} else if (V.rival.duration <= 20) {
						r.push(`一看到你, ${hostageActor.slaveName} shifts ${his}巨大的怀孕身躯来回晃动，不确定该如何对待你。当你向前走时，${he}小心翼翼地后退。走了几步后，${he} bluntly says`);
						r.push(Spoken(hostageActor, `"除非你想再往我肚子里塞孩子，否则退后！"`));
						r.push(`as ${he}试图遮住${his}超大号的怀孕肚子。而${he} 看起来和你记忆中的一样，只是怀孕得异常骇人, ${he} certainly doesn't think the same anymore. A medical exam, much to ${his}感到欣喜，揭示了${his} 快要撑破的子宫里装着近二十个孩子。`);
					} else {
						hostageActor.trust = 80;
						r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "这一个的阴唇相当突出 ${him}, you better ready yourself. We're coming in now."`);
						r.push(`一看到你，${hostageActor.slaveName} 的眼中充满了明显的憎恨。当你向前走时，${he} 站在 ${his} 的地面上。走了几步后，${he} 大喊道`);
						r.push(Spoken(hostageActor, `"离我远点，你这个病态的混蛋！你怎么敢偷走一个女人的目的！我会让你看看！我希望我的新怀孕能让我在你他妈的面前爆开！"`));
						r.push(`佣兵队长迅速堵住了 ${him}的嘴。"对不起，我之前警告过你，${he}很难对付。当你解除${him}, ${he}的束缚时，请小心，${He}可能会做出一些愚蠢的事情。此外，当我们突袭那个弧形建筑时，我们看到了一些令人作呕的东西。有些女孩看起来像是怀孕了大象，或者腹部布满了肿块和凸起。${his}的子宫里可能藏着什么可怕的东西，只是让你知道，"他说着，和同伴们走出了你顶层的公寓，只留下你和那个暴怒的${hostageActor.slaveName}. ${He} 看起来和你记忆中的一样，除了 ${his}，一个显眼的啤酒肚，但${he} acts nothing like the ${girl} you used to know. Odds are high that ${he}'将来会给你带来麻烦，尤其是如果 ${he} 说的是实话，关于潜伏在 ${his} womb.`);
					}
				}
				break;
			case "Gender Radicalism":
				setHealth(hostageActor, 60, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 20);
				if (V.rival.duration <= 5) {
					r.push(`一看到你，${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部，`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"他们表现得非常奇怪！"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He} 和你记忆中的一模一样，只是对你更依恋了一些。`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你，${hostageActor.slaveName} 谨慎地靠近，不确定 ${he} 是否应该这么做。你将 ${him} 拉入你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部`);
					} else {
						r.push(`chest`);
					}
					r.push(`当${he}崩溃哭泣时。`);
					r.push(Spoken(hostageActor, `"你会像他们那样对我好吗？"`));
					r.push(`${He}'和你记忆中的一模一样，只是对你更依恋了一些。`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} 不停地左右移动着 ${his} 的体重, 不确定该如何对待你。当你向前走时, ${he} 战战兢兢地靠近。当 ${he} 足够接近时, ${he} 问道`);
					r.push(Spoken(hostageActor, `"你也会爱我吗？"`));
					r.push(`而 ${he} 看起来和你记忆中的一样, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his}左右摇晃着，不确定该如何看待你。当你向前迈步时，${he}迅速后退几步。走了几步之后，${he}粗暴地喊道`);
					r.push(Spoken(hostageActor, `"离我远点，你这个强奸犯！"`));
					r.push(`而 ${he} 看起来和你记忆中一样，${he} 肯定不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "这一位身上相当有股子冲劲 ${him}, you better ready yourself. We're coming in now."`);
					r.push(`一看到你，${hostageActor.slaveName} 的眼中充满了明显的憎恨。当你向前走时，${he} 站在 ${his} 的地面上。走了几步后，${he} 大喊道`);
					r.push(Spoken(hostageActor, `"离我远点，你这个病态的混蛋！阴道是用来做爱的，不是肛门！你敢靠近我的屁股——"`));
					r.push(`The mercenary captain quickly gags ${him}, "很抱歉，我确实警告过你${he}很难对付。解开${him}时请小心，${he}可能会做出蠢事，" 他一边说着，一边和同伴们走出你的顶层公寓，只留下你和那个暴怒的 ${hostageActor.slaveName}. ${He} 看起来和你记忆中一样，但 ${he} acts nothing like the ${girl} you used to know. Odds are high that ${he}'鉴于${his}对${girl}的看法，将来会给你带来麻烦在社会中的位置。`);
				}
				break;
			case "Gender Fundamentalism":
				setHealth(hostageActor, 20, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 20);
				if (V.rival.duration <= 5) {
					r.push(`一看到你，${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部，`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"他们对我的屁股做了如此可怕的事情！"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He} 和你记忆中的一模一样，只是对肛交有点好奇。`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你，${hostageActor.slaveName} 谨慎地靠近，不确定 ${he} 是否应该这么做。你将 ${him} 拉入你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部`);
					} else {
						r.push(`chest`);
					}
					r.push(`当${he}崩溃哭泣时。`);
					r.push(Spoken(hostageActor, `"他们弄破了我的屁股！"`));
					r.push(`${He}和你记忆中的一模一样，只是少了${his}那松弛的臀部。`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你，${hostageActor.slaveName} shifts ${his} weight back and forth， unsure of what to make of you. As you step forward，${he} hesitatingly approaches. Once ${he} is close enough ${he} says`);
					r.push(Spoken(hostageActor, `"你想操我的屁股吗？`));
					if (V.seeDicks !== 0) {
						r.push(`也许摸摸我的阴茎？`);
					}
					r.push(Spoken(hostageActor, `" 而 ${he} 看起来和你记忆中的一样，除了 ${his}非常松垮的屁股眼${(V.seeDicks !== 0) ? ` and minuscule dick` : ``}, ${he} 肯定不再这么认为了。`));
				} else if (V.rival.duration <= 20) {
					hostageActor.trust = 60;
					r.push(`一看到你，${hostageActor.slaveName} shifts ${his} weight back and forth， unsure of what to make of you. As you step forward，${he} quickly steps back. After several steps，${he} bluntly says`);
					r.push(Spoken(hostageActor, `"滚开，你这个操屄的家伙，奴隶的屁股就是用来猛干的！"`));
					r.push(`在挥动之前露出${his}张开的屁股眼。当${he} 看起来和你记忆中的一样，除了 ${his}张开的肛门${(V.seeDicks !== 0) ? `, tiny cock, and testicles` : ``}, ${he} 肯定不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "这一个相当有活力，你最好做好准备。`);
					if (V.seeDicks !== 0) {
						r.push(`${He}'我们觉得它一路上都硬得像石头 ${he}可能塞着什么东西${his} 后面。不管是什么，都不危险。`);
					}
					r.push(`我们现在就进来了。"`);
					r.push(`一看到你，${hostageActor.slaveName} 的眼中充满了明显的憎恨。当你向前走时，${he} 站在 ${his} 的地面上。走了几步后，${he} 大喊道`);
					r.push(Spoken(hostageActor, `"离我远点，你这个变态混蛋！ 屁眼才是更优越的性器官！"`));
					if (V.seeDicks !== 0) {
						r.push(`${He} 快速活动着 ${his} 做几次凯格尔运动，然后把一大股精液喷到你的鞋上。`);
					} else {
						r.push(`${He} 吐在你的鞋子上。`);
					}
					r.push(`雇佣兵队长迅速拉住 ${him} ，"对不起，我之前警告过你 ${he} was a handful. Please be careful when you unbind ${him}, ${he} 可能会做出愚蠢的事情，" 他说着，和同伴们走出了你顶层的公寓，只留下你和那个暴怒的 ${hostageActor.slaveName}. ${He} 看起来和你记忆中一模一样${(V.seeDicks !== 0) ? `, save for ${his} working cock and balls` : ``}, but ${he} acts nothing like the ${girl} you used to know. Odds are high that ${he}以后会给你带来麻烦，考虑到 ${his} 喜欢把东西塞进屁股里的癖好。`);
				}
				break;
			case "Paternalism":
				if (V.rival.duration <= 5) {
					r.push(`一看到你，${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部，`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"谢谢……谢谢……"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'和你记忆中的几乎一样 ${him}, 尽管举止略显古怪，身上满是穿孔和纹身。`);
					hostageActor.weight = 0;
					if (hostageActor.health.health > -20) {
						setHealth(hostageActor, 0, Math.max(hostageActor.health.shortDamage, 10), Math.max(hostageActor.health.longDamage, 10), 0, 70);
					}
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} 尽力爬向你。你扶起 ${him} 进入你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部`);
					} else {
						r.push(`chest`);
					}
					r.push(`当 ${he} 哭泣时`);
					r.push(Spoken(hostageActor, `"谢……谢……"`));
					r.push(`你轻轻地将 ${his} 将瘦削的身体拥入令人安心的怀抱。 ${He}'和你记忆中的几乎一样 ${him}, 只是瘦了些，举止古怪，身上满是穿孔和纹身。`);
					hostageActor.weight = -20;
					hostageActor.muscles = -20;
					if (hostageActor.health.health > -40) {
						setHealth(hostageActor, 0, Math.max(hostageActor.health.shortDamage, 20), Math.max(hostageActor.health.longDamage, 20), 0, 80);
					}
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} tries to crawl to you. You help ${him} into your`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部`);
					} else {
						r.push(`chest`);
					}
					r.push(`as ${he} 哭泣。你轻柔地抽出 ${his} 骨瘦如柴的身体拥入安慰的怀抱，不过你忍不住注意到好几处 ${his} 肋骨骨折了。 ${He}'s barely recognizable; 瘦了许多，举止十分古怪，身上满是穿孔和纹身。`);
					hostageActor.weight = -50;
					hostageActor.muscles = -50;
					if (hostageActor.health.health > -60) {
						setHealth(hostageActor, -10, 25, Math.max(hostageActor.health.longDamage, 25), 1, 90);
					}
				} else if (V.rival.duration <= 20) {
					r.push(`被放进你的办公室后，${hostageActor.slaveName}蜷缩成胎儿姿势，开始抽泣。你扶着${him}进入你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部`);
					} else {
						r.push(`chest`);
					}
					r.push(`as ${he} 坑iful地挣扎。你轻柔地抽出 ${his} 瘦削的身体揽入令人安心的怀抱，并喊道 ${his} 的名字，意识到 ${he} 是盲的。 ${He} 立刻平静下来，向你靠得更近。 ${He}'s barely recognizable; 瘦得皮包骨，举止十分古怪，浑身布满穿孔和纹身。`);
					hostageActor.weight = -100;
					hostageActor.muscles = -80;
					if (hostageActor.health.health > -80) {
						setHealth(hostageActor, -20, 30, Math.max(hostageActor.health.longDamage, 30), 1, 100);
					}
				} else {
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "VIP recovered but... I'm so sorry..."`);
					r.push(`你立刻因跟随佣兵部队进入办公室的气味而感到作呕。你起身准备斥责他们为何将这气味带进来，但当你意识到气味的来源时，你停下了。一个装着${hostageActor.slaveName}被扭曲、残 mutilated、inked和pierced身体的箱子。佣兵们自行退了出去，而你则仔细对眼前这具一动不动、没有四肢的身体进行生物特征扫描。${He}还活着，但仅存一线生机，脑部扫描显示活动迹象极少。你叫来一些仆人将${him}清理干净，希望这或许能将${him}从${his}的昏迷状态中唤醒。内心深处，你明白你曾经认识的${girl}已被彻底扭曲和摧毁；再也回不到从前了。`);
					applyMindbroken(hostageActor, hostageActor.intelligence);
					if (hostageActor.health.health > -100) {
						setHealth(hostageActor, -40, 30, Math.max(hostageActor.health.longDamage, 30), 2, 100);
					}
					hostageActor.weight = -100;
					hostageActor.muscles = -100;
				}
				break;
			case "Degradationism":
				setHealth(hostageActor, 60, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 0);
				if (V.rival.duration <= 5) {
					r.push(`一看到你，${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部，`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"他们表现得非常奇怪！"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He} 和你记忆中的一模一样，只是对你更依恋了一些。`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你，${hostageActor.slaveName} 谨慎地靠近，不确定 ${he} 是否应该这么做。你将 ${him} 拉入你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部`);
					} else {
						r.push(`chest`);
					}
					r.push(`当${he}崩溃哭泣时。`);
					r.push(Spoken(hostageActor, `"你会像他们那样对我好吗？"`));
					r.push(`${He}'和你记忆中的一模一样，只是对你更依恋了一些。`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} 不停地左右移动着 ${his} 的体重, 不确定该如何对待你。当你向前走时, ${he} 战战兢兢地靠近。当 ${he} 足够接近时, ${he} 问道`);
					r.push(Spoken(hostageActor, `"你也会爱我吗？"`));
					r.push(`而 ${he} 看起来和你记忆中的一样, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					r.push(`一看到你，${hostageActor.slaveName} shifts ${his} weight back and forth， unsure of what to make of you. As you step forward，${he} quickly steps back. After several steps，${he} bluntly says`);
					r.push(Spoken(hostageActor, `"离我远点，你这个强奸犯！"`));
					r.push(`而 ${he} 看起来和你记忆中一样，${he} 肯定不再这么想了。`);
				} else {
					hostageActor.trust = 100;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "这一位身上相当有股子冲劲 ${him}, you better ready yourself. We're coming in now."`);
					r.push(`一看到你，${hostageActor.slaveName} 的眼中充满了明显的憎恨。当你向前走时，${he} 站在 ${his} 的地面上。走了几步后，${he} 大喊道`);
					r.push(Spoken(hostageActor, `"离我远点，你这个病态的混蛋！我见过你对你的 ${girl} 做过什么！你病态！病态！你不要——"`));
					r.push(`佣兵队长迅速捂住${him}的嘴，"很抱歉，我确实警告过你${he}很难对付。解开${him}时请小心，${he}可能会做出蠢事，" 他说着，和同伴们走出了你的顶层公寓，只留下你和那个暴怒的${hostageActor.slaveName}。${He}看起来和你记忆中的一样，`);
					if (V.seePreg !== 0) {
						r.push(`减去 ${his} 圆润的腹部，`);
					}
					r.push(`but ${he} acts nothing like the ${girl} you used to know. Odds are high that ${he}'会给你将来带来麻烦，因为 ${he} 打算处处削弱你。`);
				}
				break;
			case "Body Purism":
				setHealth(hostageActor, 0, Math.max(hostageActor.health.shortDamage, 15), Math.max(hostageActor.health.longDamage, 15), 0, 20);
				if (V.rival.duration <= 5) {
					r.push(`一看到你，${hostageActor.slaveName}试图跳入你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部。`);
					} else {
						r.push(`胸口。`);
					}
					r.push(`${his}巨大的${hostageActor.boobs}cc假胸的重量压得你喘不过气。你尽力拥抱${him}，而${he}抽泣着`);
					r.push(Spoken(hostageActor, `"看看他们对我的胸部做了什么！ They ruined it!"`));
					r.push(`${He} 看起来和你记忆中的差不多，只是少了 ${his} 巨大的箱子，当然。`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} 应该。你拉 ${his} 巨大 ${hostageActor.boobs}cc 假乳房进入你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部`);
					} else {
						r.push(`chest`);
					}
					r.push(`当${he}崩溃哭泣时。`);
					r.push(Spoken(hostageActor, `"为什么这对巨乳感觉这么舒服？!"`));
					r.push(`${He} 看起来和你记忆中的差不多，只是少了 ${his} 巨大的胸部当然。`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你，${hostageActor.slaveName} shifts ${his} 巨大的重量来回晃动，不确定该如何看待你。当你向前走时，${he} 试图靠近，却在……的重量下摔倒在地 ${his} 荒谬 ${hostageActor.boobs}cc 假乳房。你跪在 ${him}，一只手放在 ${his} 巨大的假臀部，${he} 询问`);
					r.push(Spoken(hostageActor, `"Do you like them? 我觉得它们应该更大。.."`));
					r.push(`这 ${girl} 你曾经认识的人在这些植入物下几乎认不出来，而且 ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					r.push(`${hostageActor.slaveName}庞大的身躯被安置在你的办公室里。看到你后，${hostageActor.slaveName}在${his}的${hostageActor.boobs}cc植入物上左右挪动${his}的重心，不知该如何看待你。当你走上前时，${he}尖叫起来`);
					r.push(Spoken(hostageActor, `"别弄爆我的植入物！"`));
					r.push(`这 ${girl} 你曾经认识的人在这些植入物下几乎认不出来，而且 ${he} 肯定不再这么认为了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "We got a problem sir. ${He}， um，装不下……我们可以试着从顶层公寓阳台把${him}带进来，但我'd 担心弄坏东西。"`);
					r.push(`一旦 ${hostageActor.slaveName}'的巨大身躯已安全待在顶层公寓里，你终于能仔细打量 ${him}. 一看到你，${hostageActor.slaveName}'s eyes fill with a distinct hatred. As you step forward，${he} begins to let out a low growl. After several steps，${he} 喊道`);
					r.push(Spoken(hostageActor, `"离我远点，你这个变态混蛋！ Flat girls are trash! 真男人就喜欢又大又假的奶子和屁股！ You're sick! SICK! Don't you-"`));
					r.push(`The mercenary captain quickly gags ${him}, "很抱歉，我之前确实警告过你 ${he} 可是个难缠的家伙。"他轻拍着${his}那畸形的乳房，添加了"'Least ${he} won't be going anywhere." 他和同伴们离开了你的顶层公寓，留下你和暴怒的 ${hostageActor.slaveName}. 这 ${girl} 你曾经认识的人在这些植入物下几乎认不出来，而且 ${he}肯定不再这么想了。可能性很大，${he}'ll 将来会给你带来麻烦，前提是你能找到一位医生，把那些荒唐的植入物从 ${his}曾经平坦的胸部。或者你可以留下${him}作为无法移动的装饰品，尽管植入物显然已经过时了。`);
				}
				break;
			case "Transformation Fetishism":
				setHealth(hostageActor, 60, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 10);
				if (V.rival.duration <= 5) {
					r.push(`一看到你，${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部，`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"他们跟我说了关于你一些可怕的事情！"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}和你记忆中的一模一样。`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你，${hostageActor.slaveName} 谨慎地靠近，不确定 ${he} 是否应该这么做。你将 ${him} 拉入你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部`);
					} else {
						r.push(`chest`);
					}
					r.push(`当${he}崩溃哭泣时。`);
					r.push(Spoken(hostageActor, `"你不会强行把植入物塞进我身体里，对吧？" 虽然${he}看起来和你记忆中的一样，但${he}肯定不再这么想了。`));
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你，${hostageActor.slaveName} shifts ${his} weight back and forth， unsure of what to make of you. As you step forward，${he} hesitatingly approaches. Once ${he} is close enough ${he}声明`);
					r.push(Spoken(hostageActor, `"请不要把我做成充气娃娃……"`));
					r.push(`而 ${he} 看起来和你记忆中的一样, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					r.push(`一看到你，${hostageActor.slaveName} shifts ${his} weight back and forth， unsure of what to make of you. As you step forward，${he} quickly steps back. After several steps，${he}尖叫`);
					r.push(Spoken(hostageActor, `"Keep away from me! 我可不想胸前挂两个气球！"`));
					r.push(`而 ${he} 看起来和你记忆中一样，${he} 肯定不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "This one'${him}身上颇有几分劲头，你最好做好准备。我们're coming in now."`);
					r.push(`一看到你，${hostageActor.slaveName} 的眼中充满了明显的憎恨。当你向前走时，${he} 站在 ${his} 的地面上。走了几步后，${he} 大喊道`);
					r.push(Spoken(hostageActor, `"离我远点，你这个变态混蛋！ 我'见过你对你的姑娘们做了什么！给她们塞满硅胶和植入物之类的鬼东西！别't you ever THINK abou-"`));
					r.push(`雇佣兵队长迅速捂住 ${him} 的嘴，"对不起，我之前警告过你 ${he} 很难对付。当你解开 ${him} 的束缚时，请小心，${he} 可能会做出一些愚蠢的事情，" 他说着，和同伴们走出了你的顶层公寓，只留下你和那个暴怒的 ${hostageActor.slaveName}。${He} 看起来和你记忆中一样，但 ${he} 的行为却和你曾经认识的 ${girl} 完全不同。考虑到 ${his} 对植入物的憎恨，${he} 以后很可能会给你带来麻烦。`);
				}
				break;
			case "Youth Preferentialism":
				setHealth(hostageActor, 60, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 10);
				if (V.rival.duration <= 5) {
					r.push(`一看到你，${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部，`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"这个老${woman2}试图让我当${his2}的宠物！"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你，${hostageActor.slaveName} 谨慎地靠近，不确定 ${he} 是否应该这么做。你将 ${him} 拉入你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部`);
					} else {
						r.push(`chest`);
					}
					r.push(`当${he}崩溃哭泣时。`);
					r.push(Spoken(hostageActor, `"他们逼我和一个老妇人亲热！"`));
					r.push(`${He}和你记忆中的一模一样。`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} 不停地左右移动着 ${his} 的体重, 不确定该如何对待你。当你向前走时, ${he} 战战兢兢地靠近。当 ${he} 足够接近时, ${he} 问道`);
					if (V.PC.visualAge >= 50) {
						r.push(Spoken(hostageActor, `"你一直都这么有魅力吗？"`));
					} else {
						r.push(Spoken(hostageActor, `"我能和几个熟女一起玩吗？"`));
					}
					r.push(`而 ${he} 看起来和你记忆中的一样, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					hostageActor.trust = 40;
					r.push(`一看到你，${hostageActor.slaveName} 不安地来回移动着 ${his} 的体重，不知道该如何面对你。当你向前走时，${he} 迅速后退。走了几步后，${he} 说道`);
					if (V.PC.visualAge >= 50) {
						r.push(Spoken(hostageActor, `"你知道吗，你比我还老……我喜欢这一点，"`), `带着一个眨眼的动作。`);
					} else if (V.PC.visualAge < 35) {
						r.push(Spoken(hostageActor, `"呸，你太年轻了。别碰我！"`));
					} else {
						r.push(Spoken(hostageActor, `"你能给我介绍个不错的熟女吗？"`));
					}
					r.push(`而 ${he} 看起来和你记忆中一样，${he} 肯定不再这么想了。`);
				} else {
					setHealth(hostageActor, 80, hostageActor.health.shortDamage, hostageActor.health.longDamage);
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "This one'${him}身上颇有几分劲头，你最好做好准备。我们're coming in now."`);
					r.push(`一看到你，${hostageActor.slaveName} 的眼中充满了明显的憎恨。当你向前走时，${he} 站在 ${his} 的地面上。走了几步后，${he} 大喊道`);
					r.push(Spoken(hostageActor, `"你他妈怎么敢把我和我的熟女拆散 ${wife2}！我进来的时候看到了你的生态建筑，它'真恶心。这么多年轻的${girlU}，你're sick, you hear me!? SI-"`));
					r.push(`佣兵队长迅速堵住${him}的嘴，"对不起，我之前就警告过你${he}很难对付。当你解除${him}的束缚时，请小心，${he}可能会做出一些愚蠢的事情，" 他说着，便和同伴们离开了你的顶层公寓，只留下你和那个暴怒的${hostageActor.slaveName}。${He}看起来和你记忆中一样，但${he}的行为却和你曾经认识的那个${girl}完全不同。很显然，${he}以后会给你带来麻烦，考虑到${his}对年轻人的憎恨。`);
				}
				break;
			case "Maturity Preferentialism":
				setHealth(hostageActor, 60, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 10);
				if (V.rival.duration <= 5) {
					r.push(`一看到你，${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部，`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"这个年轻的${girl2}一直骚扰我！"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你，${hostageActor.slaveName} 谨慎地靠近，不确定 ${he} 是否应该这么做。你将 ${him} 拉入你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部`);
					} else {
						r.push(`chest`);
					}
					r.push(`当${he}崩溃哭泣时。`);
					r.push(Spoken(hostageActor, `"他们逼我和一个年轻妓女亲热！"`));
					r.push(`${He}和你记忆中的一模一样。`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} 不停地左右移动着 ${his} 的体重, 不确定该如何对待你。当你向前走时, ${he} 战战兢兢地靠近。当 ${he} 足够接近时, ${he} 问道`);
					if (V.PC.visualAge < 35) {
						r.push(Spoken(hostageActor, `"你一直都这么有魅力吗？"`));
					} else {
						r.push(Spoken(hostageActor, `"我能和其他年轻女士们一起玩吗？"`));
					}
					r.push(`而 ${he} 看起来和你记忆中的一样, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					hostageActor.trust = 40;
					r.push(`一看到你，${hostageActor.slaveName} 不安地来回移动着 ${his} 的体重，不知道该如何面对你。当你向前走时，${he} 迅速后退。走了几步后，${he} 说道`);
					if (V.PC.visualAge < 35) {
						r.push(Spoken(hostageActor, `"你知道吗，你太年轻了……我喜欢这一点，"`), `带着一个眨眼的动作。`);
					} else if (V.PC.visualAge >= 50) {
						r.push(Spoken(hostageActor, `"恶心，你老得要死了。别碰我！"`));
					} else {
						r.push(Spoken(hostageActor, `"你能给我介绍一个不错的年轻 ${girl2}?"`));
					}
					r.push(`而 ${he} 看起来和你记忆中一样，${he} 肯定不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "This one'${him}身上颇有几分劲头，你最好做好准备。我们're coming in now."`);
					r.push(`一看到你，${hostageActor.slaveName} 的眼中充满了明显的憎恨。当你向前走时，${he} 站在 ${his} 的地面上。走了几步后，${he} 大喊道`);
					r.push(Spoken(hostageActor, `"你他妈怎么敢把我和我年轻的 ${wife2}! 我进来的时候看到了你的生态建筑，它'恶心死了。这么多老女人，你're sick, you hear me!? SI-"`));
					r.push(`佣兵队长迅速堵住${him}的嘴，"对不起，我之前就警告过你${he}很难对付。当你解除${him}的束缚时，请小心，${he}可能会做出一些愚蠢的事情，" 他说着，和同伴们走出了你顶层的公寓，只留下你和那个暴怒的${hostageActor.slaveName}。${He}看起来和你记忆中一样，但${he}的行为却和你以前认识的${girl}完全不同。很显然，${he}以后会给你带来麻烦，考虑到${his}对老年人的憎恨。`);
				}
				break;
			case "Petite Admiration":
				setHealth(hostageActor, -30, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 40);
				hostageActor.chem = 100;
				if (V.rival.duration <= 5) {
					r.push(`一看到你，${hostageActor.slaveName}试图跳入你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部。`);
					} else {
						r.push(`胸口。`);
					}
					r.push(`${his}巨大的${hostageActor.boobs}cc乳房的重量让你喘不过气来。你紧紧抱住${him}，尽你所能，双手陷入${his}柔软的臀部，而${he}则在抽泣`);
					r.push(Spoken(hostageActor, `"看看他们对我的胸和屁股做了什么！他们毁了它们！"`));
					r.push(`${He} 看起来和你记忆中的差不多，只是少了 ${his}当然还有巨大的资产。`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You pull ${his} massive ${hostageActor.boobs}cc breasts into your`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部`);
					} else {
						r.push(`chest`);
					}
					r.push(`当${he}崩溃哭泣时。`);
					r.push(Spoken(hostageActor, `"为什么这些肉气球感觉这么舒服？!"`));
					r.push(`${He} 看起来和你记忆中的差不多，只是少了 ${his}当然拥有大量资产。`);
				} else if (V.rival.duration <= 15) {
					r.push(`${hostageActor.slaveName}庞大的身躯被安置在你的办公室里。看到你后，${hostageActor.slaveName}在${his}的${hostageActor.boobs}cc乳房上左右挪动${his}的重心，弄得${his}微胖的身体和肥硕的屁股晃来晃去，不知该如何看待你。当你走上前时，${he}问道`);
					r.push(Spoken(hostageActor, `"你能把我的奶子弄大点吗？"`));
					r.push(`这 ${girl} 你过去认识的那个已经在那对硕大的奶子和 ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					r.push(`${hostageActor.slaveName}庞大的身躯被安置在你的办公室里。看到你后，${hostageActor.slaveName}在${his}的${hostageActor.boobs}cc植入物上左右挪动${his}的重心，弄得${his}丰满的身体和巨大的屁股晃来晃去，不知该如何看待你。当你走上前时，${he}尖叫起来`);
					r.push(Spoken(hostageActor, `"别拿走我的乳房！"`));
					r.push(`这 ${girl} 你过去认识的那个已经在那对无比巨大的奶子和 ${he} 肯定不再这么认为了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "我们遇到个问题，先生。${He}，呃，放不进去……我们可以试着从顶层公寓的阳台把${him}运进来，但我担心会弄坏东西。"`);
					r.push(`一旦 ${hostageActor.slaveName}'庞大的身躯安全地待在顶层公寓里，你终于好好打量了 ${him} 一番。一看到你，${hostageActor.slaveName}'s eyes fill with a distinct hatred. As you step forward, ${he} begins to let out a low growl. After several steps, ${he} shouts`);
					r.push(Spoken(hostageActor, `"离我远点，你这个病态的混蛋！平胸的女孩是垃圾！真正的男人喜欢大胸和屁股！你病态极了！病态极了！你不要——"`));
					r.push(`The mercenary captain quickly gags ${him}, "抱歉，我警告过你${he}是个难缠的家伙。" 他拍了拍 ${his} 怪诞的胸部，补充道："至少 ${he} 哪儿也去不了。" 他和他的那伙人离开了你的顶层公寓，留下你和那个暴怒挣扎的 ${hostageActor.slaveName}. 你对着贯穿其中的大量动作叹了口气 ${his} 荒谬的胸部、巨大的臀部和肥胖的身体。这具 ${girl} 你过去认识的那个人，在那堆皮肉和 ${he} 身体肯定不再那么想了。很有可能 ${he}'将来会给你带来麻烦，一旦 ${his} 身体会减掉这些重量。或者你可以让 ${him} 成为一个无法移动的装饰品，不过如此庞大的资产显然已经过时了。`);
				}
				break;
			case "Asset Expansionism":
				setHealth(hostageActor, 60, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 10);
				if (V.rival.duration <= 5) {
					r.push(`一看到你，${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部，`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"他们跟我说了关于你的那么多可怕的事情！"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你，${hostageActor.slaveName} 谨慎地靠近，不确定 ${he} 是否应该这么做。你将 ${him} 拉入你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部`);
					} else {
						r.push(`chest`);
					}
					r.push(`当${he}崩溃哭泣时。`);
					r.push(Spoken(hostageActor, `"你不会把我的胸部弄得很大吧？"`));
					r.push(`而 ${he} 看起来和你记忆中的一样, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} hesitatingly approaches. Once ${he} is close enough ${he} 恳求`);
					r.push(Spoken(hostageActor, `"求你别把我变成大胸怪物。.."`));
					r.push(`而 ${he} 看起来和你记忆中的一样, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					r.push(`一看到你，${hostageActor.slaveName} shifts ${his} weight back and forth， unsure of what to make of you. As you step forward，${he} quickly steps back. After several steps，${he} screams`);
					r.push(Spoken(hostageActor, `"离我远点！我不想有比身体更大的乳房！"`));
					r.push(`而 ${he} 看起来和你记忆中一样，${he} 肯定不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "这一位身上相当有股子冲劲 ${him}, you better ready yourself. We're coming in now."`);
					r.push(`一看到你，${hostageActor.slaveName} 的眼中充满了明显的憎恨。当你向前走时，${he} 站在 ${his} 的地面上。走了几步后，${he} 大喊道`);
					r.push(Spoken(hostageActor, `"离我远点，你这个病态的混蛋！我见过你对你的女孩们做了什么！给他们注射生长药物！你有没有想过-"`));
					r.push(`The mercenary captain quickly gags ${him}. "很抱歉，我确实警告过你${he}很难对付。解开${him}时请小心，${he}可能会做出蠢事，" 他一边说着，一边和同伴们走出你的顶层公寓，只留下你和那个暴怒的 ${hostageActor.slaveName}. ${He} 看起来和你记忆中一样，但 ${he} acts nothing like the ${girl} you used to know. Odds are high that ${he}'以后会给你带来麻烦，考虑到 ${his} 对巨大资产的憎恨。`);
				}
				break;
			case "Pastoralism":
				setHealth(hostageActor, 60, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 70);
				if (V.rival.duration <= 5) {
					r.push(`一看到你，${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部，`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"我从来没需要做这么多锻炼; 我累死了!"`));
					r.push(`你轻轻环抱住 ${his} 柔软的身体被你温柔地拥入怀中。 ${He} 正是如你所记得的那样。`);
					if (closer && hostageActor.actualAge <= 16 && hostageActor.boobs > 800) {
						r.push(`不过，她那对丰满的乳房正紧贴着你; 青春期对 ${him} 非常慷慨。`);
					}
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你，${hostageActor.slaveName} 谨慎地靠近，不确定 ${he} 是否应该这么做。你将 ${him} 拉入你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部，`);
					} else {
						r.push(`chest,`);
					}
					r.push(`感受着${his}胖乎乎身体下的肌肉，而${he}泪流满面。`);
					r.push(Spoken(hostageActor, `"你不会是让我去举铁吧？"`));
					r.push(`而 ${he}'比记忆中更瘦削，也结实了一些, ${his} 性格却一如既往。`);
					if (closer && hostageActor.actualAge <= 16 && hostageActor.boobs > 800) {
						r.push(`你不禁注意到那尺寸 ${his} 的乳房正紧贴着你; 青春期对 ${him} 非常慷慨。`);
					}
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你，${hostageActor.slaveName} shifts ${his} weight back and forth， unsure of what to make of you. As you step forward，${he} hesitatingly approaches. Once ${he} is close enough ${he} says`);
					r.push(Spoken(hostageActor, `"我再也不想变得那么重了……"`));
					r.push(`${He} 明显比你记忆中更瘦，肌肉也发达得多; ${he} 肯定也不再这么想了。`);
				} else if (V.rival.duration <= 20) {
					r.push(`一看到你，${hostageActor.slaveName} shifts ${his} weight back and forth， unsure of what to make of you. As you step forward，${he} quickly steps back. After several steps，${he} screams`);
					r.push(Spoken(hostageActor, `"Keep away from me! 我再也不想变成一头肥猪了！"`));
					r.push(`${He} 瘦削且肌肉极其发达，与那柔软、圆胖的 ${girl} you used to know; ${he} 肯定也不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "We have a problem, sir. This one is a fighter, ${he} already broke one of our guy'下巴。我们认为${he}被麻醉了'd and restrained enough to bring in. Please be ready."`);
					r.push(`一看到你，${hostageActor.slaveName} 的眼中充满了明显的憎恨。当你向前走时，${he} 站在 ${his} 的地面上。走了几步后，${he} 大喊道`);
					r.push(Spoken(hostageActor, `"离我远点，你这个变态混蛋！ 我'再也不会是一头奶牛了。不要'T YOU DARE TOUCH ME!"`));
					r.push(`雇佣兵队长被击退， ${he} 从 ${his} 的束缚中爆开，原本准备 gag ${him}。其余队员将武器对准 ${him}，迫使 ${him} 退后。${He} 在队长爬起来并离开你的顶层公寓时怒视着你，留下你和暴怒的 ${hostageActor.slaveName}。${He} 在 ${he} 离开办公室前往奴隶区，在门口停下时发出低吼。`);
					r.push(Spoken(hostageActor, `"我'会成为你的奴隶，但你're going to be sorry."`));
					r.push(`双手扶着门框，${he} 将其从墙上撕下。${He} 冷笑一声，皱眉瞪着你。${He} 瘦削且肌肉极其发达，与你曾经认识的那柔软、圆胖的 ${girl} 截然不同；${he} 当然也不再有同样的想法了。考虑到 ${he} 对你的仇恨以及 ${his} 可怕的力量，${his} 以后很可能会给你带来麻烦。`);
				}
				break;
			case "Cummunism":
				setHealth(hostageActor, -30, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 10);
				if (V.rival.duration <= 5) {
					r.push(`一看到你，${hostageActor.slaveName}试图跳入你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部。`);
					} else {
						r.push(`胸口。`);
					}
					r.push(`${his}巨大的${hostageActor.boobs}cc乳房的重量让你喘不过气来。你紧紧抱住${him}，尽你所能，双手陷入${his}柔软的臀部，而${he}则在抽泣`);
					r.push(Spoken(hostageActor, `"They made me fat! 我的乳头老是漏奶，停不下来！"`));
					r.push(`${He} 看起来和你记忆中的差不多，只是少了 ${his} 当然，是那对硕大丰满的奶子。`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You pull ${his} massive ${hostageActor.boobs}cc milky breasts into your`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部`);
					} else {
						r.push(`chest`);
					}
					r.push(`当${he}崩溃哭泣时。`);
					r.push(Spoken(hostageActor, `"他们为什么把我变成一头奶牛，我不明白。.."`));
					r.push(`${He} 看起来和你记忆中的差不多，只是少了 ${his} massive assets of course.`);
				} else if (V.rival.duration <= 15) {
					r.push(`${hostageActor.slaveName}庞大的身躯被安置在你的办公室里。看到你后，${hostageActor.slaveName}在${his}的${hostageActor.boobs}cc乳房上左右挪动${his}的重心，弄得${his}微胖的身体和肥硕的屁股晃来晃去，不知该如何看待你。当你走上前时，${he}问道`);
					r.push(Spoken(hostageActor, `"你能挤我吗？"`));
					r.push(`这 ${girl} 你从前认识的那个人被那一身肥肉遮得几乎认不出来了，还有 ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					hostageActor.trust = 40;
					r.push(`${hostageActor.slaveName}庞大的身躯被安置在你的办公室里。看到你后，${hostageActor.slaveName}在${his}的${hostageActor.boobs}cc乳房上左右挪动${his}的重心，弄得${his}肥胖的身体和巨大的屁股晃来晃去，不知该如何看待你。当你走上前时，${he}问道`);
					r.push(Spoken(hostageActor, `"我听说生个孩子能让我的奶水更好，你想试试吗？"`));
					r.push(`这 ${girl} 你从前认识的那个人在那对巨乳和肥胖的身躯下几乎认不出来了; ${he} 肯定也不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "We got a problem sir. ${He}， um， isn'装不下……我们可以试着从顶层公寓阳台把${him}带进来，但我'd 担心弄坏东西。"`);
					r.push(`一旦 ${hostageActor.slaveName}'的巨大身躯已安全待在顶层公寓里，你终于能仔细打量 ${him}. 一看到你，${hostageActor.slaveName}'s eyes fill with a distinct hatred. As you step forward，${he} begins to let out a low growl. After several steps，${he} shouts`);
					r.push(Spoken(hostageActor, `"离我远点，你这个变态混蛋！ Fit girls are trash! 真正的男人就喜欢又大又软的身体！ You're sick! SICK! Don't you —"`));
					r.push(`The mercenary captain quickly gags ${him}. "My apologies, I did warn you ${he} 可是个难缠的家伙。"他轻拍着${his}那畸形的乳房，添加了"'Least ${he} won't be going anywhere." 他和他的那伙人离开了你的顶层公寓，留下你和那个暴怒挣扎的 ${hostageActor.slaveName}. 你对着贯穿其中的大量动作叹了口气 ${his} absurd tits, mountainous ass, and obese body. The ${girl} 你过去认识的那个人，在那堆皮肉和 ${he} certainly doesn't think the same anymore. Odds are high that ${he}'将来会给你带来麻烦，一旦 ${his} body sheds the weight. Or you could leave ${him} as an immobile ornament, though assets of that size are definitely out of style.`);
				}
				break;
			case "Physical Idealism":
				if (V.rival.duration <= 5) {
					r.push(`一看到你，${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部，`);
					} else {
						r.push(`chest,`);
					}
					r.push(`${his} added heft knocking the wind out of you. You gently wrap your arms around ${him} 在安慰的拥抱中，你的手臂轻轻陷入 ${his}柔软的肉体，如 ${he} 哭泣，`);
					r.push(Spoken(hostageActor, `"They made me fat! 我真庆幸那些家伙让我把那些食物全吐了出来; 否则我都不敢想自己会变得多胖！"`));
					r.push(`${He} 多亏了这些赘肉，看起来和你记忆中的差不多，不过那很容易修正。`);
					setHealth(hostageActor, 0, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 0);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You pull ${his} 肥硕的身体投入你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部`);
					} else {
						r.push(`chest`);
					}
					r.push(`当${he}崩溃哭泣时。`);
					r.push(Spoken(hostageActor, `"他们为什么把我变成一头母猪，我不明白。.."`));
					r.push(`${He} 看起来和你记忆中的差不多，只是少了 ${his} 增加的重量当然也带来了影响。`);
					setHealth(hostageActor, -10, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 0);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} 重量来回晃动，导致 ${his} 胖乎乎的身体、丰满的胸部和肥硕的臀部随之摇晃，不知该如何面对你。当你向前走时， ${he} asks`);
					r.push(Spoken(hostageActor, `"我能吃点东西吗？"`));
					r.push(`这 ${girl} 你从前认识的那个人被那一身肥肉遮得几乎认不出来了，还有 ${he} 肯定不再这么认为了。`);
					setHealth(hostageActor, -30, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 0);
				} else if (V.rival.duration <= 20) {
					r.push(`一看到你，${hostageActor.slaveName} shifts ${his} weight back and forth causing ${his} 肥硕的身体随之摇晃，不知该如何面对你。当你向前走时， ${he} 向后踉跄了一下。走了几步后， ${he} screams`);
					r.push(Spoken(hostageActor, `"Keep away from me! I don't want to work out! 只要我愿意，随时把嘴和各个洞塞满，实在太爽了！"`));
					r.push(`这 ${girl} 你过去认识的那个人在那肥胖的身躯下几乎认不出来了; ${he} 肯定也不再这么想了。`);
					setHealth(hostageActor, -50, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 0);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "我们有个问题，先生。${He}，呃，相当重，而且走不太好……我们正在慢慢往上挪，不过，你碰巧有货运电梯吗？"`);
					r.push(`一旦 ${hostageActor.slaveName}'那巨大的肥臀安全地待在顶层公寓里后，你终于好好打量了一番${him}。一看到你，${hostageActor.slaveName} 的眼睛中充满了明显的憎恨。当你向前走时， ${he} begins to let out a low growl. After several steps， ${he} shouts`);
					r.push(Spoken(hostageActor, `"离我远点，你这个病态的混蛋！身材好的女孩是垃圾！真正的男人喜欢大而柔软的身体！你病态！病态！你不要——"`));
					r.push(`The mercenary captain quickly gags ${him}， "抱歉，我警告过你${he}是个难缠的家伙。" He pats ${his} 肥胖的肩膀，而 ${he} 立刻坐了下来。几名佣兵加入他们的队长，试图拉住 ${him} back to ${his} 的脚。一声巨响和一声痛苦的呻吟从队长口中传出，他倒在了地上，紧紧抓住自己的背部。他的同伴们迅速将他从公寓里扶了出来，留下你来对付这个满脸怒气的肥胖肉团。 ${He} 执意不肯从那个位置挪开，而你并不是'对弄坏任何东西不感兴趣，不过你're certain ${he}'将会在一小时内乞求食物，并且很容易被操纵。${He} 胖得惊人，与你过去认识的那个健美纤细的 ${girl} 判若两人；${he} 肯定不't think the same anymore， either. Odds are high that ${he}'以后会给你带来麻烦，比如弄坏家具或卡在门里，不过考虑到 ${his} 到目前为止相当悠闲的生活， ${he} 可能会非常容易塑造。虽然 ${he} is wheezing quite a lot considering ${he} is just sitting there.`);
					setHealth(hostageActor, -80, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 0);
				}
				break;
			case "Degradationism":
				setHealth(hostageActor, 60, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 70);
				if (V.rival.duration <= 5) {
					r.push(`一看到你，${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部，`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"我从没锻炼过这么多，我累坏了！"`));
					r.push(`你轻轻环抱住 ${his} 柔软的身体被你温柔地拥入怀中。 ${He} 正是如你所记得的那样。`);
					if (closer && hostageActor.actualAge <= 16 && hostageActor.boobs > 800) {
						r.push(`不过，她那对丰满的乳房正紧贴着你; 青春期对 ${him} 非常慷慨。`);
					}
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你，${hostageActor.slaveName} 谨慎地靠近，不确定 ${he} 是否应该这么做。你将 ${him} 拉入你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部，`);
					} else {
						r.push(`chest,`);
					}
					r.push(`感受着${his}胖乎乎身体下的肌肉，而${he}泪流满面。`);
					r.push(Spoken(hostageActor, `"你不会是让我去举铁吧？"`));
					r.push(`而 ${he}'比记忆中更瘦削，也结实了一些, ${his} 性格却一如既往。`);
					if (closer && hostageActor.actualAge <= 16 && hostageActor.boobs > 800) {
						r.push(`你不禁注意到那尺寸 ${his} 的乳房正紧贴着你; 青春期对 ${him} 非常慷慨。`);
					}
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你，${hostageActor.slaveName} shifts ${his} weight back and forth， unsure of what to make of you. As you step forward，${he} hesitatingly approaches. Once ${he} is close enough ${he} says`);
					r.push(Spoken(hostageActor, `"我再也不想变得那么重了……"`));
					r.push(`${He} 明显比你记忆中更瘦，肌肉也发达得多; ${he} 肯定也不再这么想了。`);
				} else if (V.rival.duration <= 20) {
					r.push(`一看到你，${hostageActor.slaveName} shifts ${his} weight back and forth， unsure of what to make of you. As you step forward，${he} quickly steps back. After several steps，${he} screams`);
					r.push(Spoken(hostageActor, `"Keep away from me! 我再也不想变成一头肥母猪了！"`));
					r.push(`${He} 瘦削且肌肉极其发达，与那柔软、圆胖的 ${girl} you used to know; ${he} 肯定也不再这么想了。`);
				} else {
					hostageActor.trust = 100;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "We have a problem, sir. This one is a fighter, ${he} already broke one of our guy'下巴。我们认为${he}被麻醉了'd and restrained enough to bring in. Please be ready."`);
					r.push(`一看到你，${hostageActor.slaveName} 的眼中充满了明显的憎恨。当你向前走时，${he} 站在 ${his} 的地面上。走了几步后，${he} 大喊道`);
					r.push(Spoken(hostageActor, `"离我远点，你这个变态混蛋！ 我'再也不会是一头奶牛了。不要'T YOU DARE TOUCH ME!"`));
					r.push(`雇佣兵队长被击退， ${he} 从 ${his} 的束缚中爆开，原本准备 gag ${him}。其余队员将武器对准 ${him}，迫使 ${him} 退后。${He} 在队长爬起来并离开你的顶层公寓时怒视着你，留下你和暴怒的 ${hostageActor.slaveName}。${He} 在 ${he} 离开办公室前往奴隶区，在门口停下时发出低吼。`);
					r.push(Spoken(hostageActor, `"我'会成为你的奴隶，但你're going to be sorry."`));
					r.push(`双手扶着门框，${he} 将其从墙上撕下。${He} 冷笑一声，皱眉瞪着你。${He} 瘦削且肌肉极其发达，与你曾经认识的那柔软、圆胖的 ${girl} 截然不同；${he} 当然也不再有同样的想法了。考虑到 ${he} 对你的仇恨以及 ${his} 可怕的力量，${his} 以后很可能会给你带来麻烦。`);
				}
				break;
			case "Chattel Religionism":
				setHealth(hostageActor, 50, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 10);
				if (V.rival.duration <= 5) {
					r.push(`一看到你，${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部，`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"他们跟我说了关于你一些可怕的事情！"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你，${hostageActor.slaveName} 谨慎地靠近，不确定 ${he} 是否应该这么做。你将 ${him} 拉入你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部`);
					} else {
						r.push(`chest`);
					}
					r.push(`当${he}崩溃哭泣时。`);
					r.push(Spoken(hostageActor, `"你不是想搞什么疯狂的宗教吧？"`));
					r.push(`而 ${he} 看起来和你记忆中的一样, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} hesitatingly approaches. Once ${he} is close enough ${he} pleads`);
					r.push(Spoken(hostageActor, `"请不要把我变成你宗教的信徒……"`));
					r.push(`而 ${he} 看起来和你记忆中的一样, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					r.push(`一看到你，${hostageActor.slaveName} shifts ${his} weight back and forth， unsure of what to make of you. As you step forward，${he} quickly steps back. After several steps，${he} screams`);
					r.push(Spoken(hostageActor, `"Keep away from me! 我不想加入你的邪教！"`));
					r.push(`而 ${he} 看起来和你记忆中一样，${he} 肯定不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "This one'${him}身上颇有几分劲头，你最好做好准备。我们're coming in now."`);
					r.push(`一看到你，${hostageActor.slaveName} 的眼中充满了明显的憎恨。当你向前走时，${he} 站在 ${his} 的地面上。走了几步后，${he} 大喊道`);
					r.push(Spoken(hostageActor, `"离我远点，你这个疯子！ 自己创立宗教，亵渎神明！ 你把自己当成先知！"`));
					r.push(`The mercenary captain quickly gags ${him}. "My apologies, I did warn you ${he} was a handful. Please be careful when you unbind ${him}, ${he}"可能会做出一些愚蠢的事情，" 他一边说，一边和他的同伴们离开你的顶层公寓，留下你和愤怒的 ${hostageActor.slaveName}. ${He} 看起来和你记忆中一样，但 ${he} acts nothing like the ${girl} you used to know. Odds are high that ${he}'将来会给你带来麻烦。`);
				}
				break;
			case "Multiculturalism":
				setHealth(hostageActor, 60, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 10);
				if (V.rival.duration <= 5) {
					r.push(`一看到你，${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部，`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"他们说了些疯话！"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你，${hostageActor.slaveName} 谨慎地靠近，不确定 ${he} 是否应该这么做。你将 ${him} 拉入你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部`);
					} else {
						r.push(`chest`);
					}
					r.push(`当${he}崩溃哭泣时。`);
					r.push(Spoken(hostageActor, `"他们逼我为你的生态建筑祈祷; why is that?"`));
					r.push(`${He}和你记忆中的一模一样。`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} hesitatingly approaches. Once ${he} is close enough ${he}祈祷`);
					r.push(Spoken(hostageActor, `"请原谅这个弧形城市……"`));
					r.push(`而 ${he} 看起来和你记忆中的一样, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					hostageActor.trust = 40;
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} quickly steps back. After several steps, ${he}跌落到 ${his}`);
					if (hasBothLegs(hostageActor)) {
						r.push(`${his}膝盖`);
					} else {
						r.push(`地面`);
					}
					r.push(`开始祈祷`);
					r.push(Spoken(hostageActor, `"请宽恕这座生态建筑的罪过！ They know not what they do!"`));
					r.push(`而 ${he} 看起来和你记忆中一样，${he} 肯定不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "这家伙${him}嘴上功夫了得，你最好做好准备。我们这就进来了。"`);
					r.push(`一看到你，${hostageActor.slaveName}的眼睛充满了怜悯。当你向前走时，${he}站在${his}地面上。走了几步后，${he}喊道`);
					r.push(Spoken(hostageActor, `"安静，我会带领你的弧形城市走向救赎。把信仰放在我身上，你将得救……"`));
					r.push(`雇佣兵队长迅速给${him}戴上手铐。"对不起，我之前就警告过你他的嘴很麻烦。当你解开${him}的束缚时，请小心，${he}可能会做一些愚蠢的事情，" 他说着，带着他的手下离开了你的顶层公寓，只留下你和失望的${hostageActor.slaveName}。${He}看起来和你记忆中一样，但${he}的行为却和你曾经认识的${girl}完全不同。很可能会有麻烦，${he}……将来可能会给你带来麻烦，试图向${his}传播新的信仰。`);
				}
				break;
			case "Intellectual Dependency":
				setHealth(hostageActor, 80, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 5);
				if (V.rival.duration <= 5) {
					r.push(`一看到你，${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部，`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"他们试图教我一些最下流的东西！"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你，${hostageActor.slaveName} 谨慎地靠近，不确定 ${he} 是否应该这么做。你将 ${him} 拉入你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部`);
					} else {
						r.push(`chest`);
					}
					r.push(`当${he}崩溃哭泣时。`);
					r.push(Spoken(hostageActor, `"他们让我成了妓女。我感觉好恶心……"`));
					r.push(`${He}和你记忆中的一模一样。`);
				} else if (V.rival.duration <= 15) {
					hostageActor.devotion = 40;
					hostageActor.trust = 40;
					r.push(`一看到你，${hostageActor.slaveName}的身体绷紧，等待你有所行动。${He}一动不动，即使你把手放在${his}肩膀上。${He}结结巴巴地说出一个安静的`);
					r.push(Spoken(hostageActor, `"${Master}？我、我能为您做些什么？"`));
					r.push(`而 ${he} 看起来和你记忆中的一样, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					hostageActor.devotion = 65;
					hostageActor.trust = 65;
					r.push(`一看到你，${hostageActor.slaveName}优雅地鞠了一躬，让你得以一睹衣领下的风光，${his}的乳沟。${He}保持这个姿势，然后说道`);
					r.push(Spoken(hostageActor, `"我的身体任您使用。"`));
					r.push(`而 ${he} 看起来和你记忆中的一样, ${he} 肯定不再这么认为了。`);
				} else {
					hostageActor.devotion = 100;
					hostageActor.trust = 100;
					r.push(`一看到你，${hostageActor.slaveName} 优雅地鞠了一躬，让你得以饱览衣领内的风光 ${his}胸线，然后继续 ${his}完美姿态。`);
					r.push(Spoken(hostageActor, `"我现在是您的财产，之前主人的任何想法都不再相关。我曾经可能有过的任何情感都已经抛在脑后，不会影响我。无论结果如何，我都会任您使用。我该如何为您效劳，${Master}？"`));
					r.push(`而 ${he} 看起来和你记忆中的一样, ${he} 肯定不再这么认为了。`);
				}
				break;
			case "Slave Professionalism":
				setHealth(hostageActor, 60, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 0);
				if (V.rival.duration <= 5) {
					r.push(`一看到你，${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部，`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"他们对我做了那些事！我的头好痛……"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你，${hostageActor.slaveName} 谨慎地靠近，不确定 ${he} 是否应该这么做。你将 ${him} 拉入你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部`);
					} else {
						r.push(`chest`);
					}
					r.push(`当${he}崩溃哭泣时。`);
					r.push(Spoken(hostageActor, `"I can barely remember things anymore; who were you again? I hate to ask, but... I need a good fuck right now..."`));
					r.push(`而 ${he} 看起来和你记忆中一样，${he} 肯定已经不会再那样想了。`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你，${hostageActor.slaveName} 不停地 ${his} 摆动着体重，不确定该如何面对你。当你向前迈步时，${he} 跳进你的怀里。`);
					r.push(Spoken(hostageActor, `"想做吗？"`));
					r.push(`而 ${he} 看起来和你记忆中的一样, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					r.push(`一看到你，${hostageActor.slaveName} 没有浪费任何时间在`);
					if (V.PC.dick !== 0) {
						r.push(`解开你的裤子`);
					} else {
						r.push(`滑到你的裙子下面`);
					}
					r.push(`并开始大干特干。虽然${he}看起来和你记忆中的一样${(V.seePreg !== 0) ? `, albeit a little pregnant` : ``}, ${he} 肯定不再这么想了。`);
				} else {
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "This one'${his}脑子里只有一件事，你最好做好准备。我们're coming in now."`);
					r.push(`一看到你, ${hostageActor.slaveName}'s eyes fill with excitement. As you step forward, ${he} struggles against ${his} 绑绑着，拼命想要挣脱。雇佣兵队长猛地一拽 ${him} 返回。"抱歉，唯一剩下的只有 ${his} 心智是一种欲望，感觉如此。当你解除绑定时，请小心 ${him}, ${he}'现在不过是个色欲熏心的蠢货," 他一边说着，一边和他的同伴们走出你的顶层公寓，留下你独自面对那滴淌着的 ${hostageActor.slaveName}. ${He} looks the same as you remember${(V.seePreg !== 0) ? `, albeit a little pregnant` : ``}, but ${he} acts nothing like the ${girl} 你曾经认识的。 ${He}'大概笨得惹不出什么麻烦，但考虑到……很可能会很难伺候 ${his}无能与 nymphomania.`);
				}
				break;
			case "Petite Admiration":
				setHealth(hostageActor, 60, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 10);
				if (V.rival.duration <= 5) {
					r.push(`一看到你，${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部，`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"这个巨大的${woman2}想让我当${his2}宠物！"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你，${hostageActor.slaveName} 谨慎地靠近，不确定 ${he} 是否应该这么做。你将 ${him} 拉入你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部`);
					} else {
						r.push(`chest`);
					}
					r.push(`当${he}崩溃哭泣时。`);
					r.push(Spoken(hostageActor, `"他们逼我和一个巨人亲热！"`));
					r.push(`${He}和你记忆中的一模一样。`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} 不停地左右移动着 ${his} 的体重, 不确定该如何对待你。当你向前走时, ${he} 战战兢兢地靠近。当 ${he} 足够接近时, ${he} 问道`);
					/* player height check here */
					r.push(Spoken(hostageActor, `"我能和比我高的人一起玩吗？"`));
					r.push(`而 ${he} 看起来和你记忆中的一样, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					hostageActor.trust = 40;
					r.push(`一看到你，${hostageActor.slaveName} 不安地来回移动着 ${his} 的体重，不知道该如何面对你。当你向前走时，${he} 迅速后退。走了几步后，${he} 说道`);
					/* player height check here */
					r.push(Spoken(hostageActor, `"你能给我介绍个又高又好的对象吗？"`));
					r.push(`而 ${he} 看起来和你记忆中一样，${he} 肯定不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "这家伙${him}很有股冲劲，你最好做好准备。我们这就进来了。"`);
					r.push(`一看到你，${hostageActor.slaveName} 的眼中充满了明显的憎恨。当你向前走时，${he} 站在 ${his} 的地面上。走了几步后，${he} 大喊道`);
					r.push(Spoken(hostageActor, `"你他妈怎么敢把我和我心爱的巨人拆散！ I saw your arcology on the way in, and it's SICK. So many little girls, you're sick, you hear me!? SI-"`));
					r.push(`佣兵队长迅速堵住${him}的嘴，"对不起，我之前就警告过你${he}很难缠。当你解除${him}的束缚时，请小心，${he}可能会做出一些愚蠢的事情，" 他说着，便和同伴们走出了你顶层的公寓，只留下你和那个暴怒的${hostageActor.slaveName}。${He}看起来和你记忆中的一样，但${he}的行为却和你以前认识的${girl}完全不同。很显然，${he}以后会给你带来麻烦，考虑到${his}对矮人的憎恨。`);
				}
				break;
			case "Statuesque Glorification":
				setHealth(hostageActor, 60, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 10);
				if (V.rival.duration <= 5) {
					r.push(`一看到你，${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部，`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"这个侏儒一直骚扰我！"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你，${hostageActor.slaveName} 谨慎地靠近，不确定 ${he} 是否应该这么做。你将 ${him} 拉入你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部`);
					} else {
						r.push(`chest`);
					}
					r.push(`当${he}崩溃哭泣时。`);
					r.push(Spoken(hostageActor, `"They made me get on ${(hasBothLegs(hostageActor)) ? `my knees` : `the ground`} 然后跟某个小骚货亲热！"`));
					r.push(`${He}和你记忆中的一模一样。`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} 不停地左右移动着 ${his} 的体重, 不确定该如何对待你。当你向前走时, ${he} 战战兢兢地靠近。当 ${he} 足够接近时, ${he} 问道`);
					/* player height check here */

					r.push(Spoken(hostageActor, `"这附近有没有个子更矮的人可以和我一起玩？"`));
					r.push(`而 ${he} 看起来和你记忆中的一样, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					hostageActor.trust = 40;
					r.push(`一看到你，${hostageActor.slaveName} 不安地来回移动着 ${his} 的体重，不知道该如何面对你。当你向前走时，${he} 迅速后退。走了几步后，${he} 说道`);
					/* player height check here */

					r.push(Spoken(hostageActor, `"你能给我介绍个矮一点的吗？ 我进来的时候没怎么注意到什么人。.."`));
					r.push(`而 ${he} 看起来和你记忆中一样，${he} 肯定不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "This one'${him}身上颇有几分劲头，你最好做好准备。我们're coming in now."`);
					r.push(`一看到你，${hostageActor.slaveName} 的眼中充满了明显的憎恨。当你向前走时，${he} 站在 ${his} 的地面上。走了几步后，${he} 大喊道`);
					r.push(Spoken(hostageActor, `"你他妈竟敢把我和我的小……分开 ${wife2}! There was more love in ${his2} 小身子，比你们整座生态建筑里的人都多！ 真想不到你们这些混蛋把一切都押在-"`));
					r.push(`佣兵队长迅速堵住了${him}的嘴，"对不起，我之前就警告过你，${he}很难对付。当你解除${him}的束缚时，请小心，${he}可能会做出一些愚蠢的事情，" 他说着，和同伴们走出了你顶层的公寓，只留下你和那个暴怒的${hostageActor.slaveName}。${He}看起来和你记忆中一样，但${he}的行为却和你以前认识的${girl}完全不同。很显然，${he}以后会给你带来麻烦，考虑到${his}对高个子的憎恨。`);
				}
				break;
			default:
				setHealth(hostageActor, 40, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 10);
				if (V.rival.duration <= 5) {
					r.push(`一看到你，${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部，`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"他们跟我说了关于你一些可怕的事情！"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你，${hostageActor.slaveName} 谨慎地靠近，不确定 ${he} 是否应该这么做。你将 ${him} 拉入你的`);
					if (V.PC.boobs >= 650) {
						r.push(`丰满的胸部`);
					} else {
						r.push(`chest`);
					}
					r.push(`当${he}崩溃哭泣时。`);
					if (V.rival.FS.name !== "") {
						r.push(Spoken(hostageActor, `"你不是想搞什么疯狂的古老社会吧？"`));
					} else {
						r.push(Spoken(hostageActor, `"您不会想让我……对您做那些事吧？"`));
					}
					r.push(`而 ${he} 看起来和你记忆中的一样, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你，${hostageActor.slaveName} shifts ${his} weight back and forth， unsure of what to make of you. As you step forward，${he} hesitatingly approaches. Once ${he} is close enough ${he} says`);
					if (V.rival.FS.name !== "") {
						r.push(Spoken(hostageActor, `"请别逼我配合演出。.."`));
					} else {
						r.push(Spoken(hostageActor, `"我不想当你的玩物。.."`));
					}
					r.push(`而 ${he} 看起来和你记忆中的一样, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					r.push(`一看到你，${hostageActor.slaveName} shifts ${his} weight back and forth， unsure of what to make of you. As you step forward，${he} quickly steps back. After several steps，${he} screams`);
					r.push(Spoken(hostageActor, `"Keep away from me! 我不想成为你们这个疯狂社会的一员！"`));
					r.push(`而 ${he} 看起来和你记忆中一样，${he} 肯定不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "这家伙${him}很有股冲劲，你最好做好准备。我们这就进来了。"`);
					r.push(`一看到你，${hostageActor.slaveName} 的眼中充满了明显的憎恨。当你向前走时，${he} 站在 ${his} 的地面上。走了几步后，${he} 大喊道`);
					r.push(Spoken(hostageActor, `"离我远点，你这个疯子！ ${V.rival.FS.name !== "" ? `重建一个陨落的帝国，简直是疯了！ You think yourself a king —"` : `你以为你可以随意从人们那里夺走任何东西 — 操，我甚至不知道你是否还把他们当人看！ How dare you even think I —"`}`));
					r.push(`The mercenary captain quickly gags ${him}, "My apologies, I did warn you ${he} was a handful. Please be careful when you unbind ${him}, ${he} may try to do something stupid," 他一边说着，一边和同伴们走出你的顶层公寓，只留下你和那个暴怒的 ${hostageActor.slaveName}. ${He} 看起来和你记忆中一样，但 ${he} acts nothing like the ${girl} you used to know. Odds are high that ${he}'将来会给你带来麻烦。`);
				}
		}

		if (V.rival.duration <= 10 || (V.rival.FS.name === "Ethnic Supremacy" || V.rival.FS.name === "Paternalism") && V.rival.duration <= 20) {
			r.push(`${He}把你视为${his}救星，因为${his}的前主人让${him}遭受无休止的恐怖，企图`);
			if (V.rival.FS.name !== "") {
				r.push(`冒犯你的${V.rival.FS.name}哲学。`);
			} else {
				r.push(`让${him}对你不利。`);
			}
			r.push(`${He}'为成为你的奴隶而欣喜若狂。`);
		} else if ((V.rival.FS.name === "Ethnic Supremacy" || V.rival.FS.name === "Paternalism") && V.rival.duration > 20) {
			r.push(`${His} 身心被摧毁，只因试图触犯你的理念： ${V.rival.FS.name}. 如果 ${he} 永远不会恢复， ${he}'d consider you ${his} 救世主，并且会为成为你的奴隶而欣喜若狂。`);
		} else if (V.rival.FS.name === "Slave Professionalism") {
			r.push(`${His}的心智因精神抑制剂和催情药的滥用而遭到摧残和扭曲。造成的伤害已无法挽回。`);
		} else if (V.rival.FS.name === "Intellectual Dependency") {
			r.push(`${He} 接受了如此多的奴隶训练，以至于 ${he} considers this turn of events ultimately meaningless. You are just ${his} 新主人和 ${he} 将竭尽全力为您效劳 ${his} abilities; as a slave should.`);
		} else if (V.rival.duration > 20) {
			r.push(`你夺走了${him}的一切，${he}因此以${he}所能达到的最大限度恨着你。你硬生生把${him}从天堂拽走，将${him}判入人间地狱，${he}发誓要尽${he}所能来伤害你。`);
		} else {
			r.push(`${He}对事态的这一转变感到惊恐。你的对手向${him}灌输了大量关于你生态建筑中奴隶生活的知识，并满足了${his}最深层的幻想。${hostageActor.slaveName}认为成为你的奴隶无异于被判入炼狱。`);
		}

		App.Events.addParagraph(node, r);
		node.append(App.UI.newSlaveIntro(hostageActor));
		delete hostage.wife;
		hostage.actor = 0;
	}
};
