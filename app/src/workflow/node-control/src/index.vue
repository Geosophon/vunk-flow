<script setup lang="ts">
import type { NormalObject } from '@vunk/shared'
import { useLogicFlow } from '@vunk-flow/composables'

const lf = useLogicFlow()
function zoomIn () {
  lf.zoom(true, [0, 0])
}
function zoomOut () {
  lf.zoom(false, [0, 0])
}
function fitView () {
  lf.resetZoom()
  lf.resetTranslate()
  lf.fitView()
}
function layout () {
  (lf.extension.dagre as NormalObject).layout()
}
function retract () {
  lf.graphModel.nodes.forEach((element) => {
    element.setProperty('showNode', false)
  })
}
function extend () {
  lf.graphModel.nodes.forEach((element) => {
    element.setProperty('showNode', true)
  })
}
</script>

<template>
  <el-card shadow="always" class="workflow-control">
    <el-button link @click="zoomOut">
      <el-tooltip
        class="box-item"
        effect="dark"
        content="缩小"
        placement="top"
      >
        <el-icon :size="16" title="缩小">
          <ZoomOut />
        </el-icon>
      </el-tooltip>
    </el-button>
    <el-button link @click="zoomIn">
      <el-tooltip
        class="box-item"
        effect="dark"
        content="放大"
        placement="top"
      >
        <el-icon :size="16" title="放大">
          <ZoomIn />
        </el-icon>
      </el-tooltip>
    </el-button>
    <el-button link @click="fitView">
      <el-tooltip
        class="box-item"
        effect="dark"
        content="适应"
        placement="top"
      >
        <AppIcon
          icon-name="app-fitview"
          title="适应"
        ></AppIcon>
      </el-tooltip>
    </el-button>
    <el-divider direction="vertical" />
    <el-button link @click="retract">
      <el-tooltip
        class="box-item"
        effect="dark"
        content="收起全部节点"
        placement="top"
      >
        1
      </el-tooltip>
    </el-button>
    <el-button link @click="extend">
      <el-tooltip
        class="box-item"
        effect="dark"
        content="展开全部节点"
        placement="top"
      >
        2
      </el-tooltip>
    </el-button>
    <el-button link @click="layout">
      <el-tooltip
        class="box-item"
        effect="dark"
        content="一键布局"
        placement="top"
      >
        3
      </el-tooltip>
    </el-button>

    <slot name="after"></slot>
  </el-card>
</template>

<style>
.workflow-control {
  --el-card-padding: var(--gap-s);

  position: absolute;
  bottom: 24px;
  left: 24px;
  z-index: 2;
}
</style>
