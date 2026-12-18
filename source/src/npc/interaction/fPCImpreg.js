/**
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fPCImpreg = function(slave) {
	const frag = new DocumentFragment();

	const text = [];

	const {He, His, he, his, him, himself} = getPronouns(slave);

	const pregnancyFetish = slave.fetish === 'pregnancy' && slave.fetishStrength > 60 && slave.fetishKnown;
	const submissive = slave.fetish === 'submissive' && slave.fetishStrength > 60 && slave.fetishKnown;
	const superfetation = slave.geneticQuirks.superfetation === 2 && slave.pregKnown;
	const virgin = slave.vagina === 0 || (slave.mpreg && slave.anus === 0);
	const hole = slave.mpreg ? `asshole` : `pussy`;

	const accepting = slave.devotion > 20;
	const hesitant = slave.devotion >= -20 && slave.devotion <= 20;
	const resistant = slave.devotion < -20;

	const hasPenis = V.PC.dick > 0;

	const loseVirginity = () => {
		if (slave.mpreg) {
			slave.anus = 1;
		} else {
			slave.vagina = 1;
		}
	};

	let fillHim = '';
	let firstTime = '';

	if (V.PC.prostate > 1) {
		fillHim = ` 填满 ${him} 直到 ${his} 的肚子鼓胀并随着你的精液摇晃。`;
	} else if (V.PC.prostate > 0) {
		fillHim = `倾倒进${him}直到${he}被你的精液塞满`;
	} else if (V.PC.balls > 8) {
		fillHim = ` pouring into ${him}`;
	}

	text.push(`你把${him}叫过来，以便你能`);

	if (slave.mpreg) {
		const asshole = slave.geneticQuirks.superfetation === 2 && slave.pregKnown
			? `肛门，再让${him}怀上一个孩子`
			: `asshole`;

		if (slave.anus > 2) {
			text.push(`狠狠 fucking ${his} 张开的、肥沃的 ${asshole}。`);
		} else if (slave.anus === 2) {
			text.push(`使用${his}淫荡的、能生育的${asshole}。`);
		} else if (slave.anus === 1) {
			text.push(`使用${his}紧致的、能生育的${asshole}。`);
		} else if (slave.anus === 0) {
			text.push(`取${his}的生育力、处女${asshole}。`);
		} else {
			throw new Error(`在 fPCImpreg() 中发现意外的肛门值 '${slave.anus}'`);
		}

		if (slave.vaginaTat === "lewd crest") {
			text.push(`${his}腹部上的徽章热切地等待着一个充满精液的子宫，而你又怎能拒绝它的请求呢？`);
		}
	} else {
		if (slave.vagina > 2) {
			text.push(`狠狠 fucking ${his} 张开的、肥沃的阴道。`);
		} else if (slave.vagina === 2) {
			text.push(`使用 ${his} 妓女般、肥沃的阴道。`);
		} else if (slave.vagina === 1) {
			text.push(`使用 ${his} 紧密、肥沃的阴道。`);
		} else if (slave.vagina === 0) {
			text.push(`接受 ${his} 肥沃的、处女的阴道。`);
		} else {
			throw new Error(`在 fPCImpreg() 中发现意外的阴道值 '${slave.vagina}'`);
		}

		if (superfetation) {
			text.push(`你打算让${him}再怀上一个孩子。`);
		}

		if (slave.vaginaTat) {
			if (slave.vaginaTat === "tribal patterns") {
				text.push(`${his}腹部上的纹身确实很引人注目。`);
			} else if (slave.vaginaTat === "scenes") {
				text.push(`${his}腹部的纹身很好地表明了你打算对${him}做什么。`);
			} else if (slave.vaginaTat === "degradation") {
				text.push(`毕竟，${his}腹部的纹身就是在邀请你。`);
			} else if (slave.vaginaTat === "lewd crest") {
				text.push(`${his}腹部的隆起急切地等待着被精液填满的子宫。`);
			}
		}

		if (slave.clit > 0) {
			if (slave.clit === 1) {
				text.push(`${His} 大阴唇 ${slave.foreskin ? `peeks out from under its hood` : `can't be missed`}.`);
			} else if (slave.clit > 1) {
				text.push(`${His} huge clit is impossible to miss.`);
			}
		}

		if (slave.piercing.vagina.weight > 0) {
			if (slave.piercing.vagina.weight > 1) {
				text.push(`${His} pierced lips and clit have ${him} nice and wet.`);
			} else if (slave.piercing.vagina.weight === 1) {
				text.push(`${His} pierced clit has ${him} nice and moist.`);
			}
		}
	}

	if (!hasPenis) {
		text.push(`你佩戴着一个带有微型泵的特殊穿戴式假阳具，它能确保任何精液都通过人造阳具排出。`);
		if (V.PC.clit > 3) {
			text.push(`所附带的假阳具是中空的，可以舒适地套在你的 ${clitDesc(V.PC, true)}, providing additional stimulation.`);
		}
	}

	if (virgin) {
		if (pregnancyFetish) {
			if (isSexuallyPure(slave)) {
				firstTime = `, knowing that ${his} 第一次总是特别的，对 ${him}`;
			}

			text.push(`${He} cries with joy and presents ${his} virgin`);

			if (slave.mpreg) {
				text.push(`asshole for fertilization.`);
			} else if (['bushy', 'very bushy', 'bushy in the front and neat in the rear'].includes(slave.pubicHStyle)) {
				text.push(`她的阴毛杂乱浓密，珍宝几乎难以看清，但已做好受精的准备。`);
			} else if (slave.pubicHStyle === 'in a strip') {
				text.push(`pussy, accented by ${his} 一小条阴毛，已做好受精的准备。`);
			} else if (slave.pubicHStyle === 'neat') {
				text.push(`修剪整齐的阴部，已做好受精的准备。`);
			} else if (slave.pubicHStyle === 'waxed') {
				text.push(`光洁无毛的阴部，已做好受精的准备。`);
			} else {
				text.push(`pussy, ready for fertilization.`);
			}

			text.push(`你骑上去时毫不浪费时间做前戏 ${him} and get to work. As you claim ${his} pearl, ${his} breath hitches in ${his} 喉咙，但快感很快压过了疼痛。 ${He} 在你的骨盆反复拍打着时呻吟 ${him} over and over, anticipating what's to come. Just before you reach your peak, you hilt yourself within ${him}, signaling that it's time. ${He} sobs with happiness when ${he} finally feels your hot seed${fillHim}${firstTime}. ${He} 余下的一天里一直珍视着 ${his} ${bellyAdjective(slave)} stomach. This new connection with ${his} ${getWrittenTitle(slave)} <span class="devotion inc">increases ${his} devotion to you.</span> <span class="virginity loss">${His} ${hole} 已经被调教好了，而且很有可能 ${he}'s ${superfetation ? `got another bun in the oven` : `pregnant`}.</span>
			`);

			slave.devotion += 15;

			loseVirginity();
		} else if (accepting) {
			text.push(`${He} 二话不说地接受了你的命令，并呈上 ${his} virgin ${hole} for fertilization. ${He} gasps in shock when ${he} feels your hot seed${fillHim}. ${He} spends the rest of the day struggling with roiling emotions. Since ${he} is already well broken${superfetation ? ` and pregnant` : ``}, this new connection with ${his} ${getWrittenTitle(slave)} <span class="devotion inc">increases ${his} devotion to you.</span> <span class="virginity loss">${His} ${hole} 已经被调教好了，而且很有可能 ${he}'s ${superfetation ? `got another bun in the oven` : `pregnant`}.</span>`);

			slave.devotion += 10;

			loseVirginity();
		} else if (hesitant) {
			text.push(`${He} is clearly unhappy at losing ${his} pearl of great price to you; this probably isn't what ${he} imagined ${his} first real sex would be like. Worse, ${he} knows ${he}'s fertile and realizes ${superfetation ? `${his} 现有的怀孕并不会阻止你再添一个孩子 ${his} womb.` : `${he}'ll likely get pregnant.`} 然而，与 ${his} 的这份新联系 ${getWrittenTitle(slave)} <span class="devotion inc"> 增强了 ${his} 对你的奉献。</span> <span class="virginity loss">${His} ${hole} 已被驯服。</span>`);

			slave.devotion += 4;

			loseVirginity();
		} else if (resistant) {
			text.push(`正如你所预料的，${he}拒绝给你${his}的童贞。而正如你所期望的，${he}无法抗拒你。${He}在你强行与${him}发生关系时哭泣，你的阴茎刺入${his}新鲜、紧致的洞口。之后，${he} ${hasAnyArms(slave) ? `clutches ${his} ${bellyAdjective(slave)} stomach` : `lies there`} 抽泣着，因知道${superfetation ? 而惊恐万分`${his} unborn ${slave.pregType === 1 ? `child is` : `children are`} now sharing quarters with ${his} rapist's child.` : `${he}'s probably carrying ${his} rapist's child.`} Being raped pregnant <span class="devotion dec">decreases ${his} devotion to you</span> and <span class="trust dec">fills ${him} with fear.</span> <span class="virginity loss">${His} ${hole} has been broken in.</span>`);

			slave.devotion -= 5;
			slave.trust -= 5;

			loseVirginity();
		}
	} else {
		if (pregnancyFetish) {
			text.push(`${He} cries with joy and presents ${his} fertile`);

			if (slave.mpreg) {
				text.push(`asshole for breeding.`);
			} else if (['bushy', 'very bushy', 'bushy in the front and neat in the rear'].includes(slave.pubicHStyle)) {
				text.push(`阴部，在她杂乱的阴毛中几乎看不见，但正适合受孕。`);
			} else if (slave.pubicHStyle === 'in a strip') {
				text.push(`pussy, accented by ${his} 一绺阴毛，正适合受孕。`);
			} else if (slave.pubicHStyle === 'neat') {
				text.push(`修剪整齐的阴部，正适合受孕。`);
			} else if (slave.pubicHStyle === 'waxed') {
				text.push(`阴部光滑、裸露，正适合受孕。`);
			} else {
				text.push(`pussy, ripe for breeding.`);
			}

			text.push(`你骑上去时毫不浪费时间做前戏 ${him} 然后开始工作。 ${He} 在你的骨盆反复拍打着时呻吟 ${him} over and over, anticipating what's to come. Just before you reach your peak, you hilt yourself within ${him}, signaling that it's time. ${He} sobs with happiness when ${he} finally feels your hot seed${fillHim}. ${He} 余下的一天里一直珍视着 ${his} ${bellyAdjective(slave)} stomach. This new connection with ${his} ${getWrittenTitle(slave)} <span class="devotion inc">increases ${his} devotion to you.</span>`);

			slave.devotion += 10;
		} else if (isAmputee(slave)) {
			text.push(`你有 ${his} 无四肢的躯干放在沙发一端，脸-${superfetation ? `up` : `down`}, with ${his} hips up in the air. This way, you get the greatest degree of penetration into ${his} fertile ${hole} you can manage. ${He} moans ${superfetation ? `openly` : `into the cushions`}, knowing that when ${he} feels the hot flow of semen${fillHim}, ${he} has probably ${superfetation ? `got another bun in the oven` : `gotten pregnant`}.`);
		} else if (tooBigBelly(slave)) {
			if (V.PC.prostate > 1) {
				fillHim = ` filling ${him} until ${his} 压力迫使它绕着你的茎身喷溅`;
			} else if (V.PC.prostate > 0) {
				fillHim = ` pouring into ${him} until ${he} is stuffed with your cum`;
			} else if (V.PC.balls > 8) {
				fillHim = ` pouring into ${him}`;
			}

			text.push(`自从 ${he} already has trouble moving with ${his} ${bellyAdjective(slave)} belly, you just tip ${him} onto it; this leaves ${his} fertile ${hole} exposed and vulnerable. ${He} moans${hasAnyArms(slave) ? ` as ${he} clutches the sides of ${his} stomach` : ``}, knowing that when ${he} feels the hot flow of semen${fillHim}, ${he} has probably gotten ${superfetation ? `another bun added to the oven` : `pregnant`}.`);
		} else if (tooFatSlave(slave)) {
			text.push(`You set ${him} down on the couch, face-down, with ${his} hips up in the air. This way, ${he}'被……的重量压在原地 ${his} 自己的身体，而你得以最大程度地深入 ${his} fertile ${hole}; after you push into ${his} 柔软的褶皱，当然足以够到它。 ${He} 对着靠垫呻吟，心里清楚当 ${he} feels the hot flow of semen${fillHim}, ${he} has probably ${superfetation ? `又怀上了一胎` : `gotten pregnant`}.`);
		} else if (tooBigBreasts(slave)) {
			text.push(`You set ${him} down on the couch, face-down, with ${his} hips up in the air. This way, ${he}'被……的重量压在原地 ${his} 夸张得离谱的乳房，而你得以最大程度地深入 ${his} fertile ${hole}. ${He} 对着靠垫呻吟，心里清楚当 ${he} feels the hot flow of semen${fillHim}, ${he} has probably ${superfetation ? `got another bun in the oven` : `gotten pregnant`}.`);
		} else if (tooBigButt(slave)) {
			text.push(`You set ${him} down on the couch, face-down, with ${his} hips up in the air. This way, ${he}'s stuck under ${his} 夸张的屁股，你换来极其柔软的臀部可供撞击，而且你能获得最大程度的插入深度，进入 ${his} fertile ${hole}. ${He} 对着靠垫呻吟，心里清楚当 ${he} feels the hot flow of semen${fillHim}, ${he} has probably ${superfetation ? `又怀上了一胎` : `gotten pregnant`}.`);
		} else if (tooBigDick(slave)) {
			text.push(`You set ${him} down on the couch, face-down, with ${his} hips up in the air. This way, ${he}'s 被……的重量固定在原处 ${his} 夸张的阴茎，而且你能获得最大程度的插入深度，进入 ${his} fertile ${hole}. ${He} 对着靠垫呻吟，心里清楚当 ${he} feels the hot flow of semen${fillHim}, ${he} has probably ${superfetation ? `got another bun in the oven` : `gotten pregnant`}.`);
		} else if (tooBigBalls(slave)) {
			text.push(`You set ${him} down on the couch, face-down, with ${his} hips up in the air. This way, ${he}'s 被……的重量固定在原处 ${his} 夸张的睾丸，而且你能获得最大程度的插入深度，进入 ${his} fertile ${hole}. ${He} 对着靠垫呻吟，心里清楚当 ${he} feels the hot flow of semen${fillHim}, ${he} has probably ${superfetation ? `又怀上了一胎` : `gotten pregnant`}.`);
		} else if (submissive) {
			let fillsHim = '';

			if (V.PC.prostate > 1) {
				fillsHim = `fills ${him} until ${his} 腹部因你的精液而鼓起，晃动着`;
			} else if (V.PC.prostate > 0) {
				fillsHim = `pours into ${him} until ${he} is stuffed with your cum`;
			} else if (V.PC.balls > 8) {
				fillsHim = `pours into ${him}`;
			} else {
				fillsHim = `jets into ${his} welcoming depths`;
			}

			text.push(`${He} ${slave.belly >= 10000 ? `waddles` : `comes`} 顺从地俯下身，带着一丝顺从的微笑，并张开 ${himself} for you. ${slave.belly < 5000
				? `你抓住 ${him} 在书桌旁的沙发上，以传教士体位。 ${He} hugs ${his} torso to you and ${his} breasts press against your chest; you can feel ${his} heart beating hard.`
				: `你从背后将${him}按在桌面上。${He}稳住${himself}，而${he}感受到你的手在${his} ${bellyAdjective(slave)}的肚子上游走。当性爱达到高潮时，${his}的呼吸变得急促，${his}发出热情的呻吟。`}
			当性爱达到高潮时，你的精液 ${fillsHim} as ${he} begs you to use ${his} 不配的身体来制造新的奴隶。`);
		} else if (accepting) {
			let fillingHim = '';

			if (V.PC.prostate > 1) {
				fillingHim = `flowing into ${him} until ${his} 胃部因你的精液而胀起并晃动`;
			} else if (V.PC.prostate > 0) {
				fillingHim = `pouring into ${him} until ${he} is stuffed with your cum`;
			} else if (V.PC.balls > 8) {
				fillingHim = `pouring into ${him}`;
			} else {
				fillingHim = `jetting into ${him}`;
			}

			text.push(`${slave.belly < 5000
				? `${He} 跳过微笑，迅速吻了你一下。你将 ${him} 带到沙发上去，坐在你书桌旁边，采用传教士姿势。${He} 将 ${his} 的躯干紧紧地抱在你身上，${his} 的乳房紧贴着你的 ${V.PC.boobs > 300 ? `own;` : `chest; `} 你能感觉到${his}的心跳得厉害。随着性爱达到高潮，${his}的吻变得急切而热烈。${He}紧紧依偎着你，`
				: `${He} 高兴地摇摇晃晃地走过来，凑近给你一个快速的吻。你决定从背后将 ${him} 抱在你的书桌前。${He} 把 ${himself} 抵在家具上，${he} 感受到你的手在 ${his} ${bellyAdjective(slave)} 的腹部游走。你开始猛烈地进入 ${him}，当性爱达到高潮时，${his} 的呼吸变得急促，${his} 发出热情的呻吟。当你们各自达到高潮时，${he} 将 ${himself} 推回你身上，感受着`}
			your semen ${fillingHim} as ${he} rides the downslope of ${his} orgasm. ${He} kisses you and promises to do ${his} best to use ${his} womb to make ${superfetation ? `another` : `a`} good slave for you.`);
		} else if (hesitant) {
			let full = '';

			if (V.PC.prostate > 1) {
				full = ` far beyond capacity`;
			} else if (V.PC.prostate > 0) {
				full = ` beyond capacity`;
			} else if (V.PC.balls > 8) {
				full = ` to capacity`;
			}

			text.push(`${He} 顺从地躺在你办公桌旁的沙发上${hasAnyLegs(slave) ? ` 有 ${his} 条腿${hasBothLegs(slave) ? `s spread` : ` moved aside`}` : ``}. 你跪在地上，进入 ${him}${hasAnyLegs(slave) ? `, a hand on ${hasBothLegs(slave) ? `each of ${his} legs` : `${his} leg`} to give you purchase` : ``}. 抽插猛烈而迅速， ${he} gasps and whines. ${slave.belly > 100000 ? `你抬手逗弄${his}那因怀孕而紧绷隆起的腹部。` : `你伸手下去粗暴地揉捏${his}的乳房。`} ${He} begs you not to cum inside ${him}, knowing ${he}'受孕，但很快便分不清 ${his} fears as ${he} enjoys ${himself}. ${He} bites ${his} lip and moans as ${he} climaxes. You follow ${him} 随着你最后深深一顶、填满其中，她越过了高潮的边缘 ${his} squeezing fuckhole${full} with your cum; ${he} 倒吸一口凉气，露出担忧的神色，明白了你所做的事。`);
		} else if (resistant) {
			if (V.PC.prostate > 1) {
				fillHim = `filling ${him} until ${his} 腹部因你的精液而鼓起，晃动着`;
			} else if (V.PC.prostate > 0) {
				fillHim = `pouring into ${him} until ${he} is stuffed with your cum`;
			} else if (V.PC.balls > 8) {
				fillHim = `pouring into ${him}`;
			} else {
				fillHim = `blow your load`;
			}

			text.push(`${He} tries to refuse, so you bend the disobedient slave over your desk and take ${him} hard from behind. ${His} breasts slide back and forth across the desk. You give ${his} 在你猛烈抽插时，朝臀部来上几记漂亮的狠拍 ${him}. ${He} 咕哝着、呻吟着，但知道不该试图逃跑。 ${He} begs you not to cum inside ${him}, knowing ${he}'s fertile, and sobs when ${he} feels you ${fillHim} despite ${his} pleas.`);
		}
	}

	const attempts = jsRandom(3, 9);
	seX(slave, slave.mpreg ? `anal` : `vaginal`, V.PC, "penetrative", attempts);

	const riskyWeek = isFertile(slave);
	let success = riskyWeek;
	if (V.menstruation === 1 && V.menstruationKnown > 0) {
		const pregChance = riskyWeek ? 95 : 0;
		success = jsRandom(0, 100) < pregChance;
	}

	if (success) {
		success = tryKnockMeUp(slave, 100, 2, V.PC);
	}

	if (slave.pregKnown === 1) {
		if (success) {
			text.push(`你整周都重复这一仪式，确保 ${slave.slaveName}`);

			if (superfetation) {
				text.push(`has <span class="pregnant">added your child</span> to ${his} pregnancy.`);
			} else {
				text.push(`is <span class="pregnant">carrying your child.</span>`);
			}
		}
	} else if (V.pregnancyKnown === 0 && !success) {
		text.push(`尽管整周都重复这一仪式, ${slave.slaveName} <span class="red">未能怀上你的孩子。</span>`);
	} else {
		text.push(`You repeat this ritual throughout the week, expecting to`);

		if (superfetation) {
			text.push(`add your child to ${slave.slaveName}'s 怀孕。`);
		} else {
			text.push(`impregnate ${slave.slaveName} with your child.`);
		}
	}

	if (FutureSocieties.isActive('FSRestart') && (!slave.breedingMark || V.propOutcome === 0) && V.eugenicsFullControl !== 1) {
		text.push(`Rumors spread about ${slave.pregKnown === 1 && success ? `you` : `your attempts at`} fucking your slaves pregnant; the Societal Elite are <span class="reputation dec">very displeased</span> by these rumors.`);
		V.failedElite += 5;
	}

	if (FutureSocieties.isActive('FSGenderRadicalist') && slave.mpreg) {
		text.push(`社会 <span class="reputation inc">approves</span> of ${slave.pregKnown === 1 && success ? `you` : `your attempts at`} fucking your slaves' asses pregnant; 这推进了这样一种理想：奴隶所需的一切不过是 ${his} 后面。`);
		FutureSocieties.Change("FSGenderRadicalist", 1);
	} else if (FutureSocieties.isActive('FSGenderFundamentalist')) {
		if (slave.mpreg) {
			text.push(`社会 <span class="reputation dec">is disgusted</span> 通过这种堕落的繁殖方式。`);
			FutureSocieties.Change("FSGenderFundamentalist", -1);
		} else {
			text.push(`社会 <span class="reputation inc">approves</span> of ${slave.pregKnown === 1 && success ? `you` : `your attempts at`} putting a new slave in ${him}; 这宣扬了所有奴隶都应为她们的主人孕育后代的观念。`);
			FutureSocieties.Change("FSGenderFundamentalist", 1);
		}
	}

	App.Events.addNode(frag, text);

	return frag;
};
