import { expect, it } from 'vitest'
import { business } from '../data'
import { faq } from './faq'

it('cevaplardaki alanlar business.json ile dolar', () => {
  const all = faq.map((f) => f.a).join(' ')
  expect(faq).toHaveLength(9)
  expect(all).not.toMatch(/[{}]|TODO/)
  expect(all).toContain(business.phoneDisplay)
  expect(all).toContain(business.address.street)
  expect(all).toContain(business.branches[0].address.street)
})
