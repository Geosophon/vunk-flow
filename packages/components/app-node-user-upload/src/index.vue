<script lang="ts" setup>
import { WindPower } from '@element-plus/icons-vue'
import { VkAppNode } from '@vunk-flow/components/app-node'
import VkAvatar from '@vunk/plus/components/avatar'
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
    :label-readonly="true"
  >
    <template #icon>
      <VkAvatar
        :icon="WindPower"
      ></VkAvatar>
    </template>
    <template #trailing>
      <span></span>
    </template>

    <FormItems></FormItems>
  </VkAppNode>
</template>

<style>
.app-node-user-upload{
  width: 500px;
}
</style>
