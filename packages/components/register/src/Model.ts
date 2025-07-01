import { VueNodeModel } from '@logicflow/vue-node-registry'
import { AnchorConfig } from './types'
import { MagnetRule } from './const'

export class RegisterModel extends VueNodeModel {
  setAttributes () {}
  getOutlineStyle () { // 不显示轮廓, 交给节点自定义实现
    const style = super.getOutlineStyle()
    style.stroke = 'none'
    if (style.hover) {
      style.hover.stroke = 'none'
    }
    return style
  }

  getNodeStyle () {
    return {
      // 可让阴影边框能超出部分显示
      overflow: 'visible',

    }
  }

  getAnchorStyle (anchorInfo: AnchorConfig) {
    const style = super.getAnchorStyle(anchorInfo)
    
    if (anchorInfo.magnetRule === MagnetRule.passive) {
      style.fill = 'red'
      if (style.hover) {
        style.hover.fill = 'transparent'
        style.hover.stroke = 'transpanrent'
      }
      style.className = 'lf-hide-default'
    }
    else {
      style.fill = 'green'
    }
    return style
  }


}
