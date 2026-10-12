<script lang="tsx" setup>
import { More } from '@element-plus/icons-vue'
import { useLocale } from '@vunk-flow/composables/element-plus'
import { VkAvatar } from '@vunk/plus/components/avatar'
import { ElDropdown, ElDropdownItem, ElDropdownMenu, ElText } from 'element-plus'
import {
  //  props as dProps,
  emits,
} from './ctx'
import { useCopyNode, useDeleteNode, useRenameNode } from './use'

defineOptions({
  name: 'VkWidgetMore',
})

// const props = defineProps(dProps)
const emit = defineEmits(emits)
const { tr } = useLocale()
const { copyNode } = useCopyNode()
const { confirmDeleteNode } = useDeleteNode()
const { renamable, renameNode } = useRenameNode()

function handleCommand (command: string) {
  if (command === 'rename') {
    renameNode()
    emit('rename')
  }
  else if (command === 'copy') {
    const cloneNode = copyNode()
    if (cloneNode) {
      emit('copy', cloneNode)
    }
  }
  else if (command === 'delete') {
    confirmDeleteNode().then((id) => {
      if (id) {
        emit('delete', id)
      }
    })
  }
}
</script>

<template>
  <ElDropdown
    trigger="click"
    @command="handleCommand"
  >
    <VkAvatar
      :icon="More"
      class="vk-widget-more"
    />
    <template #dropdown>
      <ElDropdownMenu>
        <ElDropdownItem
          v-if="renamable"
          command="rename"
        >
          <ElText>
            {{ tr('vk.common.rename', '重命名') }}
          </ElText>
        </ElDropdownItem>
        <ElDropdownItem
          command="copy"
        >
          <ElText>
            {{ tr('vk.common.copy', '复制') }}
          </ElText>
        </ElDropdownItem>
        <ElDropdownItem
          command="delete"
        >
          <ElText type="danger">
            {{ tr('vk.common.delete', '删除') }}
          </ElText>
        </ElDropdownItem>
      </ElDropdownMenu>
    </template>
  </ElDropdown>
</template>

<style>
.vk-widget-more{
  cursor: pointer;
}
</style>
