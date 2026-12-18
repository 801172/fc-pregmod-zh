// cSpell:ignore Oooooh, chang'ao, abayas, Oooh

App.Events.rePregInventorShowOff = class rePregInventorShowOff extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.pregInventor === 1,
		];
	}

	actorPrerequisites() {
		return [
			[
				s => s.ID === V.pregInventorID,
				s => s.bellyPreg >= 600000,
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.fuckdoll === 0,
				s => s.devotion > 50
			],
		];
	}

	execute(node) {
		const [slave] = this.actors.map(a => getSlave(a));
		const {
			He, His,
			he, his, him, himself, woman, hers
		} = getPronouns(slave);
		const legs = hasBothLegs(slave) ? `legs` : `leg`;
		const arms = hasBothArms(slave) ? `arms` : `arm`;
		const {title: Master, say: say} = getEnunciation(slave);
		App.Events.drawEventArt(node, slave);
		const tvCost = 10000;
		let r = [];

		r.push(
			`Your broodmother,`,
			App.UI.DOM.combineNodes(App.UI.DOM.slaveDescriptionDialog(slave), `,`),
			`一直在使用你提供的资源 ${him} 来拓展与超孕奴隶发生性关系的可能性。 ${He} 一直在努力工作，终于准备好展示了 ${his} results. Your assistant gives you a list of the slave's innovations and you decide to give one a try:`
		);
		App.Events.addParagraph(node, r);

		const responses = [
			new App.Events.Result(`Have ${him} show off ${his} 高级孕妇秋千体操运动的发展。`, swing),
			new App.Events.Result(`Have ${him} 为你提供一场训练有素的辅助脱衣舞表演`, strip),
		];
		if (V.spa !== 0) {
			responses.push(new App.Events.Result(`在你新的疗效明胶池中享受一场“果冻”摔跤游戏。`, wrestle));
		}

		App.Events.addResponses(node, responses);

		/** @returns {DocumentFragment} */
		function swing() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`${He} is brought into your office alongside ${his} invention: a customized maternity swing. It is a true marvel of Free Cities engineering, resembling something designed for use with large marine mammals rather than a sex aid for a pregnant ${woman}. 它经过特殊改装，既能支撑使用者及其性伴侣，又能将他们悬吊在空中，使他们能够尝试那些因奴隶重度怀孕而原本无法实现的性爱体位'的体积和尺寸。光是看着你的仆役费力把${SlaveTitle(slave)}塞进一个足以让常人显得渺小的装置里，就足以让你兴奋，而你'已经完全准备好与 ${him} by the time they've hooked you both into the device. The maternity swing is controlled via a vocal command system and, as your menials retreat to give you time alone, you instruct it to lift both you and ${him} into the air.`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`加固的丝绸吊带在奴隶腹部的重量下微微绷紧，但没有发出任何声响，很快你就发现自己悬在半空中，与 ${his}`);
			if (slave.vagina >= 10) {
				r.push(`huge, weeping pussy lips`);
			} else if (slave.vagina >= 6) {
				r.push(`loose pussy`);
			} else if (slave.vagina >= 3) {
				r.push(`pussy`);
			} else {
				r.push(`tight little pussy`);
			}
			r.push(`at perfect eye level. You go down on ${him} to get ${him} primed and enjoy the feeling of`);
			if (hasAnyLegs(slave)) {
				r.push(`${his} ${legs} wrapping around your head`);
			} else {
				r.push(`${his} 残肢挤压着你头部的两侧`);
			}
			r.push(`as you bring ${him} to climax.`);
			seX(slave, "vaginal", V.PC, "penetrative");
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`在奴隶的温柔指导下，你在空中转动你们两人的身体，使得 ${he} 能以反向牛仔女上位骑乘你。 ${VCheck.Vaginal(slave, 2)} You then switch ${him} around, allowing ${his} 腹部完全遮住你的视线，当 ${he} rides you in the traditional cowgirl position. The contents of ${his} 子宫的重量已经膨胀到这种姿势在以前会对双方的健康都造成危险，甚至 ${hers}, if not completely impossible, and the illusion of having sex while perpetually on the knife's edge of being flattened by literal tons of baby-packed slave flesh sends you over the edge. You`);
			if (V.PC.dick !== 0) {
				r.push(`ejaculate into ${him}, your cum dripping out of ${his} 阴道，溅落在下方的地面上。`);
			} else {
				r.push(`高潮，同时你与塞得满满当当的孕奴转为磨豆腐姿势，保持着被 ${his} body foremost in your mind.`);
			}
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`You explore many other sexual positions before commanding the maternity swing to take you back to earth. You extricate yourself from the device, but leave ${him} inside of it. ${He} 在装置里轻轻转了个圈，炫耀着 ${his} hyper-inflated body${(hasAnyLegs(slave)) ? `, the tips of ${his} toes barely touching the ground` : ``}.`);
			App.Events.addParagraph(frag, r);
			r = [];
			if (canTalk(slave)) {
				r.push(
					Spoken(slave, `"So what did you think, ${Master}?"`),
					`${he} asks. ${He} purses ${his} 嘴唇的轮廓，等待着你的回应。`
				);
			} else {
				r.push(`${He} motions to you, making it clear ${he}'s正等待着你的评判。`);
			}
			slave.devotion += 5;
			r.push(followUp());
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function strip() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`当你的奴隶走进门时，你首先注意到的是她那 ${he} struts in with apparent ease. It'自从你之后已经过了相当久've seen ${him} 走起路来毫无优雅可言，但 ${he} does so now. ${He} 转过身，让你看了看 ${his}`);
			if (slave.butt > 11) {
				r.push(`debilitating, insanely enormous ass`);
			} else if (slave.butt > 5) {
				r.push(`huge ass`);
			} else if ((slave.buttImplant / slave.butt) > .60) {
				r.push(`implant-swollen ass cheeks`);
			} else if (slave.butt > 2) {
				r.push(`plump ass`);
			} else {
				r.push(`slender ass`);
			}
			r.push(`and then shakes ${his} booty,`);
			if (canSee(slave)) {
				r.push(`glancing over ${his} shoulder to see`);
			} else if (canHear(slave)) {
				r.push(`turning ${his} head to hear`);
			} else {
				r.push(`waiting patiently to find out`);
			}
			r.push(`how you react. You prompt ${him} to continue and ${he} 转过身向你走来，只有当……时才停下 ${his} massive belly is looming in front of you, almost touching you. You look over the apex of ${his} stomach to consider the "invention" ${he}'s developed to enable ${his} miraculous mobility.`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`大量杂役奴隶已被重新调配并接受专门训练，以协助你的超级母巢和 ${his} incredible belly. These menials,`);
			if (V.arcologies[0].FSPaternalist > 60) {
				r.push(`配备了昂贵的安全装备，以在她们可能面临的危险活动中提供保护,`);
			} else if (V.arcologies[0].FSRepopulationFocus > 60) {
				r.push(`她们自己怀孕了，不过肚子远没有那么大,`);
			} else if (V.arcologies[0].FSRestart > 60) {
				r.push(`质量低劣的货色，不适合充当繁育者,`);
			} else if (V.arcologies[0].FSPastoralist > 60) {
				r.push(`她们硕大、胀满乳汁的乳房紧贴在您奴隶的身体上，溢出了乳汁,`);
			} else if (V.arcologies[0].FSAssetExpansionist > 60) {
				r.push(`她们巨大的乳房和臀部为你那极度膨胀的超母体娇嫩肉体充当异域风情的软垫,`);
			} else if (V.arcologies[0].FSTransformationFetishist > 60) {
				r.push(`她们巨大的人工植入乳房和臀部，显然是为了最大限度地发挥作为垫子的作用，供你那极度膨胀的超母体使用,`);
			} else if (V.arcologies[0].FSPhysicalIdealist > 60) {
				r.push(`她们用力时，那令人赞叹的肌肉起伏律动,`);
			} else if (V.arcologies[0].FSHedonisticDecadence > 60) {
				r.push(`考虑到她们如此丰满，力量却出奇地强，非常胜任她们的工作,`);
			} else if (V.arcologies[0].FSChattelReligionist > 60) {
				if (V.arcologies[0].FSChattelReligionistLaw2 === 0) {
					r.push(`dressed in skimpy monks habits`);
				} else {
					r.push(`completely nude`);
				}
				r.push(`履行职守时眼中闪烁着崇高的狂热,`);
			} else if (V.arcologies[0].FSYouthPreferentialist > 60) {
				r.push(`刚刚达到你生态建筑中法定同意年龄，显然急于证明自己,`);
			} else if (V.arcologies[0].FSMaturityPreferentialist > 60) {
				r.push(`丰满的熟女，带着一丝母性柔情，支持你那位超级母体疯狂的孕期,`);
			} else if (V.arcologies[0].FSSlimnessEnthusiast > 60) {
				r.push(`lithe and possessed of wiry strength,`);
			} else if (V.arcologies[0].FSStatuesqueGlorification > 60) {
				r.push(`身材高挑得惊人，完全能够应付你那极度膨胀的超级母体,`);
			} else if (V.arcologies[0].FSPetiteAdmiration > 60) {
				r.push(`身材娇小，正竭尽全力挪动 ${him},`);
			} else if (V.arcologies[0].FSSlaveProfessionalism > 60) {
				r.push(`机敏的奴隶，能完美地把注意力转移到你那位超级孕期的明星身上,`);
			} else if (V.arcologies[0].FSIntellectualDependency > 60) {
				r.push(`极度兴奋，在如此贴近大片肉体时难以保持专注,`);
			} else if (V.arcologies[0].FSRomanRevivalist > 60) {
				r.push(`身穿暴露的罗马军团服饰仿制品,`);
			} else if (V.arcologies[0].FSNeoImperialist > 60) {
				r.push(`身穿勾勒出紧致身材的暴露紧身衣,`);
			} else if (V.arcologies[0].FSAztecRevivalist > 60) {
				r.push(`clad only in exotic feathers,`);
			} else if (V.arcologies[0].FSEgyptianRevivalist > 60) {
				r.push(`身穿由黄铜色和绿松石色珠子制成的及踝塔尔汗长袍,`);
			} else if (V.arcologies[0].FSEdoRevivalist > 60) {
				r.push(`dressed in skimpy noh theater costumes,`);
			} else if (V.arcologies[0].FSArabianRevivalist > 60) {
				r.push(`她们撩人的身段被宽松的阿巴亚长袍遮掩得端庄起来,`);
			} else if (V.arcologies[0].FSChineseRevivalist > 60) {
				r.push(`身穿传统丝绸长袄和莲花鞋,`);
			} else if (V.arcologies[0].FSAntebellumRevivalist > 60) {
				r.push(`dressed in skimpy sheer white gowns,`);
			} else {
				r.push(`他们的衣着经过特意挑选，用以补充和衬托你的超级蜂母自己的装束,`);
			}
			r.push(`act to support ${his} movements as ${he} teases you, seemingly heedless of their own safety. Their ego has been subsumed in pursuit of their duties and, as they fall into place to hold up ${his} gargantuan belly with each of ${his} 最细微、最不经意的动作，都让你觉得他们更像是 ${his} will than independent beings. Your hyperbroodmother leans forward, just the slightest bit, as you consider ${his} assistants, and presses ${his} unfathomable stomach into your crotch. As ${he} does so, two of ${his} assistants slide under ${his} belly with practiced ease, cushioning it with their bodies to prevent it from touching the cold ground. No sound passes their lips as the gargantuan organ crushes down on them, but you can hear their bones creak.`);
			App.Events.addParagraph(frag, r);
			r = [];
			if (canTalk(slave)) {
				r.push(Spoken(slave, `"Oooh, someone likes what they see,"`));
				r.push(`${he} ${say}s.`);
			} else {
				r.push(`${He} can't speak, but ${he} does grin and roll ${his} 让你的腹部在膝上上下起伏片刻, ${his} servants lifting and supporting ${him} from the periphery such that ${he} 似乎随意地掌控着 ${his} immobilizing bulk.`);
			}
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`直到这时你才意识到`);
			if (V.PC.dick !== 0) {
				r.push(`你的阴茎硬得像一根钢铁。`);
			} else {
				r.push(`你的小猫咪简直要淹没在雌性精液里了。`);
			}
			r.push(`You move to touch ${his} belly, but ${he} 向后退去，让它刚好够不着。`);
			App.Events.addParagraph(frag, r);
			r = [];
			if (canTalk(slave)) {
				r.push(
					Spoken(slave, `"如果您允许的话，${Master}，"`),
					`${he} ${say}s teasingly,`,
					Spoken(slave, `"我想再炫耀一下我的“发明”。"`)
				);
			} else {
				r.push(`${He} smirks and`);
				if (hasAnyArms(slave)) {
					r.push(`motions to you that ${he}'想再稍微逗你一会儿。`);
				} else {
					r.push(`one of ${his} 仆人们似乎读懂了女主人的心思，向你示意你的奴隶还有大东西要展示。`);
				}
			}
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`You motion for ${him} to continue.`);
			if (hasAnyArms(slave)) {
				r.push(`${He} lifts ${his} ${arms} over ${his} 什么，又开始旋转起来，让你尽情欣赏 ${his}`);
			} else {
				r.push(`${His} servants spin ${him} 再次，让你饱览 ${his}`);
			}
			if (slave.boobs >= 20000) {
				r.push(`eye-wateringly massive tits`);
			} else if (slave.boobs >= 3000) {
				r.push(`huge tits`);
			} else if ((slave.boobsImplant / slave.boobs) >= .60) {
				r.push(`luscious, augmented tits`);
			} else {
				r.push(`petite breasts`);
			}
			r.push(`and`);
			if (slave.butt > 11) {
				r.push(`couch-smothering ass cheeks.`);
			} else if (slave.butt > 5) {
				r.push(`enormous ass.`);
			} else if ((slave.buttImplant / slave.butt) > .60) {
				r.push(`implant-filled ass.`);
			} else if (slave.butt > 2) {
				r.push(`delicious-looking ass.`);
			} else {
				r.push(`small ass.`);
			}
			r.push(`随着 ${he} spins, ${his} servants support ${his} 动作，利用自己的身体来缓冲和推进 ${him} in the direction ${he} wants. They move in a limp manner that seems to blend into ${his} body, keeping the focus of your attention on your slave's form rather than theirs. One enters your office with a portable stripper stage, complete with pole, and your slave makes ${his} way over to it.`);
			if (canTalk(slave)) {
				r.push(
					Spoken(slave, `"There were some... sacrifices,"`),
					`${he} ${say}s,`,
					Spoken(slave, `"to get where we are today."`)
				);
				if (hasAnyArms(slave)) {
					r.push(`${He} raises ${his} ${arms} as ${his} myriad servants plaster themselves to ${his} monolithic body, raising ${his} 相当大的体积到足够的高度以允许 ${him} to take hold of the pole.`);
				} else {
					r.push(`${He} 抬起一截纤细的残肢，以及一根 ${his} 无数仆从背贴着背，紧挨着 ${him} to help support ${his} weight as the others push ${him} 摆好位置，一只手向上游走，营造出这样一个幻觉：就在这一刻，你那截肢的 broodmother 重归完整，再次抓住了杆子。`);
				}
			} else {
				if (hasAnyArms(slave)) {
					r.push(`${He} 向你示意，曾有一些牺牲，举起 ${his} ${arms} as ${his} myriad servants plaster themselves under ${his} monolithic belly, raising ${his} 可观的躯体至足够的高度，以便 ${him} to take hold of the pole.`);
				} else {
					r.push(`The servant serving as the "mouth" for your mute, limbless hyperpregnant slave motions to you that there were some sacrifices. Your slave raises a dainty stub and one of ${his} 无数仆从背贴着背，紧挨着 ${him} to help support ${his} weight as the others push ${him} 摆好位置，一只手向上游走，营造出这样一个幻觉：就在这一刻，你那截肢的 broodmother 重归完整，再次抓住了杆子。`);
				}
			}
			App.Events.addParagraph(frag, r);
			r = [];
			if (canTalk(slave)) {
				r.push(Spoken(slave, `"不过，我想你会发现的。.."`), `${he} ${say}s.`);
			} else if (hasAnyArms(slave)) {
				r.push(`${He} motions that "${he} believes you'll find," 随后陷入娇羞的沉默。`);
			} else {
				r.push(`${His} mouthpiece motions that your slave "believes you'll find," 随后陷入娇羞的沉默。`);
			}
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`${He}'正绕着杆子旋转，让你想起 ${his} earlier motions. ${He} seems weightless, ${his} 庞大的身躯被完美支撑着，全然不顾那些支撑者付出的个人代价 ${him}. 你的目光转向几名一动不动的仆人，他们被 ${his} careening bulk. They're piled up against a side wall, but inconspicuous. You can't recall when they collapsed, or when they were dragged away. The passiveness with which your slave's glorified human clothing moves makes even the collapsed menials seem natural and perfectly reasonable — 只是你的超级母巢活动身体时会发生的事 ${his} body, sometimes. Not an abuse of another person. More like flexing a limb.`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`${His} 仆人们向上涌起，彼此堆叠在一起并旋转 ${him}. ${He} 翻了个倒立，有那么一瞬间，你担心 ${he} might fall with disastrous consequences. The mass of human bodies working in tandem to protect and enable ${him} 动作却配合得天衣无缝，于是你得以欣赏到一名肚子大得不可思议的奴隶`);
			if (hasAnyLegs(slave)) {
				r.push(`倒挂旋转，一条腿勾在脱衣舞钢管上,`);
			} else {
				r.push(`spinning upside down`);
			}
			r.push(`然后轻巧而缓慢地完成了一次身体倒转, ${his} 巨大的倒置腹部转动时，比其余部位仅慢了短短一瞬 ${him}. ${He} 又转了几下，然后翻回正常的站立姿势，俯下身来 ${his} stomach and once again slightly crushing ${his} now visibly exhausted servants as ${he} performs a mock bow.`);
			App.Events.addParagraph(frag, r);
			r = [];
			if (canTalk(slave)) {
				r.push(
					Spoken(slave, `"That it was worth it!"`),
					`${he} ${say}s, finishing ${his} earlier statement.`,
					Spoken(slave, `"So, what do you think?"`),
					`${he} asks. ${He} 看起来甚至一点都不气喘。`
				);
			} else if (hasAnyArms(slave)) {
				r.push(`${He} 向你示意，传达着……的最后一部分 ${his} earlier message: "that it was worth it!" ${He} then indicates that ${he} is waiting for your opinion. You note that ${he} hasn't even broken a sweat.`);
			} else {
				r.push(`${His} 代言人向你示意，传达了你奴隶先前开始传递的信息的最后部分: "that it was worth it!" 随后那名仆役表示，你的奴隶正在等待你对 ${his} work. You note that your hyperbroodmother hasn't even broken a sweat.`);
			}
			r.push(followUp());
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function wrestle() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`Your slave asks you to meet ${him} in your spa. Upon entering, you take a moment to enjoy the`);
			if (V.spaDecoration === "Paternalist") {
				r.push(`那装饰奢华的浴池，以及房间墙壁上众多屏幕上播放的、激发智识的节目。`);
			} else if (V.spaDecoration === "Repopulationist") {
				r.push(`sight of all of the maternity aid devices scattered throughout the room. Whatever the nature of ${his} 发明，你奴隶的玩物必定能很好地融入这些特别的浴室。`);
			} else if (V.spaDecoration === "Eugenics") {
				r.push(`看到这种二元化的、按等级划分的设施。`);
			} else if (V.spaDecoration === "Pastoralist") {
				r.push(`随着蒸汽飘散在房间里的淡淡奶味，以及看到你那超巨型奴隶使用这些设施时绝对必需的众多辅助设备。`);
			} else if (V.spaDecoration === "Asset Expansionist") {
				r.push(`看到你那超巨型奴隶使用这些设施时绝对必需的辅助设备。`);
			} else if (V.spaDecoration === "Transformation Fetishist") {
				r.push(`看到房间里散落着各种手术康复器械。`);
			} else if (V.spaDecoration === "Physical Idealist") {
				r.push(`看到房间里散落着各种轻度冲击健身器械。`);
			} else if (V.spaDecoration === "Hedonistic") {
				r.push(`闻到设施内众多豪华泳池周围丰盛食物的香气。`);
			} else if (V.spaDecoration === "Chattel Religionist") {
				r.push(`看到仪式泳池以及房间里散落的各种信仰圣像。`);
			} else if (V.spaDecoration === "Youth Preferentialist") {
				r.push(`水上乐园主题设施营造出的狂欢氛围。`);
			} else if (V.spaDecoration === "Gender Radicalist") {
				r.push(`看到房间里许多屏幕上播放的极端插入式色情内容。`);
			} else if (V.spaDecoration === "Gender Fundamentalist") {
				r.push(`看到房间里许多屏幕上播放的传统主义色情内容。`);
			} else if (V.spaDecoration === "Maturity Preferentialist") {
				r.push(`看到散布在房间各处的许多实用型美容设备和服务站。`);
			} else if (V.spaDecoration === "Slimness Enthusiast") {
				r.push(`设施的舒适氛围。`);
			} else if (V.spaDecoration === "Degradationist") {
				r.push(`sight of the all-seeing cameras scattered throughout the room. You give a nod to one of the obvious ones, knowing there's an audience watching.`);
			} else if (V.spaDecoration === "Roman Revivalist") {
				r.push(`宽敞浴池底部的性爱马赛克图案。`);
			} else if (V.spaDecoration === "Aztec Revivalist") {
				r.push(`金色神像、异域动物标本，以及热带草药的温暖气息。`);
			} else if (V.spaDecoration === "Egyptian Revivalist") {
				r.push(`弥漫房间的浓郁香水味，以及暖意融融、芦苇环绕的池水。`);
			} else if (V.spaDecoration === "Edo Revivalist") {
				r.push(`石砌温泉池上升腾的蒸汽。`);
			} else if (V.spaDecoration === "Arabian Revivalist") {
				r.push(`鲜艳的瓷砖图案，以及蒸汽空气中浓郁的香水味。`);
			} else if (V.spaDecoration === "Chinese Revivalist") {
				r.push(`房间里弥漫着令人窒息的阴郁气氛。`);
			} else if (V.spaDecoration === "Body Purist") {
				r.push(`设施的舒适氛围。`);
			} else if (V.spaDecoration === "Neo-Imperialist") {
				r.push(`看到郁郁葱葱的绿植、明亮的高科技灯光和冒着热气的中央浴池。`);
			} else if (V.spaDecoration === "Antebellum Revivalist") {
				r.push(`浓重的湿气，就像南方甜蜜的夏日。`);
			} else {
				r.push(`看到它宽敞的浴池和宜人的氛围。`);
			}
			r.push(`你的目光随后落在想必是 ${his} invention: a new pool, set in a corner. It's not Olympic size, but it is quite large compared to most of your other pools — a large oval — and it is completely filled with a clear, gooey substance. Lounging in it, facing you and with ${his} 巨大的肚子鼓出来，刚好让你能欣赏到 ${his} bulging "outie" 肚脐，是你的奴隶，穿着一套诱人的比基尼，似乎已经被灌满泳池的那种黏稠物浸透了。 ${He}`);
			if (hasAnyArms(slave)) {
				r.push(`朝你挥挥手，然后轻轻向前翻滚到 ${his} astounding pregnancy,`);
			} else {
				r.push(`waves a stub at you and then pokes it at a holographic remote array hovering nearby. A mobility assistance device in the pool rolls ${him} forward onto ${his} astounding pregnancy,`);
			}
			if (slave.boobs >= 20000) {
				r.push(`causing ${his} 无比巨大的乳房，啪地一声重重垂到泳池边的瓷砖上 "thwack."`);
			} else if (slave.boobs >= 3000) {
				r.push(`resting ${his} 在泳池边缘，硕大的乳房被挤得向上顶进 ${his} chin as ${he} looks up at you.`);
			} else if ((slave.boobsImplant / slave.boobs) >= .60) {
				r.push(`resting ${his} 在泳池边缘，被植入物撑得巨大的乳房被挤得向上顶进 ${his} chin as ${he} looks up at you.`);
			} else {
				r.push(`giving you a nice view of ${his} cute tits.`);
			}
			App.Events.addParagraph(frag, r);
			r = [];
			if (canTalk(slave)) {
				r.push(
					Spoken(slave, `"Hi, ${Master},"`),
					`${he} ${say}s.`,
					App.UI.DOM.makeElement("span", Spoken(slave, `"Oooooh...`), "italic"),
					Spoken(slave, `you have no idea how good this feels. My aching belly is warmed all through — well? 你何不进来，我这就跟你解释一下。"`),
				);
			} else if (hasAnyArms(slave)) {
				r.push(`${He} 用更正式的方式向你致意，然后不由自主地发出一声舒畅的呻吟，揉搓着两旁的 ${his} tremendous belly. ${He} 招手示意你进入池中。`);
			} else {
				r.push(`${He} 既没有四肢，也说不出话，因此 ${he} can't greet you more formally, but ${his} pleasurable, incomprehensible moaning and the way ${he} presses ${his} stumps into ${his} 异常胀大、塞满胎儿的肚子让你清楚地明白 ${he}'s happy to see you. You decide to get into the pool to try out your slave's invention for yourself.`);
			}
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`You strip and put on one of the swimming outfits that are stored in the baths for your personal use, then slide yourself into the pool, squeezing in between its wall and your hyperswollen broodmother. The gel has a medicinal scent masked by lavender and is the perfect warmth to ease your muscles as you slide into it. Your skin tingles at its touch.`);
			App.Events.addParagraph(frag, r);
			r = [];
			if (canTalk(slave)) {
				r.push(
					Spoken(slave, `"It's curative jelly,"`),
					`your slave explains.`,
					Spoken(slave, `"I'm so big, now, it takes most of the day to moisturize my poor belly, even with help. With this jelly pool, it only takes a few minutes. I'm sure this pool can help all sorts of slaves with big assets so that they can keep themselves looking pretty for their ${Master}."`)
				);
			} else {
				if (hasAnyArms(slave)) {
					r.push(`${He} motions to you, explaining in sign that the pool is filled with curative gel. It's designed to help slaves with enormous assets moisturize their oversized bodies without having to spend all day applying it manually.`);
				} else {
					r.push(`Your personal assistant chimes in to explain that the pool is filled with curative gel. It's designed to help slaves with enormous assets moisturize their oversized bodies without having to spend all day applying it manually.`);
				}
			}
			App.Events.addParagraph(frag, r);
			r = [];
			if (hasAnyArms(slave)) {
				r.push(`${He} 按下全息遥控阵列上的几个按钮`);
			} else {
				r.push(`${He} nods a signal`);
			}
			r.push(`池底的数颗丝衬球形滚轮随之启动，旋转着发出嗡嗡声 ${his} laden body around. ${He} 压向你的胸口，向前转动，使得 ${his}`);
			if (slave.boobs >= 20000) {
				r.push(`colossal breasts spread out around you, completely surrounding your head. With some effort, you part ${his} 沉重的乳沟，才能继续听到 ${him} without being smothered.`);
			} else if (slave.boobs >= 3000) {
				r.push(`硕大的胸部填满了你们之间的空间，挡住了你看向 ${his} face. You spread ${his} 乳沟足以让你能继续听 ${him}.`);
			} else if ((slave.boobsImplant / slave.boobs) >= .60) {
				r.push(`肥硕的植入乳房填满了你们之间的空间，挡住了你看向 ${his} face. With some effort, you spread ${his} 紧实饱满的球形乳沟足以让你能继续听 ${him}.`);
			} else {
				r.push(`圆滚滚的肚子顶进了你的裆部。`);
			}
			if (hasAnyArms(slave)) {
				r.push(`${He} 然后伸出手，在你点头同意后 ${he} can continue, ${he} caresses your face.`);
			} else {
				r.push(`${He} 随后伸手抚摸你的脸，却脸红起来，停住了动作，就在 ${he} remembers that ${he} 身体条件不允许这样做。`);
			}
			r.push(`${His} weight falls onto you and pushes you into the cushioned wall of the pool. The wall gives beneath your combined bulk, swelling down and outward to accommodate and support you.`);
			App.Events.addParagraph(frag, r);
			r = [];
			if (canTalk(slave)) {
				r.push(
					Spoken(slave, `"Do you like it, ${Master}?"`),
					`${he} asks.`,
					Spoken(slave, `"It's built to grow and change as your slaves do. It should be the perfect size to support them, no matter what that size might be. And if we ever get too big for even that, well..."`),
					`${he} 微笑着，你意识到，在 ${his} 沉重、滑腻的团块压入你体内的感觉，以及凝胶的恢复效果之间，,`);
				if (V.PC.dick !== 0) {
					r.push(`you're hard as a rock and`);
				} else {
					r.push(`你的小穴已经湿得一塌糊涂，而你`);
				}
				r.push(`感到神清气爽，做爱的渴望也是许久以来最强烈的。`);
				r.push(Spoken(slave, `"We can always just make it... bigger."`));
			} else {
				if (hasAnyArms(slave)) {
					r.push(`${He} motions to you, explaining that the pool is designed to grow to accommodate and support its users, then smiles. You realize that, between the feeling of ${his} 沉重、滑腻的团块压入你体内的感觉，以及凝胶的恢复效果之间，,`);
					if (V.PC.dick !== 0) {
						r.push(`you're hard as a rock${(V.PC.vagina > -1) ? `, your pussy is absolutely weeping,` : ``} and`);
					} else {
						r.push(`你的小穴已经湿得一塌糊涂，而你`);
					}
					r.push(`许久以来从未有过的神清气爽、渴望交合的感觉之中`);
				} else {
					r.push(`Your personal assistant explains that the pool has been designed to grow to accommodate and support its users. You're only half-listening to what ${he} 所说的话，因为你突然意识到，在你奴隶沉重、湿滑的躯体压入你体内的感觉与凝胶的恢复活力效果之间,`);
					if (V.PC.dick !== 0) {
						r.push(`you're hard as a rock and`);
					} else {
						r.push(`你的小穴已经湿得一塌糊涂，而你`);
					}
					r.push(`许久以来从未有过的神清气爽、渴望交合的感觉之中`);
				}
			}
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`你的情欲让你灵机一动，你向后顶向你的超级母体那巨大的腹部。 ${He} steps away from you until ${he} 位于水池中央，脸上带着困惑的神情 ${his} face. You take control of the remote and then manipulate the reticulating frame supporting the pool such that it lifts the floor, slowly rendering both you and your colossal-bellied breeder knee deep in the warm gel. You hunker down into an aggressive, combative stance and`);
			if (hasAnyCyberneticEyes(slave)) {
				r.push(`${his} ${App.Desc.eyesColor(slave, "synthetic")} 在……浮现出恍然大悟的神情时，短暂地闪过一道白光 ${his} 脸上。`);
			} else if (canSee(slave)) {
				r.push(`一种理解的神色浮现在 ${his} ${App.Desc.eyesColor(slave)}.`);
			} else {
				r.push(`a look of understanding spreads on ${his} face as ${he} ${canHear(slave) ? `hears and ` : ``}感受到你在浓稠凝胶中夸张动作带来的波动。`);
			}
			if (!canTalk(slave)) {
				if (hasAnyArms(slave)) {
					r.push(`${He} waves ${his} ${arms} in mock dismay`);
					if (slave.skill.combat > 30) {
						r.push(`and lowers ${his} guard`);
					}
					r.push(`as you prepare to wrestle ${him} in the pool of goop.`);
				} else {
					r.push(`${He} waves ${his} 在你准备摔跤时假装沮丧地跺着脚 ${him} in the pool of goop.`);
				}
			} else {
				r.push(Spoken(slave, `"Oh no,"`), `${he} ${say}s in mock dismay${(slave.skill.combat > 30) ? `, lowering ${his} guard` : ``}. "我的 ${Master} is going to wrestle me into submission in this hot, heavy, goo pool. Whatever will I do?"`);
			}
			r.push(`You circle around ${him}, slowly approaching ${him}, and ${he} 利用池中的移动辅助工具旋转 ${his} body so that ${he} can just barely keep you in ${his} gaze, drizzling gel over ${his} belly as ${he} keeps it between you and ${him} to use as a protective barrier. When you're close enough to touch the apex of ${his} fecund body, you leap forward through the gel, diving to one side and disappearing under it. Your momentum carries you a reasonable distance despite the resistance of the thick substance and you pop back up directly behind ${him}. 你一把 ${him} under ${his} armpits, pressing your`);
			if (V.PC.dick !== 0) {
				r.push(`rigid dick against ${his}`);
			} else {
				r.push(`engorged pussy lips against ${his}`);
			}
			if (slave.butt > 7) {
				r.push(`enormous, gel-slicked ass,`);
			} else if (slave.butt > 4) {
				r.push(`plush, gel-slicked ass,`);
			} else if ((slave.buttImplant / slave.butt) > .60) {
				r.push(`implant-filled, gel-slicked ass,`);
			} else if (slave.butt > 2) {
				r.push(`perfect, gel-slicked ass,`);
			} else {
				r.push(`small, gel-slicked ass,`);
			}
			r.push(`并向后仰身，把你们两人都带倒在地。 ${He}'s far too enormous to make this achievement doable with anything less than superhuman strength, but the mobility assistance devices engage as you move, and the two of you slowly collapse into the warm jelly.`);
			r.push(VCheck.Vaginal(slave, 1));
			r.push(`After you've fucked ${him} near senseless, enjoying ${his} 随着你的施虐，挣扎着跟上那令人窒息的凝胶 ${his} 小穴，你们俩退到泳池边，然后 ${he} 紧贴着你，蹭着你的脖子并`);
			if (canTalk(slave)) {
				r.push(`asking you what you think of ${his} invention.`);
			} else {
				if (hasAnyArms(slave)) {
					r.push(`向你示意，问你如何看待 ${his} invention.`);
				} else {
					r.push(`waving a stub in the air. As if on cue, your personal servant asks you what you think of your broodmother's invention.`);
				}
			}
			r.push(followUp());
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {HTMLDivElement} */
		function followUp() {
			const div = document.createElement("div");
			const responses = [
				new App.Events.Result(`Insult ${him} 并停止一切后续训练。`, halt),
				new App.Events.Result(`Compliment ${him} but keep ${his} discoveries to yourself.`, keep),
			];
			if (V.FCTV.receiver > 0) {
				responses.push(new App.Events.Result(`Organize a televised demonstration of ${his} skills.`, tv, `This will cost ${cashFormat(tvCost)}`));
			}

			App.Events.addResponses(div, responses);
			return div;

			/** @returns {DocumentFragment} */
			function halt() {
				const frag = new DocumentFragment();
				let r = [];
				r.push(`As much as ${his} antics amused you, it's clear that ${slave.slaveName} wasted your money. You calmly explain to ${him} that the next time ${he} has a "brilliant" 想法，${he}应该把它留给${himself}，然后安排让${his} "discoveries" disposed of.`);
				if (slave.trust < -95) {
					r.push(`脸上那自豪而满足的神情 ${his} face transforms into a look of crushing disappointment. You slap ${him} 的屁股，然后让你的仆从护送 ${him} back to ${his} duties. The next time you see ${him}, 驱使 ${him} has been fully extinguished. <span class="mindbreak">${slave.slaveName} has broken.</span> 任何内容 ${he} 本可以从这次经历中学到的东西，已消失在 ${his} 空洞的头脑。 ${He} will never question ${his} 地方，或其他任何东西，再一次。`);
					applyMindbroken(slave);
				} else if (slave.trust < -20) {
					r.push(`脸上那自豪而满足的神情 ${his} 面容转为极度失望的神情。 ${He} 为浪费你的时间道歉，并深知你对其拥有的权力 ${him}, 承诺再也不这样做了。 <span class="trust dec">${slave.slaveName} is now more fearful.</span> 不过 ${he} never bothers you with ${his} "ideas" 再次，你能看出<span class="mediumorchid">${he} 不再那么看重你了。</span>`);
					slave.trust -= 4;
					slave.devotion -= 10;
				} else {
					r.push(`脸上那自豪而满足的神情 ${his} 脸上露出失望的神情。 <span class="trust dec">${slave.slaveName} finds you less trustworthy</span> 由于你的不友善，但 ${he} soon gets over ${his} 失望，并开始思考真正打动你的方法。`);
					slave.trust -= 4;
				}
				App.Events.addParagraph(frag, r);
				return frag;
			}

			/** @returns {DocumentFragment} */
			function keep() {
				const frag = new DocumentFragment();
				let r = [];
				r.push(`You are impressed by ${his} ideas and arrange to have them implemented in a limited way in your arcology. You also arrange to keep ${his} 这些发现保密，以便把所有乐趣都据为己有。 ${slave.slaveName} doesn't mind. ${He} is <span class="devotion inc">只是因取悦了你而高兴</span>，并且 <span class="trust inc">trusts your intentions will benefit ${him}.</span>`);
				V.pregInventions = 1;
				slave.trust += 2;
				slave.devotion += 5;
				App.Events.addParagraph(frag, r);
				return frag;
			}

			/** @returns {DocumentFragment} */
			function tv() {
				const frag = new DocumentFragment();
				let r = [];
				r.push(`You are so impressed by ${his} ideas that you arrange to have ${him} demonstrate ${his} discoveries on a prominent FCTV talk show. It will take some time, and you'll have to ensure that ${he}'s至少有一定的知名度，节目高管才会同意允许 ${him} on-air, but you're certain that ${slave.slaveName}'s name will soon be on the lips of pregnancy-loving slaveowners and Free Cities citizens around the world. In the meantime, you implement ${his} ideas around the arcology. ${He} is <span class="devotion inc"></span>非常高兴能如此取悦你，以至于你会 <span class="trust inc">put such faith in ${his} ideas.</span>`);
				cashX(-tvCost, "event", slave);
				V.pregInventor = 2;
				V.pregInventions = 1;
				slave.trust += 4;
				slave.devotion += 10;
				App.Events.addParagraph(frag, r);
				return frag;
			}
		}
	}
};
