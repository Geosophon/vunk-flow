<script lang="tsx" setup>
import type { AnchorConfig, GetDefaultAnchor } from './types'

import { MagnetRule, VkRegisterNode } from '@vunk-flow/components/register-node'
import { computed } from 'vue'
import AddPane from './add-pane.vue'
import { props as dProps, emits } from './ctx'

defineOptions({
  name: 'VkNodeDefault',
})
const props = defineProps(dProps)
defineEmits(emits)

interface ResolvedAnchor {
  group: 'left' | 'right'
  semanticGroup: 'start' | 'end' | 'left' | 'right'
  magnetRule?: AnchorConfig['magnetRule']
  edgeAddable?: boolean
}

function resolveAnchors (rtl: boolean) {
  const result: ResolvedAnchor[] = []
  for (const anchor of props.anchors) {
    if (anchor === 'segment') {
      continue
    }

    if (anchor === 'start') {
      result.push({
        group: rtl ? 'right' : 'left',
        semanticGroup: 'start',
        magnetRule: MagnetRule.passive,
        edgeAddable: false,
      })
      continue
    }

    if (anchor === 'end') {
      result.push({
        group: rtl ? 'left' : 'right',
        semanticGroup: 'end',
        magnetRule: MagnetRule.active,
      })
      continue
    }

    if (anchor === 'left') {
      result.push({
        group: 'left',
        semanticGroup: 'left',
        magnetRule: MagnetRule.passive,
        edgeAddable: false,
      })
      continue
    }

    if (anchor === 'right') {
      result.push({
        group: 'right',
        semanticGroup: 'right',
        magnetRule: MagnetRule.active,
      })
    }
  }
  return result
}

const hasSegmentAnchor = computed(() => props.anchors.includes('segment'))

const getAnchor: GetDefaultAnchor = function () {
  const anchors: AnchorConfig[] = []
  const x = this.x
  const y = this.y
  const width = this.width
  const id = this.id
  const resolvedAnchors = resolveAnchors(this.isRtl)

  anchors.push(...resolvedAnchors.map((anchor) => {
    const group = anchor.group!
    const isLeft = group === 'left'
    return {
      ...anchor,
      group,
      id: `${id}-${group}`,
      x: isLeft ? x - width / 2 : x + width / 2,
      y,
    }
  }))

  if (hasSegmentAnchor.value) {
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
