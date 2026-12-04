# vunk-flow

> 基于 [LogicFlow](https://logicflow.tongji.edu.cn/) 的 AI 工作流编排前端，也是可以直接开新项目的 Vue 3 monorepo 底座。

[![Docs](https://img.shields.io/badge/docs-online-3b82f6)](https://geosophon.github.io/vunk-flow/)
[![Deploy Docs](https://github.com/Geosophon/vunk-flow/actions/workflows/deploy-docs.yml/badge.svg)](https://github.com/Geosophon/vunk-flow/actions/workflows/deploy-docs.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-3b82f6)](./LICENSE)

**[在线文档 →](https://geosophon.github.io/vunk-flow/)** ｜ [快速开始](https://geosophon.github.io/vunk-flow/zh-CN/guide/quick-start) ｜ [组件](https://geosophon.github.io/vunk-flow/zh-CN/components/basic/logic-flow)

## 是什么

把「画布 + 节点 + 连线 + 节点表单 + 运行态」拆成可复用的 Vue 组件包：新增一种节点（换个大模型、加个检索、加个人工确认）只写一个包，不用动渲染层。

- **画布层** — `logic-flow` / `logic-flow-render` / `register-node` / `register-edge`，把 LogicFlow 实例、渲染、注册拆开
- **节点层** — `app-node-start`、`app-node-if-else`、`app-node-loop`、`app-node-user-upload`、`app-node-image-understanding`、`app-node-ai-chat` …… 每种节点自带表单、端口和输出
- **应用外壳** — `app/` 里是完整后台：布局、菜单、权限、暗色主题、keep-alive、请求封装，接后端只改 `.env.*` 与 `api/`
- **文档同仓** — `docs/` 基于 [vike-vue-content](https://github.com/Geosophon/vike-vue-content)，markdown + 可交互示例，推 master 自动部署到 GitHub Pages

## 快速开始

要求 Node >= 18、pnpm 11。

```bash
pnpm install      # postinstall 会给 packages/* 打 dev 桩，改源码即时生效

pnpm app:dev      # 主应用      http://localhost:5173
pnpm dev          # 文档站      http://localhost:9789

pnpm app:build    # 主应用产物  app/dist
pnpm docs:build   # 文档站产物  docs/dist/client
pnpm build        # packages/* 打包（gulp 流水线）
```

主应用的 `/api` 在开发期代理到 `https://llm.geosophon.com/api`（见 `app/vite.config.mts`）。没有后端时登录接口会失败，想看画布直接跑文档站。

## 目录结构

```
├── app/           主应用（Vue 3 SPA）
├── docs/          文档站（Vike + vike-vue-content，预渲染）
├── packages/      可独立构建的包
│   ├── components/   画布、节点、边、表单、UI
│   ├── shared/       fetch / 工具 / 类型
│   ├── composables/  组合式函数
│   ├── stores/       跨应用 store
│   └── icons/ locale/ styles/ entry/ api/
├── internal/      构建期工具（build-utils / build-constants / path）
├── scripts/       gulp 脚本：build / publish / docker / 脚手架
├── typings/       全局类型
└── tips/ todo/    笔记与待办
```

更细的说明见文档里的[目录结构](https://geosophon.github.io/vunk-flow/zh-CN/guide/project-structure)。

## 技术栈

Vue 3 · TypeScript · Vite · Vike · pnpm workspace · UnoCSS · Element Plus · LogicFlow · Pinia · Vitest

## 贡献

Issue / PR 都欢迎：<https://github.com/Geosophon/vunk-flow/issues>

```bash
pnpm lint          # eslint（docs）
pnpm lint:fix      # oxlint 自动修复
```

## 许可证

[MIT](./LICENSE) © 2026 EralChen
