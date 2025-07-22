<script lang="ts" setup>
import type { __VkLogicFlow } from '@vunk-flow/components/logic-flow'
import type { __VkRegisterNode } from '@vunk-flow/components/register-node'
import type { __VkfForm } from '@vunk/form/components/form'
import type { FormItemRule } from 'element-plus'
import { VkLogicFlow } from '@vunk-flow/components/logic-flow'
import { VkRegisterNode } from '@vunk-flow/components/register-node'
import { setData } from '@vunk/core'
import { VkfForm } from '@vunk/form/components/form'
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
          title: 'Click Me',
          count: 0,
        },
      },
    ],
    edges: [],
  })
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
            <VkfForm
              :data="properties"
              :form-items="formItems"
              @set-data="setData(properties, $event)"
            ></VkfForm>
          </ElCard>
        </template>
      </VkRegisterNode>
    </VkLogicFlow>
  </div>
</template>
