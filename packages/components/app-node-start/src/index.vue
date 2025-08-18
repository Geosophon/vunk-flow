<script lang="ts" setup>
import { VkAppOutputs } from '@vunk-flow/components/app-outputs'
import { VkCollapse } from '@vunk-flow/components/collapse'
import { VkNodeDefault } from '@vunk-flow/components/node-default'
import { VkGlobalRendererTemplate } from '@vunk/core/components/global-renderer-template'
import { props as dProps } from './ctx'

defineOptions({
  name: 'VkAppNodeStart',
})
defineProps(dProps)
</script>

<template>
  <VkNodeDefault :type="type" :anchors="['right']">
    <template #default="{ node, properties }">
      <VkCollapse
        v-model:title="properties.label"
        :model-value="!properties.collapsed"
        class="vk-app-node-start"
        :title-props="{
          readonly: true,
        }"
        @update:model-value="(properties.collapsed = !properties.collapsed)"
      >
        <VkAppOutputs
          :data="properties.global"
          node-id="global"
          header="全局变量"
        ></VkAppOutputs>

        <template #footer>
          <VkAppOutputs
            :data="properties.output"
            :node-id="node.id"
          ></VkAppOutputs>
        </template>
      </VkCollapse>
    </template>

    <template #anchor_pane="{ el, visible, node, anchor }">
      <VkGlobalRendererTemplate
        :active="visible"
        :data="{ to: el, visible, node, anchor }"
      ></VkGlobalRendererTemplate>
    </template>
  </VkNodeDefault>
</template>

<style>
.vk-app-node-start {
  width: 400px;
  padding-bottom: var(--gap-m, 8px);
}
.vk-app-node-start .vk-app-outputs{
  margin-top: var(--gap-m, 8px);
  padding:  0 var(--gap-m, 8px);
}
</style>
