<script lang="ts" setup>
import { getTeleport, register } from '@logicflow/vue-node-registry'
import { ref } from 'vue'
import { useLogicFlowEmitter } from './use'

const flowId = ref('')
const TeleportContainer = getTeleport()
const { emitterOn } = useLogicFlowEmitter()

emitterOn('graph:rendered', ({ lf }) => {
  // flowId.value = lf.id
})
</script>

<template>
  <TeleportContainer :flow-id="flowId" />
</template>
