<script lang="ts" setup>
import { VkAppOutputs } from '@vunk-flow/components/app-outputs'
import { VkCollapse } from '@vunk-flow/components/collapse'
import { VkNodeDefault } from '@vunk-flow/components/node-default'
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
  >
    <template #default="{ node, properties }">
      <VkfForm
        :data="properties"
        label-position="top"
        @set-data="setData(properties, $event)"
      >
        <VkCollapse
          v-model:title="properties.label"
          v-model="properties.collapsed"
          :title-props="{
            prop: 'label',
            readonly: true,
          }"
        >
          <slot></slot>
          <template v-if="properties.output.length" #footer>
            <VkAppOutputs
              :node-id="node.id"
              :data="properties.output"
            ></VkAppOutputs>
          </template>
        </VkCollapse>
      </VkfForm>
    </template>

    <template #anchor_pane="paneProps">
      <slot v-bind="paneProps">
        <VkGlobalRendererTemplate
          :active="paneProps.visible"
          :data="{ el: paneProps.el, visible: paneProps.visible }"
        ></VkGlobalRendererTemplate>
      </slot>
    </template>
  </VkNodeDefault>
</template>
