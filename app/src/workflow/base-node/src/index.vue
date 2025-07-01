<script lang="ts" setup>
import type { __VkRegister } from '@vunk-flow/components/register'
import { VkCollapse } from '@vunk-flow/components/collapse'
import { VkRegister } from '@vunk-flow/components/register'
import Icon from './icon.vue'
import { useLogicFlow } from '@vunk-flow/composables'
import { StartNodeConst, __StartNode } from '../../start-node'

const lf = useLogicFlow()
const getStartModel = () =>  lf.getModelById(StartNodeConst.name)

const getDefaultAnchor: __VkRegister.GetDefaultAnchor = function () {
  return []
}

function handlePush() {
  const startNode = getStartModel()
  if (!startNode) {
    return
  }
  const properties = startNode.properties as  __StartNode.StartNodeProperties
  properties.config.globalFields?.push({
    label: `global-${Math.random().toString(36).substring(2, 15)}`,
    value: Math.random().toString(36).substring(2, 15),
  })
  startNode.setProperties(properties)
}
</script>

<template>
  <VkRegister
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
            <ElButton @click="handlePush">push global</ElButton>
          </div>
        </VkCollapse>
      </ElForm>
    </template>
  </VkRegister>
</template>
