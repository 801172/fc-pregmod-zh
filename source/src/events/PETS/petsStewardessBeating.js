App.Events.petsStewardessBeating = class petsStewardessBeating extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => !!S.Stewardess,
			() => S.Stewardess.actualAge >= 35 || V.AgePenalty === 0
		];
	}

	actorPrerequisites() {
		return [[
			s => [Job.HOUSE, Job.QUARTER].includes(s.assignment)
		]];
	}

	execute(node) {
		const subSlave = getSlave(this.actors[0]);
		let r = [];
		const {
			He, His,
			he, his, him, himself
		} = getPronouns(S.Stewardess);
		const {
			He2,
			he2, his2, him2, himself2
		} = getPronouns(subSlave).appendSuffix("2");

		App.Events.drawEventArt(node, [S.Stewardess, subSlave], [null, "no clothing"]);

		App.Events.addParagraph(node, [
			`可怜的`,
			App.UI.DOM.slaveDescriptionDialog(subSlave),
			`显然没有像${he2}本该做到的那样努力。`,
			App.UI.DOM.slaveDescriptionDialog(S.Stewardess),
			`让 ${him2} 弯下腰，${his2} 臀部裸露，正在施加一顿惩罚性的打屁股。${subSlave.slaveName} 的 ${subSlave.skin} 皮肤开始显出挨打的力道，${he2} 正拼命求饶。`
		]);

		r.push(`与此同时，${S.Stewardess.slaveName} 显然享受着折磨这个可怜的仆人，因为 ${his2} 的失败。 ${He} 的`);
		if (S.Stewardess.chastityPenis === 1) {
			r.push(`用两根手指肛交${himself}`);
		} else if (canAchieveErection(S.Stewardess)) {
			r.push(`jacking off furiously`);
		} else if (S.Stewardess.dick > 0) {
			r.push(`揉搓着${his}可怜兮兮的软阴茎`);
		} else if (S.Stewardess.vagina === -1) {
			r.push(`拼命揉搓${his}柔软会阴`);
		} else {
			r.push(`摩擦 ${his} 湿漉漉的阴道`);
		}
		r.push(`用${his}的另一只手，随着仆人的恳求和呻吟，逐渐接近高潮。`);
		App.Events.addParagraph(node, r);

		App.Events.addResponses(node, [
			new App.Events.Result(`在管家抽打 ${him2} 的同时，把仆人的嘴fuck了`, fuck),
			new App.Events.Result(`确保你的女乘务员记得${his}的位置`, remembers, S.Stewardess.anus === 0 ? `此选项将夺走${S.Stewardess.slaveName}的处女肛膜` : ``)
		]);

		function fuck() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你用闲聊般的语气让${S.Stewardess.slaveName}继续打屁股。${subSlave.slaveName}在痛苦的一瞬间意识到发生了什么，随后你把自己`);
			if (V.PC.dick === 0) {
				r.push(`against ${his2} 嘴。`);
			} else if (canPenetrateThroat(V.PC)) {
				r.push(`down ${his2} 喉咙。`);
			} else {
				r.push(`into ${his} 嘴。`);
			}
			r.push(`${He2} 条件反射地干呕起来，猛地向后一缩，可当 ${S.Stewardess.slaveName} 又一次打在 ${his2} 早已疼痛不堪的臀部上时，却又因本能的避痛反应而猛地向前一挺。${He2} 已经被打垮到明白 ${he2} 需要放松，任由 ${himself2} 被蹂躏，但 ${his2} 身体的本能反应却让 ${him2} 无法获得本可得到的解脱。虐待狂空姐 <span class="devotion inc"> 在你之前高潮了两次 </span>，${his} 脸上带着一种迷人又凶悍的神情。可怜的 ${subSlave.slaveName} 咳着踉跄离开，保证<span class="trust dec">再也不冒犯</span>。`);
			S.Stewardess.devotion += 4;
			subSlave.trust -= 5;
			seX(subSlave, "oral", V.PC, "penetrative");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function remembers() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你用闲聊般的语气告诉 ${S.Stewardess.slaveName} to continue the spanking. You watch the milieu impassively, your presence slightly cramping ${his} style. The poor beaten servant staggers out of the room when fully punished; ${S.Stewardess.slaveName} didn't bring ${himself} to climax, obviously over concern about why you're taking such an interest. When you tell ${him} that ${he} needs to remember that ${he} ⟦0⟧也是奴隶，只比⟦1⟧优越 ${his} charges by degree, ${his} face falls. ${He} 有几秒钟时间思考什么 ${his} punishment will be before ${he} finds ${himself} shoved roughly up against the wall. When ${he} feels`);
			if (V.PC.dick === 0) {
				r.push(`a strap-on`);
			} else {
				r.push(`your cockhead`);
			}
			r.push(`pressing against ${his}`);
			if (S.Stewardess.anus > 2) {
				r.push(`massive`);
			} else if (S.Stewardess.anus > 1) {
				r.push(`loose`);
			} else {
				r.push(`tight`);
			}
			r.push(`肛门，${he}试图将一条腿抬高以减轻${himself}一些肛门疼痛，但收效甚微。`);
			if (S.Stewardess.anus > 2) {
				r.push(`由于${his}的屁股太松，你并排伸入两根手指`);
				if (V.PC.dick === 0) {
					r.push(`the phallus,`);
				} else {
					r.push(`your dick,`);
				}
				r.push(`引发一声震惊的呜咽。`);
			} else if (S.Stewardess.anus > 1) {
				r.push(`${His} 的屁股也许已经被用得够狠了，但你狠狠地猛干 ${him}，足以让 ${him} 知道 ${he} 仍然是你屁眼里的婊子。`);
			} else {
				r.push(`${His}的屁股紧得让人站着插进去就是一种惩罚。`);
			}
			r.push(`${He} 顺从地承受 ${his} 的肛交，而当 ${he} 感觉到你时，<span class="devotion inc">乞求你的原谅</span>。`);
			if (V.PC.dick === 0) {
				r.push(`把精液射进${his}的屁股里。`);
			} else {
				r.push(`shudder with orgasm.`);
			}
			r.push(VCheck.Anal(S.Stewardess, 1));
			S.Stewardess.devotion += 4;
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
