import type { MaybeRef, Ref, StyleValue } from 'vue'
import { computed, onMounted, onUnmounted, reactive, ref, unref } from 'vue'

export enum ResizingDirection {
  BottomRight = 'br',
  TopLeft = 'tl',
}

export function useResizing (elRef: Ref<HTMLElement>, options: {
  minHeight?: number | Ref<number | undefined>
  minWidth?: number | Ref<number | undefined>
  container?: Ref<HTMLElement>
  getPct?: () => number
} = {}) {
  const resizing = ref(false)
  const startWidth = ref(0)
  const startHeight = ref(0)
  const startX = ref(0)
  const startY = ref(0)
  const startLeft = ref(0)
  const startTop = ref(0)
  const direction = ref(ResizingDirection.BottomRight) // 新增方向变量
  const getPct = options.getPct || (() => 1)

  const styleRaw = reactive({} as {
    width?: number
    height?: number
    left?: number
    top?: number
  })

  const styleValue = computed(() => {
    const s: StyleValue = {}
    if (styleRaw.width !== undefined) {
      s.width = `${styleRaw.width}px`
    }
    if (styleRaw.height !== undefined) {
      s.height = `${styleRaw.height}px`
    }
    if (styleRaw.left !== undefined) {
      s.left = `${styleRaw.left}px`
    }
    if (styleRaw.top !== undefined) {
      s.top = `${styleRaw.top}px`
    }
    return s
  })

  const start = (d: ResizingDirection, event: MouseEvent) => {
    direction.value = d

    startX.value = event.clientX
    startY.value = event.clientY
    startWidth.value = elRef.value?.offsetWidth || 0
    startHeight.value = elRef.value?.offsetHeight || 0

    startLeft.value = elRef.value?.offsetLeft || 0
    startTop.value = elRef.value?.offsetTop || 0

    if (options.container?.value) {
      styleRaw.top = startTop.value
      styleRaw.left = startLeft.value
    }

    styleRaw.width = startWidth.value
    styleRaw.height = startHeight.value

    resizing.value = true

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
  }

  function handleMouseMove (event: MouseEvent) {
    if (!resizing.value || !elRef.value)
      return

    const dx = (event.clientX - startX.value) * getPct()

    const dy = (event.clientY - startY.value) * getPct()

    const minHeight = unref(options.minHeight)
    const minWidth = unref(options.minWidth)

    switch (direction.value) {
      case ResizingDirection.BottomRight: {
        let newWidth = startWidth.value + dx
        let newHeight = startHeight.value + dy

        // Apply minWidth and minHeight constraints
        if (minWidth !== undefined) {
          newWidth = Math.max(newWidth, minWidth)
        }
        if (minHeight !== undefined) {
          newHeight = Math.max(newHeight, minHeight)
        }

        // Apply container constraints
        if (options.container?.value) {
          const containerRect = options.container.value.getBoundingClientRect()
          const elRect = elRef.value.getBoundingClientRect()

          // Ensure the new width doesn't cause the element to overflow the container
          if (elRect.left + newWidth > containerRect.right) {
            newWidth = containerRect.right - elRect.left
          }
          // Ensure the new height doesn't cause the element to overflow the container
          if (elRect.top + newHeight > containerRect.bottom) {
            newHeight = containerRect.bottom - elRect.top
          }
        }

        styleRaw.width = newWidth
        styleRaw.height = newHeight

        break
      }

      case ResizingDirection.TopLeft: {
        // 左上角调整大小逻辑
        let newWidth = startWidth.value - dx
        let newHeight = startHeight.value - dy
        let newLeft = startLeft.value + dx
        let newTop = startTop.value + dy

        if (minWidth !== undefined) {
          if (newWidth < minWidth) {
            newLeft -= minWidth - newWidth
            newWidth = minWidth
          }
        }
        if (minHeight !== undefined) {
          if (newHeight < minHeight) {
            newTop -= minHeight - newHeight
            newHeight = minHeight
          }
        }

        if (options.container?.value) {
        // newLeft startTop 不可超过容器左上角
        // newLeft 和 newTop 是相对于容器的位置，而不是相对于页面的位置

          // Ensure newLeft is within container bounds
          if (newLeft < 0) {
            newLeft = 0
            newWidth = startWidth.value + startLeft.value
          }
          // Ensure newTop is within container bounds
          if (newTop < 0) {
            newTop = 0
            newHeight = startHeight.value + startTop.value
          }
        }

        styleRaw.width = newWidth
        styleRaw.height = newHeight
        styleRaw.left = newLeft
        styleRaw.top = newTop
        break
      }
    }
  }

  function handleMouseUp () {
    resizing.value = false
    document.removeEventListener('mousemove', handleMouseMove)
    document.removeEventListener('mouseup', handleMouseUp)
  }

  onMounted(() => {
    document.addEventListener('mouseup', handleMouseUp)
  })

  onUnmounted(() => {
    document.removeEventListener('mouseup', handleMouseUp)
    document.removeEventListener('mousemove', handleMouseMove)
  })

  return {
    styleRaw,
    styleValue,
    start,
    resizing,
  }
}
