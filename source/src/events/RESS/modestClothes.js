App.Events.RESSModestClothes = class RESSModestClothes extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canWalk,
				canTalk,
				canHear,
				s => s.devotion > 20,
				s => s.trust > 20,
				s => s.rules.speech !== "restrictive",
				s => s.choosesOwnClothes !== 1,
				s => s.assignment !== Job.QUARTER,
				s => getExposure(s) === 0,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);

		let artDiv = document.createElement("div"); // named container so we can replace it later
		App.Events.drawEventArt(artDiv, eventSlave, "no clothing");
		node.appendChild(artDiv);
		const clothes = Spoken(eventSlave, eventSlave.clothes);
		const desc = SlaveTitle(eventSlave);

		let r = [];

		r.push(`在${his}每周检查接近尾声时，`);
		r.push(contextualIntro(V.PC, eventSlave, true));
		r.push(`问你一个问题。检查恰好是在${his}的一天开始时进行的，当你完成对${him}的检查后，${he}将去换衣服。当然，${He}是裸体接受检查的，`);
		if (eventSlave.fetishKnown && eventSlave.fetish === "humiliation") {
			r.push(`这使有羞辱癖的 ${desc} 非常兴奋。`);
		} else {
			r.push(`但${he}是个好${desc}，并且${he}信任你，所以${he}完全没有问题被看到裸体。`);
		}
		r.push(`事实上，${he}问你的正是这件事。`);
		App.Events.addParagraph(node, r);
		r = [];

		r.push(Spoken(eventSlave, `"${Master},"`), `${he} ${say}s,`, Spoken(eventSlave, `“今天可以让我穿得稍微暴露一点吗，就今天？”`));
		if (eventSlave.trust > 95) {
			r.push(`${He} 完全信任你，足以确信你会明白${he}不是在质疑你。`);
		} else {
			r.push(`${He}咬住${his}的嘴唇，意识到${he}可能显得像是在质疑你。`);
		}
		switch (eventSlave.clothes) {
			case "a nice maid outfit":
				r.push(Spoken(eventSlave, `"穿上一套像样的女仆装感觉不错，"`));
				break;
			case "a nice nurse outfit":
				r.push(Spoken(eventSlave, `"穿上一套像样的护士服感觉不错，"`));
				break;
			case "nice business attire":
				r.push(Spoken(eventSlave, `"穿西装真不错，"`));
				break;
			case "battledress":
				r.push(Spoken(eventSlave, `"穿着${clothes}真不错，"`));
				break;
			default:
				r.push(Spoken(eventSlave, `"穿着 ${clothes} 感觉真好，"`));
		}
		if (eventSlave.trust > 95) {
			r.push(`${he} allows.`);
		} else {
			r.push(`${he} 急忙补充道。`);
		}
		if (eventSlave.fetishKnown && eventSlave.fetish === "humiliation") {
			r.push(Spoken(eventSlave, `“不过倒也不算太尴尬。要是，呃，衣服都遮不住我了，那会多性感啊。”`));
		} else if (eventSlave.fetishKnown && eventSlave.fetish === "buttslut") {
			r.push(Spoken(eventSlave, `"但它们遮住了我的屁眼。`));
		} else if (eventSlave.fetishKnown && eventSlave.fetish === "boobs") {
			r.push(Spoken(eventSlave, `“但是它们遮住了我的胸部。”`));
		} else if (eventSlave.fetishKnown && eventSlave.fetish === "pregnancy" && eventSlave.bellyPreg >= 1500) {
			r.push(Spoken(eventSlave, `“但这能遮住我的孕肚。`));
		} else if (eventSlave.assignment === Job.WHORE) {
			r.push(Spoken(eventSlave, `"但我也喜欢当妓女，${Master}。尝试看起来像个彻头彻尾的妓女会很有趣。"`));
		} else if (eventSlave.assignment === Job.PUBLIC) {
			r.push(Spoken(eventSlave, `"但是我也喜欢当一个公开的妓女，${Master}。真的炫耀一下会很有趣。"`));
		} else {
			r.push(Spoken(eventSlave, `“不过穿点非常下流的东西会很有趣，也很不一样。`));
		}
		r.push(Spoken(eventSlave, `今天可以让我试试更暴露一点的衣服吗？"`));

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`否`, no),
			new App.Events.Result(`向 ${him} 展示你有多喜欢 ${his} 的平常装束`, usual),
			new App.Events.Result(`给${him}穿上系带比基尼`, bikini),
			new App.Events.Result(`给${him}强行戴上不舒服的束带`, straps),
		]);

		function no() {
			eventSlave.trust += 2;
			return `你告诉${him}不。${He}是个足够听话的奴隶，只要提出一个简单的请求，而你直接明确地拒绝却没有受到惩罚，<span class="trust inc">就让${him}稍微多了一点信任。</span>能被允许提问的感觉真好。`;
		}

		function usual() {
			$(artDiv).empty();
			App.Events.drawEventArt(artDiv, eventSlave, eventSlave.clothes);
			const frag = document.createDocumentFragment();
			let clothesDesc;
			switch (eventSlave.clothes) {
				case "a long qipao":
				case "a slutty qipao":
					clothesDesc = `qipao`;
					break;
				case "a penitent nuns habit":
					clothesDesc = `habit`;
					break;
				case "a slave gown":
				case "a ball gown":
					clothesDesc = `gown`;
					break;
				case "a comfortable bodysuit":
					clothesDesc = `bodysuit`;
					break;
				case "a nice nurse outfit":
					clothesDesc = `nurse outfit`;
					break;
				case "a schoolgirl outfit":
					clothesDesc = `school clothes`;
					break;
				case "a nice maid outfit":
					clothesDesc = `maid outfit`;
					break;
				case "a slutty maid outfit":
					clothesDesc = `skimpy maid outfit`;
					break;
				case "a biyelgee costume":
				case "a dirndl":
				case "a halter top dress":
				case "a mini dress":
				case "a maternity dress":
				case "an evening dress":
				case "a baroque dress":
				case "an ice queen outfit":
				case "a armored dress":
					clothesDesc = `dress`;
					break;
				case "a military uniform":
				case "a mounty outfit":
				case "a red army uniform":
				case "a schutzstaffel uniform":
				case "a slutty schutzstaffel uniform":
				case "a confederate army uniform":
					clothesDesc = `uniform`;
					break;
				case "spats and a tank top":
					clothesDesc = `spats`;
					break;
				case "a burkini":
				case "a monokini":
					clothesDesc = `swimsuit`;
					break;
				case "a chattel habit":
				case "a fallen nuns habit":
					clothesDesc = `slutty habit`;
					break;
				case "a succubus outfit":
					clothesDesc = `succubus getup`;
					break;
				case "a hijab and blouse":
				case "conservative clothing":
					clothesDesc = `conservative clothes`;
					break;
				case "a magical girl costume":
					clothesDesc = `magical girl costume`;
					break;
				case "an eastern european outfit":
					clothesDesc = `eastern european getup`;
					break;
				case "a red priestess outfit":
					clothesDesc = `robe`;
					break;
				default:
					clothesDesc = App.Data.clothes.get(eventSlave.clothes).name.toLowerCase();
			}

			r = [];
			r.push(`你让${him}像往常一样去穿好衣服。${His}的脸微微一沉，但你的语气里没有责备，于是${he}匆匆离去，`);
			if (eventSlave.dick > 6) {
				r.push(`monstrous cock dangling.`);
			} else if (eventSlave.balls > 4) {
				r.push(`big balls dangling.`);
			} else if (eventSlave.bellyFluid >= 5000 || eventSlave.weight > 95) {
				r.push(`big belly jiggling.`);
			} else if (eventSlave.belly >= 5000) {
				r.push(`以${his}肿胀的肚子所允许的最快速度。`);
			} else if ((eventSlave.boobsImplant / eventSlave.boobs) >= .60) {
				r.push(`fake tits bouncing.`);
			} else if (eventSlave.butt > 4) {
				r.push(`${his} 硕大的臀部晃动着。`);
			} else if (eventSlave.boobs > 2000) {
				r.push(`udders jiggling.`);
			} else {
				r.push(`给你一个很好的视角，看着 ${his} 裸露的臀部。`);
			}
			r.push(`${He}很快回来了，穿着${his}得体的${clothesDesc}。`);
			r.push(`你告诉 ${him}，你喜欢 ${he} 的外表，还说 ${he} 很漂亮。${He} 没料到会收到如此直白的赞美，于是`);
			if (canSee(eventSlave)) {
				r.push(`${his} ${App.Desc.eyesColor(eventSlave)} 向下瞥向`);
			} else {
				r.push(`${he} faces`);
			}
			r.push(`当 ${he} 脸红时，在地上停留片刻。`, Spoken(eventSlave, `“谢、谢谢你，${Master}，”`), `${he} stutters.`);
			App.Events.addParagraph(frag, r);
			r = [];

			r.push(`你补充说，${he}看起来如此诱人，${he}最好把${his}弄得干干净净`);
			r.push(`${clothesDesc}又脱掉了，因为`);
			if (canDoVaginal(eventSlave) && eventSlave.vagina !== 0) {
				r.push(`you're going to`);
				if (V.PC.dick) {
					r.push(`fuck`);
					r.push(VCheck.Vaginal(eventSlave, 1));
				} else {
					r.push(`trib`);
					seX(eventSlave, "vaginal", V.PC, "vaginal");
					if (V.PC.dick === 0) {
						tryKnockMeUp(eventSlave, 10, 0, V.PC);
					}
					if (eventSlave.dick === 0) {
						tryKnockMeUp(V.PC, 5, 0, eventSlave);
					}
				}
				r.push(`${him} senseless.`);
			} else if (canDoAnal(eventSlave) && eventSlave.anus !== 0) {
				if (eventSlave.prostate) {
					r.push(`你将fuck ${his} 的屁股直到 ${he} 精液射出。`);
				} else {
					r.push(`你马上就要fuck ${his}的屁股。`);
				}
				r.push(VCheck.Anal(eventSlave, 1));
			} else {
				r.push(`${he}'s going to`);
				if (V.PC.dick) {
					r.push(`吮吸你的阴茎直到你将 ${him} 涂满精液。`);
					seX(eventSlave, "oral", V.PC, "penetrative");
				} else {
					r.push(`舔你，直到${he}让你淫水顺着${his}的下巴流下。`);
					seX(eventSlave, "oral", V.PC, "vaginal");
				}
			}
			r.push(`${He} 对突然的淫秽行为咯咯笑，又迅速脱光衣服，被称赞后 <span class="devotion inc"> 急于被使用。</span>`);
			App.Events.addParagraph(frag, r);
			eventSlave.devotion += 5;
			return frag;
		}

		function bikini() {
			$(artDiv).empty();
			App.Events.drawEventArt(artDiv, eventSlave, "a string bikini");
			const belly = bellyAdjective(eventSlave);

			r = [];
			r.push(`你告诉 ${him}，衣柜的分拣系统会给 ${him} 展示一套新服装，仅限今天。${He} 得去试穿一下然后马上回来，看看合不合身。`);
			r.push(Spoken(eventSlave, `"Thanks, ${Master}!"`), `${he} ${say}灿烂地笑着，匆匆赶去看${him}会得到什么。${He}也许是个奴隶，也是个${desc}，但各地的${girl}都爱试穿新衣服。当${he}回来时，${He}隆重登场，转着圈炫耀。${He}穿着一套极其简短的系带比基尼。上衣并非用布片遮住${his}乳头，而是用细带在周围围成三角形，勾勒出它们却不加遮盖。下装前面只有一根细带，`);
			if (eventSlave.dick) {
				r.push(`它看上去相当可怜又孤单，被${his}的阴茎挤到一旁。`);
			} else if (eventSlave.balls > 2 && eventSlave.scrotum > 0) {
				r.push(`使${his}的睾丸向两侧溢出。`);
			} else if (eventSlave.labia) {
				r.push(`并且被${his}那丰厚的阴唇完全包裹。`);
			} else {
				r.push(`它几乎要消失在${his}的阴唇里。`);
			}
			r.push(Spoken(eventSlave, `"这感觉好热，${Master}，"`), `${he} ${say}s, and`);
			if (eventSlave.fetishKnown && eventSlave.fetish === "humiliation") {
				r.push(`可爱地红了脸。${He}抬头看着你，`);
				if (canSee(eventSlave)) {
					r.push(`sees`);
				} else {
					r.push(`feels`);
				}
				r.push(`你盯着${him}的样子，让${his}低下头，脸更红了。`);
			} else if (eventSlave.fetishKnown && eventSlave.fetish === "buttslut") {
				r.push(`再次转过身来，微微弯下腰，翘起${his}臀部，炫耀着${his}两瓣臀肉间的那根细绳完全遮掩不住${his}的模样`);
				if (eventSlave.anus > 2) {
					r.push(`huge soft asspussy.`);
				} else if (eventSlave.anus > 1) {
					r.push(`nice butthole.`);
				} else {
					r.push(`tight little anus.`);
				}
			} else if (eventSlave.fetishKnown && eventSlave.fetish === "boobs") {
				r.push(`bounces ${his}`);
				if (eventSlave.boobsImplant) {
					r.push(`fake tits.`);
				} else if (eventSlave.boobs > 8000) {
					r.push(`earth-shattering tits.`);
				} else if (eventSlave.boobs > 2000) {
					r.push(`huge boobs.`);
				} else if (eventSlave.boobs > 400) {
					r.push(`boobs.`);
				} else {
					r.push(`petite chest.`);
				}
				r.push(`咯咯笑着，${he} 跳得更欢了，${his} 的乳头从 ${his} 的顶部露了出来，尽管并不明显。`);
			} else if (eventSlave.fetishKnown && eventSlave.fetish === "pregnancy" && eventSlave.bellyPreg >= 1500) {
				r.push(`并试图将丝带拉过 ${his} 的腹部。但没过多久，它们又迅速滑回到 ${belly} 头顶的两侧，惹得怀孕的妓女咯咯笑了起来。`);
			} else if (eventSlave.assignment === Job.WHORE || eventSlave.assignment === Job.PUBLIC) {
				r.push(`悄悄把手伸到${his}腰间的细绳下，把${his}的臀部往上拉`);
				if (eventSlave.vagina !== -1) {
					r.push(`直到${his}双腿之间的绳子被拉进${his}女阴的入口。`);
				} else {
					r.push(`并侧过身来展现 ${his} 的臀部。`);
				}
				if (eventSlave.assignment === Job.WHORE) {
					r.push(Spoken(eventSlave, `“那些家伙会为这个掏钱的，”`));
				} else {
					r.push(Spoken(eventSlave, `"男人们会排队来和你发生关系，"`));
				}
				r.push(`${he} giggles.`);
			} else {
				r.push(`微微弹跳着，微笑着。`, Spoken(eventSlave, `"我基本上是赤裸的，"`), `${he} giggles.`);
				r.push(Spoken(eventSlave, `"今天会很有趣。其他的${girl}s会嫉妒你想让我看起来这么放荡。我爱你，${Master}。"`));
			}
			r.push(`${He}'s happy you indulged ${him}, and <span class="trust inc">satisfied that you think ${he}'s cute</span> enough to have around (practically) nude.`);
			eventSlave.trust += 5;
			return r;
		}

		function straps() {
			$(artDiv).empty();
			App.Events.drawEventArt(artDiv, eventSlave, "uncomfortable straps");
			const belly = bellyAdjective(eventSlave);
			r = [];

			r.push(`你告诉 ${him}，衣柜的分拣系统会给 ${him} 展示一套新服装，仅限今天。${He} 得去试穿一下然后马上回来，看看合不合身。`);
			r.push(Spoken(eventSlave, `"Thanks, ${Master}!"`), `${he} ${say}灿烂地笑着，匆匆离开去看看${him}有什么在等着。${He}也许是个奴隶，是个${desc}，但各地的${girl}都爱试穿新衣服。${He}这么热情是不对的。${He}顺从地回来了，身上穿着一套形状大致像比基尼、却残酷地不舒服的皮带，比基尼紧得多，也束缚得多。这完全不是${he}所期待的，但${he}已尽了${his}最大的努力服从。${He}的<span class="trust dec">把${his}自己的皮带往下勒</span>，直到几乎勒断血液循环，显然是为了取悦你。你问${him}，${he}觉得${his}这套装扮怎么样。`);
			r.push(Spoken(eventSlave, `“这很好，${Master}，”`), `${he} ${say}，但 ${he} 听起来有点难过。`);
			if (eventSlave.fetishKnown && eventSlave.fetish === "humiliation") {
				r.push(Spoken(eventSlave, `"我只是个毫无价值的受辱妓女。我喜欢在这种情况下在我的洞口戴上钢环，"`), `${he} adds.`);
			} else if (eventSlave.fetishKnown && eventSlave.fetish === "buttslut") {
				r.push(`${He}转身把${his}屁眼展示给你看，一个钢环撑开${his}臀瓣，让它保持敞开、毫无防备。`);
				r.push(Spoken(eventSlave, `我知道我的后穴是我身上最好的地方，`), `${he} adds.`);
			} else if (eventSlave.fetishKnown && eventSlave.fetish === "boobs") {
				r.push(`${He}尽${his}最大努力挺起${his}胸膛，使带子吱嘎作响。`);
				r.push(Spoken(eventSlave, `"我知道我，我只是，只是两个乳房，"`), `${he} adds.`);
			} else if (eventSlave.fetishKnown && eventSlave.fetish === "pregnancy" && eventSlave.bellyPreg >= 1500) {
				r.push(`${He}尽${his}最大努力挺出${his} ${belly}的肚子，让带子发出不祥的吱嘎声。`);
				r.push(Spoken(eventSlave, `"我知道我，我只是，只是个生育机器，"`), `${he} adds.`);
			} else if (eventSlave.assignment === Job.WHORE || eventSlave.assignment === Job.PUBLIC) {
				r.push(`${He} 垂下 ${his} 的头。`);
				r.push(Spoken(eventSlave, `"我觉得自己只是一个无用的 ${eventSlave.assignment === Job.WHORE ? `whore` : `bitch`},"`), `${he} adds.`, Spoken(eventSlave, `"Guess I am."`));
			} else {
				r.push(`${He} 指向箍住${his}孔洞、使其毫无防备的钢环。`);
				r.push(Spoken(eventSlave, `"我知道我只是一个一堆阴道的妓女，"`), `${he} adds.`);
			}
			r.push(`${He} 听起来像是 ${he} 正试图说服 ${himself}，但 ${his} <span class="devotion inc">屈辱并非假装。</span>`);
			eventSlave.devotion += 5;
			eventSlave.trust -= 5;
			return r;
		}
	}
};
