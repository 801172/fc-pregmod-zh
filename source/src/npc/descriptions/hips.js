/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.hips = function(slave) {
	const r = [];
	const {his} = getPronouns(slave);
	if (slave.hips < -1) {
		if (slave.butt > 2) {
			if (FutureSocieties.isActive('FSHedonisticDecadence')) {
				r.push(`相对于 ${his} 狭窄的臀部而言大得不成比例，但你的享乐主义生态建筑认为这很有吸引力。`);
			} else if (FutureSocieties.isActive('FSTransformationFetishist')) {
				r.push(`相对于 ${his} 窄小的臀部大得不成比例，但你的改造恋物癖生态建筑认为这很有吸引力。`);
			} else if (FutureSocieties.isActive('FSAssetExpansionist')) {
				r.push(`对于${his}狭窄的臀部来说大得不成比例，但在你这个崇尚资产扩张的社会里，这完全没问题。`);
			} else {
				r.push(`<span class="red">相对于${his}窄小的臀部而言大得不成比例</span>。`);
			}
		} else {
			r.push(`而且${his}的髋部非常窄。`);
		}
	} else if (slave.hips < 0) {
		if (slave.butt > 4) {
			if (FutureSocieties.isActive('FSHedonisticDecadence')) {
				r.push(`相对于 ${his} 苗条的臀部而言大得不成比例，但你的享乐主义生态建筑认为这很有吸引力。`);
			} else if (FutureSocieties.isActive('FSTransformationFetishist')) {
				r.push(`相对于 ${his} 紧致的臀部大得不成比例，但你的改造恋物癖生态建筑认为这很有吸引力。`);
			} else if (FutureSocieties.isActive('FSAssetExpansionist')) {
				r.push(`对${his}纤细的臀部来说大得不成比例，但在你这个崇尚资产扩张的社会里，这完全没问题。`);
			} else {
				r.push(`<span class="red">相对于${his}纤细的臀部而言大得不成比例</span>。`);
			}
		} else {
			r.push(`配上${his}匀称的臀部。`);
		}
	} else if (slave.hips > 2) {
		if (slave.butt < 9) {
			r.push(`<span class="red">相对于${his}异常巨大的臀部而言小得不成比例</span>。`);
		} else {
			r.push(`与 ${his} 的硕大臀部相称。`);
		}
	} else if (slave.hips > 1) {
		if (slave.butt < 4 && (!FutureSocieties.isActive('FSSlimnessEnthusiast') || (slave.boobs >= 500))) {
			r.push(`<span class="red">相对于${his}非常宽而言小得不成比例</span>`);
			if (FutureSocieties.isActive('FSSlimnessEnthusiast')) {
				r.push(`臀部，你的生态建筑认为胸部丰满的奴隶拥有这种臀部并不美观。`);
			} else {
				r.push(`hips.`);
			}
		} else {
			r.push(`对${his}极宽的胯部感到受宠若惊。`);
		}
	} else if (slave.hips > 0) {
		if (slave.butt > 8) {
			if (FutureSocieties.isActive('FSHedonisticDecadence')) {
				r.push(`相对于 ${his} 宽阔的臀部而言大得不成比例，但你的享乐主义生态建筑认为这很有吸引力。`);
			} else if (FutureSocieties.isActive('FSTransformationFetishist')) {
				r.push(`相对于 ${his} 宽阔的臀部大得不成比例，但你的改造恋物癖生态建筑认为这很有吸引力。`);
			} else if (FutureSocieties.isActive('FSAssetExpansionist')) {
				r.push(`对于${his}的宽胯来说大得不成比例，不过这对你这个崇尚资产扩张的社会来说倒也无妨。`);
			} else {
				r.push(`<span class="red">相对于${his}宽大的臀部而言大得不成比例</span>。`);
			}
		} else if (slave.butt < 3 && (!FutureSocieties.isActive('FSSlimnessEnthusiast') || (slave.boobs >= 500))) {
			r.push(`<span class="red">显得不成比例地小</span>，相对于${his}宽阔的`);
			if (FutureSocieties.isActive('FSSlimnessEnthusiast')) {
				r.push(`臀部，你的生态建筑认为胸部丰满的奴隶拥有这种臀部并不美观。`);
			} else {
				r.push(`hips.`);
			}
		} else {
			r.push(`配上${his}宽阔的臀部。`);
		}
	} else {
		if (slave.butt > 6) {
			if (FutureSocieties.isActive('FSHedonisticDecadence')) {
				r.push(`相对于 ${his} 女性化的臀部而言大得不成比例，但你的享乐主义生态建筑认为这很有吸引力。`);
			} else if (FutureSocieties.isActive('FSTransformationFetishist')) {
				r.push(`相对于 ${his} 女性化的臀部大得不成比例，但你的改造恋物癖生态建筑认为这很有吸引力。`);
			} else if (FutureSocieties.isActive('FSAssetExpansionist')) {
				r.push(`对于${his}的女性化臀部来说大得不成比例，不过在你们这个资产扩张主义社会里，这完全没问题。`);
			} else {
				r.push(`<span class="red">相对于${his}女性化的臀部而言大得不成比例</span>。`);
			}
		} else if (slave.butt < 2 && (!FutureSocieties.isActive('FSSlimnessEnthusiast') || (slave.boobs >= 500))) {
			r.push(`<span class="red">显得不成比例地小</span>，相对于${his}丰满的`);
			if (FutureSocieties.isActive('FSSlimnessEnthusiast')) {
				r.push(`臀部，你的生态建筑认为胸部丰满的奴隶拥有这种臀部并不美观。`);
			} else {
				r.push(`hips.`);
			}
		} else {
			r.push(`配上${his}丰满的臀部。`);
		}
	}
	return r.join(" ");
};
