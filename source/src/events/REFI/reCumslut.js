App.Events.REFICumslut = class REFICumslut extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
		];
	}

	actorPrerequisites() {
		return [
			[ // event slave /InterestTargetID
				s => App.Events.qualifiesForREFIeventSlave(s)
			],
			[ // and subslave /subID
				s => App.Events.qualifiesForREFIsubSlave(s, "cumslut"),
				s => ["none", "ring gag"].includes(s.mouthAccessory),
				s => canMove(s) || hasAnyArms(s),
				canTaste
			]
		];
	}

	execute(node) {
		const [eventSlave, subSlave] = this.actors.map(a => getSlave(a));
		const {He, he, his, him, himself} = getPronouns(eventSlave);
		const {he2, his2, He2} = getPronouns(subSlave).appendSuffix("2");

		App.Events.drawEventArt(node, [eventSlave, subSlave], [eventSlave.clothes, "no clothing"]);

		let t = [];

		if (V.PC.dick > 0) {
			t.push(`你醒来时感觉到`);
			t.push(contextualIntro(V.PC, subSlave, true));
			t.push(`急切地吮吸着你的阴茎。${He2}正卖力地让${his2}的嘴在你的阴茎上上下吞吐。说实话，${subSlave.slaveName}的口交并不完美：${he2}太爱精液了，以至于${he2}多半是带着期待享受口交，通常还会设法让接受者尽快射精，好把${his2}最爱的美味更快地送进${his2}嘴里。不过，${his2}的热情还是很受用的，而且${he2}确实获准在你平常的时间用这种方式叫醒你。完事后你起身，注意到`);
			t.push(contextualIntro(subSlave, eventSlave, true));
			t.push(`在你卧室门口。你把 ${him} 叫了进来。`);
			seX(subSlave, "oral", V.PC, "penetrative");
		} else {
			t.push(`你遇到${subSlave.slaveName}时，她正处在一场似乎即将结束的即兴 blowjob 中。一个接一个，市民们从${his2}张开的嘴里抽出阴茎，将精液射入其中。站在你这里，就能明显看到${his2}脸上洋溢着幸福，而当你看着眼前这一幕时，你注意到`);
			t.push(contextualIntro(subSlave, eventSlave, true));
			t.push(`在房间门口。你把 ${him} 叫了进来。`);
			actX(subSlave, "oral", 4);
		}

		App.Events.addParagraph(node, t);
		t = [];

		t.push(`${eventSlave.slaveName} 在解释 ${himself} 前犹豫了一下，而 ${SlaveTitle(eventSlave)} 显然被激起了兴趣：`);
		if (eventSlave.chastityPenis === 1) {
			t.push(`${he}正有一串串前列腺液从${his}的贞操笼里漏出。`);
		} else if ((eventSlave.dick > 0) && (eventSlave.hormoneBalance >= 100)) {
			t.push(`尽管${his}充满激素的身体再也无法让${his}的阴茎硬起来，但${he}的${his}器官上仍挂着一串前液。`);
		} else if (eventSlave.dick > 0 && eventSlave.balls > 0 && eventSlave.ballType === "sterile") {
			t.push(`尽管${his}无用的睾丸已经使不出力气让${his}的阴茎再硬起来，${he}却有一串前列腺液从${his}疲软的阴茎上滴落。`);
		} else if ((eventSlave.dick > 0) && (eventSlave.balls === 0)) {
			t.push(`尽管${his}被阉割的身体再也无法让${his}的阴茎硬起来，但${he}的${his}疲软器官上仍挂着一串前液。`);
		} else if (canAchieveErection(eventSlave)) {
			if (eventSlave.dick > 4) {
				t.push(`${his} 巨大的阴茎挺立着，像一根桅杆。`);
			} else if (eventSlave.dick > 2) {
				t.push(`${he}正表现出令人印象深刻的勃起。`);
			} else if (eventSlave.dick > 0) {
				t.push(`${his} 小小的阴茎坚硬如石。`);
			}
		} else if (eventSlave.dick > 7) {
			t.push(`${he}有一串前列腺液从${his}勃起的阴茎上流下。`);
		} else if (eventSlave.dick > 0) {
			t.push(`${he}有一串前列腺液从${his}疲软的阴茎上流下。`);
		} else if (eventSlave.clit > 0) {
			t.push(`${his} 大阴蒂明显充血。`);
		} else if (eventSlave.vagina > -1) {
			if (eventSlave.nipples !== "fuckable") {
				t.push(`${his} 乳头变硬且`);
			}
			t.push(`${his}的阴唇上泛着光泽。`);
		} else if (eventSlave.balls > 0) {
			if (eventSlave.nipples !== "fuckable") {
				t.push(`${his} 乳头变硬且`);
			}
			t.push(`从${his}毫无特征的裆部流出一股明显的预精液。`);
		} else {
			if (eventSlave.nipples !== "fuckable") {
				t.push(`${his} 乳头变硬且`);
			}
			t.push(`${him}周围弥漫着明显的情欲气息。`);
		}
		t.push(`看来 ${he} 经过时`, contextualIntro(eventSlave, subSlave), `was`);
		if (V.PC.dick === 0) {
			t.push(`在 ${his2} 的小型口交聚会进行到一半时。`);
		} else {
			t.push(`blowing you.`);
		}

		t.push(`${He} 痛苦地咽了口唾沫，对着`);
		if (canSee(eventSlave)) {
			t.push(`看到心满意足的精液奴在${his2}嘴里搅动精液。`);
		} else {
			t.push(`满足的精液奴品味着新鲜精液的声音。`);
		}
		t.push(`应该可以鼓励这种迷恋，或者暂时引导${him}远离它。`);

		App.Events.addParagraph(node, t);
		App.Events.addResponses(node, [
			new App.Events.Result(`让${him}也变成肉便器`, turn),
			new App.Events.Result(`暂时让 ${him} 远离精液痴迷`, steer),
		]);

		/** @returns {string[]} */
		function turn() {
			t = [];

			t.push(`把奴隶的性欲集中到精液上并不像其他一些调教那样容易，原因很简单：就连你自己的精液供应也有限，把它全浪费在……上未免可惜 ${him}. So, you take another approach; you instruct ${eventSlave.slaveName} to accompany ${subSlave.slaveName}, and vice versa, whenever their duties permit. They're to act as sexual partners, and share cum whenever there's any forthcoming. They spend the week giving blowjobs whenever they can, and making out to swap the cum back and forth afterward. If someone insists on penetrating them instead, that just means that the other has to suck it out of them before they can share it. Most importantly, ${eventSlave.slaveName} is punished if ${he} ever orgasms without cum in ${his} mouth. Soon, ${he} gets aroused by the mere`);
			if (canSmell(eventSlave)) {
				t.push(`scent`);
			} else {
				t.push(`thought`);
			}
			t.push(`这些东西。<span class="devotion inc">${He}对你更加顺从了，</span>而<span class="fetish gain">${his}的性欲现在集中在精液上。</span>`);
			eventSlave.devotion += 4;
			seX(eventSlave, "oral", "public", "penetrative", 50);
			seX(subSlave, "oral", "public", "penetrative", 50);
			eventSlave.fetish = "cumslut";
			eventSlave.fetishKnown = 1;
			eventSlave.fetishStrength = 65;
			return t;
		}

		/** @returns {string[]} */
		function steer() {
			t = [];

			t.push(`好的奴隶会根据主人的意愿而兴奋，而不是他们自己的愚蠢倾向。你在 ${he}能表达 ${his}对精液的兴趣之前叫来 ${eventSlave.slaveName}，和`);
			if ((canDoVaginal(eventSlave) && eventSlave.vagina > 0) || (canDoAnal(eventSlave) && eventSlave.anus > 0)) {
				t.push(`操弄 ${him} 直到 ${he} 达到高潮，但你小心地将精液远离 ${him}。`);
			} else {
				t.push(`享受${him}直到${he}达到高潮，确保整个过程不涉及精液。`);
			}
			t.push(`你会留意 ${him}，而经过这次纠正，<span class="devotion inc">${he} 会对你更加顺从。</span>`);
			if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
				t.push(VCheck.Vaginal(eventSlave, 1));
			} else if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
				t.push(VCheck.Anal(eventSlave, 1));
			}
			eventSlave.devotion += 4;
			return t;
		}
	}
};
