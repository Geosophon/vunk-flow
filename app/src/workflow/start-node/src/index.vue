<script lang="ts" setup>
import type { __VkRegister } from '@vunk-flow/components/register'
import { VkCollapse } from '@vunk-flow/components/collapse'
import { MagnetRule, VkRegister } from '@vunk-flow/components/register'
import Copyable from '@/components/Copyable/index.vue'
import Icon from './icon.vue'
import { StartNodeProperties } from './types'
import { name } from './const'

defineOptions({
  name
})

const getDefaultAnchor: __VkRegister.GetDefaultAnchor = function () {
  const { x, y, width, id } = this
  
  return [
    {
      id: `${id}-right`,
      x: x + width / 2,
      y,
      magnetRule: MagnetRule.active,
      
    }
  ]
}

const _p = (v: StartNodeProperties) =>  v

</script>

<template>
  <VkRegister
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

  </VkRegister>
</template>
