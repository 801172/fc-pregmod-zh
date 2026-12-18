App.Events.RETSShowerForce = class RETSShowerForce extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.universalRulesConsent === 0
		];
	}

	actorPrerequisites() {
		return [
			[ // event slave /domslave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canWalk,
				canTalk,
				canSee,
				s => s.devotion > 50,
				s => s.trust <= 75,
				s => (["sadist", "dom"].includes(s.fetish) || s.energy > 95),
			],
			[ // and subslave
				s => s.fetish !== Fetish.MINDBROKEN,
				canStand,
				canTalk,
				canHear,
				isSlaveAvailable,
				s => s.devotion <= 20,
				s => (s.fetish !== "buttslut"),
				s => (canDoAnal(s) && s.anus !== 0),
			]
		];
	}

	execute(node) {
		const [eventSlave, subSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself
		} = getPronouns(eventSlave);
		const {
			he2, His2, his2, him2
		} = getPronouns(subSlave).appendSuffix("2");

		let facialAttractiveness = "homely";
		if (subSlave.face > 95) {
			facialAttractiveness = "gorgeous";
		} else if (subSlave.face > 40) {
			facialAttractiveness = "beautiful";
		} else if (subSlave.face > 10) {
			facialAttractiveness = "pretty";
		} else if (subSlave.face >= -10) {
			facialAttractiveness = "attractive";
		}
		let numLegs = "two";
		if (hasBothLegs(eventSlave) && hasBothLegs(subSlave)) {
			numLegs = "four";
		} else if (hasBothLegs(eventSlave) || hasBothLegs(subSlave)) {
			numLegs = "three";
		}

		App.Events.drawEventArt(node, [eventSlave, subSlave], "no clothing");

		seX(subSlave, "anal", eventSlave, "penetrative");
		let bellyDesc = bellyAdjective(subSlave);

		let t = [];
		t.push(`经过淋浴间时，在淋浴的水声中，你听到似乎有被闷住的争执声。你向里看去，只见${subSlave.slaveName}的${subSlave.skin}身体正对着你，被紧紧压在其中一个淋浴间的玻璃墙上。${His2} ${facialAttractiveness}的脸`);
		if (subSlave.belly >= 5000) {
			t.push(`and ${subSlave.bellyPreg >= 5000 ? `pregnant` : bellyDesc} belly are`);
		} else {
			t.push("is");
		}
		t.push(`被猛撞在玻璃上，`);
		if (subSlave.belly >= 5000) {
			t.push(`${his2} face`);
		}
		t.push(`因痛苦和恐惧而扭曲。当你注意到可见的腿有 ${numLegs} 条时，表面的谜团便解开了：有一个 ${hasBothLegs(eventSlave) ? `pair of` : ""}`);
		if (eventSlave.muscles > 95) {
			t.push(`ripped`);
		} else if (eventSlave.muscles > 30) {
			t.push(`muscular`);
		} else if (eventSlave.muscles > 5) {
			t.push(`toned`);
		} else {
			t.push(`soft`);
		}
		t.push(`${eventSlave.skin} ${hasBothLegs(eventSlave) ? "calves" : "calf"} 在 ${subSlave.slaveName} 的身后。`);
		t.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), "'s' face appears at"));
		t.push(App.UI.DOM.combineNodes(contextualIntro(eventSlave, subSlave, true), `'s耳，虽然你听不清${he}到底说了什么，但大致是"拿去，你这个爱哭的小婊子。" ${He}显然得到了${canPenetrate(eventSlave) ? `${his} cock` : `a couple of fingers`} up ${subSlave.slaveName}'s asshole.`));
		App.Events.addParagraph(node, t);
		t = [];
		t.push(`两名奴隶同时注意到了你。${subSlave.slaveName} 的 ${canSee(subSlave)? `${App.Desc.eyesColor(subSlave)} widen` : "脸上露出喜色"}，但${he2}想起你是谁时，${his2}那一瞬间的希望神色被掐灭了。另一方面，${eventSlave.slaveName}看起来有些怀疑。规则允许${him}操你的其他奴隶，但${he}不太确定怎样做才对，因为${he}在淋浴间里已经不再是最强势的那一个了。`);
		App.Events.addParagraph(node, t);
		App.Events.addResponses(node, [
			new App.Events.Result(`指示${him}稍微友善一些`, nicer),
			new App.Events.Result("Double anal", double),
		]);

		function nicer() {
			t = [];
			t.push(`尽管你已经让所有人都全神贯注，你还是敲了敲玻璃，以`);
			if (canSee(eventSlave) && canSee(subSlave)) {
				t.push(`强调，被四只巨大的眼睛紧紧盯着。`);
			} else {
				t.push("emphasis.");
			}
			t.push(`你礼貌地告诫${eventSlave.slaveName}，并告诉${him}要更好地照顾${his}作为肛门承受方的快感。${He}用力点头，伸手绕到${subSlave.slaveName}，探向`);
			if (subSlave.chastityPenis) {
				t.push(`${his2} 被锁住的鸡巴摩擦着玻璃。`);
			} else if (canAchieveErection(subSlave)) {
				t.push(`${his2}的鸡巴尽管${his2}不情愿，却羞耻地半硬着，被猛压在玻璃上。`);
			} else if (subSlave.dick > 0) {
				t.push(`${his2} 疲软的鸡巴被压在玻璃上。`);
			} else if (subSlave.vagina > -1) {
				t.push(`${his2} 被忽视的阴部隐藏在 ${his2} 被强行并在一起的双腿之间。`);
			} else {
				t.push(`${his2} 特征明显的阴茎隐藏在 ${his2} 被强行挤压在一起的双腿之间。`);
			}
			t.push(`${eventSlave.slaveName}重新回到肛交中，但像${he}那样给了${subSlave.slaveName}一个还算过得去的绕身抚慰。${subSlave.slaveName}没有高潮，但${he2}看起来没那么不高兴了，而且<span class="trust inc">感谢你</span>在${eventSlave.slaveName}之后的干预`);
			if (canPenetrate(eventSlave)) {
				t.push(`发出低吼，将精液注入${his2}的肛门，并将${himself}拉出。`);
			} else {
				t.push(`因高潮而颤抖并移开${his}的手指。`);
			}
			seX(subSlave, "anal", eventSlave, "penetrative");
			subSlave.trust += 4;
			if (canPenetrate(eventSlave)) {
				tryKnockMeUp(subSlave, 5, 1, eventSlave);
			}
			return t;
		}

		function double(){
			t = [];
			t.push(`你让${eventSlave.slaveName}从淋浴间里出来。${He}看起来很崩溃，${subSlave.slaveName}则满怀希望，直到你让${him}把那婊子带过来。${eventSlave.slaveName}抓住${subSlave.slaveName}的手腕，把${his}这个抗议着的受害者拖了过来。你坐在台面上，让${eventSlave.slaveName}把那个肛门奴隶递给你。${He}照做了，恶意地咯咯笑着，公然自慰着，而你则把不情愿的${subSlave.slaveName}拉起来坐到你腿上，座位`);
			if (V.PC.dick === 0) {
				t.push(`a strap-on`);
			} else {
				t.push(`your cock`);
			}
			t.push(`坚定地抬起${his2}已经被操过的`);
			if (subSlave.anus > 2) {
				t.push(`anal slit,`);
			} else if (subSlave.anus > 1) {
				t.push(`asshole,`);
			} else {
				t.push(`anus,`);
			}
			t.push(`抓住${his2}膝盖后侧，将${him2}拉起成蹲坐在你身上的姿势。你让${him2}上下起伏`);
			if (V.PC.dick === 0) {
				t.push(`the strap-on`);
			} else {
				t.push(`your dick`);
			}
			t.push(`一段时间，让${eventSlave.slaveName}继续${his}`);
			if (canPenetrate(eventSlave)) {
				t.push(`jerking,`);
			} else {
				t.push(`rubbing,`);
			}
			t.push(`在让${him}加入你之前。${He}犹豫了一会儿，随后你解释说${he}应该和你一起进入${subSlave.slaveName}的屁眼。你的受害者开始放声大哭，但知道不该乞求。${eventSlave.slaveName}`);
			if (canPenetrate(eventSlave)) {
				t.push(`把${his}铁硬的阴茎贴着你的向上推，`);
			} else {
				t.push(`先伸入一根手指，再伸入两根手指，沿着你的阴茎向上插进去，`);
			}
			t.push(`引得……发出长长的哀号`);
			if (subSlave.belly >= 10000) {
				t.push(`the overfilled`);
			}
			t.push(`${subSlave.slaveName}。这个姿势对于猛干来说不是最好的，但${subSlave.slaveName}痛苦带来的施虐快感足以让你和${eventSlave.slaveName}迅速高潮。${subSlave.slaveName}痛苦地踉跄着回到淋浴间，带着<span class="trust dec">难以掩饰的恐惧，</span>而${eventSlave.slaveName}则冲动地给了你<span class="devotion inc">一个快速的拥抱。</span>`);
			eventSlave.devotion += 4;
			subSlave.trust -= 5;
			seX(subSlave, "anal", eventSlave, "penetrative");
			seX(subSlave, "anal", V.PC, "penetrative");
			if (canPenetrate(V.PC)) {
				tryKnockMeUp(subSlave, 5, 1, V.PC);
			}
			if (canPenetrate(eventSlave)) {
				tryKnockMeUp(subSlave, 5, 1, eventSlave);
			}
			return t;
		}
	}
};
