import type { __VkAppNode } from '@vunk-flow/components/app-node'
import type { Field } from '@vunk-flow/shared'

export interface NodeProperties extends __VkAppNode.NodeProperties {
  global: Field[]
}
