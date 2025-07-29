<script lang="tsx" setup>
import type { __VkRegisterNode } from '@vunk-flow/components/register-node'

import { MagnetRule, VkRegisterNode } from '@vunk-flow/components/register-node'

import AddPane from './add-pane.vue'
import { props as dProps, emits } from './ctx'

defineOptions({
  name: 'VkNodeDefault',
})
const props = defineProps(dProps)
defineEmits(emits)

const getDefaultAnchor: __VkRegisterNode.GetDefaultAnchor = function () {
  const { x, y, width, id } = this

  const anchors: __VkRegisterNode.AnchorConfig[] = []

  if (props.anchors.includes('left')) {
    anchors.push({
      id: `${id}-left`,
      x: x - width / 2,
      y,
      magnetRule: MagnetRule.passive,
      edgeAddable: false,
    })
  }

  if (props.anchors.includes('right')) {
    anchors.push({
      id: `${id}-right`,
      x: x + width / 2,
      y,
      magnetRule: MagnetRule.active,
    })
  }

  return anchors
}
</script>

<template>
  <VkRegisterNode
    :type="props.type"
    :get-default-anchor="getDefaultAnchor"
    :content-class="{
      'vk-node-default': true,
    }"
  >
    <template #default="slotProps">
      <slot v-bind="slotProps">
        <div :style="{ width: '300px', height: '200px' }">
        </div>
      </slot>

      <AddPane
        :node-id="slotProps.node.id"
        :model-value="anchorPaneVisible"
        @update:model-value="$emit('update:anchorPaneVisible', $event)"
      >
        <template #default="{ el, visible }">
          <slot
            name="anchor_pane"
            v-bind="{
              ...slotProps,
              el,
              visible,
            }"
          ></slot>
        </template>
      </AddPane>
    </template>
  </VkRegisterNode>
</template>

<style>
.vk-node-default .vk-register-node-anchor.is-rule-active {
  cursor: pointer;
}
</style>
