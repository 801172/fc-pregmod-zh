// cSpell:ignore Arcol-O-gies

/**
 * @file channel-10-game-shows.js - FCTV Channel 10: Game Shows
 * Primary show: 'Cum and Cream Challenge' hosted by Mike and Mindy
 * Features competitive challenges, reality competitions, and game show content
 */

App.Data.FCTV.channels.set(10, {
	tags: {extreme: true},
	loop: true,
	get intro() {
		const r = [];
		r.push(`目前正在播放一档竞技类节目《<i>Cum and Cream Challenge.</i>》。节目有一个简短的开场片段，展示了各种男女选手在各种淫秽且肮脏的体液竞赛中竞争。节目切换到一个标题画面，字母以白色体液拼写出来："CUM and CREAM CHALLENGE"。文字的书写方式足够混乱，以至于于于于于`);
		if (FCTV.channelCount(10, 1)) {
			r.push(`make you wonder`);
		} else {
			r.push(`keep you wondering`);
		}
		r.push(`不知道是奴隶们真的每周都受训拼出文字，还是只是巧妙的摄影手法。镜头向上掠过一大片滴着`);
		if (V.seeDicks === 0) {
			r.push(`<i>frankfurter</i>`);
		} else {
			r.push(`cock`);
		}
		r.push(`并有两个巨大的乳头，最终露出看起来像是二十出头的两位主持人。`);
		if (V.FCTV.channel[num(10, true)] < 2) {
			r.push(`一位肌肉虬结的男人穿着紧身运动服，而一位丰满的年轻女子穿着比基尼，但那件比基尼几乎只覆盖了她硕大的胸部和圆润的臀部。屏幕上清晰地标注着他们的名字：Mike和Mindy。随着镜头不断拉近，可以清楚地看到，两人的身体都极为丰满。Mike的裆部湿漉漉的，布满汗水，而Mindy的比基尼上装早已被乳汁浸透，乳汁顺着她丰满的胸部缓慢地从布料缝隙中滴落，沿着她丰满的腋下流下，一滴滴落在她隆起的胸脯上。`);
		} else {
			r.push(`体液爱好者迈克和明迪这对组合穿着新颜色的惯常风格服装，衣服看起来和任何其他一集一样湿淋淋的。`);
		}

		r.push(`<p>Mindy拉开序幕，对观众说话。"欢迎来到另一个 <i>香甜蜜恋！</i> 节目。"</p>`);
		return r.join(" ");
	},
	episode: [
		{
			get slaves() {
				return [
					App.Data.FCTV.actors.mindy,
					App.Data.FCTV.actors.mike
				];
			},
			get text() {
				const r = [];
				r.push(`<p>迈克从容地继续说道：“今晚我们为大家准备了一场精彩的演出！男女搭档挑战赛！”</p>`);
				r.push(`<p>“没错，迈克，这次我们玩点不一样的！这是生产与膨胀的双重挑战。光是想想就让我上下都漏了！”</p>`);
				r.push(`<p>"你不用告诉我，米妮，我能看到你的水坑！在这个比赛中，两支队伍将竞争以产生最大体积的精液和乳液。输掉的队伍将进入突然死亡的充气比赛！"</p>`);
				r.push(`<p> Mindy 兴奋地跳来跳去，到处洒满了牛奶，还有一只长长的乳头从比基尼中露出来。"之前比赛的精液和奶油都是通过肛门注入的，第一个认输的人将被送去 loser's pit！"</p>`);
				r.push(`<p>你着迷地看完整场比赛，在最后的膨胀挑战中紧张得坐立不安，参赛者的肚子越鼓越大。</p>`);
				if (V.seeDicks === 0) {
					r.push(`<p><i>大家都面带微笑，玩得很开心。剧终。</i></p>`);
				} else {
					r.push(`<p>突然，那名男性的紧绷腹部移动并晃动起来，他发出一声痛苦的尖叫。医护人员冲到他身边，镜头切回主持人，他们正为他获胜的决心鼓掌。</p>`);
				}
				return r.join(" ");
			}
		},
		{
			get slaves() {
				return [
					App.Data.FCTV.actors.mindyBloated,
					App.Data.FCTV.actors.mike
				];
			},
			get text() {
				const r = [];
				r.push(`迈克意外地挪过来，开始揉明迪的肚子，这份额外的关注更凸显出她的肚子有多大。“明迪，别告诉我你把自己搞怀孕了……你的肚子简直大得离谱！”`);
				r.push(`<p>明迪笑着嗔怪迈克。“哦，迈克！你知道我在等待完美的`);
				if (V.seeDicks === 0) {
					r.push(`<i>smile</i>`);
				} else {
					r.push(`cock`);
				}
				r.push(`在我试用子宫充胀之前！”她双手各抓了一大把她硕大的乳房。“你知道我用我自己的奶来让自己保持胀满，对吧？嗯，这对宝贝最近提高了产量，几乎`);
				if (V.showInches === 2) {
					r.push(`four liters`);
				} else {
					r.push(`a gallon`);
				}
				r.push(`和我的挤奶器来了一次疗程。我想这是我身体在告诉我，该加大我的膨胀玩法力度了！"</p>`);
				r.push(`<p>Mike 和 Mindy 一起笑，然后伸手去抓 Mindy 比基尼上衣最近的三角部分。他把它向上拉，然后紧紧抓住她的几乎`);
				if (V.showInches === 2) {
					r.push(`4-inch-long`);
				} else {
					r.push(`10-centimeter-long`);
				}
				r.push(`舔舐了</p>的乳头，然后弯下腰将乳头吸入口中，直接从乳头吮吸。吞咽了几口后，他站直身体，再次面对摄像头。"哇，一如既往地美味，Mindy！你应该开始把一些丰富的奶油寄给我！"</p>`);
				r.push(`<p>明迪看上去一点也不介意迈克突如其来的零食，甚至没有试着把比基尼上衣拉回原位。“当然没问题，迈克，不过现在，我相信观众们都迫不及待想知道我们为节目准备了什么！”</p>`);
				r.push(`<p>迈克兴奋地点头。“今晚没有新项目，但这仍是粉丝最爱！吮吸吞咽精液挑战赛！”</p>`);
				r.push(`<p>“三位饥饿的女士，还有大量`);
				if (V.seeDicks === 0) {
					r.push(`<i>donuts</i>`);
				} else {
					r.push(`large studly balls`);
				}
				r.push(`准备喂它们……当然，得等它们挣到才行！天平已准备好，在参赛者开始前为他们称重，但首先……"</p>`);

				return r.join(" ");
			}
		},
		{
			get slaves() {
				return [
					App.Data.FCTV.actors.mindy,
					App.Data.FCTV.actors.mike
				];
			},
			get text() {
				const r = [];
				r.push(`迈克和明迪都挂着狂喜的笑容，看起来比以往任何时候都更兴奋。迈克毫不掩饰他的狂热`);
				if (V.seeDicks === 0) {
					r.push(`<i>smile</i>`);
				} else {
					r.push(`erection`);
				}
				r.push(`他继续介绍道：“今晚我们为您准备了一场真正特别的盛宴，而这一切都要归功于帝国生态建筑公司！”`);
				r.push(`<p>明迪继续说道，毫不掩饰她的一只手正狠狠地塞进比基尼底裤里，手指在湿润的私处来回摩擦，发出黏腻的声响。“多亏了阿科洛伊基帝国的拥有者、了不起的皮卡德博士，我们今晚的挑战可以使用三名极棒的性奴隶！”她一边说着，一边将手指抽出来，沾满黏液的指尖在空气中挥舞，仿佛在展示某种令人作呕的战利品。</p>`);
				r.push(`<p>迈克热情地点点头。“明迪，告诉大家他们为什么这么特别！”</p>`);
				r.push(`<p>明迪一边喘息着，一边用颤抖的声音解释着。“当然，他们都是膨胀癖，但更可怕的是，他们还是彻头彻尾的受虐狂！不过这还不够！他们自愿接受最尖端的手术改造，让自己的身体在被过度填充到极限时，能像破开的石榴一样爆开——血肉横飞，体液四溅，却没有任何危险，因为他们的身体早已被改造得完美无瑕！”</p>`);
				r.push(`<p>“谢谢你，皮卡德医生！现代医学简直太神奇了，而且你知道弧塔一定是做强化手术的绝佳地点！”</p>`);
				r.push(`<p>"没错，迈克，我甚至没有意识到有什么是可能的，而你知道我有多热爱这项运动！我真的很想计划一次旅行去参观 Imperiales，如果 <i>Cum and Cream</i> 再获得一个赛季！所有在场的粉丝们，如果你们想看到我下个赛季被塞得发疯，继续支持这个节目！"</p>`);
				r.push(`<p>“太棒了，明迪！以我们的数据，再加上所有粉丝的支持，我相信我们肯定能拿到第四季！那么，你想做哪些改造呢？”</p>`);
				r.push(`<p>“绝对是一种弹性化处理，但我也听说有一种新手术能让你几乎一直保持充气状态……当然，我想要括约肌密封O形环植入物……不需要塞子，我随时都准备好让人给我补充！可能性太令人兴奋了，我想如果我装了O形环，你就得在表演期间狠狠地给我打气，直到我的皮囊鼓胀得像一个饱满的气球，让观众能看到我的每一次抽搐和每一次喷射！”</p>`);
				r.push(`<p>“当然，明迪！你知道我会帮你填满任何你想填的洞，这是我最起码能做的！毕竟，你可是雇了那家超棒的牛奶配送公司，每天早上送来你的一些新鲜奶油……我得说，它和我的弧光疗法搭配得完美极了。`);
				if (V.seeDicks === 0) {
					r.push(`<i>smile</i>`);
				} else {
					r.push(`prostate`);
				}
				r.push(`每天早上吃强化麦片！"</p>`);
				r.push(`<p>在谈到手术之后，Mindy公然开始挤奶头，另一只手则在私处疯狂地摸索着。"好吧Mike，我等不及了，让我们开始挑战吧！"</p>`);
				r.push(`<p>你观看这场挑战赛，其中有三名年轻的参赛者，带着巨大的`);
				if (V.seeDicks === 0) {
					r.push(`<i>smiles,</i>`);
				} else {
					r.push(`balls,`);
				}
				r.push(`他们每个人都轮流在奴隶的阴道里射精，直到其中一个的肚子胀得非常大，最终破裂。</p>`);
				return r.join(" ");
			}
		},
	]
});
