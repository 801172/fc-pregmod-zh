// cSpell:ignore Twinner, oooh

App.Events.rePregInventorFCTV = class rePregInventorFCTV extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.pregInventor === 2,
			() => V.pregInventions === 1,
			() => V.FCTV.receiver > 0
		];
	}

	actorPrerequisites() {
		return [
			[
				s => s.ID === V.pregInventorID,
				s => s.bellyPreg >= 1000000, // even bigger than before
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.fuckdoll === 0,
				s => s.devotion > 50,
				s => s.porn.prestige >= 1 || s.prestige >= 1
			],
		];
	}

	execute(node) {
		const [slave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself, girl
		} = getPronouns(slave);
		const legs = hasBothLegs(slave) ? `legs` : `leg`;
		App.Events.drawEventArt(node, slave);
		V.pregInventor = 3;
		let r = [];

		r.push(
			`你的奴隶终于迎来了这一刻，`,
			App.UI.DOM.combineNodes(App.UI.DOM.slaveDescriptionDialog(slave), `,`),
			`出现在以奴隶繁殖为主题的谈话节目《畜牧与米莉》上`
		);
		if (slave.porn.prestige > 2 || slave.prestige > 2) {
			r.push(`虽然${he}已经享誉世界，但你仍可通过在商业广告位上追加一点投资，或微调FCTV算法，来提高${his}在节目中留下深刻印象的机会。`);
		} else if ((slave.porn.prestige > 1 || slave.prestige > 2) && V.PC.skill.hacking >= 100) {
			r.push(`虽然${he}已经相当有名，但通过在商业广告位上追加一点投资，或微调FCTV算法，你仍然可以提高${his}在节目中留下深刻印象的机会。`);
		} else {
			r.push(`而 ${he} has`);
			if (slave.porn.prestige > 1) {
				r.push(`在奴隶色情片中成功赢得了一定的追随者，`);
			} else {
				r.push(`已经小有名气，`);
			}
			r.push(`只要在商业时段上稍微多投一点资，你就能大幅提高${his}在节目中留下深刻印象的机会${(V.PC.skill.hacking >= 100) ? ` or a tweaking of FCTV algorithms` : ``}.`);
		}
		App.Events.addParagraph(node, r);

		const responses = [];
		if (V.PC.skill.hacking >= 100) {
			responses.push(new App.Events.Result(`操纵FCTV算法`, manipulate));
		}
		responses.push(new App.Events.Result(`花费${cashFormat(10000)}资助额外广告`, advertising));
		responses.push(new App.Events.Result(`Trust in your slave`, trust));

		App.Events.addResponses(node, responses);

		function manipulate() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你`);
			if (V.PC.skill.hacking < 70) {
				r.push(`贿赂一名员工去`);
			}
			r.push(`调整 FCTV 的随机搜索算法。当你的超母体正在就 ${his} 的发明接受采访时，使用随机化频道功能浏览 FCTV 的用户将更有可能被引导至该节目。到采访当天，你确信许多用户会观看，因为你的奴隶正在推销你对世界未来的愿景。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`办完这些，你安顿下来观看。`);
			App.Events.addParagraph(frag, r);
			r = [];

			frag.append(interview());

			r.push(`你关掉FCTV屏幕，满意于你的奴隶刚刚出色地完成了一项工作。在接下来的几周里，${slave.slaveName}在《与米莉一起畜牧》节目中的亮相显然对公众舆论产生了<span class="reputation inc">显著的积极影响</span>。`);
			if (slave.prestige <= 2) {
				slave.prestige = 2;
				slave.prestigeDesc = "$He是著名的超孕性爱配件与玩具发明家。";
			}
			repX(10000, "event");
			V.pregInventions = 2;
			for (const arc of V.arcologies) {
				if (!FutureSocieties.advance('FSRepopulationFocus', 10, arc)) { FutureSocieties.advance('FSRestart', -20, arc); }
			}
			addTrinket(`一张剪下的杂志封面，上面是您著名的超繁育母发明家 ${slave.slaveName}，以及 ${his} 数不胜数的玩具`);
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function advertising() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你资助了一项激进的广告活动，以你奴隶的挑逗姿势为特色，她被拍摄得赤裸、扭曲、充满诱惑，甚至在一些极端的姿势中，她的身体被摆弄至极限，仿佛随时都会被撕裂。你还在“与米莉的畜牧”上销售一场“改变人生的采访”，这场采访承诺揭示关于她身体、灵魂与未来命运的惊人真相。到${his}采访的那天，全球网络上的用户论坛都在疯狂讨论你的奴隶，以及${he}可能会揭示的那些令人震惊的细节。甚至是一些通常对繁殖奴隶的想法不感兴趣的社交人口统计群体，也似乎被这种充满羞辱与支配张力的内容所吸引，你确信许多用户会观看你的奴隶，以了解你对世界未来愿景的推销——而这次，她将被彻底驯服，成为你意志的象征。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`此事办妥后，你坐下来观看采访。`);
			App.Events.addParagraph(frag, r);
			r = [];

			frag.append(interview());

			r.push(`你关掉FCTV屏幕，满意于你的奴隶刚刚出色地完成了一项工作。在接下来的几周里，${slave.slaveName}在《与米莉一起畜牧》节目中的亮相显然对公众舆论产生了<span class="reputation inc">显著的积极影响</span>。`);
			if (slave.prestige < 2) {
				slave.prestige = 2;
				slave.prestigeDesc = "$He是著名的超孕性爱配件与玩具发明家。";
			}
			repX(10000, "event");
			V.pregInventions = 2;
			for (const arc of V.arcologies) {
				if (!FutureSocieties.advance('FSRepopulationFocus', 10, arc)) { FutureSocieties.advance('FSRestart', -20, arc); }
			}
			addTrinket(`一张剪下的杂志封面，上面是您著名的超繁育母发明家 ${slave.slaveName}，以及 ${his} 数不胜数的玩具`);

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function trust() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`这是一场赌博，但你决定相信你奴隶的魅力以及 ${he} 已经积累的名声，在采访中推销你对世界未来的愿景。`);
			if (slave.porn.prestige > 2) {
				r.push(`${He} 极受欢迎，所以你的计策很有可能成功。`);
			} else if (slave.porn.prestige > 1) {
				r.push(`${He}相当受欢迎，所以你的计策有相当大的成功机会。`);
			} else {
				r.push(`${He}只在当地色情作品中真正出名，但你还是决定赌一把${his}影响大众的能力。`);
			}
			r.push(`无论如何，当${he}向世人推销你对世界未来的愿景时，你的直接参与能帮到${him}的程度终究有限；而${he}已经展现出的天生聪慧，很可能足以让${him}凭${his}自身取得原本不可能实现的成果。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`当那一天到来时，你安顿下来观看采访。`);
			App.Events.addParagraph(frag, r);
			r = [];

			frag.append(interview());

			if (slave.porn.prestige >= 3 && random(1, 100) > 50) {
				r.push(`你关掉FCTV屏幕，满意于你的奴隶刚刚完成了一件非常出色的工作。在接下来的几周里，事情变得很清楚：${slave.slaveName}在《与米莉一起的饲养》中的亮相产生了<span class="reputation inc">改变世界</span>的影响。`);
				if (slave.prestige < 3) {
					slave.prestige = 3;
					slave.prestigeDesc = "$He 是一位世界知名的超孕性爱配件与玩具发明家。";
				}
				repX(25000, "event");
				V.pregInventions = 3;
				for (const arc of V.arcologies) {
					if (!FutureSocieties.advance('FSRepopulationFocus', 30, arc)) { FutureSocieties.advance('FSRestart', -60, arc); }
				}
				addTrinket(`一张剪下的杂志封面，上面是举世闻名的超级母巢发明家${slave.slaveName}，以及${his}的无数玩具`);
			} else if (slave.porn.prestige >= 3 && random(1, 100) > 30) {
				r.push(`你关掉FCTV屏幕，满意于你的奴隶刚刚出色地完成了一项工作。在接下来的几周里，${slave.slaveName}在《与米莉一起畜牧》节目中的亮相显然对公众舆论产生了<span class="reputation inc">显著的积极影响</span>。`);
				if (slave.prestige < 2) {
					slave.prestige = 2;
					slave.prestigeDesc = "$He是著名的超孕性爱配件与玩具发明家。";
				}
				repX(10000, "event");
				V.pregInventions = 2;
				for (const arc of V.arcologies) {
					if (!FutureSocieties.advance('FSRepopulationFocus', 10, arc)) { FutureSocieties.advance('FSRestart', -20, arc); }
				}
				addTrinket(`一张剪下的杂志封面，上面是您著名的超繁育母发明家 ${slave.slaveName}，以及 ${his} 数不胜数的玩具`);
			} else if (slave.porn.prestige >= 3 && random(1, 100) > 15) {
				r.push(`你关掉FCTV屏幕，对奴隶的表现感到满意。在接下来的几周里，事情变得很清楚：${slave.slaveName}在《米莉的饲养》中的亮相对公众舆论产生了<span class="reputation inc">显著影响</span>，尽管仅限于地方层面。`);
				if (slave.prestige < 1) {
					slave.prestige = 1;
					slave.prestigeDesc = "$He 是当地颇受尊敬的超孕性爱配件与玩具发明家。";
				}
				repX(2500, "event");
				for (const arc of V.arcologies) {
					if (!FutureSocieties.advance('FSRepopulationFocus', 5, arc)) { FutureSocieties.advance('FSRestart', -10, arc); }
				}
			} else if (slave.porn.prestige >= 3) {
				r.push(`你关掉FCTV屏幕，对奴隶表现平平感到失望。在接下来的几周里，可以清楚看出，<span class="reputation inc">那点微不足道的影响</span>是${he}造成的，而且仅限于局部范围。`);
				repX(500, "event");
				for (const arc of V.arcologies) {
					if (!FutureSocieties.advance('FSRepopulationFocus', 5, arc)) { FutureSocieties.advance('FSRestart', -10, arc); }
				}
			} else if (slave.porn.prestige >= 2 && random(1, 100) > 75) {
				r.push(`你关掉FCTV屏幕，满意于你的奴隶刚刚完成了一件非常出色的工作。在接下来的几周里，事情变得很清楚：${slave.slaveName}在《与米莉一起的饲养》中的亮相产生了<span class="reputation inc">改变世界</span>的影响。`);
				if (slave.prestige < 3) {
					slave.prestige = 3;
					slave.prestigeDesc = "$He 是一位世界知名的超孕性爱配件与玩具发明家。";
				}
				repX(25000, "event");
				V.pregInventions = 3;
				for (const arc of V.arcologies) {
					if (!FutureSocieties.advance('FSRepopulationFocus', 30, arc)) { FutureSocieties.advance('FSRestart', -60, arc); }
				}
				addTrinket(`一张剪下的杂志封面，上面是举世闻名的超级母巢发明家${slave.slaveName}，以及${his}的无数玩具`);
			} else if (slave.porn.prestige >= 2 && random(1, 100) > 50) {
				r.push(`你关掉FCTV屏幕，满意于你的奴隶刚刚出色地完成了一项工作。在接下来的几周里，${slave.slaveName}在《与米莉一起畜牧》节目中的亮相显然对公众舆论产生了<span class="reputation inc">显著的积极影响</span>。`);
				if (slave.prestige < 2) {
					slave.prestige = 2;
					slave.prestigeDesc = "$He是著名的超孕性爱配件与玩具发明家。";
				}
				repX(10000, "event");
				V.pregInventions = 2;
				for (const arc of V.arcologies) {
					if (!FutureSocieties.advance('FSRepopulationFocus', 10, arc)) { FutureSocieties.advance('FSRestart', -20, arc); }
				}
				addTrinket(`一张剪下的杂志封面，上面是您著名的超繁育母发明家 ${slave.slaveName}，以及 ${his} 数不胜数的玩具`);
			} else if (slave.porn.prestige >= 2 && random(1, 100) > 30) {
				r.push(`你关掉FCTV屏幕，对奴隶的表现感到满意。在接下来的几周里，事情变得很清楚：${slave.slaveName}在《米莉的饲养》中的亮相对公众舆论产生了<span class="reputation inc">显著影响</span>，尽管仅限于地方层面。`);
				if (slave.prestige < 1) {
					slave.prestige = 1;
					slave.prestigeDesc = "$He 是当地颇受尊敬的超孕性爱配件与玩具发明家。";
				}
				repX(2500, "event");
				for (const arc of V.arcologies) {
					if (!FutureSocieties.advance('FSRepopulationFocus', 5, arc)) { FutureSocieties.advance('FSRestart', -10, arc); }
				}
			} else if (slave.porn.prestige >= 2) {
				r.push(`你关掉FCTV屏幕，对奴隶表现平平感到失望。在接下来的几周里，可以清楚看出，<span class="reputation inc">那点微不足道的影响</span>是${he}造成的，而且仅限于局部范围。`);
				repX(500, "event");
				for (const arc of V.arcologies) {
					if (!FutureSocieties.advance('FSRepopulationFocus', 5, arc)) { FutureSocieties.advance('FSRestart', -10, arc); }
				}
			} else if (random(1, 100) > 90) {
				r.push(`你关掉FCTV屏幕，满意于你的奴隶刚刚完成了一件非常出色的工作。在接下来的几周里，事情变得很清楚：${slave.slaveName}在《与米莉一起的饲养》中的亮相产生了<span class="reputation inc">改变世界</span>的影响。`);
				if (slave.prestige < 3) {
					slave.prestige = 3;
					slave.prestigeDesc = "$He 是一位世界知名的超孕性爱配件与玩具发明家。";
				}
				repX(25000, "event");
				V.pregInventions = 3;
				for (const arc of V.arcologies) {
					if (!FutureSocieties.advance('FSRepopulationFocus', 30, arc)) { FutureSocieties.advance('FSRestart', -60, arc); }
				}
				addTrinket(`一张剪下的杂志封面，上面是举世闻名的超级母巢发明家${slave.slaveName}，以及${his}的无数玩具`);
			} else if (random(1, 100) > 70) {
				r.push(`你关掉FCTV屏幕，满意于你的奴隶刚刚出色地完成了一项工作。在接下来的几周里，${slave.slaveName}在《与米莉一起畜牧》节目中的亮相显然对公众舆论产生了<span class="reputation inc">显著的积极影响</span>。`);
				if (slave.prestige < 2) {
					slave.prestige = 2;
					slave.prestigeDesc = "$He是著名的超孕性爱配件与玩具发明家。";
				}
				repX(10000, "event");
				V.pregInventions = 2;
				for (const arc of V.arcologies) {
					if (!FutureSocieties.advance('FSRepopulationFocus', 10, arc)) { FutureSocieties.advance('FSRestart', -20, arc); }
				}
				addTrinket(`一张剪下的杂志封面，上面是您著名的超繁育母发明家 ${slave.slaveName}，以及 ${his} 数不胜数的玩具`);
			} else if (random(1, 100) > 50) {
				r.push(`你关掉FCTV屏幕，对奴隶的表现感到满意。在接下来的几周里，事情变得很清楚：${slave.slaveName}在《米莉的饲养》中的亮相对公众舆论产生了<span class="reputation inc">显著影响</span>，尽管仅限于地方层面。`);
				if (slave.prestige < 1) {
					slave.prestige = 1;
					slave.prestigeDesc = "$He 是当地颇受尊敬的超孕性爱配件与玩具发明家。";
				}
				repX(2500, "event");
				for (const arc of V.arcologies) {
					if (!FutureSocieties.advance('FSRepopulationFocus', 5, arc)) { FutureSocieties.advance('FSRestart', -10, arc); }
				}
			} else {
				r.push(`你关掉FCTV屏幕，对奴隶表现平平感到失望。在接下来的几周里，可以清楚看出，<span class="reputation inc">那点微不足道的影响</span>是${he}造成的，而且仅限于局部范围。`);
				repX(500, "event");
				for (const arc of V.arcologies) {
					if (!FutureSocieties.advance('FSRepopulationFocus', 5, arc)) { FutureSocieties.advance('FSRestart', -10, arc); }
				}
			}

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function interview() {
			const el = document.createElement("p");
			const {title: Master, say: say} = getEnunciation(slave);
			const {hisU, heU} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");
			r.push(`采访开始于一档特别节目的中途，节目名为《畜牧》。节目的主持人正在介绍奴隶繁殖界的重要人物。当你打开节目时，Millie似乎刚刚完成另一场采访。`);
			App.Events.addParagraph(el, r);
			r = [];
			r.push(`“各位，请为著名的新晋色情明星‘双生珍妮’献上最后一轮掌声！”她说道。“谁能想到，一个十八岁的奴隶竟然怀着自己十八岁的克隆姐妹？真是个奇妙的世界——再次感谢你带来这场精彩的访谈！《与米莉谈繁育》的下一位嘉宾是一位聪明的‘育母’级繁育奴隶，也是来自‘${V.arcologies[0].name}’的${continental(V.continent)}生态建筑中${num(slave.counter.birthsTotal)}个孩子的母亲。请大家热烈欢迎${SlaveFullName(slave)}！”`);
			App.Events.addParagraph(el, r);
			r = [];
			r.push(`观众第一眼看到你的奴隶，是一个巨大的${slave.skin}圆球正从布景后方一个看起来过于狭窄的假门中向前挤出。《与米莉谈繁育》是一档关于繁育者、也为繁育者而设的节目，主持人米莉见过无数体型和模样各异的怀孕奴隶。尽管如此，当你的奴隶从舞台右侧进入，进入，再进入时，她还是明显吃了一惊，忍不住多看了几眼；${his}严重变形的肚子走在${him}前面，仿佛永远延伸不到头。${He}一直在长大，你也一直在扩大${his}仆从随行的规模，以确保${his}行动不受阻碍。于是，在${his}之前，可以看到一整排蒙面仆从扑向你那超载的婴儿工厂`);
			if (slave.boobs >= 20000) {
				r.push(`令人难以忍受的巨大、令人目眩神迷的乳房`);
			} else if (slave.boobs >= 3000) {
				r.push(`enormous breasts`);
			} else if ((slave.boobsImplant / slave.boobs) >= .60) {
				r.push(`implant-inflated tits`);
			} else {
				r.push(`upper body`);
			}
			r.push(`and`);
			if (slave.face > 80) {
				r.push(`gorgeous face`);
			} else if (slave.face > 40) {
				r.push(`cute face`);
			} else if (slave.face > 1) {
				r.push(`unassuming face`);
			} else {
				r.push(`homely face`);
			}
			r.push(`come into view.`);
			App.Events.addParagraph(el, r);
			r = [];
			r.push(`Your slave smiles,`);
			if (hasBothArms(slave)) {
				r.push(`一只手揉着 ${his} 肚子的侧面，另一只手向观众挥手。`);
			} else if (hasAnyArms(slave)) {
				r.push(`交替揉着${his}的腹部侧面，并向观众挥手。`);
			} else {
				r.push(`把一只手臂残肢顶在${his}的肚侧，同时朝演播室观众挥动另一只。`);
			}
			r.push(`在${he}进入并占据采访沙发旁${his}的位置之后——向前翻滚趴到${his}的肚子上，好让${he}能在相对舒适地斜倚着的同时，与${his}采访者平视交谈——更多仆役走上舞台，抬着${he}研发的专用孕妇秋千和保湿池的便携版本。`);
			App.Events.addParagraph(el, r);
			r = [];
			r.push(`"哇！" 米莉说，"你就快生了吧，是不是？"`);
			App.Events.addParagraph(el, r);
			r = [];
			if (!canHear(slave) || !canSee(slave)) {
				r.push(`一名受过专门训练的奴隶从${slave.slaveName}的仆役随从中迅速将米莉的话转达给${him}，${canSee(slave) ? `sign` : `contact`} language.`);
			}
			if (canTalk(slave)) {
				r.push(
					Spoken(slave, `"Mmm,"`),
					`your slave ${say}s,`
				);
			} else {
				r.push(`Your slave nods,`);
			}
			if (hasAnyLegs(slave)) {
				r.push(`将${his}的${legs}交叉放在${his}腹部最后方的隆起上，`);
			} else {
				r.push(`让 ${his} 的腿部残肢晃动着抵在 ${his} 肚子最后方的隆起上，`);
			}
			if (canTalk(slave)) {
				r.push(Spoken(slave, `"而且我一天比一天更快要生了。"`));
			} else if (hasAnyArms(slave)) {
				r.push(`朝${his}的肚子示意，以强调主人话语的真实性。`);
			} else {
				r.push(`挥动着${his}残肢，拍向${his}的腹部，以强调主持人所言属实。`);
			}
			App.Events.addParagraph(el, r);
			r = [];
			r.push(`“我得承认，${slave.slaveName}，”米莉说，“你可能是我见过怀孕最重的繁育者。”她指了指你的奴隶那饱满的身体，说：“——可以吗？”`);
			App.Events.addParagraph(el, r);
			r = [];
			if (canTalk(slave)) {
				r.push(
					Spoken(slave, `"Please do,"`),
					`your slave ${say}s.`
				);
			} else if (hasAnyArms(slave)) {
				r.push(`你的奴隶拍了拍${his}肚子，然后咧嘴笑着邀请主持人来摸。`);
			} else {
				r.push(`Your slave nods.`);
			}
			r.push(He);
			if (hasAnyArms(slave)) {
				if (slave.boobs >= 20000) {
					r.push(`揉搓着 ${his} 巨大的乳房，充满饥渴的期待。`);
				} else if (slave.boobs >= 3000) {
					r.push(`揉着 ${his} 巨大的乳房，充满渴望地期待着。`);
				} else if ((slave.boobsImplant / slave.boobs) >= .60) {
					r.push(`怀着饥饿的期待，摩擦着${his}丰满植入的乳房两侧。`);
				} else {
					if (slave.nipples !== "fuckable") {
						r.push(`tweaks`);
					} else {
						r.push(`fingers`);
					}
					r.push(`${his} 的乳头透过 ${his} 精致的奴隶长裙的薄纱，一边注视着主人，一边露出充满饥饿期待的表情。`);
				}
			} else {
				if (slave.boobs >= 20000) {
					r.push(`将${his}的残臂推进${his}巨大乳房的两侧，${he}能触及的地方，${his}脸上露出饥饿的期待表情。`);
				} else if (slave.boobs >= 3000) {
					r.push(`将${his}的臂桩推入到${his}巨大的胸部两侧，${his}的脸上露出饥渴的期待神情。`);
				} else if ((slave.boobsImplant / slave.boobs) >= .60) {
					r.push(`将${his}的臂桩推入${his}丰满的植入乳房两侧，${his}的脸上露出饥渴的期待表情。`);
				} else {
					r.push(`揉着${his}的臂 stubs，透过${his}漂亮的奴隶长裙摩擦着${his}的乳头，${his}的脸上露出饥渴的期待表情。`);
				}
			}
			App.Events.addParagraph(el, r);
			r = [];
			r.push(`米莉赞赏地把一只手放在你奴隶覆着丝绸的侧腹上。可怜的${girl}肚子里塞满了孩子，${his}的胎群沿着${his}整个隆起的腹部显露出轮廓，米莉的手正搭在其中一个孩子凸起的形状上。镜头拉近，那孩子的形状清晰可辨，顶着你奴隶的皮肤，迎向主人的触碰。它翻了个身，让她能用手掌托住它的背。你的奴隶绷紧了${his}`);
			if (hasAnyLegs(slave)) {
				r.push(legs);
			} else {
				r.push(`back`);
			}
			r.push(`and parts ${his}`);
			if (slave.lips > 95) {
				r.push(`swollen mouth pussy,`);
			} else if (slave.lips > 70) {
				r.push(`swollen lips,`);
			} else if (slave.lips > 20) {
				r.push(`lips,`);
			} else {
				r.push(`thin lips,`);
			}
			r.push(`没有发出声音。你对${him}足够了解，明白脱口秀主持人漫不经心的触碰带来的快感与疼痛交织，使${him}经历了${his}的“秘密小高潮”之一，你品味着${him}扭动身子而${he}努力不露声色的模样。`);
			App.Events.addParagraph(el, r);
			r = [];
			r.push(`"那么，${slave.slaveName}，"米莉说道，目光没有从那奴隶极其丰饶的身形上移开，"为什么不跟我们讲讲你的发明呢？"`);
			App.Events.addParagraph(el, r);
			r = [];
			r.push(`你的奴隶咬住${his}嘴唇，意味深长地看了脱口秀主持人一眼。`);
			if (canTalk(slave)) {
				r.push(Spoken(slave, `不如由我给你来个“亲身体验”的示范如何？`));
				r.push(`${he} asks.`);
			} else if (hasAnyArms(slave)) {
				r.push(`${He}比划着说${he}更想给她来一场"亲自动手的示范"。`);
			} else {
				r.push(`${his}的一名仆役以占有性的姿态将${hisU}的身体推入繁殖者巨大的腹部，然后转头看向米莉。“我的`);
				if (getPronouns(slave).noun === "girl") {
					r.push(`mistress`);
				} else {
					r.push(`master`);
				}
				r.push(`“我倒想反过来给你做个‘亲身’示范，”${heU}说道。`);
			}
			App.Events.addParagraph(el, r);
			r = [];
			r.push(`主持人挑了挑眉毛，然后点点头。“好吧，”她说，“我们先从你那个池子开始怎么样？”随后她脱掉外层衣物，只穿着不太够遮掩的胸罩和内裤，展现她那出了名的重度怀孕身材。在你的奴隶被安置进池中之后，她走向那个充满疗效凝胶的池子。米莉把脚趾伸进那物质里，咯咯笑了。“哎呀，麻麻的！”`);
			App.Events.addParagraph(el, r);
			r = [];
			if (canTalk(slave)) {
				r.push(
					Spoken(slave, `"等你感觉到它贴在肚子上就知道了，"`),
					`your slave ${say}s.`,
					Spoken(slave, `"It feels`),
					App.UI.DOM.makeElement("span", Spoken(slave, `soooo`), "note"),
					Spoken(slave, `good."`),
				);
			} else if (hasAnyArms(slave)) {
				r.push(`${He} 打手语表示，主人也应该整个人进入池中，感受一下她肿胀身体的其他部位是什么感觉。`);
			} else {
				r.push(`这名奴隶的低贱仆人请主人也进去，感受一下她其余肿胀身体的滋味。`);
			}
			App.Events.addParagraph(el, r);
			r = [];
			r.push(`米莉滑入水池，镜头迅速拉近，她沿着池边缓缓挪动，身体被紧紧压在你那名奴隶那肥硕滚烫的肚皮上，肌肤摩擦出黏腻的湿滑感。当她终于挪到那名繁殖者那看似退化、干瘪如枯尸般的躯干核心旁边时，一支装在吊臂上的麦克风缓缓降下，让观众能清晰听到他们继续接受采访，而那繁殖者枯槁的躯体正不断蠕动，仿佛在羞辱般地挤压着她的身体。`);
			App.Events.addParagraph(el, r);
			r = [];
			r.push(`“这感觉太棒了，”米莉说。“我最近感觉有点分身乏术，但我能感觉到肚子里的紧张感都在消散。”`);
			App.Events.addParagraph(el, r);
			r = [];
			if (canTalk(slave)) {
				r.push(
					Spoken(slave, `"这个池子是为了让奴隶无论膨胀到多大都能护理身体而设计的，"`),
					`your slave ${say}s.`,
					Spoken(slave, `"— Are you alright?"`),
					`${he}问道，${his}脸上装出一副关切的神情。`
				);
			} else if (hasAnyArms(slave)) {
				r.push(`用离米莉最远的那只手，另一只手则明显地藏在黏液下，你的奴隶打着手势表示，这个池子是为了让奴隶无论长到多大都能照料自己的身体。随后，${He} 又打手势询问主人的安康，${his} 脸上带着一副假惺惺的关切表情。`);
			} else {
				r.push(`你奴隶的代言助手解释说，这个水池的设计是为了让奴隶和女人们，无论身体膨胀得多么巨大，都能好好地照顾自己的身体。与此同时，你的奴隶在水池中缓缓地旋转着，直到${he}被紧紧地贴在主人的身上，几乎贴得令人难以忍受。助手关切地询问主人是否感到舒适，而${hisU}的脸上则浮现出一副假惺惺、充满嘲弄的关切表情。`);
			}
			App.Events.addParagraph(el, r);
			r = [];
			r.push(`“啊！嗯，是的——没错！我感觉很好，”米莉说。她满脸通红，扭动着身体，你只能隐约看出你的奴隶在池中粘液的扭曲效果下做着某种挑逗性的恶作剧。“所以——哦哦，是的……${slave.slaveName}，你是怎么，嗯，想到这个池子的主意的？”`);
			App.Events.addParagraph(el, r);
			r = [];
			if (canTalk(slave)) {
				r.push(
					Spoken(slave, `"我总想着怎么让自己保持漂亮，为了——哦！——我的 ${Master}，"`),
					`你的奴隶 ${say} 突然扭动起来 ${himself}。米莉已经瘫进池子里，正恶意地咧嘴笑着，显然是在报复。`,
					Spoken(slave, `“这简直太棒了——呃——我是说——最棒的——哦`),
					App.UI.DOM.makeElement("span", Spoken(slave, `fuck, keep`), "note"),
					Spoken(slave, ` ——我是说，这是我能想到的做那件事的最好办法。”`)
				);
			} else if (hasAnyArms(slave)) {
				r.push(`你的奴隶打手语表示，这是${he}能想到的让${himself}为你保持漂亮的最好办法，考虑到${his}的尺寸，随后开始呻吟，因为咧嘴笑着的Millie似乎已经开始实施她的报复。`);
			} else {
				r.push(`你奴隶的发言人解释说，考虑到${his}的尺寸，这是育母能想到的、让${himself}为你保持漂亮的最佳方法。那名怀满婴儿的繁育者在${his}助手描述到一半时开始呻吟，而咧嘴笑着的米莉似乎趁机开始实施她的报复。`);
			}
			r.push(`米莉侧过身，把一只手臂蜿蜒伸入`);
			if (slave.boobs >= 20000) {
				r.push(`你奴隶那惊人巨大的、涂满黏液的乳沟，上下揉弄着，让她那深不可测的巨量肉体晃动起来，同时她轻咬并对着那个扭动的生育机器耳语，声音刚好大到被麦克风收录。`);
			} else if (slave.boobs >= 3000) {
				r.push(`你的奴隶丰满的、沾满黏液的乳房，淫秽地虐待着一侧乳房，同时她咬着并低声在扭动的婴儿机器耳边呢喃，声音刚好能让麦克风录到。`);
			} else if ((slave.boobsImplant / slave.boobs) >= .60) {
				r.push(`你的奴隶丰满的、植入了假体的乳房，上下起伏着，让她们紧密堆积的乳房来回摆动，同时她咬着并低声在婴儿机器的耳边呢喃，声音刚好能让麦克风捕捉到。`);
			} else {
				r.push(`你的奴隶丰满的胸部不断上下摩擦着${his}个挺翘的乳头，同时她用手指勾弄着婴儿机器人耳朵的边缘，另一侧的耳廓则被她咬得鲜血淋漓，她一边用牙齿撕扯着耳廓，一边将带着血腥味的低语送入麦克风，声音足够大，让麦克风清晰地录下她那充满兽性的呢喃。`);
			}
			App.Events.addParagraph(el, r);
			r = [];
			r.push(
				`“这可真了不起，”米莉低声说。“我不知道你怎么想，${slave.slaveName}，但我想我代表今天所有观看的人说一句，现在似乎正是`,
				App.UI.DOM.makeElement("span", `really good time`, "note"),
				`试试你的另一项发明。"`
			);
			App.Events.addParagraph(el, r);
			r = [];
			r.push(`她们俩都离开池子，清澈滑腻的凝胶滴落到“与米莉一起饲养”布景的木地板上。如果不彻底冲洗，你奴隶那涂满黏液的肚子会滴上一个多小时甚至更久，而${he}似乎知道这一点，因为${he}示意阻止${his}助手们在把${him}绑进${his}空中体操孕妇秋千之前擦掉${him}。因此，当两个明显气喘吁吁的孕妇被绑进机器并升高了几`);
			if (V.showInches === 2) {
				r.push(`feet`);
			} else {
				r.push(`meters`);
			}
			r.push(`在如今可见的演播室观众上方，你的奴隶不断滴下一股黏稠物，落在他们仰起的头上。`);
			App.Events.addParagraph(el, r);
			r = [];
			r.push(`“哎呀！”米莉说。“看来我们本该为这期节目提醒观众注意潮湿区域。那么，${slave.slaveName}，我们为什么不展示一下你这台高级孕妇秋千的全部功能呢？”`);
			App.Events.addParagraph(el, r);
			r = [];
			if (canTalk(slave)) {
				r.push(Spoken(slave, `"Yes, please,"`));
				r.push(`你的奴隶 ${say}s。${He} 明显已经兴奋起来，准备就绪。`);
			} else if (hasAnyArms(slave)) {
				r.push(`${He}做手势，表示出强烈的兴趣。`);
			} else {
				r.push(`那个失声、无肢的奴隶只能含糊地呻吟作为回应，但很明显${he}早已迫不及待。`);
			}
			App.Events.addParagraph(el, r);
			r = [];
			r.push(`两人随后在半空中靠近彼此，沉浸于热烈的爱抚和亲吻，随后转为机械辅助的磨镜。你那超级母体的深不可测的肚子侧垂着、向下坠着，疯狂地晃动，仅仅`);
			if (V.showInches === 2) {
				r.push(`inches`);
			} else {
				r.push(`centimeters`);
			}
			r.push(`在演播室观众的头顶上方。一位特别大胆的观众伸出手，放在奴隶的肚子上，感受它在手中弹动，当${he}被插入时，很快其他观众也伸出手去触摸那巨大的器官。秋千缓缓地将这对情侣来回摆动，覆盖整个观众席的长度，形成一个圆圈，每当秋千摆动时，一浪又一浪的渴望之手伸上来，抚摸着你的繁殖者颤抖的腹部，当${he}被节目里呻吟的主持人插入时。当米莉和你的奴隶最终在相互的高潮中痉挛时，摄像机聚焦在米莉的脸上，近距离拍摄。她似乎筋疲力尽，但还是为此露出了微笑。`);
			seX(slave, "vaginal", "public");
			App.Events.addParagraph(el, r);
			r = [];
			r.push(
				`"That was`,
				App.UI.DOM.makeElement("span", Spoken(slave, `fantastic.`), "note"),
				`我会记住这次经历很久，我相信我们现场和家里的观众也会！在我们切入广告休息之前，您还有什么最后想说的吗？"`
			);
			App.Events.addParagraph(el, r);
			r = [];
			r.push(`镜头转动，聚焦到你的奴隶身上，${he}晃了晃${himself}，显然是在重新聚拢${his}的神智。`);
			App.Events.addParagraph(el, r);
			r = [];
			if (FutureSocieties.isActive('FSRepopulationFocus')) {
				if (canTalk(slave)) {
					r.push(`“我的${Master}，${(SlaveStatsChecker.checkForLisp(slave)) ? lispReplace(PlayerName()) : PlayerName()}，怀揣着一个美好未来的愿景：在自由城市社会里，像我这样身怀六甲、腹部隆起、乳汁饱满的孕母不再是例外，而是常态。我们都希望这里的每个人都能支持我们，所以我们把免费泳池和秋千的凭证藏在了每个人的座位下——大家看！如果你们今天看到的一切正如我们希望的那样让你们喜欢，我的${Master}和我都希望你们很快就能用自己奴隶们肿胀、黏腻、充满汁液的身体来填满这些发明。我们希望你们的奴隶们跪着、爬着、被鞭打着，把肿胀的肚子和湿漉漉的阴户塞进这些装置里，让它们被彻底填满、被彻底榨干。而且我们希望，有一天，所有在家观看的人也会有同样的感受，也会渴望看到自己的奴隶被折磨、被羞辱、被填充，像牲口一样被塞进这些冰冷的机器里！”`);
				} else {
					r.push(`由于你的奴隶无法说话，${he}向节目的视频团队发出信号，开始播放一段预先录制的视频，你在视频中详细解释你对未来的愿景，即在世界各地的自由城市中，将遍布着专门被培育出来的、阴茎和阴道极度肿胀、肥硕的繁殖奴隶。你张开双臂，露出狂热的笑容，声音低沉而充满诱惑地宣布，观众们座位下方已经藏好了免费的游泳池和秋千的代金券，只要他们愿意，就可以去尽情享受那些被特制的、润滑剂浸泡过的、散发出诱人香气的池水和摇晃的秋千。`);
				}
			} else {
				if (canTalk(slave)) {
					r.push(Spoken(slave, `“我的${Master}，${(SlaveStatsChecker.checkForLisp(slave)) ? lispReplace(PlayerName()) : PlayerName()}，怀有一个美好未来的愿景：像我这样怀满幼崽、腹部隆起如同一座山丘的育母，都能与我们的主人和客户尽情地、毫无保留地享受性爱。我们俩都希望在座的每个人都会支持我们，因此我们在每个人的座位下藏了免费泳池和秋千的凭证——大家看！如果你们喜欢今天所见的一切，正如我们所希望的那样，我的${Master}和我都希望你们很快就能用自己那些被鞭打、被羞辱、被彻底驯服的奴隶鼓胀、充血、布满淤痕的身体，去填充这些发明。我们希望你们的皮肉在这些泳池和秋千中被撕裂、被浸泡，被彻底榨干。而且我们希望，有一天，在家观看的每个人也能用我们的新玩具——那些被我们鞭打、被我们灌满精液、被我们塞满幼崽的奴隶——享受超孕性爱，用她们那肿胀、流血、不断分泌乳液的子宫，尽情地、毫无保留地接受你们的插入和虐待！”`));
				} else {
					r.push(`由于你的奴隶无法说话，${he} 向表演的视频团队发出信号，开始播放一段预先录制的视频，视频中你解释了你对未来的愿景，在这个未来中，专门培育的肿胀繁殖奴隶不仅仅是一种性趣新奇物，而是本身就值得被反复侵犯、折磨和玩弄的。你张开双臂，语气充满支配与淫欲，宣布观众座椅下隐藏了免费泳池和秋千的代金券。`);
				}
			}
			r.push(`镜头拉远，摇摄出观众惊叹并争相追捧他们发现贴在椅底的代金券的美妙画面。最后，画面淡出为黑。`);

			App.Events.addParagraph(el, r);
			return el;
		}
	}
};
