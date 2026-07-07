export const formatNumber = (value: number): string => {
  return new Intl.NumberFormat('zh-CN').format(value)
}

export const formatPercent = (value: number): string => {
  return `${value.toFixed(1)}%`
}

export const formatDateTime = (value: Date): string => {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    month: '2-digit',
    day: '2-digit',
  }).format(value)
}
