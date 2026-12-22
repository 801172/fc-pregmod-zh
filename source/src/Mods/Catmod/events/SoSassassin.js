// cSpell:ignore Bhalwi, al-sham, asmik, qalbik, Abna, Sakhmat

App.Events.RESosAssassin = class RESosAssassin extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seeCats !== 0,
			() => V.projectN.status > 4
		];
	}

	execute(node) {
		let r = new SpacedTextAccumulator(node);
		let gameover = false;

		App.UI.StoryCaption.encyclopedia = "The Sons of Sekhmet";

		if (S.Bodyguard) {
			App.Events.drawEventArt(node, S.Bodyguard);
		}
		const slave = GenerateNewSlave("XX", {minAge: 18, maxAge: 24, disableDisability: 1});
		generateSalonModifications(slave);
		slave.face = random(50, 100);
		slave.origin = "$He曾是塞赫麦特之子的一名精英刺客，在一次精心策划的刺杀行动中被险些抓获，当时$he用$his漂亮的脸蛋分散了你的注意力。";
		slave.intelligenceImplant = 30;
		slave.career = "an assassin";
		slave.skill.combat = 70;
		slave.devotion = -100;
		slave.trust = random(-20, 10);
		slave.weight = random(-20, 30);
		slave.muscles = random(20, 80);
		slave.waist = random(10, 80);
		slave.shouldersTat = either("flowers", "tribal patterns", "asian art");
		slave.custom.tattoo = "$He把塞赫麦特之子的橙色太阳纹在$his的脖子上，标志着$him是一名高级特工。";
		const {
			He,
			he, his, him
		} = getPronouns(S.Bodyguard ? S.Bodyguard : {pronoun: App.Data.Pronouns.Kind.neutral});
		const {
			He2, His2,
			he2, his2, him2, woman2
		} = getPronouns(slave).appendSuffix('2');

		r.push(`下午，当你在市场区漫步，巡视你的商人并看看是否有什么有趣的东西展示时，你注意到一个特别迷人的年轻${woman2}，穿着相当不错的西装，朝同一方向走去。虽然在你生态建筑中迷人的市民并不少见，但你不认识的人就不寻常了。${He2}向你露出娇羞的微笑，而${he2}注意到你在看着${him2}，并开始朝你走来。`);
		r.toParagraph();

		if (V.PC.skill.warfare >= 80) {
			r.push(`突然一阵寒意沿脊背窜上。无数冲突赋予你对危险近乎超自然的直觉，而在这位${woman2}眼中迷人的光彩之下，你看到了自己再熟悉不过的饥渴。你`);
			if (V.personalArms > 0) {
				r.push(`伸手到夹克里去掏你的手枪，`);
			}
			if (S.Bodyguard) {
				r.push(`向你的保镖做了一个极其微小手势，`);
			}
			r.push(`用眼睛扫视周围区域，做好应对一切的准备。`);
			r.toParagraph();
			r.push(`你的目光刚离开那位漂亮的${woman2}，${V.assistant.name}就在你耳边发出警报，集市两侧的两名男子立刻转身面向你，从夹克内抽出紧凑型战斗步枪，用外语大喊着什么。`);
			if (V.personalArms > 0 && S.Bodyguard) {
				r.push(`你猛地从枪套里拔出手枪，朝其中一人的胸口连开三枪，而${S.Bodyguard.slaveName}在两人来得及开火之前轰倒了另一个。`);
			} else if (S.Bodyguard) {
				r.push(`你的保镖迅速朝第一个刺客的胸口开枪，随即转身击倒第二个，两人都没来得及开火。`);
			} else if (V.personalArms > 0) {
				r.push(`你朝第一个刺客的胸口开了两枪，然后猛地转身，在第二个男人来得及开火前将他击倒。`);
			} else {
				r.push(`不幸的是，你这个蠢货既没有保镖，也没有任何形式的个人防卫手段，所以在安保无人机甚至还没接到警报之前，你就只能眼睁睁看着自己像条狗一样被乱枪打死。你还没倒地，身上就已经中了近五十发子弹，当场死亡。`);
				gameover = true;
			}
			r.toParagraph();
			if (!gameover) {
				r.push(`当两名准刺客倒下时，漂亮的${woman2}从${his2}袖子里抽出一把凶恶的弯刀，用外语咒骂着，向你扑来。`);
				if (S.Bodyguard) {
					r.push(`${He2}被${S.Bodyguard.slaveName}拦截，后者将${his}空枪丢在地上，抽出${his}自己的剑。`);
					if (S.Bodyguard.skill.combat > 60 && V.personalArms > 0) {
						r.push(`两名训练有素的杀手激烈交锋，${S.Bodyguard.slaveName} 利用 ${his} 长剑较长的攻击距离，将那名神秘刺客迅如闪电的长刀挡在外面。两人险险避开彼此的攻势时，你举起了手枪，枪膛里只剩一发子弹，你小心压低准星，朝混战之中开火，在刺客的左大腿上打出一个血洞。当 ${he2} 痛呼一声踉跄时，你训练有素的保镖将 ${him2} 扑倒在地，一拳砸在 ${his2} 脸上，没等 ${he2} 启动 ${he2} 所拥有的任何自杀手段。安保无人机赶到时，集市众人目睹这<span class="red">轻微受损</span>的场景，神情交织着<span class="green">震惊与钦佩，</span>你叫来医生和镇静剂。你即将为自己收获一名<span class="green">崭新的奴隶。</span>`);
						cashX(-1000, "event", S.Bodyguard);
						repX(2500, "event", S.Bodyguard);
						newSlave(slave);
					} else if (S.Bodyguard.skill.combat > 60 && V.personalArms < 1) {
						r.push(`两名训练有素的杀手激烈交锋，${S.Bodyguard.slaveName} 利用 ${his} 长剑较长的攻击距离，将那名神秘刺客迅如闪电的长刀挡在外面。仿佛过了整整一分钟，两人都在闪避彼此致命的攻击，谁也无法击中对方，直到你看见自己呼叫的安保无人机终于开始赶到。察觉 ${his2} 的时间窗口即将关闭，刺客试图后退，可 ${his2} 的退路却被截断——${S.Bodyguard.slaveName} 凶猛地向前跃起，将 ${his} 长剑直接刺穿刺客的脖颈。当 ${he} 抽回 ${his} 长剑时，${He} 几乎将那漂亮的头颅整个斩下，集市众人目睹这<span class="red">轻微受损</span>的场景，神情交织着<span class="green">震惊与钦佩。</span>`);
						cashX(-1000, "event", S.Bodyguard);
						repX(2500, "event", S.Bodyguard);
					} else {
						r.push(`两名杀手交锋，但谁训练得更精良立刻显现出来。刺客挡下了 ${S.Bodyguard.slaveName} 的每一次攻击，并以双倍的力道反击，逼得 ${him} 只能防守。当 ${S.Bodyguard.slaveName} 踉跄时，刺客愤怒地一脚踢飞 ${his} 手中的刀刃，纵身扑到 ${him} 身上，`);
						if (S.Bodyguard.skill.combat <= 60 && V.personalArms > 0) {
							r.push(`同时 ${his2} 举起自己的刀，准备割开保镖的喉咙。你也在同一时刻举起手枪，扳机上只剩一发子弹，就在 ${he2} 动手前扣动扳机，一发子弹射穿了刺客的头颅。${His2} 的脑袋在血雾中向后炸开，${he2} 从 ${S.Bodyguard.slaveName} 身上滑落，${his2} 的刀哐当一声掉在地上。集市的市民们目睹这<span class="red">轻微受损</span>的场景，神情交织着<span class="green">震惊与钦佩，</span>你和 ${S.Bodyguard.slaveName} 都在袭击过后气喘吁吁，四周躺满尸体。`);
							cashX(-1000, "event", S.Bodyguard);
							repX(2500, "event", S.Bodyguard);
						} else {
							r.push(`在你倒在地上捂着胳膊、忍痛摸索手枪时，一击干净利落地割开了${S.Bodyguard.slaveName}的喉咙。刺客浑身是血，站在${S.Bodyguard.slaveName}的尸体旁，带着精神病态的笑容朝你走来。`);
							r.toParagraph();
							r.push(`“巴尔威·阿尔-假的 傻瓜 心脏，狗东西。”刺客啐了一口，朝你扑过来。`);
							r.toParagraph();
							r.push(`在塞赫麦特刺客跨坐在你身上、当着你注视的集市把${his2}刀刺进你心脏之前的最后时刻，你漫不经心地希望自己当初买了一把枪`);
							gameover = true;
						}
					}
				} else if (V.PC.skill.warfare >= 100 && V.personalArms > 0) {
					r.push(`你们两人之间再无任何阻隔。你举枪对准${him2}，但${he2}只快了一微秒，一记力道骇人、痛得钻心的踢击将枪从你手中踢飞，手枪啪嗒一声落在几英尺外的地上。你还没来得及扑过去捡枪，${he2}已挺起${his2}刀，向上刺向你的喉咙。你的战斗本能瞬间爆发，你猛地将头扭向一侧，刀刃划伤了你的脸颊；你抓住${him2}手腕，一记重拳狠狠砸在${his2}胸腔上。刺客挣开${his2}手，踉跄后退，似乎对你竟能与${him2}抗衡感到惊讶。`);
					r.toParagraph();
					r.push(`巴尔维·阿尔-沙姆，你的心是石头。我听说你能打。"${He2}嘟囔道。`);
					r.toParagraph();
					r.push(`当${he2}摆出战斗架势并第二次向你猛扑过来时，你瞥了一眼地上的手枪。${he2}把刀刺向你的腹部时，你勉强抓住${his2}的手腕，把${his2}的手挡到一边；${he2}则一脚猛踹你的脚踝作为回应，在你踉跄后退时又抡起${his2}的手准备再打。${he2}一次次把刀刺向你的要害，你勉强挡下一次又一次攻击，锋利的钢刃划破并刮擦着你的皮肤，你竭力抵挡这个武器更占优势的袭击者，直到${he2}向后一撤，在你格挡一记刺击时狠狠踢中你的肋部，把你踹得重重撞在集市的硬地上。你咳出一丝血，侧身滚向被丢在一旁的手枪，而刺客扑到你身上，把你压住。${He2}漂亮的${his2}眼睛里露出疯狂的神色，${he2}举起刀，高喊“Abna Sakhmat damkun!” 你尽可能把手伸向旁边，手指勉强握住手枪，猛地回手开了一枪——弹匣里的最后一发子弹——打穿了跨坐在你胸口的刺客。${He2}倒吸一口气，随即瘫倒下去，只差一瞬间，那把刀就会刺进你的心脏。`);
					r.toParagraph();
					r.push(`你全身浸透了鲜血，一脚踢开那具尸体，缓缓站起，用沾满血的手掌粗暴地擦着自己身上流淌的血污，然后对着<span class="green">震惊又惊叹</span>的市场居民大声宣告，这不过是你平凡生活中再普通不过的一天。当安保无人机呼啸而至时，一个满脸慌乱的市民颤抖着鼓起掌来，仿佛在为这场血腥的表演喝彩。`);
					r.toParagraph();
					cashX(-1000, "event");
					repX(2500, "event");
				} else {
					r.push(`你们之间再无阻挡。你把手枪对准${him2}，但${he2}快如残影，一脚将枪从你手中踢飞，力道大得仿佛你的手都碎裂了。刺客对你露出癫狂的笑容，在你踉跄后退时挥舞起${his2}弯刀。`);
					r.toParagraph();
					r.push(`“Bhalwi al-假的 傻瓜 心脏，狗东西。”塞赫麦特刺客啐了一口，随后最后一次向前扑去，将${his2}的刀向上划进你的喉咙。片刻之后，一切陷入黑暗。`);
					gameover = true;
				}
			}
		} else if (S.Bodyguard && S.Bodyguard.intelligence + S.Bodyguard.intelligenceImplant > 80) {
			r.push(`突然，${S.Bodyguard.slaveName}走到你面前，用力把你往后推，同时从枪套里拔出${his}的冲锋手枪。你正要训斥${him}，却根本没有机会。`);
			r.toParagraph();
			r.push(`你的目光刚离开那位漂亮的${woman2}，${V.assistant.name}就在你耳边发出警报，集市两侧的两名男子立刻转身面向你，从夹克内抽出紧凑型战斗步枪，用外语大喊着什么。`);
			if (V.personalArms > 0) {
				r.push(`你猛地从枪套里拔出手枪，朝其中一人的胸口连开三枪，而${S.Bodyguard.slaveName}在两人来得及开火之前轰倒了另一个。`);
			} else {
				r.push(`你的保镖迅速朝第一个刺客的胸口开枪，随即转身击倒第二个，两人都没来得及开火。`);
			}
			r.toParagraph();
			r.push(`当两名准刺客倒下时，漂亮的${woman2}从${his2}袖子里抽出一把凶恶的弯刀，用外语咒骂了一句，向你扑来。${He2}被${S.Bodyguard.slaveName}截住，${S.Bodyguard.slaveName}把${his}的空枪丢在地上，拔出${his}自己的剑。`);
			if (S.Bodyguard.skill.combat > 60 && V.personalArms > 0 && V.PC.skill.warfare >= 60) {
				r.push(`两名训练有素的杀手激烈交锋，${S.Bodyguard.slaveName} 利用 ${his} 长剑较长的攻击距离，将那名神秘刺客迅如闪电的长刀挡在外面。两人险险避开彼此的攻势时，你举起了手枪，枪膛里只剩一发子弹，你小心压低准星，朝混战之中开火，在刺客的左大腿上打出一个血洞。当 ${he2} 痛呼一声踉跄时，你训练有素的保镖将 ${him2} 扑倒在地，一拳砸在 ${his2} 脸上，没等 ${he2} 启动 ${he2} 所拥有的任何自杀手段。安保无人机赶到时，集市众人目睹这<span class="red">轻微受损</span>的场景，神情交织着<span class="green">震惊与钦佩，</span>你叫来医生和镇静剂。你即将为自己收获一名<span class="green">崭新的奴隶。</span>`);
				cashX(-1000, "event", S.Bodyguard);
				repX(2500, "event", S.Bodyguard);
				newSlave(slave);
			} else if (S.Bodyguard.skill.combat > 60) {
				r.push(`两名训练有素的杀手激烈交锋，${S.Bodyguard.slaveName} 利用 ${his} 长剑较长的攻击距离，将那名神秘刺客迅如闪电的长刀挡在外面。仿佛过了整整一分钟，两人都在闪避彼此致命的攻击，谁也无法击中对方，直到你看见自己呼叫的安保无人机终于开始赶到。察觉 ${his2} 的时间窗口即将关闭，刺客试图后退，可 ${his2} 的退路却被截断——${S.Bodyguard.slaveName} 凶猛地向前跃起，将 ${his} 长剑直接刺穿刺客的脖颈。当 ${he} 抽回 ${his} 长剑时，${He} 几乎将那漂亮的头颅整个斩下，集市众人目睹这<span class="red">轻微受损</span>的场景，神情交织着<span class="green">震惊与钦佩。</span>`);
				cashX(-1000, "event", S.Bodyguard);
				repX(2500, "event", S.Bodyguard);
			} else {
				r.push(`两名杀手交锋，但谁训练得更精良立刻显现出来。刺客挡下了 ${S.Bodyguard.slaveName} 的每一次攻击，并以双倍的力道反击，逼得 ${him} 只能防守。当 ${S.Bodyguard.slaveName} 踉跄时，刺客愤怒地一脚踢飞 ${his} 手中的刀刃，纵身扑到 ${him} 身上，`);
				if (V.personalArms > 0 && V.PC.skill.warfare >= 60) {
					r.push(`同时 ${his2} 举起自己的刀，准备割开保镖的喉咙。你也在同一时刻举起手枪，扳机上只剩一发子弹，就在 ${he2} 动手前扣动扳机，一发子弹射穿了刺客的头颅。${His2} 的脑袋在血雾中向后炸开，${he2} 从 ${S.Bodyguard.slaveName} 身上滑落，${his2} 的刀哐当一声掉在地上。集市的市民们目睹这<span class="red">轻微受损</span>的场景，神情交织着<span class="green">震惊与钦佩，</span>你和 ${S.Bodyguard.slaveName} 都在袭击过后气喘吁吁，四周躺满尸体。`);
					cashX(-1000, "event", S.Bodyguard);
					repX(2500, "event", S.Bodyguard);
				} else {
					r.push(`在你倒在地上捂着胳膊、忍痛摸索手枪时，一击干净利落地割开了${S.Bodyguard.slaveName}的喉咙。刺客浑身是血，站在${S.Bodyguard.slaveName}的尸体旁，带着精神病态的笑容朝你走来。`);
					r.toParagraph();
					r.push(`“巴尔威·阿尔-假的 傻瓜 心脏，狗东西。”刺客啐了一口，朝你扑过来。`);
					r.toParagraph();
					r.push(`在塞赫麦特刺客跨坐在你身上、当着观看的集市众人把${his2}刀刺入你心脏之前，你生命中的最后时刻，你漫不经心地希望自己当初${V.personalArms === 0 ? "bought a handgun" : "learned how to fight"}`);
					gameover = true;
				}
			}
		} else {
			r.push(`你朝迷人的${woman2}回以微笑，迷失在${his2}闪烁眼眸的深处。当${he2}朝你走来时，${V.assistant.name}在你耳边响起警报，让你一时惊讶，直到你意识到，在你视野之外，市场两侧的两名男子刚从夹克内抽出紧凑型战斗步枪，一边用外语大喊着什么，一边瞄准你。`);
			if (V.personalArms > 0 && S.Bodyguard) {
				r.push(`你拔出手枪，${S.Bodyguard.slaveName}立刻警觉起来，与两名袭击者交火。一颗子弹击中了你的肩膀，鲜血喷涌而出，你痛得嘶吼着倒在地上，身体抽搐，四肢无力。但你们两人合力击中了两名袭击者，子弹穿透他们的胸膛与腹部，他们惨叫着跪倒在地，肠子和内脏狼藉地拖在地上，最终抽搐着停止了呼吸。`);
			} else if (S.Bodyguard) {
				r.push(`${S.Bodyguard.slaveName}迅速警觉起来，从枪套中抽出${his}机枪并向两名袭击者开火。一颗子弹击中了你的手臂，让你痛苦地倒在地上，但${S.Bodyguard.slaveName}在他们完成任务之前就击倒了这两名袭击者。`);
			} else {
				r.push(`不幸的是，你这个蠢货既没有保镖，也没有任何形式的个人防卫手段，所以在安保无人机甚至还没接到警报之前，你就只能眼睁睁看着自己像条狗一样被乱枪打死。你还没倒地，身上就已经中了近五十发子弹，当场死亡。`);
				gameover = true;
			}
			if (!gameover) {
				r.push(`当两名准刺客倒下时，漂亮的${woman2}从${his2}袖子里抽出一把凶恶的弯刀，用外语咒骂着，向你扑来。`);
				r.toParagraph();
				if (S.Bodyguard) {
					r.push(`${He2}被${S.Bodyguard.slaveName}拦截，后者将${his}空枪丢在地上，抽出${his}自己的剑。`);
					if (S.Bodyguard.skill.combat > 60) {
						r.push(`两名训练有素的杀手激烈交锋，${S.Bodyguard.slaveName} 利用 ${his} 长剑较长的攻击距离，将那名神秘刺客迅如闪电的长刀挡在外面。仿佛过了整整一分钟，两人都在闪避彼此致命的攻击，谁也无法击中对方，直到你看见自己呼叫的安保无人机终于开始赶到。察觉 ${his2} 的时间窗口即将关闭，刺客试图后退，可 ${his2} 的退路却被截断——${S.Bodyguard.slaveName} 凶猛地向前跃起，将 ${his} 长剑直接刺穿刺客的脖颈。当 ${he} 抽回 ${his} 长剑时，${He} 几乎将那漂亮的头颅整个斩下，集市众人目睹这<span class="red">轻微受损</span>的场景，神情交织着<span class="green">震惊与钦佩。</span>`);
						cashX(-1000, "event", S.Bodyguard);
						repX(2500, "event", S.Bodyguard);
					} else {
						r.push(`两名杀手交锋，但谁受过更好的训练立刻显而易见。刺客挡下${S.Bodyguard.slaveName}的每一次攻击，并以双倍的力道反击，逼得${him}只能防守。当${S.Bodyguard.slaveName}踉跄时，刺客愤怒地踢飞${his}手中的刀刃，扑到${him}身上，干净利落地一刀割开${S.Bodyguard.slaveName}的喉咙；与此同时，你捂着胳膊躺在地上，手忙脚乱地摸索手枪，痛得龇牙咧嘴。刺客浑身是血，站在${S.Bodyguard.slaveName}的尸体旁，带着精神病态的微笑向你走来。`);
						r.toParagraph();
						r.push(`“巴尔威·阿尔-假的 傻瓜 心脏，狗东西。”刺客啐了一口，朝你扑过来。`);
						r.toParagraph();
						if (V.personalArms > 0 && V.PC.skill.warfare >= 60) {
							r.push(`你几乎无法聚集起力量举起你的手枪，弹匣里只剩下一发子弹，你向${his2}的胸膛开火，${he2}落地之前，刺客的尸体在你倒下时砸在你身上，市场上的市民们冲向你失去知觉的身体并呼喊着寻求医疗帮助。你会活下来，但你的保镖<span class="red">就没那么幸运了.</span>`);
							cashX(-1000, "event", S.Bodyguard);
							healthDamage(S.Bodyguard, 1000);
							removeSlave(S.Bodyguard, {dead: true});
						} else {
							r.push(`在塞赫麦特刺客跨坐在你身上、当着观看的集市众人把${his2}刀刺入你心脏之前，你生命中的最后时刻，你漫不经心地希望自己当初${V.personalArms === 0 ? "bought a handgun" : "learned how to fight"}`);
							gameover = true;
						}
					}
				} else {
					r.push(`你们之间再无阻挡。你把手枪对准${him2}，但${he2}快如残影，一脚将枪从你手中踢飞，力道大得仿佛你的手都碎裂了。刺客对你露出癫狂的笑容，在你踉跄后退时挥舞起${his2}弯刀。`);
					r.toParagraph();
					r.push(`“Bhalwi al-假的 傻瓜 心脏，狗东西。”塞赫麦特刺客啐了一口，随后最后一次向前扑去，将${his2}的刀向上划进你的喉咙。片刻之后，一切陷入黑暗。`);
					gameover = true;
				}
			}
		}
		r.toParagraph();

		if (gameover) {
			App.Events.LocalGameOver(node);
		} else {
			App.Events.addParagraph(node, [`今天，你又挺过了塞赫麦特之子的一次袭击。但看着周围抽搐的尸体，你觉得他们还会回来。`]);
		}
	}
};
