<script lang="ts" setup>
import type { __VkNodeSegment } from '@vunk-flow/components/node-segment'
import { VkAppOutputs } from '@vunk-flow/components/app-outputs'
import { VkCollapse } from '@vunk-flow/components/collapse'
// import { VkGlobalRendererTemplate } from '@vunk/core/components/global-renderer-template'
import { VkMenuSingletonTemplate } from '@vunk-flow/components/menu-singleton'
import { VkNodeDefault } from '@vunk-flow/components/node-default'
import { VkNodeSegmentView } from '@vunk-flow/components/node-segment'
import { VkWidgetMore } from '@vunk-flow/components/widget-more'
import { setData } from '@vunk/core'
import { VkfForm } from '@vunk/form'
import { props as dProps } from './ctx'

defineOptions({
  name: 'VkAppNode',
})
const props = defineProps(dProps)
// const emit = defineEmits(emits)

function getCurrentIcon (items: __VkNodeSegment.NodeSegment[]) {
  return items.find(i => i.attrs.value === props.type)?.slots?.icon
}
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
            readonly: labelReadonly,
          }"
          :gap="bodyGap"
          @update:model-value="properties.collapsed = !$event"
        >
          <slot></slot>

          <template #header__icon>
            <slot name="icon">
              <VkNodeSegmentView>
                <template #default="{ items }">
                  <component
                    :is="getCurrentIcon(items)"
                  ></component>
                </template>
              </VkNodeSegmentView>
            </slot>
          </template>

          <template #header__trailing>
            <slot name="trailing">
              <VkWidgetMore></VkWidgetMore>
            </slot>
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
        <VkMenuSingletonTemplate
          :active="paneProps.visible"
          :data="{
            to: paneProps.el,
            visible: paneProps.visible,
            node: paneProps.node,
            anchor: paneProps.anchor,
          }"
        ></VkMenuSingletonTemplate>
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
