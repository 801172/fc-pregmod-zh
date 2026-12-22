App.Interact.fSlaveSlaveAssChoosePartner = class extends App.Interact.BaseChoosePartnerRenderer {
	constructor(slave) {
		super(slave);
		this.intro = `选择将要fuck ${this.slave.slaveName}的屁股的奴隶。`;
		this.execute = App.Interact.fSlaveSlaveAss;
	}

	eligible(candidate) {
		return isSlaveAvailable(candidate) && (canPenetrate(candidate) || candidate.clit >= 4);
	}
};

/**
 * @param {FC.SlaveState} slave
 * @param {FC.SlaveState} rapist
 * @returns {DocumentFragment}
 */
App.Interact.fSlaveSlaveAss = function(slave, rapist) {
	const el = new DocumentFragment();
	let r = [];
	const {
		He, His,
		he, his, him, himself
	} = getPronouns(slave);

	const {
		He2, His2,
		he2, his2, him2, himself2, hers2, wife2
	} = getPronouns(rapist).appendSuffix("2");
	let incestMood;

	seX(slave, "anal", rapist, "penetrative");

	let dickSize;
	if (rapist.dick === 1) {
		dickSize = "pathetic";
	} else if (rapist.dick === 2) {
		dickSize = "tiny";
	} else if (rapist.dick === 3) {
		dickSize = "average";
	} else if (rapist.dick === 4) {
		dickSize = "big";
	} else if (rapist.dick === 5) {
		dickSize = "huge";
	} else if (rapist.dick === 6) {
		dickSize = "gigantic";
	} else if (rapist.dick === 7) {
		dickSize = "titanic";
	} else if (rapist.dick === 8) {
		dickSize = "absurd";
	} else if (rapist.dick === 9) {
		dickSize = "inhuman";
	} else {
		dickSize = "obscene";
	}

	const isIncest = areRelated(slave, rapist);

	r.push(`你看了看你选中的奴隶。`);

	if (rapist.fetish === "dom" && rapist.fetishStrength > 20 && rapist.devotion >= -20) {
		r.push(`由于 ${rapist.slaveName} 喜欢支配他人，得到 ${his2} 并不难`);
		if (rapist.dick > 0) {
			r.push(`${dickSize} dick`);
		} else {
			r.push(`massive clit`);
		}
		r.push(`ready. ${His2}`);
		if (rapist.dick > 0) {
			r.push(`${dickSize} cock`);
		} else {
			r.push(`massive clit`);
		}
		r.push(`迅速勃起，一想到要强迫${himself2}去强奸另一个奴隶就兴奋不已。`);
	} else if (rapist.fetish === "sadist" && rapist.fetishStrength > 20 && rapist.devotion >= -20) {
		r.push(`考虑到可以折磨另一个奴隶的前景`);
		if (rapist.dick > 0) {
			r.push(`${his2} ${dickSize}的阴茎在几秒钟内肿胀成勃起状态。`);
		} else {
			r.push(`${his2} 巨大的阴蒂在几秒钟内完全充血。`);
		}
	} else if ((rapist.fetish === "pregnancy" && rapist.fetishStrength > 20 && rapist.devotion >= -20) && rapist.dick > 0) {
		r.push(`考虑到强奸另一个奴隶的前景，${his2} 的 ${dickSize} 阴茎在几秒钟内就肿胀成剧烈的勃起状态。`);
	} else if (rapist.attrXX > 65 && rapist.devotion >= -20) {
		r.push(`由于${rapist.slaveName}喜欢贴着${his2}`);
		if (rapist.dick > 0) {
			r.push(`${dickSize} penis`);
		} else {
			r.push(`massive clit`);
		}
		r.push(`对女孩们来说，${he2} 不需要太多说服。`);
	} else if (rapist.devotion > 50) {
		r.push(`由于 ${rapist.slaveName} 是献给你的，${he2} 会很乐意去 fuck 任何你告诉 ${him2} 去 fuck 的东西。`);
	} else if (rapist.devotion > 20) {
		r.push(`由于${rapist.slaveName}很听话，${he2}会按照你告诉${him2}去做的事情进行性交。`);
	} else if (rapist.devotion >= -20) {
		r.push(`由于${rapist.slaveName}不抗拒你的意志，${he2}应该会相当顺从。${He2}必须努力才能得到${his2}`);
		if (rapist.dick > 0) {
			r.push(`${dickSize} penis`);
		} else {
			r.push(`massive clit`);
		}
		r.push(`尽管有${his2}的疑虑，但依然很艰难，明显因为你要让${him2}为了你的娱乐而fuck某人而感到不安。`);
	} else {
		r.push(`由于${rapist.slaveName}不太可能心甘情愿地配合，你干脆束缚住${him2}，并直接在最有效的地方注射大剂量的血管扩张剂。${rapist.slaveName}因注射的疼痛而扭动，而当${his2}时，痛楚更甚`);
		if (rapist.dick > 0) {
			r.push(`${dickSize} penis`);
		} else {
			r.push(`massive clit`);
		}
		r.push(`迅速达到痛苦的勃起。`);
	}

	if (isIncest) {
		r.push(`${rapist.slaveName} 明白 ${he2} 即将强暴自己`);
		if (rapist.father === slave.ID && rapist.mother === slave.ID) {
			r.push(`那个既是${his2}母亲又是${his2}父亲的奴隶，`);
		} else if (slave.mother === rapist.ID || slave.father === rapist.ID) {
			r.push(`${his2}自己的${relativeTerm(rapist, slave)}，`);
		} else if (rapist.mother === slave.ID) {
			r.push(`${his2} own mother,`);
		} else if (rapist.father === slave.ID) {
			r.push(`让${him2}受孕的奴隶，`);
		} else {
			r.push(`${his2} ${relativeTerm(rapist, slave)},`);
		}
		if (rapist.sexualQuirk === "perverted" || rapist.behavioralQuirk === "sinful") {
			if (rapist.energy > 60) {
				r.push(`并似乎对仅仅如何就感到相当兴奋`);
				if (rapist.sexualQuirk === "perverted") {
					r.push(`perverted`);
				} else {
					r.push(`sinful`);
				}
				r.push(`that is.`);
				if (canSee(rapist)) {
					r.push(`${rapist.slaveName}的眼睛似乎锁定在${slave.slaveName}诱人的屁股上，彻底被激起，等待着你的命令。`);
				}
			} else {
				r.push(`但尽管有${his2}矛盾的感觉，${his2}的兴奋是显而易见的。`);
			}
			incestMood = "Top";
		} else if (rapist.relationshipTarget === slave.ID && rapist.relationship > 2) {
			r.push(`但由于${he2}已经和${him}有性关系，这之所以特别，只是因为${his2} ${getWrittenTitle(rapist)}正在看着。`);
			incestMood = "Top";
		} else {
			if (rapist.devotion > 95) {
				r.push(`但${his2}对奴隶身份的深深接受，意味着${he2}忍不住渴望取悦与${his2}表现相关的每一个人。`);
				incestMood = "Top";
			} else if (rapist.devotion > 60) {
				r.push(`但 ${his2} 作为奴隶的经历意味着 ${he2} 大多能无视它并专注于性爱。`);
			} else {
				r.push(`而且显然心神不宁。`);
			}
		}
	}

	App.Events.addParagraph(el, r);
	r = [];

	r.push(`接下来，你照料 ${slave.slaveName}。`);

	if (isIncest) {
		r.push(`${slave.slaveName} 完全赤裸且`);
		if (canSee(slave)) {
			r.push(`looking up at`);
		} else {
			r.push(`waiting in front of`);
		}
		if (slave.father === rapist.ID && slave.mother === rapist.ID) {
			r.push(`那个既是${his}母亲又是${his}父亲的奴隶，`);
		} else if (rapist.mother === slave.ID || rapist.father === slave.ID) {
			r.push(`${his} 自己的 ${relativeTerm(slave, rapist)}，`);
		} else if (slave.mother === rapist.ID) {
			r.push(`${his} own mother,`);
		} else if (slave.father === rapist.ID) {
			r.push(`让${him}受孕的奴隶，`);
		} else {
			r.push(`${his} ${relativeTerm(slave, rapist)},`);
		}
		if (slave.sexualQuirk === "perverted" || slave.behavioralQuirk === "sinful") {
			if (slave.energy > 60) {
				r.push(`whose`);
				if (rapist.dick > 0) {
					r.push(`${dickSize} penis`);
				} else {
					r.push(`massive clit`);
				}
				r.push(`站在${him}上方，坚定不动。${He}似乎异常兴奋，满脸通红，颤抖着期待着。`);
			} else {
				r.push(`但尽管有${his}矛盾的情感${his}，逐渐增强的兴奋感却是显而易见的，就像${he}`);
				if (canSee(slave)) {
					r.push(`stares at`);
				} else {
					r.push(`imagines`);
				}
				r.push(`the`);
				if (rapist.dick > 0) {
					r.push(`${dickSize} penis`);
				} else {
					r.push(`massive clit`);
				}
				r.push(`那东西很快就要进入${him}体内了。`);
			}
			if (incestMood === "Top") {
				incestMood = "二者";
			} else {
				incestMood = "Bottom";
			}
		} else if (slave.relationshipTarget === rapist.ID && slave.relationship > 2) {
			r.push(`而且对${his}来说显得平静而诱人`);
			if (slave.relationship === 3) {
				r.push(`sex friend's`);
			} else if (slave.relationship === 4) {
				r.push(`lover's`);
			} else {
				r.push(`slave ${wife2}'s`);
			}
			if (rapist.dick > 0) {
				r.push(`${dickSize} penis`);
			} else {
				r.push(`massive clit`);
			}
			r.push(`那将插入${him}。`);
			if (incestMood === "Top") {
				incestMood = "二者";
			} else {
				incestMood = "Bottom";
			}
		} else {
			if (slave.devotion > 95) {
				r.push(`而${his}对${his}奴隶身份的深深接受让${him}目不转睛`);
				if (canSee(slave)) {
					r.push(`at`);
				} else {
					r.push(`blindly towards`);
				}
				r.push(`the`);
				if (rapist.dick > 0) {
					r.push(`${dickSize} penis`);
				} else {
					r.push(`massive clit`);
				}
				r.push(`在${him}上方，带着情欲的笑容。`);
				if (incestMood === "Top") {
					incestMood = "二者";
				} else {
					incestMood = "Bottom";
				}
			} else if (slave.devotion > 60) {
				r.push(`如果${he}集中注意力，${he}可以忘记那`);
				if (rapist.dick > 0) {
					r.push(`${dickSize} penis`);
				} else {
					r.push(`massive clit`);
				}
				r.push(`直立站在 ${him} 前面的人属于与 ${him} 有关的人。`);
			} else {
				r.push(`并且可以理解地感到不安，`);
				if (canSee(slave)) {
					r.push(`eyes glued to the`);
					if (rapist.dick > 0) {
						r.push(`${dickSize} penis`);
					} else {
						r.push(`massive clit`);
					}
					r.push(`throbbing before ${him}.`);
				} else if (canHear(slave)) {
					r.push(`听着${his}亲戚沉重的呼吸，他的`);
					if (rapist.dick > 0) {
						r.push(`${dickSize} penis`);
					} else {
						r.push(`massive clit`);
					}
					r.push(`将很快进入${him}。`);
				} else {
					r.push(`imagining how the`);
					if (rapist.dick > 0) {
						r.push(`${dickSize} penis`);
					} else {
						r.push(`massive clit`);
					}
					r.push(`${his}的亲属在${him}体内会感受到的`);
				}
			}
		}
	}

	if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishStrength > 60 && slave.fetishKnown === 1 && slave.anus === 0) {
		r.push(`${He}毫无抵抗地将${his}的处女肛门呈现在${rapist.slaveName}面前。这个行为让<span class="virginity loss">强行进入${his}的肛门，</span>，并<span class="hotpink">提醒${him}</span>记住${his}作为顺从奴隶的地位。`);
		slave.anus = 1;
		slave.devotion += 4;
		slave.fetishStrength += 1;
	} else if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishStrength > 60 && slave.fetishKnown === 1) {
		r.push(`${He} 微笑着，${he} 躺下并将 ${his} 的屁股展示给 ${rapist.slaveName}。${He} 开心地享受着被 ${himself} 供人使用。`);
	} else if ((slave.devotion > 20 && slave.anus === 0) ) {
		r.push(`${He} 没有评论就接受了你的命令，并将 ${his} 处女的屁股展示给 ${rapist.slaveName}。当 ${He} 感受到 ${he} 时，${He} 惊讶地发出了一声惊呼。`);
		if (rapist.dick > 0) {
			r.push(`${dickSize} dick`);
		} else {
			r.push(`massive clit`);
		}
		r.push(`进入 ${him}。<span class="hotpink">${He} 被 ${his} 的身体所折服，从而被 </span> 折服成为奴隶。这自然会导致 <span class="virginity loss"> 在 ${his} 的屁股上破裂。</span>`);
		slave.anus = 1;
		slave.devotion += 10;
	} else if (slave.devotion >= -20 && slave.anus === 0) {
		r.push(`${He} 显然对失去……的想法很不高兴 ${his} pearl of great price to ${rapist.slaveName}; this probably isn't what ${he} imagined ${his} first real sexual encounter would be like. Nevertheless, ${he} is <span class="hotpink">broken to slavery</span> by this application of ${his} body, which naturally <span class="virginity loss">will break in ${his} 混蛋。</span>`);
		slave.anus = 1;
		slave.devotion += 4;
	} else if (slave.anus === 0) {
		r.push(`正如你所预料的，${he}拒绝将${rapist.slaveName}的${his}处女膜交给你。由于${he}被束缚，${his}的<span class="devotion dec">惊恐的泪水</span>和<span class="trust dec">害怕的恳求</span>只是${his}反抗的唯一迹象。自然地，这种残酷的行为<span class="virginity loss">将在${his}的肛门处</span>破裂。`);
		slave.devotion -= 5;
		slave.trust -= 5;
		slave.anus = 1;
	}

	if (isAmputee(slave)) {
		r.push(`你把${his}的无肢躯干为${rapist.slaveName}摆好。`);
	} else if (tooBigBreasts(slave)) {
		r.push(`你让${him}为${rapist.slaveName}摆好姿势，脸朝下，这样${his}丰满的胸部就能将${him}无助地压在原地。`);
	} else if (tooBigButt(slave)) {
		r.push(`你让${him}摆好姿势面对${rapist.slaveName}，脸朝下，这样${his}巨大的臀部就能将${him}无助地固定住，给${rapist.slaveName}一个可爱的垫子来抵住。`);
	} else if (tooBigDick(slave)) {
		r.push(`你让${him}为${rapist.slaveName}摆好姿势，脸朝上，这样${he}就被${his}巨大的阴茎压在下面。`);
	} else if (tooBigBalls(slave)) {
		r.push(`你把${him}摆好让${rapist.slaveName}上，面朝下，这样${his}巨大睾丸的重量就把${him}无助地固定住了。`);
	} else if (slave.devotion < -20) {
		r.push(`${He} 尝试拒绝，所以你尽管 ${his} 不愿意被另一个奴隶强奸，仍然限制住 ${him}。`);
	} else if (slave.devotion <= 20) {
		r.push(`${He} 不情愿地服从你的命令，安排 ${himself} 做肛交，尽管 ${his} 明显不愿意被另一个奴隶强奸。`);
	} else if (slave.devotion < 10) {
		r.push(`${He}服从你的命令，安排${himself}进行肛交，尽管${his}对成为他人的奴隶性玩具有些犹豫。`);
	} else {
		r.push(`${He} 高兴地服从你的命令，准备去服侍另一个奴隶。`);
	}

	App.Events.addParagraph(el, r);
	r = [];

	if (slave.devotion < -20 && rapist.devotion < -20) {
		r.push(`既然你有两个被束缚的奴隶，所有活儿都得由你来干。${slave.slaveName}被绑在床上，${his}的肛门可供使用，于是你摆弄${rapist.slaveName}的`);
		if (rapist.dick > 0) {
			r.push(`${dickSize} dick`);
		} else {
			r.push(`strap-on`);
		}
		r.push(`}就位。两个奴隶没有再动，直到你在 ${rapist.slaveName} 的屁股上狠狠扇了一巴掌，并扬言要给 ${him2} 更多同样的，直到 ${he2} 动起来。${rapist.slaveName} 开始非常缓慢地动，几乎只是在轻戳。看着他们机械地动作了一会儿后，你用腿突然把 ${him2} 深深推入 ${slave.slaveName}，一下将 ${him2} 整根没入。你偶尔用电击刺激他们，让他们动作快些。两个奴隶都怨恨你逼他们为你做的事，也害怕你会再逼他们做一次。`);
	} else if (rapist.devotion < -20) {
		r.push(`既然你的肉棒奴隶被束缚着，你命令${slave.slaveName}把${himself}摆到床上展示，然后引导${rapist.slaveName}的`);
		if (rapist.dick > 0) {
			r.push(`${dickSize} dick`);
		} else {
			r.push(`strap-on`);
		}
		r.push(`到位。${slave.slaveName}尽${his}所能，把${himself}顶得喘不过气来，直到你给${rapist.slaveName}狠狠抽了一记屁股，然后承诺要继续这样对待${him2}，直到${he2}开始行动。${He2}仍然不情愿，所以你让${him2}躺下，让${slave.slaveName}骑在${himself}身上直到达到高潮。${He2}对让你让${him2}做这件事感到不满，并担心你会再次强迫${him2}这么做。虽然${slave.slaveName}接受了这种情况，但${he}却用明显歉意的眼神看着${rapist.slaveName}。`);
	} else if (rapist.fetish === "dom" && rapist.fetishStrength > 20 && rapist.devotion > 20) {
		r.push(`${slave.slaveName} 被绑在床上，${his} 的屁股毫无防御地暴露着，然后你告诉那个好色的 ${rapist.slaveName} ，这一切都是 ${hers2} 的安排。奴隶的生活已经让 ${rapist.slaveName} 变得如此顺从，以至于 ${he2} 非常渴望为了 ${his2} 的乐趣而强奸另一个奴隶。${He2} 立刻插入了 ${him} ，一边抚摸、捏弄、舔舐，一边用力抽插，完全享受着 ${his2} 的支配角色，一次次地挑逗着 ${his2} 那个可怜的玩物，让 ${him} 不断哀求释放。`);
		if (slave.fetish === "dom") {
			if (slave.devotion < -20) {
				r.push(`到一天结束时，${slave.slaveName}被摧残的后门已经`);

				if (rapist.dick > 0) {
					r.push(`dripping with cum,`);
				} else {
					r.push(`overflowing with juices,`);
				}
				r.push(`让 ${him} 因 ${his} 的失控而惊恐又厌恶。`);
			} else {
				r.push(`到一天结束时，${slave.slaveName}被摧残的后门已经`);

				if (rapist.dick > 0) {
					r.push(`dripping with cum,`);
				} else {
					r.push(`overflowing with juices,`);
				}
				r.push(`让${him}对${his}缺乏控制感到恼火，不过${he}仍有些享受${himself}。`);
			}
		} else if (slave.fetish === Fetish.SUBMISSIVE) {
			if (slave.devotion < -20) {
				r.push(`到一天结束时，${slave.slaveName}被摧残的后门已经`);

				if (rapist.dick > 0) {
					r.push(`dripping with cum,`);
				} else {
					r.push(`overflowing with juices,`);
				}
				r.push(`让顺从的奴隶惊恐万分，因为${he}觉得这次经历在性方面令人满足。`);
			} else {
				r.push(`到一天结束时，${slave.slaveName}被摧残的后门已经`);

				if (rapist.dick > 0) {
					r.push(`dripping with cum.`);
				} else {
					r.push(`overflowing with juices.`);
				}
				r.push(`这次性经历正是${he}梦寐以求的，让${him}彻底满足。`);
			}
		}
		r.push(`${rapist.slaveName} 躺在床上的 ${him} 身旁，明显处于满足而幸福的状态。`);
	} else if (rapist.energy > 95 && rapist.devotion > 20 && slave.devotion < -20) {
		r.push(`${slave.slaveName}被绑在床上，${his}的屁股毫无防备地暴露着，然后你告诉那个好色的${rapist.slaveName}，这一切都是${hers2}的主意。奴隶的生活已经让${rapist.slaveName}变得如此顺从，以至于${he2}非常渴望强奸另一个奴隶，仅仅是为了这种变态的新奇感。${His}高涨的性欲让${him}持续了很长时间，一次次地将无助的玩具逼到高潮。到了这一天结束时，${slave.slaveName}躺在床上，精疲力尽，${his}的屁股`);
		if (rapist.dick > 0) {
			r.push(`dripping with cum`);
		} else {
			r.push(`overflowing with juices`);
		}
		r.push(`令 ${his} 感到恐惧与怨恨，而 ${rapist.slaveName} 正睡在 ${him} 身旁，显然一副餍足幸福的模样。`);
	} else if (slave.devotion <= 20 || rapist.devotion <= 20) {
		r.push(`你命令${slave.slaveName}上沙发，并告诉${rapist.slaveName}开始吧。他们机械地进行着性交，眼中充满了翻腾的情绪。他们似乎在某种程度上达成了某种非语言的理解，即必须完成这件事，当他们结束并分开时，他们两人都没有真正的不开心。当他们清理自己并离开时，你注意到${rapist.slaveName}似乎对${slave.slaveName}多看了几眼。`);
	} else if (slave.devotion <= 50 || rapist.devotion <= 50) {
		r.push(`你命令 ${slave.slaveName} 和 ${rapist.slaveName} 快点开始。他们一开始机械地进行性交，目光中充满翻腾的情绪，凝视着彼此的眼睛。最终，他们开始享受这种亲密行为，发现彼此之间的愉悦令人感到安慰。他们结束并重新作为奴隶生活，这种亲密的光芒逐渐减弱，随着 ${rapist.slaveName} 的阴茎和 ${slave.slaveName} 的精液充满的肛门滴落消失。`);
	} else {
		r.push(`两个奴隶满脸兴奋、迫不及待地开始干活。他们悠哉地进行前戏，缓慢地摩擦彼此的身体，凝视着对方的眼睛，几乎一刻不停地亲吻、舔舐，口中发出低沉的喘息声。过了一会儿，${slave.slaveName}越过${rapist.slaveName}的肩膀，朝你坐着的地方看去，${his}眼中带着明显的挑逗与邀请之意，仿佛在催促你快点过来。你刚一站起身，准备走过去，他们便迫不及待地翻身，完全不需要任何命令。`);
		if (canDoAnal(slave) && slave.anus > 0) {
			r.push(`展示${slave.slaveName}的肛门。`);
		} else {
			r.push(`邀请你进入${slave.slaveName}拥挤的屁眼。`);
		}
		r.push(`你接受了提议，用你的插入${slave.slaveName}`);
		if (V.PC.dick > 0) {
			r.push(`鸡巴。`);
		} else {
			r.push(`strap-on.`);
		}
		r.push(`在${his2}亲爱的${getWrittenTitle(rapist)}身旁插入紧致孔洞带来的额外刺激下，${rapist.slaveName}极不体面地高潮了，但远没有彻底超负荷的${slave.slaveName}那么猛烈。你们全都瘫倒成一团疲惫而幸福的肉体。`);
	}

	seX(slave, "anal", rapist);

	if (canPenetrate(rapist)) {
		tryKnockMeUp(slave, 25, 0, rapist);
	}

	App.Events.addParagraph(el, r);
	return el;
};
