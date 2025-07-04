<script lang="ts" setup>
import { VkRegisterEdge } from '@vunk-flow/components/register-edge'
import { useLogicFlow, useLogicFlowEmitter } from '@vunk-flow/composables'
import Core from './core.vue'
import { createModel } from './createModel'
import { isMouseInElement } from './utils'

defineOptions({
  name: 'VkEdgeMaxkb',
})

const lf = useLogicFlow()
const { emitterOn } = useLogicFlowEmitter()

emitterOn('edge:click', ({ e, data }) => {
  const target = e.target as HTMLElement
  const closet = target.closest('.lf-edge')
  if (closet) {
    const closeEl = closet.querySelector('.vk-edge-maxkb-close')
    if (closeEl && isMouseInElement(closeEl as HTMLElement, e)) {
      lf.deleteEdge(data.id)
    }
  }
})
</script>

<template>
  <VkRegisterEdge
    type="VkEdgeMaxkb"
    :create-model="createModel"
  >
    <template #default="{ node }">
      <Core
        class="vk-edge-maxkb-close"
        :model="node"
        :data-id="node.id"
      ></Core>
    </template>
  </VkRegisterEdge>
</template>
