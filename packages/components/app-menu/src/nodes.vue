<script lang="ts" setup>
import { VkNodeSegmentView } from '@vunk-flow/components/node-segment'
import NodesCore from './nodes-core.vue'
</script>

<template>
  <VkNodeSegmentView>
    <template #default="{ items }">
      <NodesCore :items="items"></NodesCore>
    </template>
  </VkNodeSegmentView>
</template>
