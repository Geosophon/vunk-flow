<script lang="ts" setup>
import type { __VkRegister } from '@vunk-flow/components/register'
import { VkCollapse } from '@vunk-flow/components/collapse'
import { VkRegister } from '@vunk-flow/components/register'
import Icon from './icon.vue'

const getDefaultAnchor: __VkRegister.GetDefaultAnchor = function () {
  return []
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
          v-model:title="properties.title" plr-m
          w-400px
          :title-props="{
            prop: 'title',
            required: true,
          }"
        >
          <template #header__leading="{ expandRender }">
            <Icon />
            <component :is="expandRender"></component>
          </template>
          <div h-400px></div>
        </VkCollapse>
      </ElForm>
    </template>
  </VkRegister>
</template>
