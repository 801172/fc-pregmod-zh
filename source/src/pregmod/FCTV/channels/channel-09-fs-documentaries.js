// cSpell:ignore Subjugationists

/**
 * @file channel-09-fs-documentaries.js - FCTV Channel 9: FS Documentaries
 */

App.Data.FCTV.channels.set(9, {
	tags: {},
	loop: true,
	intro: ` 目前正在播放一部关于 `,
	episode: [
		{
			get slaves() {
				const slave = App.Data.FCTV.actors.FSmodel;
				slave.belly = 10000;
				if (V.seeHyperPreg === 1) {
					slave.belly *= 2;
				}
				if (V.imageChoice === 4) { // compensate for WebGL's smaller bellies
					slave.belly *= 2;
				}
				slave.preg = 35;
				slave.makeup = 2;
				slave.clothes = "nice business attire";
				slave.shoes = "none";
				return [slave];
			},
			get text() {
				const r = [];
				r.push(`surging Repopulation movement: "Continuing the Dream". After the opening credits, the documentary introduces a young and extremely pregnant woman as the commentator. The program makes an impassioned argument about the need for a new generation of citizens and slaves that were born into the dream of the Free Cities. The woman is wearing semi-conservative business attire, and has on elegant makeup. She looks somewhat plain when compared to the hyper-sexualized style of other FCTV shows, though she does make it plain over the course of the program that she loves sex more than ever. She tends to use herself as an example to show that pregnancy no longer means limitations or sacrifice, instead emphasizing that she's on her fifth pregnancy and would rather be with child than without.`);
				r.push(`<p>The woman makes two main points during the course of the documentary. The first is that the combined population of the Free Cities needs to grow explosively for 'Free City Society' to become stable. She points out several economic reasons, including the drive to invest in research and infrastructure. She has interviews with experts explaining the need for independence; that the Free Cities are still dependent on the old world industrially and financially, and that the population must expand dramatically to avoid going down with the metaphorical ship. The more Free Cities there are, the more they become free and independent of the old world.</p>`);
				r.push(`<p>The second point concerns the source of the new citizens and slaves that the Free Cities need. Her arguments concerning citizens focus on the unique culture of the Free Cities, and the direction that the future society will take. She points out that immigrants from the old world are rooted in its decaying culture. She asks her viewers how long it took them to adapt to their new lives, and how often they find themselves doubting their new home subconsciously. She admits that even she sometimes finds something wrong or repulsive, until she realizes that it'是过去生活的幽灵纠缠着她。一位著名心理学家谈到人们……的强大掌控's earlier lives has on them, and how developing the promise of the Free Cities will need a generation untainted by the old world. The documentary's argument for slaves largely comes down to the fact that second-generation slaves are happier, better adjusted, and simply better slaves.`);
				if (policies.countEugenicsSMRs() > 0) {
					r.push(`它还指出了大规模输入奴隶会在基因库中造成的实际问题。`);
				}
				r.push(`</p><p>总的来说，这是一部有说服力的纪录片，只是对你而言可能过于煽情了些。</p>`);
				return r.join(" ");
			}
		},
		{
			get slaves() {
				const slave = App.Data.FCTV.actors.FSmodel;
				if (!FutureSocieties.isActive('FSGenderFundamentalist')) {
					slave.dick = 6;
					slave.boobs = 750;
					slave.clothes = "nice business attire";
					slave.shoes = "flats";
				} else if (!FutureSocieties.isActive('FSGenderRadicalist')) {
					slave.faceShape = "masculine";
					slave.waist = 120;
					slave.weight = 120;
					slave.boobs = 100;
					slave.butt = 0;
					slave.hips = -1;
					slave.shoulders = 1;
					slave.dick = 2;
					slave.clothes = "conservative clothing";
					slave.shoes = "flats";
				}
				return [slave];
			},
			get text() {
				const r = [];
				if (!FutureSocieties.isActive('FSGenderFundamentalist')) {
					r.push(`increasingly-popular Gender Radicalist movement titled: "Power, not Biology". After the opening credits, the documentary introduces an androgynous documentarian in a nicely-cut suit. The finely tailored suit doesn'不试图藏起那个人's breasts, which seem to be a pretty average D-cup. Similarly, another bulge is visible stretching down one of the pants legs. The futanari opens with a pretty simple question: "我是男人，还是女人？" The documentary is focused on answering that question in the context of a modern era where medical science means that genitalia are irrelevant. It argues that a person's body no longer has any relation to their sexuality or ambition, that being free means choosing the body that pleases you most, and that society needs new criteria from which to determine gender.`);
					r.push(`<p>The criteria suggested by the documentary is power. The idea is simple; the powerful are male, the weak are female. It argues that the biology and sexual proclivities of a person simply can't represent them any longer. The powerful are often free to choose the body and activities they wish to pursue, while the weak have those decisions made for them. It's a practical argument, and the documentary gives a long list of evidence supporting it, from expert interviews to ancient civilizations that followed a similar idea. The concept is somewhat appealing to you; after all, you wield extraordinary power, and a large part of that power includes altering the bodies of others. Whatever you choose to do, you can't see any reason to let your slaves and citizens criticize you for it.</p>`);
				} else if (!FutureSocieties.isActive('FSGenderRadicalist')) {
					r.push(`conservative Gender Fundamentalism movement titled: "It's Eve, NOT Steve". After the outdated graphics finish displaying the garish opening credits, a portly man in late middle age introduces himself as Reverend Brad, the apparent commentator of the program. You don'你并没有太注意，但你了解到显然双性人姐妹是撒旦的妓女特工。你也了解到你'似乎注定要下地狱，因为你顶层公寓里的医疗技术可能被用来改造别人'的私密部位。当牧师开始大喊唱诗班的男孩就是男孩，如果他想要女孩他就会've found a nun.`);
					r.push(`<p>You have to admit that most of the show is complete bullshit, but you can't deny that it's useful for controlling your citizens. As long as they'又被这种废话灌满脑袋，他们赢了't be getting any dangerous ideas from somewhere else. In a more practical sense, it'管理一座方舟和满屋奴隶会轻松得多，当你不'不必担心疯狂的性别问题，也不必担心有人讨厌怀孕的奴隶。</p>`);
				}
				return r.join(" ");
			}
		},
		{
			get slaves() {
				const array = [];
				let slave = App.Data.FCTV.actors.FSmodel;
				if (!FutureSocieties.isActive('FSSlimnessEnthusiast')) {
					slave.dick = 4;
					slave.boobs = 100;
					slave.hLength = 10;
					slave.hColor = "black";
					slave.clothes = "conservative clothing";
					slave.shoes = "flats";
				} else if (!FutureSocieties.isActive('FSAssetExpansionist')) {
					slave.weight = -30;
					slave.butt = 0;
					slave.boobs = 450;
					slave.clothes = "a halter top dress"; // changed from "a slave gown" until WebGL model is changed
					slave.shoes = "heels";
				}
				array.push(slave);

				slave = baseSlave();
				slave.devotion = 0;
				slave.trust = 0;
				slave.hLength = 50;
				slave.hStyle = "luxurious";
				slave.hColor = "blonde";
				slave.boobs = 700;
				slave.boobShape = "perky";
				slave.waist = 180;
				slave.butt = 3;
				slave.hips = 3;
				slave.clothes = "a ball gown";
				slave.shoes = "heels";

				array.push(slave);
				return array;
			},

			get text() {
				const r = [];
				if (!FutureSocieties.isActive('FSSlimnessEnthusiast')) {
					r.push(`growing Asset Expansionist movement titled: "More of a Good Thing". After a brief set of opening credits the documentary dives immediately into short clips of numerous interviews with stacked women stating that they love having big tits and a big ass. Eventually, a man and woman are introduced as the hosts of the program. Both are finely dressed in the recent fashions, and despite the subject of the documentary, they don'拥有巨大的资产。这位女性确实有巨大的乳房、宽大的臀部和丰满的臀部；这位男性裤子上有个明显的隆起，但并不极端。主办方解释说，将资产扩张主义视为对荒谬尺寸的呼吁是一种误解。他们强调，它'是关于享受更多美好事物的自由。`);
					r.push(`<p>The documentary makes several arguments in favor of the movement, and is clear about explaining the natural biological attraction humans have to large assets. By interviewing stacked members of the movement and psychological experts alike, they try to demonstrate how larger assets lead to happier and more pleasurable lives, both in and out of the bedroom. The documentary neatly tops off its argument by demonstrating how assets have been expanding naturally since the start of the twentieth century, and claiming that it's silly to idolize the way humans looked before modern nutrition and medicine. Western countries in the old world already had average bust sizes of D-cup or larger by the turn of the century, the hosts claim that trying to go back to smaller sizes is synonymous with reducing the prosperity of free citizens.</p>`);
				} else if (!FutureSocieties.isActive('FSAssetExpansionist')) {
					r.push(`Slimness Enthusiast counter movement titled: "Slim Is In". Artistic opening credits play across the screen before a slim woman walks up and begins talking to the camera conversationally. She seems to be in her mid to late thirties, and is wearing conservative makeup to accent her natural beauty. Her narrow waist combines with her slim hips and full shoulders to create a balanced but muted hourglass profile. It's a look that was popular for decades on fashion models in the old world, and it improves the attractiveness of her B- or C-cup breasts and taut butt. It'很明显，这位女士除了担任纪录片……之外，还渴望成为榜样's commentator.`);
					r.push(`<p>Much of the documentary'她的论点围绕时尚与特权阶层展开。她指出，过去社会变迁如何改变了人们眼中的吸引力，并以晒黑的肤色为例。当大多数人都在户外工作、只有特权阶层留在室内时，苍白的皮肤被认为有吸引力。当世界改变、大多数人都在室内工作后，那些有闲暇时间待在户外的人所拥有的黝黑肤色突然流行起来。她主张，现代激素可以轻易让大众的身材更加丰满，但只有特权阶层才负担得起把自己雕琢成她那样的理想形态。她指出，即使大众可以通过手术模仿，他们'永远无法复制出身优渥的精英那种天生的好骨相与活力。</p>`);
				}
				return r.join(" ");
			}
		},
		{
			get slaves() {
				const array = [];
				let slave;
				if (!FutureSocieties.isActive('FSTransformationFetishist')) {
					slave = App.Data.FCTV.actors.FSmodel;
					slave.devotion = 100;
					slave.trust = 100;
					slave.hLength = 50;
					slave.hStyle = "luxurious";
					slave.hColor = "blonde";
					slave.boobs = 700;
					slave.boobShape = "perky";
					slave.waist = 100;
					slave.butt = 3;
					slave.hips = 3;
					slave.clothes = "a ball gown";
					slave.shoes = "heels";
					array.push(slave);

					slave = baseSlave();
					slave.dick = 4;
					slave.boobs = 100;
					slave.hLength = 10;
					slave.hColor = "grey";
					slave.clothes = "conservative clothing";
					slave.shoes = "flats";
					array.push(slave);
				} else if (!FutureSocieties.isActive('FSBodyPurist')) {
					slave = baseSlave();
					slave.dick = 4;
					slave.boobs = 100;
					slave.hLength = 10;
					slave.hColor = "grey";
					slave.clothes = "a military uniform"; // closest thing to a noir detective trenchcoat we have
					slave.shoes = "flats";
					array.push(slave);
				}
				return array;
			},
			get text() {
				const r = [];
				if (!FutureSocieties.isActive('FSTransformationFetishist')) {
					r.push(`spreading Body Purist movement titled: "Don't Settle for Imitations". The opening credits are displayed over a series of comparison images showing beautiful breasts and asses next to obviously artificial imitations of the same. The screen splits and shows the two hosts in their own environments side by side. One is an extremely attractive doctor, her body is exquisitely curvy underneath her lab coat and her face is an impossible combination of beautiful and cute. The other host is an artist with graying hair; he's working in his studio to create a life-size sculpture of the first host. He starts off the documentary by asking why people are so eager to destroy the natural beauty of the human form. The doctor continues by asking why people are so impatient that they get implants instead of using a superior process of targeted hormonal growth.`);
					r.push(`<p>The documentary keeps up the two-viewpoint style and approaches the issue from two directions. The first is the stark aesthetic differences between natural and artificial bodies. It demonstrates why implants always fall short of the beauty they seek to imitate, and how those with implants are doomed to a vicious cycle of surgery to try and recapture the beauty they lost in the initial surgery. The other angle, presented by the doctor, is a lot more practical. It points out the numerous shortcomings of implants when compared to natural growth, such as the frequent need for maintenance surgeries, the significant extra health risks, the reduced pleasure and sensitivity felt by implant patients, and the extreme difficulty of a patient to get what they want. Taken together the argument is pretty simple: 既然其他医疗选择更便宜、更安全、更有效、更健康，也更有吸引力，为什么还要装植入物呢？</p>`);
				} else if (!FutureSocieties.isActive('FSBodyPurist')) {
					r.push(`rise of the Transformation Fetish titled: "The Mass Insanity of Adding Mass". The opening credits are styled to look like a psychological case study from a mental institution. When the credits finish, the video cuts to a scene of a man sitting behind a desk, the whole shot is high contrast due to the harsh lighting from a lone desk lamp. The middle-aged man screams 'hard-boiled' and looks like he walked straight out of a noir film to host this documentary. His opening monologue makes it pretty clear that this documentary has a lot of parallels with a crime documentary. Worse, is that the evidence and expert witnesses available to the producers were apparently overwhelming, because the program seems rushed trying to fit as much as it can into a narrow time slot.`);
					r.push(`<p>Evidence and whatever else be damned, this isn't the kind of documentary that should be on the FCTV stream in your arcology. You tell ${V.assistant.name} 提醒你早上提交投诉。</p>`);
				}
				return r.join(" ");
			}
		},
		{
			get slaves() {
				const slave = App.Data.FCTV.actors.FSmodel;
				slave.belly = 10000;
				if (V.seeHyperPreg === 1) {
					slave.belly *= 2;
				}
				if (V.imageChoice === 4) { // compensate for WebGL's smaller bellies
					slave.belly *= 2;
				}
				slave.preg = 35;
				slave.makeup = 2;
				slave.clothes = "nice business attire";
				slave.shoes = "none";
				return [slave];
			},
			get text() {
				const r = [];
				r.push(`surging Repopulation movement: "Continuing the Dream". After the opening credits, the documentary introduces a young and extremely pregnant woman as the commentator. The program makes an impassioned argument about the need for a new generation of citizens and slaves that were born into the dream of the Free Cities. The woman is wearing semi-conservative business attire, and has on elegant makeup. She looks somewhat plain when compared to the hyper-sexualized style of other FCTV shows, though she does make it plain over the course of the program that she loves sex more than ever. She tends to use herself as an example to show that pregnancy no longer means limitations or sacrifice, instead emphasizing that she's on her fifth pregnancy and would rather be with child than without.`);
				r.push(`<p>The woman makes two main points during the course of the documentary. The first is that the combined population of the Free Cities needs to grow explosively for 'Free City Society' to become stable. She points out several economic reasons, including the drive to invest in research and infrastructure. She has interviews with experts explaining the need for independence; that the Free Cities are still dependent on the old world industrially and financially, and that the population must expand dramatically to avoid going down with the metaphorical ship. The more Free Cities there are, the more they become free and independent of the old world.</p>`);
				r.push(`<p>The second point concerns the source of the new citizens and slaves that the Free Cities need. Her arguments concerning citizens focus on the unique culture of the Free Cities, and the direction that the future society will take. She points out that immigrants from the old world are rooted in its decaying culture. She asks her viewers how long it took them to adapt to their new lives, and how often they find themselves doubting their new home subconsciously. She admits that even she sometimes finds something wrong or repulsive, until she realizes that it's the ghost of her past life clinging to her. A noted psychologist talks about the strong hold people'他们早先的生活对他们造成的影响，以及发展自由城市的希望将需要一代不受旧世界污染的人。这部纪录片's 支持奴隶制的论点主要归结于一点：第二代奴隶更幸福、适应得更好，而且本身就是更好的奴隶。`);
				if (policies.countEugenicsSMRs() > 0) {
					r.push(`它还指出了大规模输入奴隶会在基因库中造成的实际问题。`);
				}
				r.push(`</p><p>总的来说，这是一部有说服力的纪录片，只是对你而言可能过于煽情了些。</p>`);
				return r.join(" ");
			}
		},
	],
});
