App.Events.RECIMilf = class RECIMilf extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => this.validSlave(s),
				s => s.assignment !== Job.QUARTER,
				s => s.devotion >= 10,
				s => s.energy > 60,
				s => s.bodySwap === 0,
				s => (canDoAnal(s) || canDoVaginal(s)),
				canStand,
				canTalk,
				canHear,
				hasAnyArms,
				hasAnyLegs,
			]
		];
	}

	validSlave(slave) {
		return V.RECheckInIDs.some((a) => (a.ID === slave.ID && a.type === "MILF"));
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, hers, him, himself, girl
		} = getPronouns(eventSlave);
		const {title: Master, say: say} = getEnunciation(eventSlave);
		const {womenP} = getSpokenPronouns(V.PC, eventSlave).appendSuffix('P');
		const belly = bellyAdjective(eventSlave);
		const desc = SlaveTitle(eventSlave);
		const hands = hasBothArms(eventSlave) ? "hands" : "hand";
		const legs = hasBothLegs(eventSlave) ? "legs" : "leg";
		const ankles = hasBothLegs(eventSlave) ? "ankles" : "ankle";

		V.RECheckInIDs.deleteWith((s) => s.ID === eventSlave.ID && s.type === "MILF");

		let artDiv = document.createElement("div"); // named container so we can replace it later
		App.Events.drawEventArt(artDiv, eventSlave, "no clothing");
		node.appendChild(artDiv);

		let t = [];
		t.push(App.UI.DOM.slaveDescriptionDialog(eventSlave));
		t.push(`正在你桌前进行检查。当然，${desc}是赤裸的，而且足够投入，觉得这种情况令人兴奋：${he}被${his}的${getWrittenTitle(eventSlave)}在赤裸状态下检查，这本身已经足够性暗示，而以往的检查往往会导致快速的性交。这个淫荡的婊子显然想要这个；`);
		if (eventSlave.chastityPenis === 1) {
			t.push(`${his} 的贞操笼正在滴着前列腺液，而 ${he} 显然对同时感到兴奋和不愿忍受阴茎在其中勃起感到不适。`);
		} else if (canAchieveErection(eventSlave)) {
			t.push(`${his} 的鸡鸡痛苦地勃起。`);
		} else if (eventSlave.dick > 6) {
			t.push(`${his}非人类的阴茎肿胀并渗出预精液。`);
		} else if (eventSlave.dick > 0) {
			t.push(`${his}那可怜地软垂的阴茎几乎在滴着前液。`);
		} else if (eventSlave.clit > 0) {
			t.push(`${his} 的阴蒂足够大，当 ${he} 愿意并准备好时，会明显勃起。`);
		} else if (canDoVaginal(eventSlave)) {
			t.push(`${his}的阴唇上泛着光泽，${he}正满怀希望地对你微笑。`);
		} else {
			t.push(`空气中弥漫着兴奋的气息，而${he}正满怀希望地对你微笑。`);
		}
		t.push(`你的检查要求奴隶将${his}的每个身体部位都呈现在你眼前，而当检查进行到${his}胯部时，`);
		if (eventSlave.belly >= 600000) {
			t.push(`${he}顺从地转过身，小心翼翼地向前靠在${his} ${belly}中间，掀起`);
			if (hasBothLegs(eventSlave)) {
				t.push(`a`);
			} else {
				t.push(`${his}`);
			}
			t.push(`腿搭在${his}的壮硕身躯上，并展示${his}`);
			if (eventSlave.chastityPenis === 1) {
				t.push(`chastity caged dick.`);
			} else if (canAchieveErection(eventSlave)) {
				t.push(`勃起的阴茎紧紧压着${his}的腹部。`);
			} else if (eventSlave.dick > 6) {
				t.push(`肥大的阴茎抵着${his}的下腹。`);
			} else if (eventSlave.dick > 0) {
				t.push(`可怜的疲软阴茎凄惨地垂落在 ${his} 的下腹前。`);
			} else if (eventSlave.labia > 0 && canDoVaginal(eventSlave)) {
				t.push(`阴部，其唇部如此丰盈以至于 ${he}`);
				if (hasBothArms(eventSlave)) {
					t.push(`uses both hands`);
				} else {
					t.push(`uses ${his} hand`);
				}
				t.push(`to peel them apart.`);
			} else if (canDoVaginal(eventSlave)) {
				if (eventSlave.vagina > 1) {
					t.push(`漂亮的大型阴道， ${he} 毫不羞耻地为你张开，`);
				} else if (eventSlave.vagina > 0) {
					t.push(`tight pussy.`);
				} else {
					t.push(`处女的小穴。`);
				}
			} else {
				if (eventSlave.anus > 1) {
					t.push(`经验丰富的肛门， ${he} 为你毫不羞耻地眨眼睛。`);
				} else if (eventSlave.vagina > 0) {
					t.push(`tight anus.`);
				} else {
					t.push(`virgin anus.`);
				}
			}
		} else if (eventSlave.belly >= 100000) {
			t.push(`${he}顺从地转过身，稳住${himself}，然后向前倾身展示${his}`);
			if (eventSlave.chastityPenis === 1) {
				t.push(`chastity caged dick`);
			} else if (canAchieveErection(eventSlave)) {
				t.push(`erect cock`);
			} else if (eventSlave.dick > 6) {
				t.push(`fat member`);
			} else if (eventSlave.dick > 0) {
				t.push(`poor flaccid member`);
			} else if (canDoVaginal(eventSlave)) {
				if (eventSlave.vagina > 1) {
					t.push(`漂亮的大型阴道， ${he} 毫不羞耻地为你张开，`);
				} else if (eventSlave.vagina > 0) {
					t.push(`tight pussy`);
				} else {
					t.push(`virgin pussy`);
				}
			} else {
				if (eventSlave.anus > 1) {
					t.push(`经验丰富的肛门， ${he} 毫无羞耻地对你眨眼睛，`);
				} else if (eventSlave.vagina > 0) {
					t.push(`tight anus`);
				} else {
					t.push(`virgin anus`);
				}
			}
			t.push(`没有${his} ${belly}的肚子碍事。`);
		} else {
			t.push(`${he} 顺从地后退坐到沙发上，张开${his}的${legs}，`);
			if (eventSlave.belly >= 5000 || eventSlave.weight > 95) {
				t.push(`lift ${his} belly,`);
			}
			t.push(`and display ${his}`);
			if (eventSlave.chastityPenis === 1) {
				t.push(`chastity caged dick.`);
			} else if (canAchieveErection(eventSlave)) {
				t.push(`勃起的阴茎，这不需要${he}触碰就能保持直立。`);
			} else if (eventSlave.dick > 6) {
				t.push(`肥胖的阳具，需要 ${his} 用整只手才能把它推直。`);
			} else if (eventSlave.dick > 0) {
				t.push(`可怜的疲软阳具，${he}用拇指和食指将其拉直。`);
			} else if (eventSlave.labia > 0 && canDoVaginal(eventSlave)) {
				t.push(`阴部，其唇部如此丰盈以至于 ${he}`);
				if (hasBothArms(eventSlave)) {
					t.push(`uses both hands`);
				} else {
					t.push(`uses ${his} hand`);
				}
				t.push(`to peel them apart.`);
			} else if (canDoVaginal(eventSlave)) {
				if (eventSlave.vagina > 1) {
					t.push(`漂亮的大型阴道， ${he} 毫不羞耻地为你张开，`);
				} else if (eventSlave.vagina > 0) {
					t.push(`tight pussy.`);
				} else {
					t.push(`处女的小穴。`);
				}
			} else {
				if (eventSlave.anus > 1) {
					t.push(`经验丰富的肛门， ${he} 为你毫不羞耻地眨眼睛。`);
				} else if (eventSlave.vagina > 0) {
					t.push(`tight anus.`);
				} else {
					t.push(`virgin anus.`);
				}
			}
		}
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`你经常在这种检查中向奴隶连连发问；这有助于你判断他们的精神状态，而且用言语检查奴隶的思想，和用眼睛检查他们的身体部位同样重要。你突然清晰地记起当初得到${him}时${eventSlave.slaveName}是什么样子。那时${He}显得更年长。`);
		if (eventSlave.faceImplant > 0) {
			t.push(`当然，从那时起${His}的容貌已经有所改善，让${him}漂亮了不少。`);
		}
		if (eventSlave.ageImplant > 0) {
			t.push(`${he}接受的年龄提升确实掩盖了${his}岁数最明显的一些迹象。`);
		} else if (eventSlave.geneMods.NCS === 1) {
			t.push(`人工诱导的NCS正不出所料地抹去年岁。`);
		} else if (eventSlave.visualAge < eventSlave.physicalAge) {
			t.push(`${he} 使用的减龄霜确实掩盖了 ${his} 岁的一些最明显的痕迹。`);
		}
		t.push(`良好的照料、饮食和锻炼创造了奇迹。但比所有这些微不足道的身体改善更重要的是，${his} ${App.Desc.eyesColor(eventSlave)}中显露出的性渴望让${him}看起来像个青少年。你问${him}，${he}是否还记得你奴役${him}时${he}是什么样子。${He}犹豫着，不知该如何回答，但决定诚实为上，并${say}，`);
		t.push(Spoken(eventSlave, `“我每天都记得，${Master}。我很感激。那时我没觉得自己有多漂亮。”`));
		t.push(`${He} giggles.`);
		t.push(Spoken(eventSlave, `"成为fuckslave真的提升了我的自尊心。`));
		if (eventSlave.energy > 95) {
			t.push(Spoken(eventSlave, `我无法想象回到过去那种性生活那么少的日子。那太糟糕了。`));
		} else if (eventSlave.fetish === "cumslut" && eventSlave.fetishStrength > 60) {
			t.push(Spoken(eventSlave, `我无法想象回到不再总是吸吮鸡巴的生活。那会很糟糕。`));
		} else if (eventSlave.fetish === "buttslut" && eventSlave.fetishStrength > 60) {
			t.push(Spoken(eventSlave, `我无法想象回到几乎没有后庭玩法的生活。那会很糟糕。`));
		} else {
			t.push(Spoken(eventSlave, `那时候我的性生活也不算丰富，跟现在比起来差远了。`));
		}
		t.push(Spoken(eventSlave, `还有, ${Master}."`));
		if (eventSlave.belly >= 600000) {
			t.push(`${He} 将 ${his} 的重量完全移到 ${his} 上 ${eventSlave.bellyPreg >= 2000 ? `pregnant` : `gravid`} 膨胀，翘起 ${his} 阴茎向上，炫耀 ${he} 所有的一切。`);
		} else if (eventSlave.belly >= 100000) {
			t.push(`${He}漂亮地弓起${his}的背，并更向前倾，${his} ${eventSlave.bellyPreg >= 2000 ? `pregnant` : `gravid`} 膨胀着撑开 ${his} 的 ${legs}，展露 ${he} 拥有的一切。`);
		} else {
			t.push(`${He}优美地拱起${his}的背，然后沿着沙发坐垫往下挪动${himself}，把${his} ${hands}从${his}的胯部移开，将${his} ${legs}分得更开，展示出${he}拥有的一切。`);
		}
		t.push(Spoken(eventSlave, `"我其实不太欣赏被 ${V.PC.title !== 0 ? `gorgeous` : `hot`} ${womenP} then, either. Not like I do now..."`));
		App.Events.addParagraph(node, t);


		App.Events.addResponses(node, [
			new App.Events.Result(`然后 ${he} 就能享受一场美妙的挣扎 fuck`, roughSex, virginityWarning()),
			new App.Events.Result(`Appreciate ${his} body`, gentleSex, virginityWarning()),
			new App.Events.Result(`让好色的老${girl}去干活`, partyGirl, virginityWarningDouble()),
		]);

		function roughSex() {
			let virginityLoss = 0;
			let inHole = "";

			t = [];
			t.push(`当 ${he}`);
			if (canSee(eventSlave)) {
				t.push(`sees`);
			} else {
				t.push(`hears`);
			}
			t.push(`你从办公桌后站起身`);
			if (V.PC.dick === 0) {
				t.push(`在桌边，戴上一条假阳具，`);
			} else {
				t.push(`desk,`);
			}
			t.push(`${he}向你投来邀请的微笑并放松下来。但当你靠近时，${he}`);
			if (canSee(eventSlave)) {
				t.push(`看到你眼中危险的光芒。`);
			} else {
				t.push(`听出你的脚步声中带着威胁的节奏。`);
			}
			t.push(`${his}的嘴角因期待而向上翘起，${he}也顺水推舟。`);
			if (eventSlave.belly < 600000) {
				if (eventSlave.belly >= 100000) {
					t.push(`${He} 脸朝下栽进沙发，不知怎么竟和 ${his} 凑到了一起`);
				} else {
					t.push(`${He}立刻在沙发上蜷成一团，最终${his}`);
				}
				if (eventSlave.weight > 30) {
					t.push(`肥硕的臀部诱人地压在座椅靠背上。`);
				} else if (eventSlave.butt > 5) {
					t.push(`翘起的屁股诱人地贴在椅背上。`);
				} else if (eventSlave.butt > 2) {
					t.push(`健康的臀部抵在座椅靠背上。`);
				} else {
					t.push(`修剪整齐的臀部抵着椅背。`);
				}
			}
			t.push(`${He}装出恐惧的样子抬头看着你，乞求道，`);
			t.push(Spoken(eventSlave, `"求你了，${Master}，我只是个无辜的小${girl}。求你别强奸我的小屁股了！"`));
			t.push(`你抓住${his}的${ankles}，然后`);
			if (eventSlave.belly >= 100000 || eventSlave.weight > 160) { // muscles check here!
				t.push(`把自己拉到 ${his} 上`);
			} else {
				t.push(`haul ${his}`);
			}
			if (eventSlave.weight > 160) {
				t.push(`rippling`);
			} else if (eventSlave.weight > 95) {
				t.push(`thick`);
			} else if (eventSlave.weight > 30) {
				t.push(`chubby`);
			} else if (eventSlave.muscles > 95) {
				t.push(`ripped`);
			} else if (eventSlave.muscles > 30) {
				t.push(`muscled`);
			} else if (eventSlave.weight > 10) {
				t.push(`plush`);
			} else if (eventSlave.muscles > 5) {
				t.push(`toned`);
			} else {
				t.push(`slender`);
			}
			if (eventSlave.belly >= 750000) {
				if (eventSlave.bellyPreg > 0) {
					t.push(`grotesquely pregnant`);
				} else {
					t.push(`grotesquely inflated`);
				}
			} else if (eventSlave.belly >= 600000) {
				if (eventSlave.bellyPreg > 0) {
					t.push(`dangerously pregnant`);
				} else {
					t.push(`dangerously distended`);
				}
			} else if (eventSlave.belly >= 450000) {
				if (eventSlave.bellyPreg > 0) {
					t.push(`immensely pregnant`);
				} else {
					t.push(`immensely distended`);
				}
			} else if (eventSlave.belly >= 150000) {
				if (eventSlave.bellyPreg > 0) {
					t.push(`massively pregnant`);
				} else {
					t.push(`massively distended`);
				}
			} else if (eventSlave.belly >= 120000) {
				if (eventSlave.bellyPreg > 0) {
					t.push(`enormously pregnant`);
				} else {
					t.push(`greatly gravid`);
				}
			} else if (eventSlave.belly >= 10000) {
				if (eventSlave.bellyPreg > 3000) {
					t.push(`heavily pregnant`);
				} else if (eventSlave.bellyImplant > 3000) {
					t.push(`very gravid`);
				} else {
					t.push(`taut`);
				}
			} else if (eventSlave.belly >= 5000) {
				if (eventSlave.bellyPreg > 3000) {
					t.push(`very pregnant`);
				} else if (eventSlave.bellyImplant > 3000) {
					t.push(`gravid`);
				} else {
					t.push(`distended`);
				}
			} else if (eventSlave.belly >= 1500) {
				if (eventSlave.bellyPreg > 0) {
					t.push(`slightly pregnant`);
				} else if (eventSlave.bellyImplant > 0) {
					t.push(`slightly distended`);
				} else {
					t.push(`bloated`);
				}
			}
			t.push(`${eventSlave.skin}`);
			if (eventSlave.belly >= 100000 || eventSlave.weight > 160) {
				t.push(`body,`);
			} else {
				t.push(`身体朝向你，把${him}拖过沙发，`);
				if (eventSlave.belly >= 5000) {
					t.push(`然后把${him}按住，`);
				} else {
					t.push(`然后半跌落在${him}身上，`);
				}
			}
			t.push(`pushing`);
			if (V.PC.dick === 0) {
				t.push(`the strap-on`);
			} else {
				t.push(`your hard cock`);
			}
			if (canDoVaginal(eventSlave) && (!canDoAnal(eventSlave) || eventSlave.anus === 0 || eventSlave.vagina > 0)) {
				t.push(`进入扭动的${girl}的`);
				if (eventSlave.vagina === 0) {
					t.push(`virgin`);
					virginityLoss = 1;
				}
				t.push(`小穴。`);
				inHole = "pussy";
			} else {
				t.push(`插入扭动着的${girl}的`);
				if (eventSlave.anus === 0) {
					t.push(`virgin`);
					virginityLoss = 2;
				}
				t.push(`臀部。`);
				inHole = "ass";
			}
			t.push(`${He} 不断乞求和哀鸣，但`);
			if (hasBothArms(eventSlave)) {
				t.push(`${he}设法把手伸到${himself}身下，正`);
				if (eventSlave.belly >= 100000 || eventSlave.fetish === "boobs") {
					if (eventSlave.nipples === "fuckable") {
						t.push(`疯狂地抚摸 ${his} 乳头。`);
					} else if (eventSlave.boobs >= 400) {
						t.push(`热情地揉捏 ${his} 的乳房。`);
					} else {
						t.push(`疯狂地摆弄 ${his} 乳头。`);
					}
				} else if (canDoVaginal(eventSlave) && inHole === "ass" && eventSlave.dick === 0) {
					t.push(`schlicking away.`);
				} else if (eventSlave.chastityPenis && !canDoVaginal(eventSlave)) {
					t.push(`疯狂地揉搓${his}的会阴。`);
				} else if (canAchieveErection(eventSlave)) {
					t.push(`跟着你的节奏撸动。`);
				} else if (eventSlave.dick > 6) {
					t.push(`揉搓着 ${his} 膨胀的阴茎，尽可能让 ${he} 能够触及的部位。`);
				} else if (eventSlave.dick > 0) {
					t.push(`摩擦着${his}顺从的小婊子的阴茎。`);
				} else {
					t.push(`按摩${his}的阴阜及其下方，以配合你的抽插。`);
				}
			} else {
				t.push(`无法阻止${him}在你身上磨蹭。`);
			}
			if ((inHole === "ass" && eventSlave.skill.anal > 30) || (inHole === "pussy" && eventSlave.skill.vaginal > 30)) {
				t.push(`${He} 时不时能设法弄到`);
			} else {
				t.push(`${He} 有时会不小心拉扯`);
			}
			t.push(`${his}`);
			if (inHole === "ass") {
				if (eventSlave.anus > 2) {
					t.push(`loose`);
				} else if (eventSlave.anus > 1) {
					t.push(`practiced`);
				} else {
					t.push(`tight`);
				}
				t.push(`anus`);
			} else {
				if (eventSlave.vagina > 2) {
					t.push(`loose`);
				} else if (eventSlave.vagina > 1) {
					t.push(`practiced`);
				} else {
					t.push(`tight`);
				}
				t.push(`vagina`);
			}
			t.push(`off your thrusting`);
			if (V.PC.dick === 0) {
				t.push(`phallus,`);
			} else {
				t.push(`penis,`);
			}
			t.push(`但这只会给你强迫它的快感`);
			if (inHole === "ass") {
				t.push(`up ${his} ass`);
			} else {
				t.push(`into ${his} cunt`);
			}
			t.push(`再次伴随着假装少女般的抗议。${He}尽${his}所能维持伪装，但很快${he}能想出的最好办法就是可笑的`);
			if (inHole === "ass") {
				t.push(Spoken(eventSlave, `"${Master}，求你别让我射出来！不要从肛门！"`));
			} else {
				t.push(Spoken(eventSlave, `"${Master}，别在我身上射精！今天很危险！我会怀孕！"`));
			}
			t.push(`${He}'s`);
			if (virginityLoss > 0) {
				t.push(`quite sore from`);
				if (virginityLoss === 2) {
					t.push(`<span class="virginity loss">以如此粗暴的方式失去了${his}的肛门处女膜</span>`);
					eventSlave.anus = 1;
				} else {
					t.push(`<span class="virginity loss">${his}第一次被如此粗暴地对待</span>`);
					eventSlave.vagina = 1;
				}
			} else {
				t.push(`a little sore,`);
			}
			t.push(`并在${he}时僵硬地皱眉`);
			if (eventSlave.belly < 600000) {
				t.push(`从沙发上站起身来，`);
			} else {
				t.push(`把${himself}推回直立姿势`);
			}
			t.push(`但摇了摇头摆脱它，然后<span class="devotion inc">给了你一个吻</span>，带着对于一个成熟奴隶而言出人意料的羞怯，而这位奴隶`);
			if (inHole === "ass") {
				t.push(`你刚刚fuck过的肛门。`);
				seX(eventSlave, "anal", V.PC, "penetrative");
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(eventSlave, 10, 1, V.PC);
				}
			} else {
				t.push(`你刚刚支配的阴道。`);
				seX(eventSlave, "vaginal", V.PC, "penetrative");
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(eventSlave, 10, 0, V.PC);
				}
			}
			eventSlave.devotion += 4;
			return t;
		}

		function gentleSex() {
			let inHole = "";

			t = [];
			t.push(`你从你的……后面站起身`);
			if (V.PC.dick === 0) {
				t.push(`桌子，套上假阳具，`);
			} else {
				t.push(`desk`);
			}
			t.push(`并靠近 ${him}，欣赏 ${his} 迷人的身体，`);
			if (eventSlave.belly >= 600000) {
				t.push(`完美地铺展在${his}自己的庞大身躯上`);
			} else if (eventSlave.belly >= 100000) {
				t.push(`散发着孕味，全身都被撑开`);
			} else {
				t.push(`全都摊开在沙发上`);
			}
			t.push(`供你细看。当你到达${him}时，你伸出手`);
			if (hasBothArms(eventSlave)) {
				t.push(`one of`);
			}
			t.push(`${hers}; ${he} takes it <span class="trust inc">trustingly,</span> ${his} grip`);
			if (eventSlave.muscles > 50) {
				t.push(`powerful and decisive.`);
			} else if (eventSlave.muscles > 30) {
				t.push(`strong and sure.`);
			} else if (eventSlave.weight > 160) {
				t.push(`excessively soft.`);
			} else if (eventSlave.muscles > 5) {
				t.push(`firm and warm.`);
			} else if (eventSlave.muscles < -95) {
				t.push(`almost nonexistent.`);
			} else if (eventSlave.muscles < -30) {
				t.push(`weak and submissive.`);
			} else {
				t.push(`soft and feminine.`);
			}
			t.push(`你拉 ${him} 跪到沙发坐垫上，面朝房间里的一面镜墙。`);
			if (canSee(eventSlave)) {
				t.push(`${He}得以欣赏${his}自己的脸庞`);
			} else {
				t.push(`你得以一睹${his}失明的脸`);
			}
			t.push(`as you`);
			if (V.PC.belly >= 100000) {
				t.push(`awkwardly`);
			} else {
				t.push(`gently`);
			}
			t.push(`从后面插入${him}，`);
			if (V.PC.belly >= 100000) {
				t.push(`你巨大的孕肚情色地摩擦着`);
			} else if (V.PC.belly >= 30000) {
				t.push(`你的孕肚被不舒服地挤压着`);
			} else if (V.PC.belly >= 1500) {
				t.push(`捧着隆起的孕肚`);
			} else if (V.PC.boobs >= 300) {
				t.push(`holding your`);
				if (V.PC.boobsImplant / V.PC.boobs >= .60) {
					t.push(`firm`);
				} else {
					t.push(`soft`);
				}
				t.push(`breasts hard`);
			} else if (V.PC.title === 1) {
				t.push(`紧紧捂着你结实的胸部`);
			} else {
				t.push(`紧紧捂着你平坦的胸部`);
			}
			t.push(`against ${his}`);
			if (eventSlave.weight > 160) {
				t.push(`rippling backfat.`);
			} else if (eventSlave.weight > 130) {
				t.push(`soft backfat.`);
			} else if (eventSlave.weight > 95) {
				t.push(`soft back.`);
			} else if (eventSlave.muscles > 95) {
				t.push(`ripped back.`);
			} else if (eventSlave.muscles > 30) {
				t.push(`strong back.`);
			} else if (eventSlave.muscles > 5) {
				t.push(`toned back.`);
			} else {
				t.push(`warm back.`);
			}
			t.push(`一旦你在 ${his} 中就座`);
			if (canDoVaginal(eventSlave) && (!canDoAnal(eventSlave) || eventSlave.anus === 0 || eventSlave.vagina > 0)) {
				if (eventSlave.vagina === 0) {
					t.push(`virgin`);
				}
				t.push(`womanhood,`);
				inHole = "pussy";
			} else {
				if (eventSlave.anus === 0) {
					t.push(`virgin`);
				}
				t.push(`anus,`);
				inHole = "ass";
			}
			t.push(`你让双手在 ${his} 上自由游走`);
			if (eventSlave.weight > 95) {
				t.push(`luscious`);
			}
			t.push(`身体，把下巴搁在${his}的一侧肩膀上，以便`);
			if (canSee(eventSlave)) { // height concerns!
				t.push(`与${him}一起观赏风景。`);
			} else {
				t.push(`更好地看看${him}。`);
			}
			t.push(`你用手指抚过`);
			if (eventSlave.hLength < 10) {
				t.push(`划过${his}的头皮，引得一声叹息。`);
			} else if (eventSlave.hLength < 50) {
				t.push(`穿过${his}的短发，掠过${his}的头皮，引发一声叹息。`);
			} else if (eventSlave.hLength < 100) {
				t.push(`穿过${his}长而奢华的头发。`);
			} else {
				t.push(`沿着 ${his} 极长的头发向下，把它绕过来，任其倾泻而下`);
				if (eventSlave.boobs > 300) {
					t.push(`between ${his}`);
					if (eventSlave.belly >= 5000 || eventSlave.weight > 95) {
						t.push(`胸部和围绕着${his}的腹部。`);
					} else {
						t.push(`乳房。`);
					}
				} else if (eventSlave.belly >= 5000 || eventSlave.weight > 95) {
					t.push(`${his} 前部并环绕 ${his} 的腹部。`);
				} else {
					t.push(`${his} 胸口。`);
				}
			}
			t.push(`Your fingers`);
			if (eventSlave.faceShape === "cute" || eventSlave.weight > 97) {
				t.push(`抚摸${his}柔软的脸颊，`);
			} else {
				t.push(`trace ${his} cheekbones,`);
			}
			if (eventSlave.weight > 130) {
				t.push(`${his} 多余的下巴赘肉，`);
			} else if (eventSlave.faceShape === "masculine") {
				t.push(`${his} 下巴那轮廓分明的线条，`);
			} else {
				t.push(`${his}下颌的线条，`);
			}
			t.push(`and the`);
			if (eventSlave.lips > 95) {
				t.push(`${his}脸部最显著的特征；${his}极度膨胀的双唇。`);
			} else if (eventSlave.lips > 70) {
				t.push(`${his}巨大嘴唇撅起的突出感。`);
			} else if (eventSlave.lips > 40) {
				t.push(`${his}丰满嘴唇的柔软丰润。`);
			} else if (eventSlave.lips > 20) {
				t.push(`${his}漂亮嘴巴的柔和轮廓。`);
			} else if (eventSlave.lips > 10) {
				t.push(`${his}可爱嘴唇的柔和轮廓。`);
			} else {
				t.push(`${his}嘴部的轮廓。`);
			}
			t.push(`Your hands`);
			if (eventSlave.boobs >= 25000) {
				t.push(`尽可能多地抚摸${his}难以置信的乳房，然后潜入${his}巨大乳房下方温暖的深处。`);
			} else if (eventSlave.boobs >= 10000) {
				t.push(`努力举起 ${his} 丰满的乳房，然后让自己被 ${his} 乳房的大量肉体所包围。`);
			} else if (eventSlave.boobs >= 2000) {
				t.push(`举起${his}巨大的乳房，然后埋入${his}乳房和${his}肋骨之间的温暖空间中。`);
			} else if (eventSlave.boobs >= 1000) {
				t.push(`掂量着${his}丰满的胸部。`);
			} else if (eventSlave.boobs >= 300) {
				t.push(`捧着${his}健康的乳房，感受它们的重量。`);
			} else {
				t.push(`按摩${his}平坦的胸部。`);
			}
			if (eventSlave.boobs >= 25000 || V.PC.belly >= 30000) {
				t.push(`这需要费点力气，但你成功`);
			} else {
				t.push(`你`);
			}
			if (eventSlave.piercing.nipple.weight > 0) {
				t.push(`轻轻拉扯${his}的乳头穿刺，换来一声轻柔的吸气。`);
			} else if (eventSlave.nipples === "huge") {
				t.push(`沿着${his}长长的乳头轻轻抚摸，使它们变硬时发出一声轻呼。`);
			} else {
				t.push(`用轻柔如羽毛的触感抚摸${his}的乳头，它们`);
				if (eventSlave.nipples !== "fuckable") {
					t.push(`stiffen.`);
				} else {
					t.push(`tighten.`);
				}
			}
			t.push(`你继续向下滑，`);
			if (eventSlave.bellyPreg >= 750000) {
				t.push(`双手抚过那无数个将 ${his} 的子宫撑到极限的婴儿。`);
			} else if (eventSlave.bellyPreg >= 600000) {
				t.push(`双手抚过${his}肚子的两侧，享受掌心下隆起的胎儿对触碰作出反应。`);
			} else if (eventSlave.bellyPreg >= 450000) {
				t.push(`将双手抚过${his}的腹部两侧，惊叹于掌心之下那生命的悸动。`);
			} else if (eventSlave.belly >= 60000) {
				t.push(`按摩${his}敏感腹部两侧，同时试着用双手环住那隆起的大肚子。`);
			} else if (eventSlave.belly >= 10000) {
				if (eventSlave.bellyPreg >= 2000) {
					t.push(`在挑逗${his}凸出的肚脐之前，按摩${his}因怀孕而撑开的皮肤。`);
				} else if (eventSlave.bellyImplant >= 2000) {
					t.push(`在挑逗${his}凸出的肚脐之前，按摩${his}腹部紧绷的皮肤。`);
				} else {
					t.push(`托着${his}充满液体、极其胀大的腹部。`);
				}
			} else if (eventSlave.weight > 130) {
				t.push(`抚摸抓揉${his}巨大肥胖肚子的柔软肉团。`);
			} else if (eventSlave.weight > 95) {
				t.push(`抚摸着 ${his} 肥胖的肚子，探索其柔软的褶皱。`);
			} else if (eventSlave.belly >= 1500) {
				if (eventSlave.bellyPreg >= 2000) {
					t.push(`双手抚摸着${him}体内孕育的生命。`);
				} else if (eventSlave.bellyImplant >= 2000) {
					t.push(`双手抚过${his}腹部的曲线。`);
				} else {
					t.push(`享受着 ${his} 充满液体的肚子在你手中晃动的样子。`);
				}
			} else if (eventSlave.muscles > 30) {
				t.push(`抚摸着${his}紧实的腹肌和腰侧。`);
			} else if (eventSlave.weight > 30) {
				t.push(`抚摸着${his}柔软丰满的肚子和深陷的肚脐。`);
			} else if (eventSlave.bellySag > 0) {
				t.push(`揉弄并挑逗${his}松弛的肚子。`);
			} else {
				t.push(`揉搓${his}平坦的腹部和匀称的腰侧。`);
			}
			t.push(`${He}被你用手抚遍${his}成熟身体的举动迷得神魂颠倒，以至于${him}几乎对${he}猛地陷入强烈高潮感到意外；这迫使你抓住${him}，在${he}颤抖时紧紧稳住。`);
			eventSlave.trust += 4;
			if (inHole === "ass") {
				if (eventSlave.anus === 0) {
					t.push(`${He}会记住<span class="virginity loss">失去${his}后庭童贞</span>，以<span class="devotion inc">如此亲密的方式。</span>`);
					eventSlave.devotion += 4;
					eventSlave.anus++;
				}
				seX(eventSlave, "anal", V.PC, "penetrative");
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(eventSlave, 10, 1, V.PC);
				}
			} else {
				if (eventSlave.vagina === 0) {
					t.push(`${He}会记得<span class="virginity loss">失去${his}童贞</span>以<span class="devotion inc">如此亲密的方式</span>。`);
					eventSlave.devotion += 4;
					eventSlave.vagina++;
				}
				seX(eventSlave, "vaginal", V.PC, "penetrative");
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(eventSlave, 10, 0, V.PC);
				}
			}
			return t;
		}

		function partyGirl() {
			// replace slave art
			$(artDiv).empty();
			App.Events.drawEventArt(artDiv, eventSlave, "a t-shirt");

			t = [];
			t.push(`你告诉${him}，你已经把${him}租出去参加一位知名市民的儿子举办的派对，他刚从大学回来，还说${he}应该为此留着它。${He}保证${he}会的，`);
			if (eventSlave.belly >= 600000) {
				t.push(`在 ${his} 的身躯上扭动`);
			} else if (eventSlave.belly >= 100000) {
				t.push(`straightening up`);
			} else if (hasBothLegs(eventSlave)) {
				t.push(`relaxing ${his} leg`);
			} else {
				t.push(`让${his}的双腿再次并拢`);
			}
			t.push(`而且显然已经在想象了。你后来通过视频画面查看${him}，看到${him}穿着一件新近得到的、过紧的T恤，上面印着旧世界一所大学的吉祥物，正作为${he}`);
			if ((canDoAnal(eventSlave) && eventSlave.anus === 0) || (canDoVaginal(eventSlave) && eventSlave.vagina === 0)) {
				t.push(`<span class="virginity loss">被</span>破处`);
			} else {
				t.push(`rides`);
			}
			t.push(`一根年轻得足以当 ${his} 儿子的阴茎。有人醉醺醺地大喊大叫，${he} 对此报以飞吻，并舔着 ${his}`);
			if (eventSlave.lips > 95) {
				t.push(`absurd`);
			} else if (eventSlave.lips > 70) {
				t.push(`huge`);
			} else if (eventSlave.lips > 40) {
				t.push(`plump`);
			} else if (eventSlave.lips > 20) {
				t.push(`pretty`);
			} else if (eventSlave.lips <= 10) {
				t.push(`thin`);
			}
			t.push(`嘴唇，直到另一根阴茎探入${his}的嘴里。${His}当晚的费用<span class="cash inc">相当可观，</span>那名学生的父亲还在付款里附了一张便条。显然${he}也让他着了迷，他有兴趣在下个月的一次商务会议上雇佣${him}。`);
			cashX(500, "event", eventSlave);
			if (canDoVaginal(eventSlave)) {
				seX(eventSlave, "vaginal", "public", "penetrative", 5);
				if (eventSlave.vagina === 0) {
					eventSlave.vagina++;
				}
				if (canGetPregnant(eventSlave) && eventSlave.eggType === "human") {
					knockMeUp(eventSlave, 10, 0, -2);
				}
			}
			if (canDoAnal(eventSlave)) {
				seX(eventSlave, "anal", "public", "penetrative", 5);
				if (eventSlave.anus === 0) {
					eventSlave.anus++;
				}
				if (canGetPregnant(eventSlave) && eventSlave.eggType === "human") {
					knockMeUp(eventSlave, 10, 1, -2);
				}
			}
			seX(eventSlave, "oral", "public", "penetrative", 5);
			return t;
		}

		function virginityWarning() {
			if (canDoVaginal(eventSlave) && (eventSlave.vagina === 0)) {
				if (!canDoAnal(eventSlave) || eventSlave.anus === 0) {
					return `此选项将夺走${his}的童贞`;
				}
			} else if (!canDoVaginal(eventSlave) && canDoAnal(eventSlave) && (eventSlave.anus === 0)) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
			return null;
		}

		function virginityWarningDouble() {
			if (eventSlave.vagina === 0 && canDoVaginal(eventSlave) && eventSlave.anus === 0 && canDoAnal(eventSlave)) {
				return `此选项将夺走 ${his} 的两处童贞`;
			} else if (eventSlave.vagina === 0 && canDoVaginal(eventSlave)) {
				return `此选项将夺走${his}的童贞`;
			} else if (eventSlave.anus === 0 && canDoAnal(eventSlave)) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
			return null;
		}
	}
};
