App.Events.PShootResult = class PShootResult extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return []; // always executes if queued
	}

	get eventName() {
		return "射击结果";
	}

	execute(node) {
		let r = [];
		const {hisU} = getNonlocalPronouns(V.seeDicks).appendSuffix('U');
		r.push(`你乘坐租来的垂直起降豪华轿车被送到主人的生态建筑。他的生态建筑顶部向外张开，形成一块平坦空间，上面有一座被草坪环绕的经典乔治亚式宅邸。在对少数几位富有的与会者进行简短招待后，主人请大家注意。“女士们，先生们，”他说，“我今天想在这里庆祝许多本不该被允许废止的事物回归。”`);
		App.Events.addParagraph(node, r);
		r =[];
		r.push(`他领着队伍走向一片宽阔的草坪，草坪一侧放着一张长长的桌子，桌上整齐地摆放着几把帅气的单管散弹枪，枪身泛着冷光，仿佛在等待着什么。他继续说道：“过一会儿，一些非常优质的牲畜将被牵到这里。它们被告知，如果能从草坪的一侧跑到另一侧，就会被释放。”他眨了眨眼，嘴角勾起一抹意味深长的笑，“当然，这些枪里装的是电击弹。无论你打下什么，都可以带回家——不过别担心，它们不会死，只是会被电得全身抽搐，瘫软在地，任你处置。”他伸手轻轻抚摸着枪管，语气低沉而充满诱惑，“你想怎么玩，就怎么玩。”`);
		App.Events.addParagraph(node, r);
		r =[];
		r.push(`一群赤裸的奴隶被驱赶到草坪上，沿着边缘的环形装置被锁链牢牢固定，他们都有着苍白或浅色的皮肤——也许是为了更好地展示那些尚未形成的伤痕。但除此之外，他们极其多样化，每个人在某种程度上都异常地强壮，肌肉隆起，皮肤紧绷，仿佛随时准备承受残酷的折磨。当你和你的同伙准备就绪后，你的主人会朝空中开一枪，然后所有被锁链束缚的奴隶同时被释放，他们发出低沉的呻吟，身体因长期束缚而僵硬，汗水顺着脊背滑落。你很容易击中他们中的任何一个，但你只有一发子弹，必须慎重选择目标。`);
		App.Events.addParagraph(node, r);
		IncreasePCSkills('warfare', 2);

		const responses = [];
		responses.push(new App.Events.Result(`击打那个即将成功穿过草坪的肌肉奴隶`, muscle));
		if (V.minimumSlaveAge <= 8) {
			responses.push(new App.Events.Result(`抽打那个臀部宽得不自然、艰难前行的年轻奴隶`, wideHips));
		}
		responses.push(new App.Events.Result(`打击落在后面那个丰满的年长奴隶`, plush));

		if (V.seeDicks !== 0 || V.makeDicks !== 0) {
			responses.push(new App.Events.Result(`用胸部、阴道和令人印象深刻的阴茎抽打奴隶`, dick));
		}

		App.Events.addResponses(node, responses);

		function adjustSkin(slave) {
			switch (slave.race) {
				case "black":
					slave.origSkin = "light brown";
					break;
				case "white":
					slave.origSkin = either("pale", "非常苍白");
					break;
				case "latina":
				case "indo-aryan":
				case "malay":
				case "middle eastern":
				case "semitic":
					slave.origSkin = "light";
					break;
				case "pacific islander":
				case "amerindian":
					slave.origSkin = "light olive";
					break;
				case "asian":
					slave.origSkin = either("light", "fair", "pale", "非常苍白");
					break;
				case "southern european":
					slave.origSkin = either("light", "fair");
					break;
				default:
					slave.origSkin = "light";
			}
			applyGeneticColor(slave);
		}

		function muscle() {
			const el = new DocumentFragment();
			let r = [];
			const slave = GenerateNewSlave("XX", {
				disableDisability: 1, ageOverridesPedoMode: 1, minAge: 16, maxAge: 28
			});
			slave.origin = "你在与其他生态建筑所有者的霰弹枪比赛中赢得了$him。";
			adjustSkin(slave);
			slave.lips = random(5, 25);
			slave.anus = 1;
			slave.skill.vaginal = 15;
			slave.skill.oral = 15;
			slave.skill.anal = 15;
			slave.skill.whoring = 0;
			slave.skill.entertainment = 0;
			actX(slave, "vaginal");
			slave.devotion = 25;
			slave.trust = 5;
			slave.oldDevotion = 25;
			slave.face = 0;
			slave.vagina = 1;
			slave.preg = 0;
			slave.contraceptives = 1;
			slave.muscles = 50;
			slave.weight = 0;
			setHealth(slave, 80, undefined, undefined, undefined, 0);
			slave.boobs = 400;
			slave.natural.boobs = slave.boobs;
			slave.butt = 2;
			slave.waist = 0;
			slave.fetish = "none";
			slave.behavioralFlaw = "arrogant";
			slave.sexualFlaw = "idealistic";
			App.Events.drawEventArt(node, slave);
			newSlave(slave);// skip New Slave Intro
			const {
				He,
				he, his, him, himself, girl
			} = getPronouns(slave);
			r.push(`你决定拦下那个即将赢得 ${his} 自由的健壮奴隶 ${girl}，将电击弹射入 ${his} 肌肉发达的臀部。${He} 身体一僵，低吼着在草地上滑行。你的电击弹与 ${V.assistant.name} 相连，每当 ${he} 试图继续逃跑时，${V.assistant.name} 就会再次电击 ${him}。${his} 眼中闪过怒火，但 ${he} 显然懂得如何选择 ${his} 的战斗。当你走近 ${him} 时，${he} 已经弯下腰，呈上 ${himself}，而从 ${his} 私处的油光来看，${he} 似乎甚至设法弄到了一些润滑剂，让这次经历稍微轻松些。尊重一个奴隶是件奇怪的事，但当你就在草地上操 ${him} 时，${he} 在你心中的评价反而更高了。${He} 尽 ${his} 最大努力取悦你，显然已决定在 ${his} 处境下尽 ${his} 最大努力。${He} 在性事上并不熟练，但显然足够聪明，知道何时该顺从。`);

			App.Events.addParagraph(node, r);
			return el;
		}
		function wideHips() {
			const el = new DocumentFragment();
			let r = [];
			const slave = GenerateNewSlave("XX", {
				disableDisability: 1, ageOverridesPedoMode: 1, minAge: 8, maxAge: 8
			});
			slave.origin = "你在与其他生态建筑所有者的霰弹枪比赛中赢得了$him。";
			adjustSkin(slave);
			slave.lips = random(5, 25);
			slave.anus = 0;
			slave.skill.whoring = 0;
			slave.skill.entertainment = 0;
			actX(slave, "vaginal");
			slave.devotion = 25;
			slave.trust = 5;
			slave.oldDevotion = 25;
			slave.face = 25;
			slave.vagina = 1;
			slave.preg = 0;
			if (V.precociousPuberty === 1) {
				slave.pubertyXX = 1;
			}
			slave.muscles = 0;
			slave.weight = -10;
			slave.height = 135;
			setHealth(slave, 80, undefined, undefined, undefined, 0);
			slave.boobs = 200;
			slave.butt = 1;
			slave.waist = -50;
			slave.shoulders = -2;
			slave.hips = 3;
			slave.ovaries = 1;
			slave.hipsImplant = 1;
			slave.skill.anal = 0;
			slave.skill.oral = 0;
			slave.skill.vaginal = 0;
			slave.skill.penetrative = 0;
			slave.fetish = "pregnancy";
			slave.fetishStrength = 60;
			slave.behavioralFlaw = "anorexic";
			slave.sexualFlaw = "idealistic";
			newSlave(slave);// skip New Slave Intro
			App.Events.drawEventArt(node, slave);
			const {
				He,
				he, his, him, himself, girl, loli
			} = getPronouns(slave);
			r.push(`你决定拦下那个正挣扎着逃跑的宽胯 ${loli}，轻松地将电击弹射入 ${his} 宽大的后臀。${He} 身体一僵，${his} 脸朝下摔倒在地。你的电击弹与 ${V.assistant.name} 相连，但既然 ${girl} 连翻身都做不到，更别说站起来，再电击 ${him} 已无必要。${his} 眼中闪过怒火，但 ${he} 完全明白 ${him} 已经完了。当你走近 ${him} 时，${he} 已经把 ${his} 过宽的臀部高高抬起，呈上 ${himself}，${his} 的处女屄开始渗出湿意。看来 ${he} 一直被培养成繁殖奴隶，而 ${he} 似乎很明白 ${his} 的角色，从 ${he} 为你前后摇动 ${his} 臀部的方式就能看出来。你尽情享受着 ${his} 令人满意的紧致屄穴，感觉如此美妙，以至于尽管 ${his} 的处女后穴看起来十分诱人，你还是完全专注于这里。`);

			App.Events.addParagraph(node, r);
			return el;
		}

		function plush() {
			const el = new DocumentFragment();
			let r = [];
			const slave = GenerateNewSlave("XX", {
				disableDisability: 1, ageOverridesPedoMode: 1, minAge: 36, maxAge: 42
			});
			slave.origin = "你在与其他生态建筑所有者的霰弹枪比赛中赢得了$him。";
			adjustSkin(slave);
			slave.vagina = 1;
			slave.skill.vaginal = 15;
			slave.skill.oral = 15;
			slave.skill.whoring = 0;
			slave.skill.entertainment = 0;
			actX(slave, "vaginal");
			slave.devotion = -60;
			slave.trust = -40;
			slave.oldDevotion = -60;
			slave.face = 15;
			slave.ovaries = 1;
			slave.preg = 0;
			slave.contraceptives = 1;
			slave.anus = 0;
			slave.skill.anal = 0;
			slave.skill.penetrative = 0;
			slave.muscles = 20;
			slave.weight = 20;
			setHealth(slave, 30, undefined, undefined, undefined, 0);
			if (slave.lips < 10) {
				slave.lips += 10;
			}
			slave.boobs = 1000;
			slave.natural.boobs = slave.boobs;
			slave.butt = 6;
			slave.waist = -15;
			slave.fetish = "none";
			slave.behavioralFlaw = "bitchy";
			slave.sexualFlaw = "hates anal";
			App.Events.drawEventArt(node, slave);
			const {
				He,
				he, his, him
			} = getPronouns(slave);
			r.push(`你决定放弃后面那个迷人的货色，把电击弹射入${his}巨大的臀部。${He}身体僵直，颓然倒在草地上。你的电击弹与${V.assistant.name}相连，每当${he}试图起身时，${V.assistant.name}就会再次击中${him}。与此同时，一名健壮的奴隶成功穿过了草坪，随着${hisU}的解放手续办完，喜极而泣。难以置信与愤怒充满了你那位仰卧猎物的双眼；等你走到${him}身边时，${he}已气得直吐口水。这景象颇为滑稽，因为${his}的扭动只是更好地展示出${his}傲人的双乳和宽阔的臀部。${He}一定是最近才被奴役的，对奴隶身份还很不适应，以至于你不得不再电击${him}两次，${he}才展示出${his}的孔穴。尽管${his}年纪不小，但${his}那紧得令人满意的小穴更强化了刚为奴的印象；那里实在太舒服，以至于你完全只专注于它，尽管那几乎肯定还是处女的屁眼看起来十分诱人。`);
			newSlave(slave);// skip New Slave Intro

			App.Events.addParagraph(node, r);
			return el;
		}

		function dick() {
			const el = new DocumentFragment();
			let r = [];
			const slave = GenerateNewSlave("XY", {
				disableDisability: 1, ageOverridesPedoMode: 1, minAge: 18, maxAge: 24
			});
			slave.origin = "你在与其他生态建筑所有者的霰弹枪比赛中赢得了$him。";
			adjustSkin(slave);
			slave.skill.vaginal = 15;
			slave.skill.oral = 15;
			slave.skill.whoring = 0;
			slave.skill.entertainment = 0;
			actX(slave, "anal");
			actX(slave, "vaginal");
			slave.devotion = 25;
			slave.trust = 5;
			slave.oldDevotion = 25;
			if (slave.foreskin > 0) {
				slave.foreskin = slave.dick;
			}
			if (slave.balls > 0) {
				slave.scrotum = slave.balls;
			}
			slave.vagina = 1;
			slave.ovaries = 0;
			slave.dick = 6;
			slave.balls = 3;
			slave.face = 0;
			slave.clit = 0;
			slave.preg = -2;
			slave.anus = 2;
			slave.skill.penetrative = 35;
			slave.skill.anal = 35;
			slave.muscles = 0;
			slave.weight = 0;
			setHealth(slave, 30, undefined, undefined, undefined, 0);
			if (slave.lips < 10) {
				slave.lips += 10;
			}
			slave.boobs = 800;
			slave.butt = 4;
			slave.waist = -15;
			slave.fetish = "none";
			slave.sexualFlaw = "none";
			slave.behavioralFlaw = "odd";
			App.Events.drawEventArt(node, slave);
			const {
				He,
				he, his, him
			} = getPronouns(slave);
			r.push(`你决定放弃那个极其罕见的货色，将电击弹射入${his}的腿。${He}身体僵直，瘫倒在草地上，痛苦地尖叫，因为电击使${his}失去了缓冲${his}摔倒的能力，导致${him}落在几乎`);
			if (V.showInches === 2) {
				r.push(`a foot`);
			} else {
				r.push(`三十厘米`);
			}
			r.push(`疲软的鸡巴上。你的电击弹与${V.assistant.name}相连，每当${he}试图起身时，${V.assistant.name}就会再次击中${him}。与此同时，一名健壮的奴隶成功穿过了草坪，随着${hisU}的解放手续办完，喜极而泣。冷漠充满了你那位仰卧猎物的双眼，${he}只是面朝下静静地趴着。不过，${He}服从命令翻身过来，让你看看自己得到了什么。${He}显然是长期精心进行激素治疗的成果。${He}没有植入物，却长着丰满的乳房、女性化的臀部、好看的屁股、丰满的嘴唇和一根巨大的鸡巴。当你操${his}的小穴，接着操${his}的肛门时，${he}甚至勃起了一根巨大的阳具，说明${he}甚至没有靠激素治疗来维持这套不同寻常的特征。`);
			newSlave(slave);// skip New Slave Intro
			App.Events.addParagraph(node, r);
			return el;
		}
	}
};
