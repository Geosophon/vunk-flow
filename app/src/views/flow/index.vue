<script lang="ts" setup>
import type LogicFlow from '@logicflow/core'
import type { __VkAppFlow } from '@vunk-flow/components/app-flow'
import { VkAppFlow } from '@vunk-flow/components/app-flow'
import { VkAppMenu } from '@vunk-flow/components/app-menu'
import { VkAppNodeIfElseConst } from '@vunk-flow/components/app-node-if-else'
import { VkAppNodeUserUploadConst } from '@vunk-flow/components/app-node-user-upload'
import { VkLogicFlowRender } from '@vunk-flow/components/logic-flow-render'
import { VkDuplexCalc } from '@vunk/core'
import { useDeferred } from '@vunk/core/composables'
import Registers from './registers'
import test_image from './test_image.json'

const formsDef = useDeferred<__VkAppFlow.FormsRef>()
const lfDef = useDeferred<LogicFlow>()
const fitView = { horizontalOffset: 200, verticalOffset: 200 }

// const defaultData: LogicFlow.GraphConfigData = {
//   nodes: [
//     VkAppNodeUserUploadConst.defaultNode,
//     VkAppNodeIfElseConst.createDefaultNode(),
//     VkAppNodeIfElseConst.createDefaultNode(),
//   ],
// }
const defaultData: LogicFlow.GraphConfigData = test_image
function handleSave () {
  formsDef.value.validate()
    .then(() => {
      console.log('验证通过')
    })
  const data = lfDef.value?.getGraphData()
  // eslint-disable-next-line no-console
  console.debug(data)
}

async function handleChangeData () {
  const lf = await lfDef.promise

  const node = lf.getNodeModelById('8d022a76-aefd-4096-9af1-debad581e0fd')
  if (!node) {
    return
  }
  node.setProperties({
    label: '修改后的节点',
  })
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

        <ElButton
          @click="handleChangeData"
        >
          change data
        </ElButton>
      </div>
    </template>
    <template #two>
      <VkAppFlow
        :forms-ref="formsDef.resolve"
        @load="lfDef.resolve($event.lf)"
      >
        <Registers />

        <VkLogicFlowRender
          :model-value="defaultData"
          :fit-view="fitView"
        ></VkLogicFlowRender>

        <template #menu="{ node, anchor }">
          <VkAppMenu :node="node" :anchor="anchor"></VkAppMenu>
        </template>
      </VkAppFlow>
    </template>
  </VkDuplexCalc>
</template>
