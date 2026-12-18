/**
 * Works with slaves that only have balls and no penis.
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fSlaveSelfImpreg = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He, His,
		he, his, him, himself
	} = getPronouns(slave);

	const pfh = (slave.fetish === "pregnancy" && slave.fetishStrength > 50);
	const pfk = (pfh && slave.fetishKnown === 1) || slave.sexualFlaw === "breeder";
	let coop = true;
	let enjoy = true;
	const superfetation = (slave.geneticQuirks.superfetation === 2 && slave.pregKnown === 1) ? 1 : 0;

	let masturbationAction = `jacking off`;
	if (slave.dick === 0) {
		if (canDoVaginal(slave)) {
			masturbationAction = `摩擦 ${his} ${clitDesc(slave, true)}`;
		} else if (canDoAnal(slave)) {
			if (slave.prostate > 0) {
				masturbationAction = `massaging ${his} prostate`;
			} else {
				masturbationAction = `fingering ${his} anus`;
			}
		} else {
			masturbationAction= `stimulating ${his} nipples`;
		}
	}

	if (slave.fetish !== Fetish.MINDBROKEN) {
		if (slave.devotion <= 20) {
			if (slave.devotion < -20) {
				r.push(`${slave.slaveName}`);
				r.push(`鄙视你，并且按原则倾向于怨恨你所做的一切，`);
			} else if (slave.devotion <= 20) {
				r.push(`${slave.slaveName}`);
				r.push(`dislikes you,`);
			}
			if (slave.sexualFlaw === "breeder" || (pfh && slave.fetishStrength > 90)) {
				r.push(`但同时受孕和怀孕的想法对<span class="hotpink">来说是如此诱人</span>，以至于${he}尽管<span class="mediumaquamarine">对</span>心存感激，尽管${himself}。`);
				slave.devotion += 2;
				slave.trust += 1;
			} else if (pfk) {
				r.push(`但${his}明显对怀孕的偏好大大减轻了这种处境的<span class="mediumorchid">屈辱</span>。`);
				coop = false;
				slave.devotion -= 2;
			} else if (pfh) {
				r.push(`但尽管<span class="mediumorchid">处境的屈辱</span>，${his}的抵抗却奇怪地减弱了。很明显，被受孕的想法对<span class="hotpink">来说是</span>奇怪地吸引人${him}。`);
				coop = false;
				slave.devotion -= 4;
			} else {
				if (isAmputee(slave)) {
					r.push(`而这种<span class="gold">独特地令人屈辱</span>的侵犯${his}个人的行为，只会加深${his}对你的<span class="mediumorchid">仇恨</span>。${he}完全无法动弹<span class="gold">的事实，使得这一恐怖的情境</span>变得更加糟糕<span class="mediumorchid">。</span>`);
					slave.devotion -= 1;
					slave.trust -= 1;
				} else {
					r.push(`而且这种<span class="gold">独特地贬低</span>的侵犯${his}个人的行为只会进一步加深${his} <span class="mediumorchid">仇恨</span>。${He}如此激烈地抵抗，以至于你必须<span class="health dec">身体强制${him}</span>去配合这个程序。`);
				}
				coop = false;
				enjoy = false;
				slave.devotion -= 5;
				slave.trust -= 6;
			}
		} else if (pfk) {
			r.push(`${slave.slaveName}`);
			r.push(`<span class="hotpink">真心享受</span>受孕和怀孕，所以${he}很<span class="mediumaquamarine">感激</span>你给了${him}一个机会，能同时如此亲密地了解${his}这个癖好中的两个方面。`);
			slave.devotion += 4;
			slave.trust += 2;
			if (slave.devotion > 50 && V.arcologies[0].FSRepopulationFocus > 10) {
				r.push(`${He} also feels <span class="hotpink">自豪</span> that ${he} can be a <span class="mediumaquamarine">自给自足</span> 为支撑你对未来的愿景，需要有人为你繁衍后代。`);
				slave.devotion += 1;
				slave.trust += 1;
			}
		} else {
			if (pfh) {
				r.push(`尽管你并未察觉自己对怀孕有何特别的喜爱, ${slave.slaveName} seems <span class="hotpink">奇怪地渴望</span> to cooperate with you. It quickly becomes obvious that ${he} is <span class="lightcoral">对怀孕着迷</span> and you've <span class="mediumaquamarine">帮助${him} discover this</span> about ${himself}.`);
				slave.devotion += 1;
				slave.trust += 1;
				slave.fetishKnown = 1;
			} else if (slave.sexualQuirk === "perverted") {
				r.push(`尽管对怀孕并无特别兴趣，但让${himself}受孕的<span class="hotpink">纯粹悖德感</span>确实令${slave.slaveName}感到兴奋。`);
				slave.trust += 1;
			} else if (slave.energy > 90) {
				r.push(`尽管对怀孕没有特别兴趣，但${slave.slaveName}强烈的性欲让${him}对任何性行为都感到兴奋，即使对象是${himself}。`);
			} else if (slave.devotion > 50) {
				r.push(`尽管对怀孕没有特别兴趣，${slave.slaveName} 仍渴望<span class="hotpink">服从你的愿景</span>，即对 ${him} 的愿景。`);
				slave.trust += 1;
				if (slave.devotion > 50 && V.arcologies[0].FSRepopulationFocus > 10) {
					r.push(`${He} also feels <span class="hotpink">自豪</span> that ${he} can be a <span class="mediumaquamarine">自给自足</span> 为支撑你对未来的愿景，需要有人为你繁衍后代。`);
					slave.devotion += 1;
					slave.trust += 1;
				}
				enjoy = false;
			} else {
				r.push(`${slave.slaveName}`);
				r.push(`毫无抗议地配合。${He} 也许并不特别喜欢怀孕或被受孕，但 ${he} 已经被驯服得太彻底，无法反抗或出言反对你。`);
				enjoy = false;
			}
		}
	}

	if (slave.fetish === Fetish.MINDBROKEN) {
		r.push(`${slave.slaveName} 木然地配合着，而你确保 ${he} 被方便地摆放在长椅上，好让你能够触及`);
		if (slave.dick > 0) {
			r.push(`对${his}的生殖器两个方面都进行处理。快速使用血管扩张剂确保${he}准备好表演，即使${he}无法完全理解即将发生的事情。一旦${he}完全勃起，`);
		} else {
			r.push(`到 ${his} 肥沃的 ${slave.mpreg === 1 ? 'anus' : 'pussy'}。一旦正确放置，`);
		}
		r.push(`你的个人助理使用机械玩具高效地刺激${him}达到高潮，而你则拿着一个小容器固定位置以收集${his}的排放物。片刻之后，你已将${slave.slaveName}的种子装入注射器，并将其内容物注入到${his}深处`);
		if (slave.mpreg === 1) {
			r.push(`臀部。`);
		} else {
			r.push(`vagina.`);
		}
	} else if (isAmputee(slave)) {
		if (coop && enjoy) {
			r.push(`尽管${slave.slaveName}帮不上什么忙，${his}的表情在你把${him}放到长椅上并拿出样本容器和注射器时明显兴奋起来。`);
		} else if (enjoy) {
			r.push(`当你把 ${him} 抱到长椅上，并拿出样本杯和注射器时，${slave.slaveName} 的脸上涌动着复杂的情感。`);

			if (slave.dick > maxErectionSize(slave)) {
				r.push(`你无法判断当${he}的过度尺寸如常般干扰到${his}的勃起时，${his}是感到宽慰还是失望，但注射血管扩张剂很快让这个问题变得无关紧要。`);
			}
			r.push(`根据您的指示，您的私人助理带着一 selection of toys 下来，以确保快速射精。愉悦、欲望、恐惧和厌恶在 ${slave.slaveName} 的脸上交织，随着 ${his} 的兴奋逐渐升高，${his} 的臀部开始扭动。当 ${he} 开始射精时，愉悦和欲望最终占了上风，${he} 抛弃了所有顾虑，将 ${his} 的头向后仰去，而 ${his} 的精液则充满了您手中的杯子。`);
			if (!canSee(slave)) {
				r.push(`尽管${he}看不到你在做什么，${his}的表情却全神贯注，几乎如梦似幻，`);
			} else {
				r.push(`${He} 看得入迷，目不转睛`);
			}
			r.push(`当你将注射器装满${his}的精子，滑入${his}`);
			if (slave.mpreg === 1) {
				r.push(`ass,`);
			} else {
				r.push(`vagina,`);
			}
			r.push(`并将内容物喷射进去，深深抵住${his}等候的宫颈。`);
		} else if (coop) {
			r.push(`${slave.slaveName} 是平静温顺的，当你把 ${him} 放在长椅上，拿出一个样本容器和注射器。别无选择的情况下，${he} 抬起 ${his} 的头，享受刺激，而你的个人助理按照你的指示开始刺激 ${him} 以达到高潮。当 ${he} 射精时，你小心地将每一滴都收集到样本杯中，装入注射器，然后直接注射到 ${his} 的宫颈上。`);
		} else {
			r.push(`尽管${slave.slaveName}疯狂扭动，徒劳地试图反抗，你还是把${him}放到长凳上，并拿出取样杯和注射器。由于没有四肢帮助${his}逃脱，${he}只能`);
			if (!canSee(slave)) {
				r.push(`blindly wait`);
			} else {
				r.push(`watch`);
			}
			r.push(`无助而恐惧地看着`);
			if (slave.dick > 0) {
				r.push(`你注射的血管扩张剂使${his}的阳具完全勃起，并且`);
			}
			r.push(`你的私人助理在你的指示下，开始刺激 ${him}. ${He} sobs in helpless despair as ${his} 僵硬的肉棒开始抽动，将极其浓稠精壮的液体灌满杯子 ${his} seed; ${he} frantically shakes ${his} 头部，脸上泪痕斑斑，你将注射器浸入杯中，拉出活塞，然后将其插入 ${his} exposed`);

			if (slave.mpreg === 1) {
				r.push(`ass,`);
			} else {
				r.push(`vagina,`);
			}
			r.push(`并将内容物直接射向${his}子宫的开口。`);
		}
	} else if (coop) {
		if (enjoy) {
			if (slave.dick > 6 && slave.balls <= 4) { // TODO: canPenetrate() needs to be here
				if (slave.dick > maxErectionSize(slave)) {
					r.push(`虽然 ${he} 对于受孕 ${himself} 的想法感到兴奋，但 ${slave.slaveName} 的阴茎太大，难以轻易勃起。注射了一点血管扩张剂后，${he} 就准备好了。因为 ${he} 非常渴望，你只需站在一旁，看着奇迹发生。`);
				} else {
					r.push(`仅仅想到你即将要做的事情，就让${slave.slaveName}完全勃起，一滴精液顺着${his}的阴茎流下，与`);
					if (slave.mpreg === 1) {
						r.push(`润滑剂从${his}的臀瓣间滴落。`);
					} else {
						r.push(`女性的湿润从`);
						if (hasBothLegs(slave)) {
							r.push(`between ${his} 双腿。`);
						} else {
							r.push(`${his} crotch.`);
						}
					}
				}
				if (
					(slave.vagina === 0 && slave.mpreg !== 1) ||
					(slave.anus === 0 && slave.mpreg === 1)
				) {
					r.push(`就失去童贞的方式而言，这可真是够劲的一种。无需任何指示，${slave.slaveName}便握住${his}巨大的肉棒`);
					if (hasBothArms(slave)) {
						r.push(`in both hands`);
					} else if (!hasAnyArms(slave)) {
						r.push(`${he}用${his}的手臂残肢尽力而为`);
					} else {
						r.push(`with ${his} hand`);
					}
					r.push(`然后把它绕过去送入，使头部处于`);
					if (slave.mpreg === 1) {
						r.push(`kissing ${his} 肛门。`);
					} else {
						r.push(`夹在${his}自己的阴唇之间。`);
					}
					r.push(`${He} 只表现出一点点犹豫，随后缓缓将 ${his} 的阴茎插入 ${his} 自己体内，<span class="lime">`);
					if (slave.mpreg === 1) {
						r.push(`穿过${his}的处女后门，</span>`);
					} else {
						r.push(`越过${his}处女膜，</span>`);
					}
					r.push(`直到你能感觉到头部正紧紧地贴靠在 ${his} 自己的宫颈上。`);
					if (slave.mpreg === 1) {
						slave.anus = 1;
					} else {
						slave.vagina = 1;
					}
				} else {
					r.push(`无需任何指示，${slave.slaveName} 便握住了 ${his} 巨大的阴茎`);
					if (hasBothArms(slave)) {
						r.push(`in both hands`);
					} else if (!hasAnyArms(slave)) {
						r.push(`${he}用${his}的手臂残肢尽力而为`);
					} else {
						r.push(`with ${his} hand`);
					}
					r.push(`然后把它绕过去送入，使头部处于`);
					if (slave.mpreg === 1) {
						r.push(`kissing ${his} 肛门。`);
					} else {
						r.push(`夹在${his}自己的阴唇之间。`);
					}
					r.push(`${He} 上下抽动了一下，享受着这种感觉，然后将 ${his} 的阴茎插入 ${his} 自己的身体，直到你能看出尖端已经抵住了 ${his} 自己的宫颈。`);
				}
				r.push(`在没有另一个伴侣可供摩擦发泄的情况下，${slave.slaveName} 不得不依靠`);
				if (hasBothArms(slave)) {
					r.push(`${his} own hands,`);
				} else {
					r.push(`地砖${hasAnyArms(slave) ? ` and ${his} hand` : ``},`);
				}
				r.push(`bucking ${his} 臀部上抬抵住他们，将那根弧度惊人的肉棒顶入 ${his} own body with increasing desperation until ${his} whole body shudders; ${his} cock throbs as ${his}`);
				if (slave.mpreg === 1) {
					r.push(`ass`);
				} else {
					r.push(`vagina`);
				}
				r.push(`急切地喝光${his}自己的精液。`);
			} else {
				if (slave.trust < -20 && slave.dick > 0) {
					r.push(`虽然 ${he} 对于受孕 ${himself} 的想法感到兴奋，但 ${slave.slaveName} 太害怕了，没有帮助就无法勃起。需要注射血管扩张剂来克服 ${his} 的紧张情绪，恢复 ${his} 的阳刚之气。`);
				} else if (slave.dick > maxErectionSize(slave) && slave.dick > 0) {
					r.push(`虽然 ${he} 对于受孕 ${himself} 的想法感到兴奋，但 ${slave.slaveName} 的阴茎太大，难以轻易勃起。注射了一点血管扩张剂后，${he} 就准备好了。因为 ${he} 非常渴望，你只需站在一旁，看着奇迹发生。`);
				} else {
					r.push(`仅仅想到你即将要做的事就让${slave.slaveName} ${slave.dick > 0 ? `完全勃起，一小滴前液顺着流下 ${his} shaft and blending with the` : '正充满期待地看着你，眼中满是'}`);
					if (slave.mpreg === 1) {
						r.push(`润滑剂从${his}的臀瓣间滴落。`);
					} else {
						r.push(`女性的湿润从`);
						if (hasBothLegs(slave)) {
							r.push(`between ${his} 双腿。`);
						} else {
							r.push(`${his} crotch.`);
						}
					}
				}
				// TODO: if slave has lover/wife, let them "do the honors"
				if (slave.dick < 1) {
					r.push(`由于${he}没有可以用来与${himself}性交的器官，你为${slave.slaveName}制造了一个特殊的玩具——一个通过柔性管连接到假阴茎的导尿管，内置微型泵以确保任何液体都能从假阴茎中排出。`);
				} else if (slave.balls > 4) {
					r.push(`由于 ${his} 的睾丸太大，没有其他选择的可能，你为 ${slave.slaveName} 准备了一个特殊的玩具——一个通过柔性管连接到假阴茎的自慰器，内置微型泵以确保自慰器中的任何液体都能排出。`);
				} else {
					r.push(`由于${he}的体型不够大，无法直接与${himself}发生性关系，你为${slave.slaveName}制作了一个特殊的玩具——一个通过柔性管连接到阴茎的高潮穴，内置微型泵以确保高潮穴中的任何液体都能排出。`);
				}
				if ((slave.vagina === 0 && slave.mpreg !== 1) || (slave.anus === 0 && slave.mpreg === 1)) {
					r.push(`说到失去童贞的方式，这可真够厉害的。${slave.slaveName}兴奋地颤抖着，${he}则把那根合成阳具凑了过来`);
					if (hasBothLegs(slave)) {
						r.push(`between ${his} legs`);
					} else {
						r.push(`to ${his} groin`);
					}
					r.push(`并缓缓将它<span class="lime">插入${his}的处子之身`);
					if (slave.mpreg === 1) {
						r.push(`肛门。</span>`);
					} else {
						r.push(`小穴。</span>`);
					}
					if (slave.mpreg === 1) {
						slave.anus = 1;
					} else {
						slave.vagina = 1;
					}
				} else {
					r.push(`${slave.slaveName}急切地将合成杆尽可能深地顶入${his}`);
					if (slave.mpreg === 1) {
						r.push(`ass`);
					} else {
						r.push(`pussy`);
					}
					r.push(`尽可能地深入，显然在幻想${he}正把${his}自己的阴茎顶进${his}`);
					if (slave.mpreg === 1) {
						r.push(`winking anus.`);
					} else {
						r.push(`dripping pussy.`);
					}
				}
				if (slave.dick > 0) {
					r.push(`你帮助${him}将假阴茎固定住，同时${he}将阴道扩张器套在${his}的阴茎上并开始上下抽动。被填满的感觉以及${his}的阴茎被抚摸的刺激让${him}几乎没有时间享受${he}正在做的事情，直到${his}的臀部突然剧烈地扭动，你看到精液从泵中流出，沿着透明的塑料管，流入深深嵌入${slave.slaveName}剧烈跳动的假阴茎底部`);
				} else {
					if (slave.prostate > 0) {
						r.push(`你按摩${his}的前列腺，同时${he}用${himself}的假阴茎在${his}的${slave.mpreg ? anusDesc(slave, true) : vaginaDesc(slave, true)}内进行性交。被填满的感觉以及${his}对前列腺的刺激`);
					} else {
						r.push(`你按摩${his}的${boobsDesc(slave, true)}，同时${he}用${himself}的假阴茎在${his}的${slave.mpreg ? anusDesc(slave, true) : vaginaDesc(slave, true)}内进行性交。被填满的感觉以及${his}对乳头的刺激`);
					}
					r.push(`没给${him}太多时间享受${he}正在做的事情，${his}的臀部突然剧烈扭动，你看到精液从${his}的尿道流出，沿着透明的塑料管，进入深深插入${slave.slaveName}抽搐着的阴茎基部`);
				}
				if (slave.mpreg === 1) {
					r.push(`混蛋。`);
				} else {
					r.push(`vagina.`);
				}
			}
		} else {
			if (slave.devotion > 50 && slave.dick > 0) {
				if (slave.dick > maxErectionSize(slave)) {
					r.push(`无论 ${he} 多么努力，${slave.slaveName} 的鸡巴对 ${him} 来说都实在太大了，${him} 无法靠 ${his} 自己勃起。你正要给 ${him} 注射血管扩张剂来解决这个问题，这时 ${he} 试图从你手中拿走注射器。通常这种冒犯是严重的违规，但很明显 ${his} 的举动只是出于忠诚——${he} 想解决 ${himself} 的这个问题，这样 ${he} 就不会觉得 ${he} 是因为身体上的缺陷而让你失望，而说实话，这并非 ${his} 的错。你松开注射器，看着 ${he} 给 ${himself} 注射实现完全勃起所需的药物。`);
				} else {
					r.push(`尽管对整个过程完全没有性兴趣，${slave.slaveName}还是能迅速在没有任何帮助的情况下让${himself}完全勃起。`);
				}
			} else if (slave.dick > 0) {
				if (slave.dick > maxErectionSize(slave)) {
					r.push(`${slave.slaveName}`);
					r.push(`并没有很努力地尝试勃起，但很明显，${slave.dick > 6 ? "sheer" : "proportional"}的尺寸让${his}的阴茎无论如何都无法勃起。${He}默默地配合你给${him}注射血管扩张剂，以强行让${him}勃起。`);
				} else {
					r.push(`尽管对整个过程完全没有性兴趣，${slave.slaveName}最终还是能在没有任何帮助的情况下让${himself}完全勃起。`);
				}
			}
			// TODO: if slave has lover/wife, let them "do the honors"
			r.push(`你拿出一个样本容器和注射器；${slave.slaveName}明白了这个意思，立刻开始${masturbationAction}。当${he}射精时，${he}小心地将杯子接住。`);
			if (hasBothArms(slave)) {
				r.push(`with one hand`);
			} else {
				r.push(`in front of ${him}`);
			}
			r.push(`接住${his}每一滴阳刚的精液。片刻之后，${he}将注射器浸入容器并抽出活塞。`);
			if (slave.devotion > 50) {
				r.push(`${He}脸微微泛红，把注射器递给你，然后向后躺到长凳上，`);
				if (hasBothLegs(slave)) {
					r.push(`诱人地分开${his}双腿。`);
				} else {
					r.push(`presenting ${himself}.`);
				}
				r.push(`你小心地将注射器插入 ${his}`);
				if (slave.mpreg === 1) {
					r.push(`ass`);
				} else {
					r.push(`vagina`);
				}
				r.push(`尽可能地伸展，然后将 ${his} 的精液直接喷射到 ${his} 等待的宫颈上。`);
			} else {
				r.push(`你从${him}手里接过注射器，示意${him}躺下；${he}就位后，你小心地把注射器插入${his}`);
				if (slave.mpreg === 1) {
					r.push(`ass`);
				} else {
					r.push(`vagina`);
				}
				r.push(`并喷射${his}精子直接对准${his}等待的宫颈。`);
			}
		}
	} else {
		if (enjoy) {
			r.push(`虽然${slave.slaveName}一点也不愿意合作，但你也不必强行拖着${him}。很明显，${his}的抵抗与想要将${himself}填满${his}自己种子的原始欲望相冲突。`);
			if (slave.dick > maxErectionSize(slave) && slave.balls <= 4 && slave.dick > 0) {
				r.push(`由于${his}的阴茎尺寸，你需要给${him}注射血管扩张剂，以便${him}能够充分勃起，此时${his}的阻力最小。`);
				if (slave.vagina === 0) {
					r.push(`You instruct ${him} to fuck ${himself}; by this point, ${he}'s too far gone to object, even though obeying will rob ${him} of ${his} virginity. ${His}`);
					if (hasBothArms(slave)) {
						r.push(`hands shake`);
					} else {
						r.push(`lip quivers`);
					}
					r.push(`带着翻腾的情绪，${he}将${his}的阴茎向上抬起，小心翼翼地将其插入${his}自己的${his}<span class="lime">处女膜`);
					if (slave.mpreg === 1) {
						r.push(`肛门。</span>`);
					} else {
						r.push(`小穴。</span>`);
					}
					if (slave.mpreg === 1) {
						slave.anus = 1;
					} else {
						slave.vagina = 1;
					}
				} else {
					r.push(`你命令${him}去fuck ${himself}；到这个时候，${he}已经彻底崩溃，无法反抗。${His}`);
					if (hasBothArms(slave)) {
						r.push(`hands shake`);
					} else {
						r.push(`lip quivers`);
					}
					r.push(`as ${he} lines ${his} cock up with ${his} own opening; ${he} 发出一声介于啜泣与呻吟之间的声音，同时 ${he} penetrates ${himself}.`);
				}
				r.push(`没有另一个伴侣可以抵住，${slave.slaveName}不得不将${his}那根非凡的阴茎当作一个 dildo，将其滑入${his}越来越湿润的性器官中。羞耻与兴奋的强烈混合促使${him}迅速达到高潮，仅仅几分钟后，你就看到${his}的阴茎在${he}将一个婴儿植入${his}自己肚子时剧烈跳动。`);
			} else {
				if (slave.dick > maxErectionSize(slave)) {
					r.push(`${slave.slaveName} 的睾丸太大，没有其他选择的可能，但 ${he} 仍然太大，难以轻易勃起。你无法判断 ${he} 是对此感到失望还是如释重负，但快速注射血管扩张剂使这个问题变得无关紧要。`);
				} else if (slave.dick > 0) {
					r.push(`${His}的阴茎几乎立刻就变得坚硬挺立，这一事实让${his}的脸庞上浮现出羞耻与兴奋交织的复杂情绪。`);
				}
				r.push(`你拿出一个样本容器和一支注射器; ${slave.slaveName} gets the idea and reluctantly begins ${masturbationAction}. 当 ${he} ejaculates, ${he} 小心翼翼地用一只手端着杯子，接住每一滴 ${his} seed. A moment later ${he} 将注射器浸入容器中，然后抽出活塞。 ${He} 犹豫着，或许是因为释放已经恢复了一些 ${his} self control to ${him}, but before ${he} 能做任何事来逃脱，你按下 ${him} 用一只手按住，将注射器送入 ${his}`);
				if (slave.mpreg === 1) {
					r.push(`anus,`);
				} else {
					r.push(`pussy,`);
				}
				r.push(`当它深深进入${him}体内后立刻压下活塞。`);
				// possible TODO: allow Head Girl to do this part?
			}
		} else {
			r.push(`${slave.slaveName}对你以及你即将强迫${him}去做的事感到厌恶，这使得${his}的合作完全不可能。你被迫用绑带束缚住${him}，${him}一边踢打一边抽泣。`);
			if (slave.dick > 0) {
				r.push(`当${he}感到针头刺入${his}的裆部并注入血管扩张剂时，哭泣声变得越来越响亮。片刻之后，尽管${his}竭尽全力，${he}已经痛苦地勃起，准备让你继续。`);
			}
			r.push(`由于 ${he} 肯定会尽量让这件事变得困难，你选择了最简单的解决办法：`);
			if (slave.dick > 0) {
				r.push(`你拿起避孕套并将其戴到 ${his} penis; once ${he}'s sheathed, you instruct ${V.assistant.name}, using toys, to forcibly stimulate ${him} until ${he} 射精并取下避孕套。`);
			} else {
				r.push(`你拿起一根导尿管，把一端接到杯子上；将它插入${his}的尿道后，你指示${V.assistant.name}用玩具强行刺激${him}，直到${he}射精。`);
			}
			r.push(`将内容物装入注射器并注入${his}体内`);
			if (slave.mpreg === 1) {
				r.push(`ass`);
			} else {
				r.push(`vagina`);
			}
			r.push(`是件简单的事，因为有绑带，片刻之后 ${he} 悲痛地哭泣起来，因为 ${his} 的精子开始涌入 ${his} 等待着的子宫。`);
		}
	}

	const actCount = random(2, 8)+1;
	seX(slave, slave.mpreg ? "anal" : "vaginal", slave, "penetrative", actCount);

	const riskyWeek = isFertile(slave);
	let success = riskyWeek;
	if (V.menstruation === 1 && V.menstruationKnown > 0) {
		const pregChance = riskyWeek ? 95 : 0;
		success = jsRandom(0, 100) < pregChance;
	}

	if (success) {
		success = tryKnockMeUp(slave, 100, 2, slave);
	}

	if (slave.pregKnown === 1) {
		if (success) {
			r.push(`你整周都重复这一仪式，确保 ${slave.slaveName}`);

			if (superfetation === 1) {
				r.push(`已 <span class="lime"> 为 ${his} 的怀孕增添了另一个孩子</span>。`);
			} else {
				r.push(`正<span class="lime">怀着${his}自己的孩子。</span>`);
			}
		}
	} else if (V.pregnancyKnown === 0 && !success) {
		r.push(`尽管整周都在重复这一仪式，${slave.slaveName}<span class="red">未能怀上${his}自己的孩子。</span>`);
	} else {
		r.push(`你整周都在重复这一仪式，期待着`);

		if (superfetation) {
			r.push(`再给 ${slave.slaveName} 的孕期添一个孩子。`);
		} else {
			r.push(`让${slave.slaveName}怀上${his}自己的孩子。`);
		}
	}

	if (FutureSocieties.isActive('FSRestart')) {
		if ((slave.breedingMark !== 1 || V.propOutcome === 0) && V.eugenicsFullControl !== 1) {
			r.push(`谣言四起，关于${slave.pregKnown === 1 && success ? `you` : `your attempts at`} having your slaves breed; the Societal Elite are <span class="red"> very displeased</span> by these rumors.`);
			V.failedElite += 5;
		}
	}

	if (FutureSocieties.isActive('FSRepopulationFocus') && (!FutureSocieties.isActive('FSGenderFundamentalist') || V.arcologies[0].FSRepopulationFocus >= V.arcologies[0].FSGenderFundamentalist)) {
		// seems logical that repop would trump anything else if it's equal-or-more advanced than fundamentalism.
		const delta = (FutureSocieties.isActive('FSGenderFundamentalist'))
			? V.arcologies[0].FSRepopulationFocus - V.arcologies[0].FSGenderFundamentalist
			: V.arcologies[0].FSRepopulationFocus;

		if (delta > 0) {
			r.push(`Society is <span class="green">pleased</span> 通过新增一名奴隶，无论其以何种方式产生。`);
			repX(V.FSSingleSlaveRep*(V.arcologies[0].FSRepopulationFocus/V.FSLockinLevel), "futureSocieties", slave);
		} else {
			r.push(`你社会中的传统势力不赞成这种堕落的繁殖方式，但他们的抱怨被那些认为应不惜一切手段生产更多奴隶的人所反驳。`);
		}
	} else if (FutureSocieties.isActive('FSGenderFundamentalist')) {
		r.push(`社会<span class="red">对这种堕落的繁殖方式感到厌恶</span>。`);
		repX(forceNeg(V.FSSingleSlaveRep*(V.arcologies[0].FSGenderFundamentalist/V.FSLockinLevel)), "futureSocieties", slave);
		V.arcologies[0].FSGenderFundamentalist -= 0.05*V.FSSingleSlaveRep;
	}
	App.Events.addParagraph(node, r);
	return node;
};
