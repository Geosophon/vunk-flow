<script lang="ts" setup>
import { VkAppNode } from '@vunk-flow/components/app-node'
import { type __VkRegisterNode, MagnetRule } from '@vunk-flow/components/register-node'
import { props as dProps, emits } from './ctx'
import FormItems from './form-items.vue'

defineOptions({
  name: 'VkAppNodeIfElse',
})
const props = defineProps(dProps)
const emit = defineEmits(emits)

const getDefaultAnchor: __VkRegisterNode.GetDefaultAnchor = function () {
  const anchors: __VkRegisterNode.AnchorConfig[] = []
  const x = this.x
  const y = this.y
  const width = this.width
  const id = this.id

  anchors.push({
    id: `${id}-left`,
    x: x - width / 2,
    y,
    magnetRule: MagnetRule.passive,
    edgeAddable: false,
  })

  return anchors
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
  width: 650px;
}
</style>
