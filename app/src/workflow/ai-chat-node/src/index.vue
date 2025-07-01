<script lang="ts" setup>
import type { __VkRegister } from '@vunk-flow/components/register'
import { VkCollapse } from '@vunk-flow/components/collapse'
import { MagnetRule, VkRegister } from '@vunk-flow/components/register'
import Icon from './icon.vue'
import { name } from './const'
import Copyable  from '@/components/Copyable/index.vue'

defineOptions({
  name,
})


const getDefaultAnchor: __VkRegister.GetDefaultAnchor = function () {
 const { x, y, width, id } = this
  
  return [
    {
      id: `${id}-left`,
      x: x - width / 2,
      y,
      magnetRule: MagnetRule.passive,
      edgeAddable: false
    },
    {
      id: `${id}-right`,
      x: x + width / 2,
      y,
      magnetRule: MagnetRule.active,
    }
  ]
}


</script>

<template>
  <VkRegister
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
            readonly: true,
          }"
        >
          <template #header__leading="{ expandRender }">
            <Icon />
            <component :is="expandRender"></component>
          </template>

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
  </VkRegister>
</template>
