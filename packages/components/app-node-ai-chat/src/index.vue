<script lang="ts" setup>
import type { NodeProperties } from './types'
import { FieldType, VkAppNode } from '@vunk-flow/components/app-node'
import { VkNodeSegment } from '@vunk-flow/components/node-segment'
import { useLocale } from '@vunk-flow/composables/element-plus'
// import { props as dProps, emits } from './ctx'
import FormItems from './form-items.vue'

defineOptions({
  name: 'VkAppNodeAiChat',
})
// const props = defineProps(dProps)
// const emit = defineEmits(emits)
const { tr } = useLocale()

function createProperties (): NodeProperties {
  return {
    collapsed: false,
    label: tr('vk.appNodeAiChat.nodeName', 'AI 对话'),
    input: [],
    output: [
      {
        label: tr('vk.appNodeAiChat.resultLabel', 'AI 对话结果'),
        type: FieldType.String,
        prop: 'result',
      },
    ],
    modelParams: {},
    modelId: '',
    prompt: '',
    result: true,
    system: '',
  }
}
</script>

<template>
  <VkAppNode
    type="VkAppNodeAiChat" collapse-class="vk-app-node-ai-chat-collapse"
    :anchors="['left', 'right']"
  >
    <FormItems></FormItems>
  </VkAppNode>

  <VkNodeSegment
    :label="tr('vk.appNodeAiChat.segmentLabel', 'AI 对话节点')"
    value="VkAppNodeAiChat"
    :description="tr('vk.appNodeAiChat.segmentDescription', '用于与 AI 进行对话')"
    :properties="createProperties"
  ></VkNodeSegment>
</template>

<style>
.vk-app-node-ai-chat-collapse{
  width: 550px;
}
</style>
