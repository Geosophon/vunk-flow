<script lang="ts" setup>
import { VkChatIndependent } from '@vunk/plus/components/chat-independent'
import AgentChatProvider from '@/components/AgentChatProvider.vue'
</script>

<template>
  <AgentChatProvider>
    <VkChatIndependent></VkChatIndependent>
  </AgentChatProvider>
</template>
