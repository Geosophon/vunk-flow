<script lang="ts" setup>
import type { __VkLogicFlow } from '@vunk-flow/components/logic-flow'
import { VkAppFormTemplates } from '@vunk-flow/components/app-form-templates'
import { VkEdgeMaxkb } from '@vunk-flow/components/edge-maxkb'
import { VkLogicFlow } from '@vunk-flow/components/logic-flow'
import { VkLogicFlowRender } from '@vunk-flow/components/logic-flow-render'
// import { VkGlobalRenderer } from '@vunk/core/components/global-renderer'
import { VkMenuSingletonRenderer } from '@vunk-flow/components/menu-singleton'
import { VkNodeSegmentRenderer } from '@vunk-flow/components/node-segment'
import { Dagre } from '@vunk-flow/shared/plugins'
import { VkfFormsProvider, VkfFormsView } from '@vunk/form/components/forms-provider'
import { VkfTemplateInstancesProvider } from '@vunk/form/components/template-instances-provider'
import { props as dProps } from './ctx'

defineOptions({
  name: 'VkAppFlow',
  inheritAttrs: false,
})
const props = defineProps(dProps)
// const emit = defineEmits(emits)

const flowOptions: __VkLogicFlow.DefaultOptions = {
  grid: true,
  textEdit: false,
  adjustEdge: false,
  plugins: [Dagre],
  ...props.defaultOptions,
}
</script>

<template>
  <VkfTemplateInstancesProvider>
    <!-- 表单模板 -->
    <VkAppFormTemplates></VkAppFormTemplates>
    <slot name="form"></slot>

    <VkfFormsProvider>
      <VkLogicFlow
        :default-options="flowOptions"
        :default-edge-type="VkEdgeMaxkb.name"
        v-bind="$attrs"
      >
        <VkEdgeMaxkb></VkEdgeMaxkb>

        <VkNodeSegmentRenderer>
          <VkMenuSingletonRenderer>
            <template #menu="e">
              <slot name="menu" v-bind="e" />
            </template>
            <slot></slot>
          </VkMenuSingletonRenderer>
        </VkNodeSegmentRenderer>

        <!-- 初始化渲染 -->
        <VkLogicFlowRender
          :model-value="defaultData"
          :fit-view="false"
        ></VkLogicFlowRender>
      </VkLogicFlow>

      <!-- 获取表单 -->
      <VkfFormsView
        :ref="formsRef"
      ></VkfFormsView>
    </VkfFormsProvider>
  </VkfTemplateInstancesProvider>
</template>
