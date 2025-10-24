<script lang="ts" setup>
import type LogicFlow from '@logicflow/core'
import type { __VkNodeSegment } from '@vunk-flow/components/node-segment'
import type { PropType } from 'vue'
import type { NodeProperties } from './types'
import { FullScreen } from '@element-plus/icons-vue'
import { VkCollapse } from '@vunk-flow/components/collapse'
import { VkNodeSegmentView } from '@vunk-flow/components/node-segment'
import { VkWidgetMore } from '@vunk-flow/components/widget-more'
import { useLogicFlow, useNodeModel } from '@vunk-flow/composables'
import { setData } from '@vunk/core'
import { useDeferred } from '@vunk/core/composables'
import { VkAvatar } from '@vunk/plus/components/avatar'
import { ElButton } from 'element-plus'
import { nextTick, ref, watchEffect } from 'vue'
import Subflow from './subflow.vue'

const props = defineProps({
  type: {
    type: String,
    required: true,
  },
  data: {
    type: Object as PropType<NodeProperties>,
    required: true,
  },
})

const emit = defineEmits({
  setData: null,
})
const parentLf = useLogicFlow()
const lfDef = useDeferred<LogicFlow>()
const nodeModel = useNodeModel()
const isFull = ref(false)

watchEffect(() => {
  if (isFull.value) {
    emit('setData', {
      k: 'showNode',
      v: true,
    })
    parentLf.resetZoom()
    parentLf.focusOn(nodeModel.id)
  }
  else {
    setTimeout(() => lfDef.value.fitView(), 600)
  }
})

function getCurrentIcon (items: __VkNodeSegment.NodeSegment[]) {
  console.log('items', items)
  return items.find(i => i.attrs.value === props.type)?.slots?.icon
}
</script>

<template>
  <Teleport :disabled="!isFull" to="body">
    <ElForm :model="data" class="loop-node-form">
      <VkCollapse
        :model-value="!data.collapsed"
        :title="data.label"
        :title-props="{
          prop: 'label',
          required: true,
        }"
        @update:model-value="$emit('setData', {
          k: 'collapsed',
          v: !$event,
        })"
        @update:title="$emit('setData', {
          k: 'label',
          v: $event,
        })"
      >
        <template #header__leading="{ expandRender }">
          <component
            :is="expandRender"
            v-if="!isFull"
          ></component>
          <span v-else>&nbsp;&nbsp;</span>
        </template>

        <template #header__icon>
          <VkNodeSegmentView>
            <template #default="{ items }">
              <component
                :is="getCurrentIcon(items)"
              ></component>
            </template>
          </VkNodeSegmentView>
        </template>

        <template #header__trailing>
          <VkAvatar
            :icon="FullScreen"
            :color="isFull ? 'var(--el-color-primary)' : 'inherit'"
            @click="isFull = !isFull"
          ></VkAvatar>
          <VkWidgetMore></VkWidgetMore>
        </template>

        <Subflow
          :full="isFull"
          @load="(e) => lfDef.resolve(e.lf)"
        >
          <slot></slot>
        </Subflow>
      </VkCollapse>
    </ElForm>
  </Teleport>
</template>

<style>
body > .loop-node-form {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000;
  width: 100%;
  height: 100%;
  background-color: rgba(255, 255, 255, 0.8);
}

body > .loop-node-form  .vk-collapse .vk-duplex-calc-two > div,
body > .loop-node-form  .vk-collapse .vk-duplex-calc-two .vk-resizable {
  width: 100%;
  height: 100%;
}
</style>
