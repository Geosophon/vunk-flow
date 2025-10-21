<script lang="ts" setup>
import { VkAppOutputs } from '@vunk-flow/components/app-outputs'
import { VkCollapse } from '@vunk-flow/components/collapse'
import { VkNodeDefault } from '@vunk-flow/components/node-default'
import { VkWidgetMore } from '@vunk-flow/components/widget-more'
import { setData } from '@vunk/core'
import { VkGlobalRendererTemplate } from '@vunk/core/components/global-renderer-template'
import { VkfForm } from '@vunk/form'
import { props as dProps } from './ctx'

defineOptions({
  name: 'VkAppNode',
})
defineProps(dProps)
// const emit = defineEmits(emits)
</script>

<template>
  <VkNodeDefault
    :type="type" :anchors="anchors"
    :stop-mousedown-class="stopMousedownClass"
    :stop-wheel-class="stopWheelClass"
    :get-default-anchor="getDefaultAnchor"
  >
    <template #default="{ node, properties }">
      <VkfForm
        :data="properties"
        label-position="top"
        class="vk-app-node-form"
        v-bind="$attrs"
        @set-data="setData(properties, $event)"
      >
        <VkCollapse
          v-model:title="properties.label"
          :model-value="!properties.collapsed"
          :class="collapseClass"
          :title-props="{
            prop: 'label',
          }"
          :gap="bodyGap"
          @update:model-value="properties.collapsed = !$event"
        >
          <slot></slot>

          <template #header__trailing>
            <ElButton
              @click="() => console.log(node.anchorsContext)"
            >
              properties
            </ElButton>
            <VkWidgetMore></VkWidgetMore>
          </template>
          <template v-if="properties.output.length" #footer>
            <VkAppOutputs
              class="vk-app-node-outputs"
              :node-id="node.id"
              :data="properties.output"
            ></VkAppOutputs>
          </template>
        </VkCollapse>
      </VkfForm>
    </template>

    <template #anchor_pane="paneProps">
      <slot name="anchor_pane" v-bind="paneProps">
        <VkGlobalRendererTemplate
          :active="paneProps.visible"
          :data="{
            to: paneProps.el,
            visible: paneProps.visible,
            node: paneProps.node,
            anchor: paneProps.anchor,
          }"
        ></VkGlobalRendererTemplate>
      </slot>
    </template>
  </VkNodeDefault>
</template>

<style>
.vk-app-node-form .vk-collapse-content {
  padding: 0 var(--gap-m, 8px);
}
.vk-app-node-outputs{
  margin-top: var(--gap-m, 8px);
  padding: 0 var(--gap-m, 8px);
}
.vk-app-node-form .vk-collapse{
  padding-bottom: var(--gap-m, 8px);
}
.vk-app-node-form .vkf-input-collection-table .cell{
  padding: 0 4px;
}

.vk-collapse-header .vk-collapse-header__title{
  width: 100%;
}
</style>
