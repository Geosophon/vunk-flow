import type LogicFlow from '@logicflow/core'
import type { NormalObject } from '@vunk/shared'
import { RegisterNodeModel } from '@vunk-flow/components/register-node'
import { defaultProperties } from './const'

export function createModel (): typeof RegisterNodeModel {
  return class RegisterNodeMaxKbModel extends RegisterNodeModel {
    initNodeData (data: LogicFlow.NodeConfig): void {
      super.initNodeData(data)

      const filterNodes = this.graphModel.nodes.filter(v => v.type === this.type)

      if (filterNodes.length) {
        this.getNodesName(filterNodes.length)
      }
    }

    parserLabel (label?: unknown): [string, number] {
      const normalizedLabel = typeof label === 'string' && label.trim()
        ? label
        : defaultProperties.label
      let currentName = [normalizedLabel, 0] as [string, number]
      // 使用正则分割 props.label 用数组 [name, number] 形式存储
      const reg = /(.*?)(\d+)$/
      const match = normalizedLabel.match(reg)
      if (match) {
        currentName = [match[1], Number.parseInt(match[2])]
      }
      return currentName
    }

    getNodesName (num: number) {
      const number = num
      const props = this.getProperties() as NormalObject
      const name = this.parserLabel(props.label)[0] + number

      if (!this.graphModel.nodes?.some(node => node.properties?.label === name.trim())) {
        // props.model.properties.stepName = name
        this.setProperty('label', name)
      }
      else {
        this.getNodesName(number + 1)
      }
    }
  }
}
