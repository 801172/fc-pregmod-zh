App.Events.SERetire = class SERetire extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	/** Custom casting: all slaves ready for retirement are cast automatically. if no slaves are cast, casting fails and the event does not run. */
	castActors() {
		this.actors = getSlaves().filter(s => retirementReady(s)).map(s => s.ID);
		return this.actors.length > 0;
	}

	execute(node) {
		const artRenderer = V.seeImages && V.seeReportImages ? new App.Art.SlaveArtBatch(this.actors, 2, 0) : null;
		if (artRenderer) {
			node.append(artRenderer.writePreamble());
		}

		for (const id of this.actors) {
			const slave = getSlave(id);
			if (slave) {
				App.UI.DOM.appendNewElement("div", node, App.Events.retire(slave));
				node.append(App.UI.sectionBreak());
			}
		}
	}
};

/**
 * @param {FC.SlaveState} originalSlave
 * @param {App.Art.SlaveArtBatch} [artRenderer]
 */
App.Events.retire = function(originalSlave, artRenderer) {
	const el = new DocumentFragment();
	const slave = clone(originalSlave);
	removeSlave(originalSlave);
	if (V.policies.retirement.fate === "citizen") {
		App.RetiredCitizens.remember(clone(slave));
	}
	let r = [];
	const {
		He, His, Him,
		he, his, him, himself, wife, woman, girl
	} = getPronouns(slave);
	const {title: Master} = getEnunciation(slave);
	let his2;
	let He2;
	let he2;
	let him2;
	let girl2;
	const lover = slave.relationship > 3 ? getSlave(slave.relationshipTarget) : null;
	if (lover) {
		({
			his2, He2, he2, him2, girl2
		} = getPronouns(lover).appendSuffix("2"));
	}

	const {heU, hisU, himU, girlU} = getNonlocalPronouns(V.seeDicks).appendSuffix('U');
	const art = (V.seeImages) ? App.UI.DOM.drawOneSlaveRight(el, slave, artRenderer) : document.createElement("div");

	const desc = App.UI.DOM.appendNewElement("div", el);
	const result = App.UI.DOM.appendNewElement("div", el);

	r.push(App.UI.DOM.slaveDescriptionDialog(slave));
	r.push(`本周将从性奴役中退休，`);

	if (V.policies.retirement.fate === "citizen") {
		r.push(`以一种会让你的其余财产充满嫉妒和<span class="mediumaquamarine">信任的方式。</span>`);
		for (const s of getSlaves().values()) {
			s.trust += 3;
		}
		if (lover) {
			r.push(`${lover.slaveName}，就 ${his2} 而言，<span class="hotpink">欣喜若狂，</span>，但也有些悲伤。尽管 ${he2} 知道 ${he2} 还会 ${lover.assignment} 一段时间，${he2} 仍期待有一天能加入 ${slave.slaveName}。`);
			lover.devotion += 10;
		}
		App.Events.addParagraph(desc, r);
		r = [];

		if (typeof App !== "undefined" && App.Religion && typeof App.Religion.realmFarewell === "function") {
			const religRealm = App.Religion.realmFarewell(slave);
			if (religRealm) {
				const realmR = [];
				for (const ln of religRealm) { realmR.push(ln); }
				App.Events.addParagraph(desc, realmR);
			}
		}

		if (typeof App !== "undefined" && App.Religion && typeof App.Religion.retireFarewell === "function") {
			const religFarewell = App.Religion.retireFarewell(slave);
			if (religFarewell) {
				const farewellR = [];
				for (const ln of religFarewell) { farewellR.push(ln); }
				App.Events.addParagraph(desc, farewellR);
			}
		}

		r.push(`${He}正退隐成为公民，有一笔可观的年金，将为${him}提供虽不奢华但安稳的生活。`);
		if (slave.relationship === -3) {
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`悲伤， ${he} 在心理上不具备照看……的能力 ${himself}, 但这座生态建筑里设有多所优秀的机构，能够照料 ${him}. 他们会有人每天去查看 ${him} 的情况。 ${Him} 的 ${wife} is ultimately irrelevant; ${he} 一开始根本没意识到这一点。`);
			} else if (slave.devotion + slave.trust >= 175) {
				r.push(`${He} 希望 ${he} 能继续做你的奴隶 ${wife}，但 ${he} 明白奴隶与奴隶主之间的婚姻是以奴隶关系为前提的。${He} 知道 ${his} 的退休已经到来，这意味着 ${his} 与你的奴隶关系即将结束。${He} 早已有很长时间来适应这个想法，并以尊严完成整个过程，尽 ${his} 最大努力避免让你难堪。`);
			} else if (slave.devotion < -20 && slave.trust > 20) {
				r.push(`${He} 很高兴 ${he} 不必再继续做你的奴隶 ${wife}，因为 ${he} 从一开始就不想如此，不过 ${he} 会怀念利用这个身份的日子。${He} 明白奴隶与奴隶主之间的婚姻以奴隶关系为前提。${He} 知道 ${his} 的退役已经到来，这意味着 ${his} 与你的奴隶关系即将结束。${He} 早已梦想这件事很久了，并且怀着不懈的喜悦完成整个过程，尽 ${his} 所能让你难堪。`);
			} else if (slave.devotion < -20) {
				r.push(`${He} 很高兴 ${he} 不必再继续做你的奴隶 ${wife}，因为 ${he} 从一开始就不想如此。${He} 明白奴隶与奴隶主之间的婚姻以奴隶关系为前提。${He} 知道 ${his} 的退役已经到来，这意味着 ${his} 与你的奴隶关系即将结束。${He} 早已梦想这件事很久了，并且怀着不懈的喜悦完成整个过程，在 ${he} 仍受你的任性和惩罚约束时，尽 ${his} 所能避免让你难堪。`);
			} else {
				r.push(`${He} 很高兴 ${he} 不必再继续做你的奴隶 ${wife}，因为 ${he} 从一开始就不想如此。${He} 明白奴隶与奴隶主之间的婚姻以奴隶关系为前提。${He} 知道 ${his} 的退役已经到来，这意味着 ${his} 与你的奴隶关系即将结束。${He} 早已花很长时间习惯了这一想法，并尽职尽责地完成整个过程，尽 ${his} 所能避免让你难堪。`);
			}
		} else if (slave.fetish === Fetish.MINDBROKEN || slave.actualAge < 3) {
			r.push(`遗憾的是，${he}在心智上不具备照顾${himself}的能力，但生态建筑里有几家优秀的机构能够照料${him}。他们会安排人每天查看${him}的情况。`);
		} else if (slave.devotion > 95) {
			r.push(`${He} 迫切希望 ${he} 能继续做你的性奴隶，但 ${he} 明白 ${his} 的退役已经到来。更重要的是，${he} 早已花很长时间习惯了这一想法，并坚定地完成整个过程，尽 ${his} 所能避免让 ${himself} 或你难堪。`);
		} else if (slave.devotion > 20) {
			r.push(`${He} 很高兴能再次成为自由人，不过 ${he} 已尽 ${his} 所能，不对此表现得太过张扬，算是帮了你一个忙。`);
		} else {
			r.push(`${he}带着几乎不加掩饰的得意扬扬，告别了性奴生活${him}，步入一种${he}可以拒绝让东西插入${his}身体的生活。`);
		}
		r.push(`${He} 肯定需要做出一些调整。`);
		if (slave.energy > 90) {
			r.push(`值得注意的是，应付${his}惊人的性欲如今已是${his}的事。你怀疑这座生态建筑的俱乐部即将迎来一位狂热的新常客，而当${he}意识到${he}如今完全有能力半定期地购买${he}想要的任何东西时，生态建筑的妓女们可能还不知道是什么击中了她们。`);
			if (slave.skill.anal + slave.skill.oral >= 120) {
				r.push(`不过，${He}的性技巧如此娴熟，${he}大概不会遇到什么麻烦。${He}在几天内很可能就会有不少热切的追求者。`);
			}
			if (slave.face > 40) {
				r.push(`${He}肯定足够有吸引力，${he}可以毫不费力地找到${he}喜欢的任意数量的随意约炮对象。`);
			}
		}
		App.Events.addParagraph(desc, r);
		r = [];
		if (slave.prestigeDesc && slave.prestigeDesc.includes("Head Girl") || V.HeadGirlID === slave.ID) {
			r.push(`${He} 因 ${his} 长期担任您的女奴领班而颇有名声。令 ${his} 感到既好笑又相当满意的是，${he} 甚至无需投递 ${his} 简历，就收到了来自奴隶贸易业务的多个工作邀约。`);
			if (slave.fetish === Fetish.SADIST) {
				r.push(`既然${he}现在有了${his}自己的钱，几乎无限的虐待和强奸领域的前景，是${he}愿意花钱换取的。${He}发现竟有人愿意付钱让${him}施展${his}那些极其可怕的技能，兴奋得难以言表。`);
			} else if (slave.fetish === Fetish.DOM) {
				r.push(`支配对${him}来说是第二天性。尽管${he}不必工作，但${his}的奴隶交易技能足够有价值，以至于${he}很可能会被${he}能指望的报酬所诱惑，即便${he}并不能从中获得真正的乐趣。`);
			} else {
				r.push(`${His}年金意味着${he}不必工作，但${he}却倾向于工作。${His}技能在奴隶训练领域能拿到合理的工资，结合这些前景和${his}年金，${he}有望变得富有。`);
			}
		} else if (slave.porn.prestigeDesc && slave.porn.prestigeDesc.includes("is world famous for")) {
			let pornFame = slave.porn.prestigeDesc;
			pornFame = pornFame.replace("$He 因 $his 在奴隶色情业中的职业生涯而世界闻名。数百万人非常熟悉", "enjoy");
			pornFame = pornFame.replace(".", ",");
			pornFame = pronounsForSlaveProp(slave, pornFame);
			r.push(`除了${his}年金之外，你还通过宣传${him}的色情内容，为${him}致富打下了基础。世界各地成千上万的人愿意付费${pornFame}，而他们乐在其中，部分原因是${he}也不介意。${He}可以靠上镜做${he}大概无论如何都会做的事来赚大钱。`);
		} else if ((slave.intelligence + slave.intelligenceImplant >= -50) && (slave.muscles > 5) && (slave.skill.combat > 60) && hasAllLimbs(slave) && (slave.face > 10)) {
			r.push(`${He}既漂亮又致命。如果${he}觉得${he}比起靠${his}年金生活，更喜欢财富和危险，那么${he}找工作不会有困难。事实上，${he}可能反而难以筛选所有雇佣兵组织、需要为公共场所配备有魅力且能干的保安的企业，以及正在寻找高效保镖并愿意雇用${him}的市民。`);
		} else if ((slave.intelligence + slave.intelligenceImplant > 50) && (slave.intelligenceImplant >= 15)) {
			r.push(`在这个新的蓄奴经济中，${He}没有任何非凡技能足以吸引潜在雇主来寻找${him}，但${he}极其聪明、受过教育，还有一小笔收入。正如你从自己丰富的亲身经历中所知，${his}智慧是一根杠杆，${his}年金是一个支点，有了这两者，${he}有朝一日或许能撬动世界。你毫不怀疑，至少${he}绝不会是你最贫穷的公民之一。`);
		}
		App.Events.addParagraph(desc, r);
		r = [];
		r.push(`当${he}向${his}告辞，沿着短短的路程走向${his}那间简朴的小公寓时，${he}呈现出一种奇怪的模样。${He}穿着廉价却并不难看的衣服，而你脑海中清晰地浮现出${he}赤裸时的样子。`);
		if (slave.fetish !== Fetish.MINDBROKEN) {
			if (slave.devotion > 20) {
				if (slave.devotion > 95) {
					r.push(`${He}正尽${his}最大努力不哭出声，但${his}嘴唇在颤抖。`);
				} else {
					r.push(`${He} 看起来 ${he} 快要哭了。`);
				}
				if (!canTalk(slave)) {
					r.push(`${He}做了个手势向${his}道谢，并带着讽刺意味表示${he}回头见。`);
				} else {
					r.push(Spoken(slave, `“嗯，谢谢你，${Master}，呃，我是说${V.PC.slaveName}。我、我想回头再见吧${(!canSee(slave)) ? `, uh, as they say` : ``}. 我是说，生态建筑。总之，再见。"`));
				}
				if (slave.devotion > 95) {
					r.push(`${He}坚决地转身逃走，试图忍住${his}的眼泪。`);
				} else {
					r.push(`${He} 坚决地转身离开。`);
				}
			}
		}
		App.Events.addParagraph(desc, r);
		r = [];
		if (slave.relationship === -3) {
			r.push(`当你回到你的办公桌时，你意识到一些事情。`);
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`戒指 ${he} 戴着的时候 ${he} 还是你的奴隶 ${wife} is nowhere to be seen; ${he} 很可能已经忘记了 ${he} 戴着它，但没关系：你总能再弄到更多。`);
			} else if (slave.devotion + slave.trust >= 175) {
				r.push(`The ring ${he} wore when ${he} was your slave ${wife} is nowhere to be seen; ${he}'s likely taken it with ${him}以记住你。`);
			} else if (slave.devotion < -20 && slave.trust > 20) {
				r.push(`The ring ${he} wore when ${he} was your slave ${wife} is nowhere to be seen; ${he}'s likely taken it with ${him} to either try and pawn or to dispose of. It doesn't matter: you can always get more.`);
			} else if (slave.devotion < -20) {
				r.push(`The ring ${he} wore when ${he} was your slave ${wife} was left on your desk; ${he} 很可能一……就把它偷走了 ${he} was free.`);
			} else {
				r.push(`The ring ${he} wore when ${he} was your slave ${wife} is nowhere to be seen; ${he}'s either taken it with ${him} 作为纪念品，还是把它留在了 ${his}睡眠区域。如果是前者，没关系：你总是可以获得更多。`);
			}
			App.Events.addNode(el, r, "div");
			r = [];
		}

		r.push(`你的生态建筑迎来了一位富裕的市民。`);
		V.upperClass += 1;

		if (slave.energy > 50) {
			if (slave.devotion > 20) {
				App.UI.DOM.appendNewElement("div", result, App.UI.DOM.link(
					`参见 ${him} around`,
					() => {
						const r = [];
						const el = new DocumentFragment();
						r.push(`那一周晚些时候，`);
						if (V.club > 0) {
							r.push(`当你花一个晚上亲自享用${V.clubName}时，`);
						} else {
							r.push(`在${V.arcologies[0].name}较好的俱乐部之一，`);
						}
						r.push(`你偶遇了 ${slave.slaveName}。${He} 看起来气色很好，很开心，见到你一点也不不高兴。${He} 悄悄凑近你，毫不含糊地表明`);
						if (!canTalk(slave)) {
							r.push(`gesture`);
						} else {
							r.push(`word`);
						}
						r.push(`那 ${he} 很想和你发生关系，作为自由的 ${woman}。`);
						if (slave.relationship === -3) {
							if (slave.devotion + slave.trust >= 175) {
								r.push(`当${he}知道${he}已引起你的注意时，${he}会闪过`);
								if (hasAnyArms(slave)) {
									r.push(`${his}手，露出${he}在${he}还是你的奴隶${wife}时戴着的钢环。`);
								} else {
									r.push(`那枚钢环是 ${he} 在 ${he} 还是你的奴隶时戴过的，${wife} 被系在你婚礼当天套在 ${his} 脖子上的同一条链子上。`);
								}
								r.push(`尽管这枚戒指对社会毫无意义，但它对你和${him}有着特殊的意义。`);
							} else {
								r.push(`当${he}知道${he}已经引起了你的注意，${he}便拿出了那枚钢环——那是${he}还是你的奴隶${wife}时${he}戴过的。${He}没有把它戴上，而是${he}意味深长地吻了吻它，然后放回${his}的手提包里。`);
							}
						}
						if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishKnown === 1) {
							r.push(`你如${he}所喜欢的那样主动带头，领着${him}来到一间私密的隔间，与${him}做爱，用那种温柔却坚定、总能令${him}经历漫长而喘息连连的高潮的握法将${him}按住。`);
						} else if (slave.fetish === Fetish.CUMSLUT && slave.fetishKnown === 1) {
							r.push(`${He}`);
							if (V.PC.dick !== 0) {
								r.push(`吸你的 dick`);
								if (V.PC.vagina !== -1) {
									r.push(`and`);
								}
							}
							if (V.PC.vagina !== -1) {
								r.push(`舔你`);
							}
							r.push(`就在那里，急切地`);
							if (slave.vagina > -1) {
								r.push(`手淫`);
							} else {
								r.push(`手淫`);
							}
							r.push(`而${he}享受着你无比熟悉的`);
							if (canTaste(slave) && canSmell(slave)) {
								r.push(`味道和气味。`);
							} else if (canTaste(slave)) {
								r.push(`品尝。`);
							} else if (canSmell(slave)) {
								r.push(`scent.`);
							} else {
								r.push(`身体。`);
							}
						} else if (slave.fetish === Fetish.HUMILIATION && slave.fetishKnown === 1) {
							r.push(`你就在那里拿走${him}，这个受辱的贱人得到了她来俱乐部就是为了得到的东西：在众目睽睽之下，让${he}享受${his}的快感，达到高潮的机会。`);
						} else if (slave.fetish === Fetish.BUTTSLUT && slave.fetishKnown === 1) {
							r.push(`你的`);
							if (V.PC.dick !== 0) {
								r.push(`阴茎是`);
							} else {
								r.push(`手指是`);
							}
							r.push(`转眼间就顶进了${his}的屁股，而${he}早已为肛交准备就绪，${he}以毫不体面的速度达到了高潮。${He}求你继续操${his}的屁股，你便照做了。`);
						} else if (slave.fetish === Fetish.BOOBS && slave.fetishKnown === 1) {
							r.push(`${He}毫无羞耻地蹭着你，你的手托着${his}的乳房，就像你知道${he}喜欢被这样托着一样。你的`);
							if (V.PC.boobs >= 300) {
								r.push(`自己的乳房轻柔地挤压`);
							} else if (V.PC.title === 0) {
								r.push(`平坦的胸部挤压`);
							} else {
								r.push(`男子气概的胸部挤压`);
							}
							r.push(`抵在 ${his} 的背上，${he} 仰起头来吻你。`);
						} else if (slave.fetish === Fetish.PREGNANCY && slave.fetishKnown === 1) {
							r.push(`${He}不知羞耻地乞求你的精液，就在这里、现在，而且`);
							if (V.PC.dick !== 0) {
								r.push(`你把它交给${him}，产生通常的变态高潮，当${he}在里面感受到${him}时。`);
							} else {
								r.push(`和往常一样，${he}并不在意你用的那根用来操 ${him}的阴茎实际上是个假阴茎。${He}设法假装那是根真正的阴茎在操 ${him}。`);
							}
						} else if (slave.fetish === Fetish.DOM && slave.fetishKnown === 1) {
							r.push(`在一段互相挑逗、激烈得让你们俩都气喘吁吁、满头大汗的共舞之后，你们合力吸引来另一个自由舞者，一个${slave.slaveName}早已纳入${his}视线的${girlU}。不久，那个可怜的${girlU}就在私人包厢里因高潮而尖叫，而你们则一起享用${himU}。`);
						} else if (slave.fetish === Fetish.SADIST && slave.fetishKnown === 1) {
							r.push(`在一番彼此都颇具侵略性的热舞之后，你们俩都气喘吁吁、满身是汗，于是共同挑选了俱乐部里的一名奴隶，把${himU}拖回私人卡座。没过多久，${hisU}求饶的尖叫声便在大厅里清晰可闻。`);
						} else if (slave.fetish === Fetish.MASOCHIST && slave.fetishKnown === 1) {
							r.push(`你没有能制造真正复杂痛楚的设备，所以你狠狠地、快速地操${him}，给${him}带来那种${he}如今达到高潮所必需的轻微不适。${He}喘息着，${he}得到了${he}需要的东西，尽管有着${his}的公民身份，却仍未摆脱${his}的变态癖好。`);
						} else {
							r.push(`你很清楚${his}朴素的喜好，不过，对${his}的意愿和愉悦完全发自真心这一点如此确信，倒是一种新鲜体验。你跳舞、欢笑，并与${him}做爱，整夜不停。`);
						}
						App.Events.addNode(el, r);
						jQuery(result).empty().append(el);
					}
				));
				if (lover) {
					App.UI.DOM.appendNewElement("div", result, App.UI.DOM.link(
						`让 ${his} ${girl2} 与 ${him} 一起退休`,
						() => {
							const el = new DocumentFragment();
							let r = [];
							if (V.seeImages) {
								let colDiv = document.createElement("div");
								colDiv.classList.add("imageColumn");
								App.UI.DOM.drawOneSlaveRight(colDiv, slave);
								App.UI.DOM.drawOneSlaveRight(colDiv, lover);
								jQuery(art).replaceWith(colDiv);
							}
							r.push(`${He} 没走多远，${he} 就`);
							if (canHear(slave)) {
								r.push(`听到身后${him}传来绝望的追赶声。`);
							} else {
								r.push(`感觉到${his}的肩膀被轻轻拍了一下。`);
							}
							r.push(`它是 ${contextualIntro(slave, lover)}，`);
							if (canHear(slave)) {
								r.push(`匆忙去追赶`);
							} else {
								r.push(`终于抓住`);
							}
							r.push(`起来。你在监视器上看到，${slave.slaveName} 这么快再次见到 ${him2} 时苦乐交加，随后是含泪的解释和一个如此真挚的拥抱，以至于这对曾经的奴隶一起瘫倒在地，抽泣不止。`);
							removeSlave(lover);
							App.Events.addParagraph(el, r);
							r = [];
							if (FutureSocieties.isActive('FSPaternalist')) {
								r.push(`当然，你那家长式的生态建筑认为这<span class="green">几乎浪漫得过头了，</span>还有人开玩笑说，如此可爱的结果应该算违法。这对人立刻成了备受赞誉的公民。`);
								repX(10 * V.FSSingleSlaveRep * (V.arcologies[0].FSPaternalist / V.FSLockinLevel), "futureSocieties");
								V.arcologies[0].FSPaternalist += 0.1 * V.FSSingleSlaveRep;
							} else {
								r.push(`尽管你的社会通常并不家长式，但连它也觉得这<span class="green">相当浪漫。</span>`);
								repX(5 * V.FSSingleSlaveRep, "futureSocieties");
							}
							App.Events.addParagraph(el, r);
							App.UI.DOM.appendNewElement("p", result, "你获得了一名额外的富裕市民。");
							V.upperClass += 1;

							jQuery(result).empty().append(el);
						}
					));
				}
			}
		}
	} else if (V.policies.retirement.fate === "bioreactor") {
		r.push(`这种方式将不可避免地让你的其余财产充满<span class="gold">恐惧。</span>`);
		for (const s of getSlaves().values()) {
			s.trust -= 3;
		}

		if (lover) {
			r.push(`${lover.slaveName}对${his2}而言则是<span class="mediumorchid">惊恐万分。</span>`);
			lover.devotion -= 20;
		}
		App.Events.addParagraph(desc, r);
		r = [];

		r.push(`${He} 正退缩进一种毫无特征的存在，其中唯一真实的只有那些向 ${his} 喷射食物、液体和药物的阴茎。`);
		if (slave.vagina > -1) {
			r.push(`vagina,`);
		}
		r.push(`肛门和喉咙，`);
		if (slave.balls > 0) {
			r.push(`无情的肛交迫使精液从${his}膨胀的睾丸中流出，`);
		}
		r.push(`并且牛奶流入挤奶器，拉扯着 ${his} 疼痛肿胀的乳头。`);
		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`${He}的精神早已崩溃，而${he}则像动物${he}一样，以愚蠢的顺从接受将${his}安装进挤奶机。`);
		} else if (slave.devotion > 20) {
			r.push(`${He}以一种愚蠢的顺从配合着将${his}安装进挤奶机中，这种顺从仿佛是出于单纯的即时自我保护，使他们无法理解自己真正的处境。`);
		} else if (slave.trust < 50) {
			r.push(`${He}对惩罚怕得要命，以至于${he}为了免于痛苦，顺从地接受了将${his}安装到挤奶机上的安排。${He}知道，如果${he}不服从，就会痛苦；而如果${he}服从，也许仍会痛苦，但痛苦会来得晚一些。`);
		} else {
			r.push(`${He}当然会反抗，这给了合规系统借口，向${him}释放不少伏特的电流。这次不服从是${his}较为失败的抵抗你意志的尝试之一，而且这是${his}最后一次。`);
		}
		App.Events.addParagraph(desc, r);
		r = [];

		r.push(`${him}需要一些时间才能达到满负荷产奶的状态，${he}将被维持在这种状态中，直到即便最肆无忌惮的药物方案也无法让${him}继续保持在那里。临近周末时，你漫不经心地查看了一下${him}。在只有以产奶为唯一优先事项时才能施行的激素治疗下，${His}的乳房已经肿胀起来。挤奶器的节奏让它们微微起伏脉动，先是一侧，然后是另一侧。${His}的乳汁将${his}乳房延伸出去的管线染白。`);
		App.Events.addParagraph(desc, r);
		r = [];

		App.UI.DOM.appendNewElement("div", result, App.UI.DOM.link(
			`尝一尝`,
			() => {
				const el = new DocumentFragment();
				App.UI.DOM.appendNewElement("p", el, `你扯下其中一个吸乳器，从乳头处发出淫秽的吮吸声，湿润的肉体从机器中弹出。这一定很疼，但覆盖奴隶大部分面部的喂养装置并未显示出任何${his}的反应，如果有的话。你用双手托起乳房，将乳头含入口中，轻轻吮吸。一股浓郁的奶油喷涌而出，乳脂中带着香草的香气。温暖的乳房充满你的双手，你感觉指尖下似乎能感受到富裕的触感，因为${his}的身体正拼命地制造更多乳汁。`);
				jQuery(result).empty().append(el);
			}
		));
		r.push(`你<span class="yellowgreen">获得了一座标准生物反应器。</span>`);
		App.Events.addParagraph(result, r);
		V.menialBioreactors += 1;
	} else if (V.policies.retirement.fate === "arcade") {
		r.push(`这种方式将不可避免地让你的其余财产充满<span class="gold">恐惧。</span>`);
		for (const s of getSlaves().values()) {
			s.trust -= 3;
		}

		if (lover) {
			r.push(`${lover.slaveName}对${his2}而言则是<span class="mediumorchid">惊恐万分。</span>`);
			lover.devotion -= 20;
		}
		App.Events.addParagraph(desc, r);
		r = [];

		r.push(`${He}正退入一个黑暗、毫无特征的永恒之中，在那里唯一真实的事物就是不断侵入${his}的阴茎`);
		if (slave.vagina > -1) {
			r.push(`vagina,`);
		}
		r.push(`肛门、喉咙，以及药物引起的迷糊状态，这将让 ${him} 无法选择，只能在 ${he} 被插入时达到高潮。`);
		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`${He}的精神已经垮了，${he}像${he}已经变成的动物一样，以愚笨的顺从配合着转化过程。`);
		} else if (slave.devotion > 20) {
			r.push(`${He}顺从地配合转化过程，带着一种愚蠢的服从——其心智出于最直接的自我保护，根本不允许自己理解真实处境。`);
		} else if (slave.trust < 50) {
			r.push(`${He} 对惩罚恐惧万分，以至于 ${he} 为了免遭痛苦而配合了改造流程。${He} 知道，如果 ${he} 不服从，就会痛苦；如果 ${he} 服从，痛苦也许会有，但会来得更晚。`);
		} else {
			r.push(`${He}当然会反抗，这给了合规系统借口，向${him}释放不少伏特的电流。这次不服从是${his}较为失败的抵抗你意志的尝试之一，而且这是${his}最后一次。`);
		}
		App.Events.addParagraph(desc, r);
		r = [];

		r.push(`${He} 被贬低到`);
		if (V.arcade !== 0) {
			r.push(`${V.arcadeName},`);
		} else {
			r.push(`自动手术，`);
		}
		r.push(`而且，在短得令人不安的时间之后，你的办公室里出现了一个新的性爱玩偶——一个裹在坚韧黑色紧身衣里的人形身影。`);
		if (!hasAnyLegs(slave)) {
			r.push(`Its`);
			if (isAmputee(slave)) {
				r.push(`limbless`);
			} else {
				r.push(`legless`);
			}
			r.push(`形态明显不是人类。它是一个性玩具，有几个有趣的孔洞，除此之外没什么值得注意的。`);
		} else {
			r.push(`它一动不动地站着，套装内隐藏的液压系统已经僵住，使自主活动变得不可能。`);
		}
		if (slave.boobs > 2000) {
			r.push(`西装上有两个空隙，用来容纳其巨大的乳房，裸露的${slave.skin}皮肤一览无遗。`);
		}
		if (slave.belly >= 5000) {
			r.push(`这套服装为大肚子留了一个缺口；${slave.skin}的皮肤鼓成圆顶状。`);
		}
		if (slave.lips > 40) {
			r.push(`它的上孔周围是一圈夸张肿胀的唇瓣。`);
		}
		if (slave.labia > 0) {
			r.push(`改造过程使其阴唇永久性充血肿胀。`);
		}
		if (slave.vaginaLube > 0) {
			r.push(`它的前穴正滴出天然润滑液的细流。`);
		}
		if (slave.anus > 2) {
			r.push(`西装后部的开口正好与Fuckdoll的内部相连，因为它的尺寸与Fuckdoll松弛的肛门相同。`);
		}
		App.Events.addParagraph(desc, r);
		r = [];

		const fuck = App.UI.DOM.appendNewElement("div", result, App.UI.DOM.link(
			`管他呢`,
			() => {
				const r = [];
				if (V.PC.dick !== 0) {
					r.push(`你输入一个命令， Fuckdoll 立刻`);
					if (hasAnyLegs(slave)) {
						r.push(`跪倒在地${(hasBothLegs(slave)) ? `s` : ``}.`);
					} else {
						r.push(`露出上面的那个洞。`);
					}
					r.push(`你将插头从上方的孔中拔出，将自己的阴茎插入进去。当Fuckdoll需要呼吸时，它的鼻孔会打开，但会毫无预警地突然关闭，迫使它的喉咙剧烈痉挛，不断抽搐，仿佛在痛苦挣扎。当你厌倦了这种折磨，便将阴茎拔出，一把将Fuckdoll拖到沙发上，输入指令让它张开屁股，露出那湿滑的后孔。你沾满唾液的阴茎轻易地滑入性玩具那温热、紧贴的内部，随着每一次抽动，它的肌肉不断紧缩，仿佛在主动迎合你的侵犯。过了一阵，你输入收紧指令，Fuckdoll的肛门立刻顺从地收缩，紧紧包裹住你的阴茎，刺激你将精液射入其中。它的上孔中发出一声低沉而沙哑的呜咽，仿佛在承受着难以忍受的快感与痛苦，声音中透着屈辱与顺从。`);
				} else {
					r.push(`你把 Fuckdoll 向后推到沙发上，并输入一条命令，强迫它进入桥式姿势。`);
					if (slave.vagina > -1) {
						r.push(`它的阴蒂被完全硬化，其前面的孔变得湿润并泛红。你骑在上面直到高潮， Fuckdoll 大量的液体为每一次摩擦动作增添淫荡的声音。`);
					} else {
						r.push(`它的阴茎被迫达到完美的硬度。它的管道已经被绑住，以防止任何不体面的污染，允许你骑在它上面直到你满意为止。当你完成后，Fuckdoll 被允许变软。它没有达到高潮。`);
					}
				}
				r.push(`你就让它留在原处，你的私人助理会在${heU}有空时指派一名奴隶对它进行维护。`);
				return jQuery(fuck).empty().append(r.join(" "));
			}
		));

		r.push(`你已 <span class="yellowgreen">获得一个玩偶。</span>`);
		App.Events.addParagraph(desc, r);
		r = [];
		V.fuckdolls += 1;
	} else {
		r.push(`陷入卑微苦役的生活。这对你的其他人类财产几乎没有影响。`);
		if (lover) {
			r.push(`${lover.slaveName} 就 ${his2}而言，<span class="mediumorchid">感到难过，</span>但并未受到严重影响。${He2} 早就知道会这样。`);
			lover.devotion -= 5;
		}
		r.push(`像${him}这样的奴隶在弧形建筑中可以做一千件有用的事情，而${he}会去做。但${he}已经到了该让你们和弧形建筑的市民去和更年轻的${girl}发生关系的年龄了。`);

		App.Events.addParagraph(desc, r);
		r = [];
		r.push(`你<span class="yellowgreen">获得了一名杂役奴隶。</span>`);
		V.menials += 1;
	}

	App.Events.addNode(el, r);
	App.UI.DOM.appendNewElement("h3", el, `最后的备注？`);
	const note = App.UI.DOM.appendNewElement("div", el, null, "note");
	App.UI.DOM.appendNewElement("div", note, `${His} 最近的任务是 ${(V.assignmentRecords[slave]) ? `${assignmentCn(slave.assignment)}，之前是 ${assignmentCn(V.assignmentRecords[slave])}` : assignmentCn(slave.assignment)}。`, "indent");
	note.append(slaveImpactLongTerm(slave));

	return el;
};
