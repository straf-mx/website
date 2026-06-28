import sharp from 'sharp'
import path from 'node:path'

const dir = '/vercel/share/v0-project/public/images'

// Each logo sits on a flat light-gray background (~#f5f7fa).
// We sample the top-left corner as the background color and knock out
// any pixel close to it, producing a clean transparent PNG.
async function process(srcName, outName) {
  const src = path.join(dir, srcName)
  const out = path.join(dir, outName)

  const { data, info } = await sharp(src)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })

  const { width, height, channels } = info

  // Background color sampled from the top-left pixel.
  const bgR = data[0]
  const bgG = data[1]
  const bgB = data[2]

  const tolerance = 38 // distance threshold for "is background"
  const feather = 24 // soft edge range to avoid hard jaggies

  for (let i = 0; i < data.length; i += channels) {
    const dr = data[i] - bgR
    const dg = data[i + 1] - bgG
    const db = data[i + 2] - bgB
    const dist = Math.sqrt(dr * dr + dg * dg + db * db)

    if (dist <= tolerance) {
      data[i + 3] = 0
    } else if (dist <= tolerance + feather) {
      const t = (dist - tolerance) / feather
      data[i + 3] = Math.round(255 * t)
    }
  }

  await sharp(data, { raw: { width, height, channels } })
    .png()
    .toFile(out)

  console.log(`[v0] wrote ${outName} (bg sampled #${bgR.toString(16)}${bgG.toString(16)}${bgB.toString(16)})`)
}

await process('straf-logo.png', 'straf-logo-trim.png')
await process('straf-logo-white.png', 'straf-logo-white-trim.png')
