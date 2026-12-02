import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { publicSnapshot, prerenderedFiles } from './public-snapshot.js'
export function publicPrerender() {
 let output
 return { name: 'public-prerender', apply: 'build', configResolved(config) { output = resolve(config.root, config.build.outDir) },
  async closeBundle() {
   for (const filename of prerenderedFiles) {
    const path = resolve(output, filename)
    const html = await readFile(path, 'utf8')
    const emptyRoot = '<div id="root"></div>'
    if (!html.includes(emptyRoot)) throw new Error(`Cannot prerender ${filename}: missing root`)
    await writeFile(path, html.replace(emptyRoot, `<div id="root">${publicSnapshot(filename)}</div>`), 'utf8')
   }
   for (const filename of ['dashboard.html', 'instructor.html', 'admin.html']) {
    const html = await readFile(resolve(output, filename), 'utf8')
    if (!html.includes('<div id="root"></div>')) throw new Error(`Protected entry must not be prerendered: ${filename}`)
   }
  }
 }
}
