import type { VueNodeModel } from '@logicflow/vue-node-registry'
import { inject, type InjectionKey, provide } from 'vue'

const injectKey = '@vunk/flow:node' as unknown as InjectionKey<VueNodeModel>

export function initNodeModel (node: VueNodeModel) {
  provide(injectKey, node)
}

export function useNodeModel () {
  const node = inject(injectKey, null)
  if (!node) {
    throw new Error('useNodeModel must be used within a component that provides getNode')
  }
  return node
}
