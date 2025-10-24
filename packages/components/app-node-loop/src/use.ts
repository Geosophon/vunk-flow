import type { InjectionKey } from 'vue'
import type { LoopNodeContext } from './types'
import { inject, provide } from 'vue'

const LoopNodeContextKey = 'LoopNodeContextKey' as unknown as InjectionKey<LoopNodeContext>

export function provideLoopNodeContext (ctx: LoopNodeContext) {
  provide(LoopNodeContextKey, ctx)
}

export function tryLoopNodeContext () {
  return inject(LoopNodeContextKey, null)
}

export function useLoopNodeContext () {
  const context = inject(LoopNodeContextKey)
  if (!context) {
    throw new Error('LoopNodeContext is not provided')
  }
  return context
}
