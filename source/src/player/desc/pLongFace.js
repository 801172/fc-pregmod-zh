App.Desc.Player.face = function(PC = V.PC) {
	const r = [];
	let hairLength = '';

	const heightVhLength = PC.hLength / PC.height;
	if (heightVhLength > 0.9) {
		hairLength = `floor-length`;
	} else if (heightVhLength > 0.8) {
		hairLength = `calf-length`;
	} else if (heightVhLength > 0.7) {
		hairLength = `knee-length`;
	} else if (heightVhLength >= 0.6) {
		hairLength = `thigh-length`;
	} else if (heightVhLength >= 0.4) {
		hairLength = `ass-length`;
	} else if (heightVhLength >= 0.2) {
		hairLength = `long`;
	} else if (PC.hLength >= 15) {
		hairLength = `shoulder-length`;
	} else {
		hairLength = `short`;
	}

	if (PC.hStyle.includes("bald") || PC.bald === 1) {
		r.push(`no hair`);
	} else {
		r.push(`${hairLength} ${PC.hColor} 头发${PC.hEffect === "none" ? `` : ` with ${PC.hEffect}`},`);
	}
	// hStyle here?
	r.push(`${App.Desc.eyesColor(PC)}，以及`);
	switch (PC.faceShape) {
		case "masculine":
			if (PC.face < -95) {
				r.push(`一张丑陋无比、但仍带着一丝阳刚之气的脸。`);
			} else if (PC.face < -40) {
				r.push(`一张丑陋却富有阳刚之气的脸。`);
			} else if (PC.face < -10) {
				r.push(`一张不算好看、但仍具男性气概的脸。`);
			} else if (PC.face <= 10) {
				r.push(`一张普通的男性面孔。`);
			} else if (PC.face <= 40) {
				r.push(`一张迷人的男性面孔。`);
			} else if (PC.face <= 95) {
				r.push(`一张非常英俊的脸。`);
			} else {
				r.push(`一张堪称男性英俊巅峰的面孔。`);
			}
			break;
		case "androgynous":
			if (PC.face < -95) {
				r.push(`一张令人不安的中性面孔，旁人连看都难以直视。`);
			} else if (PC.face < -40) {
				r.push(`一张丑陋而雌雄莫辨、谁也不讨喜的脸。`);
			} else if (PC.face < -10) {
				r.push(`一张古怪地雌雄莫辨、且相当不好看的脸。`);
			} else if (PC.face <= 10) {
				r.push(`一张奇特而雌雄莫辨的脸。`);
			} else if (PC.face <= 40) {
				r.push(`一张雌雄莫辨却颇具魅力的脸。`);
			} else if (PC.face <= 95) {
				r.push(`一张秀美的中性面孔，微妙的细节令人移不开眼。`);
			} else {
				r.push(`一张美得雌雄莫辨的脸，让看到你的人产生性方面的困惑。`);
			}
			break;
		case "cute":
			if (PC.face < -95) {
				r.push(`一张非常丑陋、却不知怎地有些可爱的脸。`);
			} else if (PC.face < -40) {
				r.push(`丑陋却可爱的脸。`);
			} else if (PC.face < -10) {
				r.push(`一张不算好看、却讨人喜欢地可爱的脸。`);
			} else if (PC.face <= 10) {
				r.push(`一张普通却迷人可爱的脸。`);
			} else if (PC.face <= 40) {
				r.push(`一张迷人且讨喜可爱的脸。`);
			} else if (PC.face <= 95) {
				r.push(`一张美丽却有着迷人可爱的脸庞。`);
			} else {
				r.push(`美与可爱不可思议的完美结合，足以软化任何人的心。`);
			}
			break;
		case "sensual":
			if (PC.face < -95) {
				r.push(`一张非常丑陋，但天生就放荡的脸。`);
			} else if (PC.face < -40) {
				r.push(`一张丑陋的脸，淫荡得刚好还不至于要套上袋子。`);
			} else if (PC.face < -10) {
				r.push(`一张不吸引人却迷人的脸。`);
			} else if (PC.face <= 10) {
				r.push(`一张普通却性感的脸。`);
			} else if (PC.face <= 40) {
				r.push(`一张迷人而性感的面孔。`);
			} else if (PC.face <= 95) {
				r.push(`一张美丽性感、令人联想到性的脸。`);
			} else {
				r.push(`一张完美无瑕、性感得难以置信的脸，`);
				// gender overhaul stuff
				if (PC.title === 1) {
					r.push(`makes women swoon.`);
				} else {
					r.push(`把男人玩弄于股掌之间。`);
				}
			}
			break;
		case "exotic":
			if (PC.face < -95) {
				r.push(`一张丑陋而奇特得让人移不开眼的脸。`);
			} else if (PC.face < -40) {
				r.push(`一张丑陋而不同寻常的脸。`);
			} else if (PC.face < -10) {
				r.push(`一张明显缺乏吸引力的脸。`);
			} else if (PC.face <= 10) {
				r.push(`一张普通但有趣的脸。`);
			} else if (PC.face <= 40) {
				r.push(`一张带有迷人异域风情、看着很有趣的脸。`);
			} else if (PC.face <= 95) {
				r.push(`一张美得异域风情十足的脸，引人注目，令人流连。`);
			} else {
				r.push(`一张完美、轮廓充满异域风情的脸，任何凝视它的人都会失去移开视线的能力。`);
			}
			break;
		default:
			if (PC.face < -95) {
				r.push(`a very ugly face.`);
			} else if (PC.face < -40) {
				r.push(`a rather ugly face.`);
			} else if (PC.face < -10) {
				r.push(`an unattractive face.`);
			} else if (PC.face <= 10) {
				r.push(`一张相当普通的脸。`);
			} else if (PC.face <= 40) {
				r.push(`一张还算好看的脸。`);
			} else if (PC.face <= 95) {
				r.push(`一张相当美丽的脸。`);
			} else {
				r.push(`a perfect face.`);
			}
	}
	if (PC.weight > 190) {
		r.push(`它确实相当肥胖，下面堆着好几层多余的下巴。`);
	} else if (PC.weight > 160) {
		r.push(`它相当丰满，而且你正在第一个下巴下面长出又一个双下巴。`);
	} else if (PC.weight > 130) {
		r.push(`有点胖，还有明显的双下巴。`);
	} else if (PC.weight > 97) {
		r.push(`摸起来很柔软舒服，不过你已经开始有双下巴了。`);
	}
	if (PC.faceImplant > 5) {
		r.push(`You've`);
		if (PC.faceImplant > 95) {
			r.push(`做了太多整容手术，你的脸已经位于恐怖谷的最底端。`);
			if (PC.face < -10) {
				r.push(`除了丑陋之外，还有山谷。`);
			} else if (PC.face <= 10) {
				r.push(`山谷；这是它唯一真正独特的地方。`);
			} else {
				r.push(`山谷，尽管它颇有吸引力。`);
			}
		} else if (PC.faceImplant > 60) {
			r.push(`显然做过大量面部整容手术。`);
		} else if (PC.faceImplant > 30) {
			r.push(`明显接受过面部整容手术。`);
		} else {
			r.push(`做过一些面部整容手术，不过很细微。`);
		}
	}

	if (PC.horn !== "none") {
		if (PC.horn === "curved succubus horns") {
			r.push(`一对雄伟的${PC.hornColor}角从你的头骨后部伸出，绕过两侧弯向你的脸。你不止一次听到它们被形容为“把手”。`);
		} else if (PC.horn === "backswept horns") {
			r.push(`一对强壮的${PC.hornColor}角从你的头骨前方突出，向后弯曲。`);
		} else if (PC.horn === "cow horns") {
			r.push(`一对${PC.hornColor} ${App.Utils.translate("cow")}犄角从你头部两侧伸出，随后急剧向上弯曲。`);
			if (PC.boobs >= 800) {
				r.push(`你不止一次听到它们被形容为很适合你的身材。`);
			}
		} else if (PC.horn === "two long oni horns") {
			r.push(`两根长长的 ${PC.hornColor} 角从你的额头笔直向上伸出。`);
		} else if (PC.horn === "one long oni horn") {
			r.push(`一根长长的${PC.hornColor}角从你额头正中央笔直向上伸出。`);
		} else if (PC.horn === "small horns") {
			r.push(`一对可爱的小${PC.hornColor}角从你头上冒出来。`);
		}
	}

	if (PC.earShape === "none") {
		if (PC.earT === "none") {
			r.push(`你没有耳朵，取而代之的是一对带孔的小金属圆盘。`);
		}
	} else if (PC.earShape === "holes") {
		r.push(`你的耳朵不见了，只留下一对塞着带孔小金属圆片的孔洞。`);
	} else if (PC.earShape === "damaged") {
		r.push(`你的耳朵严重受损，呈现出撕裂破烂的样子。`);
	} else if (PC.earShape === "normal" && PC.earT !== "none") {
		// Ears are expected, so lets only mention them if we have two sets
		r.push(`你的耳朵很正常；鉴于它们上方的部位，这倒有些奇怪。`);
	} else if (PC.earShape === "robot") {
		r.push(`你有一对耳机般的高科技赛博耳。`);// not yet implemented
	} else if (PC.earShape === "pointy") {
		r.push(`你有一对可爱的${either("elfin", "pointed")}小耳朵。`);
	} else if (PC.earShape === "elven") {
		r.push(`你有一对细长的精灵耳朵，其细微动作往往会过多暴露你的心思。它们触感相当敏感。`);
	} else if (PC.earShape === "orcish") {
		r.push(`你有一对尖小的兽人耳朵。`);
	} else if (PC.earShape === "cow") {
		r.push(`你有一对长而下垂的${App.Utils.translate("cow")}耳朵。它们非常敏感，被触碰时几乎会引发情欲。`);
	} else if (PC.earShape === "sheep") {
		r.push(`你有一对${PC.hColor}毛茸茸的杯状羊耳。它们很可爱，而且非常蓬松。`);
	} else if (PC.earShape === "gazelle") {
		r.push(`你有一对纤细、凹陷的瞪羚耳朵，最轻微的声音都会让它们抽动。`);
	} else if (PC.earShape === "deer") {
		r.push(`你有一对纤细的杯状可爱耳朵，最细微的声音都会让它们抽动。`);
	} else if (PC.earShape === "bird") {
		r.push(`你的耳后有${PC.hColor}色的小簇羽毛伸出来。这些羽毛会根据你的心情贴伏或蓬起。`);
	} else if (PC.earShape === "dragon") {
		r.push(`你有着细长的龙耳，上面覆着细小的${PC.hColor}鳞片。`);
	}
	if (PC.hears === -1 || PC.earShape === "none" || PC.earShape === "holes") {
		r.push(`你佩戴隐形助听器，以缓解听力不佳的问题。`);
	}

	if (!PC.lips.isBetween(10, 21) || PC.lipsImplant > 0) {
		r.push(`你有`);
		if (PC.lips <= 10) {
			r.push(`thin, unattractive lips.`);
		} else if (PC.lips <= 20) {
			r.push(`normal lips.`);
		} else if (PC.lips <= 40) {
			r.push(`full lips.`);
		} else if (PC.lips <= 70) {
			r.push(`plump, beestung lips.`);
		} else if (PC.lips <= 95) {
			r.push(`巨大而明显不自然的嘴唇。`);
		} else {
			r.push(`一个面部阴户：你的嘴唇大得无法完全合拢。`);
		}
	}
	if (V.showImplantEffects === 1) {
		if (FutureSocieties.isActive('FSTransformationFetishist')) {
			if (PC.lipsImplant > 0) {
				r.push(`其中大约有${Math.floor((PC.lipsImplant / PC.lips) * 100)}%是植入物。`);
			}
		}
	}
	if (PC.teeth !== "normal") {
		if (PC.teeth === "crooked") {
			r.push(`你的牙齿不齐，真该考虑去看正畸医生。`);
		} else if (PC.teeth === "straightening braces" || PC.teeth === "cosmetic braces") {
			r.push(`你戴着牙套，如今看着它们，忍不住用舌头来回舔。`);
		} else if (PC.teeth === "gapped") {
			r.push(`你的门牙之间有明显缝隙，影响了你的发音。`);
		} else if (PC.teeth === "removable") {
			r.push(`你有一副高质量的假牙，而不是真牙。`);
		} else if (PC.teeth === "pointy") {
			r.push(`你的牙齿已被替换为逼真的植入体，模拟食肉动物的牙列。`);
		} else if (PC.teeth === "fangs") {
			r.push(`你的上犬齿已被逼真的植入物取代，模仿出獠牙的样子。`);
		} else if (PC.teeth === "fang") {
			r.push(`你的一颗上犬齿已被替换成逼真的獠牙状植入体。`);
		} else if (PC.teeth === "baby") {
			r.push(`你还有乳牙。`);
		} else if (PC.teeth === "mixed") {
			r.push(`你的一颗牙齿松动了，很快就要掉下来。`);
		}
	}
	if (PC.markings === "beauty mark") {
		r.push(`一颗相当明显的痣让你的脸更有辨识度。`);
	}
	if (anyVisionEquals(PC, 1) && PC.eyewear === "corrective glasses") {
		r.push(`你选择放弃隐形眼镜，改用一副时尚的眼镜来矫正你糟糕的视力。`);
	}
	if (PC.smells === -1) {
		r.push(`不太明显，但你已经失去嗅觉了${PC.tastes === -1 ? " or taste" : ""}。`);
	} else if (PC.tastes === -1) {
		r.push(`不太明显，但你已经没有味觉了。`);
	}

	return r.join(" ");
};
