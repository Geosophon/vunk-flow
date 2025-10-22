<script lang="ts" setup>
import type { __VkAppFormTemplates } from '@vunk-flow/components/app-form-templates'
import type { NodeProperties } from './types'
import { VkfFormItemRenderer } from '@vunk/form/components/form-item-renderer'

type FormItem = __VkAppFormTemplates.FormItem<keyof NodeProperties>

const formItems: FormItem[] = [
  {
    templateType: 'VkAppCascaderNodeOutput',
    prop: 'image',
    label: '选择图片',
    rules: [
      {
        required: true,
        message: '请选择图片',
        trigger: 'blur',
      },
    ],
  },
  {
    templateType: 'VkfSelect',
    label: 'AI 模型',
    required: true,
    prop: 'modelId',
  },

  {
    templateType: 'VkfInput',
    label: '用户提示词',
    prop: 'prompt',
    type: 'textarea',
    rows: 5,
    labelTip: '用于引导AI理解图片内容',

  },

  {
    templateType: 'VkfInput',
    label: '系统提示词',
    prop: 'system',
    rows: 3,
    type: 'textarea',
  },
]
</script>

<template>
  <VkfFormItemRenderer :source="formItems"></VkfFormItemRenderer>
</template>
