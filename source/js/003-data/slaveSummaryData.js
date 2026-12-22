// cSpell:ignore humil, Bron, Horm, Unflinch, Advoc, Sinf, Insec, Hatr, Apath, Repre, Arrog, Caref, Ambiv, Musc, Toddl
// cSpell:ignore SSBBW

// these ratings tables are consumed by App.Ratings.xxx()
// those function takes a value for rating and iterates a table (in the declaration order)
// until it finds a key greater or equal to the value; the found record is returned from the function
// Briefly, each dictionary entry key -> value is read as "仍然合适的最高评级 -> 数值" or
// "up to, including"
// The idea behind this is to decrease number of comparisons and retain compatibility with simple dictionaries
// without sparse keys
App.Data.SlaveSummary = {
	long: {
		body: {
			age: {
				4: "幼儿。",
				10: "儿童。",
				12: "少年前期。",
				16: "少年早期。",
				19: "少年晚期。",
				24: "二十岁出头。",
				29: "二十岁晚期。",
				34: "三十岁出头。",
				39: "三十岁晚期。",
				49: "四十多岁",
				59: "五十多岁",
				69: "六十多岁",
				999: "老年。"
			},
			face: { // face value + 100
				4: {desc: "非常丑陋", style: "red"},
				59: {desc: "丑陋", style: "red"},
				89: {desc: "不好看", style: "red"},
				110: {desc: "普通"},
				140: {desc: "有吸引力", style: "pink"},
				195: {desc: "美丽", style: "pink"},
				200: {desc: "非常美丽", style: "pink"},
			},
			lips: {
				10: {desc: "薄唇", style: "red"},
				20: {desc: "普通嘴唇"},
				40: {desc: "漂亮的嘴唇"},
				70: {desc: "丰满的嘴唇"},
				95: {desc: "巨大的嘴唇"},
				100: {desc: "面部屄"}
			},
			teeth: {
				"crooked": {desc: "牙齿歪斜。", style: "yellow"},
				"gapped": {desc: "牙缝。", style: "yellow"},
				"cosmetic braces": {desc: "美容牙套。"},
				"straightening braces": {desc: "牙套。"},
				"removable": {desc: "可摘假牙。"},
				"pointy": {desc: "尖锐的獠牙。"},
				"baby": {desc: "乳牙。"},
				"mixed": {desc: "换牙期。"}
			},
			waist: { // waist value + 100
				4: {desc: "细得离谱的腰", style: "pink"},
				59: {desc: "沙漏腰", style: "pink"},
				89: {desc: "女性化腰身", style: "pink"},
				110: {desc: "普通腰身"},
				140: {desc: "不好看的腰", style: "red"},
				195: {desc: "丑陋的腰", style: "red"},
				200: {desc: "男性化腰身", style: "red"}
			},
			genitalia: {
				dickBalls: { // indices [dick, balls]
					0: {
						0: null,
						3: "睾丸。",
						4: "大睾丸。",
						5: "巨大睾丸。",
						8: "怪物般的睾丸。",
						99: "超常睾丸。"
					},
					2: {
						99: null
					},
					3: {
						3: null,
						4: "大睾丸。",
						5: "巨大睾丸。",
						8: "怪物般的睾丸。",
						99: "超常睾丸。"
					},
					4: {
						3: "大屌。",
						99: "大屌与睾丸。"
					},
					5: {
						4: "巨大屌。",
						99: "巨大屌与睾丸。"
					},
					8: {
						5: "怪物巨屌。",
						99: "怪物屌与睾丸。"
					},
					99: {
						8: "超常巨屌。",
						99: "超常屌与睾丸。"
					}
				},
				clit: {
					0: null,
					3: "巨大阴蒂。",
					4: "屌状阴蒂。",
					5: "怪物阴蒂。"
				},
				holes: { // indices [vagina, anus]
					2: {
						2: null,
						3: "张开的肛门。",
						4: "永久张开的肛门。"
					},
					3: {
						2: "松弛的屄。",
						3: "使用过度。"
					},
					99: {
						3: "空洞的屄。",
						4: "被撑开的孔洞。"
					}
				}
			},
			titsAss: { // indices: [boobs, butt, FSAssetExpansionist(0,1), weight+100, muscles+100]
				499: {
					2: {
						2: { // FSAssetExpansionist doesn't matter
							109: {
								130: {desc: "少女身材。", style: "pink"},
							},
						},
					},
					4: null,
					6: {desc: "大屁股。", style: "pink"},
					8: {desc: "巨型屁股。", style: "pink"},
					9: {desc: "泰坦级巨臀。", style: "pink"},
					999: {desc: "超巨臀。", style: "pink"},
				},
				799: {
					4: null,
					6: {desc: "大屁股。", style: "pink"},
					8: {desc: "巨型屁股。", style: "pink"},
					9: {desc: "泰坦级巨臀。", style: "pink"},
					999: {desc: "超巨臀。", style: "pink"},
				},
				1999: {
					4: {desc: "大胸。", style: "pink"},
					999: {desc: "大胸大臀。", style: "pink"}
				},
				3999: {
					6: {desc: "巨乳。", style: "pink"},
					999: {desc: "巨胸巨臀。", style: "pink"}
				},
				11999: {
					8: {desc: "怪物级巨乳。", style: "pink"},
					999: {desc: "巨大胸臀。", style: "pink"},
				},
				100000: {
					9: {desc: "令人无法动弹的巨乳。", style: "pink"},
					999: {desc: "超夸张胸臀。", style: "pink"}
				}
			},
			weight: { // indices: [weigh + 100, FSHedonisticDecadence (0,1), hips + 2]
				4: {desc: "极度消瘦", style: "red"},
				69: {
					2: { // FSHedonisticDecadence doesn't matter
						0: {desc: "模特般纤瘦"},
						5: {desc: "非常瘦", style: "red"}
					}
				},
				89: {desc: "纤细"},
				110: {desc: "苗条"},
				130: {desc: "丰润"},
				195: {
					0: {
						3: {desc: "超重", style: "red"},
						99: {desc: "可爱的微胖"}
					},
					1: {desc: "可爱的微胖"}
				},
				230: {
					0: {
						4: {desc: "胖", style: "red"},
						99: {desc: "柔软宜人且曲线优美"}
					},
					1: {desc: "柔软宜人且曲线优美"}
				},
				260: {
					0: {desc: "肥胖", style: "red"},
					1: {desc: "惊人的丰腴性感"}
				},
				290: {
					0: {desc: "超级肥胖", style: "red"},
					1: {desc: "超大码丰满女性"}
				},
				999: {
					0: {desc: "危险级肥胖", style: "red"},
					1: {desc: "完美巨硕"}
				}
			},
			hipsAss: {
				0: {desc: "不成比例的小屁股。", style: "red"},
				1: {desc: "不成比例的大屁股。", style: "red"},
				2: {desc: "不成比例的大屁股。", style: "pink"},
			},
			muscles: { // indices: [muscles + 100, FSPhysicalIdealist(0,1) ]
				4: {desc: "虚弱", style: "red"},
				69: {
					0: {desc: "非常虚弱"},
					1: {desc: "非常虚弱", style: "red"}
				},
				94: {
					0: {desc: "弱"},
					1: {desc: "弱", style: "red"}
				},
				105: {desc: "柔软"},
				130: {desc: "紧致"},
				150: {desc: "健美"},
				195: {desc: "肌肉发达"},
				200: {desc: "极其肌肉发达"}
			}
		},
		mental: {
			devotion: { // devotion value + 100
				4: {desc: "非常憎恶", style: ["devotion", "hateful"]},
				49: {desc: "憎恶", style: ["devotion", "hateful"]},
				79: {desc: "抗拒", style: ["devotion", "resistant"]},
				120: {desc: "矛盾", style: ["devotion", "ambivalent"]},
				150: {desc: "接受", style: ["devotion", "accept"]},
				195: {desc: "忠诚", style: ["devotion", "devoted"]},
				200: {desc: "崇拜", style: ["devotion", "worship"]}
			},
			trust: { // first key: trust + 100, second key: devotion + 100
				4: {desc: "极度恐惧", style: ["trust", "extremely-terrified"]},
				49: {desc: "恐惧", style: ["trust", "terrified"]},
				79: {desc: "害怕", style: ["trust", "frightened"]},
				120: {desc: "畏惧", style: ["trust", "fearful"]},
				150: {
					79: {desc: "谨慎", style: ["defiant", "careful"]},
					200: {desc: "谨慎", style: ["trust", "careful"]},
				},
				195: {
					79: {desc: "大胆", style: ["defiant", "bold"]},
					200: {desc: "信任", style: ["trust", "trusting"]},
				},
				200: {
					79: {desc: "反抗", style: ["defiant", "full"]},
					200: {desc: "深切信任", style: ["trust", "prof-trusting"]},
				}
			},
			education: { // index: intelligenceImplant + 15
				0: "，行动受阻",
				29: "",
				44: "，受过教育",
				99: "，受过良好教育"
			},
			intelligence: { // index: intelligence + 100
				4: {desc: "愚钝", style: "unintelligent"},
				49: {desc: "非常迟钝", style: "unintelligent"},
				84: {desc: "慢速", style: "unintelligent"},
				115: {desc: "平均智力"},
				150: {desc: "聪明", style: "intelligent"},
				195: {desc: "非常聪明", style: "intelligent"},
				230: {desc: "才华出众", style: "intelligent"},
				999: {desc: "天才", style: "intelligent"},
			},
			behavioralFlaw: {
				"arrogant": "傲慢。",
				"bitchy": "刻薄。",
				"odd": "古怪。",
				"hates men": "厌恶男性。",
				"hates women": "厌恶女性。",
				"gluttonous": "压力暴食。",
				"anorexic": "厌食症。",
				"devout": "虔诚信仰。",
				"liberated": "思想解放。",
			}
		},
		fetish: { // indices [fetish, fetishStrength]
			"submissive": {
				60: "顺从倾向",
				95: "顺从",
				100: "完全顺从"
			},
			"cumslut": {
				60: "偏好口交",
				95: "口交癖",
				100: "精液荡妇"
			},
			"humiliation": {
				60: "对羞辱感兴趣",
				95: "暴露狂",
				100: "羞辱荡妇"
			},
			"buttslut": {
				60: "偏好肛交",
				95: "肛交癖",
				100: "肛交荡妇"
			},
			"boobs": {
				60: "喜爱乳房",
				95: "乳房癖",
				100: "乳房荡妇"
			},
			"sadist": {
				60: "施虐倾向",
				95: "施虐者",
				100: "完全施虐者"
			},
			"masochist": {
				60: "受虐倾向",
				95: "受虐者",
				100: "完全受虐者"
			},
			"dom": {
				60: "支配倾向",
				95: "支配者",
				100: "完全支配者"
			},
			"pregnancy": {
				60: "对受孕感兴趣",
				95: "妊娠癖",
				100: "妊娠恋物癖"
			},
			"bestiality": {
				60: "对兽交感兴趣",
				95: "兽交癖",
				100: "兽交恋物癖"
			},
			"none": "性方面保守"
		},
		clothes: {
			"Western clothing": "皮套裤。",
			"a Santa dress": "圣诞裙。",
			"a ball gown": "舞会礼服。",
			"a bimbo outfit": "艳女装。",
			"a biyelgee costume": "比耶尔格舞服。",
			"a bra": "精致胸罩。",
			"a bunny outfit": "兔女郎装。",
			"a burkini": "布基尼。",
			"a burqa": "布尔卡。",
			"a button-up shirt and panties": "系扣衬衫，内裤。",
			"a button-up shirt": "不错的系扣衬衫。",
			"a chattel habit": "奴隶修女服。",
			"a cheerleader outfit": "啦啦队服。",
			"a comfortable bodysuit": "连体衣。",
			"a courtesan dress": "名妓礼服。",
			"a cybersuit": "赛博服。",
			"a dirndl": "迪恩德尔裙。",
			"a fallen nuns habit": "荡妇修女服。",
			"a gothic lolita dress": "哥特洛丽塔裙。",
			"a halter top dress": "挂脖连衣裙。",
			"a hanbok": "韩服。",
			"a hijab and abaya": "头巾与阿巴亚长袍。",
			"a hijab and blouse": "头巾与衬衫。",
			"a huipil": "惠皮尔上衣。",
			"a kimono": "和服。",
			"a klan robe": "三K党长袍。",
			"a latex catsuit": "精致乳胶衣。",
			"a leotard": "紧身连体衣。",
			"a long qipao": "长款旗袍。",
			"Imperial Plate": "帝国板甲。",
			"a tight Imperial bodysuit": "帝国紧身连体衣。",
			"a maternity dress": "孕妇裙。",
			"a military uniform": "军装。",
			"a mini dress": "迷你连衣裙。",
			"a monokini": "单件比基尼。",
			"a mounty outfit": "骑警制服。",
			"a nice maid outfit": "漂亮女仆装。",
			"a nice nurse outfit": "漂亮护士服。",
			"a nice pony outfit": "漂亮小马装。",
			"a niqab and abaya": "尼卡布与阿巴亚长袍。",
			"a one-piece swimsuit": "泳衣。",
			"a penitent nuns habit": "苦修衣。",
			"a police uniform": "警察制服。",
			"a red army uniform": "红军军装。",
			"a scalemail bikini": "鳞甲比基尼。",
			"a schoolgirl outfit": "女学生制服。",
			"a schutzstaffel uniform": "党卫军制服。",
			"a skimpy loincloth": "暴露缠腰布。",
			"a slave gown": "奴隶长裙。",
			"a slutty klan robe": "淫荡的三K党长袍。",
			"a slutty maid outfit": "淫荡女仆装。",
			"a slutty nurse outfit": "淫荡护士服。",
			"a slutty outfit": "淫荡装束。",
			"a slutty pony outfit": "淫荡小马装。",
			"a slutty qipao": "淫荡旗袍。",
			"a slutty schutzstaffel uniform": "淫荡党卫军制服。",
			"a sports bra": "运动胸罩。",
			"a string bikini": "系带比基尼。",
			"a nipple bikini": "露乳头比基尼。",
			"a striped bra": "条纹胸罩。",
			"a succubus outfit": "魅魔装束。",
			"a sweater and cutoffs": "牛仔短裤、毛衣。",
			"a sweater and panties": "毛衣、内裤。",
			"a sweater": "漂亮毛衣。",
			"a t-shirt and jeans": "蓝色牛仔裤，T恤。",
			"a t-shirt and panties": "内裤、T恤。",
			"a t-shirt and thong": "丁字裤、T恤。",
			"a t-shirt": "T恤。",
			"a tank-top and panties": "背心、内裤。",
			"a tank-top": "漂亮背心。",
			"a thong": "漂亮丁字裤。",
			"a toga": "托加袍。",
			"a tube top and thong": "抹胸、丁字裤。",
			"a tube top": "漂亮抹胸。",
			"a confederate army uniform": "邦联军制服。",
			"an apron": "围裙。",
			"an oversized t-shirt and boyshorts": "超大号 T 恤，平角短裤。",
			"an oversized t-shirt": "不错的大号T恤。",
			"an evening dress": "晚礼服。",
			"attractive lingerie for a pregnant woman": "孕妇情趣内衣。",
			"attractive lingerie": "精美内衣。",
			"battlearmor": "战斗铠甲。",
			"battledress": "战斗服。",
			"body oil": "身体精油。",
			"boyshorts": "平角内裤。",
			"chains": "锁链。",
			"clubslut netting": "网衣。",
			"conservative clothing": "保守服装。",
			"cutoffs and a t-shirt": "剪边短裤，T恤。",
			"cutoffs": "牛仔短裤。",
			"harem gauze": "后宫装束。",
			"jeans": "紧身蓝色牛仔裤。",
			"kitty lingerie": "猫咪内衣。",
			"leather pants and a tube top": "皮裤，抹胸。",
			"leather pants and pasties": "皮裤，乳贴。",
			"leather pants": "优质皮裤。",
			"lederhosen": "皮短裤。",
			"nice business attire": "优质西装。",
			"overalls": "背带裤。",
			"overalls and flannel": "背带裤，法兰绒衬衫。",
			"panties and pasties": "乳贴，内裤。",
			"panties": "优质内裤。",
			"pasties": "乳贴。",
			"restrictive latex": "束缚乳胶衣。",
			"shibari ropes": "绳缚。",
			"slave rags": "破烂衣服。",
			"slutty business attire": "风骚西装。",
			"slutty jewelry": "手镯。",
			"spats and a tank top": "鞋罩，背心。",
			"sport shorts and a sports bra": "短裤，胸罩。",
			"sport shorts and a t-shirt": "运动短裤不错，衬衫。",
			"sport shorts": "短裤。",
			"stretch pants and a crop-top": "弹力裤，露脐上衣。",
			"striped panties": "条纹内裤。",
			"striped underwear": "条纹内衣。",
			"uncomfortable straps": "皮革绑带。",
			// WIP
			"a superhero outfit": "超级英雄服装。",
			"a cardigan": "开衫。",
			"a streetwear outfit": "街头服饰。",
			"a country outfit": "乡村女孩装。",
			"a leather outfit": "皮革套装。",
			"a turtleneck and miniskirt": "高领毛衣。",
			"a red priestess outfit": "红衣女祭司。",
			"an eastern european outfit": "东欧服饰。",
			"a samba outfit": "桑巴舞装。",
			"a tribal outfit": "部落服饰。",
			"a tropical outfit": "热带服饰。",
			"a valkyrie outfit": "女武神装。",
			"a baroque dress": "巴洛克礼服。",
			"a cocktail dress": "鸡尾酒礼服。",
			"an ice queen outfit": "冰雪女王。",
			"a magical girl costume": "魔法少女。",
			"a slutty magical girl costume": "色情少女装。",
			"a sundress": "太阳裙。",
			"a wedding dress": "婚纱。",
			"an armored dress": "装甲礼服。",
			"a babydoll": "娃娃装。",
			"a coat and corset": "外套与内衣。",
			"a frilly bikini": "荷叶边比基尼。",
			"a reverse bunny suit": "逆向兔女郎装。",
			"a reverse bunny suit with pasties": "反穿兔女郎服装，配乳贴。",
			"a revealing schoolgirl outfit": "暴露校服。",
			"a conservative schoolgirl outfit": "保守校服。",
		},
		accessory: {
			collar: {
				"ancient Egyptian": "韦塞赫项圈。",
				"bell collar": "铃铛项圈。",
				"bowtie": "领结项圈。",
				"neck tie": "领带。",
				"cruel retirement counter": "残酷反制项圈。",
				"heavy gold": "金项圈。",
				"leather with cowbell": "牛铃项圈。",
				"neck corset": "颈部束身衣。",
				"nice retirement counter": "漂亮的计数项圈",
				"preg biometrics": "妊娠生物识别项圈",
				"pretty jewelry": "漂亮项圈",
				"satin choker": "缎面颈链",
				"shock punishment": "电击项圈",
				"silk ribbon": "丝带",
				"stylish leather": "时尚皮项圈",
				"tight steel": "钢项圈",
				"uncomfortable leather": "皮项圈",
				"dog collar": "狗项圈",
				"dog collar and a leash": "狗项圈和一条皮带。"
			},
			faceAccessory: {
				"porcelain mask": "瓷面具",
				"cat ears": "猫耳",
			},
			mouthAccessory: {
				"bit gag": "口衔",
				"dildo gag": "假阳具口塞",
				"ring gag": "环形口塞",
				"massive dildo gag": "喉咙膨胀的 dildo 塞子。",
				"ball gag": "球型口塞",
			},
			belly: {
				"a corset": "束腰",
				"a huge empathy belly": "巨大假孕肚",
				"a large empathy belly": "大型假孕肚",
				"a medium empathy belly": "中型假孕肚",
				"a small empathy belly": "小型假孕肚",
				"a support band": "支撑带",
				"an extreme corset": "极限束腰",
				"shapewear": "塑身衣",
			},
			vaginal: {
				"bullet vibrator": "附带式子弹振动器",
				"smart bullet vibrator": "附带式智能子弹振动器",
				"dildo": "阴道假阳具",
				"large dildo": "大型阴道假阳具",
				"huge dildo": "巨大阴道假阳具",
				"long dildo": "长型阴道假阳具",
				"long, large dildo": "长而大的阴道 dildo。",
				"long, huge dildo": "长而宽的阴道 dildo。",
			},
			buttplug: {
				"plug": "肛塞",
				"large plug": "大型肛塞",
				"huge plug": "巨大肛塞",
				"long plug": "长型肛塞",
				"long, large plug": "大型长款肛塞",
				"long, huge plug": "超大肛塞",
			},
			buttplugAttachment: {
				"tail": "附带尾巴",
				"cat tail": "附带猫尾",
				"fox tail": "附带狐尾",
				"cow tail": "附带牛尾",
			}
		},
		diet: {
			"restricted": "节食",
			"fattening": "增重",
			"corrective": "矫正",
			"XX": "富含雌激素",
			"XY": "富含睾酮",
			"XXY": "扶她混合",
			"muscle building": "举铁",
			"slimming": "瘦身",
			"cum production": "产精",
			"cleansing": "净化",
			"fertility": "生育力",
		},
		specialDiet: { // index: dietCum + 3 * dietMilk
			0: null,
			1: "添加精液",
			2: "以精液为基础",
			3: "添加乳汁",
			4: "添加乳汁与精液",
			5: "基于精液与牛奶",
			6: "以乳汁为基础",
			7: "基于乳汁的精液。",
			8: "以精液与乳汁为基础"
		},
		hormoneBalance: { // rating is hormoneBalance value + 500
			0: "完全男性化",
			100: "极度男性化",
			200: "极其男性化",
			300: "高度男性化",
			400: "非常男性化",
			479: "男性",
			520: "中性",
			599: "女性",
			699: "非常女性化",
			799: "高度女性化",
			899: "极其女性化",
			999: "极度女性化",
			1000: "完全女性化"
		},
		health: {
			illness: {
				0: null,
				1: {desc: "患病", style: "yellow"},
				2: {desc: "患病", style: ["red", "strong"]},
				3: {desc: "病得很重", style: ["red", "strong"]},
				4: {desc: "病得非常厉害", style: ["red", "strong"]},
				5: {desc: "病危", style: ["red", "strong"]}
			},
			tiredness: {
				0: {desc: "精力充沛", style: "green"},
				30: {desc: "休息充足", style: "green"},
				60: {desc: "疲倦", style: "yellow"},
				90: {desc: "疲惫", style: "orange"},
				100: {desc: "精疲力竭", style: ["red", "strong"]}
			},
			health: { // health + 100
				10: {desc: "濒临死亡", style: ["red", "strong"]},
				49: {desc: "极度不健康", style: ["red", "strong"]},
				79: {desc: "不健康", style: ["red", "strong"]},
				120: {desc: "健康", style: "yellow"},
				150: {desc: "非常健康", style: "green"},
				190: {desc: "极其健康", style: "green"},
				200: {desc: "异常健康", style: "green"}, // intended limit of 100 health
				999: {desc: "异常健康", style: "green"} // catch to display unintended cases of health > 100 instead of vanishing
			},
		},
		prestige: {
			0: null,
			1: {desc: "有声望。", style: "prestigious"},
			2: {desc: "很有声望。", style: "prestigious"},
			3: {desc: "极有声望。", style: "prestigious"},
		},
		pornPrestige: {
			0: null,
			1: {desc: "业余色情演员。", style: "prestigious"},
			2: {desc: "色情荡妇。", style: "prestigious"},
			3: {desc: "色情明星。", style: "prestigious"},
		},
		accent: {
			0: null,
			1: {desc: "口音可爱。", style: "pink"},
			2: {desc: "有口音。"},
			3: {desc: "口音糟糕。", style: "red"},
			4: {desc: "无语言能力。", style: "red"},
		},
		smartVibrator: {
			setting: {
				"off": " 关闭。",
				"submissive": " 顺从。",
				"lesbian": " 女同性恋。",
				"oral": " 口交。",
				"humiliation": " 羞辱。",
				"anal": " 肛交。",
				"boobs": " 胸部。",
				"sadist": " 施虐。",
				"masochist": " 受虐。",
				"dom": " 支配。",
				"pregnancy": " 怀孕。",
				"vanilla": " 普通。",
				"all": " 全部。",
				"none": " 无。",
				"monitoring": " 监视。",
				"men": " 男性。",
				"women": " 女性。",
				"anti-men": " 厌男。",
				"anti-women": " 厌女。",
				"bestiality": " 兽交。"
			},
			system: {
				"piercing": "SP",
				"bullet": "SB",
				"vibe": "SV"
			}
		},
		skills: {
			entertainment: {
				10: null,
				29: {desc: "基础表演者", style: "skill"},
				59: {desc: "熟练表演者", style: "skill"},
				99: {desc: "专家表演者", style: "skill"},
				999: {desc: "大师级表演者", style: "skill"}
			},
			sex: { // indices: [sexSkills, hasVagina(0,1) + hasPenis(0,2)] 5.0.0 needs to better address male/female here
				30: {desc: "性技巧生疏", style: "skill"},
				90: {desc: "性技巧熟练", style: "skill"},
				120: {desc: "性爱专家", style: "skill"},
				180: {
					0: {desc: "大师级无性者", style: "skill"},
					1: {desc: "性爱专家", style: "skill"},
					2: {desc: "大师级人妖", style: "skill"},
					3: {desc: "大师级雌雄同体", style: "skill"}
				},
				9999: {desc: "性爱大师", style: "skill"}
			},
			whoring: {
				10: null,
				29: {desc: "基础妓女", style: "skill"},
				59: {desc: "熟练妓女", style: "skill"},
				99: {desc: "专家妓女", style: "skill"},
				999: {desc: "大师级妓女", style: "skill"}
			},
			mss: {desc: "大师级性奴。", style: "skill"},
			combat: {
				10: null,
				30: {desc: "基础战士", style: "skill"},
				60: {desc: "熟练战士", style: "skill"},
				99: {desc: "格斗专家", style: "skill"},
				999: {desc: "格斗大师", style: "skill"}
			},
		},
		sexDrive: {
			XX: {
				5: {desc: "厌恶女性", style: "red"},
				15: {desc: "对女性性致缺缺", style: "red"},
				35: {desc: "对女性没有性趣", style: "red"},
				65: {desc: "对女性无感"},
				85: {desc: "受女性吸引", style: "green"},
				95: {desc: "对女性有性趣", style: "green"},
				999: {desc: "对女性充满激情", style: "green"}
			},
			XY: {
				5: {desc: "厌恶男性", style: "red"},
				15: {desc: "对男性性致缺缺", style: "red"},
				35: {desc: "对男性不感兴趣", style: "red"},
				65: {desc: "对男性无感"},
				85: {desc: "受男性吸引", style: "green"},
				95: {desc: "对男性有性趣", style: "green"},
				999: {desc: "对男性充满激情", style: "green"}
			},
			energy: {
				20: {desc: "无性欲", style: "red"},
				40: {desc: "性欲低下", style: "red"},
				60: {desc: "性欲一般", style: "yellow"},
				80: {desc: "性欲良好", style: "green"},
				95: {desc: "性欲强烈", style: "green"},
				999: {desc: "性瘾狂！", style: "green"}
			},
			synergy: {
				omni: {desc: "泛性恋！", style: "green"},
				nymphomni: {desc: "泛性恋性瘾狂！", style: "green"}
			}
		}
	},
	short: {
		body: {
			age: {
				4: "幼儿",
				10: "儿童",
				12: "青春期前",
				16: "青春期早期",
				19: "青春期后期",
				24: "20岁出头",
				29: "20岁后期",
				34: "30岁出头",
				39: "30岁后期",
				49: "40多岁",
				59: "50多岁",
				69: "60多岁",
				999: "老年"
			},
			face: { // face value + 100
				4: {desc: "面容---", style: "red"},
				59: {desc: "面容--", style: "red"},
				89: {desc: "面容-", style: "red"},
				110: {desc: "面部"},
				140: {desc: "面容+", style: "pink"},
				195: {desc: "面容++", style: "pink"},
				200: {desc: "面容+++", style: "pink"},
			},
			lips: {
				10: {desc: "嘴唇-", style: "red"},
				20: {desc: "嘴唇"},
				40: {desc: "嘴唇+"},
				70: {desc: "嘴唇++"},
				95: {desc: "嘴唇+++"},
				100: {desc: "面部屄"}
			},
			teeth: {
				"crooked": {desc: "歪牙", style: "yellow"},
				"gapped": {desc: "牙缝", style: "yellow"},
				"cosmetic braces": {desc: "美容牙套"},
				"straightening braces": {desc: "牙套"},
				"removable": {desc: "缺牙"},
				"pointy": {desc: "尖牙"},
				"baby": {desc: "婴儿"},
				"mixed": {desc: "混杂"}
			},
			waist: { // waist value + 100
				4: {desc: "腰+++", style: "pink"},
				60: {desc: "腰++", style: "pink"},
				89: {desc: "腰+", style: "pink"},
				110: {desc: "腰"},
				140: {desc: "腰-", style: "red"},
				195: {desc: "腰--", style: "red"},
				200: {desc: "腰---", style: "red"}
			},
			genitalia: {
				dickBalls: { // indices [dick, balls]
					0: {
						0: null,
						3: "睾丸",
						4: "睾丸",
						5: "睾丸+",
						8: "睾丸++",
						99: "睾丸+++"
					},
					2: {
						99: null
					},
					3: {
						3: null,
						4: "睾丸",
						5: "睾丸+",
						8: "睾丸++",
						99: "睾丸+++"
					},
					4: {
						3: "阴茎",
						99: "阳具"
					},
					5: {
						4: "阴茎+",
						99: "阳具+"
					},
					8: {
						5: "阴茎++",
						99: "阳具++"
					},
					99: {
						8: "阴茎+++",
						99: "阳具+++"
					}
				},
				clit: {
					0: null,
					3: "阴蒂+",
					4: "阴蒂++",
					5: "阴蒂+++"
				},
				holes: { // indices [vagina, anus]
					2: {
						2: null,
						3: "肛+",
						4: "肛++"
					},
					3: {
						2: "阴+",
						3: "阴+肛+"
					},
					4: {
						3: "阴++",
						4: "阴++肛++"
					}
				}
			},
			titsAss: { // indices: [boobs, butt, FSAssetExpansionist(0,1), weight+100, muscles+100]
				499: {
					2: {
						2: { // FSAssetExpansionist doesn't matter
							109: {
								130: {desc: "少女气", style: "pink"},
							},
						},
					},
					4: null,
					6: {desc: "后庭", style: "pink"},
					8: {desc: "臀部+", style: "pink"},
					9: {desc: "臀部++", style: "pink"},
					999: {desc: "臀部+++", style: "pink"},
				},
				799: {
					4: null,
					6: {desc: "后庭", style: "pink"},
					8: {desc: "臀部+", style: "pink"},
					9: {desc: "臀部++", style: "pink"},
					999: {desc: "臀部+++", style: "pink"},
				},
				1999: {
					4: {desc: "胸部", style: "pink"},
					999: {desc: "胸臀", style: "pink"}
				},
				3999: {
					6: {desc: "胸部+", style: "pink"},
					999: {desc: "胸臀+", style: "pink"}
				},
				11999: {
					8: {desc: "胸部++", style: "pink"},
					999: {desc: "胸臀++", style: "pink"},
				},
				100000: {
					9: {desc: "胸部+++", style: "pink"},
					999: {desc: "胸臀+++", style: "pink"}
				}
			},
			weight: { // indices: [weigh + 100, FSHedonisticDecadence (0,1), hips + 2]
				4: {desc: "体重---", style: ["red", "strong"]},
				69: {
					99: { // FSHedonisticDecadence doesn't matter
						0: {desc: "体重--", style: "strong"},
						5: {desc: "体重--", style: ["red", "strong"]}
					}
				},
				89: {desc: "体重-", style: "strong"},
				110: {desc: "体重", style: "strong"},
				130: {desc: "体重+", style: "strong"},
				195: {
					0: {
						3: {desc: "体重++", style: ["red", "strong"]},
						99: {desc: "体重++", style: "strong"}
					},
					1: {desc: "体重++", style: "strong"}
				},
				230: {
					0: {
						4: {desc: "体重+++", style: ["red", "strong"]},
						99: {desc: "体重+++", style: "strong"}
					},
					1: {desc: "体重+++", style: "strong"},
				},
				260: {
					0: {desc: "体重++++", style: ["red", "strong"]},
					1: {desc: "体重++++", style: "strong"}
				},
				290: {
					0: {desc: "体重+++++", style: ["red", "strong"]},
					1: {desc: "体重+++++", style: "strong"}
				},
				999: {
					0: {desc: "体重++++++", style: ["red", "strong"]},
					1: {desc: "体重++++++", style: "strong"}
				}
			},
			hipsAss: {
				0: {desc: "性情-", style: "red"},
				1: {desc: "性情+", style: "red"},
				2: {desc: "性情+", style: "pink"},
			},
			muscles: { // indices: [muscles + 100, FSPhysicalIdealist(0,1) ]
				4: {desc: "虚弱++", style: "red"},
				69: {
					0: {desc: "柔软+"},
					1: {desc: "虚弱+", style: "red"}
				},
				94: {
					0: {desc: "柔软"},
					1: {desc: "弱", style: "red"}
				},
				105: {desc: "柔软"},
				130: {desc: "紧致"},
				150: {desc: "健美"},
				195: {desc: "肌肉+"},
				200: {desc: "肌肉++"}
			}
		},
		mental: {
			devotion: { // devotion value + 100
				4: {desc: "阴道厌恶", style: ["devotion", "hateful"]},
				49: {desc: "厌恶", style: ["devotion", "hateful"]},
				79: {desc: "抗拒", style: ["devotion", "resistant"]},
				120: {desc: "矛盾", style: ["devotion", "ambivalent"]},
				150: {desc: "接受", style: ["devotion", "accept"]},
				195: {desc: "忠诚", style: ["devotion", "devoted"]},
				200: {desc: "担忧", style: ["devotion", "worship"]}
			},
			trust: { // first key: trust + 100, second key: devotion + 100
				4: {desc: "极度恐惧", style: ["trust", "extremely-terrified"]},
				49: {desc: "恐惧", style: ["trust", "terrified"]},
				79: {desc: "惊惧", style: ["trust", "frightened"]},
				120: {desc: "害怕", style: ["trust", "fearful"]},
				150: {
					79: {desc: "无忧", style: ["defiant", "careful"]},
					200: {desc: "无忧", style: ["trust", "careful"]},
				},
				195: {
					79: {desc: "大胆", style: ["defiant", "bold"]},
					200: {desc: "信任", style: ["trust", "trusting"]},
				},
				200: {
					79: {desc: "反抗", style: ["defiant", "full"]},
					200: {desc: "阴道信任", style: ["trust", "prof-trusting"]},
				}
			},
			education: { // index: intelligenceImplant + 15
				0: "(e-)",
				29: "",
				44: "(e)",
				99: "(e+)"
			},
			intelligence: { // index: intelligence + 100
				4: {desc: "我——", style: "unintelligent"},
				49: {desc: "我——", style: "unintelligent"},
				84: {desc: "我——", style: "unintelligent"},
				115: {desc: "我"},
				150: {desc: "I+", style: "intelligent"},
				195: {desc: "I++", style: "intelligent"},
				230: {desc: "我+++", style: "intelligent"},
				999: {desc: "I++++", style: "intelligent"},
			},
			behavioralFlaw: {
				"arrogant": "傲慢",
				"bitchy": "刻薄",
				"odd": "古怪",
				"hates men": "男性-",
				"hates women": "女性-",
				"gluttonous": "暴食",
				"anorexic": "厌食",
				"devout": "虔诚",
				"liberated": "性欲",
			},
			sexualFlaw: {
				"hates oral": {desc: "口交-", style: "red"},
				"hates anal": {desc: "肛交-", style: "red"},
				"hates penetration": {desc: "性交-", style: "red"},
				"shamefast": {desc: "羞耻", style: "red"},
				"idealistic": {desc: "理想", style: "red"},
				"repressed": {desc: "压抑", style: "red"},
				"apathetic": {desc: "冷漠", style: "red"},
				"crude": {desc: "粗俗的", style: "red"},
				"judgemental": {desc: "评判", style: "red"},
				"cum addict": {desc: "精液成瘾", style: "yellow"},
				"anal addict": {desc: "肛交成瘾", style: "yellow"},
				"attention whore": {desc: "关注", style: "yellow"},
				"breast growth": {desc: "乳房痴迷", style: "yellow"},
				"abusive": {desc: "虐待倾向", style: "yellow"},
				"malicious": {desc: "恶意", style: "yellow"},
				"self hating": {desc: "自我厌恶", style: "yellow"},
				"neglectful": {desc: "自我忽视", style: "yellow"},
				"breeder": {desc: "生育痴迷", style: "yellow"},
			},
			behavioralQuirk: {
				"confident": "自信",
				"cutting": "尖刻的",
				"funny": "风趣的",
				"fitness": "健美",
				"adores women": "女性+",
				"adores men": "男性+",
				"insecure": "不安",
				"sinful": "罪孽",
				"advocate": "拥护",
			},
			sexualQuirk: {
				"gagfuck queen": "塞口性交",
				"painal queen": "疼痛肛交",
				"strugglefuck queen": "挣扎",
				"tease": "挑逗",
				"romantic": "浪漫",
				"perverted": "变态",
				"caring": "体贴",
				"unflinching": "不退缩",
				"size queen": "尺寸控",
			}
		},
		health: {
			tiredness: {
				30: {desc: "精力", style: "green"},
				60: {desc: "疲劳", style: "yellow"},
				90: {desc: "疲劳+", style: "orange"},
				100: {desc: "力竭", style: ["red", "strong"]}
			}
		},
		accent: {
			1: {desc: "接受", style: "pink"},
			2: {desc: "接受-"},
			3: {desc: "接受--"},
			4: {desc: "接受--", style: "red"},
		},
		fetish: { // indices [fetish, fetishStrength]
			"submissive": {
				60: "顺从",
				95: "顺从+",
				100: "顺从++"
			},
			"cumslut": {
				60: "口部",
				95: "口交+",
				100: "口交++"
			},
			"humiliation": {
				60: "羞辱",
				95: "羞辱+",
				100: "羞辱++"
			},
			"buttslut": {
				60: "肛门",
				95: "肛交+",
				100: "肛交++"
			},
			"boobs": {
				60: "胸部",
				95: "胸部+",
				100: "胸部++"
			},
			"sadist": {
				60: "施虐者",
				95: "施虐+",
				100: "Sadist++"
			},
			"masochist": {
				60: "痛苦",
				95: "痛苦+",
				100: "痛苦++"
			},
			"dom": {
				60: "支配",
				95: "支配+",
				100: "支配++"
			},
			"pregnancy": {
				60: "怀孕",
				95: "预设+",
				100: "Preg++"
			},
			"none": "香草"
		},
		prestige: {
			0: null,
			1: {desc: "声望", style: "prestigious"},
			2: {desc: "声望+", style: "prestigious"},
			3: {desc: "Prest++", style: "prestigious"},
		},
		pornPrestige: {
			0: null,
			1: {desc: "PPrest", style: "prestigious"},
			2: {desc: "PPrest+", style: "prestigious"},
			3: {desc: "PPrest++", style: "prestigious"},
		},
		diet: {
			"restricted": "Di:W-",
			"fattening": "Di:W+",
			"corrective": "Di:W=",
			"XX": "Di:XX+",
			"XY": "Di:XY+",
			"XXY": "迪:XXY+",
			"muscle building": "Di:M+",
			"slimming": "Di:M-",
			"cum production": "Di:C+",
			"cleansing": "Di:H+",
			"fertility": "Di:F+",

		},
		specialDiet: { // index: dietCum + 3 * dietMilk
			0: null,
			1: "Cum+",
			2: "Cum++",
			3: "牛奶+",
			4: "Cum+ 牛奶+",
			5: "Cum++ 牛奶+",
			6: "牛奶++",
			7: "精液+ 牛奶++",
			8: "精液++ 牛奶++"
		},
		drugs: {
			"breast injections": "胸部+",
			"intensive breast injections": "胸部++",
			"hyper breast injections": "胸部+++",
			"nipple enhancers": "乳头+",
			"butt injections": "屁股+",
			"intensive butt injections": "屁股++",
			"hyper butt injections": "屁股+++",
			"clitoris enhancement": "阴蒂+",
			"intensive clitoris enhancement": "阴蒂++",
			"lip injections": "嘴唇+",
			"fertility drugs": "肥+",
			"super fertility drugs": "Fert++",
			"penis enhancement": "阴茎+",
			"intensive penis enhancement": "阴茎++",
			"hyper penis enhancement": "阴茎+++",
			"testicle enhancement": "睾丸+",
			"intensive testicle enhancement": "睾丸++",
			"hyper testicle enhancement": "睾丸+++",
			"psychosuppressants": "心理-",
			"psychostimulants": "心理+",
			"steroids": "斯特",
			"female hormone injections": "HormXX++",
			"male hormone injections": "HormXY++",
			"hormone enhancers": "荷尔姆+",
			"hormone blockers": "荷尔蒙-",
			"anti-aging cream": "年龄-",
			"appetite suppressors": "附睾-",
			"penis atrophiers": "阴茎-",
			"testicle atrophiers": "睾丸-",
			"clitoris atrophiers": "阴蒂-",
			"labia atrophiers": "小阴唇-",
			"nipple atrophiers": "乳头-",
			"lip atrophiers": "唇-",
			"breast redistributors": "胸甲-",
			"butt redistributors": "但-",
			"sag-B-gone": "AntiSag",
			"growth stimulants": "GroStim",
			"priapism agents": "建造"
		},
		nationality: { // NOTE this dictionary lacks "Zimbabwean" key, which is a spacial case
			"Afghan": "阿夫格",
			"Albanian": "阿尔布",
			"Algerian": "阿尔及利亚",
			"American": "美国",
			"Andorran": "安道尔",
			"Angolan": "安哥拉",
			"Antiguan": "阿尔巴尼亚",
			"Argentinian": "阿根廷",
			"Armenian": "亚美尼亚",
			"Aruban": "阿鲁巴",
			"Australian": "奥地利",
			"Austrian": "奥地利",
			"Azerbaijani": "阿塞拜疆",
			"Bahamian": "巴哈马",
			"Bahraini": "巴哈马",
			"Bangladeshi": "孟加拉国",
			"Barbadian": "巴拿马",
			"Belarusian": "柏林",
			"Belgian": "比利时",
			"Belizean": "Blz",
			"Beninese": "本",
			"Bermudian": "Bmd",
			"Bhutanese": "Bhu",
			"Bissau-Guinean": "GB",
			"Bolivian": "博尔",
			"Bosnian": "博斯",
			"Brazilian": "布拉",
			"British": "UK",
			"Bruneian": "布鲁",
			"Bulgarian": "布",
			"Burkinabé": "BF",
			"Burmese": "布",
			"Burundian": "Bnd",
			"Cambodian": "卡姆",
			"Cameroonian": "卡姆",
			"Canadian": "可以",
			"Cape Verdean": "CV",
			"Catalan": "猫",
			"Central African": "车辆",
			"Chadian": "查",
			"Chilean": "Chl",
			"Chinese": "奇",
			"Colombian": "科",
			"Comorian": "Com",
			"Congolese": "RC",
			"a Cook Islander": "CI",
			"Costa Rican": "CR",
			"Croatian": "克罗",
			"Cuban": "库布",
			"Curaçaoan": "Cur",
			"Cypriot": "塞普",
			"Czech": "捷",
			"Danish": "丹麦",
			"Djiboutian": "吉布提",
			"Dominican": "DR",
			"Dominiquais": "支配",
			"Dutch": "荷兰",
			"East Timorese": "埃塞俄比亚",
			"Ecuadorian": "厄瓜多尔",
			"Egyptian": "埃及",
			"Emirati": "阿联酋",
			"Equatoguinean": "EG",
			"Eritrean": "厄立特里亚",
			"Estonian": "爱沙尼亚",
			"Ethiopian": "埃塞俄比亚",
			"Fijian": "斐济",
			"Filipina": "菲律宾",
			"Finnish": "芬兰",
			"French": "法国",
			"French Guianan": "法属圭亚那",
			"French Polynesian": "法属波利尼西亚",
			"Gabonese": "加蓬",
			"Gambian": "冈比亚",
			"Georgian": "格鲁吉亚",
			"German": "德国",
			"Ghanan": "加纳",
			"Greek": "希腊",
			"Greenlandic": "格陵兰",
			"Grenadian": "格林纳达",
			"Guamanian": "瓜德罗普",
			"Guatemalan": "危地马拉",
			"Guinean": "几内亚",
			"Guyanese": "圭亚那",
			"Haitian": "海地",
			"Honduran": "洪都拉斯",
			"Hungarian": "匈牙利",
			"I-Kiribati": "基里巴斯",
			"Icelandic": "冰岛",
			"Indian": "印度",
			"Indonesian": "印度尼西亚",
			"Iranian": "伊朗",
			"Iraqi": "伊拉克",
			"Irish": "爱尔兰",
			"Israeli": "以色列",
			"Italian": "意大利",
			"Ivorian": "科特迪瓦",
			"Jamaican": "牙买加",
			"Japanese": "日本",
			"Jordanian": "约旦",
			"Kazakh": "哈萨克斯坦",
			"Kenyan": "肯尼亚",
			"Kittitian": "圣基茨和尼维斯",
			"Korean": "韩国",
			"Kosovan": "科索沃",
			"Kurdish": "库尔德斯坦",
			"Kuwaiti": "科威特",
			"Kyrgyz": "吉尔吉斯斯坦",
			"Laotian": "老挝",
			"Latvian": "拉脱维亚",
			"Lebanese": "黎巴嫩",
			"Liberian": "性欲",
			"Libyan": "利比亚",
			"a Liechtensteiner": "列支敦士登",
			"Lithuanian": "立陶宛",
			"Luxembourgian": "卢森堡",
			"Macedonian": "澳门",
			"Malagasy": "马达加斯加",
			"Malawian": "马拉维",
			"Malaysian": "马来西亚",
			"Maldivian": "马尔代夫",
			"Malian": "马里",
			"Maltese": "马耳他",
			"Marshallese": "马绍尔群岛",
			"Mauritanian": "马耳他",
			"Mauritian": "蒙特塞拉特",
			"Mexican": "墨西哥",
			"Micronesian": "密克罗尼西亚联邦",
			"Moldovan": "摩尔多瓦",
			"Monégasque": "摩纳哥",
			"Mongolian": "蒙古",
			"Montenegrin": "黑山",
			"Moroccan": "摩洛哥",
			"Mosotho": "莱索托",
			"Motswana": "博茨瓦纳",
			"Mozambican": "莫桑比克",
			"Namibian": "纳米比亚",
			"Nauruan": "瑙鲁",
			"Nepalese": "尼泊尔",
			"New Caledonian": "新喀里多尼亚",
			"a New Zealander": "新西兰",
			"Ni-Vanuatu": "瓦努阿图",
			"Nicaraguan": "尼加拉瓜",
			"Nigerian": "尼日利亚",
			"Nigerien": "尼日尔",
			"Niuean": "纽埃",
			"Norwegian": "挪威",
			"Omani": "阿曼",
			"Pakistani": "巴基斯坦",
			"Palauan": "帕劳",
			"Palestinian": "巴勒斯坦",
			"Panamanian": "巴拿马",
			"Papua New Guinean": "巴布亚新几内亚",
			"Paraguayan": "巴拉圭",
			"Peruvian": "秘鲁",
			"Polish": "波兰",
			"Portuguese": "葡萄牙",
			"Puerto Rican": "波多黎各",
			"Qatari": "卡塔尔",
			"Romanian": "罗马尼亚",
			"Russian": "俄罗斯",
			"Rwandan": "卢旺达",
			"Sahrawi": "西撒哈拉",
			"Saint Lucian": "圣卢西亚",
			"Salvadoran": "萨尔瓦多",
			"Sammarinese": "圣马力诺",
			"Samoan": "萨摩亚",
			"São Toméan": "圣多美和普林西比",
			"Saudi": "沙特阿拉伯",
			"Scottish": "苏格兰",
			"Senegalese": "塞内加尔",
			"Serbian": "塞尔维亚",
			"Seychellois": "塞舌尔",
			"Sierra Leonean": "塞拉利昂",
			"Singaporean": "新加坡",
			"Slovak": "斯洛伐克",
			"Slovene": "斯洛文尼亚",
			"a Solomon Islander": "所罗门群岛",
			"Somali": "索马里",
			"South African": "南非",
			"South Sudanese": "南苏丹",
			"Spanish": "水疗中心",
			"Sri Lankan": "斯里兰卡",
			"Sudanese": "苏丹",
			"Surinamese": "苏里南",
			"Swazi": "斯瓦希里",
			"Swedish": "瑞典",
			"Swiss": "瑞士",
			"Syrian": "叙利亚",
			"Taiwanese": "台湾",
			"Tajik": "塔吉克斯坦",
			"Tanzanian": "坦桑尼亚",
			"Thai": "泰国",
			"Tibetan": "西藏",
			"Togolese": "多哥",
			"Tongan": "汤加",
			"Trinidadian": "特立尼达和多巴哥",
			"Tunisian": "突尼斯",
			"Turkish": "土耳其",
			"Turkmen": "土库曼斯坦",
			"Tuvaluan": "图瓦卢",
			"Ugandan": "乌干达",
			"Ukrainian": "乌克兰",
			"Uruguayan": "乌拉圭",
			"Uzbek": "乌兹别克斯坦",
			"Vatican": "梵蒂冈",
			"Venezuelan": "委内瑞拉",
			"Vietnamese": "越南",
			"Vincentian": "圣文森特和格林纳丁斯",
			"Yemeni": "也门",
			"Zairian": "刚果民主共和国",
			"Zambian": "赞比亚",
			"Ancient Chinese Revivalist": "中国革命",
			"Ancient Egyptian Revivalist": "埃及革命",
			"Arabian Revivalist": "阿拉伯革命",
			"Aztec Revivalist": "阿兹特克革命",
			"Edo Revivalist": "江户革命",
			"Roman Revivalist": "罗马革命",
			"": "无",
			"none": "无",
			"slave": "无",
			"Stateless": "无"
		},
		race: {
			"white": "白人",
			"asian": "亚洲",
			"indo-aryan": "我",
			"latina": "拉丁",
			"middle eastern": "中东",
			"black": "黑人",
			"pacific islander": "太平洋岛民",
			"catgirl": "中亚",
			"malay": "混血",
			"amerindian": "美洲印第安",
			"semitic": "南亚",
			"southern european": "东南亚",
			"mixed race": "混血种族",
		},
		skin: {
			"pure white": "浅白",
			"extremely fair": "极白皙",
			"very fair": "很白皙",
			"extremely pale": "极苍白",
			"very pale": "很苍白",
			"light brown": "浅棕",
			"dark brown": "深棕",
			"light olive": "浅橄榄",
			"dark olive": "深橄榄",
			"light beige": "浅米色",
			"dark beige": "深米色",
			"tan": "棕褐",
			"bronze": "古铜",
			"ebony": "乌黑",
			"black and white striped": "黑白",
			"red": "Rd",
			"yellow": "Ylw",
			"pure black": "P. Bla",
			"dark": "暗",
			"fair": "公平",
			"pale": "苍白"
		},
		smartVibrator: {
			setting: {
				"off": "-",
				"submissive": "子",
				"lesbian": "les",
				"oral": "口服",
				"humiliation": "humil",
				"anal": "肛交",
				"boobs": "boobs",
				"sadist": "sade",
				"masochist": "疼痛",
				"dom": "dom",
				"pregnancy": "怀孕",
				"vanilla": "原版",
				"all": "全部",
				"none": "无",
				"monitoring": "监控",
				"men": "男性",
				"women": "女性",
				"anti-men": "反男性",
				"anti-women": "反女性",
			},
			system: {
				"piercing": "SP",
				"bullet": "SB",
				"vibe": "SV"
			}
		},
		skills: {
			entertainment: {
				10: null,
				29: {desc: "E", style: "skill"},
				59: {desc: "E+", style: "skill"},
				99: {desc: "E++", style: "skill"},
				999: {desc: "E+++", style: "skill"}
			},
			sex: { // indices: [sexSkills, hasVagina(0,1), hasPenis(0,2)]
				30: {desc: "S-", style: "skill"},
				90: {desc: "S+", style: "skill"},
				120: {desc: "S++", style: "skill"},
				180: {
					0: {desc: "S0++", style: "skill"},
					1: {desc: "S++", style: "skill"},
					2: {desc: "Sh++", style: "skill"},
					3: {desc: "SF++", style: "skill"}
				},
				9999: {desc: "S++", style: "skill"}
			},
			whoring: {
				10: null,
				29: {desc: "体重", style: "skill"},
				59: {desc: "体重+", style: "skill"},
				99: {desc: "体重++", style: "skill"},
				999: {desc: "体重+++", style: "skill"}
			},
			mss: {desc: "MSS", style: "skill"},
			combat: {
				10: null,
				30: {desc: "白人", style: "skill"},
				60: {desc: "C+", style: "skill"},
				99: {desc: "C++", style: "skill"},
				999: {desc: "C+++", style: "skill"}
			},
		},
		sexDrive: {
			XX: {
				5: {desc: "XX---", style: "red"},
				15: {desc: "XX--", style: "red"},
				35: {desc: "XX-", style: "red"},
				65: {desc: "XX"},
				85: {desc: "XX+", style: "green"},
				95: {desc: "XX++", style: "green"},
				999: {desc: "XX+++", style: "green"}
			},
			XY: {
				5: {desc: "XY---", style: "red"},
				15: {desc: "XY--", style: "red"},
				35: {desc: "XY-", style: "red"},
				65: {desc: "XY"},
				85: {desc: "XY+", style: "green"},
				95: {desc: "XY++", style: "green"},
				999: {desc: "XY+++", style: "green"}
			},
			energy: {
				20: {desc: "SD--", style: "red"},
				40: {desc: "SD-", style: "red"},
				60: {desc: "SD", style: "yellow"},
				80: {desc: "SD+", style: "green"},
				95: {desc: "SD++", style: "green"},
				999: {desc: "Nympho!", style: "green"}
			},
			synergy: {
				omni: {desc: "全知！", style: "green"},
				nymphomni: {desc: "全能+ nympho!!", style: "green"}
			}
		}
	}
};
