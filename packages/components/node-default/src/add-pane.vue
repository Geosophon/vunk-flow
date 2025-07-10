<script lang="ts" setup>
import { OnClickOutside } from '@vueuse/components'
import { MagnetRule } from '@vunk-flow/components/register-node'
import { useLogicFlowEmitter } from '@vunk-flow/composables'
import { ref } from 'vue'

defineOptions({
  inheritAttrs: false,
})

const props = defineProps({
  nodeId: {
    type: String,
    required: true,
  },
})

const show = ref(false)
const { emitterOn } = useLogicFlowEmitter()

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
      v-if="show"
      class="vk-node-default-add-pane"
      v-bind="$attrs"
    >
      <slot></slot>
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
}
</style>
