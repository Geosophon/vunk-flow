import type { __VkAppNode } from '@vunk-flow/components/app-node'
import type { NormalObject } from '@vunk/shared'

export interface NodeProperties extends __VkAppNode.NodeProperties {
  prompt: string

  // 系统提示词
  system: string

  modelId: string

  // 基础模型配置， 温度、TokenMax 等, 由供应商决定
  modelParams: NormalObject

  // 是否输入结果
  result: boolean

}
