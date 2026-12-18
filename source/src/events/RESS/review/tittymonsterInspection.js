App.Events.RESSTittymonsterInspection = class RESSTittymonsterInspection extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.assignment !== Job.QUARTER,
				s => s.boobs > 25000,
				s => s.belly < 100000,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, hers
		} = getPronouns(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;
		const arms = hasBothArms(eventSlave) ? "arms" : "arm";

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		const r = new SpacedTextAccumulator(node);
		r.push(
			`你在预定开始时间几分钟后，处理完其他事务进入办公室`,
			contextualIntro(PC, eventSlave, true)
		);
		r.addToLast(`'s inspection. The`);
		if (V.boobAccessibility === 1) {
			r.push(`为被固定乳房的奴隶提供的辅助工具`);
		} else {
			r.push(`帮助过 ${him} 的奴隶`);
		}
		r.push(`已经离开，留下${him}在你桌前等候。眼前的景象令人震撼。${He}跪着，但${his}的乳房极其巨大，垂落在${him}身前的地面上，完全遮住了${his}胸部以下的身体`);
		if (eventSlave.belly >= 120000) {
			r.addToLast(`，除了${his}突出的那一团`);
			if (eventSlave.pregType > 8) {
				r.push(`hyper pregnant`);
			} else if (eventSlave.pregType > 4) {
				r.push(`${pregNumberName(eventSlave.pregType, 1)}填满的`);
			} else {
				r.push(`overly distended`);
			}
			r.push(`belly`);
		}
		r.addToLast(`. ${his} ${arms} 向后收拢，${his} 躯干，`);
		if (eventSlave.belly < 120000) {
			if (eventSlave.bellyPreg > 100) {
				r.push(`pregnancy,`);
			} else if (eventSlave.belly > 100) {
				r.push(`swollen stomach,`);
			} else {
				r.push(`abdomen,`);
			}
		}
		r.push(`而腿被遮住，${he}看起来只由`);
		if (eventSlave.face > 95) {
			r.push(`gorgeous`);
		} else if (eventSlave.face > 50) {
			r.push(`beautiful`);
		} else if (eventSlave.face >= 10) {
			r.push(`pretty`);
		} else if (eventSlave.face >= 0) {
			r.push(`nice`);
		} else {
			r.push(`homely`);
		}
		r.addToLast(`${eventSlave.faceShape !== "normal" ? `, ${eventSlave.faceShape}` : ``} face, a`);
		if (eventSlave.collar === "none") {
			r.push(`bare`);
		} else {
			r.push(`collared`);
		}
		r.push(`neck, ${eventSlave.skin},`);
		if (eventSlave.muscles > 95) {
			r.push(`hugely muscled`);
		} else if (eventSlave.muscles > 30) {
			r.push(`strong`);
		} else if (eventSlave.shoulders > 0) {
			r.push(`broad`);
		} else if (eventSlave.shoulders < 0) {
			r.push(`feminine`);
		} else if (eventSlave.muscles > 5) {
			r.push(`toned`);
		} else {
			r.push(`soft`);
		}
		r.push(`肩膀，以及下方的胸部`);
		if (eventSlave.belly >= 120000) {
			r.push(`被${his} ${belly}圆顶般的肚子撑开`);
		}
		r.addToLast(`. ${He} greets you`);
		if (eventSlave.devotion > 50) {
			r.push(`全心全意地，一举一动完全像是${he}乐在其中似的`);
		} else if (eventSlave.devotion >= -20) {
			r.push(`规规矩矩地，只是对身为……略带一丝不满`);
		} else {
			r.push(`对被……抱有不止一丝的怨恨`);
		}
		r.push(`被 ${his} 自己的胸部压在地上。`);

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`按计划继续对${his}的检查`, scheduled),
			new App.Events.Result(`把 ${him} 当作坐垫`, cushion),
			(canDoAnal(eventSlave) || canDoVaginal(eventSlave))
				? new App.Events.Result(`Enjoy ${his} helplessness`, helplessness, virginityWarning())
				: new App.Events.Result()
		]);

		function virginityWarning(){
			if (canDoVaginal(eventSlave) && eventSlave.vagina === 0) {
				return `此选项将夺走${his}的童贞`;
			} else if (!canDoVaginal(eventSlave) && (eventSlave.anus === 0)) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}

		function scheduled() {
			const r = new SpacedTextAccumulator();
			r.push(`这次小会面你已经迟到了; you wouldn't want to keep ${him} ⟦0⟧在这里，而你们俩都有更有成效的事要做。 ${His} inspection is exemplarily routine; ${he} has nothing significant to report. When all is said and done, you dismiss ${him}, and ${he} stands up,`);
			if (eventSlave.devotion > 20) {
				r.push(`genuinely`);
			} else {
				r.push(`quickly`);
			}
			r.push(`感谢您抽出时间，然后离开了。`);
			r.toParagraph();
			return r.container();
		}

		function cushion() {
			const r = new SpacedTextAccumulator();
			r.push(`你告诉${him}，${he}今天看起来非常漂亮。${he}吃了一惊，设法`);
			if (eventSlave.devotion > 20) {
				r.push(`娇俏地感谢你，心中好奇`);
			} else {
				r.push(`犹豫不决地向你道谢，担心着`);
			}
			r.push(`接下来发生的事。你拿起一台平板电脑，绕过书桌，在${him}正前方盘腿坐下，背对着${him}。被这古怪却充满信任的举动惊住，${he}保持不动，让你安顿好自己。你向后挪动，直到贴住身后的乳房堆，然后放松地陷入那柔软丰腴的肉团中。你的背自然嵌入${his}的乳沟，${his}巨大乳房的柔软弹性贴合着你，让你能把双肘舒服地架在两侧乳房上，仿佛它们是扶手。感受到你压在${his}胸口的重量，${eventSlave.slaveName}将${his}手臂向后伸，把${himself}撑在地板上。`);
			if (eventSlave.belly >= 15000) {
				r.push(`你能感觉到 ${his} 满满的、紧绷的，`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnancy`);
				} else {
					r.push(`belly`);
				}
				r.push(`刚刚好，只有当你深深埋进 ${his} 的乳沟时。`);
			}
			r.push(`你开始在平板上敲敲打打，${he}意识到`);
			if (eventSlave.devotion > 20) {
				r.push(`with pleased surprise`);
			} else {
				r.push(`带着怨恨与释然的复杂心情`);
			}
			r.push(`你打算把${him}当作某种人肉坐垫用上一阵子。从${he}坐着的位置看，${he}`);
			if (canSee(eventSlave)) {
				r.push(`${him}能轻易从你肩后看到，而你并未试图阻止${him}；`);
			} else {
				r.push(`如果${he}能看见，就能越过你的肩膀看清；`);
			}
			r.push(`对奴隶保守秘密通常不切实际，而且`);
			if (eventSlave.devotion > 20) {
				r.push(`这个${SlaveTitle(eventSlave)}值得信赖。`);
			} else {
				r.push(`${he} 拿你的秘密毫无办法，就算 ${he} 想试也办不到。`);
			}
			r.push(`大约一个小时后，你检查了${him}并让${him}离开，${he}留下<span class="trust inc">，信任着${his}在你世界中的奇异地方</span>。`);
			eventSlave.trust += 4;
			r.toParagraph();
			return r.container();
		}

		function helplessness() {
			const r = new SpacedTextAccumulator();
			r.push(`你完全不给${him}任何命令，因为${his}的无助让${him}`);
			if (eventSlave.devotion > 20) {
				r.push(`cooperation`);
			} else {
				r.push(`consent`);
			}
			r.push(`对于你的计划来说完全没必要。当你绕到 ${him} 身后时，${He} 正要转身，但 ${he} 只能勉强部分扭过 ${his} 的肩膀和脖子来`);
			if (canSee(eventSlave)) {
				r.push(`see`);
			} else {
				r.push(`figure out`);
			}
			r.push(`明白你在做什么。你抓住${his}的脚踝，把${his}的双腿从${his}的乳房和身体下拖出来，然后向前推${him}，让${his}的身体平衡地架在${his}的乳房上，仿佛它们是一个健身球。`);
			if (eventSlave.devotion > 20) {
				r.push(`${He} 对此咯咯一笑，`);
			} else {
				r.push(`${He} 因突如其来的不适而微微挣扎，`);
			}
			r.push(`并试图用${his}手稳住${himself}，于是你把那双手拉到${him}身后，用一只手把${his}的双臂按在${his} ${eventSlave.skin}的后背上。你`);
			if (V.PC.dick !== 0) {
				r.push(`shove your dick up`);
			} else {
				r.push(`用另一只手戴上假阳具，并将其插入`);
			}
			r.push(`${his} defenseless`);
			if (canDoVaginal(eventSlave)) {
				r.push(`小穴。`);
			} else {
				r.push(`混蛋。`);
			}
			r.push(`然后你 fucking ${him}.`);
			r.push(VCheck.Simple(eventSlave, 1));
			r.toParagraph();

			r.push(`你本来就体格健壮，再加上你得到的所有练习，你对自己的`);
			if (V.PC.dick !== 0) {
				if (V.PC.vagina !== -1) {
					r.push(`熟练级扶她技能。`);
				} else {
					r.push(`cocksmanship.`);
				}
			} else {
				r.push(`用穿戴式假阳具猛力抽插。`);
			}
			r.push(`你可以用力插，而${eventSlave.slaveName}也会被用力插。将${his}的全部重量压在${his}的乳房上，并在那些乳房上前后摩擦，这并不舒服。`);
			if (canDoVaginal(eventSlave)) {
				if (eventSlave.vagina < 3) {
					r.push(`更糟糕的是，只有最老练的阴道才能接受这种待遇而不感到一些疼痛，而${hers}比你对待它的方式要紧得多。`);
				}
			} else {
				if (eventSlave.anus < 3) {
					r.push(`更糟的是，只有最有经验的肛穴才能在接受这种对待时不觉疼痛，而${hers}远比你现在对待的要紧得多。`);
				}
			}
			if (eventSlave.voice === 0) {
				r.push(`由于${he}无法呻吟，${he}开始粗重地喘息`);
			} else {
				r.push(`${He} 开始哼哼唧唧地呻吟`);
			}
			r.push(`你每一次向前挺进、插入${him}时，都把${him}向前压进${his}柔软的胸脯里。${He}试图用${his}双脚分担一些重量，但徒劳地挣扎了一阵后，${he}只好<span class="devotion inc">放弃，承受下来。</span>`);
			r.toParagraph();

			r.push(`完事后，你抽身并放下${him}，让${him}瘫靠在${his}酸痛的胸脯上。${He}又累又过度刺激，什么也做不了，只能软绵绵地待着，而${his}放松`);
			if (canDoVaginal(eventSlave)) {
				r.push(`pussy`);
			} else {
				r.push(`butthole`);
			}
			if (V.PC.dick !== 0) {
				r.push(`释放出你的精液滴落，沿着${his}的大腿滑下。`);
			} else {
				r.push(`涂满润滑液，闪着诱人的光泽。`);
			}
			r.push(`You direct`);
			if (V.boobAccessibility === 1 || V.pregAccessibility === 1) {
				r.push(`你办公室的无障碍辅助功能来`);
			} else {
				r.push(`让帮忙把${him}扶进来的奴隶们回去，并且`);
			}
			r.push(`帮助${him}清理干净，然后转身去你的办公桌处理一些工作，而他们则在努力应对堆在你办公室中间的疲惫、被操透的乳房山。`);
			eventSlave.devotion += 4;
			r.toParagraph();
			return r.container();
		}
	}
};
