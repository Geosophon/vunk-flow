<script lang="tsx">
import type { EventCallback, Model } from '@logicflow/core'
import type { RegisterComponentProps } from './types'
import { register, VueNodeModel, vueNodesMap } from '@logicflow/vue-node-registry'
import { useResizeObserver } from '@vueuse/core'
import { useLogicFlow } from '@vunk-flow/composables'
import { getValue } from '@vunk/core'
import { noop } from '@vunk/shared/function'
import { defineComponent, onBeforeUnmount, ref, watchEffect } from 'vue'
import { emits, props } from './ctx'
import { createPropertyProxy } from './utils'

export default defineComponent({
  name: 'VkRegister',
  props,
  emits,
  setup (props, { slots }) {
    const lf = useLogicFlow()

    // ref: https://github.com/didi/LogicFlow/blob/master/packages/vue-node-registry/src/model.ts
    // ref: https://github.com/didi/LogicFlow/blob/master/packages/core/src/model/node/HtmlNodeModel.ts#L18
    class RegisterVueNodeModel extends VueNodeModel {
      setAttributes () {}
    }
    watchEffect(() => { // 控制链接桩
      if (!props.getDefaultAnchor) {
        return
      }
      RegisterVueNodeModel.prototype.getDefaultAnchor = props.getDefaultAnchor
    })

    // 注册自定义 vue 节点
    register({
      type: props.type,
      component: {
        props: ['node', 'graph'],
        setup (nodeProps: RegisterComponentProps) {
          const effectCount = ref(0)

          const properties = createPropertyProxy(
            nodeProps.node,
            {
              get: (target: VueNodeModel, path) => {
                return getValue(target.getProperties(), path)
              },
              set: (target: VueNodeModel, path, value) => {
                target.setProperty(path, value)
              },
            },
          )

          const renderSlot = () => {
            noop(effectCount.value)
            return slots.default?.({
              node: nodeProps.node,
              graph: nodeProps.graph,
              properties,
            })
          }

          const hanldePropertiesChange:
          EventCallback<'node:properties-change'> = ({ keys, id }) => {
            const content = vueNodesMap[nodeProps.node.type]
            if (content && id === nodeProps.node.id) {
              const { effect } = content
              if (!effect || keys.some(key => effect.includes(key))) {
                effectCount.value ^= 1
              }
            }
          }
          nodeProps.graph.eventCenter.on('node:properties-change', hanldePropertiesChange)
          onBeforeUnmount(() => {
            nodeProps.graph.eventCenter.off('node:properties-change', hanldePropertiesChange)
          })

          const containerRef = ref<HTMLElement>()
          const setContainerRef = e => containerRef.value = e
          useResizeObserver(containerRef, (entries) => {
            const { width, height } = entries[0].contentRect
            nodeProps.node.width = width
            nodeProps.node.height = height
          })

          return () => (
            <div
              ref={setContainerRef}
              class="vk-register-x"
            >
              { renderSlot() }
            </div>
          )
        },
      },
      model: RegisterVueNodeModel,
      effect: props.effect,
    }, lf)

    return () => null
  },
})
</script>

<style>
.vk-register-x{
  width: max-content;
}
</style>
