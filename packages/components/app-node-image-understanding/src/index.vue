<script lang="ts" setup>
import type { NodeProperties } from './types'
import { VkAppNode } from '@vunk-flow/components/app-node'
import { VkNodeSegment } from '@vunk-flow/components/node-segment'
import { useLocale } from '@vunk-flow/composables/element-plus'
import { cloneDeep } from 'lodash-es'
import { createDefaultNode } from './const'
import FormItems from './form-items.vue'

defineOptions({
  name: 'VkAppNodeImageUnderstanding',
})
const { tr } = useLocale()

function createProperties (): NodeProperties {
  return cloneDeep(createDefaultNode(tr).properties)
}
</script>

<template>
  <VkAppNode
    type="VkAppNodeImageUnderstanding"
    collapse-class="vk-app-node-image-understanding-collapse"
    :anchors="['left', 'right']"
    body-gap="var(--gap-m)"
  >
    <FormItems></FormItems>
  </VkAppNode>

  <VkNodeSegment
    :label="tr('vk.appNodeImageUnderstanding.segmentLabel', '图片理解节点')"
    value="VkAppNodeImageUnderstanding"
    :description="tr('vk.appNodeImageUnderstanding.segmentDescription', '使用 AI 模型理解和分析图片内容')"
    :properties="createProperties"
  >
  </VkNodeSegment>
</template>

<style>
.vk-app-node-image-understanding-collapse {
  width: 550px;
}
</style>
