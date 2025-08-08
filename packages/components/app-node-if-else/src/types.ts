import type { __VkAppNode } from '@vunk-flow/components/app-node'
import type { Logical } from './static-logical'
import type { Operator } from './static-operator'

export interface ConditionItem {
  /**
   * 引用
   */
  reference: string[]
  /**
   * 操作符
   */
  operator: Operator

  /**
   * 值
   */
  value: any
}

export interface Condition {
  label?: string
  logical: Logical
  value: ConditionItem[]
}

export interface NodeProperties extends __VkAppNode.NodeProperties {
  conditions: Condition[]
}
