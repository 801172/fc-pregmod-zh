App.Desc.Player.butt = function(PC = V.PC) {
	const r = [];
	const implantRatio = PC.buttImplant / PC.butt;
	const implantType = PC.buttImplantType !== "normal" ? PC.buttImplantType : "";
	const {girlP} = getPronouns(PC).appendSuffix("P");

	function hips() {
		const r = [];

		r.push(`<span class="orange">`);
		if (PC.hips === -2) {
			r.push(`narrow`);
		} else if (PC.hips === -1) {
			r.push(`trim`);
		} else if (PC.hips === 0) {
			r.push(`ample`);
		} else if (PC.hips === 1) {
			r.push(`broad`);
		} else if (PC.hips === 2) {
			r.push(`child-bearing`);
		} else if (PC.hips === 3) {
			r.push(`brood-supporting`);
		}
		r.push(`hips</span>`);
		return r.join(" ");
	}

	function butt() {
		const r = [];
		const tinyImplants = implantRatio > 0 ? `其尺寸有一小部分来自你的${implantType}植入物，但它们在总质量中所占比例太小，除非仔细揉捏，否则根本注意不到。` : "";

		if (PC.butt === 0) {
			r.push(`一个<span class="orange">扁平屁股。</span>`);
		} else if (PC.butt <= 1) {
			r.push(`一个<span class="orange">纤细的臀部`);
			if (implantRatio >= 0.90) {
				r.push(`</span>，那显然是一对${implantType}植入物。`);
			} else if (implantRatio >= 0.75) {
				r.push(r.pop() + `;</span> 它凸出的程度远远超出了这种尺寸的臀部应有的样子，只因为有一对大 ${implantType} implants crammed into it.`);
			} else if (implantRatio >= 0.50) {
				r.push(r.pop() + `;</span> 任何摸到它的人都能察觉里面填满了 ${implantType} 植入物，但乍一看根本看不出来。`);
			} else if (implantRatio >= 0.25) {
				r.push(r.pop() + `;</span> 它已经相当挺翘，所以你小的 ${implantType} 植入物让它在动起来时看起来有点假。`);
			} else {
				r.push(r.pop() + `.</span>`);
			}
		} else if (PC.butt <= 2) {
			r.push(`一个<span class="orange">小巧的臀部`);
			if (implantRatio >= 0.90) {
				r.push(`</span> 那显然是一对大号 ${implantType} 植入物。`);
			} else if (implantRatio >= 0.75) {
				r.push(r.pop() + `;</span> 它凸出的程度远远超出了这种尺寸的臀部应有的样子，只因为有一对大 ${implantType} implants crammed into it.`);
			} else if (implantRatio >= 0.50) {
				r.push(r.pop() + `;</span> 任何摸到它的人都能察觉里面填满了 ${implantType} 植入物，但乍一看根本看不出来。`);
			} else if (implantRatio >= 0.25) {
				r.push(r.pop() + `;</span> it's already quite pert, so your ${implantType} 植入物让它在动起来时看起来有点假。`);
			} else {
				r.push(r.pop() + `.</span>`);
				r.push(tinyImplants);
			}
		} else if (PC.butt <= 3) {
			r.push(`一个<span class="orange">性感但正常的屁股`);
			if (implantRatio >= 0.90) {
				r.push(`</span> 那显然是一对大号 ${implantType} 植入物。`);
			} else if (implantRatio >= 0.75) {
				r.push(r.pop() + `;</span> 它比这种尺寸的屁股本该凸出的还要远，这是拥有一对大……的结果 ${implantType} implants crammed into it.`);
			} else if (implantRatio >= 0.50) {
				r.push(r.pop() + `;</span> 任何摸到它的人都能察觉里面填满了 ${implantType} 植入物，但乍一看根本看不出来。`);
			} else if (implantRatio >= 0.25) {
				r.push(r.pop() + `;</span> 它比本该的更紧实，所以你的 ${implantType} 植入物让它在运动时显得很假。`);
			} else {
				r.push(r.pop() + `.</span>`);
				r.push(tinyImplants);
			}
		} else if (PC.butt <= 4) {
			r.push(`一个<span class="orange">大的臀部`);
			if (implantRatio >= 0.90) {
				r.push(`</span> 那很明显是一对${PC.buttImplantType === "string" ? "engorged" : "big"} ${implantType}植入物。不管你的立场如何，它看起来总是带着人工的诱惑感。`);
			} else if (implantRatio >= 0.75) {
				r.push(r.pop() + `;</span> with your big ${implantType} 植入物，无论你摆什么姿势，它都曲线优美地翘出来。`);
			} else if (implantRatio >= 0.50) {
				r.push(r.pop() + `;</span> 任何摸到它的人都能察觉里面填满了 ${implantType} 植入物，但除此之外并不明显。`);
			} else if (implantRatio >= 0.25) {
				r.push(r.pop() + `;</span> 它比应有的更紧实，但一眼很难注意到。`);
			} else {
				r.push(r.pop() + `.</span> 你走路时它微微晃动。`);
				r.push(tinyImplants);
			}
		} else if (PC.butt <= 5) {
			r.push(`一个<span class="orange">硕大的臀部`);
			if (implantRatio >= 0.90) {
				r.push(`</span> 那很明显是一对${PC.buttImplantType === "string" ? "engorged" : "big"} ${implantType}植入物。不管你的立场如何，它看起来总是带着人工的诱惑感。`);
			} else if (implantRatio >= 0.75) {
				r.push(r.pop() + `;</span> with your ${PC.buttImplantType === "string" ? "engorged" : "big"} ${implantType} 植入物，无论你摆出什么姿势，它都翘挺突出，紧实而曲线玲珑。`);
			} else if (implantRatio >= 0.50) {
				r.push(r.pop() + `;</span> 它如此紧实圆润，你的 ${implantType} implants are pretty obvious.`);
			} else if (implantRatio >= 0.25) {
				r.push(r.pop() + `;</span> 它比应有的更紧实、更有曲线，但你的 ${implantType} 植入物在这么多柔软的肉下很难被注意到。`);
			} else {
				r.push(r.pop() + `.</span> 你动起来时它晃得厉害。`);
				r.push(tinyImplants);
			}
		} else if (PC.butt <= 6) {
			r.push(`一个<span class="orange">巨大的屁股`);
			if (implantRatio >= 0.90) {
				r.push(`</span>，那显然是一对${PC.buttImplantType === "string" ? "engorged" : "big"} ${implantType}植入物。无论你摆什么姿势，它总是显得人工而诱人，而且不可否认它撑满你衣服时多么迷人。`);
			} else if (implantRatio >= 0.75) {
				r.push(r.pop() + `;</span> with your ${PC.buttImplantType === "string" ? "engorged" : "big"} ${implantType} 植入体，无论你摆出什么姿势，它都挺翘紧实、曲线玲珑，把衣服撑得很好看。`);
			} else if (implantRatio >= 0.50) {
				r.push(r.pop() + `;</span> 它如此圆润饱满、曲线诱人，很明显里面有一对 ${PC.buttImplantType === "string" ? "engorged" : "big"} ${implantType} implants buried beneath that soft flesh. Your clothing is filled out nicely by its size.`);
			} else if (implantRatio >= 0.25) {
				r.push(r.pop() + `;</span> 多亏了你的 ${implantType} implants. It jiggles attractively as you move and fills your clothing out nicely.`);
			} else {
				r.push(r.pop() + `。</span>它总是因为这样那样的原因晃动着，把你的衣服撑得满满的。`);
				r.push(tinyImplants);
			}
		} else if (PC.butt <= 7) {
			r.push(`一个<span class="orange">巨大的屁股`);
			if (implantRatio >= 0.90) {
				r.push(`</span> 那显然是一对 ${PC.buttImplantType === "string" ? "engorged" : "big"} ${implantType} 植入物。无论你摆出什么姿势，它看起来总是带着一种人为的诱惑感，而且不可否认，它被衣服紧紧包裹时多么迷人。然而，要是你还能挤进比自己略窄的空间就好了。`);
			} else if (implantRatio >= 0.75) {
				r.push(r.pop() + `;</span> with your ${PC.buttImplantType === "string" ? "engorged" : "big"} ${implantType} implants, it juts out, firm and curvaceous, no matter what pose you take. It's near impossible to properly fit into your clothing and a challenge to squeeze into anything narrower than yourself.`);
			} else if (implantRatio >= 0.50) {
				r.push(r.pop() + `;</span> 它如此紧实而曲线玲珑，很明显在那柔软颤动的皮肉之下藏着一对 ${PC.buttImplantType === "string" ? "engorged" : "big"} ${implantType} implants buried beneath that softly jiggling flesh. It's near impossible to properly fit into your clothing and attempting to force it into a tight chair more often than not results in the chair following you when you stand up.`);
			} else if (implantRatio >= 0.25) {
				r.push(r.pop() + `;</span> 它比这种分量的臀部本该有的形状更曲线一些，这要归功于你的 ${implantType} implants. It wobbles hypnotically as you move, is near impossible to properly fit into your clothing, and carries a risk of getting stuck in chairs.`);
			} else {
				r.push(r.pop() + `;</span> 每一个动作都会让它丰腴的体量泛起涟漪，几乎不可能妥帖地塞进你的衣服里，而且你坐下时有可能把所坐之物整个吞没。`);
				r.push(tinyImplants);
			}
		} else if (PC.butt <= 10) {
			r.push(`一个<span class="orange">巨大的臀部`);
			if (implantRatio >= 0.90) {
				r.push(`</span> 那显然是一对${PC.buttImplantType === "string" ? "engorged" : "oversized"} ${implantType}植入物。无论你摆什么姿势，看起来都像是有人往你的臀瓣里塞了一对沙滩球。穿好衣服还不让衣服遭殃已经成了难题；想挤进比自己还窄的空间，简直是做梦。`);
			} else if (implantRatio >= 0.75) {
				r.push(r.pop() + `;</span> with your ${PC.buttImplantType === "string" ? "engorged" : "oversized"} ${implantType} implants, it juts out, artificially enticing, no matter your position. Your clothing is in constant risk of tearing from its sheer size, and the notion of squeezing between anything narrower than yourself has been reduced to a dream.`);
			} else if (implantRatio >= 0.50) {
				r.push(r.pop() + `;</span> 它如此紧实而曲线玲珑，很明显在那柔软颤动的皮肉之下藏着一对 ${PC.buttImplantType === "string" ? "engorged" : "oversized"} ${implantType} implants buried beneath that abundant flesh. It's impossible to properly fit into your clothing without spilling out or overflowing it, and a challenge to squeeze through anything narrower than yourself.`);
			} else if (implantRatio >= 0.25) {
				r.push(r.pop() + `;</span> 对于这般尺寸的臀部来说，它的形状算是格外玲珑有致，这都得益于你的 ${implantType} implants. It wobbles hypnotically when in motion, overflows or spills out of all your clothing, and practically consumes anything you sit on.`);
			} else {
				r.push(r.pop() + `.</span> 它一动起来就会催眠般地摇晃，从你所有衣服里溢出或洒出，而且几乎会吞没你坐着的任何东西。`);
				r.push(tinyImplants);
			}
		} else if (PC.butt <= 14) {
			r.push(`一个<span class="orange">非人般巨大的臀部`);
			if (implantRatio >= 0.90) {
				r.push(`</span> 那显然是一对 ${PC.buttImplantType === "string" ? "engorged" : "oversized"} ${implantType} 植入物。无论你摆出什么姿势，都像是有人把两个过度充气的沙滩球强行塞进了你的屁股夹缝里，鼓胀得几乎要从皮肤里爆出来。你必须定制衣服，任何比你身体更窄的衣物都无法容纳它们，但无可否认，当你走路时，那对硕大柔软的肉球在你臀部之间摇晃摩擦，散发出令人垂涎的诱惑，每一次摆动都像是在向人展示那丰盈的肉感。`);
			} else if (implantRatio >= 0.75) {
				r.push(r.pop() + `;</span> with your ${PC.buttImplantType === "string" ? "engorged" : "oversized"} ${implantType} implants, it explodes outwards, artificially enticing, no matter your position. It sways hypnotically with your movements, requires custom clothing, and prevents you from squeezing into places narrower than yourself.`);
			} else if (implantRatio >= 0.50) {
				r.push(r.pop() + `;</span> 以它的尺寸而言，它的曲线出奇地丰满，所以很明显有一对 ${PC.buttImplantType === "string" ? "engorged" : "oversized"} ${implantType} implants buried somewhere within. It jiggles hypnotically when in motion, requires custom clothing, and prevents you from squeezing into places narrower than yourself.`);
			} else if (implantRatio >= 0.25) {
				r.push(r.pop() + `;</span> 对于这般尺寸的臀部来说，它的形状算是格外玲珑有致，这都得益于你的 ${implantType} implants, but nobody can really tell. It wobbles hypnotically when in motion, requires custom clothing, and threatens to consume anything you sit on.`);
			} else {
				r.push(r.pop() + `.</span> 它在移动时会催眠般地摇晃，需要定制衣物，还有可能吞掉您坐下的任何东西。`);
				r.push(tinyImplants);
			}
		} else {
			r.push(`一个<span class="orange">淫秽般硕大的屁股`);
			if (implantRatio >= 0.90) {
				r.push(`</span>那显然是一对${PC.buttImplantType === "string" ? "engorged" : "oversized"} ${implantType}植入物。无论你处于什么位置，看起来都像是有人把一对随时会爆开的气象气球塞进了你的臀瓣。由于它们周围的肉太少，它们会紧紧跟随你的每一个动作，使你的每一个动作在任何旁观者眼中都充满情色意味。带着它去任何地方、使用家具，甚至穿衣服都很费劲，但如果你不喜欢，你也不会忍受它。`);
			} else if (implantRatio >= 0.75) {
				r.push(r.pop() + `;</span> with your ${PC.buttImplantType === "string" ? "engorged" : "oversized"} ${implantType} implants, it explodes outwards, artificially enticing, no matter your position. Despite its size and weight, it still moves with you instead of staying at rest, giving your every motion an erotic sway. Getting places, using furniture, and even wearing clothes are a struggle with it, but you wouldn't put up with it if you didn't like it.`);
			} else if (implantRatio >= 0.50) {
				r.push(r.pop() + `;</span> 以它的尺寸来说，它出乎意料地挺翘，因此合乎逻辑的结论是，有一对 ${PC.buttImplantType === "string" ? "engorged" : "oversized"} ${implantType} implants supporting it from somewhere within. It's so expansive and heavy, motion doesn't translate well into it, leaving it rather inert no matter how you shift around it.`);
				if (canWalk(PC)) {
					r.push(`然而走路时，它会随着你的每一步催眠般地晃动摇摆。`);
				}
				r.push(`带着它去各处、使用家具，甚至穿衣服都很费劲，但如果你不喜欢它，你也不会忍受这些。`);
			} else {
				r.push(r.pop() + `.</span> 它如此庞大沉重，动作无法很好地传递到上面，无论你怎么挪动，它都相当迟钝。`);
				if (canWalk(PC)) {
					r.push(`然而走路时，它会随着你的每一步催眠般地摇晃摆动。`);
				}
				r.push(`带着它去各处、使用家具，甚至穿衣服都很费劲，但如果你不喜欢它，你也不会忍受这些。`);
				r.push(tinyImplants);
			}
		}
		return r.join(" ");
	}

	function proportion() {
		if (
			(PC.hips === -2 && PC.butt > 2) ||
			(PC.hips === -1 && PC.butt > 4) ||
			(PC.hips === 0 && PC.butt > 6) ||
			(PC.hips === 1 && PC.butt > 8) ||
			(PC.hips === 2 && PC.butt > 15)
		) {
			return `你的臀部相对于你的髋部大得不成比例，并且超出了髋部，让你从任何角度都能看到它。`;
		} else if (
			(PC.hips === 0 && PC.butt < 2) ||
			(PC.hips === 1 && PC.butt < 3) ||
			(PC.hips === 2 && PC.butt < 4) ||
			(PC.hips === 3 && PC.butt < 9)
		) {
			return `你的屁股相对于胯部小得不成比例，从后面看，让你身形显得失衡且扁平。`;
		}
	}

	function buttAccessibility() {
		const r = [];
		if (PC.butt > 15) {
			if (V.buttAccessibility === 1) {
				r.push(`幸好你已经为${girlP}们把顶层公寓重新装修过，适合如此沉重的臀部，这样你至少在家能住得舒服。`);
			} else if (V.pregAccessibility === 1 || V.ballsAccessibility === 1 || V.boobAccessibility === 1) {
				r.push(`顶层公寓的走廊和门已经改建，以容纳其他巨大的部位，所以像你这样臀部沉重的${girlP}仍然可以四处走动。`);
			} else {
				r.push(`更糟的是，顶层公寓并不是为容纳像你这样臀部如此沉重的${girlP}们而设计的；狭窄的走廊和门让未被驯服的奴隶很容易摆脱你。`);
				if (PC.buttImplant >= 30) {
					r.push(`不过当你的臀部植入物大到再也无法通过卧室门时，这就不重要了，<span class="red">把你困在了里面。</span>`);
				} else if (PC.buttImplant >= 28) {
					r.push(`还有你的卧室门……它一直这么窄吗？`);
				}
			}
		}
		return r.join(" ");
	}

	function weight() {
		const r = [];

		if ((PC.physicalAge <= 12 && PC.butt > 14) || PC.butt > 22) {
			r.push(`你的屁股重得你已经无法独自站起来，把它拖下床只会让你摔到地上。不过至少它是个舒服的垫子。`);
			if (isMovable(PC)) {
				r.push(`当你确实决定去某个地方时，你得依靠一辆超宽轮椅才能到达。`);
				r.push(buttAccessibility());
			}
		} else if ((PC.physicalAge <= 12 && PC.butt >= 12) || (PC.physicalAge > 12 && PC.butt > 17)) {
			r.push(`你的屁股又笨重又沉，移动起来很困难。`);
			if (canWalk(PC)) {
				if (PC.muscles > 95) {
					if (hasBothProstheticLegs(PC)) {
						r.push(`你的假肢足够坚固，能让你正常站立和行走，不过它们确实在损耗固定点。`);
					} else {
						r.push(`你的双腿练得如此强壮，能够正常站立行走，不过膝盖确实在承受代价。`);
					}
				} else if (PC.muscles > 30) {
					r.push(`你的双腿足以支撑它的重量，但坐着仍然舒服得多；要么是时候更用力锻炼股四头肌，要么考虑做缩减。`);
				} else {
					r.push(`要避免被它压得只能坐着，需要费很大劲，所以一有机会，你最舒服的做法就是把它搁在什么东西上。`);
				}
				r.push(buttAccessibility());
			} else if (isMovable(PC)) {
				r.push(`但这也在意料之中，因为你得靠一辆超宽轮椅才能去任何地方。`);
				r.push(buttAccessibility());
			} else {
				r.push(`但反正你也做不到，所以不用担心。`);
			}
		} else if (PC.butt > 6 && canWalk(PC)) {
			r.push(`你的屁股沉重得足以`);
			if (hasBothProstheticLegs(PC)) {
				r.push(`拉紧你四肢的固定点，`);
			} else {
				r.push(`让你的双腿得到充分锻炼，`);
			}
			r.push(`但最大的麻烦就是它又圆又鼓、形状还别扭。`);
			r.push(buttAccessibility());
		}
		return r.join(" ");
	}

	function anus() {
		const r = [];
		let skinDesc;
		if (skinToneLevel(PC.skin) < 13) {
			skinDesc = "pink";
		} else if (PC.anusTat === "bleached") {
			skinDesc = PC.skin;
		} else if (skinToneLevel(PC.skin) > 19) {
			skinDesc = "dark";
		} else {
			skinDesc = "darker";
		}
		let hands = hasBothArms(PC) ? "hands" : "hand";
		let analSkinDesc = either("crinkled", "puckered", "puffy");
		let hasHair = ((PC.pubicHStyle === "bushy" || PC.pubicHStyle === "very bushy") && (PC.pubertyXX > 0 || PC.pubertyXY > 0));
		let analArea = PC.analArea - PC.anus;

		if (PC.anus === 0) {
			r.push(`一个 <span class="lime">纯净的，${hasHair ? "but slightly hairy" : "untouched"}肛门。</span>`);
		} else if (PC.anus === 1) {
			r.push(`一个<span class="orange">紧绷的`);
			if (analArea > 3) {
				r.push(`肛门 </span> 被一个巨大的椭圆形的 ${analSkinDesc} ${skinDesc} 皮肤包围，从你的尾骨一直延伸到`);
				if (PC.vagina > -1) {
					r.push(`阴道底部。`);
				} else {
					r.push(`base of your cock.`);
				}
			} else if (analArea > 2) {
				r.push(`anus</span> 被一个椭圆形的 ${analSkinDesc} ${skinDesc} 皮肤包围，填满了你的整个臀裂。`);
			} else if (analArea > 1) {
				r.push(`肛门</span> 被一圈 ${analSkinDesc} ${skinDesc} 的皮肤包围着。`);
			} else if (analArea > 0) {
				r.push(`肛门</span>被一圈${skinDesc}的皮肤环绕着。`);
			} else {
				r.push(`肛门。</span>`);
			}
		} else if (PC.anus === 2) {
			r.push(`一个<span class="orange">放松、经验丰富的`);
			if (analArea > 2) {
				r.push(`肛门 </span> 被一个巨大的椭圆形的 ${analSkinDesc} ${skinDesc} 皮肤包围，从你的尾骨一直延伸到`);
				if (PC.vagina > -1) {
					r.push(`阴道底部。`);
				} else {
					r.push(`base of your cock.`);
				}
			} else if (analArea > 1) {
				r.push(`anus</span> 被一个椭圆形的 ${analSkinDesc} ${skinDesc} 皮肤包围，填满了你的整个臀裂。`);
			} else if (analArea > 0) {
				r.push(`肛门</span> 被一圈 ${analSkinDesc} ${skinDesc} 的皮肤包围着。`);
			} else {
				r.push(`肛门。</span>`);
			}
		} else if (PC.anus === 3) {
			r.push(`一个<span class="orange">松弛、被撑开的`);
			if (analArea > 1) {
				r.push(`肛门 </span> 被一个巨大的椭圆形的 ${analSkinDesc} ${skinDesc} 皮肤包围，从你的尾骨一直延伸到`);
				if (PC.vagina > -1) {
					r.push(`阴道底部。`);
				} else {
					r.push(`base of your cock.`);
				}
			} else if (analArea > 0) {
				r.push(`anus</span> 被一个椭圆形的 ${analSkinDesc} ${skinDesc} 皮肤包围，填满了你的整个臀裂。`);
			} else {
				r.push(`肛门。</span>`);
			}
		} else {
			r.push(`一个<span class="orange">张开的`);
			if (analArea > 0) {
				r.push(`肛门 </span> 被一个巨大的椭圆形的 ${analSkinDesc} ${skinDesc} 皮肤包围，从你的尾骨一直延伸到`);
				if (PC.vagina > -1) {
					r.push(`阴道底部。`);
				} else {
					r.push(`base of your cock.`);
				}
			} else {
				r.push(`肛门。</span>`);
			}
		}
		if (hasHair && PC.anus !== 0) {
			r.push(`周围长着相当多的${PC.pubicHColor}阴毛。`);
		}
		if (PC.cervixImplant >= 2) {
			r.push(`你的肛门腔内有一个特殊的泵，可以将体液转化为惰性填充物。`);
			if (PC.cervixImplantTarget === "all") {
				r.push(`在你的可填充植入物之间分配。`);
			} else if (PC.cervixImplantTarget === "TnA") {
				r.push(`被分在你的乳房和臀部植入物之间。`);
			} else if (PC.cervixImplantTarget === "mombod") {
				r.push(`主要是为了你的腹部植入物，还有一点点留给你的乳房。`);
			} else if (PC.cervixImplantTarget === "bottomHeavy") {
				r.push(`用于你的臀部植入物，留一点点给你的肚子。`);
			} else if (PC.cervixImplantTarget === "bellyImplant") {
				r.push(`用于你的腹部植入物。`);
			} else if (PC.cervixImplantTarget === "boobsImplant") {
				r.push(`适合你的乳房植入物。`);
			} else if (PC.cervixImplantTarget === "buttImplant") {
				r.push(`用于你的臀部植入物。`);
			} else {
				r.push(`for fillable implants.`);
			}
			r.push(`虽然它的设计是为了让肛交更有趣，但它不幸的副作用是需要你保持特殊的饮食，以防止并发症。`);
		}
		if (PC.mpreg === 1) {
			if (!hasAnyArms(PC)){
				r.push(`你把注意力集中到自己的子宫上；`);
			} else if (PC.belly >= 5000) {
				if (PC.bellyPreg >= 2000) {
					r.push(`你让你的${hands}抚过你怀孕的身体；很明显你有子宫，但什么`);
				} else {
					r.push(`你把你的${hands}贴着腹部滑动，最终停在子宫上方。什么`);
				}
			} else if (PC.weight > 30) {
				r.push(`你把手埋进柔软的腹部，让它停在子宫上方。什么`);
			} else {
				r.push(`你把手放在自己的子宫上。什么`);
			}
			r.push(`使这个器官如此特别的是它与你的肛门相连。`);
			if (PC.cervixImplant < 2) {
				r.push(`不过，这确实需要你遵循特殊饮食，以避免并发症。`);
			}
			if (PC.wombImplant === "restraint") {
				r.push(`它还经过加固，以更好地支撑大型`);
				if (PC.belly >= 400000) {
					r.push(`像你这样的怀孕，但最近它开始让人感到束缚，几乎像是在扼住你的子宫。`);
				} else if (PC.bellyPreg >= 150000) {
					r.push(`pregnancies like yours.`);
				} else {
					r.push(`pregnancies.`);
				}
			}
			if (V.menstruation && PC.fertknown && PC.pubertyXX) {
				if (PC.fertLate < 0 || (!PC.pregKnown && PC.preg > 0)) {
					r.push(`你的 <span class="red"> 月经已经有一段时间没来了；</span> 你可能怀孕了。`);
				} else if (PC.fertPeak === 2) {
					r.push(`你这周正处于经期。`);
				} else if (PC.fertPeak <= 0) {
					r.push(`你正在排卵，所以这周任何性行为都会有风险。`);
				}
			}
			if (PC.geneMods.progenitor === 1) {
				r.push(`你接受了基因治疗，以更好地孕育孩子。`);
				if (canGetPregnant(PC)) {
					r.push(`此时你的身体只是在白白浪费卵子；除非你让自己怀孕，否则在你意识到之前就会绝经。`);
				} else if (PC.preg > 0 && PC.pregKnown && V.dangerousPregnancy === 1) {
					r.push(`根据数据，你不可能提前分娩。`);
				}
			}
			if (PC.ovaImplant !== 0) {
				if (PC.wombImplant === "restraint") {
					r.push(`你的卵巢也被改造过；`);
				} else {
					r.push(`此外，你的卵巢也经过了改造；`);
				}
				switch (PC.ovaImplant) {
					case "fertility":
						r.push(`其体内被植入了一对植入物，以增加排卵时释放的卵子数量。`);
						break;
					case "sympathy":
						r.push(`一对相连的植入物已安装在其上，因此当一边释放卵子时，另一边也会如此。`);
						break;
					case "asexual":
						r.push(`其中一个已经被替换为一个仿制的精囊，设计用来自动受精你释放的任何卵子。`);
						if (PC.geneticQuirks.superfetation === 2 && (PC.preg > 10 || PC.counter.birthsTotal > 0)) {
							r.push(`鉴于你有异期复孕的倾向，这可能会有些麻烦，因为它会让你一直处于怀孕状态。`);
						}
						if (isFertile(PC)) {
							r.push(`你最近经常经历自发的高潮，这意味着不久之后你就会自我受孕${PC.counter.birthSelf > 0 ? " again" : ""}。`);
						}
						break;
				}
			}
		}

		return r.join(" ");
	}

	function freckles() {
		if (V.PC.markings === "freckles") {
			return `你的下背部沿着臀部上方分布着浅浅的雀斑。`;
		} else if (V.PC.markings === "heavily freckled") {
			return `你的雀斑在下背部和上臀部尤其密集。`;
		}
	}

	r.push(
		hips(),
		`并绕到后方进入`,
		butt(),
		proportion(),
		weight(),
		freckles(),
		`夹在你的双臀之间，你有`,
		anus()
	);

	return r.join(" ");
};
