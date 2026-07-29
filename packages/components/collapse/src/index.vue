<script lang="tsx" setup>
import { ArrowRight } from '@element-plus/icons-vue'
import { VkDuplexCalc } from '@vunk/core/components/duplex-calc'
import { useModelComputed } from '@vunk/core/composables'
import { VkfEditableText } from '@vunk/form/components/editable-text'
import { VkAvatar } from '@vunk/plus/components/avatar'
import { ElCollapseTransition } from 'element-plus'
import { h } from 'vue'
import { props as dProps, emits } from './ctx'
import { initCollapse } from './use'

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

const { titleEditable } = initCollapse()


function expandRender () {
  return h(VkAvatar, {
    icon: ArrowRight,
    color: 'var(--vk-collapse-icon-color)',
    shape: 'square',
    class: {
      'vk-collapse-header__expand': true,
      'is-active': model.value,
    },
    onClick: () => {
      setTimeout(() => {
        model.value = !model.value
      })
    },
  })
}
</script>

<template>
  <VkDuplexCalc class="vk-collapse">
    <template #one>
      <div class="vk-collapse-header">
        <slot name="header" :expand-render="expandRender">
          <div class="vk-collapse-header__leading">
            <slot
              name="header__leading"
              :expand-render="expandRender"
            >
              <component
                :is="expandRender"
              ></component>
            </slot>
          </div>

          <div class="vk-collapse-header__title">
            <slot name="header__icon"></slot>
            <VkfEditableText
              v-model="title"
              v-model:editable="titleEditable"
              class="vk-collapse-header__title-text"
              v-bind="titleProps"
              :text-props="{
                placement: 'top',
                truncated: true,
              }"
            >
            </VkfEditableText>
          </div>

          <div class="vk-collapse-header__trailing">
            <slot
              name="header__trailing"
              :expand-render="expandRender"
            ></slot>
          </div>
        </slot>
      </div>
    </template>
    <template #two>
      <ElCollapseTransition>
        <div v-show="model" class="vk-collapse-content">
          <slot></slot>
        </div>
      </ElCollapseTransition>
      <slot name="footer"></slot>
    </template>
  </VkDuplexCalc>
</template>

<style>
.vk-collapse{
 background-color: var(--el-fill-color-blank);
}

.vk-collapse-header{
  display: grid;
  grid-template-columns: auto  1fr auto;
  align-items: center;
  justify-items: start;
}

.vk-collapse-header .el-form-item__content {
  flex-wrap: nowrap;
}

.vk-collapse-header .el-form-item {
  margin-bottom: 0;
}
.vk-collapse-header__expand {
  cursor: pointer;
  transition: transform 0.3s ease;
}
.vk-collapse-header__expand.is-active {
  transform:  rotate(90deg);
}
.vk-collapse-header__expand:hover {
  /* --vk-collapse-icon-bg: var(--el-color-primary-light-9); */
  --vk-collapse-icon-color: var(--el-color-primary);
  cursor: pointer;
}

.vk-collapse-header__leading {
  display: flex;
  align-items: center;
  justify-content: center;
}

.vk-collapse-header__title {
  overflow: hidden;
  font-weight: bold;
  display: flex;
  align-items: center;
}
.vk-collapse-header__title-text{
  flex: 1;
  overflow: hidden;
}

.vk-collapse-header__title > * + * {
  margin-inline-start: var(--gap-s, 4px);
}
</style>
