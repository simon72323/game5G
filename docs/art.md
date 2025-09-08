# 🎨 美術資源管理指南

## 📖 概述

本文件說明專案中美術資源的製作、管理和使用規範，包含 LabelAtlas、Spine 動畫等資源的製作流程。

## 📋 目錄

- [LabelAtlas 製作](#labelatlas製作)
- [Spine 動畫](#spine動畫)
- [流程圖範例](#流程圖範例)
- [資源規範](#資源規範)

## 🏷️ LabelAtlas 製作

### 概述
LabelAtlas 是用於顯示藝術字體的資源，可以大幅減少字體檔案大小，提升載入效能。

### 製作流程

#### 1. 準備字體貼圖
- 準備一張包含所有需要字符的 SpriteFrame 貼圖
- 確保字符間距一致，便於後續設定
- 建議使用 PNG 格式，支援透明背景

![字體貼圖範例](./art/image-2.png)

#### 2. 創建 LabelAtlas 資源
1. 在 Cocos Creator 中右鍵 → 創建 → LabelAtlas
2. 將字體貼圖拖拽到 LabelAtlas 的 Texture 欄位
3. 設定最小字符寬度（ItemWidth）

![LabelAtlas 設定](./art/image-4.png)

#### 3. 設定字符對應
- **StartChar**: 設定字符對應的 ASCII 起始位置
- **字符順序**: 必須按照 ASCII 表順序排列，不可自訂
- **參考資源**: [ASCII 表](https://mcusoft.wordpress.com/wp-content/uploads/2015/07/ascii_code_table-1.pdf)

![字符對應設定](./art/image-3.png)

#### 4. 處理不同寬度字符
當圖片內存在多種字符寬度時：
- 以最小字符寬度作為 ItemWidth
- 較寬的字符需要使用多個 ASCII code 來顯示
- 在程式碼中組合多個字符來顯示完整圖案

![多寬度字符處理](./art/image-1.png)

### 使用範例
```typescript
// 在程式碼中使用 LabelAtlas
const label = this.getComponent(cc.Label);
label.font = labelAtlasAsset; // 設定 LabelAtlas 資源
label.string = "Hello World"; // 顯示文字
```

## 🦴 Spine 動畫

### 工具資源
- **Spine Viewer**: [線上預覽工具](https://alphayan.cn/spine-viewer/)
- 用於預覽和測試 Spine 動畫效果

### 製作流程
1. 使用 Spine 軟體製作動畫
2. 匯出為 JSON 格式
3. 在 Cocos Creator 中匯入 Spine 資源
4. 使用 Skeleton 組件播放動畫

### 使用範例
```typescript
// 播放 Spine 動畫
const spine = this.getComponent(sp.Skeleton);
spine.setAnimation(0, "animation_name", true);
```

## 📊 流程圖範例

### 背景設計流程
![背景設計流程](./art/bkg.drawio.svg)

## 📐 資源規範

### 檔案命名
- **圖片資源**: 使用 `PascalCase`，如 `GameBackground.png`
- **動畫資源**: 使用 `PascalCase`，如 `PlayerIdle.anim`
- **Spine 資源**: 使用 `PascalCase`，如 `CharacterSpine.json`

### 尺寸規範
- **UI 元素**: 參考企劃書中的尺寸規格
- **背景圖片**: 確保支援多種螢幕比例
- **動畫資源**: 統一使用相同的基準尺寸

### 檔案格式
- **靜態圖片**: PNG（支援透明背景）
- **動畫資源**: 使用 Cocos Creator 支援的格式
- **Spine 動畫**: JSON 格式

### 效能考量
- **圖片壓縮**: 適當壓縮圖片檔案大小
- **圖集使用**: 將小圖片合併為圖集（Atlas）
- **動態載入**: 大型資源使用動態載入機制

## 🔧 常用工具

### 圖片處理
- **Photoshop**: 主要圖片編輯工具
- **GIMP**: 免費開源替代方案
- **TinyPNG**: 線上圖片壓縮工具

### 動畫製作
- **Spine**: 2D 骨骼動畫製作
- **DragonBones**: 免費動畫製作工具
- **Cocos Creator**: 內建動畫編輯器

### 預覽工具
- **Spine Viewer**: Spine 動畫預覽
- **Cocos Creator**: 即時預覽功能

## 📚 參考資源

- [LabelAtlas 官方文檔](https://docs.cocos.com/creator/3.8/manual/zh/asset/label-atlas.html)
- [ASCII 表](https://mcusoft.wordpress.com/wp-content/uploads/2015/07/ascii_code_table-1.pdf)
- [Spine 官方文檔](http://esotericsoftware.com/)

## ❓ 常見問題

### Q: LabelAtlas 字符顯示不正確怎麼辦？
A: 檢查 StartChar 設定是否正確，確保字符順序符合 ASCII 表。

### Q: Spine 動畫載入失敗？
A: 確認 JSON 檔案格式正確，檢查相關的圖片資源是否存在。

### Q: 如何優化圖片載入效能？
A: 使用圖集合併小圖片，適當壓縮圖片檔案大小，考慮使用動態載入。