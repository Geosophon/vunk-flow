<script lang="tsx">
import type { BaseEdgeModel, EventCallback } from '@logicflow/core'
import type { AnyFunc } from '@vunk/shared'
import type { RegisterEdgeComponentProps } from './types'
import { getVueNodeConfig } from '@logicflow/vue-node-registry'
import { useResizeObserver } from '@vueuse/core'
import { useLogicFlow } from '@vunk-flow/composables'
import { createPropertyProxy } from '@vunk-flow/shared/proxy'
import { getValue } from '@vunk/core'
import { defineComponent, onBeforeUnmount, reactive, ref } from 'vue'
import { emits, props } from './ctx'
import { register } from './registry'

export default defineComponent({
  name: 'VkRegisterEdge',
  inheritAttrs: false,
  props,
  emits,
  setup (props, ctx) {
    const { slots } = ctx
    const lf = useLogicFlow()
    const view = props.createView!(props, ctx)
    const model = props.createModel!(props, ctx)

    register({
      type: props.type,
      component: {
        props: ['node', 'graph'],
        setup (nodeProps: RegisterEdgeComponentProps) {
          // const effectCount = ref(0)
          const properties = reactive(nodeProps.node.properties)
          const model = createPropertyProxy(
            nodeProps.node,
            {
              self: properties,
              get: (target: BaseEdgeModel, path) => {
                return getValue(
                  target.getProperties(),
                  path,
                  undefined,
                  true,
                )
              },
              set: (target: BaseEdgeModel, path, value) => {
                target.setProperty(path, value)
              },
            },
          )

          const renderSlot = () => {
            // noop(effectCount.value)
            return slots.default?.({
              edge: nodeProps.node,
              node: nodeProps.node,
              graph: nodeProps.graph,
              properties,
              model,
            })
          }

          const hanldePropertiesChange:
          EventCallback<'node:properties-change'> = ({ keys, id }) => {
            const content = getVueNodeConfig(nodeProps.node.type, nodeProps.graph)
            if (content && id === nodeProps.node.id) {
              const { effect } = content
              if (!effect || keys.some(key => effect.includes(key))) {
                Reflect.ownKeys(properties).forEach((key) => {
                  Reflect.deleteProperty(properties, key)
                })
                Object.assign(
                  properties,
                  nodeProps.node.properties,
                )
                // effectCount.value ^= 1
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

            ;(nodeProps.node.setLabelSize as AnyFunc)?.(width, height)
          })

          return () => (
            <div
              class="vk-register-edge-x"
              ref={setContainerRef}
              {...ctx.attrs}
            >
              {renderSlot()}
            </div>
          )
        },
      },
      model,
      view,
    }, lf)
    return () => null
  },
})
</script>

<style>
.vk-register-edge-x {
  width: max-content;

}
</style>
