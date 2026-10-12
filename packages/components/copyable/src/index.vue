<script lang="ts" setup>
import { CopyDocument, QuestionFilled } from '@element-plus/icons-vue'
import { useClipboard } from '@vueuse/core'
import { useLocale } from '@vunk-flow/composables/element-plus'
import VkAvatar from '@vunk/plus/components/avatar'
import { ElButton, ElMessage, ElTooltip } from 'element-plus'
import { watch } from 'vue'
import { props as dProps } from './ctx'

defineProps(dProps)
const wrapperValue = v => `{${v}}`
const { copy, copied } = useClipboard({ legacy: true })
const { tr } = useLocale()

watch(copied, (val) => {
  if (val) {
    ElMessage({
      message: tr('vk.copyable.copySuccess', '复制成功'),
      type: 'success',
    })
  }
})
</script>

<template>
  <div
    class="vk-copyable"
  >
    <span>{{ label }} {{ wrapperValue(value) }}</span>

    <span>

      <ElTooltip
        effect="dark"
        placement="top"
      >
        <template #content>
          <div>
            <strong>{{ tr('vk.common.type', '类型') }}: </strong>{{ type }}
            <br />
            <strong>{{ tr('vk.common.description', '描述') }}: </strong>{{ description || '-' }}
          </div>

        </template>

        <ElButton
          class="vk-copyable__button"
          link
        >
          <VkAvatar
            :size="24"
            :icon="QuestionFilled"
          ></VkAvatar>
        </ElButton>
      </ElTooltip>

      <ElTooltip
        effect="dark"
        :content="tr('vk.copyable.copyParam', '复制参数')"
        placement="top"
      >
        <ElButton
          class="vk-copyable__button"
          link
          @click="copy(
            formatCopyValue({ label, value }),
          )"
        >
          <VkAvatar
            :size="24"
            :icon="CopyDocument"
          ></VkAvatar>
        </ElButton>
      </ElTooltip>
    </span>
  </div>
</template>

<style>
.vk-copyable {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: var(--gap-s) var(--gap-m);
  background-color: var(--el-fill-color-light);
}
.vk-copyable__button {
  visibility: hidden;
  opacity: 0.5;
  transition: opacity 0.8s ease-in-out;
}
.vk-copyable:hover .vk-copyable__button{
  visibility: visible;
  opacity: 1;
}
</style>
