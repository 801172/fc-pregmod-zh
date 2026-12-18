// cSpell:ignore amphet, PGTframe, surviv, recom, torp, thermobaric

App.Mods.SF.UnitText = function(input) {
	let text = ``;
	const S = V.SF.Squad;
	// Sorted by case
	let appear = `目前是随意弄成的。`;
	let barracks = `士兵的床铺与武器箱和弹药混放在一起。`;
	let slave = `用于处理奴隶的笼子位于一侧，`;
	let common = `中央是一片公共区域，摆着桌子，供士兵们围坐用餐或喧闹交谈。`;
	let garage = ``;
	let drone = ``;
	let hangar = ``;
	let launch = ``;
	let artillery = ``;
	let comms = ``;
	let training = ``;

	const Quantity = `${V.SF.Lower}的${num(V.SF.ArmySize)}成员`;

	let weapons = `这些武器大多是磨损的步枪，在${V.SF.Lower}获得它们之前就已服役多年。`;
	let armor1 = `防弹衣足以挡住较小口径的子弹，但挡不住更严重的攻击。`;
	let radio = ``;
	let helmets = ``;
	let ammo0 = ``;
	let uniforms = ``;
	let special = ``;
	let exo = ``;

	let amphet = ``;
	let phen = ``;
	let steroid = ``;
	let downer = ``;
	let concen = ``;
	let stimpack = ``;
	let stabilizer = ``;

	let a = `已被重新改装，供${V.SF.Lower}使用`;
	let b = `.`;
	let c = ``;
	let d = ``;
	let e = ``;
	let f = ``;
	let g = ``;
	let h = ``;
	let i = ``;
	let j = ``;
	let k = ``;

	let activate = `已被重新启用，供${V.SF.Lower}使用。它们`;
	let mechanics = `，机械师们正在有条不紊地检查最近购入的装备是否已做好战斗准备`;
	let MG = `120毫米主炮足以应付自由城市周边的大多数对手。`;
	let engine1 = ``;
	let armor2 = ``;
	let armor22 = ``;
	let ammo1 = ``;
	let mg = ``;
	let fireC0 = ``;
	let fireC1 = ``;
	let fireC2 = ``;
	let fireC3 = ``;
	let turret = ``;

	let B = `已被重新启用，供${V.SF.Lower}使用。它们`;
	let C = `，机械师们正在对新购装备进行最后的调试`;
	let squad = `a squad`;
	let G1 = `20`;
	let G2 = `in a firefight`;
	let e0 = `The engine has been`;
	let engine3 = ``;
	let armor3 = ``;
	let tires = ``;
	let m1 = ``;
	let m2 = ``;
	let pod1 = ``;
	let pod2 = ``;

	let b1 = `已通过秘密渠道卖给 ${V.SF.Lower}，以支持一个衰败的旧世界国家。这辆坦克太大了，无法停进车库，并且有`;
	let c1 = ``;
	let engines4 = `。两台引擎分别驱动坦克的左右两侧，使其动力不足且行动缓慢`;
	let gun0 = ``;
	let gun1 = ``;
	let gun2 = `一门尺寸偏小的主炮，以及来自标准主战坦克的临时射击系统`;
	let armor5 = ``;
	let armor6 = ``;
	let cannon = ``;
	let laser = ``;
	let PGTframe = ``;

	let W1 = `only armed`;
	let W2 = `;`;
	let W3 = `对付飞行目标的劣质武器，但足以应付地面部队`;
	let group = `一小批攻击型垂直起降机已被重新启用，供${V.SF.Lower}使用，数量足以编成一个中队`;
	let engines = ``;
	let TAI = ``;
	let lock = ``;
	let support = ``;
	let stealth = ``;
	let scramble = ``;
	let PAI = ``;

	let Num = `number`;
	let type = `tiltrotor`;
	let capacity = `small platoon or 15`;
	let engines0 = ``;
	let engines01 = ``;
	let Radar = ``;
	let Armor = ``;
	let landing = ``;
	let miniguns = ``;
	let counter = ``;

	let engine20 = `在大气层中可达到10马赫的冲压喷气发动机`;
	let b5 = `是从一个破产的旧世界国家购得的。它 `;
	let shield = ``;
	let camera = ``;
	let efficiency = ``;
	let camera2 = ``;
	let drag = ``;
	let crew = ``;
	let engine2 = ``;
	let skin = ``;

	let activate2 = `已被重新启用，供${V.SF.Lower}使用。目前，它 `;
	let barrels = `转管机枪与加特林机炮系列`;
	let distance = `，不过由于距地面目标较远，较小口径的武器显得没那么实用`;
	let b4 = ``;
	let c2 = ``;
	let fuel = ``;
	let gsSpeed = ``;
	let countermeasures = ``;
	let ammunition = ``;
	let DFA = ``;
	let autocannon = ``;

	let loc1 = `从旧世界国家购买了一颗未使用的科学卫星。虽然目前毫无用处，但它有潜力成为强大的工具。`;
	let gyro = ``;
	let telemetry = ``;
	let thrusters = ``;
	let solar = ``;
	let surviv = ``;
	let laser1 = ``;
	let heat = ``;
	let reactor = ``;
	let lens = ``;
	let kin = ``;

	let loc = `是从一个摇摇欲坠的旧世界国家购得的。它`;
	let power = `安装在超大肩部的大型电池可为机器人提供最多十分钟的使用电量，不过这也让它们成为很大的靶子。`;
	let knife = `只是一把8.5米长的刀，不过更多武器正在开发中。`;
	let armor8 = ``;
	let actuator = ``;
	let cannon1 = ``;
	let heatsink = ``;
	let ammo2 = ``;
	let missile = ``;

	let a4 = `一座巡航导弹发射场已在基座附近建成`;
	let b2 = `过时的，是匆忙拼凑起来的东西，以便在遭到攻击时让发射场有东西可发射`;
	let c8 = ``;
	let d1 = ``;
	let e1 = ``;
	let f1 = ``;
	let g1 = ``;
	let h1 = ``;

	let recom1 = `已从旧世界重新启用，用于${V.SF.Lower}。它`;
	let jets = `曾封存的攻击机`;
	let radar = ``;
	let AAG = ``;
	let prop = ``;
	let torp = ``;
	let armor9 = ``;
	let power1 = ``;
	let scramble1 = ``;

	let recom = `已从旧世界重新启用，并且`;
	let reactor0 = `由于柴油发动机提供动力，而呼吸用氧气储存在加压罐中，这艘潜艇必须频繁浮出水面。`;
	let reactor1 = ``;
	let cal = ``;
	let hull = ``;
	let tubes = ``;
	let torpedoes = ``;
	let sonar = ``;
	let control = ``;
	let missiles = ``;

	let recom2 = `已被重新启用，供${V.SF.Lower}使用。它 `;
	let tons = `200`;
	let skirt = ``;
	let guns = ``;
	let guns2 = ``;
	let fans = ``;
	let speed = ``;
	let turbines = ``;
	let armor10 = ``;
	let ramps = ``;
	let HATframe = ``;
	let loadout = ``;

	let loc2 = ``;
	if (V.week % 6 === 0) {
		loc2 += `is`;
		if (input !== 'HAT') {
			loc2 += ` moored to`;
		} else {
			loc2 += ` parked on`;
		}
		loc2 += ` 海军造船厂的码头`;
		if (input === 'HAT') {
			loc2 += `，已准备好运送 ${tons} 吨士兵和车辆`;
		}
	} else {
		loc2 += `正在${V.arcologies[0].name}附近海域巡逻`;
	}
	switch (input) {
		case 'firebase':
			if (S.Firebase >= 0) {
				const text0 = `<b>Firebase:</b>`;
				if (S.Firebase >= 1) {
					appear = `已经做了一些整理。`;
					barracks = `大部分武器、盔甲和弹药已从士兵的床铺旁分开，存入专门的军械库。`;
					garage = `生态城外墙附近的一处区域已被改造成车库，并带有一个相连的车辆维护区`;
					drone = `.`;
					if (V.terrain === "oceanic") {
						garage += ` 用于穹顶之间的出行`;
					}
				}
				if (S.Firebase >= 2) {
					barracks = `军械库附近建起了一座兵营，让士兵们有一个更安静的睡觉和存放个人战利品的地方。`;
					drone = `; 以及用于武装作战无人机的储存、维护和部署设施。`;
				}
				if (S.Firebase >= 3) {
					appear = `已变得更加持久。`;
					barracks = `兵营和军械库附近已建成一座指挥中心，可容纳更多支援人员。`;
				}
				if (S.Firebase >= 4) {
					hangar = `用于存放和修理飞机的机库空间是由车库另一侧未使用的空间改造而成的。`;
				}
				if (S.Firebase >= 5) {
					appear = `外观越来越接近军事基地。`;
					launch = `火力基地的其余部分已被划归用于特殊项目。`;
					artillery = `炮兵阵地部署在生态建筑群的基座周围。`;
				}
				if (V.terrain === "oceanic" || V.terrain === "marine") {
					launch += ` 在弧区附近的水域建造了一座海军造船厂。`;
				}
				if (S.Firebase >= 6) {
					common = `中央则是一片公共休闲区，包括一个小电影院和一间食堂。`;
				}
				if (S.Firebase >= 7) {
					slave = `一边被划出了一处奴隶拘留设施`;
					if (V.SF.Depravity > 1.5) {
						slave += ` 散发出强奸和折磨的声音`;
					}
					slave += `;`;
				}
				if (S.Firebase >= 8) {
					appear = `已成为一座完备的军事基地。`;
					comms = `已经为${V.SF.Lower}建造了一个全自由城通信网络，以便更快响应并高效监控周边地区。`;
				}
				if (S.Firebase >= 9) {
					training = `已建成一座高科技杀戮屋，用于辅助士兵训练。`;
				}
				if (S.Firebase >= 10) {
					artillery = `电磁炮炮兵阵地部署在生态建筑基座周围，能够精确摧毁极远处的敌人。`;
				}
				return `${text0} The firebase ${appear} ${barracks} ${comms} ${training} ${slave} ${common} ${garage}${drone} ${hangar} ${launch} ${artillery}`;
			}
			break;
		case 'troop':
			if (V.SF.ArmySize > 0) {
				const text1 = `<br>&nbsp;大型宿舍`;
				if (V.SF.ArmySize < 100) {
					return `${text1}里人烟稀少，住在其中的${Quantity}都聚在一个角落里。数百张空床和空储物柜明显预示着未来。`;
				} else if (V.SF.ArmySize < 400) {
					return `${text1}入住人数不多，${Quantity}开始在其中分散开来。`;
				} else if (V.SF.ArmySize < 800) {
					return `${text1}入住率适中，不过居住在其中的${Quantity}还有相当多的额外空间。`;
				} else if (V.SF.ArmySize < 1500) {
					return `${text1} 住得满满当当，住在里面的 ${Quantity} 已经开始按区域和排形成小团体。`;
				} else {
					return `${text1}已接近满员，${Quantity}经常用他们的私人战利品，无论是金钱还是人力，来换取最好的铺位。`;
				}
			}
			break;
		case 'Armoury':
			if (S.Armoury >= 0) {
				const text2 = `<br><b>军械库：</b><br>`;
				if (S.Armoury >= 2) {
					radio = `无线电已接入士兵的头盔`;
					helmets = `.`;
				}
				if (S.Armoury >= 2) {
					helmets = ` 并且平视显示器已整合进士兵的护目镜中。`;
				}
				if (S.Armoury >= 3) {
					ammo0 = `已提供战术背心，让士兵可以携带额外弹药。`;
				}
				if (S.Armoury >= 4) {
					armor1 = `这种防弹衣是较新的型号，能够挡住轻武器射击并防御弹片。`;
				}
				if (S.Armoury >= 5) {
					weapons = `武器是现代步枪和副武器，使 ${V.SF.Lower} 与竞争对手的佣兵队伍不相上下。`;
				}
				if (S.Armoury >= 6) {
					uniforms = `新的制服已经分发下去，它们更舒适，由透气面料制成，可防止士兵过热。`;
				}
				if (S.Armoury >= 7) {
					special = `许多角色都有专用武器可供选择，让规划更具灵活性。`;
				}
				if (S.Armoury >= 8) {
					helmets = `并且士兵的护目镜中集成了HUD和摄像头显示，使其能够绕过拐角或从掩体后方精确瞄准。`;
				}
				if (S.Armoury >= 9) {
					exo = `已开发出一种动力外骨骼服，可减轻士兵的负重、增强举重力量，并在战斗中移动得更快。`;
				}
				if (S.Armoury >= 10) {
					weapons = `${V.SF.Lower}可以使用尖端武器，远超竞争对手佣兵团体的能力。`;
				}
				return `${text2} 军械库在士兵不进行训练或战斗时存放其武器和装备。${weapons} ${special} ${armor1} ${radio} ${helmets} ${ammo0} ${uniforms} ${exo}`;
			}
			break;
		case 'drugs':
			if (S.Drugs >= 0) {
				const text3 = `<br><b>药物实验室：</b>`;
				if (S.Drugs >= 2) {
					amphet = `混合药剂中已加入低剂量的安非他明，用作兴奋剂、体能增强剂和认知控制增强剂。存在一些副作用。`;
				}
				if (S.Drugs >= 2) {
					phen = `已向混合药剂中以低剂量加入苯环利定，作为一种解离性精神药物，用于战斗中的士兵，以带来疏离感、力量感、无敌感和攻击性。一些副作用会降低士兵在出现无法控制的暴力爆发前所能承受的剂量。`;
				}
				if (S.Drugs >= 3) {
					steroid = `正在为受训士兵生产睾酮，作为天然的肌肉生长刺激剂并激发攻击性。`;
				}
				if (S.Drugs >= 4) {
					downer = `扎来普隆正被生产为一种镇静剂，用来抵消战斗鸡尾酒的效果，并促使人在战斗前休息。`;
				}
				if (S.Drugs >= 5) {
					concen = `哌甲酯已加入混合药剂中，用作兴奋剂并提高士兵的专注力。`;
				}
				if (S.Drugs >= 6) {
					phen = `一种基于苯环利定的药物已被加入混合药剂，作为战场士兵使用的解离性精神药物，以带来可控的疏离感、力量感、无敌感和攻击性。`;
				}
				if (S.Drugs >= 7) {
					steroid = `正在为受训士兵生产低剂量的合成代谢类固醇，以促进肌肉生长并激发攻击性。`;
				}
				if (S.Drugs >= 8) {
					amphet = `二苯甲基亚磺酰乙酰胺已被加入混合药剂中，以抵消睡眠剥夺的影响并提高警觉性。`;
				}
				if (S.Drugs >= 9) {
					stimpack = `战斗中会向士兵发放战斗混合剂的兴奋剂针剂，以便在战斗结束前最初剂量失效时使用。`;
				}
				if (S.Drugs >= 10) {
					stabilizer = `战斗鸡尾酒中加入了一种稳定剂，有助于将各种效果结合起来，同时减少副作用，从而成为实际上安全的超级士兵药物。`;
				}
				return `${text3} 已建立一座毒品实验室，以提高 ${V.SF.Lower} 士兵的作战效能。其中许多化学物质被混合成一种在战斗前服用的“战斗鸡尾酒”。${amphet} ${phen} ${concen} ${steroid} ${downer} ${stimpack} ${stabilizer}`;
			}
			break;
		case 'UAV':
			if (S.Firebase >= 2 && S.Drones >= 1) {
				const text4 = `<br><b>无人机舱：</b>`;
				if (S.Drones >= 2) {
					a = `配备导弹的无人机停放在无人机舱的一侧。`;
					b = `; 以及偶尔摧毁目标。`;
				}
				if (S.Drones >= 3) {
					c = `A fleet of`;
					d = `大型送货四旋翼无人机已被改装用于军事，作为战斗无人机支援地面部队。`;
				}
				if (S.Drones >= 4) {
					d = `战斗无人机占据了无人机舱剩余的空间。它们有一个`;
					e = `small automatic rifle`;
					f = `安装在底部。`;
				}
				if (S.Drones >= 5) {
					g = `已添加装甲，保护脆弱部件免受轻武器射击。`;
				}
				if (S.Drones >= 6) {
					h = `舰队的电池已更换为更高容量型号，增加了在战斗中可持续运作的时间。`;
				}
				if (S.Drones >= 7) {
					i = `螺旋桨和发动机已经过升级，提高了机动性和速度。`;
				}
				if (S.Drones >= 8) {
					j = `无人机控制信号已得到增强和加密，使无人机拥有更大的作用范围，并能抵御电子战。`;
				}
				if (S.Drones >= 9) {
					e = `light machine gun`;
				}
				if (S.Drones >= 10) {
					k = `已安装无人机间网络，使无人机能够自主蜂群作战、机动并攻击目标。`;
				}
				text += `${text4} 侦察无人机 ${a}。在战斗中，它们向指挥官提供空中情报，并充当地面部队的通信网络${b} ${c} ${d} ${e} ${f} ${g} ${h} ${i} ${j} ${k}`;
			}
			return text;
		case 'AV':
			if (S.AV >= 1) {
				const text5 = `<br>&nbsp;&nbsp;<b>突击:</b>`;
				if (S.AV >= 2) {
					engine1 = `引擎已全面检修，使战场上的机动速度快得多。`;
					activate = ``;
					mechanics = ``;
				}
				if (S.AV >= 3) {
					armor2 = `复合陶瓷装甲已取代原版，能提供更强的攻击防护。`;
				}
				if (S.AV >= 4) {
					ammo1 = `坦克已配备额外类型的弹药，以供临机使用。`;
				}
				if (S.AV >= 5) {
					mg = `炮塔上安装了一挺遥控 .50 口径机枪，用于对付步兵和低空飞行的飞机。`;
				}
				if (S.AV >= 6) {
					fireC0 = `火控系统`;
					fireC3 = `been installed, guaranteeing`;
					fireC2 = `has`;
					fireC1 = `accurate fire.`;
				}
				if (S.AV >= 7) {
					fireC1 = `快速而精准的射击，并在弹药殉爆时将乘员与储存的弹药隔开。`;
					fireC2 = `以及一个自动装填器有`;
				}
				if (S.AV >= 8) {
					armor22 = `已加装一套反应装甲系统，为坦克提供额外的一层防护，尽管只是暂时的。`;
				}
				if (S.AV >= 9) {
					turret = `炮塔经过大规模重新设计，降低了坦克轮廓，并提高了内部机构的效率。`;
				}
				if (S.AV >= 10) {
					MG = `140毫米主炮足以粉碎哪怕是最强大的旧世界国家所能集结的一切。`;
				}
				text += `${text5} 一队主战坦克 ${activate} 停放在车库${mechanics} 里。${turret} 这些 ${MG} ${ammo1} ${mg} ${fireC0} ${fireC2} ${fireC3} ${fireC1} ${engine1} ${armor2} ${armor22}`;
			}
			return text;
		case 'TV':
			if (S.TV >= 1) {
				const text6 = `<br>&nbsp;&nbsp;<b>运输:</b>`;
				if (S.TV >= 2) {
					engine3 = `${e0} 经过全面改造，行动更灵活。`;
					C = ``;
					B = ``;
				}
				if (S.TV >= 3) {
					armor3 = `外部已用螺栓固定复合装甲，提高了船员和乘客在爆炸袭击中的生存能力。`;
				}
				if (S.TV >= 4) {
					tires = `轮胎已更换为更耐用的版本，能够支撑更重的车辆。`;
				}
				if (S.TV >= 5) {
					m1 = `已安装自动导弹防御系统，`;
					m2 = `用激光炫目器瞄准任何制导导弹，并释放烟幕。`;
				}
				if (S.TV >= 6) {
					pod1 = `一个反坦克导弹发射巢`;
					pod2 = `已安装在炮塔侧面。`;
				}
				if (S.TV >= 7) {
					G1 = `25`;
					G2 = `通过攻击掩体后的敌人并摧毁轻型装甲`;
				}
				if (S.TV >= 8) {
					pod2 = `并且炮塔两侧各安装了一个防空导弹舱。`;
				}
				if (S.TV >= 9) {
					squad = `two squads`;
					armor3 = ``;
					m2 = `用高能激光摧毁任何来袭导弹。部分如今已多余的复合装甲被拆除，腾出的空间可容纳更多乘客。`;
				}
				if (S.TV >= 10) {
					engine3 = `${e0}被更换为最新型号，使载具能够极其迅速地进出冲突区域。`;
				}
				text += `${text6} 一队步兵战车 ${B} 停放在车库${C} 里。这些步兵战车可将 6 人中的 ${squad} 运往交战区。${G1} 毫米机炮为步兵提供 ${G2} 支援。${pod1} ${pod2} ${engine3} ${armor3} ${tires} ${m1} ${m2}`;
			}
			return text;
		case 'PGT':
			if (S.PGT >= 1) {
				const text7 = `<br>&nbsp;<b>歌利亚原型坦克：</b>`;
				if (S.PGT >= 2) {
					c1 = `rests in`;
					b1 = ``;
					engines4 = ` 并由自己的引擎驱动，使这辆坦克以其庞大身躯展现出令人不安的速度`;
				}
				if (S.PGT >= 3) {
					gun0 = `一门能够……的轨道炮`;
					gun1 = `firing steel slugs`;
					gun2 = `从一个储罐进入另一个储罐`;
				}
				if (S.PGT >= 4) {
					armor5 = `The armor has been`;
					armor6 = `经过加固，提高了内部乘员的生存能力。`;
				}
				if (S.PGT >= 5) {
					cannon = `炮塔上安装了一门30毫米同轴自动机炮，前履带上方还装有多挺自动.50口径机枪。`;
				}
				if (S.PGT >= 6) {
					laser = `已安装激光反导对抗系统，可摧毁任何射向歌利亚的亚音速弹药。`;
				}
				if (S.PGT >= 7) {
					PGTframe = `框架已加固，使歌利亚能携带更多装甲和枪械。`;
				}
				if (S.PGT >= 8) {
					armor6 = `采用倾斜设计和最先进的材料重新设计，使歌利亚能抵挡哪怕最先进的穿甲坦克炮弹。`;
				}
				if (S.PGT >= 9) {
					gun1 = `firing guided projectiles`;
				}
				if (S.PGT >= 10) {
					gun0 = `一门能够快速射击的双管轨道炮`;
				}
				text += `${text7} 一辆歌利亚原型坦克 ${b1}${c1} 其位于生态城外的专属车库。庞大的车身分布在 8 条履带上，坦克的每个角各两条${engines4}。炮塔装备有 ${gun0} ${gun1} ${gun2}。${cannon} ${armor5} ${armor6} ${laser} ${PGTframe}`;
			}
			return text;
		case 'AA':
			if (S.AA >= 1) {
				const text8 = `<br>&nbsp;&nbsp;<b>突击:</b>`;
				if (S.AA >= 2) {
					W1 = `armed`;
					W2 = ` 以及空对空导弹，`;
					W3 = `一种既能保卫拱顶城免受敌机侵袭、又能`;
					support = ` support ground troops`;
				}
				if (S.AA >= 3) {
					engines = `引擎已经调校，飞行更快，加速度也更大。`;
				}
				if (S.AA >= 4) {
					TAI = `已安装先进的瞄准AI来处理所有武器控制，从而能更高效地使用弹药并进行抗干扰瞄准。`;
				}
				if (S.AA >= 5) {
					lock = `已安装的多光谱对抗措施可防御所有类型的导弹锁定。`;
				}
				if (S.AA >= 6) {
					group = `有相当数量的攻击型垂直起降战机保卫着你的生态建筑，分成几个中队`;
				}
				if (S.AA >= 7) {
					support = ` attack ground targets`;
					W2 = `; rocket pods, and air-to-air missiles,`;
				}
				if (S.AA >= 8) {
					stealth = `旧蒙皮已被雷达吸波材料取代，使飞机难以被雷达探测到。`;
				}
				if (S.AA >= 9) {
					scramble = `垂直起降战机能在三分钟内紧急起飞应对任何威胁。`;
				}
				if (S.AA >= 10) {
					PAI = `已安装驾驶人工智能，使垂直起降飞行器能够执行人类飞行员无法完成的不可思议机动。这完全消除了飞行器中对人类的需求。`;
				}
				text += `${text8} ${group}。${V.arcologies[0].name} 周围的数个停机坪上驻扎着四架一组的战斗机，随时准备保卫生态城。${scramble} 攻击垂直起降机目前 ${W1} 一门加特林机炮${W2} ${W3}${support}。${TAI} ${PAI} ${engines} ${lock} ${stealth}`;
			}
			return text;
		case 'TA':
			if (S.TA >= 1) {
				const text9 = `<br>&nbsp;&nbsp;<b>运输:</b>`;
				if (S.TA >= 2) {
					engines0 = `倾转旋翼发动机已更换为更强大的发动机，从而缩短了旅行时间。`;
				}
				if (S.TA >= 3) {
					counter = `已添加多光谱对抗措施，以防御制导导弹。`;
				}
				if (S.TA >= 4) {
					miniguns = `已安装多管机枪，为在危险区域下船的士兵提供掩护。`;
				}
				if (S.TA >= 5) {
					Num = `large number`;
				}
				if (S.TA >= 6) {
					landing = `着陆设备已经过全面检修，可在硬着陆或坠毁时保护人员和货物。`;
				}
				if (S.TA >= 7) {
					Armor = `已加装装甲，保护乘员免受来自下方轻武器的射击。`;
				}
				if (S.TA >= 8) {
					capacity = `large platoon or 20`;
					engines01 = `对引擎的进一步调整可提高起重能力。`;
				}
				if (S.TA >= 9) {
					Radar = `雷达吸波材料取代了旧蒙皮，使这种垂直起降飞行器难以被雷达发现。`;
				}
				if (S.TA >= 10) {
					type = `tiltjet`;
					engines01 = ``;
					engines0 = `倾转旋翼机已被倾转喷气机取代，从而能够获得大得多的空速和加速度。`;
				}
				text += `${text9} 一支 ${Num} 的运输 ${type} VTOL 已被重新启用，供 ${V.SF.Lower} 使用。这些VTOL停放在基地附近的大型停机坪上，随时可以装载 ${capacity} 吨物资。${engines0} ${engines01} ${Armor} ${landing} ${counter} ${Radar} ${miniguns}`;
			}
			return text;
		case 'SP':
			if (S.SpacePlane >= 1) {
				const text10 = `<br>&nbsp;<b>空天飞机：</b>`;
				if (S.SpacePlane >= 2) {
					b5 = ``;
					shield = `现有的隔热层已升级，降低了再入过程中发生热损伤的可能性。`;
				}
				if (S.SpacePlane >= 3) {
					engine2 = ` 以及在轨的液体火箭发动机，可达到相当于18马赫`;
				}
				if (S.SpacePlane >= 4) {
					camera = `卫星腹部安装了一台最先进的相机，可拍摄极高分辨率的照片，但需要太空的无摩擦环境才能对焦。`;
				}
				if (S.SpacePlane >= 5) {
					efficiency = `对引擎的调整提高了燃油效率，以至于不再需要空中加油。`;
				}
				if (S.SpacePlane >= 6) {
					camera2 = `摄像头传感器能够拍摄红外照片。`;
				}
				if (S.SpacePlane >= 7) {
					drag = `空气动力学和材料学的奇迹般进步使无摩擦飞行成为可能，即使在大气层内也是如此。`;
				}
				if (S.SpacePlane >= 8) {
					crew = `提高了船员舒适度和生命维持系统，以延长运作时间。`;
				}
				if (S.SpacePlane >= 9) {
					skin = `用变色龙套件替换了腹部皮肤，使其颜色与上方的天空相匹配。`;
				}
				if (S.SpacePlane >= 10) {
					engine2 = ` 以及在轨的液体火箭发动机，可达到相当于25马赫`;
					engine20 = `大气层中的实验性超燃冲压发动机，可达 15 马赫`;
				}
				text += `${text10} 一架原型太空飞机 ${b5} 停放在机库中，黑色机身闪闪发光。该飞行器由 ${engine20}${engine2} 提供动力。${efficiency} ${shield} ${camera} ${camera2} ${drag} ${crew} ${skin}`;
			}
			return text;
		case 'GunS':
			if (S.GunS >= 1) {
				const text11 = `<br>&nbsp;<b>炮艇机：</b>`;
				if (S.GunS >= 2) {
					b4 = `已为炮手加装红外传感器，以便更好地选择目标。`;
					activate2 = ``;
				}
				if (S.GunS >= 3) {
					c2 = `飞行器的底部已加强装甲，以抵御轻武器火力`;
					countermeasures = `.`;
				}
				if (S.GunS >= 4) {
					fuel = `机翼和机身内安装了更大的油箱，使炮艇在加油前能提供更长时间的空中支援。`;
				}
				if (S.GunS >= 5) {
					barrels = `25 mm Gatling cannons`;
					distance = `; allowing the gunship to eliminate infantry`;
					DFA = ` 以及从上方飞过的轻型载具`;
					autocannon = ` 以及一门40毫米自动炮安装在`;
				}
				if (S.GunS >= 6) {
					gsSpeed = `引擎已更换，既能更快地前往目标，也能更慢地绕目标航行。`;
				}
				if (S.GunS >= 7) {
					countermeasures = `; 并且已安装多频谱对抗措施，用于防御制导导弹。`;
				}
				if (S.GunS >= 8) {
					b4 = `升级后的多光谱传感器即使在有红外屏蔽的情况下也能清晰描绘目标。`;
				}
				if (S.GunS >= 9) {
					ammunition = `弹药储存空间已经增加，只是略微剥夺了装填手们坐下的地方。`;
				}
				if (S.GunS >= 10) {
					DFA = `; 包括轻型与重型车辆，以及从上方打击大部分敌方掩体`;
					autocannon = `; a 40 mm autocannon, and a 105 mm howitzer are mounted on`;
				}
				text += `${text11} 一架大型炮艇机 ${activate2} 正在机库中加油。${barrels}${autocannon} 机身左舷${distance}${DFA}。${b4} ${ammunition} ${gsSpeed} ${c2}${countermeasures} ${fuel}`;
			}
			return text;
		case 'sat':
			if (S.Satellite >= 1) {
				const text12 = `<br>&nbsp;<b>卫星：</b>`;
				if (S.Satellite >= 2) {
					if (V.SF.SatLaunched === 0) {
						loc1 = `卫星正在发射舱中进行施工。`;
					} else {
						loc1 = `卫星位于地球同步轨道上，远在生态建筑之上。`;
					}
					gyro = `已安装一套传感器，以确保卫星能够探测姿态和轨道高度。`;
				}
				if (S.Satellite >= 3) {
					telemetry = `已安装遥测系统，以强加密措施与轨道上的卫星通信。`;
				}
				if (S.Satellite >= 4) {
					thrusters = `已安装推进器以控制卫星姿态和轨道。`;
				}
				if (S.Satellite >= 5) {
					solar = `巨大的折叠式太阳能电池板阵列，加上最新的电池技术，使卫星能够相对快速地储存大量能量。`;
					surviv = `卫星已完成足够多的部分，预计能在太空中存活相当长的一段时间。`;
				}
				if (S.Satellite >= 6) {
					laser1 = `一门激光炮已安装到位并对准地面，能在数秒内切穿钢铁`;
					heat = ` 同时产生大量热量。`;
				}
				if (S.Satellite >= 7) {
					heat = `. 安装的散热器使激光炮能够更频繁地开火而不会损坏卫星。`;
				}
				if (S.Satellite >= 8) {
					reactor = `安装了一个小型高效核反应堆，以便在地球阴影中继续产生能量。`;
				}
				if (S.Satellite >= 9) {
					lens = `激光上已安装更高品质且可调节的透镜，使其能对装甲实现手术刀般的精准，或对无装甲目标进行广域轰击。`;
				}
				if (S.Satellite >= 10) {
					kin = `卫星外部安装了一组可导向钨杆弹仓，可进行大致相当于一连串核爆炸的动能轰炸。`;
				}
				text += `${text12} ${loc1} ${gyro} ${thrusters} ${telemetry} ${solar} ${reactor} ${surviv} ${laser1} ${heat} ${lens} ${kin}`;
			}
			return text;
		case 'GR':
			if (S.GiantRobot >= 1) {
				const text13 = `<br>&nbsp;<b>巨型机器人：</b>`;
				if (S.GiantRobot >= 2) {
					loc = ``;
					armor8 = `机器人的大部分区域已装上装甲板。`;
				}
				if (S.GiantRobot >= 3) {
					power = `机器人现在由脐带电缆系统供电，而非笨重且短命的电池。`;
				}
				if (S.GiantRobot >= 4) {
					knife = `一把25米长的等离子剑。刃口利用等离子熔化并切开目标，减轻了剑身的负担。`;
				}
				if (S.GiantRobot >= 5) {
					actuator = `肢体致动器已换成更快、更强大的型号，使机器人也具备了同样的特性。`;
				}
				if (S.GiantRobot >= 6) {
					cannon1 = `一种定制的45毫米加特林机炮步枪已被研发用于远程用途`;
					ammo2 = `; 不过它的弹药储存空间不足以容纳主武器。`;
				}
				if (S.GiantRobot >= 7) {
					heatsink = `为了解决严重的过热问题，背部外侧安装了大型散热片。这些散热片形似翅膀，在重度使用时往往会因高温而发红发光。`;
				}
				if (S.GiantRobot >= 8) {
					armor8 = ``;
					actuator = `对执行器的最终微调使得可以加装异常厚重的装甲，而不会损失任何速度或动力。`;
				}
				if (S.GiantRobot >= 9) {
					ammo2 = `; 备用弹鼓挂在机器人的腰部。`;
				}
				if (S.GiantRobot >= 10) {
					missile = `肩部已安装导弹吊舱。`;
				}
				text += `${text13} 一台原型巨型机器人 ${loc} 停放在生态建筑侧面的龙门架中。该机器人有一栋中型办公楼那么高，注重速度而非其他因素。${power} ${armor8} ${actuator} ${heatsink} 主要武器是 ${knife} ${cannon1}${ammo2} ${missile}`;
			}
			return text;
		case 'ms':
			if (S.MissileSilo >= 1) {
				const text14 = `<br>&nbsp;<b>巡航导弹:</b>`;
				if (S.MissileSilo >= 2) {
					b2 = `a modern missile`;
					c8 = `; tipped with a conventional warhead`;
				}
				if (S.MissileSilo >= 3) {
					d1 = `发射系统已经过彻底检修，可以在下达攻击命令后几秒内完成发射。`;
				}
				if (S.MissileSilo >= 4) {
					e1 = `导弹引擎已经过调校，射程更远。`;
				}
				if (S.MissileSilo >= 5) {
					f1 = `已安装被动雷达，使导弹能够追踪移动目标。`;
				}
				if (S.MissileSilo >= 6) {
					a4 = `周边已建成数个巡航导弹发射场`;
				}
				if (S.MissileSilo >= 7) {
					e1 = `引擎已更换，使导弹射程更远并达到超音速。`;
				}
				if (S.MissileSilo >= 8) {
					g1 = `若原目标丢失，现已可选取新目标。`;
				}
				if (S.MissileSilo >= 9) {
					h1 = `导弹现在会利用剩余燃料制造温压爆炸，大幅提升爆炸威力。`;
				}
				if (S.MissileSilo >= 10) {
					c8 = ` 可装配常规或核弹头`;
				}
				text += `${text14} ${a4} 这座生态建筑。当前的导弹武器配备为 ${b2}${c8}。${d1} ${e1} ${f1} ${g1} ${h1}`;
			}
			return text;
		case 'AC':
			if (S.AircraftCarrier >= 1) {
				const text15 = `<br>&nbsp;<b>航空母舰:</b>`;
				if (S.AircraftCarrier >= 2) {
					radar = `岛上的雷达和通讯设备已得到改进。`;
					recom1 = ``;
				}
				if (S.AircraftCarrier >= 3) {
					AAG = `防空炮已升级，可自动追踪并预测敌方飞行器的移动。`;
				}
				if (S.AircraftCarrier >= 4) {
					jets = `配备最先进武器的现代攻击机`;
				}
				if (S.AircraftCarrier >= 5) {
					prop = `螺旋桨经过重新设计，速度更快，噪音更小。`;
				}
				if (S.AircraftCarrier >= 6) {
					torp = `反鱼雷系统会探测并摧毁来袭鱼雷。`;
				}
				if (S.AircraftCarrier >= 7) {
					armor9 = `船体和甲板上已加装额外装甲。`;
				}
				if (S.AircraftCarrier >= 8) {
					power1 = `发电厂已被改造为提供核能电力。`;
				}
				if (S.AircraftCarrier >= 9) {
					scramble1 = `弹射器已改装为电磁弹射系统，使紧急起飞战机的准备时间减半。`;
				}
				if (S.AircraftCarrier >= 10) {
					jets = `来自改装后具备航母能力的攻击垂直起降机`;
				}
				text += `${text15} 一艘航空母舰 ${recom1} ${loc2}。${jets} 作为其空中力量。${scramble1} ${power1} ${radar} ${AAG} ${torp} ${prop} ${armor9}`;
			}
			return text;
		case 'Sub':
			if (S.Sub >= 1) {
				const text16 = `<br>&nbsp;<b>潜艇：</b>`;
				if (S.Sub >= 2) {
					recom = ``;
					reactor0 = `核反应堆提供电力`;
					reactor1 = `; 但由于氧气仍储存在加压罐中，潜艇必须频繁浮出水面以补充氧气储备。`;
				}
				if (S.Sub >= 3) {
					reactor1 = ` 而且氧气发生器从周围海水中提取O₂，使潜艇在必要时可以在水下停留数月。`;
				}
				if (S.Sub >= 4) {
					cal = `推进系统的校准已将移动潜艇中那标志性的嗡鸣声降到了耳语般细微。`;
				}
				if (S.Sub >= 5) {
					hull = `外壳经过重新设计，以改善流体动力学性能和声呐吸收能力。`;
				}
				if (S.Sub >= 6) {
					tubes = `鱼雷发射管经过重新设计，装填速度更快`;
					torpedoes = `.`;
				}
				if (S.Sub >= 7) {
					sonar = `被动声呐经过精细调校，可以探测到数英里外的机械噪音。`;
				}
				if (S.Sub >= 8) {
					control = `控制室的计算机已升级，可自动执行许多操舵职责。`;
				}
				if (S.Sub >= 9) {
					torpedoes = `并发射更灵活的鱼雷。`;
				}
				if (S.Sub >= 10) {
					missiles = `这艘潜艇已装备数枚巡航导弹，用于攻击陆基或海基目标。`;
				}
				text += `${text16} An attack submarine ${recom} ${loc2}. ${reactor0}${reactor1} ${cal} ${hull} ${tubes}${torpedoes} ${sonar} ${control} ${missiles}`;
			}
			return text;
		case 'HAT':
			if (S.HAT >= 1) {
				const text17 = `<br>&nbsp;<b>两栖运输:</b>`;
				if (S.HAT >= 2) {
					skirt = `裙子已升级，提高了耐用性，并在穿越崎岖地形和海浪时提供更好的缓冲。`;
					recom2 = ``;
				}
				if (S.HAT >= 3) {
					guns = `A minigun`;
					guns2 = `已被安装在载具的前角上，用于抵御攻击者。`;
				}
				if (S.HAT >= 4) {
					fans = `为后部风扇提供动力的涡轮机`;
					speed = `acceleration and speed.`;
					turbines = `已被更强大的版本取代，从而实现更大的`;
				}
				if (S.HAT >= 5) {
					armor10 = `保护其货物的装甲已得到增强。`;
				}
				if (S.HAT >= 6) {
					fans = `为后部风扇和叶轮提供动力的涡轮机`;
					speed = `加速度、速度和承载能力。`;
				}
				if (S.HAT >= 7) {
					guns = `一挺加特林机枪和榴弹发射器`;
				}
				if (S.HAT >= 8) {
					ramps = `装卸斜坡已得到改进，卸载货物的速度更快了。`;
				}
				if (S.HAT >= 9) {
					HATframe = `框架已加宽并加固，为甲板提供了更多空间。`;
				}
				if (S.HAT >= 10) {
					loadout = `一种实验性配置牺牲了全部运载能力，改为在甲板上安装数门旋转自动炮，以便需要时充当浮动炮台。`;
				}
				text += `${text17} 一种气垫运输载具，即气垫船; ${recom2}${loc2}. ${guns} ${guns2} ${fans} ${turbines} ${speed} ${skirt} ${armor10} ${ramps} ${HATframe} ${loadout}`;
			}
			return text;
	}
};
