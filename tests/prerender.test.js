import test from 'node:test'
import assert from 'node:assert/strict'
import { publicSnapshot, prerenderedFiles } from '../scripts/public-snapshot.js'
import { programmes, publicNavigation, programmeContactUrl } from '../src/config/publicContent.js'
import { selectedProgramme } from '../src/config/inquiry.js'
import { readFile } from 'node:fs/promises'
test('public snapshots contain accessible content and navigation without private routes', () => {
 for (const filename of prerenderedFiles) {
  const html = publicSnapshot(filename)
  assert.match(html, /<main/); assert.match(html, /<h1>/); assert.match(html, /Empyrean/)
  for (const item of publicNavigation) assert.ok(html.includes(`href="${item.href}"`))
 }
 for (const file of ['admin.html', 'dashboard.html', 'instructor.html']) assert.equal(publicSnapshot(file), null)
})
test('programme links preserve selection and catalog snapshots show programmes', () => {
 const html = publicSnapshot('catalog.html')
 for (const item of programmes) {
  assert.ok(html.includes(item.title))
  const url = new URL(programmeContactUrl(item.id), 'https://example.test')
  assert.equal(selectedProgramme(url.searchParams.get('programme')).id, item.id)
 }
})
test('sitemap public paths have snapshot support and do not include portal routes', async () => {
 const sitemap = await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8')
 for (const path of ['/dashboard.html', '/admin.html', '/instructor.html']) assert.ok(!sitemap.includes(path))
 for (const path of ['about.html','catalog.html','courses.html','services.html','contact.html','faq.html']) assert.ok(sitemap.includes(path) && prerenderedFiles.includes(path))
})
