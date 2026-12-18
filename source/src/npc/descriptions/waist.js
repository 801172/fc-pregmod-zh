/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.waist = function(slave) {
	/**
	 * @type {Array<string>}
	 */
	const r = [];
	const {
		he, him, his, girl, He, His, woman
	} = getPronouns(slave);

	let belly;
	if (slave.belly >= 1500) {
		belly = bellyAdjective(slave);
	}

	r.push(`${He} has`);
	if (slave.waist > 95) {
		r.push(`一个严重<span class="red">男性化的腰</span>，毁了${his}`);
		if (slave.weight > 30) {
			r.push(`身形并极大地夸张了${he}有多胖。`);
		} else if (slave.weight < -30) {
			r.push(`尽管${he}如此纤瘦，身材依旧出众。`);
		} else {
			r.push(`figure.`);
		}
		if (slave.belly >= 1500) {
			if (slave.belly < 300000) {
				r.push(`${His} ${belly}的肚子被${his}粗厚的腰遮住。`);
			} else if (slave.belly < 450000) {
				r.push(`${His} ${belly}的肚子能在${his}厚实的腰部周围看到。`);
			} else if (slave.belly < 600000) {
				r.push(`${His} ${belly} 的肚子在 ${his} 粗厚的腰围周围清晰可见。`);
				if (slave.preg > 3) {
					if (slave.belly > (slave.pregAdaptation * 1000)) {
						r.push(`${His} 的腰被 ${his} 拥挤的子宫撑得比平时更宽，子宫正寻找更多空间，使得 ${his} 原本的腰线只能从背后看见。`);
					} else {
						r.push(`然而，${his}的身体如此适应怀孕，以至于${his}子宫前倾得足以保持${his}腰线的形状。`);
					}
				}
			} else if (slave.belly < 750000) {
				r.push(`${His} ${belly} 的腹部淫靡地鼓胀在${his}粗厚的腰部周围。`);
				if (slave.preg > 3) {
					if (slave.belly > (slave.pregAdaptation * 1000)) {
						r.push(`${His}的腰被${his}过度膨胀的子宫撑得极大，子宫拼命寻找更多空间，从背后才勉强看得见${his}原本的腰线。`);
					} else {
						r.push(`然而，${his}的身体如此适应怀孕，以至于${his}子宫前倾得足以保持${his}腰线的形状。`);
					}
				}
			} else {
				r.push(`${His} ${belly}的肚子在${his}粗厚的腰间怪异凸出。`);
				if (slave.preg > 3) {
					if (slave.belly > (slave.pregAdaptation * 1000)) {
						r.push(`${His}的腰部被${his}为了给${his}的孩子们腾出更多空间而孤注一掷撑爆的子宫可怕地撑大，从后面几乎看不到${his}原本的腰线。`);
					} else {
						r.push(`然而，${his}的身体如此适应怀孕，以至于${his}子宫前倾得足以保持${his}腰线的形状。`);
					}
				}
			}
		}
	} else if (slave.waist > 40) {
		r.push(`一个宽阔、<span class="red">难看的腰</span>，让${him}看起来`);
		if (slave.weight > 30) {
			r.push(`男性化，并夸大了 ${he} 有多胖。`);
		} else if (slave.weight < -30) {
			r.push(`尽管${he}很瘦，却颇有男子气概。`);
		} else {
			r.push(`mannish.`);
		}
		if (slave.belly >= 1500) {
			if (slave.belly < 150000) {
				r.push(`${His} ${belly}的肚子被${his}粗壮的腰遮住。`);
			} else if (slave.belly < 450000) {
				r.push(`${His} ${belly}的肚子能在${his}粗壮的腰部周围看到。`);
			} else if (slave.belly < 600000) {
				r.push(`${His} ${belly} 的肚子在 ${his} 粗圆的腰围周围清晰可见。`);
				if (slave.preg > 3) {
					if (slave.belly > (slave.pregAdaptation * 1000)) {
						r.push(`${His} 的腰被 ${his} 拥挤的子宫撑得比平时更宽，子宫正寻找更多空间，使得 ${his} 原本的腰线只能从背后看见。`);
					} else {
						r.push(`然而，${his}的身体如此适应怀孕，以至于${his}子宫前倾得足以保持${his}腰线的形状。`);
					}
				}
			} else if (slave.belly < 750000) {
				r.push(`${His} ${belly} 的腹部淫靡地鼓胀在${his}粗圆的腰部周围。`);
				if (slave.preg > 3) {
					if (slave.belly > (slave.pregAdaptation * 1000)) {
						r.push(`${His}的腰被${his}过度膨胀的子宫撑得极大，子宫拼命寻找更多空间，从背后才勉强看得见${his}原本的腰线。`);
					} else {
						r.push(`然而，${his}的身体如此适应怀孕，以至于${his}子宫前倾得足以保持${his}腰线的形状。`);
					}
				}
			} else {
				r.push(`${His} ${belly}的肚子在${his}粗壮的腰间怪异凸出。`);
				if (slave.preg > 3) {
					if (slave.belly > (slave.pregAdaptation * 1000)) {
						r.push(`${His}的腰部被${his}为了给${his}的孩子们腾出更多空间而孤注一掷撑爆的子宫可怕地撑大，从后面几乎看不到${his}原本的腰线。`);
					} else {
						r.push(`然而，${his}的身体如此适应怀孕，以至于${his}子宫前倾得足以保持${his}腰线的形状。`);
					}
				}
			}
		}
	} else if (slave.waist > 10) {
		r.push(`一条<span class="red">不迷人的腰</span>，遮掩着${his}`);
		if (slave.physicalAge <= 25) {
			r.push(`girlish`);
		} else {
			r.push(`womanly`);
		}
		if (slave.weight > 30) {
			r.push(`身材，凸显出${he}有多胖。`);
		} else if (slave.weight < -30) {
			r.push(`尽管${he}如此纤瘦，身材依旧出众。`);
		} else {
			r.push(`figure.`);
		}
		r.push(...normalWaistBelly());
	} else if (slave.waist >= -10) {
		let frag = `对一位……而言普通的腰围 `;
		if (slave.physicalAge <= 25) {
			frag += `${girl}`;
		} else {
			frag += `${woman}`;
		}
		if (slave.weight > 30) {
			frag += `，不过自从 ${he} 发胖后，它看起来宽了些`;
		} else if (slave.weight < -30) {
			frag += `, though it looks narrower since ${he}'s thin`;
		}
		frag += `.`;
		r.push(frag);
		r.push(...normalWaistBelly());
	} else if (slave.waist >= -40) {
		r.push(`一个漂亮的<span class="pink">女性化腰</span>，让${him}有了`);
		if (slave.physicalAge <= 25) {
			r.push(`girlish`);
		} else {
			r.push(`womanly`);
		}
		if (slave.weight > 30) {
			r.push(`尽管有${his}额外体重，仍保持身材。`);
		} else if (slave.weight < -30) {
			r.push(`身材，凸显出${he}有多瘦。`);
		} else {
			r.push(`figure.`);
		}
		r.push(...normalWaistBelly());
	} else if (slave.waist >= -95) {
		r.push(`火辣的<span class="pink">蜂腰</span>，让${him}有了沙漏身材`);
		if (slave.weight > 30) {
			r.push(`尽管有${his}额外体重，仍保持身材。`);
		} else if (slave.weight < -30) {
			r.push(`身形因${he}有多瘦而更加突出。`);
		} else {
			r.push(`figure.`);
		}
		if (slave.belly >= 1500) {
			if (slave.belly < 5000) {
				r.push(`从背后看，${his}纤细的身材遮住了${his}的${belly}腹部。`);
			} else if (slave.belly < 80000) {
				r.push(`从后面看，${his}纤细的身形几乎遮不住${his} ${belly}的肚子。`);
			} else if (slave.belly < 100000) {
				r.push(`${His} ${belly}的肚子能在${his}纤细的腰部周围看到。`);
			} else if (slave.belly < 450000) {
				r.push(`${His} ${belly} 的腹部淫靡地探出${his}纤细的腰部。`);
			} else {
				r.push(...narrowWaistLargeBelly());
			}
		}
	} else {
		r.push(`一个<span class="pink">细得离谱的腰</span>，让${him}呈现出卡通般的沙漏形`);
		if (slave.weight > 30) {
			r.push(`身材因${his}额外的体重而显得更加滑稽可笑。`);
		} else if (slave.weight < -30) {
			r.push(`由于 ${he} 如此瘦削，这一身形显得更加可笑。`);
		} else {
			r.push(`figure.`);
		}
		if (slave.belly >= 1500) {
			if (slave.belly < 2000) {
				r.push(`从背后看，${his}纤细的身材遮住了${his}的${belly}腹部。`);
			} else if (slave.belly < 5000) {
				r.push(`从后面看，${his}纤细的身形几乎遮不住${his} ${belly}的肚子。`);
			} else if (slave.belly < 8000) {
				r.push(`${His} ${belly}的肚子能在${his}纤细的腰部周围看到。`);
			} else if (slave.belly < 15000) {
				r.push(`${His} ${belly} 的腹部淫靡地探出${his}纤细的腰部。`);
			} else if (slave.belly < 45000) {
				r.push(`${His} ${belly}的肚子淫荡地鼓胀，远远超出${his}窄腰的两侧。`);
			} else {
				r.push(...narrowWaistLargeBelly());
			}
		}
	}
	return r.join(" ");

	/**
	 * @returns {Array<string>}
	 */
	function normalWaistBelly() {
		/** @type {Array<string>} */
		const r = [];
		if (slave.belly >= 1500) {
			if (slave.belly < 10000) {
				r.push(`从后面看，${his}的身形遮住了${his} ${belly}的肚子。`);
			} else if (slave.belly < 200000) {
				r.push(`从背后看，${his}的身材几乎遮不住${his}的${belly}腹部。`);
			} else if (slave.belly < 300000) {
				r.push(`${His} ${belly}的肚子在${his}的腰间隐约可见。`);
			} else if (slave.belly < 450000) {
				r.push(`${His} ${belly}的肚子在${his}腰部周围清晰可见。`);
			} else if (slave.belly < 600000) {
				r.push(`${His} ${belly}的肚子在${his}腰部周围清晰可见。`);
				if (slave.preg > 3) {
					if (slave.belly > (slave.pregAdaptation * 1000)) {
						r.push(`${His} 的腰被 ${his} 拥挤的子宫撑得比平时更宽，子宫正寻找更多空间，使得 ${his} 原本的腰线只能从背后看见。`);
					} else {
						r.push(`然而，${his}的身体如此适应怀孕，以至于${his}子宫前倾得足以保持${his}腰线的形状。`);
					}
				}
			} else if (slave.belly < 750000) {
				r.push(`${His} ${belly} 的肚子在 ${his} 的腰间淫荡地鼓胀着。`);
				if (slave.preg > 3) {
					if (slave.belly > (slave.pregAdaptation * 1000)) {
						r.push(`${His}的腰被${his}过度膨胀的子宫撑得极大，子宫拼命寻找更多空间，从背后才勉强看得见${his}原本的腰线。`);
					} else {
						r.push(`然而，${his}的身体如此适应怀孕，以至于${his}子宫前倾得足以保持${his}腰线的形状。`);
					}
				}
			} else {
				r.push(`${His} ${belly} 的腹部在 ${his} 腰间怪异鼓胀。`);
				if (slave.preg > 3) {
					if (slave.belly > (slave.pregAdaptation * 1000)) {
						r.push(`${His}的腰部被${his}为了给${his}的孩子们腾出更多空间而孤注一掷撑爆的子宫可怕地撑大，从后面几乎看不到${his}原本的腰线。`);
					} else {
						r.push(`然而，${his}的身体如此适应怀孕，以至于${his}子宫前倾得足以保持${his}腰线的形状。`);
					}
				}
			}
		}
		return r;
	}

	/**
	 * @returns {Array<string>}
	 */
	function narrowWaistLargeBelly() {
		/** @type {Array<string>} */
		const r = [];
		if (slave.belly < 600000) {
			r.push(`${His} ${belly}的肚子淫荡地鼓胀，远远超出${his}窄腰的两侧。`);
			if (slave.preg > 3) {
				if (slave.belly > (slave.pregAdaptation * 1000)) {
					r.push(`${His} 的腰被 ${his} 拥挤的子宫撑得比平时更宽，子宫正寻找更多空间，使得 ${his} 原本的腰线只能从背后看见。`);
				} else {
					r.push(`然而，${his}的身体如此适应怀孕，以至于${his}子宫前倾得足以保持${his}腰线的形状。`);
				}
			}
		} else if (slave.belly < 750000) {
			r.push(`${His}的${belly}肚子淫荡地向${his}纤细腰肢的两侧鼓出，并一直延伸了将近半`);
			if (V.showInches === 2) {
				r.push(`yard`);
			} else {
				r.push(`meter`);
			}
			r.push(`in both directions.`);
			if (slave.preg > 3) {
				if (slave.belly > (slave.pregAdaptation * 1000)) {
					r.push(`${His}的腰被${his}过度膨胀的子宫撑得极大，子宫拼命寻找更多空间，从背后几乎看不见${his}原本的腰线。`);
				} else {
					r.push(`然而，${his}的身体如此适应怀孕，以至于${his}子宫前倾得足以保持${his}腰线的形状。`);
				}
			}
		} else {
			r.push(`${His} ${belly} 的肚子在 ${his} 纤细的腰围周围怪异凸出，并继续`);
			if (slave.belly >= 1000000) {
				r.push(`quite the distance`);
			} else {
				r.push(`over half a`);
				if (V.showInches === 2) {
					r.push(`yard`);
				} else {
					r.push(`meter`);
				}
			}
			r.push(`向两侧更远。`);
			if (slave.preg > 3) {
				if (slave.belly > (slave.pregAdaptation * 1000)) {
					r.push(`${His}的腰部被${his}为了给${his}的孩子们腾出更多空间而孤注一掷撑爆的子宫可怕地撑大，从后面几乎看不到${his}原本的腰线。`);
				} else {
					r.push(`然而，${his}的身体如此适应怀孕，以至于${his}子宫前倾得足以保持${his}腰线的形状。`);
				}
			}
		}
		return r;
	}
};
