App.Desc.Player.belly = function(PC = V.PC) {
	const r = [];
	const {girlP, womanP, loliP} = getPronouns(PC).appendSuffix("P");

	const isBellyFluidLargest = (PC.bellyFluid >= PC.bellyPreg && PC.bellyFluid >= PC.bellyImplant);

	function stackedInflation() {
		const r = [];

		if (PC.bellyFluid >= 1500) {
			if (PC.belly >= 10000 || (PC.belly >= 5000 && PC.bellyImplant > 0)) {
				if (PC.inflationMethod === 2) {
					r.push(`由于你的胃里装满了${PC.inflationType}，上腹部呈现出明显的弧度。`);
				} else {
					r.push(`多亏了所有被强行塞进你后庭的 ${PC.inflationType}，你的肚子又鼓大了一些。`);
				}
			} else if (PC.belly >= 5000) {
				if (PC.inflationMethod === 2) {
					r.push(`你的肚子有点双层的，因为你的胃里装满了${PC.inflationType}，沉重地压在子宫上。`);
				} else {
					r.push(`多亏了所有被强行塞进你后庭的 ${PC.inflationType}，你的肚子又鼓大了一些。`);
				}
			}
		}

		return r.join(" ");
	}

	function flesh() {
		const r = [];
		let bellySagType = PC.bellySagPreg > 1 ? "your recent pregnancy" : "being overfilled";

		// add better bursting descriptions to the rapidCellGrowth blocks (2000, 3200, 4500) at sizes over 100000, maybe latter two for all? (stretchmarks, deep stretchmarks, oozing stretchmarks)
		if (PC.belly >= 1000000) {
			if (PC.bellyPreg > 0) {
				if (PC.belly > (PC.pregAdaptation * 1000)) {
					r.push(`<span class="red">一个如此硕大、洋溢着生命的肚子，让你无言以对。</span>`);
				} else {
					r.push(`你破纪录的怀孕。`);
				}
				if (PC.physicalAge <= 12) {
					r.push(`你已沦落为不过是`);
					if (PC.belly > (PC.pregAdaptation * 1000)) {
						r.push(`一个快要撑破的子宫，还连着一个${loliP}。你体内每一处可用空间都被颤动的婴儿占据，要避免被这团东西淹没是一场持续的挣扎。`);
					} else {
						r.push(`一个塞得过满的子宫，还附带着${loliP}。要避免被填满你身体的颤动婴孩群淹没，是一场持续不断的挣扎。`);
					}
				} else {
					r.push(`你已沦落为不过是`);
					if (PC.belly > (PC.pregAdaptation * 1000)) {
						r.push(`一个快要破裂、还连着${girlP}的子宫。`);
					} else {
						r.push(`一个塞得过满的子宫，附着一个${girlP}。`);
					}
					r.push(`你身体上无法保留你的`);
					if (PC.belly > (PC.pregAdaptation * 1000)) {
						r.push(`straining`);
					}
					r.push(`肚子离开地面。`);
				}
				if (PC.weight > 190) {
					r.push(`你那巨大肥胖的肚子被撑得超出了极限，看起来更像是“正常”的怀孕，而不是它本来的大肚子。`);
				}
				r.push(`你撑得太满了，甚至能清楚分辨出最外层每个婴儿的五官——他们被无数兄弟姐妹挤在薄薄的皮肤和子宫壁上。你的子宫如此拥挤，里面的东西在纯粹的压力下几乎像被真空收缩包装了一样。`);
				if (PC.belly > (PC.pregAdaptation * 1000)) {
					r.push(`你的腹部已经呈现出相当明显的淤青色调；你大概没多少时间了。`);
				}
				if (PC.preg >= PC.pregData.normalBirth * .90) {
					if (PC.belly > (PC.pregAdaptation * 1000)) {
						r.push(`幸运的是，你能感觉到许多孩子的重量开始挤在出口周围；你会在分娩的剧痛中度过数日，但这总比另一种结果好。`);
					}
				} else if (PC.belly > (PC.pregAdaptation * 1000)) {
					if (PC.preg < PC.pregData.normalBirth / 1.33) {
						r.push(`更糟糕的是，你的孕期还远未足月。要让这次怀孕完好地维持下去，非得出现奇迹不可。`);
					}
				} else {
					r.push(`你无法否认，你的身体已经被生育扭曲得如此离奇，以至于这种骇人的怀孕对它来说完全合情合理。显然，你人生的角色就是生孩子，而且生很多。`);
					if (PC.preg < PC.pregData.normalBirth / 1.33) {
						r.push(`更糟的是，你甚至远未到足月。想到你的身体为了繁衍会发展到何种地步，实在有点令人担忧。`);
					}
				}
				if (PC.geneMods.rapidCellGrowth === 1) {
					r.push(`虽然从物理上不可能检查你臃肿身躯的每一个角度，但在你能看到的皮肤上，却没有一条妊娠纹。像你这种体型的${girlP}能有如此无瑕的皮肤简直难以想象，不过话说回来，你确实有特殊之处。`);
				} else if (PC.belly <= (PC.pregAdaptation * 1000)) {
					r.push(`令人不安的是，你的身体已经如此适应怀孕，竟然拉伸到能容纳这么多婴儿的程度，却没有一条妊娠纹。`);
				} else {
					r.push(`为了增加你宽大肚腹的可塑性，你用掉了大量乳霜，皮肤上泛着一层微微的光泽。你的皮肤绷得太紧，妊娠纹开始变得宽得令人担忧。`);
				}
			} else {
				if (PC.belly > (PC.pregAdaptation * 1000)) {
					r.push(`<span class="red">被撑得超出任何建议限度的肚子。</span>`);
				} else {
					r.push(`一个膨胀到疯狂深处的肚子。`);
				}
				if (PC.physicalAge <= 12) {
					r.push(`你已沦为一个淫秽的过度填充植入体，还连着一个${loliP}。那是一团紧绷的物体，`);
					if (PC.belly > (PC.pregAdaptation * 1000)) {
						r.push(`几乎要撑破你的身体`);
					} else {
						r.push(`完全填满你的身体`);
					}
					r.push(`使生活成了一场不被其重量压垮的挣扎。`);
				} else {
					r.push(`你已经沦为一个淫秽的、过度充盈的植入体，上面还连着一个${girlP}。你在生理上已经无法控制你的`);
					if (PC.belly > (PC.pregAdaptation * 1000)) {
						r.push(`straining`);
					}
					r.push(`腹部离地，这无疑让生活变得复杂起来。`);
				}
				if (PC.weight > 190) {
					r.push(`你巨大肥厚的肚子被撑到了极限，以至于褶皱都被拉平，柔软之处也变得紧实。植入物占据了你体内太多空间，甚至能透过皮肤清楚地看到。`);
				} else {
					r.push(`填满你身体的植入物占据了太多空间，以至于透过皮肤都能清楚看到。`);
				}
				r.push(`它塞得如此之满，里面的东西看不出丝毫动静，手也伸不进去。`);
				if (PC.belly <= (PC.pregAdaptation * 1000)) {
					r.push(`难以置信，你的身体已经被生育能力扭曲到连这种极端妊娠都不以为意；虽然你的植入物可能已超出极限，但你绝对没有。`);
				} else {
					r.push(`你和植入物都能撑这么久，真是个奇迹。`);
				}
			}
			r.push(stackedInflation());
			if (isMovable(PC) && !canMove(PC)) {
				r.push(`需要稍微调整一下姿势，但你的轮椅让你能轻松看到自己的各个侧面；真可谓一项壮举。`);
			} else if (canMove(PC)) {
				r.push(`尽管可笑，但要想看见自己的各个侧面，你唯一的方法就是以无边无际的腰腹为轴转身，因为把它抬起来根本不可能。连摆出能做到这一点的姿势都是一场硬仗。`);
			} else {
				r.push(`你不可能翻到某个姿势，让你能看到除了自己那无边无际的腹部之外的任何东西。一半是因为它现在就是你的全部，一半是因为你根本挪不动它。`);
			}
		} else if (PC.belly >= 750000) {
			if (PC.bellyPreg > 0) {
				if (PC.belly > (PC.pregAdaptation * 1000)) {
					r.push(`<span class="red">肚子里充满生命，胀得快要撑破。</span>`);
				} else {
					r.push(`你那大得离谱的孕肚。`);
				}
				if (PC.physicalAge <= 12) {
					r.push(`你已沦落为不过是`);
					if (PC.belly > (PC.pregAdaptation * 1000)) {
						r.push(`一个正在破裂的子宫，附着一个${loliP}。要不断挣扎才不会被那团蠕动的、眼看就要把你撑破的婴儿淹没。`);
					} else {
						r.push(`一个塞得过满的子宫，还附带着${loliP}。要避免被填满你身体的蠕动婴孩群淹没，是一场持续不断的挣扎。`);
					}
				} else if (PC.height < 150) {
					r.push(`你已沦落为不过是`);
					if (PC.belly > (PC.pregAdaptation * 1000)) {
						r.push(`一个正在破裂的子宫，附着一个${girlP}。要不断挣扎才不会被那团蠕动的、眼看就要把你撑破的婴儿压垮。`);
					} else {
						r.push(`一个塞得过满的子宫，还附带着${girlP}。要避免被填满你身体的蠕动婴孩群压垮，是一场持续不断的挣扎。`);
					}
				} else if (PC.muscles > 90) {
					r.push(`Your muscular body`);
					if (PC.belly > (PC.pregAdaptation * 1000)) {
						r.push(`勉强抑制住`);
					} else {
						r.push(`perfectly handles`);
					}
					r.push(`你那硕大无比的孕肚，不过这并不意味着你还能带着它正常活动。`);
				} else if (PC.height >= 185) {
					r.push(`你个子够高，能让自己的${(PC.belly > (PC.pregAdaptation * 1000)) ? "straining" : "life brimming"}肚子不碰到地面，`);
					if (PC.belly > (PC.pregAdaptation * 1000)) {
						r.push(`但当然，除非你想像装满婴儿的水气球一样爆开，否则这么做真是个坏主意。`);
					} else {
						r.push(`但当然，除非你想引来腹中胎儿的一阵猛踢，否则这么做实在是个坏主意。`);
					}
				} else {
					r.push(`你已沦落为不过是`);
					if (PC.belly > (PC.pregAdaptation * 1000)) {
						r.push(`一个快要破裂、还连着${girlP}的子宫。`);
					} else {
						r.push(`一个塞得过满的子宫，附着一个${girlP}。`);
					}
					r.push(`你身体上无法保留你的`);
					if (PC.belly > (PC.pregAdaptation * 1000)) {
						r.push(`straining`);
					}
					r.push(`肚子离开地面。`);
				}
				if (PC.weight > 190) {
					r.push(`你巨大肥硕的肚子被撑到了极限，连褶皱都被拉平，柔软也变得紧绷。你撑得如此之满，被同胎兄弟姐妹挤到子宫壁上的胎儿那怪异的轮廓透过紧绷的皮肤清晰可见。你的子宫如此拥挤，在压力下他们几乎完全无法扭动；你能怀到这种程度，简直是医学奇迹。`);
				} else {
					r.push(`你被撑得太满了，被兄弟姐妹挤到子宫壁上的胎儿那怪异的轮廓，透过你紧绷的皮肤清晰可见。你的子宫如此拥挤，他们在压力下几乎无法扭动，而你竟能怀到这种程度，简直是医学奇迹。`);
				}
				if (PC.belly > (PC.pregAdaptation * 1000)) {
					r.push(`你的腹部已经呈现出相当明显的淤青色调；你大概没多少时间了。`);
				}
				if (PC.preg >= PC.pregData.normalBirth * .90) {
					if (PC.belly > (PC.pregAdaptation * 1000)) {
						r.push(`幸运的是，你能感觉到孩子们的重量开始挤向出口；你很快就要分娩数小时，但这总比另一种结局好。`);
					}
				} else if (PC.belly > (PC.pregAdaptation * 1000)) {
					if (PC.preg < PC.pregData.normalBirth / 1.33) {
						r.push(`更糟糕的是，你的孕期还远未足月。要让这次怀孕完好地维持下去，非得出现奇迹不可。`);
					}
				} else {
					r.push(`你无法否认这有多么怪异：你的身体已经被生育能力扭曲到如此地步，以至于这种荒谬的怀孕对它来说完全合情合理。`);
					if (PC.preg < PC.pregData.normalBirth / 1.33) {
						r.push(`更糟的是，你离足月还差得远。想到到最后自己会变得多么巨大、多么饱满，还真有点令人担忧。`);
					}
				}
				if (PC.geneMods.rapidCellGrowth === 1) {
					r.push(`虽然从物理上不可能检查你臃肿身躯的每一个角度，但在你能看到的皮肤上，却没有一条妊娠纹。像你这种体型的${girlP}能有如此无瑕的皮肤简直难以想象，不过话说回来，你确实有特殊之处。`);
				} else if (PC.belly <= (PC.pregAdaptation * 1000)) {
					r.push(`令人不安的是，你的身体已经如此适应怀孕，竟然拉伸到能容纳这么多婴儿的程度，却没有一条妊娠纹。`);
				} else {
					r.push(`为了增加你宽大肚腹的可塑性，你用掉了大量乳霜，皮肤上泛着一层微微的光泽。你的皮肤绷得太紧，妊娠纹开始变得宽得令人担忧。`);
				}
			} else {
				if (PC.belly > (PC.pregAdaptation * 1000)) {
					r.push(`<span class="red">肚子被撑到了极限。</span>`);
				} else {
					r.push(`一个膨胀得完全失去理智的肚子。`);
				}
				if (PC.physicalAge <= 12) {
					r.push(`你已沦为一个随时可能破裂的植入体，还连着一个${loliP}。那是一团紧绷的物体，`);
					if (PC.belly > (PC.pregAdaptation * 1000)) {
						r.push(`几乎要撑破你的身体`);
					} else {
						r.push(`完全填满你的身体`);
					}
					r.push(`使生活成了一场不被其重量压垮的挣扎。`);
				} else if (PC.height < 150) {
					r.push(`你已沦为一个随时可能破裂的植入体，还连着一个${girlP}。那是一团紧绷的物体，`);
					if (PC.belly > (PC.pregAdaptation * 1000)) {
						r.push(`几乎要撑破你的身体`);
					} else {
						r.push(`完全填满你的身体`);
					}
					r.push(`使生活成了一场不被其重量压垮的挣扎。`);
				} else if (PC.muscles > 90) {
					r.push(`Your muscular body`);
					if (PC.belly > (PC.pregAdaptation * 1000)) {
						r.push(`勉强抑制住`);
					} else {
						r.push(`perfectly handles`);
					}
					r.push(`你那硕大无比的植入物，不过这并不意味着你还能带着它正常活动。`);
				} else if (PC.height >= 185) {
					r.push(`你个子够高，能让你的${(PC.belly > (PC.pregAdaptation * 1000)) ? "straining" : "monolithic"}肚子不碰到地面，但当然，除非你想让植入物爆掉，否则这么做实在是个坏主意。`);
				} else {
					r.push(`你已经沦为一个随时会爆裂的植入体，上面还连着一个${girlP}。你在生理上已经无法控制你的`);
					if (PC.belly > (PC.pregAdaptation * 1000)) {
						r.push(`straining`);
					}
					r.push(`肚子离开地面。`);
				}
				if (PC.weight > 190) {
					r.push(`你巨大肥厚的肚子被撑到了极限，以至于褶皱都被拉平，柔软之处也变得紧实。植入物占据了你体内太多空间，甚至能透过皮肤清楚地看到。`);
				} else {
					r.push(`填满你身体的植入物占据了太多空间，以至于透过皮肤都能清楚看到。`);
				}
				r.push(`它塞得如此之满，里面的东西看不出丝毫动静，手也伸不进去。`);
				if (PC.belly <= (PC.pregAdaptation * 1000)) {
					r.push(`你的身体已经被生育能力扭曲到甚至不再受极端妊娠困扰；虽然你的植入物可能已达极限，但你绝对没有。`);
				} else {
					r.push(`你和植入物都能撑这么久，真是个奇迹。`);
				}
			}
			r.push(stackedInflation());
			if (isMovable(PC) && !canMove(PC)) {
				r.push(`需要稍微调整一下姿势，但你的轮椅让你能轻松看到自己的各个侧面；真可谓一项壮举。`);
			} else if (canMove(PC)) {
				r.push(`尽管可笑，但你想要看到自己各个侧面的唯一办法，就是围绕你无边无际的腰腹转身，而不是试图挪动它来更好地看看自己。`);
				if (PC.bellyPreg > 0) {
					if (PC.belly > (PC.pregAdaptation * 1000)) {
						r.push(`倒不是你真的想尝试，因为你腹中的每一次踢动都像匕首刺入内脏，而且从来不止一下。`);
					} else {
						r.push(`并不是说你真的想尝试，因为没人想被压在一堆婴儿底下，而且你真的没有耐心或精力让他们自己解决。`);
					}
				}
			} else {
				r.push(`根本不可能翻到某个姿势，让你除了自己无边无际的肚子以外还能看到别的东西。`);
				if (PC.belly > (PC.pregAdaptation * 1000)) {
					r.push(`不过你并不真的想尝试，因为你觉得自己只要稍微被碰一下就可能炸开。`);
				} else if (PC.bellyPreg > 0) {
					r.push(`倒不是你真的想尝试，因为子宫里的权力平衡一旦受到任何扰动，就可能引发一场你实在没耐心应付的战争。`);
				}
			}
		} else if (PC.belly >= 600000) {
			if (PC.bellyPreg > 0) {
				r.push(`你那<span class="orange">硕大得简直不堪入目的孕肚。</span>`);
				if (PC.physicalAge <= 12) {
					r.push(`你已经沦为一个过度充盈的子宫，上面还连着一个${loliP}。你每个动作都必须仔细计算，以免被自己颤动的庞大身躯压垮。`);
				} else if (PC.height < 150) {
					r.push(`你已经沦为一个过度充盈的子宫，上面还连着一个${girlP}。你每个动作都必须仔细计算，以免被自己颤动的庞大身躯压垮。`);
				} else if (PC.muscles >= 75) {
					r.push(`你足够强壮，即使如此过度充盈的子宫压着你，也能假装过着某种看似正常的生活。但这出伪装只能维持这么久，现实迟早会再次把你拉回地面。`);
				} else if (PC.height >= 185) {
					r.push(`你个子够高，能让过度充盈的子宫不碰到地面，但当然这只是暂时的，它那沉重的分量很快提醒你为什么这是个坏主意。`);
				} else {
					r.push(`你已经沦为一个塞得过满的子宫，还连着一个${girlP}。虽然你有可能把颤抖的肚子从地板上抬起来，但它不可避免地落回地面时产生的突然冲击，对你未出生的孩子来说风险太大了。`);
				}
				if (PC.weight > 190) {
					r.push(`你极其肥大的肚子被撑到了极限，以至于褶皱都被拉平，柔软之处也变得紧实。尽管绷得如此之紧，`);
				} else {
					r.push(`尽管被绷得紧紧的，`);
				}
				r.push(`你的肚子明显鼓胀着，因里面所有婴儿的扭动而不断蠕动。你的子宫塞得太满，已经没有空间，再也无法伸展，把婴儿们紧紧顶在子宫壁上；`);
				if (PC.belly > (PC.pregAdaptation * 1000)) {
					r.push(`<span class="red">如果你继续大幅扩张，它确实存在失效的风险。</span>`);
				} else {
					r.push(`不过，你的身体似乎对这种变化完全适应。`);
				}
				if (PC.preg < PC.pregData.normalBirth / 1.33) {
					r.push(`考虑到你已经到了这个阶段，而且肚子已经撑到极限，你显然把自己搞怀孕到了可能危及生命的程度。`);
				} else if (PC.preg >= PC.pregData.normalBirth * .90) {
					r.push(`不仔细检查很难判断，但你的腹部已经下沉；你能看到并感觉到一堆隆起挤在出口周围。分娩开始时你得把日程空出来，因为这会持续相当长一段时间。`);
				}
				if (PC.geneMods.rapidCellGrowth === 1) {
					r.push(`虽然从生理上不可能检查你全身的每一个角度，但你能看到的皮肤上没有任何妊娠纹。像你这样体型的${girlP}竟能有如此无瑕的皮肤，简直不可思议，不过话说回来，你确实拥有特殊体质。`);
				} else if (PC.belly <= (PC.pregAdaptation * 1000)) {
					r.push(`你的身体已经如此适应怀孕，甚至拉伸到能容纳这么多婴儿却没有一条妊娠纹，这有点令人不安。`);
				} else {
					r.push(`为了增加你宽大肚腹的可塑性，你用掉了大量乳霜，皮肤上泛着一层微微的光泽。你的皮肤绷得太紧，妊娠纹开始变得宽得令人担忧。`);
				}
			} else {
				if (PC.belly > (PC.pregAdaptation * 1000)) {
					r.push(`<span class="red">肚子随时会撑破。</span>`);
				} else {
					r.push(`一个鼓得像气球、看起来随时会爆的肚子。`);
				}
				if (PC.physicalAge <= 12) {
					r.push(`你已经沦为一个被过度填充的植入体，上面还连着一个 ${loliP}。你的每一个动作都必须精心计算，以免被自己紧绷的巨大身躯压垮。`);
				} else if (PC.height < 150) {
					r.push(`你已经沦为一个被过度填充的植入体，上面还连着一个 ${girlP}。你的每一个动作都必须精心计算，以免被自己紧绷的巨大身躯压垮。`);
				} else if (PC.muscles >= 75) {
					r.push(`你足够强壮，即使如此巨大的肚子压着你，也能假装过着某种看似正常的生活。但这出伪装只能维持这么久，现实迟早会再次把你拉回地面。`);
				} else if (PC.height >= 185) {
					r.push(`你个子够高，能让巨大的肚子不碰到地面，但当然这只是暂时的，它那沉重的分量很快提醒你为什么这是个坏主意。`);
				} else {
					r.push(`你已经沦为一个被过度填充的植入体，上面还连着一个 ${girlP}。虽然你有可能把巨大的肚子从地板上抬起来，但它不可避免地落回地面时的突然冲击实在难以承受。`);
				}
				if (PC.weight > 190) {
					r.push(`你巨大肥硕的肚子被撑到了极限，褶皱被拉平，柔软之处变得坚硬。植入物占据了你体内太多空间，以至于透过皮肤都能清楚看见。它装得如此满，里面看不到一丝动静。`);
				} else {
					r.push(`填满你身体的植入物占据了太多空间，以至于透过皮肤都能清楚看见。它装得如此满，里面的内容物看不到一丝动静。`);
				}
				if (PC.belly > (PC.pregAdaptation * 1000)) {
					r.push(`它和你都达到了各自的极限，再把它填得更大可能会让你们俩都破裂。`);
				} else {
					r.push(`尽管它可能面临破裂的风险，但你自己肯定不会。你的身体竟能毫无问题地容纳如此荒谬的一大团东西，简直离谱，可你现在就是这样。`);
				}
			}
			r.push(stackedInflation());
			if (isMovable(PC) && !canMove(PC)) {
				r.push(`需要稍微调整一下姿势，但你的轮椅让你能轻松看到自己的各个侧面；真可谓一项壮举。`);
			} else if (canMove(PC)) {
				r.push(`说来可笑，如今想绕开你那硕大无边的腰腹转个身，反倒比挪动它来好好打量自己更容易。`);
				if (PC.bellyPreg > 0) {
					if (PC.belly > (PC.pregAdaptation * 1000)) {
						r.push(`倒不是你真的想尝试，因为你腹中的每一次踢动都像一拳打在腹部，而且从来不止一下。`);
					} else {
						r.push(`并不是说你真的想尝试，因为没人想被压在一堆婴儿底下，而且你真的没有耐心或精力让他们自己解决。`);
					}
				}
			} else {
				r.push(`实际上根本不可能翻到某个姿势，让你除了自己无边无际的肚子以外还能看到别的东西。`);
				if (PC.belly > (PC.pregAdaptation * 1000)) {
					r.push(`倒不是你真想尝试，因为你感觉自己光是深吸一口气就可能炸开。`);
				} else if (PC.bellyPreg > 0) {
					r.push(`倒不是你真的想尝试，因为子宫里的权力平衡一旦受到任何扰动，就可能引发一场你实在没耐心应付的战争。`);
				}
			}
		} else if (PC.belly >= 450000) {
			if (PC.bellyPreg > 0) {
				r.push(`你的<span class="orange">无比巨大的孕肚。</span>`);
				if (PC.physicalAge <= 12) {
					r.push(`你年轻的身形因怀孕而臃肿得怪异。你巨大的肚子根本无法离开地面，而且你极有可能被它压垮般的重量压在下面。`);
				} else if (PC.height >= 185) {
					r.push(`你个子够高，能让巨大的孕肚不碰到地面；不过这需要相当大的努力，你的背和孩子们可都不太赞成。`);
				} else if (PC.height < 150) {
					r.push(`你娇小的身形完全被怀孕的肚子压倒了。你根本无法让巨大的肚子离开地面，而且有非常严重的风险被它压住不能动弹。`);
				} else if (PC.muscles > 30) {
					r.push(`你足够强壮，即使怀着如此巨大的孕肚压得你行动不便，你也能假装过着某种接近正常的生活。`);
				} else {
					r.push(`你的身体在怀孕面前显得渺小。虽然你有可能让巨大的肚子不拖到地上，但为此冒闪腰的风险并不值得。那些暴躁的踢动也没给你带来任何好处。`);
				}
				if (PC.weight > 190) {
					r.push(`你巨大肥硕的腹部被撑到了极限，甚至连褶皱都被拉平了。你宽阔的腰腹覆盖着一层越来越薄的脂肪，除了上方鼓起的部分，那里的脂肪最薄。在那片相当大的区域里，你只能勉强辨认出填满你身体的许多婴儿的轮廓。`);
				} else {
					r.push(`你撑得太满了，肚子里快要没地方了。你当然能感觉到它们顶起你孕肚的表面，但更令人担忧的是，你甚至能看到它们隐约的轮廓。`);
				}
				if (PC.preg < PC.pregData.normalBirth / 1.33) {
					r.push(`考虑到你已经到了这个阶段，你显然已经怀上了一个多得离谱、非常令人担忧的孩子数量。`);
				} else if (PC.preg >= PC.pregData.normalBirth * .90) {
					r.push(`从正面很难看出来，但你的肚子已经下沉；你能看到并感觉到那一团团隆起开始挤向出口。分娩开始时你得把日程空出来，因为这会持续相当长一段时间。`);
				}
				if (PC.geneMods.rapidCellGrowth === 1) {
					r.push(`虽然从生理上不可能检查你全身的每一个角度，但你能看到的皮肤上没有任何妊娠纹。像你这样体型的${girlP}竟能有如此无瑕的皮肤，简直不可思议，不过话说回来，你确实拥有特殊体质。`);
				} else if (PC.belly <= (PC.pregAdaptation * 1000)) {
					r.push(`你的身体已经如此适应怀孕，竟能伸展容纳这么多婴儿而几乎不留妊娠纹，这有点令人不安。`);
				} else {
					r.push(`由于你为了预防大片妊娠纹而涂掉了那么多乳霜，皮肤表面泛着微微光泽。你的皮肤此刻绷得如此之紧，已经无法阻止纹路出现了；只能希望之后它们能够消退。`);
				}
			} else {
				r.push(`<span class="orange">看起来像是一个巨大无比的孕肚。</span>`);
				if (PC.physicalAge <= 12) {
					r.push(`你年轻的身形被过度充盈的植入体撑得怪异臃肿。不可能让这个巨大的球体不碰到地面，而且你极有可能被它压住。`);
				} else if (PC.height >= 185) {
					r.push(`你个子够高，能让巨大的肚子不碰到地面；不过这需要相当大的努力，你的背可不太赞成。`);
				} else if (PC.height < 150) {
					r.push(`你娇小的身形在过度充盈的植入体面前完全显得渺小。不可能让这个巨大的球体不碰到地面，而且你极有可能被它压住。`);
				} else if (PC.muscles > 30) {
					r.push(`你足够强壮，即使如此巨大的肚子压得你行动不便，你也能假装过着某种接近正常的生活。`);
				} else {
					r.push(`你过度充盈的植入体让你的身体显得渺小。虽然你有可能让巨大的肚子不碰到地面，但不值得为此冒伤到背的风险。`);
				}
				if (PC.weight > 190) {
					r.push(`你硕大肥胖的肚子被撑到了极限，甚至褶皱都被拉平了。你宽阔的腹部覆盖着一层越来越薄的脂肪，只有隆起的上腹部分脂肪最薄。在那片相当大的区域里，你勉强能辨认出植入物撑胀胃部所凸出的形状。`);
				} else {
					r.push(`植入物占据了你身体的很大一部分，以至于几乎能透过皮肤清楚地看到它。`);
				}
			}
			r.push(stackedInflation());
			if (isMovable(PC) && !canMove(PC)) {
				r.push(`在镜子里，你不仅无法越过自己鼓胀的腹部看到别处，它还凸出得那么远，尽管你极力不想靠上去，却仍抵在了冰冷的镜面上。`);
				if (PC.bellyPreg > 0) {
					r.push(`当然，这一撞击惊动了你的胎儿，所以现在你的${(PC.belly > (PC.pregAdaptation * 1000)) ? "sore" : ""}肚子扭动起来，让人很难看清其表面的任何东西。`);
				}
			} else if (canMove(PC)) {
				r.push(`不仅你在镜中无法绕过自己鼓胀的腰腹看到别处，而且它凸出得如此之远，以至于尽管你努力避免靠得太近，它仍顶着冰冷的表面。`);
				if (PC.bellyPreg > 0) {
					r.push(`当然，这惊动了你的子嗣，所以现在你的${(PC.belly > (PC.pregAdaptation * 1000)) ? "sore" : ""}肚子不停地蠕动，让人很难看清其表面的任何东西。`);
				}
			} else {
				r.push(`几乎不可能翻到某个姿势，让你除了自己无边无际的肚子以外还能看到别的东西。`);
				if (PC.bellyPreg > 0) {
					r.push(`倒不是你真的想尝试，因为动作太快往往会惹得你的孩子们躁动起来，而他们要很久才能重新安静下来。`);
				}
			}
		} else if (PC.belly >= 300000) {
			if (PC.bellyPreg > 0) {
				r.push(`你的<span class="orange">异常巨大的孕肚。</span>它让任何正常怀孕都显得相形见绌`);
				if (PC.physicalAge <= 12) {
					r.push(`而且事实上，你的身体也是如此。由于你现在比起${girlP}更像一个大肚子，你几乎无能为力，完全依赖你的奴隶。`);
				} else if (PC.height >= 185) {
					r.push(r.pop() + `,但你高大的身材使得与它共处至少是可能的。`);
				} else if (PC.height < 150) {
					r.push(`事实上，你的身体也是如此。既然你现在与其说是${girlP}，不如说更像一个大肚子，要想找到任何让孕肚不搁在地上的姿势都真是件难事。`);
				} else if (PC.muscles > 30) {
					r.push(r.pop() + `,但你强健的体魄至少让你能够物理上支撑它。`);
				} else {
					r.push(`而且，事实上，你的身体也是如此。既然你现在与其说是${girlP}，不如说更像一个大肚子，你就得不断斗争，以免你孕态隆起的腹部触到地面，或冒着无法再把它抬起来风险。`);
				}
				if (PC.weight > 190) {
					r.push(`你巨大肥胖的肚子被撑得很开，张力几乎把你的褶皱拉平。你的孕肚覆盖着厚厚一层脂肪，只有鼓起的上部脂肪较薄。`);
				}
				if (PC.preg < PC.pregData.normalBirth / 1.33) {
					r.push(`考虑到你已经到了这个阶段，你显然已经怀上了一个多得离谱、还略有些令人担忧的孩子数量。`);
				} else if (PC.preg >= PC.pregData.normalBirth * .90) {
					r.push(`不太明显，但你的腹部已经下沉；用不了多久就要开始分娩了。`);
				}
				if (PC.geneMods.rapidCellGrowth === 1) {
					r.push(`检查你的全身可能得费点力气，但你的皮肤上连一道妊娠纹都没有。对于像你这样体型的${girlP}来说，这确实相当惊人。`);
				} else if (PC.belly <= (PC.pregAdaptation * 1000)) {
					r.push(`在乳霜和你天生容易怀孕的倾向共同作用下，你大片皮肤上连一道妊娠纹都没有。要是你有任何同龄人的话，她们或许会嫉妒。`);
				} else {
					r.push(`你用了大量乳霜来防止整个腹部出现妊娠纹，因此表面泛着微微的光泽。你被撑得又大又胀，尽管你努力了，妊娠纹还是开始明显起来。`);
				}
			} else {
				r.push(`<span class="orange">看起来是一个大得离谱的巨大孕肚。</span>它令任何正常怀孕都相形见绌`);
				if (PC.physicalAge <= 12) {
					r.push(`而且事实上，你的身体也是如此。由于你现在比起${girlP}更像一个大肚子，你几乎无能为力，完全依赖你的奴隶。`);
				} else if (PC.height >= 185) {
					r.push(r.pop() + `, 但你高大的身材使得与它共处成为可能。`);
				} else if (PC.height < 150) {
					r.push(`事实上，你的身体也是如此。既然你现在与其说是${girlP}，不如说更像一个大肚子，要想找到任何让肿胀的腹部不搁在地上的姿势都真是件难事。`);
				} else if (PC.muscles > 30) {
					r.push(r.pop() + `,但你强健的体魄至少让你能够物理上支撑它。`);
				} else {
					r.push(`而且，事实上，你的身体也是如此。既然你现在与其说是${girlP}，不如说更像一个大肚子，你就得不断斗争，以免你肿胀的腹部触到地面，或冒着无法再把它抬起来风险。`);
				}
				if (PC.weight > 190) {
					r.push(`你巨大肥胖的肚子被撑得相当厉害，褶皱因紧绷而几乎被拉平。你宽阔的腹部覆盖着一层厚厚的脂肪，只有鼓起的上半部分脂肪较薄。`);
				}
			}
			r.push(stackedInflation());
			if (isMovable(PC)) {
				r.push(`不仅你在镜中无法绕过自己鼓胀的腰腹看到别处，而且它凸出得如此之远，以至于尽管你努力避免靠得太近，它仍顶着冰冷的表面。`);
			} else {
				r.push(`几乎不可能翻到某个姿势，让你除了自己无边无际的肚子以外还能看到别的东西。`);
			}
		} else if (PC.belly >= 150000) {
			if (PC.bellyPreg > 0) {
				r.push(`你的<span class="orange">异常巨大的孕腹。</span>它凸出的程度远超任何正常怀孕应有的样子`);
				if (PC.physicalAge <= 12) {
					r.push(`并且其巨大的体积让你几乎无法正常活动。`);
				} else if (PC.height >= 185) {
					r.push(r.pop() + `, 但你高大的身材使得与它共处变得稍微可行一些。`);
				} else if (PC.height < 150) {
					r.push(`而且它的尺寸和重量几乎让你动弹不得。`);
				} else {
					r.push(`而且使用起来极其笨重难操纵。`);
				}
				if (PC.weight > 190) {
					r.push(`你巨大肥胖的肚子被撑得很开，张力几乎把你的褶皱拉平。你的孕肚覆盖着厚厚一层脂肪，只有鼓起的上部脂肪较薄。`);
				}
				if (PC.geneMods.rapidCellGrowth === 1) {
					r.push(`检查你的全身可能得费点力气，但你的皮肤上连一道妊娠纹都没有。对于像你这样体型的${girlP}来说，这确实相当惊人。`);
				} else if (PC.belly <= (PC.pregAdaptation * 1000)) {
					r.push(`在乳霜和你天生容易怀孕的倾向共同作用下，你大片皮肤上连一道妊娠纹都没有。要是你有任何同龄人的话，她们或许会嫉妒。`);
				} else {
					r.push(`上面有一层微微的光泽，那是你为了防妊娠纹而涂遍各处的大量乳霜。如今你这么大，皮肤被撑得这么开，这已是徒劳之举，但你还是设法把妊娠纹控制到了最少。`);
				}
				if (PC.preg < PC.pregData.normalBirth / 1.33) {
					r.push(`考虑到你已经到了这个阶段，你显然已经让自己怀上了数量多得离谱的孩子。`);
				} else if (PC.preg > PC.pregData.normalBirth * 1.05) {
					if (PC.pregType === 1) {
						r.push(`你的子宫里怀着一个巨大无比的孩子。从它给你身体带来的不适程度，你能感受到它有多大、多重。至少你不用把它生出来，因为那在物理上是不可能的。`);
					} else if (PC.pregType === 2) {
						r.push(`你的子宫里怀着一对极其巨大的孩子。从它们给你身体带来的不适程度，你能感觉到它们有多么巨大沉重。至少你不用把其中任何一个生下来，因为这在生理上是不可能的。`);
					} else if (PC.pregType === 3) {
						r.push(`你的子宫里怀着三个极其巨大的孩子。从它们给你身体带来的不适程度，你能感觉到它们有多么巨大沉重。至少你不用把其中任何一个生下来，因为这在生理上是不可能的。`);
					} else if (PC.pregType === 4) {
						r.push(`你的子宫里怀着四个极其巨大的孩子。从它们给你身体带来的不适程度，你能感觉到它们有多么巨大沉重。至少你不用把其中任何一个生下来，因为这在生理上是不可能的。`);
					} else if (PC.pregType === 5) {
						r.push(`你的子宫里怀着五个极其巨大的孩子。从它们给你身体带来的不适程度，你能感觉到它们有多么巨大沉重。至少你不用把其中任何一个生下来，因为这在生理上是不可能的。`);
					} else if (PC.pregType === 6) {
						r.push(`你的子宫里怀着六个极其巨大的孩子。从它们给你身体带来的不适程度，你能感觉到它们有多么巨大沉重。至少你不用把其中任何一个生下来，因为这在生理上是不可能的。`);
					} else if (PC.pregType === 7) {
						r.push(`你的子宫里怀着七个极其巨大的孩子。从它们给你身体带来的不适程度，你能感觉到它们有多么巨大沉重。至少你不用把其中任何一个生下来，因为这在生理上是不可能的。`);
					} else if (PC.pregType === 8) {
						r.push(`Your womb is laden with a octet of oversized babies. They're heavy and situated uncomfortably inside you; 你根本不可能生下这样一个怪物，更别说在它之后再生出另外七个了。`);
					}
				} else if (PC.preg >= PC.pregData.normalBirth * .90) {
					r.push(`你的肚子比以往垂得更低了；距离开始分娩已经不远了。`);
				}
			} else {
				r.push(`<span class="orange">看起来异常巨大的孕肚。</span>它从你身上凸出的程度远超一般怀孕。`);
				if (PC.physicalAge <= 12) {
					r.push(`并且其巨大的体积让你几乎无法正常活动。`);
				} else if (PC.height >= 185) {
					r.push(r.pop() + `, 但你高大的身材使得与它共处变得稍微可行一些。`);
				} else if (PC.height < 150) {
					r.push(`而且它的尺寸和重量几乎让你动弹不得。`);
				} else {
					r.push(`而且使用起来极其笨重难操纵。`);
				}
				if (PC.weight > 190) {
					r.push(`你巨大肥胖的肚子被撑得相当厉害，褶皱因紧绷而几乎被拉平。你宽阔的腹部覆盖着一层厚厚的脂肪，只有鼓起的上半部分脂肪较薄。`);
				}
			}
			r.push(stackedInflation());
			r.push(`你外凸肚脐周围区域现在完全禁止你触碰，已经完全超出了你能触及的范围。当然，那里总是有你怎么也挠不到的痒处。`);
		} else if (PC.belly >= 120000) {
			if (PC.bellyPreg > 0) {
				r.push(`<span class="orange">你孕相明显的肚子那巨大隆起`);
				if (PC.physicalAge <= 12) {
					r.push(r.pop() + `;</span> 就像你的腹部鼓出了整整第二个躯干一样。`);
				} else if (PC.weight > 190) {
					r.push(r.pop() + `;</span> 它极其庞大，上面堆满了脂肪。`);
				} else if (PC.height >= 185) {
					r.push(r.pop() + `;</span> 它向前突出很远，但你个子够高，足以好好地驾驭它。`);
				} else if (PC.height < 150) {
					r.push(r.pop() + `;</span> 与你可怜的小身板相比，它形成了鲜明的对比。`);
				} else {
					r.push(r.pop() + `;</span> 它向前突出很远，总是挡着你的路。`);
				}
				if (PC.preg < 40) {
					r.push(`鉴于您发展得如此迅速，您可能需要供养的人口比预期多得多。`);
				} else if (PC.preg < 42) {
					r.push(`你感觉自己像一艘飞艇；你的<span class="orange">足月八胞胎</span>让你作为穹顶都市主人的生活极其艰难。`);
				} else if (PC.pregType === 1) {
					r.push(`你的子宫里怀着一个巨大无比的孩子。从它给你身体带来的不适程度，你能感受到它有多大、多重。至少你不用把它生出来，因为那在物理上是不可能的。`);
				} else if (PC.pregType === 2) {
					r.push(`你的子宫里怀着一对极其巨大的孩子。从它们给你身体带来的不适程度，你能感觉到它们有多么巨大沉重。至少你不用把其中任何一个生下来，因为这在生理上是不可能的。`);
				} else if (PC.pregType === 3) {
					if (WombGetFetalSizeSum(PC) < 105000) {
						if (PC.skill.medicine >= 45 || V.pregnancyMonitoringUpgrade === 1) {
							r.push(`考虑到此时你的子宫里羊水比胎儿还多，你的羊水还没破真是个奇迹。都这么大肚子了，居然只怀了三胞胎。`);
						} else {
							r.push(`你希望你的三胞胎正享受在你感觉像是被强行塞入体内的池子里的游动。`);
						}
					} else {
						r.push(`你的子宫里怀着三个极其巨大的孩子。从它们给你身体带来的不适程度，你能感觉到它们有多么巨大沉重。至少你不用把其中任何一个生下来，因为这在生理上是不可能的。`);
					}
				} else if (PC.pregType === 4) {
					r.push(`你的子宫里怀着四个极其巨大的孩子。从它们给你身体带来的不适程度，你能感觉到它们有多么巨大沉重。至少你不用把其中任何一个生下来，因为这在生理上是不可能的。`);
				} else if (PC.pregType === 5) {
					r.push(`Your womb is laden with a quintet of massive children. They're heavy and rest uncomfortably inside you; 你根本不可能生下一个这样的怪物，更别说五个了。`);
				} else if (PC.pregType === 6) {
					r.push(`Your womb is laden with a sextet of oversized babies. They're heavy and situated uncomfortably inside you; 你根本不可能生下一个这样的怪物，更别说在它之后再生出另外五个了。`);
				} else if (PC.pregType === 7) {
					r.push(`Your womb is laden with a septet of oversized babies. They're heavy and situated uncomfortably inside you; 你根本不可能生下一个这样的怪物，更别说在它之后再生出另外六个了。`);
				}
				if (PC.geneMods.rapidCellGrowth === 1) {
					r.push(`检查你的全身可能得费点力气，但你的皮肤上连一道妊娠纹都没有。对于像你这样体型的${girlP}来说，这确实相当惊人。`);
				} else if (PC.belly <= (PC.pregAdaptation * 1000)) {
					r.push(`在乳霜和你天生容易怀孕的倾向共同作用下，你大片皮肤上连一道妊娠纹都没有。要是你有任何同龄人的话，她们或许会嫉妒。`);
				} else {
					r.push(`上面有一层微微的光泽，那是你为了防妊娠纹而涂遍各处的大量乳霜。如今你这么大，皮肤被撑得这么开，这已是徒劳之举，但你还是设法把妊娠纹控制到了最少。`);
				}
			} else {
				r.push(`<span class="orange">看起来像是一个巨大的孕肚，里面怀满了足月的八胞胎`);
				if (PC.physicalAge <= 12) {
					r.push(r.pop() + `;</span> 就像你的腹部鼓出了整整第二个躯干一样。`);
				} else if (PC.weight > 190) {
					r.push(r.pop() + `;</span> 它极其庞大，上面堆满了脂肪。`);
				} else if (PC.height >= 185) {
					r.push(r.pop() + `;</span> 它在你身前远远地凸出，但你个头够高，足以驾驭得很好。`);
				} else if (PC.height < 150) {
					r.push(r.pop() + `;</span> 与你可怜的小身板相比，它形成了鲜明的对比。`);
				} else {
					r.push(r.pop() + `;</span> 它向前突出很远，总是挡着你的路。`);
				}
			}
			r.push(stackedInflation());
			r.push(`肚子太大了，你连自己凸出的肚脐都够不着，除非冒着拉伤的风险。`);
		} else if (PC.belly >= 105000) {
			if (PC.bellyPreg > 0) {
				r.push(`你孕肚那<span class="orange">巨大的隆起`);
				if (PC.weight > 190) {
					r.push(r.pop() + `.</span> 鉴于你如此肥胖，腹部上方的紧实感是唯一明显表明你怀孕的迹象。`);
				} else if (PC.physicalAge <= 12) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，淫荡地压过你可怜瘦小的身躯。`);
				} else if (PC.height < 150) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你可怜瘦小的身躯。`);
				} else {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你的身躯。`);
				}
				if (PC.preg < 40) {
					r.push(`考虑到你长得这么快，里面显然挤着不止七个。`);
				} else if (PC.preg < 42) {
					if (PC.pregType === 3) {
						if (PC.skill.medicine >= 45 || V.pregnancyMonitoringUpgrade === 1) {
							r.push(`考虑到此时你的子宫里羊水比胎儿还多，你的羊水还没破真是个奇迹。都这么大肚子了，居然只怀了三胞胎。`);
						} else {
							r.push(`你希望你的三胞胎正享受在你感觉像是被强行塞入体内的池子里的游动。`);
						}
					} else {
						r.push(`你感觉自己庞大无比；你的<span class="orange">足月七胞胎</span>让你作为蜂巢都市主人的生活非常艰难。`);
					}
				} else if (PC.pregType === 1) {
					r.push(`你的子宫里怀着一个巨大无比的孩子。从它给你身体带来的不适程度，你能感受到它有多大、多重。至少你不用把它生出来，因为那在物理上是不可能的。`);
				} else if (PC.pregType === 2) {
					r.push(`你的子宫里怀着一对极其巨大的孩子。从它们给你身体带来的不适程度，你能感觉到它们有多么巨大沉重。至少你不用把其中任何一个生下来，因为这在生理上是不可能的。`);
				} else if (PC.pregType === 3) {
					if (WombGetFetalSizeSum(PC) < 105000) {
						if (PC.skill.medicine >= 45 || V.pregnancyMonitoringUpgrade === 1) {
							r.push(`你的羊水还没破真是个奇迹；你的三胞胎被如此多的羊水包围着，哪怕最轻微的碰撞都可能引发一场洪水。`);
						} else {
							r.push(`你感觉自己像一张灌得过满的水床。你确信有一对婴儿在你体内游动，但你胀得像一个怀了四胞胎的${girlP}。`);
						}
					} else {
						r.push(`你的子宫里怀着三个极其巨大的孩子。从它们给你身体带来的不适程度，你能感觉到它们有多么巨大沉重。至少你不用把其中任何一个生下来，因为这在生理上是不可能的。`);
					}
				} else if (PC.pregType === 4) {
					r.push(`Your womb is laden with a quartet of massive children. They're heavy and rest uncomfortably inside you; 你根本不可能生下一个这样的怪物，更别说四个了。`);
				} else if (PC.pregType === 5) {
					r.push(`Your womb is laden with a quintet of oversized babies. They're heavy and situated uncomfortably inside you; 你根本不可能生下一个这样的怪物，更别说生下它之后再挤出另外四个了。`);
				} else if (PC.pregType === 6) {
					r.push(`Your womb is laden with a sextet of oversized babies. They're heavy and situated uncomfortably inside you; 你根本不可能生下一个这样的怪物，更别说在它之后再生出另外五个了。`);
				}
				if (PC.geneMods.rapidCellGrowth === 1) {
					r.push(`检查你的全身可能得费点功夫，但你的皮肤上没有任何妊娠纹。`);
				} else if (PC.belly <= (PC.pregAdaptation * 1000)) {
					r.push(`得益于那些乳霜和你天生容易怀孕的倾向，你广阔的皮肤上连一条妊娠纹都没有。`);
				} else {
					r.push(`为了在整个隆起处防止妊娠纹而涂抹的大量乳霜，让那里泛着微微的光泽。`);
				}
			} else {
				r.push(`<span class="orange">看起来像是一个因足月七胞胎而鼓起的孕肚`);
				if (PC.weight > 190) {
					r.push(r.pop() + `.</span> 鉴于你胖得如此惊人，你腹部上端的紧实感和它晃动时的分量，是唯一能明显说明有什么东西正把它向外撑出的迹象。`);
				} else if (PC.physicalAge <= 12) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，淫荡地压过你可怜瘦小的身躯。`);
				} else if (PC.height < 150) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你可怜瘦小的身躯。`);
				} else {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你的身躯。`);
				}
			}
			r.push(stackedInflation());
			r.push(`你相当确定自己身上有些地方再也够不着了；有奴隶真好。`);
		} else if (PC.belly >= 90000) {
			if (PC.bellyPreg > 0) {
				r.push(`你孕肚那<span class="orange">巨大的隆起`);
				if (PC.weight > 190) {
					r.push(r.pop() + `.</span> 鉴于你如此肥胖，腹部上方的紧实感是唯一明显表明你怀孕的迹象。`);
				} else if (PC.physicalAge <= 12) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，淫荡地压过你可怜瘦小的身躯。`);
				} else if (PC.height < 150) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你可怜瘦小的身躯。`);
				} else {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你的身躯。`);
				}
				if (PC.preg < 40) {
					r.push(`考虑到你长得这么快，里面显然挤着不止六个。`);
				} else if (PC.preg < 42) {
					r.push(`你感觉自己庞大无比；你的<span class="orange">足月六胞胎</span>让你作为蜂巢都市主人的生活非常艰难。`);
				} else if (PC.pregType === 1) {
					r.push(`你的子宫里怀着一个巨大无比的孩子。从它给你身体带来的不适程度，你能感受到它有多大、多重。至少你不用把它生出来，因为那在物理上是不可能的。`);
				} else if (PC.pregType === 2) {
					r.push(`你的子宫里怀着一对极其巨大的孩子。从它们给你身体带来的不适程度，你能感觉到它们有多么巨大沉重。至少你不用把其中任何一个生下来，因为这在生理上是不可能的。`);
				} else if (PC.pregType === 3) {
					r.push(`Your womb is laden with a trio of massive children. They're heavy and rest uncomfortably inside you; 你根本不可能生下一个这样的怪物，更别说三个了。`);
				} else if (PC.pregType === 4) {
					r.push(`Your womb is laden with a quartet of massive children. They're heavy and situated uncomfortably inside you; 你绝无可能生下一个这样的庞然大物，更不用说在生下它之后再挤出另外三个了。`);
				} else if (PC.pregType === 5) {
					r.push(`Your womb is laden with a quintet of oversized babies. They're heavy and situated uncomfortably inside you; 你根本不可能生下一个这样的怪物，更别说生下它之后再挤出另外四个了。`);
				}
				if (PC.geneMods.rapidCellGrowth === 1) {
					r.push(`检查你的全身可能得费点功夫，但你的皮肤上没有任何妊娠纹。`);
				} else if (PC.belly <= (PC.pregAdaptation * 1000)) {
					r.push(`得益于那些乳霜和你天生容易怀孕的倾向，你广阔的皮肤上连一条妊娠纹都没有。`);
				} else {
					r.push(`为了在整个隆起处防止妊娠纹而涂抹的大量乳霜，让那里泛着微微的光泽。`);
				}
			} else {
				r.push(`<span class="orange">看起来像是一个因足月六胞胎而鼓起的孕肚`);
				if (PC.weight > 190) {
					r.push(r.pop() + `.</span> 鉴于你胖得如此惊人，你腹部上端的紧实感和它晃动时的分量，是唯一能明显说明有什么东西正把它向外撑出的迹象。`);
				} else if (PC.physicalAge <= 12) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，淫荡地压过你可怜瘦小的身躯。`);
				} else if (PC.height < 150) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你可怜瘦小的身躯。`);
				} else {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你的身躯。`);
				}
			}
			r.push(stackedInflation());
			r.push(`你相当确定自己身上有些地方再也够不着了；有奴隶真好。`);
		} else if (PC.belly >= 75000) {
			if (PC.bellyPreg > 0) {
				r.push(`你孕肚那<span class="orange">巨大的隆起`);
				if (PC.weight > 190) {
					r.push(r.pop() + `.</span> 鉴于你如此肥胖，腹部上方的紧实感是唯一明显表明你怀孕的迹象。`);
				} else if (PC.physicalAge <= 12) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，淫荡地压过你可怜瘦小的身躯。`);
				} else if (PC.height < 150) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你可怜瘦小的身躯。`);
				} else {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你的身躯。`);
				}
				if (PC.preg < 40) {
					if (PC.pregType === 3) {
						if (PC.skill.medicine >= 45 || V.pregnancyMonitoringUpgrade === 1) {
							r.push(`你的羊水还没破真是个奇迹；你的三胞胎被如此多的羊水包围着，哪怕最轻微的碰撞都可能引发一场洪水。`);
						} else {
							r.push(`你感觉自己像一张灌得过满的水床。你确信有三个婴儿在你体内游动，但你胀得像一个怀了五胞胎的${girlP}。`);
						}
					} else {
						r.push(`考虑到你肚子长得这么快，里面显然挤着不止五个。`);
					}
				} else if (PC.preg < 42) {
					if (PC.pregType === 3) {
						if (PC.skill.medicine >= 45 || V.pregnancyMonitoringUpgrade === 1) {
							r.push(`你的羊水还没破真是个奇迹；你的三胞胎被如此多的羊水包围着，哪怕最轻微的碰撞都可能引发一场洪水。`);
						} else {
							r.push(`你感觉自己像个快要撑爆的水气球。你确信体内有三个婴儿，但你肿得像怀了四胞胎的${girlP}。`);
						}
					} else {
						r.push(`你感觉自己庞大无比；你的<span class="orange">足月五胞胎</span>让你作为蜂巢都市主人的生活非常艰难。`);
					}
				} else if (PC.pregType === 1) {
					r.push(`你的子宫里怀着一个巨大无比的孩子。从它给你身体带来的不适程度，你能感受到它有多大、多重。至少你不用把它生出来，因为那在物理上是不可能的。`);
				} else if (PC.pregType === 2) {
					r.push(`你的子宫里怀着一对无比巨大的孩子。他们重得令人疼痛，在你体内很不舒服地挤着；这样的怪物绝不可能在不把你撕裂的情况下通过你的身体，但至少它能为它的兄弟姐妹清出道路。`);
				} else if (PC.pregType === 3) {
					r.push(`Your womb is laden with a trio of massive children. They're heavy and rest uncomfortably inside you; 你根本不可能生下一个这样的怪物，更别说三个了。`);
				} else if (PC.pregType === 4) {
					r.push(`Your womb is laden with a quartet of oversized babies. They're heavy and situated uncomfortably inside you; 你绝无可能生下一个这样的庞然大物，更不用说在生下它之后再挤出另外三个了。`);
				}
				if (PC.geneMods.rapidCellGrowth === 1) {
					r.push(`检查你的全身可能得费点功夫，但你的皮肤上没有任何妊娠纹。`);
				} else if (PC.belly <= (PC.pregAdaptation * 1000)) {
					r.push(`得益于那些乳霜和你天生容易怀孕的倾向，你广阔的皮肤上连一条妊娠纹都没有。`);
				} else {
					r.push(`为了在整个隆起处防止妊娠纹而涂抹的大量乳霜，让那里泛着微微的光泽。`);
				}
			} else {
				r.push(`<span class="orange">看起来像是一个因足月五胞胎而鼓起的孕肚`);
				if (PC.weight > 190) {
					r.push(r.pop() + `.</span> 鉴于你胖得如此惊人，你腹部上端的紧实感和它晃动时的分量，是唯一能明显说明有什么东西正把它向外撑出的迹象。`);
				} else if (PC.physicalAge <= 12) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，淫荡地压过你可怜瘦小的身躯。`);
				} else if (PC.height < 150) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你可怜瘦小的身躯。`);
				} else {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你的身躯。`);
				}
			}
			r.push(stackedInflation());
			r.push(`要够到全部已经开始颇具挑战了。`);
		} else if (PC.belly >= 60000) {
			if (PC.bellyPreg > 0) {
				r.push(`你孕肚那<span class="orange">巨大的隆起`);
				if (PC.weight > 190) {
					r.push(r.pop() + `.</span> 鉴于你如此肥胖，腹部上方的紧实感是唯一明显表明你怀孕的迹象。`);
				} else if (PC.physicalAge <= 12) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，淫荡地压过你可怜瘦小的身躯。`);
				} else if (PC.height < 150) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你可怜瘦小的身躯。`);
				} else {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你的身躯。`);
				}
				if (PC.preg < 40) {
					if (PC.pregType === 3) {
						if (PC.skill.medicine >= 45 || V.pregnancyMonitoringUpgrade === 1) {
							r.push(`你的子宫因过量羊水而极度膨胀，掩盖了你其实只怀了三胞胎的事实。`);
						} else {
							r.push(`你的肚子感觉怪怪的，有点软糊糊的，好像里面更多是液体而不是婴儿之类的。你很确定怀的是三胞胎，所以还有别的情况。`);
						}
					} else {
						r.push(`考虑到你长得这么快，里面显然塞着不止四个。`);
					}
				} else if (PC.preg < 42) {
					if (PC.pregType === 2) {
						if (PC.skill.medicine >= 45 || V.pregnancyMonitoringUpgrade === 1) {
							r.push(`你的羊水还没破真是个奇迹；你的双胞胎被如此多的羊水包围着，哪怕最轻微的碰撞都可能引发一场洪水。`);
						} else {
							r.push(`你感觉自己像一张灌得过满的水床。你确信有一对婴儿在你体内游动，但你胀得像一个怀了四胞胎的${girlP}。`);
						}
					} else if (PC.pregType === 3) {
						if (PC.skill.medicine >= 45 || V.pregnancyMonitoringUpgrade === 1) {
							r.push(`你的羊水还没破真是个奇迹；你的三胞胎被如此多的羊水包围着，哪怕最轻微的碰撞都可能引发一场洪水。`);
						} else {
							r.push(`你感觉自己像个快要撑爆的水气球。你确信体内有三个婴儿，但你肿得像怀了四胞胎的${girlP}。`);
						}
					} else {
						r.push(`你感觉自己庞大无比；你的<span class="orange">足月四胞胎</span>让你作为蜂巢都市主人的生活非常艰难。`);
					}
				} else if (PC.pregType === 1) {
					r.push(`你的子宫里怀着一个硕大无比的孩子。它沉重得令人疼痛，别扭地压在你体内；这样的庞然大物绝不可能通过产道而不把你撕裂。`);
				} else if (PC.pregType === 2) {
					r.push(`Your womb is laden with a pair of massive children. They're heavy and rest uncomfortably inside you; 你绝无可能生下一个这样的庞然大物，更不用说两个了。`);
				} else if (PC.pregType === 3) {
					r.push(`Your womb is laden with a trio of oversized babies. They're heavy and situated uncomfortably inside you; 你根本不可能生下一个这样的巨婴，更别说之后再生出另外两个了。`);
				}
			} else {
				r.push(`<span class="orange">看起来像是一个因足月四胞胎而鼓起的孕肚`);
				if (PC.weight > 190) {
					r.push(r.pop() + `.</span> 鉴于你胖得如此惊人，你腹部上端的紧实感和它晃动时的分量，是唯一能明显说明有什么东西正把它向外撑出的迹象。`);
				} else if (PC.physicalAge <= 12) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，淫荡地压过你可怜瘦小的身躯。`);
				} else if (PC.height < 150) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你可怜瘦小的身躯。`);
				} else {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你的身躯。`);
				}
			}
			r.push(stackedInflation());
			r.push(`幸好镜子够宽，否则你很难看清自己的全部。`);
		} else if (PC.belly >= 45000) {
			if (PC.bellyPreg > 0) {
				r.push(`你孕肚那<span class="orange">巨大的隆起`);
				if (PC.weight > 190) {
					r.push(r.pop() + `.</span> 鉴于你如此肥胖，腹部上方的紧实感是唯一明显表明你怀孕的迹象。`);
				} else if (PC.physicalAge <= 12) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，淫荡地压过你可怜瘦小的身躯。`);
				} else if (PC.height < 150) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你可怜瘦小的身躯。`);
				} else {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你的身躯。`);
				}
				if (PC.preg < 40) {
					if (PC.pregType === 3) {
						if (PC.skill.medicine >= 45 || V.pregnancyMonitoringUpgrade === 1) {
							r.push(`你的子宫因过量羊水而极度膨胀，掩盖了你其实只怀了三胞胎的事实。`);
						} else {
							r.push(`你的肚子感觉怪怪的，有点软糊糊的，好像里面更多是液体而不是婴儿之类的。你很确定怀的是三胞胎，所以还有别的情况。`);
						}
					} else {
						r.push(`考虑到你长得这么快，里面显然塞着不止三个。`);
					}
				} else if (PC.preg < 42) {
					if (PC.pregType === 2) {
						if (PC.skill.medicine >= 45 || V.pregnancyMonitoringUpgrade === 1) {
							r.push(`你的羊水还没破真是个奇迹；你的双胞胎被如此多的羊水包围着，哪怕最轻微的碰撞都可能引发一场洪水。`);
						} else {
							r.push(`你感觉自己像个快要撑爆的水气球。你确信体内有一对婴儿，但你肿得像怀了三胞胎的${girlP}。`);
						}
					} else {
						r.push(`你感觉自己庞大无比；你的<span class="orange">足月三胞胎</span>让你作为蜂巢都市主人的生活非常艰难。`);
					}
				} else if (PC.pregType === 1) {
					r.push(`你的子宫里怀着一个巨大无比的孩子。它非常沉重，不舒服地压在你体内；你根本不可能生下这样的怪物。`);
				} else if (PC.pregType === 2) {
					r.push(`Your womb is laden with a pair of massive children. They're heavy and situated uncomfortably inside you; 你绝无可能生下一个这样的庞然大物，更不用说两个了。`);
				}
			} else {
				r.push(`<span class="orange">看起来像是一个因足月三胞胎而鼓起的孕肚`);
				if (PC.weight > 190) {
					r.push(r.pop() + `.</span>考虑到你胖得如此厉害，肚子顶部的硬度是唯一明显的迹象，表明有东西正把它向外顶出。`);
				} else if (PC.physicalAge <= 12) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，淫荡地压过你可怜瘦小的身躯。`);
				} else if (PC.height < 150) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你可怜瘦小的身躯。`);
				} else {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你的身躯。`);
				}
			}
			r.push(stackedInflation());
			r.push(`幸好镜子够宽，否则你很难看清自己的全部。`);
		} else if (PC.belly >= 30000) {
			if (PC.bellyPreg > 0) {
				r.push(`你孕肚那<span class="orange">巨大的隆起`);
				if (PC.weight > 190) {
					r.push(r.pop() + `.</span> 鉴于你如此肥胖，腹部上方的紧实感是唯一明显表明你怀孕的迹象。`);
				} else if (PC.physicalAge <= 12) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，淫荡地压过你可怜瘦小的身躯。`);
				} else if (PC.height < 150) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你可怜瘦小的身躯。`);
				} else {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你的身躯。`);
				}
				if (PC.preg < 40) {
					r.push(`考虑到你增长得如此之快，里面显然不止两个。`);
				} else if (PC.preg < 42) {
					if (PC.pregType === 1) {
						if (PC.skill.medicine >= 45 || V.pregnancyMonitoringUpgrade === 1) {
							r.push(`虽然你看起来随时都会生出一对双胞胎，但里面其实只有一个；你子宫的其余部分装满了多得离谱的羊水。`);
						} else {
							r.push(`你觉得自己像个快要撑破的水气球。你看起来像是要生双胞胎了，但你很确定肚子里只有一个。`);
						}
					} else {
						r.push(`你感觉自己庞大无比；你的<span class="orange">足月双胞胎</span>让你作为蜂巢都市主人的生活非常艰难。`);
					}
				} else if (PC.pregType === 1) {
					if (WombGetFetalSizeSum(PC) < 30000) {
						if (PC.skill.medicine >= 45 || V.pregnancyMonitoringUpgrade === 1) {
							r.push(`你感觉自己简直要胀破了；你孩子周围的羊水太多了，你的羊水随时可能破裂。`);
						} else {
							r.push(`你觉得自己像个快要撑破的水气球。你确信自己怀着孩子，尽管你的羊水即将决堤，淹没周围的一切。`);
						}
					} else {
						r.push(`你的子宫里怀着一个巨大无比的孩子。它沉甸甸地压在你体内，很不舒服；你绝无可能生下这样的怪物。`);
					}
				}
			} else {
				r.push(`<span class="orange">看起来像是一个因足月双胞胎而鼓起的孕肚`);
				if (PC.weight > 190) {
					r.push(r.pop() + `.</span> 鉴于你如此肥胖，腹部上方的紧实感是唯一明显表明有异样的迹象。`);
				} else if (PC.physicalAge <= 12) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，淫荡地压过你可怜瘦小的身躯。`);
				} else if (PC.height < 150) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你可怜瘦小的身躯。`);
				} else {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你的身躯。`);
				}
			}
			r.push(stackedInflation());
			r.push(`你得来回挪动才能看清全貌。`);
		} else if (PC.belly >= 15000) {
			if (PC.bellyPreg > 0) {
				r.push(`你孕肚那<span class="orange">巨大的隆起`);
				if (PC.weight > 190) {
					r.push(r.pop() + `.</span> 鉴于你如此肥胖，腹部上方的紧实感是唯一明显表明你怀孕的迹象。`);
				} else if (PC.physicalAge <= 12) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，淫荡地压过你可怜瘦小的身躯。`);
				} else if (PC.height < 150) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你可怜瘦小的身躯。`);
				} else {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你的身躯。`);
				}
				if (PC.preg < 33) {
					if (WombGetFetalSizeSum(PC) < 15000 && PC.pregType === 1) {
						if (PC.skill.medicine >= 45 || V.pregnancyMonitoringUpgrade === 1) {
							r.push(`虽然你看起来随时都可能倒下，但里面只有一个；你子宫的其余部分充满了异常量的羊水。`);
						} else {
							r.push(`你的肚子感觉怪怪的，有点软糊糊的，好像里面更多是液体而不是婴儿之类的。尽管你长得这么快，你很确定自己只怀了一个。`);
						}
					} else {
						r.push(`考虑到你增长得如此之快，里面显然不止一个。`);
					}
				} else {
					r.push(`你感觉自己庞大无比；你的<span class="orange">足月孕肚</span>让你作为蜂巢都市主人的生活非常艰难。`);
				}
			} else {
				r.push(`<span class="orange">看起来像是足月孕肚的隆起`);
				if (PC.weight > 190) {
					r.push(r.pop() + `.</span> 鉴于你如此肥胖，腹部上方的紧实感是唯一明显表明有异样的迹象。`);
				} else if (PC.physicalAge <= 12) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，淫荡地压过你可怜瘦小的身躯。`);
				} else if (PC.height < 150) {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你可怜瘦小的身躯。`);
				} else {
					r.push(r.pop() + `;</span> 它鼓胀紧绷得像一面鼓，压过你的身躯。`);
				}
			}
			r.push(stackedInflation());
			r.push(`你得稍微前后挪动一下才能看清整个东西。`);
		} else if (PC.belly >= 10000) { // player inflation stops here (for now at least)
			if (isBellyFluidLargest) {
				r.push(`一<span class="orange">满箱${PC.inflationType}。</span>`);
				if (PC.weight > 160) {
					r.push(`鉴于您如此肥胖，很难看出您已经塞得满满当当。`);
				} else if (PC.physicalAge <= 12) {
					r.push(`如此巨大、紧绷如鼓的肚子完全占据了你可怜的小身架。`);
				} else if (PC.height < 150) {
					r.push(`如此巨大、绷得像鼓一样的肚子，简直主宰了你娇小的身躯。`);
				} else {
					r.push(`如此巨大、绷得像鼓一样的肚子让人很难移开视线，尤其是它还发出各种声响。`);
				}
			} else if (PC.bellyPreg > 0) {
				r.push(`一个<span class="orange">巨大孕肚</span>`);
				if (PC.weight > 130) {
					r.push(`覆盖着一层厚脂肪。只有触摸时，你才能感觉到下方藏着孕育婴儿的子宫那明显的坚实感。`);
				} else if (PC.physicalAge <= 12) {
					r.push(`那放荡地支配着你可怜的小身板。`);
				} else if (PC.height < 150) {
					r.push(`支配着你娇小的身体。`);
				} else {
					r.push(`主宰你身躯的。`);
				}
				if (PC.preg < 20) {
					r.push(`考虑到你在短短几个月内就膨胀得如此巨大，担心自己还会长到多大是很合理的。`);
				} else if (PC.preg < 30) {
					r.push(`考虑到你增长得如此之快，里面显然不止一个。`);
				}
				r.push(stackedInflation());
				if (PC.belly >= 12000) {
					r.push(`你勉强能用胳膊${hasBothArms(PC) ? "s" : ""}环住它，而当你这么做时，你凸出的肚脐让你想起烤箱里的面包${PC.pregType ? "s" : ""}。`);
				} else {
					r.push(`找到合身的衣服正变成每周的煎熬。`);
				}
			} else {
				r.push(`<span class="orange">看起来像是巨大的孕肚</span>`);
				if (PC.weight > 130) {
					r.push(`覆着一层厚厚的脂肪。只有触摸时，你才能感觉到隐藏其下植入物的那种明显硬度。`);
				} else if (PC.physicalAge <= 12) {
					r.push(`那放荡地支配着你可怜的小身板。`);
				} else if (PC.height < 150) {
					r.push(`支配着你娇小的身体。`);
				} else {
					r.push(`主宰你身躯的。`);
				}
				r.push(stackedInflation());
				if (PC.belly >= 12000) {
					r.push(`你几乎无法用手臂${hasBothArms(PC) ? "s" : ""}环抱住它，而当你这么做时，凸出的肚脐提醒你，你对自己的身体做了多大的改变。`);
				} else {
					r.push(`找到能妥善贴合你的植入物的衣物正变成每周一次的折磨。`);
				}
			}
		} else if (PC.belly >= 7000) {
			if (isBellyFluidLargest) {
				r.push(`一个被${PC.inflationType}塞得满满的肚子`);
				if (PC.weight > 130) {
					r.push(r.pop() + `.</span> 瞧你这么胖，还真难看出差别。`);
				} else if (PC.physicalAge <= 12) {
					r.push(r.pop() + `;</span> 在你娇小的身材上很显眼，而且常常碍手碍脚。`);
				} else if (PC.height < 150) {
					r.push(r.pop() + `;</span> 在你小巧的身材上很显眼，而且常常碍手碍脚。`);
				} else {
					r.push(r.pop() + `.</span>`);
				}
			} else if (PC.bellyPreg > 0) {
				r.push(`一个<span class="orange">因怀孕而隆起的肚子`);
				if (PC.weight > 130) {
					r.push(r.pop() + `。</span>鉴于你这么胖，乍一看很难看出来。`);
				} else if (PC.physicalAge <= 12) {
					r.push(r.pop() + `;</span> 它在你娇小的身架上十分惹眼，并开始给日常事务添麻烦。`);
				} else if (PC.height < 150) {
					r.push(r.pop() + `;</span> 它在你纤小的身架上十分惹眼，并开始给日常事务添麻烦。`);
				} else {
					r.push(`</span>，正开始让你的日常事务变得复杂。`);
				}
				r.push(stackedInflation());
			} else {
				r.push(`一个<span class="orange">孕妇般的肚子`);
				if (PC.weight > 130) {
					r.push(r.pop() + `。</span>鉴于你这么胖，在大多数人看来那只是个大肚子。`);
				} else if (PC.physicalAge <= 12) {
					r.push(r.pop() + `;</span> 它在你娇小的身架上十分惹眼，并开始给日常事务添麻烦。`);
				} else if (PC.height < 150) {
					r.push(r.pop() + `;</span> 它在你纤小的身架上十分惹眼，并开始给日常事务添麻烦。`);
				} else {
					r.push(`</span>，正开始让你的日常事务变得复杂。`);
				}
				r.push(stackedInflation());
			}
		} else if (PC.belly >= 5000) {
			if (isBellyFluidLargest) {
				r.push(`填满${PC.inflationType}的肚子`);
				if (PC.weight > 130) {
					r.push(r.pop() + `.</span> 瞧你这么胖，还真难看出差别。`);
				} else if (PC.physicalAge <= 12) {
					r.push(r.pop() + `;</span> 在你娇小的身材上很显眼，而且常常碍手碍脚。`);
				} else if (PC.height < 150) {
					r.push(r.pop() + `;</span> 在你小巧的身材上很显眼，而且常常碍手碍脚。`);
				} else {
					r.push(r.pop() + `.</span>`);
				}
			} else if (PC.bellyPreg > 0) {
				r.push(`一个<span class="orange">因怀孕而隆起的肚子`);
				if (PC.weight > 130) {
					r.push(r.pop() + `。</span>鉴于你这么胖，乍一看很难看出来。`);
				} else if (PC.physicalAge <= 12) {
					r.push(r.pop() + `;</span> 它在你娇小的身架上十分惹眼，并开始妨碍你的性事和生意。`);
				} else if (PC.height < 150) {
					r.push(r.pop() + `;</span> 它在你纤小的身架上十分惹眼，并开始妨碍你的性事和生意。`);
				} else {
					r.push(`</span> 这开始在性生活与生意上妨碍你了。`);
				}
				r.push(stackedInflation());
			} else {
				r.push(`一个<span class="orange">孕妇般的肚子`);
				if (PC.weight > 130) {
					r.push(r.pop() + `。</span>鉴于你这么胖，在大多数人看来那只是个大肚子。`);
				} else if (PC.physicalAge <= 12) {
					r.push(r.pop() + `;</span> 它在你娇小的身架上十分惹眼，并会妨碍你的性事和生意。`);
				} else if (PC.height < 150) {
					r.push(r.pop() + `;</span> 在你娇小的身架上十分惹眼，在性爱和商务场合都会碍事。`);
				} else {
					r.push(`</span>，会妨碍你的性事与生意。`);
				}
				r.push(stackedInflation());
			}
		} else if (PC.belly >= 1500) {
			if (isBellyFluidLargest) {
				r.push(`你的<span class="orange">腹部因${PC.inflationType}而明显肿胀`);
				if (PC.bellySag > Math.trunc(PC.belly / 100)) {
					r.push(r.pop() + `,</span> 但它的伸展程度如此灾难性，以至于很难在松垮的皮肤下分辨出来。`);
				} else {
					if (PC.weight > 95) {
						r.push(r.pop() + `,</span> 但上面覆盖了太多脂肪，很难看出。`);
					} else if (PC.physicalAge <= 12) {
						r.push(r.pop() + `;</span> 在你年轻的身形上显得格外巨大。`);
					} else if (PC.height < 150) {
						r.push(r.pop() + `;</span> 在你娇小的身架上显得格外巨大。`);
					} else if (PC.weight < -10) {
						r.push(r.pop() + `;</span> 它明显地从你纤瘦的身形上凸出来。`);
					} else {
						r.push(r.pop() + `,</span> 呈现出明显的弧度。`);
					}
				}
			} else if (PC.bellyPreg > 0) {
				r.push(`<span class="orange">明显的孕肚`);
				if (PC.bellySag > Math.trunc(PC.belly / 100)) {
					r.push(r.pop() + `,</span> 但它的伸展程度如此灾难性，以至于很难在松垮的皮肤下分辨出来。`);
				} else {
					if (PC.weight > 95) {
						r.push(r.pop() + `,</span> 但上面覆盖了太多脂肪，很难看出。`);
					} else if (PC.physicalAge <= 12) {
						r.push(`</span>，在你年轻的身躯上格外显眼。`);
					} else if (PC.height < 150) {
						r.push(`</span>，在你娇小的身架上格外显眼。`);
					} else if (PC.weight < -10) {
						r.push(`</span>从你瘦削的身形中明显凸出。`);
					} else {
						r.push(r.pop() + `;</span> 它已经大到藏不住了。`);
					}
				}
			} else {
				r.push(`你的<span class="orange">假孕肚`);
				if (PC.bellySag > Math.trunc(PC.belly / 100)) {
					r.push(r.pop() + `,</span> 但它的伸展程度如此灾难性，以至于很难在松垮的皮肤下分辨出来。`);
				} else {
					if (PC.weight > 95) {
						r.push(r.pop() + `;</span> 不过被这么多脂肪盖着，倒是不太明显。`);
					} else if (PC.physicalAge <= 12) {
						r.push(`</span>从你年轻的身躯中明显凸出。`);
					} else if (PC.height < 150) {
						r.push(`</span>从你娇小的身架上明显凸出。`);
					} else if (PC.weight < -10) {
						r.push(`</span>从你瘦削的身形中明显凸出。`);
					} else {
						r.push(r.pop() + `;</span> 它足够大，已经藏不住了。`);
					}
				}
			}
			if (PC.bellySag > 0) {
				r.push(`你的肚子现在没那么松弛下垂了，因为它 ${(PC.bellyPreg > 0) ? "has" : "is"} 被填得如此饱满。`);
			}
		} else if (PC.belly >= 500) {
			if (isBellyFluidLargest) {
				r.push(`你的<span class="orange">腹部因${PC.inflationType}而胀得厉害`);
			} else if (PC.bellyPreg > 0) {
				r.push(`你的<span class="orange">腹部因怀孕初期而隆起`);
			} else {
				r.push(`你的<span class="orange">腹部因植入物而隆起`);
			}
			if (PC.bellySag > Math.trunc(PC.belly / 100)) {
				r.push(r.pop() + `,</span> 但因为被拉得很长，很难判断。`);
			} else {
				if (PC.weight > 95) {
					r.push(r.pop() + `,</span> 但上面覆盖了太多脂肪，几乎无法判断。`);
				} else if (PC.physicalAge <= 12) {
					r.push(`;</span> 在你年轻的体型上，这一点再明显不过了。`);
				} else if (PC.weight < -10) {
					r.push(`;</span> 在你纤细的体型上，这一点非常明显。`);
				} else {
					r.push(r.pop() + `,</span> but it's not very obvious.`);
				}
				if (PC.bellySag > 0) {
					r.push(`你的肚子现在丰满了一些，不再那么松弛下垂。`);
				}
			}
		} else if (PC.belly >= 250) {
			if (isBellyFluidLargest) {
				r.push(`你的<span class="orange">肚子因${PC.inflationType}而鼓胀`);
			} else if (PC.bellyPreg > 0) {
				r.push(`你的<span class="orange">下腹开始凸出`);
			} else {
				r.push(`你的<span class="orange">小腹凸出`);
			}
			if (PC.bellySag > Math.trunc(PC.belly / 100)) {
				r.push(r.pop() + `,</span> 但鉴于它被拉伸得如此之长，几乎难以辨认。`);
				if (PC.bellyPreg > 0) {
					r.push(`尽管如此，你肯定还是怀孕了。`);
				}
			} else {
				if (PC.weight > 95) {
					r.push(r.pop() + `,</span> 但上面覆盖了太多脂肪，几乎无法判断。`);
				} else if (PC.physicalAge <= 12) {
					r.push(`;</span> 在你年轻的体型上，这一点再明显不过了。`);
				} else if (PC.weight < -10) {
					r.push(`;</span> 在你纤细的体型上，这一点非常明显。`);
				} else {
					r.push(r.pop() + `,</span> but it's not very obvious.`);
				}
				if (PC.bellyPreg > 0) {
					r.push(`你肯定怀孕了。`);
				}
				if (PC.bellySag > 0) {
					r.push(`你的肚子现在丰满了一些，不再那么松弛下垂。`);
				}
			}
		} else if (PC.belly >= 100) {
			r.push(`你的<span class="orange">肚子有点`);
			if (isBellyFluidLargest) {
				r.push(`因${PC.inflationType}而胀大`);
			} else if (PC.bellyPreg > 0) {
				r.push(`swollen`);
			} else {
				r.push(`bloated`);
			}
			if (PC.bellySag > Math.trunc(PC.belly / 100)) {
				r.push(r.pop() + `,</span> 但鉴于它被拉伸得如此之长，几乎难以辨认。`);
				if (PC.bellyPreg > 0) {
					r.push(`除了这一变化之外，你还停了月经，所以很可能你怀孕了。`);
				}
			} else {
				if (PC.weight > 95) {
					r.push(r.pop() + `,</span> 但上面覆盖了太多脂肪，几乎无法判断。`);
				} else if (PC.physicalAge <= 12) {
					r.push(`</span>，在你年轻的身躯上显得格外分明。`);
				} else if (PC.weight < -10) {
					r.push(`</span>，在你瘦削的身架上非常明显。`);
				} else {
					r.push(r.pop() + `,</span> but not very obvious.`);
				}
				if (PC.bellyPreg > 0) {
					r.push(`既然除了这一变化之外，你还停经了，那你多半是怀孕了。`);
				}
				if (PC.bellySag > 0) {
					r.push(`你的肚子现在丰满了一些，不再那么松弛下垂。`);
				}
			}
		} else if (PC.bellySagPreg > 20) {
			r.push(`your`);
			if (PC.geneMods.rapidCellGrowth !== 1) {
				r.push(`stretch mark streaked`);
			} else {
				r.push(`overstretched`);
			}
			r.push(`肚子被这么多孩子撑了这么久，如今松垂到了膝盖。`);
		} else if (PC.bellySag > 20) {
			r.push(`your`);
			if (PC.geneMods.rapidCellGrowth !== 1) {
				r.push(`stretch mark streaked`);
			} else {
				r.push(`overstretched`);
			}
			r.push(`肚子在长时间过度拉伸后下垂到你的膝盖。`);
		} else if (PC.weight > 190) {
			if (PC.muscles > 95) {
				r.push(`你巨大的腹肌淹没在铺天盖地的肥肉海洋中；你胖得如此厉害，连肚脐也深陷在某一层褶皱里不见了。多道粗厚的赘肉沿着腹部两侧一直延伸到松弛的后背。`);
			} else if (PC.muscles > 30) {
				r.push(`你的腹肌淹没在铺天盖地的赘肉海洋中；你胖得离谱，连肚脐也深陷在某一层肉褶里不见了。多道粗厚的肉卷沿着腹部两侧一直绕到你松弛的背上。`);
			} else {
				r.push(`你极大一部分体重向外鼓出；你胖得如此厉害，肚脐深陷在某一层赘肉里。多道粗厚的肉褶沿着腹部两侧一直绕到你松弛的背上。`);
			}
			if (PC.bellySag >= 1) {
				r.push(`你极其肥胖的肚子垂了下来`);
				if (PC.bellySag >= 10) {
					r.push(`considerably`);
				}
				r.push(`在${bellySagType}之后，不过大多数人看不出来，因为它一直因压垮人的重量和庞大体积而下垂。`);
			}
		} else if (PC.weight > 160) {
			if (PC.muscles > 95) {
				r.push(`你巨大的腹肌被一层格外厚的脂肪遮蔽；你肥胖得如此厉害，肚脐深埋在一道褶皱里。这只是沿着腹部两侧一直绕到松弛背部的几道厚厚肉褶之一。`);
			} else if (PC.muscles > 30) {
				r.push(`你的腹肌被你巨大而柔软的肚子遮住了；你胖得厉害，肚脐深深埋在层层赘肉之中。这只是沿着腹部两侧一直绕到你松弛后背的几道厚实肉褶之一。`);
			} else {
				r.push(`你巨量的体重向外鼓胀；你胖得如此厉害，肚脐深陷在某一层赘肉里。这只是沿着腹部两侧一直延伸到松弛后背的几道厚实肉褶之一。`);
			}
			if (PC.bellySag >= 1) {
				r.push(`你极其肥大的肚子下垂着`);
				if (PC.bellySag >= 10) {
					r.push(`considerably`);
				}
				r.push(`在${bellySagType}之后，但大多数人分辨不出来，因为它因尺寸和重量总是垂得很低。`);
			}
		} else if (PC.weight > 130) {
			if (PC.muscles > 95) {
				r.push(`你巨大的腹肌被一层厚厚的脂肪遮住了。事实上，你胖得连肚脐都埋进了腹部的一道褶皱里，那道褶皱从肚脐一直绕到你的背后。`);
			} else if (PC.muscles > 30) {
				r.push(`你的腹肌被巨大而柔软的肚子遮住了；你胖得有一道厚厚的肉褶从后背一直延伸到肚脐。`);
			} else {
				r.push(`你大部分体重都集中在这里；你太胖了，一道厚厚的褶皱从后背一直延伸到肚脐。`);
			}
			if (PC.bellySag >= 1) {
				r.push(`你又大又肥的肚子下垂着`);
				if (PC.bellySag >= 10) {
					r.push(`considerably`);
				}
				r.push(`after ${bellySagType}.`);
			}
		} else if (PC.weight > 95) {
			if (PC.muscles > 95) {
				r.push(`你原本结实的腹肌被厚厚一层脂肪掩盖。事实上，你胖得连肚脐都陷进了肉褶里。`);
			} else if (PC.muscles > 30) {
				r.push(`你的腹肌藏在大而柔软的肚子里；你胖得连肚脐都埋进了腹部褶皱中。`);
			} else {
				r.push(`你大部分体重都集中在这里；你胖得肚脐都陷进腹部褶皱里了。`);
			}
			if (PC.bellySag >= 1) {
				r.push(`你肥胖的肚子下垂着`);
				if (PC.bellySag >= 10) {
					r.push(`considerably`);
				}
				r.push(`after ${bellySagType}.`);
			}
		} else if (PC.weight > 30) {
			if (PC.muscles > 30) {
				r.push(`腹部饱满厚实，但你肌肉足够精壮，腹肌仍然${PC.muscles > 95 ? "clearly" : "subtly"}可见。`);
			} else if (PC.muscles > 5) {
				r.push(`柔软微胖的肚子；不过里面某处还是有腹肌的。`);
			} else {
				r.push(`圆润柔软的肚子。`);
			}
			if (PC.bellySag >= 1) {
				if (PC.muscles > 30) {
					r.push(`They've`);
				} else {
					r.push(`It's`);
				}
				if (PC.bellySag >= 10) {
					r.push(`已被${bellySagType}彻底毁掉了。`);
				} else if (PC.bellySag >= 5) {
					r.push(`已被${bellySagType}彻底撑开。`);
				} else {
					r.push(`不过，已经被${bellySagType}稍微撑大了。`);
				}
			}
		} else if (PC.weight > 10) {
			if (PC.muscles > 30) {
				r.push(`在你肚腩脂肪层下仍隐约可见的撕裂腹肌。`);
			} else if (PC.muscles > 5) {
				r.push(`结实却柔软的腰腹；你紧实的腹肌融入了腹部脂肪中。`);
			} else {
				r.push(`柔软舒适的腹部。`);
			}
			if (PC.bellySag >= 1) {
				if (PC.muscles > 5) {
					r.push(`They've`);
				} else {
					r.push(`It's`);
				}
				if (PC.bellySag >= 10) {
					r.push(`已被${bellySagType}彻底毁掉了。`);
				} else if (PC.bellySag >= 5) {
					r.push(`已被${bellySagType}彻底撑开。`);
				} else {
					r.push(`不过，已经被${bellySagType}稍微撑大了。`);
				}
			}
		} else if (PC.weight >= -10) {
			if (PC.muscles > 30) {
				r.push(`起伏分明的腹肌，每一块都在你腹部皮肤下轮廓清晰。`);
			} else if (PC.muscles > 5) {
				r.push(`线条紧致的腰腹。`);
			} else {
				r.push(`平坦的腹部，只带着一丝柔软。`);
			}
			if (PC.bellySag >= 1) {
				if (PC.bellySag >= 10) {
					r.push(`嗯，是你干的；你的肚子已经被${bellySagType}彻底毁了。`);
				} else if (PC.bellySag >= 5) {
					r.push(`嗯，是你干的；它已经被${bellySagType}完全撑开了。`);
				} else if (PC.bellySag >= 2) {
					r.push(`不过，它仍因${bellySagType}而松弛。`);
				} else {
					r.push(`不过，由于${bellySagType}，它还是有些松弛。`);
				}
			}
		} else if (PC.weight >= -30) {
			if (PC.muscles > 30) {
				if (PC.bellySag >= 1) {
					r.push(`你轮廓分明的腹肌因${bellySagType}而变形拉伸。`);
				} else {
					r.push(`你纤细的腰腹皮肤下，轮廓分明的腹肌清晰可见。`);
				}
			} else if (PC.muscles > 5) {
				if (PC.bellySag >= 10) {
					r.push(`你曾经紧实的腹部因${bellySagType}而明显下垂。`);
				} else if (PC.bellySag >= 5) {
					r.push(`你曾经紧实的肚子因${bellySagType}而松弛下垂。`);
				} else if (PC.bellySag >= 2) {
					r.push(`紧致但因子 ${bellySagType} 而微胀的腹部。`);
				} else if (PC.bellySag >= 1) {
					r.push(`紧实但因子 ${bellySagType} 而略显肿胀的腹部。`);
				} else {
					r.push(`a toned midsection.`);
				}
			} else {
				if (PC.bellySag >= 10) {
					r.push(`你曾经平坦的腹部因${bellySagType}而明显下垂。`);
				} else if (PC.bellySag >= 5) {
					r.push(`你紧致的小腹因${bellySagType}而下垂。`);
				} else if (PC.bellySag >= 2) {
					r.push(`紧致但因子 ${bellySagType} 而微胀的腹部。`);
				} else if (PC.bellySag >= 1) {
					r.push(`紧致但因子 ${bellySagType} 而略微肿胀的腹部。`);
				} else {
					r.push(`纤细的腰腹，毫无赘肉或肌肉线条。`);
				}
			}
		} else {
			if (PC.muscles > 5) {
				if (PC.bellySag >= 10) {
					r.push(`曾经紧致的腹部因 ${PC.bellySagPreg > 1 ? "your recent pregnancy" : "overstretching"} 而明显下垂。至于你的腹肌，早已不复当年。`);
				} else if (PC.bellySag >= 5) {
					r.push(`你紧实的小腹和腹肌因${bellySagType}而被撑得松弛下垂。`);
				} else if (PC.bellySag >= 2) {
					r.push(`你紧实的腹部和腹肌因为 ${bellySagType} 而有些被撑开了。`);
				} else if (PC.bellySag >= 1) {
					r.push(`你紧实的小腹和腹肌因${bellySagType}而微微隆起。`);
				} else {
					r.push(`线条分明的腹肌绷在匀称的腹部上。`);
				}
			} else {
				if (PC.bellySag >= 10) {
					r.push(`曾经紧实如今因${bellySagType}而明显下垂的腹部。`);
				} else if (PC.bellySag >= 5) {
					r.push(`紧致却仍因${bellySagType}而下垂的腹部。`);
				} else if (PC.bellySag >= 2) {
					r.push(`紧致但因子 ${bellySagType} 而微胀的腹部。`);
				} else if (PC.bellySag >= 1) {
					r.push(`紧致但因子 ${bellySagType} 而略微肿胀的腹部。`);
				} else {
					r.push(`一个匀称却略微凹陷的腹部。`);
				}
			}
		}
		return r.join(" ");
	}

	function bellyAccessibility() {
		const r = [];

		if (PC.belly >= 300000) {
			if (V.pregAccessibility === 1) {
				r.push(`幸运的是，你已经改造了顶层公寓，以容纳像 ${girlP} 这样拥有母性身材的人，所以穿过门、使用家具和够到东西都不是问题。`);
			} else if (V.buttAccessibility === 1 || V.ballsAccessibility === 1 || V.boobAccessibility === 1) {
				r.push(`顶层公寓的大厅和门已经重新改造，以容纳其他庞大的部位，因此像你这样拥有如此母性身材的${girlP}仍然可以自由走动。现在只希望你能在不被肚子挡住的情况下使用其余部分。`);
			} else {
				r.push(`更糟的是，顶层公寓并非为容纳像你这样母性十足的身材的${girlP}而设计；你会挤满走廊，卡在门口和家具上，而且无论想拿什么，肚子都会撞到东西。`);
				 if (PC.belly >= 800000) {
					r.push(`你确实做到了，直到你长得比卧室门还大，结果<span class="red">卡在了门里。</span>`);
				} else if (PC.belly >= 775000) {
					r.push(`你卧室的门特别糟糕……再大一点你可能就被困在这里了。`);
				}
			}
		}

		return r.join(" ");
	}

	function weight() {
		const r = [];
		const isBellyHeavy =
				(PC.belly >= 400000 + (PC.muscles * 2000) && PC.physicalAge >= 18) ||
				(PC.belly >= 300000 + (PC.muscles * 1000) && PC.physicalAge >= 13) ||
				(PC.belly >= 200000 + (PC.muscles * 800) && PC.physicalAge <= 12);
		const isBellyInWay =
			(PC.belly >= 60000) ||
			(PC.belly >= 60000 / (1 + Math.pow(Math.E, -0.4 * (PC.physicalAge - 14)))) ||
			(PC.belly >= Math.max(10000, ((12500 / 19) * PC.height) - (1172500 / 19)));

		if ((PC.physicalAge <= 12 && PC.belly >= 300000) ||
			(PC.physicalAge < 18 && PC.belly >= 600000) ||
			(PC.physicalAge >= 18 && PC.belly >= 1000000)) {
			if (PC.bellyPreg > 0) {
				r.push(`你已经变得如此庞大和沉重，以至于`);
			} else {
				r.push(`你如此鼓胀沉重，以至于`);
			}
			r.push(`你实际上已无法自行移动，如今被困在`);
			if (isMovable(PC)) {
				r.push(`a wheelchair.`);
				r.push(bellyAccessibility());
			} else {
				r.push(`your bedroom.`);
				if (PC.bellyPreg > 0) {
					r.push(`不过你永远不会孤单，有那么多生命牵绊着你。`);
				} else {
					r.push(`它太宽了，即使躺下也不舒服，除非用一大堆枕头支撑身体。`);
				}
			}
		} else if (isBellyHeavy) {
			r.push(`你如此鼓胀沉重，行动起来都成了挑战。`);
			if (canWalk(PC)) {
				r.push(`一旦你设法站起来，你仍然能够以夸张的摇摆步态行走，背部严重弓起；只要能保持平衡并支撑你沉重的体重，怎样都行。`);
			} else if (PC.belly >= 750000) {
				r.push(`考虑到你的庞大体重和不堪重负的轮椅，这其实并不奇怪。`);
			} else {
				r.push(`考虑到你的状况，这其实并不令人意外。`);
			}
			r.push(bellyAccessibility());
		} else if (isBellyInWay) {
			r.push(`你的双腿和背部因为整天摇摇摆摆地走动而得到充分锻炼，但最大的麻烦还是你的肚子碍手碍脚，做什么都不方便。`);
			r.push(bellyAccessibility());
		}

		return r.join(" ");
	}

	function mpreg() {
		const r = [];
		if (PC.mpreg === 1 && PC.belly < 100 && PC.weight < 10 && PC.bellySag === 0 && PC.genes !== "XX") {
			r.push(`你的腹部有一道微妙的弧度，正好在你的特殊子宫所在之处。`);
		}
		return r.join(" ");
	}

	function thoughts() {
		const r = [];
		if (PC.belly >= 750000) {
			r.push(`你用手${hasBothArms(PC) ? "s" : ""}尽可能多地抚过你的腹部，`);
			if (PC.bellyPreg > 0) {
				r.push(`格外用心地对待你抚摸的每一个孩子。你喜欢想象着，当他们在你的爱抚下扭动身体时，正享受着这份关注。`);
			} else {
				r.push(`品味着只有这种尺寸的植入物才能带给你的刺痛感。`);
			}
		} else if (PC.belly >= 600000) {
			r.push(`你尽可能轻抚着自己的腹部，`);
			if (PC.bellyPreg > 0) {
				r.push(`享受着你的孩子们反顶向你的身体。`);
			} else {
				r.push(`因你把事情做到了这种地步而欲望汹涌、浑身颤抖。`);
			}
		} else if (PC.belly >= 450000) {
			r.push(`你尽可能轻抚着自己的腹部，`);
			if (PC.bellyPreg > 0) {
				r.push(`享受着生命反推你的感觉。`);
			} else {
				r.push(`想到你竟把事情做到这种地步，不禁因欲火而颤抖。`);
			}
		} else if (PC.belly >= 300000) {
			if (PC.bellyPreg > 0) {
				r.push(`你抚摸了一会儿自己的腹部，享受着体内生命带来的感觉。`);
			} else {
				r.push(`你因这肚子让你陷入的处境而欲火难耐，浑身发颤。`);
			}
		} else if (PC.belly >= 120000) {
			r.push(`没有别人搀扶，你几乎站不起来，`);
			if (PC.bellyPreg > 0) {
				r.push(`但这样做只会惹得你的孩子们躁动起来。你又顺手拍了拍肚子，结果反而让${pregNumberName(PC.pregType, 2)}更兴奋地扭动起来。`);
			} else {
				r.push(`但如果你不觉得这令人兴奋，你就不会还留着这个肚子了，对吧？`);
			}
		} else if (PC.belly >= 105000 && !canMove(PC) && isMovable(PC)) {
			r.push(`这些天上下轮椅简直是种折磨，而这还没算上你从轮椅上凸出多远。`);
		} else if (PC.belly >= 105000 && canStand(PC)) {
			r.push(`你站立和坐下都有困难，其中站立尤其令人精疲力竭。`);
		} else if (PC.belly >= 90000 && canWalk(PC)) {
			r.push(`哪怕只是短短地蹒跚几步也累得够呛，光是想到楼梯你的脚踝就发疼。`);
		} else if (PC.belly >= 75000) {
			r.push(`你时刻都感到饱胀，`);
			if (PC.bellyPreg > 0) {
				r.push(`你的孩子们无忧无虑地踢着腿时，最爱拿这件事来提醒你。`);
			} else {
				r.push(`很可能是因为植入物对你内脏施加的压力。`);
			}
		} else if (PC.belly >= 30000) {
			r.push(`找到既合身又符合你${womanP}身份的服装变得越来越累人，不过还没裁缝账单那么让人头疼。`);
		} else if (PC.belly >= 1500 && isBellyFluidLargest) {
			r.push(`你拍了拍自己的肚子，引得它不满地咕哝一声，你的身体正尽力消化你硬塞进去的一切。`);
		} else if (PC.weight > 95) {
			r.push(`你打量自己时身体抖动的方式相当令人着迷。`);
			if (PC.weight > 130) {
				r.push(`你拍了拍开始咕咕叫的肚子；这些天你的胃口和腰围成正比。`);
			}
		}
		if (PC.geneticQuirks.uterineHypersensitivity === 2) {
			if (PC.bellyImplant >= 10000) {
				r.push(`植入物抵着你的子宫壁的触感让你疯狂；即使只是简单地抚摸它，也可能导致高潮。`);
			} else if (PC.belly > (PC.pregAdaptation * 4500)) {
				r.push(`你的子宫和身体正被塞入的巨量之物撑得快要破裂，让你困在铺天盖地的痛苦与快感之间。`);
			} else if (PC.belly > (PC.pregAdaptation * 3200)) {
				r.push(`你的子宫和身体几乎要爆开，但这种压力感觉绝对令人难以抗拒。每一次呼吸都可能引发另一次高潮。`);
			} else if (PC.bellyPreg >= 750000) {
				r.push(`虽然巨大的压力已经足够令人兴奋，但真正令人愉悦的是由你族群微小动作引起的无尽震动。在连续不断的高潮中几乎无法做任何事情，直到你有昏过去的危险。`);
			} else if (PC.bellyPreg >= 600000) {
				r.push(`由于持续的运动和对敏感子宫的压力，你无法不一直感到兴奋。颤抖从未停止，将你困在一场高潮轮盘赌中。`);
			} else if (PC.bellyPreg >= 450000) {
				r.push(`在移动和对您敏感的子宫施加的压力之间，你不可能不一直处于兴奋状态。任何一次踢动都可能让你达到高潮，而它们的数量实在太多了……`);
			} else if (PC.wombImplant === "restraint" && PC.belly >= 400000) {
				r.push(`你的子宫胀得太满，原本用来支撑它的约束网已经开始勒住它，但多亏你过度敏感的子宫，这感觉比应有的舒服得多。`);
			} else if (PC.bellyPreg >= 10000) {
				r.push(`在运动和敏感子宫中的压力之间，你发现自己很难不一直处于持续的兴奋状态。`);
			}
		} else if ((PC.dick > 0 || PC.genes === "XY") && PC.prostate > 0 && PC.preg > 0 && PC.preg > PC.pregData.normalBirth * .75) { // Do this here for dicks and males, otherwise do it in the special vagina description
			r.push(`不仅你的膀胱因你先进的怀孕而持续承受压力，你的前列腺也是如此。再加上宝宝的活动，你发现自己很难不一直处于持续的兴奋状态。`);
		}
		if (onBedRest(PC)) {
			if (isInduced(PC)) {
				r.push(`你服用了催产药物，并且已经感受到药效。分娩很快就要开始了！`);
			} else if (PC.geneMods.rapidCellGrowth !== 1 && PC.bellyPreg >= 100000 && PC.belly > (PC.pregAdaptation * 3200) && (PC.bellyPreg >= 500000 || PC.wombImplant !== "restraint")) {
				r.push(`您正经历<span class="red">极高风险妊娠，</span>因此为降低${V.seeExtreme === 1 && V.dangerousPregnancy === 1 ? "abdominal rupture" : "your water breaking early"}的概率，您已被安排进行医疗卧床休息。`);
			} else if (((PC.bellyPreg >= PC.pregAdaptation * 2200) || (PC.womb.find((ft) => ft.genetics.geneticQuirks.polyhydramnios === 2 && ft.age >= 20))) && PC.geneMods.progenitor !== 1) {
				r.push(`你正在经历<span class="red">极高风险妊娠，</span>因此为了避免早产，你已被安排卧床休养。`);
			} else if (PC.preg > PC.pregData.normalBirth / 1.05) {
				r.push(`你现在的孕期已经相当靠后，最好待在巢里静候时机，而不是冒险在不巧的时候临产。`);
			}
			if (PC.bellyPreg > PC.pregAdaptation * 1000 && PC.bellyPreg < PC.pregAdaptation * 2200 && PC.geneMods.progenitor !== 1) {
				r.push(`你正在经历<span class="red">高危妊娠，</span>所以放松些可能是个好主意。`);
			}
		}
		return r.join(" ");
	}

	r.push(
		flesh(),
		mpreg(),
		weight(),
		thoughts()
	);

	return r.join(" ");
};
