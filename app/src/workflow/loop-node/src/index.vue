<script lang="ts" setup>
import type { __VkNodeSegment } from '@vunk-flow/components/node-segment'
import type { __VkRegisterNode } from '@vunk-flow/components/register-node'
import { VkCollapse } from '@vunk-flow/components/collapse'
import { VkNodeDefault } from '@vunk-flow/components/node-default'
import { VkNodeSegment } from '@vunk-flow/components/node-segment'
import { MagnetRule } from '@vunk-flow/components/register-node'
import { defineAsyncComponent } from 'vue'
import { defaultNodeProperties, description, name } from './const'
import Icon from './icon.vue'

import Subflow from './subflow.vue'

defineOptions({
  name,
})

const NodeMenu = defineAsyncComponent(() => import('@/workflow/node-menu'))

const getDefaultAnchor: __VkRegisterNode.GetDefaultAnchor = function () {
  const { x, y, width, id } = this
  const startIsLeft = !this.isRtl

  return [
    {
      id: `${id}-start`,
      x: startIsLeft ? x - width / 2 : x + width / 2,
      y,
      magnetRule: MagnetRule.passive,
      edgeAddable: false,
    },
    {
      id: `${id}-end`,
      x: startIsLeft ? x + width / 2 : x - width / 2,
      y,
      magnetRule: MagnetRule.active,
    },
  ]
}

const nodeSegmentAttrs: __VkNodeSegment.NodeSegmentAttrs = {
  label: defaultNodeProperties.stepName,
  value: name,
  description,
}
</script>

<template>
  <VkNodeDefault
    :type="name"
    :get-default-anchor="getDefaultAnchor"
    :stop-mousedown-class="['vk-resizable__tl', 'vk-resizable__br']"
    :stop-wheel-class="['register-loop-node__flow']"
    class="register-loop-node"
  >
    <template #default="{ node, properties }">
      <ElForm :model="node.properties">
        <VkCollapse
          v-model="properties.showNode"
          v-model:title="properties.stepName"
          :title-props="{
            prop: 'title',
            required: true,
          }"
        >
          <template #header__leading="{ expandRender }">
            <Icon />
            <component :is="expandRender"></component>
          </template>

          <Subflow>
            <slot name="flow"></slot>
          </Subflow>
        </VkCollapse>
      </ElForm>
    </template>
    <template #anchor_pane>
      <NodeMenu />
    </template>
  </VkNodeDefault>

  <VkNodeSegment v-bind="nodeSegmentAttrs">
    <template #icon>
      <Icon :size="32" />
    </template>
  </VkNodeSegment>
</template>

<style>
.register-loop-node .vk-collapse-header{
  padding: 0 var(--gap-m);
}
</style>
