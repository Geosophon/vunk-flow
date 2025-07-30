<script lang="ts" setup>
import type { VueNodeModel } from '@logicflow/vue-node-registry'
import type { __VkNodeSegment } from '@vunk-flow/components/node-segment'
import type { PropType } from 'vue'
import { ChromeFilled } from '@element-plus/icons-vue'
import { useLogicFlow } from '@vunk-flow/composables'
import { VkAvatar } from '@vunk/plus/components/avatar'

const props = defineProps({
  items: {
    type: Array as PropType<__VkNodeSegment.NodeSegment[]>,
    required: true,
  },
  node: {
    type: Object as PropType<VueNodeModel<any>>,
    default: null,
  },
})
const lf = useLogicFlow()
// const nodeModel = tryNodeModel()

function handleNodeMousedown (attrs: __VkNodeSegment.NodeSegmentAttrs) {
  lf.dnd.startDrag({
    type: attrs.value,
    properties: attrs.properties,
  })

  if (!props.node)
    return

  if (!lf.graphModel.nodes.some(node => node.id === props.node.id)) {
    return
  }

  lf.once('node:dnd-add', ({ data }) => {
    // 添加连线
    lf.graphModel.addEdge({
      sourceNodeId: props.node.id,
      targetNodeId: data.id,
    })
    document.body.dispatchEvent(new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
    }))

    // props.node.isSelected = false
  })
}
</script>

<template>
  <div
    v-for="({ attrs, slots }) in items"
    :key="attrs.value"
    class="vk-menu-node-item"
    @mousedown.stop="handleNodeMousedown(attrs)"
  >
    <component :is="slots.icon" v-if="slots.icon"></component>
    <VkAvatar
      v-else
      :icon="ChromeFilled"
      class="vk-menu-node-item-avatar"
      :size="50"
      :style="{
        fontSize: '30px',
      }"
    ></VkAvatar>

    <div
      class="vk-menu-node-item-text"
    >
      <dt>{{ attrs.label }}</dt>
      <dd>{{ attrs.description }}</dd>
    </div>
  </div>

  <div
    v-if="items.length === 0"
  >
    <el-text type="info">
      暂无组件
    </el-text>
  </div>
</template>

<style>
.vk-menu-node-item{
  display: flex;
  align-items: center;
  cursor: pointer;
  padding: var(--gap-s, 4px);
}

.vk-menu-node-item:hover {
  background: var(--el-fill-color-light);
}

.vk-menu-node-item > * + * {
  margin-left: var(--gap-s, 4px);
}

.vk-menu-node-item-text dt{
  font-weight: bold;
  font-size: 1.2em;
}
.vk-menu-node-item-text dd {
  font-size: 0.9em;
  color: var(--el-text-color-secondary);
}
</style>
