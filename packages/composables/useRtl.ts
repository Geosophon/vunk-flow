import {
  computed,
  onBeforeUnmount,
  ref,
  watch,
  type ComputedRef,
  type Ref,
} from 'vue'

export const useRtl = (
  target: Ref<HTMLElement | null | undefined>,
): ComputedRef<boolean> => {
  const tick = ref(0)

  const isRtl = computed(() => {
    void tick.value
    const el = target.value
    if (!el) return false
    return el.matches(':dir(rtl)') || getComputedStyle(el).direction === 'rtl'
  })

  let observer: MutationObserver | null = null
  const watchAncestors = (el: HTMLElement) => {
    observer?.disconnect()
    observer = new MutationObserver(() => { tick.value++ })
    let cur: HTMLElement | null = el.parentElement
    while (cur) {
      observer.observe(cur, {
        attributes: true,
        attributeFilter: ['dir', 'style', 'class'],
      })
      cur = cur.parentElement
    }
  }

  watch(
    target,
    (el) => {
      if (el) watchAncestors(el)
      else observer?.disconnect()
    },
    { immediate: true, flush: 'post' },
  )

  onBeforeUnmount(() => observer?.disconnect())
  return isRtl
}
