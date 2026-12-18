/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.upperFace = function(slave) {
	const r = [];
	const {
		he, him, his, He, His
	} = getPronouns(slave);
	if (slave.fuckdoll === 0) {
		switch (slave.clothes) {
			case "restrictive latex":
				r.push(`${his}脸的上半部分被${his}乳胶紧身衣的兜帽遮住：不过`);
				if (canSee(slave)) {
					r.push(`${he} 能通过眼孔看东西，这些眼孔很容易合上以蒙住 ${him}。`);
				} else {
					r.push(`上面有眼孔，但由于长期不用，目前是闭合的。`);
				}
				break;
			case "harem gauze":
				r.push(`${His}的后宫装束包括遮住${his}面庞的传统面纱。`);
				break;
			case "a burkini":
				r.push(`在 ${his} 肩膀以上，${his} 的布基尼只让 ${his} 的脸露在外面。`);
				break;
			case "a hijab and blouse":
				r.push(`在${his}衬衫的肩部之上，${his}头巾仅让${his}的脸裸露在外。`);
				break;
			case "a hijab and abaya":
				r.push(`在${his}阿巴亚长袍的肩部之上，${his}头巾仅让${his}的脸裸露在外。`);
				break;
			case "a niqab and abaya":
				r.push(`在${his}阿巴亚长袍的肩部以上，${his}尼卡布只露出${his}眼睛周围的一小片皮肤。`);
				break;
			case "a klan robe":
			case "a slutty klan robe":
				r.push(`在${his}长袍肩部以上，${his}兜帽只露出${his}眼睛周围的一小片皮肤。`);
				break;
			case "a burqa":
				r.push(`${His}的罩袍几乎完全遮住了${his}的脸，只能透过覆盖${his}眼睛的网纱看到一点东西。`);
				break;
			case "a chattel habit":
				r.push(`一枚金色的圆环加冕于${his}白色的兜帽之上，将${his}的习惯固定在${his}的头部。`);
				break;
			case "a succubus outfit":
				r.push(`${He}有一对假角，从${his}的发际线后方长出并向后弯曲，固定在一根被${his}头发遮住的金属丝发箍上。`);
				break;
			case "a bunny outfit":
				r.push(`一对兔耳从${his}头顶的发箍上冒出来。`);
				break;
		}
		if (slave.eyewear === "corrective glasses" || slave.eyewear === "blurring glasses" || slave.eyewear === "glasses") {
			r.push(`${He}戴着一对`);
			const clothing = App.Data.clothes.get(slave.clothes);
			if (clothing && clothing.desc && "upperFace" in clothing.desc) {
				r.push(clothing.desc.upperFace(slave));
			} else {
				switch (slave.clothes) {
					case "chains":
					case "shibari ropes":
					case "uncomfortable straps":
					case "a chattel habit":
					case "overalls":
					case "overalls and flannel":
					case "Western clothing":
						r.push(`sturdy glasses,`);
						break;
					case "restrictive latex":
						r.push(`眼镜架在头罩外，`);
						break;
					case "a ball gown":
					case "conservative clothing":
					case "cutoffs and a t-shirt":
					case "a halter top dress":
					case "a maternity dress":
					case "a courtesan dress":
						r.push(`nice frameless glasses,`);
						break;
					case "body oil":
						r.push(`big retro glasses,`);
						break;
					case "slutty business attire":
						r.push(`角质框眼镜衬托 ${his} 的商务装扮，`);
						break;
					case "a schoolgirl outfit":
						r.push(`角质框眼镜提升 ${his} 的女学生造型，`);
						break;
					case "nice business attire":
						r.push(`金属丝框眼镜来衬托${his}的商务装，`);
						break;
					case "attractive lingerie":
					case "attractive lingerie for a pregnant woman":
					case "an apron":
					case "a hijab and blouse":
						r.push(`feminine glasses,`);
						break;
					case "kitty lingerie":
						r.push(`cat-eye glasses,`);
						break;
					case "a succubus outfit":
						r.push(`厚重的钢框眼镜，`);
						break;
					case "harem gauze":
					case "slutty jewelry":
						r.push(`金丝边框眼镜，`);
						break;
					case "a burqa":
					case "a niqab and abaya":
					case "a penitent nuns habit":
					case "a klan robe":
					case "a slutty klan robe":
						r.push(`cheap glasses,`);
						break;
					case "a gothic lolita dress":
						r.push(`Victorian-styled glasses,`);
						break;
					case "a hanbok":
						r.push(`folding spectacle glasses,`);
						break;
					case "a police uniform":
						r.push(`aviator sunglasses,`);
						break;
					case "a Santa dress":
						r.push(`antique reading glasses,`);
						break;
					case "a bunny outfit":
					case "a monokini":
						r.push(`girly retro glasses,`);
						break;
					case "a hijab and abaya":
					case "a huipil":
					case "a kimono":
					case "a long qipao":
					case "a nice maid outfit":
					case "a slutty qipao":
					case "a slutty maid outfit":
						r.push(`一副老式的角质镜框眼镜，`);
						break;
					case "a fallen nuns habit":
					case "a cheerleader outfit":
					case "a slutty nurse outfit":
						r.push(`一副大胆的牛角框眼镜，`);
						break;
					case "clubslut netting":
					case "a string bikini":
					case "a nipple bikini":
					case "striped panties":
					case "a bimbo outfit":
						r.push(`一副少女风的柔和色眼镜，`);
						break;
					case "a scalemail bikini":
						r.push(`一副看起来很古老的眼镜，`);
						break;
					case "a burkini":
					case "a one-piece swimsuit":
						r.push(`swim goggles,`);
						break;
					case "slave rags":
						r.push(`old glasses,`);
						break;
					case "a slutty magical girl costume":
						r.push(`stylish, durable glasses,`);
						break;
					default:
						r.push(`简单的金属丝框眼镜，`);
				}
			}
			if (getBestVision(slave) === 0) {
				r.push(`不过，由于${he}是<span class="red">失明</span>，这些只是摆设。${He}小心翼翼地移动，以免撞到东西。`);
			} else {
				if (slave.eyewear === "blurring glasses") {
					if (anyVisionEquals(slave, 2)) {
						r.push(`旨在模糊${his}的视力，使${him}变得笨拙。`);
					} else {
						r.push(`这对${his}的<span class="yellow">近视</span>以及随之而来的笨拙毫无帮助。`);
					}
				} else if (slave.eyewear === "corrective glasses") {
					if (anyVisionEquals(slave, 1)) {
						r.push(`这能矫正 ${his} 的视力。`);
					} else {
						r.push(`那些只是摆设。`);
					}
				} else {
					r.push(`那些只是摆设。`);
				}
			}
		} else {
			if (!canSee(slave)) {
				r.push(`${He} <span class="red">失明，</span>因此行动极为小心。`);
			} else if (!canSeePerfectly(slave)) {
				if (slave.eyewear === "blurring contacts") {
					r.push(`${He}戴着旨在模糊${his}视力的隐形眼镜，让${him}变得笨拙。`);
				} else {
					r.push(`${He} 的 <span class="yellow">近视,</span>，因此有点笨手笨脚。`);
				}
			} else {
				if (slave.eyewear === "corrective contacts") {
					r.push(`${He}戴着隐形眼镜以矫正${his}的<span class="yellow">近视。</span>`);
				}
			}
		}

		if (slave.earwear === "hearing aids" || slave.earwear === "muffling ear plugs" || slave.earwear === "deafening ear plugs") {
			r.push(`在${his}的耳朵上，${he}佩戴着`);
			if (slave.earwear === "hearing aids") {
				r.push(`一对助听器，`);
				if (slave.hears > -1) {
					r.push(`这些对纠正${his}本就足够的听力几乎毫无作用。`);
				} else if (slave.hears === -1) {
					r.push(`这些用于矫正${his}的<span class="yellow">听力障碍。</span>`);
				} else if (slave.hears < -1) {
					r.push(`由于${his} <span class="red">耳聋，</span>这些毫无用处。`);
				}
			} else if (slave.earwear === "muffling ear plugs") {
				r.push(`一副小型泡沫耳塞，`);
				if (slave.hears > -1) {
					r.push(`这明显<span class="yellow">闷住了${his}的听力。</span>`);
				} else if (slave.hears === -1) {
					r.push(`这些毫无意义，因为${he}已经<span class="yellow">听力不佳。</span>`);
				} else if (slave.hears < -1) {
					r.push(`这些毫无意义，因为${he}完全<span class="red">聋了。</span>`);
				}
			} else if (slave.earwear === "deafening ear plugs") {
				r.push(`一副大型硅胶耳塞，`);
				if (slave.hears > -1) {
					r.push(`这会<span class="red">使${his}的听觉失效。</span>`);
				} else if (slave.hears === -1) {
					r.push(`这些会损害${his}的听力，严重到<span class="red">耳聋的地步。</span>`);
				} else if (slave.hears < -1) {
					r.push(`这些毫无意义，因为${he}已经<span class="red">聋了。</span>`);
				}
			}
		} else {
			if (slave.hears === -1) {
				r.push(`${He}的<span class="yellow">听力不佳，</span>因此有些紧张。`);
			} else if (slave.hears < -1) {
				r.push(`${He} <span class="red">失聪，</span>并因此变得过度多疑。`);
			}
		}
	} else {
		r.push(`${His}的脸被 Fuckdoll 服从顶部的 ${his}头一直遮盖到 ${his}的脸孔，完全看不出任何特征。`);
	}

	return r.join(" ");
};
