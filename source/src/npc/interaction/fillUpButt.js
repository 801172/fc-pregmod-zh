/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fillUpButt = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He, His,
		he, his, him, himself
	} = getPronouns(slave);

	if (slave.bellyAccessory !== "a support band") {
		slave.bellyAccessory = "none";
	}
	let pregDiscovery = 0;
	r.push(`你`);
	switch (slave.inflationType) {
		case "water":
		case "aphrodisiac":
		case "curative":
		case "tightener":
			r.push(`拿出一个灌肠袋并`);
			if (slave.inflation < 2) {
				r.push(`一袋两升的溶液，`);
			} else {
				r.push(`一袋一加仑的溶液，`);
			}
			break;
		case "cum":
		case "milk":
			r.push(`把软管接到${V.dairyName}的水龙头上，管道设置为泵送${slave.inflationType}，`);
			break;
		case "urine":
			r.push(`把软管接到你顶层公寓的水龙头上，`);
	}
	r.push(`然后把 ${him} 叫过来，好让你玩弄 ${his}`);
	if (slave.butt < 2) {
		r.push(`flat, tight ass`);
	} else if (slave.butt <= 2) {
		r.push(`cute bottom`);
	} else if (slave.butt <= 3) {
		r.push(`round, firm rump`);
	} else if (slave.butt <= 4) {
		r.push(`curvy, enticing butt`);
	} else if (slave.butt <= 5) {
		r.push(`huge rear end`);
	} else if (slave.butt <= 6) {
		r.push(`massive, alluring rump`);
	} else if (slave.butt <= 7) {
		r.push(`enormous, hypnotic ass`);
	} else if (slave.butt <= 10) {
		r.push(`gigantic, jiggly rear`);
	} else if (slave.butt <= 14) {
		r.push(`非人的、柔软厚实的臀瓣`);
	} else if (slave.butt <= 20) {
		r.push(`像沙发一样厚实、超级抖动的臀瓣`);
	}
	r.push(`在把装备塞进${his}之前`);
	if (slave.anus > 3) {
		r.push(`gaping anus.`);
	} else if (slave.anus === 3) {
		r.push(`loose anus.`);
	} else if (slave.anus === 2) {
		r.push(`well-used asshole.`);
	} else if (slave.anus === 1) {
		r.push(`tight butthole.`);
	} else if (slave.anus === 0) {
		r.push(`virgin butthole.`);
	}

	if (slave.inflation > 1 && slave.preg > 1) {
		r.push(`${He}想到那么多液体会进入${his}的后庭，显得很不安，那远超正常范围。`);
		pregDiscovery = 1;
	} else {
		if (slave.fetish === "buttslut" && slave.devotion >= -20) {
			r.push(`${He}一想到你要触碰${his}最喜欢的身体部位就感到高兴。`);
		} else if (slave.fetish === "cumslut" && slave.devotion >= -20 && slave.inflationType === "cum") {
			r.push(`${He}对变成一个精液气球的想法感到非常高兴。`);
		}
		if (slave.inflationType === "cum" || slave.inflationType === "milk") {
			if (slave.behavioralFlaw === "gluttonous" && slave.devotion >= -20) {
				r.push(`${He}很兴奋，因为你要给${him}这样一顿饱餐。`);
			} else if (slave.behavioralFlaw === "anorexic" && slave.devotion >= -20) {
				r.push(`${He}犹豫着，不知道你是不是想让${him}增重。`);
			}
		}
	}

	if (pregDiscovery === 1) {
		r.push(`不想冒这种乱子，你送 ${him} 去做体检。虽然大部分检查结果都正常，但有一项特别引起你的注意；<span class="lime">${he} 怀孕了${(slave.preg > slave.pregData.normalBirth/4) ? ` and surprisingly far along` : ``}。不过，</span>${He}应该还能承受至少两升${slave.inflationType}灌入${his}的屁股。`);
		deflate(slave);
		discoverPregnancy(slave, true);
	} else if (slave.fetish === Fetish.MINDBROKEN) {
		if (canMove(slave)) {
			r.push(`你指示 ${him} 展示 ${his} 的臀部和肛门，但 ${he} 仍然一动不动、毫无反应。与一个破碎的头脑交谈是毫无意义的。`);
		}
		r.push(`你伸手绕过去抓住${his}`);
		if (slave.butt < 2) {
			r.push(`flat`);
		} else if (slave.butt <= 2) {
			r.push(`cute`);
		} else if (slave.butt <= 3) {
			r.push(`firm`);
		} else if (slave.butt <= 4) {
			r.push(`generous`);
		} else if (slave.butt <= 5) {
			r.push(`massive`);
		} else if (slave.butt <= 7) {
			r.push(`enormous`);
		} else if (slave.butt <= 10) {
			r.push(`gigantic`);
		} else if (slave.butt <= 14) {
			r.push(`inhuman`);
		} else if (slave.butt <= 20) {
			r.push(`couch-like`);
		}
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`臀部，然后沿着它们摩擦，感受${his}的轮廓`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`用手指揉捏臀部并轻轻挤压。${He} 对你的初次触碰作出反应，你的手指在 ${his} 周围揉搓`);
		if (slave.anus > 3) {
			r.push(`gaping anus,`);
		} else if (slave.anus === 3) {
			r.push(`loose anus,`);
		} else if (slave.anus === 2) {
			r.push(`well-used asshole,`);
		} else if (slave.anus === 1) {
			r.push(`tight butthole,`);
		} else if (slave.anus === 0) {
			r.push(`virgin butthole,`);
		}
		r.push(`但你明白这只是生理上的反应。你继续在${his}后面轻轻移动，伸手让指尖触碰${his}的括约肌，同时揉搓${his}的臀部。你绕着${his}的肛门转圈，但${he}仍然一动不动。你温柔地挤压${his}的臀部——先是左边，然后是右边，最后两边一起挤压，但${he}就像你手中的玩偶。你通过${his}的臀部将${his}的身体拉近，转身让${him}面向你，然后将${him}弯下腰，`);
		if (slave.inflation === 2) {
			r.push(`${his} 柔软晃动的、被 ${slave.inflationType} 灌满的肚子溢到你的腿上。`);
		} else if (slave.inflation === 1) {
			r.push(`${his} ${slave.inflationType} 膨胀的肚子搁在你的腿上。`);
		} else {
			r.push(`${his}的肚子搁在你的腿上。`);
		}
		r.push(`你一边看着${his}的后部，一边用有力的双手挤压并揉搓${his}的臀瓣。你用眼睛和双手探索${his}臀部的轮廓，然后拿起软管，将它插入${his}`);
		if (slave.anus > 3) {
			r.push(`gaping`);
		} else if (slave.anus === 3) {
			r.push(`loose`);
		} else if (slave.anus === 2) {
			r.push(`well-used`);
		} else if (slave.anus === 1) {
			r.push(`tight`);
		} else if (slave.anus === 0) {
			r.push(`virgin`);
		}
		r.push(`屁眼。`);
		if (slave.inflation === 2) {
			r.push(`${His}鼓胀的腹部随着${slave.inflationType}的注入缓慢地变得更大。你将手放在${his}的背上，${his}鼓胀的腹部迫使${him}从你的腿上抬起。一旦灌肠完成，${he}被塞满后，你将${him}推到你的桌子上，欣赏${his}紧绷的、${slave.skin}腹部。你拍了下这个坚硬的球体，被打破的奴隶发出一声轻微的呻吟，而${his}的腹部却没有任何动作。你命令${him}继续将两加仑的${slave.inflationType}灌入${himself}，直到你另有指示。`);
		} else if (slave.inflation === 1) {
			r.push(`${His} 肥大的肚子随着 ${slave.inflationType} 的注入缓慢膨胀得更大。你将手滑到 ${his} 的腹部下方，感受它在你的掌心逐渐膨胀。当灌肠完成，${he} 被堵住后，你将 ${him} 推到桌面上，欣赏 ${his} 那柔软、颤动的 ${slave.skin} 肚子。你拍了下这个鼓胀的腹部，被摧残的奴隶发出一声轻微的呻吟，${his} 的腹部随之剧烈扭动和晃荡。你命令 ${him} 一直保持 ${himself} 装满四升的 ${slave.inflationType}，直到你另有吩咐。`);
		} else {
			r.push(`${His} 的肚子随着 ${slave.inflationType} 的注入缓慢膨胀。你将手滑到 ${his} 的腹部下方，感受它在你的掌心逐渐膨胀。当灌肠完成，${he} 被堵住后，你将 ${him} 推到桌面上，欣赏 ${his} 那膨胀的、柔软的 ${slave.skin} 肚子。你拍了下这个鼓胀的腹部，被摧残的奴隶发出一声轻微的呻吟，${his} 的腹部随之轻微扭动和晃荡。你命令 ${him} 一直保持 ${himself} 装满两升的 ${slave.inflationType}，直到你另有吩咐。`);
		}
	} else if (slave.devotion < -20) {
		if (canMove(slave)) {
			r.push(`你命令${him}展示${his}的肛门以进行${slave.inflationType}的灌肠。想到要被灌满，她感到非常抗拒`);
			if (slave.inflation > 0) {
				r.push(`more`);
			}
			r.push(`和 ${slave.inflationType} 一起，${he} 试图`);
			if (canWalk(slave)) {
				r.push(`step back,`);
			} else {
				r.push(`crawl away,`);
			}
			r.push(`但你抓住${him}，把${him}拉近自己，同时伸手绕过去抓住${his}`);
		} else if (!isAmputee(slave)) {
			r.push(`你命令${him}展示${his}的肛门以进行${slave.inflationType}的灌肠。${He}对被灌入的想法感到反对。`);
			if (slave.inflation > 0) {
				r.push(`more`);
			}
			r.push(`和 ${slave.inflationType} 在一起，但由于 ${he} 无法移动，逃不掉。你伸手绕过去抓住 ${his}`);
		} else {
			r.push(`${He} 反感被填满的念头`);
			if (slave.inflation > 0) {
				r.push(`more`);
			}
			r.push(`${slave.inflationType}，但身为截肢者对此无能为力。你伸手绕过去抓住${his}`);
		}
		if (slave.butt < 2) {
			r.push(`flat`);
		} else if (slave.butt <= 2) {
			r.push(`cute`);
		} else if (slave.butt <= 3) {
			r.push(`firm`);
		} else if (slave.butt <= 4) {
			r.push(`generous`);
		} else if (slave.butt <= 5) {
			r.push(`massive`);
		} else if (slave.butt <= 7) {
			r.push(`enormous`);
		} else if (slave.butt <= 10) {
			r.push(`gigantic`);
		} else if (slave.butt <= 14) {
			r.push(`inhuman`);
		} else if (slave.butt <= 20) {
			r.push(`couch-like`);
		}
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`buttocks.`);
		if (hasAnyArms(slave)) {
			r.push(`${He} 试图抓住你的`);
			if (hasBothArms(slave)) {
				r.push(`wrists to keep them`);
			} else {
				r.push(`wrist to keep it`);
			}
			r.push(`离开，但 ${he} 撑不了多久。`);
		}
		r.push(`你开始沿着${his}的臀瓣摩擦，感受${his}的轮廓`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`用手指抚摸臀部并轻轻揉捏。${He}试图挣脱你的掌握，而你的手指在${his}周围摩挲`);
		if (slave.anus > 3) {
			r.push(`gaping anus.`);
		} else if (slave.anus === 3) {
			r.push(`loose anus.`);
		} else if (slave.anus === 2) {
			r.push(`well-used asshole.`);
		} else if (slave.anus === 1) {
			r.push(`tight butthole.`);
		} else if (slave.anus === 0) {
			r.push(`virgin butthole.`);
		}
		r.push(`${He} 在你继续围绕 ${his} 的后部移动时扭动着身体，你轻轻将手指触碰到 ${his} 的肛门，同时揉搓着 ${his} 的屁股。${He} 努力保持不动，而你用手指围绕着 ${his} 的肛门打转，没有与 ${him} 断开接触。你看着 ${his} 的脸，${he} 的表情`);
		if (!canSee(slave)) {
			r.push(`reflexively`);
		}
		r.push(`闭上 ${his} 的眼睛，尽量不去想即将发生的事。`);
		if (hasAnyLegs(slave)) {
			r.push(`你抓住${his}的臀部把${his}的身体拉近，让${him}转过身，然后把${him}按弯在你的腿上，`);
			if (slave.inflation === 2) {
				r.push(`${his} 柔软晃动的、被 ${slave.inflationType} 灌满的肚子溢到你的腿上，`);
			} else if (slave.inflation === 1) {
				r.push(`${his} ${slave.inflationType} 膨胀的肚子搁在你的腿上，`);
			} else {
				r.push(`${his}的肚子搁在你的腿上，`);
			}
			r.push(`而${he}试图推开。`);
		} else {
			r.push(`你抓住${his}的臀部把${his}的身体拉近，让${him}转过身，然后把${him}放到你的腿上，`);
			if (slave.inflation === 2) {
				r.push(`${his} 柔软晃动的、被 ${slave.inflationType} 灌满的肚子溢到你的腿上，`);
			} else if (slave.inflation === 1) {
				r.push(`${his} ${slave.inflationType} 膨胀的肚子搁在你的腿上，`);
			} else {
				r.push(`${his}的肚子搁在你的腿上，`);
			}
			r.push(`而${he}试图扭动挣脱。`);
		}
		r.push(`你一边看着${his}的后部，一边用有力的双手挤压并揉搓${his}的臀瓣。你用眼睛和双手探索${his}臀部的轮廓，然后拿起软管，将它插入${his}`);
		if (slave.anus > 3) {
			r.push(`gaping`);
		} else if (slave.anus === 3) {
			r.push(`loose`);
		} else if (slave.anus === 2) {
			r.push(`well-used`);
		} else if (slave.anus === 1) {
			r.push(`tight`);
		} else if (slave.anus === 0) {
			r.push(`virgin`);
		}
		r.push(`肛门，并把它调到低档。`);
		if (slave.inflation === 2) {
			r.push(`${His} 肥硕的肚子随着 ${slave.inflationType} 的注入缓慢膨胀。你将手放在 ${his} 的背上，${his} 肿胀的肚子迫使 ${him} 从你的腿上移开。一旦灌肠完成，${he} 的肛门被堵住，你`);
			if (canStand(slave)) {
				r.push(`将 ${him} 推到 ${his}`);
				if (hasBothLegs(slave)) {
					r.push(`feet`);
				} else {
					r.push(`foot`);
				}
			} else {
				r.push(`帮${him}坐上你的书桌`);
			}
			r.push(`并欣赏${his}紧绷的、${slave.skin}肚子。${He}`);
			if (canSee(slave)) {
				r.push(`looks in your eyes,`);
			} else {
				r.push(`faces you,`);
			}
			r.push(`仿佛几乎是在要求答案。${He} 看起来对你接下来要做什么感到不安。你命令 ${him} 让 ${himself} 一直装满两加仑的 ${slave.inflationType}，直到你另有指示。`);
		} else if (slave.inflation === 1) {
			r.push(`${His}胀大的肚子随着${slave.inflationType}缓缓膨胀得更大。你把手伸到${his}的腹部下方，感受它在掌心中隆起。灌肠结束后，${he}被塞住，你`);
			if (canStand(slave)) {
				r.push(`将 ${him} 推到 ${his}`);
				if (hasBothLegs(slave)) {
					r.push(`feet`);
				} else {
					r.push(`foot`);
				}
			} else {
				r.push(`帮${him}坐上你的书桌`);
			}
			r.push(`并欣赏${his}那软绵绵、颤巍巍的${slave.skin}肚子。${He}`);
			if (canSee(slave)) {
				r.push(`looks in your eyes,`);
			} else {
				r.push(`faces you,`);
			}
			r.push(`仿佛几乎在要求答案。${He}看起来对你接下来要做什么感到忧虑。你命令${him}让${himself}一直装满四升${slave.inflationType}，直到你另有吩咐。`);
		} else {
			r.push(`${His}的肚子随着${slave.inflationType}慢慢鼓起来。你把手伸到${his}的腹部下方，感受它在掌心膨胀。灌肠完成后，${he}被塞住，你`);
			if (canStand(slave)) {
				r.push(`将 ${him} 推到 ${his}`);
				if (hasBothLegs(slave)) {
					r.push(`feet`);
				} else {
					r.push(`foot`);
				}
			} else {
				r.push(`帮${him}坐上你的书桌`);
			}
			r.push(`并欣赏${his}胀大的、${slave.skin}肚子。${He}`);
			if (canSee(slave)) {
				r.push(`looks in your eyes,`);
			} else {
				r.push(`faces you,`);
			}
			r.push(`仿佛几乎是在要求答案。${He} 看起来对你接下来要做什么感到不安。你命令 ${him} 让 ${himself} 一直装满两升的 ${slave.inflationType}，直到你另有指示。`);
		}
	} else if (slave.devotion <= 20) {
		if (canMove(slave)) {
			r.push(`你命令 ${him} 展示 ${his} 的肛门以进行 ${slave.inflationType} 恩玛。 ${He} 没有评论就顺从了。`);
			if (canStand(slave)) {
				r.push(`站在你面前。`);
			} else {
				r.push(`将${his}的臀部转向你。`);
			}
		} else if (!isAmputee(slave)) {
			r.push(`你指示 ${him} 展示 ${his} 的肛门以进行 ${slave.inflationType} 灌肠。${He} 没有评论，顺从地准备好 ${his} 的屁股给你。`);
		} else {
			r.push(`${he}对于被灌满……心存犹豫`);
			if (slave.inflation > 0) {
				r.push(`more`);
			}
			r.push(`${slave.inflationType}，但作为截肢者对此无能为力。`);
		}
		r.push(`你伸手绕过去抓住${his}`);
		if (slave.butt < 2) {
			r.push(`flat`);
		} else if (slave.butt <= 2) {
			r.push(`cute`);
		} else if (slave.butt <= 3) {
			r.push(`firm`);
		} else if (slave.butt <= 4) {
			r.push(`generous`);
		} else if (slave.butt <= 5) {
			r.push(`massive`);
		} else if (slave.butt <= 7) {
			r.push(`enormous`);
		} else if (slave.butt <= 10) {
			r.push(`gigantic`);
		} else if (slave.butt <= 14) {
			r.push(`inhuman`);
		} else if (slave.butt <= 20) {
			r.push(`couch-like`);
		}
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`臀部。${He}无法阻止${himself}在你开始沿着${his}的臀部摩擦时变得兴奋，感受着${his}的形状`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`用手指抚弄臀部并轻轻挤压。你的手指在${his}周围摩挲`);
		if (slave.anus > 3) {
			r.push(`gaping anus.`);
		} else if (slave.anus === 3) {
			r.push(`loose anus.`);
		} else if (slave.anus === 2) {
			r.push(`well-used asshole.`);
		} else if (slave.anus === 1) {
			r.push(`tight butthole.`);
		} else if (slave.anus === 0) {
			r.push(`virgin butthole.`);
		}
		r.push(`${He} 在你继续围绕 ${his} 的后部移动时扭动着。你轻轻将手指触碰 ${his} 的括约肌，同时揉搓 ${his} 的屁股。${He} 努力保持不动，而你用手指围绕 ${his} 的肛门打转。你看着 ${his} 的脸，${he} 的表情`);
		if (!canSee(slave)) {
			r.push(`reflexively`);
		}
		r.push(`闭上${his}的眼睛，努力不让自己因为触摸到${his}的屁股而兴奋起来。这反而鼓励你继续。你继续温柔地挤压着${his}的屁股——先是左边，然后是右边，最后是两边，而${he}在你的掌握中忍不住颤抖起来。`);
		if (hasAnyLegs(slave)) {
			r.push(`你抓住${his}的臀部把${his}的身体拉近，让${him}转过身，然后把${him}按弯在你的腿上，`);
			if (slave.inflation === 2) {
				r.push(`${his} 柔软晃动的、被 ${slave.inflationType} 灌满的肚子溢到你的腿上。`);
			} else if (slave.inflation === 1) {
				r.push(`${his} ${slave.inflationType} 膨胀的肚子搁在你的腿上。`);
			} else {
				r.push(`${his}的肚子搁在你的腿上。`);
			}
		} else {
			r.push(`你抓住${his}的臀部把${his}的身体拉近，将${him}转过身来，然后把${his}扭动的身体放到你的腿上，`);
			if (slave.inflation === 2) {
				r.push(`${his} 柔软晃动的、被 ${slave.inflationType} 灌满的肚子溢到你的腿上。`);
			} else if (slave.inflation === 1) {
				r.push(`${his} ${slave.inflationType} 膨胀的肚子搁在你的腿上。`);
			} else {
				r.push(`${his}的肚子搁在你的腿上。`);
			}
		}
		r.push(`你一边看着${his}的后部，一边用有力的双手挤压并揉搓${his}的臀瓣。你用眼睛和双手探索${his}臀部的轮廓，然后拿起软管，将它插入${his}`);
		if (slave.anus > 3) {
			r.push(`gaping`);
		} else if (slave.anus === 3) {
			r.push(`loose`);
		} else if (slave.anus === 2) {
			r.push(`well-used`);
		} else if (slave.anus === 1) {
			r.push(`tight`);
		} else if (slave.anus === 0) {
			r.push(`virgin`);
		}
		r.push(`肛门，并把它调到低档。`);
		if (slave.inflation === 2) {
			r.push(`${His} 肥硕的肚子随着 ${slave.inflationType} 的注入缓慢膨胀。你将手放在 ${his} 的背上，${his} 肿胀的肚子迫使 ${him} 从你的腿上移开。一旦灌肠完成，${he} 的肛门被堵住，你`);
			if (canStand(slave)) {
				r.push(`将 ${him} 推到 ${his}`);
				if (hasBothLegs(slave)) {
					r.push(`feet`);
				} else {
					r.push(`foot`);
				}
			} else {
				r.push(`帮${him}坐上你的书桌`);
			}
			r.push(`并欣赏${his}紧绷的、${slave.skin}腹部。${He}疑惑地抬头看着你，不确定你接下来会做什么。你命令${him}继续让${himself}装满两加仑的${slave.inflationType}，直到你另有指示。`);
		} else if (slave.inflation === 1) {
			r.push(`${His}胀大的肚子随着${slave.inflationType}缓缓膨胀得更大。你把手伸到${his}的腹部下方，感受它在掌心中隆起。灌肠结束后，${he}被塞住，你`);
			if (canStand(slave)) {
				r.push(`将 ${him} 推到 ${his}`);
				if (hasBothLegs(slave)) {
					r.push(`feet`);
				} else {
					r.push(`foot`);
				}
			} else {
				r.push(`帮${him}坐上你的书桌`);
			}
			r.push(`并欣赏${his}柔软的、${slave.skin}腹部。${He}疑惑地抬头看着你，不确定你接下来会做什么。你命令${him}继续让${himself}装满四升的${slave.inflationType}，直到你另有指示。`);
		} else {
			r.push(`${His}的肚子随着${slave.inflationType}慢慢鼓起来。你把手伸到${his}的腹部下方，感受它在掌心膨胀。灌肠完成后，${he}被塞住，你`);
			if (canStand(slave)) {
				r.push(`将 ${him} 推到 ${his}`);
				if (hasBothLegs(slave)) {
					r.push(`feet`);
				} else {
					r.push(`foot`);
				}
			} else {
				r.push(`帮${him}坐上你的书桌`);
			}
			r.push(`并欣赏${his}膨胀的、${slave.skin}腹部。${He}疑惑地抬头看着你，不确定你接下来会做什么。你命令${him}继续让${himself}装满两升的${slave.inflationType}，直到你另有指示。`);
		}
	} else if (slave.devotion <= 50) {
		if (canMove(slave)) {
			r.push(`你指示 ${him} 展示 ${his}`);
			if (V.seeRace === 1) {
				r.push(slave.race);
			}
			r.push(`肛门用于给 ${slave.inflationType} 做灌肠。 ${He} 犹豫了一下，但最终`);
			if (canStand(slave)) {
				r.push(`stands`);
			} else {
				r.push(`crawls`);
			}
			r.push(`在你面前展示 ${his} 个臀部，然后展示 ${his} 个肛门。`);
		} else if (!isAmputee(slave)) {
			r.push(`你指示 ${him} 展示 ${his}`);
			if (V.seeRace === 1) {
				r.push(slave.race);
			}
			r.push(`用于给${slave.inflationType}灌肠。${He}犹豫了一下，但最终将${his}的臀部转向你，然后展示了${his}的肛门。`);
		} else {
			r.push(`${he} 对于被灌满……有些犹豫`);
			if (slave.inflation > 0) {
				r.push(`more`);
			}
			r.push(`${slave.inflationType}，但作为截肢者对此无能为力。`);
		}
		r.push(`你伸手绕过去抓住${his}`);
		if (slave.butt < 2) {
			r.push(`flat`);
		} else if (slave.butt <= 2) {
			r.push(`cute`);
		} else if (slave.butt <= 3) {
			r.push(`firm`);
		} else if (slave.butt <= 4) {
			r.push(`generous`);
		} else if (slave.butt <= 5) {
			r.push(`massive`);
		} else if (slave.butt <= 7) {
			r.push(`enormous`);
		} else if (slave.butt <= 10) {
			r.push(`gigantic`);
		} else if (slave.butt <= 14) {
			r.push(`inhuman`);
		} else if (slave.butt <= 20) {
			r.push(`couch-like`);
		}
		r.push(`臀部。你开始沿着${his}的臀瓣摩擦，感受${his}的形状`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`用手指轻抚并轻轻挤压。当你用手指在${his}的肛门周围揉搓时，${he}开始放松。${He}在你继续轻轻移动手指触碰${his}的后部，同时手指触及${his}的括约肌时微微颤抖。你一边揉搓${his}的臀部，一边继续动作。${He}噘起${his}的嘴唇，而你用手指在${his}的肛门周围打转。你看着${his}的脸，${he}是`);
		if (canSee(slave)) {
			r.push(`睁着无辜的大眼睛回望着你，`);
		} else {
			r.push(`愉快地对你微笑，`);
		}
		r.push(`试图但无法抑制你轻柔触碰${his}臀部时激起的兴奋。你继续温柔地挤压${his}的臀部——先是左边，然后是右边，最后是两边一起挤压，${he}忍不住在你的掌控下发出一声呻吟。`);
		if (hasAnyLegs(slave)) {
			r.push(`你抓住${his}的臀部把${his}的身体拉近，让${him}转过身，然后把${him}按弯在你的腿上，`);
			if (slave.inflation === 2) {
				r.push(`${his} 柔软晃动的、被 ${slave.inflationType} 灌满的肚子溢到你的腿上。`);
			} else if (slave.inflation === 1) {
				r.push(`${his} ${slave.inflationType} 膨胀的肚子搁在你的腿上。`);
			} else {
				r.push(`${his}的肚子搁在你的腿上。`);
			}
		} else {
			r.push(`你抓住${his}的臀部把${his}的身体拉近，将${him}转过身来，然后把${him}扭动的身体放到你的腿上，`);
			if (slave.inflation === 2) {
				r.push(`${his} 柔软晃动的、被 ${slave.inflationType} 灌满的肚子溢到你的腿上。`);
			} else if (slave.inflation === 1) {
				r.push(`${his} ${slave.inflationType} 膨胀的肚子搁在你的腿上。`);
			} else {
				r.push(`${his}的肚子搁在你的腿上。`);
			}
		}
		r.push(`你一边看着${his}的臀部，一边捏住${his}的脸颊，用有力的双手揉搓。你用眼睛和双手沿着${his}臀部的轮廓游走，然后拿起软管，将它插入${his}`);
		if (slave.anus > 3) {
			r.push(`gaping`);
		} else if (slave.anus === 3) {
			r.push(`loose`);
		} else if (slave.anus === 2) {
			r.push(`well-used`);
		} else if (slave.anus === 1) {
			r.push(`tight`);
		} else if (slave.anus === 0) {
			r.push(`virgin`);
		}
		r.push(`肛门，并把它调到低档。`);
		if (slave.inflation === 2) {
			r.push(`${His} 肥硕的肚子随着 ${slave.inflationType} 的注入缓慢膨胀。你将手放在 ${his} 的背上，${his} 肿胀的肚子迫使 ${him} 从你的腿上移开。一旦灌肠完成，${he} 的肛门被堵住，你`);
			if (canStand(slave)) {
				r.push(`将 ${him} 推到 ${his}`);
				if (hasBothLegs(slave)) {
					r.push(`feet`);
				} else {
					r.push(`foot`);
				}
			} else {
				r.push(`帮${him}坐上你的书桌`);
			}
			r.push(`并欣赏${his}紧绷的、${slave.skin}的腹部。${He}满足地叹了口气，希望你能多关注${him}一些。你轻拍${his}的肚子，并告诉${him}要让${himself}一直装满两加仑的${slave.inflationType}，直到你另有吩咐。`);
		} else if (slave.inflation === 1) {
			r.push(`${His}胀大的肚子随着${slave.inflationType}缓缓膨胀得更大。你把手伸到${his}的腹部下方，感受它在掌心中隆起。灌肠结束后，${he}被塞住，你`);
			if (canStand(slave)) {
				r.push(`将 ${him} 推到 ${his}`);
				if (hasBothLegs(slave)) {
					r.push(`feet`);
				} else {
					r.push(`foot`);
				}
			} else {
				r.push(`帮${him}坐上你的书桌`);
			}
			r.push(`并欣赏${his}柔软、${slave.skin}的肚子。${He}满意地叹息，希望你能多关注${him}。你轻拍${his}的肚子，告诉${him}要一直保持${himself}装满四升的${slave.inflationType}，直到你另有吩咐。`);
		} else {
			r.push(`${His}的肚子随着${slave.inflationType}慢慢鼓起来。你把手伸到${his}的腹部下方，感受它在掌心膨胀。灌肠完成后，${he}被塞住，你`);
			if (canStand(slave)) {
				r.push(`将 ${him} 推到 ${his}`);
				if (hasBothLegs(slave)) {
					r.push(`feet`);
				} else {
					r.push(`foot`);
				}
			} else {
				r.push(`帮${him}坐上你的书桌`);
			}
			r.push(`并欣赏${his}膨胀的、${slave.skin}的肚子。${He}满意地叹息，希望你能多关注${him}。你轻拍${his}的肚子，告诉${him}要一直保持${himself}装满两升的${slave.inflationType}，直到你另有吩咐。`);
		}
	} else {
		if (canMove(slave)) {
			r.push(`你指示 ${him} 展示 ${his}`);
			if (V.seeRace === 1) {
				r.push(slave.race);
			}
			r.push(`为 ${slave.inflationType} 的灌肠用肛门。 ${He} 渴望`);
			if (canStand(slave)) {
				r.push(`站在你面前展示 ${his} 的臀部，然后高兴地向你展示 ${his} 的肛门，张开 ${his} 的臀部并转身面对你。`);
			} else {
				r.push(`爬向你，展示 ${his} 的臀部在运动，然后愉快地将 ${his} 的肛门呈现在你面前。`);
			}
		} else if (!isAmputee(slave)) {
			r.push(`你指示 ${him} 展示 ${his}`);
			if (V.seeRace === 1) {
				r.push(slave.race);
			}
			r.push(`肛门用于给${slave.inflationType}灌肠。${He}兴奋地挪动身体，展示${his}的臀部，然后高兴地将${his}的肛门呈现在你面前，张开${his}的臀部，转身面对你。`);
		} else {
			r.push(`${He} devotedly`);
			if (canSee(slave)) {
				r.push(`looks`);
			} else {
				r.push(`smiles`);
			}
			r.push(`看着你，等待着温热的液体进入 ${his} 的肠道。`);
		}
		r.push(`你伸手绕过去抓住${his}`);
		if (slave.butt < 2) {
			r.push(`flat`);
		} else if (slave.butt <= 2) {
			r.push(`cute`);
		} else if (slave.butt <= 3) {
			r.push(`firm`);
		} else if (slave.butt <= 4) {
			r.push(`generous`);
		} else if (slave.butt <= 5) {
			r.push(`massive`);
		} else if (slave.butt <= 7) {
			r.push(`enormous`);
		} else if (slave.butt <= 10) {
			r.push(`gigantic`);
		} else if (slave.butt <= 14) {
			r.push(`inhuman`);
		} else if (slave.butt <= 20) {
			r.push(`couch-like`);
		}
		r.push(`臀部。你开始沿着${his}的臀瓣摩擦，感受${his}的形状`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`用手指轻抚并轻轻挤压。当你用手指在${his}的肛门周围摩擦时，${he}发出了一声明显的叹息。${He}在你继续轻轻移动手指，触碰到${his}的后部，同时用手指轻触${his}的括约肌并摩擦${his}的臀部时发出低吟。${He}在你用手指围绕${his}的肛门打转时颤抖。你看着${his}的脸，而${he}则是`);
		if (canSee(slave)) {
			r.push(`looking`);
		} else {
			r.push(`gazing`);
		}
		r.push(`正回望着你，渴望地被你持续抚摸${his}的屁股所激起欲望。你继续温柔地挤压${his}的臀部——先是左边，然后是右边，最后是两边一起挤压，${he}忍不住在你的掌控下发出一声呻吟。`);
		if (hasAnyLegs(slave)) {
			r.push(`你抓住${his}的臀部把${his}的身体拉近，让${him}转过身，然后把${him}按弯在你的腿上，`);
			if (slave.inflation === 2) {
				r.push(`${his} 柔软晃动的、被 ${slave.inflationType} 灌满的肚子溢到你的腿上。`);
			} else if (slave.inflation === 1) {
				r.push(`${his} ${slave.inflationType} 膨胀的肚子搁在你的腿上。`);
			} else {
				r.push(`${his}的肚子搁在你的腿上。`);
			}
		} else {
			r.push(`你抓住${his}的臀部把${his}的身体拉近，将${him}转过身来，然后把${his}扭动的身体放到你的腿上，`);
			if (slave.inflation === 2) {
				r.push(`${his} 柔软晃动的、被 ${slave.inflationType} 灌满的肚子溢到你的腿上。`);
			} else if (slave.inflation === 1) {
				r.push(`${his} ${slave.inflationType} 膨胀的肚子搁在你的腿上。`);
			} else {
				r.push(`${his}的肚子搁在你的腿上。`);
			}
		}
		r.push(`你一边看着${his}的臀部，一边捏住${his}的脸颊，用有力的双手揉搓。你用眼睛和双手沿着${his}臀部的轮廓游走，然后拿起软管，将它插入${his}`);
		if (slave.anus > 3) {
			r.push(`gaping`);
		} else if (slave.anus === 3) {
			r.push(`loose`);
		} else if (slave.anus === 2) {
			r.push(`well-used`);
		} else if (slave.anus === 1) {
			r.push(`tight`);
		} else if (slave.anus === 0) {
			r.push(`virgin`);
		}
		r.push(`肛门，并把它调到低档。`);
		if (slave.inflation === 2) {
			r.push(`${His} 肥硕的肚子随着 ${slave.inflationType} 的注入缓慢膨胀。你将手放在 ${his} 的背上，${his} 肿胀的肚子迫使 ${him} 从你的腿上移开。一旦灌肠完成，${he} 的肛门被堵住，你`);
			if (canStand(slave)) {
				r.push(`将 ${him} 推到 ${his}`);
				if (hasBothLegs(slave)) {
					r.push(`feet`);
				} else {
					r.push(`foot`);
				}
			} else {
				r.push(`帮${him}坐上你的书桌`);
			}
			r.push(`并欣赏${his}紧绷的、${slave.skin}的腹部。${He}满意地叹息，然后急切地恳求更多。你轻拍${his}的肚子，并告诉${him}要一直保持${himself}装满两加仑的${slave.inflationType}，直到你另有吩咐。`);
		} else if (slave.inflation === 1) {
			r.push(`${His}胀大的肚子随着${slave.inflationType}缓缓膨胀得更大。你把手伸到${his}的腹部下方，感受它在掌心中隆起。灌肠结束后，${he}被塞住，你`);
			if (canStand(slave)) {
				r.push(`将 ${him} 推到 ${his}`);
				if (hasBothLegs(slave)) {
					r.push(`feet`);
				} else {
					r.push(`foot`);
				}
			} else {
				r.push(`帮${him}坐上你的书桌`);
			}
			r.push(`并欣赏${his}柔软、${slave.skin}的腹部。${He}满足地叹息，然后急切地恳求更多。你轻拍${his}的肚子，并告诉${him}要一直保持${himself}装满四升${slave.inflationType}，直到你另有吩咐。`);
		} else {
			r.push(`${His}的肚子随着${slave.inflationType}慢慢鼓起来。你把手伸到${his}的腹部下方，感受它在掌心膨胀。灌肠完成后，${he}被塞住，你`);
			if (canStand(slave)) {
				r.push(`将 ${him} 推到 ${his}`);
				if (hasBothLegs(slave)) {
					r.push(`feet`);
				} else {
					r.push(`foot`);
				}
			} else {
				r.push(`帮${him}坐上你的书桌`);
			}
			r.push(`并欣赏${his}膨胀的、${slave.skin}的腹部。${He}满足地叹息，然后急切地恳求更多。你轻拍${his}的肚子，并告诉${him}要一直保持${himself}装满两升${slave.inflationType}，直到你另有吩咐。`);
		}
	}
	if (pregDiscovery === 0) {
		slave.inflation += 1;
		if (slave.inflation === 3) {
			if (canWalk(slave) || (canMove(slave) && slave.rules.mobility === "permissive")) {
				r.push(`${He}小心翼翼地离开你的办公室，${he}走时揉着${his}胀鼓鼓的肠子。`);
			} else {
				r.push(`${His} 的肚子沉重地晃动着，${he} 正被搀扶着离开你的办公室。`);
			}
			r.push(`被灌得如此之满，<span class="health dec">肯定对${his}的健康产生了负面影响</span>。`);
			healthDamage(slave, 10);
		} else if (slave.inflation === 2) {
			if (canWalk(slave) || (canMove(slave) && slave.rules.mobility === "permissive")) {
				r.push(`${He}小心翼翼地离开你的办公室，${he}走时揉着${his}饱胀的肠子。`);
			} else {
				r.push(`${His} 的肚子沉重地晃动着，${he} 正被搀扶着离开你的办公室。`);
			}
		} else if (slave.inflation === 1) {
			if (canWalk(slave) || (canMove(slave) && slave.rules.mobility === "permissive")) {
				r.push(`${He}小心翼翼地离开你的办公室，${he}走时揉着${his}鼓胀的肚子。`);
			} else {
				r.push(`${His} 的肚子晃动着，${he} 被人搀扶着走出你的办公室。`);
			}
		}
		SetBellySize(slave);
	}
	App.Events.addParagraph(node, r);
	return node;
};
