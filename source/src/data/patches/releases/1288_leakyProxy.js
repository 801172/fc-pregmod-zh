App.Patch.register({
	releaseID: 1288,
	descriptionOfChanges: `移除从 ReportSlave 代理中泄漏的变量`,
	slaveState: (div, actor, location) => {
		deleteProps(actor, 'pornFameBonus', 'paraphiliaSatisfied', 'slaveUsedRest', 'inappropriateLactation', 'fetishChanged');
		return actor;
	},
});
