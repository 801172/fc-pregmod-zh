App.Events.RESSAraAra = class RESSAraAra extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				canTalk,
				s => s.assignment !== Job.QUARTER,
				s => s.physicalAge > 35,
				s => s.rules.speech !== "restrictive",
				s => [Job.PUBLIC, Job.WHORE].includes(s.assignment),
				s => s.devotion >= -20,
				s => s.devotion <= 100,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		const r = new SpacedTextAccumulator(node);
		r.push(`早晨经过厨房时，你花了一点时间倾听你的奴隶们闲聊时发出的低沉嗡嗡声，他们正`);
		if (V.cockFeeder !== 0) {
			r.push(`在阳具形喂食器前等待轮到自己。`);
		} else {
			r.push(`drink their breakfasts.`);
		}
		r.push(App.UI.DOM.slaveDescriptionDialog(eventSlave));
		r.push(`离门最近，你无意中听到${his}`);
		if (eventSlave.voice === 1) {
			r.push(`low`);
		} else if (eventSlave.voice === 2) {
			r.push(`pretty`);
		} else {
			r.push(`high`);
		}
		r.push(
			`清晰地发声，${he} 向另一个奴隶表达困惑。`,
			Spoken(eventSlave, `"我不明白，"`),
			`${he} ${say}s.`,
			Spoken(eventSlave, `“为什么这么多男人对我这种老奴隶感兴趣？我自由的时候从没得到过这么多关注！现在`)
		);
		if (eventSlave.assignment === Job.WHORE || eventSlave.assignment === Job.BROTHEL) {
			r.push(Spoken(eventSlave, `男人们排队付钱来fuck我！"`));
		} else {
			r.push(Spoken(eventSlave, `每个接近我的男人都想和我上床！"`));
		}
		r.toParagraph();
		if (FutureSocieties.isActive('FSMaturityPreferentialist')) {
			r.push(`"这里不一样，"另一个奴隶解释道，"这里几乎人人都喜欢年长的${V.seeDicks < 100 ? "women. MILFs" : "men. DILFs"}，他们能得到所有关注。"`); // review seeDicks here
		} else if (FutureSocieties.isActive('FSGenderRadicalist') && (eventSlave.dick > 0 || eventSlave.vagina === -1)) {
			if (eventSlave.vagina > -1) {
				r.push(`"好吧，你是个双性人，" 另一个奴隶解释道。"一个有阴茎的姑娘。这里每个人都想和你做爱，因为你同时拥有两者。"`);
			} else if (eventSlave.balls > 0) {
				r.push(`"嗯，我打赌你被他们操的时候会射精，"另一个奴隶解释道。"他们喜欢你在这里这样做。"`);
			} else if (eventSlave.dick === 0) {
				r.push(`“你前面什么都没有，”另一个奴隶解释道，“这就像在打广告说你的屁股在这里是公共的。”`);
			} else {
				r.push(`“你有一根柔软的女屌，”另一个奴隶解释道。“这就像在打广告，说你在这里喜欢被插屁眼。”`);
			}
		} else if (FutureSocieties.isActive('FSAssetExpansionist') && eventSlave.boobs > 4000) {
			r.push(`"是你的乳房，"另一个奴隶解释道。"在这里，没有太大一说。每个人看到你的乳房都会想和你发生关系。"`);
		} else if (FutureSocieties.isActive('FSAssetExpansionist') && eventSlave.butt > 7) {
			r.push(`"是你的屁股，"另一个奴隶解释道。"在这里，没有太大一说。每个人看到你的屁股都会想和你发生关系。"`);
		} else if ((FutureSocieties.isActive('FSRepopulationFocus')) && eventSlave.belly >= 5000) {
			r.push(`“是你的肚子，”另一个奴隶解释道。“他们喜欢它又大又圆。如果你看起来像怀孕了，他们就会围着你转。就算是假的，他们也不在乎。”`);
		} else if (V.arcologies[0].FSRepopulationFocusPregPolicy === 1 && eventSlave.bellyPreg >= 5000) {
			r.push(`"这是你的肚子，"另一个奴隶解释道，"现在孕妇很流行，而你在‘怀孩子’这方面可一点也不缺。"`);
		} else if (FutureSocieties.isActive('FSPastoralist') && eventSlave.boobs >= 800 && eventSlave.lactation > 0 && eventSlave.lactationAdaptation > 50) {
			r.push(`“是你那对丰满、多奶的奶子，”另一个奴隶解释道。“这里的每个人都渴望你这样母性的身体，而且不止一种方式。”`);
		} else if ((FutureSocieties.isActive('FSTransformationFetishist') && eventSlave.boobsImplant/eventSlave.boobs) >= .50) {
			r.push(`"那是你的假乳房，"另一个奴隶解释道。"她们喜欢在这里看起来假得可爱。如果你看起来像个傻瓜，她们才不在乎你是否有点成熟。"`);
		} else if (FutureSocieties.isActive('FSHedonisticDecadence') && eventSlave.weight > 95) {
			r.push(`“你真胖，”另一个奴隶解释道。“这里每个人都喜欢丰满的${girl}们。他们不介意你年纪稍大；那只意味着你更懂得生活的乐趣。”`);
		} else if (FutureSocieties.isActive('FSPhysicalIdealist') && eventSlave.muscles > 50) {
			r.push(`"这是你有多强壮，"另一个奴隶解释道。"这说明你不会在一次性交后就精疲力尽，无论你多老。"`);
		} else if (FutureSocieties.isActive('FSSlimnessEnthusiast') && eventSlave.boobs < 800 && eventSlave.butt < 3) {
			r.push(`“你这么苗条，”另一个奴隶解释道，“这里的人都喜欢纤细的${girl}。他们不在乎你年纪稍大；他们觉得你很性感。”`);
		} else if (FutureSocieties.isActive('FSStatuesqueGlorification') && heightPass(eventSlave)) {
			r.push(`"你真的很高，"另一个奴隶解释道。"这里的人喜欢一个 ${girl} 高过他们，而你，简直就是高个子的典范。"`);
		} else if (FutureSocieties.isActive('FSPetiteAdmiration') && heightPass(eventSlave)) {
			r.push(`“你这么娇小，”另一个奴隶解释道。“男人可以直接把你一把抱起来，带走去快活。”`);
		} else if (FutureSocieties.isActive('FSBodyPurist') && eventSlave.boobsImplant === 0 && eventSlave.health.condition > 50) {
			r.push(`“这是你的健康状况和你天然的胸部，”另一个奴隶解释道。“你看起来健康自然，这里每个人都喜欢这样，尤其是如果你成熟的话。”`);
		} else if ((FutureSocieties.isActive('FSIntellectualDependency')) && bimboScore(eventSlave) >= 6) {
			r.push(`“你太性感了，”另一个奴隶解释道。“男人们喜欢懂得享乐的${girl}，而你的身体简直在尖叫‘来蹂躏我’。”`);
		} else if (eventSlave.face > 95) {
			r.push(`“这可能和你有多美得惊人有关，”另一个奴隶讽刺地解释道，“拜托，你都能当模特了。他们当然想要你。”`);
		} else if (eventSlave.boobs > 4000) {
			r.push(`"这可能是因为你的乳房比你的头还大，"另一个奴隶讽刺地解释道。"你看起来像是一个少年的湿梦。"`);
		} else if (eventSlave.butt > 7) {
			r.push(`"这可能跟你那夸张的屁股有关，"另一个奴隶讽刺地解释道，"你看起来就像臀控的春梦。"`);
		} else if (eventSlave.face > 10) {
			r.push(`“你很漂亮，”另一个奴隶安慰地解释道，“拜托，你就是很漂亮。男人们想要你并不奇怪。”`);
		} else {
			r.push(`"这真的那么令人惊讶吗？" 另一个奴隶反问。"男人们喜欢性。你就是性。他们为什么不喜欢你？我打赌和你做爱感觉很棒。"`);
		}
		r.push(`停顿了一下，然后另一个奴隶用更严肃的语气继续说道：“你不会，呃，对此不高兴吧？要知道，对一个奴隶来说，被人需要可是大好事。”`);
		r.toParagraph();
		r.push(
			Spoken(eventSlave, `"哦不，我不是那个意思，"`),
			`急忙${eventSlave.slaveName}回答。`
		);
		if (eventSlave.energy > 80) {
			r.push(Spoken(eventSlave, `“我一直都这么欲火焚身，这很好。如果得不到那么多关注，我大概会发疯。每当有人用完我，我都迫不及待地等着下一个。`));
		} else if (eventSlave.fetish === "humiliation") {
			r.push(Spoken(eventSlave, `“这很让人难为情，但我，呃，真的很喜欢在公共场合那么受欢迎，呃，就是那样。所有人都看得见的地方。`));
		} else if (eventSlave.devotion > 50) {
			r.push(Spoken(eventSlave, `"我真的很想做好，而且能帮上忙让我感觉很好。`));
		} else if (eventSlave.devotion > 20) {
			r.push(Spoken(eventSlave, `"我，呃，知道我必须这么做。而且也不算差，我是说，还行。`));
		} else {
			r.push(Spoken(eventSlave, `“我知道这意味着我还有点价值。这让我安心，每当我害怕当奴隶的时候，我就提醒自己这一点，你知道吗。`));
		}
		r.push(
			Spoken(eventSlave, `我也不是想显得自命不凡。我想我只是还没习惯这里的生活，仅此而已。有时候我觉得自己好像不，呃，在这里，而且我很惊讶居然有这么多人想要我。其实感觉还挺不错的，”`),
			`${he} 带着几分自信 ${say}s。`
		);
		if (eventSlave.fetish === "humiliation" && eventSlave.fetishKnown === 0) {
			r.push(`听起来${he}有<span class="fetish gain">羞辱癖！</span>`);
			eventSlave.fetishKnown = 1;
		}

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`Praise ${his} outlook`, praise),
			new App.Events.Result(`让 ${him} 知道你也会觉得 ${he} 很有吸引力`, attractive, virginityWarning()),
		]);

		function virginityWarning() {
			if (canDoVaginal(eventSlave) && (eventSlave.vagina === 0) && V.PC.dick !== 0) {
				return `此选项将夺走${his}的童贞`;
			} else if (canDoAnal(eventSlave) && (eventSlave.anus === 0) && V.PC.dick !== 0) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}

		function praise() {
			const r = new SpacedTextAccumulator();
			r.push(`你就地开口，毫无铺垫，把两个奴隶都吓了一跳。他们竭力镇定下来，听你告诉${eventSlave.slaveName}，${he}对作为性奴隶的生活有着良好而值得称赞的看法。`);
			if (eventSlave.energy > 80) {
				r.push(`${His} 对性有着极度的欲望，这对 ${him} 大有好处。热爱自己所做的事很重要，如果 ${he} 每天早上醒来都想着被操，那么 ${he} 会享受 ${his} 作为`);
				if (eventSlave.assignment === Job.WHORE || eventSlave.assignment === Job.BROTHEL) {
					r.push(`slave prostitute.`);
				} else {
					r.push(`public slut.`);
				}
			} else if (eventSlave.fetish === "humiliation") {
				r.push(`${He} 应该庆幸自己有喜欢被公开使用的癖好。热爱自己所做的事很重要，如果被人公开传来传去能让 ${him} 兴奋，那 ${he} 就会享受 ${his} 作为一名`);
				if (eventSlave.assignment === Job.WHORE || eventSlave.assignment === Job.BROTHEL) {
					r.push(`slave prostitute.`);
				} else {
					r.push(`public slut.`);
				}
			} else if (eventSlave.devotion > 50) {
				r.push(`${he}已经内化了${his}的角色并且想要做好，这很好。只要${he}想要好好表现并运用${himself}，你就相信${he}会继续进步，成为更好、更有价值的奴隶。`);
			} else if (eventSlave.devotion > 20) {
				r.push(`${His} 的服从值得称赞。你明白 ${he} 有时会为 ${his} 作为非自愿性对象的生活而挣扎。${He} 会学到更好的方法，随着 ${he} 的进步，只要 ${he} 听从你并尽 ${he} 最大努力，${his} 就会好起来。`);
			} else {
				r.push(`直白地描述${his}的处境：对${him}来说，最好的办法就是服从你并尽${his}最大努力。奴隶竭尽全力变得有用、有价值，并不真的会有什么吃亏的结果。尽${his}最大努力符合${his}的利益。`);
			}
			r.push(
				Spoken(eventSlave, `"Yes, ${Master},"`),
				`他们自动齐声附和。你转身离开。${eventSlave.slaveName}对你显然无处不在的顶层公寓感到有些意外，但提醒${himself}，你的指导似乎直截了当且真诚。${He}的<span class="trust inc">坚定了${his}对成为优秀${SlaveTitle(eventSlave)}意味着什么的理解</span>。`
			);
			eventSlave.trust += 5;
			r.toParagraph();
			return r.container();
		}

		function attractive() {
			const r = new SpacedTextAccumulator();
			const {himU, heU} = getNonlocalPronouns(V.seeDicks).appendSuffix('U');
			r.push(`奴隶们继续闲聊，直到${eventSlave.slaveName}感觉到一双`);
			if (V.PC.title === 1) {
				r.push(`strong`);
			} else {
				r.push(`firm, feminine`);
			}
			r.push(`双手抓住${his}的两侧`);
			if (eventSlave.belly >= 150000) {
				r.push(`${belly} distended`);
			} else if (eventSlave.weight > 95) {
				r.push(`fat`);
			} else if (eventSlave.belly >= 5000) {
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnancy-swollen`);
				} else if (eventSlave.bellyImplant >= 3000) {
					r.push(`implant-swollen`);
				} else {
					r.push(`${eventSlave.inflationType}-bloated`);
				}
			} else if (eventSlave.weight > 30) {
				r.push(`pudgy`);
			} else if (eventSlave.waist < -95) {
				r.push(`cartoonishly narrow`);
			} else if (eventSlave.muscles > 30) {
				r.push(`ripped`);
			} else if (eventSlave.waist < -10) {
				r.push(`wasp`);
			} else if (eventSlave.weight > 10) {
				r.push(`soft`);
			} else if (eventSlave.muscles > 5) {
				r.push(`toned`);
			} else if (eventSlave.weight >= -10) {
				r.push(`trim`);
			} else {
				r.push(`skinny`);
			}
			r.push(`腰部。${He} 身体一颤，却没有试图转身，在你双手向上游走时哆嗦起来`);
			if (eventSlave.weight > 130) {
				r.push(`垫在 ${his} 肋骨上的厚实软肉`);
			} else if (eventSlave.muscles > 30) {
				r.push(`包裹着 ${his} 肋骨的肌肉`);
			} else if (eventSlave.weight > 30) {
				r.push(`垫在${his}肋骨上的柔软皮肉`);
			} else {
				r.push(`${his} ribcage`);
			}
			r.push(`and forward`);
			if (eventSlave.boobs > 3000) {
				r.push(`进入由 ${his} 宽大乳房形成的柔软而沉重的凹陷处`);
			} else if (eventSlave.boobs > 300) {
				r.push(`托起 ${his} 的乳房`);
			} else {
				r.push(`将${him}扣在胸骨周围`);
			}
			r.push(`and pull ${him} back into your arms. The other slave watches silently, awaiting some cue as to whether ${heU}'她该加入进来，还是回去继续吃早餐; you give ${himU} a flick of your chin, and ${heU} turns away, leaving you with ${eventSlave.slaveName}, 在进食的奴隶之间拥抱着。`);
			r.toParagraph();
			r.push(`你在${his}耳边低语，说你觉得${he}很迷人，`);
			if (V.PC.dick !== 0) {
				r.push(`并指出${he}能感觉到${his}臀缝间的那份证据。你硬了，坚挺的阴茎正顶着${him}的后方。${He}倒吸一口气，微微挪动了一下，你把阴茎更紧地贴进${his}双腿与臀部之间的温暖处。`);
			} else {
				r.push(`并告诉${him}你能证明。你抓住${his}的一只手，把它拉到${him}身后、你们两人之间，让${him}摸到你的小穴。${He}因其湿润而倒吸一口气。`);
			}
			r.push(
				Spoken(eventSlave, `“像我这样的老奴隶，${Master}？”`),
				`${he}用微弱的声音重复着。你确认，像${him}这样的老奴隶，并告诉${him}，此刻，`
			);
			if (V.PC.dick !== 0 && (canDoVaginal(eventSlave) || canDoAnal(eventSlave))) {
				if (canDoVaginal(eventSlave)) {
					r.push(`你决定操${his}的小穴。${He}被这突如其来的粗话惊得一顿，尽管你的阴茎正抵在${his}外阴下端与${his}肛门之间的柔软皮肤上；当你用手引导自己进入${his}热情迎纳的通道时，${He}因骤然涌起的快感而颤抖起来。`);
					r.push(VCheck.Vaginal(eventSlave, 1));
				} else {
					r.push(`${his} 的屁股归你了。${He} 被这突如其来的粗俗话吓了一跳，尽管`);
					if (canHear(eventSlave)) {
						r.push(`hearing`);
					} else {
						r.push(`discovering`);
					}
					r.push(`那只正在抵着${his}屁股的公鸡很快就会进入里面，这似乎并不令人意外。${He}的公鸡们顺从地摆动着${his}的臀部，让你强行将阴茎插入${his}的肛门。`);
					r.push(VCheck.Anal(eventSlave, 1));
				}
				r.push(`你站着接受${him}，`);
			} else {
				r.push(`让像 ${him} 这样的奴隶口交听起来正合适。你把 ${him} 按到 ${his} 的膝盖上，然后`);
				if (V.PC.dick !== 0) {
					r.push(`把你的鸡巴推进${his}嘴里，`);
				} else {
					r.push(`将${his}的嘴对准你的阴道，`);
				}
				r.push(`从${him}身上取乐`);
				seX(eventSlave, "oral", V.PC, "penetrative");
			}
			r.push(`就在你那些正在吃早餐的奴隶中间，她们有的试图无视你，有的则带着欣赏的目光看着你，各依自己的天性。等你完事后，你`);
			if (V.PC.dick !== 0) {
				r.push(`把${him}转过来，亲吻${him}，`);
			} else {
				r.push(`把${him}拉起来站到${his}脚边，亲吻${him}，在${his}唇上尝到自己的味道，并`);
			}
			r.push(`确保${he}知道<span class="devotion inc">你欣赏${his}成熟的身体</span>，正如`);
			if (eventSlave.assignment === Job.WHORE || eventSlave.assignment === Job.BROTHEL) {
				r.push(`${his} customers do.`);
			} else {
				r.push(`your citizens do.`);
			}
			eventSlave.devotion += 5;
			r.toParagraph();
			return r.container();
		}
	}
};
