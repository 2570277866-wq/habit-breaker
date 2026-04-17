# Habit Breaker - 戒掉坏习惯 App

## 项目概述
记录自己最后一次做坏习惯是什么时候，同时写提醒语激励自己不再犯。

---

## 技术栈

| 技术 | 用途 | 学习资源 |
|------|------|----------|
| **React Native** | 跨平台移动端框架 | [官方文档](https://reactnative.dev/) |
| **Expo** | React Native 开发工具链，简化构建/预览/打包 | [官方文档](https://docs.expo.dev/) |
| **TypeScript** | 类型安全的 JavaScript | [官方手册](https://www.typescriptlang.org/docs/) |
| **React Hooks** | 函数组件状态管理 (useState, useEffect, useCallback) | [React 文档](https://react.dev/reference/react) |
| **AsyncStorage** | 本地键值存储，数据持久化 | [GitHub](https://github.com/react-native-async-storage/async-storage) |
| **React Native 样式** | StyleSheet 类似 CSS 的样式系统 | [官方文档](https://reactnative.dev/docs/style) |

---

## 项目结构

```
habit-breaker/
├── App.tsx                          # 入口文件，页面路由控制
├── app.json                         # Expo 配置（App名称、图标等）
├── package.json                     # 依赖管理
├── tsconfig.json                    # TypeScript 配置
├── index.ts                         # Expo 注册入口
├── assets/                          # 图标等静态资源
└── src/
    ├── types.ts                     # 数据类型定义 (Habit)
    ├── storage.ts                   # 本地存储读写
    └── screens/
        ├── HomeScreen.tsx           # 主页：习惯列表
        ├── AddHabitScreen.tsx       # 添加习惯页
        └── HabitDetailScreen.tsx    # 习惯详情页（记录+提醒）
```

---

## 完整操作流程

### 1. 环境准备（一次性）
```bash
# 安装 Node.js（建议 LTS 版本）
# 下载：https://nodejs.org/

# 设置国内镜像（加速下载）
npm config set registry https://registry.npmmirror.com

# 安装 Expo CLI
npm install -g expo-cli
```

### 2. 创建项目（已完成）
```bash
npx create-expo-app@latest habit-breaker --template blank-typescript
cd habit-breaker
npx expo install @react-native-async-storage/async-storage
npx expo install react-dom react-native-web   # web预览支持
```

### 3. 开发与预览
```bash
npx expo start
# 按 w → 浏览器预览
# 按 a → Android 模拟器
# 按 i → iOS 模拟器
# 手机扫码 → Expo Go 真机预览
```

### 4. 打包发布
```bash
# Android APK（自己用）
npx expo build:android -t apk

# iOS（需要 Apple 开发者账号）
npx expo build:ios

# 或使用 EAS（Expo 新版构建服务）
npm install -g eas-cli
eas build --platform android
eas build --platform ios
```

---

## 核心代码逻辑

### 数据模型 (src/types.ts)
```typescript
interface Habit {
  id: string;           // 唯一标识
  name: string;         // 习惯名称
  icon: string;         // emoji 图标
  lastDoneAt: number | null;  // 最后一次做的时间戳
  reminders: string[];  // 提醒语列表
  createdAt: number;    // 创建时间
}
```

### 页面路由 (App.tsx)
- 使用 `useState` 管理当前页面（home / add / detail）
- 无需 react-navigation，简单状态切换即可
- 如需更复杂导航，可引入 `@react-navigation/native`

### 数据持久化 (src/storage.ts)
- 使用 AsyncStorage 存取 JSON
- 每次修改后立即保存，保证数据不丢失

---

## 常见调整指南

### 修改 App 名称和图标
编辑 `app.json`：
```json
{
  "expo": {
    "name": "你的App名称",
    "icon": "./assets/icon.png"
  }
}
```

### 添加新页面
1. 在 `src/screens/` 下创建新组件文件
2. 在 `App.tsx` 中添加新的 screen 状态
3. 通过 props 传递跳转函数

### 修改颜色主题
全局颜色在各文件的 `StyleSheet.create()` 中，主要颜色：
- `#1A1A2E` — 深色背景（头部）
- `#E94560` — 强调色（按钮、选中态）
- `#F5F5F5` — 页面背景
- `#FFF` — 卡片背景

建议：将颜色提取到 `src/theme.ts` 统一管理

### 添加通知提醒
```bash
npx expo install expo-notifications
```
可用于定时推送提醒，防止复发

### 添加数据统计
可新增字段记录每次复发时间，绘制趋势图：
```bash
npx expo install react-native-svg
# 或使用 victory-native 图表库
```

### 切换到正式导航库
当页面变多时，建议引入 react-navigation：
```bash
npx expo install @react-navigation/native @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context
```

---

## 学习路线建议

1. **React 基础** → useState, useEffect, props, 组件化思维
2. **React Native** → View, Text, TouchableOpacity, FlatList, StyleSheet
3. **TypeScript** → 接口定义、类型注解
4. **Expo 工具链** → 开发、预览、打包、OTA更新
5. **进阶** → react-navigation、状态管理( Zustand/Redux )、动画( reanimated )
