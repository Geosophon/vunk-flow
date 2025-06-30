<script lang="ts" setup>
import type { __VkLogicFlow } from '@vunk-flow/components/logic-flow'
import type { __VkRegister } from '@vunk-flow/components/register'
import { More } from '@element-plus/icons-vue'
import { VkCollapse } from '@vunk-flow/components/collapse'
import { VkLogicFlow } from '@vunk-flow/components/logic-flow'
import { VkRegister } from '@vunk-flow/components/register'
import { VkAvatar } from '@vunk/plus/components/avatar'
import { nextTick } from 'vue'

const flowOptions: __VkLogicFlow.DefaultOptions = {
  grid: true,
  textEdit: false,
}
const handleLoad: __VkLogicFlow.OnLoad = async ({ lf }) => {
  await nextTick()
  lf.render({
    nodes: [
      {
        type: 'custom-vue-node',
        x: 500,
        y: 200,
        properties: {
          title: '基础节点',
          count: 0,
        },
      },
    ],
    edges: [],
  })
}

const getDefaultAnchor: __VkRegister.GetDefaultAnchor = function () {
  const { x, y, width } = this
  return [
    {
      x: x + width / 2,
      y,
    },
  ]
}
</script>

<template>
  <div h-400px>
    <VkLogicFlow
      :default-options="flowOptions"
      @load="handleLoad"
    >
      <VkRegister
        type="custom-vue-node"
        :get-default-anchor="getDefaultAnchor"
        :stop-mousedown-class="['el-input']"
      >
        <template #default="{ node, properties }">
          <ElForm :model="node.properties">
            <VkCollapse
              v-model:title="properties.title" w-400px
              :title-props="{
                prop: 'title',
                required: true,
              }"
            >
              <template #header__leading="{ expandRender }">
                <el-avatar
                  draggable="false"
                  :size="30"
                  src="https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg"
                  ml-s
                />
                <component :is="expandRender"></component>
              </template>

              <template #header__trailing>
                <VkAvatar
                  :icon="More"
                ></VkAvatar>
              </template>
              <div h-400px></div>
            </VkCollapse>
          </ElForm>
        </template>
      </VkRegister>
    </VkLogicFlow>
  </div>
</template>
