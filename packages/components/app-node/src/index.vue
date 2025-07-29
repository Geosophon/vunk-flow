<script lang="ts" setup>
import { VkCollapse } from '@vunk-flow/components/collapse'
import { VkCopyable } from '@vunk-flow/components/copyable'
import { VkNodeDefault } from '@vunk-flow/components/node-default'
import { setData } from '@vunk/core'
import { VkGlobalRendererTemplate } from '@vunk/core/components/global-renderer-template'
import { VkfForm } from '@vunk/form'
import { props as dProps, emits } from './ctx'

defineOptions({
  name: 'VkAppNodeStart',
})
const props = defineProps(dProps)
const emit = defineEmits(emits)
</script>

<template>
  <VkNodeDefault :type="type" :anchors="anchors">
    <template #default="{ node, properties }">
      <VkfForm
        :data="properties"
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
          <template v-if="properties.output.length" #footer>
            <h5>输出参数</h5>
            <div>
              <VkCopyable
                v-for="field in properties.output"
                :key="field.prop"
                :label="field.label"
                :value="field.prop"
                :format-copy-value="({ value }) => `{{ ${node.id}.${value} }}`"
              ></VkCopyable>
            </div>
          </template>
        </VkCollapse>
      </VkfForm>
    </template>
  </VkNodeDefault>
</template>
