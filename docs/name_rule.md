# 📝 命名規則指南

## 📖 概述

本文件定義專案中所有檔案、變數、函數等的命名規範，確保程式碼的一致性和可讀性。

## 📋 目錄

- [檔案命名](#檔案命名)
- [程式碼命名](#程式碼命名)
- [資源命名](#資源命名)
- [最佳實踐](#最佳實踐)

## 📁 檔案命名

### 資料夾命名
使用 `CamelCase`（小駝峰命名法）

```bash
# ✅ 正確範例
gameAssets/
playerController/
soundEffects/
uiComponents/

# ❌ 錯誤範例
game-assets/
player_controller/
sound effects/
UIComponents/
```

### 檔案命名
使用 `PascalCase`（大駝峰命名法）

```bash
# ✅ 正確範例
GameController.ts
PlayerData.ts
SoundManager.ts
UIManager.ts
GameScene.scene
PlayerPrefab.prefab

# ❌ 錯誤範例
gameController.ts
player_data.ts
sound-manager.ts
ui_manager.ts
game.scene
player.prefab
```

### 場景物件命名
使用 `PascalCase`（大駝峰命名法）

```bash
# ✅ 正確範例
PlayerNode
GameCanvas
UIPanel
SoundNode

# ❌ 錯誤範例
player_node
gameCanvas
ui_panel
sound-node
```

## 💻 程式碼命名

### 變數命名
使用 `camelCase`（小駝峰命名法）

```typescript
// ✅ 正確範例
let playerHealth = 100;
let gameScore = 0;
let isGameRunning = true;
let playerName = "Player1";

// ❌ 錯誤範例
let player_health = 100;
let GameScore = 0;
let isgamerunning = true;
let playername = "Player1";
```

### 函數命名
使用 `camelCase`（小駝峰命名法）

```typescript
// ✅ 正確範例
function startGame() { }
function updatePlayerHealth() { }
function handlePlayerInput() { }
function isGameOver() { }

// ❌ 錯誤範例
function StartGame() { }
function update_player_health() { }
function HandlePlayerInput() { }
function isgameover() { }
```

### 常數命名
使用 `UPPER_SNAKE_CASE`（大寫蛇形命名法）

```typescript
// ✅ 正確範例
const MAX_PLAYER_HEALTH = 100;
const GAME_FPS = 60;
const DEFAULT_PLAYER_SPEED = 5;
const API_BASE_URL = "https://api.example.com";

// ❌ 錯誤範例
const maxPlayerHealth = 100;
const gameFps = 60;
const DEFAULT_PLAYER_SPEED = 5;
const apiBaseUrl = "https://api.example.com";
```

## 🎨 資源命名

### 圖片資源
使用 `PascalCase`（大駝峰命名法）

```bash
# ✅ 正確範例
PlayerSprite.png
GameBackground.png
UIIcon.png
ButtonNormal.png

# ❌ 錯誤範例
player_sprite.png
game-background.png
ui_icon.png
button_normal.png
```

### 音效資源
使用 `PascalCase`（大駝峰命名法）

```bash
# ✅ 正確範例
PlayerJump.mp3
GameMusic.mp3
ButtonClick.mp3
VictorySound.mp3

# ❌ 錯誤範例
player_jump.mp3
game-music.mp3
button_click.mp3
victory_sound.mp3
```

### 動畫資源
使用 `PascalCase`（大駝峰命名法）

```bash
# ✅ 正確範例
PlayerIdle.anim
PlayerWalk.anim
GameIntro.anim
UIButton.anim

# ❌ 錯誤範例
player_idle.anim
player-walk.anim
game_intro.anim
ui_button.anim
```

## 🔧 TypeScript 特定命名

### Interface 命名
使用 `PascalCase`，並以 `I` 開頭

```typescript
// ✅ 正確範例
interface IPlayerData {
    id: string;
    name: string;
    health: number;
}

interface IGameConfig {
    fps: number;
    difficulty: string;
}

// ❌ 錯誤範例
interface playerData {
    id: string;
    name: string;
    health: number;
}

interface GameConfig {
    fps: number;
    difficulty: string;
}
```

### Type 命名
使用 `PascalCase`，並以 `T` 開頭

```typescript
// ✅ 正確範例
type TPlayerState = "idle" | "walking" | "jumping";
type TGameMode = "single" | "multiplayer";
type TSelectOption = {
    label: string;
    value: string;
};

// ❌ 錯誤範例
type playerState = "idle" | "walking" | "jumping";
type GameMode = "single" | "multiplayer";
type selectOption = {
    label: string;
    value: string;
};
```

### Enum 命名
使用 `PascalCase`，並以 `Enum` 結尾

```typescript
// ✅ 正確範例
enum NotifyTypeEnum {
    SUCCESS = "success",
    ERROR = "error",
    WARNING = "warning"
}

enum GameStateEnum {
    LOADING = "loading",
    PLAYING = "playing",
    PAUSED = "paused",
    GAME_OVER = "gameOver"
}

// ❌ 錯誤範例
enum notifyType {
    SUCCESS = "success",
    ERROR = "error",
    WARNING = "warning"
}

enum GameState {
    LOADING = "loading",
    PLAYING = "playing",
    PAUSED = "paused",
    GAME_OVER = "gameOver"
}
```

## 🎯 最佳實踐

### 描述性命名
```typescript
// ✅ 好的命名
function calculatePlayerDamage(weaponPower: number, armorDefense: number): number { }
let isPlayerAlive = true;
const MAX_INVENTORY_SIZE = 50;

// ❌ 不好的命名
function calc(a: number, b: number): number { }
let flag = true;
const MAX = 50;
```

### 避免縮寫
```typescript
// ✅ 好的命名
function updatePlayerPosition() { }
let playerHealth = 100;
const gameConfiguration = { };

// ❌ 不好的命名
function updatePlayerPos() { }
let playerHP = 100;
const gameConfig = { };
```

### 一致性
```typescript
// ✅ 保持一致性
class PlayerController { }
class EnemyController { }
class GameController { }

// ❌ 不一致
class PlayerController { }
class enemyController { }
class GameController { }
```

### 避免數字開頭
```typescript
// ✅ 正確範例
let player1Score = 100;
let level2Data = { };
let game3D = true;

// ❌ 錯誤範例
let 1playerScore = 100;
let 2levelData = { };
let 3Dgame = true;
```

## 📋 命名檢查清單

### 檔案命名檢查
- [ ] 資料夾使用 `CamelCase`
- [ ] 檔案使用 `PascalCase`
- [ ] 場景物件使用 `PascalCase`
- [ ] 避免使用空格和特殊字符

### 程式碼命名檢查
- [ ] 變數使用 `camelCase`
- [ ] 函數使用 `camelCase`
- [ ] 常數使用 `UPPER_SNAKE_CASE`
- [ ] Interface 使用 `IPascalCase`
- [ ] Type 使用 `TPascalCase`
- [ ] Enum 使用 `PascalCaseEnum`

### 資源命名檢查
- [ ] 圖片使用 `PascalCase`
- [ ] 音效使用 `PascalCase`
- [ ] 動畫使用 `PascalCase`
- [ ] 避免使用中文和特殊字符

## 🔍 工具支援

### ESLint 配置
```json
{
  "rules": {
    "camelcase": "error",
    "new-cap": "error",
    "no-underscore-dangle": "error"
  }
}
```

### Prettier 配置
```json
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "es5"
}
