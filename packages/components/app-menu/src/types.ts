import type { VueNodeModel } from '@logicflow/vue-node-registry'
import type { __VkRegisterNode } from '@vunk-flow/components/register-node'
import type { NormalObject } from '@vunk/shared'

export type PropertiesParser = (
  properties: NormalObject,
  node: VueNodeModel<any>,
  anchor: __VkRegisterNode.AnchorConfig
) => NormalObject
