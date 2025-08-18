import type { ConditionItem, NodeProperties } from './types'
import { createUuid } from '@logicflow/core'
import { FieldType, type Node } from '@vunk-flow/shared'
import { Logical } from './static-logical'

export const defaultNode: Node<NodeProperties> = {
  type: 'VkAppNodeIfElse',
  x: 250,
  y: 500,
  properties: {
    input: [],
    output: [
      { label: '用户输入', prop: 'question', type: FieldType.String },
    ],
    conditions: [
      {
        id: createUuid(),
        logical: Logical.AND,
        value: [
          {} as ConditionItem,
        ],
      },
    ],
    collapsed: false,
    label: '判断器',
  },
}
