<script lang="ts" setup>
import { VkNodeSegmentView } from '@vunk-flow/components/node-segment'
import { useLogicFlow } from '@vunk-flow/composables'
import { nodeMap } from '@/workflow/entry'

const lf = useLogicFlow()

function handleNodeMousedown (value: string) {
  lf.dnd.startDrag({
    type: value,
    properties: nodeMap[value].node.properties,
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
