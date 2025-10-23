<script lang="ts" setup>
import { VkNodeDefault } from '@vunk-flow/components/node-default'
import { VkNodeSegmentRenderer } from '@vunk-flow/components/node-segment'
import { setData } from '@vunk/core'
import { createModel } from './createModel'
import { props as dProps, emits } from './ctx'

defineOptions({
  name: 'VkAppNodeLoop',
})
const props = defineProps(dProps)
const emit = defineEmits(emits)
</script>

<template>
  <VkNodeDefault
    :type="type"
    :anchors="['left', 'right']"
    :stop-mousedown-class="['vk-resizable__tl', 'vk-resizable__br', 'el-input']"
    :stop-wheel-class="['register-loop-node__flow', 'vk-register-node-stop-wheel']"
    class="register-loop-node"
    :create-model="createModel"
  >
    <template #default="{ properties }">
      <VkNodeSegmentRenderer>
        <Core
          :data="properties"
          @set-data="setData(properties, $event)"
        >
          <slot name="flow"></slot>
        </Core>
      </VkNodeSegmentRenderer>
    </template>
    <template #anchor_pane>
      <NodeMenu />
    </template>
  </VkNodeDefault>
</template>
