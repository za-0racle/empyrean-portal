import sharp from 'sharp'
import { createHash } from 'node:crypto'

const limits = { photo: 5 * 1024 * 1024, signature: 2 * 1024 * 1024 }
const supported = { photo: new Set(['jpeg','png','webp']), signature: new Set(['jpeg','png']) }
const maxPixels = 20_000_000, maxDimension = 12000
function imageFormat(bytes) {
 if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'jpeg'
 if (bytes.length >= 8 && bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) return 'png'
 if (bytes.length >= 12 && bytes.toString('ascii',0,4) === 'RIFF' && bytes.toString('ascii',8,12) === 'WEBP') return 'webp'
 return null
}
export async function processApplicantImage(bytes, category) {
 if (!Object.hasOwn(limits,category) || !Buffer.isBuffer(bytes) || bytes.length === 0 || bytes.length > limits[category]) throw new Error('Invalid image size or category.')
 const format = imageFormat(bytes)
 if (!supported[category].has(format)) throw new Error('Unsupported image format.')
 try {
  const input = sharp(bytes,{limitInputPixels:maxPixels,failOn:'error',animated:false})
  const info = await input.metadata()
  if (info.format !== format || !info.width || !info.height || info.width > maxDimension || info.height > maxDimension || info.width * info.height > maxPixels || (info.pages || 1) > 1) throw new Error('Invalid image dimensions.')
  let output
  if (category === 'photo') {
   output = await input.rotate().resize({width:600,height:800,fit:'inside',withoutEnlargement:true}).jpeg({quality:88}).toBuffer({resolveWithObject:true})
  } else {
   const oriented = await input.rotate().ensureAlpha().resize({width:2000,height:1000,fit:'inside',withoutEnlargement:true}).png().toBuffer()
   const { data, info: pixels } = await sharp(oriented).flatten({background:'#ffffff'}).removeAlpha().raw().toBuffer({resolveWithObject:true})
   let marked = 0
   for (let i=0; i<data.length; i+=pixels.channels) if (data[i] < 220 || data[i+1] < 220 || data[i+2] < 220) marked++
   if (marked < Math.max(12, Math.ceil(pixels.width * pixels.height * 0.0001))) throw new Error('Signature is blank.')
   output = await sharp(oriented).trim({background:'#ffffff',threshold:15}).png().toBuffer({resolveWithObject:true})
  }
  return { bytes: output.data, mimeType: category === 'photo' ? 'image/jpeg' : 'image/png', width: output.info.width, height: output.info.height, sha256:createHash('sha256').update(output.data).digest('hex') }
 } catch (error) { if (error.message === 'Signature is blank.' || error.message === 'Invalid image dimensions.') throw error; throw new Error('Image could not be safely decoded.') }
}
