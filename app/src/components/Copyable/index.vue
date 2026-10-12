<script lang="ts" setup>
import type { PropType } from 'vue'
import { CopyDocument } from '@element-plus/icons-vue'
import { useClipboard } from '@vueuse/core'
import VkAvatar from '@vunk/plus/components/avatar'
import { ElMessage } from 'element-plus'
import { watch } from 'vue'

defineProps({
  label: {
    type: String,
    required: true,
  },
  value: {
    type: [String, Number],
    required: true,
  },

  formatCopyValue: {
    type: Function as PropType<
      (e: { label: string, value: any }) => string
    >,
    default: ({ value }: { value: string }) => `${value}`,
  },
})
const wrapperValue = (v: any) => `{${v}}`
const { copy, copied } = useClipboard({ legacy: true })

watch(copied, (val) => {
  if (val) {
    ElMessage({
      message: '复制成功',
      type: 'success',
    })
  }
})
</script>

<template>
  <div
    sk-flex="row-between-center" class="comp-copyable"

    bg-fill-light
    plr-m
    ptb-s
  >
    <span>{{ label }} {{ wrapperValue(value) }}</span>

    <el-tooltip
      effect="dark"
      content="复制参数"
      placement="top"
    >
      <el-button
        class="comp-copyable__button"
        link
        @click="copy(
          formatCopyValue({ label, value }),
        )"
      >
        <VkAvatar
          :size="24"
          :icon="CopyDocument"
        ></VkAvatar>
      </el-button>
    </el-tooltip>
  </div>
</template>

<style>
.comp-copyable__button {
  visibility: hidden;
  opacity: 0.5;
  transition: opacity 0.8s ease-in-out;
}
.comp-copyable:hover .comp-copyable__button{
  visibility: visible;
  opacity: 1;
}
</style>
