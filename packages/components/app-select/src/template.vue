<script lang="tsx">
import { VkfFormItemRendererTemplate } from '@vunk/form/components/form-item-renderer-template'
import { defineComponent } from 'vue'
import Core from './index.vue'

export default defineComponent({
  props: {
    type: {
      type: String,
      default: 'VkAppSelect',
    },
  },
  setup (props) {
    return () => (
      <VkfFormItemRendererTemplate type={props.type}>
        {{
          default: ({ value, input, props }) => (
            <Core
              {...props}
              modelValue={value}
              onUpdate:modelValue={input}
            >
            </Core>
          ),
        }}
      </VkfFormItemRendererTemplate>
    )
  },
})
</script>
