<script lang="ts" setup>
import type { RegisterNodeModel } from './Model'
import { anchorSegmentInjectKey } from '@vunk-flow/components/anchor-segment'
import { useNodeModel } from '@vunk-flow/composables'
import { inject } from 'vue'

const anchorSegmentRendererContext = inject(anchorSegmentInjectKey, null)
const node = useNodeModel()

if (anchorSegmentRendererContext) {
  (node as RegisterNodeModel).anchorsContext = anchorSegmentRendererContext
}
</script>

<template>
  <slot></slot>
</template>
