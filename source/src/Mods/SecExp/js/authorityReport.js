App.Mods.SecExp.authorityReport = function() {
	let authGrowth = 0;
	let r = V.useTabs === 0 ? [`<h2>Authority</h2>`] : [];
	r.push(`<br>你的权威是`);

	if (V.SecExp.core.authority > 19500) {
		r.push(`近乎绝对。这座生态建筑群任由你随心指挥。`);
	} else if (V.SecExp.core.authority > 15000) {
		r.push(`极高。在你的生态建筑高墙之内，几乎没有你做不到的事。`);
	} else if (V.SecExp.core.authority > 10000) {
		r.push(`高高在上。你让人既敬又畏，程度相当。`);
	} else if (V.SecExp.core.authority > 5000) {
		r.push(`中等。你从公民那里赢得了一些尊重。`);
	} else {
		r.push(`低。你的市民对你既无敬意也无畏惧。`);
	}

	if (V.PC.career === "wealth") {
		r.push(`作为游手好闲的富人阶层一员，你曾习惯于别人自然而然地服从你。如今你发现更难维持对生态建筑的权威。`);
	} else if (V.PC.career === "slaver") {
		r.push(`你作为奴隶贩子的过往有助于你在生态建筑中树立权威。`);
	} else if (V.PC.career === "escort") {
		r.push(`鉴于你过去从事应召女郎的职业，你发现自己很难在这座生态建筑及其居民面前树立权威。`);
	} else if (V.PC.career === "servant") {
		r.push(`鉴于你过去作为仆人的职业经历，你发现自己很难在生态建筑及其居民面前树立权威。`);
	} else if (V.PC.career === "BlackHat") {
		r.push(`鉴于你过去作为一名（相当可疑的）入侵专家的职业生涯，你发现自己很难对生态建筑及其居民树立权威，尽管你可能对他们有所了解。`);
	} else if (V.PC.career === "gang") {
		r.push(`鉴于你过去曾是帮派头目，你发现自己更容易在生态建筑及其居民面前树立权威。`);
	}

	if (["BlackHat", "escort", "servant", "wealth"].includes(V.PC.career)) {
		authGrowth -= (10 * random(5, 15));
	} else if (["slaver", "gang"].includes(V.PC.career)){
		authGrowth += (10 * random(5, 15));
	}

	if (V.rep >= 19500) {
		r.push(`你的传奇如此广为人知，以至于你的存在本身就令人尊敬和服从，提升了你的权威。`);
		authGrowth += (10 * random(10, 20));
	} else if (V.rep >= 15000) {
		r.push(`你的声望如此之高，仅凭你的出现就能赢得尊重，从而提升你的权威。`);
		authGrowth += (10 * random(5, 15));
	} else if (V.rep >= 10000) {
		r.push(`你的声望足够高，你的出现能赢得一些尊重，从而提升你的权威。`);
		authGrowth += (10 * random(2, 8));
	}

	if (V.SecExp.core.security >= 90) {
		r.push(`你的生态建筑固若金汤，市民们也很清楚该感谢谁，这大大提升了你的权威。`);
		authGrowth += (10 * random(10, 20));
	} else if (V.SecExp.core.security >= 70) {
		r.push(`你的生态建筑非常安全，你的公民很清楚该感谢谁，这提升了你的权威。`);
		authGrowth += (10 * random(5, 15));
	} else if (V.SecExp.core.security >= 50) {
		r.push(`你的生态建筑十分安全，市民们知道该感谢谁，这提升了你的权威。`);
		authGrowth += (10 * random(2, 8));
	}

	if (V.SecExp.core.crimeLow >= 90) {
		r.push(`控制着生态建筑的全能犯罪组织可以轻而易举地削弱你的权威。`);
		authGrowth -= (10 * random(10, 20));
	} else if (V.SecExp.core.crimeLow >= 70) {
		r.push(`在生态建筑里犯罪称王，有权势的罪犯很容易削弱你的权威。`);
		authGrowth -= (10 * random(5, 15));
	} else if (V.SecExp.core.crimeLow >= 50) {
		r.push(`犯罪组织在生态建筑中根基深厚，他们的活动削弱了你的权威。`);
		authGrowth -= (10 * random(2, 8));
	}

	if (V.averageDevotion >= 50 && V.averageTrust >= 50) {
		r.push(`你的奴隶们的高度忠诚与信任充分体现了你的领导能力，有助于你的权威增长。`);
		authGrowth += (5 * ((V.averageDevotion + V.averageTrust) / 10));
	} else if (V.averageDevotion >= 50) {
		r.push(`奴隶们的高度忠诚充分说明了你的领导能力，有助于你的权威增长。`);
		authGrowth += (5 * (V.averageDevotion / 10));
	} else if (V.averageTrust >= 50) {
		r.push(`奴隶们的高度信任充分说明了你的领导能力，有助于你的权威增长。`);
		authGrowth += (5 * (V.averageTrust / 10));
	}

	if (V.arcologies[0].ownership >= 90) {
		r.push(`你拥有生态建筑的很大一部分，因此你的权威迅速提升。`);
	} else if (V.arcologies[0].ownership >= 70) {
		r.push(`你拥有生态建筑的很大一部分，使你的权威提升。`);
	} else if (V.arcologies[0].ownership >= 50) {
		r.push(`你拥有生态建筑的大部分，使你的权威缓慢提升。`);
	} else {
		r.push(`你对生态建筑的所有权较低，导致你的权威下降。`);
	}

	if (V.arcologies[0].ownership >= 50) {
		authGrowth += (5 * Math.trunc(V.arcologies[0].ownership / 10));
	} else {
		authGrowth -= (5 * Math.trunc(V.arcologies[0].ownership / 10));
	}

	const activeUnits = App.Mods.SecExp.battle.activeUnits();
	if (activeUnits >= 4) {
		r.push(`Your military is`);
		if (activeUnits >= 9) {
			r.push(`庞大；指挥如此多的部队极大地`);
		} else if (activeUnits >= 7) {
			r.push(`巨大；统领着如此多的士兵`);
		} else if (activeUnits >= 4) {
			r.push(`尺寸可观；统率着一支小军队`);
		}
		r.push(`increases your authority.`);
		authGrowth += (12 * activeUnits);
	}

	const SF = App.Mods.SecExp.assistanceSF('authority');
	r.push(SF.text); authGrowth += SF.bonus;

	const FSChattel = V.arcologies[0].FSChattelReligionist;
	if (FSChattel >= 50) {
		r.push(`宗教组织牢牢控制着你居民的思想，他们的教条 ${FSChattel >= 90 ? 'greatly' : ''} 有助于你的权威增长。`);
		authGrowth += FSChattel;
	}

	const FSRestart = V.arcologies[0].FSRestart;
	if (FSRestart >= 50) {
		r.push(`生态建筑的社会 ${FSRestart >= 90 ? 'extremely' : 'very'} 分层。下层阶级对 ${V.arcologies[0].FSNeoImperialistLaw2 === 1 ? 'Barons' : 'Societal Elite'} 的依赖会 ${FSRestart >= 90 ? 'greatly' : ''} 你的权威。`);
		authGrowth += FSRestart;
	}

	const FSPaternalist = V.arcologies[0].FSPaternalist;
	if (FSPaternalist >= 50) {
		r.push(`你的${FSPaternalist >= 90 ? 'extremely' : ''}家长制社会带来了不幸的副作用：在弧区传播危险理想，${FSPaternalist >= 90 ? 'greatly' : ''}损害你的权威。`);
		authGrowth -= Math.clamp(FSPaternalist, 0, 100);
	}

	const FSNull = V.arcologies[0].FSNull;
	if (FSNull >= 50) {
		r.push(`${FSNull >= 90 ? 'Extreme' : 'Mild'}的文化开放让危险思想在你的拱城蔓延，${FSNull >= 90 ? 'greatly' : ''}损害了你的权威。`);
		authGrowth -= FSNull;
	}

	if (V.SecExp.buildings.propHub) {
		if (V.SecExp.buildings.propHub.upgrades.miniTruth >= 1) {
			r.push(`你的真实性部门不知疲倦地工作，以在整座生态建筑中树立你的权威。`);
			authGrowth += (15 * V.SecExp.buildings.propHub.upgrades.miniTruth);
		}
		if (V.SecExp.buildings.propHub.upgrades.secretService >= 1) {
			r.push(`你的秘密机构持续监视任何潜在威胁，并在必要时进行干预。关于这个神秘安全机构和神秘失踪事件的传闻，使你的权威有所提升。`);
			authGrowth += (15 * V.SecExp.buildings.propHub.upgrades.secretService);
		}
	}

	if (App.Mods.SecExp.upkeep.edictsAuth() > 0) {
		r.push(`你的一部分权威被用于维持你的法令。`);
		authGrowth -= App.Mods.SecExp.upkeep.edictsAuth();
	}

	if (authGrowth > 0) {
		r.push(`本周<span class="green">权威增加了。</span>`);
	} else if (authGrowth === 0) {
		r.push(`本周<span class="yellow">权威没有变化。</span>`);
	} else {
		r.push(`本周<span class="red">权威下降了。</span>`);
	}
	App.Mods.SecExp.authorityX(authGrowth);

	if (V.SecExp.settings.rebellion.enabled === 1) {
		const authorityEffects = function(group) {
			let text;
			let bonus;
			if (V.SecExp.core.authority <= 3000) {
				text = `你极低的权威让${group}思想过于自由。`;
				bonus = 30;
			} else if (V.SecExp.core.authority <= 6000) {
				text = `你的权威过低，让${group}的思想过于自由。`;
				bonus = 25;
			} else if (V.SecExp.core.authority <= 9000) {
				text = `你的中等权威让${group}思考得有些过于自由。`;
				bonus = 20;
			} else if (V.SecExp.core.authority <= 12000) {
				text = `你的良好权威不允许${group}过于自由地思考。`;
				bonus = 15;
			} else if (V.SecExp.core.authority <= 15000) {
				text = `你的高权威不允许${group}过于自由地思考。`;
				bonus = 10;
			} else if (V.SecExp.core.authority <= 18000) {
				text = `你极高的权威不允许${group}过于自由地思考。`;
				bonus = 5;
			} else {
				text = `你的绝对权威不容 ${group} 有一丝自由思想。`;
				bonus = 1;
			}
			return {text, bonus};
		};

		let slave;
		let citizen;
		const CSratio = V.ACitizens / V.ASlaves;
		r.push(`<br><br><strong>奴隶安全分析：</strong>`);
		r.push(authorityEffects('slaves').text); slave = authorityEffects('slaves').bonus;
		if (CSratio <= 0.4) {
			r.push(`奴隶数量远多于公民，这让一些人怀疑主人是否足够强大以制止他们。`);
			slave += 30;
		} else if (CSratio <= 0.6) {
			r.push(`奴隶数量远多于公民，这让一些人怀疑主人是否足够强大以制止他们。`);
			slave += 25;
		} else if (CSratio <= 0.8) {
			r.push(`奴隶比公民还多，这让一些人怀疑主人是否足够强大到能阻止他们。`);
			slave += 20;
		} else if (CSratio <= 1) {
			r.push(`奴隶比公民还多，这让一些人怀疑主人是否足够强大到能阻止他们。`);
			slave += 15;
		} else if (CSratio <= 1.5) {
			r.push(`奴隶数量少于公民，这让一些人怀疑他们是否足够强大到能打败主人。`);
			slave += 10;
		} else if (CSratio >= 3) {
			r.push(`奴隶数量少于公民，这让一些人怀疑他们是否足够强大到能打败主人。`);
			slave -= 5;
		} else {
			r.push(`公民和奴隶人口足够平衡，不会造成任何问题。`);
			slave -= 1;
		}
		if (V.SecExp.core.security <= 10) {
			r.push(`生态建筑极低的安保水平为奴隶组织起来煽动闹事留下了空间。`);
			slave += 30;
		} else if (V.SecExp.core.security <= 30) {
			r.push(`生态建筑的低安保水平为奴隶组织起来和煽动闹事留下了空间。`);
			slave += 20;
		} else if (V.SecExp.core.security <= 60) {
			r.push(`生态城的中等安保水平不允许奴隶有自由空间来组织和煽动。`);
			slave += 10;
		} else if (V.SecExp.core.security >= 90) {
			r.push(`生态城的高安保水平不允许奴隶有自由空间来组织和煽动。`);
			slave -= 5;
		} else {
			r.push(`生态城的高安保水平不允许奴隶有自由空间来组织和煽动。`);
			slave -= 1;
		}
		if (FutureSocieties.isActive('FSDegradationist')) {
			r.push(`许多奴隶对你这个堕落主义社会深恶痛绝，以至于愿意奋起反抗主人以逃脱。`);
			slave += 30;
		} else if (FutureSocieties.isActive('FSPaternalist')) {
			r.push(`许多奴隶满足于生活在你的家长式社会中。`);
			slave -= 5;
		} else {
			slave += 5;
		}
		if (FutureSocieties.isActive('FSRestart')) {
			r.push(`许多奴隶对你的优生项目感到担忧，有些人因此走向激进。`);
			slave += 30;
		} else if (FutureSocieties.isActive('FSRepopulationFocus')) {
			r.push(`许多奴隶对你们的生育计划感到欣喜，因为这让他们有了繁衍的自由。`);
			slave -= 5;
		} else {
			slave += 5;
		}

		r.push(`<br><br><strong>公民安全分析：</strong>`);
		r.push(authorityEffects('your citizens').text); citizen = authorityEffects('your citizens').bonus;
		if (V.SecExp.core.crimeLow >= 90) {
			r.push(`生态城极高的犯罪率在你的市民中滋生了极端的不满。`);
			citizen += 30;
		} else if (V.SecExp.core.crimeLow >= 60) {
			r.push(`拱顶城市的高犯罪率在市民中滋生了强烈不满。`);
			citizen += 15;
		} else if (V.SecExp.core.crimeLow >= 30) {
			r.push(`生态建筑的犯罪率很低，让你的市民感到幸福和满足。`);
			citizen += 5;
		} else {
			r.push(`生态城极低的犯罪率让你的市民感到幸福而满足。`);
			citizen -= 5;
		}

		const militia = V.SecExp.edicts.defense.militia;
		const militarizedSociety = (new App.Utils.Arcology()).fsActiveSome(
			'FSRomanRevivalist', 'FSAztecRevivalist', 'FSEgyptianRevivalist',
			'FSEdoRevivalist', 'FSArabianRevivalist', 'FSChineseRevivalist',
			'FSNeoImperialist', 'FSAntebellumRevivalist');
		if (militia >= 1) {
			if (militia >= 4) {
				r.push(`你的 ${!militarizedSociety ? 'Many' : 'Some'} 名公民对你 ${militia === 5 ? 'extreme' : ''} 将弧光城社会军事化的做法感到反感。`);
				if (!militarizedSociety) {
					citizen += militia === 5 ? 20 : 15;
				} else {
					citizen += militia === 5 ? 10 : 5;
				}
			} else {
				citizen += !militarizedSociety ? 10 : -5;
			}
		}
		if (FutureSocieties.isActive('FSNull')) {
			r.push(`你给予生态建筑居民的文化自由，让许多较为保守的市民颇为不满。`);
			citizen += either(20, 30);
		}
		if (FutureSocieties.isActive('FSRestart')) {
			if (CSratio > 2 || CSratio > 1) {
				r.push(`你的市民对 ${CSratio > 2 ? 'noticeable' : ''} 相对于他们的人数而言奴隶不足感到不满。`);
				citizen += CSratio > 2 ? 20 : 15;
			} else if (CSratio < 0.5) {
				citizen -= 5;
			}
		} else if (FutureSocieties.isActive('FSRepopulationFocus')) {
			if (CSratio < 0.5 || CSratio < 1) {
				r.push(`你的公民对生育数量被生态建筑的奴隶超过感到不满。`);
				citizen += CSratio < 0.5 ? 20 : 15;
			} else if (CSratio > 1.4) {
				citizen += 5;
			}
		}

		slave = Math.clamp(slave, 0, 95);
		citizen = Math.clamp(citizen, 0, 95); // rolls to see if event happens - there's always a min 5% chance nothing happens
		const roll = random(1, slave + citizen);
		slave = Math.trunc(slave * V.SecExp.settings.rebellion.speed); citizen = Math.trunc(citizen * V.SecExp.settings.rebellion.speed);
		if (V.SecExp.buildings.riotCenter && V.SecExp.buildings.riotCenter.brainImplant === 106) {
			slave /= 2; citizen /= 2;
		}

		let rebellionEventFires;
		if (roll <= slave && random(1, 100) < slave) {
			rebellionEventFires = 'slave';
		} else if (roll > slave && random(1, 100) < citizen) {
			rebellionEventFires = 'citizen';
		}

		const oldTension = V.SecExp.rebellions.tension;
		if (rebellionEventFires) { // if there is an advancement selects a random mini event
			let miniEvent;
			let rand;
			V.SecExp.rebellions[rebellionEventFires + 'Progress'] += random(1, 5);
			if (V.SecExp.rebellions.tension !== 0) {
				V.SecExp.rebellions[rebellionEventFires + 'Progress'] *= Math.trunc(random(1, 5) * (V.SecExp.rebellions.tension / 100) * 10); // 进度随紧张度缩放\n\t\t\t}\n\t\t\tif (V.SecExp.rebellions.tension <= 33) {\n\t\t\t\tminiEvent = rebellionEventFires === 'slave' ? 1 : 4;
				V.SecExp.rebellions.tension += random(1, 5);
				rand = random(0, 6);
			} else if (V.SecExp.rebellions.tension <= 66) {
				miniEvent = rebellionEventFires === 'slave' ? 2 : 5;
				V.SecExp.rebellions.tension += random(5, 10);
				rand = random(0, 5);
			} else {
				miniEvent = rebellionEventFires === 'slave' ? 3 : 6;
				V.SecExp.rebellions.tension += random(10, 15);
				rand = random(0, 4);
			}

			r.push(`<br><br>`);
			const {HeU, heU, hisU, himU, himselfU} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");
			switch (miniEvent) {
				case 1:
					if (rand === 0) {
						r.push(`This week several slaves were found plotting the death of their master. They were quickly dealt with, but their owner's choice of punishment did little to calm tensions in the arcology.`);
					} else if (rand === 1) {
						r.push(`This week a large group of slaves attempted to escape. Several were recaptured, but others were deemed too dangerous and were shot on sight. The unfortunate circumstances raised the disapproval of many citizens, either because of the waste of good slaves or the brutality with which the operation was carried. With a bit of luck, however, the incident will be soon forgotten.`);
					} else if (rand === 2) {
						r.push(`This week books of unknown origin and dangerous content were found in the possession of several slaves. They were mostly sociopolitical treaties, making it clear that the intent of the ones responsible was to fan the fire of rebellion. The books were quickly collected and archived, hopefully this affair will not have lasting consequences.`);
					} else if (rand === 3) {
						r.push(`This week a citizen was caught giving refuge to an escaped slave. He was not able to pay for the value of the stolen goods, so he was processed as the case required and the slave returned to their rightful master. Many questions however remain without answers.`);
					} else if (rand === 4) {
						r.push(`This week a member of a well known anti-slavery group was caught trying to infiltrate the arcology. During the capture attempt shots were fired and several guards were injured, and in the end the fugitive unfortunately managed to escape. Reports indicate several slaves helped the criminal, some going as far as using themselves as shields against the bullets of the security drones.`);
					} else if (rand === 5) {
						r.push(`本周，一名奴隶在一家工厂里试图破坏机器时被抓获。 ${HeU} explained ${hisU} action as "试图保护${himselfU}免受危险机器的伤害". 报告证实，该装置确实相当致命，自安装以来已导致数名奴隶死亡，但那娴熟的…… ${heU} handled the sabotage leaves open the possibility of a deliberate plan or even external help.`);
					} else {
						r.push(`This week a slave was found dead in one of the sewer tunnels. It seems ${heU} 被尖锐物体反复刺伤。 ${HeU} was fairly famous for ${hisU} capabilities as a slave trainer; ${hisU} 老主人花了一大笔钱试图找到 ${himU} once he realized ${heU} was missing. The episode might have been a simple mugging gone wrong, but ${hisU} 他作为驯奴者的活动可能在其中起了作用 ${hisU} homicide.`);
					}
					break;
				case 2:
					if (rand === 0) {
						r.push(`本周传来了一些奇怪的消息: it seems some assemblies of slaves were observed several nights in a row. The slaves were traced and their masters notified, but many suspect there may be something deeper than a few slaves congregating in the night.`);
					} else if (rand === 1) {
						r.push(`This week an underground railroad was discovered. The rebels did not go down without a fight, but in the end your ${V.mercenaries >= 1 ? 'mercenaries' : 'security drones'} 成功摧毁了他们用来把奴隶运出生态建筑的旧隧道。`);
					} else if (rand === 2) {
						r.push(`This week a famous citizen was assaulted and brutally murdered by his slaves. The ones responsible were apprehended and dealt with easily enough, but the mere fact something like this could have happened is concerning. Those slaves had to be aware of their certain doom.`);
					} else if (rand === 3) {
						r.push(`This week a group of slavers entering the arcology was assaulted. Many reported heavy injuries, but fortunately there were no casualties. The attackers were disguised, but the security systems already identified several slaves who were likely part of the group, based on camera feeds.`);
					} else if (rand === 4) {
						r.push(`This week the waterways were found infected by a virulent pathogen. The cause was later found to be a diseased slave that died while in the maintenance tunnels. It's not clear if the slave was there because of orders given to ${himU} or if ${heU} was trying to escape.`);
					} else {
						r.push(`This week a sleeper cell of a famous anti slavery organization was discovered in the low levels of the arcology. The group, however, was aware of the coming security forces and retreated before they could be dealt with.`);
					}
					break;
				case 3:
					if (rand === 0) {
						r.push(`This week a group of slaves took control of one of the manufacturing plants and barricaded themselves inside. It took several days of negotiations and skirmishes to finally end this little insurrection. Many of the slaves involved will be executed in the next few days.`);
					} else if (rand === 1) {
						r.push(`This week a number of shops were burned to the ground by rioting slaves and sympathetic citizens. It took considerable effort for the security forces to take control of the situation. Harsh punishment is required and scheduled for the instigators.`);
					} else if (rand === 2) {
						r.push(`This week a mass escape attempt was barely stopped before becoming a catastrophe. Many citizens were trampled by the desperate horde of slaves. It will take some time to restore the streets involved to working order.`);
					} else if (rand === 3) {
						r.push(`This week a number of riots inflamed the arcology. Many slaves took violent actions against citizens and security personnel. The number of victims keeps getting higher as still now the last sparks of revolt are still active.`);
					}
					break;
				case 4:
					if (rand === 0) {
						r.push(`This week a citizen refused to pay rent, claiming ideological opposition to the arcology's ownership policies. He was quickly dealt with, but his words might not have fallen silent yet.`);
					} else if (rand === 1) {
						r.push(`This week books of unknown origin and dangerous content were found in the possession of several citizens. They were mostly sociopolitical treaties, making it clear that the intent of the ones responsible was to fan the fire of rebellion. Most of them were bought and archived, but a few are still circling amongst the citizens of the arcology.`);
					} else if (rand === 2) {
						r.push(`This week a citizen was caught giving refuge to other citizens, who would be liable to be enslaved because of their debts. The situation was quickly resolved, but the misplaced generosity of that citizen might have inflamed a few souls.`);
					} else if (rand === 3) {
						r.push(`This week a citizen died in one of the factories. His death sparked some outrage, even some talk of protests against the owners of the factory, but things seem to have calmed down for now.`);
					} else if (rand === 4) {
						r.push(`This week a citizen refused to be evicted from his house. After some negotiations the man was forcibly removed from the property by your security forces. Unfortunately the forced entry caused some damage to the building.`);
					} else if (rand === 5) {
						r.push(`This week a citizen refused to be enslaved as his contract established. With an impressive display of his rhetoric capabilities he managed to gather a small crowd agreeing with his position. The impromptu assembly was promptly disrupted by the drones.`);
					} else {
						r.push(`This week a security drone was found disabled and stripped of important electronic components. It seems the act was not dictated by greed, as the most precious parts of the drone were left on the machine, but rather to cover up something that the drone saw.`);
					}
					break;
				case 5:
					if (rand === 0) {
						r.push(`This week a factory was subject to a strike by a group of citizens protesting against the owner. They were promptly arrested and the factory returned to its rightful proprietor by your security department.`);
					} else if (rand === 1) {
						r.push(`This week a group of citizens organized a protest against the systemic enslavement of the citizens of the arcology. Their little parade gathered a surprisingly large crowd, but it was nonetheless quickly suppressed by your forces.`);
					} else if (rand === 2) {
						r.push(`This week the security department registered the formation of several assemblies of citizens, whose purpose seems to be political in nature. For now no further steps were taken, but it's a worrying sign of further political opposition within the arcology.`);
					} else if (rand === 3) {
						r.push(`This week there was a protest against one of the wealthiest citizen of the arcology. Many criticize his near monopoly. Supporters of the citizen met the protesters on the streets and it was just thanks to the intervention of the security drones that violence was avoided.`);
					} else if (rand === 4) {
						r.push(`This week several cameras were sabotaged and in many cases damaged beyond repair. A group of anonymous citizens claims to be responsible; 他们的动机显然是方舟城内过度的监控，而他们的袭击是对侵犯隐私的回应。`);
					} else {
						r.push(`This week several citizens barricaded themselves in a private brothel. It seems their intention is to protest against the use of ex-citizens in the sex trade, claiming that such a position is unfitting for them. The problem was quickly resolved with the intervention of the security department.`);
					}
					break;
				case 6:
					if (rand === 0) {
						r.push(`This week the arcology was shaken by a number of strikes throughout the manufacturing levels. Many lament the predatory nature of Free Cities society, many other just want to cause damage to their perceived oppressors. It was a significant effort for the security department to stop all protests.`);
					} else if (rand === 1) {
						r.push(`This week several factories were set aflame by their workers. The security department worked day and night to control the fire and apprehend the criminals behind the act. Many are known dissidents, but there are a fair few new faces within them. This is a worrying sign.`);
					} else if (rand === 2) {
						r.push(`This week numerous riots exploded all over the arcology. Many citizens took to the streets to protest against the arcology owner and its supporters. The security forces slowly managed to stop the rioters, with no small amount of trouble and only through generous use of violence.`);
					} else if (rand === 3) {
						r.push(`This week a massive protest of citizens and slaves gathered just outside the penthouse. The crowd was dispersed only after several hours. There were several victims from both sides and no shortage of injured.`);
					}
					break;
			}
			V.SecExp.rebellions.tension = Math.clamp(V.SecExp.rebellions.tension, 0, 100);
		} else if (V.SecExp.rebellions.tension > 0) { // otherwise SecExp.rebellions.tension decays
			r.push(`<br><br><strong>Tension</strong>:`);
			if (V.SecExp.buildings.riotCenter && V.SecExp.buildings.riotCenter.upgrades.freeMedia >= 1) {
				r.push(`你提供的保障性自由媒体准入对缓解生态建筑内的紧张局势大有裨益。`);
				V.SecExp.rebellions.tension = Math.trunc(Math.clamp(V.SecExp.rebellions.tension - V.SecExp.buildings.riotCenter.upgrades.freeMedia / 2, 0, 100));
			}
			r.push(`由于没有值得注意的事件发生，生态建筑内的紧张局势得以缓和。`);
			V.SecExp.rebellions.tension = Math.trunc(Math.clamp(V.SecExp.rebellions.tension * 0.97, 0, 100));
		}

		if (V.SecExp.rebellions.tension < oldTension) {
			r.push(`<br><br>本周 <span class="green">tensions relaxed.</span><br>`);
		} else if (V.SecExp.rebellions.tension === oldTension && V.SecExp.rebellions.tension !== 0) {
			r.push(`<br><br>本周 <span class="yellow">tensions did not change.</span><br>`);
		} else if (V.SecExp.rebellions.tension > oldTension) {
			r.push(`<br><br>本周 <span class="red">tension rose</span> and <span class="red">${rebellionEventFires} malcontent increased.</span><br>`);
		} else if (!Number.isInteger(V.SecExp.rebellions.tension)) {
			r.push(`<br><br><span class="red">Error: 紧张度超出可接受范围。</span><br>`);
		}

		App.Mods.SecExp.generator.rebellion(); // rolls for rebellions
	}
	return App.Events.makeNode(r);
};
