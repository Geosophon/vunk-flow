export enum FieldType {
  Refenrence = 'Reference',
  String = 'String',
  Integer = 'Integer',
  Boolean = 'Boolean',
  Number = 'Number',
  Object = 'Object',
  Array = 'Array',
}

export interface FieldTypeMedia {
  label: string
  value: FieldType
}

export type Translate = (path: string, fallback: string) => string

const defaultTranslate: Translate = (_, fallback) => fallback

export function createFieldTypeOptions (tr: Translate = defaultTranslate): FieldTypeMedia[] {
  return [
    { label: tr('vk.appNode.fieldTypes.reference', '引用'), value: FieldType.Refenrence },
    { label: tr('vk.appNode.fieldTypes.string', '字符串'), value: FieldType.String },
    { label: tr('vk.appNode.fieldTypes.integer', '整数'), value: FieldType.Integer },
    { label: tr('vk.appNode.fieldTypes.boolean', '布尔值'), value: FieldType.Boolean },
    { label: tr('vk.appNode.fieldTypes.number', '数字'), value: FieldType.Number },
    { label: tr('vk.appNode.fieldTypes.object', '对象'), value: FieldType.Object },
  ]
}

export const fieldTypeOptions: FieldTypeMedia[] = createFieldTypeOptions()

export const fieldTypeMap = fieldTypeOptions.reduce((map, item) => {
  map[item.value] = item
  return map
}, {} as Record<FieldType, FieldTypeMedia>)
