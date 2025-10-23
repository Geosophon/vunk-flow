<script lang="ts" setup>
import { SwitchFilled } from '@element-plus/icons-vue'
import { VkAppNode } from '@vunk-flow/components/app-node'
import { VkNodeSegment } from '@vunk-flow/components/node-segment'
import { VkConditionAvatar } from '@vunk-flow/icons/condition'
import { createDefaultNode } from './const'
// import { props as dProps, emits } from './ctx'
import FormItems from './form-items.vue'

defineOptions({
  name: 'VkAppNodeIfElse',
})

function createProperties () {
  return createDefaultNode().properties
}
</script>

<template>
  <VkAppNode
    type="VkAppNodeIfElse"
    :anchors="['left', 'segment']"
    collapse-class="vk-app-node-if-else-collapse"
  >
    <FormItems />
  </VkAppNode>

  <VkNodeSegment
    label="判断器"
    value="VkAppNodeIfElse"
    description="条件判断"
    :properties="createProperties"
  >
    <template #icon>
      <VkConditionAvatar
        background="var(--el-color-primary)"
      ></VkConditionAvatar>
    </template>
  </VkNodeSegment>
</template>

<style>
.vk-app-node-if-else-collapse{
  width: 650px;
}
</style>
