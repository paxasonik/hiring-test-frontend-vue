export const STATUS_FILTER_ALL = 'all'

export const USER_STATUSES = {
  active: { label: 'Active', variant: 'success' },
  inactive: { label: 'Inactive', variant: 'danger' },
}

export const STATUS_FILTER_OPTIONS = [
  { value: STATUS_FILTER_ALL, label: 'All' },
  ...Object.entries(USER_STATUSES).map(([value, { label }]) => ({ value, label })),
]

export function getStatusVariant(status) {
  return USER_STATUSES[status]?.variant ?? 'default'
}
