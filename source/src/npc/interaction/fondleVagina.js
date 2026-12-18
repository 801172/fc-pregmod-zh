/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fondleVagina = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He, His,
		he, his, him, himself
	} = getPronouns(slave);

	const {title: Master, say: say} = getEnunciation(slave);

	r.push(`你把${him}叫过来，好让你抚摸${his}`);
	if (slave.vagina > 3) {
		r.push(`gaping vagina.`);
	} else if (slave.vagina === 3) {
		r.push(`loose vagina.`);
	} else if (slave.vagina === 2) {
		r.push(`well-used pussy.`);
	} else if (slave.vagina === 1) {
		r.push(`tight pussy.`);
	} else if (slave.vagina === 0) {
		r.push(`处女的小穴。`);
	}

	if (slave.vaginaTat === "tribal patterns") {
		r.push(`${his}腹部上的纹身确实很引人注目。`);
	} else if (slave.vaginaTat === "lewd crest") {
		r.push(`毕竟，${his}腹部的纹章会引人遐想。`);
	}

	if (slave.devotion <= 20) {
		if (slave.clit === 1) {
			r.push(`${His} 的大阴蒂从其罩子下探出头来。`);
		} else if (slave.clit === 2) {
			r.push(`${His}巨大的阴蒂很难被忽视`);
		} else if (slave.clit > 1) {
			r.push(`${His}假阴茎大小的阴蒂是柔软的`);
		} else if (slave.chastityPenis) {
			r.push(`${His}无用的阴茎被妥善地关押着`);
		} else if (slave.dick > 0) {
			r.push(`${His} dick is soft`);
		} else {
			r.push(`${His}漂亮的小阴蒂几乎看不见`);
		}
		r.push(`and`);
		if (slave.labia === 1) {
			r.push(`${his} 可爱的花瓣颇为诱人。`);
		} else if (slave.labia === 2) {
			r.push(`${his} 突出的花瓣十分诱人。`);
		} else if (slave.labia > 1) {
			r.push(`${his} 的阴唇如此之大，进入时会构成轻微阻碍。`);
		} else {
			r.push(`${his} 可爱的阴唇几乎看不出来。`);
		}
	} else {
		if (slave.clit === 1) {
			r.push(`${His} 的大阴蒂从其罩子下探出头来。`);
		} else if (slave.clit === 2) {
			r.push(`${His}巨大的阴蒂很难被忽视`);
		} else if (slave.clit > 1) {
			r.push(`${His}假阴茎大小的阴蒂是柔软的`);
		} else if (slave.chastityPenis) {
			r.push(`${His}贞操笼胀得难受`);
		} else if (canAchieveErection(slave)) {
			r.push(`${His} 阴茎努力吸引注意`);
		} else if (slave.dick > 0) {
			r.push(`${His}的柔软阴茎兴奋地滴淌`);
		} else {
			r.push(`${His} 小小的阴蒂已经准备好了。`);
		}
		r.push(`and`);
		if (slave.labia === 1) {
			r.push(`${his} 美丽的花瓣因兴奋而湿润。`);
		} else if (slave.labia === 2) {
			r.push(`${his}突出的花瓣带着兴奋的光泽。`);
		} else if (slave.labia > 1) {
			r.push(`${his}巨大的阴唇几乎滴着兴奋的液体。`);
		} else {
			r.push(`${he} 变得湿润了。`);
		}
	}

	if (slave.piercing.vagina.weight > 1 && slave.piercing.genitals.weight > 0) {
		r.push(`${His}的穿刺嘴唇和阴蒂变得${his}又湿又滑。`);
	} else if (slave.piercing.genitals.weight > 0) {
		r.push(`${His} 穿孔的阴蒂有 ${him} 湿润而美好。`);
	}

	if (slave.vagina === 0) {
		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`${He}呆呆地接受你的命令，将${his}的处女阴部呈现在你面前，`);
			if (canSee(slave)) {
				r.push(`看着你的手朝${him}伸去`);
			} else {
				r.push(`waiting`);
			}
			r.push(`毫无真正的兴趣。你`);
			if (slave.balls >= 60) {
				r.push(`费力地把 ${his} 过大的睾丸推到一边，然后`);
			} else if (slave.balls >= 30) {
				r.push(`费力地托起${his}过大的睾丸，并`);
			} else if (slave.balls >= 14) {
				r.push(`用手掌托住${his}的一颗巨大睾丸，`);
			} else if (slave.balls >= 9) {
				r.push(`托住${his}巨大的睾丸，并`);
			} else if (slave.balls >= 5) {
				r.push(`把${his}的大睾丸抬到一边，并且`);
			} else if (slave.scrotum > 0) {
				r.push(`伸手到${his}下垂的阴囊下，并`);
			}
			r.push(`沿着${his}轻轻描摹`);
			if (slave.labia === 1) {
				r.push(`lovely petals`);
			} else if (slave.labia === 2) {
				r.push(`prominent petals`);
			} else if (slave.labia > 1) {
				r.push(`huge labia`);
			}
			r.push(`用你伸出的手指，在${his}的阴唇边缘上下拨弄，然后温柔地用手指沿着内壁轻轻摩擦，起初缓慢，但逐渐加快动作速度。你偶尔弹弄${his}`);
			if (slave.clit === 1) {
				r.push(`erect clit`);
			} else if (slave.clit === 2) {
				r.push(`large clit`);
			} else if (slave.clit > 1) {
				r.push(`massive clit`);
			} else if (slave.chastityPenis) {
				r.push(`${his} cage`);
			} else if (canAchieveErection(slave)) {
				r.push(`${his} erection`);
			} else if (slave.dick > 0) {
				r.push(`soft dick`);
			} else {
				r.push(`pretty little clit`);
			}
			r.push(`并用你的指尖擦拭它，当你的手靠近它但又停在阴道分泌物之外时`);
			if (hasAnyLegs(slave)) {
				r.push(`顺着 ${his} 的腿流下，`);
			} else {
				r.push(`pooling beneath ${him},`);
			}
			r.push(`${he}没有回应。由于${he}心智已崩坏，${his}对你的反应纯粹是生理性的，你的行为对${him}的心理没有任何影响。`);
		} else if (slave.devotion > 50) {
			r.push(`${He}高兴地接受你的命令，将${his}的处女阴部呈现在你面前，`);
			if (slave.scrotum > 0) {
				r.push(`将${his}的睾丸拨到一旁，并`);
			}
			if (canSee(slave)) {
				r.push(`急切地注视着你的双手。`);
			} else {
				r.push(`热切地等待着你的抚摸。`);
			}
			r.push(`${He}在你轻轻沿着${his}描摹时，喘息着愉悦地颤抖`);
			if (slave.labia === 1) {
				r.push(`lovely petals`);
			} else if (slave.labia === 2) {
				r.push(`prominent petals`);
			} else if (slave.labia > 1) {
				r.push(`huge labia`);
			} else {
				r.push(`cute labia`);
			}
			r.push(`用伸出的手指，沿着${his}阴唇的边缘上下拨弄，然后温柔地用手指轻抚内壁，起初缓慢，但逐渐加快动作的速度。`);
			if (hasAnyArms(slave)) {
				if (slave.fetish === "boobs" && slave.boobs >= 300) {
					r.push(`${He} 摸着 ${his} 的乳房，同时玩弄 ${his} 的乳头。`);
				} else if (slave.fetish === "boobs") {
					r.push(`${He}同时玩弄着${his}的乳头。`);
				} else if ((slave.fetish === "pregnancy") && slave.belly >= 1500) {
					r.push(`${He}同时抚摸着${his}腹部的曲线。`);
				}
			}
			r.push(`You occasionally`);
			if (slave.clit === 1) {
				r.push(`轻弹${his}较大的阴蒂，并用你的指尖摩擦它`);
			} else if (slave.clit === 2) {
				r.push(`轻弹${his}巨大的阴蒂，并用你的指尖摩擦它`);
			} else if (slave.clit > 1) {
				r.push(`轻弹${his}巨大的阴蒂，并用你的指尖摩擦它`);
			} else if (slave.chastityPenis) {
				r.push(`用手掌抚摸${his}的贞操笼`);
			} else if (canAchieveErection(slave)) {
				r.push(`轻抚 ${his} 阴茎并抚摸它`);
			} else if (slave.dick > 0) {
				r.push(`弹一弹 ${his} 软软的鸡巴，并用指尖揉搓它`);
			} else {
				r.push(`轻抚 ${his} 那漂亮的小阴蒂，并用指尖摩擦它`);
			}
			r.push(`当你的手靠近它时。随着 ${he} 越来越兴奋， ${he}`);
			if (hasAnyArms(slave)) {
				r.push(`轻轻抓住你的手腕，让${his}的手随着你的手一起移动。`);
			} else {
				r.push(`开始随着你的动作节奏移动 ${his} 的身体。`);
			}
			r.push(`${His} pussy juices`);
			if (hasAnyLegs(slave)) {
				r.push(`run down ${his} leg`);
			} else {
				r.push(`pool beneath ${him}`);
			}
			r.push(`当${he}开始发出明显的呻吟${hasAnyLegs(slave) ? `, gently clamping your hand between ${his} thighs` : ``}，同时你的手继续沿着${his}的小穴移动。${He}大声呻吟，${he}在性高潮的欢愉中颤抖。`);
			if (!hasAnyArms(slave) && !canTalk(slave)) {
				r.push(`${He}尽${his}所能向${his} ${App.Desc.eyesColor(slave)}表达爱意。`);
			} else if (!canTalk(slave)) {
				r.push(`${He}比划着表示${he}爱你。`);
			} else {
				r.push(
					Spoken(slave, `"我爱你，${Master}，"`),
					`${he} ${say}s 狂喜地。`
				);
			}
		} else if (slave.devotion > 20) {
			r.push(`${He} 没有评论就接受了你的命令，并将 ${his} 的处女阴部呈现在你面前，`);
			if (slave.scrotum > 0) {
				r.push(`将${his}的睾丸拨到一旁，并`);
			}
			if (canSee(slave)) {
				r.push(`带着些许不安注视着你的双手。`);
			} else {
				r.push(`紧张地期待你的触碰。`);
			}
			r.push(`${He} 在你沿着${his}轻轻描摹时倒吸一口气`);
			if (slave.labia === 1) {
				r.push(`lovely petals`);
			} else if (slave.labia === 2) {
				r.push(`prominent petals`);
			} else if (slave.labia > 1) {
				r.push(`huge labia`);
			}
			r.push(`你伸出指尖，沿着${his}的阴唇边缘上下拨弄，然后轻柔地用手指沿着内壁抚摸，起初缓慢，但逐渐加快动作的速度。你偶尔`);
			if (slave.clit === 1) {
				r.push(`轻弹${his}较大的阴蒂，并用你的指尖摩擦它`);
			} else if (slave.clit === 2) {
				r.push(`轻弹${his}巨大的阴蒂，并用你的指尖摩擦它`);
			} else if (slave.clit > 1) {
				r.push(`轻弹${his}巨大的阴蒂，并用你的指尖摩擦它`);
			} else if (slave.chastityPenis) {
				r.push(`用手掌抚摸${his}的贞操笼`);
			} else if (canAchieveErection(slave)) {
				r.push(`轻抚 ${his} 阴茎并抚摸它`);
			} else if (slave.dick > 0) {
				r.push(`弹一弹 ${his} 软软的鸡巴，并用指尖揉搓它`);
			} else {
				r.push(`轻抚 ${his} 那漂亮的小阴蒂，并用指尖摩擦它`);
			}
			r.push(`当你靠近它时。${His} 蜜汁`);
			if (hasAnyLegs(slave)) {
				r.push(`run down ${his} leg`);
			} else {
				r.push(`pool beneath ${him}`);
			}
			r.push(`当${he}开始呻吟时`);
			if (hasAnyArms(slave)) {
				r.push(`出声地，用${his}抓住你的手腕 ${hasBothArms(slave) ? `hands` : `hand`} tightly`);
			} else {
				r.push(`audibly`);
			}
			if (hasAnyLegs(slave)) {
				r.push(`并把 ${his} 的大腿紧紧夹在一起`);
			}
			r.push(`当你继续将手沿着${his}的阴蒂移动时。${He}呻吟着，${he}因达到高潮而颤抖，几乎感到尴尬。`);
			if (canSee(slave)) {
				r.push(`${He} 满怀期待地注视着你的眼睛。`);
			} else {
				r.push(`${He} 期待地喘着气，准备迎接更多。`);
			}
		} else if (slave.devotion >= -20) {
			r.push(`${He}显然不喜欢被你抚摸的想法。${His}的下唇因恐惧而颤抖，当${he}`);
			if (canSee(slave)) {
				r.push(`看着你的手朝${him}伸去。`);
			} else {
				r.push(`等着你的手触碰 ${him}。`);
			}
			r.push(`${He} 别无选择，只能`);
			if (slave.scrotum > 0) {
				r.push(`把 ${his} 的睾丸挪开，然后`);
			}
			r.push(`如果${he}想要避免惩罚就必须服从。${He}喘息着颤抖，当你轻轻抚摸${his}`);
			if (slave.labia === 1) {
				r.push(`lovely petals`);
			} else if (slave.labia === 2) {
				r.push(`prominent petals`);
			} else if (slave.labia > 1) {
				r.push(`huge labia`);
			} else {
				r.push(`cute labia`);
			}
			r.push(`你伸出指尖，沿着${his}的阴唇边缘上下拨弄，然后轻柔地用手指沿着内壁抚摸，起初缓慢，但逐渐加快动作的速度。你偶尔`);
			if (slave.clit === 1) {
				r.push(`轻弹${his}较大的阴蒂，并用你的指尖摩擦它`);
			} else if (slave.clit === 2) {
				r.push(`轻弹${his}巨大的阴蒂，并用你的指尖摩擦它`);
			} else if (slave.clit > 1) {
				r.push(`轻弹${his}巨大的阴蒂，并用你的指尖摩擦它`);
			} else if (slave.chastityPenis) {
				r.push(`用手掌抚摸${his}的贞操笼`);
			} else if (canAchieveErection(slave)) {
				r.push(`轻弹 ${his} 逐渐勃起的阴茎并抚摸它`);
			} else if (slave.dick > 0) {
				r.push(`弹一弹 ${his} 软软的鸡巴，并用指尖揉搓它`);
			} else {
				r.push(`轻抚 ${his} 那漂亮的小阴蒂，并用指尖摩擦它`);
			}
			r.push(`当你靠近它时。${His} 蜜汁`);
			if (hasAnyLegs(slave)) {
				r.push(`run down ${his} leg`);
			} else {
				r.push(`pool beneath ${him}`);
			}
			r.push(`当${he}开始呻吟时`);
			if (hasAnyArms(slave)) {
				r.push(`出声地，用${his}抓住你的手腕 ${hasBothArms(slave) ? `hands` : `hand`} tightly`);
			} else {
				r.push(`audibly`);
			}
			if (hasBothLegs(slave)) {
				r.push(`并把 ${his} 的大腿紧紧夹在一起`);
			}
			r.push(`当你继续沿着 ${his} 的阴蒂移动你的手时。${He} 呻吟着，${he} 在高潮中颤抖，显然对以 ${he} 失去控制的姿势结束感到尴尬。`);
		} else {
			r.push(`正如你所预料的，${he}拒绝让你去抚摸${himself}。当你提到一些替代方案时，${He}也如你所料无法抵抗你。${He}惊呼并颤抖着，当你轻柔地沿着${his}抚摸时。`);
			if (slave.labia === 1) {
				r.push(`lovely petals`);
			} else if (slave.labia === 2) {
				r.push(`prominent petals`);
			} else if (slave.labia > 1) {
				r.push(`huge labia`);
			} else {
				r.push(`cute labia`);
			}
			r.push(`用伸出的手指，沿着${his}阴唇的边缘上下拨弄，然后温柔地用手指轻抚内壁，起初缓慢，但逐渐加快动作的速度。`);
			if (hasAnyArms(slave)) {
				r.push(`${He}用${his} ${(hasBothArms(slave)) ? "hands" : "hand"}试图抓住你的手腕来阻止你，但${he}无法长时间阻止你的手移动。`);
			}
			r.push(`You occasionally`);
			if (slave.clit === 1) {
				r.push(`轻弹${his}较大的阴蒂，并用你的指尖摩擦它`);
			} else if (slave.clit === 2) {
				r.push(`轻弹${his}巨大的阴蒂，并用你的指尖摩擦它`);
			} else if (slave.clit > 1) {
				r.push(`轻弹${his}巨大的阴蒂，并用你的指尖摩擦它`);
			} else if (slave.chastityPenis) {
				r.push(`用手掌抚摸${his}的贞操笼`);
			} else if (canAchieveErection(slave)) {
				r.push(`轻弹 ${his} 不情愿勃起的阴茎并抚摸它`);
			} else if (slave.dick > 0) {
				r.push(`弹一弹 ${his} 软软的鸡巴，并用指尖揉搓它`);
			} else {
				r.push(`轻抚 ${his} 那漂亮的小阴蒂，并用指尖摩擦它`);
			}
			r.push(`当你的手靠近它时。${He}`);
			if (hasAnyArms(slave)) {
				r.push(`紧紧抓住你的手腕`);
				if (hasBothLegs(slave)) {
					r.push(`and`);
				}
			}
			if (hasBothLegs(slave)) {
				r.push(`将${his}的大腿紧紧夹在一起`);
			}
			if (!hasAnyArms(slave) && !hasBothLegs(slave)) {
				r.push(`有些不自在地扭动了一下`);
			}
			r.push(`当你继续沿着 ${his} 的阴道移动你的手时。 ${He} 在 ${he} 达到高潮时发出呜咽声，紧紧地抓着并羞耻地`);
			if (canSee(slave)) {
				r.push(`looking at`);
			} else {
				r.push(`facing`);
			}
			r.push(`你，当你停下手的动作时。`);
		}
	} else if (slave.fetish === Fetish.MINDBROKEN) {
		r.push(`像玩偶一样，${he}呆呆地一动不动，`);
		if (canSee(slave)) {
			r.push(`看着你的手朝${him}伸去`);
		} else {
			r.push(`waiting`);
		}
		r.push(`毫无真正的兴趣。你`);
		if (slave.balls >= 60) {
			r.push(`费力地把 ${his} 过大的睾丸推到一边，然后`);
		} else if (slave.balls >= 30) {
			r.push(`费力地托起${his}过大的睾丸，并`);
		} else if (slave.balls >= 14) {
			r.push(`用手掌托住${his}的一颗巨大睾丸，`);
		} else if (slave.balls >= 9) {
			r.push(`托住${his}巨大的睾丸，并`);
		} else if (slave.balls >= 5) {
			r.push(`把${his}的大睾丸抬到一边，并且`);
		} else if (slave.scrotum > 0) {
			r.push(`伸手到${his}下垂的阴囊下，并`);
		}
		r.push(`沿着${his}轻轻描摹`);
		if (slave.labia === 1) {
			r.push(`lovely petals`);
		} else if (slave.labia === 2) {
			r.push(`prominent petals`);
		} else if (slave.labia > 1) {
			r.push(`huge labia`);
		} else {
			r.push(`cute labia`);
		}
		r.push(`用你伸出的手指，在${his}的阴唇边缘上下拨弄，然后温柔地用手指沿着内壁轻轻摩擦，起初缓慢，但逐渐加快动作速度。你偶尔弹弄${his}`);
		if (slave.clit === 1) {
			r.push(`erect clit`);
		} else if (slave.clit === 2) {
			r.push(`large clit`);
		} else if (slave.clit > 1) {
			r.push(`massive clit`);
		} else if (slave.chastityPenis) {
			r.push(`${his} cage`);
		} else if (canAchieveErection(slave)) {
			r.push(`${his} erection`);
		} else if (slave.dick > 0) {
			r.push(`soft dick`);
		} else {
			r.push(`pretty little clit`);
		}
		r.push(`并用你的指尖摩擦它，当你的手靠近它时。除了阴道分泌物`);
		if (hasAnyLegs(slave)) {
			r.push(`顺着 ${his} 的腿流下，`);
		} else {
			r.push(`pooling beneath ${him},`);
		}
		r.push(`${he}没有反应。由于${he}心智已崩溃，${his}对你的回应纯粹是生理性的，你的行为对${him}的精神没有任何影响。你把这件玩具留给你的另一个奴隶去清洁和维护。`);
	} else if (isAmputee(slave)) {
		r.push(`由于${he}是四肢截肢者，${he}就归你当作人形手指玩具使用。当${he}无助地躺在那里时，你把双手移向`);
		if (slave.balls >= 60) {
			r.push(`${him} 并挣扎着把 ${his} 过大的睾丸推开。`);
		} else if (slave.balls >= 30) {
			r.push(`${him} 并费力地把 ${his} 过大的睾丸抬到一旁。`);
		} else if (slave.balls >= 14) {
			r.push(`${him} 用手掌托开 ${his} 的一只巨大睾丸让路。`);
		} else if (slave.balls >= 9) {
			r.push(`${him}，捧着 ${his} 巨大的睾丸把它们挡开。`);
		} else if (slave.balls >= 5) {
			r.push(`${him}，同时把 ${his} 硕大的睾丸抬到一旁。`);
		} else if (slave.scrotum > 0) {
			r.push(`${him}，过程中滑到 ${his} 下垂的阴囊下面。`);
		} else {
			r.push(`${him}.`);
		}
		r.push(`你轻轻沿着${his}抚摸`);
		if (slave.labia === 1) {
			r.push(`lovely petals`);
		} else if (slave.labia === 2) {
			r.push(`prominent petals`);
		} else if (slave.labia > 1) {
			r.push(`huge labia`);
		} else {
			r.push(`cute labia`);
		}
		r.push(`你伸出指尖，沿着${his}的阴唇边缘上下拨弄，然后轻柔地用手指沿着内壁抚摸，起初缓慢，但逐渐加快动作的速度。你偶尔`);
		if (slave.clit === 1) {
			r.push(`轻弹${his}较大的阴蒂，并用你的指尖摩擦它`);
		} else if (slave.clit === 2) {
			r.push(`轻弹${his}巨大的阴蒂，并用你的指尖摩擦它`);
		} else if (slave.clit > 1) {
			r.push(`轻弹${his}巨大的阴蒂，并用你的指尖摩擦它`);
		} else if (slave.chastityPenis) {
			r.push(`用手掌抚摸${his}的贞操笼`);
		} else if (canAchieveErection(slave)) {
			r.push(`轻抚 ${his} 阴茎并抚摸它`);
		} else if (slave.dick > 0) {
			r.push(`弹一弹 ${his} 软软的鸡巴，并用指尖揉搓它`);
		} else {
			r.push(`轻抚 ${his} 那漂亮的小阴蒂，并用指尖摩擦它`);
		}
		r.push(`当你的手靠近它时。很快 ${he} 在一阵高潮中颤抖，`);
		if (canSee(slave)) {
			r.push(`looking at`);
		} else {
			r.push(`facing`);
		}
		r.push(`你停下移动的手时发出的声音。你把你的玩具留给你的其他奴隶之一去清洁和维护。`);
	} else if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishStrength > 60 && slave.fetishKnown === 1) {
		r.push(`${He} 谦卑地走过来，微微露出一副顺从的微笑，并将 ${his} 的阴道指向你${(slave.scrotum > 0) ? `, shifting ${his} balls out of the way and` : ``}. You gently trace along ${his}`);
		if (slave.labia === 1) {
			r.push(`lovely petals`);
		} else if (slave.labia === 2) {
			r.push(`prominent petals`);
		} else if (slave.labia > 1) {
			r.push(`huge labia`);
		} else {
			r.push(`cute labia`);
		}
		r.push(`你伸出指尖，沿着${his}的阴唇边缘上下拨弄，然后轻柔地用手指沿着内壁抚摸，起初缓慢，但逐渐加快动作的速度。你偶尔`);
		if (slave.clit === 1) {
			r.push(`轻弹${his}较大的阴蒂，并用你的指尖摩擦它`);
		} else if (slave.clit === 2) {
			r.push(`轻弹${his}巨大的阴蒂，并用你的指尖摩擦它`);
		} else if (slave.clit > 1) {
			r.push(`轻弹${his}巨大的阴蒂，并用你的指尖摩擦它`);
		} else if (slave.chastityPenis) {
			r.push(`用手掌抚摸${his}的贞操笼`);
		} else if (canAchieveErection(slave)) {
			r.push(`轻抚 ${his} 阴茎并抚摸它`);
		} else if (slave.dick > 0) {
			r.push(`弹一弹 ${his} 软软的鸡巴，并用指尖揉搓它`);
		} else {
			r.push(`轻抚 ${his} 那漂亮的小阴蒂，并用指尖摩擦它`);
		}
		r.push(`当你的手靠近它时。${He}恳求你不要停下，${he}`);
		if (canSee(slave)) {
			r.push(`直视你的眼睛`);
		} else {
			r.push(`faces`);
		}
		r.push(`期待地，${he} 在一阵高潮中颤抖。`);
	} else if (slave.devotion < -20) {
		r.push(`${He}试图拒绝，于是你把不听话的奴隶按倒`);
		if (canStand(slave)) {
			r.push(`over your desk`);
		}
		r.push(`当你的手移向${him}时。你轻轻地`);
		if (slave.scrotum > 0) {
			r.push(`把 ${his} 的睾丸挪开，然后`);
		}
		r.push(`trace along ${his}`);
		if (slave.labia === 1) {
			r.push(`lovely petals`);
		} else if (slave.labia === 2) {
			r.push(`prominent petals`);
		} else if (slave.labia > 1) {
			r.push(`huge labia`);
		} else {
			r.push(`cute labia`);
		}
		r.push(`用你伸出的手指，在 ${his} 的阴唇边缘上下拨弄，然后轻轻地用指尖沿着内壁温柔抚摸，开始时缓慢，但逐渐加快动作的速度。${He}`);
		if (hasAnyArms(slave)) {
			r.push(`grabs your wrist`);
		} else {
			r.push(`twists and turns`);
		}
		r.push(`试图阻止你，但${he}无法做到。你偶尔`);
		if (slave.clit === 1) {
			r.push(`轻弹${his}较大的阴蒂，并用你的指尖摩擦它`);
		} else if (slave.clit === 2) {
			r.push(`轻弹${his}巨大的阴蒂，并用你的指尖摩擦它`);
		} else if (slave.clit > 1) {
			r.push(`轻弹${his}巨大的阴蒂，并用你的指尖摩擦它`);
		} else if (slave.chastityPenis) {
			r.push(`用手掌抚摸${his}的贞操笼`);
		} else if (canAchieveErection(slave)) {
			r.push(`轻弹 ${his} 不情愿勃起的阴茎并抚摸它`);
		} else if (slave.dick > 0) {
			r.push(`弹一弹 ${his} 软软的鸡巴，并用指尖揉搓它`);
		} else {
			r.push(`轻抚 ${his} 那漂亮的小阴蒂，并用指尖摩擦它`);
		}
		r.push(`当你的手靠近时，尽管${his}努力地拉扯你。${He}咬住${his}的嘴唇，但${he}忍不住呻吟，${he}在高潮中颤抖。${He}`);
		if (canSee(slave)) {
			r.push(`looks at you`);
		} else {
			r.push(`faces`);
		}
		r.push(`羞愧地停下了手。`);
	} else if (slave.devotion <= 20) {
		r.push(`${He} obeys silently,`);
		if (canStand(slave)) {
			r.push(`standing`);
		} else {
			r.push(`resting`);
		}
		r.push(`在你面前，你把手伸向${him}。你轻轻地`);
		if (slave.scrotum > 0) {
			r.push(`把 ${his} 的睾丸挪开，然后`);
		}
		r.push(`trace along ${his}`);
		if (slave.labia === 1) {
			r.push(`lovely petals`);
		} else if (slave.labia === 2) {
			r.push(`prominent petals`);
		} else if (slave.labia > 1) {
			r.push(`huge labia`);
		} else {
			r.push(`cute labia`);
		}
		r.push(`你伸出指尖，沿着${his}的阴唇边缘上下拨弄，然后轻柔地用手指沿着内壁抚摸，起初缓慢，但逐渐加快动作的速度。你偶尔`);
		if (slave.clit === 1) {
			r.push(`轻弹${his}较大的阴蒂，并用你的指尖摩擦它`);
		} else if (slave.clit === 2) {
			r.push(`轻弹${his}巨大的阴蒂，并用你的指尖摩擦它`);
		} else if (slave.clit > 1) {
			r.push(`轻弹${his}巨大的阴蒂，并用你的指尖摩擦它`);
		} else if (slave.chastityPenis) {
			r.push(`用手掌抚摸${his}的贞操笼`);
		} else if (canAchieveErection(slave)) {
			r.push(`轻弹 ${his} 逐渐勃起的阴茎并抚摸它`);
		} else if (slave.dick > 0) {
			r.push(`弹一弹 ${his} 软软的鸡巴，并用指尖揉搓它`);
		} else {
			r.push(`轻抚 ${his} 那漂亮的小阴蒂，并用指尖摩擦它`);
		}
		r.push(`当你的手靠近它时。${He}`);
		if (canSee(slave)) {
			r.push(`直视你的眼睛`);
		} else {
			r.push(`faces you`);
		}
		r.push(`furtively while ${he}`);
		if (hasAnyArms(slave)) {
			r.push(`用${his}的手抓住你的手腕`);
			if (hasBothLegs(slave)) {
				r.push(`and`);
			}
		}
		if (hasBothLegs(slave)) {
			r.push(`将${his}双腿并拢夹紧`);
		}
		if (!hasAnyArms(slave) && !hasBothLegs(slave)) {
			r.push(`squirms a little`);
		}
		r.push(`当 ${he} 咬牙切齿并因高潮而颤抖时，${He} 忠实地`);
		if (canSee(slave)) {
			r.push(`looks at you`);
		} else {
			r.push(`faces`);
		}
		r.push(`当你停下手上的动作时。`);
	} else {
		r.push(`${He} devotedly`);
		if (canMove(slave)) {
			r.push(`走过来，给了你一个充满激情的吻。${He}`);
		}
		r.push(`smiles${(slave.scrotum > 0) ? `, shifts ${his} balls to the side,` : ``}，并将 ${his} 的阴部朝向你。你轻轻沿着 ${his} 描摹`);
		if (slave.labia === 1) {
			r.push(`lovely petals`);
		} else if (slave.labia === 2) {
			r.push(`prominent petals`);
		} else if (slave.labia > 1) {
			r.push(`huge labia`);
		} else {
			r.push(`cute labia`);
		}
		r.push(`你伸出指尖，沿着${his}的阴唇边缘上下拨弄，然后轻柔地用手指沿着内壁抚摸，起初缓慢，但逐渐加快动作的速度。你偶尔`);
		if (slave.clit === 1) {
			r.push(`轻弹${his}较大的阴蒂，并用你的指尖摩擦它`);
		} else if (slave.clit === 2) {
			r.push(`轻弹${his}巨大的阴蒂，并用你的指尖摩擦它`);
		} else if (slave.clit > 1) {
			r.push(`轻弹${his}巨大的阴蒂，并用你的指尖摩擦它`);
		} else if (slave.chastityPenis) {
			r.push(`用手掌抚摸${his}的贞操笼`);
		} else if (canAchieveErection(slave)) {
			r.push(`轻抚 ${his} 阴茎并抚摸它`);
		} else if (slave.dick > 0) {
			r.push(`弹一弹 ${his} 软软的鸡巴，并用指尖揉搓它`);
		} else {
			r.push(`轻抚 ${his} 那漂亮的小阴蒂，并用指尖摩擦它`);
		}
		r.push(`当你的手靠近它时。${He}`);
		if (hasAnyLegs(slave)) {
			r.push(`挤压${his}的大腿${hasBothLegs(slave) ? `s` : ``}`);
		} else {
			r.push(`pushes`);
		}
		r.push(`轻轻抵着你的手，随着${he}发出高潮的愉悦呻吟和颤抖。${He}`);
		if (canSee(slave)) {
			r.push(`looks at you`);
		} else {
			r.push(`faces`);
		}
		r.push(`passionately as you stop moving your hand.`);
	}
	App.Events.addParagraph(node, r);
	return node;
};
