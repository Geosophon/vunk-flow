<script lang="ts" setup>
import type { Ref } from 'vue'
import { computed, ref, watch } from 'vue'
import { props as dProps, emits } from './ctx'
import { ResizingDirection, useResizing } from './use'

defineOptions({
  name: 'VkResizable',
})
const props = defineProps(dProps)
const emit = defineEmits(emits)
const panelNode = ref() as Ref<HTMLElement>
const minHeight = computed(() => {
  return props.minHeight
})
const minWidth = computed(() => {
  return props.minWidth
})
const container = computed(() => {
  return props.parentNode
})

const hasBr = computed(() => {
  return props.modules.includes('br')
})

const hasTl = computed(() => {
  return props.modules.includes('tl')
})

const {
  start: resizingStart,
  styleValue: resizingStyle,
  styleRaw: resizingRawStyle,
  resizing,
} = useResizing(panelNode, {
  minHeight,
  minWidth,
  container,
  getPct: props.getPct,
})

watch(() => resizingRawStyle.width, (v) => {
  emit('update:width', v)
})
watch(() => resizingRawStyle.height, (v) => {
  emit('update:height', v)
})

const height = computed(() => {
  return resizingRawStyle.height ?? props.height
})
const width = computed(() => {
  return resizingRawStyle.width ?? props.width
})
</script>

<template>
  <div
    ref="panelNode"
    class="vk-resizable"
    :class="{
      'is-resizing': resizing,
    }"
    :style="{
      '--vk-resizable-minwidth': minWidth ? `${minWidth}px` : undefined,
      '--vk-resizable-minheight': minHeight ? `${minHeight}px` : undefined,
      'width': width ? `${width}px` : undefined,
      'height': height ? `${height}px` : undefined,
      'left': resizingStyle.left,
      'top': resizingStyle.top,
    }"
  >
    <slot></slot>
    <div
      v-if="hasBr"
      class="vk-resizable__br"
      @mousedown="resizingStart(ResizingDirection.BottomRight, $event)"
    ></div>
    <div
      v-if="hasTl"
      class="vk-resizable__tl"
      @mousedown="resizingStart(ResizingDirection.TopLeft, $event)"
    ></div>
  </div>
</template>

<style>
.vk-resizable{
  min-width: var(--vk-resizable-minwidth);
  min-height: var(--vk-resizable-minheight);
  position: relative;
}

.vk-resizable__br{
  position: absolute;
  bottom: 0;
  right: 0;
  width: 10px;
  height: 10px;
  cursor: se-resize;
}

.vk-resizable__br::before {
  content: "";
  position: absolute;
  bottom: 0;
  right: 0;
  border-style: solid;
  border-width: 0 10px 10px 0;
  border-color: transparent var(--el-border-color-darker);
  transform: rotate(90deg);
}

.vk-resizable__tl{
  position: absolute;
  top: 0;
  left: 0;
  width: 10px;
  height: 10px;
  cursor: nw-resize;
}

.vk-resizable__tl::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  border-style: solid;
  border-width: 0 0 10px 10px;
  border-color: transparent var(--el-border-color-darker);
}
</style>
