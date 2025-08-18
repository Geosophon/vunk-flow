import type { VueNodeModel } from '@logicflow/vue-node-registry'
import type { __VkRegisterNode } from '@vunk-flow/components/register-node'
import type { __VkSegmentRenderer } from '@vunk/core/components/segment-renderer'

export interface GetAnchorEvent {
  id?: string
  relative: {
    x: number
    y: number
    width: number
    height: number
  }
}

export type GetAnchor = (this: VueNodeModel, ctx: GetAnchorEvent) => AnchorSegmentAttrs

export interface AnchorSegmentAttrs extends __VkRegisterNode.AnchorConfig {

}

export interface AnchorSegment extends __VkSegmentRenderer.Segment {
  attrs: AnchorSegmentAttrs
}

export interface AnchorSegmentRendererContext extends __VkSegmentRenderer.SegmentRendererContext {
  items: AnchorSegment[]
}

export type UseAnchorSegmentRendererContext = () => AnchorSegmentRendererContext
