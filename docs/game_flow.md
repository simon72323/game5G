# 🎮 遊戲流程與任務關係指南

## 📖 概述

本文件說明遊戲的主要流程和各種 GameTask 之間的執行關係，幫助理解遊戲的任務執行順序。

## 🎯 主要遊戲流程

### 基本遊戲循環

```mermaid
%%{init: {'theme': 'dark'}}%%
flowchart TD
    A[🎮 遊戲開始] --> B[⏳ 等待玩家操作]
    B --> C[🎯 玩家點擊 SPIN]
    C --> D[📡 發送 Spin 請求]
    D --> E[📨 接收伺服器結果]
    E --> F[📋 建立任務序列]
    F --> G[⚡ 執行任務]
    G --> H{🌟 觸發 FS?}
    H -->|是| I[🌟 進入 FS 模式]
    H -->|否| J[💰 顯示結果]
    I --> K[🔄 FS 遊戲循環]
    K --> L[🏁 FS 結束]
    L --> M[🔄 回到主遊戲]
    J --> N[📊 更新玩家資料]
    M --> N
    N --> B
    
    style A fill:#4a90e2,stroke:#2c3e50,stroke-width:2px,color:#ffffff
    style G fill:#f39c12,stroke:#2c3e50,stroke-width:2px,color:#ffffff
    style I fill:#e67e22,stroke:#2c3e50,stroke-width:2px,color:#ffffff
    style H fill:#e67e22,stroke:#2c3e50,stroke-width:2px,color:#ffffff
```

## 🎲 完整任務執行序列

### 一般遊戲流程

```mermaid
%%{init: {'theme': 'dark'}}%%
flowchart TD
    A[🎮 遊戲開始] --> B[📋 建立任務序列]
    B --> C[🎰 SpinTask]
    C --> D{💰 有中獎?}
    D -->|是| E[💰 ShowWinTask]
    D -->|否| F[🏁 EndGameTask]
    E --> G{🌟 觸發 FS?}
    G -->|是| H[🎬 TransTask]
    G -->|否| F
    H --> I[🌟 FSOpeningTask]
    I --> J[🔄 FS 遊戲循環]
    J --> K[💰 FSSettleTask]
    K --> L[🔄 BackBSSettleTask]
    L --> F
    F --> M[🔄 回到待機狀態]
    
    style A fill:#4a90e2,stroke:#2c3e50,stroke-width:2px,color:#ffffff
    style C fill:#e74c3c,stroke:#2c3e50,stroke-width:2px,color:#ffffff
    style E fill:#f39c12,stroke:#2c3e50,stroke-width:2px,color:#ffffff
    style I fill:#e67e22,stroke:#2c3e50,stroke-width:2px,color:#ffffff
    style D fill:#e67e22,stroke:#2c3e50,stroke-width:2px,color:#ffffff
    style G fill:#e67e22,stroke:#2c3e50,stroke-width:2px,color:#ffffff
```