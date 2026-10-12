<script lang="ts" setup>
import type { __VkNodeSegment } from '@vunk-flow/components/node-segment'
import type { __VkRegisterNode } from '@vunk-flow/components/register-node'
import type { __VkfForm } from '@vunk/form'
import { VkCollapse } from '@vunk-flow/components/collapse'
import { VkNodeDefault } from '@vunk-flow/components/node-default'
import { VkNodeSegment } from '@vunk-flow/components/node-segment'
import { MagnetRule } from '@vunk-flow/components/register-node'
import { VkfForm } from '@vunk/form'
import { defineAsyncComponent } from 'vue'
import Copyable from '@/components/Copyable/index.vue'
import { defaultNodeProperties, description, name } from './const'
import Icon from './icon.vue'

defineOptions({
  name,
})

const NodeMenu = defineAsyncComponent(() => import('@/workflow/node-menu'))

const getDefaultAnchor: __VkRegisterNode.GetDefaultAnchor = function () {
  const { x, y, width, id } = this
  const startIsLeft = !this.isRtl

  return [
    {
      id: `${id}-start`,
      x: startIsLeft ? x - width / 2 : x + width / 2,
      y,

      magnetRule: MagnetRule.passive,
      edgeAddable: false,
    },
    {
      id: `${id}-end`,
      x: startIsLeft ? x + width / 2 : x - width / 2,
      y,
      magnetRule: MagnetRule.active,
    },
  ]
}

const nodeSegmentAttrs: __VkNodeSegment.NodeSegmentAttrs = {
  label: defaultNodeProperties.stepName,
  value: name,
  description,
}

const formItems: __VkfForm.FormItem<any>[] = [

  {
    templateType: 'VkfInput',
    label: '系统角色',
    prop: ['node_data', 'system'],
    rows: 3,
    type: 'textarea',
  },

  { // prompt
    templateType: 'VkfInput',
    prop: ['node_data', 'prompt'],
    type: 'textarea',
    rows: 5,
    rules: [
      {
        required: true,
        trigger: 'blur',
      },
    ],

  },

  {
    templateType: 'VkfInputNumber',
    label: 'views.application.applicationForm.form.historyRecord.label',
    prop: ['node_data', 'dialogue_number'],
    min: 0,
    valueOnClear: 0,
    step: 1,
    stepStrictly: true,
    class: 'mb-0',
  },

  {
    templateType: 'VkfRadio',
    prop: ['node_data', 'dialogue_type'],
    options: [
      {
        label: 'views.applicationWorkflow.node',
        value: 'NODE',
      },
      {
        label: 'views.applicationWorkflow.workflow',
        value: 'WORKFLOW',
      },
    ],
  },

  {
    templateType: 'VkfSwitch',
    label: 'MCP',
    prop: ['node_data', 'mcp_enable'],
    labelPosition: 'left',
    class: 'w-full sk-flex-row-between',
  },

  {
    templateType: 'VkfInput',
    label: 'MCP 服务器',
    prop: ['node_data', 'mcp_servers'],
    type: 'textarea',
    placeholder: `{
        "math": {
          "url": "your_server",
          "transport": "sse"
        }
      }
    `,
    rows: 3,
    required: true,
    templateIf: 'return data.node_data?.mcp_enable',
  },

  {
    templateType: 'VkfSwitch',
    prop: ['node_data', 'is_result'],
    label: '返回内容',
    class: 'w-full sk-flex-row-between',
    labelPosition: 'left',
  },

]
</script>

<template>
  <VkNodeDefault
    :type="name"
    :get-default-anchor="getDefaultAnchor"
    :stop-mousedown-class="['el-input']"
  >
    <template #default="{ node, properties }">
      <ElForm :model="node.properties">
        <VkCollapse
          v-model="properties.showNode"
          v-model:title="properties.stepName" plr-m
          w-400px
          :title-props="{
            prop: 'title',
            required: true,
          }"
        >
          <template #header__leading="{ expandRender }">
            <Icon />
            <component :is="expandRender"></component>
          </template>

          <VkfForm
            :form-items="formItems"
            label-position="top"
          >
          </VkfForm>

          <template #footer>
            <h5 class="title-decoration-1" mtb-m>
              输出参数
            </h5>
            <div sub-mt-s mb-m>
              <Copyable
                v-for="field in properties.config.fields"
                :key="field.value"
                :label="field.label"
                :value="field.value"
                :format-copy-value="({ value }) => `{{ ${properties.stepName}.${value} }}`"
              ></Copyable>
            </div>
          </template>
        </VkCollapse>
      </ElForm>
    </template>
    <template #anchor_pane>
      <NodeMenu />
    </template>
  </VkNodeDefault>

  <VkNodeSegment v-bind="nodeSegmentAttrs">
    <template #icon>
      <Icon :size="32" />
    </template>
  </VkNodeSegment>
</template>
