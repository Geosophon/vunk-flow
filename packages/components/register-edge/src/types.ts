import type { BaseEdgeModel, GraphModel } from '@logicflow/core'

export interface RegisterEdgeModel extends BaseEdgeModel {
  updatePathByAnchor: () => void
  setLabelSize: (width: number, height: number) => void
  labelWidth: number
  labelHeight: number
}

export interface RegisterEdgeComponentProps {
  graph: GraphModel
  node: RegisterEdgeModel
}
