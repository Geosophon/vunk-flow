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

export const sourceTypeOptions: SourceTypeMedia[] = [
  {
    label: '文档',
    value: SourceType.Document,
    fields: [
      { label: '当前时间', type: FieldType.String, prop: 'time' },
      { label: '资源地址', type: FieldType.String, prop: 'url' },
      { label: '资源名称', type: FieldType.String, prop: 'name' },
      { label: '文件大小', type: FieldType.Number, prop: 'size' },
    ],
    dynamicFields: (props: NodeProperties) => {
      return props.allow_archive_upload
        ? [
          { 
            label: '文件列表', 
            type: FieldType.Array, 
            prop: 'files', 
            description: '当上传压缩包时，返回压缩包内的文件列表',
          },
        ]
        : [

        ]
    },
  },
  {
    label: '网页',
    value: SourceType.Webpage,
    fields: [
      { label: '当前时间', type: FieldType.String, prop: 'time' },
      { label: '资源地址', type: FieldType.String, prop: 'url' },
    ],
  },
]

export const sourceTypeMap = sourceTypeOptions.reduce((acc, curr) => {
  acc[curr.value] = curr
  return acc
}, {} as Record<SourceType, SourceTypeMedia>)
