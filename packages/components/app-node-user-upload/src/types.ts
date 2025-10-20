import type { __VkAppNode } from '@vunk-flow/components/app-node'

export interface NodeProperties extends __VkAppNode.NodeProperties {
  /**
   * @description 可接受的文件类型
   * @link https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/accept
   */
  accept: string[]

  /**
   * @description sizeLimit 文件大小限制，单位 MB
   */
  sizeLimit?: number

}
