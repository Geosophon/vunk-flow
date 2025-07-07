<script lang="ts" setup>
import type { Ref } from 'vue'
import { computed, ref } from 'vue'
import { props as dProps } from './ctx'
import { ResizingDirection, useResizing } from './use'

defineOptions({
  name: 'VkResizable',
})
const props = defineProps(dProps)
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

const {
  start: resizingStart,
  styleValue: resizingStyle,
  resizing,
} = useResizing(panelNode, {
  minHeight,
  minWidth,
  container,
  sizeOnly: props.sizeOnly,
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

      ...resizingStyle,
    }"
  >
    <slot></slot>
    <div
      class="vk-resizable__rb"
      @mousedown="resizingStart(ResizingDirection.RightBottom, $event)"
    ></div>
    <div
      v-if="!props.sizeOnly"
      class="vk-resizable__tl"
      @mousedown="resizingStart(ResizingDirection.LeftTop, $event)"
    ></div>
  </div>
</template>

<style>
.vk-resizable{
  min-width: var(--vk-resizable-minwidth);
  min-height: var(--vk-resizable-minheight);
  /* position: relative; */
}

.vk-resizable__rb{
  position: absolute;
  bottom: 0;
  right: 0;
  width: 10px;
  height: 10px;
  cursor: se-resize;
}

.vk-resizable__rb::before {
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
