/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fAssistedSex = function(slave) {
	const frag = new DocumentFragment();

	const {
		He,
		he, his, him, himself
	} = getPronouns(slave);

	seX(slave, "oral", V.PC);

	const text = new SpacedTextAccumulator(frag);

	text.push(
		intro(),
		setup(),
		consummation(),
		cleanup(),
	);

	text.toParagraph();

	return frag;

	function intro() {
		const text = [];

		text.push(`你命令${his}名仆从上前，好让${he}能用${his}极其肿胀的身体挑逗你。`);

		if (slave.devotion > 95) {
			text.push(`冷笑一声，${he} 向后仰身，`);
			if (hasBothArms(slave)) {
				text.push(`把${his}的双手举过${his}头顶`);
			} else if (hasAnyArms(slave)) {
				text.push(`把${his}的手举过${his}头顶`);
			} else {
				text.push(`两条纤细的手臂从 ${him} 身后向上举起，让 ${he} 看起来又有了四肢`);
			}
			text.push(`当一群受过训练的${his}仆役滑到${his}的腹部下方，将那硕大的器官抬离地面，让那紧实饱满的球体晃动起来。`);
		} else if (slave.trust < -20 && slave.devotion > -10) {
			text.push(` ${he}紧张地笑着，向后仰身，`);
			if (hasBothArms(slave)) {
				text.push(`把${his}的双手举过${his}头顶`);
			} else if (hasAnyArms(slave)) {
				text.push(`把${his}的手举过${his}头顶`);
			} else {
				text.push(`两条纤细的手臂从 ${him} 身后向上举起，让 ${he} 看起来又有了四肢`);
			}
			text.push(`当一群受过训练的${his}仆役滑到${his}的腹部下方，将那硕大的器官抬离地面，让那紧实饱满的球体晃动起来。`);
		} else {
			if (hasBothArms(slave)) {
				text.push(`${He} covers ${his}`);
				if (canSee(slave)) {
					text.push(`eyes`);
				} else {
					text.push(`face`);
				}
				text.push(`with ${his} hands,`);
			} else if (hasAnyArms(slave)) {
				text.push(`${He} 试图遮住 ${his}`);
				if (canSee(slave)) {
					text.push(`eyes`);
				} else {
					text.push(`face`);
				}
				text.push(`with ${his} hand,`);
			} else {
				text.push(`两条纤细的手臂从${him}身后缠绕过来，几乎让${he}看起来又有了四肢。它们覆盖住${his}颤抖的`);
				if (canSee(slave)) {
					text.push(`eyes`);
				} else {
					text.push(`expression`);
				}
			}

			text.push(`当一群受过训练的${his}仆役滑到${his}的腹部下方，将那硕大的器官抬离地面，让那紧实饱满的球体晃动起来。`);

			if (hasBothArms(slave)) {
				text.push(`另外两名仆从抓住${his}的手臂，迫使${him}将其举过${his}头顶。`);
			} else if (hasAnyArms(slave)) {
				text.push(`另一名仆人抓住${his}的手臂，迫使${him}将其举到${his}头顶上方。`);
			} else {
				text.push(`覆盖着${his}的手`);
				if (canSee(slave)) {
					text.push(`eyes`);
				} else {
					text.push(`head`);
				}
				text.push(`移开，露出${his}哭泣的脸，然后以刻意挑逗的姿态举到${his}头顶上方。`);
			}

			text.push(`${He} 在一瞬间本能地紧张起来，然后屈服于 ${his} 的身体，完全交由 ${his} 的助手控制，显然害怕受到惩罚。`);
		}

		return text.join(' ');
	}

	function setup() {
		const text = [];

		text.push(`你脱掉衣服，仰躺在办公室的沙发上，`);

		if (V.PC.dick !== 0) {
			text.push(`让你裸露的、完全勃起的阴茎耷拉在身前。`);
		} else {
			text.push(`掰开你裸露的、渗着液体的屄。`);
		}

		return text.join(' ');
	}

	function consummation() {
		const text = [];

		if (slave.devotion > 95) {
			text.push(`Licking ${his} lips,`);
		} else if (slave.trust < -20 && slave.devotion > -10) {
			text.push(`Breathing heavily,`);
		} else {
			text.push(`With a fake smile,`);
		}

		text.push(`${he}向你靠近，半飘在一条由无声摸索的手汇成的河流上。当${he}只是`);

		if (V.showInches === 2) {
			text.push(`inches`);
		} else {
			text.push(`centimeters`);
		}

		text.push(`离开你身边，${his} 仆人们将 ${him} 抬得更高，然后 ${he}`);

		if (V.PC.dick !== 0) {
			text.push(`用一系列娴熟而精心平衡的腹部摆动挑逗你的阴茎，在${he}这样做时，用${his}肚脐的厚实凸起在你的渗液龟头周围画小半圆摩擦。就在你感觉快要爆炸时，${he}转过身来，带来`);

			if (slave.butt > 11) {
				text.push(`${his} 过度肥大的、晃动的臀瓣`);
			} else if (slave.butt > 5) {
				text.push(`${his} 巨大、晃动的臀瓣`);
			} else if (Math.floor(slave.buttImplant/slave.butt) > .60) {
				text.push(`${his} 盐水充盈的臀瓣`);
			} else if (slave.butt > 2) {
				text.push(`${his} 晃动的臀瓣`);
			} else {
				text.push(`${his}娇小臀瓣的浅凹碗状`);
			}

			text.push(`调整你的勃起。${his} 的两名仆人从 ${his} 膨胀的轮廓两侧绕过去，将 ${his} 的臀部挤压在一起，把你阴茎包裹在一层结实的臀部凹陷中。${He} 抬起 ${his} 的臀部，然后猛地放下，反复撞击，每次下落时都重重地拍打你的胸部，而 ${his} 的仆人们则操控着 ${his} 的热狗式动作，以最大化你的快感。`);

			if (canDoVaginal(slave)) {
				text.push(`当你感到体内的紧绷达到顶点时，你向${his}名仆从示意，让他们将${him}固定在原位。${his}名沉默的仆役如雕像般纹丝不动，将${his}膨胀的身体固定在最适合抽插的角度，同时扭动他们那毫无特征的身体，以最大限度凸显${his}视觉吸引力的方式衬托着${him}，你抓住${his}的腰侧，猛力撞入${his}怀孕的阴户，仅仅几次随意的抽插便让${him}达到了众多高潮中的第一次。`);
				text.push(VCheck.Vaginal(slave, 1));
				text.push(`当你感觉到自己即将达到高潮时，你会抽出阴茎并射精。`);
			} else if (canDoAnal(slave)) {
				text.push(`当你感受到体内的紧张感达到顶峰时，你会向${his}的仆人发出信号，让他们将${him}固定住。借助${his}个沉默的仆人，他们如同雕像般静止不动，将${his}那臃肿的身体牢牢固定在完美的角度，以便进行性行为，同时他们扭曲着自己匿名的身体，以一种最大限度地突出${his}视觉吸引力的方式将${him}框住，你抓住${his}的腰侧，猛力插入${his}的屁股，只需几次随意的冲刺，就将${him}推向了第一次也是众多高潮中的第一个。`);
				text.push(VCheck.Anal(slave, 1));
				text.push(`当你感觉到自己即将达到高潮时，你会抽出阴茎并射精。`);
			} else {
				text.push(`当你感到体内的紧张感达到顶点时，你向${his}的仆从示意，他们便把${him}向前拉。你射精`);
			}

			text.push(`一股浓稠的精液洒满了${his}的屁股和背部，${he}在地上跪成一个姿势，面向你，身体微微倾斜，使得${his}巨大的丰腴之物在${him}旁边地面上汇聚成池，然后${he}轻轻地将你吸吮，用${his}的嘴清洁你的阴茎。`);
		} else {
			text.push(`将${his}肚脐上那粗壮的凸起按压进你的阴道，来回摩擦你肿胀的阴蒂，同时${he}进行一系列高超而精准平衡的腹部摆动。当${he}让你在释放的边缘颤抖时，${he}向前滚动，将${his}的头埋进你的大腿之间，用${his}来取悦你。`);

			if (slave.devotion > 95) {
				text.push(`devoted tongue`);
			} else if (slave.trust < -20 && slave.devotion > -10) {
				text.push(`dedicated tongue`);
			} else {
				text.push(`tongue`);
			}

			text.push(`并让你经历一系列强烈的高潮。当 ${his} 的舌头累了， ${he} 试图抽离，但你抓住 ${his} 的头，将 ${him} 固定在原地，直到你结束。`);
		}

		return text.join(' ');
	}

	function cleanup() {
		return `一旦你满意了，你就打发${him}去把${himself}清理干净，然后再回到${his}的职责中。`;
	}
};
