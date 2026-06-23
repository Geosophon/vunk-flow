import type { VueNodeModel } from '@logicflow/vue-node-registry'
import type { ComputedRef } from 'vue'
import { inject, type InjectionKey, provide } from 'vue'

const nodeModelInjectKey = '@vunk/flow:nodeModel' as unknown as InjectionKey<VueNodeModel>
export function initNodeModel (node: VueNodeModel) {
  provide(nodeModelInjectKey, node)
}
export function useNodeModel () {
  const node = inject(nodeModelInjectKey, null)
  if (!node) {
    throw new Error('useNodeModel must be used within a component that provides getNode')
  }
  return node
}

export function tryNodeModel () {
  const node = inject(nodeModelInjectKey, null)
  return node
}

const nodePropertiesInjectKey = '@vunk/flow:nodeProperties' as unknown as InjectionKey<Record<string, any>>

export function initNodeProperties (properties: Record<string, any>) {
  provide(nodePropertiesInjectKey, properties)
}

export function useNodeProperties () {
  const properties = inject(nodePropertiesInjectKey, null)

  if (!properties) {
    console.warn('useNodeProperties must be used within a component that provides node properties')
  }
  return properties ?? {}
}

const isRtlInjectKey = '@vunk/flow:isRtl' as unknown as InjectionKey<ComputedRef<boolean>>

export function initIsRtl (isRtl: ComputedRef<boolean>) {
  provide(isRtlInjectKey, isRtl)
}

export function useIsRtl () {
  return inject(isRtlInjectKey, null)
}
