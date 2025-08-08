<script lang="tsx" setup>
import type { __VkAppFormTemplates } from '@vunk-flow/components/app-form-templates'
import type { __VkfCardInputCollection } from '@vunk/form/components/card-input-collection'
import type { Condition, NodeProperties } from './types'
import { VkfFormItemRenderer } from '@vunk/form/components/form-item-renderer'

type FormItem = __VkAppFormTemplates.FormItem<keyof NodeProperties>
type InputCol = __VkfCardInputCollection.Column<
  Condition,
  __VkAppFormTemplates.FormItem<keyof Condition>
>

const columns: InputCol[] = [
  {
    templateType: 'VkfInput',
    prop: 'label',
    createTemplateProps ({ $index }) {
      return {
        placeholder: '(可选) 描述',
        inputSlots: {
          prepend: () => (
            <span>
              { $index === 0 ? 'IF' : 'ELSE IF' }
            </span>
          ),
        },
      }
    },
  },
  {
    templateType: 'VkfInputCollection',
    label: '条件列表',
    prop: 'value',

    templateProps: {
      labelActions: true,
    } as FormItem,

  },
]

const formItems: FormItem[] = [

  {
    templateType: 'VkfCardInputCollection',
    label: 'label',
    labelActions: true,
    prop: 'conditions',
    labelPosition: 'top',
    columns,
  },

]
</script>

<template>
  <VkfFormItemRenderer
    :source="formItems"
  ></VkfFormItemRenderer>
</template>
