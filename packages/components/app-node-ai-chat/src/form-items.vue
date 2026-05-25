<script lang="ts" setup>
import type { __VkAppFormTemplates } from '@vunk-flow/components/app-form-templates'
import type { NodeProperties } from './types'
import { useLocale } from '@vunk-flow/composables/element-plus'
import { VkfFormItemRenderer } from '@vunk/form/components/form-item-renderer'
import { computed } from 'vue'

type FormItem = __VkAppFormTemplates.FormItem<keyof NodeProperties>
const { tr } = useLocale()

const formItems = computed<FormItem[]>(() => [

  {
    templateType: 'VkAppFieldInput',
    prop: 'input',
    label: tr('vk.appFieldInput.input', '输入'),
  },

  {
    templateType: 'VkfSelect',
    label: tr('vk.appNodeAiChat.model', 'AI 模型'),
    prop: 'modelId',
  },

  {
    templateType: 'VkfInput',
    label: tr('vk.appNodeAiChat.systemRole', '系统角色'),
    prop: 'system',
    rows: 3,
    type: 'textarea',
  },

  { // prompt
    templateType: 'VkfInput',
    label: tr('vk.appNodeAiChat.prompt', '提示词'),
    prop: 'prompt',
    type: 'textarea',
    rows: 5,
    labelTip: tr('vk.appNodeAiChat.promptTip', '提示词用于引导AI生成内容'),
    rules: [
      {
        required: true,
        message: tr('vk.appNodeAiChat.promptRequired', '请输入提示词'),
        trigger: 'blur',
      },
    ],
  },

  {
    templateType: 'VkfSwitch',
    prop: 'result',
    label: tr('vk.appNodeAiChat.outputResult', '输出结果'),
  },
])
</script>

<template>
  <VkfFormItemRenderer
    :source="formItems"
  ></VkfFormItemRenderer>
</template>
