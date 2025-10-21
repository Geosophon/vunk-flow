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
import { MagnetRule, useNodeModel } from '@vunk-flow/components/register-node'
import { VkfFormItemRenderer } from '@vunk/form/components/form-item-renderer'
import { Logical, logicalOptions } from './static-logical'
import { operatorMap, operatorOptions } from './static-operator'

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

const getAnchor: __VkAnchorSegment.GetAnchor = function ({
  relative,
}) {
  const properties = this.properties as unknown as NodeProperties

  if (properties.collapsed) {
    return {
      x: this.x + this.width / 2,
      y: this.y,
      magnetRule: MagnetRule.active,
    }
  }

  return {
    x: this.x + this.width / 2,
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

const conditionItemCols: ConditionItemCol[] = [
  {
    templateType: 'VkAppCascaderNodeOutput',
    prop: 'reference',
    label: '变量',
    templateProps: {
      teleported: true,
    },
  },
  {
    templateType: 'VkfSelect',
    prop: 'operator',
    label: '操作符',
    width: 80,
    templateProps: {
      options: operatorOptions,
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
    label: '值',

  },
]

const conditionCols: ConditionCol[] = [
  {
    templateType: 'Component',
    is: undefined,
    createTemplateProps ({ row, $index }) {
      return {
        is: () => (
          <VkAnchorSegment
            class="vk-app-node-if-else-conditions__anchor"
            id={`${node.id}-condition-${$index}`}
            getAnchor={getAnchor}
          >
          </VkAnchorSegment>
        ),
      }
    },
  },

  {
    templateType: 'VkfInputCollection',
    label: '条件列表',
    prop: 'value',

    templateProps: {
      templateType: 'VkfInputCollection',
      labelActions: true,
      columns: conditionItemCols,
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

]

const formItems: FormItem[] = [
  {
    templateType: 'VkfCardInputCollection',
    labelActions: true,
    prop: 'conditions',
    labelPosition: 'top',
    topSplicable: false,
    keepLast: true,
    class: 'vk-app-node-if-else-conditions',
    columns: conditionCols,
    defaultItemValue () {
      return {
        id: `${node.id}-condition-${1}`,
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

]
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
