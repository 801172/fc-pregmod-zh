/** @type {FC.FacilityFramework} */
App.Data.Facilities.pit = {
	baseName: "pit",
	genericName: "Arena",
	jobs: {
		trainee: {
			position: "trainee",
			assignment: Job.ARENA, /* pseudo-assignment for assignmentTransition/assignJob/removeJob */
			publicSexUse: false,
			fuckdollAccepted: false,
			partTime: true,
			commonControlledAspects: []
		},
		fighter: {
			position: "fighter",
			assignment: Job.PIT, /* pseudo-assignment for assignmentTransition/assignJob/removeJob */
			publicSexUse: false,
			fuckdollAccepted: false,
			partTime: true,
			commonControlledAspects: []
		}
	},
	defaultJob: "fighter",
	manager: null,
	decorated: true,
	penthouseFacility: false
};

App.Entity.Facilities.PitFighterJob = class extends App.Entity.Facilities.FacilitySingleJob {
	/**
	 * @param {FC.SlaveState} slave
	 * @returns {string[]}
	 */
	checkRequirements(slave) {
		let r = super.checkRequirements(slave);
		if (slave.breedingMark === 1 && V.propOutcome === 1 && V.eugenicsFullControl !== 1 && FutureSocieties.isActive('FSRestart')) {
			r.push(`${slave.slaveName}不得参加战斗。`);
		}
		if (slave.indentureRestrictions > 1) {
			r.push(`${slave.slaveName} 的契约禁止格斗。`);
		}
		if ((slave.indentureRestrictions > 0) && (this.facility.option("lethal"))) {
			r.push(`${slave.slaveName}的契约禁止致命搏斗。`);
		}
		if (!canWalk(slave)) {
			r.push(`${slave.slaveName}无法独立行走。`);
		}
		if (!canHold(slave)) {
			r.push(`${slave.slaveName} 无法攻击他们的对手。`);
		}
		return r;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {string[]}
	 */
	canEmploy(slave) {
		if (this.isEmployed(slave)) {
			return [`${slave.slaveName} 已被指派在 ${this.facility.name} 中战斗。`];
		}
		return this.checkRequirements(slave);
	}
};

/**
 * The requirements are harsher than for the fighter job, as you can'如果能……就不学习战斗't fight in the first
 * place. That's why we inherit PitFighterJob to keep the base requirements in sync.
 */
App.Entity.Facilities.ArenaTraineeJob = class extends App.Entity.Facilities.PitFighterJob {
	/**
	 * @param {FC.SlaveState} slave
	 * @returns {string[]}
	 */
	checkRequirements(slave) {
		let r = super.checkRequirements(slave);
		if (!App.Entity.Facilities.Job._isBrokenEnough(slave, -20, -50, -20, -51)) {
			r.push(`${slave.slaveName} 抵触情绪太强，不能放心让其持有武器。`);
		}
		if (slave.skill.combat >= 100) {
			r.push(`${slave.slaveName}已没有可学的东西。`);
		}
		return r;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {string[]}
	 */
	canEmploy(slave) {
		if (this.isEmployed(slave)) {
			return [`${slave.slaveName} 已被指派在 ${this.facility.name} 中训练。`];
		}
		if ([Job.AGENT, Job.AGENTPARTNER].includes(slave.assignment)) {
			return [`${slave.slaveName} 在您的生态建筑外有一份工作。`];
		}
		return this.checkRequirements(slave);
	}
};

App.Entity.Facilities.Pit = class extends App.Entity.Facilities.Facility {
	constructor() {
		super(App.Data.Facilities.pit,
			{
				trainee: new App.Entity.Facilities.ArenaTraineeJob(),
				fighter: new App.Entity.Facilities.PitFighterJob(),
			});
	}

	get capacity() {
		return V.pit ? Number.MAX_VALUE : null;
	}

	/** @override */
	occupancyReport(long) {
		if (long) {
			return `${this.hostedSlaves("trainee")} ${this.job("trainee").desc.position} 和 ${this.hostedSlaves("fighter")} ${this.job("fighter").desc.position}`;
		}
		return `真:${this.hostedSlaves("trainee")}+假:${this.hostedSlaves("fighter")}`;
	}
};

App.Entity.facilities.pit = new App.Entity.Facilities.Pit();
