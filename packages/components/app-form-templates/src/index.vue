<script lang="ts" setup>
import { VkAppCascaderNodeOutputTemplate } from '@vunk-flow/components/app-cascader-node-output'
import { VkAppFieldInputTemplate } from '@vunk-flow/components/app-field-input'
import { VkAppInputTemplate } from '@vunk-flow/components/app-input'
import { VkAppSelectTemplate } from '@vunk-flow/components/app-select'
import { VkfFormItemRendererTemplate, VkfTemplatesDefault } from '@vunk/form'
import { VkfCardInputCollection } from '@vunk/form/components/card-input-collection'
import { VkfInputCollection } from '@vunk/form/components/input-collection'

defineOptions({
  name: 'VkAppFormTemplates',
})
</script>

<template>
  <VkfTemplatesDefault></VkfTemplatesDefault>
  <VkAppCascaderNodeOutputTemplate></VkAppCascaderNodeOutputTemplate>
  <VkfFormItemRendererTemplate
    type="VkfInputCollection"
  >
    <template
      #default="{ props, input, value }"
    >
      <VkfInputCollection
        v-bind="props"
        :model-value="value"
        @update:model-value="input"
      />
    </template>
  </VkfFormItemRendererTemplate>

  <VkfFormItemRendererTemplate
    type="VkfCardInputCollection"
  >
    <template
      #default="{ props, input, value }"
    >
      <VkfCardInputCollection
        v-bind="props"
        :model-value="value"
        @update:model-value="input"
      />
    </template>
  </VkfFormItemRendererTemplate>

  <VkAppFieldInputTemplate></VkAppFieldInputTemplate>
  <VkAppInputTemplate type="VkfInput"></VkAppInputTemplate>
  <VkAppSelectTemplate type="VkfSelect"></VkAppSelectTemplate>
</template>
