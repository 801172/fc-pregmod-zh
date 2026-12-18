/**
 * @param {FC.SlaveState} slave
 * @param {boolean} [describeMakeup=true] if true then we will describe the slaves makeup, otherwise we will omit it
 * @returns {string}
 */
App.Desc.face = function(slave, describeMakeup = true) {
	const r = [];
	const {
		he, him, his, He, His, girl,
	} = getPronouns(slave);

	r.push(`${His}的<span class="pink">脸是`);

	switch (slave.faceShape) {
		case "masculine":
			if (slave.face < -95) {
				r.push(`${his}如此丑陋且男性化，以至于把${his}称为奴隶女孩简直是个笑话。`);
			} else if (slave.face < -40) {
				r.push(`丑陋而男性化，使${him}从外表看是个糟糕的奴隶女孩。`);
			} else if (slave.face < -10) {
				r.push(`unattractively masculine.`);
			} else if (slave.face <= 10) {
				r.push(`有男子气概，但并非完全不动人。`);
			} else if (slave.face <= 40) {
				r.push(`attractively masculine.`);
			} else if (slave.face <= 95) {
				r.push(`以一种男性化的方式相当英俊。`);
			} else {
				r.push(`男性英俊的极致。`);
			}
			break;
		case "androgynous":
			if (slave.face < -95) {
				r.push(`令人不安地雌雄莫辨，且丑陋不堪。`);
			} else if (slave.face < -40) {
				r.push(`丑陋且雌雄莫辨；${he}既没有男性魅力也没有女性魅力。`);
			} else if (slave.face < -10) {
				r.push(`奇怪地雌雄莫辨，而且相当没有吸引力。`);
			} else if (slave.face <= 10) {
				r.push(`strangely androgynous.`);
			} else if (slave.face <= 40) {
				r.push(`雌雄莫辨，而且颇具吸引力，这种模糊感反而令人着迷。`);
			} else if (slave.face <= 95) {
				r.push(`以一种复杂而迷人的方式呈现出绝美的中性气质。`);
			} else {
				r.push(`美得如此雌雄莫辨，以至于 ${he} 常常让人在性方面感到困惑。`);
			}
			break;
		case "cute":
			if (slave.face < -95) {
				r.push(`非常丑陋，却又莫名可爱；${he}长得太不讨喜了，以至于${he}让人心生怜悯。`);
			} else if (slave.face < -40) {
				r.push(`丑陋，但可爱，带着一种惹人怜悯的吸引力。`);
			} else if (slave.face < -10) {
				r.push(`算不上迷人，但有种讨喜的可爱。`);
			} else if (slave.face <= 10) {
				r.push(`只是普通，但可爱得讨人喜欢。`);
			} else if (slave.face <= 40) {
				r.push(`既迷人又可爱讨喜。`);
			} else if (slave.face <= 95) {
				r.push(`美丽，却又莫名地亲切可爱。`);
			} else {
				r.push(`美貌与 ${girl} 邻家般可爱之间不可思议的完美结合。`);
			}
			break;
		case "sensual":
			if (slave.face < -95) {
				r.push(`非常丑陋，但天生就放荡，尽管外表如此，仍能提供一次不错的性体验`);
			} else if (slave.face < -40) {
				r.push(`丑陋，但也很放荡，尽管外表如此，仍承诺会带来一次美妙的性爱。`);
			} else if (slave.face < -10) {
				r.push(`并不迷人，但带有某种肉欲的吸引力。`);
			} else if (slave.face <= 10) {
				r.push(`只是普通，但不可否认地性感。`);
			} else if (slave.face <= 40) {
				r.push(`既迷人又天生性感妩媚。`);
			} else if (slave.face <= 95) {
				r.push(`既美丽又性感，自然让人联想到性爱。`);
			} else {
				r.push(`以一种极致性感的方式非常美丽。`);
			}
			break;
		case "exotic":
			if (slave.face < -95) {
				r.push(`非常丑陋且不同寻常，简直是肉体上的悲剧。`);
			} else if (slave.face < -40) {
				r.push(`丑陋又古怪，真是倒霉。`);
			} else if (slave.face < -10) {
				r.push(`没有吸引力，而且其丑陋之处还别具一格。`);
			} else if (slave.face <= 10) {
				r.push(`相当普通，但并非无趣。`);
			} else if (slave.face <= 40) {
				r.push(`以一种异域而有趣的方式显得迷人。`);
			} else if (slave.face <= 95) {
				r.push(`异域风情而美丽，能吸引目光并让人久久凝视。`);
			} else {
				r.push(`非常美丽且充满异域风情，几乎到了令人着迷的异类程度。`);
			}
			break;
		case "feline":
			if (slave.face < -95) {
				r.push(`一张丑陋的、长满毛的猫科面孔，带着明显的獠牙和胡须，简直令人恐惧。`);
			} else if (slave.face < -40) {
				r.push(`一张丑陋的、覆有毛发的猫科动物面孔，长着无意识抽动的胡须和畸形的纽扣鼻。`);
			} else if (slave.face < -10) {
				r.push(`一张标致却覆着毛发的猫科面孔，那怪异的猫样胡须和鼻子使其略显不讨喜。`);
			} else if (slave.face <= 10) {
				r.push(`一张普通的猫科动物面孔，唯一引人注目的是装饰其上的胡须和纽扣鼻。`);
			} else if (slave.face <= 40) {
				r.push(`一张迷人的猫科面孔，丝滑的皮毛衬托着修剪整齐的胡须，十分惹眼。`);
			} else if (slave.face <= 95) {
				r.push(`一张美丽的猫科面容，将猫一般的优雅与人类的结构结合成一张带胡须的华丽面庞。`);
			} else {
				r.push(`一张美得惊心动魄的猫科面孔，丝滑的毛发恰到好处地衬托出带胡须的猫样外貌，既完美又异样。`);
			}
			break;
		default:
			if (slave.face < -95) {
				r.push(`very ugly.`);
			} else if (slave.face < -40) {
				r.push(`quite ugly.`);
			} else if (slave.face < -10) {
				r.push(`unattractive.`);
			} else if (slave.face <= 10) {
				r.push(`普通且符合传统女性气质。`);
			} else if (slave.face <= 40) {
				r.push(`conventionally attractive.`);
			} else if (slave.face <= 95) {
				r.push(`conventionally beautiful.`);
			} else {
				r.push(`传统女性美的极致。`);
			}
	}
	r.push(`</span>`);
	if (slave.weight > 190) {
		r.push(`${His}的脸相当肥胖，有多层多余的肥下巴。`);
	} else if (slave.weight > 160) {
		r.push(`${His} 的脸圆润丰满，多了三层下巴。`);
	} else if (slave.weight > 130) {
		r.push(`${His}的脸圆胖，有明显的双下巴。`);
	} else if (slave.weight > 97) {
		r.push(`${His}的脸肉感柔软，几乎没有双下巴。`);
	}
	if (slave.fuckdoll > 0) {
		r.push(`然而,`);
		if (slave.face < -1) {
			r.push(`${him} 本来长得丑，这张脸垫了东西，才没那么难看，隔着头套很难看出来。`);
		} else if (slave.face < 1) {
			r.push(`透过套装很难看出这一点，因为它的脸型被塑造得让${him}显得更漂亮。`);
		} else {
			r.push(`除了${his}漂亮脸庞的轮廓外，这套衣服遮住了一切。`);
		}
	} else {
		if (slave.markings === "beauty mark") {
			if (slave.face < -95) {
				r.push(`上面有一处严重毁容的变色印记。`);
			} else if (slave.face < -40) {
				r.push(`上面有几个难看的痣。`);
			} else if (slave.face < -10) {
				r.push(`它长着一颗难看的痣。`);
			} else if (slave.face <= 10) {
				r.push(`${He}有一颗独特的痣。`);
			} else if (slave.face <= 40) {
				r.push(`${He}有一颗好看的痣。`);
			} else if (slave.face <= 95) {
				r.push(`${He} 有一颗美人痣，增添了${his}的独特气质。`);
			} else {
				r.push(`${He} 有一颗美人痣，让${him}令人过目难忘。`);
			}
		}
	}
	if (slave.faceImplant > 5) {
		r.push(`${He}'s`);
		if (slave.faceImplant > 95) {
			r.push(`做了太多整容手术，${his}的脸已经位于恐怖谷的最底端。`);
			if (slave.face < -10) {
				r.push(`除了丑陋之外，还有山谷。`);
			} else if (slave.face <= 10) {
				r.push(`山谷；这是它唯一真正独特的地方。`);
			} else {
				r.push(`山谷，尽管它颇有吸引力。`);
			}
		} else if (slave.faceImplant > 60) {
			r.push(`显然做过大量面部整容手术。`);
		} else if (slave.faceImplant > 30) {
			r.push(`明显接受过面部整容手术。`);
		} else {
			r.push(`做过一些面部整容手术，不过很细微。`);
			if (V.PC.skill.medicine >= 100) {
				r.push(`不知情的人可能会完全错过它。`);
			}
		}
		if (FutureSocieties.isActive('FSBodyPurist')) {
			if (slave.faceImplant > 30) {
				r.push(`在一个重视身体纯洁的社会中，这被视为极其悲惨。`);
			} else {
				r.push(`由于社会重视身体纯洁，即使这种细微之处一旦被注意到，也会影响${his}的吸引力。`);
			}
		} else if (FutureSocieties.isActive('FSTransformationFetishist')) {
			if (slave.faceImplant > 30) {
				r.push(`你的改造主义社会不认为这`);
				if (slave.face >= -10) {
					r.push(`reduces ${his} attractiveness.`);
				} else {
					r.push(`makes ${him} uglier.`);
				}
			}
		} else {
			if (slave.faceImplant > 30) {
				r.push(`其效果足以降低${his}的吸引力。`);
			}
		}
	}
	if (slave.smells === -1) {
		r.push(`${He}没有嗅觉，但仅看${his}的鼻子并不容易立刻看出来。`);
	}

	if (V.showBodyMods === 1 && describeMakeup) {
		if (slave.fuckdoll === 0) {
			r.push(App.Desc.makeup(slave));
		}
	}
	return r.join(" ");
};
