<script lang="tsx">
import { VkAnchorSegmentRenderer } from '@vunk-flow/components/anchor-segment'
import { defineComponent, h } from 'vue'
import Core from './core.vue'
import { props } from './ctx'

export default defineComponent({
  name: 'VkRegisterNode',
  props,
  setup (props, { slots }) {
    return () => h(
      VkAnchorSegmentRenderer,
      null,
      () => h(Core, props, slots),
    )
  },
})
</script>
