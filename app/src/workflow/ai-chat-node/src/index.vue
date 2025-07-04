<script lang="ts" setup>
import type { __VkNodeSegment } from '@vunk-flow/components/node-segment'
import type { __VkRegisterNode } from '@vunk-flow/components/register-node'
import { VkCollapse } from '@vunk-flow/components/collapse'
import { VkNodeSegment } from '@vunk-flow/components/node-segment'
import { MagnetRule, VkRegisterNode } from '@vunk-flow/components/register-node'
import { useLogicFlowEmitter } from '@vunk-flow/composables'
import { defineAsyncComponent } from 'vue'
import Copyable from '@/components/Copyable/index.vue'
import { defaultNodeProperties, description, name } from './const'
import Icon from './icon.vue'

defineOptions({
  name,
})

const NodeMenu = defineAsyncComponent(() => import('@/workflow/node-menu'))

const { emitterOn } = useLogicFlowEmitter()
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

emitterOn('anchor:click', ({ data }) => {
  console.log('anchor:click', data)
})
</script>

<template>
  <VkRegisterNode
    :type="name"
    :get-default-anchor="getDefaultAnchor"
    :stop-mousedown-class="['el-input']"
  >
    <template #default="{ node, properties }">
      <ElForm :model="node.properties">
        <VkCollapse
          v-model="properties.showNode"
          v-model:title="properties.stepName" plr-m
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

          <template #footer>
            <h5 class="title-decoration-1" mtb-m>
              输出参数
            </h5>
            <div sub-mt-s mb-m>
              <Copyable
                v-for="field in properties.config.fields"
                :key="field.value"
                :label="field.label"
                :value="field.value"
                :format-copy-value="({ value }) => `{{ ${properties.stepName}.${value} }}`"
              ></Copyable>
            </div>
          </template>
        </VkCollapse>
      </ElForm>
    </template>
  </VkRegisterNode>

  <VkNodeSegment v-bind="nodeSegmentAttrs">
    <template #icon>
      <Icon :size="32" />
    </template>
  </VkNodeSegment>
</template>

<style>
.register-node-menu{
  position: absolute;
  left: 100%;
  width: 100%;
  margin-left: var(--gap-m);
  top: 50%;
  transform: translateY(-50%);
}
</style>
