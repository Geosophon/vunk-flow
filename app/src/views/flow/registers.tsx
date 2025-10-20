import { VkAppNodeAiChat } from '@vunk-flow/components/app-node-ai-chat'
import { VkAppNodeIfElse } from '@vunk-flow/components/app-node-if-else'
import { VkAppNodeStart } from '@vunk-flow/components/app-node-start'
import { VkAppNodeUserUpload } from '@vunk-flow/components/app-node-user-upload'
import { defineComponent } from 'vue'

const Registers = defineComponent({
  setup () {
    return () => (
      <>
        <VkAppNodeStart></VkAppNodeStart>
        <VkAppNodeAiChat></VkAppNodeAiChat>
        <VkAppNodeIfElse></VkAppNodeIfElse>
        <VkAppNodeUserUpload></VkAppNodeUserUpload>

      </>
    )
  },
})

export default Registers
