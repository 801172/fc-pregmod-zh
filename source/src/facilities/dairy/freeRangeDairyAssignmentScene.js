/**
 * This scene wants V.dairyRestraintsSetting === 0 && slave.devotion > 0 && slave.fetish !== Fetish.MINDBROKEN
 * @param {FC.SlaveState} slave
 */
App.Facilities.Dairy.freeRangeAssignmentScene = function(slave) {
	const node = new DocumentFragment();

	V.nextButton = "Continue";
	V.nextLink = V.returnTo;
	let r = [];
	const {
		He, His,
		he, him, his, himself
	} = getPronouns(slave);

	const fertUnknown = !fertKnown(slave) && !isMenstruating(slave);
	const potentiallyFertile = isFertile(slave, fertUnknown);

	App.UI.DOM.drawOneSlaveRight(node, slave);

	r.push(`${slave.slaveName} 向奶牛场报到。`);
	if (slave.energy > 90 ) {
		r.push(`${He}很高兴，因为${he}其实很渴望被挤奶。`);
	}
	App.Events.addParagraph(node, r);
	r = [];

	/* AROUSAL WHEN ENTERING */
	let aroused = false;
	if (App.Entity.facilities.dairy.employeesIDs().size > 1 && canSee(slave)) {
		r.push(`而`);
		if (canWalk(slave)) {
			r.push(`walking`);
		} else if (canMove(slave)) {
			r.push(`being helped`);
		} else {
			r.push(`being carried`);
		}
		r.push(`前往 ${his} 指定的摊位，${he} 经过目前在挤奶机旁的其他奶牛。不着急的 ${he} 偶尔会仔细观察一头奶牛。`);
		App.Events.addParagraph(node, r);
		r = [];
		if (slave.fetish === "boobs" && getSlaves().filter(s => s.assignment === Job.DAIRY && s.lactation > 0).size > 0) {
			aroused = true;
			r.push(`${He} 不由自主地对那些乳房被彻底挤奶的景象感到兴奋。`);
			if (slave.sexualFlaw === "breast growth") {
				r.push(`${He}已经幻想将${his}的乳房膨胀到荒谬的程度${(slave.lactation > 0) ? ` so ${he} can produce even more milk` : ""}.`);
			}
		} else if (slave.fetish === "pregnancy" && V.dairyPregSetting === 1) {
			aroused = true;
			r.push(`自动受孕装置目前处于活动状态。它们并不是在工业模式下运行，而是在更温和的模式下运行。每头可育母牛的阴道里都插着一个连接在机械臂上的dildo。这些dildo的尺寸范围很广。有些dildo很小，专门用于刺激敏感区域。其他母牛似乎更喜欢前臂长度的马阴茎，以获得更强烈的刺激。自动插入的速度也各不相同，但所有装置都会完全填满奴隶，确保一滴精液都不会漏出。有些母牛现在正在睡觉，它们各自的刺激器舒适地深埋在阴道中，将精液保留在正确的位置。每当一头母牛达到高潮时，sodomizers可以以荒谬的速度插入，以促进受孕。看到所有这些可爱的孕肚，让${slave.slaveName}感到兴奋。`);
			if (slave.sexualFlaw === "breeder" && potentiallyFertile) {
				r.push(`${He} 也迫不及待地想要受孕。`);
			}
		} else if (slave.fetish === "buttslut" && V.dairyStimulatorsSetting === 1) {
			aroused = true;
			r.push(`自动肛交机目前处于活动状态。它们并不是在工业模式下运行，而是在一种更温和的模式下运行。每头牛的肛门中都插入了一根连接在机械臂上的性爱娃娃。这些性爱娃娃的尺寸范围很广。一些性爱娃娃较小，专门用于刺激敏感区域。其他一些牛似乎更喜欢前臂长度的马阴茎，以获得更强烈的刺激。自动插入的速度也各不相同。有些牛现在正在睡觉，它们各自的刺激器则舒适地深埋在它们的屁股中。每当一头牛达到高潮时，肛交机可以以荒谬的速度进行插入。幸运的是，它们不仅提供营养，还提供润滑。看到所有这些可爱的屁股被不断刺激的景象，让 ${slave.slaveName} 感到兴奋。`);
			if (slave.sexualFlaw === "anal addict") {
				r.push(`${He} 也迫不及待想被肛交。`);
			}
		}
		App.Events.addParagraph(node, r);
		r = [];

		const cow = getSlaves().find(s => s.assignment === Job.DAIRY && s.ID !== slave.ID && s.balls >= 10 && s.dick > 0 && isVirile(slave))?.value;
		if (cow) {
			const {
				He2, His2,
				he2, his2, him2,
			} = getPronouns(cow).appendSuffix("2");
			aroused = true;
			App.UI.DOM.drawOneSlaveRight(node, cow);
			r.push(`天赋异禀的产精奶牛${cow.slaveName}是${V.dairyName}的骄傲。${He2}无力地挂在${his2}挤奶椅上，因${his2}的肉棒受到持续吸吮而剧烈喘息。${He2}显然快要高潮了。很快，`);
			if (hasAnyNaturalEyes(cow)) {
				r.push(his2);
				if (hasBothNaturalEyes(cow)) {
					r.push(`eyes bulge`);
				} else {
					r.push(`eye bulges`);
				}
				r.push(`and`);
			}
			r.push(`${his2} muscles tense.`);
			if (V.dairyStimulatorsSetting === 1 && canDoAnal(cow)) {
				if (cow.prostate !== 0) {
					r.push(`${His2} 的肛门紧贴着 ${his2} 肛门处的假阴茎。自动肛交器加速运转，为 ${his2} 的前列腺提供有力的撞击。`);
				} else {
					r.push(`${He2} 没有 前列腺，所以自动 施虐者 被迫无情地猛击 ${him2} 以让 ${him2} 精液射出。`);
				}
			} else if (V.MilkmaidID !== 0 && (S.Milkmaid.dick > 4 || S.Milkmaid.clit > 4) && canPenetrateAny(S.Milkmaid) && canDoAnal(cow)) {
				r.push(`${S.Milkmaid.slaveName}迅速上前，插入${his2}的后庭，强力将${him2}推过高潮的边缘。`);
			} else {
				r.push(`${His2}的肛门一张一合。`);
			}
			r.push(`${His2}的肉棒抽动着开始释放。非人般大量的精液喷入包裹着${his2}肉棒的容器中。${His2}的高潮似乎持续了好几分钟都不结束。挤奶机让${him2}持续高潮，时间远超自然可能。只有原始的呻吟从${his2}喉咙里逸出。当${his2}的高潮终于消退，${he2}向后瘫倒，带着高潮后的幸福感咧嘴笑着。总的来说，${cow.slaveName}似乎非常乐意当一头奶牛。`);
			if (cow.dickTat === "bovine patterns" ) {
				r.push(`就连 ${his2} 的阴茎也纹成了公牛阴茎的样子。`);
			}
			App.Events.addParagraph(node, r);
			r = [];
			App.UI.DOM.appendNewElement("div", node, `“哞，”${he2} 情欲地呻吟着，模仿母牛。`);
		}
	/* TODO: watch a specific cow, e.g. lover or relative or huge-titted */
	}

	if (aroused) {
		r.push(`这一番淫靡的展示让${slave.slaveName}兴奋起来，${he}几乎被欲望淹没。${He}意识到${he}或许不该对其他母牛表现出那么大的兴趣。`);
		if (slave.dick > 0) {
			r.push(`${He} 感到${his}的血液涌进${his}`);
			if (slave.dick > 8) {
				r.push(`gargantuan`);
			} else if (slave.dick > 6) {
				r.push(`huge`);
			} else if (slave.dick > 2) {
				r.push(`fair-sized`);
			} else {
				r.push(`small`);
			}
			r.push(`鸡巴。`);
		}
		if (slave.vagina > -1 ) {
			r.push(`${His} pussy moistens.`);
		}
		if (slave.lactation > 0) {
			if (slave.nipples === "fuckable") {
				r.push(`乳汁开始从${his}的乳头阴道中渗出。`);
			} else {
				r.push(`${His} 乳汁滴落的乳头变硬了。`);
			}
		}
	} /* AROUSAL WHEN ENTERING END*/
	App.Events.addParagraph(node, r);
	r = [];

	/* GETTING IN */
	r.push(`最终，${slave.slaveName}到达了${his}指定的挤奶站。`);
	let assayedSlave = randomRelatedSlave(slave, s => s.assignment === Job.DAIRY);
	let assayType;
	if (assayedSlave) {
		assayType = relativeTerm(slave, assayedSlave);
	} else if (slave.relationship > 0) {
		assayedSlave = getSlave(slave.relationshipTarget);
		if (assayedSlave && assayedSlave.assignment === Job.DAIRY) {
			assayType = relationshipTerm(slave);
		}
	}
	if (assayType) {
		const {
			He2
		} = getPronouns(assayedSlave).appendSuffix("2");
		App.UI.DOM.drawOneSlaveRight(node, assayedSlave);
		r.push(`${His} ${assayType} ${assayedSlave.slaveName}也在奶场。${He2}在相邻的隔间里。他们俩将被紧挨着挤奶。`);
	}
	App.Events.addParagraph(node, r);
	r = [];

	App.UI.DOM.drawOneSlaveRight(node, S.Milkmaid);
	r.push(`摊位里唯一的“家具”看起来像一把牙医椅。尽管外表颇具医疗气息，但当${he}`);
	if (slave.devotion > 90) {
		r.push(`eagerly`);
	} else if (slave.devotion < 40) {
		r.push(`hesitantly`);
	}
	r.push(`坐进椅子后，发现它其实相当舒服。`);
	if (V.MilkmaidID === 0) {
		r.push(`自动化机械开始运作，为${him}准备挤奶。`);
	} else {
		r.push(`你任命的挤奶女工 ${S.Milkmaid.slaveName} 正在帮助 ${slave.slaveName} 安装挤奶设备。`);
	}
	if (slave.lactation > 0 ) {
		r.push(`吸盘已装上`);
		if (slave.nipples === "fuckable" || slave.nipples === "flat") {
			r.push(`over`);
		} else {
			r.push(`to`);
		}
		r.push(`${his} nipples.`);
	}
	if (slave.balls > 0) {
		if (slave.dick > 0) {
			if (slave.dick > 8) {
				r.push(`一个巨大的容器连接在 ${his} 过大的阴茎上。`);
			} else if (slave.dick > 6) {
				r.push(`一个大型阴茎吸乳器连接在 ${his} 巨大的阴茎上。`);
			} else if (slave.dick > 2) {
				r.push(`一个特殊的阴茎吸乳器被附着在 ${his} 的阴茎上。`);
			} else {
				r.push(`一个吸盘被附着在 ${his}的小阴茎上。由于 ${his}的阴茎令人尴尬地小，甚至用通常用于乳头的吸盘。`);
			}
		} else if (slave.dick === 0) {
			r.push(`一个吸盘被固定在${his}隐藏的射精孔上。`);
		}
	}
	App.Events.addParagraph(node, r);
	r = [];
	if (V.dairyFeedersSetting === 1) {
		r.push(`在椅子的头枕附近，安装了一个人工阴茎。这头牛可以轻松地用${his}的嘴接触到它。当被吸吮时，这个阴茎会提供水分和营养。补充剂包括来自奶牛本身多余的或低质量的牛奶和精液，以及增强泌乳和精液生产的兴奋剂和荷尔蒙。`);
		if (slave.sexualFlaw === "cum addict" || slave.fetish === "cumslut") {
			r.push(`${slave.slaveName}`);
			r.push(`急切地将人造阳具塞进${his}嘴里。${He}试探性地吸了一口。令${his}高兴的是，${he}很快就获得了一股新鲜的类精液营养补充剂作为奖励。然后${he}重新调整固定架，让人造阳具留在${his}嘴里，实际上迫使${himself}继续吸吮这根人造肉棒。`);
		}
	}
	App.Events.addParagraph(node, r);
	r = [];
	r.push(`挤奶椅附带一个小型屏幕，为奶牛提供精神刺激。当然，内容极其色情，充满了令人羞耻的细节。它还包括对正在被挤奶的奶牛，或是其身体孔洞被强行插入的特写直播，画面中充满了黏液、喘息与挣扎。${slave.slaveName} 选择 ${his} 喜欢的节目`);
	if (canSee(slave)) {
		r.push(`to watch.`);
	} else if (canHear(slave)) {
		r.push(`to listen to.`);
	} else {
		r.push(`感受来自那里的震动。`);
	}
	r.push(`It features`);
	if (slave.attrXY > slave.attrXX || slave.behavioralQuirk === "adores men") {
		r.push(`men`);
	} else {
		r.push(`women`);
	}
	if (slave.fetish === Fetish.SUBMISSIVE) {
		r.push(`顺从他们的性伴侣。`);
	} else if (slave.fetish === "cumslut") {
		if (slave.attrXY > slave.attrXX || slave.behavioralQuirk === "adores men") {
			r.push(`直接对着镜头撸动。`);
		} else {
			r.push(`拼命吮吸肉棒。`);
		}
		if (V.dairyFeedersSetting === 1 ) {
			r.push(`乳品喂养者的射精与视频中的事件同步。每次阴茎射精时，${slave.slaveName}都会收到一次类似精液的营养物质，这真的将${him}带入了色情之中。`);
		}
	} else if (slave.fetish === "humiliation") {
		r.push(`being humiliated.`);
	} else if (slave.fetish === "buttslut") {
		r.push(`被肛交。`);
		if (V.dairyStimulatorsSetting === 1) {
			r.push(`乳制品刺激器与视频完全同步。自动肛交器以与视频中阴茎或假阴茎完全一致的方式进行着粗暴的插入与抽插。${slave.slaveName}被这种高度逼真的色情内容震惊得说不出话来。那种感觉就像是视频中被轮奸的那个人，其实就是自己——${him}。`);
		}
	} else if (slave.fetish === "dom") {
		r.push(`支配着他们的性伴侣。`);
	} else if (slave.fetish === "masochist") {
		r.push(`being flogged.`);
	} else if (slave.fetish === "sadist") {
		r.push(`虐待他们的性伴侣。`);
	} else if (slave.fetish === "pregnancy") {
		if (slave.attrXY > slave.attrXX || slave.behavioralQuirk === "adores men") {
			r.push(`fucking pregnant women.`);
		} else {
			r.push(`怀孕期间被强奸。`);
			if (V.dairyPregSetting > 0) {
				r.push(`乳制品刺激器与视频完全同步。植入的阴茎按照视频中那些真实的阴茎或假阴茎插入的方式精准地一寸寸深入。${slave.slaveName}震惊于这种高度逼真的色情内容。感觉就像视频中是${him}被强行贯穿，精液不断喷射进体内，充满每一个角落。`);
			}
		}
	} else {
		r.push(`进行普通的性交。`);
	}
	App.Events.addParagraph(node, r);
	r = [];

	r.push(`性刺激可提高产量。`);
	if (V.MilkmaidID === 0 && V.dairyStimulatorsSetting === 0) {
		r.push(`不幸的是，你的乳制品工厂里既没有提供个人协助的挤奶女工，也没有安装自动 挤奶机。`);
	} else {
		if (V.MilkmaidID !== 0) {
			const {
				He2,
				he2, his2
			} = getPronouns(S.Milkmaid).appendSuffix("2");
			r.push(`你的挤奶女工${S.Milkmaid.slaveName}正在奶房工作。每当有奶牛需要${his2}帮助时，${he2}都乐意效劳。`);
			if ((S.Milkmaid.dick > 4 || S.Milkmaid.clit > 4) && canPenetrateAny(S.Milkmaid)) {
				r.push(`大多数时候，${he2}使用${his2} ${dickOrClit(S.Milkmaid)}来插入母牛。`);
			} else {
				r.push(`缺少 ${S.Milkmaid.dick > 0 ? `penile equipment` : `a clit`} 的合适尺寸，${he2} 依靠 ${his2} 的舌头刺激母牛的性器官。`);
			}
			r.push(`${He2}也非常擅长乳房按摩和手交。`);
			if (V.milkmaidImpregnates === 1 && canPenetrate(S.Milkmaid) && S.Milkmaid.pubertyXY === 1 && S.Milkmaid.ballType === "human") {
				r.push(`如果有可能，${his2} 的职责就是让 ${his2} 的受监护人彻底怀上孩子。`);
			}
			App.Events.addParagraph(node, r);
			r = [];
		}
		if (V.dairyStimulatorsSetting > 0) {
			r.push(`自动肛交器帮助奶牛通过插入它们的肛门来生产。内置在挤奶椅中的传感器测量${slave.slaveName}的肛门容量。`);

			// TODO: Use when virginity setting is added to dairy
			// 	r.push(`机器检测到一个未使用的后端。为了保护${his}的处女膜，自动肛交器保持非活动状态。`);
		 if (!canDoAnal(slave)) {
				r.push(`机器保持不运作，以尊重保护${his} ${anusDesc(slave, true)}的贞操装置。`);
		 } else {
				r.push(`以便为 ${his} 提供充分的刺激`);
				if (slave.anus > 3) {
					r.push(`张开的肛门，自动 施虐者 装备着巨大的马形阴茎。它危险地摇晃着。`);
				} else if (slave.anus > 2) {
					r.push(`经过大量使用过的臀部，自动 施虐者 配备了一个巨大的阴茎。它有漂亮的条纹以提供额外刺激。`);
				} else {
					r.push(`肛门，自动 施虐者 配备了一个相当大的硅胶阴茎。`);
				}
				r.push(`润滑液从顶端的小孔中喷出，让这根人造阳具呈现出非常逼真的预先滴液外观。机械臂轻轻地将其推入 ${slave.slaveName} 的后庭。`);

				if (slave.anus === 0) {
					r.push(`<span class="virginity loss">这破开了 ${his} 的 ${anusDesc(slave, true)}。</span>`);
					slave.anus = 1;
				}

				if (slave.fetish === "buttslut" || slave.sexualFlaw === "anal addict") {
					r.push(`${He} 喜悦得颤抖。`);
				}
				r.push(`很快，自动肛交器将 dildo 插入并抽出 ${his} 的肛门`);
				if (slave.balls > 0 && slave.scrotum > 0) {
					r.push(`${His}`);
					if (slave.balls > 5 ) {
						r.push(`massive`);
					}
					r.push(`球体来回摆动。`);
				}
				// Handle mpreg
				if (V.dairyPregSetting > 0 && slave.mpreg === 0 && potentiallyFertile) {
					r.push(`机器检测到一个 ${fertUnknown ? ` potentially` : ''} 肥沃的肛门子宫并释放大量强效的种子和生育药物。`);
				}
				if (slave.dick > 0) {
					if (slave.prostate !== 0) {
						r.push(`这个假阴茎完美地刺激了${his}的前列腺。精液开始从${his}的鸡巴渗出。`);
					}
					/* TODO: the next lines feel non-canon */
					r.push(`挤奶机在这个设置下停留的时间比正常情况下更长。预射精被视为一种美味，尽可能多地收集，直到对精液产量产生负面影响之前。`);
				} else {
					r.push(`假阳具格外用力地操着${his} ${slave.prostate > 0 ? 'prostate' : 'ass'}，以弥补${his} ${slave.dick > 0 ? 'restrained' : 'lack of'}的阴茎。`);
				}
			}
			App.Events.addParagraph(node, r);
			r = [];
		}
		if (V.dairyPregSetting > 0) {
			r.push(`喷射式 dildo 能让奴隶的子宫充满精液，直到确认怀孕，同时帮助她们为分娩做准备。`);
			if (slave.vagina > -1) {
				// TODO: Use line below when virginity setting is added to dairy
				// r.push(`机器检测到一个处女的阴道。为了保护${his}的处女膜，自动假阴茎会返回到它的外壳中。`);
				if (!canDoVaginal(slave)) {
					r.push(`自动阴茎玩具保持非活动状态，以尊重保护 ${his} ${vaginaDesc(slave, true)} 的贞操装置。`);
				} else {
					r.push(`以便为 ${his} 提供充分的刺激`);
					if (slave.vagina > 3) {
						r.push(`张开的阴道，自动 dildo 装备着巨大的马形阴茎。它危险地摇晃着。`);
					} else if (slave.vagina > 2) {
						r.push(`使用过的阴户，自动阴茎玩具配备了大型阴茎。它有精美的条纹，可提供额外刺激。`);
					} else {
						r.push(`阴道，自动的假阴茎配备了一个相当大的硅胶阴茎。`);
					}
					r.push(`润滑液从顶端的小孔喷出，使这根人造阳具看起来非常逼真，仿佛在使用前就已开始滴液。`);
					r.push(`轻轻地，机械臂将阴茎推入${slave.slaveName}的阴道中。`);
					if (slave.vagina === 0) {
						r.push(`<span class="virginity loss">这打破了${his} ${vaginaDesc(slave, true)}的处女膜。</span>`);
						slave.vagina = 1;
					}

					if (slave.fetish === "pregnancy" || slave.sexualFlaw === "breeder") {
						r.push(`${He} 喜悦得颤抖。`);
					}
					r.push(`很快，自动受孕器就会将阴茎插入 ${his} 的身体中${potentiallyFertile && slave.mpreg === 0 ? `频繁地将大量强效精液直接射入 ${his} womb.` : `.`}`);
				}
			}
		}
	}
	/* GETTING IN END */
	App.Events.addParagraph(node, r);
	r = [];

	/* MILKING ROUTINE */
	if (slave.lactation > 0) {
		r.push(`The milking cups`);
		if (slave.nipples === "fuckable" || slave.nipples === "flat") {
			r.push(`over`);
		} else {
			r.push(`on`);
		}
		r.push(`${his}的乳头开始有节奏地跳动。很快，稳定的乳汁流被吸进储罐里。`);
	}

	if (slave.dick > 0) {
		r.push(`挤奶机利用吸力将${his}的阴茎吸入容器中。`);
		if (slave.dick > 10) {
			r.push(`${His}的阴茎太大，根本不可能再次勃起，所以只是牢牢地附着在顶端。`);
		} else if (slave.dick > maxErectionSize(slave) + 2) {
			r.push(`${He} 几乎要昏过去，因为 ${his} 的大部分血液都涌入了 ${his} 的阴茎。没有机器的帮助，${He} 根本不可能完全勃起。${He} 拼命保持清醒，好让 ${he} 能享受 ${his} 那非人般搏动坚硬着的阴茎。`);
		} else if (slave.dick > maxErectionSize(slave)) {
			r.push(`${He} 感到头晕目眩，因为 ${his} 的大部分血液都涌入了 ${his} 的阴茎。${his} 的身体要维持勃起并不容易。但在机器的帮助下，${he} 能够达到完全搏动着的坚硬勃起。`);
		} else {
			r.push(`它能在几秒钟内让 ${him} 达到完全勃起的状态。`);
		}
		r.push(`机器机械地套弄着 ${his} 的阴茎，但非常令人愉悦。`);
	}
	r.push(`没过多久，${slave.slaveName}就迎来了${his}无数次高潮中的第一次。${His}的肌肉绷紧了。`);
	if (slave.dick > 0) {
		if (slave.scrotum > 0) {
			r.push(`${His}`);
			if (slave.balls > 5 ) {
				r.push(`cum-engorged`);
			}
			r.push(`balls draw up.`);
		}
		r.push(`${His}`);
		if (slave.dick > 8 ) {
			r.push(`gargantuan member`);
		} else if (slave.dick > 6 ) {
			r.push(`huge cock`);
		} else {
			r.push(`dick`);
		}
		r.push(`在容器中抽动着，舒展开来。`);
		if (isVirile(slave)) {
			if (slave.balls >= 50) {
				r.push(`${him}下方的一个特殊储罐盛着${his}巨大睾丸不断产生的精液，而机器正艰难地将其吸走。`);
			} else if (slave.balls >= 37) {
				r.push(`一个连接软管的特殊储罐容纳着${his}巨大睾丸近乎无穷无尽的精液，而机器正费力地将其吸走。`);
			} else if (slave.balls >= 25) {
				r.push(`一个连接软管的特殊储液罐盛着${his}巨大睾丸排出的惊人精液，机器则费力地将其吸走。`);
			} else if (slave.balls >= 10) {
				r.push(`机器吃力地吸吮${his}巨大睾丸中的巨量精液。`);
			} else if (slave.balls > 5) {
				r.push(`${his}那对过大的睾丸射出的大量精液，让这台机器有了可处理的东西。`);
			} else if (slave.balls > 0) {
				r.push(`${His} 精液很快被吸走了。`);
			}
		} else {
			if (slave.pubertyXY === 0 && slave.balls > 0) {
				r.push(`${His} 未成熟的睾丸无法为 ${his} 的射精做出贡献，但这种奇特液体仍会被收集。`);
			} else if (slave.balls > 0) {
				r.push(`${His}和${ballsDesc(slave, true)}对${his}的精液贡献甚微，大大减少了其体积。`);
			} else if (slave.balls === 0) {
				r.push(`${His} 的无睾丸状态阻碍了精液的产生，但射精仍然感觉不错。`);
			}
		}
	}
	if (slave.dick < 1 && slave.balls > 0) {
		r.push(`精液从 ${his} 的尿道喷溅而出，很快被吸走。`);
	}
	if (slave.lactation > 0) {
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`The milking cups`);
		if (slave.nipples === "fuckable" || slave.nipples === "flat") {
			r.push(`over`);
		} else {
			r.push(`on`);
		}
		r.push(`${his}的乳头从有节奏的脉动转变为强烈的吸力。在${his}的高潮帮助下，乳汁从${his}的乳头喷涌而出。`);
		if (slave.boobs > 20000) {
			r.push(`以令人难以置信的巨大数量。${His} 巨大的胸部似乎永远不会干涸。`);
		} else if (slave.boobs > 10000) {
			r.push(`以荒谬巨大的数量。${His} 巨大的乳房似乎在很长一段时间内都不会减少乳汁含量。`);
		} else if (slave.boobs > 5000) {
			r.push(`以强大的喷射力。${His}巨大的乳房可以提供多升的牛奶。`);
		} else if (slave.boobs > 1000) {
			r.push(`已经有一段时间了。${His}丰满的乳房可以储存大量乳汁。`);
		} else if (slave.boobs > 700) {
			r.push(`直到有足够的量可以漂白一杯咖啡。 ${His} 平均的乳房无法储存更多的乳汁。`);
		} else if (V.arcologies[0].FSSlimnessEnthusiast > 80) {
			r.push(`持续了出人意料的长时间。你的摩天大楼成功优化了对小乳房的挤奶过程。`);
		} else {
			r.push(`只持续一小段时间。${His}的小乳房一次无法分泌太多乳汁。`);
		}
	}
	App.Events.addParagraph(node, r);
	r = [];
	if (slave.genes === GenderGenes.FEMALE && slave.prostate > 0 && slave.balls === 0 && slave.vagina > -1) {
		r.push(`${slave.slaveName}`);
		r.push(`没有睾丸，但有功能正常的前列腺。它连接着${his}的尿道，所以${he}会喷出`);
		if (slave.prostate > 2) {
			r.push(`massively`);
		} else {
			r.push(`copiously`);
		}
		r.push(`在${he}高潮时。异国的液体被放在${his}下方的盆中接住`);
		if (slave.vagina >= 0 ) {
			r.push(`dripping pussy.`);
		} else {
			r.push(`featureless crotch.`);
		}
	}
	App.Events.addParagraph(node, r);
	r = [];
	r.push(`随着第一次挤奶周期结束，${slave.slaveName}渐渐进入放松的睡眠。`);
	if (V.dairyFeedersSetting === 1 && (slave.sexualFlaw === "cum addict" || slave.fetish === "cumslut")) {
		r.push(`${He} 疯狂地咧嘴笑着，${he}把阴茎塞在${his}的嘴里。`);
	}
	if (V.dairyPregSetting > 0 && potentiallyFertile && canDoVaginal(slave)) {
		r.push(`${He}在作为受孕者继续其任务时，适应了${his}充满精液的腹部。`);
	}
	if (slave.lactation > 0) {
		r.push(`The milking cups`);
		if (slave.nipples === "fuckable" || slave.nipples === "flat") {
			r.push(`over`);
		} else {
			r.push(`on`);
		}
		r.push(`${his}的乳头跳动得更慢，活力也更弱。泌乳从未完全停止。持续但温和的吸吮有助于增加产奶量，而不会真正排空乳房。`);
		slave.lactationDuration = 2;
		slave.boobs -= slave.boobsMilk;
		slave.boobsMilk = 0;
	}
	if (slave.dick > 0) {
		r.push(`对${his}阴茎的吸吮停止了，让${his}饱受摧残的器官得以${canAchieveErection(slave) ? `go soft and ` : ``}have some rest.`);
	}
	if (slave.balls > 0) {
		r.push(`${His} 睾丸静置${slave.scrotum > 0 ? `, dangling down and relieved` : ''}. 他们已经开始产出更多的精液。他们似乎在等待下一次卸货的机会。`);
	}
	App.Events.addParagraph(node, r);
	App.Events.addParagraph(node, [`下一次泌乳周期即将开始。`]);
	/* MILKING ROUTINE END */
	return node;
};
