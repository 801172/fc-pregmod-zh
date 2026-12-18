/**
 * @returns {HTMLElement}
 */
App.EndWeek.reputation = function() {
	const el = document.createElement("p");
	let r = [];
	let repLoss;

	if (V.useTabs === 0) {
		App.UI.DOM.appendNewElement("h2", el, `Reputation`);
	}
	r.push(`在正式场合，你会被通报为 ${PCTitle()}。`);
	if (FutureSocieties.isActive('FSChattelReligionist')) {
		if (V.arcologies[0].FSChattelReligionistCreed === 1) {
			r.push(`${V.arcologies[0].name}信奉${V.nicaea.name}的教义。信徒们`);
			if (V.nicaea.achievement === "slaves") {
				if (slaveCount() > 50) {
					r.push(`<span class="green">强烈赞同</span>大型的`);
					FutureSocieties.Change("Chattel Religionist", 5);
				} else if (slaveCount() > 20) {
					r.push(`<span class="green">赞同</span>善行`);
					FutureSocieties.Change("Chattel Religionist", 2);
				} else {
					r.push(`对……不以为然`);
				}
				r.push(`你赐予性奴役荣誉的人数。`);
			} else if (V.nicaea.achievement === "devotion") {
				if (V.averageDevotion > 80) {
					r.push(`<span class="green">强烈赞同</span>这种虔诚的崇拜`);
					FutureSocieties.Change("Chattel Religionist", 5);
				} else if (V.averageDevotion > 50) {
					r.push(`<span class="green">赞同</span>这份奉献`);
					FutureSocieties.Change("Chattel Religionist", 2);
				} else {
					r.push(`对这份虔诚不以为然`);
				}
				r.push(`of your slaves.`);
			} else {
				if (V.averageTrust > 50) {
					r.push(`<span class="green">强烈赞同</span>你的奴隶对你抱有的巨大信任。`);
					FutureSocieties.Change("Chattel Religionist", 5);
				} else if (V.averageTrust > 20) {
					r.push(`<span class="green">赞许</span>你的奴隶对你的信任。`);
					FutureSocieties.Change("Chattel Religionist", 2);
				} else {
					r.push(`对你许多奴隶所怀的恐惧不以为然。`);
				}
			}
		}
	}

	let repDecay = 0.05;
	let enduringRep = V.enduringRep;
	let maximumRep = V.maximumRep;
	if (V.arcologies[0].FSChattelReligionistLaw === 1) {
		enduringRep = Math.min(enduringRep + 2000, 12000);
		if (maximumRep < enduringRep) {
			maximumRep = enduringRep;
		}
	}
	if (V.arcologies[0].FSRestartDecoration === 100) {
		enduringRep = Math.min(enduringRep + 2000, 13000);
		/* that 13000 is not a typo, it allows for some stacking of FSRestart and FSChattel */
		if (maximumRep < enduringRep) {
			maximumRep = enduringRep;
		}
	}
	if (V.rep > enduringRep) {
		if (V.arcologies[0].FSMaturityPreferentialistLaw === 1) {
			if (V.PC.actualAge >= 65) {
				r.push(`由于你年事渐高且成就斐然，而${V.arcologies[0].name}的社会尊重年长者，你的声望下降得相当缓慢。`);
				repLoss = Math.trunc((V.rep - enduringRep) * (repDecay - 0.02));
			} else if (V.PC.actualAge >= 50) {
				r.push(`由于你已步入中年且成就斐然，而${V.arcologies[0].name}的社会尊重年长者，你的声望下降得相当缓慢。`);
				repLoss = Math.trunc((V.rep - enduringRep) * (repDecay - 0.0125));
			} else if (V.PC.actualAge < 13) {
				r.push(`既然你不过是个孩子，而${V.arcologies[0].name}的社会尊重年长者，你的名声简直就像根本不存在一样。`);
				repLoss = Math.trunc((V.rep - enduringRep) * (repDecay + 0.035));
			} else if (V.PC.actualAge < 18) {
				r.push(`由于${V.arcologies[0].name}的社会尊重年长者，而你还年轻得连身体都没发育完全，你的名声迅速恶化。`);
				repLoss = Math.trunc((V.rep - enduringRep) * (repDecay + 0.02));
			} else if (V.PC.actualAge < 35) {
				r.push(`由于你作为生态建筑所有者来说异常年轻，而${V.arcologies[0].name}的社会尊重年长者，你的声望下降得相当快。`);
				repLoss = Math.trunc((V.rep - enduringRep) * (repDecay + 0.0125));
			} else {
				r.push(`由于你才刚步入中年，而${V.arcologies[0].name}的社会尊重年龄，你的声望下降得相当快。`);
				repLoss = Math.trunc((V.rep - enduringRep) * (repDecay));
			}
		} else if (V.arcologies[0].FSYouthPreferentialistLaw === 1) {
			if (V.PC.actualAge >= 65) {
				r.push(`尽管你年事渐长，成就斐然，但${V.arcologies[0].name}的社会正越来越偏爱年轻而非经验，因此你的声望下降得相当快。`);
				repLoss = Math.trunc((V.rep - enduringRep) * (repDecay + 0.0125));
			} else if (V.PC.actualAge >= 50) {
				r.push(`你已步入中年，有一长串令人印象深刻的成就，但${V.arcologies[0].name}的社会正逐渐偏爱年轻而非经验，因此你的名声下滑得相当快。`);
				repLoss = Math.trunc((V.rep - enduringRep) * (repDecay + 0.0125));
			} else if (V.PC.actualAge < 13) {
				r.push(`你还是个孩子，尽管${V.arcologies[0].name}的社会正逐渐青睐年轻而非经验，但你已经超出了他们能接受的范围。`);
				repLoss = Math.trunc((V.rep - enduringRep) * (repDecay + 0.0125));
			} else if (V.PC.actualAge < 18) {
				r.push(`作为拱顶城市所有者，你极其年轻；尽管${V.arcologies[0].name}的社会正逐渐偏爱年轻胜过经验，你仍在挑战他们的极限。`);
				repLoss = Math.trunc((V.rep - enduringRep) * (repDecay));
			} else if (V.PC.actualAge < 35) {
				r.push(`作为生态建筑的所有者，你年轻得异乎寻常，但${V.arcologies[0].name}的社会并不介意。`);
				repLoss = Math.trunc((V.rep - enduringRep) * (repDecay - 0.0125));
			} else {
				r.push(`由于你正步入中年，而${V.arcologies[0].name}的社会崇尚年轻，你的声望下降得相当快。`);
				repLoss = Math.trunc((V.rep - enduringRep) * (repDecay + 0.0125));
			}
		} else {
			if (V.PC.actualAge >= 65) {
				r.push(`由于你年事渐高且成就斐然，而${V.arcologies[0].name}的社会尊重年长者，你的声望下降得相当缓慢。`);
				repLoss = Math.trunc((V.rep - enduringRep) * (repDecay - 0.0125));
			} else if (V.PC.actualAge >= 50) {
				r.push(`由于你已步入中年许久，且成就斐然，你的声望下降得相当慢。`);
				repLoss = Math.trunc((V.rep - enduringRep) * (repDecay - 0.0125));
			} else if (V.PC.actualAge < 13) {
				r.push(`既然你还是个孩子，本来就不该有什么成就，要维持任何名声都很难。`);
				repLoss = Math.trunc((V.rep - enduringRep) * (repDecay + 0.035));
			} else if (V.PC.actualAge < 18) {
				r.push(`由于你非常年轻且成就寥寥，你的声誉下降得非常快。`);
				repLoss = Math.trunc((V.rep - enduringRep) * (repDecay + 0.02));
			} else if (V.PC.actualAge < 35) {
				r.push(`由于作为生态建筑所有者你年轻得异乎寻常，你的声誉下降得相当快。`);
				repLoss = Math.trunc((V.rep - enduringRep) * (repDecay + 0.0125));
			} else {
				repLoss = Math.trunc((V.rep - enduringRep) * (repDecay));
			}
		}
		if (V.arcologies[0].FSChattelReligionistLaw === 1) {
			if (repLoss > 100) {
				repLoss -= 100;
			} else {
				repLoss = 0;
			}
			r.push(`由于你是先知，你的声誉下降得更少。`);
		}
		if (V.arcologies[0].FSRestartDecoration === 100) {
			if (repLoss > 100) {
				repLoss -= 100;
			} else {
				repLoss = 100;
			}
			r.push(`由于你是社会精英中的资深成员，你的公众声誉下降得更少。`);
		}
		if (enduringRep > 8000) {
			r.push(`然而，你作为知名人物已经太久，以至于你的大部分名声已经永久定型。`);
		} else if (enduringRep > 5000) {
			r.push(`然而，你作为有声望的人物已经足够久，以至于你的一部分名声已经永久定型。`);
		} else if (enduringRep > 2000) {
			r.push(`然而，你作为受人敬重的人物已经足够久，以至于你的一部分名声已经永久定型。`);
		}
		if (repLoss > 500 * (1 - (5 - V.baseDifficulty) / 10)) {
			repLoss = 500 * (1 - (5 - V.baseDifficulty) / 10);
		} else if (repLoss < 0) {
			repLoss = 0;
		}
		const enduringRepToGain = Math.trunc(1 + Math.pow((10000 - V.enduringRep) / 5770, 2) * repLoss * 0.1);
		if (enduringRep + enduringRepToGain > maximumRep) {
			V.enduringRep = maximumRep;
			V.maximumRep += enduringRepToGain; // maybe?
		} else {
			V.enduringRep += enduringRepToGain;
		}
	} else {
		repLoss = 0;
		if (enduringRep > 8000) {
			r.push(`你作为知名人物已经太久，你的声望不会衰减到当前水平以下。`);
		} else if (enduringRep > 5000) {
			r.push(`你作为有名望的人物已经足够久，你的声望不会衰减到当前水平以下。`);
		} else if (enduringRep > 2000) {
			r.push(`你作为受人尊敬的人物已经足够久，你的声望不会衰减到当前水平以下。`);
		}
	}

	/* play games with overflow. Gains are calculated (and then sadly rounded) on previous pages but losses are calculated here, after the overflow happened. Let's borrow from the past.*/
	if (V.lastWeeksRepExpenses.overflow < 0) {
		V.rep += Math.abs(V.lastWeeksRepExpenses.overflow);
		V.lastWeeksRepExpenses.overflow = 0;
	}
	repX(forceNeg(repLoss), "multiplier");

	if (V.weatherAwareness === 0 && V.weatherCladding === 2) {
		r.push(`The public <span class="green">is awestruck</span> 你对太弧外壁施加的美观天气防护措施，尽管他们不明白你为何要浪费这么多钱，先通过这样做毁掉太弧的外观。`);
		repX(10, "architecture");
	} else if (V.weatherAwareness === 0 && V.weatherCladding === 1) {
		r.push(`The public <span class="red">disapproves</span> 你对太弧外壁施加的丑陋天气防护措施，不明白你在担心什么。`);
		repX(-100, "architecture");
	}

	enduringRep = V.enduringRep;
	if (V.arcologies[0].FSRestartDecoration === 100) {
		r.push(`作为社会精英的一员，你的外貌不会影响你的声誉。`);
	} else {
		if (V.PC.dick === 0 && V.PC.boobs >= 300 && V.PC.title === 0) { // 5.0.0
			if (V.rep > 18000 - enduringRep) {
				r.push(`你的声誉如此稳固，以至于社会已经接受了你那出了名的女性化外貌，尽管对于一个显赫的奴隶主来说，你这样的长相非同寻常。`);
				if (V.arcologies[0].FSGenderRadicalist > 30) {
					r.push(`事实上，社会把你完全视为男性，因为你很强大，而且 <span class="green">strongly approves</span> of your nonconformity; 这推进了围绕权力对性别的重新定义。`);
					FutureSocieties.Change("Gender Radicalist", 5);
				} else if (V.arcologies[0].FSGenderFundamentalist > 30) {
					r.push(`事实上，社会已经接受了女性领导，更愿意把你视为母亲般的人物。`);
				}
			} else if (V.arcologies[0].FSGenderRadicalist > 40) {
				r.push(`社会接受你作为生态建筑的所有者，因为社会对权力与性别已变得开放包容。`);
				if (V.arcologies[0].FSGenderRadicalist > 50) {
					r.push(`事实上，社会认为你从根本上属于男性，因为你拥有权力，而且 <span class="green">strongly approves</span> of your audacity; 这推进了围绕权力对性别的重新定义。`);
					FutureSocieties.Change("Gender Radicalist", 5);
				}
			} else {
				r.push(`大多数显赫的奴隶主都是男性，而你明显女性化的外表使你 <span class="red">更难维护自己的声誉。</span>`);
				repX(forceNeg(Math.min((V.rep * 0.05), 500)), "PCappearance");
				if (V.arcologies[0].FSGenderFundamentalist > 10) {
					r.push(`社会 <span class="red">strongly resents</span> your being an arcology owner; 这损害了女性不应担任要职的观念。`);
					FutureSocieties.Change("Gender Fundamentalist", -5);
				}
			}
		} else if ((V.PC.boobs >= 300) || V.PC.title === 0) {
			if (V.rep > 15000 - enduringRep) {
				r.push(`你的声望如此之高，以至于尽管显赫的奴隶主中罕有像你这般模样的人，社会还是接受了你的女性化外表。`);
				if (V.arcologies[0].FSGenderRadicalist > 30) {
					r.push(`事实上，社会把你完全视为男性，因为你很强大，而且 <span class="green">strongly approves</span> of your nonconformity; 这推进了围绕权力对性别的重新定义。`);
					FutureSocieties.Change("Gender Radicalist", 5);
				} else if (V.arcologies[0].FSGenderFundamentalist > 30) {
					r.push(`的确，社会已经接纳了你的女性化外表，将你视为一个超然物外的人。`);
				}
			} else if (V.arcologies[0].FSGenderRadicalist > 20) {
				r.push(`社会接纳你作为一名生态建筑所有者，因为如今只要长了鸡巴、会操人，人人都能被宽容看待。`);
				if (V.arcologies[0].FSGenderRadicalist > 30) {
					r.push(`的确，社会视你为主导者，因为你会操那些婊子，而且 <span class="green">strongly approves</span> of your nonconformity; 这推进了围绕权力对性别的重新定义。`);
					FutureSocieties.Change("Gender Radicalist", 5);
				}
			} else {
				r.push(`大多数显赫的奴隶主都极具阳刚之气，而你的女性化外表让你 <span class="red">更难维护自己的声誉。</span>`);
				repX(forceNeg(Math.min((V.rep * 0.025), 250)), "PCappearance");
				if (V.arcologies[0].FSGenderFundamentalist > 30) {
					r.push(`社会 <span class="red">strongly resents</span> your being an arcology owner; 这削弱了女性化人群不应担任要职的观念。`);
					FutureSocieties.Change("Gender Fundamentalist", -5);
				}
			}
		} else if ((V.PC.dick === 0) || (V.PC.vagina !== -1)) {
			if (V.rep > 15000 - enduringRep) {
				r.push(`你的声望如此之高，以至于作为拱城所有者，社会已经接受了你楼下非正统的安排。`);
				if (V.arcologies[0].FSGenderRadicalist > 30) {
					r.push(`事实上，社会把你完全视为男性，因为你很强大，而且 <span class="green">strongly approves</span> of your nonconformity; 这推进了围绕权力对性别的重新定义。`);
					FutureSocieties.Change("Gender Radicalist", 5);
				} else if (V.arcologies[0].FSGenderFundamentalist > 30) {
					r.push(`事实上，社会已经接纳了你的古怪，将你视为一个特立独行之人。`);
				}
			} else if (V.arcologies[0].FSGenderRadicalist > 20) {
				r.push(`社会接受你作为拱城所有者，因为对于权贵者的具体生殖器构造，社会已经变得开明了。`);
				if (V.arcologies[0].FSGenderRadicalist > 30) {
					r.push(`事实上，社会视你为主导者，因为你强大，而且 <span class="green">strongly approves</span> of your nonconformity; 这推进了围绕权力对性别的重新定义。`);
					FutureSocieties.Change("Gender Radicalist", 5);
				}
			} else {
				r.push(`大多数显赫的奴隶主都很有男子气概，尽管当你'穿着衣服，流言不可避免，而且这's <span class="red">更难维护自己的声誉。</span>`);
				repX(forceNeg(Math.min((V.rep * 0.025), 250)), "PCappearance");
				if (V.arcologies[0].FSGenderFundamentalist > 30) {
					r.push(`社会 <span class="red">strongly resents</span> your being an arcology owner; 这会动摇“非男性不应担任要职”这一观念。`);
					FutureSocieties.Change("Gender Fundamentalist", -5);
				}
			}
		}
	}

	if (V.arcologies[0].FSChattelReligionistLaw === 1 || V.arcologies[0].FSRestartDecoration === 100) {
		/* already handled above */
	} else if (FutureSocieties.isActive('FSPetiteAdmiration')) {
		if (V.PC.height < Height.mean(V.PC) - 5) {
			if (V.rep > 10000 - enduringRep) {
				r.push(`You are regarded well enough that society has chosen to overlook your lack of height. Having a leader that blends into the slave population sows confusion over whether or not citizens should be short or tall, <span class="red">impeding</span> cultural development.`);
				FutureSocieties.Change("Petite Admiration", -5);
			} else {
				r.push(`Since you are too short to stand out from the slave population, society has chosen to ignore you instead of being bothered by it. While great for not damaging cultural development, <span class="red">being overlooked</span> 对你的名声毫无益处。</span>`);
				repX(forceNeg(Math.min((V.rep * 0.05), 500)), "PCappearance");
			}
		}
	} else if (FutureSocieties.isActive('FSStatuesqueGlorification')) {
		if (V.PC.height < Height.mean(V.PC) + 5) {
			if (V.rep > 10000 - enduringRep) {
				r.push(`你的声望足够好，社会已经接受了你身材矮小的事实，尽管你怀疑他们永远不会停止推荐厚底鞋。`); // 5.0.0 heels
			} else {
				r.push(`由于你太矮小，不值得社会关注，他们只是 <span class="red">ignore you.</span>`);
				repX(forceNeg(Math.min((V.rep * 0.05), 750)), "PCappearance");
			}
		}
	}

	if (V.arcologies[0].FSChattelReligionistLaw === 1 || V.arcologies[0].FSRestartDecoration === 100) {
		/* already handled above */
	} else if (FutureSocieties.isActive('FSIntellectualDependency')) {
		if (V.PC.intelligence + V.PC.intelligenceImplant < -10) {
			if (V.rep > 18000 - enduringRep) {
				r.push(`你不知怎么建立了如此好的名声，以至于你缺乏头脑已不再是社会所关心的问题。`);
			} else {
				repX(forceNeg(Math.min((V.rep * 0.025), 100)), "PCappearance");
				r.push(`社会 <span class="red">is uncomfortable</span> with just how slow you are. While they may find your mannerisms cute, it is not befitting of a leader.`);
			}
		}
	} else if (FutureSocieties.isActive('FSSlaveProfessionalism')) {
		if (V.PC.intelligence + V.PC.intelligenceImplant < 100) {
			if (V.rep > 18000 - enduringRep) {
				r.push(`你已经建立了如此好的名声，以至于你不是天才这件事已不再是社会所关心的问题。`);
			} else {
				repX(forceNeg(Math.min((V.rep * 0.05), 750)), "PCappearance");
				r.push(`社会 <span class="red">strongly despises</span> 被一个连奴隶群体都能轻易智胜的人领导。`);
				FutureSocieties.Change("Slave Professionalism", -10);
			}
		}
	} else if (V.PC.intelligence + V.PC.intelligenceImplant <= 10) {
		if (V.rep > 18000 - enduringRep) {
			r.push(`你已经树立了这样的声誉，以至于你的智力不足不再被视为社会问题。`);
		} else {
			repX(forceNeg(Math.min((V.rep * 0.05), 750)), "PCappearance");
			r.push(`社会 <span class="red">is uncomfortable</span> being led by someone not smart. Your lack of intelligence brings your every action under scrutiny.`);
		}
	} else if (V.PC.intelligence + V.PC.intelligenceImplant <= 50) {
		if (V.rep > 12000 - enduringRep) {
			r.push(`你已经树立了这样的声誉，以至于你的智力不足不再被视为社会问题。`);
		} else {
			repX(forceNeg(Math.min((V.rep * 0.05), 500)), "PCappearance");
			r.push(`社会 <span class="red">is uncomfortable</span> being led by someone not very smart. Your lack of intelligence brings your every action under scrutiny.`);
		}
	}

	if (V.policies.sexualOpenness === 1) {
		const acceptance = penetrativeSocialUse() > 50 ? Math.max(Math.floor((penetrativeSocialUse() - 50) ** 2) + 500, 0) : 0; // 0 or from 500 to 3000
		if (V.arcologies[0].FSChattelReligionistLaw === 1 || V.arcologies[0].FSRestartDecoration === 100) {
			/* already handled above */
		} else {
			if (FutureSocieties.isActive('FSGenderRadicalist')) {
				if (V.rep > 18000 - enduringRep - acceptance) {
					r.push(`你如此受人敬重，社会已经默认被插入并不一定是女性化的标志。`);
				} else {
					r.push(`社会将被人操视为女性化的标志，并且 <span class="red">强烈反对你的性偏好。</span>`);
					FutureSocieties.Change("Gender Radicalist", -1);
					repX(-1000, "PCactions");
				}
			} else if (FutureSocieties.isActive('FSGenderFundamentalist') && V.PC.vagina !== -1 && V.PC.title === 0) {
				if (V.rep > 10000 - enduringRep - acceptance) {
					r.push(`Society has grown accustomed to your efforts enough to not care that you enjoy slave dick. In fact, it even <span class="green">strengthens</span> 传统性别角色，尽管你坚持要打破它们。`);
					FutureSocieties.Change("Gender Fundamentalist", 1);
				} else {
					r.push(`Society wonders if you would be happier in a whore house getting fucked all day instead of trying to lead an arcology. Your efforts <span class="red">strongly support</span> 女性不应担任要职的观念。`);
					FutureSocieties.Change("Gender Fundamentalist", -3);
					repX(-1000, "PCactions");
				}
			} else {
				if (V.rep > 15000 - enduringRep - acceptance) {
					r.push(`你如此受人喜爱，以至于社会已经接受你享受索取奴隶所能提供的一切。`);
				} else {
					r.push(`社会认为你偏爱品尝奴隶的鸡巴 <span class="red">very distasteful</span> for a slaveowner.`);
					repX(-500, "PCactions");
				}
			}
		}
	}

	if (V.secExpEnabled > 0) {
		if (V.SecExp.smilingMan.progress === 20) {
			r.push(`你的生态建筑外那尊微笑男子的阴沉雕像 <span class="green">让世人铭记是谁成功消除了这样的威胁。</span>`);
			repX(100, "architecture");
		}
		if (V.SecExp.edicts.weaponsLaw === 3) {
			r.push(`你的生态建筑内对武器没有任何限制，这 <span class="green">welcomed by your citizens</span> 体现了你对自由城市所秉持理念的尊重。`);
			repX(20, "edicts");
		}
		if (V.SecExp.buildings.propHub && V.SecExp.buildings.propHub.upgrades.fakeNews > 0) {
			r.push(`真实性部门制作并分发大量足够可信的新闻和报道, <span class="green">increasing your reputation.</span>`);
			repX(10 * V.SecExp.buildings.propHub.upgrades.fakeNews, "policies");
		}
		const activeUnits = App.Mods.SecExp.battle.activeUnits();
		if (activeUnits >= 4) {
			r.push(`Your military is`);
			if (activeUnits >= 9) {
				r.push(`<span class="green">massive; commanding so many troops greatly</span>`);
			} else if (activeUnits >= 7) {
				r.push(`<span class="green">huge; commanding such a number of soldiers</span>`);
			} else if (activeUnits >= 4) {
				r.push(`<span class="green">at a decent size; commanding a small army</span>`);
			}
			r.push(`increases your reputation.`);
			repX(12 * activeUnits, "securityExpansion");
		}
	}

	if (V.SF.Toggle && V.SF.Active >= 1 && V.SF.UC.Assign > 0) {
		const sfArray = [];
		sfArray.push(`Assigning a ${V.SF.UC.Assign === 1 ? 'small' : 'large'}`);
		sfArray.push(`portion of ${V.SF.Lower} to <span class="green">卧底工作，略微提升你的声望。</span>`);
		App.Events.addNode(el, sfArray, "div");
		repX(V.SF.ArmySize * (V.SF.UC.Assign === 1 ? 0.05 : 0.25), "specialForces");
	} else if (V.SF.Toggle && V.SF.FS.Tension > 100 && App.Mods.SF.fsIntegration.crisis()[1] === "ISOLATION") {
		r.push(App.UI.DOM.makeElement("div", `您的公民 <span class="red">very displeased</span> 你在自己的地下室里窝藏着一支全副武装的擅自占屋者军团。`));
		repX(forceNeg(V.SF.ArmySize + App.Mods.SF.upgrades.total()), "specialForces");
	}

	if (FutureSocieties.isActive('FSSupremacist')) {
		if (V.PC.race === V.arcologies[0].FSSupremacistRace) {
			r.push(`既然你是 ${V.PC.race} race, society <span class="green">strongly approves</span> 你拥有这座生态建筑的所有权。`);
			FutureSocieties.Change("Supremacist", 5);
		}
	} else if (FutureSocieties.isActive('FSSubjugationist')) {
		if (V.PC.race === V.arcologies[0].FSSubjugationistRace) {
			if (V.rep > 15000 - enduringRep) {
				r.push(`你的声誉如此之高，社会已经接受了你的 ${V.PC.race}性，尽管你是劣等种族。`);
			} else {
				r.push(`社会 <span class="red">loathes;</span> being lead by an inferior ${V.PC.race}, 认为任何其他种族都会成为比你更出色的领导者。`);
				repX(forceNeg(200 * (V.arcologies[0].FSSubjugationist / V.FSLockinLevel)), "PCappearance");
			}
		}
	}

	if (FutureSocieties.isActive('FSAssetExpansionist')) {
		if (V.PC.boobs >= 1400) {
			r.push(`社会喜爱硕大丰满的乳房，你也不例外; your`);
			if (V.PC.boobsImplant > 0) {
				r.push(`chest balloons`);
			} else {
				r.push(`cow tits`);
			}
			r.push(`<span class="green">improve</span> your public image.`);
			repX((V.PC.boobs / 100), "PCappearance");
		} // 5.0.0 flat chest player malus
		if (V.PC.butt >= 5) {
			r.push(`社会喜爱丰满的臀部，你也不例外; your`);
			if (V.PC.buttImplant > 0) {
				r.push(`inflated ass`);
			} else {
				r.push(`fat ass`);
			}
			r.push(`<span class="green">improves</span> your public image.`);
			repX((2 * V.PC.butt), "PCappearance");
		} else if (V.PC.butt <= 1) {
			r.push(`社会喜爱丰满的臀部，而你的简直堪称 <span class="red">disappointing.</span> 市民常常因你臀部不够丰满而偷笑。`);
			repX(forceNeg(10), "PCappearance");
		}
		if (V.PC.dick >= 7) {
			r.push(`社会崇拜硕大的阴茎，而你的尤其受欢迎; your meaty sausage <span class="green">improves</span> your public image.`);
			repX((3 * V.PC.dick), "PCappearance");
		} else if (V.PC.dick > 0 && V.PC.dick < 3 && V.PC.physicalAge > 12) {
			r.push(`社会崇拜硕大的阴茎，而你的完全不是; your pathetic wiener <span class="green">ruins</span> your public image.`);
			repX(forceNeg(100), "PCappearance");
		}
		if (V.PC.balls >= 9) {
			r.push(`社会喜爱大的东西，你裆部的隆起也不例外; your swollen balls <span class="green">improve</span> your public image.`);
			repX(V.PC.balls, "PCappearance");
		}
	} else if (FutureSocieties.isActive('FSSlimnessEnthusiast')) {
		if (V.PC.boobs >= 1000) {
			r.push(`社会认为大胸部不雅观，你也不例外; your`);
			if (V.PC.boobsImplant > 0) {
				r.push(`chest balloons`);
			} else {
				r.push(`fat tits`);
			}
			r.push(`<span class="red">harm</span> your public image.`);
			repX(forceNeg((V.PC.boobs / 100) * 3), "PCappearance");
		}
		if (V.PC.butt >= 5) {
			r.push(`社会认为大臀部不雅观，你也不例外; your`);
			if (V.PC.buttImplant > 0) {
				r.push(`inflated ass`);
			} else {
				r.push(`fat ass`);
			}
			r.push(`<span class="red">harms</span> your public image.`);
			repX(forceNeg(10 * V.PC.butt), "PCappearance");
		}
	}

	if (FutureSocieties.isActive('FSTransformationFetishist')) {
		if (V.PC.faceImplant > 30) {
			r.push(`社会看得出你脸上动过手术; your uncanny appearance <span class="green">improves</span> your public image.`);
			repX((V.PC.faceImplant / 5), "PCappearance");
		}
		if (V.PC.boobsImplant > 0) {
			r.push(`社会喜爱假胸，你的也不例外; your breast implants <span class="green">improve</span> your public image.`);
			repX((V.PC.boobsImplant / 5), "PCappearance");
		}
		if (V.PC.buttImplant > 0) {
			r.push(`社会喜爱假臀，你的也不例外; your ass implants <span class="green">improve</span> your public image.`);
			repX((7 * V.PC.buttImplant), "PCappearance");
		}
		if (V.PC.lipsImplant > 0) {
			r.push(`社会喜爱假唇，你的也不例外; your inflated kisser <span class="green">improves</span> your public image.`);
			repX((V.PC.lipsImplant / 20), "PCappearance");
		}
		if (V.PC.bellyImplant > 0) {
			r.push(`社会喜爱一切经过增大的部位，你腹部那独特的曲线也不例外; your belly implant <span class="green">improves</span> your public image.`);
			repX((V.PC.bellyImplant / 5000), "PCappearance");
		}
		if (V.PC.ballsImplant > 0) {
			r.push(`社会喜爱一切经过改造的身体，你裆部的隆起也不例外; your swollen balls <span class="green">improve</span> your public image.`);
			repX((5 * (V.PC.ballsImplant)), "PCappearance");
		}
		if (V.PC.heightImplant < -1 || V.PC.heightImplant > 1 || (V.PC.hipsImplant > 0 && V.PC.hips > 2)) {
			r.push(`社会觉得你对自己身体所做的改造赏心悦目; your abnormal proportions <span class="green">improve</span> your public image.`);
			repX(15, "PCappearance");
		}
	} else if (FutureSocieties.isActive('FSBodyPurist')) {
		if (V.PC.faceImplant > 30) {
			r.push(`社会看得出你脸上动过手术; your cosmetic touch-ups <span class="red">harm</span> your public image.`);
			repX(forceNeg(V.PC.faceImplant / 5), "PCappearance");
		}
		if (V.PC.boobsImplant !== 0) {
			r.push(`社会觉得假胸令人反感，你的也不例外; your balloon-like breasts <span class="red">harm</span> your public image.`);
			repX(forceNeg(V.PC.boobsImplant / 10), "PCappearance");
		}
		if (V.PC.buttImplant > 0) {
			r.push(`社会觉得假臀不堪入目，你的也不例外; your inflated ass <span class="red">harms</span> your public image.`);
			repX(forceNeg(10 * V.PC.buttImplant), "PCappearance");
		}
		if (V.PC.lipsImplant > 0) {
			r.push(`社会觉得丰唇丑陋不堪，你的也不例外; your swollen lips <span class="red">harm</span> your public image.`);
			repX(forceNeg(10 * V.PC.lipsImplant / 10), "PCappearance");
		}
		if (V.PC.bellyImplant > 0) {
			r.push(`社会认为植入物令人反感，而你腹部那臃肿的曲线尤其如此; your faux pregnancy <span class="red">harms</span> your public image.`);
			repX(forceNeg(V.PC.bellyImplant / 1000), "PCappearance");
		}
		if (V.PC.ballsImplant > 0) {
			r.push(`社会认为一切不自然的东西都令人厌恶，你胯部那怪异的隆起也不例外; your gel-filled balls <span class="red">harm</span> your public image.`);
			repX(forceNeg(10 * V.PC.ballsImplant), "PCappearance");
		}
		if (V.PC.heightImplant < -1 || V.PC.heightImplant > 1 || (V.PC.hipsImplant > 0 && V.PC.hips > 2)) {
			r.push(`Society finds your twisted proportions nauseating; 你对自己身体所做的改造 <span class="red">harms</span> your public image.`);
			repX(-50, "PCappearance");
		}
		// check tats and mods here - I do not know if I can just the PC through the slave's function yet.
		// cats and horns aren't supported yet, so that'll need to be done here at some point as well.
	}

	if (FutureSocieties.isActive('FSRepopulationFocus')) {
		if (V.PC.boobs >= 1000 && V.PC.lactation > 0) {
			r.push(`Society approves of anything that helps the repopulation efforts. Your bountiful breasts promise plentiful milk and <span class="green">improve</span> your public image.`);
			repX((V.PC.boobs / 50), "PCappearance");
		}
		if (V.PC.balls >= 5 && isVirile(V.PC)) {
			r.push(`Society loves anything that helps the repopulation efforts. Your huge fertile balls indicate that you're a successful breeder and <span class="green">strongly improves</span> your public image.`);
			repX((15 * V.PC.balls), "PCappearance");
		}
	}

	if (FutureSocieties.isActive('FSHedonisticDecadence')) {
		if (V.PC.weight > 95) {
			r.push(`社会喜爱裹着柔软脂肪的身体; your pillowy figure <span class="green">improves</span> your public image.`);
			repX((Math.floor(V.PC.weight / 5)), "PCappearance");
		} else if (V.PC.weight < -30) {
			r.push(`Society enjoys a body wrapped in soft fat, something your boney figure defies. You would expect them to dislike this, but it just builds anticipation for when you do finally give in.`);
		}
	} else if (FutureSocieties.isActive('FSPhysicalIdealist')) {
		if (V.PC.muscles > 30) {
			r.push(`Society favors the strong; your muscles help to <span class="green">improve</span> your public image.`);
			repX((Math.floor(V.PC.muscles / 5)), "PCappearance");
		} else if (V.PC.muscles < -30) {
			r.push(`Society abhors the weak; your lack of muscles <span class="red">mars</span> your public image.`);
			repX(forceNeg(2 * V.PC.muscles), "PCappearance");
		}
	}

	if (V.PC.bellyPreg >= 1500) { // 5.0.0
		if (FutureSocieties.isActive('FSRestart')) {
			if (V.arcologies[0].FSRestartDecoration === 100) {
				if (V.PC.pregSource !== SID.PC && V.PC.pregSource !== SID.ELITE) {
					r.push(`大多数显赫的女性主人避免被插入在`);
					if (V.policies.sexualOpenness === 1) {
						r.push(`principle, though you choose the opposite; 你丰腴的身形表明有奴隶让你怀了孕，一个巨大的`);
					} else {
						r.push(`principle; 你丰腴的身形不仅暴露了你愿意被插入，还暴露了你的`);
					}
					r.push(`breach of eugenics. Your citizens are <span class="red">livid</span> 对你的行为感到不满，并呼吁你下台。`);
					repX(-500, "PCactions");
					if (V.eugenicsFullControl !== 1) {
						V.failedElite += 100;
					}
				} else {
					r.push(`既然公众都知道你以优生学的名义怀有身孕，社会便视你为未来的承载者，并且 <span class="green">celebrates</span> your contributions to society.`);
					repX(200, "PCappearance");
					V.failedElite -= 10;
				}
			} else {
				if (V.PC.pregSource !== SID.PC && V.PC.pregSource !== SID.ELITE) {
					r.push(`大多数显赫的女性主人避免被插入在`);
					if (V.policies.sexualOpenness === 1) {
						r.push(`principle, though you choose the opposite; 你丰腴的身形表明有奴隶让你怀了孕，一个巨大的`);
					} else {
						r.push(`principle; 你丰腴的身形不仅暴露了你愿意被插入，还暴露了你的`);
					}
					r.push(`breach of the eugenics you are pushing for. Your citizens are <span class="red">disgusted</span> 既因为你的身体，也因为你缺乏投入。`);
					repX(-500, "PCactions");
					if (V.eugenicsFullControl !== 1) {
						V.failedElite += 50;
					}
				} else {
					r.push(`由于公众都知道你以优生学的名义怀有身孕，社会将你视为现代性的承载者，并且 <span class="green">commends</span> your contributions to society.`);
					repX(200, "PCappearance");
					V.failedElite -= 5;
				}
			}
		} else if (V.PC.visualAge < V.minimumSlaveAge && !FutureSocieties.isActive('FSHedonisticDecadence')) {
			if (V.PC.visualAge <= 12) {
				if (V.arcologies[0].FSRepopulationFocus >= 60) {
					r.push(`大多数显赫的女性所有者原则上都会避免被插入，但你如此年轻，以至于这 的假装天真让你怀孕了。幸运的是，你的生态建筑如此重视母性，以至于<span class="green">欣慰</span>于你大半生都在生育孩子的前景，而你的市民也非常乐意确保你'尽可能适应怀孕的状态。`);
					repX(30, "PCappearance");
				} else if (V.rep < 28000 - enduringRep) {
					r.push(`你已经闯出了如此的名声，以至于社会别无选择，只能接受这样一个事实：它并不介意由一个挺着大肚子的孩子来领导。`);
				} else {
					r.push(`Most prominent female owners avoid being penetrated on principle, though your fecund figure suggests otherwise. Some think that a kid your age is too naive to know what sex results in, but most just assume you got`);
					if (V.policies.sexualOpenness === 1) {
						r.push(`被你的某个奴隶支配并受孕了。`);
					} else {
						r.push(`taken advantage of.`);
					}
					r.push(`无论如何，围绕你隆起腹部的流言蜚语不断传播，使得 <span class="red">你维护自己的名声变得困难得多。</span>`);
					repX(-500, "PCactions");
				}
			} else {
				if (V.arcologies[0].FSRepopulationFocus >= 60) {
					r.push(`大多数显赫的女性所有者出于原则避免被插入，但你的生态建筑如此重视母性，以至于 <span class="green">pleased</span> 与你拥抱青春期的荷尔蒙并怀上孩子的决定; 他们只能希望你继续怀孕。`);
					repX(20, "PCappearance");
				} else if (V.rep < 22000 - enduringRep) {
					r.push(`你已经闯出了如此响亮的名声，以至于社会已经接受了由一个大肚子少女来领导。`);
				} else {
					r.push(`Most prominent female owners avoid being penetrated on principle, though your fecund figure suggests otherwise. Some say you didn't realize that, given your lack of experience, but most just speculate that you experimented`);
					if (V.policies.sexualOpenness === 1) {
						r.push(`with your slaves`);
					} else {
						r.push(`too much`);
					}
					r.push(`and got knocked up. Either way, the constant spread of rumors and doubts over your self-control make it <span class="red">更难维护自己的声誉。</span>`);
					repX(-300, "PCactions");
				}
			}
		} else if (V.arcologies[0].FSRepopulationFocus >= 60) {
			r.push(`大多数显赫的女性主人原则上都避免被插入，但你的生态建筑如此重视母性，因此它更 <span class="green">pleased</span> 看重你的奉献，而非对你的`);
			if (V.policies.sexualOpenness === 1) {
				r.push(`suspected slave baby.`);
			} else {
				r.push(`penetration.`);
			}
			repX(10, "PCappearance");
		} else if (V.rep < 20000 - enduringRep) {
			r.push(`你已为自己赢得了如此的名声，社会已经接受了由一位怀有身孕的女性来领导。`);
		} else {
			r.push(`大多数显赫的女性主人避免被插入在`);
			if (V.policies.sexualOpenness === 1) {
				r.push(`principle, though you choose the opposite; 你丰腴的体态表明是一个奴隶让你怀了孕,`);
			} else {
				r.push(`principle; 你丰满的身材暴露了你愿意被插入的意愿,`);
			}
			r.push(`making it <span class="red">更难维护自己的声誉。</span>`);
			repX(-200, "PCactions");
		}
	}

	if ((V.PC.career === "escort" || V.PC.career === "prostitute") && V.rep < 16000 - enduringRep) {
		r.push(`社会 <span class="red">frowns</span> 对于被一个前妓女掌管感到不满。`);
		if (V.PC.career === "escort") {
			r.push(`网上流传着你的色情作品，这也无助于你的名声。`);
		}
		repX(forceNeg(Math.min((V.rep * 0.05), 500)), "PCactions");
	} else if (V.PC.career === "escort" || V.PC.career === "prostitute") {
		r.push(`你的声望如此之高，社会已经接受了你过去的所作所为，尽管一位显赫的奴隶主曾经差点沦为奴隶是多么不寻常。`);
	}
	if (V.PC.career === "child prostitute" && V.rep < 22000 - enduringRep) {
		r.push(`社会 <span class="red">is mortified</span> 对于被一个沉迷性事的少年妓女掌管感到不满。`);
		if (V.PC.visualAge < V.minimumSlaveAge) {
			r.push(`你看起来未成年这一事实只会让这种想法更加令人不安。`);
		}
		repX(forceNeg(Math.min((V.rep * 0.06), 700)), "PCactions");
	} else if (V.PC.career === "child prostitute") {
		r.push(`你的名声如此显赫，社会终于接受了你过去身为童妓的经历。`);
	}
	if (isPCCareerInCategory("servant") && V.rep < 12000 - enduringRep) {
		r.push(`社会 <span class="red">frowns</span> over being run by an ex-`);
		if (V.PC.title === 1) {
			r.push(`butler,`);
		} else {
			r.push(`maid,`);
		}
		r.push(`尽管他们之前的主人曾何等显赫。`);
		repX(forceNeg(Math.min((V.rep * 0.05), 500)), "PCactions");
	} else if (isPCCareerInCategory("servant")) {
		r.push(`你的名声如此显赫，社会已经接受了你的旧业，尽管一位显赫的奴隶主曾经不过是个卑微的仆人，这有多么不寻常。`);
	}
	if (V.PC.career === "gang" && V.rep < 15000 - enduringRep) {
		r.push(`社会 <span class="red">frowns</span> 而不是由一名前帮派头目掌管，无论他们曾经多么强大。`);
		repX(forceNeg(Math.min((V.rep * 0.05), 500)), "PCactions");
	} else if (V.PC.career === "hoodlum" && V.rep < 16000 - enduringRep) {
		r.push(`社会 <span class="red">dislikes</span> 被某个下三滥的恶棍经营着，无论多少 "street cred" they may have once held.`);
		repX(forceNeg(Math.min((V.rep * 0.05), 500)), "PCactions");
	} else if (V.PC.career === "street urchin" && V.rep < 20000 - enduringRep) {
		r.push(`社会 <span class="red">hates</span> 被某个流浪街头的鼠辈经营着; 你究竟是怎么走到这一步的，让他们百思不得其解。`);
		repX(forceNeg(Math.min((V.rep * 0.06), 600)), "PCactions");
	} else if (V.PC.career === "BlackHat" && V.rep < 15000 - enduringRep) {
		r.push(`社会 <span class="red">dislikes</span> 被一个如此擅长挖掘秘密的人经营着，尤其是当他们过去曾为出价最高者做这种事时。`);
		repX(forceNeg(Math.min((V.rep * 0.05), 500)), "PCactions");
	} else if (V.PC.career === "hacker" && V.rep < 16000 - enduringRep) {
		r.push(`社会 <span class="red">dislikes</span> 被一个如此擅长挖掘秘密的人经营着，尤其是当他们只是图个乐子时。`);
		repX(forceNeg(Math.min((V.rep * 0.05), 500)), "PCactions");
	} else if (V.PC.career === "script kiddy" && V.rep < 18000 - enduringRep) {
		r.push(`社会 <span class="red">dislikes</span> 被一个对乐趣抱有如此鲁莽且破坏性想法的人经营着。`);
		repX(forceNeg(Math.min((V.rep * 0.05), 500)), "PCactions");
	} else if (isPCCareerInCategory("gang") || isPCCareerInCategory("BlackHat")) {
		r.push(`你的声誉已经足够强大，社会已经开始接受你的背景，将其视为你形象的一部分。`);
	}

	if (V.PCSlutContacts === 2) {
		r.push(`You are actively starring in pornographic videos. While they are rather exclusive, <span class="red">但仍有一些会泄露到公众之中,</span> harming your image.`);
		repX(-50, "PCactions");
		if (canGetPregnant(V.PC)) {
			r.push(`考虑到你所有的拍摄都不使用安全套，从你身上泄露出来的还不止这些。`);
			knockMeUp(V.PC, 20, 2, -5);
		}
	}

	if (FutureSocieties.isActive('FSRomanRevivalist')) {
		if (V.mercenaries > 0) {
			r.push(`社会 <span class="green">approves</span> 关于你如何为国家的防御提供保障，新罗马的所有公民都应如此。`);
			FutureSocieties.Change("Roman Revivalist", V.mercenaries);
		}
		if (slaveCount() > 20 && V.cash > 50000) {
			r.push(`社会 <span class="green">strongly approves</span> 关于你的财富与繁荣，这些目标适合`);
			if (V.PC.customTitle) {
				r.push(`${V.PC.customTitle}`);
			} else if (V.PC.title === 1) {
				r.push(`new Roman man.`);
			} else {
				r.push(`rising Roman lady.`);
			}
			FutureSocieties.Change("Roman Revivalist", 5);
		}
		if (V.language !== App.Data.FutureSociety.records.FSRomanRevivalist.language) {
			r.push(`Continuing to use ${V.language} as the lingua franca of ${V.arcologies[0].name} rather than the storied Latin <span class="red">disappoints</span> 社会，并使人们对你的复兴计划产生怀疑。`);
			FutureSocieties.Change("Roman Revivalist", -2);
		}
	} else if (FutureSocieties.isActive('FSAztecRevivalist')) {
		if (V.PC.visualAge >= 35) {
			r.push(`社会 <span class="green">approves</span> 关于你的年事渐长，这符合阿兹特克关于人民需要经验丰富的领导者的古老理想。`);
			FutureSocieties.Change("Aztec Revivalist", 1);
		}
		if (V.HeadGirlID === 0) {
			r.push(`社会 <span class="red">disapproves</span> 关于你没有女班长作为顾问和助手。`);
			FutureSocieties.Change("Aztec Revivalist", -2);
		} else {
			r.push(`社会 <span class="green">approves</span> 你依赖女班长作为顾问和助手。`);
			FutureSocieties.Change("Aztec Revivalist", 2);
		}
		if (V.PC.skill.warfare < 0) {
			r.push(`社会 <span class="red">greatly disapproves</span> 你在战争艺术上的软弱。`);
			FutureSocieties.Change("Aztec Revivalist", -4);
		} else if (V.PC.skill.warfare < 50) {
			r.push(`社会 <span class="red">disapproves</span> 你未受过适当的战争艺术训练。`);
			FutureSocieties.Change("Aztec Revivalist", -2);
		} else {
			r.push(`社会 <span class="green">approves</span> 拥有一位受过战争艺术训练的领袖。`);
			FutureSocieties.Change("Aztec Revivalist", 2);
		}
		if (V.language !== App.Data.FutureSociety.records.FSAztecRevivalist.language) {
			r.push(`Continuing to use ${V.language} as the lingua franca of ${V.arcologies[0].name} rather than the revived Nahuatl <span class="red">disappoints</span> 社会，并使人们对你的复兴计划产生怀疑。`);
			FutureSocieties.Change("Aztec Revivalist", -3);
		}
	} else if (FutureSocieties.isActive('FSNeoImperialist')) {
		if (V.mercenaries > 0) {
			r.push(`社会 <span class="green">approves</span> 你强烈的军国主义和精锐雇佣兵，因为你的帝国征服传统将军事成功置于一切之上。`);
			FutureSocieties.Change("Neo-Imperialist", V.mercenaries);
		}
		if (slaveCount() > 20 && V.cash > 50000) {
			r.push(`社会 <span class="green">strongly approves</span> 你的巨大财富与繁荣，这正是一位`);
			if (V.PC.customTitle) {
				r.push(`${V.PC.customTitle}.`);
			} else if (V.PC.title === 1) {
				r.push(`proper Imperial noble.`);
			} else {
				r.push(`graceful Imperial noble.`);
			}
			FutureSocieties.Change("Neo-Imperialist", 5);
		}
		if (V.cash < 1000) {
			r.push(`社会 <span class="red">disapproves</span> of your poverty; 人们认为帝国统治者手头现金如此之少是完全不合适的，这显示出你统治的软弱。`);
			FutureSocieties.Change("Neo-Imperialist", -2);
		}
		if (V.PC.skill.warfare < 0) {
			r.push(`社会 <span class="red">greatly disapproves</span> of your weakness in combat. The core duty of any Imperial noble is to fight, and your failure to understand the art of war is an unacceptable weakness.`);
			FutureSocieties.Change("Neo-Imperialist", -4);
		} else if (V.PC.skill.warfare < 50) {
			r.push(`社会 <span class="red">disapproves</span> 你缺乏战争艺术的训练，因为战斗是任何帝国贵族的首要职责。`);
			FutureSocieties.Change("Neo-Imperialist", -2);
		} else {
			r.push(`社会 <span class="green">approves</span> of having a leader who is a capable warrior. Your strength in battle is proof of your indisputable right to rule.`);
			FutureSocieties.Change("Neo-Imperialist", 2);
		}
	} else if (FutureSocieties.isActive('FSEgyptianRevivalist')) {
		const racialVarieties = new Set(getSlaves().map((s) => s.race));
		if (racialVarieties.size > 4) {
			r.push(`社会 <span class="green">strongly approves</span> 拥有琳琅满目的不同种族，这推进了古埃及世界主义性奴役的理想。`);
			FutureSocieties.Change("Egyptian Revivalist", 5);
		}
		if (V.language !== App.Data.FutureSociety.records.FSEgyptianRevivalist.language) {
			r.push(`Continuing to use ${V.language} as the lingua franca of ${V.arcologies[0].name} rather than revived Ancient Egyptian <span class="red">disappoints</span> 社会，并使人们对你的复兴计划产生怀疑。`);
			FutureSocieties.Change("Egyptian Revivalist", -2);
		}
	} else if (FutureSocieties.isActive('FSEdoRevivalist')) {
		const threshold = Math.trunc(V.rep / 2000);
		if (getSlaves().filter(s => [Job.CLUB, Job.DJ, Job.PUBLIC].includes(s.assignment) || (s.assignment === Job.RECRUITER && V.recruiterTarget === "other arcologies" && V.arcologies[0].influenceTarget !== -1)).size <= threshold) {
			r.push(`社会 <span class="red">disapproves</span> 未能通过提供数量与你的声誉相称的公仆或俱乐部奴隶来促进文化发展。`);
			FutureSocieties.Change("Edo Revivalist", -2);
		} else {
			r.push(`社会 <span class="green">approves</span> 通过提供数量与你的声誉相称的公仆和俱乐部奴隶来促进文化发展。`);
			FutureSocieties.Change("Edo Revivalist", 2);
		}
		if (V.language !== App.Data.FutureSociety.records.FSEdoRevivalist.language) { //
			r.push(`Continuing to use ${V.language} as the lingua franca of ${V.arcologies[0].name} rather than pure Japanese <span class="red">disappoints</span> 社会，并使人们对你的复兴计划产生怀疑。`);
			FutureSocieties.Change("Edo Revivalist", -2);
		}
	} else if (FutureSocieties.isActive('FSArabianRevivalist')) {
		if (haremLength() < V.rep / 3500) {
			r.push(`社会 <span class="red">disapproves</span> 你的后宫规模太小，使你感到主人套房里的泄欲玩具或奴隶数量不足以匹配你的声誉。`);
			FutureSocieties.Change("Arabian Revivalist", -2);
		} else {
			r.push(`社会 <span class="green">approves</span> 你的后宫规模使你感到，主人套房里的泄欲玩具和奴隶数量足以匹配你的声誉。`);
			FutureSocieties.Change("Arabian Revivalist", 2);
		}
		if (V.language !== App.Data.FutureSociety.records.FSArabianRevivalist.language) {
			r.push(`Continuing to use ${V.language} as the lingua franca of ${V.arcologies[0].name} 而不是神的话语传给穆罕默德时所用的阿拉伯语 <span class="red">disappoints</span> 社会，并使人们对你的复兴计划产生怀疑。`);
			FutureSocieties.Change("Arabian Revivalist", -2);
		}
	} else if (FutureSocieties.isActive('FSChineseRevivalist')) {
		if (V.HeadGirlID === 0) {
			r.push(`社会 <span class="red">disapproves</span> 由于你未能按照适当的帝国管理要求依靠一位女班长,`);
			FutureSocieties.Change("Chinese Revivalist", -2);
		} else {
			r.push(`社会 <span class="green">approves</span> 由于你按照适当的帝国管理要求依靠了一位女班长,`);
			FutureSocieties.Change("Chinese Revivalist", 2);
		}
		if (V.RecruiterID === 0) {
			r.push(`<span class="red">disapproves</span> 由于你未能维持一名招募官来扩张中原王国,`);
			FutureSocieties.Change("Chinese Revivalist", -2);
		} else {
			r.push(`<span class="green">approves</span> 由于你维持了一名招募官来扩张中原王国,`);
			FutureSocieties.Change("Chinese Revivalist", 2);
		}
		if (V.BodyguardID === 0) {
			r.push(`and <span class="red">disapproves</span> 因为您未能像正规帝国宫殿应有的那样配备一名贴身侍卫。`);
			FutureSocieties.Change("Chinese Revivalist", -2);
		} else {
			r.push(`and <span class="green">approves</span> 因为您像正规帝国宫殿应有的那样配备了一名贴身侍卫。`);
			FutureSocieties.Change("Chinese Revivalist", 2);
		}
		if (V.language !== App.Data.FutureSociety.records.FSChineseRevivalist.language) {
			r.push(`Continuing to use ${V.language} as the lingua franca of ${V.arcologies[0].name} 而非中原之地的汉语 <span class="red">disappoints</span> 社会，并使人们对你的复兴计划产生怀疑。`);
			FutureSocieties.Change("Chinese Revivalist", -2);
		}
	} else if (FutureSocieties.isActive('FSAntebellumRevivalist')) {
		if (App.Entity.facilities.servantsQuarters.totalEmployeesCount < Math.round(V.rep / 2000)) {
			r.push(`社会 <span class="red">disapproves</span> 因为您缺少女仆和仆役，与您所谓的南方贵族身份不相称。`);
			FutureSocieties.Change("Antebellum Revivalist", -2);
		} else {
			r.push(`社会 <span class="green">approves</span> 因为您雇佣的家政工人数量。`);
			FutureSocieties.Change("Antebellum Revivalist", 2);
		}
		if (V.language !== "English") {
			r.push(`Continuing to use ${V.language} as the lingua franca of ${V.arcologies[0].name} rather than pure American English <span class="red">disappoints</span> 社会，并使人们对你的复兴计划产生怀疑。`);
			FutureSocieties.Change("Antebellum Revivalist", -2);
		}
		if (FutureSocieties.isActive('FSSubjugationist')) {
			r.push(`社会 <span class="green">approves</span> 同时推崇战前复兴主义与奴役主义。`);
			FutureSocieties.Change("Antebellum Revivalist", 1);
			FutureSocieties.Change("Subjugationist", 1);
		}
		if (FutureSocieties.isActive('FSSupremacist')) {
			r.push(`社会 <span class="green">approves</span> 同时推崇战前复兴主义与至上主义。`);
			FutureSocieties.Change("Antebellum Revivalist", 1);
			FutureSocieties.Change("Supremacist", 1);
		}

		// 200 is probably a bit ridiculous side, but might as well give a fun little reward for it
		const slavesLength = slaveCount();
		if (slavesLength >= 200) {
			r.push(`Society is in <span class="green">awe</span> 凭借你那规模庞大的奴隶群。`);
			FutureSocieties.Change("Antebellum Revivalist", 25);
		} else if (slavesLength >= 100) {
			r.push(`Society is <span class="green">impressed</span> 凭借你拥有的奴隶数量。`);
			FutureSocieties.Change("Antebellum Revivalist", 10);
		} else if (slavesLength >= 50) {
			r.push(`Society holds <span class="green">great respect</span> 因为您拥有的奴隶数量。`);
			FutureSocieties.Change("Antebellum Revivalist", 5);
		} else if (slavesLength >= 25) {
			r.push(`社会 <span class="green">approves</span> 关于您拥有的奴隶数量。`);
			FutureSocieties.Change("Antebellum Revivalist", 3);
		} else if (slavesLength >= 10) {
			r.push(`社会 <span class="green">slightly approves</span> 关于您拥有的奴隶数量。`);
			FutureSocieties.Change("Antebellum Revivalist", 1);
		} else if (slavesLength >= 5) {
			r.push(`社会对您拥有的奴隶数量既不赞成也不反对，但如果您的奴隶数量增加或减少，社会会相应地表示赞成或反对。`);
		} else {
			r.push(`Society finds it <span class="green">strange</span> 以您这样的身份，却只拥有这么少的奴隶。`);
			FutureSocieties.Change("Antebellum Revivalist", -1);
		}

		if (V.PC.skill.slaving >= 100) {
			r.push(`Society at large is <span class="green">envious</span> 因为您在奴役方面拥有非凡的技能与才能。`);
			FutureSocieties.Change("Antebellum Revivalist", 4);
		} else if (V.PC.skill.slaving >= 80) {
			r.push(`社会 <span class="green">admires</span> 像您这样的专家级奴隶贩子。`);
			FutureSocieties.Change("Antebellum Revivalist", 3);
		} else if (V.PC.skill.slaving >= 60) {
			r.push(`社会 <span class="green">appreciates</span> 像您这样技艺娴熟的奴隶贩子。`);
			FutureSocieties.Change("Antebellum Revivalist", 2);
		} else if (V.PC.skill.slaving >= 40) {
			r.push(`社会 <span class="green">respects</span> 像您这样称职的奴隶贩子。`);
			FutureSocieties.Change("Antebellum Revivalist", 1);
		} else if (V.PC.skill.slaving >= 20) {
			r.push(`社会希望您能成为更优秀的奴隶贩子，但这也不被视为极大的耻辱。`);
		} else if (V.PC.skill.slaving >= 0) {
			r.push(`Society is <span class="red">disappointed</span> 关于您对奴隶行业缺乏了解。`);
			FutureSocieties.Change("Antebellum Revivalist", -1);
		} else if (V.PC.skill.slaving >= -40) {
			r.push(`社会 <span class="red">dislikes</span> your ignorance of slaving.`);
			FutureSocieties.Change("Antebellum Revivalist", -2);
		} else if (V.PC.skill.slaving >= -80) {
			r.push(`Society experiences <span class="red">secondhand embarrassment</span> 当它目睹你作为奴隶贩子的才能时。`);
			FutureSocieties.Change("Antebellum Revivalist", -3);
		} else {
			r.push(`Society is <span class="red">shocked and amused</span> 你是个如此笨手笨脚的奴隶贩子。`);
			FutureSocieties.Change("Antebellum Revivalist", -4);
		}
	}

	let noEugenics;
	let yesEugenics;
	if (FutureSocieties.isActive('FSRepopulationFocus')) {
		if (policies.countEugenicsSMRs() > 0) {
			r.push(`社会 <span class="red">disapproves</span> of your policies sterilizing potential mothers. Your insistence on eugenics hinders adoption of your new society.`);
			noEugenics = -1 * policies.countEugenicsSMRs();
			FutureSocieties.Change("Repopulationist", noEugenics);
		}
	} else if (FutureSocieties.isActive('FSPaternalist')) {
		if (policies.countEugenicsSMRs() > 0) {
			r.push(`社会 <span class="red">disapproves</span> 你的强制绝育奴隶的政策，尤其是当这些政策扼杀了他们体内孕育的生命时。`);
			noEugenics = -1 * policies.countEugenicsSMRs();
			FutureSocieties.Change("Paternalist", noEugenics);
		}
	} else if ((FutureSocieties.isActive('FSRestart')) && !FutureSocieties.isActive('FSPaternalist')) {
		if (policies.countEugenicsSMRs() > 0 && V.arcologies[0].FSRestartSMR !== 1) {
			r.push(`社会 <span class="green"> approves</span> 你的奴隶优生政策，让人们逐渐接受更彻底的优生学。`);
			yesEugenics = policies.countEugenicsSMRs();
			FutureSocieties.Change("Eugenics", yesEugenics);
			V.failedElite -= (1 * policies.countEugenicsSMRs());
		} else if (V.arcologies[0].FSRestartSMR === 1) {
			V.failedElite -= (2 * policies.countEugenicsSMRs());
		}
	}

	if (FutureSocieties.isActive('FSRepopulationFocus') && V.birthsTotal > 0) {
		r.push(`你带到这个世上的孩子数量 <span class="green">pleases</span> your citizens.`);
		if (V.birthsTotal < 1000) {
			repX(V.birthsTotal, "PCactions");
		} else {
			repX(1000, "PCactions");
		}
	}

	if (V.shelterAbuse > 5) {
		if (FutureSocieties.isActive('FSPaternalist')) {
			r.push(`You are on the Slave Shelter's public list of abusive slaveowners. Society <span class="red">disapproves</span> 对你冒犯这样一家备受推崇的慈善机构。`);
			FutureSocieties.Change("Paternalist", -2);
		} else if (FutureSocieties.isActive('FSDegradationist')) {
			r.push(`You are on the Slave Shelter's public list of abusive slaveowners. Your citizens find this hilarious, and <span class="green">approve</span> 对你占了一群傻瓜的便宜。`);
			FutureSocieties.Change("Degradationist", 2);
		}
	}

	if (V.TCR.schoolPresent === 1) {
		if (FutureSocieties.isActive('FSRestart')) {
			r.push(`Your Eugenics focused society <span class="red">disagrees</span> with the local branch of The Cattle Ranch's views on slave breeding. Until society sees them as nothing more than mindless cattle and not human, they are in conflict with current reproduction standards.`);
			FutureSocieties.Change("Eugenics", -1);
		} else if (FutureSocieties.isActive('FSPaternalist')) {
			r.push(`While they can't stop what happens to slaves outside of your arcology, they can <span class="red">disapprove and protest</span> 你允许一个在精神与肉体上施虐的养牛场在你的生态建筑中设立分部。`);
			FutureSocieties.Change("Paternalist", -2);
		}
	}

	if (V.policies.cash4Babies === 1) {
		if (FutureSocieties.isActive('FSDegradationist')) {
			r.push(`社会 <span class="green">approves</span> 对你苛待奴隶婴儿的行为。`);
			repX(5 * V.FSSingleSlaveRep * (V.arcologies[0].FSDegradationist / V.FSLockinLevel), "babyTransfer");
		} else if (FutureSocieties.isActive('FSRestart')) {
			if (V.eugenicsFullControl !== 1) {
				r.push(`The Societal Elite <span class="red">strongly disapproves</span> 你为下层阶级创造了生育并出售婴儿的经济激励，从而阻碍了人们对你新社会的接受。`);
				V.failedElite += 5;
			} else {
				r.push(`社会 <span class="red">strongly disapproves</span> 你为下层阶级创造了生育并出售婴儿的经济激励，从而阻碍了人们对你新社会的接受。`);
			}
			V.arcologies[0].FSRestart -= V.FSSingleSlaveRep;
			repX(forceNeg((5 * V.FSSingleSlaveRep * (V.arcologies[0].FSRestart / V.FSLockinLevel)) + (V.rep / 40)), "babyTransfer");
		} else if (FutureSocieties.isActive('FSPaternalist')) {
			r.push(`社会 <span class="red">greatly despises</span> 你对奴隶婴儿的虐待。`);
			repX(forceNeg((25 * V.FSSingleSlaveRep * (V.arcologies[0].FSPaternalist / V.FSLockinLevel)) + (V.rep / 20)), "babyTransfer");
		} else if (FutureSocieties.isActive('FSRepopulationFocus')) {
			r.push(`社会 <span class="red">disapproves</span> 你对未来人口的虐待，阻碍了人们接受你的新社会。`);
			V.arcologies[0].FSRepopulationFocus -= V.FSSingleSlaveRep;
			repX(forceNeg((5 * V.FSSingleSlaveRep * (V.arcologies[0].FSRepopulationFocus / V.FSLockinLevel)) + (V.rep / 20)), "babyTransfer");
		} else {
			r.push(`Your citizens <span class="red">disapprove</span> 你对奴隶儿童的虐待。`);
			repX(forceNeg(V.rep / 20), "babyTransfer");
		}
	}

	if (V.policies.mixedMarriage === 1) {
		r.push(`Your citizens`);
		if (V.arcologies[0].FSPaternalist >= 80) {
			r.push(`are so paternalistic that they <span class="green">approve</span> of`);
			FutureSocieties.Change("Paternalist", 2);
		} else if (V.arcologies[0].FSPaternalist >= 40) {
			r.push(`are paternalistic enough to tolerate`);
		} else {
			r.push(`<span class="red">disapprove</span> of`);
			repX(-50, "PCactions");
		}
		r.push(`你支持公民与奴隶之间的婚姻。`);
	}

	let care;
	if (V.citizenOrphanageTotal > 0) {
		if (FutureSocieties.isActive('FSPaternalist')) {
			r.push(`The public <span class="green">approves</span> of the way you'供养你的${num(V.citizenOrphanageTotal)}名奴隶' 将儿童作为公民抚养。`);
			FutureSocieties.Change("Paternalist", V.citizenOrphanageTotal);
			if (V.privateOrphanageTotal > 0) {
				r.push(`Raising ${num(V.privateOrphanageTotal)} 私自抚养奴隶的孩子被认为更加 <span class="green">impressive.</span>`);
				care = V.privateOrphanageTotal * 2;
				FutureSocieties.Change("Paternalist", care);
			}
		} else if (FutureSocieties.isActive('FSDegradationist')) {
			r.push(`The public <span class="red">disapproves</span> of the way you're providing for ${num(V.citizenOrphanageTotal)} 将奴隶的孩子抚养为公民。`);
			care = -V.citizenOrphanageTotal;
			FutureSocieties.Change("Degradationist", care);
			if (V.privateOrphanageTotal > 0) {
				r.push(`幸运的是，你私自抚养奴隶孩子的行为并未公开。`);
			}
		}
	} else if (V.privateOrphanageTotal > 0) {
		if (FutureSocieties.isActive('FSPaternalist')) {
			r.push(`Raising ${num(V.privateOrphanageTotal)} 私自抚养奴隶的孩子被认为极其 <span class="green">impressive.</span>`);
			care = V.privateOrphanageTotal * 2;
			FutureSocieties.Change("Paternalist", care);
		} else if (FutureSocieties.isActive('FSDegradationist')) {
			r.push(`幸运的是，你私自抚养奴隶孩子的行为并未公开。`);
		}
	}
	if (V.breederOrphanageTotal > 0 && FutureSocieties.isActive('FSRepopulationFocus')) {
		r.push(`The public <span class="green">approves</span> of the way you'已经将${num(V.breederOrphanageTotal)}名奴隶献出' 将孩子抚养为未来的繁殖者。`);
		const futureBreeders = Math.round(((V.breederOrphanageTotal / 100) + 1));
		FutureSocieties.Change("Repopulationist", futureBreeders);
	}

	if (FutureSocieties.isActive('FSNull')) {
		r.push(`Your cultural openness <span class="green">helps your reputation,</span> 因为很少有公民对你宽容的做法有异议。`);
		repX(50 * V.FSSingleSlaveRep * (V.arcologies[0].FSNull / V.FSLockinLevel), "policies");
	}

	if (V.arcologies[0].FSRestartLaw === 1) {
		r.push(`你要求非精英阶层缴纳额外税款或接受绝育的法律 <span class="red">agitates</span> some of your citizens, but they don't matter. Only your <span class="green">pleased</span> elite do.`);
		repX(-100, "policies");
		V.failedElite -= 1;
	}

	if (V.arcologies[0].FSHedonisticDecadenceLaw === 1) {
		r.push(`你的政策通过新商业带来的蓬勃繁荣 <span class="green">builds your reputation,</span> 因为几乎每个公民都有可满足其渴望的东西。`);
		repX(100, "policies");
	}

	if (V.arcologies[0].FSIntellectualDependencyLaw === 1) {
		r.push(`你为保护残障人士所设立的保护措施 <span class="green">adds to your reputation,</span> 因为每位公民最终都会发现自己能从中受益。`);
		repX(100, "policies");
	}

	if (V.policies.SMR.frigiditySMR === 1) {
		r.push(`你关于奴隶性欲的市场法规 <span class="red">outrages</span> 你的公民寻求性奴隶，因为只有对性不感兴趣的奴隶可供选择。`);
		repX(-250, "policies");
	}

	if (!FutureSocieties.isActive('FSHedonisticDecadence')) {
		if (isHorny(V.PC)) {
			r.push(`Some citizens <span class="red">criticize</span> 你近期的决定，假设它们可能是用下半身而不是脑子做出的。`);
			repX(-10, "PCactions");
		}
		if (V.PC.addict > 10) {
			r.push(`催情剂成瘾者神经质的本性导致一些市民 <span class="red">distrust</span> you.`);
			repX(forceNeg(V.PC.addict), "PCactions");
		}
	}
	const badRumors = getRumors();
	if (badRumors > 0) {
		if (badRumors > 100) {
			r.push(`共有 <span class="red">severe and devastating rumors</span> 关于你的传闻在生态建筑中扩散。`);
			repX(forceNeg(100 * badRumors), "PCactions");
			V.enduringRep = 0;
		} else if (badRumors > 75) {
			r.push(`共有 <span class="red">severe rumors</span> 关于你的传闻在生态建筑中扩散。`);
			repX(forceNeg(20 * badRumors), "PCactions");
		} else if (badRumors > 50) {
			r.push(`共有 <span class="red">bad rumors</span> 关于你的传闻在生态建筑中扩散。`);
			repX(forceNeg(10 * badRumors), "PCactions");
		} else if (badRumors > 25) {
			r.push(`共有 <span class="red">rumors</span> 关于你的传闻在生态建筑中扩散。`);
			repX(forceNeg(5 * badRumors), "PCactions");
		} else if (badRumors > 10) {
			r.push(`共有 <span class="red">minor rumors</span> 关于你的传闻在生态建筑中扩散。`);
			repX(forceNeg(2 * badRumors), "PCactions");
		} else {
			r.push(`The occasional rumor about you can be heard throughout the arcology.`);
			repX(forceNeg(1 * badRumors), "PCactions");
		}
	}
	if (V.rapedThisWeek) {
		let rapeFameDec = 25 + V.rapedThisWeek * 75;
		r.push(`There's ${badRumors ? "also " : ""}a <span class="red">rumor you've been raped${V.PC.counter.raped ? " again" : ""}.</span>`);
		if (V.rep < 3000) {
			r.push(`由于你几乎无人知晓，这则谣言几乎没有引起注意。`);
			rapeFameDec *= V.rep / 10000;
		} else if (V.rep < 6000) {
			r.push(`由于你不太有名，这则谣言几乎没有引起注意。`);
			rapeFameDec *= V.rep / 10000;
		} else if (V.rep < 9000) {
			r.push(`由于你不太出名，这则谣言没有造成太大影响。`);
			rapeFameDec *= V.rep / 10000;
		}
		if (V.arcologies[0].FSChattelReligionistLaw === 1) {
			r.push(`先知已被玷污，这是亵渎神圣之举。`);
			rapeFameDec *= 1.2;
		} else if (FutureSocieties.isActive("FSAntebellumRevivalist")) {
			if (V.SecExp.edicts.weaponsLaw > 0) {
				r.push(`你的市民因获准携带武器以防卫可能的袭击而感到安心。`);
				rapeFameDec *= .8;
			} else {
				r.push(`如果允许你的市民携带武器以防卫可能的袭击，他们会感到更安全。`);
				rapeFameDec *= 1.2;
			}
		} else if (FutureSocieties.isActive("FSSubjugationist") && V.PC.race === V.arcologies[0].FSSubjugationistRace) {
			r.push(`你的市民认为你被强暴是稀松平常的，因为你是 ${V.PC.race}.`);
			rapeFameDec *= .5;
		} else if (FutureSocieties.isActive("FSSupremacist") && V.PC.race === V.arcologies[0].FSSupremacistRace) {
			r.push(`你的市民认为你被强暴是暴行，因为你是 ${V.PC.race}.`);
			rapeFameDec *= 1.2;
		} else if (FutureSocieties.isActive("FSRepopulationFocus") && (isFertile(V.PC) || ((V.PC.vagina >= 0 || V.PC.mpreg) && V.PC.preg < 10))) {
			r.push(`总的来说，你的市民希望至少你已经怀孕了。`);
			rapeFameDec *=.9;
		}
		if (V.arcologyUpgrade.drones !== 1) {
			r.push(`缺乏安全保障让人们感到恐惧。`);
			rapeFameDec *= 1.3;
		}
		if (V.policies.sexualOpenness === 1) {
			if (FutureSocieties.isActive("FSNull")) {
				r.push(`由于你表现出对被插入的兴趣，许多人认为这不算真正的强奸，认为你只是在和某个朋友玩角色扮演。`);
				rapeFameDec *= .4;
			} else {
				r.push(`由于你表现出对被插入的兴趣，许多人认为你是自找的，并不太当回事。`);
				rapeFameDec *= .6;
			}
		}
		rapeFameDec = Math.clamp(Math.floor(rapeFameDec), 0, 250);
		repX(forceNeg(rapeFameDec), "PCactions");
		V.PC.counter.raped = (V.PC.counter.raped || 0) + V.rapedThisWeek;
		V.rapedThisWeek = 0;
	}

	if (V.FCNNstation === 1) {
		r.push(`招待自由城市新闻网络会带来 <span class="green">approval</span> 来自那些仍将新闻自由视为美德的人。`);
		repX(500, "policies");
	}

	App.Events.addParagraph(el, r);
	r = [];
	const repGain = hashSum(V.lastWeeksRepIncome);
	repLoss = hashSum(V.lastWeeksRepExpenses);
	if (repGain > repLoss) {
		r.push(App.UI.DOM.makeElement("span", `本周你的声望上升了。`, "green"));
	} else if (repGain < repLoss) {
		r.push(App.UI.DOM.makeElement("span", `本周你的声望下降了。`, "red"));
	}


	if (isNaN(V.rep)) {
		r.push(App.UI.DOM.makeElement("p", `Error: 声望值超出可接受范围，请报告此问题`, "red"));
	}

	if (V.rep > 20000) {
		r.push(`Your reputation is capped.`);
	} else if (V.rep - V.enduringRep > 7500) {
		r.push(`你的声望衰减基础速率非常高。`);
	} else if (V.rep - V.enduringRep > 5000) {
		r.push(`你的声望衰减基础速率很高。`);
	} else if (V.rep - V.enduringRep > 2500) {
		r.push(`你的声望衰减基础速率适中。`);
	} else if (V.rep - V.enduringRep > 0) {
		r.push(`你的声望衰减基础速率很低。`);
	}
	if (V.enduringRep >= 10000) {
		r.push(`你的传奇已臻完美，声望衰减已降至最低水平。`);
		V.enduringRep = 10000;
	}
	if (V.rep > maximumRep) {
		r.push(`Society still believes your control over ${V.arcologies[0].name} to be ${V.maximumRep < 10000 ? "untenable" : "threatened"}, 因此在你找到之前，任何进一步的声望增长都将陷入停滞 ${V.maximumRep < 10000 ? "a way to prove yourself" : "设法巩固你的地位"}.`);
		repX(maximumRep - V.rep, "overflow");
	}

	if (V.policies.alwaysSubsidizeRep === 1) {
		if (V.rep <= 19900) {
			repX(100, "policies");
			r.push(`Reputation subsidized as planned.`);
			if (getRumors() > 1) {
				softenRumors.all();
			}
		} else if (getRumors() > 1) {
			softenRumors.all();
			r.push(`Rumors quelled as planned.`);
		} else {
			cashX(1000, "policies");
			r.push(`本周因你的声望已达上限，声望补贴已被收回。`);
		}
	}

	if (V.failedElite > 1) {
		V.failedElite -= 1;
	}

	softenRumors.all();

	if (V.arcologies[0].FSRestartDecoration === 100) {
		if (V.eugenicsFullControl !== 1) {
			if (V.failedElite > 300) {
				r.push(`The Societal Elite <span class="red">are plotting your demise.</span>`);
			} else if (V.failedElite > 250) {
				r.push(`The Societal Elite <span class="red">正在公开议论你的失败。</span> 安抚他们符合你的最佳利益。`);
			} else if (V.failedElite > 200) {
				r.push(`The Societal Elite <span class="red">are avoiding you.</span> 重新赢得他们的好感是个好主意，除非你想就此消失。`);
			} else if (V.failedElite > 150) {
				r.push(`The Societal Elite <span class="red">停止在你身边交谈。</span> 你也许该多考虑一下自己的行为。`);
			} else if (V.failedElite > 100) {
				r.push(`The Societal Elite <span class="red">seem to dislike you.</span>`);
			} else if (V.failedElite > 50) {
				r.push(`The Societal Elite <span class="red">mutter about you.</span>`);
			} else if (V.failedElite > 0) {
				r.push(`The Societal Elite <span class="red">对你的一些行为提出质疑。</span>`);
			} else {
				r.push(`社会精英对你评价很高。`);
			}
		} else {
			r.push(`社会精英想怎么想就怎么想; 他们知道不该再试图违抗你了。`);
		}
	} else if (FutureSocieties.isActive('FSRestart')) {
		if (V.eugenicsFullControl !== 1) {
			if (V.failedElite > 300) {
				r.push(`社会精英<span class="red">已经厌恶地离开了你的生态建筑。</span>`);
				FutureSocieties.remove("FSRestart");
				repX(forceNeg(10000), "event");
				V.eliteFail = random(30, 100);
				V.eliteFailTimer = 15;
				if (V.eliteFail > V.topClass - 20) {
					V.eliteFail = V.topClass - 20;
				}
				if (V.arcologies[0].prosperity > 50) {
					V.arcologies[0].prosperity -= random(20, 40);
				}
			} else if (V.failedElite > 250) {
				r.push(`社会精英<span class="red">正在公开讨论离开。</span> 安抚他们符合你的最佳利益。`);
			} else if (V.failedElite > 200) {
				r.push(`社会精英<span class="red">正在回避你。</span>重新赢得他们的好感是个好主意，除非你想消失。`);
			} else if (V.failedElite > 150) {
				r.push(`社会精英<span class="red">停止在你周围的交谈。</span>你或许该多考虑一下自己的行为。`);
			} else if (V.failedElite > 100) {
				r.push(`社会精英<span class="red">似乎不喜欢你。</span>`);
			} else if (V.failedElite > 50) {
				r.push(`社会精英 <span class="red">对你窃窃私语。</span>`);
			} else if (V.failedElite > 0) {
				r.push(`社会精英<span class="red">质疑你的一些行为。</span>`);
			} else {
				r.push(`社会精英对你抱有好感。`);
			}
		} else {
			r.push(`社会精英们爱怎么想就怎么想；他们知道不该再试图与你作对。`);
		}
	}
	App.Events.addParagraph(el, r);
	return el;
};
