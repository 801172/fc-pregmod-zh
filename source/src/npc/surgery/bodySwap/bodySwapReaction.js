globalThis.bodySwapReaction = function(body, soul) {
	const el = new DocumentFragment();
	let sight;
	let r = [];
	const {
		He, His,
		he, his, him, himself, girl, hers
	} = getPronouns(soul);
	if (getBestVision(body) === 0 && getBestVision(soul) > 0) {
		sight = -2;/* now blind */
	} else if (getBestVision(body) === 1 && getBestVision(soul) > 1) {
		sight = -1;/* now nearsighted */
	} else if (getBestVision(body) > 0 && getBestVision(soul) === 0) {
		sight = 2;	/* now not blind */
	} else if (getBestVision(body) > 1 && getBestVision(soul) === 1) {
		sight = 1;/* now not nearsighted */
	} else {
		sight = 0;/* no change */
	}
	let end = 0;

	if (body.health.health >= soul.health.health + 10) {
		r.push(`监控显示，${his} <span class="health inc">健康状况</span>相比${his}之前的躯体有所改善。无论发生其他什么情况，${he}很可能会欣赏这一点。`);
	} else if (body.health.health <= soul.health.health - 10) {
		r.push(`监控显示，${his} <span class="health dec">健康状况</span>已从${his}先前的身体退化。无论发生什么，这很可能会让${him}感到不安。`);
	}
	r.push(`现在你只需等待${him}醒来。`);

	App.Events.addParagraph(el, r);
	r = [];

	if (hasAnyArms(body)) { /* (has arms) */
		if (body.fetish === Fetish.MINDBROKEN) {
			r.push(`过了一会儿，${he}开始动弹，${his}的眼睛微微颤动。${He}发出一声低沉的呻吟，伸手去揉${his}的眼睛。${He}停了下来，一脸困惑地盯着看。`);
			if (sight === -2) {
				r.push(`进入<span class="red">那片${his}新世界中的黑暗中。</span> ${He}陷入恐慌，开始剧烈挣扎，直到${he}被制服并注射了镇静剂。希望当${he}再次醒来时，${he}会忘记${he}曾经能够看见的事实。`);
				end = 1;
			} else if (sight === 2) {
				r.push(`在<span class="green">${he}手中现在可以看见了。</span> 视力的馈赠在${him}身上失去了，正如${he}不再在${his}自己的身体里。`);
			} else {
				r.push(`在${his}手中，片刻之后，${he}开始寻找自己的${his}。最终，${he}撞上了${himself}，并意识到它属于${him}。从那时起，${his}旧的身体不过是一片模糊，很快就会被永远遗忘。`);
			}
		} else if (body.devotion > 50) {
			r.push(`过了一会儿，${he}开始动弹，${his}的眼睛微微颤动。${He}发出一声低沉的呻吟，伸手去揉${his}的眼睛。${He}停了下来，一脸困惑地盯着看。`);
			if (sight === -2) {
				r.push(`进入<span class="red">那黑暗的${his}新世界。</span> ${He}勉强保持冷静，接受这是你们为${him}选择的命运。`);
			} else if (sight === -1) {
				r.push(`在<span class="red">${he}手中，现在几乎看不清了。</span> 当${he}眯着眼看它时，${he}意识到这不是${his}自己的，${his}脸上开始浮现出微笑。`);
			} else if (sight === 2) {
				r.push(`在<span class="green">手中，${he}现在可以看见了。</span> ${He}对这样的礼物绝不是不感激，但震惊得一时无法真正回应。然而，当${his}的目光转向你时，${he}迅速脸红并移开了视线。`);
			} else if (sight === 1) {
				r.push(`在手中停留了一瞬间，${he}意识到这不是${his}自己的。${his}脸上开始浮现出微笑，随后当${he}意识到${he}现在可以<span class="green">清晰地看到这个世界时，</span>发出了一声惊呼。`);
			} else {
				r.push(`盯着那只手看了一会儿，${he}才意识到那不是${his}自己的手。${his}脸上开始露出微笑。`);
			}
		} else if (body.devotion > 20) {
			r.push(`过了一会儿，${he}开始动弹，${his}的眼睛微微颤动。${He}发出一声低沉的呻吟，伸手去揉${his}的眼睛。${He}停了下来，一脸困惑地盯着看。`);
			if (sight === -2) {
				r.push(`进入<span class="red">黑暗的${his}新世界。</span> 在短暂地排遣了<span class="gold">悲伤与恐惧后，</span> ${he}深吸一口气，明显压制住${his}情绪，然后回到${his}检查。`);
				body.trust -= 15;
			} else if (sight === -1) {
				r.push(`在<span class="gold">${he}手中，现在几乎什么都看不见了。</span> 当${he} <span class="red">眯起眼睛看它时，</span> ${he}意识到，${his}视力并不是唯一改变的东西。`);
				body.trust -= 5;
			} else if (sight === 2) {
				r.push(`看着 <span class="green">${he} 现在能看到的手。</span> ${He} <span class="hotpink">非常感激</span>，因为 <span class="mediumaquamarine">你愿意给 ${him} 这样的礼物。</span> ${He} 迅速恢复 ${his} 意识，并回头看向 ${his} 手，终于明白 ${he} 现在为什么能看见了。`);
				body.devotion += 15;
				body.trust += 10;
			} else if (sight === 1) {
				r.push(`at the hand for moment before ${he} realizes that it's not ${his} own. ${He} lets out a gasp once ${he} realizes ${he} can <span class="green">see the world clearly now;</span> ${he} accepted ${his} fate already, but ${he}'s <span class="hotpink">quite grateful</span> that <span class="mediumaquamarine">you would give ${his} perfect vision.</span>`);
				body.devotion += 5;
				body.trust += 3;
			} else {
				r.push(`盯着那只手看了一会儿，随后 ${he} 才意识到那不是 ${his} 自己的。`);
			}
		} else {
			r.push(`${He}抬手揉着${his}的眼睛，然后停下来震惊地盯着`);
			if (sight === -2) {
				r.push(`进入<span class="red">黑暗的${his}新世界。</span> 在短暂地驱散了<span class="gold">悲伤与恐惧后，</span> ${he}深吸一口气，明显压制住了${his}情绪。${He}`);
				body.trust -= 15;
			} else if (sight === -1) {
				r.push(`at ${his} hand; an unfamiliar hand that ${he} can <span class="red">just barely see.</span> ${He}`);
				body.trust -= 5;
			} else if (sight === 2) {
				r.push(`在<span class="green">${he}的手上，现在可以看见了。</span> ${He}的<span class="hotpink">非常感激</span>，因为<span class="mediumaquamarine">你愿意给予${him}如此珍贵的礼物。</span> 然而，这份视觉的礼物是短暂的，因为${he}`);
				body.devotion += 15;
				body.trust += 10;
			} else if (sight === 1) {
				r.push(`at ${his} hand; a hand that ${he} <span class="green">can clearly see</span> is not ${his} own. ${He}`);
				body.devotion += 5;
				body.trust += 3;
			} else {
				r.push(`在 ${his} 手中。${He}`);
			}
			r.push(`终于意识到，新身体${he}在${himself}找到的<span class="gold">并非如${he}所希望的那样是噩梦，而是现实。</span> ${He}被你移除了生活中最后的常量${he}而感到<span class="mediumorchid">极度震惊</span>。`);
			body.devotion -= 15;
			body.trust -= 30;
		}

		if (end !== 1) {
			if (body.skin !== soul.skin && canSee(body) && body.fetish !== Fetish.MINDBROKEN) {
				r.push(`${His} <span class="coral">新推出的${body.skin}皮肤</span>是${him}第一眼看到的东西。`);
				if (body.devotion > 50) {
					r.push(`${He} 对这一变化及其对 ${him} 意味着什么深感着迷。`);
				} else if (body.devotion > 20) {
					r.push(`你会去改变${him}如此具有标志性的特征，这已不再令${him}感到惊讶。`);
				} else if (body.devotion >= -20) {
					r.push(`你竟会改变${him}身上如此具有决定性的一点，这<span class="hotpink">令人自愧不如。</span>`);
					body.devotion += 2;
				} else {
					r.push(`你竟会改变${him}身上如此具有决定性的一点，这<span class="gold">令人恐惧。</span>`);
					body.trust -= 2;
				}
			}

			r.push(`${He}将肢体举到${him}面前，逐一弯曲每个`);

			/* (arms)*/
			if (hasAnyProstheticArms(body) && !hasAnyProstheticArms(body)) {
				r.push(`手指，伺服电机随着每次动作发出轻微的嗡鸣声。`);
				if (body.hears <= -2) {
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`${He} 对来自 ${his} 手臂的声音有模糊的反应，但并没有什么实际意义。`);
					} else if (body.devotion >= -20) {
						r.push(`一种病态好奇的神情掠过${his}的面容。`);
					} else {
						r.push(`<span class="mediumorchid">沮丧</span>和<span class="gold">痛苦</span>扭曲了${his}的脸，当${he}悲惨地呻吟时。`);
						body.devotion -= 5;
						body.trust -= 1;
					}
				} else {
					r.push(`自然，${he}还没注意到这一点。`);
				}
			} else if (hasAnyProstheticArms(body)) {
				r.push(`手指，伺服电机随着每次动作发出轻微的嗡鸣声。`);
			} else if (body.fetish === Fetish.MINDBROKEN) {
				r.push(`用手指，仿佛一切如常。`);
			} else if (body.muscles < soul.muscles - 5) { /* (less muscle)*/
				if (body.devotion > 20) {
					r.push(`手指，这条手臂<span class="orange">明显没那么肌肉发达</span>，不如${his}原来的那条。`);
				} else {
					r.push(`手指和注意到 ${his} 的手臂感觉 <span class="orange"> 比 ${he} 记得的要 </span> 更不健壮。${He} 对 ${his} 新出现的虚弱感到恼火，并 <span class="mediumorchid"> 愤怒地皱起了眉头。</span>`);
					body.devotion -= 1;
				}
			} else if (body.muscles > soul.muscles + 5) { /* (more muscle)*/
				if (body.devotion >= -20 || body.fetish !== Fetish.MINDBROKEN) {
					r.push(`手指，手臂<span class="lime">${(canSee(body)) ? `visibly more toned` : `noticeably stronger`}</span>比${his}的旧的那个更……随着${his}握紧拳头，肢体的肌肉微微鼓起。${He}<span class="hotpink">很高兴</span>你会考虑到这么小的细节，并知道现在生活将会轻松许多。`);
					body.devotion += 2;
				} else {
					r.push(`手指。弯曲时，${he}意识到${he}<span class="lime">明显更强壮</span>，比${he}以前更强。<span class="mediumaquamarine">${He}花了一会儿时间品味${his}新获得的力量。</span>`);
					body.trust += 10;
				}
			} else { /* (same muscle (within five units)) */
				if (body.physicalAge < soul.physicalAge - 5) {
					if (!canSee(body)) {
						r.push(`手指。${He} 描摹 ${his}`);
						if (soul.physicalAge >= 40) {
							r.push(`手臂，感受 ${his} 的皮肤 <span class="green">皱纹更少</span>，以及 ${his} 的肌肉更加结实。`);
						} else {
							r.push(`手臂，感受着${he} <span class="green">究竟年轻了多少</span>。`);
						}
					} else {
						r.push(`手指，并注意到<span class="green">${he}究竟年轻了</span>多少。`);
						if (soul.physicalAge >= 40) {
							r.push(`${He}很高兴看到${his}的手现在<span class="green">皱纹减少了</span>，而且覆盖${his}手臂的肌肉现在比以前更结实了。`);
						}
					}
				} else if (body.physicalAge > soul.physicalAge + 5) {
					if (!canSee(body)) {
						r.push(`手指。${He} 描摹 ${his}`);
						if (soul.physicalAge < 40) {
							r.push(`手臂，并感受到<span class="red">皮肤上的${his}皱纹。</span>带着一丝沮丧，${he}放下了${his} ${(hasBothArms(body)) ? `hands` : `hand`} back to ${his} ${(hasBothArms(body)) ? `sides` : `side`}.`);
						} else {
							r.push(`手臂，感受着${he} <span class="red">究竟年长了多少</span>。`);
						}
					} else {
						r.push(`手指，并注意到<span class="red">${he}究竟年长了</span>多少。`);
						if (soul.physicalAge < 40) {
							r.push(`带着沮丧的语气，${he}在看到如今布满${his}新手臂的皱纹后，将${his}的手放回${his}身侧。`);
						}
					}
				} else {
					r.push(`用手指，发现几乎没有区别。`);
				}
			}

			r.push(`${His}的手在${his}脸上游走，寻找着变化。`);

			if (
				(body.piercing.ear.weight !== 0 && soul.piercing.ear.weight === 0) ||
				(body.piercing.eyebrow.weight !== 0 && soul.piercing.eyebrow.weight === 0) ||
				(body.piercing.nose.weight !== 0 && soul.piercing.nose.weight === 0)
			) {
				r.push(`${He} 发现${his}脸上多了几个新的穿孔饰品。`);
			}

			/* ear changes - WIP for future ear shape options */
			r.push(`${He}跑向${his} ${(hasBothArms(body)) ? `hands` : `hand`} over ${his} ears, finding`);
			if (body.hears <= -2 && soul.hears > -2) {
				r.push(`那，<span class="gold">令${his}恐惧的是，</span>没有任何东西能堵住${his}耳道，而这个<span class="red">无声的世界</span>已成为${his}新的现实。`);
				body.trust -= 15;
			} else if (body.hears === -1 && soul.hears > -1) {
				r.push(`那，<span class="gold">令${his}痛苦的是，</span>没有任何东西能阻挡${his}耳道，而${his}<span class="red">听力减弱</span>是再自然不过的事。`);
				body.trust -= 5;
			} else if (body.hears > -2 && soul.hears <= -2) {
				r.push(`那，<span class="hotpink">令${his}欣喜的是，</span>${he}<span class="green">现在可以听见了。</span>虽然${he}可能会质疑你的动机，但这是${he}将珍惜的礼物。`);
				body.devotion += 15;
				body.trust += 10;
			} else if (body.hears > -1 && soul.hears === -1) {
				r.push(`那，<span class="hotpink">令${his}欣喜若狂，</span> ${he}现在可以<span class="green">更清晰地听到声音了。</span> 虽然${he}可能会质疑你的动机，但这是${he}会感激的礼物。`);
				body.devotion += 5;
				body.trust += 3;
			} else {
				r.push(`nothing particularly noteworthy.`);
			}

			if (body.sexualFlaw === "cum addict" && body.lips > soul.lips + 10) { /* (bigger lip+oral fixation) */
				r.push(`${He}慢慢地用${his}指尖抚摸着<span class="lime">柔软的枕头。</span> ${his}的脸泛起红晕，${his}的心跳监测仪的蜂鸣声略微加快了。你知道${he}会好好利用它们的。`);
				if (body.devotion <= 20) {
					r.push(`${He}停顿了一下，开始<span class="hotpink">犹豫地微笑</span>，当${he}感受到${his}那柔软的新嘴唇时。`);
					body.devotion += 2;
				}
			} else if (body.lips > soul.lips + 10) {
				r.push(`${His} 手指拂过 ${his} 的嘴唇，${he} 停顿了片刻，`);
				if (body.fetish === Fetish.MINDBROKEN) {
					r.push(`as if`);
				}
				r.push(`注意到<span class="lime">它们现在更大了</span>，比过去更大。`);
			} else if (body.sexualFlaw === "cum addict" && body.lips < soul.lips - 10) { /* (smaller lip+oral fixation) */
				if (body.devotion > 20) {
					r.push(`${His}的手指停顿了一下，几乎在触到${his}嘴唇时缩了回去。一秒后，它们又回来确认${his}的恐惧。${His}的骄傲与喜悦<span class="orange">消失了。</span>${He}抽了抽鼻子，<span class="mediumorchid">泪水开始顺着${his}脸颊滚落。</span>`);
					body.devotion -= 10;
				} else {
					r.push(`${His}的手猛地一缩，${he}随即将它抽开，仿佛`);
					if (body.voice === 0) {
						r.push(`attempted`);
					}
					r.push(`${him}的眼中涌出了泪水。对于一个珍视${his}嘴唇如${him}的人来说，<span class="orange">的离去</span>是一种真正<span class="mediumorchid">可怕的命运。</span>`);
					body.devotion -= 20;
				}
			} else if (body.lips < soul.lips - 10) {
				r.push(`${His} 手指拂过 ${his} 的嘴唇，${he} 停顿了片刻，`);
				if (body.fetish === Fetish.MINDBROKEN) {
					r.push(`as if`);
				}
				r.push(`注意到<span class="orange">它们现在更小了</span>，比过去更小。`);
			} else {
				r.push(`${His} 手指拂过 ${his} 的嘴唇，${he} 停顿了片刻，`);
				if (body.fetish === Fetish.MINDBROKEN) {
					r.push(`发现它们并没有什么不同。`);
				} else {
					r.push(`觉得它们足够熟悉。`);
				}
			}
			if (body.piercing.lips.weight !== 0 && soul.piercing.lips.weight === 0) {
				r.push(`${He} 抿动 ${his} 嘴唇，注意到穿孔碰在 ${his} 牙齿上发出的明显咔哒声。`);
			}
			if (body.teeth === "removable" && soul.teeth !== "removable") { /* no teeth */
				r.push(`困惑的神情掠过${his}的脸庞，${his}的眉头微微皱起。你看到${him}努力${his}咬紧下颌片刻后，${he}转过${his}头，吐出了一副假牙。`);
				if (body.devotion < -20 && body.fetish !== Fetish.MINDBROKEN) {
					r.push(`${He} <span class="mediumorchid">怒视</span>他们，心里很清楚他们很快又会回到${his}嘴里。`);
					body.devotion -= 2;
				}
			} else if (body.teeth !== "removable" && body.piercing.tongue.weight > 0 && soul.piercing.tongue.weight === 0) { /* (if tongue pierced+has teeth) */
				r.push(`你能隐约听到${him}用${his}舌钉磕碰${his}牙齿的声音。`);
			}
			if (
				(body.tastes !== 0 && soul.tastes === 0) ||
				(body.tastes === 0 && soul.tastes !== 0)
			) {
				r.push(`${He}无法感知${his}味蕾的变化，所以${he}很可能会`);
				if (soul.tastes === 0) {
					r.push(`对${his}的新残疾感到震惊`);
				} else if (body.tastes === 0) {
					r.push(`对${his}扩展的感官感到惊喜`);
				}
				r.push(`在下一餐时回来${his}。`);
			}
			if (
				(body.smells !== 0 && soul.smells === 0) ||
				(body.smells === 0 && soul.smells !== 0)
			) {
				r.push(`${He}要等到${he}离开那间消毒过度的手术室后好一阵子才会意识到，但${he}很可能`);
				if (soul.smells === 0) {
					r.push(`对 ${his} 失去嗅觉感到非常痛苦`);
				} else if (body.smells === 0) {
					r.push(`感激${his}嗅觉的恢复`);
				}
				r.push(`when ${he} does.`);
			}
			if (body.physicalAge < 40 && soul.physicalAge > 50 && body.fetish !== Fetish.MINDBROKEN) {
				if (body.devotion > 20) {
					r.push(`${He}能感觉到<span class="green">缺乏皱纹的</span>脸庞，以及${his}脸上<span class="hotpink">灿烂的笑容。</span>`);
					body.devotion += 2;
				} else {
					r.push(`${He}可以感受到<span class="green">缺乏皱纹</span>的${his}脸，对${his}的未来感到不安。`);
				}
			}

			App.Events.addParagraph(el, r);
			r = [];
			r.push(`${he}在${his}脸上完事后，${he}坐起身，试图审视${his}的新`);

			if (
				(body.weight >= soul.weight + 30) ||
				(body.muscles <= soul.muscles - 30 && body.muscles < 50) ||
				(body.belly >= soul.belly + 10000) ||
				(body.boobs >= soul.boobs + 1000)
			) { /* (If fat/more big breasted/heavily pregnant/physically weaker and/or same or more weight)*/
				r.push(`身体，${he}抬起${his}更沉重的身躯时发出一声吃力的闷哼。`);
			} else if (
				(body.weight <= soul.weight - 30) ||
				(body.muscles >= soul.muscles + 30 && soul.muscles < 50) ||
				(body.belly <= soul.belly - 10000) ||
				(body.boobs <= soul.boobs - 500)
			) { /* (if fat/less big breasted/physically stronger and/or same or less weight/no longer heavily pregnant)*/
				r.push(`身体，这比之前轻松多了。`);
			} else {
				r.push(`身体。`);
			}

			r.push(`当 ${he} 安置好 ${himself} 时，${he}`);
			if (canSee(body)) {
				r.push(`takes a look down,`);
			}
			r.push(`带来 ${his} ${(hasBothArms(body)) ? `hands` : `hand`} to ${his} chest`);

			/* (breast changes)*/
			if (body.boobsImplant > 0 && soul.boobsImplant > 0) { /* (breast implants)*/
				r.push(`and finds`);
				if (body.boobsImplant >= soul.boobsImplant + 20000 && body.fetish === "boobs" && body.fetishKnown) { /* (Massive implants+breast fetish)*/
					r.push(`${he} <span class="lime">仍然有乳房植入物；植入物很容易比任何旧世界女性的都要大。</span>`);
					if (body.devotion >= -20) {
						r.push(` ${his}硅胶巨乳的巨大尺寸让${him}兴奋不已，以至于${he}再也无法抑制住自己。${He}不停地抚摸${his}那对崭新的胸部巨石，直到一阵强烈的高潮<span class="hotpink">席卷了${his}的身体。</span>`);
						body.devotion += 5;
					} else {
						r.push(`${He}拼命试图控制${his}越来越高涨的兴奋，提醒${himself}这些乳房不是赐给${him}供${his}自己享用的。然而，${he}还是忍不住因${his}巨大的假胸填满${his}双臂的重量而兴奋起来。${He}终于在${he}看到你那狼一般的笑容时停止了爱抚。内心深处，<span class="hotpink">${he}很感激，</span>而${he}深情抚摸${his}双球的方式证明了这一点。`);
						body.devotion += 5;
					}
				} else if (body.boobs >= soul.boobs + 20000 && body.fetish === "boobs" && body.fetishKnown) { /* (Massive+breast fetish)*/
					r.push(`${he} <span class="lime">仍然有隆胸植入物 resting on ${his} 胸部。即使它们看起来不明显是植入物，${he} 也几乎无法在 ${his} 新胸部的重量下移动。</span>`);
					if (body.devotion >= -20) {
						r.push(` ${his} 巨大的胸部让 ${him} 非常兴奋，以至于 ${he} 无法抑制自己的情绪。${He} 不停地抚摸 ${his} 新的胸部枕头，直到强烈的高潮 <span class="hotpink"> 奖励 ${him} 享受你的礼物。</span>`);
						body.devotion += 5;
					} else {
						r.push(`${He} 尽力控制 ${his} 逐渐升高的兴奋感，提醒 ${himself} 这些胸部并不是给 ${him} 用来 ${his} 自己享受的。然而，${he} 无法抑制自己对 ${his} 巨大的假乳房重量产生的兴奋。${He} 最终在 ${he} 看到你狼一样的微笑时停止了抚摸。深藏心底，<span class="hotpink">${he} 感激不尽，</span> 而 ${he} 温柔地抚摸 ${his} 气球的方式也证明了这一点。`);
						body.devotion += 5;
					}
				} else if (body.boobsImplant >= soul.boobsImplant + 20000) { /* (Extreme bigger implants)*/
					r.push(`<span class="lime">一对巨大无比的假乳房从${him}中鼓胀而出。</span>`);
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`当${he}检查${his}的乳房时，${he}似乎明白它们现在变得更大了，尽管其中隐藏着什么仍让${his}的头脑困惑。`);
					} else if (body.devotion > 20) {
						r.push(`这个新尺寸令${him}兴奋，${he}也期待着试用它们。`);
					} else {
						r.push(`这种新尺寸对<span class="gold">来说是个</span>巨大的不便${him}，而且它<span class="mediumorchid">激怒了${him}</span>，你竟然会对${him}做出这样的事情。`);
						body.devotion -= 10;
						body.trust -= 10;
					}
				} else if (body.boobs >= soul.boobs + 20000) { /* (Extreme bigger breasts)*/
					r.push(`<span class="lime">一对巨大的乳房从${his}的胸部垂下。</span>`);
					if (body.fetish !== Fetish.MINDBROKEN) {
						r.push(`当${he}感觉到它们时，${he}认出了植入物核心处熟悉的坚硬感。`);
					}
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`当${he}检查${his}的胸部时，${he}似乎明白它们现在变得大了很多。`);
					} else if (body.devotion > 20) {
						r.push(`这个新尺寸令${him}兴奋，${he}也期待着试用它们。`);
					} else {
						r.push(`这种新尺寸对<span class="gold">来说是个</span>巨大的不便${him}，而且它<span class="mediumorchid">激怒了${him}</span>，你竟然会对${him}做出这样的事情。`);
						body.devotion -= 5;
						body.trust -= 5;
					}
				} else if (body.boobs > soul.boobs + 100 && body.fetish === "boobs" && body.fetishKnown) { /* (Bigger+breast fetish)*/
					if (body.devotion > 20) {
						r.push(`<span class="lime">${his}的胸部变大了。</span> ${He}急切地揉捏着${his}的乳房，迫不及待地想让${himself}熟悉它们。${He}咬着${his}的下唇，同时${he}挑逗着${his}的乳头。从${his}脸上的表情来看，你知道${he}会想检验它们。`);
					} else {
						r.push(`<span class="lime">${his}的乳房已经扩大了尺寸。</span> ${He}与这样一个事实作斗争：你显然不是为了${his}的利益才这么做，<span class="hotpink">但决定这比另一个选择要好得多。</span>`);
						body.devotion += 5;
					}
				} else if (body.boobs > soul.boobs + 100) { /* (Bigger breasts)*/
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`乳房。当 ${he} 更仔细地观察时，${he} 看起来明白了 <span class="lime"> 它们现在变大了。</span>`);
					} else if (body.devotion > 20) {
						r.push(`<span class="lime">${his}的胸部增大了。</span> ${He}对${his}新胸的尺寸感到措手不及。${He}把${his} ${(hasBothArms(body)) ? 弹来弹去`palms` : `palm`}, marveling at their mass.`);
					} else {
						r.push(`<span class="lime">${his}的胸部比以往更沉重了。</span> 然而，${he}心里很清楚，这对乳房并非为了${his}的益处或快感。${He}将此视为<span class="mediumorchid">对${his}身体</span>的残酷操纵，而且是在已经对${him}所做的一切之上。`);
						body.devotion -= 5;
					}
				} else if (body.boobs <= soul.boobs - 100 && soul.boobs > 300 && body.fetish === "boobs" && body.fetishKnown) { /* (Smaller breasts + breast fetish)*/
					if (body.devotion > 20) {
						r.push(`<span class="orange">${his} 的胸膛已经缩小了。</span> ${He} 因为失去了 ${he} 曾经所承受的美丽重量而感到悲伤，并努力为你控制住 ${himself}，最终成功了。<span class="mediumorchid">但只是勉强成功而已。</span>`);
					} else {
						r.push(`<span class="orange">那${his}的胸部已不如从前那般丰满。</span> <span class="mediumorchid">泪水涌入${his}的眼眶</span>，${his}的双肩开始颤抖${(body.voice !== 0) ? ` and sobs echo about the room` : ``}. ${He}停顿下来，让${himself}镇定下来，并任由泪水从${his}眼中流尽，然后才继续${his}的身体检查。`);
					}
					body.devotion -= 5;
				} else if (body.boobs <= soul.boobs - 100 && soul.boobs > 300) { /* (Smaller breasts)*/
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`乳房。当 ${he} 更仔细地观察时，${he} 看起来明白了 <span class="orange"> 它们现在变小了。</span>`);
					} else if (body.devotion > 20) {
						r.push(`<span class="orange">那 ${his} 胸口更小。</span> ${He} 不以为意，因为 ${his} 对你的忠诚超过了这可能带来的痛苦。`);
					} else {
						r.push(`<span class="orange">that ${his} 胸部不如从前那么大了。</span> ${He} looks at you with <span class="mediumorchid">anger</span>${(!FutureSocieties.isActive('FSSlimnessEnthusiast')) ? `因为这不仅是对⟦0⟧的残酷操纵 ${his} body, but ${he} 在绝大多数社会眼中，如今已不再那么像个女人` : ``}.`);
						body.devotion -= 2;
					}
				} else { /* (No change (less than a 100 cc's of change)*/
					if (body.devotion > 20 && body.fetish !== Fetish.MINDBROKEN) {
						r.push(`a familiar chest waiting for ${him}.`);
						if (body.physicalAge < soul.physicalAge - 5) { /* (younger)*/
							r.push(`${He} is pleased to see ${his} 乳房如今比之前更加挺翘、光滑。`);
						}
					} else {
						r.push(`that ${his} 乳房大致没有变化。`);
						if ((body.physicalAge < soul.physicalAge - 5) && body.fetish !== Fetish.MINDBROKEN) { /* (younger)*/
							r.push(`当然，除了它们更年轻、更挺翘，这一点 ${he} <span class="hotpink">can't help but appreciate.</span>`);
							body.devotion += 2;
						}
					}
				}
			} else if (body.boobsImplant > 0 && soul.boobsImplant === 0) {
				r.push(`and finds`);
				if (body.boobsImplant >= soul.boobsImplant + 20000 && body.fetish === "boobs" && body.fetishKnown) { /* (Massive implants+breast fetish)*/
					r.push(`<span class="lime">一对巨大的植入物从……鼓出 ${him}.</span>`);
					if (body.devotion >= -20) {
						r.push(`The sheer size of ${his} silicone titans greatly excites ${him} to the point that ${he} can't hold back. ${He} roughly gropes ${his} 新的胸前巨石，直到一阵强烈的性高潮 <span class="hotpink">courses through ${his} 身体。</span>`);
						body.devotion += 5;
					} else {
						r.push(`${He} tries desperately to control ${his} mounting excitement, reminding ${himself} 这对乳房天生就不是为了 ${him} for ${his} own enjoyment. However, ${he} 忍不住因……的重量而兴奋起来 ${his} massive fake mounds filling ${his} arms. ${He} finally stops groping when ${he} sees your wolfish grin. Deep down, <span class="hotpink">${he}'很感激，</span>以及${he}的方式's lovingly caressing ${his} balloons proves it.`);
						body.devotion += 5;
					}
				} else if (body.boobs >= soul.boobs + 20000 && body.fetish === "boobs" && body.fetishKnown) { /* (Massive+breast fetish)*/
					r.push(`<span class="lime">${he} has breast implants hanging from ${his} chest, somewhere. Even if they aren't clearly implants, ${he} can barely move with the weight of ${his} new breasts.</span>`);
					if (body.devotion >= -20) {
						r.push(`The sheer size of ${his} titanic tits greatly excites ${him} to the point that ${he} can't hold back. ${He} shudders against ${his} new chest pillows as ${he} fondles ${himself} until an intense orgasm <span class="hotpink">rewards ${him} for enjoying your gift.</span>`);
						body.devotion += 5;
					} else {
						r.push(`${He} tries desperately to control ${his} mounting excitement, reminding ${himself} 这对乳房天生就不是为了 ${him} for ${his} own enjoyment. However, ${he} 忍不住因……的重量而兴奋 ${his} massive fake mounds filling ${his} arms. ${He} finally stops groping when ${he} sees your wolfish grin. Deep down, <span class="hotpink">${he}'s thankful,</span> and the way ${he}'s lovingly caressing ${his} balloons proves it.`);
						body.devotion += 5;
					}
				} else if (body.boobsImplant >= soul.boobsImplant + 20000) { /* (Extreme bigger implants)*/
					r.push(`<span class="lime">一对极其巨大的假奶，远远地凸出于 ${his} 身体。</span>`);
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`随着 ${he} examines ${his} breasts, ${he} 似乎明白它们如今大了许多，却比以前更加紧实。`);
					} else if (body.devotion > 20) {
						r.push(`This new size excites ${him} and ${he} 期待着对它们进行尝试。`);
					} else {
						r.push(`This new size is a <span class="gold">massive inconvenience</span> for ${him} and it <span class="mediumorchid">infuriates ${him}</span> 你竟然会对……做出这种事 ${him}.`);
						body.devotion -= 10;
						body.trust -= 10;
					}
				} else if (body.boobs >= soul.boobs + 20000) { /* (Extreme bigger breasts)*/
					r.push(`<span class="lime">一对巨大的乳房垂挂在 ${his} 胸口。</span>`);
					if (body.fetish !== Fetish.MINDBROKEN) {
						r.push(`随着 ${he} moves, ${he} 察觉到它们核心处熟悉的坚挺。`);
					}
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`随着 ${he} examines ${his} breasts, ${he} 似乎明白它们现在大了许多，却比以前柔软得多。`);
					} else if (body.devotion > 20) {
						r.push(`This new size excites ${him} and ${he} 期待着对它们进行尝试。`);
					} else {
						r.push(`This new size is a <span class="gold">massive inconvenience</span> for ${him} and it <span class="mediumorchid">infuriates ${him}</span> 你竟然会对……做出这种事 ${him}.`);
						body.devotion -= 5;
						body.trust -= 5;
					}
				} else if (body.boobs > soul.boobs + 100 && body.fetish === "boobs" && body.fetishKnown) { /* (Bigger+breast fetish)*/
					if (body.devotion > 20) {
						r.push(`<span class="lime">${his} bust has grown.</span> ${He} gropes ${his} mammaries eagerly, desperate to familiarize ${himself} with them. ${He} bites ${his} lower lip as ${he} teases ${his} nipples. From the look on ${his} face, you know ${he}'会想考验她们。`);
					} else {
						r.push(`<span class="lime">${his} 乳房变大了。</span> ${He} 纠结于你显然没有做过这件事的事实 ${his} benefit, <span class="hotpink">但认定这肯定比另一种选择要好。</span>`);
						body.devotion += 5;
					}
				} else if (body.boobs > soul.boobs + 100) { /* (Bigger breasts)*/
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`breasts. As ${he} examines them closer, ${he} seems to understand that <span class="lime">they are bigger now.</span>`);
					} else if (body.devotion > 20) {
						r.push(`<span class="lime">${his} bust has grown.</span> ${He} 对……的尺寸措手不及 ${his} new chest. ${He} bounces them in ${his} ${(hasBothArms(body)) ? `palms` : `palm`}, marveling at their firmness.`);
					} else {
						r.push(`<span class="lime">${his} 胸部因植入物而沉重。</span> 然而, ${he} 然而很清楚，这些乳房不是给 ${his} benefit or pleasure. ${He} views this as a <span class="mediumorchid">cruel manipulation of ${his} body</span> 除了已经对它做过的那些之外 ${him}.`);
						body.devotion -= 5;
					}
				} else if (body.boobs <= soul.boobs - 100 && soul.boobs > 300 && body.fetish === "boobs" && body.fetishKnown) { /* (Smaller breasts + breast fetish)*/
					if (body.devotion > 20) {
						r.push(`<span class="orange">${his} bust has shrunk.</span> ${He} 为失去那美丽的重量而悲伤 ${he} once bore and struggles to keep ${himself} under control for your sake, <span class="mediumorchid">barely.</span>`);
					} else {
						r.push(`<span class="orange">${his} 胸部不如从前那么大了。</span> <span class="mediumorchid">Tears leap into ${his} eyes</span> as ${his} shoulders begin to shake${(body.voice !== 0) ? `，抽泣声在房间里回荡` : ``}. ${He} pauses to gather ${himself} 一起，让泪水从 ${his} eyes before continuing ${his} bodily inspection.`);
					}
					body.devotion -= 5;
				} else if (body.boobs <= soul.boobs - 100 && soul.boobs > 300) { /* (Smaller breasts)*/
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`breasts. As ${he} examines them closer, ${he} seems to understand that <span class="orange">they are smaller now.</span>`);
					} else if (body.devotion > 20) {
						r.push(`<span class="orange">${his} chest is smaller.</span> ${He} shrugs this off, as ${his} 对你的忠诚压过了这可能造成的任何痛苦。`);
					} else {
						r.push(`<span class="orange">${his} 胸部不如从前那么大了。</span> ${He}`);
						if (canSee(body)) {
							r.push(`looks at`);
						} else {
							r.push(`faces`);
						}
						r.push(`you with <span class="mediumorchid">anger</span>${(!FutureSocieties.isActive('FSSlimnessEnthusiast')) ? `因为这不仅是对${his}身体的残酷操控，而且${he}在绝大多数社会成员眼中现在更不像一个女人了` : ``}.`);
						body.devotion -= 2;
					}
				} else { /* (No change (less than a 100 cc's of change)*/
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`the same chest ${he} had before, except maybe firmer than ${his} addled brain remembers.`);
					} else if (body.devotion > 20) {
						r.push(`a familiar chest waiting for ${him}. ${He} quickly realizes ${his} mistake once ${he} squeezes them.`);
						if (body.physicalAge < soul.physicalAge - 5) { /* (younger)*/
							r.push(`${He} is pleased to see ${his} 乳房如今比之前更加挺翘、光滑。`);
						}
					} else {
						r.push(`that ${his} 乳房大致没有变化。 ${He} quickly realizes ${his} mistake once ${he} squeezes them.`);
						if (body.physicalAge < soul.physicalAge - 5) { /* (younger)*/
							r.push(`当然，除了它们更年轻、更挺翘，这一点 ${he} <span class="hotpink">can't help but appreciate.</span>`);
							body.devotion += 2;
						}
					}
				}
			} else if (body.boobsImplant === 0 && soul.boobsImplant > 0) {
				if (body.boobs <= 300 && body.fetish === "boobs" && body.fetishKnown) { /* flat+fetish*/
					if (body.devotion > 20) {
						r.push(`and finds <span class="orange">not only ${his} implants gone, but ${his} breasts entirely.</span> ${He} is saddened by ${his} flat chest and struggles to keep ${himself} under control for your sake, <span class="mediumorchid">barely.</span>`);
					} else {
						r.push(`and finds that <span class="orange">${his} 植入物已经不见了，连同其余的 ${his} 乳房。</span> <span class="mediumorchid">Tears leap into ${his} eyes</span> as ${his} shoulders begin to shake${(body.voice !== 0) ? ` and sobs echo about the room` : ``}. ${He} pauses to gather ${himself} 一起擦去从……流下的泪水 ${his} eyes before continuing ${his} bodily inspection.`);
					}
					body.devotion -= 5;
				} else if (body.boobs <= 300) { /* flat*/
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`and finds that <span class="orange">${his} 植入物和乳房已经完全消失了。</span> This draws no reaction from ${him}.`);
					} else if (body.devotion > 20) {
						r.push(`and finds nothing. <span class="orange">Not only have ${his} implants been removed, but ${he}'已经完全变平了。</span> It is what it is.`);
					} else {
						r.push(`and finds nothing. <span class="orange">Not only have ${his} implants been removed, but ${he}'已经完全变平了。</span>`);
						if (!FutureSocieties.isActive('FSSlimnessEnthusiast')) {
							r.push(`${He} knows much of society will view ${him} 作为一个低等的人，并且是……的一部分 ${him} feels the same.`);
						}
						r.push(`这感觉像是对……的残忍操纵 ${his} body and ${he} <span class="mediumorchid">hates you</span> a little more for it.`);
						body.devotion -= 2;
					}
				} else if (body.boobs >= soul.boobs + 20000 && body.fetish === "boobs" && body.fetishKnown) { /* (Massive+breast fetish)*/
					r.push(`<span class="lime">却发现只有乳房。</span> 随着 ${he} thoroughly gropes them, ${he} can just make out that ${he} no longer has implants.`);
					if (body.devotion >= -20) {
						r.push(`The sheer size of ${his} titanic tits greatly excites ${him} to the point that ${he} can't hold back. ${He} shudders against ${his} 新的胸部肉垫，伴随着一阵强烈的性高潮 <span class="hotpink">rewards ${him} for enjoying your gift.</span>`);
						body.devotion += 5;
					} else {
						r.push(`${He} tries desperately to control ${his} mounting excitement, reminding ${himself} 这对乳房天生就不是为了 ${him} for ${his} own enjoyment. However, ${he} 忍不住因……的重量而兴奋 ${his} massive mounds filling ${his} arms. ${He} finally stops squirming when ${he}`);
						if (canSee(body)) {
							r.push(`看到你狼一般的咧嘴笑容。`);
						} else {
							r.push(`feels your gaze.`);
						}
						r.push(`在内心深处, <span class="hotpink">${he}'s thankful,</span> and the way ${he}'s lovingly caressing ${his} boobs proves it.`);
						body.devotion += 5;
					}
				} else if (body.boobs >= soul.boobs + 20000) { /* (Extreme bigger breasts)*/
					r.push(`<span class="lime">却发现一对硕大的乳房悬挂在 ${his} 胸口。</span>`);
					if (body.fetish !== Fetish.MINDBROKEN) {
						r.push(`随着 ${he} fondles them, ${he} can just make out that ${he} no longer has implants.`);
					}
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`随着 ${he} examines ${his} breasts, ${he} 似乎明白它们如今大多了。`);
					} else if (body.devotion > 20) {
						r.push(`This new size excites ${him} and ${he} 期待着对它们进行尝试。`);
					} else {
						r.push(`This new size is a <span class="gold">massive inconvenience</span> for ${him} and it <span class="mediumorchid">infuriates ${him}</span> 你竟然会对……做出这种事 ${him}.`);
						body.devotion -= 5;
						body.trust -= 5;
					}
				} else if (body.boobs > soul.boobs + 100 && body.fetish === "boobs" && body.fetishKnown) { /* (Bigger+breast fetish)*/
					if (body.devotion > 20) {
						r.push(`<span class="lime">and finds ${his} 奶子比以往更大，却没有假体。</span> ${He} gropes ${his} mammaries eagerly, desperate to familiarize ${himself} with them. ${He} bites ${his} lower lip as ${he} teases ${his} nipples. From the look on ${his} face, you know ${he}'会想考验她们。`);
					} else {
						r.push(`<span class="lime">and finds that ${his} 乳房尺寸增大了，却没有假体。</span> ${He} 纠结于你显然没有做过这件事的事实 ${his} benefit, <span class="hotpink">但认定这肯定比另一种选择要好。</span>`);
						body.devotion += 5;
					}
				} else if (body.boobs > soul.boobs + 100) { /* (Bigger breasts)*/
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`breasts. As ${he} examines them, ${he} seems to understand that <span class="lime">they are bigger now.</span>`);
					} else if (body.devotion > 20) {
						r.push(`<span class="lime">and finds ${his} bust has grown.</span> ${He} 对……的尺寸措手不及 ${his} new chest. ${He} bounces them in ${his} ${(hasBothArms(body)) ? `palms` : `palm`}, 惊叹于无硅胶肉体的晃动。`);
					} else {
						r.push(`<span class="lime">and finds ${his} 胸部比以往更沉重，并非因为硅胶。</span> 然而, ${he} 然而很清楚，这些乳房不是给 ${his} benefit or pleasure. ${He} views this as a <span class="mediumorchid">cruel manipulation of ${his} body</span> 除了已经对它做过的那些之外 ${him}.`);
						body.devotion -= 5;
					}
				} else if (body.boobs <= soul.boobs - 100 && soul.boobs > 300 && body.fetish === "boobs" && body.fetishKnown) { /* (Smaller breasts + breast fetish)*/
					if (body.devotion > 20) {
						r.push(`<span class="orange">and finds ${his} bust has shrunk.</span> ${He} is saddened by the loss of ${his} implants and struggles to keep ${himself} under control for your sake, <span class="mediumorchid">barely.</span>`);
					} else {
						r.push(`<span class="orange">and finds that ${his} 胸部不如从前那么大了。</span> <span class="mediumorchid">Tears leap into ${his} eyes</span> as ${his} natural breasts begin to quiver${(body.voice !== 0) ? `，抽泣声在房间里回荡` : ``}. ${He} pauses to gather ${himself} together and wipes the tears from ${his} eyes before continuing ${his} bodily inspection.`);
					}
					body.devotion -= 5;
				} else if (body.boobs <= soul.boobs - 100 && soul.boobs > 300) { /* (Smaller breasts)*/
					if (body.devotion > 20) {
						r.push(`<span class="orange">and finds that ${his} implants have been removed.</span> ${He} shrugs this off, as ${his} 对你的忠诚压过了这可能造成的任何痛苦。`);
					} else {
						r.push(`<span class="orange">and finds that ${his} 胸部不如从前那么大了。</span> ${He}`);
						if (canSee(body)) {
							r.push(`looks`);
						} else {
							r.push(`gazes`);
						}
						r.push(`at you with <span class="mediumorchid">anger${(!FutureSocieties.isActive('FSSlimnessEnthusiast')) ? `</span>，因为这不仅是对${his}身体的残忍操纵，而且在绝大多数社会眼中，${he}现在更不算女人了。` : `.</span>`}`);
						body.devotion -= 2;
					}
				} else { /* (No change (less than a 100 cc's of change)*/
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`and finds nothing off about ${his} 胸口。`);
					} else if (body.devotion > 20) {
						r.push(`并发现一个熟悉的箱子正等着 ${him}, albeit <span class="coral">implant free.</span>`);
						if (body.physicalAge < soul.physicalAge - 5) { /* (younger)*/
							r.push(`${He} is pleased to see ${his} 乳房如今比之前更加挺翘、光滑。`);
						}
					} else {
						r.push(`and finds that ${his} 胸部大致相同，只是它们的 <span class="coral">missing implants.</span>`);
						if (body.physicalAge < soul.physicalAge - 5) { /* (younger)*/
							r.push(`当然，除了它们更年轻、更挺翘，这一点 ${he} <span class="hotpink">can't help but appreciate.</span>`);
							body.devotion += 2;
						}
					}
				}
			} else {
				if (body.boobs <= 300 && soul.boobs > 300 && body.fetish === "boobs" && body.fetishKnown) { /* flat+fetish*/
					if (body.devotion > 20) {
						r.push(`and finds <span class="orange">no tits at all.</span> ${He} is saddened by ${his} flat chest and struggles to keep ${himself} 为了你而克制住，并且成功了。 <span class="mediumorchid">Barely.</span>`);
					} else {
						r.push(`and finds <span class="orange">no tits at all.</span> <span class="mediumorchid">Tears leap into ${his} eyes</span> as ${his} shoulders begin to shake${(body.voice !== 0) ? ` and sobs echo about the room` : ``}. ${He} pauses to gather ${himself} 一起，让泪水从 ${his} eyes before continuing ${his} bodily inspection.`);
					}
					body.devotion -= 5;
				} else if (body.boobs <= 300 && soul.boobs > 300) { /* flat*/
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`and <span class="orange">finds nothing.</span> ${He} 不过似乎并不在意。`);
					} else if (body.devotion > 20) {
						r.push(`and finds nothing; <span class="orange">${his} breasts are completely gone.</span> 至少这确实是实实在在的减负 ${his} 胸口。`);
					} else {
						r.push(`and finds nothing; <span class="orange">${his} breasts are completely gone.</span>`);
						if (!FutureSocieties.isActive('FSSlimnessEnthusiast')) {
							r.push(`${He} knows much of society will view ${him} 作为一个低等的人，并且是……的一部分 ${him} feels the same.`);
						}
						r.push(`这感觉像是对……的残忍操纵 ${his} body and ${he} <span class="mediumorchid">hates you</span> a little more for it.`);
						body.devotion -= 2;
					}
				} else if (body.boobs >= soul.boobs + 20000 && body.fetish === "boobs" && body.fetishKnown) { /* (Massive+breast fetish)*/
					r.push(`and finds <span class="lime">nothing but breast.</span> 随着 ${he} jiggles them back and forth between ${his} arms, ${he} 能辨认出它们都是天然的。`);
					if (body.devotion >= -20) {
						r.push(`The sheer size of ${his} titanic tits greatly excites ${him} to the point that ${he} can't hold back. ${He} shudders against ${his} 新的胸部肉垫，伴随着一阵强烈的性高潮 <span class="hotpink">rewards ${him} for enjoying your gift.</span>`);
						body.devotion += 5;
					} else {
						r.push(`${He} tries desperately to control ${his} mounting excitement, reminding ${himself} 这对乳房天生就不是为了 ${him} for ${his} own enjoyment. However, ${he} 忍不住因……的重量而兴奋 ${his} massive mammaries between ${his} arms. ${He} finally stops fondling when ${he}`);
						if (canSee(body)) {
							r.push(`看到你狼一般的咧嘴笑容。`);
						} else {
							r.push(`feels your gaze.`);
						}
						r.push(`在内心深处, <span class="hotpink">${he}'s thankful,</span> and the way ${he}'s lovingly caressing ${his} chest pillows proves it.`);
						body.devotion += 5;
					}
				} else if (body.boobs >= soul.boobs + 20000) { /* (Extreme bigger breasts)*/
					r.push(`and finds a <span class="lime">pair of massive tits hanging from ${his} 胸口。</span>`);
					if (body.fetish !== Fetish.MINDBROKEN) {
						r.push(`随着 ${he} feels them, ${he} 能清楚地看出它们完全是天然的。`);
					}
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`随着 ${he} examines ${his} breasts, ${he} 似乎明白它们如今大多了。`);
					} else if (body.devotion > 20) {
						r.push(`This new size excites ${him} and ${he} 期待着对它们进行尝试。`);
					} else {
						r.push(`This new size is a <span class="gold">massive inconvenience</span> for ${him} and it <span class="mediumorchid">infuriates ${him}</span> 你竟然会对……做出这种事 ${him}.`);
						body.devotion -= 5;
						body.trust -= 5;
					}
				} else if (body.boobs > soul.boobs + 100 && body.fetish === "boobs" && body.fetishKnown) { /* (Bigger+breast fetish)*/
					if (body.devotion > 20) {
						r.push(`and finds <span class="lime">${his} tits are bigger than ever.</span> ${He} gropes ${his} mammaries eagerly, desperate to familiarize ${himself} with them. ${He} bites ${his} lower lip as ${he} teases ${his} nipples. From the look on ${his} face, you know ${he}'会想考验她们。`);
					} else {
						r.push(`and finds <span class="lime">${his} 乳房变大了。</span> ${He} 纠结于你显然没有做过这件事的事实 ${his} benefit, <span class="hotpink">但认定这肯定比另一种选择要好。</span>`);
						body.devotion += 5;
					}
				} else if (body.boobs > soul.boobs + 100) { /* (Bigger breasts)*/
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`and finds breasts. As ${he} examines them, ${he} seems to understand that <span class="lime">they are bigger now.</span>`);
					} else if (body.devotion > 20) {
						r.push(`and finds <span class="lime">${his} bust has grown.</span> ${He} 对……的尺寸措手不及 ${his} new chest. ${He} bounces them in ${his} ${(hasBothArms(body)) ? `palms` : `palm`}, marveling at the motion of ${his} soft flesh.`);
					} else {
						r.push(`and finds that <span class="lime">${his} chest is heavier than ever.</span> 然而, ${he} 然而很清楚，这些乳房不是给 ${his} benefit or pleasure. ${He} views this as a <span class="mediumorchid">cruel manipulation of ${his} body</span> 除了已经对它做过的那些之外 ${him}.`);
						body.devotion -= 5;
					}
				} else if (body.boobs <= soul.boobs - 100 && soul.boobs > 300 && body.fetish === "boobs" && body.fetishKnown) { /* (Smaller breasts + breast fetish)*/
					if (body.devotion > 20) {
						r.push(`and finds that <span class="orange">${his} bust has shrunk.</span> ${He} is saddened by ${his} smaller chest and struggles to keep ${himself} under control for your sake, <span class="mediumorchid">barely.</span>`);
					} else {
						r.push(`and finds that <span class="orange">${his} 胸部不如从前那么大了。</span> <span class="mediumorchid">Tears leap into ${his} eyes</span> as ${his} shoulders begin to shake${(body.voice !== 0) ? `，抽泣声在房间里回荡` : ``}. ${He} pauses to gather ${himself} together and wipe the tears from ${his} eyes before continuing ${his} bodily inspection.`);
					}
					body.devotion -= 5;
				} else if (body.boobs <= soul.boobs - 100 && soul.boobs > 300) { /* (Smaller breasts)*/
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`breasts. As ${he} examines them, ${he} seems to understand <span class="orange">that they smaller now.</span>`);
					} else if (body.devotion > 20) {
						r.push(`that <span class="orange">${his} breasts are smaller.</span> ${He} shrugs this off, as ${his} 对你的忠诚压过了这可能造成的任何痛苦。`);
					} else {
						r.push(`that <span class="orange">${his} 胸部不如从前那么大了。</span> ${He} looks at you with <span class="mediumorchid">anger${(!FutureSocieties.isActive('FSSlimnessEnthusiast')) ? `</span>，因为这不仅是对${his}身体的残忍操纵，而且在绝大多数社会眼中，${he}现在更不算女人了。` : `.</span>`}`);
						body.devotion -= 2;
					}
				} else { /* (No change (less than a 100 cc's of change)*/
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`没有什么异常。`);
					} else if (body.devotion > 20) {
						r.push(`a familiar chest waiting for ${him}.`);
						if (body.physicalAge < soul.physicalAge - 5) { /* (younger)*/
							r.push(`${He} is pleased to see ${his} 乳房如今比之前更加挺翘、光滑。`);
						}
					} else {
						r.push(`that ${his} 乳房大致没有变化。`);
						if (body.physicalAge < soul.physicalAge - 5) { /* (younger)*/
							r.push(`当然，除了它们更年轻、更挺翘，这一点 ${he} <span class="hotpink">can't help but appreciate.</span>`);
							body.devotion += 2;
						}
					}
				}
			}
			if (body.piercing.areola.weight !== 0 && soul.piercing.areola.weight === 0) {
				r.push(`${He} bumps into the piercings in ${his} areolae, brushing ${his} 手指抵在上面，拨弄了一会儿。`);
			}

			/* (if lactation status has changed)*/
			if (body.lactation > 0 && soul.lactation === 0) { /* (lactating now, wasn't before)*/
				if (body.boobs >= 300) {
					r.push(`当 ${he} 摸着 ${his} 的乳房时`);
				} else {
					r.push(`当 ${he} 抚摸 ${his} 平坦的胸部时，`);
				}
				if (body.lactation === 1) {
					r.push(`<span class="coral">孤立的几滴乳汁开始从${his}的乳头滴落下来。</span>`);
				} else {
					r.push(`<span class="coral">稳定的牛奶开始从${his}的乳头流出。</span>`);
				}
				if (body.fetish === Fetish.MINDBROKEN) {
					r.push(`${He}被那湿漉漉的感觉弄得向后一缩。`);
				} else if (body.devotion > 20) {
					r.push(`${He}对${his}的乳房现在能产奶感到非常高兴。这是${he}将乐意为你使用的礼物。`);
				} else {
					r.push(`${He} 对你改造 ${his} 的身体以产奶感到恼火。`);
				}
			} else if (body.fetish === Fetish.MINDBROKEN) {
				// TODO: write me
			} else if (body.lactation > 1 && soul.lactation === 1) {
				r.push(`${He}意识到${his}的乳房正在<span class="lime">迅速产生乳汁。</span> ${He}因不熟悉的压力而呻吟。`);
			} else if (body.lactation === 1 && soul.lactation === 2) {
				r.push(`${He}意识到${his}的乳房<span class="orange">产奶变少了。</span> ${He}似乎稍微松了口气。`);
			} else if (body.lactation === 0 && soul.lactation > 0) {
				r.push(`${He}意识到${his}的乳房<span class="orange">不再产生乳汁。</span> ${He}对此变化似乎没有太多反应。`);
			} else if (body.lactation > 0 && soul.lactation > 0) {
				r.push(`${his}乳房中熟悉的饱胀感告诉${him} ${he}的产奶量和以往一样多。`);
			}
			if (body.boobsMilk > 0) {
				r.push(`${He}呻吟起来，因为${he}发现${he}有多急需挤奶。`);
			}

			if (body.nipples !== soul.nipples && body.fetish !== Fetish.MINDBROKEN) { /* (if nipples have changed shape)*/
				r.push(`一旦 ${he} 对 ${his} 的乳房满意， ${he} 就会移动 ${his} 的胸部以获得更好的`);
				if (canSee(body)) {
					r.push(`view of`);
				} else {
					r.push(`feel of`);
				}
				r.push(`${his}的乳头，注意到它们并没有`);
				if (canSee(body)) {
					r.push(`look`);
				} else {
					r.push(`seem`);
				}
				r.push(`与之前完全一样。`);
				switch (body.nipples) {
					case "fuckable":
						r.push(`${He}似乎对它们不感兴趣，直到${he}将<span class="lime">手指深深插入其中一个褶皱中。</span> ${He}一想到这个举动的意图，便有些脸红。`);
						break;
					case "tiny":
						r.push(`${He}对<span class="orange">它们变得这么小</span>有点沮丧。`);
						break;
					case "flat":
						r.push(`${He}有点沮丧地发现<span class="orange">植入物把它们拉平了。</span>`);
						break;
					case "puffy":
						r.push(`${He}在${he}轻抚${his} <span class="lime">丰满的乳头时微微颤抖。</span>`);
						break;
					case "huge":
						r.push(`${He}微微颤抖，${he}抓住了<span class="lime">从${his}胸部突出来的两个巨大凸起</span>。`);
						break;
					case "partially inverted":
						r.push(`${He} 微微颤抖着，当 ${he}`);
						if (body.piercing.nipple.weight !== 0) {
							r.push(`拉扯穿刺，将<span class="lime">部分内陷的乳头</span>拉出。`);
						} else {
							r.push(`暗示着<span class="lime">略微暴露的乳头</span>从${his}的乳房中露出来。`);
						}
						break;
					case "inverted":
						r.push(`${He} 微微颤抖着，当 ${he}`);
						if (body.piercing.nipple.weight !== 0) {
							r.push(`拉扯着穿刺，迫使${his}<span class="lime">倒置的乳头</span>完全外露。`);
						} else {
							r.push(`意外地将 ${his}的 <span class="lime">内翻乳头</span>弹出。`);
						}
						break;
					default:
						r.push(`它们只能算普通，不过${he}仍然可以说它们可爱。`);
				}
				if (body.piercing.nipple.weight !== 0 && soul.piercing.nipple.weight === 0 && body.nipples !== "inverted" && body.nipples !== "partially inverted") {
					r.push(`${He}还发现它们被穿了环，于是花了一会儿拉了拉其中一个，动作带来的酥麻感穿过${his}的胸口，令其不禁颤抖。`);
				}
			}

			/* (if breasts have changed shape)*/
			if (body.boobShape !== soul.boobShape && body.boobs > 300 && body.fetish !== Fetish.MINDBROKEN) {
				r.push(`当${he}释放出${his}的乳房时，${he}发现它们也不再以同样的方式停留；`);
				if (body.boobShape === "saggy") { /* (drooping or older)*/
					r.push(`<span class="red">它们如今下垂，</span>令${him}失望。`);
				} else if (body.boobShape === "downward-facing") {
					r.push(`<span class="red">它们现在朝下，</span>令${him}感到失望。`);
				} else if (body.boobShape === "wide-set") {
					r.push(`<span class="green">它们沉甸甸地落在${his}身体两侧。</span>`);
				} else if (body.boobShape === "perky") {
					r.push(`<span class="green">它们挺拔多了。</span>`);
					if (body.devotion > 20) {
						r.push(`${He} 戏谑地推搡着他们。`);
					} else {
						r.push(`${He} 对这一进展很感兴趣。`);
					}
				} else if (body.boobShape === "torpedo-shaped") {
					r.push(`<span class="green">它们远远凸出于${his}的身体。</span>`);
					if (body.devotion > 20) {
						r.push(`${He} 上下弹跳，让它们摇晃起来。`);
					} else {
						r.push(`${He} 对这一进展很感兴趣。`);
					}
				} else if (body.boobShape === "spherical") {
					r.push(`<span class="green">它们圆滚滚地坐在${his}的胸口上，几乎不怎么动。</span>`);
					if (body.devotion > 20) {
						r.push(`${He} 上下弹跳，让它们滚动起来。`);
					} else {
						r.push(`${He} 对这一进展很感兴趣。`);
					}
				} else {
					r.push(`<span class="green">它们只能被称为正常。</span>`);
				}
			}

			if (canSee(body) && body.fetish !== Fetish.MINDBROKEN) {
				App.Events.addParagraph(el, r);
				r = [];
				if (soul.voice === 0) {
					r.push(`当${he}完成后，${he}转向你并示意要一面镜子。`);
					if (body.voice !== 0) {
						r.push(`你假装听不见${him}，${he}<span class="green">回应道，发出一声尖锐的吱声</span>。<span class="hotpink">立刻明白过来${him}</span>。${He}<span class="mediumaquamarine">感激地向你道谢</span>，然后请求一面镜子。`);
						body.devotion += 5;
						body.trust += 10;
					}
				} else {
					r.push(`当${he}完成后，${he}转向你并张开${his}嘴来`);
					if (body.voice === 0) {
						r.push(`试图说话，却发现<span class="coral">无法发出任何声音</span>。${He}再次尝试，皱着眉头。${He}揉了揉${his}的喉咙，${his}眼中泪水盈眶，但没有哭出声，${his}的肩膀开始<span class="gold">颤抖</span>。过了一会儿，${he}伸出了${his}的手，<span class="mediumorchid">神情肃穆地</span>示意要一面镜子。`);
						body.devotion -= 5;
						body.trust -= 5;
					} else {
						r.push(`说话。起初 ${he} 对 ${his} 新的……略感惊讶`);
						if (body.voice < soul.voice) {
							r.push(`<span class="orange">`);
							if (body.voice < soul.voice - 1) {
								r.push(`much`);
							}
							r.push(`lower voice,</span>`);
						} else if (body.voice > soul.voice) {
							r.push(`<span class="lime">`);
							if (body.voice < soul.voice + 1) {
								r.push(`much`);
							}
							r.push(`higher voice,</span>`);
						} else {
							r.push(`voice,`);
						}
						r.push(`但只勉强说出了一个词：“……镜子……”`);
					}
				}
				App.Events.addParagraph(el, r);
				r = [];
				r.push(`你按下按钮，一面与身高相仿的长镜从靠墙的地板中缓缓升起。`);
				App.Events.addParagraph(el, r);
				r = [];
			} else if (canSee(body)) {
				r.push(`当 ${he} 完成对 ${his} 乳房的处理后，${he} 开始努力地看向 ${his} 的其余身体部分。`);

				App.Events.addParagraph(el, r);
				r = [];
				r.push(`你按下按钮，一面与身高相仿的长镜从靠墙的地板中缓缓升起。`);
				App.Events.addParagraph(el, r);
				r = [];
			} else {
				App.Events.addParagraph(el, r);
				r = [];
			}

			if (hasAnyLegs(body)) {
				r.push(`你的奴隶小心翼翼地跳到`);
				if (!hasBothLegs(body)) {
					r.push(`stand up`);
				} else {
					r.push(`${his} feet`);
				}
				if (body.heels === 1 || !canWalk(body)) {
					if (body.heels === 1) {
						r.push(`并立刻绊倒，抓住了${himself}，在${his}的高跟鞋让${him}跌倒到地板之前。`);
					} else if (!canWalk(body)) {
						r.push(`并立刻在${his}自身的重量下瘫倒。`);
					}
					if (body.fetish !== Fetish.MINDBROKEN) {
						r.push(`${He} looks at you`);
						if (body.devotion >= -20) {
							r.push(`<span class="hotpink">顺从地</span>`);
							body.devotion += 5;
						} else {
							r.push(`<span class="mediumorchid">愤怒地</span>`);
							body.devotion -= 5;
						}
						r.push(`as ${he}`);
					} else {
						r.push(`${He}`);
					}
					r.push(`把 ${his} 的重量拉回床上，再试一次，这次用担架支撑 ${himself}。${He}`);
				} else {
					r.push(`and`);
				}
				/* (height changes) */
				if (body.height >= soul.height + 10) {
					r.push(`在${he}适应${his}的新身高时摇晃了片刻。`);
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`<span class="lime">身材更高</span>带来的好处，对精神崩溃的${girl}来说毫无意义。`);
					} else if (body.devotion > 20) {
						r.push(`${He}是<span class="hotpink">真正高兴</span>，你花时间让${him} <span class="lime">更高</span>，知道很多日常生活中的事情都会变得更简单，而且${he}现在在比喻和字面上都会被认为更有地位。`);
						body.devotion += 2;
					} else {
						r.push(`${He} 短暂地皱了皱眉，随后耸耸肩，接受了这份小礼物，即使她明白你这么做很可能并不是为了 ${his} 的缘故。${His} 的嘴角微微扬起，露出一个 <span class="mediumaquamarine"> 小小的微笑 </span> ，只持续了一瞬间，${he} 在思考着 <span class="lime"> 身高更高 </span> 对 ${him} 会有什么好处。`);
						body.trust += 1;
					}
				} else if (body.height <= soul.height - 10) {
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`还没完全意识到 ${he} 比之前<span class="lime">矮了。</span>`);
					} else {
						r.push(`${he} 因坠落感而惊起，随后才意识到 ${he} 只是比先前的 ${he} 矮了 <span class="lime">。</span>`);
						if (body.devotion > 20) {
							r.push(`尽管这会令人沮丧，${he}还是试着看到这件事好的一面，想着${he}现在能更容易做到的各种有趣事情，比如被抱起来放到柜台上，或被按在墙上。${He}流了一点口水，然后摇了摇${his}头，继续前进。`);
						} else {
							r.push(`对${him}来说，这与其说是别的，不如说是恼火。现在一切都会更加困难。${He} <span class="mediumorchid">怒视着你。</span>`);
							body.devotion -= 2;
						}
					}
				} else {
					r.push(`很快就习惯了${his}新身体相近的身高。`);
				}
			}

			App.Events.addParagraph(el, r);
			r = [];
			r.push(`${He}`);
			if (canSee(body)) {
				r.push(`takes in`);
			} else {
				r.push(`用${his}跑 ${(hasBothArms(body)) ? `hands` : `hand`} across`);
			}
			r.push(`${his} new figure.`);

			if (body.fetish !== Fetish.MINDBROKEN && canSee(body)) {
				if (body.race !== soul.race) { /* (race changes)*/
					r.push(`它立刻让${him}意识到${he}已经<span class="coral">不再${soul.race}.</span> ${His}新的${body.race}身体`);
					if (body.devotion > 50) {
						r.push(`让${him}着迷又欣喜。${He}很高兴你以如此有趣的方式在${his}的外貌上投入。`);
					} else if (body.devotion > 20) {
						r.push(`<span class="mediumorchid">打扰了${him}.</span> ${He}因如此剧烈的变化而<span class="gold">震惊</span>。`);
						body.devotion -= 10;
						body.trust -= 10;
					} else {
						r.push(`<span class="mediumorchid">让${him}感到厌恶和愤怒.</span> ${his}身份中为数不多的部分之一${he}现在已经从${him}身上被剥夺了。`);
						body.devotion -= 20;
					}
				} else if (body.devotion <= 50) {
					r.push(`${him}立刻意识到${he}仍然${body.race}。${He}的<span class="hotpink">感到如释重负</span>，因为你没有从${him}那里带走${his}身份中如此深刻的部分。`);
					body.devotion += 1;
				}
			}

			if (body.bald === 1 && soul.bald === 0) { /* (+baldness)*/
				if (canSee(body)) {
					r.push(`Something about ${his} head catches ${his} eye; <span class="red">${he} is now bald.</span>`);
				} else {
					r.push(`${He}开始用${his}的手指梳理${his}的头发，却发现<span class="red">已经不见了。</span>`);
				}
				r.push(`这个`);
				if (body.fetish === Fetish.MINDBROKEN) {
					r.push(`吸引了${his}的注意，${he}花了一些时间抚摸${his}新长出的光滑头皮。`);
				} else if (body.devotion > 20) {
					r.push(`感觉有趣好玩，${he}轻轻抚摸着${his}新近光滑的头皮。`);
				} else {
					r.push(`感觉像是粗鲁的冒犯，${he}<span class="mediumorchid">愤怒地瞪着你，</span>，因为这意味着你从${him}那里带走的、用来标记${him}作为一个人的东西又少了一样。`);
					body.devotion -= 3;
				}
			} else if (body.bald === 0 && soul.bald === 1) { /* (-baldness)*/
				if (canSee(body)) {
					r.push(`Something about ${his} head catches ${his} eye; <span class="green">${he} now has hair.</span>`);
				} else {
					r.push(`${He} 摸向 ${his} 秃头，却发现 ${he} <span class="green"> 头发茂密。</span>`);
				}
				r.push(`这个`);
				if (body.fetish === Fetish.MINDBROKEN) {
					r.push(`吸引了${his}的注意，${he}花了一些时间拉扯${his}新长出的头发。`);
				} else if (body.devotion >= -20) {
					r.push(`让 ${him} <span class="hotpink">欣喜地尖叫起来。</span> ${He} 摆弄着 ${his} 的新头发，享受着它在 ${his} 指间的触感。`);
					body.devotion += 3;
				} else {
					r.push(`这让${him}感到意外。${He}很不高兴你在${he}无法掌控的情况下做这种事，但在这种处境下，有头发总比摊上更糟的事好。`);
				}
			} else if (body.bald === 1 && soul.bald === 1) {
				if (canSee(body)) {
					r.push(`${his}的头部有什么东西吸引了${his}的目光，但结果什么也不是。${He}依旧和以前一样秃。`);
				} else {
					r.push(`${He} 伸手去摸${his}的光头，结果没有失望。`);
				}
			} else {
				if (canSee(body)) {
					r.push(`关于${his}的头部，有什么吸引了${his}`);
					if (body.hColor !== soul.hColor) {
						r.push(`眼睛；${he} <span class="coral">现在有 ${body.hColor} 毛发。</span>`);
					} else {
						r.push(`眼睛，但那只是光线的错觉；${his}的头发大致还是那样。`);
					}
				} else {
					r.push(`${He}用${his}的手指穿过${his}的头发，发现情况并没有太大不同。`);
				}
			}

			/* (age)*/
			if (body.physicalAge >= soul.physicalAge + 5 || (body.physicalAge > 18 && soul.physicalAge < 16)) { /* (older)*/
				if (body.physicalAge > 18 && soul.physicalAge < 16) {
					r.push(`${He}被${his}竟<span class="red">年长这么多吓了一跳`);
					if (canSee(body)) {
						r.push(`脸和身体是。</span>`);
					} else {
						r.push(`body is.</span>`);
					}
					if (body.physicalAge > 100) {
						r.push(`${He}惊骇地发现${he}已经命悬一线。`);
					} else if (body.physicalAge > 80) {
						r.push(`${He}发现${he}年纪很大，震惊不已。`);
					} else if (body.physicalAge > 30) {
						r.push(`${He}震惊地发现${he}几乎算得上是个性感辣妈。`);
					} else if (body.physicalAge >= 18) {
						r.push(`${He}震惊地发现${he}如今已刚成年。`);
					}
					if (body.fetish !== Fetish.MINDBROKEN) {
						r.push(`这在根本上让${him}感到不安，`);
						if (body.devotion > 50) {
							r.push(`因为这意味着${he}在${his}结束之前与您相处的时间将更少`);
							if (V.policies.retirement.physicalAgePolicy === 1) {
								r.push(`service and`);
							}
							r.push(`生活。${He} 尽 ${his} 所能把这件事抛在脑后，试着去想一具淫荡的、上了年纪的身体能玩出哪些花样。`);
						} else {
							r.push(`因为这意味着 ${he} 将 <span class="mediumorchid">无法在这个世界上度过同样多的时间。</span>`);
							body.devotion -= (body.physicalAge - soul.physicalAge) * 2;
							if (V.policies.retirement.physicalAgePolicy === 1) {
								r.push(`另一方面，这意味着在 ${he} 退役之前，${he} 能陪你度过的时间不会那么多。`);
							} else {
								r.push(`这还叠加了一个事实：${he}<span class="gold">很可能在${he}成为自由奴隶之前就死去。</span>`);
								body.trust -= (body.physicalAge - soul.physicalAge * 2);
							}
						}
						if (
							(body.ovaries === 1 || body.mpreg === 1) &&
							body.pubertyXX === 1 &&
							soul.pubertyXX === 0 &&
							isFertile(body, true)
						) {
							r.push(`${His}的手滑到${his}的小腹处停留了一秒，繁殖的冲动掠过${his}的心头。`);
						}
						if (body.balls > 0 && body.pubertyXY === 1 && soul.pubertyXY === 0) {
							r.push(`${He} 一想到在肥沃的阴道中射精就浑身战栗。${He} 意识到这具身体已经经历了青春期。`);
						}
					}
				} else if (body.fetish !== Fetish.MINDBROKEN) {
					r.push(`${He} 起初是 ${he}`);
					if (canSee(body)) {
						r.push(`sees`);
					} else {
						r.push(`discovers`);
					}
					r.push(`那个${he}是<span class="red">现在比${he}曾经更年长了。</span>这在根本上让${him}感到不安，`);
					if (body.devotion > 50) {
						r.push(`因为这意味着${he}在${his}结束之前与您相处的时间将更少`);
						if (V.policies.retirement.physicalAgePolicy === 1) {
							r.push(`service and`);
						}
						r.push(`生活。${He} 尽 ${his} 所能把这件事抛在脑后，试着去想一具淫荡的、上了年纪的身体能玩出哪些花样。`);
					} else {
						r.push(`因为这意味着 ${he} 将 <span class="mediumorchid">无法在这个世界上度过同样多的时间。</span>`);
						body.devotion -= (body.physicalAge - soul.physicalAge) * 2;
						if (V.policies.retirement.physicalAgePolicy === 1) {
							r.push(`另一方面，这意味着在 ${he} 退役之前，${he} 能陪你度过的时间不会那么多。`);
						} else {
							r.push(`这还叠加了一个事实：${he}<span class="gold">很可能在${he}成为自由奴隶之前就死去。</span>`);
							body.trust -= (body.physicalAge - soul.physicalAge * 2);
						}
					}
				}
			} else if (body.physicalAge <= soul.physicalAge - 5 || (body.physicalAge < 18 && body.physicalAge < soul.physicalAge)) { /* (younger)*/
				r.push(`${He} 以 ${his} <span class="green">青春新人 开始`);
				if (canSee(body)) {
					r.push(`face and`);
				}
				r.push(`身体。</span>`);
				if (soul.physicalAge >= 18) {
					if (body.physicalAge < 4) {
						r.push(`${He}彻底震惊地发现${he}又变成了幼儿。`);
					} else if (body.physicalAge < 9) {
						r.push(`${He}惊讶地发现${he}有点${girl}。`);
					} else if (body.physicalAge < 13) {
						r.push(`${He}惊讶地发现${he}又变回了少年。`);
					} else if (body.physicalAge < 16) {
						r.push(`${He}从没想过还能再次成为青少年。`);
					} else if (body.physicalAge < 18) {
						r.push(`${He} 从未想过自己还能再次成为年轻人。`);
					}
				}
				if (body.fetish !== Fetish.MINDBROKEN) {
					let puberty = 0;
					if (
						(
							(body.physicalAge < body.pubertyAgeXX &&
								(body.ovaries === 1 || body.mpreg === 1)
							) ||
							(body.physicalAge < body.pubertyAgeXY && body.balls > 0)
						) &&
						(soul.pubertyXX === 1 || soul.pubertyXY === 1)
					) {
						r.push(`${He}意识到${he}将不得不<span class="coral">再次经历青春期,</span>因为现在${he}又${body.physicalAge}了。这让${him}感到不安。`);
						puberty = 1;
					}
					if (body.devotion > 20) {
						if (puberty === 1) {
							r.push(`然而，${he}会尽${his}最大努力享受随之而来的高潮，并且`);
						} else {
							r.push(`这是给${him}的一份<span class="hotpink">美妙礼物，</span>因为${he}现在将能够`);
							body.devotion += Math.max(soul.physicalAge - body.physicalAge, 10);
						}
						if (V.policies.retirement.physicalAgePolicy === 1) {
							r.push(`在 ${his} 的服役期结束前多陪陪你。`);
						} else {
							r.push(`更好地为你服务，并享有年轻岁月的其他所有好处。`);
						}
					} else {
						if (puberty === 1) {
							r.push(`重新经历性发育的种种艰辛会令人沮丧，尤其是再加上${he}还必须`);
						} else {
							r.push(`这既是<span class="hotpink">祝福</span>，也是<span class="gold">诅咒</span>，因为虽然${he}现在拥有了更年轻健康的躯体，${he}也必须`);
							body.devotion += Math.max(soul.physicalAge - body.physicalAge, 10);
							body.trust -= 5;
						}
						if (V.policies.retirement.physicalAgePolicy === 1) {
							r.push(`在 ${his} 的服役期结束前多陪陪你。`);
						} else {
							r.push(`利用${his}的全部青春为${his}主人谋利，而不是为${himself}。`);
						}
					}
				}
			}

			/* weight*/
			if (body.weight >= soul.weight + 5 || body.weight <= soul.weight - 5) {
				r.push(`${he}接下来发现的是有多么`);
				if (body.weight >= soul.weight + 5) {
					r.push(`<span class="red">${he}越重。</span>`);
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`由于${his}的精神已经崩溃，${he}对这种新的重量毫无真正的反应。`);
					} else if (body.devotion > 50) {
						if (body.behavioralFlaw === "gluttonous") {
							r.push(`${He} 对此<span class="hotpink">完全没问题</span>；更大的身体意味着 ${his} 的肚子里能装更多食物，也有更多可以让你去爱。`);
							body.devotion += 1;
						} else if (body.behavioralFlaw === "anorexic") {
							r.push(`${He}捏了捏${himself}，并轻哼了一声。${He}知道，如果你想要${him}更重一些，完全可以直接强迫喂${him}长到这个体型，所以${he}决定不再发表进一步的意见，${himself}。`);
						} else if (body.behavioralQuirk === "insecure") {
							r.push(`${He} is <span class="hotpink">perfectly fine</span> with this; if you want ${him} to be softer, then <span class="mediumaquamarine">that is what ${he} wants too.</span>`);
							body.devotion += 1;
							body.trust += 1;
						} else if (body.behavioralQuirk === "fitness" && body.weight > 30) {
							r.push(`${He}希望自己身材更好，但这只意味着${he}可以通过锻炼减掉它来供你消遣。`);
						} else {
							r.push(`${He}很高兴你给${him}增加了体重，供你玩弄`);
							if (FutureSocieties.isActive('FSSlimnessEnthusiast')) {
								r.push(`但对你竟会违背自己创建的社会这样做有些困惑。`);
							} else {
								r.push(`with.`);
							}
						}
					} else {
						if (body.behavioralFlaw === "gluttonous") {
							r.push(`${He} 对此 <span class="hotpink">出奇地坦然</span>；毕竟，身体更大意味着 ${his} 的肚子能装下更多食物。`);
							if (body.weight > 30) {
								r.push(`不过${he}宁愿自己没这么胖。`);
							}
							body.devotion += 1;
						} else if (body.behavioralFlaw === "anorexic") {
							r.push(`${He}捏了捏${himself}和<span class="mediumorchid">，</span>发出厌恶的呻吟声。${He}一想到<span class="gold">你接下来要做的事，</span>就浑身发抖。`);
							body.devotion -= 3;
							body.trust -= 3;
						} else if (body.behavioralQuirk === "insecure") {
							r.push(`${He} 对此意外地并不介意；毕竟你最清楚。`);
						} else if (body.behavioralQuirk === "fitness" && body.weight > 30) {
							r.push(`${He} 对这个新体重感到<span class="mediumorchid">恼火又沮丧</span>。${He} 应该健壮，而不是肥胖！`);
							body.devotion -= 10;
						} else {
							r.push(`${He}对这种新情况感到<span class="mediumorchid">恼火又沮丧</span>`);
							body.devotion -= 5;
							if (FutureSocieties.isActive('FSSlimnessEnthusiast')) {
								r.push(`体重，<span class="mediumorchid">更是如此</span>，因为你的社会现在会把${him}视为低人一等。`);
								body.devotion -= 5;
							} else if (FutureSocieties.isActive('FSHedonisticDecadence')) {
								r.push(`体重，不过 ${he} 得知社会如今会对 ${him} 多几分敬重，至少 <span class="hotpink">稍微感到宽慰</span>。`);
								body.devotion += 3;
							} else {
								r.push(`weight.`);
							}
						}
					}
				} else {
					r.push(`<span class="green">${he}更轻。</span>`);
					if (body.fetish === Fetish.MINDBROKEN) { /* mindbroken*/
						r.push(`${He} 对 ${his} 瘦下来反应不大。`);
					} else if (body.devotion > 50) { /* devoted*/
						r.push(`${He}很高兴你让${him}变得更加纤细苗条`);
						if (FutureSocieties.isActive('FSSlimnessEnthusiast')) {
							r.push(`身体，而且更高兴的是 ${his} 的身体更符合你的社会。`);
						} else {
							r.push(`身体。`);
						}
					} else { /* not devoted*/
						r.push(`${He}有点恼火，你竟会以这种方式改造${his}的身体，明知道这与让${him}`);
						if (FutureSocieties.isActive('FSSlimnessEnthusiast')) {
							r.push(`很高兴，但想到社会现在会以更好的眼光看待${him}，心里稍微好受了些。`);
						} else {
							r.push(`happy.`);
						}
					}
				}
			}

			/* muscle*/
			if (body.muscles >= soul.muscles + 5 || body.muscles <= soul.muscles - 5) {
				r.push(`${his}身体结构最近一次值得${his}关注的大变化是`);
				if (body.muscles >= soul.muscles + 5) {
					r.push(`即${he}比${he}曾经<span class="lime">明显更加肌肉发达</span>。`);
					if (body.fetish !== Fetish.MINDBROKEN) {
						if (body.devotion > 50) {
							r.push(`${He}对${his}新获得的力量很满意，并期待用这份力量为你效力。`);
						} else {
							r.push(`${He} 对你竟然会改变 ${him} 身上这样的东西感到恼火`);
							if (body.genes === "XX" && !FutureSocieties.isActive('FSPhysicalIdealist')) {
								r.push(`并且因为${he}现在看起来不那么女性化而<span class="mediumorchid">恼火</span>。`);
								body.devotion -= 3;
							} else {
								r.push(`但<span class="mediumaquamarine">仍然珍惜</span>这份额外力量，因为它很可能在各种方面帮助${him}。`);
								body.trust += 5;
							}
						}
					}
				} else {
					r.push(`说${he} <span class="orange">明显不如以前肌肉发达</span>。`);
					if (body.devotion > 50) {
						r.push(`${He}很感激你愿意花时间让${him}更有女人味。`);
					} else {
						r.push(`${He}是<span class="mediumorchid">恼火</span>，你竟然要这样改变${him}，更不用说${he}现在必须<span class="gold">更加努力工作</span>，才能完成${he}以前能做的事情。`);
						body.devotion -= 3;
						body.trust -= 3;
					}
				}
			}

			/* (pregnancy/belly changes)*/
			let weightChange = 0;/* used to segue to weight after pregnancy/belly implants*/
			if (body.pregKnown === 1 && soul.preg > 0) {
				App.Events.addParagraph(el, r);
				r = [];
				r.push(`${His} ${(hasBothArms(body)) ? `hands drift` : `hand drifts`} over ${his} stomach,`);
				if (body.bellyPreg < 100) {
					if (body.counter.birthsTotal === 0) {
						r.push(`但 ${he} 太没经验，认不出 ${his} <span class="pink">早期怀孕。</span>`);
					} else if (body.counter.birthsTotal > 0) {
						r.push(`而且由于这不是${his}第一次怀孕，${he}能够认出<span class="pink">在${him}体内的生命。</span>`);
					}
				} else if (body.bellyPreg >= 450000) {
					r.push(`and ${he} can immediately see that ${he} is <span class="pink">异常怀孕,</span> ${his} 身体被婴儿撑得满满当当。`);
				} else if (body.bellyPreg >= 150000) {
					r.push(`and ${he} can quite clearly see that ${he} is <span class="pink">非常怀孕,</span> so much so that ${his} 身体完全可能怀有九个足月大小的婴儿。`);
				} else if (body.bellyPreg >= 60000) {
					r.push(`而且 ${he} 能看出 ${he} 几乎 <span class="pink">怀孕得极不自然，</span> 肚子胀得足以轻松容纳四个足月婴儿。`);
				} else if (body.bellyPreg >= 15000) {
					r.push(`and ${he} can clearly see that ${he} is <span class="pink">相当怀孕,</span> as ${he} 托着一个足以容纳一个足月婴儿的肚子。`);
				} else if (body.bellyPreg >= 5000) {
					r.push(`而${he}感觉${his}的胃里<span class="pink">有个隆起，</span>还有轻轻的一踢。`);
				} else if (body.bellyPreg >= 100) {
					r.push(`而${he}感觉到<span class="pink">轻微的一阵隆起出现在${his}的腹部。</span>`);
				}
				if (body.fetish !== Fetish.MINDBROKEN) {
					if (body.bellyPreg >= 100 || body.counter.birthsTotal > 0) {
						if (body.devotion > 50) {
							r.push(`尽管 ${he} 没有体验过被变成母亲，${he} 还是很高兴能成为母亲${(body.counter.birthsTotal > 0) ? ` again` : ``}.`);
						} else {
							r.push(`${He}心中充满矛盾的情绪，<span class="mediumorchid">恨</span>你强迫`);
							if (body.pregType > 1) {
								r.push(`these lives`);
							} else {
								r.push(`this life`);
							}
							r.push(`到了${him}身上，以及母亲对${his}未出生孩子的本能母爱。`);
							body.devotion -= 3;
						}
					}
				} else if (body.fetish === "pregnancy") {
					if (body.bellyPreg >= 100 || body.counter.birthsTotal > 0) {
						if (body.devotion > 50) {
							r.push(`尽管${he}没能体验被改造成其中一员，${he}仍因拥有而欣喜若狂。`);
							if (body.counter.birthsTotal > 0) {
								r.push(`another`);
							} else {
								r.push(`a`);
							}
							r.push(`在${him}体内生长的生命。`);
						} else {
							r.push(`${He}内心充满矛盾的情绪，既憎恨被迫这样，又因能够怀孕而喜悦。虽然你做这事不是为了${his}取乐，但${he}肯定会加以利用。`);
						}
					}
				}
				weightChange = 1;
			} else if (body.bellyImplant > soul.bellyImplant && body.bellyImplant >= 100) { /* belly implant filled*/
				App.Events.addParagraph(el, r);
				r = [];
				r.push(`${His} ${(hasBothArms(body)) ? `hands drift` : `hand drifts`} over ${his} stomach, where ${he}`);
				if (body.bellyImplant >= 450000) {
					r.push(`发现${him}没有机会穿越${his} <span class="pink">巨大的中部到达${his} navel。</span>`);
				} else if (body.bellyImplant >= 150000) {
					r.push(`拥抱着一个可能是<span class="pink">怀着许多孩子的肚子。</span>`);
				} else if (body.bellyImplant >= 60000) {
					r.push(`抱着<span class="pink">肚子，里面可能怀有多胞胎，已到临产边缘。</span>`);
				} else if (body.bellyImplant >= 15000) {
					r.push(`托着一个<span class="pink">肚子，肿得至少怀着一个随时临盆的婴儿。</span>`);
				} else if (body.bellyImplant >= 5000) {
					r.push(`感觉到${his}的肚子里因腹部植入物而出现<span class="pink">明显的隆起。</span>`);
				} else if (body.bellyImplant >= 100) {
					r.push(`感觉${his}的肚子<span class="pink">微微隆起。</span>`);
				}
				if (body.devotion > 50) {
					r.push(`${He} 喜欢 ${him} 胀起的样子，迫不及待地想用它以这种方式fuck你。`);
				} else {
					r.push(`你竟然会添加这样一个……这让 ${him}</span> <span class="mediumorchid">感到困扰。`);
					if (body.bellyImplant >= 10000) {
						r.push(`major`);
					} else {
						r.push(`minor`);
					}
					r.push(`对${his}的身体造成不便。`);
					body.devotion -= 1;
				}
				if (soul.pregKnown === 1) {
					if (body.fetish === "pregnancy") {
						if (body.devotion > 50) {
							r.push(`${He} <span class="mediumorchid">scowls with momentary wrath</span> before regaining ${his} composure. ${He} resents being separated from ${his} pregnancy${(canGetPregnant(body, true, true)) ? `, though that is easily remedied` : ``}.`);
							body.devotion -= 5;
						} else if (body.devotion > 20) {
							r.push(`${He} <span class="mediumorchid">愤怒地皱眉</span>面对这一事态变化${(canGetPregnant(body, true, true)) ? `, 不过只要再怀上一个孩子就能轻易解决 ${him}` : ``}.`);
							body.devotion -= 10;
						} else {
							r.push(`${He}对你充满了<span class="mediumorchid">仇恨</span>，因为你从${him}那里夺走了${his}怀孕。`);
							body.devotion -= 15;
						}
					} else if (body.fetish !== Fetish.MINDBROKEN) {
						if (body.devotion > 50) {
							r.push(`虽然${he}会错过与${his}未来孩子的相遇，但${he}将不再被此事所困扰，因为${he}逐渐适应了${his}新的身体。`);
						} else if (body.devotion > 20) {
							r.push(`${He} 接受了这就是世道。`);
						} else {
							r.push(`${He} is filled with <span class="mediumorchid">hatred for you</span> for snatching ${his} child away from ${him}. It didn't matter if ${he} wanted it or not; <span class="gold">it was ${hers} and you took it.</span>`);
							body.devotion -= 10;
							body.trust -= 10;
						}
					}
				}
				weightChange = 1;
			} else if (body.pregKnown === 0 && soul.pregKnown === 1) {
				App.Events.addParagraph(el, r);
				r = [];
				r.push(`${His} ${(hasBothArms(body)) ? `hands drift` : `hand drifts`}在${his}的肚子上方，${he}发现${he}<span class="pink">不再怀孕了。</span>`);
				if (body.fetish === "pregnancy") {
					if (body.devotion > 50) {
						r.push(`${He} <span class="mediumorchid">scowls with momentary wrath</span> before regaining ${his} composure. ${He} resents being separated from ${his} pregnancy${(canGetPregnant(body, true, true)) ? `, though that is easily remedied` : ``}.`);
						body.devotion -= 5;
					} else if (body.devotion > 20) {
						r.push(`${He} <span class="mediumorchid">愤怒地皱眉</span>面对这一事态变化${(canGetPregnant(body, true, true)) ? `, 不过只要再怀上一个孩子就能轻易解决 ${him}` : ``}.`);
						body.devotion -= 10;
					} else {
						r.push(`${He}对你充满了<span class="mediumorchid">仇恨</span>，因为你从${him}那里夺走了${his}怀孕。`);
						body.devotion -= 15;
					}
				} else if (body.fetish !== Fetish.MINDBROKEN) {
					if (body.devotion > 50) {
						r.push(`虽然${he}会错过与${his}未来孩子的相遇，但${he}将不再被此事所困扰，因为${he}逐渐适应了${his}新的身体。`);
					} else if (body.devotion > 20) {
						r.push(`${He} 接受了这就是世道。`);
					} else {
						r.push(`${He} is filled with <span class="mediumorchid">hatred for you</span> for snatching ${his} child away from ${him}. It didn't matter if ${he} wanted it or not; <span class="gold">it was ${hers} and you took it.</span>`);
						body.devotion -= 10;
						body.trust -= 10;
					}
				}
				weightChange = 1;
			} else if (body.bellyImplant < soul.bellyImplant) { /* belly implant reduced*/
				App.Events.addParagraph(el, r);
				r = [];
				r.push(`${His} ${(hasBothArms(body)) ? `hands drift` : `hand drifts`} over ${his} stomach, where ${he}`);
				if (body.bellyImplant >= 450000) {
					r.push(`发现即使<span class="pink">仍然没有机会让${him}跨越${his}巨大的腹部到达${his}肚脐。</span>`);
				} else if (body.bellyImplant >= 150000) {
					r.push(`拥抱着一个可能是<span class="pink">怀着许多孩子的肚子。</span>`);
				} else if (body.bellyImplant >= 60000) {
					r.push(`抱着<span class="pink">肚子，里面可能怀有多胞胎，已到临产边缘。</span>`);
				} else if (body.bellyImplant >= 15000) {
					r.push(`托着一个<span class="pink">肚子，肿得至少怀着一个随时临盆的婴儿。</span>`);
				} else if (body.bellyImplant >= 5000) {
					r.push(`感觉到${his}的肚子里因腹部植入物而出现<span class="pink">明显的隆起。</span>`);
				} else if (body.bellyImplant >= 100) {
					r.push(`感觉${his}的肚子<span class="pink">微微隆起。</span>`);
				} else {
					r.push(`发现<span class="pink">没有任何植入物撑大肚子的迹象。</span>`);
				}
				if (body.devotion > 20) {
					r.push(`${He}很庆幸腰腹小一些会轻松许多。`);
				} else {
					r.push(`${He}不禁欣赏起失去赘肉的感觉，但${he}仍然<span class="gold">担心</span>对${his}身体的控制。`);
					body.trust -= 1;
				}
				weightChange = 1;
			}

			/* stomach*/
			if (weightChange !== 1) {
				App.Events.addParagraph(el, r);
				r = [];
				r.push(`${His} ${(hasBothArms(body)) ? `hands drift` : `hand drifts`} over`);
			} else {
				r.push(`${He} 继续抚摸`);
			}
			if (body.weight >= soul.weight + 30) { /* (fatter)*/
				r.push(`${his} 胃直到 ${he} 感觉 <span class="red"> 多出的重量 </span> ${he} 正在承受。`);
				if (body.fetish !== Fetish.MINDBROKEN) {
					if (body.devotion > 20) {
						r.push(`${He} 觉得 ${his} 新的曲线很迷人。`);
					} else {
						r.push(`${His} 面对 ${his} 新添的赘肉，脸因<span class="mediumorchid">厌恶</span>而扭曲。`);
						body.devotion -= 5;
					}
				}
				if (body.bellySag > soul.bellySag && body.belly < 100) {
					r.push(`${He}也注意到<span class="red">它下垂得有多厉害。</span>`);
					if (body.fetish !== Fetish.MINDBROKEN) {
						if (body.devotion > 20) {
							r.push(`这并不愉快，但 ${he} 为你忍受了。`);
						} else {
							r.push(`这对${his}的自我形象毫无帮助，只会<span class="mediumorchid">让${him}感到厌恶和恼火</span>。`);
							body.devotion -= 2;
						}
					}
				} else if (body.bellySag < soul.bellySag && body.belly < 100) {
					r.push(`${He}还注意到，尽管它更柔软，却<span class="green">更紧了。</span>`);
					if (body.fetish !== Fetish.MINDBROKEN) {
						if (body.devotion > 20) {
							r.push(`这对 ${his} 的自我形象大有好处，${he} 开心地抚摸着 ${his} 新变得结实的肚子。`);
						} else {
							r.push(`无论这一转变还会带来什么，这都是${he}会感激的一份礼物，而${he} <span class="hotpink">只是微微笑了笑。</span>`);
							body.devotion += 1;
						}
					}
				}
			} else if (body.weight <= soul.weight - 30) { /* (thinner)*/
				r.push(`${his} 胃，${he} 发现 ${his} 身体 <span class="green"> 更加瘦削了。</span>`);
				if (body.fetish !== Fetish.MINDBROKEN) {
					if (body.devotion > 20) {
						r.push(`${He} 觉得 ${his} 新的曲线很迷人。`);
					} else {
						r.push(`虽然免费减肥是<span class="hotpink">受欢迎的，</span>${he}希望${he}在这件事上能有发言权。`);
						body.devotion += 1;
					}
				}
				if (body.bellySag > soul.bellySag && body.belly < 100) {
					r.push(`${He}还注意到它<span class="red">有些下垂。</span>`);
					if (body.fetish !== Fetish.MINDBROKEN) {
						if (body.devotion > 20) {
							r.push(`这并不愉快，但 ${he} 为你忍受了。`);
						} else {
							r.push(`这对${his}的自我形象毫无帮助，只会<span class="mediumorchid">让${him}感到厌恶和恼火</span>。`);
							body.devotion -= 2;
						}
					}
				} else if (body.bellySag < soul.bellySag && body.belly < 100) {
					r.push(`${He}还注意到，尽管它更柔软，却<span class="green">更紧了。</span>`);
					if (body.fetish !== Fetish.MINDBROKEN) {
						if (body.devotion > 20) {
							r.push(`这对 ${his} 的自我形象大有好处，${he} 开心地抚摸着 ${his} 新变得挺翘的肚子。`);
						} else {
							r.push(`无论这一转变还会带来什么，这都是${he}会感激的一份礼物，而${he} <span class="hotpink">只是微微笑了笑。</span>`);
							body.devotion += 1;
						}
					}
				}
			} else if (body.bellySag > soul.bellySag && body.belly < 100) { /* (belly sag)*/
				r.push(`${his} 胃，${he} 注意到 <span class="red"> 腹部 ${his} 出现了下垂。</span>`);
				if (body.fetish !== Fetish.MINDBROKEN) {
					if (body.devotion > 20) {
						r.push(`这并不愉快，但 ${he} 为你忍受了。`);
					} else {
						r.push(`这对${his}的自我形象毫无帮助，只会<span class="mediumorchid">让${him}感到厌恶和恼火</span>。`);
						body.devotion -= 2;
					}
				}
			} else if (body.bellySag < soul.bellySag && body.belly < 100) { /* (subtracted)*/
				r.push(`${his}的腹部，并注意到${his}肚子上的<span class="green">下垂已经减轻。</span>`);
				if (body.fetish !== Fetish.MINDBROKEN) {
					if (body.devotion > 20) {
						r.push(`这对 ${his} 的自我形象大有好处，${he} 开心地抚摸着 ${his} 新变得紧实的肚子。`);
					} else {
						r.push(`无论这一转变还会带来什么，这都是${he}会感激的一份礼物，而${he} <span class="hotpink">只是微微笑了笑。</span>`);
						body.devotion += 1;
					}
				}
			} else if (body.weight < 10 && body.muscles > 5 && body.belly < 100) {
				r.push(`${his} <span class="lime">肌肉发达的腹部。</span> ${He}停下脚步，抚摸着${his}的腹肌。`);
				if (body.fetish !== Fetish.MINDBROKEN) {
					if (body.devotion > 20) {
						r.push(`${He}觉得${his}新获得的力量很有趣。`);
					} else {
						r.push(`${He} 发现 ${his} 的新力量 <span class="mediumaquamarine">令人振奋。</span>`);
						body.trust += 2;
					}
				}
			} else {
				r.push(`胃里，不过${he}觉得没什么特别的${(weightChange === 1) ? `; other than the obvious, of course` : ``}.`);
			}
			if (body.piercing.navel.weight !== 0 && soul.piercing.navel.weight === 0) {
				r.push(`${He} now has a piercing in ${his} navel; ${he} rolls ${his} tummy${(body.belly >= 15000) ? `, a feat in and of itself` : ``}，着迷于${his}的新硬件随着动作擦过${his}的肚子。`);
			}

			/* waist */
			if (body.waist > soul.waist + 40) {
				r.push(`当${he}探索${his}中部时，${he}也注意到了${his}更<span class="orange">宽的腰围。</span>`);
				if (body.fetish === Fetish.MINDBROKEN) {
					r.push(`这种变化对${his}外貌的影响完全没有被${his}注意到。`);
				} else if (body.devotion > 20) {
					r.push(`这一变化让${him}失望。${He}希望${he}能为你变得更有女人味。`);
				} else {
					r.push(`这种变化<span class="mediumorchid">令${him}厌恶；</span>这只会让${him}比那些更有女性气质的奴隶得到更差的对待。`);
					body.devotion -= 1;
				}
			} else if (body.waist < soul.waist - 40) {
				r.push(`当${he}探索${his}中部时，${he}也注意到了${his}那<span class="lime">更细的腰部。</span>`);
				if (body.fetish === Fetish.MINDBROKEN) {
					r.push(`这种变化对${his}外貌的影响完全没有被${his}注意到。`);
				} else if (body.devotion > 20) {
					r.push(`这一变化令${him}高兴；${he}迫不及待想感受到你的手环绕${him}。`);
				} else {
					r.push(`你对${him} <span class="mediumorchid">做出这样的改变令人感到${him}，</span>尽管${he} <span class="mediumaquamarine">在</span>的事实中找到了些许安慰，即${he}因为更加吸引人，很可能会受到更好的对待。`);
					body.devotion -= 1;
					body.trust += 1;
				}
			}

			/* corset piercing */
			if (body.piercing.corset.weight !== 0 && soul.piercing.corset.weight === 0) {
				r.push(`一种奇怪的感觉在${his}的背部出现，引起了${his}的注意。${He}发现一系列的环状物沿着${his}的脊椎延伸，${his}弯曲背部肌肉时，不禁颤抖了一下。`);
			}

			App.Events.addParagraph(el, r);
			r = [];
			r.push(`当 ${his} ${(hasBothArms(body)) ? `hands wander` : `hand wanders`} lower,`);

			/* (changed genitals)*/
			if (soul.vagina > -1) { /* (had a vagina)*/
				if (body.dick > 0 && soul.dick > 0) { /* (had a penis)*/
					r.push(`${he} 找到<span class="coral">后松了一口气`);
					if (body.balls > 0 && body.scrotum > 0 && soul.balls > 0 && soul.scrotum > 0) {
						r.push(`一个阴茎、睾丸和阴道。`);
					} else if (body.balls === 0 && soul.balls > 0 && soul.scrotum > 0) {
						r.push(`同时拥有阴茎和阴道，不过${he}对${he}现在没有睾丸感到有点不满。`);
					} else if (body.balls > 0 && body.scrotum > 0 && soul.balls === 0) {
						r.push(`既有阴茎、阴道，更令人惊讶的是还有睾丸。`);
					} else {
						r.push(`既有阴茎又有阴道。`);
					}
					r.push(`</span>`);
				} else if (body.dick > 0 && soul.dick === 0) { /* (+penis)*/
					r.push(`${he} 惊讶地发现 ${he} <span class="coral">现在有了一个阴茎</span>。`);
					if (body.vagina > -1) { /* (kept vagina)*/
						r.push(`${He} 一时之间感到困惑，直到 ${he} 抬起 ${his} 新的阴茎指向 <span class="coral">`);
						if (canSee(body)) {
							r.push(`see`);
						} else {
							r.push(`discover`);
						}
						r.push(`一个阴道在它下面。</span>`);
					} else { /* (did not keep vagina, +penis or not)*/
						r.push(`${He}明白${he} <span class="coral">已经没有阴道了。</span>`);
					}
				} else if (body.dick === 0 && soul.dick > 0) { /* (had a penis)*/
					r.push(`${he} is shocked to`);
					if (canSee(body)) {
						r.push(`see`);
					} else {
						r.push(`discover`);
					}
					r.push(`那${he}<span class="coral">不再有阴茎，`);
					if (body.balls > 0 && body.scrotum > 0) {
						r.push(`主要是因为${he}还长着蛋蛋。`);
					} else if (body.vagina > -1) {
						r.push(`尽管${he}还是很高兴自己还有阴道。`);
					} else {
						r.push(`或者说，${his}的胯部上什么都没有。`);
					}
					r.push(`</span>`);
				} else if (body.vagina > -1) {
					r.push(`${he} 很高兴找到了一个熟悉的洞。`);
				} else {
					r.push(`${he}惊愕地发现${he}的<span class="coral">不再有生殖器。</span>`);
				}
			} else if (soul.dick > 0) { /* (had a penis)*/
				if (body.dick > 0) {
					r.push(`${he}欣慰地发现${he} <span class="coral">仍有${his}`);
					if (body.balls > 0 && body.scrotum > 0 && soul.balls > 0 && soul.scrotum > 0) {
						r.push(`penis and testicles.`);
					} else if (body.balls === 0 && soul.balls > 0 && soul.scrotum > 0) {
						r.push(`阴茎，但有点惊讶地发现 ${he} 现在没有睾丸。`);
					} else if (body.balls > 0 && body.scrotum > 0 && soul.balls === 0) {
						r.push(`阴茎，但更感兴趣的是它下方那对摇晃的物体。`);
					} else {
						r.push(`penis.`);
					}
					r.push(`</span>`);
					if (body.vagina > -1) {
						r.push(`一种新的感觉让${him}向下探索。令${his}惊讶的是，${he} <span class="coral">现在也有了一个阴户。</span>`);
					}
				} else {
					r.push(`${he} 震惊地发现 ${he} <span class="coral">不再有`);
					if (body.balls > 0 && body.scrotum > 0 && soul.balls > 0 && soul.scrotum > 0) {
						r.push(`阴茎，但仍有睾丸。`);
					} else if (body.vagina > -1) {
						r.push(`penis, but a pussy.`);
					} else {
						r.push(`阴茎，或任何，用于生殖器。`);
					}
					r.push(`</span>`);
				}
			} else {
				r.push(`${he} 惊讶地发现`);
				if (body.dick > 0 && body.vagina > -1 && body.balls > 0 && body.scrotum > 0) {
					r.push(`${his}的胯部已经满载。`);
				} else if (body.dick > 0 && body.vagina > -1) {
					r.push(`${he}既有阴茎又有阴道。`);
				} else if (body.dick > 0) {
					r.push(`${he} 现在有了一个阴茎`);
					if (body.balls > 0 && body.scrotum > 0) {
						r.push(`and balls`);
					}
					r.push(`to play with.`);
				} else if (body.vagina > -1) {
					r.push(`${he} 现在有了一个可供玩耍的阴蒂。`);
				} else {
					r.push(`${he} 仍然毫无价值。${He} 原本期待能有更多。`);
				}
			}

			let cockChanged = 0;
			/* (penis changes)*/
			if (body.dick !== soul.dick && body.dick !== 0 && soul.dick !== 0) {
				r.push(`${His} penis is`);
				if (body.dick > soul.dick + 4) {
					r.push(`<span class="lime">大得多</span>`);
				} else if (body.dick > soul.dick) {
					r.push(`<span class="lime">大得多</span>`);
				} else {
					r.push(`<span class="orange">更小</span>`);
				}
				r.push(`比之前更……，而${he}正`);
				if (body.fetish === Fetish.MINDBROKEN) {
					r.push(`对这一发展漠不关心；甚至不清楚 ${he} 是否注意到 ${his} 鸡冠有什么不同。`);
				} else if (body.devotion > 20) {
					if (body.dick > soul.dick + 4) {
						r.push(`<span class="hotpink">异常兴奋</span>关于这一变化。${He}笑着呻吟着${his}的杆子的重量，而${he}摆弄它时，越来越明显${he}难以抑制地想要${himself}。${He}重新控制了${himself}，尽管只是勉强控制住。`);
						body.devotion += 3;
					} else if (body.dick > soul.dick) {
						r.push(`对这一变化颇为满意。${He}不慌不忙地抚摸并挑逗${his}新长出的长度。`);
					} else {
						r.push(`对此欣然接受。${He}花了一会儿摆弄${his}如今变短的阴茎。`);
					}
				} else {
					if (body.dick > soul.dick + 4) {
						r.push(`<span class="mediumaquamarine">对这种变化感到极其恼火</span>。这只是${he}现在必须应对的又一件事情。你竟敢给${him}如此巨大、搏动、敏感的一块肉`);
						if (hasBothLegs(body)) {
							r.push(`between ${his} legs!`);
						} else {
							r.push(`on ${his} crotch!`);
						}
						r.push(`${His}的怒视失去了锋芒，因为你注意到${him}下意识地摆弄着${his}那明显膨胀的器官。${He}在${he}之后停了下来。`);
						if (canSee(body)) {
							r.push(`glances`);
						} else {
							r.push(`tilts ${his} head`);
						}
						r.push(`低头看着${his}的 ${(hasBothArms(body)) ? `hands` : `hand`}, nervously removing`);
						if (hasBothArms(body)) {
							r.push(`them`);
						} else {
							r.push(`it`);
						}
						r.push(`来自${his}如今硕大的肉棒。`);
						body.trust += 3;
					} else if (body.dick > soul.dick) {
						r.push(`对这一变化感到恼火。${He} 皱着眉，${he} 试探着 ${his} 新长出的部位，只摸了一会儿便`);
						if (canSee(body)) {
							r.push(`注意到你愉悦的咧嘴笑`);
						} else {
							r.push(`sensing your gaze`);
						}
						r.push(`and stopping.`);
					} else {
						r.push(`<span class="mediumorchid">对此极为愤怒。</span> ${He}`);
						if (hasAnyArms(body)) {
							r.push(`pokes and prods at`);
						} else {
							r.push(`jostles`);
						}
						r.push(`${his} 较小的阴茎，只在 ${he} 开始泛红时才停下，并且`);
						if (canSee(body)) {
							r.push(`notices your questioning`);
						} else {
							r.push(`senses your`);
						}
						r.push(`gaze.`);
						body.devotion -= 5;
					}
				}
				cockChanged = 1;
			}
			if (body.piercing.dick.weight !== 0 && soul.piercing.dick.weight === 0) {
				r.push(`${his} 阴茎上的穿孔也让人无法忽视。`);
				cockChanged = 1;
			}

			/* (ball changes)*/
			if (body.balls !== soul.balls && body.scrotum !== 0 && soul.scrotum !== 0) {
				r.push(`随后${he}花了一点时间捧住${his}睾丸，看起来它们`);
				if (body.balls > soul.balls + 4) {
					r.push(`<span class="lime">现在大得多</span>。这`);
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`似乎没有在${his}的脑海中留下印象。`);
					} else if (body.devotion > 20) {
						r.push(`${his}身体的惊人补充是<span class="hotpink">无疑受欢迎的。</span> ${He}呻吟着，当${he}抚摸${his}的新睾丸时，${he}滚动它们的重量时发出呻吟。当${His}完成"检查"它们时，${he}的脸已经涨红了。`);
						body.devotion += 5;
					} else {
						r.push(`addition to ${his} body is <span class="mediumaquamarine">annoying,</span> clearly. The frustrated irritation on ${his} 面容与……的行为形成鲜明对比 ${his} ${(hasBothArms(body)) ? `hands` : `hand`}, which`);
						if (hasBothArms(body)) {
							r.push(`are`);
						} else {
							r.push(`is`);
						}
						r.push(`busy causing`);
						if (body.dick) {
							r.push(`${his} 的阴茎充血膨胀。`);
						} else {
							r.push(`前列腺液开始自由流出。`);
						}
						r.push(`接住 ${himself} 后，${he} 做了几次舒缓的呼吸，让 ${his} 的身体平静下来。`);
						body.trust += 5;
					}
				} else if (body.balls > soul.balls) {
					r.push(`<span class="lime">更大</span> 现在。这`);
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`变化对${him}来说没什么意义。`);
					} else if (body.devotion > 20) {
						r.push(`这种变化令 ${him} 欣喜，${he} 会花大量时间拨弄和玩弄 ${his} 更大的睾丸。`);
					} else {
						r.push(`改变只是 <span class="hotpink"> 另一个 </span>烦恼${him}。${His} 的眉头皱起，当 ${he} 花了一瞬间去抚摸他们，然后停了下来。`);
						if (body.dick) {
							r.push(`${his} 阴茎开始变硬。`);
						} else {
							r.push(`当一滴前液开始从${his}的尿道口渗出时。`);
						}
						body.devotion += 3;
					}
				} else {
					r.push(`<span class="orange">现在更小了</span>，而这`);
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`goes largely unnoticed.`);
					} else if (body.devotion > 20) {
						r.push(`这种改变虽然未必令人愉快，但你忠心的奴隶仍然心存感激。`);
					} else {
						r.push(`这种变化令${him}惊惶又屈辱。`);
					}
				}
				cockChanged = 1;
			}

			if (cockChanged === 1 && body.fetish !== Fetish.MINDBROKEN) {
				if (body.devotion > 20) {
					r.push(`${He} 对你对 ${his} 的生殖器所做的修改感到非常兴奋，并期待与你一起探索这些变化。`);
				} else {
					r.push(`${He} 是 <span class="mediumorchid">暴怒</span> 并且 <span class="gold">害怕</span>，看到 ${his} 生殖器有这样的变化，因为它们是 ${his} 身份的基本组成部分。`);
					body.devotion -= 10;
					body.trust -= 10;
				}
			}

			/* (vagina)*/
			if (body.vagina !== -1) {
				if (body.dick > 0) {
					r.push(`然后${he}挪动${his}的阴茎`);
					if (body.scrotum > 0) {
						r.push(`and balls`);
					}
					r.push(`走到一旁仔细检查 ${his} 的阴道。`);
				} else {
					r.push(`接下来，${he}会仔细检查${his}的阴道。`);
				}
				if (body.vagina === 0) { /* (+virginity)*/
					r.push(`当${he}戳${his}的阴部时，${he}感到一丝紧绷和些许困难，因为${he}试图将${his}的手指推入${himself}体内。${He}意识到这个身体竟然还是<span class="lime">处女！</span>`);
					if (body.vagina > 0) {
						if (body.fetish === Fetish.MINDBROKEN) {
							r.push(`如果${his}的神智没有丧失，这对${him}来说大概会有些意义。`);
						} else if (body.devotion > 20) {
							r.push(`${He}很高兴能再次成为处女，这样${he}就能把童贞献给你。`);
						} else {
							r.push(`${He}是<span class="hotpink">高兴</span>能再次成为处女，但<span class="gold">担心</span>这种状态能持续多久。`);
							body.devotion += 3;
							body.trust -= 3;
						}
					}
				} else if (soul.vagina !== -1 && body.vagina < soul.vagina) { /* (+tightness)*/
					r.push(`${He}注意到${he}现在比${he}之前<span class="lime">更紧</span>了。`);
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`而这本来对${him}可能很重要，如果${his}的大脑工作正常的话。`);
					} else if (body.devotion > 20) {
						r.push(`性将会比以前更加愉悦，而${he}期待着与你一起探索${his}的新处女地。`);
					} else {
						r.push(`${He} 在 <span class="mediumorchid"> 挫败中呻吟。</span> ${He} 很清楚被强行插入的不适感，并不期待再次经历。`);
						body.devotion -= 2;
					}
				} else if (soul.vagina !== -1 && body.vagina > soul.vagina) { /* (-tightness)*/
					r.push(`${He} 注意到 ${he} 现在比 ${he} 之前 <span class="orange">looser</span> 了。`);
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`如果${his}的头脑还正常运转，这对${him}来说可能很重要。`);
					} else if (body.devotion > 20) {
						r.push(`${He} 嘻嘻地笑了一下，当 ${he} 测试 ${he} 能把多少根手指塞进 ${his} 新的宽松的洞里时，尽管 ${he} 希望 ${he} 对你来说还是紧的。`);
					} else {
						r.push(`${He} <span class="mediumorchid">皱眉</span>，因为${he}正在感受${he}现在变得有多松了。${He}认为这或许能防止${him}变得太松，但${he}能轻易地把更多的手指塞进${himself}的体内，甚至都不需要分开${his}的嘴唇，这让人感到羞辱。`); // TODO: This is not how vaginas work goddammit. - is that better?
						body.devotion -= 1;
					}
				} else if (body.vagina === soul.vagina) {
					r.push(`这和${his}的老阴道很像。`);
				} else {
					r.push(`摆弄了一会儿后，${he} 对${his}的新器官感到满意。`);
				}
			}
			if (body.piercing.genitals.weight > 0 && soul.piercing.genitals.weight === 0 && body.dick === 0) {
				r.push(`${He} 也短暂地感觉到 ${his} 阴蒂附近有某种金属物。${He} 皱眉片刻，随后低头抚摸 ${his} 阴部，剥开 ${his} 的褶皱，摸到一个之前没有的新硬块。当 ${he} 拉扯它时，${his} 的脸和身体因这种感觉而扭曲，表现出愉悦。`);
			}
			if (body.piercing.vagina.weight !== 0 && soul.piercing.vagina.weight === 0) {
				r.push(`${He}现在也在${his}的阴道里有穿刺，一个环绕着${his}的阴唇的环，创造出`);
				if (canSee(body)) {
					r.push(`一圈闪耀的光点，${he}忍不住为之惊叹。`);
				} else {
					r.push(`${his}检查时的感官刺激过于强烈，以至于${he}几乎失控。`);
				}
			}

			/* (butt) + hips*/
			App.Events.addParagraph(el, r);
			r = [];
			if (body.hips > soul.hips) {
				r.push(`随着 ${he} moves to feel ${his} ass, ${he} smacks into an unfamiliar width; ${his} hips are <span class="lime">`);
				if (body.hips > soul.hips + 3) {
					r.push(`considerably`);
				} else if (body.hips < soul.hips - 1) {
					r.push(`much`);
				}
				r.push(`wider.</span>`);
				if (body.fetish === Fetish.MINDBROKEN) {
					r.push(`${He} 不太在意它们，伸出手绕过去想了解如何`);
				} else if (body.fetish === "pregnancy" && body.counter.birthsTotal > 0) {
					r.push(`${He} seems <span class="hotpink">overjoyed</span> at their new size; It means ${he}'生孩子会比以往任何时候都更擅长。 ${He} continues around back to learn how`);
				} else if (body.devotion > 20) {
					r.push(`${He}为了让你开心轻轻扭了扭，然后继续绕到后面去了解如何`);
				} else {
					r.push(`${He} 对这个新添加的东西接受得还不错，因为它很可能会提高 ${his} 在社会中的价值，因此并不是最糟糕的事情。不过，${his}，你打算如何利用 <span class="gold"> 的臀部，${him} 却感到担忧，</span>。${He} 继续绕到后面，想了解情况。`);
					body.trust -= 1;
				}
			} else {
				r.push(`${he} 最后学到的是如何`);
			}
			if (body.butt > soul.butt) { /* (bigger)*/
				r.push(`如今<span class="lime">大得多的是${his}的屁股。</span> 当${he}`);
				if (canSee(body)) {
					r.push(`转过身，${he}看见`);
				} else {
					r.push(`双手各捧住一边脸颊，${he}发现`);
				}
				r.push(`it has grown`);
				if (body.butt >= soul.butt + 5) { /* (+to max size description or above)*/
					r.push(`an incredible amount.`);
				} else if (body.butt > soul.butt + 1) { /* (+more sizes)*/
					r.push(`a lot.`);
				} else { /* (+1 size)*/
					r.push(`a fair bit.`);
				}
				if (body.fetish === Fetish.MINDBROKEN) {
					r.push(`一旦 ${his} ${(hasBothArms(body)) ? `hands leave` : `hand leaves`}它的庞大体量让${he}忘记了它并非一直如此庞大。`);
				} else if (body.devotion > 20) {
					r.push(`这是个令人满意的发展，因为${he}期待着和你一起检验这个新的臀部。`);
				} else {
					r.push(`虽然${he}并没有特别难过，但不知怎的，这仍感觉像是对${him}的侵犯。不过，比起醒来时屁股变大，还有更糟的事可能发生。`);
				}
				if ((body.butt >= (soul.butt + 5)) && (body.butt > 12)) {
					r.push(`${He}被${his}新臀部之大所震撼。${He}几乎无法在它的重量下站立。`);
				}
			} else if (body.butt < soul.butt) { /* (smaller)*/
				r.push(`如今<span class="orange">小得多的是${his}的屁股。</span> 当${he}`);
				if (canSee(body)) {
					r.push(`转过身，${he}看见`);
				} else {
					r.push(`双手各捧住${he}找到的一边脸颊`);
				}
				r.push(`it has shrunk`);
				if (body.butt <= soul.butt - 5) { /* (+to max size description or above)*/
					r.push(`an incredible amount.`);
				} else if (body.butt > soul.butt - 1) { /* (+more sizes)*/
					r.push(`a lot.`);
				} else { /* (-1 size)*/
					r.push(`a fair bit.`);
				}
				if (body.fetish !== Fetish.MINDBROKEN) {
					if (body.devotion > 20) {
						r.push(`${He} 为现在 ${him} 身上能供你玩弄的部分变少了而难过，但想起这个身体是你为 ${him} 选的，便希望你能继续利用 ${his} 的臀部。`);
					} else {
						r.push(`This is just <span class="mediumorchid">depressing</span> to ${him}. 好看的臀部是……两处之一 ${his} body that almost every woman (or "woman") is defined by, and now ${he} 感觉自己又少了几分做人的尊严。`);
						body.devotion -= 1;
					}
				}
			} else {
				r.push(`${his} 的小屁股大小变了。`);
			}
			if (body.buttImplant > 0 && soul.buttImplant === 0) { /* (+butt implants)*/
				r.push(`${He} 也注意到 <span class="coral"> 在 ${him} 的身体里有植入物，</span>，因为 ${his} 探查时发现 ${his} 臀部的形状有某种僵硬感。`);
				if (body.fetish !== Fetish.MINDBROKEN) {
					if (body.devotion > 20) {
						r.push(`你肯为${his}的身体投入如此微薄的一点，这让${him}颇为高兴。`);
					} else {
						r.push(`感觉你为了自己的利益，对${him}做了些许细微的改动，而${he}也骗不过${himself}，让${himself}不这么想。`);
					}
				}
			} else if (body.buttImplant === 0 && soul.buttImplant > 0) { /* (-butt implants)*/
				r.push(`${He} 还指出 ${he} <span class="coral"> 再也没有臀部植入物了，</span> 因为 ${his} 的实验显示 ${his} 的臀部有一种更自然的弹跳感。`);
				if (body.fetish !== Fetish.MINDBROKEN) {
					if (body.devotion > 20) {
						r.push(`${He}很高兴你认为${his}的身体无需任何人工改造就已令人愉悦。`);
					} else {
						r.push(`${He}将此视为${he}<span class="mediumorchid">没有选择余地</span>的又一件事。`);
						body.devotion -= 1;
					}
				}
			}
			if (body.hips < soul.hips) {
				r.push(`当${he}完事时，${him}意识到${his}的臀部<span class="orange">`);
				if (body.hips < soul.hips - 3) {
					r.push(`considerably`);
				} else if (body.hips < soul.hips - 1) {
					r.push(`much`);
				}
				r.push(`narrower.</span>`);
				if (body.fetish === Fetish.MINDBROKEN) {
					r.push(`${He} 没怎么在意。`);
				} else if (body.fetish === "pregnancy" && body.counter.birthsTotal > 0) {
					r.push(`${He}似乎对自己的新尺寸有些耿耿于怀，大概是在担心今后的怀孕和分娩。`);
				} else if (body.devotion > 50) {
					r.push(`${He}为你逗趣轻轻扭了扭。`);
				} else if (body.devotion >= -20) {
					r.push(`${He}接受你的判断：${his}的新臀部更适合${him}。`);
					if (body.pregKnown && body.counter.birthsTotal > 0) {
						r.push(`${He} <span class="gold">担心</span>这对${his}即将到来的分娩意味着什么。`);
						body.trust -= 3;
					}
				} else {
					r.push(`${He} 看起来很生气，<span class="mediumorchid"> 既是因为 ${his} 对女性气质的丧失，也是因为你的权力越界，</span> 你竟然会以这种方式改变 ${his} 的身体。`);
					if (body.pregKnown && body.counter.birthsTotal > 0) {
						r.push(`一个 <span class="gold">terrifying realization</span> dawns on ${him}; ${his} 即将到来的分娩会比……困难得多 ${his} last.`);
						body.trust -= 5;
					}
					body.devotion -= 3;
				}
			}
			if (body.piercing.anus.weight !== 0 && soul.piercing.anus.weight === 0) {
				r.push(`随着 ${he} moves, ${he} feels something odd in ${his} butt. With a hesitant finger, ${he} traces ${his} 肛门，并发现了需要一段时间才能适应的事物; a new anal piercing.`);
			}

			/* tattoos */
			if (body.fetish !== Fetish.MINDBROKEN) {
				const tatLocations = [
					"boobsTat",
					"buttTat",
					"lipsTat",
					"vaginaTat",
					"anusTat",
					"dickTat",
					"shouldersTat",
					"armsTat",
					"legsTat",
					"backTat",
					"stampTat",
					"bellyTat"
				];
				if (tatLocations.some(t => body[t] !== soul[t]) || body.custom.tattoo !== soul.custom.tattoo) {
					App.Events.addParagraph(el, r);
					r = [];
					r.push(`${his} 纹身的变化并没有逃过 ${him} 的眼睛，但与其它一切相比，确实微不足道。`);
				}
			}

			App.Events.addParagraph(el, r);
			r = [];
			if (body.fetish !== Fetish.MINDBROKEN) {
				let recognizesBody = false;
				if (body.origBodyOwnerID === body.ID) {
					r.push(`这确实是${his}的身体。`);
					recognizesBody = true;
				} else if (body.ID === body.cloneID) {
					r.push(`从某种意义上说，这感觉像是${his}的身体。`);
					recognizesBody = true;
				}
				if (recognizesBody) {
					r.push(`有些事情可能已经改变，`);
					if (body.devotion > 50) {
						r.push(`但${he}很享受他们分开的时光。`);
					} else if (body.devotion >= -20) {
						r.push(`但<span class="mediumaquamarine">回家的感觉真好。</span>`);
						body.trust += 15;
					} else {
						r.push(`但是 <span class="mediumaquamarine">${he} 的地方 ${he} 才是属于的。</span> 现在要把它改回 <span class="mediumorchid">${he} 喜欢的样子。</span>`);
						body.trust += 30;
						body.devotion -= 15;
					}
					if (body.ID === body.cloneID) {
						r.push(`${he}是否会意识到这是${his}原身体的克隆体还有待观察。`);
					}
				}
			}
		}
	} else if (canSee(body)) { /* (amputee) + sight */
		r.push(`过了一会儿，${he}开始有了动静，${his}双眼微微颤动。`);
		if (body.fetish !== Fetish.MINDBROKEN) {
			if (sight === 2) {
				r.push(`${He} 只是盯着天花板看了一会儿，<span class="green">完全不知所措，因为 ${he} 现在能看见了。</span> ${He} <span class="hotpink">非常感激</span>，<span class="mediumaquamarine">你愿意给 ${him} 这样一份礼物。</span>`);
				body.devotion += 15;
				body.trust += 10;
			} else if (sight === -1) {
				r.push(`${He} 只是盯着天花板看了一会儿，瞪着 <span class="red">${he} 勉强才能看见它的样子。</span> ${He} 现在可能 <span class="gold">很恼火</span>，但 ${him} 很快就会明白，这并不是 ${he} 接受手术的原因。`);
				body.trust -= 5;
			} else if (sight === 1) {
				r.push(`${He} 只是盯着天花板看了一会儿，<span class="green">只是享受着它有多么清晰。</span> ${He} <span class="hotpink">非常感激</span>，<span class="mediumaquamarine">你愿意给 ${his} 完美的视力。</span>`);
				body.devotion += 5;
				body.trust += 3;
			}
		} else if (sight === 2) {
			r.push(`${He} 只是盯着天花板看了一会儿，难以接受 <span class="green">${he} 现在能看见了这件事。</span> ${him} 体会不到这份视力的恩赐，也体会不到 ${he} 已经不在 ${his} 自己的身体里了。`);
		}
		r.push(`${He}发出一声低沉的呻吟，伸手去揉${his}的眼睛。或者说，${he}试图这么做。${his}脸上露出困惑的表情，${he}努力想坐起来，但${he}只能扭动身体，${his}的动作让你想起一条窒息的金鱼。随着麻醉剂的烟雾逐渐消散，${he}意识到${him}发生了什么`);
		if (body.fetish === Fetish.MINDBROKEN) {
			r.push(`而且对此完全无动于衷，因为${his}的心思早已不在${him}身上了。`);
			if (sight === 2) {
				r.push(`<span class="green">由于${he}现在能看见了，</span>${he}花了相当长的时间来感受这个世界，然后才转向${himself}。由于${he}对${his}之前留下的身体毫无参照，${he}倒不如说一直就拥有这具身体。`);
				end = 1;
			}
		} else if (body.devotion > 20) {
			r.push(`并开始惊慌，${his}的呼吸急促起来。${his}神情专注，呼吸逐渐放缓，${he}试图适应${his}这具新的身体。${He}很快意识到`);
			if (isAmputee(soul)) { /* (was already an amputee) */
				r.push(`至少${his}的四肢，或者说四肢的有无，没什么变化。`);
			} else {
				r.push(`<span class="gold">你夺走了${his}的手臂和双腿。</span>`);
				body.trust -= 15;
			}
		} else {
			if (isAmputee(soul)) { /* (was already an amputee) */
				r.push(`但 ${he} 意识到，至少 ${his} 的四肢——或者说四肢的缺失——没有任何变化。`);
			} else {
				r.push(`而${his}的眼睛似乎鼓了出来，心率监测仪开始发出更快、更急促的蜂鸣声。最终，你的助手不得不给${him}注射镇静剂。${His}的眼睛缓缓闭上，心率监测仪的蜂鸣声也逐渐变得平稳。希望当${he}再次醒来时，${he}会更加平静，尽管没有四肢醒来时的记忆将会<span class="gold">一直困扰着${him}。</span>`);
				r.push(App.UI.DOM.makeElement("div", `...`));
				r.push(`当 ${he} wakes up again, ${he} seems stable; the cold <span class="hotpink">acceptance</span> of ${his} fate clouds ${his} 目光。`);
				body.devotion += 5;
				body.trust -= 15;
			}
		}

		if (end !== 1) {
			App.Events.addParagraph(el, r);
			r = [];
			r.push(`${He} 伸长 ${his} 脖子俯视 ${himself}`);

			if (body.skin !== soul.skin && body.fetish !== Fetish.MINDBROKEN) {
				r.push(`但当${he}看到${his}<span class="coral">新${body.skin}的皮肤时，</span>立刻震惊地后退了`);
				if (body.devotion > 50) {
					r.push(`${He} 对这一变化及其对 ${him} 意味着什么深感着迷。`);
				} else if (body.devotion > 20) {
					r.push(`你会去改变${him}如此具有标志性的特征，这已不再令${him}感到惊讶。`);
				} else if (body.devotion >= -20) {
					r.push(`你竟会改变${him}身上如此具有决定性的一点，这<span class="hotpink">令人自愧不如。</span>`);
					body.devotion += 2;
				} else {
					r.push(`你竟会改变${him}身上如此具有决定性的一点，这<span class="gold">令人恐惧。</span>`);
					body.trust -= 2;
				}
				r.push(`一旦${he}重新掌控，${he}便再次转向${his}的${body.skin}胸脯`);
			}

			/* (breast changes)*/
			if (body.boobsImplant > 0 && soul.boobsImplant > 0) { /* (breast implants)*/
				r.push(`and finds`);
				if (body.boobsImplant >= soul.boobsImplant + 20000 && body.fetish === "boobs" && body.fetishKnown) { /* (Massive implants+breast fetish)*/
					r.push(`${he} <span class="lime"> 仍然有乳房植入物；植入物比 ${his} 整个身体还要大。</span>`);
					if (body.devotion >= -20) {
						r.push(`${his}硅胶巨乳的巨大尺寸让${him}兴奋不已，以至于${he}无法抑制自己的情绪。${He}在${his}新胸部的巨石下扭动着，强烈的高潮感<span class="hotpink">席卷了${his}的身体。</span>`);
						body.devotion += 5;
					} else {
						r.push(`${He} 尽力控制 ${his} 日益高涨的兴奋，提醒 ${himself} 这些胸部并不是给 ${him} 用来供 ${his} 自己享乐的。然而，${he} 在 ${his} 巨大的假乳房的重压下，忍不住变得兴奋起来。当 ${he} 看到你那狼一样的笑容时，${He} 终于停止了扭动。内心深处，<span class="hotpink">${he} 是感激的，</span> 而 ${he} 用充满爱意的眼神注视着 ${his} 的气球，也证明了这一点。`);
						body.devotion += 5;
					}
				} else if (body.boobs >= soul.boobs + 20000 && body.fetish === "boobs" && body.fetishKnown) { /* (Massive+breast fetish)*/
					r.push(`${he} <span class="lime">仍然有隆胸植入物 resting on ${his} 胸部。即使它们看起来不明显是植入物，${he} 也几乎无法在 ${his} 新胸部的重量下移动。</span>`);
					if (body.devotion >= -20) {
						r.push(`${his}巨大的乳房让${him}兴奋不已，以至于${he}无法抑制自己的情绪。${He}在${his}新的胸部枕头下颤抖着，强烈的高潮感<span class="hotpink">奖励了${him}对你的礼物的喜爱。</span>`);
						body.devotion += 5;
					} else {
						r.push(`${He} 尽力控制 ${his} 日益高涨的兴奋，提醒 ${himself} 这些胸部并不是给 ${him} 用来供 ${his} 自己享乐的。然而，${he} 在 ${his} 巨大的假乳房的重压下，忍不住变得兴奋起来。当 ${he} 看到你那狼一样的笑容时，${He} 终于停止了扭动。内心深处，<span class="hotpink">${he} 是感激的，</span> 而 ${he} 用充满爱意的眼神注视着 ${his} 的气球，也证明了这一点。`);
						body.devotion += 5;
					}
				} else if (body.boobsImplant >= soul.boobsImplant + 20000) { /* (Extreme bigger implants)*/
					r.push(`<span class="lime">一对巨大的假乳房悬在${him}上方。</span>`);
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`当${he}检查${his}的乳房时，${he}似乎明白它们现在变得更大了，尽管其中隐藏着什么仍让${his}的头脑困惑。`);
					} else if (body.devotion > 20) {
						r.push(`这个新尺寸令${him}兴奋，${he}也期待着试用它们。`);
					} else {
						r.push(`这种新尺寸对<span class="gold">来说是个</span>巨大的不便${him}，而且它<span class="mediumorchid">激怒了${him}</span>，你竟然会对${him}做出这样的事情。`);
						body.devotion -= 10;
						body.trust -= 10;
					}
				} else if (body.boobs >= soul.boobs + 20000) { /* (Extreme bigger breasts)*/
					r.push(`<span class="lime">一对巨大的乳房安放在${his}的胸部。</span>`);
					if (body.fetish !== Fetish.MINDBROKEN) {
						r.push(`当${he}移动时，${he}辨认出核心处植入物那熟悉的重量。`);
					}
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`当${he}检查${his}的胸部时，${he}似乎明白它们现在变得大了很多。`);
					} else if (body.devotion > 20) {
						r.push(`这个新尺寸令${him}兴奋，${he}也期待着试用它们。`);
					} else {
						r.push(`这种新尺寸对<span class="gold">来说是个</span>巨大的不便${him}，而且它<span class="mediumorchid">激怒了${him}</span>，你竟然会对${him}做出这样的事情。`);
						body.devotion -= 5;
						body.trust -= 5;
					}
				} else if (body.boobs > soul.boobs + 100 && body.fetish === "boobs" && body.fetishKnown) { /* (Bigger+breast fetish)*/
					if (body.devotion > 20) {
						r.push(`<span class="lime">${his}的胸部变大了。</span> ${He}急切地盯着${his}的乳房，渴望去触摸它们。${He}咬着${his}的嘴唇，用恳求的眼神请求你去挑逗${his}的乳头。从${his}的表情可以看出，${he}会想要测试一下它们。`);
					} else {
						r.push(`<span class="lime">${his}的乳房已经扩大了尺寸。</span> ${He}与这样一个事实作斗争：你显然不是为了${his}的利益才这么做，<span class="hotpink">但决定这比另一个选择要好得多。</span>`);
						body.devotion += 5;
					}
				} else if (body.boobs > soul.boobs + 100) { /* (Bigger breasts)*/
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`乳房。当 ${he} 更仔细地观察时，${he} 看起来明白了 <span class="lime"> 它们现在变大了。</span>`);
					} else if (body.devotion > 20) {
						r.push(`<span class="lime">${his}的胸部变大了。</span> ${He}对${his}新胸部的尺寸感到措手不及。${He}摇晃着${his}的肩膀，惊叹于它们的体积。`);
					} else {
						r.push(`<span class="lime">${his}的胸部比以往更沉重了。</span> 然而，${he}心里很清楚，这对乳房并非为了${his}的益处或快感。${He}将此视为<span class="mediumorchid">对${his}身体</span>的残酷操纵，而且是在已经对${him}所做的一切之上。`);
						body.devotion -= 5;
					}
				} else if (body.boobs <= soul.boobs - 100 && soul.boobs > 300 && body.fetish === "boobs" && body.fetishKnown) { /* (Smaller breasts + breast fetish)*/
					if (body.devotion > 20) {
						r.push(`<span class="orange">${his} 的胸膛已经缩小了。</span> ${He} 因为失去了 ${he} 曾经所承受的美丽重量而感到悲伤，并努力为你控制住 ${himself}，最终成功了。<span class="mediumorchid">但只是勉强成功而已。</span>`);
					} else {
						r.push(`<span class="orange">那${his}的胸部已不如从前那般丰满。</span> <span class="mediumorchid">泪水涌入${his}的眼眶</span>，${his}的双肩开始颤抖${(body.voice !== 0) ? ` and sobs echo about the room` : ``}. ${He}停顿下来，让${himself}镇定下来，并任由泪水从${his}眼中流尽，然后才继续${his}的身体检查。`);
					}
					body.devotion -= 5;
				} else if (body.boobs <= soul.boobs - 100 && soul.boobs > 300) { /* (Smaller breasts)*/
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`乳房。当 ${he} 更仔细地观察时，${he} 看起来明白了 <span class="orange"> 它们现在变小了。</span>`);
					} else if (body.devotion > 20) {
						r.push(`<span class="orange">那 ${his} 胸口更小。</span> ${He} 不以为意，因为 ${his} 对你的忠诚超过了这可能带来的痛苦。`);
					} else {
						r.push(`<span class="orange">那${his}胸部已不如从前丰满。</span>${He}带着<span class="mediumorchid">怒气${(!FutureSocieties.isActive('FSSlimnessEnthusiast')) ? 看着你`</span> 因为这不仅是对⟦0⟧的残酷操纵 ${his} body, but ${he} 在绝大多数社会成员的眼中，如今已不再那么像个女人了。` : `.</span>`}`);
						body.devotion -= 2;
					}
				} else { /* (No change (less than a 100 cc's of change)*/
					if (body.devotion > 20 && body.fetish !== Fetish.MINDBROKEN) {
						r.push(`a familiar chest waiting for ${him}.`);
						if (body.physicalAge < soul.physicalAge - 5) { /* (younger)*/
							r.push(`${He} is pleased to see ${his} 乳房如今比之前更加挺翘、光滑。`);
						}
					} else {
						r.push(`that ${his} 乳房大致没有变化。`);
						if ((body.physicalAge < soul.physicalAge - 5) && body.fetish !== Fetish.MINDBROKEN) { /* (younger)*/
							r.push(`当然，除了它们更年轻、更挺翘，这一点 ${he} <span class="hotpink">can't help but appreciate.</span>`);
							body.devotion += 2;
						}
					}
				}
			} else if (body.boobsImplant > 0 && soul.boobsImplant === 0) {
				r.push(`and finds`);
				if (body.boobsImplant >= soul.boobsImplant + 20000 && body.fetish === "boobs" && body.fetishKnown) { /* (Massive implants+breast fetish)*/
					r.push(`<span class="lime">一对巨大的植入物耸立在……之上 ${him}.</span>`);
					if (body.devotion >= -20) {
						r.push(`The sheer size of ${his} silicone titans greatly excites ${him} to the point that ${he} can't hold back. ${He} wriggles under ${his} 随着一阵强烈的性高潮，胸前又多出一对岩石般的巨乳 <span class="hotpink">courses through ${his} 身体。</span>`);
						body.devotion += 5;
					} else {
						r.push(`${He} tries desperately to control ${his} mounting excitement, reminding ${himself} 这对乳房天生就不是为了 ${him} for ${his} own enjoyment. However, ${he} 在@的重量下不禁兴奋起来 ${his} massive fake mounds. ${He} finally stops squirming when ${he} sees your wolfish grin. Deep down, <span class="hotpink">${he}'很感激，</span>以及${he}的方式's lovingly eying ${his} balloons proves it.`);
						body.devotion += 5;
					}
				} else if (body.boobs >= soul.boobs + 20000 && body.fetish === "boobs" && body.fetishKnown) { /* (Massive+breast fetish)*/
					r.push(`<span class="lime">${he} has breast implants resting on ${his} chest, buried under the rest of ${his} bust.</span> 即使它们并不是明显的植入物, ${he} @的重量让她几乎动弹不得 ${his} new breasts.`);
					if (body.devotion >= -20) {
						r.push(`The sheer size of ${his} titanic tits greatly excites ${him} to the point that ${he} can't hold back. ${He} shudders against ${his} 新的胸部肉垫，伴随着一阵强烈的性高潮 <span class="hotpink">rewards ${him} for enjoying your gift.</span>`);
						body.devotion += 5;
					} else {
						r.push(`${He} tries desperately to control ${his} mounting excitement, reminding ${himself} 这对乳房天生就不是为了 ${him} for ${his} own enjoyment. However, ${he} 在@的重量下不禁兴奋起来 ${his} massive fake mounds. ${He} finally stops squirming when ${he} sees your wolfish grin. Deep down, <span class="hotpink">${he}'s thankful,</span> and the way ${he}'s lovingly eying ${his} balloons proves it.`);
						body.devotion += 5;
					}
				} else if (body.boobsImplant >= soul.boobsImplant + 20000) { /* (Extreme bigger implants)*/
					r.push(`<span class="lime">一对硕大无比的假乳房居高临下地压近 ${him}.</span>`);
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`随着 ${he} examines ${his} breasts, ${he} 似乎明白它们如今大了许多，却没法再那么灵活地活动了。`);
					} else if (body.devotion > 20) {
						r.push(`This new size excites ${him} and ${he} 期待着对它们进行尝试。`);
					} else {
						r.push(`This new size is a <span class="gold">massive inconvenience</span> for ${him} and it <span class="mediumorchid">infuriates ${him}</span> 你竟然会对……做出这种事 ${him}.`);
						body.devotion -= 10;
						body.trust -= 10;
					}
				} else if (body.boobs >= soul.boobs + 20000) { /* (Extreme bigger breasts)*/
					r.push(`<span class="lime">一对巨大的乳房搁在 ${his} 胸口。</span>`);
					if (body.fetish !== Fetish.MINDBROKEN) {
						r.push(`随着 ${he} moves, ${he} 察觉到它们核心处熟悉的坚挺。`);
					}
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`随着 ${he} examines ${his} breasts, ${he} 似乎明白它们如今大了许多，却没法再那么灵活地活动了。`);
					} else if (body.devotion > 20) {
						r.push(`This new size excites ${him} and ${he} 期待着对它们进行尝试。`);
					} else {
						r.push(`This new size is a <span class="gold">massive inconvenience</span> for ${him} and it <span class="mediumorchid">infuriates ${him}</span> 你竟然会对……做出这种事 ${him}.`);
						body.devotion -= 5;
						body.trust -= 5;
					}
				} else if (body.boobs > soul.boobs + 100 && body.fetish === "boobs" && body.fetishKnown) { /* (Bigger+breast fetish)*/
					if (body.devotion > 20) {
						r.push(`<span class="lime">${his} bust has grown.</span> ${He} eyes ${his} 乳房，急切地渴望揉捏它们。 ${He} bites ${his} 嘴唇，并投来恳求的目光，乞求你去挑逗 ${his} nipples. From the look on ${his} face, you know ${he}'会想考验她们。`);
					} else {
						r.push(`<span class="lime">${his} 乳房变大了。</span> ${He} 纠结于你显然没有做过这件事的事实 ${his} benefit, <span class="hotpink">但认定这肯定比另一种选择要好。</span>`);
						body.devotion += 5;
					}
				} else if (body.boobs > soul.boobs + 100) { /* (Bigger breasts)*/
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`breasts. As ${he} examines them closer, ${he} seems to understand that <span class="lime">they are bigger now.</span>`);
					} else if (body.devotion > 20) {
						r.push(`<span class="lime">${his} bust has grown.</span> ${He} 对……的尺寸措手不及 ${his} new chest. ${He} shakes ${his} 肩膀，惊叹于它们的紧实。`);
					} else {
						r.push(`<span class="lime">${his} 胸部因植入物而沉重。</span> 然而, ${he} 然而很清楚，这些乳房不是给 ${his} benefit or pleasure. ${He} views this as a <span class="mediumorchid">cruel manipulation of ${his} body</span> 除了已经对它做过的那些之外 ${him}.`);
						body.devotion -= 5;
					}
				} else if (body.boobs <= soul.boobs - 100 && soul.boobs > 300 && body.fetish === "boobs" && body.fetishKnown) { /* (Smaller breasts + breast fetish)*/
					if (body.devotion > 20) {
						r.push(`<span class="orange">${his} bust has shrunk.</span> ${He} 为失去那美丽的重量而悲伤 ${he} once bore and struggles to keep ${himself} under control for your sake, <span class="mediumorchid">barely.</span>`);
					} else {
						r.push(`<span class="orange">${his} 胸部不如从前那么大了。</span> <span class="mediumorchid">Tears leap into ${his} eyes</span> as ${his} shoulders begin to shake${(body.voice !== 0) ? `，抽泣声在房间里回荡` : ``}. ${He} pauses to gather ${himself} 一起，让泪水从 ${his} eyes before continuing ${his} bodily inspection.`);
					}
					body.devotion -= 5;
				} else if (body.boobs <= soul.boobs - 100 && soul.boobs > 300) { /* (Smaller breasts)*/
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`breasts. As ${he} examines them closer, ${he} seems to understand that <span class="orange">they are smaller now.</span>`);
					} else if (body.devotion > 20) {
						r.push(`<span class="orange">${his} chest is smaller.</span> ${He} shrugs this off, as ${his} 对你的忠诚压过了这可能造成的任何痛苦。`);
					} else {
						r.push(`<span class="orange">${his} 胸部不如从前那么大了。</span> ${He} looks at you with <span class="mediumorchid">anger${(!FutureSocieties.isActive('FSSlimnessEnthusiast')) ? `</span>，因为这不仅是对${his}身体的残忍操纵，而且在绝大多数社会眼中，${he}现在更不算女人了。` : `.</span>`}`);
						body.devotion -= 2;
					}
				} else { /* (No change (less than a 100 cc's of change)*/
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`the same chest ${he} had before, except maybe firmer than ${his} addled brain remembers.`);
					} else if (body.devotion > 20) {
						r.push(`a familiar chest waiting for ${him}. ${He} quickly realizes ${his} mistake once ${he} jiggles them.`);
						if (body.physicalAge < soul.physicalAge - 5) { /* (younger)*/
							r.push(`${He} is pleased to see ${his} 乳房如今比之前更加挺翘、光滑。`);
						}
					} else {
						r.push(`that ${his} 乳房大致没有变化。 ${He} quickly realizes ${his} mistake once ${he} jiggles them.`);
						if (body.physicalAge < soul.physicalAge - 5) { /* (younger)*/
							r.push(`当然，除了它们更年轻、更挺翘，这一点 ${he} <span class="hotpink">can't help but appreciate.</span>`);
							body.devotion += 2;
						}
					}
				}
			} else if (body.boobsImplant === 0 && soul.boobsImplant > 0) {
				if (body.boobs <= 300 && body.fetish === "boobs" && body.fetishKnown) { /* flat+fetish*/
					if (body.devotion > 20) {
						r.push(`and finds <span class="orange">not only ${his} implants gone, but ${his} breasts entirely.</span> ${He} is saddened by ${his} flat chest and struggles to keep ${himself} under control for your sake, <span class="mediumorchid">barely.</span>`);
					} else {
						r.push(`and finds that <span class="orange">${his} 植入物已经不见了，连同其余的 ${his} 乳房。</span> <span class="mediumorchid">Tears leap into ${his} eyes</span> as ${his} shoulders begin to shake${(body.voice !== 0) ? ` and sobs echo about the room` : ``}. ${He} pauses to gather ${himself} 合在一起，并止住从……流下的泪水 ${his} eyes before continuing ${his} bodily inspection.`);
					}
					body.devotion -= 5;
				} else if (body.boobs <= 300) { /* flat*/
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`and finds that <span class="orange">${his} 植入物和乳房已经完全消失了。</span> This draws no reaction from ${him}.`);
					} else if (body.devotion > 20) {
						r.push(`and finds nothing. <span class="orange">Not only have ${his} implants been removed, but ${he}'已经完全变平了。</span> It is what it is.`);
					} else {
						r.push(`and finds nothing. <span class="orange">Not only have ${his} implants been removed, but ${he}'已经完全变平了。</span>`);
						if (!FutureSocieties.isActive('FSSlimnessEnthusiast')) {
							r.push(`${He} knows much of society will view ${him} 作为一个低等的人，并且是……的一部分 ${him} feels the same.`);
						}
						r.push(`这感觉像是对……的残忍操纵 ${his} body and ${he} <span class="mediumorchid">hates you</span> a little more for it.`);
						body.devotion -= 2;
					}
				} else if (body.boobs >= soul.boobs + 20000 && body.fetish === "boobs" && body.fetishKnown) { /* (Massive+breast fetish)*/
					r.push(`<span class="lime">却发现只有乳房。</span> 随着 ${he} wiggles back and forth, ${he} can just make out that ${he} no longer has implants.`);
					if (body.devotion >= -20) {
						r.push(`The sheer size of ${his} titanic tits greatly excites ${him} to the point that ${he} can't hold back. ${He} shudders against ${his} 新的胸部肉垫，伴随着一阵强烈的性高潮 <span class="hotpink">rewards ${him} for enjoying your gift.</span>`);
						body.devotion += 5;
					} else {
						r.push(`${He} tries desperately to control ${his} mounting excitement, reminding ${himself} 这对乳房天生就不是为了 ${him} for ${his} own enjoyment. However, ${he} 在@的重量下不禁兴奋起来 ${his} massive fake mounds. ${He} finally stops squirming when ${he} sees your wolfish grin. Deep down, <span class="hotpink">${he}'s thankful,</span> and the way ${he}'s lovingly eying ${his} balloons proves it.`);
						body.devotion += 5;
					}
				} else if (body.boobs >= soul.boobs + 20000) { /* (Extreme bigger breasts)*/
					r.push(`<span class="lime">发现一对硕大的乳房正搭在 ${his} 胸口。</span>`);
					if (body.fetish !== Fetish.MINDBROKEN) {
						r.push(`随着 ${he} moves, ${he} can just make out that ${he} no longer has implants.`);
					}
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`随着 ${he} examines ${his} breasts, ${he} 似乎明白它们如今大多了。`);
					} else if (body.devotion > 20) {
						r.push(`This new size excites ${him} and ${he} 期待着对它们进行尝试。`);
					} else {
						r.push(`This new size is a <span class="gold">massive inconvenience</span> for ${him} and it <span class="mediumorchid">infuriates ${him}</span> 你竟然会对……做出这种事 ${him}.`);
						body.devotion -= 5;
						body.trust -= 5;
					}
				} else if (body.boobs > soul.boobs + 100 && body.fetish === "boobs" && body.fetishKnown) { /* (Bigger+breast fetish)*/
					if (body.devotion > 20) {
						r.push(`<span class="lime">and finds ${his} 奶子比以往更大，却没有假体。</span> ${He} eyes ${his} 乳房，急切地渴望揉捏它们。 ${He} bites ${his} 嘴唇，并投来恳求的目光，乞求你去挑逗 ${his} nipples. From the look on ${his} face, you know ${he}'会想考验她们。`);
					} else {
						r.push(`<span class="lime">and finds that ${his} 乳房尺寸增大了，却没有假体。</span> ${He} 纠结于你显然没有做过这件事的事实 ${his} benefit, <span class="hotpink">但认定这肯定比另一种选择要好。</span>`);
						body.devotion += 5;
					}
				} else if (body.boobs > soul.boobs + 100) { /* (Bigger breasts)*/
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`breasts. As ${he} examines them, ${he} seems to understand that <span class="lime">they are bigger now.</span>`);
					} else if (body.devotion > 20) {
						r.push(`<span class="lime">and finds ${his} bust has grown.</span> ${He} 对……的尺寸措手不及 ${his} new chest. ${He} shakes ${his} 肩膀上，惊叹于这天然无硅胶肉体的晃动。`);
					} else {
						r.push(`<span class="lime">and finds ${his} 胸部比以往更沉重，并非因为硅胶。</span> 然而, ${he} 然而很清楚，这些乳房不是给 ${his} benefit or pleasure. ${He} views this as a <span class="mediumorchid">cruel manipulation of ${his} body</span> 除了已经对它做过的那些之外 ${him}.`);
						body.devotion -= 5;
					}
				} else if (body.boobs <= soul.boobs - 100 && soul.boobs > 300 && body.fetish === "boobs" && body.fetishKnown) { /* (Smaller breasts + breast fetish)*/
					if (body.devotion > 20) {
						r.push(`<span class="orange">and finds ${his} bust has shrunk.</span> ${He} is saddened by the loss of ${his} implants and struggles to keep ${himself} under control for your sake, <span class="mediumorchid">barely.</span>`);
					} else {
						r.push(`<span class="orange">and finds that ${his} 胸部不如从前那么大了。</span> <span class="mediumorchid">Tears leap into ${his} eyes</span> as ${his} natural breasts begin to quiver${(body.voice !== 0) ? `，抽泣声在房间里回荡` : ``}. ${He} pauses to gather ${himself} 一起，让泪水从 ${his} eyes before continuing ${his} bodily inspection.`);
					}
					body.devotion -= 5;
				} else if (body.boobs <= soul.boobs - 100 && soul.boobs > 300) { /* (Smaller breasts)*/
					if (body.devotion > 20) {
						r.push(`<span class="orange">and finds that ${his} implants have been removed.</span> ${He} shrugs this off, as ${his} 对你的忠诚压过了这可能造成的任何痛苦。`);
					} else {
						r.push(`<span class="orange">and finds that ${his} 胸部不如从前那么大了。</span> ${He} looks at you with`);
						if (!FutureSocieties.isActive('FSSlimnessEnthusiast')) {
							r.push(`<span class="mediumorchid">anger</span> 因为这不仅是对⟦0⟧的残酷操纵 ${his} body, but ${he} 在绝大多数社会成员的眼中，如今已不再那么像个女人了。`);
						} else {
							r.push(`<span class="mediumorchid">anger.</span>`);
						}
						body.devotion -= 2;
					}
				} else { /* (No change (less than a 100 cc's of change)*/
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`and finds nothing off about ${his} 胸口。`);
					} else if (body.devotion > 20) {
						r.push(`并发现一个熟悉的箱子正等着 ${him}, albeit <span class="coral">implant free.</span>`);
						if (body.physicalAge < soul.physicalAge - 5) { /* (younger)*/
							r.push(`${He} is pleased to see ${his} 乳房如今比之前更加挺翘、光滑。`);
						}
					} else {
						r.push(`and finds that ${his} 胸部大致相同，只是它们的 <span class="coral">missing implants.</span>`);
						if (body.physicalAge < soul.physicalAge - 5) { /* (younger)*/
							r.push(`当然，除了它们更年轻、更挺翘，这一点 ${he} <span class="hotpink">can't help but appreciate.</span>`);
							body.devotion += 2;
						}
					}
				}
			} else {
				if (body.boobs <= 300 && soul.boobs > 300 && body.fetish === "boobs" && body.fetishKnown) { /* flat+fetish*/
					if (body.devotion > 20) {
						r.push(`and finds <span class="orange">no tits at all.</span> ${He} is saddened by ${his} flat chest and struggles to keep ${himself} 为了你而克制住，并且成功了。 <span class="mediumorchid">Barely.</span>`);
					} else {
						r.push(`and finds <span class="orange">no tits at all.</span> <span class="mediumorchid">Tears leap into ${his} eyes</span> as ${his} shoulders begin to shake${(body.voice !== 0) ? ` and sobs echo about the room` : ``}. ${He} pauses to gather ${himself} 一起，让泪水从 ${his} eyes before continuing ${his} bodily inspection.`);
					}
					body.devotion -= 5;
				} else if (body.boobs <= 300 && soul.boobs > 300) { /* flat*/
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`and <span class="orange">finds nothing.</span> ${He} 不过似乎并不在意。`);
					} else if (body.devotion > 20) {
						r.push(`and finds nothing; <span class="orange">${his} breasts are completely gone.</span> 至少这确实是实实在在的减负 ${his} 胸口。`);
					} else {
						r.push(`and finds nothing; <span class="orange">${his} breasts are completely gone.</span>`);
						if (!FutureSocieties.isActive('FSSlimnessEnthusiast')) {
							r.push(`${He} knows much of society will view ${him} 作为一个低等的人，并且是……的一部分 ${him} feels the same.`);
						}
						r.push(`这感觉像是对……的残忍操纵 ${his} body and ${he} <span class="mediumorchid">hates you</span> a little more for it.`);
						body.devotion -= 2;
					}
				} else if (body.boobs >= soul.boobs + 20000 && body.fetish === "boobs" && body.fetishKnown) { /* (Massive+breast fetish)*/
					r.push(`and finds <span class="lime">nothing but breast.</span> 随着 ${he} 在它们的重量下前后晃动, ${he} 能辨认出它们都是天然的。`);
					if (body.devotion >= -20) {
						r.push(`The sheer size of ${his} titanic tits greatly excites ${him} to the point that ${he} can't hold back. ${He} shudders against ${his} 新的胸部肉垫，伴随着一阵强烈的性高潮 <span class="hotpink">rewards ${him} for enjoying your gift.</span>`);
						body.devotion += 5;
					} else {
						r.push(`${He} tries desperately to control ${his} mounting excitement, reminding ${himself} 这对乳房天生就不是为了 ${him} for ${his} own enjoyment. However, ${he} 在@的重量下不禁兴奋起来 ${his} massive mammaries. ${He} finally stops squirming when ${he} sees your wolfish grin. Deep down, <span class="hotpink">${he}'s thankful,</span> and the way ${he}'s lovingly eying ${his} chest pillows proves it.`);
						body.devotion += 5;
					}
				} else if (body.boobs >= soul.boobs + 20000) { /* (Extreme bigger breasts)*/
					r.push(`and finds a <span class="lime">pair of massive tits resting on ${his} 胸口。</span>`);
					if (body.fetish !== Fetish.MINDBROKEN) {
						r.push(`随着 ${he} moves, ${he} 能清楚地看出它们完全是天然的。`);
					}
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`随着 ${he} examines ${his} breasts, ${he} 似乎明白它们如今大多了。`);
					} else if (body.devotion > 20) {
						r.push(`This new size excites ${him} and ${he} 期待着对它们进行尝试。`);
					} else {
						r.push(`This new size is a <span class="gold">massive inconvenience</span> for ${him} and it <span class="mediumorchid">infuriates ${him}</span> 你竟然会对……做出这种事 ${him}.`);
						body.devotion -= 5;
						body.trust -= 5;
					}
				} else if (body.boobs > soul.boobs + 100 && body.fetish === "boobs" && body.fetishKnown) { /* (Bigger+breast fetish)*/
					if (body.devotion > 20) {
						r.push(`and finds <span class="lime">${his} tits are bigger than ever.</span> ${He} eyes ${his} 乳房，急切地渴望揉捏它们。 ${He} bites ${his} 嘴唇，并投来恳求的目光，乞求你去挑逗 ${his} nipples. From the look on ${his} face, you know ${he}'会想考验她们。`);
					} else {
						r.push(`and finds <span class="lime">${his} 乳房变大了。</span> ${He} 纠结于你显然没有做过这件事的事实 ${his} benefit, <span class="hotpink">但认定这肯定比另一种选择要好。</span>`);
						body.devotion += 5;
					}
				} else if (body.boobs > soul.boobs + 100) { /* (Bigger breasts)*/
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`and finds breasts. As ${he} examines them, ${he} seems to understand that <span class="lime">they are bigger now.</span>`);
					} else if (body.devotion > 20) {
						r.push(`and finds <span class="lime">${his} bust has grown.</span> ${He} 对……的尺寸措手不及 ${his} new chest. ${He} shakes ${his} shoulders, marveling at the motion of ${his} soft flesh.`);
					} else {
						r.push(`and finds that <span class="lime">${his} chest is heavier than ever.</span> 然而, ${he} 然而很清楚，这些乳房不是给 ${his} benefit or pleasure. ${He} views this as a <span class="mediumorchid">cruel manipulation of ${his} body</span> 除了已经对它做过的那些之外 ${him}.`);
						body.devotion -= 5;
					}
				} else if (body.boobs <= soul.boobs - 100 && soul.boobs > 300 && body.fetish === "boobs" && body.fetishKnown) { /* (Smaller breasts + breast fetish)*/
					if (body.devotion > 20) {
						r.push(`and finds that <span class="orange">${his} bust has shrunk.</span> ${He} is saddened by ${his} smaller chest and struggles to keep ${himself} under control for your sake, <span class="mediumorchid">barely.</span>`);
					} else {
						r.push(`and finds that <span class="orange">${his} 胸部不如从前那么大了。</span> <span class="mediumorchid">Tears leap into ${his} eyes</span> as ${his} shoulders begin to shake${(body.voice !== 0) ? `，抽泣声在房间里回荡` : ``}. ${He} pauses to gather ${himself} 一起，让泪水从 ${his} eyes before continuing ${his} bodily inspection.`);
					}
					body.devotion -= 5;
				} else if (body.boobs <= soul.boobs - 100 && soul.boobs > 300) { /* (Smaller breasts)*/
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`breasts. As ${he} examines them, ${he} seems to understand <span class="orange">that they smaller now.</span>`);
					} else if (body.devotion > 20) {
						r.push(`that <span class="orange">${his} breasts are smaller.</span> ${He} shrugs this off, as ${his} 对你的忠诚压过了这可能造成的任何痛苦。`);
					} else {
						r.push(`that <span class="orange">${his} 胸部不如从前那么大了。</span> ${He} looks at you with`);
						if (!FutureSocieties.isActive('FSSlimnessEnthusiast')) {
							r.push(`<span class="mediumorchid">anger</span> 因为这不仅是对⟦0⟧的残酷操纵 ${his} body, but ${he} 在绝大多数社会成员的眼中，如今已不再那么像个女人了。`);
						} else {
							r.push(`<span class="mediumorchid">anger.</span>`);
						}
						body.devotion -= 2;
					}
				} else { /* (No change (less than a 100 cc's of change)*/
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`没有什么异常。`);
					} else if (body.devotion > 20) {
						r.push(`a familiar chest waiting for ${him}.`);
						if (body.physicalAge < soul.physicalAge - 5) { /* (younger)*/
							r.push(`${He} is pleased to see ${his} 乳房如今比之前更加挺翘、光滑。`);
						}
					} else {
						r.push(`that ${his} 乳房大致没有变化。`);
						if (body.physicalAge < soul.physicalAge - 5) { /* (younger)*/
							r.push(`当然，除了它们更年轻、更挺翘，这一点 ${he} <span class="hotpink">can't help but appreciate.</span>`);
							body.devotion += 2;
						}
					}
				}
			}
			if (body.piercing.areola.weight !== 0 && soul.piercing.areola.weight === 0) {
				if (body.fetish !== Fetish.MINDBROKEN && body.boobs >= 10000) {
					r.push(`${He} 只能勉强瞥见装饰在……上的穿孔饰品的微光 ${his} areolae.`);
				} else if (body.fetish === Fetish.MINDBROKEN && body.boobs >= 10000) {
					/* out of sight, out of mind */
				} else if (body.boobs >= 1000) {
					r.push(`${He}盯着${his}乳晕上的穿孔呆看了好一会儿。`);
				} else {
					r.push(`${He} can't take ${his} eyes off the piercings now adorning ${his} areolae.`);
				}
			}

			/* (if lactation status has changed)*/
			if (body.lactation > 0 && soul.lactation === 0) { /* (lactating now, wasn't before)*/
				r.push(`随着 ${he} wiggles ${his} breasts,`);
				if (body.lactation === 1) {
					r.push(`<span class="coral">孤零零的乳汁开始从 ${his} nipples.</span>`);
				} else {
					r.push(`<span class="coral">稳定的乳汁开始从 ${his} nipples.</span>`);
				}
				if (body.fetish === Fetish.MINDBROKEN) {
					r.push(`${He} 因湿润的感觉而颤抖。`);
				} else if (body.devotion > 20) {
					r.push(`${He} is delighted by the fact that ${his} breasts now produce milk. This is a gift ${he} 乐于为你所用的天赋。`);
				} else {
					r.push(`${He} is irritated that you have altered ${his} body to produce milk.`);
				}
			} else if (body.fetish === Fetish.MINDBROKEN) {
				// TODO: write me
			} else if (body.lactation > 1 && soul.lactation === 1) {
				r.push(`${He} realizes ${his} breasts are <span class="lime">rapidly producing milk.</span> ${He} 因陌生的压力而呻吟。`);
			} else if (body.lactation === 1 && soul.lactation === 2) {
				r.push(`${He} realizes that ${his} breasts are <span class="orange">producing less milk.</span> ${He} seems a little relieved.`);
			} else if (body.lactation === 0 && soul.lactation > 0) {
				r.push(`${He} realizes that ${his} breasts <span class="orange">no longer produce milk.</span> ${He} 对这一变化没什么反应。`);
			} else if (body.lactation > 0 && soul.lactation > 0) {
				r.push(`The familiar feeling of fullness in ${his} breasts tells ${him} ${he}'s 产奶量一如既往。`);
			}
			if (body.boobsMilk > 0) {
				r.push(`${He} groans as ${he} discovers just how badly ${he} needs to be milked.`);
			}

			if (body.nipples !== soul.nipples && body.fetish !== Fetish.MINDBROKEN) { /* (if nipples have changed shape)*/
				r.push(`一旦 ${he} is satisfied with ${his} tits, ${he} shifts ${himself} to get a better view of ${his} 乳头，注意到它们看起来和以前不太一样了。`);
				switch (body.nipples) {
					case "fuckable":
						r.push(`${He} 似乎不明白它们去哪儿了。`);
						break;
					case "tiny":
						r.push(`${He}'对<span class="orange">它们如此之小感到有点沮丧've become.</span>`);
						break;
					case "flat":
						r.push(`${He}'s a little depressed to find <span class="orange">植入物把它们拉平了。</span>`);
						break;
					case "puffy":
						r.push(`${He} 看到……的样子，咯咯笑了几声 <span class="lime">puffy they are.</span>`);
						break;
					case "huge":
						r.push(`${He} gasps at the sight of the <span class="lime">two towering protrusions</span> jutting out from ${his} 乳房。`);
						break;
					case "partially inverted":
						r.push(`Due to the nature of ${his} <span class="lime">partially inverted nipples,</span> ${he} 没法好好看清她们。`);
						break;
					case "inverted":
						r.push(`Due to the nature of ${his} <span class="lime">inverted nipples,</span> ${he} 没法好好看清她们。`);
						break;
					default:
						r.push(`不过，她们只能算是普通 ${he} can still call them cute.`);
				}
				if (body.piercing.nipple.weight !== 0 && soul.piercing.nipple.weight === 0) {
					r.push(`${He} 还注意到她们有穿孔，从……来看 ${his} 目光追随着穿孔饰物的晃动。`);
				}
			}

			/* (if breasts have changed shape)*/
			if (body.boobShape !== soul.boobShape && body.boobs > 300 && body.fetish !== Fetish.MINDBROKEN) {
				r.push(`随着 ${he} settles back down, ${he} 发现它们两边也不再像以前那样对称了;`);
				if (body.boobShape === "saggy") { /* (drooping or older)*/
					r.push(`<span class="red">they now sag to ${his} sides,</span> disappointing ${him}.`);
				} else if (body.boobShape === "downward-facing") {
					r.push(`<span class="red">they now face downwards,</span> disappointing ${him}.`);
				} else if (body.boobShape === "wide-set") {
					r.push(`<span class="green">它们沉重地垂落在两侧，分别是 ${his} 身体。</span>`);
				} else if (body.boobShape === "perky") {
					r.push(`<span class="green">they stick out from ${his} 胸口。</span>`);
					if (body.devotion > 20) {
						r.push(`${He} jostles them playfully.`);
					} else {
						r.push(`${He} 对这一变化很感兴趣。`);
					}
				} else if (body.boobShape === "spherical") {
					r.push(`<span class="green">they are round and heavy.</span>`);
					if (body.devotion > 20) {
						r.push(`${He} 扭动着，但其实几乎没怎么动。`);
					} else {
						r.push(`${He} 对这一变化很感兴趣。`);
					}
				} else if (body.boobShape === "torpedo-shaped") {
					r.push(`<span class="green">they stick out far from ${his} 胸口。</span>`);
					if (body.devotion > 20) {
						r.push(`${He} 扭动着身体让它们摇晃起来。`);
					} else {
						r.push(`${He} 对这一变化很感兴趣。`);
					}
				} else {
					r.push(`<span class="green">只能说是普通。</span>`);
				}
			}

			App.Events.addParagraph(el, r);
			r = [];
			if (body.fetish === Fetish.MINDBROKEN) {
				// TODO: write me
			} else if (soul.voice === 0) {
				r.push(`After a moment, ${he} 转向你并示意要一面镜子。`);
				if (body.voice !== 0) {
					r.push(`你做了个手势，仿佛听不见 ${him}, to which ${he} squeaks in response. It immediately <span class="hotpink">dawns on ${him}</span> what this means. ${He} <span class="mediumaquamarine">thanks you profusely</span> before asking for a mirror.`);
					body.devotion += 5;
					body.trust += 10;
				}
			} else {
				r.push(`After a moment, ${he} turns to speak to you,`);
				if (body.voice === 0) {
					r.push(`but can't. ${He} tries again, frowning. ${He} 泪水涌出，它竭力想发出任何声音 ${his} 双眼，但听不到任何抽泣声，当 ${his} shoulder stubs begin to <span class="gold">摇动。</span> After a bit, wiggles <span class="mediumorchid">somberly</span> for a mirror.`);
					body.devotion -= 5;
					body.trust -= 5;
				} else if (body.voice !== soul.voice) {
					r.push(`and starts at ${his} new`);
					if (body.voice > soul.voice) {
						r.push(`higher pitched`);
					} else if (body.voice < soul.voice) {
						r.push(`lower pitched`);
					} else {
						r.push(`voice,`);
					}
					r.push(`but then murmurs "...mirror..."`);
				}
			}

			App.Events.addParagraph(el, r);
			r = [];
			r.push(`You depress a button and a long, body length mirror slides up from the floor near the wall. Your slave, with the help of an assistant, sits up against the side of the gurney and sees ${his} 自己的整个身体，这是第一次。`);
			App.Events.addParagraph(el, r);
			r = [];

			r.push(`${His} eyes lock onto ${his} 脸上。`);

			if (body.fetish !== Fetish.MINDBROKEN) {
				if (body.race !== soul.race) { /* (race changes)*/
					r.push(`It immediately strikes ${him} that ${he} is <span class="coral">no longer ${soul.race}.</span> ${His} new ${body.race} body`);
					if (body.devotion > 50) {
						r.push(`intrigues and delights ${him}. ${He} is happy that you invested in ${his} 以如此有趣的方式打量自己的模样。`);
					} else if (body.devotion > 20) {
						r.push(`<span class="mediumorchid">disturbs ${him}.</span> ${He} is <span class="gold">shaken</span> by such a drastic change.`);
						body.devotion -= 10;
						body.trust -= 10;
					} else {
						r.push(`<span class="mediumorchid">disgusts and angers ${him}.</span> One of the only parts of ${his} identity ${he} 所留下的，如今已从 ${him}.`);
						body.devotion -= 20;
					}
				} else if (body.devotion <= 50) {
					r.push(`It immediately strikes ${him} that ${he} is still ${body.race}. ${He}'s <span class="hotpink">松了口气</span>，你没有't take such a deep part of ${his} identity from ${him}.`);
					body.devotion += 1;
				}
			}

			if (body.bald === 1 && soul.bald === 0) { /* (+baldness)*/
				r.push(`Something about ${his} head catches ${his} eye; <span class="red">${he} is now bald.</span> 这个`);
				if (body.fetish === Fetish.MINDBROKEN) {
					r.push(`catches ${his} attention, and ${he} spends some time shaking ${his} head to feel the air on ${his} scalp.`);
				} else if (body.devotion > 20) {
					r.push(`feels fun and interesting.`);
				} else {
					r.push(`feels like a gross imposition and ${he} <span class="mediumorchid">scowls at you accusingly,</span> 因为这样就少了一样标志性的事物 ${him} 作为被你夺走东西的人 ${him}.`);
					body.devotion -= 3;
				}
			} else if (body.bald === 0 && soul.bald === 1) { /* (-baldness)*/
				r.push(`Something about ${his} head catches ${his} eye; <span class="green">${he} now has hair.</span> 这个`);
				if (body.fetish === Fetish.MINDBROKEN) {
					r.push(`catches ${his} attention, and ${he} spends some time shaking ${his} head to feel to make ${his} hair move.`);
				} else if (body.devotion >= -20) {
					r.push(`makes ${him} <span class="hotpink">squeal with delight.</span> ${He} plays with ${his} 新头发，享受着它的触感，当 ${he} moves ${his} 头部。`);
					body.devotion += 3;
				} else {
					r.push(`surprises ${him}. ${He} 对你在做这种事的时候感到不满 ${he} had no control of it, but under the circumstances there are far worse things to have than hair.`);
				}
			} else if (body.bald === 1 && soul.bald === 1) {
				r.push(`Something about ${his} head catches ${his} 眼睛，但结果什么也不是。 ${He} is as bald as ever.`);
			} else {
				r.push(`Something about ${his} head catches ${his}`);
				if (body.hColor !== soul.hColor) {
					r.push(`eye; ${he} <span class="coral">now has ${body.hColor} hair.</span>`);
				} else {
					r.push(`眼睛，但那只是光线的错觉; ${his} 头发大体上还是一样。`);
				}
			}

			if (body.sexualFlaw === "cum addict" && body.lips > soul.lips + 10) { /* (bigger lip+oral fixation) */
				r.push(`${He} slowly puckers ${his} <span class="lime">plush pillows.</span> A blush blossoms over ${his} face and the beeping of ${his} heart monitor speeds up slightly. You know that ${he}'ll put them to good use.`);
				if (body.devotion <= 20) {
					r.push(`${He} pauses, and begins to <span class="hotpink">hesitantly smile</span> as ${he} runs ${his} tongue across ${his} lovely new lips.`);
				}
			} else if (body.lips > soul.lips + 10) {
				r.push(`${His} eyes lock on ${his} lips and ${he} pauses for a moment,`);
				if (body.fetish === Fetish.MINDBROKEN) {
					r.push(`as if`);
				}
				r.push(`noticing that <span class="lime">they are larger now</span> than they once were.`);
			} else if (body.sexualFlaw === "cum addict" && body.lips < soul.lips - 10) { /* (smaller lip+oral fixation) */
				if (body.devotion > 20) {
					r.push(`${His} eyes lock on ${his} lips and ${he} recoils. A second later, ${he} runs ${his} tongue across them to confirm ${his} fear. ${His} pride and joy are <span class="orange">gone.</span> ${He} lets out a sniffle and <span class="mediumorchid">tears begin to roll down ${his} cheeks.</span>`);
					body.devotion -= 10;
				} else {
					r.push(`${His} eyes lock on ${his} lips before ${he} turns ${his} head from the mirror and`);
					if (body.voice === 0) {
						r.push(`attempted`);
					}
					r.push(`sobs well up from ${him}. For someone who values ${his} lips like ${him}, for them <span class="orange">to be gone</span> is a truly <span class="mediumorchid">terrible fate.</span>`);
					body.devotion -= 20;
				}
			} else if (body.lips < soul.lips - 10) {
				r.push(`${His} eyes lock on ${his} lips and ${he} pauses for a moment,`);
				if (body.fetish === Fetish.MINDBROKEN) {
					r.push(`as if`);
				}
				r.push(`noticing that <span class="orange">they are smaller</span> now than they once were.`);
			} else {
				r.push(`${His} eyes lock on ${his} lips and ${he} pauses for a moment,`);
				if (body.fetish === Fetish.MINDBROKEN) {
					r.push(`having found nothing different about them.`);
				} else {
					r.push(`finding them familiar enough.`);
				}
			}
			if (body.piercing.lips.weight !== 0 && soul.piercing.lips.weight === 0) {
				r.push(`${He} touches the tip of ${his} tongue to ${his} new piercing.`);
			}
			if (body.teeth === "removable" && soul.teeth !== "removable") { /* no teeth */
				r.push(`A look of confusion crosses ${his} face, ${his} brow furrowing slightly. You see ${him} work ${his} jaw for moment before ${he} turns ${his} 头，吐出一副假牙。`);
				if (body.devotion < -20 && body.fetish !== Fetish.MINDBROKEN) {
					r.push(`${He} <span class="mediumorchid">glowers</span> 看着他们，心知他们很快就会回来 ${his} mouth shortly.`);
					body.devotion -= 2;
				}
			} else if (body.teeth !== "removable" && body.piercing.tongue.weight > 0 && soul.piercing.tongue.weight === 0) { /* (if tongue pierced+has teeth) */
				r.push(`You can vaguely hear ${him} rattling ${his} tongue piercing against ${his} teeth as ${he} takes in ${his} appearance.`);
			}
			if (
				(body.tastes !== 0 && soul.tastes === 0) ||
				(body.tastes === 0 && soul.tastes !== 0)
			) {
				r.push(`${He} can'感觉不到 ${his} 味蕾的变化，所以 ${he}'s likely to be`);
				if (body.tastes === 0) {
					r.push(`shocked by ${his} new disability`);
				} else if (soul.tastes === 0) {
					r.push(`pleasantly surprised at ${his} expanded senses`);
				}
				r.push(`come ${his} next mealtime.`);
			}
			if (
				(body.smells !== 0 && soul.smells === 0) ||
				(body.smells === 0 && soul.smells !== 0)
			) {
				r.push(`${He} won'直到${he}离开过度消毒的手术室后过了一阵，才意识到这一点，但${he}'s likely to`);
				if (body.smells === 0) {
					r.push(`find the loss of ${his} sense of smell very distressing`);
				} else if (soul.smells === 0) {
					r.push(`appreciate the restoration of ${his} sense of smell`);
				}
				r.push(`when ${he} does.`);
			}
			if (body.physicalAge < 40 && soul.physicalAge > 50 && body.fetish !== Fetish.MINDBROKEN) {
				if (body.devotion > 20) {
					r.push(`${He} notices the <span class="green">lack of wrinkles</span> on ${his} face and <span class="hotpink">smiles broadly.</span>`);
					body.devotion += 2;
				} else {
					r.push(`${He} notices the <span class="green">lack of wrinkles</span> on ${his} 脸，想到这对……意味着什么便不由得畏缩 ${his} future.`);
				}
			}
			if (
				(body.piercing.ear.weight !== 0 && soul.piercing.ear.weight === 0) ||
				(body.piercing.eyebrow.weight !== 0 && soul.piercing.eyebrow.weight === 0) ||
				(body.piercing.nose.weight !== 0 && soul.piercing.nose.weight === 0)
			) {
				r.push(`除此之外，几处新的穿孔在……上闪闪发亮 ${his} 脸上。`);
			}

			App.Events.addParagraph(el, r);
			r = [];
			r.push(`${His} eyes slip down to focus on ${his} 身体。`);

			/* (age)*/
			if (body.physicalAge >= soul.physicalAge + 5 || (body.physicalAge > 18 && soul.physicalAge < 16)) { /* (older)*/
				if (body.physicalAge > 18 && soul.physicalAge < 16) {
					r.push(`${He} starts at just how much <span class="red">older ${his}`);
					if (canSee(body)) {
						r.push(`face and body are.</span>`);
					} else {
						r.push(`body is.</span>`);
					}
					if (body.physicalAge > 100) {
						r.push(`${He}'彻底震惊地发现 ${he}'s knocking on death's door.`);
					} else if (body.physicalAge > 80) {
						r.push(`${He}'s thoroughly shocked to find ${he}'s ancient.`);
					} else if (body.physicalAge > 30) {
						r.push(`${He}'s shocked to find that ${he}'s practically a MILF.`);
					} else if (body.physicalAge >= 18) {
						r.push(`${He}'s shocked to find ${he}'s now a fresh adult.`);
					}
					if (body.fetish !== Fetish.MINDBROKEN) {
						r.push(`This is disturbing to ${him} on a fundamental level,`);
						if (body.devotion > 50) {
							r.push(`as that means ${he} 现在在……结束前与你相处的时间会更少 ${his}`);
							if (V.policies.retirement.physicalAgePolicy === 1) {
								r.push(`service and`);
							}
							r.push(`life. ${He} does ${his} 最好对此耸耸肩不以为意，转而想象一具淫荡的成熟身体能做哪些有趣的事。`);
						} else {
							r.push(`as that means ${he} will be <span class="mediumorchid">unable to spend as much time on this earth.</span>`);
							body.devotion -= (body.physicalAge - soul.physicalAge) * 2;
							if (V.policies.retirement.physicalAgePolicy === 1) {
								r.push(`On the other hand, it means ${he} 在你之前陪你的时间会变少 ${he} is retired.`);
							} else {
								r.push(`再加上这样一个事实： ${he} <span class="gold">may well die before ${he} becomes a freed slave.</span>`);
								body.trust -= (body.physicalAge - soul.physicalAge) * 2;
							}
						}
						if (
							(body.ovaries === 1 || body.mpreg === 1) &&
							body.pubertyXX === 1 &&
							soul.pubertyXX === 0 &&
							isFertile(body, true)
						) {
							r.push(`${He} 当繁衍的冲动掠过时，不安地扭动着身子 ${his} 心思。`);
						}
						if (body.balls > 0 && body.pubertyXY === 1 && soul.pubertyXY === 0) {
							r.push(`${He} 想到要在肥沃的子宫里射精，便因快感而颤抖。 ${He} 意识到这具身体已经历过青春期。`);
						}
					}
				} else if (body.fetish !== Fetish.MINDBROKEN) {
					r.push(`${He} starts as ${he}`);
					if (canSee(body)) {
						r.push(`sees`);
					} else {
						r.push(`discovers`);
					}
					r.push(`that ${he} is <span class="red">now older than ${he} once was.</span> This is disturbing to ${him} on a fundamental level,`);
					if (body.devotion > 50) {
						r.push(`as that means ${he} 现在在……结束前与你相处的时间会更少 ${his}`);
						if (V.policies.retirement.physicalAgePolicy === 1) {
							r.push(`service and`);
						}
						r.push(`life. ${He} does ${his} 最好对此耸耸肩不以为意，转而想象一具淫荡的成熟身体能做哪些有趣的事。`);
					} else {
						r.push(`as that means ${he} will be <span class="mediumorchid">unable to spend as much time on this earth.</span>`);
						body.devotion -= (body.physicalAge - soul.physicalAge) * 2;
						if (V.policies.retirement.physicalAgePolicy === 1) {
							r.push(`On the other hand, it means ${he} 在你之前陪你的时间会变少 ${he} is retired.`);
						} else {
							r.push(`再加上这样一个事实： ${he} <span class="gold">may well die before ${he} becomes a freed slave.</span>`);
							body.trust -= (body.physicalAge - soul.physicalAge) * 2;
						}
					}
				}
			} else if (body.physicalAge <= soul.physicalAge - 5 || (body.physicalAge < 18 && body.physicalAge < soul.physicalAge)) { /* (younger)*/
				r.push(`${He} starts at ${his} <span class="green">youthful new`);
				if (canSee(body)) {
					r.push(`face and`);
				}
				r.push(`身体。</span>`);
				if (soul.physicalAge >= 18) {
					if (body.physicalAge < 4) {
						r.push(`${He}'s thoroughly shocked to find ${he}'s a toddler again.`);
					} else if (body.physicalAge < 9) {
						r.push(`${He}'s surprised to find ${he}'s a little ${girl}.`);
					} else if (body.physicalAge < 13) {
						r.push(`${He}'s surprised to find that ${he}'s once more a preteen.`);
					} else if (body.physicalAge < 16) {
						r.push(`${He} 从未想过会再次成为青少年。`);
					} else if (body.physicalAge < 18) {
						r.push(`${He} 从未想过会再次成为年轻人。`);
					}
				}
				if (body.fetish !== Fetish.MINDBROKEN) {
					let puberty = 0;
					if (
						(
							(body.physicalAge < body.pubertyAgeXX &&
								(body.ovaries === 1 || body.mpreg === 1)
							) ||
							(body.physicalAge < body.pubertyAgeXY && body.balls > 0)
						) &&
						(soul.pubertyXX === 1 || soul.pubertyXY === 1)
					) {
						r.push(`${He} realizes that ${he} will have to <span class="coral">go through puberty again,</span> now that ${he} is ${body.physicalAge} once more. This is unnerving to ${him}.`);
						puberty = 1;
					}
					if (body.devotion > 20) {
						if (puberty === 1) {
							r.push(`然而, ${he} will do ${his} 最好享受随之而来的高潮，并`);
						} else {
							r.push(`This is a <span class="hotpink">wonderful gift to ${him},</span> as ${he} will now be able to`);
							body.devotion += Math.max(soul.physicalAge - body.physicalAge, 10);
						}
						if (V.policies.retirement.physicalAgePolicy === 1) {
							r.push(`在结束之前多陪陪你 ${his} service.`);
						} else {
							r.push(`service you better, as well as have all the other benefits of youthful age.`);
						}
					} else {
						if (puberty === 1) {
							r.push(`再次经历性发育的艰辛会令人沮丧，尤其是再加上这一点： ${he} must also`);
						} else {
							r.push(`This is both a <span class="hotpink">blessing</span> and a <span class="gold">curse,</span> as while ${he} 现在拥有更年轻、更健康的身体, ${he} must also`);
							body.devotion += Math.min(soul.physicalAge - body.physicalAge, 10);
							body.trust -= 5;
						}
						if (V.policies.retirement.physicalAgePolicy === 1) {
							r.push(`在结束之前多陪陪你 ${his} service.`);
						} else {
							r.push(`use all of ${his} youth for the benefit of ${his} master instead of ${himself}.`);
						}
					}
				}
			}

			/* weight*/
			if (body.weight >= soul.weight + 5 || body.weight <= soul.weight - 5) {
				r.push(`The very next thing ${he} finds is how much`);
				if (body.weight >= soul.weight + 5) {
					r.push(`<span class="red">heavier ${he} 是。</span>`);
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`随着 ${his} broken mind, ${he} 对这个新体重没有表现出任何真实反应。`);
					} else if (body.devotion > 50) {
						if (body.behavioralFlaw === "gluttonous") {
							r.push(`${He} is <span class="hotpink">perfectly fine</span> with this; 更大的身体意味着需要更多食物来填饱 ${his} 肚子，也让你有更多可以爱的地方。`);
							body.devotion += 1;
						} else if (body.behavioralFlaw === "anorexic") {
							r.push(`${He} wiggles and groans a little as ${his} body keeps going. ${He} knows if you wanted ${him} heavier, you could have just force-fed ${him} to this size, so ${he} keeps further opinions to ${himself}.`);
						} else if (body.behavioralQuirk === "insecure") {
							r.push(`${He} is <span class="hotpink">perfectly fine</span> with this; if you want ${him} to be softer, then <span class="mediumaquamarine">that is what ${he} wants too.</span>`);
							body.devotion += 1;
							body.trust += 1;
						} else if (body.behavioralQuirk === "fitness") {
							r.push(`${He} 更希望自己更健美，但没有手也没有腿, ${he} 在这件事上说不上话。`);
						} else {
							r.push(`${He} is happy that you have given ${him} more weight for you to play`);
							if (FutureSocieties.isActive('FSSlimnessEnthusiast')) {
								r.push(`with, but is somewhat confused that you would do so against the society you created.`);
							} else {
								r.push(`with.`);
							}
						}
					} else {
						if (body.behavioralFlaw === "gluttonous") {
							r.push(`${He} is <span class="hotpink">surprisingly fine</span> with this; 更大的身体意味着需要更多食物来填饱 ${his} belly, after all.`);
							if (body.weight > 30) {
								r.push(`不过 ${he} 本不希望自己这么胖。`);
							}
							body.devotion += 1;
						} else if (body.behavioralFlaw === "anorexic") {
							r.push(`${He} wiggles and <span class="mediumorchid">groans with disgust</span> as ${his} body keeps going. ${He} shudders at the thought of <span class="gold">what you'll do next.</span>`);
							body.devotion -= 3;
							body.trust -= 3;
						} else if (body.behavioralQuirk === "insecure") {
							r.push(`${He} is surprisingly fine with this; you know best, after all.`);
						} else if (body.behavioralQuirk === "fitness" && body.weight > 30) {
							r.push(`${He} is <span class="mediumorchid">irritated and frustrated</span> at this new weight. ${He} should be fit not fat!`);
							body.devotion -= 10;
						} else {
							r.push(`${He} is <span class="mediumorchid">irritated and frustrated</span> at this new`);
							body.devotion -= 5;
							if (FutureSocieties.isActive('FSSlimnessEnthusiast')) {
								r.push(`weight, <span class="mediumorchid">doubly so</span> because your society will view ${him} as less of a person now.`);
								body.devotion -= 5;
							} else if (FutureSocieties.isActive('FSHedonisticDecadence')) {
								r.push(`weight, however ${he} is at least <span class="hotpink">somewhat mollified</span> 深知社会将会对待 ${him} a 如今会多几分敬意。`);
								body.devotion += 3;
							} else {
								r.push(`weight.`);
							}
						}
					}
				} else {
					r.push(`<span class="green">lighter ${he} 是。</span>`);
					if (body.fetish === Fetish.MINDBROKEN) { /* mindbroken*/
						r.push(`${He} doesn't show much reaction to ${his} lost weight.`);
					} else if (body.devotion > 50) { /* devoted*/
						r.push(`${He} is pleased that you have given ${him} a more slender and svelte`);
						if (FutureSocieties.isActive('FSSlimnessEnthusiast')) {
							r.push(`body and is even happier that ${his} 身体更符合你所处的社会。`);
						} else {
							r.push(`身体。`);
						}
					} else { /* not devoted*/
						r.push(`${He} 对你竟会改造 ${his} 身体到这种地步感到有些恼火，明知这与塑造……毫无关系 ${him} happy`);
						if (FutureSocieties.isActive('FSSlimnessEnthusiast')) {
							r.push(`很高兴，但一想到社会如今会如何看待 ${him} in a better light.`);
						} else {
							r.push(`happy.`);
						}
					}
				}
			}

			/* muscle*/
			if (body.muscles >= soul.muscles + 5 || body.muscles <= soul.muscles - 5) {
				r.push(`The last major change to ${his} body structure worth ${his} attention is`);
				if (body.muscles >= soul.muscles + 5) {
					r.push(`that ${he} is <span class="lime">significantly more muscular</span> than ${he} once was.`);
					if (body.fetish !== Fetish.MINDBROKEN) {
						if (body.devotion > 50) {
							r.push(`${He} is happy with ${his} 新获得的力量，就感觉好了些，并期待将这份力量用于为你效力，尽管它可能十分有限。`);
						} else {
							r.push(`${He} 对你竟然会改变关于 ${him}`);
							if (body.genes === "XX" && !FutureSocieties.isActive('FSPhysicalIdealist')) {
								r.push(`and is <span class="mediumorchid">annoyed</span> that ${he} now looks less feminine.`);
								body.devotion -= 3;
							} else {
								r.push(`but <span class="mediumaquamarine">appreciates</span> 额外力量这件事感到恼火，但尽管如此，即使这份力量全都集中在躯干上，也还是接受了。`);
								body.trust += 5;
							}
						}
					}
				} else {
					r.push(`that ${he} is <span class="orange">significantly less muscular</span> than before.`);
					if (body.devotion > 50) {
						r.push(`${He} 很感激你愿意花时间让 ${him} more feminine.`);
					} else {
						r.push(`${He} is <span class="mediumorchid">annoyed</span> that you would alter something about ${him} 像这样，但考虑到这点，损失并不大 ${his} state.`);
						body.devotion -= 3;
					}
				}
			}

			/* (pregnancy/belly changes)*/
			let weightChange = 0;/* used to segue to weight after pregnancy/belly implants*/
			if (body.pregKnown === 1 && soul.preg > 0) {
				App.Events.addParagraph(el, r);
				r = [];
				r.push(`${He} 扭动着换了个更好的位置来看 ${his} stomach,`);
				if (body.bellyPreg < 100) {
					if (body.counter.birthsTotal === 0) {
						r.push(`but ${he}'s too inexperienced to recognize ${his} <span class="pink">early pregnancy.</span>`);
					} else if (body.counter.birthsTotal > 0) {
						r.push(`and since this is not ${his} first pregnancy, ${he} is able to recognize the <span class="pink">life within ${him}.</span>`);
					}
				} else if (body.bellyPreg >= 450000) {
					r.push(`and ${he} can immediately see that ${he} is <span class="pink">insanely pregnant;</span> ${his} 身体被婴儿撑得满满当当。`);
				} else if (body.bellyPreg >= 150000) {
					r.push(`and ${he} can quite clearly see that ${he} is <span class="pink">enormously pregnant,</span> so much so that ${his} 身体完全可能怀有九个足月大小的婴儿。`);
				} else if (body.bellyPreg >= 60000) {
					r.push(`and ${he} can see that ${he} is almost <span class="pink">unnaturally pregnant,</span> 肚子胀得足以轻松怀上四个足月的婴儿。`);
				} else if (body.bellyPreg >= 15000) {
					r.push(`and ${he} can clearly see that ${he} is <span class="pink">quite pregnant,</span> as ${he} 挺着能轻松怀上一个足月婴儿的肚子。`);
				} else if (body.bellyPreg >= 5000) {
					r.push(`and ${he} sees a <span class="pink">bump in ${his} 胃里。</span> A gentle kick clues ${him} in to the reason.`);
				} else if (body.bellyPreg >= 100) {
					r.push(`and ${he} see a <span class="pink">slight swell to ${his} 胃里。</span>`);
				}
				if (body.fetish !== Fetish.MINDBROKEN) {
					if (body.bellyPreg >= 100 || body.counter.birthsTotal > 0) {
						if (body.devotion > 50) {
							r.push(`尽管 ${he} 没能体验到被变成其中一员的过程, ${he} is delighted to be a mother${(body.counter.birthsTotal > 0) ? ` again` : ``}.`);
						} else {
							r.push(`${He} is filled with conflicting emotions, <span class="mediumorchid">hatred</span> for you for forcing`);
							if (body.pregType > 1) {
								r.push(`these lives`);
							} else {
								r.push(`this life`);
							}
							r.push(`onto ${him}, 以及对……的母爱本能 ${his} unborn child.`);
							body.devotion -= 3;
						}
					}
				} else if (body.fetish === "pregnancy") {
					if (body.bellyPreg >= 100 || body.counter.birthsTotal > 0) {
						if (body.devotion > 50) {
							r.push(`尽管 ${he} 没能体验到被变成其中一员的过程, ${he} is overjoyed to have`);
							if (body.counter.birthsTotal > 0) {
								r.push(`another`);
							} else {
								r.push(`a`);
							}
							r.push(`life growing inside ${him}.`);
						} else {
							r.push(`${He} is filled with conflicting emotions, hate for being forced into this, but also joy from getting to be pregnant. While you didn'不会为了${his}的消遣而这么做，${he}'肯定会加以利用。`);
						}
					}
				}
				weightChange = 1;
			} else if (body.bellyImplant > soul.bellyImplant && body.bellyImplant >= 100) { /* belly implant filled*/
				App.Events.addParagraph(el, r);
				r = [];
				r.push(`${He} 扭动着换到更好的位置以便观看 ${his} stomach, where ${he}`);
				if (body.bellyImplant >= 450000) {
					r.push(`sees nothing but a <span class="pink">massive middle.</span>`);
				} else if (body.bellyImplant >= 150000) {
					r.push(`sees <span class="pink">肚子里怀着许多孩子。</span>`);
				} else if (body.bellyImplant >= 60000) {
					r.push(`sees a <span class="pink">腹部可能怀有多胞胎，已临近分娩。</span>`);
				} else if (body.bellyImplant >= 15000) {
					r.push(`sees a <span class="pink">腹部胀大得足以怀有至少一个即将临盆的婴儿。</span>`);
				} else if (body.bellyImplant >= 5000) {
					r.push(`sees a <span class="pink">clear bump in ${his} 来自腹部植入物的胃部。</span>`);
				} else if (body.bellyImplant >= 100) {
					r.push(`sees a <span class="pink">slight swell to ${his} 胃里。</span>`);
				}
				if (body.devotion > 50) {
					r.push(`${He} likes how the bulge looks on ${him} 而且迫不及待地想带着它挡住去路时被操。`);
				} else {
					r.push(`它 <span class="mediumorchid">bothers ${him}</span> that you would add such a`);
					if (body.bellyImplant >= 10000) {
						r.push(`major`);
					} else {
						r.push(`minor`);
					}
					r.push(`inconvenience to ${his} 身体。`);
					body.devotion -= 1;
				}
				if (soul.pregKnown === 1) {
					if (body.fetish === "pregnancy") {
						if (body.devotion > 50) {
							r.push(`${He} <span class="mediumorchid">scowls with momentary wrath</span> before regaining ${his} composure. ${He} resents being separated from ${his} pregnancy${(canGetPregnant(body, true, true)) ? `, though that is easily remedied` : ``}.`);
							body.devotion -= 5;
						} else if (body.devotion > 20) {
							r.push(`${He} <span class="mediumorchid">scowls angrily</span> at this turn of events${(canGetPregnant(body)) ? `, 不过只要再怀上一个孩子就能轻易解决 ${him}` : ``}.`);
							body.devotion -= 10;
						} else {
							r.push(`${He} is filled with <span class="mediumorchid">hatred for you</span> for snatching ${his} pregnancy away from ${him}.`);
							body.devotion -= 15;
						}
					} else if (body.fetish !== Fetish.MINDBROKEN) {
						if (body.devotion > 50) {
							r.push(`而 ${he} will miss the chance of meeting ${his} future child, ${he} 将不再被它拖累，因为 ${he} gets used to ${his} 新的身体。`);
						} else if (body.devotion > 20) {
							r.push(`${He} 接受事情本来的样子。`);
						} else {
							r.push(`${He} is filled with <span class="mediumorchid">hatred for you</span> for snatching ${his} child away from ${him}. It didn't matter if ${he} wanted it or not; <span class="gold">it was ${hers} and you took it.</span>`);
							body.devotion -= 10;
							body.trust -= 10;
						}
					}
				}
				weightChange = 1;
			} else if (body.pregKnown === 0 && soul.pregKnown === 1) {
				App.Events.addParagraph(el, r);
				r = [];
				r.push(`${He} 扭动着换到更好的位置以便观看 ${his} stomach, where ${he} discovers ${he} is <span class="pink">no longer pregnant.</span>`);
				if (body.fetish === "pregnancy") {
					if (body.devotion > 50) {
						r.push(`${He} <span class="mediumorchid">scowls with momentary wrath</span> before regaining ${his} composure. ${He} resents being separated from ${his} pregnancy${(canGetPregnant(body, true, true)) ? `, though that is easily remedied` : ``}.`);
						body.devotion -= 5;
					} else if (body.devotion > 20) {
						r.push(`${He} <span class="mediumorchid">scowls angrily</span> at this turn of events${(canGetPregnant(body, true, true)) ? `, 虽然这可以通过让另一个孩子进入 ${him} 轻松解决` : ``}.`);
						body.devotion -= 10;
					} else {
						r.push(`${He} is filled with <span class="mediumorchid">hatred for you</span> for snatching ${his} pregnancy away from ${him}.`);
						body.devotion -= 15;
					}
				} else if (body.fetish !== Fetish.MINDBROKEN) {
					if (body.devotion > 50) {
						r.push(`而 ${he} will miss the chance of meeting ${his} future child, ${he} 将不再被它拖累，因为 ${he} gets used to ${his} 新的身体。`);
					} else if (body.devotion > 20) {
						r.push(`${He} 接受事情本来的样子。`);
					} else {
						r.push(`${He} is filled with <span class="mediumorchid">hatred for you</span> for snatching ${his} child away from ${him}. It didn't matter if ${he} wanted it or not; <span class="gold">it was ${hers} and you took it.</span>`);
						body.devotion -= 10;
						body.trust -= 10;
					}
				}
				weightChange = 1;
			} else if (body.bellyImplant < soul.bellyImplant) { /* belly implant reduced*/
				App.Events.addParagraph(el, r);
				r = [];
				r.push(`${He} 扭动着换到更好的位置以便观看 ${his} stomach, where ${he}`);
				if (body.bellyImplant >= 450000) {
					r.push(`sees nothing but a <span class="pink">massive middle.</span>`);
				} else if (body.bellyImplant >= 150000) {
					r.push(`sees <span class="pink">肚子里怀着许多孩子。</span>`);
				} else if (body.bellyImplant >= 60000) {
					r.push(`sees a <span class="pink">腹部可能怀有多胞胎，已临近分娩。</span>`);
				} else if (body.bellyImplant >= 15000) {
					r.push(`sees a <span class="pink">腹部胀大得足以怀有至少一个即将临盆的婴儿。</span>`);
				} else if (body.bellyImplant >= 5000) {
					r.push(`sees a <span class="pink">clear bump in ${his} 来自腹部植入物的胃部。</span>`);
				} else if (body.bellyImplant >= 100) {
					r.push(`sees a <span class="pink">slight swell to ${his} 胃里。</span>`);
				} else {
					r.push(`discovers ${his} belly is <span class="pink">no longer bulging.</span>`);
				}
				if (body.devotion > 20) {
					r.push(`${He} 欣慰于中间部分变小后一切会轻松许多。`);
				} else {
					r.push(`${He} 不禁为减掉赘肉而欣慰，但 ${he} still <span class="gold">worries</span> over your control of ${his} 身体。`);
					body.trust -= 1;
				}
				weightChange = 1;
			}

			/* stomach*/
			if (weightChange !== 1) {
				App.Events.addParagraph(el, r);
				r = [];
				r.push(`${He} 扭动着换了个更好的位置来看 ${his} middle, and begins to shift`);
			} else {
				r.push(`${He} continues to shift`);
			}
			if (body.weight >= soul.weight + 30) { /* (fatter)*/
				r.push(`${his} stomach until ${he} feels just how <span class="red">much more weight</span> ${he} is carrying.`);
				if (body.fetish !== Fetish.MINDBROKEN) {
					if (body.devotion > 20) {
						r.push(`${He} finds ${his} new curves intriguing.`);
					} else {
						r.push(`${His} face contorts with <span class="mediumorchid">disgust</span> at ${his} newfound bulk.`);
						body.devotion -= 5;
					}
				}
				if (body.bellySag > soul.bellySag && body.belly < 100) {
					r.push(`${He} also notices <span class="red">how much it sags.</span>`);
					if (body.fetish !== Fetish.MINDBROKEN) {
						if (body.devotion > 20) {
							r.push(`This isn't pleasant, but ${he} bears it for you.`);
						} else {
							r.push(`This does nothing for ${his} self-image, only <span class="mediumorchid">disgusts and annoys</span> ${him}.`);
							body.devotion -= 2;
						}
					}
				} else if (body.bellySag < soul.bellySag && body.belly < 100) {
					r.push(`${He} also notices it is <span class="green">tighter despite being softer.</span>`);
					if (body.fetish !== Fetish.MINDBROKEN) {
						if (body.devotion > 20) {
							r.push(`This is great for ${his} self-image and ${he} happily strokes ${his} new firm belly.`);
						} else {
							r.push(`无论这一转变还会带来什么，这都是份礼物 ${he} will appreciate and ${he} <span class="hotpink">smiles, just a bit.</span>`);
							body.devotion += 1;
						}
					}
				}
			} else if (body.weight <= soul.weight - 30) { /* (thinner)*/
				r.push(`${his} stomach and ${he} finds ${his} body <span class="green">thinner.</span>`);
				if (body.fetish !== Fetish.MINDBROKEN) {
					if (body.devotion > 20) {
						r.push(`${He} finds ${his} new curves intriguing.`);
					} else {
						r.push(`While free weight loss is <span class="hotpink">appreciated,</span> ${he} wishes ${he} had some say in the matter.`);
						body.devotion += 1;
					}
				}
				if (body.bellySag > soul.bellySag && body.belly < 100) {
					r.push(`${He} also notices how it <span class="red">has a sag to it.</span>`);
					if (body.fetish !== Fetish.MINDBROKEN) {
						if (body.devotion > 20) {
							r.push(`This isn't pleasant, but ${he} bears it for you.`);
						} else {
							r.push(`This does nothing for ${his} self-image, only <span class="mediumorchid">disgusts and annoys</span> ${him}.`);
							body.devotion -= 2;
						}
					}
				} else if (body.bellySag < soul.bellySag && body.belly < 100) {
					r.push(`${He} also notices it is <span class="green">tighter despite being softer.</span>`);
					if (body.fetish !== Fetish.MINDBROKEN) {
						if (body.devotion > 20) {
							r.push(`This is great for ${his} self-image and ${he} happily strokes ${his} new perkier belly.`);
						} else {
							r.push(`无论这一转变还会带来什么，这都是份礼物 ${he} will appreciate and ${he} <span class="hotpink">smiles, just a bit.</span>`);
							body.devotion += 1;
						}
					}
				}
			} else if (body.bellySag > soul.bellySag && body.belly < 100) { /* (belly sag)*/
				r.push(`${his} stomach and ${he} notices a <span class="red">sag in ${his} 腹部。</span>`);
				if (body.fetish !== Fetish.MINDBROKEN) {
					if (body.devotion > 20) {
						r.push(`This isn't pleasant, but ${he} bears it for you.`);
					} else {
						r.push(`This does nothing for ${his} self-image, only <span class="mediumorchid">disgusts and annoys</span> ${him}.`);
						body.devotion -= 2;
					}
				}
			} else if (body.bellySag < soul.bellySag && body.belly < 100) { /* (subtracted)*/
				r.push(`${his} stomach and notices the <span class="green">sag in ${his} belly has lessened.</span>`);
				if (body.fetish !== Fetish.MINDBROKEN) {
					if (body.devotion > 20) {
						r.push(`This is great for ${his} self-image and ${he} happily strokes ${his} new tight belly.`);
					} else {
						r.push(`无论这一转变还会带来什么，这都是份礼物 ${he} will appreciate and ${he} <span class="hotpink">smiles, just a bit.</span>`);
						body.devotion += 1;
					}
				}
			} else if (body.weight < 10 && body.muscles > 5 && body.belly < 100) {
				r.push(`${his} <span class="lime">muscled stomach.</span>`);
				if (body.fetish !== Fetish.MINDBROKEN) {
					if (body.devotion > 20) {
						r.push(`${He} finds ${his} new strength intriguing.`);
					} else {
						r.push(`${He} finds ${his} new strength <span class="mediumaquamarine">empowering.</span>`);
						body.trust += 2;
					}
				}
			} else {
				r.push(`stomach, though ${he} finds little out of the ordinary${(weightChange === 1) ? `; other than the obvious, of course` : ``}.`);
			}
			if (body.piercing.navel.weight !== 0 && soul.piercing.navel.weight === 0) {
				r.push(`${He} now has a piercing in ${his} navel; ${he} rolls ${his} tummy${(body.belly >= 15000) ? `, a feat in and of itself` : ``}, fascinated by ${his} new hardware grazing ${his} stomach to the motion.`);
			}

			/* waist */
			if (body.belly < 30000 || body.weight <= 95) {
				if (body.waist > soul.waist + 40) {
					r.push(`随着 ${he} explores ${his} middle, ${he} also takes note of ${his} <span class="orange">wider waist.</span>`);
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`这种变化对以下方面的影响 ${his} appearance go right over ${his} 头部。`);
					} else if (body.devotion > 20) {
						r.push(`This change disappoints ${him}. ${He} wishes ${he} 本可以为你变得更女性化一些。`);
					} else {
						r.push(`This change <span class="mediumorchid">disgusts ${him};</span> it will only leave ${him} 与更具女性气质的奴隶相比，受到的待遇更差。`);
						body.devotion -= 1;
					}
				} else if (body.waist < soul.waist - 40) {
					r.push(`随着 ${he} explores ${his} middle, ${he} also takes note of ${his} <span class="lime">narrower waist.</span>`);
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`这种变化对以下方面的影响 ${his} appearance go right over ${his} 头部。`);
					} else if (body.devotion > 20) {
						r.push(`This change pleases ${him}; ${he} 迫不及待想感受到你的双手环绕 ${him}.`);
					} else {
						r.push(`你竟然会对 ${him} <span class="mediumorchid">disgusts ${him},</span> though ${he} <span class="mediumaquamarine">takes solace</span> in the fact that ${he} 因为更有吸引力，可能会得到更好的待遇。`);
						body.devotion -= 1;
						body.trust += 1;
					}
				}
			}

			/* (butt)*/
			App.Events.addParagraph(el, r);
			r = [];
			r.push(`${He} cranes ${his} neck back to review ${his} rear, finding how`);
			if (body.butt > soul.butt) { /* (bigger)*/
				r.push(`much <span class="lime">bigger ${his} butt is now.</span> 随着 ${he} bounces ${his} 臀瓣，很明显它变大了`);
				if (body.butt >= soul.butt + 5) { /* (+to max size description or above)*/
					r.push(`an incredible amount.`);
				} else if (body.butt > soul.butt + 1) { /* (+more sizes)*/
					r.push(`a lot.`);
				} else { /* (+1 size)*/
					r.push(`a fair bit.`);
				}
				if (body.fetish !== Fetish.MINDBROKEN) {
					if (body.devotion > 20) {
						r.push(`This is a pleasing development as ${he} 期待着与你一起检验这个新的臀部。`);
					} else {
						r.push(`而 ${he}'并不太难过，但这仍感觉像是对……的侵犯 ${him}, somehow. Still, there are worse things that could happen than waking up with a bigger rear.`);
					}
				}
				if (body.butt >= soul.butt + 5 && body.butt > 12) {
					r.push(`${He} is overwhelmed by how large ${his} new bottom is. ${He} doubts ${he} can even lay flat on ${his} back any longer.`);
				}
			} else if (body.butt < soul.butt) { /* (smaller)*/
				r.push(`much <span class="orange">smaller ${his} butt is now.</span> 随着 ${he} bounces ${his} 臀瓣，很明显它缩小了`);
				if (body.butt <= soul.butt - 5) { /* (+to max size description or above)*/
					r.push(`an incredible amount.`);
				} else if (body.butt > soul.butt - 1) { /* (+more sizes)*/
					r.push(`a lot.`);
				} else { /* (-1 size)*/
					r.push(`a fair bit.`);
				}
				if (body.fetish !== Fetish.MINDBROKEN) {
					if (body.devotion > 20) {
						r.push(`${He} 感到难过，因为现在可 ${him} 供你玩弄的少了，但想起你为 ${him} 选择了这具身体，并希望你能继续利用 ${his} 后面。`);
					} else {
						r.push(`This is just <span class="mediumorchid">depressing</span> to ${him}. 好看的臀部是……两处之一 ${his} body that almost every woman (or "woman") is defined by, and now ${he} 感觉自己又少了几分做人的尊严。`);
						body.devotion -= 1;
					}
				}
			} else {
				r.push(`little ${his} butt has changed in size.`);
			}
			if (body.buttImplant > 0 && soul.buttImplant === 0) { /* (+butt implants)*/
				r.push(`${He} also notes that <span class="coral">there are implants in ${him},</span> as ${his} 移动时，驴的形状并没有真正改变。`);
				if (body.fetish !== Fetish.MINDBROKEN) {
					if (body.devotion > 20) {
						r.push(`It pleases ${him} 你竟会在如此微不足道的地方投资于 ${his} 身体。`);
					} else {
						r.push(`It feels like you have modified ${him} 以如此细微的方式为你自己谋利，而且 ${he} doesn't kid ${himself} in thinking otherwise.`);
					}
				}
			} else if (body.buttImplant === 0 && soul.buttImplant > 0) { /* (-butt implants)*/
				r.push(`${He} also notes that ${he} <span class="coral">no longer has ass implants,</span> as ${his} 实验揭示出更为自然的弹跳感， ${his} buttocks.`);
				if (body.fetish !== Fetish.MINDBROKEN) {
					if (body.devotion > 20) {
						r.push(`${He} is happy that you think ${his} 身体不需要任何人工改造就足以令人愉悦。`);
					} else {
						r.push(`${He} views this as one more thing ${he} <span class="mediumorchid">didn't have a choice in.</span>`);
						body.devotion -= 1;
					}
				}
			}
			if (body.fetish !== Fetish.MINDBROKEN) {
				if (body.hips !== soul.hips) {
					r.push(`随着 ${he} prepares to look at ${his} crotch, it occurs to ${him} that ${his} hips are`);
					if (body.hips > soul.hips) {
						r.push(`<span class="lime">`);
						if (body.hips > soul.hips + 3) {
							r.push(`considerably`);
						} else if (body.hips < soul.hips - 1) {
							r.push(`much`);
						}
						r.push(`wider.</span>`);
						if (body.fetish === "pregnancy" && body.counter.birthsTotal > 0) {
							r.push(`${He} seems <span class="hotpink">overjoyed</span> at their new size; It means ${he}'生孩子会比以往任何时候都更擅长。 ${He} continues around back to learn how`);
						} else if (body.devotion > 20) {
							r.push(`${He} 为了逗你开心让它们轻轻晃动一下，然后继续绕到后面去了解如何`);
						} else {
							r.push(`${He} 对新添的部分接受得还算不错，因为它很可能会提高 ${his} worth in society and thus not the worst thing ever. How you intend to make use of ${his} hips <span class="gold">worries ${him},</span> however. ${He} continues around back to learn how`);
							body.trust -= 1;
						}
					} else {
						r.push(`<span class="orange">`);
						if (body.hips < soul.hips - 3) {
							r.push(`considerably`);
						} else if (body.hips < soul.hips - 1) {
							r.push(`much`);
						}
						r.push(`narrower.</span>`);
						if (body.fetish === "pregnancy" && body.counter.birthsTotal > 0) {
							r.push(`${He} 似乎对自己的新尺寸有些在意，可能是担心未来的怀孕和分娩。`);
						} else if (body.devotion > 50) {
							r.push(`${He} 为取悦你而轻轻扭动了一下。`);
						} else if (body.devotion >= -20) {
							r.push(`${He} accepts your judgment that ${his} new hips suit ${him} better.`);
							if (body.pregKnown && body.counter.birthsTotal > 0) {
								r.push(`${He} <span class="gold">worries</span> about what this means for ${his} coming birth.`);
								body.trust -= 3;
							}
						} else {
							r.push(`${He} seems upset, <span class="mediumorchid">both from ${his} 失去女性气质以及你权力的过度扩张,</span> that you would alter ${his} body is such a way.`);
							if (body.pregKnown && body.counter.birthsTotal > 0) {
								r.push(`一个 <span class="gold">terrifying realization</span> dawns on ${him}; ${his} 即将到来的分娩会比……困难得多 ${his} last.`);
								body.trust -= 5;
							}
							body.devotion -= 3;
						}
					}
				}
				if (body.piercing.anus.weight !== 0 && soul.piercing.anus.weight === 0) {
					r.push(`随着 ${he} moved, ${he} felt something odd in ${his} 臀部。 ${He} can only speculate that ${he} 下面多了一个新东西。`);
				}
			}

			App.Events.addParagraph(el, r);
			r = [];
			let seeCrotch = 1;
			if (body.weight > 97 || body.belly >= 60000 || body.boobs >= 20000) { /* crotch blockers */
				r.push(`${He} tries to get a good view of ${his} crotch, but finds it impossible with ${his}`);
				if (body.belly >= 60000) {
					r.push(`${bellyAdjective(body)} belly in the way.`);
				} else if (body.weight > 97) {
					r.push(`hanging gut obstructing things.`);
				} else {
					r.push(`巨大的胸部占据了太多空间。`);
				}
				if (body.fetish !== Fetish.MINDBROKEN) {
					r.push(`${He} shifts ${his} weight so that ${he} falls onto ${his} back`);
					if (body.piercing.corset.weight !== 0 && soul.piercing.corset.weight === 0) {
						r.push(`and recoils as ${he} 落在某个陌生而坚硬的东西上。 ${His} 脑中飞速猜测那会是什么，随后才意识到 ${he} now has a corset piercing up ${his} back. Once ${he} gets used to the feeling, ${he} leans to ${his} 侧过身，终于看清周围 ${his} 身体。`);
					} else {
						r.push(`and leans to ${his} side to finally see what's under ${his} 身体。`);
					}
					if (body.weight > 160 || (body.boobs >= 20000 && ["saggy", "wide-set"].includes(body.boobShape)) || body.boobs >= 40000 || body.hips === 3) { /* still can't see */
						r.push(`Unfortunately for ${him},`);
						if (body.boobs >= 40000) {
							r.push(`${his} 乳房硕大无比，垂挂在 ${his} 两侧并阻挡任何视线 ${he} may have been able to use.`);
						} else if (body.boobs >= 20000 && ["saggy", "wide-set"].includes(body.boobShape)) {
							r.push(`${his} tits are resting heavily to ${his} 两侧并阻挡任何视线 ${he} may have been able to use.`);
						} else if (body.weight > 160) {
							r.push(`${he} is so fat ${his} gut rests past ${his} 两侧并阻挡任何视线 ${he} may have been able to use.`);
						} else {
							r.push(`${his} 臀部宽得离谱，根本没办法 ${him} to see around them.`);
						}
						seeCrotch = 0;
					}
				} else {
					r.push(`${His} 简单的头脑想不出什么好办法来看到 ${his} junk like this, so what ${he} 迟早会让……大吃一惊 ${him}.`);
					seeCrotch = 0;
				}
			} else {
				r.push(`随着 ${his} eyes center on ${his} crotch,`);
			}

			if (seeCrotch === 1) {
				/* (changed genitals)*/
				if (soul.vagina > -1) { /* (had a vagina)*/
					if (body.dick > 0 && soul.dick > 0) { /* (had a penis)*/
						r.push(`${he} is relieved to find<span class="coral">`);
						if (body.balls > 0 && body.scrotum > 0 && soul.balls > 0 && soul.scrotum > 0) {
							r.push(`a cock, balls and pussy.`);
						} else if (body.balls === 0 && soul.balls > 0 && soul.scrotum > 0) {
							r.push(`both a cock and pussy, though ${he} is a little miffed that ${he} now lacks testicles.`);
						} else if (body.balls > 0 && body.scrotum > 0 && soul.balls === 0) {
							r.push(`both a cock, pussy and, more surprisingly, balls.`);
						} else {
							r.push(`both a cock and pussy.`);
						}
						r.push(`</span>`);
					} else if (body.dick > 0 && soul.dick === 0) { /* (+penis)*/
						r.push(`${he} is startled to find ${he} <span class="coral">has a penis</span> 现在。`);
						if (body.vagina > -1) { /* (kept vagina)*/
							r.push(`${He} is confused for a moment until ${he} lifts ${his} new penis to <span class="coral">`);
							if (canSee(body)) {
								r.push(`see`);
							} else {
								r.push(`discover`);
							}
							r.push(`a pussy under it.</span>`);
						} else { /* (did not keep vagina, +penis or not)*/
							r.push(`${He} understands that ${he} <span class="coral">no longer has a vagina.</span>`);
						}
					} else if (body.dick === 0 && soul.dick > 0) { /* (had a penis)*/
						r.push(`${he} is shocked to`);
						if (canSee(body)) {
							r.push(`see`);
						} else {
							r.push(`discover`);
						}
						r.push(`that ${he} <span class="coral">no longer has a`);
						if (body.balls > 0 && body.scrotum > 0) {
							r.push(`阴茎，主要是因为${he}还有睾丸。`);
						} else if (body.vagina > -1) {
							r.push(`penis, though ${he} 很高兴自己还保有小穴。`);
						} else {
							r.push(`阴茎，或任何别的东西，就此而言，在 ${his} crotch.`);
						}
						r.push(`</span>`);
					} else if (body.vagina > -1) {
						r.push(`${he} 很高兴找到了一个熟悉的洞。`);
					} else {
						r.push(`${he} is startled to find ${he} <span class="coral">no longer has genitals.</span>`);
					}
				} else if (soul.dick > 0) { /* (had a penis)*/
					if (body.dick > 0) {
						r.push(`${he} is relieved to find ${he} <span class="coral">still has ${his}`);
						if (body.balls > 0 && body.scrotum > 0 && soul.balls > 0 && soul.scrotum > 0) {
							r.push(`penis and testicles.`);
						} else if (body.balls === 0 && soul.balls > 0 && soul.scrotum > 0) {
							r.push(`阴茎，但有点惊慌地发现 ${he} now lacks testicles.`);
						} else if (body.balls > 0 && body.scrotum > 0 && soul.balls === 0) {
							r.push(`penis, but is more interested in the dangling pair of objects beneath it.`);
						} else {
							r.push(`penis.`);
						}
						r.push(`</span>`);
						if (body.vagina > -1 && body.balls < 6 && body.dick < 10) {
							r.push(`A new sensation causes ${him} to gaze lower. Much to ${his} surprise, ${he} <span class="coral">now also has a pussy.</span>`);
						}
					} else {
						r.push(`${he} is shocked to find that ${he} <span class="coral">no longer has a`);
						if (body.balls > 0 && body.scrotum > 0 && soul.balls > 0 && soul.scrotum > 0) {
							r.push(`penis, but still has balls.`);
						} else if (body.vagina > -1) {
							r.push(`penis, but a pussy.`);
						} else {
							r.push(`penis, or anything, for genitals.`);
						}
						r.push(`</span>`);
					}
				} else {
					r.push(`${he} is surprised to find`);
					if (body.dick > 0 && body.vagina > -1 && body.balls > 0 && body.scrotum > 0) {
						r.push(`${his} crotch is fully loaded.`);
					} else if (body.dick > 0 && body.vagina > -1) {
						r.push(`${he} has both a dick and pussy.`);
					} else if (body.dick > 0) {
						r.push(`${he} now has a cock`);
						if (body.balls > 0 && body.scrotum > 0) {
							r.push(`and balls`);
						}
						r.push(`to entertain with.`);
					} else if (body.vagina > -1) {
						r.push(`${he} 现在有了一个可以抽插的逼。`);
					} else {
						r.push(`${he} is still a null. ${He} expected something more.`);
					}
				}

				let cockChanged = 0;
				/* (penis changes)*/
				if (body.dick !== soul.dick && body.dick !== 0 && soul.dick !== 0) {
					r.push(`${His} penis is`);
					if (body.dick > soul.dick + 4) {
						r.push(`<span class="lime">way bigger</span>`);
					} else if (body.dick > soul.dick) {
						r.push(`<span class="lime">a good deal larger</span>`);
					} else {
						r.push(`<span class="orange">smaller</span>`);
					}
					r.push(`than it was, and ${he} is`);
					if (body.fetish === Fetish.MINDBROKEN) {
						r.push(`对这一变化不以为意; it isn't even clear if ${he} notices anything different about ${his} 肉棒。`);
					} else if (body.devotion > 20) {
						if (body.dick > soul.dick + 4) {
							r.push(`<span class="hotpink">incredibly excited</span> 关于这个变化。 ${He} 对着其重量又笑又呻吟 ${his} shaft, and as ${he} 摇晃着它，越来越明显的是 ${he} 已经很难不直接对着空气耸动了。 ${He} regains control over ${himself}, though just barely.`);
							body.devotion += 3;
						} else if (body.dick > soul.dick) {
							r.push(`pleased with this development. ${He} takes the time to rub ${his} 床单上新显露的长度。`);
						} else {
							r.push(`接受了这一点。${He}花了一会儿时间摆弄${his}现在变短的阴茎。`);
						}
					} else {
						if (body.dick > soul.dick + 4) {
							r.push(`<span class="mediumaquamarine">incredibly aggravated</span> about this change. This is just one more thing ${he} has to deal with now. How dare you give ${him} 如此巨大、搏动、敏感的肉块`);
							if (hasBothLegs(body)) {
								r.push(`between ${his} legs!`);
							} else {
								r.push(`on ${his} crotch!`);
							}
							r.push(`${His} 怒视失去锋芒，当你注意到 ${him} subconsciously thrusting ${his} 荒唐地胀大的器官贴着床单。 ${He} stops after ${he} realizes what ${he} 正在做的事，紧张地完全静止以免从……喷出一股 ${his} massive prick.`);
							body.trust += 3;
						} else if (body.dick > soul.dick) {
							r.push(`对这一变化感到恼火。${He}皱着眉，看着${he}试探${his}新长出的部分，只挺动了一次就`);
							if (canSee(body)) {
								r.push(`noticing your amused grin`);
							} else {
								r.push(`sensing your gaze`);
							}
							r.push(`and stopping.`);
						} else {
							r.push(`<span class="mediumorchid">infuriated by it.</span> ${He} jostles ${his} smaller dick, only stopping when ${he} starts to become flushed.`);
							body.devotion -= 5;
						}
					}
					cockChanged = 1;
				}
				if (body.piercing.dick.weight !== 0 && soul.piercing.dick.weight === 0) {
					r.push(`不可能没注意到那里的穿刺饰物 ${his} dick as well.`);
					cockChanged = 1;
				}

				/* (ball changes)*/
				if (body.balls !== soul.balls && body.scrotum !== 0 && soul.scrotum !== 0) {
					r.push(`然后 ${he} takes a moment to jostle ${his} balls, it seems they are`);
					if (body.balls > soul.balls + 4) {
						r.push(`<span class="lime">much larger</span> now. This`);
						if (body.fetish === Fetish.MINDBROKEN) {
							r.push(`does not seem to register in ${his} 心思。`);
						} else if (body.devotion > 20) {
							r.push(`amazing addition to ${his} body is <span class="hotpink">surely welcome.</span> ${He} moans as ${he} rubs against ${his} 新换的睾丸，随着其重量晃动而呻吟。 ${His} face is flushed by the time ${he}'s done "examining" 她们。`);
							body.devotion += 5;
						} else {
							r.push(`addition to ${his} body is <span class="mediumaquamarine">annoying,</span> clearly. The frustrated irritation on ${his} 面容与……的行为形成鲜明对比 ${his} hips, which are busy causing`);
							if (body.dick) {
								r.push(`${his} 阴茎充血膨胀。`);
							} else {
								r.push(`precum to start flowing freely.`);
							}
							r.push(`Catching ${himself}, ${he} 做了几次舒缓的呼吸来平复 ${his} body down.`);
							body.trust += 5;
						}
					} else if (body.balls > soul.balls) {
						r.push(`<span class="lime">larger</span> now. This`);
						if (body.fetish === Fetish.MINDBROKEN) {
							r.push(`变化对……来说几乎没什么意义 ${him}.`);
						} else if (body.devotion > 20) {
							r.push(`这一变化让${him}欣喜不已，${he}花了充足的时间摆弄${his}更大的睾丸。`);
						} else {
							r.push(`change is just one more <span class="hotpink">bother</span> for ${him}. ${His} brow furrows as ${he} 花了一会儿抚摸它们，随后停下，因为`);
							if (body.dick) {
								r.push(`${his} cock starts to stiffen.`);
							} else {
								r.push(`当一滴前列腺液开始从 ${his} urethra.`);
							}
							body.devotion += 3;
						}
					} else {
						r.push(`<span class="orange">smaller</span> now, and this`);
						if (body.fetish === Fetish.MINDBROKEN) {
							r.push(`goes largely unnoticed.`);
						} else if (body.devotion > 20) {
							r.push(`change, while not necessarily fun, is appreciated by your devoted slave nonetheless.`);
						} else {
							r.push(`change causes ${him} consternation and humiliation.`);
						}
					}
					cockChanged = 1;
				}

				if (cockChanged === 1 && body.fetish !== Fetish.MINDBROKEN) {
					if (body.devotion > 20) {
						r.push(`${He} is thrilled at your modifications to ${his} 生殖器，并兴奋地想与你一起探索这些变化。`);
					} else {
						r.push(`${He} is <span class="mediumorchid">enraged</span> and <span class="gold">frightened</span> to see such changes to ${his} 生殖器，因为它们曾是……的基本组成部分 ${his} identity.`);
						body.devotion -= 10;
						body.trust -= 10;
					}
				}

				/* (vagina)*/

				if (body.vagina !== -1) {
					let seeVagina = 1;
					if (body.dick > 0) {
						r.push(`然后 ${he} leans to ${his} side to shift ${his} dick`);
						if (body.scrotum > 0) {
							r.push(`and balls`);
						}
						r.push(`特意更仔细地检查${his}的阴道。`);
						if (body.balls >= 6 || body.dick >= 10) {
							r.push(`There's only one problem: ${His} 男性特征如此巨大，它始终挡在路上; there is no angle ${he} can manage to see ${his} vagina from.`);
							seeVagina = 0;
						}
					} else if (body.scrotum > 0) {
						r.push(`然后 ${he} leans to ${his} side to shift ${his} 把睾丸拨到一边以便检查 ${his} vagina more closely.`);
						if (body.balls >= 6) {
							r.push(`There's only one problem: ${His} 睾丸太大，始终挡在那里; there is no angle ${he} can manage to see ${his} vagina from.`);
							seeVagina = 0;
						}
					} else {
						r.push(`Next ${he} gives ${his} vagina a closer inspection.`);
					}
					if (seeVagina === 1) {
						if (body.vagina === 0) { /* (+virginity)*/
							r.push(`${He} 说不太准，但看起来可能是 <span class="lime">unbroken.</span>`);
							if (body.vagina > 0) {
								if (body.fetish === Fetish.MINDBROKEN) {
									r.push(`而这可能对……来说有些意义 ${him}, if ${his} mind was not lost.`);
								} else if (body.devotion > 20) {
									r.push(`${He} 很高兴能再次成为处女，以便 ${he} can lose it to you.`);
								} else {
									r.push(`${He} is <span class="hotpink">happy</span> to be a virgin again, but <span class="gold">worries</span> 关于它会持续多久。`);
									body.devotion += 3;
									body.trust -= 3;
								}
							}
						} else if (soul.vagina !== -1 && body.vagina < soul.vagina) { /* (+tightness)*/
							r.push(`${He} 说不太准，但看起来可能是 <span class="lime">tighter</span> 现在。`);
							if (body.fetish === Fetish.MINDBROKEN) {
								r.push(`而这可能对 ${him}, if ${his} brain worked correctly.`);
							} else if (body.devotion > 20) {
								r.push(`性爱会比以前更愉悦，而且 ${he} looks forward to breaking in ${his} new pussy with you.`);
							} else {
								r.push(`${He} groans in <span class="mediumorchid">frustration.</span> ${He} 很清楚小穴被强行开苞的不快，也不期待再次经历。`);
								body.devotion -= 2;
							}
						} else if (soul.vagina !== -1 && body.vagina > soul.vagina) { /* (-tightness)*/
							r.push(`${He} 说不太准，但看起来可能是 <span class="orange">looser</span> 现在。`);
							if (body.fetish === Fetish.MINDBROKEN) {
								r.push(`And this might be important to ${him}, if ${his} head was in working order.`);
							} else if (body.devotion > 20) {
								r.push(`${He} giggles a bit as ${he} tests out how many fingers ${he} can fit inside ${his} new loose hole, though ${he} wishes ${he} were still tight for you.`);
							} else {
								r.push(`${He} <span class="mediumorchid">frowns</span> as ${he} feels out how much looser ${he} 现在是这样。 ${He} supposes it saves ${him} 因为被操松了，但还需要多少根手指，这很屈辱 ${he} can fit inside ${himself} without even having to part ${his} 嘴唇上。`); /* This is not how vaginas work goddammit. - is that better? */
								body.devotion -= 1;
							}
						} else if (body.vagina === soul.vagina) {
							r.push(`这看起来像是${his}原本的阴道。`);
						} else {
							r.push(`稍微活动了一下之后，${he}对${his}的新器官感到满意。`);
						}
						if (body.piercing.genitals.weight > 0 && soul.piercing.genitals.weight === 0 && body.dick === 0) {
							r.push(`${He} also noticed a glimmer ${his} clit.`);
						}
						if (body.piercing.vagina.weight !== 0 && soul.piercing.vagina.weight === 0) {
							r.push(`${He} also now has piercings in ${his} vagina, a ring around ${his} 阴唇，形成一圈闪烁的光晕，那 ${he} 忍不住赞叹。`);
						}
					}
				}
			}

			/* tattoos */
			if (body.fetish !== Fetish.MINDBROKEN) {
				const tatLocations = [
					"boobsTat",
					"buttTat",
					"lipsTat",
					"vaginaTat",
					"anusTat",
					"dickTat",
					"shouldersTat",
					"armsTat",
					"legsTat",
					"backTat",
					"stampTat",
					"bellyTat"
				];
				if (tatLocations.some(t => body[t] !== soul[t]) || body.custom.tattoo !== soul.custom.tattoo) {
					App.Events.addParagraph(el, r);
					r = [];
					r.push(`The changes to ${his} tattoos were not lost on ${him}, 但与其他一切相比，它们确实微不足道。`);
				}
			}

			App.Events.addParagraph(el, r);
			r = [];
			if (body.fetish !== Fetish.MINDBROKEN) {
				if (body.origBodyOwnerID === body.ID) {
					r.push(`这确实是${his}的身体。有些地方可能变了，`);
					if (body.devotion > 50) {
						r.push(`but ${he} 很享受彼此分开的那段时光。`);
					} else if (body.devotion >= -20) {
						r.push(`but <span class="mediumaquamarine">it's good to be home.</span>`);
						body.trust += 15;
					} else {
						r.push(`but <span class="mediumaquamarine">${he}'s where ${he} belongs.</span> Now to get it back the way <span class="mediumorchid">${he} likes it.</span>`);
						body.trust += 30;
						body.devotion -= 15;
					}
				} else if (body.ID === body.cloneID) {
					r.push(`This is ${his} body, but not <strong>${his}</strong> body. That it was cloned from ${his} original one is not lost on ${him}.`);
				}
			}
		}
	} else { /* blind amp that needs you to detail the changes to ${his} body */
		r.push(`After a while, ${he} begins to stir, ${his} eyes fluttering.`);
		if (sight === -2) {
			if (body.fetish !== Fetish.MINDBROKEN) {
				if (body.devotion > 50) {
					r.push(`${He} nearly panics when ${he} finds <span class="red">${he} can no longer see.</span> ${He} 在接受了这就是你为其选定的命运之前，勉强保持镇定 ${him}.`);
				} else if (body.devotion > 20) {
					r.push(`${He} starts to panic as ${he} realizes <span class="red">${he} can no longer see.</span> After a short expurgation of <span class="gold">grief and terror,</span> ${he} 深吸一口气，明显压制住 ${his} emotions before returning to ${his} inspection.`);
					body.trust -= 15;
				} else {
					r.push(`A deep panic sets in as ${he} realizes <span class="red">${he} can no longer see.</span> After a short expurgation of <span class="gold">grief and terror,</span> ${he} 深吸一口气，明显压制住 ${his} emotions.`);
					body.trust -= 30;
				}
			} else {
				r.push(`A deep panic sets in as ${he} realizes <span class="red">${he} can no longer see.</span> ${He} begins thrashing violently until ${he} is restrained and sedated. Hopefully when ${he} comes to again, ${he}'ll have forgotten ${he} 最初就不可能看到。`);
				end = 1;
			}
		}
		if (end !== 1) {
			r.push(`${He} 发出一声低沉的呻吟，抬手揉着 ${his} eyes. Or rather, ${he} attempts to. A visible look of confusion crosses ${his} face and ${he} strains to sit up, but all ${he} manages to do is wiggle, ${his} movements reminding you of a suffocating goldfish. As the cloud of anesthetics fades, ${he} realizes what's happened to ${him}`);
			if (body.fetish === Fetish.MINDBROKEN) {
				r.push(`而且完全不受其影响，因为 ${his} mind has already left ${him}.`);
			} else if (body.devotion > 20) {
				r.push(`并开始惊慌起来，${his}的呼吸变得急促。${his}脸上露出明显的专注神情，呼吸渐渐平缓，${he}试图打量${his}的新身体`);
				if (isAmputee(soul)) { /* (was already an amputee) */
					r.push(`but ${he} realizes that at least nothing about ${his} 肢体，或者说肢体的缺失，已经发生了变化。`);
				} else {
					r.push(`and begins to panic, ${his} 呼吸愈发急促。 ${He} quickly realizes <span class="gold">you have taken ${his} arms and legs.</span>`);
					body.trust -= 15;
				}
			} else {
				if (isAmputee(soul)) { /* (was already an amputee) */
					r.push(`but ${he} realizes that at least nothing about ${his} 肢体，或者说肢体的缺失，已经发生了变化。`);
				} else {
					r.push(`and ${his} eyes seem to bulge; the heart monitor begins to beep faster and more insistently. Eventually, your assistant is forced to inject ${him} with a sedative. ${His} eyes flutter closed and the heart monitors beeping slows to a steady pulse. Hopefully ${he}'ll be calmer when ${he} 再次醒来，尽管醒来时没有四肢的记忆将会 <span class="gold">stick with ${him}.</span>`);
					r.push(App.UI.DOM.makeElement("div", `...`));
					r.push(`当 ${he} wakes up again, ${he} seems stable; the cold <span class="hotpink">acceptance</span> of ${his} fate clouds ${his} 目光。`);
					body.devotion += 5;
					body.trust -= 15;
				}
			}

			r.push(`自从 ${he} 看不见……的变化 ${his} body, nor hands to feel them, ${he} lacks any real ability to visualize ${his} new body. You could explain the changes to ${him}, or even fondle ${his} 新的资产，但最终它仍缺乏同样强力的效果 ${him} to discover ${himself}.`);
		}
	}

	/* (Flavor text for slave description after body transfer)*/
	App.Events.addParagraph(el, r);
	return el;
};
