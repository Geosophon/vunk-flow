<script lang="ts" setup>
import { VkAppNode } from '@vunk-flow/components/app-node'
// import { props as dProps, emits } from './ctx'
import FormItems from './form-items.vue'

defineOptions({
  name: 'VkAppNodeIfElse',
})
// const props = defineProps(dProps)
// const emit = defineEmits(emits)
</script>

<template>
  <VkAppNode
    type="VkAppNodeIfElse"
    :anchors="['left', 'segment']"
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
