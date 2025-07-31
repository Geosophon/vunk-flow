<script lang="ts" setup>
import { VkChatIndependent } from '@vunk/plus/components/chat-independent'
import AgentChatProvider from '@/components/AgentChatProvider.vue'
</script>

<template>
  <div h-500px w-350px>
    <AgentChatProvider>
      <VkChatIndependent></VkChatIndependent>
    </AgentChatProvider>
  </div>
</template>
