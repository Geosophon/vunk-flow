import type { __VkAppNode } from '@vunk-flow/components/app-node'
import type { SourceType } from './static-source-type'

export interface NodeProperties extends __VkAppNode.NodeProperties {

  source_type: SourceType

  /**
   * @description 可接受的文件类型
   * @link https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/accept
   */
  accept: string[]

  /**
   * @description sizeLimit 文件大小限制，单位 MB
   */
  file_size_limit?: number

  /**
   * @description 是否允许压缩包上传
   */
  allow_archive_upload?: boolean

}
