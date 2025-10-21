import type { EventArgs, LogicFlow, Options } from '@logicflow/core'
import type { ReturnVoid } from '@vunk/shared'
import type { Emitter } from 'mitt'

export type DefaultOptions = Partial<Options.Common>

export interface LoadEvent {
  lf: LogicFlow
}

export type OnLoad = (e: LoadEvent) => ReturnVoid

export interface LogicFlowEvents {
  'node:click': EventArgs['node:click']
  'node:mousedown': EventArgs['node:mousedown']
  'blank:click': EventArgs['blank:click']
  'node:mouseup': EventArgs['node:mouseup']
  'node:move': any
  'node:mousemove': EventArgs['node:mousemove']
  'node:dragstart': EventArgs['node:dragstart']
  'edge:click': EventArgs['edge:click']
  'edge:delete': EventArgs['edge:delete']
  'edge:add': EventArgs['edge:add']
  'anchor:click': EventArgs['anchor:click']
  'graph:resize': EventArgs['graph:resize']
  'graph:transform': EventArgs['graph:transform']
  'graph:rendered': EventArgs['graph:rendered']
  'node:properties-change': EventArgs['node:properties-change']
}

export type LogicFlowEmitter = Emitter<LogicFlowEvents & {
  [key: string | symbol]: any
}>
