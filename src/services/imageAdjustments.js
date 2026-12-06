export function normalizedRotation(value) { return ((value % 360) + 360) % 360 }
export function clampAdjustment(value, min, max) { return Math.min(max, Math.max(min, Number(value))) }
// Output canvas uses the same cover, translation, rotation and scale order as the preview.
export function portraitTransform(imageWidth, imageHeight, width, height, zoom, rotation, x, y) {
 if (![imageWidth,imageHeight,width,height,zoom].every(value => Number.isFinite(value) && value > 0)) throw new Error('Invalid image dimensions.')
 const cover = Math.max(width / imageWidth, height / imageHeight)
 return { drawWidth:imageWidth*cover, drawHeight:imageHeight*cover, centerX:width/2 + width*x/100, centerY:height/2 + height*y/100, radians:normalizedRotation(rotation)*Math.PI/180, zoom }
}
export async function exportPortrait(image,{zoom=1,rotation=0,x=0,y=0}={}) {
 if (!image?.naturalWidth || !image?.naturalHeight) throw new Error('Image is not ready.')
 const width=600,height=800, t=portraitTransform(image.naturalWidth,image.naturalHeight,width,height,zoom,rotation,x,y)
 const canvas=document.createElement('canvas'); canvas.width=width; canvas.height=height
 const context=canvas.getContext('2d'); if (!context) throw new Error('Image editing is unavailable.')
 context.fillStyle='#ffffff'; context.fillRect(0,0,width,height)
 context.translate(t.centerX,t.centerY); context.rotate(t.radians); context.scale(t.zoom,t.zoom)
 context.drawImage(image,-t.drawWidth/2,-t.drawHeight/2,t.drawWidth,t.drawHeight)
 return new Promise((resolve,reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Unable to prepare photograph.')),'image/jpeg',0.9))
}
