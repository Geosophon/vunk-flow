import type { AnchorConfig } from './types'
import { ElementState, EventType, h, isMultipleSelect, TextMode } from '@logicflow/core'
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

  /**
   * @description
   * 自定义节点点击事件处理，覆盖 LogicFlow BaseNode 默认 handleClick 行为。
   *
   * 主要功能：
   * 1. 处理节点的选中、取消选中、层级提升、事件派发（单击/双击/右键）。
   * 2. 保留原有节点交互逻辑，但移除了强制 el.focus()，避免因 LogicFlow 默认聚焦导致的 input/表单控件失焦问题。
   * 3. 兼容 group 插件、multiple select、静默模式等多种场景。
   * 4. 解决节点复制粘贴后点击失焦的历史问题，但将聚焦控制权交由自定义节点实现。
   *
   * 与 LogicFlow BaseNode handleClick 的主要区别：
   * - 注释掉了 requestAnimationFrame 包裹的 el.focus()，防止外部表单控件被强制失焦。
   * - 其余事件处理、选中逻辑与原实现保持一致。
   *
   * 如需恢复节点聚焦，可解开注释并根据业务场景自定义聚焦行为。
   */
  handleClick = (e: MouseEvent) => {
    // 节点拖拽进画布之后，不触发click事件相关emit
    // 点拖拽进画布没有触发mousedown事件，没有startTime，用这个值做区分
    const isDragging = this.mouseUpDrag === false
    const curTime = new Date().getTime()
    if (!this.startTime)
      return
    const timeInterval = curTime - this.startTime
    const { model, graphModel } = this.props
    // 这里会有一种极端情况：当网格大小是1或者关闭网格吸附时，用触摸板点击节点会触发拖拽事件导致节点无法选中
    // 当触摸板点击节点时,为了防止误触发拖拽导致节点无法选中，允许在非拖拽状态且时间间隔小于100ms时触发点击事件
    if (!isDragging && timeInterval > 300)
      return
    if (!isDragging) {
      this.onDragEnd()
      this.handleMouseUp()
    }
    // 节点数据，多为事件对象数据抛出
    const nodeData = model.getData()
    const position = graphModel.getPointByClient({
      x: e.clientX,
      y: e.clientY,
    })

    // TODO: 这里加入了 isSelected 与 isMultiple，主要是为 group 插件做的加强，有种被插件夺舍的感觉
    const eventOptions = {
      data: nodeData,
      e,
      position,
      isSelected: false,
      isMultiple: false,
    }

    const isRightClick = e.button === 2
    // 这里 IE 11不能正确显示
    const isDoubleClick = e.detail === 2

    // 判断是否有右击，如果有右击则取消点击事件触发
    if (isRightClick)
      return

    const { editConfigModel } = graphModel
    // 在multipleSelect tool禁用的情况下，允许取消选中节点
    const isMultiple = isMultipleSelect(e, editConfigModel)
    eventOptions.isMultiple = isMultiple
    if (model.isSelected && !isDoubleClick && isMultiple) {
      eventOptions.isSelected = false
      model.setSelected(false)
    }
    else {
      graphModel.selectNodeById(model.id, isMultiple)
      eventOptions.isSelected = true
      // 静默模式下点击节点不变更节点层级
      if (!editConfigModel.isSilentMode) {
        this.toFront()
      }
    }

    // 不是双击的，默认都是单击
    if (isDoubleClick) {
      if (editConfigModel.nodeTextEdit) {
        if (model.text.editable && editConfigModel.textMode === TextMode.TEXT) {
          model.setSelected(false)
          graphModel.setElementStateById(model.id, ElementState.TEXT_EDIT)
        }
      }
      graphModel.eventCenter.emit(EventType.NODE_DBCLICK, eventOptions)
    }
    else {
      graphModel.eventCenter.emit(EventType.ELEMENT_CLICK, eventOptions)
      graphModel.eventCenter.emit(EventType.NODE_CLICK, eventOptions)
      // 复制粘贴后会出现点击节点时，节点会失去焦点的问题，这里手动让节点获焦以解决这个问题
      // const el = e.currentTarget as HTMLElement
      // const rAF =
      //   !isNil(window) && isFunction(window.requestAnimationFrame)
      //     ? window.requestAnimationFrame.bind(window)
      //     : (fn: () => void) => setTimeout(fn, 0)
      // rAF(() => {
      //   el.focus()
      // })
    }
  }
}
