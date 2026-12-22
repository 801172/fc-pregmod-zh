App.Events.PEPitFight = class PEPitFight extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.BodyguardID !== 0,
		];
	}

	actorPrerequisites() {
		return [];
	}

	execute(node) {
		let r = [];
		V.nextButton = "Continue";
		const slave = S.Bodyguard;
		const {
			He, His,
			he, him, his, himself
		} = getPronouns(slave);

		const deadlinessValue = deadliness(slave).value;

		App.Events.drawEventArt(node, slave, "no clothing");

		r.push(
			`该是你为你的保镖报名的私人格斗开场的时候了。比赛将在一家颇受尊重的俱乐部的后室举行。地面上嵌着一个擂台，周围只留出些许空间供少数观众围观，但整个场地布置得极为简陋，几乎只够容纳那具即将被撕裂的身躯。这项运动才刚刚起步，血腥与残酷的序幕即将拉开。`,
			App.UI.DOM.slaveDescriptionDialog(slave),
			`率先走进环形场地的是${He}。${He}赤身裸体，手持一把简单的单刃直剑，与${his}对手将使用的武器一模一样。这场战斗将是公平的。`
		);

		App.Events.addParagraph(node, r);
		r = [];

		r.push(`在擂台对面，${his}对手的主人礼貌地向你点头，并打量${slave.slaveName}。`);

		if (slave.skill.combat > 30) {
			r.push(`${His} 的战斗技能大幅提高了${his}的致命性。`);
		}

		if (V.AgePenalty !== 0) {
			if (slave.physicalAge >= 100) {
				r.push(`${He}似乎在某种程度上已做好赴死的准备。`);
			} else if (slave.physicalAge >= 85) {
				r.push(`${He}尽量不在战斗前浪费${his}体力，知道${his}年事已高，${him}不可能再有第二次喘息的机会。`);
			} else if (slave.physicalAge >= 70) {
				r.push(`${He}在${his}的高龄下，仍尽${he}所能扶稳${himself}。`);
			}
		}

		if (slave.muscles > 95 && slave.height >= 185) {
			r.push(`${His}的巨大肌肉看起来令人生畏，而且尽管体量惊人，${he}足够高，不会被它们妨碍。`);
		} else if (slave.muscles > 95) {
			r.push(`${His}巨大的肌肉令人望而生畏，但可能会妨碍${his}的灵活性。`);
		} else if (slave.muscles > 30) {
			r.push(`${His}肌肉线条匀称而有力，颇为养眼。`);
		} else if (slave.muscles < -95) {
			r.push(`${He}连站都几乎站不稳，更别说准备好${his}武器了。${His}无力的尝试引来围观者一阵哄堂大笑。`);
		} else if (slave.muscles < -30) {
			r.push(`${He} 艰难地举起${his}的武器。${His}无力的尝试引来围观者一阵大笑。`);
		} else if (slave.muscles < -5) {
			r.push(`${He}相当体弱；面对几乎任何真正的对手，${he}都很可能会处于下风。`);
		}

		if (slave.height >= 170) {
			r.push(`${His}的身高让${him}使用${his}剑时拥有攻击距离优势。`);
		}

		if (slave.health.condition > 50) {
			r.push(`${His}的健康焕发使${him}成为更强的战斗者。`);
		}

		if (slave.weight > 190) {
			r.push(`${His}极度的体重几乎使${him}无法动弹。${He}连挪动都很吃力，更不用说战斗了。`);
		} else if (slave.weight > 160) {
			r.push(`${His} 极端的体重使 ${his} 的活动能力和关节活动范围受到限制，令 ${him} 成为容易下手的目标。`);
		} else if (slave.weight > 130) {
			r.push(`${His} 过重的体重妨碍了 ${him} 作为地下拳手。`);
		} else if (slave.weight > 30) {
			r.push(`${His}沉重的体重在坑斗士的格斗中是一种拖累。`);
		} else if (slave.weight < -10) {
			r.push(`${His}体重过轻，作为斗坑格斗士是个劣势。`);
		}

		if (slave.health.condition < -50) {
			r.push(`${His}的健康不佳使${him}成为较弱的战斗者。`);
		}

		if (slave.health.tired > 90) {
			r.push(`${He}筋疲力尽，几乎睁不开眼；${he}不会反抗。`);
		} else if (slave.health.tired > 60) {
			r.push(`${He} 疲惫不堪，很可能根本料不到。`);
		} else if (slave.health.tired > 30) {
			r.push(`${He}很疲惫，挨打的可能比打人的可能更大。`);
		}

		if (slave.pregKnown === 1 || slave.bellyPreg >= 1500) {
			if (slave.bellyPreg >= 750000) {
				r.push(`${His} monolithic pregnancy guarantees ${his} loss; not only is ${he} on the verge of splitting open, but it is an unmissable, indefensible target that threatens to drag ${him} to the ground. ${He} 连绕过那紧绷的隆起发动攻击都没有希望，更不用说阻止了 ${his} 对手。`);
			} else if (slave.bellyPreg >= 600000) {
				r.push(`${His} 巨大的孕肚几乎是必败无疑; ${he} 几乎站都站不稳，更别说战斗了。`);
			} else if (slave.bellyPreg >= 450000) {
				r.push(`${His}巨大的孕肚几乎注定会落败；它为${his}的对手提供了一个无法错过、无从防守的目标。`);
			} else if (slave.bellyPreg >= 300000) {
				r.push(`${His}巨大的孕腹阻碍了${his}的行动，也极大地妨碍了${him}。${He}费尽心思也想不出${he}该如何保护${his}那庞大的身躯。`);
			} else if (slave.bellyPreg >= 150000) {
				r.push(`${His} 巨大的孕肚阻碍了 ${his} 的行动，并极大地拖慢了 ${him}。`);
			} else if (slave.bellyPreg >= 100000) {
				r.push(`${His} 巨大的肚子妨碍了 ${his}，还压得 ${him} 行动沉重。`);
			} else if (slave.bellyPreg >= 10000) {
				r.push(`${His}巨大的腹部笨重累赘，妨碍了${his}的行动。`);
			} else if (slave.bellyPreg >= 5000) {
				r.push(`${His} 的怀孕晚期会使 ${him} 的效果大打折扣。`);
			} else if (slave.bellyPreg >= 1500) {
				r.push(`${His}日益明显的孕肚让${him}在战斗中分心。`);
			} else {
				r.push(`在${him}体内刚刚开始孕育的生命使${him}在战斗中分心。`);
			}
		} else if (slave.bellyImplant >= 1500) {
			if (slave.bellyImplant >= 750000) {
				r.push(`${His} monolithic, ${slave.bellyImplant}cc implant-filled belly guarantees ${his} loss; not only is ${he} on the verge of splitting open, but it is an unmissable, indefensible target that threatens to drag ${him} to the ground. ${He} 连绕过那紧绷的隆起发动攻击都没有希望，更不用说阻止了 ${his} 对手。`);
			} else if (slave.bellyImplant >= 600000) {
				r.push(`${His} titanic, ${slave.bellyImplant}cc 塞满植入物的肚子几乎是必败无疑; ${he} can barely stand let alone fight. Not only is it cripplingly heavy, unwieldy and an easy target, but ${he} 能感觉到它正绷紧着勉强容纳被强行灌入的大量填充物。`);
			} else if (slave.bellyImplant >= 450000) {
				r.push(`${His}那巨大的、装填了${slave.bellyImplant}cc植入物的肚子几乎等于必输无疑；它为${his}对手提供了一个无法错过、无法防守的目标。`);
			} else if (slave.bellyImplant >= 300000) {
				r.push(`${His}那装满${slave.bellyImplant}cc植入物的巨大肚子极其沉重笨拙，而且是个容易命中的目标，简直让${him}在战斗中陷入绝境。`);
			} else if (slave.bellyImplant >= 150000) {
				r.push(`${His}巨大、装满${slave.bellyImplant}cc植入物的肚子妨碍了${his}的行动，并大大拖慢了${him}。`);
			} else if (slave.bellyImplant >= 100000) {
				r.push(`${His}巨大且塞满${slave.bellyImplant}cc植入物的腹部非常沉重笨重，扰乱了${his}的重心，使${him}的效果大打折扣。`);
			} else if (slave.bellyImplant >= 10000) {
				r.push(`${His}庞大且塞满${slave.bellyImplant}cc植入物的腹部非常沉重笨重，扰乱了${his}的重心，使${him}的效果大打折扣。`);
			} else if (slave.bellyImplant >= 5000) {
				r.push(`${His} 巨大、装满 ${slave.bellyImplant}cc 植入物的腹部沉重而笨拙，使 ${him} 效率降低。`);
			} else if (slave.bellyImplant >= 1500) {
				r.push(`${His}肿胀的、填满${slave.bellyImplant}cc植入物的肚子很沉重，使${him}的效率降低。`);
			}
		}
		if (isInLabor(slave)) {
			r.push(`${He}感到阵痛。${His} ${slave.pregType > 1 ? "children" : "child"}就要出生了。`);
		} else if (slave.preg >= slave.pregData.normalBirth && slave.pregControl !== "labor suppressors") {
			r.push(`${He} 随时都要临产了，${he}也知道这一点。`);
		}

		if (slave.bellyFluid >= 10000) {
			r.push(`${His} 极度膨胀、装满 ${slave.inflationType} 的腹部紧绷而疼痛，妨碍了 ${his} 的战斗能力。`);
		} else if (slave.bellyFluid >= 5000) {
			r.push(`${His}胀鼓鼓、塞满${slave.inflationType}的肚子不停晃动，分散了${him}的注意力，也扰乱了${his}的重心。`);
		} else if (slave.bellyFluid >= 2000) {
			r.push(`${His} 鼓胀的 ${slave.inflationType} 肚子又沉又不舒服，让 ${him} 分心。`);
		}

		if (slave.teeth === "pointy") {
			r.push(`${His}锋利的牙齿对${his}的实际效果毫无助益，但确实令人生畏。`);
		}

		if (!canSee(slave)) {
			r.push(`${His} 失去视力意味着必死无疑。`);
		} else if (!canSeePerfectly(slave)) {
			r.push(`${His}的视力不佳使${him}成为较弱的格斗者。`);
		}

		if (!canHear(slave)) {
			r.push(`${His}听力缺失是一个重大缺陷。`);
		} else if (
			(slave.hears === -1 && slave.earwear !== "hearing aids") ||
			(slave.hears === 0 && slave.earwear === "muffling ear plugs")
		) {
			r.push(`${His}听力缺失是一个轻微缺陷。`);
		}

		if (deadlinessValue > 5) {
			r.push(`${slave.slaveName} 显得极为自信，甚至急切地想取悦你。`);
		} else if (deadlinessValue > 3) {
			r.push(`${slave.slaveName} 似乎有些紧张，但还是鼓起 ${himself} 为你战斗。`);
		} else if (deadlinessValue > 1) {
			r.push(`${slave.slaveName} 似乎很恐惧，几乎控制不住 ${himself}。`);
		} else {
			r.push(`${slave.slaveName}显然惊恐万分，如果坑里有出口，可能会逃跑。`);
		}

		r.push(`最后，${his} 对手也入场了。`);

		const randomOpponent = random(1, 120);
		const {
			HeU,
			himU, hisU, heU, womanU, girlU
		} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");
		let opponent;
		if (randomOpponent > 100) {
			r.push(`${HeU}是个魁梧健壮的${girlU}，腰肢纤细，臀部硕大。${HeU}看起来兴奋极了。`);
			opponent = 6;
		} else if (randomOpponent > 80) {
			r.push(`${HeU}是个高大健壮的亚马逊女战士，充满自信。`);
			opponent = 5;
		} else if (randomOpponent > 60) {
			r.push(`${HeU}是个矮小但肌肉发达的${girlU}，正尽${hisU}所能让自己显得自信。`);
			opponent = 4;
		} else if (randomOpponent > 40) {
			r.push(`${HeU}是个高瘦的${womanU}，浑身布满青筋暴起的肌肉，正试图掩饰${hisU}恐惧。`);
			opponent = 3;
		} else if (randomOpponent > 20) {
			r.push(`${HeU}是个相貌尚可的奴隶，身体健壮但显然很害怕。`);
			opponent = 2;
		} else {
			r.push(`${HeU} 是个相貌平平的奴隶，如此害怕`);
			if (V.seePee === 1) {
				r.push(`有尿液顺着${hisU}的腿流下。`);
			} else {
				r.push(`${hisU}的牙齿明显在打颤。`);
			}
			r.push(`${HeU} 一定是真把 ${hisU} 主人惹恼了，才落得这般下场。`);
			opponent = 1;
		}

		r.push(`裁判严肃地宣布这场战斗是不死不休的生死战，并敲响了铃。`);

		App.Events.addParagraph(node, r);
		r = [];

		let damage;
		if (deadlinessValue > (opponent + 1)) {
			r.push(`${slave.slaveName} 感觉到 ${he} 明显强得多，决定在……之前迅速结束 ${his} 对手可能做出什么愚蠢的举动之前。 ${He} feints high and stabs low; ${his} 敌人勉强格挡住这记低刺，但实力弱得多，以至于 ${slave.slaveName} simply overpowers ${himU}, so that ${heU} falls onto ${hisU} 被交锋的力道震得向后退。 ${slave.slaveName} takes one step forward and runs ${his} sword through the prostrate slave's heart. This victory has <span class="reputation inc">won you some renown</span> and <span class="cash inc">a sum of money</span> 来自每一位观众。`);
			repX(500, "pit", slave);
			cashX(5000, "pit", slave);
			damage = 0;
			slave.counter.pitWins += 1;
			slave.counter.pitKills += 1;
			V.pitKillsTotal += 1;
		} else if (deadlinessValue > (opponent)) {
			r.push(`战斗漫长而令人疲惫。${slave.slaveName}与${his}对手在技巧上势均力敌，因此双方都没有冒愚蠢的风险，战斗 protracted 而血腥，两名奴隶都受了可怕但并不致命的伤口。最终，${slave.slaveName}更胜一筹的体格占了上风，${his}对手因力竭和失血而倒下。${slave.slaveName}踉跄着走过去，割开了${hisU}的喉咙。这场胜利<span class="reputation inc">为你赢得了一些声望</span>，以及<span class="cash inc">一笔钱</span>，来自每一位观众，不过`);
			repX(500, "pit", slave);
			cashX(5000, "pit", slave);
			damage = 50;
			slave.counter.pitWins += 1;
			slave.counter.pitKills += 1;
			V.pitKillsTotal += 1;
		} else if (deadlinessValue > (opponent-1)) {
			r.push(`战斗漫长而令人疲惫。${slave.slaveName}与${his}对手在技巧上势均力敌，因此双方都没有冒愚蠢的风险，战斗 protracted 而血腥，两名奴隶都受了可怕但并不致命的伤口。最终，${slave.slaveName}较差的体格让${him}败下阵来，${he}因力竭和失血而倒下。当${he}瘫倒时，${he}带着歉意与你目光相接。${His}对手踉跄着走过去，割开了${his}的喉咙。`);
			damage = 1000;
		} else {
			r.push(`${slave.slaveName} 从一开始就处于下风。第一个回合，${his} 的对手越过 ${him}，在 ${heU} 闪避时划开了 ${his} 大腿上的一道长伤口。${slave.slaveName} 因此受伤，没能挡住一记斩击，${his} 另一侧的跟腱被砍断。${he} 跪在 ${his} 双膝上，勉强再挡开一击，但第二击还是剖开了 ${his} 腹部。`);
			damage = 1000;
		}

		healthDamage(slave, damage);
		if (slave.health.health < -90) {
			r.push(`${slave.slaveName} <span class="health dec">已被杀害。</span>`);
			removeSlave(slave, {dead: true});
		} else if (damage) {
			r.push(`${slave.slaveName} <span class="health dec">受了重伤。</span>`);
		}

		V.pitFightsTotal++;
		App.Events.addParagraph(node, r);
	}
};

