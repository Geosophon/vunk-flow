<script lang="tsx" setup>
import { ArrowRight } from '@element-plus/icons-vue'
import { VkDuplexCalc } from '@vunk/core/components/duplex-calc'
import { useModelComputed } from '@vunk/core/composables'
import { VkfEditableText } from '@vunk/form/components/editable-text'
import { VkAvatar } from '@vunk/plus/components/avatar'
import { ElCollapseTransition } from 'element-plus'
import { h } from 'vue'
import { props as dProps, emits } from './ctx'

defineOptions({
  name: 'VkCollapse',
})
const props = defineProps(dProps)
const emit = defineEmits(emits)

const model = useModelComputed({
  key: 'modelValue',
  default: true,
}, props, emit)

const title = useModelComputed({
  key: 'title',
  default: '',
}, props, emit)

function expandRender () {
  return h(VkAvatar, {
    icon: ArrowRight,
    color: 'var(--vk-collapse-icon-color)',
    shape: 'square',
    class: {
      'vk-collapse__icon': true,
      'is-active': model.value,
    },
    onClick: () => {
      model.value = !model.value
    },
  })
}
</script>

<template>
  <VkDuplexCalc class="vk-collapse">
    <template #one>
      <div class="vk-collapse-header">
        <slot name="header" :expand-render="expandRender">
          <component
            :is="expandRender"
          ></component>
          <VkfEditableText
            v-model="title"
            v-bind="titleProps"
          ></VkfEditableText>
        </slot>
      </div>
    </template>
    <template #two>
      <ElCollapseTransition>
        <div v-show="model">
          <slot></slot>
        </div>
      </ElCollapseTransition>
    </template>
  </VkDuplexCalc>
</template>

<style>
.vk-collapse{
 background-color: var(--el-fill-color-blank);
}
.vk-collapse-header{
  display: flex;
  align-items: center;
}
.vk-collapse-header .el-form-item {
  margin-bottom: 0;
}

.vk-collapse__icon {
  cursor: pointer;
}
.vk-collapse__icon.is-active {
  transform:  rotate(90deg);
}
.vk-collapse__icon:hover {
  /* --vk-collapse-icon-bg: var(--el-color-primary-light-9); */
  --vk-collapse-icon-color: var(--el-color-primary);
  cursor: pointer;
}
</style>
