App.Events.RESSGaggedSlave = class RESSGaggedSlave extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				s => s.devotion > 20,
				s => s.mouthAccessory !== "none"
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, he, his, him
		} = getPronouns(eventSlave);

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		r.push(
			`你遇到了`,
			contextualIntro(V.PC, eventSlave, true),
			`当${he}结束漫长的一天从${eventSlave.assignment}回来时。关于${eventSlave.slaveName}最显而易见的一点是`
		);
		if (eventSlave.mouthAccessory === "ball gag") {
			r.push(`口球让${his}的嘴被塞满，`);
		} else if (eventSlave.mouthAccessory === "bit gag") {
			r.push(`残酷的嚼子口枷锁住${his}的下巴，`);
		} else if (eventSlave.mouthAccessory === "ring gag") {
			r.push(`残忍的环形口枷将${his}的嘴撑开，`);
		} else if (eventSlave.mouthAccessory === "dildo gag") {
			r.push(`充塞着${his}的嘴和喉咙的性爱娃娃`);
		} else if (eventSlave.mouthAccessory === "massive dildo gag") {
			r.push(`假阴茎巨大地撑开 ${his} 的喉咙，`);
		}
		r.push(`它的存在不断提醒${him}：${his}已臣服于你，以及你对${him}拥有的巨大权力。`);
		App.Events.addParagraph(node, r);

		r = [];
		r.push(`由于 ${he} 无法透过 ${his} 口塞说话，${he} 只是做手势 ${his} 表示注意到了你的存在，并滞留片刻，以防你想使用 ${him}。尽管 ${he} 尽了 ${his} 最大努力不显露 ${his} 的不适，但从 ${his} 上的表情可以明显看出`);
		if (eventSlave.face > 95) {
			r.push(`gorgeous`);
		} else if (eventSlave.face > 50) {
			r.push(`beautiful`);
		} else if (eventSlave.face >= 10) {
			r.push(`pretty`);
		} else if (eventSlave.face >= 0) {
			r.push(`nice`);
		} else {
			r.push(`homely`);
		}
		r.push(`脸上的表情表明，口塞是 ${his} 生活中令人苦恼的额外负担。当你没有立刻明确表示同意时，${he} 出于`);
		if (eventSlave.devotion > 50) {
			r.push(`submission.`);
		} else {
			r.push(`在${his}漫长的一天后感到疲劳。`);
		}
		r.push(`从${his}位于你身下的新姿势，${he}必须伸长${his}脖子，才能${his}`);
		if (canSee(eventSlave)) {
			r.push(App.Desc.eyesColor(eventSlave));
		} else {
			r.push(`sightless eyes`);
		}
		r.push(`也许会与你的目光相遇。${his} 的嘴被堵住，${he} 几乎就是一副完美顺从奴隶的模样。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`给${him}换点别的塞嘴的东西`, give),
			new App.Events.Result(`取下口塞几分钟`, remove),
			new App.Events.Result(`用口塞折磨${him}`, torment),
		]);

		function give() {
			r = [];
			r.push(`尽管${eventSlave.slaveName}的嘴被${eventSlave.mouthAccessory}塞满的画面很悦目，但${his}的嘴的主要用途之一仍然是为你提供充足的`);
			if (V.PC.dick !== 0) {
				r.push(`blowjobs`);
				if (V.PC.vagina !== -1) {
					r.push(`and`);
				}
			}
			if (V.PC.vagina !== -1) {
				r.push(`cunnilingus`);
			}
			r.push(r.pop() + ".");
			r.push(`既然${eventSlave.slaveName}已经跪下，只需解开${his}的口塞，你就可以让${his}的嘴开始干活了。`);
			if (eventSlave.skill.oral >= 100) {
				r.push(`尽管${he}花了很多时间戴着口塞，${his}口交的娴熟技艺并未受影响。`);
			} else if (eventSlave.skill.oral > 60) {
				r.push(`尽管${he}花了很多时间戴着口塞，${his}的口交技巧仍能带来充足的快感。`);
			} else {
				r.push(`${His} 被堵住嘴的时间限制了 ${his} 那平庸口交技巧的提升，不过 ${he} 仍然能提供一些纾解。`);
			}
			if (eventSlave.teeth === "pointy") {
				r.push(`尽管你的注意力大部分被${his}温柔的口交侍奉所消耗，你注意到${he}小心不让${his}鲨鱼般的牙齿刮到你。`);
			} else if (eventSlave.lips > 40) {
				r.push(`尽管你的注意力大部分被${his}温柔的口部侍奉所消耗，你还是注意到${his}巨大的嘴唇贴着你时柔软如枕。`);
			} else if (eventSlave.teeth === "fangs" || eventSlave.teeth === "fang") {
				r.push(`尽管你的注意力大部分被${his}温柔的口部侍奉所消耗，你还是注意到${he}小心地不让${his}戳到你。`);
				if (eventSlave.teeth !== "fang") {
					r.push(`fangs.`);
				} else {
					r.push(`fang.`);
				}
			} else if (eventSlave.teeth === "gapped") {
				r.push(`尽管你的注意力大半都被${his}温柔的口舌侍奉夺走了，你还是注意到${he}小心翼翼地让你被${his}的门牙轻轻挂住。`);
			} else if ((eventSlave.teeth === "straightening braces") || (eventSlave.teeth === "cosmetic braces")) {
				r.push(`尽管你的注意力大部分被${his}温柔的口部侍奉所消耗，你还是注意到${he}小心地不让${his}的牙套碰到你。`);
			}
			r.push(`当你最终继续前行时，你怀着`);
			if (eventSlave.hLength > 1) {
				r.push(`揉乱${eventSlave.slaveName}的${eventSlave.hColor}头发`);
			} else {
				r.push(`揉搓${eventSlave.slaveName}的头皮`);
			}
			r.push(`以及口塞重新回到 ${his} 嘴里的情形。尽管 ${his} 持续被塞住是一种不舒服的体验，${eventSlave.slaveName} 却很享受 <span class="devotion inc"> 短暂摆脱它的那一小会儿，哪怕只是为了取悦你。</span>`);
			eventSlave.devotion += 4;
			seX(eventSlave, "oral", V.PC, "penetrative");
			return r;
		}

		function remove() {
			eventSlave.trust += 4;
			return `你一言不发地取下 ${eventSlave.mouthAccessory}，看着 ${eventSlave.slaveName} 试探性地开合 ${his} 嘴，仿佛 ${he} 已经忘了在毫无阻碍的情况下这样做是什么感觉。尽管你最终把口塞放回 ${his} 嘴里它该在的位置，但 ${he} <span class="trust inc">因此更加信任你</span>，因为你给了 ${him} 片刻喘息的机会，暂时摆脱了口塞。`;
		}

		function torment() {
			r = [];
			r.push(`虽然拥有一个 ${eventSlave.mouthAccessory} 会限制 ${his} 的嘴巴已经足够痛苦，你却花时间停留并增添 ${his} 的折磨存在。 ${eventSlave.slaveName} 很快发现， gag 的皮带总是可以变得更紧，`);
			if (eventSlave.mouthAccessory === "ball gag") {
				r.push(`阴囊总能变得更大，`);
			} else if (eventSlave.mouthAccessory === "bit gag") {
				r.push(`一点总是可以做得更粗，`);
			} else if (eventSlave.mouthAccessory === "ring gag") {
				r.push(`环总是可以做得更宽，`);
			} else if (eventSlave.mouthAccessory === "dildo gag") {
				r.push(`假阴茎总是可以做得更大，`);
			} else if (eventSlave.mouthAccessory === "massive dildo gag") {
				r.push(` dildo 可以一直做得更宽更长，`);
			}
			r.push(`并且对敢于表现出任何不适的惩罚总是可以更加严厉和严格。在你与 ${him} 的会话结束时， ${eventSlave.slaveName}`);
			if (eventSlave.fetish === "masochist") {
				r.push(`被${his}的高潮强度所震惊，<span class="devotion inc">并且比以往任何时候都更加确信${he}是个爱痛的 slut，</span>，但`);
			}
			r.push(`<span class="trust dec">飞快地溜走了，算是吃了苦头，领教了你对 ${his} 身体的控制力。</span>`);
			eventSlave.trust -= 5;
			if (eventSlave.fetish === "masochist") {
				eventSlave.devotion += 4;
			}
			return r;
		}
	}
};
