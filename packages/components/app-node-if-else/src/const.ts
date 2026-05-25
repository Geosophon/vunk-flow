import type { ConditionItem, NodeProperties } from './types'
import { createUuid } from '@logicflow/core'
import { FieldType, type Node } from '@vunk-flow/shared'
import { Logical } from './static-logical'

export type Translate = (path: string, fallback: string) => string

const defaultTranslate: Translate = (_, fallback) => fallback

export const defaultNode: Node<NodeProperties> = createDefaultNode()

export function createDefaultNode (tr: Translate = defaultTranslate): Node<NodeProperties> {
  return {
    type: 'VkAppNodeIfElse',
    x: 250,
    y: 500,
    properties: {
      input: [],
      output: [
        {
          label: tr('vk.appNodeIfElse.branchName', '分支名称'),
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
      label: tr('vk.appNodeIfElse.nodeName', '判断器'),
    },
  }
}
