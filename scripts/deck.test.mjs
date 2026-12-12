import assert from 'node:assert/strict'
import test from 'node:test'
import * as deck from '../app/data.ts'

test('the featured deck expands to the full collection and filters across it', () => {
  const featured = deck.selectProjects('featured')
  assert.equal(featured.length, 4)
  assert.ok(featured.every(p => p.href && p.img && !p.retired))
  assert.deepEqual(deck.selectProjects('all'), deck.projects)
  assert.deepEqual(deck.selectProjects('svelte').map(p => p.name), ['Jejenator'])
  const archive = deck.selectProjects('archive')
  assert.ok(deck.projects.filter(p => p.retired).every(p => archive.includes(p)))
  assert.ok(archive.every(p => !featured.includes(p)))
})
