import type { Media } from '@vunk/shared'

export interface NodeConfig {
  fields: Media[]
  globalFields?: Media[]
}

export interface NodeProperties {
  /**
   * 节点标题
   */
  stepName: string

  /**
   * 节点配置
   */
  config: NodeConfig

  /**
   * 展开或收起节点
   */
  showNode?: boolean
}
