/**
 * @param {FC.SlaveState} slave
 * @param {DescType} [descType=DescType.NORMAL]
 * @returns {string}
 */
App.Desc.butt = function(slave, descType = DescType.NORMAL) {
	const r = [];
	const {
		he, him, his, girl, He, His
	} = getPronouns(slave);
	const hands = (hasBothArms(slave)) ? "hands" : "hand";
	if (V.showClothing === 1 && descType !== DescType.MARKET && descType !== DescType.SURGERY) {
		const clothing = App.Data.clothes.get(slave.clothes);
		if (clothing && clothing.desc && "butt" in clothing.desc) {
			r.push(clothing.desc.butt(slave));
		} else {
			switch (slave.clothes) {
				case "a Fuckdoll suit":
					r.push(`The suit`);
					if (slave.butt > 10) {
						r.push(`分别抱住它那巨大的两瓣臀部，允许`);
					} else if (slave.butt > 6) {
						r.push(`分别抱住它那硕大的两瓣臀部，允许`);
					} else if (slave.butt > 3) {
						r.push(`托起它每片大臀肉，允许`);
					} else {
						r.push(`紧贴其小臀部，献上`);
					}
					r.push(`后穴容易进入。`);
					break;
				case "conservative clothing":
					r.push(`${His}的长裤熨烫平整且`);
					if (slave.butt > 10) {
						r.push(`剪裁合体，但接缝处紧绷着，勉力包裹${his}巨大的屁股。`);
					} else if (slave.butt > 6) {
						r.push(`剪裁合身，却掩盖不住${his}臀部的巨大尺寸。`);
					} else if (slave.butt > 3) {
						r.push(`剪裁合身，却掩盖不住${his}臀部的巨大尺寸。`);
					} else {
						r.push(`well-tailored.`);
					}
					break;
				case "a nice nurse outfit":
					r.push(`${His} trousers are`);
					if (slave.butt > 10) {
						r.push(`剪裁合体，但接缝处紧绷着，勉力包裹${his}巨大的屁股。`);
					} else if (slave.butt > 6) {
						r.push(`剪裁合身，却掩盖不住${his}臀部的巨大尺寸。`);
					} else if (slave.butt > 3) {
						r.push(`剪裁合身，却掩盖不住${his}臀部的巨大尺寸。`);
					} else {
						r.push(`well-tailored.`);
					}
					break;
				case "chains":
					r.push(`每侧臀部都有一段锁链`);
					if (slave.butt > 3) {
						r.push(`disappearing`);
					} else {
						r.push(`running tightly`);
					}
					r.push(`under it.`);
					break;
				case "Western clothing":
					r.push(`${His}皮套裤是露臀的，而且${his}`);
					if (slave.butt > 10) {
						r.push(`臀部巨大得仿佛要从专门留给它的洞里爆出来。`);
					} else if (slave.butt > 6) {
						r.push(`屁股大得仿佛要从为它留下的洞里爆出来。`);
					} else if (slave.butt > 3) {
						r.push(`big butt is bare.`);
					} else {
						r.push(`butt is bare.`);
					}
					break;
				case "body oil":
					r.push(`${His}臀部涂了油，闪闪发亮。`);
					break;
				case "a toga":
					r.push(`${His} toga`);
					if (slave.butt > 10) {
						r.push(`几乎遮不住${his}的屁股，也完全无法掩盖其荒唐的尺寸。`);
					} else if (slave.butt > 6) {
						r.push(`遮住了${his}的屁股，却掩盖不了那离谱的尺寸。`);
					} else {
						r.push(`covers ${his} 臀部。`);
					}
					break;
				case "a huipil":
					r.push(`${His} huipil`);
					if (slave.butt > 10) {
						r.push(`消失在${his}怪物般的臀瓣之间。`);
					} else if (slave.butt > 6) {
						r.push(`遮住${his}的屁股，不过无法阻止它从两侧溢出。`);
					} else {
						r.push(`covers ${his} 臀部。`);
					}
					break;
				case "kitty lingerie":
					r.push(`${His}`);
					if (slave.butt > 10) {
						r.push(`内裤的系带勉强维持着系紧状态。`);
					} else if (slave.butt > 6) {
						r.push(`巨大的臀部撑紧了 ${his} 内衣的布料。`);
					} else if (slave.butt > 3) {
						r.push(`大屁股紧紧裹在${his}的内裤里。`);
					} else {
						r.push(`丝质内裤凸显了${his}的臀部。`);
					}
					break;
				case "attractive lingerie for a pregnant woman":
					r.push(`${His} 漂亮的丝绸内裤`);
					if (slave.butt > 10) {
						r.push(`消失在${his}非人的臀部之间。`);
					} else if (slave.butt > 6) {
						r.push(`消失在${his}硕大的臀部之间。`);
					} else if (slave.butt > 3) {
						r.push(`从${his}肥大的臀部之间探出来。`);
					} else {
						r.push(`让 ${his} 的臀部格外诱人。`);
					}
					break;
				case "a maternity dress":
					r.push(`${His}`);
					if (slave.butt > 10) {
						r.push(`硕大的臀部把${his}裙子的接缝绷得很紧。`);
					} else if (slave.butt > 6) {
						r.push(`巨大的臀部把 ${his} 的裙子布料撑得相当开。`);
					} else if (slave.butt > 3) {
						r.push(`大屁股把${his}的裙子撑得很好看。`);
					} else {
						r.push(`连衣裙完全遮住了${his}的臀部。`);
					}
					break;
				case "stretch pants and a crop-top":
					r.push(`${His}`);
					if (slave.butt > 10) {
						r.push(`巨大的臀部使${his}弹力裤的接缝绷得很紧；${he}只能勉强把它们拉过臀部一半，挤出大量颤巍巍的臀沟，从松紧腰头上溢出。`);
					} else if (slave.butt > 6) {
						r.push(`巨大的臀部把${his}弹力裤的布料撑得很开；${he}几乎无法把它们拉上去。`);
					} else if (slave.butt > 3) {
						r.push(`大屁股很好地撑满了${his}的弹力裤。`);
					} else {
						r.push(`紧身长裤紧紧裹住${his}纤细的`);
						if (hasAnyLegs(slave)) {
							if (hasBothLegs(slave)) {
								r.push(`legs`);
							} else {
								r.push(`leg`);
							}
							r.push(`and`);
						}
						r.push(`后面。`);
					}
					switch (slave.sexualFlaw) {
						case "neglectful":
							r.push(`"For Your Pleasure"`);
							break;
						case "cum addict":
							r.push(`"Cum Deep Inside"`);
							break;
						case "anal addict":
							r.push(`"Stick It In"`);
							break;
						case "attention whore":
							r.push(`"Have a Look"`);
							break;
						case "breast growth":
							r.push(`"Action Around Front"`);
							break;
						case "abusive":
							r.push(`"No Escape"`);
							break;
						case "malicious":
							r.push(`"Ball Breaker"`);
							break;
						case "self hating":
							r.push(`"Ride Me Dry"`);
							break;
						case "breeder":
							r.push(`"Wrong Hole"`);
							break;
						default:
							if (slave.fetishKnown === 1) {
								switch (slave.fetish) {
									case "submissive":
										r.push(`"Bend Me Over"`);
										break;
									case "cumslut":
										r.push(`"Cum Hither"`);
										break;
									case "humiliation":
										r.push(`"Pants Me"`);
										break;
									case "buttslut":
										r.push(`"Your Hands Here"`);
										break;
									case "boobs":
										r.push(`"Grope My Tits"`);
										break;
									case "sadist":
										r.push(`"Crush Warning"`);
										break;
									case "masochist":
										r.push(`"I've Been Bad"`);
										break;
									case "dom":
										r.push(`"Always On Top"`);
										break;
									case "pregnancy":
										r.push(`"Knock Me Up"`);
										break;
									case Fetish.MINDBROKEN:
										r.push(`"No Objections"`);
										break;
									default:
										r.push(`"Fuck My Ass"`);
										break;
								}
							} else {
								r.push(App.Desc.inscrip(slave));
							}
					}
					r.push(`用大而鲜艳的字母写在${his}裤子的臀部。`);
					break;
				case "a kimono":
					r.push(`${His}的和服端庄地遮住${his}`);
					if (slave.butt > 10) {
						r.push(`臀部，它丝毫不能掩盖其荒诞的尺寸。`);
					} else if (slave.butt > 6) {
						r.push(`臀部，尽管它无法掩盖那荒谬的尺寸。`);
					} else if (slave.butt > 3) {
						r.push(`big butt.`);
					} else {
						r.push(`臀部。`);
					}
					break;
				case "a slutty qipao":
					r.push(`${His} 的旗袍侧边开衩，`);
					if (slave.butt > 10) {
						r.push(`而 ${his} 的臀部如此丰满，以至于旗袍的后摆只能温顺地搭在其上。`);
					} else if (slave.butt > 6) {
						r.push(`而${his}的屁股太大了，旗袍的后片只能盖住上半截。`);
					} else {
						r.push(`露出了每侧臀部相当大的一片。`);
					}
					break;
				case "uncomfortable straps":
					r.push(`${His} 奴隶服装的`);
					if (slave.butt > 10) {
						r.push(`紧绷的带子勾勒出${his}巨大的臀部，每一条带子都消失在一侧非人的臀瓣下。`);
					} else if (slave.butt > 6) {
						r.push(`紧绷的带子勾勒出${his}硕大的臀部，一条带子消失在每瓣肥大的臀肉下。`);
					} else if (slave.butt > 3) {
						r.push(`紧绷的带子勾勒出${his}巨大的臀部，一条带子不适地从每瓣臀肉下穿过。`);
					} else {
						r.push(`带子勾勒出 ${his} 的臀部，其中一条带子别扭地从两瓣之间穿过。`);
					}
					break;
				case "shibari ropes":
					r.push(`${His}`);
					if (slave.butt > 10) {
						r.push(`非人的臀部绷紧了束缚它的紧绳。臀肉从绳索之间鼓胀而出。`);
					} else if (slave.butt > 6) {
						r.push(`硕大的臀部几乎要从勾勒它的紧绳中爆出来。`);
					} else if (slave.butt > 3) {
						r.push(`丰满的臀部被紧绳美妙地勾勒出来。`);
					} else {
						r.push(`可爱的臀部各被一根从下方穿过的绳子托起。`);
					}
					break;
				case "restrictive latex":
					if (slave.butt > 10) {
						r.push(`乳胶被${his}那非人的臀部撑得吱嘎作响，声音不祥。`);
					} else if (slave.butt > 6) {
						r.push(`乳胶被${his}那巨大的臀部撑得吱嘎作响，声音不祥。`);
					} else if (slave.butt > 3) {
						r.push(`${His}硕大的臀部绷紧了乳胶。`);
					} else {
						r.push(`乳胶让${his}的臀部显得更加丰满有型。`);
					}
					break;
				case "attractive lingerie":
					r.push(`${His}的漂亮蕾丝丁字裤`);
					if (slave.butt > 10) {
						r.push(`消失在${his}非人的臀部之间。`);
					} else if (slave.butt > 6) {
						r.push(`消失在${his}硕大的臀部之间。`);
					} else if (slave.butt > 3) {
						r.push(`从${his}肥大的臀部之间探出来。`);
					} else {
						r.push(`让 ${his} 的臀部格外诱人。`);
					}
					break;
				case "a succubus outfit":
					r.push(`一条尾巴从${his}的小皮裙下伸出，向上弯曲，末端呈铲形尖。它把裙子后摆顶起，让${his}的屁股完全暴露出来。`);
					break;
				case "a slutty maid outfit":
					r.push(`${His} maid dress`);
					if (slave.butt > 10) {
						r.push(`无法遮盖${his}任何非人部位`);
					} else if (slave.butt > 6) {
						r.push(`只覆盖了${his}巨大部位的上四分之一`);
					} else if (slave.butt > 3) {
						r.push(`止于${his}大……的一半处`);
					} else {
						r.push(`到${his}四分之三处结束`);
					}
					r.push(`buttocks.`);
					break;
				case "a nice maid outfit":
					r.push(`${His} maid dress`);
					if (slave.butt > 10) {
						r.push(`缝线紧绷着，束缚住 ${his} 巨大的`);
					} else if (slave.butt > 6) {
						r.push(`费力遮掩${his}巨大的`);
					} else if (slave.butt > 3) {
						r.push(`凸显出${his}丰满的曲线`);
					} else {
						r.push(`demurely covers ${his}`);
					}
					r.push(`buttocks.`);
					break;
				case "a string bikini":
					r.push(`${His}`);
					if (slave.butt > 10) {
						r.push(`穿着 slutty string bikini 的下摆消失在 ${his} 非人类的`);
					} else if (slave.butt > 6) {
						r.push(`穿着 slutty string bikini 的下摆消失在 ${his} 巨大的`);
					} else if (slave.butt > 3) {
						r.push(`穿着 slutty string bikini 的底边从${his}的大腿之间露出来`);
					} else {
						r.push(`细带比基尼泳裤诱人地向下延伸进${his}之间`);
					}
					r.push(`buttocks.`);
					break;
				case "a nipple bikini":
					r.push(`${His}`);
					if (slave.butt > 10) {
						r.push(`比基尼下装勉强遮住${his}非人的`);
					} else if (slave.butt > 6) {
						r.push(`比基尼下装只能勉强遮住${his}巨大的`);
					} else if (slave.butt > 3) {
						r.push(`比基尼下装诱人地遮住${his}的大`);
					} else {
						r.push(`比基尼泳裤完全遮住${his}`);
					}
					r.push(`buttocks.`);
					break;
				case "a scalemail bikini":
					r.push(`${His}`);
					if (slave.butt > 10) {
						r.push(`野蛮的鳞甲比基尼下装勉强遮住${his}非人的`);
					} else if (slave.butt > 6) {
						r.push(`野蛮的鳞甲比基尼下装只是勉强遮住 ${his} 巨大的`);
					} else if (slave.butt > 3) {
						r.push(`野蛮的鳞甲比基尼下装诱人地遮住${his}巨大的`);
					} else {
						r.push(`鳞甲比基尼下装完全遮住 ${his}`);
					}
					r.push(`buttocks.`);
					break;
				case "striped panties":
					r.push(`${His}`);
					if (slave.butt > 10) {
						r.push(`可爱的内裤几乎遮不住 ${his} 非人的`);
					} else if (slave.butt > 6) {
						r.push(`可爱的小内裤只是勉强遮住${his}巨大的`);
					} else if (slave.butt > 3) {
						r.push(`可爱的内裤诱人地遮住 ${his} 巨大的`);
					} else {
						r.push(`可爱的内裤完全遮住了${his}`);
					}
					r.push(`buttocks.`);
					break;
				case "spats and a tank top":
					r.push(`${His}`);
					if (slave.butt > 10) {
						r.push(`巨大的臀部似乎一动就会撑破${his}的鞋罩。`);
					} else if (slave.butt > 6) {
						r.push(`大屁股被${his}紧身护腿勒住。`);
					} else if (slave.butt > 3) {
						r.push(`鞋套紧紧裹住${his}的大屁股。`);
					} else {
						r.push(`腿套紧贴着${his}的臀部。`);
					}
					break;
				case "lederhosen":
					r.push(`${His}`);
					if (slave.butt > 10) {
						r.push(`巨大的臀部似乎一动就会撑破${his}的短裤。`);
					} else if (slave.butt > 6) {
						r.push(`大屁股被${his}紧身短裤勒住。`);
					} else if (slave.butt > 3) {
						r.push(`短裤紧紧包裹着${his}硕大的臀部。`);
					} else {
						r.push(`短裤紧贴着${his}的臀部。`);
					}
					break;
				case "a cheerleader outfit":
					r.push(`${His}的百褶啦啦队裙垂落`);
					if (slave.butt > 10) {
						r.push(`在 ${his} 硕大的屁股上。`);
					} else if (slave.butt > 6) {
						r.push(`在 ${his} 巨大的屁股上。`);
					} else if (slave.butt > 3) {
						r.push(`在${his}丰满的屁股上方。`);
					} else {
						r.push(`在${his}可爱的屁股上方。`);
					}
					break;
				case "clubslut netting":
					r.push(`${His} netting`);
					if (slave.butt > 6) {
						r.push(`费力地支撑起${his}硕大的臀部。`);
					} else if (slave.butt > 3) {
						r.push(`费力地约束${his}的大屁股。`);
					} else {
						r.push(`理论上遮住了 ${his} 可爱的屁股，但全都露出来了。`);
					}
					break;
				case "cutoffs and a t-shirt":
					r.push(`${His} cutoffs`);
					if (slave.butt > 10) {
						r.push(`未能遮住${his}硕大的臀部，牛仔布料陷进两瓣之间。`);
					} else if (slave.butt > 6) {
						r.push(`遮不住${his}硕大的臀部，牛仔布料几乎消失在臀缝之间。`);
					} else if (slave.butt > 3) {
						r.push(`露出 ${his} 两瓣丰满臀部的下缘。`);
					} else {
						r.push(`露出一点臀部。`);
					}
					break;
				case "a slutty outfit":
					if (slave.butt > 5) {
						r.push(`许多 ${his} 的性感装扮选择会露出 ${his} 肥大的臀部。`);
					} else {
						r.push(`一些${his}选择的性感装扮会露出${his}的臀部部分。`);
					}
					break;
				case "a slutty nurse outfit":
					r.push(`${His}`);
					if (slave.butt > 10) {
						r.push(`在${his}紧身裙的下摆下方，硕大的臀部清晰可见。`);
					} else if (slave.butt > 6) {
						r.push(`${his}紧身裙下摆下方，巨大的臀部清晰可见。`);
					} else if (slave.butt > 3) {
						r.push(`大屁股从${his}紧身裙的下摆处刚好露出来。`);
					} else {
						r.push(`紧身裙一直垂到${his}臀部下方。`);
					}
					break;
				case "a schoolgirl outfit":
					r.push(`${His} skirt`);
					if (slave.butt > 10) {
						r.push(`根本遮不住${his}硕大的屁股，只是搭在${his}的臀部上方，几乎让${his}的整个后面都露着。`);
					} else if (slave.butt > 6) {
						r.push(`根本遮不住${his}巨大的屁股，只是搭在${his}的臀部上方，几乎让${his}的整个后面都露着。`);
					} else if (slave.butt > 3) {
						r.push(`只遮住${his}大屁股的顶部，露出${his}底部的大部分`);
					} else {
						r.push(`只遮住${his}屁股的上半部分，把${his}的下半部分留在外面`);
					}
					r.push(`bare.`);
					break;
				case "a fallen nuns habit":
					r.push(`${His} 的乳胶修女服敞开，露出${his}`);
					if (slave.butt > 10) {
						r.push(`inhuman`);
					} else if (slave.butt > 6) {
						r.push(`massive`);
					} else if (slave.butt > 3) {
						r.push(`big`);
					}
					r.push(`buttocks bare.`);
					break;
				case "a chattel habit":
					r.push(`围绕${his}肋骨的腰带两侧各挂着一条长长的白色布条，从${his}的前后垂下，使${his}的两侧从${his}的腰部裸露到${his}的臀部。${His}`);
					if (slave.butt > 10) {
						r.push(`巨大的臀部总能把后面那条布料夹在中间。`);
					} else if (slave.butt > 6) {
						r.push(`巨大的臀部总能把后面的布条夹在中间。`);
					} else if (slave.butt > 3) {
						r.push(`硕大的臀部使背后那条布料向外拱起，罩在臀部上。`);
					} else {
						r.push(`可爱的臀部弧度恰到好处，把后面的带子稍微顶了出来。`);
					}
					break;
				case "a halter top dress":
					r.push(`${His}漂亮的挂脖连衣裙是`);
					if (slave.butt > 10) {
						r.push(`量身定制，但接缝仍紧绷着以容纳 ${his} 非人的`);
					} else if (slave.butt > 6) {
						r.push(`尽可能为${his}庞大的……量身定制`);
					} else if (slave.butt > 3) {
						r.push(`剪裁以衬托${his}丰满的`);
					} else {
						r.push(`几乎雕刻在${his}之上`);
					}
					r.push(`buttocks.`);
					break;
				case "an evening dress":
					r.push(`${His} 性感的晚礼服`);
					if (slave.butt > 10) {
						r.push(`已尽可能为 ${his} 的非人臀部量身剪裁，但衣物的开衩仍大幅上移，露出 ${his} 下半身的大部分。`);
					} else if (slave.butt > 6) {
						r.push(`是量身定制的，不过大腿开衩仍然会上滑到${his}腿上，令人心动地露出${his}巨大的屁股。`);
					} else if (slave.butt > 3) {
						r.push(`剪裁以凸显${his}的大屁股。`);
					} else {
						r.push(`紧贴在${his}的臀部上。`);
					}
					break;
				case "a dirndl":
					r.push(`${His} 的漂亮传统连衣裙`);
					if (slave.butt > 10) {
						r.push(`量身定制，但接缝仍紧绷着以容纳 ${his} 非人的`);
					} else if (slave.butt > 6) {
						r.push(`尽可能为${his}庞大的……量身定制`);
					} else if (slave.butt > 3) {
						r.push(`剪裁以衬托${his}丰满的`);
					} else {
						r.push(`几乎雕刻在${his}之上`);
					}
					r.push(`buttocks.`);
					break;
				case "a biyelgee costume":
					r.push(`${His} 的漂亮服装`);
					if (slave.butt > 10) {
						r.push(`量身定制，但接缝仍紧绷着以容纳 ${his} 非人的`);
					} else if (slave.butt > 6) {
						r.push(`尽可能为${his}庞大的……量身定制`);
					} else if (slave.butt > 3) {
						r.push(`剪裁以衬托${his}丰满的`);
					} else {
						r.push(`几乎雕刻在${his}之上`);
					}
					r.push(`buttocks.`);
					break;
				case "a ball gown":
					r.push(`${His} 华丽的丝绸舞会礼服披垂`);
					if (slave.butt > 10) {
						r.push(`尽可能得体地展现${his}的非人特质`);
					} else if (slave.butt > 6) {
						r.push(`尽可能得体地展现${his}的庞大身躯`);
					} else if (slave.butt > 3) {
						r.push(`around ${his} big`);
					} else {
						r.push(`around ${his}`);
					}
					r.push(`buttocks.`);
					break;
				case "nice business attire":
					r.push(`${His} suit skirt`);
					if (slave.butt > 10) {
						r.push(`虽经过量身改造，却仍勉强束缚住 ${his} 巨大的臀部。`);
					} else if (slave.butt > 6) {
						r.push(`尽可能雅致地剪裁，以收束${his}巨大的臀部。`);
					} else if (slave.butt > 3) {
						r.push(`剪裁以衬托${his}的大臀部。`);
					} else {
						r.push(`优雅地搂住${his}的臀部。`);
					}
					break;
				case "slutty business attire":
					r.push(`${His}裙子短得`);
					if (slave.butt > 10) {
						r.push(`相当多非人类般巨大的`);
					} else if (slave.butt > 6) {
						r.push(`相当多硕大的`);
					} else if (slave.butt > 3) {
						r.push(`more than a hint of`);
					} else {
						r.push(`a hint of`);
					}
					r.push(`臀部在后面可见。`);
					break;
				case "a comfortable bodysuit":
					r.push(`${His} 连体衣舒适地贴合 ${his}`);
					if (slave.butt > 10) {
						r.push(`massive`);
					}
					r.push(`臀部。`);
					break;
				case "a latex catsuit":
					if (slave.butt > 10) {
						r.push(`乳胶被${his}那非人的臀部撑得吱嘎作响，声音不祥。`);
					} else if (slave.butt > 6) {
						r.push(`乳胶被${his}那巨大的臀部撑得吱嘎作响，声音不祥。`);
					} else if (slave.butt > 3) {
						r.push(`${His}被乳胶包裹的大屁股浑圆光滑。`);
					} else {
						r.push(`${His}乳胶包裹的臀部曲线优美、光滑。`);
					}
					break;
				case "a military uniform":
					r.push(`${His} uniform skirt`);
					if (slave.butt > 10) {
						r.push(`被尽可能得体地裁剪，以约束${his}硕大的臀部，尽管其庞大的尺寸让接缝紧绷。`);
					} else if (slave.butt > 6) {
						r.push(`尽可能雅致地剪裁，以收束${his}巨大的臀部。`);
					} else if (slave.butt > 3) {
						r.push(`剪裁以衬托${his}的大臀部。`);
					} else {
						r.push(`优雅地搂住${his}的臀部。`);
					}
					break;
				case "a mounty outfit":
					r.push(`${His} uniform slacks`);
					if (slave.butt > 10) {
						r.push(`被尽可能雅致地剪裁以约束 ${his} 巨大的臀部，不过其庞大的尺寸让接缝紧绷。`);
					} else if (slave.butt > 6) {
						r.push(`被裁剪得尽可能得体，以束缚${his}巨大的臀部。`);
					} else if (slave.butt > 3) {
						r.push(`经过剪裁以衬托${his}丰满的臀部。`);
					} else {
						r.push(`得体地贴合${his}的臀部。`);
					}
					break;
				case "a schutzstaffel uniform":
				case "a confederate army uniform":
					r.push(`${His} uniform trousers`);
					if (slave.butt > 10) {
						r.push(`被尽可能雅致地剪裁以约束 ${his} 巨大的臀部，不过其庞大的尺寸让接缝紧绷。`);
					} else if (slave.butt > 6) {
						r.push(`被裁剪得尽可能得体，以束缚${his}巨大的臀部。`);
					} else if (slave.butt > 3) {
						r.push(`经过剪裁以衬托${his}丰满的臀部。`);
					} else {
						r.push(`得体地贴合${his}的臀部。`);
					}
					break;
				case "a slutty schutzstaffel uniform":
					r.push(`${His} uniform miniskirt`);
					if (slave.butt > 10) {
						r.push(`被尽可能得体地裁剪，以约束${his}硕大的臀部，尽管其庞大的尺寸让接缝紧绷。`);
					} else if (slave.butt > 6) {
						r.push(`尽可能雅致地剪裁，以收束${his}巨大的臀部。`);
					} else if (slave.butt > 3) {
						r.push(`剪裁以衬托${his}的大臀部。`);
					} else {
						r.push(`得体地贴合${his}的臀部。`);
					}
					break;
				case "a red army uniform":
					r.push(`${His} uniform skirt`);
					if (slave.butt > 10) {
						r.push(`被尽可能得体地裁剪，以约束${his}硕大的臀部，尽管其庞大的尺寸让接缝紧绷。`);
					} else if (slave.butt > 6) {
						r.push(`尽可能雅致地剪裁，以收束${his}巨大的臀部。`);
					} else if (slave.butt > 3) {
						r.push(`剪裁以衬托${his}的大臀部。`);
					} else {
						r.push(`优雅地搂住${his}的臀部。`);
					}
					break;
				case "a mini dress":
					r.push(`${His} 短得不像话的连衣裙`);
					if (slave.butt > 10) {
						r.push(`无法拉过${his}巨大的臀部，导致${his}的臀部完全暴露。`);
					} else if (slave.butt > 6) {
						r.push(`始终有可能滑到${his}巨臀上方，使${his}完全暴露在外。`);
					} else if (slave.butt > 3) {
						r.push(`勉强遮住 ${his} 丰满臀部的一半。`);
					} else {
						r.push(`勉强遮住${his}的臀部。`);
					}
					break;
				case "an apron":
					r.push(`${His}少女风的荷叶边围裙在背后毫无防护，使${his}`);
					if (slave.butt > 10) {
						r.push(`enormous buttocks`);
					} else if (slave.butt > 6) {
						r.push(`huge buttocks`);
					} else if (slave.butt > 3) {
						r.push(`ample buttocks`);
					} else {
						r.push(`buttocks`);
					}
					r.push(`completely exposed.`);
					break;
				case "a leotard":
					r.push(`${His}的高叉紧身衣让${his}的臀部完全裸露，而且`);
					if (slave.butt > 10) {
						r.push(`完全没入${his}巨大的臀部之间。`);
					} else if (slave.butt > 6) {
						r.push(`完全消失在${his}的臀部之间。`);
					} else if (slave.butt > 3) {
						r.push(`几乎消失在 ${his} 的臀缝之间。`);
					} else {
						r.push(`让${his}的臀部裸露出来。`);
					}
					break;
				case "a monokini":
					r.push(`${His}连体泳衣完全覆盖${his}的臀部，布料紧贴着每一处`);
					if (slave.butt > 10) {
						r.push(`gargantuan cheek.`);
					} else if (slave.butt > 6) {
						r.push(`giant cheek.`);
					} else if (slave.butt > 3) {
						r.push(`substantial cheek.`);
					} else {
						r.push(`cheek.`);
					}
					break;
				case "a cybersuit":
					r.push(`${His}的紧身衣完全包裹住${his}的臀部，布料紧贴在${his}上。`);
					if (slave.butt > 10) {
						r.push(`gargantuan assflesh.`);
					} else if (slave.butt > 6) {
						r.push(`giant assflesh.`);
					} else if (slave.butt > 3) {
						r.push(`substantial assflesh.`);
					} else {
						r.push(`assflesh.`);
					}
					break;
				case "a tight Imperial bodysuit":
					r.push(`${His} 的赛博紧身衣完全覆盖了 ${his} 的臀部，面料毫不掩饰地勒进 ${his}。`);
					if (slave.butt > 10) {
						r.push(`巨大的屁股，颤动着展现出每一个酒窝。`);
					} else if (slave.butt > 6) {
						r.push(`硕大的臀部，晃动时显露出每一处凹窝。`);
					} else if (slave.butt > 3) {
						r.push(`沉重的臀部，${he}移动时展现出每一处酒窝。`);
					} else {
						r.push(`纤细的臀瓣，随着 ${he} 的动作将每一处凹陷都展露无遗。`);
					}
					break;
				case "battlearmor":
					r.push(`${His}护甲完全覆盖了${his}的臀部，紧紧绷在${his}上`);
					if (slave.butt > 10) {
						r.push(`gargantuan assflesh.`);
					} else if (slave.butt > 6) {
						r.push(`giant assflesh.`);
					} else if (slave.butt > 3) {
						r.push(`substantial assflesh.`);
					} else {
						r.push(`assflesh.`);
					}
					break;
				case "Imperial Plate":
					r.push(`${His}超重型盔甲完全遮住了${his}臀部，`);
					if (slave.butt > 10) {
						r.push(`但无论如何都明显不同，${his} 无可否认的臀部肉在后面形成两个巨大的覆甲圆球。`);
					} else if (slave.butt > 6) {
						r.push(`但${his}巨大的臀部无论如何都显眼得很，每一瓣都需要单独成弧形的甲片，而这些甲片即便在重得离谱的盔甲下似乎仍会晃动。`);
					} else if (slave.butt > 3) {
						r.push(`但 ${his} 沉重的臀部把巨大的装甲板微微顶出，使其庞大的尺寸显而易见。`);
					} else {
						r.push(`在背部形成一套优雅纤细的流线型护板。`);
					}
					break;
				case "a bunny outfit":
					r.push(`${His}的泰迪装背后其实相当保守，用紧身缎面包裹着${his}的臀部，蓬松的白色兔尾巴正好位于${his}的尾骨上方。`);
					break;
				case "harem gauze":
					r.push(`${His} 的后宫薄纱朦胧地遮住`);
					if (slave.butt > 10) {
						r.push(`${his} 数英亩的臀肉。`);
					} else if (slave.butt > 6) {
						r.push(`${his}大片臀部肌肤。`);
					} else if (slave.butt > 3) {
						r.push(`${his} big buttocks.`);
					} else {
						r.push(`${his} buttocks.`);
					}
					break;
				case "slutty jewelry":
					r.push(`${His} 手镯中有一条松松绕在 ${his} 腰上的链条，它`);
					if (slave.butt > 10) {
						r.push(`${he} 总是得从${his}非人的……之间的缝隙里掏出来`);
					} else if (slave.butt > 6) {
						r.push(`${he} 总是得从${his}巨大的……之间的缝隙里掏出来`);
					} else if (slave.butt > 3) {
						r.push(`诱人地向下探向${his}硕大之间的乳沟`);
					} else {
						r.push(`诱惑地向下探向${his}之间的缝隙`);
					}
					r.push(`buttocks.`);
					break;
				case "overalls":
				case "overalls and flannel":
					r.push(`${His}的背带裤得体地遮住${his}`);
					if (slave.butt > 10) {
						r.push(`臀部，但它们对遮掩其荒诞的尺寸毫无作用。`);
					} else if (slave.butt > 6) {
						r.push(`臀部，尽管它们无法掩盖那夸张的尺寸。`);
					} else if (slave.butt > 3) {
						r.push(`big butt.`);
					} else {
						r.push(`臀部。`);
					}
					break;
				case "a hijab and abaya":
				case "a niqab and abaya":
					r.push(`${His}的阿巴亚长袍端庄地遮住${his}`);
					if (slave.butt > 10) {
						r.push(`臀部，但对遮掩其荒诞的尺寸毫无作用。`);
					} else if (slave.butt > 6) {
						r.push(`臀部，尽管它无法掩盖那荒谬的尺寸。`);
					} else if (slave.butt > 3) {
						r.push(`big butt.`);
					} else {
						r.push(`臀部。`);
					}
					break;
				case "a klan robe":
					r.push(`${His}的长袍端庄地遮盖${his}`);
					if (slave.butt > 10) {
						r.push(`臀部，但对遮掩其荒诞的尺寸毫无作用。`);
					} else if (slave.butt > 6) {
						r.push(`臀部，尽管它无法掩盖那荒谬的尺寸。`);
					} else if (slave.butt > 3) {
						r.push(`big butt.`);
					} else {
						r.push(`臀部。`);
					}
					break;
				case "a hijab and blouse":
					r.push(`${His}的裙子端庄地遮住${his}`);
					if (slave.butt > 8) {
						r.push(`臀部，但对遮掩其荒诞的尺寸毫无作用。`);
					} else if (slave.butt > 5) {
						r.push(`臀部，尽管它无法掩盖那荒谬的尺寸。`);
					} else if (slave.butt > 3) {
						r.push(`big butt.`);
					} else {
						r.push(`臀部。`);
					}
					break;
				case "a burqa":
					r.push(`${His} 罩袍端庄地遮盖 ${his}`);
					if (slave.butt > 10) {
						r.push(`臀部，但对遮掩其荒诞的尺寸毫无作用。`);
					} else if (slave.butt > 7) {
						r.push(`臀部，尽管它无法掩盖那荒谬的尺寸。`);
					} else if (slave.butt > 3) {
						r.push(`big butt.`);
					} else {
						r.push(`臀部。`);
					}
					break;
				case "a tube top and thong":
				case "a thong":
				case "a slutty klan robe":
				case "a t-shirt and thong":
					r.push(`${His} 丁字裤露出 ${his}`);
					if (slave.butt > 10) {
						r.push(`臀部完全光着，因为衣物早已被那荒唐的尺寸撑得不见了。`);
					} else if (slave.butt > 7) {
						r.push(`屁股完全赤裸，因为它的巨大已经将其吞没。`);
					} else if (slave.butt > 3) {
						r.push(`大臀部完全可见。`);
					} else {
						r.push(`butt completely visible.`);
					}
					break;
				case "a button-up shirt and panties":
				case "a sweater and panties":
				case "panties and pasties":
				case "a t-shirt and panties":
				case "a tank-top and panties":
				case "striped underwear":
				case "panties":
					r.push(`${His}的内裤部分遮住${his}`);
					if (slave.butt > 10) {
						r.push(`臀部，但丝毫不能掩盖其荒诞的尺寸。`);
					} else if (slave.butt > 7) {
						r.push(`臀部，尽管这并未掩盖它那荒谬的尺寸。`);
					} else if (slave.butt > 3) {
						r.push(`big butt.`);
					} else {
						r.push(`臀部。`);
					}
					break;
				case "a bra":
				case "a button-up shirt":
				case "a sweater":
				case "a tank-top":
				case "a tube top":
				case "a striped bra":
				case "an oversized t-shirt":
				case "a t-shirt":
				case "a sports bra":
				case "pasties":
					r.push(`${His} 的衣着让 ${his}`);
					if (slave.butt > 10) {
						r.push(`猛犸般的臀部完全裸露。`);
					} else if (slave.butt > 7) {
						r.push(`巨大的屁股完全裸露着。`);
					} else if (slave.butt > 3) {
						r.push(`大屁股完全裸露。`);
					} else {
						r.push(`ass completely bare.`);
					}
					break;
				case "a gothic lolita dress":
					r.push(`${His} 连衣裙端庄地遮盖 ${his}`);
					if (slave.butt > 10) {
						r.push(`臀部，但对遮掩其荒诞的尺寸毫无作用。`);
					} else if (slave.butt > 7) {
						r.push(`臀部，尽管它无法掩盖那荒谬的尺寸。`);
					} else if (slave.butt > 3) {
						r.push(`big butt.`);
					} else {
						r.push(`臀部。`);
					}
					break;
				case "a hanbok":
					r.push(`${His} 的韩服端庄地遮住了${his}`);
					if (slave.butt > 10) {
						r.push(`臀部，但对遮掩其荒诞的尺寸毫无作用。`);
					} else if (slave.butt > 7) {
						r.push(`臀部，尽管它无法掩盖那荒谬的尺寸。`);
					} else if (slave.butt > 3) {
						r.push(`big butt.`);
					} else {
						r.push(`臀部。`);
					}
					break;
				case "a police uniform":
					r.push(`${His}警用长裤得体地遮住${his}`);
					if (slave.butt > 10) {
						r.push(`臀部，但对遮掩其荒诞的尺寸毫无作用。`);
					} else if (slave.butt > 7) {
						r.push(`臀部，尽管它无法掩盖那荒谬的尺寸。`);
					} else if (slave.butt > 3) {
						r.push(`big butt.`);
					} else {
						r.push(`臀部。`);
					}
					break;
				case "a nice pony outfit":
				case "a slutty pony outfit":
					r.push(`${His}的装束毫不端庄地遮住${his}`);
					if (slave.butt > 10) {
						r.push(`臀部，而且丝毫不能掩盖其荒诞的尺寸。`);
					} else if (slave.butt > 7) {
						r.push(`臀部，丝毫没有掩饰它那荒谬的尺寸。`);
					} else if (slave.butt > 3) {
						r.push(`big butt.`);
					} else {
						r.push(`臀部。`);
					}
					break;
				case "a one-piece swimsuit":
					r.push(`${His} 的泳装得体地遮住 ${his}`);
					if (slave.butt > 10) {
						r.push(`臀部，但对遮掩其荒诞的尺寸毫无作用。`);
					} else if (slave.butt > 7) {
						r.push(`臀部，尽管它无法掩盖那荒谬的尺寸。`);
					} else if (slave.butt > 3) {
						r.push(`big butt.`);
					} else {
						r.push(`臀部。`);
					}
					break;
				case "a t-shirt and jeans":
				case "cutoffs":
				case "jeans":
				case "a sweater and cutoffs":
					r.push(`${His} 的牛仔裤端庄地遮住了${his}`);
					if (slave.butt > 10) {
						r.push(`臀部，但对遮掩其荒诞的尺寸毫无作用。`);
					} else if (slave.butt > 7) {
						r.push(`臀部，尽管它无法掩盖那荒谬的尺寸。`);
					} else if (slave.butt > 3) {
						r.push(`big butt.`);
					} else {
						r.push(`臀部。`);
					}
					break;
				case "a skimpy loincloth":
					r.push(`${His}的缠腰布勉强遮住${his}`);
					if (slave.butt > 10) {
						r.push(`臀部，但对遮掩其荒诞的尺寸毫无作用。`);
					} else if (slave.butt > 7) {
						r.push(`臀部，尽管它无法掩盖那荒谬的尺寸。`);
					} else if (slave.butt > 3) {
						r.push(`big butt.`);
					} else {
						r.push(`臀部。`);
					}
					break;
				case "an oversized t-shirt and boyshorts":
				case "boyshorts":
					r.push(`${His}平角短裤端庄地遮住${his}`);
					if (slave.butt > 10) {
						r.push(`臀部，但对遮掩其荒诞的尺寸毫无作用。`);
					} else if (slave.butt > 7) {
						r.push(`臀部，尽管它无法掩盖那荒谬的尺寸。`);
					} else if (slave.butt > 3) {
						r.push(`big butt.`);
					} else {
						r.push(`臀部。`);
					}
					break;
				case "sport shorts and a t-shirt":
				case "sport shorts and a sports bra":
				case "sport shorts":
					r.push(`${His}短裤紧紧贴在${his}上`);
					if (slave.butt > 10) {
						r.push(`臀部，却丝毫不能掩盖其荒诞的尺寸。`);
					} else if (slave.butt > 7) {
						r.push(`臀部，尽管它们无法掩盖那夸张的尺寸。`);
					} else if (slave.butt > 3) {
						r.push(`big butt.`);
					} else {
						r.push(`臀部。`);
					}
					break;
				case "leather pants and pasties":
				case "leather pants":
				case "leather pants and a tube top":
					r.push(`${His} 皮裤紧紧包裹着 ${his}`);
					if (slave.butt > 10) {
						r.push(`臀部曲线丰满硕大，却丝毫不去遮掩其夸张的尺寸。`);
					} else if (slave.butt > 7) {
						r.push(`曲线玲珑的巨大屁股，却掩盖不了那离谱的尺寸。`);
					} else if (slave.butt > 3) {
						r.push(`curvaceous big ass.`);
					} else {
						r.push(`curvaceous ass.`);
					}
					break;
				case "a burkini":
					r.push(`${His}`);
					if (slave.butt > 9) {
						r.push(`巨大的屁股顶起${his}泳装的罩衫。`);
					} else if (slave.butt > 6) {
						r.push(`${his}的泳装凸显了丰满的臀部。`);
					} else if (slave.butt > 3) {
						r.push(`丰满的臀部被${his}泳装得体地遮盖着。`);
					} else {
						r.push(`臀部被${his}泳装适度遮盖。`);
					}
					break;
				case "a long qipao":
					r.push(`${His}的旗袍端庄地遮住${his}`);
					if (slave.butt > 10) {
						r.push(`臀部，但对遮掩其荒诞的尺寸毫无作用。`);
					} else if (slave.butt > 6) {
						r.push(`臀部，尽管它无法掩盖那荒谬的尺寸。`);
					} else if (slave.butt > 3) {
						r.push(`big butt.`);
					} else {
						r.push(`臀部。`);
					}
					break;
				case "a Santa dress":
					r.push(`${his} 连衣裙的下摆有意做得太高，`);
					if (slave.butt > 10) {
						r.push(`让${his}硕大的整个屁股暴露无遗。`);
					} else if (slave.butt > 6) {
						r.push(`仅覆盖${his}巨大臀部的最上端。`);
					} else if (slave.butt > 3) {
						r.push(`只勉强遮住 ${his} 大屁股的一半。`);
					} else if (slave.butt > 2) {
						r.push(`露出${his}臀部最底部。`);
					} else {
						r.push(`勉强只能遮住 ${his} 的臀部。`);
					}
					break;
				case "a courtesan dress":
					r.push(`${His} 连衣裙优雅地垂坠在${his}上。`);
					if (slave.butt > 10) {
						r.push(`非人的臀部，沿着淫靡的肉块向下移动时展开得很宽。`);
					} else if (slave.butt > 6) {
						r.push(`硕大的臀部微微分开，露出撩人的景色。`);
					} else if (slave.butt > 3) {
						r.push(`臀部，使它们看起来比原本更大。`);
					} else {
						r.push(`buttocks.`);
					}
					break;
				case "a bimbo outfit":
					r.push(`${His} 短得不像话的超短裙`);
					if (slave.butt > 10) {
						r.push(`无法拉上去盖住${his}巨大的臀部，让${his}的后面完全暴露。${his}丁字裤的唯一线索是一对消失进${his}臀缝的带子。`);
					} else if (slave.butt > 6) {
						r.push(`根本无法拉过${his}巨大的臀部，让${his}的后背完全暴露，因为那庞大的臀部早已吞没了${his}的丁字裤。`);
					} else if (slave.butt > 3) {
						r.push(`不断滑上${his}丰满的臀部，让${his}丁字裤完全暴露出来。`);
					} else {
						r.push(`勉强只能遮住${his}一半的臀部，使${his}丁字裤完全露出来。`);
					}
					break;
				case "battledress":
					r.push(`${His} fatigue pants`);
					if (slave.butt > 10) {
						r.push(`被尽可能雅致地剪裁以约束 ${his} 巨大的臀部，不过它们庞大的尺寸让接缝紧绷。`);
					} else if (slave.butt > 6) {
						r.push(`被裁剪得尽可能得体，以束缚${his}巨大的臀部。`);
					} else if (slave.butt > 3) {
						r.push(`经过剪裁以衬托${his}丰满的臀部。`);
					} else {
						r.push(`得体地贴合${his}的臀部。`);
					}
					break;
				case "slave rags":
					r.push(`${His} rags`);
					if (slave.butt > 10) {
						r.push(`搁在${his}巨大的屁股上，让${his}的后背完全暴露。`);
					} else if (slave.butt > 6) {
						r.push(`搭在${his}巨大的臀部上方，只遮住${his}臀缝的上端。`);
					} else if (slave.butt > 3) {
						r.push(`只能遮住${his}大屁股的大约一半。`);
					} else {
						r.push(`勉强只能遮住 ${his} 的臀部。`);
					}
					break;
				case "a slutty magical girl costume":
					r.push(`${His}的超短裙引人侧目，它遮住的部分少得可怜，就仿佛是${his}紧身衣的后部`);
					if (slave.butt > 6) {
						r.push(`淫靡地消失在 ${his} 巨大的臀瓣之间。`);
					} else if (slave.butt > 3) {
						r.push(`淫荡地搁在${his}的臀瓣之间。`);
					} else {
						r.push(`淫靡地搂住 ${his} 的每一瓣臀肉。`);
					}
					break;
				// WIP
				case "a superhero outfit":
				case "a streetwear outfit":
				case "a leather outfit":
				case "a tribal outfit":
				case "a tropical outfit":
				case "a valkyrie outfit":
				case "a coat and corset":
				case "a babydoll":
				case "a baroque dress":
				case "a country outfit":
				case "a cocktail dress":
				case "an ice queen outfit":
				case "a magical girl costume":
				case "a sundress":
				case "a red priestess outfit":
				case "an eastern european outfit":
				case "a wedding dress":
				case "an armored dress":
				case "a frilly bikini":
				case "a samba outfit":
				case "a cardigan":
				case "a turtleneck and miniskirt":
					break;
				default:
			}
		}
	}

	r.push(App.Desc.mods(slave, "lower back"));

	r.push(`${He}'s got a`);
	if (slave.butt <= 1) {
		r.push(`flat and`);
		if (V.arcologies[0].FSSlimnessEnthusiast > 20 && !FutureSocieties.isActive('FSHedonisticDecadence')) {
			r.push(either("attractive", "enticing", "fashionable"));
		} else {
			r.push(either("skinny", "slim", "taut"));
		}
		r.push(`ass,`);
	} else if (slave.butt <= 2) {
		if (V.arcologies[0].FSSlimnessEnthusiast > 20 && !FutureSocieties.isActive('FSHedonisticDecadence')) {
			r.push(either("fashionable", "sleek and attractive", "small and enticing"));
		} else {
			r.push(either("small, rounded", "small but rounded", "small, sleek"));
		}
		r.push(`rear end,`);
	} else if (slave.butt <= 3) {
		r.push(`${either("big and healthy", "curved and plump", "healthy and plump")} derrière,`);
	} else if (slave.butt <= 4) {
		r.push(`${either("big bubble", "curvy and enticing", "juicy and large")} butt,`);
	} else if (slave.butt <= 5) {
		r.push(`${either("huge", "juicy and huge", "massive and undeniable")} rear end,`);
	} else if (slave.butt <= 6) {
		r.push(`${either("rather enormous", "truly massive")} posterior,`);
	} else if (slave.butt <= 7) {
		r.push(`${either("gigantic", "titanic")} ass,`);
	} else if (slave.butt <= 10) {
		r.push(`${either("gigantic", "titanic")} ass,`);
		if (slave.assignment === Job.DAIRY && V.dairyStimulatorsSetting > 1) {
			r.push(`这么大，机器在强奸${his}的肛门时，它随着震动摇晃`);
		} else if (!canWalk(slave)) {
			r.push(`大得会在${he}走路时晃动——如果${he}能走路的话——`);
		} else {
			r.push(`大得${he}一走就晃动，`);
		}
	} else if (slave.butt <= 14) {
		r.push(`${either("cushion-like", "hall-crowding")} ass,`);
		if (slave.assignment === Job.DAIRY && V.dairyStimulatorsSetting > 1) {
			r.push(`大得让机器在强奸${his}的屁股时剧烈晃动，`);
		} else if (!canWalk(slave)) {
			r.push(`大到如果${he}走路时它会不停晃动——如果${he}能走路的话——`);
		} else {
			r.push(`大得${he}走路时不停晃动，`);
		}
	} else {
		r.push(`${either("bean bag sized", "room-crowding")} ass,`);
		if (slave.assignment === Job.DAIRY && V.dairyStimulatorsSetting > 1) {
			r.push(`如此巨大，随着机器强奸${his}的肛门，它不断摇晃。`);
		} else if (!canWalk(slave)) {
			r.push(`巨大到如果${he}走路时它会无休止地晃动——如果${he}能走路的话——`);
		} else {
			r.push(`巨大得${he}走路时不停晃动，`);
		}
	}

	r.push(App.Desc.hips(slave));

	if (V.showImplantEffects === 1) {
		if (slave.fuckdoll > 0) {
			r.push(`紧身衣将${his}的臀部勒成尽可能迷人的形状，并且无论姿势如何都能保持住。`);
		} else {
			if (slave.buttImplant === 1) {
				r.push(`${His}的臀部植入物让${his}的屁股无论${he}怎么动都显得格外挺翘。`);
			} else if (slave.buttImplant === 2) {
				r.push(`${His} 的大臀部植入物使 ${his} 的屁股无论 ${he} 摆什么姿势都曲线分明地翘出来。`);
			} else if (slave.buttImplant > 2) {
				r.push(`${He} has`);
				if (slave.buttImplantType === "string") {
					r.push(`engorged string`);
				} else if (slave.buttImplantType === "normal") {
					r.push(`butt`);
				} else {
					r.push(`fillable butt`);
				}
				r.push(`植入物，而且效果显而易见。无论 ${his} 的姿势如何，${his} 的屁股看起来都同样具有人工的诱惑力。`);
			} else if (slave.buttImplant > 7) {
				r.push(`${He} has oversized`);
				if (slave.buttImplantType === "string") {
					r.push(`engorged string`);
				} else if (slave.buttImplantType === "normal") {
					r.push(`silicone butt`);
				} else {
					r.push(`fillable butt`);
				}
				r.push(`植入物，而且完全显而易见。无论${his}是什么姿势，${his}的屁股看起来都像是有人把一对过度充气的沙滩球塞进了${his}的臀肉里。`);
			} else if (slave.buttImplant > 12) {
				r.push(`${He} has oversized`);
				if (slave.buttImplantType === "string") {
					r.push(`engorged string`);
				} else {
					r.push(`fillable butt`);
				}
				r.push(`植入物，而且完全显而易见。无论${his}是什么姿势，${his}的屁股看起来就像有人把一对快要爆炸的气象气球塞进了${his}的臀瓣里。`);
			} else if (slave.buttImplant > 17) {
				r.push(`${He} has oversized`);
				if (slave.buttImplantType === "string") {
					r.push(`engorged string`);
				} else {
					r.push(`fillable butt`);
				}
				r.push(`植入物，而且完全显而易见。无论${his}什么姿势，${his}巨大的屁股都以其不可动摇的体量支配着${his}周围。`);
			}
		}
		if (FutureSocieties.isActive('FSTransformationFetishist')) {
			if (slave.buttImplant > 0) {
				r.push(`${His} 的臀部大约有 ${Math.floor((slave.buttImplant / slave.butt) * 100)}% 是植入物。`);
			}
		}
		if (V.arcologies[0].FSTransformationFetishist > 20) {
			const buttThreshold = FutureSocieties.isActive('FSSlimnessEnthusiast') ? 3 : 6;
			if (slave.butt >= buttThreshold) {
				if (slave.buttImplant / slave.butt < .25) {
					r.push(`${His} 的屁股就其尺寸而言<span class="red">自然得令人作呕</span>。`);
				} else {
					r.push(`${His} 的臀部 <span class="green">明显是植入体，</span> 正该如此。`);
				}
			}
		}
	}

	if (V.arcologies[0].FSGenderFundamentalistLawBeauty + V.arcologies[0].FSGenderRadicalistLawBeauty > 0) {
		if (slave.butt > 8 && FutureSocieties.isActive('FSAssetExpansionist')) {
			r.push(`对于时尚的女性理想来说，它太大了。`);
		} else if (slave.butt > 4 && FutureSocieties.isActive('FSAssetExpansionist')) {
			r.push(`对于流行的女性理想形象来说，这比预期的要大，但你的生态建筑喜欢大屁股，所以并不奇怪。`);
		} else if (slave.butt > 4) {
			r.push(`对于时尚的女性理想来说，它太大了。`);
		} else if (slave.butt < 3) {
			r.push(`对于时尚的女性理想来说，它太小了。`);
		}
	} else if (V.arcologies[0].FSSlimnessEnthusiastLaw === 1 && (slave.butt > 1)) {
		r.push(`对于时尚的女性理想形象来说，它太大了。`);
	} else if (V.arcologies[0].FSHedonisticDecadenceLaw2 === 1 && (slave.butt < 5)) {
		r.push(`对于时尚的女性理想来说，它太小了。`);
	}

	if ((slave.physicalAge <= 3 && slave.butt >= 8) ||
		(slave.physicalAge <= 12 && slave.butt >= 12) ||
		(slave.physicalAge > 12 && slave.butt > 17)
	) {
		if (slave.fuckdoll > 0) {
			r.push(`对于 Fuckdoll 来说，拥有巨大屁股的困难大大减少，因为 ${he} 几乎总是被束缚、静止不动，或者两者都有。`);
		} else {
			if (canWalk(slave)) {
				r.push(`${His} 的臀部过于巨大，${him} 移动起来都很困难。`);
				if (slave.muscles > 95) {
					r.push(`不过，${he}体格如此强壮，${he}只要加把劲就能应付，使用${his}`);
					if (hasBothArms(slave)) {
						r.push(`arms`);
					} else {
						r.push(`arm`);
					}
					r.push(`to support them.`);
				} else if (slave.muscles > 30) {
					r.push(`${He} 几乎无法独自走到 ${his} 英尺远，通常走路时会把 ${his} ${hands} 嵌入 ${his} 臀部以帮助支撑体重。`);
				} else if (slave.muscles > 5) {
					r.push(`${He}需要搀扶才能站到${his}双脚上，只要${he}能做到，就会尽量把${his}硕大的臀部搁到附近的任何表面上。`);
				} else {
					r.push(`${He} 无法独自走到 ${his} 的脚边，宁愿坐在 ${his} 巨大的屁股上也不愿站起来。`);
				}
			} else {
				r.push(`合起来几乎和 ${his} 的躯干一样大，使 ${him} 大约有半个臀部那么大。`);
			}
			if (slave.butt > 15) {
				if (V.buttAccessibility === 1) {
					r.push(`对${him}而言幸运的是，这套顶层公寓经过了改造，配有后部，便于日常生活`);
				} else {
					if (descType === DescType.MARKET) {
						r.push(`${He}'ll have`);
					} else {
						r.push(`${He} has`);
					}
					r.push(`在你的顶层公寓里生活很麻烦，因为这里并不是为长着臀部的${girl}设计的`);
				}
				r.push(`比标准门道更宽。`);
			}
		}
	}

	if (slave.fuckdoll === 0) {
		if (slave.markings === "heavily freckled") {
			r.push(`${His}的雀斑在${his}的下背部特别密集。`);
		} else if (slave.markings === "freckles") {
			r.push(`${His}下背部布满淡淡的雀斑。`);
		}
	}

	if (slave.tailShape === "cat") {
		r.push(`${He}有一条又长又细的，${slave.tailEffect === "none" ? `${slave.tailColor} ${App.Utils.translate("cat")} tail` : `${slave.tailColor} colored ${App.Utils.translate("cat")} tail with ${slave.tailEffect},`} 当 ${he} 专注于某项任务时，它往往会左右摆动。`);
	} else if (slave.tailShape === "leopard") {
		r.push(`${He} 有一条长长的、尖端为白色的${slave.tailEffect === "none" ? `${slave.tailColor} leopard tail` : `${slave.tailColor} colored leopard tail with ${slave.tailEffect}`}。它的腹部是白色的，上面布满 ${slave.patternColor} 斑点，这些斑点在靠近尾端处形成不完整的环带。当 ${he} 专注于某项任务时，尾巴往往会左右摆动。`);
	} else if (slave.tailShape === "tiger") {
		r.push(`${He} 有一条长长的 ${slave.tailEffect === "none" ? `${slave.tailColor} tiger tail` : `${slave.tailColor} colored tiger tail with ${slave.tailEffect}`}，长度约为 ${his} 身体的一半，上面布满清晰的 ${slave.patternColor} 竖条纹。当 ${he} 专注于某项任务时，尾巴往往会左右摆动。`);
	} else if (slave.tailShape === "jaguar") {
		r.push(`${He} 有一条长长的、尖端为黑色的${slave.tailEffect === "none" ? `${slave.tailColor} jaguar tail` : `${slave.tailColor} colored jaguar tail with ${slave.tailEffect}, that's`} covered in ${slave.patternColor} rosettes. ${He} 在……时往往会使其左右摆动 ${he} is focused on a task.`);
	} else if (slave.tailShape === "lion") {
		r.push(`${He} has a long ${slave.tailEffect === "none" ? `${slave.tailColor} lion tail that ends` : `${slave.tailColor} colored lion tail with ${slave.tailEffect}, ending`} in a ${slave.hColor} tuft of hair. It can be seen swaying from side to side when ${he} is focusing on a task.`);
	} else if (slave.tailShape === "dog") {
		r.push(`${He} has a bushy, ${slave.tailEffect === "none" ? `${slave.tailColor} ${App.Utils.translate("dog")} tail` : `${slave.tailColor} colored ${App.Utils.translate("dog")} tail with ${slave.tailEffect}`}. ${He} tends to wag it energetically when ${he} gets exited.`);
	} else if (slave.tailShape === "wolf") {
		r.push(`${He} 有一条长而蓬松的狼尾，上面覆盖着浓密的 ${slave.tailEffect === "none" ? `${slave.tailColor} fur` : `带 ${slave.tailEffect} 的 ${slave.tailColor} 色毛发`}. It tends to wag energetically when ${he} gets exited.`);
	} else if (slave.tailShape === "jackal") {
		r.push(`${He} has a bushy, black-tipped and ${slave.tailEffect === "none" ? `${slave.tailColor}的胡狼尾` : `${slave.tailColor}的彩色胡狼尾，带有${slave.tailEffect}`}. It tends to wag energetically when ${he} gets exited.`);
	} else if (slave.tailShape === "hyenaspotted") {
		r.push(`${He} 有一条短而呈刷状、尖端为黑色的 ${slave.tailEffect === "none" ? `${slave.tailColor} 色的鬣狗尾巴` : `${slave.tailColor}的彩色鬣狗尾，带有${slave.tailEffect}`}. It wags when ${he} gets excited, and raises cutely when ${he} focuses intently on a task.`);
	} else if (slave.tailShape === "hyenastriped") {
		r.push(`${He} has a short, bushy ${slave.tailEffect === "none" ? `${slave.tailColor} 色的鬣狗尾巴` : `${slave.tailColor}的彩色鬣狗尾，带有${slave.tailEffect}`}.`);
	} else if (slave.tailShape === "fox") {
		r.push(`${He} has a soft and fluffy, ${slave.tailEffect === "none" ? `${slave.tailColor}的${App.Utils.translate("fox")}尾巴` : `${slave.tailColor}用${slave.tailEffect}给${App.Utils.translate("fox")}尾巴染了色`}.`);
	} else if (slave.tailShape === "kitsune") {
		r.push(`${He} has nine incredibly soft and fluffy, ${slave.tailEffect === "none" ? `${slave.tailColor}的${App.Utils.translate("fox")}尾巴` : `${slave.tailColor}用${slave.tailEffect}给${App.Utils.translate("fox")}几条尾巴染了色`}; 摸起来手感美妙至极。`);
	} else if (slave.tailShape === "tanuki") {
		r.push(`${He} has a long and fluffy, ${slave.tailEffect === "none" ? `${slave.tailColor} 狸猫尾巴，带有` : `${slave.tailColor}色的狸猫尾巴，带有${slave.tailEffect}和`} a ${slave.patternColor} 中间有一条条纹贯穿而下。`);
	} else if (slave.tailShape === "raccoon") {
		r.push(`${He} has a long and fluffy, ${slave.tailEffect === "none" ? `${slave.tailColor} 浣熊尾巴，带有` : `${slave.tailColor}色的浣熊尾巴，带有${slave.tailEffect}和`} ${slave.patternColor} 一圈圈环纹沿着它的长度延伸。`);
	} else if (slave.tailShape === "rabbit") {
		r.push(`${He} has a short and fluffy, ${slave.tailEffect === "none" ? `${slave.tailColor} ${App.Utils.translate("rabbit")} 尾巴` : `${slave.tailColor}用${slave.tailEffect}给${App.Utils.translate("rabbit")}尾巴染了色`}.`);
	} else if (slave.tailShape === "squirrel") {
		r.push(`${He} has a big and bushy, ${slave.tailEffect === "none" ? `${slave.tailColor} ${App.Utils.translate("squirrel")} 尾巴` : `${slave.tailColor}用${slave.tailEffect}给${App.Utils.translate("squirrel")}尾巴染了色`}.`);
	} else if (slave.tailShape === "rat") {
		r.push(`${He} 有着又长又粗、几乎覆满鳞片的 ${slave.tailEffect === "none" ? `${slave.skin} tail` : `${slave.skin}尾巴，带有${slave.tailEffect}`}. ${He} sometimes curls it around various things, but it's not strong or dextrous enough to use meaningfully.`);
	} else if (slave.tailShape === "mouse") {
		r.push(`${He} has a long, thin ${slave.tailEffect === "none" ? `${slave.skin} tail,` : `${slave.skin}尾巴，带有${slave.tailEffect}，`} 覆盖着一层非常薄的 ${slave.hColor} fur.`);
	} else if (slave.tailShape === "horse") {
		r.push(`${He} has a long ${App.Utils.translate("horse")} tail consisting of ${slave.hColor} hair.`);
	} else if (slave.tailShape === "bird") {
		r.push(`${He} has a bundle of soft, ${slave.tailEffect === "none" ? `${slave.tailColor}的尾羽` : `${slave.tailColor}的彩色尾羽，带有${slave.tailEffect}`}. 尾巴呈阶梯状，即中间的羽毛最长，越往两侧长度越短。`);
	} else if (slave.tailShape === "phoenix") {
		r.push(`${He} has a bundle of magnificent, ${slave.tailEffect === "none" ? `${slave.tailColor} 尾羽，` : `${slave.tailColor}色的尾羽，带有${slave.tailEffect}。它们`} give off a luminescent glow when in the dark. The tail is graduated, meaning that the feathers are longest in the middle and decrease in length the further away they go from the middle.`);
	} else if (slave.tailShape === "peacock") {
		r.push(`${He} has a bundle of iridescent, ${slave.tailEffect === "none" ? `${slave.tailColor} 孔雀尾羽` : `${slave.tailColor}色的孔雀尾羽，带有${slave.tailEffect}`}; ${his} 尾巴可以展开以自豪地展示 ${his} pretty feathers.`);
	} else if (slave.tailShape === "raven") {
		r.push(`${He} has a bundle of ${slave.tailEffect === "none" ? `${slave.tailColor} 渡鸦尾羽` : `${slave.tailColor}色的渡鸦尾羽，带有${slave.tailEffect}`}. 尾巴呈阶梯状，即中间的羽毛最长，越往两侧长度越短。`);
	} else if (slave.tailShape === "swan") {
		r.push(`${He} has a small bundle of short ${slave.tailEffect === "none" ? `${slave.tailColor} 的天鹅尾羽，那` : `${slave.tailColor}用${slave.tailEffect}给天鹅尾羽上了色，它们`} have a slight upwards curve to them. The tail is graduated, meaning that the feathers are longest in the middle and decrease in length the further away they go from the middle.`);
	} else if (slave.tailShape === "sheep") {
		r.push(`${He} has a short and soft ${slave.tailEffect === "none" ? `${slave.tailColor}的羊尾` : `${slave.tailColor}的彩色绵羊尾，带有${slave.tailEffect}`}.`);
	} else if (slave.tailShape === "cow") {
		r.push(`${He} has a long ${slave.tailEffect === "none" ? `${slave.tailColor}一条${App.Utils.translate("cow")}的尾巴，带有` : `${slave.tailColor}用${slave.tailEffect}给${App.Utils.translate("cow")}尾巴染了色，并且`} a small tuft of ${slave.hColor} hair at its end; ${he} 常常心不在焉地拍打东西。`);
	} else if (slave.tailShape === "gazelle") {
		r.push(`${He} has a short and silky, ${slave.tailEffect === "none" ? `${slave.tailColor} 瞪羚尾巴，带有` : `${slave.tailColor}色的瞪羚尾巴，带有${slave.tailEffect}和`} a ${slave.patternColor} 中间有一条条纹。`);
	} else if (slave.tailShape === "deer") {
		r.push(`${He} has a short and soft, ${slave.tailEffect === "none" ? `${slave.tailColor}的鹿尾` : `${slave.tailColor}的彩色鹿尾，带有${slave.tailEffect}，`} that tends to wiggle when ${he} gets exited.`);
	} else if (slave.tailShape === "succubus") {
		r.push(`${He} has a long and slim, ${slave.skin} succubus tail; the tail ends in a soft ${slave.tailEffect === "none" ? `${slave.tailColor}的心形` : `${slave.tailColor}的彩色心形，带有${slave.tailEffect}`}.`);
	} else if (slave.tailShape === "dragon") {
		r.push(`${He} 有一条又长又粗的龙尾; the tail is covered in ${slave.tailEffect === "none" ? `${slave.tailColor} scales` : `带 ${slave.tailEffect} 的 ${slave.tailColor} 色鳞片`}.`);
	} else if (slave.tail === "stinger") {
		r.push(`${He} has a long and segmented, ${slave.tailEffect === "none" ? `${slave.tailColor}的蝎尾` : `${slave.tailColor}的彩色蝎尾，带有${slave.tailEffect}`} made of advanced synthetic alloys. The tail ends in a sharp stinger that can fire projectiles. Its projectiles can kill or incapacitate.`);
	} else if (slave.tail === "combat") {
		r.push(`${He} has a very long, ${slave.tailEffect === "none" ? `${slave.tailColor} 金属尾巴，` : `${slave.tailColor}色的金属尾巴，带有${slave.tailEffect}。它`} 可以抽打、缠绕，并能按指令弹出锋利的尖刺。`);
	} else if (slave.tail === "sex") {
		r.push(`${He} has a long and slender, ${slave.tailEffect === "none" ? `${slave.tailColor} tail` : `带 ${slave.tailEffect} 的 ${slave.tailColor} 色尾巴`}. 虽然不强壮，但非常灵巧，末端有一个小巧的肉质铲形尖端，可以按指令振动并分泌润滑液。`);
	}

	r.push(App.Desc.mods(slave, "buttock"));
	return r.join(" ");
};
