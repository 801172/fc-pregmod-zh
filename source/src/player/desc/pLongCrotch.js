App.Desc.Player.crotch = function(PC = V.PC) {
	const r = [];
	const {girlP} = getPronouns(PC).appendSuffix('P');
	const legs = hasBothLegs(PC) ? "legs" : "leg";
	const hands = hasBothArms(PC) ? "hands" : "hand";
	const isAroused = isHorny(PC);
	const virile = isVirile(PC);
	const cumTotal = cumLoad(PC);
	const foreskinRatio = (PC.foreskin - PC.dick);
	const bigBelly = (PC.belly >= 100000 || PC.weight > 130);
	let useConjunction = false;

	function pubicMound() {
		const r = [];
		const pubertyAge = Math.min(PC.pubertyAgeXX, PC.pubertyAgeXY);

		if ((PC.physicalAge < pubertyAge - 2 || ["bald", "hairless", "waxed"].includes(PC.pubicHStyle)) && (PC.prostate <= 1 || PC.belly >= 5000)) {
			r.push(`你有`);
		} else {
			r.push(`Beneath`);
			if (PC.prostate > 2 && PC.belly < 5000) {
				r.push(`你那硕大的前列腺的隆起`);
			} else if (PC.prostate > 1 && PC.belly < 5000) {
				r.push(`your bulging prostate`);
			}
			if (PC.physicalAge >= pubertyAge - 2 && !["bald", "hairless", "waxed"].includes(PC.pubicHStyle)) {
				if (PC.prostate > 1 && PC.belly < 5000) {
					r.push(`and`);
				}
				if (PC.physicalAge < pubertyAge - 1) {
					r.push(`你稀疏的阴毛`);
				} else if (PC.physicalAge < pubertyAge) {
					r.push(`你那一小片${PC.pubicHColor}阴毛`);
				} else if (PC.pubicHStyle === "shaved") {
					r.push(`你的${PC.pubicHColor}胡茬`);
				} else if (PC.pubicHStyle === "in a strip") {
					r.push(`你的那条${PC.pubicHColor}阴毛`);
				} else if (PC.pubicHStyle === "neat") {
					r.push(`你修剪过的${PC.pubicHColor}阴毛`);
				} else if (PC.pubicHStyle === "bushy" || PC.pubicHStyle === "bushy in the front and neat in the rear") {
					r.push(`你的${PC.pubicHColor}阴毛`);
				} else if (PC.pubicHStyle === "very bushy") {
					r.push(`你的腹毛线以及旁边那片${PC.pubicHColor}阴毛丛林`);
				}
			}
			r.push(r.pop() + `, you have`);
		}

		return r.join(" ");
	}

	function penis() {
		const r = [];

		r.push(`<span class="orange">`);
		if (PC.dick > 10) {
			r.push(`一个令人头脑爆炸的阴茎，</span> 肥大、沉重、巨大`);
			if (V.showDickCMs === 1) {
				r.push(r.pop() + `，从你身体伸出${dickToEitherUnit(PC.dick)}`);
			}
			if (V.seeCircumcision === 1 && PC.foreskin > 0) {
				r.push(r.pop() + `.`);
				r.push(foreskinDesc());
			}
		} else if (PC.dick === 10) {
			if (isAroused && canAchieveErection(PC)) {
				r.push(`完全令人难以抗拒的勃起`);
				if (V.showDickCMs === 1) {
					r.push(r.pop() + `,</span> a staggering ${dickToEitherUnit(PC.dick)} long,`);
				} else {
					r.push(`</span>`);
				}
				r.push(`那很可能会让任何被你强行塞进去的人送命`);
				if (V.seeCircumcision === 1 && PC.foreskin > 0) {
					r.push(r.pop() + `.`);
					r.push(foreskinErectDesc());
				} else if (bigBelly) {
					r.push(r.pop() + `.</span>`);
				}
			} else {
				r.push(`令人叹为观止的阴茎，</span> 比地球上任何正常的阴茎都要大得多。`);
				if (V.showDickCMs === 1) {
					r.push(r.pop() + `，从你身体垂下足足${dickToEitherUnit(PC.dick)}`);
				}
				if (V.seeCircumcision === 1 && PC.foreskin > 0) {
					r.push(r.pop() + `.`);
					r.push(foreskinDesc());
				}
			}
		} else if (PC.dick === 9) {
			if (isAroused && canAchieveErection(PC)) {
				r.push(`真正 怪异 的勃起`);
				if (V.showDickCMs === 1) {
					r.push(r.pop() + `,</span> ${dickToEitherUnit(PC.dick)} long,`);
				} else {
					r.push(`</span>`);
				}
				r.push(`不管你试图把它塞进哪个洞，都会被撑裂`);
				if (V.seeCircumcision === 1 && PC.foreskin > 0) {
					r.push(r.pop() + `.`);
					r.push(foreskinErectDesc());
				} else if (bigBelly) {
					r.push(r.pop() + `.</span>`);
				}
			} else {
				r.push(`一个巨大的阴茎，</span> 更像是一件艺术品而不是工具`);
				if (V.showDickCMs === 1) {
					r.push(r.pop() + `,`);
					if (canAchieveErection(PC)) {
						r.push(`那在完全勃起时会变得 ${dickToEitherUnit(PC.dick)} 长`);
					} else {
						r.push(`从你身上垂下来，在 ${dickToEitherUnit(PC.dick)} 周围晃荡`);
					}
				}
				if (V.seeCircumcision === 1 && PC.foreskin > 0) {
					r.push(r.pop() + `.`);
					r.push(foreskinDesc());
				}
			}
		} else if (PC.dick === 8) {
			if (isAroused && canAchieveErection(PC)) {
				r.push(`真正可怕的勃起`);
				if (V.showDickCMs === 1) {
					r.push(r.pop() + `,</span> ${dickToEitherUnit(PC.dick)} long,`);
				} else {
					r.push(`</span>`);
				}
				r.push(`已经长得太大，不施力就无法塞进一名奴隶体内`);
				if (V.seeCircumcision === 1 && PC.foreskin > 0) {
					r.push(r.pop() + `.`);
					r.push(foreskinErectDesc());
				} else if (bigBelly) {
					r.push(r.pop() + `.</span>`);
				}
			} else {
				r.push(`一个真正令人敬畏的阴茎，</span>显然是现代生长激素的产物`);
				if (V.showDickCMs === 1) {
					r.push(r.pop() + `,`);
					if (canAchieveErection(PC)) {
						r.push(`大约 ${dickToEitherUnit(PC.dick)} 长时竖起`);
					} else if (PC.dick > maxErectionSize(PC)) {
						r.push(`完全勃起时会膨胀到大约${dickToEitherUnit(PC.dick)}长`);
					} else {
						r.push(`那东西 erect 站立 ${dickToEitherUnit(PC.dick)} 长时间如果你能 erect`);
					}
				}
				if (V.seeCircumcision === 1 && PC.foreskin > 0) {
					r.push(r.pop() + `.`);
					r.push(foreskinDesc());
				}
			}
		} else if (PC.dick === 7) {
			if (isAroused && canAchieveErection(PC)) {
				r.push(`一个令人恐惧的巨大勃起，</span> 比任何自然的阴茎都大`);
				if (V.showDickCMs === 1) {
					r.push(`长达${dickToEitherUnit(PC.dick)}`);
				}
				if (V.seeCircumcision === 1 && PC.foreskin > 0) {
					r.push(r.pop() + `.`);
					r.push(foreskinErectDesc());
				} else if (bigBelly) {
					r.push(r.pop() + `.</span>`);
				}
			} else {
				r.push(`一个巨大的阴茎，</span> 比任何自然的阴茎都大`);
				if (V.showDickCMs === 1) {
					r.push(r.pop() + `,`);
					if (canAchieveErection(PC)) {
						r.push(`大约 ${dickToEitherUnit(PC.dick)} 长时竖起`);
					} else if (PC.dick > maxErectionSize(PC)) {
						r.push(`在完全勃起时能持续${dickToEitherUnit(PC.dick)}左右`);
					} else {
						r.push(`那东西 erect 站立 ${dickToEitherUnit(PC.dick)} 长时间如果你能 erect`);
					}
				}
				if (V.seeCircumcision === 1 && PC.foreskin > 0) {
					r.push(r.pop() + `.`);
					r.push(foreskinDesc());
				}
			}
		} else if (PC.dick === 6) {
			if (isAroused && canAchieveErection(PC)) {
				r.push(`一个巨大而令人畏惧的勃起，</span>是世界上最大的阴茎之一`);
				if (V.showDickCMs === 1) {
					r.push(`长达${dickToEitherUnit(PC.dick)}`);
				}
				if (V.seeCircumcision === 1 && PC.foreskin > 0) {
					r.push(r.pop() + `.`);
					r.push(foreskinErectDesc());
				} else if (bigBelly) {
					r.push(r.pop() + `.</span>`);
				}
			} else {
				r.push(`一个巨大的阴茎，</span> 是世界上最大的阴茎之一。`);
				if (V.showDickCMs === 1) {
					r.push(r.pop() + `,`);
					if (canAchieveErection(PC)) {
						r.push(`大约 ${dickToEitherUnit(PC.dick)} 长时竖起`);
					} else if (PC.dick > maxErectionSize(PC)) {
						r.push(`在完全勃起时能持续${dickToEitherUnit(PC.dick)}左右`);
					} else {
						r.push(`那东西 erect 站立 ${dickToEitherUnit(PC.dick)} 长时间如果你能 erect`);
					}
				}
				if (V.seeCircumcision === 1 && PC.foreskin > 0) {
					r.push(r.pop() + `.`);
					r.push(foreskinDesc());
				}
			}
		} else if (PC.dick === 5) {
			if (isAroused && canAchieveErection(PC)) {
				r.push(`巨大跳动的勃起`);
				if (V.showDickCMs === 1) {
					r.push(r.pop() + `,</span> over ${dickToEitherUnit(PC.dick)} long`);
				}
				if (V.seeCircumcision === 1 && PC.foreskin > 0) {
					r.push(r.pop() + `.</span>`);
					r.push(foreskinErectDesc());
				} else if (bigBelly) {
					r.push(r.pop() + `.</span>`);
				}
			} else {
				r.push(`巨大下垂的阴茎`);
				if (V.showDickCMs === 1) {
					r.push(r.pop() + `,</span>`);
					if (canAchieveErection(PC)) {
						r.push(`勃起时长度超过 ${dickToEitherUnit(PC.dick)} 的长度`);
					} else if (PC.dick > maxErectionSize(PC)) {
						r.push(`在完全勃起时能持续${dickToEitherUnit(PC.dick)}左右`);
					} else {
						r.push(`那东西 erect 站立 ${dickToEitherUnit(PC.dick)} 长时间如果你能 erect`);
					}
				}
				if (V.seeCircumcision === 1 && PC.foreskin > 0) {
					r.push(r.pop() + `.</span>`);
					r.push(foreskinDesc());
				}
			}
		} else if (PC.dick === 4) {
			if (isAroused && canAchieveErection(PC)) {
				r.push(`高于平均水平的勃起`);
				if (V.showDickCMs === 1) {
					r.push(r.pop() + `,</span> about ${dickToEitherUnit(PC.dick)} long`);
				}
				if (V.seeCircumcision === 1 && PC.foreskin > 0) {
					r.push(r.pop() + `.</span>`);
					r.push(foreskinErectDesc());
				} else if (bigBelly) {
					r.push(r.pop() + `.</span>`);
				}
			} else {
				r.push(`高于平均水平的阴茎`);
				if (V.showDickCMs === 1) {
					r.push(r.pop() + `,</span>`);
					if (canAchieveErection(PC)) {
						r.push(`勃起时约 ${dickToEitherUnit(PC.dick)} 长`);
					} else {
						r.push(`这大概会是${dickToEitherUnit(PC.dick)}的长度，如果你能勃起的话`);
					}
				}
				if (V.seeCircumcision === 1 && PC.foreskin > 0) {
					r.push(r.pop() + `.</span>`);
					r.push(foreskinDesc());
				}
			}
		} else if (PC.dick === 3) {
			if (isAroused && canAchieveErection(PC)) {
				r.push(`平均大小的勃起`);
				if (V.showDickCMs === 1) {
					r.push(r.pop() + `,</span> about ${dickToEitherUnit(PC.dick)} long`);
				}
				if (V.seeCircumcision === 1 && PC.foreskin > 0) {
					r.push(r.pop() + `.</span>`);
					r.push(foreskinErectDesc());
				} else if (bigBelly) {
					r.push(r.pop() + `.</span>`);
				}
			} else {
				r.push(`平均大小的阴茎`);
				if (V.showDickCMs === 1) {
					r.push(r.pop() + `,</span>`);
					if (canAchieveErection(PC)) {
						r.push(`勃起时约 ${dickToEitherUnit(PC.dick)} 长`);
					} else {
						r.push(`这大概会是${dickToEitherUnit(PC.dick)}的长度，如果你能勃起的话`);
					}
				}
				if (V.seeCircumcision === 1 && PC.foreskin > 0) {
					r.push(r.pop() + `.</span>`);
					r.push(foreskinDesc());
				}
			}
		} else if (PC.dick === 2) {
			if (isAroused && canAchieveErection(PC)) {
				if ((PC.height <= Height.mean(PC) + 15) && PC.visualAge <= 13) {
					r.push(`可爱的小勃起`);
				} else {
					r.push(`令人尴尬的小勃起`);
				}
				if (V.showDickCMs === 1) {
					r.push(r.pop() + `,</span> only ${dickToEitherUnit(PC.dick)} long`);
				}
				if (V.seeCircumcision === 1 && PC.foreskin > 0) {
					if (V.showDickCMs === 0) {
						r.push(`</span>`);
					}
					if (foreskinRatio > 1) {
						r.push(`深埋在你的包皮里。`);
					} else if (foreskinRatio === 1) {
						r.push(`被你的包皮遮住。`);
					} else if (foreskinRatio === -1) {
						r.push(`由于你的包皮紧紧裹着它，它看起来比实际大了一点。`);
					} else {
						r.push(`勉强只能露出你的包皮。`);
					}
				} else {
					r.push(r.pop() + `.</span>`);
				}
			} else {
				if ((PC.height <= Height.mean(PC) + 15) && PC.visualAge <= 13) {
					r.push(`一个可爱的小阴茎，</span>`);
				} else {
					r.push(`一个小阴茎，</span>`);
				}
				if (V.showDickCMs === 1) {
					if (canAchieveErection(PC)) {
						r.push(`仅 ${dickToEitherUnit(PC.dick)} 长，竖立时`);
					} else {
						r.push(`如果你能硬起来的话，那也不过只有${dickToEitherUnit(PC.dick)}长，而且`);
					}
				}
				if ((PC.height <= Height.mean(PC) + 15) && PC.visualAge <= 13) {
					r.push(`正适合像你这样没有威胁的年轻 ${girlP}。`);
				} else {
					r.push(`小到足以让你感到难堪。`);
				}
				if (V.seeCircumcision === 1 && PC.foreskin > 0) {
					if (foreskinRatio > 1) {
						r.push(`你的包皮对它来说太大了，无力地垂在你的龟头外。`);
					} else if (foreskinRatio === 1) {
						r.push(`你的包皮对它来说有点太长，使它看起来比实际要小。`);
					} else if (foreskinRatio === -1) {
						r.push(`它完全填满了你的包皮，所以勃起时会有些不适。`);
					} else {
						r.push(`它舒适地包裹在你的包皮中。`);
					}
				}
			}
		} else if (PC.dick === 1) {
			if (isAroused && canAchieveErection(PC)) {
				r.push(`一个完全令人羞辱的小勃起`);
				if (V.showDickCMs === 1) {
					r.push(r.pop() + `,</span> only ${dickToEitherUnit(PC.dick)} long,`);
				}
				if (V.seeCircumcision === 1 && PC.foreskin > 0) {
					if (V.showDickCMs === 0) {
						r.push(`</span>`);
					}
					if (foreskinRatio > 1) {
						r.push(`被你过长的包皮完全遮住。`);
					} else if (foreskinRatio === 1) {
						r.push(`小到甚至无法探出你的包皮。`);
					} else {
						r.push(`羞怯地从你的包皮中探出。`);
					}
				}
			} else {
				r.push(`一根令人羞耻的小阴茎`);
				if (V.showDickCMs === 1) {
					if (canAchieveErection(PC)) {
						r.push(r.pop() + `,</span> only ${dickToEitherUnit(PC.dick)} long when hard,`);
					} else {
						r.push(r.pop() + `,</span>如果它能变硬的话，大概只有${dickToEitherUnit(PC.dick)}那么长，`);
					}
				}
				if (V.seeCircumcision === 1 && PC.foreskin > 0) {
					if (V.showDickCMs === 0) {
						r.push(`</span>`);
					}
					if (foreskinRatio > 1) {
						r.push(`完全被你的过长包皮吞没。`);
					} else if (foreskinRatio === 1) {
						r.push(`被你的包皮吞没了。`);
					} else {
						r.push(`紧贴地嵌在你的包皮里。`);
					}
				}
			}
		}
		if (isAroused && canAchieveErection(PC) && PC.dick > 2 && bigBelly) {
			r.push(pushingBelly());
			r.push(dickWeight());
		} else if (PC.dick >= 10) {
			r.push(dickWeight());
		} else if (V.seeCircumcision === 0 || PC.foreskin === 0) { // skipping foreskin stuff, go straight into balls.
			if (V.showDickCMs === 1 && PC.dick > 2) {
				r.push(r.pop() + `,`);
			}
			r.push(`</span> and`);
			useConjunction = true;
		} else if (PC.scrotum === 0 && PC.vagina === -1) {
			r.push(r.pop() + `.`);
		}
		return r.join(" ");
	}

	function foreskinErectDesc() {
		const r = [];

		if (V.seeCircumcision === 1 && PC.foreskin > 0) {
			if (foreskinRatio > 1) {
				r.push(`你的包皮太大了，根本无法完全缩回，勃起时也无法将其收回；必须手动将其拉回才能正常进行性行为。`);
			} else if (foreskinRatio === 1) {
				r.push(`你的包皮太大，盖住了阴茎，所以你的勃起无法完全将其收回。`);
			} else if (foreskinRatio === -1) {
				r.push(`你的包皮因为勃起而感到不适地被拉伸。`);
			} else if (foreskinRatio < -1) {
				r.push(`你的包皮因勃起而被拉得很薄，使性兴奋变得相当不愉快。`);
			} else {
				r.push(`你未割包皮，所以此刻你的包皮完全后退了。`);
			}
		}
		return r.join(" ");
	}

	function foreskinDesc() {
		const r = [];

		if (V.seeCircumcision === 1 && PC.foreskin > 0) {
			if (foreskinRatio > 1) {
				r.push(`你的包皮对它来说实在太长，多余的皮肤无力地垂在你的龟头上。`);
			} else if (foreskinRatio === 1) {
				r.push(`你的包皮对它来说太大了，多余的皮肤让你的龟头看起来皱缩。`);
			} else if (foreskinRatio === -1) {
				r.push(`它太大了，你的包皮无法覆盖，导致你的阴茎周围感到不适地紧绷。`);
			} else if (foreskinRatio < -1) {
				r.push(`它对你的包皮来说太大了，龟头的一部分从被不适地撑开的皮肤中露出来，因被紧紧挤压而呈现出愤怒的颜色。`);
			} else {
				r.push(`它舒适地包裹在你的包皮中。`);
			}
		}
		return r.join(" ");
	}

	function pushingBelly() {
		const r = [];

		if (PC.belly >= 100000) {
			r.push(`你的肚子非常大，挤压着你的勃起，迫使它向下，使得难以正确地骑在女孩身上。`);
		} else if (PC.belly >= 15000 && isPlayerFrigid()) {
			r.push(`你的腹部足够大，以至于你无法够到自己的勃起部位进行自慰，迫使你必须进行性行为或找到其他方法来处理它。`);
		} else {
			r.push(`你的腹部如此巨大而柔软，以至于你的勃起被迫推入其中，无意中给自己做了个腹部按摩。`);
		}

		return r.join(" ");
	}

	function dickWeight() {
		const r = [];
		const dickLength = PC.dick * 6;

		if (
			(PC.dick >= 45 + (PC.muscles * 0.3) && PC.physicalAge <= 12) ||
			(PC.dick >= 68 + (PC.muscles * 0.4))
		) {
			r.push(`你的阴茎是一块柔软的肉块，重量足以让你无法再实际独自携带它。`);
			if (isMovable(PC)) {
				r.push(`你可以把它拖在身后，但至少那会很痛苦，所以你只好改用由电动轮椅推动的专用推车。`);
				r.push(dickAccessibility());
			}
		} else if (PC.dick >= 30) {
			r.push(`你的阴茎如此巨大，以至于难以生活。这其实并不令人意外，毕竟你必须`);
			if (canWalk(PC)) {
				if (dickLength > PC.height + 10) {
					r.push(`把它扛在肩上，让大部分重量落在你的背上。`);
				} else if (dickLength >= PC.height - 10) {
					r.push(`把它斜挎在肩上。`);
				} else if (dickLength >= PC.height / 2) {
					r.push(`得抱着它才能带着它走动。`);
				} else {
					r.push(`笨拙地抱着它，以免它的头拖在地上。`);
				}
			} else {
				r.push(`given that it's`);
				if (dickLength > PC.height + 10) {
					r.push(`比你还要高。`);
				} else if (dickLength >= PC.height - 10) {
					r.push(`大约和你身高一样长。`);
				} else if (dickLength >= PC.height / 2) {
					r.push(`大约有你身高的一半左右。`);
				} else {
					r.push(`轻易就比你的腿还大。`);
				}
			}
		} else if (PC.dick >= 20) { // 120cm ~4ft
			r.push(`你的阴茎太大了，总是碍手碍脚。任何涉及它的事情都会迅速变成一场后勤混乱，因为你得想办法处理这个难以控制的东西。`);
		} else if (PC.dick >= 10) { // 60cm ~2ft
			r.push(`你的阴茎足够大，以至于在日常生活中略显麻烦，更不用说使用上的麻烦了。`);
		}
		r.push(dickAccessibility());

		return r.join(" ");
	}

	function dickAccessibility() {
		const r = [];

		if (PC.dick >= 10) {
			if (V.dickAccessibility === 1) {
				r.push(`幸好你把顶层公寓改造成了适合拥有巨型阳具的${girlP}们的地方，现在至少你可以无忧无虑地发泄了。`);
				if (PC.dick >= 100) {
					if (V.pregAccessibility === 1 || V.ballsAccessibility === 1 || V.boobAccessibility === 1 || V.buttAccessibility === 1) {
						r.push(`你原以为这不可能，但很有可能，如果没有顶层公寓的改造，你连把自己的鸡巴拖出卧室都做不到。`);
					} else {
						r.push(`本该如此，如果这次改建当初确实包含了门道与走廊的扩建的话。你<span class="red">目前被困在卧室里</span>，因为无法把你整根巨物从门口送出去。`);
					}
				}
			} else {
				r.push(`更糟的是，顶层公寓并不是为容纳像你这样阳具如此巨大的${girlP}们而设计的；最好别去想内急时会有多麻烦。`);
				if (PC.dick >= 100) {
					if (V.pregAccessibility === 1 || V.ballsAccessibility === 1 || V.boobAccessibility === 1 || V.buttAccessibility === 1) {
						r.push(`至少，由于顶层公寓的改造，你不必担心被困在房间里与它一起。`);
					} else {
						r.push(`你原以为这不可能，但你的阴茎实在太巨大了，已经无法再穿过门口伸到走廊里，<span class="red">把你困在了房间里。</span>`);
					}
				}
			}
		}

		return r.join(" ");
	}

	function balls() {
		const r = [];
		const ballSize = (V.showDickCMs === 1 ? ` 大约 ${ballsToEitherUnit(PC.balls)} 长，` : "");

		if (!useConjunction) {
			if (PC.dick > 0) {
				r.push(`作为补充，你有`);
			} else {
				r.push(`你有`);
			}
		}
		r.push(`一对<span class="orange">`);
		if (PC.balls >= 30) {
			r.push(`大得非人的、异常肥大的睾丸`);
		} else if (PC.balls >= 14) {
			r.push(`大得非人的沉重睾丸`);
		} else if (PC.balls >= 10) {
			r.push(`inhumanly large balls`);
		} else if (PC.balls === 9) {
			r.push(`titanic balls`);
		} else if (PC.balls === 8) {
			r.push(`gigantic balls`);
		} else if (PC.balls === 7) {
			r.push(`monstrous balls`);
		} else if (PC.balls === 6) {
			r.push(`enormous balls`);
		} else if (PC.balls === 5) {
			r.push(`huge balls`);
		} else if (PC.balls === 4) {
			r.push(`big, uneventful balls`);
		} else if (PC.balls === 3) {
			r.push(`normal, uneventful balls`);
		} else if (PC.balls === 2) {
			r.push(`rather small balls`);
		} else if (PC.balls === 1) {
			r.push(`小小的睾丸</span>小到已经缩回你的腹腔。`);
		}
		if (PC.balls > 1) {
			if (PC.dick === 0) {
				r.push(r.pop() + `,</span>${ballSize}但缺少一个阴茎与之搭配，只在它们的基部留下一个小孔。`);
			} else if (V.showDickCMs === 1 && PC.balls > 1) {
				r.push(r.pop() + `,</span> about ${ballsToEitherUnit(PC.balls)} long.`);
			} else {
				r.push(r.pop() + `.</span>`);
			}
		}
		r.push(
			ballThoughts(),
			scrotumDesc()
		);
		if (virile) {
			if (PC.geneMods.livestock === 1) {
				r.push(`得益于基因治疗，你的精液又浓又量大。`);
				if (PC.geneMods.aggressiveSperm === 1) {
					r.push(`而且要把它们全部射出来也真的很难。`);
					if (canGetPregnant(PC) && canImpreg(PC, PC) && (PC.mpreg === 1 || PC.vagina >= 0) && V.seePreg) {
						r.push(`你也得留意精液落在哪里；只要角度不对，你的肚子就可能开始因怀上自己的孩子而隆起。`);
					}
				}
			} else if (PC.geneMods.aggressiveSperm === 1) {
				r.push(`你的基因治疗降低了你精液的浓稠度，但它缓缓流过尿道时的那种量感令人陶醉。`);
				if (canGetPregnant(PC) && canImpreg(PC, PC) && (PC.mpreg === 1 || PC.vagina >= 0) && V.seePreg) {
					r.push(`不过你得留意射在哪里，因为只要一次失手，你的肚子就会开始因为怀上自己的孩子而鼓起来。`);
				}
			}
		}
		if (!virile) {
			if (PC.vasectomy === 1) {
				r.push(`你已经做过输精管结扎术`);
				if (PC.pubertyXY !== 1) {
					r.push(`以避免你的第一发阳刚之液导致成为父亲的风险。`);
				} else {
					r.push(`以免生下不想要的孩子。`);
				}
			} else if (PC.ballType === "sterile") {
				r.push(`你的睾丸已失去生育能力且毫无用处，所以你的精液没有任何生育力。`);
			} else if (PC.pubertyXY !== 1) {
				r.push(`虽然你能够产生精液，但你未成熟的睾丸并未为其添加任何精子。`);
			}
		} else if (V.geneticMappingUpgrade >= 1 && PC.genes === "XY" && V.seeDicksAffectsPregnancy === 0) {
			r.push(`你精子的分析显示，你有${PC.spermY}%的机会生出一个儿子。`);
		}
		return r.join(" ");
	}

	function ballThoughts() {
		const r = [];

		if (PC.balls >= 150) {
			r.push(`你居然想不出任何东西来与它们相提并论，这足以证明已经走得有多远`);
			if (V.PC.ballsImplant > 0) {
				r.push(`生长激素与凝胶注射的组合已经`);
			} else {
				r.push(`你无休止地使用生长激素已经`);
			}
			r.push(`迫使它们生长；`);
			if (PC.balls >= 160) {
				r.push(`它们太重了，没有工业起重机你已经无法移动它们。但这给了你充足的时间专注于拥有超大睾丸的乐趣，比如`);
			} else if (V.ballsAccessibility === 1) {
				r.push(`如果你的顶层公寓没有早已为了容纳超大睾丸而重新设计，它们会让你的生活变得麻烦；这种设计让你能专注于拥有超大睾丸的乐趣，比如`);
			} else {
				r.push(`哪怕只有一个，也足以让生活在一个围绕正常身体比例设计的世界里变得复杂，而你的袋子里还装着两个。至少能从中获得某种乐趣——`);
			}
			if (cumTotal >= 1) {
				r.push(`感觉到奴隶的肚子因为你注入的精液而逐渐膨胀。`);
			} else {
				r.push(`看着新奴隶在你第一次 ${canMove(PC) ? "lumber over and " : ""}骑上他们时惊慌失措，害怕即将注入他们体内的大量精液。`);
			}
		} else if (PC.balls >= 50) {
			r.push(`它们大约有${PC.balls >= 100 ? "large" : ""}个沙滩球那么大，多亏了`);
			if (V.PC.ballsImplant > 0) {
				r.push(`生长激素与凝胶注射的组合；`);
			} else {
				r.push(`你无休止地使用生长激素；`);
			}
			if (canWalk(PC)) {
				r.push(`根本找不到一个不让它们挡住你的 ${legs} 的姿势，`);
			} else {
				r.push(`用挂在轮椅上的推车拉着他们走很麻烦，`);
			}
			r.push(`你的衣服必须围绕它们专门定制，而且很难不被人只当作“长着蛋的${girlP}”，但其中也有某种乐趣`);
			if (cumTotal >= 1) {
				r.push(`感觉到奴隶的肚子因为你注入的精液而逐渐膨胀。`);
			} else {
				r.push(`看着一个新奴隶在你即将射精时惊慌失措。`);
			}
			r.push(`他们让生活变得有趣得多，尽管有`);
			if (PC.balls > 90 && isMovable(PC)) {
				if (V.ballsAccessibility === 1) {
					r.push(`顶层公寓之外的不便之处，而你已经让人重新设计了顶层公寓，以容纳这样的尺寸。`);
				} else {
					r.push(`诸多不便，尽管它们开始真正累积起来。`);
					if (PC.balls > 95) {
						if (V.buttAccessibility === 1 || V.pregAccessibility === 1 || V.boobAccessibility === 1) {
							r.push(`幸运的是，你已重新设计顶层公寓以容纳其他庞大资产，因此至少你还能四处走动，不会太不方便。`);
						} else if (PC.balls >= 100) {
							r.push(`比如，不忍受剧痛就无法把你的睾丸挤过卧室门。除非你想出解决办法，<span class="red">你就只能困在这里。</span>`);
						} else {
							r.push(`进出你的卧室已经开始相当痛苦了；如果你再变大一点，可能就进不去了。`);
						}
					}
				}
			} else {
				r.push(`inconveniences.`);
			}
		} else if (PC.balls >= 30) {
			r.push(`多亏了`);
			if (V.PC.ballsImplant > 0) {
				r.push(`生长激素与凝胶注射的组合；`);
			} else {
				r.push(`你无休止地使用生长激素；`);
			}
			r.push(`不可能正常坐下，很难找到能容纳它们的衣服，而且任何哪怕只是瞥你一眼的人都能完全看出来，但`);
			if (cumTotal >= 1) {
				r.push(`每当你虐待一个奴隶，他们的肚子就会因为你注入的精液而膨胀起来。`);
			} else {
				r.push(`看着新奴隶在你即将射精时惊慌失措，有种特殊的快感。`);
			}
			r.push(`不可否认，它们让生活更有趣。`);
		} else if (PC.balls >= 14) {
			r.push(`感觉就像你下体挂着两个瓜，坐立不安，衣服也不再合身，它们对每一个注视你的人都是显而易见的，但你每次插入奴隶时，他们都会给你一个明显的拍打。毫无疑问，他们让生活更加有趣。`);
		} else if (PC.balls >= 9) {
			r.push(`它们大约有垒球那么大，而且相当沉重，但让性爱和你的日常生活变得有趣。`);
		} else if (PC.balls >= 5) {
			r.push(`你四处走动时确实能感觉到它们。`);
		}
		if (
			(PC.balls >= 60 + (PC.muscles * 0.5) && PC.physicalAge <= 12) ||
			(PC.balls >= 90 + (PC.muscles * 0.7))
		) {
			r.push(`不幸的是，他们变得如此笨重，以至于你想挪动到任何地方都得用推车带着他们；否则他们实际上就像一对锚。`);
		}
		return r.join(" ");
	}

	function scrotumDesc() {
		const r = [];
		const scrotalFullness = (PC.scrotum - PC.balls);

		if (PC.balls > 90) {
			if (scrotalFullness < -1) {
				r.push(`你可怜的阴囊被灌得满满当当，撑得薄如蝉翼，痛苦不堪。它持续作痛，你实在不想一不小心把阴囊撕裂。`);
			} else if (scrotalFullness === -1) {
				r.push(`你的阴囊因过度充盈而痛苦不堪，被绷得紧紧的。哪怕最轻微的触碰都会令人不适。`);
			} else if (scrotalFullness === 0) {
				r.push(`你舒适的阴囊让它们能巨大地垂挂在你的胯下。`);
			} else {
				r.push(`你的阴囊如此松弛，睾丸又肥又沉，以至于它们`);
				if (hasBothLegs(PC)) {
					r.push(`如果没有支撑，会拖在地板上。`);
				} else {
					r.push(`悬垂得远离你的躯干。`);
				}
			}
		} else if (PC.balls >= 20) {
			if (scrotalFullness < -1) {
				r.push(`你的阴囊因过度充盈而痛苦不堪，被绷得紧紧的。哪怕最轻微的触碰都会令人不适。`);
			} else if (scrotalFullness === -1) {
				r.push(`你的阴囊被它们撑得胀痛，里面每一根细小的血管都清晰可见。至少可以说，触碰它们令人不适。`);
			} else if (scrotalFullness === 0) {
				r.push(`你舒适的阴囊让它们能巨大地垂挂在你的胯下。`);
			} else {
				r.push(`你的阴囊相当松弛，睾丸又肥大又沉重；它们垂着`);
				if (hasBothLegs(PC)) {
					r.push(`past your knees.`);
				} else {
					r.push(`离你的躯干有些距离。`);
				}
			}
		} else if (PC.balls > 5) {
			if (scrotalFullness < -1) {
				r.push(`你的阴囊被它们撑得胀痛，里面每一根细小的血管都清晰可见。至少可以说，触碰它们令人不适。`);
			} else if (scrotalFullness === -1) {
				r.push(`紧绷的阴囊将它们紧贴在你身上，使它们几乎无法活动。`);
			} else if (scrotalFullness === 0) {
				r.push(`你舒适的阴囊让它们能巨大地垂挂在你的胯下。`);
			} else {
				r.push(`你的阴囊相当松弛，所以你的睾丸下垂着`);
				if (hasBothLegs(PC)) {
					r.push(`如果允许的话，在你的双膝之间。`);
				} else {
					r.push(`离你的躯干有些距离。`);
				}
			}
		} else if (PC.balls > 2) {
			if (scrotalFullness < -1) {
				r.push(`它们对你过小的阴囊来说太大了，阴囊被撑得紧绷不适地包裹着每个睾丸。`);
			} else if (scrotalFullness === -1) {
				r.push(`紧绷的阴囊将它们紧贴在你身上，使它们几乎无法活动。`);
			} else if (scrotalFullness === 0) {
				r.push(`They rest comfortably`);
				if (hasBothLegs(PC)) {
					r.push(`在你的${legs}之间，正是它们该在的位置。`);
				} else {
					r.push(`在你的躯干下方，正是它们该在的位置。`);
				}
			} else {
				r.push(`你的阴囊相当松弛，所以你的睾丸垂得很低`);
				if (hasBothLegs(PC)) {
					r.push(`between your ${legs}.`);
				} else {
					r.push(`from your torso.`);
				}
			}
		} else if (PC.balls > 1) {
			if (scrotalFullness < 0) {
				r.push(`它们被一个极小的阴囊紧紧裹住，只显出一个柔软的小凸起。`);
			} else if (scrotalFullness === 0) {
				r.push(`它们舒适地安放在一个柔软的小袋状阴囊中。`);
			} else {
				r.push(`由于你的阴囊松弛，它们看起来很正常，但要在其中找到它们有时会很困难。`);
			}
		} else {
			if (scrotalFullness === 0) {
				r.push(`连您的阴囊都几乎不存在了，已经萎缩成一小片柔软的皮肤。`);
			} else {
				r.push(`剩下的只是一个柔软、萎缩的小阴囊。`);
			}
		}
		return r.join(" ");
	}

	function internalBalls() {
		const r = [];

		if (!useConjunction) {
			r.push(`虽然看起来你没有睾丸，但你其实有`);
		}
		r.push(`<span class="orange">一对`);
		if (PC.balls === 1) {
			r.push(`tiny`);
		} else if (PC.balls > 2) {
			r.push(`large`);
		}
		if (!useConjunction) {
			r.push(`睾丸</span>隐藏在您的体内。`);
		} else {
			r.push(`internal testicles.</span>`);
		}
		if (virile && PC.geneMods.livestock === 1) {
			if (PC.geneMods.livestock === 1) {
				r.push(`得益于基因治疗，你的精液又浓又量大。`);
				if (PC.geneMods.aggressiveSperm === 1) {
					r.push(`而且要把它们全部射出来也真的很难。`);
					if (canGetPregnant(PC) && canImpreg(PC, PC) && (PC.mpreg === 1 || PC.vagina >= 0) && V.seePreg) {
						r.push(`你也得留意精液落在哪里；只要角度不对，你的肚子就可能开始因怀上自己的孩子而隆起。`);
					}
				}
			} else if (PC.geneMods.aggressiveSperm === 1) {
				r.push(`你的基因治疗降低了你精液的浓稠度，但它缓缓流过尿道时的那种量感令人陶醉。`);
				if (canGetPregnant(PC) && canImpreg(PC, PC) && (PC.mpreg === 1 || PC.vagina >= 0) && V.seePreg) {
					r.push(`不过你得留意射在哪里，因为只要一次失手，你的肚子就会开始因为怀上自己的孩子而鼓起来。`);
				}
			}
		}
		if (!virile) {
			if (PC.vasectomy === 1) {
				r.push(`它们目前没有连接任何东西，但如果你愿意，随时可以做输精管复通术。`);
			} else if (PC.ballType === "sterile") {
				r.push(`它们不育且无用，但至少还存在。`);
			} else if (PC.pubertyXY !== 1) {
				r.push(`他们还很不成熟，所以你实际上还没有产生精子。`);
			}
		} else if (V.geneticMappingUpgrade >= 1 && PC.genes === "XY" && V.seeDicksAffectsPregnancy === 0) {
			r.push(`你精子的分析显示，你有${PC.spermY}%的机会生出一个儿子。`);
		}

		return r.join(" ");
	}

	function vagina() {
		const r = [];
		// Make sure that .trueVirgin is cleared if ANYTHING ever restores virginity!

		if (PC.vagina === 0) {
			r.push(`<span class="lime">处女阴部</span>`);
		} else if (PC.vagina === 1) {
			r.push(`<span class="orange">紧致的阴道</span>`);
		} else if (PC.vagina === 2) {
			r.push(`<span class="orange">一个相当紧致的阴道</span>`);
		} else if (PC.vagina === 3) {
			r.push(`<span class="orange">一个相当松弛的阴道</span>`);
		} else if (PC.vagina === 4) {
			r.push(`<span class="red">一个非常松弛的阴道</span>`);
		} else if (PC.vagina >= 10) {
			r.push(`<span class="red">一个彻底毁坏的洞，曾经是阴道，</span>`);
		} else if (PC.vagina >= 5) {
			r.push(`<span class="red">一个令人尴尬地松弛、永久张开的阴道</span>`);
		}
		if (PC.labia === 0) {
			r.push(`with cute`);
		} else if (PC.labia === 1) {
			r.push(`with big puffy`);
		} else if (PC.labia === 2) {
			r.push(`with huge`);
		} else {
			r.push(`with huge dangling`);
		}
		if (V.seeRace === 1) {
			if (PC.geneticQuirks.albinism === 2) {
				if (!PC?.albinismOverride) { // remove me after a while
					V.PC.albinismOverride = makeAlbinismOverride(PC.race);
				}
				r.push(`${PC.albinismOverride.skin} 阴唇。`);
			} else if (PC.race === "white") {
				r.push(`pink pussylips.`);
			} else if (PC.race === "asian") {
				r.push(`深色的 ${PC.race} 阴唇。`);
			} else if (PC.race === "middle eastern") {
				r.push(`深色的 ${PC.race} 阴唇。`);
			} else if (PC.race === "latina") {
				r.push(`深色的 ${PC.race} 阴唇。`);
			} else if (PC.race === "black") {
				r.push(`深色的 ${PC.race} 阴唇。`);
			} else {
				r.push(`${PC.skin} pussylips.`);
			}
		} else {
			r.push(`${PC.skin} pussylips.`);
		}

		r.push(vaginaThoughts());

		if (PC.cervixImplant === 3) {
			r.push(`泵系统还取代了你的 `);
			if (PC.cervixImplantTarget === "all") {
				r.push(`宫颈，让阴道性交稳定地让你的身体更加淫荡。`);
			} else if (PC.cervixImplantTarget === "TnA") {
				r.push(`宫颈，让阴道性交稳定地给你一个沙漏形的身体。`);
			} else if (PC.cervixImplantTarget === "mombod") {
				r.push(`宫颈，允许阴道性交慢慢将你变成一个 MILF，而不需要婴儿。`);
			} else if (PC.cervixImplantTarget === "bottomHeavy") {
				r.push(`宫颈，允许阴道性交导致你的臀部和腹部增大。`);
			} else if (PC.cervixImplantTarget === "bellyImplant") {
				r.push(`宫颈，允许阴道性交以一种不太常规的方式稳定地使你的肚子隆起。`);
			} else if (PC.cervixImplantTarget === "boobsImplant") {
				r.push(`宫颈，允许阴道性交稳定地使你的乳房膨胀。`);
			} else if (PC.cervixImplantTarget === "buttImplant") {
				r.push(`宫颈，允许阴道性交稳定地给你一点更多的空间来推动。`);
			} else {
				r.push(`子宫颈。`);
			}
		} else if (PC.cervixImplant === 1) {
			r.push(`你有一个取代了子宫颈的特殊泵，它能把液体转化为惰性填充物。`);
			if (PC.cervixImplantTarget === "all") {
				r.push(`为了你的植入物，允许阴道性交逐渐让你的身体变得更加淫秽。`);
			} else if (PC.cervixImplantTarget === "TnA") {
				r.push(`为了你的乳房和臀部植入物，允许阴道性交将你变成一个性感炸弹。`);
			} else if (PC.cervixImplantTarget === "mombod") {
				r.push(`为了你的乳房和腹部植入物，允许阴道性交慢慢将你变成一个 MILF，而不需要婴儿。`);
			} else if (PC.cervixImplantTarget === "bottomHeavy") {
				r.push(`用于你的臀部和腹部植入物，让阴道性交慢慢将你丰满起来。`);
			} else if (PC.cervixImplantTarget === "bellyImplant") {
				r.push(`为了你的腹部植入物，允许阴道性交以一种不太传统的方式稳步膨胀你的腹部。`);
			} else if (PC.cervixImplantTarget === "boobsImplant") {
				r.push(`为了你的胸部植入物，每次阴道被精液填充时，都会导致一点胸部膨胀。`);
			} else if (PC.cervixImplantTarget === "buttImplant") {
				r.push(`为了你的臀部植入物，导致阴道性交会逐渐给你更多的缓冲，以便于插入。`);
			} else {
				r.push(`以扩容可填充植入物。`);
			}
		}
		if (PC.vaginaLube === 0) {
			if (isAroused) {
				r.push(`尽管你现在兴致正浓，却干得像骨头一样；`);
				if (PC.vagina > 0) {
					r.push(`如果你想被插入而不感到疼痛，就需要先润滑一下。`);
				} else if (PC.trueVirgin) {
					r.push(`你无法想象这样的性爱会令人愉快。`);
				} else {
					r.push(`若要让这件事值得，献出童贞前还需采取额外措施。`);
				}
			} else {
				r.push(`你完全不会湿润，即使被挑逗时`);
				if (PC.vagina > 0) {
					r.push(`因此若不使用人工润滑剂，插入会很不舒服。`);
				} else if (PC.trueVirgin) {
					r.push(`所以性爱对你来说似乎不会那么有趣。`);
				} else {
					r.push(`所以你实在不觉得自己近期会失去童贞。`);
				}
			}
		} else if (PC.vaginaLube === 1) { // only handles arousal, everything else is considered normal and not worth mentioning
			if (isAroused) {
				r.push(`它湿得滴水，正渴望着被抚摸。`);
			}
		} else {
			if (isAroused) {
				if (!isMovable(PC)) {
					r.push(`你和你的被褥`);
					if (canSmell(PC)) {
						r.push(`散发着阴道分泌物的气味`);
					} else {
						r.push(`被阴道分泌物浸透`);
					}
					r.push(`并有充分的理由；你自然会产生过量的女性精液，而你的兴奋感已将这种生产变成了圣经中的洪水。`);
				} else {
					if (canSmell(PC)) {
						r.push(`你身上散发着女性兴奋的气味，因为大量女性精液正从你的 ${legs} 流下；`);
					} else {
						r.push(`一滩女性体液在你身下的地面上汇聚；`);
					}
					r.push(`你天生会分泌过多润滑液，而燥热难耐只会让情况更加严重。`);
				}
			} else {
				r.push(`尽管没有被激起欲望，你已经非常湿润了。你自然会产生大量的女性润滑液，多到当你兴奋时，会变得难以控制。当你感到性欲时，房间里的每个人都会知道你是否想要他们。`);
			}
		}
		if (PC.belly >= 15000 && isPlayerFrigid()) {
			r.push(`你的肚子鼓胀得足以让别人难以绕过它去触碰你的阴蒂，迫使你不得不进行性行为或寻找其他方式来满足自己的需求。`);
		}
		if (PC.dick === 0) {
			r.push(urethralFluids());
		}

		return r.join(" ");
	}

	function vaginaThoughts() {
		const r = [];

		if (PC.newVag === 1) {
			r.push(`你的阴道已经被手术重建过；你不应该能再次将其拉伸开。`);
		} else if (PC.vagina === 0) {
			if (PC.counter.birthsTotal > 0 || PC.bellyPreg >= 1500) {
				if (PC.trueVirgin) {
					r.push(`考虑到你还是一位母亲${PC.bellyPreg >= 1500 ? "-to-be" : ""}，这相当了不起。`);
				} else {
					r.push(`鉴于你是一位母亲${PC.bellyPreg >= 1500 ? "-to-be" : ""}，有些人可能会质疑其有效性。`);
				}
			}
		} else if (PC.bodySwap > 0) {
			if (PC.vagina < 2) {
				r.push(`${PC.origBodyOwner} 至少好好照顾了你的新身体。`);
			}
		} else if (PC.counter.birthsTotal >= 100) {
			if (PC.vagina >= 5) {
				r.push(`你能说什么呢？你已经有<em>几个</em>孩子了。`);
			} else {
				r.push(`生了这么多孩子之后你居然还能保持一点紧致，真是相当令人佩服。`);
			}
		} else if (PC.counter.birthsTotal >= 10) {
			if (PC.vagina >= 4) {
				r.push(`以你生过的孩子数量来说，这也在所难免。`);
			} else {
				r.push(`它能承受这么多次分娩，真是个奇迹。`);
			}
		} else if (isPCCareerInCategory("escort") && PC.vagina >= 3 && PC.trueVirgin === 0) {
			r.push(`多年的卖淫生涯会让一个${girlP}变成这样。`);
		} else if (isPCCareerInCategory("servant") && PC.vagina >= 3 && PC.trueVirgin === 0) {
			r.push(`你的主人每天多次fuck你；他`);
			if (PC.counter.birthMaster > 0) {
				r.push(`和他的孩子${V.PC.counter.birthMaster > 1 ? "ren" : ""}有`);
			}
			r.push(`在你的阴户上造成了巨大的破坏。`);
		} else if (PC.counter.birthsTotal > 2 && PC.vagina >= 3) {
			r.push(`因为你的几个孩子，它被撑得有些松了。`);
		} else if (PC.counter.birthsTotal > 0 && PC.vagina.isBetween(1, 5)) {
			r.push(`它顺利经受住了分娩。`);
		} else if (PC.vagina >= 2) {
			r.push(`你可能在床上和${PC.vagina >= 4 ? "a little too much" : "some"}玩得很快乐。`);
		} else if (PC.vagina >= 1) {
			r.push(`你已经确保照顾好自己。`);
		}

		return r.join(" ");
	}

	function clit() {
		const r = [];

		if (PC.scrotum > 0 && PC.balls > 1) {
			r.push(`你的阴道无缝地融入到你的`);
			if (PC.dick > 0) {
				r.push(`阴囊，你的阴茎从你阴蒂所在的位置延伸出来。`);
			} else {
				r.push(`scrotum.`);
			}
		} else if (PC.dick > 0) {
			r.push(`由于你有阴茎，你没有阴蒂；你的阴道与它的基部无缝融合，它从你阴蒂所在的位置延伸出来。`);
		} else if (PC.scrotum > 0 && PC.balls > 0) {
			r.push(`你的阴道无缝地融入你微小的阴囊中，造成了一定的混淆，让人不清楚你到底有哪些部位。`);
		} else { // This can certainly be improved.
			if (PC.foreskin === 0) {
				if (PC.clit === 0) {
					r.push(`你的阴蒂一般，${isAroused ? "stiff with lust and" : "left"} 因为缺乏遮蔽物而暴露在外。`);
				} else if (PC.clit === 1) {
					r.push(`你有一个大${isAroused ? ", visibly hard" : ""}的阴蒂，由于缺乏阴蒂包皮，显得更加突出。`);
				} else if (PC.clit === 2) {
					if (isAroused) {
						r.push(`你巨大的、明显勃起的阴蒂暴露在外，因为你的阴蒂罩缺失了。它仅仅暴露在空气中就跳动不止；在这种状态下穿衣服是折磨人的。`);
					} else {
						r.push(`你有一个巨大的阴蒂，由于缺乏阴蒂包皮的遮盖，它暴露在外。很难不被一些简单的事情过度刺激，比如衣物摩擦它。`);
					}
				} else if (PC.clit === 3) {
					if (isAroused) {
						r.push(`你有一个巨大且自豪地勃起的阴蒂。`);
					} else {
						r.push(`你拥有一个巨大的阴蒂，几乎像一个假阴茎。`);
					}
					r.push(`它因为体积太大而失去了一些敏感度，所以带着它生活还算好应付一些。`);
				} else if (PC.clit === 4) {
					r.push(`你的阴蒂足够大，足以与平均的阴茎相媲美`);
					if (isAroused) {
						r.push(`并且，现在也像一个勃起的器官一样挺立着。虽然没有真正的勃起那么坚硬，但你仍然可以像真的那样使用它。`);
					} else {
						r.push(`并且能够勃起到足以允许插入。这是一项相当刺激的成就。`);
					}
				} else {
					r.push(`你的阴蒂巨大，比平均的阴茎还要大`);
					if (isAroused) {
						r.push(`而且，现在半硬。缺乏勃起组织意味着它永远无法完全勃起，但这不会阻止你充分利用它。`);
					} else {
						r.push(`并且能够勃起到足以允许插入的程度。它无法像阴茎那样坚硬，因为它缺乏勃起组织，但那种感觉是难以想象的。`);
					}
				}
			} else if (PC.foreskin === 1) {
				if (PC.clit === 0) {
					r.push(`你有一个普通的阴蒂，被${isAroused ? "stiff with lust and" : ""}的阴蒂包皮遮住了。`);
				} else if (PC.clit === 1) {
					r.push(`你有一个巨大的 ${isAroused ? ", visibly hard" : ""} 阴蒂。你的阴蒂包皮被拉得很薄，试图覆盖它。`);
				} else if (PC.clit === 2) {
					if (isAroused) {
						r.push(`你有一个巨大且明显勃起的阴蒂。`);
					} else {
						r.push(`你有一个巨大的阴蒂。`);
					}
					r.push(`你的兜帽太小，无法完全遮盖住它，你的大部分阴蒂总是暴露在外。`);
				} else if (PC.clit === 3) {
					if (isAroused) {
						r.push(`你有一个巨大且自豪地勃起的阴蒂。`);
					} else {
						r.push(`你拥有一个巨大的阴蒂，几乎像一个假阴茎。`);
					}
					r.push(`你的阴蒂套已经无法容纳它，滑回去了，使你的阴蒂一直暴露在外。`);
				} else if (PC.clit === 4) {
					r.push(`你的阴蒂足够大，足以与平均的阴茎相媲美`);
					if (isAroused) {
						r.push(`并且，现在也像一个勃起的器官一样挺立着。虽然没有真正的勃起那么坚硬，但你仍然可以像真的那样使用它。`);
					} else {
						r.push(`并且能够勃起到足以允许插入。这是一项相当刺激的成就。`);
					}
					r.push(`你的阴蒂套已经无法容纳它，滑回去了，使你的阴蒂一直暴露在外。`);
				} else {
					r.push(`你的阴蒂巨大，比平均的阴茎还要大`);
					if (isAroused) {
						r.push(`而且，现在半硬。缺乏勃起组织意味着它永远无法完全勃起，但这不会阻止你充分利用它。`);
					} else {
						r.push(`并且能够勃起到足以允许插入的程度。它无法像阴茎那样坚硬，因为它缺乏勃起组织，但那种感觉是难以想象的。`);
					}
					r.push(`你的阴蒂套已经无法容纳它，滑回去了，使你的阴蒂一直暴露在外。`);
				}
			} else if (PC.foreskin === 2) {
				if (PC.clit === 0) {
					r.push(`你有一个普通的阴蒂，${isAroused ? "stiff with lust but" : ""} 被一个大的阴蒂罩覆盖，使得刺激它变得困难。`);
				} else if (PC.clit === 1) {
					r.push(`你有一个巨大的${isAroused ? ", visibly hard" : ""} clit，被一个罩子覆盖着。`);
				} else if (PC.clit === 2) {
					if (isAroused) {
						r.push(`你有一个巨大且明显勃起的阴蒂。`);
					} else {
						r.push(`你有一个巨大的阴蒂。`);
					}
					r.push(`你的阴蒂包皮被拉得很薄，试图覆盖它。`);
				} else if (PC.clit === 3) {
					if (isAroused) {
						r.push(`你有一个巨大且自豪地勃起的阴蒂。`);
					} else {
						r.push(`你拥有一个巨大的阴蒂，几乎像一个假阴茎。`);
					}
					r.push(`你的兜帽太小，无法完全遮盖住它，你的大部分阴蒂总是暴露在外。`);
				} else if (PC.clit === 4) {
					r.push(`你的阴蒂足够大，足以与平均的阴茎相媲美`);
					if (isAroused) {
						r.push(`并且，现在也像一个勃起的器官一样挺立着。虽然没有真正的勃起那么坚硬，但你仍然可以像真的那样使用它。`);
					} else {
						r.push(`并且能够勃起到足以允许插入。这是一项相当刺激的成就。`);
					}
					r.push(`你的阴蒂套已经无法容纳它，滑回去了，使你的阴蒂一直暴露在外。`);
				} else {
					r.push(`你的阴蒂巨大，比平均的阴茎还要大`);
					if (isAroused) {
						r.push(`而且，现在半硬。缺乏勃起组织意味着它永远无法完全勃起，但这不会阻止你充分利用它。`);
					} else {
						r.push(`并且能够勃起到足以允许插入的程度。它无法像阴茎那样坚硬，因为它缺乏勃起组织，但那种感觉是难以想象的。`);
					}
					r.push(`你的阴蒂套已经无法容纳它，滑回去了，使你的阴蒂一直暴露在外。`);
				}
			} else if (PC.foreskin === 3) {
				if (PC.clit === 0) {
					r.push(`你的阴蒂一般，${isAroused ? "stiff with lust but" : ""} 被一个大而厚的阴蒂帽覆盖，使其难以刺激。`);
				} else if (PC.clit === 1) {
					r.push(`你有一个巨大的 ${isAroused ? ", visibly hard" : ""} 阴蒂，被厚厚的阴蒂包皮覆盖，使得刺激它变得困难。`);
				} else if (PC.clit === 2) {
					if (isAroused) {
						r.push(`你有一个巨大、明显勃起的`);
					} else {
						r.push(`You have a huge`);
					}
					r.push(`阴蒂完全被一个大兜帽覆盖。`);
				} else if (PC.clit === 3) {
					if (isAroused) {
						r.push(`你有一个巨大且自豪地勃起的阴蒂。`);
					} else {
						r.push(`你拥有一个巨大的阴蒂，几乎像一个假阴茎。`);
					}
					r.push(`一只大兜帽遮住了你的it${isAroused ? ", even in its current state" : ""}，只露出尖端。`);
				} else if (PC.clit === 4) {
					r.push(`你的阴蒂足够大，足以与平均的阴茎相媲美`);
					if (isAroused) {
						r.push(`并且，现在也像一个勃起的器官一样挺立着。虽然没有真正的勃起那么坚硬，但你仍然可以像真的那样使用它。`);
					} else {
						r.push(`并且能够勃起到足以允许插入。这是一项相当刺激的成就。`);
					}
					r.push(`即使你的大兜帽也无法完全遮住它，仍有超过一半露在外面。`);
				} else {
					r.push(`你的阴蒂巨大，比平均的阴茎还要大`);
					if (isAroused) {
						r.push(`而且，现在半硬。缺乏勃起组织意味着它永远无法完全勃起，但这不会阻止你充分利用它。`);
					} else {
						r.push(`并且能够勃起到足以允许插入的程度。它无法像阴茎那样坚硬，因为它缺乏勃起组织，但那种感觉是难以想象的。`);
					}
					r.push(`你的大阴蒂套无法容纳它，滑回去了，使你的阴蒂一直暴露在外。`);
				}
			} else {
				if (PC.clit === 0) {
					r.push(`你的阴蒂一般，${isAroused ? "stiff with lust but" : ""} 被一个大而厚的阴蒂帽覆盖，使其难以刺激。`);
				} else if (PC.clit === 1) {
					r.push(`你有一个巨大的 ${isAroused ? ", visibly hard" : ""} 阴蒂，被厚厚的阴蒂包皮覆盖，使得刺激它变得困难。`);
				} else if (PC.clit === 2) {
					if (isAroused) {
						r.push(`你有一个巨大且明显勃起的阴蒂。`);
					} else {
						r.push(`你有一个巨大的阴蒂。`);
					}
					r.push(`然而，覆盖着它的大而厚的包皮使任何刺激都变得困难。`);
				} else if (PC.clit === 3) {
					if (isAroused) {
						r.push(`你有一个巨大且自豪地勃起的阴蒂。`);
					} else {
						r.push(`你拥有一个巨大的阴蒂，几乎像一个假阴茎。`);
					}
					r.push(`与它尺寸相配的是覆盖其上的厚兜帽。`);
				} else if (PC.clit === 4) {
					r.push(`你的阴蒂足够大，足以与平均的阴茎相媲美`);
					if (isAroused) {
						r.push(`并且，现在也像一个勃起的器官一样挺立着。虽然没有真正的勃起那么坚硬，但你仍然可以像真的那样使用它。`);
					} else {
						r.push(`并且能够勃起到足以允许插入。这是一项相当刺激的成就。`);
					}
					r.push(`覆盖其一半以上的巨大阴囊只会增强其类似阴茎的外观。`);
				} else {
					r.push(`你的阴蒂巨大，比平均的阴茎还要大`);
					if (isAroused) {
						r.push(`而且，现在半硬。缺乏勃起组织意味着它永远无法完全勃起，但这不会阻止你充分利用它。`);
					} else {
						r.push(`并且能够勃起到足以允许插入的程度。它无法像阴茎那样坚硬，因为它缺乏勃起组织，但那种感觉是难以想象的。`);
					}
					r.push(`即使你的大兜帽也无法完全遮住它，仍有超过一半露在外面。`);
				}
			}
		}

		return r.join(" ");
	}

	function surgicalNull() {
		const r = [];

		r.push(`什么都没有；<span class="orange">你是手术无性者。</span>`);
		r.push(urethralFluids());

		return r.join(" ");
	}

	function urethralFluids() {
		const r = [];
		const ballSize = (
			PC.balls > 2 ? "cramped"
				: PC.balls === 1 ? "tiny"
					: ""
		);

		// arousal
		if (isAroused && PC.prostate > 0) {
			if (PC.dick > 0) {
				if (foreskinRatio <= 0) {
					if (canAchieveErection(PC)) {
						r.push(`一串精液从你阴茎的尖端垂下来。`);
					} else if (PC.dick >= 30) {
						r.push(`当你抽动时，一缕前列腺液从你的龟头处拖出。`);
					} else {
						r.push(`一串精液从你阴茎的末端垂下来。`);
					}
				} else {
					r.push(`你能感觉到自己的前液涂抹在过长包皮的内侧。`);
				}
			} else if (PC.vagina >= 0 && PC.scrotum === 0) {
				r.push(`一股前列腺液正从你的尿道流出，并且`);
				if (PC.vaginaLube > 0) {
					r.push(`混合到你的阴道分泌物中。`);
				} else {
					r.push(`为你的阴部提供一点湿润，不过。`);
				}
			} else {
				r.push(`一滴前液正聚积在你的尿道口。`);
			}
		}
		// squirting
		if (PC.dick === 0 && (PC.prostate > 0 || PC.balls > 0)) {
			if (PC.vagina === -1 || PC.scrotum > 0) {
				r.push(`这个洞平时几乎看不见，所以`);
				if (PC.prostate > 2 || cumTotal >= 1) {
					r.push(`当你高潮时从它里面喷出大量精液，这对新伴侣来说绝对令人震惊。`);
				} else if (PC.balls > 0 && virile) {
					r.push(`当你高潮并从它射出精液时，对新伴侣来说相当令人惊讶。`);
				} else if (PC.prostate > 0) {
					r.push(`对新伴侣来说，当你高潮并射出液体时会相当令人惊讶。`);
				}
			} else {
				r.push(`Since you have`);
				if (PC.prostate > 0 && PC.balls > 0) {
					r.push(`一个连接到你的尿道、功能正常的前列腺，以及<span class="orange">一对与之配套的${ballSize}体内睾丸</span>，你`);
					if (PC.prostate > 2 || cumTotal >= 1) {
						r.push(`每次射精时，都要用${virile ? "semen and " : ""}的性液体浸透你自己和周围的一切。`);
					} else {
						r.push(`每次高潮时都会喷出大量液体 ${virile ? "and semen " : ""}。`);
					}
				} else if (PC.balls > 0) {
					if (cumTotal >= 1) {
						r.push(`<span class="orange">个过度生产的 ${ballSize} 内部睾丸 </span> 连接到你的尿道，每次你射精时都会释放出大量 ${virile ? "semen" : "ejaculate"}。`);
					} else {
						r.push(`<span class="orange">一对 ${ballSize} 内部睾丸</span> 连接到你的尿道，每次高潮时你都会射出一点 ${virile ? "semen" : "ejaculate"}。`);
					}
				} else if (PC.prostate > 0) {
					r.push(`一个连接在你尿道上的功能性前列腺，你`);
					if (PC.prostate > 2) {
						r.push(`每次射精时，让自己和周围环境都浸透性液体。`);
					} else {
						r.push(`当你高潮时大量喷射液体。`);
					}
				}
			}
			if ((PC.dick === 0 || PC.genes !== "XY") && PC.prostate > 0 && PC.preg > 0 && PC.preg > PC.pregData.normalBirth * .75) {
				r.push(`你的前列腺持续受到你先进妊娠的压迫，迫使你频繁经历极度的兴奋。`);
			}
			if (PC.balls > 0) {
				if (!virile) {
					r.push(`这种液体没有生育力`);
					if (PC.vasectomy === 1) {
						r.push(`既然你已经做了输精管结扎术。`);
					} else if (PC.ballType === "sterile") {
						r.push(`既然你不育。`);
					} else if (PC.pubertyXY !== 1) {
						r.push(`还未，但终有一天会。`);
					}
				} else if (V.geneticMappingUpgrade >= 1 && PC.genes === "XY" && V.seeDicksAffectsPregnancy === 0) {
					r.push(`对混合在这液体中的精子进行分析后发现，你有${PC.spermY}%的机会生下一个儿子。`);
				}
				if (virile && PC.geneMods.aggressiveSperm === 1 && canGetPregnant(PC) && canFemImpreg(PC, PC) && (PC.mpreg === 1 || PC.vagina >= 0)) {
					r.push(`你的基因治疗大大提高了你的精子存活率，而由于你不会在射精时将精子投射到身体之外，`);
					if (PC.mpreg === 1) {
						r.push(`很可能会有一部分进入你的肛门。`);
					} else {
						r.push(`其中一些总会流进你的阴户`);
					}
					if (V.seePreg) {
						r.push(`你需要使用避孕措施，否则你不断的自我播种会让你怀孕。`);
					}
				}
			}
		}

		return r.join(" ");
	}

	r.push(pubicMound());
	if (PC.dick === 0 && PC.vagina === -1 && PC.scrotum === 0) {
		r.push(surgicalNull());
	}
	if (PC.dick > 0) {
		r.push(penis());
	}
	if (PC.scrotum > 0) {
		r.push(balls());
	} else if (PC.dick > 0 && PC.balls > 0) { //  && PC.vagina === -1 internal balls + dick
		r.push(internalBalls());
	} else if (PC.dick > 0 && PC.vagina === -1) {
		if (!useConjunction) {
			r.push(`你完全没有睾丸。`);
		} else {
			r.push(`no testicles.`);
		}
	}
	if (PC.dick > 0 || PC.scrotum > 0) {
		r.push(urethralFluids());
		if (PC.vagina >= 0) {
			r.push(`Tucked away beneath`);
			if (PC.dick > 0 && PC.scrotum > 0) {
				r.push(`them, you have`);
			} else if (PC.dick > 0 && PC.balls > 0) {
				r.push(`你的阴茎，你有`);
			} else {
				r.push(`it, you have`);
			}
		}
	}
	if (PC.vagina >= 0) {
		r.push(vagina());
		r.push(clit());
	}

	if (PC.ovaries === 1) {
		if (!hasAnyArms(PC)){
			r.push(`你把注意力集中到自己的子宫上；`);
		} else if (PC.belly >= 5000) {
			if (PC.bellyPreg >= 2000) {
				r.push(`你用你的${hands}抚过自己明显隆起的腹部；`);
			} else {
				r.push(`你让${hands}在自己的腹部上游走，最后停在子宫上方；`);
			}
		} else if (PC.weight > 30) {
			r.push(`你把手埋进柔软的腹部，停在子宫上方；`);
		} else {
			r.push(`你把手放在自己的腹部；`);
		}
		if (PC.wombImplant === "restraint") {
			r.push(`这是相对正常的<span class="pink">女性生殖道</span>，经过了强化，以更好地支撑大`);
			if (PC.belly >= 400000) {
				r.push(`怀孕，就像你这样的，但最近它开始让人感到束缚，几乎像是勒住了你的子宫。`);
			} else if (PC.bellyPreg >= 150000) {
				r.push(`pregnancies like yours.`);
			} else {
				r.push(`pregnancies.`);
			}
		} else {
			r.push(`你拥有一个${PC.ovaImplant !== 0 && PC.vagina >= 0 ? "relatively" : ""}正常的<span class="pink">女性生殖道。</span>`);
		}
		if (PC.vagina === -1) {
			r.push(`你没有阴道，这意味着你只能通过手术生育孩子。`);
		} else if (V.menstruation && PC.fertKnown && PC.pubertyXX) {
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
				r.push(`你的身体此时只是在浪费卵子；除非你让子宫发挥作用，否则更年期会在你意识到之前降临。`);
			} else if (PC.preg > 0 && PC.pregKnown && V.dangerousPregnancy === 1) {
				r.push(`根据数据，你不可能提前分娩。`);
			}
		}
		if ((V.PC.ovaries > 0 || V.PC.mpreg > 0) && V.PC.ovaryAge < 0) { // impossible for now
			r.push(`你的卵巢已被替换为经过基因改造的克隆体，它们会在你的一生中持续产生新的卵子。`);
		}
		if (PC.ovaImplant !== 0) {
			if (PC.wombImplant === "restraint") {
				r.push(`你的卵巢也被改造过；`);
			} else {
				r.push(`你的卵巢已被改造；`);
			}
			switch (PC.ovaImplant) {
				case "fertility":
					r.push(`植入了一对植入体，可增加排卵时释放的卵子数量。`);
					break;
				case "sympathy":
					r.push(`它们身上连接着一对联动植入体，使得一侧释放卵子时另一侧也会同时释放。`);
					break;
				case "asexual":
					r.push(`它们中的一个已经被替换为一个自动受精你释放的任何卵子的人造精囊。`);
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
};
