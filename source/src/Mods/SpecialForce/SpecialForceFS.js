// cSpell:ignore Valetudinarium, Harpyis, Machinis, caeli, patolli, ullamaliztli, huitzauhqui, Otomies, Excan
// cSpell:ignore Tlahtoloyan, Patecatl, Ixtlilton, yaoquizqueh, xoloitzcuintli, Toth, khopesh, Kemet, nakhtu-aa
// cSpell:ignore reureiopes, Montu, SPATHI, shoin, zukuri, Bakufu, Byoin, kanpo, igaku, Karasu, Shuri, gishis
// cSpell:ignore Eadokkuyado, yukata, Al-Hekma, girih, saifs, al-Shifa, junud, Eash, Alrukh, saghir, Kiraj
// cSpell:ignore muhandises, Hazirat, altayarayn, Alyans, asasiyun, shemagh, jians, Zhonghuá, Yiyuàn, zhongyi, shìbing
// cSpell:ignore Cháo, Chekù, jìshis, Jikù, feixíngyuán, Paedagogia
// cSpell:ignore CBRN, ATGM, AAMG, ammunitions, punji, camo, tacti-cool, Chobham, docu-dramas, thicc, divs, IFV's, AFV's
// CSpell:ignore trannies, futanarization
// CSpell:words hucows, upsized, incentivized, duking, obsequience

