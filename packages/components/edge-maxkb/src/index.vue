<script lang="ts" setup>
import { useEventListener } from '@vueuse/core'
import { VkRegisterEdge } from '@vunk-flow/components/register-edge'
import { useLogicFlow } from '@vunk-flow/composables'
import Core from './core.vue'
import { createModel } from './createModel'

defineOptions({
  name: 'VkEdgeMaxkb',
})

const lf = useLogicFlow()

lf.on('edge:click', ({ e }) => {
  const target = e.target as HTMLElement

  const closet = target.closest(`.vk-edge-maxkb-close`)
  if (closet) {
    const id = closet?.getAttribute('data-id')
    if (id) {
      lf.deleteEdge(id)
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
