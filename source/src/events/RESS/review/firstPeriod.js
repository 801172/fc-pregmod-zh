App.Events.RESSFirstPeriod = class RESSFirstPeriod extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seeAge === 1,
		];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				(s) => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				(s) => s.actualAge < 18,
				(s) => s.devotion > 20,
				(s) => s.ovaries === 1,
				(s) => s.pubertyXX === 0,
				(s) => s.preg === 0,
				(s) => s.physicalAge + s.birthWeek / 52 >= s.pubertyAgeXX - 0.5,
			]
		];
	}

	get weight() {
		return 10;
	}

	execute(node) {
		const [slave] = this.actors.map(a => getSlave(a));
		const {His, He, he, his, him, himself, girl} = getPronouns(slave);
		let r = [];
		const {title: Master, say} = getEnunciation(slave);

		App.Events.drawEventArt(node, slave);

		r.push(
			App.UI.DOM.slaveDescriptionDialog(slave),
			`出现在你办公室门口，不确定${he}是否该打扰你。${He}跌跌撞撞地穿过门口，双手放在${his}`
		);
		if (slave.weight >= 95) {
			r.push(`fat belly,`);
		} else if (slave.belly >= 2000) {
			r.push(`bloated belly,`);
		} else if (slave.weight >= 30) {
			r.push(`chubby belly,`);
		} else {
			r.push(`flat belly,`);
		}
		r.push(`随后走上前，站到你的书桌前。${His}的胸口因惊慌的过度换气而起伏不定。可怜的${girl}不知为何吓坏了。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`你逼问${him}，为什么${he}会这样表现。`);
		if (canTalk(slave)) {
			r.push(
				Spoken(slave, `"My belly, ${Master},"`),
				`${he}抱歉地${say}。`,
				Spoken(slave, `"很疼，我也不知道为什么。最近才开始的。"`)
			);
		} else {
			r.push(`${He}用手势指向${his}的肚子，并解释说${he}感到一阵不寻常的疼痛。`);
		}
		r.push(`你查阅了${his}的记录，发现${he}很可能刚刚变成了女人。`);
		slave.pubertyXX = 1;
		slave.fertKnown = 1;
		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`解释${he}才刚成为女人`, justWoman));
		if (V.PC.dick !== 0 && slave.eggType === "human") {
			choices.push(new App.Events.Result(`说明这意味着什么`, demonstrate, (slave.vagina === 0) ? `此选项将夺走${his}的童贞` : null));
		}
		choices.push(new App.Events.Result(`告诉${him} ${he}只会更多地被从后面插入`, ass, (slave.anus === 0) ? `此选项将剥夺 ${his} 的肛门处女膜` : null));

		App.Events.addResponses(node, choices);


		function justWoman() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你告诉${him}，${he}只是正在经历${his}的第一次月经，${he}感到的疼痛完全正常。`);
			if (canTalk(slave)) {
				r.push(
					Spoken(slave, `"我——我现在是个女人了？${capFirstChar(Master)}，那——那意味着，我现在能怀孕了。"`),
					`${He} trails off.`
				);
			} else {
				r.push(`${He} 把 ${his} 的手放回 ${his} 的肚子上，${his} 脸上露出欣喜的神情。${He} 做了一个类似圆鼓鼓肚子的手势。`);
			}
			r.push(`${he}是否怀孕由你决定，但眼下你告诉${him}，${he}应该预期哪些变化，无论是身体内部还是${his}的身体。${slave.slaveName} <span class="trust inc">感激</span>你花时间解释${his}正在发育的身体。`);
			slave.trust += 5;
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function demonstrate() {
			const frag = new DocumentFragment();
			let r = [];
			let restoreChastity = false;
			if (slave.chastityVagina === 1) {
				r.push(`你解开${his}的贞操带，把它放到一旁，${his} ${canSee(slave) ? `eyes widening as ${he} watches` : `body stiffening as ${he} feels`} your movements.`);
				slave.chastityVagina = 0;
				restoreChastity = true;
			}
			r.push(`你告诉${him}，${he}刚成为女人，为了庆祝，你要让${him}怀上一个孩子。`);
			if (canTalk(slave)) {
				r.push(Spoken(slave, `"可我自己还是个孩子，${Master}，我还不能怀孕！"`));
				r.push(`你告诉${him}，在本周之前，那确实会是真的。然而，既然${he}已经变得能生育了，现在是时候让${he}学习${his}的身体是用来做什么的了。`);
			} else {
				r.push(`${He} 倒吸一口气，一只手抚过 ${his} 肚子。`);
				r.push(`你告诉${him}，${he}已经具备了生育能力，现在是时候让${he}明白${his}的身体是用来做什么的了。`);
			}
			r.push(`你引导${him}到沙发旁，让${him}仰躺在${his}的背上，以便你能进入${him}。${He}在${he}感觉到你的阴茎进入${his}时崩溃了。`);
			if (slave.vagina === 0) {
				r.push(`delightfully tight, virgin`);
			} else if (slave.vagina === 1) {
				r.push(`deliciously tight`);
			} else if (slave.vagina === 2) {
				r.push(`well experienced`);
			} else {
				r.push(`fucked-out`);
			}
			r.push(`阴户。${His} 新的欲望让 ${him} 伸手抱住 ${himself} 靠近你，`);
			if (slave.boobs < 600) {
				r.push(`${his}适中的乳房让${him}能面对面地紧贴着你，同时你进入${him}。`);
			} else if (slave.boobs < 10000) {
				r.push(`${his}丰满的胸部在你身下形成柔软的垫子，你正接受着${him}。`);
			} else {
				r.push(`${his} 巨大的乳房阻止了 ${him} 把 ${himself} 带得太靠近你，当你在与 ${him} 交配时。`);
			}
			slave.devotion += 5;
			slave.preg = 1;
			slave.pregWeek = 1;
			slave.pregSource = SID.PC;
			slave.pregType = setPregType(slave);
			WombImpregnate(slave, slave.pregType, SID.PC, 1);
			discoverPregnancy(slave);
			r.push(`${He}极为享受${himself}，但${he}再次失控，当${he}感觉到你的精液在${him}里时，意识到${he} ${slave.pregKnown === 1 ? `will` : `might`} 在接下来的几个月里发现 ${himself} 怀上你的孩子而肚子一天天大起来。`);
			r.push(`${He} has become <span class="devotion inc">more submissive</span> to your will now that ${his} very first egg has been <span class="${slave.pregKnown === 1 ? `pregnant` : ``}">fertilized by ${his} ${getWrittenTitle(slave)}.</span>`);
			r.push(VCheck.Vaginal(slave, 1));

			if (restoreChastity) {
				r.push(`事情办完后，你把 ${his} 的贞操带放回原处，然后才允许 ${him} 离开你的办公室。`);
				slave.chastityVagina = 1;
			}

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function ass() {
			const frag = new DocumentFragment();
			let r = [];
			if (slave.chastityAnus === 1 && slave.chastityVagina === 1) { // double chastity, remove anal
				r.push(`你迅速解锁并取下${his}的肛门贞洁带。${He}在${his}的后门突然感受到自由时发出了一声惊呼。`);
			} else if (slave.chastityAnus === 1) { // anal chastity, swap for vaginal
				r.push(`几个迅速的动作，你取下${his}的肛门贞操带，换上一条包裹住${his}阴道的贞操带。${He}倒吸一口气，因为${he}感觉到它紧紧贴住${his}的阴部。`);
			} else if (slave.chastityVagina === 1) { // vaginal chastity, don't remove
				r.push(`You bring your hand to ${his} 贞操带，夸张地假装你可能会将其取下，随后又“重新考虑”并把你的手抽回。`);
			} else { // no chastity, give vaginal
				r.push(`你迅速掏出一条贞操带，把它锁在 ${him}. ${He} gasps as ${he} feels it hug close to ${his} 小穴。`);
			}
			r.push(`You explain that ${he} 刚刚成为女人，因此，她将一直被人从后面干，直到您决定是时候让她成为 ${him} to become pregnant.`);
			if (canTalk(slave)) {
				r.push(Spoken(slave, `"你不想让我怀孕，${Master}？"`));
			} else {
				r.push(`${He} rubs a hand across ${his} 胃里。`);
			}
			r.push(`你把 ${him} over to the couch, set ${him} on your lap, and teasingly call ${him} a buttslut. Every so often you graze a finger around ${his} chastity belt, noting how much ${his} body wants you in ${him}, 但你只有在那个可怜过度兴奋的奴隶`);
			if (canTalk(slave)) {
				r.push(
					`${say}s,`,
					Spoken(slave, `"我再也受不了了，${Master}！请让我怀孕！"`)
				);
			} else {
				r.push(`开始用可怜的手势卑微地乞求你插入 ${him}.`);
			}
			r.push(`You snicker, but remind ${him} that no matter how much ${he} wants to be knocked up, ${his} belt will direct all the dicks ${he} takes into ${his} rear. You line up and insert your`);
			if (V.PC.dick === 0) {
				r.push(`strap-on`);
			} else {
				r.push(`cock`);
			}
			r.push(`with ${his} ass and begin fucking ${him}, all the while reminding ${him} that ${he} will not be getting pregnant. When ${he} finally orgasms,`);
			if (V.PC.dick === 0) {
				r.push(`${his} unabashed enjoyment`);
			} else {
				r.push(`the strength of ${his} spasming sphincter`);
			}
			r.push(`sends you over as well. ${He}'s left in a confused haze; ${his} body tells ${him} to get pregnant, but you tell ${him} to take it anally. ${He} <span class="devotion inc">sides with your decision</span> 并发誓要做你的肛交荡妇。`);
			if (slave.fetish === Fetish.NONE) { // TODO: text and the original "coral" color suggests fetish loss here, perhaps pregnancy.
				r.push(`<span class="fetish loss">Overcoming ${his} 因肛交而产生成为母亲的冲动 ${him} to become a buttslut.</span>`);
				slave.fetish = "buttslut";
				slave.fetishStrength = 10;
			}
			slave.devotion += 5;
			slave.chastityVagina = 1;
			slave.chastityAnus = 0;
			r.push(VCheck.Anal(slave, 1));

			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
