<!-- https://vike.dev/Layout -->

<template>
  <ConfigProvider :locale="zhCN">
    <div class="layout">
      <header class="layout-header">
        <div class="layout-header-inner">
          <div class="layout-header-main">
            <a :href="withBase('/zh-CN')" class="layout-header-brand">
              <span class="layout-header-title">Vunk Flow</span>
            </a>
            <LayoutNav :items="headerNav" :current-path="headerCurrentPath" />
          </div>
          <div class="layout-header-actions">
            <div ref="pickerRef" class="theme-picker-wrapper">
              <button
                class="theme-picker-trigger"
                :class="{ 'is-open': isPickerOpen }"
                title="主题设置"
                aria-label="主题设置"
                @click="isPickerOpen = !isPickerOpen"
              >
                🎨
              </button>
              <Transition name="picker-panel">
                <div v-if="isPickerOpen" class="theme-picker-panel">
                  <ThemeSettings />
                </div>
              </Transition>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main class="layout-main">
        <slot></slot>
      </main>
    </div>
  </ConfigProvider>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { usePageContext } from 'vike-vue/usePageContext'
import 'element-plus/dist/index.css'
import 'vike-vue-content/index.css'
import '@logicflow/core/dist/index.css'
import '../styles/reset.css'
import 'uno.css'
import { ConfigProvider } from 'vike-vue-content/components/config-provider'
import { LayoutNav } from 'vike-vue-content/components/layout-nav'
import { ThemeToggle } from 'vike-vue-content/components/theme-toggle'
import { ThemeSettings } from 'vike-vue-content/components/theme-settings'
import { useTheme } from 'vike-vue-content/composables/theme'
import { zhCN } from 'vike-vue-content/locale'
import type { DocsHeaderNavItem } from 'vike-vue-content/shared/types'

const pageContext = usePageContext()

const baseServer = computed(() => {
  return (pageContext as { _baseServer?: string })._baseServer ?? '/'
})

function withBase (path: string) {
  const base = baseServer.value
  if (base === '/') return path
  return `${base.replace(/\/$/, '')}${path}`
}

const headerCurrentPath = computed(() => {
  const pathname = pageContext.urlPathname
  const base = baseServer.value

  if (base === '/' || !pathname.startsWith(base)) {
    return pathname
  }

  const trimmed = pathname.slice(base.length)
  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`
})

const headerNav = computed<DocsHeaderNavItem[]>(() => {
  const data = pageContext.data as { headerNav?: DocsHeaderNavItem[] } | undefined
  return data?.headerNav ?? []
})

useTheme()

const isPickerOpen = ref(false)
const pickerRef = ref<HTMLElement | null>(null)

function handleClickOutside (event: MouseEvent) {
  if (pickerRef.value && !pickerRef.value.contains(event.target as Node)) {
    isPickerOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('mousedown', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('mousedown', handleClickOutside)
})
</script>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.layout-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background-color: color-mix(in srgb, var(--color-bg) 75%, transparent);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-border);
}

.layout-header-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1.5rem;
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
  position: relative;
  overflow-x: clip;
}

.layout-header-main {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  min-width: 0;
  flex: 1;
}

.layout-header-brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: inherit;
}

.layout-header-title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--color-text);
}

.layout-header-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.theme-picker-wrapper {
  position: relative;
}

.theme-picker-trigger {
  background: none;
  border: none;
  padding: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius);
  transition: all 0.2s ease;
  font-size: 18px;
  line-height: 1;
  color: var(--color-text-muted);
}

.theme-picker-trigger:hover,
.theme-picker-trigger.is-open {
  background-color: var(--color-surface-elevated);
}

.theme-picker-panel {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  z-index: 50;
}

.picker-panel-enter-active,
.picker-panel-leave-active {
  transition: all 0.2s ease;
}

.picker-panel-enter-from,
.picker-panel-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.layout-main {
  flex: 1;
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
}

@media (max-width: 768px) {
  .layout-main {
    padding: 1rem;
    padding-top: 0;
  }
}
</style>

<style>
:root {
  --vvc-header-height: 57px;
}
</style>
