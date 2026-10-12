import { VkAppNodeAiChat } from '@vunk-flow/components/app-node-ai-chat'
import { VkAppNodeIfElse } from '@vunk-flow/components/app-node-if-else'
import { VkAppNodeUserUpload } from '@vunk-flow/components/app-node-user-upload'
import { defineComponent } from 'vue'

const Registers = defineComponent({
  setup () {
    return () => (
      <>

        <VkAppNodeAiChat></VkAppNodeAiChat>
        <VkAppNodeIfElse></VkAppNodeIfElse>
        <VkAppNodeUserUpload></VkAppNodeUserUpload>

      </>
    )
  },
})

export default Registers
