/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.clothingCorset = function(slave) {
	const r = [];
	const {
		he, his, He, His
	} = getPronouns(slave);
	const clothing = App.Data.clothes.get(slave.clothes);
	if (clothing && clothing.desc && "clothingCorset" in clothing.desc) {
		r.push(clothing.desc.clothingCorset(slave));
	} else {
		switch (slave.clothes) {
			case "a Fuckdoll suit":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His}的坚固束身衣内置于${his}的套装中。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His}的极端束腰结构已融入${his}的套装中。`);
				}
				break;
			case "a hijab and blouse":
			case "conservative clothing":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His}的坚固束身衣被${his}的衬衫遮住。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His} 极端的束腰被 ${his} 衬衫遮住了。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}的支撑带被${his}的衬衫遮住。`);
				}
				break;
			case "spats and a tank top":
				if (slave.boobs > 1200) {
					if (slave.bellyAccessory === "a corset") {
						r.push(`${His} 结实的束身衣露在外面，因为 ${his} 丰满的胸部把 ${his} 上衣顶了起来。`);
					} else if (slave.bellyAccessory === "an extreme corset") {
						r.push(`${His}极端的束腰因${his}丰满的胸部将${his}上衣撑起而一览无余。`);
					} else if (slave.bellyAccessory === "a support band") {
						r.push(`${His} 托腹带露在外面，因为 ${his} 丰满的胸部把 ${his} 上衣顶了起来。`);
					}
				} else {
					if (slave.bellyAccessory === "a corset") {
						r.push(`${His}的坚固束身衣被${his}的上衣遮住。`);
					} else if (slave.bellyAccessory === "an extreme corset") {
						r.push(`${His} 极端的束腰被 ${his} 上衣遮住了。`);
					} else if (slave.bellyAccessory === "a support band") {
						r.push(`${His}托腹带被${his}上衣遮住。`);
					}
				}
				break;
			case "chains":
				if (slave.bellyAccessory === "a corset") {
					r.push(`皮套包裹的链条在${his}的腰间形成束腰。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${He}被一件非常紧的束腰裹住，那束腰由皮革包覆的铁带制成，带有可连接到锁链的孔眼。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}的支撑带埋在${his}的锁链下。`);
				}
				break;
			case "Western clothing":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His}的坚固束身衣被${his}的法兰绒衫遮住。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His} 极端的束腰被 ${his} 法兰绒上衣遮住了。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}的支撑带被${his}的法兰绒衫遮住。`);
				}
				break;
			case "body oil":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His}结实的束腰是${his}唯一真正的衣物。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His} 极端束腰是 ${his} 唯一真正的衣物。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}支撑带是${his}唯一真正的衣物。`);
				}
				break;
			case "a toga":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His}的坚固束身衣被托加长袍遮住。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His} 极端的束腰被托加袍遮住了。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}托腹带被托加袍遮住。`);
				}
				break;
			case "a huipil":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His}的坚固束身衣从两侧可见。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`从两侧可以看到 ${His} 极端的束腰。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}托腹带从两侧可见。`);
				}
				break;
			case "a slutty qipao":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His}的坚固束身衣被丝绸遮住。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His} 极端的束腰被丝绸遮住了。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}托腹带被丝绸遮住。`);
				}
				break;
			case "uncomfortable straps":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${He}穿着皮革束腰，用钩子扣在带子上。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${He} 穿着一件极端的皮革束胸，与绑带扣在一起。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}的支撑带埋在${his}的绑带下。`);
				}
				break;
			case "shibari ropes":
				if (slave.bellyAccessory === "a corset") {
					r.push(`围绕${his}腰部的密集粗绳网形成了有效的束腰。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His}的绳索绑成由麻编织的极端束腰。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}的支撑带埋在${his}的绳索下。`);
				}
				break;
			case "restrictive latex":
				if (slave.bellyAccessory === "a corset") {
					r.push(`乳胶衣带有内置束腰。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`乳胶材质具有惩罚性极强的整套束身衣。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}托腹带被乳胶衣遮住。`);
				}
				break;
			case "a latex catsuit":
				if (slave.bellyAccessory === "a corset") {
					r.push(`一件下胸围束腰紧束${his}的腰部，并确保体态端正。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`一件紧身束腰内衣将${his}的腰部紧紧束住，确保了正确的姿势。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}托腹带被乳胶衣遮住。`);
				}
				break;
			case "attractive lingerie":
			case "attractive lingerie for a pregnant woman":
			case "kitty lingerie":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${He}穿着相配的漂亮蕾丝束腰。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${He}穿着相配的紧身鲸骨束腰。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His} 支撑带清晰可见。`);
				}
				break;
			case "a succubus outfit":
			case "a courtesan dress":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His} 束腰内含钢骨，以真正发挥效果。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His}的束身衣包括惩罚性紧绷的钢骨，以达到真实效果。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}托腹带叠穿在${his}束身衣下。`);
				}
				break;
			case "a fallen nuns habit":
				if (slave.bellyAccessory === "a corset") {
					r.push(`乳胶衣带有内置束腰。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`乳胶材质具有惩罚性极强的整套束身衣。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}托腹带叠穿在${his}束身衣下。`);
				}
				break;
			case "a chattel habit":
				if (slave.bellyAccessory === "a corset") {
					r.push(`这套服装包括一件醒目的白色束腰，配有金色支条。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`这套服装包括一件极紧的白色束身衣，配有金色撑骨。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}托腹带透过${his}修女服可见。`);
				}
				break;
			case "a penitent nuns habit":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His} 束身衣被遮住了，但非常不舒服。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His} 束身衣被遮住了，但勒得极度不舒服。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}托腹带被${his}修女服遮住。`);
				}
				break;
			case "a string bikini":
			case "a nipple bikini":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His}的束腰颜色很有趣，但与${his}的比基尼仍然很不搭。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His} 的荒唐束腰颜色挺有趣，但与 ${his} 的比基尼仍然很不搭。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}的支撑带颜色很有趣，但和${his}比基尼仍然很不搭。`);
				}
				break;
			case "a scalemail bikini":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His} 的束腰颜色暗淡，与 ${his} 的比基尼很不搭。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His}那件荒唐的束腰颜色暗淡，与${his}的比基尼严重不搭。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}的支撑带与${his}的比基尼很不搭。`);
				}
				break;
			case "striped panties":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His} 的束身衣颜色有趣，衬托着 ${his} 可爱的内裤。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His} 荒诞的束腰颜色很有趣，与${his}可爱的内裤很相配。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His} 支撑带颜色很有趣，与 ${his} 可爱内裤很相配。`);
				}
				break;
			case "a cheerleader outfit":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His}上衣带有不显眼的束腰。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His} 的上衣带有严苛的束腰。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}的上衣几乎遮不住${his}的支撑带。`);
				}
				break;
			case "clubslut netting":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His}束腰颜色很有趣，但与${his}网纱仍然很不搭。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His} 的荒唐束腰颜色挺有趣，但与 ${his} 的网纱仍然很不搭。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}的支撑带颜色很有趣，但和${his}网纱仍然很不搭。`);
				}
				break;
			case "cutoffs and a t-shirt":
				if (slave.bellyAccessory === "a corset") {
					r.push(`T恤遮住了${his}的束身衣。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`T恤遮住了${his}的紧身束腰。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}的支撑带被${his}的T恤遮住了。`);
				}
				break;
			case "slutty business attire":
			case "nice business attire":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His} 夹克完全遮住了 ${his} 束腰。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His} 的夹克完全遮住了${his}荒唐的束腰。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}托腹带被${his}夹克遮住。`);
				}
				break;
			case "a ball gown":
				if (slave.bellyAccessory === "a corset") {
					r.push(`这件连衣裙带有优雅的一体式束胸。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`这条裙子内置了极端的束腰结构。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}托腹带被${his}长袍遮住。`);
				}
				break;
			case "a halter top dress":
			case "an evening dress":
				if (slave.bellyAccessory === "a corset") {
					r.push(`这件连衣裙带有优雅的一体式束胸。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`这条裙子内置了极端的束腰结构。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}的支撑带被${his}的连衣裙遮住。`);
				}
				break;
			case "a mini dress":
				if (slave.bellyAccessory === "a corset") {
					r.push(`这件连衣裙还巧妙地兼作上托束胸。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`这条连衣裙还巧妙地兼作极致的托胸束腰。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}的支撑带被${his}的连衣裙遮住。`);
				}
				break;
			case "a comfortable bodysuit":
				if (slave.bellyAccessory === "a corset") {
					r.push(`它的中部经过加固，可作束腰使用。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`它的中部经过强力加固，用作无情的束腰。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}的支撑带被${his}的连体衣遮住。`);
				}
				break;
			case "a leotard":
				if (slave.bellyAccessory === "a corset") {
					r.push(`连体紧身衣的中部经过加固，能起到束腰的作用。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`连体衣的中部经过强力加固，充当无情的束腰。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}托腹带被${his}紧身连衣裤遮住。`);
				}
				break;
			case "a burkini":
			case "a one-piece swimsuit":
				if (slave.bellyAccessory === "a corset") {
					r.push(`泳衣的中部经过加固，起到束腰的作用。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`泳衣的中部经过强力加固，起到无情束腰的作用。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}托腹带藏在${his}泳装下。`);
				}
				break;
			case "a monokini":
				if (slave.bellyAccessory === "a corset") {
					r.push(`一件束身衣从泳衣的上缘露出来。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`一件极限束腰从泳衣顶部露了出来。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His} 支撑带从泳衣顶部露了出来。`);
				}
				break;
			case "overalls":
			case "overalls and flannel":
				if (slave.bellyAccessory === "a corset") {
					r.push(`一件束身衣从背带裤的上缘露出来。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`一件极限束腰从工装裤顶部露了出来。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His} 支撑带从背带裤顶部露了出来。`);
				}
				break;
			case "an apron":
				if (slave.bellyAccessory === "a corset") {
					r.push(`围裙遮住了${his}束腰的前部。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`围裙遮住了${his}极紧束腰的前部。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`围裙遮住了${his}支撑腰封的前部。`);
				}
				break;
			case "a cybersuit":
				if (slave.bellyAccessory === "a corset") {
					r.push(`束腰紧贴地包裹着连体衣。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`一件极端的束身衣紧紧裹住紧身衣。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}托腹带藏在${his}连体衣下。`);
				}
				break;
			case "a tight Imperial bodysuit":
				if (slave.bellyAccessory === "a corset") {
					r.push(`束腰紧贴地包裹着连体衣。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`一件极端的束身衣紧紧裹住紧身衣。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}托腹带藏在${his}连体衣下。`);
				}
				break;
			case "a bunny outfit":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His} 的兔女郎装带有内置束腰。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His}的兔女郎装内置了极端的束腰设计。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}托腹带被${his}连体内衣遮住。`);
				}
				break;
			case "a slutty maid outfit":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His} 的女仆装自带束腰。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His} 的女仆装内置了极端的束腰结构。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}的支撑带被${his}的女仆装遮住了。`);
				}
				break;
			case "a nice maid outfit":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His} 的女仆装自带束腰。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His}制服内置了极端的束腰设计。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}的支撑带被${his}的女仆装遮住了。`);
				}
				break;
			case "a slutty nurse outfit":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His} 夹克完全遮住了 ${his} 束腰。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His} 的夹克完全遮住了${his}荒唐的束腰。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}托腹带被${his}夹克遮住。`);
				}
				break;
			case "a nice nurse outfit":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His}医护服完全遮住了${his}的束腰。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His} 的刷手服完全遮住了 ${his} 荒唐的束腰。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}托腹带被${his}洗手衣遮住。`);
				}
				break;
			case "a schoolgirl outfit":
				if (slave.bellyAccessory === "a corset") {
					r.push(`透过${his}衬衫可以看到${his}紧身胸衣的轮廓。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${his}的衬衫下透出${his}那夸张束胸的轮廓。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`从${his}的衬衫下能看到${His}的支撑带。`);
				}
				break;
			case "a hanbok":
			case "a kimono":
				if (slave.bellyAccessory === "a corset") {
					r.push(`漂亮的丝绸完全遮住了 ${his} 的束胸。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`漂亮的丝绸完全遮住了${his}那荒诞的束腰。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`漂亮的丝绸完全遮住了${his}的支撑带。`);
				}
				break;
			case "a klan robe":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His}束身衣被${his}长袍遮住。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His}夸张的束腰隐藏在${his}长袍下。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}的支撑带被${his}的长袍遮住了。`);
				}
				break;
			case "a burqa":
			case "a hijab and abaya":
			case "a niqab and abaya":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His}束腰和其他一切一样被妥善隐藏。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His}夸张的束胸与其他一切都被妥善隐藏。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}支撑带和其他一切都被妥善隐藏了。`);
				}
				break;
			case "a gothic lolita dress":
			case "a Santa dress":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${his}连衣裙的厚实面料遮住了${his}束腰。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${his}连衣裙的厚实布料遮住了${his}的极端束腰。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${his}连衣裙的厚实布料遮住了${his}的支撑带。`);
				}
				break;
			case "a military uniform":
			case "a mounty outfit":
			case "a red army uniform":
			case "a schutzstaffel uniform":
			case "a slutty schutzstaffel uniform":
			case "a police uniform":
			case "a confederate army uniform":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His} 的束腰上衣遮住了 ${his} 的紧身胸衣。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His}束腰外衣遮住了${his}极端的束腰。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}托腹带被${his}束腰外衣遮住。`);
				}
				break;
			case "a biyelgee costume":
			case "a dirndl":
			case "a long qipao":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His} 连衣裙遮住了 ${his} 的束腰。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His} 连衣裙遮住了${his}极致的束腰。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}的支撑带被${his}的连衣裙遮住。`);
				}
				break;
			case "battlearmor":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His}的盔甲遮住了${his}的束腰。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His}的盔甲掩盖了${his}极端的束腰。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}托腹带藏在${his}盔甲下。`);
				}
				break;
			case "Imperial Plate":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His}的盔甲遮住了${his}的束腰。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His}的盔甲掩盖了${his}极端的束腰。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}托腹带藏在${his}盔甲下。`);
				}
				break;
			case "lederhosen":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His} 束腰内置于 ${his} 服装的吊带中。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His} 极端的束腰结构被做进了 ${his} 服装的吊带里。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}托腹带被${his}服装遮住。`);
				}
				break;
			case "battledress":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His}束腰绑在${his}衬衫外面。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His}那滑稽的束腰被绑在${his}的衬衫外面。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}托腹带被${his}衬衫遮住。`);
				}
				break;
			case "harem gauze":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His}的束腰虽然实用，却缀满小铃铛和护符，透过薄纱闪闪发光。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His}那件荒诞的束腰虽然残酷地实用，却缀满了小铃铛和饰物，透过薄纱闪闪发光。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}的支撑带上缀满小铃铛和饰物，透过薄纱闪闪发光。`);
				}
				break;
			case "slutty jewelry":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His}束腰是${his}唯一真正的衣物。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His} 极端束腰是 ${his} 唯一真正的衣物。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}支撑带是${his}唯一真正的衣物。`);
				}
				break;
			case "a maternity dress":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His}的坚固束身衣被${his}的衬衫遮住。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His} 极端的束腰被 ${his} 衬衫遮住了。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}的支撑带被${his}的衬衫遮住。`);
				}
				break;
			case "stretch pants and a crop-top":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His} 结实的束腰完全暴露在${his}上下装之间。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His} 极端的束腰在 ${his} 的上衣和下装之间完全暴露。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His} 的承托带完全暴露在${his}的上衣与下装之间。`);
				}
				break;
			case "a nice pony outfit":
			case "a slutty pony outfit":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His} 结实的束腰很好地衬托了 ${his} 的装扮。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His} 极致的束腰完美衬托了${his}服装。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}托腹带藏在${his}服装内。`);
				}
				break;
			case "a tube top and thong":
			case "striped underwear":
			case "leather pants and a tube top":
			case "sport shorts and a sports bra":
			case "a slutty klan robe":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His} 结实的束腰完全暴露在${his}上下装之间。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His} 极端的束腰在 ${his} 的上衣和下装之间完全暴露。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His} 支撑带完全暴露在${his}上下装之间。`);
				}
				break;
			case "a bra":
			case "a striped bra":
			case "a sports bra":
			case "a thong":
			case "panties":
			case "a tube top":
			case "a skimpy loincloth":
			case "boyshorts":
			case "cutoffs":
			case "jeans":
			case "sport shorts":
			case "leather pants":
			case "leather pants and pasties":
			case "panties and pasties":
			case "pasties":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His}结实的束腰完全暴露在外。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His} 极致的束腰完全暴露出来。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}支撑带完全暴露。`);
				}
				break;
			case "a button-up shirt and panties":
			case "a button-up shirt":
			case "a sweater":
			case "a tank-top":
			case "a sweater and panties":
			case "a t-shirt":
			case "a tank-top and panties":
			case "a t-shirt and thong":
			case "an oversized t-shirt and boyshorts":
			case "an oversized t-shirt":
			case "a t-shirt and jeans":
			case "sport shorts and a t-shirt":
			case "a t-shirt and panties":
			case "a sweater and cutoffs":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His}的坚固束身衣被${his}的衣物遮住。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His} 极端的束腰被 ${his} 衣物遮住了。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}的支撑带被${his}的衣物遮住。`);
				}
				break;
			case "a bimbo outfit":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His} 的束腰是一件有趣颜色，衬托出 ${his} 妓女般的外表。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His}荒谬的束身衣颜色很有趣，衬托出${his}的卖淫模样。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His} 支持乐队是一种有趣的颜色，并能衬托 ${his} 浪荡的外表。`);
				}
				break;
			case "slave rags":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His} 结实的束腰穿在身上，但很实用。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His}极端紧束的束腰已相当陈旧，但仍能使用。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His} 支撑带戴着，但很实用。`);
				}
				break;
			case "a slutty magical girl costume":
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His}的配套束腰穿在${his}的连体衣外面。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His} 的同色系夸张束腰穿在 ${his} 的连体衣外面。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}配色的支撑带几乎因${his}的贴身连体衣而显得多余。`);
				}
				break;
			// WIP
			case "a valkyrie outfit":
				if (slave.bellyAccessory === "a corset") {
					r.push(`束胸是${his}装甲上衣不可或缺的一部分。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`极限束腰是${his}装甲上衣不可或缺的组成部分。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His} 支撑带几乎看不见，因为它被${his}的装甲上衣遮住了。`);
				}
				break;
			case "a coat and corset":
				if (slave.bellyAccessory === "a corset") {
					r.push(`如果${he}敞开${his}外套，束胸就清晰可见。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`如果${he}敞开${his}外套，极限束腰就清晰可见。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}的支撑带几乎看不见，因为它被${his}的束腰遮住了。`);
				}
				break;
			case "a tribal outfit":
			case "a samba outfit":
				if (slave.bellyAccessory === "a corset") {
					r.push(`束腰清晰可见，同样饰有珠子。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`极端的束腰清晰可见，同样装饰着珠子。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His} 支撑带几乎看不见，因为它看起来像一条装饰性腹链。`);
				}
				break;
			case "a superhero outfit":
			case "a streetwear outfit":
			case "a leather outfit":
			case "a tropical outfit":
			case "a babydoll":
			case "a baroque dress":
			case "a country outfit":
			case "a cocktail dress":
			case "an ice queen outfit":
			case "a magical girl costume":
			case "a sundress":
			case "a red priestess outfit":
			case "an eastern european outfit":
			case "a wedding dress":
			case "an armored dress":
			case "a frilly bikini":
			case "a cardigan":
			case "a turtleneck and miniskirt":
				break;
			// end WIP
			default:
				if (slave.bellyAccessory === "a corset") {
					r.push(`${His}束腰是${his}唯一真正的衣物。`);
				} else if (slave.bellyAccessory === "an extreme corset") {
					r.push(`${His} 极端束腰是 ${his} 唯一真正的衣物。`);
				} else if (slave.bellyAccessory === "a support band") {
					r.push(`${His}支撑带是${his}唯一真正的衣物。`);
				}
		}
	}

	return r.join(" ");
};
