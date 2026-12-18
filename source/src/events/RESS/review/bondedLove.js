App.Events.RESSBondedLove = class RESSBondedLove extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				s => s.relationship <= -2,
				s => s.trust > 50,
				s => s.devotion > 50,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const children = eventSlave.pregType > 1 ? "children" : "child";

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		const r = new SpacedTextAccumulator(node);
		r.push(
			`清晨在办公室工作时，你能听到那些白天工作的奴隶们低沉的人声嗡鸣，正忙碌地为新的一天做准备。突然，门口有了动静，`,
			contextualIntro(V.PC, eventSlave, true),
			`冲了进来。${He}赤裸着身体，${his} ${eventSlave.skin}的皮肤因刚洗完澡而泛着清新的光泽。${He}`,
		);
		if (canSee(eventSlave)) {
			r.push(`glances at you`);
		} else if (canHear(eventSlave)) {
			r.push(`listens`);
		} else {
			r.push(`waits`);
		}
		r.push(`看看${he}是否不受欢迎，见${he}没有不受欢迎的迹象，忠心的${SlaveTitle(eventSlave)}便来到你的桌前。`);
		if (eventSlave.boobs < 400) {
			r.push(`${His}小${eventSlave.boobShape === "normal" ? `` : ` ${eventSlave.boobShape}`} ${he} 走路时双乳几乎不动，不过 ${his} ${eventSlave.nipples} 乳头确实很吸引你的目光。`);
		} else if ((eventSlave.boobsImplant/eventSlave.boobs) >= .75) { // tiny little 200cc implants in 20000cc tits are laughable. Now we make sure those tits are fake.
			r.push(`${His}的假乳房在${he}走路时几乎不动，它们的形状由${his}的植入物维持。`);
		} else if (eventSlave.boobs < 1000) {
			r.push(`${His}可爱${eventSlave.boobShape === "normal" ? `` : ` ${eventSlave.boobShape}`} ${he} 走路时双乳动人地晃动，${his} ${eventSlave.nipples} 乳头也俏皮地弹跳。`);
		} else if (eventSlave.boobs < 2500) {
			r.push(`${His} 沉重的${eventSlave.boobShape === "normal" ? `` : `, ${eventSlave.boobShape}`} ${he} 走路时双乳上下弹跳，让 ${his} ${eventSlave.nipples} 乳头令人分心地晃来晃去。`);
		} else {
			r.push(`${His}巨大${eventSlave.boobShape === "normal" ? `` : `, ${eventSlave.boobShape}`} ${he} 走路时乳房诱人地颤晃，${his} ${eventSlave.nipples} 乳头也令人分心地左右摇摆。`);
		}
		r.push(`你的目光向下扫过${his}的身体，注意到`);
		if (eventSlave.bellyPreg >= 450000) {
			r.push(`${his} ${belly} belly,`);
			if (eventSlave.pregSource === SID.PC) {
				r.push(`几乎要被你的${children}撑爆，`);
			}
			r.push(`以及${he}如何带着它艰难行走，同时还得防止所有踢动把${him}弄得失去平衡。`);
		} else if (eventSlave.belly >= 450000) {
			r.push(`${his} ${belly} 肚子，以及带着它走路时如何费力地避免撞到东西。`);
		} else if (eventSlave.bellyPreg >= 150000) {
			r.push(`${his} ${belly} belly,`);
			if (eventSlave.pregSource === SID.PC) {
				r.push(`完全被你的${children}填满，`);
			}
			r.push(`以及${he}每艰难迈出一步时体内轻微的移动。`);
		} else if (eventSlave.belly >= 150000) {
			r.push(`${his} ${belly} 肚子，以及 ${he} 为应对它而迈出的截然不同的步态。`);
		} else if (eventSlave.bellyPreg >= 10000) {
			r.push(`${his}足月怀孕的肚子，`);
			if (eventSlave.pregSource === SID.PC) {
				r.push(`因你的${children}而隆起，`);
			} else {
				r.push(`which`);
			}
			r.push(`给${his}的步态增添了一种明显的别扭感。`);
		} else if (eventSlave.bellyFluid >= 10000) {
			r.push(`${his}紧绷的、被${eventSlave.inflationType}撑满的肚子，以及${he}带着它正常行走有多吃力。`);
		} else if (eventSlave.bellyImplant >= 10000) {
			r.push(`${his}那看似足月妊娠的腹部，以及它如何给${his}的步态增添一种明显的笨拙感。`);
		} else if (eventSlave.bellyPreg >= 5000) {
			r.push(`${his} 巨大孕肚，`);
			if (eventSlave.pregSource === SID.PC) {
				r.push(`因你的${children}而隆起，`);
			} else {
				r.push(`which`);
			}
			r.push(`给 ${his} 的步态增添了几分无法避免的别扭。`);
		} else if (eventSlave.bellyFluid >= 5000) {
			r.push(`${his}那被${eventSlave.inflationType}填满的腹部，以及每走一步都会随之荡起的撩人颤动。`);
		} else if (eventSlave.bellyImplant >= 5000) {
			r.push(`${his}圆鼓鼓的巨大肚子，以及由此必然导致的${his}步态笨拙。`);
		} else if (eventSlave.weight >= 95) {
			r.push(`${his} 又大又肥的肚子，以及它每走一步时如何摇晃颤动。`);
		} else if (eventSlave.bellyPreg >= 1500) {
			r.push(`${his} pregnant belly,`);
			if (eventSlave.pregSource === SID.PC) {
				r.push(`因你的${children}而肿胀，`);
			} else {
				r.push(`which`);
			}
			r.push(`还不是真正巨大，但显然在宣传 ${his} 作为繁殖 ${SlaveTitle(eventSlave)} 的地位。`);
		} else if (eventSlave.bellyFluid >= 2000) {
			r.push(`${him}体内容纳的数升${eventSlave.inflationType}让${his}的腹部微微鼓胀。`);
		} else if (eventSlave.bellyImplant >= 1500) {
			r.push(`${his} 略微圆润的肚子，不明显，但足以向 ${him} 宣传 ${SlaveTitle(eventSlave)} 是一个繁殖的 ${SlaveTitle(eventSlave)}，尽管这是假的。`);
		} else if (eventSlave.hips === 3) {
			r.push(`${his} 极其宽阔的臀部，以及 ${he} 走路时那夸张的摇摆。`);
		} else if (eventSlave.muscles > 30) {
			r.push(`${his} 线条分明的腹肌，随着 ${he} 行走而清晰可见，在 ${his} ${eventSlave.skin} 的皮肤下有力地绷紧起伏。`);
		} else if (eventSlave.waist < -95) {
			r.push(`${his}卡通般的蜂腰，以及它如何凸显${his}作为性玩具的身份。`);
		} else if (eventSlave.hips > 0) {
			r.push(`${his} 宽大的臀部，以及 ${he} 走动时那性感的摇曳。`);
		} else if (eventSlave.waist < -10) {
			r.push(`${his}漂亮的细腰，以及它如何凸显${his}臀部的女性曲线。`);
		} else if (eventSlave.weight > 30) {
			r.push(`${his}圆胖的肚子，以及${he}走路时它如何晃动，${his}柔软的脂肪随着${him}性感地移动。`);
		} else if (eventSlave.weight > 10) {
			r.push(`${his} 柔软丰腴的肚子，以及 ${he} 走路时它微微晃动的样子，给了 ${him} 一种柔软而性感的吸引力。`);
		} else {
			r.push(`${his} 平坦的腹部，再往下看。`);
		}
		r.push(`Below that,`);
		if (eventSlave.dick > 0) {
			if (canAchieveErection(eventSlave)) {
				r.push(`${his} 的阴茎这次变软了，可能是洗澡的缘故；它`);
			} else if (eventSlave.dick > maxErectionSize(eventSlave)) {
				if (V.maxErectionSizeOption === 0) {
					r.push(`${his} 软绵绵的像蟒蛇一样的阴茎`);
				} else {
					r.push(`${his} 软绵绵的、 oversized 阴茎`);
				}
			} else {
				r.push(`${his} soft bitchclit`);
			}
			if (eventSlave.dick > 4) {
				r.push(`flops around lewdly`);
			} else if (eventSlave.dick > 2) {
				r.push(`bounces around`);
			} else {
				r.push(`wiggles pathetically`);
			}
			r.push(`as ${he} moves.`);
		} else if (eventSlave.labia > 0) {
			r.push(`${his} 丰润的花瓣，因淋浴的温暖而泛红并微微饱满，柔柔地、健康地展示着 ${his} 的女性特征。`);
		} else if (eventSlave.clit > 0) {
			r.push(`${his} 显眼的阴蒂因沐浴的温暖而泛红并略微充血，柔软地见证了 ${his} 的女性性欲。`);
		} else if (eventSlave.piercing.genitals.weight > 0) {
			r.push(`${his} glinting`);
			if (eventSlave.dick === 0) {
				r.push(`clit`);
			} else {
				r.push(`dick`);
			}
			r.push(`穿刺饰品吸引了你的目光，正如它所被期望的那样。`);
		} else if (eventSlave.vagina === -1) {
			r.push(`${his}两腿之间光滑无特征的皮肤微微泛红；上面那个小孔几乎难以察觉。`);
		} else {
			r.push(`${his} 健康的女性部位因淋浴的温热而显得有些泛红。`);
		}
		r.push(`即将停下，${he}`);
		if (eventSlave.height > 190) {
			r.push(`弯下那漫长漫长的腰，只为凑近`);
		} else if (eventSlave.height < 155) {
			r.push(`${he}需要弯下那短得好笑的腰，才能凑近`);
		} else {
			r.push(`bends down`);
		}
		r.push(`to bring ${his}`);
		if (eventSlave.lips > 40) {
			r.push(`pillowy`);
		} else if (eventSlave.piercing.lips.weight > 0) {
			r.push(`pierced`);
		}
		r.push(`嘴唇凑近你的耳边。`);

		r.toParagraph();

		if (!canTalk(eventSlave)) {
			r.push(`${He} 用口型说‘我爱你，${getWrittenTitle(eventSlave)}’，同时把 ${his} 的双手举在你们两人面前，用手语把这句话也比划出来。`);
		} else {
			r.push(`"我爱你，${Master}，"${he}低语道。`);
		}

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`告诉${him}${he}是个好奴隶`, good),
			new App.Events.Result(`告诉${him}你也爱${him}`, love),
		]);

		function good() {
			const r = new SpacedTextAccumulator();
			r.push(`你没有转头，只是告诉 ${him} ${he} 是个非常好的奴隶。${He} 开心地笑了，`);
			if (!canTalk(eventSlave)) {
				r.addToLast(`当然，这是无声的，`);
			}
			r.push(`${his}温热的气息拂过你的耳畔。${him}能进来这里告诉${him} ${he}爱你，是需要勇气的；而${he} <span class="trust inc">因为你这样回应而更加信任你</span>。${He}在你的脸颊上轻轻一吻，快步走出你的办公室，匆匆去忙${his}一天的事务，但在${his}离开的路上仍不忘为你显摆${his}的本事。`);
			if (eventSlave.butt < 3) {
				r.push(`${His} 可爱的小屁股随着 ${he} 走动而俏皮地摆动。${His} 小巧的臀部留下`);
				if (!canDoAnal(eventSlave)) {
					r.push(`${his} 的肛门贞操锁从后面可以看到，当 ${he} 走路时。`);
				} else if (eventSlave.analArea > 3) {
					r.push(`${his}肛穴周围大片皱褶的皮肤从后方清晰可见，${his}的肛门随着动作淫荡地蠕动。`);
				} else if (eventSlave.anus > 1) {
					r.push(`${his}的肛门清晰可见，${his}后门的褶皱淫荡地敞露着。`);
				} else {
					r.push(`${his} 紧绷的肛门从后方可见，当 ${he} 走动时。`);
				}
			} else if (eventSlave.butt < 6) {
				r.push(`${His}健康的臀部随${he}行走而弹动。${His}硕大的臀部大多遮住了`);
				if (!canDoAnal(eventSlave)) {
					r.push(`${his} 阴道贞洁，但偶尔也会有诱人的 glimpse。`);
				} else if (eventSlave.analArea > 3) {
					r.push(`${his}肛门周围那一大片起皱的皮肤，但${his}的屁眼被使用得如此频繁，从背后就能明显看出${he}经常被人操屁股。而且是很多次。`);
				} else if (eventSlave.anus > 1) {
					r.push(`${his} 后门，但偶尔也能看到 ${his} 经验丰富的肛门的可爱一瞥。`);
				} else {
					r.push(`它们之间有什么，但偶尔能瞥见${his}紧致的玫瑰花蕾的可爱模样。`);
				}
			} else {
				r.push(`${His} 巨大的屁股随着 ${he} 走动而晃动。${His} 硕大的臀部在 ${he} 移动时大多保持并拢，`);
				if (!canDoAnal(eventSlave)) {
					r.push(`完全吞下${his}的肛门贞操装置。`);
				} else if (eventSlave.analArea > 3) {
					r.push(`几乎遮住了${his}那淫荡后穴周围一大片褶皱的皮肤。`);
				} else if (eventSlave.anus > 1) {
					r.push(`完全遮住${his}热情的后门。`);
				} else {
					r.push(`完全遮住${his}紧致的肛门。`);
				}
			}
			r.push(`${He}在门口停顿片刻，转过${his}肩头朝你性感地眨了眨眼，便消失了。`);
			eventSlave.trust += 4;
			r.toParagraph();
			return r.container();
		}

		function love() {
			const r = new SpacedTextAccumulator();
			r.push(`你转向${him}，目光沉沉地直视${his}的双眼。`);
			if (canSee(eventSlave)) {
				r.push(`${His} 因彼此对视的震惊而眼皮颤动，`);
			} else {
				r.push(`${His}的眼睛或许无法视物，但${he}能感觉到你的注视，`);
			}
			r.push(`如此之近，但${he}忍住了，咬着${his}下唇。然后你吻了${him}。释放的紧张对${him}来说太过强烈，${he}呻吟着，当你像恋人一样吻${him}时，${he}微微瘫靠在你身上。${He}沉醉其中，以至于当你结束这个吻时，${his}的嘴微微张着，稍稍追逐着你的唇，渴望更多。你将一根手指抵在${his}湿润的唇上，让${him}等一会儿，并告诉${him}你也爱${him}。${He}发出`);
			if (eventSlave.voice === 0) {
				r.push(`${his}无用的喉咙深处传来一声低沉的呻吟，`);
			} else {
				r.push(`一种近乎动物般的声音，介于抽泣和呻吟之间，`);
			}
			r.push(`而当你抽回手指时，${he}回吻了你。${He}知道${he}今天有工作要做，而且正等着${him}，所以当你没有给${him}任何想让${him}留下的暗示时，${he}退开了，保持着${his}`);
			if (canSee(eventSlave)) {
				r.push(`eyes`);
			} else {
				r.push(`face`);
			}
			r.push(`落在你身上，尽${his}所能用${his}的目光<span class="devotion inc">与你做爱</span>。`);
			eventSlave.devotion += 4;
			r.toParagraph();
			return r.container();
		}
	}
};
