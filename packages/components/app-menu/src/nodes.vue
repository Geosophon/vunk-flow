<script lang="ts" setup>
import { VkNodeSegmentView } from '@vunk-flow/components/node-segment'
import NodesCore from './nodes-core.vue'

defineOptions({
  inheritAttrs: false,
})
</script>

<template>
  <VkNodeSegmentView>
    <template #default="{ items }">
      <NodesCore
        :items="items"
        v-bind="$attrs"
      ></NodesCore>
    </template>
  </VkNodeSegmentView>
</template>
