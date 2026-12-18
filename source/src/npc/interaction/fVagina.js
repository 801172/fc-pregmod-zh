/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fVagina = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He, His,
		he, his, him, himself, girl
	} = getPronouns(slave);

	const hands = hasBothArms(slave) ? 'hands' : 'hand';

	r.push(`你把${him}叫过来，以便你能`);
	if (slave.vagina >= 10) {
		r.push(`轻挠${his}洞穴般的孔洞。`);
	} else if (slave.vagina > 3) {
		r.push(`使用 ${his} 张开的阴道。`);
	} else if (slave.vagina === 3) {
		r.push(`操 ${his} 松弛的阴道。`);
	} else if (slave.vagina === 2) {
		r.push(`操 ${his} 妓女般的阴道。`);
	} else if (slave.vagina === 1) {
		r.push(`操 ${his} 紧缩的阴道。`);
	} else if (slave.vagina === 0) {
		r.push(`take ${his} virginity.`);
	}

	if (slave.vaginaTat === "tribal patterns") {
		r.push(`${his}腹部上的纹身确实吸引了不少目光。`);
	} else if (slave.vaginaTat === "scenes") {
		r.push(`${his}腹部的纹身很好地表明了你打算对${him}做什么。`);
	} else if (slave.vaginaTat === "degradation") {
		r.push(`毕竟，${his}腹部的纹身就是在邀请你。`);
	} else if (slave.vaginaTat === "lewd crest") {
		r.push(`${his}腹部的纹章大肆宣扬放荡，并恳求你使用${him}。`);
	}

	if (slave.devotion <= 20) {
		if (slave.clit === 1 && slave.foreskin) {
			r.push(`${His} 的大阴蒂从其罩子下探出头来。`);
		} else if (slave.clit === 2) {
			r.push(`${His}巨大的阴蒂很难被忽视。`);
		} else if (slave.clit > 2) {
			r.push(`${His}假阴茎大小的阴蒂是柔软的。`);
		}
		if (slave.labia === 1) {
			r.push(`${His} 可爱的花瓣相当诱人。`);
		} else if (slave.labia === 2) {
			r.push(`${His}的突出花瓣十分诱人。`);
		} else if (slave.labia > 2) {
			r.push(`${His}的阴唇很大，进入时会稍有阻碍。`);
		}
		if (slave.vaginaLube > 1) {
			r.push(`${He} 可能并不想要，但这不妨碍 ${his} 的阴道因为你而变得湿润。`);
		}
	} else {
		if (slave.clit === 1 && slave.foreskin) {
			r.push(`${His} 的大而坚硬的阴蒂从其包皮下探出头来。`);
		} else if (slave.clit === 2) {
			r.push(`${His} 巨大而坚硬的阴蒂难以忽视。`);
		} else if (slave.clit > 2) {
			r.push(`${His} 假阴茎大小的阴蒂因兴奋而肿胀。`);
		}
		if (slave.labia === 1) {
			r.push(`${His}娇美的花瓣因兴奋而湿润。`);
		} else if (slave.labia === 2) {
			r.push(`${His} 显眼的花瓣上泛着兴奋的光泽。`);
		} else if (slave.labia > 2) {
			r.push(`${His} 巨大的阴唇几乎滴着兴奋的液体。`);
		}
		if (slave.vaginaLube > 1) {
			r.push(`为了准备接受你，一股稳定的润滑液从${his}的阴道中渗出。`);
		}
	}

	if (slave.piercing.vagina.weight > 1) {
		if (slave.vagina !== -1) {
			r.push(`${His}的穿刺嘴唇和阴蒂变得${him}又湿又滑。`);
		}
		if (slave.dick !== 0) {
			r.push(`金属在${his}的阴茎上闪闪发光。`);
		}
	} else if (slave.piercing.vagina.weight === 1) {
		if (slave.vagina !== -1) {
			r.push(`${His} 穿孔的阴蒂有 ${him} 湿润而美好。`);
		}
		if (slave.dick !== 0) {
			r.push(`金属在${his}阴茎的头部闪闪发光。`);
		}
	}
	let fPosition;
	let fSpeed;
	if (V.PC.pregMood === 2 && V.PC.preg >= 28) {
		fPosition = either(50, 50, 50, 90);
		fSpeed = 90;
	} else if (V.PC.pregMood === 1 && V.PC.preg >= 28) {
		fPosition = random(1, 40);
		fSpeed = 10;
	} else if (V.PC.belly >= 3000) {
		fPosition = random(1, 80);
		fSpeed = random(1, 75);
	} else {
		fPosition = random(1, 100);
		fSpeed = random(1, 100);
	}

	if (canMove(slave) && slave.fetish !== Fetish.MINDBROKEN) {
		r.push(`你决定去和${him}发生性关系`);
		if (fPosition <= 20) {
			r.push(`以传教士体位`);
			if (slave.bellyPreg >= 600000) {
				r.push(r.pop() + `, 一个由于${his}巨大的怀孕而颇具挑战性的姿势。`);
			} else if (slave.belly >= 600000) {
				r.push(r.pop() + `, 一个由于 ${his} 庞大的胃部而具有挑战性的姿势。`);
			} else if (slave.bellyPreg >= 300000) {
				r.push(r.pop() + `, 一个由于 ${his} 巨大的怀孕而困难的姿势。`);
			} else if (slave.belly >= 300000) {
				r.push(r.pop() + `, 一个由于 ${his} 巨大的胃部而困难的姿势。`);
			} else if (slave.belly+V.PC.belly >= 20000 && slave.belly >= 1500 && V.PC.belly >= 1500) {
				r.push(r.pop() + `, 一个位置，将因你们圆润的中段尺寸而变得困难。`);
			} else {
				r.push(r.pop() + `.`);
			}
			r.push(`你让 ${him} 躺到书桌旁的沙发上。`);
		} else if (fPosition <= 40) {
			r.push(`以女上位姿势`);
			if (slave.bellyPreg >= 600000) {
				r.push(r.pop() + `, 一个位置，将用${his}巨大的怀孕状态将你窒息。`);
			} else if (slave.belly >= 600000) {
				r.push(r.pop() + `, 一个位置，将用${his}巨大的胃部将你窒息。`);
			} else if (slave.bellyPreg >= 300000) {
				r.push(r.pop() + `, 一个位置，可以让你在与${him}交配时撩拨${his}巨大的怀孕肚子。`);
			} else if (slave.belly >= 300000) {
				r.push(r.pop() + `, 一个位置，可以让你在与${him}交配时撩拨${his}巨大的腹部。`);
			} else if (slave.belly+V.PC.belly >= 20000 && slave.belly >= 1500 && V.PC.belly >= 1500) {
				r.push(r.pop() + `, 一个位置，由于你们圆润的中段结合在一起，会显得很尴尬。`);
			} else {
				r.push(r.pop() + `.`);
			}
			r.push(`你躺在办公桌旁的沙发上，让${him}跨坐在你身上，面向你。`);
		} else if (fPosition <= 60) {
			r.push(`后入式。你让${him}以${his}的姿势趴在办公桌旁的沙发上`);
			if (hasAnyArms(slave)) {
				r.push(hasBothArms(slave) ? `hands` : `hand`);
				if (hasAnyLegs(slave)) {
					r.push(`and`);
				}
			}
			if (hasAnyLegs(slave)) {
				r.push(hasBothLegs(slave) ? `knees` : `knee`);
			}
			r.push(r.pop() + `.`);
			if (slave.bellyPreg >= 600000) {
				r.push(`当${he}费力地想挤上沙发时，你让${him}干脆靠在${his}巨大的孕肚上。`);
			} else if (slave.belly >= 600000) {
				r.push(`当${he}费力地想挤上沙发时，你让${him}干脆靠在${his}巨大的肚子上。`);
			} else if (slave.bellyPreg >= 300000) {
				r.push(`一种因 ${his} 巨大的孕肚而让 ${his} 臀部高高翘起的姿势。`);
			} else if (slave.belly >= 300000) {
				r.push(`一种因 ${his} 巨大的肚子而让 ${his} 臀部高高翘起的姿势。`);
			}
			if (V.PC.belly >= 5000) {
				r.push(`${His} 的背部正好能让你怀孕的腹部好好倚靠休息。`);
			}
		} else if (fPosition <= 80) {
			r.push(`以反向女牛仔的体位`);
			if (slave.bellyPreg >= 600000) {
				r.push(r.pop() + `, 一个位置，对 ${his} 庞大的怀孕来说会更舒适，而且不会因它的重量而压垮你。`);
			} else if (slave.belly >= 600000) {
				r.push(r.pop() + `, 一个位置，对 ${his} 庞大的肚子来说会更舒适，而且不会因它的重量而压垮你。`);
			} else if (slave.bellyPreg >= 300000) {
				r.push(r.pop() + `, 一个位置，对 ${his} 巨大的怀孕来说会更舒适。`);
			} else if (slave.belly >= 300000) {
				r.push(r.pop() + `，一个对${his}巨大的肚子来说会更舒服的位置。`);
			} else {
				r.push(r.pop() + `.`);
			}
			r.push(`你躺在书桌旁的沙发上，让${him}背对着你跨坐在你身上。`);
		} else {
			r.push(`以独轮车姿势。你叫${him}到书桌旁的沙发上，站在${him}旁边，把${his}的双腿抬到空中。`);
			if (slave.bellyPreg >= 600000) {
				r.push(`${His}的孕肚巨大无比，即使你抱着${him}时也垂到地面，省去了你承受其重量的麻烦。`);
			} else if (slave.belly >= 600000) {
				r.push(`${His}的肚子巨大无比，即使你抱着${him}时也垂到地面，省去了你承受其重量的麻烦。`);
			} else if (slave.bellyPreg >= 300000) {
				r.push(`你希望支撑${his}硕大的孕肚时别拉伤了什么。`);
			} else if (slave.belly >= 300000) {
				r.push(`你希望托着 ${his} 巨大的肚子时别拉伤哪里。`);
			}
		}
	}

	if (slave.vagina === 0 && canDoVaginal(slave)) {
		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`${He} 愚蠢地接受你的命令，并将 ${his} 处女阴部呈现在你面前以供破处${(V.PC.dick === 0) ? `, 漫不经心地看着你戴上假阳具` : ``}. 由于 ${he} 已经精神崩溃，<span class="virginity loss"> 失去 ${his} 的童贞 </span> 除了 ${his} 的阴道之外，对 ${him} 的任何部位都没有影响。`);
		} else if (slave.devotion > 20) {
			r.push(`${He}默不作声地接受你的命令，并将${his}的处女阴部呈现在你面前以供破处${(V.PC.dick === 0) ? `, 看着你戴上假阳具，带着几分忐忑` : ``}。你轻柔地滑入${his}的阴道，然后逐渐加大抽插${him}的力度。不久，${he}便在你猛烈的撞击下大声呻吟。由于${he}已经被彻底征服，这次与${his}${getWrittenTitle(slave)}<span class="devotion inc">的新结合增强了${his}对你的虔诚。</span><span class="virginity loss">${His}的阴道已经被开发。</span>${He}期待着${his}的阴道再次被你操干。`);
			slave.devotion += 10;
		} else if (slave.devotion >= -20) {
			r.push(`${He}显然很不高兴把${his}的珍贵明珠输给了你；这大概不是${he}想象中的${his}第一次真正性爱的样子。`);
			if (V.PC.dick === 0) {
				r.push(`${His} 下唇因恐惧而颤抖，看着 ${he} 你戴上 strapon 并移动去 fuck ${his} 的处女洞。`);
			}
			r.push(`You gently ease into ${his} 小穴，然后逐渐加大抽插的力度 ${him}. 不久之后, ${he}'s moaning as you pound away. Nevertheless, this new connection with ${his} ${getWrittenTitle(slave)} <span class="devotion inc">increases ${his} devotion to you.</span> <span class="virginity loss">${His} pussy has been broken in,</span> and ${he} is <span class="trust dec">fearful</span> 那种性爱仍将继续痛苦下去。`);
			slave.devotion += 4;
			slave.trust -= 4;
		} else {
			r.push(`正如你所料，${he} 拒绝把 ${his} 的童贞交给你。而正如你所预想的，${he} 无法抗拒你。${He} 哭着`);
			if (V.PC.dick === 0) {
				r.push(`your strap-on`);
			} else {
				r.push(`your cock`);
			}
			r.push(`opens ${his} fresh, tight hole. You force your way into ${his} pussy and continue thrusting into ${him}. ${He} sobs and cries with horror as you pound away. The rape <span class="devotion dec">decreases ${his} devotion to you.</span> <span class="virginity loss">${His} pussy has been broken in,</span> and ${he} <span class="trust dec">fears further abuse.</span>`);
			slave.devotion -= 4;
			slave.trust -= 4;
		}
		slave.vagina++;
	} else if (slave.fetish === Fetish.MINDBROKEN) {
		r.push(`自从 ${his} mind is gone, ${he}'s yours to use as a human sex doll. You throw ${him} 俯身靠在沙发上，用……自娱 ${him} for a while; ${his} body retains its instinctual responses, at least. You finish inside ${him} 然后把你的玩物留给其他奴隶去清理和维护。`);
	} else if (isAmputee(slave)) {
		r.push(`既然${he}是四肢截肢者，${he}就归你当作人类性玩具使用。你设定${him}`);
		if (V.PC.dick !== 0) {
			if (slave.belly >= 300000) {
				r.push(`在${his}巨大的肚子上，以及`);
				if (fSpeed > 75) {
					r.push(`狠狠地 fucking ${him}，`);
				} else if (fSpeed > 50) {
					r.push(`fuck ${him} 坚定而有力地，`);
				} else if (fSpeed > 25) {
					r.push(`fuck ${him} 稳定而有控制地，`);
				} else {
					r.push(`温柔地 fucking ${him}，`);
				}
				r.push(`一边动作，一边用双臂控制着${him}。`);
			} else {
				r.push(`在你的阴茎上滑动 ${him} 上下，`);
				if (fSpeed > 75) {
					r.push(`hard and fast,`);
				} else if (fSpeed > 50) {
					r.push(`firmly and vigorously,`);
				} else if (fSpeed > 25) {
					r.push(`steadily and controlled,`);
				} else {
					r.push(`slowly and tenderly,`);
				}
				r.push(`用双臂控制住 ${him}。`);
			}
			if (slave.dick > 0) {
				if (slave.chastityPenis === 1) {
					r.push(`${His} 的阴茎贞洁装置将 ${his} 无用的阴蒂挡在一边。`);
				} else if (!canAchieveErection(slave)) {
					r.push(`当你把 ${him} 当作无助的阴茎外套使用时，${his}`);
					if (slave.dick < 7) {
						r.push(`疲软的鸡巴晃来晃去，无人理会。`);
					} else {
						r.push(`巨大的阴茎软塌塌地垂在你身上，再也无法勃起。`);
					}
				} else {
					r.push(`当你把${him}当作无助的鸡巴夹克使用时，你的抽插让${his}的鸡巴持续坚硬。`);
				}
			}
			r.push(`你在${him}体内射完后，把你的玩物留给另一个奴隶去清洁和维护。`);
		} else {
			r.push(`在沙发上跨坐在 ${his} 的臀部上，你的湿漉漉的阴道已经迫不及待`);
			if (fSpeed > 75) {
				r.push(`硬邦邦地抵着${him}。你用力地磨蹭`);
			} else if (fSpeed > 50) {
				r.push(`紧紧抵住${him}。你用力研磨`);
			} else if (fSpeed > 25) {
				r.push(`顶着 ${him}。你稳定地磨蹭着`);
			} else {
				r.push(`轻轻地贴着${him}。你缓缓地磨蹭`);
			}
			r.push(`在 ${his} 无助的身体上，使用 ${him} 作为活生生的西比安，直到 ${his} 的温暖和运动让你达到高潮。`);
		}
	} else if (tooBigBelly(slave)) {
		r.push(`你让${him}趴在沙发上安顿下来。这个姿势通过${his}巨大的肚子的重量将${him}压住，把${his}的脸埋进垫子中，并让${his}的屁股保持在理想的插入位置。${His}的肚子起到了锚点的作用，让你可以以${him}的狗式姿势进行，而${him}几乎不需要做任何贡献。这个姿势完全掩盖了${his}的反应，除了随着你动作，${his}鼓胀的肚子在${his}的躯干两侧来回晃动的节奏感。`);
		if (fSpeed > 75) {
			r.push(`又重又快地捶打${him}。`);
		} else if (fSpeed > 50) {
			r.push(`用力而猛烈地捶打${him}。`);
		} else if (fSpeed > 25) {
			r.push(`fuck ${him} steadily.`);
		} else {
			r.push(`温柔地 fucking ${him}。`);
		}
	} else if (tooBigBreasts(slave)) {
		r.push(`你让${him}趴在沙发上安顿下来。这个姿势通过${his}巨大的乳房的重量将${him}压住，把${his}的脸埋进垫子中。${His}的乳房起到了锚点的作用，让你可以以${him}的狗式姿势进行，而${him}几乎不需要做任何贡献。这个姿势完全掩盖了${his}的反应，除了随着你动作，乳房的肉团从${his}的躯干两侧突出并有节奏地晃动。`);
		if (fSpeed > 75) {
			r.push(`又重又快地捶打${him}。`);
		} else if (fSpeed > 50) {
			r.push(`用力而猛烈地捶打${him}。`);
		} else if (fSpeed > 25) {
			r.push(`fuck ${him} steadily.`);
		} else {
			r.push(`温柔地 fucking ${him}。`);
		}
	} else if (tooBigButt(slave)) {
		r.push(`你让${him}躺在沙发上，面朝上。这个姿势用${his}巨大的臀部重量压住${him}，使${him}陷入垫子中。${His}的臀部作为锚点，让你可以以传教士姿势与${him}交合，而${him}几乎没有任何参与。这让你能清楚地看到${his}的反应，以及随着你动作，${his}臀部两侧突出的臀肉有节奏地晃动。`);
		if (fSpeed > 75) {
			r.push(`又重又快地捶打${him}。`);
		} else if (fSpeed > 50) {
			r.push(`用力而猛烈地捶打${him}。`);
		} else if (fSpeed > 25) {
			r.push(`fuck ${him} steadily.`);
		} else {
			r.push(`温柔地 fucking ${him}。`);
		}
	} else if (tooBigBalls(slave)) {
		r.push(`你让${him}趴在沙发上，狗仔式。这个姿势用${his}巨大的睾丸重量压住${him}。${His}的睾丸作为锚点，让你可以以狗仔式与${him}交合，而不用担心被${his}巨大的睾丸击中。这个姿势让${his}的睾丸完全静止地躺在沙发上，因此你不用担心它们会妨碍你。`);
		if (fSpeed > 75) {
			r.push(`又重又快地捶打${him}。`);
		} else if (fSpeed > 50) {
			r.push(`用力而猛烈地捶打${him}。`);
		} else if (fSpeed > 25) {
			r.push(`fuck ${him} steadily.`);
		} else {
			r.push(`温柔地 fucking ${him}。`);
		}
	} else if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishStrength > 60 && slave.fetishKnown === 1 && V.PC.dick !== 0) {
		r.push(`${He}走过来，带着一丝顺从的微笑，为你张开${himself}。在${he}摆好姿势后，你在书桌旁的沙发上要了${him}。`);
		if (fPosition <= 20) { // missionary
			if (slave.bellyPreg >= 600000) {
				if (V.PC.belly >= 5000) {
					r.push(`你不得不抬起${his}沉重的孕身，从${his}宽大的腹部下方钻过去，摆好插入的姿势。由于你自己的孕肚挡着，这个动作很复杂，但一旦成功进入，你就把头靠在${his}隆起的肚子上，在抽送时感受里面的胎动`);
					if (fSpeed > 75) {
						r.push(`hard and fast`);
					} else if (fSpeed > 50) {
						r.push(`firmly and vigorously`);
					} else if (fSpeed > 25) {
						r.push(`steadily`);
					} else {
						r.push(`slowly and tenderly`);
					}
					r.push(`into ${him};`);
				} else {
					r.push(`你不得不使劲抬起${his}沉重的孕体，再钻到${his}宽大的腰腹下方，摆好插入的姿势。但一旦就位，你便把头靠在${his}隆起的肚子上，一边挺动一边感受里面的胎动`);
					if (fSpeed > 75) {
						r.push(`hard and fast`);
					} else if (fSpeed > 50) {
						r.push(`firmly and vigorously`);
					} else if (fSpeed > 25) {
						r.push(`steadily`);
					} else {
						r.push(`slowly and tenderly`);
					}
					r.push(`into ${him};`);
				}
			} else if (slave.belly >= 600000) {
				if (V.PC.belly >= 5000) {
					r.push(`你必须抬起${his}沉重的身体，钻到${his}宽大的腹部下方，摆好插入的姿势。你自己怀孕隆起的肚子挡着路，这让动作很复杂，但一旦你成功进入，就把头靠在${his}巨大的肚皮上，感受你的`);
					if (fSpeed > 75) {
						r.push(`fast, hard`);
					} else if (fSpeed > 50) {
						r.push(`vigorous, firm`);
					} else if (fSpeed > 25) {
						r.push(`steady`);
					} else {
						r.push(`slow, tender`);
					}
					r.push(`抽送贯穿${him}；`);
				} else {
					r.push(`你得把${his}沉重的身体抬起来，钻到${his}宽大的腹部下方，摆好插入的姿势。但一旦坐定，你就把头靠在${his}巨大的肚子上，感受到你的`);
					if (fSpeed > 75) {
						r.push(`fast, hard`);
					} else if (fSpeed > 50) {
						r.push(`vigorous, firm`);
					} else if (fSpeed > 25) {
						r.push(`steady`);
					} else {
						r.push(`slow, tender`);
					}
					r.push(`抽送贯穿${him}；`);
				}
			} else if (slave.bellyPreg >= 300000) {
				r.push(`你必须抬起${his}沉重的孕身，调整姿势以便插入。但一旦骑上去，你就把头靠在${his}隆起的肚子上，在抽送时感受里面的动静`);
				if (fSpeed > 75) {
					r.push(`hard and fast`);
				} else if (fSpeed > 50) {
					r.push(`firmly and vigorously`);
				} else if (fSpeed > 25) {
					r.push(`steadily`);
				} else {
					r.push(`slowly and tenderly`);
				}
				r.push(`into ${him};`);
			} else if (slave.belly >= 300000) {
				r.push(`你不得不使劲抬起${his}沉重的身体，摆好插入的姿势。但一旦骑上去，你就把头靠在${his}巨大的腹部上，感受到你的……的力道`);
				if (fSpeed > 75) {
					r.push(`fast, hard`);
				} else if (fSpeed > 50) {
					r.push(`vigorous, firm`);
				} else if (fSpeed > 25) {
					r.push(`steady`);
				} else {
					r.push(`slow, tender`);
				}
				r.push(`抽送贯穿${him}；`);
			} else {
				r.push(`${He}将${his}的躯干搂向你，并且`);
				if (slave.belly+V.PC.belly >= 20000 && slave.belly >= 1500 && V.PC.belly >= 1500) {
					r.push(`你们的肚子淫荡地互相顶凸着；`);
				} else if (slave.belly >= 5000) {
					r.push(`把${his}的腹部贴上你的肚子；`);
				} else if (V.PC.belly >= 5000) {
					r.push(`把你的肚子贴进${his}的腹部；`);
				} else if (V.PC.boobs >= 1400) {
					r.push(`${his} 乳房压在你自己的巨大乳房上，`);
					if (V.PC.boobsImplant/V.PC.boobs >= .60) {
						r.push(`hard`);
					} else {
						r.push(`soft`);
					}
					r.push(`breasts;`);
				} else if (V.PC.boobs >= 1200) {
					r.push(`${his} 乳房压在你自己的巨大乳房上，`);
					if (V.PC.boobsImplant/V.PC.boobs >= .60) {
						r.push(`firm`);
					} else {
						r.push(`soft`);
					}
					r.push(`breasts;`);
				} else if (V.PC.boobs >= 1000) {
					r.push(`${his} 胸部紧贴着你的大`, perky` : ``} breasts;`);
				} else if (V.PC.boobs >= 800) {
					r.push(`${his} 的乳房压在你丰腴的乳房上；`);
				} else if (V.PC.boobs >= 650) {
					r.push(`${his} 乳房压在你自己的乳房上；`);
				} else if (V.PC.boobs >= 500) {
					r.push(`${his} 的乳房压在你普通的乳房上；`);
				} else if (V.PC.boobs >= 300) {
					r.push(`${his}的乳房紧贴着你小小的乳房；`);
				} else if (V.PC.title === 0) {
					r.push(`${his} 乳房压在你的平坦乳房上；`);
				} else {
					r.push(`${his} 的乳房紧贴着你的胸部；`);
				}
			}
		} else if (fPosition <= 40) { // cowgirl
			if (slave.bellyPreg >= 600000) {
				r.push(`你挺动着，双臂环住${his}那无比硕大的孕腹`);
				if (fSpeed > 75) {
					r.push(`hard and fast`);
				} else if (fSpeed > 50) {
					r.push(`firmly and vigorously`);
				} else if (fSpeed > 25) {
					r.push(`steadily`);
				} else {
					r.push(`slowly and tenderly`);
				}
				r.push(`进入 ${him}，享受大量身体在你脸上扭动摩擦的感觉；`);
			} else if (slave.belly >= 600000) {
				r.push(`你挺动着，双臂环住${his}那无比硕大的肚子`);
				if (fSpeed > 75) {
					r.push(`hard and fast`);
				} else if (fSpeed > 50) {
					r.push(`firmly and vigorously`);
				} else if (fSpeed > 25) {
					r.push(`steadily`);
				} else {
					r.push(`slowly and tenderly`);
				}
				r.push(`进入 ${him}，享受你的每一个动作传遍 ${his} 腹部的感觉；`);
			} else if (slave.bellyPreg >= 300000) {
				r.push(`${He}尽${his}所能，避免在你们挺动时用${his}巨大的肚子把你闷住或把你撞晕`);
				if (fSpeed > 75) {
					r.push(`hard and fast`);
				} else if (fSpeed > 50) {
					r.push(`firmly and vigorously`);
				} else if (fSpeed > 25) {
					r.push(`steadily`);
				} else {
					r.push(`slowly and tenderly`);
				}
				r.push(`进入${him}。每次向下动作，你都会一头埋进孕肚中；`);
			} else if (slave.belly >= 300000) {
				r.push(`${He}尽${his}所能，避免在你们挺动时用${his}巨大的肚子把你闷住或把你撞晕`);
				if (fSpeed > 75) {
					r.push(`hard and fast`);
				} else if (fSpeed > 50) {
					r.push(`firmly and vigorously`);
				} else if (fSpeed > 25) {
					r.push(`steadily`);
				} else {
					r.push(`slowly and tenderly`);
				}
				r.push(`进入${him}。每次向下动作，你都迎面撞上植入物；`);
			} else {
				r.push(`${He}`);
				if (hasAnyArms(slave)) {
					r.push(`把${his} ${hands}放在你的胸口，并`);
				}
				r.push(`在你继续挺进时向前倾身`);
				if (fSpeed > 75) {
					r.push(`hard`);
				} else if (fSpeed > 50) {
					r.push(`vigorously`);
				} else if (fSpeed > 25) {
					r.push(`steadily`);
				} else {
					r.push(`tenderly`);
				}
				r.push(`upwards;`);
			}
		} else if (fPosition <= 60) { // doggy-style
			if (slave.bellyPreg >= 300000) {
				r.push(`你继续猛干 ${him} 时，${He} 弓起了 ${his} 的背`);
				if (fSpeed > 75) {
					r.push(`hard and fast,`);
				} else if (fSpeed > 50) {
					r.push(`firmly and vigorously,`);
				} else if (fSpeed > 25) {
					r.push(`steadily,`);
				} else {
					r.push(`slowly and tenderly,`);
				}
				r.push(`${his}的居住者享受着关注。当你把体重压在${him}身上时，你的手沿着${his}鼓胀的两侧滑动；`);
			} else if (slave.belly >= 300000) {
				r.push(`你继续猛干 ${him} 时，${He} 弓起了 ${his} 的背`);
				if (fSpeed > 75) {
					r.push(`hard and fast,`);
				} else if (fSpeed > 50) {
					r.push(`firmly and vigorously,`);
				} else if (fSpeed > 25) {
					r.push(`steadily,`);
				} else {
					r.push(`slowly and tenderly,`);
				}
				r.push(`${his}的肚皮随着每次抽插微微晃动。当你把体重压在${him}身上时，双手沿着${his}胀大的两侧抚摸；`);
			} else {
				r.push(`你继续猛干 ${him} 时，${He} 弓起了 ${his} 的背`);
				if (fSpeed > 75) {
					r.push(`hard and fast`);
				} else if (fSpeed > 50) {
					r.push(`firmly and vigorously`);
				} else if (fSpeed > 25) {
					r.push(`steadily`);
				} else {
					r.push(`slowly and tenderly`);
				}
			}
		} else if (fPosition <= 80) { // reverse cowgirl
			if (slave.bellyPreg >= 300000) {
				r.push(`你也许得把双腿张得格外开，才能容纳${his}那惊人的孕肚，但由此带来的角度和压迫感美妙无比。${He}`);
				if (hasAnyArms(slave)) {
					r.push(`把${his} ${hands}放在你的胸口，并`);
				}
				r.push(`随着你继续抽送，开始向后仰`);
				if (fSpeed > 75) {
					r.push(`hard and fast`);
				} else if (fSpeed > 50) {
					r.push(`firmly and vigorously`);
				} else if (fSpeed > 25) {
					r.push(`steadily`);
				} else {
					r.push(`slowly and tenderly`);
				}
				r.push(`upwards, in return you caress ${his} distended sides;`);
			} else if (slave.belly >= 300000) {
				r.push(`你可能得把双腿张得更开才能容纳${his}那惊人的肚子，但它给你带来的角度和压力感觉妙不可言。${He}`);
				if (hasAnyArms(slave)) {
					r.push(`把${his} ${(hasBothArms(slave)) ? "hands" : "hand"}放在你胸口，然后`);
				}
				r.push(`随着你继续抽送，开始向后仰`);
				if (fSpeed > 75) {
					r.push(`hard and fast`);
				} else if (fSpeed > 50) {
					r.push(`firmly and vigorously`);
				} else if (fSpeed > 25) {
					r.push(`steadily`);
				} else {
					r.push(`slowly and tenderly`);
				}
				r.push(`upwards, in return you caress ${his} distended sides;`);
			} else {
				r.push(`${He}`);
				if (hasAnyArms(slave)) {
					r.push(`把${his} ${hands}放在你的胸口，并`);
				}
				r.push(`随着你继续抽送，开始向后仰`);
				if (fSpeed > 75) {
					r.push(`hard and fast`);
				} else if (fSpeed > 50) {
					r.push(`firmly and vigorously`);
				} else if (fSpeed > 25) {
					r.push(`steadily`);
				} else {
					r.push(`slowly and tenderly`);
				}
				r.push(`upwards;`);
			}
		} else { // wheelbarrow
			if (slave.belly >= 600000) {
				r.push(`处理完所有 ${his} 重量后，你可以保留`);
				if (fSpeed > 75) {
					r.push(`furiously`);
				} else if (fSpeed > 50) {
					r.push(`vigorously`);
				} else if (fSpeed > 25) {
					r.push(`steadily`);
				} else {
					r.push(`slowly and tenderly`);
				}
				r.push(`不停抽插而手臂不会累；`);
			} else if (slave.bellyPreg >= 300000) {
				r.push(`不久之后，你们两人的力气都开始衰退，导致${his}的肚子贴到了地面。随着你们两人身上的部分重量卸去，你继续`);
				if (fSpeed > 75) {
					r.push(`furiously`);
				} else if (fSpeed > 50) {
					r.push(`vigorously`);
				} else if (fSpeed > 25) {
					r.push(`steadily`);
				} else {
					r.push(`slowly and tenderly`);
				}
				r.push(`pounding;`);
			} else if (slave.belly >= 300000) {
				r.push(`不久之后，你们两人的力气都开始衰退，导致${his}的肚子贴到了地面。随着你们两人身上的部分重量卸去，你继续`);
				if (fSpeed > 75) {
					r.push(`furiously`);
				} else if (fSpeed > 50) {
					r.push(`vigorously`);
				} else if (fSpeed > 25) {
					r.push(`steadily`);
				} else {
					r.push(`slowly and tenderly`);
				}
				r.push(`pounding;`);
			} else {
				r.push(`${He} 开始疲倦，而你继续`);
				if (fSpeed > 75) {
					r.push(`furiously`);
				} else if (fSpeed > 50) {
					r.push(`vigorously`);
				} else if (fSpeed > 25) {
					r.push(`steadily`);
				} else {
					r.push(`slowly and tenderly`);
				}
				r.push(`pounding;`);
			}
		}
		r.push(`you can feel`);
		if (slave.bellyPreg >= 300000) {
			r.push(`${his} ${onlyPlural(slave.pregType, 'child', 'children')}开始因母亲的欲望而扭动。`);
		} else {
			r.push(`${his} 心脏剧烈跳动。`);
		}
		r.push(`当性爱达到高潮时，${he}恳求你将精液射入${his}这不配拥有身体中。`);
		if (slave.dick !== 0 && canAchieveErection(slave)) {
			if (slave.chastityPenis === 1) {
				r.push(`${He} 尽${his}作为顺从者的最大努力，在${his}的阴茎贞操锁中保持完全疲软。`);
			} else {
				r.push(`作为一位顺从的 ${he}，完全不关注 ${his} 自己的高潮，因此 ${his} 坚硬的勃起无人照料。`);
			}
		} else if (slave.chastityPenis === 1) {
			r.push(`${His}的阴茎被遗忘在贞操笼里，而你从${him}那里拿走你想要的东西。`);
		} else if (slave.dick !== 0) {
			r.push(`作为一名顺从的 ${he}，你完全不关注 ${his} 自己的高潮，所以 ${his} 软弱的阴茎无人照料。`);
		}
		if (V.PC.vagina !== -1) {
			r.push(`当你终于高潮时，你拔出来，将湿润的阴道贴在 ${his} 的嘴上，让 ${his} 给你提供奢侈的照顾，使你再次快速达到高潮。`);
			seX(slave, "oral", V.PC, "penetrative");
		}
	} else if (slave.devotion < -20) {
		r.push(`${He}试图拒绝，于是你`);
		if (V.PC.dick !== 0) {
			r.push(`将不听话的奴隶弯到你的桌面上，从后面猛烈地插入 ${him}。${His} 的乳房`);
			if (slave.dick !== 0) {
				r.push(`and cock`);
			}
			r.push(`在桌面上来回滑动。你一边猛干${him}，一边狠狠拍打${his}的臀部。${He}哼哼唧唧地呻吟着，但知道最好别试图逃开。`);
			if (slave.dick !== 0 && canAchieveErection(slave)) {
				r.push(`尽管${his}不愿意被强奸，但刺激`);
				if (slave.chastityPenis) {
					r.push(`开始让${him}勃起，这让${his}的阴茎贞洁装置感到非常不舒服。${He}因疼痛而挣扎，${his}的洞穴痉挛着令人愉快地抽搐。`);
				} else {
					r.push(`让 ${him} 产生勃起。${He} 因为 ${he} 在被强奸时竟然会硬起来而感到羞愧。`);
				}
			} else if (slave.chastityPenis === 1) {
				r.push(`${His}的贞洁罩保持了${his}的母狗阴茎隐藏，而你使用${his}的妓女洞。`);
			} else if (slave.dick !== 0) {
				r.push(`${His}的疲软阴茎被压在沙发背上，你强奸了${him}。`);
			}
			if (V.PC.vagina !== -1) {
				r.push(`在你第一次高潮后，你抽出来，将你的阴部摩擦在${his}的脸上，再次享受${his}压抑的哭泣带来的刺激。`);
				seX(slave, "oral", V.PC, "penetrative");
			}
		} else {
			r.push(`你站起来，抓住${him}，把${him}推到一边，让他坐在你的椅子上。你跳上${his}的臀部，用双腿压着${him}，把他按进椅子，紧紧地将你的阴户贴在${his}的裆部。${He}挣扎着，发出呜咽，但你给了${him}一个严厉的耳光，然后吻上${his}不愿意的嘴唇，强行将舌头伸进${his}的嘴里，一边磨蹭着${him}。`);
		}
	} else if (slave.devotion <= 20) {
		if (V.PC.dick !== 0) {
			r.push(`${He}服从了，躺在你书桌旁的沙发上`);
			if (hasAnyLegs(slave)) {
				r.push(`带有 ${his} ${hasBothLegs(slave) ? `legs spread` : `leg moved aside`}`);
			}
			r.push(r.pop() + `.`);
			r.push(`你跪在地上，进入${him}${hasAnyLegs(slave) ? `, a hand on` : ``}`);
			if (hasAnyLegs(slave)) {
				if (hasBothLegs(slave)) {
					r.push(`each of ${his} legs`);
				} else {
					r.push(`${his} leg`);
				}
				r.push(`让你能稳稳抓住`);
			}
			r.push(r.pop() + `.`);
			if (fSpeed > 75) {
				r.push(`抽插又猛又快，`);
			} else if (fSpeed > 50) {
				r.push(`你坚定而有力地撞击${him}，`);
			} else if (fSpeed > 25) {
				r.push(`你稳定而有控制地fuck${him}，`);
			} else {
				r.push(`你缓慢而温柔地fuck${him}，`);
			}
			r.push(`and ${he} gasps and`);
			if (fSpeed > 50) {
				r.push(`whines.`);
			} else {
				r.push(`呻吟着。`);
			}
			r.push(`你伸手下去粗暴地揉捏${his}的乳房。`);
			if (slave.dick !== 0 && canAchieveErection(slave)) {
				if (slave.chastityPenis === 1) {
					r.push(`${He}享受${himself}，尽管${his}的阴茎贞洁装置让${him}的勃起变得非常不舒服。`);
				} else {
					r.push(`${He}咬住${his}的嘴唇并呻吟着，当${he}达到高潮时。你将精液注入${his}紧缩的肛门。${He}已经把${his}自己虚弱的精液洒满了${his}的肚子。`);
				}
			} else if (slave.chastityPenis === 1) {
				r.push(`${He}咬住${his}的嘴唇，发出呜咽，随着${he}的高潮来临。你将精液注入${his}紧缩的阴道中。精液已经从${his}的贞操锁中滴落出来一段时间了，显然，${his}那软弱的阴蒂只能做到这一点。`);
			} else if (slave.dick !== 0) {
				r.push(`${He}咬住${his}的嘴唇并呻吟着，当${he}达到高潮时。你将精液注入${his}紧缩的肛门。尽管${his}无法勃起，${He}还是已经将${his}自己的精液喷洒在${his}的肚子上。`);
			}
			if (V.PC.vagina !== -1) {
				r.push(`你如此兴奋地和${him}发生关系，以至于高潮时你站起身来，让${him}用${his}的嘴清理你的阴道。这种口部的刺激让你很快又达到了一次高潮。`);
				seX(slave, "oral", V.PC, "penetrative");
			}
		} else {
			r.push(`你轻拍大腿的上部，${he}顺从地走过来坐在上面，用${his}的腿缠绕住你。你的手绕到${him}的后面，抓住${his}的臀部，将${him}拉得更近，使得${his}双腿之间的温暖紧紧贴着你的阴道。${He}顺从地摩擦着你，只在${he}发现你坚持的舌头探过${his}的嘴唇时停顿了一下。`);
		}
	} else {
		if (V.PC.dick !== 0) {
			r.push(`${He}没有微笑，而是飞快地吻了你一下。${he}摆好姿势后，你就在书桌旁的沙发上要了${him}。`);
			if (fPosition <= 20) { // missionary
				if (slave.bellyPreg >= 600000) {
					if (V.PC.belly >= 5000) {
						r.push(`你不得不抬起${his}沉重的孕身，从${his}宽大的腹部下方钻过去，摆好插入的姿势。由于你自己的孕肚挡着，这个动作很复杂，但一旦成功进入，你就把头靠在${his}隆起的肚子上，在抽送时感受里面的胎动`);
						if (fSpeed > 75) {
							r.push(`hard and fast`);
						} else if (fSpeed > 50) {
							r.push(`firmly and vigorously`);
						} else if (fSpeed > 25) {
							r.push(`steadily`);
						} else {
							r.push(`slowly and tenderly`);
						}
						r.push(`into ${him};`);
					} else {
						r.push(`你不得不使劲抬起${his}沉重的孕体，再钻到${his}宽大的腰腹下方，摆好插入的姿势。但一旦就位，你便把头靠在${his}隆起的肚子上，一边挺动一边感受里面的胎动`);
						if (fSpeed > 75) {
							r.push(`hard and fast`);
						} else if (fSpeed > 50) {
							r.push(`firmly and vigorously`);
						} else if (fSpeed > 25) {
							r.push(`steadily`);
						} else {
							r.push(`slowly and tenderly`);
						}
						r.push(`into ${him};`);
					}
				} else if (slave.belly >= 600000) {
					if (V.PC.belly >= 5000) {
						r.push(`你必须抬起${his}沉重的身体，钻到${his}宽大的腹部下方，摆好插入的姿势。你自己怀孕隆起的肚子挡着路，这让动作很复杂，但一旦你成功进入，就把头靠在${his}巨大的肚皮上，感受你的`);
						if (fSpeed > 75) {
							r.push(`fast, hard`);
						} else if (fSpeed > 50) {
							r.push(`vigorous, firm`);
						} else if (fSpeed > 25) {
							r.push(`steady`);
						} else {
							r.push(`slow, tender`);
						}
						r.push(`抽送贯穿${him}；`);
					} else {
						r.push(`你得把${his}沉重的身体抬起来，钻到${his}宽大的腹部下方，摆好插入的姿势。但一旦坐定，你就把头靠在${his}巨大的肚子上，感受到你的`);
						if (fSpeed > 75) {
							r.push(`fast, hard`);
						} else if (fSpeed > 50) {
							r.push(`vigorous, firm`);
						} else if (fSpeed > 25) {
							r.push(`steady`);
						} else {
							r.push(`slow, tender`);
						}
						r.push(`抽送贯穿${him}；`);
					}
				} else if (slave.bellyPreg >= 300000) {
					r.push(`你必须抬起${his}沉重的孕身，调整姿势以便插入。但一旦骑上去，你就把头靠在${his}隆起的肚子上，在抽送时感受里面的动静`);
					if (fSpeed > 75) {
						r.push(`hard and fast`);
					} else if (fSpeed > 50) {
						r.push(`firmly and vigorously`);
					} else if (fSpeed > 25) {
						r.push(`steadily`);
					} else {
						r.push(`slowly and tenderly`);
					}
					r.push(`into ${him};`);
				} else if (slave.belly >= 300000) {
					r.push(`你不得不使劲抬起${his}沉重的身体，摆好插入的姿势。但一旦骑上去，你就把头靠在${his}巨大的腹部上，感受到你的……的力道`);
					if (fSpeed > 75) {
						r.push(`fast, hard`);
					} else if (fSpeed > 50) {
						r.push(`vigorous, firm`);
					} else if (fSpeed > 25) {
						r.push(`steady`);
					} else {
						r.push(`slow, tender`);
					}
					r.push(`抽送贯穿${him}；`);
				} else {
					r.push(`${He}将${his}的躯干搂向你，并且`);
					if (slave.belly+V.PC.belly >= 20000 && slave.belly >= 1500 && V.PC.belly >= 1500) {
						r.push(`你们的肚子淫荡地互相顶凸着；`);
					} else if (slave.belly >= 5000) {
						r.push(`把${his}的腹部贴上你的肚子；`);
					} else if (V.PC.belly >= 5000) {
						r.push(`把你的肚子贴进${his}的腹部；`);
					} else if (V.PC.boobs >= 1400) {
						r.push(`${his} 乳房压在你自己的巨大乳房上，`);
						if (V.PC.boobsImplant/V.PC.boobs >= .60) {
							r.push(`hard`);
						} else {
							r.push(`soft`);
						}
						r.push(`breasts;`);
					} else if (V.PC.boobs >= 1200) {
						r.push(`${his} 乳房压在你自己的巨大乳房上，`);
						if (V.PC.boobsImplant/V.PC.boobs >= .60) {
							r.push(`firm`);
						} else {
							r.push(`soft`);
						}
						r.push(`breasts;`);
					} else if (V.PC.boobs >= 1000) {
						r.push(`${his} 胸部紧贴着你的大`, perky` : ``} breasts;`);
					} else if (V.PC.boobs >= 800) {
						r.push(`${his} 的乳房压在你丰腴的乳房上；`);
					} else if (V.PC.boobs >= 650) {
						r.push(`${his} 乳房压在你自己的乳房上；`);
					} else if (V.PC.boobs >= 500) {
						r.push(`${his} 的乳房压在你普通的乳房上；`);
					} else if (V.PC.boobs >= 300) {
						r.push(`${his}的乳房紧贴着你小小的乳房；`);
					} else if (V.PC.title === 0) {
						r.push(`${his} 乳房压在你的平坦乳房上；`);
					} else {
						r.push(`${his} 的乳房紧贴着你的胸部；`);
					}
				}
			} else if (fPosition <= 40) { // cowgirl
				if (slave.bellyPreg >= 600000) {
					r.push(`你挺动着，双臂环住${his}那无比硕大的孕腹`);
					if (fSpeed > 75) {
						r.push(`hard and fast`);
					} else if (fSpeed > 50) {
						r.push(`firmly and vigorously`);
					} else if (fSpeed > 25) {
						r.push(`steadily`);
					} else {
						r.push(`slowly and tenderly`);
					}
					r.push(`进入 ${him}，享受大量身体在你脸上扭动摩擦的感觉；`);
				} else if (slave.belly >= 600000) {
					r.push(`你挺动着，双臂环住${his}那无比硕大的肚子`);
					if (fSpeed > 75) {
						r.push(`hard and fast`);
					} else if (fSpeed > 50) {
						r.push(`firmly and vigorously`);
					} else if (fSpeed > 25) {
						r.push(`steadily`);
					} else {
						r.push(`slowly and tenderly`);
					}
					r.push(`进入 ${him}，享受你的每一个动作传遍 ${his} 腹部的感觉；`);
				} else if (slave.bellyPreg >= 300000) {
					r.push(`${He}尽${his}所能，避免在你们挺动时用${his}巨大的肚子把你闷住或把你撞晕`);
					if (fSpeed > 75) {
						r.push(`hard and fast`);
					} else if (fSpeed > 50) {
						r.push(`firmly and vigorously`);
					} else if (fSpeed > 25) {
						r.push(`steadily`);
					} else {
						r.push(`slowly and tenderly`);
					}
					r.push(`进入${him}。每次向下动作，你都会一头埋进孕肚中；`);
				} else if (slave.belly >= 300000) {
					r.push(`${He}尽${his}所能，避免在你们挺动时用${his}巨大的肚子把你闷住或把你撞晕`);
					if (fSpeed > 75) {
						r.push(`hard and fast`);
					} else if (fSpeed > 50) {
						r.push(`firmly and vigorously`);
					} else if (fSpeed > 25) {
						r.push(`steadily`);
					} else {
						r.push(`slowly and tenderly`);
					}
					r.push(`进入${him}。每次向下动作，你都迎面撞上植入物；`);
				} else {
					r.push(`${He}`);
					if (hasAnyArms(slave)) {
						r.push(`把${his} ${hands}放在你的胸口，并`);
					}
					r.push(`在你继续挺进时向前倾身`);
					if (fSpeed > 75) {
						r.push(`hard`);
					} else if (fSpeed > 50) {
						r.push(`vigorously`);
					} else if (fSpeed > 25) {
						r.push(`steadily`);
					} else {
						r.push(`tenderly`);
					}
					r.push(`upwards;`);
				}
			} else if (fPosition <= 60) { // doggy-style
				if (slave.bellyPreg >= 300000) {
					r.push(`你继续猛干 ${him} 时，${He} 弓起了 ${his} 的背`);
					if (fSpeed > 75) {
						r.push(`hard and fast,`);
					} else if (fSpeed > 50) {
						r.push(`firmly and vigorously,`);
					} else if (fSpeed > 25) {
						r.push(`steadily,`);
					} else {
						r.push(`slowly and tenderly,`);
					}
					r.push(`${his}的居住者享受着关注。当你把体重压在${him}身上时，你的手沿着${his}鼓胀的两侧滑动；`);
				} else if (slave.belly >= 300000) {
					r.push(`你继续猛干 ${him} 时，${He} 弓起了 ${his} 的背`);
					if (fSpeed > 75) {
						r.push(`hard and fast,`);
					} else if (fSpeed > 50) {
						r.push(`firmly and vigorously,`);
					} else if (fSpeed > 25) {
						r.push(`steadily,`);
					} else {
						r.push(`slowly and tenderly,`);
					}
					r.push(`${his}的肚皮随着每次抽插微微晃动。当你把体重压在${him}身上时，双手沿着${his}胀大的两侧抚摸；`);
				} else {
					r.push(`你继续猛干 ${him} 时，${He} 弓起了 ${his} 的背`);
					if (fSpeed > 75) {
						r.push(`hard and fast`);
					} else if (fSpeed > 50) {
						r.push(`firmly and vigorously`);
					} else if (fSpeed > 25) {
						r.push(`steadily`);
					} else {
						r.push(`slowly and tenderly`);
					}
				}
			} else if (fPosition <= 80) { // reverse cowgirl
				if (slave.bellyPreg >= 300000) {
					r.push(`你也许得把双腿张得格外开，才能容纳${his}那惊人的孕肚，但由此带来的角度和压迫感美妙无比。${He}`);
					if (hasAnyArms(slave)) {
						r.push(`将${his}的手${hands}放到你胸口，然后`);
					}
					r.push(`随着你继续抽送，开始向后仰`);
					if (fSpeed > 75) {
						r.push(`hard and fast`);
					} else if (fSpeed > 50) {
						r.push(`firmly and vigorously`);
					} else if (fSpeed > 25) {
						r.push(`steadily`);
					} else {
						r.push(`slowly and tenderly`);
					}
					r.push(`upwards, in return you caress ${his} distended sides;`);
				} else if (slave.belly >= 300000) {
					r.push(`你可能得把双腿张得更开才能容纳${his}那惊人的肚子，但它给你带来的角度和压力感觉妙不可言。${He}`);
					if (hasAnyArms(slave)) {
						r.push(`把${his} ${hands}放在你的胸口，并`);
					}
					r.push(`随着你继续抽送，开始向后仰`);
					if (fSpeed > 75) {
						r.push(`hard and fast`);
					} else if (fSpeed > 50) {
						r.push(`firmly and vigorously`);
					} else if (fSpeed > 25) {
						r.push(`steadily`);
					} else {
						r.push(`slowly and tenderly`);
					}
					r.push(`upwards, in return you caress ${his} distended sides;`);
				} else {
					r.push(`${He}`);
					if (hasAnyArms(slave)) {
						r.push(`把${his} ${hands}放在你的胸口，并`);
					}
					r.push(`随着你继续抽送，开始向后仰`);
					if (fSpeed > 75) {
						r.push(`hard and fast`);
					} else if (fSpeed > 50) {
						r.push(`firmly and vigorously`);
					} else if (fSpeed > 25) {
						r.push(`steadily`);
					} else {
						r.push(`slowly and tenderly`);
					}
					r.push(`upwards;`);
				}
			} else { // wheelbarrow
				if (slave.belly >= 600000) {
					r.push(`处理完所有 ${his} 重量后，你可以保留`);
					if (fSpeed > 75) {
						r.push(`furiously`);
					} else if (fSpeed > 50) {
						r.push(`vigorously`);
					} else if (fSpeed > 25) {
						r.push(`steadily`);
					} else {
						r.push(`slowly and tenderly`);
					}
					r.push(`不停抽插而手臂不会累；`);
				} else if (slave.bellyPreg >= 300000) {
					r.push(`不久之后，你们两人的力气都开始衰退，导致${his}的肚子贴到了地面。随着你们两人身上的部分重量卸去，你继续`);
					if (fSpeed > 75) {
						r.push(`furiously`);
					} else if (fSpeed > 50) {
						r.push(`vigorously`);
					} else if (fSpeed > 25) {
						r.push(`steadily`);
					} else {
						r.push(`slowly and tenderly`);
					}
					r.push(`pounding;`);
				} else if (slave.belly >= 300000) {
					r.push(`不久之后，你们两人的力气都开始衰退，导致${his}的肚子贴到了地面。随着你们两人身上的部分重量卸去，你继续`);
					if (fSpeed > 75) {
						r.push(`furiously`);
					} else if (fSpeed > 50) {
						r.push(`vigorously`);
					} else if (fSpeed > 25) {
						r.push(`steadily`);
					} else {
						r.push(`slowly and tenderly`);
					}
					r.push(`pounding;`);
				} else {
					r.push(`${He} 开始疲倦，而你继续`);
					if (fSpeed > 75) {
						r.push(`furiously`);
					} else if (fSpeed > 50) {
						r.push(`vigorously`);
					} else if (fSpeed > 25) {
						r.push(`steadily`);
					} else {
						r.push(`slowly and tenderly`);
					}
					r.push(`pounding;`);
				}
			}
			r.push(`you can feel`);
			if (slave.bellyPreg >= 300000) {
				r.push(`${his} ${onlyPlural(slave.pregType, 'child', 'children')}开始因母亲的欲望而扭动。`);
			} else {
				r.push(`${his} 心脏剧烈跳动。`);
			}
			if (fPosition <= 40 && slave.belly+V.PC.belly < 20000) {
				r.push(`当性爱达到高潮时，${his}的吻变得急切而热烈。`);
			}
			if (slave.dick !== 0 && canAchieveErection(slave)) {
				if (slave.chastityPenis === 1) {
					r.push(`${He}享受${himself}，尽管${his}的阴茎贞洁装置让${him}的勃起变得非常不舒服。`);
				} else {
					r.push(`当你们一起达到高潮时，${his} 鼓胀的阴茎将精液喷向 ${his} 的乳房，而你的阴茎则将精液注入 ${him} 的体内。`);
				}
			} else if (slave.chastityPenis === 1) {
				r.push(`${He}咬住${his}的嘴唇，发出呜咽，随着${he}的高潮来临。你将精液注入${his}紧缩的阴道中。精液已经从${his}的贞操锁中滴落出来一段时间了，显然，${his}那软弱的阴蒂只能做到这一点。`);
			} else if (slave.dick !== 0) {
				r.push(`当你们一起高潮时，${his}软弱无力的阴茎无力地滴着精液，而你的阴茎则充满了${him}的精液。`);
			} else if (slave.clit > 2) {
				r.push(`当你与${him}发生性关系时，${he}则在玩弄${his}巨大的阴蒂。它如此巨大，几乎看起来像是${he}在用手淫自己的阴茎。`);
			}
			if (V.PC.vagina !== -1) {
				r.push(`你和 ${him} 交媾时如此兴奋，以至于高潮时你站了起来； ${he} 知道这意味着什么，赶紧过来舔你。这种口部的照顾让你很快又迎来了一次高潮。`);
				seX(slave, "oral", V.PC, "penetrative");
			}
		} else {
			r.push(`你轻拍大腿的顶部，${he}跳过微笑，迅速吻了你一下。不松开唇吻，${he}坐下来，将${his}的腿缠绕在你身上。你的手绕到${him}背后，抓住${his}的臀部，将${him}拉得更近，使得${his}双腿之间的温暖紧紧贴着你的阴蒂，你可以玩弄${his}的肛门。${He}热情地摩擦着你，愉悦地将呻吟声传入你的口中。`);
		}
	}

	r.push(VCheck.Vaginal(slave, 1));

	if (slave.bellyPreg >= 1500) {
		r.push(`可怜的奴隶腹部挡住了路，但强奸怀孕的洞穴所带来的额外变态感让这种不便变得值得。`);
	} else if (slave.bellyImplant >= 1500) {
		r.push(`可怜的奴隶腹部因植入物而阻碍了行动，但将一个 ${girl} 腹部如此圆润的奴隶进行性交的额外变态行为，使这种不便变得值得。`);
	} else if (slave.bellyFluid >= 1500) {
		r.push(`那可怜奴隶晃荡的肚子碍手碍脚，但看着它颤动的额外变态快感让这点不便变得值得。`);
	}

	if (random(1, 100) > (100 + slave.devotion)) {
		if (slave.fetish !== "pregnancy" && slave.energy <= 95 && slave.sexualFlaw !== "hates penetration") {
			r.push(`被强行占有使${him}对插入产生了<span class="flaw gain">憎恨。</span>`);
			slave.sexualFlaw = "hates penetration";
		}
	} else if (random(1, 100) > (110 - slave.devotion)) {
		if (slave.fetish === Fetish.NONE && slave.energy <= 95 && slave.sexualFlaw !== "hates penetration" && slave.ovaries === 1 || slave.mpreg === 1) {
			r.push(`与你享受性爱似乎<span class="fetish gain">催动了${his}的生物钟。</span>`);
			slave.fetish = "pregnancy";
			slave.fetishKnown = 1;
			slave.fetishStrength = 10;
		}
	}

	if (V.PC.dick !== 0) {
		if (slave.cervixImplant === 1 || slave.cervixImplant === 3) {
			cervixPumpFillsImplant(slave, random(10, 20));
		}

		if (slave.vagina === 3) {
			r.push(`精液从${his}被彻底扩张的洞中滴落出来。`);
		} else if (slave.vagina === 2) {
			r.push(`精液从${his}扩张的阴道流出来。`);
		} else if (slave.vagina === 1) {
			r.push(`${His}仍然紧闭的阴道将你的精液留在${him}体内。`);
		} else if (slave.vagina < 0) {
			r.push(`精液从${his}娇小的屁股流出来。`);
		} else {
			r.push(`你的精液滑出${his}张开的洞口。`);
		}

		if (canMove(slave) && V.postSexCleanUp > 0) {
			r.push(`${He} uses`);
			if (slave.vagina > 0) {
				r.push(`快速冲洗以清洁${his}`);
				if (slave.vagina < 2) {
					r.push(`tight`);
				} else if (slave.vagina > 3) {
					r.push(`loose`);
				}
				r.push(`pussy,`);
			} else {
				r.push(`用于清洁${his}的灌肠`);
				if (slave.anus < 2) {
					r.push(`tight`);
				} else if (slave.anus < 3) {
					r.push(`used`);
				} else {
					r.push(`gaping`);
				}
				r.push(`butthole,`);
			}
			switch (slave.assignment) {
				case "work in the brothel":
					r.push(`就像 ${he} 在每位客人之间所做的那样。`);
					break;
				case "serve in the club":
					r.push(`就像${he}在俱乐部里那样。`);
					break;
				case "work in the dairy":
					r.push(`以免弄脏干净整洁的乳品间。`);
					break;
				case "work as a farmhand":
					r.push(`以免污染${V.farmyardName}里的食物。`);
					break;
				case "work as a servant":
					r.push(`主要是为了不让${he}必须清理的一切变得更脏。`);
					break;
				case "work as a nanny":
					r.push(`在匆匆赶去继续照顾${V.nurseryName}里的孩子们之前。`);
					break;
				case "whore":
					r.push(`然后又重新出售。`);
					break;
				case "serve the public":
					r.push(`然后又重新免费提供。`);
					break;
				case "rest":
					r.push(`然后爬回床上。`);
					break;
				case "get milked":
					if (slave.lactation > 0) {
						r.push(`在去挤出${his}不适地充满乳汁的乳房之前。`);
					} else {
						r.push(`然后休息，直到${his}的睾丸准备好再次被榨干。`);
					}
					break;
				case "be a servant":
					r.push(`因为 ${his} 的杂务没有自己完成，而你却使用了 ${his} 的阴道。`);
					break;
				case "please you":
					r.push(`在返回等待你下次使用 ${his} 的阴道时，仿佛什么都没有发生过。`);
					break;
				case "be a subordinate slave":
					r.push(`虽然这只是时间问题，另一个奴隶会决定玩玩 ${his} 这个贱货。`);
					break;
				case "be your Head Girl":
					r.push(`担心${his}照看的人惹出了麻烦，而${he}却享受着${his}${getWrittenTitle(slave)}的使用。`);
					break;
				case "guard you":
					r.push(`这样即使 ${he} 在守护你本人，${he} 也能保持清新，随时可供更多性使用。`);
					break;
				case "be the Schoolteacher":
					r.push(`在 ${he} 回去教 ${his} 课程之前。`);
					break;
				default:
					r.push(`在${he}返回${slave.assignment}之前。`);
			}
		}
	}
	App.Events.addParagraph(node, r);
	return node;
};

