App.Events.RESSMoistPussy = class RESSMoistPussy extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.assignment !== Job.QUARTER,
				s => s.devotion > 20,
				s => s.vaginaLube > 1,
				hasAnyArms,
				canDoVaginal,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, himself, hers
		} = getPronouns(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let t = [];
		t.push("就在你正要给予");
		t.push(contextualIntro(V.PC, eventSlave, true));
		t.push(`${his} 每周检查时，一件小事冒出来分散了你的注意力。`);
		t.push(`所以，在大约十分钟的时间里，${he} 完全无事可做，只能在办公室你的办公桌前 ${canStand(eventSlave) ? "stand" : hasAnyLegs(eventSlave) ? "kneel" : "sit"}，${canSee(eventSlave) ? "watching" : canHear(eventSlave) ? "listening to" : "feeling the subtle vibrations from"} 你，${(V.assistant.personality > 0) ? `${V.assistant.name}'s avatar,` : ""} 来来往往的其他奴隶，以及巨构中普遍的淫靡风气，其中大部分是 ${(canSee(eventSlave)) ? "visible" : canHear(eventSlave) ? "audible" : "apparent"} from right here.`);
		if ((eventSlave.attrXY > 50) && (V.PC.boobs < 300)) {
			t.push(`${He} finds your strong body attractive, and ${his} gaze rests most frequently ${canSee(eventSlave) ? "on" : "towards"} you.`);
		} else if ((eventSlave.attrXX > 50) && (V.PC.boobs >= 650)) {
			t.push(`${He} finds your prominent breasts attractive, and ${his} gaze rests most frequently ${canSee(eventSlave) ? "on" : "towards"} 她们。`);
		} else if (eventSlave.fetish === "pregnancy") {
			if (eventSlave.preg > eventSlave.pregData.normalBirth / 1.33) {
				t.push(`身怀六甲又患有妊娠癖，两者结合使得 ${his} libido raging.`);
			} else if (V.PC.belly >= 10000) {
				t.push(`${He} finds your protruding pregnancy attractive, and ${his} gaze rests most frequently ${canSee(eventSlave) ? "on" : "towards"} it.`);
			}
		} else if (eventSlave.aphrodisiacs > 0 || eventSlave.inflationType === "aphrodisiac") {
			t.push(`The aphrodisiacs ${he}'s on never let ${his} libido rest for long.`);
		} else if (eventSlave.energy > 95) {
			t.push(`${His} nymphomania keeps ${him} perpetually ${canSee(eventSlave) ? "留意任何与性有关的景象" : canHear(eventSlave) ? "倾听性行为" : "渴望性行为"}, especially any which promise ${his} participation.`);
		} else if (eventSlave.energy > 40) {
			t.push(`${His} 健康的性欲发挥了作用，加上不断的来来往往 ${he}'s not starved for things ${he} finds attractive.`);
		} else {
			t.push(`尽管 ${his} weak libido, ${he}'做性奴已经做得够久，以至于 ${his} 身体知道它可能很快就要被要求提供性服务。`);
		}
		t.push(`……的特殊品质所带来的后果 ${his} womanhood soon become apparent.`);
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`你的奴隶们的阴道健康都处于最佳状态，因此……的气味 ${his} female arousal is not strong. But ${his} 屄会分泌出如此大量的天然润滑液，以至于除了 ${canStand(eventSlave) ? "stand" : "rest"} there, ${his} ${eventSlave.counter.births > 0 ? "motherly" : eventSlave.weight > 30 ? "thick" : eventSlave.muscles > 30 ? "strong" : "feminine"} inner thighs are soon slick with a sheen of healthy pussyjuice. You notice a droplet of the stuff running down ${his} warm ${eventSlave.skin} 皮肤。`);
		if (canAchieveErection(eventSlave) && eventSlave.chastityPenis !== 1) {
			t.push(`${His} ${eventSlave.dick > 3 ? "stiff prick" : "hard little dick"} is sticking up from atop ${his} 小穴流下，让它清晰可见。`);
		} else if (eventSlave.dick > 0) {
			t.push(`${His} pussy is ${eventSlave.dick > 3 ? "entirely" : "partially"} concealed by ${his} 疲软的阴茎，它正贴着源头，因此沾上了厚厚一层。`);
		}
		if (eventSlave.labia > 0) {
			t.push(`${His} 突出的阴唇泛红湿润，而轮廓 ${his} womanhood invitingly.`);
		}
		if (eventSlave.clit > 0) {
			t.push(`${His} 阴蒂正迅速显现，血液从其他各处涌向那里 ${his} 身体。`);
		}
		if (eventSlave.bellyPreg >= 10000) {
			t.push(`${His} huge pregnancy heaves a little as ${he} 开始呼吸得有些急促，视线之间的联系在 ${his} gravid belly and ${his} needy womanhood is inescapable.`);
		}
		t.push(`${He}'s a good ${SlaveTitle(eventSlave)}, 顺从地留在你的办公桌前，让你的办公室弥漫着 ${his} subtle perfume as ${he} waits for you.`);

		App.Events.addParagraph(node, t);
		App.Events.addResponses(node, [
			new App.Events.Result(`Make love to ${his} ready cunt`, love, virginityWarningLove()),
			new App.Events.Result(`Pound ${his} wet pussy`, pound, virginityWarningPound()),
			new App.Events.Result(`Feed ${him} ${his} own pussyjuice`, feed),
		]);

		function love() {
			let container = document.createDocumentFragment();
			t = [];

			t.push(`${His} 身体简直天生就是用来被操的，甚至不需要你下达命令，它就已经在为你做准备了。`);
			t.push(`决定不费口舌下令，你走近 ${him} and reach for one of ${his} hands; ${he} 顺从地将它伸向你的手，并跟随`);
			if ((eventSlave.energy > 40) || (eventSlave.aphrodisiacs > 0) || eventSlave.inflationType === "aphrodisiac") {
				t.push("eagerly");
			} else {
				t.push("willingly");
			}
			t.push(`as you pull ${him} in for a`);
			if (eventSlave.boobs > 5000) {
				t.push(`hug (cushioned by ${his} enormous udders),`);
			} else if (eventSlave.belly >= 10000) {
				t.push(`hug (quite a stretch thanks to ${his} ${belly} belly),`);
			} else if (eventSlave.dick > 5) {
				t.push(`hug (made rather lewd by ${his} enormous penis),`);
			} else {
				t.push(`hug,`);
			}
			t.push(`kiss ${him} deeply, and slide your arms down ${his}`);
			if (eventSlave.weight > 160) {
				t.push(`rippling`);
			} else if (eventSlave.weight > 95) {
				t.push(`soft`);
			} else if (eventSlave.muscles > 95) {
				t.push(`ripped`);
			} else if (eventSlave.muscles > 30) {
				t.push(`muscular`);
			} else if (eventSlave.muscles > 5) {
				t.push(`toned`);
			} else {
				t.push(`soft`);
			}
			t.push(`back to`);
			if (eventSlave.butt > 12) {
				t.push(`sink your arms into ${his} expansive`);
			} else if (eventSlave.butt > 6) {
				t.push(`heft ${his} monstrous`);
			} else if (eventSlave.butt > 3) {
				t.push(`squeeze ${his} healthy`);
			} else {
				t.push(`cup ${his} cute little`);
			}
			t.push(`buttocks. ${He} ${eventSlave.voice > 0 ? "coos" : "hums mutely"} at the feeling of your ${V.PC.title === 1 ? "strong" : "feminine"} hands on ${his} bottom, and presses ${himself} 与你紧贴着，你转动身体，让你们俩换了个位置，直到你能把 ${his} 屁股搭在办公桌边缘，然后 ${V.PC.dick !== 0 ? `slide your big dick into ${his} well-lubricated cunt.` : `assertively press your own pussy against ${his} wet cunt.`}`);
			App.Events.addParagraph(container, t);

			t = [];
			t.push(`${He} 作势要向后躺下承受，但你一只手臂搂着 ${his} back and hug ${his}`);
			if (eventSlave.boobs > 2000 || eventSlave.belly >= 5000) {
				if (eventSlave.boobs > eventSlave.belly) {
					t.push(`as closely as ${his} big breasts will permit.`);
				} else {
					t.push(`as closely as ${his} ${belly} ${eventSlave.bellyPreg >= 3000 ? "pregnant belly" : "belly"} will permit.`);
				}
			} else if (V.PC.belly >= 5000) {
				t.push(`尽可能贴近，但顾及你隆起的孕肚。`);
			} else {
				t.push(`closer than ever.`);
			}
			t.push(`你伸出另一只手，坚定而温柔地托住 ${his} chin, lifting ${his} ${App.Desc.eyeColor(eventSlave)}-用目光迎上你的视线，然后亲吻 ${him} again. All the while, you`);
			if (V.PC.dick !== 0) {
				t.push(`fuck ${him} 有力地抽出阴茎，几乎完全退出，然后又整根没入 ${his} soaked slit.`);
				t.push(VCheck.Vaginal(eventSlave, 1));
			} else {
				t.push(`trib ${him} with assurance, grinding your hips against ${hers} and making ${him} feel your heat.`);
				seX(eventSlave, "vaginal", V.PC, "penetrative");
			}
			t.push(`${He} 紧贴着你，接受这份亲近 ${his} ${getWrittenTitle(eventSlave)} 并享受着这份充满爱意的关注，即使那极度的湿润 ${his} cunt and your ${V.PC.dick !== 0 ? "powerful thrusting" : "hungry grinding"} 开始从你们之间发出淫靡的声音。`);
			t.push(`${His} 充沛的天然润滑稍稍减轻了摩擦和快感，你们持续了很久才双双达到高潮。`);
			t.push(`You lead ${him} 走进你办公室的淋浴间，因为你们俩身上都沾满了 ${his} pussyjuice${V.PC.dick !== 0 ? `和${he}背着一大包你的精液` : ", and your own"}.`);
			t.push(`在热水下，你甚至都不用拉 ${him} close; <span class="hotpink">${he} presses ${himself} into your arms on ${his} own.</span>`);
			if (eventSlave.sexualQuirk === "romantic") {
				t.push(`For an incorrigible romantic like ${him}, this encounter was perfect, and ${he} <span class="hotpink">因此更加爱你了。</span>`);
				eventSlave.devotion += 3;
			}
			eventSlave.devotion += 5;
			App.Events.addParagraph(container, t);

			return container;
		}

		function pound() {
			t = [];

			t.push(`${He}'s so generously lubricated that ${he}'已经准备好接受一场酣畅淋漓的猛干，于是你决定给她 ${him} one.`);
			t.push(`你指了指地面，甚至不必开口吩咐 ${him} 便四肢着地，准备好承受。`);
			if (canSee(eventSlave)) {
				t.push(`你的手势已经说明了一切，而 ${he} 顺从地趴下，摆好姿势，像母狗一样被配种。`);
			} else {
				t.push(`房间里的气氛已经说明了一切，而 ${he} 顺从地趴下，摆好姿势，像母狗一样被配种。`);
			}
			t.push(`${He} angles ${his} hips just right to offer ${his} cunt to you,`);
			if (eventSlave.belly >= 300000) {
				t.push(`an endeavor given the size of ${his} middle,`);
			} else if (eventSlave.belly >= 5000) {
				t.push(`while giving ${his} rounded middle room to hang,`);
			}
			t.push(`and even reaches down to spread ${his} ${eventSlave.labia > 1 ? "dangling labia" : "labia"} to invite you into ${his} pink channel.`);
			if (V.PC.dick !== 0) {
				if (eventSlave.vagina > 1) {
					t.push(`${He} 能毫无痛感地承受你的大屌,`);
				} else {
					t.push(`Your big dick will fill ${his} tight cunt to its limits,`);
				}
				t.push(`but you grab ${his} hips and`);
			} else {
				t.push(`你挑选了一根大小正好处在极限边缘的穿戴式假阳具 ${his}`);
				if (eventSlave.vagina > 3) {
					t.push(`cavernous`);
				} else if (eventSlave.vagina > 2) {
					t.push(`big`);
				} else if (eventSlave.vagina > 1) {
					t.push(`open`);
				} else {
					t.push(`tight little`);
				}
				t.push(`cunt's capacity, don it, and`);
			}
			t.push(`mount ${him} 力道之大，你的第一下抽送就让 ${his} butt against your hips with an audible smack. There's also a deliciously lewd noise as ${V.PC.dick !== 0 ? "your invading penis" : "the invading phallus"} 挤出一小股淫水，从 ${him}.`);
			t.push(`${He} ${eventSlave.voice > 0 ? "shrieks, but it's a shriek" : "gasps, but it's a gasp"} 的快感，你的抽插如此润滑，以至于 ${he} has no trouble getting off on it. Wanting ${his} climax, you reach around ${him} and grab hold of ${his} 小穴，感受着指间滑腻的液体，以及那淫荡的抽送动作，随着 ${V.PC.dick !== 0 ? "your cock" : "the phallus"} pistons in and out of ${him}.`);
			t.push(`那一点刺激就足以让 ${him} 其越过临界点，你感到一股淫水喷溅在手上，当 ${V.PC.dick !== 0 ? "your dickhead" : "the head of the strap-on"} forces an orgasm out of ${his} g-spot. ${He}'s so discombobulated that ${he} collapses into the puddle of pussyjuice ${he} 当你起身去淋浴时留在了地板上，但 ${he} <span class="hotpink">crawls after you</span> as best ${he} can${hasBothLegs(eventSlave) ? " on rubbery legs." : "."}`);
			if (eventSlave.fetish === Fetish.SUBMISSIVE) {
				if (eventSlave.fetishKnown === 1) {
					t.push(`这 ${SlaveTitle(eventSlave)} sub 喜欢被那样操，而且`);
					if (eventSlave.fetishStrength > 95) {
						t.push(`<span class="lightsalmon">seems even more submissive</span>`);
						eventSlave.fetishStrength += 10;
					} else {
						t.push(`since ${he}'s fully confirmed in ${his} status as a sub, ${he} <span class="hotpink">glows with devotion</span>`);
						eventSlave.devotion += 3;
					}
					t.push(`as ${he} washes ${himself} in the shower with you.`);
				} else {
					t.push(`${He} seems utterly dissipated by the fucking ${he} 刚刚得到的，而且可能刚刚经历了最棒的性爱 ${his} life. <span class="lightsalmon">${He}'s a submissive!</span>`);
					eventSlave.fetishKnown = 1;
				}
			}
			t.push(VCheck.Vaginal(eventSlave, 1));
			eventSlave.devotion += 5;
			return t;
		}

		function feed() {
			t = [];

			t.push(`你走近 ${him} and`);
			if (eventSlave.dick > 0) {
				t.push(`reach under ${his} girldick for ${his}`);
			} else if (eventSlave.balls > 3) {
				t.push(`reach under ${his} dangling balls`);
			} else {
				t.push(`cup ${his}`);
			}
			t.push(`sopping pussy. ${He} gasps as ${he} feels your cool grasp.`);
			t.push(`Your possessive hand encompasses ${his} 外阴，你的食指和无名指在其两侧滑动 ${his} pubic mound to grip ${his} entire womanhood.`);
			if (eventSlave.vagina > 0) {
				if (eventSlave.vagina > 1) {
					t.push(`${His} 放松的阴部几乎把你的中指往里、往上牵引,`);
				} else {
					t.push(`${His} pussy welcomes your middle finger,`);
				}
				t.push(`and you hook it inside ${his} 身体，沾取了不少淫液，并轻抚 ${his} g-spot.`);
			} else {
				t.push(`You're careful not to penetrate ${his} 用中指抚过处女缝，却沿着 ${his} 缝隙外侧向上滑动，沾取了不少淫液。`);
			}
			t.push(`然后你抽回手，尽管那发情的 ${SlaveTitle(eventSlave)} 无意识间试图追随抽离的手指。`);
			if (canSee(eventSlave)) {
				t.push(`${He} 盯着你，等着看你打算做什么，一抹红晕开始浮上 ${his} ${eventSlave.skin} cheeks as ${he} sees you reaching for ${his} 嘴。 ${His}`);
			} else if (canHear(eventSlave)) {
				t.push(`${He} 仔细听着你的动静，等着看你打算做什么，一抹红晕开始浮上 ${his} ${eventSlave.skin} cheeks as ${he} feels you reaching for ${his} 嘴。 ${His}`);
			} else {
				t.push(`${He} stays as still as ${he} can, until ${his} ${eventSlave.skin} cheeks blush as ${he} feels you reaching for ${his} 嘴。 ${His}`);
			}
			if (eventSlave.lips > 95) {
				t.push(`facepussy`);
			} else if (eventSlave.lips > 40) {
				t.push(`pillow-like`);
			} else if (eventSlave.lips > 10) {
				t.push(`soft`);
			} else {
				t.push(`thin`);
			}
			t.push(`双唇微启，你将三根手指尽数插入 ${his} hot mouth. ${He} 因这亲昵的举动而轻颤，而 ${canTaste(eventSlave) ? "taste" : "feel"} of ${his} own juices. The tremor sends a delicious motion through ${his}`);
			if ((eventSlave.boobsImplant === 0) && (eventSlave.boobs > 300)) {
				t.push(`natural ${eventSlave.boobs > 2000 ? "udders." : "乳房。"}`);
			} else if ((eventSlave.boobsImplant / eventSlave.boobs) >= 0.60) {
				t.push(`fake tits.`);
			} else if (eventSlave.weight > 160) {
				t.push(`fat folds.`);
			} else if (eventSlave.belly >= 5000) {
				if (eventSlave.bellyPreg >= 3000) {
					t.push(`gravidness.`);
				} else if (eventSlave.bellyImplant >= 3000) {
					t.push(`distended belly.`);
				} else {
					t.push(`${eventSlave.inflationType}-filled belly.`);
				}
			} else if (eventSlave.weight > 95) {
				t.push(`soft body.`);
			} else if (canAchieveErection(eventSlave) && !(eventSlave.chastityPenis)) {
				t.push(`stiff prick.`);
			} else if (eventSlave.scrotum > 4) {
				t.push(`dangling balls.`);
			} else if (eventSlave.dick > 0) {
				t.push(`limp bitchclit.`);
			} else if (eventSlave.weight > 30) {
				t.push(`chubbiness.`);
			} else {
				t.push(`身体。`);
			}
			t.push(`你把手指留在原处，直到 ${he}'s licked them really clean. ${His} 温热的舌头反复在你每根手指间游走`);
			if (eventSlave.piercing.tongue.weight > 0) {
				t.push(`and the smooth hardness of ${his} tongue piercing brushes against them`);
			}
			t.push(t.pop() + ".");
			t.push(`${He} ${eventSlave.voice > 0 ? "moans whorishly" : "begins to pant"} 当你再次上前索取，第三次你收获了 ${his} own pussyjuice to feed it to ${him}, ${he} orgasms, adding some femcum to ${his} 下一顿小餐从你的手指上舔干净。`);
			t.push(`${His} ${canSee(eventSlave) ? "eyes shine" : "face is alight"} with <span class="mediumaquamarine">gratitude and trust.</span>`);
			eventSlave.trust += 5;
			return t;
		}

		function virginityWarningLove() {
			return (eventSlave.vagina === 0 && V.PC.dick !== 0) ? `This option will take ${his} virginity` : null;
		}

		function virginityWarningPound() {
			return eventSlave.vagina === 0 ? `This option will take ${his} virginity` : null;
		}
	}
};
