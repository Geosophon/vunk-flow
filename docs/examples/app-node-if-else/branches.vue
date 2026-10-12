<script lang="ts" setup>
import type LogicFlow from '@logicflow/core'
import type { __VkAppNodeIfElse } from '@vunk-flow/components/app-node-if-else'
import { VkAppFlow } from '@vunk-flow/components/app-flow'
import { Logical, VkAppNodeIfElse, VkAppNodeIfElseConst } from '@vunk-flow/components/app-node-if-else'
import { VkAppNodeStart, VkAppNodeStartConst } from '@vunk-flow/components/app-node-start'
import { useLogicFlow } from '@vunk-flow/components/logic-flow'
import { VkLogicFlowRender } from '@vunk-flow/components/logic-flow-render'
import { VkNodeDefault } from '@vunk-flow/components/node-default'
import { defineComponent, onMounted } from 'vue'

// 判断器需要多个分支才能看出锚点是否聚集
const BRANCH_ANCHOR_IDS = ['branch-1', 'branch-2', 'ifelse-else']

const ifElseNode = VkAppNodeIfElseConst.createDefaultNode()
ifElseNode.id = 'ifelse'
ifElseNode.x = 520
ifElseNode.y = 320
ifElseNode.properties.conditions = [
  { id: 'branch-1', logical: Logical.AND, value: [{} as __VkAppNodeIfElse.ConditionItem] },
  { id: 'branch-2', logical: Logical.AND, value: [{} as __VkAppNodeIfElse.ConditionItem] },
]

const defaultData: LogicFlow.GraphConfigData = {
  nodes: [
    { ...VkAppNodeStartConst.defaultNode, id: 'start-node', x: 160, y: 320 },
    ifElseNode,
    { id: 'target-1', type: 'node-default', x: 1040, y: 180 },
    { id: 'target-2', type: 'node-default', x: 1040, y: 320 },
    { id: 'target-3', type: 'node-default', x: 1040, y: 460 },
  ],
  edges: [],
}

// 分支锚点由 VkAnchorSegment 渲染后写入节点模型，lf.render() 时还不存在，
// 此时直接带分支边会因找不到起点锚点而回退到默认锚点，所以等锚点就绪后再补边。
const branchEdges = [
  {
    sourceNodeId: 'ifelse',
    sourceAnchorId: 'branch-1',
    targetNodeId: 'target-1',
    targetAnchorId: 'target-1-start',
  },
  {
    sourceNodeId: 'ifelse',
    sourceAnchorId: 'branch-2',
    targetNodeId: 'target-2',
    targetAnchorId: 'target-2-start',
  },
  {
    sourceNodeId: 'ifelse',
    sourceAnchorId: 'ifelse-else',
    targetNodeId: 'target-3',
    targetAnchorId: 'target-3-start',
  },
]

const EdgeBinder = defineComponent({
  setup () {
    const lf = useLogicFlow()

    function anchorIds () {
      const model = lf.graphModel.getNodeModelById('ifelse')
      const anchors = model?.anchors ?? []
      return anchors.map(item => item.id)
    }

    function connect (retry = 20) {
      const ids = anchorIds()
      if (!BRANCH_ANCHOR_IDS.every(id => ids.includes(id)) && retry > 0) {
        setTimeout(() => connect(retry - 1), 30)
        return
      }

      const edges = [
        {
          sourceNodeId: 'start-node',
          sourceAnchorId: 'start-node-end',
          targetNodeId: 'ifelse',
          targetAnchorId: 'ifelse-start',
        },
        ...branchEdges,
      ]
      edges.forEach(edge => lf.addEdge(edge))
    }

    onMounted(() => connect())
    return () => null
  },
})
</script>

<template>
  <div h-640px>
    <VkAppFlow>
      <VkAppNodeStart />
      <VkAppNodeIfElse />

      <VkNodeDefault
        type="node-default"
        :anchors="['start']"
      >
        <div w-140px h-60px flex items-center justify-center>
          分支节点
        </div>
      </VkNodeDefault>

      <VkLogicFlowRender
        :model-value="defaultData"
      ></VkLogicFlowRender>

      <EdgeBinder />
    </VkAppFlow>
  </div>
</template>