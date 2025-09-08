# Mermaid 預覽測試

## 測試 1：簡單流程圖

```mermaid
graph TD
    A[開始] --> B[處理]
    B --> C[結束]
```

## 測試 2：遊戲流程

```mermaid
graph LR
    A[遊戲啟動] --> B[載入資源]
    B --> C[進入遊戲]
    C --> D[遊戲循環]
```

## 測試 3：狀態圖

```mermaid
stateDiagram-v2
    [*] --> 待機
    待機 --> 轉動: 點擊SPIN
    轉動 --> 停止: 轉動完成
    停止 --> 待機: 回到待機
```

## 測試 4：序列圖

```mermaid
sequenceDiagram
    participant 玩家
    participant 遊戲
    participant 伺服器
    
    玩家->>遊戲: 點擊SPIN
    遊戲->>伺服器: 發送請求
    伺服器->>遊戲: 返回結果
    遊戲->>玩家: 顯示結果
```

## 測試 5：甘特圖

```mermaid
gantt
    title 遊戲開發時程
    dateFormat  YYYY-MM-DD
    section 規劃
    需求分析    :done, des1, 2024-01-01, 2024-01-07
    系統設計    :done, des2, 2024-01-08, 2024-01-14
    section 開發
    程式開發    :active, dev1, 2024-01-15, 2024-02-15
    測試除錯    :dev2, 2024-02-16, 2024-03-01
```

## 測試 6：圓餅圖

```mermaid
pie title 遊戲功能分配
    "核心遊戲邏輯" : 40
    "UI介面" : 25
    "音效系統" : 15
    "網路通訊" : 20
```
