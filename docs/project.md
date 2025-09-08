# 專案架構

- build `本地生成產物`
- build-templates `發布template`
- extensions `IDE用插件`
- preview-templates `本地開發template`
- assets
  - base `各專案共用資源`
  - game `遊戲資源`
    - animation `遊戲專用anim`
    - bundle `後載資源(ex:語系)`
      - eng `英文語系資源(設計組)`
    - common `不分語系資源(設計組)`
    - spine `遊戲spine資源(特效組)`
    - components `遊戲自訂組件`
    - sample `遊戲示意圖`
    - scene `遊戲場景`
    - script `純腳本`
    - sound `遊戲使用音樂音效`

# 遊戲模式
- 主遊戲 BaseScene (簡稱BS)
- 特色遊戲 FeatureScene (簡稱FS)
- 購買特色 BuyFeatureScene (簡稱BFS)
  
# 遊戲主要結構
- 讀取畫面
  - 遊戲說明WebView `GameHelpWebView(共用)`
- BS畫面
  - 自動轉介面 `AutoPage(共用)`
  - 下注介面 `BetPage(共用)`
  - 玩家餘額資訊 `InfoBar(共用)`
- 幸運一擊購買介面
- Banner介面(含贏分&文宣廣告`BannerAD.ts`)
- 轉場介面
- BigWin介面
- 賠付介面(視遊戲需求)
- FS畫面

# 啟動遊戲
- 統一使用load.scene啟動
- 於preview-template/config.js設定相關參數
- ![](./project/Snipaste_2025-09-01_10-56-28.png)

# load.scene `遊戲讀取畫面`
- 共用LoadingCanvas.prefab, 各遊戲放入元件到對應插槽
- ![](./project/Snipaste_2025-09-01_10-58-59.png)
- Bg Desktop `遊戲寬底圖`
- Blur Bg `遊戲模糊底圖(進入時網速過慢使用)`
- Game Loading Prefab `各遊戲客製化讀取畫面`

# game.scene `遊戲畫面`
- WidthBg `遊戲寬底圖`
- 放置各`base`內共用組件(ex:AutoPage, BetPage, InfoBar...)
- audioNode `放置遊戲音樂音效實體,再於Game.ts啟用`
- CheatUI `共用debug工具`
  - Rng Item `各遊戲實作預覽盤面prefab`