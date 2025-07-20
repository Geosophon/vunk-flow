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

export const fieldTypeOptions: FieldTypeMedia[] = [
  { label: '引用', value: FieldType.Refenrence },
  { label: '字符串', value: FieldType.String },
  { label: '整数', value: FieldType.Integer },
  { label: '布尔值', value: FieldType.Boolean },
  { label: '数字', value: FieldType.Number },
  { label: '对象', value: FieldType.Object },
]

export const fieldTypeMap = fieldTypeOptions.reduce((map, item) => {
  map[item.value] = item
  return map
}, {} as Record<FieldType, FieldTypeMedia>)
