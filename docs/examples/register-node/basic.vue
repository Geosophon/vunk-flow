<script lang="ts" setup>
import type LogicFlow from '@logicflow/core'
import type { __VkLogicFlow } from '@vunk-flow/components/logic-flow'
import type { __VkRegisterNode } from '@vunk-flow/components/register-node'
import type { __VkfForm } from '@vunk/form/components/form'
import type { FormItemRule } from 'element-plus'
import { VkLogicFlow } from '@vunk-flow/components/logic-flow'
import { VkRegisterNode } from '@vunk-flow/components/register-node'
import { setData } from '@vunk/core'
import { useDeferred } from '@vunk/core/composables'
import { VkfForm } from '@vunk/form/components/form'
import { nextTick, ref } from 'vue'

const flowOptions: __VkLogicFlow.DefaultOptions = {
  grid: true,
  textEdit: false,
}
const lfDef = useDeferred<LogicFlow>()
const handleLoad: __VkLogicFlow.OnLoad = async ({ lf }) => {
  await nextTick()
  lf.render({
    nodes: [
      {
        id: 'f7b10a00-bb5b-4f0f-9a7d-5f9eab6e29aa',
        type: 'custom-vue-node',
        x: 214,
        y: 135,
        properties: {
          title: 'Click Me',
          count: 0,
          test: {},
          width: 378.25,
          height: 196.15625,
        },
      },
    ],
    edges: [],
  })
  lfDef.resolve(lf)
}

const getDefaultAnchor: __VkRegisterNode.GetDefaultAnchor = function () {
  const { x, y, width } = this
  return [
    {
      x: x + width / 2,
      y,
    },
  ]
}

const formItems: __VkfForm.FormItem<any>[] = [
  {
    templateType: 'VkfCascader',
    label: 'Cascader',
    prop: ['test', 'cascader'],
    teleported: false,

    options: [
      {
        label: 'Option 1',
        value: 'option1',
        children: [
          {
            label: 'Option 1-1',
            value: 'option1-1',
          },
          {
            label: 'Option 1-2',
            value: 'option1-2',
          },
        ],
      },
      {
        label: 'Option 2',
        value: 'option2',
      },
    ],
    clearable: true,
    rules: [
      {
        required: true,
        message: 'Please select an option',

      } as FormItemRule,
    ],
  },
  {
    templateType: 'VkfInputNumber',
    label: 'Input Number',
    prop: 'count',
  },

]
const lines = ref(['1'])
</script>

<template>
  <div h-400px>
    <VkLogicFlow
      :default-options="flowOptions"
      @load="handleLoad"
    >
      <VkRegisterNode
        type="custom-vue-node"
        :get-default-anchor="getDefaultAnchor"
      >
        <template #default="{ properties, node }">
          <ElCard>
            <ElButton @click="() => console.log(node.properties)">
              Log  Node
            </ElButton>
            <ElButton
              @click="() => {
                lines.push(`${lines.length + 1} - ${node.properties.title}`)
              }"
            ></ElButton>

            <ElButton
              @click="() => console.log(lfDef.value.getGraphData())"
            >
              getGraphData
            </ElButton>
            <VkfForm
              :data="properties"
              :form-items="formItems"
              @set-data="setData(properties, $event)"
            ></VkfForm>

            <div v-for="item of lines" :key="item">
              {{ item }}
            </div>
          </ElCard>
        </template>
      </VkRegisterNode>
    </VkLogicFlow>
  </div>
</template>

<style>
.el-card.el-card {
  overflow: visible;
}
.vk-register-node-x.vk-register-node-x{
  overflow: visible;
}
</style>
