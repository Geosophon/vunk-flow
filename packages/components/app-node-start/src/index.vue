<script lang="ts" setup>
import { VkCollapse } from '@vunk-flow/components/collapse'
import { VkNodeDefault } from '@vunk-flow/components/node-default'
import { props as dProps, emits } from './ctx'

defineOptions({
  name: 'VkAppNodeStart',
})
const props = defineProps(dProps)
const emit = defineEmits(emits)
</script>

<template>
  <VkNodeDefault type="VkAppNodeStart" :anchors="['right']">
    <template #default="{ node, properties }">
      <VkCollapse
        v-model:title="properties.label"
        v-model="properties.collapsed"
        :title-props="{
          readonly: true,
        }"
      >
        111
      </VkCollapse>
    </template>
  </VkNodeDefault>
</template>
