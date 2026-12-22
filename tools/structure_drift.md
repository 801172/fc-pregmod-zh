# 全量上游结构漂移审计（A 步）

- 我们：1447 个 js；上游：1438 个 js
- 仅我们有：**9** 个；仅上游有：**0** 个
- 阈值：字面量条数差或宏数差 ≥ 8

## 一、差异最大的文件

| 文件 | 我们字面量 | 上游字面量 | 差 | 我们宏 | 上游宏 | 宏差 |
|---|---|---|---|---|---|---|
| `interaction/siDescription.js` | 2075 | 13 | +2062 | 0 | 0 | +0 |
| `art/vector_revamp/vectorRevampedArtControl.js` | 1559 | 1020 | +539 | 0 | 0 | +0 |
| `gui/quicklinks.js` | 490 | 274 | +216 | 0 | 0 | +0 |
| `pregmod/FCTV/channels/channel-12-drama-series-about-a-girl.js` | 140 | 314 | -174 | 0 | 0 | +0 |
| `events/assistant/assistantMarket.js` | 144 | 278 | -134 | 0 | 0 | +0 |
| `npc/databases/slavesDatabase_XX.js` | 1226 | 1226 | +0 | 138 | 268 | -130 |
| `npc/startingGirls/startingGirls.js` | 1417 | 1417 | +0 | 107 | 217 | -110 |
| `npc/descriptions/skin.js` | 112 | 24 | +88 | 0 | 0 | +0 |
| `pregmod/FCTV/channels/channel-16-adult-variety.js` | 58 | 145 | -87 | 0 | 0 | +0 |
| `events/nonRandom/mercs/pCitizensAndCivilians.js` | 96 | 182 | -86 | 0 | 0 | +0 |
| `npc/descriptions/accent.js` | 100 | 26 | +74 | 0 | 0 | +0 |
| `art/vector/VectorArtJS.js` | 1813 | 1750 | +63 | 0 | 0 | +0 |
| `events/schools/resSale.js` | 203 | 262 | -59 | 0 | 0 | +0 |
| `npc/generate/generateMarketSlave.js` | 796 | 796 | +0 | 168 | 224 | -56 |
| `js/eventHandlers.js` | 61 | 6 | +55 | 0 | 0 | +0 |
| `events/RESS/PAFlirting.js` | 315 | 369 | -54 | 0 | 0 | +0 |
| `events/schools/resMove.js` | 180 | 227 | -47 | 0 | 0 | +0 |
| `pregmod/FCTV/channels/channel-13-slaver-raider-documentary.js` | 18 | 62 | -44 | 0 | 0 | +0 |
| `npc/descriptions/career.js` | 82 | 42 | +40 | 0 | 0 | +0 |
| `events/RE/rePregInventorFCTV.js` | 68 | 107 | -39 | 11 | 11 | +0 |
| `events/RE/reShelterInspection.js` | 179 | 202 | -23 | 49 | 63 | -14 |
| `pregmod/FCTV/channels/channel-14-variety-entertainment.js` | 27 | 63 | -36 | 0 | 0 | +0 |
| `events/nonRandom/rival/pRivalryActions.js` | 645 | 677 | -32 | 1 | 1 | +0 |
| `events/assistant/assistantSP.js` | 41 | 72 | -31 | 0 | 0 | +0 |
| `events/nonRandom/pRaped.js` | 155 | 186 | -31 | 1 | 1 | +0 |
| `events/nonRandom/peacekeepers/pPeacekeepersInfluence.js` | 97 | 125 | -28 | 0 | 0 | +0 |
| `events/RESS/review/araAra.js` | 40 | 67 | -27 | 0 | 0 | +0 |
| `js/pronouns.js` | 55 | 30 | +25 | 0 | 0 | +0 |
| `events/assistant/assistantName.js` | 71 | 95 | -24 | 0 | 0 | +0 |
| `npc/generate/newChildIntro.js` | 165 | 189 | -24 | 0 | 0 | +0 |
| `facilities/brothel/brothelAssignmentScene.js` | 149 | 172 | -23 | 0 | 0 | +0 |
| `npc/databases/slavesDatabase_XY.js` | 528 | 528 | +0 | 72 | 95 | -23 |
| `npc/descriptions/eyes.js` | 64 | 42 | +22 | 0 | 0 | +0 |
| `js/slaveSummaryHelpers.js` | 234 | 215 | +19 | 0 | 0 | +0 |
| `events/nonRandom/slaveFood.js` | 28 | 46 | -18 | 0 | 0 | +0 |
| `interaction/sellSlave.js` | 347 | 365 | -18 | 0 | 0 | +0 |
| `interaction/useSlave/useSlaveText.js` | 49 | 67 | -18 | 0 | 0 | +0 |
| `pregmod/FCTV/channels/channel-06-modern-dairy.js` | 13 | 31 | -18 | 0 | 0 | +0 |
| `zz1-last/setupEventHandlers.js` | 28 | 10 | +18 | 0 | 0 | +0 |
| `events/RETS/reInterslaveBegging.js` | 196 | 213 | -17 | 0 | 0 | +0 |
| `events/nonRandom/pSchoolSuggestion.js` | 25 | 42 | -17 | 0 | 0 | +0 |
| `gui/sideBar.js` | 35 | 19 | +16 | 0 | 0 | +0 |
| `Mods/SpecialForce/events/SpecialForceIntro.js` | 70 | 85 | -15 | 0 | 0 | +0 |
| `events/intro/introSummary.js` | 309 | 294 | +15 | 0 | 0 | +0 |
| `events/nonRandom/mercs/pSnatchAndGrab.js` | 41 | 56 | -15 | 0 | 0 | +0 |
| `events/nonRandom/peacekeepers/pPeacekeepersDeficit.js` | 6 | 21 | -15 | 0 | 0 | +0 |
| `interaction/siWork.js` | 100 | 85 | +15 | 0 | 0 | +0 |
| `npc/generate/newSlaveIntro.js` | 1088 | 1092 | -4 | 55 | 66 | -11 |
| `pregmod/FCTV/channels/channel-10-game-shows.js` | 12 | 27 | -15 | 0 | 0 | +0 |
| `npc/descriptions/boobs/boobs.js` | 538 | 524 | +14 | 0 | 0 | +0 |
| `player/electiveSurgery.js` | 1426 | 1440 | -14 | 0 | 0 | +0 |
| `Mods/SpecialForce/FirebaseTour.js` | 41 | 53 | -12 | 0 | 0 | +0 |
| `events/RESS/review/looseButtslut.js` | 42 | 54 | -12 | 0 | 0 | +0 |
| `events/nonRandom/peacekeepers/pPeacekeepersIndependence.js` | 7 | 19 | -12 | 0 | 0 | +0 |
| `events/scheduled/seFctvRemote.js` | 104 | 116 | -12 | 3 | 3 | +0 |
| `facilities/surgery/multiImplant.js` | 167 | 155 | +12 | 0 | 0 | +0 |
| `Mods/Catmod/events/nonRandom/bodypuristprotest.js` | 26 | 37 | -11 | 0 | 0 | +0 |
| `events/RESS/meanGirls.js` | 90 | 101 | -11 | 1 | 1 | +0 |
| `events/RESS/review/sexySuccubus.js` | 35 | 46 | -11 | 0 | 0 | +0 |
| `markets/specificMarkets/criminalMarkets.js` | 41 | 52 | -11 | 0 | 0 | +0 |
| `events/RESS/waistlineWoes.js` | 204 | 214 | -10 | 0 | 0 | +0 |
| `events/RETS/reIncestuousNursing.js` | 144 | 154 | -10 | 0 | 0 | +0 |
| `events/nonRandom/daughters/pCollaborationChoice.js` | 30 | 40 | -10 | 0 | 0 | +0 |
| `events/nonRandom/rival/pRivalryVictory.js` | 36 | 46 | -10 | 0 | 0 | +0 |
| `gui/Encyclopedia/encyclopediaLore.js` | 1435 | 1445 | -10 | 0 | 0 | +0 |
| `npc/descriptions/style/collar.js` | 47 | 57 | -10 | 0 | 0 | +0 |
| `pregmod/FCTV/channels/channel-05-husbandry-with-millie.js` | 21 | 31 | -10 | 0 | 0 | +0 |
| `Mods/SpecialForce/SpecialForceFS.js` | 102 | 111 | -9 | 3 | 3 | +0 |
| `data/backwardsCompatibility/updateSlaveObject.js` | 617 | 617 | +0 | 369 | 378 | -9 |
| `events/nonRandom/mercs/pMercenaryRomeo.js` | 27 | 36 | -9 | 0 | 0 | +0 |
| `events/recFS/recfsPetiteAdmirationTwo.js` | 18 | 27 | -9 | 3 | 3 | +0 |
| `js/slaveSummaryWidgets.js` | 287 | 278 | +9 | 0 | 0 | +0 |
| `npc/descriptions/style/clothing.js` | 170 | 179 | -9 | 0 | 0 | +0 |
| `Mods/Catmod/events/CMRESS/catPresent.js` | 62 | 70 | -8 | 0 | 0 | +0 |
| `Mods/Catmod/events/SoSSniper.js` | 46 | 54 | -8 | 4 | 4 | +0 |
| `Mods/Catmod/events/nonRandom/bodypuristriot.js` | 31 | 39 | -8 | 0 | 0 | +0 |
| `events/Elites/pInsemination.js` | 30 | 38 | -8 | 0 | 0 | +0 |
| `events/RE/reRoyalBlood.js` | 211 | 211 | +0 | 13 | 21 | -8 |
| `events/scheduled/murderAttempt.js` | 133 | 141 | -8 | 3 | 3 | +0 |
| `facilities/nursery/utils/nurseryUtils.js` | 171 | 179 | -8 | 0 | 0 | +0 |

## 二、仅我们有的文件

- `002-config/zzz-sugarcube-l10n-zh.js`
- `art/vector_revamp/tattooArt.js`
- `data/patches/releases/1302_originalArtPack.js`
- `js/assignmentTranslations.js`
- `js/fsNameCn.js`
- `js/legacyTextCn.js`
- `js/optLabelsCn.js`
- `js/originTranslations.js`
- `npc/retiredCitizens.js`

## 三、仅上游有的文件

（无）
