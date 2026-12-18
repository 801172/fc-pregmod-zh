/** @type {FC.FacilityFramework} */
App.Data.Facilities.penthouse = {
	baseName: "penthouse",
	genericName: "Penthouse",
	jobs: {
		rest: {
			position: "Rest",
			assignment: Job.REST,
			publicSexUse: false,
			fuckdollAccepted: true,
			commonControlledAspects: []
		},
		chooseOwn: {
			position: "Choose own",
			assignment: Job.CHOICE,
			publicSexUse: false,
			fuckdollAccepted: false,
			commonControlledAspects: []
		},
		fucktoy: {
			position: "Fucktoy",
			assignment: Job.FUCKTOY,
			publicSexUse: false,
			fuckdollAccepted: true,
			commonControlledAspects: []
		},
		classes: {
			position: "Classes",
			assignment: Job.CLASSES,
			publicSexUse: false,
			fuckdollAccepted: false,
			commonControlledAspects: []
		},
		houseServant: {
			position: "House Servant",
			assignment: Job.HOUSE,
			publicSexUse: false,
			fuckdollAccepted: false,
			commonControlledAspects: []
		},
		whore: {
			position: "Whore",
			assignment: Job.WHORE,
			publicSexUse: true,
			fuckdollAccepted: false,
			commonControlledAspects: []
		},
		publicServant: {
			position: "Public Servant",
			assignment: Job.PUBLIC,
			publicSexUse: true,
			fuckdollAccepted: false,
			commonControlledAspects: []
		},
		subordinateSlave: {
			position: "Subordinate slave",
			assignment: Job.SUBORDINATE,
			publicSexUse: false,
			fuckdollAccepted: false,
			commonControlledAspects: []
		},
		cow: {
			position: "Milked",
			assignment: Job.MILKED,
			publicSexUse: false,
			fuckdollAccepted: false,
			commonControlledAspects: []
		},
		gloryhole: {
			position: "Gloryhole",
			assignment: Job.GLORYHOLE,
			publicSexUse: false,
			fuckdollAccepted: true,
			commonControlledAspects: []
		},
		confinement: {
			position: "Confinement",
			assignment: Job.CONFINEMENT,
			publicSexUse: false,
			fuckdollAccepted: true,
			commonControlledAspects: []
		}
	},
	defaultJob: "rest",
	manager: {
		position: "Recruiter",
		assignment: Job.RECRUITER,
		careers: App.Data.Careers.Leader.recruiter,
		skill: "recruiter",
		publicSexUse: false,
		fuckdollAccepted: false,
		broodmotherAccepted: false,
		shouldWalk: true,
		shouldHold: false,
		shouldSee: true,
		shouldHear: true,
		shouldTalk: true,
		shouldThink: true,
		requiredDevotion: 51,
		commonControlledAspects: [
			FacilityControlledAspect.REST
		]
	},
	decorated: false,
	penthouseFacility: true
};

App.Entity.Facilities.PenthouseJobs = {
	Classes: class extends App.Entity.Facilities.Job {
		checkRequirements(slave) {
			let r = super.checkRequirements(slave);
			if (slave.intelligenceImplant >= 15) {
				r.push(`${slave.slaveName} 已经接受了基础教育。`);
			}
			if (!App.Entity.Facilities.Job._isBrokenEnough(slave, -20, -50, -20, -51)) {
				r.push(`${slave.slaveName}过于抗拒，无法学习。`);
			}

			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`${slave.slaveName}的心智已从根本上损坏，无法学习。`);
			}
			return r;
		}
	},
	HouseServant: class extends App.Entity.Facilities.Job {
		checkRequirements(slave) {
			let r = super.checkRequirements(slave);

			if (!App.Entity.Facilities.Job._isBrokenEnough(slave, -20, -50, -19, -51)) {
				r.push(App.Entity.Facilities.Job._stdBreakageMessage(slave));
			}

			if (!canWalk(slave)) {
				r.push(`${slave.slaveName} 无法行走，也无法好好清洁自己。`);
			} else if (!canHold(slave)) {
				r.push(`${slave.slaveName} 没有手，无法好好清洁自己。`);
			}
			if (!canSee(slave)) {
				r.push(`${slave.slaveName} 失明了，无法好好清洁。`);
			}

			return r;
		}
	},

	SubordinateSlave: class extends App.Entity.Facilities.Job {
		checkRequirements(slave) {
			let r = super.checkRequirements(slave);
			if (!App.Entity.Facilities.Job._isBrokenEnough(slave, -20, -50, -19, -51)) {
				r.push(App.Entity.Facilities.Job._stdBreakageMessage(slave));
			}
			return r;
		}

		assignmentLinkElement(ID, passage, callback, linkText) {
			linkText = linkText || this.desc.position;
			return App.UI.DOM.assignmentLink(getSlave(ID), this.desc.assignment, "Subordinate Targeting",
				(slave, assignment) => {
					if (callback) {
						callback(slave, assignment);
					}
					V.temp.AS = ID;
					V.returnTo = passage;
				}, linkText);
		}
	},
	Cow: class extends App.Entity.Facilities.Job {
		/**
		 * @param {FC.SlaveState} slave
		 */
		checkRequirements(slave) {
			let r = super.checkRequirements(slave);
			const cumMilkingBlocked = App.Facilities.Dairy.cumMilkingBlocked(slave);
			const {his} = getPronouns(slave);
			if (slave.lactation === 0 && (slave.balls === 0 || cumMilkingBlocked)) {
				r.push(`${slave.slaveName} 不在泌乳` + ((V.seeDicks > 0 && slave.balls === 0) ? ' or producing semen.' : '.'));
				if (cumMilkingBlocked) {
					if (slave.dick > 0) {
						r.push(`${slave.slaveName}的${dickDesc(slave, true)}被贞操笼锁住，无法被妥善榨取`);
					} else {
						r.push(`${slave.slaveName}无法接触${his} ${anusDesc(slave, true)}，因而无法妥善榨取${his}无阴茎的睾丸。`);
					}
				}
			}
			return r;
		}
	},
};

App.Entity.Facilities.Penthouse = class extends App.Entity.Facilities.Facility {
	constructor() {
		super(App.Data.Facilities.penthouse, {
			classes: new App.Entity.Facilities.PenthouseJobs.Classes(),
			houseServant: new App.Entity.Facilities.PenthouseJobs.HouseServant(),
			subordinateSlave: new App.Entity.Facilities.PenthouseJobs.SubordinateSlave(),
			cow: new App.Entity.Facilities.PenthouseJobs.Cow(),
		});
	}

	/** Facility slave capacity
	 * Note that slaves in a relationship may share luxury rooms, so actual capacity is slightly larger (@see penthouseCensus)
	 * @override
	 * @returns {number} */
	get capacity() {
		return V.dormitory + V.rooms;
	}

	/** Penthouse can be overcrowded, so it always has free space
	 * @override
	 * @returns {boolean} */
	get hasFreeSpace() {
		return true;
	}

	/** Not meaningful */
	occupancyReport() {
		return "";
	}
};

App.Entity.facilities.penthouse = new App.Entity.Facilities.Penthouse();
