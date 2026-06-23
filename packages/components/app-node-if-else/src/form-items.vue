<script lang="tsx" setup>
import type { __VkAnchorSegment } from '@vunk-flow/components/anchor-segment'
import type { __VkAppFormTemplates } from '@vunk-flow/components/app-form-templates'
import type { __VkfCardInputCollection } from '@vunk/form/components/card-input-collection'
import type { __VkfInputCollection } from '@vunk/form/components/input-collection'
import type { CardProps } from 'element-plus'
import type { Operator } from './static-operator'
import type { Condition, ConditionItem, NodeProperties } from './types'
import { createUuid } from '@logicflow/core'
import { VkAnchorSegment } from '@vunk-flow/components/anchor-segment'
import { MagnetRule, useIsRtl, useNodeModel } from '@vunk-flow/components/register-node'
import { useLocale } from '@vunk-flow/composables/element-plus'
import { VkfFormItemRenderer } from '@vunk/form/components/form-item-renderer'
import { computed } from 'vue'
import { Logical, logicalOptions } from './static-logical'
import { createOperatorOptions, operatorMap } from './static-operator'

type FormItem = __VkAppFormTemplates.FormItem<keyof NodeProperties>

type ConditionCol = __VkfCardInputCollection.Column<
  Condition,
  __VkAppFormTemplates.FormItem<keyof Condition>
>
type ConditionItemCol = __VkfInputCollection.Column<
  ConditionItem,
  __VkAppFormTemplates.FormItem<keyof ConditionItem>
>
const node = useNodeModel()
const isRtl = useIsRtl()
const { tr } = useLocale()

const getAnchor: __VkAnchorSegment.GetAnchor = function ({
  relative,
}) {
  const properties = this.properties as unknown as NodeProperties
  const x = (isRtl?.value ?? false)
    ? this.x - this.width / 2
    : this.x + this.width / 2

  if (properties.collapsed) {
    return {
      x,
      y: this.y,
      magnetRule: MagnetRule.active,
    }
  }

  return {
    x,
    y: this.y - this.height / 2 + relative.y,
    magnetRule: MagnetRule.active,
  }
}

const logicalItem: __VkAppFormTemplates.FormItem = {
  templateType: 'VkfSelect',
  class: 'vk-app-node-if-else-logical',
  size: 'small',
  options: logicalOptions,
  prop: '',
}

const conditionItemCols = computed<ConditionItemCol[]>(() => [
  {
    templateType: 'VkAppCascaderNodeOutput',
    prop: 'reference',
    label: tr('vk.appNodeIfElse.variable', '变量'),
    templateProps: {
      teleported: true,
    },
  },
  {
    templateType: 'VkfSelect',
    prop: 'operator',
    label: tr('vk.appNodeIfElse.operator', '操作符'),
    width: 80,
    templateProps: {
      options: createOperatorOptions(tr),
      selectSlots: {
        label: ({ value }: { value: Operator }) => {
          return (
            <span
              class="vk-app-node-if-else-operator__label"
            >
              { operatorMap[value].symbol }
            </span>
          )
        },
      } as never,
    },
  },

  {
    templateType: 'VkfInput',
    prop: 'value',
    label: tr('vk.appNodeIfElse.value', '值'),

  },
])

const conditionCols = computed<ConditionCol[]>(() => [
  {
    templateType: 'Component',
    is: undefined,
    createTemplateProps ({ row }) {
      return {
        is: () => (
          <VkAnchorSegment
            class="vk-app-node-if-else-conditions__anchor"
            id={row.id}
            getAnchor={getAnchor}
          >
          </VkAnchorSegment>
        ),
      }
    },
  },

  {
    templateType: 'VkfInputCollection',
    label: tr('vk.appNodeIfElse.conditionList', '条件列表'),
    prop: 'value',

    templateProps: {
      templateType: 'VkfInputCollection',
      labelActions: true,
      columns: conditionItemCols.value,
      keepLast: true,

    } as FormItem,

    createTemplateProps ({ $index }) {
      return {
        label: $index === 0 ? 'IF' : `ELSE IF ${$index}`,
        slots: {
          labelActions: () => (
            <VkfFormItemRenderer
              source={[
                {
                  ...logicalItem,
                  prop: ['conditions', $index, 'logical'],
                },
              ]}
            >
            </VkfFormItemRenderer>
          ),
        },
      }
    },

  },

])

const formItems = computed<FormItem[]>(() => [
  {
    templateType: 'VkfCardInputCollection',
    labelActions: true,
    prop: 'conditions',
    labelPosition: 'top',
    topSplicable: false,
    keepLast: true,
    class: 'vk-app-node-if-else-conditions',
    columns: conditionCols.value,
    defaultItemValue () {
      return {
        id: createUuid(),
        logical: Logical.AND,
        value: [{} as ConditionItem],
      } as Condition
    },
    cardProps: {
      shadow: 'never',
    } as unknown as CardProps,
  },

  {
    templateType: 'Component',

    is: () => (
      <div class="vk-app-node-if-else-conditions__else">

        <VkAnchorSegment
          id={`${node.id}-else`}
          class="vk-app-node-if-else-conditions__anchor"
          getAnchor={getAnchor}
        >
        </VkAnchorSegment>
        ElSE
      </div>
    ),

  },

])
</script>

<template>
  <VkfFormItemRenderer
    :source="formItems"
  ></VkfFormItemRenderer>
</template>

<style>
.vk-app-node-if-else-conditions__else{
  padding: var(--gap-m, 8px);
  background: var(--el-fill-color);
  font-weight: bold;
  color: var(--el-color-warning);
  position: relative;
}

.vk-app-node-if-else-operator__label{
  color: var(--el-color-primary);
  font-weight: bold;
}

.vk-app-node-if-else-conditions .vkf-card-input-collection-card{
  --el-card-border-color: transparent;
  --el-card-padding: var(--gap-m, 8px);
  background: var(--el-fill-color);
}
.vk-app-node-if-else-conditions .el-card__footer{
  padding: 0 var(--gap-m, 8px) var(--gap-m, 8px);
}

.vk-app-node-if-else-label-prepend{
  color: var(--el-color-warning);
  font-weight: bold;
}

.vk-app-node-if-else-logical.vkf-form-item.el-form-item{
  margin-bottom: 0;
  margin-right: var(--gap-s, 4px);
  width: 80px;
}

/* 调整锚点参考位置 */
.vkf-card-input-collection-card{
  position: relative;
}
.vk-app-node-if-else-conditions__anchor{
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
}
/* 调整锚点参考位置 END */
</style>
