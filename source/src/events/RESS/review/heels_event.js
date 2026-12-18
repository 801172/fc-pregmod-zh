App.Events.RESSHeels = class RESSHeels extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => (canDoAnal(s) || canDoVaginal(s)),
				s => s.heels === 1, // tendons are shortened
				s => shoeHeelCategory(s) > 0 // changed during conversion; previously accepted only "heels" and "extreme heels"
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const belly = bellyAdjective(eventSlave);

		let artDiv = document.createElement("div"); // named container so we can replace it later
		App.Events.drawEventArt(artDiv, eventSlave);
		node.appendChild(artDiv);

		let r = [];
		r.push(
			`自从`,
			App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), "'s"),
			`肌腱被缩短，迫使${him}必须穿高跟鞋才能走路，${he}在鞋子选择上永远受你的摆布。${He}小心地走进你的办公室，${his}臀部的摆动大大地`
		);
		if (eventSlave.bellyPreg >= 10000) {
			r.push(`夸张，在${his}怀孕后期时更加明显。`);
		} else if (eventSlave.bellyImplant >= 10000) {
			r.push(`夸张，而 ${his} ${belly} 中部的重量更增添了这种效果。`);
		} else if (eventSlave.bellyFluid > 5000) {
			r.push(`更加夸张，在${his}被${eventSlave.inflationType}撑大的腹部重压下尤甚。`);
		} else {
			r.push(`exaggerated.`);
		}
		if (eventSlave.dick !== 0) {
			r.push(`这项修改无疑迫使 ${him} 走路时更像一个没有阴茎的人。`);
		}
		if (eventSlave.belly >= 300000) {
			r.push(`${He}费力地将${his}疲惫沉重的身体放低到办公桌旁的沙发上，甩掉${his}的高跟鞋，因为${he}早已无法够到${his}的脚，`);
		} else if (eventSlave.belly >= 100000) {
			r.push(`${He}将${his}疲惫沉重的身体放到你桌旁的沙发上，甩掉${his}的高跟鞋，因为最近弯腰已变得很麻烦，`);
		} else if (eventSlave.belly >= 10000) {
			r.push(`${He} 疲惫地靠着 ${his}，`);
			if (eventSlave.bellyPreg >= 8000) {
				r.push(`gravid`);
			} else {
				r.push(`rounded`);
			}
			r.push(`身体靠在你桌旁的沙发上，甩掉${his}高跟鞋，`);
		} else if (eventSlave.belly >= 5000) {
			r.push(`${He} seats ${his}`);
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`gravid`);
			} else {
				r.push(`rounded`);
			}
			r.push(`身体靠在你桌旁的沙发上，脱下${his}高跟鞋，`);
		} else {
			r.push(`${He}坐在你办公桌旁的沙发上，脱下${his}高跟鞋，`);
		}
		r.push(`并打开你放在${him}旁边的鞋盒，发现：`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`没什么，${he}这周剩下的时间都得爬着走`, crawl, virginityWarning()),
			new App.Events.Result(`漂亮的高跟鞋，我们要出门了`, out),
			canDoAnal(eventSlave)
				? new App.Events.Result(`给肛交奴隶穿高跟鞋`, slut, virginityWarning(true))
				: new App.Events.Result(),

		]);

		function virginityWarning(analOnly = false) {
			if (!analOnly) {
				if ((eventSlave.anus === 0 && canDoAnal(eventSlave)) || (eventSlave.vagina === 0 && canDoVaginal(eventSlave))){
					return `此选项将夺走${his}的童贞`;
				}
			} else if (eventSlave.anus === 0 && canDoAnal(eventSlave)) {
				return `此选项将夺走${his}的童贞`;
			}
		}

		function crawl() {
			r = [];
			r.push(`${He} is surprised`);
			if (canSee(eventSlave)) {
				r.push(`发现盒子是空的。`);
			} else {
				r.push(`当 ${he} 伸手到盒子里却什么也没摸到时。`);
			}
			r.push(`等${he}意识到这意味着什么时，你已经没收了${his}旧高跟鞋并坐到了书桌前。被命令去吸吮，${he}小心翼翼地走过来`);
			if (hasAllLimbs(eventSlave)) {
				r.push(`on all fours,`);
			} else {
				r.push(`在地上爬行时，`);
			}
			if (eventSlave.belly >= 100000) {
				r.push(`${his}的肚子拖在地板上，`);
			} else if (eventSlave.belly >= 10000) {
				r.push(`${his} 肿胀的肚子挡住了 ${his} 的路，`);
			}
			r.push(`并用 ${his} 妓女的嘴让你达到高潮。对 ${him} 来说，这一周是艰难的体验。对 ${him} 来说，最舒适的行走姿势是`);
			if (hasAllLimbs(eventSlave)) {
				r.push(`on all fours`);
			}
			r.push(`displays ${his}`);
			if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
				r.push(`几个洞都很不错，你经常临幸当时更诱人的那个。`);
				r.push(VCheck.Both(eventSlave, 5, 5));
			} else if (canDoVaginal(eventSlave)) {
				r.push(`温柔地抚摸，这样 ${he} 就能深入 ${his} 的女性褶皱很多次。`);
				r.push(VCheck.Vaginal(eventSlave, 10));
			} else {
				r.push(`肛门很好，所以${he}能将它弄到${his}`);
				if (V.seeRace === 1) {
					r.push(`${eventSlave.race}`);
				}
				r.push(`ass a lot.`);
				r.push(VCheck.Anal(eventSlave, 10));
			}
			if (eventSlave.dick !== 0) {
				r.push(`移动所需的费力通常会让${his}的阴茎像${he}一样保持疲软，因此它整周都在${him}下方晃来晃去。`);
			}
			r.push(`<span class="devotion inc">${He} 对你变得更加顺从。</span>`);
			eventSlave.devotion += 4;
			eventSlave.shoes = "none";
			return r;
		}

		function out() {
			// replace slave art
			$(artDiv).empty();
			App.Events.drawEventArt(artDiv, eventSlave, "no clothing");
			r = [];
			r.push(`你有个约会，${eventSlave.slaveName} 当你的臂弯伴侣。当你离开顶层公寓、走进温暖的阳光时，${He} 骄傲得几乎要挨在 ${himself} 身边。你得慢慢走，好让 ${he} 能稳稳迈着 ${his} 的双脚又跟得上，因为你采取了不寻常的做法：奖励 ${him}，让 ${him} 走在你的臂弯下。为避免让人以为你臂弯里的 ${girl} 不是奴隶，${he} 除了 ${his} 漂亮的高跟鞋外一丝不挂。当 ${he} 扭捏着往前走，${his} 胸部`);
			if (eventSlave.bellyFluid >= 5000) {
				r.push(`随着${his}装满${eventSlave.inflationType}的肚子一起愉悦地晃动`);
			} else if (eventSlave.belly >= 5000) {
				r.push(`在${his}孕肚上愉悦地晃动`);
			} else {
				r.push(`sway freely`);
			}
			r.push(`并赢得旁观者由衷的钦佩。`);
			if (eventSlave.dick !== 0) {
				r.push(`大多数女性旁观者和一些男性也会忍不住瞥一眼${his}晃动的阴茎。`);
			}
			r.push(`<span class="trust inc">${His}对你的信任增加了。</span>`);
			eventSlave.trust += 4;
			return r;
		}

		function slut(){
			r = [];
			r.push(`${eventSlave.slaveName} 有点困惑地发现，这双高跟鞋虽然鞋跟很高，看起来却相当普通。然而，当 ${he} 试穿它们时，站立需要 ${him} 微微分开 ${his} 的髋部，以便 ${his}`);
			if (V.seeRace === 1) {
				r.push(eventSlave.race);
			}
			r.push(`即使${he}站直时，屁股也有些分开。而且鞋跟很高，正好把${his}的屁股抬到那个高度`);
			if (V.PC.dick === 0) {
				r.push(`当你佩戴假阳具时，它位于……并且`);
			} else {
				r.push(`your cock is at`);
			}
			r.push(`当你站在 ${him} 身后时。当你开始向 ${him} 展示这样做的好处时，高跟鞋察觉到穿着者正在被干，开始播放灯光秀，并随着你的抽送节奏响起沉重的节拍。${He} 会笑出来，如果 ${he} 不是正专心于肛交的话。<span class="devotion inc">${His} 对你的服从度提高了。</span>`);
			eventSlave.devotion += 4;
			r.push(VCheck.Anal(eventSlave, 1));
			return r;
		}
	}
};
