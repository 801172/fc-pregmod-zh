App.Events.PInvasion = class PInvasion extends App.Events.BaseEvent {
	execute(node) {
		let r = [];
		V.nextButton = "Continue";
		V.invasionVictory = 1;
		const {
			HeA, HisA,
			heA, hisA, womanA
		} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const newSlaves = [];
		const ravineArc = V.terrain === "ravine";

		r.push(`本不该到来的一天还是来了。隔壁那个多事的小国正在分崩离析。上个月，它的股市崩盘了。上周，它的政府倒台了。昨天，它的城市里发生了公开抢劫。而今天，一个由心怀不满的公民组成的派系——他们指责自由城市吸走商业并导致崩溃——从无人看守的军队仓库夺取了武器${(V.terrain === "marine" || V.terrain === "oceanic") ? ", armed merchant ships and private vessels, and are approaching the Free City over the water." : " 并向你的住所推进。"}`);
		App.Events.addParagraph(node, r);

		r = [];
		r.push(`警报声尖锐刺耳地撕裂空气；远处高空传来一声沉闷的爆炸，${V.arcologies[0].name}的防御系统精准击落了射入自由城的首批迫击炮弹之一。攻击确认的瞬间，你办公室的灯光骤然切换成冰冷刺眼的紧急照明模式，仿佛整个空间都在为即将到来的混乱而颤抖。`);
		if (V.assistant.personality <= 0) {
			r.push(`你的私人助理就点防御火力的效率作简短汇报。`);
		} else {
			r.push(`你从${V.assistant.name}那里收到了关于炮击战的报告，${V.assistant.name}的化身正在展示${hisA}在点防御方面的精湛技艺。`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`${HisA}的触手头发向前散开，在${hisA}的脸周围形成凹形，${heA}正从${hisA}的眼睛里射出光束`);
					break;
				case "shemale":
					r.push(`${HeA}正用双手瞄准${hisA}巨大的阴茎，并正在发射精液`);
					break;
				case "amazon":
					r.push(`${HeA} 拿着皮盾和棍棒，${heA} 正用它们拍打`);
					break;
				case "businesswoman":
					r.push(`${HeA}看起来一如既往地洁净无瑕。那位严厉的小商人${womanA}正抱着一把昂贵的猎枪，${heA}正用它开火`);
					break;
				case "fairy":
					r.push(`${HeA} 在空中快速穿梭，贴近后发射出一连串小光球`);
					break;
				case "pregnant fairy":
					r.push(`${heA}划燃一根几乎有${heA}一半长的火柴，兴高采烈地沿着鞭炮一路蹦跳着点燃，${heA}则跟着往前走。鞭炮一个接一个炸响着冲上天空`);
					break;
				case "goddess":
					r.push(`${HisA}的表情带着被冒犯的母性保护欲，${heA}正伸出双手投射出纯净的光束`);
					break;
				case "hypergoddess":
					r.push(`${HisA}的表情带着被冒犯的母性保护欲，${heA}正伸出双手投射出纯净的光束`);
					break;
				case "loli":
					r.push(`${HeA}带着烦躁的表情，假装用${hisA}的手指射击`);
					break;
				case "preggololi":
					r.push(`${HeA}带着疲倦的表情，假装用${hisA}的手指射击`);
					break;
				case "schoolgirl":
					r.push(`${HeA}表情凶狠，手持棒球棍，正用它拍打`);
					break;
				case "angel":
					r.push(`${HeA}展开${hisA}翅膀守护你的生态建筑，并射出圣光光束`);
					break;
				case "cherub":
					r.push(`${HeA}四处飞掠，射出圣光光束`);
					break;
				case "incubus":
					r.push(`${HeA} 正小心瞄准 ${hisA} 的射精`);
					break;
				case "succubus":
					r.push(`${HeA} 四处飞舞，用 ${hisA} 的臀部去接那些投射物的图案，每被击中一次就淫荡地呻吟。`);
					break;
				case "imp":
					r.push(`${HeA} 四处飞窜，投掷黑暗之球`);
					break;
				case "witch":
					r.push(`${HeA} 正用扫帚拍打`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`${HeA}已经分裂成无数肉质触须，正在快速摆动`);
					break;
				default:
					r.push(`符号散发出弹药、能量和瞄准的读数，清晰的线条闪烁着`);
			}
			if (V.assistant.appearance !== "succubus") {
				r.push(`对投射物的描绘。`);
			}
		}
		r.push(`进展顺利。攻击者的指挥官看到他们的火力毫无效果，便下令推进。迫击炮和其他火炮系统持续开火，试图牵制尽可能多的枪炮。`);
		App.Events.addParagraph(node, r);

		r = [];
		r.push(`生态建筑所有者最近组织的松散民兵已被召集起来保卫城市。其指挥官看出进攻者热情有余而战术不足，便命令任何有能力${(V.terrain === "marine" || V.terrain === "oceanic") ? " 把登陆码头区的入侵者赶回海里" : ""}的人立即反击。技术进步到这种程度：有钱的民兵只要自行购买装备，就能组成强大的战斗力量。运气好的话，这次反击应该能击溃敌人。`);
		App.Events.addParagraph(node, r);

		r = [];
		if (V.personalArms === 0) {
			r.push(`由于你既没有精良的武器也没有坚固的护甲，你留在后方监督自己生态建筑的防御。`);
		} else if (V.personalArms === 1) {
			r.push(`由于你装备精良、护甲齐全，你参与了反击。你的外骨骼装有一套智能迫击炮系统，能在你用前臂上的枪械倾泻火力时，自主锁定并消灭敌军小队。`);
		} else {
			r.push(`由于你装备精良、装甲齐全，而且你的无人机已做好战斗准备，你参加了反击。一队楔形编队的无人机在你前方进入战斗，它们缺乏寻找良好掩体的智能，但冷酷无情且极其精准。你的外骨骼装有智能迫击炮系统，即使你正用前臂上的枪械倾泻火力，它也能独立锁定并消灭敌军群体。`);
		}
		App.Events.addParagraph(node, r);

		r = [];
		if (V.mercenaries === 0) {
			r.push(`只有你一个人在为你家园的防御出力。`);
		} else if (V.mercenaries >= 1) {
			r.push(`你的雇佣兵负责${V.arcologies[0].name}的防御，确保任何漏网之敌都无法造成真正严重的破坏。`);
			if (V.mercenaries > 1) {
				r.push(`他们人数众多，甚至能抽调出一支小队随同反击。这些人大多是经历过无数次血腥小规模冲突的老兵，他们处理这场血腥事务时，神情冷酷，仿佛在头发尚未染上银白之前，就早已在战场上流过无数的血，撕裂过无数的皮肉。`);
			}
		}
		App.Events.addParagraph(node, r);

		r = [];
		if (V.mercenaries + V.personalArms < 2) {
			r.push(`<span class="red">反击失败了。</span> 敌人最终被击败，但在此之前他们深陷自由城街头的巷战之中。<span class="red">${V.arcologies[0].name} 遭受了相当大的破坏，来自`);
			r.push(`${ravineArc ? 'cliffside' : 'stray'} 发生火灾，许多物资已经丢失或被盗。</span> 维修将极其昂贵。`);
			App.Events.addParagraph(node, r);
			cashX(forceNeg(Math.trunc(V.cash * (ravineArc ? 0.8 : 0.9))), "war");
			cashX(ravineArc ? -50000 : -10000, "war");
		} else if (V.mercenaries + V.personalArms < 6) {
			r.push(`<span class="yellow">反击成功了。</span> <span class="red">${V.arcologies[0].name} 因流弹遭受了轻微破坏，</span> 但修复费用并不太高。你在拯救自由城的反击中的参与受到了注意，<span class="green">你被誉为人民的保护者。</span>`);
			App.Events.addParagraph(node, r);
			V.invasionVictory = 2;
			V.PC.skill.combat = Math.min(V.PC.skill.combat + 10, 100);
			cashX(forceNeg(Math.trunc(V.cash * 0.2)), "war");
			cashX(-5000, "war");
			repX(5000, "event");
			if (V.maximumRep < 20000) {
				r.push(`这有助于<span class="green">巩固你自己作为生态建筑领袖的地位。</span>`);
				V.maximumRep += 2000;
			}
		} else {
			r.push(`<span class="green">反击取得了压倒性的成功。</span> 你的佣兵小队和无人机在你周围组成了不可阻挡的方阵，摧毁所触及的一切。敌人溃逃，你派无人机疾驰向前抓捕俘虏。根据法律，这些俘虏由民兵共享。有人议论说，你的贡献值得比几个可怜的奴隶更多的奖赏。一次公众募捐支付了 ${V.arcologies[0].name} 因流弹遭受的破坏，<span class="green">你被誉为英雄。</span>`);
			App.Events.addParagraph(node, r);
			V.invasionVictory = 3;
			V.PC.skill.combat = Math.min(V.PC.skill.combat + 10, 100);
			repX(10000, "event");
			if (V.maximumRep < 20000) {
				r.push(`这在<span class="green">确立你作为领导者的地位</span>方面大有帮助。`);
				V.maximumRep += 5000;
			}

			for (let i = 0; i < 3; i++) {
				const slave = GenerateNewSlave((random(0, 99) < V.seeDicks) ? "XY" : "XX", {disableDisability: 1});
				slave.origin = "$He 是被奴役的战俘。";
				newSlaves.push(slave);
			}
			V.menials += 5;
			addTrinket("一面弹痕累累的旗帜，属于那个武装分子袭击过自由城的失败国家");

			App.Events.addResponses(node, [
				new App.Events.Result(`立即出售你的囚犯`, sell),
				new App.Events.Result(`把俘虏交给在反击中表现出勇敢的市民`, give),
				new App.Events.Result(`奴役你所有的囚犯`, enslave),
			]);
		}
		function sell() {
			newSlaves.forEach(s => cashX(slaveCost(s), "slaveTransfer"));
			return `囚犯被出售。`;
		}

		function give() {
			newSlaves.forEach(s => repX(Math.trunc(slaveCost(s) / 2), "event"));
			return `囚犯 <span class="green"> 已被交出。</span>`;
		}

		function enslave() {
			newSlaves.forEach(s => newSlave(s)); // skip New Slave Intro
			return `你干脆亲自把所有囚犯都变成了奴隶。这些奴隶会后悔袭击你的生态建筑。`;
		}
	}
};
