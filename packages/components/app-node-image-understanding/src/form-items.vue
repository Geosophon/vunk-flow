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
    templateType: 'VkAppCascaderNodeOutput',
    prop: 'image',
    label: tr('vk.appNodeImageUnderstanding.selectImage', '选择图片'),
    rules: [
      {
        required: true,
        message: tr('vk.appNodeImageUnderstanding.selectImageRequired', '请选择图片'),
        trigger: 'blur',
      },
    ],
  },
  {
    templateType: 'VkfSelect',
    label: tr('vk.appNodeImageUnderstanding.model', 'AI 模型'),
    required: true,
    prop: 'modelId',
  },

  {
    templateType: 'VkfInput',
    label: tr('vk.appNodeImageUnderstanding.userPrompt', '用户提示词'),
    prop: 'prompt',
    type: 'textarea',
    rows: 5,
    labelTip: tr('vk.appNodeImageUnderstanding.userPromptTip', '用于引导AI理解图片内容'),

  },

  {
    templateType: 'VkfInput',
    label: tr('vk.appNodeImageUnderstanding.systemPrompt', '系统提示词'),
    prop: 'system',
    rows: 3,
    type: 'textarea',
  },
])
</script>

<template>
  <VkfFormItemRenderer :source="formItems"></VkfFormItemRenderer>
</template>
