App.Events.RESSDesperateNull = class RESSDesperateNull extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				canTalk,
				s => s.assignment !== Job.QUARTER,
				s => s.dick === 0,
				s => s.vagina === -1,
				canDoAnal,
				s => s.energy > 20,
				s => s.devotion >= -50,
				s => s.fetish !== "buttslut" || s.fetishStrength <= 20,
				s => s.nipples !== "fuckable",
				s => s.lusty > 0,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const arms = hasBothArms(eventSlave) ? "arms" : "arm";
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		const r = new SpacedTextAccumulator(node);
		r.push(
			`You're inspecting`,
			contextualIntro(PC, eventSlave, true)
		);
		r.addToLast(`, and ${he}'今天是个不开心的小无性别者。`);
		if (eventSlave.devotion > 50) {
			r.push(`${He}对你很忠诚，所以那不是问题；`);
		} else if (eventSlave.devotion > 20) {
			r.push(`${He} 接受了 ${his} 的位置，所以这不是问题；`);
		} else if (eventSlave.devotion >= -50) {
			r.push(`${He} 现在并不是特别反抗；`);
		} else {
			r.push(`这不是${his}对你的仇恨；`);
		}
		r.push(`那就是${he}正经历极度的性挫败。尽管${his}赤身裸体，这一点也不明显。${He}没有`);
		if (V.seeDicks !== 0) {
			r.push(`cock to get hard`);
		}
		if (V.seeDicks !== 100) {
			if (V.seeDicks !== 0) {
				r.push(`or`);
			}
			r.push(`pussy to get wet`);
		}
		r.push(`来表明${his}的不适状态。大多数奴隶都有那样明显的视觉信号，替她们进行性乞求，但${him}没有。${he}能用来表现${he}有多憋闷的，只有${his} ${eventSlave.nipples}乳头的硬挺、尽管你的办公室很暖和却布满${his}乳晕的鸡皮疙瘩，以及那小孔处的一小滴透明液体`);
		if (eventSlave.scrotum > 0) {
			r.push(`在${his}上方，一个孤独、被遗弃的阴囊。`);
		} else if (eventSlave.genes === "XX") {
			r.push(`曾经存在的${his}阴道的位置。`);
		} else {
			r.push(`在${his}阴茎根部曾经所在的位置。`);
		}
		if (["whore", "serve the public", "work in the brothel", "serve in the club"].includes(eventSlave.assignment)) {
			r.push(`倒不是说 ${his} 的屁股没卖给过成百上千个不同的客人，但 ${he} 显然还不够骚，没法从中获得多少性满足。`);
		}
		r.toParagraph();
		r.push(
			`${He}尽${his}最大努力通过检查而不出丑，不自在地抱着${himself}，浑身发抖。你任由${him}熬过这一切，把如何利用${his}处境的美妙选择推迟到检查结束之后。然而${He}在那之前就崩溃了，突然${his}双膝一软，跪倒在地，开始哭了起来。`,
			Spoken(eventSlave, `"请, ${Master},"`),
			`${he} begs piteously.`,
			Spoken(eventSlave, `请帮帮我！我受不了了！太他妈烦人了，"`),
			`${he} 呻吟着，声音渐弱，哀求地紧握${his}的双手，同时${he}`);
		if (canSee(eventSlave)) {
			r.push(`looks up at`);
		} else {
			r.push(`faces`);
		}
		r.push(`you desperately.`);

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`Take pity`, pity, eventSlave.anus === 0 ? `此选项将剥夺 ${his} 的肛门处女膜` : null),
			new App.Events.Result(`Assrape ${him}`, assrape, eventSlave.anus === 0 ? `此选项将剥夺 ${his} 的肛门处女膜` : null),
			new App.Events.Result(`Ignore ${his} pleas`, ignore, eventSlave.anus === 0 ? `此选项将剥夺 ${his} 的肛门处女膜` : null)
		]);

		function pity() {
			const r = new SpacedTextAccumulator();
			r.push(`你心生怜悯，站起身来`);
			if (V.PC.dick === 0) {
				r.addToLast(`, pull on a strap-on,`);
			}
			r.push(`然后走向${his}蜷缩哭泣的身影。你俯身握住${his}紧握的双手，轻轻拉起${him}`);
			if (hasBothLegs(eventSlave)) {
				r.push(`to ${his} feet`);
			} else {
				r.push(`upright`);
			}
			r.push(`and giving ${him} a quick cuddle. You make it just long enough to reassure ${him} that you care for ${him}, but not long enough to frustrate ${him} even further; ${his} 极度的性欲只会因这个拥抱以及它困住人的方式而愈发强烈。 ${his} ${arms} between ${his}`);
			if (eventSlave.boobsImplant/eventSlave.boobs >= .60) {
				r.push(`fake boobs`);
			} else if (eventSlave.boobs > 4000) {
				r.push(`monstrous udders`);
			} else if (eventSlave.boobs > 800) {
				r.push(`big soft breasts`);
			} else if (eventSlave.boobs > 300) {
				r.push(`tits`);
			} else {
				r.push(`flat chest`);
			}
			r.push(`and your`);
			if (V.PC.boobs >= 300) {
				r.push(`bosom.`);
			} else if (V.PC.title === 0) {
				r.push(`胸口。`);
			} else {
				r.push(`hard pectorals.`);
			}
			r.push(`${He}吸了吸鼻子，努力压抑着${his}的期盼。你把${him}向后推向沙发，给了${him}一个吻，真正把${him}推到期待的顶峰，然后让${him}躺下，把你的`);
			if (V.PC.dick !== 0) {
				r.push(`cock`);
			} else {
				r.push(`strap-on`);
			}
			if (eventSlave.anus > 1) {
				r.push(`进入 ${his} 柔软的屁眼。`);
			} else {
				r.push(`插入${his}紧致的小屁股。`);
			}
			if (eventSlave.prostate !== 0) {
				r.push(`The instant`);
				if (V.PC.dick !== 0) {
					r.push(`your hard dickhead`);
				} else {
					r.push(`你阴茎坚硬的顶端`);
				}
				r.push(`抵住${his}的前列腺，${he}达到高潮，喷射`);
				if (eventSlave.balls === 0) {
					r.push(`translucent fluid.`);
				} else {
					r.push(`cum.`);
				}
				r.push(`${He}看起来像是${he}想说些什么，甚至可能想道歉，于是你用手轻轻示意${him}安静，然后抽了出来，让液体流下`);
				if (eventSlave.scrotum > 0) {
					r.push(`${his} soft scrotum`);
				} else {
					r.push(`漂亮的皮肤位于${his}阴道和${his}肛门之间`);
				}
				r.push(`直到它糊满${his}的屁眼阴道。你使用`);
				if (V.PC.dick !== 0) {
					r.push(`你阴茎的尖端`);
				} else {
					r.push(`穿戴式假阳具的龟头`);
				}
				r.push(`把液体揉进洞里，然后再借着额外的润滑插入。`);
				eventSlave.lusty = 0;
			} else {
				r.push(`由于没有前列腺或强烈的肛门癖好，${he} 将很难仅靠肛交达到高潮，因此你确保照顾 ${he} 剩下的每一个性敏感区域。你引导 ${his} 的一只手下来，让 ${he} 可以摩擦`);
				if (eventSlave.scrotum > 0) {
					r.push(`${his} scrotum,`);
				} else {
					r.push(`${his}双腿之间的皮肤，`);
				}
				r.push(`并让${his}用另一只手刺激${his}的乳头。你`);
				if (eventSlave.nipples !== "fuckable") {
					r.push(`pinch and rub`);
				} else {
					r.push(`finger`);
				}
				r.push(`用${his}的另一只乳头，并将另一只手的两根手指插入${his}的口中，让${him}吮吸它们。如此高度刺激后，${he}终于成功达到了高潮。`);
			}
			r.push(`你和${him}做爱，直到${he}满足，然后把${him}抱到淋浴下，把${him}冲洗干净。在温水中，${he} <span class="trust inc">仍信赖地紧贴着你的裸体，</span>甚至想都没想。`);
			eventSlave.trust += 5;
			r.push(VCheck.Anal(eventSlave, 1));
			r.toParagraph();
			return r.container();
		}

		function assrape() {
			const r = new SpacedTextAccumulator();
			r.push(`${He} 是一个肛交玩具，你决定像一个玩具一样使用 ${him}。你走过去，伸手下去，拉扯 ${him}`);
			if (hasBothLegs(eventSlave)) {
				r.push(`to ${his} 脚。`);
			} else {
				r.push(`off the ground.`);
			}
			r.push(`你没有伤害${him}，还没有，但动作的粗暴迫使${him}抽泣了一声。${He}`);
			if (canSee(eventSlave)) {
				r.push(`看到你眼中毫不掩饰的欲望`);
			} else {
				r.push(`感受到萦绕在你周围的欲望`);
			}
			r.push(`并且害怕。${He}会这样也没错；你粗暴地把${him}转过来，用一只手臂无情地把${his}的上半身按在原地，同时用另一只手`);
			if (eventSlave.anus > 2) {
				r.push(`manhandle your`);
				if (V.PC.dick !== 0) {
					r.push(`cock`);
				} else {
					r.push(`strap-on`);
				}
				r.push(`送入${his}宽敞的屁股里。这事容易得令人失望，${he}毫无挣扎地承受下来，于是你绕到${his}身前，把手伸到${his}双腿之间，又往那里塞进两根手指。`);
			} else if (eventSlave.anus > 1) {
				r.push(`shove your`);
				if (V.PC.dick !== 0) {
					r.push(`cock`);
				} else {
					r.push(`strap-on`);
				}
				r.push(`向上 ${his} 肛门。${He} 曾经被强行肛交过，但这个角度并不舒服，你没有使用润滑剂，开始毫无预警地猛烈地强奸 ${him}。`);
			} else {
				r.push(`force your`);
				if (V.PC.dick !== 0) {
					r.push(`cock`);
				} else {
					r.push(`strap-on`);
				}
				r.push(`上 ${his} 的肛门痉挛着。 ${He} 会挣扎着采取一个比直立更舒服的姿势来接受它，而你甚至都不打算放慢速度。`);
			}
			r.push(
				Spoken(eventSlave, `"${Master}, that hurts!"`),
				`${he} 尖叫着，哭得更厉害了。`,
				Spoken(eventSlave, `"Ow, it h-hurts! Please take it out, ow, ow,"`),
				`${he} 尖叫起来，随后变成了不似人声的嚎叫。`
			);
			if (eventSlave.prostate !== 0) {
				r.push(
					`然后，毫无预兆地，${he}高潮了。${He}积压得太久，前列腺的刺激压过了疼痛。${He}颤抖着，倒吸一口气，随后呻吟起来，`,
					Spoken(eventSlave, `"我真是个妓女，${Master}，"`),
					`以如此彻底的<span class="devotion inc">顺从</span>和沮丧的语气，让你也达到了高潮。然后你放下${him}，让${his}从你身上滑落，回到工作中，留下${him}去清理${himself}和地板。`
				);
				eventSlave.devotion += 5;
				eventSlave.lusty = 0;
			} else {
				r.push(`${He}知道${he}不该扭动，挣扎只会让${him}更糟，但你如此无情地侵犯${him}，以至于${his}的身体开始反抗，试图逃离入侵的阳具。你把${his}的${arms}牢牢钉住，所以这一切挣扎只会增加乐趣。完事后，你`);
				if (V.PC.dick !== 0) {
					r.push(`用你的精液填满${his}的内部和`);
				}
				r.push(
					`丢下${him}，命令${him}清理${himself}。`,
					Spoken(eventSlave, `"Y-yes ${Master},"`),
					`${he}<span class="trust dec">恐惧地</span>抽泣着，急忙服从，身体因${his}灼痛的后门而微微佝偻。直到后来${he}才想起${he}还没得到释放。`
				);
				eventSlave.trust -= 5;
			}
			r.push(VCheck.Anal(eventSlave, 1));
			r.toParagraph();
			return r.container();
		}

		function ignore() {
			const r = new SpacedTextAccumulator();
			r.push(`你命令${him}摆出检查系列中的下一个姿势，仿佛${he}根本没有崩溃过。你的语气中带着一种不动声色的威胁`);
			if (canHear(eventSlave)) {
				r.push(`voice`);
			} else {
				r.push(`words`);
			}
			r.push(`that ${he}`);
			if (hasBothLegs(eventSlave)) {
				r.push(`立刻重新站回${his}脚上`);
			} else {
				r.push(`立刻重新站起身`);
			}
			if (hasAnyArms(eventSlave)) {
				r.addToLast(`，用${his}${eventSlave.skin}手背擦去${his}的眼泪`);
			}
			r.addToLast(".");
			r.push(
				Spoken(eventSlave, `“是——是的，${Master}，”${he}抽噎着说，努力控制住${himself}，随后打了个寒颤。`));
			if (V.dairy > 0 && V.dairyStimulatorsSetting === 2) {
				r.push(`看到奴隶们突然意识到你经营着一家工业乳制品工厂，如果让他们不高兴，他们可能会被机器强行从喉咙到肛门持续虐待，以五十公斤的乳房进行产奶，这从来都不是什么困难的事。`);
				if (isFertile(eventSlave, true) && V.dairyPregSetting > 0) {
					r.push(`当她们的子宫逐渐孕育生命时`);
				}
				r.addToLast(`.`);
			} else if (V.arcade > 0) {
				r.push(`你的奴隶总会想起你拥有一座街机厅，而且如果她们惹你不快，就可能被关在那里，注定沦入一个唯一感官刺激就是被插入的世界——那个确切瞬间从来不难看出。`);
			} else if (eventSlave.trust < -20) {
				r.push(`${He}对受罚并不陌生，显然想避免再次经历。`);
			} else {
				r.push(`${He}知道有些奴隶受到的对待比${he}严酷得多，而不想成为其中之一。`);
			}
			r.push(`${He}在${his}检查之后踉跄地走出你的办公室，尽${his}所能无视${his}的状况。在接下来的一周里，${he}不断被${his}的性欲折磨，残酷地困在一个再也无法给其带来真正缓解的身体里。${He}大体上还能撑住，而${his} <span class="libido dec">性欲明显减退。</span>`);
			eventSlave.energy -= 5;
			r.toParagraph();
			return r.container();
		}
	}
};
