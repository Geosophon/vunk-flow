<script lang="tsx" setup>
import type { AnchorConfig, GetDefaultAnchor } from './types'

import { MagnetRule, VkRegisterNode } from '@vunk-flow/components/register-node'
import AddPane from './add-pane.vue'
import { props as dProps, emits } from './ctx'

defineOptions({
  name: 'VkNodeDefault',
})
const props = defineProps(dProps)
defineEmits(emits)

const getAnchor: GetDefaultAnchor = function () {
  const anchors: AnchorConfig[] = []
  const x = this.x
  const y = this.y
  const width = this.width
  const id = this.id

  if (props.anchors.includes('left')) {
    anchors.push({
      group: 'left',
      id: `${id}-left`,
      x: x - width / 2,
      y,
      magnetRule: MagnetRule.passive,
      edgeAddable: false,
    })
  }

  if (props.anchors.includes('right')) {
    anchors.push({
      group: 'right',
      id: `${id}-right`,
      x: x + width / 2,
      y,
      magnetRule: MagnetRule.active,
    })
  }

  if (props.anchors.includes('segment')) {
    const { items } = this.anchorsContext
    const configList = items
      .map(item => ({
        group: 'segment' as const,
        ...item.attrs,
      }))
      .filter(item => item.id)

    anchors.push(...configList)
  }

  return anchors
}
</script>

<template>
  <VkRegisterNode
    :type="props.type"
    :get-default-anchor="getDefaultAnchor ?? getAnchor"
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
        <template #default="{ el, visible, anchor }">
          <slot
            name="anchor_pane"
            v-bind="{
              ...slotProps,
              el,
              visible,
              anchor,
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

.lf-node-content.vk-node-default rect[filter="url(#shadow)"] {
  fill: transparent;
}
</style>
