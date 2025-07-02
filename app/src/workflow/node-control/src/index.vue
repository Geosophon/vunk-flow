<script setup lang="ts">
import type { NormalObject } from '@vunk/shared'
import { CirclePlus } from '@element-plus/icons-vue'
import { useLogicFlow } from '@vunk-flow/composables'
import { VkContractIcon } from '@vunk-flow/icons/contract'
import { VkExtendIcon } from '@vunk-flow/icons/extend'
import { VkFitviewIcon } from '@vunk-flow/icons/fitview'
import { VkMagicwandIcon } from '@vunk-flow/icons/magicwand'
import { NodeMenu } from '@/workflow/node-menu'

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
        effect="dark"
        content="缩小"
        placement="top"
      >
        <el-icon :size="16">
          <ZoomOut />
        </el-icon>
      </el-tooltip>
    </el-button>
    <el-button link @click="zoomIn">
      <el-tooltip
        effect="dark"
        content="放大"
        placement="top"
      >
        <el-icon :size="16">
          <ZoomIn />
        </el-icon>
      </el-tooltip>
    </el-button>
    <el-button link @click="fitView">
      <el-tooltip
        effect="dark"
        content="适应"
        placement="top"
      >
        <VkFitviewIcon></VkFitviewIcon>
      </el-tooltip>
    </el-button>
    <el-divider direction="vertical" />
    <el-button link @click="retract">
      <el-tooltip
        effect="dark"
        content="收起全部节点"
        placement="top"
      >
        <VkContractIcon />
      </el-tooltip>
    </el-button>
    <el-button link @click="extend">
      <el-tooltip
        class="box-item"
        effect="dark"
        content="展开全部节点"
        placement="top"
      >
        <VkExtendIcon></VkExtendIcon>
      </el-tooltip>
    </el-button>

    <el-button link @click="layout">
      <el-tooltip
        class="box-item"
        effect="dark"
        content="一键布局"
        placement="top"
      >
        <VkMagicwandIcon />
      </el-tooltip>
    </el-button>

    <el-divider direction="vertical" />
    <el-dropdown class="el-button is-link" trigger="click">
      <ElButton
        link
        :style="{ padding: '0' }"
      >
        <el-icon :size="16">
          <CirclePlus />
        </el-icon>
      </ElButton>
      <template #dropdown>
        <NodeMenu />
      </template>
    </el-dropdown>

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
