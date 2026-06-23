import type { InjectionKey } from 'vue'
import type { AnchorSegmentRendererContext } from './types'
import { __VkSegmentRenderer, createSegmentRenderer } from '@vunk/core/components/segment-renderer'

export const anchorSegmentInjectKey = 'vk-anchor-segment' as unknown as InjectionKey<AnchorSegmentRendererContext>

export {
  __VkSegmentRenderer,
}

export const {
  Segment,
  SegmentRenderer: VkAnchorSegmentRenderer,
  SegmentView: VkAnchorSegmentView,
  useSegmentRendererContext,
} = createSegmentRenderer(anchorSegmentInjectKey)