App.Mods.SF.fsIntegration = (function() {
	return {
		list,
		menu,
		flavourText,
		crisis,
	};

	function list() {
		const revivalisms = [
			'Arabian_Revivalism', 'Aztec_Revivalism', 'Chinese_Revivalism',
			'Edo_Revivalism', 'Egyptian_Revivalism', 'Multiculturalism',
			'Roman_Revivalism', 'Neo_Imperialism', "Antebellum_Revivalism"
		];
		const general = [
			'Asset_Expansionism', 'Body_Purism', 'Chattel_Religionism',
			'Degradationism', 'Eugenics', 'Gender_radicalism',
			'Gender_traditionalism', 'Hedonistic_Decadence', 'Maturity_Preferentialism',
			'Paternalism', 'Physical_Idealism', 'Repopulation',
			'Slave_Pastoralism', 'Slimness_Enthusiasm', 'Transformation_Fetishism',
			'Youth_Preferentialism'
		];
		return {revivalisms: revivalisms, general: general, all: general.concat(revivalisms)};
	}

	function selectedFSText(x) {
		let gift;
		let dec;
		let foods;
		let media;
		let slaves;
		let cages;
		let commonArea;
		let barracks;
		let armoury;
		let commandCenter;
		let drugLab;
		let personalItems;
		let droneBay;
		let garage;
		let vehicle;
		let hangar;
		let aircraft;
		let luxuries;
		let perimeter;
		let roleplaying;
		let colonel;
		const hyperPreg0 = V.seeHyperPreg > 0 ? 'hyper-' : '';
		const hyperPreg1 = V.seeHyperPreg > 0 ? 'hyper' : '';
		switch (x) {
			case 'Repopulation':
				dec = `人口复兴努力：专注于大规模繁殖，以复兴未来世界。`;
				gift = `为缓解上校对再人口主义的敌意，你赠予她一辆体型庞大、造型独特的装甲指挥车; 它旨在全面支持上校本人及其整个指挥部 & Communications needs in the field. Given its one-occupant design, it comes well supported with its global-uplink communications array, onboard super computer, shock and blast resistant interior foam padding, adjustable body harness, extended life support & CBRN protection suites, advanced waste removal systems, and its in-built pregnancy-support systems. Should she ever decide to take to the battlefield whilst ${hyperPreg1} pregnant herself, there is no vehicle in the world she would prefer over this one. Despite not yet being ${hyperPreg0}pregnant, she is impressed by how roomy, comfortable, and capable her new Command Vehicle is, despite its large profile. You see her using it quite a bit too, despite her body still being much smaller than the unit was designed for.`;
				foods = `士兵们享受着再殖教派的食物，这种食物比旧食物更好吃，而他们却完全不知道自己正在增加精液产量并促进排卵。`;
				media = `以 ${hyperPreg1} 孕妇为主题的杂志和色情作品在军队中广泛分发，以提高他们对生育的兴趣；他们观看的许多性场景现在都以大腹便便的孕妇为主角。`;
				slaves = `现在有${hyperPreg1}名怀孕的奴隶在场。许多新招募者对这些人病态地好奇，女性招募者一有空就会问她们很多问题。`;
				cages = `接待一小时后，所有有阴蒂的俘虏都会被迅速绑在检查椅上，由医生进行体外受精，随后被拖往附近的妇产科诊所。你的Firebase士兵竞标使用自己的精子来为新俘虏受精，而生育是阴蒂奴隶有资格接受基础训练的必要条件。`;
				commonArea = `公共区域外围和几张桌子旁都排着许多双层婴儿车，其中不少里面躺着小小的婴儿，正等着父亲或母亲的照料。不久的某一天，所有婴儿车都会满载。`;
				barracks = `兵营旁有一间空置的后室，后来被改造成正规的育婴室，由有爱心的奴隶照看。里面安装了用于普通士兵新生儿的常规保育箱，角落里甚至还装有一台先进保育箱，能让军官的奴隶孩子迅速长大。`;
				armoury = `军械库旁边有一间小巧透明的隔音室，一位临近退休的老兵在那里向一群在火力基地出生并长大的年幼孩子教授基本的枪械安全和射击术。与此同时，来这里领取武器的士兵常常用自己的家人来命名武器。据说目前火力基地的传统是：用第一个孩子的名字命名你的制式步枪，用第二个孩子的名字命名你的副武器，用私生子的名字命名你的手榴弹。`;
				commandCenter = `指挥中心中央有一个大型隔音游戏围栏，用磨砂玻璃建成。里面摆满了各种玩具和奢侈品，供待在里面的孩子们使用，旁边还有值得信赖且衣着得体的受雇保姆。周围值班的指挥与控制人员在不指挥外勤行动时，会来这里探望并陪他们众多的孩子玩耍。`;
				drugLab = `药物实验室得到了一间大型儿科诊室的补充，各种促进和增强儿童身心健康发育的药物在这里被研究、开发、测试，并配送给火基的后代。`;
				personalItems = `在大多数Firebase士兵的储物柜和行李袋中，你可以找到各种关于育儿和大家庭管理的书籍。你还可以找到几捆婴儿服装，以及一两瓶生育药片，这些药片的功能会根据库存所有者的性别而有所不同。`;
				droneBay = `你的奴隶捕捉无人机全都装上了微型扬声器，向无人机接触的准俘虏播放安抚信息，保证他们的血脉必定会在你的生态建筑中的新生活里延续下去。`;
				garage = `车库加装了一间额外的机房，但这间有着特殊的用途; it is a private research facility for the creation, improvement, and installation of newer, better, and more portable incubators. These incubators are cutting edge by global standards, pioneering the complex science of growing existing babies to become bigger, stronger, smarter, more beautiful, and of course, more fertile. All of this special machinery has a purpose, of course; 下一代熟练机械师和机组成员正迅速成长起来。`;
				vehicle = `你的每一辆主战坦克都配备了比以前更宽更高的炮塔，更奇怪的是，每个炮塔都是蛋形的。这种奇特形状实现了极端功能：多孕驾驶舱——坦克手不仅在其中控制车辆，还能怀胎、分娩和孕育自己的孩子。最新紧凑型常规孵化器排列在炮塔内壁，通过这些，你的坦克乘员已知能在装甲部队的职业生涯中制造并维持他们所有最新的孩子。众所周知，你的坦克乘员很少长时间离开车辆，正是因为这个原因，他们的后代也常选择成为坦克手。`;
				hangar = `机库是个洞穴般的巨大空间，当没有起降作业时，这里有许多开阔场地可供成群玩耍的孩子们奔跑嬉戏，也有许多地方可以简单地把婴儿车停放在不妨碍重要机组人员的位置。任何时候，这些开阔空间都被忙碌工作的男女飞行员们无人看管的孩子大量占用。机库最长的那面墙上还有一幅巨大而美丽的壁画，整体描绘了迄今为止由消防基地的飞行员和机组人员所生育的所有新生儿。这幅壁画不仅富有艺术性，也寄托着一种承诺：通过这众多后代，机库在可预见的未来将始终拥有充足的敬业飞行员和服务人员。`;
				aircraft = `在机库中众多的运输机里，可以发现一处独特的变化; since greater human quantity is a focus and priority of the Firebase, more seating has been carefully welded into the interiors of every passenger section, leading to tighter fits, but bigger troop payloads once the transport aircraft touch down. While it currently is uncomfortable for the troops, once the great many claimed and registered children of the current generation of Firebase troops grow up and seek to follow in their parent's footsteps, these abundant seating arrangements will be downright necessary to transport sufficient amounts of these hordes of hopefuls to and from future battles without leaving too many behind.`;
				luxuries = `Near the barracks, the residents of the Firebase are grateful to have the aid of the All-In-One Parenthood Infirmary. This impressively large and well-equipped facility is staffed with professionals from all over the arcology, and these certified midwives and midmen carry out all the services needed to help this place function as a refuge for personnel during all stages of parenthood; 它包含生育诊所、分娩诊所、产后工作坊的房间，甚至还有一个高容量的日托中心。`;
				perimeter = `前哨基地的室外入口处有一座简朴的户外游乐场，配有攀爬架、跷跷板、沙池、几个儿童戏水池以及许多其他儿童游乐设施。然而，游乐场四周环绕着高高的铁丝网围栏，中央矗立着一座威严的警卫塔，为派驻在此警戒的狙击手和观察员小队提供了有利的制高点。`;
				roleplaying = `如今，Firebase的大多数男人都成了父亲，在场的大多数奴隶都明显怀孕了。令人羡慕的少数人也在享受她们的${hyperPreg1}孕期，因为那些奴隶出于必要被分配较少职责，并有更多休息和食物。值得注意的是，缺席所属单位的怀孕士兵和工作人员数量出奇地高；其中相当一部分正在享受产假福利，在Firebase设施或上方生态建筑中他们以为舒适和私密的地方等待孕期结束或产后恢复。Firebase各处几乎都能看到不同年龄的后代；要么躺在成排的舒适寝具或婴儿车中（对于大量已认领并妥善登记的孩子），要么在成堆的婴儿笼中再次等待运往奴隶孤儿院（对于大量新生儿私生子）。`;
				colonel = `人口补充：上校花费了相当多的积蓄，制造并培育了一个与她年轻时的模样一模一样的奴隶（但戴着那副钢制项圈，她永远骗不了任何人）。此后，这个奴隶被反复用上校的DNA受精，因为上校自己并不想怀孕。这个奴隶服用了大量助孕药，目前被安置在火力基地一处特殊的僻静区域，学习育儿技巧并等待${hyperPreg0}孕期结束，之后她将接受训练和休养以恢复。当然，明年这个奴隶会再次受精，为这一堆再添一批……`;
				break;
			case 'Eugenics':
				dec = `优生学：通过仅限于社会精英的限制性繁殖计划来重建社会。`;
				gift = `为了缓和对优生学的敌意，你赠予上校一辆极其罕见且尊贵的私人载具，以彰显精英的血统：你送给上校一辆定制设计的名贵超级跑车，旨在让她无论在公路上还是越野时都能以最优雅的美学风格完美驾驶，同时具备出色的速度。它还具有惊人得离谱的耐用性和可靠性，即使遭到RPG火箭弹直接命中也能幸存并继续行驶。它拥有罕见的轻质复合材料底盘、车载语音激活AI私人助理、先进的防弹车窗、凯夫拉内衬防爆轮胎、防雷底盘、集成式长期生命维持与核生化防护系统，甚至还有一个乘客座位，可以带上朋友同行。她对自己这辆非凡而强大的新车如此奇特且性能出众感到震惊不已。你也看到她经常使用它，无论是在自由城中兜风还是处理日常杂务。`;
				foods = `对于在内部就餐的男兵，每顿饭都附赠一个免费避孕套。女兵得到的不是避孕套，而是一小包伪装成甜味硬糖的避孕药。`;
				media = `基地的大多数房间里都成摞放着关于无保护性行为诸多风险的免费小册子，而提供给部队的色情作品中，很大一部分都有魅力十足的表演者，并且只使用避孕套。`;
				slaves = `在这里服务的许多奴隶都已绝育，而那些没有绝育的则随身携带避孕套。`;
				cages = `每个新奴隶都由你生态建筑的精英派来的“人事”专家严格检查。少数满足苛刻标准的人会被安置在奴隶处理区后方的上等独立笼舍中。他们的训练将别具一格。`;
				commonArea = `公共区域现在多了一间小隔间，作为有意参加生态建筑精英公民考试的士兵的办公室。你经过时，居然看到一名较新的士兵正从隔间里出来。那人脸上带着充满希望的神情。`;
				barracks = `兵营储藏室旁那间简朴的职工休息室已被扩建并升级为豪华的“军官俱乐部”。这间战士酒廊只接纳军衔和地位足够的人员，内设私人酒吧、私人影院、会议室、室内花园，以及顶级专属性奴。`;
				armoury = `一群出身上层社会、训练有素的精英军械师被永久轮换派驻到火力基地。他们在任务间隙勤勉地根据需要为每一件装备重新上漆、改装工具、翻新或校准，只使用最精良的现代仪器和材料。因此，你的部队以世界上保养得最好的战斗装备之一代表你的生态建筑。`;
				commandCenter = `指挥中心的每个站点都有一支低调的“人事专家”团队。这些记分员负责不断统计值班指挥官和军官的才能、成败以及基因特征。每半年结束时得分最高者，会由这些团队编写的报告建议立即晋升为精英。就他们自身而言，他们工作非常坚定且极其诚实，似乎不受恐吓和贿赂影响。`;
				drugLab = `毒品实验室旁边增设了一间豪华的戒毒康复诊所，那些放纵过度、需要重新掌控自己的士兵和职员，可以在这里免费获得所需的帮助，重拾尊严。`;
				personalItems = `在大多数Firebase士兵的储物柜和行李袋里，你能找到各种自助书籍和自我提升读物。你还能找到几套精美的正装西装和/或连衣裙，以及一些定制休闲服装。通常还会有各式手帕和其他配饰，其质量因物主而异。`;
				droneBay = `你的奴隶抓捕无人机全都装上了微型扬声器，向那些即将被捕获、被无人机接触的人播放安抚信息，称他们现在的时间若用来在你的生态建筑中服侍更优越者，必定会更有价值。`;
				garage = `车库中还安装了一间额外的服务室，不过这一间有着特殊用途; it is a private command facility intended for the creation, improvement, and implementation of newer and better armor formation strategies and maneuvers. These stratagems are cutting edge by global standards, pioneering the complex science of attacking a variety of opposing forces so as to minimize overall casualties and maximize the demoralization, pacification, and capture of enemy personnel.`;
				vehicle = `火基地的每个车组组长都是精英，因此有权了解这些战略会议的内容。正因如此，每个车组在决定自己的装甲套件和装备配置以最好地适应下一任务所用战术方面，都拥有很大的权力。每个车组成员都是精心挑选的，每一辆载具单位都是独一无二的，唯一相似之处是它们共用的地面载具底盘类型。你的坦克车组以凭借独特且不可预测的个性和非常规单位编制，在装甲部队的服役生涯中多次从失败边缘夺取胜利而闻名。受这些光荣服役记录的激励，他们的后代常常选择自己成为载具车组成员。`;
				hangar = `机库是个巨大的洞穴般空间；在没有起降任务时，有许多开阔区域可供成群雄心勃勃的空军后备学员围在老兵和教官身边，学习更多专业技能，也有很多地方可以拿本好书放松一下，等待下一次伤员后送、空中突击或突击支援飞行任务的召唤。任何时候，这些开阔区域都被在此不忙的男女空军人员大量使用。机库最长的一面墙还绘有一幅巨大而美丽的壁画，描绘了这座火力基地迄今为止历史上所有著名的王牌飞行员和飞行教官。这幅壁画不仅富有艺术性，也寄托着一个承诺：凭借这批精英人员，机库应当始终拥有充足的技术娴熟的飞行员和维护人员储备，以服务于部队。`;
				aircraft = `在机库中众多的运输机里，可以发现一处独特的变化; 由于更高素质的人口是前哨基地的重点与优先事项，乘客座位已被成排的专用运输舱完全取代; every passenger now has a life-support enabled, environmentally-sealed, shock-absorbent, blast-resistant, and fireproof individual pod to climb into and remain inside of until their aircraft arrives at their intended destination. These pods are welded into the interiors of every passenger section, leading to an extreme degree of passenger survivability, even when crashed or shot down by enemy fire, but at the cost of smaller troop payloads once the transport aircraft touch down. While it currently is uncomfortable for the troops, once the proud few, specially bred and registered children of the current generation of Firebase troops grow up and seek to follow in their parent's footsteps, these advanced 'seating' arrangements will be downright necessary to protect the lives of the Firebase's greatest and scarcest asset; its Elite fighting personnel.`;
				luxuries = `Near the barracks, the residents of the Firebase are grateful to have the aid of the Aristocracy Academy. This impressively large and well-equipped facility is staffed with Elites from all over the arcology, and these impeccable men and women carry out all the services needed to help this place function as a part-time 'Finishing School' for all members of the Firebase; 该课程专门训练不修边幅的士兵和职员成为得体的淑女与绅士; 如何以最优雅的方式穿着、言谈、举止、跳舞，并应对各种十足的平民场景。`;
				perimeter = `前哨基地的室外入口处设有一所杰出的军官学院，配有最先进的讲堂、多用途作战室、战斗训练室、私人住宿舱、几个沙坑以及许多其他训练必备设施。教职人员由屡获嘉奖的老兵军官组成，整座建筑内还驻有仪仗哨兵，负责确保周围忙于训练的精英军官学员的安全。`;
				roleplaying = `The Firebase is clean and posh; whatever the festivity or facility, the staff and soldiery carry themselves with an air of superior esteem and dignity and are given only the finest of materials and tools to use when performing their duties. However, a strong social strata is clear those proud few who passed the Elite testing make up the overwhelming majority of the higher command staff and officer ranks, whilst those who have not passed the test are mostly their subordinates. Elites of the Firebase sit first, eat first, and get first pickings of battle loot, captives, promotions, and of course, sanctioned breeding partners. Without fail, everyone in the Firebase has taken the Elite test, and without fail, everyone Who flunked it has been issued their complimentary vasectomy or hysterectomy.`;
				colonel = `优生学：这位上校将她的‘生育权’证书挂在了自己的亭子上，供人观看。她轻松通过了你们社会的所有测试，现在自豪地成为了你们社会的精英阶层的一员。在她的证书旁边，你还能看到一张装裱好的照片：这是她不久前用平板拍摄的，照片中一位精英盯着镜头，鼻血直流，因为他刚才对与她生孩子的事情施加了太多压力。在她的亭子上，你还看到一个装着优质避孕套和杀精剂的小纸箱。看来她正享受着在上层选择任何她想要的年轻俊男的特权。`;
				break;
			case 'Gender_radicalism':
				dec = `性别激进主义：对性别的激进重新定义，将强权者认定为男性，其他所有人认定为女性。`;
				gift = `上校是位举止考究、见多识广的女性; 那种对粗俗、浮躁之物真心持怀疑态度的人 & loose values of your raunchy Radicalist society. To ease her further into the Radicalist mindset, you've gone all out: You've carved out an unused sidewall of the Firebase to build her a private champagne room, complete with several stripper stages with exotic lighting options, highly trained stripper slaves, an AI DJ, a marble bar counter with barstools, a cozy long sofa with cooler armrests, and plenty of chairs for lap dances. When she first entered this little house room, she also found the extravagant lingerie wardrobe you've had made to her exact measurements, for her off days. And to ensure that her after-hours retreat is extra enjoyable, you have not forgotten to provide her with a specific premium surgery voucher, to grant her a free organ cloning & 在生态建筑内的任何诊所、她选定的任何时间进行扶她化移植手术。`;
				foods = `前哨基地里的大多数食物现在都掺入了微量且无味的睾酮添加剂，以逐渐增强士兵的男性特征，而奴隶的食物则专门加入了雌激素添加剂以培养女性特征。每餐还会给士兵一小塑料瓶润滑剂，供之后使用。`;
				media = `现在在 Firebase 里看到的许多色情片和电影，都会出现明显的人妖，以及一些非常逼真的伪娘和娘娘腔。它们都被描绘成在性和非性方面臣服于男女两性的强大角色，甚至偶尔还有扶她。`;
				slaves = `你现在看到的一些奴隶，尽管性别如此，声音、外表和举止却非常女性化。你的同性恋男兵经常使用这些奴隶，你的女兵有时甚至会和他们聊天。`;
				cages = `多亏了守卫，Firebase 带来的许多阴茎女奴隶被秘密地提供相当大的奖励，以对另一个阴茎女奴隶进行肛交。在日常洗澡时，奴隶们被排成小组站在淋浴墙附近，并被给予一块肥皂，她们被有趣地指示不要掉下来。`;
				commonArea = `享乐窝点被整齐地重新排列成某种小型网格，其间是笔直的走道，如今还配有俗艳的红色霓虹灯，以及透明的玻璃橱窗隔间，里面的雌雄莫辨的奴隶娼妓借此展示她们的嘴、屁股，若是有的话还有鸡巴。这一切共同构成了Firebase里一个下流的“红灯区”，让人愉快地想起旧世界某些城市中的同类场所。`;
				barracks = `兵营的储藏室已经变成了某种隔音的脱衣舞俱乐部。箱子高高堆在两侧腾出空间，十几根钢管、巨大的音箱、沙发、DJ台和私人“舞蹈”隔间共同主导了这里的氛围。士兵和舞者来来往往，房间里弥漫着浓烈的香烟、酒精和屁股的气味。`;
				armoury = `军械库中的每一排货架、每一层架子和每一个储物柜上方都有一个令人讨厌的霓虹灯招牌，标明其用途和内容。金属墙壁和地板上覆盖着频繁更新的先进动态壁纸，这些壁纸描绘了Firebase部队用枪指着裸露的平民和投降的士兵，将他们驱赶进运输工具的动画插图。在这些动画中，那些没有被推入运输工具的俘虏被按在地上，被迫肛交。军械库中大多数步枪和机枪的枪托都被掏空，以便容纳一个细长的润滑剂小瓶。以防万一。`;
				commandCenter = `指挥中心出口附近有一排隐蔽的小隔间。每个隔间里都有一名身份不明但技巧娴熟的性奴，腰部高度有一个方孔和避孕套分配器，好让值得嘉奖的指挥官在紧张任务之后有个地方发泄情欲和压力。他们无法辨认隔间另一侧奴隶的任何细节；服务者的性别和长相对他们来说既无从知晓，也无关紧要。`;
				drugLab = `There is a funky nightclub room branching out of the drug laboratory, and it is a great place to experience new highs. There is a DJ table with jumbo speakers, and a technicolor disco ball overlooking a dancefloor surrounded by colorful sofas; 这里是火力基地众多狂欢者受邀集体放纵的地方，他们可以尝试药物实验室发明的最新娱乐性物质。`;
				personalItems = `前线基地的人员经常被看到化着招摇的妆，服用为扶她优化的草药产品和补剂，并租用那些打扮得花枝招展的扶她奴隶的服务。`;
				droneBay = `你的飞行猎杀无人机已被修改为完全模仿男性生殖器的外观，就像巨大的飞行仿真性玩具；无人机的主体和机身看起来像一个巨大的睾丸，而主要武器系统也被重新装饰成巨大的阴茎。当然，这些阴茎无人机发射的曳光弹也是明亮的白色。`;
				garage = `在车库最长的墙上，有一幅卡通风格的电影插图，描绘着一个非常生动、淫秽的场景；每辆在 Firebase 中使用的战斗车辆都被描绘成带有阴茎状炮塔，并且它们都被描绘成用非常快速的燃烧热精液流对敌方车辆和防御工事进行猛烈攻击，这些精液接触后会融化敌方目标。`;
				vehicle = `当然，由于它们威力巨大，车库里的每辆战斗车辆都被视为‘雄性’；为了庆祝这一点，你的地面车辆所使用的每一根炮管和导弹发射器都经过特别定制，如今外形酷似阳具。你那些阴茎形状的火炮现在给敌人带来的恐惧，丝毫不亚于搭载它们的车辆本身。`;
				hangar = `凭借高挑的天花板和众多照明设施，机库在外观和功能上都别具一格; the conventional overhead lighting has been replaced with provocative neon lighting that makes the work stations below perpetually look like naughty nighttime city streets. And in a way, they are. Chain-smoking tranny hookers streetwalk the hangar's many dark corners, while the bathroom's many stalls are infested with scribbled vulgar writings and well-used gloryholes. A shady looking deli shop and adjacent ATM machine lie near the entrance too, their flickering lights almost daring the staff and pilots of the hangar to enter.`;
				aircraft = `这些飞行器本身也呈现出一种特定的氛围。每架飞行器都被称作“雄性”，以承认它们在战场上的固有力量和优越性。每架飞行器的驾驶舱和/或乘客舱内部都装饰着明亮的霓虹灯。各种飞行器上安装在机头和舱门处的武器系统也被修改成类似阴茎的形状，甚至将弹药箱设计成类似睾丸的形状。当然，这些具有象征意义的武器发射的曳光弹也呈明亮的白色，就像精液一样。因此，那些面对这些武器怒火的敌方单位，可以说是“被彻底干掉了”。`;
				luxuries = `指挥中心旁边就是臭名昭著的“性爱舞台”。露阴癖在这里显然是王道。那些下了班、想证明点什么、炫耀点什么、憋着一大泡要发泄，或者只是有点醉的员工，通常会带着他们的伴侣和/或奴隶来这个地方，给同伴们献上一场好戏。舞台本身只是一个带几级台阶的高台，上面有一张大而简单的皮沙发，周围摆着几张特大号床垫，以便同时进行好几场“表演”。舞台前面有几把折叠椅、折叠桌和饮料冷藏箱；在热闹的夜晚还会有比赛，庄家们会四处走动收注。`;
				perimeter = `通往陆上车辆入口的道路铺着一层厚得惊人的水泥。这层水泥加固了众多混凝土路障和近炸地雷，虽然你的车辆单位知道该走哪些路线来避开这些陷阱，但入侵的对手不会知道。`;
				roleplaying = `Firebase中出现了一种重新定义性取向的强烈趋势，因为许多加入你服务的士兵公开表示自己是同性恋、双性恋或泛性恋。Futanari（一种性别转换的幻想）转变选项也席卷了公众心理，因为你的同性恋、女同性恋以及双性恋/泛性恋人员纷纷投身于Futanari运动。你可以在环境中频繁出现的公开裸体和公开性行为中，看到他们手术后的成果。特别值得注意的是Firebase中对性别的表达和认同；每一位被充分晋升的自由人都被视为“男性”，而每一位奴隶或新兵士兵及工作人员则被视为女性，无论其实际生物学性别如何。最后，那些坚定的异性恋男性和女性则在新的性感Futanari奴隶时尚中找到了自己的避风港。这些奴隶因其性方面的多才多艺而备受珍视和分享，她们的胸部、曲线、生殖器和技能，让每个人都能找到心仪之处。这些诱人的创新构成了你流动而艳丽的文化规范的核心。`;
				colonel = `性别激进主义：上校现在变成了一个拥有巨大生殖器的 futanari；你经常看到她与她的奴隶女孩在沙发上玩弄它。当她不在她的亭子上时，你会看到她的奴隶在清理沙发和桌子上的精液污渍；看来她非常享受拥有自己的阴茎和睾丸。`;
				break;
			case 'Gender_traditionalism':
				dec = `性别传统主义：社会偏好女性奴隶并支持奴隶怀孕。`;
				gift = `上校是个现代“解放”型的女性；那种对婚姻和家庭之类的旧式优先事项真心持怀疑态度的人。为了让她进一步接受原教旨主义者的思维方式，你费尽了心思：你在火力基地的一侧挖出了一面闲置的侧墙，为她建造了一间私人主卧，配有一张定制的双人特大号婚床，床垫是可编程记忆海绵，还内置了各种按摩功能。她第一次走进卧室时，发现了你为她和她未来的配偶买的那套奢华钻戒。她还看到了你按照她的精确尺寸为她的特殊日子定做的那件奢华的模块化婚纱。而为了确保她的特殊日子格外特别，你也没忘记给她一张专属的高级手术券，让她可以在任意时间、任意选择，在巨构建筑中的任何一家诊所免费接受处女膜修复手术。`;
				foods = `前哨基地供应的餐食附赠免费巧克力和其它甜味天然催情剂，让士兵们有心情与周围顺从的女性奴隶做爱<br>。`;
				media = `Firebase 周围张贴的海报上描绘着姿态撩人的裸体女性，光滑的平板电脑上充满了大量深邃的阴道奶油，到处都在传递。女兵们还被发放了免费的旧版浪漫经典纸质书。`;
				slaves = `你看到的一些奴隶非常女性化，这与她们美丽自然的阴道和一些人怀孕的腹部相匹配。所有这些奴隶都涂着端庄的口红，头发梳理得整齐。`;
				cages = `向在场的奴隶发放制服，其中具有 pussies 的奴隶穿着简单的实用主义监狱连衣裙，而具有 dicks 的奴隶则穿着简单的实用主义连体工作服。每个笼子中都包含一本《Free Cities》图文小说合集，其中详细描述了一位性别原教旨主义奴隶的性露骨经历。`;
				commonArea = `公共区域的酒吧已经翻新，配有精美的木质吧台、吧凳和为醉汉准备的舒适沙发，并持续供应世界上一些最烈的美酒，以纪念男子气概的传统。应要求，奴隶女孩会穿上兔女郎装或经典旧世界酒吧女招待的服装，并涂上口红，以最大限度地展现魅力。她们还会在士兵喝酒时按需为他们手淫，如果生意冷清，有时还会向路过的士兵露胸。`;
				barracks = `宿舍得到了细致入微的照料，因为有一小群奴隶女仆时刻为宿舍服务。住在这里的士兵再也不需要自己收拾了，而当奴隶女仆不铺床时，她们就在暖床。`;
				armoury = `军械库的大多数岗位现在都由形形色色的赤裸上身的女性值守，她们只穿着靴子和工装裤。然而，这些人并非奴隶，而是合格的维护专家和军需官，她们因如今强制性的不着上衣而得到了足够的补偿。她们汗津津、各不相同的乳房自由地摇晃颤动，同时她们打字写报告、清洁武器系统、修理装甲装备、补充货架和搁板，并来回搬运弹药箱。`;
				commandCenter = `指挥中心的布置很像单身汉的豪宅; a mini bar, plush spinning chairs and leather sofas, wallscreen TVs mounted to walls and displaying high definition erotica, and most of all, lots of bunny suit-clad slavegirls going to and fro. The slavegirls are giving out soft drinks and blowjobs in equal measure while the commanders run their ops, and even now you can see one kneeling between the legs of a sitting logistics officer as he reviews supply shipment reports for this month.`;
				drugLab = `药物实验室延伸出一套高档公寓，是体验新乐趣的好地方。那里有一间小厨房，配着几位厨师和女服务员，还有一台墙面大小的屏幕电视俯瞰着餐厅，餐厅周围是隐秘的卧室；这是火焰基地众多浪漫之人受邀共进晚餐、看电影的地方，他们和约会对象可以在这里品尝药物实验室发明的最新娱乐性物质。`;
				personalItems = `基地人员经常被人看到穿着像样的睡衣套装或睡裙就寝，为心仪对象或伴侣购买鲜花和礼物，并租用经过美化的女奴提供的服务。`;
				droneBay = `你的飞行驮运无人机已被改装得完全像女性生殖器，很像巨大的飞行仿真飞机杯; 无人机的主壳体和机身看起来像巨大的肉感阴道，因此与这些无人机一同飞入战场的士兵只需伸手探进那无人机阴户的翻卷软肉里，就能掏出额外弹匣、手榴弹、医疗包、口粮，或阴户无人机里塞着的任何其他东西。`;
				garage = `车库最长的那面墙上有一幅卡通风格的动态画面插图，描绘了一个相当可爱而奢华的场景；Firebase 使用的每一辆战斗车辆都被描绘成在游行，以整齐的车队行列驶过生态建筑，形成一股无穷无尽、纪律严明的装甲洪流，显然正前往他们的下一场胜利。装甲纵队两侧是一长群抛撒各种彩色花朵的妇女。`;
				vehicle = `Your crewmen feel very attached to the vehicles they have been given charge of, and as such every single vehicle is the garage has a feminine name and is affectionately regarded as 'female'. To celebrate this, every vehicle hull has been decorated with a beautiful high-resolution pin-up illustration of a unique, sexy, sassy, scantily-clad lady with her name (and thus that vehicle's name) drawn right next to her.`;
				hangar = `凭借高挑的天花板和众多照明设施，机库在外观和功能上都别具一格; the conventional overhead lighting has been replaced with elegant chandelier lighting that makes the work stations below perpetually look like tables at a classy gala. And in a way, they are. Well-stocked juice bars occupy the hangar's busier corners, while the bathroom's many stalls are kept spotless by a well-staffed janitorial outfit. An inviting but expensive deli-grocery shop and adjacent ATM machine lie near the entrance too, their clean presentation almost beckoning to the staff and pilots of the hangar to enter.`;
				aircraft = `飞机本身也呈现出一种特别的气质。每架飞机都被称为‘女性’，以承认它们的美貌和对操作者意志的顺从。通过先进且可交互的动态插画壁纸，每架在用飞机的外壳上都装饰着高分辨率的彩色海报女郎；每架飞机都有一个大方、灵敏且独特的吉祥物角色作为代表。因此，一些在近距离瞄准你飞机的敌方单位有时不愿开火，不想摧毁如此可爱的女士。`;
				luxuries = `指挥中心旁边是备受推崇的“婚礼厅”。婚姻在这里安家。那些下班后准备正式向伴侣表达爱与承诺的员工，会带着他们的伴侣和/或奴隶来到这里，在同伴面前宣誓。舞台本身只是一个高起的平台，两侧有宏伟的拱门，但台上设有一个大讲坛，由获任命的军官在那里引导即将成婚的新人完成婚礼仪式。舞台前摆着几把擦得发亮的椅子和铺着华丽桌布的桌子。在真正的婚礼之夜，较大的桌子用来摆放饮品、食物和婚礼蛋糕，而这类活动中还会举行各式各样的欢乐婚礼游戏。`;
				perimeter = `通往陆路车辆入口的地面铺着厚得惊人的沙层。这层沙地加固了大量重型反坦克障碍、巨石和伪装碉堡；虽然你的车辆单位不必害怕这些障碍，入侵的对手却会。`;
				roleplaying = `Firebase中出现了一种传统和保守的强烈趋势，因为许多加入你服务的男女早已结婚，比他们最亲密的战友此前设想的要早得多。随着性排他性和浪漫依附感的增长，士兵之间的公开裸体和公开性行为正在减少。因此，对情侣隐私的重视程度也更高了。最后，越来越多的军嫂发现自己怀孕了，有些甚至已经生下了孩子。Firebase中情侣的孩子受到整个社区的珍视和抚养。他们的整个童年都是一种多样化、‘慢热型’的训练方式。等到他们成为青少年时，每个孩子都将接受由数十位经验丰富的导师提供的优秀身体、职业和军事教育。等到他们成年时，他们还将接受令人羡慕的性教育，以及在Firebase和更广阔的生态穹顶中都有许多令人羡慕的工作机会。你引入的这种家庭创新已成为Firebase社区生活中不可或缺的一部分。`;
				colonel = `性别原教旨主义：上校收养了三个非常年幼的孩子，你经常看到她陪他们玩耍。她决定尝试当母亲，令人惊讶的是，她甚至在自己的收藏里留了几条裙子，供带孩子们外出时穿。孩子们都以她过去逃离旧世界军队时同行的不同人物命名。他们崇拜自己的母亲，并尽可能模仿她。她的士兵们知道要远远避开他们，并尽自己的职责不让他们进入火力基地里许多不体面又危险的区域。`;
				break;
			case 'Paternalism':
				dec = `家长主义：一种改善奴隶的愿景，包括奴隶的健康、心理福祉和教育。`;
				gift = `家长主义的核心是在自由城市存在的背景下改善和拯救人类生命，而你为自己通过空中力量向上校提供了这一强大理念的直接体现而感到自豪。上校已收到她专属的OMEGA系列MEDIVAC V/STOL飞机。这块飞行巨石极难制造，因为它被设计为尽管体重巨大也能迅速抵达交战中的麻烦区域，尽管体型庞大也能在临时着陆区快速降落，并且尽管是轻装甲飞机也能承受猛烈火力和极端天气以撤离伤员。该OMEGA系列变体可接收数百名伤亡人员，由机上人员稳定伤势，然后将其送到火力基地接受真正密集的护理。鉴于其声望、易用性和极强的耐用性，上校偶尔会亲自用它撤离战场上陷入危险的友方排，有时甚至撤离绝望的难民，只要她需要从日常职责中获得一次有成效的调剂。`;
				foods = `前哨基地的饭菜准备得格外用心，有天赋的奴隶厨师只要被要求，就会尽力复刻自家的拿手菜。士兵们很喜欢吃到的食物，这里的用餐时间也常常成为增进感情的好机会。`;
				media = `士兵们用餐时，有时能欣赏到每周播出的FC TV奇幻剧集，剧中常有侠义的骑士和勇敢的英雄奋战并赢下经典的善恶之战，随后这些英雄便与她们解救的众多少女、主妇、贵妇和王后享受露骨却又健康的性爱。`;
				slaves = `这里的每名奴隶都有固定的休息时间，工作时会领到防护手套和围裙，甚至还会定期接受体检。许多奴隶还与一些士兵交上了朋友，有时甚至会为这些士兵的例行部署送行。`;
				cages = `被带到处理笼的新俘虏都会得到以他们申报的母语印刷的“奴隶手册”。手册旨在详尽告知他们应如何最好地服务并在新生活中生存。他们都会得到干净的铺盖卷，免得睡在笼子地板上；他们还会定期接受精神和身体检查，以确保身心健康。`;
				commonArea = `舒适至上。现在每把椅子都有柔软蓬松的衬垫，每张桌子都可完全调节高度。作为当地奴隶住所的大型且维护良好的侧室，全都配有简单而舒适的双层床、完善的管道和供暖，甚至还有各自专属的软饮料分配器。`;
				barracks = `兵营当然不是自由城市中的首创，但它们是首批为兵营奴隶提供实际侧室以供其下班后放松的兵营之一。奴隶休息室陈设精良，配有柔软的家具和一台大墙面电视，以最大程度地提升舒适度。有时偶尔还会有士兵顺道来访，想换换口味和一些“平民”待在一起。`;
				armoury = `军械库最大的一面墙上有一块巨大的墙面屏幕。这块屏幕是一块互动式数字纪念牌匾，上面列着消防基地每一位退役和已故前成员的姓名。只需触摸屏幕，就能查看名单上某人的档案、搜索特定姓名，或在长长的名单上上下滚动。如果只是轻触某个名字，就会弹出一个档案窗口，显示那名士兵的完整生平——或者至少是他们愿意分享的部分——以及全部服役记录，并特别突出战斗中的英勇事迹或一般意义上的英勇行为。当观者滚动浏览时，细小的壁挂扬声器会轻柔地播放凯旋乐曲。墙面屏幕两侧各有一名仪仗卫兵肃立守望。`;
				commandCenter = `指挥中心被设计得极其舒适。桌子和椅子都是可调节的，每个战斗站都有自己的加热和空调单元，用于高度局部化的气候控制，而且对于能够将士兵、奴隶和平民伤亡人数控制得特别低的指挥官，每月都会给予奖励。入口附近有一张长长的沙发，供被指派到这里并需要休息和聊天的顺从奴隶使用，当不被召唤去服务时。沙发旁边还有一块大而柔软的地毯，堆满了蓬松的枕头，如果值得的指挥官想与未被占用的奴隶放松一下，这里就是个好地方。按照军方标准，这里的氛围是轻松而友好的，即使是奴隶和工作人员之间也是如此。`;
				drugLab = `在药物实验室的“特别项目室”中，阳台的密封控制室俯瞰着一幅充满希望的景象: 这里安装的一排排回春舱中容纳着来自整个火力基地的数十名重伤士兵和奴隶，甚至还有几名来自主生态建筑的濒死市民; 在这里，药物实验室在最需要的急诊患者身上测试、应用并完善其最新的治疗配方和溶液。`;
				personalItems = `可以看到 Firebase 中自豪的奴隶主们捐出部分空闲时间，研究和应用他们拥有的奴隶改良材料；畅销的奴隶训练书籍、新奇奴隶服装和奴隶营养餐计划，都是你军中奴隶主爱好者的常见工具。尤其值得注意的是面向奴隶的礼物，例如奴隶撰写的赠书，或为喜欢惊喜的应得奴隶准备的随机礼盒。`;
				droneBay = `众多奴隶捕获无人机都装备了实用的轻型网络战套件，旨在接管附近的敌方和民用设备，以显示或广播简单的信息; 未受保护的PDA、电脑、智能手机、收音机、通讯珠等都会被劫持，用来传达诸如以下之类的安抚性言论： "PLEASE SURRENDER", "DON'T SHOOT", or "WE'RE HERE TO HELP".`;
				garage = `安全、生存性和可靠性是车库专职维护与改装团队的首要任务。车库内许多值班站的墙上都贴着安全告示，明确鼓励机械师和船员在照看车辆时保持高度谨慎并遵循最佳做法。车辆内部也能找到额外的安全说明，甚至还有工作人员涂写的祝福语。`;
				vehicle = `更重要的是，每辆车上都添加了全套装甲套件; 车库内的RPG格栅装甲、NERA与TUSK装甲板套件、主动防护系统、箔条与烟雾发射器等等储备充足，前沿基地的地面车辆中极少有哪辆缺少这些装备中的至少一项。`;
				hangar = `在空军中校的酌情决定下，安全护栏、紧急可展开拦阻索、复合金属护墙、加固车辆悬挂机构以及炸药级防弹玻璃墙均按需占据机库空间。这一切都是为了确保在场工作人员、飞行员和访客获得最佳安全保障，即便发生最严重的起降事故或维护失误也是如此。每月都会进行演练，以确保对飞机坠毁事件或内部火灾等各类灾难做出理想响应，重点是从此类危险情况中救出尽可能多的受伤幸存者。`;
				aircraft = `受家长主义理念启发的飞行器因其对生存能力的专注而备受青睐；大多数在役机体的机身都集成了凯夫拉装甲，每架飞行器都配备各种箔条和烟雾弹、轻型发烟装置、用于稳定伤员和俘虏的医疗后送设备，以及带冗余安全带的减震座椅，以尽量减少坠机伤亡。着陆时，你的运输机以能在选定的着陆区内制造出极其巨大的烟幕而闻名，用来遮蔽和隐藏下机的士兵，使他们不被敌人观察和射击。你完全有意让自己的人活下来，而他们都知道并感激这一点。`;
				luxuries = `距离相对完好的奴隶处理笼舍不远，有一所规模不大的奴隶培训学院，课程丰富。礼仪、服从、性技巧、角色扮演技能、家政、职业知识、街头智慧以及身心调教，都以非常人道且高效的教学和激励技巧在此传授。值得注意的是，这里甚至为患有创伤后应激障碍或相关病症的学员提供免费心理治疗。驻扎在火力基地的奴隶主常把他们最新购得或捕获的奴隶带到这里，以加速其心智发展；尽管价格高昂，也不难理解原因。`;
				perimeter = `A fully furnished, equipped, and staffed high-capacity military hospital complex has been established on the outskirts of the Firebase entrance. With its large rooftop helipads and a spacious reinforced parking lot, it can receive and process vast quantities of wounded personnel from all means at all times to ensure that every wounded person is secured and treated within the 'golden hour'. Thanks to this facility, far fewer lives are wasted through battle; since its creation even most enemy casualties have been successfully rescued, healed, and later sold off for profits. During the more peaceful, less intense weeks of operation, the complex is even known to 'generously' take in entire mobs of haggard refugees and nomads in need in 'free' food, housing, and medical care; they are welcomed in, nursed completely to health over several weeks, and finally enslaved and bulk sold to another Paternalist arcology as payment for their care. The Firebase has always contained its own dedicated medical facilities of course, but now, it enjoys truly peerless lifesaving provisions.`;
				roleplaying = `在你的前进基地中，可靠与忠诚是神圣不可侵犯的信条，随着岁月流逝，这正使“团队精神”变得极为强大。这处飞地十分重视群体的发展与福祉，比以往更多的人正通过健康理疗方案或高等教育课程为自己的未来投资。正因如此，新兵会受到尊重与悉心关照；首要任务是剔除那些过于自私、不利于基地利益的申请者，并向留下来的人灌输知识与专业素养。职员、士兵与奴隶都负有相互尊重、彼此敬重的道义责任，礼貌与诚实是所有人的行为准则。处在最底层的则是奴隶；几乎每个人都必须在你名下分担清算旧世界这一宏伟任务的一部分。为应对工作中的诸多风险与压力，你的士兵们依靠着可用的奴隶。众多奴隶充当看护者、告解者和侍妾，并且会努力提醒她们，她们的工作受到感激。任何时候，都能看到一位休班的老兵向新兵传授生存课程。在分诊区旁，一名医护兵正耐心地照料刚从被袭击的敌营中俘获的战俘的伤口。别处，一群奴隶正在享受空闲时光的最后几分钟，打着牌。乐观的心态已经笼罩了整个基地，你怀疑它短期内不会消散。`;
				colonel = `家长主义：上校对那些她视为自己人的人友善得多；工资和奖金已经提高，她对部队实行开门政策，并乐意偶尔亲自带领一些训练以及面向新人的The Firebase参观。她努力确保自己的人认为她值得信赖。`;
				break;
			case 'Degradationism':
				dec = `贬低主义：认为奴隶不是人、不应受到体面对待的信念。`;
				gift = `贬损主义的核心就是为了一己之利而贬低或摧毁他人的生活，而你为自己通过空中力量向上校提供了这一强大理念的直接体现而感到自豪。上校已收到她专属的ALPHA系列STARSCREAM战斗轰炸机。这头飞行巨兽极难制造，因为它被设计为尽管体重巨大也能迅速抵达并主宰争议空域，并且尽管体型庞大也能在狭窄城市环境中进行快速而精确的轰炸与降落。该ALPHA系列变体借助其机载瞄准AI、众多可旋转自动炮和导弹舱，以及机上种类繁多的现代多用途弹药载荷，能够每分钟造成数百人伤亡，实现真正密集的杀戮。鉴于其声望、易用性和巨大杀伤力，上校偶尔会亲自用它打击战场上暴露的敌方排，有时甚至打击那些离自由城市稍微太近的绝望难民。`;
				foods = `火基地的饭菜是怀着格外的小心准备的；毕竟，人肉可不是闹着玩的，而食人在自由城市本就是极具争议又晦涩的话题。无论如何，部队都很喜欢他们吃到的食物，哪怕在得知自己所吃之物的真相之后也是如此。因此，火基地是世界上为数不多的试验场之一，探索着这一大胆的饮食新边疆。`;
				media = `用餐时，部队有时会欣赏每周播出的FC TV硬派剧集，剧中往往以邪恶主角智胜并力压众多善人及对手为特色；随后他们便去享受与被绑架的众多女学生、家庭主妇、女商人和女警察之间露骨而非常粗暴的性行为。`;
				slaves = `所有奴隶都被迫劳作；对他们要求极高，士兵们若稍有差池便会被鼓励狠狠鞭打。他们全部都被烙上了印记，总是显得为自己和彼此担忧。`;
				cages = `用于处理笼的内置淋浴墙被带到那里的囚犯们称为“血墙”；即使是轻微的违规或失败，新奴隶也会被排成一行，贴在陶瓷瓷砖上，被打得浑身是血。`;
				commonArea = `比赛将进行。赌注将接受。公共区域里的椅子和桌子都被摆成松散的圆圈，只有一个目的：奴隶格斗。任何时候，都可以随意从杂役中挑出两名奴隶，送进某个圆圈内的空地，让他们互相殴打，以供士兵取乐。`;
				barracks = `Each bed unit has 4 pairs of shackles attached; one for each corner post. As they please, soldiers will chain their favorite personal slave to their bed to wait for them until their return from duties, a meal, or a deployment. You see several dozen slaves confined to the barracks in this manner from where you are standing.`;
				armoury = `在军械库最大的墙壁上，有一块巨大的墙壁屏幕。这块墙壁屏幕作为征服的互动数字地图，以惊人的细节显示整个作战区域。在这张可缩放的巨幅地图上，散落着许多标记点，每个标记点都标示着Firebase士兵曾经战斗或突袭过的特定历史地点。只需触摸屏幕，即可查看之前战斗的完整资料、搜索特定战斗，或放大、缩小地图上的任何位置。如果只触摸标记点，将会弹出一个完整的战斗资料窗口，其中包含该战斗的残酷战后报告，以及该战斗的图片和视频资料。每个战斗资料都特别强调了战斗结束后对俘虏士兵和/或平民的待遇，许多资料中包含未经删减的片段，展示了殴打、残害、焚烧，或士兵对俘虏所做的任何其他事情。由于墙壁上装有微型扬声器，高清晰度环绕立体声中可以听到清晰的尖叫声。墙壁屏幕的两侧，各有一个被紧紧绑住的奴隶跪着，嘴里戴着环形 gag，以便观看者在浏览记录时可以快速得到口交。`;
				commandCenter = `在指挥中心的中央，到处都是血和精液的飞溅，这有其充分的理由；那里有一个圆形的刑具架，每个刑具架上都锁着一个被 gag 住并流血的叛逆奴隶。在任务过程中或之后，如果任务令人沮丧或羞辱，指挥官们可以尽情发泄对刑具架奴隶的愤怒。在取得令人愉悦的胜利后，指挥官们通常会集体攻击刑具架奴隶，进行一场环形的胜利性交。`;
				drugLab = `在药物实验室的“特别项目室”中，阳台的密封控制室俯瞰着一幅可怕的景象：冰冷的混凝土地面上关着数十名未被驯服的奴隶和来自火力基地各处的不听话士兵，甚至还有几名来自主生态建筑的不受欢迎市民；药物实验室在这里用应得之人测试并完善其最新的致幻剂、毒药和刺激剂配方与气体，以最大化你军队的心理战和核生化战能力。`;
				personalItems = `Firebase中骄傲的奴隶主们可以被看到将他们空闲时间的一部分用于学习和应用他们拥有的奴隶贬低材料；畅销的奴隶破除书籍、带有免费绳索或链条束缚的严酷束缚服装，以及奴隶纪律鞭子和电击棒，都是你雇佣的军事爱好者们常见的工具。特别值得注意的是，这些对奴隶敌对的材料被购买的方式显得非常随意。`;
				droneBay = `众多奴隶捕获无人机都装备了实用的轻型网络战套件，旨在接管附近的敌方和民用设备，以显示或广播简单的信息; 未受保护的PDA、电脑、智能手机、收音机、通讯珠等被劫持，用来传播诸如以下贬低性言论 "SURRENDER BITCH", "DON'T BOTHER", or "RESISTING MAKES IT WORSE".`;
				garage = `侵略性、致命性和多功能性是车库专职维护与改装人员的高度优先事项。车库内许多值勤岗位的墙上都挂着击杀数黑板，显然是在鼓励机械师和车组人员尽最大努力，更好地强化和运用他们所负责的载具，并与兄弟单位竞争。每周都能在每辆载具内部发现粗陋涂画的新嘲讽和辱骂，毫无疑问，这是敌对兄弟单位的挑衅者留下的，意在刺激该车组再参加一场击杀竞赛。`;
				vehicle = `更重要的是添加到每辆车上的大量武器套件; 车库内储备充足的有反坦克导弹架、地空导弹与防空机枪炮塔套件、四联装机枪架、自动榴弹发射器等等，而火力基地的地面车辆中，很少有哪辆不带至少其中一项装备。`;
				hangar = `按照空军中校的指令，混凝土路障、铁丝网围栏、复合金属禁闭室、加固车辆拆解机构以及炸药级防弹玻璃观察台均按需占据机库空间。当然，其目的是确保对在场工作人员、飞行员和访客形成最佳威慑。哪怕发生最轻微的起降事故或维护失误，责任人的惩罚也会是公开、漫长且残酷的场面。每月都会进行演练，以确保对飞机坠毁事件或内部火灾等各类灾难做出理想响应，重点是从此类危险情况中回收尽可能多的可用设备。`;
				aircraft = `受堕落主义启发的飞行器因其对致命性的执着而备受青睐；每个月，新抓来的战俘都会被锁在执行任务的垂直起降飞行器外侧作为装饰，而且每一架飞行器都加装了许多带刺铁丝网、许多供乘客向外射击敌人的机身舷窗，以及用于安装导弹发射管的额外挂点。着陆时，你的运输机以其在选定的着陆区内倾泻出的极其猛烈的压制火力而闻名，能瘫痪并杀死附近瞄准下机士兵的敌方战斗人员。你完全有意挫败并消灭任何反对你人民的人，而你的人民都知晓并赞赏这一点。`;
				luxuries = `在相对严厉的奴隶处理笼不远处，有一个低调的奴隶破败地牢，它提供了许多东西。这里通过不间断的身心折磨，非常高效地向每一位被关押的奴隶灌输了顺从、服从和正当的恐惧。令人惊讶的是，这个地点甚至提供完整的个性重建服务，包括故意通过密集的创伤化对囚犯进行精神崩溃处理，然后迅速将他们的思想和人格重建为客户所期望的确切形式。Firebase居民的奴隶主经常将他们最新购买或捕获的奴隶带到这个地方，以加速他们向奴隶生活过渡，不难理解为什么，尽管价格高昂。`;
				perimeter = `一座设施齐全、装备完善、人员齐备的最高安全级别军事监狱综合体已在火力基地入口外围建成。它拥有高耸的屋顶瞭望塔和宽敞的加固中央庭院，可借助随时可用的众多工具和训练员关押并再训练大量未来的奴隶，确保每名被俘者都能迅速为劳动生活做好准备，无论其劳动是性方面的还是其他方面的。训练员和监狱守卫履行职责时冷静无情；得益于该设施的巨大容量，突袭后火力基地容纳不下的多余奴隶不再被遗弃。自该综合体建成以来，火力基地现在可以容纳任意数量的奴隶，如今整座城镇都可以被随意掳掠一空，其人口可以在火力基地从容接受训练后再出售。火力基地当然一直拥有自己的专用奴隶关押和训练设施，但如今它拥有了真正无与伦比的奴役条件。`;
				roleplaying = `在你的火力基地中，支配与贪婪是神圣不可侵犯的，而这正让这个 "esprit de corps" very fearsome as the months pass by. This clan places great importance on the community's violence of action, and more personnel than ever are stacking the odds in their favor with close quarters combat regimens or advanced interrogation courses. Because of this, new recruits are accorded with hostility and careful scrutiny; the priority is weeding out aspirants too squeamish for the Firebase's good, and instilling ferocity and determination into those that are left. Staff and soldiers alike are bound to their strict and highly competitive social totem poles, where esteem and respect comes strictly from each member's skills, kills, or wealth. Politeness and compassion are seen as signs of weakness, of course. At the bottom of it all are the slaves; bar The Colonel and her top dogs, nearly everyone here is getting taken advantage of by those higher up, and thus everyone in need of a release valve for their rage will simply snatch up the nearest available slave. Therefore, the unproved beating, torturing, and raping of the many slaves present is so common that they are ignored. At any time, one can see a few off duty veterans hazing the shit out of a new recruit. Over by the bars, two troopers are brawling in front of a jeering crowd, duking it out over some perceived slight or another. Elsewhere, a group of slaves is huddling together for warmth in the last few minutes of their sleep time. A predatory mindset has taken hold of the Firebase, and you doubt that it will let go anytime soon.`;
				colonel = `退化主义：上校正在猎物；她比以前更加鲁莽、冲动和好斗，仿佛她体内有一只难以满足的野兽。她的个性本身并没有改变；她和你说话时仍然像以前一样亲切……她的行为才是不同的：战俘、奴隶俘虏和平民被完全剥夺了尊严，她似乎非常享受严厉惩罚她的士兵的过失和失败。然而，她仍然慷慨地奖励成功者。`;
				break;
			case 'Body_Purism':
				dec = `身体纯净主义：社会对植入手术的反感。`;
				gift = `最近，你的生态建筑内合成出了一种强效实验性血清，它在改善受试者的自然免疫反应性、骨骼与肌肉密度、细胞再生、认知能力和寿命方面效果显著，因而在你的领地私人医疗圈中引起了轰动。它仍处于原型阶段，且价格过于高昂，远无法广泛使用，只能以特别订购的小批量形式获得。其中一批已通过密封的血清注射器包装赠予上校。如果有一天，上校决定她足够信任你，愿意将这一组注射器注入自己的血液，她将经历一次彻底的身体焕新，无需任何手术或人工改造。无论如何，上校真心佩服你和你的手下对纯粹主义理念的信念，竟足以以此为基础做出真正的医学创新。`;
				foods = `所有食物在进入火力基地进行加工之前都会经过严格检查。它们甚至不会长时间储存，往往在运抵后几小时内就被烹制并端上餐桌，以保证最佳新鲜度。而且食物都很健康，随处可见充足的沙拉、水果和蔬菜。`;
				media = `《自由城市》的高端《健康》杂志既刊登有关健康与纯洁的文章，也包含描绘一尘不染、光彩照人的纯天然模特的色情跨页；这些杂志每月配送，可在整个前哨基地的杂志架上免费取阅。`;
				slaves = `Firebase中的奴隶中相当一部分皮肤非常干净、纯洁，看起来相当健康。这些奴隶中没有任何人有乳房、臀部或嘴唇的植入物。`;
				cages = `奴隶处理笼对清洁有着执念。奴隶每天被迫饮用大量经过彻底过滤的水，每天早晨，每个关押在这里的囚犯都会得到一块沾满肥皂的海绵和一条手巾，并在枪口下被迫将设施擦得一尘不染。各种形式的纯净是这里无处不在的现实。`;
				commonArea = `火力基地的墙体中安装了大型空气过滤机，以尽可能净化各处区域。其效果随处可见，但在公共区域最为明显，那里的空气变得格外清新澄澈。待在这里非常宜人，新兵们常常一边啜饮遍布公共区域的新型碱性饮水机所供的水，一边对此赞不绝口，饮水机旁还摆放着新的室内植物。过滤设备和新饮水机周围也都环绕着由奴隶照料的繁茂植物，使整个火力基地呈现出葱郁的面貌。`;
				barracks = `兵营还新建了一个翼楼，其明确目的是为值得的士兵提供数十个紧凑的私人按摩室。每个房间都配备了充足的设施，并且隔音良好，以确保完全的宁静。按摩床的中心附近有一个洞，使它们也可以作为“挤奶”床使用。`;
				armoury = `宁静，正是这座军械库。背景中一位专业乐师正演奏着舒缓的现场音乐，与此同时一队士兵列队进入领取装备，让他们在奔赴那场小规模战争前进入平和心境。同时，这个地方的每个角落都燃着一组效力强劲却气味宜人的安神香，缓慢而有力地缓解他们的焦虑。中央军需官摊位旁铺着一组大型冥想垫，可供多场小队级集体冥想同时进行。这一切共同营造出最佳环境，没有任何有害情绪与恐惧。`;
				commandCenter = `指挥中心绿意盎然且干净整洁。盆栽和花坛占据了相当多的地面空间，整个区域弥漫着宜人的气味。咖啡桌上甚至还摆着一个小巧的微型喷泉。在适当的地方，该区域的设备和表面也涂上了令人平静的绿色、棕色和蓝色调，进一步强化了对自然的关注。上方的天花板还有一幅惊艳的夜空画，从美学上给人感觉指挥中心实际上是户外大自然的一部分。`;
				drugLab = `在药物实验室设施的“临床试验室”中，有许多人体大小的坑洞构成了该空间的地面；当一种新的药物变体准备好接受测试时，坑洞中会装满药物物质，然后奴隶被缓慢放入其中。奴隶在坑中度过的每个小时里，其生命体征的每个细节都会受到密切监测，而每一个设法从坑中出来的奴隶确实都是一个全新的造物。`;
				personalItems = `你的士兵和火基地工作人员非常注意自己的健康和饮食，他们热衷于购买、冷藏并随后享用各种健康食品、排毒草药、大量风味水和矿泉水，以及手工护肤霜。`;
				droneBay = `你的战斗无人机看起来像会飞的植物，机架上覆着泥土和薄薄的表土，还固定着厚重的枝叶、苔藓或海藻。这让无人机能更好地融入多种地形，为伏击或突击做准备。`;
				garage = `值得注意的是，车库已经呈现出沙滩的许多特征，令人回想起过去和现在的两栖登陆。整个车库地面覆盖着厚厚一层沙子，还有小沙丘、成片的滨草、露出的岩石、一个巨大的头顶荧光灯装置用来模拟太阳，甚至还有来自强大的新空气过滤系统的人造微风。工作台用手工木栅栏保护性隔开，车辆则在架高的木平台上维护，以帮助防止沙子进入机械。与此同时，螃蟹、龙虾、青蛙和其他天然两栖动物的小群落被吸引到安装在建筑远墙旁的小型可补水水池边。`;
				vehicle = `在车库内，对伪装细节极为讲究。每辆地面车辆都伪装得极好，始终储备着大量定制的、手工制作且半粘附的霜、泥、枝叶、碎石以及许多其他形式的隐蔽物，以便根据任务精确调整每辆车的外观。车库员工是世界上最好的车辆伪装装备师之一，你的地面车辆往往直到为时已晚才被敌方战斗人员发现。`;
				hangar = `机库的地面铺着一层厚厚的、肥沃湿润的棕色土壤，还配有草坪、石径和花坛。这里生机勃勃，除了洁净过滤的空气，空气中还弥漫着燃烧的大麻气味和轻柔悦耳的音乐。机库的休息室变成了瑜伽室，还雇了教练，各个工作台常常摆着小盆栽，员工们还给它们起了昵称。苔藓和藤蔓覆盖了机库的许多墙面，闲下来的奴隶会定期修剪过度生长的植物。整个设施里时常冒出的杂草也是同样处理。`;
				aircraft = `从车库部署的飞机以其环保特性而著称。得益于国产定制燃料和发动机系统，它们的维护和飞行都具有极低的碳足迹和热信号，从而将火力基地对自然环境的影响降至最低。你的空军为能竭尽全力保护战场中的这片土地而自豪。`;
				luxuries = `有些民族在森林中扎营，而你们的人民则把森林建在自己的营地之中。繁茂的植物园傲然生长在公共区域入口前，令人叹为观止。树木、灌木和花朵以令人眼花缭乱的色彩与大小布置于此，尽显火力基地细心而专注的园丁与园艺爱好者们的巧思；他们定期自愿为花园修枝、浇水、除草，并提供在缺少真正阳光的情况下维持植物生长所需的特殊养分。这个由爱好者自发参与的植物项目，是自然有机设计之美的最佳明证。`;
				perimeter = `在弧光城的Firebase入口场地内，有一片看似宁静的微型森林。 (or jungle) 然而，对于来犯的敌人而言，这里绝谈不上安宁。几片高草丛或厚泥地、成排的花丛灌木、生机勃勃的沼泽，或是繁花树丛形成的凹地中，可能藏有竹签陷阱、绊线炸药、天然掠食者，乃至隐蔽的枪手巢穴。出入的部队可以安全地沿一条绕开所有这些的、布设炸药的、由狙击手把守的道路通行，但你的敌人就没这么幸运了。`;
				roleplaying = `在“前线基地”亚文化中，健康与纯净具有特殊的重要性。这里每个人的身体都已彻底清除了植入物和纹身，但纯净并不止于此。士兵们已经抛弃了许多被视为不自然的物质，他们只消费在基地内种植并在极其严格的卫生条件下加工的酒类、烟草和阿片类物质。更令人印象深刻的是基地重症监护设施中使用的分包快速克隆模块；他们煞费苦心地根据需要，用培养槽培育的复制器官替换战损的身体部位。长寿与和谐似乎是这里大多数人的重要个人优先事项，这体现在他们对待自身和环境的方式上。`;
				colonel = `身体纯粹主义：上校看起来精神多了；显然，治疗剂、保湿霜和纹身去除的组合能创造奇迹。她似乎也更好地照顾自己了。你不再像以前那样经常看到她喝酒或嗑药，而且她使用的‘全天然’产品也比以前多得多。`;
				break;
			case 'Transformation_Fetishism':
				dec = `改造恋物癖：社会对植入手术的迷恋。`;
				gift = `最近，一套广泛而革命性的控制论改造方案在你的生态建筑中趋于完善，并因其植入式生物合成骨骼与肌肉强化编织网，以及遍布皮下、用于增强细胞再生、免疫反应、认知和寿命的纳米机器集群的巨大成效，而在你领地的私人医疗圈中引起轰动。它采用极端的生物机械原型，且费用高昂到无法广泛使用，因此只提供给精选的贵宾……比如上校，她已经收到一本平装手册，详细说明了她预留的手术将包含什么、提供什么。如果有一天，上校决定她足够信任你，同意接受该手术，她将经历一次彻底的身体转变，摆脱肉体的许多弱点。`;
				foods = `火焰基地供应的菜肴都配有经过彻底加工的肉类，装有各种加工零食的自动售货机也随处可见。`;
				media = `在前哨基地里，部队之间正在分发和交换装满色情内容的新杂志和平板电脑，里面满是经过手术改造的性感女郎以各种方式被使用、被享乐的场景。`;
				slaves = `火力基地中相当一部分奴隶都有大小不一的胸部、臀部或唇部植入物，使她们的身材显得非常圆润，几乎千篇一律。`;
				cages = `每个被带到笼子里的俘虏都要接受手术“启蒙”：面部手术和基础植入物是每个奴隶都要经历的过程，而每个笼舍里的镜子都不让囚犯忘记自己已被赋予了什么。`;
				commonArea = `公共区域旁的一间小屋被用作紧凑的整形外科诊所。诊所里那位声誉良好的外科医生经常向你的部队介绍她为男性和女性客户提供的服务，还常常向任何感兴趣的人讲述她如何成功完成自由城市如今臭名昭著的一些更极端手术的故事。`;
				barracks = `宿舍的上铺床已经发生了彻底的改变：现在每张床都配备了两个‘轻型’日光浴屋顶附件，可以拉到上铺或下铺上方，让用户在睡觉时逐渐改变皮肤颜色至他们想要的任何颜色，同时还能提供额外的温暖。现在，你的一些士兵在睡觉时都选择赤身裸体，不再使用被子。他们还拥有一些非常有趣的全新皮肤颜色。`;
				armoury = `军械库的桌子、椅子、门、隔间、架子、搁板、储物柜和维护用具均由最新的耐用轻质聚合塑料和复合金属材料制成，赋予军械库一种非常后现代且富有太空时代气息的感觉。每个表面和门还配有小型动作感应可调灯，照亮军械库的每一寸，迫使部队注意他们战斗装备中的细小细节。作为最后的点缀，分配到军械库的女性工作人员都被植入了明显的隆胸假体。这是一座未来的军械库。`;
				commandCenter = `指挥中心似乎对机械化的执着过于严苛，几乎到了违反职业安全与健康管理局规定的地步。粗大的高压电源线、电线以及加固光纤电缆被拉扯并铺设在指挥中心的地板、墙壁和桌子上，到处都是。只有遍布各处的数十个通道线槽固定座将它们约束整齐。可以看到并听到大型而强劲的新式重型计算和打印机械在四周密集运转，工作人员正不断使用它们。`;
				drugLab = `在药物实验室设施的“临床试验舱”中，许多人体大小的机械石棺舱沿墙排列；每当一种新的药物变体准备测试时，这些石棺舱就会被装入药物物质，然后奴隶们会被迅速装入其中。奴隶们在舱内度过的每一个小时，其生命体征的每一个细节都会受到密切监测，而每一个成功从舱中出来的奴隶，都确实是一个新的造物。`;
				personalItems = `火力基地内的士兵和工作人员对自身外表和物质使用非常开放，他们热衷于研究、购买并随后使用各种各样的体味添加剂、合成“设计师饮品”混合物、皮肤和头发染料，以及可折叠手持电子设备。`;
				droneBay = `你的战斗无人机看起来像飞行的镜子，其框架上集成了数字渲染的反光面板，因此能够更好地模拟它们将身处的各种不同环境，为伏击或突袭做准备。`;
				garage = `值得注意的是，车库具有许多两栖攻击舰坞舱的特征，让人回想起过去和现在的两栖登陆。整个车库地面覆盖着一层厚厚的水，配有软管和排水口、浅水鱼、成排的标准荧光灯，甚至每当“坞舱”的主入口“坡道”放下以便人员和车辆进出时，都能感受到一股强劲的微风。工作台用预制合成墙分隔开，车辆则在重型液压平台上进行维护，这些平台可随意升高以协助维修人员。与此同时，捕获的螃蟹、龙虾、青蛙和其他天然两栖动物会在设施最里面墙边设置的社区烧烤架上定期烤制。`;
				vehicle = `在车库里，对万能适用性的追求细致到了极点。每一辆地面车辆都装有一套笨重的可收纳两栖套件，配备浮力和推进安装座，以及能在极地和沼泽环境中作业的宽履带或宽轮胎，自动化程度也相当惊人。这些昂贵的改装使得每辆车都能在战场上迅速适应几乎任何任务需求，并在不同作战环境之间切换而不失作战势头。`;
				hangar = `机库地板由薄层预制复合塑料铺设而成，配有金属格栅、LED 照明步道，以及用于扫描和分析返航飞机并标出损坏和磨损部件的 3D 全息显示台。这里是受控环境，几乎没有哪个空间不被某个信息显示屏的屏幕光照亮。机库的休息室已成为额外的飞行控制室，还配有更多专家，帮助协调降落和维修工作并最大化整体效率。与此同时，原本用于自主修复墙壁和地板的原始纳米机器人群体，如今覆盖了机库的许多墙壁；设施内频繁冒出的纳米机器人过度生长物，正由专门的搜索与消灭奴隶小队定期清除。`;
				aircraft = `从车库部署的飞行器以其巨大的能量输出而著称。由于采用了国产定制核动力发动机系统，它们的维护和飞行都有很高的碳足迹和热信号，以确保Firebase的空中力量极为强大。你的空军很自豪能尽其所能，释放FIREBASE中的FIRE。`;
				luxuries = `有些民族会改变他们所使用的技术，而你的人民则让技术改造他们自己。明亮的背光改造塔傲慢地矗立在公共区域入口前，景象令人叹为观止。塔内，配有精密校准手术器械和独立AI操作系统的机械臂在头顶嗡嗡作响，种类繁多，令人眼花缭乱。进入其中的人总会在整整一小时后离开，身体会以某种方式发生改变，无论轻微还是重大。Firebase的精准而专注的机械师和黑客爱好者经常自愿来这里改装、更新和调试设备，并为设备补充继续改造进入者所需的各种合成零件。这座汇集爱好者智慧的数学杰作，正是人工设计奇迹的绝佳明证。`;
				perimeter = `在生态建筑前沿基地的入口区域，有一座质朴的微缩城镇，铺有道路、砖房，甚至还有自己的市政厅。然而，对于入侵的对手来说，这里绝不是什么好客之地。那几栋“房屋”“商店”“餐馆”和其他建筑，有的外面停着装满炸药的汽车，有的藏有狙击手，有的藏有反坦克小组。出发或返回的部队可以安全地走那条布满炸药、有狙击手守卫、绕开这一切的道路通行，但你的敌人就没这种运气了。`;
				roleplaying = `在 Firebase 的亚文化中，耐力和适应能力具有特殊的重要性。这里的每个人都接受了一定程度的个人增强：面部和其他身体部位通过手术提升，女性的胸部和臀部通过植入物塑形，个性化的纹身随处可见。3D 打印的设计师食品、实验室调配的超级饮料以及实验性纳米技术药物不仅是一种时尚，更是 Firebase 的朋克们奔向未来的一种重点。更令人印象深刻的是 Firebase 的重症监护设施中所使用的外包义体安装模块；他们会尽最大努力根据需要用国产制造的部件替换战斗中受损的身体部位。在这里，大多数个体似乎都将进化与进步视为重要的个人优先事项，这可以从他们努力让自己变得……更强大这一点上看出。`;
				colonel = `转变癖：上校佩戴了一些非常小的乳房和臀部植入物，刚好足以缓解她最近秘密烦恼的下垂问题。当你没有适当着装时，你训练有素的眼睛可以发现她的乳房和臀部现在有些过于圆润和完美，不可能完全自然。尽管如此，她现在对自己的外表感到更满意，你也是如此。`;
				break;
			case 'Youth_Preferentialism':
				dec = `青春偏好主义：对刚过成年期的女孩兴趣增加。`;
				gift = `你的影响力早已让你在青年爱好者药品领域的最前沿发展上拥有内部渠道，而这正是你能够获得并送出两小瓶备受赞誉的“本杰明血清”的原因。第一瓶强效本杰明血清在被代谢后，会彻底逆转身体的衰老过程，从而逐渐停止并随后持续逆转使用者体内所有衰老影响。经过足够多年，当使用者即将退化回青春期甚至童年时，他们可以摄入第二瓶，使身体恢复正常功能。令人惊讶的是，上校已经服用了第一瓶，并且已经因此看起来年轻了一些。你急切地等待岁月流逝，想看看上校会让自己的年龄倒退到何种程度。你一直想看看她年轻时的样子。`;
				foods = `如今的食物选择非常新奇多样，每天都有花样繁多的菜品供应，而且经常更换。总的来说，吃起来看起来、听起来都很有意思，有些食物还相当甜。`;
				media = `在Firebase中播放或欣赏的许多媒体内容主要采用年轻演员阵容，并且大量关注近期的网络迷因和流行文化。有些色情内容甚至包含年龄存疑的参与者。`;
				slaves = `能看到的许多奴隶看起来都偏年轻，充满青春活力。他们喜欢在为数不多的休息时间里彼此闲聊。`;
				cages = `新来的奴隶被绑在附近的检查椅上，由医生检查各孔是否为处女。检查不合格者会被手术矫正。每个笼子里都放着一本色彩鲜艳的《自由城市》漫画合集，以轻松笔调描绘奴隶制的日常现实。`;
				commonArea = `公共区域的桌子和众多隔间的墙壁如今都画满了华丽的涂鸦，这些涂鸦是你的生态建筑里最具创意的年轻艺术家们以高昂的委托费精心创作的。色彩缤纷的图案既对各处表面上进行的活动，也对驻守提供这些服务的奴隶进行了俏皮的戏仿。其中一些甚至拿部队本身开涮，全都无伤大雅。有一位艺术家甚至胆大包天地画了一幅戏仿上校本人的涂鸦，还把它画在了她营帐附近的一张桌子上。`;
				barracks = `一间未使用的后室现在成了兵营的新‘游戏室’。成排的游戏台和街机为兵营带来欢乐的喧闹，士兵们蜂拥至此，在休假时间享受出乎意料单纯的娱乐。这里唯一的奴隶是众多在角落小吃摊工作的服务员，向走近的人分发温热的烘焙点心和糖果。`;
				armoury = `军械库里，武器、弹药和护甲架上方的大屏电视上播放着各种各样的音乐视频。每台电视对面都摆着一张略显陈旧却出奇舒适的长绒沙发，士兵们一边喝着汽水或啤酒、抽着淡味杂货烟，一边完成武器和护甲的准备工作。军械库的储物柜和墙壁上还留着部队士兵们自己涂画的涂鸦图案。`;
				commandCenter = `在适当的地方，指挥中心已经彻底重新粉刷成明亮的霓虹色，一些桌椅甚至用时髦而奇异的涂鸦重新装饰过。在一张大型作战桌上，你会看到许多涂装过的28毫米微缩模型散布在战术地图上，显然代表着部队可能很快遭遇的友军和敌军。奇怪的是，有些日子这张作战桌上还会有薯片、骰子、尺子，甚至“规则书”。`;
				drugLab = `在药物实验室设施明亮的大厅里，有一座巨大的喷泉，清澈而充满活力的水花四溅。奇怪的是，访客被鼓励脱去衣物直接进入喷泉，将全身浸泡在其中一段时间。比这更奇怪的是，从喷泉中出来的人声称自己奇迹般地拥有了更光滑的皮肤、更少的疼痛、更好的视力和更多的精力。难道药物实验室已经掌握了青春的奥秘？`;
				personalItems = `一天到晚，你很可能会看到基地里的军人随意而频繁地使用能量饮料、糖果、便携式音频“药丸”、气雾涂鸦喷罐、鞋靴里的轮滑鞋跟，以及长期逆转衰老疗法。`;
				droneBay = `你的支援无人机上布满涂鸦，各种信息、图案和设计以所有能想象到的颜色与组合绘制其上。需要潜行时，这些飞行画布只需盖上微型伪装网，以压暗强烈的色彩。`;
				garage = `车库里弥漫着一股“艺术性”的暗流。涂鸦随处可见：墙上、桌上，甚至日常使用的许多机械工具和器具上。每个月底，所有墙面都会用白漆刷掉，为新创作腾出空间。这里雇用的每位车库员工都在车库的各个部分以及其中几辆车上施展过技术与美学艺术，使用各种油漆、喷雾、粉笔和模板，而车库储备了数量可观的相关用品。此外，任何哪怕稍有损坏或过时的家具或设备也会立即更换，这意味着车库看起来总是“崭新”。当然，车库里一直播放着响亮的音乐，每个值班岗位的扬声器都播放着不同音乐人的作品。每当新一批替换车辆运到，或者更好的是，新一批旨在替换旧车辆平台的高科技装备运到时，通常都会举办派对。所谓的“Legacy”系统因年代久远而遭鄙视，维护人员和车辆乘员经常抽签决定接下来由谁操作它们。`;
				vehicle = `引人注目的是，车库里的每一辆地面载具内外表面都能看到精巧的涂鸦，题材因画师不同而千差万别。乘员和乘客每次进入载具时，都能欣赏到机械师们的杰作。在需要隐蔽和谨慎的作战行动中，这些涂鸦会被选用的任何伪装材料遮盖，但在大多数突袭和强攻中，这些鲜艳大胆的图案都会自豪地展示出来——而且往往是对手看到的最后一样东西。`;
				hangar = `机库大多数时候是个相当有趣的地方。那些身材健壮的年轻飞行技师和飞行员都很有抱负，努力工作向同僚和上级展示自己的技能，争取晋升，好开始赚更多的钱。当然，这些钱都花在了更好的小工具和装备上；维护人员喜欢购买闪亮的新款维修工具，在工作中使用并炫耀，而飞行员则喜欢弄到更好的飞行服和各种设施，装进自己飞机的驾驶舱。每个飞行员都喜欢把驾驶舱个性化，把它当作第二个家。`;
				aircraft = `Firebase 的飞行器有一个许多其他飞行器没有的特点：每架飞行器的整个前部都写满了醒目而粗俗的嘲讽语，由该飞行器的飞行员热情地喷漆而成。当然，这些“留言”从飞行器内部看是透明的，完全不会妨碍飞行员的视野，但对你的敌人来说，这些幼稚的嘲讽往往是他们死前看到的最后一样东西。`;
				luxuries = `公共区域旁边刚刚建起了一座令人印象深刻的轮滑场，配有可滑磨的金属栏杆、危险的坡道和宽阔的弧形斜坡。这里欢迎各个年龄和各个阶层的士兵与工作人员全力以赴，花时间练习或发明一些新动作和酷炫技巧，无论是滑板、轮滑鞋还是轮滑鞋跟。除了是热门聚会地点外，这里还算是重要的试炼场，访客们在这里比拼并证明自己在又一个专长领域的实力，社会等级也因此部分决定。`;
				perimeter = `在自由城周边的领土上，设立了几处风景优美且看似毫无危害的露营地，配有折叠桌椅、食物和饮料冷藏箱、彩色帐篷、晾衣绳和移动厕所。如果驻扎在那里的火力基地侦察兵刚从野外演习归来，他们有时甚至还会临时生起篝火。这些露营地充当监听哨，监控与生态建筑相关的进出交通；一旦遭到攻击，它们可以被迅速放弃，之后也能很快、很容易地重建。`;
				roleplaying = `前线基地的士兵通常既理想主义又热血好斗；总是想找架打，每个士兵都对自己的“厉害”深信不疑。士兵之间流言蜚语和不断攀比盛行，每个士兵都热衷于最新的“战术酷炫”时尚、鞋履和装备。年轻士兵因其可服役年限和潜力而受到重视，并在刚入伍时得到特别关照。那些表现出任何特殊天赋或独特能力的年轻人会尽可能被晋升并快速提拔。`;
				colonel = `青春优先主义：得益于她接受的一些先进抗衰老治疗，上校看起来年轻了许多。如果可能的话，她的步伐也更有活力了一些。她每天都在证明年龄只是一个数字。`;
				break;
			case 'Maturity_Preferentialism':
				dec = `成熟偏好：对成熟奴隶的兴趣增加。`;
				gift = `你的影响力长期以来让你得以掌握内情，了解那些如今挖掘并研究自由城市最早一批[失败]生态建筑群的发掘与打捞团队的考古发现。这正是你最终能够验证并获取一瓶珍贵稀有的、备受赞誉的“玛土撒拉血清”的原因。这瓶回收的强效玛土撒拉血清在被代谢后，将从根本上减缓并延长身体的自然衰老过程，从而逐渐且极大地增加使用者的整体寿命，并保持其身体和精神活力。只有在足够多的几十年过去后，使用者才会最终开始显现皱纹、白发和其他衰老迹象，因为他们的身体开始反击以恢复正常机能。令人惊讶的是，上校已经服用了血清，并且已经因此期待着过上更长、更充实的生活。你现在知道她作为“老”妇人会是什么样子；与她现在的外表相差不大。`;
				foods = `可供选择的食物非常广泛，并配有相应设施来烹制种类繁多的经典菜肴；这些菜肴要么是旧世界遗留，要么是从第一批生态建筑群的辉煌岁月中发掘出的“自由城市原创菜”。`;
				media = `这里分发的许多色情作品、电影、游戏和图像小说似乎都以魅力十足的熟女或熟男为重点，让他们充当主角、恋爱对象或纯粹的福利角色。`;
				slaves = `可见的奴隶中有不少年纪偏大，带着因成熟而生的谨慎与得体。许多人看起来都颇为沉思。`;
				cages = `奴隶处理笼被赋予了历史的厚重感。每个新囚犯都被迫将自己的名字刻在笼子的墙壁或地面上一次。几周后，当新的俘虏入住笼子时，他们只会看到许多曾经身处他们现在位置的奴隶留下的痕迹，随后他们也被迫在那片证据上添上自己的名字，从而加入你前哨基地历史的编年史。`;
				commonArea = `公共区域已经以宏大的风格重新改造，如今宛如旧时中世纪贵族宅邸的大厅。公共区域的桌椅现在由精雕细琢的木材制成，区域边界则由一直延伸至天花板的巨大木拱标出，伪装成额外的支撑结构。这里的饮料分发器已被改造成大木桶的模样，就连为这里男女提供诸多服务的那些小屋，也用石墙和茅草屋顶重建，取代了通常的预制材料。`;
				barracks = `一间未使用的后室现在成了兵营的新‘图书馆’。成排的书架和阅读桌为兵营带来安静的启迪，士兵们蜂拥至此，在休假时间进行出乎意料有头脑的追求。这里唯一的奴隶是众多在室内巡视的服务员，他们要么整理书架，要么在需要时协助寻找某些书籍。`;
				armoury = `军械库保留了不少传统特色；这里的许多架子和柜子都由坚硬厚实的木材制成，中央军需官亭里存档着成摞的军械文件；离开军械库时，每名士兵都必须为其带走的每一件装备签收。不过，他们如今只用纸笔，而非数字输入。墙上挂着色彩鲜艳的插画海报，为即将奔赴战场的部队展示公益提示信息。武器和护甲本身也颇有历史；每一件武器和护甲都有自己独特的名字，由最初的主人赋予，历任使用者的名字以及它参与过的每场战役都刻在某处，经过足够长的时间后，每件装备都获得了近乎传奇的地位。`;
				commandCenter = `指挥中心看上去近乎质朴。大多数原有的桌椅已被抛光的木制款式取代，地板和支撑柱也全部装上了木质镶板，以完善这种观感。由奴隶书记员记录在这里下达的每一项任务的重要细节，存放在指挥中心巨大书架的一个区域中的大型硬皮纸质书卷里，邻近的其他区域则摆放着许多由历代前军官、伟大领袖和战争英雄撰写的富有教益的实体书籍。`;
				drugLab = `The darkened lobby of the drug laboratory facility is a great hall, built entirely from stone. However, it is a shadowy and quiet place; one that speaks of many secrets laboriously accumulated over time. Reinforcing this notion is the fact that the staff of the drug lab wear long thick robes with pointed hoods as they move, speak, and work silently, jealously preserving, guarding, and innovating upon the secret pharmaceutical recipes their cabal creates.`;
				personalItems = `每天，人们都很可能看到火力基地的军事人员随意而频繁地享用咖啡饮品、时髦的手杖或长杖、精装小说和笔记本、陈年甚至真正的古董酒，以及经常在任何场合披着的宽大斗篷。`;
				droneBay = `你的战斗无人机上涂满了潦草的粗体字，每架无人机都漆有独特的姓名、军衔和国籍，以描绘该无人机杀死的每个人的完整身份。当需要潜行时，这些飞行纪念碑只需罩上微型伪装网，以掩盖鲜艳的字迹。`;
				garage = `车库里弥漫着一股“传承”的潜流。杰出或已故的维修人员与车辆乘员的姓名及简要服役记录，被镌刻在车库各处的工作站上。基地所知的退役与传承车辆系统的逼真蚀刻插图，也被绘制在车库的四面墙壁上。这里处处皆是历史；墙壁上、桌面上，甚至日常使用的许多机械工具和器具上，都能看到刮痕、烧伤和磨损，所有这些使用痕迹都为这个地方增添了许多个性。这里使用的家具和设备已经就位多年，不断被修理、有时被调整，但几乎从未被更换。受雇于此的每位车库职员都曾为车库及其所容纳的几辆车的各个部分贡献过自己的技术专长，这一点可以从那些厚重如碑的维修日志和维护指南典籍中看出——这些典籍由退役与在职的职员们撰写，并储存在车库那令人印象深刻的书架区。当然，几位退役的机械师和乘员仍在此度过大部分时光，在咖啡桌旁放松，并常常在各个工作站与稍年轻些的在职同仁交流故事与建议。`;
				vehicle = `引人注目的是，车库里的每辆地面载具的内外表面都用暗淡但永不褪色的颜料写着载具回忆录，每辆载具都承载着一首记录其完整战斗历史的歌谣。乘员、乘客和敌人每次靠近你的地面载具时，都能领略到你军队故事的一小部分，因为这些不断增长的诗篇详细记载了该载具参与的战斗、击杀数、承受并幸存下来的命中次数等等。在大多数突袭和强攻中，这些详尽而自夸的涂印往往是对抗部队最后看到的东西。`;
				hangar = `大多数时候，机库是个相当有趣的地方。睿智的资深飞行技师和飞行员非常务实，努力工作以运用自己的技能保护战友，并确保他们的后辈活得足够久，有朝一日能晋升并接替他们。当然，这些后辈会作为学徒或僚机，花时间向这些专家老兵学习，总是跟在导师身边，协助他们，并认真从每一个讲述的故事和每一次演示中学习。每个飞行员都喜欢保持驾驶舱干净整洁，以备下次使用，把它当作某种私人办公室。`;
				aircraft = `火力基地的飞行器有一个许多其他飞行器没有的特征：每架飞行器的前部都喷涂着该飞行器飞行员的完整姓名和呼号，由飞行员本人自豪地喷上去。当然，这些“信息”从飞行器内部看是透明的，不会以任何方式妨碍飞行员的视野，但对你的敌人来说，那个即将杀死他们的男人或女人的完整姓名和身份，往往是他们死前看到的最后一样东西。`;
				luxuries = `一座气势恢宏的博物馆就建在公共区域旁边，馆内收藏着前要塞时期的古董文物、传奇要塞战斗英雄的遗物，以及你们方舟城历史上最重要战役的立体模型。博物馆的展品也经常更新和重新布置，因此常来的参观者每次到访都能期待新鲜的体验。这里欢迎各个年龄、各个岗位的士兵和工作人员前来致敬，并花时间了解他们所服务的组织的历史。`;
				perimeter = `在自由城周边的领地内，建立了几处不起眼且看起来非常古老的洞穴构造，配有岩石露头、隐蔽的进出洞口，以及从洞中延伸出去的隐藏地下隧道竖井。如果驻扎其中的前哨基地侦察兵足够无聊，他们有时甚至会在洞壁上画下粗糙的符文。这些洞穴地貌充当监听哨，监控与生态建筑群相关的进出交通，并设有在遭到攻击时引爆的装置。`;
				roleplaying = `前哨基地的士兵通常既内敛又专注；毕竟总有下一场仗要打。他们平时显得沉默寡言，但一到吃饭或放松时，人人都能讲出许多故事，彼此给出不少个人和职业上的建议。社区里的士兵彼此十分尊重，因为他们共享着大量艰苦经验。年长的士兵因经验丰富而受到重视，入伍之初就能获得特别协助和赞誉。那些展现出特殊洞察力或精湛技艺的老兵会被晋升，并尽可能快地得到破格提拔。`;
				colonel = `成熟偏好主义：上校近来对自己的身后事稍微更加关注了；她正在写自传和另外两本书，已安排一些较年轻的亲属搬到你的生态城以确保安全，甚至已经立好了遗嘱。当她露面时，她也是你生态城中一位著名的公民，并因其在军事和性方面的精湛技艺与长期经验而受到你的人民的广泛尊敬。`;
				break;
			case 'Slimness_Enthusiasm':
				dec = `苗条热：追捧少女体型奴隶的风尚。`;
				gift = `为庆祝“纤瘦狂热”，你赠予上校一支完全属于她的小型单座侦察越野车车队。这些车辆全部采用极轻却耐用的合金制成，并精确设计了微型核反应堆，使车队中的每辆车都能在各种地形上达到极其夸张的速度。车顶甚至还配有挂载点，可安装轻型遥控武器。得益于出色的支撑系统，它们还能在使用中保障驾驶员的安全与方向感，可靠地吸收并重新分配来自大量冲击、弹跳、重力加速度、颠簸、跳跃以及其他机动性小故障的能量——若没有这些系统，这些车辆根本无法操控。话虽如此，驾驶它们并最终熟练掌握非常有趣。此外，它们极高的机动性、极小的目标轮廓、安静的引擎以及易于伪装的特性，都使其成为上校和她的朋友们在火力基地里无聊时用于比赛、侦察任务和突袭的绝佳侦察车辆。`;
				foods = `这些餐食被制作并呈现为低热量甚至无热量的，尽可能去除脂肪成分。分量和切片比市场标准更小也并不少见。`;
				media = `部队收到的许多电影和色情视频中，都突出展示了光彩照人的模特般纤瘦的男女演员，他们胸臀小巧，身体脂肪通常很少。由于身体如此轻盈纤瘦，银幕上的每一项活动，从打斗场面到性爱场面，通常都非常激烈且节奏飞快。`;
				slaves = `基地里相当一部分奴隶都相当瘦削。她们身上的本钱单薄，体重也普遍较轻。偶尔能看到几个眼光挑剔的士兵远远打量着她们。`;
				cages = `关在处理笼中的新奴隶会被大幅减重。他们中午只能吃一顿中等分量的饭，却仍被要求像其他奴隶一样为新生活努力工作和训练。`;
				commonArea = `在公共区域最长的一侧，有一条完整正规的跑道，铺有柏油并画有白线。它可以与任何现代运动队使用的跑道相媲美，甚至还有一个小亭子，由内部庄家值守，士兵们去那里为每周的奴隶赛跑和每月的追逐赛下注或领取奖金。这条跑道还有一个大多数跑道没有的特色：两端各有一个紧凑的轮式笼子，供主人存放他们珍爱的奔跑奴隶，或领取他们刚刚通过下注赢得的奔跑奴隶。除了小吃摊外，跑道两侧还排列着阶梯式座位，供观众和裁判观看并拍摄赛跑本身。`;
				barracks = `为了突出更苗条的奴隶和士兵这一风尚，兵营的房间经过翻修，每间都缩小了，墙壁也更薄。这还带来了一个附带效果：总共腾出了足够增设几个房间的空间。`;
				armoury = `军械库里的每一套武器和护甲装备都被精简到了最低限度，每一名士兵都受到激励和鼓励，去寻找创新方法，在尽可能保留性能的同时，让自己配发的武器更轻。为此，军械库内免费提供大量资产和材料，士兵们常常在下班时间来到这里，利用雇来的枪匠、安装好的工作台和现场的3D打印制造设备，对自己的装备做进一步的减重调整。`;
				commandCenter = `指挥中心内的战斗岗位紧密排列，以最大化可用空间，从而为塞入更多指挥区域腾出地方。值得庆幸的是，这使指挥人员能够比以往同时开展更多行动，大幅提升其战术能力。之所以能做到这一点，是因为该区域现有的家具和设备，包括分配到此处的奴隶，都已替换为性能同样出色但更纤巧的款式，从而释放了空间。`;
				drugLab = `毒品实验室设施增建了一座音乐厅式扩展区，下班人员可以来这里尽情狂欢！来自自由城市各地的表演者受雇前来，为周末来此的人群进行远程3D全息表演，活动中还有大量跳跃和欢呼。让庆典更加刺激的是，现场免费提供大量新奇的试验药物，因为你的化学工程师很乐意让来访者成为他们较新物质的第二批测试人群。每次活动结束后，地板上到处都能看到数百支空注射器和空杯子。`;
				personalItems = `你前哨基地的人喜欢轻装上阵。行李袋、手提包以及其他非执勤时携带的物品现在都相当小，因为你的部队喜欢只随身携带最基本的必需品。紧身、贴身的衣物已是常态，而且人们注意到，就连个人电脑、智能手机、U盘等也只有极其微小的款式，仿佛拖着正常尺寸、稍显笨重的装备四处走动是一种社会禁忌。由于更小的行李已成为标准，人员也变成了极简主义者。前哨基地的许多人已大幅缩减个人内部库存以更好地融入其中，许多人还使用高级储物容器来存放多余物品。毕竟，“少即是多”不再只是一句口号。`;
				droneBay = `火力基地的大多数无人机都通过非常娴熟的改装瘦身，以赋予它们搜索者外形和更小的目标特征。`;
				garage = `先进技术一直在火力基地内得到应用，车库也不例外。苗条热情狂热促使在设施后方办公室工作的车库采购专家为你的地面车辆采购复杂的新型超轻型车辆底盘套件。`;
				vehicle = `自从最初运抵火力基地以来，你的地面车辆几乎已完全使用最优质的现代轻质金属复合材料套件进行了重建，用轻得多的替代材料取代了车辆原有的重金属结构。这些改装使你的地面部队更轻（使大多数车辆可被空运，以便更好地执行高级空中突击），同时也更快、更轻巧。当然，为实现这一点，牺牲了一定程度的装甲防护和生存能力。`;
				hangar = `短而薄且窄的防护隔墙将机库中存放的每架飞机分隔开来，而占据机库的瘦削飞行员们毫不费力地在周围狭窄空间的下方和之间挤过，以便维修众多飞机。由于设施的每个区域都变得非常整齐紧凑，每个工位之间都有相当多的空闲空间。`;
				aircraft = `机库内的飞行器不能过度缩减，否则会剥除关键系统并损害其功能，因此工作人员转而选择修改其重量。他们花费巨资，用耐用的轻质复合金属合金替换每个机身外壳部件，使每架飞行器重量更轻、速度更快，同时保留尽可能多的原有结构。正因如此，火力基地的飞行器在战场上以其速度闻名，也因其速度极快而难以被击中而遭人憎恨。`;
				luxuries = `兵营本身新建了一个区域，而这个区域非常特别：它是一座舒适但极简的公共住房公寓，旨在安置那些希望亲人以最低成本生活在自由城邦的舒适与安全之中的军官家属。与建筑本身很像，公寓的每套住房都狭长但豪华；对于选择住在这里的家庭来说，屋顶上有很多乐趣，屋顶拥有专属的仅限平民使用的游泳池、热水浴池和烧烤平台，可俯瞰前哨基地的其他地方。`;
				perimeter = `每当不需要进出时，用来封闭火力基地的巨大可伸缩防爆门不再仅仅覆盖着复合装甲板；外部装甲板上现在还覆盖着两幅巨大的互动动态壁纸，描绘着几名非常苗条、非常美丽的女孩，她们总是向驶来的队伍乃至随意旁观者招手，邀请他们进入。`;
				roleplaying = `Firebase 的人口体型都很瘦。从厨师到飞行员再到步兵，所有人员都对自己的身体进行了一定程度的尺寸缩减；抽脂手术变得非常流行，而胸部和臀部的缩小手术也风靡一时。现金奖金激励以及正面的同伴压力被用作有用的手段，以推动新兵接受瘦身的观念。苗条就是性感，你的士兵们全盘接受这种态度，身体部位和财产的紧凑性被视为社会地位以及个人持续改进的关键指标。`;
				colonel = `苗条狂热：上校为她的展馆又弄来了几名奴隶，她们都非常纤瘦，腹部平坦，身上也没什么肉。有时你会看到上校随手把其中一人整个抱起，扛在肩上带到她的沙发上去享用。`;
				break;
			case 'Asset_Expansionism':
				dec = `资产扩张主义：社会对无论来源如何的巨大资产的渴求。`;
				gift = `为庆祝资产扩张主义，你赠予上校她专属的超级重型导弹坦克。其外形由四条宽履带和全面防护装甲构成，包括厚实的乔巴姆基装甲、重叠的可拆卸NERA板、防雷车底，以及沿炮塔、车顶和车体布置的宽大RPG防护笼。它的武器同样夸张；凭借庞大的乘员组、大口径四管自动炮、自动榴弹发射器以及ATGM猎杀炮塔，它可以同时与众多对手交战。导弹坦克的计算系统利用数千个实时数据源最大化乘员组的态势感知，确保乘员始终拥有最佳瞄准方案，并能避开敌方的扫射和侧翼包抄企图。这些特点使这个移动武器平台尽管目标轮廓庞大，仍是战场上的宝贵资产。总而言之，对上校和她的朋友们来说，每当火力基地里的情况变得太无聊时，带上它上战场制造爆炸和笑声是一辆非常有趣的载具。`;
				foods = `最终盛到你士兵餐盘里的每样食物都比通常可能的大小更大。例如，在快餐区，供应的所有食物，从肉饼到面包，再到薯条以及配套的汽水桶，按旧世界标准来看每一样都巨大无比，很容易就能装满盛放它们的餐盘和纸袋。巨大的蛋糕、派和其他美食陈列在你前哨基地供应的其他食物旁边，这些食物也都比它们应有的大小更大。`;
				media = `Firebase 中的许多设备屏幕都被臀部和胸部填满，真正高挑的奴隶女孩在各种类型的色情片中担任主角。有些屏幕则被“大货”填满，因为身材魁梧的男性演员用他们巨大的装备在各种姿势下与他们的伴侣互动。`;
				slaves = `前哨基地里的奴隶有相当一部分身材十分丰满。她们身上有着傲人的本钱，而且因多出来的那些肉而普遍偏重。时不时能看到几个喧闹的士兵远远地盯着她们看。`;
				cages = `每周都会给处理笼中的俘虏注射小剂量的生长激素。没过多久，每一批新俘虏中便满是体型惊人的奴隶。`;
				commonArea = `公共区域的每一把椅子和每一张桌子都经过了大幅加固，以便在奴隶被带到这里时安全承受其重量。此外，它们也都显著加宽，以适应庞大的体型。无论奴隶多么丰满，或者该奴隶如何被使用，现在都能轻松应付。`;
				barracks = `为了凸显丰满奴隶和士兵的风尚，兵营的床铺经过加固，每张都更宽，床架也更结实。这还带来了一个附带效果：每张床都能多容纳几名性奴，或者一名身材极其傲人的奴隶。`;
				armoury = `前哨基地的男女人员总是被鼓励扩充他们的武器，对大多数人来说，军械库正是做这件事的地方。军械库中央有一张巨大的桌子，上面摆着令人眼花缭乱、琳琅满目的各种物品：磁性皮卡汀尼导轨、巨大的枪管下霰弹枪或榴弹发射器、氚光机械瞄具、宽大且可调的激光瞄准器、大型可变倍瞄准镜、可折叠战术两脚架和三脚架、加长或加固枪管、可调枪托、加长弹匣、巨大的弹鼓、大得惊人的刺刀和战斗刀、带有额外破片效果的笨重手榴弹，等等，等等。部队被鼓励在切实可行的范围内尽可能多地把附件和配件堆到武器上，等他们弄完时，你简直可以发誓他们的武器几乎和他们本人一样大。`;
				commandCenter = `指挥中心内的战斗工作站因采用通用设备冗余设计，高度是以前的两倍。每一台壁挂式机器、全息操作台、计算机控制台、数字档案库和备份硬盘都配备了全新的相同备份副本，以确保即使发生严重事故、物理攻击或网络入侵也不会丢失任何数据。这些备份垂直堆叠，以避免占用宝贵的地面空间。`;
				drugLab = `药物实验室设施加建了一处无上装酒吧附楼，休班人员可以来这里喝得酩酊大醉。这里供应各种典型的酒吧小吃，还有各种游戏，其中飞镖、啤酒乒乓和其他射击类游戏尤其受欢迎。当然，男人们有时会玩腻这些游戏，转而和众多胸部丰满的女招待寻欢作乐。为节日增添气氛的是大量新奇试验药物，这些药物免费提供给前来的人，因为你的化学工程师很乐意让酒吧顾客成为他们较新药物的第二批测试人群。每次活动结束后，地板上到处都能看到大量空注射器和洒出的啤酒。`;
				personalItems = `你的前哨基地人员喜欢走“厚重”路线。旅行袋、手提包和其他休班携带用具现在都相当大，因为你的部队喜欢把所有便利用品都带在手边。弹性贴身衣物成为常态，而且有人注意到，就连个人电脑、智能手机、U盘等也只有极其庞大的型号可选，仿佛随身携带正常尺寸、稍显轻薄的设备是一种社会禁忌。既然更大的行李已成为标准，人员也变成了极繁主义者。前哨基地的许多人大幅扩充了个人室内物品储备，以便更好地填满自己的行李，很多人使用高级储物容器来存放多余物品。“多多益善”不再只是一句俗语。`;
				droneBay = `前哨基地的大多数无人机都经过了非常巧妙的改装而变得更为强壮，从而拥有更厚实的外形和更强的装甲防护。`;
				garage = `先进技术一直在火力基地内得到应用，车库也不例外。资产扩张主义狂热促使在设施后方办公室工作的车库采购专家为你的地面车辆采购复杂的新型大口径车辆武器套件。`;
				vehicle = `自从首次运抵火基地以来，你的地面车辆几乎完全重新武装，采用了最精良的现代复合材料多用途重炮和重型机炮，以更具破坏力的替代武器取代了车辆原有的通用武器。这些改装使你的地面部队更加笨重，也更沉（导致部分单位无法被空运执行高级空中突击），但也更加可怕和致命，因为即使在远处也能看到你那巨大的坦克炮管。当然，为了实现这一点，也牺牲了一定程度的机动性。`;
				hangar = `高大、厚实而宽阔的防护隔墙将机库中停放的每架飞机分隔开来，驻留在机库里的身材丰满的飞行员们已经习惯了在周围狭窄的空间下方和之间挤来挤去，以便对众多飞机进行作业。每个工位之间没有多少空闲空间，因为每个单独的工位都被建得十分巨大，以应对更大的工作量。`;
				aircraft = `机库内的飞行器不能过度加固，否则会显著增加重量并损害其功能，因此工作人员转而选择修改其外观。他们花费巨资为每架机身加装一体化360度远程全息投影仪，使每架飞行器呈现出极其庞大的虚假外观，旨在恐吓敌方地面部队，并让许多活跃射手失手，因为他们的射击会无害地穿过飞行器全息影像所投射的部分空域。因此，前线基地的飞行器在战场上因其显眼的外形而闻名，也因尽管目标轮廓庞大却极难被真正命中而遭人憎恨。`;
				luxuries = `兵营本身新建了一个区域，这个区域非常特别：它是一座宽敞的公共住房公寓楼，旨在安置那些希望亲人以最低成本在自由城市中舒适安全地生活的军官家属。就像这栋建筑本身一样，公寓楼的每套公寓都宽敞而朴素；对于选择住在这里的家庭来说，大厅里有很多乐趣，那里有完全属于平民专用的电影院、休闲中心和体育场馆，独立于前哨基地的其他部分。`;
				perimeter = `每当无需进出时便会封闭火力基地的巨大可伸缩防爆门，如今不再只覆盖着单纯的复合装甲板；外层装甲板本身现在又覆盖着两幅巨大的交互式动态壁纸，上面画着几名胸部非常丰满、容貌非常美丽的女孩，正招手示意到来的队伍甚至随意旁观者进入。`;
				roleplaying = `The population of the Firebase is big-bodied. All personnel, from cooks, to pilots, to infantry, have some form of size increase to bear; genital enlargement, breast enlargement, and buttocks enlargement options are all available and widely used, with lenient but firmly enforced size limitations existing only to ensure the troops remain proportionate enough to carry out their duties effectively. Bigger is better, and your soldiers embrace this attitude wholesale, with the volume of one's body parts and possessions considered a key indicator of social status as well as personal areas of continuous improvement.`;
				colonel = `资产扩张主义：这位上校实际上已经拥有了相当不错的胸部和臀部；按照大多数旧世界人的标准，它们挺拔而丰满，但还远未达到对像她这样的战士来说真正累赘的程度。对你训练有素的眼睛来说，她的增强部位甚至看起来很自然，可能是通过A-HGH注射实现的。你感到印象深刻。当她准备好了，她会让其中一个新近、体型非常大的奴隶上来陪她玩。她有一个非常健壮的男奴隶，你几乎为他感到同情；她经常用手、脚、增强的胸部或臀部，甚至用阴唇来戏弄他，让他一次次地失望，以此获得无尽的乐趣。`;
				break;
			case 'Slave_Pastoralism':
				dec = `奴隶畜牧：社会接受奴隶产出的奶等产品。`;
				gift = `你已经在自由城郊外买下了一片未使用的土地，并将其开垦成一座非常独特的农场，配有设施齐全的农舍与马槽、数英亩的教区土地与牧场、农用车辆和工具，当然还有一座全面升级的奶牛场，供人类牲畜享用。它甚至还自带一匹马。现在这里是上校的农场，她可以在这里自由地种植、照料、挤奶、收获、储存并出售任何她想要的东西。你不知道她是否在这样乡村农业环境中长大，但你确实注意到，她很欣赏能拥有这样一个宁静的退隐之所，远离自由城本体的性、暴力和喧嚣。即便是她，有时也需要几天安静平和的日子。`;
				foods = `在许多以普通动物奶为主要原料的菜肴和饮品中，人奶如今成了替代品。甚至还有装满人奶的冷藏饮料分配器，就摆在标准饮水机旁边。`;
				media = `士兵们还发现，他们的设备会定期更新新的文件夹，里面有大量额外的色情内容，包括大量泌乳、巨量射精，甚至还有露骨的奴隶奶牛场纪录片、纪实剧或肥皂剧/情景喜剧剧集。许多人意识到，这种新奇题材看起来出奇地有趣。`;
				slaves = `这里的奴隶乳房会分泌乳汁，奴隶在被命令时必须将乳汁挤入士兵的饮料中。偶尔，一些女兵甚至会要求特定的奴隶在饮料或食物中加入一些精液。`;
				cages = `每个被关进笼子的囚犯在关押时都会得到性玩具，以及大量零食棒、色情杂志和电子烟。囚犯们可以随时缓解自己的焦虑，并且受到鼓励这样做。`;
				commonArea = `牛奶的气味已经慢慢弥漫在整个 Firebase 中，尤其是在公共区域北部边缘的露天牧场附近。这个地方供应了 Firebase 餐食中使用的大部分牛奶。这里，数十头多样、珍贵的奴隶牛被排列在可调节的挤奶架上，由来自弧形建筑各地的愉快、经验丰富的农民进行服务。来访的士兵如果亲自用手挤奶，将获得一瓶刚刚挤出的温热牛奶（或精液），并被允许以任何姿势与一头精选的牛进行性行为。这是一个不错的交易，这个地方经常被喜欢乳头和巨大公牛阴茎的男人和女人光顾。`;
				barracks = `士兵铺位每50个就以地面上的划线明确分隔，这是有充分理由的：每50名士兵就指定一名奴隶奶牛专门服侍他们，且只服侍他们。每天早晚，这些奶牛会沿着分配给她们的铺位走动，满足士兵们的身体需求，无论是性需求还是营养需求。`;
				armoury = `军械库有许多让人联想到谷仓的美学装饰，尤其是它呈现出牧场主工具棚的样子。天花板铺着不平整、几乎摇摇欲坠的木板，巧妙地遮住并掩盖了一小部分灯具，由于可见的所有裂缝和“阳光”光束，使军械库看起来仿佛阳光正直接照进来。贯穿各处的隐藏通风机进一步强化了这种效果，让这里有一种通风、微风拂面的感觉，仿佛真有风从中吹过。但这还不是全部。靠近入口处有取奶龙头、排水口和金属加仑桶，因此这里闻起来有牛奶味，士兵们会被不动声色地鼓励用母乳灌满水壶。一个角落里堆着巨大的干草垛，偶尔能看到休班士兵在上面睡觉或聊天，甚至如果愿意的话，还会和私人奴隶“在干草堆里滚一滚”。`;
				commandCenter = `指挥中心有一间奢华专属水疗室，备有各种乳制皂和洗发水，供内部几个专用热水浴缸使用。这间水疗室保留给每班指挥人员在一天结束时沐浴；每次胜利后，除普通浴池外，还提供温牛奶浴和冷牛奶浴，让军官们有充足机会享受他们劳动得来的乳白成果。指挥中心的咖啡柜台上绘有牛类图案，还有一头自家获奖的人牛待命提供牛奶。`;
				drugLab = `现在，这个毒品实验室有了自己的华夫饼店。当然，这里的华夫饼和松饼都是用从厨房奶牛身上直接提取的人乳制作的，还有一个咖啡柜台，由裸露上身的哺乳奴隶服务，当顾客要求时，他们会亲自将乳汁加入咖啡中。由于与毒品实验室的密切关系，制药人员和士兵一样频繁光顾这里，并且乐于在早餐时与遇到的士兵讨论最新的毒品研发情况。不用说，这里的奶牛是实验室最新乳汁药物的试验对象，访客总是会被询问他们对餐点味道的看法。`;
				personalItems = `火力基地里辛勤工作的工作人员、步兵、坦克兵、司机、飞行员和军官们对乳品业产生了极其浓厚的兴趣。这里成群结队的同僚拥有自由城奴隶挤奶工标志性的厚橡胶手套、厚皮围裙和厚橡胶靴，这类团伙通常会成立自己的私人挤奶俱乐部，所有成员共同出钱购买、训练和培养一头可能让同伴自愧不如的人牛。因此，许多营房里都能找到手持挤奶泵、温控金属奶罐、独轮车和大袋牛饲料。即便是少数对奴隶奶牛或牛奶不感兴趣的挑剔者，也能看到他们穿着鞣制兽皮靴、夹克、手套等。`;
				droneBay = `每架支援无人机都加装了一个不显眼的小红色“莫西干头”和金色“喙”，每架战斗无人机的机壳上还粘了大量彩色人造“羽毛”。不知怎么的，你的无人机技师认为这能让你的无人机看起来像飞鸡，以配合你当前的农业主题。不知怎么的，他们至今还没因此被解雇。`;
				garage = `车库很像一个大农场的工具棚，只不过这个工具棚非常大，而且绝对不止一台拖拉机。车库的大多数墙壁都覆盖着装饰性的木板，看起来像谷仓的墙壁，大多数桌子和台面也是如此。各个工作站位之间也用不太规整的高木门和栅栏隔开，以营造出周围有供各种车辆“坐骑”使用的“马厩”的感觉。自然，有几个工作台旁拴着几头奶牛，旁边的木桌上堆着杯子。毕竟，哪个勤劳的机械师在圆满完成工作后，不想来一杯香甜温热的牛奶呢？`;
				vehicle = `值得称赞的是，机械师们还设法在地面车辆内部安装了紧凑型冷藏人乳分配器。应要求，驾驶员座椅已用鞣制兽皮材料重新包覆，许多内部还重新涂上了农田或牛类图案，甚至地板上也铺了一层薄薄的稻草。`;
				hangar = `机库的外观多少让人想起世界各地农田乡间常见的那种临时乡村机场；如今，一排排高耸的作物和翻耕过的泥土地环绕或分布在机库跑道与停机坪两侧，而墙壁本身则大多覆盖着动态插画壁纸，描绘着户外天空，其色彩会随实际时间变化。`;
				aircraft = `机库对飞机所做的田园主义改装出乎意料地克制。特别值得一提的是，每架飞机的所有座椅都铺上了鞣制兽皮软垫，而且每架飞机都被改装成可在任何飞行任务中、无论天气如何，选择性地留下乳白色的人造尾迹。`;
				luxuries = `前哨基地内建成了一座真正可居住的牛棚，就在前哨基地仓储区旁边。以前，有志成为牧场主的人和奶牛娘爱好者要么从昂贵的外部来源购买奶牛奴隶，要么购买一名相对普通的奴隶，再花很长时间逐步将其培养成合格的奶牛奴隶；现在，他们只需带着积蓄走进牛棚，就能以有竞争力的价格购买许多完全发育成熟的奴牛。牛棚定期开放举办销售活动，摆放着手工制作并打磨过的木桌椅供买家使用，所有到场者都会受到一杯温牛奶和一块刚烤好的水果派的款待，在拍卖开始前的几分钟里边享用边浏览挑选。朴素的油漆和木质结构使这座建筑本身既坚固又温馨。新铺的干草，以及空气中挤出的牛奶、奶油和锯末的气味，每天牛棚开放接收或出售更多奶牛时都会迎接访客，但头顶敞开的窗户有助于保持空气宜人。假以时日，这里将成为前哨基地乳制品文化的基石。`;
				perimeter = `位于火力基地外围的露天牧场对你的乳畜文化至关重要。这是一座高度专业化的奴隶训练设施，用木栅栏和金属铁丝网围起，旨在向被送来训练的俘虏明确表明：他们确实是牲畜。每天训练结束后，新奴隶会被放出来，在鸡、公牛和奶牛等动物之间户外游荡、吃草，然后返回质朴的农舍，每晚就寝。`;
				roleplaying = `Firebase 已经听到了农业的召唤，并做出了回应。在 Firebase 的每一个场所，人类乳汁都被当作饮料、酒精添加剂或关键烹饪原料使用。人类精液也十分流行，精明的消费者可以将其加入自己的沙拉酱、乳制品增稠剂、蛋糕奶油、调味料等。挤奶 hucows 已经成为一种流行的爱好，有时甚至会举办完整的挤奶比赛。最后，你满意地注意到，许多完成合同并退役的士兵在回到平民生活时，常常选择自己成为牧场主。你深吸一口气，吸入空气中浓郁的奶油味道。这是一个你愿意称之为家的地方。`;
				colonel = `奴隶牧业：上校开始养了一头自己的奶牛，这头奶牛在她于自己的亭子用餐时为她提供牛奶。她的一些个人护理和卫生产品也是用经过处理的人类牛奶制成的。看来她只喜欢牛奶。你听说她曾经意外尝过精液，结果有几个人差点丧命。`;
				break;
			case 'Physical_Idealism':
				dec = `身体理想主义：社会对理想化人体形态的尊崇，包括身高、健康和肌肉。`;
				gift = `凭借她专属的两栖突击陆行舰，上校可以在她愿意时，在敌后或未宣称领土策划一场微型入侵或远征，不受火力基地其他部分行动的影响。这辆庞大、高性能的四履带车辆可以在陆地与海洋之间无缝转换，配备一门无后坐力主炮的炮塔，并可搭载一个连级规模的轻步兵分队及其一周的补给。这辆载具的超长航程和强大通用性，使它成为上校在更独立、爱冒险的状态下保持高效的最佳载具。`;
				foods = `各种嫩肉大量供应，每餐还附赠一包蛋白粉或一根营养棒。加糖蛋白饮品也一应俱全，形式与口味应有尽有，包括奶昔甚至酒精饮料。`;
				media = `每月有几次《自由城市》健身杂志的配送，以确保每个人都能拿到免费的一本。按照自由城市一贯的风格，杂志内容三分之一是信息丰富、文笔出色的文章，三分之二是露骨的全彩性爱跨页，展示肌肉非常发达的女性和男性激烈地交欢。`;
				slaves = `这里的许多奴隶体格都极为出色：所有奴隶都有不同程度的肌肉发达，二头肌、肩膀、臀肌、斜方肌和其他肌肉都硕大且线条分明。他们被要求脱光衣服，在指定工作班次前后进行高强度锻炼，以保持肌肉成果，然后洗澡穿衣，而这一切都在士兵们的注视下进行。`;
				cages = `每个笼子中都有一对哑铃和一本被丢弃的《Free Cities》健美杂志，里面包含训练计划、健身文章和肌肉女色情内容。每天，每个被俘者都会被带出笼子，根据杂志中的内容从记忆中完成一套训练，如果他们失败或拒绝，就会受到惩罚。`;
				commonArea = `公共区域西端的桌椅比之前摆放得紧凑得多，而且自有其道理; the entire wing is dominated by an Olympic swimming pool, flanked on both sides by weight benches, exercise machines, weight racks, and even unisex standing showers and lockers. This open air gym is a widely frequented attraction; with support staff, soldiers, and even some highly-favored slaves partaking of its attractions whenever they have the time. Music is playing loudly, and you see a few beach balls floating idly in the pool.`;
				barracks = `每一张床都已加固，用作临时的腹肌锻炼平台，床柱得到强化，并附有一个小架子，用于放置每个床位配发的药球。如今日常锻炼触手可及，那些懒得去或忙得没空去健身房的士兵，可以在睡前或醒来后挤出几组训练。没有借口。`;
				armoury = `军械库看起来和闻起来都像运动队的更衣室，甚至还有自己的淋浴间。中央军需官服务台旁边有一块大墙面屏幕，播放当周的战斗摄像“精彩集锦”，以及“MVP”或“最有价值排”集锦，这让来这里的士兵们产生了强烈的竞争意识，因为自己的战斗影像或战斗单位能出现在这样的公共平台上是一种荣誉。每名士兵还会把自己喜爱的性能增强剂和能量饮料放在个人储物柜里，他们常常一起坐在附近的长条抛光木凳上进行出发前的最后装备检查。`;
				commandCenter = `当没有重要行动进行时，指挥中心会通过新内置的扩音器播放极具激励性的健身配乐。中心内的指挥人员也以只穿轻便健身服而闻名，因为不执行任务时，他们大部分空闲时间都在指挥中心右侧的豪华健身房里度过。对他们来说，锻炼是一种健康的逃避，能让他们暂时摆脱指挥军队的压力与愧疚。`;
				drugLab = `药物实验室的发放点设计得很像补剂商店，背景播放着鼓舞人心的音乐，整齐的货架和过道供士兵漫步其间，挑选所需的药物、蛋白质和粉剂，以提升肌肉增长、战斗潜能，或二者兼得。`;
				personalItems = `当然，住在这里的军方雇员已经学会了保持活跃; 在下班时，甚至有时在值班时，你都能看到他们中的任何人穿着负重服，手腕和额头上戴着吸汗带，空闲时随手用阻力带练几下，手臂上绑着耳机和便携式音乐播放器，带着巨大耐用的保温水瓶，里面装满了液体，以便在锻炼得口渴时饮用，或者带着其他一些硬核健身装备。`;
				droneBay = `你的无人机技师们为他们的无人机能承载多少重量、能持续多久以及速度有多快而自豪。你的无人机经过精心升级，以提升续航和纯粹的功率输出；当然，这些改装增加的重量也意味着它们完全可以充当极好的药球。`;
				garage = `The hulls of many of the ground vehicles in the garage are mildly enlarged, and it is easy to see why. All around the garage there are impressively large [and sometimes even downright massive] engines, auxiliary systems, and fuel tanks suspended from overhead racks and awaiting either customization, retooling, or installation into their intended vehicles. The gruff and tough mechanics here are obviously hard at work to advance a new generation of 'muscle' tanks, trucks, and transports.`;
				vehicle = `每一辆载具都经过定制；没有一辆还装着出厂时的原装部件，而是换上了车库制造的改进版同类部件，这些部件旨在让每辆载具更大、更强、更快。就像许多修理这些载具和部件的肌肉虬结的机械师一样，这些载具也需要更多燃料才能充分发挥强化后的性能。车库后室里生产出先进的新型超级柴油，以最大限度地提高可靠性和续航里程，而这种强劲的“养料”让你的机械化部队更有冲劲。在战场上，你的地面载具和驾驶它们的男女一样“精壮”而“坚韧”。`;
				hangar = `机库内的人员非常勤勉地锻炼，每个人的工作班次都以一场富有挑战性的锻炼开始（除非生态建筑遭到直接攻击）。你的员工和飞行员清楚，他们的战斗角色在体力上不如机械化同袍和步兵同袍那么艰苦，但他们完全打算和野战同袍一样充分锻炼。整个机库周边，在维护良好的飞行器旁边，你能看到“闲置”人员用头顶垂下的链条做引体向上，在地上做俯卧撑和仰卧起坐，用小导弹发射筒或沉重备件做二头肌或三头肌弯举，等等。你的飞行员也肌肉结实，他们出色的身体素质是高速飞行任务中的强大资本，这些任务有时需要他们承受苛刻的G力。因此，你的王牌飞行员是你见过体格最好的一些运动员。`;
				aircraft = `机库人员本身就已壮硕得令人印象深刻，但他们似乎也把对发展的执着用在了照管的载具上。每一架机体都被精心放大，以便为每架飞行器装进更强大的引擎和额外燃料储备。强大、“肌肉感”十足的飞行器是备受追求的目标，每一架都经常接受检查和改装，以实现哪怕微小的改进。毕竟，持续改进不正是理想主义的关键吗？`;
				luxuries = `一座宏伟的露天健身房占据了毒品实验室附近的空间，这样便能方便地从实验室接收类固醇注射器和蛋白补剂的运送，供任何对此感兴趣的健身狂使用。在这片宽敞区域内，有各式各样的杠铃配重、器械配重、健身器械、巨大的废弃轮胎、战绳、沙袋与速度球、训练假人，甚至还有几个武术对练笼，为痴迷健身的人群提供了基地内其他地方无法复制的强力锻炼场所，也免去了他们只能将就使用哑铃和自重训练，或浪费空闲时间前往上方生态建筑里的健身房。`;
				perimeter = `Crossfit 一直是你 Firebase 子文化中广受欢迎的兴趣之一，现在，你的人员有了一个值得探索这一兴趣的合适环境。这个场地布置了大量用于有氧、体操和运动挑战的设备和设施，以便在短时间内举办各种比赛。这里甚至设有供有限观众观看的看台、解说员的播音室和洗手间。`;
				roleplaying = `你的士兵对自己和自己的身体抱有相当理想化的看法；火力基地是一个几乎不容妥协的地方。纪律和战友情是自愿选择的价值观，因为每周的竞速、举重比赛和展示活动需要所有人员不断进行训练和治疗。想要参赛、获得名次或提升自己竞技排名的同辈压力无处不在，一队接一队，火力基地里休班的部队总能看到在参加集体训练或集体治疗。显然，这里除了部分新兵之外，每个人——无论男女还是奴隶——都体格出众。有些人壮硕，有些人精瘦，有些人只是匀称。然而，每个人都对自己迄今为止的成长深感自豪。`;
				colonel = `身体理想主义：上校以前就很健壮，但现在她简直肌肉分明。她的肌肉比之前更大、线条更清晰，她的营帐里还有一个小架子，摆满了用于身体维护的沉重杠铃。不过，得益于她的曲线，她的身体仍保有女性魅力。`;
				break;
			case 'Hedonistic_Decadence':
				dec = `享乐主义颓废：社会对过度放纵和即时满足的接受。无论是食物、饮料、性、毒品，还是任何人的欲望。`;
				gift = `依靠她个人的两栖补给陆舰，上校可以在几乎不亲自费力的情况下支援友军防线内的持续行动，且不受基地其他部分动向的影响。这辆庞大、高载重、四履带车辆能够在陆地与海洋之间无缝切换，同时可搭载数十个重型弹药箱、数条加油软管与燃油泵，以及供整整一个步兵连享用一周的口粮和休闲茶点。这辆车航程远、使用便捷，使它成为上校在较为懒散时仍能保持高效的理想载具。`;
				foods = `各式各样令人眼花缭乱的美味食物和烘焙点心随叫随到，厨师和奴隶厨师昼夜轮班忙碌，源源不断地供应。每名士兵每餐都会领到一个托盘，可按自己喜好盛取和堆叠食物，每餐还会免费发放一小包娱乐性毒品。`;
				media = `古往今来关于欲望、放纵、享乐，或这些事物对人类经验之重要性的引语、故事和文章，都以大量小册子的形式成摞地摆放在整个基地各处。与此同时，以曲线丰满、肉感甚至肥胖女性为主角的色情内容，可以轻松地在分发到基地各处的覆膜平板设备上获取。`;
				slaves = `这里的许多奴隶都相当勤劳; they need to supply a constant amount of food, drink, drugs, games, media, clean holes, and other entertainments to the impatient soldiers around, who are in constant need of fast gratification. The slaves deal with all the stress and anxiety by indulging in some extra drinks and drugs themselves, and they have some extra soft padding on their bodies and assets to prove it.`;
				cages = `每个被关进笼子的囚犯在关押时都会得到性玩具，以及大量零食棒、色情杂志和电子烟。囚犯们可以随时缓解自己的焦虑，并且受到鼓励这样做。`;
				commonArea = `公共区域的东端，桌椅比之前摆放得紧凑得多，这是有充分理由的；整片侧翼被一个奥运泳池大小的热水浴池占据，两侧排列着沙滩椅、食品摊贩、局域网游戏派对休息区，甚至还有无性别更衣室。这处露天度假区是广受欢迎的去处；后勤人员、士兵，甚至一些极受宠的奴隶，一有时间就会来享受这里的设施。空气中弥漫着浓重的药物烟雾和食物气味。你看到几只空酒瓶在热气腾腾的水面上悠闲地漂浮着。`;
				barracks = `每张床位的床头都附有一个微型冰箱。无论何时，任何休息中的士兵伸手就能拿到冷饮、冷藏剩饭或一针冰镇注射剂。士兵头顶上方还有一个装在可调节支架上的小型触摸屏显示器，因此部队也永远不会缺少娱乐选择。`;
				armoury = `军械库四周摆满了带软垫的沙发、躺椅和日式床垫，每一张上面都躺着一名已听取简报的士兵，在鸦片的作用下昏睡，以消解上次部署的疲惫。大多数人甚至懒得换下军服，许多人还把自己的武器和防弹衣随意丢在身旁的地板上。更有甚者，有几个人裤子褪到了脚踝，一名醉醺醺的奴隶娼妓正懒洋洋地骑在他们身上。浓烟弥漫在空气中，中央军需官摊位旁边有一个整洁的快餐吧台，那里总是快速供应小杯软饮、小碟油炸食品和迷你调料，供那些抽得出时间的人取用。`;
				commandCenter = `指挥中心的每个战位上都有毒品拼盘、零食碗和潘趣酒碗。在战斗演习期间，这里的工作人员尤其饥渴，一边灌下大量物质，一边发送关乎生死的讯息。取得成功、确保胜利的压力很大，为了应对压力，工作人员不断摄入。`;
				drugLab = `毒品实验室的配给点是个诡异的地方，士兵们前往毒品选择自助区时，要穿过一层非常浓厚的白雾。雾气如此浓密浓郁，许多士兵报告说在里面待上几分钟就会感到兴奋或微醺。`;
				personalItems = `自然，住在这里的军方雇员已经学会了让生活更轻松; 在非执勤时，甚至有时在执勤时，你都能看到他们中有人穿着轻薄 & 透气的衣服，手腕上绑着零食袋，随时空闲小憩用的记忆海绵枕头外套，手臂上绑着装满药物的自动注射针活塞，配有内置平板电脑的舒适触觉操控机械化轮椅， & speakers & 冷藏箱，或其他与休闲相关的随身用品。`;
				droneBay = `你的无人机技师们很自豪，因为他们所维护的无人机所需的保养极少，每当维护时间终于到来时，他们花在调试上的时间也很少，而且维护本身十分简单。你的无人机没有经常升级，因为它们纯粹的输出功率已经足够高，足以在很长一段时间内满足作战需求。`;
				garage = `车库里到处都有各式各样的款待，让这里辛勤工作的员工放松下来。赤裸的性奴隶在刚接受完任务简报的乘员腿上上下弹动，女服务员奴隶则端着开胃小吃盘匆匆奔向召唤她们的机械师，在机械师进行调整时亲手一口口喂给他们。车库里也到处是毒品，有的被吸入一半，有的被注射一半，还有的被吸了一半。工人们在修理车辆的间隙满足自己的毒瘾，各种药物点缀着整个车库。因此，经常能看到嗑药者在他们刚刚调试过的车辆底下或旁边昏睡过去。`;
				vehicle = `车库的员工在非常舒适的环境中辛勤工作，据他们说，他们需要诸多舒适设施，但你们那些参与战斗的乘员也同样值得享受一些舒适。每辆车的内部都配有极为柔软的按摩椅座椅、强劲的空调系统，当然还有令人愉悦的紧凑型药丸分配器，帮助确保每一次部署都不会枯燥乏味。`;
				hangar = `机库内的人员十分放纵，每个人的轮班都以一大杯啤酒开始（除非生态城遭到直接攻击）。你的参谋和飞行员清楚，他们的战斗角色不像机械化部队和步兵同袍那样耗费体力，并打算充分利用这一点，多办些派对。机库各处，就在维护良好的飞行器旁，你能看到闲散人员在随手可及的台面上吸食毒品，在空地上一起跳舞，在大托盘上享用多汁的沙漠美食和昂贵饮品，等等。你的飞行员也非常放松，药物造成的状态是他们执行高风险飞行任务时的有用资产；这些任务有时需要他们做出非常勇敢的机动动作，以更有效地与敌军交战。因此，你的王牌飞行员是你见过的最能耐受毒品的吸毒者之一。`;
				aircraft = `机库的人员本身就已受到令人惊叹的娇惯，但他们似乎也把这份致力于取悦他人的热忱倾注到了所照管的载具上。每一副机身都被精心加宽，以便在每架飞行器里塞进更多奢华与舒适。内部供暖和制冷系统得到强化，每个客舱都配有自己的壁挂式高清电视，每个客舱还排列着柔软加垫的可躺座椅，以及其他种种设施。为了让部署的部队和飞行员一登机就能放松身心，他们不惜一切努力。毕竟，持续不断的享乐不正是享乐主义的关键所在吗？`;
				luxuries = `一栋朴素狭长的建筑坐落在药物实验室附近，便于从实验室接收麻醉剂、滤液和解毒物质的便捷运送，以供任何有需要的访客使用。在这片宽敞区域内，有一长排手术椅，来者只需坐下，众多侍从便会让他们进入深度休息，随后由上方的手术自动化套件实施操作，接受先进的抽脂、致癌物过滤和治疗性注射程序，迅速且多少无痛地延长寿命，并修复他们在火力基地内狂放不羁的生活方式对身体造成的损伤。对于愿意付费的人，这里为沉迷享乐的人群提供了火力基地内别处无法复制的强效长寿方案，也免去了他们只能靠断断续续的节食与锻炼凑合，或浪费空闲时间前往上方生态建筑群中拥挤诊所的麻烦。你们的战士及其支援人员都很感激能有机会毫无负罪感、无需承担后果地维持他们真正颓靡的生活方式。`;
				perimeter = `豪华游轮一直是您的前进基地亚文化中广受欢迎的爱好，如今，您的人员拥有了一个探索这一爱好的理想环境。前进基地入口外建起了一座小型人工湖，湖中停泊着一艘小巧却陈设精良的高级游艇。游艇每天懒洋洋地绕着湖面环行，舱内满载着前进基地内部难以觅得的稀罕且千变万化的娱乐项目。`;
				roleplaying = `你的士兵对自己和自己的身体相当散漫；火力基地是个无忧无虑的地方。玩乐和放松是首选追求，因为每周的狂欢、进食比赛和毒品品鉴会几乎不费力气就能享受。纵情享乐、充分利用每一天的同辈压力无处可逃，每个人都曾被看到至少参加过一次这里提供的大多数乐事。显然，除了部分新兵之外，这里的每个人都性情十分快活。有些人喝醉了、嗑嗨了，或两者兼有。另一些人昏睡过去。还有些人只是在对别人大笑。然而，每个人都玩得很尽兴。`;
				colonel = `颓靡享乐：上校的肌肉和整个身体外覆盖着一层薄薄的脂肪，让她显得丰满诱人，却不至于行动迟缓或虚弱；她走路时甚至会在恰到好处的地方微微颤动。每个周末，她都会让人把一盘盘食物和药剂轮番送到她的营帐里，你完全不知道她怎么装得下那么多东西。她显然更加放纵自己的欲望了。她更频繁地去看医生，还定期参加训练排的日常跑步以保持身体健康。`;
				break;
			case 'Chattel_Religionism':
				dec = `动产宗教主义：一种新兴宗教流派，强调宗教历史中的蓄奴内容。`;
				gift = `你买下了生态建筑中央商务区外的一间空置店面，并将其重新装修，作为你的畜奴宗教主义信仰中一个独特教派的别具一格的大教堂；这个教派将上校视为神选使徒，认为她前来带领你的生态建筑走向辉煌未来。这里现在是上校的教派，从这里开始，她可以自由培养自己的信徒团体。你不知道她是否从小经常参加这样的宗教场所，但你确实注意到，她很享受有这样一个远离火基地地下的性、暴力和喧嚣、能被人奉承的清静去处。就连她有时也需要几天安静的冥想时光。`;
				foods = `前线基地每日收到的食品补给包现在附有祝圣过的“纯洁封印”，向厨师们保证食物的新鲜与神圣。食物本身变化不大，但每餐现在都会配上一小碟白面包片和一小杯红酒作为配菜，以象征某种献祭或冥想。`;
				media = `上层举行的宗教仪式录像经常在这里播放，并在圣日进行现场直播。它们呈现每场仪式的每一个环节，从开场圣歌与祈祷直到最后的通告，且始终是精确的高清影片（尤其是在仪式性狂欢期间）。`;
				slaves = `奴隶群体中经过挑选的奴隶会穿着符合其奴隶身份的服饰与装束；在奴隶进餐时，奴隶祭司向在场的奴隶大众布道，用激昂的讲道激励他们为未来的服务做好准备。这些神职人员谈论忠诚、信仰、未来的奖赏，以及你和你那些‘十字军’的正义。`;
				cages = `每天，关押在处理笼子里的俘虏都必须学习一首新赞美诗或《圣书》的新章节，逐字逐句。那些未能在当天结束前学习指定内容的倒退者，将被迫通过鞭打和咬牙切齿来忏悔他们的不信。`;
				commonArea = `每把椅子上都刻着你圣书中的一段强有力经文，公共区域的东侧边缘建有一个华丽的大隔间，作为火力基地的正统告解室。战争即地狱，在这里，士兵们常被邀请匿名与信仰中富有同情心且不加评判的祭司交谈，分享他们最困扰的记忆。只有在这里，他们才能安全地向仁慈的无形倾听者卸下内疚、焦虑和恐惧的情感负担，并获得赦免。`;
				barracks = `兵营的每一面墙上，都以精美的书法醒目地书写着权威经文。藏在角落里的伪装扬声器播放着柔和、不引人注意的赞美诗，让部队在夜晚安然入睡；床铺本身也涂着庄严的色彩，预示着使用它们的信徒的光荣命运。`;
				armoury = `在军械库入口处，一对牧师已准备就绪，迎接每一位进入者，为他们涂油并快速吟诵守护祷言。对于那些很快完成战斗准备并寻求额外附魔的人，出口附近的墙边设有水平石板，人们可以躺下，接受身着奴隶会服、双手涂满油的奴隶少女们按手祝福，同时她们唇间还吟唱着赞美诗。在一个角落里，几队全副武装的士兵围聚在一位充满激情的随军牧师身旁，他的布道正激励他们为前方正义的任务振奋起来！`;
				commandCenter = `一座巨大的枝形吊灯占据指挥中心的天花板，将金色光芒洒遍整个指挥空间。一对牧师在入口处值守，为前来接班的员工施以涂油礼和简短的仪式祝福；每个指挥班次开始时，相关员工都会聚集在一起，诵念仪式祷文，祈求以你的名义获得明智的判断、果断的决策与猛烈的征服。`;
				drugLab = `毒品实验室里的储藏室有一个独特之处：每间储藏室里都有一座维护良好的神龛。每座神龛都充当受祝圣的包装中心，由神职人员值守，他们忙于祈祷和包装，同时借助只有他们才能提供的神秘精神能量，守护并赋魔于他们整理并储存在身后的毒品。`;
				personalItems = `看到火力基地里谦卑的祈求者使用以信仰之名购买的饰物，令人欣慰。当然，你的圣书在这里是畅销品，赞美诗集、细蜡烛、木制或金属雕刻的圣符或念珠、祝福油，以及供各个等级信徒穿着的长袍、头巾和修会服等配套物品也同样畅销。当然，葬礼仪式或授予赦罪等高级服务也很受欢迎，适合那些信念足够坚定且付得起钱的人。`;
				droneBay = `你的侦察无人机的每一寸都被仔细重新涂装，使其看起来简直就像可怕的飞行骷髅。当它们盘旋在战场上空时，那些少数发现它们并徒劳地试图将其击落的敌人，会被它们的外表巧妙地提醒：死亡将至，最终的毁灭即将来临。`;
				garage = `Some would say that the Firebase's garage is ruled by superstition. Of course, the garage staff disagrees with this notion; in the garage, there is only Rite and Rote. The colorfully robed technological priests of the garage facility always take care to perform all necessary rituals before, during, and after each repair, inspection, and augmentation of each vehicle. Chants and incantations of all measures are properly recited during routine maintenance jobs so as to properly honor every vehicle's presence, and properly blessed vehicles that crewmen should place their faith in are properly marked with sacred seals, with veteran and distinguished crews having privileged access to these exalted vessels. Overall, repairs take a bit longer to perform due to the extra ritualism, but since these ministrations provide divine protection, as well as further distinction from the heathens who do not pray as such, is that really a loss?`;
				vehicle = `每辆载具单位都在驾驶座下方的特制防火储物格里备有数本圣书和赞美诗集；人们希望这些额外副本能在实地派上用场，帮助向你的载具单位所到之处的异教之地传播信仰。许多车辆的内壁上也潦草地写着手写祷文，以求招来好运；出于同样的目的，乘员有时还会带上祝圣过的蜡烛，在战斗前点燃。`;
				hangar = `你原来的机库员工已完全献身于信仰，成为一个身着长袍的神圣科技祭司教团。这个飞行事工非常认真对待自己的使命；其成员甚至将自己的有机手臂替换为模块化仿生手臂，可以随意安装和拆卸各种精密电动工具。每一次维修与改进都通过一段祈祷与仪式得以圣化；带香气的油润滑你的飞行机器，而神圣的机械器具则按照受祝圣的维护指南组装和拆卸机身部件。凭借这种程度的虔诚与细心，未来行动中你的飞机出现任何故障或失效都可被视为不折不扣的凶兆。`;
				aircraft = `因不愿冒险将信仰的诸多连祷文暴露在飞行器外部的敌方火力之下而亵渎它们，你精选的个人最喜爱的祈祷歌曲和经文摘录反而被勤勉地铭刻在飞机驾驶舱和乘客舱内部的每一寸空间，让乘员在战前和战后都能看到它们，并借此坚定决心与信念。每架飞机内部的天花板也必须每周擦净烟灰，因为在飞机运行的所有时段，机舱内都会燃烧粗大且高耸的手工蜡烛，以安抚神灵并赐予神圣庇护。`;
				luxuries = `一座宏伟的礼拜堂如今占据了公共区域后方的黄金地段。这座建筑独特的建筑风格，加上极具特色的涂装方案和一丝不苟的室内装饰，使建筑本身令所有进入者不由得心生敬意。建筑布局复杂，设有铺设和使用祈祷垫的区域、供信徒就座并接受教诲的一排排长椅，以及供神职人员和唱诗班在仪式期间就位的平台。这里也是一处极美之地；独特的画作和巨大的彩色玻璃马赛克窗饰点缀着墙壁和天花板，以言语无法企及的方式阐释信仰。在圣日，建筑内会传出赞美诗音乐和祈祷召唤，邀请所有人前来参与其中的团契、祈祷与释放。毫无疑问，这座圣殿是火力基地精神文化的核心。`;
				perimeter = `一座精心布置的人工池塘占据着火垒的外部，池中盛满不可思议地清澈、据称受过祝福的水。这里定期举行水浸精神仪式，用于接纳新兵加入火垒的人群与文化；身穿长袍的神职人员在履行职责时，常能听到宗教吟唱与歌声。`;
				roleplaying = `祈祷和禁食在 Firebase 已经成为常规活动，据你所知，这种虔诚是发自内心的。你令人兴奋的新宗教填补了战士们通过杀戮、吸毒和纵欲无法满足的空虚。对许多人来说，它提供了安慰，而对于那些不问太多问题的人，它也提供了答案。为了不面对火葬，你们阵亡者的遗体被仪式性地埋葬，以确保他们顺利进入来世。每周都会举行仪式，让社区成员一起冥想精神层面的问题，而且你的信仰教义在基础训练中与传统课程一起被持续教授。士兵和工作人员在清洁武器和工具、穿衣、走动以及进行许多其他典型任务，包括做爱时，可以听到他们哼唱圣歌或安静地念诵圣礼。相当多的军官和士官还兼任神父，而军队牧师则是任何没有自己的神父的班组都渴望拥有的宝贵成员。对于部署的部队来说，在准备战斗前为自身和战友祈祷保护是常见的事情，而你现在看到一个全副武装的步兵小队正挤在一起进行祈祷圈，你确信这个新信仰已经取得了成功。`;
				colonel = `奴役宗教主义：上校把您的圣徽戴在一条不显眼的项链上，也不再像过去那样严厉地批评信仰了。有时您甚至能看到她翻看随身带着的那本圣书，表情平静，而不是往常的嗤之以鼻。看来她正处在某种转变之中。不过您从未见过她祈祷或与您的祭司交谈。总有一天她会回心转意的。他们总是如此……`;
				break;
			case 'Roman_Revivalism':
				dec = `罗马复兴主义：一个新罗马的愿景。`;
				gift = `上校获授了一枚明确无误且举世无双的职权徽记——一把大师级工艺打造的 SPATHI 剑，以近乎不可摧毁的金属锻造，并借助一台她现在也拥有的机器打磨得极为锋利。剑上内置通信阵列、全息投影仪、充电端口和指纹扫描器；当除上校以外的人握持时，指纹扫描器会对其释放电击。它还配有一尘不染的剑鞘，以及配套的金制月桂花冠和精致亚麻托加袍，进一步使她能够以罗马传统中的绝对权威与正统性指挥 Firebase 的军团。`;
				foods = `你不惜重金为部队供应愈发稀有的野猪肉和鹿肉，这是罗马菜肴的特色。`;
				media = `士兵们还会一边享用新鲜水果，一边观看角斗士比赛、著名演说家的公开演讲，或墙屏电视上的古罗马历史。`;
				slaves = `在这里服役的所有奴隶都来自你的生态建筑之外，是在从 Firebase 发起的多次军事远征中俘获的。`;
				cages = `所有新奴隶都在特别建造的 Paedagogia 中接受再教育，忙着学习拉丁方言以及罗马人的举止和习俗。`;
				commonArea = `公共区域被设计成古罗马广场的风格，最伟大帝国的精神依然鲜活。`;
				barracks = `士兵们睡在并生活在以古典罗马风格建造的宿舍里，宿舍配有大理石柱和大理石雕像。`;
				armoury = `你部队的武器和盔甲仿照古罗马军团风格，每名士兵都配有一把现代化的罗马短剑。`;
				commandCenter = `指挥中心是罗马精神的堡垒，装饰着描绘诸神与罗马帝国历史上伟大战役的浮雕；是对纪律与军国主义的宏大颂扬。`;
				drugLab = `与此同时，当地的军医院是治疗与强化的场所，你的军团士兵可以在这里享受尖端现代医学以及更传统疗法的奇迹。`;
				personalItems = `在任务间隙，奢华的托加袍和（对许多女性而言尤其如此）精致的珠宝已成为你部队中广泛流行的时尚。`;
				droneBay = `附近的无人机舱区被称作“De Spelunca Harpyis”，里面存放着迅捷致命的“机械鹰身女妖”无人机，它们有着风格化的翅膀，随时可以部署。`;
				garage = `车库，又名 Stabula Machinis，充斥着机械师们对你的车辆进行检查、升级和维修的噪音，确保罗马工程依然是世界上最出色的。`;
				vehicle = `车库里的某些车辆经过重新涂装和改造，看起来更像古代的四马战车，带有四个马头和精细的车轮浮雕。`;
				hangar = `机库，又名 Aer Navale，充斥着机械师们对你的飞行器进行检查、升级和维修的噪音，而坚定的 nauta caeli 正在为下一次飞行做准备，以确保你的统治地位。`;
				aircraft = `机库里的每一架飞行器机身都用罗马数字而非现代数字编号。`;
				luxuries = `你还能看到零星几位显赫的市民在附近的摊贩间浏览，那些摊贩出售从先前任务和突袭中获得的战利品和掠获物。当然，这些货物并非由军团士兵亲自售卖，因为这种差事有失他们的身份。任务结束后，你的士兵们还会去 Thermae——一个受欢迎的放松和社交场所。`;
				perimeter = `在火力基地大门外，数十座十字架高高矗立; captured deserters and informants, would-be assassins and enemy scouts, exposed spies and infiltrators, reviled enemy leaders, and incompetent or uncommitted Firebase soldiers are tied to the crosses and made to hang from them. Their sentences there can last for hours, days, or until death, depending on the severity of their transgressions as determined by the officers involved in their detainment.`;
				roleplaying = `你的士兵努力始终保持坚忍、守纪、庄重的举止。他们首先认同自己是“军团士兵”，并为有你这样高效的国家作为家园并为之战斗而自豪。在私人交往中，他们尽量用备受尊崇的拉丁语处理大多数事务，并像躲避瘟疫一样避开负债、说谎和背誓之类不体面的事。他们是真正的罗马男女，将勇敢地把你的社会带入未来，正如他们把您的名号传遍四方。`;
				colonel = `罗马复兴主义：有时当上校在放松或只是在火力基地巡视时，你会看到她只戴着月桂花环、穿着托加长袍。她也喜欢穿着这样的装束睡觉。她的营帐四角立着四根白色大理石柱，顶部是装有照明设备的白色大理石屋顶。她的战斗服现在也配备了华丽的金色头盔、剑和披风。`;
				break;
			case 'Neo_Imperialism':
				dec = `新帝国主义：一种融合新社会的愿景，将旧世界的帝国结构与新世界的高科技融入你个人羽翼初丰的帝国。`;
				gift = `为了庆祝你日益壮大的帝国社会，你授予上校男爵这一显赫头衔，并赐予她专属的职权象征：一柄沉甸甸的钢制长剑垂在她身侧，剑上集成了全息投影仪和指纹扫描仪；她办公桌首还立着一面坚固的钢盾，上面绘有贵族纹章。她选择了一头黑黄相间的野猪作为自己在战场上的代表，将其绘在盾牌和盔甲上，而她饱经风霜的战盔额头处缠着一道金箍——那是帝国男爵毋庸置疑的标志。士兵们开始形成互相切磋的传统，在彼此之间举办半正规的格斗和锦标赛，以证明自己群体的优越。`;
				foods = `他们开始定期举办集体盛宴，在短暂爆发的享乐与饮酒中引入珍稀肉类和现代佳肴，随后又回归克己的职责。`;
				media = `这里的部队经常热情地观看生态建筑媒体在其先进视频屏幕上播放的内容，其中许多节目描绘部队自己战斗于生态建筑典型战场的光荣化、浪漫化版本之中。有些人甚至会切换到您偶尔举办的关于阶层分化和帝国社会重要性的讲座。`;
				slaves = `在这里服役的所有奴隶都来自你的生态建筑之外，是在从前哨基地发起的多次军事远征中俘获的。俘获奴隶已成为一种自豪的标志。`;
				cages = `所有新奴隶都在特建的神殿中接受再教育，认清自己的位置，学习侍奉与臣服的仪式，以及你那等级社会错综复杂的规矩。`;
				commonArea = `公共区域现在看起来介于集会广场和对练厅之间，士兵们粗鲁地扭打在一起，旁边有人维护着高科技武器，奴隶们则几乎匍匐在他们脚下。墙上挂着一长排个性化盾牌作为装饰。`;
				barracks = `士兵们在高科技宿舍中睡眠和生活。虽然是公共宿舍，但每张床都根据睡在其中的士兵进行个性化配置，并集成了生命体征监测，这与黑黄相间立柱所体现的古老而自豪的帝国设计格格不入。`;
				armoury = `你的部队开始采用自己的纹章和徽记，以争夺帝国骑士的地位及随之而来的社会声望。尽管他们的盔甲如今是各种颜色醒目的搭配，但所有人都保留了上校的黑黄色作为核心主题，并且他们行动和攻击如同一人。`;
				commandCenter = `指挥中心已被重新装饰成军国主义与等级制度的圣殿，高科技监视器和晶莹清晰的屏幕间杂着封建徽记以及神情严峻的骑士雕像。`;
				drugLab = `与此同时，当地医务室以一片清澈、干净、无菌的白色作为持久的致敬，挺身对抗着前哨基地其余部分的阴暗图谋。`;
				personalItems = `在任务间隙，展示财富和社会声望对士兵来说变得很重要；他们经常穿着自己买得起的最昂贵的旧世界设计服装，合成纤维编织的外套和惊艳的珠宝，是你最优秀的骑士脱下引以为傲的盔甲后不可或缺的陪衬。`;
				droneBay = `附近的无人机舱区通常被称为“鹰巢”，里面存放着速度极快的“黑鹰”无人机，配有风格化的机翼，随时可以部署。`;
				garage = `车库停满了各种高科技车辆和装甲运兵车，机械师几乎挤满了每个角落，重新布线巨大的火炮，并在你的战斗机器侧面绘制精美而风格化的帝国图案。`;
				vehicle = `车库里的许多车辆都被起了名字，风格介于讽刺与自豪之间——你一眼就瞥见一辆被称作“帝国意志”的重型坦克，以及一门机动火炮，巨大的炮管上写着“对着闪光微笑”，还绘有一条蜿蜒的蛇。`;
				hangar = `机库里充满了帝国工程师对你的飞行器进行检查、升级和维修的嘈杂声，而坚毅的天空水手们正为下一次飞行做准备，以确保你的统治地位。`;
				aircraft = `飞机机身上发现了与你的车辆相似的精致设计和符号，许多还带有花卉图案，蜿蜒盘旋至炸弹舱。`;
				luxuries = `偶尔，你的一位显赫公民会在基地里四处转悠，视察士兵、要求进行体能训练，甚至组织锦标赛。在军事化的帝国社会中，观看精锐士兵竞技是一种流行的消遣，而 Firebase 的成功战绩让你的新帝国公民欣喜不已。`;
				perimeter = `在前哨基地大门外，竖立着一些长矛，上面插着你最近敌人的头颅，正在腐烂。这个符号简单却有效的警示，被前哨基地本身雄伟的结构所衬托——那些苍蝇云集的头颅所犯的罪行没有任何解释，但每个路过的人无论如何都足够明白其中的含义。`;
				roleplaying = `火力基地的士兵们无一例外地证明了自己是当之无愧的帝国骑士。只需一个眼神，他们便立刻立正，排成井然有序的纵队和横列，与那属于低阶贵族的鲜亮涂装和个性化纹饰形成反差；他们毫不质疑地服从命令，却仍以个体身份思考，既能主宰决斗，也能不假思索地执行命令。他们人人都是骑士，而你是他们的皇帝。他们将捍卫你的生态建筑，直至最后一息。`;
				colonel = `新帝国主义：上校有时仅穿着一件合成织物夹克和长裤检阅部队，她的营帐装饰着引以为傲的功绩标记，她那象征男爵身份的金色徽记也因战斗的痕迹而磨损。一条飘逸的长黄色披风补全了她的全套盔甲，上校指挥手下时没有丝毫犹豫，带着一名其部队愿为她赴汤蹈火的军官所应有的自信。在她统治下赢得的战斗标记装点着她的身体和营帐，后者如今挂满了数十幅手工编织的小挂毯，展示着对土匪和游击队的辉煌胜利，而从她的眼神来看，她期待着更多更多的胜利。`;
				break;
			case 'Aztec_Revivalism':
				dec = `阿兹特克复兴主义：一个新阿兹特克帝国的愿景。`;
				gift = `为了向火力基地高涨的阿兹特克复兴主义致敬，你已赐予上校一座属于她自己的小小的阿兹特克帝国; you've purchased and rejuvenated a distant outcropping of ideal land, seeding it with the proper flora and fauna of the rainforest and constructing within them a modest step pyramid, a sacrificial altar, a miniature palace retreat for her lodging, and a few dozen huts populated by low-class Aztec Revivalists who pay their taxes to her during her visits here. Regardless of her feelings about Aztec Revivalism, The Colonel is flattered and amused to have her own little province to rule as she pleases.`;
				foods = `你不惜重金为部队供应日益稀有的、具有阿兹特克烹饪特色的水果和蔬菜。`;
				media = `士兵们还可以在玩帕托利棋或用壁挂电视观看乌拉马利兹特利球赛时，享用像著名玉米这样的禾本科植物。`;
				slaves = `在这下面，奴隶们渴望取悦主人；每个奴隶都持续努力工作，希望有朝一日能赢得自由。`;
				cages = `所有新奴隶都在特斯卡特利波卡的神庙中接受再教育，勤奋学习阿兹特克人的礼仪、文化和语言。`;
				commonArea = `公共区域被设计成阿兹特克城市的仪式中心，在那里能感受到嗜血诸神的注视。`;
				barracks = `士兵们睡在按照前欧洲时期中美洲风格建造的宿舍里，宿舍装饰着黄金、雕刻石料和精美的手工家具。`;
				armoury = `你部队的武器和盔甲仿照古代阿兹特克军队中奥托米人的样式，每名士兵都获赠一柄现代化的huitzauhqui战棒。`;
				commandCenter = `奥托米人的指挥中心装饰着纯金打造的神明雕像，以及描绘埃克斯坎·特拉托洛扬历史上伟大战役的壁画，用以赞颂凶悍与勇敢。`;
				drugLab = `与此同时，当地的帕特卡特尔与伊什特利尔顿神庙是治疗与强化的场所，你的 yaoquizqueh 可以在那里获得尖端现代医学的奇迹以及更传统的疗法。`;
				personalItems = `由黄金和玉石制成的珠宝，以及用你们生态建筑里养殖的凤尾绿咬鹃和伞鸟羽毛制成的精致头饰，已成为你的部队在任务间隙广泛流行的时尚。`;
				droneBay = `在附近的索洛特尔神庙中，工程师祭司们为下一次狩猎准备机械索洛伊茨昆特利。`;
				garage = `除了日常职责外，工程师们还会向众神献祭，希望取悦他们并确保载具不会发生故障。`;
				vehicle = `车库里的某些车辆被涂上了许多鲜艳的颜色，并经过改装，使其看起来更具动物性和原始气息。`;
				hangar = `除了日常工作外，工程师们还会向诸神献祭，希望能取悦他们；他们需要确保飞行器不会发生故障，并确保战场上的风向有利。`;
				aircraft = `每次任务前，都会从最近一次祭品身上取一把血，按仪式洒在每架待部署飞行器的机身上，从而确保它们的飞行任务准备就绪。`;
				luxuries = `你还会看到摊贩出售奇异的古代中美洲服饰、稀有的战纹颜料，色彩鲜艳的羽毛十分醒目，经过时还能看到穿着全套阿兹特克服装的人体模型。附近，维齐洛波奇特利神庙中的祭祀祭坛几乎总是沾满鲜血。`;
				perimeter = `在火基大门外，一座小型石质阶梯金字塔已被精心竖立起来; captured deserters and informants, would-be assassins and enemy scouts, exposed spies and infiltrators, reviled enemy leaders, and incompetent or uncommitted Firebase soldiers are brought here for ritual sacrifice. Their execution rituals there can last for a few seconds, minutes, or hours, depending on the severity of their transgressions as determined by the officer-priests involved in their detainment.`;
				roleplaying = `你的士兵努力时刻保持凶猛、勇敢和雄心勃勃。他们首先认同自己是你的生态建筑中的现代阿兹特克“战士”，并为拥有像你这样受祝福的帝国作为家园和战斗对象而相当自豪。在个人交往中，他们尽量使用恰当的古阿兹特克方言处理大多数事务，并且毫不犹豫地定期缴纳血税作为贡品，以帮助确保生态建筑的繁荣。这些是真正的阿兹特克男女，他们将在杀伐与焚毁中扫清众多敌人，凶猛地将你的社会带入未来。`;
				colonel = `阿兹特克复兴主义：有时上校在放松或在基地里巡视时，你会看到她只穿着皮革缠腰布、戴着羽毛帽。她也喜欢穿着这身睡觉。她的营帐现在摆满了室内植物。她身上有一些阿兹特克风格的纹身。她的战斗服现在带有金色饰边和迷彩缠腰布。`;
				break;
			case 'Egyptian_Revivalism':
				dec = `埃及复兴主义：法老埃及的愿景。`;
				gift = `为了尊崇火基盛行的埃及复兴主义，你赐予了上校一个属于她自己的小小埃及帝国; you've purchased and rejuvenated a distant outcropping of pristine land, seeding it with the proper flora and fauna of the Nile valley and constructing within it a modest proper pyramid, a majestic sphinx, a miniature palace retreat for her lodging, and a few dozen huts populated by low-class Egyptian Revivalists who pay their taxes to her during her visits here. Regardless of her feeling about Egyptian Revivalism, The Colonel is flattered and amused to have her own little province to rule as she pleases.`;
				foods = `你不惜一切代价为部队供应越来越稀有的植物和尼罗河之地的动物肉。`;
				media = `士兵们也喜欢新鲜的大麦啤酒，同时通过壁挂屏幕电视观看纪念诸神的节庆或古埃及的故事和戏剧。`;
				slaves = `这里形形色色的奴隶中有许多是公用的，其中大多数属于军队本身，而非某位士兵个人。`;
				cages = `所有新奴隶都在附近的托特神庙接受再教育，逐步学习古埃及的风俗和方言。`;
				commonArea = `公共区域被设计成古埃及城区的风格，设有神庙和公共场所，古埃及的精神在此重生。`;
				barracks = `士兵们睡在并生活在按古埃及风格建造的宿舍里，宿舍装饰着象形文字和居住者曾参与过的战役图画。`;
				armoury = `你的部队的武器和盔甲仿照新王国军队的风格，每名士兵都获赠一把现代化的镰状剑。`;
				commandCenter = `指挥中心宏伟壮观，装饰着象形文字、克梅特历史上的众神与伟大战役的描绘，以及赞美法老忠诚、颂扬法老荣耀的象形文字壁刻。`;
				drugLab = `与此同时，当地的伊姆霍特普神庙是治疗与强化的场所，你的 nakhtu-aa 可以在那里获得前沿现代医学的奇迹以及更传统的疗法。`;
				personalItems = `精致的珠宝、华丽的长袍、假发，甚至燃烧的香锥，已成为休假人员在任务间隙佩戴的流行时尚。`;
				droneBay = `在附近的阿姆赫神庙中，工程师祭司们正在为他的机械猎犬准备下一次狩猎。`;
				garage = `车库，又名普塔神庙，充满了雷乌雷奥佩斯人检查、升级和修理你的车辆时发出的噪音，从而延续着他们古代前辈的传承。`;
				vehicle = `车库里的某些车辆经过重新涂装和改造，看起来更像古埃及的战车，并装饰有金色浮雕。`;
				hangar = `机库，也被称为舒神庙，充满了reureiopes对你的飞行器进行检查、升级和修理的噪音。如今连天空也由他们的法老统治。`;
				aircraft = `每架飞行器的座舱内部都放着陈旧的卷轴，上面描绘着这架飞行器迄今参加过的每一场战斗，以及它在这些战斗中所扮演的角色。`;
				luxuries = `你还看到古埃及风格的珠宝和服饰、异域香水以及熏香，都在公共区域周围的专营店里出售。附近有一座供奉蒙图的祭坛，士兵们经常前去参拜。`;
				perimeter = `在火基大门外，一座颇为体面的石灰岩斜面金字塔已被精心建造，并配有幽深的地下墓室，以供已故的显贵人物使用; 在执勤中殉职的军官、自然去世的退役军官、曾为前哨基地立下汗马功劳的已故侦察兵与线人、来自主城区的受敬仰平民领袖，以及英勇而富有传奇色彩的前哨基地士兵，若在世时曾请求获得此项荣誉，都会被带到这里举行仪式安葬。`;
				roleplaying = `你的士兵努力时刻以开明、宽容和开放的心态为人处世。他们首先认同自己是你的“新王国”的捍卫者，并为拥有像你这样日益崛起的民族国家作为家园和战斗对象而自豪。在个人交往中，他们尽量使用偏好的埃及方言处理大多数事务，并像躲避瘟疫一样避开不洁、无知和停滞之类不体面的事情。这些是真正的埃及男女，他们将在书记官记录你征服这片土地的历史时，大胆地将你的社会带向未来。`;
				colonel = `埃及复兴风尚：有时上校在基地里放松或巡视时，你会看到她只穿着凉鞋、亚麻短裙和亚麻运动文胸。她也喜欢穿着这样的装束睡觉。她的后背和双臂上还纹有许多象形文字，概括记述了她的人生故事。她的营帐四角立着四根刻满象形文字的石灰岩柱子，撑起一片装有照明设备的石灰岩屋顶。她的战斗服如今也饰有描绘过往胜利的象形文字。`;
				break;
			case 'Edo_Revivalism':
				dec = `江户复兴主义：江户日本的愿景。`;
				gift = `凭借你的财富与影响力，你成功将世界上最舒适、最精致、最耐用且最昂贵的织物汇集于一件华服之上; The Colonel's Kimono. It is an article of unmatched beauty, modernity, and comfort: Its soft, sweat-wicking cloth interior make it an airy albeit form-fitting dress, while its waterproof exterior ripstop digital cloth-screen fabric allows it to adopt any appearance or combination of appearances The Colonel desires. Between the two, a thin soft padding of lab-grown silk-Kevlar hybrid weave allows the kimono to resist direct hits from knives, shrapnel, and even intermediate small arms fire, and between the weave layers lies internal heating and cooling wiring that serve to ensure she is always at a good temperature. Combine this super-dress with the collapsible titanium razor-sharp oriental fan and chopsticks that the Kimono came with, and The Colonel is now one of the best dressed and best protected women in the entire arcology.`;
				foods = `你不惜重金为你的部队供应越来越稀有的海鲜菜肴，这是日本料理的特色。`;
				media = `士兵们还可以一边喝清酒，一边通过壁挂电视观看江户时代的歌舞伎表演和戏剧。`;
				slaves = `慰藉奴隶构成了这里奴隶人口的很大一部分，这对自由城市军事基地来说是自然状况。`;
				cages = `所有新奴隶都在特别建造的寺子屋接受再教育，迅速学习江户时代日本复杂的礼仪与语言。`;
				commonArea = `公共区域被设计成武士街区的风格，武士道准则在那里再次焕发生机并兴盛起来。`;
				barracks = `士兵们睡在并生活在传统日式书院造风格的宿舍里，装饰着木料，房间由障子门隔开。`;
				armoury = `你部队的武器和盔甲仿照江户幕府军队的风格，每名士兵都配有一把现代化的武士刀。`;
				commandCenter = `指挥中心的内部宛如武士天守阁，装饰着武器、盔甲架，以及描绘日本历史上伟大战役的艺术品，还有赞颂恪守武士道的装裱书法。`;
				drugLab = `与此同时，当地医院是治疗与强化的场所，你的武士可以在这里享受尖端现代医学以及汉方医学的奇迹。`;
				personalItems = `奢华的和服、昂贵的武器和浓妆，已成为你的女兵们在任务间隙的流行风尚。`;
				droneBay = `附近的无人机舱区被称为“Karasu No Su”，里面有升级了喷火器的Q版迦楼罗，随时可以部署。`;
				garage = `车库，又名修理屋，充满了义士们检查、升级和修理你的车辆时发出的噪音，他们只求做到尽善尽美。`;
				vehicle = `车库里的某些车辆经过了改装，通过涂绘或装饰恶魔头颅来显得吓人。`;
				hangar = `机库，又名埃亚多库亚多，充满了义士们检查、升级和修理你的飞行器时发出的噪音，而坚定的飞行士们正为下一次飞行做准备，以彰显他们天皇的荣耀。`;
				aircraft = `机库里的每一架机身都用汉字和片假名数字编号，而非现代数字。`;
				luxuries = `你还能看到附近有专卖店出售高品质的日本传统武器和服饰。这些商店分列在豪华的 Edo 餐厅两侧，休班的士兵可以来这里享用新鲜清酒，搭配寿司、饭团和其他日本传统美食。在附近的道场里，你的一些士兵进行训练，提升武艺，作为个人发展的一部分。`;
				perimeter = `在前哨基地大门外，可以看到一座精心建造、符合江户美学的多层日式茶屋; 外国商人和外交官、有志新兵和求职者、勇敢的记者和研究人员、享有盛誉的生态建筑公民和游客、雄心勃勃的商人和PMC人才猎头，甚至还有想与老友叙旧的退役火基士兵，都被邀请来这里品茶、喝清酒、欣赏诱人的奴隶艺伎表演，并与派驻此处、见多识广、富有魅力且口才出众的公关人员交谈，这些人员负责接待宾客，并解答外界关于火基及其居民的疑问与关切。`;
				roleplaying = `你的士兵时刻都以精英、勤勉而自豪的姿态示人，并为此付出努力。他们首先认同自己是“皇帝”的士兵，并为拥有像你的生态城这样如旭日般崛起的家园而自豪，愿为之战斗。在私人交往中，他们尽量使用受尊崇的日语方言处理大多数事务，并像避开瘟疫一样避开无礼、不当和不名誉之类不体面的事情。他们是真正的江户儿女，将为你而战、穿越各地，热情地把你的社会带向未来。`;
				colonel = `江户复兴主义：有时当上校在放松或在基地巡视时，你会看到她只穿着一件浴衣和凉鞋。她也喜欢穿着这样的装束睡觉。她还把自己生平故事的简要记述纹在背部和手臂上，有些部分用汉字，有些部分用片假名。她亭阁的地板现在铺着高品质榻榻米。她的战斗服现在也配有鬼面具、武士刀，以及一些轻量化的武士风格护甲。`;
				break;
			case 'Arabian_Revivalism':
				dec = `阿拉伯复兴主义：古老苏丹国的愿景。`;
				gift = `凭借你的财富与影响力，你成功将世界上最舒适、精致、耐用且昂贵的面料汇集到一件华美长袍中：上校的阿巴亚长袍。这是一件优雅、端庄与舒适无与伦比的衣物。其柔软吸汗的内层布料使其成为一件透气却贴身的长裙，而外层防撕裂、吸光的碳黑色面料则让上校能随心所欲地隐入阴影和暗室，尤其在她决定使用随衣附带的拆卸式尼卡布面纱时。在深色外层之下，一层由实验室培育的丝-凯夫拉混纺编织而成的轻薄柔软衬垫，使长袍能够抵御刀具、弹片甚至中间威力轻武器的直接命中；编织层之间还布有内置加热与冷却线路，确保她始终处于适宜温度。有这样一件长裙，上校如今是整个生态城中最会穿衣、最有格调的女性之一。`;
				foods = `你不惜重金为部队供应愈发稀有的羊肉和鸡肉，这是阿拉伯菜肴的特色。`;
				media = `士兵们还可以享用高品质咖啡和阿拉克酒，同时抽着水烟，观看中东舞蹈，或通过壁挂屏幕电视观看有关旧哈里发国以及新兴新哈里发国的哲学与历史节目。`;
				slaves = `这里的大多数奴隶都是你最富有的士兵私人后宫中的妃嫔。`;
				cages = `所有新奴隶都在特建的达尔·阿尔·希克玛接受再教育，学习关于伊斯兰教法、古兰经和阿拉伯语所需知道的一切。`;
				commonArea = `公共区域按照伊斯兰教法建造，在性别、族裔和文化观念之间设立并强制执行分隔。因此，公共区域如今成了一个非常割裂的地方。`;
				barracks = `士兵们睡在并生活在按传统阿拉伯风格建造的宿舍里，宿舍装饰有吉里瓷砖、地毯以及象牙或木雕。`;
				armoury = `你部队的武器和盔甲仿照古哈里发国军队的风格，每名士兵都配有一把现代化的赛义夫弯刀。`;
				commandCenter = `指挥中心是阿拉伯精神的堡垒，装饰着描绘伊斯兰黄金时代历史上伟大战役的浮雕，以及赞颂勇气和对安拉信仰的《古兰经》经文装裱摘录。`;
				drugLab = `与此同时，当地的Dar al-Shifa作为治疗与强化之所，为你的junud提供尖端现代医学的奇迹以及更传统的疗法。`;
				personalItems = `奢华服饰、珠宝以及镶金嵌宝的精巧装置，成为你的部队在任务间隙穿着的时尚标准。`;
				droneBay = `附近被称为“Eash Alrukh”的无人机舱区，存放着坚固而强大的“saghir alrukh”无人机，它们带有风格化的机翼，随时可以部署。`;
				garage = `车库，也被称为“基拉杰”，充斥着穆罕迪斯们为你的车辆进行检修、升级和修理的嘈杂声，继续以阿拉伯人的智慧令世界赞叹。`;
				vehicle = `车库中的某些车辆经过单独喷漆和改装，灵感很大程度上来自昔日的骆驼骑兵；这些“骑兵”车辆顶部安装了两座炮塔。`;
				hangar = `机库，也被称为“哈齐拉特·阿尔-塔伊拉特”，充斥着穆罕迪斯们为你的飞行器进行检修、升级和修理的嘈杂声，而坚定的阿尔塔亚林则准备从空中打击新哈里发国的敌人。`;
				aircraft = `机库中每架飞行器的机身都用粗重的黑色颜料涂写着用阿拉伯语方言书写的阿拉伯战歌。`;
				luxuries = `你还能看到这里出售各种各样的商品：从阿拉伯咖啡和阿利安斯，到为富有士兵/主人以及他们后宫中众多奴隶准备的衣物和小饰品。与此同时，一座设施正在制造新的阿萨西云，以提高士兵在战斗中的药物使用能力。`;
				perimeter = `在火基大门外，一座非常巨大且豪华的帐篷被永久搭建起来; recently captured singers and dancers, barely-legal virgin teens, sexually attractive enemy soldiers, exposed spies and infiltrators, minor performers and pornstars in the region, and indebted or extremely adventurous arcology citizens are brought here for intensive and advanced training and aesthetic adjustments. Such is the expertise and equipment of the slavers inside, that on the last day of every month, a lineup of very expensive, but very desirable and exceptionally obedient slaves is made available for a sizable crowd of known wealthy from your arcology to bid on and add to their harems.`;
				roleplaying = `你的士兵们时刻都竭尽全力，以虔诚、优越而自豪的姿态行事，与其作为主人或女主人的身份相称。他们首先将自己视为新哈里发国的“自由战士”，并为冒着生命危险去对抗他人的自由而自豪。在私人交往中，他们尽量用尊贵的阿拉伯方言处理大部分事务，并尽可能避免压力与忧虑，满足于消磨时光、享受种种娱乐，包括他们自己的后宫所能提供的——只要他们有这样的后宫。他们是真正的阿拉伯男女，会乐于在你征服新民族、并将越来越多的新女奴分给他们时，把你的社会带向未来。`;
				colonel = `阿拉伯复兴主义：有时上校在火力基地里放松或巡视时，你会看到她只穿着一件宽松的长袍和凉鞋。她也喜欢穿着这样的衣服睡觉。她还把自己一生的简述用阿拉伯文纹在了背部和手臂上。她的帐篷里还铺着一块大型节庆祈祷毯，但既然她只在那上面做日常锻炼，你怀疑她只是喜欢它的样子。她的战斗制服现在配有一条迷彩阿拉伯头巾来挡住灰尘，以及一件两侧敞开、宽大飘荡的长袍，用来遮掩其余破旧的战斗装备。`;
				break;
			case 'Chinese_Revivalism':
				dec = `中华复兴主义：一个关于古代中国的愿景。`;
				gift = `为纪念火基盛行的中华复兴主义，你赐予上校一座属于她自己的小小中华帝国; you've purchased and rejuvenated a distant outcropping of bountiful land, seeding it with the exotic flora and fauna China is known for, and constructing within it a miniature forbidden city, complete with fields of potted flowers, a majestic courtyard, and a palace retreat for her lodging. It is populated by low-class Chinese Revivalists who ac as her personal staff of servants and guards during her visits here. Regardless of her feelings about Chinese Revivalism, The Colonel is flattered and amused to have her own little palace to play Empress in.`;
				foods = `你毫不吝惜地供应部队越来越稀有的中华美食。虽然米食是标配，士兵们也能享用多种来自中华帝国的异域菜肴和饮品。`;
				media = `一些人员兴致勃勃地下围棋，或通过壁挂电视观看中国戏曲。`;
				slaves = `这里大部分繁重的杂活都由阉人来做，而真正的女奴则负责招待下班的男主人们。`;
				cages = `所有新奴隶都在特别建造的徐学堂接受再教育，每位学生都被耐心教授中华帝国的古老智慧与语言。`;
				commonArea = `公共区域被设计成中国帝制时代紫禁城内殿的样子，重现中央之国的荣光。`;
				barracks = `士兵们起居在中国传统风格的宿舍中，宿舍饰有木雕和精巧家具。`;
				armoury = `你部队的武器和盔甲仿照中华帝国军队的风格，每名士兵都被配发了一把现代化的剑。`;
				commandCenter = `指挥中心十分奢华，装饰着昂贵的风格化家具，以及描绘中华历史上名将与战役的艺术品。其中还有装裱起来的《孙子兵法》摘录，以及赞颂智谋与狡诈的中文书法。`;
				drugLab = `与此同时，当地的医馆是疗愈与强化的场所，最尖端的现代医学奇迹与中医都能为你的士兵提供。`;
				personalItems = `在任务间隙，奢华的长袍、玉雕和精致的珠宝成了你部队中的流行风尚。`;
				droneBay = `附近的无人机库区被称为“佳路达之巢”，里面有升级了火焰喷射器的“小佳路达”无人机，随时可以部署。`;
				garage = `车库，又称“车厍”，充满了技师们对你的车辆进行检查、升级和维修的喧闹声，从而确保中国工艺依然令世界惊叹。`;
				vehicle = `车库里的某些车辆涂有你的帝国纹章，车头还装饰着令人生畏的龙头。`;
				hangar = `机库，又称“机厍”，充满了技师们对你的飞行器进行检查、升级和维修的喧闹声，而坚定的飞行员们正准备将你的势力延伸至天庭本身。`;
				aircraft = `当任务允许时，部署在你生态建筑空域之外的军用飞机会饰有发出明亮光芒的霓虹黄色菊花标志贴花，预示着皇帝特种部队即将降临并展开统治。`;
				luxuries = `你还注意到，附近的几家商贩都是正规体面的店铺，提供各种商品和服务：从教授中国古代艺术的课程，到精美的服装和珠宝，这些商店大力迎合这种文化。在附近的军官工坊里，一位老兵指挥官正为到场缺乏经验的新任士官详细讲解《孙子兵法》。`;
				perimeter = `在火基地大门外，一道宏伟的围墙被精心建造起来，使火基地的外部庭园更像紫禁城；一片宽阔的明黄色菊花花园、一条加固的石质车道及配套石径、打磨精细的木制长椅和围栏，以及色彩鲜艳的墙垣与大门，迎接着任何胆敢进出火基地领地的人……当然，除了你之外。`;
				roleplaying = `你的士兵努力以契合这种集体环境的方式行事；他们始终合作、勤勉且守纪律。他们首先将自己视为“皇帝”的战士，并为拥有像你的拱顶都市这样强大的帝国作为家园和战斗对象而自豪。在私人交往中，他们尽量用尊贵的官话来处理大多数事务，并像躲避瘟疫一样避开不忠、愚蠢和耻辱等不体面之事。他们是真正的帝国儿女，将不懈地推动你的社会走向未来，同时奋力将你的名号铭刻于天地之间。`;
				colonel = `中国复古主义：有时当上校在放松或在据点里巡视时，你会看到她穿着一件侧面高开衩的长旗袍，以便于行动。众所周知，她喜欢不穿内裤，而开衩有时会分开，向任何注视她的人撩拨地露出下面的风光。她身边常有数名聪慧的宦官随侍，他们通常小步快跑跟在她身后，记录她所说所做的一切，以备日后查阅。她的亭阁陈设奢华，休息时姬妾们对她服侍得无微不至。她的战斗军装如今配有漆甲和一顶擦得锃亮的金色头盔，象征着她作为领袖的地位。`;
				break;
			case 'Antebellum_Revivalism':
				dec = `战前复兴主义：重现美国南方战前时代的愿景。`;
				gift = `为了纪念火基地盛行的战前复古风潮，你赐予上校一座属于她自己的小型战前庄园；你购买了一片远处的肥沃土地，并在那里建造了一座希腊复兴式风格的豪华种植园宅邸。奴隶们在宅邸周围起伏的田野上种植烟草、各种主食作物，以及用于酿造威士忌的黑麦和玉米。以惊人成本从南方移植而来的大橡树，为通往宅邸的长长砾石路投下树荫。宅邸后方，一座精致的花园和树篱迷宫绵延展开一段距离。`;
				foods = `你不惜花费，为部队提供合理配给的日益稀有的肯塔基波本威士忌，以及大量南方风味的慰藉食物。`;
				media = `士兵们喜欢优质烈酒、咖啡和烟斗。有些人用现代树脂或塑料铸造、手工上色的微缩士兵模型玩战争游戏，也有人用更老式的锡或白镴模型。还有一些人仍然热衷于经典的美国式体育精神。`;
				slaves = `奴隶被分成不同群体；一组从事艰苦的体力劳动，另一组主要从事更多以享乐为目的的活动。偶尔，如果某个奴隶表现得特别乖顺，他们可能会从前一组转到后一组。`;
				cages = `所有新奴隶都在专门建造的奴隶学校中接受再教育。教官们和善而坚定地向每个奴隶灌输南方的价值观：诚实、正直，以及对主人无条件的爱。`;
				commonArea = `公共区域被设计成高档绅士俱乐部的风格，弥漫着烟雾气息，配有深色木材和红色天鹅绒。`;
				barracks = `士兵们睡在干净、精心建造的宿舍里。里面的床铺保持整洁统一。`;
				armoury = `你部队的武器和盔甲模仿邦联军队的风格，每名士兵都获赠一把华丽的军刀。在这里经常能看到士兵携带复刻版或现代化的内战时期枪械。`;
				commandCenter = `指挥中心十分奢华。你的军官们抽着雪茄，空气中烟雾缭绕。他们围在一幅巨大的当地地区纸质地图旁，举起半满琥珀色液体的水晶玻璃杯相互敬酒。地图上密密麻麻插着数十枚图钉，中央还有一座生态建筑的小模型。`;
				drugLab = `与此同时，当地的药房是治疗与强化的场所，身穿老式服装的男女在这里提供尖端现代医学的奇迹。`;
				personalItems = `古董军事纪念品、手工雕刻的烟斗、丝绸吸烟外套以及其他精美物件，已成为你部队在任务间隙流行的配饰。`;
				droneBay = `附近那个简称为“炮台”的无人机舱，存放着重装甲的“铁甲”级无人机，它们就在这座生态建筑里组装而成。`;
				garage = `车库里充满了机械师对你的车队进行日常维护、修理和升级时产生的火花和噪音。`;
				vehicle = `这里的车辆首先涂有鸢尾花饰、旧日的星条旗或其他某种南方王权徽饰，其次才是指挥官个人的涂装或徽记。大多数车辆都已改装上现代的高强度倾斜陶瓷装甲，漆成金属灰色，意在唤起铁甲战舰那种敦实的轮廓。`;
				hangar = `机库中充满了机械师为你的车队进行日常维护、修理和升级时的火花与噪音。`;
				aircraft = `飞机机身上装饰着各种个性化的风格化人物海报，最常见的是衣着极少或完全露骨的女人图像。作为玩笑，飞行员偶尔会在制导导弹上写上“接住！”之类的字样。`;
				luxuries = `你还注意到这里出售各种各样的商品：从正宗的波旁威士忌和枪械，到手工缝制、手工定制的西装。横幅和传单上宣传着交谊舞、击剑、决斗，甚至优雅餐桌礼仪的课程。`;
				perimeter = `在基地大门外，一座雄伟的石制建筑矗立在任何潜在入侵者与基地之间。城墙呈五角星形，每个角上都有一座棱堡。沿墙各处部署着精确制导火炮，以及步兵和机枪的射击阵地。五角星形设计确保基地能够从任何角度以重叠火力向入侵者开火。随着大多数文明战斗力量的崩溃，基地的防御工事对攻击者构成了严峻挑战。`;
				roleplaying = `你的士兵们努力以符合南方绅士风度的方式行事——即带着尊严与自豪。他们首先认同自己是南方的骑士士兵，并为出身于拥有如此骑士精神和英雄传统的土地而自豪。在私人交往中，他们尽量用英语处理大多数事务，但也不避讳使用法语等庄重的大陆语言。他们是真正的南方男女，既力求以尚武无畏的品格著称，也以勇敢、荣誉、温和与才智闻名。他们自豪地为奴隶制度而战，并认为自己拥有上帝赋予的权利去奴役低等民族。`;
				colonel = `战前复兴主义：有时当上校在 Firebase 放松或只是巡视时，你会看到她穿着军官制服，长外套解开，露出下面一件宽松的低领白色衬衫，衬衫塞进她灰色的裤子中。她的乳头穿透了透明的布料。她身边经常围绕着一群奴隶，负责传递命令或帮她做家务；每当她弯腰时，他们都会努力不去看她的衬衫下摆。为了适应现代战争的现实，她的作战服也做了重大改进：她膝长的军官外套和裤子由一种灵活、高强度的凯夫拉纤维制成，并配有能够阻止标准步枪子弹的附加插板。`;
				break;
			case 'Multiculturalism':
				dec = `多元文化主义：致力于允许你的生态建筑中的公民享有文化自由。`;
				gift = `为应对末日准备者眼下在世界各地防范的全球崩溃，你在生态建筑中设置了一个秘密地点，其规格与现代豪华“末日”掩体相当。为确保上校在末日危机中生存并保持舒适，你可谓全力以赴：你在生态建筑地基深处开凿出地下空间，为她建造私人防辐射避难所，内设安全通信中心、监督者卧室、数间私人卧室和浴室、人工含水层、农业温室、健身房与游泳池、塞满多年份干粮和医疗用品的防火储藏室、储备弹药的军械室，以及一条通向地面的密封地下通道。她第一次进入监督者卧室时，看到了你为她和她未来的共同居住者购买的各种应急生存书籍。她还看到了那套按她精确尺寸定制的非凡模块化防化服，以备那个特殊日子到来时，她将准备走出避难所，面对世界残存的一切。`;
				foods = `部队可以从许多旧世界国家以及许多“新世界”自由城市的食物中任选。几乎来自世界各地的美食和饮品都有供应，许多士兵甚至熟悉他们最爱菜肴的历史和变种。`;
				media = `给士兵们看的色情作品种类繁多；他们会看到涵盖多种类型的性爱影片。这些影片来自世界各地专门制作各自类型的生态建筑和社会，观看如此精心制作的内容极大地拓宽了士兵们的性视野，也引发了许多讨论。`;
				slaves = `奴隶群体中挑选出的一些奴隶会戴着项圈、穿着得体的商务装；在奴隶进餐时，这些奴隶讲师会用旧世界乃至其他生态建筑近期事件的可怕而真实的新闻来震慑在场的广大奴隶。所有在场者都听出了不言而喻的暗示：他们待在原地才是最好的；“自由”并不安全。`;
				cages = `每天开始时，奴隶处理笼中的囚犯都会被要求以整齐的队列立正站好并进行点名。每组成员被锁链铐在一起组成连锁队，随后这些被锁链连在一起的队伍会被武装看守驱赶到前哨基地外不远处，执行各种艰苦的杂役，比如挖沟渠和战壕，或者铺设铁丝网或维护道路。`;
				commonArea = `火力基地的厨房组织和公共区域座位布局进行了重大 overhaul，都是为了火力基地非常像旧世界购物中心的美食广场。餐饮准备人员被大幅拆分，去给如今环绕公共区域的几十个食品小屋“餐厅”配员；每家“餐厅”只专门处理一种不同的食物，过去非常统一且多能的员工现在变得非常分散和专业化。每隔几张桌子左右就有一处别致的景观，比如喷泉、战争英雄或传奇奴隶的雕像、豪华汽车展示，或其他某种消遣。这样的养眼摆设放置出来供所有人观赏，每处附近都配有小型长椅，供人坐下、聊天和欣赏。`;
				barracks = `兵营以前对性别隔离持漫不经心的态度 (就像自由城邦的一些私人军队惯常做的那样), but no more. As per Old World regulations, The Barracks now has very clearly defined 'Male', 'Female', and 'Other' Dormitories, Restrooms, and Locker Rooms. There are also stern warnings posted on the nearby bulletin concerning trespassing these boundaries outside of emergency situations.`;
				armoury = `奢华已经占据军械库，它被装饰成上流社会的枪械俱乐部模样，这类俱乐部在日益危险的旧世界中越来越流行。上好的红木桌椅摆放在主要弹药库一侧，一队队老兵围坐在每张桌旁，一边披挂战具或组装武器，一边谈论当天的任务。你的生态城及其盟友的旗帜自豪地悬挂在每面墙的高处，士兵们的军服上自豪地佩戴着臂章，上面印着他们祖国或原籍生态城的旗帜，位置就在你的生态城旗帜正下方。在一间专门建造的侧室里，有一座先进的AI管理靶场，士兵们可以在那里试用来自旧世界最先进国家和自由城市的最新高科技弹药，种类新奇多样。`;
				commandCenter = `指挥中心的作战岗位已被重新安排得非常传统。不再采用之前松散、灵活和模块化的布局，指挥中心的布局现在大致呈矩形，桌子、服务台和设备按照单位管辖范围和功能整齐地排列成行和列。所有奴隶的活动都被严格限制在指挥中心的一侧，以尽量减少干扰。`;
				drugLab = `毒品实验室有秘密地下隧道向外延伸，通往隐秘交接点，基地内合成的独特药剂在那里卖给来自众多国家和生态建筑的匿名毒贩。在众多储藏室里，武装守卫监督着裸体奴隶包装大量公斤级毒品，这些毒品既供基地人员使用，也供外部客户使用。毒品工作人员从众多秘密国际交易中赚来的现金粗陋地堆满整个毒品实验室设施，一捆接一捆地用塑料箔包裹着；你还能看到几名衣着考究、武装精良的“推销员”经过时查看自己的收入。这些随性点缀，加上无处不在的剩余毒品堆、吸毒成瘾的妓女和可见的蒙面暴徒，使这里颇有旧世界贩毒集团别墅的气息。`;
				personalItems = `基地多元人口享用着通过多元文化自由购得的各色小物件，这景象很美。当然，这里出售许多国际畅销媒体作品，但也出售远途目的地的旅游书籍和旅游地图、异域雕塑和珠宝、异域熏香和香水，以及来自各个到访文化的外国服饰和配饰。当然，私人课程等高端服务也都在这里，涵盖秘传烹饪、舞蹈、绘画或任何你能想象的消遣，面向那些足够好奇、想要探索并且付得起钱的人。`;
				droneBay = `你的侦察无人机每一寸都被精心重新喷涂，使其外观直接酷似地球的球体模型。当它们盘旋在战场上空时，少数发现它们并徒劳地试图将其击落的敌人，会从它们的外形中巧妙地得到提醒：大地长存，没有他们世界也照样运转如常。`;
				garage = `Some would say that the Firebase's garage has become a mere showroom. Of course, the garage staff disagrees with this notion; the garage has become a place of demonstration and opportunity. The entire garage has been carefully rearranged; 维修、保养和升级工位经过紧凑重组，恰好嵌合在设施的后部区域; the forefront of the floorspace has been repurposed to showcase the Firebase's newest and most exciting ground warfare vehicle platforms and upgrades to merchants, commanders, representatives, and dignitaries from a variety of allied and neutral territories and arcologies, as a basis for prospective future cooperation and trade deals, and of course, a form of threat deterrence against those secretly plotting hostilities. Exotic foods and wines are kept on store and made available during exhibition events so as to properly honor each VIP's prescience, and sometimes properly distinguished garage staff and vehicle crews are made to dress up and be introduced to these powerful figures as exalted VIP's in their own right. Overall, repairs take a bit longer to perform due to the troublesome reduction in operating space the workers have, but since these trade shows provide unique support and permissions from abroad, as well as further distinction from the multitude of less cooperative arcologies who do not form international ties as such, is that really a loss?`;
				vehicle = `每个车辆单位都配有几本空白或半空的剪贴簿、大量中性笔，以及若干台现代宝丽来 & 高清相机，并备有额外胶片和硬盘，全部装在一个位于驾驶座下方的专用防火箱内; 希望这些材料能在实地派上用场，帮助车组人员捕捉并更好地记录你的车辆单位在异国土地上探索、学习和作战时的经历、所见与发现。`;
				hangar = `你原来的机库工作人员已经完全认同多元文化主义议程，并已成为自由城市国际航空工程界中人脉广泛的一群人。这个飞行俱乐部非常重视自己的职业；其成员甚至投资了模块化仿生外骨骼，可以随意安装和拆卸各种精密电动工具。每一项维修和改进都要经过数名合格人员的交叉核对与验证，之后接受维护的飞行器才获准进行净飞行。来自国外的香薰蜡烛减轻了润滑飞行器的重油气味，而时髦的环球音乐则盖过了重型机械工具运转的声音。有了这种程度的监督和专业精神，你的飞行器在今后行动中若出现任何故障或失效，都只能说是纯属巧合。`;
				aircraft = `你的飞机为抵达下一个任务必须从各种非敌对行动者上方飞过，而他们并不知道：你从多元文化收藏中挑选的个人最喜爱的语录、书籍与文章摘录及艺术作品，已被勤勉地刻写在飞机驾驶舱和乘客舱内部的每一寸地方，乘员在战前战后都能看到它们，并借此坚定决心与信念。每架飞机内部的天花板也必须每周擦净烟灰，因为飞机运行时所有时段都会在机舱内点燃粗高进口蜡烛，以纪念每一位从该机执行任务时牺牲的飞行员和乘客。`;
				luxuries = `一座宏伟的超级市场如今占据了公共区域后方的黄金地段。该建筑熟悉的构造，加上极为醒目的涂装方案与全球化的室内装饰，使这座建筑本身与每一位进入者建立起某种默契。建筑布局复杂，设有购买国际美食的区域、供顾客选购珍稀与专业工具及小饰品的成排货架，以及供顾客浏览各式自由城市与旧世界服饰、豪华汽车、异域宠物和诸多其他消遣的平台。这里也是淘到好货的地方：在较少有人涉足的角落里，摆放着令人垂涎的小众出版物与艺术品，而巨大的高分辨率墙面屏幕装饰在墙壁和天花板上，展示着最新产品与特价促销。每天，欢快的音乐和音频广告从建筑内部传出，邀请所有人前来共享其中的乐趣。毫无疑问，这里是火力基地物质主义文化的核心所在。`;
				perimeter = `前哨基地外部建有一座精心铺设的世界级游泳池，配备一体式加热器、数条水滑梯，甚至还有内置瀑布。泳池及其周边平台定期举办泳池派对和游泳比赛，所有有空闲的士兵和工作人员都可参加。经常能听到身穿泳装的派对参与者在这里闲逛社交时的笑声。`;
				roleplaying = `漫长而充满善意的辩论和竞赛已成为前沿基地的常规活动，这也在预料之中。你那令人兴奋、包容、宽容且富有艺术气息的多元文化，填补了你麾下战士内心中的空虚，而杀戮、毒品和嫖娼都无法做到这一点。对许多人来说，它提供了新的人生观；对那些钻研得足够深的人，它则提供了大量新颖的世俗智慧。你阵亡者的遗体不会占用墓地空间，而是被迅速火化，为生者腾出更多地方。每周都会举行仪式，向生命本身致敬。关于如何与来自外国和生态建筑的平民、士兵及奴隶中的非敌对者恰当交往的获准守则，与常规课程一起贯穿基础训练始终；迄今为止，这套做法在避免可能引发与其他文化成员不必要冲突的失礼行为方面效果良好。士兵和工作人员在清洁武器工具、穿衣、走动以及执行许多其他日常任务（包括性交）时，可以听到他们哼唱国际流行歌曲，或低声念诵军队节拍口令。不少军官和士官还兼任语言教师，而训练有素的译员则是任何尚未配备译员的排都梦寐以求的补充。部署中的部队在整装出发奔赴战场前互相交换礼物很常见；此刻，当你看到一支全副武装的步兵班围在一棵装饰华丽的树旁时，你确信全球化努力已经成功。`;
				colonel = `多元文化：有时当上校在前沿基地巡视时，你会看到她穿着剪裁考究的职业套装，配有外套和裙子，很像如今许多富有而有权势的女性。有时她放松或睡觉时，只穿简单舒适的胸罩和内裤，就像如今世界上大多数女性一样。她的营帐里有来自世界各地、而不只是本地区的各式各样商品。她的战斗服现在配有一顶简单的布贝雷帽，以及一面可折叠的防弹盾，盾面漆成${V.SF.Lower}国旗的样子。`;
				break;
		}

		return {
			gift: gift, dec: dec, foods: foods,
			media: media, slaves: slaves, cages: cages,
			commonArea: commonArea, barracks: barracks, armoury: armoury,
			commandCenter: commandCenter, drugLab: drugLab, personalItems: personalItems,
			droneBay: droneBay, garage: garage, vehicle: vehicle,
			hangar: hangar, aircraft: aircraft, luxuries: luxuries,
			perimeter: perimeter, roleplaying: roleplaying, colonel: colonel
		};
	}

	function menu() {
		const node = new DocumentFragment();
		App.UI.DOM.appendNewElement("p", node, `由于位于下层，占据普通公民无法进入的多余仓库空间，特种部队与${V.arcologies[0].name}的其他部分相当隔绝。因此，士兵们可以与各种未来社会进行角色扮演以排解无聊，而不会影响生态建筑的更广泛社会。`);
		if (V.SF.FS.Tension === -1) {
			App.UI.DOM.appendNewElement("span", node, `你向上校提起文化发展的话题，并借此表达希望她能愿意帮助你让部队更好地熟悉你的文化习俗。她的回应不太积极：`);
			switch (V.SF.Colonel.Core) {
				case "kind":
					App.UI.DOM.appendNewElement("span", node, `“说实话，我不太喜欢这个主意。你的文化发展计划太……极端了。我们需要专注的只有安全、劫掠和招募。这就是我的合同——我们的合同——白纸黑字写明的。很抱歉，但革新我们的文化并不在我们的协议范围内。”`);
					break;
				case "cruel":
					App.UI.DOM.appendNewElement("span", node, `"什么他妈的？我们之前不是已经谈过这事了吗？不要再说什么‘未来社会’的废话！那是我们达成的协议，老板。别烦我。"`);
					break;
				case "brazen":
					App.UI.DOM.appendNewElement("span", node, `“长官，我清楚地记得曾请求您不要带任何社会实验到这里来。这是军事设施。这些是士兵，长官。全都是职业承包商。我不想让他们被任何角色扮演式的疯狂分心。我们有任务要完成。”`);
					break;
				case "shell shocked":
					App.UI.DOM.appendNewElement("span", node, `"哦不，又来这套。你知道，几年前我还有另一个老板。就像你一样……一个想要我们这些雇佣兵都穿上奇怪的衣服，表现得像电影里那样的人。但我们照做了，结果那个弧形建筑还是烧毁了……从那时起我就知道未来社会是扯淡……"`);
					break;
				case "jaded":
					App.UI.DOM.appendNewElement("span", node, `"认真的？为什么？你们那套社会上的东西真蠢。我之所以叫你别把那种东西带到这儿来，是有原因的。我们这儿管理得很严。这不一定总是最有趣的，但它行得通。我们为什么要为了玩扮装而把自己累垮？那太蠢了。别来烦我们。"`);
					break;
			}
			App.UI.DOM.appendNewElement("span", node, App.UI.DOM.link(" Fine",
				() => {
					V.SF.FS.Tension = 0;
					App.UI.reload();
				}
			));
		} else if (V.SF.FS.Tension < 100) {
			node.append(`你从“上校”身旁走过，朝公共区域走去，准备与一小群极有影响力的军官会面；他们正围坐在最喜欢的桌旁放松。这些男女在${V.SF.Lower}各自所属的部门中以干练、受欢迎和权威著称，难以替代，而且总想多赚些钱；他们是将你的未来社会影响力逐步渗透进基地的完美薄弱环节。军官们挪出桌旁的位置让你坐下一起交谈时，你注意到上校从远处盯着你，看上去对你很不满。由于你是她的雇主，她无法阻止你与她的士兵交谈或随意走动，但她看得出你没安好心。`);
			const conflictingFSs = validityTester();
			for (const currentFS of App.Mods.SF.fsIntegration.list().all) {
				if (!conflictingFSs.includes(V.SF.FS[currentFS]) && V.SF.FS[currentFS].lv < 100) {
					$(node).wiki(createLink(currentFS));
				}
				if (V.SF.FS[currentFS].gift === 0) {
					$(node).wiki(createLink(currentFS, 0));
				}
			}
		}
		return node;
	}

	function flavourText(textDisplay) {
		const node = new DocumentFragment();
		let words;
		let choice;

		if (textDisplay === 5) {
			words = `FS Foods`;
			choice = 'foods';
		}
		if (textDisplay === 10) {
			words = `FS Media`;
			choice = 'media';
		}
		if (textDisplay === 15) {
			words = `FS Slaves`;
			choice = 'slaves';
		}
		if (textDisplay === 20) {
			words = `Slave Processing Cages decorations`;
			choice = 'cages';
		}
		if (textDisplay === 25) {
			words = `Common Area decorations`;
			choice = 'commonArea';
		}
		if (textDisplay === 30) {
			words = `Barracks decorations`;
			choice = 'barracks';
		}
		if (textDisplay === 35) {
			words = `Armory decorations`;
			choice = 'armoury';
		}
		if (textDisplay === 40) {
			words = `Command Center decorations`;
			choice = 'commandCenter';
		}
		if (textDisplay === 45) {
			words = `Drug Lab decorations`;
			choice = 'drugLab';
		}
		if (textDisplay === 50) {
			words = `Personal Items`;
			choice = 'personalItems';
		}
		if (textDisplay === 55) {
			words = `Drone Bay decorations`;
			choice = 'droneBay';
		}
		if (textDisplay === 60) {
			words = `Garage decorations`;
			choice = 'garage';
		}
		if (textDisplay === 65) {
			words = `Vehicle modifications`;
			choice = 'vehicle';
		}
		if (textDisplay === 70) {
			words = `Hangar modifications`;
			choice = 'hangar';
		}
		if (textDisplay === 75) {
			words = `Aircraft modifications`;
			choice = 'aircraft';
		}
		if (textDisplay === 80) {
			words = `Luxuries facilities`;
			choice = 'luxuries';
		}
		if (textDisplay === 85) {
			words = `Perimeter decorations`;
			choice = 'perimeter';
		}
		if (textDisplay === 90) {
			words = `Mandate FS-Roleplaying`;
			choice = 'roleplaying';
		}
		if (textDisplay === 100) {
			words = `Colonel's compliance`;
			choice = 'colonel';
		}
		if (textDisplay === 200) {
			words = `Colonel's gift(s)`;
		}
		const divs = [];
		for (const currentFS of App.Mods.SF.fsIntegration.list().all) {
			if (textDisplay === 200 && V.SF.FS[currentFS].gift > 0) {
				divs.push(selectedFSText(currentFS).gift);
			}
			if (V.SF.FS[currentFS].lv >= textDisplay) {
				divs.push(selectedFSText(currentFS)[choice]);
			}
		}
		if (divs.length > 0) { // Hide section title if there are no contents.
			if (words) {
				App.UI.DOM.appendNewElement("h3", node, words);
			}
			for (const div of divs) {
				App.UI.DOM.appendNewElement("div", node, div);
			}
		}
		return node;
	}

	/**
		* @returns {[text: DocumentFragment, type: string]}
		*/
	function crisis() {
		const t = new DocumentFragment();
		const firstExecution = V.SF.Active !== -2;
		if (["Firebase", "Economics"].includes(passage())) {
			V.arcologies[0].prosperity -= (firstExecution ? 10 : 5);
		}
		if (firstExecution) {
			cashX(forceNeg(V.cash * 0.25), "specialForces");
		}
		V.rep = Math.clamp(V.rep, 0, 17500);

		if (passage() === "Economics" && !firstExecution) {
			App.UI.DOM.appendNewElement("div", t, `本周，由于上校及其部队可能卷土重来的威胁迫在眉睫，你的生态建筑损失了一些繁荣度和大量声望。`, ["red"]);
		}

		let type;
		switch (V.SF.Colonel.Core) {
			case "kind":
				type = 'MIGRATION';
				if (firstExecution) {
					addTrinket("上校的手帕");
					App.UI.DOM.appendNewElement("div", t, `你的上校已经对你干涉太多感到厌烦了。在她看来，你辜负了她。她曾要求你一件事作为她全力支持的回报，而你甚至都无法做到这一点。`);
					App.UI.DOM.appendNewElement("div", t, `午夜时分，一支庞大的机械化车队——你很久以来见过的最大规模——从你的生态建筑中涌出。运兵车、飞行器、重型卡车以及其他大小不一的战争机器以紧密队形从火力基地倾泻而出。上校拒接你的电话，你也知道亲自出去或试图用武力阻止他们是不明智的。车队不可避免地会经过的许多匪帮和雇佣兵团大概也会有同样的感受。你不知道他们要去哪里，也不知道他们最终会怎样，但凭借他们的财富和武器，你并不担心。`);
					App.UI.DOM.appendNewElement("div", t, `你检查了废弃火力基地本身：大部分较重的设施已被拆除并运走，但留下了价值约${cashFormat(55000)}的杂项物资和73名苦工，大概是因为车队没有空间容纳他们。在上校的旧营帐上，你看到一张竖立着的白色礼品卡。`);
					App.UI.DOM.appendNewElement("div", t, `当你爬上木箱取下它并阅读时，你看到上校手写的关于事情结局的感想; 她对你在当时收留她的感激，对你行为的失望，对你过失的详细记述，她对事情不得不以这种方式结束的遗憾，最后，她对你的未来事业的祝愿。`);
					App.UI.DOM.appendNewElement("div", t, `你厌恶地把礼品卡揣进口袋，留下你的员工和仆役们收集这里的贵重物品，然后愤然返回你的顶层公寓。前哨基地恢复为仓储设施。`);
				} else if (passage() === "Manage Penthouse") {
					App.UI.DOM.appendNewElement("div", t, "现在造访火力基地只会把你带到一个空荡荡、阴森恐怖的储藏室。");
				}
				break;
			case "cruel":
				if (jsRandom(1, 100) > 50) {
					type = 'Revolt';
					if (firstExecution) {
						addTrinket("上校的身份铭牌");
						App.UI.DOM.appendNewElement("div", t, `终于对你不断侵入她的领地和队伍感到厌烦，上校煽动她的手下发动了一场彻底的狂暴叛乱。承诺强奸、掠夺和统治整个自由城市中一些最富有的租户（以及他们世界级的奴隶）就足以让这些自私的人几乎坚不可摧地决心完成他们的任务：将你作为他们女主人最渴望的奖品交出来。`);
						App.UI.DOM.appendNewElement("div", t, `现在是午夜。他们首先切断的是灯光，因为他们仍拥有你为他们购买的优秀夜视设备。突然的停电几乎立刻让一些市民陷入恐慌；这非常像自由之女的袭击，那仍萦绕在许多人的记忆中。这种事本不该再次发生。你曾向他们承诺，会建立一支保护他们的军队……`);
						App.UI.DOM.appendNewElement("div", t, `Her army vanguard strikes fast and hard throughout the main Plaza, cutting through your security personnel, defensive platoons, and drones with an ease that stinks of months of careful planning and study. Your defensive platoons, veterans of many Battles, are outmaneuvered at every turn; 他们隐藏的弹药藏点被发现已经空了，他们的通信网络被莫名其妙地扰乱，关键咽喉要道在你的手下甚至还没来得及赶到之前就被发现布有诡雷; their well-rehearsed arcology defense routines have gone to ash. Assuming you ever get a chance to speak to The Colonel again, you would ask if her betrayal was actually inevitable rather than something you triggered.`);
						App.UI.DOM.appendNewElement("div", t, `你极为失望地看着，正是你花钱买来的那些装甲运兵车和步兵战车，如今冲进抵抗的店面，让重装步兵在极近距离突袭里面的武装平民。主战坦克在街道上碾过受伤的平民，同时机动着把你公民仓促搭建的据点炸成碎片，将数十名平民忠诚者埋在成堆的瓦砾下，另有数百人因为缺乏足够掩护而在街头被枪杀。广场失守了；敌军先锋已经进入楼上的住宅区。受此诱惑，她先锋部队的整排整排士兵决定沦为匪徒，无视上校的命令，脱离主力四散而去，踹开许多公寓房门，肆意拿走里面任何中意的财物或居民。`);
						App.UI.DOM.appendNewElement("div", t, `外面，她的许多飞行器蜂拥而至，盘旋在当地空域，巡逻生态建筑外围，对上层进行侦察扫描，或在你的地对空导弹炮塔射程之外监视你那封闭的顶层公寓，同时击落任何其他试图逃跑的垂直起降飞行器。今天你无法从空中逃走。任何人都不能。从陆路也逃不掉：成群的无人机正用泰瑟枪电击数百名逃跑的非战斗人员，留待日后奴役，而她的其余军队开始涌入血腥广场。这是你的生态建筑最黑暗的时刻。`);
						App.UI.DOM.appendNewElement("div", t, `然而你的佣兵们已严阵以待。在居住区和驻军区的安全监控画面中，你看到麾下精锐的雇佣剑客全副武装冲出住处。他们人数不多，但这里是他们的家，而你是他们的庇护者与指挥官。他们坚守不退，有些地方像古老传说中的英雄般战斗，另一些地方则像野兽般厮杀。被困在驻军区附近楼下的佣兵们涌入市场区，利用拖曳式四联装高射炮从各个商铺压制住上校的大部分增援，并最终切断了上校正在楼上进行的进攻所需的许多力量。满载重装步兵的敌方运兵车冲进购物中心，试图将他们赶走，结果车内人员还没来得及下车就被活活烤熟，即便及时下车也会被打成碎片。让这些佣兵得以存活的是四处游动的、身穿外骨骼的反坦克二人组；他们在通往这些商铺的路上炸碎整支装甲排，一旦导弹耗尽，便用动力近距战斗武器贴近劈开敌方装甲战斗车辆。回到楼上的居住区，在仍在疏散的街道和中庭里，你那些处于主动伪装下的狙击手占据了各个阳台和天桥的有利位置，用令人惊叹的反器材步枪一枪接一枪地打出高爆爆头，有时甚至能穿透墙壁和建筑击中敌人，在推进中的叛军里散布恐慌。在通往主居住庭院的大型室内公园中，佣兵火力小组迫使敌方侧翼部队逃离他们经过的每一条小径，不断骚扰，阻止任何敌方侦察或渗透得逞。`);
						App.UI.DOM.appendNewElement("div", t, `主住宅庭院设有住宅区庞大的电梯综合体，这将使上校的部队能够快速进入长廊，并最终抵达你面前。`);
						App.UI.DOM.appendNewElement("div", t, `在它前方，你的佣兵队长站在手下刚刚筑起的众多数米厚沙袋墙之一上，率领狂暴的防御封锁线将先锋的攻势血腥地遏止。${V.SF.Lower}的尸体、残肢和碎片在酷热中堆成矮墙，置身于数百发飞射的机炮弹和数十枚尖啸导弹之下。然而，在先锋士气崩溃之前，上校亲自出现在她自己的阵线后方，身穿定制的动力装甲，还拖着一架液压投石机——上面装着一个粗焊而成的大金属箱。她从你的佣兵视线之外发射那个箱子，让它翻滚着朝他们飞去，并预料到他们会试图将其击落。他们确实这么做了，不希望这个缓慢却诡异的抛射物直接砸中自己；直到那个金属“箱子”在半空中引爆，向他们所在位置释放出浓密的集束炸弹云时，他们才明白自己的愚蠢。这些弹药本身瘫痪了一些外骨骼，但单靠它们并没有杀死太多人。然而，子弹药确实成功引爆了为你的佣兵喷吐火舌的枪炮供弹的各个弹药储存点。连锁爆炸、随之而起的大火、被摧毁的掩体以及大面积伤亡和混乱，共同为上校创造了绝佳机会：她率领部下猛攻先前坚不可摧的路障，追随者冲进佣兵阵线，炸掉那些晕头转向的佣兵身上的重型装甲板，然后将他们刺死；在某些情况下，他们还会把发现已被卸甲击败的女佣兵拖走，供即时使用。`);
						App.UI.DOM.appendNewElement("div", t, `当仅剩的几名完好雇佣兵拼命用残余弹药抵挡推进的部落时，上校与你那晕头转向的雇佣兵队长展开单挑。当他们的弹药耗尽、该死的战斗服失灵时，两人都弹射出来，随后便拔刀相向。几分钟后，她在躲过对方又一次致命攻击后，将刀刺入他头骨侧面。随着雇佣兵指挥与控制的中枢消失，上校止住自己的血，把一名士兵从近乎完好的战斗服里拽出来，自己占用了那套战斗服，并直接组织对正在别处消耗她部队的小股雇佣兵进行隔离和歼灭。她通过夷平他们的驻军建筑，彻底击溃了你的雇佣兵。${V.SF.Lower}如今拥有绝对的空中和地面优势。很快，她军队中幸存的后备部队从市场区下方的屠杀场被调上楼，电梯综合体的许多电梯和货运升降机都被登上，而你用来远程关闭电梯的管理员覆盖代码不知怎么被她的战斗工兵手动绕过了。不会太久了。`);
						App.UI.DOM.appendNewElement("div", t, `Dawn has broken over the Free City. Only five hours into the slaughter (其中你的雇佣兵无疑至少为你争取到了三个小时), it becomes very clear to you that the only way to save your arcology is to destroy it. Everything and Everyone will burn before you let this crazy bitch and her rabid dogs get their dirty hands on you or your slaves. On your order, your most loyal subordinates, the ones who were with you since the early days to patrol your arcology before you even had drones to protect it, fight their way to through the carnage of your panicking civilians on The Promenade to get to the exact hidden elevators that your Personal Assistant specifies for them. Their destination is the arcology's reactor complex, of course. Following the PA's instructions precisely, they arm their many high-yield explosive charges on your now-exposed and de-stabilized reactor, and in one final service to you, detonate them, creating a colossal explosion. The rapidly ascending heretics quite literally have the rug pulled from under them, as the blast takes out nearly all of the arcology's lesser foundational support beams, thus collapsing many thousands of metric tons of concrete, steel, plastic, and plaster out from underneath the upward bound Colonel and her men... And everyone else, unfortunately. With no foundation any longer, all of your arcology's interior Sectors are utterly gutted from the bottom-up by gravity itself, and everything beneath your ration-stocked, backup-powered Penthouse crumbles to the earth. The massive cloud of dust created by the widespread fires and interior collapse ends up covering the entire Free City for hours. Her aircraft, now bereft of their logistical support and command structure, immediately fly off to neighboring arcologies to offer their services to the various employers there, seeing as the coup has failed and they have nowhere else to go. The skies are free for You to travel as you please, but You aren't going anywhere.`);
						App.UI.DOM.appendNewElement("div", t, `震动终于停止时，已是深夜。你的顶层公寓以下的一切都成了废墟，你的生态建筑、它的人口以及你的声誉如今基本上都化为尘埃。然而，生态建筑并没有倒塌。它。仍然。属于你。你将再次崛起，而不是羞耻地逃离这场悲剧。当然，永远不会有人知道你是为了自保而故意牺牲了生态建筑；要声称上校在进攻时不小心损坏了反应堆综合体，反而讽刺地导致了她自己的失败，这再容易不过了。坦率地说，牺牲大部分租户并没有像按理说应该的那样让你不安；也许是因为你知道，如果上校和她的手下赢了，那些人反正也跟死了没两样。`);
						App.UI.DOM.appendNewElement("div", t, `You know that if you want to survive, you'll need to surround yourself with workers and allies to rebuild fast, else your rivals gobble you up. It costs you a horrific sum to clear and process the wreckage and rebuild the basic Sector superstructures and infrastructure for your arcology on such short notice, even after liquidating everything your workers salvage. Your powerful friends still residing in the old world or other Free Cities have lent you a surprising amount of aid too, with quite a few lent super-heavy construction assets getting huge amounts of work done quickly. Even then, what you've been able to rebuild is very little. After a nearly sleepless, sexless week of immense toil, you've successfully organized tens of thousands of people in restoring the arcology to a barely functional condition (以及对你所有升级项目的简陋仿制品), and you've even got some new Garrison Mercenaries in by week's end too... But its just not the same. If it weren't for your bruised weather-plating your arcology would look like a giant skeleton. Inside, it feels like a concrete boneyard; everything has been built cheap and utilitarian, and the walls aren't even painted. With only a few operational services staffed by commuters from neighboring arcologies, there is just an eerie silence just about everywhere. With few amenities for relief, there are going to be many long days ahead for your few tenants, most of them being wealthy but distraught returning travelers who left before the attack. Maybe your slaves can help entertain them. A lot of these people are VIP's it seems.`);
						App.UI.DOM.appendNewElement("div", t, `现在已是午夜。在一个难得的反思时刻，你思索着，上校刚刚对你的生态建筑所做的一切，正是你在她的“突袭与奴役”行动中，欣然让她对你阴影下的数十个甚至数百个无辜村庄和乡镇所做过的。尽管如此，你面前仍有艰巨的工作，尤其是现在你的敌人看到你比以往任何时候都虚弱得多。`);
						App.UI.DOM.appendNewElement("div", t, `上校的尸体从未被找到。`);
					} else if (passage() === "Manage Penthouse") {
						App.UI.DOM.appendNewElement("div", t, "现在造访火力基地只会把你带到一个空荡荡、阴森恐怖的储藏室。");
					}
				} else {
					type = 'ANNIHILATION';
					if (firstExecution) {
						addTrinket("上校的战斗刀");
						App.UI.DOM.appendNewElement("div", t, `上校终于受够了你不断侵入她的领地和手下，于是煽动她的人发动全面接管，攻打你的生态建筑。掠夺的承诺，以及统治整个自由城市中最富有的一些租户（以及他们世界级的奴隶）——包括你——的承诺，就足以让事情开始。然而，并非每个士兵都急于背叛你。`);
						App.UI.DOM.appendNewElement("div", t, `现在是午夜。上校的部队首先瘫痪了灯光，因为他们仍拥有你为他们购买的优良夜视设备。一些市民几乎立刻因突如其来的停电而陷入恐慌；这让他们想起自由之女的那次袭击，至今仍萦绕在许多人的记忆中。她的掠夺者大军无情地清洗了生态建筑的广场和下层，毫不留情地穿过你的住户，那种轻松劲透着真正的嫉妒和仇恨。最令人不安的是，你顶层公寓的通信网络几乎全毁，你的PA也联系不上，似乎被某种冷门技术入侵了，你猜只有上校的人脉和少数其他人能提供这种技术。尽管这一切已经够糟，但它只是为了分散和扰乱你的雇佣兵。真正的威胁来自空中。`);
						App.UI.DOM.appendNewElement("div", t, `在生态建筑外，她的许多飞行器蜂拥于当地空域，巡逻生态建筑外围，对上层进行侦察扫描，或监视你现已安全的顶层公寓，同时击落任何其他逃离的垂直起降飞行器。你无法从空中逃脱。没有人能。陆路也无法逃脱：她的无人机群正电击数百名逃离的非战斗人员以供转卖，而她的军队其余部分则夺取关键生态建筑基础设施的控制权。当你一边穿上浴袍一边注意到这一点时，几枚来自攻击垂直起降飞行器的导弹撞穿你的顶层公寓后爆炸。奇迹般地，没有人受伤，甚至在附近墙上炸出一个缺口供你逃出顶层公寓，但面对由上校本人带领、正索降进入你的顶层公寓直接抓捕你的一队队下机士兵，这不过是一丝小小的安慰。`);
						App.UI.DOM.appendNewElement("div", t, `你跑。你跑得比一生中任何时候都快，掠过燃烧的店铺、燃烧的车辆、燃烧的人群和燃烧的尸体。一整队上校的人正在追你，由上校本人率领，他们沉重的装备大概是还没追上你的唯一原因。他们显然想活捉你，而你也足够敏锐，意识到这对你来说是非常糟糕的消息。在你狂奔途中，你恰好跑过几台监控摄像头，它们冷漠地拍下了你撤退的高清全彩影像。当你最终撞见你的一名雇佣兵并被护送到避难所时，负责监控摄像头画面的人员把你这场大追逐的影像上传到互联网，全世界都能看到你正被你亲自雇来保护你和你的生态城的那些男女追猎。`);
						App.UI.DOM.appendNewElement("div", t, `最终，上校的政变失败了。跟随她的自私而恶毒的部队很容易被周围无数大肆劫掠的机会分散注意力，最终散落到整个生态建筑群各处，失去凝聚力，这使得你组织得更好的安保部队、雇佣猎人杀手小队，甚至当地被激怒的公民得以重新集结，并最终逐个击溃每一伙敌方掠夺者，直到本周末取得一场艰苦的全面胜利。上校从未找到、抓获或杀死你。她本人也从未被找到、抓获或杀死。但她确实逼得你逃亡，而且丢脸的是，整个自由城现在都知道了这件事。每个人都看过那段视频。仔细想想，从某种意义上说，她终究还是成功杀死了你。`);
						App.UI.DOM.appendNewElement("div", t, `你的生态建筑再次属于你了，但你的人民永远不会忘记他们度过的恐怖一周：被上校的掠夺者屠杀和追猎，被你说服他们放行的那支军队宰割，以及你因为忙于自己被追猎而无法拯救他们的事实。`);
					} else if (passage() === "Manage Penthouse") {
						App.UI.DOM.appendNewElement("div", t, "造访火力基地只会把你带到一座尸横遍野的停尸房：死尸、废弃弹壳、坍塌的下层结构、不稳定的瓦砾，以及稍有扰动就可能引爆的实弹与哑弹。清理这个舱室已被证明太过麻烦、枯燥和危险，因此你决定在可预见的未来停止一切打捞作业。");
					}
				}
				break;
			case "brazen":
				type = 'OCCUPATION';
				if (firstExecution) {
					addTrinket("上校的佩枪");
					App.UI.DOM.appendNewElement("div", t, `上校终于受够了你对她地盘和手下的不断侵入，煽动她的人进行全面接管，攻打你的拱顶城。掠夺的承诺，以及对整个自由城中最富有的租户（包括你）及其世界级奴隶的统治权，足以让一切开始。`);
					App.UI.DOM.appendNewElement("div", t, `午夜时分，上校的部队最先破坏的就是灯光，因为他们仍拥有你为他们购买的优良夜视装备。突如其来的黑暗让一些市民几乎立刻陷入恐慌；这很像自由之女的那次袭击，至今仍萦绕在许多人的记忆中。她的军队先锋部队自始至终迅猛出击，轻松突破你的安保单位和无人机，这种轻而易举透着数月精心策划与研究的意味。最令人不安的是，你顶层公寓的通信网络几乎全毁，你的私人助理也一直联系不上，似乎是被某种晦涩的技术入侵了，你估计只有上校的人脉和少数其他人才能提供这种技术。`);
					App.UI.DOM.appendNewElement("div", t, `在外面，她的许多飞行器蜂拥进入当地空域，巡逻生态城外围，对上层进行侦察扫描，或监视你现已落入掌控的顶层公寓，同时击落任何其他逃跑的垂直起降飞行器。你无法从空中逃走。谁也别想。陆路也逃不掉：她的无人机成群结队，电击数百名逃跑的非战斗人员以进行拘留，而她军队的其余部分则夺取生态城关键基础设施的控制权。短短几天后，整个生态城落入她的直接控制之下，所有异见者、罪犯和叛乱分子都被她装备精良、经验丰富的战士彻底压制，毫无胜算。`);
					App.UI.DOM.appendNewElement("div", t, `你被一队步兵困在顶层公寓里，他们把守着出口，显然是想把你饿到出来投降。通讯也中断了，你的顶层公寓简直成了一座孤岛。你唯一的救星来自邻近的生态建筑及各自的雇佣兵分队。他们出于偏执为你介入；自由城市对边境附近的军事力量集结极为警惕，也绝不会容忍境内发生全面军事政变。来自全城各处的男女战士在你的生态建筑街道上展开残酷的闪电战，你自己的租户和雇佣兵也迅速加入，凭借人数优势逐步把上校的部队逼退。最终他们被迫退回火力基地本身，随后有人用炸药炸塌生态建筑的一部分压在他们上方，将他们封在里面，使火力基地彻底瘫痪。只有几支小队得以溃散逃离这场牵制行动，而你的情报网络怀疑上校本人就在其中一支队伍里。`);
					App.UI.DOM.appendNewElement("div", t, `在一些意想不到的干预帮助下，你赢下了这场小规模战争。你的生态建筑再次归你所有，但你的人民永远不会忘记他们被你说服允许进驻的军队践踏的那创伤性的一周，也不会忘记拯救他们竟需要一整支外来者联盟。`);
				} else if (passage() === "Manage Penthouse") {
					App.UI.DOM.appendNewElement("div", t, "造访火力基地只会把你带到它的入口。平时放你进去的两名守卫现在会用枪把你赶走。");
				}
				break;
			case "jaded":
				type = 'ASSIMILATION';
				if (firstExecution) {
					addTrinket("上校的水壶");
					App.UI.DOM.appendNewElement("div", t, `终于对你不断侵入她的地盘和手下感到厌倦，上校召集了她的人手，在整个自由城内进行全面清算，并分散人员和资产；他们打算悄悄卖掉大部分军事装备，使用新身份，融入自由城更广泛的人口之中。掠夺与统治的日子已经过去，因为这项退休计划将使他们中的许多人成为整个自由城最富有的租户，而他们再也不必像士兵那样累死累活。清算完成、钱款分发完毕后，这支军队便进入计划的下一阶段。`);
					App.UI.DOM.appendNewElement("div", t, `午夜时分，上校的部队最先瘫痪的是灯光，因为他们仍然拥有你为他们购买的极佳夜视装备。一些市民几乎立刻因突如其来的黑暗而恐慌；这非常像仍然萦绕在许多人心头的自由女儿会袭击。她的军队迅速而安静地穿过生态建筑及其外面的街道，轻松绕过你的安保单位和无人机，这种轻松程度透露出数月精心策划与研究的痕迹。最令人不安的是，你顶层公寓的通信网络几乎全被摧毁，你的私人助理也无法联系，似乎被某种晦涩技术黑入，你估计只有上校的人脉和少数其他人能提供这种技术。`);
					App.UI.DOM.appendNewElement("div", t, `在外面，她的许多飞行器飞出当地空域，前往生态城外围巡逻，躲过侦察扫描、你戒备森严的顶层公寓的监控系统，以及哨兵们试图击落它们的微弱尝试。看来其中很大一部分将通过空中逃离。许多人也在通过陆路逃离：成群的人员运输车和通用卡车成几十辆地驶向邻近的生态城甚至邻近的自由城市，以退休；而她军队的剩余人员则穿着便装，在附近各个生态城购买新公寓和房产。短短几天后，整支军队基本消失，被堆积如山的数字噪声、详尽的虚假背景故事、奢华的假身份，以及大量贿赂和精心销毁的数字与实体记录彻底掩盖。你的特种部队已完全擅离职守，你或任何人都对此无能为力。看来你那些经验丰富的老兵也很擅长欺骗。`);
					App.UI.DOM.appendNewElement("div", t, `你被困在自己的顶层公寓里，一个切断电力的数字病毒让你在过去一周里无法外出，与外界失去了联系。这个病毒的目的可能是让你在字面和比喻意义上都处于黑暗之中，使你无法干预上校对自由城市进行全面吸收。这个懒惰的婊子不愿配合你的未来社会计划，于是她和她的手下决定彻底放弃士兵身份，靠积蓄生活。你唯一的解脱是在第七天的午夜，那时病毒会自行终止，建筑的电力、公共广播和通讯系统将恢复正常运作。`);
					App.UI.DOM.appendNewElement("div", t, `你的生态建筑再次属于你了，但你的人民永远不会忘记他们在完全黑暗和封锁中度过的动荡一周，不会忘记那支你说服他们允许存在的军队突然大规模逃散并消失，也不会忘记你无法阻止或减轻这一切的事实。`);
				} else if (passage() === "Manage Penthouse") {
					App.UI.DOM.appendNewElement("div", t, "造访火力基地只会把你带到一个非常脏乱的地面空间，满是丢弃的食物、衣物和家具，还有成堆的空盒子和板条箱。那些肮脏的混蛋甚至懒得收拾自己留下的烂摊子。");
				}
				break;
			case "shell shocked":
				type = 'ISOLATION';
				if (firstExecution) {
					addTrinket("上校的炸药起爆器");
					App.UI.DOM.appendNewElement("div", t, `上校对你日益增长的影响力以及对她权威的削弱感到不安，于是在午夜动用重型炸药封锁了火力基地，使你无法进入。当你走出专用电梯时，迎接你的不是两名卫兵，而是几枚待发的感应地雷，旁边是一堵极厚、冒着烟的瓦砾墙。毫无疑问，如果你有办法穿过这堵碎石墙，另一侧还有机枪巢、反坦克巢以及更多感应地雷在等着你。`);
					App.UI.DOM.appendNewElement("div", t, `${V.SF.Lower}仍然会部署到旧世界去随意掠夺，但不再为你效力。你不会从他们的冒险中获得任何金钱，而他们对你彻底的蔑视和独立则成为你声誉上的永久污点。当然，你永远不会有足够的军事力量将他们驱逐出去，尤其是自从她叛逃后，每个入口周围都布满了冗余的防御工事、交叉火力包和各种陷阱，那个偏执的疯女人早就做好了准备。试图从上方破坏某些支撑梁，让Firebase设施坍塌，可能会对整个弧形建筑的其他部分造成严重破坏，而这样的事情将非常难以掩盖。换句话说，你被他们困住了。Firebase已经成为你弧形建筑和好名声上的永久肿瘤。`);
				} else if (passage() === "Manage Penthouse") {
					App.UI.DOM.appendNewElement("div", t, "造访前哨基地只会带你来到一堵厚厚的瓦砾墙前。你已经没有办法联系特种部队了。");
				}
				break;
		}
		if (firstExecution) {
			const Obj = {
				Active: -2,
				Toggle: V.SF.Toggle,
				ArmySize: V.SF.ArmySize,
				Colonel: {Core: V.SF.Colonel.Core},
				FS: {Tension: V.SF.FS.Tension}
			};
			V.SF = Obj;
		}
		return [t, type];
	}

	function validityTester() {
		let array = [];
		if (V.SF.FS.Repopulation.lv > V.SF.FS.Eugenics.lv) {
			array.push('Eugenics');
		} else if (V.SF.FS.Eugenics.lv > V.SF.FS.Repopulation.lv) {
			array.push('Repopulation');
		}

		if (V.SF.FS.Gender_radicalism.lv > V.SF.FS.Gender_traditionalism.lv) {
			array.push('Gender_traditionalism');
		} else if (V.SF.FS.Gender_traditionalism.lv > V.SF.FS.Gender_radicalism.lv) {
			array.push('Gender_radicalism');
		}

		if (V.SF.FS.Body_Purism.lv > V.SF.FS.Transformation_Fetishism.lv) {
			array.push('Transformation_Fetishism');
		} else if (V.SF.FS.Transformation_Fetishism.lv > V.SF.FS.Body_Purism.lv) {
			array.push('Body_Purism');
		}

		if (V.SF.FS.Youth_Preferentialism.lv > V.SF.FS.Maturity_Preferentialism.lv) {
			array.push('Maturity_Preferentialism');
		} else if (V.SF.FS.Maturity_Preferentialism.lv > V.SF.FS.Youth_Preferentialism.lv) {
			array.push('Youth_Preferentialism');
		}

		if (V.SF.FS.Slimness_Enthusiasm.lv > V.SF.FS.Asset_Expansionism.lv) {
			array.push('Asset_Expansionism');
		} else if (V.SF.FS.Asset_Expansionism.lv > V.SF.FS.Slimness_Enthusiasm.lv) {
			array.push('Slimness_Enthusiasm');
		}

		let ChosenRevivalism;
		for (const revivalism of list().revivalisms) {
			if (V.SF.FS[revivalism].lv > 0) {
				ChosenRevivalism = V.SF.FS[revivalism];
			}
		}
		if (ChosenRevivalism) {
			for (const revivalism of list().revivalisms) {
				if (revivalism !== ChosenRevivalism) {
					array.push(revivalism);
				}
			}
		}
		return array;
	}

	function createLink(selectedFS, fsIncrease = 5) {
		const conflictingFSs = validityTester();
		let linkText = ``;
		let InputText1 = ``;
		let InputText0 = ``;
		let tension = 15;
		let cost = 150000;
		let gift = 0;

		if (fsIncrease > 0) {
			if (V.SF.FS[selectedFS].lv === 0) {
				InputText1 += `Foods`;
			} else if (V.SF.FS[selectedFS].lv === 5) {
				InputText1 += `Media`;
			} else if (V.SF.FS[selectedFS].lv === 10) {
				InputText1 += `Slaves`;
			} else if (V.SF.FS[selectedFS].lv === 15) {
				InputText1 += `Slave Processing Cages decorations`;
			} else if (V.SF.FS[selectedFS].lv === 20) {
				InputText1 += `Common Area decorations`;
			} else if (V.SF.FS[selectedFS].lv === 25) {
				InputText1 += `Barracks decorations`;
			} else if (V.SF.FS[selectedFS].lv === 30) {
				InputText1 += `Armory decorations`;
			} else if (V.SF.FS[selectedFS].lv === 35) {
				InputText1 += `Command Center decorations`;
			} else if (V.SF.FS[selectedFS].lv === 40) {
				InputText1 += `Drug Lab decorations`;
			} else if (V.SF.FS[selectedFS].lv === 45) {
				InputText1 += `Personal Items`;
			} else if (V.SF.FS[selectedFS].lv === 50) {
				InputText1 += `Drone Bay decorations`;
			} else if (V.SF.FS[selectedFS].lv === 55) {
				InputText1 += `Garage decorations`;
			} else if (V.SF.FS[selectedFS].lv === 60) {
				InputText1 += `Vehicle modifications`;
			} else if (V.SF.FS[selectedFS].lv === 65) {
				InputText1 += `Hangar decorations`;
			} else if (V.SF.FS[selectedFS].lv === 70) {
				InputText1 += `Aircraft modifications`;
			} else if (V.SF.FS[selectedFS].lv === 75) {
				InputText1 += `Luxuries facilities`;
			} else if (V.SF.FS[selectedFS].lv === 80) {
				InputText1 += `Perimeter decorations`;
			} else if (V.SF.FS[selectedFS].lv === 85) {
				InputText1 += `Mandate FS-Roleplaying`;
			} else if (V.SF.FS[selectedFS].lv === 90) {
				InputText1 += `说服上校服从`;
			}
		} else {
			InputText1 += `给上校买一份私人礼物 `;
			tension = -15;
			gift = 1;
		}

		if (V.SF.FS[selectedFS].lv === 90) {
			fsIncrease = 10;
			cost = 0;
		} else if (fsIncrease === 0 || V.SF.FS[selectedFS].lv === 85) {
			cost = 250000;
		} else if (V.SF.FS[selectedFS].lv >= 60 && V.SF.FS[selectedFS].lv < 85) {
			cost = 200000;
		} else if (V.SF.FS[selectedFS].lv <= 10) {
			cost = 50000;
		}

		InputText0 += `<br>`;
		if (fsIncrease > 0 || conflictingFSs.includes(V.SF.FS[selectedFS])) {
			InputText0 += `<br>` + selectedFSText(selectedFS).dec;
		}

		if (V.SF.FS[selectedFS].gift > 0) {
			gift = 1;
		}

		if (fsIncrease > 0) {
			InputText0 += `<br> 走私输入 FS 优化（${V.SF.FS[selectedFS].lv}%）：`;
		}

		if (V.SF.FS[selectedFS].gift < 1 || (V.SF.FS[selectedFS].lv < 100 && !conflictingFSs.includes(V.SF.FS[selectedFS]))) {
			InputText0 += `&nbsp;[[${InputText1}|Firebase][cashX(-${cost}, "specialForcesCap"), $SF.FS.Tension += ${tension}, $SF.FS.${[selectedFS]}.gift = ${gift}, $SF.FS.${[selectedFS]}.lv += ${fsIncrease}]]`;
			if (fsIncrease > 0) {
				InputText0 += ` (FS 接受度:<span class='green'>+${fsIncrease}%,</span>`;
			}
			if (cost > 0) {
				InputText0 += fsIncrease > 0 ? ` ` : ` (`;
			}
			InputText0 += `<span class='red'>${cashFormat(cost)}，</span>紧张度：`;
			InputText0 += `${fsIncrease > 0 ? "<span class='red'>+" : "<span class='green'>-"}`;
			linkText += InputText0 + `15%</span>)`;
			return linkText;
		}
	}
})();
