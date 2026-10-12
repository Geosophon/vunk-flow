<script lang="tsx" setup>
import { FullScreen } from '@element-plus/icons-vue'
import { _VkfInputCtx, VkfInput } from '@vunk/form/components/input'
import { VkAvatar } from '@vunk/plus/components/avatar'
import { VkMonacoEditor } from '@vunk/plus/components/monaco-editor'
import { ElDialog } from 'element-plus'
import { ref } from 'vue'
import { props as dProps, emits } from './ctx'

defineOptions({
  name: 'VkAppInput',
  inheritAttrs: false,
})

const props = defineProps(dProps)
const emit = defineEmits(emits)

const coreProps = _VkfInputCtx.createBindProps(props)
const coreEmits = _VkfInputCtx.createOnEmits(emit)

const dialog = ref(false)

function afterRender () {
  return (
    props.type === 'textarea' && (
      <VkAvatar
        class="vk-app-input-expand"
        icon={FullScreen}
        {...{
          onClick: () => {
            dialog.value = true
          },
        }}
      >
      </VkAvatar>
    )
  )
}
</script>

<template>
  <VkfInput
    class="vk-app-input"
    v-bind="{
      ...coreProps,
      ...$attrs,
    }"
    :form-item-slots="{
      after: afterRender,
      ...props.formItemSlots,
    }"
    v-on="coreEmits"
  >
  </VkfInput>

  <ElDialog
    v-if="props.type === 'textarea'"
    v-model="dialog"
    :title="props.label"
    append-to-body
    :fullscreen="true"
    class="vk-app-input-dialog"
  >
    <VkMonacoEditor
      class="vk-app-input-editor"
      :model-value="modelValue"
      :default-options="{
        language: 'markdown',
      }"
      @update:model-value="$emit('update:modelValue', $event)"
    ></VkMonacoEditor>
  </ElDialog>
</template>

<style>
.vk-app-input > .el-form-item__content{
  position: relative;
}
.vk-app-input-expand{
  position: absolute;
  right: 0;
  top: 0;
  --el-avatar-size: 1.75em;
  opacity: 0.5;
  display: none;
}
.vk-app-input-expand:hover{
  cursor: pointer;
  opacity: 1;
  --color: var(--el-color-primary);
}
.vk-app-input > .el-form-item__content:hover .vk-app-input-expand{
  display: block;
}

.vk-app-input-dialog.is-fullscreen{
  display: flex;
  flex-direction: column;
}
.vk-app-input-dialog.is-fullscreen .el-dialog__body {
  flex: 1;

}
</style>
