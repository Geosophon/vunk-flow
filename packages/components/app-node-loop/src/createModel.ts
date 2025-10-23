import type LogicFlow from '@logicflow/core'
import type { NormalObject } from '@vunk/shared'
import { RegisterNodeModel } from '@vunk-flow/components/register-node'

export function createModel (): typeof RegisterNodeModel {
  return class RegisterNodeMaxKbModel extends RegisterNodeModel {
    initNodeData (data: LogicFlow.NodeConfig): void {
      super.initNodeData(data)

      const filterNodes = this.graphModel.nodes.filter(v => v.type === this.type)

      if (filterNodes.length) {
        this.getNodesName(filterNodes.length)
      }
    }

    getNodesName (num: number) {
      const number = num
      const props = this.getProperties() as NormalObject
      const name = props.stepName + number

      if (!this.graphModel.nodes?.some(node => node.properties.stepName === name.trim())) {
        // props.model.properties.stepName = name
        this.setProperty('stepName', name)
      }
      else {
        this.getNodesName(number + 1)
      }
    }
  }
}
