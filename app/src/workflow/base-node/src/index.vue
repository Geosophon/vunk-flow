<script lang="ts" setup>
import type { __VkRegisterNode } from '@vunk-flow/components/register-node'
import type { __VkfInputCollection } from '@vunk/form/components/input-collection'
import type { __StartNode } from '../../start-node'
import { VkCollapse } from '@vunk-flow/components/collapse'
import { VkRegisterNode } from '@vunk-flow/components/register-node'
import { useLogicFlow } from '@vunk-flow/composables'
import { VkfDialogInputCollection } from '@vunk/form/components/dialog-input-collection'
import { StartNodeConst } from '../../start-node'
import Icon from './icon.vue'

const lf = useLogicFlow()
const getStartModel = () => lf.getModelById(StartNodeConst.name)

const getDefaultAnchor: __VkRegisterNode.GetDefaultAnchor = function () {
  return []
}

function handlePush () {
  const startNode = getStartModel()
  if (!startNode) {
    return
  }
  const properties = startNode.properties as __StartNode.StartNodeProperties
  properties.config.globalFields?.push({
    label: `global-${Math.random().toString(36).substring(2, 15)}`,
    value: Math.random().toString(36).substring(2, 15),
  })
  startNode.setProperties(properties)
}

const columns: __VkfInputCollection.Column[] = [
  {
    prop: 'label',
    label: 'Label',
    templateType: 'VkfInput',

  },
  {
    prop: 'value',
    label: 'Value',
    templateType: 'VkfInput',
  },
]

function handleInput (properties, value) {
  console.log('handleInput', properties, value)
  properties.config.fields = value
}
</script>

<template>
  <VkRegisterNode
    type="base-node"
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
          <div h-400px>
            <ElButton @click="handlePush">
              push global
            </ElButton>

            <VkfDialogInputCollection
              :model-value="properties.config.fields"
              :columns="columns"
              @update:model-value="handleInput(
                properties,
                $event,
              )"
            ></VkfDialogInputCollection>
          </div>
        </VkCollapse>
      </ElForm>
    </template>
  </VkRegisterNode>
</template>
