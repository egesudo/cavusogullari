// Ham videoları siteye hazırlar: 5 saniyenin altına indirir (düğmesiz oynayıp kendiliğinden durur, WCAG 2.2.2), sesi siler, kişi görünen aralıkları keser, küçültür, kapak karesi çıkarır.
// ffmpeg projeye kurulu değildir. Kullanım: FFMPEG=<ffmpeg yolu> npm run video && npm run media
import { execFile } from 'node:child_process'
import { mkdir, stat } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'

const run = promisify(execFile)
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const raw = join(root, 'image-video')
const frames = join(raw, 'kare')
const out = join(root, 'public', 'video')
const ffmpeg = process.env.FFMPEG ?? 'ffmpeg'

const videos = [
  {
    name: 'baklava-tepsileri',
    src: 'WhatsApp Video 2026-12-20 at 14.42.33 (1).mp4',
    filter: '[0:v]trim=1.3:5.6,setpts=PTS-STARTPTS,crop=576:720:0:240,fps=24[v]',
    still: { at: 1.5, crop: 'crop=576:720:0:240' },
    // Instagram bölümünün kareleri
    more: [
      { name: 'kare-tepsiler', at: 6.9, crop: 'crop=390:390:170:270' },
      { name: 'kare-tezgah', at: 3.3, crop: 'crop=400:400:170:150' },
    ],
  },
  {
    // 0–0,9 ve 4,4–6,2 sn arasında oturan bir kişi görünüyor: bu aralıklar yayına girmez (security.md §7).
    name: 'dukkan-ici',
    src: 'WhatsApp Video 2026-12-20 at 14.42.33.mp4',
    filter:
      '[0:v]trim=1.05:3.65,setpts=PTS-STARTPTS,fps=24[a];[0:v]trim=6.3:8.9,setpts=PTS-STARTPTS,fps=24[b];' +
      '[a][b]xfade=transition=fade:duration=0.4:offset=2.2,crop=576:768:0:120[v]',
    still: { at: 8.2, crop: 'crop=576:768:0:120' },
    more: [
      { name: 'kare-pastalar', at: 8.0, crop: 'crop=280:280:10:415' },
      { name: 'kare-vitrin', at: 8.6, crop: 'crop=560:560:16:160' },
    ],
  },
]

await Promise.all([frames, out].map((d) => mkdir(d, { recursive: true })))
await Promise.all(
  videos.map(async ({ name, src, filter, still, more }) => {
    const input = join(raw, src)
    const file = join(out, `${name}.mp4`)
    await Promise.all([
      run(ffmpeg, ['-v', 'error', '-y', '-i', input, '-filter_complex', filter, '-map', '[v]', '-an', '-map_metadata', '-1',
        '-c:v', 'libx264', '-crf', '29', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', file]),
      ...[{ name, ...still }, ...more].map((s) =>
        run(ffmpeg, ['-v', 'error', '-y', '-ss', String(s.at), '-i', input, '-frames:v', '1', '-vf', s.crop, join(frames, `${s.name}.png`)])),
    ])
    console.log(`${name}.mp4 ${((await stat(file)).size / 1024).toFixed(0)} KB`)
  }),
)
