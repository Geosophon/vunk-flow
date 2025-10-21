<script lang="ts" setup>
import type { LogicFlowEmitter } from './types'
import mitt from 'mitt'
import { onBeforeUnmount } from 'vue'
import { providerLogicFlowMitter, useLogicFlow } from './use'

const lf = useLogicFlow()
const emitter = mitt() as LogicFlowEmitter

lf.on('node:click', (args) => {
  emitter.emit('node:click', args)
})
lf.on('graph:transform', (args) => {
  emitter.emit('graph:transform', args)
})
lf.on('graph:resize', (args) => {
  emitter.emit('graph:resize', args)
})
lf.on('anchor:click', (args) => {
  emitter.emit('anchor:click', args)
})
lf.on('edge:click', (args) => {
  emitter.emit('edge:click', args)
})
lf.on('edge:add', (args) => {
  emitter.emit('edge:add', args)
})
lf.on('edge:delete', (args) => {
  emitter.emit('edge:delete', args)
})
lf.on('node:dragstart', (args) => {
  emitter.emit('node:dragstart', args)
})
lf.on('node:move', (args) => {
  emitter.emit('node:move', args)
})
lf.on('node:mouseup', (args) => {
  emitter.emit('node:mouseup', args)
})
lf.on('node:mousemove', (args) => {
  emitter.emit('node:mousemove', args)
})
lf.on('node:mousedown', (args) => {
  emitter.emit('node:mousedown', args)
})
lf.on('selection:changed', (args) => {
  emitter.emit('selection:changed', args)
})
lf.on('blank:click', (args) => {
  emitter.emit('blank:click', args)
})
lf.on('graph:rendered', (args) => {
  emitter.emit('graph:rendered', args)
})
lf.on('node:properties-change', (args) => {
  emitter.emit('node:properties-change', args)
})

onBeforeUnmount(() => {
  emitter.all.clear()
})

providerLogicFlowMitter(emitter)
</script>

<template>
  <slot></slot>
</template>
