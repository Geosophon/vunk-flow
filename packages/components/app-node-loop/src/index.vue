<script lang="ts" setup>
import { VkMenuSingletonRenderer, VkMenuSingletonTemplate } from '@vunk-flow/components/menu-singleton'
import { VkNodeDefault } from '@vunk-flow/components/node-default'
import { VkNodeSegment } from '@vunk-flow/components/node-segment'
import { useLocale } from '@vunk-flow/composables/element-plus'
import { VkLoopAvatar } from '@vunk-flow/icons/loop'
import { setData } from '@vunk/core'
import { cloneDeep } from 'lodash-es'
import { createDefaultProperties } from './const'
import Core from './core.vue'
import { createModel } from './createModel'
import { props as dProps, emits } from './ctx'

defineOptions({
  name: 'VkAppNodeLoop',
})
const props = defineProps(dProps)
const emit = defineEmits(emits)
const { tr } = useLocale()

function createProperties () {
  return cloneDeep(createDefaultProperties(tr))
}
</script>

<template>
  <VkNodeDefault
    :type="type"
    :anchors="['start', 'end']"
    :stop-mousedown-class="['vk-resizable__tl', 'vk-resizable__br', 'el-input', 'register-loop-node__flow']"
    :stop-wheel-class="['register-loop-node__flow', 'vk-register-node-stop-wheel']"
    class="register-loop-node"
    :create-model="createModel"
  >
    <template #default="{ properties }">
      <Core
        :type="type"
        :data="properties"
        @set-data="setData(properties, $event)"
      >
        <slot name="flow"></slot>
        <template #menu="e">
          <slot name="menu" v-bind="e" />
        </template>
      </Core>
    </template>
    <template #anchor_pane="paneProps">
      <VkMenuSingletonTemplate
        :visible="paneProps.visible"
        :el="paneProps.el"
        :node="paneProps.node"
        :anchor="paneProps.anchor"
      ></VkMenuSingletonTemplate>
    </template>
  </VkNodeDefault>

  <VkNodeSegment
    :label="tr('vk.appNodeLoop.segmentLabel', '循环')"
    :value="type"
    :properties="createProperties"
  >
    <template #icon>
      <VkLoopAvatar
        background="var(--el-color-primary)"
        color="#fff"
      ></VkLoopAvatar>
    </template>
  </VkNodeSegment>
</template>

<style>
/* [TODO] 为什么嵌套节点的 w h 计算不正确 */
.register-loop-node .vk-resizable > .vk-logic-flow .lf-graph {
  width: 100%!important;
  height: 100%!important;
}
</style>
