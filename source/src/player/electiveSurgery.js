// cSpell: ignore Ohmagosh

/**
 * Player surgery UI + surgery links
 */
App.UI.electiveSurgery = function() {
	const el = document.createElement("div");
	const {
		HeU, He,
		heU, hisU, himU, himselfU,
		girlU
	} = getNonlocalPronouns(V.seeDicks === 100 ? 100 : 0).appendSuffix("U");

	const arcology = V.arcologies[0];
	let freebie = 0;

	// half for a visual, half to keep track of asset variations
	// important notes are boobs, butt, belly, and dick
	const nurse = baseSlave();
	if (V.racialAttractivenessBonus === 2 || FutureSocieties.isActive("FSSupremacist")) {
		if (arcology.FSSupremacistRace !== 0) {
			nurse.race = arcology.FSSupremacistRace;
		} else if (V.continent === "South America") {
			nurse.race = "latina";
		} else if (V.continent === "the Middle East") {
			nurse.race = "middle eastern";
		} else if (V.continent === "Africa") {
			nurse.race = "black";
		} else if (V.continent === "Asia" || V.continent === "Japan") {
			nurse.race = "asian";
		} else if (V.continent === "Southern Europe") {
			nurse.race = "southern european";
		} else {
			nurse.race = "white";
		}
	} else {
		nurse.race = "white";
	}
	nurse.devotion = 100;
	nurse.trust = 100;
	if (["asian", "semitic", "南欧", "white"].includes(nurse.race)) {
		nurse.skin = "light";
	} else {
		nurse.skin = "brown";
	}
	if (FutureSocieties.isActive('FSHedonisticDecadence', arcology)) {
		nurse.weight = 60;
	} else {
		nurse.weight = -30;
	}
	nurse.waist = -60;
	if (FutureSocieties.isActive('FSPhysicalIdealist', arcology)) {
		nurse.muscles = 20;
	}
	if (FutureSocieties.isActive('FSSlimnessEnthusiast', arcology)) {
		nurse.boobs = 300;
	} else {
		nurse.boobs = 2000;
		if (FutureSocieties.isActive('FSAssetExpansionist', arcology)) {
			nurse.boobs = 10000;
		}
		if (FutureSocieties.isActive('FSTransformationFetishist', arcology)) {
			nurse.boobs = 10000;
			nurse.boobsImplant = 9800;
		} else if (!FutureSocieties.isActive('FSBodyPurist', arcology)) {
			nurse.boobsImplant = nurse.boobs - 1000;
		}
	}
	nurse.boobShape = "perky";
	if (FutureSocieties.isActive('FSPastoralist', arcology)) {
		nurse.lactation = 2;
	}
	nurse.hips = 1;
	if (FutureSocieties.isActive('FSSlimnessEnthusiast', arcology)) {
		nurse.butt = 1;
	} else {
		nurse.butt = 4;
		if (FutureSocieties.isActive('FSAssetExpansionist', arcology)) {
			nurse.butt = 8;
			nurse.buttImplant = 4;
		}
		if (arcology.FSGenderRadicalistLawFuta === 1) {
			nurse.dick = 3;
			nurse.balls = 2;
		} else if (arcology.FSGenderRadicalistLawFuta === 3) {
			nurse.butt = 12;
			nurse.hips = 3;
		}
		if (FutureSocieties.isActive('FSTransformationFetishist', arcology)) {
			nurse.buttImplant = nurse.butt-2;
		} else if (!FutureSocieties.isActive('FSBodyPurist', arcology)) {
			nurse.buttImplant = 2;
		}
	}
	nurse.lips = 60;
	nurse.lipsImplant = 40;
	nurse.hLength = 20;
	nurse.hStyle = "bun";
	nurse.hColor = "black";
	nurse.eye.left.iris = "brown";
	nurse.eye.right.iris = "brown";
	if (FutureSocieties.isActive('FSIntellectualDependency', arcology)) {
		nurse.clothes = "a slutty nurse outfit";
	} else {
		nurse.clothes = "a nice nurse outfit";
	}
	if (V.pSurgery.nursePreg > 0) {
		nurse.preg = V.pSurgery.nursePreg;
		nurse.pregType = 1;
		SetBellySize(nurse);
	}

	if (V.pSurgery.state > 1) {
		App.Events.addParagraph(el, [
			`你按预约来到自己最喜欢的整形外科医生那里，发现他们一如既往地忙碌，但他们那位嫉妒心强的助手很快就把你带进了一间诊室。${(nurse.butt > 10 || nurse.belly >= 10000) ? `The ponderous ${girlU} squeezes in after you and starts` : `${HeU} gets right to the point in`} 把你脱光，给你量尺寸，并确认你的身体状况足以接受手术${(nurse.butt > 10 || nurse.belly >= 5000 || nurse.boobs > 2000) ? `; it'${heU}竟然能做得这么好，还真挺让人佩服的's managing to avoid brushing ${hisU} lewd body against you` : ""}. "今天我们能为您做些什么？"`
		]);
	} else if (V.pSurgery.state > 0) {
		App.Events.addParagraph(el, [
			`你来到你最喜欢的整形外科医生那里进行预约，发现他们一如既往地忙碌，但你发现自己被他们的${(nurse.butt > 10 || nurse.belly >= 10000) ? "directed" : "quickly hurried"}助理带进了${nurse.boobs > 2000 ? "busty" : "cute"}检查室。${(nurse.butt > 10 || nurse.belly >= 10000) ? `The ponderous ${girlU} squeezes in after you and starts` : `${HeU} wastes no time`} 为你脱去衣物，测量身体数据，确保你的健康状况足以承受手术，同时还毫不掩饰地用 ${hisU} 的手抚过 ${nurse.belly >= 5000 ? `your body and pushing ${hisU} baby bump into` : "每一部分"} 你。${V.pSurgery.disloyal ? "...I can tell you've had surgery done by someone other than us. And that's fine and all. It's just the 'happy ending' is a courtesy, you know? And I'm not sure I'm feeling it anymore. Well then, what surgery you want?" : "那么，有什么我能帮你的吗？"}"`
		]);
		if (V.pSurgery.disloyal) {
			V.pSurgery.state = 2;
		}
	} else {
		App.Events.addParagraph(el, [
			`你 ${canWalk(V.PC) ? "wander" : "drive"}上下${arcology.name}'s 的主要医疗馆，了解有哪些诊疗项目以及它们的相对受欢迎程度。 ${FutureSocieties.isActive('FSBodyPurist', arcology) ? "Most of the plastic surgeons have packed up and left, but of those that chose to stay," : "虽然可选的整形外科医生并不少,"}显然有一个胜出者；翼楼尽头的小套房被顾客挤得水泄不通。你得费些力气才能穿过人群，但一旦你${nurse.boobs > 2000 ? "busty" : "cute"} 柜台后的助手注意到你并 ${nurse.belly >= 10000 ? "waddles" : "rushes"}过${nurse.butt > 10 ? `, practically bulldozing ${himselfU} a path in the process with ${hisU} absurd hips and rear` : ""}, 你发现自己被 ${himU} 领到了一间检查室。"${V.PC.visualAge < V.minimumSlaveAge ? "Oh my god! You're so cute! Does your mother know you're here? If she doesn't, your secret's safe with us!" : "你就是新老板，对吧？ Recognized you from the newsfeeds"}。总之，在给你动刀之前，我们需要做几项测量、采集一些生物数据，还要签几份文件。你知道的，都是些常规流程。" 文件处理完毕，在一场只能称之为打着体检幌子的“亲密抚摸”之后${nurse.butt > 10 || nurse.belly >= 5000 || nurse.boobs > 2000 ? `, with a little helping of ${hisU} 更大的资产从侧面摩擦着你` : ""}, 你已经准备好查看可用的程序。${nurse.butt > 10 || nurse.belly >= 5000 || nurse.boobs > 2000 ? `"嘿，是啊，我有时会有点动手动脚，而且感受到这一切，" ${heU} gestures at ${hisU} enhanced curves, "推挤别人真是太刺激了！` : `"嘿，是啊，我有时候会有点手脚不老实。`} 我想这也是我们如此受欢迎的部分原因，倒不是说哪位医生的手艺差劲什么的！我是说，我不就挺过来了吗？而且我真的挺享受看他们能创造出什么，那真是一门艺术，天哪，它真的让我兴奋不已。" ${HeU} 咳嗽了一声，回到正题。"你拥有梦想中的身材，而我们有能力让它成真！那么，我能帮你什么？"`
		]);
		App.Events.addParagraph(el, [
			`哦！我差点忘了！既然你是新客户，<span class="green">今天的基础手术半价！</span>${FutureSocieties.isActive('FSBodyPurist', arcology) ? ` 但是, <span class="red">植入体的费用仍然很高</span> due to policy, unfortunately...` : FutureSocieties.isActive('FSTransformationFetishist', arcology) ? ` And with <span class="green">implants being so cheap,</span> 我们简直是在白送它们！` : ""}"`
		]);
		freebie = 1;
		V.pSurgery.state = 1;
	}
	if (V.pSurgery.state > 1) {
		if (FutureSocieties.isActive('FSBodyPurist', arcology)) {
			App.Events.addParagraph(el, [
				`"哦，还有，多亏了你的领导，我 <span class="red">再也买不到价格合理的植入体了。</span> 所以谢谢你。"`
			]);
		} else if (FutureSocieties.isActive('FSTransformationFetishist', arcology)) {
			App.Events.addParagraph(el, [
				`"哦，还有，你应该知道我们现在有大量植入体正在生产，所以 <span class="green">they're quite cheap</span> these days. So thanks, I guess..."`
			]);
		}
	} else if (V.pSurgery.state > 0) {
		if (FutureSocieties.isActive('FSBodyPurist', arcology)) {
			App.Events.addParagraph(el, [
				`“啊！而且你应该知道，目前植入体短缺 <span class="red">正在推高价格。</span> 我想现在就是这种情况吧。..”`
			]);
		} else if (FutureSocieties.isActive('FSTransformationFetishist', arcology)) {
			App.Events.addParagraph(el, [
				`"Oh, and we'满溢着植入物，仿佛你无法't tell, so <span class="green">they'真的很便宜！</span> 我知道我'我很快就会再去植入一些！"`
			]);
		}
	}

	const tabBar = new App.UI.Tabs.TabBar("ElectiveSurgery");
	tabBar.addTab("头部", "head", headGroup());
	tabBar.addTab("身体", "body", bodyGroup());
	tabBar.addTab("乳房", "boobs", boobsGroup());
	tabBar.addTab("腹部", "belly", bellyGroup());
	tabBar.addTab("臀部", "butt", butt());
	tabBar.addTab("生殖器", "junk", genitalsGroup());
	tabBar.addTab("性别转换", "genderswap", sexType());
	el.append(tabBar.render());

	return el;

	/**
	 * @param {number} price the price to be potential discounted
	 * @param {boolean} [implant] should be true if it is an implant being discounted
	 * @returns {number} discounted price
	 */
	function applyDiscount(price, implant = false) {
		if (freebie === 1) {
			price *= .5;
		}
		if (implant) {
			if (FutureSocieties.isActive('FSBodyPurist', arcology)) {
				price *= 2;
			} else if (FutureSocieties.isActive('FSTransformationFetishist', arcology)) {
				price *= .5;
			}
		}
		price = Math.trunc(price);
		return price;
	}

	/**
	 * Fills out the tab for facial surgery
	 */
	function headGroup() {
		const el = new DocumentFragment();
		el.append(face());
		App.Events.addParagraph(el, [``]);
		el.append(voice());
		App.Events.addParagraph(el, [``]);
		el.append(lips());
		App.Events.addParagraph(el, [``]);
		if (!["baby", "mixed", "removable", "矫正支架"].includes(V.PC.teeth)) {
			el.append(teeth());
			App.Events.addParagraph(el, [``]);
		}
		el.append(ears());
		App.Events.addParagraph(el, [``]);
		el.append(horns());
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player change their facial features (younger or older, facial beauty)
	 */
	function face() {
		const el = new DocumentFragment();
		let r = [];
		const linkArray = [];
		if (V.pSurgery.state > 1) {
			App.Events.addNode(el, [
				`"${V.PC.face < -10 ? '嗯，是啊，那张脸确实需要好好整一整。' : '你的脸很不错，但我们当然能让它变得更好。'}" ${heU}冷淡地说道。"<span class="cash">${cashFormat(applyDiscount(5000))}</span>用于面部提升，<span class="cash">${cashFormat(applyDiscount(12000))}</span>用于美容改善。另外，不建议改变你的眼睛、脸型或肤色；有些安全系统对这类事情会非常敏感。虽然我猜种族和头发也可能属于这一类，但嘿，我们处理不了种族手术，而这并不是家美发沙龙，所以怪不到我们头上，对吧？ Unlike whatever other surgeons you've been seeing, I can promise you that none of our work will cause your systems to fail to recognize you."`
			], "div");
		} else {
			App.Events.addNode(el, [
				`"你确定要动那个${V.PC.face < -10 ? ', um, unique' : ' lovely'}脸？"${heU}轻抚着你的脸颊，说道："<span class="cash">"${cashFormat(applyDiscount(5000))}</span>用于面部提升，<span class="cash">${cashFormat(applyDiscount(12000))}</span>用于美学改善。不过不建议你改变眼睛、脸型或肤色；一些安全系统对这些事情会非常敏感。虽然姿势、种族和头发也可以归入其中，不过嘿，我们不处理种族手术，这也不是美发沙龙，所以没什么好担心的，对吧？是的，我确信我们给你做完改造后，你的系统仍会认得你 — 给我们一些信任吧。"`
			], "div");
		}
		if (V.PC.faceImplant >= 100) {
			r.push(`你的脸已经被<span class="intro question">彻底改造过，</span>一次又一次。`);
		} else if (V.PC.faceImplant >= 65) {
			r.push(`你的脸已经被<span class="intro question">大幅改造过。</span>`);
		} else if (V.PC.faceImplant >= 35) {
			r.push(`你的脸上看得出<span class="intro question">明显的改动。</span>`);
		} else if (V.PC.faceImplant >= 15) {
			r.push(`你的脸上有过<span class="intro question">些许改动。</span>`);
		} else if (V.PC.faceImplant > 0) {
			r.push(`"Hmm, I don't 认为我们会在仍然对你保密的情况下再做一次手术've had work done."`);
			App.Events.addNode(el, r, "div");
			r = [];
		} else {
			r.push(`${HeU}自豪地说："是的，我想我们可以悄悄安排一台手术，而不会让任何人察觉。"`);
			App.Events.addNode(el, r, "div");
			r = [];
		}
		if (V.PC.faceImplant > 95) {
			App.Events.addNode(el, r, "div");
			r = [];
			r.push(`${HeU}叹了口气，说道："我不觉得它再也承受不住了。我很抱歉。"`);
		} else {
			r.push(`你是 <span class="intro question">${V.PC.actualAge}岁。</span>`);
			if (V.PC.ageImplant !== 0) {
				if (V.PC.visualAge !== V.PC.actualAge) {
					r.push(`你做过手术，让自己<span class="lime">看起来${V.PC.ageImplant > 0 ? 'older' : 'younger'}。</span>`);
					if ((V.PC.ageImplant > 0 && V.PC.visualAge > V.PC.actualAge) || (V.PC.ageImplant < 0 && V.PC.visualAge < V.PC.actualAge)) {
						linkArray.push(surgeryLink("撤销面部手术", "restoreFace", () => {
							healthDamage(V.PC, 10);
							V.PC.ageImplant = 0;
							V.PC.visualAge = V.PC.physicalAge;
							cashX(forceNeg(applyDiscount(5000)), "PCmedical");
						}));
					} else {
						r.push(`不过，你已经设法自己消除了其中的大部分影响。 ${HeU}说道，"也就是说，我们其实也没法真正撤销它。"`);
					}
					if (V.PC.ageImplant > 0) {
						linkArray.push(surgeryLink("让自己看起来更显老", "ageUp", () => {
							healthDamage(V.PC, 10);
							V.PC.faceImplant = Math.min(V.PC.faceImplant + 5, 100);
							cashX(forceNeg(applyDiscount(5000)), "PCmedical");
						}));
					} else {
						linkArray.push(surgeryLink(`${V.PC.visualAge < 35 ? 'Make yourself look even younger' : 'Get another face lift'}`, "ageDown", () => {
							healthDamage(V.PC, 10);
							V.PC.faceImplant = Math.min(V.PC.faceImplant + 5, 100);
							cashX(forceNeg(applyDiscount(5000)), "PCmedical");
						}));
					}
				}
			} else {
				if (V.PC.visualAge >= 65 || V.PC.visualAge >= 50) {
					r.push(`做面部拉皮手术可能会让你受益。`);
				} else if (V.PC.visualAge >= 35) {
					r.push(`你可以去做个面部拉皮手术，不过让自己看起来更成熟些也可能有用。`);
				} else {
					r.push(`你可以接受面部手术，让自己看起来更年长${(V.PC.visualAge >= 25) ? ", 不过你也可以让自己看起来更年轻" : ""}.`);
				}
				if (V.PC.visualAge >= 25) {
					linkArray.push(surgeryLink(`${V.PC.visualAge < 35 ? 'Remodel your face to appear younger' : 'Get a face lift'}`, "ageDown", () => {
						healthDamage(V.PC, 10);
						V.PC.faceImplant = Math.min(V.PC.faceImplant + 5, 100);
						cashX(forceNeg(applyDiscount(5000)), "PCmedical");
					}));
				}
				linkArray.push(surgeryLink("重塑面容让自己看起来更显老", "ageUp", () => {
					healthDamage(V.PC, 10);
					V.PC.faceImplant = Math.min(V.PC.faceImplant + 5, 100);
					cashX(forceNeg(applyDiscount(5000)), "PCmedical");
				}));
			}
			if (V.PC.face < 100) {
				let faceLink = "美化你的面容";
				if (V.PC.face > 95) {
					r.push(`Your face is <span class="intro question">nearly flawless.</span>`);
					faceLink = "修复一下";
				} else if (V.PC.face > 40) {
					r.push(`Your face is <span class="intro question">gorgeous.</span>`);
				} else if (V.PC.face > 10) {
					r.push(`Your face is <span class="intro question">very attractive.</span>`);
				} else if (V.PC.face >= -10) {
					r.push(`Your face is <span class="intro question">attractive.</span>`);
				} else if (V.PC.face >= -40) {
					r.push(`你的脸<span class="intro question">不太讨喜。</span>`);
				} else if (V.PC.face >= -95) {
					r.push(`Your face is <span class="intro question">hard to look at.</span>`);
					faceLink = "修复你的面容";
				} else {
					r.push(`<span class="intro question">如果可以，你尽量不去看自己的脸。</span>`);
					faceLink = "修复你的面容";
				}
				linkArray.push(surgeryLink(faceLink, "faceUp", () => {
					healthDamage(V.PC, 10);
					V.PC.faceImplant = Math.min(V.PC.faceImplant + 10, 100);
					cashX(forceNeg(applyDiscount(12000)), "PCmedical");
				}));
			}
		}
		App.Events.addNode(el, r, "div");
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player change their voice towards feminine
	 */
	function voice() {
		const el = new DocumentFragment();
		let r = [];
		const linkArray = [];
		if (V.pSurgery.state > 1) {
			App.Events.addNode(el, [
				`"${perceivedGender(V.PC) >= 0 && V.PC.voice === 1 ? `Yeah, no. That voice needs to go. It's just not right coming out of you.` : `如果你觉得自己的声音太高或太低，我们可以调整。`}" ${heU}说道，"而且这也是个很快的程序，进去就出来。你喉咙会疼一会儿，但我还是闭嘴，不再给自己惹麻烦。" ${HeU}迅速转换了话题，"它花费 <span class="cash">${cashFormat(applyDiscount(4000))}</span>用于拉长声带以获得更深沉的声音，并 <span class="cash">${cashFormat(applyDiscount(2500))}</span>将它们缩短，以获得更柔软的一种。"`
			], "div");
		} else {
			App.Events.addNode(el, [
				`"${perceivedGender(V.PC) >= 0 && V.PC.voice === 1 ? `你的声音和你的长相不搭，不过我们可以帮你解决！` : `觉得自己的声音太尖或太低沉？ We can fix that!`}" ${heU}喊道，"而且这个手术也相当简单，不会留疤什么的！嗯，也许会喉咙痛一阵子，但你看起来不像是会在意那种事的人。我知道它会妨碍我的工作，" ${heU}沉默了一会儿，脸红着说道，"但别管那个了！这要花费<span class="cash">${cashFormat(applyDiscount(4000))}</span>用于拉长声带以获得更深沉的声音，并 <span class="cash">${cashFormat(applyDiscount(2500))}</span>将它们缩短，以获得更柔软的一种。"`
			], "div");
		}
		if (!canTalk(V.PC)) {
			r.push(`"但如果不说话，那就没什么意义了，不是吗？"`);
		} else if (V.PC.electrolarynx) {
			r.push(`"但你有机器发声器，不是吗？我们是外科医生，不是机械师！"`);
		} else if (V.PC.voice === 2) {
			r.push(`你有着<span class="intro question">柔和的女声。</span>`);
			App.Events.addNode(el, r, "div");
			r = [];
			r.push(`"这意味着正好是那个部位，我们确实做不了什么，抱歉。我是说我们可以做，但那将需要彻底改造，而且侵入性大得多。换句话说，这是特殊情况。"`);
		} else {
			if (V.PC.voice === 3) {
				r.push(`你有着<span class="intro question">非常尖细的少女嗓音。</span>`);
				App.Events.addNode(el, r, "div");
				r = [];
				r.push(`"这往往会让人们不把你当回事……"`);
			} else if (V.PC.voice === 1) {
				r.push(`你有着<span class="intro question">低沉浑厚的男声。</span>`);
			}
			if (V.PC.voiceImplant !== 0) {
				if (V.PC.voiceImplant === 1) {
					linkArray.push(surgeryLink("恢复你的声音", "restoreVoice", () => {
						healthDamage(V.PC, 5);
						V.PC.voiceImplant = 0;
						V.PC.voice = 1;
						cashX(forceNeg(applyDiscount(4000)), "PCmedical");
					}));
				} else {
					linkArray.push(surgeryLink("恢复你的声音", "restoreVoice", () => {
						healthDamage(V.PC, 5);
						V.PC.voiceImplant = 0;
						V.PC.voice = 3;
						cashX(forceNeg(applyDiscount(2500)), "PCmedical");
					}));
				}
			} else if (V.PC.voice === 1 || V.PC.voice === 3) {
				if (V.PC.voice === 1) {
					linkArray.push(surgeryLink("缩短声带", "voiceFeminine", () => {
						healthDamage(V.PC, 5);
						V.PC.voiceImplant = 1;
						V.PC.voice = 2;
						cashX(forceNeg(applyDiscount(2500)), "PCmedical");
					}));
				} else {
					linkArray.push(surgeryLink("延长声带", "voiceLessGirly", () => {
						healthDamage(V.PC, 5);
						V.PC.voiceImplant = -1;
						V.PC.voice = 2;
						cashX(forceNeg(applyDiscount(4000)), "PCmedical");
					}));
				}
			}
		}
		App.Events.addNode(el, r, "div");
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player change their lips size
	 */
	function lips() {
		const el = new DocumentFragment();
		let r = [];
		const linkArray = [];
		if (V.pSurgery.state > 1) {
			App.Events.addNode(el, [
				`"并不是每个人都像我一样喜欢拥有丰润的双唇，相信我，如果不会妨碍说话，我会做得更大。这会花掉你 <span class=\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\""cash">${cashFormat(applyDiscount(2000))}</span> 用于缩小，<span class="cash">${cashFormat(applyDiscount(7000, true))}</span> 用于一对新植入物，以及 <span class="cash">${cashFormat(applyDiscount(1000, true))}</span> 用于植入物填充。"`
			], "div");
		} else {
			App.Events.addNode(el, [
				`${HeU} puckers ${hisU} 丰厚的嘴唇，还有你亲吻时的吹气。 "并不是每个人都像我一样喜欢拥有丰润的双唇，相信我，如果不会妨碍说话，我会做得更大。这会花掉你 <span class="cash">${cashFormat(applyDiscount(2000))}</span> 用于缩小，<span class="cash">${cashFormat(applyDiscount(7000, true))}</span>换一对新植入物，<span class="cash">${cashFormat(applyDiscount(1000, true))}</span>用于植入物填充，并且只有 <span class="cash">${cashFormat(applyDiscount(500))}</span> 用于排空。"`
			], "div");
		}
		const lipImplantSize = V.PC.lipsImplant > 0 ? ` 一对可填充植入物约占 <span class="intro question">${Math.floor((V.PC.lipsImplant / V.PC.lips) * 100)}</span>大小的。` : ``;
		if (V.PC.lips > 95) {
			r.push(`你有 <span class="intro question">oversized lips.</span>${lipImplantSize}`);
		} else if (V.PC.lips > 70) {
			r.push(`你有 <span class="intro question">huge lips.</span>${lipImplantSize}`);
			if (V.PC.lips > 85) {
				App.Events.addNode(el, r, "div");
				r = [];
				r.push(`"如果再把它们做大，它们就真的动不了了。所以不能说话，面部表情也会减少；你基本上只能靠它们来做爱了。"`);
				App.Events.addNode(el, r, "div");
				r = [];
			}
		} else if (V.PC.lips > 40) {
			r.push(`你有 <span class="intro question">plump, kissable lips.</span>${lipImplantSize}`);
		} else if (V.PC.lips > 20) {
			r.push(`你有 <span class="intro question">full lips.</span>${lipImplantSize}`);
		} else if (V.PC.lips > 10) {
			r.push(`你有 <span class="intro question">normal lips.</span>${lipImplantSize}`);
		} else {
			r.push(`你有 <span class="intro question">unattractively thin lips.</span>${lipImplantSize}`);
		}
		if (V.PC.lipsImplant > 0) {
			if (V.PC.lips > 95) {
				linkArray.push(App.UI.DOM.disabledLink("填充你的植入物", ["你的嘴唇不能再大了"]));
			} else {
				linkArray.push(surgeryLink("填充你的植入物", "lipEnlargement", () => {
					healthDamage(V.PC, 5);
					V.PC.lips += 10;
					V.PC.lipsImplant += 10;
					cashX(forceNeg(applyDiscount(1000, true)), "PCmedical");
				}));
			}
			if (V.PC.lipsImplant <= 10) {
				linkArray.push(App.UI.DOM.disabledLink("移除一些填充物", ["你的植入体已经降到最低限度，再低就会出问题了"]));
			} else {
				linkArray.push(surgeryLink("移除一些填充物", "lipReduction", () => {
					healthDamage(V.PC, 5);
					V.PC.lips -= 10;
					V.PC.lipsImplant -= 10;
					cashX(forceNeg(applyDiscount(500)), "PCmedical");
				}));
			}
			linkArray.push(surgeryLink("移除你的植入物", "lipReduction", () => {
				healthDamage(V.PC, 10);
				V.PC.lips -= V.PC.lipsImplant;
				V.PC.lipsImplant = 0;
				cashX(forceNeg(applyDiscount(2000)), "PCmedical");
			}));
		} else {
			linkArray.push(surgeryLink("获取可填充的唇部植入物", "lipEnlargementImplant", () => {
				healthDamage(V.PC, 10);
				V.PC.lips += 20;
				V.PC.lipsImplant += 20;
				cashX(forceNeg(applyDiscount(7000, true)), "PCmedical");
			}));
			if (V.PC.lips > 80) {
				App.Events.addNode(el, r, "div");
				r = [];
				r.push(`留意到你嘴唇的大小, ${heU} adds, "我们需要腾出一点空间来植入它们，只是提前告知你一声。"`);
			}
		}
		if (V.PC.lips === 0) {
			linkArray.push(App.UI.DOM.disabledLink("减少你的嘴唇", ["你的嘴唇已经没有多余的部分了"]));
		} else {
			linkArray.push(surgeryLink("减少你的嘴唇", "lipReduction", () => {
				healthDamage(V.PC, 10);
				V.PC.lips -= 10;
				cashX(forceNeg(applyDiscount(2000)), "PCmedical");
			}));
		}
		App.Events.addNode(el, r, "div");
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player change their ears
	 */
	function teeth() {
		const el = new DocumentFragment();
		const r = [];
		const linkArray = [];
		App.Events.addNode(el, [
			`"我们有一对出色的牙科和正畸医生在套间外工作，你知道的，" ${heU} says beeming you a smile, "可以修复你牙齿上的任何问题，价格大约为 <span class="cash">${cashFormat(2000)},</span> 并且这包括将来去除括号。现在，我们已经和他们谈过关于外观上的添加，他们表示可以接受，但需要你支付 <span class="cash">${cashFormat(6000)}</span>，用于任何已完成的异域工作。"`
		], "div");
		r.push(`你有 <span class="intro question">`);
		if (V.PC.teeth === "normal") {
			r.push(`完美的微笑。`);
		} else if (V.PC.teeth === "crooked") {
			r.push(`歪斜、不匹配的牙齿。`);
		} else if (V.PC.teeth === "gapped") {
			r.push(`你的门牙之间有一道很大的缝隙。`);
		} else if (V.PC.teeth === "pointy") {
			r.push(`尖锐、具有威胁性的牙齿。`);
		} else if (V.PC.teeth === "fangs") {
			r.push(`一对獠牙。`);
		} else if (V.PC.teeth === "fang") {
			r.push(`一颗尖牙。`);
		} else if (V.PC.teeth === "cosmetic braces") {
			r.push(`braces.`);
		}
		r.push(`</span>`);
		if (V.PC.teeth === "crooked" || V.PC.teeth === "gapped") {
			linkArray.push(surgeryLink("将它们矫正", "bracesOn", () => {
				V.PC.teeth = "straightening braces";
				cashX(forceNeg(2000), "PCmedical");
			}));
		} else if (V.PC.teeth === "cosmetic braces") {
			linkArray.push(surgeryLink("将它们去除", "bracesOff", () => {
				V.PC.teeth = "normal";
			}));
		} else if (V.PC.teeth !== "normal") {
			linkArray.push(surgeryLink("将它们复原", "teeth", () => {
				healthDamage(V.PC, 20);
				V.PC.teeth = "normal";
				cashX(forceNeg(6000), "PCmedical");
			}));
		} else {
			linkArray.push(surgeryLink("获取美容牙套", "bracesOn", () => {
				V.PC.teeth = "cosmetic braces";
				cashX(forceNeg(2000), "PCmedical");
			}));
			linkArray.push(surgeryLink("将它们改造成尖形", "teeth", () => {
				healthDamage(V.PC, 20);
				V.PC.teeth = "pointy";
				cashX(forceNeg(6000), "PCmedical");
			}));
			linkArray.push(surgeryLink("将两颗换成尖牙", "teeth", () => {
				healthDamage(V.PC, 20);
				V.PC.teeth = "fangs";
				cashX(forceNeg(6000), "PCmedical");
			}));
			linkArray.push(surgeryLink("将一颗换成尖牙", "teeth", () => {
				healthDamage(V.PC, 10);
				V.PC.teeth = "fang";
				cashX(forceNeg(6000), "PCmedical");
			}));
		}
		App.Events.addNode(el, r, "div");
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player change their ears
	 */
	function ears() {
		const el = new DocumentFragment();
		const r = [];
		const linkArray = [];
		App.Events.addNode(el, [
			`"相当多的客户要求对他们的耳朵做一些，啊，不寻常的改造。你知道么，我有点理解，但还是……由于这不是我们熟练的项目，而且不损伤内耳结构会带来一大堆麻烦，我们目前的要价是 <span class="cash">${cashFormat(applyDiscount(8000))}</span> 用于耳部重塑。" ${HeU} quickly adds in, "对，别忘了我们只做人形耳朵。不做动物的。要知道，解剖学在这一行里非常重要，你懂的？"`
		], "div");
		if (V.PC.earShape === "none" || V.PC.earShape === "holes") {
			r.push(`"我们也不能凭空造出耳朵。那么继续……"`);
		} else {
			r.push(`你有 <span class="intro question">${V.PC.earShape === "damaged" ? " tattered" : `${V.PC.earShape}`} ears.</span>`);
			if (V.PC.earShape === "damaged") {
				linkArray.push(surgeryLink("将它们修复", "earShape", () => {
					healthDamage(V.PC, 5);
					V.PC.earShape = "normal";
					cashX(forceNeg(applyDiscount(8000)), "PCmedical");
				}));
			} else if (V.PC.earShape !== "normal") {
				linkArray.push(surgeryLink("将它们复原", "earShape", () => {
					healthDamage(V.PC, 5);
					V.PC.earShape = "normal";
					cashX(forceNeg(applyDiscount(8000)), "PCmedical");
				}));
			}
			if (V.PC.earShape !== "pointy") {
				linkArray.push(surgeryLink("将它们重塑成尖形", "earShape", () => {
					healthDamage(V.PC, 5);
					V.PC.earShape = "pointy";
					cashX(forceNeg(applyDiscount(8000)), "PCmedical");
				}));
			}
			if (V.PC.earShape !== "elven") {
				linkArray.push(surgeryLink("将它们重塑成精灵式样", "earShape", () => {
					healthDamage(V.PC, 5);
					V.PC.earShape = "elven";
					cashX(forceNeg(applyDiscount(8000)), "PCmedical");
				}));
			}
			if (V.PC.earShape !== "orcish") {
				linkArray.push(surgeryLink("把它们重塑成小兽人耳朵的样子", "earShape", () => {
					healthDamage(V.PC, 5);
					V.PC.earShape = "orcish";
					cashX(forceNeg(applyDiscount(8000)), "PCmedical");
				}));
			}
		}
		App.Events.addNode(el, r, "div");
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player add and remove horns
	 */
	function horns() {
		const el = new DocumentFragment();
		const r = [];
		const linkArray = [];
		App.Events.addNode(el, [
			`"既然我们在谈不寻常的改造，你对角有什么看法？如果你喜欢那种东西，我们可以往你的头骨上移植一对，直接嵌进颅骨，让它们从脑门上长出来。整套支配与服从的动态并不怎么合我的胃口，但那些支配者们已经开始为了弄到这些令人生畏的玩意儿而互相撞头——有时是字面意义上的撞头，额头相撞，脑浆迸溅，鲜血顺着角尖滴落！它们装上去相当容易，但接下来一段时间你得小心，因为它们会疼得要命，而且你绝对不想把其中一只撞断，否则那撕裂的痛感和喷溅的鲜血，会让你彻底崩溃。cash">${cashFormat(applyDiscount(6000, true))}</span> 定制并安装一只角。一只角。我怎么强调都不为过。所以 <span class="cash">${cashFormat(applyDiscount(12000, true))}</span> 获取一套。" ${HeU} 几乎要离开，但随即意识到 ${heU} 忘记了什么，"<span class="cash">${cashFormat(applyDiscount(500))}</span> 进行移除，而且你必须先把旧的一套取下来，才能安装新的。那会疼得要命，所以我们也没法立刻安装新的。你得之后再回来。"`
		], "div");
		if (V.PC.horn !== "none") {
			r.push(`你有 <span class="intro question">${V.PC.horn}</span> 接合在你的头骨上。`);
			linkArray.push(surgeryLink("移除它们", "hornOff", () => {
				healthDamage(V.PC, 20);
				V.PC.horn = "none";
				cashX(forceNeg(applyDiscount(500)), "PCmedical");
			}));
		} else {
			linkArray.push(surgeryLink("安装恶魔角", "hornOn", () => {
				healthDamage(V.PC, 20);
				V.PC.horn = "弯曲的恶魔角";
				cashX(forceNeg(applyDiscount(12000, true)), "PCmedical");
			}));
			linkArray.push(surgeryLink("安装后掠角", "hornOn", () => {
				healthDamage(V.PC, 20);
				V.PC.horn = "向后弯曲的角";
				cashX(forceNeg(applyDiscount(12000, true)), "PCmedical");
			}));
			linkArray.push(surgeryLink("安装牛角", "hornOn", () => {
				healthDamage(V.PC, 20);
				V.PC.horn = "牛角";
				cashX(forceNeg(applyDiscount(12000, true)), "PCmedical");
			}));
			linkArray.push(surgeryLink("安装一个鬼角", "hornOn", () => {
				healthDamage(V.PC, 10);
				V.PC.horn = "一个长长的鬼面角";
				cashX(forceNeg(applyDiscount(6000, true)), "PCmedical");
			}));
			linkArray.push(surgeryLink("安装两个鬼角", "hornOn", () => {
				healthDamage(V.PC, 20);
				V.PC.horn = "两只长长的鬼怪角";
				cashX(forceNeg(applyDiscount(12000, true)), "PCmedical");
			}));
			linkArray.push(surgeryLink("只要一对小的就行", "hornOn", () => {
				healthDamage(V.PC, 20);
				V.PC.horn = "小角";
				cashX(forceNeg(applyDiscount(12000, true)), "PCmedical");
			}));
		}
		App.Events.addNode(el, r, "div");
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Fills out the tab for body surgery
	 */
	function bodyGroup() {
		const el = new DocumentFragment();
		el.append(weight());
		App.Events.addParagraph(el, [``]);
		el.append(shoulders());
		App.Events.addParagraph(el, [``]);
		el.append(hips());
		App.Events.addParagraph(el, [``]);
		if (V.PC.heels !== 0) {
			el.append(heels());
			App.Events.addParagraph(el, [``]);
		}
		el.append(skin());
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player get liposuction
	 */
	function weight() {
		const el = new DocumentFragment();
		let r = [];
		const linkArray = [];
		if (V.pSurgery.state > 1) {
			App.Events.addNode(el, [
				`"${V.PC.weight > 95 ? "Feeling a little fat lately? Can't see all of yourself in your mirror?" : "开始觉得体重在悄悄往上涨了？"} 我们只需花一点点钱，就能把那些赘肉从你身上吸出来 <span class="cash">${cashFormat(applyDiscount(500))} 一个会话，</span> 或 <span class="cash">${cashFormat(applyDiscount(1500))}</span> 用于大量吸脂和皮肤收紧。如果我们拿走太多，你会有点松垮。`
			], "div");
		} else {
			App.Events.addNode(el, [
				`"如果作为BB${perceivedGender(V.PC) >= 0 ? `W` : `M`} 对你来说效果不够，或者你只是需要一点帮助重回正轨，我们可以用一点抽脂来帮你！ Only <span class="cash">${cashFormat(applyDiscount(500))} 一次吸脂！</span> 如果我们需要进行大规模抽脂，我们'得把你多余的皮肤修剪掉。那'll cost <span class="cash">${cashFormat(applyDiscount(1500))}</span> 来做。"`
			], "div");
		}

		r.push(`You are <span class="intro question">`);
		if (V.PC.weight > 190) {
			r.push(`极其肥胖。`);
		} else if (V.PC.weight > 160) {
			r.push(`非常肥胖。`);
		} else if (V.PC.weight > 130) {
			r.push(`非常胖。`);
		} else if (V.PC.weight > 95) {
			r.push(`fat.`);
		} else if (V.PC.weight > 30) {
			r.push(`overweight.`);
		} else if (V.PC.weight > 10) {
			r.push(`chubby.`);
		} else if (V.PC.weight >= -10) {
			r.push(`健康的体重。`);
		} else if (V.PC.weight >= -30) {
			r.push(`thin.`);
		} else if (V.PC.weight >= -95) {
			r.push(`非常瘦。`);
		} else {
			r.push(`极其瘦。`);
		}
		r.push(`</span>`);
		if (V.PC.weight < 10) {
			App.Events.addNode(el, r, "div");
			r = [];
			r.push(`"你'已经拥有匀称的身材；我不't think we could ethically remove any more fat from you. Assuming there actually is any left in there."`);
		} else {
			if (V.PC.weight > 190) {
				linkArray.push(surgeryLink("进行大范围抽脂和夸张的拉皮手术", "lipoFull", () => {
					healthDamage(V.PC, 40);
					V.PC.weight = 0;
					cashX(forceNeg(applyDiscount(1500)), "PCmedical");
				}));
			} else if (V.PC.weight > 130) {
				linkArray.push(surgeryLink("进行大量抽脂和大规模拉皮手术", "lipoFull", () => {
					healthDamage(V.PC, 20);
					V.PC.weight = 0;
					cashX(forceNeg(applyDiscount(1500)), "PCmedical");
				}));
			} else if (V.PC.weight > 30) {
				linkArray.push(surgeryLink("做吸脂和皮肤提拉", "lipoFull", () => {
					healthDamage(V.PC, 10);
					V.PC.weight = 0;
					cashX(forceNeg(applyDiscount(1500)), "PCmedical");
				}));
			} else {
				linkArray.push(surgeryLink("吸脂手术", "lipoFull", () => {
					healthDamage(V.PC, 10);
					V.PC.weight = 0;
					cashX(forceNeg(applyDiscount(500)), "PCmedical");
				}));
			}
			if (V.PC.weight > 60) {
				linkArray.push(surgeryLink("去除一些脂肪", "lipoSuck", () => {
					healthDamage(V.PC, 10);
					V.PC.weight -= 30;
					cashX(forceNeg(applyDiscount(500)), "PCmedical");
				}));
			}
		}
		App.Events.addNode(el, r, "div");
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player adjust the width of their shoulders
	 */
	function shoulders() {
		const el = new DocumentFragment();
		const r = [];
		const linkArray = [];
		App.Events.addNode(el, [
			`"我们可以调整你的肩宽，如果你'感到勇敢。"${HeU}颤抖着，"它'……会非常痛苦，无论是削骨还是缩短骨骼，而且，既然你无'没料到，固定植入物并习惯施加在它们上面的压力。但如果你不……你就得做你该做的事'法拥有你想要的躯体，对吧？ It'll run you <span class="cash">${cashFormat(applyDiscount(20000))}</span> 用于手术、材料以及漫长的恢复期。"`
		], "div");
		r.push(`你有<span class="intro question">`);
		if (V.PC.shoulders < -1) {
			r.push(`非常窄的肩膀。`);
		} else if (V.PC.shoulders < 0) {
			r.push(`窄肩膀。`);
		} else if (V.PC.shoulders > 1) {
			r.push(`非常宽的肩膀。`);
		} else if (V.PC.shoulders > 0) {
			r.push(`宽肩膀。`);
		} else {
			r.push(`普通肩膀。`);
		}
		r.push(`</span>`);
		if (V.PC.shouldersImplant > 0) {
			r.push(`你已经做过手术把它们加宽了。`);
		} else if (V.PC.shouldersImplant < 0) {
			r.push(`你已经做过缩小它们的手术了。`);
		}
		if (V.PC.shoulders < 2) {
			linkArray.push(surgeryLink(`让它们变宽${V.PC.shouldersImplant > 0 ? " further " : ""}`, "shouldersUp", () => {
				healthDamage(V.PC, 40);
				V.PC.shoulders++;
				V.PC.shouldersImplant++;
				cashX(forceNeg(applyDiscount(20000)), "PCmedical");
			}));
		}
		if (V.PC.shoulders > -2) {
			linkArray.push(surgeryLink(`让它们变窄${V.PC.shouldersImplant < 0 ? " further" : ""}`, "shouldersDown", () => {
				healthDamage(V.PC, 40);
				V.PC.shoulders--;
				V.PC.shouldersImplant--;
				cashX(forceNeg(applyDiscount(20000)), "PCmedical");
			}));
		}
		App.Events.addNode(el, r, "div");
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player adjust the width of their hips
	 */
	function hips() {
		const el = new DocumentFragment();
		let r = [];
		const linkArray = [];
		App.Events.addNode(el, [
			`"你的臀部也可以做同样的处理," ${HeU} adds, <span class="cash">"same price too."</span> ${HeU} 清了清嗓子 ${hisU}喉咙之前继续，"某种程度上更容易，只是填充或削减外层部分，但在其他方面更难，调整骨盆带……你坐起来会很不舒服，假设你甚至能坚持那么久的话。"`
		], "div");
		r.push(`你有<span class="intro question">`);
		if (V.PC.hips < -1) {
			r.push(`非常窄的臀部。`);
		} else if (V.PC.hips < 0) {
			r.push(`窄臀部。`);
		} else if (V.PC.hips > 2) {
			r.push(`荒谬地宽的臀部。`);
		} else if (V.PC.hips > 1) {
			r.push(`非常宽的臀部。`);
		} else if (V.PC.hips > 0) {
			r.push(`宽臀部。`);
		} else {
			r.push(`正常臀部。`);
		}
		r.push(`</span>`);
		if (V.PC.hips > 2) {
			App.Events.addNode(el, r, "div");
			r = [];
			r.push(`经过长时间的停顿， ${heU} finally speaks ${hisU} mind, "I don't know who did your hips, but they did an impressive job... I'm sure there's a reason you'在这里而不是和他们一起做更多手术，但是，不，其实我不该't pry. But anyway, I don't think we can really work on them without causing you more harm than good. Sorry..."`);
		} else {
			if (V.PC.hipsImplant > 0) {
				r.push(`你已经做过手术把它们加宽了。`);
			} else if (V.PC.hipsImplant < 0) {
				r.push(`你已经做过缩小它们的手术了。`);
			}
			if (V.PC.hips < 2) {
				linkArray.push(surgeryLink(`让它们变宽${V.PC.shouldersImplant > 0 ? " further " : ""}`, "hipsUp", () => {
					healthDamage(V.PC, 50);
					V.PC.hips++;
					V.PC.hipsImplant++;
					cashX(forceNeg(applyDiscount(20000)), "PCmedical");
				}));
			}
			if (V.PC.hips > -2) {
				linkArray.push(surgeryLink(`让它们变窄${V.PC.shouldersImplant < 0 ? " further" : ""}`, "hipsDown", () => {
					healthDamage(V.PC, 50);
					V.PC.hips--;
					V.PC.hipsImplant--;
					cashX(forceNeg(applyDiscount(20000)), "PCmedical");
				}));
			}
		}
		App.Events.addNode(el, r, "div");
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player fix their cut tendons
	 */
	function heels() {
		const el = new DocumentFragment();
		const linkArray = [];
		App.Events.addNode(el, [
			`"我注意到你的脚后跟被削掉了，如果这是你的嗜好，我不会评判，但如果你想修复它，我们可以花 <span class="cash">${cashFormat(applyDiscount(5000))}.</span> We don'不过无法提供新鞋，但你原来的鞋'll still work, right?"`
		], "div");
		linkArray.push(surgeryLink("替换你的跟腱", "fixHeels", () => {
			healthDamage(V.PC, 10);
			V.PC.heels = 0;
			cashX(forceNeg(applyDiscount(5000)), "PCmedical");
		}));
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player change their skin tone
	 */
	function skin() {
		const el = new DocumentFragment();
		const r = [];
		const linkArray = [];
		if (V.pSurgery.state > 1) {
			App.Events.addNode(el, [
				`"如果你不'不在乎你的肤色，我们有解决办法，”${heU}说着，从壁橱里拉出一辆大型美黑床似的推车。“<span class="cash">${cashFormat(applyDiscount(2000))}。</span> 这东西刚通过测试。我向你保证它不再会导致癌症！但仍然要注意你的安全系统。我们不会被追究责任，如果你因试图进入自己的顶层公寓而被捕。${HeU}看起来有些担忧，“现在，会有一些副作用，我们必须让你接受几天的特别护理。这类似于严重的晒伤，遍布你全身，所有地方，甚至包括那里。现在别用那种眼神看着我，我们有专门的药膏来止痛，但它对你来说仍然会很痛苦。" 你能看出${heU}是在故意对你怀有恶意。"Now all your typical skin tones are preprogrammed into it, and with a couple button presses... There! I unlocked the option for custom hues. Now this thing is going to recolor your skin pigment permanently, so you might want to take it seriously. It'll be all on you if you come out looking like a circus clown."`
			], "div");
		} else {
			App.Events.addNode(el, [
				`"你的皮肤本来就很美，但如果你想的话，我们可以改变它," ${heU} 说着，从壁橱里拉出一辆大型的、类似美黑床的小车。 "<span class="cash">${cashFormat(applyDiscount(2000))}.</span> This thing just came out of testing. I assure you it doesn't cause cancer anymore! But still, mind your security systems. We won'“不会被追究责任，如果你因试图进入自己的顶层公寓而被捕。” ${HeU}看起来有些担忧，“现在，会有一些副作用，我们必须让你接受几天的特别护理。这's similar to a severe sunburn, across your entire body, all of it, even down there. Now don'别用那种眼神看我，我们有特别的药膏，能止痛，还能让你好好享受一番。”${HeU}朝你抛了个挑逗的媚眼，嘴角带着一丝犹豫的轻笑。“现在，所有常见的肤色都已经预设好了，只要按下几个按钮……对，就是这样！我已经解锁了自定义色调的选项。这玩意儿会永久地改变你的皮肤色素，所以你最好认真对待。它'如果我笑岔气了，责任全在你 ${(V.PC.dick !== 0) ? `吸吮你那大大的波点阴茎` : `正在亲吻你波点图案的私处`}!"`
			], "div");
		}

		r.push(`你有 <span class="intro question">${V.PC.skin} 皮肤。</span>`);
		if (V.PC.skin !== V.PC.origSkin) {
			r.push(`你原本的肤色是${V.PC.origSkin}。`);
		}
		if (V.PC.markings !== "none") {
			r.push(`你可以拥有完全无瑕的肌肤。..`);
			linkArray.push(surgeryLink("用热疗去除瑕疵", "skinMarkings", () => {
				healthDamage(V.PC, 30);
				V.PC.markings = "none";
				cashX(forceNeg(applyDiscount(2000)), "PCmedical");
			}));
		}
		App.Events.addNode(el, r, "div");
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));

		const choiceDiv = document.createElement("div");
		/**
		 * @type {selectOption[]}
		 */
		const choices = [];
		if (V.PC.skin !== V.PC.origSkin) {
			choices.push({key: V.PC.origSkin, name: capFirstChar(`恢复自然的${V.PC.origSkin}`)});
		}
		for (const skin of [...App.Medicine.Modification.naturalSkins, ...App.Medicine.Modification.dyedSkins]) {
			choices.push({key: skin, name: capFirstChar(skin)});
		}

		const select = App.UI.DOM.makeSelect(choices, V.PC.skin, value => {
			healthDamage(V.PC, 30);
			V.PC.skin = value;
			cashX(forceNeg(applyDiscount(2000)), "PCmedical");
			showDegradation("skinTone");
		});

		choiceDiv.append(select, " 或自定义 ", App.UI.DOM.makeTextBox(
			V.PC.skin, v => {
				healthDamage(V.PC, 30);
				V.PC.skin = v;
				cashX(forceNeg(applyDiscount(2000)), "PCmedical");
				showDegradation("skinTone");
			}
		));
		el.append(choiceDiv);
		return el;
	}

	/**
	 * Fills out the tab for breast surgery
	 */
	function boobsGroup() {
		const el = new DocumentFragment();
		el.append(breasts());
		App.Events.addParagraph(el, [``]);
		if (V.PC.boobs >= 300 && V.PC.breastMesh === 0) {
			el.append(breastShape());
			App.Events.addParagraph(el, [``]);
		}
		el.append(nippleShape());
		App.Events.addParagraph(el, [``]);
		el.append(areolae());
		if (V.PC.boobs >= 2000 && V.PC.boobsImplant === 0 && V.meshImplants === 1 && V.PC.breastMesh === 0) {
			App.Events.addParagraph(el, [``]);
			el.append(breastMesh());
		}
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player change their breast size
	 */
	function breasts() {
		const el = new DocumentFragment();
		let r = [];
		const linkArray = [];
		if (V.pSurgery.state > 1) {
			r.push(`"如果你看不出来的话，我们的胸部手术做得非常出色," ${heU} 诱惑，弹跳 ${hisU} 亲密地环绕着。"你想试试吗？" ${heU} 问道，尽管把她们撩人地保持在触不可及之处。`);
		} else {
			r.push(`"Maybe some breast work? I assure you they are lovely," ${heU} 说道 ${heU} 用……轻拂你的后脑勺 ${hisU}拥有自己的配对。`);
		}
		if (V.PC.boobsImplant > 0) {
			if (V.PC.boobsImplantType === "string") {
				r.push(`"So your string implants, um, I hate to tell you this, but the left one is a little bigger. Lopsided." ${HeU} 假咳了一声掩饰最后一点，然后继续说道, "如果你想用一对全新的现代植入物替换它们，我们会为你做，费用是 <span class="cash">${cashFormat(applyDiscount(10000, true))},</span> 如果你执意要保留那些东西，我们可以抽出一些液体，费用是 <span class="cash">${cashFormat(applyDiscount(500))}.</span> 不过你真的应该把它们取掉，它们'对健康非常有害。快速<span class="cash">${cashFormat(applyDiscount(5000))}</span>一下，你'再也不用被他们惹恼了。`);
			} else if (V.PC.boobsImplant < 800 && V.PC.boobsImplant >= 600) {
				r.push(`"<span class="cash">${cashFormat(applyDiscount(10000, true))}</span> 以便将它们换成一对填充物，或 <span class="cash">${cashFormat(applyDiscount(5000))}</span> 将其彻底移除。"`);
			} else if (V.PC.boobsImplant < 2200 && V.PC.boobsImplant >= 1800) {
				r.push(`"你的植入物已经达到极限，但我们可以为你安装更大的可填充物，价格为 <span class="cash">${cashFormat(applyDiscount(10000, true))}.</span> 仍然 <span class="cash">${cashFormat(applyDiscount(5000))}</span> 用于移除，以及 <span class="cash">${cashFormat(applyDiscount(500))}</span>如果你想把它们变小。"`);
			} else if (V.PC.boobsImplant < 11000 && V.PC.boobsImplant >= 10000 && FutureSocieties.researchAvailable("TransformationFetishist")) {
				r.push(`"你的植入物也许已到极限，但何必就此止步？我们可以往里面塞些真正疯狂的填充物，只需 <span class="cash">${cashFormat(applyDiscount(10000, true))}.</span> 我觉得要过好一阵子，我们才能把那些宝宝完全填满。我不知道你为什么想这么做，但这是 <span class="cash">${cashFormat(applyDiscount(5000))}</span>把你的取出来，并 <span class="cash">${cashFormat(applyDiscount(500))}</span>如果你想把它们变小。"`);
			} else if (V.PC.boobsImplant >= 800) {
				r.push(`"<span class="cash">${cashFormat(applyDiscount(1000, true))}</span> 以添加更多填充内容，<span class="cash">${cashFormat(applyDiscount(500))}</span>排出一些，以及 <span class="cash">${cashFormat(applyDiscount(5000))}</span> 将其彻底移除。"`);
			} else {
				r.push(`"<span class="cash">${cashFormat(applyDiscount(10000, true))}</span>换大一号，以及 <span class="cash">${cashFormat(applyDiscount(5000))}</span> 将其取出。"`);
			}
		} else {
			r.push(`"<span class="cash">${cashFormat(applyDiscount(5000))}</span> 用于缩小，<span class="cash">${cashFormat(applyDiscount(10000, true))}</span> 用于植入物，包括尺寸增大，以及 <span class="cash">${cashFormat(applyDiscount(15000))}</span>以增加更多的乳房组织。最后一个看起来几乎是真的！${(V.PC.boobs < 700) ? " With a little work, we can even remove a small amount of fat from your breasts to bring your cup size down without damaging their inner workings. Though we'll have to build them up some before we can stick reasonable implants into you." : ""}"`);
		}
		App.Events.addNode(el, r, "div");
		r = [];
		if (V.PC.breastMesh === 1) {
			r.push(`"但如果不弄坏你乳房里那团纠缠的东西，我们实在没法对它们做什么。"`);
		} else if (V.PC.boobs >= 300) {
			r.push(`你有 <span class="intro question">`);
			r.push(App.Desc.boobBits.format("%ADJ %CUP breasts, each %VOLUME CCs.", V.PC.boobs));
			r.push(`</span>`);
			if (V.PC.boobsImplant > 0) {
				r.push(`关于<span class="intro question">${Math.floor((V.PC.boobsImplant / V.PC.boobs) * 100)}% of their volume consists of your ${V.PC.boobsImplant} CC ${V.PC.boobsImplantType !== "normal" ? `${V.PC.boobsImplantType} ` : ``}植入物。</span>`);
			}
			const isCrippled = "Your boobs are debilitating; it's not possible for you to walk while carrying their weight.";
			const almostCrippled = "Your body just can't support breasts of your size; 如果它们再大下去，你可能就走不动了。";
			const isProblem = "你的胸部已经大到妨碍你治理你的生态建筑了。";
			const almostProblem = "你开始感到背痛; 再大一些，它们可能会严重妨碍你治理你的生态建筑。";
			if (V.PC.physicalAge >= 18) {
				if (V.PC.boobs > 40000 + (V.PC.muscles * 200)) {
					r.push(isCrippled);
				} else if (V.PC.boobs > 38000 + (V.PC.muscles * 200)) {
					r.push(almostCrippled);
				} else if (V.PC.boobs > 5000) {
					r.push(isProblem);
				} else if (V.PC.boobs > 4000) {
					r.push(almostProblem);
				}
			} else if (V.PC.physicalAge > 12) {
				if (V.PC.boobs > 25000 + (V.PC.muscles * 100)) {
					r.push(isCrippled);
				} else if (V.PC.boobs > 23000 + (V.PC.muscles * 100)) {
					r.push(almostCrippled);
				} else if (V.PC.boobs > 5000) {
					r.push(isProblem);
				} else if (V.PC.boobs > 3000) {
					r.push(almostProblem);
				}
			} else {
				if (V.PC.boobs > 10000 + (V.PC.muscles * 50)) {
					r.push(isCrippled);
				} else if (V.PC.boobs > 9000 + (V.PC.muscles * 50)) {
					r.push(almostCrippled);
				} else if (V.PC.boobs > 5000) {
					r.push(isProblem);
				} else if (V.PC.boobs > 2000) {
					r.push(almostProblem);
				}
			}
			// These will be hideous. Deal with it.
			if (V.PC.boobsImplant > 0) {
				if (V.PC.boobsImplantType === "string") {
					linkArray.push(surgeryLink("升级到更新的植入物", "breastImplantSwap", () => {
						healthDamage(V.PC, 15);
						// do selection based off size!
						cashX(forceNeg(applyDiscount(10000, true)), "PCmedical");
					}));
					if (V.PC.boobsImplant > 600) {
						linkArray.push(breastReductionDrainImplant());
					}
				} else if (V.PC.boobsImplant < 800 && V.PC.boobsImplant >= 600) {
					linkArray.push(surgeryLink("升级到可填充植入物", "breastEnlargementImplant", () => {
						healthDamage(V.PC, 10);
						V.PC.boobs += 200;
						V.PC.boobsImplant += 200;
						V.PC.boobsImplantType = "fillable";
						cashX(forceNeg(applyDiscount(10000, true)), "PCmedical");
					}));
					linkArray.push(breastReductionRemoveImplant());
				} else if (V.PC.boobsImplant < 2200 && V.PC.boobsImplant >= 1800) {
					linkArray.push(surgeryLink("升级到高级可填充植入物", "breastEnlargementImplant", () => {
						healthDamage(V.PC, 10);
						V.PC.boobs += 200;
						V.PC.boobsImplant += 200;
						V.PC.boobsImplantType = "advanced fillable";
						cashX(forceNeg(applyDiscount(10000, true)), "PCmedical");
					}));
					linkArray.push(
						breastReductionDrainImplant(),
						breastReductionRemoveImplant()
					);
				} else if (V.PC.boobsImplant < 11000 && V.PC.boobsImplant >= 10000 && FutureSocieties.researchAvailable("TransformationFetishist")) {
					linkArray.push(surgeryLink("升级为超填充植入物", "breastEnlargementImplant", () => {
						healthDamage(V.PC, 10);
						V.PC.boobs += 1000;
						V.PC.boobsImplant += 1000;
						V.PC.boobsImplantType = "hyper fillable";
						cashX(forceNeg(applyDiscount(10000, true)), "PCmedical");
					}));
					linkArray.push(
						breastReductionDrainImplant(400),
						breastReductionRemoveImplant()
					);
				} else if (V.PC.boobsImplant >= 800 && ["fillable", "高级可填充", "超可填充"].includes(V.PC.boobsImplantType)) { // fillables
					const fillerRate = V.PC.boobsImplantType === "hyper fillable" ? 1000 : V.PC.boobsImplantType === "advanced fillable" ? 400 : 200;
					linkArray.push(breastEnlargementFillImplant(fillerRate));
					if (V.PC.boobsImplant > 800) {
						linkArray.push(breastReductionDrainImplant(fillerRate));
					}
					linkArray.push(breastReductionRemoveImplant());
				} else { // non-fillables
					linkArray.push(
						breastEnlargementImplant(),
						breastReductionRemoveImplant()
					);
				}
			} else {
				linkArray.push(getImplants());
				if (V.PC.boobs < 400) {
					linkArray.push(breastEnlargement(100));
				} else {
					linkArray.push(breastEnlargement());
				}
				if (V.PC.boobs < 400) {
					linkArray.push(App.UI.DOM.disabledLink("去除脂肪组织", ["你缺乏足够的脂肪组织，除非完全切除乳房，否则无法进一步缩小"]));
				} else if (V.PC.boobs < 500) {
					linkArray.push(breastShrinkageAbsolute(350));
				} else if (V.PC.boobs < 1000) {
					linkArray.push(breastShrinkageRelative(100));
				} else if (V.PC.boobs < 4000) {
					linkArray.push(breastShrinkageRelative());
				} else {
					linkArray.push(breastShrinkageRelative(500));
				}
				linkArray.push(flatChest());
				if (V.PC.boobs >= 2000) {
					App.Events.addNode(el, r, "div");
					r = [];
					r.push(`"乳房已经那么大了，植入假体也不会太明显，除非再加大几次尺寸。"`);
				}
			}
		} else if (V.PC.title === 1) {
			r.push(`You have a <span class="intro question">masculine chest.</span> 应你的要求，可以增加乳腺组织，直到你拥有丰满健康的身材，不过社会恐怕不会认可。`);
			linkArray.push(breasts());
		} else {
			r.push(`<span class="intro question">You're flat.</span>`);
			App.Events.addNode(el, r, "div");
			r = [];
			r.push(`"如果你愿意，我们可以解决这个问题。"`);
			linkArray.push(breasts());
		}
		App.Events.addNode(el, r, "div");
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;

		/**
		 * @returns {HTMLAnchorElement} a link for breast implant removal
		 */
		function breastReductionRemoveImplant() {
			return surgeryLink("移除你的植入物", "breastReductionImplant", () => {
				healthDamage(V.PC, 10);
				V.PC.boobs -= V.PC.boobsImplant;
				V.PC.boobsImplant = 0;
				V.PC.boobsImplantType = "none";
				// do shape change
				cashX(forceNeg(applyDiscount(5000)), "PCmedical");
			});
		}

		/**
		 * @returns {HTMLAnchorElement} a link for breast enlargement via implant
		 */
		function breastEnlargementImplant() {
			return surgeryLink("升级到下一个尺寸", "breastEnlargementImplant", () => {
				healthDamage(V.PC, 10);
				V.PC.boobs += 200;
				V.PC.boobsImplant += 200;
				cashX(forceNeg(applyDiscount(10000, true)), "PCmedical");
			});
		}

		/**
		 * @param {number} [boobGrowth] how much the breasts should be enlarged (200 by default)
		 * @returns {HTMLAnchorElement} a link for breast enlargement via implant filler
		 */
		function breastEnlargementFillImplant(boobGrowth = 200) {
			return surgeryLink("添加额外填充物", "breastEnlargementImplant", () => {
				healthDamage(V.PC, 10);
				V.PC.boobs += boobGrowth;
				V.PC.boobsImplant += boobGrowth;
				cashX(forceNeg(applyDiscount(1000, true)), "PCmedical");
			});
		}

		/**
		 * @param {number} [boobLoss] how much the breasts should be reduced (200 by default)
		 * @returns {HTMLAnchorElement} a link for breast shrinkage via implant filler
		 */
		function breastReductionDrainImplant(boobLoss = 200) {
			return surgeryLink("排出填充物", "breastReductionImplant", () => {
				healthDamage(V.PC, 5);
				V.PC.boobs -= boobLoss;
				V.PC.boobsImplant -= boobLoss;
				// make sure to respect floors!
				cashX(forceNeg(applyDiscount(500)), "PCmedical");
			});
		}

		/**
		 * @param {number} [boobGrowth] how much the breasts should be enlarged (200 by default)
		 * @returns {HTMLAnchorElement} a link for breast enlargement via flesh
		 */
		function breastEnlargement(boobGrowth = 200) {
			return surgeryLink("添加额外乳腺组织", "breastEnlargement", () => {
				healthDamage(V.PC, 10);
				V.PC.boobs += boobGrowth;
				cashX(forceNeg(applyDiscount(15000)), "PCmedical");
			});
		}

		/**
		 * @param {number} [reduction] how much the breasts should be reduced (200 by default)
		 * @returns {HTMLAnchorElement} a link for breast shrinkage via flesh removal
		 */
		function breastShrinkageRelative(reduction = 200) {
			return surgeryLink("移除组织", "breastShrinkage", () => {
				healthDamage(V.PC, 10);
				V.PC.boobs -= reduction;
				cashX(forceNeg(applyDiscount(5000)), "PCmedical");
			});
		}

		/**
		 * @returns {HTMLAnchorElement} a link for breast implant installation
		 */
		function getImplants() {
			return surgeryLink("安装一对乳房植入物", "breastEnlargementImplant", () => {
				healthDamage(V.PC, 10);
				V.PC.boobs += 200;
				V.PC.boobsImplant += 200;
				V.PC.boobsImplantType = "normal";
				cashX(forceNeg(applyDiscount(10000, true)), "PCmedical");
			});
		}

		/**
		 * @param {number} newSize
		 * @returns {HTMLAnchorElement}
		 */
		function breastShrinkageAbsolute(newSize) {
			return surgeryLink("去除脂肪组织", "breastShrinkage", () => {
				healthDamage(V.PC, 10);
				V.PC.boobs = newSize;
				cashX(forceNeg(applyDiscount(5000)), "PCmedical");
			});
		}

		/**
		 * @returns {HTMLAnchorElement} a link for the full removal of the breasts (flat as a board as they say)
		 */
		function flatChest() {
			return surgeryLink("将它们移除", "flatChest", () => {
				healthDamage(V.PC, 10);
				V.PC.boobs = 100;
				cashX(forceNeg(applyDiscount(5000)), "PCmedical");
			});
		}

		/**
		 * @returns {HTMLAnchorElement} a link for that adds breasts to the player
		 */
		function breasts() {
			return surgeryLink("获得一对乳房", "breasts", () => {
				healthDamage(V.PC, 10);
				V.PC.boobs = 450;
				cashX(forceNeg(applyDiscount(15000)), "PCmedical");
			});
		}
	}

	/**
	 * Appends a div to `el` that lets the player change their breast shape
	 */
	function breastShape() {
		const el = new DocumentFragment();
		let r = [];
		const linkArray = [];
		App.Events.addNode(el, [
			`"${V.PC.boobShape === "saggy" || V.PC.boobShape === "downward-facing" ? "Your breasts seem to be looking a little down, but we can fix that" : "如果你想改变一下，我们可以重塑你的乳房"}. <span class="cash">${cashFormat(applyDiscount(7000))}."</span> ${HeU} 挺起 ${hisU} 胸膛，"挺翘的胸部永远不会出错！"${V.pSurgery.state > 1 ? `` : ` ${HeU} unbuttons ${hisU} 夹克，并让你迅速掀开露了一下。`}`
		], "div");
		r.push(`你有 <span class="intro question">${V.PC.boobShape} 乳房。</span>`);
		if (V.PC.boobShape === "spherical") {
			App.Events.addNode(el, r, "div");
			r = [];
			r.push(`"好吧，我们不能真正重塑植入物。它们只是圆形的。而且既然你的胸部全是植入物，那你觉得它们会是什么形状？"`);
		} else if (V.PC.breastMesh === 1) {
			App.Events.addNode(el, r, "div");
			r = [];
			r.push(`"We can't 重塑你的乳房而不损坏你那团乱发've got going on in them."`);
		} else {
			if (V.PC.boobShape !== "perky") {
				linkArray.push(surgeryLink("让它们挺翘", "breastReconstruction", () => {
					healthDamage(V.PC, 10);
					V.PC.boobShape = "perky";
					cashX(forceNeg(applyDiscount(7000)), "PCmedical");
				}));
			}
			if (V.PC.boobShape !== "torpedo-shaped") {
				linkArray.push(surgeryLink("让它们呈 torpedo 形", "breastReconstruction", () => {
					healthDamage(V.PC, 10);
					V.PC.boobShape = "torpedo-shaped";
					cashX(forceNeg(applyDiscount(7000)), "PCmedical");
				}));
			}
			if (V.PC.boobShape !== "wide-set") {
				linkArray.push(surgeryLink("让它们间距较宽", "breastReconstruction", () => {
					healthDamage(V.PC, 10);
					V.PC.boobShape = "wide-set";
					cashX(forceNeg(applyDiscount(7000)), "PCmedical");
				}));
			}
			if (V.PC.boobShape !== "normal") {
				linkArray.push(surgeryLink("让它们普通", "breastReconstruction", () => {
					healthDamage(V.PC, 10);
					V.PC.boobShape = "normal";
					cashX(forceNeg(applyDiscount(7000)), "PCmedical");
				}));
			}
			if (V.PC.boobShape !== "downward-facing") {
				linkArray.push(surgeryLink("让它们朝下", "breastReconstruction", () => {
					healthDamage(V.PC, 10);
					V.PC.boobShape = "downward-facing";
					cashX(forceNeg(applyDiscount(7000)), "PCmedical");
				}));
			}
			if (V.PC.boobShape !== "saggy") {
				linkArray.push(surgeryLink("让它们下垂", "breastReconstruction", () => {
					healthDamage(V.PC, 10);
					V.PC.boobShape = "saggy";
					cashX(forceNeg(applyDiscount(7000)), "PCmedical");
				}));
			}
		}
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player change their nipple shape or size
	 */
	function nippleShape() {
		const el = new DocumentFragment();
		let r = [];
		const linkArray = [];
		App.Events.addNode(el, [
			`"它'有点难以触碰，但我们可以重塑你的乳头，让<span class="cash">${cashFormat(applyDiscount(9000))},</span>，但它们如此敏感，我't 觉得我不想让刀子碰到我的。"`
		], "div");
		r.push(`你有 <span class="intro question">${V.PC.nipples} 乳晕.</span>`);
		if (V.PC.nipples === "flat") {
			App.Events.addNode(el, r, "div");
			r = [];
			r.push(`"是啊，植入物太多就会这样。我们甚至尝试做任何事情都需要进行皮肤移植，所以你可能想要尝试一些自然的乳房增长，这样我们才有东西可以操作。"`);
		} else if (V.PC.nipples === "fuckable") {
			App.Events.addNode(el, r, "div");
			r = [];
			if (V.pSurgery.state > 1) {
				r.push(`"That'太淫荡了，连我都受不了。能't 实在不好说我们也能处理那些。"`);
			} else {
				r.push(`"哦哇，它们就像小穴一样！ 不过那也不是我们能动手处理的。"`);
			}
		} else {
			if (V.PC.nipples !== "huge") {
				linkArray.push(surgeryLink("让它们变得巨大", "nippleReconstruction", () => {
					healthDamage(V.PC, 15);
					V.PC.nipples = "huge";
					cashX(forceNeg(applyDiscount(9000)), "PCmedical");
				}));
			}
			if (V.PC.nipples !== "puffy") {
				linkArray.push(surgeryLink("让它们变得丰满", "nippleReconstruction", () => {
					healthDamage(V.PC, 15);
					V.PC.nipples = "puffy";
					cashX(forceNeg(applyDiscount(9000)), "PCmedical");
				}));
			}
			if (V.PC.nipples !== "cute") {
				linkArray.push(surgeryLink("让它们变得可爱", "nippleReconstruction", () => {
					healthDamage(V.PC, 15);
					V.PC.nipples = "cute";
					cashX(forceNeg(applyDiscount(9000)), "PCmedical");
				}));
			}
			if (V.PC.nipples !== "tiny") {
				linkArray.push(surgeryLink("让它们变得小巧", "nippleReconstruction", () => {
					healthDamage(V.PC, 15);
					V.PC.nipples = "tiny";
					cashX(forceNeg(applyDiscount(9000)), "PCmedical");
				}));
			}
			if (V.PC.nipples !== "partially inverted") {
				linkArray.push(surgeryLink("部分反转它们", "nippleReconstruction", () => {
					healthDamage(V.PC, 15);
					V.PC.nipples = "partially inverted";
					cashX(forceNeg(applyDiscount(9000)), "PCmedical");
				}));
			}
			if (V.PC.nipples !== "inverted") {
				linkArray.push(surgeryLink("完全反转它们", "nippleReconstruction", () => {
					healthDamage(V.PC, 15);
					V.PC.nipples = "inverted";
					cashX(forceNeg(applyDiscount(9000)), "PCmedical");
				}));
				if (V.pSurgery.state === 1) {
					App.Events.addNode(el, r, "div");
					r = [];
					r.push(`"名副其实的修修剪剪，对吧？"`);
				}
			}
		}
		App.Events.addNode(el, r, "div");
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player change their areolae size and shape
	 */
	function areolae() {
		const el = new DocumentFragment();
		const r = [];
		const linkArray = [];
		App.Events.addNode(el, [
			`"对自己的乳晕大小感到不自在？ We can tone them down for <span class="cash">${cashFormat(applyDiscount(3000))}.</span> 又或者你想让它们更大，或者，你懂的，想要点不一样的？ 只需花费以下金额即可移植并重塑 <span class="cash">${cashFormat(applyDiscount(6000))}</span> 变成各种有趣的尺寸和图案！"`
		], "div");
		r.push(`你有 <span class="intro question">`);
		if (V.PC.areolae === 0) {
			if (V.PC.areolaeShape !== "circle") {
				r.push(`${V.PC.areolaeShape}-形状的`);
			} else {
				r.push(`normal`);
			}
		} else if (V.PC.areolae === 1) {
			r.push(`large`);
			if (V.PC.areolaeShape !== "circle") {
				r.push(`${V.PC.areolaeShape}-形状的`);
			}
		} else if (V.PC.areolae === 2) {
			r.push(`异常宽大`);
			if (V.PC.areolaeShape !== "circle") {
				r.push(`${V.PC.areolaeShape}-形状的`);
			}
		} else if (V.PC.areolae === 3) {
			r.push(`huge`);
			if (V.PC.areolaeShape !== "circle") {
				r.push(`${V.PC.areolaeShape}-形状的`);
			}
		} else if (V.PC.areolae === 4) {
			r.push(`massive`);
			if (V.PC.areolaeShape !== "circle") {
				r.push(`${V.PC.areolaeShape}-形状的`);
			}
		}
		r.push(`areolae.</span>`);
		if (V.PC.areolae === 0) {
			linkArray.push(App.UI.DOM.disabledLink("让它们缩小", ["你的乳晕已经不能再缩小了，否则就只剩乳头了"]));
			linkArray.push(surgeryLink("让它们放大", "areolae", () => {
				healthDamage(V.PC, 10);
				V.PC.areolae++;
				cashX(forceNeg(applyDiscount(6000)), "PCmedical");
			}));
		} else if (V.PC.areolae === 4) {
			linkArray.push(surgeryLink("让它们缩小", "areolae", () => {
				healthDamage(V.PC, 10);
				V.PC.areolae--;
				cashX(forceNeg(applyDiscount(3000)), "PCmedical");
			}));
			linkArray.push(App.UI.DOM.disabledLink("让它们放大", ["Your areolae can't get any bigger; 它们已经占据了你乳房的大部分"]));
		} else {
			linkArray.push(surgeryLink("让它们缩小", "areolae", () => {
				healthDamage(V.PC, 10);
				V.PC.areolae--;
				cashX(forceNeg(applyDiscount(3000)), "PCmedical");
			}));
			linkArray.push(surgeryLink("让它们放大", "areolae", () => {
				healthDamage(V.PC, 10);
				V.PC.areolae++;
				cashX(forceNeg(applyDiscount(6000)), "PCmedical");
			}));
		}
		if (V.PC.areolaeShape !== "circle") {
			linkArray.push(surgeryLink("恢复它们的正常形状", "areolae", () => {
				healthDamage(V.PC, 10);
				V.PC.areolaeShape = "circle";
				cashX(forceNeg(applyDiscount(9000)), "PCmedical");
			}));
		}
		if (V.PC.areolaeShape !== "heart") {
			linkArray.push(surgeryLink("将它们重塑成心形", "areolae", () => {
				healthDamage(V.PC, 10);
				V.PC.areolaeShape = "heart";
				cashX(forceNeg(applyDiscount(9000)), "PCmedical");
			}));
		}
		if (V.PC.areolaeShape !== "star") {
			linkArray.push(surgeryLink("将它们重塑成星形", "areolae", () => {
				healthDamage(V.PC, 10);
				V.PC.areolaeShape = "star";
				cashX(forceNeg(applyDiscount(9000)), "PCmedical");
			}));
		}
		/* works, but is kinda ugly
		linkArray.push("将它们重塑成...", App.UI.DOM.makeTextBox(
			V.PC.areolaeShape, v => {
				healthDamage(V.PC, 10);
				V.PC.areolaeShape = v;
				cashX(forceNeg(applyDiscount(9000)), "PCmedical");
				showDegradation("areolae");
			}
		));
		*/
		App.Events.addNode(el, r, "div");
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player apply the breastMesh augment
	 */
	function breastMesh() {
		const el = new DocumentFragment();
		const linkArray = [];
		App.Events.addNode(el, [
			`"呃？那是什么？某种网吗？等等，你想把那东西放进你的乳房里……？ huh。所以它能保持它们的形状？好吧，让我赶紧去问问外科医生。" ${HeU} 急匆匆地去为你打听价格。过了一会儿， ${heU} 返回并给出了答复，"好，我们可以做，但需要花费你 <span class="cash">${cashFormat(applyDiscount(20000))}</span> 并使进一步的胸部整形变得不可能。我个人的话，只是偶尔做些微调。`
		], "div");
		linkArray.push(surgeryLink("安装支撑性乳房网片", "breastMesh", () => {
			healthDamage(V.PC, 15);
			V.PC.breastMesh = 1;
			cashX(forceNeg(applyDiscount(20000)), "PCmedical");
		}));
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Fills out the tab for belly surgery
	 */
	function bellyGroup() {
		const el = new DocumentFragment();
		el.append(belly());
		App.Events.addParagraph(el, [``]);
		el.append(waist());
		if (V.PC.bellyImplant > -1 && V.PC.cervixImplant === 0) {
			App.Events.addParagraph(el, [``]);
			el.append(bellyImplant());
		}
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player fix belly problems (sag, csec)
	 */
	function belly() {
		const el = new DocumentFragment();
		let r = [];
		const linkArray = [];
		if (V.PC.belly > (V.PC.pregAdaptation * 4500)) {
			r.push(`${HeU}看到你腹部出现的裂伤时不禁畏缩, "Oh that's sickening. It'像恐怖电影里的东西。"${HeU} 很快意识到 ${heU}说了什么，"抱歉，我不't mean anything bad by that. I'我相信我们以后能把那些抹平，或者，呃，把洞补上？不管怎样，我们'会让你的腰腹恢复得完好如初！"`);
		} else if (V.PC.belly > (V.PC.pregAdaptation * 3200)) {
			r.push(`${HeU} 伸手去摸你的腹部，随后犹豫着缩了回去 ${hisU}hand back, "哦，那些妊娠纹看起来真糟糕……等愈合后我们肯定能修复它们，不过它们一定很疼吧。"`);
		} else if (V.PC.bellyImplant > -1) {
			if (nurse.belly >= 100) {
				r.push(`${HeU} 摩擦 ${hisU} 以自己的肚子为 ${heU}contemplates your implant, "怀孕并不是我为了保持时髦而想做出的那种投资，所以我能理解它的吸引力。不过，它确实会让你身体的其他部分稍微减色，不是吗？"`);
			} else if (V.pSurgery.state > 1) {
				r.push(`${HeU}glares at your middle, "怀孕可不是我想做的那种投资，即便只是假装的。"`);
			} else {
				r.push(`${HeU}pats your middle, "总是件有趣的东西。我会考虑要一个，但怀孕不太适合我。"`);
			}
		} else if (V.PC.preg > 3) {
			if (V.pSurgery.state > 1) {
				r.push(`"事先说明，不，我们这里不做堕胎。"`);
			} else {
				r.push(`${HeU} 针对你的中段，`);
				if (V.PC.belly >= 1000000) {
					r.push(`"我真是无法接受这有多荒唐。我见过你在这附近，毕竟，你知道，你有点大，如果你没注意到的话……" ${HeU}咳嗽了一下，继续说道，"只是近距离看着它，就会给你一种完全不同的感受。你是怎么做到的？我觉得我可受不了被搞成这样大肚子。" ${HeU}花了一秒钟整理情绪${himselfU}, "但无论如何，不可否认这次怀孕会彻底毁掉你的身材，但我向你保证，事后我们完全有能力让你重新拥有漂亮紧致的小腹。" ${HeU}`);
					if (V.PC.preg > 40) {
						r.push(`的逾期${pregNumberName(V.PC.pregType, 1)}-又打量了一番你那快要撑破的肚子。 "我觉得我们没法应付你在这里分娩。我是说，我们会让你顺利生产，但我不知道他们全都该安置到哪里。"`);
					} else {
						r.push(`抬手想安抚地拍拍你鼓起的肚子，随后又决定不再给它施加更多压力。`);
					}
				} else if (V.PC.belly >= 750000) {
					r.push(`但很快又改变了${hisU} 心思。 "哦，太可怕了，你到底对自己做了什么？" ${HeU}用手指划过你腹部隆起的缝隙，"Yeah, this isn'无法自行修复；你'll just have a big deflated balloon hanging off your body. But, we welcome a challenge and would be happy to fix you up. It'll be like you never got so stretched out." ${HeU}`);
					if (V.PC.preg > 40) {
						r.push(`观察你的逾期${pregNumberName(V.PC.pregType, 1)}-肚子快要撑破了，真正体会到自己到底有多胀。 "I don't think we could handle you giving birth here. I mean, they'会顺利的，但我没'我觉得办公室里装不下他们所有人。.."`);
					} else {
						r.push(`抬手想安抚地拍拍你鼓起的肚子，随后又决定不再给它施加更多压力。`);
					}
				} else if (V.PC.belly >= 600000) {
					r.push(`但很快又改变了${hisU}心思。 "Oh that'令人不安，我刚注意到里面所有的动静……它's a bit nauseating, but kinda hypnotic. Huh. Huh?"${HeU}打量你那骇人的孕肚好一会儿，才停下来，想起要推销${hisU}的服务，"Right, so looking at just how big you are, after the birth, your stomach is not going to return to anything even close to normal. But, we can easily fix that for you, so keep us in mind!" ${HeU}`);
					if (V.PC.preg > 40) {
						r.push(`places a hand on your overdue ${pregNumberName(V.PC.pregType, 1)}-腹部鼓胀，不小心摸到 ${(V.PC.pregType > 1) ? "a fetus" : "your child"}，当它作为回应扭动时向后缩去。"I hope to never get that knocked up. At least we have the equipment to help you give birth, though I doubt we have the room for all of them."`);
					} else {
						r.push(`安抚地拍了拍你胀得过满的肚子。`);
					}
				} else if (V.PC.belly >= 450000) {
					r.push(`"Ohmagosh! What happened to you? Eep!" ${HeU} 惊讶地尖叫一声，向后跳开， "我感觉到手下有东西在动！ 嗯，仔细看的话，我还真能看到他们在里面扭动。说实话，这让我有点不舒服。" ${HeU}花了一秒钟整理情绪${himselfU}再次，"但你必须变得更强，尽管如此。生完孩子后，来见我们，我们可以把一切放回它应该在的地方。"${HeU}给予你的`);
					if (V.PC.preg > 40) {
						r.push(`给那个逾期的 ${pregNumberName(V.PC.pregType, 1)} 膨胀的肚子一个轻拍，让你的 ${(V.PC.pregType > 1) ? "children" : "child"} 开始踢动。"如果你要分娩了，嗯，我们会尽力容纳你生出来的所有东西。或者至少，我希望我们能做到。"`);
					} else {
						r.push(`拍了拍你圆鼓鼓的肚子以示安慰。`);
					}
				} else if (V.PC.belly >= 300000) {
					r.push(`"Ohmagosh! What happened to you? What's even IN you? I mean, girls can'不会怀到那种程度吧……能吗？噫！她们're moving... Um, so I hate to tell you this, but I don't think your belly is going to return to normal after all of this. Lucky for you we can fix it no problem!" ${heU}自豪地宣称，${heU}按摩你的`);
					if (V.PC.preg > 40) {
						r.push(`逾期的 ${pregNumberName(V.PC.pregType, 1)}-胀鼓鼓的肚子，享受着来自你的踢动 ${(V.PC.pregType > 1) ? "children" : "child"}内部。"如果你临盆了，我们会尽量帮你处理一切，但我们一次只能容纳这么多孩子，你知道吧？"`);
					} else {
						r.push(`饱胀的肚子。`);
					}
				} else if (V.PC.belly >= 150000) {
					r.push(`"天啊！你发生了什么事？下次你可能别那么猛地用生育药了，因为你怀得可真够多的！不过话说回来，等你来做腹部整形、把一切恢复原样时，可听不到我们抱怨，"${heU}眨着眼睛说道，${heU}用双手按摩你的`);
					if (V.PC.preg > 40) {
						r.push(`逾期的 ${pregNumberName(V.PC.pregType, 1)}-胀鼓鼓的肚子，享受着来自你的踢动 ${(V.PC.pregType > 1) ? "children" : "child"}内部。"如果你临盆了，我们有你需要的一切，所以不用担心。"`);
					} else {
						r.push(`拥挤的肚子。`);
					}
				} else if (V.PC.belly >= 120000) {
					r.push(`"天啊！你发生了什么事？下次可能不要那么猛的使用生育药物了。不过，当你来做一个腹部整形手术，把一切都恢复到原来的样子时，我想我们是不会抱怨的，" ${heU} 带着微笑说道，而 ${heU} 用双手按摩着你的`);
					if (V.PC.preg > 40) {
						r.push(`逾期的 ${pregNumberName(V.PC.pregType, 1)}-鼓胀的肚子，享受着来自你的 ${(V.PC.pregType > 1) ? "children" : "child"}内部。"如果你临盆了，我们有你需要的一切，所以不用担心。"`);
					} else {
						r.push(`拥挤的肚子。`);
					}
				} else if (V.PC.belly >= 105000) {
					r.push(`"天啊！你发生了什么事？下次可能不要那么猛的使用生育药物了。不过，当你来做一个腹部整形手术，把一切都恢复到原来的样子时，我想我们是不会抱怨的，" ${heU} 带着微笑说道，而 ${heU} 用双手按摩着你的`);
					if (V.PC.preg > 40) {
						r.push(`逾期的 ${pregNumberName(V.PC.pregType, 1)}-鼓胀的肚子，享受着来自你的 ${(V.PC.pregType > 1) ? "children" : "child"}内部。"如果你临盆了，我们有你需要的一切，所以不用担心。"`);
					} else {
						r.push(`拥挤的肚子。`);
					}
				} else if (V.PC.belly >= 90000) {
					r.push(`哦哇！里面好像在开派对！" ${heU} 说道，而 ${heU} 用双手按摩着你的`);
					if (V.PC.preg > 40) {
						r.push(`逾期的 ${pregNumberName(V.PC.pregType, 1)}-鼓胀的肚子，享受着来自你的 ${(V.PC.pregType > 1) ? "children" : "child"}内部。"如果你临盆了，我们有你需要的一切，所以不用担心。"`);
					} else {
						r.push(`拥挤的肚子。`);
					}
				} else if (V.PC.belly >= 75000) {
					r.push(`你一定感觉非常饱，一直如此。感觉怎么样？它们会平静下来吗？" ${heU} 说道，而 ${heU} 用双手按摩着你的`);
					if (V.PC.preg > 40) {
						r.push(`逾期的 ${pregNumberName(V.PC.pregType, 1)}-填满的肚子，享受着来自你的 ${(V.PC.pregType > 1) ? "children" : "child"} within. "如果你临产，我们准备好了你所需的一切，所以别担心。"`);
					} else {
						r.push(`拥挤的肚子。`);
					}
				} else if (V.PC.belly >= 60000) {
					r.push(`Oh wow! 你'真是巨大！我几乎能't wrap my arms around it!" ${heU} 说道 ${heU}用双手按摩你的`);
					if (V.PC.preg > 40) {
						r.push(`逾期的 ${pregNumberName(V.PC.pregType, 1)}-填满的肚子，享受着来自你的 ${(V.PC.pregType > 1) ? "children" : "child"}内部。"如果你临盆了，我们有你需要的一切，所以不用担心。"`);
					} else {
						r.push(`拥挤的肚子。`);
					}
				} else if (V.PC.belly >= 45000) {
					r.push(`"Oh wow! 你'太大了！你确定要在这种状态下做手术吗？当你……事情就开始变得复杂're this pregnant," ${heU} 说道 ${heU}用双手按摩你的`);
					if (V.PC.preg > 40) {
						r.push(`逾期的 ${pregNumberName(V.PC.pregType, 1)}-填满的肚子，享受着来自你的 ${(V.PC.pregType > 1) ? "children" : "child"}内部。"如果你临盆了，我们有你需要的一切，所以不用担心。"`);
					} else {
						r.push(`拥挤的肚子。`);
					}
				} else if (V.PC.belly >= 30000) {
					r.push(`"天哪，你确定要在这种状态下做手术吗？ 你'太巨大了！而且事情开始变得复杂，当你're this pregnant," ${heU} 说道 ${heU}用双手按摩你的`);
					if (V.PC.preg > 40) {
						r.push(`逾期的 ${pregNumberName(V.PC.pregType, 1)}-填满的肚子，享受着来自你的 ${(V.PC.pregType > 1) ? "children" : "child"}内部。"如果你临盆了，我们有你需要的一切，所以不用担心。"`);
					} else {
						r.push(`拥挤的肚子。`);
					}
				} else if (V.PC.belly >= 16000) {
					r.push(`"天哪，你确定要在这种状态下做手术吗？ You're giant!" ${heU} 说道 ${heU}用双手按摩你的`);
					if (V.PC.preg > 40) {
						r.push(`隆起的腹部已经超期，享受着来自你的 ${(V.PC.pregType > 1) ? "children" : "child"}内部。"如果你临盆了，我们有你需要的一切，所以不用担心。"`);
					} else {
						r.push(`腹部，留意着多出来的住客。`);
					}
				} else if (V.PC.belly >= 14000) {
					r.push(`"哇，你没事吧？ That looks really heavy," ${heU} 说道 ${heU} 双手摸索着你巨大的肚子，格外留意你的肚脐。 "你确定不想坐下吗？"`);
				} else if (V.PC.belly >= 12000) {
					r.push(`"You're huge! 看看那个可爱的肚脐！" ${heU} 说道 ${heU} 用双手揉摸你巨大的肚子，特别关注你的肚脐。`);
				} else if (V.PC.belly >= 10000) {
					r.push(`“看看你有多大！”${heU} 说道 ${heU} 用双手揉摸你巨大的肚子。`);
				} else if (V.PC.belly >= 7000) {
					r.push(`"你变得好大啊！" ${heU} 说道 ${heU} 用双手按摩你怀孕的大肚子。`);
				} else if (V.PC.belly >= 5000) {
					r.push(`"你变得好大啊！" ${heU} 说道 ${heU} 用双手按摩你怀孕的肚子。`);
				} else if (V.PC.belly >= 3000) {
					r.push(`"看起来好有趣！" ${heU} 说道 ${heU} 用双手揉搓你怀孕的肚子。`);
				} else if (V.PC.belly >= 1500) {
					r.push(`"哇啊啊，你变得好大呀！" ${heU} 说道 ${heU} 摩挲着你怀孕的肚子。`);
				} else if (V.PC.belly >= 500) {
					r.push(`"哇啊啊，你肚子里有小宝宝啦！That's so adorable; didn't think you the type," ${heU} 说道 ${heU} 轻拍你隆起的腹部。`);
				} else if (V.PC.belly >= 300) {
					r.push(`"哇啊啊，你肚子里有小宝宝啦！That's so adorable; didn't think you the type," ${heU} 说道 ${heU} 揉搓你微微隆起的小腹。`);
				} else if (V.PC.belly >= 100) {
					r.push(`"哇啊啊，你肚子里有小宝宝啦！That's so adorable; didn't think you the type," ${heU} 说道 ${heU} 揉搓你微微隆起的肚子。`);
				}
			}
			if (V.PC.pregKnown === 0) {
				if (V.PC.bellyPreg >= 500) {
					r.push(`Given how big it's gotten, <span class="pregnant">这应该不足为奇。</span>`);
				} else {
					r.push(`<span class="pregnant">No denying it now.</span>`);
				}
			}
		} else if (V.PC.belly >= 1500) {
			if (V.pSurgery.state > 1) {
				r.push(`${HeU} 用手指戳了戳你的肚子, "玩得开心吗？不是说我喜欢这样。这也意味着我们无法继续进行。清空并返回。"`);
			} else if (V.PC.belly >= 10000) {
				r.push(`${HeU} 一只手抚过你紧绷的肚子, "If you keep this up you'要舒展身体。而当那发生时，我们'能把你治好，让你再来一次！That'这才是重点，对吧？我不't really get the fetish..."`);
			} else if (V.PC.belly >= 5000) {
				r.push(`${HeU} 给你鼓鼓的肚子拍了拍, "呵，塞得可真满啊，是吧？ 如果你不小心把自己撑开了，我们可以再把它抚平。"`);
			} else {
				r.push(`${HeU} 摇晃着你的肚子，"嘿，这还挺有趣的。但这也意味着它有点不稳定，无法进行操作。"`);
			}
		} else {
			if (V.PC.bellySag > 0) {
				r.push(`${HeU}捏了捏你的肚子。"要来个腹部塑形吗？我们可以把它弄平整，而且很便宜, <span class="cash">${cashFormat(applyDiscount(500))}.</span>" ${HeU} 让你松垮的腰腹重新耷拉回平常那副下垂状态。`);
				linkArray.push(surgeryLink("让腹部变紧", "tummyTuck", () => {
					V.PC.bellySag = 0;
					V.PC.bellySagPreg = 0;
					cashX(forceNeg(applyDiscount(500)), "PCmedical");
				}));
			}
			if (V.PC.scar.hasOwnProperty("belly") && V.PC.scar.belly["c-section"] > 0) {
				r.push(`"我们可以为您去除那道难看的剖腹产疤痕，快速无痛，轻松 <span class="cash">${cashFormat(applyDiscount(200))}.</span>"`);
				linkArray.push(surgeryLink("去除你的剖腹产疤痕", "tummyTuck", () => {
					App.Medicine.Modification.removeScar(V.PC, "belly", "c-section");
					cashX(forceNeg(applyDiscount(200)), "PCmedical");
				}));
			}
		}

		if (V.PC.belly > (V.PC.pregAdaptation * 1000) && V.PC.belly <= (V.PC.pregAdaptation * 3200)) {
			App.Events.addNode(el, r, "div");
			r = [];
			r.push(`"您知道，等您不再继续拉伸后，我们也能帮您处理那些妊娠纹。"`);
		}
		App.Events.addNode(el, r, "div");
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player adjust the width of their waist
	 */
	function waist() {
		const el = new DocumentFragment();
		let r = [];
		const linkArray = [];
		if (V.pSurgery.state > 1) {
			App.Events.addNode(el, [
				`"如果您一直想要像我这样的沙漏型腰身," ${HeU} 说道，左右扭动 ${hisU} 的臀部以展示 ${hisU}自己的， "it'll cost <span class="cash">${cashFormat(applyDiscount(3000))}</span> 以进行修剪。我们也可以将其建造得更强大以应对 <span class="cash">${cashFormat(applyDiscount(2000))}，</span> 如果你想要的话。`
			], "div");
		} else {
			App.Events.addNode(el, [
				`"如果您一直想要像我这样的沙漏型腰身," ${HeU} 说道，用一段简单的肚皮舞展示 ${hisU}， "这将花费 <span class="cash">${cashFormat(applyDiscount(3000))}</span> 来搬运东西并提取我们能提取的东西。" ${HeU}消灭了${hisU} display and continues, "现在如果你觉得你的太细了，我们也可以为你增厚，费用是 <span class="cash">${cashFormat(applyDiscount(2000))}.</span> 不太受欢迎，那个，但你偶尔也会看到一些案例。不用担心，你的秘密在我们这儿是安全的。"`
			], "div");
		}
		r.push(`你有<span class="intro question"> a`);
		if (V.PC.waist > 95) {
			r.push(`宽而密实`);
		} else if (V.PC.waist > 40) {
			r.push(`broad`);
		} else if (V.PC.waist > 10) {
			r.push(`thick`);
		} else if (V.PC.waist >= -10) {
			r.push(`average`);
		} else if (V.PC.waist >= -40) {
			r.push(`thin`);
		} else if (V.PC.waist >= -95) {
			r.push(`waspish`);
		} else {
			r.push(`hourglass`);
		}
		r.push(`waist.</span>`);
		if (V.PC.belly >= 10000) {
			App.Events.addNode(el, r, "div");
			r = [];
			r.push(`${HeU} 绕着你转了好几圈，明显在找什么东西, "Hmm, I don't think it will be possible to do anything to your waist right now. It's just too distorted..."`);
		} else if (V.PC.waist < -95) {
			App.Events.addNode(el, r, "div");
			r = [];
			r.push(`"I'm sorry, but I don'我认为我们不能对你的腰做手术。那里的结构根本'那里已经没有东西可以支撑任何支撑物的增加了，而且不'你连一秒钟都别想我们会'll try to make it even narrower. You'd be just a spine!"`);
		} else if (V.PC.waist < -75) {
			App.Events.addNode(el, r, "div");
			r = [];
			r.push(`"我们可不是要从你身上抽出肋骨来让你腰围变窄。我得把你关起来吗？"`);
			linkArray.push(surgeryLink(`让其增厚`, "waistUp", () => {
				healthDamage(V.PC, 15);
				V.PC.waist += 20;
				cashX(forceNeg(applyDiscount(2000)), "PCmedical");
			}));
		} else {
			if (V.PC.waist > 95) {
				linkArray.push(App.UI.DOM.disabledLink("让其增厚", ["你的腰已经不能再粗了"]));
			} else {
				linkArray.push(surgeryLink(`让其增厚`, "waistUp", () => {
					healthDamage(V.PC, 15);
					V.PC.waist += 20;
					cashX(forceNeg(applyDiscount(2000)), "PCmedical");
				}));
			}
			linkArray.push(surgeryLink(`让其变窄${V.PC.shouldersImplant < 0 ? " further" : ""}`, "waistDown", () => {
				healthDamage(V.PC, 15);
				V.PC.waist -= 20;
				cashX(forceNeg(applyDiscount(3000)), "PCmedical");
			}));
		}
		App.Events.addNode(el, r, "div");
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player inflate, deflate, or remove their belly implant.
	 */
	function bellyImplant() {
		const el = new DocumentFragment();
		let r = [];
		const linkArray = [];
		App.Events.addNode(el, [
			`"嗯，既然它用的填充物和更常见的植入物一样，让我快速算一下。" ${HeU} 低声哼唱给 ${himselfU} as ${heU} runs the numbers, "是的，所以如果目的是看起来像怀孕，你就得灌入足够的填充物让尺寸大上一号，对吧？ But that'一次有大量填充工作要做，所以不，我们可以't do that. But we can do <span class="cash">200 CC for ${cashFormat(applyDiscount(1000, true))},</span> 或 <span class="cash">600 CC 用于 ${cashFormat(applyDiscount(3000, true))}.</span> 关于排空，每次会是 200、500 或 1000 CC，价格都是 <span class="cash">${cashFormat(applyDiscount(500))},</span> 除非你想让我们直接拔掉塞子把东西全放出来，那样的话我们会向你收费 <span class="cash">${cashFormat(applyDiscount(5000))}</span> 用于处理。而且因为我们并不常处理非标准植入物，取出将不亚于一次实验性手术，所以它'll run you <span class="cash">${cashFormat(applyDiscount(15000))}</span> 用于移除或 <span class="cash">${cashFormat(applyDiscount(30000))}</span> 用于排空并移除它。" ${HeU}呼出一口气， "That was a lot to go over."`
		], "div");
		if (V.PC.bellyImplant > 0) {
			r.push(`你拥有 <span class="intro question">${V.PC.bellyImplant} CC 腹部植入物.</span>`);
			if (V.PC.belly >= 300000) {
				r.push(`这完全可以称作超级怀孕。`);
			} else if (V.PC.belly >= 150000) {
				r.push(`它会让你怀孕得夸张到不真实。`);
			} else if (V.PC.belly >= 120000) {
				r.push(`它让你看起来像足月怀了八胞胎。`);
			} else if (V.PC.belly >= 90000) {
				r.push(`它让你看起来像怀了多胞胎，孕肚很大。`);
			} else if (V.PC.belly >= 30000) {
				r.push(`它让你看起来像怀了多胞胎。`);
			} else if (V.PC.belly >= 15000) {
				r.push(`它让你看起来像足月了。`);
			} else if (V.PC.belly >= 10000) {
				r.push(`它让你看起来孕肚很大。`);
			} else if (V.PC.belly >= 5000) {
				r.push(`它让你看起来明显怀孕了。`);
			} else if (V.PC.belly >= 1500) {
				r.push(`这会让你看起来怀孕了。`);
			} else if (V.PC.belly >= 500) {
				r.push(`看起来像怀孕初期。`);
			} else {
				r.push(`它其实还没大到能被注意到。`);
			}
			const isCrippled = "Your belly is debilitating; 它那么大一团凸出来，你根本没法走路。";
			const almostCrippled = "你的身体根本支撑不了这么大的肚子。; 如果它再大下去，你可能都走不动了。";
			const isProblem = "你的肚子已经大到妨碍你管理你的生态建筑了。";
			const almostProblem = "你开始行动不便了。; 再大下去，可能会严重妨碍你管理你的生态建筑。";
			if (V.PC.physicalAge >= 18) {
				if (V.PC.belly >= 450000 + (V.PC.muscles * 2000)) {
					r.push(isCrippled);
				} else if (V.PC.belly >= 449000 + (V.PC.muscles * 2000)) {
					r.push(almostCrippled);
				} else if (V.PC.belly >= 60000 || V.PC.belly >= 60000 / (1 + Math.pow(Math.E, -0.4 * (V.PC.physicalAge - 14))) || V.PC.belly >= Math.max(10000, ((12500 / 19) * V.PC.height) - (1172500 / 19))) {
					r.push(isProblem);
				} else if (V.PC.belly >= 75000) {
					r.push(almostProblem);
				}
			} else if (V.PC.physicalAge > 12) {
				if (V.PC.belly >= 350000 + (V.PC.muscles * 1000)) {
					r.push(isCrippled);
				} else if (V.PC.belly >= 349000 + (V.PC.muscles * 1000)) {
					r.push(almostCrippled);
				} else if (V.PC.belly >= 60000 || V.PC.belly >= 60000 / (1 + Math.pow(Math.E, -0.4 * (V.PC.physicalAge - 14))) || V.PC.belly >= Math.max(10000, ((12500 / 19) * V.PC.height) - (1172500 / 19))) {
					r.push(isProblem);
				} else if (V.PC.belly >= 30000) {
					r.push(almostProblem);
				}
			} else {
				if (V.PC.belly >= 150000 + (V.PC.muscles * 800)) {
					r.push(isCrippled);
				} else if (V.PC.belly >= 149000 + (V.PC.muscles * 800)) {
					r.push(almostCrippled);
				} else if (V.PC.belly >= 60000 || V.PC.belly >= 60000 / (1 + Math.pow(Math.E, -0.4 * (V.PC.physicalAge - 14))) || V.PC.belly >= Math.max(10000, ((12500 / 19) * V.PC.height) - (1172500 / 19))) {
					r.push(isProblem);
				} else if (V.PC.belly >= 30000) {
					r.push(almostProblem);
				}
			}
		} else {
			r.push(`你有 <span class="intro question">an empty belly implant.</span>`);
		}
		if (V.PC.belly > (V.PC.pregAdaptation * 3200)) {
			App.Events.addNode(el, r, "div");
			r = [];
			r.push(`"不。我在这里坚决反对。如果你再继续变大，你的肚子可能会直接裂开。这里没有人想看到这种情况发生。"`);
		} else if (V.PC.bellyImplant >= 750000 || (V.PC.bellyImplant >= 120000 && V.arcologies[0].FSTransformationFetishistResearch !== 1)) {
			App.Events.addNode(el, r, "div");
			r = [];
			r.push(`"那个植入物已经满了。我们可不想把它装得太满，从而承担它在你体内爆裂的风险。"`);
		} else {
			linkArray.push(surgeryLink(`添加大量填充物`, "bellyUp", () => {
				healthDamage(V.PC, 10);
				V.PC.bellyImplant += 600;
				V.PC.belly += 600;
				cashX(forceNeg(applyDiscount(3000, true)), "PCmedical");
			}));
			linkArray.push(surgeryLink(`添加填充物`, "bellyUp", () => {
				healthDamage(V.PC, 5);
				V.PC.bellyImplant += 200;
				V.PC.belly += 200;
				cashX(forceNeg(applyDiscount(1000, true)), "PCmedical");
			}));
		}
		if (V.PC.bellyImplant > 0) {
			if (V.PC.bellyImplant >= 1000) {
				linkArray.push(surgeryLink(`抽取最多的填充物`, "bellyDown", () => {
					healthDamage(V.PC, 5);
					V.PC.bellyImplant -= 1000;
					V.PC.belly -= 1000;
					cashX(forceNeg(applyDiscount(500)), "PCmedical");
				}));
			}
			if (V.PC.bellyImplant >= 500) {
				linkArray.push(surgeryLink(`排出大量填充物`, "bellyDown", () => {
					healthDamage(V.PC, 5);
					V.PC.bellyImplant -= 500;
					V.PC.belly -= 500;
					cashX(forceNeg(applyDiscount(500)), "PCmedical");
				}));
			}
			if (V.PC.bellyImplant >= 200) {
				linkArray.push(surgeryLink(`排出填充物`, "bellyDown", () => {
					healthDamage(V.PC, 5);
					V.PC.bellyImplant -= 200;
					V.PC.belly -= 200;
					cashX(forceNeg(applyDiscount(500)), "PCmedical");
				}));
			}
			if (V.PC.bellyImplant < 200) {
				linkArray.push(surgeryLink(`清空所有填充物`, "bellyDown", () => {
					healthDamage(V.PC, 5);
					V.PC.bellyImplant = 0;
					SetBellySize(V.PC);
					cashX(forceNeg(applyDiscount(500)), "PCmedical");
				}));
			} else {
				linkArray.push(surgeryLink(`清空所有填充物`, "bellyDownHuge", () => {
					healthDamage(V.PC, 5);
					V.PC.bellyImplant = 0;
					SetBellySize(V.PC);
					cashX(forceNeg(applyDiscount(5000)), "PCmedical");
				}));
			}
			linkArray.push(surgeryLink(`抽出并移除你的植入物`, "bellyOut", () => {
				healthDamage(V.PC, 20);
				V.PC.bellyImplant = -1;
				SetBellySize(V.PC);
				cashX(forceNeg(applyDiscount(30000)), "PCmedical");
			}));
		} else {
			linkArray.push(surgeryLink(`移除植入物`, "bellyOut", () => {
				healthDamage(V.PC, 15);
				V.PC.bellyImplant = -1;
				cashX(forceNeg(applyDiscount(15000)), "PCmedical");
			}));
		}
		App.Events.addNode(el, r, "div");
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player change their butt size
	 */
	function butt() {
		const el = new DocumentFragment();
		let r = [];
		const linkArray = [];
		if (V.pSurgery.state > 1) {
			r.push(`"也许你也想要一个像我这样的臀部？" ${heU} 诱惑地说道，${heU} 用手指轻抚过 ${hisU} 弯曲着。"和胸部的价格一样。"${HeU} 给它一个诱人的拍打。`);
		} else {
			r.push(`"要换个新屁股吗？" ${heU} 一边说，${heU} 一边扭动着${hisU}自己的身体朝你示好。"和胸部的价格一样哦。" ${HeU} 诱惑地拍了拍它。`);
		}
		if (V.PC.buttImplant > 0) {
			if (V.PC.buttImplantType === "string") {
				r.push(`"你那些糟糕的线状植入体，坐上去肯定不舒服。" ${HeU} 不赞成地指着它们，"可以换成一对现代植入体 <span class="cash">${cashFormat(applyDiscount(10000, true))}</span> 如果你想要的话。或者 <span class="cash">${cashFormat(applyDiscount(5000))}</span>只是想摆脱它们。当然，我们也可以从它们身上抽出液体来<span class="cash">${cashFormat(applyDiscount(500))},</span> 不过说真的，你应该换一对新的。`);
			} else if (V.PC.buttImplant < 3 && V.PC.buttImplant >= 2) {
				r.push(`"<span class="cash">${cashFormat(applyDiscount(10000, true))}</span> 升级为可填充物或 <span class="cash">${cashFormat(applyDiscount(5000))}</span> to take them out."`);
			} else if (V.PC.buttImplant < 5 && V.PC.buttImplant >= 4) {
				r.push(`"下一个可填充的尺寸是 <span class="cash">${cashFormat(applyDiscount(10000, true))},</span> 和 <span class="cash">${cashFormat(applyDiscount(500))}</span> 用于引流。我们可以以 <span class="cash"> 的价格移除它们${cashFormat(applyDiscount(5000))}.</span>"`);
			} else if (V.PC.buttImplant < 9 && V.PC.buttImplant >= 8 && FutureSocieties.researchAvailable("TransformationFetishist")) {
				r.push(`"已经达到你的极限？我们有一些非常先进的填充物可以植入，费用为 <span class="cash">${cashFormat(applyDiscount(10000, true))}.</span> 仍然会是 <span class="cash">${cashFormat(applyDiscount(5000))}</span> 用于取出它们并 <span class="cash">${cashFormat(applyDiscount(500))}</span> 用于引流一些填充物。"`);
			} else if (V.PC.buttImplant >= 3) {
				r.push(`"<span class="cash">${cashFormat(applyDiscount(1000, true))}</span> 用于填充，<span class="cash">${cashFormat(applyDiscount(500))}</span> 以排出并 <span class="cash">${cashFormat(applyDiscount(5000))}</span> 以移除它们。"`);
			} else {
				r.push(`"<span class="cash">${cashFormat(applyDiscount(10000, true))}</span> 以获得更大的一对和 <span class="cash">${cashFormat(applyDiscount(5000))}</span> to take them out."`);
			}
		} else {
			r.push(`"<span class="cash">${cashFormat(applyDiscount(10000, true))}</span> 以植入，<span class="cash">${cashFormat(applyDiscount(5000))}</span> 以减小，和 <span class="cash">${cashFormat(applyDiscount(15000))}</span> 以增加组织。"`);
		}
		App.Events.addNode(el, r, "div");
		r = [];
		r.push(`你有 <span class="intro question">`);
		if (V.PC.butt > 14) {
			r.push(`异常巨大`);
		} else if (V.PC.butt > 10) {
			r.push(`异常巨大`);
		} else if (V.PC.butt > 7) {
			r.push(`巨大`);
		} else if (V.PC.butt > 6) {
			r.push(`a gigantic`);
		} else if (V.PC.butt > 5) {
			r.push(`非常大`);
		} else if (V.PC.butt > 4) {
			r.push(`a huge`);
		} else if (V.PC.butt > 3) {
			r.push(`a large`);
		} else if (V.PC.butt > 2) {
			r.push(`一般`);
		} else if (V.PC.butt > 1) {
			r.push(`a small`);
		} else if (V.PC.butt > 0) {
			r.push(`相对平坦`);
		} else {
			r.push(`no`);
		}
		r.push(`臀部。</span>`);
		if (V.PC.buttImplant > 0) {
			r.push(`关于<span class="intro question">${Math.floor((V.PC.buttImplant / V.PC.butt) * 100)}%的体积由你的${V.PC.boobsImplantType !== "normal" ? `${V.PC.buttImplantType} ` : ``}植入物。</span>`);
		}
		const isCrippled = "Your butt is debilitating; 它又大又臃肿，已经妨碍你正常行走。";
		const almostCrippled = "你的身体结构根本承受不了这么硕大的臀部; 它要是再大下去，可能连路都走不了了。";
		const isProblem = "你的屁股大得已经严重妨碍你管理你的生态建筑了。";
		const almostProblem = "你的臀部几乎塞不进衣服，而且开始会卡在椅子里; 再大下去，可能会严重妨碍你管理你的生态建筑。";
		if (V.PC.physicalAge > 12) {
			if (V.PC.butt > 22) {
				r.push(isCrippled);
			} else if (V.PC.butt > 21) {
				r.push(almostCrippled);
			} else if (V.PC.butt > 6) {
				r.push(isProblem);
			} else if (V.PC.butt >= 5) {
				r.push(almostProblem);
			}
		} else {
			if (V.PC.butt > 14) {
				r.push(isCrippled);
			} else if (V.PC.butt > 13) {
				r.push(almostCrippled);
			} else if (V.PC.butt > 6) {
				r.push(isProblem);
			} else if (V.PC.butt >= 5) {
				r.push(almostProblem);
			}
		}
		// Still hideous.
		if (V.PC.buttImplant > 0) {
			if (V.PC.buttImplantType === "string") {
				linkArray.push(surgeryLink("升级到更新的植入物", "buttImplantSwap", () => {
					healthDamage(V.PC, 15);
					// do selection based off size!
					cashX(forceNeg(applyDiscount(10000, true)), "PCmedical");
				}));
				if (V.PC.buttImplant > 1) {
					linkArray.push(buttReductionDrainImplant());
				}
			} else if (V.PC.buttImplant < 3 && V.PC.buttImplant >= 2) {
				linkArray.push(surgeryLink("升级到可填充植入物", "buttEnlargementImplant", () => {
					healthDamage(V.PC, 10);
					V.PC.butt += 1;
					V.PC.buttImplant += 1;
					V.PC.buttImplantType = "fillable";
					cashX(forceNeg(applyDiscount(10000, true)), "PCmedical");
				}));
				linkArray.push(buttReductionRemoveImplant());
			} else if (V.PC.buttImplant < 5 && V.PC.buttImplant >= 4) {
				linkArray.push(surgeryLink("升级到高级可填充植入物", "buttEnlargementImplant", () => {
					healthDamage(V.PC, 10);
					V.PC.butt += 1;
					V.PC.buttImplant += 1;
					V.PC.buttImplantType = "advanced fillable";
					cashX(forceNeg(applyDiscount(10000, true)), "PCmedical");
				}));
				linkArray.push(
					buttReductionDrainImplant(),
					buttReductionRemoveImplant()
				);
			} else if (V.PC.buttImplant < 9 && V.PC.buttImplant >= 8 && FutureSocieties.researchAvailable("TransformationFetishist")) {
				linkArray.push(surgeryLink("升级为超填充植入物", "buttEnlargementImplant", () => {
					healthDamage(V.PC, 10);
					V.PC.butt += 1;
					V.PC.buttImplant += 1;
					V.PC.buttImplantType = "hyper fillable";
					cashX(forceNeg(applyDiscount(10000, true)), "PCmedical");
				}));
				linkArray.push(
					buttReductionDrainImplant(),
					buttReductionRemoveImplant()
				);
			} else if (V.PC.buttImplant >= 3 && ["fillable", "高级可填充", "超可填充"].includes(V.PC.buttImplantType)) { // fillables
				linkArray.push(buttEnlargementFillImplant());
				if (V.PC.buttImplant > 5) {
					linkArray.push(buttReductionDrainImplant());
				}
				linkArray.push(buttReductionRemoveImplant());
			} else { // non-fillables
				linkArray.push(
					buttEnlargementImplant(),
					buttReductionRemoveImplant()
				);
			}
		} else {
			linkArray.push(
				surgeryLink("获取一对臀部植入物", "buttEnlargementImplant", () => {
					V.PC.butt += 1;
					V.PC.buttImplant += 1;
					V.PC.buttImplantType = "normal";
					cashX(forceNeg(applyDiscount(10000, true)), "PCmedical");
				})
			);
			if (V.PC.butt >= 20) {
				linkArray.push(App.UI.DOM.disabledLink("添加额外脂肪组织", ["那屁股太肥了，这必须得管一管了"]));
			} else {
				linkArray.push(buttEnlargement());
			}
			if (V.PC.butt < 1) {
				linkArray.push(App.UI.DOM.disabledLink("去除脂肪", ["你的屁股是平的，不是胖的"]));
			} else {
				linkArray.push(buttShrinkage());
			}
			if (V.PC.butt > 7) {
				App.Events.addNode(el, r, "div");
				r = [];
				r.push(`"只是让你知道，如果我们往那屁股上装一对植入物，没人能看出来。你可能需要增大几号，才能让人注意到。"`);
			}
		}
		App.Events.addNode(el, r, "div");
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;

		/**
		 * @returns {HTMLAnchorElement} a link for removal of butt implants
		 */
		function buttReductionRemoveImplant() {
			return surgeryLink("移除你的植入物", "buttReductionImplant", () => {
				healthDamage(V.PC, 10);
				V.PC.butt -= V.PC.buttImplant;
				V.PC.buttImplant = 0;
				V.PC.buttImplantType = "none";
				cashX(forceNeg(applyDiscount(5000)), "PCmedical");
			});
		}

		/**
		 * @returns {HTMLAnchorElement} a link for shrinkage of the butt via flesh removal
		 */
		function buttShrinkage() {
			return surgeryLink("去除脂肪", "buttShrinkage", () => {
				healthDamage(V.PC, 10);
				V.PC.butt -= 1;
				cashX(forceNeg(applyDiscount(5000)), "PCmedical");
			});
		}

		/**
		 * @returns {HTMLAnchorElement} a link for enlargement of the butt via implant
		 */
		function buttEnlargementImplant() {
			return surgeryLink("升级到下一个尺寸", "buttEnlargementImplant", () => {
				healthDamage(V.PC, 10);
				V.PC.butt += 1;
				V.PC.buttImplant += 1;
				cashX(forceNeg(applyDiscount(10000, true)), "PCmedical");
			});
		}

		/**
		 * @returns {HTMLAnchorElement} a link for enlargement of the butt via implant filler
		 */
		function buttEnlargementFillImplant() {
			return surgeryLink("添加额外填充物", "buttEnlargementImplant", () => {
				healthDamage(V.PC, 10);
				V.PC.butt += 1;
				V.PC.buttImplant += 1;
				cashX(forceNeg(applyDiscount(1000, true)), "PCmedical");
			});
		}

		/**
		 * @returns {HTMLAnchorElement} a link for butt shrinkage via implant filler
		 */
		function buttReductionDrainImplant() {
			return surgeryLink("排出填充物", "buttReductionImplant", () => {
				healthDamage(V.PC, 5);
				V.PC.butt -= 1;
				V.PC.buttImplant -= 1;
				cashX(forceNeg(applyDiscount(500)), "PCmedical");
			});
		}

		/**
		 * @returns {HTMLAnchorElement} a link for enlargement of the butt via flesh
		 */
		function buttEnlargement() {
			return surgeryLink("添加额外脂肪组织", "buttEnlargement", () => {
				healthDamage(V.PC, 10);
				V.PC.butt += 1;
				cashX(forceNeg(applyDiscount(15000)), "PCmedical");
			});
		}
	}

	/**
	 * Fills out the tab for genital surgery
	 */
	function genitalsGroup() {
		const el = new DocumentFragment();
		if (V.PC.dick > 0) {
			el.append(dickGroup());
			App.Events.addParagraph(el, [``]);
			el.append(ballsGroup());
			App.Events.addParagraph(el, [``]);
		}
		if (V.PC.vagina >= 0) {
			el.append(vaginaGroup());
			App.Events.addParagraph(el, [``]);
		}
		el.append(anusGroup());
		App.Events.addParagraph(el, [``]);
		if (V.PC.dick === 0) {
			el.append(dickGroup());
			App.Events.addParagraph(el, [``]);
			el.append(ballsGroup());
			App.Events.addParagraph(el, [``]);
		}
		if (V.PC.vagina < 0) {
			el.append(vaginaGroup());
			App.Events.addParagraph(el, [``]);
		}
		el.append(ovaryGroup());
		return el;
	}


	/**
	 * Dick grouping for genital surgery
	 */
	function dickGroup() {
		const el = new DocumentFragment();
		if (V.PC.dick > 0) {
			el.append(foreskin());
			App.Events.addParagraph(el, [``]);
			el.append(removeDick());
		} else {
			el.append(addDick());
		}
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player alter their foreskin
	 */
	function foreskin() {
		const el = new DocumentFragment();
		let r = [];
		const linkArray = [];
		if (V.pSurgery.state > 1) {
			App.Events.addNode(el, [
				`"嗯，我不知道，也许你的鸡巴会更好看 ${V.PC.foreskin > 0 ? `没有包皮。只有<span class="cash">${cashFormat(applyDiscount(500))}</span>能把它剪掉` : `如果它还有包皮的话。嗯，你运气不错，我们可以帮你恢复。只需 <span class="cash">${cashFormat(15000)}</span> 即可。`}."`
			], "div");
		} else {
			App.Events.addNode(el, [
				`"如果你对自己的包皮不满意，或者觉得自己被剥夺了拥有包皮的机会，那你就来对地方了！它将会 <span class="cash">${cashFormat(applyDiscount(500))}</span> 修剪或移除它，挺便宜的对吧？但要真正逆转割礼，同时保持美观并恢复敏感度，并不轻松，这将花费你 <span class="cash">${cashFormat(15000)}.</span>"`
			], "div");
		}
		if (V.PC.foreskin > 0) {
			if (V.PC.foreskin <= V.PC.dick) {
				linkArray.push(App.UI.DOM.disabledLink("做包皮缩窄手术", ["你的包皮已经完美贴合"]));
			} else {
				linkArray.push(surgeryLink("做包皮缩窄手术", "foreskinDown", () => {
					V.PC.foreskin = V.PC.dick;
					cashX(forceNeg(applyDiscount(500)), "PCmedical");
				}));
			}
			linkArray.push(surgeryLink("做包皮环切手术", "circumcision", () => {
				V.PC.foreskin = 0;
				cashX(forceNeg(applyDiscount(500)), "PCmedical");
			}));
		} else {
			linkArray.push(surgeryLink("恢复包皮", "foreskinRestore", () => {
				healthDamage(V.PC, 10);
				V.PC.foreskin = Math.max(V.PC.dick -1, 1);
				cashX(forceNeg(15000), "PCmedical");
			}));
			if (V.PC.dick > 1) {
				App.Events.addNode(el, r, "div");
				r = [];
				r.push(`"可能会有点紧。"`);
			}
		}
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player remove their dick
	 */
	function removeDick() {
		const el = new DocumentFragment();
		const linkArray = [];
		if (V.pSurgery.state > 1) {
			App.Events.addNode(el, [
				`"我想我们也可以直接帮你把阴茎切掉，费用是 <span class="cash">${cashFormat(15000)}.</span> 不太确定你为什么想这么做，而不做变性手术附带的其他调整，不过随你便。"`
			], "div");
		} else {
			App.Events.addNode(el, [
				`"我们也可以直接把你的整根阴茎切除，费用是 <span class="cash">${cashFormat(15000)}，</span> 但我觉得你不该，至少不该用这种方式。变性手术以更划算的价格涵盖更多内容，但如果你只是出于某种原因想切掉自己的鸡巴，我能说什么呢？${HeU}微微脸红，"也许我'll miss it?"`
			], "div");
		}
		linkArray.push(surgeryLink("切除阴茎", "dickGone", () => {
			healthDamage(V.PC, 30);
			V.PC.dick = 0;
			// and suddenly a clit appears if you have a pussy
			V.PC.foreskin = 0;
			cashX(forceNeg(15000), "PCmedical");
		}));
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player get a dick
	 */
	function addDick() {
		const el = new DocumentFragment();
		const linkArray = [];
		if (V.pSurgery.state > 1) {
			App.Events.addNode(el, [
				`"我们可以直接给你安上一根阴茎，只要 <span class="cash">${cashFormat(70000)},</span> 但为什么你只想要一根鸡巴，却不想要任何相关的东西呢？ 你确实想要硬起来，对吧？ Otherwise, what's the point? 想动真格的，就去看看我们的性别改造服务吧！"`
			], "div");
		} else {
			App.Events.addNode(el, [
				`"如果你好这口，我们可以为你培育并接上一根阴茎，费用是 <span class="cash">${cashFormat(70000)}，</span> 但这真的只是为了图个新鲜。" ${HeU}皱眉说道："你没有那些额外部件的话，根本不可能变硬。如果你真的想拥有一个能玩的正常阴茎，不妨看看我们的性别转换和增强服务。"`
			], "div");
		}
		linkArray.push(surgeryLink("安装阴茎", "newDick", () => {
			healthDamage(V.PC, 20);
			V.PC.dick = 2;
			V.PC.foreskin = 2;
			cashX(forceNeg(70000), "PCmedical");
		}));
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Testicle grouping for genital surgery
	 */
	function ballsGroup() {
		const el = new DocumentFragment();
		if (V.PC.balls > 0 && V.PC.scrotum > 0) {
			el.append(balls());
			App.Events.addParagraph(el, [``]);
			el.append(vasectomy());
			App.Events.addParagraph(el, [``]);
			el.append(scrotum());
			App.Events.addParagraph(el, [``]);
			el.append(removeBalls());
			App.Events.addParagraph(el, [``]);
		} else if (V.PC.balls > 0) {
			el.append(relocate());
			App.Events.addParagraph(el, [``]);
			el.append(vasectomy());
			App.Events.addParagraph(el, [``]);
			el.append(removeBalls());
			App.Events.addParagraph(el, [``]);
		}
		if (V.PC.balls === 0 || V.PC.scrotum > 0) {
			el.append(addBalls());
			App.Events.addParagraph(el, [``]);
		} else if (V.PC.balls > 0 && V.PC.ballType !== "human") {
			el.append(refreshBalls());
			App.Events.addParagraph(el, [``]);
		}
		el.append(prostate());
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player change their ball size
	 */
	function balls() {
		const el = new DocumentFragment();
		const r = [];
		const linkArray = [];
		if (V.pSurgery.state > 1) {
			App.Events.addNode(el, [
				`"是否曾觉得自己就是少了点蛋蛋？ 或者只是需要更大一点的，来应对生活中的那些破事？ 让我们用这款睾丸填充凝胶，帮你感觉自己更有男人味！ <span class="cash">${cashFormat(applyDiscount(7500))}</span> 用于引流和 <span class="cash">${cashFormat(applyDiscount(12000, true))}</span> 用来填充，因为我觉得你'……可不想让你的传家宝失灵之类的。"${HeU}窃笑了一下，"总之，它们'会非常显眼，所以所有人都会知道你是来真的。" ${HeU} 又看了你一眼，然后提出另一个选择。 "当然，如果你想要更大的睾丸，从某种 <i>functional</i> sense, we can do that too. The doctor's 在高级靶向生长激素方面的研究已在实验对象身上显示出令人鼓舞的结果，而且他's been able to use them successfully on a few citizen patients so far. A direct injection of hormones, and your testes will grow on their own. Unlike the cosmetic gel, there'这种治疗不容易逆转，除非你愿意让自己接受奴隶药物。它'也很昂贵，因为你要的是高质量药物，用于; <span class="cash">${cashFormat(25000)}</span> 用于一次疗程。我还要提醒你，重复剂量通常会有增强的效果。`
			], "div");
		} else {
			App.Events.addNode(el, [
				`"We could add gel around your testes to make your balls look bigger. Would also dampen any impacts to them as well, if that is anything to consider," ${heU}说着，一根手指沿着你肉棒的长度滑下去。 "<span class="cash">${cashFormat(applyDiscount(7500))}</span> for draining and <span class="cash">${cashFormat(applyDiscount(12000, true))}</span> 用于填充，它'这可不是最简单的程序，你知道吧？总之，他们'会非常明显，如果这让你兴奋的话。" ${HeU} 又看了你一眼，然后提出另一个选择。 "当然，如果你想要更大的睾丸，从某种 <i>functional</i> sense, we can do that too. The doctor's 在高级靶向生长激素方面的研究已在实验对象身上显示出令人鼓舞的结果，而且他's been able to use them successfully on a few citizen patients so far. A direct injection of hormones, and your testes will grow on their own. Unlike the cosmetic gel, there'这种治疗不容易逆转，除非你愿意让自己接受奴隶药物。它'也很昂贵，因为你要的是高质量药物，用于; <span class="cash">${cashFormat(25000)}</span> for one round of therapy. I should also warn you that repeated doses tend to have an increased effect."`
			], "div");
		}
		r.push(`You have a pair of<span class="intro question">`);
		if (V.PC.ballsImplant > 0) {
			r.push(`augmented,`);
		}
		if (V.PC.balls >= 30) {
			r.push(`非人般 monstrous, hypertrophied`);
		} else if (V.PC.balls >= 14) {
			r.push(`非人般巨大，沉重`);
		} else if (V.PC.balls >= 10) {
			r.push(`异常巨大`);
		} else if (V.PC.balls === 9) {
			r.push(`titanic`);
		} else if (V.PC.balls === 8) {
			r.push(`gigantic`);
		} else if (V.PC.balls === 7) {
			r.push(`monstrous`);
		} else if (V.PC.balls === 6) {
			r.push(`enormous`);
		} else if (V.PC.balls === 5) {
			r.push(`huge`);
		} else if (V.PC.balls === 4) {
			r.push(`big`);
		} else if (V.PC.balls === 3) {
			r.push(`average`);
		} else if (V.PC.balls === 2) {
			r.push(`small`);
		} else if (V.PC.balls === 1) {
			r.push(`tiny`);
		}
		r.push(`睾丸。</span>`);

		const isCrippled = "Your balls are debilitating; 它们又大又圆，无论处于什么位置，要么会妨碍你走路，要么会成为一个敏感的牵挂。";
		const almostCrippled = "你的蛋蛋太大了，腿肯定会碰到它们; 如果它们变得更大，你就没法从它们旁边迈步了。";
		const isProblem = "它'由于你的睾丸过大，走动变得很麻烦，甚至连使用家具都变得困难。它们'它们大得严重妨碍你管理生态建筑，甚至妨碍你合拢双腿。";
		const almostProblem = "由于睾丸过大，你开始难以四处走动和使用家具，连双腿并拢都很痛苦; 再大一些，可能会严重妨碍你管理生态建筑，甚至妨碍你走路。";
		if (V.PC.physicalAge > 12) {
			if (V.PC.balls >= 90 + (V.PC.muscles * 0.7)) {
				r.push(isCrippled);
			} else if (V.PC.balls >= 85 + (V.PC.muscles * 0.7)) {
				r.push(almostCrippled);
			} else if (V.PC.balls >= 14) {
				r.push(isProblem);
			} else if (V.PC.balls >= 9) {
				r.push(almostProblem);
			}
		} else {
			if (V.PC.balls >= (60 + V.PC.muscles * 0.5)) {
				r.push(isCrippled);
			} else if (V.PC.balls >= (55 + V.PC.muscles * 0.5)) {
				r.push(almostCrippled);
			} else if (V.PC.balls >= 14) {
				r.push(isProblem);
			} else if (V.PC.balls >= 9) {
				r.push(almostProblem);
			}
		}
		if (V.PC.balls >= 30) {
			if (V.PC.ballsImplant) {
				linkArray.push(
					surgeryLink("提取凝胶", "ballShrinkage", () => {
						V.PC.balls -= 1;
						V.PC.ballsImplant -= 1;
						cashX(forceNeg(applyDiscount(7500)), "PCmedical");
					})
				);
				if (V.PC.ballsImplant > 2) {
					linkArray.push(
						surgeryLink("提取大量凝胶", "ballBigShrinkage", () => {
							V.PC.balls -= 3;
							V.PC.ballsImplant -= 3;
							cashX(forceNeg(applyDiscount(7500)), "PCmedical");
						})
					);
				}
			}
		} else if (V.PC.balls >= 14) {
			if (V.PC.ballsImplant) {
				linkArray.push(
					surgeryLink("再注入更多凝胶", "ballEnlargement", () => {
						V.PC.balls += 4;
						V.PC.ballsImplant += 4;
						cashX(forceNeg(applyDiscount(12000, true)), "PCmedical");
					}),
					surgeryLink("提取凝胶", "ballShrinkage", () => {
						V.PC.balls -= 1;
						V.PC.ballsImplant -= 1;
						cashX(forceNeg(applyDiscount(7500)), "PCmedical");
					})
				);
			} else {
				linkArray.push(surgeryLink("还是再来一轮生长激素", "ballEnlargementHorm", () => {
					V.PC.balls += 10;
					cashX(forceNeg(25000), "PCmedical");
				}));
			}
		} else if (V.PC.balls >= 9) {
			if (V.PC.ballsImplant) {
				linkArray.push(
					surgeryLink("增加更多凝胶", "ballEnlargement", () => {
						V.PC.balls += 3;
						V.PC.ballsImplant += 3;
						cashX(forceNeg(applyDiscount(12000, true)), "PCmedical");
					}),
					surgeryLink("提取凝胶", "ballShrinkage", () => {
						V.PC.balls -= 1;
						V.PC.ballsImplant -= 1;
						cashX(forceNeg(applyDiscount(7500)), "PCmedical");
					})
				);
			} else {
				linkArray.push(surgeryLink("再接受一轮生长激素", "ballEnlargementHorm", () => {
					V.PC.balls += 6;
					cashX(forceNeg(25000), "PCmedical");
				}));
			}
		} else if (V.PC.balls >= 5) {
			if (V.PC.ballsImplant) {
				linkArray.push(
					surgeryLink("增加更多凝胶", "ballEnlargement", () => {
						V.PC.balls += 2;
						V.PC.ballsImplant += 2;
						cashX(forceNeg(applyDiscount(12000, true)), "PCmedical");
					}),
					surgeryLink("提取凝胶", "ballShrinkage", () => {
						V.PC.balls -= 1;
						V.PC.ballsImplant -= 1;
						cashX(forceNeg(applyDiscount(7500)), "PCmedical");
					})
				);
			} else {
				linkArray.push(surgeryLink("再接受一轮生长激素", "ballEnlargementHorm", () => {
					V.PC.balls += 4;
					cashX(forceNeg(25000), "PCmedical");
				}));
			}
		} else {
			linkArray.push(
				surgeryLink("接受荷尔蒙治疗", "ballEnlargementHorm", () => {
					V.PC.balls += 2;
					cashX(forceNeg(25000), "PCmedical");
				}),
				surgeryLink("添加凝胶", "ballEnlargement", () => {
					V.PC.balls += 2;
					V.PC.ballsImplant += 2;
					cashX(forceNeg(applyDiscount(12000, true)), "PCmedical");
				})
			);
		}
		App.Events.addNode(el, r, "div");
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player get or reverse a vasectomy
	 */
	function vasectomy() {
		const el = new DocumentFragment();
		const linkArray = [];
		App.Events.addNode(el, [
			`"如果你主要担心的是不小心弄出个私生子，只需花 <span class="cash">${cashFormat(applyDiscount(500))}</span> 做个小手术剪一下，就能消除这些担忧！ 如果你决定怀念这种风险，恢复起来也同样简单。"`
		], "div");
		if (V.PC.vasectomy) {
			linkArray.push(surgeryLink("撤销输精管切除术", "vasectomy", () => {
				healthDamage(V.PC, 5);
				V.PC.vasectomy = 0;
				cashX(forceNeg(applyDiscount(500)), "PCmedical");
			}));
		} else {
			linkArray.push(surgeryLink("接受输精管切除术", "vasectomy", () => {
				healthDamage(V.PC, 5);
				V.PC.vasectomy = 1;
				cashX(forceNeg(applyDiscount(500)), "PCmedical");
			}));
		}
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player tighten or lose their scrotum
	 */
	function scrotum() {
		const el = new DocumentFragment();
		const linkArray = [];
		App.Events.addNode(el, [
			`"Now it'阴囊随着时间稍微下垂是相当常见的，而我'我不是说你的也这样什么的，但如果你觉得有必要去掉一点松弛的皮肤，它'也会收你<span class="cash">${cashFormat(applyDiscount(500))}</span>。”${HeU}思索片刻，“现在有一种把睾丸移到腹腔里的手术，可能会让一些人动心。我想这确实取决于你想如何呈现自己，但坦白说，鸡巴就该配着蛋。不过我又跑题了，如果它'是你想要的东西，就得花费 <span class="cash">${cashFormat(10000)}."</span>`
		], "div");
		if (V.PC.scrotum <= V.PC.balls) {
			linkArray.push(App.UI.DOM.disabledLink("获得阴囊缝合", ["你的阴囊并不松弛"]));
		} else {
			linkArray.push(surgeryLink("获得阴囊缝合", "scrotum", () => {
				V.PC.scrotum = V.PC.balls;
				cashX(forceNeg(applyDiscount(500)), "PCmedical");
			}));
		}
		if (V.PC.balls > 2) {
			linkArray.push(App.UI.DOM.disabledLink("将睾丸内化", ["它们太大，无法舒适地容纳"]));
		} else {
			linkArray.push(surgeryLink("将睾丸内化", "internalBalls", () => {
				healthDamage(V.PC, 20);
				V.PC.scrotum = 0;
				cashX(forceNeg(10000), "PCmedical");
			}));
		}
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player remove their balls
	 */
	function removeBalls() {
		const el = new DocumentFragment();
		const linkArray = [];
		if (V.pSurgery.state > 1) {
			App.Events.addNode(el, [
				`"当然，我们总可以直接把它们切掉 ${V.PC.scrotum > 0 ? `off` : `out`}. If that'这是你想最后一次爽一把的方式，它's gonna cost you <span class="cash">${cashFormat(8000)}."</span>`
			], "div");
		} else {
			App.Events.addNode(el, [
				`"如果你不再想要你的蛋蛋了，我们可以帮你摘掉它们，收费 <span class="cash">${cashFormat(8000)}，</span> 不加评判。`
			], "div");
		}
		linkArray.push(surgeryLink("移除睾丸", "removeBalls", () => {
			healthDamage(V.PC, 15);
			V.PC.scrotum = 0;
			V.PC.balls = 0;
			V.PC.vasectomy = 0;
			cashX(forceNeg(8000), "PCmedical");
		}));
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player remove their balls
	 */
	function relocate() {
		const el = new DocumentFragment();
		const linkArray = [];
		if (V.pSurgery.state > 1) {
			App.Events.addNode(el, [
				`"如果你怀念别人能看见的睾丸，我们可以缝一个阴囊，把它们放回该在的位置。 <span class="cash">${cashFormat(15000)}.</span> 是的，这要花更多钱，但你把它们塞进体内之前就该想到这一点。"`
			], "div");
		} else {
			App.Events.addNode(el, [
				`说实话，阴茎需要睾丸，否则会很奇怪。既然我们需要造一个新的睾丸，它会比第一次移动它们更贵一些。拆卸东西会花费<span class="cash">${cashFormat(15000)}."</span>`
			], "div");
		}
		linkArray.push(surgeryLink("把你的睾丸放回该在的位置", "scrotum", () => {
			healthDamage(V.PC, 20);
			V.PC.scrotum = V.PC.balls;
			cashX(forceNeg(15000), "PCmedical");
		}));
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player regenerate their balls
	 */
	function refreshBalls() {
		const el = new DocumentFragment();
		const r = [];
		r.push(`用一对新的替换你的睾丸？ <span class="cash">${cashFormat(50000)}</span> 这是我们睾丸的时价，所以大概就这么多？`);
		if (V.PC.balls > 4) {
			r.push(`${HeU}盯着你的袋子，"提前说明一下，它们会更小。"`);
		}
		App.Events.addNode(el, r, "div");
		el.append(App.UI.DOM.makeElement("div", surgeryLink("再生你的睾丸，解决你的生育能力问题", "replaceBalls", () => {
			V.PC.balls = 2;
			V.PC.ballType = "human";
			cashX(forceNeg(50000), "PCmedical");
		})));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player get new balls
	 */
	function addBalls() {
		const el = new DocumentFragment();
		const linkArray = [];
		if (V.pSurgery.state > 1) {
			App.Events.addNode(el, [
				`"想要一对睾丸吗？我们可以培育并为你移植，只需 <span class="cash">${cashFormat(50000)}.</span> ${V.PC.dick > 0 ? `它们会让你更完整。` : `你可以炫耀属于自己的一套卡车铃铛。`}"`
			], "div");
		} else {
			App.Events.addNode(el, [
				`“我们只需<span class="cash">${cashFormat(50000)}.</span>就能培育一对睾丸并移植到你身上。它们甚至能正常工作，${V.PC.dick > 0 ? `所以你知道，我会很期待看到你那根鸡巴在需要的时候硬起来。` : `所以我很想看看你和它们一起高潮时会发生什么。`}"`
			], "div");
		}
		linkArray.push(surgeryLink("获取一套睾丸", "newBalls", () => {
			healthDamage(V.PC, 20);
			V.PC.balls = 2;
			V.PC.ballType = "human";
			V.PC.scrotum = 2;
			cashX(forceNeg(50000), "PCmedical");
		}));
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player get new balls
	 */
	function prostate() {
		const el = new DocumentFragment();
		const linkArray = [];
		if (V.PC.prostate > 0) {
			App.Events.addNode(el, [
				`“如果你有前列腺问题，我们可以为<span class="cash">${cashFormat(20000)}把它摘除。</span> 我们主要专注于把它们放进去，但摘除也是同样的概念，所以何乐而不为？”`
			], "div");
			linkArray.push(surgeryLink("移除前列腺", "prostate", () => {
				healthDamage(V.PC, 20);
				V.PC.prostate = 0;
				V.PC.prostateImplant = 0;
				cashX(forceNeg(7000), "PCmedical");
			}));
		} else {
			App.Events.addNode(el, [
				`"${V.PC.dick > 0 ? `换个新前列腺会让你的精液量更足，你不觉得吗？` : `你有没有考虑过植入一个前列腺？ 如果你真想在高潮时喷出来，我是说真正地喷出来，这就是办法。`} <span class="cash">${cashFormat(20000)}'s</span> all it would take..."`
			], "div");
			linkArray.push(surgeryLink("获得前列腺", "prostate", () => {
				healthDamage(V.PC, 20);
				V.PC.prostate = 1;
				cashX(forceNeg(20000), "PCmedical");
			}));
		}
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Vagina grouping for genital surgery
	 */
	function vaginaGroup() {
		const el = new DocumentFragment();
		if (V.PC.vagina >= 0) {
			el.append(vagina());
			App.Events.addParagraph(el, [``]);
			if (V.PC.dick === 0) {
				el.append(clit());
				App.Events.addParagraph(el, [``]);
			}
			el.append(labia());
			App.Events.addParagraph(el, [``]);
			if (V.PC.bellyImplant >= 0 && (V.PC.cervixImplant === 0 || V.PC.cervixImplant === 2) && V.cervixImplants >= 1) {
				el.append(cervix());
				App.Events.addParagraph(el, [``]);
			}
			el.append(removeVagina());
		} else {
			el.append(addVagina());
		}
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player tighten their vagina and/or restore their hymen
	 */
	function vagina() {
		const el = new DocumentFragment();
		const r = [];
		const linkArray = [];
		if (V.PC.vagina >= 2 && V.PC.newVag === 0) {
			r.push(`"${V.PC.vagina > 2 ? `Looking a little loose down there; we can fix that for you. Get you nice and tight again.` : `开始有点经验了？ 不再像以前那么紧了？ We can fix that for you.`} 哦，还有，我们的阴道保证不会失去紧致，否则退款！全新阴道 <span class="cash">${cashFormat(15000)}</span>，或者只需 <span class="cash">${cashFormat(applyDiscount(4000))}</span> 就能做紧缩。" ${HeU} 点头接受了这个提议，${V.PC.preg < 1 ? "You can even get a hymen reconstruction if you want. Nobody will notice that your vagina has already been used, it will be a perfect work of craftsmanship" : "如果你没怀孕，可以考虑做处女膜修复，等子宫空出来的时候想想吧"}。这会多花费 <span class="cash">${cashFormat(applyDiscount(2000))}</span>。"`);
			if (getRumors("penetrative") > 0) {
				r.push(`${HeU}想了一会，补充道："保持处女膜完整的好处是${V.doctor.state > 0 ? "your" : "a renowned "}医生可以证明你的处女身份：这将有助于减少关于你的谣言。这将再花费你<span class="cash">${cashFormat(2000)},</span>，但这是值得的。"`);
			}
			linkArray.push(surgeryLink("获得更紧的阴道", "tightPussy", () => {
				healthDamage(V.PC, 25);
				V.PC.vagina = 1;
				V.PC.newVag = 1;
				cashX(forceNeg(15000), "PCmedical");
			}));
			linkArray.push(surgeryLink("只要把你的收紧", "tightPussy", () => {
				healthDamage(V.PC, 10);
				V.PC.vagina = 1;
				cashX(forceNeg(applyDiscount(4000)), "PCmedical");
			}));
			if (V.PC.preg <= 0) {
				linkArray.push(surgeryLink("获得紧致的处女阴道", "tightPussy", () => {
					healthDamage(V.PC, 25);
					V.PC.vagina = 0;
					V.PC.newVag = 1;
					V.PC.trueVirgin = 0;
					V.PC.counter.reHymen = V.PC.counter.reHymen ? V.PC.counter.reHymen + 1 : 1;
					if (getRumors("penetrative") > 0) {
						cashX(forceNeg(19000), "PCmedical");
					} else {
						cashX(forceNeg(17000), "PCmedical");
					}
				}));
			}
		} else if (V.PC.vagina > 0) {
			if (V.PC.preg <= 0) {
				r.push(`"看起来你已经失去了保修封条${V.PC.counter.reHymen ? " again" : ""}。我们仅需<span class="cash">${cashFormat(2000)}.</span>就可以为你重建处女膜。没有人会注意到你的阴道${V.PC.counter.vaginal/V.week > 10 ? "largely" : ""}被使用过${V.PC.counter.raped > 0 ? " and abused" : ""}，这将是一件完美的工艺作品。手术还将使你的导管变窄像"`);
				if (V.PC.physicalAge < 13 || V.PC.actualAge < 13) {
					r.push("像你这样的孩子本该拥有的。");
				} else if (V.PC.visualAge < 13) {
					r.push("你看起来本该拥有的那个孩子。");
				} else if (!V.PC.pubertyXX) {
					r.push(`一个像你这样尚未发育的 ${V.PC.genes === "XX" ? "girl" : "boy with vagina"} 应该拥有的。`);
				} else if (V.PC.genes === "XX") {
					r.push("就像你出生时那样。");
				} else {
					r.push("一个青春期前女孩的。");
				}
				if (getRumors("penetrative") > 0) {
					r.push(`${HeU}想了一会，补充道："保持处女膜完整的好处是${V.doctor.state > 0 ? "your" : "a renowned "}医生可以证明你的处女身份：这将有助于减少关于你的谣言。这将再花费你<span class="cash">${cashFormat(2000)}</span>，但这是值得的。"`);
				}
				linkArray.push(surgeryLink("修复你的处女膜", "reVirgin", () => {
					healthDamage(V.PC, 5);
					V.PC.vagina = 0;
					V.PC.trueVirgin = 0;
					V.PC.counter.reHymen = V.PC.counter.reHymen ? V.PC.counter.reHymen + 1 : 1;
					if (getRumors("penetrative") > 0) {
						cashX(forceNeg(4000), "PCmedical");
					} else {
						cashX(forceNeg(2000), "PCmedical");
					}
				}));
			} else {
				r.push(`"看起来你丢失了保修封条${V.PC.counter.reHymen ? " again" : ""}。如果你没有怀孕，我们可以只收 <span class="cash">${cashFormat(2000)} 就为你做处女膜重建。</span> 没人会注意到你的阴道已经 ${V.PC.counter.vaginal/V.week > 10 ? "largely" : ""} 被使用过${V.PC.counter.raped > 0 ? " and abused" : ""}，那会是件完美的工艺作品。手术还能让你的通道变窄，像`);
				if (V.PC.physicalAge < 13 || V.PC.actualAge < 13) {
					r.push("像你这样的孩子本该拥有的。");
				} else if (V.PC.visualAge < 13) {
					r.push("你看起来本该拥有的那个孩子。");
				} else if (!V.PC.pubertyXX) {
					r.push(`一个像你这样尚未发育的 ${V.PC.genes === "XX" ? "girl" : "boy with vagina"} 应该拥有的。`);
				} else if (V.PC.genes === "XX") {
					r.push("就像你出生时那样。");
				} else {
					r.push("一个青春期前女孩的。");
				}
				if (getRumors("penetrative") > 0) {
					r.push(`${HeU}想了一会，补充道："保持处女膜的完整优势在于，${V.doctor.state > 0 ? "your" : "a renowned "}医生可以证明你的处女身份：这有助于减少关于你的谣言。这会让你多花费<span class="cash">${cashFormat(2000)}</span>，但这是值得的。"`);
				}
				r.push(`${He}露出一副无奈的表情，对你说：“如果你有兴趣，等你不怀孕了再来。”`);
			}
		}

		App.Events.addNode(el, r, "div");
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player alter their clit and hood
	 */
	function clit() {
		const el = new DocumentFragment();
		const r = [];
		const linkArray = [];
		if (V.pSurgery.state > 1) {
			App.Events.addNode(el, [
				`"${V.PC.clit >= 3 ? `Looks like you'那里有点勃起了，哦等等，那's just your clit.` : `觉得自己的阴蒂有点太大了，有时甚至会让内裤鼓起？`} 我们可以花 <span class="cash">${cashFormat(5000)} 把它修剪短。</span> 我们还能只收 <span class="cash">${cashFormat(applyDiscount(500))} 就修复你阴蒂包皮上的任何问题。"</span> ${HeU} 很快补充道，"如果你有此意愿，还可以花 <span class="cash">${cashFormat(15000)}</span> 为你做好包皮复原。"`
			], "div");
		} else {
			App.Events.addNode(el, [
				`"${V.PC.clit >= 3 ? `That's some clit you have there. Bit penisish if you ask me.` : `有没有觉得自己的阴蒂有点不太淑女？`} We can trim it down for <span class="cash">${cashFormat(5000)}.</span> 我们也可以为你矫正阴蒂包皮方面的任何问题，只需 <span class="cash">${cashFormat(applyDiscount(500))}."</span> ${HeU} quickly adds on, "还有 <span class="cash">${cashFormat(15000)}</span> 如果你想要的话，也可以为你做包皮复原。"`
			], "div");
		}
		r.push(`你有 <span class="intro question">`);
		if (V.PC.clit > 4) {
			r.push(`a massive`);
		} else if (V.PC.clit > 3) {
			r.push(`a penis-like`);
		} else if (V.PC.clit > 2) {
			r.push(`非常大`);
		} else if (V.PC.clit > 1) {
			r.push(`a huge`);
		} else if (V.PC.clit > 0) {
			r.push(`a large`);
		} else {
			r.push(`a average`);
		}
		r.push(`clit</span> with`);
		if (V.PC.foreskin === 0) {
			r.push(`<span class="intro question">a circumcised hood.</span>`);
		} else if (V.PC.foreskin !== V.PC.clit || V.PC.clit >= 4) {
			r.push(`<span class="intro question">an ill-fitting hood.</span>`);
		} else {
			r.push(`<span class="intro question">a normal hood.</span>`);
		}
		if (V.PC.clit > 0) {
			linkArray.push(surgeryLink(`进行阴蒂缩小`, "clitDown", () => {
				healthDamage(V.PC, 15);
				V.PC.clit -= 1;
				cashX(forceNeg(5000), "PCmedical");
			}));
		} else {
			linkArray.push(App.UI.DOM.disabledLink("进行阴蒂缩小", ["你的阴蒂已经不能再缩小了"]));
		}
		if (V.PC.foreskin > 0) {
			if (V.PC.foreskin !== V.PC.clit) {
				linkArray.push(surgeryLink(`重新调整阴蒂包皮`, "clitHood", () => {
					healthDamage(V.PC, 5);
					V.PC.foreskin = V.PC.clit;
					cashX(forceNeg(applyDiscount(500)), "PCmedical");
				}));
			} else {
				linkArray.push(App.UI.DOM.disabledLink("重新调整阴蒂包皮", ["你的阴蒂包皮与阴蒂的贴合已经达到最佳状态"]));
			}
			linkArray.push(surgeryLink(`做包皮环切手术`, "clitHood", () => {
				healthDamage(V.PC, 5);
				V.PC.foreskin = 0;
				cashX(forceNeg(applyDiscount(500)), "PCmedical");
			}));
		} else {
			linkArray.push(surgeryLink(`恢复你的阴蒂包皮`, "clitHood", () => {
				healthDamage(V.PC, 10);
				V.PC.foreskin = V.PC.clit;
				cashX(forceNeg(15000), "PCmedical");
			}));
		}
		App.Events.addNode(el, r, "div");
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player alter their labia
	 */
	function labia() {
		const el = new DocumentFragment();
		const r = [];
		const linkArray = [];
		App.Events.addNode(el, [
			`"觉得你的阴唇有点太大，不太舒服？ 还是说它对你那些性癖来说太小了？ Adjustments cost a mere <span class="cash">${cashFormat(applyDiscount(1000))}."</span> ${HeU} clarifies, "那里血流量可不小，可不是简单切一刀就能走人的，你知道吧？"`
		], "div");
		r.push(`Yours are <span class="intro question">`);
		if (V.PC.labia === 0) {
			r.push(`small and cute.</span>`);
		} else if (V.PC.labia === 1) {
			r.push(`big and puffy.</span>`);
		} else if (V.PC.labia === 2) {
			r.push(`pretty huge.</span>`);
		} else {
			r.push(`huge and drooping.</span>`);
		}
		if (V.PC.labia === 0) {
			linkArray.push(App.UI.DOM.disabledLink("缩小阴唇", ["你的阴唇已经不能再缩小了"]));
		} else {
			linkArray.push(surgeryLink(`缩小阴唇`, "labia", () => {
				healthDamage(V.PC, 10);
				V.PC.labia -= 1;
				cashX(forceNeg(applyDiscount(1000)), "PCmedical");
			}));
		}
		if (V.PC.labia > 2) {
			linkArray.push(App.UI.DOM.disabledLink("增大阴唇", ["你的阴唇已经不能再放大了"]));
		} else {
			linkArray.push(surgeryLink(`增大阴唇`, "labia", () => {
				healthDamage(V.PC, 15);
				V.PC.labia += 1;
				cashX(forceNeg(applyDiscount(1000)), "PCmedical");
			}));
		}
		App.Events.addNode(el, r, "div");
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player implant the cervix micro pump filter
	 */
	function cervix() {
		const el = new DocumentFragment();
		const linkArray = [];
		if (V.PC.cervixImplant === 2) {
			App.Events.addNode(el, [
				`"所以你的屁股一被灌满肚子就会变大，现在你还想让我们把那台泵也接到你的小穴上。" ${HeU}难以置信地盯着你， "Okay. It will cost you <span class="cash">${cashFormat(30000)}</span> 因为到了这个地步，我觉得你只是在试探我们愿意做到什么程度。"`
			], "div");
			linkArray.push(surgeryLink(`安装次级宫颈植入物`, "cervix", () => {
				healthDamage(V.PC, 30);
				V.PC.cervixImplant = 3;
				cashX(forceNeg(30000), "PCmedical");
			}));
		} else {
			App.Events.addNode(el, [
				`"一种用于生成并输送填充物的泵，在你被干的时候让你的肚子鼓起来。" ${HeU} stares at you incredulously, "好吧，如果你能提供给我们，我想我们可以把它装进去，收点费用 <span class="cash">${cashFormat(15000)},</span> but really, let's not make this a habit. There is a lot of liability involved with these bizarre requests."`
			], "div");
			linkArray.push(surgeryLink(`安装宫颈植入物`, "cervix", () => {
				healthDamage(V.PC, 30);
				V.PC.cervixImplant = 1;
				cashX(forceNeg(15000), "PCmedical");
			}));
		}
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player remove their vagina
	 */
	function removeVagina() {
		const el = new DocumentFragment();
		const r = [];
		const linkArray = [];
		if (V.pSurgery.state > 1) {
			App.Events.addNode(el, [
				`"We could extract your pussy for <span class="cash">${cashFormat(20000)}，</span> 但我不知道你为什么想这么做。我知道我非常喜欢我的。`
			], "div");
		} else {
			App.Events.addNode(el, [
				`"如果你不再想要你的小穴了，那就得花 <span class="cash">${cashFormat(20000)}</span> to remove it." ${HeU} 滑动手指向下 ${hisU}裙摆，"我绝不会放弃我的。永远都不会。"`
			], "div");
		}
		if (V.PC.preg > 3) {
			if (V.PC.mpreg > 0) {
				r.push(`"啊，但你怀孕了，我们不能这么做。宝宝怎么从你身上出来呢？"`);
			} else {
				r.push(`"Ah, but we can't do that with you being pregnant. How would the baby come out of you?" 你花了一点时间纠正${himU}， "从屁股出来。真的吗？"`);
				linkArray.push(surgeryLink("移除阴道", "vaginaGone", () => {
					healthDamage(V.PC, 30);
					V.PC.vagina = 0;
					V.PC.labia = 0;
					V.PC.clit = 0;
					V.PC.preferredHole = 0;
					cashX(forceNeg(20000), "PCmedical");
				}));
			}
		} else if (V.PC.preg > 0 && V.PC.mpreg === 0) {
			linkArray.push(App.UI.DOM.disabledLink("移除阴道", ["这是一个占位符，原因将在几周后变得显而易见"]));
			// requires no hole pregnancy support
		} else {
			linkArray.push(surgeryLink("移除阴道", "vaginaGone", () => {
				healthDamage(V.PC, 30);
				V.PC.vagina = 0;
				V.PC.labia = 0;
				V.PC.clit = 0;
				V.PC.preferredHole = 0;
				cashX(forceNeg(20000), "PCmedical");
			}));
		}
		App.Events.addNode(el, r, "div");
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player get a vagina
	 */
	function addVagina() {
		const el = new DocumentFragment();
		const linkArray = [];
		if (V.pSurgery.state > 1) {
			App.Events.addNode(el, [
				`"加入女孩们的俱乐部并得到一个阴道只会花费你 <span class="cash">${cashFormat(80000)}。</span> 一个绝对的便宜货！" ${HeU} 对你眨了眨眼，"当然，当然，它'不附带你需要的所有其他部件，所以如果你想做得妥当，请查看我们的变性选项。`
			], "div");
		} else {
			App.Events.addNode(el, [
				`"让我告诉你，拥有一个阴道是一件非常美妙的事。而且因为你的阴道是手工打造的，你就不必担心失去处女膜，可以尽情享受被填充的感觉，"${heU}想到这个便扭动起来， "一直。" 呃，对！<span class="cash">${cashFormat(80000)}</span>只需这些就能安装一个。当然，现在你也可以一步到位，不过那属于我们的变性选项范畴。"`
			], "div");
		}
		linkArray.push(surgeryLink("获得阴道", "newVagina", () => {
			healthDamage(V.PC, 40);
			V.PC.vagina = 1;
			cashX(forceNeg(80000), "PCmedical");
		}));
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Anal grouping for genital surgery
	 */
	function anusGroup() {
		const el = new DocumentFragment();
		el.append(anus());
		App.Events.addParagraph(el, [``]);
		if (V.PC.bellyImplant >= 0 && (V.PC.cervixImplant === 0 || V.PC.cervixImplant === 1) && V.cervixImplants >= 1) {
			el.append(rectum());
		}
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player fix their anus
	 */
	function anus() {
		const el = new DocumentFragment();
		const linkArray = [];
		if (V.pSurgery.state > 1) {
			App.Events.addNode(el, [
				`"现在我知道有些人可能会对肛交过于热衷，最后导致肛门爆裂，所以我们确保你的气球结能够完全收紧。只有<span class="cash">${cashFormat(applyDiscount(4000))}</span>让没有人能够知道你的倾向！一个被拉伸的洞通常会带来一个更加丑陋的肛门，但我们可以将其缩小到更精致的尺寸，对于 <span class="cash">${cashFormat(applyDiscount(700))}.</span>"`
			], "div");
		} else {
			App.Events.addNode(el, [
				`"有些人真的很喜欢肛交，结果做得太多，但我们很容易重新收紧。"cash">\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\n${cashFormat(applyDiscount(4000))},</span> 是的，是的！而且更棒的是，我们只需支付 <span class="cash">${cashFormat(applyDiscount(700))}!</span> 只要上面别出什么惊喜就好，拜托。"`
			], "div");
		}
		if (V.PC.anus <= 1) {
			linkArray.push(App.UI.DOM.disabledLink("收紧肛门", ["幸好你的肛门没有被撑松"]));
		} else {
			linkArray.push(surgeryLink("收紧肛门", "analCleanup", () => {
				healthDamage(V.PC, 10);
				V.PC.anus = 1;
				cashX(forceNeg(applyDiscount(4000)), "PCmedical");
			}));
		}
		if (V.PC.analArea - V.PC.anus <= 0) {
			linkArray.push(App.UI.DOM.disabledLink("缩小你的肛门环", ["你的那件与你的肛门正好契合"]));
		} else {
			linkArray.push(surgeryLink("缩小你的肛门环", "analCleanup", () => {
				healthDamage(V.PC, 5);
				V.PC.analArea = V.PC.anus;
				cashX(forceNeg(applyDiscount(700)), "PCmedical");
			}));
		}
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player implant the cervix micro pump filter in their rectum
	 */
	function rectum() {
		const el = new DocumentFragment();
		const linkArray = [];
		if (V.PC.cervixImplant === 2) {
			App.Events.addNode(el, [
				`"所以每当你承受一次精液，你的肚子就会变大，你还想让我们把那台泵也接到你的直肠上。" ${HeU} 惊讶地看着你，"你确实明白你再也吃不了正常食物了，对吧？好吧，如果那就是你想要的，<span class="cash">${cashFormat(30000)}</span>，因为到了这个地步，我觉得你只是在试探我们愿意做到什么程度。"`
			], "div");
			linkArray.push(surgeryLink(`安装次级直肠植入物`, "rectum", () => {
				healthDamage(V.PC, 30);
				V.PC.cervixImplant = 3;
				cashX(forceNeg(30000), "PCmedical");
			}));
		} else {
			App.Events.addNode(el, [
				`"一个泵，用于在你被肛交时生成并输送填充物以鼓起你的肚子。" ${HeU} 惊讶地看着你，"那样不会让你无法，你知道的，完全消化食物吗？但如果你不介意的话，我想我们可以把它塞进去<span class=\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\""cash">${cashFormat(15000)},</span> but really, let's not make this a habit. There is a lot of liability involved with these bizarre requests."`
			], "div");
			linkArray.push(surgeryLink(`安装直肠植入物`, "rectum", () => {
				healthDamage(V.PC, 30);
				V.PC.cervixImplant = 2;
				cashX(forceNeg(15000), "PCmedical");
			}));
		}
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Ovary grouping for genital surgery
	 */
	function ovaryGroup() {
		const el = new DocumentFragment();
		if (V.PC.mpreg === 1 || V.PC.ovaries > 0) {
			if (V.PC.ovaryAge >= 47 && V.PC.physicalAge < 70) {
				el.append(regenerateOvaries());
			} else if (V.PC.preg === -2) {
				el.append(restoreFertility());
			} else if (V.PC.preg < -2 || V.PC.eggType !== "human") {
				el.append(refreshOvaries());
			}
		} else if (V.PC.vagina >= 0) {
			el.append(addOvaries());
		}
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player undo menopause
	 */
	function regenerateOvaries() {
		const el = new DocumentFragment();
		const r = [];
		r.push(`"现在我们只能在你的身体承受不住之前做这么多次，但如果你 ${V.PC.physicalAge > 50 ? "absolutely must have a child with your, um, vintage," : "排完所有卵子后仍感到不满足,"} 然后我们可以为你做点什么。为了 <span class="cash">${cashFormat(50000)}，</span> 我们可以克隆稍年轻一些的卵巢，替换你已衰竭的卵巢。它们能让你再多排卵几年，之后也会枯竭，但如果你迫切想要孩子，这可能是你最后的选择。"`);
		App.Events.addNode(el, r, "div");
		el.append(App.UI.DOM.makeElement("div", surgeryLink("再生你的卵巢，再骗过更年期多撑几年", "ovulationRestart", () => {
			healthDamage(V.PC, 20);
			V.PC.ovaryAge = 45;
			V.PC.preg = 0;
			V.PC.ovaImplant = 0;
			V.PC.wombImplant = "none";
			if (V.menstruation === 1) {
				V.PC.fertPeak = 1;
			}
			cashX(forceNeg(50000), "PCmedical");
		})));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player undo basic sterilization
	 */
	function restoreFertility() {
		const el = new DocumentFragment();
		const r = [];
		r.push(`"至于原因我不便过问，但我们可以恢复你的生育能力，只需 <span class="cash">${cashFormat(50000)},</span> 用于 <span class="cash">${cashFormat(500)}.</span> 孩子并不是我的菜，但作为一个女人，我能理解被夺走这种能力的挫败感。"`);
		App.Events.addNode(el, r, "div");
		el.append(App.UI.DOM.makeElement("div", surgeryLink("解决你的生育问题", "replaceOvaries", () => {
			healthDamage(V.PC, 10);
			V.PC.preg = 0;
			if (V.menstruation === 1) {
				V.PC.fertPeak = 1;
			}
			cashX(forceNeg(applyDiscount(500)), "PCmedical");
		})));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player regenerate their ovaries
	 */
	function refreshOvaries() {
		const el = new DocumentFragment();
		const r = [];
		r.push(`"用新的一对替换你的卵巢？<span class="cash">${cashFormat(50000)}</span> 是我们通常的收费，这样可以吗？"`);
		if (V.PC.preg > 3) {
			r.push(`${HeU} eyes your belly, "不过怀孕这件事。最好还是不要在那里做手术。你可以等，对吧？我是说，你已经有了${V.PC.preg === -3 || V.PC.eggType === "sterile" ? ` child.` : `, uh, a child?`}"`);
			App.Events.addNode(el, r, "div");
		} else {
			App.Events.addNode(el, r, "div");
			el.append(App.UI.DOM.makeElement("div", surgeryLink("再生你的卵巢，解决你的生育问题", "replaceOvaries", () => {
				healthDamage(V.PC, 20);
				V.PC.preg = V.PC.preg === -3 ? 0 : V.PC.preg;
				V.PC.eggType = "human";
				V.PC.ovaImplant = 0;
				V.PC.wombImplant = "none";
				if (V.menstruation === 1) {
					V.PC.fertPeak = 1;
				}
				cashX(forceNeg(50000), "PCmedical");
			})));
		}
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player get ovaries. Requires a vagina.
	 */
	function addOvaries() {
		const el = new DocumentFragment();
		const linkArray = [];
		App.Events.addNode(el, [
			`"我们可以为您提供一对卵巢和一个子宫，与那阴户搭配如何？仅需 <span class="cash">${cashFormat(50000)}!"</span>`
		], "div");
		linkArray.push(surgeryLink("获得一对卵巢", "replaceOvaries", () => {
			healthDamage(V.PC, 20);
			V.PC.ovaries = 1;
			V.PC.preg = 0;
			V.PC.eggType = "human";
			if (V.menstruation === 1) {
				V.PC.fertPeak = 1;
			}
			cashX(forceNeg(50000), "PCmedical");
		}));
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 * Appends a div to `el` that lets the player change their sex
	 */
	function sexType() {
		const el = new DocumentFragment();
		const r = [];
		const linkArray = [];
		App.Events.addNode(el, [
			`"Now, if what you are looking for is sex reassignment surgery, that's going to be more complicated. Personally I think you are fine the way you are, but if you insist on paying me, I won't say no to it. We'll need to take a DNA sample to clone the required organs, and that will take some time to complete, so tell me early if this is what you really want. I've had a few patients seeking a working set of both sexes, so if that gets you off, it is an option. As for prices, <span class="cash">${cashFormat(70000)}</span> 用于性别转换，<span class="cash" >${cashFormat(150000)}</span>成为功能齐全的双性人，哦还有 <span class="red">胸部除非你进行全身重塑否则不会包括在内。</span> 你得另外预约一次才行。哦，对了，我想你可能需要重新安排一次预约。<span class="cash">${cashFormat(40000)}</span> 对于切除一种性器官来说收费公道，前提是你两种都有。这是一项极其侵入性的手术，我们将几乎彻底地重塑你的身体，让你从内到外都彻底改变。我向你保证，我们的技术精湛无比，没有人会察觉你不是天生就拥有这样的身体！哦，还有，由于手术范围极其广泛，如果你怀孕了，我们是不会进行这项手术的；请务必在到达前彻底清理干净，包括子宫和阴道，确保没有任何残留物。"`
		], "div");
		if (V.PC.preg > 0) {
			r.push(`${HeU} pokes your belly. "你怀孕了。我怎么跟你说的？"`);
		} else {
			if (V.PC.dick !== 0 && V.PC.vagina !== -1) {
				r.push(`你有 <span class="intro question">male and female reproductive organs</span> and a <span class="intro question">`);
				if (V.PC.title > 0) {
					r.push(`masculine`);
				} else {
					r.push(`feminine`);
				}
				r.push(`build.</span> "我们会为你储存一些精子，以防你决定失去你的男性身份，并将其运送到你的摩天大楼。你决定用它来对付谁……这由你来决定！"`);
				linkArray.push(
					surgeryLink("移除你的男性部分", "herm2female", () => {
						healthDamage(V.PC, 60);
						V.PC.ballsImplant = 0;
						V.PC.balls = 0;
						V.PC.ballType = "human";
						V.PC.scrotum = 0;
						V.PC.dick = 0;
						V.PC.foreskin = 0;
						V.PC.prostate = 0;
						V.PC.prostateImplant = 0;
						V.PC.counter.storedCum += 10;
						cashX(forceNeg(40000), "PCmedical");
					})
				);
				if (V.PC.ovaries > 0) {
					linkArray.push(
						surgeryLink("移除你的女性部分", "herm2male", () => {
							healthDamage(V.PC, 60);
							V.PC.vagina = -1;
							V.PC.vaginaLube = 0;
							V.PC.preferredHole = 0;
							V.PC.labia = 0;
							V.PC.ovaries = 0;
							V.PC.ovaImplant = 0;
							V.PC.wombImplant = "none";
							V.PC.eggType = "human";
							V.PC.preg = 0;
							WombFlush(V.PC);
							cashX(forceNeg(40000), "PCmedical");
						}),
					);
				}
				if (V.PC.title > 0) {
					linkArray.push(surgeryLink("彻底移除你的男性部分", "herm2truefemale", () => {
						healthDamage(V.PC, 80);
						V.PC.ballsImplant = 0;
						V.PC.balls = 0;
						V.PC.ballType = "human";
						V.PC.scrotum = 0;
						V.PC.dick = 0;
						V.PC.foreskin = 0;
						V.PC.prostate = 0;
						V.PC.prostateImplant = 0;
						V.PC.counter.storedCum += 10;
						V.PC.title = 0;
						generatePlayerPronouns(V.PC);
						cashX(forceNeg(40000), "PCmedical");
					}));
				} else if (V.PC.mpreg === 0) {
					linkArray.push(surgeryLink("彻底移除你的女性部分", "herm2truemale", () => {
						healthDamage(V.PC, 80);
						V.PC.vagina = -1;
						V.PC.vaginaLube = 0;
						V.PC.preferredHole = 0;
						V.PC.labia = 0;
						V.PC.ovaries = 0;
						V.PC.ovaImplant = 0;
						V.PC.wombImplant = "none";
						V.PC.eggType = "human";
						V.PC.preg = 0;
						WombFlush(V.PC);
						V.PC.boobs = 100;
						V.PC.boobsImplant = 0;
						V.PC.boobsImplantType = "none";
						V.PC.lactation = 0;
						V.PC.title = 1;
						generatePlayerPronouns(V.PC);
						cashX(forceNeg(40000), "PCmedical");
					}));
				}
			} else if (V.PC.dick !== 0) {
				r.push(`你有 <span class="intro question">male genitalia</span> and a <span class="intro question">`);
				if (V.PC.title > 0) {
					r.push(`masculine`);
				} else {
					r.push(`feminine`);
				}
				r.push(`build.</span> "我们会为你储存一些精子，以防你决定失去你的男性身份，并将其运送到你的摩天大楼。你决定用它来对付谁……这由你来决定！"`);
				linkArray.push(
					surgeryLink("将你的男性器官替换为女性器官", "male2female", () => {
						healthDamage(V.PC, 80);
						V.PC.ballsImplant = 0;
						V.PC.balls = 0;
						V.PC.ballType = "human";
						V.PC.scrotum = 0;
						V.PC.dick = 0;
						V.PC.prostate = 0;
						V.PC.prostateImplant = 0;
						V.PC.counter.storedCum += 10;
						V.PC.vagina = 0;
						V.PC.clit = 0;
						V.PC.foreskin = 1;
						V.PC.vaginaLube = 0;
						V.PC.ovaries = V.PC.mpreg === 0 ? 1 : 0;
						V.PC.eggType = V.PC.mpreg === 0 ? "human" : V.PC.eggType;
						cashX(forceNeg(70000), "PCmedical");
					}),
					surgeryLink("添加女性生殖道", "male2herm", () => {
						healthDamage(V.PC, 60);
						V.PC.vagina = 1;
						V.PC.vaginaLube = 1;
						V.PC.ovaries = V.PC.mpreg === 0 ? 1 : 0;
						V.PC.preg = 0;
						V.PC.eggType = V.PC.mpreg === 0 ? "human" : V.PC.eggType;
						WombFlush(V.PC);
						cashX(forceNeg(150000), "PCmedical");
					}),
				);
				if (V.PC.title > 0) {
					linkArray.push(
						surgeryLink("成为女性", "male2truefemale", () => {
							healthDamage(V.PC, 80);
							V.PC.ballsImplant = 0;
							V.PC.balls = 0;
							V.PC.ballType = "human";
							V.PC.scrotum = 0;
							V.PC.dick = 0;
							V.PC.prostate = 0;
							V.PC.prostateImplant = 0;
							V.PC.counter.storedCum += 10;
							V.PC.vagina = 0;
							V.PC.vaginaLube = 0;
							V.PC.clit = 0;
							V.PC.foreskin = 1;
							V.PC.preg = 0;
							V.PC.title = 0;
							V.PC.ovaries = V.PC.mpreg === 0 ? 1 : 0;
							V.PC.eggType = V.PC.mpreg === 0 ? "human" : V.PC.eggType;
							generatePlayerPronouns(V.PC);
							cashX(forceNeg(70000), "PCmedical");
						}),
						surgeryLink("成为双性女孩", "male2hermfemale", () => {
							healthDamage(V.PC, 80);
							V.PC.vagina = 0;
							V.PC.vaginaLube = 0;
							V.PC.ovaries = V.PC.mpreg === 0 ? 1 : 0;
							V.PC.eggType = V.PC.mpreg === 0 ? "human" : V.PC.eggType;
							V.PC.preg = 0;
							WombFlush(V.PC);
							V.PC.title = 0;
							generatePlayerPronouns(V.PC);
							cashX(forceNeg(150000), "PCmedical");
						}),
					);
				}
			} else {
				r.push(`你有 <span class="intro question">female genitalia</span> and a <span class="intro question">`);
				if (V.PC.title > 0) {
					r.push(`masculine`);
				} else {
					r.push(`feminine`);
				}
				r.push(`build.</span>`);
				linkArray.push(
					surgeryLink("将你的女性器官替换为男性器官", "female2male", () => {
						healthDamage(V.PC, 80);
						V.PC.ballsImplant = 0;
						V.PC.balls = 3;
						V.PC.scrotum = 3;
						V.PC.dick = 4;
						V.PC.foreskin = 4;
						V.PC.prostate = 1;
						V.PC.vagina = -1;
						V.PC.vaginaLube = 0;
						V.PC.preferredHole = 0;
						V.PC.labia = 0;
						V.PC.ovaries = 0;
						V.PC.eggType = V.PC.mpreg === 0 ? "human" : V.PC.eggType;
						cashX(forceNeg(70000), "PCmedical");
					}),
					surgeryLink("添加男性生殖系统", "female2herm", () => {
						healthDamage(V.PC, 60);
						V.PC.ballsImplant = 0;
						V.PC.balls = 3;
						V.PC.scrotum = 3;
						V.PC.dick = 4;
						V.PC.foreskin = 4;
						V.PC.prostate = 1;
						cashX(forceNeg(150000), "PCmedical");
					}),
				);
				if (V.PC.title === 0) {
					linkArray.push(
						surgeryLink("成为男人", "female2truemale", () => {
							healthDamage(V.PC, 80);
							V.PC.ballsImplant = 0;
							V.PC.balls = 3;
							V.PC.scrotum = 3;
							V.PC.dick = 4;
							V.PC.foreskin = 4;
							V.PC.prostate = 1;
							V.PC.vagina = -1;
							V.PC.vaginaLube = 0;
							V.PC.labia = 0;
							V.PC.preferredHole = 0;
							V.PC.ovaries = 0;
							V.PC.ovaImplant = V.PC.mpreg === 0 ? 0 : V.PC.ovaImplant;
							V.PC.wombImplant = V.PC.mpreg === 0 ? "none" : V.PC.wombImplant;
							V.PC.eggType = V.PC.mpreg === 0 ? "human" : V.PC.eggType;
							V.PC.preg = 0;
							WombFlush(V.PC);
							V.PC.title = 1;
							generatePlayerPronouns(V.PC);
							V.PC.boobs = 100;
							V.PC.boobsImplant = 0;
							V.PC.boobsImplantType = "none";
							V.PC.lactation = 0;
							cashX(forceNeg(70000), "PCmedical");
						}),
						surgeryLink("成为双性男孩", "female2hermmale", () => {
							healthDamage(V.PC, 80);
							V.PC.balls = 3;
							V.PC.scrotum = 3;
							V.PC.dick = 4;
							V.PC.foreskin = 4;
							V.PC.prostate = 1;
							V.PC.title = 1;
							generatePlayerPronouns(V.PC);
							V.PC.boobs = 100;
							V.PC.boobsImplant = 0;
							V.PC.boobsImplantType = "none";
							V.PC.lactation = 0;
							cashX(forceNeg(150000), "PCmedical");
						}),
					);
				}
			}
		}
		App.Events.addNode(el, r, "div");
		el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		return el;
	}

	/**
	 *
	 * @param {string} title
	 * @param {FC.Medicine.Surgery.Type} type
	 * @param {function():void} func
	 * @returns {HTMLAnchorElement}
	 */
	function surgeryLink(title, type, func) {
		return App.UI.DOM.link(
			title,
			() => {
				func();
				showDegradation(type);
			}
		);
	}

	/**
	 * Appends a DocumentFragment to `el` that shows the result of the player's surgery
	 * @param {FC.Medicine.Surgery.Type} type the type of surgery that was performed
	 */
	function showDegradation(type) {
		V.nextButton = "Continue";
		V.nextLink = "Manage Personal Affairs";
		App.Utils.scheduleSidebarRefresh();
		jQuery(el).empty().append(App.UI.PCSurgeryDegradation(type));
	}
};
