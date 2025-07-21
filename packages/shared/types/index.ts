import type { __VkAppNode } from '@vunk-flow/components/app-node'

export type Node<P extends NodeProperties = NodeProperties> = __VkAppNode.Node<P>
export type Field<T = string> = __VkAppNode.Field<T>
export type NodeProperties = __VkAppNode.NodeProperties
