<script lang="ts" setup>
import type { __VkAppFormTemplates } from '@vunk-flow/components/app-form-templates'
import type { AiChatNodeProperties } from './types'
import { VkfFormItemRenderer } from '@vunk/form/components/form-item-renderer'

type FormItem = __VkAppFormTemplates.FormItem<keyof AiChatNodeProperties>

const formItems: FormItem[] = [

  {
    templateType: 'VkAppCascaderNodeOutput',
    prop: 'input',
    label: '输入',
  },

  {
    templateType: 'VkfSelect',
    label: 'AI 模型',
    prop: 'modelId',
  },

  {
    templateType: 'VkfInput',
    label: '系统角色',
    prop: 'system',
    rows: 3,
    type: 'textarea',
  },

  { // prompt
    templateType: 'VkfInput',
    label: '提示词',
    prop: 'prompt',
    type: 'textarea',
    rows: 5,
    labelTip: '提示词用于引导AI生成内容',
    rules: [
      {
        required: true,
        message: '请输入提示词',
        trigger: 'blur',
      },
    ],
  },

  {
    templateType: 'VkfSwitch',
    prop: 'result',
    label: '输出结果',
  },
]
</script>

<template>
  <VkfFormItemRenderer
    :source="formItems"
  ></VkfFormItemRenderer>
</template>
