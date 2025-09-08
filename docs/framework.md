# 專案框架
## Game.ts
各遊戲進入點, 註冊bundle、音效、密技...

## MessageHandler.ts
- 主要封包已在共用實作`LoginCall.ts、LoginRecall.ts...`
- 各遊戲在`onResultRecallMessage`解析該遊戲`ResultRecall`封包內容, 並安排演出任務`Task`流程
- 目前每款遊戲共用`s5g.game.proto.ResultRecall`封包, 再依照該遊戲需求使用對應欄位, 例如`rng:number[]`欄位在不同遊戲長度不同
- 若現有`proto`沒有合適的欄位, GS會另外新增該款遊戲獨立欄位放置相關資料(ex:`slotResult.labuby`)

## Task.ts
各遊戲自製`Task.ts`並繼承`GameTask.ts`

## BaseDataManager.ts
- 共用資料都會存在`BaseDataManager.ts`例如當前模式、下注資料等等...
- 若遊戲需要儲存資料可以建立`GameData.ts`繼承`BaseData.ts`並在`Game.ts`啟動時存入`BaseDataManager.ts`,後續遊戲即可使用`BaseDataManager.getInstance().getData<GameData>()`的方式取得客製化資料

