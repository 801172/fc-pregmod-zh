App.Events.RESSFucktoyTribbing = class RESSFucktoyTribbing extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => fuckSlavesLength() > 2,
			() => V.PC.vagina > -1,
			() => V.PC.dick === 0,
		];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				canTalk,
				s => [Job.CONCUBINE, Job.FUCKTOY, Job.MASTERSUITE].includes(s.assignment),
				s => s.devotion > 20,
				s => s.trust >= -20,
				canDoVaginal,
				s => s.dick === 0,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself, hers, girl, woman
		} = getPronouns(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const {hisU} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		const r = new SpacedTextAccumulator(node);
		r.push(`以你如此忙碌的头脑，有时你会在半夜醒来，却记不起原因。`);
		if (V.PC.actualAge >= 50) {
			r.push(`随着年龄增长，这类事情变得越来越常见；不过是岁月的一点小小摧残。`);
		}
		r.push(`自然，半夜醒来的感觉与你尚未拥有生态建筑时截然不同。如今，若你不想立刻回到床上继续睡觉，眼前便是一场虚拟的自助盛宴——那些熟睡的奴隶们，肌肤紧贴着床单，呼吸轻柔而均匀，任你随意挑选，仿佛是专为你准备的肉欲盛宴。`);
		r.toParagraph();

		r.push(`你左边的奴隶正仰面睡着，${hisU}后背朝下，轻轻碰着你的髋部和肩膀。而你右边的奴隶则依偎得很近，${his}肩膀枕在你手臂下，${his}头轻轻靠在你的`);
		if (V.PC.boobs >= 1400) {
			r.push(`enormous`);
			if (V.PC.boobsImplant > 0) {
				r.push(`firm`);
			} else {
				r.push(`pillowy`);
			}
			r.push(`breast.`);
		} else if (V.PC.boobs >= 1200) {
			r.push(`huge`);
			if (V.PC.boobsImplant > 0) {
				r.push(`firm`);
			} else {
				r.push(`pillowy`);
			}
			r.push(`breast.`);
		} else if (V.PC.boobs >= 1000) {
			r.push(`big`);
			if (V.PC.boobsImplant > 0) {
				r.push(`firm`);
			} else {
				r.push(`soft`);
			}
			r.push(`breast.`);
		} else if (V.PC.boobs >= 300) {
			r.push(`bare breast.`);
		} else if (V.PC.title === 0) {
			r.push(`flat chest.`);
		} else {
			r.push(`toned chest.`);
		}
		r.push(`${He}在那一边跨坐在你的腿上，随着你苏醒的意识逐渐凝聚，你越来越清楚地意识到`);
		if (eventSlave.belly >= 10000) {
			r.push(`${his} ${belly}的重量`);
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`pregnancy`);
			} else {
				r.push(`stomach`);
			}
			r.push(`on your`);
			if (V.PC.belly >= 5000) {
				r.push(`own gravid`);
			}
			r.push(`middle and`);
		}
		r.push(`感到${his}的阴阜紧贴着你的大腿。${He}在${his}睡梦般的拥抱中把一条腿搭在你的腿上，将${his}自己的`);
		if (eventSlave.muscles > 30) {
			r.push(`muscular`);
		} else if (eventSlave.weight > 10) {
			r.push(`plush`);
		} else {
			r.push(`feminine`);
		}
		r.push(
			`大腿轮流抵着你的私处。这`,
			contextualIntro(V.PC, eventSlave, true)
		);
		r.addToLast(`，在昏暗的光线中凝视着${him}，感受着${his}沉睡中的体温，你感到自己开始湿润起来。`);

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`Make love to ${him}`, love),
			new App.Events.Result(`Fuck ${him}`, fuck),
		]);

		/** @returns {ContainerT} */
		function love() {
			const r = new SpacedTextAccumulator();
			r.push(`你低下头亲吻${him}的嘴唇。${He}缓缓地、轻柔地醒来，${his}${App.Desc.eyesColor(eventSlave)}缓缓睁开，在夜色中显得漆黑。${He}贴着你的嘴唇微笑，透过你们身体间大面积的接触，你感到${his}的脉搏加快。你将手指与${hers}的手指交缠，然后翻身，把${him}压回柔软的床单上。${He}向你张开${himself}，${his}双腿大大分开，用双腿环抱住你，还特意让${his}脚跟顺着你的小腿肚向上滑动，让你的脊背泛起一阵战栗。通过彼此亲吻的嘴唇感受到这一切，${he}对着你微笑，${he}保持着愉悦的表情，而你`);
			if (eventSlave.belly >= 300000 && V.PC.belly >= 5000) {
				r.push(`努力寻找一个能同时应付你的孕肚和${his}的姿势`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`${belly} gravid middle`);
				} else {
					r.push(`${belly} belly`);
				}
				r.push(`and`);
			} else if (eventSlave.belly >= 300000) {
				r.push(`挣扎着找一个能容纳${his} ${belly}的姿势`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnancy`);
				} else {
					r.push(`${belly} belly`);
				}
				r.push(`and`);
			} else if (eventSlave.belly >= 5000 && V.PC.belly >= 5000) {
				r.push(`换成一个能更好容纳你的孕肚和${his}的姿势`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`${belly} gravid middle`);
				} else {
					r.push(`${belly} belly`);
				}
				r.push(`and`);
			} else if (V.PC.belly >= 5000) {
				r.push(`调整姿势以更好地适应你的孕期，并`);
			} else if (eventSlave.belly >= 5000) {
				r.push(`调整姿势，更好地容纳${his}`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnancy`);
				} else {
					r.push(`${belly} belly`);
				}
				r.push(`and`);
			}
			r.push(`开始把你的私处轻轻贴向${hers}。`);
			r.toParagraph();

			if (eventSlave.fetishKnown === 0) {
				r.push(`你对${his}的性丑闻了解甚少，但你确信${he}会尽${his}所能来享受你的性爱，于是你继续这场令人震惊的亲密性交，直到${he}达到高潮。`);
			} else if (eventSlave.fetish === Fetish.NONE) {
				r.push(`知道${him}非常可爱地普通，你继续这种令人震惊的亲密交合，直到${he}达到高潮，一路亲吻着${him}，在你们温柔的 传教士 爱情中`);
			} else if (eventSlave.fetish === "buttslut") {
				r.push(`你知道${his}的喜好，也渴望相互愉悦的亲密感，便把手绕到${him}身后并探到下方，挑逗${his}的屁股。${He}感激地扭了扭${his}的屁股，随即高潮了。`);
				seX(eventSlave, "anal", V.PC, "penetrative");
			} else if (eventSlave.fetish === "cumslut") {
				r.push(`你了解${his}的喜好，也想要彼此愉悦的亲密感，于是把舌头滑进${his}的嘴里，让亲吻变得如此直白性感且具有侵入性，以至于你在以传教士体位做爱的同时，几乎也在进行口交。`);
			} else if (eventSlave.fetish === "sadist") {
				r.push(`你知道${his}的味道，但通过这种亲密的传教士式性爱，你无声地命令${him}加入你，体验更传统的愉悦，哪怕只是片刻。${He}愉快地服从了，迅速达到高潮；也许${he}欣赏这种变化。`);
			} else if (eventSlave.fetish === "masochist") {
				r.push(`了解${his}的口味并渴望互相的亲密愉悦，你用牙齿轻咬${his}的下唇，每次接吻都如此。你用指甲在${his}的侧腹上划过，力度刚好能造成一点疼痛。${He}很快因混合的疼痛和传教士式的亲密而达到高潮。`);
			} else if (eventSlave.fetish === "dom") {
				r.push(`你知道${his}的味道，但通过这种亲密的 missionary 爱爱方式，你无声地命令${him}加入你，一起享受片刻的平等愉悦。${He}似乎带着某种解脱感顺从了，迅速达到高潮；也许${he}喜欢被放在下面。`);
			} else if (eventSlave.fetish === Fetish.SUBMISSIVE) {
				r.push(`对于某些人来说，被压在下面进行传教士式性爱非常合 ${his} 的口味，而 ${he} 的身体则以一种几乎淫秽的速度迅速抵达高潮，肌肉紧缩，喉间发出低沉的喘息，仿佛随时都要喷射出黏液。你放慢节奏，只在偶尔时用坚硬的肉棒轻轻顶蹭，让 ${him} 长时间处于濒临高潮的边缘，汗水顺着脊背滑落，双腿颤抖，每一次呼吸都带着喘息与渴望，仿佛在乞求更多的折磨与快感。`);
			} else if (eventSlave.fetish === "boobs") {
				r.push(`了解 ${his} 的口味并渴望亲密的相互愉悦，你确保你的乳头对齐`);
				if (eventSlave.nipples === "fuckable") {
					r.push(`and interlock`);
				}
				r.push(`尽你所能地配合 ${hers}。你注意到，每当你与 ${him} 做爱并完美做对时，这都会让 ${hers} 因快感而猛地一颤。`);
			} else if (eventSlave.fetish === "pregnancy" && eventSlave.pregKnown === 1) {
				r.push(`对于${his}来说，作为传教士式性爱的下位者非常符合他的口味，尽管${he}已经怀孕了。${He}缓慢地达到高潮，享受着成为你的${woman}的感觉。`);
			} else if (eventSlave.fetish === "pregnancy") {
				r.push(`对于${his}来说，作为被爱的一方进行一些传教士式的性爱非常合口味，尽管这次经历不太可能让${him}怀孕。${He}缓慢地达到高潮，享受着成为你的${woman}的感觉。`);
			}
			if (eventSlave.dick === 0) {
				tryKnockMeUp(V.PC, 5, 0, eventSlave);
			}
			if (V.PC.dick === 0) {
				tryKnockMeUp(eventSlave, 5, 0, V.PC);
			}
			r.push(`当你与${him}做爱时，轻柔的动作、女性的叹息和微妙的欢愉气息唤醒了同床的其他奴隶，她们开始彼此亲昵。当你重新入睡时，你被某种非常像女同性恋天堂的景象包围着。${eventSlave.slaveName}再次依偎到你身边，以<span class="trust inc">因爱而生的信任拥抱着你。</span>`);
			eventSlave.trust += 4;
			seX(eventSlave, "vaginal", V.PC, "penetrative");
			r.toParagraph();
			return r.container();
		}

		/** @returns {ContainerT} */
		function fuck() {
			const r = new SpacedTextAccumulator();
			r.push(`你感到自己的性欲在体内疯狂地涌动，一波接一波，如同潮水般不断上涨，直到再也无法控制，最终爆发出一阵难以抑制的冲动。它来了，你像一只野猫般滑行，扭动着身体，直到你的头刚好到达 ${his} 英尺的高度。就在这时，你迅速将一条腿伸入 ${hers}，从它最方便的起点开始缓缓推进。 ${He} 突然惊醒，感受到自己正被粗暴地操控，紧接着，她彻底清醒过来，震惊于自己与你阴蒂之间那种几乎要融为一体、紧密贴合到极致的令人羞辱的亲密接触，湿润的体液在两人之间缓缓流淌，仿佛在羞辱她的羞耻与无力。`);
			r.toParagraph();

			r.push(`你双手抓住${his}的大腿上部，把${him}拉向自己，向${him}顶磨，尽可能彻底地操着${him}，这差不多是一个没有阴茎的人操${woman}所能达到的极限。${He}绝对乐意，你看见${his}的双眼在昏暗中猛地睁大，快感的全部重量狠狠撞向${him}。这姿势算不上缠绵做爱，因为你们的脸在性爱中隔着尽可能远的距离，但去他的亲吻，你是来操的。自然，这番变化也把其他人都弄醒了，没过多久，一场名副其实的女同性恋群交就上演了。结束后，${eventSlave.slaveName}发现${himself}筋疲力尽地回来睡觉，你的一只手臂蜷曲着`);
			if (eventSlave.belly >= 5000) {
				r.push(`under ${his} ${belly}`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnancy`);
				} else {
					r.push(`belly`);
				}
			} else {
				r.push(`around ${his} middle`);
			}
			r.push(`占有性地托住${his}的小穴。${He}发现<span class="devotion inc">${he}并不介意。</span> ${He}是你的${girl}。`);
			eventSlave.devotion += 4;
			seX(eventSlave, "vaginal", V.PC, "penetrative");
			if (eventSlave.dick === 0) {
				tryKnockMeUp(V.PC, 5, 0, eventSlave);
			}
			if (V.PC.dick === 0) {
				tryKnockMeUp(eventSlave, 5, 0, V.PC);
			}
			r.toParagraph();
			return r.container();
		}
	}
};
