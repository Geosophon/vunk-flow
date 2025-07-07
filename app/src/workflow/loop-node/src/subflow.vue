<script lang="ts" setup>
import { VkLogicFlow } from '@vunk-flow/components/logic-flow'
import { VkLogicFlowRender } from '@vunk-flow/components/logic-flow-render'

defineProps({

})
</script>

<template>
  <div h-200px>
    <VkLogicFlow
      class="register-loop-node__flow"
      :default-options="{
        grid: true,
      }"
    >
      <VkLogicFlowRender></VkLogicFlowRender>
    </VkLogicFlow>
  </div>
</template>
