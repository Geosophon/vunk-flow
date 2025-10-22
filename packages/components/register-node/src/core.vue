<script lang="tsx">
import type { EventCallback } from '@logicflow/core'
import type { VueNodeModel } from '@logicflow/vue-node-registry'
import type { __VkRegisterEdge } from '@vunk-flow/components/register-edge'
// import type { RegisterNodeModel } from './Model'
import type { RegisterNodeComponentProps } from './types'
import { register, vueNodesMap } from '@logicflow/vue-node-registry'
import { useResizeObserver } from '@vueuse/core'
import { VkAnchorSegmentRenderer } from '@vunk-flow/components/anchor-segment'
// import { anchorSegmentInjectKey } from '@vunk-flow/components/anchor-segment'
import { nodeSegmentInjectKey } from '@vunk-flow/components/node-segment'
import { useLogicFlow } from '@vunk-flow/composables'
import { createPropertyProxy } from '@vunk-flow/shared/proxy'
import { getValue } from '@vunk/core'
import { VkSpreadTo } from '@vunk/core/components/spread-to'
import { sleep } from '@vunk/shared/promise'
import { defineComponent, h, inject, nextTick, onBeforeUnmount, onMounted, provide, reactive, ref, watchEffect } from 'vue'
import { emits, props } from './ctx'
import SetAnchorCtx from './set-anchor-ctx.vue'
import { initNodeModel, initNodeProperties } from './use'

const globalRendererKey = 'vkGlobalRendererActiveVM'

export default defineComponent({
  name: 'VkRegisterNode',
  inheritAttrs: false,
  props,
  emits,
  setup (props, ctx) {
    const { slots } = ctx
    const lf = useLogicFlow()

    const nodeSegmentRendererContext = inject(nodeSegmentInjectKey, null)
    // const anchorSegmentRendererContext = inject(anchorSegmentInjectKey, null)
    const activeVM = inject(globalRendererKey, null)

    function initRegisterNodeCtx () {
      // provide(
      //   anchorSegmentInjectKey,
      //   anchorSegmentRendererContext!,
      // )
      activeVM && provide(globalRendererKey, activeVM)
      nodeSegmentRendererContext && provide(
        nodeSegmentInjectKey,
        nodeSegmentRendererContext,
      )
    }
    // provide("vkGlobalRendererActiveVM", activeVM);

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
          initNodeModel(nodeProps.node)
          const properties = reactive(nodeProps.node.properties)
          const model = createPropertyProxy(
            nodeProps.node,
            {
              self: properties,
              get: (target: VueNodeModel, path) => {
                return getValue(
                  target.getProperties(),
                  path,
                  undefined,
                  true,
                )
              },
              set: (target: VueNodeModel, path, value) => {
                target.setProperty(path, value)
              },
            },
          )
          initNodeProperties(properties)
          initRegisterNodeCtx()
          // if (anchorSegmentRendererContext) {
          //   console.log('anchorSegmentRendererContext', anchorSegmentRendererContext);
          //   (nodeProps.node as RegisterNodeModel).anchorsContext = anchorSegmentRendererContext
          // }

          const renderSlot = () => {
            return slots.default?.({
              node: nodeProps.node,
              graph: nodeProps.graph,
              properties,
              model,
            })
          }

          const hanldePropertiesChange:
          EventCallback<'node:properties-change'> = ({ keys, id }) => {
            const content = vueNodesMap[nodeProps.node.type]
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
              }
            }
          }
          nodeProps.graph.eventCenter.on('node:properties-change', hanldePropertiesChange)
          onBeforeUnmount(() => {
            nodeProps.graph.eventCenter.off('node:properties-change', hanldePropertiesChange)
          })

          const containerRef = ref<HTMLElement>()
          const setContainerRef = e => containerRef.value = e

          const isInitalized = ref(false)
          onMounted(async () => {
            await sleep(0) // 等待 DOM 更新
            isInitalized.value = true
          })

          useResizeObserver(containerRef, (entries) => {
            const { width, height } = entries[0].contentRect
            const orginalX = nodeProps.node.x
            const orginalY = nodeProps.node.y
            const orginalWidth = nodeProps.node.width
            const orginalHeight = nodeProps.node.height

            // 默认情况下，改变节点大小时，会保持节点中心位置不变

            nodeProps.node.width = width
            nodeProps.node.height = height

            if (isInitalized.value) { // 如果还没有初始化完成，则不调整位置
              // 使用 moveTo 方法来调整节点 left 和 top 位置不变
              nodeProps.node.moveTo(
                orginalX - (orginalWidth - width) / 2,
                orginalY - (orginalHeight - height) / 2,
              )
            }

            nodeProps.node.outgoing.edges.forEach((
              edge: __VkRegisterEdge.RegisterEdgeModel,
            ) => {
              edge.updatePathByAnchor?.()
            })

            nodeProps.node.incoming.edges.forEach((
              edge: __VkRegisterEdge.RegisterEdgeModel,
            ) => {
              edge.updatePathByAnchor?.()
            })
          })

          /* 阻止 drag */
          const resolveEventPath = (event: MouseEvent) => {
            if (typeof event.composedPath === 'function') {
              return event.composedPath()
            }
            const fallback: EventTarget[] = []
            let current: EventTarget | null = event.target as EventTarget | null
            while (current) {
              fallback.push(current)
              if (current instanceof HTMLElement && current.parentElement) {
                current = current.parentElement
                continue
              }
              if (current instanceof ShadowRoot && current.host) {
                current = current.host
                continue
              }
              current = (current as Node).parentNode
            }
            fallback.push(window)
            return fallback
          }
          const stopMousedown = (e: MouseEvent) => {
            const path = resolveEventPath(e)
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

          /* 阻止滚轮事件传播 */
          const stopWheel = (e: WheelEvent) => {
            const path = e.composedPath()
            if (e.ctrlKey) {
              return
            }
            for (const item of path) {
              if (
                item instanceof HTMLElement
              ) {
                for (const className of props.stopWheelClass) {
                  // 如果没有按住 ctrl 键

                  if (item.classList.contains(className)) {
                    e.stopPropagation()
                    return
                  }
                }
              }
            }
          }
          onMounted(() => {
            containerRef.value?.addEventListener('wheel', stopWheel)
          })
          onBeforeUnmount(() => {
            containerRef.value?.removeEventListener('wheel', stopWheel)
          })
          /* 阻止滚轮事件传播   */

          const getContentEl = async (_event) => {
            await nextTick() // 等待 DOM 更新
            const el = containerRef.value as HTMLDivElement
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

          return () => ( // [TODO] 只能用 div 包裹，作为 root 节点，否则会出现卸载问题 这似乎是 logicflow 的问题
            <div
              ref={setContainerRef}
              class="vk-register-node-x"
              {...ctx.attrs}
            >
              <VkAnchorSegmentRenderer>
                <SetAnchorCtx />
                { props.contentClass && spreadToRender() }
                { renderSlot() }
              </VkAnchorSegmentRenderer>
            </div>
          )

          return () => (
            <VkAnchorSegmentRenderer>
              <SetAnchorCtx />
              <div
                ref={setContainerRef}
                class="vk-register-node-x"
                {...ctx.attrs}
              >
                { props.contentClass && spreadToRender() }
                { renderSlot() }
              </div>

            </VkAnchorSegmentRenderer>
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
.lf-node-selected > .lf-node-content > g > foreignObject > .custom-vue-node-content > .vk-register-node-x {
   border: 2px solid var(--el-color-primary);
}

.vk-register-node-anchor {
  color: var(--el-color-primary);
}
</style>
