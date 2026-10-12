import type { UseAnchorSegmentRendererContext } from './src/types'
import { anchorSegmentInjectKey, useSegmentRendererContext, VkAnchorSegmentRenderer, VkAnchorSegmentView } from './src/core'

import VkAnchorSegment from './src/Segment.vue'

export * as __VkAnchorSegment from './src/types'

const useAnchorSegmentRendererContext = useSegmentRendererContext as UseAnchorSegmentRendererContext

export {
  anchorSegmentInjectKey,
  useAnchorSegmentRendererContext,
  VkAnchorSegment,
  VkAnchorSegmentRenderer,
  VkAnchorSegmentView,
}
