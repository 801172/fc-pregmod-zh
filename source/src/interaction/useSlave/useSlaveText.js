// cSpell:ignore Ahhh, Ahhhmmm, Aiii, Aiiii, gooood, grffh, Haah, Hehe, Hmmmm, Hmph, kffph, mmmh, Mmmmwah, MMPHH, Mnhh
// cSpell:ignore Ohhh, Ohhhh, Oohhh, Oohhhh, Oooh, Tmph

App.UI.SlaveInteract.useSlave.contextualText = {
	/** @param {FC.SlaveState} slave */
	keepKissing(slave) {
		const {he, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你的嘴唇一直贴着${his}，捕捉到一点舌头，引得一声轻哼，而${he}也以爱意回应。`;
		} else if (slave.devotion > 20) {
			return `Continue kissing test 2`;
		} else if (slave.devotion > -20) {
			return `Continue kissing test 3`;
		} else {
			return `Continue kissing test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	stopKissing(slave) {
		const {his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你移开嘴唇。${his}微张的嘴里漏出一声渴望的轻吟。`;
		} else if (slave.devotion > 20) {
			return `Stop kissing test 2`;
		} else if (slave.devotion > -20) {
			return `Stop kissing test 3`;
		} else {
			return `Stop kissing test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	keepFucking(slave) {
		const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你继续在${him}体内进进出出，尽情享受，而${his}渴求的呻吟声不断鼓励着你。`;
		} else if (slave.devotion > 20) {
			return `Continue fucking test 2`;
		} else if (slave.devotion > -20) {
			return `Continue fucking test 3`;
		} else {
			return `Continue fucking test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	holdDown(slave) {
		const {he, him} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你专横的本能接管了你，你将${him}压在身下，更加猛烈地fuck ${him}——尽管${he}不需要提醒你谁在掌控局面。`;
		} else if (slave.devotion > 20) {
			return `Hold down test 2`;
		} else if (slave.devotion > -20) {
			return `Hold down test 3`;
		} else {
			return `Hold down test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	stopFucking(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你从${slave.slaveName}体内抽出，以便使用你的${V.PC.dick !== 0 ? `dick` : `strapon`} somewhere else.`;
		} else if (slave.devotion > 20) {
			return `Stop fucking test 2`;
		} else if (slave.devotion > -20) {
			return `Stop fucking test 3`;
		} else {
			return `Stop fucking test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	continueOral(slave) {
		const {He, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `${slave.slaveName} continues serving you with ${his} mouth, licking ${his} tongue ${V.PC.dick !== 0 ? `up and down your hard shaft` : `over your aroused petals`}。${He}偶尔会抬起头看着你，${his}的眼中满是爱意。`;
		} else if (slave.devotion > 20) {
			return `continueOral test 2`;
		} else if (slave.devotion > -20) {
			return `continueOral test 3`;
		} else {
			return `continueOral test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	holdHeadDown(slave) {
		const {He, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你抓住${slave.slaveName}的头，强行把它按到你的${V.PC.dick !== 0 ? `cock` : `pussy`}。${He}有些惊讶，但很快就接受了${his}应有的位置。`;
		} else if (slave.devotion > 20) {
			return `低头测试 2`;
		} else if (slave.devotion > -20) {
			return `低头测试 3`;
		} else {
			return `低头测试 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	stopOral(slave) {
		const {he, him} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你已经受够了${slave.slaveName}的嘴。你叫${him}停下，${he}顺从地照做，等待你享用。`;
		} else if (slave.devotion > 20) {
			return `continueOral test 2`;
		} else if (slave.devotion > -20) {
			return `continueOral test 3`;
		} else {
			return `continueOral test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	cumOnFace(slave) {
		const {He, him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `${V.PC.dick !== 0 ? `你把阴茎放在……前面 ${slave.slaveName}'的脸并用力撸动。 ${He} opens ${his} mouth and sticks out ${his} tongue, ready to receive your load. Feeling yourself pass the point of no return, you groan as you shoot jets of cum all over ${him}, coating ${his} face pearly white. ${He} 微笑着舔了一点。` : `You move your pussy above ${his} face and rub vigorously. ${He} opens ${his} mouth and sticks out ${his} tongue, occasionally lapping up at your pussy to help you along. Feeling yourself pass the point of no return, you gasp as you orgasm and squirt all over ${him}. ${He} is delighted.`} `;
		} else if (slave.devotion > 20) {
			return `Player cum on face 2`;
		} else if (slave.devotion > -20) {
			return `Player cum on face 3`;
		} else {
			return `Player cum on face 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	cumInMouth(slave) {
		const {He, he, him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `${V.PC.dick !== 0 ? `你告诉 ${slave.slaveName} that you're going to finish in ${his} 当你感觉自己快要高潮时，用嘴。 ${He} responds by speeding up, pushing you past the edge. You keep a hand on the back of ${his} head as you orgasm; ${he} doesn't抗议，轻松地将所有精液吞入${his}口中。当你're finished, and ${he} 抬头看着你，咽了下去，炫耀似的 ${his} empty mouth with a smile.` : `${slave.slaveName}'的嘴和舌头在你的阴蒂上感觉太好了，现在你不想停止。你告诉${him}继续，并且你说're close; ${he} 以新的活力回应，把你推过了高潮的边缘。 ${He} 在你尖叫着度过高潮时，像个听话的奴隶一样继续舔着，并且 ${he} looks happy when ${he} 事后看到你满足的表情。`}`;
		} else if (slave.devotion > 20) {
			return `玩家精液在口中 2`;
		} else if (slave.devotion > -20) {
			return `玩家精液在口中 3`;
		} else {
			return `玩家精液在口中 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	cumInPussy(slave) {
		const {He, he, him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `${slave.slaveName} 的 ${slave.preg === 0 ? `fertile ` : ``}小穴的感觉太好了，让你没法射到别处，所以你只能忍着 ${him} close and fuck ${him} faster; ${he} knows exactly what's coming. ${He} 用甜蜜的亲吻和爱慕的目光鼓励你，但当 ${he} gets even tighter by contracting ${his} slit around your cock, you can't hold out any longer. With a roar, you blow your load deep inside ${his} pussy, filling ${him} up to the brim. ${He} gasps with delight, never breaking ${his} 在你经历那美妙的高潮时，用爱慕的目光与你对视。 ${He} 当你终于结束时，她满含爱意地吻你，你抽身而出，露出珍珠般白色的精液正从 ${his} 小穴。 ${slave.preg === 0 ? `You smile at the thought that <span class="lime">${he} may already be pregnant.</span>` : ``}`;
		} else if (slave.devotion > 20) {
			return `玩家精液在阴道中 2`;
		} else if (slave.devotion > -20) {
			return `玩家精液在阴道中 3`;
		} else {
			return `玩家精液在阴道中 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	cumInAnus(slave) {
		const {He, he, him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `You decide to finish inside ${slave.slaveName}'s ${slave.mpreg && slave.preg === 0 ? `fertile ` : ``}屁眼，你抽插着${him}。${He}在你拍打${his}的屁股时倒吸一口气，你加快了速度，表明你快到了。${He}在你的鸡巴上摇晃${his}的屁股，回头对你微笑，希望${he}能满足你的欲望。没过多久你就冲过边缘，射进${him}深处。你抽出来观察你的杰作：一小股精液从${his}被干透的屁股里流出。${He}咯咯笑着，调皮地扭了扭。${slave.mpreg && slave.preg === 0 ? `You smile at the thought that <span class="lime">${he} may already be pregnant.</span>` : ``}`;
		} else if (slave.devotion > 20) {
			return `Player cum in ass 2`;
		} else if (slave.devotion > -20) {
			return `Player cum in ass 3`;
		} else {
			return `Player cum in ass 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	makeSlaveCum(slave) {
		const {He, he, him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你决定奖励${slave.slaveName}一个高潮。${slave.dick > 0 ? `You stroke ${his} cock with your hand, feeling ${him} get ever harder. ${He} is very aroused, so it doesn'不会太久，${he}就达到高潮，射出精液洒满地面，手上也沾了一些。满足后，${he}'已准备好，并渴望取悦你。` : `You rub ${his} pussy, flicking your fingers over ${his} soft petals${slave.clit >= 0 ? ` and ${his} clit,` : `,`} rapidly bringing ${him} to orgasm. ${He} gasps as ${his} body convulses with pleasure and ${his} 小穴流出些许爱液。 ${He}'已满足，并渴望取悦你。`}`;
		} else if (slave.devotion > 20) {
			return `Make slave cum 2`;
		} else if (slave.devotion > -20) {
			return `Make slave cum 3`;
		} else {
			return `Make slave cum 4`;
		}
	},
};

App.UI.SlaveInteract.useSlave.faceText = {
	/** @param {FC.SlaveState} slave */
	regularKiss(slave) {
		const {him} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `${slave.slaveName} 当你抽身时，她朝你飞快地笑了笑 ${him} in and kiss ${him} on the lips.`;
		} else if (slave.devotion > 20) {
			return `Face test regular 2`;
		} else if (slave.devotion > -20) {
			return `Face test regular 3`;
		} else {
			return `Face test regular 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	passionateKiss(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你拉 ${slave.slaveName} 贴近并热烈地接吻，舌头交缠在一起。`;
		} else if (slave.devotion > 20) {
			return `Face test passionate 2`;
		} else if (slave.devotion > -20) {
			return `Face test passionate 3`;
		} else {
			return `Face test passionate 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	intimateKiss(slave) {
		const {He, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `You gently embrace, showering ${slave.slaveName} 一边温柔地亲吻，一边深情地凝视着 ${his} 目光。 ${He} happily returns the favor.`;
		} else if (slave.devotion > 20) {
			return `Face test intimate 2`;
		} else if (slave.devotion > -20) {
			return `Face test intimate 3`;
		} else {
			return `Face test intimate 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	slaveGivesOral(slave) {
		const {his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `${slave.slaveName} eagerly ${V.PC.dick !== 0 ? `takes your cock in ${his} mouth, occasionally swirling ${his} 舌头缠绕着你的顶端，抬头望进你的眼睛，无私地给予快感。` : `俯下身为你口交，舔舐着你的小穴，偶尔抬头望进你的眼睛，无私地让你感觉非常舒服。`} 你享受着，不禁发出一声呻吟 ${his} ministrations.`;
		} else if (slave.devotion > 20) {
			return `Face test slave oral 2`;
		} else if (slave.devotion > -20) {
			return `Face test slave oral 3`;
		} else {
			return `Face test slave oral 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	playerGivesOral(slave) {
		const {he, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `${slave.dick ? `You wrap your mouth around ${slave.slaveName}'s dick, ` : `You bury your face in ${slave.slaveName}'s crotch, `} eliciting grateful moans as ${he} enjoys ${his} treat.`;
		} else if (slave.devotion > 20) {
			return `Face test player oral 2`;
		} else if (slave.devotion > -20) {
			return `Face test player oral 3`;
		} else {
			return `Face test player oral 4`;
		}
	},
};

App.UI.SlaveInteract.useSlave.chestText = {
	/** @param {FC.SlaveState} slave */
	grope(slave) {
		const {he, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `${slave.boobs >= 300 ? `You wrap your hands around ${slave.slaveName}'柔软的胸部，揉捏抚摸着, ` : `You run your hands over ${his} chest `} and ${he} gasps slightly.`;
		} else if (slave.devotion > 20) {
			return `Chest test grope 2`;
		} else if (slave.devotion > -20) {
			return `Chest test grope 3`;
		} else {
			return `Chest test grope 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	lick(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你用嘴包住${slave.slaveName}的乳头，用舌头轻舔并环绕它，来回交替。你感觉到它们在你的口中逐渐变硬。`;
		} else if (slave.devotion > 20) {
			return `Chest test lick 2`;
		} else if (slave.devotion > -20) {
			return `Chest test lick 3`;
		} else {
			return `Chest test lick 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	suck(slave) {
		const {his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你用嘴唇包裹住 ${slave.slaveName} 的乳头，吸吮着它们，感受到它们变硬了。${slave.lactation >= 1 ? `很快，你便成功从 ${his} lactating ${slave.boobs >= 300 ? `boobs` : `chest`}.` : ``}`;
		} else if (slave.devotion > 20) {
			return `Chest test suck 2`;
		} else if (slave.devotion > -20) {
			return `Chest test suck 3`;
		} else {
			return `Chest test suck 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	bite(slave) {
		// const {He, him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `感觉冒险，你用牙齿夹住一个乳头并狠狠咬下。${slave.slaveName}高兴地尖叫起来。`;
		} else if (slave.devotion > 20) {
			return `Chest test bite 2`;
		} else if (slave.devotion > -20) {
			return `Chest test bite 3`;
		} else {
			return `Chest test bite 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	slaveSucksTits(slave) {
		const {he, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你命令${slave.slaveName}去吸吮你的乳房，而${he}开始热情地这么做，一次用${his}的嘴唇包裹住你的一个乳头。你放松下来，享受${his}的抚慰。`;
		} else if (slave.devotion > 20) {
			return `Chest test bite 2`;
		} else if (slave.devotion > -20) {
			return `Chest test bite 3`;
		} else {
			return `Chest test bite 4`;
		}
	},

};

App.UI.SlaveInteract.useSlave.crotchText = {
	/** @param {FC.SlaveState} slave */
	gropePussy(slave) {
		const {He, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你把手伸向${slave.slaveName}的胯间，发现那里已经湿了。${He}在你用手指抚过${his}柔软的花瓣时倒吸一口气。`;
		} else if (slave.devotion > 20) {
			return `Groping pussy test 2`;
		} else if (slave.devotion > -20) {
			return `Groping pussy test 3`;
		} else {
			return `Groping pussy test 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	gropeDick(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你用手握住${slave.slaveName}的阴茎，感觉它在你的抚摸下越来越硬。`;
		} else if (slave.devotion > 20) {
			return `Groping dick test 2`;
		} else if (slave.devotion > -20) {
			return `Groping dick test 3`;
		} else {
			return `Groping dick test 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	gropeAss(slave) {
		const {He, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你把手伸到后面，抓住${slave.slaveName}的屁股。${He}在你双手撩人地贴近${his}的肛门时颤抖起来。你的手在${his}柔软的臀部上移动，偶尔轻轻拍打一下。`;
		} else if (slave.devotion > 20) {
			return `Groping ass test 2`;
		} else if (slave.devotion > -20) {
			return `Groping ass test 3`;
		} else {
			return `Groping ass test 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	fingerPussy(slave) {
		const {he, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `当你把手进一步移到${slave.slaveName}的裆部时，${he}为你分开${his}的腿，让你的手指接触到${his}的阴道。你轻轻将一根手指插入${his}非常湿润的通道，而${he}在你抚摸${his}的内壁时发出了一种非常可爱的声音。`;
		} else if (slave.devotion > 20) {
			return `Fingering pussy test 2`;
		} else if (slave.devotion > -20) {
			return `Fingering pussy test 3`;
		} else {
			return `Fingering pussy test 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	fingerAnus(slave) {
		const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `Your hands move towards ${slave.slaveName}'s anus, and you can feel ${him} holding ${his} breath in anticipation. You run a finger around ${his} puckered asshole before pushing it inside; you can feel ${him} 紧紧收缩包裹着你，逐渐适应了这份侵入。`;
		} else if (slave.devotion > 20) {
			return `Fingering anus test 2`;
		} else if (slave.devotion > -20) {
			return `Fingering anus test 3`;
		} else {
			return `Fingering anus test 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	takeVirginity(slave) {
		const {He, he, him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `是时候让${slave.slaveName}变成一个 ${slave.genes === "XX" ? `woman` : `proper femboy`}。当你描述打算对 ${him} 做的事时，${He} 既紧张又兴奋，而 ${he} 像听话的性奴隶一样顺从地点了点头。你们调整好位置，好让你的 ${V.PC.dick !== 0 ? `rock hard cock` : `large strapon`} is lined up with ${his} pussy and gently tease ${his} soft, wet folds. Before long, you begin to gently push your length inside ${him}. ${He} gasps as ${he} feels you inside ${his} extremely tight opening for the very first time. You gradually apply more force, and ${he} 当你挤过去时痛苦地尖叫 ${his} hymen and <span class="virginity loss">deflower ${him}.</span> You slowly start thrusting, and ${he} begins to enjoy ${his} very first time getting fucked. It doesn't take long before <span class="devotion inc">${he}'s begging you for more.</span>`;
		} else if (slave.devotion > 20) {
			return `Fuck pussy test 2`;
		} else if (slave.devotion > -20) {
			return `Fuck pussy test 3`;
		} else {
			return `Fuck pussy test 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	fuckPussy(slave) {
		const {He, he, him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你排队${V.PC.dick !== 0 ? `rock hard cock` : `large strapon`} 用 ${slave.slaveName} 的小穴。你用顶端挑逗着 ${his} 的花瓣，${He} 已经湿得滴下水来，却你还是迫不及待地将自己的长度深深顶入 ${him} 体内。${He} 喘息着呻吟，${his} ${slave.vagina < 3 ? `tight` : `loose`} 阴道被撑开以容纳你。${he} 微笑着点头，表示 ${he} 已经准备好了，于是你开始抽送。${V.PC.dick !== 0 ? `${He} 感觉非常舒服，你在做爱的过程中忍不住发出了一两声呻吟。` : ``}`;
		} else if (slave.devotion > 20) {
			return `Fuck pussy test 2`;
		} else if (slave.devotion > -20) {
			return `Fuck pussy test 3`;
		} else {
			return `Fuck pussy test 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	takeAnalVirginity(slave) {
		const {He, he, him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `现在是时候让${slave.slaveName}用${his}的屁股来取悦${his} ${getWrittenTitle(slave)}了。你摆好你的${V.PC.dick !== 0 ? `dick` : `strapon`} behind ${his} virgin asshole. ${He} knows there's no escape from your desires, so ${he} nods with nervous acceptance. You slowly but surely push yourself into ${his} very tight backdoor; ${he} 因涌遍全身的新奇感觉而呻吟、喘息 ${his} body as you stretch ${him} out. Soon enough, you've pushed yourself up to the hilt, and you can feel ${his} anal sphincter <span class="virginity loss">第一次被侵入，正在慢慢适应。</span> You slowly start fucking ${his} ass, and you catch ${him} looking back at you, <span class="devotion inc">hopeful you're satisfied using ${him}.</span>`;
		} else if (slave.devotion > 20) {
			return `Fuck asshole test 2`;
		} else if (slave.devotion > -20) {
			return `Fuck asshole test 3`;
		} else {
			return `Fuck asshole test 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	fuckAnus(slave) {
		const {He, he, him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你调整身体，让你的${V.PC.dick !== 0 ? `dick` : `strapon`} up with ${slave.slaveName}'s ${slave.anus < 2 ? `tight` : `loose`} 肛门。${He} 有些紧张地点点头，示意你可以开始了。${slave.anus < 2 ? `It takes some time, since ${he}'紧得厉害，但你仍一点点挤了进去, ${his} 肛门括约肌紧紧箍着你。` : `你的 ${V.PC.dick !== 0 ? `dick` : `strapon`} goes in with ease, since ${his} 肛门很松，但仍然相当享受。`} 你开始在 ${him} 体内进进出出，享受着快感，而 ${he} 偶尔因不适而倒吸一口气——但还不足以让 ${him} 不对你微笑，${him} 很高兴看到你乐在其中。`;
		} else if (slave.devotion > 20) {
			return `Fuck asshole test 2`;
		} else if (slave.devotion > -20) {
			return `Fuck asshole test 3`;
		} else {
			return `Fuck asshole test 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	sixtyNine(slave) {
		const {He, he, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你躺下，把${slave.slaveName}安置在你脸上方，同时${he}把头移到你的胯部。${He}急于取悦你，立刻开始干活，${V.PC.dick !== 0 ? `taking your cock in ${his} mouth` : `pleasing your pussy with ${his} mouth`}。当你回敬 ${he} 时，${he} 对着你呻吟，让你的快感更加强烈。`;
		} else if (slave.devotion > 20) {
			return `69 test 2`;
		} else if (slave.devotion > -20) {
			return `69 test 3`;
		} else {
			return `69 test 4`;
		}
	}
};

App.UI.SlaveInteract.useSlave.generalText = {
	/** @param {FC.SlaveState} slave */
	dance(slave) {
		const {He, he, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你播放了一些情色音乐，让${slave.slaveName}为你跳舞。${He}高兴地顺从了，渴望用${his}的身体取悦你。${He}熟练地扭动着${his}的臀部和屁股，${slave.boobs >= 300 ? ` ${his} boobs jiggle with every move, ` : ``}而且${he}几乎从不移开与你对视的目光。${He}最后以一段大腿舞收尾，将${his}臀部在你胯间来回磨蹭，同时回头诱惑地看着你。${V.PC.dick !== 0 ? `You're sure ${he} can feel your erection on ${his} 臀部。 ` : ``}${He} 结束时跪在地板上，满含爱意地仰望着你的眼睛。`;
		} else if (slave.devotion > 20) {
			return `Dance test 2`;
		} else if (slave.devotion > -20) {
			return `Dance test 3`;
		} else {
			return `Dance test 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	striptease(slave) {
		const {He, he, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你命令 ${slave.slaveName} to perform a striptease. ${He} complies with a smile, running ${his} hands all over ${his} body, slowly and sensually removing ${his} clothing piece by piece. You're treated to every angle of ${his} body, and by the end ${he} 赤身裸体，而你非常兴奋。`;
		} else if (slave.devotion > 20) {
			return `Striptease test 2`;
		} else if (slave.devotion > -20) {
			return `Striptease test 3`;
		} else {
			return `Striptease test 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	pushDown(slave) {
		const {He, he, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `You put a hand on ${slave.slaveName}'s shoulder; as if ${he} can sense your thoughts, ${he} 你还没来得及推，她就跪了下来。 ${He} looks up at you on ${his} 膝盖着地，眼中满是爱慕。`;
		} else if (slave.devotion > 20) {
			return `Push down test 2`;
		} else if (slave.devotion > -20) {
			return `Push down test 3`;
		} else {
			return `Push down test 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	pullUp(slave) {
		const {He, him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你告诉 ${him} to get up. ${He} complies without delay and stands with ${his} hands held in front of ${him}, awaiting your desire.`;
		} else if (slave.devotion > 20) {
			return `Pull up test 2`;
		} else if (slave.devotion > -20) {
			return `Pull up test 3`;
		} else {
			return `Pull up test 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	standUp(slave) {
		if (slave.devotion > 50) {
			return `You stand back up.`;
		} else if (slave.devotion > 20) {
			return `You stand back up.`;
		} else if (slave.devotion > -20) {
			return `You stand back up.`;
		} else {
			return `You stand back up.`;
		}
	},

	/** @param {FC.SlaveState} slave */
	pushAway(slave) {
		const {He, him} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `You let go of ${him}. ${He} 显然很不情愿离开你的怀抱。`;
		} else if (slave.devotion > 20) {
			return `Push away test 2`;
		} else if (slave.devotion > -20) {
			return `Push away test 3`;
		} else {
			return `Push away test 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	pullClose(slave) {
		const {He, he, him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你环抱住 ${slave.slaveName} and pull ${him} in close. ${He} leans into the embrace, pushing ${his} body as close to you as ${he} can manage.`;
		} else if (slave.devotion > 20) {
			return `Pull in test 2`;
		} else if (slave.devotion > -20) {
			return `Pull in test 3`;
		} else {
			return `Pull in test 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	putOnLap(slave) {
		const {He, he, him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你一把 ${slave.slaveName} by the waist and guide ${him} onto your lap. ${He} giggles with delight${V.PC.dick !== 0 ? ` and wiggles ${his} butt on your crotch once ${he}'已经就位，让你的勃起更加坚硬。` : `.`}`;
		} else if (slave.devotion > 20) {
			return `Put on lap test 2`;
		} else if (slave.devotion > -20) {
			return `Put on lap test 3`;
		} else {
			return `Put on lap test 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	getOffLap(slave) {
		const {he, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你拍了拍${his}的背，${he}站了起来，顺从地等待进一步指示。`;
		} else if (slave.devotion > 20) {
			return `Get off lap test 2`;
		} else if (slave.devotion > -20) {
			return `Get off lap test 3`;
		} else {
			return `Get off lap test 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	goToBed(slave) {
		const {He, him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你牵起${slave.slaveName}的手，带领${him}走向你的大床。${He}微笑着，倚在床单上，慢慢地爬行，突显出${his}最美的特征。你很快加入${him}，环抱着${him}，依偎在一起。${He}幸福地发出轻柔的声音。`;
		} else if (slave.devotion > 20) {
			return `Go to bed test 2`;
		} else if (slave.devotion > -20) {
			return `Go to bed test 3`;
		} else {
			return `Go to bed test 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	getOutOfBed(slave) {
		const {He} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你下床起身，示意 ${slave.slaveName} 跟上。${He} 立正站好，等待你的命令。`;
		} else if (slave.devotion > 20) {
			return `下床测试 2`;
		} else if (slave.devotion > -20) {
			return `下床测试 3`;
		} else {
			return `下床测试 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	bringInSlave(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `Second slave test 1`;
		} else if (slave.devotion > 20) {
			return `Second slave test 2`;
		} else if (slave.devotion > -20) {
			return `Second slave test 3`;
		} else {
			return `Second slave test 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	bringInCanine(slave) {
	// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `Canine test 1`;
		} else if (slave.devotion > 20) {
			return `Canine test 2`;
		} else if (slave.devotion > -20) {
			return `Canine test 3`;
		} else {
			return `Canine test 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	bringInHooved(slave) {
	// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `Hooved test 1`;
		} else if (slave.devotion > 20) {
			return `Hooved test 2`;
		} else if (slave.devotion > -20) {
			return `Hooved test 3`;
		} else {
			return `Hooved test 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	bringInFeline(slave) {
	// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `Feline test 1`;
		} else if (slave.devotion > 20) {
			return `Feline test 2`;
		} else if (slave.devotion > -20) {
			return `Feline test 3`;
		} else {
			return `Feline test 4`;
		}
	},
};

App.UI.SlaveInteract.useSlave.clothingText = {
	/** @param {FC.SlaveState} slave */
	pullUpDress(slave) {
		const {He, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `${slave.slaveName}的裙子再可爱，也妨碍了你的兴头。你几乎没给什么预警就抓住裙摆往上掀。${He}尖叫着咯咯笑，${his}那些私密部位更加暴露了。`;
		} else if (slave.devotion > 20) {
			return `掀起裙子测试 2`;
		} else if (slave.devotion > -20) {
			return `掀起裙子测试 3`;
		} else {
			return `掀起裙子测试 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	removeClothing(slave) {
		const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你帮${slave.slaveName}解开${his}的衣服。衣物落到地上，在接下来与${him}相处的时间里，它将被彻底遗忘。`;
		} else if (slave.devotion > 20) {
			return `Remove clothing test 2`;
		} else if (slave.devotion > -20) {
			return `Remove clothing test 3`;
		} else {
			return `Remove clothing test 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	removeTop(slave) {
		const {his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你脱掉${slave.slaveName}的上衣，露出${his}的胸部和腹部。`;
		} else if (slave.devotion > 20) {
			return `Remove top test 2`;
		} else if (slave.devotion > -20) {
			return `Remove top test 3`;
		} else {
			return `Remove top test 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	removeBottom(slave) {
		const {his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你拉下 ${slave.slaveName} 的下装，露出 ${his} 的双腿。`;
		} else if (slave.devotion > 20) {
			return `Remove bottom test 2`;
		} else if (slave.devotion > -20) {
			return `Remove bottom test 3`;
		} else {
			return `Remove bottom test 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	removeBra(slave) {
		const {his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你将双臂绕到 ${slave.slaveName} 背后，解开 ${his} 的胸罩，露出 ${his} ${slave.boobs >= 300 ? `boobs` : `chest`} to the world.`;
		} else if (slave.devotion > 20) {
			return `Remove bra test 2`;
		} else if (slave.devotion > -20) {
			return `Remove bra test 3`;
		} else {
			return `Remove bra test 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	removeUnderwear(slave) {
		const {his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你跪下并拉下${slave.slaveName}的内裤，完全露出${his}的私密部位供你欣赏。`;
		} else if (slave.devotion > 20) {
			return `Remove underwear test 2`;
		} else if (slave.devotion > -20) {
			return `Remove underwear test 3`;
		} else {
			return `Remove underwear test 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	pullAsideUnderwear(slave) {
		const {his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你等不及了，于是拨开 ${slave.slaveName} 的内裤，偷看 ${his} 的私密部位。`;
		} else if (slave.devotion > 20) {
			return `拨开内裤测试 2`;
		} else if (slave.devotion > -20) {
			return `拨开内裤测试 3`;
		} else {
			return `拨开内裤测试 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	addMouthAccessory(slave) {
		const {he, him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `虽然${slave.slaveName}不会对你对他们所做的任何事情提出抗议，但无论如何 gag ${him} 会很有趣。你拿出你选择的 gag，把它插入${his}的嘴里，并围绕着${his}的头部固定住。${he}唯一能做的就是给你一个顺从的接受眼神。`;
		} else if (slave.devotion > 20) {
			return `添加嘴部配件测试 2`;
		} else if (slave.devotion > -20) {
			return `添加嘴部配件测试 3`;
		} else {
			return `添加嘴部配件测试 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	removeMouthAccessory(slave) {
		const {he, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `${slave.slaveName}已经受够了。你解开${his}嘴上的堵嘴布，取下来，${he}动了动${his}的下颚，感受着${his}新获得的自由。`;
		} else if (slave.devotion > 20) {
			return `移除口部饰品测试 2`;
		} else if (slave.devotion > -20) {
			return `移除口部饰品测试 3`;
		} else {
			return `移除口部饰品测试 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	removeChastityVaginal(slave) {
		const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你解开了${slave.slaveName}的贞洁带。与可能想使用${his}阴道的其他人不同，你实际上拥有${him}。想到能与专属于你的阴道发生关系，你们俩都感到非常兴奋。`;
		} else if (slave.devotion > 20) {
			return `移除贞洁阴道测试 2`;
		} else if (slave.devotion > -20) {
			return `移除贞洁阴道测试 3`;
		} else {
			return `移除贞洁阴道测试 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	removeChastityAnal(slave) {
		const {his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你微笑着解开${slave.slaveName}的肛门贞洁带。你是唯一被允许使用${his}肛门的人，而移除${his}的肛门贞洁带是行使这一特权最直接的方式。你享受这个过程。`;
		} else if (slave.devotion > 20) {
			return `移除贞洁肛门测试 2`;
		} else if (slave.devotion > -20) {
			return `移除贞洁肛门测试 3`;
		} else {
			return `移除贞洁肛门测试 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	removeChastityPenis(slave) {
		const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `${slave.slaveName}不允许去 fuck 任何人，围绕着${his}的阴茎的贞洁锁确保了这一点。不过现在，你想要和${him}玩点乐子，所以就这样了。`;
		} else if (slave.devotion > 20) {
			return `移除贞洁阴茎测试 2`;
		} else if (slave.devotion > -20) {
			return `移除贞洁阴茎测试 3`;
		} else {
			return `移除贞洁阴茎测试 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	removePlayerTop(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `当你解开并脱下上衣时，${slave.slaveName}饥渴地看着你。`;
		} else if (slave.devotion > 20) {
			return `移除玩家上装测试 2`;
		} else if (slave.devotion > -20) {
			return `移除玩家上装测试 3`;
		} else {
			return `移除玩家上装测试 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	removePlayerBottom(slave) {
		const {He, he} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你让${slave.slaveName}帮你脱下裤子。${He}急切地照做，拉开你的裤裆拉链并褪下裤子，露出你的内裤${V.PC.dick !== 0 ? ` - and a very obvious bulge` : ``}。${He}咬着嘴唇，${he}用充满欲望的眼神盯着你的胯下。`;
		} else if (slave.devotion > 20) {
			return `移除玩家下装测试 2`;
		} else if (slave.devotion > -20) {
			return `移除玩家下装测试 3`;
		} else {
			return `移除玩家下装测试 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	removePlayerBra(slave) {
		const {He, him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你解开自己的胸罩，露出胸部。${slave.slaveName} 的眼睛因这景象而睁大了。`;
		} else if (slave.devotion > 20) {
			return `移除玩家内衣测试 2`;
		} else if (slave.devotion > -20) {
			return `移除玩家内衣测试 3`;
		} else {
			return `移除玩家内衣测试 4`;
		}
	},

	/** @param {FC.SlaveState} slave */
	removePlayerUnderwear(slave) {
		const {He, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `你脱下内裤，将自己完全暴露在${slave.slaveName}面前。${He}倒吸一口气，并咬住${his}的嘴唇，一看到你的 ${V.PC.dick !== 0 ? `erect penis` : `wet pussy`}.`;
		} else if (slave.devotion > 20) {
			return `移除玩家内衣测试 2`;
		} else if (slave.devotion > -20) {
			return `移除玩家内衣测试 3`;
		} else {
			return `移除玩家内衣测试 4`;
		}
	},
};

App.UI.SlaveInteract.useSlave.reactionText = {
	/** @param {FC.SlaveState} slave */
	keepKissing(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"姆嘛……哦，${getEnunciation(slave).title}……"`);
		} else if (slave.devotion > 20) {
			return `keepKissing reaction test 2`;
		} else if (slave.devotion > -20) {
			return `keepKissing reaction test 3`;
		} else {
			return `keepKissing reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	stopKissing(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `“我爱你的嘴唇，${getEnunciation(slave).title}……”`);
		} else if (slave.devotion > 20) {
			return `stopKissing reaction test 2`;
		} else if (slave.devotion > -20) {
			return `stopKissing reaction test 3`;
		} else {
			return `stopKissing reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	keepFucking(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"哦！哦！哦哦！请继续，${getEnunciation(slave).title}，请别停！啊啊！"`);
		} else if (slave.devotion > 20) {
			return `keepFucking reaction test 2`;
		} else if (slave.devotion > -20) {
			return `keepFucking reaction test 3`;
		} else {
			return `keepFucking reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	holdDown(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"啊！哦，我的天啊！ ${getEnunciation(slave).title}，你太粗暴了！我、我不知道我是否能承受！我——不，我不抱怨。是的， ${getEnunciation(slave).title}，我会像——啊！...像一个好奴隶妓女那样接受的。哦..."`);
		} else if (slave.devotion > 20) {
			return `holdDown reaction test 2`;
		} else if (slave.devotion > -20) {
			return `holdDown reaction test 3`;
		} else {
			return `holdDown reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	stopFucking(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"${getEnunciation(slave).title}，你不在我里面，我感觉好空虚……"`);
		} else if (slave.devotion > 20) {
			return `keepFucking reaction test 2`;
		} else if (slave.devotion > -20) {
			return `keepFucking reaction test 3`;
		} else {
			return `keepFucking reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	continueOral(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `*啜吸和吮吸声*`;
		} else if (slave.devotion > 20) {
			return `continueOral reaction test 2`;
		} else if (slave.devotion > -20) {
			return `continueOral reaction test 3`;
		} else {
			return `continueOral reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	holdHeadDown(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"MMPHH! Mmmm..."`);
		} else if (slave.devotion > 20) {
			return `holdHeadDown reaction test 2`;
		} else if (slave.devotion > -20) {
			return `holdHeadDown reaction test 3`;
		} else {
			return `holdHeadDown reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	stopOral(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `“如您所愿，${getEnunciation(slave).title}。现在我能怎么取悦您？”`);
		} else if (slave.devotion > 20) {
			return `continueOral reaction test 2`;
		} else if (slave.devotion > -20) {
			return `continueOral reaction test 3`;
		} else {
			return `continueOral reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	cumOnFace(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"哦，${getEnunciation(slave).title}……太舒服了。*咯咯笑* 我的脸现在弄得一塌糊涂！"`);
		} else if (slave.devotion > 20) {
			return `cumOnFace reaction test 2`;
		} else if (slave.devotion > -20) {
			return `cumOnFace reaction test 3`;
		} else {
			return `cumOnFace reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	cumInMouth(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `${V.PC.dick !== 0 ? `"嗯……啊！我像乖奴隶该做的那样全吞下去了，${getEnunciation(slave).title}！*咯咯笑*……你的味道真好！"` : `"啊……你的汁水味道真好，${getEnunciation(slave).title}！希望你对我的服务感到满意……"`}`);
		} else if (slave.devotion > 20) {
			return `cumInMouth reaction test 2`;
		} else if (slave.devotion > -20) {
			return `cumInMouth reaction test 3`;
		} else {
			return `cumInMouth reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	cumInPussy(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"哦哦，${getEnunciation(slave).title}……那感觉太棒了。而且你把我填满了……${slave.preg === 0 ? `You bred me... ` : ``}我能感觉到你温热的精液在我体内！嗯……我太爱你了。"`);
		} else if (slave.devotion > 20) {
			return `cumInPussy reaction test 2`;
		} else if (slave.devotion > -20) {
			return `cumInPussy reaction test 3`;
		} else {
			return `cumInPussy reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	cumInAnus(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `*咯咯笑* "${getEnunciation(slave).title}，你fuck我的屁股好棒！好棒到我一段时间内都走不了路了..."`);
		} else if (slave.devotion > 20) {
			return `cumInAss reaction test 2`;
		} else if (slave.devotion > -20) {
			return `cumInAss reaction test 3`;
		} else {
			return `cumInAss reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	makeSlaveCum(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"哦...谢谢你，${getEnunciation(slave).title}。你真是太好了，允许我射精。你想现在使用你的性奴隶吗？如果我射精了而 ${getEnunciation(slave).title} 没有，那就不对了..."`);
		} else if (slave.devotion > 20) {
			return `makeSlaveCum reaction test 2`;
		} else if (slave.devotion > -20) {
			return `makeSlaveCum reaction test 3`;
		} else {
			return `makeSlaveCum reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	regularKiss(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `“刚才真好，${getEnunciation(slave).title}……我能再亲你一下吗？”`);
		} else if (slave.devotion > 20) {
			return `regularKiss reaction test 2`;
		} else if (slave.devotion > -20) {
			return `regularKiss reaction test 3`;
		} else {
			return `regularKiss reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	passionateKiss(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `“哦，${getEnunciation(slave).title}！我怎么也亲不够你……我想再次感受你的舌头贴在我的舌头上！”`);
		} else if (slave.devotion > 20) {
			return `passionateKiss reaction test 2`;
		} else if (slave.devotion > -20) {
			return `passionateKiss reaction test 3`;
		} else {
			return `passionateKiss reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	intimateKiss(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"嗯嗯……我爱你，${getEnunciation(slave).title}……我太爱你了。"`);
		} else if (slave.devotion > 20) {
			return `intimateKiss reaction test 2`;
		} else if (slave.devotion > -20) {
			return `intimateKiss reaction test 3`;
		} else {
			return `intimateKiss reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	slaveGivesOral(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `*口部发出的声音* "啊……我的嘴在你的 ${V.PC.dick !== 0 ? `cock` : `pussy`}取悦你吗，${getEnunciation(slave).title}？我存在的意义就是服侍你、让你开心……啊嗯……"`);
		} else if (slave.devotion > 20) {
			return `slaveGivesOral reaction test 2`;
		} else if (slave.devotion > -20) {
			return `slaveGivesOral reaction test 3`;
		} else {
			return `slaveGivesOral reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	playerGivesOral(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `“哦！！太感谢你了，${getEnunciation(slave).title}。你对我真好——啊！”`);
		} else if (slave.devotion > 20) {
			return `playerGivesOral reaction test 2`;
		} else if (slave.devotion > -20) {
			return `playerGivesOral reaction test 3`;
		} else {
			return `playerGivesOral reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	grope(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `${slave.boobs >= 300 ? `*giggles* "你喜欢它们吗，${getEnunciation(slave).title}？它们全是你的了！嗯……"` : `*giggles* "你喜欢那样做吗，${getEnunciation(slave).title}？我的身体是你的！嗯……"`}`);
		} else if (slave.devotion > 20) {
			return `grope reaction test 2`;
		} else if (slave.devotion > -20) {
			return `grope reaction test 3`;
		} else {
			return `grope reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	lick(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"哦……${getEnunciation(slave).title}，你这样做我真的很喜欢！"`);
		} else if (slave.devotion > 20) {
			return `lick reaction test 2`;
		} else if (slave.devotion > -20) {
			return `lick reaction test 3`;
		} else {
			return `lick reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	suck(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `“哦哦，感觉真好，${getEnunciation(slave).title}！求你别停！”`);
		} else if (slave.devotion > 20) {
			return `suck reaction test 2`;
		} else if (slave.devotion > -20) {
			return `suck reaction test 3`;
		} else {
			return `suck reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	bite(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"哎呀！！好痛啊，${getEnunciation(slave).title}！你真坏！"*咯咯笑*`);
		} else if (slave.devotion > 20) {
			return `bite reaction test 2`;
		} else if (slave.devotion > -20) {
			return `bite reaction test 3`;
		} else {
			return `bite reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	slaveSucksTits(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `${slave.slaveName} 发出可听见的愉悦哼声和呻吟。`;
		} else if (slave.devotion > 20) {
			return `bite reaction test 2`;
		} else if (slave.devotion > -20) {
			return `bite reaction test 3`;
		} else {
			return `bite reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	gropePussy(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"哈——噢噢！感觉太棒了，${getEnunciation(slave).title}……求你，能再摸摸我那里吗？"`);
		} else if (slave.devotion > 20) {
			return `gropePussy reaction test 2`;
		} else if (slave.devotion > -20) {
			return `gropePussy reaction test 3`;
		} else {
			return `gropePussy reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	gropeDick(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `“哦，对……你这样抓着它感觉真舒服，${getEnunciation(slave).title}！”`);
		} else if (slave.devotion > 20) {
			return `gropeDick reaction test 2`;
		} else if (slave.devotion > -20) {
			return `gropeDick reaction test 3`;
		} else {
			return `gropeDick reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	gropeAss(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `“嗯……${getEnunciation(slave).title}，我觉得你喜欢我的屁股！我等不及想看你之后会怎么对它了——啊！嘿！你打我屁股！哼……*咯咯笑*好吧，既然你这么说，我想我活该！”`);
		} else if (slave.devotion > 20) {
			return `gropeAss reaction test 2`;
		} else if (slave.devotion > -20) {
			return `gropeAss reaction test 3`;
		} else {
			return `gropeAss reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	fingerPussy(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `“哦哦哦，${getEnunciation(slave).title}……你的手指感觉好舒服……求你了，${getEnunciation(slave).title}，别停下，我快到了！”`);
		} else if (slave.devotion > 20) {
			return `fingerPussy reaction test 2`;
		} else if (slave.devotion > -20) {
			return `fingerPussy reaction test 3`;
		} else {
			return `fingerPussy reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	fingerAnus(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"哈啊！那感觉好奇怪，${getEnunciation(slave).title}……你的手指在我屁股里！"`);
		} else if (slave.devotion > 20) {
			return `fingerAnus reaction test 2`;
		} else if (slave.devotion > -20) {
			return `fingerAnus reaction test 3`;
		} else {
			return `fingerAnus reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	takeVirginity(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"哦哦哦，${getEnunciation(slave).title}，你在我体内...我能感觉到你深入我的阴道！嗯...你已经占有了我，${getEnunciation(slave).title}！你已经将我的阴道占为己有！啊啊！我属于你！请享受我！"`);
		} else if (slave.devotion > 20) {
			return `fuckPussy reaction test 2`;
		} else if (slave.devotion > -20) {
			return `fuckPussy reaction test 3`;
		} else {
			return `fuckPussy reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	fuckPussy(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"哦哦！！哦，${getEnunciation(slave).title}！啊啊！你在我里面！哦哦！！！天哪，你对我真好……我爱你，${getEnunciation(slave).title}，我太爱你了！请继续……你的${V.PC.dick !== 0 ? `cock` : `strapon`} feels so good inside of me!! Ahhhh!!"`);
		} else if (slave.devotion > 20) {
			return `fuckPussy reaction test 2`;
		} else if (slave.devotion > -20) {
			return `fuckPussy reaction test 3`;
		} else {
			return `fuckPussy reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	takeAnalVirginity(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `“天哪！啊！${getEnunciation(slave).title}，你在撑开我紧致的小屁眼！嗯……你感觉好大！它属于你……拿走我的屁股，使用我吧，${getEnunciation(slave).title}！”`);
		} else if (slave.devotion > 20) {
			return `fuckAnus reaction test 2`;
		} else if (slave.devotion > -20) {
			return `fuckAnus reaction test 3`;
		} else {
			return `fuckAnus reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	fuckAnus(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"哦...哦，操...你的 ${V.PC.dick !== 0 ? `dick` : `strapon`} 在我屁股里好大，${getEnunciation(slave).title}……哦……我的屁股让你满意吗？它属于你。啊！它就是为了服侍你而存在的，${getEnunciation(slave).title}！请用我的屁股让你快乐！`);
		} else if (slave.devotion > 20) {
			return `fuckAnus reaction test 2`;
		} else if (slave.devotion > -20) {
			return `fuckAnus reaction test 3`;
		} else {
			return `fuckAnus reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	sixtyNine(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"嗯嗯嗯……这样舒服吗，${getEnunciation(slave).title}？你喜欢我的嘴在你的 ${V.PC.dick !== 0 ? `cock` : `pussy`}？啊！！哦！！*咯咯笑* 我就当你是答应了——哎！对不起，${getEnunciation(slave).title}，我继续……`);
		} else if (slave.devotion > 20) {
			return `sixtyNine reaction test 2`;
		} else if (slave.devotion > -20) {
			return `sixtyNine reaction test 3`;
		} else {
			return `sixtyNine reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	dance(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `“你喜欢我动起来的样子吗，${getEnunciation(slave).title}？嗯……你知道只要你想要，我随时都会为你这样做。我喜欢为你展示我的身体。嗯……我也喜欢你看着我的样子……”`);
		} else if (slave.devotion > 20) {
			return `dance reaction test 2`;
		} else if (slave.devotion > -20) {
			return `dance reaction test 3`;
		} else {
			return `dance reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	striptease(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"你喜欢看我脱衣服吗，${getEnunciation(slave).title}？嗯……我觉得这件也得脱掉。哦，你想让我脱得更多吗？*咯咯笑* 我觉得${getEnunciation(slave).title}直到我完全赤裸为止都不会满意！`);
		} else if (slave.devotion > 20) {
			return `striptease reaction test 2`;
		} else if (slave.devotion > -20) {
			return `striptease reaction test 3`;
		} else {
			return `striptease reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	pushDown(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `“是的，${getEnunciation(slave).title}……我属于跪着的位置。我属于你之下，因为我就在你之下。我是${getEnunciation(slave).title}的性奴，这就是我的位置。我该如何服侍你？”`);
		} else if (slave.devotion > 20) {
			return `pushDown reaction test 2`;
		} else if (slave.devotion > -20) {
			return `pushDown reaction test 3`;
		} else {
			return `pushDown reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	pullUp(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"当然，${getEnunciation(slave).title}。您的奴隶现在该如何取悦您？"`);
		} else if (slave.devotion > 20) {
			return `pullUp reaction test 2`;
		} else if (slave.devotion > -20) {
			return `pullUp reaction test 3`;
		} else {
			return `pullUp reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	standUp(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `“哦，你现在想做什么呢，${getEnunciation(slave).title}？”`);
		} else if (slave.devotion > 20) {
			return `standUp reaction test 2`;
		} else if (slave.devotion > -20) {
			return `standUp reaction test 3`;
		} else {
			return `standUp reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	pullClose(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `“哦，是的……抱紧我，${getEnunciation(slave).title}。我喜欢这样贴近你的感觉。”`);
		} else if (slave.devotion > 20) {
			return `pullClose reaction test 2`;
		} else if (slave.devotion > -20) {
			return `pullClose reaction test 3`;
		} else {
			return `pullClose reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	pushAway(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `“不……我想你，${getEnunciation(slave).title}。我想感觉你靠近我。”`);
		} else if (slave.devotion > 20) {
			return `pushAway reaction test 2`;
		} else if (slave.devotion > -20) {
			return `pushAway reaction test 3`;
		} else {
			return `pushAway reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	putOnLap(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `*咯咯笑*“你好啊，${getEnunciation(slave).title}！${V.PC.dick !== 0 ? `Mmm... I can feel your erection on my butt...` : `Mmm... I bet you're really wet under my butt...`} 我这样用屁股蹭你，你喜欢吗, ${getEnunciation(slave).title}?"`);
		} else if (slave.devotion > 20) {
			return `putOnLap reaction test 2`;
		} else if (slave.devotion > -20) {
			return `putOnLap reaction test 3`;
		} else {
			return `putOnLap reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	getOffLap(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"Of course, ${getEnunciation(slave).title}! 接下来你想对我做什么？"`);
		} else if (slave.devotion > 20) {
			return `getOffLap reaction test 2`;
		} else if (slave.devotion > -20) {
			return `getOffLap reaction test 3`;
		} else {
			return `getOffLap reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	goToBed(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"Yes, ${getEnunciation(slave).title}... this is exactly where I belong. In your bed, ready and eager... How may I pleasure you tonight, ${getEnunciation(slave).title}?"`);
		} else if (slave.devotion > 20) {
			return `goToBed reaction test 2`;
		} else if (slave.devotion > -20) {
			return `goToBed reaction test 3`;
		} else {
			return `goToBed reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	getOutOfBed(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"Aww, but I was so comfy! Ahh! ${getEnunciation(slave).title}! I wasn't being bratty! Okay... maybe a little..."`);
		} else if (slave.devotion > 20) {
			return `getOutOfBed reaction test 2`;
		} else if (slave.devotion > -20) {
			return `getOutOfBed reaction test 3`;
		} else {
			return `getOutOfBed reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	bringInSlave(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `bringInSlave reaction test 1`;
		} else if (slave.devotion > 20) {
			return `bringInSlave reaction test 2`;
		} else if (slave.devotion > -20) {
			return `bringInSlave reaction test 3`;
		} else {
			return `bringInSlave reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	bringInCanine(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `bringInCanine reaction test 1`;
		} else if (slave.devotion > 20) {
			return `bringInCanine reaction test 2`;
		} else if (slave.devotion > -20) {
			return `bringInCanine reaction test 3`;
		} else {
			return `bringInCanine reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	bringInHooved(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `bringInHooved reaction test 1`;
		} else if (slave.devotion > 20) {
			return `bringInHooved reaction test 2`;
		} else if (slave.devotion > -20) {
			return `bringInHooved reaction test 3`;
		} else {
			return `bringInHooved reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	bringInFeline(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return `bringInFeline reaction test 1`;
		} else if (slave.devotion > 20) {
			return `bringInFeline reaction test 2`;
		} else if (slave.devotion > -20) {
			return `bringInFeline reaction test 3`;
		} else {
			return `bringInFeline reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	pullUpDress(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"Aii! Hey! ${getEnunciation(slave).title}! You surprised me! *giggles* ... Do you like what you see?"`);
		} else if (slave.devotion > 20) {
			return `pullUpDress reaction test 2`;
		} else if (slave.devotion > -20) {
			return `pullUpDress reaction test 3`;
		} else {
			return `pullUpDress reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	removeClothing(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"Ooh, yes, ${getEnunciation(slave).title}! I love it when you undress me... I love being naked for you..."`);
		} else if (slave.devotion > 20) {
			return `removeClothing reaction test 2`;
		} else if (slave.devotion > -20) {
			return `removeClothing reaction test 3`;
		} else {
			return `removeClothing reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	removeTop(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `*giggles* "Do you like what you see?"`);
		} else if (slave.devotion > 20) {
			return `removeTop reaction test 2`;
		} else if (slave.devotion > -20) {
			return `removeTop reaction test 3`;
		} else {
			return `removeTop reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	removeBottom(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"Hehe..."`);
		} else if (slave.devotion > 20) {
			return `removeBottom reaction test 2`;
		} else if (slave.devotion > -20) {
			return `removeBottom reaction test 3`;
		} else {
			return `removeBottom reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	removeBra(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"Tadaaa! *giggles* Do you like them, ${getEnunciation(slave).title}?"`);
		} else if (slave.devotion > 20) {
			return `removeBra reaction test 2`;
		} else if (slave.devotion > -20) {
			return `removeBra reaction test 3`;
		} else {
			return `removeBra reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	removeUnderwear(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"Ooh... I can feel the cool air down there, ${getEnunciation(slave).title}. But... I'd rather feel something else..."`);
		} else if (slave.devotion > 20) {
			return `removeUnderwear reaction test 2`;
		} else if (slave.devotion > -20) {
			return `removeUnderwear reaction test 3`;
		} else {
			return `removeUnderwear reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	pullAsideUnderwear(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"Oh, ${getEnunciation(slave).title}! 你就是一刻都等不了，对吧？ Mmh... I'll take that as a compliment..."`);
		} else if (slave.devotion > 20) {
			return `pullAsideUnderwear reaction test 2`;
		} else if (slave.devotion > -20) {
			return `pullAsideUnderwear reaction test 3`;
		} else {
			return `pullAsideUnderwear reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	addMouthAccessory(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"Tmph mfh grffh, kffph?"`);
		} else if (slave.devotion > 20) {
			return `addMouthAccessory reaction test 2`;
		} else if (slave.devotion > -20) {
			return `addMouthAccessory reaction test 3`;
		} else {
			return `addMouthAccessory reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	removeMouthAccessory(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"Ahh... Yah... Oh. Thank you, ${getEnunciation(slave).title}"! 现在你可以往我嘴里放点别的了。.. *giggles*"`);
		} else if (slave.devotion > 20) {
			return `removeMouthAccessory reaction test 2`;
		} else if (slave.devotion > -20) {
			return `removeMouthAccessory reaction test 3`;
		} else {
			return `removeMouthAccessory reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	removeChastityVaginal(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"Ohh! Oh, thank you, thank you, ${getEnunciation(slave).title}! This pussy belongs to you, and only you... Are you going to use me now? I promise I'll be a good girl... I want to please you..."`);
		} else if (slave.devotion > 20) {
			return `removeChastityVaginal reaction test 2`;
		} else if (slave.devotion > -20) {
			return `removeChastityVaginal reaction test 3`;
		} else {
			return `removeChastityVaginal reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	removeChastityAnal(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"Ohh my goodness, ${getEnunciation(slave).title}... Yes! My ass is ready for you. It belongs to you, and you can do whatever you want to it... spank it... mmh... fuck it..."`);
		} else if (slave.devotion > 20) {
			return `removeChastityAnal reaction test 2`;
		} else if (slave.devotion > -20) {
			return `removeChastityAnal reaction test 3`;
		} else {
			return `removeChastityAnal reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	removeChastityPenis(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"Oh, thank you, ${getEnunciation(slave).title}! 今晚你想用我的鸡巴吗？ 它属于你，也只属于你。.."`);
		} else if (slave.devotion > 20) {
			return `removeChastityPenis reaction test 2`;
		} else if (slave.devotion > -20) {
			return `removeChastityPenis reaction test 3`;
		} else {
			return `removeChastityPenis reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	removePlayerTop(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"Ohh, ${getEnunciation(slave).title}... you look so good..."`);
		} else if (slave.devotion > 20) {
			return `removePlayerTop reaction test 2`;
		} else if (slave.devotion > -20) {
			return `removePlayerTop reaction test 3`;
		} else {
			return `removePlayerTop reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	removePlayerBottom(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"${getEnunciation(slave).title}... ${V.PC.dick !== 0 ? `我……能看到你的勃起……嗯……透过你的内衣……` : ``}"`);
		} else if (slave.devotion > 20) {
			return `removePlayerBottom reaction test 2`;
		} else if (slave.devotion > -20) {
			return `removePlayerBottom reaction test 3`;
		} else {
			return `removePlayerBottom reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	removePlayerBra(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `"${getEnunciation(slave).title}... Your breasts look... so supple..."`);
		} else if (slave.devotion > 20) {
			return `removePlayerUnderwear reaction test 2`;
		} else if (slave.devotion > -20) {
			return `removePlayerUnderwear reaction test 3`;
		} else {
			return `removePlayerUnderwear reaction test 4`;
		}
	},
	/** @param {FC.SlaveState} slave */
	removePlayerUnderwear(slave) {
		// const {him, his} = getPronouns(slave);

		if (slave.devotion > 50) {
			return Spoken(slave, `*gasps* "Ohh... ${getEnunciation(slave).title}, your ${V.PC.dick !== 0 ? `dick` : `pussy`} looks so... nice..."`);
		} else if (slave.devotion > 20) {
			return `removePlayerUnderwear reaction test 2`;
		} else if (slave.devotion > -20) {
			return `removePlayerUnderwear reaction test 3`;
		} else {
			return `removePlayerUnderwear reaction test 4`;
		}
	},
};
