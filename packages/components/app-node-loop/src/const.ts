import type { Node } from '@vunk-flow/shared'
import type { NodeProperties } from './types'

export const defaultProperties: NodeProperties = {
  collapsed: false,
  flow: {
    edges: [],
    nodes: [],
  },
  input: [],
  label: '循环节点',
  output: [],
}

export const defaultNode: Node<NodeProperties> = {
  properties: defaultProperties,
  type: 'VkAppNodeLoop',
  x: 0,
  y: 0,
}
