<script lang="ts" setup>
import type { __VkRegister } from '@vunk-flow/components/register'
import { VkCollapse } from '@vunk-flow/components/collapse'
import { VkRegister } from '@vunk-flow/components/register'
import Copyable from '@/components/Copyable/index.vue'
import Icon from './icon.vue'

const getDefaultAnchor: __VkRegister.GetDefaultAnchor = function () {
  return []
}

const globalFields = [
  { label: '当前时间', value: 'time' },
  { label: '历史聊天记录', value: 'history_context' },
  { label: '对话 ID', value: 'chat_id' },
]
</script>

<template>
  <VkRegister
    type="start-node"
    :get-default-anchor="getDefaultAnchor"
    :stop-mousedown-class="['el-input']"
  >
    <template #default="{ properties }">
      <VkCollapse
        v-model:title="properties.title"
        plr-m
        w-300px
        :title-props="{
          prop: 'title',
          required: true,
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
            v-for="field in globalFields"
            :key="field.value"
            :label="field.label"
            :value="field.value"
            :format-copy-value="({ value }) => `{{ global.${value} }}`"
          ></Copyable>
        </div>
      </VkCollapse>
    </template>
  </VkRegister>
</template>
