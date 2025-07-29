import { VkAppNodeStart } from '@vunk-flow/components/app-node-start'
import { defineComponent } from 'vue'

const Registers = defineComponent({
  setup () {
    return () => (
      <>
        <VkAppNodeStart></VkAppNodeStart>

      </>
    )
  },
})

export default Registers
