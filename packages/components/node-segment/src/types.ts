import type { __VkSegmentRenderer } from '@vunk/core/components/segment-renderer'
import type { AnyFunc, NormalObject } from '@vunk/shared'

export interface NodeSegmentAttrs {
  value: string
  label: string
  icon?: any
  description?: string
  properties: NormalObject
  createProperties?: AnyFunc
}

export interface NodeSegment extends __VkSegmentRenderer.Segment {
  attrs: NodeSegmentAttrs
  slots: {
    icon: AnyFunc
  }
}
export interface NodeSegmentRendererContext extends __VkSegmentRenderer.SegmentRendererContext {
  items: NodeSegment[]
}

export type UseNodeSegmentRendererContext = () => NodeSegmentRendererContext
