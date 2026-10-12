import type { Node } from '@vunk-flow/shared'
import type { NodeProperties } from './types'

export type Translate = (path: string, fallback: string) => string

const defaultTranslate: Translate = (_, fallback) => fallback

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

export function createDefaultProperties (tr: Translate = defaultTranslate): NodeProperties {
  return {
    ...defaultProperties,
    label: tr('vk.appNodeLoop.nodeName', '循环节点'),
  }
}

export const defaultNode: Node<NodeProperties> = {
  properties: createDefaultProperties(),
  type: 'VkAppNodeLoop',
  x: 0,
  y: 0,
}
