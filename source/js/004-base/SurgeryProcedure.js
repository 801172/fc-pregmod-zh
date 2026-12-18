App.Medicine.Surgery.Procedure = class {
	/**
	 * @param {FC.SlaveState} slave
	 */
	constructor(slave) {
		/**
		 * @type {FC.Util.DiffRecorder<FC.SlaveState>}
		 * @protected
		 */
		this._slave = App.Utils.Diff.getProxy(slave);
	}

	get originalSlave() {
		return this._slave.diffOriginal;
	}

	// eslint-disable-next-line jsdoc/require-returns-check
	/**
	 * @abstract
	 * @returns {string}
	 */
	get name() { throw new Error("方法 'name()' 必须被实现。"); }

	/**
	 * Lowercase and without punctuation at the end.
	 *
	 * @returns {string}
	 */
	get description() { return ""; }

	/**
	 * Additional note to put at the bottom of the tooltip
	 * @returns {string | DocumentFragment | HTMLElement}
	 */
	get note() { return null; }

	/**
	 * May die, but high player skill also reduces health impact.
	 *
	 * In some cases the damage may be applied outside the procedure system, the slave would still be able to die
	 * however. In these cases, invasive needs to be overwritten.
	 *
	 * @returns {boolean}
	 */
	get invasive() { return this.healthCost > 0; }

	/**
	 * Facility controlled aspect of a slave that blocks commitment of the procedure, if any.
	 * @protected
	 * @returns {FC.Facilities.FacilityControlledAspect}
	 */
	get _blockedByFacilityControlledAspect() {
		return null;
	}

	/**
	 * The monetary cost of the surgery.
	 * @returns {number}
	 */
	get cost() {
		return Math.round(this._materialCost + this._workCost);
	}

	/**
	 * Part of the surgery cost related to the required materials
	 * @protected
	 * @returns {number}
	 */
	get _materialCost() {
		return 0;
	}

	/**
	 * Part of the surgery cost related to the work efforts
	 * This is the default cost. Subclasses should base their cost on this value if modifying it.
	 * @example
	 * get _workCost() {
	 *     // Make the surgery 4 times more expensive
	 *     return super._workCost * 4;
	 * }
	 * @protected
	 * @returns {number}
	 */
	get _workCost() {
		// TODO phase out V.surgeryCost and replace with static calculation
		return V.surgeryCost;
	}

	/**
	 * The health impact of a surgery.
	 * @returns {number}
	 */
	get healthCost() { return 0; }

	/**
	 * The value this surgery applies to the relevant slave property. Used by the RA to evaluate the effectiveness of
	 * the surgery. If numeric, it is the delta change, otherwise the result.
	 * @returns {any}
	 */
	get changeValue() { return null; }

	/**
	 * If the procedures will affects an ongoing pregnancy. Used when executing a surgery on an unknown pregnancy.
	 * @returns {boolean}
	 */
	get affectsPregnancy() { return false; }

	/**
	 * If there are any entries, the procedure cannot be applied. The reasons are the array entries.
	 * When overwriting always include disabled reasons of superclasses!
	 *
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 * @returns {Array<string>} May contain HTML
	 */
	disabledReasons(facilityControlledAspects) {
		const reasons = [];

		/* disallow surgery for slaves on certain assignments */
		if (this.originalSlave.assignment === Job.AGENT ||
			this.originalSlave.assignment === Job.AGENTPARTNER) {
			const {his, him} = getPronouns(this.originalSlave);
			reasons.push(`在对${him}进行手术之前，你必须把${this.originalSlave.slaveName}从${his}任务中调回。`);
		}

		const blockedBy = this._blockedByFacilityControlledAspect;
		if (blockedBy !== null && facilityControlledAspects.has(blockedBy)) {
			const {His, him} = getPronouns(this.originalSlave);
			reasons.push(`${His}的指派会自动对${him}执行等价或冲突的手术。`);
		}

		return reasons;
	}

	// eslint-disable-next-line jsdoc/require-returns-check
	/**
	 * @param {boolean} cheat
	 * @returns {[Partial<FC.SlaveState>, App.Medicine.Surgery.SimpleReaction]}
	 */
	apply(cheat) { throw new Error("方法 'apply()' 必须被实现。"); }

	/**
	 * Convenience function to prepare the return value for apply()
	 *
	 * @param {App.Medicine.Surgery.SimpleReaction} reaction
	 * @returns {[Partial<FC.SlaveState>, App.Medicine.Surgery.SimpleReaction]}
	 * @protected
	 */
	_assemble(reaction) {
		return [this._slave.diffChange, reaction];
	}
};
