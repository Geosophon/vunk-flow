import type { NodeProperties } from './types'
import { type Field, FieldType } from '@vunk-flow/shared'

export enum SourceType {
  Document = 'document',
  Webpage = 'webpage',
}

export interface SourceTypeMedia {
  label: string
  value: SourceType
  // 字段
  fields: Field[]
  dynamicFields?: (props: NodeProperties) => Field[]
}

export type Translate = (path: string, fallback: string) => string

const defaultTranslate: Translate = (_, fallback) => fallback

export function createSourceTypeOptions (tr: Translate = defaultTranslate): SourceTypeMedia[] {
  return [
    {
      label: tr('vk.appNodeUserUpload.sourceTypes.document', '文档'),
      value: SourceType.Document,
      fields: [
        { label: tr('vk.appNodeUserUpload.fields.currentTime', '当前时间'), type: FieldType.String, prop: 'time' },
        { label: tr('vk.appNodeUserUpload.fields.resourceUrl', '资源地址'), type: FieldType.String, prop: 'url' },
        { label: tr('vk.appNodeUserUpload.fields.resourceName', '资源名称'), type: FieldType.String, prop: 'name' },
        { label: tr('vk.appNodeUserUpload.fields.fileSize', '文件大小'), type: FieldType.Number, prop: 'size' },
      ],
      dynamicFields: (props: NodeProperties) => {
        return props.allow_archive_upload
          ? [
            {
              label: tr('vk.appNodeUserUpload.fields.fileList', '文件列表'),
              type: FieldType.Array,
              prop: 'files',
              description: tr('vk.appNodeUserUpload.fields.archiveFileListDescription', '当上传压缩包时，返回压缩包内的文件列表'),
            },
          ]
          : [

          ]
      },
    },
    {
      label: tr('vk.appNodeUserUpload.sourceTypes.webpage', '网页'),
      value: SourceType.Webpage,
      fields: [
        { label: tr('vk.appNodeUserUpload.fields.currentTime', '当前时间'), type: FieldType.String, prop: 'time' },
        { label: tr('vk.appNodeUserUpload.fields.resourceUrl', '资源地址'), type: FieldType.String, prop: 'url' },
      ],
    },
  ]
}

export const sourceTypeOptions: SourceTypeMedia[] = createSourceTypeOptions()

export function createSourceTypeMap (tr: Translate = defaultTranslate): Record<SourceType, SourceTypeMedia> {
  return createSourceTypeOptions(tr).reduce((acc, curr) => {
    acc[curr.value] = curr
    return acc
  }, {} as Record<SourceType, SourceTypeMedia>)
}

export const sourceTypeMap = createSourceTypeMap()
