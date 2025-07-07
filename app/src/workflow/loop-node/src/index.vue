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
import { VkResizable } from './resizable'
import Subflow from './subflow.vue'

defineOptions({
  name,
})

const NodeMenu = defineAsyncComponent(() => import('@/workflow/node-menu'))

const getDefaultAnchor: __VkRegisterNode.GetDefaultAnchor = function () {
  const { x, y, width, id } = this

  return [
    {
      id: `${id}-left`,
      x: x - width / 2,
      y,
      magnetRule: MagnetRule.passive,
      edgeAddable: false,
    },
    {
      id: `${id}-right`,
      x: x + width / 2,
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
    :stop-mousedown-class="['register-loop-node__flow', 'vk-resizable__tl', 'vk-resizable__rb']"
    class="register-loop-node"
  >
    <template #default="{ node, properties }">
      <VkResizable>
        <ElForm :model="node.properties">
          <VkCollapse
            v-model="properties.showNode"
            v-model:title="properties.stepName"
            w-400px
            :title-props="{
              prop: 'title',
              required: true,
              readonly: true,
            }"
          >
            <template #header__leading="{ expandRender }">
              <Icon />
              <component :is="expandRender"></component>
            </template>

            <div h-200px>
              <Subflow />
            </div>
          </VkCollapse>
        </ElForm>
      </VkResizable>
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
