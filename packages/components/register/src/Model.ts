import { VueNodeModel } from '@logicflow/vue-node-registry'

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
}
