<script lang="ts" setup>
import { VkCopyable } from '@vunk-flow/components/copyable'
import { useLocale } from '@vunk-flow/composables/element-plus'
import { computed } from 'vue'
import { props as dProps } from './ctx'

defineOptions({
  name: 'VkAppOutputs',
})
const props = defineProps(dProps)
const { tr } = useLocale()
const headerText = computed(() => props.header || tr('vk.appOutputs.header', '输出参数'))
// const emit = defineEmits(emits)
</script>

<template>
  <div class="vk-app-outputs">
    <div class="vk-app-outputs-header">
      {{ headerText }}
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
