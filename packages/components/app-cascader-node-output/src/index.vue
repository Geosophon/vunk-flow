<script lang="ts" setup>
import type { NormalObject } from '@vunk/shared'
import type { ElCascader } from 'element-plus'
import { useLogicFlow, useLogicFlowEmitter, useNodeModel } from '@vunk-flow/composables'
import { type Field, FieldType, type NodeProperties } from '@vunk-flow/shared'
import { useDeferred } from '@vunk/core/composables'
import { VkfCascader } from '@vunk/form/components/cascader'
import { onMounted, ref, shallowRef } from 'vue'
import { props as dProps, emits } from './ctx'

defineOptions({
  name: 'VkAppCascaderNodeOutput',
})
const props = defineProps(dProps)
const emit = defineEmits(emits)

const lf = useLogicFlow()
const { emitterOn } = useLogicFlowEmitter()
const node = useNodeModel()
const options = ref<NormalObject[]>()
const cascaderDef = useDeferred<InstanceType<typeof ElCascader>>()
const popperAutoClose = emitterOn('graph:transform', () => {
  if (props.teleported)
    cascaderDef.value?.togglePopperVisible(false)
})
function handleVisibleChange (v: boolean) {
  v ? popperAutoClose.resume() : popperAutoClose.pause()
}

const incomingIds = shallowRef<string[]>([])

onMounted(read)
emitterOn('edge:add', read)
emitterOn('edge:delete', read)

function read () {
  options.value = getIncomingOptions()

  // 如果 props.modelValue 失效，则清除 modelValue
  if (props.modelValue.at(0)) {
    const nodeId = props.modelValue[0]
    const hasNode = options.value.some((option) => {
      return option.prop === nodeId
    })
    if (!hasNode) {
      emit('update:modelValue', [])
    }
  }
}


function getIncomingOptions () {
  const incomingList = [...lf.getNodeIncomingNode(node.id)]
  let index = 0
  while (incomingList[index]) {
    const current = incomingList[index]
    const parents = lf.getNodeIncomingNode(current.id)
    if (parents.length) {
      incomingList.push(...parents)
    }
    index++
  }


  const incoming = incomingList.map((n) => {
    const props = n.properties as NodeProperties
    return {
      label: props.label,
      prop: n.id,
      type: FieldType.Object,
      children: props.output,
    } as Field
  })
  incomingIds.value = incomingList.map(n => n.id)

  return incoming
}

// 监听 output 变化，更新级联选项
emitterOn('node:properties-change', ({ id, keys }) => {

  if (incomingIds.value.includes(id) && keys.includes('output')) {
    options.value = getIncomingOptions()
  }
})


</script>

<template>
  <VkfCascader
    class="vk-app-cascader-node-output"
    :teleported="teleported"
    :model-value="modelValue"
    :props="{
      value: 'prop',
    }"
    :options="options"
    :cascader-ref="cascaderDef.resolve"
    @update:model-value="$emit('update:modelValue', $event)"
    @visible-change="handleVisibleChange"
  ></VkfCascader>
</template>
