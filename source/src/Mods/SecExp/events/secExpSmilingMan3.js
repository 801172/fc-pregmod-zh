App.Events.secExpSmilingMan3 = class secExpSmilingMan3 extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.secExpEnabled > 0,
		];
	}

	execute(node) {
		V.fcnn.push("...有时高科技问题自有低科技解法。现在交回...");
		V.nextButton = " ";
		let r = [];
		const smileSlave = GenerateNewSlave(V.seeDicks !== 100 ? "XX" : "XY", {
			minAge: 16, maxAge: 18, ageOverridesPedoMode: 1, disableDisability: 1, race: "asian", nationality: "Japanese"
		});

		smileSlave.faceShape = V.seeDicks !== 100 ? "cute" : "androgynous";
		smileSlave.boobs = V.seeDicks !== 100 ? 450 : 250;
		smileSlave.natural.boobs = 450;
		if (V.seeDicks !== 100) {
			smileSlave.vagina = 0;
			smileSlave.ovaries = 1;
		}
		smileSlave.boobShape = "perky";
		smileSlave.nipples = "cute";
		smileSlave.origin = "$He曾是一名犯罪主谋，在完成$his的总体计划后不久被捕。";
		smileSlave.career = "a student from a private school";
		smileSlave.intelligence = 100;
		smileSlave.intelligenceImplant = 30;
		smileSlave.slaveSurname = "Yamadera";
		smileSlave.birthSurname = "Yamadera";
		smileSlave.origSkin = "pale";
		applyGeneticColor(smileSlave);
		smileSlave.devotion = 5 * V.SecExp.smilingMan.relationship;
		smileSlave.trust = 5 * V.SecExp.smilingMan.relationship;
		smileSlave.face = random(10, 60);
		setHealth(smileSlave, 70, 0, 0, 0, 0);
		smileSlave.teeth = "normal";
		smileSlave.areolae = 0;
		smileSlave.anus = 0;
		smileSlave.butt = 3;
		smileSlave.lips = 15;
		smileSlave.behavioralFlaw = "odd";
		smileSlave.skill.vaginal = 0;
		smileSlave.skill.penetrative = 0;
		smileSlave.skill.oral = 0;
		smileSlave.skill.anal = 0;
		smileSlave.skill.whoring = 0;
		smileSlave.skill.entertainment = 0;
		smileSlave.birthWeek = random(0, 50);
		smileSlave.voice = 2;
		smileSlave.weight = -20;
		smileSlave.muscles = 0;
		smileSlave.shoulders = -1;
		smileSlave.hips = 0;
		smileSlave.clit = 0;
		smileSlave.labia = 0;
		smileSlave.waist = 10;
		smileSlave.preg = 0;
		smileSlave.prestige = 3;
		smileSlave.prestigeDesc = "$He 就是那位著名的微笑男。";
		smileSlave.clothes = "a military uniform"; // closest thing to commie/punk we have at the moment

		const {
			His, He,
			his, he, him, girl
		} = getPronouns(smileSlave);

		r.push(`终于到了为这个故事画上句号的日子。你的人已准备出发，只等你一声信号。你迅速穿上防护装备，沿着生态建筑繁忙的街道前进。`);
		r.push(`你精心安排了这一天，确保任何东西离开生态建筑前都至少被扫描三次、戳两次。微笑男无处可逃。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`走了不远，你来到罪犯的巢穴前——生态建筑中人烟稀少区域的一栋破旧老公寓。你下令破门，手下顺利冲了进去。`);
		r.push(`几秒钟过去，公寓里没有传来一点声响，你开始担心起来。随后你听到队长叫你进去。`);
		App.Events.addParagraph(node, r);

		App.Events.addResponses(node, [
			new App.Events.Result(`进入`, inside),
		]);

		function inside() {
			const frag = new DocumentFragment();
			let r = [];
			App.Events.drawEventArt(frag, smileSlave);

			r.push(`"所以是你先找到我的。`);
			if (V.SecExp.smilingMan.relationship > 2) {
				r.push(`我本希望那个人会是你！`);
			} else {
				r.push(`我原以为那个人会是你。`);
			}
			r.push(`“嗯，希望我符合你的一切期待，”你听到一个声音说道。尽管认出了这个声音，你还是很难说服自己，眼前这个小个子的${girl}竟然就是那位著名的犯罪幕后主使。`);
			App.Events.addParagraph(frag, r);
			App.Events.addParagraph(frag, [`“如你所见，我根本没有逃跑的打算。我的计划一经实施，我就知道自己的生命已经结束了。我早就接受了自己的结局，所以尽管对我下最狠的手吧——撕裂我的皮肉，踩碎我的骨头，用最肮脏的手段折磨我，让我在痛苦中哀嚎；我的人生已经以胜利告终。”`]);
			App.Events.addParagraph(frag, [`你评估着局势：那个小混蛋造成的破坏激起了你体内熊熊燃烧的复仇欲望，几乎难以抑制，但与此同时，你对${his}那令人垂涎的技巧和坚定不移的决心也产生了强烈的钦佩之情。确实，无论${he}是自由之身还是被束缚的奴隶，他都将成为你宫廷中不可或缺的一员，他的存在将为你的权力增添一抹令人难以抗拒的色彩。`]);

			App.Events.addResponses(frag, [
				new App.Events.Result(`为 ${him} 提供新的生活`, offer),
				new App.Events.Result(`让 ${him} 付出代价`, punish),
				new App.Events.Result(`奴役 ${him}`, enslave),
			]);

			return frag;

			function offer() {
				const frag = new DocumentFragment();
				let r = [];
				V.SecExp.smilingMan.progress = 10;
				r.push(`你认定抛弃这样的人才简直是犯罪般的浪费。你向 ${him} 提出一个无法拒绝的提议——成为你身边最亲密的伴侣，共享你的权势与欲望。${His} 的专业技能必将保证你的穹顶城市在网络空间中占据绝对的统治地位，而 ${he} 则将被你彻底驯服，成为你现实中最顺从的玩物，在你的支配下享受极致的奢华与屈辱。`);
				r.push(App.UI.DOM.link(
					"继续",
					() => { $(node).empty().append(result()); }
				));
				App.Events.addParagraph(frag, r);
				return frag;
			}
			function punish() {
				const frag = new DocumentFragment();
				let r = [];
				V.SecExp.smilingMan.progress = 20;
				r.push(`你决定结束${his}可怜的生命。${He}得罪了新世界不该得罪的主人，而${he}曾如此努力地创造这个新世界。没有请求怜悯，也不会给予怜悯。`);
				r.push(App.UI.DOM.link(
					"继续",
					() => { $(node).empty().append(result()); }
				));
				App.Events.addParagraph(frag, r);
				return frag;
			}
			function enslave() {
				const frag = new DocumentFragment();
				let r = [];
				V.SecExp.smilingMan.progress = 30;
				r.push(`你决定奴役 ${girl}。${His} 的技能或许很出色，但 ${his} 的罪行也同样不小，因此把 ${him} 变成听话的小玩物来玩弄会更令人痛快。`);
				r.push(App.UI.DOM.link(
					"继续",
					() => { $(node).empty().append(result()); }
				));
				App.Events.addParagraph(frag, r);
				return frag;
			}
			function result() {
				const frag = new DocumentFragment();
				let r = [];
				V.nextButton = "Continue";
				App.Utils.scheduleSidebarRefresh();
				window.scrollTo(0, window.pageYOffset);
				if (V.SecExp.smilingMan.progress < 30) {
					App.Events.drawEventArt(frag, smileSlave);

					if (V.SecExp.smilingMan.progress === 10) {
						r.push(`${girl}要求几分钟时间考虑你的提议，`);
						if (V.SecExp.smilingMan.relationship >= 4) {
							r.push(`但${he}很快接受了这种情况并同意了。`);
						} else {
							r.push(`过了一会儿，${he} 不情愿地接受了。`);
						}
						r.push(`在接下来的几周里，${he} 将熟悉生态建筑的安全网络，并努力保护 ${his} 在 ${he} 所创造的新世界中的新家。`);
						r.push(`世人永远不会得知微笑男人的真相，而他的传说只会随着时间愈发壮大，比他的创造者流传得更久，甚至可能比${his}的新雇主还要久远。`);
						App.Events.addParagraph(node, r);
						r = [];
						r.push(`前"微笑男"的合作会永久提高 <span class="green">安全度和繁荣增长率。</span> 还会提供 <span class="cash inc">现金，</span> 但你最好别知道这些钱的来源。`);
						App.Events.addParagraph(node, r);
						r = [];
					} else if (V.SecExp.smilingMan.progress === 20) {
						smileSlave.clothes = "no clothing";
						r.push(`对这样的罪犯，简单的处决还不够。你下令将${girl}抓获，钉死在城外，并让其戴着一种形似${his}著名标志的面具。你的手下迅速照办。${He}始终没有表现出痛苦或恐惧的迹象，直到最后都保持坚忍与骄傲。`);
						r.push(`一旦${his}的生命终结，你下令竖立一座雕像，以纪念微笑之人的死亡。从今往后，那被钉上十字架的罪犯雕像将装点你的生态建筑，他的传说也将永远与你的纠缠在一起。`);
						App.Events.addParagraph(node, r);
						r = [];
						r.push(`解决微笑男一事将为你带来<span class="reputation inc">声望的大幅提升，并且每周还会获得适量的声望。</span>`);
						App.Events.addParagraph(node, r);
						r = [];
						repX(10000, "architecture");
					}
				} else if (V.SecExp.smilingMan.progress === 30) {
					smileSlave.clothes = "no clothing";
					r.push(`你的人上前制服${him}。${his}眼中闪过恐惧，持续了`);
					if (V.SecExp.smilingMan.relationship >= 4) {
						r.push(`又是第二下，但${he}很快就恢复了${his}平时的神态。`);
					} else {
						r.push(`片刻之后——${he} 才勉强恢复 ${his} 一贯的举止。`);
					}
					App.Events.addParagraph(node, r);
					r = [];
					r.push(App.Desc.longSlave(smileSlave));
					r.push(App.UI.newSlaveIntro(smileSlave));
					App.Events.addParagraph(node, r);
				}
				delete V.SecExp.smilingMan.relationship;

				App.Events.addParagraph(frag, r);
				return frag;
			}
		}
	}
};
