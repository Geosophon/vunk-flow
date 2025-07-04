<script lang="tsx">
import type { EventCallback } from '@logicflow/core'
import type { VueNodeModel } from '@logicflow/vue-node-registry'
import type { AnyFunc } from '@vunk/shared'
import type { RegisterNodeComponentProps } from './types'
import { register, vueNodesMap } from '@logicflow/vue-node-registry'
import { useResizeObserver } from '@vueuse/core'
import { nodeSegmentInjectKey } from '@vunk-flow/components/node-segment'
import { useLogicFlow } from '@vunk-flow/composables'
import { getValue } from '@vunk/core'
import { VkSpreadTo } from '@vunk/core/components/spread-to'
import { sleep } from '@vunk/core/shared/utils-promise'
import { noop } from '@vunk/shared/function'
import { defineComponent, h, inject, nextTick, onBeforeUnmount, onMounted, provide, ref, watchEffect } from 'vue'
import { emits, props } from './ctx'
import { createPropertyProxy } from './utils'

export default defineComponent({
  name: 'VkRegisterNode',
  inheritAttrs: false,
  props,
  emits,
  setup (props, ctx) {
    const { slots } = ctx
    const lf = useLogicFlow()

    const nodeSegmentRendererContext = inject(nodeSegmentInjectKey, null)

    // ref: https://github.com/didi/LogicFlow/blob/master/packages/vue-node-registry/src/model.ts
    // ref: https://github.com/didi/LogicFlow/blob/master/packages/core/src/model/node/HtmlNodeModel.ts#L18
    const RegisterVueNodeModel = props.createModel!(props, ctx)
    const RegisterVueNodeView = props.createView!(props, ctx)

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
        setup (nodeProps: RegisterNodeComponentProps) {
          const effectCount = ref(0)

          const properties = createPropertyProxy(
            nodeProps.node,
            {
              self: nodeProps.node.properties,
              get: (target: VueNodeModel, path) => {
                return getValue(target.getProperties(), path)
              },
              set: (target: VueNodeModel, path, value) => {
                target.setProperty(path, value)
              },
            },
          )
          if (nodeSegmentRendererContext) {
            provide(nodeSegmentInjectKey, nodeSegmentRendererContext)
          }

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

          /* 阻止 drag */
          const stopMousedown = (e: MouseEvent) => {
            const path = e.composedPath()
            for (const item of path) {
              if (
                item instanceof HTMLElement
              ) {
                for (const className of props.stopMousedownClass) {
                  if (item.classList.contains(className)) {
                    e.stopPropagation()
                    return
                  }
                }
              }
            }
          }
          onMounted(() => {
            containerRef.value?.addEventListener('mousedown', stopMousedown)
          })
          onBeforeUnmount(() => {
            containerRef.value?.removeEventListener('mousedown', stopMousedown)
          })
          /* 阻止 drag END */

          const getContentEl = async (e) => {
            await nextTick() // 等待 DOM 更新
            const el = e.el as HTMLDivElement
            if (!el) {
              return
            }
            const content = el.closest('.lf-node-content')
            if (!content) {
              return
            }
            return content
          }

          const spreadToRender = () => h(VkSpreadTo, {
            target: getContentEl,
            type: 'class',
            data: props.contentClass,
          })

          return () => (
            <div
              ref={setContainerRef}
              class="vk-register-node-x"
              {...ctx.attrs}
            >
              { renderSlot() }
              { props.contentClass && spreadToRender() }

            </div>
          )
        },
      },
      model: RegisterVueNodeModel,
      view: RegisterVueNodeView,
      effect: props.effect,

    }, lf)

    return () => null
  },
})
</script>

<style>
.vk-register-node-x{
  width: max-content;
  overflow: hidden;
  border-radius: var(--el-border-radius-base);
  border: 2px solid var(--el-border-color);
}
.vk-register-node-x:hover {
 box-shadow: 0px 6px 24px 0px rgba(31, 35, 41, 0.08);
}
.lf-node-selected .vk-register-node-x {
   border: 2px solid var(--el-color-primary);
}

.vk-register-node-anchor {
  color: var(--el-color-primary);
}
</style>
