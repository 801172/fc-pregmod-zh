App.Events.PBombing = class PBombing extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => getTraitor().actor === 0
		];
	}

	execute(node) {
		let r = [];
		let gameover = false;
		const {
			His, He,
			his, he, him
		} = getPronouns(S.Bodyguard ? S.Bodyguard : {pronoun: App.Data.Pronouns.Kind.neutral});

		V.nextButton = "Continue";

		if (S.Bodyguard) {
			App.Events.drawEventArt(node, S.Bodyguard);
		}
		V.fcnn.push("……关于安检技术进步的新报告，旨在嗅探出小型爆炸物，比如……");

		r.push(`某天，你沿着主步道漫步，进行惯常的巡视与公开露面。这些散步有三重用处：让你掌握领地的脉搏、发现任何问题，并向民众展示自己。`);
		if (S.Bodyguard) {
			r.push(`${S.Bodyguard.slaveName}当然正与你同行；${his}的存在集保护、威慑和炫耀于一身。`);
		}

		r.push(`${capFirstChar(V.assistant.name)} 突然传达了一个无声警报，标出了一个二十`);
		if (V.showInches === 2) {
			r.push(`yards`);
		} else {
			r.push(`meters`);
		}
		r.push(`前方。一个戴着兜帽的人，举动异常，似乎在刻意隐藏什么。你从兜帽下瞥见一双冰冷的眼睛正死死地盯着你，那目光中透出一种令人不寒而栗的决绝。那人显然已经下定决心，无论如何都不会再靠近你半步。就在自杀式炸弹袭击者引爆自己前的瞬间，你的助手的扫描设备捕捉到了那枚植入体内的炸弹，它的存在仿佛在无声地宣告着即将到来的毁灭。`);

		r.push(`植入物很小，而且引爆得太早，除了造成眩晕之外起不了什么作用。`);
		if (S.Bodyguard) {
			r.push(`由于${he}在你身后，${S.Bodyguard.slaveName}的状态比你好得多，${his}耳朵清明，${his}感官敏锐。`);
		}
		r.push(`另外三名袭击者从混乱中等待的地方朝你跑来，挥舞着显然没有触发安全扫描仪的临时武器。`);

		App.Events.addParagraph(node, r);
		r = [];

		if (S.Bodyguard) {
			if (getLimbCount(S.Bodyguard, 105) === 4) {
				r.push(`${S.Bodyguard.slaveName}瞥了你一眼，确认${his}校长还活着，${his}的P-Limbs已经进入战斗模式。${He}变得越来越非人，`);
				if ((S.Bodyguard.muscles + S.Bodyguard.height - 100) / 25 > 5) {
					r.push(`${his}的小腿展开，露出稳定器；稳定器向下滑出，扩大${his}与地面的接触面积。${his}手臂中的瞄准程序让${him}能从腰际发射${his}轻机枪，而${he}则对每个目标精准地打出点射。`);
				} else if ((S.Bodyguard.muscles + S.Bodyguard.height - 100) / 25 > 4) {
					r.push(`持着 ${his} 战斗步枪的手臂伸出，锁定到其前握把和枪托上。将其完全固定到 ${him} 上后，${he} 依次将那条手臂举向每个攻击者。`);
				} else if ((S.Bodyguard.muscles + S.Bodyguard.height - 100) / 25 > 3) {
					r.push(`前臂上伸出的稳定器握着${his}的冲锋枪。${He}单手开火，当${he}从一个目标快速转向另一个目标时，武器几乎纹丝不动。`);
				} else {
					r.push(`${his}的手完全包住${his}的冲锋手枪，同时${he}将它抬起对准第一个目标。当第一个弹匣打空时，${his}的前臂展开，露出另一个。`);
				}
				r.push(`然而，你保镖的强化并非完全秘密，而且袭击者众多，目的是压倒${him}。${He}丢下${his}武器，弹药已耗尽，这引得剩余袭击者中一人发出胜利的尖叫。${he}毫不气馁，将${his}惯用手向下挥至同侧${his}大腿。它展开并将一把手枪放入${his}手中，${he}举起手枪，用它结束了交火。`);
				App.Events.addParagraph(node, r);
				r = [];
				r.push(`从${his}另一条大腿上的弹药舱给${his}手枪重新装弹后，${he}机械地迈步从一具躯体走向另一具躯体，其中几具仍在动弹。每经过一具，${he}都以一种令人作呕的仔细，将${his}手掌贴在其后脑根部，然后伸出${his}前臂中的刀刃刺穿它。完成后，${he}扫视是否还有威胁。没有威胁，而且由于${his}骇人的表现，<span class="prosperity inc">人们对${V.arcologies[0].name}</span>的安全信心有所增强，<span class="reputation inc">公众也为你训练${him}的技巧报以掌声。</span>有一些<span class="red">轻微损伤</span>需要修复，但没有永久伤害。`);
				cashX(-1000, "event", S.Bodyguard);
				repX(2500, "event", S.Bodyguard);
				V.arcologies[0].prosperity += 1;
			} else if (S.Bodyguard.skill.combat > 30) {
				r.push(`${S.Bodyguard.slaveName}瞥了你一眼，确认${his}校长此刻还活着，已经`);
				if ((S.Bodyguard.muscles + S.Bodyguard.height - 100) / 25 > 5) {
					r.push(`让${his}轻机枪开火。由于距离太近，${he}甚至懒得把武器抵肩，只是利用${his}武器的火力朝每个袭击者倾泻子弹。`);
				} else if ((S.Bodyguard.muscles + S.Bodyguard.height - 100) / 25 > 4) {
					r.push(`举起${his}的战斗步枪。${He}将枪口从一个目标转向另一个目标，每个目标只射一发，充分发挥了武器惊人的停止作用。`);
				} else if ((S.Bodyguard.muscles + S.Bodyguard.height - 100) / 25 > 3) {
					r.push(`举起${his}冲锋枪。${He}将这把紧凑的武器抱在`);
					if (hasBothArms(S.Bodyguard)) {
						r.push(`双手`);
					} else {
						r.push(`${his} hand`);
					}
					r.push(`并在目标之间来回转动，向每个目标射出一串长点射，充分利用了这把武器巨大的弹药容量。`);
				} else {
					r.push(`拔出 ${his} 冲锋手枪。${He} 将这把小巧的武器抱在怀中`);
					if (hasBothArms(S.Bodyguard)) {
						r.push(`双手`);
					} else {
						r.push(`${his} hand`);
					}
					r.push(`并从一个目标转向另一个目标，以有节制的短点射将子弹打在各自的质量中心。`);
				}
				r.push(`他们中没有人的成绩能接近前五`);
				if (V.showInches === 2) {
					r.push(`yards.`);
				} else {
					r.push(`meters.`);
				}
				r.push(`${S.Bodyguard.slaveName}冷静地朝每具尸体的头部各补了一枪，重新装弹，然后占据了一个能让${he}监视进一步威胁的位置。没有其他威胁，而且由于${his}的出色表现，<span class="prosperity inc">对${V.arcologies[0].name}</span>的安全信心有所增强，<span class="reputation inc">公众也对你训练${him}的技巧报以掌声。</span>有一些<span class="red">轻微损坏</span>需要修复，但没有持久伤害。`);
				cashX(-1000, "event", S.Bodyguard);
				repX(2500, "event", S.Bodyguard);
				V.arcologies[0].prosperity += 1;
			} else if (S.Bodyguard.muscles > 5) {
				r.push(`${S.Bodyguard.slaveName} 匆忙地`);
				if ((S.Bodyguard.muscles + S.Bodyguard.height - 100) / 25 > 5) {
					r.push(`让${his}的轻机枪开火了。该武器的高射速撕裂了第一个敌人，却迅速让${his}的瞄准偏离目标。`);
				} else if ((S.Bodyguard.muscles + S.Bodyguard.height - 100) / 25 > 4) {
					r.push(`举起${his}的战斗步枪。${He}用${his}第一发子弹击中了最近的袭击者，随后再次开火，但武器强大的后坐力让子弹越过了${his}的目标。`);
				} else if ((S.Bodyguard.muscles + S.Bodyguard.height - 100) / 25 > 3) {
					r.push(`端起${his}的冲锋枪。${He}把它对准最近的袭击者并扣动扳机；武器的高射速撕穿敌人，却迅速把${his}的准星带偏。`);
				} else {
					r.push(`拔出 ${his} 冲锋手枪。${He} 单手将它指向最近的袭击者并扣动扳机；武器的高射速撕裂了敌人，但也迅速使 ${his} 的瞄准偏离目标。`);
				}
				r.push(`等${he}把枪口重新压低时，其他人已经扑向${him}了。幸好，${he}足以应对挑战，挥起${his}剑展开血腥的厮杀。${He}身强力壮但技艺不精，因此结果只是简单而难看的屠夫活计。这一幕<span class="prosperity inc">增强了对${V.arcologies[0].name}安全的信心。</span> 有一些<span class="red">轻微财产损失</span>需要修复，但没有持久伤害。`);
				cashX(-1000, "event", S.Bodyguard);
				V.arcologies[0].prosperity += 1;
			} else {
				r.push(`${S.Bodyguard.slaveName} 匆忙地`);
				if ((S.Bodyguard.muscles + S.Bodyguard.height - 100) / 25 > 5) {
					r.push(`让${his}的轻机枪开火了。该武器的高射速撕裂了第一个敌人，却迅速让${his}的瞄准偏离目标。`);
				} else if ((S.Bodyguard.muscles + S.Bodyguard.height - 100) / 25 > 4) {
					r.push(`举起${his}的战斗步枪。${He}用${his}第一发子弹击中了最近的袭击者，随后再次开火，但武器强大的后坐力让子弹越过了${his}的目标。`);
				} else if ((S.Bodyguard.muscles + S.Bodyguard.height - 100) / 25 > 3) {
					r.push(`端起${his}的冲锋枪。${He}把它对准最近的袭击者并扣动扳机；武器的高射速撕穿敌人，却迅速把${his}的准星带偏。`);
				} else {
					r.push(`拔出 ${his} 冲锋手枪。${He} 单手将它指向最近的袭击者并扣动扳机；武器的高射速撕裂了敌人，但也迅速使 ${his} 的瞄准偏离目标。`);
				}
				r.push(`等 ${he} 把枪口放低时，其他人已经扑向 ${him} 了。${His} 的剑很锋利，但 ${his} 袭击者的武器也同样锋利，而且双方都不精于武艺。就像未着甲的新手之间持刃相斗时常发生的那样，所有人都死了，而且快得让你来不及干预。${S.Bodyguard.slaveName} 因 ${his} 腹部多处深伤而痛苦喘息着断了气，但在 ${he} 断气时还是设法与你对上了目光。有一些 <span class="red"> 轻微财产损失</span> 需要修复，但没有永久性伤害。`);
				cashX(-1000, "event", S.Bodyguard);
				healthDamage(S.Bodyguard, 1000);
				removeSlave(S.Bodyguard, {dead: true});
			}
		} else if (V.personalArms > 0) {
			r.push(`你早就为这种紧急状况做好了准备。你那体面的衣着下隐藏着一把小巧却威力惊人的手枪。随着耳朵和头脑逐渐从爆炸的余波中恢复，这个事实也慢慢浮现在你的脑海中。它很重要，但你一时之间却想不起到底重要在哪里。最终你回忆起来了，迷迷糊糊地拔出手枪，对准目标。它的火箭推进子弹一接触目标便剧烈爆炸，无论你枪法如何，都能造成致命伤害，弥补你因脑震荡而模糊的视线。你活着，而且没有受到永久性的伤害，但你的袭击者就没这么幸运了——你的武器将他们彻底摧毁，俱乐部的这一区域已被他们的鲜血染成了猩红色。有一些 <span class="red">轻微的财产损失</span>需要修复，但所幸没有造成永久性的伤害。`);
			cashX(-1000, "event");
		} else if (V.mercenaries > 0) {
			r.push(`当你回过神来时，意识逐渐恢复，却只觉一个庞然大物正以惊人的速度俯冲至你上方，压得你几乎喘不过气来。它手中握着一个笨重的物件，喷出三道炽热的火舌，直逼你的脸庞，伴随着三声低沉而暴烈的犬吠，穿透你耳中的嗡鸣，震得你耳膜生疼。你强撑着让自己冷静下来，勉强听清那名雇佣兵的话——他粗暴地将霰弹枪甩到肩上，随后单膝跪地，俯身检查你的身体。他粗糙、布满老茧的手指在你身上游走，粗暴地按压、捏扯，没有放过你身上任何一处，却最终并未发现任何外伤。他冷酷地说道：“你没事，${properTitle()}。起来，给老子动起来。别在这儿装死，咱们去检查一下。”你身上有一些<span class="red">轻微的财产损失</span>需要修复，但除此之外，没有其他永久性的伤害。`);
			cashX(-1000, "event");
		} else if (V.arcologyUpgrade.drones === 1) {
			r.push(`两架安保无人机在最后一秒赶到现场。它们用泰瑟弹将袭击者击倒在地，那些恶魔般的小弹药尖锐的弹头刺入肌肉，深深扎进血肉之中，随即释放出高压电流，让袭击者全身抽搐、痛苦不堪。有一些<span class="red">轻微财产损失</span>需要修复，但没有造成持久伤害。`);
			cashX(-1000, "event");
		} else {
			r.push(`没有保镖、像样的安保系统或任何其他个人防卫手段，你最终死于一根用维修工具改造成的棍棒之下，死得毫无尊严。`);
			gameover = true;
		}
		App.Events.addParagraph(node, r);
		if (gameover) {
			App.Events.LocalGameOver(node);
		} else {
			App.Events.addParagraph(node, [`几小时后，你收到自由之女的另一条消息。这条比第一条还要简短。上面写着：“下次，'${properMaster()}'。”`]);
		}
	}
};
