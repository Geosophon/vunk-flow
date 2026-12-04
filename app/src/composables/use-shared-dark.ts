import { createSharedComposable, useDark } from '@vueuse/core'

/**
 * 全局共享的暗色状态。
 *
 * 内部就是 `useDark`，多处以 `createSharedComposable` 共享同一份状态，
 * 保证 `<html class="dark">` 与 localStorage 始终一致。
 */
export const useSharedDark = createSharedComposable(() => {
  return useDark({
    storageKey: 'VUNK_FLOW_DARK',
  })
})
