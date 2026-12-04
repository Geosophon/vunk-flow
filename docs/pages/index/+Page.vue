<template>
  <div class="home">
    <section class="home-hero">
      <p class="home-badge">Vue 3 · Vite · Vike · pnpm workspace</p>
      <h1 class="home-title">Vunk Flow</h1>
      <p class="home-subtitle">
        基于 LogicFlow 的 AI 工作流编排前端。<br>
        自带节点体系、表单与表格、主题、权限外壳和一套文档站。
      </p>

      <div class="home-actions">
        <Link class="home-button is-primary" href="/zh-CN/guide/quick-start">
          快速开始
        </Link>
        <Link class="home-button" href="/zh-CN/components/basic/logic-flow">
          浏览组件
        </Link>
        <a
          class="home-button is-ghost"
          href="https://github.com/Geosophon/vunk-flow"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </div>
    </section>

    <section class="home-features">
      <article
        v-for="item in features"
        :key="item.title"
        class="home-feature"
      >
        <h3 class="home-feature-title">
          {{ item.title }}
        </h3>
        <p class="home-feature-desc">
          {{ item.desc }}
        </p>
      </article>
    </section>

    <section class="home-quick">
      <h2 class="home-quick-title">
        30 秒跑起来
      </h2>
      <pre class="home-code"><code>pnpm install
pnpm app:dev     # 主应用
pnpm dev         # 文档站</code></pre>
      <p class="home-quick-note">
        更多说明见 <Link href="/zh-CN/guide/quick-start">快速开始</Link>
        与 <Link href="/zh-CN/guide/project-structure">目录结构</Link>。
      </p>
    </section>
  </div>
</template>

<script lang="ts" setup>
import { Link } from 'vike-vue-content/components/link'

const features = [
  {
    title: '节点即组件',
    desc: '每种节点都是一个独立的 Vue 包，注册、端口、表单、输出各自解耦，新增一种节点不用动渲染层。',
  },
  {
    title: 'LogicFlow 之上',
    desc: 'logic-flow / logic-flow-render / register-node / register-edge 把画布、渲染、注册拆开，替换实现成本很低。',
  },
  {
    title: '开箱即用的 app 外壳',
    desc: '布局、菜单、权限、暗色主题、keep-alive、请求封装都在 app/ 里，接后端只需要换一组 VITE_* 环境变量。',
  },
  {
    title: 'Monorepo 与文档同仓',
    desc: 'packages/* 可单独构建成 npm 包，docs/ 用 vike-vue-content 生成，示例即文档，推 master 自动部署到 Pages。',
  },
]
</script>

<style scoped>
.home {
  max-width: 960px;
  margin: 0 auto;
  padding: 4rem 1rem 5rem;
}

.home-hero {
  text-align: center;
}

.home-badge {
  display: inline-block;
  margin: 0 0 1.25rem;
  padding: 0.25rem 0.75rem;
  font-size: 0.75rem;
  letter-spacing: 0.04em;
  color: var(--color-text-muted);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 999px;
}

.home-title {
  margin: 0;
  font-size: clamp(2.5rem, 6vw, 3.5rem);
  line-height: 1.15;
  font-weight: 700;
  color: var(--color-text);
}

.home-subtitle {
  margin: 1rem auto 0;
  max-width: 34rem;
  font-size: 1rem;
  line-height: 1.75;
  color: var(--color-text-muted);
}

.home-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 2rem;
}

.home-button {
  display: inline-flex;
  align-items: center;
  padding: 0.6rem 1.25rem;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--color-text);
  text-decoration: none;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.home-button:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.home-button.is-primary {
  color: #fff;
  background-color: var(--color-primary);
  border-color: var(--color-primary);
}

.home-button.is-primary:hover {
  color: #fff;
  background-color: var(--color-primary-dark);
  border-color: var(--color-primary-dark);
}

.home-button.is-ghost {
  background-color: transparent;
}

.home-features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
  margin-top: 4rem;
}

.home-feature {
  padding: 1.25rem;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
}

.home-feature-title {
  margin: 0 0 0.5rem;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--color-text);
}

.home-feature-desc {
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.7;
  color: var(--color-text-muted);
}

.home-quick {
  margin-top: 4rem;
  text-align: center;
}

.home-quick-title {
  margin: 0 0 1rem;
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--color-text);
}

.home-code {
  margin: 0;
  padding: 1rem 1.25rem;
  overflow-x: auto;
  text-align: left;
  font-size: 0.85rem;
  line-height: 1.8;
  color: var(--color-text);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
}

.home-quick-note {
  margin-top: 1rem;
  font-size: 0.85rem;
  color: var(--color-text-muted);
}

.home-quick-note :deep(a) {
  color: var(--color-primary);
  text-decoration: none;
}

.home-quick-note :deep(a:hover) {
  text-decoration: underline;
}
</style>
