<script lang="ts" setup>
import { VkNodeSegmentView } from '@vunk-flow/components/node-segment'
import { tryNodeModel, useLogicFlow } from '@vunk-flow/composables'
import { v4 as uuidV4 } from 'uuid'
import { nodeMap } from '@/workflow/entry'

const nodeModel = tryNodeModel()

const lf = useLogicFlow()

function handleNodeMousedown (value: string) {
  const idGenerator = (lf.graphModel.idGenerator || uuidV4) as () => string

  const id = idGenerator()

  lf.dnd.startDrag({
    id,
    type: value,
    properties: nodeMap[value].node.properties,
  })

  if (!nodeModel)
    return

  lf.once('node:dnd-add', ({ data }) => {
    if (data.id !== id) {
      console.warn('Node ID mismatch during drag and drop:', data.id, id)
    }
    // 添加连线
    lf.graphModel.addEdge({
      sourceNodeId: nodeModel.id,
      targetNodeId: data.id,
    })
  })
}
</script>

<template>
  <ul>
    <VkNodeSegmentView>
      <template #default="{ items }">
        <li
          v-for="({ attrs, slots }, index) in items" :key="index"
          sk-flex="row_center"
          class="node-menu-item"
          pa-m
          sub-ml-m
          @mousedown.stop="handleNodeMousedown(attrs.value)"
        >
          <component
            :is="slots.icon"
          ></component>
          <span sk-flex="col">
            <span>{{ attrs.label }}</span>
            <span
              text-text-secondary
            >{{ attrs.description }}</span>
          </span>
        </li>
      </template>
    </VkNodeSegmentView>
  </ul>
</template>

<style>
.node-menu-item {
  user-select: none;
}

.node-menu-item:hover {
  background-color: var(--el-fill-color-light);
  cursor: pointer;
}
</style>
