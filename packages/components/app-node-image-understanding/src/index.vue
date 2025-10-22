<script lang="ts" setup>
import type { NodeProperties } from './types'
import { VkAppNode } from '@vunk-flow/components/app-node'
import { VkNodeSegment } from '@vunk-flow/components/node-segment'
import { cloneDeep } from 'lodash-es'
import { defaultNode } from './const'
import FormItems from './form-items.vue'

defineOptions({
  name: 'VkAppNodeImageUnderstanding',
})

const properties: NodeProperties = cloneDeep(defaultNode.properties)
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
    label="图片理解节点"
    value="VkAppNodeImageUnderstanding"
    description="使用 AI 模型理解和分析图片内容"
    :properties="properties"
  >
  </VkNodeSegment>
</template>

<style>
.vk-app-node-image-understanding-collapse {
  width: 550px;
}
</style>
