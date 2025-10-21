import type { ConditionItem, NodeProperties } from './types'
import { createUuid } from '@logicflow/core'
import { FieldType, type Node } from '@vunk-flow/shared'
import { Logical } from './static-logical'

export const defaultNode: Node<NodeProperties> = createDefaultNode()

export function createDefaultNode (): Node<NodeProperties> {
  return {
    type: 'VkAppNodeIfElse',
    x: 250,
    y: 500,
    properties: {
      input: [],
      output: [
        {
          label: '分支名称',
          prop: 'branch_name',
          type: FieldType.String,
        },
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
}
