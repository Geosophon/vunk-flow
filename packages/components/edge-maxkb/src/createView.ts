import type { BaseEdge } from '@logicflow/core'
import { BezierEdge, h } from '@logicflow/core'

export function createView (): typeof BaseEdge<any> {
  const DEFAULT_WIDTH = 32
  const DEFAULT_HEIGHT = 32
  class EdgeMaxkb extends BezierEdge {
    getEdge () {
      const { model } = this.props
      const id = model.id
      const { customWidth = DEFAULT_WIDTH, customHeight = DEFAULT_HEIGHT } = model.getProperties()
      const { startPoint, endPoint, path, isAnimation, arrowConfig } = model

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
      const positionData = {
        x: (startPoint.x + endPoint.x - customWidth) / 2,
        y: (startPoint.y + endPoint.y - customHeight) / 2,
        width: customWidth,
        height: customHeight,
      }
      const style = model.getEdgeStyle()
      const wrapperStyle = {
        width: customWidth,
        height: customHeight,
      }

      delete style.stroke

      return h('g', {}, [
        h(
          'style',
          { type: 'text/css' },
          '.lf-edge{stroke:#afafaf}.lf-edge:hover{stroke: #3370FF;}',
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
            y: positionData.y + 5,
            x: positionData.x + 5,
            style: {},
          },
          [
            h('div', {
              id,
              style: { ...wrapperStyle },
              className: 'lf-custom-edge-wrapper',
            }),
          ],
        ),
      ])
    }
  }
  return EdgeMaxkb
}
