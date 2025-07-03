<script lang="ts" setup>
import { VkRegisterNode } from '@vunk-flow/components/register-node'
import Core from './core.vue'
import { createModel } from './createModel'
import { createView } from './createView'

defineOptions({
  name: 'VkEdgeMaxkb',
})
</script>

<template>
  <VkRegisterNode
    type="VkEdgeMaxkb"
    :create-view="createView"
    :create-model="createModel"
  >
    <template #default="{ node }">
      <Core :node="node"></Core>
    </template>
  </VkRegisterNode>
</template>
