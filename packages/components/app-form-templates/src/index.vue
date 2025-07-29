<script lang="ts" setup>
import { VkfFormItemRendererTemplate, VkfTemplatesDefault } from '@vunk/form'
import { VkfInputCollection } from '@vunk/form/components/input-collection'

defineOptions({
  name: 'VkAppFormTemplates',
})
</script>

<template>
  <VkfTemplatesDefault></VkfTemplatesDefault>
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
</template>
