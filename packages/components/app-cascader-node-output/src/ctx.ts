export const props = {
  modelValue: {
    type: Array<string>,
    default: () => [],
  },
  teleported: {
    type: Boolean,
    default: false,
  },
}

export const emits = {
  'update:modelValue': null,
}
