<script lang="ts" setup>
import type { Model } from '@logicflow/core'
import type { Node } from '@vunk-flow/shared'
import type { PropType } from 'vue'
import { VkGlobalRendererTemplate } from '@vunk/core/components/global-renderer-template'

defineProps({
  visible: {
    type: Boolean,
    required: false,
  },

  /**
   * @description 挂载的元素
   */
  el: {
    type: Object as PropType<HTMLElement>,
    required: false,
  },

  /**
   * @description 当前节点实例
   */
  node: {
    type: Object as PropType<Node>,
    required: false,
  },

  /**
   * @description 当前锚点实例
   */
  anchor: {
    type: Object as PropType<Model.AnchorConfig>,
    required: false,
  },

})
</script>

<template>
  <VkGlobalRendererTemplate
    :active="visible"
    :data="{
      to: el,
      visible,
      node,
      anchor,
    }"
  ></VkGlobalRendererTemplate>
</template>
