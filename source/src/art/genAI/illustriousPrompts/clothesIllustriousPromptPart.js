// cSpell:ignore xxmaskedxx, nopussy, flaccidfutanarimix, micropp
App.Art.GenAI.Ill.ClothesPromptPart = class ClothesPromptPart extends App.Art.GenAI.PromptPart {
	/** @type {Record<FC.Clothes, {positive: string, negative: string}>} */
	static clothesPrompts = {
		"no clothing": {
			"positive": "nude",
			"negative": "",
		},
		"a Fuckdoll suit": {  // NG good gen requires LoRA, but below will work without LoRA as well
			"positive": "跪姿, 乳胶紧身衣, bdsm, 捆绑, 束缚, 全身, 被缚, 双臂被缚, 双腿被缚, 遮眼, 面具, 肛门开口, 阴部开口, 张嘴",
			"negative": "eyes, breasts",
		},
		"conservative clothing": {
			"positive": "black pants, white shirt",
			"negative": "",
		},
		"chains": {
			"positive": "被锁链束缚, 被锁链束缚的手腕, 脚踝镣铐, 手腕镣铐, 手铐, 双手并拢, 裸体,",
			"negative": "悬挂的手铐, 衣服, 牛仔裤, 内衣, 长裤, 短裤, 裙子, 内裤",
		},
		"Western clothing": {
			"positive": "cowboy hat, white shirt, tied shirt, jeans",
			"negative": "",
		},
		"body oil": {
			"positive": "nude, oiled, shiny skin",
			"negative": "",
		},
		"a toga": {
			"positive": "toga, linen clothing, gold belt, leather sandals",
			"negative": "",
		},
		"a huipil": {  // Doesn't work well
			"positive": "编织裹身上衣，彩色短斗篷，装饰腰带，流苏迷你裙，层叠手链，图案织物",
			"negative": "",
		},
		"a slutty qipao": {
			"positive": "china dress, breast cutout, short dress",
			"negative": "",
		},
		"a kimono": {
			"positive": "白色和服，长袖，长裙，凉鞋，白袜",
			"negative": "breasts, shoulder",
		},
		"spats and a tank top": {
			"positive": "bike shorts, tank top, spats \\(footwear\\)",
			"negative": "breasts",
		},
		"uncomfortable straps": {
			"positive": "nude, leather, harness, bondage",
			"negative": "",
		},
		"shibari ropes": {
			"positive": "nude, shibari, bondage, harness, thigh belt",
			"negative": "",
		},
		"restrictive latex": {
			"positive": "乳胶紧身衣，长袖，手套，露乳，胸部镂空，亮面衣物",
			"negative": "",
		},
		"a latex catsuit": {  // Doesn't work well
			"positive": "catsuit, latex",
			"negative": "breast cutout, breasts",
		},
		"attractive lingerie": {
			"positive": "$color pants, g-string, lace trim, $color bra",
			"negative": "clothes, jeans, pants",
		},
		"attractive lingerie for a pregnant woman": {  // Cupless part doesn't work well
			"positive": "棉质丁字裤、棉质胸罩、棉质长袜、无罩杯胸罩",
			"negative": "pants",
		},
		"kitty lingerie": {  // Broken for photorealistic models, probably works for anime models
			"positive": "kitty lingerie, cat lingerie, kawaii lingerie",
			"negative": "nude",
		},
		"a maternity dress": {
			"positive": "maternity dress, (short dress)",
			"negative": "胸部，胸部镂空，腹部镂空，长裙",
		},
		"stretch pants and a crop-top": {
			"positive": "crop top, leggings",
			"negative": "",
		},
		"a succubus outfit": {
			"positive": "魅魔服装、红色皮革束胸、红色皮革迷你裙、黑色恶魔角、黑色蕾丝长筒袜",
			"negative": "",
		},
		"a fallen nuns habit": {
			"positive": "乳胶迷你连衣裙，乳胶修女头纱，长款乳胶手套，十字护符，乳胶长袜，光泽表面，光泽乳胶质感，反光材质",
			"negative": "",
		},
		"a penitent nuns habit": {
			"positive": "长款粗麻连衣裙，长款粗麻袖，长款粗麻裙，米色修女头纱，绳腰带",
			"negative": "jeans, nude",
		},
		"a chattel habit": {
			"positive": "白色乳胶迷你连衣裙，白色乳胶修女头纱，长款乳胶手套，十字护符，金色腰带，乳胶长袜，透明衣物，光泽表面，光泽乳胶质感，反光材质",
			"negative": "",
		},
		"a nipple bikini": {
			"positive": "string bikini, micro bikini, $color bikini",
			"negative": "",
		},
		"a string bikini": {  // Cupless part doesn't work well
			"positive": "cupless bikini, string bikini, crotchless bikini, $color bikini",
			"negative": "",
		},
		"a scalemail bikini": {  // Doesn't work well
			"positive": "bikini armor, scale armor",
			"negative": "",
		},
		"striped panties": {
			"positive": "blue striped panties, bare breasts, topless",
			"negative": "",
		},
		"a cheerleader outfit": {
			"positive": "$彩色衣物，啦啦队服，短裙，露脐上衣，校徽",
			"negative": "(pom pom)",
		},
		"clubslut netting": {
			"positive": "see-through clothes, see-through cleavage, $彩色连体衣，渔网连体衣，开裆，渔网手套，渔网袜",
			"negative": "",
		},
		"cutoffs and a t-shirt": {
			"positive": "T恤、白衬衫、短热裤、短牛仔裤",
			"negative": "",
		},
		"slutty business attire": {
			"positive": "白色西装外套、白色半身裙、铅笔裙、超短裙、内裤、黑色内裤、深V领口",
			"negative": ""
		},
		"nice business attire": {
			"positive": "黑色西装外套、黑色半身裙、中长裙、铅笔裙",
			"negative": "(cleavage)",
		},
		"a ball gown": {
			"positive": "$color dress, $布料连衣裙、礼服长裙、长手套、长裙、抹胸",
			"negative": "",
		},
		"a slave gown": {
			"positive": "透明蕾丝连衣裙、透明衣物、脚链、长裙、抹胸",
			"negative": "",
		},
		"a halter top dress": {
			"positive": "$color $布料连衣裙、挂脖连衣裙、奢华连衣裙、露背连衣裙、长裙",
			"negative": "jeans, nude",
		},
		"an evening dress": {
			"positive": "$color $material evening gown, (medium dress)",
			"negative": "",
		},
		"a mini dress": {
			"positive": "$color $material short dress, strapless",
			"negative": "",
		},
		"a comfortable bodysuit": {
			"positive": "$colorLatex 乳胶紧身衣、露肩、长袖",
			"negative": "",
		},
		"a leotard": {
			"positive": "strapless leotard, $color leotard",
			"negative": "",
		},
		"a monokini": {
			"positive": `$color monokini, breasts out${V.aiAgeFilter ? "" : ", nipples"}`,
			"negative": "",
		},
		"an apron": {
			"positive": "naked apron, white apron, sideboob",
			"negative": "",
		},
		"overalls": {
			"positive": "naked overalls",
			"negative": "",
		},
		"overalls and flannel": {
			"positive": "naked overalls, flannel jacket",
			"negative": "",
		},
		"a cybersuit": {
			"positive": "cyberpunk, catsuit, $colorLatex bodysuit, full body",
			"negative": "",
		},
		"a tight Imperial bodysuit": {
			"positive": "赛博朋克、紧身连体衣、多功能腰带、护腕、装甲紧身衣、肩甲",
			"negative": "裸露双腿、裸露手臂、裸露肩膀、裸体",
		},
		"battlearmor": {
			"positive": "护甲、胸甲、腿甲、臂甲、臀甲、肩甲、装甲手套、装甲靴、高领、多功能腰带",
			"negative": "",
		},
		"Imperial Plate": {  // Doesn't work well
			"positive": "罗马盔甲, 盔甲, 胸甲, 腿甲, 臂甲, 胯甲, 肩甲, 盔甲手套, 盔甲靴, 高领, 多功能腰带",
			"negative": "",
		},
		"a bunny outfit": {
			"positive": "playboy bunny, rabbit ears, hairband, fishnets",
			"negative": "",
		},
		"a reverse bunny suit": {
			"positive": "花花公子兔女郎, 兔耳, 发带, 反穿兔女郎装, 露胸, 裆部敞开",
			"negative": "",
		},
		"a reverse bunny suit with pasties": {
			"positive": "花花公子兔女郎、兔耳、发箍、反向兔女郎装、乳贴、高开叉髋部",
			"negative": "",
		},
		"a slutty maid outfit": {
			"positive": "女仆围裙、女仆头饰、女仆、超短女仆装、白色内裤、胸口镂空",
			"negative": "",
		},
		"a nice maid outfit": {
			"positive": "女仆围裙、女仆头饰、女仆、方领、长裙、掀裙",
			"negative": "",
		},
		"a slutty nurse outfit": {
			"positive": "护士、护士帽、超短裙、白色乳胶连衣裙、内裤、胸口镂空",
			"negative": "",
		},
		"a nice nurse outfit": {
			"positive": "nurse, nurse cap, medical scrubs, pants",
			"negative": "",
		},
		"a dirndl": {
			"positive": "dirndl, frilled dress, floral print, corset",
			"negative": "",
		},
		"a long qipao": {
			"positive": "china dress, long dress",
			"negative": "",
		},
		"lederhosen": {
			"positive": "棕色麂皮皮短裤, 刺绣, 背带, 泡泡袖, 白色袖子, 方领",
			"negative": "",
		},
		"a biyelgee costume": {  // Doesn't work well
			"positive": "biyelgee服饰，高领，中长裙，丝绸上绣满繁复花纹，宽装饰腰带，长袖配华丽袖口，精巧纹样，带珠饰与布料点缀的传统头饰",
			"negative": "",
		},
		"a hanbok": {
			"positive": "hanbok, jeogori \\(clothes\\), 白色袖口，花卉刺绣，宽缎带，在前方整齐系好，白色布袜",
			"negative": "",
		},
		"a burkini": { // Doesn't work well
			"positive": "black burqa, burkini",
			"negative": "hair",
		},
		"a hijab and blouse": {
			"positive": "hijab, blouse, short sleeves, long skirt",
			"negative": "",
		},
		"a hijab and abaya": {
			"positive": "hijab, abaya",
			"negative": "",
		},
		"a niqab and abaya": {  // Doesn't work well
			"positive": "尼卡布，遮面，阿巴亚长袍，长裙，黑色连衣裙",
			"negative": "",
		},
		"a burqa": {  // Doesn't work well
			"positive": "罩袍, 穆斯林服饰, 嘴部面罩, 长裙, 黑色连衣裙",
			"negative": "",
		},
		"a police uniform": {
			"positive": "警服, 女警, 警帽, 夹克, 长裤, 多功能腰带, 枪套",
			"negative": "",
		},
		"a gothic lolita dress": {
			"positive": "洛丽塔时尚, 中长裙, 黑色连衣裙, 荷叶边连衣裙, 荷叶边袖, 方领",
			"negative": "",
		},
		"a one-piece swimsuit": {
			"positive": "one-piece swimsuit, high collar",
			"negative": "",
		},
		"a nice pony outfit": {
			"positive": "bdsm, bodysuit, horse mask, face mask",
			"negative": "nude"
		},
		"a slutty pony outfit": {
			"positive": "bdsm, bodysuit, horse mask, breasts out",
			"negative": "",
		},
		"a button-up shirt and panties": {
			"positive": "有领衬衫、宽松的衣服、过大的衣服、内裤、不穿裤子",
			"negative": "",
		},
		"a button-up shirt": {
			"positive": "有领衬衫、宽松的衣服、过大的衣服、不穿内裤、不穿裤子、下身赤裸、阴部",
			"negative": "jeans, pants, skirt, shorts",
		},
		"a sweater": {
			"positive": "毛衣、过大的衣服、下身赤裸、不穿内裤、不穿裤子",
			"negative": "jeans, pants, skirt, shorts",
		},
		"a t-shirt": {
			"positive": "T恤、过大的衣服、下身赤裸、不穿内裤、不穿裤子",
			"negative": "jeans, pants, skirt, shorts",
		},
		"a tank-top": {
			"positive": "tank top, bottomless, no panties, no pants",
			"negative": "jeans, pants, skirt, shorts",
		},
		"a tube top": {
			"positive": "tube top, bottomless, no panties, no pants",
			"negative": "牛仔裤、长裤、裙子、短裤、裸体",
		},
		"an oversized t-shirt": {
			"positive": "T恤、（超大号衣服）、下半身赤裸、不穿内裤、不穿裤子",
			"negative": "jeans, pants, skirt, shorts",
		},
		"a bra": {
			"positive": "bra, bottomless,(no panties), no pants",
			"negative": "jeans, pants, skirt, shorts",
		},
		"a sports bra": {
			"positive": "sports bra, bottomless,(no panties), no pants",
			"negative": "jeans, pants, skirt, shorts",
		},
		"a striped bra": {
			"positive": "striped bra, bottomless,(no panties), no pants",
			"negative": "jeans, pants, skirt, shorts",
		},
		"pasties": {  // Doesn't work well
			"positive": "pasties, bottomless,(no panties), no pants",
			"negative": "jeans, pants, skirt, shorts",
		},
		"a tube top and thong": {
			"positive": "tube top, thong",
			"negative": "jeans, pants, skirt, shorts",
		},
		"a sweater and panties": {
			"positive": "sweater, oversized clothes, panties",
			"negative": "jeans, pants, skirt, shorts",
		},
		"a tank-top and panties": {
			"positive": "tank top, thong",
			"negative": "jeans, pants, skirt, shorts",
		},
		"a t-shirt and thong": {
			"positive": "t-shirt, thong",
			"negative": "jeans, pants, skirt, shorts",
		},
		"an oversized t-shirt and boyshorts": {
			"positive": "t-shirt, oversized clothes, boyshort panties",
			"negative": "jeans, pants, skirt",
		},
		"sport shorts and a t-shirt": {
			"positive": "t-shirt, sports panties",
			"negative": "jeans, pants, skirt",
		},
		"sport shorts and a sports bra": {
			"positive": "sports bra, sports panties",
			"negative": "jeans, pants, skirt",
		},
		"a t-shirt and panties": {
			"positive": "t-shirt, panties",
			"negative": "jeans, pants, skirt, shorts",
		},
		"striped underwear": {
			"positive": "striped panties, striped bra",
			"negative": "jeans, pants, skirt, shorts",
		},
		"a thong": {
			"positive": "thong, topless",
			"negative": "jeans, pants, skirt, shorts",
		},
		"a skimpy loincloth": {
			"positive": "loincloth, topless",
			"negative": "jeans, pants, skirt, shorts",
		},
		"boyshorts": {
			"positive": "boyshort panties, topless",
			"negative": "jeans, pants, skirt",
		},
		"panties": {
			"positive": "panties, topless",
			"negative": "jeans, pants, skirt",
		},
		"panties and pasties": {  // Doesn't work well
			"positive": "panties, pasties",
			"negative": "jeans, pants, skirt",
		},
		"cutoffs": {
			"positive": "jean shorts, topless",
			"negative": "",
		},
		"sport shorts": {
			"positive": "sport shorts, topless",
			"negative": "jeans, pants, skirt",
		},
		"a sweater and cutoffs": {
			"positive": "sweater, jean shorts",
			"negative": "",
		},
		"leather pants and a tube top": {
			"positive": "leather pants, tube top, bare shoulders",
			"negative": "jeans, pants, skirt, shorts",
		},
		"a t-shirt and jeans": {
			"positive": "t-shirt, jeans",
			"negative": "",
		},
		"leather pants and pasties": {  // Doesn't work well
			"positive": "leather pants, pasties, topless",
			"negative": "jeans, pants, skirt, shorts",
		},
		"leather pants": {
			"positive": "leather pants, topless",
			"negative": "jeans, pants, skirt, shorts",
		},
		"jeans": {
			"positive": "jeans, topless",
			"negative": "",
		},
		"a military uniform": {
			"positive": "military uniform, shirt, necktie, miniskirt",
			"negative": "",
		},
		"a red army uniform": { // not red army, but soviet is at least close
			"positive": "苏联军装，军服，衬衫，领带，超短裙",
			"negative": "",
		},
		"battledress": {
			"positive": "军装夹克，迷彩夹克，迷彩裤，背心",
			"negative": "",
		},
		"a mounty outfit": {  // Doesn't work well
			"positive": "mounty, red military jacket, black pants",
			"negative": "jeans, shorts",
		},
		"harem gauze": {
			"positive": "面纱、腹链、后宫装、宽松衣物、透视衣物",
			"negative": "",
		},
		"slutty jewelry": {
			"positive": "裸体、华丽戒指、宝石、腹链、胸间链、臂环、金色头带",
			"negative": ""
		},
		"a Santa dress": {
			"positive": "santa costume, santa dress, medium dress, fur trim",
			"negative": ""
		},
		"a bimbo outfit": {
			"positive": "pink tube top, pink skirt, latex, (miniskirt)",
			"negative": "jeans, nude",
		},
		"a slutty outfit": {
			"positive": "(pink:1.1) 露脐上衣，粉色超短裙，内裤，紧身衣，露腰，肚脐",
			"negative": "jeans, nude",
		},
		"a courtesan dress": {
			"positive": "长裙、分层布料、束身衣、露肩、长袖、分离式袖子",
			"negative": "",
		},
		"a schoolgirl outfit": {
			"positive": "school uniform, skirt, pleated skirt, white blouse",
			"negative": "",
		},
		"a revealing schoolgirl outfit": {
			"positive": "校服、超短裙、白色内裤、百褶裙、白色衬衫、系结衬衫",
			"negative": "",
		},
		"a conservative schoolgirl outfit": {
			"positive": "school uniform, long pleated skirt, long-sleeved white blouse",
			"negative": "",
		},
		"petite admi outfit": {
			"positive": "pencil skirt, miniskirt, shirt, shirt tucked in",
			"negative": "nude",
		},
		"a superhero outfit": {
			"positive": "红蓝超人紧身衣，超人标志，红色披风，红色靴子，站立，双手叉腰",
			"negative": "",
		},
		"a cardigan": {
			"positive": "crop top, loose cardigan, leather pants",
			"negative": "",
		},
		"a streetwear outfit": {
			"positive": "渔网连裤袜，破损连裤袜，短款牛仔裙，露脐上衣，皮夹克",
			"negative": "",
		},
		"a country outfit": {
			"positive": "embroidered corset top, puffed sleeves, flower embroidery, flared folk skirt",
			"negative": "",
		},
		"a leather outfit": {
			"positive": "black leather corset, sleeveless, tight leather pants, leather bracer",
			"negative": "",
		},
		"a turtleneck and miniskirt": {
			"positive": "form-fitting turtleneck sweater, leather mini skirt",
			"negative": "",
		},
		"a red priestess outfit": {
			"positive": "深红色长袍，分离式袖子，长裙，骨质头饰，束腰，红宝石项链，蕾丝，祈祷",
			"negative": "",
		},
		"an eastern european outfit": {
			"positive": "embroidered blouse, corset, long floral skirt, floral crown",
			"negative": "",
		},
		"a samba outfit": {
			"positive": "狂欢节服装，华丽羽毛头饰，镶宝石比基尼，闪耀胸衣，串珠丁字裤，羽毛背部装饰，亮片，装饰臂环，闪烁质感",
			"negative": "",
		},
		"a tribal outfit": {
			"positive": "部落风服饰，珠饰挂脖上衣，装饰羽毛，羽毛头饰，皮革臂环，流苏迷你裙，皮革绑带，装饰图案，编织配饰，性感部落时尚",
			"negative": "",
		},
		"a tropical outfit": {
			"positive": "woven grass skirt, woven grass bra top, flower lei, decorative arm bands",
			"negative": "",
		},
		"a valkyrie outfit": {
			"positive": "毛边皮革束身衣，金属点缀，金属护腕，迷你裙，毛皮大衣，编织发饰，战士的优雅，女武神",
			"negative": "",
		},
		"a baroque dress": {
			"positive": "$彩色衬裙巴洛克长裙，长裙，方领",
			"negative": "",
		},
		"a cocktail dress": {
			"positive": "$彩色荷叶边鸡尾酒裙，中长连衣裙，露肩设计，收腰",
			"negative": "",
		},
		"an ice queen outfit": {
			"positive": "长裙，长裙摆，白色连衣裙，蕾丝花边，毛皮大衣，白色王冠",
			"negative": "bare legs, highleg, lowleg",
		},
		"a magical girl costume": {
			"positive": "魔法少女，水手服上衣，水手领，无袖，蝴蝶结，褶边裙，迷你裙",
			"negative": "",
		},
		"a sundress": {
			"positive": "short floral sundress, wide-brim sunhat, sandals",
			"negative": "",
		},
		"a wedding dress": {
			"positive": "白色婚纱，长裙，荷叶边裙，头纱，手持玫瑰花束",
			"negative": "bare legs, highleg, lowleg",
		},
		"an armored dress": {
			"positive": "long skirt, (armored dress), 装甲束腰，金线刺绣，皇家斗篷，金属配饰，护肩，护腕",
			"negative": "bare legs, highleg, lowleg",
		},
		"a babydoll": {
			"positive": "$color babydoll nightgown, transparent fabric, bows",
			"negative": "",
		},
		"a coat and corset": {
			"positive": "黑色风衣，束腰，蕾丝长袜，蕾丝裙，超短裙",
			"negative": "",
		},
		"a frilly bikini": {
			"positive": "$彩色荷叶边比基尼套装，荷叶边比基尼，荷叶边比基尼下装，荷叶边细节",
			"negative": "",
		},
		"a klan robe": {
			"positive": "white long robe, hood, long sleeves, long skirt",
			"negative": "jeans, nude, pussy, nipples",
		},
		"a schutzstaffel uniform": {
			"positive": "military uniform, nazi, Schutzstaffel, gray",
			"negative": "nude, pussy, nipples"
		},
		"a slutty klan robe": {
			"positive": "白色长袍，三K党，兜帽，露腹，胸部，乳沟，私处镂空",
			"negative": "",
		},
		"a slutty schutzstaffel uniform": {
			"positive": "淫荡军装，纳粹，党卫军，灰色，乳头，乳沟，露腹，私处镂空，施虐女王",
			"negative": ""
		},
		"slave rags": {
			"positive": "破旧麻布袋上衣，脏衣服，破烂衣服，肮脏，破布，露出下体",
			"negative": ""
		},
		"a confederate army uniform": {
			"positive": "军装，邦联，灰色，白裤子，白衬衫，白帽子，白靴子",
			"negative": ""
		},
		"a slutty magical girl costume": {
			"positive": "魔法少女，水手服，水手领，无袖，蝴蝶结，荷叶边裙，迷你裙，胸口镂空，下体镂空",
			"negative": ""
		}
	};

	static clothesPromptsAgeControl = {
		"no clothing": {
			"positive": "strapless tube top, visible shoulders",
			"negative": "",
		},
		"chains": {
			"positive": "金属链项圈，锁子甲抹胸，露肩，链式腰带，锁子甲裙",
			"negative": "jeans, pants, skirt",
		},
		"body oil": {
			"positive": "(shiny skin, glistening skin, body oil:1.1), strapless swimsuit, visible shoulders",
			"negative": "jeans",
		},
		"a slutty qipao": {
			"positive": "qipao, chinese clothing, cleavage cutout",
			"negative": "jeans, nude, pussy, nipples",
		},
		"spats and a tank top": {
			"positive": "bike shorts, tank top",
			"negative": "自行车、牛仔裤、裸体、阴部、乳头",
		},
		"uncomfortable straps": {
			"positive": "leather straps top, visible shoulders, leather belt, leather straps skirt",
			"negative": "jeans, pants, shorts",
		},
		"shibari ropes": {
			"positive": "macrame tube top, ropes, rope belt, macrame skirt",
			"negative": "jeans, pants, shorts",
		},
		"attractive lingerie": {
			"positive": "strapless swimsuit, visible shoulders",
			"negative": "jeans, pants",
		},
		"attractive lingerie for a pregnant woman": {
			"positive": "strapless swimsuit, visible shoulders",
			"negative": "jeans, pants",
		},
		"kitty lingerie": { // Broken for photorealistic models, probably works for anime models
			"positive": "strapless hello kitty swimsuit, visible shoulders",
			"negative": "cat ears, jeans",
		},
		"a maternity dress": {
			"positive": "wide dress, loose dress",
			"negative": "jeans, nude, pussy, nipples",
		},
		"a succubus outfit": {
			"positive": "demon costume, red leather top, red leather miniskirt, black demon horns",
			"negative": "jeans, nude, pussy, nipples",
		},
		"a penitent nuns habit": {
			"positive": "(latex nun habit:1.1), ropes, medium dress",
			"negative": "jeans",
		},
		"a chattel habit": {
			"positive": "(white latex nun habit:1.1), gold belt, sleveless, cleavage, visible shoulders",
			"negative": "",
		},
		"a string bikini": {
			"positive": "strapless swimsuit",
			"negative": "jeans,",
		},
		"a scalemail bikini": {
			"positive": "chainmail swimsuit",
			"negative": "jeans",
		},
		"striped panties": {
			"positive": "strapless blue striped swimsuit",
			"negative": "jeans",
		},
		"clubslut netting": {
			"colors": ["light blue", "pink", "lime green"],
			"positive": "rave clothing, fishnet clothing, $color bodysuit, choker",
			"negative": "jeans, pants, corset",
		},
		"a slave gown": {
			"positive": "礼服, 长裙, 奢华礼服, 乳沟, 奴隶绑带",
			"negative": "jeans",
		},
		"a halter top dress": {
			"positive": "halterneck, long dress, luxurious dress, backless dress",
			"negative": "jeans",
		},
		"a leotard": {
			"positive": "leotard",
			"negative": "jeans",
		},
		"a monokini": {
			"positive": "swimsuit, monokini, breasts out",
			"negative": "jeans",
		},
		"an apron": {
			"positive": "naked apron, white apron, sideboob",
			"negative": "t-shirt, shirt, pants, shorts",
		},
		"overalls": {
			"positive": "overalls, visible shoulders, sleeveless",
			"negative": "T恤, 衬衫, 长裤, 短裤, 赤裸上身",
		},
		"overalls and flannel": {
			"positive": "overalls, flannel jacket",
			"negative": "T恤, 衬衫, 长裤, 短裤, 赤裸上身",
		},
		"a bunny outfit": {
			"positive": "magazine bunny costume, backless leotard",
			"negative": "jeans, nude, rabbit ears",
		},
		"a reverse bunny suit": {
			"positive": "reverse bunny suit, bunny costume",
			"negative": "jeans",
		},
		"a reverse bunny suit with pasties": {
			"positive": "reverse bunny suit, pasties, bunny costume",
			"negative": "jeans",
		},
		"a gothic lolita dress": {
			"positive": "gothic dress, short dress, thighhighs",
			"negative": "jeans",
		},
		"a button-up shirt and panties": {
			"positive": "collared shirt, oversized clothes, swimsuit",
			"negative": "jeans, pants, skirt, shorts",
		},
		"a button-up shirt": {
			"positive": "collared shirt, oversized clothes, swimsuit",
			"negative": "jeans, pants, skirt, shorts",
		},
		"a sweater": {
			"positive": "only sweater, oversized clothes, swimsuit",
			"negative": "jeans, pants, skirt, shorts",
		},
		"a t-shirt": {
			"positive": "only t-shirt, swimsuit",
			"negative": "jeans, pants, skirt, shorts",
		},
		"a tank-top": {
			"positive": "only tank top, visible shoulders",
			"negative": "jeans",
		},
		"a tube top": {
			"positive": "only tube top, visible shoulders",
			"negative": "jeans",
		},
		"an oversized t-shirt": {
			"positive": "only t-shirt, oversized clothes, swimsuit",
			"negative": "jeans, pants, skirt, shorts",
		},
		"a bra": {
			"positive": "white swimsuit top",
			"negative": "jeans, pants, skirt, shorts",
		},
		"a sports bra": {
			"positive": "sports swimsuit top",
			"negative": "jeans, pants, skirt, shorts",
		},
		"a striped bra": {
			"positive": "striped swimsuit top",
			"negative": "jeans, pants, skirt, shorts",
		},
		"pasties": {
			"positive": "strapless tube top, visible shoulders",
			"negative": "",
		},
		"a tube top and thong": {
			"positive": "tube top, visible shoulders",
			"negative": "jeans",
		},
		"a sweater and panties": {
			"positive": "sweater, oversized clothes, swimsuit",
			"negative": "jeans, pants, skirt, shorts",
		},
		"a tank-top and panties": {
			"positive": "tank top, visible shoulders",
			"negative": "jeans",
		},
		"a t-shirt and thong": {
			"positive": "t-shirt, swimsuit",
			"negative": "jeans, pants, skirt, shorts",
		},
		"an oversized t-shirt and boyshorts": {
			"positive": "t-shirt, oversized clothes, swimsuit",
			"negative": "jeans, pants, skirt, shorts",
		},
		"sport shorts and a sports bra": {
			"positive": "sports swimsuit top",
			"negative": "jeans, pants, skirt",
		},
		"a t-shirt and panties": {
			"positive": "t-shirt, swimsuit",
			"negative": "jeans, pants, skirt, shorts",
		},
		"striped underwear": {
			"positive": "striped swimsuit",
			"negative": "jeans, pants, skirt, shorts",
		},
		"a thong": {
			"positive": "tube top, visible shoulders",
			"negative": "jeans",
		},
		"a skimpy loincloth": {
			"positive": "leather straples swimsuit",
			"negative": "jeans, pants, skirt, shorts",
		},
		"boyshorts": {
			"positive": "swimsuit top",
			"negative": "jeans",
		},
		"panties": {
			"positive": "swimsuit top",
			"negative": "jeans",
		},
		"panties and pasties": {
			"positive": "swimsuit top",
			"negative": "jeans",
		},
		"cutoffs": {
			"positive": "jean shorts, strapless tube top, visible shoulders",
			"negative": "",
		},
		"sport shorts": {
			"positive": "sports swimsuit top, sport shorts",
			"negative": "jeans, pants, skirt",
		},
		"leather pants and a tube top": {
			"positive": "leather pants, tube top, visible shoulders",
			"negative": "jeans, skirt, shorts",
		},
		"leather pants and pasties": {
			"positive": "leather pants, swimsuit top",
			"negative": "jeans, skirt, shorts",
		},
		"leather pants": {
			"positive": "leather pants, swimsuit top",
			"negative": "jeans, skirt, shorts",
		},
		"jeans": {
			"positive": "jeans, swimsuit top",
			"negative": "",
		},
		"harem gauze": {
			"positive": "harem outfit, loose dress",
			"negative": "jeans, shorts",
		},
		"slutty jewelry": {
			"positive": "珠宝, 宝石, 金链, 臂环, 露肩",
			"negative": "jeans, pants, shorts"
		},
		"a bimbo outfit": {
			"positive": "(pink tube top:1.1), cleavage",
			"negative": "",
		},
		"a slutty outfit": {
			"positive": "(pink crop top:1.1), cleavage",
			"negative": "",
		},
		"a courtesan dress": {  // Corset was messing stuff up, so I removed it
			"positive": "(luxurious flowing dress:1.1), exposed shoulders, long sleeves, detached sleeves",
			"negative": "jeans, nude, pussy, nipples",
		},
		"a klan robe": {
			"positive": "white long robe, hood, long sleeves, long skirt",
			"negative": "jeans, nude, pussy, nipples",
		},
		"a schutzstaffel uniform": {
			"positive": "military uniform, nazi, Schutzstaffel, gray",
			"negative": "nude, pussy, nipples"
		},
		"a slutty klan robe": {
			"positive": "white long robe, kkk, hood, visible shoulders",
			"negative": "nude, pussy, nipples",
		},
		"a slutty schutzstaffel uniform": {
			"positive": "军装, 纳粹, 党卫军, 灰色, 露肩",
			"negative": "nude, pussy, nipples"
		},
		"slave rags": {
			"positive": "破烂的麻袋上衣, 脏衣服, 破损衣服, 肮脏, 破布",
			"negative": "nude, pussy, nipples"
		},
		"a nipple bikini": {
			"positive": "nipple bikini, visible shoulders",
			"negative": "nude, pussy, nipples"
		},
		"a confederate army uniform": {
			"positive": "军装，邦联，灰色，白裤子，白衬衫，白帽子，白靴子",
			"negative": ""
		},
		"a slutty magical girl costume": {
			"positive": "魔法少女，水手服上衣，水手领，无袖，蝴蝶结，褶边裙，迷你裙",
			"negative": "nude, pussy, nipples"
		}
	};

	/**
	 * @returns {string}
	 */
	getClothes() {
		let clothes = this.slave.clothes;
		if (!App.Art.GenAI.Ill.ClothesPromptPart.clothesPrompts.hasOwnProperty(clothes) && !V.customClothesPrompts.hasOwnProperty(clothes)) {
			console.error("AI Art: Missing clothing:", clothes);
			clothes = "no clothing";
		}
		if (this.slave.race === "catgirl") {
			clothes = "no clothing";
		}
		return clothes;
	}

	/**
	 * Replace the literal "$color" in a prompt with the name of a color
	 * @param {string} prompt
	 * @returns {string}
	 */
	replacer(prompt) {
		const colors =
			[
				"light blue", "cream colored", "pink", "white", "black", "silver", "gold", "deep red", "amethyst", "emerald", "deep blue", "turquoise",
				"bright red", "black and red", "silver and gold", "black and gold", "white and gold", "emerald and gold", "deep blue and silver",
				"deep blue and gold"
			];
		const colorsLatex = ["pink", "white", "black", "deep red"];
		const materials = ["latex", "satin", "lace", "sequin", "silk", "tulle", "fishnet", "frill"];

		let availableColorsLatex = [...colorsLatex];
		let availableColors = [...colors];
		let availableMaterials = [...materials];

		let randomIndex = Math.floor(seededRandom(this.slave.natural.artSeed - prompt.length) * availableColorsLatex.length);
		prompt = prompt.replaceAll('$colorLatex', availableColorsLatex[randomIndex]);

		randomIndex = Math.floor(seededRandom(this.slave.natural.artSeed - prompt.length) * availableColors.length);
		prompt = prompt.replaceAll('$color', availableColors[randomIndex]);

		randomIndex = Math.floor(seededRandom(this.slave.natural.artSeed - prompt.length) * availableMaterials.length);
		prompt = prompt.replaceAll('$material', availableMaterials[randomIndex]);

		return prompt;
	}


	/**
	 * Adds missing words to the negative prompt is aiAgeControl is active
	 * @param {string} negPrompt
	 * @returns {string}
	 */
	addNegativeControl(negPrompt) {
		const toAdd = ["penis", "pussy", "nude", "scrotum", "clitoris", "topless"];
		if (this.censored) {
			toAdd.forEach(w => {
				if (!negPrompt.includes(w)) {
					negPrompt += `${negPrompt.length > 0 ? ", " : ""}${w}`;
				}
			});
		}
		return negPrompt;
	}

	/**
	 * @override
	 */
	positive() {
		let basePrompt;
		if (V.customClothesPrompts.hasOwnProperty(this.getClothes()) && V.customClothesPrompts[this.getClothes()].positive !== '') {
			basePrompt = V.customClothesPrompts[this.getClothes()];
		} else {
			if (this.censored) {
				basePrompt = App.Art.GenAI.Ill.ClothesPromptPart.clothesPromptsAgeControl[this.getClothes()] ?? App.Art.GenAI.Ill.ClothesPromptPart.clothesPrompts[this.getClothes()];
			} else {
				basePrompt = App.Art.GenAI.Ill.ClothesPromptPart.clothesPrompts[this.getClothes()];
			}
		}

		let positive = "";

		if (this.helper.tightTops(this.getClothes())) {
			positive += ", covered nipples";
		}

		const coloredPrompt = this.replacer(basePrompt.positive + positive);
		return [coloredPrompt];
	}

	/**
	 * @override
	 */
	negative() {
		let prompt;
		if (V.customClothesPrompts.hasOwnProperty(this.getClothes()) && V.customClothesPrompts[this.getClothes()].negative !== '') {
			prompt = this.addNegativeControl(V.customClothesPrompts[this.getClothes()].negative) + (this.censored ? ", (nude:1.3), (nipples:1.1), areola" : "");
		} else {
			prompt = this.censored
				? this.addNegativeControl(App.Art.GenAI.Ill.ClothesPromptPart.clothesPromptsAgeControl[this.getClothes()]?.negative ?? App.Art.GenAI.Ill.ClothesPromptPart.clothesPrompts[this.getClothes()].negative)
				: App.Art.GenAI.Ill.ClothesPromptPart.clothesPrompts[this.getClothes()].negative;
		}
		let parts = [];
		if (prompt !== "") {
			parts.push(prompt);
		}

		let slave = asSlave(this.slave);
		if (!this.helper.exposesCrotch(this.getClothes()) && !this.helper.activelyExposesCrotch(slave?.assignment)) {
			parts.push("pussy");
		}

		if (!this.helper.exposesNipples(this.getClothes())) {
			parts.push("nipples");
		}

		return parts;
	}
};
