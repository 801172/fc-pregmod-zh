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

		r.push(`${SlaveFullName(hostageActor)}, once`);
		if (isPCCareerInCategory("wealth")) {
			r.push(`a popular party ${girl}`);
			if (V.PC.career === "rich kid") {
				closer = 1;
			}
		} else if (isPCCareerInCategory("capitalist")) {
			if (V.PC.career === "capitalist") {
				r.push(`a bright young manager`);
			} else if (V.PC.career === "entrepreneur" || V.PC.actualAge > 16) {
				r.push(`a hopeful intern`);
			} else {
				r.push(`a brilliant student`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("mercenary")) {
			if (V.PC.career === "mercenary" || V.PC.career === "recruit" || V.PC.actualAge > 16) {
				r.push(`a logistics officer`);
			} else if (V.PC.career === "child soldier") {
				r.push(`a conscript`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("engineer")) {
			if (V.PC.career === "engineer" || V.PC.career === "construction" || V.PC.actualAge > 16) {
				r.push(`an arcology sales${woman}`);
			} else if (V.PC.career === "worksite helper") {
				r.push(`a prodigy`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("medicine")) {
			if (V.PC.career === "medicine" || V.PC.career === "medical assistant" || V.PC.actualAge > 16) {
				r.push(`a surgical nurse`);
			} else if (V.PC.career === "nurse") {
				r.push(`a nurse`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("slaver")) {
			if (V.PC.career === "slaver" || V.PC.career === "slave overseer" || V.PC.actualAge > 16) {
				r.push(`an abusive pens guard`);
			} else if (V.PC.career === "slave tender") {
				r.push(`a slave caretaker`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("celebrity")) {
			if (V.PC.career === "celebrity" || V.PC.career === "rising star" || V.PC.actualAge > 16) {
				r.push(`a popular groupie`);
			} else if (V.PC.career === "slave tender") {
				r.push(`a child star`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("escort")) {
			if (V.PC.career === "escort" || V.PC.actualAge > 24) {
				r.push(`an expensive escort`);
			} else if (V.PC.career === "prostitute" || V.PC.actualAge > 16) {
				r.push(`a prostitute`);
			} else {
				r.push(`a young prostitute`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("gang")) {
			if (V.PC.career === "gang" || V.PC.career === "hoodlum" || V.PC.actualAge > 16) {
				r.push(`a gang member`);
			} else {
				r.push(`a homeless ${girl}`);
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
				r.push(`a brilliant code breaker`);
			} else if (V.PC.career === "hacker" || V.PC.actualAge > 16) {
				r.push(`a bright hacker`);
			} else {
				r.push(`a young hacker`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("arcology owner")) {
			r.push(`a prominent Free Cities citizen`);
		}
		if (closer === 1) {
			r.push(`dear to you`);
		} else {
			r.push(`of your acquaintance`);
		}
		r.push(`from before you were an arcology owner, and then a pawn in your rival arcology owner's campaign of psychological warfare against you, is now one of your slaves. Your hired mercenaries are en route now with your precious cargo.`);

		switch (V.rival.FS.name) {
			case "Racial Subjugationism":
				if (hostageActor.preg > 0) {
					WombFatherRace(hostageActor, V.arcologies[0].FSSubjugationistRace);
				}
				setHealth(hostageActor, 50, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 10);
				if (V.rival.duration <= 5) {
					r.push(`一看到你, ${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust,`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"他们一直试图用${V.arcologies[0].FSSubjugationistRace}的奴隶强奸我！"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'和你记忆中的几乎一样 ${him}, albeit a bit more hateful towards ${V.arcologies[0].FSSubjugationistRace} people.`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You pull ${him} into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust`);
					} else {
						r.push(`chest`);
					}
					r.push(`as ${he} breaks down in tears.`);
					r.push(Spoken(hostageActor, `"They raped me with ${V.arcologies[0].FSSubjugationistRace} slaves!" ${He}'和你记忆中的几乎一样 ${him}, albeit with a slight ${V.arcologies[0].FSSubjugationistRace} fetish.`));
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} hesitatingly approaches. Once ${he} is close enough ${he} asks`);
					r.push(Spoken(hostageActor, `"我能和${V.arcologies[0].FSSubjugationistRace}奴隶们待一会儿吗？"`));
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} quickly steps back. After several steps, ${he} bluntly asks`);
					r.push(Spoken(hostageActor, `"Can I get fucked by some ${V.arcologies[0].FSSubjugationistRace} studs?"`));
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "这家伙${him}很有股冲劲，你最好做好准备。我们这就进来了。"`);
					r.push(`一看到你, ${hostageActor.slaveName}'s eyes fill with a distinct hatred. As you step forward, ${he} stands ${his} ground. After several steps, ${he} shouts`);
					r.push(Spoken(hostageActor, `"Why do you hate ${V.arcologies[0].FSSubjugationistRace} people so much?! 他们是一个伟大的种族，能够拥有最崇高的爱！ How dare you ta-"`));
					r.push(`The mercenary captain quickly gags ${him}. "My apologies, I did warn you ${he} was a handful. Please be careful when you unbind ${him}, 我可不愿我最好的雇主出什么事," 他一边说着，一边和同伴们走出你的顶层公寓，只留下你和那个暴怒的 ${hostageActor.slaveName}. ${He} 看起来和你记忆中一样，但 ${he} acts nothing like the ${girl} you used to know. Odds are high that ${he}'将来会给你带来麻烦。`);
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
					r.push(`一看到你, ${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust,`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"Thank you... Thank you..."`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'和你记忆中的几乎一样 ${him}, 尽管举止略显古怪，浑身布满伤疤。`);
					hostageActor.weight = 0;
					hostageActor.muscles = 0;
					if (hostageActor.health.health > -20) {
						setHealth(hostageActor, 0, Math.max(hostageActor.health.shortDamage, 10), Math.max(hostageActor.health.longDamage, 10), 0, 100);
					}
					hostageActor.custom.tattoo = "$在对手的统治下遭到殴打，留下了轻微的疤痕。";
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} walks into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust`);
					} else {
						r.push(`chest`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"T-thank you... T-thank you..."`));
					r.push(`你轻轻地将 ${his} 将瘦削的身体拥入令人安心的怀抱。 ${He}'和你记忆中的几乎一样 ${him}, 虽然更瘦了，举止古怪，身上满是伤痕。`);
					hostageActor.weight = -20;
					hostageActor.muscles = -20;
					if (hostageActor.health.health > -40) {
						setHealth(hostageActor, 0, Math.max(hostageActor.health.shortDamage, 20), Math.max(hostageActor.health.longDamage, 20), 1, 100);
					}
					hostageActor.custom.tattoo = "$他身上有明显因在你竞争对手统治下遭受殴打而留下的伤疤。";
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} shuffles into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust`);
					} else {
						r.push(`chest`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"T-thank you..."`));
					r.push(`你轻轻地将 ${his} 将骨瘦如柴的身体拥入令人安心的怀抱，不过你忍不住觉得 ${his}`);
					if (V.seePreg !== 0) {
						r.push(`swollen`);
					} else {
						r.push(`caved-in`);
					}
					r.push(`肚子贴上了你自己的肚子。 ${He}'和你记忆中的几乎一样 ${him}, albeit thinner,`);
					if (V.seePreg !== 0) {
						r.push(`pregnant,`);
					}
					r.push(`表现得非常古怪，身上布满了伤疤。`);
					hostageActor.weight = -50;
					hostageActor.muscles = -50;
					if (hostageActor.health.health > -60) {
						setHealth(hostageActor, -10, 25, Math.max(hostageActor.health.longDamage, 25), 2, 100);
					}
					hostageActor.custom.tattoo = "$他因在对手的统治下遭受殴打而留下了严重的伤疤。";
				} else if (V.rival.duration <= 20) {
					r.push(`一看到你, ${hostageActor.slaveName} attempts to stumble into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust`);
					} else {
						r.push(`chest`);
					}
					r.push(`but only makes it several pained steps before collapsing to the ground. You gently pick up ${his} frail,`);
					if (V.seePreg !== 0) {
						r.push(`bloated`);
					} else {
						r.push(`sickly`);
					}
					r.push(`body and hold it in a comforting embrace. A short`);
					r.push(Spoken(hostageActor, `"T-thank you..."`));
					r.push(`escapes ${his} tired lips. ${He}'和你记忆中的几乎一样 ${him}, albeit emaciated,`);
					if (V.seePreg !== 0) {
						r.push(`pregnant,`);
					}
					r.push(`表现得非常古怪，全身布满了伤疤。`);
					hostageActor.weight = -100;
					hostageActor.muscles = -75;
					if (hostageActor.health.health > -80) {
						setHealth(hostageActor, -20, 30, Math.max(hostageActor.health.longDamage, 30), 3, 100);
					}
					hostageActor.custom.tattoo = "$He has heavy scarring all over $他的身体在对手的统治下遭受殴打。";
				} else {
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "VIP recovered but... ${He} isn't all there."`);
					r.push(`Upon seeing ${him}, it's obvious ${hostageActor.slaveName} has been completely broken. You beckon to the mercenary captain to give ${him} to you. Holding ${him} in your arms, it'很明显，可怜的${girl}已经奄奄一息。佣兵队长再次道歉。"抱歉，我们发现${him}时就是这样。我'm sorry," 他说道，随即和他的手下离开你的顶层公寓，留下你和昏迷的 ${hostageActor.slaveName}. ${He} 看起来和你记忆中一样，只是瘦弱、伤痕累累,`);
					if (V.seePreg !== 0) {
						r.push(`broken, and very pregnant.`);
					} else {
						r.push(`and broken.`);
					}
					r.push(`Although, if ${he} pulls through this, ${he}'将永远忠于你。`);
					applyMindbroken(hostageActor, hostageActor.intelligence);
					hostageActor.weight = -100;
					hostageActor.muscles = -100;
					if (hostageActor.health.health > -100) {
						setHealth(hostageActor, -40, 30, Math.max(hostageActor.health.longDamage, 30), 4, 100);
					}
					hostageActor.custom.tattoo = "$He has intense scarring all over $他的身体在对手的统治下遭受殴打。";
				}
				break;
			case "Repopulation Focus":
				setHealth(hostageActor, 50, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 5);
				WombFlush(hostageActor);
				if (V.rival.duration <= 5) {
					r.push(`一看到你, ${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust,`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"They took my eggs away!"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'……正如你所记得的那样，不过医学扫描显示， ${his} 卵巢中完全没有卵细胞。`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You pull ${him} into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust`);
					} else {
						r.push(`chest`);
					}
					r.push(`as ${he} breaks down in tears.`);
					r.push(Spoken(hostageActor, `"他们夺走了我的生育能力！"`));
					r.push(`${He}'……正如你所记得的那样，不过医学扫描显示， ${his} 卵巢中完全没有卵细胞。`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} hesitatingly approaches. Once ${he} is close enough ${he} says`);
					r.push(Spoken(hostageActor, `"你不必担心让我怀孕，我是不育的！"`));
					r.push(`with a wink. While ${he} looks the same as you remember, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} quickly steps back. After several steps, ${he} bluntly says`);
					r.push(Spoken(hostageActor, `"我不会让你用孩子毁了我的身体！"`));
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "这一个的阴唇相当突出 ${him}, you better ready yourself. We're coming in now."`);
					r.push(`一看到你, ${hostageActor.slaveName}'s eyes fill with a distinct hatred. As you step forward, ${he} stands ${his} ground. After several steps, ${he} shouts`);
					r.push(Spoken(hostageActor, `"离我远点，你这个变态！我的身体从未被孩子玷污，也永远不会！我了解你这种人！你想做的只是看着我的肚子因——而隆起"`));
					r.push(`The mercenary captain quickly gags ${him}, "很抱歉，我确实警告过你${he}很难对付。解开${him}时请小心，${he}可能会做出蠢事，" 他一边说着，一边和同伴们走出你的顶层公寓，只留下你和那个暴怒的 ${hostageActor.slaveName}. ${He} 看起来和你记忆中一样，但 ${he} acts nothing like the ${girl} you used to know. Odds are high that ${he}'ll 会在将来给你带来麻烦，尤其是考虑到 ${his} hatred for pregnancy.`);
				}
				break;
			case "Eugenics":
				setHealth(hostageActor, 50, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 20);
				if (V.seeHyperPreg !== 1) {
					if (V.rival.duration <= 5) {
						r.push(`一看到你, ${hostageActor.slaveName} dives into your`);
						if (V.PC.boobs >= 650) {
							r.push(`ample bust,`);
						} else {
							r.push(`chest,`);
						}
						r.push(`sobbing,`);
						r.push(Spoken(hostageActor, `"They filled me with cum! I think I'm pregnant!"`));
						r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'……正如你所记得的那样，不过医学扫描显示， ${he} is carrying ${pregNumberName(hostageActor.pregType, 2)}.`);
					} else if (V.rival.duration <= 10) {
						r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You pull ${him} into your`);
						if (V.PC.boobs >= 650) {
							r.push(`ample bust`);
						} else {
							r.push(`chest`);
						}
						r.push(`as ${he} breaks down in tears, ${his} 圆滚滚的腹部紧贴着你的。`);
						r.push(Spoken(hostageActor, `"They knocked me up!"`));
						r.push(`${He}'……正如你所记得的那样，不过医学扫描显示， ${he} is carrying ${pregNumberName(hostageActor.pregType, 2)}.`);
					} else if (V.rival.duration <= 15) {
						r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} gravid bulk back and forth, unsure of what to make of you. As you step forward, ${he} hesitatingly approaches. Once ${he} is close enough ${he} says`);
						r.push(Spoken(hostageActor, `"求你别把他们从我身边夺走，我爱他们。.."`));
						r.push(`而 ${he} 看上去和你记忆中一样，只是怀孕得相当明显, ${he} 肯定不再这么认为了。`);
					} else if (V.rival.duration <= 20) {
						r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} gravid bulk back and forth, unsure of what to make of you. As you step forward, ${he} carefully steps back. After several steps, ${he} bluntly says`);
						r.push(Spoken(hostageActor, `"I won't let you hurt them!"`));
						r.push(`as ${he} covers ${his} pregnant belly. While ${he} 看上去和你记忆中一样，只是怀孕得非常明显, ${he} 肯定不再这么想了。`);
					} else {
						hostageActor.trust = 80;
						r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "这一个的阴唇相当突出 ${him}, you better ready yourself. We're coming in now."`);
						r.push(`一看到你, ${hostageActor.slaveName}'s eyes fill with a distinct hatred. As you step forward, ${he} stands ${his} ground. After several steps, ${he} shouts`);
						r.push(Spoken(hostageActor, `"离我远点，你这个病态的混蛋！你怎么敢从一个女人身上夺走她的目的！如果你敢碰我的宝宝，我就他妈的杀了你！"`));
						r.push(`The mercenary captain quickly gags ${him}, "很抱歉，我确实警告过你${he}很难对付。解开${him}时请小心，${he}可能会做出蠢事，" 他一边说着，一边和同伴们走出你的顶层公寓，只留下你和那个暴怒的 ${hostageActor.slaveName}. ${He} 看起来和你记忆中一样，但 ${he} acts nothing like the ${girl} you used to know. Odds are high that ${he}'将来会给你带来麻烦，尤其是当${he}意识到${his}的孩子们没有't follow ${him} here.`);
					}
				} else {
					if (V.rival.duration <= 5) {
						r.push(`一看到你, ${hostageActor.slaveName} dives into your`);
						if (V.PC.boobs >= 650) {
							r.push(`ample bust,`);
						} else {
							r.push(`chest,`);
						}
						r.push(`sobbing,`);
						r.push(Spoken(hostageActor, `"它们充满了精液！我觉得我怀孕了！"`));
						r.push(`你轻轻环抱住 ${him} 在一个令人安心的拥抱中，但你能'不禁注意到 ${his} 的肚子鼓得多么厉害。${He}'和你记忆中一模一样，也许稍微壮实了一些，但医疗扫描令人恐惧地显示， ${he} 正怀着二十多个婴儿在 ${his} womb.`);
					} else if (V.rival.duration <= 10) {
						r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You try to pull ${him} into your`);
						if (V.PC.boobs >= 650) {
							r.push(`ample bust,`);
						} else {
							r.push(`chest,`);
						}
						r.push(`but ${his} huge pregnant belly prevents you. As ${he} breaks down in tears, ${he} moans`);
						r.push(Spoken(hostageActor, `"我的子宫好满……"`));
						r.push(`${He}'和你记忆中的几乎一样 ${him}, save for ${his} 巨大的孕肚，医学扫描显示其中怀有二十多个孩子。`);
					} else if (V.rival.duration <= 15) {
						r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} super gravid bulk back and forth, unsure of what to make of you. As you step forward, ${he} hesitatingly approaches. Once ${he} is close enough for ${his} 骇人的巨大肚子撞上你自己的肚子, ${he} says`);
						r.push(Spoken(hostageActor, `"It feels so good to be stuffed completely full of life. You'll let me enjoy this, won't you?"`));
						r.push(`而 ${he} 看起来和你记忆中一样，只是肚子大得惊人。, ${he} certainly doesn't think the same anymore. A medical exam, much to ${his} enjoyment, reveals ${his} 过度充盈的子宫里容纳了近二十四个孩子。`);
					} else if (V.rival.duration <= 20) {
						r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} hyper gravid bulk back and forth, unsure of what to make of you. As you step forward, ${he} carefully steps back. After several steps, ${he} bluntly says`);
						r.push(Spoken(hostageActor, `"除非你想再往我肚子里塞孩子，否则退后！"`));
						r.push(`as ${he} attempts to cover ${his} super-sized pregnant belly. While ${he} 看起来和你记忆中的一样，只是怀孕得异常骇人, ${he} certainly doesn't think the same anymore. A medical exam, much to ${his} delight, reveals ${his} 快要撑破的子宫里装着近二十个孩子。`);
					} else {
						hostageActor.trust = 80;
						r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "这一个的阴唇相当突出 ${him}, you better ready yourself. We're coming in now."`);
						r.push(`一看到你, ${hostageActor.slaveName}'s eyes fill with a distinct hatred. As you step forward, ${he} stands ${his} ground. After several steps, ${he} shouts`);
						r.push(Spoken(hostageActor, `"离我远点，你这个病态的混蛋！你怎么敢偷走一个女人的目的！我会让你看看！我希望我的新怀孕能让我在你他妈的面前爆开！"`));
						r.push(`The mercenary captain quickly gags ${him}. "My apologies, I did warn you ${he} was a handful. Please be careful when you unbind ${him}, ${he} may try to do something stupid. Also when we raided that arcology, we saw some shit. Girls looking like they were pregnant with elephants or with bellies coated with lumps and bumps. ${He} might be carrying something terrifying in ${his} womb, just lettin' you know," 他一边说着，一边和同伴们走出你的顶层公寓，只留下你和那个暴怒的 ${hostageActor.slaveName}. ${He} 看起来和你记忆中的一样，除了 ${his} notable pot belly, but ${he} acts nothing like the ${girl} you used to know. Odds are high that ${he}'将来会给你带来麻烦，尤其是如果 ${he} 说的是实话，关于潜伏在 ${his} womb.`);
					}
				}
				break;
			case "Gender Radicalism":
				setHealth(hostageActor, 60, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 20);
				if (V.rival.duration <= 5) {
					r.push(`一看到你, ${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust,`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"They acted so weird!"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'和你记忆中的一模一样，只是对你更依恋了一些。`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You pull ${him} into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust`);
					} else {
						r.push(`chest`);
					}
					r.push(`as ${he} breaks down in tears.`);
					r.push(Spoken(hostageActor, `"你会像他们那样对我好吗？"`));
					r.push(`${He}'和你记忆中的一模一样，只是对你更依恋了一些。`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} hesitatingly approaches. Once ${he} is close enough ${he} asks`);
					r.push(Spoken(hostageActor, `"Will you love me too?"`));
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} quickly steps back. After several steps, ${he} bluntly shouts`);
					r.push(Spoken(hostageActor, `"离我远点，你这个强奸犯！"`));
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "这一位身上相当有股子冲劲 ${him}, you better ready yourself. We're coming in now."`);
					r.push(`一看到你, ${hostageActor.slaveName}'s eyes fill with a distinct hatred. As you step forward, ${he} stands ${his} ground. After several steps, ${he} shouts`);
					r.push(Spoken(hostageActor, `"离我远点，你这个病态的混蛋！阴道是用来做爱的，不是肛门！你敢靠近我的屁股——"`));
					r.push(`The mercenary captain quickly gags ${him}, "很抱歉，我确实警告过你${he}很难对付。解开${him}时请小心，${he}可能会做出蠢事，" 他一边说着，一边和同伴们走出你的顶层公寓，只留下你和那个暴怒的 ${hostageActor.slaveName}. ${He} 看起来和你记忆中一样，但 ${he} acts nothing like the ${girl} you used to know. Odds are high that ${he}'鉴于${his}对${girl}的看法，将来会给你带来麻烦's place in society.`);
				}
				break;
			case "Gender Fundamentalism":
				setHealth(hostageActor, 20, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 20);
				if (V.rival.duration <= 5) {
					r.push(`一看到你, ${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust,`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"他们对我的屁股做了如此可怕的事情！"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'和你记忆中的一模一样，只是对肛交有点好奇。`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You pull ${him} into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust`);
					} else {
						r.push(`chest`);
					}
					r.push(`as ${he} breaks down in tears.`);
					r.push(Spoken(hostageActor, `"They broke my butthole!"`));
					r.push(`${He}'s exactly as you remember, minus ${his} loose rear.`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} hesitatingly approaches. Once ${he} is close enough ${he} says`);
					r.push(Spoken(hostageActor, `"你想操我的屁股吗？`));
					if (V.seeDicks !== 0) {
						r.push(`Maybe touch my penis?`);
					}
					r.push(Spoken(hostageActor, `" 而 ${he} 看起来和你记忆中的一样，除了 ${his} very loose butthole${(V.seeDicks !== 0) ? ` and minuscule dick` : ``}, ${he} 肯定不再这么认为了。`));
				} else if (V.rival.duration <= 20) {
					hostageActor.trust = 60;
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} quickly steps back. After several steps, ${he} bluntly says`);
					r.push(Spoken(hostageActor, `"滚开，你这个操屄的家伙，奴隶的屁股就是用来猛干的！"`));
					r.push(`before swinging around revealing ${his} gaping butthole. While ${he} 看起来和你记忆中的一样，除了 ${his} gaping anus${(V.seeDicks !== 0) ? `, tiny cock, and testicles` : ``}, ${he} 肯定不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "这一个相当有活力，你最好做好准备。`);
					if (V.seeDicks !== 0) {
						r.push(`${He}'我们觉得它一路上都硬得像石头 ${he} might have something crammed up ${his} rear. What ever it is, it isn't dangerous.`);
					}
					r.push(`我们现在就进来了。"`);
					r.push(`一看到你, ${hostageActor.slaveName}'s eyes fill with a distinct hatred. As you step forward, ${he} stands ${his} ground. After several steps, ${he} shouts`);
					r.push(Spoken(hostageActor, `"离我远点，你这个变态混蛋！ 屁眼才是更优越的性器官！"`));
					if (V.seeDicks !== 0) {
						r.push(`${He} quickly flexes ${his} 做几次凯格尔运动，然后把一大股精液喷到你的鞋上。`);
					} else {
						r.push(`${He} spits on your shoes.`);
					}
					r.push(`The mercenary captain quickly pulls ${him} back, "My apologies, I did warn you ${he} was a handful. Please be careful when you unbind ${him}, ${he} may try to do something stupid," 他一边说着，一边和同伴们走出你的顶层公寓，只留下你和那个暴怒的 ${hostageActor.slaveName}. ${He} looks the same as you remember${(V.seeDicks !== 0) ? `, save for ${his} working cock and balls` : ``}, but ${he} acts nothing like the ${girl} you used to know. Odds are high that ${he}'以后会给你带来麻烦，考虑到 ${his} 喜欢把东西塞进屁股里的癖好。`);
				}
				break;
			case "Paternalism":
				if (V.rival.duration <= 5) {
					r.push(`一看到你, ${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust,`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"Thank you... Thank you..."`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'和你记忆中的几乎一样 ${him}, 尽管举止略显古怪，身上满是穿孔和纹身。`);
					hostageActor.weight = 0;
					if (hostageActor.health.health > -20) {
						setHealth(hostageActor, 0, Math.max(hostageActor.health.shortDamage, 10), Math.max(hostageActor.health.longDamage, 10), 0, 70);
					}
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} tries to crawl to you. You help ${him} into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust`);
					} else {
						r.push(`chest`);
					}
					r.push(`as ${he} sobs`);
					r.push(Spoken(hostageActor, `"T-thank you... T-thank you..."`));
					r.push(`你轻轻地将 ${his} 将瘦削的身体拥入令人安心的怀抱。 ${He}'和你记忆中的几乎一样 ${him}, 只是瘦了些，举止古怪，身上满是穿孔和纹身。`);
					hostageActor.weight = -20;
					hostageActor.muscles = -20;
					if (hostageActor.health.health > -40) {
						setHealth(hostageActor, 0, Math.max(hostageActor.health.shortDamage, 20), Math.max(hostageActor.health.longDamage, 20), 0, 80);
					}
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} tries to crawl to you. You help ${him} into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust`);
					} else {
						r.push(`chest`);
					}
					r.push(`as ${he} sobs. You gently draw ${his} 骨瘦如柴的身体拥入安慰的怀抱，不过你忍不住注意到好几处 ${his} ribs are broken. ${He}'s barely recognizable; 瘦了许多，举止十分古怪，身上满是穿孔和纹身。`);
					hostageActor.weight = -50;
					hostageActor.muscles = -50;
					if (hostageActor.health.health > -60) {
						setHealth(hostageActor, -10, 25, Math.max(hostageActor.health.longDamage, 25), 1, 90);
					}
				} else if (V.rival.duration <= 20) {
					r.push(`Upon being placed in your office, ${hostageActor.slaveName} curls into a fetal position and begins sobbing. You help ${him} into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust`);
					} else {
						r.push(`chest`);
					}
					r.push(`as ${he} pitifully struggles. You gently draw ${his} 瘦削的身体揽入令人安心的怀抱，并喊道 ${his} name, having realized ${he} is blind. ${He} 立刻平静下来，向你靠得更近。 ${He}'s barely recognizable; 瘦得皮包骨，举止十分古怪，浑身布满穿孔和纹身。`);
					hostageActor.weight = -100;
					hostageActor.muscles = -80;
					if (hostageActor.health.health > -80) {
						setHealth(hostageActor, -20, 30, Math.max(hostageActor.health.longDamage, 30), 1, 100);
					}
				} else {
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "VIP recovered but... I'm so sorry..."`);
					r.push(`You immediately wretch from the smell that follows the merc troop into your office. You rise to shout at them for tracking it in when you realize what the source of the smell is. A crate containing the twisted, mutilated, inked and pierced body of ${hostageActor.slaveName}. 佣兵们自行退了出去，你则仔细对眼前这具一动不动、没有四肢的身体进行生物特征扫描。 ${He} is alive, but barely, and a brain scan shows few signs of activity. You call for some servants to clean ${him} 干净，希望这或许能引来 ${him} out of ${his} stupor. Deep down, you understand the ${girl} 你曾经认识的已被彻底扭曲和摧毁; never to be the same again.`);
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
					r.push(`一看到你, ${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust,`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"They acted so weird!"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'和你记忆中的一模一样，只是对你更依恋了一些。`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You pull ${him} into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust`);
					} else {
						r.push(`chest`);
					}
					r.push(`as ${he} breaks down in tears.`);
					r.push(Spoken(hostageActor, `"你会像他们那样对我好吗？"`));
					r.push(`${He}'和你记忆中的一模一样，只是对你更依恋了一些。`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} hesitatingly approaches. Once ${he} is close enough ${he} asks`);
					r.push(Spoken(hostageActor, `"Will you love me too?"`));
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} quickly steps back. After several steps, ${he} bluntly says`);
					r.push(Spoken(hostageActor, `"离我远点，你这个强奸犯！"`));
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么想了。`);
				} else {
					hostageActor.trust = 100;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "这一位身上相当有股子冲劲 ${him}, you better ready yourself. We're coming in now."`);
					r.push(`一看到你, ${hostageActor.slaveName}'s eyes fill with a distinct hatred. As you step forward, ${he} stands ${his} ground. After several steps, ${he} shouts`);
					r.push(Spoken(hostageActor, `"离我远点，你这个病态的混蛋！我见过你对你的 ${girl} 做过什么！你病态！病态！你不要——"`));
					r.push(`The mercenary captain quickly gags ${him}, "很抱歉，我确实警告过你${he}很难对付。解开${him}时请小心，${he}可能会做出蠢事，" 他一边说着，一边和同伴们走出你的顶层公寓，只留下你和那个暴怒的 ${hostageActor.slaveName}. ${He} looks the same as you remember,`);
					if (V.seePreg !== 0) {
						r.push(`minus ${his} rounded belly,`);
					}
					r.push(`but ${he} acts nothing like the ${girl} you used to know. Odds are high that ${he}'会给你将来带来麻烦，因为 ${he} 打算处处削弱你。`);
				}
				break;
			case "Body Purism":
				setHealth(hostageActor, 0, Math.max(hostageActor.health.shortDamage, 15), Math.max(hostageActor.health.longDamage, 15), 0, 20);
				if (V.rival.duration <= 5) {
					r.push(`一看到你, ${hostageActor.slaveName} attempts to dive into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust.`);
					} else {
						r.push(`胸口。`);
					}
					r.push(`The weight of ${his} huge ${hostageActor.boobs}cc fake tits knocks the wind out of you. You embrace ${him} as best you can as ${he} sobs`);
					r.push(Spoken(hostageActor, `"看看他们对我的胸部做了什么！ They ruined it!"`));
					r.push(`${He} 看起来和你记忆中的差不多，只是少了 ${his} huge chest of course.`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You pull ${his} massive ${hostageActor.boobs}cc fake tits into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust`);
					} else {
						r.push(`chest`);
					}
					r.push(`as ${he} breaks down in tears.`);
					r.push(Spoken(hostageActor, `"为什么这对巨乳感觉这么舒服？!"`));
					r.push(`${He} 看起来和你记忆中的差不多，只是少了 ${his} massive chest of course.`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} massive weight back and forth, unsure of what to make of you. As you step forward, ${he} 试图靠近，却在……的重量下摔倒在地 ${his} obscene ${hostageActor.boobs}cc fake tits. You kneel beside ${him}, a hand on ${his} huge fake ass, as ${he} asks`);
					r.push(Spoken(hostageActor, `"Do you like them? 我觉得它们应该更大。.."`));
					r.push(`这 ${girl} 你曾经认识的人在这些植入物下几乎认不出来，而且 ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					r.push(`${hostageActor.slaveName}'s impressive bulk is placed in your office. Upon seeing you, ${hostageActor.slaveName} shifts ${his} weight back and forth atop ${his} ${hostageActor.boobs}cc implants, unsure of what to make of you. As you step forward, ${he} screams`);
					r.push(Spoken(hostageActor, `"Don't pop my implants!"`));
					r.push(`这 ${girl} 你曾经认识的人在这些植入物下几乎认不出来，而且 ${he} 肯定不再这么认为了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "We got a problem sir. ${He}, um, isn'装不下……我们可以试着从顶层公寓阳台把${him}带进来，但我'd 担心弄坏东西。"`);
					r.push(`一旦 ${hostageActor.slaveName}'的巨大身躯已安全待在顶层公寓里，你终于能仔细打量 ${him}. 一看到你, ${hostageActor.slaveName}'s eyes fill with a distinct hatred. As you step forward, ${he} begins to let out a low growl. After several steps, ${he} shouts`);
					r.push(Spoken(hostageActor, `"离我远点，你这个变态混蛋！ Flat girls are trash! 真男人就喜欢又大又假的奶子和屁股！ You're sick! SICK! Don't you-"`));
					r.push(`The mercenary captain quickly gags ${him}, "My apologies, I did warn you ${he} 可是个难缠的家伙。"他轻拍着${his}那畸形的乳房，添加了"'Least ${he} won't be going anywhere." 他和同伴们离开了你的顶层公寓，留下你和暴怒的 ${hostageActor.slaveName}. 这 ${girl} 你曾经认识的人在这些植入物下几乎认不出来，而且 ${he} certainly doesn't think the same anymore. Odds are high that ${he}'ll 将来会给你带来麻烦，前提是你能找到一位医生，把那些荒唐的植入物从 ${his} once flat chest. Or you could leave ${him} as an immobile ornament, though implants are definitely out of style.`);
				}
				break;
			case "Transformation Fetishism":
				setHealth(hostageActor, 60, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 10);
				if (V.rival.duration <= 5) {
					r.push(`一看到你, ${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust,`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"They told me such horrible things about you!"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You pull ${him} into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust`);
					} else {
						r.push(`chest`);
					}
					r.push(`as ${he} breaks down in tears.`);
					r.push(Spoken(hostageActor, `"You aren'不会强行把植入物塞进我身体里，对吧？" 虽然${he}看起来和你记忆中的一样，但${he}肯定不't think the same anymore.`));
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} hesitatingly approaches. Once ${he} is close enough ${he} states`);
					r.push(Spoken(hostageActor, `"请不要把我做成充气娃娃……"`));
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} quickly steps back. After several steps, ${he} screams`);
					r.push(Spoken(hostageActor, `"Keep away from me! 我可不想胸前挂两个气球！"`));
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "This one'${him}身上颇有几分劲头，你最好做好准备。我们're coming in now."`);
					r.push(`一看到你, ${hostageActor.slaveName}'s eyes fill with a distinct hatred. As you step forward, ${he} stands ${his} ground. After several steps, ${he} shouts`);
					r.push(Spoken(hostageActor, `"离我远点，你这个变态混蛋！ 我'见过你对你的姑娘们做了什么！给她们塞满硅胶和植入物之类的鬼东西！别't you ever THINK abou-"`));
					r.push(`The mercenary captain quickly gags ${him}, "My apologies, I did warn you ${he} was a handful. Please be careful when you unbind ${him}, ${he} may try to do something stupid," 他一边说着，一边和同伴们走出你的顶层公寓，只留下你和那个暴怒的 ${hostageActor.slaveName}. ${He} 看起来和你记忆中一样，但 ${he} acts nothing like the ${girl} you used to know. Odds are high that ${he}'以后会给你带来麻烦，考虑到 ${his} hatred for implants.`);
				}
				break;
			case "Youth Preferentialism":
				setHealth(hostageActor, 60, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 10);
				if (V.rival.duration <= 5) {
					r.push(`一看到你, ${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust,`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"This old ${woman2} tried to make me ${his2} pet!"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You pull ${him} into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust`);
					} else {
						r.push(`chest`);
					}
					r.push(`as ${he} breaks down in tears.`);
					r.push(Spoken(hostageActor, `"他们逼我和一个老妇人亲热！"`));
					r.push(`${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} hesitatingly approaches. Once ${he} is close enough ${he} asks`);
					if (V.PC.visualAge >= 50) {
						r.push(Spoken(hostageActor, `"你一直都这么有魅力吗？"`));
					} else {
						r.push(Spoken(hostageActor, `"我能和几个熟女一起玩吗？"`));
					}
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					hostageActor.trust = 40;
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} quickly steps back. After several steps, ${he} says`);
					if (V.PC.visualAge >= 50) {
						r.push(Spoken(hostageActor, `"You know, you're soo much older than me... I like that,"`), `with a wink.`);
					} else if (V.PC.visualAge < 35) {
						r.push(Spoken(hostageActor, `"Ew, you're soo young. Keep your hands off me!"`));
					} else {
						r.push(Spoken(hostageActor, `"你能给我介绍个不错的熟女吗？"`));
					}
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么想了。`);
				} else {
					setHealth(hostageActor, 80, hostageActor.health.shortDamage, hostageActor.health.longDamage);
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "This one'${him}身上颇有几分劲头，你最好做好准备。我们're coming in now."`);
					r.push(`一看到你, ${hostageActor.slaveName}'s eyes fill with a distinct hatred. As you step forward, ${he} stands ${his} ground. After several steps, ${he} shouts`);
					r.push(Spoken(hostageActor, `"你他妈怎么敢把我和我的熟女拆散 ${wife2}! 我进来的时候看到了你的生态建筑，它'真恶心。这么多年轻的${girlU}，你're sick, you hear me!? SI-"`));
					r.push(`The mercenary captain quickly gags ${him}, "My apologies, I did warn you ${he} was a handful. Please be careful when you unbind ${him}, ${he} may try to do something stupid," 他一边说着，一边和同伴们走出你的顶层公寓，只留下你和那个暴怒的 ${hostageActor.slaveName}. ${He} 看起来和你记忆中一样，但 ${he} acts nothing like the ${girl} you used to know. Odds are high that ${he}'以后会给你带来麻烦，考虑到 ${his} hatred for young people.`);
				}
				break;
			case "Maturity Preferentialism":
				setHealth(hostageActor, 60, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 10);
				if (V.rival.duration <= 5) {
					r.push(`一看到你, ${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust,`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"This young ${girl2} kept molesting me!"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You pull ${him} into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust`);
					} else {
						r.push(`chest`);
					}
					r.push(`as ${he} breaks down in tears.`);
					r.push(Spoken(hostageActor, `"他们逼我和一个年轻妓女亲热！"`));
					r.push(`${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} hesitatingly approaches. Once ${he} is close enough ${he} asks`);
					if (V.PC.visualAge < 35) {
						r.push(Spoken(hostageActor, `"你一直都这么有魅力吗？"`));
					} else {
						r.push(Spoken(hostageActor, `"我能和其他年轻女士们一起玩吗？"`));
					}
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					hostageActor.trust = 40;
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} quickly steps back. After several steps, ${he} says`);
					if (V.PC.visualAge < 35) {
						r.push(Spoken(hostageActor, `"You know, you're soo young... I like that,"`), `with a wink.`);
					} else if (V.PC.visualAge >= 50) {
						r.push(Spoken(hostageActor, `"Ew, you're soo old. Keep your hands off me!"`));
					} else {
						r.push(Spoken(hostageActor, `"你能给我介绍一个不错的年轻 ${girl2}?"`));
					}
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "This one'${him}身上颇有几分劲头，你最好做好准备。我们're coming in now."`);
					r.push(`一看到你, ${hostageActor.slaveName}'s eyes fill with a distinct hatred. As you step forward, ${he} stands ${his} ground. After several steps, ${he} shouts`);
					r.push(Spoken(hostageActor, `"你他妈怎么敢把我和我年轻的 ${wife2}! 我进来的时候看到了你的生态建筑，它'恶心死了。这么多老女人，你're sick, you hear me!? SI-"`));
					r.push(`The mercenary captain quickly gags ${him}, "My apologies, I did warn you ${he} was a handful. Please be careful when you unbind ${him}, ${he} may try to do something stupid," 他一边说着，一边和同伴们走出你的顶层公寓，只留下你和那个暴怒的 ${hostageActor.slaveName}. ${He} 看起来和你记忆中一样，但 ${he} acts nothing like the ${girl} you used to know. Odds are high that ${he}'以后会给你带来麻烦，考虑到 ${his} hatred for older people.`);
				}
				break;
			case "Slimness Enthusiasm":
				setHealth(hostageActor, -30, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 40);
				hostageActor.chem = 100;
				if (V.rival.duration <= 5) {
					r.push(`一看到你, ${hostageActor.slaveName} attempts to dive into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust.`);
					} else {
						r.push(`胸口。`);
					}
					r.push(`The weight of ${his} huge ${hostageActor.boobs}cc tits knocks the wind out of you. You embrace ${him} 尽你所能，你的双手陷入 ${his} soft butt, as ${he} sobs`);
					r.push(Spoken(hostageActor, `"看看他们对我的胸和屁股做了什么！ They ruined them!"`));
					r.push(`${He} 看起来和你记忆中的差不多，只是少了 ${his} huge assets of course.`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You pull ${his} massive ${hostageActor.boobs}cc breasts into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust`);
					} else {
						r.push(`chest`);
					}
					r.push(`as ${he} breaks down in tears.`);
					r.push(Spoken(hostageActor, `"为什么这些肉气球感觉这么舒服？!"`));
					r.push(`${He} 看起来和你记忆中的差不多，只是少了 ${his} massive assets of course.`);
				} else if (V.rival.duration <= 15) {
					r.push(`${hostageActor.slaveName}'s impressive bulk is placed in your office. Upon seeing you, ${hostageActor.slaveName} shifts ${his} weight back and forth atop ${his} ${hostageActor.boobs}cc breasts, causing ${his} chubby body and fat ass to jiggle, unsure of what to make of you. As you step forward, ${he} asks`);
					r.push(Spoken(hostageActor, `"你能把我的奶子弄大点吗？"`));
					r.push(`这 ${girl} 你过去认识的那个已经在那对硕大的奶子和 ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					r.push(`${hostageActor.slaveName}'s impressive bulk is placed in your office. Upon seeing you, ${hostageActor.slaveName} shifts ${his} weight back and forth atop ${his} ${hostageActor.boobs}cc implants, causing ${his} plump body and huge ass to jiggle, unsure of what to make of you. As you step forward, ${he} screams`);
					r.push(Spoken(hostageActor, `"Don't take my breasts away!"`));
					r.push(`这 ${girl} 你过去认识的那个已经在那对无比巨大的奶子和 ${he} 肯定不再这么认为了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "我们遇到个问题，先生。${He}，呃，放不进去……我们可以试着从顶层公寓的阳台把${him}运进来，但我担心会弄坏东西。"`);
					r.push(`一旦 ${hostageActor.slaveName}'庞大的身躯安全地待在顶层公寓里，你终于好好打量了 ${him} 一番。一看到你，${hostageActor.slaveName}'s eyes fill with a distinct hatred. As you step forward, ${he} begins to let out a low growl. After several steps, ${he} shouts`);
					r.push(Spoken(hostageActor, `"离我远点，你这个病态的混蛋！平胸的女孩是垃圾！真正的男人喜欢大胸和屁股！你病态极了！病态极了！你不要——"`));
					r.push(`The mercenary captain quickly gags ${him}, "抱歉，我警告过你${he}是个难缠的家伙。" He pats ${his} grotesque breast, adding "至少 ${he} 哪儿也去不了。" 他和他的那伙人离开了你的顶层公寓，留下你和那个暴怒挣扎的 ${hostageActor.slaveName}. 你对着贯穿其中的大量动作叹了口气 ${his} absurd tits, mountainous ass, and obese body. The ${girl} 你过去认识的那个人，在那堆皮肉和 ${he} certainly doesn'不再那么想了。很有可能 ${he}'将来会给你带来麻烦，一旦 ${his} body sheds the weight. Or you could leave ${him} as an immobile ornament, though assets of that size are definitely out of style.`);
				}
				break;
			case "Asset Expansionism":
				setHealth(hostageActor, 60, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 10);
				if (V.rival.duration <= 5) {
					r.push(`一看到你, ${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust,`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"他们跟我说了关于你的那么多可怕的事情！"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You pull ${him} into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust`);
					} else {
						r.push(`chest`);
					}
					r.push(`as ${he} breaks down in tears.`);
					r.push(Spoken(hostageActor, `"你不会把我的胸部弄得很大吧？"`));
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} hesitatingly approaches. Once ${he} is close enough ${he} pleads`);
					r.push(Spoken(hostageActor, `"求你别把我变成大胸怪物。.."`));
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} quickly steps back. After several steps, ${he} screams`);
					r.push(Spoken(hostageActor, `"离我远点！我不想有比身体更大的乳房！"`));
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "这一位身上相当有股子冲劲 ${him}, you better ready yourself. We're coming in now."`);
					r.push(`一看到你, ${hostageActor.slaveName}'s eyes fill with a distinct hatred. As you step forward, ${he} stands ${his} ground. After several steps, ${he} shouts`);
					r.push(Spoken(hostageActor, `"离我远点，你这个病态的混蛋！我见过你对你的女孩们做了什么！给他们注射生长药物！你有没有想过-"`));
					r.push(`The mercenary captain quickly gags ${him}. "很抱歉，我确实警告过你${he}很难对付。解开${him}时请小心，${he}可能会做出蠢事，" 他一边说着，一边和同伴们走出你的顶层公寓，只留下你和那个暴怒的 ${hostageActor.slaveName}. ${He} 看起来和你记忆中一样，但 ${he} acts nothing like the ${girl} you used to know. Odds are high that ${he}'以后会给你带来麻烦，考虑到 ${his} hatred for huge assets.`);
				}
				break;
			case "Pastoralism":
				setHealth(hostageActor, 60, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 70);
				if (V.rival.duration <= 5) {
					r.push(`一看到你, ${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust,`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"我从来没需要做这么多锻炼; I'm exhausted!"`));
					r.push(`你轻轻环抱住 ${his} 柔软的身体被你温柔地拥入怀中。 ${He}'s exactly as you remember.`);
					if (closer && hostageActor.actualAge <= 16 && hostageActor.boobs > 800) {
						r.push(`不过，她那对丰满的乳房正紧贴着你; puberty was quite generous to ${him}`);
					}
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You pull ${him} into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust,`);
					} else {
						r.push(`chest,`);
					}
					r.push(`feeling the muscles under ${his} chubby body, as ${he} breaks down in tears.`);
					r.push(Spoken(hostageActor, `"你不会是让我去举铁吧？"`));
					r.push(`而 ${he}'比记忆中更瘦削，也结实了一些, ${his} 性格却一如既往。`);
					if (closer && hostageActor.actualAge <= 16 && hostageActor.boobs > 800) {
						r.push(`你不禁注意到那尺寸 ${his} breasts pressing against you; puberty was generous to ${him}`);
					}
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} hesitatingly approaches. Once ${he} is close enough ${he} says`);
					r.push(Spoken(hostageActor, `"我再也不想变得那么重了……"`));
					r.push(`${He} 明显比你记忆中更瘦，肌肉也发达得多; ${he} 肯定也不再这么想了。`);
				} else if (V.rival.duration <= 20) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} quickly steps back. After several steps, ${he} screams`);
					r.push(Spoken(hostageActor, `"Keep away from me! 我再也不想变成一头肥猪了！"`));
					r.push(`${He} 瘦削且肌肉极其发达，与那柔软、圆胖的 ${girl} you used to know; ${he} 肯定也不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "We have a problem, sir. This one is a fighter, ${he} already broke one of our guy'下巴。我们认为${he}被麻醉了'd and restrained enough to bring in. Please be ready."`);
					r.push(`一看到你, ${hostageActor.slaveName}'s eyes fill with a distinct hatred. As you step forward, ${he} stands ${his} ground. After several steps, ${he} shouts`);
					r.push(Spoken(hostageActor, `"离我远点，你这个变态混蛋！ 我'再也不会是一头奶牛了。不要'T YOU DARE TOUCH ME!"`));
					r.push(`雇佣兵队长被击退， ${he} explodes out of ${his} restraints, having been preparing to gag ${him}. 其余队员将武器对准 ${him}, forcing ${him} to back down. ${He} 在队长爬起来并离开你的顶层公寓时怒视着你，留下你和暴怒的 ${hostageActor.slaveName}. ${He} grunts as ${he} 离开办公室前往奴隶区，在门口停下。`);
					r.push(Spoken(hostageActor, `"我'会成为你的奴隶，但你're going to be sorry."`));
					r.push(`双手扶着门框, ${he} rips it out of the wall. ${He} 冷笑一声，皱眉瞪着你。 ${He} 瘦削且肌肉极其发达，与那柔软、圆胖的 ${girl} you used to know; ${he} certainly doesn't think the same anymore, either. Odds are high that ${he}'以后会给你带来麻烦，考虑到 ${his} hatred for you and ${his} frightening strength.`);
				}
				break;
			case "Cummunism":
				setHealth(hostageActor, -30, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 10);
				if (V.rival.duration <= 5) {
					r.push(`一看到你, ${hostageActor.slaveName} attempts to dive into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust.`);
					} else {
						r.push(`胸口。`);
					}
					r.push(`The weight of ${his} huge ${hostageActor.boobs}cc tits knocks the wind out of you. You embrace ${him} 尽你所能，你的双手陷入 ${his} soft butt, as ${he} sobs`);
					r.push(Spoken(hostageActor, `"They made me fat! 我的乳头老是漏奶，停不下来！"`));
					r.push(`${He} 看起来和你记忆中的差不多，只是少了 ${his} 当然，是那对硕大丰满的奶子。`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You pull ${his} massive ${hostageActor.boobs}cc milky breasts into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust`);
					} else {
						r.push(`chest`);
					}
					r.push(`as ${he} breaks down in tears.`);
					r.push(Spoken(hostageActor, `"他们为什么把我变成一头奶牛，我不明白。.."`));
					r.push(`${He} 看起来和你记忆中的差不多，只是少了 ${his} massive assets of course.`);
				} else if (V.rival.duration <= 15) {
					r.push(`${hostageActor.slaveName}'s impressive bulk is placed in your office. Upon seeing you, ${hostageActor.slaveName} shifts ${his} weight back and forth atop ${his} ${hostageActor.boobs}cc breasts, causing ${his} chubby body and fat ass to jiggle, unsure of what to make of you. As you step forward, ${he} asks`);
					r.push(Spoken(hostageActor, `"Can you milk me?"`));
					r.push(`这 ${girl} 你从前认识的那个人被那一身肥肉遮得几乎认不出来了，还有 ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					hostageActor.trust = 40;
					r.push(`${hostageActor.slaveName}'s impressive bulk is placed in your office. Upon seeing you, ${hostageActor.slaveName} shifts ${his} weight back and forth atop ${his} ${hostageActor.boobs}cc breasts, causing ${his} fat body and huge ass to jiggle, unsure of what to make of you. As you step forward, ${he} asks`);
					r.push(Spoken(hostageActor, `"我听说生个孩子能让我的奶水更好，你想试试吗？"`));
					r.push(`这 ${girl} 你从前认识的那个人在那对巨乳和肥胖的身躯下几乎认不出来了; ${he} 肯定也不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "We got a problem sir. ${He}, um, isn'装不下……我们可以试着从顶层公寓阳台把${him}带进来，但我'd 担心弄坏东西。"`);
					r.push(`一旦 ${hostageActor.slaveName}'的巨大身躯已安全待在顶层公寓里，你终于能仔细打量 ${him}. 一看到你, ${hostageActor.slaveName}'s eyes fill with a distinct hatred. As you step forward, ${he} begins to let out a low growl. After several steps, ${he} shouts`);
					r.push(Spoken(hostageActor, `"离我远点，你这个变态混蛋！ Fit girls are trash! 真正的男人就喜欢又大又软的身体！ You're sick! SICK! Don't you —"`));
					r.push(`The mercenary captain quickly gags ${him}. "My apologies, I did warn you ${he} 可是个难缠的家伙。"他轻拍着${his}那畸形的乳房，添加了"'Least ${he} won't be going anywhere." 他和他的那伙人离开了你的顶层公寓，留下你和那个暴怒挣扎的 ${hostageActor.slaveName}. 你对着贯穿其中的大量动作叹了口气 ${his} absurd tits, mountainous ass, and obese body. The ${girl} 你过去认识的那个人，在那堆皮肉和 ${he} certainly doesn't think the same anymore. Odds are high that ${he}'将来会给你带来麻烦，一旦 ${his} body sheds the weight. Or you could leave ${him} as an immobile ornament, though assets of that size are definitely out of style.`);
				}
				break;
			case "Physical Idealism":
				if (V.rival.duration <= 5) {
					r.push(`一看到你, ${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust,`);
					} else {
						r.push(`chest,`);
					}
					r.push(`${his} added heft knocking the wind out of you. You gently wrap your arms around ${him} 在安慰的拥抱中，你的手臂轻轻陷入 ${his} soft flesh, as ${he} sobs,`);
					r.push(Spoken(hostageActor, `"They made me fat! 我真庆幸那些家伙让我把那些食物全吐了出来; 否则我都不敢想自己会变得多胖！"`));
					r.push(`${He} 多亏了这些赘肉，看起来和你记忆中的差不多，不过那很容易修正。`);
					setHealth(hostageActor, 0, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 0);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You pull ${his} meaty body into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust`);
					} else {
						r.push(`chest`);
					}
					r.push(`as ${he} breaks down in tears.`);
					r.push(Spoken(hostageActor, `"他们为什么把我变成一头母猪，我不明白。.."`));
					r.push(`${He} 看起来和你记忆中的差不多，只是少了 ${his} added weight of course.`);
					setHealth(hostageActor, -10, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 0);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth causing ${his} plump body, big breasts and fat ass to jiggle, unsure of what to make of you. As you step forward, ${he} asks`);
					r.push(Spoken(hostageActor, `"Can I have some food?"`));
					r.push(`这 ${girl} 你从前认识的那个人被那一身肥肉遮得几乎认不出来了，还有 ${he} 肯定不再这么认为了。`);
					setHealth(hostageActor, -30, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 0);
				} else if (V.rival.duration <= 20) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth causing ${his} fat body to jiggle, unsure of what to make of you. As you step forward, ${he} stumbles back. After several steps, ${he} screams`);
					r.push(Spoken(hostageActor, `"Keep away from me! I don't want to work out! 只要我愿意，随时把嘴和各个洞塞满，实在太爽了！"`));
					r.push(`这 ${girl} 你过去认识的那个人在那肥胖的身躯下几乎认不出来了; ${he} 肯定也不再这么想了。`);
					setHealth(hostageActor, -50, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 0);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "我们有个问题，先生。${He}，呃，相当重，而且走不太好……我们正在慢慢往上挪，不过，你碰巧有货运电梯吗？"`);
					r.push(`一旦 ${hostageActor.slaveName}'那巨大的肥臀安全地待在顶层公寓里后，你终于好好打量了一番${him}。一看到你，${hostageActor.slaveName}'s eyes fill with a distinct hatred. As you step forward, ${he} begins to let out a low growl. After several steps, ${he} shouts`);
					r.push(Spoken(hostageActor, `"离我远点，你这个病态的混蛋！身材好的女孩是垃圾！真正的男人喜欢大而柔软的身体！你病态！病态！你不要——"`));
					r.push(`The mercenary captain quickly gags ${him}, "抱歉，我警告过你${he}是个难缠的家伙。" He pats ${his} fat coated shoulder, to which ${he} immediately sits down. Several mercs join their captain in trying to pull ${him} back to ${his} feet. A load crack and a groan of pain escapes the captain as he drops to the ground clutching his back. His comrades quickly help him from the penthouse, leaving you to deal with the scowling blob of fat and flesh. ${He} 执意不肯从那个位置挪开，而你并不是'对弄坏任何东西不感兴趣，不过你're certain ${he}'将会在一小时内乞求食物，并且很容易被操纵。${He} 胖得惊人，与你过去认识的那个健美纤细的 ${girl} 判若两人；${he} 肯定不't think the same anymore, either. Odds are high that ${he}'以后会给你带来麻烦，比如弄坏家具或卡在门里，不过考虑到 ${his} 到目前为止相当悠闲的生活, ${he} is likely to be quite malleable. Though ${he} is wheezing quite a lot considering ${he} is just sitting there.`);
					setHealth(hostageActor, -80, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 0);
				}
				break;
			case "Hedonistic Decadence":
				setHealth(hostageActor, 60, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 70);
				if (V.rival.duration <= 5) {
					r.push(`一看到你, ${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust,`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"我从没锻炼过这么多，我累坏了！"`));
					r.push(`你轻轻环抱住 ${his} 柔软的身体被你温柔地拥入怀中。 ${He}'s exactly as you remember.`);
					if (closer && hostageActor.actualAge <= 16 && hostageActor.boobs > 800) {
						r.push(`不过，她那对丰满的乳房正紧贴着你; puberty was quite generous to ${him}`);
					}
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You pull ${him} into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust,`);
					} else {
						r.push(`chest,`);
					}
					r.push(`feeling the muscles under ${his} chubby body, as ${he} breaks down in tears.`);
					r.push(Spoken(hostageActor, `"你不会是让我去举铁吧？"`));
					r.push(`而 ${he}'比记忆中更瘦削，也结实了一些, ${his} 性格却一如既往。`);
					if (closer && hostageActor.actualAge <= 16 && hostageActor.boobs > 800) {
						r.push(`你不禁注意到那尺寸 ${his} breasts pressing against you; puberty was generous to ${him}`);
					}
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} hesitatingly approaches. Once ${he} is close enough ${he} says`);
					r.push(Spoken(hostageActor, `"我再也不想变得那么重了……"`));
					r.push(`${He} 明显比你记忆中更瘦，肌肉也发达得多; ${he} 肯定也不再这么想了。`);
				} else if (V.rival.duration <= 20) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} quickly steps back. After several steps, ${he} screams`);
					r.push(Spoken(hostageActor, `"Keep away from me! 我再也不想变成一头肥母猪了！"`));
					r.push(`${He} 瘦削且肌肉极其发达，与那柔软、圆胖的 ${girl} you used to know; ${he} 肯定也不再这么想了。`);
				} else {
					hostageActor.trust = 100;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "We have a problem, sir. This one is a fighter, ${he} already broke one of our guy'下巴。我们认为${he}被麻醉了'd and restrained enough to bring in. Please be ready."`);
					r.push(`一看到你, ${hostageActor.slaveName}'s eyes fill with a distinct hatred. As you step forward, ${he} stands ${his} ground. After several steps, ${he} shouts`);
					r.push(Spoken(hostageActor, `"离我远点，你这个变态混蛋！ 我'再也不会是一头奶牛了。不要'T YOU DARE TOUCH ME!"`));
					r.push(`雇佣兵队长被击退， ${he} explodes out of ${his} restraints, having been preparing to gag ${him}. 其余队员将武器对准 ${him}, forcing ${him} to back down. ${He} 在队长爬起来并离开你的顶层公寓时怒视着你，留下你和暴怒的 ${hostageActor.slaveName}. ${He} grunts as ${he} 离开办公室前往奴隶区，在门口停下。`);
					r.push(Spoken(hostageActor, `"我'会成为你的奴隶，但你're going to be sorry."`));
					r.push(`双手扶着门框, ${he} rips it out of the wall. ${He} 冷笑一声，皱眉瞪着你。 ${He} 瘦削且肌肉极其发达，与那柔软、圆胖的 ${girl} you used to know; ${he} certainly doesn't think the same anymore, either. Odds are high that ${he}'以后会给你带来麻烦，考虑到 ${his} hatred for you and ${his} frightening strength.`);
				}
				break;
			case "Chattel Religionism":
				setHealth(hostageActor, 50, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 10);
				if (V.rival.duration <= 5) {
					r.push(`一看到你, ${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust,`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"They told me such horrible things about you!"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You pull ${him} into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust`);
					} else {
						r.push(`chest`);
					}
					r.push(`as ${he} breaks down in tears.`);
					r.push(Spoken(hostageActor, `"你不是想搞什么疯狂的宗教吧？"`));
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} hesitatingly approaches. Once ${he} is close enough ${he} pleads`);
					r.push(Spoken(hostageActor, `"请不要把我变成你宗教的信徒……"`));
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} quickly steps back. After several steps, ${he} screams`);
					r.push(Spoken(hostageActor, `"Keep away from me! 我不想加入你的邪教！"`));
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "This one'${him}身上颇有几分劲头，你最好做好准备。我们're coming in now."`);
					r.push(`一看到你, ${hostageActor.slaveName}'s eyes fill with a distinct hatred. As you step forward, ${he} stands ${his} ground. After several steps, ${he} shouts`);
					r.push(Spoken(hostageActor, `"离我远点，你这个疯子！ 自己创立宗教，亵渎神明！ You think yourself a proph-"`));
					r.push(`The mercenary captain quickly gags ${him}. "My apologies, I did warn you ${he} was a handful. Please be careful when you unbind ${him}, ${he} may try to do something stupid," 他一边说，一边和他的同伴们离开你的顶层公寓，留下你和愤怒的 ${hostageActor.slaveName}. ${He} 看起来和你记忆中一样，但 ${he} acts nothing like the ${girl} you used to know. Odds are high that ${he}'将来会给你带来麻烦。`);
				}
				break;
			case "Multiculturalism":
				setHealth(hostageActor, 60, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 10);
				if (V.rival.duration <= 5) {
					r.push(`一看到你, ${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust,`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"他们说了些疯话！"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You pull ${him} into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust`);
					} else {
						r.push(`chest`);
					}
					r.push(`as ${he} breaks down in tears.`);
					r.push(Spoken(hostageActor, `"他们逼我为你的生态建筑祈祷; why is that?"`));
					r.push(`${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} hesitatingly approaches. Once ${he} is close enough ${he} prays`);
					r.push(Spoken(hostageActor, `"Please pardon this arcology..."`));
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					hostageActor.trust = 40;
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} quickly steps back. After several steps, ${he} drops to ${his}`);
					if (hasBothLegs(hostageActor)) {
						r.push(`${his} knees`);
					} else {
						r.push(`the ground`);
					}
					r.push(`and begins praying`);
					r.push(Spoken(hostageActor, `"请宽恕这座生态建筑的罪过！ They know not what they do!"`));
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "这家伙${him}嘴上功夫了得，你最好做好准备。我们这就进来了。"`);
					r.push(`一看到你, ${hostageActor.slaveName}'s eyes fill with a mercy. As you step forward, ${he} stands ${his} ground. After several steps, ${he} shouts`);
					r.push(Spoken(hostageActor, `"Be still, I'll lead your arcology to salvation. Place your faith in me and be sav-"`));
					r.push(`The mercenary captain quickly gags ${him}. "My apologies, I did warn you about that mouth. Please be careful when you unbind ${him}, ${he} may try to do something stupid," 他一边说着，一边带着他的人离开你的顶层公寓，只留下你和失望的 ${hostageActor.slaveName}. ${He} 看起来和你记忆中一样，但 ${he} acts nothing like the ${girl} you used to know. Odds are high that ${he}'……将来会给你带来麻烦，试图传教 ${his} new faith.`);
				}
				break;
			case "Intellectual Dependency":
				setHealth(hostageActor, 80, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 5);
				if (V.rival.duration <= 5) {
					r.push(`一看到你, ${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust,`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"他们试图教我一些最下流的东西！"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You pull ${him} into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust`);
					} else {
						r.push(`chest`);
					}
					r.push(`as ${he} breaks down in tears.`);
					r.push(Spoken(hostageActor, `"They made me a whore. I feel so disgusting..."`));
					r.push(`${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 15) {
					hostageActor.devotion = 40;
					hostageActor.trust = 40;
					r.push(`一看到你, ${hostageActor.slaveName} 身体绷紧，等待你有所行动。 ${He} 一动不动，即使你把手放在 ${his} shoulder. ${He} stutters out a quiet`);
					r.push(Spoken(hostageActor, `"${Master}? W-what may I do f-for you?"`));
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					hostageActor.devotion = 65;
					hostageActor.trust = 65;
					r.push(`一看到你, ${hostageActor.slaveName} 优雅地鞠了一躬，让你得以饱览衣领内的风光 ${his} 乳沟。 ${He} holds this position, before stating`);
					r.push(Spoken(hostageActor, `"My body is yours to use."`));
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么认为了。`);
				} else {
					hostageActor.devotion = 100;
					hostageActor.trust = 100;
					r.push(`一看到你, ${hostageActor.slaveName} 优雅地鞠了一躬，让你得以饱览衣领内的风光 ${his} cleavage, before resuming ${his} perfect stance.`);
					r.push(Spoken(hostageActor, `"I am your property now and any thoughts of my previous owner are no longer relevant. Any feelings I may have had have been left behind and will not influence me. I am yours to use as you please, no matter what the outcome may be. How may I service you, ${Master}?"`));
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么认为了。`);
				}
				break;
			case "Slave Professionalism":
				setHealth(hostageActor, 60, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 0);
				if (V.rival.duration <= 5) {
					r.push(`一看到你, ${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust,`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"They did things to me! My head hurts so much..."`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You pull ${him} into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust`);
					} else {
						r.push(`chest`);
					}
					r.push(`as ${he} breaks down in tears.`);
					r.push(Spoken(hostageActor, `"I can barely remember things anymore; who were you again? I hate to ask, but... I need a good fuck right now..."`));
					r.push(`而 ${he} looks the same as you remember, ${he} certainly can't think the same anymore.`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} bounces into your arms.`);
					r.push(Spoken(hostageActor, `"Wanna do it?"`));
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					r.push(`一看到你, ${hostageActor.slaveName} wastes no time in`);
					if (V.PC.dick !== 0) {
						r.push(`unbuckling your pants`);
					} else {
						r.push(`slipping under your skirt`);
					}
					r.push(`and going to town. While ${he} looks the same as you remember${(V.seePreg !== 0) ? `, albeit a little pregnant` : ``}, ${he} 肯定不再这么想了。`);
				} else {
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "This one'${his}脑子里只有一件事，你最好做好准备。我们're coming in now."`);
					r.push(`一看到你, ${hostageActor.slaveName}'s eyes fill with excitement. As you step forward, ${he} struggles against ${his} bindings, desperately trying to get loose. The mercenary captain yanks ${him} back. "My apologies, the only thing left of ${his} mind is a libido it feels like. Please be careful when you unbind ${him}, ${he}'现在不过是个色欲熏心的蠢货," 他一边说着，一边和他的同伴们走出你的顶层公寓，留下你独自面对那滴淌着的 ${hostageActor.slaveName}. ${He} looks the same as you remember${(V.seePreg !== 0) ? `, albeit a little pregnant` : ``}, but ${he} acts nothing like the ${girl} 你曾经认识的。 ${He}'大概笨得惹不出什么麻烦，但考虑到……很可能会很难伺候 ${his} ineptitude and nymphomania.`);
				}
				break;
			case "Petite Admiration":
				setHealth(hostageActor, 60, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 10);
				if (V.rival.duration <= 5) {
					r.push(`一看到你, ${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust,`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"这个巨大的${woman2}想让我当${his2}宠物！"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You pull ${him} into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust`);
					} else {
						r.push(`chest`);
					}
					r.push(`as ${he} breaks down in tears.`);
					r.push(Spoken(hostageActor, `"他们逼我和一个巨人亲热！"`));
					r.push(`${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} hesitatingly approaches. Once ${he} is close enough ${he} asks`);
					/* player height check here */
					r.push(Spoken(hostageActor, `"我能和比我高的人一起玩吗？"`));
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					hostageActor.trust = 40;
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} quickly steps back. After several steps, ${he} says`);
					/* player height check here */
					r.push(Spoken(hostageActor, `"你能给我介绍个又高又好的对象吗？"`));
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "这家伙${him}很有股冲劲，你最好做好准备。我们这就进来了。"`);
					r.push(`一看到你, ${hostageActor.slaveName}'s eyes fill with a distinct hatred. As you step forward, ${he} stands ${his} ground. After several steps, ${he} shouts`);
					r.push(Spoken(hostageActor, `"你他妈怎么敢把我和我心爱的巨人拆散！ I saw your arcology on the way in, and it's SICK. So many little girls, you're sick, you hear me!? SI-"`));
					r.push(`The mercenary captain quickly gags ${him}, "My apologies, I did warn you ${he} was a handful. Please be careful when you unbind ${him}, ${he} may try to do something stupid," 他一边说着，一边和同伴们走出你的顶层公寓，只留下你和那个暴怒的 ${hostageActor.slaveName}. ${He} 看起来和你记忆中一样，但 ${he} acts nothing like the ${girl} you used to know. Odds are high that ${he}'以后会给你带来麻烦，考虑到 ${his} hatred for the short.`);
				}
				break;
			case "Statuesque Glorification":
				setHealth(hostageActor, 60, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 10);
				if (V.rival.duration <= 5) {
					r.push(`一看到你, ${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust,`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"这个侏儒一直骚扰我！"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You pull ${him} into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust`);
					} else {
						r.push(`chest`);
					}
					r.push(`as ${he} breaks down in tears.`);
					r.push(Spoken(hostageActor, `"They made me get on ${(hasBothLegs(hostageActor)) ? `my knees` : `the ground`} 然后跟某个小骚货亲热！"`));
					r.push(`${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} hesitatingly approaches. Once ${he} is close enough ${he} asks`);
					/* player height check here */

					r.push(Spoken(hostageActor, `"这附近有没有个子更矮的人可以和我一起玩？"`));
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					hostageActor.trust = 40;
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} quickly steps back. After several steps, ${he} says`);
					/* player height check here */

					r.push(Spoken(hostageActor, `"你能给我介绍个矮一点的吗？ 我进来的时候没怎么注意到什么人。.."`));
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "This one'${him}身上颇有几分劲头，你最好做好准备。我们're coming in now."`);
					r.push(`一看到你, ${hostageActor.slaveName}'s eyes fill with a distinct hatred. As you step forward, ${he} stands ${his} ground. After several steps, ${he} shouts`);
					r.push(Spoken(hostageActor, `"你他妈竟敢把我和我的小……分开 ${wife2}! There was more love in ${his2} 小身子，比你们整座生态建筑里的人都多！ 真想不到你们这些混蛋把一切都押在-"`));
					r.push(`The mercenary captain quickly gags ${him}, "My apologies, I did warn you ${he} was a handful. Please be careful when you unbind ${him}, ${he} may try to do something stupid," 他一边说着，一边和同伴们走出你的顶层公寓，只留下你和那个暴怒的 ${hostageActor.slaveName}. ${He} 看起来和你记忆中一样，但 ${he} acts nothing like the ${girl} you used to know. Odds are high that ${he}'以后会给你带来麻烦，考虑到 ${his} hatred for tall people.`);
				}
				break;
			default:
				setHealth(hostageActor, 40, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 10);
				if (V.rival.duration <= 5) {
					r.push(`一看到你, ${hostageActor.slaveName} dives into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust,`);
					} else {
						r.push(`chest,`);
					}
					r.push(`sobbing,`);
					r.push(Spoken(hostageActor, `"They told me such horrible things about you!"`));
					r.push(`你轻轻环抱住 ${him} in a comforting embrace. ${He}'s exactly as you remember.`);
				} else if (V.rival.duration <= 10) {
					r.push(`一看到你, ${hostageActor.slaveName} gingerly approaches, uncertain if ${he} should. You pull ${him} into your`);
					if (V.PC.boobs >= 650) {
						r.push(`ample bust`);
					} else {
						r.push(`chest`);
					}
					r.push(`as ${he} breaks down in tears.`);
					if (V.rival.FS.name !== "") {
						r.push(Spoken(hostageActor, `"你不是想搞什么疯狂的古老社会吧？"`));
					} else {
						r.push(Spoken(hostageActor, `"You aren't going to try to make me... do things to you, right?"`));
					}
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 15) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} hesitatingly approaches. Once ${he} is close enough ${he} says`);
					if (V.rival.FS.name !== "") {
						r.push(Spoken(hostageActor, `"请别逼我配合演出。.."`));
					} else {
						r.push(Spoken(hostageActor, `"我不想当你的玩物。.."`));
					}
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么认为了。`);
				} else if (V.rival.duration <= 20) {
					r.push(`一看到你, ${hostageActor.slaveName} shifts ${his} weight back and forth, unsure of what to make of you. As you step forward, ${he} quickly steps back. After several steps, ${he} screams`);
					r.push(Spoken(hostageActor, `"Keep away from me! 我不想成为你们这个疯狂社会的一员！"`));
					r.push(`而 ${he} looks the same as you remember, ${he} 肯定不再这么想了。`);
				} else {
					hostageActor.trust = 80;
					r.push(`你抵达时，你的雇佣兵通过无线电联系你。 "这家伙${him}很有股冲劲，你最好做好准备。我们这就进来了。"`);
					r.push(`一看到你, ${hostageActor.slaveName}'s eyes fill with a distinct hatred. As you step forward, ${he} stands ${his} ground. After several steps, ${he} shouts`);
					r.push(Spoken(hostageActor, `"离我远点，你这个疯子！ ${V.rival.FS.name !== "" ? `重建一个陨落的帝国，简直是疯了！ You think yourself a king —"` : `你以为你可以随意从人们那里夺走任何东西 — 操，我甚至不知道你是否还把他们当人看！ How dare you even think I —"`}`));
					r.push(`The mercenary captain quickly gags ${him}, "My apologies, I did warn you ${he} was a handful. Please be careful when you unbind ${him}, ${he} may try to do something stupid," 他一边说着，一边和同伴们走出你的顶层公寓，只留下你和那个暴怒的 ${hostageActor.slaveName}. ${He} 看起来和你记忆中一样，但 ${he} acts nothing like the ${girl} you used to know. Odds are high that ${he}'将来会给你带来麻烦。`);
				}
		}

		if (V.rival.duration <= 10 || (V.rival.FS.name === "Racial Supremacism" || V.rival.FS.name === "Paternalism") && V.rival.duration <= 20) {
			r.push(`${He} considers you ${his} rescuer, since ${his} previous owner subjected ${him} to unremitting horror in an attempt`);
			if (V.rival.FS.name !== "") {
				r.push(`to offend your philosophy of ${V.rival.FS.name}.`);
			} else {
				r.push(`turn ${him} against you.`);
			}
			r.push(`${He}'为成为你的奴隶而欣喜若狂。`);
		} else if ((V.rival.FS.name === "Racial Supremacism" || V.rival.FS.name === "Paternalism") && V.rival.duration > 20) {
			r.push(`${His} 身心被摧毁，只因试图触犯你的理念： ${V.rival.FS.name}. 如果 ${he} ever recovers, ${he}'d consider you ${his} 救世主，并且会为成为你的奴隶而欣喜若狂。`);
		} else if (V.rival.FS.name === "Slave Professionalism") {
			r.push(`${His} mind was ravaged and perverted by rampant use of psychosuppressants and aphrodisiacs. There is no coming back from the damages done.`);
		} else if (V.rival.FS.name === "Intellectual Dependency") {
			r.push(`${He} 接受了如此多的奴隶训练，以至于 ${he} considers this turn of events ultimately meaningless. You are just ${his} new owner and ${he} 将竭尽全力为您效劳 ${his} abilities; as a slave should.`);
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
