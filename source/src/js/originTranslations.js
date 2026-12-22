// 旧存档 origin 英文串的显示映射（不修改存档里的 slave.origin）
const ORIGIN_CN = {
	"You acquired $him in the last stages of your career as a successful venture capitalist.": "你在作为成功风险投资家的职业生涯的最后阶段获得了$him。",
	"You bought $him from the prestigious Hippolyta Academy.": "你从著名的Hippolyta学院购买了$him。",
	"$He chose to be a slave because the romanticized view of it $he had turns $him on.": "他选择成为奴隶，因为他对成为奴隶的浪漫化看法让$him兴奋。",
	"You bought $him from the kidnappers' slave market, so $he was probably forced into slavery.": "你买了$him从绑架者的奴隶市场，所以$he可能被迫成为奴隶。",
	"You purchased $him by special order.": "你通过特别订单购买了$him。",
	"$He was raised to be a slave, since $he was mistakenly thought to be from good slave stock.": "$He被当作奴隶抚养长大，因为$he被错误地认为出身于优质的奴隶血统。",
	"You purchased $his life at a prison sale. $He was locked away for child prostitution.": "你购买了$his的生命在监狱拍卖会上。$He因儿童卖淫被关押。",
	"You took over $his indenture after $he launched a legal complaint against an abusive master.": "在他向虐待的主人提出法律投诉后，你接管了他的契约。",
	"$He was the private slave of a con artist cult leader before he had to abandon $him and flee.": "他曾经是骗子邪教头目的私人奴隶，直到他不得不抛弃$him并逃跑。",
	"$He offered $himself to you for enslavement because $he was swept up in the romanticism of a revival of Rome.": "他自愿将$himself献给你作为奴隶，因为$he被罗马复兴的浪漫主义所俘虏。",
	"$He is your share of a raid on an illegal laboratory by your mercenaries.": "$He 是你从由你的雇佣兵对非法实验室的突袭中获得的份额。",
	"You bought $him from the underage raiders' slave market.": "你从未成年掠夺者的奴隶市场买了$him。",
	"You bought $him from The Cattle Ranch.": "你从牧场买了$him。",
	"$He was enslaved and trained by your corporation.": "$He 被你的公司奴役并训练。",
	"$He was enslaved after you called in $his business debts.": "你催收了他的商业债务后，$He被奴役了。",
	"You acquired $him along with $his mother when the family business failed.": "你在家族企业失败时获得了$him，连同$his母亲。",
	"You won her at cards, a memento from your life as one idle rich before you became an arcology owner.": "你在牌局上赢下了她，这是你成为生态建筑主人之前、作为闲散富人生活的一段纪念。",
	"You won her at cards, a memento from your life as one of the idle rich before you became an arcology owner.": "你在牌局上赢下了她，这是你成为生态建筑主人之前、作为闲散富人生活的一段纪念。",
	"You won him at cards, a memento from your life as one idle rich before you became an arcology owner.": "你在牌局上赢下了他，这是你成为生态建筑主人之前、作为闲散富人生活的一段纪念。",
	"You won him at cards, a memento from your life as one of the idle rich before you became an arcology owner.": "你在牌局上赢下了他，这是你成为生态建筑主人之前、作为闲散富人生活的一段纪念。",
	"You won $him at cards, a memento from your life as one idle rich before you became an arcology owner.": "你在牌局上赢下了$him，这是你成为生态建筑主人之前、作为闲散富人生活的一段纪念。",
	"You won $him at cards, a memento from your life as one of the idle rich before you became an arcology owner.": "你在牌局上赢下了$him，这是你成为生态建筑主人之前、作为闲散富人生活的一段纪念。",
	"You bought $him at auction.": "你是在拍卖会上买下$him的。",
	"You bought her at auction.": "你是在拍卖会上买下她的。",
	"You bought him at auction.": "你是在拍卖会上买下他的。"
};
globalThis.originCn = function(s){ return ORIGIN_CN[s] || s; };
