/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.hairClothing = function(slave) {
	const r = [];
	const {
		he, him, his
	} = getPronouns(slave);

	if (slave.fuckdoll === 0) {
		const clothing = App.Data.clothes.get(slave.clothes);
		if (clothing && clothing.desc && "hStyle" in clothing.desc) {
			r.push(clothing.desc.hStyle(slave));
		} else {
			switch (slave.hStyle) {
				case "neat":
					if (slave.hLength > 100) {
						switch (slave.clothes) {
							case "chains":
								r.push(`身上多处被${his}的锁链缠住，疼痛难忍。`);
								break;
							case "body oil":
								r.push(`以80年代烫发的华丽羽状层次沿着${his}的背部肆意奔泻。`);
								break;
							case "a slutty qipao":
								r.push(`如瀑布般垂落在${his}背后，各处点缀着小银符饰。`);
								break;
							case "a huipil":
								r.push(`顺着 ${his} 的背部流下，在风中自由地沙沙作响。`);
								break;
							case "restrictive latex":
								r.push(`在 ${his} 的后脑处留出一道空隙，让它能够散落并披泻到 ${his} 的背上。`);
								break;
							case "harem gauze":
								r.push(`如瀑布般垂落在${his}的背上，上面罩着薄薄一层发网。`);
								break;
							case "a halter top dress":
							case "a ball gown":
							case "an evening dress":
								r.push(`如瀑布般华美地垂落在${his}裸露的背上。`);
								break;
							case "a courtesan dress":
								r.push(`优雅地垂落在${his}背上。`);
								break;
							case "a bimbo outfit":
								r.push(`被几个心形小发夹别在${his}脸旁。`);
								break;
							case "a kimono":
							case "a long qipao":
								r.push(`优雅地垂落在 ${his} 的背上，由一套象牙发簪妥帖地固定住。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
							case "a penitent nuns habit":
							case "a fallen nuns habit":
							case "a chattel habit":
								r.push(`在${his}朴素的头巾下看不见。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`在${his}兜帽下看不见。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`用两根结实的发簪把头发从${his}脸上别开。`);
								break;
							case "a hanbok":
								r.push(`顺着 ${his} 的背部流下，在风中自由地沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`用两个简单的发夹把头发从${his}脸上别开。`);
								break;
							case "a gothic lolita dress":
								r.push(`用深色发箍把头发从${his}脸上拢开。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "pasties":
							case "a slutty magical girl costume":
								r.push(`用两根可爱的发夹把头发从${his}脸上别开。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`用两根运动风发簪把头发从${his}脸上别开。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`用两根黑色发簪把头发从${his}脸上别开。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`用两个黑色发夹把头发从${his}脸上别开。`);
								break;
							case "a skimpy loincloth":
								r.push(`用两根骨制发簪把头发从${his}脸上别开。`);
								break;
							case "a slutty maid outfit":
							case "a nice maid outfit":
								r.push(`长发松散披散，但各处点缀着黑色小蝴蝶结。`);
								break;
							case "conservative clothing":
							case "nice business attire":
								r.push(`用两个简单的发夹把头发从${his}脸上别开。`);
								break;
							case "slutty business attire":
								r.push(`用几个俗艳的金色发夹把头发从${his}脸上别开。`);
								break;
							case "battledress":
							case "a military uniform":
							case "a schutzstaffel uniform":
							case "a slutty schutzstaffel uniform":
							case "a red army uniform":
							case "battlearmor":
							case "a mounty outfit":
							case "a confederate army uniform":
								r.push(`用两根结实的发簪把头发从${his}脸上别开。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下。`);
								break;
							case "a schoolgirl outfit":
							case "lederhosen":
							case "a dirndl":
							case "a biyelgee costume":
							case "striped panties":
								r.push(`用浅色发箍把头发从${his}脸上拢开。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`头上戴着传统的白色护士头饰，上面有红十字。`);
								break;
							case "Western clothing":
								r.push(`从牛仔帽下倾泻而出。`);
								break;
							case "a Santa dress":
								r.push(`从节日帽下倾泻而出。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "attractive lingerie":
							case "attractive lingerie for a pregnant woman":
								r.push(`向后梳成鬃毛般，一朵花别在一只耳后：`);
								r.push(App.Desc.flower(slave));
								break;
							case "a scalemail bikini":
								r.push(`头顶戴着金色发带，向后披散如鬃毛。`);
								break;
							case "kitty lingerie":
								r.push(`头上戴着猫耳发箍，长发几乎垂到地面。`);
								break;
							default:
								r.push(`几乎垂至地面。`);
						}
					} else if (slave.hLength > 30) {
						switch (slave.clothes) {
							case "body oil":
								r.push(`梳着八十年代经典的大波浪烫发。`);
								break;
							case "a slutty qipao":
								r.push(`向后梳过${his}的双肩，零星点缀着小银护符。`);
								break;
							case "a huipil":
								r.push(`垂落在 ${his} 的肩头，让 ${him} 看起来非常天真。`);
								break;
							case "restrictive latex":
								r.push(`在 ${his} 后脑留有一道缝隙，好让它顺着 ${his} 的背部滑落。`);
								break;
							case "harem gauze":
								r.push(`顺着 ${his} 的背部流下，被一张薄发网罩住。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`时髦地垂落在${his}裸露的背上。`);
								break;
							case "a courtesan dress":
								r.push(`优雅地垂落在 ${his} 的背上。`);
								break;
							case "a bimbo outfit":
								r.push(`被几个心形小发夹别在${his}脸旁。`);
								break;
							case "a kimono":
							case "a long qipao":
								r.push(`优雅地垂落在${his}的背上，由一组象牙发簪妥帖地固定住。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
							case "a penitent nuns habit":
							case "a fallen nuns habit":
							case "a chattel habit":
								r.push(`在${his}朴素的头巾下看不见。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`在${his}兜帽下看不见。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`用两根结实的发簪把头发从${his}脸上别开。`);
								break;
							case "a hanbok":
								r.push(`顺着 ${his} 的背部流下，在风中自由地沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`用两个简单的发夹把头发从${his}脸上别开。`);
								break;
							case "a gothic lolita dress":
								r.push(`用深色发箍把头发从${his}脸上拢开。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`用两根可爱的发夹把头发从${his}脸上别开。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`用两根运动风发簪把头发从${his}脸上别开。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`用两根黑色发簪把头发从${his}脸上别开。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`用两个黑色发夹把头发从${his}脸上别开。`);
								break;
							case "a skimpy loincloth":
								r.push(`用两根骨制发簪把头发从${his}脸上别开。`);
								break;
							case "a slutty maid outfit":
							case "a nice maid outfit":
								r.push(`脑后装饰着一个小黑蝴蝶结。`);
								break;
							case "conservative clothing":
							case "nice business attire":
								r.push(`用两个简单的发夹把头发从${his}脸上别开。`);
								break;
							case "slutty business attire":
								r.push(`用几个俗艳的金色发夹把头发从${his}脸上别开。`);
								break;
							case "battledress":
							case "a military uniform":
							case "a schutzstaffel uniform":
							case "a slutty schutzstaffel uniform":
							case "a red army uniform":
							case "battlearmor":
							case "a mounty outfit":
							case "a confederate army uniform":
								r.push(`用两根结实的发簪把头发从${his}脸上别开。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下。`);
								break;
							case "a schoolgirl outfit":
							case "lederhosen":
							case "a dirndl":
							case "a biyelgee costume":
							case "striped panties":
								r.push(`用浅色发箍把头发从${his}脸上拢开。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`头上戴着传统的白色护士头饰，上面有红十字。`);
								break;
							case "Western clothing":
								r.push(`从牛仔帽下流淌而出。`);
								break;
							case "a Santa dress":
								r.push(`从节日帽下流淌而出。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "attractive lingerie":
							case "attractive lingerie for a pregnant woman":
								r.push(`被一朵花向后别起，掖在一只耳后：`);
								r.push(App.Desc.flower(slave));
								break;
							case "a scalemail bikini":
								r.push(`戴着一顶金色发箍。`);
								break;
							case "kitty lingerie":
								r.push(`向后梳过${his}肩膀，头顶戴着猫耳发箍。`);
								break;
							default:
								r.push(`被向后梳过${his}的肩膀。`);
						}
					} else if (slave.hLength > 10) {
						switch (slave.clothes) {
							case "body oil":
								r.push(`留着经典的80年代烫发。`);
								break;
							case "a slutty qipao":
								r.push(`向后梳起，饰有一枚小玉符。`);
								break;
							case "a huipil":
								r.push(`短而整洁，让${him}显得天真无邪。`);
								break;
							case "a latex catsuit":
							case "restrictive latex":
								r.push(`被紧紧塞在${his}乳胶头套下。`);
								break;
							case "harem gauze":
								r.push(`被一个薄薄的发网罩着。`);
								break;
							case "a halter top dress":
							case "a ball gown":
							case "an evening dress":
								r.push(`追随最新时尚。`);
								break;
							case "a courtesan dress":
								r.push(`is meticulously brushed.`);
								break;
							case "a bimbo outfit":
								r.push(`被几个心形小发夹别在${his}脸旁。`);
								break;
							case "a kimono":
							case "a long qipao":
								r.push(`用一组象牙色发夹妥当地固定着。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
							case "a penitent nuns habit":
							case "a fallen nuns habit":
							case "a chattel habit":
								r.push(`在${his}朴素的头巾下看不见。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`在${his}兜帽下看不见。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`用两根结实的发簪把头发从${his}脸上别开。`);
								break;
							case "a hanbok":
								r.push(`顺着 ${his} 的背部流下，在风中自由地沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`用两个简单的发夹把头发从${his}脸上别开。`);
								break;
							case "a gothic lolita dress":
								r.push(`用深色发箍把头发从${his}脸上拢开。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`用两根可爱的发夹把头发从${his}脸上别开。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`用两根运动风发簪把头发从${his}脸上别开。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`用两根黑色发簪把头发从${his}脸上别开。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`用两个黑色发夹把头发从${his}脸上别开。`);
								break;
							case "a skimpy loincloth":
								r.push(`用两根骨制发簪把头发从${his}脸上别开。`);
								break;
							case "a slutty maid outfit":
							case "a nice maid outfit":
								r.push(`脑后装饰着一个小黑蝴蝶结。`);
								break;
							case "conservative clothing":
							case "nice business attire":
								r.push(`用简单的发夹别住，不遮${his}的脸。`);
								break;
							case "slutty business attire":
								r.push(`用艳俗的金色发夹把头发从${his}脸上拢开。`);
								break;
							case "battledress":
							case "a military uniform":
							case "a schutzstaffel uniform":
							case "a slutty schutzstaffel uniform":
							case "a red army uniform":
							case "battlearmor":
							case "a mounty outfit":
							case "a confederate army uniform":
								r.push(`用结实的发簪别起，不让头发遮住${his}脸。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下。`);
								break;
							case "a schoolgirl outfit":
							case "lederhosen":
							case "a dirndl":
							case "a biyelgee costume":
							case "striped panties":
								r.push(`用浅色发箍把头发从${his}脸上拢开。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`头上戴着传统的白色护士头饰，上面有红十字。`);
								break;
							case "Western clothing":
								r.push(`头戴一顶牛仔帽。`);
								break;
							case "a Santa dress":
								r.push(`头戴一顶节日帽。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "attractive lingerie":
							case "attractive lingerie for a pregnant woman":
								r.push(`一只耳朵后面别着一朵花：`);
								r.push(App.Desc.flower(slave));
								break;
							case "a scalemail bikini":
								r.push(`戴着一顶金色发箍。`);
								break;
							case "kitty lingerie":
								r.push(`向后梳起，戴着猫耳发箍。`);
								break;
							default:
								r.push(`is brushed back.`);
						}
					} else {
						switch (slave.clothes) {
							case "body oil":
								r.push(`留着经典的80年代烫发。`);
								break;
							case "restrictive latex":
								r.push(`能塞进 ${his} 的乳胶头罩下。`);
								break;
							case "harem gauze":
								r.push(`被一个薄薄的发网罩着。`);
								break;
							case "a halter top dress":
							case "a ball gown":
							case "an evening dress":
								r.push(`被用发胶定型成时髦的波浪造型。`);
								break;
							case "a courtesan dress":
								r.push(`is meticulously brushed.`);
								break;
							case "a bimbo outfit":
								r.push(`被几个心形小发夹别在${his}脸旁。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
							case "a penitent nuns habit":
							case "a fallen nuns habit":
							case "a chattel habit":
								r.push(`在${his}朴素的头巾下看不见。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`在${his}兜帽下看不见。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`用两根结实的发簪把头发从${his}脸上别开。`);
								break;
							case "a hanbok":
								r.push(`在风中自由地沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`用两个简单的发夹把头发从${his}脸上别开。`);
								break;
							case "a gothic lolita dress":
								r.push(`用深色发箍把头发从${his}脸上拢开。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`用两根可爱的发夹把头发从${his}脸上别开。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`用两根运动风发簪把头发从${his}脸上别开。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`用两根黑色发簪把头发从${his}脸上别开。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`用两个黑色发夹把头发从${his}脸上别开。`);
								break;
							case "a skimpy loincloth":
								r.push(`用两根骨制发簪把头发从${his}脸上别开。`);
								break;
							case "conservative clothing":
							case "nice business attire":
								r.push(`侧分。`);
								break;
							case "slutty business attire":
								r.push(`中分。`);
								break;
							case "battledress":
							case "a military uniform":
							case "a schutzstaffel uniform":
							case "a slutty schutzstaffel uniform":
							case "a red army uniform":
							case "battlearmor":
							case "a mounty outfit":
							case "a confederate army uniform":
								r.push(`留着利落的实用短发。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`被传统的白色护士头带遮住，上面有红十字。`);
								break;
							case "Western clothing":
								r.push(`被牛仔帽遮住了。`);
								break;
							case "a Santa dress":
								r.push(`被一顶节日帽子遮住了。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "attractive lingerie":
							case "attractive lingerie for a pregnant woman":
							case "a long qipao":
							case "a dirndl":
							case "lederhosen":
							case "a biyelgee costume":
							case "striped panties":
								r.push(`很短，${he}的一只耳后别着一朵花：`);
								r.push(App.Desc.flower(slave));
								break;
							case "a scalemail bikini":
								r.push(`头发很短，头上戴着金色发带。`);
								break;
							case "kitty lingerie":
								r.push(`梳理得整整齐齐，头上戴着猫耳发箍。`);
								break;
							default:
								r.push(`is neatly brushed.`);
						}
					}
					break;
				case "up":
					if (slave.hLength > 100) {
						switch (slave.clothes) {
							case "chains":
								r.push(`被痛苦地向后拉成一条长马尾，并用${his}的锁链固定在${his}的躯干和${his}的臀部上。`);
								break;
							case "body oil":
								r.push(`烫着80年代卷发，用发圈束在脑后，以80年代的张扬向后炸开。`);
								break;
							case "a slutty qipao":
								r.push(`盘成完美的发髻，用玉梳固定；${his}的发髻很大，一直精巧地延伸到${his}的后颈。`);
								break;
							case "a huipil":
								r.push(`扭成两只角状盘在${his}头顶；其余头发堆在${his}的后颈。`);
								break;
							case "a kimono":
							case "a long qipao":
								r.push(`盘成完美的发髻，用象牙梳固定；${his}的发髻很大，一直精巧地延伸到${his}的后颈。`);
								break;
							case "a courtesan dress":
								r.push(`梳着完美的发髻。`);
								break;
							case "a bimbo outfit":
								r.push(`被几个心形小发夹别在${his}脸旁。`);
								break;
							case "restrictive latex":
								r.push(`从乳胶头套中伸出，扎成一个巨大的发髻。`);
								break;
							case "harem gauze":
								r.push(`在${his}头上盘成一个巨大的蜂窝式高髻，外面还蒙着面纱。`);
								break;
							case "a halter top dress":
							case "a ball gown":
							case "an evening dress":
								r.push(`在${his}头上盘成完美的60年代蜂窝头。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
							case "a penitent nuns habit":
							case "a fallen nuns habit":
							case "a chattel habit":
								r.push(`在${his}朴素的头巾下看不见，不过显然${he}有一大团头发被束在里面。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`在${his}的兜帽下看不见，不过很明显${he}有一大团头发被束在里面。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`用两根结实的发簪把头发从${his}脸上别开。`);
								break;
							case "a hanbok":
								r.push(`顺着 ${his} 的背部流下，在风中自由地沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`用两个简单的发夹把头发从${his}脸上别开。`);
								break;
							case "a gothic lolita dress":
								r.push(`用深色发箍把头发从${his}脸上拢开。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`用两根可爱的发夹把头发从${his}脸上别开。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`用两根运动风发簪把头发从${his}脸上别开。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`用两根黑色发簪把头发从${his}脸上别开。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`用两个黑色发夹把头发从${his}脸上别开。`);
								break;
							case "a skimpy loincloth":
								r.push(`用两根骨制发簪把头发从${his}脸上别开。`);
								break;
							case "a slutty maid outfit":
							case "a nice maid outfit":
								r.push(`又梳成了一个大发髻，上面戴着一顶小女仆帽。`);
								break;
							case "conservative clothing":
							case "nice business attire":
								r.push(`被盘成一个巨大的发髻，紧得让${his}的太阳穴有点被拉扯。`);
								break;
							case "slutty business attire":
								r.push(`匆匆盘成一个发髻别在脑后。`);
								break;
							case "battledress":
							case "a military uniform":
							case "a schutzstaffel uniform":
							case "a slutty schutzstaffel uniform":
							case "a red army uniform":
							case "battlearmor":
							case "a mounty outfit":
							case "a confederate army uniform":
								r.push(`被紧紧向后梳成一个大发髻，用伞绳固定住。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下。`);
								break;
							case "a schoolgirl outfit":
							case "lederhosen":
							case "a dirndl":
							case "a biyelgee costume":
								r.push(`盘成一个大发髻，用浅色发圈固定。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`被向后梳成一个巨大的发髻，上面戴着传统的白色护士头带，配有红十字。`);
								break;
							case "Western clothing":
								r.push(`盘回一个巨大的发髻，把 ${his} 的牛仔帽向前顶出一个潇洒的角度。`);
								break;
							case "a Santa dress":
								r.push(`盘回一个巨大的发髻，把 ${his} 的节日帽向前顶出一个潇洒的角度。`);
								break;
							case "kitty lingerie":
								r.push(`又盘成了一个巨大的发髻，头上戴着猫耳发箍。`);
								break;
							default:
								r.push(`又盘成了一个巨大的发髻。`);
						}
					} else if (slave.hLength > 30) {
						switch (slave.clothes) {
							case "chains":
								r.push(`被痛苦地向后拉成长马尾，固定在${his}躯干上的${his}锁链上。`);
								break;
							case "body oil":
								r.push(`烫着80年代卷发，用发圈束在脑后，以80年代的张扬向后蓬起。`);
								break;
							case "a slutty qipao":
								r.push(`盘成完美的发髻，用玉梳固定。`);
								break;
							case "spats and a tank top":
								r.push(`盘成整齐的发髻，用发圈向后束起。`);
								break;
							case "a huipil":
								r.push(`扭成两只角状盘在${his}头顶；其余头发紧贴${his}的后颈。`);
								break;
							case "a kimono":
							case "a long qipao":
								r.push(`盘成完美的发髻，用象牙梳固定。`);
								break;
							case "restrictive latex":
								r.push(`从乳胶头套中伸出，扎成一个大发髻。`);
								break;
							case "harem gauze":
								r.push(`在${his}头上盘成蜂窝式高髻，把${his}面纱稍微拉起一点。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`在${his}头上盘成完美的60年代蜂窝头。`);
								break;
							case "a courtesan dress":
								r.push(`梳着完美的发髻。`);
								break;
							case "a bimbo outfit":
								r.push(`被几个心形小发夹别在${his}脸旁。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
							case "a penitent nuns habit":
							case "a fallen nuns habit":
							case "a chattel habit":
								r.push(`在${his}朴素的头巾下看不见。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`在${his}兜帽下看不见。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`用两根结实的发簪把头发从${his}脸上别开。`);
								break;
							case "a hanbok":
								r.push(`顺着 ${his} 的背部流下，在风中自由地沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`用两个简单的发夹把头发从${his}脸上别开。`);
								break;
							case "a gothic lolita dress":
								r.push(`用深色发箍把头发从${his}脸上拢开。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`用两根可爱的发夹把头发从${his}脸上别开。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`用两根运动风发簪把头发从${his}脸上别开。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`用两根黑色发簪把头发从${his}脸上别开。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`用两个黑色发夹把头发从${his}脸上别开。`);
								break;
							case "a skimpy loincloth":
								r.push(`用两根骨制发簪把头发从${his}脸上别开。`);
								break;
							case "a slutty maid outfit":
							case "a nice maid outfit":
								r.push(`又梳成了紧致的发髻，上面戴着一顶小女仆帽。`);
								break;
							case "conservative clothing":
							case "nice business attire":
								r.push(`又梳成了发髻，紧得让 ${his} 的太阳穴微微被拉扯。`);
								break;
							case "slutty business attire":
								r.push(`匆匆盘成一个发髻别在脑后。`);
								break;
							case "battledress":
							case "a military uniform":
							case "a schutzstaffel uniform":
							case "a slutty schutzstaffel uniform":
							case "a red army uniform":
							case "battlearmor":
							case "a mounty outfit":
							case "a confederate army uniform":
								r.push(`用伞绳紧紧向后束成一个发髻。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下。`);
								break;
							case "a schoolgirl outfit":
							case "lederhosen":
							case "a dirndl":
							case "a biyelgee costume":
								r.push(`挽成发髻，用淡彩发圈固定。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`头发盘成发髻，戴着带有红十字的传统白色护士头带。`);
								break;
							case "Western clothing":
								r.push(`头发在脑后高高盘成一个发髻，把${his}的牛仔帽往前推，斜出一个潇洒的角度。`);
								break;
							case "a Santa dress":
								r.push(`重新盘成了高发髻，把${his}的节日帽推向前方，歪得颇有几分俏皮。`);
								break;
							case "kitty lingerie":
								r.push(`又盘成了一个大发髻，头上戴着猫耳发箍。`);
								break;
							default:
								r.push(`扎回一个大发髻。`);
						}
					} else if (slave.hLength > 10) {
						switch (slave.clothes) {
							case "chains":
								r.push(`被痛苦地向后梳成一个发髻，固定在${his}项圈上。`);
								break;
							case "body oil":
								r.push(`烫着80年代卷发，用发圈束在脑后，以80年代的张扬向后飞翘。`);
								break;
							case "a slutty qipao":
								r.push(`紧致的小发髻，用玉梳固定着。`);
								break;
							case "spats and a tank top":
								r.push(`梳成一个整齐的小发髻，用发圈束着。`);
								break;
							case "a huipil":
								r.push(`盘成两只角，立在${his}头顶。`);
								break;
							case "a kimono":
							case "a long qipao":
								r.push(`紧致的小发髻，用象牙梳固定着。`);
								break;
							case "restrictive latex":
								r.push(`重新罩回${his}的乳胶头套下。`);
								break;
							case "harem gauze":
								r.push(`盘在${his}头上，把${his}面纱稍微往上拉了一点。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`在${his}头上盘成完美的60年代发型。`);
								break;
							case "a courtesan dress":
								r.push(`盘成了一个完美的小圆髻。`);
								break;
							case "a bimbo outfit":
								r.push(`被几个心形小发夹别在${his}脸旁。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
							case "a penitent nuns habit":
							case "a fallen nuns habit":
							case "a chattel habit":
								r.push(`在${his}朴素的头巾下看不见。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`在${his}兜帽下看不见。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`用两根结实的发簪把头发从${his}脸上别开。`);
								break;
							case "a hanbok":
								r.push(`顺着 ${his} 的背部流下，在风中自由地沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`用两个简单的发夹把头发从${his}脸上别开。`);
								break;
							case "a gothic lolita dress":
								r.push(`用深色发箍把头发从${his}脸上拢开。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`用两根可爱的发夹把头发从${his}脸上别开。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`用两根运动风发簪把头发从${his}脸上别开。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`用两根黑色发簪把头发从${his}脸上别开。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`用两个黑色发夹把头发从${his}脸上别开。`);
								break;
							case "a skimpy loincloth":
								r.push(`用两根骨制发簪把头发从${his}脸上别开。`);
								break;
							case "a slutty maid outfit":
							case "a nice maid outfit":
								r.push(`又梳成了一个小发髻，上面戴着一顶小女仆帽。`);
								break;
							case "conservative clothing":
							case "nice business attire":
								r.push(`又盘成了一个紧实的小发髻，紧得让 ${his} 的太阳穴都有些微微绷紧。`);
								break;
							case "slutty business attire":
								r.push(`匆匆盘成一个发髻别在脑后。`);
								break;
							case "battledress":
							case "a military uniform":
							case "a schutzstaffel uniform":
							case "a slutty schutzstaffel uniform":
							case "a red army uniform":
							case "battlearmor":
							case "a mounty outfit":
							case "a confederate army uniform":
								r.push(`用伞绳紧紧向后束成一个发髻。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下。`);
								break;
							case "a schoolgirl outfit":
							case "lederhosen":
							case "a dirndl":
							case "a biyelgee costume":
								r.push(`紧致的小发髻，用柔和色的发圈固定着。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`又盘成了一个紧致的小圆髻，上面戴着传统的白色护士头带，还配有红十字。`);
								break;
							case "Western clothing":
								r.push(`盘回一个紧致的小发髻，把 ${his} 的牛仔帽向前顶出一个潇洒的角度。`);
								break;
							case "a Santa dress":
								r.push(`盘回一个紧致的小发髻，把 ${his} 的节日帽向前顶出一个潇洒的角度。`);
								break;
							case "kitty lingerie":
								r.push(`又梳成了紧致的小发髻，头上戴着猫耳发箍。`);
								break;
							default:
								r.push(`重新盘成紧致的小发髻。`);
						}
					} else {
						switch (slave.clothes) {
							case "restrictive latex":
								r.push(`重新罩回${his}的乳胶头套下。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
							case "a penitent nuns habit":
							case "a fallen nuns habit":
							case "a chattel habit":
								r.push(`在${his}朴素的头巾下看不见。`);
								break;
							case "a bimbo outfit":
								r.push(`被几个心形小发夹别在${his}脸旁。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`在${his}兜帽下看不见。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`用两根结实的发簪把头发从${his}脸上别开。`);
								break;
							case "a hanbok":
								r.push(`顺着 ${his} 的背部流下，在风中自由地沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`用两个简单的发夹把头发从${his}脸上别开。`);
								break;
							case "a gothic lolita dress":
								r.push(`用深色发箍把头发从${his}脸上拢开。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`用两根可爱的发夹把头发从${his}脸上别开。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`用两根运动风发簪把头发从${his}脸上别开。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`用两根黑色发簪把头发从${his}脸上别开。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`用两个黑色发夹把头发从${his}脸上别开。`);
								break;
							case "a skimpy loincloth":
								r.push(`用两根骨制发簪把头发从${his}脸上别开。`);
								break;
							case "a slutty maid outfit":
							case "a nice maid outfit":
								r.push(`向后梳起，头顶戴着一顶小女仆帽。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`向后梳起，头顶戴着传统的白色护士头带，配有红十字。`);
								break;
							case "kitty lingerie":
								r.push(`向后梳拢，戴着猫耳发箍。`);
								break;
							default:
								r.push(`is combed back.`);
						}
					}
					break;
				case "tails":
					if (slave.hLength > 100) {
						switch (slave.clothes) {
							case "conservative clothing":
								r.push(`用两根简单的发绳向后束成马尾。`);
								break;
							case "chains":
								r.push(`重新梳成用钢环固定的马尾。`);
								break;
							case "a latex catsuit":
								r.push(`被乳胶发箍束成相配的长双马尾。`);
								break;
							case "Western clothing":
								r.push(`梳着从${his}牛仔帽下伸出的粗大双马尾。`);
								break;
							case "a Santa dress":
								r.push(`梳着从${his}节日帽下伸出的粗大双马尾。`);
								break;
							case "body oil":
								r.push(`烫过，向后扎成蓬松的大马尾，用难看的80年代粉彩色发圈束起。`);
								break;
							case "a slutty qipao":
								r.push(`又梳成了巨大的马尾，由刻有图案的玉环固定`);
								r.push(App.Desc.image(slave));
								break;
							case "spats and a tank top":
								r.push(`用一对发圈向后扎成长长的马尾，几乎垂到地面。`);
								break;
							case "a huipil":
								r.push(`被拧成两条巨大的发尾，搭在${his}肩头。`);
								break;
							case "a kimono":
								r.push(`梳着巨大的双马尾，用雕有……图案的象牙梳固定着。`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`重新梳成用皮革发绳固定的粗大双马尾。`);
								break;
							case "shibari ropes":
								r.push(`重新梳成用绳子扎起的粗大双马尾。`);
								break;
							case "restrictive latex":
								r.push(`从${his}乳胶头套的两个孔洞中伸出。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
								r.push(`扎着由塑料纽扣发圈固定的巨大双马尾回来了，上面印着俗艳的字样`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`扎成两条几乎垂到地面的双马尾，头顶戴着金色发箍。`);
								break;
							case "battledress":
								r.push(`重新梳成用伞绳固定的及地双马尾。`);
								break;
							case "harem gauze":
							case "striped panties":
								r.push(`被束成两条紧实的发辫，用金线缠绕，几乎垂到地面。`);
								break;
							case "a fallen nuns habit":
								r.push(`以几乎垂到地面的长尾，亵渎地从${his}的白法衣中伸出。`);
								break;
							case "a chattel habit":
								r.push(`梳着两条发尾，从${his}兜帽下飘出。`);
								break;
							case "a penitent nuns habit":
								r.push(`留着长双马尾，但被${his}白袍遮住了。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`梳成美丽的长马尾，其中一条绕到前面，垂在${his}胸前。`);
								break;
							case "slutty business attire":
								r.push(`被俗艳的金色发扣束成长及地面的发束。`);
								break;
							case "nice business attire":
								r.push(`束成牢固的发束并盘成双股，好让${he}办事时不会碍事。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`用印有小红十字的白色布带束成垂至地面的发束。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`梳着长双马尾，但被${his}端庄的衣物遮住了。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`留着长双马尾，但被${his}兜帽遮住了。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`留着长尾发，用一对结实的发夹别住，不让头发遮住${his}的脸。`);
								break;
							case "a hanbok":
								r.push(`扎成长马尾，垂落在${his}背后，随风自由飘动。`);
								break;
							case "a one-piece swimsuit":
								r.push(`梳着长马尾，用几个简单的发夹把头发固定在${his}脸旁。`);
								break;
							case "a gothic lolita dress":
								r.push(`留着长尾发，用深色发箍把头发拢住，不让它遮住${his}的脸。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`留着长双马尾，用几个可爱发卡把头发别住，不挡住${his}的脸。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`梳着长马尾，用几个运动风发夹把头发固定在${his}脸旁。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`留着长双马尾，用几个黑色发卡把头发别住，不挡住${his}的脸。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`留着长双马尾，用几个黑色小发夹把头发别住，不挡住${his}的脸。`);
								break;
							case "a skimpy loincloth":
								r.push(`留着长双马尾，用几个骨制发簪把头发别住，不挡住${his}的脸。`);
								break;
							case "kitty lingerie":
								r.push(`留着几乎垂到地面的双马尾，头上戴着一个猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`梳着长马尾，用几个心形发夹把头发固定在${his}脸旁。`);
								break;
							default:
								r.push(`扎着几乎垂到地面的双马尾。`);
						}
					} else if (slave.hLength > 30) {
						switch (slave.clothes) {
							case "conservative clothing":
								r.push(`用两根简单的发绳向后束成马尾。`);
								break;
							case "chains":
								r.push(`重新梳成用钢环固定的马尾。`);
								break;
							case "a latex catsuit":
								r.push(`用乳胶发箍扎成相配的双马尾。`);
								break;
							case "Western clothing":
								r.push(`梳着从${his}牛仔帽下伸出的长双马尾。`);
								break;
							case "a Santa dress":
								r.push(`重新梳成长长的双尾，从${his}节日帽下伸出。`);
								break;
							case "body oil":
								r.push(`烫过，向后扎成蓬松的大马尾，用难看的80年代粉彩色发圈束起。`);
								break;
							case "a slutty qipao":
								r.push(`又梳成了大马尾，由刻有图案的玉环固定`);
								r.push(App.Desc.image(slave));
								break;
							case "spats and a tank top":
								r.push(`用一对发圈向后扎成长辫子。`);
								break;
							case "a huipil":
								r.push(`盘成两条发尾，搭在${his}肩上。`);
								break;
							case "a kimono":
								r.push(`梳着大双马尾，用雕有……图案的象牙梳固定着。`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`重新梳成用皮革发绳固定的大双马尾。`);
								break;
							case "shibari ropes":
								r.push(`重新梳成用绳子扎起的大双马尾。`);
								break;
							case "restrictive latex":
								r.push(`从${his}乳胶头套的两个孔洞中伸出。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
								r.push(`又把头发梳回了用带塑料扣的发圈扎起的大双马尾，上面还带着俗气扎眼的字样`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`留着长长的双麻花辫，头戴金发带。`);
								break;
							case "battledress":
								r.push(`重新梳成用伞绳固定的长辫。`);
								break;
							case "harem gauze":
							case "striped panties":
								r.push(`被金线缠成两条长尾。`);
								break;
							case "a fallen nuns habit":
								r.push(`亵渎地从${his}的法衣中伸出，垂着松散的长发尾。`);
								break;
							case "a chattel habit":
								r.push(`扎成几条长马尾，从${his}头巾下流淌出来。`);
								break;
							case "a penitent nuns habit":
								r.push(`留着长双马尾，但被${his}白袍遮住了。`);
								break;
							case "a halter top dress":
							case "a ball gown":
							case "an evening dress":
								r.push(`被梳成美丽的长尾，其中一条绕到 ${his} 的乳房之间。`);
								break;
							case "slutty business attire":
								r.push(`用俗艳的金扣束成长马尾。`);
								break;
							case "nice business attire":
								r.push(`被束成结实的发尾，好让${he}办事时头发不会碍事。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`用印着小红十字的白色布带束成长马尾。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`扎着双马尾，但被${his}朴素的衣物遮住了。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`梳着双尾辫，但藏在${his}兜帽下。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`留着长尾发，用一对结实的发夹别住，不让头发遮住${his}的脸。`);
								break;
							case "a hanbok":
								r.push(`扎成长马尾，垂落在${his}背后，随风自由飘动。`);
								break;
							case "a one-piece swimsuit":
								r.push(`梳着长马尾，用几个简单的发夹把头发固定在${his}脸旁。`);
								break;
							case "a gothic lolita dress":
								r.push(`留着长尾发，用深色发箍把头发拢住，不让它遮住${his}的脸。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`留着长双马尾，用几个可爱发卡把头发别住，不挡住${his}的脸。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`梳着长马尾，用几个运动风发夹把头发固定在${his}脸旁。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`留着长双马尾，用几个黑色发卡把头发别住，不挡住${his}的脸。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`留着长双马尾，用几个黑色小发夹把头发别住，不挡住${his}的脸。`);
								break;
							case "a skimpy loincloth":
								r.push(`留着长双马尾，用几个骨制发簪把头发别住，不挡住${his}的脸。`);
								break;
							case "kitty lingerie":
								r.push(`梳着长双马尾，头戴猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`梳着长马尾，用几个心形发夹把头发固定在${his}脸旁。`);
								break;
							default:
								r.push(`留着长双马尾。`);
						}
					} else if (slave.hLength > 10) {
						switch (slave.clothes) {
							case "conservative clothing":
								r.push(`用两根简单的发绳向后扎成短马尾。`);
								break;
							case "chains":
								r.push(`梳成用钢环固定的短马尾。`);
								break;
							case "a latex catsuit":
								r.push(`被乳胶发箍束成相配的短双马尾。`);
								break;
							case "Western clothing":
								r.push(`重新梳成短短的辫子，从${his}牛仔帽下伸出。`);
								break;
							case "a Santa dress":
								r.push(`重新梳成短短的辫子，从${his}节日帽下伸出。`);
								break;
							case "body oil":
								r.push(`烫了卷发，梳成蓬松的马尾，用俗艳的80年代粉彩色发圈扎着。`);
								break;
							case "a slutty qipao":
								r.push(`又梳成了短马尾，由刻有图案的玉环固定`);
								r.push(App.Desc.image(slave));
								break;
							case "spats and a tank top":
								r.push(`用一对发圈向后扎成小辫子。`);
								break;
							case "a huipil":
								r.push(`被扎成两条短尾，让${him}看起来像个小女孩。`);
								break;
							case "a kimono":
								r.push(`梳着短马尾，用雕有……图案的象牙梳固定`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`梳成用皮革发带固定的短马尾。`);
								break;
							case "shibari ropes":
								r.push(`重新梳成用绳子固定的短马尾。`);
								break;
							case "restrictive latex":
								r.push(`从${his}乳胶头套的两个孔洞中伸出。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
								r.push(`又扎成短马尾，用带塑料纽扣的发圈固定，上面印着俗气的字样`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`梳着短辫，头上戴着金色发带。`);
								break;
							case "battledress":
								r.push(`梳着用伞绳固定的短辫。`);
								break;
							case "harem gauze":
							case "striped panties":
								r.push(`被金线缠成两条短尾。`);
								break;
							case "a fallen nuns habit":
								r.push(`不虔诚地从${his}的surplice中伸出短小、下流的尾巴`);
								break;
							case "a chattel habit":
								r.push(`扎成几个短马尾，被${his}兜帽遮住。`);
								break;
							case "a penitent nuns habit":
								r.push(`留着短马尾，被${his}的白罩衣遮住。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`梳成短短的发束，低低地扎在${his}颈后。`);
								break;
							case "slutty business attire":
								r.push(`用俗艳的金扣束成短马尾。`);
								break;
							case "nice business attire":
								r.push(`被束成短短的发尾，好让${he}办事时头发不会碍事。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`用印着小红十字的白色布带束成短马尾。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`扎着双马尾，但被${his}朴素的衣物遮住了。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`梳着双尾辫，但藏在${his}兜帽下。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`留着短辫子，用一对结实的发夹别住，不让头发遮住${his}的脸。`);
								break;
							case "a hanbok":
								r.push(`留着短辫，垂落在${his}背上，在风中自由地沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`梳着短辫子，用几个简单的发夹把头发固定在${his}脸旁。`);
								break;
							case "a gothic lolita dress":
								r.push(`留着短辫子，用深色发箍把头发拢住，不让它遮住${his}的脸。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`梳着短辫子，用几个可爱的发夹把头发固定在${his}脸旁。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`梳着短辫子，用几个运动风发夹把头发固定在${his}脸旁。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`梳着短辫子，用几个黑色发针把头发固定在${his}脸旁。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`梳着短辫子，用几个黑色发夹把头发固定在${his}脸旁。`);
								break;
							case "a skimpy loincloth":
								r.push(`梳着短辫子，用几个骨质发针把头发固定在${his}脸旁。`);
								break;
							case "kitty lingerie":
								r.push(`留着短辫，头上戴着猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`扎着短马尾，用心形发夹固定。`);
								break;
							default:
								r.push(`is in short braids.`);
						}
					} else {
						switch (slave.clothes) {
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`被${his}的朴素衣着遮掩。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`被 ${his} 的兜帽遮住。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`用两根结实的发簪把头发从${his}脸上别开。`);
								break;
							case "a hanbok":
								r.push(`顺着 ${his} 的背部流下，在风中自由地沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`用两个简单的发夹把头发从${his}脸上别开。`);
								break;
							case "a gothic lolita dress":
								r.push(`用深色发箍把头发从${his}脸上拢开。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`用两根可爱的发夹把头发从${his}脸上别开。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`用两根运动风发簪把头发从${his}脸上别开。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`用两根黑色发簪把头发从${his}脸上别开。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`用两个黑色发夹把头发从${his}脸上别开。`);
								break;
							case "a skimpy loincloth":
								r.push(`用两根骨制发簪把头发从${his}脸上别开。`);
								break;
							case "a scalemail bikini":
							case "striped panties":
								r.push(`向后梳起，头上戴着金色发带。`);
								break;
							case "kitty lingerie":
								r.push(`向后梳拢，戴着猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`被几个心形小发夹别在${his}脸旁。`);
								break;
							default:
								r.push(`太短，无法梳成像样的双尾，所以只是简单地往后梳。`);
						}
					}
					break;
				case "dutch braid":
					if (slave.hLength > 100) {
						switch (slave.clothes) {
							case "conservative clothing":
								r.push(`编成简单的荷兰辫，末端用普通发圈扎好。`);
								break;
							case "chains":
								r.push(`被编成一条长长的荷兰辫，末端系着一只大金属环。`);
								break;
							case "a latex catsuit":
								r.push(`编成长荷兰辫，从服装上的一个洞里伸出来。`);
								break;
							case "Western clothing":
								r.push(`被编成一条长长的荷兰辫，从 ${his} 牛仔帽下探出来。`);
								break;
							case "a Santa dress":
								r.push(`被编成一条长长的荷兰辫，从 ${his} 节庆帽下探出来。`);
								break;
							case "body oil":
								r.push(`编成了一条长荷兰辫，用俗艳的80年代粉彩色发圈扎住。`);
								break;
							case "a slutty qipao":
								r.push(`编成一条长长的荷兰辫，末端是一个大玉环，上面刻有……的图像`);
								r.push(App.Desc.image(slave));
								break;
							case "spats and a tank top":
								r.push(`编成了一条几乎垂到地面的长荷兰辫，末端用发圈扎住。`);
								break;
							case "a huipil":
								r.push(`被编成一条长长的荷兰辫，末端系着一朵大红hua。`);
								break;
							case "a kimono":
								r.push(`编成长长的荷兰辫，发尾是一个大象牙环，上面雕刻着……的图案`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`编成长荷兰辫，发尾用一块皮革固定。`);
								break;
							case "shibari ropes":
								r.push(`被编成长长的荷兰辫，发尾用绳子扎住。`);
								break;
							case "restrictive latex":
								r.push(`编成了一条长荷兰辫，从${his}乳胶头套的孔洞中伸出。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
								r.push(`被编成长长的荷兰辫，用带塑料扣的发圈固定，上面印着俗艳的字样`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`被编成长长的荷兰辫，几乎垂到地面，头上戴着金色发带。`);
								break;
							case "battledress":
								r.push(`编成了一条长长的荷兰辫，用伞绳固定。`);
								break;
							case "harem gauze":
							case "striped panties":
								r.push(`编成长长的荷兰辫，几乎垂到地面，并用金线缠绕。`);
								break;
							case "a fallen nuns habit":
								r.push(`被编成长长的荷兰辫，不敬地从 ${his} 的白罩袍中探出，几乎垂到地面。`);
								break;
							case "a chattel habit":
								r.push(`被编成一条长长的荷兰辫，从 ${his} 兜帽下流淌而出。`);
								break;
							case "a penitent nuns habit":
								r.push(`被编成长长的荷兰辫，藏在${his}的罩袍下。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`编成一条华丽的长荷兰辫，绕到身前垂在${his}胸前。`);
								break;
							case "slutty business attire":
								r.push(`被编成长长的荷兰辫，用俗艳的金色发夹固定。`);
								break;
							case "nice business attire":
								r.push(`紧编成一条长荷兰辫，以免妨碍${his}的工作。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`编成一条长长的荷兰辫，发尾用一块印有小红十字的白布扎住。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`被编成长长的荷兰辫，但藏在${his}朴素的衣着下。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`被编成一条长荷兰辫，但被${his}兜帽遮住了。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`被编成一条长长的荷兰辫，发梢用丝带系住。`);
								break;
							case "a hanbok":
								r.push(`编成了一条长荷兰辫，垂落在${his}背后，在风中自由飘动。`);
								break;
							case "a one-piece swimsuit":
								r.push(`被编成长长的荷兰辫，发尾用可爱的鱼形发圈固定。`);
								break;
							case "a gothic lolita dress":
								r.push(`编成了一条长长的荷兰辫，发尾用可爱的骷髅装饰发绳扎住。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`被编成一条长长的荷兰辫，用可爱的发绳固定。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`编成长荷兰辫，用运动品牌的发圈牢牢固定。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`被编成一条随意的荷兰辫，用黑色发绳固定。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`被编成一根长长的荷兰辫，发尾连着一个金属钩，钩子插入她的臀部以保持她姿势挺直。`);
								break;
							case "a skimpy loincloth":
								r.push(`编成了一条长荷兰辫，末端用一根大骨头固定。`);
								break;
							case "kitty lingerie":
								r.push(`被编成长长的荷兰辫，几乎垂到地面，头上戴着猫耳发带。`);
								break;
							case "a bimbo outfit":
								r.push(`被编成一条长长的荷兰辫，发梢系着一条顶端带粉色爱心的丝带。`);
								break;
							default:
								r.push(`被编成一条几乎垂到地面的长荷兰辫。`);
						}
					} else if (slave.hLength > 30) {
						switch (slave.clothes) {
							case "conservative clothing":
								r.push(`被编成简单的荷兰辫，发尾用普通的发圈扎好。`);
								break;
							case "chains":
								r.push(`被编成单条荷兰辫，末端套着金属环。`);
								break;
							case "a latex catsuit":
								r.push(`编成单条荷兰辫，从服装上的一个洞里伸出来。`);
								break;
							case "Western clothing":
								r.push(`被编成一条单独的荷兰辫，从 ${his} 牛仔帽下探出来。`);
								break;
							case "a Santa dress":
								r.push(`被编成一条单独的荷兰辫，从 ${his} 节庆帽下探出来。`);
								break;
							case "body oil":
								r.push(`编成了一条荷兰辫，用俗艳的80年代粉彩色发圈扎住。`);
								break;
							case "a slutty qipao":
								r.push(`编成单条荷兰辫，发尾系着一枚刻有……图像的玉环`);
								r.push(App.Desc.image(slave));
								break;
							case "spats and a tank top":
								r.push(`被编成一条单独的荷兰辫，发尾用发圈扎住。`);
								break;
							case "a huipil":
								r.push(`被编成单条荷兰辫，末端系着一朵红花。`);
								break;
							case "a kimono":
								r.push(`编成了一条荷兰辫，末端是一枚象牙环，上面刻有……的图像`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`编成单条荷兰辫，发尾用一块皮革固定。`);
								break;
							case "shibari ropes":
								r.push(`被编成单条荷兰辫，发尾用绳子扎住。`);
								break;
							case "restrictive latex":
								r.push(`编成了一条荷兰辫，从${his}乳胶头套的孔洞中伸出。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
								r.push(`编成了一条荷兰辫，用印有俗艳字样的塑料纽扣发绳扎住`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`被编成一条单独的荷兰辫，上方束着一条金色发带。`);
								break;
							case "battledress":
								r.push(`编成一条荷兰辫，用伞绳固定。`);
								break;
							case "harem gauze":
							case "striped panties":
								r.push(`被编成单条荷兰辫，用金线缠绕。`);
								break;
							case "a fallen nuns habit":
								r.push(`被编成一条单独的荷兰辫，亵渎地从 ${his} 白法衣中翘出来。`);
								break;
							case "a chattel habit":
								r.push(`被编成一条单独的荷兰辫，从 ${his} 兜帽下流淌而出。`);
								break;
							case "a penitent nuns habit":
								r.push(`被编成单条荷兰辫，藏在${his}的罩袍下。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`被编成一条优雅的荷兰辫，绕到前面垂在${his}的胸前。`);
								break;
							case "slutty business attire":
								r.push(`被编成一条单独的荷兰辫，用俗艳的黄金发扣固定着。`);
								break;
							case "nice business attire":
								r.push(`紧紧编成一条荷兰辫，以免妨碍${his}的工作。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`编成一条荷兰辫，发尾用一块印有小红十字的白布扎住。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`被编成单条荷兰辫，但藏在${his}朴素的衣着下。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`被编成一条单独的荷兰辫，但被${his}兜帽遮住了。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`被编成一条单股荷兰辫，发梢用丝带系住。`);
								break;
							case "a hanbok":
								r.push(`编成了一条荷兰辫，垂落在${his}背后，在风中自由飘动。`);
								break;
							case "a one-piece swimsuit":
								r.push(`被编成单条荷兰辫，发尾用可爱的鱼形发圈固定。`);
								break;
							case "a gothic lolita dress":
								r.push(`编成了一条荷兰辫，发尾用可爱的骷髅装饰发绳扎住。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`被编成一条单股荷兰辫，用可爱的发绳固定。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`编成单条荷兰辫，用运动品牌的发圈牢牢固定。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`被编成一条随意的荷兰辫，用黑色发绳固定。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`编成单条长荷兰辫，发尾用扎马用的发圈固定。`);
								break;
							case "a skimpy loincloth":
								r.push(`被编成一条荷兰辫，发梢用一根骨头固定。`);
								break;
							case "kitty lingerie":
								r.push(`被编成一条单股荷兰辫，上方戴着猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`被编成一条荷兰辫，末端系着一条顶端呈心形的粉色缎带。`);
								break;
							default:
								r.push(`编成一条荷兰辫。`);
						}
					} else if (slave.hLength > 10) {
						switch (slave.clothes) {
							case "conservative clothing":
								r.push(`被编成短短的荷兰辫，发尾用简单的发圈扎好。`);
								break;
							case "chains":
								r.push(`被编成一条短短的荷兰辫，末端系着一只小金属环。`);
								break;
							case "a latex catsuit":
								r.push(`编成短荷兰辫，从服装上的一个洞里伸出来。`);
								break;
							case "Western clothing":
								r.push(`被编成一条短短的荷兰辫，从 ${his} 牛仔帽下探出来。`);
								break;
							case "a Santa dress":
								r.push(`被编成一条短短的荷兰辫，从 ${his} 节庆帽下探出来。`);
								break;
							case "body oil":
								r.push(`编成了一条短荷兰辫，用俗艳的80年代粉彩色发圈扎住。`);
								break;
							case "a slutty qipao":
								r.push(`编成了一条短荷兰辫，末端是一枚小玉环，上面刻有……的图像`);
								r.push(App.Desc.image(slave));
								break;
							case "spats and a tank top":
								r.push(`被编成一条短荷兰辫，发尾用发圈扎住。`);
								break;
							case "a huipil":
								r.push(`被编成一条短短的荷兰辫，末端系着一朵小红hua。`);
								break;
							case "a kimono":
								r.push(`编成短短的荷兰辫，发尾是一个小象牙环，上面雕刻着……的图案`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`编成了一条短荷兰辫，末端用小块皮革固定。`);
								break;
							case "shibari ropes":
								r.push(`被编成短短的荷兰辫，发尾用绳子扎住。`);
								break;
							case "restrictive latex":
								r.push(`编成了一条短荷兰辫，从${his}乳胶头套的孔洞中伸出。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
								r.push(`编成了一条短短的荷兰辫，用印有俗艳字样的塑料纽扣发绳扎住`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`被编成一条短短的荷兰辫，上方束着一条金色发带。`);
								break;
							case "battledress":
								r.push(`编成了一条用伞绳固定的短荷兰辫。`);
								break;
							case "harem gauze":
							case "striped panties":
								r.push(`被编成短短的荷兰辫，用金线缠绕。`);
								break;
							case "a fallen nuns habit":
								r.push(`被编成一条短短的荷兰辫，亵渎地从 ${his} 白法衣中翘出来。`);
								break;
							case "a chattel habit":
								r.push(`被编成一条短短的荷兰辫，从 ${his} 兜帽下流淌而出。`);
								break;
							case "a penitent nuns habit":
								r.push(`被编成短短的荷兰辫，藏在${his}的罩袍下。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`被编成一条迷人的荷兰辫，绕到前面垂在${his}的胸前。`);
								break;
							case "slutty business attire":
								r.push(`被编成一条短短的荷兰辫，用俗艳的黄金发扣固定着。`);
								break;
							case "nice business attire":
								r.push(`紧编成一条短荷兰辫，以免妨碍${his}的工作。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`编成一条短荷兰辫，发尾用一块印有小红十字的白布扎住。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`被编成短短的荷兰辫，但藏在${his}朴素的衣着下。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`被编成一条短荷兰辫，但被${his}兜帽遮住了。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`被编成一条短荷兰辫，发梢用丝带系住。`);
								break;
							case "a hanbok":
								r.push(`编成了一条短荷兰辫，勉强垂到${his}背后，在风中摆动。`);
								break;
							case "a one-piece swimsuit":
								r.push(`被编成短短的荷兰辫，发尾用可爱的鱼形发圈固定。`);
								break;
							case "a gothic lolita dress":
								r.push(`编成了一条短短的荷兰辫，发尾用可爱的骷髅装饰发绳扎住。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`被编成一条短荷兰辫，用可爱的发绳固定。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`编成短荷兰辫，用运动品牌的发圈牢牢固定。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`编成随意的短荷兰辫，用黑色发圈固定。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`编成一条半长不短的荷兰辫，发尾用扎马用的发圈固定。`);
								break;
							case "a skimpy loincloth":
								r.push(`编成一条荷兰辫，发尾用一小块骨头固定。`);
								break;
							case "kitty lingerie":
								r.push(`被编成一条短荷兰辫，上方戴着猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`被编成一条短荷兰辫，发梢系着一条顶端带粉色爱心的丝带。`);
								break;
							default:
								r.push(`编成一条短荷兰辫。`);
						}
					} else {
						switch (slave.clothes) {
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`被${his}的朴素衣着遮掩。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`被 ${his} 的兜帽遮住。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`用两根结实的发簪把头发从${his}脸上别开。`);
								break;
							case "a hanbok":
								r.push(`顺着 ${his} 的背部流下，在风中自由地沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`用两个简单的发夹把头发从${his}脸上别开。`);
								break;
							case "a gothic lolita dress":
								r.push(`用深色发箍把头发从${his}脸上拢开。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`用两根可爱的发夹把头发从${his}脸上别开。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`用两根运动风发簪把头发从${his}脸上别开。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`用两根黑色发簪把头发从${his}脸上别开。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`用两个黑色发夹把头发从${his}脸上别开。`);
								break;
							case "a skimpy loincloth":
								r.push(`用两根骨制发簪把头发从${his}脸上别开。`);
								break;
							case "a scalemail bikini":
							case "striped panties":
								r.push(`向后梳起，头上戴着金色发带。`);
								break;
							case "kitty lingerie":
								r.push(`向后梳拢，戴着猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`被几个心形小发夹别在${his}脸旁。`);
								break;
							default:
								r.push(`太短，无法梳成像样的双尾，所以只是简单地往后梳。`);
						}
					}
					break;
				case "double dutch braid":
					if (slave.hLength > 100) {
						switch (slave.clothes) {
							case "conservative clothing":
								r.push(`被编成两条长长的简单荷兰辫，发尾用普通的发圈扎好。`);
								break;
							case "chains":
								r.push(`被编成两条长长的荷兰辫，辫尾系着大金属环。`);
								break;
							case "a latex catsuit":
								r.push(`编成两条长荷兰辫，从紧身衣的两个孔洞中伸出。`);
								break;
							case "Western clothing":
								r.push(`编成两条长长的荷兰辫，从${his}的牛仔帽下伸出。`);
								break;
							case "a Santa dress":
								r.push(`编成两条长长的荷兰辫，从${his}的节日帽下伸出。`);
								break;
							case "body oil":
								r.push(`编成两条长长的荷兰辫，用恶俗的80年代粉彩色发圈扎住。`);
								break;
							case "a slutty qipao":
								r.push(`编成两条长长的荷兰辫，末端套着大玉环，环上刻有……的图案`);
								r.push(App.Desc.image(slave));
								break;
							case "spats and a tank top":
								r.push(`编成两条几乎垂到地面的长荷兰辫，末端用发圈扎住。`);
								break;
							case "a huipil":
								r.push(`被编成两条长长的荷兰辫，辫尾缀着大红花。`);
								break;
							case "a kimono":
								r.push(`编成两条长长的荷兰辫，末端套着大象牙环，环上雕刻着……的图案`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`编成两条长长的荷兰辫，发尾用皮条扎紧。`);
								break;
							case "shibari ropes":
								r.push(`被编成两条长荷兰辫，辫尾用绳子扎紧。`);
								break;
							case "restrictive latex":
								r.push(`编成两条长荷兰辫，从${his}乳胶头罩的孔洞中伸出。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
								r.push(`编成了两条长荷兰辫，用带塑料纽扣的发绳扎住，上面带有俗艳的铭文`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`被编成两条长长的荷兰辫，几乎垂到地面，头上戴着金色发带。`);
								break;
							case "battledress":
								r.push(`编成两条长荷兰辫，用伞绳固定。`);
								break;
							case "harem gauze":
							case "striped panties":
								r.push(`编成两条长长的荷兰辫，几乎垂到地面，并用金线缠绕。`);
								break;
							case "a fallen nuns habit":
								r.push(`被编成两条长长的荷兰辫，不敬地从 ${his} 的白罩袍中探出，几乎垂到地面。`);
								break;
							case "a chattel habit":
								r.push(`编成两条长荷兰辫，从${his}头巾下垂落。`);
								break;
							case "a penitent nuns habit":
								r.push(`编成了两条长长的荷兰辫，藏在${his}的罩衣下。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`编成两条华丽的长荷兰辫，绕到身前垂在${his}胸前。`);
								break;
							case "slutty business attire":
								r.push(`编成两条长荷兰辫，用俗艳的金色发扣固定。`);
								break;
							case "nice business attire":
								r.push(`紧编成两条长荷兰辫，以免妨碍${his}的工作。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`被编成两条长长的荷兰辫，发尾用饰有小红十字的白布扎住。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`编成两条长长的荷兰辫，但被${his}朴素的衣着遮住了。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`编成两条长长的荷兰辫，但被${his}的兜帽遮住了。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`编成了两条长长的荷兰辫，用丝带固定。`);
								break;
							case "a hanbok":
								r.push(`编成了两条长荷兰辫，垂落在${his}背后，在风中自由飘动。`);
								break;
							case "a one-piece swimsuit":
								r.push(`被编成两条长长的荷兰辫，用可爱的鱼形发绳固定。`);
								break;
							case "a gothic lolita dress":
								r.push(`编成两条长长的荷兰辫，用可爱的骷髅装饰发圈固定。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`被编成两条长荷兰辫，用可爱的发圈固定。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`编成两条长长的荷兰辫，用运动品牌的发绳牢牢扎着。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`被编成两条随意的荷兰辫，用黑色发绳固定。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`编成两条长长的单股荷兰辫，末端的金属钩插入${his}的肛门以固定。`);
								break;
							case "a skimpy loincloth":
								r.push(`编成两条长荷兰辫，末端用大骨头固定。`);
								break;
							case "kitty lingerie":
								r.push(`编成了两条几乎垂到地面的长荷兰辫，上面戴着猫耳发带。`);
								break;
							case "a bimbo outfit":
								r.push(`编成两条长荷兰辫，末端系着粉色心形丝带。`);
								break;
							default:
								r.push(`被编成两条几乎垂到地面的长荷兰辫。`);
						}
					} else if (slave.hLength > 30) {
						switch (slave.clothes) {
							case "conservative clothing":
								r.push(`编成了两条简单的荷兰辫，末端用普通发绳扎住。`);
								break;
							case "chains":
								r.push(`编成两条荷兰辫，发梢饰有金属环。`);
								break;
							case "a latex catsuit":
								r.push(`编成两条荷兰辫，从兜帽的孔洞中探出。`);
								break;
							case "Western clothing":
								r.push(`编成两条荷兰辫，从${his}牛仔帽下露出。`);
								break;
							case "a Santa dress":
								r.push(`编成两条荷兰辫，从${his}节日帽下露出。`);
								break;
							case "body oil":
								r.push(`编成两条荷兰辫，用八十年代那种刺眼的粉彩色发圈扎着。`);
								break;
							case "a slutty qipao":
								r.push(`编成两条荷兰辫，发尾系着刻有……图案的玉环`);
								r.push(App.Desc.image(slave));
								break;
							case "spats and a tank top":
								r.push(`编成两条荷兰辫，发尾用发圈扎住。`);
								break;
							case "a huipil":
								r.push(`编成两条荷兰辫，发梢饰有红花。`);
								break;
							case "a kimono":
								r.push(`被编成两条荷兰辫，末端系着刻有……图案的象牙环。`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`编成两条荷兰辫，发梢用皮条系住。`);
								break;
							case "shibari ropes":
								r.push(`编成了两条荷兰辫，发梢用绳子扎住。`);
								break;
							case "restrictive latex":
								r.push(`被编成两条荷兰辫，从${his}乳胶头罩的孔洞中伸出来。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
								r.push(`编成两条荷兰辫，用带塑料纽扣的发圈固定，上面印着俗气的字样`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`编成两条荷兰辫，头顶戴着金色发箍。`);
								break;
							case "battledress":
								r.push(`编成两条荷兰辫，用伞绳固定。`);
								break;
							case "harem gauze":
							case "striped panties":
								r.push(`被编成两条荷兰辫，用金线缠绕着。`);
								break;
							case "a fallen nuns habit":
								r.push(`编成两条荷兰辫，不恭地从${his}白袍中探出。`);
								break;
							case "a chattel habit":
								r.push(`被编成两条荷兰辫，从${his}头巾下流泻而出。`);
								break;
							case "a penitent nuns habit":
								r.push(`编成两条荷兰辫，被${his}的法衣遮住。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`被编成两条优雅的荷兰辫，绕到前面垂在${his}的胸前。`);
								break;
							case "slutty business attire":
								r.push(`编成了两条荷兰辫，用俗艳的金色发扣固定。`);
								break;
							case "nice business attire":
								r.push(`紧紧编成两条荷兰辫，以免妨碍${his}的工作。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`编成两条荷兰辫，末端用印有小红十字的白布扎住。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`编成两条荷兰辫，但被${his}端庄的衣着遮住了。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`编成两条荷兰辫，但被${his}兜帽遮住了。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`编成两条荷兰辫，发梢用丝带系住。`);
								break;
							case "a hanbok":
								r.push(`编成两条荷兰辫，垂在${his}背后，在风中自由飘动。`);
								break;
							case "a one-piece swimsuit":
								r.push(`编成了两条荷兰辫，末端用可爱的鱼形发绳扎住。`);
								break;
							case "a gothic lolita dress":
								r.push(`编成了两条荷兰辫，末端用可爱的骷髅装饰发绳扎住。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`编成两条荷兰辫，用可爱的发圈固定。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`编成两条荷兰辫，用运动品牌的发圈牢牢固定。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`编成两条随意的荷兰辫，用黑色发圈固定。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`编成两条各自独立的长荷兰辫，末端系着给马用的发绳。`);
								break;
							case "a skimpy loincloth":
								r.push(`被编成两条荷兰辫，发梢用一根骨头固定。`);
								break;
							case "kitty lingerie":
								r.push(`编成两条荷兰辫，头顶戴着猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`被编成两条荷兰辫，辫尾系着粉色心形缎带。`);
								break;
							default:
								r.push(`被编成两条荷兰辫。`);
						}
					} else if (slave.hLength > 10) {
						switch (slave.clothes) {
							case "conservative clothing":
								r.push(`被编成两条短短的荷兰辫，发尾用简单的发圈扎好。`);
								break;
							case "chains":
								r.push(`被编成两条短荷兰辫，辫尾系着小金属环。`);
								break;
							case "a latex catsuit":
								r.push(`编成两条短荷兰辫，从紧身衣的一个孔洞中伸出。`);
								break;
							case "Western clothing":
								r.push(`编成两条短短的荷兰辫，从${his}的牛仔帽下探出。`);
								break;
							case "a Santa dress":
								r.push(`编成两条短短的荷兰辫，从${his}的节日帽下探出。`);
								break;
							case "body oil":
								r.push(`编成两条短短的荷兰辫，用恶俗的80年代粉彩色发圈扎住。`);
								break;
							case "a slutty qipao":
								r.push(`编成两条短荷兰辫，末端套着小玉环，环上刻有……的图案`);
								r.push(App.Desc.image(slave));
								break;
							case "spats and a tank top":
								r.push(`编成两条短荷兰辫，发梢系着发圈。`);
								break;
							case "a huipil":
								r.push(`被编成两条短荷兰辫，辫尾缀着小红花。`);
								break;
							case "a kimono":
								r.push(`编成两条短荷兰辫，末端套着小象牙环，环上雕刻着……的图案`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`编成两条短荷兰辫，末端用小块皮革扎住。`);
								break;
							case "shibari ropes":
								r.push(`编成两条短荷兰辫，发梢用绳子系住。`);
								break;
							case "restrictive latex":
								r.push(`编成两条短荷兰辫，从${his}乳胶头罩的孔洞中伸出。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
								r.push(`编成了两条短荷兰辫，用带塑料纽扣的发绳扎住，发绳上带有俗艳的铭文`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`编成两条短短的荷兰辫，头顶戴着金发箍。`);
								break;
							case "battledress":
								r.push(`编成两条短荷兰辫，用伞绳固定。`);
								break;
							case "harem gauze":
							case "striped panties":
								r.push(`编成两条短荷兰辫，用金线缠绕。`);
								break;
							case "a fallen nuns habit":
								r.push(`编成两条短短的荷兰辫，冒犯神威地从${his}的法衣中翘出。`);
								break;
							case "a chattel habit":
								r.push(`编成两条短短的荷兰辫，从${his}的头巾下垂出。`);
								break;
							case "a penitent nuns habit":
								r.push(`编成了两条短短的荷兰辫，藏在${his}的罩衣下。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`被编成两条迷人的荷兰辫，绕到前面垂在${his}的胸前。`);
								break;
							case "slutty business attire":
								r.push(`编成两条短短的荷兰辫，用俗艳的金色发扣固定。`);
								break;
							case "nice business attire":
								r.push(`紧编成两条短荷兰辫，以免妨碍${his}的工作。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`被编成两条短短的荷兰辫，发尾用饰有小红十字的白布扎住。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`被编成两条短荷兰辫，被${his}端庄的衣衫遮住了。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`编成了两条短短的荷兰辫，藏在${his}的兜帽下。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`编成两条短荷兰辫，发梢用丝带系住。`);
								break;
							case "a hanbok":
								r.push(`编成两条短短的荷兰辫，勉强垂到${his}的背上，在风中轻轻摇摆。`);
								break;
							case "a one-piece swimsuit":
								r.push(`编成了两条短荷兰辫，末端用可爱的鱼形发绳扎住。`);
								break;
							case "a gothic lolita dress":
								r.push(`编成两条短短的荷兰辫，末端用可爱的骷髅装饰发圈固定。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`编成两条短短的荷兰辫，用可爱的发绳扎住。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`编成两条短短的荷兰辫，用运动品牌的发绳牢牢扎着。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`编成两条短荷兰辫，用黑色发圈固定。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`编成两条短短的荷兰辫，发尾系着拴马用的发绳。`);
								break;
							case "a skimpy loincloth":
								r.push(`编成两条荷兰辫，发尾缠绕在小骨头上。`);
								break;
							case "kitty lingerie":
								r.push(`编成两条短短的荷兰辫，头上戴着一个猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`编成两条短荷兰辫，末端系着粉色心形丝带。`);
								break;
							default:
								r.push(`编成两条短荷兰辫。`);
						}
					} else {
						switch (slave.clothes) {
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`被${his}的朴素衣着遮掩。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`被 ${his} 的兜帽遮住。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`用两根结实的发簪把头发从${his}脸上别开。`);
								break;
							case "a hanbok":
								r.push(`顺着 ${his} 的背部流下，在风中自由地沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`用两个简单的发夹把头发从${his}脸上别开。`);
								break;
							case "a gothic lolita dress":
								r.push(`用深色发箍把头发从${his}脸上拢开。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`用两根可爱的发夹把头发从${his}脸上别开。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`用两根运动风发簪把头发从${his}脸上别开。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`用两根黑色发簪把头发从${his}脸上别开。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`用两个黑色发夹把头发从${his}脸上别开。`);
								break;
							case "a skimpy loincloth":
								r.push(`用两根骨制发簪把头发从${his}脸上别开。`);
								break;
							case "a scalemail bikini":
							case "striped panties":
								r.push(`向后梳起，头上戴着金色发带。`);
								break;
							case "kitty lingerie":
								r.push(`向后梳拢，戴着猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`被几个心形小发夹别在${his}脸旁。`);
								break;
							default:
								r.push(`太短，无法梳成像样的双尾，所以只是简单地往后梳。`);
						}
					}
					break;
				case "crown braid":
					if (slave.hLength > 100) {
						switch (slave.clothes) {
							case "chains":
								r.push(`部分编成华丽的冠形辫环绕${his}的头，其余部分则处处被${his}的锁链痛苦地缠住。`);
								break;
							case "body oil":
								r.push(`一部分编成气派的冠辫，环绕 ${his} 的头部，其余部分则像八十年代烫发的华丽羽毛般沿着 ${his} 的背部肆意垂下。`);
								break;
							case "a slutty qipao":
								r.push(`部分编成华丽的冠形辫环绕${his}的头，其余部分零星点缀着小银护身符。`);
								break;
							case "a huipil":
								r.push(`部分编成一条气派的冠形辫，环绕${his}的头，其余部分在风中自由飘拂。`);
								break;
							case "restrictive latex":
								r.push(`在${his}后脑勺留出一道空隙，以便编成环绕${his}头顶的冠冕辫。`);
								break;
							case "harem gauze":
								r.push(`部分编成华丽的冠冕式辫子环绕${his}的头，其余部分则装饰着小金铃。`);
								break;
							case "a halter top dress":
							case "a ball gown":
							case "an evening dress":
								r.push(`部分被编成华丽的皇冠辫环绕${his}的头部，其余部分则华美地倾泻在${his}裸露的背上。`);
								break;
							case "a courtesan dress":
								r.push(`部分编成一条气派的冠形辫，环绕${his}的头，其余部分优雅地垂落在${his}背上。`);
								break;
							case "a bimbo outfit":
								r.push(`部分编成华丽的冠形辫环绕${his}的头，其余部分用几个心形发夹装饰。`);
								break;
							case "a kimono":
							case "a long qipao":
								r.push(`部分编成华贵的王冠辫，环绕 ${his} 的头部，其余部分用一套象牙发簪装饰。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
							case "a penitent nuns habit":
							case "a fallen nuns habit":
							case "a chattel habit":
								r.push(`部分编成优雅的王冠辫，环绕 ${his} 的头部，其余部分在 ${his} 端庄的头巾下看不见。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`部分被编成优雅的皇冠辫环绕${his}的头部，其余部分则在${his}的兜帽下看不见。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`部分编成华贵的王冠辫，环绕 ${his} 的头部，其余部分用几个结实发夹装饰。`);
								break;
							case "a hanbok":
								r.push(`部分编成一条气派的冠形辫，环绕${his}的头，其余部分在风中自由飘拂。`);
								break;
							case "a one-piece swimsuit":
								r.push(`部分编成华贵的王冠辫，环绕 ${his} 的头部，其余部分用几个简约发卡装饰。`);
								break;
							case "a gothic lolita dress":
								r.push(`部分编成华丽的冠冕式辫子环绕${his}的头，其余部分则装饰着可爱的小骷髅。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "pasties":
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`一部分编成气派的冠辫环绕${his}的头部，其余部分则披散在${his}的背上。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`部分编成华丽醒目的王冠式辫子，环绕${his}的头部，其余部分则做成马鬃般的造型。`);
								break;
							case "a skimpy loincloth":
								r.push(`部分编成一条气派的冠形辫，环绕${his}的头，其余部分点缀着骨制发簪。`);
								break;
							case "a slutty maid outfit":
							case "a nice maid outfit":
								r.push(`部分编成华贵的王冠辫，环绕 ${his} 的头部，其余部分零星点缀着黑色小蝴蝶结。`);
								break;
							case "conservative clothing":
							case "nice business attire":
								r.push(`部分编成华贵的王冠辫，环绕 ${his} 的头部，其余部分用几个简约发卡装饰。`);
								break;
							case "slutty business attire":
								r.push(`部分编成华丽的冠形辫环绕${his}的头，其余部分用几个俗艳的金色发夹装饰。`);
								break;
							case "battledress":
							case "a military uniform":
							case "a schutzstaffel uniform":
							case "a slutty schutzstaffel uniform":
							case "a red army uniform":
							case "battlearmor":
							case "a mounty outfit":
							case "a confederate army uniform":
								r.push(`部分编成华贵的王冠辫，环绕 ${his} 的头部，其余部分用几个结实发夹装饰。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下。`);
								break;
							case "a schoolgirl outfit":
							case "lederhosen":
							case "a dirndl":
							case "a biyelgee costume":
							case "striped panties":
								r.push(`部分编成华丽醒目的王冠式辫子，环绕${his}的头部，其余部分则用柔彩色的缎带装饰。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`头上戴着传统的白色护士头饰，上面有红十字。`);
								break;
							case "Western clothing":
								r.push(`被编成一条华丽的大皇冠辫，${his} 牛仔帽就戴在其上。`);
								break;
							case "a Santa dress":
								r.push(`被编成一条华丽的大皇冠辫，${his} 节庆帽就戴在其上。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "attractive lingerie":
							case "attractive lingerie for a pregnant woman":
								r.push(`编成一条环绕 ${his} 头部的华丽皇冠式辫子，一只耳朵后面还别着一朵漂亮的花：`);
								r.push(App.Desc.flower(slave));
								break;
							case "a scalemail bikini":
								r.push(`部分编成一条气派的冠形辫，环绕${his}的头，其余部分如鬃毛般向后披散。`);
								break;
							case "kitty lingerie":
								r.push(`顶部戴着猫耳发箍，并编成气派的皇冠辫环绕${his}头部。`);
								break;
							default:
								r.push(`部分编成一条华贵的冠冕辫，环绕${his}头顶，其余部分如瀑布般垂落，几乎及地。`);
						}
					} else if (slave.hLength > 30) {
						switch (slave.clothes) {
							case "body oil":
								r.push(`梳着八十年代经典的大波浪烫发。`);
								break;
							case "a slutty qipao":
								r.push(`部分编成优雅的冠形辫环绕${his}的头，其余部分零星点缀着小银护身符。`);
								break;
							case "a huipil":
								r.push(`部分编成优雅的冠冕辫，环绕${his}的头部，其余部分垂落到${his}肩上，让${him}显得非常天真。`);
								break;
							case "restrictive latex":
								r.push(`在${his}后脑勺留出一道空隙，以便编成环绕${his}头顶的冠冕辫。`);
								break;
							case "harem gauze":
								r.push(`部分被编成优雅的皇冠辫环绕${his}的头部，其余部分则装饰着小金铃。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`部分被编成优雅的皇冠辫环绕${his}的头部，其余部分则时髦地垂落在${his}裸露的背上。`);
								break;
							case "a courtesan dress":
								r.push(`部分编成一条优雅的冠冕辫，环绕${his}头顶，其余部分优雅地垂落在${his}背后。`);
								break;
							case "a bimbo outfit":
								r.push(`部分编成优雅的冠形辫环绕${his}的头，其余部分用几个心形发夹装饰。`);
								break;
							case "a kimono":
							case "a long qipao":
								r.push(`部分编成优雅的王冠辫，环绕 ${his} 的头部，其余部分用一套象牙发簪装饰。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
							case "a penitent nuns habit":
							case "a fallen nuns habit":
							case "a chattel habit":
								r.push(`部分编成优雅的王冠辫，环绕 ${his} 的头部，其余部分在 ${his} 端庄的头巾下看不见。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`部分被编成优雅的皇冠辫环绕${his}的头部，其余部分则在${his}的兜帽下看不见。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`部分编成优雅的王冠辫，环绕 ${his} 的头部，其余部分用几个结实发夹装饰。`);
								break;
							case "a hanbok":
								r.push(`部分编成一条优雅的冠冕辫，环绕${his}头顶，其余部分在风中自由地沙沙飘动。`);
								break;
							case "a one-piece swimsuit":
								r.push(`部分编成优雅的王冠辫，环绕 ${his} 的头部，其余部分用几个简约发卡装饰。`);
								break;
							case "a gothic lolita dress":
								r.push(`部分被编成优雅的皇冠辫环绕${his}的头部，其余部分则装饰着可爱的小骷髅。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`部分编成优雅的王冠辫，环绕 ${his} 的头部，其余部分用几个可爱发夹装饰。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`部分编成优雅的王冠辫，环绕 ${his} 的头部，其余部分用几个运动风发夹装饰。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`部分编成优雅的王冠辫，环绕 ${his} 的头部，其余部分用几个黑色发夹装饰。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`部分编成优雅的王冠辫，环绕 ${his} 的头部，其余部分用几个黑色发卡装饰。`);
								break;
							case "a skimpy loincloth":
								r.push(`部分编成优雅的王冠辫，环绕 ${his} 的头部，其余部分用几个骨制发簪装饰。`);
								break;
							case "a slutty maid outfit":
							case "a nice maid outfit":
								r.push(`部分编成优雅的冠冕辫，环绕${his}的头部，其余部分在后面用一个小黑蝴蝶结装饰。`);
								break;
							case "conservative clothing":
							case "nice business attire":
								r.push(`部分编成优雅的王冠辫，环绕 ${his} 的头部，其余部分用几个简约发卡装饰。`);
								break;
							case "slutty business attire":
								r.push(`部分编成优雅的冠形辫环绕${his}的头，其余部分用几个俗艳的金色发夹装饰。`);
								break;
							case "battledress":
							case "a military uniform":
							case "a schutzstaffel uniform":
							case "a slutty schutzstaffel uniform":
							case "a red army uniform":
							case "battlearmor":
							case "a mounty outfit":
							case "a confederate army uniform":
								r.push(`部分编成优雅的王冠辫，环绕 ${his} 的头部，其余部分用几个结实发夹装饰。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下。`);
								break;
							case "a schoolgirl outfit":
							case "lederhosen":
							case "a dirndl":
							case "a biyelgee costume":
							case "striped panties":
								r.push(`部分编成优雅的王冠辫，环绕 ${his} 的头部，其余部分用柔和色调的发绳装饰。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`部分编成优雅的王冠辫，环绕 ${his} 的头部，上面戴着传统白色护士头带，配有红十字。`);
								break;
							case "Western clothing":
								r.push(`部分编成优雅的王冠式辫子，环绕${his}的头部，其余部分从牛仔帽下流泻而出。`);
								break;
							case "a Santa dress":
								r.push(`部分编成优雅的王冠式辫子，环绕${his}的头部，其余部分从节日帽下流泻而出。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "attractive lingerie":
							case "attractive lingerie for a pregnant woman":
								r.push(`一部分编成优雅的冠辫环绕${his}的头部，一朵花别在${his}的一只耳朵后面：`);
								r.push(App.Desc.flower(slave));
								break;
							case "a scalemail bikini":
								r.push(`戴着一顶金色发箍。`);
								break;
							case "kitty lingerie":
								r.push(`顶部戴着猫耳发箍，并编成优雅的皇冠辫环绕${his}头部。`);
								break;
							default:
								r.push(`部分被编成优雅的皇冠辫环绕${his}的头部，其余部分则向后梳过${his}的肩膀。`);
						}
					} else if (slave.hLength > 10) {
						switch (slave.clothes) {
							case "body oil":
								r.push(`被编成迷人的皇冠辫，刚好环绕${his}的头部。`);
								break;
							case "a slutty qipao":
								r.push(`被编成迷人的皇冠辫，仅仅环绕${his}头部一圈，还点缀着一枚小玉符。`);
								break;
							case "a huipil":
								r.push(`编成迷人的皇冠辫，刚好环绕${his}的头部，让${him}显得天真无邪。`);
								break;
							case "a latex catsuit":
							case "restrictive latex":
								r.push(`被编成迷人的皇冠辫，仅仅环绕${his}头部一圈，在${his}乳胶头罩下几乎难以分辨。`);
								break;
							case "harem gauze":
								r.push(`编成了一圈迷人的冠辫，刚好环绕${his}的头部，并装饰着小金铃。`);
								break;
							case "a halter top dress":
							case "a ball gown":
							case "an evening dress":
								r.push(`被编成迷人的皇冠辫，仅仅环绕${his}头部一圈，上面戴着一顶小巧精致的王冠。`);
								break;
							case "a courtesan dress":
								r.push(`被编成迷人的皇冠辫，刚好环绕 ${his} 的头部，并用丝带装饰。`);
								break;
							case "a bimbo outfit":
								r.push(`编成一条迷人的冠冕辫，刚好环绕${his}头顶，还装饰着几个心形发夹。`);
								break;
							case "a kimono":
							case "a long qipao":
								r.push(`编成迷人的冠辫，恰好环绕${his}的头部，并点缀着一套象牙色发簪。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
							case "a penitent nuns habit":
							case "a fallen nuns habit":
							case "a chattel habit":
								r.push(`编成一条迷人的冠冕辫，刚好环绕${his}头顶，从${his}朴素的头巾下几乎看不出来。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`被编成迷人的皇冠辫，仅仅环绕${his}头部一圈，从${his}头罩下几乎看不见。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`编成迷人的冠辫，恰好环绕${his}的头部，并点缀着几个结实的发簪。`);
								break;
							case "a hanbok":
								r.push(`编成了一圈迷人的冠辫，刚好环绕${his}的头部，上面饰有一件传统饰物。`);
								break;
							case "a one-piece swimsuit":
								r.push(`编成迷人的冠辫，恰好环绕${his}的头部，并点缀着几个朴素的发夹。`);
								break;
							case "a gothic lolita dress":
								r.push(`编成一条迷人的冠冕辫，刚好环绕${his}头顶，还装饰着几个可爱的小骷髅。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`编成迷人的冠辫，恰好环绕${his}的头部，并点缀着几个可爱的发夹。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`编成迷人的冠辫，恰好环绕${his}的头部，并点缀着几个运动风发夹。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`编成迷人的冠辫，恰好环绕${his}的头部，并点缀着几个黑色发簪。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`编成迷人的冠辫，恰好环绕${his}的头部，并点缀着几个黑色发夹。`);
								break;
							case "a skimpy loincloth":
								r.push(`编成迷人的冠辫，恰好环绕${his}的头部，并点缀着几个骨制发簪。`);
								break;
							case "a slutty maid outfit":
							case "a nice maid outfit":
								r.push(`被编成迷人的皇冠辫，刚好环绕${his}的头部，后面还装饰着一个小黑蝴蝶结。`);
								break;
							case "conservative clothing":
							case "nice business attire":
								r.push(`被编成迷人的皇冠辫，刚好环绕 ${his} 的头部，并用简单的发夹装饰。`);
								break;
							case "slutty business attire":
								r.push(`编成了一圈迷人的冠辫，刚好环绕${his}的头部，并装饰着俗艳的金色发夹。`);
								break;
							case "battledress":
							case "a military uniform":
							case "a schutzstaffel uniform":
							case "a slutty schutzstaffel uniform":
							case "a red army uniform":
							case "battlearmor":
							case "a mounty outfit":
							case "a confederate army uniform":
								r.push(`被编成迷人的皇冠辫，刚好环绕 ${his} 的头部，并用结实的发夹装饰。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下。`);
								break;
							case "a schoolgirl outfit":
							case "lederhosen":
							case "a dirndl":
							case "a biyelgee costume":
							case "striped panties":
								r.push(`被编成迷人的皇冠辫，仅仅环绕${his}头部一圈，并装饰着柔彩色的褶边丝带。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`被编成迷人的冠形辫，刚好环绕${his}的头，顶部戴着带红十字的传统白色护士发带。`);
								break;
							case "Western clothing":
								r.push(`编成了一圈迷人的冠辫，刚好环绕${his}的头部，上面戴着一顶牛仔帽。`);
								break;
							case "a Santa dress":
								r.push(`编成了一圈迷人的冠辫，刚好环绕${his}的头部，上面戴着一顶节日帽。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "attractive lingerie":
							case "attractive lingerie for a pregnant woman":
								r.push(`被编成迷人的皇冠辫，仅仅环绕${his}头部一圈，还别着一朵花在耳后：`);
								r.push(App.Desc.flower(slave));
								break;
							case "a scalemail bikini":
								r.push(`编成了一圈迷人的冠辫，刚好环绕${his}的头部，上面戴着一条金色发带。`);
								break;
							case "kitty lingerie":
								r.push(`被编成迷人的皇冠辫，仅仅环绕${his}头部一圈，头顶戴着猫耳发箍。`);
								break;
							default:
								r.push(`被编成迷人的皇冠辫，刚好环绕${his}的头部。`);
						}
					} else {
						switch (slave.clothes) {
							case "body oil":
								r.push(`留着经典的80年代烫发。`);
								break;
							case "restrictive latex":
								r.push(`能塞进 ${his} 的乳胶头罩下。`);
								break;
							case "harem gauze":
								r.push(`被一个薄薄的发网罩着。`);
								break;
							case "a halter top dress":
							case "a ball gown":
							case "an evening dress":
								r.push(`被用发胶定型成时髦的波浪造型。`);
								break;
							case "a courtesan dress":
								r.push(`is meticulously brushed.`);
								break;
							case "a bimbo outfit":
								r.push(`装饰着几个心形发夹。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
							case "a penitent nuns habit":
							case "a fallen nuns habit":
							case "a chattel habit":
								r.push(`在${his}朴素的头巾下看不见。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`在${his}兜帽下看不见。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`点缀着几枚结实的发簪。`);
								break;
							case "a hanbok":
								r.push(`在风中自由地沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`点缀着几只简易发夹。`);
								break;
							case "a gothic lolita dress":
								r.push(`装饰着一条深色发带。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`点缀着几枚可爱的发簪。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`点缀着几枚运动风发簪。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`点缀着几枚黑色发簪。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`点缀着几只黑色发夹。`);
								break;
							case "a skimpy loincloth":
								r.push(`点缀着几枚骨制发簪。`);
								break;
							case "conservative clothing":
							case "nice business attire":
								r.push(`侧分。`);
								break;
							case "slutty business attire":
								r.push(`中分。`);
								break;
							case "battledress":
							case "a military uniform":
							case "a schutzstaffel uniform":
							case "a slutty schutzstaffel uniform":
							case "a red army uniform":
							case "battlearmor":
							case "a mounty outfit":
							case "a confederate army uniform":
								r.push(`留着利落的实用短发。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`被传统的白色护士头带遮住，上面有红十字。`);
								break;
							case "Western clothing":
								r.push(`被牛仔帽遮住了。`);
								break;
							case "a Santa dress":
								r.push(`被一顶节日帽子遮住了。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "attractive lingerie":
							case "attractive lingerie for a pregnant woman":
							case "a long qipao":
							case "a dirndl":
							case "lederhosen":
							case "a biyelgee costume":
							case "striped panties":
								r.push(`很短，${he}的一只耳后别着一朵花：`);
								r.push(App.Desc.flower(slave));
								break;
							case "a scalemail bikini":
								r.push(`头发很短，头上戴着金色发带。`);
								break;
							case "kitty lingerie":
								r.push(`梳理得整整齐齐，头上戴着猫耳发箍。`);
								break;
							default:
								r.push(`is neatly brushed.`);
						}
					}
					break;
				case "ponytail":
					if (slave.hLength > 100) {
						switch (slave.clothes) {
							case "conservative clothing":
								r.push(`用一根简单的发绳扎成长马尾。`);
								break;
							case "chains":
								r.push(`向后束成马尾，由钢环固定。`);
								break;
							case "a latex catsuit":
								r.push(`穿过厚乳胶套，扎成高耸的马尾，像一条长长的散鞭。`);
								break;
							case "Western clothing":
								r.push(`又扎成了一个大马尾，从 ${his} 牛仔帽后方伸出。`);
								break;
							case "a Santa dress":
								r.push(`又扎成了一个大马尾，从 ${his} 节日帽后方伸出。`);
								break;
							case "body oil":
								r.push(`又扎回了一条又大又长的马尾辫，用一根俗艳的80年代粉彩色发圈束着。`);
								break;
							case "a slutty qipao":
								r.push(`向后扎成巨大的马尾，用刻有形象为玉环固定`);
								r.push(App.Desc.image(slave));
								break;
							case "spats and a tank top":
								r.push(`用发圈扎成一条长马尾，垂落下来`);
								if (hasAnyLegs(slave)) {
									r.push(his);
									if (hasBothLegs(slave)) {
										r.push(`双腿。`);
									} else {
										r.push(`leg.`);
									}
								} else {
									r.push(`past ${his} torso.`);
								}
								break;
							case "a huipil":
								r.push(`扎成一条巨大的马尾，在风中飘动。`);
								break;
							case "a kimono":
								r.push(`梳着一条巨大的马尾，用刻有……图案的象牙梳固定`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`又扎成了一条用皮革发带固定的巨大马尾。`);
								break;
							case "shibari ropes":
								r.push(`又扎成了一条用绳子束起的巨大马尾。`);
								break;
							case "restrictive latex":
								r.push(`从${his}乳胶头套后部的一个洞里伸出。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
							case "striped panties":
								r.push(`扎回一个巨大的马尾，用带塑料纽扣的发圈固定，上面有花哨的铭文`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`被扎成一个巨大的马尾，用钢制发圈固定，上方戴着一条金色发带。`);
								break;
							case "battledress":
								r.push(`又扎成了一条用伞绳固定的及地长马尾。`);
								break;
							case "harem gauze":
								r.push(`紧紧束成一条马尾，用几乎垂到地面的金线缠绕。`);
								break;
							case "a fallen nuns habit":
								r.push(`一束几乎垂到地面的马尾从${his}的罩袍中亵渎地探出。`);
								break;
							case "a chattel habit":
								r.push(`扎成长马尾，从${his}头巾下流泻而出。`);
								break;
							case "a penitent nuns habit":
								r.push(`扎成长马尾，但被${his}罩袍遮住了。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`梳成一条漂亮的长马尾，${he}移动时它随之甩动。`);
								break;
							case "slutty business attire":
								r.push(`被俗艳的金扣束成垂至地面的马尾。`);
								break;
							case "nice business attire":
								r.push(`束成马尾并盘成双股，好让${he}办事时不会碍事。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`用一条印着小红十字的白色布带束成长及地面的马尾。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`扎着一条长马尾，但被${his}端庄的衣着遮住了。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`扎成长马尾，但被${his}兜帽遮住了。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`扎着长马尾，用几枚结实的发夹将头发拢离${his}脸庞。`);
								break;
							case "a hanbok":
								r.push(`扎成长马尾，垂落在${his}背后，在风中自由飘动。`);
								break;
							case "a one-piece swimsuit":
								r.push(`扎着长马尾，用几枚简单的发夹将头发拢离${his}脸庞。`);
								break;
							case "a gothic lolita dress":
								r.push(`扎成长马尾，并用一条深色发带束起，不让头发挡住${his}的脸。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`扎成长长的马尾，被几个可爱的发夹别在${his}的脸旁。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`扎着长马尾，用几枚运动风发夹将头发拢离${his}脸庞。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`扎成长长的马尾，被几个黑色发夹别在${his}的脸旁。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`扎成长长的马尾，被几个黑色发卡别在${his}的脸旁。`);
								break;
							case "a skimpy loincloth":
								r.push(`扎成长长的马尾，被几个骨制发夹别在${his}的脸旁。`);
								break;
							case "kitty lingerie":
								r.push(`扎成长马尾，头戴猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`扎着一条长马尾，用爱心形发夹固定。`);
								break;
							default:
								r.push(`扎着一条几乎垂到地面的马尾辫。`);
						}
					} else if (slave.hLength > 30) {
						switch (slave.clothes) {
							case "conservative clothing":
								r.push(`用简单的发绳向后扎成马尾。`);
								break;
							case "chains":
								r.push(`向后扎成马尾，用钢环固定。`);
								break;
							case "a latex catsuit":
								r.push(`被穿进厚乳胶套中，扎成一条形似鞭子的尖顶马尾辫。`);
								break;
							case "Western clothing":
								r.push(`向后扎成长马尾，从${his}的牛仔帽后面伸出来。`);
								break;
							case "a Santa dress":
								r.push(`向后扎成长马尾，从${his}的节庆帽后面伸出来。`);
								break;
							case "body oil":
								r.push(`烫过，并在脑后扎成又大又长的马尾，用一根刺眼的80年代粉彩色发圈束着。`);
								break;
							case "a slutty qipao":
								r.push(`又扎成了一个大马尾，用刻有图案的玉环固定着`);
								r.push(App.Desc.image(slave));
								break;
							case "spats and a tank top":
								r.push(`用发圈向后扎成长马尾。`);
								break;
							case "a huipil":
								r.push(`扎成一条不大的马尾，在风中飘动。`);
								break;
							case "a kimono":
								r.push(`扎成一个大马尾，由雕有图案的象牙梳固定`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`又扎成了一条用皮革发带固定的大马尾。`);
								break;
							case "shibari ropes":
								r.push(`又扎成了一条用绳子束起的大马尾。`);
								break;
							case "restrictive latex":
								r.push(`从${his}乳胶头套后面的洞里伸出来。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
							case "striped panties":
								r.push(`扎回一个大马尾，用带塑料纽扣的发圈固定，上面有花哨的铭文`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`又扎成了用钢铁固定的大马尾，上面戴着金色头带。`);
								break;
							case "battledress":
								r.push(`重新梳成用伞绳固定的长辫。`);
								break;
							case "harem gauze":
								r.push(`用金线缠束成长马尾。`);
								break;
							case "a fallen nuns habit":
								r.push(`一束松散的长马尾亵渎地从 ${his} 的白法衣里探出。`);
								break;
							case "a chattel habit":
								r.push(`扎成长马尾，从${his}头巾下流泻而出。`);
								break;
							case "a penitent nuns habit":
								r.push(`扎成长马尾，但被${his}罩袍遮住了。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`梳成了一条漂亮的马尾辫，${he}一动就随之甩动。`);
								break;
							case "slutty business attire":
								r.push(`用俗艳的金发扣束成长马尾。`);
								break;
							case "nice business attire":
								r.push(`被牢牢束成马尾，这样${he}处理事务时就不会碍事。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`用印有小红十字的白色布带束成一条长马尾。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`扎着一条长马尾，但被${his}端庄的衣着遮住了。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`扎成长马尾，但被${his}兜帽遮住了。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`扎着长马尾，用几枚结实的发夹将头发拢离${his}脸庞。`);
								break;
							case "a hanbok":
								r.push(`扎成长马尾，垂落在${his}背后，在风中自由飘动。`);
								break;
							case "a one-piece swimsuit":
								r.push(`扎着长马尾，用几枚简单的发夹将头发拢离${his}脸庞。`);
								break;
							case "a gothic lolita dress":
								r.push(`扎成长马尾，并用一条深色发带束起，不让头发挡住${his}的脸。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`扎成长长的马尾，被几个可爱的发夹别在${his}的脸旁。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`扎着长马尾，用几枚运动风发夹将头发拢离${his}脸庞。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`扎成长长的马尾，被几个黑色发夹别在${his}的脸旁。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`扎成长长的马尾，被几个黑色发卡别在${his}的脸旁。`);
								break;
							case "a skimpy loincloth":
								r.push(`扎成长长的马尾，被几个骨制发夹别在${his}的脸旁。`);
								break;
							case "kitty lingerie":
								r.push(`扎成长马尾，头戴猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`扎着一条长马尾，用爱心形发夹固定。`);
								break;
							default:
								r.push(`扎着长马尾。`);
						}
					} else if (slave.hLength > 10) {
						switch (slave.clothes) {
							case "conservative clothing":
								r.push(`用简单的发绳向后扎成短马尾。`);
								break;
							case "chains":
								r.push(`又扎成了一条用钢环固定的短马尾。`);
								break;
							case "a latex catsuit":
								r.push(`用乳胶发圈束成短而利落的马尾。`);
								break;
							case "Western clothing":
								r.push(`又编成了一条短辫，从${his}的牛仔帽下露出来。`);
								break;
							case "a Santa dress":
								r.push(`又编成了一条短辫，从${his}的节日帽下露出来。`);
								break;
							case "body oil":
								r.push(`烫过，并在脑后扎成又大又长的马尾，用一根刺眼的80年代粉彩色发圈束着。`);
								break;
							case "a slutty qipao":
								r.push(`又扎成了短马尾，用刻有图案的玉环固定着`);
								r.push(App.Desc.image(slave));
								break;
							case "spats and a tank top":
								r.push(`用发圈向后扎成可爱的小马尾。`);
								break;
							case "a huipil":
								r.push(`扎成一条小马尾，在风中飘动。`);
								break;
							case "a kimono":
								r.push(`梳着一条短马尾，用刻有……图案的象牙梳固定`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`又扎成了一条用皮革发带固定的短马尾。`);
								break;
							case "shibari ropes":
								r.push(`重新梳成用绳子扎紧的短马尾。`);
								break;
							case "restrictive latex":
								r.push(`从${his}乳胶头套后面的洞里伸出来。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
							case "striped panties":
								r.push(`又扎起了短马尾，用带有塑料扣的发圈固定，上面写着俗艳的字样`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`被扎成一个短马尾，用钢制发圈固定，上方戴着一条金色发带。`);
								break;
							case "battledress":
								r.push(`编成一条用伞绳固定的短辫。`);
								break;
							case "harem gauze":
								r.push(`用金线缠束成短马尾。`);
								break;
							case "a fallen nuns habit":
								r.push(`从 ${his} 的祭司长袍中亵渎地伸出来，扎着短小、轻浮的马尾辫。`);
								break;
							case "a chattel habit":
								r.push(`扎着短马尾，被${his}头巾遮住了。`);
								break;
							case "a penitent nuns habit":
								r.push(`扎着短马尾，藏在${his}的罩袍下。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`梳成一条短马尾，低低地扎在${his}的后颈处。`);
								break;
							case "slutty business attire":
								r.push(`用俗艳的金发扣束成短马尾。`);
								break;
							case "nice business attire":
								r.push(`被束成短马尾，这样${he}处理事务时就不会碍事。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`被一条印着小红十字的白布带束成短短的马尾。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`扎着马尾，但被${his}端庄的衣物遮住了。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`扎着马尾，但被${his}兜帽遮住了。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`扎成马尾，用几根结实的发簪让头发不挡住${his}的脸。`);
								break;
							case "a hanbok":
								r.push(`扎成马尾，垂落在${his}背后，随风自由飘动。`);
								break;
							case "a one-piece swimsuit":
								r.push(`扎着马尾，并用两根简朴的发夹束起，不让头发挡住${his}的脸。`);
								break;
							case "a gothic lolita dress":
								r.push(`扎成马尾，用一条深色发带让头发不挡住${his}的脸。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`扎着马尾，并用两根可爱的发簪束起，不让头发挡住${his}的脸。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`扎着马尾，并用两根运动风发簪束起，不让头发挡住${his}的脸。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`扎着马尾，并用两根黑色发簪束起，不让头发挡住${his}的脸。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`扎着马尾，并用两根黑色发夹束起，不让头发挡住${his}的脸。`);
								break;
							case "a skimpy loincloth":
								r.push(`扎着马尾，并用两根骨制发簪束起，不让头发挡住${his}的脸。`);
								break;
							case "kitty lingerie":
								r.push(`扎着短马尾，头戴猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`扎着一条短马尾，用爱心形发夹固定。`);
								break;
							default:
								r.push(`扎着短马尾。`);
						}
					} else {
						switch (slave.clothes) {
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`被${his}的朴素衣着遮掩。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`被 ${his} 的兜帽遮住。`);
								break;
							case "a scalemail bikini":
							case "striped panties":
								r.push(`向后梳起，头上戴着金色发带。`);
								break;
							case "kitty lingerie":
								r.push(`向后梳拢，戴着猫耳发箍。`);
								break;
							default:
								r.push(`太短，无法扎成像样的马尾，所以只是向后梳。`);
						}
					}
					break;
				case "braided":
					if (slave.hLength > 100) {
						switch (slave.clothes) {
							case "conservative clothing":
								r.push(`用两根简单的发绳向后束成辫子。`);
								break;
							case "chains":
								r.push(`重新梳成用钢环固定的辫子。`);
								break;
							case "Western clothing":
								r.push(`梳着从${his}牛仔帽下伸出的粗大辫子。`);
								break;
							case "a Santa dress":
								r.push(`梳着从${his}节日帽下伸出的粗大辫子。`);
								break;
							case "body oil":
								r.push(`烫过，向后扎成蓬松的大辫子，用难看的80年代粉彩色发圈束起。`);
								break;
							case "a slutty qipao":
								r.push(`又梳成了巨大的辫子，由刻有图案的玉环固定`);
								r.push(App.Desc.image(slave));
								break;
							case "a huipil":
								r.push(`编成巨大的辫子，垂在 ${his} 肩上。`);
								break;
							case "a kimono":
								r.push(`梳着巨大的辫子，用雕有……图案的象牙梳固定着。`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`重新梳成用皮革发绳固定的粗大辫子。`);
								break;
							case "shibari ropes":
								r.push(`重新梳成用绳子扎起的粗大辫子。`);
								break;
							case "restrictive latex":
								r.push(`从${his}乳胶头套的两个孔洞中伸出。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
							case "striped panties":
								r.push(`又梳回了用带塑料纽扣的发绳扎起的粗大辫子，上面带着俗艳刺眼的铭文`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`又编成了粗大的辫子，用钢制发饰固定，头上戴着金发箍。`);
								break;
							case "battledress":
								r.push(`重新梳成用伞绳固定的及地长辫。`);
								break;
							case "harem gauze":
								r.push(`紧紧束成两条辫子，用几乎垂到地面的金线缠绕。`);
								break;
							case "a fallen nuns habit":
								r.push(`以几乎垂到地面的辫子，亵渎地从${his}的白法衣中伸出。`);
								break;
							case "a chattel habit":
								r.push(`梳成两条辫子，从${his}兜帽下垂落。`);
								break;
							case "a penitent nuns habit":
								r.push(`留着长辫，但被${his}白袍遮住了。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`梳成美丽的长辫，其中一条绕到前面，垂在${his}胸前。`);
								break;
							case "slutty business attire":
								r.push(`被俗艳的金色发扣束成长及地面的辫子。`);
								break;
							case "nice business attire":
								r.push(`编成牢固的辫子并盘成双股，好让${he}办事时不会碍事。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`用印有小红十字的白色布带束成及地的辫子。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`梳着长辫子，但被${his}端庄的衣物遮住了。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`留着长辫，但被${his}兜帽遮住了。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`留着长辫子，用一对结实的发夹别住，不让头发遮住${his}的脸。`);
								break;
							case "a hanbok":
								r.push(`梳成长辫，垂落在${his}背后，随风自由飘动。`);
								break;
							case "a one-piece swimsuit":
								r.push(`留着长辫子，用几个简单发夹把头发别住，不挡住${his}的脸。`);
								break;
							case "a gothic lolita dress":
								r.push(`留着长辫子，用深色发箍把头发拢住，不让它遮住${his}的脸。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`留着长辫子，用几个可爱发卡把头发别住，不挡住${his}的脸。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`留着长辫子，用几个运动风发卡把头发别住，不挡住${his}的脸。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`留着长辫子，用几个黑色发卡把头发别住，不挡住${his}的脸。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`留着长辫子，用几个黑色小发夹把头发别住，不挡住${his}的脸。`);
								break;
							case "a skimpy loincloth":
								r.push(`留着长辫子，用几个骨制发簪把头发别住，不挡住${his}的脸。`);
								break;
							case "kitty lingerie":
								r.push(`梳成几乎垂到地面的辫子，头顶戴着猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`用印着小爱心的粉色布带束成拖地的长辫。`);
								break;
							default:
								r.push(`编成几乎垂到地面的辫子。`);
						}
					} else if (slave.hLength > 30) {
						switch (slave.clothes) {
							case "conservative clothing":
								r.push(`用简单的发绳向后束成辫子。`);
								break;
							case "chains":
								r.push(`重新梳成用钢环固定的辫子。`);
								break;
							case "Western clothing":
								r.push(`梳着从${his}牛仔帽下伸出的长辫子。`);
								break;
							case "a Santa dress":
								r.push(`梳着从${his}节日帽下伸出的长辫子。`);
								break;
							case "body oil":
								r.push(`烫过，向后扎成长长的大辫子，用难看的80年代粉彩色发圈束起。`);
								break;
							case "a slutty qipao":
								r.push(`又梳成了大辫子，由刻有图案的玉环固定`);
								r.push(App.Desc.image(slave));
								break;
							case "a huipil":
								r.push(`扭成辫子，垂在${his}肩上。`);
								break;
							case "a kimono":
								r.push(`梳着长辫子，用雕有……图案的象牙梳固定着。`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`重新梳成用皮革发绳固定的长辫。`);
								break;
							case "shibari ropes":
								r.push(`梳成用绳子束起的长辫子。`);
								break;
							case "restrictive latex":
								r.push(`编成了辫子，从${his}乳胶头套的孔洞中伸出。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
							case "striped panties":
								r.push(`又梳成长辫，用带塑料纽扣的发圈固定，上面印着俗气的字样`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`又编成了长辫子，用钢制发饰固定，头上戴着金发箍。`);
								break;
							case "battledress":
								r.push(`重新梳成用伞绳固定的长辫。`);
								break;
							case "harem gauze":
								r.push(`编成长辫，并用金线缠绕。`);
								break;
							case "a fallen nuns habit":
								r.push(`以长辫子的形式亵渎地从${his}白法衣中伸出。`);
								break;
							case "a chattel habit":
								r.push(`留着长辫，从${his}头巾下流泻而出。`);
								break;
							case "a penitent nuns habit":
								r.push(`留着长辫，但被${his}白袍遮住了。`);
								break;
							case "a halter top dress":
							case "a ball gown":
							case "an evening dress":
								r.push(`编成美丽的发辫，其中一条绕到${his}的乳房之间。`);
								break;
							case "slutty business attire":
								r.push(`编成长辫，并用俗丽的金色发扣固定。`);
								break;
							case "nice business attire":
								r.push(`被编成长长的辫子并固定妥当，让${he}处理事务时不会碍手碍脚。`);
								break;
							case "a slutty nurse outfit":
								r.push(`编成长辫，用印有小红十字的白布带固定。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`编着辫子，但被${his}端庄的衣着遮住了。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`梳着辫子，但被${his}兜帽遮住了。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`梳成辫子，用几根结实的发簪将头发拢在${his}脸外。`);
								break;
							case "a hanbok":
								r.push(`梳着辫子，垂落在${his}背后，在风中自由地沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`编成辫子，用几枚朴素的一字发夹让头发不挡住${his}的脸。`);
								break;
							case "a gothic lolita dress":
								r.push(`梳成辫子，用一条深色发带将头发拢在${his}脸外。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`编成辫子，用几枚可爱的发簪让头发不挡住${his}的脸。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`编成辫子，用几枚运动风的发簪让头发不挡住${his}的脸。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`编成辫子，用几枚黑色发簪让头发不挡住${his}的脸。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`编成辫子，用几枚黑色一字发夹让头发不挡住${his}的脸。`);
								break;
							case "a skimpy loincloth":
								r.push(`编成辫子，用几枚骨质发簪让头发不挡住${his}的脸。`);
								break;
							case "kitty lingerie":
								r.push(`留着长辫，头上戴着猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`编成长辫，用印有小爱心的粉色布带扎起。`);
								break;
							default:
								r.push(`is in long braids.`);
						}
					} else if (slave.hLength > 10) {
						switch (slave.clothes) {
							case "conservative clothing":
								r.push(`用两根简单的发绳向后扎成短辫。`);
								break;
							case "chains":
								r.push(`梳成用钢环固定的短辫子。`);
								break;
							case "Western clothing":
								r.push(`重新梳成短短的辫子，从${his}牛仔帽下伸出。`);
								break;
							case "a Santa dress":
								r.push(`重新梳成短短的辫子，从${his}节日帽下伸出。`);
								break;
							case "body oil":
								r.push(`烫过，向后梳成短辫，用难看的80年代柔粉色发圈扎起。`);
								break;
							case "a slutty qipao":
								r.push(`又梳成了短辫，由刻有图案的玉环固定`);
								r.push(App.Desc.image(slave));
								break;
							case "a huipil":
								r.push(`编成短辫，垂在 ${his} 肩上。`);
								break;
							case "a kimono":
								r.push(`梳着短辫，用雕有……图案的象牙梳固定`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`梳成用皮革发带固定的短辫子。`);
								break;
							case "shibari ropes":
								r.push(`重新梳成用绳子固定的短辫。`);
								break;
							case "restrictive latex":
								r.push(`编成了辫子，从${his}乳胶头套的孔洞中伸出。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
							case "striped panties":
								r.push(`又梳成短辫，用带塑料纽扣的发圈固定，上面印着俗气的字样`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`又编成了短辫子，用钢制发饰固定，头上戴着金发箍。`);
								break;
							case "battledress":
								r.push(`梳着用伞绳固定的短辫。`);
								break;
							case "harem gauze":
								r.push(`束成短辫，缠着金线。`);
								break;
							case "a fallen nuns habit":
								r.push(`亵渎地从 ${his} 的短袍中伸出，穿着下流的尾巴。`);
								break;
							case "a chattel habit":
								r.push(`梳着短辫，藏在${his}头巾兜帽下。`);
								break;
							case "a penitent nuns habit":
								r.push(`编成短辫，藏在${his}的罩袍下。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`梳成短辫，低低地扎在${his}颈后。`);
								break;
							case "slutty business attire":
								r.push(`用俗艳的金扣束成短辫。`);
								break;
							case "nice business attire":
								r.push(`被编成短辫，好让${he}办事时头发不会碍事。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`用印着小红十字的白色布带束成短辫。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`梳着短辫，但被${his}的朴素衣着遮住了。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`留着短辫，但被${his}头罩遮住了。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`留着短辫子，用一对结实的发夹别住，不让头发遮住${his}的脸。`);
								break;
							case "a hanbok":
								r.push(`留着短辫，垂落在${his}背上，在风中自由地沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`梳着短辫子，用几个简单的发夹把头发固定在${his}脸旁。`);
								break;
							case "a gothic lolita dress":
								r.push(`留着短辫子，用深色发箍把头发拢住，不让它遮住${his}的脸。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`梳着短辫子，用几个可爱的发夹把头发固定在${his}脸旁。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`梳着短辫子，用几个运动风发夹把头发固定在${his}脸旁。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`梳着短辫子，用几个黑色发针把头发固定在${his}脸旁。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`梳着短辫子，用几个黑色发夹把头发固定在${his}脸旁。`);
								break;
							case "a skimpy loincloth":
								r.push(`梳着短辫子，用几个骨质发针把头发固定在${his}脸旁。`);
								break;
							case "kitty lingerie":
								r.push(`留着短辫，头上戴着猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`用印有小爱心的粉色布带束成长辫。`);
								break;
							default:
								r.push(`is in short braids.`);
						}
					} else {
						switch (slave.clothes) {
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`被${his}的朴素衣着遮掩。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`被 ${his} 的兜帽遮住。`);
								break;
							case "a scalemail bikini":
							case "striped panties":
								r.push(`向后梳起，头上戴着金色发带。`);
								break;
							case "kitty lingerie":
								r.push(`向后梳拢，戴着猫耳发箍。`);
								break;
							default:
								r.push(`太短，无法编成像样的辫子，所以只是向后梳。`);
						}
					}
					break;
				case "dreadlocks":
					if (slave.hLength > 100) {
						switch (slave.clothes) {
							case "conservative clothing":
								r.push(`留着脏辫，几乎垂到地面。`);
								break;
							case "chains":
								r.push(`梳着长脏辫，发梢用钢环连到${his}锁链上。`);
								break;
							case "Western clothing":
								r.push(`梳着长脏辫，从${his}牛仔帽下钻出来。`);
								break;
							case "a Santa dress":
								r.push(`梳着长脏辫，从${his}节日帽下钻出来。`);
								break;
							case "body oil":
								r.push(`留着脏辫，有些用彩绳发带扎着。`);
								break;
							case "a slutty qipao":
								r.push(`梳着长脏辫，有些带着刻有……图案的玉饰。`);
								r.push(App.Desc.image(slave));
								break;
							case "a huipil":
								r.push(`梳着长脏辫，戴着几件对${him}很重要的小饰品。`);
								break;
							case "a kimono":
								r.push(`梳着长脏辫，有些套着雕有……图案的象牙环。`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`留着长脏辫，有些用简单的皮绳扎着。`);
								break;
							case "shibari ropes":
								r.push(`留着长脏辫，有些只用细绳扎着。`);
								break;
							case "restrictive latex":
								r.push(`梳着脏辫，从${his}乳胶兜帽的洞里探出来。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
							case "striped panties":
								r.push(`梳着脏辫，有些用带塑料纽扣的发绳束着，上面印着俗艳的铭文`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`梳着脏辫，用皮革束起，头上戴着一条金发带。`);
								break;
							case "battledress":
								r.push(`留着及地的脏辫，有些用伞绳固定。`);
								break;
							case "harem gauze":
								r.push(`梳着几乎垂到地面的脏辫，发辫上缠着金线。`);
								break;
							case "a fallen nuns habit":
								r.push(`以几乎垂到地面的脏辫，亵渎地从${his}的白法衣中伸出。`);
								break;
							case "a chattel habit":
								r.push(`留着长长的脏辫，从${his}头巾下流泻而出。`);
								break;
							case "a penitent nuns habit":
								r.push(`留着长脏辫，几乎被${his}的法衣遮住。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`梳着脏辫，向四面八方散开，几乎垂到地面。`);
								break;
							case "slutty business attire":
								r.push(`留着长及地面的脏辫，有些用俗艳的金色发扣束着。`);
								break;
							case "nice business attire":
								r.push(`留着脏辫，并扎了起来，这样${he}办事时头发就不会碍事。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`梳着垂到地面的脏辫，有些用白布带扎着，上面印着小小的红色十字。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`留着长脏辫，几乎被${his}简朴的衣物遮住。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`留着长脏辫，被${his}的兜帽很好地遮住了。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`留着长脏辫，用一对结实的发夹别住，不让头发遮住${his}的脸。`);
								break;
							case "a hanbok":
								r.push(`梳着长脏辫，垂落在${his}背后，随风自由飘动。`);
								break;
							case "a one-piece swimsuit":
								r.push(`留着长脏辫，用几个简单发夹把头发别住，不挡住${his}的脸。`);
								break;
							case "a gothic lolita dress":
								r.push(`留着长脏辫，用深色发箍把头发拢住，不让它遮住${his}的脸。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`留着长脏辫，用几个可爱发卡把头发别住，不挡住${his}的脸。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`留着长脏辫，用几个运动风发卡把头发别住，不挡住${his}的脸。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`留着长脏辫，用几个黑色发卡把头发别住，不挡住${his}的脸。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`留着长脏辫，用几个黑色小发夹把头发别住，不挡住${his}的脸。`);
								break;
							case "a skimpy loincloth":
								r.push(`留着长脏辫，用几个骨制发簪把头发别住，不挡住${his}的脸。`);
								break;
							case "kitty lingerie":
								r.push(`留着几乎垂到地面的脏辫，头上戴着一个猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`留着长长的脏辫，用几枚心形发夹将头发拢离${his}脸庞。`);
								break;
							default:
								r.push(`留着几乎垂到地面的脏辫。`);
						}
					} else if (slave.hLength > 30) {
						switch (slave.clothes) {
							case "conservative clothing":
								r.push(`梳着脏辫，长度超过${his}的肩膀。`);
								break;
							case "chains":
								r.push(`梳着脏辫，发梢用钢环固定在${his}锁链上。`);
								break;
							case "Western clothing":
								r.push(`又梳回了脏辫，从${his}的牛仔帽下露出来。`);
								break;
							case "a Santa dress":
								r.push(`又梳回了脏辫，从${his}的节日帽下露出来。`);
								break;
							case "body oil":
								r.push(`留着脏辫，有些用彩绳发带扎着。`);
								break;
							case "a slutty qipao":
								r.push(`留着脏辫，有些辫子套着玉环，上面刻着`);
								r.push(App.Desc.image(slave));
								break;
							case "a huipil":
								r.push(`梳着脏辫，上面有几个对${him}很重要的小饰物。`);
								break;
							case "a kimono":
								r.push(`留着脏辫，有些辫子套着象牙环，上面刻着`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`留着脏辫，有些用简易皮绳扎起。`);
								break;
							case "shibari ropes":
								r.push(`留着脏辫，有些只用细绳扎起。`);
								break;
							case "restrictive latex":
								r.push(`梳着脏辫，从${his}乳胶兜帽的洞里伸出来。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
							case "striped panties":
								r.push(`梳着脏辫，有些用带塑料扣的发带扎着，上面印着花哨的字样`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`梳着脏辫，用皮革束起，头上戴着一条金发带。`);
								break;
							case "battledress":
								r.push(`梳着脏辫，有些用伞绳扎着。`);
								break;
							case "harem gauze":
								r.push(`留着脏辫，有些用金线扎起。`);
								break;
							case "a fallen nuns habit":
								r.push(`从 ${his} 的圣职衣中，以脏辫的形式亵渎地探出。`);
								break;
							case "a chattel habit":
								r.push(`留着脏辫，从${his}头巾下垂出来。`);
								break;
							case "a penitent nuns habit":
								r.push(`留着脏辫，但被${his}法衣遮住了。`);
								break;
							case "a halter top dress":
							case "a ball gown":
							case "an evening dress":
								r.push(`留着脏辫，向四周散开。`);
								break;
							case "slutty business attire":
								r.push(`留着脏辫，有些用俗艳的金色发扣束起。`);
								break;
							case "nice business attire":
								r.push(`留着脏辫，并束了起来，好让${he}做事时头发不会碍事。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`梳着脏辫，有些用印着小红十字的白布发绳束着。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`留着脏辫，但被${his}端庄的衣着遮住了。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`留着脏辫，但被${his}兜帽遮住了。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`梳着脏辫，用几根结实的发簪将头发拢在${his}脸外。`);
								break;
							case "a hanbok":
								r.push(`梳着脏辫，垂落在${his}背后，在风中自由地沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`留着脏辫，用一对简单的发夹别住，不让头发遮住${his}的脸。`);
								break;
							case "a gothic lolita dress":
								r.push(`梳着脏辫，用一条深色发带将头发拢在${his}脸外。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`梳着脏辫，用几枚可爱的发簪让头发不挡住${his}的脸。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`留着脏辫，用一对运动风发夹别住，不让头发遮住${his}的脸。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`梳着脏辫，用几枚黑色发簪让头发不挡住${his}的脸。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`梳着脏辫，用几枚黑色一字发夹让头发不挡住${his}的脸。`);
								break;
							case "a skimpy loincloth":
								r.push(`梳着脏辫，用几枚骨质发簪让头发不挡住${his}的脸。`);
								break;
							case "kitty lingerie":
								r.push(`留着脏辫，头上戴着猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`留着脏辫，用几个心形小发夹把头发别住，不挡住${his}的脸。`);
								break;
							default:
								r.push(`is in dreadlocks.`);
						}
					} else if (slave.hLength > 10) {
						switch (slave.clothes) {
							case "conservative clothing":
								r.push(`留着短脏辫，有些用简单的发绳扎着。`);
								break;
							case "chains":
								r.push(`留着短脏辫，有些套着钢环。`);
								break;
							case "Western clothing":
								r.push(`留着短脏辫，从${his}牛仔帽下露出来。`);
								break;
							case "a Santa dress":
								r.push(`留着短脏辫，从${his}节日帽下露出来。`);
								break;
							case "body oil":
								r.push(`留着短脏辫，有些用彩绳扎着。`);
								break;
							case "a slutty qipao":
								r.push(`留着短脏辫，有些束在刻有……图案的玉环中`);
								r.push(App.Desc.image(slave));
								break;
							case "a huipil":
								r.push(`留着短脏辫，戴着几件对${him}很重要的小饰品。`);
								break;
							case "a kimono":
								r.push(`留着短脏辫，有些用雕有……图案的象牙环束着`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`留着短脏辫，有些用简单的皮绳扎着。`);
								break;
							case "shibari ropes":
								r.push(`留着脏辫，有些只用细绳扎起。`);
								break;
							case "restrictive latex":
								r.push(`留着短脏辫，从${his}乳胶头套的洞里伸出来。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
							case "striped panties":
								r.push(`梳着短脏辫，有些用带塑料纽扣的发绳扎着，上面有俗气的字样`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`留着短脏辫，用皮革束起，头顶戴着金色发带。`);
								break;
							case "battledress":
								r.push(`留着短脏辫，有些用伞绳扎起。`);
								break;
							case "harem gauze":
								r.push(`留着短脏辫，有些用金线扎起。`);
								break;
							case "a fallen nuns habit":
								r.push(`以短脏辫的形式亵渎地从${his}白法衣中伸出。`);
								break;
							case "a chattel habit":
								r.push(`梳着短脏辫，藏在${his}头巾兜帽下。`);
								break;
							case "a penitent nuns habit":
								r.push(`留着短脏辫，藏在${his}的罩袍下。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`留着短短的脏辫，散落在${his}的头部周围。`);
								break;
							case "slutty business attire":
								r.push(`留着短脏辫，有些戴着俗艳的金扣。`);
								break;
							case "nice business attire":
								r.push(`留着短脏辫，头发扎了起来，这样${he}处理事务时就不会被头发碍事。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`留着短脏辫，其中一些用印有小红色十字的白色布条扎着。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`留着短脏辫，但被${his}的朴素衣着遮住了。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`留着短脏辫，但被${his}头罩遮住了。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`留着短脏辫，用一对结实的发夹别住，不让头发遮住${his}的脸。`);
								break;
							case "a hanbok":
								r.push(`留着短脏辫，垂落在${his}背上，在风中自由地沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`留着短脏辫，用几枚朴素的发夹把头发别到一旁，不挡住${his}的脸。`);
								break;
							case "a gothic lolita dress":
								r.push(`留着短脏辫，用深色发箍把头发拢住，不让它遮住${his}的脸。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`留着短脏辫，用几枚可爱的发夹把头发别到一旁，不挡住${his}的脸。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`留着短脏辫，用几枚运动风发夹把头发别到一旁，不挡住${his}的脸。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`留着短脏辫，用几枚黑色发夹把头发别到一旁，不挡住${his}的脸。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`梳着短脏辫，用几个黑色发夹把头发固定在${his}脸旁。`);
								break;
							case "a skimpy loincloth":
								r.push(`留着短脏辫，用几枚骨制发夹把头发别到一旁，不挡住${his}的脸。`);
								break;
							case "kitty lingerie":
								r.push(`留着短脏辫，头上戴着猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`留着短脏辫，用几枚心形发夹将头发拢离${his}脸庞。`);
								break;
							default:
								r.push(`留着短脏辫。`);
						}
					} else {
						switch (slave.clothes) {
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`被${his}的朴素衣着遮掩。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`被 ${his} 的兜帽遮住。`);
								break;
							case "a scalemail bikini":
							case "striped panties":
								r.push(`向后梳起，头上戴着金色发带。`);
								break;
							case "kitty lingerie":
								r.push(`向后梳拢，戴着猫耳发箍。`);
								break;
							default:
								r.push(`太短，无法编成像样的脏辫，所以只是向后梳。`);
						}
					}
					break;
				case "curled":
					if (slave.hLength > 100) {
						switch (slave.clothes) {
							case "conservative clothing":
								r.push(`卷成长长的飘逸发卷，几乎垂到地面。`);
								break;
							case "chains":
								r.push(`卷成飘逸的长卷发，用钢环束起。`);
								break;
							case "Western clothing":
								r.push(`卷成飘逸的长发，从${his}牛仔帽下露出。`);
								break;
							case "a Santa dress":
								r.push(`卷成飘逸的长发，从${his}节日帽下露出。`);
								break;
							case "body oil":
								r.push(`卷成长长的飘垂发绺，用恶俗的80年代粉彩色发圈扎起。`);
								break;
							case "a slutty qipao":
								r.push(`卷成长长的飘逸发卷，用刻有……图案的玉环固定`);
								r.push(App.Desc.image(slave));
								break;
							case "a huipil":
								r.push(`留着长卷发，发丝垂落在${his}肩头。`);
								break;
							case "a kimono":
								r.push(`卷成长长的飘逸发卷，用雕有……图案的象牙梳子固定`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`卷成飘逸的长卷发，用皮绳束起。`);
								break;
							case "shibari ropes":
								r.push(`留着长脏辫，有些只用细绳扎着。`);
								break;
							case "restrictive latex":
								r.push(`卷成长长的飘垂发绺，从${his}乳胶头罩的孔洞中探出。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
							case "striped panties":
								r.push(`卷成了长而飘逸的发绺，用带塑料纽扣的发绳扎住，上面带有俗艳的铭文`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`卷成长长的飘逸发卷，头上戴着金色发箍。`);
								break;
							case "battledress":
								r.push(`卷成及地的长发，用伞绳固定。`);
								break;
							case "harem gauze":
								r.push(`卷成长长的飘垂发绺，用几乎垂到地面的金线缠绕。`);
								break;
							case "a fallen nuns habit":
								r.push(`长长卷曲的发绺从 ${his} 的白袍中亵渎地探出，几乎垂到地面。`);
								break;
							case "a chattel habit":
								r.push(`卷成飘逸的长发，从${his}兜帽下流泻而出。`);
								break;
							case "a penitent nuns habit":
								r.push(`卷成了长长的飘逸卷发，${his}的罩衣几乎遮不住。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`卷成飘逸的长卷发，几乎垂到地面。`);
								break;
							case "slutty business attire":
								r.push(`卷成了长长的飘逸卷发，用俗艳的金色发扣固定。`);
								break;
							case "nice business attire":
								r.push(`卷成长长的飘逸卷发并束起，好让${he}办事时头发不会碍事。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`卷成长发绺，用绣有小红十字的白色布带扎住。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`卷成长长的飘逸发卷，几乎遮掩不住${his}朴素的衣着。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`卷成了长长的飘逸卷发，被${his}的兜帽好好地遮住了。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`卷成长长的飘逸发卷，用几根结实的发簪别住，不遮住${his}的脸。`);
								break;
							case "a hanbok":
								r.push(`卷成飘逸的长发绺，垂落在${his}背后，在风中自由地沙沙飘动。`);
								break;
							case "a one-piece swimsuit":
								r.push(`卷成长而飘逸的发绺，用几枚简朴的发卡别开，不遮住${his}的脸。`);
								break;
							case "a gothic lolita dress":
								r.push(`卷成长长的飘逸发卷，用深色发带束起，不遮住${his}的脸。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`卷成长而飘逸的发绺，用几枚可爱的发夹别开，不遮住${his}的脸。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`卷成长而飘逸的发绺，用几枚运动风发夹别开，不遮住${his}的脸。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`被卷成长长飘逸的发绺，并用两个黑色发夹别开，不遮住 ${his} 的脸。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`被卷成长长飘逸的发绺，并用两个黑色发夹别开，不遮住 ${his} 的脸。`);
								break;
							case "a skimpy loincloth":
								r.push(`卷成长而飘逸的发绺，用几枚骨制发夹别开，不遮住${his}的脸。`);
								break;
							case "kitty lingerie":
								r.push(`卷成长长的飘逸发卷，几乎垂到地面，头上戴着猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`卷成长长的飘逸卷发，用几个心形发夹别住，不让头发挡住${his}的脸。`);
								break;
							default:
								r.push(`卷成了长长的飘逸卷发，几乎垂到地面。`);
						}
					} else if (slave.hLength > 30) {
						switch (slave.clothes) {
							case "conservative clothing":
								r.push(`卷成长发，垂过${his}的肩膀。`);
								break;
							case "chains":
								r.push(`卷成长发，用钢环固定。`);
								break;
							case "Western clothing":
								r.push(`卷成长发卷，从${his}的牛仔帽下露出来。`);
								break;
							case "a Santa dress":
								r.push(`卷成长发卷，从${his}的节日帽下露出来。`);
								break;
							case "body oil":
								r.push(`卷成几缕长发，用一条刺眼的80年代粉彩色发圈扎起。`);
								break;
							case "a slutty qipao":
								r.push(`卷成长发，由刻有图案的玉环固定`);
								r.push(App.Desc.image(slave));
								break;
							case "a huipil":
								r.push(`留着卷发，发卷垂落在${his}肩上。`);
								break;
							case "a kimono":
								r.push(`卷成长发，由雕有图案的象牙梳固定`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`卷成长发，用皮革发带固定。`);
								break;
							case "shibari ropes":
								r.push(`卷成长发，用绳子束起。`);
								break;
							case "restrictive latex":
								r.push(`卷成几缕长发，从${his}乳胶头套的洞里伸出来。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
							case "striped panties":
								r.push(`卷成长发绺，用带有塑料纽扣的发圈扎住，上面印着花哨的铭文`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`卷成长长的飘逸发卷，头上戴着金色发箍。`);
								break;
							case "battledress":
								r.push(`卷成长发绺，用伞绳固定。`);
								break;
							case "harem gauze":
								r.push(`卷成长发，用金线固定。`);
								break;
							case "a fallen nuns habit":
								r.push(`亵渎地从${his}的法衣中伸出，垂着长长的卷发。`);
								break;
							case "a chattel habit":
								r.push(`卷成长发卷，从${his}的兜帽下流泻而出。`);
								break;
							case "a penitent nuns habit":
								r.push(`卷成长发卷，但被${his}的白袍遮住了。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`卷成长发，垂过${his}的肩膀。`);
								break;
							case "slutty business attire":
								r.push(`卷成长卷发，用俗艳的金发扣束起。`);
								break;
							case "nice business attire":
								r.push(`卷成长长的发卷，并被扎了起来，好让${he}处理事务时不会碍事。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`卷成长发绺，用印有小红十字的白色布带固定。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`卷成长发，但被${his}朴素的衣着遮住。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`卷成长发卷，但被${his}的兜帽遮住了。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`卷成长卷，并用两根结实的发簪束起，不让头发挡住${his}的脸。`);
								break;
							case "a hanbok":
								r.push(`卷成长发绺，垂落在${his}背上，随风自由飘拂。`);
								break;
							case "a one-piece swimsuit":
								r.push(`卷成长长的发卷，被几个简朴的发卡别在${his}的脸旁。`);
								break;
							case "a gothic lolita dress":
								r.push(`卷成长卷，并用一条深色发带束起，不让头发挡住${his}的脸。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`卷成长发卷，用几个可爱的发夹别住，不遮住${his}的脸。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`卷成长长的发卷，被几个运动风的发夹别在${his}的脸旁。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`卷成长发卷，用几根黑色发簪别住，不遮住${his}的脸。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`卷成长发卷，用几个黑色发夹别住，不遮住${his}的脸。`);
								break;
							case "a skimpy loincloth":
								r.push(`卷成长发卷，用几根骨簪别住，不遮住${his}的脸。`);
								break;
							case "kitty lingerie":
								r.push(`卷成长发卷，头上戴着猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`卷成长发绺，用几枚心形发卡别开，不遮住${his}的脸。`);
								break;
							default:
								r.push(`卷成长卷发。`);
						}
					} else if (slave.hLength > 10) {
						switch (slave.clothes) {
							case "conservative clothing":
								r.push(`卷成短卷发，用简朴的发绳束起。`);
								break;
							case "chains":
								r.push(`卷成短卷发，用钢环束起。`);
								break;
							case "Western clothing":
								r.push(`卷成短卷发，从${his}的牛仔帽下露出来。`);
								break;
							case "a Santa dress":
								r.push(`卷成短卷发，从${his}的节日帽下露出来。`);
								break;
							case "body oil":
								r.push(`卷成几缕短发，用一条刺眼的80年代粉彩色发圈扎起。`);
								break;
							case "a slutty qipao":
								r.push(`卷成短发，由刻有图案的玉环固定`);
								r.push(App.Desc.image(slave));
								break;
							case "a huipil":
								r.push(`留着短卷发，发丝垂落在${his}的肩膀上。`);
								break;
							case "a kimono":
								r.push(`卷成短发，由雕有图案的象牙梳固定`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`卷成短卷发，用皮绳束起。`);
								break;
							case "shibari ropes":
								r.push(`卷成用绳索扎起的短卷发。`);
								break;
							case "restrictive latex":
								r.push(`卷成短发，但被${his}乳胶头套遮住。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
							case "striped panties":
								r.push(`卷成短发绺，用带有塑料纽扣的发圈扎住，上面印着花哨的铭文`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`卷成短短的飘逸发卷，头上戴着金色发箍。`);
								break;
							case "battledress":
								r.push(`卷成短发绺，用伞绳固定。`);
								break;
							case "harem gauze":
								r.push(`卷成短卷发，用金线束起。`);
								break;
							case "a fallen nuns habit":
								r.push(`亵渎地从${his}的法衣中伸出，垂着短短的卷发。`);
								break;
							case "a chattel habit":
								r.push(`卷成了短短的发卷，藏在${his}的头罩下。`);
								break;
							case "a penitent nuns habit":
								r.push(`卷成短发，藏在${his}的罩袍里。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`卷成短卷发。`);
								break;
							case "slutty business attire":
								r.push(`卷成短卷发，用俗艳的金发扣束起。`);
								break;
							case "nice business attire":
								r.push(`卷成短短的发卷，并被扎了起来，好让${he}处理事务时不会碍事。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`卷成短发绺，用印有小红十字的白色布带固定。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`卷成短发，但被${his}朴素的衣着遮住。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`卷成短卷发，但被${his}的兜帽遮住了。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`卷成短卷，并用两根结实的发簪束起，不让头发挡住${his}的脸。`);
								break;
							case "a hanbok":
								r.push(`卷成短发绺，垂落在${his}背上，随风自由飘拂。`);
								break;
							case "a one-piece swimsuit":
								r.push(`卷成短短的发卷，被几个简朴的发卡别在${his}的脸旁。`);
								break;
							case "a gothic lolita dress":
								r.push(`卷成短卷，并用一条深色发带束起，不让头发挡住${his}的脸。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`卷成短短的发卷，被几个可爱的发夹别在${his}的脸旁。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`卷成短短的发卷，被几个运动风的发夹别在${his}的脸旁。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`卷成短短的发卷，被几个黑色发夹别在${his}的脸旁。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`卷成短短的发卷，被几个黑色发卡别在${his}的脸旁。`);
								break;
							case "a skimpy loincloth":
								r.push(`卷成短短的发卷，被几个骨制发夹别在${his}的脸旁。`);
								break;
							case "kitty lingerie":
								r.push(`卷成短卷发，头上戴着猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`卷成短发绺，用几枚心形发卡别开，不遮住${his}的脸。`);
								break;
							default:
								r.push(`卷成短卷发。`);
						}
					} else {
						switch (slave.clothes) {
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`被${his}的朴素衣着遮掩。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`被 ${his} 的兜帽遮住。`);
								break;
							case "a scalemail bikini":
							case "striped panties":
								r.push(`留着短卷发，头上戴着金色发带。`);
								break;
							case "kitty lingerie":
								r.push(`留着短卷发，头上戴着猫耳发箍。`);
								break;
							default:
								r.push(`is in short curls.`);
						}
					}
					break;
				case "permed":
					if (slave.hLength > 100) {
						switch (slave.clothes) {
							case "conservative clothing":
								r.push(`烫成长而飘逸的卷发，几乎垂到地面。`);
								break;
							case "chains":
								r.push(`烫成长长的飘逸卷发，用钢环束住。`);
								break;
							case "Western clothing":
								r.push(`被烫成长而飘逸的卷发，从${his}牛仔帽下露出来。`);
								break;
							case "a Santa dress":
								r.push(`被烫成长而飘逸的卷发，从${his}节日帽下露出来。`);
								break;
							case "body oil":
								r.push(`烫成长长的飘逸卷发，用一条俗艳的80年代粉彩色发圈扎着。`);
								break;
							case "a slutty qipao":
								r.push(`烫成长长的飘逸卷发，用刻有图案的玉环固定`);
								r.push(App.Desc.image(slave));
								break;
							case "a huipil":
								r.push(`烫成长卷发，发绺垂落在${his}的肩膀上。`);
								break;
							case "a kimono":
								r.push(`烫成长长的飘逸卷发，用雕有图案的象牙梳固定`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`烫成长长的飘逸卷发，用皮绳扎住。`);
								break;
							case "shibari ropes":
								r.push(`留着长脏辫，有些只用细绳扎着。`);
								break;
							case "restrictive latex":
								r.push(`烫成长长的飘逸卷发，从${his}乳胶头罩的洞里探出来。`);
								break;
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "striped panties":
								r.push(`烫成长而飘逸的卷发，用带塑料纽扣的发圈固定，上面印着俗艳的铭文`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`烫成长而飘逸的卷发，头上戴着金色发带。`);
								break;
							case "battledress":
								r.push(`烫成垂到地面的卷发，用伞绳固定。`);
								break;
							case "harem gauze":
								r.push(`烫成长长的飘逸卷发，用金线缠绕，几乎垂到地面。`);
								break;
							case "a fallen nuns habit":
								r.push(`长长卷曲的发卷从 ${his} 的白袍中亵渎地探出，几乎垂到地面。`);
								break;
							case "a chattel habit":
								r.push(`被烫成长而飘逸的卷发，从${his}兜帽下流泻出来。`);
								break;
							case "a penitent nuns habit":
								r.push(`烫成长而飘逸的卷发，${his}交叉领几乎遮不住。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`烫成长长的飘逸卷发，几乎垂到地面。`);
								break;
							case "slutty business attire":
								r.push(`烫成长而飘逸的卷发，用花哨的金色发夹固定。`);
								break;
							case "nice business attire":
								r.push(`烫成长长的飘逸卷发并束起，好让${he}办事时头发不会碍事。`);
								break;
							case "a nice nurse outfit":
							case "a slutty nurse outfit":
								r.push(`烫成长长的飘逸卷发，用印有小红十字的白色布带束起。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`烫成长而飘逸的卷发，几乎被${his}端庄的衣着遮住。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`烫成长而飘逸的卷发，被${his}兜帽很好地遮住。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`烫成卷发，用几根结实的发簪固定在${his}脸侧之外。`);
								break;
							case "a hanbok":
								r.push(`烫成卷发，垂落在${his}背后，在风中自由沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`烫了卷发，用几个简单的发夹别在${his}脸旁。`);
								break;
							case "a gothic lolita dress":
								r.push(`烫成卷发，用深色发带固定在${his}脸侧之外。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`烫了卷发，用几个可爱的小发夹别在${his}脸旁。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`烫了卷发，用几根运动风发针别在${his}脸旁。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`烫了卷发，用几根黑色发针别在${his}脸旁。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`烫了卷发，用几个黑色小发夹别在${his}脸旁。`);
								break;
							case "a skimpy loincloth":
								r.push(`烫了卷发，用几根骨制发针别在${his}脸旁。`);
								break;
							case "kitty lingerie":
								r.push(`烫了卷发，头顶戴着猫耳发箍；${his}的卷发几乎垂到地面。`);
								break;
							case "a bimbo outfit":
								r.push(`烫成卷发，用几个心形发夹别开，不遮住${his}的脸。`);
								break;
							default:
								r.push(`烫了卷发；${his}的卷发几乎垂到地面。`);
						}
					} else if (slave.hLength > 30) {
						switch (slave.clothes) {
							case "conservative clothing":
								r.push(`烫了卷发，${his}的卷发垂过${his}肩膀。`);
								break;
							case "chains":
								r.push(`烫成长发绺，用钢环固定。`);
								break;
							case "Western clothing":
								r.push(`烫成长发绺，从${his}牛仔帽下露出来。`);
								break;
							case "a Santa dress":
								r.push(`烫成长发绺，从${his}节日帽下露出来。`);
								break;
							case "body oil":
								r.push(`烫成卷发，用一根刺眼的80年代粉彩色发圈扎起。`);
								break;
							case "a slutty qipao":
								r.push(`被烫成长发绺，用刻有……图案的玉环束住`);
								r.push(App.Desc.image(slave));
								break;
							case "a huipil":
								r.push(`烫成卷发，发绺垂落在${his}肩头。`);
								break;
							case "a kimono":
								r.push(`呈卷发状，用雕刻着……形象的象牙梳固定着`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`烫过，用皮绳扎着。`);
								break;
							case "shibari ropes":
								r.push(`烫过，用绳子扎在脑后。`);
								break;
							case "restrictive latex":
								r.push(`烫成卷发，从${his}乳胶头罩的洞里伸出来。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
							case "striped panties":
								r.push(`烫成卷发，用带塑料扣的发绳扎起，上面印着俗艳的铭文`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`烫过发，头上戴着金色发带。`);
								break;
							case "battledress":
								r.push(`被烫卷并用伞绳固定。`);
								break;
							case "harem gauze":
								r.push(`烫过，用金线固定。`);
								break;
							case "a fallen nuns habit":
								r.push(`亵渎地从${his}的法衣中伸出，垂着长长的烫卷发。`);
								break;
							case "a chattel habit":
								r.push(`烫了发，${his}卷发从${his}头巾兜帽下流泻出来。`);
								break;
							case "a penitent nuns habit":
								r.push(`烫过卷，但被${his}的白袍遮住了。`);
								break;
							case "a halter top dress":
							case "a ball gown":
							case "an evening dress":
								r.push(`被烫卷，长度超过${his}的肩膀。`);
								break;
							case "slutty business attire":
								r.push(`烫过发，用花哨的金色发夹固定。`);
								break;
							case "nice business attire":
								r.push(`烫了卷发并扎好，让${he}做事时头发不会碍事。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`烫成卷发，用印有小红十字的白色布带束住。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`烫了发，${his}长卷发藏在${his}朴素的衣裳下。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`烫了卷发，${his}的长卷发藏在${his}的兜帽下。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`烫成卷发，用几根结实的发簪固定在${his}脸侧之外。`);
								break;
							case "a hanbok":
								r.push(`烫成卷发，垂落在${his}背后，在风中自由沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`烫了卷发，用几个简单的发夹别在${his}脸旁。`);
								break;
							case "a gothic lolita dress":
								r.push(`烫成卷发，用深色发带固定在${his}脸侧之外。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`烫了卷发，用几个可爱的小发夹别在${his}脸旁。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`烫了卷发，用几根运动风发针别在${his}脸旁。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`烫了卷发，用几根黑色发针别在${his}脸旁。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`烫了卷发，用几个黑色小发夹别在${his}脸旁。`);
								break;
							case "a skimpy loincloth":
								r.push(`烫了卷发，用几根骨制发针别在${his}脸旁。`);
								break;
							case "kitty lingerie":
								r.push(`烫了卷发，头上戴着猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`烫成卷发，用几个心形发夹别开，不遮住${his}的脸。`);
								break;
							default:
								r.push(`is permed.`);
						}
					} else if (slave.hLength > 10) {
						switch (slave.clothes) {
							case "conservative clothing":
								r.push(`烫成短短的波浪卷，用简单的发绳扎住。`);
								break;
							case "chains":
								r.push(`烫成短卷发，用钢环固定。`);
								break;
							case "Western clothing":
								r.push(`烫成短波浪卷，从${his}牛仔帽下露出来。`);
								break;
							case "a Santa dress":
								r.push(`烫成短波浪卷，从${his}节日帽下露出来。`);
								break;
							case "body oil":
								r.push(`烫成短波浪，用一条80年代那种刺眼的柔和色系发圈扎着。`);
								break;
							case "a slutty qipao":
								r.push(`被烫成短波浪卷，用刻有……图案的玉环固定`);
								r.push(App.Desc.image(slave));
								break;
							case "a huipil":
								r.push(`烫成短卷发，发绺垂落在${his}的肩膀上。`);
								break;
							case "a kimono":
								r.push(`被烫成短波浪卷，用雕有……图案的象牙梳固定`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`烫成短卷发，用皮绳固定。`);
								break;
							case "shibari ropes":
								r.push(`被烫成短卷发，用绳子扎起。`);
								break;
							case "restrictive latex":
								r.push(`被烫成短波浪卷，但被${his}乳胶头套遮住了。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
							case "striped panties":
								r.push(`烫成短波浪卷，用带塑料纽扣的发绳束起，上面有花哨的铭文`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`烫成短波浪发，头顶戴着金色发箍。`);
								break;
							case "battledress":
								r.push(`烫成短波浪卷，用伞绳固定。`);
								break;
							case "harem gauze":
								r.push(`烫成短卷发，用金线固定。`);
								break;
							case "a fallen nuns habit":
								r.push(`亵渎地从${his}的法衣中伸出，垂着短短的烫波浪发。`);
								break;
							case "a chattel habit":
								r.push(`烫成短波浪发，藏在${his}兜帽下。`);
								break;
							case "a penitent nuns habit":
								r.push(`烫成短卷发，藏在${his}的法衣下。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`烫成短波浪发。`);
								break;
							case "slutty business attire":
								r.push(`烫成短短的波浪卷，用俗气的金扣夹住。`);
								break;
							case "nice business attire":
								r.push(`烫成短卷发并扎起来，这样${he}做事时就不会碍手碍脚。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`烫成短波浪卷，用饰有小红十字的白布带扎住。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`被烫成短波浪卷，但被${his}朴素的衣着遮住了。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`烫成短波浪卷，但被${his}兜帽遮住了。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`烫成短波浪卷，用几枚结实的发夹别住头发，不挡住${his}的脸。`);
								break;
							case "a hanbok":
								r.push(`烫成短波浪卷，顺着${his}的背部垂下，在风中自由飘动沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`烫成短卷发，用几个简单发卡别在${his}脸旁。`);
								break;
							case "a gothic lolita dress":
								r.push(`烫成短波浪卷，用深色发箍把头发固定在${his}脸侧，不挡住脸。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`烫成短卷发，用几个可爱发夹别在${his}脸旁。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`烫成短卷发，用几个运动风发夹别在${his}脸旁。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`烫成短卷发，用几个黑色发夹别在${his}脸旁。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`烫成短卷发，用几个黑色发卡别在${his}脸旁。`);
								break;
							case "a skimpy loincloth":
								r.push(`烫成短卷发，用几个骨制发夹别在${his}脸旁。`);
								break;
							case "kitty lingerie":
								r.push(`烫成短波浪卷，头上戴着猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`烫成短波浪卷，用几个心形发夹把头发从${his}脸前别开。`);
								break;
							default:
								r.push(`烫成短波浪发。`);
						}
					} else {
						switch (slave.clothes) {
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`被${his}的朴素衣着遮掩。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`被 ${his} 的兜帽遮住。`);
								break;
							case "a scalemail bikini":
							case "striped panties":
								r.push(`烫成短卷发，头顶戴着金色发箍。`);
								break;
							case "kitty lingerie":
								r.push(`烫成短卷发，头上戴着猫耳发箍。`);
								break;
							default:
								r.push(`烫成短卷发。`);
						}
					}
					break;
				case "luxurious":
					if (slave.hLength > 100) {
						switch (slave.clothes) {
							case "chains":
								r.push(`梳着华丽的多层长发，到处被${his}的锁链痛苦地缠住。`);
								break;
							case "body oil":
							case "a huipil":
								r.push(`留着奢华的分层长发，华丽地垂落在${his}背后。`);
								break;
							case "a slutty qipao":
								r.push(`留着华美的层次长发，优美地垂落在${his}背后，各处点缀着银质小符饰。`);
								break;
							case "restrictive latex":
								r.push(`在${his}的后脑勺留出一道空隙，让${his}华丽而富有层次的秀发得以从中散落，垂泻至${his}背部。`);
								break;
							case "harem gauze":
								r.push(`梳着华丽的分层长发，优雅地垂落在${his}背后，罩着一层薄薄发网。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`留着华美的分层长发，秀美地垂落在${his}裸露的背上。`);
								break;
							case "a kimono":
							case "a long qipao":
								r.push(`是奢华的分层长发，优雅地垂落在${his}背后，用一套象牙发簪妥帖固定。`);
								break;
							case "a courtesan dress":
								r.push(`留着奢华的分层长发，优雅地垂落在${his}背后。`);
								break;
							case "a bimbo outfit":
								r.push(`留着奢华的多层次发绺，用几枚心形发卡别开，不遮住${his}的脸。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
							case "a penitent nuns habit":
							case "a fallen nuns habit":
							case "a chattel habit":
								r.push(`梳着华丽的多层长发，但在${his}朴素的头巾下看不见。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`留着华美的分层长发，但在${his}兜帽下看不见。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`留着奢华的层次感长发，用几个结实的发夹把头发固定在${his}脸旁。`);
								break;
							case "a hanbok":
								r.push(`梳着华丽的分层长发，垂落在${his}背后，在风中自由飘动。`);
								break;
							case "a one-piece swimsuit":
								r.push(`留着华美的层次长发，用几枚简单的发夹将头发拢离${his}脸庞。`);
								break;
							case "a gothic lolita dress":
								r.push(`留着奢华的层次感长发，用一条深色发带把头发固定在${his}脸旁。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`留着华美的层次长发，用几枚可爱的发夹将头发拢离${his}脸庞。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`留着华美的层次长发，用几枚运动风发夹将头发拢离${his}脸庞。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`留着华美的层次长发，用几枚黑色发夹将头发拢离${his}脸庞。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`留着华美的层次长发，用几枚黑色发夹将头发拢离${his}脸庞。`);
								break;
							case "a skimpy loincloth":
								r.push(`留着华美的层次长发，用几枚骨制发夹将头发拢离${his}脸庞。`);
								break;
							case "a slutty maid outfit":
							case "a nice maid outfit":
								r.push(`留着华美的层次长发，优美地垂落在${his}背后，各处点缀着小黑蝴蝶结。`);
								break;
							case "conservative clothing":
							case "nice business attire":
								r.push(`留着华丽的分层长发，用一对简单的发夹别住，不让头发遮住${his}的脸。`);
								break;
							case "slutty business attire":
								r.push(`留着奢华的层次感长发，用几个俗气的金色发夹把头发固定在${his}脸旁。`);
								break;
							case "battledress":
							case "a military uniform":
							case "a schutzstaffel uniform":
							case "a slutty schutzstaffel uniform":
							case "a red army uniform":
							case "battlearmor":
							case "a mounty outfit":
							case "a confederate army uniform":
								r.push(`留着华丽的分层长发，用一对结实的发夹别住，不让头发遮住${his}的脸。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下。`);
								break;
							case "a schoolgirl outfit":
							case "lederhosen":
							case "a dirndl":
							case "a biyelgee costume":
							case "striped panties":
								r.push(`梳着华丽的分层长发，用一条柔和色调的发带将头发拢在${his}脸外。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`留着奢华的层次感长发，头戴传统的白色护士发带，上面印着红十字。`);
								break;
							case "Western clothing":
								r.push(`从牛仔帽下倾泻而出，呈现奢华的层叠发卷。`);
								break;
							case "a Santa dress":
								r.push(`从节日帽下倾泻而出，呈现奢华的层叠发卷。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "attractive lingerie":
							case "attractive lingerie for a pregnant woman":
								r.push(`梳着奢华的分层长发，耳后别着一朵花：`);
								r.push(App.Desc.flower(slave));
								break;
							case "a scalemail bikini":
								r.push(`留着奢华的发绺，头上戴着金发带。`);
								break;
							case "kitty lingerie":
								r.push(`留着奢华的层次感长发，几乎垂到地面，头戴猫耳发箍。`);
								break;
							default:
								r.push(`留着奢华的分层长发，几乎垂到地面。`);
						}
					} else if (slave.hLength > 30) {
						switch (slave.clothes) {
							case "body oil":
							case "a huipil":
								r.push(`留着华丽的多层次长发。`);
								break;
							case "a slutty qipao":
								r.push(`留着奢华的层次感长发，披散在${his}肩头，间或点缀着小小的银色护符。`);
								break;
							case "restrictive latex":
								r.push(`在${his}的后脑处留有一道开口，好让${his}华丽的分层长发能从${his}背后垂落。`);
								break;
							case "harem gauze":
								r.push(`浓密华美的层次长发垂落在${his}背后，罩着一层薄薄的发网。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`留着华美的分层长发，秀美地垂落在${his}裸露的背上。`);
								break;
							case "a kimono":
							case "a long qipao":
								r.push(`是奢华的分层长发，优雅地垂落在${his}背后，用一套象牙发簪妥帖固定。`);
								break;
							case "a courtesan dress":
								r.push(`留着奢华的分层长发，优雅地垂落在${his}背后。`);
								break;
							case "a bimbo outfit":
								r.push(`留着奢华的多层次发绺，用几枚心形发卡别开，不遮住${his}的脸。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
							case "a penitent nuns habit":
							case "a fallen nuns habit":
							case "a chattel habit":
								r.push(`梳着华丽的分层长发，飘逸动人，但藏在${his}朴素的头巾下看不见。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`梳着华丽的多层长发，优美地飘垂着，但在${his}兜帽下看不见。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`留着奢华的层次感长发，用几个结实的发夹把头发固定在${his}脸旁。`);
								break;
							case "a hanbok":
								r.push(`梳着华丽的分层长发，垂落在${his}背后，在风中自由飘动。`);
								break;
							case "a one-piece swimsuit":
								r.push(`留着华美的层次长发，用几枚简单的发夹将头发拢离${his}脸庞。`);
								break;
							case "a gothic lolita dress":
								r.push(`留着奢华的层次感长发，用一条深色发带把头发固定在${his}脸旁。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`留着华美的层次长发，用几枚可爱的发夹将头发拢离${his}脸庞。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`留着华美的层次长发，用几枚运动风发夹将头发拢离${his}脸庞。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`留着华美的层次长发，用几枚黑色发夹将头发拢离${his}脸庞。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`留着华美的层次长发，用几枚黑色发夹将头发拢离${his}脸庞。`);
								break;
							case "a skimpy loincloth":
								r.push(`留着华美的层次长发，用几枚骨制发夹将头发拢离${his}脸庞。`);
								break;
							case "a slutty maid outfit":
							case "a nice maid outfit":
								r.push(`梳着华丽的多层长发，脑后别着一个小黑蝴蝶结。`);
								break;
							case "conservative clothing":
							case "nice business attire":
								r.push(`留着华丽的分层长发，用一对简单的发夹别住，不让头发遮住${his}的脸。`);
								break;
							case "slutty business attire":
								r.push(`留着奢华的层次感长发，用几个俗气的金色发夹把头发固定在${his}脸旁。`);
								break;
							case "battledress":
							case "a military uniform":
							case "a schutzstaffel uniform":
							case "a slutty schutzstaffel uniform":
							case "a red army uniform":
							case "battlearmor":
							case "a mounty outfit":
							case "a confederate army uniform":
								r.push(`留着华丽的分层长发，用一对结实的发夹别住，不让头发遮住${his}的脸。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下。`);
								break;
							case "a schoolgirl outfit":
							case "lederhosen":
							case "a dirndl":
							case "a biyelgee costume":
							case "striped panties":
								r.push(`梳着华丽的分层长发，用一条柔和色调的发带将头发拢在${his}脸外。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`留着奢华的层次感长发，头戴传统的白色护士发带，上面印着红十字。`);
								break;
							case "Western clothing":
								r.push(`梳着华丽的分层长发，从牛仔帽下流泻而出。`);
								break;
							case "a Santa dress":
								r.push(`梳着华丽的分层长发，从节日帽下流泻而出。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "attractive lingerie":
							case "attractive lingerie for a pregnant woman":
								r.push(`浓密华美的层次长发用一朵花拢住，别在一只耳后：`);
								r.push(App.Desc.flower(slave));
								break;
							case "a scalemail bikini":
								r.push(`留着奢华的发绺，头上戴着金发带。`);
								break;
							case "kitty lingerie":
								r.push(`向后梳过${his}肩膀，头顶戴着猫耳发箍。`);
								break;
							default:
								r.push(`被向后梳过${his}的肩膀。`);
						}
					} else if (slave.hLength > 10) {
						switch (slave.clothes) {
							case "body oil":
							case "a huipil":
								r.push(`留着奢华造型的短发。`);
								break;
							case "a slutty qipao":
								r.push(`梳着精心打理的华丽短发，向后梳起，点缀着一枚小玉符。`);
								break;
							case "restrictive latex":
								r.push(`一头精心打理成奢华造型的短发，挤在${his}乳胶头罩下。`);
								break;
							case "harem gauze":
								r.push(`一头精心打理成奢华造型的短发，罩着一只薄薄的发网。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`留着奢华造型的短发。`);
								break;
							case "a kimono":
							case "a long qipao":
								r.push(`留着精心打理的华丽短发，用一套象牙色发夹妥帖地固定住。`);
								break;
							case "a courtesan dress":
								r.push(`留着奢华造型的短发。`);
								break;
							case "a bimbo outfit":
								r.push(`是奢华的分层短发，用几个心形发夹别住，不让头发挡住${his}的脸。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
							case "a penitent nuns habit":
							case "a fallen nuns habit":
							case "a chattel habit":
								r.push(`梳着奢华造型的短卷发，但在${his}朴素的头巾下看不见。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`梳着精心打理的奢华短发，但在${his}的兜帽下看不见。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`留着华美的短层次发，用几枚结实的发夹将头发拢离${his}脸庞。`);
								break;
							case "a hanbok":
								r.push(`留着华丽的短层次发，发丝垂落在${his}背后，在风中自由飘动，沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`梳着奢华的短层次发，用几个简单的发夹把头发从${his}脸前别开。`);
								break;
							case "a gothic lolita dress":
								r.push(`留着华美的短层次发，用一条深色发带将头发拢离${his}脸庞。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`留着奢华的短层次发绺，用几枚可爱的发夹别开，不遮住${his}的脸。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`梳着奢华的短层次发，用几个运动风发夹把头发从${his}脸前别开。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`留着奢华的短层次发绺，用几枚黑色发夹别开，不遮住${his}的脸。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`留着奢华的短层次发绺，用几枚黑色发卡别开，不遮住${his}的脸。`);
								break;
							case "a skimpy loincloth":
								r.push(`留着奢华的短层次发绺，用几枚骨制发夹别开，不遮住${his}的脸。`);
								break;
							case "a slutty maid outfit":
							case "a nice maid outfit":
								r.push(`梳着奢华造型的短卷发，脑后装饰着一个小黑蝴蝶结。`);
								break;
							case "conservative clothing":
							case "nice business attire":
								r.push(`梳着奢华造型的短卷发，用简单的发夹固定在${his}脸侧之外。`);
								break;
							case "slutty business attire":
								r.push(`留着精心打理的华丽短发，用一枚俗艳的金色发夹别住，不让头发遮住${his}的脸。`);
								break;
							case "battledress":
							case "a military uniform":
							case "a schutzstaffel uniform":
							case "a slutty schutzstaffel uniform":
							case "a red army uniform":
							case "a mounty outfit":
							case "battlearmor":
							case "a confederate army uniform":
								r.push(`梳着精心打理的华丽短发，用一根结实的发簪将头发拢在${his}脸外。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下。`);
								break;
							case "a schoolgirl outfit":
							case "lederhosen":
							case "a dirndl":
							case "a biyelgee costume":
							case "striped panties":
								r.push(`留着精心打理的华丽短发，用淡彩色发箍把头发拢住，不让它遮住${his}的脸。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`留着精心打理的短层次发，头戴传统白色护士发带，发带上带有红十字。`);
								break;
							case "Western clothing":
								r.push(`留着精心打理的奢华短发，头戴牛仔帽。`);
								break;
							case "a Santa dress":
								r.push(`一头精心打理成奢华造型的短发，头戴一顶节日帽。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "attractive lingerie":
							case "attractive lingerie for a pregnant woman":
								r.push(`留着精心打理的华丽短发，一只耳后别着一朵花：`);
								r.push(App.Desc.flower(slave));
								break;
							case "a scalemail bikini":
								r.push(`梳着奢华的短发，头上戴着金色发带。`);
								break;
							case "kitty lingerie":
								r.push(`向后梳起，戴着猫耳发箍。`);
								break;
							default:
								r.push(`is brushed back.`);
						}
					} else {
						switch (slave.clothes) {
							case "body oil":
							case "a huipil":
							case "a military uniform":
							case "a halter top dress":
							case "a ball gown":
							case "an evening dress":
							case "conservative clothing":
							case "nice business attire":
							case "slutty business attire":
							case "battledress":
							case "battlearmor":
							case "a long qipao":
							case "lederhosen":
							case "a dirndl":
							case "a mounty outfit":
							case "a biyelgee costume":
							case "a schutzstaffel uniform":
							case "a slutty schutzstaffel uniform":
							case "a red army uniform":
							case "a courtesan dress":
							case "a confederate army uniform":
								r.push(`留着奢华造型的短发。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下。`);
								break;
							case "a bimbo outfit":
								r.push(`是奢华的分层短发，用几个心形发夹别住，不让头发挡住${his}的脸。`);
								break;
							case "restrictive latex":
								r.push(`能塞进 ${his} 的乳胶头罩下。`);
								break;
							case "harem gauze":
								r.push(`留着精心打理的奢华短发，罩着一层薄发网。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
							case "a penitent nuns habit":
							case "a fallen nuns habit":
							case "a chattel habit":
								r.push(`梳着奢华造型的短卷发，但在${his}朴素的头巾下看不见。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`梳着精心打理的奢华短发，但在${his}的兜帽下看不见。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`留着华美的短层次发，用几枚结实的发夹将头发拢离${his}脸庞。`);
								break;
							case "a hanbok":
								r.push(`留着华丽的短层次发，发丝垂落在${his}背后，在风中自由飘动，沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`梳着奢华的短层次发，用几个简单的发夹把头发从${his}脸前别开。`);
								break;
							case "a gothic lolita dress":
								r.push(`留着华美的短层次发，用一条深色发带将头发拢离${his}脸庞。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`留着奢华的短层次发绺，用几枚可爱的发夹别开，不遮住${his}的脸。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`梳着奢华的短层次发，用几个运动风发夹把头发从${his}脸前别开。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`留着奢华的短层次发绺，用几枚黑色发夹别开，不遮住${his}的脸。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`留着奢华的短层次发绺，用几枚黑色发卡别开，不遮住${his}的脸。`);
								break;
							case "a skimpy loincloth":
								r.push(`留着奢华的短层次发绺，用几枚骨制发夹别开，不遮住${his}的脸。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`留着精心打理的短层次发，用传统白色护士发带固定，发带上带有红十字。`);
								break;
							case "Western clothing":
								r.push(`梳着精心造型的奢华短发，掩在${his}牛仔帽下。`);
								break;
							case "a Santa dress":
								r.push(`梳着精心造型的奢华短发，掩在${his}节日帽下。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "attractive lingerie":
							case "attractive lingerie for a pregnant woman":
								r.push(`梳着精心打理的华丽短发，${he}一只耳后别着一朵花：`);
								r.push(App.Desc.flower(slave));
								break;
							case "a scalemail bikini":
							case "striped panties":
								r.push(`梳着奢华的短发，头上戴着金色发带。`);
								break;
							case "kitty lingerie":
								r.push(`发型奢华而有层次，头顶戴着猫耳发箍。`);
								break;
							default:
								r.push(`发型华丽且层次分明。`);
						}
					}
					break;
				case "strip":
					if (slave.hLength > 100) {
						switch (slave.clothes) {
							case "chains":
							case "uncomfortable straps":
							case "restrictive latex":
							case "shibari ropes":
							case "a latex catsuit":
								r.push(`被剃成一条，沿着${his}的后背垂下，末端系在一个钢环上。`);
								break;
							case "Western clothing":
								r.push(`在${his}牛仔帽下剃出一条发带，华美地倾泻在${his}背后。`);
								break;
							case "a Santa dress":
								r.push(`在${his}节日帽下剃出一条发带，华美地倾泻在${his}背后。`);
								break;
							case "body oil":
							case "a huipil":
								r.push(`剃成一绺烫卷的头发，华丽地垂落在${his}背后。`);
								break;
							case "a kimono":
								r.push(`被剃成一条长带，华丽地垂落在${his}背后，其中编织着数十枚象牙小符。`);
								break;
							case "a slutty qipao":
								r.push(`被剃成一条长条，华丽地垂落在${his}背上，其间编入了数十枚中国传统铜钱。`);
								break;
							case "battledress":
								r.push(`剃成一条沿着${his}背部垂下的发带，并经过定型，以免妨碍${his}。`);
								break;
							case "harem gauze":
								r.push(`被剃成一条狭长的带子，华丽地沿着${his}的背部垂落，其间编织着数十个小金铃。`);
								break;
							case "a fallen nuns habit":
								r.push(`被剃成一条，华丽地垂落在${his}的背脊上，上面悬挂着数十枚小小的银十字架。`);
								break;
							case "a chattel habit":
								r.push(`剃成一缕长条，从${his}的兜帽下垂落，还编入了许多淫秽形状的小金饰。`);
								break;
							case "a penitent nuns habit":
								r.push(`被剃成一条，垂在${his}的背后，被超长法衣得体地遮住。`);
								break;
							case "a schoolgirl outfit":
								r.push(`被剃成一条长带，华丽地垂落在${his}背后，上面还编着数十个小巧的淡彩色蝴蝶结。`);
								break;
							case "a slutty maid outfit":
							case "a nice maid outfit":
								r.push(`被剃成一条长带，华丽地垂落在${his}的背上，其间编缀着数十个黑色小蝴蝶结。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`剃成一绺头发，藏在${his}头巾下。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`被剃成一条藏在${his}兜帽下的发束。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`被剃成一条，用几根结实的发夹固定住以免挡住${his}的脸。`);
								break;
							case "a hanbok":
								r.push(`被剃成一条发带，垂落在${his}背后，在风中自由飘动作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`剃成一条，用几个简单发卡别在${his}脸旁。`);
								break;
							case "a gothic lolita dress":
								r.push(`被剃成一条，用深色发带固定住以免挡住${his}的脸。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`剃成一条，用几个可爱发夹别在${his}脸旁。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`剃成一条，用几个运动风发夹别在${his}脸旁。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`剃成一条，用几个黑色发夹别在${his}脸旁。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`剃成一条，用几个黑色发卡别在${his}脸旁。`);
								break;
							case "a skimpy loincloth":
								r.push(`剃成一条，用几个骨制发夹别在${his}脸旁。`);
								break;
							case "kitty lingerie":
								r.push(`头发被剃成一条留于${his}头顶，华丽地垂落至${his}背后，头上还戴着猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`在${his}头顶被剃成一条发带，华丽地垂落到${his}背上，并用几个心形发夹使其不遮住${his}的脸。`);
								break;
							default:
								r.push(`在${his}头顶剃成一条发束，华丽地披泻在${his}的背上。`);
						}
					} else if (slave.hLength > 30) {
						switch (slave.clothes) {
							case "chains":
							case "uncomfortable straps":
							case "restrictive latex":
							case "shibari ropes":
							case "a latex catsuit":
								r.push(`剃成一条长辫状发条，末端系着一个钢环。`);
								break;
							case "Western clothing":
								r.push(`藏在${his}牛仔帽下，被剃成一条，但后面留长，呈现出“前短后长”的造型。`);
								break;
							case "a Santa dress":
								r.push(`藏在${his}节日帽下，被剃成一条，但后面留长，呈现出“前短后长”的造型。`);
								break;
							case "body oil":
							case "a huipil":
								r.push(`被剃成一条烫卷的发束，垂落在${his}背后。`);
								break;
							case "a kimono":
							case "a long qipao":
								r.push(`被剃成一条长辫状发束，里面编进了小巧的象牙护符。`);
								break;
							case "a slutty qipao":
								r.push(`被剃成一条长辫状发束，里面编进了中国传统铜钱。`);
								break;
							case "battledress":
							case "a military uniform":
							case "a schutzstaffel uniform":
							case "a slutty schutzstaffel uniform":
							case "a red army uniform":
							case "a mounty outfit":
							case "battlearmor":
							case "a confederate army uniform":
								r.push(`剃得只留一条长辫。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下。`);
								break;
							case "harem gauze":
								r.push(`被剃成一条长辫状发束，里面编进了小巧的金铃铛。`);
								break;
							case "a fallen nuns habit":
								r.push(`被剃成一条长辫状发束，上面挂着小小的银十字架。`);
								break;
							case "a chattel habit":
								r.push(`被剃成一条长条，从${his}兜帽下伸出，上面还编织着淫秽形状的小金饰。`);
								break;
							case "a penitent nuns habit":
								r.push(`被剃成一条长辫状的发带，被宽松的白罩衣得体地遮住。`);
								break;
							case "a schoolgirl outfit":
							case "lederhosen":
							case "a dirndl":
							case "a biyelgee costume":
								r.push(`被剃成一条长辫状发束，里面编进了小巧的粉彩蝴蝶结。`);
								break;
							case "a slutty maid outfit":
							case "a nice maid outfit":
								r.push(`被剃成一条长辫状发束，里面编进了小小的黑蝴蝶结。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`剃成一条长辫，藏在${his}头巾下。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`被剃成一条长长的辫状发条，藏在${his}兜帽下。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`剃成一条编成长辫的发束，用几个结实的发夹把它从${his}脸前固定住。`);
								break;
							case "a hanbok":
								r.push(`被剃成一条长长的辫状发带，沿着${his}的后背垂下，在风中自由地沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`剃成一条长长的辫状发束，用几个朴素的小发夹别住，不让头发挡住${his}的脸。`);
								break;
							case "a gothic lolita dress":
								r.push(`剃成一条编成长辫的发束，用深色发箍把它从${his}脸前固定住。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`剃成一条长长的辫状发束，用几个可爱的发夹别住，不让头发挡住${his}的脸。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`剃成一条长长的辫状发束，用几个运动风发夹别住，不让头发挡住${his}的脸。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`剃成一条长长的辫状发束，用几个黑色发簪别住，不让头发挡住${his}的脸。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`剃成一条长长的辫状发束，用几个黑色发夹别住，不让头发挡住${his}的脸。`);
								break;
							case "a skimpy loincloth":
								r.push(`剃成一条长长的辫状发束，用几个骨制发簪别住，不让头发挡住${his}的脸。`);
								break;
							case "kitty lingerie":
								r.push(`剃成一条长辫状发条，头顶戴着猫耳发带。`);
								break;
							case "a bimbo outfit":
								r.push(`被剃成一条长长的辫子，用几个心形发夹固定在${his}脸旁。`);
								break;
							default:
								r.push(`剃得只留一条长辫。`);
						}
					} else if (slave.hLength > 10) {
						switch (slave.clothes) {
							case "chains":
							case "uncomfortable straps":
							case "restrictive latex":
							case "shibari ropes":
							case "a latex catsuit":
								r.push(`在${his}头顶中央被剃成一条发带，末端系在一个钢环上。`);
								break;
							case "Western clothing":
								r.push(`在${his}牛仔帽下剃成一条发束，后面只露出一小截鼠尾辫。`);
								break;
							case "a Santa dress":
								r.push(`在${his}节日帽下剃成一条发束，后面只露出一小截鼠尾辫。`);
								break;
							case "body oil":
							case "a huipil":
								r.push(`被剃成了一条烫过的条带。`);
								break;
							case "a kimono":
							case "a long qipao":
								r.push(`在${his}头顶中央被剃成一条发带，里面编入了小象牙护符。`);
								break;
							case "a slutty qipao":
								r.push(`在${his}头顶中央被剃成一条发带，里面编入了中国传统铜钱。`);
								break;
							case "battledress":
							case "a military uniform":
							case "a schutzstaffel uniform":
							case "a slutty schutzstaffel uniform":
							case "a red army uniform":
							case "a mounty outfit":
							case "battlearmor":
							case "a confederate army uniform":
								r.push(`被剃成一条留在${his}头顶中央的发束。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下。`);
								break;
							case "harem gauze":
								r.push(`在${his}头顶中央被剃成一条发带，里面编入了小金铃。`);
								break;
							case "a fallen nuns habit":
								r.push(`在${his}头顶中央被剃成一条发带，上面垂着小银十字架。`);
								break;
							case "a chattel habit":
								r.push(`被剃成一条发带，里面编入小巧的金色淫靡形状饰物。`);
								break;
							case "a penitent nuns habit":
								r.push(`在${his}头顶正中剃出一条发带，被${his}的白袍体面地遮住。`);
								break;
							case "a schoolgirl outfit":
							case "lederhosen":
							case "a dirndl":
							case "a biyelgee costume":
							case "striped panties":
								r.push(`在${his}头顶中央被剃成一条发带，里面编入了淡彩色的小蝴蝶结。`);
								break;
							case "a slutty maid outfit":
							case "a nice maid outfit":
								r.push(`在${his}头顶中央被剃成一条发带，里面编入了小黑蝴蝶结。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`在${his}头顶正中剃出一条发带，藏在${his}的头巾下。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`在${his}头顶中间剃出一条发带，藏在${his}兜帽下。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`被剃成一条，用几根结实的发夹固定住以免挡住${his}的脸。`);
								break;
							case "a hanbok":
								r.push(`被剃成一条发带，垂落在${his}背后，在风中自由飘动作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`剃成一条，用几个简单发卡别在${his}脸旁。`);
								break;
							case "a gothic lolita dress":
								r.push(`被剃成一条，用深色发带固定住以免挡住${his}的脸。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`剃成一条，用几个可爱发夹别在${his}脸旁。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`剃成一条，用几个运动风发夹别在${his}脸旁。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`剃成一条，用几个黑色发夹别在${his}脸旁。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`剃成一条，用几个黑色发卡别在${his}脸旁。`);
								break;
							case "a skimpy loincloth":
								r.push(`剃成一条，用几个骨制发夹别在${his}脸旁。`);
								break;
							case "kitty lingerie":
								r.push(`剃成一绺头发，头上戴着猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`剃成一条发束，用几个心形发夹把头发从${his}脸前别开。`);
								break;
							default:
								r.push(`剃成一条。`);
						}
					} else {
						switch (slave.clothes) {
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`被${his}的朴素衣着遮掩。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`被 ${his} 的兜帽遮住。`);
								break;
							case "a scalemail bikini":
								r.push(`被剃成莫西干头，头顶戴着金色发带。`);
								break;
							case "kitty lingerie":
								r.push(`剃成莫西干发型，头上戴着猫耳发箍。`);
								break;
							default:
								r.push(`剃成莫霍克发型。`);
						}
					}
					break;
				case "undercut":
					if (slave.hLength > 100) {
						switch (slave.clothes) {
							case "restrictive latex":
							case "a latex catsuit":
								r.push(`在 ${his} 的后脑处留出一道空隙，让它能够散落并披泻到 ${his} 的背上。`);
								break;
							case "Western clothing":
								r.push(`剃了一侧的头发，露出 ${his} 牛仔帽，头发从 ${his} 的脸庞垂下，一直垂到 ${his} 的胸部。`);
								break;
							case "a Santa dress":
								r.push(`在${his}的节日帽子下，一边被剃光，另一边的头发流过${his}的脸，一直垂到${his}的乳房处。`);
								break;
							case "body oil":
							case "a huipil":
							case "a kimono":
								r.push(`一侧剃青，留着极长的侧削发，发间编着许多小象牙护符。`);
								break;
							case "a slutty qipao":
								r.push(`一侧剃青，留着极长的侧削发，发间编着许多中国传统铜钱。`);
								break;
							case "battledress":
								r.push(`一侧剃青，留着极长的侧削发，并做了硬化定型，以免妨碍${his}。`);
								break;
							case "harem gauze":
								r.push(`一侧剃青，留着极长的侧削发，发间编着许多小金铃。`);
								break;
							case "a fallen nuns habit":
								r.push(`一侧剃青，留着极长的侧削发，上面挂着许多小银十字架。`);
								break;
							case "a chattel habit":
								r.push(`剃向一侧，从${his}的兜帽下垂落，还编入了许多淫秽形状的小金饰。`);
								break;
							case "a penitent nuns habit":
								r.push(`被剃向一侧，留成极长的铲青发型，被超长法衣得体地遮住。`);
								break;
							case "a schoolgirl outfit":
								r.push(`一侧剃青，留着极长的侧削发，发间编着许多浅色小蝴蝶结。`);
								break;
							case "a slutty maid outfit":
							case "a nice maid outfit":
								r.push(`一侧剃青，留着极长的侧削发，发间编着许多小黑蝴蝶结。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`剃向一侧，形成极长的侧削发型，藏在${his}的面纱下。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`剃向一侧，形成极长的侧削发型，藏在${his}的兜帽下。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`剃向一侧，留着极长的侧剃发，用几个结实的发夹别住，不让头发挡住${his}的脸。`);
								break;
							case "a hanbok":
							case "a one-piece swimsuit":
								r.push(`剃向一侧，留着极长的侧剃发，用几个朴素的发夹别住，不让头发挡住${his}的脸。`);
								break;
							case "a gothic lolita dress":
								r.push(`一侧剃光，留着极长的侧削发型，用深色发带将头发拢起，不遮住${his}的脸。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`剃向一侧，留着极长的侧剃发，用几个可爱的发夹别住，不让头发挡住${his}的脸。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`剃向一侧，留着极长的侧剃发，用几个运动风发夹别住，不让头发挡住${his}的脸。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`剃向一侧，留着极长的侧剃发，用几个黑色发卡别住，不让头发挡住${his}的脸。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`剃向一侧，留着极长的侧剃发，用几个黑色发夹别住，不让头发挡住${his}的脸。`);
								break;
							case "a skimpy loincloth":
								r.push(`剃向一侧，留着极长的侧剃发，用几根骨制发簪别住，不让头发挡住${his}的脸。`);
								break;
							case "kitty lingerie":
								r.push(`在${his}头顶被剃向一侧，并从一侧华丽地垂落而下，头上还戴着一个猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`被剃向一侧，华丽地垂落在一侧，并用几个心形发夹挡在${his}脸外。`);
								break;
							default:
								r.push(`一侧被剃成一个长长的 undercut，垂落到 ${his} 的乳房下方。`);
						}
					} else if (slave.hLength > 30) {
						switch (slave.clothes) {
							case "restrictive latex":
							case "a latex catsuit":
								r.push(`在 ${his} 后脑留有一道缝隙，好让它顺着 ${his} 的背部滑落。`);
								break;
							case "Western clothing":
								r.push(`在${his}牛仔帽下把一侧剃青，但有一侧头发一直垂到${his}脖颈。`);
								break;
							case "a Santa dress":
								r.push(`在${his}节日帽下把一侧剃青，但有一侧头发一直垂到${his}脖颈。`);
								break;
							case "body oil":
							case "a huipil":
								r.push(`被剃成一条烫卷的发束，垂落在${his}背后。`);
								break;
							case "a kimono":
							case "a long qipao":
								r.push(`剃成长而飘逸的铲青发型，其中编入了小巧的象牙护符。`);
								break;
							case "a slutty qipao":
								r.push(`剃成长而飘逸的铲青发型，其中编入了中国传统铜钱。`);
								break;
							case "battledress":
							case "a military uniform":
							case "a schutzstaffel uniform":
							case "a slutty schutzstaffel uniform":
							case "a red army uniform":
							case "a mounty outfit":
							case "battlearmor":
							case "a confederate army uniform":
								r.push(`剃成飘逸的长版铲青发型。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下。`);
								break;
							case "harem gauze":
								r.push(`剃成长而飘逸的铲青发型，其中编入了小金铃铛。`);
								break;
							case "a fallen nuns habit":
								r.push(`剃成长而飘逸的铲青发型，上面挂着小小的银十字架。`);
								break;
							case "a chattel habit":
								r.push(`剃成长而飘逸的侧削发式，从${his}的兜帽下探出，还编入了若干淫秽形状的小金饰。`);
								break;
							case "a penitent nuns habit":
								r.push(`被剃成飘逸修长的削边发型，被宽松的白袍得体地遮盖着。`);
								break;
							case "a schoolgirl outfit":
							case "lederhosen":
							case "a dirndl":
							case "a biyelgee costume":
								r.push(`剃成长而飘逸的铲青发型，其中编入了小巧的粉彩蝴蝶结。`);
								break;
							case "a slutty maid outfit":
							case "a nice maid outfit":
								r.push(`剃成长而飘逸的铲青发型，其中编入了小小的黑蝴蝶结。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`剃成长而飘逸的铲青发型，藏在${his}头巾下。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`被剃成长而飘逸的底层剃发型，藏在${his}兜帽下。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`剃成飘逸的长款侧削发，用几个结实的发夹把头发从${his}脸前固定住。`);
								break;
							case "a hanbok":
								r.push(`被剃成长而飘逸的铲青发型，垂落在${his}的后背上，在风中自由地沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`被剃成飘逸的长款铲青发型，并用几个简单的发夹固定住，不让头发遮住${his}的脸。`);
								break;
							case "a gothic lolita dress":
								r.push(`剃成飘逸的长款侧削发，用深色发箍把头发从${his}脸前固定住。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`被剃成飘逸的长款底层铲青发型，并用几个可爱的发夹将头发固定在${his}脸侧之外。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`剃成了长而飘逸的侧削发型，并用几枚运动风发夹将头发固定在${his}的脸侧之外。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`剃成长长的飘逸铲青发型，用几个黑色发簪别住，不让头发挡住${his}的脸。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`剃成长长的飘逸铲青发型，用几个黑色发夹别住，不让头发挡住${his}的脸。`);
								break;
							case "a skimpy loincloth":
								r.push(`剃成长长的飘逸铲青发型，用几个骨制发簪别住，不让头发挡住${his}的脸。`);
								break;
							case "kitty lingerie":
								r.push(`剃成长而飘逸的铲青发型，头顶戴着猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`两侧剃短，顶部留成长而飘逸的铲青发型，还用几个心形发夹将头发别开，不让它遮住${his}的脸。`);
								break;
							default:
								r.push(`被剃向一侧，另一半垂到${his}脖颈。`);
						}
					} else if (slave.hLength > 10) {
						switch (slave.clothes) {
							case "restrictive latex":
							case "a latex catsuit":
								r.push(`被紧紧塞在${his}乳胶头套下。`);
								break;
							case "Western clothing":
								r.push(`在${his}牛仔帽下剃向一侧，未剃的一侧只露出极其细微的一丝${his}头发。`);
								break;
							case "a Santa dress":
								r.push(`在${his}节庆帽下剃向一侧，未剃的一侧只露出极其细微的一丝${his}头发。`);
								break;
							case "body oil":
							case "a huipil":
							case "a kimono":
							case "a long qipao":
								r.push(`剃向一侧，形成飘逸的侧削发型，里面编着小象牙护符。`);
								break;
							case "a slutty qipao":
								r.push(`剃向一侧，形成飘逸的侧削发型，里面编着中国传统铜钱。`);
								break;
							case "battledress":
							case "a military uniform":
							case "a schutzstaffel uniform":
							case "a slutty schutzstaffel uniform":
							case "a red army uniform":
							case "a mounty outfit":
							case "battlearmor":
							case "a confederate army uniform":
								r.push(`被剃向一侧，削边短发与${his}盔甲相擦。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下。`);
								break;
							case "harem gauze":
								r.push(`剃向一侧，形成飘逸的侧削发型，里面编着小金铃。`);
								break;
							case "a fallen nuns habit":
								r.push(`剃向一侧，形成飘逸的侧削发型，上面挂着小银十字架。`);
								break;
							case "a chattel habit":
								r.push(`剃向一侧，里面编入小巧的金色淫靡形状饰物。`);
								break;
							case "a penitent nuns habit":
								r.push(`被剃向一侧，呈飘逸的铲青发型，被${his}的罩衣得体地遮住。`);
								break;
							case "a schoolgirl outfit":
							case "lederhosen":
							case "a dirndl":
							case "a biyelgee costume":
							case "striped panties":
								r.push(`剃向一侧，形成飘逸的侧削发型，里面编着粉彩色小蝴蝶结。`);
								break;
							case "a slutty maid outfit":
							case "a nice maid outfit":
								r.push(`剃向一侧，形成飘逸的侧削发型，里面编着小黑蝴蝶结。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`剃向一侧，形成飘逸的侧削发型，藏在${his}的头部遮盖物下。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`被剃向一侧，呈飘逸的铲青发型，藏在${his}的兜帽下。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`被剃向一侧，并用几根结实的发夹固定住以免挡住${his}的脸。`);
								break;
							case "a hanbok":
							case "a one-piece swimsuit":
								r.push(`被剃向一侧，用几个简单的发夹别住，不让头发挡住${his}的脸。`);
								break;
							case "a gothic lolita dress":
								r.push(`被剃向一侧，并用深色发带固定住以免挡住${his}的脸。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`被剃向一侧，用几个可爱的发夹别住，不让头发挡住${his}的脸。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`被剃向一侧，用几个运动风发夹别住，不让头发挡住${his}的脸。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`被剃向一侧，用几根黑色发簪别住，不让头发挡住${his}的脸。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`被剃向一侧，用几个黑色小发夹别住，不让头发挡住${his}的脸。`);
								break;
							case "a skimpy loincloth":
								r.push(`被剃向一侧，用几根骨簪别住，不让头发挡住${his}的脸。`);
								break;
							case "kitty lingerie":
								r.push(`剃向一侧，头顶戴着猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`被剃向一侧，用几个心形发夹别住，不让头发挡住${his}的脸。`);
								break;
							default:
								r.push(`被剃向一侧，另一半恰好垂过一只眼睛。`);
						}
					} else {
						switch (slave.clothes) {
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`被${his}朴素的衣着完全遮住。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`完全被${his}兜帽遮住。`);
								break;
							case "a scalemail bikini":
								r.push(`剃向一侧，形成精灵式侧削短发，顶部戴着金色发带。`);
								break;
							case "kitty lingerie":
								r.push(`被剃向一侧，做成精灵般的铲青短发，配着一个可爱的猫耳发箍。`);
								break;
							default:
								r.push(`一侧剃短，呈精灵般的侧削短发。`);
						}
					}
					break;
				case "bangs":
					if (slave.hLength > 100) {
						switch (slave.clothes) {
							case "restrictive latex":
							case "a latex catsuit":
								r.push(`在 ${his} 后脑留有一道缝隙，好让它顺着 ${his} 的背部滑落。`);
								break;
							case "a courtesan dress":
								r.push(`齐整地剪过${his}的脸，遮住了${his}的双眼。`);
								break;
							case "a penitent nuns habit":
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`在${his}脸前剪成齐平，${his}的齐刘海从${his}的头巾下遮住${his}的眼睛。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`在${his}脸前剪齐，${his}齐刘海从${his}头罩下遮住${his}眼睛。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下，不过${his}的齐刘海严重限制了${his}的视野。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`齐整地横剪过${his}的脸，遮住${his}的眼睛，头顶戴着传统的白色护士头带，上面有红十字。`);
								break;
							case "Western clothing":
								r.push(`平直地剪过${his}脸庞，遮住${his}双眼，头戴一顶牛仔帽。`);
								break;
							case "a Santa dress":
								r.push(`平直地剪过${his}脸庞，遮住${his}双眼，头戴一顶节日帽。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "attractive lingerie":
							case "attractive lingerie for a pregnant woman":
								r.push(`平直地剪到${his}的脸前，遮住了${his}的眼睛，耳后还别着一朵花：`);
								r.push(App.Desc.flower(slave));
								break;
							case "kitty lingerie":
								r.push(`在${his}脸前剪齐，遮住${his}的眼睛，头顶戴着一条可爱的猫耳发带。`);
								break;
							default:
								r.push(`齐平地垂在${his}脸前，遮住了${his}的眼睛。`);
						}
					} else if (slave.hLength > 30) {
						switch (slave.clothes) {
							case "restrictive latex":
							case "a latex catsuit":
								r.push(`在 ${his} 后脑留有一道缝隙，好让它顺着 ${his} 的背部滑落。`);
								break;
							case "a courtesan dress":
								r.push(`剪成齐平的直发，横在${his}的脸上，部分遮住了${his}的眼睛。`);
								break;
							case "a penitent nuns habit":
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`平直地剪过${his}脸庞，从${his}头巾下部分遮住${his}双眼。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`齐平地横切过${his}脸庞，在${his}头罩下部分遮住了${his}的眼睛。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下，不过${his}的齐刘海略微限制了${his}的视野。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`平直地剪过${his}的脸，部分遮住${his}的眼睛，并配有传统的白色护士头带和红十字。`);
								break;
							case "Western clothing":
								r.push(`平齐地剪到${his}脸颊处，半遮着${his}的眼睛，头顶戴着一顶牛仔帽。`);
								break;
							case "a Santa dress":
								r.push(`平齐地剪到${his}脸颊处，半遮着${his}的眼睛，头顶戴着一顶节日帽。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "attractive lingerie":
							case "attractive lingerie for a pregnant woman":
								r.push(`平齐地剪过${his}的脸，部分遮住${his}的眼睛，一只耳后还别着一朵花：`);
								r.push(App.Desc.flower(slave));
								break;
							case "kitty lingerie":
								r.push(`平直地剪到${his}的脸前，半遮着${his}的眼睛，头上还戴着一条可爱的猫耳发带。`);
								break;
							default:
								r.push(`齐平地剪过${his}的脸，半遮住${his}的双眼。`);
						}
					} else if (slave.hLength > 10) {
						switch (slave.clothes) {
							case "restrictive latex":
							case "a latex catsuit":
								r.push(`正好藏在 ${his} 的包皮下。`);
								break;
							case "a courtesan dress":
								r.push(`在${his}眉毛上方齐平地剪着。`);
								break;
							case "a penitent nuns habit":
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`齐平地剪在${his}眉毛上方，几乎无法被${his}头巾遮住。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`齐平地剪在${his}眉毛上方，从${his}兜帽下探出来。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`在${his}眉毛上方齐平剪短，大部分被一条带红十字的传统白色护士头带遮住。`);
								break;
							case "Western clothing":
								r.push(`齐平地剪在${his}眉毛上方，大部分被牛仔帽遮住。`);
								break;
							case "a Santa dress":
								r.push(`在${his}的眉毛正上方齐平剪断，头顶戴着一顶节日帽。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "attractive lingerie":
							case "attractive lingerie for a pregnant woman":
								r.push(`平直地剪到${his}眉毛上方，一只耳后还别着一朵花：`);
								r.push(App.Desc.flower(slave));
								break;
							case "kitty lingerie":
								r.push(`齐平地剪到${his}眉毛上方，头上戴着一个可爱的猫耳发箍。`);
								break;
							default:
								r.push(`齐平地剪在${his}眉毛正上方。`);
						}
					} else {
						switch (slave.clothes) {
							case "a courtesan dress":
								r.push(`在${his}额头上齐平地横剪着。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`被${his}朴素的衣着完全遮住。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`完全被${his}兜帽遮住。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`平齐地剪到${his}的额头，头上戴着传统的白色护士头带，配有红十字。`);
								break;
							case "Western clothing":
								r.push(`齐平地剪过${his}前额，从${his}牛仔帽下探出。`);
								break;
							case "a Santa dress":
								r.push(`在${his}额头上横向割开，上面戴着一顶节日帽子。`);
								break;
							case "a scalemail bikini":
								r.push(`在${his}前额处齐平切断，顶部系着一条金色发带。`);
								break;
							case "kitty lingerie":
								r.push(`齐平地横切过${his}额头，头上戴着一个可爱的猫耳发箍。`);
								break;
							default:
								r.push(`被笔直地横切过${his}的额头。`);
						}
					}
					break;
				case "hime":
					if (slave.hLength > 100) {
						switch (slave.clothes) {
							case "a slutty qipao":
								r.push(`以姬发式垂落在${his}的背上，两侧鬓发及肩，各处点缀着小银符。`);
								break;
							case "restrictive latex":
								r.push(`在 ${his} 的后脑处留出一道空隙，让它能够散落并披泻到 ${his} 的背上。`);
								break;
							case "harem gauze":
								r.push(`以公主切发型垂落在${his}背上，两侧是齐肩的侧发，罩着薄薄的发网。`);
								break;
							case "a halter top dress":
							case "a ball gown":
							case "an evening dress":
								r.push(`以姬发式垂落在${his}裸露的背上，两侧发鬓长及肩头。`);
								break;
							case "a courtesan dress":
								r.push(`以姬发式垂落在${his}背后，两侧鬓发长及肩。`);
								break;
							case "a bimbo outfit":
								r.push(`以公主切发型垂落在${his}的背上，两侧发束及肩，并用几个心形发夹别开，不遮住${his}的脸。`);
								break;
							case "a kimono":
							case "a long qipao":
								r.push(`优雅地垂落至${his}背后，剪成公主切，两侧鬓发及肩，用一组象牙发簪妥帖地固定住。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
							case "a penitent nuns habit":
							case "a fallen nuns habit":
							case "a chattel habit":
								r.push(`在${his}朴素的头巾下看不见。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`在${his}兜帽下看不见。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`呈姬发式垂落在${his}背后，两侧鬓发及肩，并用两枚结实的发簪别住，不让头发遮住${his}的脸。`);
								break;
							case "a hanbok":
								r.push(`以姬发式垂落至${his}背后，两侧鬓发及肩，在风中自由飘拂。`);
								break;
							case "a one-piece swimsuit":
								r.push(`呈姬发式垂落在${his}背后，两侧鬓发及肩，并用两枚朴素的发夹别住，不让头发遮住${his}的脸。`);
								break;
							case "a gothic lolita dress":
								r.push(`如姬发式般垂落在${his}背后，两侧发束及肩，并用深色发带将头发拢离${his}的脸。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "pasties":
							case "a slutty magical girl costume":
								r.push(`呈姬发式垂落在${his}背后，两侧鬓发及肩，并用两枚可爱的发簪别住，不让头发遮住${his}的脸。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`呈姬发式垂落在${his}背后，两侧鬓发及肩，并用两枚运动风发簪别住，不让头发遮住${his}的脸。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`呈姬发式垂落在${his}背后，两侧鬓发及肩，并用两枚黑色发簪别住，不让头发遮住${his}的脸。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`呈姬发式垂落在${his}背后，两侧鬓发及肩，并用两枚黑色发夹别住，不让头发遮住${his}的脸。`);
								break;
							case "a skimpy loincloth":
								r.push(`呈姬发式垂落在${his}背后，两侧鬓发及肩，并用两枚骨簪别住，不让头发遮住${his}的脸。`);
								break;
							case "a slutty maid outfit":
							case "a nice maid outfit":
								r.push(`如瀑布般垂落在${his}背上，梳着公主切，齐肩的侧发上点缀着小巧的黑色蝴蝶结。`);
								break;
							case "conservative clothing":
							case "nice business attire":
								r.push(`呈姬发式垂落在${his}背后，两侧鬓发及肩，并用两枚朴素的发夹别住，不让头发遮住${his}的脸。`);
								break;
							case "slutty business attire":
								r.push(`以公主切发型垂落在${his}的背上，两侧发束及肩，并用几个俗艳的金色发夹别开，不遮住${his}的脸。`);
								break;
							case "battledress":
							case "a military uniform":
							case "a schutzstaffel uniform":
							case "a slutty schutzstaffel uniform":
							case "a red army uniform":
							case "battlearmor":
							case "a mounty outfit":
							case "a confederate army uniform":
								r.push(`呈姬发式垂落在${his}背后，两侧鬓发及肩，并用两枚结实的发簪别住，不让头发遮住${his}的脸。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下。`);
								break;
							case "a schoolgirl outfit":
							case "lederhosen":
							case "a dirndl":
							case "a biyelgee costume":
							case "striped panties":
								r.push(`如姬发式般垂落在${his}背后，两侧发束及肩，并用浅色发带将头发拢离${his}的脸。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`以姬发式垂落至${his}背后，两侧留着及肩的侧发，头顶戴着传统的白色护士头带，上面有红十字。`);
								break;
							case "Western clothing":
								r.push(`以姬发式垂落至${his}背后，两侧鬓发及肩，头顶戴着一顶牛仔帽。`);
								break;
							case "a Santa dress":
								r.push(`以姬发式垂落至${his}背后，两侧鬓发及肩，头顶戴着一顶节日帽。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "attractive lingerie":
							case "attractive lingerie for a pregnant woman":
								r.push(`以姬发式垂落在${his}的背上，两侧鬓发及肩，一只耳后别着一朵花作为点缀：`);
								r.push(App.Desc.flower(slave));
								break;
							case "a scalemail bikini":
								r.push(`以姬发式垂落在 ${his} 背上，两侧鬓发及肩，头顶戴着一条金色发带。`);
								break;
							case "kitty lingerie":
								r.push(`以姬发式垂落在${his}的背上，两侧鬓发及肩，头顶戴着猫耳发箍。`);
								break;
							default:
								r.push(`以姬发式垂落在${his}背后，两侧鬓发长及肩。`);
						}
					} else if (slave.hLength > 30) {
						switch (slave.clothes) {
							case "a slutty qipao":
								r.push(`顺着 ${his} 的后背垂下，公主切发型，两侧鬓发齐颊，其间点缀着零星的银色小符饰。`);
								break;
							case "restrictive latex":
							case "a latex catsuit":
								r.push(`在 ${his} 后脑留有一道缝隙，好让它顺着 ${his} 的背部滑落。`);
								break;
							case "harem gauze":
								r.push(`呈公主切发型垂落在${his}背后，两侧是及颊的鬓发，罩着薄薄的发网。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`以公主切发型垂落在${his}裸露的背上，两侧的鬓发长及脸颊。`);
								break;
							case "a courtesan dress":
								r.push(`以公主切发型和及颊侧发垂落在${his}的背上。`);
								break;
							case "a bimbo outfit":
								r.push(`以公主切发型垂落在${his}的背上，两侧发束及颊，并用几个心形发夹别开，不遮住${his}的脸。`);
								break;
							case "a kimono":
							case "a long qipao":
								r.push(`以公主切发型优雅地垂落在${his}的背上，颊侧留有及颊的侧发，并由一组象牙发簪妥帖固定。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
							case "a penitent nuns habit":
							case "a fallen nuns habit":
							case "a chattel habit":
								r.push(`在${his}朴素的头巾下看不见。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`在${his}兜帽下看不见。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`以姬发式垂落在${his}背后，两侧有及颊的鬓发，用一对结实的发针别在${his}脸外。`);
								break;
							case "a hanbok":
								r.push(`呈公主切发型垂落在${his}背后，两侧是及颊的鬓发，在风中自由飘动。`);
								break;
							case "a one-piece swimsuit":
								r.push(`以姬发式垂落在${his}背后，两侧有及颊的鬓发，用一对简约发夹别在${his}脸外。`);
								break;
							case "a gothic lolita dress":
								r.push(`以姬发式沿着${his}背部垂下，两侧留有及颊的鬓发，并用深色发带将头发束离${his}的脸。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`以姬发式垂落在${his}背后，两侧有及颊的鬓发，用一对可爱的发针别在${his}脸外。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`以姬发式垂落在${his}背后，两侧有及颊的鬓发，用一对运动风发针别在${his}脸外。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`以姬发式垂落在${his}背后，两侧有及颊的鬓发，用一对黑色发针别在${his}脸外。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`以姬发式垂落在${his}背后，两侧有及颊的鬓发，用一对黑色发夹别在${his}脸外。`);
								break;
							case "a skimpy loincloth":
								r.push(`以姬发式垂落在${his}背后，两侧有及颊的鬓发，用一对骨制发针别在${his}脸外。`);
								break;
							case "a slutty maid outfit":
							case "a nice maid outfit":
								r.push(`以公主切发型垂落在${his}背后，及颊的侧发上装饰着小黑蝴蝶结。`);
								break;
							case "conservative clothing":
							case "nice business attire":
								r.push(`以姬发式垂落在${his}背后，两侧有及颊的鬓发，用一对简约发夹别在${his}脸外。`);
								break;
							case "slutty business attire":
								r.push(`以公主切发型垂落在${his}的背上，两侧发束及颊，并用几个俗艳的金色发夹别开，不遮住${his}的脸。`);
								break;
							case "battledress":
							case "a military uniform":
							case "a schutzstaffel uniform":
							case "a slutty schutzstaffel uniform":
							case "a red army uniform":
							case "battlearmor":
							case "a mounty outfit":
							case "a confederate army uniform":
								r.push(`以姬发式垂落在${his}背后，两侧有及颊的鬓发，用一对结实的发针别在${his}脸外。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下。`);
								break;
							case "a schoolgirl outfit":
							case "lederhosen":
							case "a dirndl":
							case "a biyelgee costume":
							case "striped panties":
								r.push(`垂落在 ${his} 背后的公主切发型，两侧鬓发长及脸颊，并用一条柔和色调的发带将头发挡在 ${his} 脸外。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`以姬发式垂落至${his}背后，两侧留着及肩的侧发，头顶戴着传统的白色护士头带，上面有红十字。`);
								break;
							case "Western clothing":
								r.push(`呈公主切发型垂落在${his}背后，两侧是及颊的鬓发，头戴牛仔帽。`);
								break;
							case "a Santa dress":
								r.push(`呈公主切发型垂落在${his}背后，两侧是及颊的鬓发，头戴节日帽。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "attractive lingerie":
							case "attractive lingerie for a pregnant woman":
								r.push(`顺着 ${his} 的后背垂下，公主切发型，两侧鬓发齐颊，一侧耳后还别着一朵花：`);
								r.push(App.Desc.flower(slave));
								break;
							case "a scalemail bikini":
								r.push(`以姬发式垂落至${his}背后，两侧鬓发长及脸颊，头顶戴着金色发带。`);
								break;
							case "kitty lingerie":
								r.push(`顺着 ${his} 的后背垂下，发型为公主切，两侧鬓发齐颊，头顶戴着猫耳发箍。`);
								break;
							default:
								r.push(`以公主切发型和及颊侧发垂落在${his}的背上。`);
						}
					} else if (slave.hLength > 10) {
						switch (slave.clothes) {
							case "a latex catsuit":
							case "restrictive latex":
								r.push(`被紧紧塞在${his}乳胶头套下。`);
								break;
							case "harem gauze":
								r.push(`被做成姬发式，两侧鬓发长及脸颊，罩着一层薄发网。`);
								break;
							case "a courtesan dress":
								r.push(`被精心梳理成一丝不苟的姬发式，两侧鬓发垂至脸颊。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
							case "a penitent nuns habit":
							case "a fallen nuns habit":
							case "a chattel habit":
								r.push(`在${his}朴素的头巾下看不见。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`在${his}兜帽下看不见。`);
								break;
							case "a gothic lolita dress":
								r.push(`用深色发箍把头发从${his}脸上拢开。`);
								break;
							case "a slutty maid outfit":
							case "a nice maid outfit":
								r.push(`被梳成姬发式，两侧鬓发齐颊，脑后点缀着一个小小的黑色蝴蝶结。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`被梳成姬发式，两侧鬓发及颊，头顶戴着传统的白色护士头带，上面还有红十字。`);
								break;
							case "Western clothing":
								r.push(`被做成姬发式，两侧鬓发长及脸颊，头戴一顶牛仔帽。`);
								break;
							case "a Santa dress":
								r.push(`被做成姬发式，两侧鬓发长及脸颊，戴着一顶节日帽。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "attractive lingerie":
							case "attractive lingerie for a pregnant woman":
								r.push(`被做成姬发式，两侧留有及颊的鬓发，一只耳朵后面还别着一朵花：`);
								r.push(App.Desc.flower(slave));
								break;
							case "a scalemail bikini":
								r.push(`被做成姬发式，两侧鬓发长及脸颊，戴着金色发带。`);
								break;
							case "kitty lingerie":
								r.push(`被做成姬发式，两侧留有及颊的鬓发，头顶戴着猫耳发箍。`);
								break;
							default:
								r.push(`被做成姬发式，两侧鬓发长及脸颊。`);
						}
					} else {
						switch (slave.clothes) {
							case "restrictive latex":
							case "a latex catsuit":
								r.push(`能塞进 ${his} 的乳胶头罩下。`);
								break;
							case "a courtesan dress":
								r.push(`被精心梳理成一丝不苟的姬发式，两侧鬓发垂至脸颊。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
							case "a penitent nuns habit":
							case "a fallen nuns habit":
							case "a chattel habit":
								r.push(`在${his}朴素的头巾下看不见。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`在${his}兜帽下看不见。`);
								break;
							case "Imperial Plate":
								r.push(`通常藏在${his}沉重的动力头盔下。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`被一条传统的白色护士发带遮住，配有红十字和及颊的侧发。`);
								break;
							case "Western clothing":
								r.push(`被牛仔帽遮住了。`);
								break;
							case "a Santa dress":
								r.push(`被做成姬发式，两侧鬓发长及脸颊，戴着一顶节日帽。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "attractive lingerie":
							case "attractive lingerie for a pregnant woman":
							case "a long qipao":
							case "a dirndl":
							case "lederhosen":
							case "a biyelgee costume":
							case "striped panties":
								r.push(`梳成姬发式，两侧垂着长及脸颊的鬓发，${he}的一只耳后别着一朵花：`);
								r.push(App.Desc.flower(slave));
								break;
							case "a scalemail bikini":
								r.push(`被做成姬发式，两侧鬓发长及脸颊，戴着金色发带。`);
								break;
							case "kitty lingerie":
								r.push(`被做成姬发式，两侧留有及颊的鬓发，头顶戴着猫耳发箍。`);
								break;
							default:
								r.push(`被做成姬发式，两侧鬓发长及脸颊。`);
						}
					}
					break;
				case "drills":
					if (slave.hLength > 100) {
						switch (slave.clothes) {
							case "chains":
								r.push(`被盘成巨大的发卷，用一串钢环固定住。`);
								break;
							case "a latex catsuit":
								r.push(`被盘成巨大的发卷，用乳胶发箍固定住。`);
								break;
							case "Western clothing":
								r.push(`被盘成巨大的发卷，从${his}牛仔帽下蓬涌而出。`);
								break;
							case "a Santa dress":
								r.push(`被盘成巨大的发卷，从${his}节日帽下蓬涌而出。`);
								break;
							case "body oil":
								r.push(`烫过，盘成巨大的发卷，用几根刺眼的80年代粉彩色发圈固定住。`);
								break;
							case "a slutty qipao":
								r.push(`盘成巨大的发卷，用刻有……图案的玉环固定。`);
								r.push(App.Desc.image(slave));
								break;
							case "spats and a tank top":
								r.push(`盘成巨大的发卷，并用发圈束住。`);
								break;
							case "a huipil":
								r.push(`盘成巨大的发卷，几乎遮住了${him}。`);
								break;
							case "a kimono":
								r.push(`盘成巨大的发卷，用刻有……图案的象牙梳固定。`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`盘成巨大的发卷，用皮革发带束住。`);
								break;
							case "shibari ropes":
								r.push(`盘成巨大的发髻，用绳子束住。`);
								break;
							case "restrictive latex":
								r.push(`从${his}乳胶头罩的两个孔中盘绕而出。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
								r.push(`被卷成巨大的发卷，并用带有塑料纽扣的发圈固定住，上面印着花哨的字样`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`盘成巨大的发卷，头顶戴着金色发带。`);
								break;
							case "battledress":
								r.push(`盘成巨大的发髻，用伞绳固定。`);
								break;
							case "harem gauze":
							case "striped panties":
								r.push(`被盘成巨大的发卷，缠着金线，几乎遮住${him}。`);
								break;
							case "a fallen nuns habit":
								r.push(`两团巨大的发卷从${his}的罩袍中亵渎地伸出，几乎遮住${him}。`);
								break;
							case "a chattel habit":
								r.push(`盘成巨大的发卷，从${his}兜帽下蓬涌而出。`);
								break;
							case "a penitent nuns habit":
								r.push(`盘成巨大的发卷，从${his}罩袍中蓬散出来。`);
								break;
							case "a ball gown":
							case "a halter top dress":
							case "an evening dress":
								r.push(`被盘成巨大而精致的发卷，垂落在${his}胸前。`);
								break;
							case "slutty business attire":
								r.push(`盘成巨大的发卷，饰有俗艳的金色饰球。`);
								break;
							case "nice business attire":
								r.push(`被盘成巨大的发卷，牢牢固定在${his}脑后，好让${he}办事时不受妨碍。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`盘成巨大的发卷，上面点缀着数十个小红十字。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`盘成巨大的发卷，从${his}朴素的衣着下蓬涌而出。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`盘成巨大的发卷，从${his}兜帽下蓬涌而出。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`被盘成巨大的发卷，用几根结实的发簪固定住。`);
								break;
							case "a hanbok":
								r.push(`盘成巨大的发卷，在风中自由弹跳。`);
								break;
							case "a one-piece swimsuit":
								r.push(`被盘成巨大的发卷，用几个朴素的发夹固定住。`);
								break;
							case "a gothic lolita dress":
								r.push(`被盘成巨大的发卷，用深色发带固定住。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`被盘成巨大的发卷，用几个可爱的发簪固定住。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`被盘成巨大的发卷，用几个运动风格的发簪固定住。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`被盘成巨大的发卷，用几根黑色发簪固定住。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`被盘成巨大的发卷，用几个黑色发夹固定住。`);
								break;
							case "a skimpy loincloth":
								r.push(`被盘成巨大的发卷，用几根骨簪固定住。`);
								break;
							case "kitty lingerie":
								r.push(`盘成巨大的发卷，几乎遮住${him}，头顶戴着猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`盘成巨大的发卷，用几个心形发夹固定。`);
								break;
							default:
								r.push(`盘成一对巨大的发髻。`);
						}
					} else if (slave.hLength > 30) {
						switch (slave.clothes) {
							case "chains":
								r.push(`盘成大卷，用钢环固定。`);
								break;
							case "a latex catsuit":
								r.push(`盘成大发卷，并用乳胶发圈固定。`);
								break;
							case "Western clothing":
								r.push(`盘成大发卷，从${his}牛仔帽下露出。`);
								break;
							case "a Santa dress":
								r.push(`盘成大发卷，从${his}节日帽下露出。`);
								break;
							case "body oil":
								r.push(`烫过，盘成大大的发卷，用难看的80年代柔粉色发圈固定。`);
								break;
							case "a slutty qipao":
								r.push(`被盘成大发卷，用刻有……图案的玉环固定`);
								r.push(App.Desc.image(slave));
								break;
							case "spats and a tank top":
								r.push(`盘成大发髻，用发圈固定。`);
								break;
							case "a huipil":
								r.push(`盘成大发卷，搭在${his}胸前。`);
								break;
							case "a kimono":
								r.push(`被盘成大发卷，用刻有……图案的象牙梳固定`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`盘成大卷，用皮革发带固定。`);
								break;
							case "shibari ropes":
								r.push(`盘成大卷，用绳索扎起。`);
								break;
							case "restrictive latex":
								r.push(`从${his}乳胶头罩的两个孔中盘绕而出。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
								r.push(`盘成大卷，用带塑料扣的发圈固定，上面有花哨的题字`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`盘成大发卷，头顶戴着金色发带。`);
								break;
							case "battledress":
								r.push(`盘成大发髻，用伞绳固定。`);
								break;
							case "harem gauze":
							case "striped panties":
								r.push(`盘成大卷，用金线缠绕。`);
								break;
							case "a fallen nuns habit":
								r.push(`盘成大发卷，亵渎般地从${his}白法衣下伸出。`);
								break;
							case "a chattel habit":
								r.push(`盘成大发卷，从${his}兜帽下流淌而出。`);
								break;
							case "a penitent nuns habit":
								r.push(`盘成大发卷，从${his}罩袍里散落出来。`);
								break;
							case "a halter top dress":
							case "a ball gown":
							case "an evening dress":
								r.push(`缠绕成大圈， resting atop ${his} 胸部。`);
								break;
							case "slutty business attire":
								r.push(`盘成大发卷，饰有俗艳的金色饰球。`);
								break;
							case "nice business attire":
								r.push(`被盘成粗大的发卷固定在${his}脑后，这样${he}处理事务时就不会碍事。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`盘成大发卷，点缀着小红色十字。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`盘成大发卷，从${his}朴素的衣着下探出。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`盘成大发卷，从${his}兜帽下探出。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`被盘成大卷，用几根结实的发夹固定住以免挡住${his}的脸。`);
								break;
							case "a hanbok":
								r.push(`被盘成大卷，垂落在${his}的背上，在风中自在地沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`被盘成大卷，用几枚简单的发夹固定住以免挡住${his}的脸。`);
								break;
							case "a gothic lolita dress":
								r.push(`盘成大发卷，用深色发带使其不挡${his}的脸。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`被盘成大卷，用几根可爱的发夹固定住以免挡住${his}的脸。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`被盘成大卷，用几根运动风发夹固定住以免挡住${his}的脸。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`被盘成大卷，用几根黑色发夹固定住以免挡住${his}的脸。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`留着长双马尾，用几个黑色小发夹把头发别住，不挡住${his}的脸。`);
								break;
							case "a skimpy loincloth":
								r.push(`被盘成大卷，用几根骨制发夹固定住以免挡住${his}的脸。`);
								break;
							case "kitty lingerie":
								r.push(`盘成大发卷，头顶戴着猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`被卷成大卷，用几个心形发夹挡在${his}脸外。`);
								break;
							default:
								r.push(`盘成一对大发髻。`);
						}
					} else if (slave.hLength > 10) {
						switch (slave.clothes) {
							case "conservative clothing":
								r.push(`用两根简单的发绳向后扎成短卷。`);
								break;
							case "chains":
								r.push(`梳成用钢环固定的短卷发。`);
								break;
							case "a latex catsuit":
								r.push(`被乳胶发箍束成相配的短卷发髻。`);
								break;
							case "Western clothing":
								r.push(`重新梳成短短的卷发，从${his}牛仔帽下伸出。`);
								break;
							case "a Santa dress":
								r.push(`重新梳成短短的卷发，从${his}节日帽下伸出。`);
								break;
							case "body oil":
								r.push(`烫成卷发，后部盘成卷，用80年代刺眼柔和色系的发圈固定。`);
								break;
							case "a slutty qipao":
								r.push(`又梳成了短卷发，由刻有图案的玉环固定`);
								r.push(App.Desc.image(slave));
								break;
							case "spats and a tank top":
								r.push(`重新梳成用发圈固定的短卷发。`);
								break;
							case "a huipil":
								r.push(`被拧成两个短卷，让${him}看起来像个小女孩。`);
								break;
							case "a kimono":
								r.push(`梳着短卷发，用雕有……图案的象牙梳固定`);
								r.push(App.Desc.image(slave));
								break;
							case "uncomfortable straps":
								r.push(`梳成用皮革发带固定的短卷发。`);
								break;
							case "shibari ropes":
								r.push(`重新梳成用绳子固定的短卷发。`);
								break;
							case "restrictive latex":
								r.push(`从${his}乳胶头罩的两个孔中盘绕而出。`);
								break;
							case "a string bikini":
							case "a nipple bikini":
							case "cutoffs and a t-shirt":
							case "a schoolgirl outfit":
							case "a slutty maid outfit":
								r.push(`梳成短发髻，用带塑料纽扣的发绳扎着，上面有俗气的字样`);
								r.push(App.Desc.inscrip(slave));
								break;
							case "a scalemail bikini":
								r.push(`梳着短螺旋卷，头上戴着金色发带。`);
								break;
							case "battledress":
								r.push(`留着用伞绳固定的短卷发。`);
								break;
							case "harem gauze":
							case "striped panties":
								r.push(`被金线缠成两个短卷。`);
								break;
							case "a fallen nuns habit":
								r.push(`以短卷发的形式亵渎地从${his}白法衣中伸出。`);
								break;
							case "a chattel habit":
								r.push(`梳成几个短卷，从${his}兜帽中逸出。`);
								break;
							case "a penitent nuns habit":
								r.push(`梳着短螺旋卷，从${his}白法衣里垂落出来。`);
								break;
							case "slutty business attire":
								r.push(`用俗艳的金扣束成短卷髻。`);
								break;
							case "nice business attire":
								r.push(`被盘成短短的卷，好让${he}办事时头发不会碍事。`);
								break;
							case "a slutty nurse outfit":
							case "a nice nurse outfit":
								r.push(`用印着小红十字的白色布带束成短卷发髻。`);
								break;
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`梳成两个短发髻，但被${his}朴素的衣着遮住了。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`扎成一对短卷髻，但被${his}头罩遮住了。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`留着短卷发，用一对结实的发夹别住，不让头发遮住${his}的脸。`);
								break;
							case "a hanbok":
								r.push(`盘成短卷，垂落在${his}背上，在风中自由地沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`梳着短卷发，用几个简单的发夹把头发固定在${his}脸旁。`);
								break;
							case "a gothic lolita dress":
								r.push(`留着短卷发，用深色发箍把头发拢住，不让它遮住${his}的脸。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`梳着短卷发，用几个可爱的发夹把头发固定在${his}脸旁。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`梳着短卷发，用几个运动风发夹把头发固定在${his}脸旁。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`梳着短卷发，用几个黑色发针把头发固定在${his}脸旁。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`梳着短卷发，用几个黑色发夹把头发固定在${his}脸旁。`);
								break;
							case "a skimpy loincloth":
								r.push(`梳着短卷发，用几个骨质发针把头发固定在${his}脸旁。`);
								break;
							case "kitty lingerie":
								r.push(`留着短卷发，头上戴着猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`留着短卷发，用心形发夹固定。`);
								break;
							default:
								r.push(`扎着一对短卷发髻。`);
						}
					} else {
						switch (slave.clothes) {
							case "a burkini":
							case "a burqa":
							case "a hijab and abaya":
							case "a hijab and blouse":
							case "a niqab and abaya":
								r.push(`被${his}的朴素衣着遮掩。`);
								break;
							case "a klan robe":
							case "a slutty klan robe":
								r.push(`被 ${his} 的兜帽遮住。`);
								break;
							case "a police uniform":
							case "overalls":
							case "overalls and flannel":
								r.push(`用两根结实的发簪把头发从${his}脸上别开。`);
								break;
							case "a hanbok":
								r.push(`顺着 ${his} 的背部流下，在风中自由地沙沙作响。`);
								break;
							case "a one-piece swimsuit":
								r.push(`用两个简单的发夹把头发从${his}脸上别开。`);
								break;
							case "a gothic lolita dress":
								r.push(`用深色发箍把头发从${his}脸上拢开。`);
								break;
							case "a bra":
							case "a button-up shirt":
							case "a sweater":
							case "a striped bra":
							case "striped underwear":
							case "a sweater and panties":
							case "a t-shirt":
							case "an oversized t-shirt and boyshorts":
							case "an oversized t-shirt":
							case "a t-shirt and jeans":
							case "boyshorts":
							case "cutoffs":
							case "panties":
							case "a t-shirt and panties":
							case "panties and pasties":
							case "pasties":
							case "a sweater and cutoffs":
							case "a button-up shirt and panties":
							case "a slutty magical girl costume":
								r.push(`用两根可爱的发夹把头发从${his}脸上别开。`);
								break;
							case "a sports bra":
							case "sport shorts and a t-shirt":
							case "sport shorts and a sports bra":
							case "sport shorts":
								r.push(`用两根运动风发簪把头发从${his}脸上别开。`);
								break;
							case "a tube top and thong":
							case "a tank-top":
							case "a thong":
							case "a tube top":
							case "a tank-top and panties":
							case "a t-shirt and thong":
							case "leather pants and pasties":
							case "leather pants":
							case "jeans":
							case "leather pants and a tube top":
								r.push(`用两根黑色发簪把头发从${his}脸上别开。`);
								break;
							case "a nice pony outfit":
							case "a slutty pony outfit":
								r.push(`用两个黑色发夹把头发从${his}脸上别开。`);
								break;
							case "a skimpy loincloth":
								r.push(`用两根骨制发簪把头发从${his}脸上别开。`);
								break;
							case "a scalemail bikini":
							case "striped panties":
								r.push(`向后梳起，头上戴着金色发带。`);
								break;
							case "kitty lingerie":
								r.push(`向后梳拢，戴着猫耳发箍。`);
								break;
							case "a bimbo outfit":
								r.push(`被几个心形小发夹别在${his}脸旁。`);
								break;
							default:
								r.push(`太短，无法梳成像样的双尾，所以只是简单地往后梳。`);
						}
					}
					break;
				case "bald":
					r.push(`is completely bald.`);
			}
		}
	}
	return r.join(" ");
};
