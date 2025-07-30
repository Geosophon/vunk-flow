<script lang="ts" setup>
import type { Ref } from 'vue'
import { OnClickOutside } from '@vueuse/components'
import { MagnetRule } from '@vunk-flow/components/register-node'
import { useLogicFlowEmitter, useNodeModel } from '@vunk-flow/composables'
import { useModelComputed } from '@vunk/core/composables'
import { ref, watchEffect } from 'vue'

defineOptions({
  inheritAttrs: false,
})

const props = defineProps({
  nodeId: {
    type: String,
    required: true,
  },
  modelValue: {
    type: Boolean,
    default: undefined,
  },
})
const emit = defineEmits({
  'update:modelValue': null,
})

const show = useModelComputed({
  default: false,
  key: 'modelValue',
}, props, emit)

const { emitterOn } = useLogicFlowEmitter()
const nodeModel = useNodeModel()

const addPaneRef = ref() as Ref<HTMLDivElement>

watchEffect(() => {
  show.value && (nodeModel.graphModel.toFront(nodeModel.id))
})

emitterOn('anchor:click', ({ data, nodeModel }) => {
  if (data.magnetRule !== MagnetRule.active) {
    return
  }

  if (props.nodeId !== nodeModel.id) {
    return
  }

  show.value = !show.value
})
</script>

<template>
  <OnClickOutside
    :options="{
      ignore: ['.vk-register-node-anchor'],
    }" @trigger="show = false"
  >
    <div
      v-show="show"
      ref="addPaneRef"
      class="vk-node-default-add-pane"
      v-bind="$attrs"
    >
      <slot :el="addPaneRef" :visible="show"></slot>
    </div>
  </OnClickOutside>
</template>

<style>
.vk-node-default-add-pane{
  position: absolute;
  left: 100%;
  width: max-content;
  margin-left: var(--gap-m);
  top: 50%;
  transform: translateY(-50%);
  background: var(--el-fill-color-blank);
}
</style>
