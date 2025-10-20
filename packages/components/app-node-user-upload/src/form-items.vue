<script lang="ts" setup>
import type { __VkAppFormTemplates } from '@vunk-flow/components/app-form-templates'
import type { NodeProperties } from './types'
import { VkfFormItemRenderer } from '@vunk/form/components/form-item-renderer'

type FormItem = __VkAppFormTemplates.FormItem<keyof NodeProperties>

const formItems: FormItem[] = [
  {
    prop: 'accept',
    templateType: 'VkfInputTag',
    label: '文件类型',
    formItemTip: '使用回车键分隔多种类型，留空表示接受所有类型',
  },
  {
    prop: 'sizeLimit',
    templateType: 'VkfInputNumber',
    label: '文件大小限制',
    unit: 'MB',
  },
]
</script>

<template>
  <VkfFormItemRenderer
    :source="formItems"
  ></VkfFormItemRenderer>
</template>
