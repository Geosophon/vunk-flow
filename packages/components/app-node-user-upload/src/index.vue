<script lang="ts" setup>
import { VkAppNode } from '@vunk-flow/components/app-node'
import { props as dProps, emits } from './ctx'
import FormItems from './form-items.vue'

defineOptions({
  name: 'VkAppNodeUserUpload',
})
const props = defineProps(dProps)
const emit = defineEmits(emits)
</script>

<template>
  <VkAppNode
    :type="type"
    :anchors="['right']"
    body-gap="var(--gap-m)"
    class="app-node-user-upload"
  >
    <FormItems></FormItems>
  </VkAppNode>
</template>

<style>
.app-node-user-upload{
  width: 500px;
}
</style>
