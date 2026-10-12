<script lang="ts" setup>
import type { __VkRegisterNode } from '@vunk-flow/components/register-node'
import type { StartNodeProperties } from './types'
import { VkCollapse } from '@vunk-flow/components/collapse'
import { MagnetRule, VkRegisterNode } from '@vunk-flow/components/register-node'
import Copyable from '@/components/Copyable/index.vue'
import { name } from './const'
import Icon from './icon.vue'

defineOptions({
  name,
})

const getDefaultAnchor: __VkRegisterNode.GetDefaultAnchor = function () {
  const { x, y, width, id } = this
  const endIsLeft = this.isRtl

  return [
    {
      id: `${id}-end`,
      x: endIsLeft ? x - width / 2 : x + width / 2,
      y,
      magnetRule: MagnetRule.active,

    },
  ]
}

const _p = (v: StartNodeProperties) => v
</script>

<template>
  <VkRegisterNode
    :type="name"
    :get-default-anchor="getDefaultAnchor"
    :stop-mousedown-class="['el-input']"
  >
    <template #default="{ properties }">
      <VkCollapse
        v-model="properties.showNode"
        v-model:title="properties.stepName"
        plr-m
        w-300px
        :title-props="{
          prop: 'stepName',
          required: true,
          readonly: true,
        }"
      >
        <template #header__leading="{ expandRender }">
          <Icon />
          <component :is="expandRender"></component>
        </template>

        <h5 class="title-decoration-1" mtb-m>
          全局变量
        </h5>

        <div sub-mt-s mb-m>
          <Copyable
            v-for="field in properties.config.globalFields"
            :key="field.value"
            :label="field.label"
            :value="field.value"
            :format-copy-value="({ value }) => `{{ global.${value} }}`"
          ></Copyable>
        </div>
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
    </template>
  </VkRegisterNode>
</template>
