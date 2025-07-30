<script lang="ts" setup>
import type LogicFlow from '@logicflow/core'
import type { __VkLogicFlow } from '@vunk-flow/components/logic-flow'
import { VkAppFlow } from '@vunk-flow/components/app-flow'
import { VkAppMenu } from '@vunk-flow/components/app-menu'
import { VkAppNodeStartConst } from '@vunk-flow/components/app-node-start'
import { shallowRef } from 'vue'
import Registers from './registers'

const defaultData: LogicFlow.GraphConfigData = {
  edges: [],
  nodes: [
    VkAppNodeStartConst.defaultNode,
  ],
}
const lf = shallowRef<LogicFlow>()
const handleLoad: __VkLogicFlow.OnLoad = (e) => {
  lf.value = e.lf
}
</script>

<template>
  <VkAppFlow
    :default-data="defaultData"
    @load="handleLoad"
  >
    <Registers />

    <template #menu="{ node }">
      <VkAppMenu :node="node"></VkAppMenu>
    </template>
  </VkAppFlow>
</template>
