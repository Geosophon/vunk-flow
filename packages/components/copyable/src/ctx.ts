import type { PropType } from 'vue'

export const props = {
  label: {
    type: String,
    required: true as const,
  },
  value: {
    type: [String, Number],
    required: true as const,
  },

  formatCopyValue: {
    type: Function as PropType<
      (e: { label: string, value: any }) => string
    >,
    default: ({ value }: { value: string }) => `${value}`,
  },
}

export const emits = {
}
