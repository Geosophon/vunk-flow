<script lang="ts" setup>
import type { __VkRegisterNode } from '@vunk-flow/components/register-node'
import { VkAppNode } from '@vunk-flow/components/app-node'
import { props as dProps, emits } from './ctx'
import FormItems from './form-items.vue'

defineOptions({
  name: 'VkAppNodeIfElse',
})
const props = defineProps(dProps)
const emit = defineEmits(emits)

const getDefaultAnchor: __VkRegisterNode.GetDefaultAnchor = function () {
  return []
}
</script>

<template>
  <VkAppNode
    type="VkAppNodeIfElse"
    :get-default-anchor="getDefaultAnchor"
    collapse-class="vk-app-node-if-else-collapse"
  >
    <FormItems />
  </VkAppNode>
</template>

<style>
.vk-app-node-if-else-collapse{
  width: 400px;
}
</style>
