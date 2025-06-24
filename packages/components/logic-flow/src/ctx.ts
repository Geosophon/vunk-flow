import type { Options } from '@logicflow/core'
import type { PropType } from 'vue'
import type { LoadEvent } from './types'

export const props = {
  defaultOptions: {
    type: Object as PropType<Partial<Options.Common>>,
    default: () => ({}),
  },
}

export const emits = {
  load: (_e: LoadEvent) => true,
}
