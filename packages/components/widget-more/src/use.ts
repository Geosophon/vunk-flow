import type LogicFlow from '@logicflow/core'
import { tryCollapse } from '@vunk-flow/components/collapse'
import { useNodeModel } from '@vunk-flow/composables'
import { useLocale } from '@vunk-flow/composables/element-plus'
import { ElMessageBox } from 'element-plus'

export function useCopyNode () {
  const nodeModel = useNodeModel()
  const { tr } = useLocale()

  const copyNode = (): LogicFlow.NodeData | null => {
    const cloneNode = nodeModel.graphModel.cloneNode(nodeModel.id)
    if (!cloneNode) {
      console.warn(tr('vk.widgetMore.cloneFailed', '克隆节点失败'))
      return null
    }
    nodeModel.graphModel.toFront(cloneNode.id)
    return cloneNode
  }

  return { copyNode }
}

export function useDeleteNode () {
  const nodeModel = useNodeModel()
  const { tr } = useLocale()

  const deleteNode = (): string => {
    const id = nodeModel.id
    nodeModel.graphModel.deleteNode(id)
    return id
  }

  const confirmDeleteNode = (): Promise<string | null> => {
    return ElMessageBox.confirm(
      tr('vk.widgetMore.deleteConfirm', '确认删除该节点吗？'),
      tr('el.messagebox.title', '提示'),
      {
        confirmButtonText: tr('el.messagebox.confirm', '确定'),
        cancelButtonText: tr('el.messagebox.cancel', '取消'),
        type: 'warning',
      },
    ).then(() => deleteNode()).catch(() => {
      console.warn(tr('vk.widgetMore.deleteCancelled', '删除操作已取消'))
      return null
    })
  }

  return { deleteNode, confirmDeleteNode }
}

export function useRenameNode () {
  const collapseCtx = tryCollapse()

  const renamable = !!collapseCtx

  const renameNode = () => {
    collapseCtx?.renameTitle()
  }

  return { renamable, renameNode }
}
