<script lang="ts" setup>
import type { __VkfInputCollection } from '@vunk/form/components/input-collection'
import type { FormItemRule } from 'element-plus'
import type { __VkAppFormTemplates } from '../../app-form-templates'
import { useLocale } from '@vunk-flow/composables/element-plus'
import { createFieldTypeOptions, type Field, FieldType } from '@vunk-flow/shared'
import { VkfFormItemRenderer } from '@vunk/form/components/form-item-renderer'
import { computed } from 'vue'
import { props as dProps } from './ctx'

defineOptions({
  name: 'VkAppFieldInput',
})
const props = defineProps(dProps)
const { tr } = useLocale()

type FormItem = __VkAppFormTemplates.FormItem
type InputCol = __VkfInputCollection.Column<Field, FormItem> & {
  prop: keyof Field
}

const inputCols = computed<InputCol[]>(() => {
  const cols: InputCol[] = [
    {
      templateType: 'VkfInput',
      prop: 'prop',
      label: tr('vk.appFieldInput.variableName', '变量名'),
      width: 100,
      templateProps: {
        required: true,
      },
    },

    {
      templateType: 'VkfSelect',
      prop: 'type',
      label: tr('vk.appFieldInput.fieldType', '类型'),
      width: 100,
      templateProps: {
        options: createFieldTypeOptions(tr),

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
      label: tr('vk.appFieldInput.value', '值'),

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
            placeholder: tr('vk.appFieldInput.addFieldPlaceholder', '请添加字段'),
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
                      new Error(tr('vk.appFieldInput.emptyFieldName', '字段变量名不能为空')),
                    )
                  }
                },
              },
            ] as unknown as FormItemRule[],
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
      label: tr('vk.common.description', '描述'),
      templateProps: {
        type: 'textarea',
        placeholder: tr('vk.appFieldInput.descriptionPlaceholder', '帮助程序准确理解该字段的含义'),
        rows: 2,
      },
    },

    { // 默认值
      prop: 'defaultValue',
      label: tr('vk.appFieldInput.defaultValue', '默认值'),
      templateType: 'VkfInput',
      expandVisible: true,
      hidden: true,
    },

    {
      prop: 'children',
      label: tr('vk.appFieldInput.field', '字段'),
      templateType: 'VkfInputCollection',
      expandVisible: true,
      hidden: true,

      createTemplateProps ({ row }) {
        return {
          templateType: 'VkfInputCollection',
          columns: cols,
          label: `${row.prop ?? ''} ${tr('vk.appFieldInput.fieldSuffix', '字段')}`,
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

  return cols
})

const formItems = computed<__VkAppFormTemplates.FormItem[]>(() => [
  {
    templateType: 'VkfInputCollection',
    label: tr('vk.appFieldInput.input', '输入'),
    prop: props.prop,
    columns: inputCols.value,
    class: 'vk-app-field-input',
    labelActions: true,
    defaultItemValue: {
      type: FieldType.Refenrence,
    },
  },
])
</script>

<template>
  <VkfFormItemRenderer
    :source="formItems"
  ></VkfFormItemRenderer>
</template>

<style>
.vkf-input-collection-table{
  margin-top: 0;
}

.vk-app-field-input-children .vkf-input-collection-table .el-table__header-wrapper{
  display: none;
}
</style>
