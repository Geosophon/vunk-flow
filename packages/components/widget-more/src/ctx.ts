import type LogicFlow from '@logicflow/core'

export const props = {

}

export const emits = {
  copy: (e: LogicFlow.NodeData) => e,
  delete: (_id: string) => true,
  rename: () => true,
}
