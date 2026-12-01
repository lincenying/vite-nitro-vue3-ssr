## 2026-12-01 17:44:30

### 改动内容

- UnoCSS preflight 改为 `on-demand`，为 translate / scale / rotate 补上 CSS 变量默认值，避免 `transform` 因未定义变量失效

### Commit Message

```
fix: 补齐 UnoCSS transform 变量默认值

```

## 2026-12-01 17:25:37

### 改动内容

- 常见问题、案例、文章详情页改为请求各自的 recommend 接口，侧边栏推荐列表可以渲染数据

### Commit Message

```
fix: 补齐详情页侧边栏推荐数据请求

```

## 2026-12-01 17:09:19

### 改动内容

- 文章列表分页改为绑定参数，并限制 pageSize，避免查询参数被拼进 SQL
- 登录 Cookie 改为 HttpOnly，响应中不再返回 password 与 token
- 上传接口校验文件名与大小，避免路径穿越
- 产品列表按分类筛选；列表页改为读取 query，查询变化时重新拉取数据
- 删除 Analog v3 迁移后遗留的 `server/routes` 旧接口
- 修复文章详情面包屑误用 NuxtLink，以及分页字段 `hasprev`

### Commit Message

```
fix: 修复分页注入、登录态暴露与列表筛选

```

## 2026-12-01 16:50:07

### 改动内容

- 补齐前端已调用但缺失的接口：`cases/recommend`、`cases/detail`、`faqs/recommend`、`faqs/detail`、`home/detail`、`sqlite3/article/recommend`

### Commit Message

```
feat: 补齐 cases/faqs/home 等缺失的 recommend 与 detail 接口

```

## 2026-12-01 16:49:09

### 改动内容

- 补齐缺失的用户接口：`GET /api/user/profile`、`POST /api/user/logout`
- 抽取 `server/utils/users.ts` 共用 mock 用户，并重构 `login.post.ts` 返回时去除 password

### Commit Message

```
feat: 补齐用户 profile 与 logout 接口

```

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
