import { describe, it, expect } from 'vitest'
import { formatDateTime, formatNumber, formatPercent } from '../../src/utils/format'

describe('format utilities', () => {
  it('formats numbers with zh-CN locale', () => {
    expect(formatNumber(125840)).toBe('125,840')
  })

  it('formats percentages with one decimal place', () => {
    expect(formatPercent(98.6)).toBe('98.6%')
  })

  it('formats datetime values', () => {
    expect(formatDateTime(new Date('2024-01-02T03:04:05'))).toContain('2024')
  })
})
