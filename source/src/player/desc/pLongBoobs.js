App.Desc.Player.boobs = function(PC = V.PC) {
	const r = [];

	const implantRatio = PC.boobsImplant / PC.boobs;
	const nipColor = nippleColor(PC);
	const {girlP} = getPronouns(PC).appendSuffix("P");

	function boobShape() {
		const r = [];
		switch (PC.boobShape) {
			case "perky":
				if (PC.boobs >= 12000) {
					r.push(`这个尺寸下很难分辨，但从合适的角度看，你仍能从它们贴靠你的方式看出它们的挺拔。`);
				} else if (PC.boobs >= 5000) {
					r.push(`它们天生的挺拔帮助它们抵抗了巨大的尺寸。`);
				} else if (PC.boobs >= 2500) {
					r.push(`尽管体积可观，它们依然挺拔，沉重地靠在你的胸前和彼此身上，违抗着地心引力。`);
				} else if (PC.boobs >= 1000) {
					r.push(`它们挺拔，尽管体积较大，你的乳头略微向上指向。`);
				} else if (PC.boobs >= 500) {
					r.push(`它们饱满挺拔，你的乳头朝上指向。`);
				} else {
					r.push(`它们挺拔而饱满，你的乳头向上翘起`);
				}
				break;
			case "downward-facing":
				if (PC.boobs > 12000) {
					r.push(`自然地向下垂着，它们太大了，你的乳头总是直接朝下。它们变成了巨大的柔软肉垂，因为重力将它们的大部分质量拉到了你的胯部以下。`);
				} else if (PC.boobs > 5000) {
					r.push(`它们是巨大的柔软肉体枕头，被重力和它们在你腹部以及彼此之间接触的地方所扭曲。自然地朝下，它们如此巨大，以至于你的乳头直接向下指向。`);
				} else if (PC.boobs > 2500) {
					r.push(`它们是柔软的肉球，沉甸甸地压在你的腹部和彼此身上。由于它们天然朝下，大部分重量都垂在下方。`);
				} else if (PC.boobs > 1000) {
					r.push(`它们的形状并不吸引人，你的乳头向下指向的程度比应有的要强。`);
				} else if (PC.boobs > 500) {
					r.push(`它们形状并不吸引人，你的乳头朝下指向。`);
				} else {
					r.push(`它们的形状并不吸引人，尽管你的乳头因体型而向下指向。`);
				}
				break;
			case "torpedo-shaped":
				if (PC.boobs > 12000) {
					r.push(`它们天生呈鱼雷形，从它们比……更加凸出的样子就能看出这一点`);
					if (V.showInches === 2) {
						r.push(`yard`);
					} else {
						r.push(`meter`);
					}
					r.push(`in front of you.`);
				} else if (PC.boobs > 5000) {
					r.push(`它们是巨大的柔软肉突，天然的鱼雷形状在一定程度上仍然保留。你的乳房从胸部延伸出极长的距离，并随着你最轻微的动作摇曳着荡漾。`);
				} else if (PC.boobs > 2500) {
					r.push(`它们是柔软的肉球，沉甸甸地压在你的胸前，也彼此挤压着。天生的鱼雷形状因重量而变形，但仍在你的身前挺出相当一段距离。`);
				} else if (PC.boobs > 1000) {
					r.push(`它们尽管很大，却呈明显的鱼雷形，从你的胸前长长地凸出。它们随着你的动作淫荡地摇晃。`);
				} else if (PC.boobs > 500) {
					r.push(`它们呈明显的鱼雷形，从你的胸前向外突出很长，随着你的动作可爱地晃动。`);
				} else {
					r.push(`尽管尺寸不大，它们却呈明显的鱼雷形，从你胸前突出相当一段距离。`);
				}
				break;
			case "wide-set":
				if (PC.boobs > 12000) {
					r.push(`它们天生间距较宽，从它们比一般更向外突出的样子就能看出来。`);
					if (V.showInches === 2) {
						r.push(`yard`);
					} else {
						r.push(`meter`);
					}
					r.push(`在身体两侧。`);
					if (PC.belly >= 5000) {
						r.push(`你的肚子在它们之间淫荡地凸出。`);
					}
				} else if (PC.boobs > 5000) {
					r.push(`它们是柔软的肉体巨枕，其天生的宽间距形状`);
					if (PC.belly >= 5000) {
						r.push(`当被你的肚子分开时，迫使它们从你身体两侧大幅伸出。`);
					} else {
						r.push(`尽管它们体积庞大，却不知何故让它们无法相互触碰。`);
					}
				} else if (PC.boobs > 2500) {
					r.push(`它们是柔软的肉球，其天生间距宽大的形状`);
					if (PC.belly >= 5000) {
						r.push(`使它们分别落在你肚子的两侧。`);
					} else {
						r.push(`遮住了你的上臂${hasBothArms(PC) ? "s" : ""}。它们尽管很大，却没有自然的乳沟。`);
					}
				} else if (PC.boobs > 1000) {
					r.push(`它们分布较宽，重量使每个乳头都指向你的胸骨外侧。`);
				} else if (PC.boobs > 500) {
					r.push(`它们分布较宽，每个乳头都指向远离你的胸骨的方向。`);
				} else {
					r.push(`它们间距较宽，每个乳头都略微朝侧面指向。`);
				}
				break;
			case "saggy":
				if (PC.boobs > 12000) {
					r.push(`它们是巨大的柔软肉体，垂落到你的胯部下方。你的乳头位于它们的底部，被上方沉重的胸部肉体压得指向地面。`);
				} else if (PC.boobs > 5000) {
					r.push(`它们是巨大的柔软肉体枕头，垂落到你的肚脐下方。你的乳头位于它们的底部，被上方沉重的胸部肉体压得指向地面。`);
				} else if (PC.boobs > 2500) {
					r.push(`它们是柔软的肉球，几乎垂到你的肚脐。你的乳头位于它们的底部，被上方乳房的重量压向地面。`);
				} else if (PC.boobs > 1000) {
					r.push(`它们很重且下垂，将你的乳头指向地面。`);
				} else if (PC.boobs > 500) {
					r.push(`它们形状并不吸引人，你的乳头朝下指向。`);
				} else {
					r.push(`它们有些泄气，尽管你的体型，乳头却朝下指向。`);
				}
				break;
			default:
				if (PC.boobs > 12000) {
					r.push(`它们是抱都抱不过来的巨大柔软肉体，因重力而变形，乐于吞没任何挤压它们的东西。`);
				} else if (PC.boobs > 5000) {
					r.push(`它们是巨大的柔软肉枕，因重力以及抵在你腹部和彼此之间的挤压而变形。`);
				} else if (PC.boobs > 2500) {
					r.push(`它们是柔软的肉团，沉重地贴在您的胸口和彼此身上。`);
				} else if (PC.boobs > 1000) {
					r.push(`它们柔软而圆润，沉甸甸地贴在你的胸前，彼此相依。`);
				} else if (PC.boobs > 500) {
					r.push(`它们柔软舒适，自然地贴在你胸口。`);
				} else {
					r.push(`它们圆润好看，自然垂落。`);
				}
		}
		return r.join(" ");
	}

	function boobSpheres() {
		const r = [];
		if (PC.boobs >= 12000) {
			r.push(`它们是酸痛的肉球，被绷紧在荒谬的植入物上，沉重地压在所接触的一切之上。它们几乎不再像是你身体的一部分，而更像是无情地挂在你胸前的超大号配饰。`);
		} else if (PC.boobs >= 6000) {
			r.push(`它们是巨大的、被拉伸的肉体球体，沉重地压在你的腹部和彼此之间，而且是非常明显的植入物。由于你周围几乎没有真正的乳腺组织，看起来就像在你的胸部粘着两个沙滩球。`);
		} else if (PC.boobs >= 4000) {
			r.push(`它们是坚硬的、被拉伸的肉球，重重地压在你的胸部和彼此之间，而且是极其明显的植入物。由于你周围几乎没有真正的乳房组织，看起来就像两个过度充气的气球粘在你的胸部上。`);
		} else if (PC.boobs >= 2000) {
			r.push(`它们是不自然地圆润、触感坚硬且非常明显的人工植入物。由于你胸部周围几乎没有真正的乳腺组织，看起来就像两个气球粘在你的胸口上。`);
		} else if (PC.boobs >= 1000) {
			r.push(`它们异常圆润，沉重地垂挂在你的胸部，显然就是植入物。由于你周围几乎没有真正的乳腺组织，看起来就像两个真正的瓜被粘在你的胸部上。`);
		} else {
			r.push(`它们异常圆润，实际的乳房组织非常少，以至于看起来像是附着在你的胸部上，而不是你胸部的一部分。`);
		}
		return r.join(" ");
	}

	function boobVolume() {
		const r = [];
		if (PC.boobs >= 300) {
			r.push(`它们大约有 ${num(PC.boobs)} CC 每个`);
			if (PC.boobShape === "spherical") {
				r.push(`并且主要由你的 ${num(PC.boobsImplant)} CC ${PC.boobsImplantType === "normal" ? "乳房" : `${PC.boobsImplantType}`} 植入物。`);
			} else {
				if (PC.boobsImplant > 0) {
					r.push(r.pop() + `, including your ${num(PC.boobsImplant)} CC ${PC.boobsImplantType === "normal" ? "breast" : `${PC.boobsImplantType}`} implants`);
				}
				r.push(r.pop() + `.`);
			}
		}
		return r.join(" ");
	}

	function potentialBoobage() {
		const r = [];
		r.push(`他们很可能会得到`);
		if (V.showBoobCCs) {
			r.push(`更大，可能多达${PC.natural.boobs - PC.boobs}毫升。`);
		} else {
			r.push(`bigger.`);
			if (PC.natural.boobs >= PC.boobs + 1000) {
				r.push(`Much bigger.`);
			}
		}
		return r.join(" ");
	}

	function boobFreckles() {
		const r = [];
		if (PC.markings === "freckles") {
			if (PC.boobs >= 400) {
				r.push(`你的乳房顶部和乳沟处有轻微的雀斑。`);
			} else {
				r.push(`你的胸口覆着一层淡淡的雀斑。`);
			}
		} else if (PC.markings === "heavily freckled") {
			if (PC.boobs >= 2000) {
				r.push(`你的乳房布满了雀斑，但它们太大了，以至于每个乳房上的雀斑都分布得非常稀疏。`);
			} else if (PC.boobs >= 400) {
				r.push(`你的乳房布满了雀斑，尤其是在它们之间的缝隙处尤为密集。`);
			} else {
				r.push(`你的胸口布满密集的雀斑。`);
			}
		}
		return r.join(" ");
	}

	function nipples() {
		const r = [];

		if (isHorny(PC)) {
			switch (PC.nipples) {
				case "tiny":
					r.push(`你有坚硬的小突起 ${areolae()}。`);
					break;
				case "flat":
					r.push(`你有坚硬的小凸起 ${areolae()}`);
					break;
				case "puffy":
					r.push(`你有肿胀且坚挺的乳头，${areolae()}`);
					break;
				case "partially inverted":
				case "inverted":
					r.push(`你的乳头坚硬挺立，且${areolae()}如果现在你不那么兴奋的话，它们会是内翻的。`);
					break;
				case "huge":
					if (PC.boobs - PC.boobsImplant > 7500) {
						r.push(`你的乳头与你的乳房成比例：它们坚硬挺立，`);
						if (PC.height < 160 && hasAnyArms(PC)) {
							r.push(`几乎和你的拳头一样大${hasBothArms(PC) ? "s" : ""}。`);
						} else {
							r.push(`大到可以手淫。`);
						}
						r.push(`敏感的突起是`);
					} else {
						r.push(`你的乳头极度勃起且`);
					}
					r.push(areolae());
					break;
				case "fuckable":
					r.push(`你的乳头肿胀闭合且${areolae()}`);
					break;
				default:
					r.push(`你的乳头坚硬地勃起且${areolae()}`);
			}
		} else {
			switch (PC.nipples) {
				case "tiny":
					if (PC.title !== 1 || PC.boobs >= 300 || PC.areolae !== 0) { // Don't talk about male nipples.
						r.push(`You have tiny little nubs`);
						r.push(areolae());
					}
					break;
				case "flat":
					if (PC.piercing.nipple.weight !== 0) {
						r.push(`Your nipples have been pulled flat from the constant tug of your oversized implants. They are held back by piercings and`);
					} else {
						r.push(`Your nipples have been pulled flat from the constant tug of your oversized implants. What little is recognizable is`);
					}
					r.push(areolae());
					break;
				case "puffy":
					r.push(`你的乳头肿胀隆起，每个周围都有一圈柔软的赘肉,`);
					r.push(areolae());
					break;
				case "partially inverted":
					if (PC.piercing.nipple.weight !== 0) {
						r.push(`你的乳头部分内陷，目前被穿刺饰物撑出,`);
					} else {
						r.push(`Your nipples are partially inverted and blend in with the front of your breasts. What can be seen is`);
					}
					r.push(areolae());
					break;
				case "inverted":
					if (PC.piercing.nipple.weight !== 0) {
						r.push(`Your nipples are completely inverted, or would be if they weren't pierced. The extracted nubs are`);
					} else {
						r.push(`Your nipples are completely inverted: they have been swallowed up by the surrounding breastflesh. The area is`);
					}
					r.push(areolae());
					break;
				case "huge":
					if (PC.boobs - PC.boobsImplant > 7500) {
						r.push(`你的乳头与你的乳房比例协调: they've grown`);
						if (PC.height < 160 && hasAnyArms(PC)) {
							r.push(`almost as large as your fist${hasBothArms(PC) ? "s" : ""}.`);
						} else {
							r.push(`large enough to be jerked off.`);
						}
					} else if (hasAnyArms(PC)) {
						r.push(`你的乳头有拇指末节那么大${hasBothArms(PC) ? "s" : ""} when erect.`);
					} else {
						r.push(`你的乳头相当大。`);
					}
					r.push(`The jutting protrusions are`);
					r.push(areolae());
					break;
				case "fuckable":
					r.push(`You have a pair of deep holes where your nipples should be. What they are for is completely obvious. The penetrable slits are`);
					r.push(areolae());
					break;
				default:
					if (PC.title !== 1 || PC.boobs >= 300 || PC.areolae !== 0) {
						r.push(`You have normal nipples`);
						r.push(areolae());
					}
			}
		}
		return r.join(" ");
	}

	function areolae() {
		const r = [];
		switch (PC.areolae) {
			case 1:
				r.push(`surrounded by large, lovely circles of ${nipColor} 皮肤。`);
				break;
			case 2:
				r.push(`被异常宽大、引人注目的 ${nipColor} 皮肤。`);
				break;
			case 3:
				r.push(`surrounded by unnaturally broad ${nipColor} areolae that cover much of the ${PC.boobShape === "saggy" || PC.boobShape === "downward-facing" ? 'bottom' : 'front'} of your breasts.`);
				break;
			case 4:
				r.push(`surrounded by unnaturally huge ${nipColor} areolae that almost entirely cover the ${PC.boobShape === "saggy" || PC.boobShape === "downward-facing" ? 'bottom' : 'front'} of your breasts.`);
				break;
			default:
				r.push(`surrounded by a minimal ${nipColor} areolae.`);
		}
		if (PC.areolaeShape === "heart") {
			r.push(`你的乳晕被塑造成了心形。`);
		} else if (PC.areolaeShape === "star") {
			r.push(`你的乳晕已被重塑成星形。`);
		} else if (PC.areolaeShape !== "circle") {
			r.push(`Your areolae are ${PC.areolaeShape}-shaped.`);
		}
		return r.join(" ");
	}

	function lactation() {
		const r = [];

		if (PC.lactation === 1) {
			if (PC.boobs >= 12000) {
				r.push(`Your breasts feel full and tender; 这可能是你泌乳的副作用。`);
			} else if (PC.boobs >= 5000) {
				r.push(`你的乳房胀痛，感觉有些肿胀; 这可能是你泌乳的副作用。`);
			} else if (PC.boobs >= 2500) {
				r.push(`你的乳房最近感觉更加硕大了; 这可能是你泌乳的副作用。`);
			} else if (PC.boobs >= 1000) {
				r.push(`你的乳房最近感觉更加巨大了; 这可能是你泌乳的副作用。`);
			} else if (PC.boobs >= 500) {
				r.push(`Your breasts feel bigger lately; 可能是你泌乳的副作用。`);
			} else if (PC.boobs >= 300) {
				r.push(`最近你的乳房感觉变大了一些; 这可能是你泌乳的副作用。`);
			} else {
				if (PC.title === 1) {
					r.push(`Your chest feels swollen; 乳头上凝结的奶珠告诉了你原因。`);
				} else {
					r.push(`你的乳头顶在一对胀痛肿胀的隆起上; 稍有刺激，它们就会渗出一滴滴乳汁。`);
				}
			}
			if (PC.lactationAdaptation > 10) {
				r.push(`仿佛应声而动，你的乳汁开始顺着乳房滴落。`);
				if (PC.lactationAdaptation > 150) {
					r.push(`你的身体如此专注于产奶，这些间歇已是一种奢侈。`);
				} else if (PC.lactationAdaptation > 50) {
					r.push(`你的身体已经如此适应产奶，如今这已是家常便饭。`);
				} else {
					r.push(`你的身体已经习惯了产奶。`);
				}
			}
		} else if (PC.lactation > 1) {
			if (PC.boobs >= 12000) {
				r.push(`Your breasts feel bloated and tender; 乳汁从你的乳头滴落，提醒你该再次把它们排空了。`);
			} else if (PC.boobs >= 300) {
				r.push(`Your breasts are painfully engorged; 乳汁从你的乳头滴落，提醒你该再次把它们排空了。`);
			} else if (PC.title === 1) {
				r.push(`Your chest is painfully bloated; 乳汁从你的乳头滴落，提醒你该再次把它们排空了。`);
			} else {
				r.push(`你的乳头顶在一对胀痛肿胀的隆起上; 除非你定期给自己挤奶，否则奶水会不断从乳房中渗出。`);
			}
			if (PC.lactationAdaptation > 10) {
				if (PC.lactationAdaptation > 150) {
					r.push(`Your body is so dedicated to producing milk that this break only lasts minutes. You have to stay attached to a milking machine to truly relieve the stress.`);
				} else if (PC.lactationAdaptation > 50) {
					r.push(`你的身体对产奶适应得如此之好，这只会带来短暂的缓解。`);
				} else {
					r.push(`你的身体已经习惯了产奶，以至于这种情况变得频繁得令人心烦。`);
				}
			}
		}

		return r.join(" ");
	}

	function boobAccessibility() {
		const r = [];
		if (PC.boobs >= 25000) {
			if (V.boobAccessibility === 1) {
				r.push(`On the bright side, you'已经为 ${girlP}s 这种胸部本就十分丰满的人改建了顶层公寓，所以穿过门和使用家具都……'t a concern.`);
			} else if (V.pregAccessibility === 1 || V.ballsAccessibility === 1 || V.buttAccessibility === 1) {
				r.push(`Still, the halls and doors of the penthouse have been remodeled to accommodate other enormous assets, so there's plenty of room for your substantial bosom. Too bad everything is still at the perfect height to jab you in the tits.`);
			} else {
				r.push(`更糟糕的是，顶层公寓在设计上并未考虑应对 ${girlP}像你这样胸部丰满的; 你挤过你惯用的那些大厅或门，发现有不计其数的东西在戳弄、顶压你的乳房，令人难受。`);
				if (PC.boobsImplant >= 600000) {
					r.push(`但植入物的宽度超过了标准门框，你并不想硬把它们挤过去, <span class="red">让你困在自己的房间里。</span>`);
				} else if (PC.boobs >= 1000000) {
					r.push(`事实上，你的胸部太过丰满，以至于你试图把乳房挤过门口时，它们会堵住门口，实际上 <span class="red">把你封在了房间里。</span>`);
				} else if (PC.boobsImplant >= 599000) {
					r.push(`进出你卧室的唯一方法是一次只挤进一只乳房; 除非你想被困在自己家里，否则可能最好不要再去增大你的植入物了。`);
				} else if (PC.boobs >= 995000) {
					r.push(`当你需要穿过门口时，把整片乳肉挤过去已经变得非常困难; 如果你再长大一些，就有被堵住（插塞）的风险。`);
				}
			}
		}
		return r.join(" ");
	}

	function weight(sizeLimit, bodySize, dwarfSize) {
		const r = [];

		if ((PC.physicalAge <= 12 && PC.boobs > 100000 + (PC.muscles * 50)) ||
			(PC.physicalAge < 18 && PC.boobs > 250000 + (PC.muscles * 100)) ||
			(PC.physicalAge >= 18 && PC.boobs > 500000 + (PC.muscles * 200))) {
			r.push(`你的乳房如此巨大，你已经失去了托起它们的能力，而且`);
			if (isMovable(PC)) {
				r.push(`必须用轮椅来移动自己。`);
				r.push(boobAccessibility());
			} else {
				r.push(`are now stuck in bed. You'll never be without pillows, however.`);
			}
		} else if (PC.boobs > sizeLimit) {
			r.push(`你的乳房太重了，行动起来很困难。`);
			if (canWalk(PC)) {
				if (PC.muscles > 95) {
					r.push(`不过，你的体格非常强壮，可以轻松地站直，只是到了早上肯定会感到酸痛。`);
				} else if (PC.muscles > 30) {
					r.push(`你的背部足够强壮，能够支撑它们的重量，但你常常发现自己被压得驼背，所以你可能快到极限了。`);
				} else {
					r.push(`带着它们保持直立需要费很大力气，所以一有机会，让它们搭在什么东西上休息会让你最舒服。`);
				}
			} else if (PC.boobs >= dwarfSize) {
				r.push(`这其实并不奇怪，毕竟它们每一个都比你大。`);
			} else if (PC.boobs >= bodySize) {
				r.push(`这并不奇怪，毕竟它们每一个都和你一样大。`);
			} else {
				r.push(`它'考虑到你，这并不奇怪're about half boob.`);
			}
			r.push(boobAccessibility());
		} else if (PC.boobs > 5000) {
			r.push(`你得背着一对大奶子四处走动，背部可真是得到了充分的锻炼，但最大的麻烦还是它们对你日常活动的妨碍有多大。`);
			r.push(boobAccessibility());
		}
		return r.join(" ");
	}

	const oversizedImplants = PC.boobShape === "spherical" ? boobSpheres() : `They're mostly implant, and it shows; 由于几乎没有天然乳房组织来支撑，它们看起来就像绑在胸口的一对气球。`;
	const obviousImplants = `它们有些圆润，而且相对于其尺寸来说过于挺翘，不像是真的。`;

	// improve this block!
	// block unfinished for now!
	if (PC.boobs >= 90000) {
		r.push(`you have a <span class="orange">pair of door-jamming breasts.</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 70000) {
		r.push(`you have a <span class="orange">pair of door-crowding breasts.</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 55000) {
		r.push(`you have a <span class="orange">pair of lap-filling breasts.</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 40000) {
		r.push(`you have a <span class="orange">pair of beachball-sized breasts.</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 25000) {
		r.push(`you have a <span class="orange">pair of figure-dominating breasts.</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 15000) {
		r.push(`you have a <span class="orange">pair of arm-filling breasts.</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 10000) {
		r.push(`you have a <span class="orange">一对大得离谱的巨乳。</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 9000) {
		r.push(`you have a <span class="orange">一对不可思议的ZZZ罩杯乳房。</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 8500) {
		r.push(`you have a <span class="orange">一对不可思议的ZZ罩杯乳房。</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 8000) {
		r.push(`you have a <span class="orange">一对令人震撼的Z罩杯乳房。</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 7500) {
		r.push(`you have a <span class="orange">一对令人震撼的Y罩杯乳房。</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 7000) {
		r.push(`you have a <span class="orange">一对壮观的X罩杯乳房。</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 6500) {
		r.push(`you have a <span class="orange">一对壮观的V罩杯乳房。</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 5500) {
		r.push(`you have a <span class="orange">一对引人注目的U罩杯乳房。</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 5100) {
		r.push(`you have a <span class="orange">pair of unmissable T-cup breasts.</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 4700) {
		r.push(`you have a <span class="orange">一对惊人的S罩杯胸部。</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 4300) {
		r.push(`you have a <span class="orange">一对不真实的R罩杯乳房。</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 3950) {
		r.push(`you have a <span class="orange">一对令人震惊的Q罩杯乳房。</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 3600) {
		r.push(`you have a <span class="orange">一对不成比例的P罩杯乳房。</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 3250) {
		r.push(`you have a <span class="orange">一对令人敬畏的O罩杯乳房。</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 2900) {
		r.push(`you have a <span class="orange">一对巨大的N罩杯乳房。</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 2600) {
		r.push(`you have a <span class="orange">一对壮观的M罩杯乳房。</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 2300) {
		r.push(`you have a <span class="orange">一对惊人的L罩杯乳房。</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 2050) {
		r.push(`you have a <span class="orange">一对骇人的K罩杯巨乳。</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 1800) {
		r.push(`you have a <span class="orange">一对硕大的J罩杯乳房。</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 1600) { // could use more breast descriptions on sizes here and up
		r.push(`you have a <span class="orange">一对丰满的I罩杯乳房。</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 1400) {
		r.push(`you have a <span class="orange">pair of huge H-cup breasts.</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`它们一旦动起来就没法平静下来。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 1200) {
		r.push(`you have a <span class="orange">pair of huge G-cup breasts.</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(obviousImplants);
		} else {
			r.push(boobShape());
			r.push(`当你操你的奴隶时，它们会到处晃动。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 1000) {
		r.push(`you have a <span class="orange">一对丰满的F罩杯乳房。</span>`);
		if (implantRatio >= 0.75) {
			r.push(oversizedImplants);
		} else if (implantRatio >= 0.50) {
			r.push(`它们看起来不明显是假体，不过当你操奴隶时它们的晃动方式暴露了这一点。`);
		} else {
			r.push(boobShape());
			r.push(`当你操你的奴隶时，它们淫荡地晃动。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 800) {
		r.push(`you have a <span class="orange">一对健康的DD罩杯乳房。</span>`);
		if (implantRatio >= 0.75) {
			r.push(`它们大部分是植入物，看得出来。`);
		} else if (implantRatio >= 0.50) {
			r.push(`你的植入物做得很不错，所以看起来不太像是假的。`);
		} else if (implantRatio >= 0.25) {
			r.push(boobShape());
			r.push(`它们运动时会愉悦地晃动，只是以这个尺寸来说，有点过于违抗重力了。`);
		} else {
			r.push(boobShape());
			r.push(`你的一举一动都让它们愉悦地晃动。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 650) {
		r.push(`you have a <span class="orange">一对健康的D罩杯乳房。</span>`);
		if (implantRatio >= 0.75) {
			r.push(`主要是植入物，但做得很好，所以它'只有在她们不't move with you.`);
		} else if (implantRatio >= 0.50) {
			r.push(`他们'有点太硬，看起来不真实，而且不'干你的奴隶时根本不会晃动。`);
		} else if (implantRatio >= 0.25) {
			r.push(boobShape());
			r.push(`运动时会悦目地晃动，不过静止时相对其尺寸位置略高。`);
		} else {
			r.push(boobShape());
			r.push(`你干奴隶时它们会悦目地晃动。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 500) {
		r.push(`you have a <span class="orange">pair of C-cup breasts.</span>`);
		if (implantRatio >= 0.75) {
			r.push(`他们'大部分是植入物，但做得很好，所以它'只有它们不随你一起动时才明显。`);
		} else if (implantRatio >= 0.50) {
			r.push(`它们有点太挺实，看起来不像真的，而且你操弄奴隶时它们一点也不晃动。`);
		} else if (implantRatio >= 0.25) {
			r.push(`由于你的植入物，它们有些圆，而且你操弄奴隶时它们完全不会晃动。`);
		} else {
			r.push(boobShape());
			r.push(`你操弄奴隶时它们会微微晃动。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 400) {
		r.push(`you have a <span class="orange">pair of B-cup breasts.</span>`);
		if (implantRatio >= 0.75) {
			r.push(`它们大部分是植入物，考虑到它们的尺寸，这一点相当明显。`);
		} else if (implantRatio >= 0.50) {
			r.push(`它们很挺翘，但有点太挺实，看起来不像真的，而且你操弄奴隶时它们一点也不晃动。`);
		} else if (implantRatio >= 0.25) {
			r.push(`由于你的植入物，它们有些圆，而且你操弄奴隶时它们完全不会晃动。`);
		} else {
			r.push(boobShape());
			r.push(`当你操你的奴隶时，它们会极其轻微地弹动。`);
		}
		r.push(boobVolume());
	} else if (PC.boobs >= 300) {
		r.push(`you have a <span class="orange">tiny pair of A-cup breasts.</span>`);
		if (implantRatio >= 0.75) {
			r.push(`很明显你原本是平胸，选择把仅有的一点胸部塞满了植入物。`);
		} else if (implantRatio >= 0.50) {
			r.push(`它们挺翘，但有点太硬，看起来不真实。`);
		} else if (implantRatio >= 0.25) {
			r.push(`他们'由于你的假体而有点圆，但那'考虑到它们的尺寸，这并不奇怪。`);
		} else {
			r.push(boobShape());
		}
		r.push(boobVolume());
	} else if (PC.title === 1) {
		r.push(`you have a <span class="orange">masculine chest.</span>`);
	} else {
		r.push(`you have nothing in the breast department. You're <span class="orange">completely flat.</span>`);
	}

	/*
	if (PC.boobs >= 1600) {
		r.push(boobShape());
		r.push(boobVolume());
	}
	*/
	if ((PC.natural.boobs >= PC.boobs + 100) && (V.geneticMappingUpgrade === 1 || V.cheatMode !== 0) && V.showPotentialSizes === 1) {
		r.push(potentialBoobage());
	}
	r.push(
		boobFreckles(),
		nipples()
	);
	if (PC.physicalAge <= 12) {
		r.push(weight(8000, 20000, 100000));
	} else if (PC.physicalAge < 18) {
		r.push(weight(15000, 30000, 250000));
	} else { // PC.physicalAge >= 18
		r.push(weight(25000, 40000, 500000));
	}
	r.push(lactation());

	return r.join(" ");
};
