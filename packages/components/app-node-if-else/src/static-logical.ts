export enum Logical {
  AND = 'AND',
  OR = 'OR',
}

export interface LogicalMedia {
  value: Logical
  label: string
}

export const logicalOptions: LogicalMedia[] = [
  {
    value: Logical.AND,
    label: 'AND',
  },
  {
    value: Logical.OR,
    label: 'OR',
  },
]

export const logicalMap = logicalOptions.reduce((acc, item) => {
  acc[item.value] = item
  return acc
}, {} as Record<Logical, LogicalMedia>)
