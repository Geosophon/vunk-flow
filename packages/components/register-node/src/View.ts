import type { IDragParams } from '@logicflow/core'
import type { AnchorConfig } from './types'
import { h } from '@logicflow/core'
import { VueNodeView } from '@logicflow/vue-node-registry'
import {} from 'preact'
import activeSvgStr from './active.svg?raw'
import connectSvgStr from './connect.svg?raw'
import { MagnetRule } from './const'
import passiveSvgStr from './passive.svg?raw'

export class RegisterNodeView extends VueNodeView {
  getAnchorShape (anchorData: AnchorConfig) {
    const { x, y, magnetRule } = anchorData
    let isConnect = false

    if (magnetRule === MagnetRule.passive) {
      isConnect = this.props.graphModel.edges.some(edge => edge.targetAnchorId === anchorData.id)
    }
    else {
      isConnect = this.props.graphModel.edges.some(edge => edge.sourceAnchorId === anchorData.id)
    }

    return h(
      'foreignObject',
      {
        ...anchorData,
        x: x - 14,
        y: y - 15,
        width: 30,
        height: 30,
      },
      [
        h('div', {
          class: `vk-register-node-anchor${
            isConnect ? ' is-connect' : ''
          }${
            magnetRule === MagnetRule.passive ? ' is-rule-passive' : ''
          }${
            magnetRule === MagnetRule.active ? ' is-rule-active' : ''
          }`,
          dangerouslySetInnerHTML: {
            __html: isConnect
              ? connectSvgStr
              : (
                magnetRule === MagnetRule.passive
                  ? passiveSvgStr
                  : activeSvgStr
              ),
          },
        }),
      ],
    )
  }
}
