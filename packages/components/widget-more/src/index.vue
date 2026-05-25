<script lang="tsx" setup>
import { More } from '@element-plus/icons-vue'
import { useNodeModel } from '@vunk-flow/composables'
import { useLocale } from '@vunk-flow/composables/element-plus'
import { VkAvatar } from '@vunk/plus/components/avatar'
import { ElDropdown, ElDropdownItem, ElDropdownMenu, ElMessageBox, ElText } from 'element-plus'
import {
  //  props as dProps,
  emits,
} from './ctx'

defineOptions({
  name: 'VkWidgetMore',
})

// const props = defineProps(dProps)
const emit = defineEmits(emits)
const nodeModel = useNodeModel()
const { tr } = useLocale()
function copyNode () {
  const cloneNode = nodeModel.graphModel.cloneNode(nodeModel.id)
  if (!cloneNode) {
    console.warn(tr('vk.widgetMore.cloneFailed', '克隆节点失败'))
    return
  }
  nodeModel.graphModel.toFront(cloneNode.id)
  emit('copy', cloneNode)
}

function deleteNode () {
  nodeModel.graphModel.deleteNode(nodeModel.id)
  emit('delete', nodeModel.id)
}

function handleCommand (command: string) {
  if (command === 'copy') {
    copyNode()
  }
  else if (command === 'delete') {
    ElMessageBox.confirm(
      tr('vk.widgetMore.deleteConfirm', '确认删除该节点吗？'),
      tr('el.messagebox.title', '提示'),
      {
        confirmButtonText: tr('el.messagebox.confirm', '确定'),
        cancelButtonText: tr('el.messagebox.cancel', '取消'),
        type: 'warning',
      },
    ).then(deleteNode).catch(() => {
      console.warn(tr('vk.widgetMore.deleteCancelled', '删除操作已取消'))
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
