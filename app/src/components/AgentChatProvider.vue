<script lang="ts" setup>
import type { __VkAgentChatProvider } from '@vunk/plus/components/agent-chat-provider'
import { Role, VkAgentChatProvider } from '@vunk/plus/components/agent-chat-provider'
import { computed, ref } from 'vue'
import { agentRequest, cChatId } from '@/api/sstidp'

const props = defineProps({
  chatId: {
    type: String,
    default: '',
  },
})

/* 获取ChatID */
const innerChatId = ref('')
if (!props.chatId) {
  cChatId().then((id) => {
    innerChatId.value = id
  })
}
const theChatId = computed(() => props.chatId || innerChatId.value)
/* 获取ChatID END */

const request: __VkAgentChatProvider.Request = (info, event) => {
  const message = info.message
  const { onSuccess, onUpdate } = event

  if (!message?.content) {
    return
  }

  // 初始化状态
  let content = ''
  const role = Role.Assistant
  let thinkingContent = ''
  let thinkingStatus: __VkAgentChatProvider.AgentMessage['thinkingStatus'] = 'start'
  let seviceLoading = true

  // 更新状态的函数
  const update = () => {
    onUpdate({
      role,
      content,
      thinkingContent,
      thinkingStatus,
      seviceLoading,
    })
  }

  // 成功完成的函数
  const success = () => {
    onSuccess({
      role,
      content,
      thinkingContent,
      thinkingStatus,
      seviceLoading,
      seviceEnd: true,
    })
  }

  // 初始状态更新
  update()

  // 发送请求并处理流式响应
  agentRequest((e: any) => {
    let json = {
      content: '',
      reasoning_content: '',
      is_end: false,
    }

    if (typeof e.data === 'string') {
      json = JSON.parse(e.data)
    }

    // 处理结束信号
    if (json.is_end) {
      success()
      return
    }

    // 处理思考内容
    if (json.reasoning_content) {
      thinkingContent += json.reasoning_content
      thinkingStatus = 'thinking'
      seviceLoading = false
      update()
    }

    // 处理回复内容
    if (json.content) {
      content += json.content
      seviceLoading = false
      update()
    }

    // 思考完成的判断
    if (thinkingContent && json.content) {
      thinkingStatus = 'end'
      update()
    }
  }, {
    message: message?.content,
    chatId: theChatId.value,
  })
}
</script>

<template>
  <VkAgentChatProvider
    :request="request"
  >
    <slot></slot>
  </VkAgentChatProvider>
</template>
