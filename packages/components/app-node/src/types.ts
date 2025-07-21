import type LogicFlow from '@logicflow/core'
import type { FieldType } from './static-field-type'

export interface Field<T = string> {
  /**
   * 数据库表字段名
   */
  prop: T
  /**
   * 类型
   */
  type: FieldType
  /**
   * 显示名称
   */
  label?: string

  /**
   * 默认值
   */
  defaultValue?: string

  /**
   * 字段运行时的值
   */
  value?: any

  /**
   * 描述
   */
  description?: string

  /**
   * 如果是 Object 类型，可以包含子字段
   */
  children?: Field[]
}

export interface Node<P extends NodeProperties = NodeProperties> extends LogicFlow.NodeConfig {
  type: string
  properties: P
}

export interface NodeProperties {

  // 显示名称
  label: string

  // 内容折叠
  collapsed: boolean

  output: Field[]
  input: Field[]

}
