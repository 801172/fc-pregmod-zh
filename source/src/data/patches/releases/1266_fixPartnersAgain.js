App.Patch.register({
	releaseID: 1266,
	descriptionOfChanges: `最近对SC的改动导致导入/导出的奴隶未能正确序列化。此更新“修复”（数据会丢失）了那些奴隶。`,
	humanState: (div, actor, location) => {
		if (!(actor.partners instanceof Set)) {
			actor.partners = new Set([]);
		}
		return actor;
	}
});
