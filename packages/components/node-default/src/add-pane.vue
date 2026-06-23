<script lang="ts" setup>
import type { Ref } from 'vue'
import type { AnchorConfig } from './types'
import { OnClickOutside } from '@vueuse/components'
import { MagnetRule } from '@vunk-flow/components/register-node'
import { useLogicFlowEmitter, useMobxRef, useNodeModel } from '@vunk-flow/composables'
import { useModelComputed } from '@vunk/core/composables'
import { computed, ref, shallowRef, watchEffect } from 'vue'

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

const nodeX = useMobxRef(() => nodeModel.x)
const nodeY = useMobxRef(() => nodeModel.y)
const nodeHeight = useMobxRef(() => nodeModel.height)
const nodeEndY = computed(() => nodeY.value + nodeHeight.value / 2)

const currentAnchorId = ref<string>()
const currentAnchor = computed(() => nodeModel.anchors.find(anchor => anchor.id === currentAnchorId.value))
const currentAnchorSnapshot = shallowRef<AnchorConfig>()
const currentAnchorSide = computed(() => {
  const anchor = currentAnchor.value ?? currentAnchorSnapshot.value
  if (!anchor) {
    return 'right'
  }
  return anchor.x < nodeX.value ? 'left' : 'right'
})
const currentAnchorTop = computed(() => {
  if (!currentAnchor.value) {
    return
  }
  if (currentAnchor.value.group === 'right') {
    return '50%'
  }
  return `${nodeHeight.value - (nodeEndY.value - currentAnchor.value.y)}px`
})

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

  currentAnchorId.value = data.id
  currentAnchorSnapshot.value = { ...data }
  show.value = true
})
</script>

<template>
  <OnClickOutside
    :options="{
      ignore: ['.vk-register-node-anchor'],
    }" @trigger="show = false"
  >
    <div
      v-show="show || true"
      ref="addPaneRef"
      class="vk-node-default-add-pane"
      :class="`is-${currentAnchorSide}`"
      :style="{
        '--vk-node-default-y': currentAnchorTop,
      }"
      v-bind="$attrs"
    >
      <slot
        :el="addPaneRef" :visible="show"
        :anchor="currentAnchorSnapshot"
      ></slot>
    </div>
  </OnClickOutside>
</template>

<style>
.vk-node-default-add-pane{
  position: absolute;
  width: max-content;
  top: var(--vk-node-default-y, 0);
  transform: translateY(-50%);
  background: var(--el-fill-color-blank);
}

.vk-node-default-add-pane.is-right{
  left: 100%;
  margin-left: var(--gap-m);
}

.vk-node-default-add-pane.is-left{
  right: 100%;
  margin-right: var(--gap-m);
}
</style>
