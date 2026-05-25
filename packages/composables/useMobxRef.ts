import type { Ref } from 'vue'
import { autorun } from 'mobx'
import { onUnmounted, ref } from 'vue'

export function useMobxRef<T> (getter: () => T): Ref<T> {
  const value = ref<T>(getter() as T)
  const disposer = autorun(() => {
    value.value = getter()
  })
  onUnmounted(disposer) // 自动清理
  return value as Ref<T>
}
