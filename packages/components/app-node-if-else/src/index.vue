<script lang="ts" setup>
import { SwitchFilled } from '@element-plus/icons-vue'
import { VkAppNode } from '@vunk-flow/components/app-node'
import { VkNodeSegment } from '@vunk-flow/components/node-segment'
import { cloneDeep } from 'lodash-es'
import { defaultNode } from './const'
// import { props as dProps, emits } from './ctx'
import FormItems from './form-items.vue'

defineOptions({
  name: 'VkAppNodeIfElse',
})
// const props = defineProps(dProps)
// const emit = defineEmits(emits)

const defaultProperties = cloneDeep(defaultNode.properties)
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
    :icon="SwitchFilled"
    :properties="defaultProperties"
  ></VkNodeSegment>
</template>

<style>
.vk-app-node-if-else-collapse{
  width: 650px;
}
</style>
