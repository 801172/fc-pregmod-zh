App.Medicine.Surgery.SimpleReaction = class {
	/**
	 * If a surgery was invasive a slave can die, but high player skill also has a positive effect on the slaves health
	 * @returns {boolean}
	 */
	get invasive() { return true; }

	get removeJob() { return false; }

	get permanentChanges() { return true; }

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {boolean}
	 */
	_hasEmotion(slave) { return slave.fetish !== Fetish.MINDBROKEN && slave.fuckdoll === 0; }

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.Fetish} fetish
	 * @returns {boolean}
	 * @protected
	 */
	_strongKnownFetish(slave, fetish) {
		return (slave.fetish === fetish && slave.fetishStrength > 60 && slave.fetishKnown === 1);
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 */
	intro(slave, diff) {
		const {he, his, himself} = getPronouns(slave);
		const r = [];

		r.push(`随着远程手术漫长的恢复周期结束，${slave.slaveName}`);
		if (!hasAnyLegs(slave)) {
			r.push(`is carried`);
		} else if (canWalk(slave)) {
			r.push(`walks`);
		} else {
			r.push(`is escorted`);
		}
		r.push(`走出手术室`);
		if (canSee(slave)) {
			r.push(`并在门外的落地镜里瞥见了${himself}。`);
		} else {
			r.push(`并详细说明对${his}身体所做的改造，假设${he}尚未意识到这些改造。`);
		}

		return r;
	}

	/**
	 * @typedef {object} reactionResult
	 * @property {Array<Array<string|HTMLElement>>} longReaction can contain HTML, every array is a new paragraph. Shown when manually applied.
	 * @property {Array<string|HTMLElement>} shortReaction can contain HTML. May be empty. Intended for use with RA.
	 * @property {number} devotion 0 means no change
	 * @property {number} trust 0 means no change
	 */

	/**
	 * @returns {reactionResult}
	 * @protected
	 */
	_createReactionResult() {
		return {
			longReaction: [],
			shortReaction: [],
			devotion: 0,
			trust: 0,
		};
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		return this._createReactionResult();
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @param {reactionResult} previousReaction
	 * @returns {reactionResult}
	 */
	outro(slave, diff, previousReaction) {
		const reaction = this._createReactionResult();
		if (V.PC.skill.medicine < 100) {
			return reaction;
		}

		const {He, he, his, him, himself} = getPronouns(slave);
		const r = [];
		if (this.invasive) {
			r.push(`Since you <span class="springgreen">performed the surgery yourself,</span> and you do an artist's work, ${his} health is <span class="health inc">less affected</span> by the surgery than it would have been if you'd paid some hack to do it remotely.`);
			improveCondition(slave, 5);
		}
		if (this._hasEmotion(slave)) {
			r.push(`${He}在手术期间一直十分清楚是你亲自操刀。`);
			if (reaction.devotion < 0) {
				if (slave.devotion > 50) {
					r.push(`尽管${he}对结果不满，${he}安慰${himself}说，你足够关心，所以才亲自去做。`);
				} else if (slave.devotion >= -20) {
					r.push(`${He} is <span class="gold">even more afraid</span> of you afterward than ${he} would otherwise be. You must seem a cruel and near-omnipotent power to ${him}.`);
					reaction.trust -= 5;
				} else {
					r.push(`${He} is <span class="mediumorchid">even more hateful</span> of you afterward than ${he} would otherwise be. It must seem to ${him} that ${he}'s nothing more than a test subject to you.`);
					reaction.devotion -= 5;
				}
			} else if (this.permanentChanges) {
				if (slave.devotion > 50) {
					r.push(`Since ${he}'s happy with the results, ${he}'s almost beside ${himself} with <span class="hotpink">gratitude,</span> and filled with <span class="mediumaquamarine">admiration</span> of your skill.`);
					reaction.devotion += 4;
					reaction.trust += 4;
				} else if (slave.devotion >= -20) {
					r.push(`${He}对你亲自实施手术深感钦佩。${He}赞赏你拒绝做游手好闲的富人，<span class="hotpink">更喜欢你了。</span>`);
					reaction.devotion += 5;
				} else {
					r.push(`${He} 知道 ${he} 应该感激你亲自做了手术，但这一场合带来的情绪波动对 ${him} 来说太过强烈，这一认知几乎没有留下什么持久的影响。`);
				}
			}
		}

		reaction.longReaction.push(r);
		return reaction;
	}
};

/**
 * @type {Map<string, App.Medicine.Surgery.Reaction>}
 */
App.Medicine.Surgery.ReactionsMap = new Map();

App.Medicine.Surgery.Reaction = class extends App.Medicine.Surgery.SimpleReaction {
	constructor() {
		super();
		// Don't allow overwriting.
		if (App.Medicine.Surgery.ReactionsMap.has(this.key)) {
			throw new Error(`Key "${this.key}" already exists.`);
		}
		App.Medicine.Surgery.ReactionsMap.set(this.key, this);
	}

	// eslint-disable-next-line jsdoc/require-returns-check
	/**
	 * @returns {string}
	 */
	get key() { throw new Error("Method 'key()' must be implemented."); }
};
