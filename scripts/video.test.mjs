import { readdirSync, readFileSync } from 'node:fs'
import { expect, it } from 'vitest'

it('düğmesiz oynayan videolar 5 saniyeyi geçmez (WCAG 2.2.2)', () => {
  const files = readdirSync('public/video')
  expect(files.length).toBeGreaterThan(0)
  for (const file of files) {
    const mp4 = readFileSync(`public/video/${file}`)
    const at = mp4.indexOf('mvhd') + 4
    const seconds = mp4.readUInt32BE(at + 16) / mp4.readUInt32BE(at + 12)
    expect(seconds, file).toBeGreaterThan(1)
    expect(seconds, file).toBeLessThanOrEqual(5)
  }
})
