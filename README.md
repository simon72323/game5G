# Games Template - 遊戲模板專案

## 📖 專案概述

這是一個基於 Cocos Creator 3.7.2 開發的 HTML5 遊戲模板專案，專門用於快速開發各種類型的線上遊戲。專案採用模組化架構，提供豐富的共用組件和工具，讓開發者能夠專注於遊戲邏輯的實現。

### 🎯 主要特色

- **模組化架構**: 清晰的目錄結構，便於維護和擴展
- **共用組件**: 提供常用的 UI 組件和遊戲功能
- **多語言支援**: 內建語系切換機制
- **開發工具**: 包含 Proto 封包生成、除錯工具等
- **發布流程**: 標準化的上版和發布流程

## 🚀 快速開始

### 環境需求

- **Cocos Creator**: 3.7.2 或以上版本
- **Node.js**: 14.0 或以上版本（用於 Proto 生成）
- **瀏覽器**: 支援 WebGL 的現代瀏覽器

### 安裝步驟

1. **克隆專案**
   ```bash
   git clone [專案地址]
   cd Games-Templete
   ```

2. **安裝依賴**
   ```bash
   # 安裝 Proto 生成工具
   cd compile-proto
   npm install
   ```

3. **生成 Proto 檔案**
   ```bash
   # Windows
   build_proto.bat
   
   # 或手動執行
   python build_proto.py
   ```

4. **開啟專案**
   - 使用 Cocos Creator 開啟專案根目錄
   - 等待資源載入完成

### 啟動遊戲

1. 編輯 `preview-template/config.js` 設定遊戲參數
2. 使用 `load.scene` 作為遊戲啟動場景
3. 在 Cocos Creator 中預覽或發布

## 📁 專案結構

```
Games-Templete/
├── assets/                    # 遊戲資源目錄
│   ├── base/                  # 共用資源
│   │   ├── components/        # 共用組件
│   │   ├── script/           # 共用腳本
│   │   └── scene/            # 共用場景
│   └── game/                 # 遊戲專用資源
│       ├── animation/        # 遊戲動畫
│       ├── bundle/           # 後載資源（語系等）
│       ├── common/           # 不分語系資源
│       ├── components/       # 遊戲自訂組件
│       ├── scene/            # 遊戲場景
│       ├── script/           # 遊戲腳本
│       └── sound/            # 音效資源
├── build-templates/          # 發布模板
├── compile-proto/            # Proto 封包生成工具
├── docs/                     # 專案文檔
├── extensions/               # IDE 插件
├── preview-template/         # 本地開發模板
└── settings/                 # 專案設定
```

## 🎮 遊戲架構

### 遊戲模式

- **BaseScene (BS)**: 主遊戲場景
- **FeatureScene (FS)**: 特色遊戲場景  
- **BuyFeatureScene (BFS)**: 購買特色場景

### 核心組件

- **Game.ts**: 遊戲進入點，負責初始化
- **MessageHandler.ts**: 封包處理和遊戲邏輯
- **Task.ts**: 遊戲任務流程控制
- **BaseDataManager.ts**: 共用資料管理

### 共用 UI 組件

- **AutoPage**: 自動轉介面
- **BetPage**: 下注介面
- **InfoBar**: 玩家資訊欄
- **GameHelpWebView**: 遊戲說明
- **BannerAD**: 廣告橫幅

## 📚 詳細文檔

### 開發指南
- [專案架構](./docs/project.md) - 詳細的專案結構說明
- [專案框架](./docs/framework.md) - 核心框架和組件介紹
- [遊戲流程架構](./docs/game_flow.md) - 遊戲流程和狀態轉換圖
- [命名規則](./docs/name_rule.md) - 程式碼和資源命名規範
- [開發規範](./docs/company_specifications.md) - 開發規範

### 工具使用
- [美術資源說明](./docs/art.md) - 美術資源管理指南
- [生成 Proto 封包協定](./docs/proto.md) - 網路通訊協定
- [便利工具](./docs/tools.md) - 開發工具使用說明

### 發布流程
- [上版流程](./docs/publish.md) - 標準化發布流程

## 🛠️ 開發工具

### Proto 封包生成
```bash
cd compile-proto
# 生成 TypeScript 定義檔
python build_proto.py
```

### 除錯工具
- **CheatUI**: 內建除錯介面
- **Rng Item**: 預覽盤面工具

## 🔧 常見問題

### Q: 如何新增一個新遊戲？
A: 參考現有遊戲結構，在 `assets/game/` 下建立新的遊戲目錄，並實作對應的 Game.ts 和 MessageHandler.ts。

### Q: 如何修改遊戲參數？
A: 編輯 `preview-template/config.js` 檔案，設定遊戲相關參數。

### Q: 如何新增語系支援？
A: 在 `assets/game/bundle/` 下建立新的語系目錄，並在程式碼中實作語系切換邏輯。

---

**版本**: 3.7.2