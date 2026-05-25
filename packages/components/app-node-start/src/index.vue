<script lang="ts" setup>
import { VkAppOutputs } from '@vunk-flow/components/app-outputs'
import { VkCollapse } from '@vunk-flow/components/collapse'
import { VkMenuSingletonTemplate } from '@vunk-flow/components/menu-singleton'
import { VkNodeDefault } from '@vunk-flow/components/node-default'
import { useLocale } from '@vunk-flow/composables/element-plus'
import { props as dProps } from './ctx'

defineOptions({
  name: 'VkAppNodeStart',
})
defineProps(dProps)
const { tr } = useLocale()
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
        @update:model-value="properties.collapsed = !$event"
      >
        <VkAppOutputs
          :data="properties.global"
          node-id="global"
          :header="tr('vk.appNodeStart.globalVariables', '全局变量')"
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
      <VkMenuSingletonTemplate
        :active="visible"
        :data="{ to: el, visible, node, anchor }"
      ></VkMenuSingletonTemplate>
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
