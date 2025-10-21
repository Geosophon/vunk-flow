<script lang="tsx">
import { defineComponent, h } from 'vue'
import Core from './core.vue'
import { props } from './ctx'

export default defineComponent({
  name: 'VkRegisterNode',
  props,
  setup (props, { slots }) {
    return () => h(Core, props, slots)

    // h(
    //   VkAnchorSegmentRenderer,
    //   null,
    //   () => h(Core, props, slots),
    // )
  },
})
</script>
