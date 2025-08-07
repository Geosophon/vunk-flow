<script lang="ts" setup>
import type { ElSelect } from 'element-plus'
import { useLogicFlowEmitter } from '@vunk-flow/composables'
import { VkfSelect } from '@vunk/form/components/select'
import { ref } from 'vue'
import { props as dProps } from './ctx'

defineOptions({
  name: 'VkAppSelect',
  inheritAttrs: false,
})
const props = defineProps(dProps)

const selectRef = ref<InstanceType<typeof ElSelect>>()
const selectResolve = e => selectRef.value = e

const { emitterOn } = useLogicFlowEmitter()

const popperAutoClose = emitterOn('graph:transform', () => {
  if (props.teleported && selectRef.value)
    selectRef.value.dropdownMenuVisible = false
})
function handleVisibleChange (v: boolean) {
  v ? popperAutoClose.resume() : popperAutoClose.pause()
}
</script>

<template>
  <VkfSelect
    :teleported="teleported"
    :select-ref="selectResolve"
    v-bind="$attrs"
    @visible-change="handleVisibleChange"
  ></VkfSelect>
</template>
