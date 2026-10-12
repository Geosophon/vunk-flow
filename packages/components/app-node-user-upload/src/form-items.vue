<script lang="ts" setup>
import type { __VkAppFormTemplates } from '@vunk-flow/components/app-form-templates'
import type { NodeProperties } from './types'
import { useNodeModel, useNodeProperties } from '@vunk-flow/composables'
import { useLocale } from '@vunk-flow/composables/element-plus'
import { FieldType } from '@vunk-flow/shared'
import { VkfFormItemRenderer } from '@vunk/form/components/form-item-renderer'
import { computed, nextTick } from 'vue'
import { createSourceTypeMap, createSourceTypeOptions } from './static-source-type'

type FormItem = __VkAppFormTemplates.FormItem<keyof NodeProperties>

const properties = useNodeProperties() as NodeProperties
const node = useNodeModel()
const { tr } = useLocale()
const sourceTypeMap = computed(() => createSourceTypeMap(tr))

const formItems = computed<FormItem[]>(() => [
  {
    prop: 'source_type',
    label: tr('vk.appNodeUserUpload.uploadType', '上传类型'),
    templateType: 'VkfRadio',
    options: createSourceTypeOptions(tr).map((item) => {
      return {
        label: item.label,
        value: item.value,
      }
    }),
    type: 'radio' as never,
    defaultModelValue: 'document',
    onChange: setOutput,
  },

  {
    prop: 'accept',
    label: tr('vk.appNodeUserUpload.accept', '可接受的文件类型'),
    templateType: 'VkfInputTag',
    templateIf: 'return data.source_type !== "webpage"',
    formItemTip: tr('vk.appNodeUserUpload.acceptTip', '使用回车键分隔多种类型，留空表示接受所有类型'),
  },

  {
    prop: 'file_size_limit',
    label: tr('vk.appNodeUserUpload.fileSizeLimit', '文件大小限制'),
    templateType: 'VkfInputNumber',
    templateIf: 'return data.source_type !== "webpage"',
    unit: 'MB',
  },

  {
    prop: 'allow_archive_upload',
    label: tr('vk.appNodeUserUpload.allowArchiveUpload', '允许压缩包上传'),
    templateType: 'VkfSwitch',
    templateIf: 'return data.source_type !== "webpage"',
    onChange: setOutput,
  },

])

function setOutput () {
  const media = sourceTypeMap.value[properties.source_type]
  const fields = [...media.fields]
  const dynamicField = media.dynamicFields?.(properties) || []
  fields.push(...dynamicField)
  properties.output = fields
  node.setProperties(properties)
}
</script>

<template>
  <VkfFormItemRenderer
    :source="formItems"
  ></VkfFormItemRenderer>
</template>
