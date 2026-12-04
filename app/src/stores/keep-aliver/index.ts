import { isNotEmptyObject } from '@vunk/core/shared/utils-object'
import { waiting } from '@vunk/core/shared/utils-promise'
import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

/**
 * `<KeepAlive :include>` 的名字收集器。
 *
 * 路由 `meta.noCache === 1` 的页面不进入缓存；其余页面在挂载后把组件名塞进 include。
 * 原先来自 `@skzz/platform/stores/keep-aliver`。
 */
export const useKeepAliverStore = defineStore('keepAliver', () => {
  const includeSet = ref(new Set<string>())

  const include = computed(() => Array.from(includeSet.value))

  function addInclude (name: string) {
    includeSet.value.add(name)
  }

  function removeInclude (name: string) {
    includeSet.value.delete(name)
  }

  function collectingInclude () {
    const route = useRoute()

    return watch(() => route.matched, async (matched) => {
      const item = matched.at(-1)
      if (!item) {
        return
      }
      if (item.meta.noCache === 1) {
        return
      }

      const instances = (item as any).instances as Record<string, any> | undefined
      if (!instances) {
        return
      }

      await waiting(() => isNotEmptyObject(instances))

      for (const key in instances) {
        const instance = instances[key]
        const vm = instance?.$
        const name = vm?.type?.name
        if (name) {
          addInclude(name)
        }
      }
    }, {
      immediate: true,
    })
  }

  return {
    include,
    addInclude,
    removeInclude,
    collectingInclude,
  }
})
