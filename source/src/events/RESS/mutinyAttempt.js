App.Events.RESSMutinyAttempt = class RESSMutinyAttempt extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.PC.vagina > -1
		];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canSee,
				canWalk,
				s => s.devotion <= 20,
				s => ((s.trust >= -20 && s.behavioralFlaw === "arrogant") || s.trust > 20),
				s => s.muscles > 30,
				s => s.health.condition > 20,
				s => s.energy > 50,
				canPenetrate
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself
		} = getPronouns(eventSlave);
		const hands = hasBothArms(eventSlave) ? "hands" : "hand";
		const dick = V.PC.dick !== 0 ? "dick" : "strap-on";

		App.Events.drawEventArt(node, eventSlave);
		let mutinyAttempted = true;

		let r = [];
		r.push(`完成工作后，你懒洋洋地靠在椅背上，准备好好休息一下。然而，顶层公寓走廊深处传来的几声巨响瞬间撕裂了这份宁静。你从书桌前站起身，听见有人在走廊里狂奔，声音伴随着沉重的脚步声回荡在空旷的通道中，还未等你反应过来，`);
		r.push(contextualIntro(V.PC, eventSlave, true));
		r.push(`在里面。${He}看起来相当危险，而且`);
		if (eventSlave.skill.combat > 30) {
			r.push(`相对自信。`);
		} else {
			r.push(`有些不确定。`);
		}
		r.push(`${He}迅速伸手进来抓你，`);
		if (V.PC.career === "gang") {
			if (V.personalArms !== 0) {
				r.push(`但当你把手枪指向 ${him} 时，${he} 结结巴巴地后退，${his} 的 ${hands} 朝上指着。`);
			} else {
				r.push(`但你只需伸手去拿你那把可靠的手枪，就能让奴隶恐惧地后退。`);
			}
			mutinyAttempted = false;
		} else if (V.PC.career === "street urchin") {
			r.push(`但你用信赖的刀向 ${him} 砍去，让 ${him} 措手不及，留下了一道狰狞的伤口。在 ${he} 恢复 ${his} 意识之前，你确保把刀抵在 ${his} 的喉咙上。`);
			mutinyAttempted = false;
			App.Medicine.Modification.addScar(eventSlave, either("左肩", "右肩", "back", "下背部", "belly", "左臀部", "右臀部"), "generic");
		} else if (V.PC.career === "mercenary" || V.PC.career === "recruit") {
			if (V.personalArms !== 0) {
				r.push(`但你迅速抽出总是随身携带的武器，迫使那奴隶把${his} ${hands}放到${his}的后脑上。`);
			} else {
				r.push(`但你迅速抓住${his}的手臂，把它拉向你并锁在${his}背后，将${him}按到桌子上。`);
			}
			mutinyAttempted = false;
		} else if (isPCCareerInCategory("escort")) {
			r.push(`但你只是朝 ${him} 的 groin 踢了一脚；${he} 不是第一个试图对你做这种事的人。`);
			mutinyAttempted = false;
		} else if ((V.PC.career === "slaver" || V.PC.career === "slave overseer") || V.PC.skill.slaving >= 20) {
			r.push(`但你只是给 ${him} 一脚踢到睾丸，这是你早年处理叛逆奴隶时记住的小技巧。`);
			mutinyAttempted = false;
		} else if (V.PC.skill.warfare >= 20) {
			r.push(`但你完全可以抓住${him}，把${him}推倒在地，抓住`);
			if (hasBothArms(eventSlave)) {
				r.push(`两者都`);
			}
			r.push(`${his}`);
			if (hasBothArms(eventSlave)) {
				r.push(`arms`);
			} else {
				r.push(`arm`);
			}
			r.push(`确保${he}不会试图挺身而出。`);
			mutinyAttempted = false;
		} else if (V.PC.muscles >= eventSlave.muscles + 20 && canLift(eventSlave, V.PC)) {
			r.push(`但你更强壮，轻松地把${him}举到空中，又把${him}摔回地面。`);
			mutinyAttempted = false;
		} else if (V.PC.muscles >= eventSlave.muscles + 30) {
			r.push(`但你强壮得多；${he} 太大了抱不动，所以你干脆凭蛮力制服 ${him}。`);
			mutinyAttempted = false;
		} else {
			r.push(`尽管你努力击退${him}，${he}还是设法抓住了你的身体。`);
		}
		App.Events.addParagraph(node, r);

		r = [];
		if (mutinyAttempted) {
			r.push(`${He}似乎不明白${he}正把${himself}卷入什么`);
			if (V.PC.boobs >= 300) {
				r.push(`当${he}抚摸你的胸部时`);
			} else {
				r.push(`当${he}用${his} ${hands}抚过你的身体`);
			}
			r.push(`绝望地试图夺回控制权。`);
			if (V.HeadGirlID !== 0) {
				const {
					he2, his2
				} = getPronouns(S.HeadGirl).appendSuffix("2");
				r.push(`当${S.HeadGirl.slaveName}将${him}从你身上撞倒在地时，你惊讶地跳了起来`);
				if (S.HeadGirl.skill.combat > 60) {
					r.push(`${he2}扭住${his}的手臂，用擒臂动作将其制住，直到叛逆的奴隶停止挣扎。`);
				} else {
					r.push(`${he2} 把 ${his2} 的重量压在挣扎的反叛者身上，因为实在没有更好的办法。`);
				}
				r.push(Spoken(S.HeadGirl, `“对不起，${getWrittenTitle(S.HeadGirl)}，${he}在${his}来这里的路上试图打晕我。但我一站起来就跑来了。我保证我什么都没看见，不过我们该怎么处理${him}？”`));
				mutinyAttempted = false;
			} else {
				r.push(`你试图挣脱${him}的束缚，但${his}的抓握比你想象中更加牢固，仿佛铁钳般死死扣住你的手腕，让你动弹不得。你只能咬牙忍受这令人窒息的力道，直到机会出现。若此事泄露到顶层公寓之外，你作为生态建筑所有者和奴隶贩子的声誉将彻底崩溃，沦为整个地下世界唾弃的笑柄。`);
			}
		}

		App.Events.addParagraph(node, r);
		let choices = [];
		let choices2 = [];
		if (mutinyAttempted) {
			choices.push(new App.Events.Result(`尽可能击退${him}`, fight));
			choices.push(new App.Events.Result(`试着沟通解决`, talk));
			choices.push(new App.Events.Result(`假装配合`, fake));
			App.Events.addResponses(node, choices);
		} else {
			App.Events.addParagraph(node, [`由于母狗被束缚，你有足够的时间来设计 ${his} 的惩罚。`]);
			choices2.push(new App.Events.Result(`将${his}的阴茎锁入贞操装置`, lock));
			choices2.push(new App.Events.Result(`抽打${him}`, flog));
			if (eventSlave.voice !== 0) {
				choices2.push(new App.Events.Result(`让${him}闭嘴`, mute, `此选项将花费 ${cashFormat(V.surgeryCost)}`));
			}
			choices2.push(new App.Events.Result(`阉割${him}`, castrate, `此选项将花费 ${cashFormat(V.surgeryCost)}`));
			if (eventSlave.vagina === -1) {
				choices2.push(new App.Events.Result(`手术改变${his}的性别`, genderbender, `此选项将花费 ${cashFormat(V.surgeryCost * 2)}`));
			} else {
				choices2.push(new App.Events.Result(`移除 ${his} 的男性生殖器`, remove, `此选项将花费 ${cashFormat(V.surgeryCost * 2)}`));
			}
			choices2.push(new App.Events.Result(`让 ${him} 永远无法再享受满意的性生活`, deny, `此选项将花费 ${cashFormat(V.surgeryCost * 4)}`));
			App.Events.addResponses(node, choices2);
		}

		function fight(){
			const frag = document.createDocumentFragment();
			r = [];
			if (overpowerCheck(eventSlave, V.PC) >= random(1, 100)) {
				r.push(`你很了解自己的身体，至少足以让 ${him} 尽可能难以利用你。如果 ${he} 稍微松开 ${his} 的抓握，你就能迅速甩开 ${him}，但 ${he} 把你困住的姿势没留下多少反击的余地。当你开始疲惫时，${he} 把你推到墙上，开始摩擦 ${his}`);
				if (eventSlave.dick === 1) {
					r.push(`pathetic`);
				} else if (eventSlave.dick === 2) {
					r.push(`little`);
				} else if (eventSlave.dick === 3) { // empty
				} else if (eventSlave.dick === 4) {
					r.push(`big`);
				} else if (eventSlave.dick === 5) {
					r.push(`impressive`);
				} else if (eventSlave.dick === 6) {
					r.push(`huge`);
				} else if (eventSlave.dick === 7) {
					r.push(`gigantic`);
				} else if (eventSlave.dick === 8) {
					r.push(`titanic`);
				} else if (eventSlave.dick === 9) {
					r.push(`absurd`);
				} else if (eventSlave.dick === 10) {
					r.push(`inhuman`);
				} else {
					r.push(`hypertrophied`);
				}
				r.push(`阴茎在你下半身上，盲目地在你的腹部周围顶撞，然后把 ${himself} 塞进你的两腿之间。以你现在的姿势，你很难对抗 ${him}，但你也不打算让 ${him} 支配你。你继续试图甩开 ${him}，同时确保你的动作尽可能激烈，试图用疼痛或快感分散 ${him} 的注意力。你感觉到 ${his} 的抓握松开了，因为 ${his} 的身体在高潮将至前绷紧，于是你用力撞向 ${him}，把 ${him} 撞得失去平衡倒在地上。当你把 ${him} 扭住并锁喉时，${He} 将 ${his} 的精液洒在 ${himself} 和你身上。既然你已经制服了 ${him}，是时候让 ${he} 学学 ${his} 的本分了。`);
			} else {
				r.push(`你很清楚自己的身体，但 ${eventSlave.slaveName} 比你想象的要强壮得多。尽管你奋力挣扎，${His} 的钳制却几乎没有松动的迹象，而 ${he} 把你制在一个几乎无法还击的姿势里。你很快就体力不支，${he} 把你推到墙上，撕掉你的衣服，开始揉搓 ${his}`);
				if (eventSlave.dick === 1) {
					r.push(`pathetic`);
				} else if (eventSlave.dick === 2) {
					r.push(`little`);
				} else if (eventSlave.dick === 3) { // empty
				} else if (eventSlave.dick === 4) {
					r.push(`big`);
				} else if (eventSlave.dick === 5) {
					r.push(`impressive`);
				} else if (eventSlave.dick === 6) {
					r.push(`huge`);
				} else if (eventSlave.dick === 7) {
					r.push(`gigantic`);
				} else if (eventSlave.dick === 8) {
					r.push(`titanic`);
				} else if (eventSlave.dick === 9) {
					r.push(`absurd`);
				} else if (eventSlave.dick === 10) {
					r.push(`inhuman`);
				} else {
					r.push(`hypertrophied`);
				}
				r.push(`在你的下半身抽插，盲目地在你腹部周围摩擦，突然间，${himself}插进了你的阴道。`);
				if (V.PC.vagina === 0) {
					r.push(`当${he} <span class="virginity loss">夺走你的童贞时，疼痛短暂地淹没了你的脑海。</span>${eventSlave.slaveName}的脸上闪过一丝惊讶，随后又恢复了坚定。`);
					V.PC.vagina = 1;
				}
				App.Events.addParagraph(frag, r);
				r = [];
				r.push(`在这个姿势下，你更难对抗 ${him}，尤其是你激烈的动作似乎给 ${his} 的阴茎带来了快感。你只在 ${he} 达到高潮时才找到脱身的机会，${his} 的精液深深射入你体内。当 ${he} 射精时，你用力推向 ${him}，把 ${him} 撞得失去平衡摔倒在地。纯属运气，${his} 的头撞上了你挣扎时被扔到房间另一头的一个大镇纸，把 ${him} 砸晕了足够久，让你得以挣脱并把 ${him} 捆起来。既然你已经制服了 ${him}，是时候让 ${he} 学学 ${his} 的本分了。`);
				seX(eventSlave, "penetrative", V.PC, "vaginal");
				if (tryKnockMeUp(V.PC, 50, 0, eventSlave)) {
					r.push(`<span class="pregnant">你怀孕了。</span>`);
				}
				V.rapedThisWeek = (V.rapedThisWeek || 0) + 1;
			}
			App.Events.addParagraph(frag, r);
			App.Events.addResponses(frag, choices2);
			return frag;
		}

		function talk() {
			const frag = document.createDocumentFragment();
			let r = [];
			r.push(`你开始试着劝${him}冷静下来，希望说服${him}：只要${he}停止这种愚蠢的行为，你可能会重新考虑对${him}的惩罚。`);
			if (V.PC.vagina === 0) {
				r.push(`你不会屈尊为自己的童贞求饶，但你确实提醒${him}，从你这里夺走如此宝贵的东西绝不会不受惩罚。`);
			}
			r.push(`${He} 似乎不太热衷于`);
			if (canHear(eventSlave)) {
				r.push(`正在聆听`);
			} else {
				r.push(`acknowledging`);
			}
			r.push(`你，反而把你推到墙上并撕掉你的衣服。${he}无视你的话，强迫${his}`);
			if (eventSlave.dick === 1) {
				r.push(`pathetic`);
			} else if (eventSlave.dick === 2) {
				r.push(`little`);
			} else if (eventSlave.dick === 3) { // empty
			} else if (eventSlave.dick === 4) {
				r.push(`big`);
			} else if (eventSlave.dick === 5) {
				r.push(`impressive`);
			} else if (eventSlave.dick === 6) {
				r.push(`huge`);
			} else if (eventSlave.dick === 7) {
				r.push(`gigantic`);
			} else if (eventSlave.dick === 8) {
				r.push(`titanic`);
			} else if (eventSlave.dick === 9) {
				r.push(`absurd`);
			} else if (eventSlave.dick === 10) {
				r.push(`inhuman`);
			} else {
				r.push(`hypertrophied`);
			}
			r.push(`毫不迟疑地将肉棒插入。`);
			if (V.PC.vagina === 0) {
				r.push(`当 ${he} 粗暴地 <span class="virginity loss">夺走你的童贞时，疼痛短暂地淹没了你的脑海。</span> 提醒 ${him} 你的屄还未经人事，似乎只是给 ${his} 增添了动力。`);
				V.PC.vagina = 1;
			} else {
				r.push(`你确保尽可能用力地夹紧，让这种体验对${him}来说并不那么愉快，但${he}仍恍惚地继续挺动。`);
			}
			if (canGetPregnant(V.PC)) {
				r.push(`你最后一次恳求${him}不要在里面射精；今天是个危险的日子。如果可能，这只会鼓励${him}更深入地挺进，然后在你的阴道内侧涂抹上${his}的精液。`);
				if (tryKnockMeUp(V.PC, 100, 0, eventSlave)) {
					r.push(`<span class="pregnant">你怀孕了。</span>`);
				}
			}
			r.push(`一泄完之后，${he} 把你推倒在地，瘫倒在你的办公椅上。就在 ${he} 放松 ${his} 警惕的那一刻，你抓起能找到的最重的东西砸向 ${his} 的头。既然你已经控制住了 ${him}，是时候让 ${he} 学学 ${his} 的本分了——当然是等 ${he} 醒来之后。那样更有趣。`);
			seX(eventSlave, "penetrative", V.PC, "vaginal");
			V.rapedThisWeek = (V.rapedThisWeek || 0) + 1;
			App.Events.addParagraph(frag, r);
			App.Events.addResponses(frag, choices2);
			return frag;
		}

		function fake() {
			const frag = document.createDocumentFragment();
			let r = [];
			r.push(`你开始脱下上衣，摆出一副勾引奴隶的姿态，双膝跪地，用楚楚可怜的眼神望着${him}。只要吸吮${him}的性器，多半就能让${him}放松${his}的警惕，从而占据上风。你拿起${his}`);
			if (eventSlave.dick === 1) {
				r.push(`pathetic`);
			} else if (eventSlave.dick === 2) {
				r.push(`little`);
			} else if (eventSlave.dick === 3) { // empty
			} else if (eventSlave.dick === 4) {
				r.push(`big`);
			} else if (eventSlave.dick === 5) {
				r.push(`impressive`);
			} else if (eventSlave.dick === 6) {
				r.push(`huge`);
			} else if (eventSlave.dick === 7) {
				r.push(`gigantic`);
			} else if (eventSlave.dick === 8) {
				r.push(`titanic`);
			} else if (eventSlave.dick === 9) {
				r.push(`absurd`);
			} else if (eventSlave.dick === 10) {
				r.push(`inhuman`);
			} else {
				r.push(`hypertrophied`);
			}
			r.push(`阴茎插入你的`);
			if (["escort", "prostitute", "儿童妓女", "servant"].includes(V.PC.career)) {
				r.push(`expert`);
			}
			r.push(`mouth. 你认真地吸吮，直到你感觉到 ${him} 开始紧张起来；这是你的机会。你紧紧咬住 ${his} 的阴茎，同时猛击 ${him} 的睾丸。${He} 痛得嚎叫，直到你用头撞击 ${him} 击中腹部，让你喘不过气来 ${him}。你迅速将 ${him} 拉入一个手臂锁中，并迫使 ${him} 趴在你的桌子上。现在你已经将 ${him} 控制住，是时候让 ${he} 学习 ${his} 的位置 —— 不过是在你尝过那骚货的滋味之后。`);
			App.Events.addParagraph(frag, r);
			App.Events.addResponses(frag, choices2);
			return frag;
		}

		function lock() {
			eventSlave.trust += 10;
			eventSlave.chastityPenis = 1;
			getSlaves().forEach(function(s) { if (s.devotion < -50) { s.trust += 5; } });
			return `你干脆把贞操笼锁在 ${his} 软绵绵的阴茎上；${he} 会暂时停止与女孩发生关系。当 ${he} 苏醒并发现 ${himself} 被锁在贞操笼里时，${he} 立刻开始摆弄它，试图把它取下来。${He} 觉得这种惩罚很可笑，只是 <span class="defiant inc"> 越发顽固不化。</span> 你的奴隶中传开了消息，试图强奸的唯一坏处 ${getWrittenTitle(eventSlave)} 是被锁进贞操笼，<span class="defiant inc"> 传播着反抗 </span> 通过你的叛逆奴隶。`;
		}

		function flog() {
			eventSlave.trust -= 15;
			healthDamage(eventSlave, 15);
			getSlaves().forEach(function(s) { if (s.devotion < -50) { s.trust -= 5; } });
			return `你将${his}赤裸的身体绑在墙上，准备好好教训一番。违抗主人固然不好，违抗你则更糟。你狠狠地抽打${him}，特别关照${his}的胯下，同时确保${he}接下来几天都会疼痛难忍。这样的毒打让${him}<span class="health dec">痛苦不堪</span>，也给${him}以及你所有叛逆的奴隶立下了明白的榜样：<span class="trust dec">你可不是好惹的。</span>`;
		}

		function mute() {
			eventSlave.trust += 5;
			eventSlave.devotion -= 15;
			eventSlave.voice = 0;
			getSlaves().forEach(function(s) { if (s.devotion < -50) { s.trust += 10; } });
			cashX(forceNeg(V.surgeryCost), "slaveSurgery", eventSlave);
			return `当你拖着 ${his} 瘫软的身体送往远处的手术室时，你注意到 ${he} 理解了 ${he} 所做的事，并恳求你重新考虑你的决定；但你心意已决。${He} 尝试强奸你，${he} 必须被噤声。尽管 ${he} 被束缚着，${he} 能做的只是哭泣和恳求。当 ${he} 从手术中醒来时，${he} 意识到你所做的只是阻止 ${him} 谈话；<span class="defiant inc"> 什么能阻止 ${him} ……再次对你下手？</span> 你其他叛逆的奴隶认为这是一次小损失，却可能换来巨大的收益，而且，如果说有什么影响的话，<span class="defiant inc"> 变得更加顽固不化。</span>`;
		}

		function castrate() {
			eventSlave.trust -= 20;
			eventSlave.devotion -= 10;
			eventSlave.balls = 0;
			eventSlave.scrotum = 0;
			getSlaves().forEach(function(s) { if (s.devotion < -50) { s.trust -= 10; } });
			cashX(forceNeg(V.surgeryCost), "slaveSurgery", eventSlave);
			surgeryDamage(eventSlave, 10);
			return `当你把${his}瘫软的身体送往远处的手术室时，你注意到${he}明白${he}所做的事情，并恳求你重新考虑你的决定；但你的心意已决。${He}竟有胆量试图强奸你，而现在${he}不会了。尽管${he}被束缚着，${he}能做的只是哭泣和恳求。一旦${he}从手术中恢复过来，${he}将面对${his}全新的生活；<span class="devotion dec">${he}将永远无法再硬起来</span>，而${he}的<span class="trust dec">唯一要为此负责的人</span>就是${his} <span class="health dec">所承受的痛苦.</span>其他每一个叛逆的奴隶都<span class="trust dec">因这个例子而感到羞愧.</span>`;
		}

		function genderbender() {
			eventSlave.trust -= 30;
			eventSlave.devotion -= 25;
			eventSlave.dick = 0;
			eventSlave.balls = 0;
			eventSlave.scrotum = 0;
			eventSlave.prostate = 0;
			eventSlave.dickAccessory = "none";
			eventSlave.vagina = 1;
			eventSlave.chastityPenis = 0;
			getSlaves().forEach(function(s) { if (s.devotion < -50) { s.trust -= 15; } });
			cashX(forceNeg(V.surgeryCost*2), "slaveSurgery", eventSlave);
			surgeryDamage(eventSlave, 20);

			let r = [];
			r.push(`你问 ${him} if ${he} 享受上一次 ${he} 使用 ${his} 阴茎 的感觉，以及是否值得冒犯你，因为这不会再发生了。尽管 ${he} 被束缚着，${he} 能做的最多只是哭泣和恳求。一旦 ${he} 手术之后恢复意识，${he} 就要面对 ${his} 新的身体；<span class="devotion dec">${he} 现在是个 Shemale</span>，而 ${he} 是 <span class="trust dec">唯一要为 ${his} <span class="health dec"> 痛苦负责的人</span>。</span> 你没有浪费时间，直接把 ${him} 顶到墙上，强迫你的 ${dick} 进入 ${his} 处女阴。你一直使用 ${him} 直到自己满意，然后把 ${him} 扔到地上，让他思考 ${his} 新的生活。每一个其他叛逆的奴隶都 <span class="trust dec"> 被这个例子吓坏了。</span>`);
			r.push(VCheck.Vaginal(eventSlave, 1));
			return r;
		}

		function remove() {
			eventSlave.trust -= 30;
			eventSlave.devotion -= 25;
			eventSlave.dick = 0;
			eventSlave.foreskin = 0;
			eventSlave.balls = 0;
			eventSlave.scrotum = 0;
			eventSlave.dickAccessory = "none";
			eventSlave.chastityPenis = 0;
			getSlaves().forEach(function(s) { if (s.devotion < -50) { s.trust -= 15; } });
			cashX(forceNeg(V.surgeryCost*2), "slaveSurgery", eventSlave);
			surgeryDamage(eventSlave, 20);
			return `你问 ${him} if ${he} enjoyed the last time ${he} used ${his} dick and if it was worth crossing you, because it will not happen again. Restrained as ${he} is, the most ${he} can do is cry and beg. Once ${he} comes to after the surgery, ${he} faces ${his} new body; <span class="devotion dec">${he}'s now a surgical null</span> and ${he}'s <span class="trust dec">the only one to blame</span> for ${his} <span class="health dec">suffering.</span> 其他每一个叛逆的奴隶都 <span class="trust dec">horrified by the example.</span>`;
		}

		function deny() {
			eventSlave.trust -= 50;
			eventSlave.devotion -= 30;
			eventSlave.dick = 0;
			eventSlave.prostate = 0;
			eventSlave.dickAccessory = "none";
			eventSlave.chastityPenis = 0;
			eventSlave.vagina = 0;
			eventSlave.ovaries = 0;
			eventSlave.clit = 0;
			eventSlave.labia = 0;
			eventSlave.vaginalAccessory = "none";
			eventSlave.vaginalAttachment = "none";
			eventSlave.chastityVagina = 0;
			getSlaves().forEach(function(s) { if (s.devotion < -50) { s.trust -= 15; } });
			cashX(forceNeg(V.surgeryCost*4), "slaveSurgery", eventSlave);
			surgeryDamage(eventSlave, 20);

			let r = [];
			r.push(`你问 ${him} if ${he} 享受 ${his} 上次的高潮，因为 ${he} 不会再有更多了。尽管 ${he} 被束缚着，${he} 能做的最多只是哭泣和恳求。一旦 ${he} 手术之后恢复意识，${he} 就要面对 ${his} 新的身体；<span class="devotion dec">${he} 现在是个手术废料，</span> 尽管 ${he} 保留了 ${his} 睾丸，而 ${he} 是 <span class="trust dec">唯一要为 ${his} <span class="health dec"> 痛苦负责的人</span>。</span> 你没有浪费时间，直接把 ${him} 顶到墙上，强迫你的 ${dick} 进入 ${his} 肛门。随着 ${his} 兴奋感的增长，${he} 意识到你不仅取走了 ${his} 的阴茎，还取走了 ${his} 的前列腺。${He} 很快发现 ${himself} 对释放极度渴望，却没有任何办法。你看着 ${him} 在性挫败中扭动。这将是 ${his} 新的生活。每一个其他叛逆的奴隶都 <span class="trust dec"> 被这个例子吓坏了。</span>`);
			r.push(VCheck.Anal(eventSlave, 1));
			return r;
		}
	}
};
