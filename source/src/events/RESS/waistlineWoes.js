App.Events.RESSWaistlineWoes = class RESSWaistlineWoes extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				canHear,
				canWalk,
				hasAnyArms,
				hasAnyLegs,
				s => s.devotion > 20 && s.devotion <= 50,
				s => s.trust > 20 && s.trust <= 50,
				s => s.weight > 20 && s.weight <= 30,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, hers, him, himself, girl
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);

		App.Events.drawEventArt(node, eventSlave);

		let t = [];
		t.push(App.UI.DOM.slaveDescriptionDialog(eventSlave));
		t.push(`过去半小时一直在你办公室前的走廊里来回踱步，显然陷入了沉思。虽然${he}此刻无处可去，但这已经开始妨碍你的工作，于是你把${him}叫进来弄清事情原委。`);
		App.Events.addParagraph(node, t);

		t = [];
		if (canTalk(eventSlave)) {
			t.push(`"${Master}," ${he} mumbles,`);
			t.push(Spoken(eventSlave, `“我看起来是不是重了一点？”`));
		} else {
			t.push(`${He}朝${his}的中部比划着，然后`);
		}
		switch (eventSlave.clothes) {
			case "a slutty maid outfit":
			case "a nice maid outfit":
			case "a military uniform":
			case "a schutzstaffel uniform":
			case "a slutty schutzstaffel uniform":
			case "a mounty outfit":
			case "lederhosen":
			case "a red army uniform":
			case "a police uniform":
			case "battlearmor":
			case "Imperial Plate":
			case "a biyelgee costume":
			case "battledress":
			case "a gothic lolita dress":
			case "a hanbok":
				if (canTalk(eventSlave)) {
					t.push(Spoken(eventSlave, `"这套衣服腰部感觉有点紧，我觉得上周还挺合身的……"`));
					t.push(He);
				}
				t.push(`整理${his}的衣服，明显感到不自在。`);
				break;
			case "a cheerleader outfit":
			case "cutoffs and a t-shirt":
			case "a slutty outfit":
			case "conservative clothing":
			case "a nice nurse outfit":
			case "a bimbo outfit":
			case "stretch pants and a crop-top":
			case "a schoolgirl outfit":
			case "leather pants and a tube top":
			case "a t-shirt":
			case "a t-shirt and thong":
			case "a t-shirt and panties":
			case "sport shorts and a t-shirt":
			case "a t-shirt and jeans":
			case "a cardigan":
			case "a streetwear outfit":
			case "a turtleneck and miniskirt":
				if (canTalk(eventSlave)) {
					t.push(Spoken(eventSlave, `“这衣服感觉比我记得的更紧了，我是说，看看我都有多少肉溢出来了……”`));
					t.push(He);
				}
				t.push(`捏了捏${his}的肚子，显然抓住了比${he}想抓的更多的${himself}。`);
				break;
			case "a huipil":
			case "a chattel habit":
			case "harem gauze":
			case "a slutty nurse outfit":
			case "a burkini":
				if (canTalk(eventSlave)) {
					t.push(Spoken(eventSlave, `"我感觉好暴露，好像这个以前能遮住我更多地方……"`));
					t.push(He);
				}
				t.push(`拉扯着${his}的衣服，显然很不自在。`);
				break;
			case "a slutty qipao":
			case "a halter top dress":
			case "an evening dress":
			case "a ball gown":
			case "a long qipao":
			case "a mini dress":
			case "a maternity dress":
			case "a courtesan dress":
			case "a Santa dress":
			case "a slave gown":
			case "a cocktail dress":
			case "an ice queen outfit":
			case "a magical girl costume":
			case "a sundress":
			case "a wedding dress":
			case "an armored dress":
				if (canTalk(eventSlave)) {
					t.push(Spoken(eventSlave, `“我发誓上周还合身，可现在我觉得自己像根香肠……”`));
					t.push(He);
				}
				t.push(`拉扯着${his}的连衣裙，显然很不自在。`);
				break;
			case "attractive lingerie":
			case "kitty lingerie":
			case "attractive lingerie for a pregnant woman":
				if (canTalk(eventSlave)) {
					t.push(Spoken(eventSlave, `"这件内衣到处都感觉紧，我觉得上周还挺合身的……"`));
					t.push(He);
				}
				t.push(`整理${his}的内裤，明显感到不自在。`);
				break;
			case "a succubus outfit":
			case "a fallen nuns habit":
			case "a dirndl":
			case "a leather outfit":
			case "an eastern european outfit":
			case "a valkyrie outfit":
			case "a baroque dress":
				if (canTalk(eventSlave)) {
					t.push(Spoken(eventSlave, `"我发誓上周我还能把这系上的……"`));
					t.push(He);
				}
				t.push(`捏了捏${his}的肚子，显然抓住了比${he}想抓的更多的${himself}。`);
				break;
			case "slutty business attire":
			case "Western clothing":
			case "nice business attire":
			case "a confederate army uniform":
			case "a button-up shirt and panties":
			case "a button-up shirt":
			case "a country outfit":
				if (canTalk(eventSlave)) {
					t.push(Spoken(eventSlave, `"我记得上周这还明明合身的，可现在……"`));
					t.push(He);
				}
				t.push(`试图扣上 ${his} 的上衣，随后叹了口气放弃了。`);
				break;
			case "a toga":
				if (canTalk(eventSlave)) {
					t.push(Spoken(eventSlave, `"这感觉好紧，我是说，看看我都被挤出来多少了……"`));
					t.push(He);
				}
				t.push(`整理${his}的托加袍，明显感到不自在。`);
				break;
			case "restrictive latex":
				if (canTalk(eventSlave)) {
					t.push(Spoken(eventSlave, `"我知道它本该很紧，可我感觉自己像根香肠……"`));
					t.push(He);
				}
				t.push(`拉扯着紧绷的乳胶，显然因意图之外的原因而感到不适。`);
				break;
			case "a penitent nuns habit":
				if (canTalk(eventSlave)) {
					t.push(Spoken(eventSlave, `"我知道它本该很紧，可我感觉自己像根香肠……"`));
					t.push(He);
				}
				t.push(`小心翼翼地拉扯 ${his} 粗糙的修女服，显然不舒服的原因不只是摩擦。`);
				break;
			case "a scalemail bikini":
				if (canTalk(eventSlave)) {
					t.push(Spoken(eventSlave, `"这感觉好紧，我是说，看看我都被挤出来多少了……"`));
					t.push(He);
				}
				t.push(`拨弄着 ${his} 的鳞甲，显然很不自在。`);
				break;
			case "clubslut netting":
				if (canTalk(eventSlave)) {
					t.push(Spoken(eventSlave, `"这感觉好紧，我是说，看看我有多少都溢到外面来了……"`));
					t.push(He);
				}
				t.push(`戳着从网眼里鼓出来的肉，显然很不自在。`);
				break;
			case "spats and a tank top":
			case "a comfortable bodysuit":
			case "a latex catsuit":
			case "a cybersuit":
			case "a tight Imperial bodysuit":
			case "a kimono":
			case "a burqa":
			case "an oversized t-shirt and boyshorts":
			case "an oversized t-shirt":
			case "a sweater":
			case "a sweater and cutoffs":
			case "a sweater and panties":
			case "a nice pony outfit":
			case "a slutty pony outfit":
			case "a hijab and abaya":
			case "a niqab and abaya":
			case "a klan robe":
			case "a slutty klan robe":
			case "a hijab and blouse":
				if (canTalk(eventSlave)) {
					t.push(Spoken(eventSlave, `“这套衣服暴露我的地方比我记得的要多，而且我发誓上周我可没这么鼓……”`));
					t.push(He);
				}
				t.push(`戳了戳${his}的肚子，显然怀疑${himself}。`);
				break;
			case "an apron":
			case "overalls":
			case "overalls and flannel":
			case "a monokini":
			case "a babydoll":
				if (canTalk(eventSlave)) {
					t.push(Spoken(eventSlave, `“我有太多肉从里面露出来了，而且我很确定这不是洗缩水了……”`));
					t.push(He);
				}
				t.push(`捏了捏${his}的肚子，显然抓住了比${he}想抓的更多的${himself}。`);
				break;
			case "a bunny outfit":
			case "a leotard":
			case "a one-piece swimsuit":
				if (canTalk(eventSlave)) {
					t.push(Spoken(eventSlave, `"我有好多都从里面凸出来了，我发誓上周还正合适……"`));
					t.push(He);
				}
				t.push(`捏着${his}衣服周围露出的赘肉，显然对此感到烦恼。`);
				break;
			case "a slutty magical girl costume":
				if (canTalk(eventSlave)) {
					t.push(Spoken(eventSlave, `"我不记得它陷进我身体里这么深……还有这道褶？一直都在那儿吗？"`));
					t.push(He);
				}
				t.push(`将${his}的手沿着${his}的紧身衣往下滑，显然对${he}的感受感到不安。`);
				break;
			case "a superhero outfit":
				if (canTalk(eventSlave)) {
					t.push(Spoken(eventSlave, `"我知道它本该很紧，可我感觉自己像根香肠……"`));
					t.push(He);
				}
				t.push(`拽了拽${his}的紧身连体衣，显然对暴露程度感到不自在。`);
				break;
			case "a red priestess outfit":
			case "a coat and corset":
				if (canTalk(eventSlave)) {
					t.push(Spoken(eventSlave, `“这个应该能合上吧？那为什么就是合不拢……”`));
					t.push(He);
				}
				t.push(`把${his}的衣服拉拢，随后又任其敞开，显然十分痛苦。`);
				break;
			default:
				if (canTalk(eventSlave)) {
					t.push(Spoken(eventSlave, `我感觉上周我还没这么柔软……`));
					t.push(He);
				}
				t.push(`捏了捏${his}的肚子，显然抓住了比${he}想抓的更多的${himself}。`);
		}
		t.push(`${SlaveTitle(eventSlave)}是`);
		if (eventSlave.diet === "fattening") {
			t.push(`是故意被养胖的，所以这对${him}来说实在不该感到意外。`);
		} else if (eventSlave.behavioralFlaw === "gluttonous") {
			t.push(`出了名的压力性进食者，所以也许又有人偷偷吃东西了。`);
		} else if (eventSlave.behavioralFlaw === "anorexic") {
			t.push(`一个已知的厌食症患者，所以${he}很可能反应过度了。`);
		} else {
			t.push(`确实有点胖乎乎的，所以也许现在是掌控局面的好时机。`);
		}
		App.Events.addParagraph(node, t);

		App.Events.addResponses(node, [
			new App.Events.Result(`是`, uFatGirl),
			new App.Events.Result(`否`, uThinGirl),
			new App.Events.Result(`鼓励${him}变得更大`, encourage),
			new App.Events.Result(`把${him}送到健身房`, gym),
			(canDoAnal(eventSlave) || canDoVaginal(eventSlave))
				? new App.Events.Result(`帮${him}消耗一些卡路里`, sex, virginityWarning())
				: new App.Events.Result(),
			/* ((eventSlave.toyHole === "dick" || V.policies.sexualOpenness === 1) && canPenetrate(eventSlave) && (eventSlave.belly + V.PC.belly < 5000) && ((eventSlave.height >= V.PC.height * 1.5) || eventSlave.muscles > 70))
				? new App.Events.Result(`带${him}去慢跑`, jogging, "此选项会穿透你")
				: new App.Events.Result(),*/
			new App.Events.Result(`以${his}方式将${him}送走`, shoo),
		]);

		function virginityWarning() {
			if (V.PC.dick > 0) {
				if (canDoVaginal(eventSlave) && (eventSlave.vagina === 0)) {
					return `此选项将夺走${his}的童贞`;
				} else if (!canDoVaginal(eventSlave) && canDoAnal(eventSlave) && (eventSlave.anus === 0)) {
					return `此选项将剥夺 ${his} 的肛门处女膜`;
				}
			}
			return null;
		}

		function uFatGirl() {
			let t = [];
			if ((eventSlave.diet === "fattening" || eventSlave.dietMilk > 0) && eventSlave.intelligence + eventSlave.intelligenceImplant > 15) {
				if (canTalk(eventSlave)) {
					t.push(Spoken(eventSlave, `“所以节食效果不错，${Master}？我想那挺好。我只是有点惊讶你这么诚实；人们通常会回避那个问题或者干脆撒谎。”`));
				} else {
					t.push(`${He}微笑着解释说，${he}知道你想让${him}变得更丰满，而且${he}接受这一点，但对你在这种问题上如此坦诚感到惊讶。`);
				}
				t.push(`${He} 离开你的办公室时<span class="trust inc">稍微更信任了些</span>，尽管其生命如今已完全不在自己掌控之中。`);
				eventSlave.trust++;
			} else if (eventSlave.behavioralFlaw === "gluttonous") {
				if (canTalk(eventSlave)) {
					t.push(`${His} 眼眶开始泛泪，${he} 强忍着不抽泣。`);
					t.push(Spoken(eventSlave, `"可是……我忍不住，你为什么要那么说？"`));
					t.push(`${He} 彻底崩溃，匆匆逃离你的视线，多半是去食堂了，浑身在不该晃的地方乱颤。`);
				} else {
					t.push(`${His}的眼眶开始湿润，${he}强忍着不抽泣，但${he}很快失了镇定，匆匆避开你的目光，大概是去了食堂。`);
				}
				t.push(`${He}可能已经<span class="trust dec">哭着跑出了你的办公室，</span>但${he}很快就会想明白，重要的只是<span class="devotion inc">你的判断，而不是${hers}。</span>尤其是当${he}意识到由此产生的压力性进食只会让<span class="lime">把${him}撑得更鼓时。</span>`);
				eventSlave.devotion += 7;
				eventSlave.trust -= 5;
				eventSlave.weight += 5;
			} else if (eventSlave.behavioralFlaw === "anorexic") {
				if (canTalk(eventSlave)) {
					t.push(Spoken(eventSlave, `“我太恶心了，${Master}，我很高兴你也这么觉得。我还以为你肯定会骗我……抱歉浪费了你的时间。”`));
					t.push(He);
				} else {
					t.push(`${His}听到你的${canHear(eventSlave) ? "words" : "affirmation"}后脸色缓和下来。看来你对${him}说了${he}想听的话${!canHear(eventSlave) ? ", so to speak" : ""}。${He}向${his}道谢，然后`);
				}
				t.push(`带着<span class="devotion inc">稍微增加的信心</span>离开你的办公室，相信${his} ${getWrittenTitle(eventSlave)}。`);
				eventSlave.devotion += 5;
			} else {
				if (canTalk(eventSlave)) {
					t.push(`${His} 眼眶开始泛泪，${he} 强忍着不抽泣。`);
					t.push(Spoken(eventSlave, `"可是……可是……我不是……你为什么这么说？"`));
					t.push(`${He}彻底垮掉，匆忙逃离你的视线，浑身不该晃动的地方都在乱颤。`);
				} else {
					t.push(`${His}的眼眶开始湿润，${he}努力忍住不抽泣，但${he}很快就失去镇定，匆忙躲开你的目光。`);
				}
				t.push(`${He}可能已经<span class="trust dec">哭着跑出了你的办公室，</span>但${he}很快就会想明白，重要的只是<span class="devotion inc">你的判断，而不是${hers}。</span>`);
				eventSlave.devotion += 5;
				eventSlave.trust -= 5;
			}
			return t;
		}

		function uThinGirl() {
			let t = [];
			if ((eventSlave.diet === "fattening" || eventSlave.dietMilk > 0) && eventSlave.intelligence + eventSlave.intelligenceImplant > 15) {
				if (canTalk(eventSlave)) {
					t.push(Spoken(eventSlave, `"我知道你想让我增重，${Master}，所以你不用顾忌我的感受。不过，这心意挺好的。"`));
				} else {
					t.push(`${He}皱起眉头，随后解释说，${he}知道你想要${him}更丰满，而且${he}接受了这一点，但确实很领情。`);
				}
				t.push(`对于一个被迫增重的人来说，${He}离开你的办公室时<span class="devotion inc">心情不错</span>。`);
				eventSlave.devotion++;
			} else if (eventSlave.behavioralFlaw === "gluttonous") {
				if (canTalk(eventSlave)) {
					t.push(Spoken(eventSlave, `“没关系的${Master}，你不用骗我。我知道这是我的错，但谢谢你试着让我振作起来。”`));
				} else {
					t.push(`${He}皱了皱眉，随后解释说${he}的${his}体重只能怪${himself}，但还是很领情。`);
				}
				t.push(`${He} 几乎不费吹灰之力，<span class="devotion inc">心情愉快地</span> 离开了你的办公室。`);
				eventSlave.devotion++;
			} else if (eventSlave.behavioralFlaw === "anorexic") {
				if (canTalk(eventSlave)) {
					t.push(Spoken(eventSlave, `"别骗我了，${Master}！你真以为我不知道自己是一头臃肿的肥猪吗？！"`));
				} else {
					t.push(`${His}的脸扭曲成凶狠的瞪视；看来你说错了话。`);
				}
				t.push(`${He}<span class="devotion dec">哭着跑出了你的办公室。</span>很可能${he}会<span class="trust dec">对你的回应反复琢磨</span>一段时间。`);
				eventSlave.devotion -= 10;
				eventSlave.trust -= 10;
			} else {
				t.push(`当然，${he}没有长胖。${He}琢磨了一下你的回答，然后才答道`);
				if (canTalk(eventSlave)) {
					t.push(`"Thank you, ${Master}"`);
				} else {
					t.push(`with a smile`);
				}
				t.push(`并带着<span class="devotion inc">欢快的步伐${his}离开你的办公室。</span>危机已解除。`);
				eventSlave.devotion++;
			}
			return t;
		}

		function encourage() {
			let t = [];
			t.push(`${He}愣愣地站在那里，不知道该如何回应如此大胆的声明。当你邀请${him}在接下来一周都和你一起在食堂吃午饭时，${He}更加不确定了。你想要丰满的，而${he}的样子勉强接近。`);
			if (eventSlave.behavioralQuirk === "insecure") {
				t.push(`${He} <span class="devotion inc">很享受</span>你看着${him}往${himself}里塞东西，并在你测量${his}腰围的进展时因喜悦而颤抖。到周末时，你欣赏到了${his} <span class="lime">新长出的肚子晃动着</span>的可爱景象，此时${he}正经过你的办公室。`);
				eventSlave.weight += 10;
			} else if (eventSlave.behavioralFlaw === "gluttonous") {
				t.push(`${He} <span class="devotion inc">非常享受</span>被允许为了取悦你而往${his}嘴里塞满食物，哪怕这一周里你的午餐都受到威胁。然而结果无可否认，当一切结束时，你尽情欣赏着<span class="lime">胖乎乎的 ${girl}</span>晃动着经过你办公室的景象。`);
				eventSlave.weight += 20;
			} else if (eventSlave.behavioralFlaw === "anorexic") {
				t.push(`${He} <span class="devotion inc">很感激有人陪自己吃午饭，</span>但这并不是你和${him}一起吃饭的真正原因。虽然${he}并没有真正增重，但你忍不住注意到${he}这一整周都没有把${his}食物吐出来。<span class="lime">你让${him}摆脱了${his}进食障碍！</span>`);
				eventSlave.behavioralFlaw = "none";
			} else {
				t.push(`${He}这一周都<span class="devotion inc">顺从地</span>为你吃东西。然而，看到结果时你并不失望；当你牢牢抓住${his} <span class="lime">柔软的肚子</span>时，你也不失望。${He}可能仍有其他隐藏的问题，但这不再是其中之一，至少目前如此。`);
				eventSlave.weight += 10;
			}
			if (eventSlave.behavioralQuirk === "insecure" || eventSlave.behavioralFlaw === "gluttonous") {
				eventSlave.devotion += 5;
			} else {
				eventSlave.devotion += 3;
			}
			return t;
		}

		function gym() {
			let t = [];
			t.push(`${His} 面露 ${eventSlave.behavioralQuirk === "fitness" ? "brightens" : "sours"}，因为你吩咐 ${him} 把 ${his} 空闲时间花在跑步机上，如果 ${he} 对此如此介意的话，`);
			if (eventSlave.behavioralQuirk === "fitness") {
				t.push(`到周末时，${he}的<span class="devotion inc">心情极好。</span>`);
			} else {
				t.push(`但到了周末，${he}就改口了。`);
			}
			t.push(`不仅 ${he} 比 ${his} 的期望 <span class="lime"> 小了好几个尺码 </span>，而且 ${he} <span class="trust inc">看起来和摸起来都很棒，</span> 让 ${he} 忍不住 <span class="devotion inc">炫耀</span>，当 ${he} 昂首走过你的办公室时。`);
			if (eventSlave.behavioralQuirk === "fitness") {
				eventSlave.devotion += 10;
				eventSlave.trust += 10;
			} else {
				eventSlave.devotion += 5;
				eventSlave.trust += 5;
			}
			eventSlave.weight -= 10;
			return t;
		}

		function sex() {
			let frag = document.createDocumentFragment();
			let t = [];
			t.push(`${He}'……的失望，但当你继续说下去、暗示有办法开始解决问题时，那失望很快又化为希望。 ${He} just needs some exercise; to shed off those pounds with some hard physical work. The couch, you think aloud, will do perfectly, as you move around your desk to stretch out on the inviting surface, hands linked behind your head in a powerful display of your body. It's enough to make ${him} press ${his} 大腿并拢，但你并没有伸手去 ${him}${V.PC.dick === 0 ? ", a strap-on," : ""} or even your clothing. You let ${him} 在表明意图之前，再苦恼纠结一会儿吧; if ${he} 想要消耗卡路里，那就应该 ${him} that does all the work.`);
			App.Events.addParagraph(frag, t);

			t = [];
			if (eventSlave.behavioralQuirk === "fitness") {
				t.push(`${He}眼前一亮，立刻领会，会意地点了点${his}的头`);
				if (V.PC.dick === 0) {
					t.push(`在迅速 ${App.Data.clothes.get(eventSlave.clothes).exposure <= 3 ? `shedding ${his} clothes and` : ""} 检索到合适的 dildo，迫不及待地开始锻炼。`);
				} else {
					t.push(`${App.Data.clothes.get(eventSlave.clothes).exposure <= 3 ? "before" : ""} 迅速 ${App.Data.clothes.get(eventSlave.clothes).exposure <= 3 ? `shedding ${his} clothes` : ""}，渴望这场锻炼。`);
				}
			} else {
				t.push(`${He} 很快领会，理解地点着 ${his} 头`);
				if (V.PC.dick === 0) {
					t.push(`在 ${App.Data.clothes.get(eventSlave.clothes).exposure <= 3 ? `shedding ${his} clothes and` : ""} 正在获取合适的 dildo，很高兴有这个机会。`);
				} else {
					t.push(`${App.Data.clothes.get(eventSlave.clothes).exposure <= 3 ? `before shedding ${his} clothes` : ""}，很高兴有这个机会。`);
				}
			}
			t.push(`${His}的臀部贴紧你的，挑逗地摆动着，同时${he}装模作样地为你脱衣。${His}的手指光滑`);
			if (V.PC.dick === 0) {
				t.push(`环绕你的臀部，将带子系在你抬起的屁股下方和周围`);
				if (V.PC.butt <= 3) {
					t.push(`ass,`);
				} else if (V.PC.butt <= 4) {
					t.push(`with some effort,`);
				} else {
					t.push(`with a struggle,`);
				}
				t.push(`调整连接着的玩具`);
			} else {
				t.push(`在抽出并抽动它之前，抚摸你的半硬的阴茎`);
			}
			t.push(`直到它高高挺立，准备好让${him}张开${his}双腿跨坐上去。`);
			if (eventSlave.behavioralQuirk === "fitness") {
				t.push(`${He} barely hesitates`);
			} else {
				t.push(`${He}踌躇了片刻`);
			}
			t.push(`在${he}沉入${his}之前`);
			if (canDoVaginal(eventSlave)) {
				t.push(`pussy`);
			} else {
				t.push(`asshole`);
			}
			t.push(`呻吟着向下坐到那根硬挺的肉棒上，几乎立刻又抬起身，开始猛烈地`);
			if (canDoVaginal(eventSlave)) {
				if (eventSlave.vagina === 0) {
					t.push(`步调，尽管片刻之前还是 <span class="lime">处女</span>。`);
				} else {
					t.push(`pace.`);
				}
				t.push(VCheck.Vaginal(eventSlave, 1));
			} else {
				if (eventSlave.anus === 0) {
					t.push(`步调，尽管片刻之前还是 <span class="lime">处女</span>。`);
				} else {
					t.push(`pace.`);
				}
				t.push(VCheck.Anal(eventSlave, 1));
			}
			App.Events.addParagraph(frag, t);

			t = [];
			t.push(`骑乘确实很累，尤其是如果你不提供任何帮助。没有手扶在${his}的胯部来稳住${him}，${his}的手${hasBothArms(eventSlave) ? "s" : ""}便放到了你的`);
			if (V.PC.belly < 5000) {
				if (V.PC.boobs < 300) {
					t.push(`chest,`);
				} else if (V.PC.boobs >= 300) {
					t.push(`tits,`);
				} else {
					t.push(`stomach,`);
				}
			} else {
				if (V.PC.bellyPreg > 2000 || V.PC.bellyImplant > 2000) {
					t.push(`gravid swell,`);
				} else {
					t.push(`塞满 ${V.PC.inflationType} 的肚子，`);
				}
			}
			t.push(`手指蜷缩着，随着${his}的高潮临近，一个欣喜的${canTalk(eventSlave) ? "shout" : "shudder"}`);
			if (eventSlave.balls !== 0) {
				t.push(`and a`);
				if (eventSlave.prostate === 3) {
					t.push(`flood of cum`);
				} else if (eventSlave.prostate === 2) {
					t.push(`splatter of cum`);
				} else if (eventSlave.prostate === 1) {
					t.push(`splurt of cum`);
				} else {
					t.push(`dribble of fluid`);
				}
			}
			t.push(`宣布它。${He}的`);
			if (eventSlave.behavioralQuirk === "fitness") {
				t.push(`因这股冲动而有点恍惚，但你挺动腰胯，让 ${him} 知道 ${he} 还没结束。欣喜地，`);
			} else {
				t.push(`因用力而喘息，但你一挺腰便告知${him}${he}还没结束。这次没那么猛烈快速，但`);
			}
			t.push(`${he} 卖力地 ${himself}，只是偶尔停下来发出越来越疲惫的喘息和呻吟，每次都让你的沙发 ${eventSlave.balls !== 0 && eventSlave.prostate !== 0 ? "and clothing" : ""} 沾满混合的体液。直到 ${his} 双腿再也支撑不住 ${him}，${his} 髋部几乎动弹不得，你才让 ${him} 停下，欣赏这个汗流浃背、筋疲力尽的奴隶瘫在你身上`);
			if (V.PC.belly < 5000) {
				t.push(`胸口。`);
			} else {
				t.push(`腹部。`);
			}
			App.Events.addParagraph(frag, t);

			t = [];
			t.push(`你在把${him}抱起前伸了个懒腰，`);
			if (V.PC.belly < 10000) {
				t.push(`carrying`);
			} else {
				t.push(`coaxing`);
			}
			t.push(`${him} 到淋浴间把 ${him} 清洗干净，在结束前再挑逗出 ${him} 的一次高潮作为奖赏。当你把 ${him} 放到干净的垫子上时，${His} 的微笑疲惫却 <span class="devotion inc">欣喜</span>，<span class="trust inc">高兴</span> 于 ${he}`);
			if (eventSlave.behavioralQuirk === "fitness") {
				t.push(`得到了如此棒的锻炼，`);
			} else {
				t.push(`做得真不错，`);
			}
			t.push(`在昏睡过去之前。${He}在${he}回来之前该小睡一会儿`);
			switch (eventSlave.assignment) {
				case Job.REST:
					t.push(`the dorm,`);
					break;
				case Job.HOUSE:
					t.push(`${his} chores,`);
					break;
				case Job.MILKED:
					t.push(`getting milked,`);
					break;
				case Job.PUBLIC:
					t.push(`${his} slutting,`);
					break;
				case Job.FUCKTOY:
					t.push(`servicing you,`);
					break;
				case Job.WHORE:
					t.push(`selling ${himself},`);
					break;
				case Job.CLASSES:
					t.push(`studying,`);
					break;
				case Job.CONFINEMENT:
					t.push(`${his} solitude,`);
					break;
				case Job.GLORYHOLE:
					t.push(`being used,`);
					break;
				case Job.SUBORDINATE:
					t.push(`serving ${his} superior,`);
					break;
				case Job.QUARTER:
					t.push(`${his} 作为仆人工作，`);
					break;
				case Job.CONCUBINE:
					t.push(`你的床，等待下一组，`);
					break;
				case Job.MASTERSUITE:
					t.push(`the other fucktoys,`);
					break;
				default:
					t.push(`${his} post,`);
			}
			t.push(`尤其是如果${he}在<span class="lime">消耗了那么多卡路里之后还希望走到那里的话。</span>`);
			if (eventSlave.behavioralQuirk === "fitness") {
				eventSlave.devotion += 7;
				eventSlave.trust += 7;
			} else {
				eventSlave.devotion += 3;
				eventSlave.trust += 3;
			}
			eventSlave.weight -= 5;
			App.Events.addParagraph(frag, t);

			return frag;
		}

		function shoo() {
			let t = [];
			t.push(`${he}唯一该操心的是服务你，而不是${his}身体上无关紧要的变化。`);
			if (eventSlave.behavioralQuirk === "insecure") {
				t.push(`这就是${he}让${canHear(eventSlave) ? "hear" : "know"}所需的全部。<span class="devotion inc">如果${getWrittenTitle(eventSlave)}这么说，那一切都好</span>。`);
				eventSlave.devotion += 3;
			} else {
				t.push(`${He} 点头表示接受，然后默默继续前行 ${his} way; ${his} thoughts on your indifference is <span class="trust dec">written across ${his} 脸上。</span>`);
				eventSlave.trust -= 5;
			}
			return t;
		}
	}
};
