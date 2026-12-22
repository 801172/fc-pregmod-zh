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
		r.push(`你的军队`);
		if (activeUnits >= 9) {
			r.push(`庞大；指挥如此多的部队极大地`);
		} else if (activeUnits >= 7) {
			r.push(`巨大；统领着如此多的士兵`);
		} else if (activeUnits >= 4) {
			r.push(`尺寸可观；统率着一支小军队`);
		}
		r.push(`提高你的权威。`);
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
		r.push(authorityEffects('你的市民').text); citizen = authorityEffects('你的市民').bonus;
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
						r.push(`本周发现数名奴隶密谋杀害他们的主人。他们很快被处理掉，但主人选择的惩罚几乎没有缓解生态建筑内的紧张局势。`);
					} else if (rand === 1) {
						r.push(`本周，一大群奴隶试图逃跑。其中一些被重新抓获，但另一些被认为过于危险而当场击毙。这一不幸事件引起了许多公民的不满，或者是因为浪费了好奴隶，或者是因为行动执行的残暴。不过，运气好的话，这件事很快就会被遗忘。`);
					} else if (rand === 2) {
						r.push(`本周，在几名奴隶的持有物中发现了来源不明且内容危险的书籍。它们大多是社会政治论著，清楚表明幕后之人的意图是煽动叛乱之火。这些书很快被收缴并归档，希望此事不会留下持久后果。`);
					} else if (rand === 3) {
						r.push(`本周，一名公民因窝藏一名逃跑奴隶而被捕。他无力支付被盗财产的价值，因此按案件要求被处理，奴隶则归还给其合法主人。然而，许多问题仍然没有答案。`);
					} else if (rand === 4) {
						r.push(`本周，一个知名反奴隶制组织的成员在试图潜入生态建筑时被捕。在抓捕过程中发生了枪击，数名守卫受伤，最终该逃犯不幸成功逃脱。报告显示，有几名奴隶帮助了这名罪犯，有些人甚至用自己的身体挡住安保无人机的子弹。`);
					} else if (rand === 5) {
						r.push(`本周，一名奴隶在一家工厂里试图破坏机器时被抓获。 ${HeU} 解释了 ${hisU} 行动为 "试图保护${himselfU}免受危险机器的伤害". 报告证实，该装置确实相当致命，自安装以来已导致数名奴隶死亡，但那娴熟的…… ${heU} 处理了破坏行为，这留下了存在蓄意计划甚至外部帮助的可能性。`);
					} else {
						r.push(`本周在一条下水道隧道中发现一名奴隶尸体。看起来，${heU} 被尖锐物体反复刺伤。 ${HeU}在被发现失踪之前${hisU} capabilities as a slave trainer; ${hisU} 老主人花了一大笔钱试图找到 ${himU}曾经相当出名${heU}似乎${hisU} 他作为驯奴者的活动可能在其中起了作用 ${hisU}是谋杀案。`);
					}
					break;
				case 2:
					if (rand === 0) {
						r.push(`本周传来了一些奇怪的消息：似乎有几次连续的夜晚观察到了奴隶的集会。这些奴隶被追踪并通知了他们的主人，但许多人怀疑这背后可能隐藏着比几个奴隶更深层的东西。ves congregating in the night.`);
					} else if (rand === 1) {
						r.push(`本周发现了一条地下铁路。叛乱者并没有轻易投降，但最终你的${V.mercenaries >= 1 ? 'mercenaries' : 'security drones'} 成功摧毁了他们用来把奴隶运出生态建筑的旧隧道。`);
					} else if (rand === 2) {
						r.push(`本周，一名著名公民遭到其奴隶袭击并被残忍杀害。肇事者被抓获并轻松处理，但竟然可能发生这种事本身就令人担忧。那些奴隶肯定知道自己在劫难逃。`);
					} else if (rand === 3) {
						r.push(`本周，一群进入生态建筑的奴隶贩子遭到袭击。许多人报告受重伤，但幸运的是没有人员死亡。袭击者进行了伪装，但安保系统已根据摄像头画面确认了几名很可能属于该团伙的奴隶。`);
					} else if (rand === 4) {
						r.push(`本周，水道被发现感染了一种致命病原体。后来查明，原因是一名患病的奴隶死在维护隧道中。目前尚不清楚这名奴隶出现在那里是因为 ${himU} 下达的命令，还是 ${heU} 试图逃跑。`);
					} else {
						r.push(`本周，一个著名反奴隶制组织的潜伏小组在生态建筑下层被发现。然而，该组织察觉到安保部队即将到来，在遭到处置前便已撤退。`);
					}
					break;
				case 3:
					if (rand === 0) {
						r.push(`本周，一群奴隶控制了一座制造厂并设障固守在内。经过数天的谈判和小规模冲突，这场小小的叛乱才最终平息。许多参与其中的奴隶将在接下来几天内被处决。`);
					} else if (rand === 1) {
						r.push(`本周，一群暴动的奴隶和同情他们的市民烧毁了几家商店。安保部队花费了相当大的力气才控制住局势。必须严惩煽动者，相关惩罚已经安排。`);
					} else if (rand === 2) {
						r.push(`本周，一场大规模逃亡企图在酿成灾难前勉强被制止。许多市民被绝望的奴隶人群踩踏。相关街道需要一段时间才能恢复正常秩序。`);
					} else if (rand === 3) {
						r.push(`本周，多起骚乱席卷生态建筑。许多奴隶对市民和安保人员采取暴力行动。随着叛乱最后的火花仍在燃烧，受害者人数还在不断上升。`);
					}
					break;
				case 4:
					if (rand === 0) {
						r.push(`本周，一名市民拒绝支付租金，声称出于意识形态原因反对生态建筑的所有权政策。他很快被处理，但他的言论可能尚未沉寂。`);
					} else if (rand === 1) {
						r.push(`本周，几名市民被发现持有来源不明、内容危险的书籍。这些书大多是社会政治论著，清楚表明责任者的意图是煽动叛乱。其中大部分已被买下并归档，但仍有少数在生态建筑的市民中流传。`);
					} else if (rand === 2) {
						r.push(`本周，一名市民被发现收留其他市民，而这些人因债务可能被奴役。情况很快得到解决，但这名市民不合时宜的慷慨可能已经煽动了一些人。`);
					} else if (rand === 3) {
						r.push(`本周，一名市民在一家工厂死亡。他的死引发了一些愤怒，甚至出现了抗议工厂主的议论，但事态目前似乎已经平息。`);
					} else if (rand === 4) {
						r.push(`本周，一名市民拒绝被驱逐出自己的房屋。经过一番谈判，此人被你的安保部队强行带离。不幸的是，强行进入对建筑造成了一些损坏。`);
					} else if (rand === 5) {
						r.push(`本周，一名市民拒绝按照合同约定被奴役。他凭借令人印象深刻的辩才召集了一小群赞同其立场的人。这场临时集会被无人机迅速驱散。`);
					} else {
						r.push(`本周，一架安保无人机被发现失灵，重要电子元件被拆走。这一行为似乎并非出于贪婪，因为无人机最贵重的部件仍留在机上，而是为了掩盖无人机看到的某些东西。`);
					}
					break;
				case 5:
					if (rand === 0) {
						r.push(`本周，一家工厂遭到一群市民罢工，他们抗议工厂主。这些人被迅速逮捕，工厂由你的安保部门归还合法业主。`);
					} else if (rand === 1) {
						r.push(`本周，一群市民组织了一场抗议，反对生态建筑对市民的系统性奴役。他们的小规模游行聚集了出人意料的大批人群，但仍被你的部队迅速镇压。`);
					} else if (rand === 2) {
						r.push(`本周，安全部门登记了数起公民集会的成立，其目的似乎具有政治性质。目前尚未采取进一步措施，但这是拱顶都市内部政治反对力量进一步增强的令人担忧的迹象。`);
					} else if (rand === 3) {
						r.push(`本周，针对拱顶都市最富有的公民之一发生了一场抗议。许多人批评他的近乎垄断地位。该公民的支持者在街头与抗议者对峙，多亏安全无人机的介入才避免了暴力。`);
					} else if (rand === 4) {
						r.push(`这周几台摄像头被破坏，许多情况下损坏得无法修复。一群匿名市民声称对此负责；他们的动机显然是方舟城内过度的监控，而他们的袭击是对侵犯隐私的回应。`);
					} else {
						r.push(`本周，数名公民将自己封锁在一家私人妓院内。他们的意图似乎是抗议在性交易中使用前公民，声称这种安排对他们不合适。在安全部门的介入下，问题很快得到解决。`);
					}
					break;
				case 6:
					if (rand === 0) {
						r.push(`本周，整个制造层发生的一系列罢工震动了拱顶都市。许多人哀叹自由城市社会的掠夺性质，另一些人则只想对他们所认为的压迫者造成破坏。安全部门为制止所有抗议付出了巨大努力。`);
					} else if (rand === 1) {
						r.push(`本周，数家工厂被工人纵火焚烧。安全部门日夜工作以控制火势并逮捕幕后罪犯。其中许多人是已知的异见者，但也出现了不少新面孔。这是一个令人担忧的迹象。`);
					} else if (rand === 2) {
						r.push(`本周，拱顶都市各地爆发了多起骚乱。许多公民走上街头抗议拱顶都市所有者及其支持者。安全部队经过不小的麻烦，并仅靠大量使用暴力才慢慢制服了骚乱者。`);
					} else if (rand === 3) {
						r.push(`本周，一大群公民和奴隶聚集在顶层公寓外进行抗议。人群数小时后才被驱散。双方都有数名受害者，伤者也不少。`);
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
			r.push(`<br><br>本周 <span class="red">紧张局势上升</span>和<span class="red">${rebellionEventFires}不满情绪增加。</span><br>`);
		} else if (!Number.isInteger(V.SecExp.rebellions.tension)) {
			r.push(`<br><br><span class="red">Error: 紧张度超出可接受范围。</span><br>`);
		}

		App.Mods.SecExp.generator.rebellion(); // rolls for rebellions
	}
	return App.Events.makeNode(r);
};
