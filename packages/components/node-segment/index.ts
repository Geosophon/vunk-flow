import type { InjectionKey } from 'vue'
import type { NodeSegmentRendererContext, UseNodeSegmentRendererContext } from './src/types'
import { createSegmentRenderer } from '@vunk/core/components/segment-renderer'

export * as __VkNodeSegment from './src/types'

const nodeSegmentInjectKey = 'vk-node-segment' as unknown as InjectionKey<NodeSegmentRendererContext>

const {
  Segment: VkNodeSegment,
  SegmentRenderer: VkNodeSegmentRenderer,
  SegmentView: VkNodeSegmentView,
  useSegmentRendererContext,
} = createSegmentRenderer(nodeSegmentInjectKey)

const useNodeSegmentRendererContext = useSegmentRendererContext as UseNodeSegmentRendererContext

export {
  nodeSegmentInjectKey,
  useNodeSegmentRendererContext,
  VkNodeSegment,
  VkNodeSegmentRenderer,
  VkNodeSegmentView,
}
