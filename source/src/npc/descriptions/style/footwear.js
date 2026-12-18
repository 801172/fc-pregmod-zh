// cSpell:ignore jika-tabi, strappy

/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.footwear = function (slave) {
	const r = [];
	const {
		he, him, his, He, His, woman
	} = getPronouns(slave);


	if (hasAnyLegs(slave) && !hasAnyQuadrupedLegs(slave)) {
		const bothFeet = hasBothLegs(slave);
		const feet = bothFeet ? "feet" : "foot";

		switch (slave.clothes) {
			case "a hijab and blouse":
			case "conservative clothing":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双舒适的凉鞋。`);
						} else {
							r.push(`a comfortable sandal.`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双优质皮靴。`);
						} else {
							r.push(`一只不错的皮靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双舒适的高跟鞋。`);
						} else {
							r.push("a comfortable heel.");
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双舒适的浅口鞋。`);
						} else {
							r.push(`a comfortable heel`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双高得惊人的高跟鞋。`);
						} else {
							r.push(`大胆的超高跟鞋。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双舒适的厚底鞋。`);
						} else {
							r.push(`舒适的厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双舒适的厚底高跟鞋。`);
						} else {
							r.push(`舒适的厚底高跟。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双大胆的高跟鞋，配有同样令人兴奋的厚底。`);
						} else {
							r.push(`大胆的超高跟鞋，配有同样令人心跳的厚底。`);
						}
						break;
					default:
						r.push(`${his}裸露的${feet}上什么也没有。`);
				}
				break;
			case "chains":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`每只脚踝处都带有镣铐的搭扣凉鞋。`);
						} else {
							r.push(`一只带扣凉鞋，在${his}脚踝处带有镣铐。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`功能性靴子，每只脚踝都带有镣铐。`);
						} else {
							r.push(`一只功能靴，${his}脚踝处带着镣铐。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`结实的高跟鞋，由金属搭扣固定，每个脚踝上都戴着镣铐。`);
						} else {
							r.push(`一只坚固的高跟鞋，用金属搭扣固定，${his}脚踝上还戴着镣铐。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`结实的厚底高跟鞋，用紧链固定，链条缠绕在每只脚踝上。`);
						} else {
							r.push(`一只结实的粗跟鞋，用一条缠绕在${his}脚踝上的紧链固定。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`高得令人痛苦、用搭扣固定的金属高跟鞋，每个脚踝上都戴着镣铐。`);
						} else {
							r.push(`一只高得令人痛苦、用带扣固定的金属鞋跟，${his}脚踝上还戴着镣铐。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`金属厚底鞋，每只脚踝处都带有镣铐。`);
						} else {
							r.push(`一只金属厚底鞋，在${his}脚踝处带有镣铐。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`结实的厚底高跟鞋，用金属扣固定，每只脚踝上都戴着镣铐。`);
						} else {
							r.push(`一只结实的厚底高跟鞋，用金属扣固定，${his}的脚踝上还带着镣铐。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`高得惊人的金属细高跟，配有令人胆寒的超高防水台，用带扣固定，并在脚踝处铐上束缚。`);
						} else {
							r.push(`一只高得令人痛苦的金属高跟鞋，配有高得可怕的厚底，由搭扣固定，并铐在${his}脚踝上。`);
						}
						break;
					default:
						r.push(`nothing.`);
				}
				break;
			case "Western clothing":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`soft leather moccasins.`);
						} else {
							r.push(`一只柔软的皮革莫卡辛鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`压花皮革牛仔靴。`);
						} else {
							r.push(`一只压花皮靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`高跟牛仔靴。`);
						} else {
							r.push(`一只高跟牛仔靴。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`泵形牛仔靴。`);
						} else {
							r.push(`一只浅口鞋形状的牛仔靴。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`高及大腿的雕花皮制牛仔靴，鞋跟高得危险。`);
						} else {
							r.push(`一只及大腿的皮革牛仔靴，配有危险的高跟。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`platformed cowboy boots.`);
						} else {
							r.push(`一只厚底牛仔靴。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`带防水台的高跟牛仔靴。`);
						} else {
							r.push(`一只带厚底的牛仔高跟靴。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`雕花皮制牛仔靴，配有高得离谱的厚底鞋跟，迫使${him}走路时双腿呈罗圈状。`);
						} else {
							r.push(`一只压花皮革牛仔靴，配有高得离谱的厚底高跟。`);
						}
						break;
					default:
						if (bothFeet) {
							r.push(`bare cowpoke feet.`);
						} else {
							r.push(`一只赤裸的牛仔脚。`);
						}
				}
				break;
			case "overalls":
			case "overalls and flannel":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`除了一双防泥运动鞋。`);
						} else {
							r.push(`除了一双防泥运动鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`除了一双实用的皮靴外。`);
						} else {
							r.push(`除了一只实用的皮靴外。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`除了一双朴素的皮质高跟鞋外。`);
						} else {
							r.push(`除了一只简单的皮高跟鞋外。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`除了一双防泥浅口鞋。`);
						} else {
							r.push(`除了一双防泥鞋跟`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`除了一双极高的皮革高跟鞋外。`);
						} else {
							r.push(`除了一只极高的皮革高跟鞋。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`除了一双耐穿的厚底鞋外。`);
						} else {
							r.push(`除了一只耐用的厚底鞋外。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`除了一双结实的厚底高跟鞋外。`);
						} else {
							r.push(`除了一只结实的厚底高跟鞋外。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`除了一双极高的厚底高跟鞋外。`);
						} else {
							r.push(`除了一只极高的厚底高跟鞋。`);
						}
						break;
					default:
						r.push(`向下到${his} ${feet}。`);
				}

				break;
			case "body oil":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`a pair of trainers`);
						} else {
							r.push(`a single trainer`);
						}
						r.push(`准备好锻炼了。`);
						break;
					case "boots":
						if (bothFeet) {
							r.push(`过膝的脱衣舞靴，因为它们`);
						} else {
							r.push(`一只及大腿的脱衣舞靴，因为它`);
						}
						r.push(`${his} 唯一能打扮的方式。`);
						break;
					case "heels":
						if (bothFeet) {
							r.push(`heeled trainers,`);
						} else {
							r.push(`a heeled trainer,`);
						}
						r.push(`既显得健美又显得性感。`);
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`pump-shaped trainers,`);
						} else {
							r.push(`一只高跟鞋造型的运动鞋，`);
						}
						r.push(`为了打造一个性感的运动造型。`);
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`能支撑脚踝的高跟鞋，迫使${him}尽可能抬高而不受伤。`);
						} else {
							r.push(`一双支撑脚踝的高跟鞋，高得${he}甚至站不起来。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`a pair of trainers`);
						} else {
							r.push(`a single trainer`);
						}
						r.push(`有着适合锻炼的坚固平台。`);
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`脚踝支撑式厚底高跟鞋`);
						} else {
							r.push(`一种支撑脚踝的厚底高跟鞋`);
						}
						r.push(`保护 ${him} 免受扭伤。`);
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`极高但能支撑脚踝的防水台高跟鞋`);
						} else {
							r.push(`一只超高但能支撑脚踝的厚底高跟鞋`);
						}
						r.push(`保护 ${him} 免受扭伤。`);
						break;
					default:
						r.push(`在${his}赤裸的${feet}顶部只有薄薄一层油。`);
				}
				break;
			case "a toga":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双皮革凉鞋`);
						} else {
							r.push(`a leather sandal`);
						}
						r.push(`鞋底上镶嵌着“FUCK ME”的镜像文字，这样当${he}在沙地上行走时，信息就会出现在${his}的脚印中。`);
						if (!canWalk(slave)) {
							r.push(`当然，前提是${he}还能走路。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`依然舒适的高筒皮靴凉鞋`);
						} else {
							r.push(`一只依然舒适的高跟皮凉靴`);
						}
						if (canWalk(slave)) {
							r.push(`after walking`);
							if (V.showInches === 2) {
								r.push(`25 miles`);
							} else {
								r.push(`40 kilometers`);
							}
							r.push(`in one`);
						} else {
							r.push(`all throughout the`);
						}
						r.push(`day.`);
						break;
					case "heels":
						if (bothFeet) {
							r.push(`heeled sandals`);
						} else {
							r.push(`a heeled sandal`);
						}
						r.push(`鞋底压印着镜像的“操我”字样，这样如果${he}走在沙地上，${his}的脚印中就会显现出这句话。`);
						if (!canWalk(slave)) {
							r.push(`当然，前提是${he}还能走路。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`pump-like sandals`);
						} else {
							r.push(`a pump-like sandal`);
						}
						r.push(`鞋底压印着“让我受孕”的反像，这样如果${he}走在沙地上，这条信息就会显现在${his}的脚印里。`);
						if (!canWalk(slave)) {
							r.push(`当然，前提是${he}还能走路。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`extremely tall heels`);
						} else {
							r.push(`一只极高的鞋跟`);
						}
						r.push(`鞋底上镶嵌着“FUCK ME”的镜像文字，这样当${he}在沙地上行走时，信息就会出现在${his}的脚印中。`);
						if (!canWalk(slave)) {
							r.push(`当然，前提是${he}还能走路。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双厚底凉鞋`);
						} else {
							r.push(`a platform sandal`);
						}
						r.push(`鞋底压印着镜像的“骑我”字样，这样如果${he}走在沙地上，${his}的脚印中就会显现出这句话。`);
						if (!canWalk(slave)) {
							r.push(`当然，前提是${he}还能走路。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`platform heels`);
						} else {
							r.push(`a platform heel`);
						}
						r.push(`鞋底上镶嵌着“FUCK ME”的镜像文字，这样当${he}在沙地上行走时，信息就会出现在${his}的脚印中。`);
						if (!canWalk(slave)) {
							r.push(`当然，前提是${he}还能走路。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`极高的厚底高跟鞋`);
						} else {
							r.push(`极高的厚底高跟鞋`);
						}
						r.push(`鞋底上刻着阴茎，鞋跟上刻着嘴唇，因此如果${he}在沙子上行走，${his}的脚印里就会留下口交的痕迹。`);
						if (!canWalk(slave)) {
							r.push(`当然，前提是${he}还能走路。`);
						}
						break;
					default:
						if (bothFeet) {
							r.push(`bare feet.`);
						} else {
							r.push(`a bare foot.`);
						}
				}
				break;
			case "a huipil":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`little leather sandals.`);
						} else {
							r.push(`一只小皮凉鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`高筒皮靴，配细绳鞋带和木质鞋跟。`);
						} else {
							r.push(`一只高筒皮靴，细绳鞋带，木质鞋跟。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`漂亮的木质皮革细高跟鞋，配有装饰鞋跟。`);
						} else {
							r.push(`一只漂亮的木质皮革细高跟鞋，鞋跟带有装饰。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`漂亮的木质皮革浅口鞋，配有装饰鞋跟。`);
						} else {
							r.push(`一只漂亮的木质皮革高跟鞋，鞋跟带有装饰。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`带皮革绑带的高木跟鞋。`);
						} else {
							r.push(`一只带皮革绑带的高木跟鞋`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`简易的木质和皮革厚底鞋。`);
						} else {
							r.push(`一只简单的木质皮革厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`漂亮的木质与皮革细高跟鞋`);
						} else {
							r.push(`一只精美的木质皮革细高跟鞋`);
						}
						r.push(`带有装饰性厚底和鞋跟。`);
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`高耸的装饰木制与皮革厚底高跟鞋。`);
						} else {
							r.push(`一只高耸的、装饰华丽的木质皮革厚底鞋跟。`);
						}
						break;
					default:
						if (bothFeet) {
							r.push(`bare feet`);
						} else {
							r.push(`a bare foot`);
						}
						r.push(`带着一条小小的脚踝链。`);
				}
				break;
			case "a skimpy loincloth":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`barbarous leather sandals.`);
						} else {
							r.push(`一只野蛮风格的皮质凉鞋`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`野蛮风格的皮靴，配着细皮绳和骨制鞋跟。`);
						} else {
							r.push(`一只野蛮的皮靴，配有细鞋带和骨头鞋跟。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`barbarous leather stilettos`);
						} else {
							r.push(`一只野蛮风格的皮质细高跟鞋`);
						}
						r.push(`带有装饰性的骨制鞋跟。`);
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`barbarous leather pumps`);
						} else {
							r.push(`一只野蛮风格的皮质高跟鞋`);
						}
						r.push(`带有装饰性的骨制鞋跟。`);
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`野蛮风格的高跟粗跟鞋`);
						} else {
							r.push(`一只野蛮粗犷的高骨细跟鞋`);
						}
						r.push(`with leather straps.`);
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`barbarous leather sandals`);
						} else {
							r.push(`一只野蛮风格的皮质凉鞋`);
						}
						r.push(`带有坚固的骨制平台。`);
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`barbarous leather stilettos`);
						} else {
							r.push(`一只野蛮风格的皮质细高跟鞋`);
						}
						r.push(`带有装饰性骨质台和鞋跟。`);
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`野蛮的高骨厚底高跟鞋`);
						} else {
							r.push(`一只带有皮带、野蛮风格的高骨厚底鞋跟`);
						}
						r.push(`with leather straps.`);
						break;
					default:
						if (bothFeet) {
							r.push(`bare feet.`);
						} else {
							r.push(`a bare foot.`);
						}
				}
				break;
			case "a slutty qipao":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`little silk slippers.`);
						} else {
							r.push(`一只小丝绸拖鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`elegant leather boots.`);
						} else {
							r.push(`一只优雅的皮靴`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`brightly colored heels.`);
						} else {
							r.push(`一只色彩鲜艳的高跟鞋`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`brightly colored pumps.`);
						} else {
							r.push(`一只色彩鲜艳的高跟鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`模仿缠足效果的超高跟鞋。`);
						} else {
							r.push(`一只模仿缠足效果的极端高跟鞋。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`色彩鲜艳的厚底鞋。`);
						} else {
							r.push(`一只色彩鲜艳的厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`模仿缠足的小巧厚底高跟鞋。`);
						} else {
							r.push(`一只模仿缠足的小型厚底鞋跟。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`紧紧束缚着${his}双脚的极端防水台高跟鞋。`);
						} else {
							r.push(`一只紧紧束缚${his}脚的极端厚底高跟鞋。`);
						}
						break;
					default:
						if (bothFeet) {
							r.push(`bare stockinged feet.`);
						} else {
							r.push(`一只仅穿长袜的脚。`);
						}
				}
				break;
			case "uncomfortable straps":
				r.push(`straps that`);
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`沿着${his}双腿向下延伸，末端是每只脚踝都带有镣铐的凉鞋。`);
						} else {
							r.push(`沿 ${his} 的腿向下延伸，末端是一只脚踝处带有镣铐的凉鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`沿 ${his} 的腿向下延伸，末端是每只脚踝都带有镣铐的工装靴。`);
						} else {
							r.push(`沿着${his}的腿延伸，末端是实用靴，脚踝处还带有镣铐。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`沿着${his}的双腿延伸，末端是皮质高跟，每只脚踝处都带有镣铐。`);
						} else {
							r.push(`沿着 ${his} 的腿向下延伸，末端是脚踝处带有镣铐的高跟皮靴。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`沿着${his}双腿向下延伸，末端是皮革高跟鞋。`);
						} else {
							r.push(`沿着${his}的腿一路向下，末端是皮质高跟。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`以高跟皮靴收尾，迫使${him}几乎踮脚站立。`);
						} else {
							r.push(`以高跟皮靴收尾，迫使${him}整天爬行。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`沿 ${his} 的腿向下延伸，末端是每只脚踝都带有镣铐的厚底鞋。`);
						} else {
							r.push(`沿着${his}的腿延伸，末端是防水台鞋，脚踝处还带有镣铐。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`沿 ${his} 的腿向下延伸，末端是每只脚踝都带有镣铐的厚底高跟鞋。`);
						} else {
							r.push(`沿着${his}的腿延伸，末端是防水台高跟鞋，脚踝处还带有镣铐。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`以厚底高跟靴收尾，迫使${him}摇摇晃晃地踮脚保持平衡。`);
						} else {
							r.push(`以厚底高跟靴收尾，迫使${him}整天爬行。`);
						}
						break;
					default:
						if (bothFeet) {
							r.push(`末端在每只脚跟处扣着镣铐，使 ${his} 的双脚赤裸。`);
						} else {
							r.push(`末端在脚跟处扣着镣铐，使 ${his} 的脚赤裸。`);
						}
				}
				break;
			case "shibari ropes":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双绳编凉鞋。`);
						} else {
							r.push(`a rope sandal`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双帆布靴`);
						} else {
							r.push(`a canvas boot`);
						}
						r.push(`连接着其余的 ${his} 根绳索。`);
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双绳带高跟凉鞋`);
						} else {
							r.push(`a rope sandal heel`);
						}
						r.push(`连接着其余的 ${his} 根绳索。`);
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双绳带高跟浅口鞋`);
						} else {
							r.push(`a rope sandal heel`);
						}
						r.push(`连接着其余的 ${his} 根绳索。`);
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双绳制凉鞋高跟，迫使 ${him} 几乎踮起脚尖站立。它们`);
						} else {
							r.push(`一双绳编高跟凉鞋高得迫使${him}整日爬行。它`);
						}
						r.push(`连接着其余的 ${his} 根绳索。`);
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双绳带厚底凉鞋。`);
						} else {
							r.push(`一只绳带厚底凉鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双绳带厚底高跟凉鞋`);
						} else {
							r.push(`一只带绳带的厚底凉鞋高跟`);
						}
						r.push(`连接着其余的 ${his} 根绳索。`);
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双绳制厚底凉鞋高跟，迫使 ${him} 踮起脚尖站立。它们`);
						} else {
							r.push(`一双绳编厚底凉鞋高得迫使${him}整日爬行。它`);
						}
						r.push(`连接着其余的 ${his} 根绳索。`);
						break;
					default:
						if (bothFeet) {
							r.push(`在脚踝处结束，让${his}的双脚裸露。`);
						} else {
							r.push(`到脚踝处结束，露出${his}的一只脚。`);
						}
				}
				break;
			case "restrictive latex":
			case "a fallen nuns habit":
				r.push(`latex which`);
				switch (slave.shoes) {
					case "flats":
						r.push(`也覆盖了${his}的${feet}。`);
						break;
					case "boots":
						if (bothFeet) {
							r.push(`末端是一双靴子`);
						} else {
							r.push(`ends in a boot`);
						}
						r.push(`由相同材料制成。`);
						break;
					case "heels":
						if (bothFeet) {
							r.push(`末端是一双高跟鞋`);
						} else {
							r.push(`ends in a high heel`);
						}
						r.push(`由相同材料制成。`);
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`末端是一双高跟浅口鞋`);
						} else {
							r.push(`ends in a high heel`);
						}
						r.push(`由相同材料制成。`);
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`以一双高得令人痛苦的高跟鞋收尾`);
						} else {
							r.push(`末端是痛苦的高跟鞋`);
						}
						r.push(`由相同材料制成，所以${he}这么高一定`);
						if (canWalk(slave)) {
							r.push(`走路几乎踮着脚，形状使${he}必须撅起${his}屁股才能站稳。`);
						} else if (canStand(slave)) {
							r.push(`几乎踮着脚尖站着，还得把 ${his} 的屁股撅出去才能站稳。`);
						} else {
							r.push(`由于站立几乎不可能，更不用说移动了，只能爬行到处走。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`末端是一双厚底鞋`);
						} else {
							r.push(`末端是一只厚底鞋`);
						}
						r.push(`由相同材料制成。`);
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`以一双高防水台高跟鞋收尾`);
						} else {
							r.push(`末端是高防水台鞋跟`);
						}
						r.push(`由相同材料制成。`);
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`以一双高得痛苦的高台高跟鞋收尾`);
						} else {
							r.push(`末端是极高得令人痛苦的防水台高跟鞋`);
						}
						r.push(`由相同材料制成，所以${he}这么高一定`);
						if (canWalk(slave)) {
							r.push(`踮起脚尖，把${his}屁股撅出去，才能勉强站稳保持平衡。`);
						} else if (canStand(slave)) {
							r.push(`踮起脚尖，把${his}的屁股撅出去，才能勉强保持平衡。`);
						} else {
							r.push(`由于站立几乎不可能，更不用说移动了，只能爬行到处走。`);
						}
						break;
					default:
						if (bothFeet) {
							r.push(`到脚踝处结束，露出${his}的双脚。`);
						} else {
							r.push(`到脚踝处结束，露出${his}的一只脚`);
						}
				}
				break;
			case "a latex catsuit":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`patent leather flats.`);
						} else {
							r.push(`一只漆皮鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`系带过膝长靴。`);
						} else {
							r.push(`一只系带过膝长靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`patent leather heels.`);
						} else {
							r.push(`一只漆皮高跟鞋。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`patent leather pumps.`);
						} else {
							r.push(`一只漆皮高跟鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`带有蕾丝的芭蕾舞鞋，限制 ${him} 只能迈出小巧、优雅的步子。`);
						} else {
							r.push(`一双带有系带的芭蕾舞靴，让${him}无法站立。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`patent platform shoes.`);
						} else {
							r.push(`一只漆皮防水台鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`patent platform heels.`);
						} else {
							r.push(`一只漆皮防水台高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`漆皮超高防水台高跟鞋，使${him}只能谨慎小步地行走。`);
						} else {
							r.push(`一双漆皮厚底高跟，让${him}即使有人搀扶也无法站立。`);
						}
						break;
					default:
						r.push(`此刻什么也没有，让${him}得以自由展示${his}光滑的`);
						if (bothFeet) {
							r.push(`双腿。`);
						} else {
							r.push(`leg.`);
						}
				}
				break;
			case "attractive lingerie":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双可爱的平底鞋。`);
						} else {
							r.push(`a cute flat shoe.`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双可爱的小短靴。`);
						} else {
							r.push(`一只可爱的小短靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双性感高跟鞋`);
						} else {
							r.push(`a sexy heel`);
						}
						r.push(`in the same color.`);
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双性感浅口鞋`);
						} else {
							r.push(`a sexy heel`);
						}
						r.push(`in the same color.`);
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双高跟脱衣舞鞋`);
						} else {
							r.push(`一只高跟艳舞鞋`);
						}
						r.push(`in the same color.`);
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双可爱的厚底鞋`);
						} else {
							r.push(`可爱的厚底鞋`);
						}
						r.push(`in the same color.`);
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双性感的厚底高跟鞋`);
						} else {
							r.push(`一只性感的厚底高跟鞋`);
						}
						r.push(`in the same color.`);
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双超高脱衣舞娘厚底高跟鞋`);
						} else {
							r.push(`一只脱衣舞娘穿的厚底高跟鞋`);
						}
						r.push(`同一种颜色，如此高大`);
						if (canStand(slave)) {
							r.push(`以至于${he}必须把${his}的屁股和胸挺出去才能站住。`);
						} else {
							r.push(`${he}即使有人搀扶也无法站立。`);
						}
						break;
					default:
						r.push(`${his}裸露的${feet}上什么也没有。`);
				}
				break;
			case "kitty lingerie":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双可爱的平底鞋。`);
						} else {
							r.push(`a cute flat shoe.`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双可爱的小短靴。`);
						} else {
							r.push(`一只可爱的小短靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双性感高跟鞋。`);
						} else {
							r.push(`a sexy heel.`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双性感浅口鞋。`);
						} else {
							r.push(`a sexy heel.`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双高跟脱衣舞鞋。`);
						} else {
							r.push(`一只高跟艳舞鞋。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双可爱的心形防水台鞋。`);
						} else {
							r.push(`一只可爱的心形厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双性感心形高跟鞋。`);
						} else {
							r.push(`一只性感的心形鞋跟。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双超高脱衣舞娘厚底高跟鞋`);
						} else {
							r.push(`一只脱衣舞娘穿的厚底高跟鞋`);
						}
						r.push(`so tall`);
						if (canStand(slave)) {
							r.push(`以至于${he}必须把${his}的屁股和胸挺出去才能站住。`);
						} else {
							r.push(`${he}即使有人搀扶也无法站立。`);
						}
						break;
					default:
						r.push(`${his}裸露的${feet}上什么也没有。`);
				}
				break;
			case "attractive lingerie for a pregnant woman":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双可爱的拖鞋。`);
						} else {
							r.push(`a cute slipper.`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双可爱的小短靴。`);
						} else {
							r.push(`一只可爱的小短靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双性感高跟鞋`);
						} else {
							r.push(`a sexy heel`);
						}
						r.push(`in the same color.`);
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双性感浅口鞋`);
						} else {
							r.push(`a sexy heel`);
						}
						r.push(`in the same color.`);
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双高跟脱衣舞鞋`);
						} else {
							r.push(`一只高跟艳舞鞋`);
						}
						r.push(`in the same color.`);
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双可爱但坚固的防水台鞋。`);
						} else {
							r.push(`一只可爱但结实的厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双性感却结实的厚底高跟鞋`);
						} else {
							r.push(`一只性感却坚固的厚底高跟鞋`);
						}
						r.push(`in the same color.`);
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双超高脱衣舞娘厚底高跟鞋`);
						} else {
							r.push(`一只脱衣舞娘穿的厚底高跟鞋`);
						}
						r.push(`so tall`);
						if (canStand(slave)) {
							r.push(`以至于${he}必须把${his}的屁股和胸挺出去才能站住。`);
							if (slave.belly >= 10000) {
								r.push(`这产生了美妙的效果，迫使${him}跨坐在${his}的肚子上。`);
							}
						} else {
							r.push(`${he}即使有人搀扶也无法站立。`);
						}
						break;
					default:
						r.push(`${his}裸露的${feet}上什么也没有。`);
				}
				break;
			case "a maternity dress":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双舒适的凉鞋。`);
						} else {
							r.push(`a comfortable sandal.`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双优质皮靴。`);
						} else {
							r.push(`一只不错的皮靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双舒适的高跟鞋。`);
						} else {
							r.push(`a comfortable heel.`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双舒适的浅口鞋。`);
						} else {
							r.push(`a comfortable heel.`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双高得惊人的高跟鞋。`);
						} else {
							r.push(`大胆的超高跟鞋。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双舒适的厚底鞋。`);
						} else {
							r.push(`舒适的厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双舒适坚固的防水台高跟鞋。`);
						} else {
							r.push(`一只舒适结实的厚底高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双大胆的超高防水台高跟鞋`);
							if (slave.belly >= 10000) {
								r.push(`给 ${his} 孕期的摇摆步态增添了性感的摇曳。`);
							} else {
								r.push(`那迫使 ${him} 像怀孕晚期的 ${woman} 一样小心翼翼地行动。`);
							}
						} else {
							r.push(`一只高得惊人的厚底鞋跟，高到即使有人搀扶${he}也站不起来。`);
						}
						break;
					default:
						r.push(`${his}裸露的${feet}上什么也没有。`);
				}
				break;
			case "stretch pants and a crop-top":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双舒适的凉鞋。`);
						} else {
							r.push(`a comfortable sandal.`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双舒适的套穿靴。`);
						} else {
							r.push(`一只舒适的套穿靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双舒适的高跟鞋。`);
						} else {
							r.push(`a comfortable heel`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双舒适的浅口鞋。`);
						} else {
							r.push(`a comfortable heel`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双高得惊人的高跟鞋。`);
						} else {
							r.push(`大胆的超高跟鞋。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双舒适的厚底鞋。`);
						} else {
							r.push(`舒适的厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双舒适的厚底高跟鞋。`);
						} else {
							r.push(`舒适的厚底高跟`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双大胆的超高防水台高跟鞋`);
						} else {
							r.push(`大胆的超高跟鞋`);
						}
						r.push(`so tall`);
						if (canStand(slave)) {
							r.push(`以至于 ${he} 必须把 ${his} 的屁股撅出来才能站直。`);
							if (slave.weight > 95) {
								r.push(`这产生了美妙的效果，让 ${his} 的肚腩沉甸甸地垂在 ${his} 的身体上。`);
							}
						} else {
							r.push(`${he}即使有人搀扶也无法站立。`);
						}
						break;
					default:
						r.push(`${his}裸露的${feet}上什么也没有。`);
				}
				break;
			case "a succubus outfit":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`Grecian sandals.`);
						} else {
							r.push(`a Grecian sandal`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`彩色皮靴，几乎延伸到${his}大腿根部。`);
						} else {
							r.push(`一只彩色皮靴，几乎延伸到${his}大腿。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`colored stiletto heels.`);
						} else {
							r.push(`一只彩色细高跟鞋。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`colored stiletto pumps.`);
						} else {
							r.push(`一只彩色细高跟鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`高筒靴让${his}的脚看起来像蹄子。`);
						} else {
							r.push(`一只高筒靴，让${his}的脚看起来像蹄子。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`带有蹄形底台的鞋子。`);
						} else {
							r.push(`一只带蹄状厚底的鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`彩色的厚底细高跟鞋。`);
						} else {
							r.push(`一只彩色细高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`高得惊人的厚底高跟鞋，让${his}的脚看起来像蹄子。`);
						} else {
							r.push(`一只高耸的细高跟鞋，让${his}的脚看起来像蹄子。`);
						}
						break;
					default:
						r.push(`${his}裸露的${feet}上什么也没有。`);
				}
				break;
			case "a chattel habit":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双金色凉鞋，细带沿着${his}的小腿向上延伸。`);
						} else {
							r.push(`一双金色凉鞋，细带沿着${his}的小腿向上延伸。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`白色皮靴，靴筒一直延伸到${his}大腿的大部分位置。`);
						} else {
							r.push(`一只白色皮靴，靴筒几乎延伸到${his}的大腿。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双金色高跟鞋，由沿着${his}小腿向上延伸的细带固定。`);
						} else {
							r.push(`一只金色高跟鞋，细带系起并沿着${his}小腿向上延伸。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双金色浅口高跟鞋，由沿着${his}小腿向上延伸的细带固定。`);
						} else {
							r.push(`一只金色高跟鞋，细带系起并沿着${his}小腿向上延伸。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双白色皮革脱衣舞高跟鞋，由细金带固定，金带沿着${his}的小腿向上延伸。`);
						} else {
							r.push(`一双白色皮革脱衣舞高跟鞋，由细金带固定，金带沿${his}的小腿向上缠绕。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双金色厚底凉鞋，细带沿着${his}小腿向上延伸。`);
						} else {
							r.push(`一只金色厚底凉鞋，细带沿着${his}小腿向上延伸。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双金色厚底高跟鞋，由细带固定，细带沿${his}的小腿向上延伸。`);
						} else {
							r.push(`一只金色厚底高跟鞋，由细带固定并沿${his}小腿向上延伸。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双白色皮革厚底脱衣舞高跟鞋，由细金带固定，带子沿着${his}小腿向上延伸。`);
						} else {
							r.push(`一只白色皮革厚底脱衣舞高跟鞋，由细金带固定，金带沿着 ${his} 的小腿向上延伸。`);
						}
						break;
					default:
						r.push(`${his} ${feet} 什么也没有。`);
				}
				break;
			case "a penitent nuns habit":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双扎脚的绳编凉鞋。`);
						} else {
							r.push(`一只粗糙刺痒的绳编凉鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双不合脚的旧靴子。`);
						} else {
							r.push(`an ill-fitted boot.`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双实用高跟。`);
						} else {
							r.push(`a utilitarian heel.`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双实用浅口鞋。`);
						} else {
							r.push(`a utilitarian heel.`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双设计`);
						} else {
							r.push(`a heel`);
						}
						r.push(`as religious torment.`);
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双加重的厚底鞋。`);
						} else {
							r.push(`一只加重的厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双实用的厚底高跟鞋`);
						} else {
							r.push(`一只实用型厚底高跟鞋`);
						}
						r.push(`内置配重。`);
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双高得折磨人的厚底高跟鞋`);
						} else {
							r.push(`高得虐人的厚底高跟鞋`);
						}
						r.push(`还带有内置配重。`);
						break;
					default:
						if (bothFeet) {
							r.push(`双脚赤裸着踩在冰冷的地面上。`);
						} else {
							r.push(`${his}的一只脚赤裸着放在冰冷的地面上。`);
						}
				}
				break;
			case "a string bikini":
			case "a nipple bikini":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双夹趾凉鞋。`);
						} else {
							r.push(`a thong sandal.`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双翻口的脱衣舞靴。`);
						} else {
							r.push(`一只顶部翻折的脱衣舞靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双廉价的脱衣舞娘高跟鞋。`);
						} else {
							r.push(`一只廉价的脱衣舞娘高跟鞋。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双钢管舞高跟鞋。`);
						} else {
							r.push(`a pole dancing heel`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双高得离谱的脱衣舞高跟鞋，${he} 走路时不得不撅着 ${his} 的屁股。`);
						} else {
							r.push(`脱衣舞娘高跟鞋高得 ${he} 甚至无法站立。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双钢管舞厚底鞋。`);
						} else {
							r.push(`一只钢管舞厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双廉价的脱衣舞娘防水台高跟鞋。`);
						} else {
							r.push(`一只廉价的脱衣舞娘厚底高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双厚底高跟鞋高得${he}走路时不得不挺出${his}屁股和胸部。`);
						} else {
							r.push(`一只厚底高跟鞋高得${he}即使有人搀扶也站不起来。`);
						}
						break;
					default:
						r.push(`${his}裸露的${feet}上什么也没有。`);
				}
				break;
			case "a scalemail bikini":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双皮革凉鞋。`);
						} else {
							r.push(`a leather sandal.`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双钢板皮革靴。`);
						} else {
							r.push(`一只钢制装甲靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双钢板皮革高跟鞋。`);
						} else {
							r.push(`钢片加固的皮革高跟靴。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双钢板皮革浅口高跟鞋。`);
						} else {
							r.push(`钢片加固的皮革高跟靴。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双高得离谱的皮高跟鞋，${he} 走路时不得不撅着 ${his} 的屁股。`);
						} else {
							r.push(`一只高得让${he}甚至无法站立的皮革高跟鞋。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双钢板厚底靴。`);
						} else {
							r.push(`钢片加固的厚底靴。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双钢板加固的皮革厚底高跟鞋。`);
						} else {
							r.push(`一只钢板加固的皮革厚底高跟鞋`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双厚底高跟鞋高得${he}走路时不得不挺出${his}屁股和胸部。`);
						} else {
							r.push(`一只厚底高跟鞋高得${he}即使有人搀扶也站不起来。`);
						}
						break;
					default:
						r.push(`${his}裸露的${feet}上什么也没有。`);
				}
				break;
			case "striped panties":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双平底训练鞋。`);
						} else {
							r.push(`a flat trainer.`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双高帮运动鞋。`);
						} else {
							r.push(`a high-top trainer.`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双高跟训练鞋。`);
						} else {
							r.push(`a heeled trainer.`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双浅口运动鞋。`);
						} else {
							r.push(`a pump trainer.`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双跟高得离谱的高跟运动鞋，${he}走起路来不得不一蹦一蹦的。`);
						} else {
							r.push(`一双高跟训练鞋高得${he}甚至站不稳，使其成为非常糟糕的运动鞋。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双厚底运动鞋。`);
						} else {
							r.push(`a platform trainer`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双厚底高跟运动鞋。`);
						} else {
							r.push(`一只带跟厚底运动鞋`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双高得离谱的高跟厚底训练鞋，${he}走起路来只能一蹦一蹦的`);
						} else {
							r.push(`一只带跟厚底运动鞋高得让${he}连站都站不稳，堪称非常糟糕的运动鞋。`);
						}
						break;
					default:
						r.push(`${his}裸露的${feet}上什么也没有。`);
				}
				break;
			case "a cheerleader outfit":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双平底训练鞋。`);
						} else {
							r.push(`a flat trainer.`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双高帮运动鞋。`);
						} else {
							r.push(`a high-top trainer.`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双高跟训练鞋。`);
						} else {
							r.push(`a heeled trainer.`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双浅口运动鞋。`);
						} else {
							r.push(`a pump trainer.`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双跟高得离谱的高跟运动鞋，${he}走起路来不得不一蹦一蹦的。`);
						} else {
							r.push(`一双高跟训练鞋高得${he}甚至站不稳，使其成为非常糟糕的运动鞋。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双厚底运动鞋。`);
						} else {
							r.push(`a platform trainer`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双厚底高跟运动鞋。`);
						} else {
							r.push(`一只带跟厚底运动鞋`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双高得离谱的厚底高跟运动鞋，${he}为了保持平衡不得不让所有人都能看进${his}裙子底下。`);
						} else {
							r.push(`一只高得离谱的厚底带跟运动鞋，${him} 即使有人搀扶也站不起来。`);
						}
						break;
					default:
						r.push(`${his}裸露的${feet}上什么也没有。`);
				}
				break;
			case "clubslut netting":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双出奇结实的平底鞋`);
						} else {
							r.push(`出人意料结实的平底鞋`);
						}
						r.push(`因在人群中跳舞。`);
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双高筒舒适的皮靴`);
						} else {
							r.push(`高筒舒适的皮靴`);
						}
						r.push(`to dance in.`);
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双舒适的高跟鞋`);
						} else {
							r.push(`a comfortable heel`);
						}
						r.push(`to dance in.`);
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双舒适的浅口鞋`);
						} else {
							r.push(`a comfortable heel`);
						}
						r.push(`to dance in.`);
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双高得离谱的脱衣舞高跟鞋，${he}走起路来不得不一蹦一蹦的。`);
						} else {
							r.push(`一双高得离谱的脱衣舞高跟鞋，${he}跳舞时只能扶着别人。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双结实的厚底鞋`);
						} else {
							r.push(`一只结实的厚底鞋`);
						}
						r.push(`适合舞池的。`);
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双结实得出奇的厚底高跟鞋`);
						} else {
							r.push(`出人意料结实的厚底高跟鞋`);
						}
						r.push(`以主宰迪斯科舞池。`);
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双大胆得惊人的迪斯科高跟，使`);
						} else {
							r.push(`一只高得惊人的迪斯科高跟鞋，能让人`);
						}
						r.push(`${him} 在舞池中十分显眼。`);
						break;
					default:
						r.push(`${his}裸露的${feet}上什么也没有。`);
				}
				break;
			case "cutoffs and a t-shirt":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`girly sneakers.`);
						} else {
							r.push(`a girly sneaker.`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`girly tasseled boots.`);
						} else {
							r.push(`一只少女风格的流苏靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`high heeled sneakers.`);
						} else {
							r.push(`一只高跟运动鞋。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`girly pump sneakers.`);
						} else {
							r.push(`一双少女风格的厚底运动鞋`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`高跟鞋运动鞋高得让${his}的屁眼正好处在完美的阴茎高度。`);
						} else {
							r.push(`一只高跟运动鞋，高得${he}连站都站不稳。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`girly platform shoes.`);
						} else {
							r.push(`一只少女风格的厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`girly platform heels.`);
						} else {
							r.push(`少女风的厚底高跟。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`超高厚底高跟鞋，高得让 ${his} 的肛门正好处于完美的阴茎高度。`);
						} else {
							r.push(`一只高得离谱的高跟厚底鞋，高到即使有人搀扶${he}也站不起来。`);
						}
						break;
					default:
						r.push(`${his}裸露的${feet}上什么也没有。`);
				}
				break;
			case "spats and a tank top":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双平底运动鞋。`);
						} else {
							r.push(`a flat sneaker.`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双高帮运动鞋。`);
						} else {
							r.push(`a high-top trainer.`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双高跟训练鞋。`);
						} else {
							r.push(`a heeled trainer.`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双运动风浅口训练鞋。`);
						} else {
							r.push(`一只运动风浅口训练鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双高得离谱的高跟训练鞋，${he}跑起来非常吃力。`);
						} else {
							r.push(`一双带跟运动鞋高得让${he}连站都站不稳，成了很糟糕的运动鞋。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双配有结实厚底的训练鞋，适合慢跑。`);
						} else {
							r.push(`一台带坚固平台的训练器，适合慢跑。如果扶着栏杆蹦跳也算的话。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双带跟的厚底运动鞋，它们`);
						} else {
							r.push(`一双带跟的厚底运动鞋，其`);
						}
						r.push(`肯定会让锻炼变得麻烦。`);
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双高得离谱的厚底带跟运动鞋，${he} 光是走路就相当于锻炼。`);
						} else {
							r.push(`一只高得离谱的高跟厚底训练鞋，${he}光是试着站立就累得够呛。`);
						}
						break;
					default:
						r.push(`${his}裸露的${feet}上什么也没有。`);
				}
				break;
			case "slutty business attire":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双小跟平底鞋。`);
						} else {
							r.push(`一只猫跟平底鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双闪亮皮革高跟靴。`);
						} else {
							r.push(`一只闪亮的皮革高跟靴`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双纤细的fuck-me高跟鞋。`);
						} else {
							r.push(`一双纤细的 fuck-me 高跟鞋。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双 fuck-me 高跟鞋。`);
						} else {
							r.push(`a fuck-me heel.`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双极端的高跟后空绊带鞋，${he}必须极其小心地行走。`);
						} else {
							r.push(`一双后空细高跟尖头鞋，鞋跟高得离谱，${he}无论${he}要去哪儿都得爬着去。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双闪亮皮革厚底鞋。`);
						} else {
							r.push(`一只闪亮的皮革厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双纤细的 fuck-me 高跟鞋。`);
						} else {
							r.push(`一双 slim fuck-me 平台高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双极端厚底高跟鞋，${he}走路时不得不在${his}步伐中夸张地摇摆。`);
						} else {
							r.push(`一双厚底高跟鞋高得离谱，${he} 无论 ${he} 要去哪儿都得爬着走。`);
						}
						break;
					default:
						if (!bothFeet) {
							r.push("a");
						}
						r.push(`comically bare ${feet}.`);
				}
				break;
			case "nice business attire":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双小跟平底鞋。`);
						} else {
							r.push(`一只猫跟平底鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双高跟靴，`);
						} else {
							r.push(`a heeled boot,`);
						}
						r.push(`打磨得如镜面般光亮。`);
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双尖头商务高跟鞋。`);
						} else {
							r.push(`一只尖细跟的职场高跟鞋`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双尖头商务浅口鞋。`);
						} else {
							r.push(`一只尖细跟的职场高跟鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双极端的尖跟会议室高跟鞋，${he}光是站着就得集中精神。`);
						} else {
							r.push(`一只鞋跟高得离谱的细高跟商务鞋，${he}甚至站都站不稳。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双抛光皮革厚底鞋。`);
						} else {
							r.push(`一只抛光的皮革厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双抛光皮革厚底高跟鞋。`);
						} else {
							r.push(`一只抛光的皮革厚底高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双极端高耸的抛光皮革厚底高跟鞋，${he} 光是站着就得集中注意力。`);
						} else {
							r.push(`一只抛光皮革厚底高跟鞋，极端到${he}甚至站都站不住。`);
						}
						break;
					default:
						if (!bothFeet) {
							r.push("a");
						}
						r.push(`荒唐地只穿着丝袜的${feet}。`);
				}
				break;
			case "a ball gown":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双精致的舞鞋。`);
						} else {
							r.push(`精致的舞鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双精致的高跟短靴。`);
						} else {
							r.push(`精致的高跟靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双华丽的细高跟鞋。`);
						} else {
							r.push(`一只华丽的细高跟鞋。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双华丽的高跟浅口鞋。`);
						} else {
							r.push(`一只华丽的细高跟鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双华丽的细高跟鞋，高得离谱，${he}光是站着都得集中注意力。`);
						} else {
							r.push(`一只装饰华丽、高得离谱的细高跟鞋，${he} 甚至站都站不稳。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双精致的厚底鞋。`);
						} else {
							r.push(`精致的厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双华丽的厚底高跟鞋。`);
						} else {
							r.push(`一只华丽的防水台高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双华丽的厚底高跟鞋，高得离谱，${he}光是站着都得集中注意力。`);
						} else {
							r.push(`一只装饰华丽、高得离谱的厚底高跟鞋，${he} 甚至站都站不稳。`);
						}
						break;
					default:
						if (!bothFeet) {
							r.push("a");
						}
						r.push(`荒唐地只穿着丝袜的${feet}。`);
				}
				break;
			case "a halter top dress":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双带装饰蝴蝶结的平底鞋。`);
						} else {
							r.push(`一只带装饰蝴蝶结的平底鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`紧身裤和一双惹眼的晚宴靴。`);
						} else {
							r.push(`紧身裤和一只闪亮的晚装靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双优雅的细高跟鞋。`);
						} else {
							r.push(`一只优雅的细高跟鞋。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双优雅的细跟浅口鞋。`);
						} else {
							r.push(`一只优雅的细高跟鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`紧身裤和一双高得离谱的细高跟鞋，${he}光是站稳都得集中精神。`);
						} else {
							r.push(`紧身裤和极端的高跟鞋，${he}甚至都站不住。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双带装饰蝴蝶结的厚底鞋。`);
						} else {
							r.push(`一只带有装饰蝴蝶结的厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双优雅的厚底高跟鞋`);
						} else {
							r.push(`一只优雅的防水台高跟鞋`);
						}
						r.push(`complete with stiletto.`);
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双极端的窄跟厚底高跟鞋，${he}光是站着就得集中精神。`);
						} else {
							r.push(`一只窄小的厚底高跟鞋，高得离谱，${he}连站都站不稳。`);
						}
						break;
					default:
						r.push(`穿着紧身裤，${his} 那荒唐地裸露的 ${feet}。`);
				}
				break;
			case "an evening dress":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双简单却优雅的刺绣平底鞋。`);
						} else {
							r.push(`一只平底鞋，带有简约而优雅的刺绣图案。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双时尚的压褶天鹅绒过膝长靴。`);
						} else {
							r.push(`一只时尚的皱褶天鹅绒过膝长靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双风情万种的细带高跟鞋。`);
						} else {
							r.push(`挑逗的绑带高跟鞋。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双优雅的细跟浅口鞋。`);
						} else {
							r.push(`一只优雅的细高跟浅口鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`紧身裤和一双高得离谱的细高跟鞋，${he}光是站稳都得集中精神。`);
						} else {
							r.push(`紧身裤和极端的高跟鞋，${he}甚至都站不住。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双带装饰蝴蝶结的厚底鞋。`);
						} else {
							r.push(`一只带有装饰蝴蝶结的厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双优雅的厚底高跟鞋`);
						} else {
							r.push(`一只优雅的防水台高跟鞋`);
						}
						r.push(`complete with stiletto.`);
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双极端的窄跟厚底高跟鞋，${he}光是站着就得集中精神。`);
						} else {
							r.push(`一只窄小的厚底高跟鞋，高得离谱，${he}连站都站不稳。`);
						}
						break;
					default:
						r.push(`${his} 荒唐地赤裸的 ${feet}。`);
				}
				break;
			case "a mini dress":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`suede flats.`);
						} else {
							r.push(`a suede flat shoe.`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`绒面过膝长靴。`);
						} else {
							r.push(`绒面革过膝长靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`绒面踝带高跟鞋。`);
						} else {
							r.push(`绒面革踝带高跟鞋。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`绒面踝带浅口高跟鞋。`);
						} else {
							r.push(`绒面革踝带高跟鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`绒面踝带高跟鞋太高了，${he}只好翘着${his}的屁股走路。`);
						} else {
							r.push(`一双麂皮踝带高跟鞋，${he} 甚至无法站立。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`suede platform shoes.`);
						} else {
							r.push(`一只麂皮厚底高跟鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`麂皮脚踝绑带厚底高跟鞋。`);
						} else {
							r.push(`一只麂皮踝带厚底高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`绒面脚踝绑带厚底高跟鞋太高了，${he}走起路来不得不把${his}屁股撅起来。`);
						} else {
							r.push(`一只绒面脚踝系带厚底高跟鞋，高得${he}连站都站不起来。`);
						}
						break;
					default:
						if (bothFeet) {
							r.push(`bare feet.`);
						} else {
							r.push(`a bare foot.`);
						}
				}
				break;
			case "a comfortable bodysuit":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双舒适的鞋子。`);
						} else {
							r.push(`a comfortable shoe.`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双高跟靴。`);
						} else {
							r.push(`a heeled boot.`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`a pair of heels.`);
						} else {
							r.push(`a high heel.`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`a pair of pumps.`);
						} else {
							r.push(`a heel shoe.`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双鞋跟高得离谱的高跟鞋，${he}几乎是在踮脚走路。`);
						} else {
							r.push(`一只高得离谱的高跟鞋，${he}甚至无法站立。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双厚底鞋。`);
						} else {
							r.push(`a platform shoe.`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双厚底高跟鞋。`);
						} else {
							r.push(`a platform heel.`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双厚底高跟鞋，高得离谱，${he}几乎踮着脚。`);
						} else {
							r.push(`厚底高跟鞋高得离谱，${he} 甚至站都站不稳。`);
						}
						break;
					default:
						r.push(`在${his}${feet}上什么也没穿，每一个脚趾都被紧身衣完美包裹着。`);
				}
				break;
			case "a tube top and thong":
			case "a bra":
			case "a thong":
			case "a tube top":
			case "a striped bra":
			case "striped underwear":
			case "boyshorts":
			case "cutoffs":
			case "panties":
			case "panties and pasties":
			case "pasties":
			case "jeans":
			case "a button-up shirt and panties":
			case "a button-up shirt":
			case "a t-shirt and jeans":
			case "an oversized t-shirt and boyshorts":
			case "an oversized t-shirt":
			case "a t-shirt and panties":
			case "a t-shirt":
			case "a sweater and cutoffs":
			case "a sweater":
			case "a tank-top":
			case "a sweater and panties":
			case "a tank-top and panties":
			case "a t-shirt and thong":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双舒适的鞋子。`);
						} else {
							r.push(`a comfortable shoe.`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双高跟靴。`);
						} else {
							r.push(`a heeled boot.`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`a pair of heels.`);
						} else {
							r.push(`a high heel.`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`a pair of pumps.`);
						} else {
							r.push(`a heel shoe.`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双鞋跟高得离谱的高跟鞋，${he}几乎是在踮脚走路。`);
						} else {
							r.push(`一只高得离谱的高跟鞋，${he}甚至无法站立。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双厚底鞋。`);
						} else {
							r.push(`a platform shoe.`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双厚底高跟鞋。`);
						} else {
							r.push(`a platform heel`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双厚底高跟鞋，高得离谱，${he}几乎踮着脚。`);
						} else {
							r.push(`厚底高跟鞋高得离谱，${he} 甚至站都站不稳。`);
						}
						break;
					default:
						r.push(`${his} ${feet} 上什么也没有。`);
				}
				break;
			case "a sports bra":
			case "sport shorts and a t-shirt":
			case "sport shorts":
			case "sport shorts and a sports bra":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双运动鞋。`);
						} else {
							r.push(`an athletic shoe.`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双运动风高跟靴。`);
						} else {
							r.push(`一只运动风高跟靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双运动风高跟鞋。`);
						} else {
							r.push(`an athletic heel.`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双运动风浅口鞋。`);
						} else {
							r.push(`an athletic heel.`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双运动风高跟鞋，鞋跟极端到${he}几乎踮着脚。`);
						} else {
							r.push(`运动型高跟鞋的鞋跟高得离谱，${he}甚至无法站立。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双运动风厚底鞋。`);
						} else {
							r.push(`一只运动风厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双支撑脚踝的防水台高跟鞋`);
						} else {
							r.push(`一只由脚踝支撑的厚底高跟鞋`);
						}
						r.push(`保护 ${him} 免受扭伤。`);
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双极高但能支撑脚踝的厚底高跟鞋`);
						} else {
							r.push(`一只超高但能支撑脚踝的厚底高跟鞋`);
						}
						r.push(`保护 ${him} 免受扭伤。`);
						break;
					default:
						r.push(`${his} ${feet} 上什么也没有。`);
				}
				break;
			case "a nice pony outfit":
			case "a slutty pony outfit":
			case "leather pants and pasties":
			case "leather pants":
			case "leather pants and a tube top":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双 slutty 鞋子。`);
						} else {
							r.push(`a slutty shoe.`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双 slutty 带跟的靴子。`);
						} else {
							r.push(`一个 slutty 的高跟靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双 slutty 高跟鞋。`);
						} else {
							r.push(`a slutty heel.`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双 slutty 马蹄铁鞋。`);
						} else {
							r.push(`a slutty heel.`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双极端淫荡的高跟鞋，让 ${he}几乎踮起脚尖。`);
						} else {
							r.push(`一个极端的 slutty 高跟鞋，${he} 甚至无法站立。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双 slutty 平台鞋。`);
						} else {
							r.push(`一个 slutty 的厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双 slutty 平台高跟鞋。`);
						} else {
							r.push(`一个 slutty 的厚底高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双极端的 slutty 高跟鞋，以至于 ${he} 几乎要踮起脚尖。`);
						} else {
							r.push(`一双极端的 slutty 高跟鞋，以至于 ${he} 即使有帮助也无法站立。`);
						}
						break;
					default:
						r.push(`${his} ${feet} 上什么也没有。`);
				}
				break;
			case "a leotard":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双运动鞋。`);
						} else {
							r.push(`an athletic shoe.`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双高帮运动靴。`);
						} else {
							r.push(`一只高帮运动靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双高跟运动鞋。`);
						} else {
							r.push(`一只高跟运动鞋。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双运动风浅口鞋。`);
						} else {
							r.push(`一双运动风浅口高跟鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`为迫使 ${him} 用脚尖行走而制作的芭蕾舞鞋。`);
						} else {
							r.push(`一双芭蕾舞鞋做得如此高 ${he} 以至于 ${he} 走到哪里都得爬行。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双运动风厚底鞋。`);
						} else {
							r.push(`一只运动风厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双厚底高跟鞋，让${him}看上去像是${he}在用足尖行走。`);
						} else {
							r.push(`一种厚底高跟鞋，迫使${him}无论${he}去哪都只能爬行。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双厚底高跟鞋笨拙不堪，每走一步都必须带着舞者般的优雅。`);
						} else {
							r.push(`一双笨重至极的厚底鞋，连爬行都需要时刻小心以免摔倒。`);
						}
						break;
					default:
						if (bothFeet) {
							r.push(`${his} 的脚上什么也没穿，被紧身衣覆盖着。`);
						} else {
							r.push(`${his} 的脚上什么也没穿，被紧身衣覆盖着。`);
						}
				}
				break;
			case "a burkini":
			case "a one-piece swimsuit":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双露趾凉鞋。`);
						} else {
							r.push(`一只露趾凉鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双色彩缤纷的橡胶靴。`);
						} else {
							r.push(`一只色彩鲜艳的橡胶靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双防水高跟。`);
						} else {
							r.push(`a waterproof heel.`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双色彩缤纷的橡胶浅口鞋。`);
						} else {
							r.push(`一只色彩鲜艳的橡胶高跟鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双极致高挑却适合游泳的高跟鞋。`);
						} else {
							r.push(`一只极致却适合游泳的高跟鞋。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双厚底凉鞋。`);
						} else {
							r.push(`a platform sandal.`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双防水的厚底高跟鞋。`);
						} else {
							r.push(`一只防水厚底高跟鞋`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双夸张却又适合游泳的厚底高跟。`);
						} else {
							r.push(`一只极端但适合游泳的厚底高跟鞋。`);
						}
						break;
					default:
						r.push(`让${his}的${feet}裸露出来。`);
				}
				break;
			case "a monokini":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双露趾凉鞋。`);
						} else {
							r.push(`一只露趾凉鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双中筒靴。`);
						} else {
							r.push(`a go-go boot.`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双适合沙滩的高跟鞋。`);
						} else {
							r.push(`a sand-ready heel.`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双色彩鲜艳的浅口鞋。`);
						} else {
							r.push(`a colorful heel`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双高得危险、但仍足够稳当、能穿着走过沙地的高跟鞋。`);
						} else {
							r.push(`一只高得危险的鞋跟，在有人搀扶的情况下仍足够稳当，能走过沙地。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双厚底凉鞋。`);
						} else {
							r.push(`a platform sandal.`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双厚底高跟鞋。`);
						} else {
							r.push(`a platform heel.`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双高得危险的防水台高跟鞋。`);
						} else {
							r.push(`一只高得危险的厚底高跟鞋。`);
						}
						break;
					default:
						r.push(`让${his}的${feet}裸露出来。`);
				}
				break;
			case "an apron":
				switch (slave.shoes) {
					case "flats":
						r.push(`aside from a`);
						if (bothFeet) {
							r.push(`一双麂皮平底鞋。`);
						} else {
							r.push(`suede flat shoe.`);
						}
						break;
					case "boots":
						r.push(`aside from a`);
						if (bothFeet) {
							r.push(`一双绒面革过膝长靴。`);
						} else {
							r.push(`绒面过膝长靴。`);
						}
						break;
					case "heels":
						r.push(`aside from a`);
						if (bothFeet) {
							r.push(`一双绒面革踝带高跟鞋。`);
						} else {
							r.push(`绒面踝带高跟鞋。`);
						}
						break;
					case "pumps":
						r.push(`aside from a`);
						if (bothFeet) {
							r.push(`一双绒面革踝带浅口鞋。`);
						} else {
							r.push(`绒面踝带高跟鞋。`);
						}
						break;
					case "extreme heels":
						r.push(`aside from a`);
						if (bothFeet) {
							r.push(`一双绒面踝带高跟鞋高得离谱，${he} 走路时不得不让 ${his} 的屁股撅出来。`);
						} else {
							r.push(`绒面革踝带高跟鞋太高了，${he} 甚至站都站不稳。`);
						}
						break;
					case "platform shoes":
						r.push(`aside from a`);
						if (bothFeet) {
							r.push(`一双麂皮厚底鞋。`);
						} else {
							r.push(`suede platform shoe.`);
						}
						break;
					case "platform heels":
						r.push(`aside from a`);
						if (bothFeet) {
							r.push(`一双麂皮踝带厚底高跟鞋。`);
						} else {
							r.push(`麂皮脚踝绑带厚底高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						r.push(`aside from a`);
						if (bothFeet) {
							r.push(`一双麂皮踝带厚底高跟鞋高得夸张，${he}不得不撅着${his}屁股、挺着${his}胸脯走路。`);
						} else {
							r.push(`绒面踝带厚底高跟鞋高得离谱，${he}即使有人搀扶也站不稳。`);
						}
						break;
					default:
						r.push(`一直向下直到${his}的脚。`);
				}
				break;
			case "a Santa dress":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双黑色拖鞋。`);
						} else {
							r.push(`a black slipper.`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双黑色长靴。`);
						} else {
							r.push(`a long black boot.`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双黑色高跟鞋。`);
						} else {
							r.push(`一只黑色过膝高跟靴。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双黑色浅口鞋。`);
						} else {
							r.push(`a black heel.`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双高得危险的黑色高跟鞋。`);
						} else {
							r.push(`一只危险高度的黑色高跟鞋`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双黑色厚底鞋`);
						} else {
							r.push(`一只黑色厚底鞋`);
						}
						r.push(`带有内置的铃铛。`);
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双黑色厚底高跟鞋`);
						} else {
							r.push(`一只黑色厚底高跟鞋`);
						}
						r.push(`带有内置的铃铛。`);
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双高得危险的黑色厚底高跟鞋`);
						} else {
							r.push(`一只危险高度的黑色厚底高跟鞋`);
						}
						r.push(`带有内置的铃铛。`);
						break;
					default:
						r.push(`${his} ${feet} 上什么也没有。`);
				}
				break;
			case "a cybersuit":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双短款胶面作战靴。`);
						} else {
							r.push(`一只短款橡胶战斗靴。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双橡胶作战靴。`);
						} else {
							r.push(`一只橡胶化作战靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双橡胶高跟，`);
						} else {
							r.push(`a rubberized heel,`);
						}
						r.push(`accentuating ${his} 臀部。`);
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双橡胶浅口鞋，`);
						} else {
							r.push(`a rubberized heel,`);
						}
						r.push(`accentuating ${his} 臀部。`);
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双高得危险的橡胶高跟鞋。`);
						} else {
							r.push(`一只高得危险的橡胶高跟鞋。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双橡胶厚底靴。`);
						} else {
							r.push(`一只橡胶化厚底靴。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双橡胶厚底高跟鞋，`);
						} else {
							r.push(`一只橡胶化厚底高跟鞋，`);
						}
						r.push(`accentuating ${his} 臀部。`);
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双高得危险的橡胶高跟鞋，迫使${him}把${his}的屁股撅出来。`);
						} else {
							r.push(`一只高得危险的橡胶鞋跟，迫使${him}爬到${he}需要去的地方。`);
						}
						break;
					default:
						r.push(`让${his}的${feet}裸露出来。`);
				}
				break;
			case "a tight Imperial bodysuit":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双短款胶面作战靴。`);
						} else {
							r.push(`一只短款橡胶战斗靴。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双橡胶作战靴。`);
						} else {
							r.push(`一只橡胶化作战靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双橡胶高跟，`);
						} else {
							r.push(`a rubberized heel,`);
						}
						r.push(`凸显${his}紧身衣包裹的臀部。`);
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双橡胶浅口鞋，`);
						} else {
							r.push(`a rubberized heel,`);
						}
						r.push(`凸显${his}紧身衣包裹的臀部。`);
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双高得危险的橡胶高跟鞋。`);
						} else {
							r.push(`一只高得危险的橡胶高跟鞋。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双橡胶厚底靴。`);
						} else {
							r.push(`一只橡胶化厚底靴。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双橡胶厚底高跟鞋，`);
						} else {
							r.push(`一只橡胶化厚底高跟鞋，`);
						}
						r.push(`凸显${his}紧身衣包裹的臀部。`);
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双高得危险的橡胶鞋跟，迫使${him}撅出${his}穿着紧身衣的屁股。`);
						} else {
							r.push(`一只高得危险的橡胶鞋跟，迫使${him}爬到${he}需要去的任何地方。`);
						}
						break;
					default:
						r.push(`让${his}的${feet}裸露出来。`);
				}
				break;
			case "a bunny outfit":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`小猫跟系带凉鞋。`);
						} else {
							r.push(`一只猫跟系带凉鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`与${his}的泰迪装相配的高跟靴。`);
						} else {
							r.push(`一只与${his}泰迪熊相配的高跟靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`与${his}的泰迪熊睡衣相配的高跟鞋。`);
						} else {
							r.push(`一只与${his}泰迪熊相配的高跟鞋。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`与${his}的泰迪熊睡衣相配的高跟浅口鞋。`);
						} else {
							r.push(`一只与${his}泰迪熊相配的高跟鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`与${his}的连体内衣相配的痛苦高跟鞋。`);
						} else {
							r.push(`一只高得令人痛苦的高跟鞋，与${his}泰迪熊相配。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`与${his}泰迪熊相配的厚底鞋。`);
						} else {
							r.push(`一只与${his}泰迪熊睡衣相配的厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`与${his}泰迪熊相配的厚底高跟鞋。`);
						} else {
							r.push(`一只与${his}泰迪熊睡衣相配的厚底高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`高得令人痛苦、与${his}的泰迪熊装相配的厚底高跟鞋。`);
						} else {
							r.push(`一只高得痛苦的厚底高跟，与${his}泰迪熊相配。`);
						}
						break;
					default:
						r.push(`${his} bare ${feet}.`);
				}
				break;
			case "a slutty maid outfit":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`little black shoes.`);
						} else {
							r.push(`一只黑色小鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`rubber work boots`);
						} else {
							r.push(`a rubber work boot`);
						}
						r.push(`用于拖地。`);
						break;
					case "heels":
						if (bothFeet) {
							r.push(`little sleek heels.`);
						} else {
							r.push(`一只小巧时髦的高跟鞋。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`little sleek pumps.`);
						} else {
							r.push(`一只小巧时髦的高跟鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`黑色浅口高跟鞋，抬高`);
						} else {
							r.push(`一只提升身高的黑色浅口高跟鞋`);
						}
						r.push(`${his} 几乎光裸的臀部直抵阴茎高度。`);
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`橡胶厚底鞋让${his}双脚保持`);
						} else {
							r.push(`一只用来保持 ${his} 脚部的橡胶厚底鞋`);
						}
						r.push(`off the floors.`);
						if (!canStand(slave)) {
							r.push(`然而，鉴于 ${his} 无法站立，其他一切确实都触到了地面。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`sleek platform heels.`);
						} else {
							r.push(`一只时髦的厚底高跟鞋`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`黑色厚底高跟鞋把${his}几乎光裸的臀部抬到肉棒的高度。`);
						} else {
							r.push(`一只高得让${him}无法站立的黑色厚底高跟鞋。`);
						}
						break;
					default:
						r.push(`${his}裸露的${feet}上什么也没有。`);
				}
				break;
			case "a nice maid outfit":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`little black shoes.`);
						} else {
							r.push(`一只黑色小鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`rubber work boots`);
						} else {
							r.push(`a rubber work boot`);
						}
						r.push(`用于拖地。`);
						break;
					case "heels":
						if (bothFeet) {
							r.push(`little sleek heels.`);
						} else {
							r.push(`a little sleek heel`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`little sleek pumps.`);
						} else {
							r.push(`一只小巧时髦的高跟鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`高得碍事的黑色浅口高跟鞋。`);
						} else {
							r.push(`一只高度不便的黑色浅口高跟鞋。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`穿着橡胶厚底鞋，让${his}双脚离开地面。`);
						} else {
							r.push(`一只橡胶厚底鞋，让${his}的脚不接触地面。`);
						}
						if (!canStand(slave)) {
							r.push(`然而，鉴于 ${his} 无法站立，其他一切确实都触到了地面。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`sleek platform heels.`);
						} else {
							r.push(`一只时髦的厚底高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`黑色厚底高跟鞋，使`);
						} else {
							r.push(`一只黑色厚底高跟鞋，会令`);
						}
						r.push(`就连最高的架子也相当容易积灰。`);
						if (!bothFeet) {
							r.push(`前提是 ${he} 能站得起来。`);
						}
						break;
					default:
						r.push(`${his}裸露的${feet}上什么也没有。`);
				}
				break;
			case "a slutty nurse outfit":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`white flat shoes.`);
						} else {
							r.push(`a white flat shoe.`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`白色皮靴一直延伸到${his}的大腿`);
						} else {
							r.push(`一只白色皮靴，靴筒高及 ${his} 的大腿，直至`);
						}
						if (V.showInches === 2) {
							r.push(`an inch`);
						} else {
							r.push(`three centimeters`);
						}
						r.push(`在${his}裙摆下方。`);
						break;
					case "heels":
						if (bothFeet) {
							r.push(`白色 fuck-me 高跟鞋。`);
						} else {
							r.push(`一双白色的 fuck-me 高跟鞋。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`白色低跟鞋。`);
						} else {
							r.push(`一只白色低跟鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`白色浅口高跟鞋高得${he}几乎只能踉跄行走。`);
						} else {
							r.push(`一只白色高跟鞋，${he}甚至连站都站不稳。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`white platform shoes`);
						} else {
							r.push(`一只白色厚底鞋`);
						}
						r.push(`emblazoned with crosses.`);
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`white platform heels`);
						} else {
							r.push(`一只白色厚底高跟鞋`);
						}
						r.push(`emblazoned with crosses.`);
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`白色厚底高跟鞋高得${he}几乎只能踉跄行走。`);
						} else {
							r.push(`一只高得离谱的白色厚底高跟鞋，${he}甚至站都站不稳`);
						}
						break;
					default:
						r.push(`bare ${feet}.`);
				}
				break;
			case "a nice nurse outfit":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`实用的白色护士鞋。`);
						} else {
							r.push(`一只实用的白色护士鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`${his} 裤腿下穿着白色皮靴。`);
						} else {
							r.push(`${his} 裤腿下的一只白色皮靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`modest white heels.`);
						} else {
							r.push(`一只端庄的白色高跟鞋。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`modest white pumps.`);
						} else {
							r.push(`一只端庄的白色高跟鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`高得不实用的白色高跟鞋。`);
						} else {
							r.push(`一只高得不切实际的白色高跟鞋。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`朴素的白色厚底鞋。`);
						} else {
							r.push(`一只朴素的白色厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`朴素的白色厚底高跟鞋。`);
						} else {
							r.push(`一只朴素的白色厚底高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`高得不实用的白色厚底高跟鞋。`);
						} else {
							r.push(`一只高得不切实际的白色厚底高跟鞋。`);
						}
						break;
					default:
						if (bothFeet) {
							r.push(`套在袜子外的一次性脚套。`);
						} else {
							r.push(`套在袜子外的一次性脚套。`);
						}
				}
				break;
			case "a schoolgirl outfit":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`girly tennis shoes`);
						} else {
							r.push(`a girly tennis shoe`);
						}
						r.push(`配有亮白色系带。`);
						break;
					case "boots":
						if (bothFeet) {
							r.push(`顶部带扣的棕色皮马靴。`);
						} else {
							r.push(`一只顶部带扣的棕色皮革马靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`黑色高跟鞋，配有小格子蝴蝶结。`);
						} else {
							r.push(`一只带小格子蝴蝶结的黑色高跟鞋。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`带有小格子蝴蝶结的黑色浅口鞋。`);
						} else {
							r.push(`一只带小格子蝴蝶结的黑色高跟鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`带有小格子蝴蝶结的黑色高跟浅口鞋。`);
						} else {
							r.push(`一只高跟浅口鞋，上面有个小小的格子蝴蝶结。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`带有亮白色鞋带的少女风坡跟鞋。`);
						} else {
							r.push(`一只少女风的厚底鞋，配有亮白色鞋带。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`带小格纹蝴蝶结的黑色厚底高跟鞋。`);
						} else {
							r.push(`一只带小格纹蝴蝶结的黑色厚底鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`高高的黑色厚底高跟鞋迫使${him}走路时把${his}的屁股撅出来。`);
						} else {
							r.push(`一只黑色超高厚底高跟鞋，迫使${him}无论${he}要去哪里都只能爬行。`);
						}
						break;
					default:
						r.push(`bare ${feet}.`);
				}
				break;
			case "a kimono":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`把 getae 套在分趾袜外。`);
						} else {
							r.push(`一只套在分趾袜上的木屐。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`黑色地下足袋靴。`);
						} else {
							r.push(`一只黑色分趾靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`高个getae穿着足袋袜。`);
						} else {
							r.push(`一只高齿木屐套在分趾袜上。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`高个getae穿着足袋袜。`);
						} else {
							r.push(`一只高齿木屐套在分趾袜上。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`高耸的木屐套在分趾袜上。`);
						} else {
							r.push(`一双高齿木屐踩在分趾袜上。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`分趾袜上套着硬木厚底鞋。`);
						} else {
							r.push(`一只套在分趾袜外的硬木厚底鞋`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`用硬木雕成的厚底高跟鞋。`);
						} else {
							r.push(`一只由硬木雕刻而成的厚底高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`用硬木雕成的极高防水台高跟鞋。`);
						} else {
							r.push(`一只由硬木雕成的超高厚底高跟鞋。`);
						}
						break;
					default:
						r.push(`bare ${feet}.`);
				}
				break;
			case "a burqa":
			case "a hijab and abaya":
			case "a niqab and abaya":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`穿着一双简单的黑色拖鞋。`);
						} else {
							r.push(`配有一只简单的黑色拖鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`穿着一双黑色皮靴。`);
						} else {
							r.push(`穿着一只黑色皮靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`穿着一双朴素的黑色高跟鞋。`);
						} else {
							r.push(`穿着一双朴素的黑色高跟鞋。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`穿着一双朴素的黑色浅口鞋。`);
						} else {
							r.push(`穿着一双朴素的黑色高跟鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`穿着一双高得不成体统的黑色高跟鞋。`);
						} else {
							r.push(`穿着一只高得大胆的黑色高跟鞋。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`穿着一双朴素的黑色厚底鞋。`);
						} else {
							r.push(`穿着一只简单的黑色厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`穿着一双得体的黑色厚底高跟鞋。`);
						} else {
							r.push(`穿着一只朴素的黑色厚底高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`穿着一双高得毫不端庄的黑色厚底高跟鞋。`);
						} else {
							r.push(`穿着一双高得夸张的黑色厚底高跟鞋。`);
						}
						break;
					default:
						if (bothFeet) {
							r.push(`are totally bare.`);
						} else {
							r.push(`is totally bare.`);
						}
				}
				break;
			case "a klan robe":
			case "a slutty klan robe":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`穿着一双简单的拖鞋。`);
						} else {
							r.push(`穿着一只简单的拖鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`穿着一双皮靴。`);
						} else {
							r.push(`穿着一只皮靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`穿着一双朴素的高跟鞋。`);
						} else {
							r.push(`穿着不高不低的鞋跟。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`穿着一双朴素的浅口鞋。`);
						} else {
							r.push(`穿着不高不低的鞋跟。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`穿着一双高得不成体统的高跟鞋。`);
						} else {
							r.push(`穿着一双高得不成体统的高跟鞋。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`穿着一双简单的厚底鞋。`);
						} else {
							r.push(`穿着一双简单的厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`穿着一双朴素的厚底高跟鞋。`);
						} else {
							r.push(`穿着一双朴素的厚底高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`穿着一双高得不成体统的厚底高跟鞋。`);
						} else {
							r.push(`穿着一只高得大胆的厚底高跟鞋。`);
						}
						break;
					default:
						if (bothFeet) {
							r.push(`are totally bare.`);
						} else {
							r.push(`is totally bare.`);
						}
				}
				break;
			case "a military uniform":
			case "a police uniform":
			case "a schutzstaffel uniform":
			case "a slutty schutzstaffel uniform":
			case "a red army uniform":
			case "a mounty outfit":
			case "a confederate army uniform":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`polished Oxford shoes.`);
						} else {
							r.push(`一只擦亮的牛津鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`黑色高筒皮靴。`);
						} else {
							r.push(`一只高筒皮靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`朴素的黑色服务生高跟鞋。`);
						} else {
							r.push(`一只朴素的黑色工作高跟鞋。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`朴素的黑色服务生浅口鞋。`);
						} else {
							r.push(`一只朴素的黑色工作高跟鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`极高的仪式礼服高跟靴，迫使 ${him} 时刻保持立正姿势。`);
						} else {
							r.push(`一只超高跟的仪式礼服靴，让${him}根本无法站立。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`leather service boots`);
						} else {
							r.push(`一只皮革公务靴`);
						}
						r.push(`带有内置平台。`);
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`端庄的黑色服务厚底高跟鞋。`);
						} else {
							r.push(`一只朴素的黑色厚底工作高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`极高的高跟仪式性厚底正装靴，迫使${him}时刻保持立正姿势。`);
						} else {
							r.push(`一只鞋跟极高的礼仪厚底正装靴，让${him}无法站立。`);
						}
						break;
					default:
						r.push(`完全没有符合规定的鞋类。`);
				}
				break;
			case "battlearmor":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`polished service shoes.`);
						} else {
							r.push(`一只擦得锃亮的制服鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`tall combat boots.`);
						} else {
							r.push(`a tall combat boot.`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`modest service heels.`);
						} else {
							r.push(`一只端庄的公务高跟鞋。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`modest service pumps.`);
						} else {
							r.push(`一只端庄的公务高跟鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`极高的仪式礼服高跟靴，迫使 ${him} 时刻保持立正姿势。`);
						} else {
							r.push(`一只超高跟的仪式礼服靴，让${him}根本无法站立。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`leather combat boots`);
						} else {
							r.push(`一只皮革战斗靴`);
						}
						r.push(`带有内置平台。`);
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`朴素的服务生厚底高跟鞋。`);
						} else {
							r.push(`一只朴素的工作厚底高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`极高的高跟仪式性厚底正装靴，迫使${him}时刻保持立正姿势。`);
						} else {
							r.push(`一只鞋跟极高的礼仪厚底正装靴，让${him}无法站立。`);
						}
						break;
					default:
						r.push(`完全没有符合规定的鞋类。`);
				}
				break;
			case "Imperial Plate":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`flatly armored shoes.`);
						} else {
							r.push(`平底装甲鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`intimidatingly plated boots.`);
						} else {
							r.push(`一只令人望而生畏的装甲靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`plate-armor heels.`);
						} else {
							r.push(`a plate-armor heel.`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`plate-armor pumps.`);
						} else {
							r.push(`a plate-armor heel.`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`高得滑稽的板甲高跟鞋，不知怎么竟使`);
						} else {
							r.push(`一只高得滑稽的板甲鞋跟，不知怎地呈现出`);
						}
						r.push(`${his} 整套超重型装甲远没有那么吓人。`);
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`厚底、板甲靴。`);
						} else {
							r.push(`一只厚底板甲靴。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`厚底、板甲高跟鞋。`);
						} else {
							r.push(`一只厚底板甲高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`荒唐地高耸、闪着光的防水台高跟鞋`);
						} else {
							r.push(`一只高得离谱且会闪光的厚底高跟鞋`);
						}
						r.push(`with integrated cybernetics.`);
						break;
					default:
						if (bothFeet) {
							r.push(`光着脚，笨拙地站着`);
						} else {
							r.push(`有一只赤脚笨拙地立着`);
						}
						r.push(`作为${his}全身重甲上唯一裸露的皮肉。`);
				}
				break;
			case "a long qipao":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`polished oriental flats.`);
						} else {
							r.push(`一只抛光的东方平底鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`tall oriental boots.`);
						} else {
							r.push(`一只东方风格高筒靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`modest oriental heels.`);
						} else {
							r.push(`一只端庄的东方高跟鞋。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`modest oriental pumps.`);
						} else {
							r.push(`一只端庄的东方高跟鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`极高的东方高跟靴。`);
						} else {
							r.push(`一只鞋跟极高的东方风格靴子。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`polished platform shoes`);
						} else {
							r.push(`一只擦亮的防水台鞋`);
						}
						r.push(`带有东方风格的设计。`);
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`朴素的东方风格厚底高跟鞋。`);
						} else {
							r.push(`一只朴素的东方厚底高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`extreme platform heels`);
						} else {
							r.push(`一只超厚防水台高跟鞋`);
						}
						r.push(`带有精致的东方图案。`);
						break;
					default:
						r.push(`${his}裸露的${feet}上什么也没有。`);
				}
				break;
			case "a gothic lolita dress":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`polished Victorian flats.`);
						} else {
							r.push(`一只抛光的维多利亚式鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`tall Victorian boots.`);
						} else {
							r.push(`一只维多利亚式高筒靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`modest Victorian heels.`);
						} else {
							r.push(`一只端庄的维多利亚式高跟鞋。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`modest Victorian pumps.`);
						} else {
							r.push(`一只端庄的维多利亚式高跟鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`极高的维多利亚式高跟靴。`);
						} else {
							r.push(`一只鞋跟极高的维多利亚式靴子。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`platform shoes`);
						} else {
							r.push(`a platform shoe`);
						}
						r.push(`带有维多利亚风格。`);
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`platform heels`);
						} else {
							r.push(`a platform heel`);
						}
						r.push(`带有维多利亚风格。`);
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`tall platform heels`);
						} else {
							r.push(`一只高筒厚底高跟鞋`);
						}
						r.push(`带有维多利亚风格。`);
						break;
					default:
						r.push(`${his}裸露的${feet}上什么也没有。`);
				}
				break;
			case "a dirndl":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`擦得锃亮的传统系带鞋。`);
						} else {
							r.push(`一只擦亮的系带鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`传统高筒系带靴。`);
						} else {
							r.push(`高筒传统系带鞋。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`朴素的传统系带高跟鞋。`);
						} else {
							r.push(`一只朴素的传统系带高跟鞋。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`朴素的传统系带浅口鞋。`);
						} else {
							r.push(`一只朴素的传统系带高跟鞋。`);
						}

						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双大胆高挑的传统系带高跟鞋。`);
						} else {
							r.push(`一只大胆高度的传统系带高跟鞋。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`抛光的传统系带厚底鞋。`);
						} else {
							r.push(`一只打磨过的传统系带厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`端庄的传统系带厚底高跟鞋。`);
						} else {
							r.push(`一只朴素的传统系带厚底高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双大胆的高跟传统系带厚底鞋。`);
						} else {
							r.push(`一只高得大胆的传统系带厚底高跟鞋。`);
						}
						break;
					default:
						r.push(`${his}裸露的${feet}上什么也没有。`);
				}
				break;
			case "lederhosen":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`polished traditional shoes.`);
						} else {
							r.push(`一只擦得锃亮的传统鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`tall traditional boots.`);
						} else {
							r.push(`a traditional boot.`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`modest traditional heels.`);
						} else {
							r.push(`一只端庄的传统高跟鞋。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`modest traditional pumps.`);
						} else {
							r.push(`一只端庄的传统高跟鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双大胆超高的传统高跟鞋。`);
						} else {
							r.push(`一只高得惊人的传统高跟鞋。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`抛光的传统系带厚底鞋。`);
						} else {
							r.push(`一只打磨过的传统系带厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`朴素的传统厚底高跟鞋。`);
						} else {
							r.push(`一只朴素的传统厚底高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双大胆高挑的传统厚底高跟鞋。`);
						} else {
							r.push(`一只大胆高度的传统厚底高跟鞋。`);
						}
						break;
					default:
						r.push(`${his}裸露的${feet}上什么也没有。`);
				}
				break;
			case "a biyelgee costume":
			case "a hanbok":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`ornamental dancing shoes.`);
						} else {
							r.push(`一只装饰性的舞鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`bright sturdy boots.`);
						} else {
							r.push(`一只亮丽的结实靴子。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`bright ornamental heels.`);
						} else {
							r.push(`一只亮丽的装饰性高跟鞋。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`bright ornamental pumps.`);
						} else {
							r.push(`一只亮丽的装饰性高跟鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`极高的装饰性高跟礼服靴，迫使${him}不断摆动${his}臀部来转移${his}重心。`);
						} else {
							r.push(`一只超高跟的装饰礼服靴，让${him}根本无法站立。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`亮色装饰性厚底鞋。`);
						} else {
							r.push(`一只亮丽的装饰性厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`亮色装饰性厚底高跟鞋。`);
						} else {
							r.push(`一只亮丽的装饰性厚底高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`高得离谱的装饰性厚底高跟鞋，迫使${him}不停摇摆${his}的臀部来转移${his}的重心。`);
						} else {
							r.push(`一只极高且装饰华丽的高台鞋，使 ${him} 根本无法站立。`);
						}
						break;
					default:
						r.push(`${his}裸露的${feet}上什么也没有。`);
				}
				break;
			case "battledress":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`低帮巡逻鞋。`);
						} else {
							r.push(`一只低帮巡逻鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`practical combat boots.`);
						} else {
							r.push(`一只实用的作战靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`高跟战斗靴。`);
						} else {
							r.push(`一只高跟战斗靴。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`泵状战靴。`);
						} else {
							r.push(`一只类似浅口鞋的作战靴。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`带跟的战斗靴`);
						} else {
							r.push(`一只带跟的军靴`);
						}
						r.push(`高得几乎让${him}动弹不得。`);
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`结实的厚底作战靴。`);
						} else {
							r.push(`结实的厚底军靴。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`不实用的厚底高跟战斗靴。`);
						} else {
							r.push(`一只不实用的厚底高跟战斗靴。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`combat boots`);
						} else {
							r.push(`a combat boot`);
						}
						r.push(`高跟厚底高得几乎让人无法行动。`);
						break;
					default:
						if (bothFeet) {
							r.push(`赤脚，VC风格。`);
						} else {
							r.push(`一只赤脚，VC风格。`);
						}
				}
				break;
			case "harem gauze":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`jeweled thong sandals.`);
						} else {
							r.push(`一只镶宝石的人字拖凉鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`long leather boots`);
						} else {
							r.push(`a long leather boot`);
						}
						r.push(`饰有精美的金色花丝。`);
						break;
					case "heels":
						if (bothFeet) {
							r.push(`high heels`);
						} else {
							r.push(`a high heel`);
						}
						r.push(`饰有金色花丝。`);
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`high pumps`);
						} else {
							r.push(`a high pump`);
						}
						r.push(`饰有金色花丝。`);
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`extremely high heels`);
						} else {
							r.push(`一只极高的高跟鞋`);
						}
						r.push(`饰有金色花丝。`);
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`platform shoes`);
						} else {
							r.push(`a platform shoe`);
						}
						r.push(`侧面以青金石嵌有美丽的东方纹样。`);
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`platform heels`);
						} else {
							r.push(`a platform heel`);
						}
						r.push(`侧面以青金石嵌有美丽的东方纹样。`);
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`tall platform heels`);
						} else {
							r.push(`一只高筒厚底高跟鞋`);
						}
						r.push(`侧面以青金石嵌有美丽的东方纹样。`);
						break;
					default:
						r.push(`${his} 诱人地赤裸的 ${feet}。`);
				}
				break;
			case "slutty jewelry":
				switch (slave.shoes) {
					case "flats":
						r.push(`系在一条细肩带上`);
						if (bothFeet) {
							r.push(`pair of sandals`);
						} else {
							r.push(`sandal`);
						}
						r.push(`同一条金链的`);
						break;
					case "boots":
						if (bothFeet) {
							r.push(`交叉缠绕${his}的大腿和小腿，一直延伸至鞋底，组成一双靴子`);
						} else {
							r.push(`交叉缠绕${his}的大腿和小腿，一直缠到脚底，形成一只靴子`);
						}
						r.push(`of golden chains.`);
						break;
					case "heels":
						if (bothFeet) {
							r.push(`交叉缠绕${his}的大腿和小腿，一直延伸到一双金色高跟鞋。`);
						} else {
							r.push(`交叉缠绕${his}的大腿和小腿，一直延伸到金色的脚跟。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`交叉缠绕${his}的大腿和小腿，一直延伸到一双金色浅口高跟鞋。`);
						} else {
							r.push(`交叉缠绕${his}的大腿和小腿，一直延伸到金色的脚跟。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`交叉缠绕${his}的大腿和小腿，一直延伸到一双高得令人痛苦的金色高跟鞋。`);
						} else {
							r.push(`交叉缠绕${his}的大腿和小腿，一直到一只高得令人难受的金色高跟鞋。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`交叉缠绕${his}的大腿和小腿，一直延伸到一双金色厚底鞋。`);
						} else {
							r.push(`用交叉绑带缠绕${his}的大腿和小腿，一直延伸到金色厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`交叠 ${his} 的大腿和小腿，一直延伸到一双金色厚底高跟鞋。`);
						} else {
							r.push(`用交叉绑带缠绕${his}的大腿和小腿，一直延伸到金色厚底高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`将 ${his} 的大腿和小腿交叉，脚踩一双高得令人痛苦的金色厚底高跟鞋。`);
						} else {
							r.push(`交叉缠绕${his}的大腿和小腿，一直缠到高得令人痛苦的金色厚底高跟鞋。`);
						}
						break;
					default:
						r.push(`长度到小腿中部，除了一组镶宝石的趾环外，${his} ${feet} 全都裸露在外。`);
				}
				break;
			case "a courtesan dress":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`穿着一双优雅的舞鞋。`);
						} else {
							r.push(`穿着优雅的舞鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`穿着一双优雅的带跟短靴。`);
						} else {
							r.push(`穿着优雅的高跟靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`穿着一双优雅的高跟鞋。`);
						} else {
							r.push(`穿着优雅的高跟鞋。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`穿着一双优雅的浅口高跟鞋。`);
						} else {
							r.push(`穿着优雅的高跟鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`穿着一双优雅却高得折磨人的高跟鞋，考验着${his}的优雅姿态。`);
						} else {
							r.push(`穿着优雅却高得令人痛苦的高跟鞋，使${him}根本无法站立。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`穿着一双纤巧的厚底鞋。`);
						} else {
							r.push(`穿着易碎的厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`穿着一双纤巧的厚底高跟鞋。`);
						} else {
							r.push(`穿着易碎的厚底高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`穿着一双脆弱不堪、高得令人痛苦的厚底高跟鞋，每走一步都在考验${his}的专注力。`);
						} else {
							r.push(`穿着脆弱且高得令人痛苦的高台鞋，使 ${him} 根本无法站立。`);
						}
						break;
					default:
						r.push(`elegantly bare footed.`);
				}
				break;
			case "a bimbo outfit":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`pink flat shoes.`);
						} else {
							r.push(`a pink flat shoe.`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`长及${his}膝盖的皮靴。`);
						} else {
							r.push(`一只及${his}膝盖的皮靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`pink fuck-me heels.`);
						} else {
							r.push(`一双粉红色的 fuck-me 高跟鞋。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`粉色低跟浅口鞋。`);
						} else {
							r.push(`一只粉色低跟高跟鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`粉色高跟鞋太高了，${he}不得不把${his}屁股往后撅、${his}胸部往前挺才能保持平衡。`);
						} else {
							r.push(`一只高得让${he}甚至无法站立的粉色高跟鞋。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`pink platform shoes.`);
						} else {
							r.push(`一只粉色防水台鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`pink platform heels.`);
						} else {
							r.push(`一只粉色防水台高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`粉色厚底高跟鞋太高了，${he} 不得不把 ${his} 的屁股向后撅、把 ${his} 的胸向前挺才能保持平衡。`);
						} else {
							r.push(`一只高得离谱的粉色厚底高跟鞋，即使有人搀扶，${he}也站不起来。`);
						}
						break;
					default:
						if (bothFeet) {
							r.push(`bare feet.`);
						} else {
							r.push(`a bare foot.`);
						}
				}
				break;
			case "slave rags":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双旧凉鞋。`);
						} else {
							r.push(`an old sandal.`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双磨损的皮靴。`);
						} else {
							r.push(`一只破旧的皮靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双破旧高跟。`);
						} else {
							r.push(`a worn heel.`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双破旧浅口鞋。`);
						} else {
							r.push(`a worn heel.`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双存疑的高跟鞋。`);
						} else {
							r.push(`一只可疑的高跟鞋。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双磨损的厚底鞋。`);
						} else {
							r.push(`一只破旧的厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双磨损的厚底高跟鞋。`);
						} else {
							r.push(`一只破旧的厚底高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双不太靠谱的超高厚底高跟鞋。`);
						} else {
							r.push(`一只粗制的高跟厚底鞋。`);
						}
						break;
					default:
						if (bothFeet) {
							r.push(`bare feet.`);
						} else {
							r.push(`a bare foot.`);
						}
				}
				break;
			case "a slutty magical girl costume":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双色彩缤纷的可爱平底鞋。`);
						} else {
							r.push(`一只可爱多彩的平底鞋。`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双色彩缤纷的可爱小短靴。`);
						} else {
							r.push(`一只色彩斑斓的可爱小短靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双色彩缤纷的性感高跟鞋。`);
						} else {
							r.push(`一只色彩鲜艳的性感高跟鞋。`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双色彩缤纷的性感浅口高跟鞋。`);
						} else {
							r.push(`一只色彩鲜艳的性感高跟鞋。`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双彩色高跟脱衣舞鞋。`);
						} else {
							r.push(`一只色彩缤纷的高跟脱衣舞鞋。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双彩色心形防水台鞋。`);
						} else {
							r.push(`一只色彩斑斓的心形厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双彩色心形高跟鞋。`);
						} else {
							r.push(`一只色彩缤纷的心形高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双色彩缤纷的脱衣舞娘高跟厚底鞋`);
						} else {
							r.push(`一只色彩斑斓的高跟脱衣舞厚底鞋`);
						}
						r.push(`so tall`);
						if (canStand(slave)) {
							r.push(`以至于${he}必须把${his}的屁股和胸挺出去才能站住。`);
						} else {
							r.push(`${he}即使有人搀扶也无法站立。`);
						}
						break;
					default:
						r.push(`${his}裸露的${feet}上什么也没有。`);
				}
				break;
			// WIP
			case "a superhero outfit":
			case "a streetwear outfit":
			case "a leather outfit":
			case "a tribal outfit":
			case "a tropical outfit":
			case "a valkyrie outfit":
			case "a coat and corset":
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
			case "a samba outfit":
			case "a cardigan":
			case "a turtleneck and miniskirt":
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双简约凉鞋。`);
						} else {
							r.push(`a simple sandal.`);
						}
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双性感皮靴。`);
						} else {
							r.push(`一只性感的皮靴。`);
						}
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双性感高跟鞋。`);
						} else {
							r.push(`a sexy heel.`);
						}
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双性感浅口鞋。`);
						} else {
							r.push(`a sexy heel.`);
						}
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双高得惊人的高跟鞋。`);
						} else {
							r.push(`大胆的超高跟鞋。`);
						}
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双简单的厚底鞋。`);
						} else {
							r.push(`一只简单的厚底鞋。`);
						}
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双性感的厚底高跟鞋。`);
						} else {
							r.push(`一只性感的厚底高跟鞋。`);
						}
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双大胆超高的厚底高跟鞋。`);
						} else {
							r.push(`一只高得惊人的厚底高跟鞋。`);
						}
						break;
					default:
						if (bothFeet) {
							r.push(`bare feet.`);
						} else {
							r.push(`a bare foot.`);
						}
				}
				break;
			// end WIP
			default:
				switch (slave.shoes) {
					case "flats":
						if (bothFeet) {
							r.push(`一双简单的凉鞋，它们简直在召唤`);
						} else {
							r.push(`一只简单的凉鞋，简直在呼唤`);
						}
						r.push(`对 ${his} 其他地方的裸露状态给予关注。`);
						break;
					case "boots":
						if (bothFeet) {
							r.push(`一双性感的皮靴，简直在呼唤`);
						} else {
							r.push(`一只性感皮靴，简直让人忍不住`);
						}
						r.push(`对 ${his} 其他地方的裸露状态给予关注。`);
						break;
					case "heels":
						if (bothFeet) {
							r.push(`一双性感的高跟鞋，它们简直在召唤`);
						} else {
							r.push(`一只性感的高跟鞋，简直在呼唤`);
						}
						r.push(`对 ${his} 其他地方的裸露状态给予关注。`);
						break;
					case "pumps":
						if (bothFeet) {
							r.push(`一双性感的浅口鞋，它们简直在召唤`);
						} else {
							r.push(`一只性感的高跟鞋，简直在呼唤`);
						}
						r.push(`对 ${his} 其他地方的裸露状态给予关注。`);
						break;
					case "extreme heels":
						if (bothFeet) {
							r.push(`一双大胆得惊人的高跟鞋，简直在呼唤`);
						} else {
							r.push(`一只高得大胆、简直在召唤的高跟鞋`);
						}
						r.push(`对 ${his} 其他地方的裸露状态给予关注。`);
						break;
					case "platform shoes":
						if (bothFeet) {
							r.push(`一双简单的厚底鞋，人们只称其为`);
						} else {
							r.push(`一只简单的厚底鞋，简直让人忍不住`);
						}
						r.push(`对 ${his} 其他地方的裸露状态给予关注。`);
						break;
					case "platform heels":
						if (bothFeet) {
							r.push(`一双性感的厚底高跟鞋，人们只称其为`);
						} else {
							r.push(`一只性感厚底高跟鞋，简直让人忍不住`);
						}
						r.push(`对 ${his} 其他地方的裸露状态给予关注。`);
						break;
					case "extreme platform heels":
						if (bothFeet) {
							r.push(`一双大胆的高厚底高跟鞋，简直是在召唤`);
						} else {
							r.push(`一只高得大胆的厚底高跟鞋，简直是在呼唤`);
						}
						r.push(`对 ${his} 其他地方的裸露状态给予关注。`);
						break;
					default:
						r.push(`当然，${his}裸露的${feet}上也没有任何东西。`);
				}
		}

		switch (slave.legAccessory) {
			// split stocking descriptions from above into here
			// I think these need to be integrated into the above switch statement and placed prior to the shoe descriptions
			case "short stockings":
				switch (slave.clothes) {
					case "no clothing":
					case "an apron":
					case "a thong":
					case "a skimpy loincloth":
					case "body oil":
					case "boyshorts":
					case "panties":
					case "panties and pasties":
						if (hasBothLegs(slave)) {
							r.push(`${He} 穿着一双短${slave.collar === "leather with cowbell" ? " cow print" : ""}袜，袜口刚好到 ${his} 膝盖下方。`);
						} else {
							r.push(`${He} 穿着一只短${slave.collar === "leather with cowbell" ? " cow print" : ""}袜，袜口刚好到 ${his} 膝盖下方。`);
						}
						break;
					case "slave rags":
						if (hasBothLegs(slave)) {
							r.push(`${He}穿着一双破旧的短袜。`);
						} else {
							r.push(`${He} 穿着一只破烂的短袜。`);
						}
						break;
					case "a slutty magical girl costume":
						if (hasBothLegs(slave)) {
							r.push(`${He}穿着一双同色的短袜，长度刚到${his}膝盖下方。`);
						} else {
							r.push(`${He}穿着一只颜色相配的短袜，末端刚好在${his}的膝盖下方。`);
						}
						break;
					default:
						if (hasBothLegs(slave)) {
							r.push(`${He}穿着一双短袜，末端刚好在${his}的膝盖下方。`);
						} else {
							r.push(`${He} 穿着一只短袜，袜口刚好到 ${his} 膝盖下方。`);
						}
				}
				break;
			case "long stockings":
			case "stirrup thighhighs":
			case "stirrup pantyhose":
				switch (slave.clothes) {
					case "no clothing":
					case "an apron":
					case "a thong":
					case "a skimpy loincloth":
					case "boyshorts":
					case "body oil":
					case "panties":
					case "panties and pasties":
						if (hasBothLegs(slave)) {
							r.push(`${He}穿着一双长${slave.collar === "leather with cowbell" ? " cow print" : ""}长袜，长及${his}大腿中部。`);
						} else {
							r.push(`${He} 穿着一只长款${slave.collar === "leather with cowbell" ? " cow print" : ""}长袜，一直延伸到 ${his} 大腿中部。`);
						}
						break;
					case "slave rags":
						if (hasBothLegs(slave)) {
							r.push(`${He}穿着一双长而破烂的袜子，一直延伸到${his}大腿中部。`);
						} else {
							r.push(`${He}穿着一只破旧的长筒袜，袜筒一直到${his}的大腿中部。`);
						}
						break;
					case "a slutty magical girl costume":
						if (hasBothLegs(slave)) {
							r.push(`${He} 穿着一双颜色相配的长袜，一直延伸到 ${his} 的大腿顶部。`);
						} else {
							r.push(`${He}穿着一条颜色相配的长筒袜，一直延伸到${his}大腿根部。`);
						}
						break;
					default:
						if (hasBothLegs(slave)) {
							r.push(`${He}穿着一双长筒袜，一直延伸到${his}大腿中部。`);
						} else {
							r.push(`${He}穿着一条长筒袜，袜口一直延伸到${his}大腿的中部。`);
						}
				}
				break;
			case "friendship anklets":
				if (hasAnyLegs(slave)) {

					const relationshipType = slave.relationship.isBetween(0, 3) ? "friend's" : "lover's";
					const friendOrLover = slave.relationship > 0 ? `${his} ${relationshipType} 的名字，${getSlave(slave.relationshipTarget).slaveName}，` : `“永远的朋友”这几个字`;
					r.push(`${His} 脚踝上饰有一条绣有彩色图案组合的脚链, ${friendOrLover} 醒目地缝在图案上。
						${slave.shoes==="boots" ?"但因为穿着靴子，所以看不见。":""}`);
				}
				break;
			case "beaded anklets":
				if (hasAnyLegs(slave)) {
					r.push(`${He} 戴着一条用彩色珠子制成的、造型奇特的脚链。
						${slave.shoes==="boots" ?"但因为穿着靴子，所以看不见。":""}`);
				}
				break;
			case "leather anklets":
				if (hasAnyLegs(slave)) {
					r.push(`${His} 脚踝上搭配着一条休闲风格的脚链，由拧在一起的皮绳制成。
						${slave.shoes==="boots" ?"但因为穿着靴子，所以看不见。":""}`);
				}
				break;
			case "cuff anklets":
				if (hasAnyLegs(slave)) {
					r.push(`一条宽大的金属脚镯，刻着淫秽的图案，装饰着 ${his} ankle.
						${slave.shoes==="boots" ?"但因为穿着靴子，所以看不见。":""}`);
				}
				break;
			case "gold anklets":
				if (hasAnyLegs(slave)) {
					r.push(`${His} 脚踝上佩戴着一条由黄金制成的双链脚链，显得格外华贵。
						 ${slave.shoes==="boots" ?"但因为穿着靴子，所以看不见。":""}`);
				}
				break;
			case "silver anklets":
				if (hasAnyLegs(slave)) {
					r.push(`The silvery looking string ${he} is wearing on ${his} 脚踝散发出奢华的气质。
						${slave.shoes==="boots" ?"但因为穿着靴子，所以看不见。":""}`);
				}
				break;
			case "wrap anklets":
				if (hasAnyLegs(slave)) {
					r.push(`交织的皮革细绳上镶嵌着串珠，构成了这款富有艺术气息的手工脚链 ${he} 正佩戴着它，散发出波西米亚风情。
						${slave.shoes==="boots" ?"但因为穿着靴子，所以看不见。":""}`);
				}
				break;
			case "sea shells anklets":
				if (hasAnyLegs(slave)) {
					r.push(`一串用细绳系起的小海贝缠绕在 ${his} 脚踝，唤起夏日与海滩的气息。
						 ${slave.shoes==="boots" ?"但因为穿着靴子，所以看不见。":""}`);
				}
				break;
			case "toe ring anklets":
				if (hasAnyLegs(slave)) {
					if (slave.shoes === "none") {
						r.push(`一个性感的脚趾环脚踝链，与${his}脚趾环相连，突显出${his}美丽的双脚。 `);
					} else {
						r.push(`一条淫荡的趾环脚链，配有一条链条连接着 ${his} index toe ring, accentuate ${his} beautiful feet,
							but is hide by ${his} footwear.`);
					}
				}
				break;
			case "beaded flower anklets":
				if (hasAnyLegs(slave)) {
					r.push(`A combination of flower shaped beads: sunflowers, red hibiscus and violets, embellish ${his} ankle,
						营造出繁花盛开的春日造型。 ${slave.shoes==="boots" ?"但因为穿着靴子，所以看不见。":""}`)
				}
				break;
			case "leather spiked anklets":
				if (hasAnyLegs(slave)) {
					r.push(`一条叛逆风格的黑色皮革带，饰有成排金属铆钉，衬托 ${his} ankle.
						${slave.shoes==="boots" ?"但因为穿着靴子，所以看不见。":""}`)
				}
				break;
		}
	}
	// end amp check

	return r.join(" ");
};
