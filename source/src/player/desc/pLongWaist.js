App.Desc.Player.waist = function(PC = V.PC) {
	const r = [];
	const {girlP, womanP} = getPronouns(PC).appendSuffix("P");
	const belly = bellyAdjective(PC);
	const lewdly = (PC.physicalAge > 12) ? "lewdly" : "vulgarly"; // avoids overuse of lewdly
	const womanly = PC.physicalAge <= 20 ? "girlish" : "womanly";
	const manly = PC.physicalAge <= 20 ? "boyish" : "manly";
	const overCapacity = (PC.belly > PC.pregAdaptation * 1000);

	if (perceivedGender(PC) < 0) { // male
		if (PC.waist > 95) {
			r.push(`一个<span class="pink">宽阔、${manly}的腰，</span>与你的男子气概相称，`);
			if (PC.weight > 30) {
				r.push(`看起来你大部分体重都堆积在那里。`);
			} else if (PC.weight < -30) {
				r.push(`尽管你非常瘦。`);
			} else {
				r.push(r.pop() + `.`);
			}
			r.push(wideWaistBelly(300000));
		} else if (PC.waist > 40) {
			r.push(`一个<span class="pink">宽阔的${manly}腰</span>`);
			if (PC.weight > 30) {
				r.push(`由于你的体重，看起来比实际更宽。`);
			} else if (PC.weight < -30) {
				r.push(`尽管你身材纤细。`);
			} else {
				r.push(`契合你男子气概的。`);
			}
			r.push(wideWaistBelly(150000));
		} else if (PC.waist > 10) {
			r.push(`<span class="pink">${manly}的腰</span>`);
			if (PC.weight > 30) {
				r.push(`这让你在额外赘肉的情况下仍拥有真正男性化的身材。`);
			} else if (PC.weight < -30) {
				r.push(`由于体重过低，有变成 ${womanly} 的风险。`);
			} else {
				r.push(r.pop() + `.`);
			}
			r.push(normalWaistBelly());
		} else if (PC.waist >= -10) {
			r.push(`an androgynous waist`);
			if (PC.weight > 30) {
				r.push(`看起来至少因你的体重而${manly}稍微丰满了一些。`);
			} else if (PC.weight < -30) {
				r.push(`让你因为这么瘦而看起来有点${womanly}。`);
			} else {
				r.push(r.pop() + `.`);
			}
			r.push(normalWaistBelly());
		} else if (PC.waist >= -40) {
			r.push(`一副<span class="red">不雅的女性化腰身</span>`);
			if (PC.weight > 30) {
				r.push(`尽管你多了一些赘肉，仍能给你${womanly}的身材。`);
			} else if (PC.weight < -30) {
				r.push(`这凸显出你是多么瘦削和 ${womanly}。`);
			} else {
				r.push(r.pop() + `.`);
			}
			r.push(normalWaistBelly());
		} else if (PC.waist >= -95) {
			r.push(`一段<span class="red">不合身、蜂腰般的腰身</span>，让你感到一种不舒服的${womanly}`);
			if (PC.weight > 30) {
				r.push(`因你额外的体重而显得臃肿的身材。`);
			} else if (PC.weight < -30) {
				r.push(`凸显出你有多瘦的身形。`);
			} else {
				r.push(`figure.`);
			}
			if (PC.belly >= 5000) {
				r.push(`然而，你肚子这么大，`);
				if (PC.belly >= 450000) {
					r.push(narrowWaistLargeBelly());
				} else if (PC.belly >= 80000) {
					r.push(`你的${belly}肚子从后面${lewdly}可见。`);
				} else if (PC.belly >= 5000) {
					r.push(`你身后的任何人都能看到你${belly}肚子的边缘从你身侧探出来。`);
				}
			}
		} else {
			r.push(`一个<span class="red">细得荒谬、说实话令人不安的腰</span>，让你显得卡通般地${womanly}`);
			if (PC.weight > 30) {
				r.push(`身材因你额外的体重而显得更加滑稽可笑。`);
			} else if (PC.weight < -30) {
				r.push(`由于你如此瘦弱，身材显得更加可笑。`);
			} else {
				r.push(`figure.`);
			}
			if (PC.belly >= 2000) {
				r.push(`然而，你肚子这么大，`);
				if (PC.belly >= 450000) {
					r.push(narrowWaistLargeBelly());
				} else if (PC.belly >= 15000) {
					r.push(`你的${belly}肚子从后面非常明显。`);
				} else if (PC.belly >= 5000) {
					r.push(`你的${belly}肚子从后面${lewdly}可见。`);
				} else if (PC.belly >= 2000) {
					r.push(`你身后的任何人都能看到你${belly}肚子的边缘从你身侧探出来。`);
				}
			}
		}
	} else if (perceivedGender(PC) > 0) { // female
		if (PC.waist > 95) {
			r.push(`一个<span class="red">过于男性化的腰</span>，彻底毁了你的`);
			if (PC.weight > 30) {
				r.push(`身形，并使你看起来比实际更胖。`);
			} else if (PC.weight < -30) {
				r.push(`尽管瘦削，仍显身材。`);
			} else {
				r.push(`feminine figure.`);
			}
			r.push(wideWaistBelly(300000));
		} else if (PC.waist > 40) {
			r.push(`一个<span class="red">宽阔的腰</span>，让你看起来`);
			if (PC.weight > 30) {
				r.push(`男性化，比真实的你更胖。`);
			} else if (PC.weight < -30) {
				r.push(`尽管你身形纤细，却颇有男子气概。`);
			} else {
				r.push(`rather mannish.`);
			}
			r.push(wideWaistBelly(150000));
		} else if (PC.waist > 10) {
			r.push(`一个 <span class="red">不迷人的腰</span>，破坏了你女性化的`);
			if (PC.weight > 30) {
				r.push(`身形，并凸显了你的体重。`);
			} else if (PC.weight < -30) {
				r.push(`尽管瘦削，仍显身材。`);
			} else {
				r.push(`figure.`);
			}
			r.push(normalWaistBelly());
		} else if (PC.waist >= -10) {
			r.push(`对一位……而言普通的腰围`);
			if (PC.physicalAge <= 25) {
				r.push(`${girlP}`);
			} else {
				r.push(`${womanP}`);
			}
			r.push(`your age`);
			if (PC.weight > 30) {
				r.push(r.pop() + `, 虽然你看起来比实际体重稍重一些。`);
			} else if (PC.weight < -30) {
				r.push(r.pop() + `, 虽然看起来比实际体型稍窄一些。`);
			} else {
				r.push(r.pop() + `.`);
			}
			r.push(normalWaistBelly());
		} else if (PC.waist >= -40) {
			r.push(`可爱的<span class="pink">女性腰肢</span>`);
			if (PC.weight > 30) {
				r.push(`尽管你多了一些赘肉，仍能给你${womanly}的身材。`);
			} else if (PC.weight < -30) {
				r.push(`这更凸显出你有多么瘦弱。`);
			} else {
				r.push(r.pop() + `.`);
			}
			r.push(normalWaistBelly());
		} else if (PC.waist >= -95) {
			r.push(`一段 <span class="pink">蜂腰</span>，赋予你迷人的沙漏曲线`);
			if (PC.weight > 30) {
				r.push(`因你额外的体重而显得臃肿的身材。`);
			} else if (PC.weight < -30) {
				r.push(`凸显出你有多瘦的身形。`);
			} else {
				r.push(`figure.`);
			}
			if (PC.belly >= 5000) {
				r.push(`然而，你肚子这么大，`);
				if (PC.belly >= 450000) {
					r.push(narrowWaistLargeBelly());
				} else if (PC.belly >= 80000) {
					r.push(`你的${belly}肚子从后面${lewdly}可见。`);
				} else if (PC.belly >= 5000) {
					r.push(`你身后的任何人都能看到你${belly}肚子的边缘从你身侧探出来。`);
				}
			}
		} else {
			r.push(`一个<span class="pink">细得离谱的腰</span>，让你拥有卡通般的沙漏身材`);
			if (PC.weight > 30) {
				r.push(`身材因你额外的体重而显得更加滑稽可笑。`);
			} else if (PC.weight < -30) {
				r.push(`由于你如此瘦弱，身材显得更加可笑。`);
			} else {
				r.push(`figure.`);
			}
			if (PC.belly >= 2000) {
				r.push(`然而，你肚子这么大，`);
				if (PC.belly >= 450000) {
					r.push(narrowWaistLargeBelly());
				} else if (PC.belly >= 15000) {
					r.push(`你的${belly}肚子从后面非常明显。`);
				} else if (PC.belly >= 5000) {
					r.push(`你的${belly}肚子从后面${lewdly}可见。`);
				} else if (PC.belly >= 2000) {
					r.push(`你身后的任何人都能看到你${belly}肚子的边缘从你身侧探出来。`);
				}
			}
		}
	} else { // androgynous (not supported yet)
		if (PC.waist > 95) {
			r.push(`一个<span class="red">过于男性化的腰</span>，彻底毁了你的`);
			if (PC.weight > 30) {
				r.push(`身形，并使你看起来比实际更胖。`);
			} else if (PC.weight < -30) {
				r.push(`尽管瘦削，仍显身材。`);
			} else {
				r.push(`androgynous figure.`);
			}
			r.push(wideWaistBelly(300000));
		} else if (PC.waist > 40) {
			r.push(`一个<span class="red">宽阔的腰</span>，让你看起来`);
			if (PC.weight > 30) {
				r.push(`男性化，比真实的你更胖。`);
			} else if (PC.weight < -30) {
				r.push(`尽管你身形纤细，却颇有男子气概。`);
			} else {
				r.push(`rather mannish.`);
			}
			r.push(wideWaistBelly(150000));
		} else if (PC.waist > 10) {
			r.push(`一个<span class="orange">${manly}的腰</span>，破坏了你中性化的`);
			if (PC.weight > 30) {
				r.push(`身形，并凸显了你的体重。`);
			} else if (PC.weight < -30) {
				r.push(`尽管瘦削，仍显身材。`);
			} else {
				r.push(`figure.`);
			}
			r.push(normalWaistBelly());
		} else if (PC.waist >= -10) {
			r.push(`一个<span class="pink">中性化的腰身</span>`);
			if (PC.weight > 30) {
				r.push(`垫着一层柔软的肉。`);
			} else if (PC.weight < -30) {
				r.push(`这更凸显出你有多么瘦弱。`);
			} else {
				r.push(r.pop() + `.`);
			}
			r.push(normalWaistBelly());
		} else if (PC.waist >= -40) {
			r.push(`可爱的<span class="orange">女性腰肢</span>`);
			if (PC.weight > 30) {
				r.push(`在你多了一些赘肉的情况下，仍能给你${womanly}的身材。`);
			} else if (PC.weight < -30) {
				r.push(`这更凸显出你有多么瘦弱。`);
			} else {
				r.push(r.pop() + `.`);
			}
			r.push(normalWaistBelly());
		} else if (PC.waist >= -95) {
			r.push(`一段 <span class="red">蜂腰</span>，让你显得过于 ${womanly}`);
			if (PC.weight > 30) {
				r.push(`因你额外的体重而显得臃肿的身材。`);
			} else if (PC.weight < -30) {
				r.push(`凸显出你有多瘦的身形。`);
			} else {
				r.push(`figure.`);
			}
			if (PC.belly >= 5000) {
				r.push(`然而，你肚子这么大，`);
				if (PC.belly >= 450000) {
					r.push(narrowWaistLargeBelly());
				} else if (PC.belly >= 80000) {
					r.push(`你的${belly}肚子从后面${lewdly}可见。`);
				} else if (PC.belly >= 5000) {
					r.push(`你身后的任何人都能看到你${belly}肚子的边缘从你身侧探出来。`);
				}
			}
		} else {
			r.push(`一<span class="red">细得离谱的腰</span>，让你显得卡通般地${womanly}`);
			if (PC.weight > 30) {
				r.push(`身材因你额外的体重而显得更加滑稽可笑。`);
			} else if (PC.weight < -30) {
				r.push(`由于你如此瘦弱，身材显得更加可笑。`);
			} else {
				r.push(`figure.`);
			}
			if (PC.belly >= 2000) {
				r.push(`然而，你肚子这么大，`);
				if (PC.belly >= 450000) {
					r.push(narrowWaistLargeBelly());
				} else if (PC.belly >= 15000) {
					r.push(`你的${belly}肚子从后面非常明显。`);
				} else if (PC.belly >= 5000) {
					r.push(`你的${belly}肚子从后面${lewdly}可见。`);
				} else if (PC.belly >= 2000) {
					r.push(`你身后的任何人都能看到你${belly}肚子的边缘从你身侧探出来。`);
				}
			}
		}
	}

	function wideWaistBelly(thresh) {
		const r = [];

		if (PC.belly >= thresh) {
			r.push(`然而，你肚子这么大，`);
			if (PC.belly >= 750000) {
				if (overCapacity) {
					r.push(`你原本的腰线从背后几乎看不出来了；你那${belly}的肚子随着它填满你的身体而可怕地向外鼓起。`);
				} else {
					r.push(`你的${belly}肚子从后面非常明显。`);
					r.push(pregAdaptedWaist());
				}
			} else if (PC.belly >= 600000) {
				if (overCapacity) {
					r.push(`你原本的腰线只能从背后看到；你的${belly}肚子${lewdly}向外鼓出超过两侧，使腰线变形。`);
				} else {
					r.push(`你的${belly}肚子从后面清晰可见。`);
					r.push(pregAdaptedWaist());
				}
			} else if (PC.belly >= 450000) {
				if (overCapacity) {
					r.push(`你原本的腰线只能从背后看到；你的${belly}肚子${lewdly}向外延伸超过两侧，使腰线变形。`);
				} else {
					r.push(`你的${belly}肚子从后面也看得见。`);
					r.push(pregAdaptedWaist());
				}
			} else {
				r.push(`你的${belly}腹部${lewdly}从背后依然可见。`);
			}
		}
		return r.join(" ");
	}

	function normalWaistBelly() {
		const r = [];

		if (PC.belly >= 10000) {
			r.push(`然而，你肚子这么大，`);
			if (PC.belly >= 750000) {
				if (overCapacity) {
					r.push(`你原本的腰线从背后几乎看不出来了；你那${belly}的肚子随着它填满你的身体而可怕地向外鼓起。`);
				} else {
					r.push(`你的${belly}肚子从后面非常明显。`);
					r.push(pregAdaptedWaist());
				}
			} else if (PC.belly >= 600000) {
				if (overCapacity) {
					r.push(`你原本的腰线只能从背后看到；你的${belly}肚子${lewdly}向外鼓出超过两侧，使腰线变形。`);
				} else {
					r.push(`你的${belly}肚子从后面清晰可见。`);
					r.push(pregAdaptedWaist());
				}
			} else if (PC.belly >= 450000) {
				if (overCapacity) {
					r.push(`你原本的腰线只能从背后看到；你的${belly}肚子${lewdly}向外延伸超过两侧，使腰线变形。`);
				} else {
					r.push(`你的${belly}肚子从后面也看得见。`);
					r.push(pregAdaptedWaist());
				}
			} else if (PC.belly >= 200000) {
				r.push(`你的${belly}腹部${lewdly}从背后依然可见。`);
			} else {
				r.push(`你身后的任何人都能看到你${belly}肚子的边缘从你身侧探出来。`);
			}
		}
		return r.join(" ");
	}

	function narrowWaistLargeBelly() {
		const r = [];

		if (PC.belly >= 750000) {
			if (overCapacity) {
				r.push(`你原本的腰线只有从背后才看得见；你的${belly}肚子怪异地把它撑开，在纤细的腰间鼓出，并继续向前延伸`);
				if (PC.belly >= 1000000) {
					r.push(`quite the distance`);
				} else {
					r.push(`over half a`);
					if (V.showInches === 2) {
						r.push(`yard`);
					} else {
						r.push(`meter`);
					}
				}
				r.push(`离你的身体两侧更远。`);
			} else {
				if (PC.belly >= 1000000) {
					r.push(`一个真正荒谬的数量`);
				} else {
					r.push(`over half a`);
					if (V.showInches === 2) {
						r.push(`yard`);
					} else {
						r.push(`meter`);
					}
				}
				r.push(`腹部在你狭窄的背部两侧可见。`);
				r.push(pregAdaptedWaist());
			}
		} else if (PC.belly >= 600000) {
			if (overCapacity) {
				r.push(`你原本的腰线只能从背后看见；你的 ${belly} 肚子 ${lewdly} 在越过纤细腰肢向外鼓出时扭曲了它，一直向前延伸了将近半`);
				if (V.showInches === 2) {
					r.push(`yard`);
				} else {
					r.push(`meter`);
				}
				r.push(`in both directions.`);
			} else {
				r.push(`nearly half a`);
				if (V.showInches === 2) {
					r.push(`yard`);
				} else {
					r.push(`meter`);
				}
				r.push(`在你纤细的腰肢周围，能看到你${belly}腹部的两侧。`);
				r.push(pregAdaptedWaist());
			}
		} else {
			if (overCapacity) {
				r.push(`你原本的腰线只能从背后看到；你的${belly}肚子${lewdly}向外延伸超过两侧，使腰线变形。`);
			} else {
				r.push(`你的${belly}肚子从后面非常明显。`);
				r.push(pregAdaptedWaist());
			}
		}
		return r.join(" ");
	}

	function pregAdaptedWaist() {
		return `幸运的是，你的身体对怀孕的适应程度如此 ${lewdly}，以至于它向前承托得足以保持你腰线的形状。`;
	}

	return r.join(" ");
};
