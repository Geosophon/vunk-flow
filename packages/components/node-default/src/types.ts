import type { __VkRegisterNode, RegisterNodeModel } from '@vunk-flow/components/register-node'

export type AnchorGroup = 'start' | 'end' | 'left' | 'right' | 'segment'

export interface AnchorConfig extends __VkRegisterNode.AnchorConfig {
  group?: AnchorGroup
}

export type GetDefaultAnchor = (this: RegisterNodeModel) => AnchorConfig[]
