import { VueNodeView } from '@logicflow/vue-node-registry'
import { h } from '@logicflow/core'
import { AnchorConfig } from './types'
import {} from 'preact'
import { MagnetRule } from './const'
import connectSvgStr from './connect.svg?raw'
import unconnectSvgStr from './unconnect.svg?raw'

export class RegisterView extends VueNodeView {
  getAnchorShape (anchorData: AnchorConfig) {
    const { x, y, magnetRule } = anchorData
    let isConnect = false

    if (magnetRule == MagnetRule.passive) {
      isConnect = this.props.graphModel.edges.some(edge => edge.targetAnchorId == anchorData.id)
    }
    else {
      isConnect = this.props.graphModel.edges.some(edge => edge.sourceAnchorId == anchorData.id)
    }

    return h(
      'foreignObject',
      {
        ...anchorData,
        x: x - 10,
        y: y - 12,
        width: 30,
        height: 30,
      },
      [
        h('div', {
          class: 'vk-register-anchor' 
            + (isConnect ? ' is-connect' : ''),
          dangerouslySetInnerHTML: {
            __html: isConnect
              ? connectSvgStr
              : unconnectSvgStr,
          },
        }),
      ],
    )
  }

}
