import type LogicFlow from '@logicflow/core'
import type { __VkAnchorSegment } from '@vunk-flow/components/anchor-segment'
import type { AnchorConfig } from './types'
import { EventType, formatData } from '@logicflow/core'
import { VueNodeModel } from '@logicflow/vue-node-registry'
import { has, mapKeys, set } from 'lodash-es'
import { action, observable, toJS } from 'mobx'
import { MagnetRule } from './const'

export type RegisterNodeTranslate = (path: string, fallback: string) => string

export class RegisterNodeModel extends VueNodeModel {
  anchorsContext: __VkAnchorSegment.AnchorSegmentRendererContext = { items: [], attrs: {} }
  isRtl = false
  ruleTranslate?: RegisterNodeTranslate

  /**
   * @description
   * 锚点配置由 Vue 侧渲染结果写入 anchorsContext，它不是可观察对象，
   * 仅靠 x/y/width/height 变化无法感知锚点位置被重新计算。
   * 用版本号驱动视图重新读取 anchors。
   */
  readonly anchorsVersion = observable.box(0)

  @action updateAnchors () {
    this.anchorsVersion.set(this.anchorsVersion.get() + 1)
  }

  get anchors () {
    this.anchorsVersion.get()
    return super.anchors
  }

  translate (path: string, fallback: string) {
    return this.ruleTranslate?.(path, fallback) ?? fallback
  }

  setAttributes () {}

  emitPropertiesChange (preProperties: Record<string, any>, keys: string[]) {
    this.setAttributes()
    this.graphModel.eventCenter.emit(EventType.NODE_PROPERTIES_CHANGE, {
      id: this.id,
      keys,
      preProperties,
      properties: this.properties,
    })
  }

  @action setProperty (key: string, val: any): void {
    const preProperties = toJS(this.properties)
    set(this.properties, key, formatData(val))
    this.emitPropertiesChange(preProperties, [key])
  }

  @action setProperties (properties: Record<string, any>): void {
    const preProperties = toJS(this.properties)
    const nextProperties = formatData(properties)
    const updateKeys: string[] = []

    mapKeys(nextProperties, (val, key) => {
      if (
        (has(preProperties, key) && preProperties[key] !== val)
        || !has(preProperties, key)
      ) {
        updateKeys.push(key)
      }
    })

    Object.assign(this.properties, nextProperties)
    this.emitPropertiesChange(preProperties, updateKeys)
  }

  initNodeData (data: LogicFlow.NodeConfig): void {
    super.initNodeData(data)

    const isLoop = (node_id: string, target_node_id: string) => {
      if (node_id === target_node_id) {
        return true
      }

      const up_node_list = this.graphModel.getNodeIncomingNode(node_id)
      for (const index in up_node_list) {
        const item = up_node_list[index]
        if (item.id === target_node_id) {
          return true
        }
        else {
          const result = isLoop(item.id, target_node_id)
          if (result) {
            return true
          }
        }
      }
      return false
    }

    this.sourceRules.push({
      message: this.translate('vk.registerNode.noLoop', '不可循环连线'),
      validate: (sourceNode, targetNode) => {
        if (!sourceNode || !targetNode) {
          return false
        }
        return !isLoop(sourceNode.id, targetNode.id)
      },
    })

    this.sourceRules.push({
      message: this.translate('vk.registerNode.activeAnchorOnly', '只允许从主动的锚点连出'),
      validate: (
        sourceNode,
        targetNode,
        sourceAnchor: AnchorConfig,
      ) => {
        return sourceAnchor.magnetRule === MagnetRule.active
      },
    })

    this.targetRules.push({
      message: this.translate('vk.registerNode.passiveAnchorOnly', '只允许连接到被动的锚点'),
      validate: (
        sourceNode,
        targetNode,
        sourceAnchor,
        targetAnchor: AnchorConfig,
      ) => {
        return targetAnchor.magnetRule === MagnetRule.passive
      },
    })

    this.sourceRules.push({
      message: this.translate('vk.registerNode.duplicateTarget', '不能重复连接到同一个目标节点'),
      validate: (
        sourceNode,
        targetNode,
        sourceAnchor: AnchorConfig,
        targetAnchor: AnchorConfig,
      ) => {
        if (!sourceNode || !targetNode) {
          return false
        }
        const edges = this.graphModel.edges
        return !edges.some((edge) => {
          return edge.sourceNodeId === sourceNode.id
            && edge.targetNodeId === targetNode.id
            && edge.sourceAnchorId === sourceAnchor.id
            && edge.targetAnchorId === targetAnchor.id
        })
      },
    })
  }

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
