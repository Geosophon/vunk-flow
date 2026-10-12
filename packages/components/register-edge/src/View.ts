import type { GConstructor } from '@vunk/core/shared'
import { BezierEdge, h } from '@logicflow/core'
import { connect, getVueNodeConfig, isActive } from '@logicflow/vue-node-registry'
import { createApp, h as vh } from 'vue'

export class RegisterEdgeView extends RegisterEdgeViewMixin(BezierEdge) {
  getEdge () {
    const { model } = this.props
    const id = model.id
    const { startPoint, endPoint, path, isAnimation, arrowConfig } = model

    const customWidth = (model.labelWidth ?? 0) as number
    const customHeight = (model.labelHeight ?? 0) as number

    const positionData = {
      x: (startPoint.x + endPoint.x - customWidth) / 2,
      y: (startPoint.y + endPoint.y - customHeight) / 2,
      width: customWidth,
      height: customHeight,
    }

    const animationStyle = model.getEdgeAnimationStyle()
    const {
      strokeDasharray,
      stroke,
      strokeDashoffset,
      animationName,
      animationDuration,
      animationIterationCount,
      animationTimingFunction,
      animationDirection,
    } = animationStyle

    const style = model.getEdgeStyle()

    setTimeout(() => {
      const s = document.getElementById(id)
      this.renderVueComponent(s as HTMLDivElement)
    }, 0)

    delete style.stroke

    return h('g', {}, [
      h(
        'style',
        { type: 'text/css' },
        '.lf-edge{ stroke:var(--vk-register-edge-color, #afafaf); } .lf-edge:hover{ stroke: var(--vk-register-edge-color-hover, #3370FF); }',
      ),
      h('path', {
        d: path,
        ...style,
        ...arrowConfig,
        ...(isAnimation
          ? {
            strokeDasharray,
            stroke,
            style: {
              strokeDashoffset,
              animationName,
              animationDuration,
              animationIterationCount,
              animationTimingFunction,
              animationDirection,
            },
          }
          : {}),
      }),
      h(
        'foreignObject',
        {
          ...positionData,
          style: {},
        },

        [
          h('div', {
            id,
            className: 'lf-custom-edge-wrapper',
          }),
        ],

      ),
    ])
  }
}

export function RegisterEdgeViewMixin<
  TBase extends GConstructor,
> (Base: TBase): TBase & GConstructor<{
  renderVueComponent: (root: HTMLElement) => void
}> {
  class RegisterEdgeViewMixing extends Base {
    private vm: any
    root?: HTMLElement

    getComponentContainer () {
      return this.root
    }

    protected targetId () {
      return `${this.props.graphModel.flowId}:${this.props.model.id}`
    }

    /**
     * 渲染vue组件
     * @param root
     */
    protected renderVueComponent (root: HTMLElement) {
      this.unmountVueComponent()
      this.root = root

      if (!root) {
        return
      }

      const { model, graphModel } = this.props

      const nodeConfig = getVueNodeConfig(model.type, graphModel)
      const component = nodeConfig?.component

      if (!component) {
        return
      }

      if (isActive()) {
        connect(
          this.targetId(),
          component,
          root as HTMLDivElement,
          this.props.model,
          graphModel,
        )
      }
      else {
        this.vm = createApp({
          render: () => vh(component, {
            node: this.props.model,
            graph: this.props.graphModel,
            edge: this.props.model,
          }),
        })
        this.vm?.mount(root)
      }
    }

    protected unmountVueComponent () {
      const root = this.getComponentContainer()
      if (this.vm) {
        this.vm.unmount()
        this.vm = null
      }
      if (root) {
        root.innerHTML = ''
      }
      return root
    }
  }

  return RegisterEdgeViewMixing
}
