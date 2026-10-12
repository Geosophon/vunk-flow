import type { __VkAppNode } from '@vunk-flow/components/app-node'
import type { NormalObject } from '@vunk/shared'

export interface NodeProperties extends __VkAppNode.NodeProperties {

  // 选择图片, 引用类型
  image: string[]

  // 用户输入的提示词
  prompt: string

  // 系统提示词
  system: string

  // 选择的模型
  modelId: string

  // 基础模型配置， 温度、TokenMax 等, 由供应商决定
  modelParams: NormalObject

}
