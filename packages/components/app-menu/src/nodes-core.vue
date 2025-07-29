<script lang="ts" setup>
import type { __VkNodeSegment } from '@vunk-flow/components/node-segment'
import type { PropType } from 'vue'

defineProps({
  items: {
    type: Array as PropType<__VkNodeSegment.NodeSegment[]>,
    required: true,
  },
})
</script>

<template>
  <div
    v-for="({ attrs, slots }) in items"
    :key="attrs.value"
    class="vk-menu-node-item"
  >
    <component :is="slots.icon"></component>
    <div
      class="vk-menu-node-item-text"
    >
      <dt>{{ attrs.label }}</dt>
      <dd>{{ attrs.description }}</dd>
    </div>
  </div>

  <div
    v-if="items.length === 0"
  >
    <el-text type="info">
      暂无组件
    </el-text>
  </div>
</template>
