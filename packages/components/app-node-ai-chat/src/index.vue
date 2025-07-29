<script lang="ts" setup>
import type { AiChatNodeProperties } from './types'
import { VkAppNode } from '@vunk-flow/components/app-node'
import { VkNodeSegment } from '@vunk-flow/components/node-segment'
// import { props as dProps, emits } from './ctx'
import FormItems from './form-items.vue'

defineOptions({
  name: 'VkAppNodeAiChat',
})
// const props = defineProps(dProps)
// const emit = defineEmits(emits)

const properties: AiChatNodeProperties = {
  collapsed: true,
  label: 'AI 对话',
  input: [],
  output: [],
  modelParams: {},
  modelId: '',
  prompt: '',
  result: true,
  system: '',
}
</script>

<template>
  <VkAppNode type="VkAppNodeAiChat">
    <FormItems></FormItems>
  </VkAppNode>

  <VkNodeSegment
    label="AI 对话节点"
    value="VkAppNodeAiChat"
    description="用于与 AI 进行对话"
    :properties="properties"
  ></VkNodeSegment>
</template>
