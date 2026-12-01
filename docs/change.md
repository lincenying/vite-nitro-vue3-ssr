## 2026-12-01 16:43:30

### 改动内容

- 修复 Analog v3 下 `/api/*` 404：`analog.sourceRoot` 设为 `.`，并清空错误的默认 `scanDirs`，确保扫描项目根目录 `server/`
- 按 v3 约定将 API 从 `server/routes/*` 迁移到 `server/routes/api/*`（v3 已移除旧版 `/api` 代理中间件）

### Commit Message

```
fix: 适配 Analog v3 的 API 路由扫描与目录约定

```

## 2026-12-01 16:37:32

### 改动内容

- 适配 `@analogjs/vite-plugin-nitro` v3 单参数 API：将原先 `nitro(analogOptions, nitroConfig)` 合并为 `nitro({ analog, ...nitroConfig })`，修复「应有 0-1 个参数，但获得 2 个」类型错误

### Commit Message

```
fix: 适配 vite-plugin-nitro v3 单参数配置

```

## 2026-07-09 11:45:47

### 改动内容

- 将 `typescript` 从 `~7.0.1-rc` 降级为 `~5.9.3`，修复 `vue-tsc` 因 TypeScript 7 不再导出 `./lib/tsc` 导致的 `ERR_PACKAGE_PATH_NOT_EXPORTED` 报错
- 为 `use-user-store` 补充缺失的 `setToken` 方法，修复 `App.vue` 类型错误
- 将 `AsyncDataConfig.req` 类型从 Web `Request` 修正为 Node `IncomingMessage`，与 SSR 实际传入类型一致

### Commit Message

```
fix: 降级 TypeScript 至 5.9 以修复 vue-tsc 兼容性

```
