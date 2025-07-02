import type { UseNodeSegmentRendererContext } from './src/types'
import { createSegmentRenderer } from '@vunk/core/components/segment-renderer'

export * as __VkNodeSegment from './src/types'

const {
  Segment: VkNodeSegment,
  SegmentRenderer: VkNodeSegmentRenderer,
  SegmentView: VkNodeSegmentView,
  useSegmentRendererContext,
} = createSegmentRenderer(Symbol('node'))

const useNodeSegmentRendererContext = useSegmentRendererContext as UseNodeSegmentRendererContext

export {
  useNodeSegmentRendererContext,
  VkNodeSegment,
  VkNodeSegmentRenderer,
  VkNodeSegmentView,
}
