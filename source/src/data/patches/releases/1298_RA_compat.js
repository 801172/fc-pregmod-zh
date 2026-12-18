App.Patch.register({
    releaseID: 1298,
    descriptionOfChanges: "正确地将提醒字段添加到 RA 中的现有规则",
    pre: (div) => {
        V.defaultRules.forEach((rule) => {rule.set.createReminder = null});
    }
});
