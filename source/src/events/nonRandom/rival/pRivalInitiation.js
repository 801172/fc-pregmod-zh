App.Events.PRivalInitiation = class PRivalInitiation extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.rival.state === 3,
			() => !!getSlave(V.rival.ID)
		];
	}

	execute(node) {
		V.rival.state = 5;
		const slave = getSlave(V.rival.ID);
		const {
			He, His,
			he, him, his, himself
		} = getPronouns(slave);
		App.Events.addParagraph(node, [
			`这是特殊的一周，你胜利的一周。`,
			App.UI.DOM.slaveDescriptionDialog(slave),
			`等待你的宠幸。你当然可以对${him}做你通常对奴隶做的一切。你也可以做些特别的事来纪念这个场合。`
		]);
		const choices = [];
		choices.push(new App.Events.Result(`强迫${him}与你一起进行公关巡游`, tour));
		choices.push(new App.Events.Result(`让 ${him} 当众用嘴服侍你的其他奴隶`, serveSlaves));
		if (slave.anus === 0) {
			choices.push(new App.Events.Result(`把${his}的屁眼开发好，再让公众使用它`, breakAss));
		}
		if (slave.balls > 0 && slave.boobs > 300 && V.seeExtreme === 1) {
			choices.push(new App.Events.Result(`Publicly geld ${him}`, geld));
		}
		if (isFertile(slave, !fertKnown(slave)) && !isMenstruating(slave) && V.seePreg === 1) {
			choices.push(new App.Events.Result(`让公众使${him}受孕`, publicImpreg));
		}
		App.Events.addResponses(node, choices);

		delete V.rival.ID;

		/** @returns {DocumentFragment} */
		function tour() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`尽管${he}以${his}全心恨着你，${he}却比大多数人更清楚不服从的奴隶会有什么下场。因此，当你向${him}讲述你的公关计划时，${he}甚至还没等你说出威胁就答应服从。${He}发现${himself}身穿漂亮的晚礼服，陪你前往生态建筑中最上等的场所。你们两人吃了一顿沉默得情有可原的饭，围观的人越来越多，都来色眯眯地盯着这位败落后沦为奴隶的奴隶主。在你预先约定的信号下，${he}站起身，迅速脱光衣服，俯下身`);
			if (hasBothLegs(slave)) {
				r.push(`${his} knees,`);
			} else {
				r.push(`the ground,`);
			}
			r.push(`and`);
			if (V.PC.dick !== 0) {
				r.push(`sucks you off`);
				if (V.PC.vagina !== -1) {
					r.push(`and`);
				}
			}
			if (V.PC.vagina !== -1) {
				r.push(`eats you out`);
			}
			r.push(
				r.pop() + ".",
				`这种公开羞辱让${him}走上了<span class="hotpink">服从</span>的道路，并成为<span class="green">自由都市的谈资。</span>`
			);
			slave.devotion += 4;
			seX(slave, "oral", V.PC);
			repX(2500, "event", slave);
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function serveSlaves() {
			const frag = new DocumentFragment();
			let r = [];
			const {
				his2, him2,
			} = getPronouns(getSlaves().atIndex(1).value).appendSuffix("2");
			r.push(`${getSlaves().atIndex(0).value.slaveName}将${him}带到生态建筑最大的中庭，迫使${him}`);
			if (hasBothLegs(slave)) {
				r.push(`${his} knees,`);
			} else {
				r.push(`the ground,`);
			}
			r.push(`而且，在整个生态建筑群的众目睽睽之下，口奸了某个直到这周还是奴隶主的人 ${himself}. Behind them, ${getSlaves().atIndex(1).value.slaveName} is standing ready for ${his2} 转过身，你其他的所有奴隶都站在后面 ${him2}. Public opinion is divided; the precedent is universally agreed to be bad, but the punishment is generally thought to be terrible and deserved. Your slaves, however, are almost insufferably <span class="hotpink">pleased with you</span> for forcing ${slave.slaveName}, 他们仍将其视为奴隶主，来取悦他们。`);
			getSlaves().forEach(s => {
				seX(slave, "oral", s);
				s.devotion += 10;
			});
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function breakAss() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`${slave.slaveName}至今一直相当体面，但当${he}被锁在枷锁中、${his}屁股高高翘起时，${slave.slaveName}崩溃了。${His}的抽泣变成了尖叫，因为${his}一生中第一次，${he}感受到被充分润滑的灼烧感`);
			if (V.PC.dick !== 0) {
				r.push(`cockhead`);
			} else {
				r.push(`strap-on`);
			}
			r.push(`forcing its way past ${his} virgin sphincter. Raping a virgin anus is not a new pleasure for you, but the usual shrieking, struggling and spasming is all the sweeter this time. <span class="green">Half the arcology</span> has used ${his} <span class="health dec">poor injured butthole</span> by the end of the day; ${he} <span class="gold">is learning to fear you,</span> and hates you <span class="mediumorchid">even more</span> if possible.`);
			slave.devotion -= 4;
			slave.trust -= 5;
			slave.anus = 3;
			seX(slave, "anal", "public", "penetrative", 47);
			repX(2500, "event", slave);
			healthDamage(slave, 10);
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {string} */
		function geld() {
			slave.devotion -= 50;
			slave.trust -= 50;
			slave.balls = 0;
			repX(2500, "event", slave);
			healthDamage(slave, 10);
			return `你宣布，既然${slave.slaveName}花了那么多钱和精力用昂贵激素把${himself}变成女孩，你将采取一项技术含量较低的手段，让${him}在这方面更进一步。一场自动手术在公众面前进行，民众得以欣赏一对非常大的睾丸被现代外科技术高效摘除的极具教育意义的景象。不同寻常的是，${he}没有接受全身麻醉，而是只用了局部止痛药，并被要求通过显示器观看，令${his}感到<span class="gold">愤怒</span>与<span class="mediumorchid">恐惧</span>。当烧灼器封住${his}硕大阴囊曾经垂挂的手术部位时，<span class="green">掌声</span>响起。${His}的阴茎看起来已经软了些。`;
		}

		/** @returns {string} */
		function publicImpreg() {
			if (isFertile(slave)) {
				knockMeUp(slave, 100, 2, SID.CITIZEN);
			}
			slave.devotion -= 15;
			repX(2500, "event", slave);
			const r = [];
			if (slave.mpreg === 1) {
				slave.anus = 3;
				seX(slave, "anal", "public", "penetrative", 47);
			} else {
				slave.vagina = 3;
				seX(slave, "vaginal", "public", "penetrative", 47);
			}
			r.push(`你宣布，既然${slave.slaveName}破坏了生态建筑，${he}将在重建中发挥主导作用。${He}将为此替代一名在暴力事件中丧生的居民——通过孕育一名将由集体受孕的新奴隶。羞耻与<span class="mediumorchid">恐惧</span>，以及${his}作为繁殖牲畜的未来，向${him}真切袭来：${he}被绑在椅子上，${his}双腿张开。很快，液体顺着${his} <span class="lime">被彻底操透的${slave.mpreg === 1 ? 流下`ass` : `pussy`}</span> to pool on the floor beneath ${him}.`);
			if (fertKnown(slave) && V.pregnancyKnown === 0) {
				r.push(`现代医学成像技术实时展示了${his}的卵子最后一次与一群精子进行的殊死搏斗，这些画面被投射到大屏幕上。`);
			}
			return r.join(` `);
		}
	}
};
