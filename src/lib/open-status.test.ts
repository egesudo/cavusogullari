import { expect, it } from 'vitest'
import { dayStep, isOpenAt } from './open-status'

it.each([
  // İstanbul UTC+3
  ['2026-12-20T05:59:00Z', false], // 08:59
  ['2026-12-20T06:00:00Z', true], // 09:00
  ['2026-12-20T20:59:59Z', true], // 23:59
  ['2026-12-20T21:00:00Z', false], // 00:00
  ['2026-07-01T06:00:00Z', true], // yazın da 09:00
])('%s açık mı: %s', (now, open) => {
  expect(isOpenAt(new Date(now), '09:00', '00:00')).toBe(open)
})

it('gece yarısından önce kapanan saatte de doğru', () => {
  expect(isOpenAt(new Date('2026-12-20T17:30:00Z'), '09:00', '20:00')).toBe(false)
})

it.each([['05:59', 3], ['06:00', 0], ['08:59', 0], ['09:00', 1], ['12:00', 2], ['23:59', 2], ['00:00', 3]])('bizde bir gün, %s → %i', (time, step) => {
  expect(dayStep(time)).toBe(step)
})
