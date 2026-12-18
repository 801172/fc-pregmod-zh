App.Markets.corporate = function() {
	const el = new DocumentFragment();
	const r = new SpacedTextAccumulator(el);
	let dickVision;
	if (V.corp.SpecGender === 2) {
		dickVision = 100;
	} else if (V.corp.SpecGender === 1) {
		dickVision = 0;
	} else {
		dickVision = V.seeDicks;
	}
	const {
		HeU, heU, HisU, hisU, himU, himselfU, womanU, girlU, womenU
	} = getNonlocalPronouns(dickVision).appendSuffix('U');

	r.push(`你在你公司的旗舰奴隶市场里。`);

	r.push(`这家公司只为这块空间向你支付象征性的租金，但会根据你持有的股份为你在这里购买奴隶提供折扣。此外，让该公司首屈一指的产品在${V.arcologies[0].name}这里销售，会把它们与你联系起来，让你的声誉提升企业品牌。一个漂亮的`);
	if (V.corp.SpecDick === 1 && V.corp.SpecPussy === 1) {
		r.push(`futanari`);
	} else if (V.corp.SpecGender === 2) {
		if (V.corp.SpecBalls === -1) {
			r.push(`clipped`);
		} else {
			r.push(`shemale`);
		}
	}
	r.push(`销售额${V.corp.SpecAge === 3 ? womanU : girlU}`);
	r.push(`穿着性感的套装向你打招呼。${HeU}是被选中的企业奴隶，因其忠诚和智慧，以及为了身体代表品牌。`);
	if (V.corp.SpecHeight === 5) {
		r.push(`甚至在${heU}与你接触之前，${hisU}高耸的身高就让${himU}脱颖而出，吸引了你的目光；近距离看，${heU}更令人印象深刻。`);
	} else if (V.corp.SpecHeight === 1) {
		r.push(`${HeU}矮得你必须低头才能看${himU}。`);
	}
	if (V.corp.SpecInjection === 4) {
		r.push(`${HeU}拥有令人叹为观止的胸部，${hisU}的西装外套有助于支撑；即便如此，其下摆仍超过了${hisU}的肚脐。`);
	} else if (V.corp.SpecInjection === 5) {
		r.push(`${HeU}有着巨大的、充满乳汁的乳房，几乎要从${hisU}的衣裙中溢出。`);
	} else if (V.corp.SpecImplants === 2) {
		r.push(`${HeU}有着巨大的假乳房，高高隆起在${hisU}的胸膛上。`);
	} else if (V.corp.SpecInjection === 3) {
		r.push(`${HeU} 有巨大的胸部和一个漂亮的宽臀，而 ${hisU} 紧身短裙紧紧地包裹着它。`);
	} else if (V.corp.SpecImplants === 1) {
		r.push(`${HeU} 有不错的假双峰胸和硅胶泡泡臀。`);
	} else if (V.corp.SpecInjection === 2) {
		r.push(`${HeU}身材曲线优美，胸部和臀部都很漂亮。`);
	} else if (V.corp.SpecInjection === 1) {
		r.push(`${HeU}有着可爱的小乳房和娇小的臀部。`);
	}
	if (V.corp.SpecCosmetics === 1) {
		r.push(`${HisU} 的脸庞完美无瑕。`);
	}
	if (V.corp.SpecRaces.length === 1 || V.corp.SpecNationality) {
		let corpSpecRace;
		if (V.corp.SpecNationality) {
			corpSpecRace = V.corp.SpecNationality;
		} else if (V.corp.SpecRaces.length > 0) {
			corpSpecRace = jsEither(V.corp.SpecRaces);
		}
		r.push(`${HeU} 的${corpSpecRace}，当然${(V.corp.SpecAccent === 1) ? `, and has a cute accent` : ``}.`);
	}
	if (V.corp.SpecHormones === 1) {
		r.push(`${HisU}的声音柔和而女性化，${heU}冲你眨了眨${hisU}眼睛。`);
	} else if (V.corp.SpecHormones === 2) {
		r.push(`${HeU} 声音低沉，说话果断。`);
	}
	if (V.corp.SpecMuscle === 4) {
		r.push(`${HisU}火辣的身体在${hisU}的套装下线条完美紧致。`);
	} else if (V.corp.SpecMuscle === 5) {
		r.push(`${HisU}的西装经过特别剪裁，以衬托${hisU}明显的肌肉线条。`);
	}
	r.push(`当然，你对公司了如指掌，但销售${V.corp.SpecAge === 3 ? womenU : `${girlU}s`} 这里的人接到长期命令，要把你当作普通顾客一样对待，这样你就能好好地考察市场。奴隶转向`);
	if (V.corp.SpecAmputee !== 1) {
		r.push(`一份关于……的多媒体演示`);
	} else {
		r.push(`a rack of`);
	}
	r.push(`你公司的奴隶们。`);
	r.toParagraph();

	r.push(`${HeU} 解释说，公司会捕获许多人，因此只保留并训练那些符合其产品线的人。`);
	const modifiers = [];
	if (V.corp.Market === 1) {
		r.push(`你公司在你当地的加盟店让你可以享受折扣。`);
		modifiers.push({factor: -0.1, reason: "local corporate franchise"});
		r.push(App.UI.DOM.link(
			"结束此处的企业奴隶销售，并将该区域恢复为标准市场。",
			() => {
				V.corp.Market = 0;
				App.Arcology.cellUpgrade(V.building, App.Arcology.Cell.Market, "Corporate Market", "Markets");
			},
			[],
			"Main"
		));
	}
	r.toParagraph();

	el.append(App.Markets.purchaseFramework("corporate", {modifiers}));

	r.push(`${HisU} 展示完毕，那`);
	if (V.corp.SpecDick === 1 && V.corp.SpecPussy === 1) {
		r.push(`futanari`);
	} else if (V.corp.SpecGender === 2) {
		if (V.corp.SpecBalls === -1) {
			r.push(`clipped`);
		} else {
			r.push(`shemale`);
		}
	}
	r.push(`销售员${V.corp.SpecAge === 3 ? womanU : girlU} 指引你前往库存界面，让你可以浏览公司的奴隶，并走到旁边站定，准备回答任何问题。`);
	if (V.PC.dick !== 0) {
		r.push(`${HeU}让${himselfU}背对着你摆好姿势，并撩起${hisU}裙子露出${hisU}`);
		if (V.corp.SpecInjection > 4) {
			r.push(`gigantic ass`);
		} else if (V.corp.SpecImplants > 0) {
			r.push(`fake ass`);
		} else if (V.corp.SpecInjection === 3) {
			r.push(`big butt`);
		} else if (V.corp.SpecInjection === 2) {
			r.push(`cute butt`);
		} else {
			r.push(`little behind`);
		}
		r.push(`并抬起 ${hisU}的臀部${(V.corp.SpecBalls === -1 && (V.arcologies[0].FSGenderFundamentalist === 0 || V.seeDicks > 0)) ? `, keeping ${hisU} soft cock demurely out of sight` : ``}, if you feel like`);
		if (V.corp.SpecGender === 2 && V.corp.SpecPussy !== 1) {
			r.push(`sodomizing`);
		} else {
			r.push(`fucking`);
		}
		r.push(himU);
	} else {
		r.push(`${HeU}当场跪在${hisU}膝前，让${hisU}的嘴可供使用，如果你想要骑${hisU}的脸的话`);
	}
	r.push(`while you browse.`);
	r.toParagraph();

	const result = App.UI.DOM.appendNewElement("span", el);
	result.append(
		App.UI.DOM.link(
			`Use ${himU}`,
			() => {
				const r = [];
				if (V.PC.dick !== 0) {
					r.push(HisU);
					if (V.corp.SpecGender === 2 && V.corp.SpecPussy !== 1) {
						r.push(`肛门已被精心润滑，你的阴茎很容易滑入其中`);
					} else {
						r.push(`阴道很湿润，你的阴茎很容易滑入 ${himU} 的体内`);
					}
					r.push(`当你打量待售的奴隶时。${HeU}训练有素，使用${hisU}`);
					if (V.corp.SpecGender === 2 && V.corp.SpecPussy !== 1) {
						r.push(`sphincter`);
					} else {
						r.push(`womanly muscles`);
					}
					r.push(`为了让你满意，${heU}熟练地将${himselfU}轻轻推回你身上，几乎做完了所有的工作。当你达到高潮时，${heU}小心地保留住精液，将其留在${himU}内，远离${hisU}漂亮的衣服。`);
				} else {
					r.push(`${HeU}训练有素，包揽了所有活儿。你一躺下并跨坐到${himU}身上，${heU}就立刻开始忙活起来——或者说，抬起头来迎合。${HisU}灵巧的舌头轻轻沿着你的阴唇滑动，先撩起你的期待，然后开始在你阴蒂周围跳起愉悦的舞蹈，再攀上顶峰。你很快就高潮了，${heU}用恰到好处的方式亲吻你的阴户，小心翼翼地延长着这份高潮，直到你再也承受不住，才结束这场口部的拥抱。`);
				}
				jQuery(result).empty().append(r.join(" "));
			}
		)
	);

	return el;
};
