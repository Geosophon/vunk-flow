<script lang="ts" setup>
import type { __VkfInputCollection } from '@vunk/form/components/input-collection'
import type { FormItemRule } from 'element-plus'
import type { __VkAppFormTemplates } from '../../app-form-templates'
import { type Field, FieldType, fieldTypeOptions } from '@vunk-flow/shared'
import { VkfFormItemRenderer } from '@vunk/form/components/form-item-renderer'
import { props as dProps } from './ctx'

defineOptions({
  name: 'VkAppFieldInput',
})
const props = defineProps(dProps)

type FormItem = __VkAppFormTemplates.FormItem
type InputCol = __VkfInputCollection.Column<Field, FormItem> & {
  prop: keyof Field
}

const inputCols: InputCol[] = [
  {
    templateType: 'VkfInput',
    prop: 'prop',
    label: '变量名',
    width: 100,
    templateProps: {
      required: true,
    },
  },

  {
    templateType: 'VkfSelect',
    prop: 'type',
    label: '类型',
    width: 100,
    templateProps: {
      options: fieldTypeOptions,

      inputEffect (value, {
        emitSetData,
        parentProp,
        getDataValue,
      }) { // 重置当前行的值
        const currentRow = getDataValue(parentProp)
        currentRow.type = value
        Reflect.deleteProperty(currentRow, 'value')
        Reflect.deleteProperty(currentRow, 'children')
        emitSetData({
          k: parentProp,
          v: currentRow,
        })
      },
    },
  },

  {
    templateType: 'VkfInput',
    prop: 'value',
    label: '值',

    createTemplateProps ({ row, $index }, _, { addExpandRowKey }) {
      if (row.type === FieldType.Refenrence) {
        return {
          templateType: 'VkAppCascaderNodeOutput',
          teleported: true,
        }
      }
      if (row.type === FieldType.Boolean) {
        return {
          templateType: 'VkfSwitch',
        }
      }
      if (row.type === FieldType.Number) {
        return {
          templateType: 'VkfInput',
          type: 'number',
        }
      }
      if (row.type === FieldType.Integer) {
        return {
          templateType: 'VkfInputNumber',
          step: 1,
          stepStrictly: true,
          precision: 0,
          controlsPosition: 'right',
        }
      }
      if (row.type === FieldType.Object) {
        return {
          templateType: 'VkfInputTag',
          readonly: true,
          modelValue: row.children?.map(item => item.prop),
          placeholder: '请添加字段',
          onFocus () {
            addExpandRowKey(`${$index}`)
          },
          rules: [
            {
              trigger: 'blur',
              validator () {
                if (!row.children?.length) {
                  return Promise.resolve()
                }
                const hasEmptyProp = row.children?.some(item => !item.prop)
                if (hasEmptyProp) {
                  return Promise.reject(
                    new Error('字段变量名不能为空'),
                  )
                }
              },
            } as FormItemRule,
          ],
        }
      }
      return {}
    },
  },

  {
    expandVisible: true,
    hidden: true,
    prop: 'description',
    templateType: 'VkfInput',
    label: '描述',
    templateProps: {
      type: 'textarea',
      placeholder: '帮助程序准确理解该字段的含义',
      rows: 2,
    },
  },

  { // 默认值
    prop: 'defaultValue',
    label: '默认值',
    templateType: 'VkfInput',
    expandVisible: true,
    hidden: true,

  },

  {
    prop: 'children',
    label: '字段',
    templateType: 'VkfInputCollection',
    expandVisible: true,
    hidden: true,

    createTemplateProps ({ row }) {
      return {
        templateType: 'VkfInputCollection',
        columns: inputCols,
        label: `${row.prop ?? ''} 字段`,
        labelActions: true,
        labelPosition: 'top',
        class: 'vk-app-field-input-children',
        templateIf: () => {
          return row.type === FieldType.Object
        },
      }
    },
  },
]

const formItems: __VkAppFormTemplates.FormItem[] = [
  {
    templateType: 'VkfInputCollection',
    label: '输入',
    prop: props.prop,
    columns: inputCols,
    class: 'vk-app-field-input',
    labelActions: true,
    defaultItemValue: {
      type: FieldType.Refenrence,
    },
  },
]
</script>

<template>
  <VkfFormItemRenderer
    :source="formItems"
  ></VkfFormItemRenderer>
</template>

<style>
.vkf-form-item.is-empty-label .el-form-item__label{
  display: none;
}
.vkf-input-collection-table{
  margin-top: 0;
}

.vk-app-field-input-children .vkf-input-collection-table .el-table__header-wrapper{
  display: none;
}

.vk-app-field-input .el-table .cell{
  padding: 0 4px;
}
</style>
