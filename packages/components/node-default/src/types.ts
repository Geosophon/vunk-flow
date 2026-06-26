import type { __VkRegisterNode, RegisterNodeModel } from '@vunk-flow/components/register-node'

export type AnchorGroup = 'start' | 'end' | 'left' | 'right' | 'segment'

export type AnchorConfig = __VkRegisterNode.AnchorConfig

export type GetDefaultAnchor = (this: RegisterNodeModel) => AnchorConfig[]
