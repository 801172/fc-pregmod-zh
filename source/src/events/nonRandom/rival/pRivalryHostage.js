// cSpell:ignore tard

App.Events.pRivalryHostage = function() {
	return execute();

	function execute() {
		const node = new DocumentFragment();
		V.rival.hostageState = 1;
		const hostage = getHostage();
		hostage.actor = createHostage();
		const hostageActor = hostage.actor;
		App.Events.drawEventArt(node, hostageActor);

		switch (V.rival.FS.name) {
			case "Maturity Preferentialism":
			case "Petite Admiration":
			case "Statuesque Glorification":
			case "Youth Preferentialism":
				hostage.wife = GenerateNewSlave("XX");
		}

		const {
			He, His,
			he, him, himself, his, girl, woman, sister
		} = getPronouns(hostageActor);
		const {
			HeR,
			heR, hisR
		} = getPronouns({pronoun: (V.rival.gender === 2) ? 1 : 0}).appendSuffix("R");
		const {girlU} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");
		const {womanP, girlP} = getPronouns(V.PC).appendSuffix("P");
		const {woman2, girl2, he2, his2} = getPronouns(hostage.wife || {pronoun : 0}).appendSuffix("2");
		let r = [];

		let closer = 0;
		r.push(`与敌对城邦开战仅数日，你便收到了对手发来的一段视频讯息。待 ${V.assistant.name} 确认文件安全无虞后，你清空办公室，将其打开。令你意外的是，办公桌上出现的是两张面孔，而非一张。其中一张是你的对手；片刻之后，你记起了另一张面孔是谁。你认出 ${him} 来自你的`);
		if (isPCCareerInCategory("wealth")) {
			if (V.PC.career === "wealth" || V.PC.career === "trust fund" || V.PC.actualAge > 16) {
				r.push(`作为富有闲适的${womanP}的那段时间。${He}是个漂亮的小派对${girl}，混迹于那些圈子。你们从未特别亲近，`);
			} else if (V.PC.career === "rich kid") {
				r.push(`小时候手头钱多得离谱。${He}是个漂亮的小派对${girl}，`);
				if (hostageActor.actualAge >= V.PC.actualAge + 6) {
					r.push(`只比你年长几岁，却让你明白了什么叫做真正的放纵。`);
				} else {
					r.push(`与你年龄相仿，你曾与之共度大量时光。`);
				}
				r.push(`你不能说你们一直保持着联系，`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("escort")) {
			r.push(`作为性放荡的${womanP}的那段时光。`);
			if (V.PC.career === "escort" || V.PC.career === "prostitute" || V.PC.actualAge > 16) {
				r.push(`混迹于同样的性圈子。你们从来不算特别亲近，`);
			} else if (V.PC.career === "child prostitute") {
				if (hostageActor.actualAge >= V.PC.actualAge + 6) {
					r.push(`${He}是个漂亮的小荡妇，她一直密切关注着你，确保你安全，就好像${he}是你的大${sister}一样。`);
				} else {
					r.push(`${He} 是一个和你年纪相仿的漂亮小妓女，你大部分时间都和她在一起。你们一起玩耍，一起洗澡，一起接待客人，甚至一起失去了处男之身。`);
				}
				r.push(`在你飞黄腾达的过程中，你失去了${him}的消息，`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("servant")) {
			r.push(`作为${womanP}的奴役时间。${He}曾是`);
			if (V.PC.career === "servant" || V.PC.career === "handmaiden" || V.PC.actualAge > 16) {
				if (V.PC.title === 1) {
					r.push(`maid`);
				} else {
					r.push(`fellow maid`);
				}
				r.push(`在你已故的主人手下。`);
				if (V.PC.title === 0 && V.seePreg) {
					r.push(`你可能已经为${his}接生过好几个孩子，但你`);
				} else {
					r.push(`你`);
				}
				r.push(`从未特别亲近，`);
			} else if (V.PC.career === "child servant") {
				r.push(`你已故主人手下的同僚仆人`);
				if (hostageActor.actualAge >= V.PC.actualAge + 6) {
					r.push(`花费了大量 ${his} 时间来养育`);
					if (hostageActor.counter.birthsTotal > 0 && V.seePreg) {
						r.push(`你，即使背负着${his}自己日渐隆起的孕肚。`);
					} else {
						r.push(`you.`);
					}
					if (V.seePreg) {
						if (V.PC.counter.birthMaster >= 8) {
							r.push(`你的主人可不是会浪费${girlP}卵子的人，你也不例外。当你的八胞胎不可避免地让你卧床不起时，你完全依赖${his}的照料。`);
						} else if (V.PC.counter.birthMaster >= 1) {
							r.push(`你的主人不是会浪费${girlP}卵子的人，你也不例外。你非常依赖${his}的帮助，一边艰难地带着你的`);
							if (V.PC.counter.birthMaster >= 2) {
								r.push(`twins.`);
							} else {
								r.push(`pregnancy.`);
							}
						}
					}
				} else {
					r.push(`和你年龄相仿。你花了很多时间玩耍和做家务`);
					if (V.seePreg && (hostageActor.counter.birthsTotal > 0 || V.PC.counter.birthMaster >= 1)) {
						r.push(`together, and later,`);
						if (hostageActor.counter.birthsTotal > 0) {
							if (V.PC.counter.birthMaster >= 8) {
								r.push(`只是彼此依偎着休息，因为${he}从未因怀孩子而肿胀到${he}再也无法动弹的地步。`);
							} else if (V.PC.counter.birthMaster >= 2) {
								r.push(`学习如何挺着孕肚正常生活。`);
							} else {
								r.push(`探索${his}怀着孩子的年轻身体。`);
							}
						} else if (V.PC.counter.birthMaster >= 8) {
							r.push(`享受着 ${he} 对你狭窄小子宫的百般宠爱。`);
						} else if (V.PC.counter.birthMaster >= 1) {
							r.push(`享受着${his}好奇的双手抚摸着你的曲线。`);
							if (V.PC.counter.birthMaster >= 2) {
								r.push(`twins-swollen middle.`);
							} else if (V.PC.counter.birthMaster >= 1) {
								r.push(`pregnant belly.`);
							}
						}
					} else {
						r.push(`together.`);
					}
				}
				r.push(`在你飞黄腾达的过程中，你失去了${him}的消息，`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("gang")) {
			if (V.PC.career === "gang") {
				r.push(`当帮派头目的时光。${He} 曾是你最得力的手下之一，但你从未靠得足够近，`);
			} else if (V.PC.career === "hoodlum" || V.PC.actualAge > 16) {
				r.push(`和那帮人待在一起的时光。${He} 常常吸引你的目光，但你们从未特别亲近，`);
			} else if (V.PC.career === "street urchin") {
				r.push(`流落街头的时间。`);
				if (hostageActor.actualAge >= V.PC.actualAge + 6) {
					r.push(`${He} 是个迷人的流浪 ${girl}，一直留意着你的安全，就好像 ${he} 是你的大 ${sister} 一样。${He} 甚至帮你成为了帮派新人。`);
				} else {
					r.push(`${He} 是另一个和你共度了大部分时光的贫困孩子。你们一起翻找残羹剩饭，夜里互相取暖，甚至一起加入了同一个帮派成为新成员。`);
				}
				if (hostageActor.weight > 0) {
					r.push(`${He}体重增加得惊人，所以至少${he}吃得很好。`);
				}
				r.push(`在你飞黄腾达的过程中，你失去了${him}的消息，`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("BlackHat")) {
			if (V.PC.career === "BlackHat") {
				r.push(`做雇佣黑客的那段时间。${He}在工作上支持过你，甚至发过一些${himself}的精选照片，但你们其实从未真正亲近，`);
			} else if (V.PC.career === "hacker" || V.PC.actualAge > 16) {
				r.push(`以前当黑客消遣的时光。你们俩都偷拍到了一些彼此的美照，可能还决定更进一步。你们可能只是交换了一些淫秽信息和图片，`);
			} else if (V.PC.career === "script kiddy") {
				r.push(`当黑客消遣的时光。`);
				if (hostageActor.actualAge >= V.PC.actualAge + 6) {
					r.push(`${He} 曾是个可爱的家里蹲，教会了你如何搞黑客入侵。`);
				} else {
					r.push(`${He}是另一个你经常一起排练剧本、或拿其练手的孩子，考虑到你藏有${him}的裸照。`);
				}
				r.push(`你在向上爬的过程中，始终没能找到时间去看看${him}，`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("capitalist")) {
			if (V.PC.career === "capitalist") {
				r.push(`风险投资事业。${He} 是一位崭露头角的经理，年轻、迷人又聪明。你从未与 ${him} 有过特别密切的合作，`);
			} else if (V.PC.career === "entrepreneur" || V.PC.actualAge > 16) {
				r.push(`商界生涯。${He}曾是一名实习生，年轻、迷人又聪明。你从未太注意过${him}，`);
			} else if (V.PC.career === "business kid") {
				r.push(`career in business.`);
				if (hostageActor.actualAge >= V.PC.actualAge + 6) {
					r.push(`${He}曾是个漂亮的高年级学生，辅导过你商业课程。`);
				} else {
					r.push(`${He}曾是个可爱的同学，你花了很多时间与其一起学习商业的门道。`);
				}
				r.push(`你不能说你们一直保持着联系，`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("mercenary")) {
			if (V.PC.career === "mercenary" || V.PC.career === "recruit" || V.PC.actualAge > 16) {
				r.push(`雇佣兵生涯。${He} 负责后勤支援，聪明又漂亮，但缺少那种必不可少的硬气。你们的关系从未那么亲近，`);
			} else if (V.PC.career === "child soldier") {
				r.push(`作为征召兵的时光。`);
				if (hostageActor.actualAge >= V.PC.actualAge + 6) {
					r.push(`${He}曾是一名漂亮的士兵，和你一样从小就经历过战斗。危险来临时，${He}总是照看你。`);
				} else {
					r.push(`${He}是另一名与你并肩作战的少年兵。当战斗变得过于残酷时，你们总是彼此支持。`);
				}
				r.push(`你不确定他们后来怎么了，`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("engineer")) {
			if (V.PC.career === "engineer" || V.PC.career === "construction" || V.PC.actualAge > 16) {
				r.push(`作为生态建筑工程师的职业。${He}不过是个被美化的销售${woman}，拥有推销整座生态建筑所需的出众容貌和极高才智。你们从未亲近过，`);
			} else if (V.PC.career === "worksite helper") {
				r.push(`从事建筑工作的职业生涯。`);
				if (hostageActor.actualAge >= V.PC.actualAge + 6) {
					r.push(`${He}是一位常来工地的漂亮年长${girl}。${he}既惊艳又聪慧，你毫不怀疑${he}会大有前途。`);
				} else {
					r.push(`${He}曾是个可爱的小${girl}，喜欢到工地来问问题。${He}有设计天赋，喜欢和你分享${his}的想法。`);
				}
				r.push(`你不能说你们一直保持着联系，`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("medicine")) {
			r.push(`career in medicine.`);
			if (V.PC.career === "medicine" || V.PC.career === "medical assistant" || V.PC.actualAge > 16) {
				r.push(`${He}曾是一名外科护士，是最优秀的那种。${He}聪明、漂亮，而且${he}手很稳。你们从未那么亲近，`);
			} else if (V.PC.career === "nurse") {
				if (hostageActor.actualAge >= V.PC.actualAge + 6) {
					r.push(`${He}曾是一位漂亮的年长护士，教了你许多关于医学和病人护理的小知识。`);
				} else {
					r.push(`${He}是另一位和你共事的小护士，逗病人开心，并尽${his}所能不碍事。`);
				}
				r.push(`你不能说你们一直保持着联系，`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("slaver")) {
			if (V.PC.career === "slaver" || V.PC.career === "slave overseer" || V.PC.actualAge > 16) {
				r.push(`奴隶贩子的职业生涯。${He}曾是某个奴隶接收栏的看守，而且是个臭名昭著的看守。没有人像${he}那样热衷于驯服新奴隶。你们从未那么亲近，`);
			} else if (V.PC.career === "slave tender") {
				r.push(`照看奴隶的时间。`);
				if (hostageActor.actualAge >= V.PC.actualAge + 6) {
					r.push(`${He}曾是一位漂亮但略显吓人的年长${girl}，警惕地照看着奴隶们和你，几乎像个脾气暴躁的大${sister}。`);
				} else {
					r.push(`${He} 曾是个小 ${girl}，和你一起帮忙清洁并喂养奴隶。你们配合得相当不错；如果新抓来的奴隶以为打倒一个孩子很容易，他们很快就会学会提防背后。`);
				}
				r.push(`你不能说你们一直保持着联系，`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("celebrity")) {
			r.push(`作为小名人的时光。`);
			if (V.PC.career === "celebrity" || V.PC.career === "rising star" || V.PC.actualAge > 16) {
				r.push(`${He}曾是个漂亮的小追星族，在各个随从团队之间飘来飘去。你们从未特别亲近，`);
			} else if (V.PC.career === "child star") {
				if (hostageActor.actualAge >= V.PC.actualAge + 6) {
					r.push(`${He} 是一位年长的 ${girl}，不仅在片场担任你的 ${sister}，还教你演艺圈的种种门道。`);
				} else {
					r.push(`${He} 曾是一名童星，经常与你一起被安排演出。以至于你们开始被当作手足而非竞争对手。`);
				}
				r.push(`你不能说你们一直保持着联系，`);
				closer = 1;
			}
		} else if (isPCCareerInCategory("arcology owner")) {
			r.push(`曾拥有另一座生态建筑。${He}是一位支持你政府的杰出公民。你们从未特别亲近，`);
		}
		if (closer !== 1) {
			r.push(`但你确实记得${him}，而你的对手也知道这一点。这显然是${heR}能想出的、用来激起情绪反应的最好办法。`);
		} else {
			r.push(`但你曾与${him}关系密切，而你的对手知道这一点。${HeR}在想办法激起情绪反应时，显然做了${hisR}研究。`);
		}

		App.Events.addParagraph(node, r);
		r = [];

		r.push(`"你好，${PlayerName()}，" 你的对手冷笑道。"很抱歉把你从`);
		switch (V.rival.FS.name) {
			case "Racial Subjugationism":
				r.push(`抽打某个可怜的 ${V.arcologies[0].FSSubjugationistRace} ${girlU} 的背部直到流血，`);
				break;
			case "Racial Supremacism":
				r.push(`给 ${V.arcologies[0].FSSubjugationistRace} 女孩们口交，或者你空闲时间干的随便什么事，`);
				break;
			case "Gender Radicalism":
				r.push(`操你那些娈童的屁股，或者不管你闲暇时都干些什么，`);
				break;
			case "Gender Fundamentalism":
				r.push(`与你的奴隶妻子们共度下午茶时光，`);
				break;
			case "Repopulation Focus":
				r.push(`在胎盘里打滚，或者不管你在空闲时间都做些什么，`);
				break;
			case "Eugenics":
				r.push(`和你的“精英”们围成一圈互相手淫，或者不管你空闲时间做些什么，`);
				break;
			case "Paternalism":
				r.push(`与你的奴隶牵手的时间，`);
				break;
			case "Degradationism":
				r.push(`把名字缝进某个可怜${girlU}的会阴，或者你闲暇时干的随便什么勾当，`);
				break;
			case "Body Purism":
				r.push(`和你完美纯洁的小天使们玩过家家，或者不管你空闲时间做什么，`);
				break;
			case "Transformation Fetishism":
				r.push(`把硅胶塞进某个可怜${girlU}的鼻孔里，`);
				break;
			case "Youth Preferentialism":
				r.push(`你那糟糕的女学生幻想游戏时间，`);
				break;
			case "Maturity Preferentialism":
				r.push(`世界领先的下垂乳房收藏，`);
				break;
			case "Slimness Enthusiasm":
				r.push(`你的病态收藏的平胸婊子，`);
				break;
			case "Asset Expansionism":
				r.push(`你令人作呕的乳房怪物，`);
				break;
			case "Pastoralism":
				r.push(`你最会放屁的牛仔女孩们，`);
				break;
			case "Physical Idealism":
				r.push(`你那些汗湿的氨纶复古收藏，`);
				break;
			case "Hedonistic Decadence":
				r.push(`你那油腻、胀气的脂肪堆，`);
				break;
			case "Chattel Religionism":
				r.push(`你的下午祈祷会，`);
				break;
			case "Multiculturalism":
				r.push(`无论你做了什么来为你那乏味的生态建筑增添活力，`);
				break;
			case "Roman Revivalism":
				r.push(`把奴隶喂狮子，或者不管你闲暇时都干些什么，`);
				break;
			case "Aztec Revivalism":
				r.push(`向诸神献祭奴隶，或者你空闲时间干的随便什么事，`);
				break;
			case "Egyptian Revivalism":
				r.push(`你最新的实验——探究乱伦到底能有多恶心，`);
				break;
			case "Edo Revivalism":
				r.push(`你擦武士刀，或者你空闲时间做的其他什么事，`);
				break;
			case "Arabian Revivalism":
				r.push(`your hookah sucking,`);
				break;
			case "Chinese Revivalism":
				r.push(`your footbinding,`);
				break;
			case "Intellectual Dependency":
				r.push(`照看低能儿，或者你空闲时干的随便什么破事，`);
				break;
			case "Slave Professionalism":
				r.push(`被自己的奴隶居高临下地训话，或者你空闲时做的其他事情，`);
				break;
			case "Petite Admiration":
				r.push(`被你迷恋的那些侏儒绊倒，`);
				break;
			case "Statuesque Glorification":
				r.push(`你喜欢的那种高到面部的裆部，`);
				break;
			default:
				r.push(`无论你空闲时间做什么，`);
		}
		r.push(`不过看看我这儿有什么！我最近刚得到了 ${him}。很可爱，不是吗 ${he}？我知道 ${he} 对你来说不重要，但 ${he} <em>是</em> 你曾经是谁的一个提醒。我想 ${he} 一定是你的类型。"你的对手转向奴隶继续说道。"虽然我们之间有点小战争，`);
		switch (V.rival.FS.name) {
			case "Racial Subjugationism":
				r.push(`我会好好对待 ${him} 的。训练 ${him}。${He} 是个不错的班长人选，你不觉得吗？${He} 想要的时候，就会有很多漂亮的 ${V.arcologies[0].FSSubjugationistRace} 女孩和 ${he} 做爱。对吧，${SlaveFullName(hostageActor)}？"奴隶不确定地点了点头。`);
				break;
			case "Racial Supremacism":
				r.push(`我要毁掉 ${him}。${He} 有个鞭刑柱，上面写着 ${his} 的名字，就在几个 ${V.arcologies[0].FSSupremacist} 婊子中间。对吧，${SlaveFullName(hostageActor)}？"奴隶开始尖叫，那声音持续不断，奴隶被绑起来鞭打。`);
				break;
			case "Gender Radicalism":
				r.push(`我会好好对待 ${him}。训练 ${him}。教 ${him} ${his} 在社会中的适当角色，并让 ${him} 在这里快乐。对吧，${hostageActor.slaveName}？" 奴隶不确定地点了点头。`);
				break;
			case "Gender Fundamentalism":
				r.push(`${he}将会是我的特别宠物。${He}会拥有${he}想要的一切，只要${he}能把阴茎插进${his}的屁股里。不是吗，${SlaveFullName(hostageActor)}？" 这个奴隶犹豫地点了点头，但显然已经兴奋起来。`);
				break;
			case "Paternalism":
				r.push(`我要毁掉${him}。当然，先从洞开始。之后我得更有创意些，而我会把${his}的声带留到最后。那样，${he}就能求饶了。对不对，${SlaveFullName(hostageActor)}？” 奴隶开始尖叫，那声音持续不断。一直不停。`);
				break;
			case "Degradationism":
				r.push(`${he} 会成为我的情人。${He} 将得到 ${he} 想要的一切，而且我一定会让 ${him} 知道你怎样对待你的奴隶。对吧，${SlaveFullName(hostageActor)}？" 奴隶不确定地点了点头。`);
				break;
			case "Repopulation Focus":
				r.push(`我要毁掉${his}的子宫，确保${he}再也无法生育。我敢打赌你花了很多个夜晚幻想${him}挺着大肚子，对吧？`);
				break;
			case "Eugenics":
				if (V.seeHyperPreg === 1) {
					r.push(`I'm going to have ${him} knocked up; not with my seed, of course, but the seed of the lowest of the low. I'm also going to fill ${him} 用最强大的实验性生育药物。 ${He}'将会有那么多孩子被塞进 ${his} poor womb ${he}'ll be bursting at the seams. But ${he}'ll enjoy that, won't you ${SlaveFullName(hostageActor)}?" 奴隶犹豫地点点头，但明显带着性兴奋。`);
				} else {
					r.push(`I'm going to have ${him} knocked up; not with my seed, of course, but the seed of the lowest of the low. I'm also going to fill ${him} 用我能弄到的最强效的生育药物。 ${His} poor little womb will be stretched to the limit with society's worst. But ${he}'ll enjoy that, won't you ${SlaveFullName(hostageActor)}?" 奴隶犹豫地点点头，但明显带着性兴奋。`);
				}
				break;
			case "Body Purism":
				r.push(`我要给${him}一对假乳房。没有理由过于聪明，我可以直接让${his}的乳房变得巨大到${he}无法行走。不是吗，${SlaveFullName(hostageActor)}？" 奴隶开始哭泣。`);
				break;
			case "Transformation Fetishism":
				r.push(`${he} 会成为我的情人。我一定会让 ${him} 知道你怎样对待你的奴隶，而且请放心，我绝不会那样对待 ${him}。对吧，${SlaveFullName(hostageActor)}？" 奴隶不确定地点了点头。`);
				break;
			case "Youth Preferentialism":
				r.push(`我已经为 ${him} 安排了一位和善的母性 ${woman2}。我相信他们会是天作之合。对吧，${SlaveFullName(hostageActor)}？奴隶不确定地点了点头。`);
				break;
			case "Maturity Preferentialism":
				r.push(`我已经为 ${him} 安排了一位和善的年轻 ${girl2}。我相信他们会是完美的一对。对吧，${SlaveFullName(hostageActor)}？奴隶不确定地点了点头。`);
				break;
			case "Slimness Enthusiasm":
				r.push(`我想我会让${his}的静脉输液管成为永久性的。毕竟，${he}永远不会停止使用乳房生长激素。我估计${he}一个月内可能都无法行走。对吧，${SlaveFullName(hostageActor)}？" 奴隶开始哭泣。`);
				break;
			case "Asset Expansionism":
				r.push(`${he}将成为我的爱人。我一定会让${him}知道你对自己的奴隶都做了些什么，而且放心，我绝不会给${him}使用生长激素，一剂都不会。对吧，${SlaveFullName(hostageActor)}？”那名奴隶迟疑地点了点头。`);
				break;
			case "Pastoralism":
				r.push(`${he}会当我的保护者。女孩就该是强壮又火辣的女士，而不是恶心的母牛。对吧，${SlaveFullName(hostageActor)}？”那奴隶不确定地点了点头。`);
				break;
			case "Cummunism":
				r.push(`${he}将成为我的私人产奶器。第一个月过后，我就不必把${him}锁在桌上了，因为${his}的乳房会把${him}固定在原地。对吧，${SlaveFullName(hostageActor)}？”奴隶开始抽泣。`);
				break;
			case "Physical Idealism":
				r.push(`${he}会学会享受的。我要强行把${his}的脸塞满食物，把${his}的屄塞满鸡巴，还要发掘${his}最深、最黑暗的欲望。你会喜欢的，对吧，${SlaveFullName(hostageActor)}？”奴隶开始抽泣。“先从称体重开始怎么样？${hostageActor.weight < 0 ? "Just skin and bones, how dreadful" : "如此瘦削又毫无曲线，真是可惜"}，不过别担心，我很快就会让${him}变得丰满起来。”`);
				break;
			case "Hedonistic Decadence":
				r.push(`${he}将做我的保护者。女孩应该成为强壮、火辣的女士，而不是令人作呕的肥胖懒虫。对吧，${SlaveFullName(hostageActor)}？”奴隶不确定地点了点头。`);
				break;
			case "Chattel Religionism":
				r.push(`${he}将成为完美的名妓。不说教，不祈祷，只有干净利落的性服务换取金钱。对吧，${SlaveFullName(hostageActor)}？”奴隶不确定地点了点头。`);
				break;
			case "Multiculturalism":
				r.push(`${he} 将成为理想的圣女。成千上万的市民将在 ${him} 的体内找到欢愉。不是这样吗，${SlaveFullName(hostageActor)}？" 奴隶不确定地点头。`);
				break;
			case "Intellectual Dependency":
				r.push(`${he}会成为技艺娴熟的名妓。${He}会知道如何最好地取悦${his}的伴侣，最重要的是，${he}会完全明白${his}在社会中的地位。`);
				if (hostageActor.intelligence < 0) {
					r.push(`${he}是个白痴，真可惜。不过${he}还是能学习和进步的，我会督促这一点。`);
				}
				r.push(`“对吧，${SlaveFullName(hostageActor)}？”那名奴隶不情愿地点了点头。`);
				break;
			case "Slave Professionalism":
				r.push(`${he} 会变成一个白痴${(hostageActor.intelligence < 0) ? `, though ${he} isn't exactly smart to begin with`:``}. 没有余裕进行高深的思考，当全部 ${his} 脑力都耗费在如何满足 ${his} raging libido. Isn't that right, ${SlaveFullName(hostageActor)}?" The slave begins to sob.`);
				break;
			case "Petite Admiration":
				r.push(`I've set ${him} up with a particularly lovely giant. I believe they'll be a perfect match, even though ${he}'s half ${his2} size. Isn't that right, ${SlaveFullName(hostageActor)}?" The slave nods uncertainly.`);
				break;
			case "Statuesque Glorification":
				r.push(`我'我已经给${him}安排了一位可爱的小矮人。我相信他们'会是绝配，尽管 ${he2}'是${his}一半的大小。这不't that right, ${SlaveFullName(hostageActor)}?" The slave nods uncertainly.`);
				break;
			default:
				r.push(`${he}'s shaping up to be a good slave. I'm keeping ${him} informed of your`);
				if (V.rival.FS.name !== "") {
					r.push(`revisionist`);
				}
				r.push(`nonsense, and what your slaves suffer because of it. Isn't that right, ${SlaveFullName(hostageActor)}?" The slave nods uncertainly.`);
		}

		r.push(`Your rival smiles icily. "我会随时向你通报${his}的进展。我可不想让你错过任何一个瞬间。"`);
		App.Events.addParagraph(node, r);

		App.UI.DOM.appendNewElement("p", node, `You're forging a new frontier in warfare here. This, then, is the new frontier in psychological warfare.`);
		return node;

		function createHostage() {
			const params = new GenerateNewSlavePram();
			params.race = "nonslave";
			params.disableDisability = 1;

			/** The hostage is always a peer of a young PC, but younger than an adult PC. Find the appropriate age range for slave generation.
			 * @param {number} adultMin
			 * @param {number} adultMax
			 */
			function setHostageAge(adultMin, adultMax) {
				const tier = PCCareerTier();
				if (tier === "master" || V.PC.actualAge > 24) {
					params.minAge = adultMin;
					params.maxAge = adultMax;
				} else {
					params.minAge = V.PC.actualAge - 1;
					if (tier === "apprentice" || V.PC.actualAge > 16) {
						params.maxAge = V.PC.actualAge + 1;
					} else {
						params.maxAge = V.PC.actualAge;
					}
				}
			}

			/** @param {FC.SlaveState} slave */
			function setCommonProperties(slave) {
				slave.origin = "You were acquainted with $在你成为生态建筑所有者之前的他; your rival tried to use $他试图操纵你，但你救出了 $him.";
				slave.boobs = 400;
				slave.natural.boobs = slave.boobs;
				if (slave.butt > 3) {
					slave.butt = 3;
				}
				slave.muscles = 0;
				slave.behavioralFlaw = "none";
				slave.sexualFlaw = "none";
				slave.behavioralQuirk = "none";
				slave.sexualQuirk = "none";
				slave.waist = Math.clamp(slave.waist, -55, 15);
				slave.lactation = 0;
				slave.lactationDuration = 0;
				slave.hips = 0;
				slave.shoulders = -1;
				if (slave.vagina <= 0) {
					slave.vagina = 1;
				}
				if (slave.anus === 0) {
					slave.anus = 1;
				}
				slave.energy = 50;
				slave.canRecruit = 0;
				if (slave.voice < 2) {
					slave.voice = 2;
				}
				if (slave.faceShape === "masculine") {
					slave.faceShape = "cute";
				}
				slave.slaveName = slave.birthName;
				slave.slaveSurname = slave.birthSurname;
				slave.trust = 0;
				slave.devotion = 0;
				WombFlush(slave);
			}

			/** @type {Record<string, function(void): FC.SlaveState>} */
			const HostageFactory = {
				wealth() {
					setHostageAge(18, 24);
					const slave = GenerateNewSlave("XX", params);
					setCommonProperties(slave);
					slave.career = "a party girl";
					slave.face = 100;
					slave.intelligence = random(51, 95);
					slave.intelligenceImplant = 0;
					slave.skill.oral = 100;
					slave.skill.entertainment = 100;
					return slave;
				},
				escort() {
					setHostageAge(18, 20);
					const slave = GenerateNewSlave("XX", params);
					setCommonProperties(slave);
					if (V.PC.career === "escort" || V.PC.actualAge > 24) {
						slave.career = "an escort";
						App.Medicine.Modification.addScar(slave, "belly", "c-section");
						slave.counter.birthsTotal = 1;
					} else if (V.PC.career === "prostitute" || V.PC.actualAge > 16) {
						slave.career = "a prostitute";
					} else {
						slave.career = "child prostitute";
						slave.custom.tattoo = "$他 $his ID number tattooed on $his left breast.";
					}
					slave.face = 100;
					slave.intelligence = random(-15, 15);
					slave.intelligenceImplant = 0;
					slave.skill.oral = 100;
					slave.skill.entertainment = 100;
					slave.skill.anal = 100;
					slave.skill.vaginal = 100;
					slave.skill.penetrative = 35;
					slave.skill.whoring = 100;
					return slave;
				},
				servant() {
					setHostageAge(18, 20);
					if (V.pedoMode === 1) {
						params.minAge = Math.min(params.minAge, 12);
						params.maxAge = Math.min(params.maxAge, 18);
					}
					const slave = GenerateNewSlave("XX", params);
					setCommonProperties(slave);
					slave.career = "a maid";
					if (V.PC.career === "servant" || V.PC.actualAge > 24) {
						slave.counter.birthsTotal = 3;
					} else if (V.PC.career === "handmaiden" || V.PC.actualAge > 16) {
						slave.counter.birthsTotal = 1;
					} else {
						slave.career = "child servant";
						if (slave.actualAge >= V.fertilityAge + 2) {
							slave.counter.birthsTotal = 1;
						}
					}
					slave.face = 25;
					slave.intelligence = random(-50, -16);
					slave.intelligenceImplant = 0;
					slave.skill.oral = 15;
					slave.skill.entertainment = 0;
					slave.skill.anal = 15;
					slave.skill.vaginal = 15;
					slave.skill.whoring = 0;
					slave.custom.tattoo = "$He has your Master's brand on $his left breast.";
					return slave;
				},
				gang() {
					setHostageAge(20, 24);
					const slave = GenerateNewSlave("XX", params);
					setCommonProperties(slave);
					if (V.PC.career === "gang" || V.PC.actualAge > 24) {
						slave.custom.tattoo = "$他身上纹着你从前帮派的标记，纹在 $his neck.";
						slave.career = "a gang member";
						slave.skill.combat = 40;
					} else if (V.PC.career === "hoodlum" || V.PC.actualAge > 16) {
						slave.custom.tattoo = "$他身上纹着你曾混过的帮派的标志 $his neck.";
						slave.career = "a gang member";
						slave.skill.combat = 40;
					} else {
						slave.custom.tattoo = "$他身上纹着你曾交往过的帮派的标志 $his neck.";
						slave.career = "street urchin";
						slave.weight = -80;
					}
					slave.muscles = 40;
					slave.skill.penetrative = 35;
					setHealth(slave, 100, 0, 0, 0, jsRandom(10, 30));
					return slave;
				},
				BlackHat() {
					setHostageAge(18, 21);
					if (V.pedoMode === 1) {
						params.minAge = Math.min(params.minAge, 12);
						params.maxAge = Math.min(params.maxAge, 18);
					}
					const slave = GenerateNewSlave("XX", params);
					setCommonProperties(slave);
					slave.career = "a shut-in";
					if (V.PC.career === "BlackHat" || V.PC.actualAge > 24) {
						slave.intelligenceImplant = 30;
					} else {
						slave.intelligenceImplant = 15;
					}
					slave.face = 75;
					slave.intelligence = 100;
					return slave;
				},
				capitalist() {
					setHostageAge(18, 24);
					const slave = GenerateNewSlave("XX", params);
					setCommonProperties(slave);
					if (V.PC.career === "capitalist" || V.PC.actualAge > 24) {
						slave.career = "a manager";
						slave.intelligenceImplant = 30;
					} else if (V.PC.career === "entrepreneur" || V.PC.actualAge > 16) {
						slave.career = "an intern";
						slave.intelligenceImplant = 15;
					} else {
						slave.career = "a student from a private school";
						slave.intelligenceImplant = 15;
					}
					slave.face = 55;
					slave.intelligence = 100;
					return slave;
				},
				mercenary() {
					setHostageAge(20, 24);
					const slave = GenerateNewSlave("XX", params);
					setCommonProperties(slave);
					if (V.PC.career === "mercenary" || V.PC.actualAge > 24) {
						slave.career = "a soldier";
						slave.intelligenceImplant = 15;
					} else if (V.PC.career === "recruit" || V.PC.actualAge > 16) {
						slave.career = "a soldier";
						slave.intelligenceImplant = 15;
					} else {
						slave.career = "a child soldier";
						slave.intelligenceImplant = 0;
					}
					slave.face = 55;
					slave.intelligence = 100;
					slave.skill.combat = 70;
					return slave;
				},
				engineer() {
					setHostageAge(18, 24);
					const slave = GenerateNewSlave("XX", params);
					setCommonProperties(slave);
					if (V.PC.career === "engineer" || V.PC.actualAge > 24) {
						slave.career = "a saleswoman";
						slave.intelligenceImplant = 30;
					} else if (V.PC.career === "construction" || V.PC.actualAge > 16) {
						slave.career = "a saleswoman";
						slave.intelligenceImplant = 15;
					} else {
						slave.career = "a child prodigy";
						slave.intelligenceImplant = 0;
					}
					slave.face = 100;
					slave.intelligence = 100;
					return slave;
				},
				medicine() {
					setHostageAge(16, 24);
					const slave = GenerateNewSlave("XX", params);
					setCommonProperties(slave);
					slave.career = "a nurse";
					if (V.PC.career === "medicine" || V.PC.actualAge > 24) {
						slave.intelligenceImplant = 30;
					} else if (V.PC.career === "medical assistant" || V.PC.actualAge > 16) {
						slave.intelligenceImplant = 30;
					} else {
						slave.intelligenceImplant = 15;
					}
					slave.face = 55;
					slave.intelligence = 100;
					return slave;
				},
				slaver() {
					setHostageAge(20, 24);
					const slave = GenerateNewSlave("XX", params);
					setCommonProperties(slave);
					slave.career = "a prison guard";
					slave.face = 55;
					slave.intelligence = random(51, 95);
					slave.intelligenceImplant = 0;
					slave.muscles = 20;
					slave.fetish = "sadist";
					slave.fetishStrength = 100;
					slave.fetishKnown = 1;
					slave.skill.penetrative = 35;
					return slave;
				},
				celebrity() {
					setHostageAge(20, 24);
					const slave = GenerateNewSlave("XX", params);
					setCommonProperties(slave);
					if (V.PC.career === "celebrity" || V.PC.actualAge > 24) {
						slave.career = "a party girl";
					} else if (V.PC.career === "rising star" || V.PC.actualAge > 16) {
						slave.career = "a party girl";
					} else {
						slave.career = "a child actress";
					}
					slave.face = 100;
					slave.intelligence = random(51, 95);
					slave.intelligenceImplant = 0;
					slave.skill.oral = 100;
					slave.skill.entertainment = 100;
					return slave;
				},
				"arcology owner"() {
					// fixed age range for this one
					params.minAge = V.pedoMode ? 16 : 36;
					params.maxAge = V.pedoMode ? 18 : 39;
					const slave = GenerateNewSlave("XX", params);
					setCommonProperties(slave);
					slave.career = "a leading arcology citizen";
					slave.face = 100;
					slave.faceImplant = 15;
					slave.intelligence = 100;
					slave.intelligenceImplant = 30;
					slave.skill.whoring = 100;
					slave.skill.entertainment = 100;
					slave.skill.penetrative = 100;
					return slave;
				},
				default() {
					App.UI.DOM.appendNewElement("p", node, `PC career category "${careerCategory}" not recognized; using default hostage. Report this error.`, ["red"]);
					setHostageAge(18, 24);
					const slave = GenerateNewSlave("XX", params);
					setCommonProperties(slave);
					return slave;
				}
			};

			const careerCategory = PCCareerCategory();
			const slave = (HostageFactory[careerCategory] || HostageFactory.default)();

			switch (V.rival.FS.name) {
				case "Repopulation Focus":
					slave.preg = -3;
					break;
				case "Body Purism":
					slave.boobs = 300;
					break;
				case "Slimness Enthusiasm":
					if (slave.weight > -20) {
						slave.weight = -20;
					}
					slave.boobs = 800;
					break;
				case "Pastoralism":
					slave.weight = 100;
					slave.muscles = 0;
					slave.boobs = 1200;
					break;
				case "Cummunism":
					slave.boobs = 800;
					if (slave.weight > -20) {
						slave.weight = -20;
					}
					break;
				case "Physical Idealism":
					slave.boobs = 200;
					slave.butt = 1;
					if (slave.weight > -20) {
						slave.weight = -20;
					}
					break;
				case "Hedonistic Decadence":
					slave.weight = 100;
					slave.muscles = 0;
					slave.boobs = 1200;
					break;
			}
			return slave;
		}
	}
};
