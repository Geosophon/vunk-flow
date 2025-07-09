import type { LogicFlow } from '@logicflow/core'
import type { InjectionKey } from 'vue'
import type { LogicFlowEmitter } from './types'
import { inject, onActivated, onDeactivated, onUnmounted, provide } from 'vue'

const symbol = Symbol('LogicFlow') as InjectionKey<LogicFlow>

export function provideLogicFlow (lf: LogicFlow) {
  provide(symbol, lf)
}

export function useLogicFlow (): LogicFlow {
  const lf = inject(symbol, null)
  if (!lf) {
    throw new Error('LogicFlow instance is not provided. Please ensure you have called provideLogicFlow before using useLogicFlow.')
  }
  return lf
}

export function tryLogicFlow (): LogicFlow | null {
  return inject(symbol, null)
}

const emitterSymbol = Symbol('LogicFlowEmitter') as InjectionKey<LogicFlowEmitter>
export function providerLogicFlowMitter (e: LogicFlowEmitter) {
  provide(emitterSymbol, e)
}

export function useLogicFlowEmitter () {
  const emitter = inject(emitterSymbol, null)
  if (!emitter) {
    throw new Error('LogicFlowEmitter instance is not provided. Please ensure you have called providerLogicFlowMitter before using useLogicFlowEmitter.')
  }

  /**
   * 增强的 on 方法，在组件卸载时自动移除事件监听
   * @param event
   * @param callback
   */
  const emitterOn: typeof emitter.on = (event, callback) => {
    emitter.on(event, callback)
    onActivated(() => {
      emitter.on(event, callback)
    })
    onDeactivated(() => {
      emitter.off(event, callback)
    })
    onUnmounted(() => {
      emitter.off(event, callback)
    })
  }

  return {
    emitter,
    emitterOn,
  }
}
