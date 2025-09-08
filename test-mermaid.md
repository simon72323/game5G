# Mermaid 測試檔案

## 簡單流程圖測試

```mermaid
graph TD
    A[開始] --> B[處理]
    B --> C[結束]
```

## 遊戲架構測試

```mermaid
graph TB
    A[🎮 遊戲啟動] --> B[⚡ ActivateScene]
    B --> C[📦 load.scene]
    C --> D[🎯 game.scene]
    
    D --> E[🎰 BaseScene - BS]
    D --> F[🌟 FeatureScene - FS]
    
    E --> G[🔄 遊戲主循環]
    F --> G
    
    style A fill:#ff9999
    style G fill:#99ff99
```

## 狀態圖測試

```mermaid
stateDiagram-v2
    [*] --> Idle: 🚀 遊戲開始
    Idle --> Spin: 🎯 點擊 SPIN
    Spin --> Spinning: ⚡ 開始轉動
    Spinning --> Stop: 🛑 轉動完成
    Stop --> ShowWin: 💰 有中獎
    Stop --> EndGame: ❌ 無中獎
    ShowWin --> EndGame: ✅ 顯示完成
    EndGame --> Idle: 🔄 回到待機
```

## 序列圖測試

```mermaid
sequenceDiagram
    participant User as 👤 使用者
    participant Game as 🎮 遊戲
    participant Server as 🌐 伺服器
    
    User->>Game: 🎯 點擊 SPIN
    Game->>Server: 📡 發送請求
    Server->>Game: 📨 返回結果
    Game->>User: 💰 顯示結果
```
