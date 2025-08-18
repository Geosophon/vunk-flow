<script lang="ts" setup>
import type LogicFlow from '@logicflow/core'
import type { __VkAppFlow } from '@vunk-flow/components/app-flow'
import type { __VkLogicFlow } from '@vunk-flow/components/logic-flow'
import { VkAppFlow } from '@vunk-flow/components/app-flow'
import { VkAppMenu } from '@vunk-flow/components/app-menu'
import { VkAppNodeIfElseConst } from '@vunk-flow/components/app-node-if-else'
import { VkAppNodeStartConst } from '@vunk-flow/components/app-node-start'
import { VkDuplexCalc } from '@vunk/core'
import { useDeferred } from '@vunk/core/composables'
import { shallowRef } from 'vue'
import Registers from './registers'

const formsDef = useDeferred<__VkAppFlow.FormsRef>()
const defaultData: LogicFlow.GraphConfigData = {
  edges: [],
  nodes: [
    VkAppNodeStartConst.defaultNode,
    VkAppNodeIfElseConst.defaultNode,
  ],
}
const lf = shallowRef<LogicFlow>()
const handleLoad: __VkLogicFlow.OnLoad = (e) => {
  lf.value = e.lf
}
function handleSave () {
  formsDef.value.validate()
    .then(() => {
      console.log('验证通过')
    })
  const data = lf.value?.getGraphData()
  // eslint-disable-next-line no-console
  console.debug(data)
}
</script>

<template>
  <VkDuplexCalc>
    <template #one>
      <div sk-flex="row-end-center" h-50px pr-m>
        <ElButton
          type="primary"

          @click="handleSave"
        >
          保存
        </ElButton>
      </div>
    </template>
    <template #two>
      <VkAppFlow
        :default-data="defaultData"
        :forms-ref="formsDef.resolve"
        @load="handleLoad"
      >
        <Registers />

        <template #menu="{ node, anchor }">
          <VkAppMenu :node="node" :anchor="anchor"></VkAppMenu>
        </template>
      </VkAppFlow>
    </template>
  </VkDuplexCalc>
</template>
