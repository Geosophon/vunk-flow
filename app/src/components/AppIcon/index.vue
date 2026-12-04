<script lang="ts" setup>
import { VkSvgIcon } from '@vunk/core'
import { ElIcon } from 'element-plus'
import { computed } from 'vue'

defineOptions({
  name: 'VkAppIcon',
  inheritAttrs: false,
})

const props = withDefaults(defineProps<{
  icon?: string
  /** 本地 svg sprite 的前缀，命中后走 `VkSvgIcon` */
  customPrefix?: string
  color?: string
  size?: string
}>(), {
  icon: '',
  customPrefix: 'icon-',
  color: undefined,
  size: undefined,
})

const isSprite = computed(() => props.icon.startsWith(props.customPrefix))

const isUrl = computed(() => {
  return /^https?:\/\//.test(props.icon)
    || props.icon.startsWith('data:image')
    || props.icon.startsWith('/')
})

/** `<el-icon><Plus /></el-icon>` 这种字符串写法，取出组件名 */
const elIconName = computed(() => {
  const match = /<el-icon><(.+?)\s*\/><\/el-icon>/.exec(props.icon)
  return match?.[1] ?? ''
})

const isSvgString = computed(() => props.icon.startsWith('<svg'))

const isNumberText = computed(() => /^\d/.test(props.icon))

/** 组件名字符串，如 `Plus` / `Document` */
const isComponentName = computed(() => {
  return /^[\u4E00-\u9FA5A-Za-z0-9\s]{2,20}$/.test(props.icon)
})

const iconStyle = computed(() => ({
  color: props.color,
  fontSize: props.size,
}))
</script>

<template>
  <VkSvgIcon
    v-if="isSprite"
    :icon-class="icon.replace(customPrefix, '')"
    :style="iconStyle"
    v-bind="$attrs"
  />
  <VkSvgIcon
    v-else-if="isUrl"
    :url="icon"
    :style="iconStyle"
    v-bind="$attrs"
  />
  <ElIcon v-else-if="elIconName" v-bind="$attrs">
    <component :is="elIconName.trim()" />
  </ElIcon>
  <ElIcon
    v-else-if="isSvgString"
    :color="color"
    :size="size"
    v-bind="$attrs"
  >
    <span class="vk-app-icon-svg__inner" v-html="icon" />
  </ElIcon>
  <span v-else-if="isNumberText" v-bind="$attrs">{{ icon }}</span>
  <ElIcon
    v-else-if="isComponentName"
    :color="color"
    :size="size"
    v-bind="$attrs"
  >
    <component :is="icon.trim()" />
  </ElIcon>
</template>

<style>
.vk-app-icon-svg__inner{
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
