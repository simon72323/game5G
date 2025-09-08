# 📡 Proto 封包協定生成指南

## 📖 概述

本文件說明如何使用 Protocol Buffers (Proto) 生成網路通訊協定，用於遊戲與伺服器之間的資料傳輸。

## 📋 目錄

- [環境設置](#環境設置)
- [生成流程](#生成流程)
- [更新流程](#更新流程)
- [檔案結構](#檔案結構)
- [故障排除](#故障排除)

## 🛠️ 環境設置

### 前置需求
- **Node.js**: 14.0 或以上版本
- **Python**: 3.6 或以上版本
- **npm**: Node.js 套件管理器

### 安裝步驟

1. **執行環境設置腳本**
   ```bash
   cd compile-proto
   setup.bat
   ```
   
   此腳本會自動安裝所需的 `node_modules` 依賴套件。

2. **驗證安裝**
   ```bash
   # 檢查 Node.js 版本
   node --version
   
   # 檢查 npm 版本
   npm --version
   
   # 檢查 Python 版本
   python --version
   ```

## 🔄 生成流程

### 自動生成
1. 雙擊執行 `build_proto.bat`
2. 檢查 `output` 資料夾是否正確生成以下檔案：
   - `game-v1.d.ts` - TypeScript 型別定義
   - `game-v1.js` - JavaScript 實作檔案
   - `module_command.d.ts` - 命令模組型別定義
   - `module_command.js` - 命令模組實作檔案

### 手動生成
```bash
cd compile-proto
python build_proto.py
```

### 驗證生成結果
```bash
# 檢查 output 資料夾內容
ls output/

# 應該看到以下檔案：
# - game-v1.d.ts
# - game-v1.js
# - module_command.d.ts
# - module_command.js
```

## 📝 更新流程

### 修改 Proto 檔案
1. 編輯 `compile-proto/proto/` 目錄下的 `.proto` 檔案：
   - `game-v1.proto` - 主要遊戲協定
   - `module_command.proto` - 命令模組協定

2. **Proto 檔案語法範例**
   ```protobuf
   syntax = "proto3";
   
   package s5g.game;
   
   message LoginCall {
       string userId = 1;
       string token = 2;
   }
   
   message LoginRecall {
       bool success = 1;
       string message = 2;
   }
   ```

### 重新生成
1. 執行生成腳本：
   ```bash
   build_proto.bat
   ```

2. 將生成的檔案複製到共用資料夾：
   ```bash
   # 複製到共用資料夾
   cp output/*.d.ts assets/base/script/proto/protobuf/
   cp output/*.js assets/base/script/proto/protobuf/
   ```

### 在程式碼中使用
```typescript
// 引入生成的 Proto 檔案
import { s5g } from '../proto/protobuf/game-v1';

// 使用 LoginCall 訊息
const loginCall = new s5g.game.LoginCall();
loginCall.userId = "player123";
loginCall.token = "auth_token";

// 序列化訊息
const buffer = s5g.game.LoginCall.encode(loginCall).finish();
```

## 📁 檔案結構

```
compile-proto/
├── proto/                    # Proto 定義檔案
│   ├── game-v1.proto        # 主要遊戲協定
│   └── module_command.proto # 命令模組協定
├── output/                   # 生成輸出目錄
│   ├── game-v1.d.ts         # TypeScript 型別定義
│   ├── game-v1.js           # JavaScript 實作
│   ├── module_command.d.ts  # 命令模組型別定義
│   └── module_command.js    # 命令模組實作
├── build_proto.bat          # Windows 生成腳本
├── build_proto.py           # Python 生成腳本
├── setup.bat               # 環境設置腳本
└── package.json            # Node.js 依賴配置
```

## 🔧 故障排除

### 常見問題

#### Q: 執行 `setup.bat` 失敗
**A**: 檢查 Node.js 和 npm 是否正確安裝
```bash
# 重新安裝依賴
npm install
```

#### Q: 生成檔案為空或錯誤
**A**: 檢查 Proto 檔案語法是否正確
```bash
# 檢查 Proto 檔案語法
protoc --proto_path=proto --cpp_out=output proto/*.proto
```

#### Q: TypeScript 編譯錯誤
**A**: 確認生成的 `.d.ts` 檔案路徑正確
```typescript
// 檢查引入路徑
import { s5g } from '../proto/protobuf/game-v1';
```

#### Q: 執行時找不到模組
**A**: 確認檔案已正確複製到目標目錄
```bash
# 手動複製檔案
cp output/game-v1.* assets/base/script/proto/protobuf/
```

### 除錯技巧

1. **檢查生成日誌**
   ```bash
   # 查看詳細生成過程
   python build_proto.py --verbose
   ```

2. **驗證 Proto 語法**
   ```bash
   # 使用 protoc 驗證語法
   protoc --proto_path=proto proto/*.proto
   ```

3. **檢查檔案權限**
   ```bash
   # Windows
   icacls output/
   
   # Linux/Mac
   ls -la output/
   ```

## 📚 參考資源

- [Protocol Buffers 官方文檔](https://developers.google.com/protocol-buffers)
- [protobuf.js 文檔](https://github.com/protobufjs/protobuf.js)
- [Cocos Creator 網路通訊](https://docs.cocos.com/creator/manual/zh/network/)

## 🎯 最佳實踐

### Proto 設計原則
1. **向後相容**: 新增欄位時使用新的編號
2. **命名規範**: 使用 PascalCase 命名訊息和欄位
3. **版本控制**: 在檔案名稱中包含版本號
4. **註解說明**: 為每個訊息和欄位添加註解

### 效能優化
1. **欄位編號**: 1-15 使用一個位元組，16-2047 使用兩個位元組
2. **重複欄位**: 使用 `repeated` 而非多個單獨欄位
3. **巢狀結構**: 避免過深的巢狀結構