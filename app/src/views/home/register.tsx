import { VkNodeSegmentRenderer } from '@vunk-flow/components/node-segment'
import { defineComponent } from 'vue'
import { RegisterAiChatNode } from '@/workflow/ai-chat-node'
import { RegisterLoopNode } from '@/workflow/loop-node'

const Registers = defineComponent({
  setup () {
    return () => (
      <>
        <RegisterAiChatNode />

        <VkNodeSegmentRenderer>
          <RegisterLoopNode>
            {{
              flow: () => <Registers></Registers>,
            }}
          </RegisterLoopNode>
        </VkNodeSegmentRenderer>

      </>
    )
  },
})

export default Registers
