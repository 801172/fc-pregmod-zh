App.Events.RESSServantMaid = class RESSServantMaid extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.devotion <= 20,
				s => [Job.QUARTER, Job.HOUSE].includes(s.assignment),
				s => ["a nice maid outfit", "一个性感的女仆装"].includes(s.clothes),
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself
		} = getPronouns(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		App.Events.addParagraph(node, [
			`作为${his}在你顶层公寓当仆人的诸多职责之一，`,
			contextualIntro(V.PC, eventSlave, true),
			`今天被安排打扫你的办公室。${He} 在你办公室门口停顿了片刻，直到明确你不会立刻使用 ${him} 后才走进来。`
		]);
		r.push(`${He} 开始尽职地${his}打扫，在您的办公室里忙乱地擦洗除尘、来回穿梭。${His} 近乎疯狂的办公室消毒让您有充足机会打量 ${him}，当 ${he} 在您面前来回走动时，您的目光久久停留在 ${his} 的身体上。`);
		if (eventSlave.clothes === "a slutty maid outfit") {
			r.push(`${His}的女仆制服几乎无法遮掩${his}的身材，一件薄薄的白色衬衫将${his}的乳房与空气隔开。相关的裙子同样肤浅，更多是为了方便进入奴隶的洞穴，而不是提供任何的端庄。`);
			if (getLimbCount(eventSlave, 102) > 2) {
				r.push(`尽管${his}的动作大多只是${he}擦拭某处表面时${his}手腕的轻轻一抖，或是${he}擦净地板时${his}身体的扭动，但${his} P-Limbs 仍会持续发出一连串细微的机械声响。它们为${him}提供${he}清除哪怕最微小污渍所需的协调能力，但大量陀螺仪、伺服机构和其他为维持这种协调而不断运转的机械部件，使这一过程远非无声。`);
			} else if (eventSlave.belly >= 150000) {
				r.push(`${His}的腰腹已经变得如此巨大，${he}居然还能够到东西去清洁它们，简直是奇迹。这极大地增加了${his}清洁工作的难度，常常导致${him}不得不侧着身子处理任何污渍，以免${his} ${belly}肚子妨碍${him}够到那块污渍。${He}移动时非常小心，不想不小心把什么东西碰到地上，然后被迫想办法把它放回原处。`);
			} else if (eventSlave.boobs > 4000) {
				r.push(`${His}的乳房过于硕大，需要一整匹布才能勉强遮掩${his}硕大的胸部。它们对${his}的清洁工作几乎没有帮助，反而常使${him}不得不侧身擦洗墙上的任何污渍，以免${his}巨大的胸部妨碍${him}够到那些碍眼的污点。`);
			} else if (eventSlave.preg > eventSlave.pregData.normalBirth/2) {
				r.push(`尽管${his}有孕在身，${he}仍能出人意料地高效完成清洁。${He}常常隔着${his}薄裙轻抚${his}隆起的腹部，同时${he}用一只手掸灰或擦洗；在${he}努力清除你办公室里的任何不堪入目污渍时，仍惦记着${him}体内脆弱的生命。`);
			} else if (eventSlave.boobs > 800) {
				r.push(`${His} 的胸部在 ${his} 衬衫的轻微遮掩下依然显得丰满而引人注目。它们常常在 ${he} 试图弯下腰清理桌子底部时，因挤压到桌面而给 ${him} 带来困扰。这种挣扎竟然出奇地充满性吸引力——尽管也带着几分幽默。`);
			} else if (eventSlave.muscles > 30) {
				r.push(`凭借${his}惊人的肌肉力量，${he}能够进行极其彻底的清洁，这种程度是其他奴隶难以企及的。作为弧形建筑的主人，你接触到了许多独特且令人震惊的情况，但你怀疑你的同行中几乎没人见过穿着性感女仆装的奴隶，用一只伸展的手臂将沉重的沙发高高举起，另一只手臂则在暴露出来的地面上用力摩擦，带着黏腻的汗水与污渍，仿佛在用身体的每一个部位进行最彻底的清扫，甚至在地面留下自己湿润的痕迹。`);
			} else if (eventSlave.energy > 95) {
				r.push(`尽管${his}目前的职责平淡无奇，但很明显，在${his}清洁期间，${he}一直在压抑${his}巨大的性欲。`);
				if (eventSlave.dick > 0) {
					if (eventSlave.chastityPenis === 1) {
						r.push(`${His}的贞操笼正滴着前列腺液，${he}走动时明显滴到地板上。`);
					} else if (canAchieveErection(eventSlave)) {
						r.push(`${His} 的阴茎痛苦地勃起，透过 ${his} 薄薄的短裙可见。`);
					} else {
						r.push(`${His} 软掉的鸡巴正滴着前列腺液，明显顺着${his}腿流下。`);
					}
				} else if (eventSlave.vagina === -1) {
					r.push(`${He}在${he}擦洗地面时无意识地露出${his}光裸的臀部。`);
				} else {
					r.push(`${His} 的阴毛明显湿润了，讽刺地染脏了 ${his} 制服上那条脆弱的短裙，而 ${he} 在清理你的办公室。`);
				}
			}
		} else if (eventSlave.clothes === "a nice maid outfit") {
			r.push(`${His}的女仆制服对性奴隶而言相当端庄，并尽量遮掩${his}的身形，以免遭人窥视，同时又展现出传统女仆装束所擅长体现的服侍与顺从形象。${His}的连衣裙相当保守，用繁复的蕾丝和布料包裹住${his}的胸部。同样，${his}的围裙不只是装饰，${eventSlave.slaveName}还在里面塞满了清洁用品和工具。`);
			if (getLimbCount(eventSlave, 102) > 2) {
				r.push(`尽管${his}的动作大多只是${he}擦拭某处表面时${his}手腕的轻轻一抖，或是${he}擦净地板时${his}身体的扭动，但${his} P-Limbs 仍会持续发出一连串细微的机械声响。它们为${him}提供${he}清除哪怕最微小污渍所需的协调能力，但大量陀螺仪、伺服机构和其他为维持这种协调而不断运转的机械部件，使这一过程远非无声。`);
			} else if (eventSlave.belly >= 150000) {
				r.push(`${His}的腰腹已经变得如此巨大，${he}居然还能够到东西去清洁它们，简直是奇迹。这极大地增加了${his}清洁工作的难度，常常导致${him}不得不侧着身子处理任何污渍，以免${his} ${belly}肚子妨碍${him}够到那块污渍。${He}移动时非常小心，不想不小心把什么东西碰到地上，然后被迫想办法把它放回原处。`);
			} else if (eventSlave.boobs > 4000) {
				r.push(`${His}的乳房如此巨大，需要好几匹布才能给${his}硕大的胸部提供任何体面遮掩。它们在${his}的清洁工作中几乎帮不上忙，常常导致${him}只能侧着身子去擦墙上的任何污渍，以免${his}巨大的乳房妨碍${him}够到那块碍眼的污迹。`);
			} else if (eventSlave.preg > eventSlave.pregData.normalBirth/2) {
				r.push(`尽管${his}怀孕了，${he}仍能以惊人的效率完成清洁。${He}常常隔着${his}厚围裙托着${his}孕肚，${he}一边用一只手除尘或擦洗，一边惦记着${him}体内脆弱的生命，即使${he}正努力清除你办公室里的任何难看污渍。`);
			} else if (eventSlave.boobs > 800) {
				r.push(`${His} 的乳房非常大，而且在 ${his} 的连衣裙褶皱和蕾丝下依然清晰可见。它们经常让 ${him} 难以应对，因为当 ${he} 尝试从下方爬过去清洁桌面底部时，它们会压在桌面上。这种挣扎出乎意料地具有性吸引力——尽管不乏幽默感。`);
			} else if (eventSlave.muscles > 30) {
				r.push(`凭借${his}惊人的肌肉，${he}能完成少有其他奴隶能匹敌的深度清洁。作为生态建筑的主人，生活让你见识到许多独特的场面，但你怀疑同行中很少有人见过一名穿着朴素女仆装的奴隶，用一只伸出的手臂将沉重的沙发高高抬起，露出其下肮脏的地面，同时用另一只手沾满汗水与灰尘，用力地将那些污秽彻底扫净，甚至在角落里抠出隐藏的排泄物与黏液，发出令人作呕的声响。`);
			} else if (eventSlave.energy > 95) {
				r.push(`尽管${his}目前的职责平淡无奇，但很明显，在${his}清洁期间，${he}一直在压抑${his}巨大的性欲。`);
				if (eventSlave.dick > 0) {
					if (eventSlave.chastityPenis === 1) {
						r.push(`${His} 的贞操笼正滴着前列腺液，明显滴到 ${his} 的围裙上。`);
					} else if (canAchieveErection(eventSlave)) {
						r.push(`${His} 的阴茎痛苦地勃起，刺穿了 ${his} 的围裙。`);
					} else {
						r.push(`${His} 软掉的鸡巴正滴着前列腺液，明显顺着${his}腿流下。`);
					}
				} else if (eventSlave.vagina === -1) {
					r.push(`${He}无意识地露出${his}臀部，尽管它仍被${his}围裙的长度遮住，同时${he}正把地面擦干净。`);
				} else {
					r.push(`${His} 的阴毛明显湿润了，讽刺地染脏了 ${his} 制服原本洁白的围裙，当 ${he} 在打扫你的办公室时。`);
				}
			}
		}
		r.push(`最终，${his} 的职责圆满完成，${he} 来到你的桌前，恳求你允许 ${his} 在顶层公寓的其他地方继续服役。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`Stop ${him}`, stop),
			new App.Events.Result(`Let ${him} go`, go),
		]);

		function stop() {
			const frag = new DocumentFragment();
			r = [];
			r.push(`你缓慢地上下打量${eventSlave.slaveName}，然后告知${him}，${he}还有一项职责要履行。`);
			App.Events.addResponses(frag, [
				canDoAnal(eventSlave)
					? new App.Events.Result(`用灌肠器清理 ${his} 的肛门并fuck它`, enema, eventSlave.anus === 0 ? `此选项将剥夺 ${his} 的肛门处女膜` : null)
					: new App.Events.Result(),
				new App.Events.Result(`让${him}把你舔干净`, lick),

			]);
			return frag;

			function enema() {
				r = [];
				r.push(`你告诉${eventSlave.slaveName}，${he}忘了清洁${his}办公室里的一个东西——${himself}。当${he}困惑地看着你时，你从椅子上起身，轻轻把${his}的胸部按在你的办公桌上。${He}顺从地趴在那里，只在灌肠球冷冰冰的尖端插入${his}屁股时发出一声轻喘。由于${his}的奴隶饮食和每日肛门准备，插入灌肠剂不过是略带角色扮演意味的表演。当你从${his}直肠中抽出灌肠器时，`);
				if (V.PC.dick === 0) {
					r.push(`并戴上穿戴式假阳具，`);
				}
				r.push(`你说道，你需要亲自用一场猛烈的肛交来检查${his}的屁眼。很快，${eventSlave.slaveName}就发现${himself}正被如此用力地撞击，以至于${his}张开的嘴下开始积起一小滩口水，弄脏了${he}精心清洁过的桌面。${He} <span class="trust inc">决心以后更加信任你，</span>因为你亲自关心${his}的清洁。`);
				r.push(VCheck.Anal(eventSlave, 1));
				eventSlave.trust += 4;
				return r;
			}

			function lick() {
				r = [];
				r.push(`你靠在椅子上，告诉${eventSlave.slaveName}，${he}在办公室里还有最后一样东西要清理。${He}很快领会了你的意思，跪到${his}膝前，并`);
				if (eventSlave.belly >= 5000) {
					r.push(`struggles to crawl`);
				} else {
					r.push(`crawls`);
				}
				r.push(`在书桌底下跪到你两腿之间。很快，你便感觉到${his}的嘴唇顺从地裹住你的一个脚趾，带着几分热情吮吸着这根趾头。${He}以${his}的方式逐一摆弄你的各个脚趾，从${his}任务的简单中寻得些许慰藉，随后${him}突然明白了什么。${He}用${his}舌头沿着你的腿向上舔，尽${he}所能用${his}舌头清洁你的皮肤，然后朝你的`);
				if (V.PC.dick !== 0) {
					r.push(`cock`);
					if (V.PC.vagina !== -1) {
						r.push(`and`);
					}
				}
				if (V.PC.vagina !== -1) {
					r.push(`cunt`);
				}
				r.push(`但你把手放在 ${his} 的额头上，阻止了 ${him}——${he} 会最后做那件事。`);
				if (V.PC.boobs >= 300 || V.PC.title === 0) {
					r.push(`不久之后，${he}成功地从你的脚一直舔到你的乳房，清洁你的`);
					if (V.PC.belly >= 60000) {
						r.push(`massively gravid`);
					} else if (V.PC.belly >= 5000) {
						r.push(`motherly`);
					}
					r.push(`的身体用 ${his} 湿润的舌头一路舔舐。${He} 犹豫了一下，然后调皮地在你的乳头上轻轻舔了一下，于是你抓住 ${his} 的头，把它按在你的乳房上，享受 ${his} 熟练的舌头在你的乳头上舔舐。`);
					if (V.PC.lactation > 0) {
						r.push(`${He} 甚至得到了一个特别的享受，新鲜来自 ${his} ${getWrittenTitle(eventSlave)} 的乳汁乳房。${He} 确保你的乳房疼痛得到充分缓解。`);
					}
				} else {
					r.push(`很快，${he} 就能一路从你的脚舔到你的`);
					if (V.PC.belly >= 10000) {
						r.push(`紧绷的圆顶状腹部，`);
					} else if (V.PC.belly >= 5000) {
						r.push(`pregnancy strained abs,`);
					} else {
						r.push(`abs,`);
					}
					r.push(`胸肌和锁骨，用${his}湿漉漉的舌头一路清洁你的身体。${He}格外细致地照顾你轮廓分明的身体上每一处凹陷与沟壑，显然急于取悦${his}强健的`);
					if (V.PC.belly >= 5000) {
						r.push(`(and very pregnant)`);
					}
					r.push(`${getWrittenTitle(eventSlave)}.`);
				}
				r.push(`当${he}确信其他每一个`);
				if (V.showInches === 2) {
					r.push(`inch`);
				} else {
					r.push(`centimeter`);
				}
				r.push(`你身体的一部分已被${his}的舌头舔过，${he}向你的`);
				if (V.PC.dick === 0) {
					r.push(`阴道，热情地舔舐你`);
				} else {
					r.push(`阴茎，并用${his}舌头在表面四处游走`);
					if (V.PC.vagina !== -1) {
						r.push(`在转向${his}时，将同样的湿润服务慷慨地送到你的阴道上`);
					}
				}
				r.push(`这种夸张的${his}顺从表现，让${him}比以往更加确信${his}对你的<span class="devotion inc">臣服</span>。`);
				eventSlave.devotion += 4;
				seX(eventSlave, "oral", V.PC, "penetrative");
				return r;
			}
		}

		function go() {
			eventSlave.trust += 2;
			return `你准许${him}离开，${he}便匆匆离去继续${his}的一天。由于允许${him}不受打扰地处理${his}职责，${His} 对你的<span class="trust inc">信任</span>也随之增长。`;
		}
	}
};
