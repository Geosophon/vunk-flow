<script lang="tsx">
import { VkfFormItemRendererTemplate } from '@vunk/form/components/form-item-renderer-template'
import { defineComponent } from 'vue'
import Core from './index.vue'

export default defineComponent({
  setup () {
    return () => {
      return (
        <VkfFormItemRendererTemplate type="VkAppFieldInput">
          <Core></Core>
        </VkfFormItemRendererTemplate>
      )
    }
  },
})
</script>
