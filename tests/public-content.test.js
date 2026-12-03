import test from 'node:test'
import assert from 'node:assert/strict'
import { programmes, filterProgrammes, findProgramme, publicNavigation } from '../src/config/publicContent.js'
import { resolveRoute } from '../src/app/routes.js'
test('programme filters combine case-insensitive search and category', () => {
 assert.deepEqual(filterProgrammes(programmes, 'coding', 'Technology').map(p => p.id), ['coding'])
 assert.deepEqual(filterProgrammes(programmes, 'coding', 'Academic support'), [])
 assert.equal(filterProgrammes(programmes, 'not-a-subject', 'all').length, 0)
 assert.equal(filterProgrammes(programmes, '', 'all').length, programmes.length)
})
test('programme IDs and public navigation use known routes', () => {
 assert.equal(findProgramme(programmes, 'coding').id, 'coding')
 assert.equal(findProgramme(programmes, 'invalid'), null)
 for (const item of publicNavigation) assert.notEqual(resolveRoute(item.href), 'not-found')
})

test('primary navigation separates programmes and courses', () => {
 const programmesLink = publicNavigation.find(item => item.label === 'Programmes')
 const coursesLink = publicNavigation.find(item => item.label === 'Courses')
 assert.equal(programmesLink.href, '/catalog.html')
 assert.equal(coursesLink.href, '/courses.html')
 assert.notEqual(resolveRoute(coursesLink.href), 'not-found')
 assert.ok(!publicNavigation.some(item => item.label === 'Services'))
})
