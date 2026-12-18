App.Events.RESSHappyDance = class RESSHappyDance extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				s => canTalk(s, false),
				canHear,
				canWalk,
				s => s.assignment !== Job.QUARTER,
				s => s.skill.entertainment >= 60 || ["a ballerina", "a camgirl", "a camwhore", "a cheerleader", "a classical dancer", "a dancer", "a house DJ", "a party girl", "一个渴望成名的流行歌手", "an exotic dancer", "an idol"].includes(s.career),

				s => s.health.condition > 40,
				s => s.devotion > 50,
				s => s.trust > 50,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, hers
		} = getPronouns(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		const r = new SpacedTextAccumulator(node);
		r.push(`一天早晨，当你经过顶层公寓里奴隶们睡觉的区域时，你被一种`);
		if (eventSlave.voice > 2) {
			r.push(`high, bubbly`);
		} else if (eventSlave.voice > 1) {
			r.push(`feminine`);
		} else {
			r.push(`deep`);
		}
		r.push(
			`humming. It's`,
			contextualIntro(V.PC, eventSlave, true)
		);
		r.addToLast(`, dancing`);
		if (eventSlave.rules.living === "luxurious") {
			r.push(`在${his}房间的门口，`);
		} else {
			r.push(`在${his}铺盖卷的脚端，`);
		}
		r.push(`像无人注视般起舞。${He}刚刚醒来，而且`);
		if (eventSlave.physicalAge > 35) {
			r.push(`充满活力与朝气，全然不惧${his}的年龄`);
		} else if (eventSlave.physicalAge < 25) {
			r.push(`充满青春活力与朝气`);
		} else {
			r.push(`充满健康与活力`);
		}
		if (eventSlave.belly >= 10000) {
			r.addToLast(`, despite being`);
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`heavily pregnant`);
			} else if (eventSlave.bellyImplant >= 3000) {
				r.push(`heavily gravid`);
			} else {
				r.push(`greatly bloated`);
			}
		}
		r.addToLast(`。${He}通过哼着节拍、性感地跳舞来释放出来，全由${himself}。`);

		r.toParagraph();

		r.push(`你认出了这段旋律：它是……之一`);
		if (S.DJ) {
			r.push(`${S.DJ.slaveName} 最受欢迎的曲目，`);
		} else if (V.club !== 0) {
			r.push(`${V.clubName}里最受欢迎的曲目，`);
		} else {
			r.push(`自由城最流行的浩室舞曲，`);
		}
		r.push(`它是为性感舞蹈而生的。摇晃着${his}`);
		if (eventSlave.hips > 2) {
			if (eventSlave.weight > 30) {
				r.push(`awe inspiring, soft`);
			} else if (eventSlave.weight >= -10) {
				r.push(`awe inspiring`);
			} else {
				r.push(`令人敬畏但身材瘦削`);
			}
		} else if (eventSlave.hips > 0) {
			if (eventSlave.weight > 30) {
				r.push(`broad, chubby`);
			} else if (eventSlave.weight >= -10) {
				r.push(`broad`);
			} else {
				r.push(`broad yet skinny`);
			}
		} else if (eventSlave.hips === 0) {
			if (eventSlave.weight > 30) {
				r.push(`chubby`);
			} else if (eventSlave.weight >= -10) {
				r.push(`feminine`);
			} else {
				r.push(`skinny`);
			}
		} else {
			if (eventSlave.weight > 30) {
				r.push(`narrow, chubby`);
			} else if (eventSlave.weight >= -10) {
				r.push(`narrow`);
			} else {
				r.push(`narrow and skinny`);
			}
		}
		r.push(`hips`);
		if (eventSlave.belly >= 5000) {
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`以及 ${belly} 的孕肚`);
			} else if (eventSlave.bellyImplant >= 3000) {
				r.push(`以及 ${belly} 的圆肚子`);
			} else {
				r.push(`以及装满${eventSlave.inflationType}的肚子`);
			}
		}
		r.push(`与 ${his} 的哼唱同步，${he} 抚摸着 ${his}`);
		if (hasBothArms(eventSlave)) {
			r.push(`hands`);
		} else {
			r.push(`hand`);
		}
		r.push(`情色地抚过它们，沿着${his}的侧腹，再抚过${his}的胸口，`);
		if (eventSlave.boobs > 3000) {
			r.push(`让大量 ${his} 的胸部置于其上`);
		} else if (eventSlave.boobs > 1000) {
			r.push(`抚摸 ${his} 自己丰满的乳房`);
		} else {
			r.push(`${his} 手指环绕 ${his} 乳头`);
		}
		r.push(`在撩人的一刻。当${his}的臀部保持着性爱的节奏时，${his}的双手继续游走，沿着${his}的喉咙向上，拂过${his}湿润的嘴唇，再掠过${his}的头顶。当${he}向上伸展时，${his}的躯干开始随着几乎难以察觉的节拍摇摆，${his}`);
		if (eventSlave.boobsImplant/eventSlave.boobs >= .75) {
			r.push(`假乳房完美地保持原位。`);
		} else if (eventSlave.boobs > 2000) {
			r.push(`${eventSlave.boobShape === "normal" ? `` : `${eventSlave.boobShape} `}boobs swaying along.`);
		} else if (eventSlave.boobs > 400) {
			r.push(`${eventSlave.boobShape === "normal" ? `` : `${eventSlave.boobShape} `}tits bouncing along.`);
		} else {
			r.push(`娇小的胸部凸显出 ${his} 假小子般的魅力。`);
		}

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`Enjoy the show`, enjoy),
			new App.Events.Result(`与 ${him} 共舞`, dance)
		]);

		function enjoy() {
			const r = new SpacedTextAccumulator();
			r.push(`顶层公寓里到处散落着低矮的皮革脚凳，可供休息、放松和做爱。你在最近的一张上坐下，欣赏着眼前的一幕。${He}感觉到你的目光落在${him}身上，这种感觉${he}再熟悉不过，于是${his} ${eventSlave.faceShape}脸上带着浅笑转过身来，让${his}的臀部多摆了一下`);
			if (eventSlave.belly >= 5000) {
				r.addToLast(`，使${his}沉甸甸的腰腹大幅摆动`);
			}
			r.addToLast(`. ${He}仍在独自跳舞，但现在${he}正在为你献上一场私人表演。你为${him}配上合适的音乐，指示${V.assistant.name}播放${he}刚才哼唱的那首曲子。`);
			r.toParagraph();
			r.push(`${He}缓慢而性感地向你靠近，沉醉于节奏，并尽${his}最大努力展示${his}的身体。`);
			if (eventSlave.dick > 0) {
				r.push(`${His}`);
				if (eventSlave.chastityPenis === 1) {
					r.push(`chastity cage sways`);
				} else if (canAchieveErection(eventSlave)) {
					r.push(`勃起来回摆动`);
				} else if (eventSlave.dick > maxErectionSize(eventSlave)) {
					if (V.maxErectionSizeOption === 0) {
						r.push(`${his} 软绵绵的像蟒蛇一样的阴茎`);
					} else {
						r.push(`${his} 软绵绵的、 oversized 阴茎`);
					}
					r.push(`swings lewdly`);
				} else {
					r.push(`bitchclit bounces`);
				}
				r.push(`with ${his} rhythm.`);
			}
			if (eventSlave.vagina > -1) {
				r.push(`${His}`);
				if (eventSlave.chastityVagina) {
					r.push(`贞洁吸引了你的目光`);
				} else if (eventSlave.clit > 1) {
					r.push(`巨大的阴蒂吸引了你的目光`);
				} else if (eventSlave.labia > 0) {
					r.push(`丰满的花瓣吸引了你的目光`);
				} else if (eventSlave.vaginaLube > 1) {
					r.push(`wet cunt glistens`);
				} else {
					r.push(`女性部位是${his}的中心`);
				}
				r.push(`as ${he} moves.`);
			}
			r.push(`${He}为你带来一场绝妙的裸体膝上舞，将这门艺术展现到只有旧世界最顶尖的脱衣舞者才能达到的水平。这场互动完全以你为中心，你的目光流连于${his}的身体，你渴望${his}的触碰，最后你的`);
			if (V.PC.dick !== 0) {
				r.push(`精液流入${his}的口中，因为${he}在吸你的 dick`);
				if (V.PC.vagina !== -1) {
					r.push(`以及湿润感贴着${his}手指，当它们挑逗你的阴蒂`);
				}
			} else {
				r.push(`${he}舔你时，淫水沾满${his}的嘴唇`);
			}
			r.addToLast(`。${He} <span class="trust inc">非常清楚 ${his} 的位置</span>。`);
			eventSlave.trust += 4;
			seX(eventSlave, "oral", V.PC, "penetrative");
			r.toParagraph();
			return r.container();
		}

		function dance() {
			const r = new SpacedTextAccumulator();
			r.push(`${He} doesn't`);
			if (canSee(eventSlave)) {
				r.push(`see`);
			} else {
				r.push(`notice`);
			}
			r.push(`you advance on ${him}; ${he}'s背对着你，而且无论如何, ${he}'s lost in ${his} own little world. At the same moment, however, ${he} 开始听到你哼唱的曲调，与你哼唱的方式完美同步 ${he}'哼唱着，并察觉到身旁有一道存在 ${his} side. You timed it perfectly, directing the sound system here to play the right track, match it to ${him}, 并在你走近、开始在……身旁起舞时将其淡入 ${him}.`);
			if (V.PC.title === 0) {
				r.push(`你拥有女人的身体，也能配合${his}的动作，不过旁观者或许会从你的舞姿中看出更强的力量与支配感。`);
			} else {
				r.push(`你以${hers}的男性伴侣身份展开行动，举止宛如坦率男性的典范`);
				if (V.PC.belly >= 1500) {
					r.push(`性感，尽管你的腹部有着丰饶的曲线。`);
				} else if (V.PC.boobs >= 300) {
					r.push(`性取向，尽管那对乳房在你的胸口上下跳动。`);
				} else {
					r.push(`sexuality.`);
				}
			}
			r.toParagraph();
			r.push(`${his}的节奏有一瞬间的紊乱，${his}的呼吸一滞，因为${he}意识到你在做什么，但${he}立刻重新投入其中，仅以一丝若有若无的微笑流露出${his}的快感`);
			if (canSee(eventSlave) || canHear(eventSlave)) {
				r.push(`and a`);
				if (canSee(eventSlave)) {
					r.push(`widening of ${his}`);
					if (hasBothEyes(eventSlave)) {
						r.push(`eyes`);
					} else {
						r.push(`eye`);
					}
					r.push(`当${he}上下打量你时`);
				} else {
					r.push(`${his} 的耳朵微微竖起，${he} 正追踪着你的动作`);
				}
			}
			r.addToLast(`. ${He} doesn't shove ${himself} against you; that would be coarse. Instead ${he} dances alluringly, just out of your grasp. Taking the dominant role, you encircle ${him} in your arms and draw ${him} in close, ${his} 在第一次轻触之前，热度已贴着你的皮肤清晰可感 ${his} ${eventSlave.skin} body against yours. ${He} continues to dance gorgeously as ${he} 帮你脱下衣服。`);
			r.toParagraph();
			r.push(`当你赤裸时，${he} 把 ${his} 的背转向你并开始摩擦，让你感受到 ${his} 的感觉。`);
			if (eventSlave.weight > 160) {
				r.push(`rippling`);
			} else if (eventSlave.weight > 95) {
				r.push(`thick`);
			} else if (eventSlave.weight > 30) {
				r.push(`chubby`);
			} else if (eventSlave.muscles > 95) {
				r.push(`ripped`);
			} else if (eventSlave.muscles > 30) {
				r.push(`muscled`);
			} else if (eventSlave.weight > 10) {
				r.push(`plush`);
			} else if (eventSlave.muscles > 5) {
				r.push(`toned`);
			} else if (eventSlave.weight < -10) {
				r.push(`thin`);
			} else {
				r.push(`soft`);
			}
			r.push(`身体在你身前上下蹭动。感受着你的`);
			if (V.PC.dick === 0) {
				r.push(`热度渐升，${he}开始加入对你女性部位的轻柔抚摸，`);
			} else {
				r.push(`勃起的阴茎擦过${him}，${he}开始将它夹在${his}的臀部和大腿之间，`);
			}
			r.push(`而你则回敬以挑逗 ${his} 的乳头`);
			if (canDoVaginal(eventSlave)) {
				r.addToLast(`, pussylips, clit,`);
			}
			r.push(`甚至还有${his}的臀部。你一次又一次达到高潮，随着音乐渐弱，${he} <span class="devotion inc">将${his}的双臂环抱在你身上。</span>`);
			eventSlave.devotion += 4;
			seX(eventSlave, "oral", V.PC, "penetrative");
			r.toParagraph();
			return r.container();
		}
	}
};
