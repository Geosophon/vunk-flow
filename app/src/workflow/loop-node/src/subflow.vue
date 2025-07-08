<script lang="ts" setup>
import { useLogicFlow, VkLogicFlow } from '@vunk-flow/components/logic-flow'
import { VkLogicFlowRender } from '@vunk-flow/components/logic-flow-render'
import { useNodeProperties } from '@vunk-flow/composables'
import { VkResizable } from './resizable'

defineProps({

})

const lf = useLogicFlow()
const properties = useNodeProperties()

function getPct () {
  return 1 / lf.getTransform().SCALE_X
}
</script>

<template>
  <VkResizable
    v-model:width="properties.flowWidth"
    v-model:height="properties.flowHeight"
    :min-height="100"
    :min-width="200"
    :get-pct="getPct"
  >
    <VkLogicFlow
      class="register-loop-node__flow"
      :default-options="{
        grid: true,
      }"
    >
      <VkLogicFlowRender></VkLogicFlowRender>
    </VkLogicFlow>
  </VkResizable>
</template>
