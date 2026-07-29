import { inject, type InjectionKey, provide, Ref, ref } from 'vue'

export interface CollapseContext {
  titleEditable: Ref<boolean>
  renameTitle: () => void
}

const collapseInjectKey = '@vunk/flow:collapse' as unknown as InjectionKey<CollapseContext>

export function initCollapse () {

  const titleEditable = ref(false)

  const renameTitle = () => {
    titleEditable.value = true
  }

  provide(collapseInjectKey, {
    renameTitle,
    titleEditable,
  })

  return {
    titleEditable,
    renameTitle,
  }
}

export function tryCollapse () {
  return inject(collapseInjectKey, null)
}
