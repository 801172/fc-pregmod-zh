App.Events.PEFoodplay = class PEFoodplay extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => ((V.rep > 10000) || (V.debugMode > 0 && V.debugModeEventSelection > 0)),
			() => ((V.HeadGirlID !== 0) || (V.ConcubineID !== 0) || (V.BodyguardID !==0))
		];
	}

	/**
	 * @param {Node} node
	 */
	execute(node) {
		const artDiv = App.UI.DOM.makeElement("div");
		node.appendChild(artDiv);
		App.Events.addParagraph(node, [`辛苦工作一天后，你正在顶层公寓放松，这时你的私人助理提醒你有一批货物送达。你城邦中的一位贵族弄到了一批新鲜野生捕捞的鱼，并送了你几块上等鱼肉以示善意。鉴于全球气候迅速恶化，这样的美味十分罕见。`]);
		App.Events.addParagraph(node, [`作为一座久负盛名、根基稳固的生态建筑领袖，你定期收到这类友谊与善意的表示并不罕见。也许和你的某名奴隶一起享用这份最新的礼物，并不是个坏主意。`]);

		App.Events.addResponses(node, [
			(V.HeadGirlID !== 0)
				? new App.Events.Result(`接受礼物，并邀请你的首席女孩加入你 `, () => scene(S.HeadGirl, artDiv))
				: new App.Events.Result(),
			(V.ConcubineID !== 0)
				? new App.Events.Result(`接受这份礼物，并与你的侍妾分享`, () => scene(S.Concubine, artDiv))
				: new App.Events.Result(),
			(V.BodyguardID !== 0)
				? new App.Events.Result(`接受这份礼物，并让你的保镖加入`, () => scene(S.Bodyguard, artDiv))
				: new App.Events.Result(),
			new App.Events.Result(`Decline the gift`, decline)
		]);

		/**
		 * @returns {ContainerT}
		 */
		function decline() {
			const r = new SpacedTextAccumulator();
			r.push(`你礼貌地谢绝了那批海鲜。你收到的礼物已经够多了，也没有时间去款待每一个想讨好你的人。`);
			return r.container();
		}

		/**
		 * @param {FC.SlaveState} eventSlave
		 * @param {HTMLDivElement} artDiv
		 * @returns {ContainerT}
		 */
		function scene(eventSlave, artDiv){
			const r = new SpacedTextAccumulator();
			const {
				He, he, his, him
			} = getPronouns(eventSlave);
			const {title: Master} = getEnunciation(eventSlave);

			App.Events.drawEventArt(artDiv, eventSlave, "no clothing");

			r.push(`你召唤`);
			r.push(contextualIntro(V.PC, eventSlave, true));
			r.push(`到你的办公室，命令${him}躺在你的桌上。`);
			if (hasAnyLegs(eventSlave)){
				if (eventSlave.devotion > 50){
					r.push(`${He}微笑着照做了，兴奋地期待你为${him}准备了什么。`);
				} else if (eventSlave.devotion > 20){
					r.push(`${He}微笑着照做了，好奇你想为${him}准备什么。`);
				} else if (eventSlave.trust < 20 && eventSlave.devotion > -20){
					r.push(`${He}紧张地服从了，好奇地想看看你为${him}准备了什么。`);
				} else if (eventSlave.trust < -50) {
					r.push(`由于害怕你为${him}准备的安排，${he}紧张地服从了，同时恐惧着你为${him}准备的安排。`);
				} else {
					r.push(`${He} 紧张地照做了，然后躺在桌子上。`);
				}
			} else {
				r.push(`${He} 在其他奴隶的帮助下被放到你的桌子上。`);
			}

			r.push(`在${he}安顿好后，你走向${him}，开始褪去${his}的衣物，${(eventSlave.trust > 20) ? `to which ${he} gives you a soft smile.` : `在你的触碰下颤抖的奴隶。`}`);
			r.push(`你坐在书桌前，继续工作，同时享受看着${eventSlave.slaveName}赤裸的身体。`);
			r.push(`另一名奴隶带来一双筷子和几块用刚送到的海鲜做成的寿司。她开始把它们沿着${eventSlave.slaveName}的`);
			if (eventSlave.weight > 190) {
				r.push(`immense`);
			} else if (eventSlave.weight > 160) {
				r.push(`massive`);
			} else if (eventSlave.weight > 130) {
				r.push(`huge`);
			} else if (eventSlave.weight > 95) {
				r.push(`thick`);
			} else if (eventSlave.weight > 10) {
				r.push(`ample`);
			} else if (eventSlave.weight >= -10) {
				r.push(`trim`);
			}
			r.push(`身体。当冰冷的食物接触到${his}的皮肤时，${He}打了个寒颤。`);
			if (eventSlave.devotion < -20){
				r.push(`并在桌子上扭动，差点让精心摆放的食物从${him}身上掉下来。`);
			} else {
				r.push(`但勤勉地保持不动，以确保没有任何珍贵的美味从${his}身上掉落。`);
			}

			r.toParagraph();

			r.push(`两块拼图被放到${his}上`);
			if (eventSlave.boobs > 40000) {
				r.push(`gargantuan`);
			} else if (eventSlave.boobs > 25000) {
				r.push(`immense`);
			} else if (eventSlave.boobs > 10000) {
				r.push(`ridiculous`);
			} else if (eventSlave.boobs > 5000) {
				r.push(`enormous`);
			} else if (eventSlave.boobs > 3200) {
				r.push(`giant`);
			} else if (eventSlave.boobs > 1600) {
				r.push(`huge`);
			} else if (eventSlave.boobs > 800) {
				r.push(`big`);
			} else if (eventSlave.boobs > 300) {
				r.push(`modest`);
			} else {
				r.push(`flat`);
			}
			if (eventSlave.boobs > 300) {
				r.push(`tits`);
			} else {
				r.push(`chest`);
			}

			if (eventSlave.areolae > 2) {
				r.addToLast(`, barely covering ${his} huge areolas`);
			}

			r.push(`以及${eventSlave.nipples}个乳头。`);

			if (eventSlave.boobs > 1600){
				r.push(`${his}乳房的尺寸让这精致的食物看起来仿佛即将被翻涌的肉体海洋吞没。`);
			}

			r.push(`四片切好的海鲜摆放在${his}上`);

			if (eventSlave.belly >= 750000) {
				if (eventSlave.bellyPreg > 0) {
					r.push(`grotesquely pregnant`);
				} else {
					r.push(`grotesquely inflated`);
				}
			} else if (eventSlave.belly >= 600000) {
				if (eventSlave.bellyPreg > 0) {
					r.push(`dangerously pregnant`);
				} else {
					r.push(`dangerously distended`);
				}
			} else if (eventSlave.belly >= 450000) {
				if (eventSlave.bellyPreg > 0) {
					r.push(`immensely pregnant`);
				} else {
					r.push(`immensely distended`);
				}
			} else if (eventSlave.belly >= 150000) {
				if (eventSlave.bellyPreg > 0) {
					r.push(`massively pregnant`);
				} else {
					r.push(`massively distended`);
				}
			} else if (eventSlave.belly >= 120000) {
				if (eventSlave.bellyPreg > 0) {
					r.push(`enormously pregnant`);
				} else {
					r.push(`greatly gravid`);
				}
			} else if (eventSlave.belly >= 10000) {
				if (eventSlave.bellyPreg > 3000) {
					r.push(`heavily pregnant`);
				} else if (eventSlave.bellyImplant > 3000) {
					r.push(`very gravid`);
				} else {
					r.push(`taut`);
				}
			} else if (eventSlave.belly >= 5000) {
				if (eventSlave.bellyPreg > 3000) {
					r.push(`very pregnant`);
				} else if (eventSlave.bellyImplant > 3000) {
					r.push(`gravid`);
				} else {
					r.push(`distended`);
				}
			} else if (eventSlave.belly >= 1500) {
				if (eventSlave.bellyPreg > 0) {
					r.push(`slightly pregnant`);
				} else if (eventSlave.bellyImplant > 0) {
					r.push(`slightly distended`);
				} else {
					r.push(`bloated`);
				}
			}

			r.push(`肚子，一只手盖在${his}的肚脐上，将它遮住。`);
			r.push(`你的目光扫过`);

			if (eventSlave.weight > 10){
				r.push(`${his} 柔软的曲线`);
			} else if (eventSlave.muscles > 6){
				r.push(`${his}紧实线条的`);
			} else {
				r.push(`line of ${his} flat`);
			}

			r.push(`腹部，向下朝${his}`);

			if (eventSlave.vagina !== -1){
				r.push(`pussy`);
			} else if (eventSlave.dick !== 0){
				r.push('cock');
			} else {
				r.push(`groin`);
			}

			r.push(`当最后一块鱼肉被放在它正上方时。`);

			r.toParagraph();

			r.push(`当你重新开始工作时，你开始从奴隶脆弱的身体上摘下准备好的鱼片，品味着这种稀有食物的新鲜和令人垂涎的风味。从 ${his} 开始`);

			if (eventSlave.boobs > 40000) {
				r.push(`beanbag-sized`);
			} else if (eventSlave.boobs > 25000) {
				r.push(`torso-covering`);
			} else if (eventSlave.boobs > 10000) {
				r.push(`obscenely massive`);
			} else if (eventSlave.boobs > 5000) {
				r.push(`beachball-sized`);
			} else if (eventSlave.boobs > 3200) {
				r.push(`arm-filling`);
			} else if (eventSlave.boobs > 1600) {
				r.push(`head-sized`);
			} else if (eventSlave.boobs > 800) {
				r.push(`big`);
			} else if (eventSlave.boobs > 300) {
				r.push(`modest`);
			}
			if (eventSlave.boobs > 300) {
				r.push(`tits`);
			} else {
				r.push(`chest`);
			}

			r.push(`你拨弄着${his}的${eventSlave.nipples}乳头，引得${eventSlave.slaveName}在挑逗下无助地扭动，发出呻吟。你平静地提醒${him}，这般佳品来之不易，并警告${him}不要弄掉任何一块。否则，后果自负。`);

			if (eventSlave.trust > 50){
				r.push(`${eventSlave.slaveName} 顽皮地吐出 ${his} 的舌头，摇晃着 ${his} 的身体，自信地认为你施加的任何惩罚都只会让 ${he} 有更多时间待在你身边。`);
			} else {
				r.push(`恐惧闪过奴隶的脸上，他们努力让自己的身体保持不动。${eventSlave.slaveName}想象着如果毁掉了${his} ${Master}的餐点可能会受到什么样的惩罚，一想到这里就浑身发抖，导致剩下的寿司在${his}的身上摇摇欲坠。`);
			}

			r.push(`你一路向下，沿着${his}的腹部，来到${his}上方最后一件衣物处`);

			if (eventSlave.vagina !== -1){
				r.push(`wet pussy.`);
			} else if (eventSlave.dick !== 0){
				r.push('throbbing cock.');
			} else {
				r.push(`groin.`);
			}

			r.push(`你盯着食物和最后一块寿司，决定先玩弄它一会儿。`);

			if (eventSlave.piercing.genitals.weight > 0){
				r.push(`你用筷子夹住奴隶腰间闪亮的穿孔饰品，猛地一拉，${eventSlave.slaveName}因痛楚与快感交织而尖叫起来。`);
			} else if (eventSlave.vagina !== -1){
				r.push(`你用筷子粗暴地抚摸${his}的阴蒂，导致${eventSlave.slaveName}惊讶地发出一声喘息。将${him}张开后，你用舌头将${him}推向高潮。`);
			} else if (eventSlave.dick > 0){
				r.push(`你用筷子粗暴地夹住${his}的阴茎，让${eventSlave.slaveName}惊讶地倒吸一口气。用这些餐具挑逗并抚弄${his}`);

				if (eventSlave.dick > 4) {
					r.push(`gigantic cock,`);
				} else if (eventSlave.dick > 2) {
					r.push(`impressive erection,`);
				} else if (eventSlave.dick > 0) {
					r.push(`little penis,`);
				}

				r.push(`你熟练地将${him}推向高潮，他射出${his}的精液，像绳子一样遍布全身。`);
			} else {
				r.push(`你用筷子逗弄${his}急需的洞口，导致${eventSlave.slaveName}惊讶地发出一声惊呼。你将${him}张开，用舌头引导${him}接近高潮。`);
			}

			r.toParagraph();

			r.push(`在你热切的关照下，${eventSlave.slaveName}瘫软在你的书桌上，呻吟扭动成一滩。你用手帕擦了擦嘴，吩咐${him}回到${his}岗位上去，然后叫来另一个奴隶清理狼藉。`);

			r.toParagraph();

			if (eventSlave.trust > 20 || eventSlave.devotion > 20) {
				r.push(`在${he}度过${his}余下的一天时，${eventSlave.slaveName}回想起早晨发生的事，露出微笑。${He}<span class="trust inc">很享受</span>你给予${him}的关怀，并思忖这样的机会是否还会再来。`);
				eventSlave.trust += 5;
			} else {
				r.push(`被抬出去并清理干净后，${eventSlave.slaveName}当天余下时间都避免走过你的办公室，<span class="trust dec">担心</span>${he}会再次引起你的注意并被叫去娱乐你。`);
				eventSlave.trust -= 5;
			}

			r.toParagraph();

			return r.container();
		}
	}
};
