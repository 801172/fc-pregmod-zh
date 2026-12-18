// cSpell:ignore gaspy, oppurrtunities

App.Events.CMRESSCatWorship = class CMRESSCatWorship extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => FutureSocieties.isActive('FSEgyptianRevivalist')
		];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish === "dom",
				canStand,
				s => s.devotion > 20,
				s => s.race === "catgirl",
				s => App.Utils.hasFamilySex(s) || s.rules.release.slaves === 1
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, girl, himself
		} = getPronouns(eventSlave);
		const {
			heU, hisU, himU, himselfU
		} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave);

		let t = [];

		t.push(`对于像${eventSlave.slaveName}这样支配型的猫${girl}来说，你的生态城简直是天堂。${his}猫科身体与古埃及女神的相似之处，确保了源源不断的虔诚崇拜者前来向${eventSlave.slaveName}身体的每一处致敬。对${his}专注于支配的头脑而言，这主要意味着源源不断的人类玩具。`);
		App.Events.addParagraph(node, t);
		t = [];
		t.push(`今天，你走过顶层公寓时，淋浴间传来一连串高亢的呻吟，促使你走进去看看发生了什么。看起来${eventSlave.slaveName}成功让你另外两名奴隶跪在${him}两侧，其中一个正激烈地为${him}口交，另一个则从后方舔弄${him}，${his}尾巴高高翘起，淋浴的水流顺着这场小型狂欢倾泻而下。${He}被两条虔诚的舌头摆弄所有${his}敏感部位的力量弄得微微颤抖，但当你撞见这幅纵欲场景时，这只猫${girl}还是设法给了你一个甜美的小微笑。`);
		App.Events.addParagraph(node, t);

		App.Events.addResponses(node, [
			new App.Events.Result(`改为让三人都在你脚下膜拜`, groupworship),
			new App.Events.Result(`与${eventSlave.slaveName}一起轮流享用其中一名底层奴隶`, spitroast),
			new App.Events.Result(`让${him}享受${himself}`, haveFun),
		]);

		function groupworship() {
			t = [];
			t.push(`你清了清嗓子，正在${eventSlave.slaveName}身体上崇拜的两名奴隶停下她们的“职责”，一脸惊讶地转向你。既然${eventSlave.slaveName}已不再是淋浴间里最具支配力的一方，只需一声严厉的命令，就能让包括${eventSlave.slaveName}在内的三人全部跪在你面前，并已经开始脱下你的裤子。无论${eventSlave.slaveName}对${his}小小的崇拜仪式被打断有什么轻微恼怒，在你内裤被拉下的瞬间，一看到你的${PC.dick !== 0 ? "cock" : "cunt"}，这股恼怒就几乎立刻平息了；你甚至不必再说一个字，这三个奴隶就会开始干活。当另外两人亲吻你的大腿时，你把${eventSlave.slaveName}的头向上拉到${PC.dick !== 0 ? "head of your cock" : "flat of your cunt"}，告诉${him}你有个更适合崇拜的东西。${eventSlave.slaveName}朝你眨着<span class="devotion inc">小鹿般的眼睛</span>，同时${he}开始侍奉${his}主人，两侧的两名奴隶则舔舐着${he}没有贪婪地为${himself}独占的每一寸。`);
			eventSlave.devotion += 2;
			return t;
		}

		function spitroast() {
			t = [];
			t.push(`你也走进淋浴间，伴随着${eventSlave.slaveName}喵呜般的呻吟声，以及水轻柔拍打在皮肤和皮毛上的声音。你脱掉裤子和${PC.dick !== 0 ? "gripping your dick with one hand" : "准备好你随身携带的假阳具，正是为了应对这种情况"}，那名奴隶正服侍着${eventSlave.slaveName}的`);
			if (eventSlave.dick > 0) {
				t.push(`throbbing cock`);
			} else if (eventSlave.vagina > 0) {
				t.push(`drooling cunt`);
			} else {
				t.push(`smooth crotchfur`);
			}
			t.push(`当你从后方把${himU}提起时，${himU}惊讶地叫了一声，但当你调整角度将${PC.dick !== 0 ? "yourself" : "your strapon"}顶入${himU}时，${himU}并没有反抗。剧烈的扭动立刻让${hisU}对${eventSlave.slaveName}胯部的侍奉变得不稳而颤抖——但你抽插带来的零散舔舐，再加上另一名奴隶仍在膜拜${his}的臀部，只是让${eventSlave.slaveName}更加气喘吁吁、一塌糊涂。${He}用${his}那双猫似的大眼睛<span class="devotion inc">深情地</span>向你眨动，并向前倾身，在你向前顶入下方奴隶时，在你唇上落下<span class="trust inc">温柔的一吻</span>，随后在舌头深深顶入${his}臀部的状态下，喷涌出你所见过最激烈的高潮，你们的双唇紧锁在一起，而且`);
			if (eventSlave.dick > 0) {
				t.push(`一双紧紧包裹住${his}阴茎的嘴唇。`);
			} else if (eventSlave.vagina > 0) {
				t.push(`第二个舌头在 ${his} 阴道里。`);
			} else {
				t.push(`一条柔软的舌头舔舐着${his}的胯部。`);
			}
			eventSlave.devotion += 4;
			eventSlave.trust += 4;
			return t;
		}

		function haveFun() {
			t = [];
			t.push(`没有理由打断一件好事。你心满意足地靠在淋浴间入口处，看着 ${eventSlave.slaveName} 让 ${his} 两个小奴隶向猫科形态致敬，前面那个 `);
			if (eventSlave.dick > 0) {
				if (canPenetrateThroat(eventSlave)) {
					t.push(`吞咽 ${himselfU} 的阴茎`);
				} else {
					t.push(`sucking ${his} cock`);
				}
			} else if (eventSlave.vagina > 0) {
				t.push(`将毛茸茸的大腿紧紧夹在 ${his} 头上，舔弄 ${him}`);
			} else {
				t.push(`虔诚地舔舐着光滑的胯部绒毛`);
			}
			t.push(`而后面的那一个则把${himselfU}深深埋进猫族奴隶的臀缝里，看起来就像${heU}正试图把${hisU}的舌头伸进${eventSlave.slaveName}的屁股深处，好从后面与这只猫族奴隶法式接吻。${eventSlave.slaveName}用${his}的双手熟练地应付着${his}的两名崇拜者，手指穿过两名奴隶的头发，同时${his}的臀部和胯部反应性地分别顶向她们的脸。面对感官的冲击，${eventSlave.slaveName}仍保持着令人印象深刻的镇定，当你看着这淫靡的一幕时，${eventSlave.slaveName}朝你露出一个颤抖的小小微笑，显然<span class="trust inc">很高兴</span>你让${him}不受打断地施展${his}的主导倾向。`);
			eventSlave.trust += 10;
			return t;
		}
	}
};
