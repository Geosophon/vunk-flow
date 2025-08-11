import type { InjectionKey } from 'vue'
import type { AnchorSegmentRendererContext } from './types'
import { createSegmentRenderer } from '@vunk/core/components/segment-renderer'

export const anchorSegmentInjectKey = 'vk-anchor-segment' as unknown as InjectionKey<AnchorSegmentRendererContext>

export const {
  Segment,
  SegmentRenderer: VkAnchorSegmentRenderer,
  SegmentView: VkAnchorSegmentView,
  useSegmentRendererContext,
} = createSegmentRenderer(anchorSegmentInjectKey)
