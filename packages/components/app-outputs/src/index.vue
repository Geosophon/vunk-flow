<script lang="ts" setup>
import { VkCopyable } from '@vunk-flow/components/copyable'
import { props as dProps } from './ctx'

defineOptions({
  name: 'VkAppOutputs',
})
defineProps(dProps)
// const emit = defineEmits(emits)
</script>

<template>
  <div class="vk-app-outputs">
    <div class="vk-app-outputs-header">
      {{ header }}
    </div>

    <div class="vk-app-outputs-body">
      <VkCopyable
        v-for="field in data"
        :key="field.prop"
        :label="field.label ?? ''"
        :value="field.prop"
        :type="field.type"
        :description="field.description ?? ''"
        :format-copy-value="({ value }) => `{{ ${nodeId}.${value} }}`"
      ></VkCopyable>
    </div>
  </div>
</template>

<style>
.vk-app-outputs-header{
  margin-bottom: 8px;
}
.vk-app-outputs-header::before {
  content: '';
  display: inline-block;
  width: 4px;
  height: 1.5em;
  vertical-align: middle;
  background-color: var(--el-color-primary);
  margin-right: 0.75em;
}
</style>
