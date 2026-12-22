App.Art.GenAI.Ill.TattooPromptPart = class TattooPromptPart extends App.Art.GenAI.PromptPart {
	locations() {
		return {
			arm: !!this.slave.armsTat && this.helper.exposesArms(this.slave.clothes),
			leg: !!this.slave.legsTat && this.helper.exposesLegs(this.slave.clothes),
			shoulder: !!this.slave.shouldersTat && this.helper.exposesArms(this.slave.clothes),
			belly: !!this.slave.bellyTat && this.helper.exposesMidriff(this.slave.clothes),
			breast: !!this.slave.boobsTat && this.helper.exposesBreasts(this.slave.clothes),
			dick: !!this.slave.dickTat && this.slave.dick > 0 && this.helper.exposesCrotch(this.slave.clothes),
			vagina: !!this.slave.vaginaTat && this.slave.vagina > -1 && (this.helper.exposesMidriff(this.slave.clothes) || this.helper.exposesCrotch(this.slave.clothes)),
			lips: !!this.slave.lipsTat,
		};
	}

	/**
	 * @override
	 */
	positive() {
		const parts = [];
		const loc = this.locations();

		// TODO: add tattoo descriptions back in where/when they work
		if (loc.arm) {
			parts.push('手臂纹身');
		}
		if (loc.leg) {
			parts.push('腿部纹身');
		}
		if (loc.shoulder) {
			parts.push('肩部纹身');
		}
		if (loc.belly) {
			// have no effect
			parts.push('腹部纹身');
		}
		if (loc.breast) {
			parts.push('胸部纹身');
		}
		if (loc.dick) {
			// no effect
			// parts.push('阴茎纹身');
		}
		if (loc.vagina) {
			parts.push('阴部纹身');
		}
		if (loc.lips) {
			// no effect
			parts.push('面部纹身');
		}

		return parts;
	}
};
