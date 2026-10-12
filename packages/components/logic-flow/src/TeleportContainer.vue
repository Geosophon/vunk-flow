<script lang="ts" setup>
import { getTeleport } from '@logicflow/vue-node-registry'
import { ref } from 'vue'
import { useLogicFlowEmitter } from './use'

const flowId = ref('')
const TeleportContainer = getTeleport()
const { emitterOn } = useLogicFlowEmitter()
emitterOn('graph:rendered', ({ graphModel }) => {
  flowId.value = graphModel.flowId ?? ''
})
</script>

<template>
  <TeleportContainer v-if="flowId" :flow-id="flowId" />
</template>
