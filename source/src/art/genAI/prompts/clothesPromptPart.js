// cSpell:ignore xxmaskedxx, nopussy, flaccidfutanarimix, micropp
App.Art.GenAI.ClothesPromptPart = class ClothesPromptPart extends App.Art.GenAI.PromptPart {
	/** @type {Record<FC.Clothes, {positive: string, negative: string}>} */
	static clothesPrompts = {
		"no clothing": {
			"positive": "completely nude, frontal shot",
			"negative": "",
		},
		"a Fuckdoll suit": {  // NG good gen requires LoRA, but below will work without LoRA as well
			"positive": "black latex bodysuit, long sleeves" + App.Art.GenAI.PromptHelpers?.lora("xxmaskedxx_lora_v01", .8, " xxmaskedxx", ", "),
			"negative": "裸露肩膀、裸露皮肤、裸露腿、裸露手臂、短袖、裸体、阴户、乳头",
		},
		"conservative clothing": {
			"positive": "black pants, white silk blouse",
			"negative": "",
		},
		"chains": {
			"positive": "金属链束带，带短链的腕铐，腰链，大腿链，站立",
			"negative": "衣物，牛仔裤，内衣，长裤，短裤，裙子，内裤",
		},
		"Western clothing": {
			"positive": "牛仔帽，白色系结上衣，牛仔热裤，站立，双手叉腰",
			"negative": "",
		},
		"body oil": {  // Doesn't work well
			"positive": "身体油，完全裸体，湿润的皮肤，闪亮的皮肤，下半身",
			"negative": "clothes, jeans, underwear, pants, shorts, skirt, panties",
		},
		"a toga": {  // Doesn't work well
			"positive": "short white toga, sturdy white linen, gold belt, wrapped leather sandals",
			"negative": "",
		},
		"a huipil": {  // Doesn't work well
			"positive": "编织裹身上衣，彩色短斗篷，装饰腰带，流苏迷你裙，层叠手链，图案织物",
			"negative": "",
		},
		"a slutty qipao": {
			"positive": "红色短款丝绸旗袍，金色刺绣，高立领，侧开衩至大腿，无袖，胸部镂空，传统盘扣，面料织有隐约的花卉图案",
			"negative": "",
		},
		"a kimono": {
			"positive": "传统和服，仙鹤与樱花图案，宽腰带，长而飘逸的袖子",
			"negative": "",
		},
		"spats and a tank top": {  // Spats don't work well
			"positive": "bike shorts, tank top",
			"negative": "bike, jeans, nude, pussy, nipples",
		},
		"uncomfortable straps": {
			"positive": "皮革束带，环形束带，大腿绑带，臂环，皮带",
			"negative": "",
		},
		"shibari ropes": {
			"positive": "shibari rope, bondage, rope harness thigh ropes",
			"negative": "衣物，牛仔裤，内衣，长裤，短裤，裙子，内裤",
		},
		"restrictive latex": {  // Doesn't work well
			"positive": "乳胶紧身衣，长袖，长手套，胸部镂空，亮面处理，光泽乳胶质感，反光材质，挺直站姿，双臂垂于身侧",
			"negative": "裸露肩膀，暴露皮肤，裸露双腿，裸露手臂，短袖，裸体，阴部，腹部",
		},
		"a latex catsuit": {  // Doesn't work well
			"positive": "乳胶紧身衣，长袖，长手套，光泽表面，光泽乳胶质感，反光材质",
			"negative": "露肩，裸露皮肤，露腿，露臂，短袖，裸体，外阴",
		},
		"attractive lingerie": {
			"positive": "$颜色蕾丝丁字裤、蕾丝胸罩、蕾丝长筒袜",
			"negative": "clothes, jeans, pants",
		},
		"attractive lingerie for a pregnant woman": {  // Cupless part doesn't work well
			"positive": "cotton thong, cotton bra, cotton stockings",
			"negative": "",
		},
		"kitty lingerie": {  // Broken for photorealistic models, probably works for anime models
			"positive": "kitty lingerie, cat lingerie, kawaii lingerie",
			"negative": "cat ears, jeans, nude, pussy, nipples",
		},
		"a maternity dress": {
			"positive": "maternity dress, loose dress",
			"negative": "",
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
			"negative": "jeans, nude, pussy, nipples",
		},
		"a chattel habit": {
			"positive": "白色乳胶迷你连衣裙，白色乳胶修女头纱，长款乳胶手套，十字护符，金色腰带，乳胶长袜，透明衣物，光泽表面，光泽乳胶质感，反光材质",
			"negative": "",
		},
		"a string bikini": {  // Cupless part doesn't work well
			"positive": "floral pattern, $color bikini top, bikini bottom",
			"negative": "",
		},
		"a scalemail bikini": {  // Doesn't work well
			"positive": "铆钉皮革比基尼、锁子甲覆盖、比基尼下装、皮革护腕",
			"negative": "",
		},
		"striped panties": {
			"positive": "blue striped panties, bare breasts, topless",
			"negative": "",
		},
		"a cheerleader outfit": {
			"positive": "$颜色啦啦队服、短裙、露脐上衣、校徽",
			"negative": "pom pom",
		},
		"clubslut netting": {
			"positive": "transparent clothing, $颜色开裆渔网连体衣、渔网手套、渔网长筒袜",
			"negative": "",
		},
		"cutoffs and a t-shirt": {
			"positive": "white t-shirt, jean shorts",
			"negative": "",
		},
		"slutty business attire": {
			"positive": "白色修身西装外套、白色铅笔裙、黑色内衣、黑色长筒袜",
			"negative": ""
		},
		"nice business attire": {
			"positive": "白色西装外套，有领衬衫，黑色短裙，黑色连裤袜",
			"negative": "",
		},
		"a ball gown": {
			"positive": "$color luxurious $材质连衣裙，长手套，长裙，抹胸",
			"negative": "",
		},
		"a slave gown": {
			"positive": "透明蕾丝连衣裙，透明衣物，脚链，长裙，抹胸",
			"negative": "",
		},
		"a halter top dress": {
			"positive": "$color $材质挂脖连衣裙，奢华连衣裙，露背，长裙",
			"negative": "jeans, nude, pussy, nipples",
		},
		"an evening dress": {
			"positive": "$color $material long wrapped dress, stockings",
			"negative": "",
		},
		"a mini dress": {
			"positive": "$color $material mini dress, strapless, stockings",
			"negative": "",
		},
		"a comfortable bodysuit": {
			"positive": "$colorLatex乳胶紧身连体衣，露肩，长袖",
			"negative": "",
		},
		"a leotard": {
			"positive": "strapless $color leotard, pantyhose",
			"negative": "",
		},
		"a monokini": {  // This one likely will never do quite right since the monokini was a topless bikini, but if you search for it you get a lot of other bikini designs - franklygeorge
			"positive": `sporty $color 连体泳衣，无上装连体泳衣，monokini${V.aiAgeFilter ? "" : ", nipples"}`,
			"negative": "",
		},
		"an apron": {
			"positive": "白色短款厨房围裙，里面不穿衣服，两侧敞开，露出大腿，裸露臀部，侧胸外露，裸露双腿，赤脚",
			"negative": "",
		},
		"overalls": {
			"positive": "overalls, naked overalls",
			"negative": "",
		},
		"overalls and flannel": {
			"positive": "overalls, naked overalls, flannel jacket",
			"negative": "",
		},
		"a cybersuit": {  // Doesn't work well
			"positive": "futuristic $color 乳胶紧身连体衣，霓虹点缀，发光线条，光泽材质",
			"negative": "",
		},
		"a tight Imperial bodysuit": {  // Doesn't work well
			"positive": "未来感紧身连体衣，长裤，霓虹点缀，发光线条，光泽材质，赛博朋克，多功能腰带，护腕，装甲束腰，装甲护肩",
			"negative": "bare shoulders, exposed skin, exposed legs, exposed arms, short sleeves, nude, pussy, nipples",
		},
		"battlearmor": {  // Doesn't work well
			"positive": "骑士盔甲，高领，长款装甲裤，大肩甲，长款骑士手套，装甲束腰，尖刺，反光材质",
			"negative": "",
		},
		"Imperial Plate": {  // Doesn't work well
			"positive": "黑色罗马式盔甲，高领，长裙罩在长裤外，长裤，装甲裙，超大肩甲，及膝长靴，层叠盔甲，长骑士手套，装甲束腰，反光材质，飘逸长披风",
			"negative": "",
		},
		"a bunny outfit": {
			"positive": "黑色缎面紧身衣，无肩带，连裤袜，长袜，头带，兔耳",
			"negative": "",
		},
		"a reverse bunny suit": {
			"positive": "反穿兔女郎装，躯干完全赤裸，上身赤裸，裸露乳房，乳头，裸露下体，仅佩戴兔耳头带，黑色领结项圈，白色腕套，黑色短款小披肩，黑色过膝长袜，毛绒兔尾，高跟鞋",
			"negative": "紧身衣，连体衣，胸罩，内裤，泳衣，遮住乳房，遮住下体，连衣裙，衬衫",
		},
		"a reverse bunny suit with pasties": {
			"positive": "反穿兔女郎装，躯干赤裸，上身赤裸，乳贴遮住乳头，裸露下体，仅佩戴兔耳头带，黑色领结项圈，白色腕套，黑色短款小披肩，黑色过膝长袜，毛绒兔尾，高跟鞋",
			"negative": "紧身连体衣、连身衣、胸罩、内裤、泳衣、遮住乳房、遮住裆部、连衣裙、衬衫、乳头",
		},
		"a slutty maid outfit": {
			"positive": "淫荡女仆装、女仆裙、长筒袜、束腰、荷叶边发带、围裙",
			"negative": "",
		},
		"a nice maid outfit": {
			"positive": "女仆装、长衬裙、高领、长袖、束腰、荷叶边发带、围裙",
			"negative": "",
		},
		"a slutty nurse outfit": {
			"positive": "护士、白色乳胶短款连衣裙、乳胶长筒袜、护士帽",
			"negative": "",
		},
		"a nice nurse outfit": {
			"positive": "nurse, white medical scrubs, pants",
			"negative": "",
		},
		"a dirndl": {
			"positive": "阿尔卑斯传统连衣裙、带花卉图案的荷叶边白色衬衫、束腰、荷叶边棉裙",
			"negative": "",
		},
		"a long qipao": {
			"positive": "金色刺绣长款红色丝绸旗袍，高立领，侧开衩至大腿，长袖，传统盘扣，面料织有细腻花卉纹样",
			"negative": "",
		},
		"lederhosen": {
			"positive": "传统棕色麂皮皮短裤，精致刺绣，背带，白色泡泡袖方领上衣，及膝羊毛袜",
			"negative": "",
		},
		"a biyelgee costume": {  // Doesn't work well
			"positive": "传统比耶尔格舞服饰，长裙，精美刺绣丝绸，宽装饰腰带，带华丽袖口的长袖，繁复图案，带珠饰和织物点缀的传统头饰",
			"negative": "",
		},
		"a hanbok": {
			"positive": "传统韩服，淡粉色赤古里短上衣配白色袖口，饰有精致的花卉刺绣，下搭飘逸的天蓝色长裙，裙摆褶裥柔和，宽丝带在身前整齐系好，配白色布袜",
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
			"positive": "niqab, covered face, abaya",
			"negative": "",
		},
		"a burqa": {  // Doesn't work well
			"positive": "burqa, muslim clothes",
			"negative": "",
		},
		"a police uniform": {
			"positive": "police uniform, policewoman, police hat, jacket, pants, utility belt, holster",
			"negative": "",
		},
		"a gothic lolita dress": {
			"positive": "黑色长款蕾丝连衣裙，长衬裙，蕾丝花边，长袖，长手套",
			"negative": "",
		},
		"a one-piece swimsuit": {
			"positive": "sporty swimsuit,  high collar, shiny material",
			"negative": "",
		},
		"a nice pony outfit": {
			"positive":  App.Art.GenAI.PromptHelpers?.lora("ponygirl", .7, " ponygirl, ",) + "bdsm, bodysuit, horse mask",
			"negative": "nude"
		},
		"a slutty pony outfit": {
			"positive": App.Art.GenAI.PromptHelpers?.lora("ponygirl", .7, " ponygirl, ",) + "bdsm, horse mask",
			"negative": "pussy",
		},
		"a button-up shirt and panties": {  // Often not bottomless
			"positive": "collared shirt, oversized clothes, panties, (bottomless:1.1), thighs",
			"negative": "",
		},
		"a button-up shirt": {  // Often not bottomless
			"positive": "collared shirt, oversized clothes, nude, (bottomless:1.1), thighs",
			"negative": "jeans, pants, skirt, shorts, nipples",
		},
		"a sweater": {  // Often not bottomless
			"positive": "sweater, oversized clothes, nude, (bottomless:1.1), thighs",
			"negative": "jeans, pants, skirt, shorts, nipples",
		},
		"a t-shirt": {  // Often not bottomless
			"positive": "t-shirt, (nude:1.1), (bottomless:1.1), thighs",
			"negative": "jeans, pants, skirt, shorts, nipples",
		},
		"a tank-top": {  // Often not bottomless
			"positive": "tank top, bare shoulders, (nude:1.1), (bottomless:1.1), thighs",
			"negative": "jeans, pants, skirt, shorts, nipples",
		},
		"a tube top": {  // Often not bottomless
			"positive": "tube top, bare shoulders, (nude:1.1), (bottomless:1.1), thighs",
			"negative": "jeans, pants, skirt, shorts, nude, nipples",
		},
		"an oversized t-shirt": {  // Often not bottomless
			"positive": "t-shirt, oversized clothes, (nude:1.1), (bottomless:1.1), thighs",
			"negative": "jeans, pants, skirt, shorts, nipples",
		},
		"a bra": {  // Often not bottomless
			"positive": "bra, (nude:1.1), (bottomless:1.1), thighs",
			"negative": "jeans, pants, skirt, shorts, nipples",
		},
		"a sports bra": {  // Often not bottomless
			"positive": "sports bra, (nude:1.1), (bottomless:1.1), thighs",
			"negative": "jeans, pants, skirt, shorts, nipples",
		},
		"a striped bra": {  // Often not bottomless
			"positive": "striped bra, (nude:1.1), (bottomless:1.1), thighs",
			"negative": "jeans, pants, skirt, shorts, nipples",
		},
		"pasties": {  // Doesn't work well
			"positive": "pasties, nude, (bottomless:1.1), thighs",
			"negative": "牛仔裤，长裤，裙子，短裤，乳头",
		},
		"a tube top and thong": {
			"positive": "tube top, bare shoulders, (nude:1.1), (bottomless:1.1), g-string, thighs",
			"negative": "牛仔裤，长裤，裙子，短裤，乳头，阴部",
		},
		"a sweater and panties": {  // Often not bottomless
			"positive": "sweater, oversized clothes, panties, thighs",
			"negative": "牛仔裤，长裤，裙子，短裤，乳头，阴部",
		},
		"a tank-top and panties": {  // Often not bottomless
			"positive": "tank top, bare shoulders, panties, thighs",
			"negative": "牛仔裤，长裤，裙子，短裤，乳头，阴部",
		},
		"a t-shirt and thong": {  // Often not bottomless
			"positive": "t-shirt, g-string, thighs",
			"negative": "牛仔裤，长裤，裙子，短裤，乳头，阴部",
		},
		"an oversized t-shirt and boyshorts": {  // Doesn't work well
			"positive": "t-shirt, oversized clothes, boyshort panties, thighs",
			"negative": "jeans, pants, skirt, nipples, pussy",
		},
		"sport shorts and a t-shirt": {
			"positive": "t-shirt, sport shorts",
			"negative": "jeans, pants, skirt, nipples, pussy",
		},
		"sport shorts and a sports bra": {
			"positive": "sports bra, sport shorts",
			"negative": "jeans, pants, skirt, nipples, pussy",
		},
		"a t-shirt and panties": {  // Often not bottomless
			"positive": "t-shirt, panties, thighs",
			"negative": "jeans, pants, skirt, shorts, nipples, pussy",
		},
		"striped underwear": {  // Often not bottomless
			"positive": "striped panties, striped bra",
			"negative": "jeans, pants, skirt, shorts, nipples, pussy",
		},
		"a thong": {
			"positive": "thong, topless",
			"negative": "jeans, pants, skirt, shorts, pussy",
		},
		"a skimpy loincloth": {  // Doesn't work well
			"positive": "loincloth, topless",
			"negative": "牛仔裤、长裤、裙子、短裤、阴部",
		},
		"boyshorts": {
			"positive": "boyshort panties, topless",
			"negative": "jeans, pants, skirt, pussy",
		},
		"panties": {
			"positive": "panties, topless",
			"negative": "jeans, pants, skirt, pussy",
		},
		"panties and pasties": {  // Doesn't work well
			"positive": "panties, pasties, topless",
			"negative": "jeans, pants, skirt, pussy, nipples",
		},
		"cutoffs": {
			"positive": "jean shorts, topless",
			"negative": "pussy",
		},
		"sport shorts": {
			"positive": "sport shorts, topless",
			"negative": "jeans, pants, skirt, pussy",
		},
		"a sweater and cutoffs": {
			"positive": "sweater, jean shorts",
			"negative": "pussy, nipples",
		},
		"leather pants and a tube top": {
			"positive": "leather pants, tube top, bare shoulders",
			"negative": "jeans, pants, skirt, shorts, pussy, nipples",
		},
		"a t-shirt and jeans": {
			"positive": "t-shirt, jeans",
			"negative": "pussy, nipples",
		},
		"leather pants and pasties": {  // Doesn't work well
			"positive": "leather pants, pasties, topless",
			"negative": "牛仔裤，长裤，裙子，短裤，阴部，乳头",
		},
		"leather pants": {
			"positive": "leather pants, topless",
			"negative": "牛仔裤、长裤、裙子、短裤、阴部",
		},
		"jeans": {
			"positive": "jeans, topless",
			"negative": "pussy",
		},
		"a military uniform": {
			"positive": "military uniform, shirt, necktie, skirt",
			"negative": "",
		},
		"a red army uniform": { // not red army, but soviet is at least close
			"positive": "苏联制服，军装，衬衫，领带，裙子",
			"negative": "",
		},
		"battledress": {
			"positive": "military fatigues, camouflage pants, tank top",
			"negative": "",
		},
		"a mounty outfit": {  // Doesn't work well
			"positive": "mounty, red military jacket",
			"negative": "jeans, shorts, pussy, nipples",
		},
		"harem gauze": {
			"positive": "面纱，腹链，肚皮舞服装，宽松连衣裙，透视，透明衣物",
			"negative": "",
		},
		"slutty jewelry": {
			"positive": "完全赤裸，宝石护符，腹链，金链胸罩，金链，臂镯，金色头饰",
			"negative": ""
		},
		"a Santa dress": {
			"positive": "圣诞老人服装，圣诞连衣裙，长袜，毛皮镶边",
			"negative": ""
		},
		"a bimbo outfit": {
			"positive": "pink tube top, latex pink miniskirt",
			"negative": "jeans, nude, pussy, nipples",
		},
		"a slutty outfit": {
			"positive": "(pink:1.1) 露脐上衣，粉色低腰超短裙，髋骨，腹股沟，紧身衣物，腹部，肚脐, (thighs:1.1)",
			"negative": "jeans, nude, nipples",
		},
		"a courtesan dress": {  // Corset was messing stuff up, so I removed it
			"positive": "长连衣裙，层叠布料，束腰，露肩，长袖，分离式袖子，长袜",
			"negative": "",
		},
		"a schoolgirl outfit": {
			"positive": "白色紧身上衣于肚脐上方系结，格纹超短裙，长袜",
			"negative": "",
		},
		"a revealing schoolgirl outfit": {
			"positive": "暴露的白色紧身上衣于肚脐上方系结，裸露肌肤，露出阴部，暴露的格纹超短裙，长袜",
			"negative": "",
		},
		"a conservative schoolgirl outfit": {
			"positive": "白色衬衫、校服西装外套、长格纹裙、长袜",
			"negative": "exposed skin",
		},
		"a superhero outfit": {
			"positive": "red and blue superman leotard, superman symbol, red cape, red boots, standing, hands on hips",
			"negative": "",
		},
		"a cardigan": {
			"positive": "露脐上衣、宽松开衫、皮裤、及膝靴",
			"negative": "",
		},
		"a streetwear outfit": {
			"positive": "破洞渔网袜、短牛仔裙、露脐上衣、皮夹克",
			"negative": "",
		},
		"a country outfit": {
			"positive": "紧身刺绣束腰上衣、泡泡袖、花卉刺绣、喇叭民族风裙、过膝靴",
			"negative": "",
		},
		"a leather outfit": {
			"positive": "黑色皮革束腰、无袖、紧身皮裤、皮革护腕、及膝靴",
			"negative": "",
		},
		"a turtleneck and miniskirt": {
			"positive": "贴身高领毛衣，皮质迷你裙，过膝长靴",
			"negative": "",
		},
		"a red priestess outfit": {
			"positive": "深红长袍，分离式袖子，长裙，骨质头饰，束身衣，仪式红宝石项链，蕾丝长袜，高跟鞋，站立，祈祷",
			"negative": "",
		},
		"an eastern european outfit": {
			"positive": "刺绣衬衫，束身衣，长款碎花裙，花冠，高跟鞋",
			"negative": "",
		},
		"a samba outfit": {
			"positive": "狂欢节服饰，精致羽毛头饰，珠宝比基尼，闪烁胸衣，串珠丁字裤，高跟鞋，羽毛背饰，亮片，装饰臂环，闪亮质感",
			"negative": "",
		},
		"a tribal outfit": {
			"positive": "部落风服饰，串珠挂脖上衣，装饰羽毛，羽毛头饰，皮革臂环，流苏迷你裙，皮革绑带，装饰图案，编织配饰，高筒靴，性感部落时尚",
			"negative": "",
		},
		"a tropical outfit": {
			"positive": "woven grass skirt, woven grass bra top, flower lei, decorative arm bands",
			"negative": "",
		},
		"a valkyrie outfit": {
			"positive": "毛边皮革束腰，金属配饰，金属护腕，迷你裙，皮草大衣，编织发饰，战士风优雅，及膝长靴，女武神",
			"negative": "",
		},
		"a baroque dress": {
			"positive": "$彩色衬裙巴洛克礼服，及地长裙，高跟鞋，站姿",
			"negative": "",
		},
		"a cocktail dress": {
			"positive": "$彩色荷叶边鸡尾酒礼服，露肩设计，收腰，高跟鞋，丝袜，及膝长度，站姿",
			"negative": "",
		},
		"an ice queen outfit": {
			"positive": "白色长蕾丝连衣裙，皮草大衣，高跟鞋，白色丝袜，白色王冠",
			"negative": "",
		},
		"a magical girl costume": {
			"positive": "魔法少女服装，荷叶边短裙，柔和色彩，高跟鞋，丝袜",
			"negative": "",
		},
		"a sundress": {
			"positive": "short floral sundress, wide-brim sunhat, sandals",
			"negative": "",
		},
		"a wedding dress": {
			"positive": "白色婚纱，头纱，高跟鞋，手持玫瑰花束",
			"negative": "",
		},
		"an armored dress": {
			"positive": "奇幻盔甲，长裙，金属束腰，金色刺绣，皇室斗篷，金属配饰，护肩，护腕，高筒靴",
			"negative": "",
		},
		"a babydoll": {
			"positive": "$彩色娃娃睡裙，透明面料，蝴蝶结，过膝袜",
			"negative": "",
		},
		"a coat and corset": {
			"positive": "黑色风衣，束腰，蕾丝长袜，蕾丝裙",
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
			"positive": "white long robe, kkk, hood, midriff, breasts, cleavage, pussy cutout",
			"negative": "",
		},
		"a slutty schutzstaffel uniform": {
			"positive": "slutty military uniform, nazi, Schutzstaffel, gray, nipples, cleavage, midriff, pussy cutout, dominatrix",
			"negative": ""
		},
		"slave rags": {
			"positive": "ragged burlap sack top, dirty clothes, torn clothes, dirty, rags, exposed pussy",
			"negative": ""
		},
		"a confederate army uniform": {
			"positive": "military uniform, confederate, gray, white pants, white shirt, white hat, white boots",
			"negative": ""
		},
		"a slutty magical girl costume": {
			"positive": "magical girl, sailor shirt, sailor collar, sleeveless, bow, frilly skirt, miniskirt, cleavage cutout, pussy cutout",
			"negative": ""
		},
		"a nipple bikini": {
			"positive": "string bikini, micro bikini, $color bikini",
			"negative": "",
		},
		"petite admi outfit": {
			"positive": "pencil skirt, miniskirt, shirt, shirt tucked in",
			"negative": "nude",
		},
	};

	/** @type {Record<FC.Clothes, {positive: string, negative: string}>} */
	static clothesPromptsAgeControl = {
		"no clothing": {
			"positive": "strapless tube top, visible shoulders",
			"negative": "",
		},
		"chains": {
			"positive": "metal chains collar, chainmail tube top, visible shoulders, chain belt, chainmail skirt",
			"negative": "jeans, pants, skirt",
		},
		"body oil": {
			"positive": "(shiny skin, glistening skin, body oil:1.1), strapless swimsuit, visible shoulders",
			"negative": "jeans",
		},
		"a slutty qipao": {
			"positive": "qipao, chinese clothing",
			"negative": "jeans, nude, pussy, nipples",
		},
		"spats and a tank top": {
			"positive": "bike shorts, tank top",
			"negative": "bike, jeans, nude, pussy, nipples",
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
			"positive": "(latex nun habit:1.1), ropes",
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
			// @ts-ignore special case
			"colors": ["light blue", "pink", "lime green"],
			"positive": "rave clothing, fishnet clothing, $color bodysuit, choker",
			"negative": "jeans, pants, corset",
		},
		"a slave gown": {
			"positive": "舞会礼服，长裙，奢华礼服，低胸，奴隶束带",
			"negative": "jeans",
		},
		"a halter top dress": {
			"positive": "(halterneck:1.1), long dress, luxurious dress, backless dress",
			"negative": "jeans",
		},
		"a leotard": {
			"positive": "leotard",
			"negative": "jeans",
		},
		"a monokini": {
			"positive": "swimsuit",
			"negative": "jeans",
		},
		"an apron": {
			"positive": "apron swimsuit",
			"negative": "t-shirt, shirt, pants, shorts",
		},
		"overalls": {
			"positive": "overalls, visible shoulders, sleeveless",
			"negative": "t-shirt, shirt, pants, shorts, topless",
		},
		"overalls and flannel": {
			"positive": "overalls, flannel jacket",
			"negative": "t-shirt, shirt, pants, shorts, topless",
		},
		"a bunny outfit": {
			"positive": "magazine bunny costume, backless leotard",
			"negative": "jeans, nude, rabbit ears",
		},
		"a reverse bunny suit": {
			"positive": "兔女郎服装、兔耳发箍、黑色领结项圈、白色护腕、黑色短款披肩、黑色无肩带泳装、黑色过膝袜",
			"negative": "jeans, nude, rabbit ears",
		},
		"a reverse bunny suit with pasties": {
			"positive": "兔女郎服装、兔耳发箍、黑色领结项圈、白色护腕、黑色短款披肩、黑色无肩带泳装、黑色过膝袜",
			"negative": "jeans, nude, rabbit ears",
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
			"positive": "jewelry, gem, gold chains, armlet, visible shoulders",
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
			"positive": "military uniform, nazi, Schutzstaffel, gray, visible shoulders",
			"negative": "nude, pussy, nipples"
		},
		"slave rags": {
			"positive": "ragged burlap sack top, dirty clothes, torn clothes, dirty, rags",
			"negative": "nude, pussy, nipples"
		},
		"a nipple bikini": {
			"positive": "nipple bikini, visible shoulders",
			"negative": "nude, pussy, nipples"
		},
		"a confederate army uniform": {
			"positive": "military uniform, confederate, gray, white pants, white shirt, white hat, white boots",
			"negative": ""
		},
		"a slutty magical girl costume": {
			"positive": "magical girl, sailor shirt, sailor collar, sleeveless, bow, frilly skirt, miniskirt",
			"negative": "nude, pussy, nipples"
		}
	};
	/**
	 * @returns {string}
	 */
	getClothes() {
		let clothes = this.slave.clothes;
		if (!App.Art.GenAI.ClothesPromptPart.clothesPrompts.hasOwnProperty(clothes) && !V.customClothesPrompts.hasOwnProperty(clothes)) {
			console.error("AI Art: Missing clothing:", clothes);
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
		prompt = prompt.replaceAll('$colorLatex', availableColorsLatex[randomIndex] );

		randomIndex = Math.floor(seededRandom(this.slave.natural.artSeed - prompt.length) * availableColors.length);
		prompt = prompt.replaceAll('$color', availableColors[randomIndex] );

		randomIndex = Math.floor(seededRandom(this.slave.natural.artSeed - prompt.length) * availableMaterials.length);
		prompt = prompt.replaceAll('$material', availableMaterials[randomIndex] );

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
			if (this.censored){
				basePrompt = ClothesPromptPart.clothesPromptsAgeControl[this.getClothes()] ?? ClothesPromptPart.clothesPrompts[this.getClothes()];
			} else {
				basePrompt = ClothesPromptPart.clothesPrompts[this.getClothes()];
			}
		}

		if (!basePrompt) {
			return [];
		}

		const coloredPrompt = this.replacer(basePrompt.positive);
		return [coloredPrompt];
	}

	/**
	 * @override
	 */
	negative() {
		let prompt = "";
		if (V.customClothesPrompts.hasOwnProperty(this.getClothes()) && V.customClothesPrompts[this.getClothes()].negative !== '') {
			prompt = this.addNegativeControl(V.customClothesPrompts[this.getClothes()].negative) + (this.censored ? ", (nude:1.3), (nipples:1.1), areola" : "");
		} else {
			let defaultNegativePrompt = App.Art.GenAI.ClothesPromptPart.clothesPrompts[this.getClothes()]?.negative ?? "";
			let ageControlNegativePrompt = App.Art.GenAI.ClothesPromptPart.clothesPromptsAgeControl[this.getClothes()]?.negative;
			prompt = this.censored ? this.addNegativeControl(ageControlNegativePrompt ?? defaultNegativePrompt) : defaultNegativePrompt;
		}
		if (prompt === "") {
			return [];
		}
		return [prompt];
	}
};
