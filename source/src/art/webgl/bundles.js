App.Art.getOutfitBundlesData = function() {
return {
	
	// stockings
	"short stockings": {"figures":["短袜"]},
	"long stockings": {"figures":["长袜"]},
	"stirrup thighhighs": {"figures":["长袜"]},
	"stirrup pantyhose": {"figures":["长袜"]},
	
	// corset
	"a corset": {"figures":["束身衣紧"]},
	"an extreme corset": {"figures":["束身衣极端"]},
		
	// face acc
	"porcelain mask": {"figures":["瓷面具"]},
	
	// glasses
	"blurring glasses": {"figures":["Glasses"]},
	"corrective glasses": {"figures":["Glasses"]},
	"glasses": {"figures":["Glasses"]},
	
	// vaginal acc
	"dildo": {"figures":["Dildo 1"]},
	
	// buttplug
	"plug": {"figures":["肛塞 1"]},
	"large plug": {"figures":["肛塞 2"]},
	"huge plug": {"figures":["肛塞 3"]},
	"long plug": {"figures":["肛塞 1"]},
	"long, large plug": {"figures":["肛塞 2"]},
	"long, huge plug": {"figures":["肛塞 3"]},
	
	// collars
	"ancient Egyptian": {"figures":["HN项圈"]},
	"bell collar": {"figures":["G8CatgirlCollar"]},
	"bowtie": {"figures":["女仆装项圈"]},
	"neck tie": {"figures":["可爱 Kawaii 服装领带 G8"]},
	"cruel retirement counter": {"figures":["怀孕项圈"]}, // TMP
	"dog collar": {"figures":["DubTH_DogPlay_Collar"]},
	"dog collar and a leash": {"figures":["DubTH_DogPlay_Collar"]}, // needs a leash?
	"heavy gold": {"figures":["Dalila项链"]},
	"leather with cowbell": {"figures":["G8CatgirlCollar"]}, // TMP
	"neck corset": {"figures":["neck-corset-V5"]},
	"nice retirement counter": {"figures":["怀孕项圈"]}, // TMP
	"preg biometrics": {"figures":["怀孕项圈"]},
	"pretty jewelry": {"figures":["GlamSpy_Necklace"]},
	"satin choker": {"figures":["戒指项圈"]},
	"shock punishment": {"figures":["ShockCollar"]},
	"silk ribbon": {"figures":["浪荡女仆领结"]}, // TMP
	"stylish leather": {"figures":["DubTH_DogPlay_Collar"]},
	"tight steel": {"figures":["Collar_T3"]},
	"uncomfortable leather": {"figures":["DragiHadzitosic-BondageGirl-Collar"]},
	
	// shoes
	"flats": {
		"figures": ["变形泵头平底鞋"],
		"materials": ["Morphing Pumps Flats_Lining", "Morphing Pumps Flats_LiningHeel", "Morphing Pumps Flats_Upper", "Morphing Pumps Flats_UpperHeel", "Morphing Pumps Flats_Heel", "Morphing Pumps Flats_Sole", "Morphing Pumps Flats_Footbed"]
	},	
	"heels": {
		"figures": ["流行社交鞋"],
		"materials": ["TrendingSocials Shoes_Heels", "TrendingSocials Shoes_SolesUpper", "TrendingSocials Shoes_Backs", "TrendingSocials Shoes_ToeStraps", "TrendingSocials Shoes_Straps2", "TrendingSocials Shoes_Straps1"]
	},	
	"pumps": {
		"figures": ["经典泵头鞋"],
		"materials": ["Classic Pumps_UpperOuter", "Classic Pumps_Heel", "Classic Pumps_Sole", "Classic Pumps_Trim"]
	},	
	"boots": {
		"figures": ["高筒靴 6"],
		"materials": ["High Boots 6_L3", "High Boots 6_HeelTip", "High Boots 6_L2", "High Boots 6_L1", "High Boots 6_SoleSide", "High Boots 6_Sole", "High Boots 6_Heel", "High Boots 6_Metal_HBoots6R", "High Boots 6_Zip_HBoots6R", "High Boots 6_HeelTip_HBoots6R", "High Boots 6_L3_HBoots6R", "High Boots 6_L1_HBoots6R", "High Boots 6_Inner_HBoots6R", "High Boots 6_L2_HBoots6R", "High Boots 6_Sole_HBoots6R", "High Boots 6_SoleSide_HBoots6R", "High Boots 6_Heel_HBoots6R"]
	},
	"platform shoes": {
		"figures": ["平台靴"],
		"materials": ["Platform Boots_Sole", "Platform Boots_L2", "Platform Boots_L1", "Platform Boots_L3", "Platform Boots_L5", "Platform Boots_HeelTip", "Platform Boots_Heel", "Platform Boots_L4", "Platform Boots_Inner"]
	},
	"platform heels": {
		"figures": ["平台泵头鞋 3"],
		"materials": ["Platform Pumps 3_SoleSide", "Platform Pumps 3_Sole", "Platform Pumps 3_Side", "Platform Pumps 3_Platform", "Platform Pumps 3_L2", "Platform Pumps 3_L1", "Platform Pumps 3_Heel"]
	},
	
	"extreme heels": {
		"figures": ["极端高跟鞋"],
	},
	"extreme platform heels": {
		"figures": ["极端高跟鞋 2"],
	},
	
	// outfits
	"attractive lingerie": {
		"figures": ["AS2_Body1"],
		"flags": ["hideDick", "hideNipples"],
		"overrides": {
			"long stockings": "attractive lingerie#long stockings"
		},
		"shoeColor": "#FFFFFF"
	},
	"attractive lingerie#long stockings": {
		"figures": ["AS2_Socks"]
	},
	"attractive lingerie for a pregnant woman": {
		"figures": ["AS2_Babydoll2", "AS2_Pantie"],
		"flags": ["hideDick", "hideNipples"],
		"overrides": {
			"long stockings": "attractive lingerie for a pregnant woman#long stockings"
		},
		"shoeColor": "#FFFFFF"
	},
	"attractive lingerie for a pregnant woman#long stockings": {
		"figures": ["AS2_Socks", "AS2_Susp"]
	},
	"a comfortable bodysuit": {
		"figures": ["暗黑公主连体衣"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"overrides": {
			"boots": "a comfortable bodysuit#boots"
		},
		"shoeColor": "#010101"
	},
	"a comfortable bodysuit#boots": {
		"figures": ["暗黑公主短靴"],
	},
	"a slutty klan robe": {
		"figures": ["荡妇克兰长袍"],
		"flags": ["hideDick", "hideHair", "hideNipples", "applyBulge"],
		"shoeColor": "#800000"
	},
	"a klan robe": {
		"figures": ["克兰长袍"],
		"flags": ["hideDick", "hideHair", "hideNipples", "applyBulge"],
		"shoeColor": "#800000"
	},
	"a bunny outfit": {
		"figures": ["兔女郎套装", "兔耳"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"overrides": {
			"heels": "a bunny outfit#heels",
			"satin choker": "a bunny outfit#satin choker",
			"hand gloves": "a bunny outfit#hand gloves"
		},
		"shoeColor": "#7E7975"
	},
	"a bunny outfit#heels": {
		"figures": ["兔女郎鞋子"],
	},
	"a bunny outfit#satin choker": {
		"figures": ["兔女郎颈圈"]
	},
	"a bunny outfit#hand gloves": {
		"figures": ["兔兔手套"]
	},
	"a penitent nuns habit": {
		"figures": ["Nun_Outfit"],
		"flags": ["hideDick", "hideHair", "hideNipples", "applyBulge"],
		"shoeColor": "#888888"
	},
	"a fallen nuns habit": {
		"figures": ["修女服装", "修女帽子", "修女内裤"],
		"flags": ["hideDick", "hideHair", "hideNipples", "applyBulge"],
		"overrides": {
			"long stockings": "a fallen nuns habit#long stockings"
		},
		"shoeColor": "#010101"
	},
	"a fallen nuns habit#long stockings": {
		"figures": ["修女长袜"]
	},
	"an apron": {
		"figures": ["Apron"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#C57A7A"
	},
	"a burkini": {
		"figures": ["Burkini"],
		"flags": ["hideDick", "hideNipples", "hideHair", "applyBulge"],
		"shoeColor": "#151540"
	},
	"a burqa": {
		"figures": ["Burqa"],
		"flags": ["hideDick", "hideNipples", "hideHair", "applyBulge"],
		"shoeColor": "#2A2A3F"
	},
	"harem gauze": {
		"figures": ["哈arem服装"],
		"flags": ["hideDick"],
		"shoeColor": "#1D5B81"
	},
	"a mounty outfit": {
		"figures": ["山地警察帽子", "山地警察夹克", "Mounty Pants"],
		"flags": ["hideDick", "hideNipples", "hideHair"],
		"shoeColor": "#860505"
	},
	/*
	"a hijab and abaya": {
		"figures": ["Hijab", "Abaya"],
		"flags": ["hideDick", "hideNipples", "hideHair"],
		"shoeColor": "#1F2227"
	},
	*/
	"a hijab and blouse": {
		"figures": ["Hijab", "花衬衫", "Capris"],
		"flags": ["hideDick", "hideNipples", "hideHair"],
		"shoeColor": "#8A7B88"
	},
	"uncomfortable straps": {
		"figures": ["不舒服的肩带", "不舒服的手镯", "不舒服的腿带"],
		"flags": [],
		"shoeColor": "#020202"
	},
	"chains": {
		"figures": ["Chains"],
		"flags": [],
		"shoeColor": "#FFFFFF"
	},
	"shibari ropes": {
		"figures": ["Shibari"],
		"flags": [],
		"shoeColor": "#AD9461"
	},
	"a toga": {
		"figures": ["Toga"],
		"flags": ["hideDick", "hideNipples"],
		"shoeColor": "#997038"
	},
	"a schutzstaffel uniform": {
		"figures": ["冲锋队制服"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#E6E6E6"
	},
	"a slutty schutzstaffel uniform": {
		"figures": ["下流的冲锋队制服"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#E6E6E6"
	},
	"a slave gown": {
		"figures": ["奴隶长裙 2"],
		"flags": [],
		"shoeColor": "#A2A2A2"
	},
	"slave rags": {
		"figures": ["奴隶长袍"],
		"flags": ["hideNipples"],
		"shoeColor": "#B69C74"
	},
	"a dirndl": {
		"figures": ["Dirndl"],
		"flags": ["hideNipples"],
		"shoeColor": "#684346"
	},
	"lederhosen": {
		"figures": ["皮革上衣", "皮革裤子"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#9B9999"
	},
	"petite admi outfit": {
		"figures": ["娇小阿米连衣裙", "娇小阿米内裤", "娇小阿米装饰"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"overrides": {
			"heels": "petite admi outfit#heels"
		},
		"shoeColor": "#85869F"
	},
	"petite admi outfit#heels": {
		"figures": ["娇小阿米高跟鞋"],
	},
	"a slutty pony outfit": {
		"figures": [" slutty Pony 装扮面具", "廉价马装戒指", "廉价马装套装", "廉价马装口套"],
		"flags": ["hideNipples", "hideHair"],
		"overrides": {
			"boots": "a slutty pony outfit#boots"
		},
		"shoeColor": "#7F7F7F"
	},
	"a slutty pony outfit#boots": {
		"figures": ["廉价马装靴子"],
	},
	"a long qipao": {
		"figures": ["长旗袍"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#3E323B"
	},
	"a maternity dress": {
		"figures": ["孕妇裙 2"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#9D6D49"
	},
	"a nice nurse outfit": {
		"figures": ["护士制服", "护士帽"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#3A616C"
	},
	"a slutty nurse outfit": {
		"figures": ["性感护士文胸", "性感护士连衣裙", "性感护士内衣", "性感护士帽子"],
		"flags": ["hideDick", "hideNipples"],
		"overrides": {
			"pretty jewelry": "a slutty nurse outfit#pretty jewelry",
			"boots": "a slutty nurse outfit#boots"
		},
		"shoeColor": "#E6E6E6"
	},
	"a slutty nurse outfit#pretty jewelry": {
		"figures": ["性感护士项链"]
	},
	"a slutty nurse outfit#boots": {
		"figures": ["性感护士靴子"],
	},
	"a slutty maid outfit": {
		"figures": ["性感女仆连衣裙", "性感女仆发带", "浪荡女仆发带"],
		"flags": ["hideNipples"],
		"overrides": {
			"heels": "a slutty maid outfit#heels",
			"silk ribbon": "a slutty maid outfit#silk ribbon"
		},
		"shoeColor": "#0D0D0D"
	},
	"a slutty maid outfit#heels": {
		"figures": ["浪荡女仆鞋子"],
	},
	"a slutty maid outfit#silk ribbon": {
		"figures": ["浪荡女仆领结"]
	},
	"a nice maid outfit": {
		"figures": ["女仆发带", "女仆束身衣", "女仆内裤", "女仆短裙", "女仆上衣"],
		"flags": ["hideDick", "hideNipples"],
		"overrides": {
			"silk ribbon": "a nice maid outfit#silk ribbon",
			"elbow gloves": "a nice maid outfit#elbow gloves",
			"long stockings": "a nice maid outfit#long stockings"
		},
		"shoeColor": "#949494"
	},
	"a nice maid outfit#silk ribbon": {
		"figures": ["女仆领饰"]
	},
	"a nice maid outfit#elbow gloves": {
		"figures": ["女仆袖子左", "女仆袖子右"]
	},
	"a nice maid outfit#long stockings": {
		"figures": ["女仆长袜左", "女仆长袜右"]
	},
	"a police uniform": {
		"figures": ["警察帽子", "警察制服"],
		"flags": ["hideDick", "hideNipples", "hideHair", "applyBulge"],
		"overrides": {
			"flats": "a police uniform#flats"
		},
		"shoeColor": "#3E4D5C"
	},
	"a police uniform#flats": {
		"figures": ["警察鞋子"]
	},
	"a biyelgee costume": {
		"figures": ["比耶尔格连衣裙"],
		"flags": ["hideNipples"],
		"shoeColor": "#78393D"
	},
	"a one-piece swimsuit": {
		"figures": ["Swimsuit"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#B20000"
	},
	"a sports bra": {
		"figures": ["运动背心"],
		"flags": ["hideNipples"],
		"shoeColor": "#1C3030"
	},
	"a striped bra": {
		"figures": ["条纹背心"],
		"flags": ["hideNipples"],
		"shoeColor": "#749CB4"
	},
	"a sweater": {
		"figures": ["Sweater"],
		"flags": ["hideNipples"],
		"shoeColor": "#5D2A29"
	},
	"a sweater and cutoffs": {
		"figures": ["Sweater", "Cutoffs"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#5D2A29"
	},
	"a sweater and panties": {
		"figures": ["Sweater", "Panties"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#5D2A29"
	},
	"a t-shirt": {
		"figures": ["Shirt"],
		"flags": ["hideNipples"],
		"shoeColor": "#7E888E"
	},
	"a t-shirt and jeans": {
		"figures": ["Shirt", "Jeans"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#7E888E"
	},
	"a t-shirt and panties": {
		"figures": ["Shirt", "Panties"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#7E888E"
	},
	"a t-shirt and thong": {
		"figures": ["Shirt", "Thong"],
		"flags": ["hideDick", "hideNipples"],
		"shoeColor": "#7E888E"
	},
	"a tank-top": {
		"figures": ["背心"],
		"flags": ["hideNipples"],
		"shoeColor": "#1F2138"
	},
	"a tank-top and panties": {
		"figures": ["背心", "Panties"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#1F2138"
	},
	"a thong": {
		"figures": ["Thong"],
		"flags": ["hideDick"],
		"shoeColor": "#0D0D0D"
	},
	"a tube top": {
		"figures": ["吊带背心"],
		"flags": ["hideNipples"],
		"shoeColor": "#8E2E2E"
	},
	"a tube top and thong": {
		"figures": ["吊带背心", "Thong"],
		"flags": ["hideDick", "hideNipples"],
		"shoeColor": "#8E2E2E"
	},
	"an oversized t-shirt": {
		"figures": ["宽松衬衫"],
		"flags": ["hideDick", "hideNipples"],
		"shoeColor": "#714054"
	},
	"a leotard": {
		"figures": ["Leotard"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#151365"
	},
	"an oversized t-shirt and boyshorts": {
		"figures": ["宽松衬衫", "男式短裤"],
		"flags": ["hideDick", "hideNipples"],
		"shoeColor": "#714054"
	},
	"boyshorts": {
		"figures": ["男式短裤"],
		"flags": ["hideDick"],
		"shoeColor": "#B0406F"
	},
	"panties": {
		"figures": ["Panties"],
		"flags": ["hideDick", "applyBulge"],
		"shoeColor": "#351316"
	},
	"pasties": {
		"figures": ["乳贴左", "乳贴右"],
		"flags": ["hideNipples"],
		"shoeColor": "#404045"
	},
	"panties and pasties": {
		"figures": ["乳贴左", "乳贴右", "Panties"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#351316"
	},
	"spats and a tank top": {
		"figures": ["Spats", "背心"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#1F2138"
	},
	"sport shorts": {
		"figures": ["运动短裤"],
		"flags": ["hideDick", "applyBulge"],
		"shoeColor": "#253E43"
	},
	"sport shorts and a sports bra": {
		"figures": ["运动短裤", "运动背心"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#1C3030"
	},
	"sport shorts and a t-shirt": {
		"figures": ["运动短裤", "Shirt"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#7E888E"
	},
	"stretch pants and a crop-top": {
		"figures": ["束裤", "短上衣"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#263F57"
	},
	"leather pants and a tube top": {
		"figures": ["皮裤", "吊带背心"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#0B0B0B"
	},
	"leather pants and pasties": {
		"figures": ["皮裤", "乳贴左", "乳贴右"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#0B0B0B"
	},
	"leather pants": {
		"figures": ["皮裤"],
		"flags": ["hideDick", "applyBulge"],
		"shoeColor": "#0B0B0B"
	},
	"striped underwear": {
		"figures": ["条纹背心", "条纹内裤"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#749CB4"
	},
	"cutoffs": {
		"figures": ["Cutoffs"],
		"flags": ["hideDick", "applyBulge"],
		"shoeColor": "#525357"
	},
	"cutoffs and a t-shirt": {
		"figures": ["Cutoffs", "Shirt"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#7E888E"
	},
	"jeans": {
		"figures": ["Jeans"],
		"flags": ["hideDick", "applyBulge"],
		"shoeColor": "#4C6B82"
	},
	"a button-up shirt": {
		"figures": ["纽扣衬衫"],
		"flags": ["hideNipples"],
		"shoeColor": "#C1C1C1"
	},
	"a button-up shirt and panties": {
		"figures": ["纽扣衬衫", "Panties"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#C1C1C1"
	},
	"a bra": {
		"figures": ["Bra"],
		"flags": ["hideNipples"],
		"shoeColor": "#393939"
	},
	"a skimpy loincloth": {
		"figures": ["围裙短裙"],
		"flags": [],
		"shoeColor": "#7F613D"
	},
	"battlearmor": {
		"figures": ["战斗铠甲"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#363739"
	},
	"a scalemail bikini": {
		"figures": ["鳞甲胸衣", "鳞甲内裤"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"overrides": {
			"flats": "a scalemail bikini#flats"
		},
		"shoeColor": "#645A50"
	},
	"a scalemail bikini#flats": {
		"figures": ["鳞甲凉鞋"]
	},
	"a mini dress": {
		"figures": ["迷你连衣裙"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#92024B"
	},
	"a cybersuit": {
		"figures": ["Cybersuit"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"overrides": {},
		"shoeColor": "#393A4F"
	},
	"slutty jewelry": {
		"figures": ["Bangles"],
		"flags": [],
		"shoeColor": "#FFCC00"
	},
	"a slutty outfit": {
		"figures": ["性感上衣", "性感裤子"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"overrides": {
			"flats": "a slutty outfit#flats",
			"pretty jewelry": "a slutty outfit#pretty jewelry"
		},
		"shoeColor": "#8E1B1E"
	},
	"a slutty outfit#flats": {
		"figures": ["性感靴子"]
	},
	"a slutty outfit#pretty jewelry": {
		"figures": ["性感项链"]
	},
	"overalls": {
		"figures": ["Overalls"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#444749"
	},
	"overalls and flannel": { // TODO: needs flannel
		"figures": ["Overalls"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#444749"
	},
	"restrictive latex": {
		"figures": ["限制性乳胶"],
		"flags": ["hideDick", "hideHair", "applyBulge"],
		"shoeColor": "#010101"
	},
	"clubslut netting": {
		"figures": ["俱乐部 slut 网状内衣"],
		"flags": [],
		"shoeColor": "#FF388A"
	},
	"a cheerleader outfit": {
		"figures": ["Cheerleader"],
		"flags": ["hideDick", "hideNipples"],
		"shoeColor": "#000000"
	},
	"kitty lingerie": {
		"figures": ["猫咪背心", "猫咪内裤"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"overrides": {
			"satin choker": "kitty lingerie#satin choker"
		},
		"shoeColor": "#513F48"
	},
	"kitty lingerie#satin choker": {
		"figures": ["猫咪项圈"]
	},
	"striped panties": {
		"figures": ["条纹内裤"],
		"flags": ["hideDick", "applyBulge"],
		"shoeColor": "#90BCD2"
	},
	"a schoolgirl outfit": {
		"figures": ["女学生腹部穿刺", "女学生内裤", "女学生短裙", "女学生衬衫"],
		"flags": ["hideDick", "hideNipples"],
		"overrides": {
			"satin choker": "a schoolgirl outfit#satin choker",
			"long stockings": "a schoolgirl outfit#long stockings"
		},
		"shoeColor": "#ECECEC"
	},
	"a schoolgirl outfit#satin choker": {
		"figures": ["女学生项圈"]
	},
	"a schoolgirl outfit#long stockings": {
		"figures": ["女学生丝袜"]
	},
	"slutty business attire": {
		"figures": ["秘书短裙", "秘书背心"],
		"flags": ["hideDick", "hideNipples"],
		"overrides": {
			"glasses": "slutty business attire#glasses",
			"corrective glasses": "slutty business attire#glasses",
			"long stockings": "slutty business attire#long stockings"
		},
		"shoeColor": "#1E1E1E"
	},
	"slutty business attire#glasses": {
		"figures": ["秘书眼镜"]
	},
	"slutty business attire#long stockings": {
		"figures": ["秘书丝袜"]
	},
	"a monokini": {
		"figures": ["Monokini"],
		"flags": ["hideDick", "applyBulge"],
		"shoeColor": "#1C1F4E"
	},
	"a string bikini": {
		"figures": ["吊带比基尼下装", "吊带比基尼上装"],
		"flags": [],
		"shoeColor": "#B02D2D"
	},
	"conservative clothing": {
		"figures": ["花衬衫", "Capris"],
		"flags": ["hideDick", "hideNipples"],
		"shoeColor": "#888276"
	},
	"a courtesan dress": {
		"figures": ["交际花束胸衣", "交际花短裙", "交际花手套"],
		"flags": ["hideDick", "hideNipples"],
		"shoeColor": "#552727"
	},
	"a gothic lolita dress": {
		"figures": ["哥特洛丽塔连衣裙"],
		"flags": ["hideDick", "hideNipples"],
		"shoeColor": "#686665"
	},
	"a halter top dress": {
		"figures": ["吊带背心连衣裙"],
		"flags": ["hideDick", "hideNipples"],
		"shoeColor": "#171B30"
	},
	"a bimbo outfit": {
		"figures": ["萌妹短裙", "萌妹衬衫", "Bra", "Thong v2"],
		"flags": ["hideDick", "hideNipples"],
		"shoeColor": "#6F0756"
	},
	"nice business attire": {
		"figures": ["西装外套上衣", "Jeans v2"],
		"flags": ["hideDick", "hideNipples"],
		"shoeColor": "#BEBDBC"
	},
	"a ball gown": {
		"figures": ["晚礼服"],
		"flags": ["hideDick", "hideNipples"],
		"shoeColor": "#000000"
	},
	"a chattel habit": {
		"figures": [" chattel 裙子", " chattel 头饰", " chattel 体套", " chattel 结"],
		"flags": ["hideDick", "hideNipples", "hideHair"],
		"shoeColor": "#676666"
	},
	"battledress": {
		"figures": ["战斗服上衣", "战斗服裤子"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#586B8B"
	},
	"a succubus outfit": {
		"figures": [" succubus 背部", "魅魔腹部", "魅魔双手", "魅魔双脚", "魅魔躯干", "魅魔角", "魅魔尾巴", "魅魔翅膀", "魅魔尖刺"],
		"flags": ["hideNipples"],
		"overrides": {},
		"shoeColor": "#1A1A1A"
	},
	"a kimono": {
		"figures": ["Kimono"],
		"flags": ["hideDick", "hideNipples"],
		"shoeColor": "#9D717A"
	},
	"Western clothing": {
		"figures": ["牛仔女郎服装", "牛仔女郎上衣"],
		"flags": ["hideNipples"],
		"shoeColor": "#75716B"
	},
	"a Santa dress": {
		"figures": ["圣诞老人服装"],
		"flags": ["hideNipples"],
		"shoeColor": "#9C1517"
	},
	"a slutty qipao": {
		"figures": ["性感旗袍"],
		"flags": ["hideNipples"],
		"shoeColor": "#4D1237"
	},
	"a huipil": {
		"figures": ["原住民连衣裙"],
		"flags": ["hideDick", "hideNipples"],
		"shoeColor": "#995E36"
	},
	"a hanbok": {
		"figures": ["Chima", "ChimaLayer", "Jeogori"],
		"flags": ["hideDick", "hideNipples"],
		"shoeColor": "#7A4949"
	},
	"a red army uniform": {
		"figures": ["红军制服"],
		"flags": ["hideDick", "hideNipples"],
		"shoeColor": "#644F52"
	},
	"a military uniform": {
		"figures": ["军用制服"],
		"flags": ["hideDick", "hideNipples"],
		"shoeColor": "#5D503F"
	},
	"a latex catsuit": {
		"figures": ["乳胶连体衣"],
		"flags": ["hideDick", "hideNipples", "applyBulge"],
		"shoeColor": "#000000"
	},
	"a tight Imperial bodysuit": {
		"figures": ["帝国紧身衣"],
		"flags": ["hideDick", "hideNipples", "hideHair", "applyBulge"],
		"shoeColor": "#494847"
	},
	"Imperial Plate": {
		"figures": ["帝国铠甲"],
		"flags": ["hideDick", "hideNipples", "hideHair"],
		"shoeColor": "#141916"
	},

	// hair
	"short#afro": {
		"figures": ["亚拉发型"],
		"materials": ["yara_scalp", "yara_hair"]
	},
	"short#cornrows": {
		"figures": ["Lush"],
		"materials": ["lush_s4studio_mesh_4"]
	},
	"short#bun": {
		"figures": ["阿迪亚发型"],
		"materials": ["adia_scalp", "adia_hair"]
	},
	"short#neat": {
		"figures": ["萨米拉发型"],
		"materials": ["samira_scalp", "samira_hair"]
	},
	"short#strip": {
		"figures": ["叛军发型"],
		"materials": ["rebel_scalp", "rebel_hair"]
	},
	"short#tails": {
		"figures": ["金利发型 G8"],
		"materials": ["kinley_scalp", "kinley_hair_thin_strands", "kinley_hair_long", "kinley_hair_strands", "kinley_hair_base", "kinley_hair_tie"]
	},
	"short#up": {
		"figures": ["皮娜发型 G8F"],
		"materials": ["pina_scalp", "pina_hair1", "pina_hair2"]
	},
	"short#ponytail": {
		"figures": ["Ponytail"],
		"materials": ["ponytail_scalp", "ponytail_hair1", "ponytail_hair2", "ponytail_hair3", "ponytail_holder"]
	},
	"short#braided": {
		"figures": ["LLF-MishkaGeBase1"],
		"materials": ["mishka_scalp", "mishka_hair1", "mishka_hair2", "mishka_hair3"]
	},
	"short#dreadlocks": {
		"figures": ["Dreads"],
		"materials": ["dreads_scalp", "dreads_hair"]
	},
	"short#permed": {
		"figures": ["IchigoHair"],
		"materials": ["ichigo_scalp", "ichigo_hair1", "ichigo_hair2"]
	},
	"short#curled": {
		"figures": ["哈瓦那发型"],
		"materials": ["havana_hair"]
	},
	"short#luxurious": {
		"figures": ["Rose59"],
		"materials": ["rose59_geom_00"]
	},
	"short#messy bun": {
		"figures": ["Krayon 发型"],
		"materials": ["krayon_scalp", "krayon_hair1", "krayon_hair2", "krayon_hair3", "krayon_hair4"]
	},
	"short#messy": {
		"figures": ["MessyHairG3"],
		"materials": ["messy_scalp", "messy_hair"]
	},
	"short#eary": {
		"figures": ["GeorginaHair"],
		"materials": ["georgina_scalp", "georgina_hair1", "georgina_hair2"]
	},
	"short#undercut": {
		"figures": ["编辑女性发型"],
		"materials": ["edit_scalp", "edit_hair"]
	},
	"short#bangs": {
		"figures": ["Neko 发型 Genesis 8 女性"],
		"materials": ["neko_scalp", "neko_hair"]
	},
	"short#hime": {
		"figures": ["Nyohair"],
		"materials": ["nyo_scalp", "nyo_hair"]
	},
	"short#drills": {
		"figures": ["Didar"],
		"materials": ["didar_didar"]
	},
	/*
	"short#bald": {
		"figures": [],
		"materials": []
	},
	"short#shaved": {
		"figures": [],
		"materials": []
	},
	*/
	"short#buzzcut": {
		"figures": [],
		"materials": ["shaved_face", "shaved_torso"]
	},
	"short#trimmed": {
		"figures": [],
		"materials": ["shaved_face", "shaved_torso"]
	},
	"short#double buns": {
		"figures": ["Gaze"],
		"materials": ["gaze_s4studio_mesh_3"]
	},
	"short#chignon": {
		"figures": ["BaronessHR"],
		"materials": ["baroness_scalp", "baroness_hair"]
	},
	"short#french twist": {
		"figures": ["HR TIGER 发辫 G2F"],
		"materials": ["tiger_scalp", "tiger_hair"]
	},
	"short#crown braid": {
		"figures": ["Sky293"],
		"materials": ["sky293_s4studio_mesh_2"]
	},
	"short#dutch braid": {
		"figures": ["Carrousel"],
		"materials": ["carrousel_dicksquad"]
	},
	"short#double dutch braid": {
		"figures": ["HR TIGER 发辫 G2F"],
		"materials": ["tiger_scalp", "tiger_hair"]
	},
	/*
	"short#pixie cut": {
		"figures": [],
		"materials": []
	},
	"short#bob cut": {
		"figures": [],
		"materials": []
	},
	*/
	"long#afro": {
		"figures": ["亚拉发型"],
		"materials": ["yara_scalp", "yara_hair"]
	},
	"long#cornrows": {
		"figures": ["Lush"],
		"materials": ["lush_s4studio_mesh_4"]
	},
	"long#bun": {
		"figures": ["Sky158"],
		"materials": ["sky158_groupname"]
	},
	"long#neat": {
		"figures": ["萨米拉发型"],
		"materials": ["samira_scalp", "samira_hair"]
	},
	"long#strip": {
		"figures": ["Wanda"],
		"materials": ["wanda_groupname"]
	},
	"long#tails": {
		"figures": ["Suckerpunch"],
		"materials": ["suckerpunch_hair"]
	},
	"long#up": {
		"figures": ["Inkstone"],
		"materials": ["inkstone_groupname"]
	},
	"long#ponytail": {
		"figures": ["Paraguay"],
		"materials": ["paraguay_group_1"]
	},
	"long#braided": {
		"figures": ["Butterfly160"],
		"materials": ["butterfly160_s4studio_mesh_1"]
	},
	"long#dreadlocks": {
		"figures": ["Sparks"],
		"materials": ["sparks_s4studio_mesh_2"]
	},
	"long#permed": {
		"figures": ["Nightwish"],
		"materials": ["nightwish_group_1"]
	},
	"long#curled": {
		"figures": ["Eyesonme"],
		"materials": ["eyesonme_hair"]
	},
	"long#luxurious": {
		"figures": ["Rose59"],
		"materials": ["rose59_geom_00"]
	},
	"long#messy bun": {
		"figures": ["Alice"],
		"materials": ["alice_group_1"]
	},
	"long#messy": {
		"figures": ["MessyHairG3"],
		"materials": ["messy_scalp", "messy_hair"]
	},
	"long#eary": {
		"figures": ["GeorginaHair"],
		"materials": ["georgina_scalp", "georgina_hair1", "georgina_hair2"]
	},
	"long#undercut": {
		"figures": ["Roulette"],
		"materials": ["roulette_roulette"]
	},
	"long#bangs": {
		"figures": ["Neko 发型 Genesis 8 女性"],
		"materials": ["neko_scalp", "neko_hair"]
	},
	"long#hime": {
		"figures": ["Peak"],
		"materials": ["peak_group_1"]
	},
	"long#drills": {
		"figures": ["LLF-BunnyCurls-G3"],
		"materials": ["bunny_scalp", "bunny_hair1", "bunny_hair2", "bunny_hair3", "bunny_hair4"]
	},
	/*
	"long#bald": {
		"figures": [],
		"materials": []
	},
	"long#shaved": {
		"figures": [],
		"materials": []
	},
	*/
	"long#buzzcut": {
		"figures": [],
		"materials": ["shaved_face", "shaved_torso"]
	},
	"long#trimmed": {
		"figures": [],
		"materials": ["shaved_face", "shaved_torso"]
	},
	"long#double buns": {
		"figures": ["Gaze"],
		"materials": ["gaze_s4studio_mesh_3"]
	},
	"long#chignon": {
		"figures": ["BaronessHR"],
		"materials": ["baroness_scalp", "baroness_hair"]
	},
	"long#french twist": {
		"figures": ["HR TIGER 发辫 G2F"],
		"materials": ["tiger_scalp", "tiger_hair"]
	},
	"long#crown braid": {
		"figures": ["Sky293"],
		"materials": ["sky293_s4studio_mesh_2"]
	},
	"long#dutch braid": {
		"figures": ["Carrousel"],
		"materials": ["carrousel_dicksquad"]
	},
	"long#double dutch braid": {
		"figures": ["HR TIGER 发辫 G2F"],
		"materials": ["tiger_scalp", "tiger_hair"]
	},
	/*
	"long#pixie cut": {
		"figures": [],
		"materials": []
	},
	"long#bob cut": {
		"figures": [],
		"materials": []
	},
	*/
};};