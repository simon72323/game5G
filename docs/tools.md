# 🛠️ 開發工具指南

## 📖 概述

本文件提供開發過程中常用的工具和技巧，包含除錯方法、效能監控和實用命令。

## 📋 目錄

- [Runtime 除錯](#runtime除錯)
- [物件查找](#物件查找)
- [效能監控](#效能監控)
- [開發工具](#開發工具)
- [常用命令](#常用命令)

## 🔍 Runtime 除錯

### 使用 F12 開發者工具
在遊戲運行時按 F12 開啟瀏覽器開發者工具，可以在 Console 中執行以下命令：

### 取得程式碼模組
```javascript
// 取得外部程式碼模組
cc._global.System.get("https://download.iplaystar.net/PSS-ON-00158/index.js").input

// 取得遊戲資料管理器
cc._global.System.get("chunks:///_virtual/DataController.ts").GameDataManager.getInstance().REEL_CONFIG

// 取得動畫控制器
var baseGame = cc._global.System.get("chunks:///_virtual/AnimationController.ts").AnimationController.Instance.TransNode.parent
```

### 常用除錯命令
```javascript
// 設定遊戲幀率
cc.game.frameRate = 120

// 檢查遊戲狀態
console.log(cc.game.isRunning)

// 取得當前場景
console.log(cc.director.getScene())

// 檢查記憶體使用
console.log(cc.assetManager.cacheManager.cache)
```

## 🎯 物件查找

### 使用 cc.find 查找物件
```javascript
// 查找特定路徑的物件
cc.find("Canvas/move/BaseGame/Layer/BannerLayer").getComponent("Banner").pageCount = 0

// 查找並修改組件屬性
let banner = cc.find("Canvas/move/BaseGame/Layer/BannerLayer")
if (banner) {
    let bannerComponent = banner.getComponent("Banner")
    bannerComponent.pageCount = 0
    bannerComponent.updateDisplay()
}
```

### 常用物件路徑
```javascript
// 遊戲主畫布
cc.find("Canvas")

// 遊戲場景
cc.find("Canvas/GameScene")

// UI 層
cc.find("Canvas/UILayer")

// 音效節點
cc.find("Canvas/AudioNode")

// 除錯介面
cc.find("Canvas/CheatUI")
```

### 動態查找技巧
```javascript
// 根據名稱查找所有子物件
function findChildrenByName(parent, name) {
    let children = []
    for (let child of parent.children) {
        if (child.name === name) {
            children.push(child)
        }
    }
    return children
}

// 遞迴查找物件
function findNodeRecursive(parent, targetName) {
    if (parent.name === targetName) {
        return parent
    }
    
    for (let child of parent.children) {
        let result = findNodeRecursive(child, targetName)
        if (result) {
            return result
        }
    }
    return null
}
```

## 📊 效能監控

### 幀率監控
```javascript
// 設定目標幀率
cc.game.frameRate = 60

// 監控實際幀率
let lastTime = Date.now()
let frameCount = 0

cc.game.on(cc.game.EVENT_ENGINE_INITED, () => {
    cc.director.on(cc.Director.EVENT_AFTER_UPDATE, () => {
        frameCount++
        let currentTime = Date.now()
        if (currentTime - lastTime >= 1000) {
            console.log(`FPS: ${frameCount}`)
            frameCount = 0
            lastTime = currentTime
        }
    })
})
```

### 記憶體監控
```javascript
// 檢查記憶體使用
function checkMemoryUsage() {
    console.log("記憶體使用情況:")
    console.log("- 快取資源:", cc.assetManager.cacheManager.cache.size)
    console.log("- 載入資源:", cc.assetManager.assets.size)
    
    // 檢查特定資源
    let textures = cc.assetManager.assets.get(cc.Texture2D)
    console.log("- 紋理數量:", textures ? textures.size : 0)
}

// 清理快取
function clearCache() {
    cc.assetManager.cacheManager.clearCache()
    console.log("快取已清理")
}
```

### 效能分析
```javascript
// 測量函數執行時間
function measureTime(func, name = "Function") {
    const start = performance.now()
    func()
    const end = performance.now()
    console.log(`${name} 執行時間: ${end - start}ms`)
}

// 使用範例
measureTime(() => {
    // 要測量的程式碼
    for (let i = 0; i < 1000000; i++) {
        Math.random()
    }
}, "Random Calculation")
```

## 🔧 開發工具

### Cocos Creator 內建工具
```javascript
// 開啟除錯模式
cc.game.setFrameRate(60)
cc.game.setShowFPS(true)

// 開啟統計資訊
cc.game.setShowStats(true)

// 設定除錯等級
cc.log.setLevel(cc.log.LEVEL_DEBUG)
```

### 自定義除錯工具
```javascript
// 全域除錯物件
window.DebugTools = {
    // 暫停遊戲
    pauseGame: () => {
        cc.director.pause()
        console.log("遊戲已暫停")
    },
    
    // 恢復遊戲
    resumeGame: () => {
        cc.director.resume()
        console.log("遊戲已恢復")
    },
    
    // 重新載入場景
    reloadScene: () => {
        cc.director.loadScene(cc.director.getScene().name)
    },
    
    // 顯示節點樹
    showNodeTree: (node = cc.director.getScene()) => {
        function printNode(n, depth = 0) {
            let indent = "  ".repeat(depth)
            console.log(`${indent}${n.name} (${n.childrenCount} children)`)
            for (let child of n.children) {
                printNode(child, depth + 1)
            }
        }
        printNode(node)
    }
}
```

## 📝 常用命令

### 遊戲控制
```javascript
// 開始遊戲
cc.director.loadScene("GameScene")

// 重新開始
cc.director.loadScene(cc.director.getScene().name)

// 暫停/恢復
cc.director.pause()
cc.director.resume()

// 設定時間縮放
cc.director.getScheduler().setTimeScale(0.5) // 慢動作
cc.director.getScheduler().setTimeScale(2.0)  // 快動作
```

### 音效控制
```javascript
// 播放音效
cc.audioEngine.playEffect("sound/click.mp3")

// 播放背景音樂
cc.audioEngine.playMusic("sound/background.mp3", true)

// 停止所有音效
cc.audioEngine.stopAll()

// 設定音量
cc.audioEngine.setEffectsVolume(0.5)
cc.audioEngine.setMusicVolume(0.3)
```

### 資源管理
```javascript
// 預載入資源
cc.resources.preload("textures/player", cc.SpriteFrame)

// 載入資源
cc.resources.load("textures/player", cc.SpriteFrame, (err, spriteFrame) => {
    if (err) {
        console.error("載入失敗:", err)
        return
    }
    console.log("載入成功:", spriteFrame)
})

// 釋放資源
cc.assetManager.releaseAsset(spriteFrame)
```

### 網路除錯
```javascript
// 檢查網路連線
function checkNetwork() {
    if (navigator.onLine) {
        console.log("網路連線正常")
    } else {
        console.log("網路連線中斷")
    }
}

// 模擬網路延遲
function simulateNetworkDelay(callback, delay = 1000) {
    setTimeout(callback, delay)
}
```

## 🎮 遊戲特定工具

### 遊戲狀態檢查
```javascript
// 檢查遊戲資料
function checkGameData() {
    let gameData = cc._global.System.get("chunks:///_virtual/DataController.ts").GameDataManager.getInstance()
    console.log("遊戲資料:", gameData)
    return gameData
}

// 檢查玩家資料
function checkPlayerData() {
    let playerData = BaseDataManager.getInstance().getData("PlayerData")
    console.log("玩家資料:", playerData)
    return playerData
}
```

### 除錯介面控制
```javascript
// 顯示/隱藏除錯介面
function toggleDebugUI() {
    let debugUI = cc.find("Canvas/CheatUI")
    if (debugUI) {
        debugUI.active = !debugUI.active
        console.log("除錯介面:", debugUI.active ? "顯示" : "隱藏")
    }
}

// 設定除錯模式
function setDebugMode(enabled) {
    window.DEBUG_MODE = enabled
    console.log("除錯模式:", enabled ? "開啟" : "關閉")
}
```

## 📚 參考資源

- [Cocos Creator 開發者工具](https://docs.cocos.com/creator/manual/zh/editor/)
- [Chrome DevTools](https://developers.google.com/web/tools/chrome-devtools)
- [JavaScript 除錯技巧](https://developer.mozilla.org/zh-TW/docs/Web/JavaScript/Guide)

## ❓ 常見問題

### Q: 如何快速找到特定物件？
A: 使用 `cc.find()` 函數，提供完整的節點路徑。

### Q: 如何監控遊戲效能？
A: 使用 FPS 監控和記憶體檢查工具，定期檢查資源使用情況。

### Q: 如何除錯網路問題？
A: 使用瀏覽器的 Network 標籤頁檢查網路請求，並模擬網路延遲進行測試。